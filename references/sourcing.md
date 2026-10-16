# Component sourcing: LCSC/JLC first

For this user's local installation, the standing preference is 嘉立创/立创商城 (LCSC) first for component/model selection, confirmed on 2026-10-16. Current task instructions, approved-vendor lists, region and assembly constraints take precedence. Do not search LCSC first when the project explicitly restricts sourcing to another channel. This preference is not permission to order or a reason to accept unsuitable parts. When reusing this skill for another user, establish their procurement constraints instead of carrying over this personal default.

## Selection process

1. Define the actual electrical, mechanical, environmental, interface, cost and quantity requirements. Consider the whole circuit/BOM, not just the headline specification or lowest unit price.
2. Search the applicable authorized source first. Under this installation's default, use [立创商城](https://www.szlcsc.com/) or [LCSC](https://www.lcsc.com/) as appropriate to the region. Search full manufacturer part numbers as well as functional categories; confirm the orderable suffix and package.
3. Verify electrical fit against the original manufacturer's datasheet/reference design and errata. Distributor filters, translations, images and summaries are useful discovery aids, not the final electrical authority. Check that the linked datasheet corresponds to the actual variant.
4. When live information is available, record the observed stock, relevant price tier/currency, order quantity and minimum/multiple requirements, packaging, and source page with the check date. Stock and prices change; do not call cached knowledge current or guarantee reservation.
5. If JLCPCB assembly is part of the task, check the selected assembly service's actual availability, library/part category, eligible footprint/package, placement limitations and relevant fees. LCSC retail stock does not by itself establish assembly stock or service eligibility.
6. If no suitable available candidate exists, broaden to manufacturer tools and reputable distributors. Explain why the LCSC option was rejected: electrical limits, package, quantity, availability, lifecycle or other actual constraint.

## Useful selection/BOM output

For substantial selection work, give a short candidate table with manufacturer/full MPN, LCSC part number if verified, package, decisive specifications, observed stock/price tier/date, fit/tradeoff and source links. Keep unverified fields explicitly unknown. Do not invent an LCSC C-number, price, inventory level or component lifecycle status.

For the recommended part, include required companion parts and any cost/power/area implications. Depending on the decision, include a feasible alternative and distinguish:

- Same footprint and pinout, with electrical/firmware differences still checked.
- Same function but requiring schematic/PCB changes.
- A broader redesign or software-port option.

## Substitution review

Compare pinout/orientation, full package dimensions/land pattern, operating/absolute maximum ranges, timing, power/reset behavior, tolerance/drift, quality grade and lifecycle. For ICs, also compare register/command maps, device IDs, addresses, calibration, interrupts, boot behavior and driver support. For passives, check voltage/current/power rating, tolerance, temperature coefficient, DC bias, ESR and pulse/derating needs as relevant.

Never label two parts drop-in solely because their value, package code or marketing function matches. Validate the candidate in the actual circuit and firmware. Keep the BOM and approved-alternatives record tied to board revisions; do not silently substitute an unverified part in manufacturing output.

If browsing is unavailable, provide the parametric shortlist/search terms and mark stock, pricing and catalog identifiers as unchecked. Ask the user only for source material that is actually needed to resolve a blocked choice.
