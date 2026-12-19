# CopperDispatch MCP Server (`copperdispatch-mcp`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-stoicenso-copperdispatch-mcp-7aeddf6a/badge.svg)](https://www.tensorblock.co/mcp/servers/github-stoicenso-copperdispatch-mcp-7aeddf6a)

Official Model Context Protocol (MCP) registry manifests and zero-dependency Node.js stdio bridge for **[CopperDispatch](https://copperdispatch.com)**, the managed 24/7 bilingual English and Spanish AI answering and dispatch service built for residential HVAC and plumbing contractors (ServiceTitan, Housecall Pro, and Jobber).

- **Remote Streamable HTTP Endpoint:** `https://copperdispatch.com/mcp`
- **Protocol:** MCP Streamable HTTP (`2025-03-26`, JSON-RPC 2.0)
- **Authentication:** None (`$0`, zero-auth read-only public sandbox)
- **Server Card:** `https://copperdispatch.com/.well-known/mcp.json`
- **OpenAPI 3.1.0 Spec:** `https://copperdispatch.com/openapi.json`
- **Agent Skill (`SKILL.md`):** `https://copperdispatch.com/SKILL.md`
- **Live US Dial-In Demo:** `+1 (380) 324-8499` (zero signup, 24/7 bilingual English & Spanish)
- **Docs & Interactive Examples:** `https://copperdispatch.com/docs/mcp`

---

## 30-Second Setup

### Option 1: Direct Remote Streamable HTTP (Claude, Cursor, Modern MCP Clients)

No local install required. Point your MCP client straight to `https://copperdispatch.com/mcp`:

```json
{
  "mcpServers": {
    "copperdispatch": {
      "url": "https://copperdispatch.com/mcp"
    }
  }
}
```

### Option 2: Zero-Dependency Local Stdio Bridge (`npx` / Node 18+)

For desktop MCP clients that require a local `stdio` command, run the included zero-dependency bridge (`bin/copperdispatch-mcp.mjs`), which forwards newline-delimited JSON-RPC 2.0 requests directly to `https://copperdispatch.com/mcp`:

```json
{
  "mcpServers": {
    "copperdispatch": {
      "command": "npx",
      "args": ["-y", "github:StoicEnso/copperdispatch-mcp"]
    }
  }
}
```

Or smoke-test directly from your terminal:

```bash
printf '{"jsonrpc":"2.0","id":1,"method":"tools/list"}\n' | node ./bin/copperdispatch-mcp.mjs
```

---

## Five Read-Only Sandbox & Estimator Tools

All five tools run statelessly with `readOnlyHint: true`, `destructiveHint: false`, and `idempotentHint: true`.

| Tool | Required Inputs | Optional Inputs | What It Returns |
|---|---|---|---|
| `copperdispatch_triage_preview` | `trade` (`hvac` \| `plumbing` \| `electrical`), `symptom` | `indoor_temp_f`, `time_of_day` (`daytime` \| `after_hours` \| `2am`), `water_stopped`, `gas_or_co_alarm` | Routing decision (`life_safety_911`, `column_a_warm_transfer`, or `column_b_morning_window`), homeowner safety steps, `$0`/`$89`/`$169` fee, tech-sleep status, and arrival window |
| `copperdispatch_missed_call_roi` | `weekly_missed_calls` (`0` to `500`) | `avg_job_ticket_usd` (default `450`), `conservative_book_rate` (default `0.33`) | Weekly/monthly/annual missed-call gross opportunity, matched flat-minute plan, break-even jobs, and `$0` setup 14-day free trial terms |
| `copperdispatch_plan_estimator` | *(none)* | `monthly_calls`, `monthly_minutes`, `needs_mobile_ad_page` | Recommended flat-minute plan (`$395` / `$745` / `$1,495`), side-by-side tier comparison, and exact `$0.15/min` (~45c per extra 3-min call) overage math |
| `copperdispatch_live_demo_link` | *(none)* | `trade` (`hvac` \| `plumbing` \| `bilingual`), `shop_code` (3 digits, e.g. `111`, `120`, `134`) | Direct 1-click zero-login browser voice studio URL, playable call audio samples, and suggested bilingual test phrases |
| `copperdispatch_rulebook_template` | *(none)* | `trade` (`hvac` \| `plumbing` \| `both`), `heat_threshold_f` (default `92`), `freeze_threshold_f` (default `38`) | Structured 2-Column 2 AM Emergency Triage Rulebook (Column A warm transfer, Column B tomorrow 8-10 AM booking, and 911 Life-Safety Hard Override) |

---

## Two Read-Only Reference Resources

| Resource URI | MIME Type | Contents |
|---|---|---|
| `copperdispatch://rulebook/2am-triage` | `text/markdown` | Complete 2-Column 2 AM Emergency Triage Rulebook and 2 AM Tech Shield Guarantee |
| `copperdispatch://pricing/flat-tiers` | `application/json` | Canonical USD flat-minute pricing catalog, `$0.15/min` overage cap, `$195/mo` Founding lock-in (50% off `$395/mo`), 14-day free trial (`$0` today, `$0` setup), and contractor guarantees |

---

## Published CopperDispatch Flat-Rate Pricing (USD)

- **After-Hours Dispatch:** `$395/month` active (`$195/month` Founding lock-in for life, 50% off — 4 local spots per metro) for `750` flat minutes (~220 to 250 handled calls).
- **24/7 AI Front Desk:** `$745/month` active (`$447/month` Founding lock-in for life, 40% off) for `1,500` flat minutes (~450 to 500 handled calls).
- **Full Capture & Ad-Leak Rescue:** `$1,495/month` active (`$897/month` Founding lock-in for life, 40% off) for `3,000` flat minutes (~900 to 1,000 handled calls) + 100% client-owned 390px mobile Google Ads landing page + local trade exclusivity.
- **Universal Terms:** 14-day free trial (`$0` today, billing begins Day 15), `$0` setup, live on your existing phone number in 2 days, hard `$0.15/min` storm overage cap with zero automatic tier jumps, English and Spanish bilingual intake included at `$0` extra, 30-day 100% money-back guarantee, Month-2-Free 2 AM Tech Shield guarantee, 30-day month-to-month with `$0` exit fee.
- **Instant Live Test Line (US):** `+1 (380) 324-8499` (no login required).

---

## Safety & Verification

- **Life-Safety Hard Override:** Any simulated call in `copperdispatch_triage_preview` involving gas odor, carbon monoxide alarm, electrical arcing, sparks, smoke, or fire immediately returns `life_safety_911` evacuation and 911 instructions.
- **Zero Side Effects:** Sandbox tool calls never modify a live dispatch board and never dial external phone numbers.

---

## Links & Legal

- **CopperDispatch Home & Live Voice Demo:** https://copperdispatch.com/#demo
- **MCP Documentation:** https://copperdispatch.com/docs/mcp
- **Free 2-Column 2 AM Rulebook:** https://copperdispatch.com/rulebook
- **How Flat Minutes Work:** https://copperdispatch.com/how-minutes-work
- **Privacy Policy:** https://copperdispatch.com/privacy
- **Terms of Service:** https://copperdispatch.com/terms
- **Operator:** Luli Labs Limited (UK Company No. 16050221) | `hello@copperdispatch.com`
- **License:** [MIT](./LICENSE)
