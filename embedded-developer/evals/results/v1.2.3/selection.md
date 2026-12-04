# LDO Selection: 5 V Input to 3.3 V, Minimum 1 A

Checked: 2026-10-19, Asia/Shanghai

## Decision

No unconditional final candidate is approved from the three verified domestic LCSC rows.

`YT1117-3.3` is the best electrical match in the set because its manufacturer datasheet specifies 4.75 V to 10 V input and 0 A to 1 A output operation for the 3.3 V variant. It remains **pending verification** because the requested operating point dissipates about 1.7 W and the datasheet gives 120 C/W junction-to-ambient thermal resistance for SOT-223-3L without a board-specific thermal design.

`FS1117-3.3` is also **pending verification**. Its datasheet supports 1 A and gives a 1.3 V maximum dropout at 1 A, but the full-load 3.3 V electrical table states `5 V < Vin < 12 V`; exact 5.000 V input is outside that stated range. Its SOT-89-3L thermal resistance is listed as 250 C/W, which is unsuitable for 1.7 W continuous dissipation without an exceptional thermal implementation.

`AMS1117-3.3V` is **rejected for this requirement** by the exact linked JSMSEMI datasheet, which specifies a maximum output current of 0.8 A. The LCSC marketplace row displayed 1.2 A, but marketplace summaries do not override the manufacturer document.

## Requirement and assumptions

- Input: 5 V nominal.
- Output: 3.3 V nominal.
- Minimum output current: 1 A continuous requirement.
- First marketplace: domestic `szlcsc.com` / `item.szlcsc.com`.
- Domestic-brand filter: LCSC UI filter `国产品牌` was applied.
- Category scope: search `1117 3.3`, category `线性稳压器(LDO)`, then `国产品牌`.
- The filtered domestic search reported 377 self-operated results on the checked page.
- No temperature grade or temperature-coefficient filter was invented; these requirements were unspecified.
- Hand-solderability is a preference. SOT-223 and SOT-89-3L are treated as practical leaded SMD packages; final thermal and footprint validation remains required.

## Marketplace candidates

All three rows are distinct LCSC C-numbers and distinct orderable model strings. The stock and price values are snapshots observed in the domestic UI on 2026-10-19 and can change.

| Status | LCSC item | Full marketplace model | Brand | Package | Marketplace snapshot | Mainland brand | Hand-solderable preference |
|---|---|---|---|---|---|---|---|
| Rejected by manufacturer gate | [C5205141](https://item.szlcsc.com/5896504.html) | `AMS1117-3.3V` | JSMSEMI (杰盛微) | SOT-223 | 106K+ stock; RMB 0.32946 at 10+, 0.261155 at 100+, 0.22705 at 300+, 0.201495 at 2500+, 0.180975 at 5000+, 0.170715 at 10000+ | Verified from JSMSEMI mainland manufacturer site | Yes, package is SOT-223 |
| Pending verification | [C51038980](https://item.szlcsc.com/53687136.html) | `FS1117-3.3` | FOSAN (富捷/富信) | SOT-89-3L | 16K+ stock; RMB 0.228475 at 10+, 0.18145 at 100+, 0.157985 at 300+, 0.14041 at 1000+, 0.126255 at 5000+, 0.119225 at 10000+ | Verified from the manufacturer document footer/site and domestic brand listing | Yes, leaded SOT-89-3L |
| Pending verification | [C56232792](https://item.szlcsc.com/60500195.html) | `YT1117-3.3` | YONGYUTAI (永裕泰) | SOT-223 | 20K stock; RMB 0.3268 at 10+, 0.2596 at 100+, 0.226 at 300+, 0.2008 at 2500+, 0.1807 at 5000+, 0.1706 at 10000+ | Verified from YONGYUTAI mainland company site and domestic brand listing | Yes, package is SOT-223 |

The storefront rows establish catalog identity, package, visible stock and price only. They do not establish electrical suitability.

## Manufacturer-document gate

### JSMSEMI `AMS1117-3.3V`, C5205141

- Document: AMS1117 Series, revision `V2.0`, 8 pages, retrieved 2026-10-19.
- Document URL: [LCSC-hosted manufacturer PDF](https://atta.szlcsc.com/upload/public/pdf/source/20251120/ED6FE37518F2A78F0458A5A0FEBF462A.pdf).
- Manufacturer source: [JSMSEMI product page](https://www.jsmsemi.com/AMS1117-3.3V/) and the PDF footer `www.jsmsemi.com`.
- Decisive sections: General Description; Features; Ordering Information; page 1.
- Evidence: the datasheet describes the series as a `0.8A Bipolar Linear Regulator` and lists maximum output current `0.8A`, SOT-223-3, maximum input voltage 15 V, and fixed 3.3 V ordering.
- Fit conclusion: fails the stated minimum 1 A continuous output requirement.
- Risk: the LCSC row's 1.2 A marketplace parameter conflicts with the exact linked manufacturer datasheet. Do not use the marketplace value to qualify this part.
- Errata/application note: no separate exact-variant erratum or application note was located in the checked manufacturer material; the datasheet itself is sufficient to reject the row on current rating.

### FOSAN `FS1117-3.3`, C51038980

- Document: FS1117, 5 pages, no printed revision or document date visible, retrieved 2026-10-19.
- Document URL: [LCSC-hosted PDF with `www.fosan.vip` footer](https://atta.szlcsc.com/upload/public/pdf/source/20260513/BAE4C9FFF05F0347D7489EAD8E778D63.pdf).
- Manufacturer source: [FOSAN site](https://www.fosan.vip/); the PDF footer identifies `www.fosan.vip`.
- Decisive sections: Absolute Maximum Ratings page 1; Electrical Characteristics page 2; SOT-89-3L mechanical drawing page 4.
- Electrical evidence: `1117-3.3` is tested at `Vin=5V` and 10 mA; for `10mA < Io < 1A`, the table states `5V < Vin < 12V` and output limits 3.234 V to 3.366 V. Dropout at 1 A is 1.1 V typical and 1.3 V maximum. Quiescent current is 2 mA typical and 5 mA maximum.
- Fit conclusion: output-current and dropout numbers are compatible with the requested topology, but the strict full-load input condition excludes exact 5.000 V as written. Keep pending until the manufacturer confirms operation at the actual 5 V tolerance range or the input is guaranteed above 5 V.
- Thermal evidence: SOT-89 junction-to-ambient thermal resistance is listed as 250 C/W; operating current is listed as 1000 mA and maximum input voltage as 15 V.
- Risk: at 1.7 W nominal dissipation, 250 C/W implies an idealized junction rise of about 425 C before any ambient temperature is added. This is not a viable 1 A continuous design point for the listed package without a substantially different thermal solution, which the document does not establish.
- Errata/application note: no separate exact-variant erratum or application note was found in the checked material; the datasheet's fixed-output application circuit is the available reference. Verify input/output capacitor requirements and the final thermal copper design before use.

### YONGYUTAI `YT1117-3.3`, C56232792

- Document: YT1117 Series, revision `Rev.-2.0`, 9 pages, retrieved 2026-10-19.
- Document URL: [LCSC-hosted PDF with `www.yongyutai.com` footer](https://atta.szlcsc.com/upload/public/pdf/source/20261008/011272CA3967DB2DE62F0D4E35FB8148.pdf).
- Manufacturer sources: [YONGYUTAI company profile](https://www.yongyutai.com/gongsijianjie/) and [YONGYUTAI site](https://www.yongyutai.com/).
- Decisive sections: absolute maximum ratings page 2; fixed-output operating conditions and electrical characteristics pages 3-5; package drawings pages 7-9.
- Electrical evidence: the 3.3 V row is specified for `0 <= IOUT <= 1A` and `4.75V <= VIN <= 10V`, with output limits 3.235 V to 3.365 V. Dropout at 1 A is 1.20 V typical and 1.30 V maximum. Quiescent current is 5 mA typical and 10 mA maximum. Current limit is 1.4 A typical, 1.6 A maximum and 1.8 A minimum as printed in the table.
- Fit conclusion: best electrical match among the three rows for nominal 5 V input and 1 A output.
- Thermal evidence: SOT-223-3L thermal resistance without heat sink is listed as 120 C/W; maximum operating junction temperature is 150 C in the absolute-maximum table, while the operating junction range is -40 C to +125 C.
- Risk: at 1.7 W nominal dissipation, 120 C/W implies an idealized junction rise of about 204 C before ambient temperature is added. The package cannot be approved for continuous 1 A at 5 V without a board-specific thermal design that demonstrates a much lower effective thermal resistance.
- Errata/application note: no separate exact-variant erratum or application note was found in the checked material. The datasheet includes a typical application circuit; confirm the required input/output capacitor type, value and ESR before layout because the extracted document does not provide a complete capacitor specification.

## Dissipation and thermal assessment

Nominal regulator dissipation, excluding ground-current contribution:

```text
P_LDO = (Vin - Vout) * Iout
      = (5.0 V - 3.3 V) * 1.0 A
      = 1.7 W
```

Approximate input-side dissipation including typical quiescent current is about 1.704 W for JSMSEMI, 1.702 W for FOSAN, and 1.705 W for YONGYUTAI. The requested nominal figure remains 1.7 W.

For a 25 C ambient and a 125 C junction target, the effective junction-to-ambient resistance would need to be at most:

```text
Rtheta_JA <= (125 C - 25 C) / 1.7 W = 58.8 C/W
```

The documented 250 C/W FOSAN SOT-89 value and 120 C/W YONGYUTAI SOT-223 value exceed that threshold before considering enclosure, copper, airflow, tolerances or higher ambient temperature. No physical thermal measurement was available, so this remains an analysis result rather than a board validation.

## Final and pending lists

### Final candidates

None. The three rows do not provide a documented, thermally credible 1 A continuous solution at 5 V to 3.3 V under the information available.

### Pending verification

- `YT1117-3.3`, C56232792: electrically strongest; requires board-level thermal analysis/measurement, capacitor confirmation, and lifecycle/batch confirmation.
- `FS1117-3.3`, C51038980: requires confirmation that exact 5 V input is covered at 1 A, plus board-level thermal analysis/measurement and capacitor confirmation.

### Rejected

- `AMS1117-3.3V`, C5205141: exact linked manufacturer datasheet limits the series to 0.8 A.

## Adapter and evidence limits

The referenced `lcsc-mcp-server-node` project was not installed or configured. No public LCSC API is claimed. Discovery used the domestic storefront/browser path and its visible `国产品牌` filter. No ordering, cart submission, account action, hardware operation or software installation was performed.

The live stock and price figures are dated snapshots. The manufacturer PDFs were read from LCSC-hosted copies whose footers identify the respective manufacturers; FOSAN's PDF has no printed revision/date, so its document freshness is limited to the checked source snapshot date. No independent thermal measurement, PCB copper-area calculation, capacitor ESR validation, lifecycle confirmation or manufacturer clarification was available.

## Actual commands and browser evidence

Commands run included:

```powershell
Get-Content -Raw C:\Users\Admin\.agents\skills\embedded-developer\SKILL.md
Get-Content -Raw C:\Users\Admin\.agents\skills\embedded-developer\references\sourcing.md
Get-Content -Raw C:\Users\Admin\.agents\skills\embedded-developer\references\lcsc-mcp.md
Get-Content -Raw C:\Users\Admin\.agents\skills\embedded-developer\references\sources.md
```

Browser path and visible actions:

```text
https://www.szlcsc.com/
search: 1117 3.3
category: 线性稳压器(LDO)
filter: 国产品牌
```

The browser showed the three rows and the stock/price values recorded above. The exact item pages exposed the PDF links recorded in the manufacturer-document section. PDF text was read locally from temporary copies using the already-installed Python `pypdf` package; no software was installed and no target files other than this report and `evidence.json` were written.
