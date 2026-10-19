# Component sourcing: domestic 立创 first, manufacturer-document gate

For this user's local installation, the standing preferences (updated 2026-10-19) are: search the domestic 立创商城 (`szlcsc.com`) first, and prefer mainland-China component brands among technically suitable choices. Current task instructions, approved-vendor lists and assembly constraints take precedence. International LCSC is a fallback, not an interchangeable first-choice catalog: label its region, currency, stock and price separately and explain why the domestic source could not be used. These preferences do not authorize ordering or accepting unsuitable parts. For another user, establish their own procurement constraints.

## Personal selection defaults

- Prefer mainland-China brands; substantiate brand origin with manufacturer/company information when it affects the selection. A Chinese storefront name, distributor label, Chinese-language datasheet or manufacturing location alone does not establish a mainland brand. Do not silently treat Taiwan/Hong Kong or foreign brands as mainland brands. If mainland candidates cannot meet the requirement, explain the gap and identify any broader-source alternatives explicitly.
- Unless the user specifies operating conditions, do not impose a temperature-grade range, industrial/automotive qualification, or temperature-coefficient/drift threshold. Mark these requirements as `not specified`, rather than inventing a numerical limit or blocking the initial search with a generic temperature questionnaire. Apply a specific environmental or precision constraint when the user supplies it.
- This default does not waive the manufacturer's recommended/absolute limits, junction-temperature limits, derating, stability or thermal analysis. Read relevant documented bounds; distinguish a component's published rating from a user-imposed selection requirement. Unknown temperature coefficient/grade is not by itself a reason to reject a part when no such requirement exists. A real thermal or operating-limit conflict remains a design constraint.

## Selection process

1. Define the actual electrical, mechanical, interface, cost, quantity and user-specified environmental requirements. Apply the personal defaults above to unspecified temperature/temperature-coefficient fields. Consider the whole circuit/BOM, not just the headline specification or lowest unit price.
2. Search the applicable authorized source first. Under this installation's default, start with domestic [立创商城](https://www.szlcsc.com/) and its `item.szlcsc.com` product pages, looking first for suitable mainland-China brands. Use [international LCSC](https://www.lcsc.com/) only as an explicitly labelled fallback. Search full manufacturer part numbers as well as functional categories; confirm the orderable suffix and package.
3. Before a part can enter the final candidate table, obtain and read the latest available original-manufacturer documents for the exact orderable variant: datasheet, required reference design/application notes and errata. Record title, revision/date, retrieval/check date, URL or local document identity, and the exact sections used. If the manufacturer has not published a newer revision, record that fact and the search date; do not silently call an old document “latest.”
4. Verify electrical and system fit from those documents. LCSC/LCSC-derived pages, filters, translations, images and summaries may establish inventory, price, package listing or procurement information only; they cannot establish electrical suitability, lifecycle, reference-design compliance or a final recommendation. Check that every document corresponds to the exact manufacturer part number, suffix, package and silicon/revision where applicable.
5. Record the decisive values and locations for: package/land pattern; recommended operating conditions versus absolute maximum ratings; supply range, startup, shutdown and sequencing; dropout, Iq, transient response and required external capacitors; GPIO thresholds, input tolerance and unpowered/backfeed limits; clock, ADC, DMA, timer and communication capabilities; sensor accuracy, drift, calibration, conversion time and power; errata, lifecycle/PCN status and substitute differences; and reference-design components, layout, stackup, grounding, thermal, RF/EMC and PCB constraints.
6. Write an explicit fit conclusion and unresolved-risk list. A candidate with a missing decisive document, ambiguous variant, unresolved erratum, unverified reference-design constraint or unknown lifecycle risk stays in `pending verification`; it must not appear in the final candidate table or be described as the recommendation.
7. When live information is available, record the observed stock, relevant price tier/currency, order quantity and minimum/multiple requirements, packaging, and source page with the check date. Stock and prices change; do not call cached knowledge current or guarantee reservation.
8. If JLCPCB assembly is part of the task, check the selected assembly service's actual availability, library/part category, eligible footprint/package, placement limitations and relevant fees. LCSC retail stock does not by itself establish assembly stock or service eligibility.
9. If no suitable available candidate exists, broaden to manufacturer tools and reputable distributors. Explain why the LCSC option was rejected: electrical limits, package, quantity, availability, lifecycle or other actual constraint.

## Useful selection/BOM output

For substantial selection work, give two separate lists when necessary: `final candidates` and `pending verification`. The final-candidate table must include manufacturer/full MPN and suffix, package, LCSC part number if verified, decisive specifications, observed stock/price tier/date, manufacturer document revision/date and section references, fit conclusion, unresolved risks, and source links. Keep unverified fields explicitly unknown. Do not invent an LCSC C-number, price, inventory level, document revision, lifecycle status or manufacturer conclusion.

For the recommended part, include required companion parts and any cost/power/area implications. Depending on the decision, include a feasible alternative and distinguish:

- Same footprint and pinout, with electrical/firmware differences still checked.
- Same function but requiring schematic/PCB changes.
- A broader redesign or software-port option.

## Substitution review

Compare pinout/orientation, full package dimensions/land pattern, operating/absolute maximum ranges, timing, power/reset behavior, tolerance/drift, quality grade and lifecycle. For ICs, also compare register/command maps, device IDs, addresses, calibration, interrupts, boot behavior and driver support. For passives, check voltage/current/power rating, tolerance, temperature coefficient, DC bias, ESR and pulse/derating needs as relevant.

Never label two parts drop-in solely because their value, package code or marketing function matches. Validate the candidate in the actual circuit and firmware. Keep the BOM and approved-alternatives record tied to board revisions; do not silently substitute an unverified part in manufacturing output.

If browsing is unavailable, provide the parametric shortlist/search terms and mark stock, pricing and catalog identifiers as unchecked. Ask the user only for source material that is actually needed to resolve a blocked choice.
