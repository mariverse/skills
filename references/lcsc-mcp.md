# Optional local LCSC MCP adapter

Use this route only when the task needs international LCSC/JLCPCB fallback data, existing MCP tool interoperability, or a supplementary lookup for an already-collected C-number. Domestic `szlcsc.com` discovery uses the dependency-free [direct domestic helper](../scripts/szlcsc-search.mjs) and [catalog metadata](szlcsc-catalog.md) first. For this personal installation the community adapter was authorized, installed and tested on 2026-10-19. Reuse it without another installation prompt. This does not authorize ordering or global configuration changes. On another machine, do not auto-install it or assume it is present.

## Route and commands

Start domestic component selection with the `szlcsc.com` storefront and its `中国大陆` / `国产品牌` filters, as specified in [sourcing](sourcing.md). For domestic multi-brand, package and category queries, read [szlcsc catalog metadata](szlcsc-catalog.md); it records browser-verified IDs and the `$` multi-value syntax. The adapter is an explicitly labelled international fallback or a supplementary lookup for already-collected domestic C-numbers. It cannot replace domestic procurement verification. If these MCP tools are already exposed, use them directly; otherwise the [local bridge](../scripts/lcsc.mjs) can spawn the installed server through standard stdio without registering a global MCP server.

Resolve the skill directory from this file's location, then run (PowerShell example):

```powershell
$skillDir = Join-Path $env:USERPROFILE '.agents/skills/embedded-developer'
node "$skillDir/scripts/lcsc.mjs" check
node "$skillDir/scripts/lcsc.mjs" search "1117 3.3" --page 1 --page-size 5 --out ./search-observation.json
node "$skillDir/scripts/lcsc.mjs" detail C123 C456 C789 --out ./detail-observation.json
node "$skillDir/scripts/lcsc.mjs" datasheet C123 --out ./datasheet-observation.json
```

Replace sample C-numbers with observed codes. `check` initializes MCP and lists the three required tools; it does not perform a catalog query. Output files must be new paths: existing evidence is never overwritten. JSON also goes to stdout, server diagnostics to stderr. `ok` means a recognized protocol response, not that a component exists or is suitable; inspect every call's assessment and raw result. `not_found`, `empty_reported_by_adapter` and `no_link_reported_by_adapter` are valid responses with no usable component/document evidence.

The ignored machine-local `local/lcsc-mcp.json` contains `{"server_root":"ABSOLUTE_PATH_TO_INSTALLED_CHECKOUT"}`. An explicit `--server-root ABSOLUTE_PATH` overrides it. The bridge imports the official SDK from that checkout's `node_modules`; no separate bridge dependencies or automatic downloads are required. Node and a built server (`dist/index.js`) are required only for this optional route. The core embedded workflow and domestic catalog search remain usable without this MCP checkout, Node SDK or local MCP configuration. Missing setup is a reason to use the direct domestic helper or storefront, not to block the engineering task.

The installed checkout uses repository revision `8f654e50fa075def348af41603de584c6dfbaa5e`, package 0.1.0, locked MCP SDK 1.29.0. It was built with Node 24.22.0 after `npm ci --ignore-scripts --no-audit --no-fund` and `npm run build`. The checkout lives outside the skill; its absolute path is intentionally excluded from version control. If moved, update the local path or pass `--server-root`. Record any upgrade separately; revalidate this text-format bridge against it. Each observation fingerprints the built entrypoint and lockfile for comparisons.

## Capabilities and evidence limits

| Tool | Observed capability | Boundary |
| --- | --- | --- |
| `lcsc_search` | Keyword, page and page size (1–50); C-number, MPN/brand, stock, price tiers and datasheet leads | Overseas JLCPCB endpoint; no mainland-origin, domestic-storefront, package or electrical parametric filters |
| `lcsc_detail` | C-number detail; numeric codes normalize to C-prefixed codes | International LCSC data; preserve raw fields and match the exact code/MPN |
| `lcsc_datasheet` | A PDF URL from detail data | Link retrieval only; no document reading, provenance or freshness validation |

Search displays a hardcoded `$`; detail may also substitute `$` for a missing currency symbol. Do not claim CNY, convert to RMB or merge these prices/stocks into domestic observations. Detail labels `minPacketNumber` as `最小起订`, although the upstream data also has a distinct minimum-buy field. Verify minimum buy quantity, pack quantity and order multiple separately on the relevant storefront. Missing stock may become zero; do not treat that as independently verified unavailability.

The server caches data for one hour without exposing hit/fetched-at metadata. Record `observed_at_utc` as the time the response was observed, not the upstream fetch time. Keep query/page, exact identity, package/description, raw stock/tiers/order fields and returned URLs. The bridge preserves the complete MCP result, extracts only listing codes or a checked detail identity, and leaves electrical/procurement interpretation to the evidence workflow.

These undocumented endpoints and text formats can change. An empty adapter response does not prove the catalog has no parts: the upstream server can flatten missing response fields into an empty result. Stop the batch on tool/client/format/identity errors, retain partial evidence and use the storefront. Do not disable TLS validation. Calls are serialized; the bridge waits 3 seconds before the first query in each process and fixes a minimum 3-second upstream interval and one upstream retry. The server's 15-second fetch timer covers receipt of headers, not subsequent JSON-body consumption. The bridge instead bounds the whole MCP call at 90 seconds and closes the child after a failure; do not promise a 15-second end-to-end response. The initial delay spaces sequential CLI invocations; it is not a shared limiter for concurrent processes. Do not launch overlapping bridge processes to accelerate catalog queries or add an external retry loop after limits/errors. Per-call `requested_at_utc` records dispatch and `observed_at_utc` records receipt; neither is the supplier's data-update timestamp.

## Selection gate

For a non-niche category, collect at least three distinct marketplace C-numbers/full MPNs before narrowing, when available. The bridge can accelerate a batch lookup; it does not generate three final recommendations. Keep domestic-filter evidence separate from international supplementary results.

For any final candidate, open/read the exact original-manufacturer documents and apply the revision/date, decisive-section, fit and unresolved-risk gate in [sourcing](sourcing.md). Marketplace descriptions may conflict with one another or with the datasheet. Link availability, successful MCP calls, headline current ratings and package labels cannot settle electrical suitability. For LDO selection, calculate dissipation and check the actual board thermal solution as well as current, dropout, stability and capacitors.
