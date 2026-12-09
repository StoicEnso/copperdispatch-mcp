#!/usr/bin/env node

import readline from "node:readline";

const DEFAULT_ENDPOINT = "https://copperdispatch.com/mcp";
const PKG_VERSION = "1.0.0";
const REQUEST_TIMEOUT_MS = 30_000;

function parseArgs(argv) {
  let endpoint = process.env.COPPERDISPATCH_MCP_URL || DEFAULT_ENDPOINT;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--version" || arg === "-v") {
      process.stdout.write(`copperdispatch-mcp ${PKG_VERSION}\n`);
      process.exit(0);
    }
    if (arg === "--help" || arg === "-h") {
      process.stdout.write(
        [
          `copperdispatch-mcp ${PKG_VERSION}`,
          "",
          "Zero-dependency stdio-to-Streamable-HTTP MCP bridge for CopperDispatch.",
          "",
          "Usage:",
          "  copperdispatch-mcp [--endpoint <url>]",
          "",
          "Options:",
          `  --endpoint <url>  Override remote MCP URL (default: ${DEFAULT_ENDPOINT})`,
          "  -v, --version     Print version and exit",
          "  -h, --help        Print help and exit",
          "",
          "Environment:",
          `  COPPERDISPATCH_MCP_URL  Remote MCP URL (default: ${DEFAULT_ENDPOINT})`,
          "",
          "Docs: https://copperdispatch.com/docs/mcp",
        ].join("\n") + "\n"
      );
      process.exit(0);
    }
    if (arg === "--endpoint" && argv[i + 1]) {
      endpoint = argv[i + 1];
      i += 1;
    }
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(endpoint);
  } catch {
    process.stderr.write(`[copperdispatch-mcp] Invalid endpoint URL: ${endpoint}\n`);
    process.exit(1);
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.hostname !== "localhost" && parsedUrl.hostname !== "127.0.0.1") {
    process.stderr.write(`[copperdispatch-mcp] Endpoint must use https:// (or localhost for local testing): ${endpoint}\n`);
    process.exit(1);
  }

  return parsedUrl.toString();
}

function writeJsonLine(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function makeRpcError(id, code, message) {
  return {
    jsonrpc: "2.0",
    id: id === undefined ? null : id,
    error: { code, message },
  };
}

function hasRpcId(parsed) {
  return (
    typeof parsed === "object" &&
    parsed !== null &&
    !Array.isArray(parsed) &&
    Object.prototype.hasOwnProperty.call(parsed, "id") &&
    parsed.id !== undefined
  );
}

async function forwardMessage(endpoint, rawLine) {
  let parsed;
  try {
    parsed = JSON.parse(rawLine);
  } catch {
    writeJsonLine(makeRpcError(null, -32700, "Parse error: stdin line must be valid JSON."));
    return;
  }

  const isBatch = Array.isArray(parsed);
  const expectsResponse = isBatch
    ? parsed.some((item) => hasRpcId(item))
    : hasRpcId(parsed);
  const fallbackId = !isBatch && hasRpcId(parsed) ? parsed.id : null;

  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "User-Agent": `copperdispatch-mcp/${PKG_VERSION}`,
      },
      body: JSON.stringify(parsed),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    process.stderr.write(`[copperdispatch-mcp] Upstream request failed: ${detail}\n`);
    if (expectsResponse) {
      writeJsonLine(makeRpcError(fallbackId, -32603, `Upstream MCP request failed: ${detail}`));
    }
    return;
  }

  if (response.status === 202 || response.status === 204) {
    return;
  }

  const text = await response.text();
  if (!text.trim()) {
    if (!response.ok && expectsResponse) {
      writeJsonLine(makeRpcError(fallbackId, -32603, `Upstream MCP returned HTTP ${response.status} with empty body.`));
    }
    return;
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("text/event-stream")) {
    const dataLines = text
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim())
      .filter(Boolean);
    for (const data of dataLines) {
      try {
        writeJsonLine(JSON.parse(data));
      } catch {
        process.stderr.write(`[copperdispatch-mcp] Skipping non-JSON SSE event.\n`);
      }
    }
    return;
  }

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    process.stderr.write(`[copperdispatch-mcp] Non-JSON upstream response (HTTP ${response.status}).\n`);
    if (expectsResponse) {
      writeJsonLine(makeRpcError(fallbackId, -32603, `Upstream MCP returned non-JSON response (HTTP ${response.status}).`));
    }
    return;
  }

  writeJsonLine(body);
}

const endpoint = parseArgs(process.argv.slice(2));

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
  terminal: false,
});

let queue = Promise.resolve();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  queue = queue.then(() => forwardMessage(endpoint, trimmed));
});

rl.on("close", () => {
  queue.finally(() => {
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  rl.close();
});

process.on("SIGTERM", () => {
  rl.close();
});
