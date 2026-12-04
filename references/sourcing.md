---
version: "1.0.1"
changelog:
  - "1.0.1 - Link selection evidence to the project reference archive convention."
  - "1.0.0 - Add document revision metadata."
---

# Component sourcing: domestic 立创 first, manufacturer-document gate

When no task, project or approved-supplier rule specifies another source, use this default sourcing profile: search the domestic 立创商城 (`szlcsc.com`) first, use its mainland-brand filters when available, prefer mainland-China component brands among technically suitable choices, and prefer SMD packages practical for hand soldering. Current task instructions, approved-vendor lists and assembly constraints take precedence. International LCSC is a fallback, not an interchangeable first-choice catalog: label its region, currency, stock and price separately and explain why the domestic source could not be used. These defaults do not authorize ordering or accepting unsuitable parts. Projects may override them explicitly.

## Default selection profile

- Prefer mainland-China brands. Trust the selected `szlcsc.com` classification for `中国大陆`, `中国台湾`, `国产品牌` and `国际` during marketplace filtering and initial candidate screening; do not perform a second brand-origin adjudication from company pages or datasheets. Preserve the exact storefront classification and check date in the evidence. If legal ownership, manufacturing site or corporate qualification matters, treat that as a separate explicitly requested research task.
- Unless the user specifies operating conditions, do not impose a temperature-grade range, industrial/automotive qualification, or temperature-coefficient/drift threshold. Mark these requirements as `not specified`, rather than inventing a numerical limit or blocking the initial search with a generic temperature questionnaire. Apply a specific environmental or precision constraint when the user supplies it.
- This default does not waive the manufacturer's recommended/absolute limits, junction-temperature limits, derating, stability or thermal analysis. Read relevant documented bounds; distinguish a component's published rating from a user-imposed selection requirement. Unknown temperature coefficient/grade is not by itself a reason to reject a part when no such requirement exists. A real thermal or operating-limit conflict remains a design constraint.
- Prefer hand-solderable SMD packages when electrical fit is otherwise comparable: typically 0603 passives; use 0402 for compact layouts and 0805 or larger for high-capacitance or high-stability requirements, and SOT-23/SOT-89/SOT-223/DPAK, SOP/SOIC, SSOP/TSSOP or similar leaded packages for ICs. WSON and DFN hand soldering is acceptable when the exact exposed pad, land pattern, thermal-pad method and rework constraints are checked. Deprioritize BGA, WLCSP, LGA and ultra-fine-pitch packages unless the user accepts the assembly method or the design requires them. This is a manufacturability preference, not permission to select a worse electrical or thermal solution.

## Selection process

For domestic catalog work, use verified category facets and structured request parameters before keyword expansion; see [domestic parametric search](szlcsc-parameters.md). Extract productId-based detail URLs, returned `paramLinkedMap`, and hosted datasheet/certificate links from the raw response. Explicit certificate filenames may support an initial dielectric-class screen without repeating that one lookup when consistent with the structured value. Record filename provenance and family ambiguity separately; other decisive specifications and the final document gate remain as below. Keep lcsc-mcp optional.

1. Define the actual electrical, mechanical, interface, cost, quantity and specified environmental requirements. Apply the default profile above to unspecified temperature/temperature-coefficient fields. Consider the whole circuit/BOM, not just the headline specification or lowest unit price.
2. Search the applicable authorized source first. Under the default profile, start with domestic [立创商城](https://www.szlcsc.com/) and its `item.szlcsc.com` product pages, looking first for suitable mainland-China brands. When the catalog exposes them, use the UI filters `品牌归属地 -> 中国大陆` and/or `国产品牌`, and trust the resulting storefront classification for this sourcing workflow. For reusable domestic API queries, read [szlcsc catalog metadata](szlcsc-catalog.md): it records verified catalog IDs, brand display-name/code mappings, category-specific package values and the observed `$` multi-value syntax. Use [international LCSC](https://www.lcsc.com/) only as an explicitly labelled fallback. Search full manufacturer part numbers as well as functional categories; confirm the orderable suffix and package.
2a. For a non-niche category, collect at least **three distinct LCSC items** before narrowing the shortlist, when the catalog returns three technically plausible results. Distinct means distinct orderable MPN/C-number; do not pad the count with duplicate pages, pack sizes or unverified aliases. If fewer than three are returned, record the query/filter/page scope and state that the three-item benchmark was unavailable. Three marketplace results are a breadth requirement, not three final recommendations.
3. Before a part can enter the final candidate table, obtain and read the latest available original-manufacturer documents for the exact orderable variant: datasheet, required reference design/application notes and errata. Record title, revision/date, retrieval/check date, URL or local document identity, and the exact sections used. If the manufacturer has not published a newer revision, record that fact and the search date; do not silently call an old document “latest.”
   File the downloaded documents and cite the decisive evidence using the [project reference archive](sources.md#project-reference-archive).
4. Verify electrical and system fit from those documents. LCSC/LCSC-derived pages, filters, translations, images and summaries may establish inventory, price, package listing or procurement information only; they cannot establish electrical suitability, lifecycle, reference-design compliance or a final recommendation. Check that every document corresponds to the exact manufacturer part number, suffix, package and silicon/revision where applicable.
5. Record the decisive values and locations for: package/land pattern and hand-solderability; recommended operating conditions versus absolute maximum ratings; supply range, startup, shutdown and sequencing; dropout, Iq, transient response and required external capacitors; GPIO thresholds, input tolerance and unpowered/backfeed limits; clock, ADC, DMA, timer and communication capabilities; sensor accuracy, drift, calibration, conversion time and power; errata, lifecycle/PCN status and substitute differences; and reference-design components, layout, stackup, grounding, thermal, RF/EMC and PCB constraints.
6. Write an explicit fit conclusion and unresolved-risk list. A candidate with a missing decisive document, ambiguous variant, unresolved erratum, unverified reference-design constraint or unknown lifecycle risk stays in `pending verification`; it must not appear in the final candidate table or be described as the recommendation.
7. When live information is available, record the observed stock, relevant price tier/currency, order quantity and minimum/multiple requirements, packaging, and source page with the check date. Stock and prices change; do not call cached knowledge current or guarantee reservation.
8. If JLCPCB assembly is part of the task, check the selected assembly service's actual availability, library/part category, eligible footprint/package, placement limitations and relevant fees. LCSC retail stock does not by itself establish assembly stock or service eligibility.
9. If no suitable available candidate exists, broaden to manufacturer tools and reputable distributors. Explain why the LCSC option was rejected: electrical limits, package, quantity, availability, lifecycle or other actual constraint.

## Useful selection/BOM output

For substantial selection work, give two separate lists when necessary: `final candidates` and `pending verification`. The final-candidate table must include manufacturer/full MPN and suffix, package, hand-solderability assessment, LCSC part number if verified, `szlcsc` brand display name and brand code when available, the storefront brand-region classification and check date, decisive specifications, observed stock/price tier/date, manufacturer document revision/date and section references, fit conclusion, unresolved risks, and source links. Keep unverified fields explicitly unknown. Do not invent an LCSC C-number, price, inventory level, document revision, lifecycle status or manufacturer conclusion.

For the recommended part, include required companion parts and any cost/power/area implications. Depending on the decision, include a feasible alternative and distinguish:

- Same footprint and pinout, with electrical/firmware differences still checked.
- Same function but requiring schematic/PCB changes.
- A broader redesign or software-port option.

## Substitution review

Compare pinout/orientation, full package dimensions/land pattern, operating/absolute maximum ranges, timing, power/reset behavior, tolerance/drift, quality grade and lifecycle. For ICs, also compare register/command maps, device IDs, addresses, calibration, interrupts, boot behavior and driver support. For passives, check voltage/current/power rating, tolerance, temperature coefficient, DC bias, ESR and pulse/derating needs as relevant.

Never label two parts drop-in solely because their value, package code or marketing function matches. Validate the candidate in the actual circuit and firmware. Keep the BOM and approved-alternatives record tied to board revisions; do not silently substitute an unverified part in manufacturing output.

If browsing is unavailable, provide the parametric shortlist/search terms and mark stock, pricing and catalog identifiers as unchecked. Ask the user only for source material that is actually needed to resolve a blocked choice.

## Optional LCSC MCP/search adapter

The community project `lcsc-mcp-server-node` can be used through the optional [adapter route and runnable bridge](lcsc-mcp.md) for supplementary C-number lookup or an explicitly labelled international fallback. It cannot apply domestic/mainland-brand filters or establish domestic RMB prices and stock. Treat it as a community adapter, not an official LCSC API or an electrical authority. Use an existing authorized installation when available; do not make it a required dependency for other embedded work.

Use the adapter only to widen procurement discovery and gather dated snapshots. Preserve the raw query, page, timestamp/timezone, C-number, full MPN, brand, package, stock, price tiers and returned datasheet URL. Do not send credentials, order, add to cart or treat an adapter response as proof of manufacturer documentation. The three-item breadth benchmark still applies. For each candidate that might enter the final table, independently open/read the exact manufacturer's current documents and record the evidence matrix required above. If the adapter is unavailable, use the domestic storefront UI/browser path and mark the transport used.
