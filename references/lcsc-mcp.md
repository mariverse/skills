# Optional LCSC MCP adapter

This is a routing note for the community `lcsc-mcp-server-node` reference, not a bundled dependency. Do not install or register it unless the user explicitly authorizes that local software action.

## What it can provide

The referenced project advertises three stdio MCP tools:

- `lcsc_search`: keyword search with page/page-size parameters.
- `lcsc_detail`: detail lookup by LCSC C-number.
- `lcsc_datasheet`: extract a datasheet URL from detail data.

Its README describes inventory, price tiers, Basic/Extended markers, catalog parameters and datasheet links, and warns that calls should be serialized because the upstream service can rate-limit. These are useful procurement observations, not guaranteed API contracts. Record the project revision and local configuration if using it.

## Required handling

1. Search the domestic storefront/category first and use the visible `中国大陆` / `国产品牌` filters when the UI exposes them. If the adapter cannot express those filters, state that limitation and do not imply that keyword search is equivalent.
2. For non-niche categories, obtain three distinct LCSC C-numbers/full MPNs before narrowing. Use sequential pages or queries; do not parallelize requests against a rate-limited upstream.
3. Save a dated snapshot of query, page, C-number, full MPN, brand, package, stock, price tiers, minimum/order-pack information and datasheet URL. Inventory and prices are time-sensitive.
4. Treat every returned datasheet URL as a document lead. Open the exact manufacturer's document and check revision/date, orderable suffix, recommended conditions, absolute maximums, thermal/package/land pattern, relevant electrical parameters, reference design and errata before final-candidate status.
5. Keep `marketplace candidates` separate from `final candidates` and `pending verification`. An MCP result can satisfy breadth; it cannot satisfy the manufacturer-document gate by itself.

## Known limitations

- The adapter is community code and may depend on undocumented/unstable upstream endpoints.
- A successful search response does not prove that the listing is current, that a C-number maps to the requested exact suffix, or that a brand-origin filter was applied.
- A datasheet link may be missing, stale, blocked or mismatched to the storefront suffix.
- Do not parallelize calls merely to reach the three-item benchmark; throttle, cache and report partial results.

The adapter should improve discovery speed while preserving the existing evidence and authorization boundaries.
