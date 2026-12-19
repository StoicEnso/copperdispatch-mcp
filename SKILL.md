---
name: copperdispatch
description: Connect to CopperDispatch's zero-auth Streamable HTTP MCP server for residential HVAC, plumbing, and electrical dispatch triage simulation, missed-call ROI estimation, flat-minute plan sizing, live bilingual voice demos, and 2-Column 2 AM emergency triage rulebooks.
---

# CopperDispatch Agent Skill

CopperDispatch is a managed 24/7 bilingual English and Spanish AI answering and dispatch service built for residential HVAC and plumbing contractors, writing live jobs into ServiceTitan, Housecall Pro, and Jobber.

This skill connects any MCP-compatible assistant (Claude, Cursor, or custom agent workflows) to the zero-auth CopperDispatch public MCP sandbox at `https://copperdispatch.com/mcp`.

## 30-Second Setup

### Remote Streamable HTTP (Claude, Cursor, MCP Clients)

```json
{
  "mcpServers": {
    "copperdispatch": {
      "url": "https://copperdispatch.com/mcp"
    }
  }
}
```

- **Endpoint:** `https://copperdispatch.com/mcp`
- **Transport:** `streamable-http` (JSON-RPC 2.0, protocol `2025-03-26`)
- **Authentication:** None (`$0`, read-only public sandbox)
- **Stdio Bridge (Node 18+, zero dependencies):** `npx -y github:StoicEnso/copperdispatch-mcp`

## Available Tools (5 Read-Only Tools)

### 1. `copperdispatch_triage_preview`
Simulate the 2-Column 2 AM Emergency Triage Rulebook for an inbound residential HVAC, plumbing, or electrical call. Returns routing decision (`life_safety_911`, `column_a_warm_transfer`, or `column_b_morning_window`), homeowner safety guidance, quoted fee (`$0` / `$89` / `$169`), tech-sleep protection status, and recommended arrival window.

- `trade` (string, required): `"hvac"` | `"plumbing"` | `"electrical"`
- `symptom` (string, required, 1 to 500 chars): Caller's reported problem (for example `"burst pipe under kitchen sink"` or `"AC blowing warm air at 88F with infant"`).
- `indoor_temp_f` (number, optional, `-40` to `140`): Indoor temperature in Fahrenheit for heat-risk or freeze-risk screening.
- `time_of_day` (string, optional): `"daytime"` | `"after_hours"` | `"2am"` (defaults to `"after_hours"`).
- `water_stopped` (boolean, optional): Whether the homeowner closed the shutoff valve and stopped active water flow.
- `gas_or_co_alarm` (boolean, optional): Set `true` if the caller reports a gas odor, hissing gas line, or active carbon monoxide alarm (forces `life_safety_911` hard override).

### 2. `copperdispatch_missed_call_roi`
Estimate conservative weekly and monthly missed-call gross opportunity for a residential HVAC or plumbing shop, match the right flat-minute plan, and compute break-even job count plus `$0` setup 14-day free trial terms.

- `weekly_missed_calls` (number, required, `0` to `500`): Estimated missed homeowner calls per week.
- `avg_job_ticket_usd` (number, optional, `50` to `25000`): Average gross job ticket in USD (defaults to `450`).
- `conservative_book_rate` (number, optional, `0.05` to `100`): Share of missed calls that book a job as decimal (`0.05` to `1.0`) or percent (`5` to `100`, defaults to `0.33`).

### 3. `copperdispatch_plan_estimator`
Map monthly call count or call minutes (~3.0 min blended HVAC and plumbing average) across CopperDispatch flat-minute tiers with exact `$0.15/min` overage math.

- `monthly_calls` (number, optional, `0` to `10000`): Estimated monthly handled calls (converted at `3.0` min/call when `monthly_minutes` is omitted).
- `monthly_minutes` (number, optional, `0` to `30000`): Exact monthly call minutes (overrides `monthly_calls` when both are set).
- `needs_mobile_ad_page` (boolean, optional): Set `true` if the shop wants a client-owned 390px mobile Google Ads landing page.

### 4. `copperdispatch_live_demo_link`
Return a direct 1-click browser voice studio URL, real call recording links, and suggested test phrases with zero login.

- `trade` (string, optional): `"hvac"` | `"plumbing"` | `"bilingual"`
- `shop_code` (string, optional, regex `^[0-9]{3}$`): Optional 3-digit preview shop code (for example `"111"`, `"120"`, or `"134"`).

### 5. `copperdispatch_rulebook_template`
Return a customizable 2-Column 2 AM Emergency Triage Rulebook separating Column A live warm transfers from Column B next-morning bookings plus the mandatory 911 Life-Safety Hard Override.

- `trade` (string, optional): `"hvac"` | `"plumbing"` | `"both"` (defaults to `"both"`).
- `heat_threshold_f` (number, optional, `75` to `115`): No-AC warm-transfer threshold in Fahrenheit (defaults to `92`).
- `freeze_threshold_f` (number, optional, `0` to `55`): Freeze-risk warm-transfer threshold in Fahrenheit (defaults to `38`).

## Available Resources (2 Read-Only Resources)

- `copperdispatch://rulebook/2am-triage` (`text/markdown`): Complete 2-Column 2 AM Emergency Triage Rulebook and 2 AM Tech Shield Guarantee.
- `copperdispatch://pricing/flat-tiers` (`application/json`): Canonical USD pricing catalog, handled-call volume math, `$0.15/min` overage cap, `$195/mo` Founding lock-in (50% off `$395/mo`), 14-day free trial (`$0` today, `$0` setup), and contractor guarantees.

## Live Pricing & Contractor Links

- **After-Hours Dispatch:** `$395/mo` active (`$195/mo` Founding lock-in for life, 50% off) for `750` flat mins (~220 to 250 calls).
- **24/7 AI Front Desk:** `$745/mo` active (`$447/mo` Founding lock-in for life, 40% off) for `1,500` flat mins (~450 to 500 calls).
- **Full Capture & Ad-Leak Rescue:** `$1,495/mo` active (`$897/mo` Founding lock-in for life, 40% off) for `3,000` flat mins (~900 to 1,000 calls) + client-owned 390px mobile Google Ads landing page + local trade exclusivity.
- **Universal Terms:** 14-day free trial (`$0` today, billing begins Day 15), `$0` setup, live on your existing phone number in 2 days, `$0.15/min` hard overage cap, bilingual English and Spanish included at `$0` extra, 30-day 100% money-back guarantee, Month-2-Free 2 AM Tech Shield guarantee, 30-day month-to-month, `$0` exit fee.
- **Live US Dial-In Demo:** `+1 (380) 324-8499` (zero signup)
- **Interactive Live Demo:** https://copperdispatch.com/#demo
- **Pricing & Flat Minutes Guide:** https://copperdispatch.com/how-minutes-work
- **Printable 2 AM Triage Rulebook:** https://copperdispatch.com/rulebook
- **MCP Documentation:** https://copperdispatch.com/docs/mcp
- **OpenAPI Specification:** https://copperdispatch.com/openapi.json
- **MCP Server Card:** https://copperdispatch.com/.well-known/mcp.json
- **Glama Ownership Manifest:** https://copperdispatch.com/.well-known/glama.json
- **Public GitHub Repository:** https://github.com/StoicEnso/copperdispatch-mcp
- **Privacy Policy & Terms:** https://copperdispatch.com/privacy | https://copperdispatch.com/terms

## Safety & Read-Only Guardrails

- All five tools and both resources are stateless and strictly read-only (`readOnlyHint: true`).
- Calling `copperdispatch_triage_preview` with gas odor, carbon monoxide alarm, electrical arcing, sparks, smoke, or fire always triggers `life_safety_911` immediate evacuation and 911 instructions.
- No live dispatch boards are modified and no outbound calls are placed by any MCP sandbox tool.
