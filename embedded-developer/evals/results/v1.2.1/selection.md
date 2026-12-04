# 5 V to 3.3 V LDO selection

**Checked:** 2026-10-19 (Asia/Shanghai)  
**Decision:** One technically promising domestic-brand SKU was found on domestic LCSC, but it remains **pending manufacturer-document verification**. It is not yet a released BOM recommendation because the live listing's full MPN does not match the orderable MPN shown by the available manufacturer datasheet, and the original PDF could not be downloaded in this environment.

## Requirements and key calculation

- Input: 5 V nominal; the actual tolerance/transient range is unspecified.
- Output: 3.3 V; load capability at least 1 A. Whether 1 A is continuous is unspecified; the assessment treats it as a possible continuous load, which is the conservative thermal case.
- Temperature grade and drift requirement: not specified. This does not waive device operating limits or junction-temperature/thermal design.
- Dissipation at 5 V, 3.3 V, 1 A: `(5 - 3.3) x 1 = 1.7 W`, plus a small ground-current contribution. This is a substantial thermal load for a 3 x 3 mm DFN. The device's current headline alone does not establish 1 A continuous operation on an unspecified PCB.

## Candidate pending verification

| Field | Finding |
|---|---|
| Mainland brand | 3PEAK / 思瑞浦; manufacturer identity is indicated by the LCSC brand listing. Country/brand-origin confirmation from a primary corporate source was not obtained, so mainland origin is **not independently evidenced here**. |
| LCSC listing MPN / C-number | `TPL910GADJA-DF6R-S` / `C25211895` |
| Package | LCSC: DFN-8 (3 x 3 mm); manufacturer family datasheet indicates DFN3x3-8. Exact suffix/package cross-reference remains unverified. |
| LCSC page | https://item.szlcsc.com/26942687.html |
| Live procurement snapshot, 2026-10-19 | 83 units spot stock; tiers: 1+ ¥10.70, 10+ ¥8.92, 30+ ¥7.80. Page also displays 4,000 pcs/bag; minimum order 1 pc and packaging/price interaction should be confirmed at checkout. Snapshot only; stock and price can change. |
| LCSC electrical listing | 2.2–6.5 V input; adjustable 0.8–6 V output; 1 A maximum; 500 mV max dropout at 1 A; 4.7 uF or larger ceramic output capacitor for stability. LCSC data is used for discovery/procurement only, not as final electrical evidence. |
| Manufacturer document found | 3PEAK, *TPL910A 1-A High-Current Low-Noise LDO Regulator*, datasheet, revision/date shown in the hosted PDF metadata/search result as `DS_TPL910A` / `2024-02-02` (verify from PDF cover before design release). Manufacturer PDF: https://static.3peak.com/res/doc/ds/Datasheet_TPL910A.pdf |
| Variant gate | Manufacturer datasheet identifies `TPL910ADJA-DF6R`; LCSC lists `TPL910GADJA-DF6R-S`. No manufacturer PCN, ordering-code table, or suffix cross-reference establishing that `G...-S` is electrically identical was obtained. Therefore the exact LCSC SKU has not passed the required manufacturer-document gate. |
| Other required docs / errata | No separate exact-SKU application note, reference design, erratum, lifecycle/PCN record was located in the retrieved material. Treat as unverified, not as “none exist.” |

### Electrical fit if the variant is confirmed

At the family level, this is a functional match: 5 V is inside the listed 2.2–6.5 V input range; 3.3 V is inside the adjustable output range; and 1 A is the stated maximum output current. At 1 A, a listed 500 mV maximum dropout leaves nominal margin between 5 V input and 3.3 V output. Output setting is by feedback divider; use the exact datasheet equation and reference voltage after the correct variant is established. Do not infer that the storefront suffix is interchangeable with the datasheet order code.

The nominal 1.7 W dissipation is the dominant concern. The required copper area, exposed-pad connection/vias, thermal resistance under the datasheet's actual board conditions, maximum junction temperature, and ambient/enclosure must be evaluated from the exact datasheet and PCB. A small DFN may thermally limit continuous 1 A operation. A switching regulator or a preregulator would reduce heat, but would change the requested topology; this report keeps the LDO as requested.

### Datasheet review status and needed references

The official datasheet URL above was identified, but a direct download attempt failed with an authentication/network error and the PDF could not be read locally. Consequently the revision/date and section list above are provisional metadata, not a completed review. Before design release, obtain the current original PDF and verify the cover, orderable-code table, recommended operating conditions, electrical characteristics/dropout, output capacitor/stability, thermal characteristics and layout/package sections; also check the manufacturer document center for newer revisions, application notes, errata and PCNs. Since this gate is incomplete, no datasheet chapter numbers are claimed.

## Recommendation and open risks

**Do not release `C25211895` to the BOM yet.** It is the best sourced candidate found in this lookup, but remains pending exact suffix equivalence and original-document review. If the manufacturer confirms the mapping and full thermal conditions support the load, it is a reasonable low-noise 1 A LDO candidate. If 1 A is continuous, do not assume the DFN can dissipate 1.7 W without a board-level thermal calculation and validation.

Open items: input tolerance/transients; continuous versus peak 1 A and load profile; ambient/enclosure/copper/airflow; output tolerance and noise needs; exact suffix/package/pinout correspondence; minimum-load and enable/soft-start implementation; capacitor DC-bias selection; thermal margin; and purchase pack/price confirmation. These unknowns did not block initial selection.

## Source evidence

- Domestic LCSC item page (MPN, C-number, footprint/package listing, brand label, live stock and tier prices): https://item.szlcsc.com/26942687.html ; checked 2026-10-19.
- Original-manufacturer datasheet URL identified: https://static.3peak.com/res/doc/ds/Datasheet_TPL910A.pdf ; direct local retrieval attempted 2026-10-19 but failed; see gate status above.
- No online distributor summary is treated as manufacturer electrical proof.
