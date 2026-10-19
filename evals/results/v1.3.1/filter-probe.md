# szlcsc multi-filter probe

Observed 2026-10-19 through the built-in browser and public read-only replay.

## MLCC brand IDs

The MLCC aggregation returned:

| Brand | ID |
| --- | ---: |
| CCTC(三环) | 11714 |
| FH(风华) | 63 |
| FOJAN(富捷) | 13046 |
| LEACAP(利容) | 17158 |

## Separator test

Endpoint: `POST https://list.szlcsc.com/category/product`.

| Request field | Test value | HTTP/business result | Interpretation |
| --- | --- | --- | --- |
| `brandIdFilter` | `11714,63,13046,17158` | 200 / 200 / zero records | Comma is not the multi-value syntax |
| `brandIdFilter` | `11714$63$13046$17158` | 200 / 200 / product records | `$` is accepted |
| `standardFilter` | `0402,0603` | 200 / 200 / zero records | Comma is not the multi-value syntax |
| `standardFilter` | `0402$0603` | 200 / 200 / product records | `$` is accepted |
| both fields | `$` separated | 200 / 200 / product records | Brand and package filters compose |

The UI also showed `品牌=多个值` and `封装/规格=多个值` after selecting several items. The direct replay returned records whose package values were 0402 or 0603 and whose visible brands included FOJAN among the first page.

## Package policy

MLCC package values are literal strings such as `0402` and `0603`. IC package values are category-specific and must be read from that category's aggregation, using exact names such as `SOP-8`, `SOT-23`, `WSON`, `DFN-8(4x4)` or `DFN-8(3x3)` when exposed. The local Skill now permits WSON/DFN when the user accepts hand soldering, subject to exact footprint, exposed-pad, thermal-pad, rework and manufacturer-land-pattern checks. BGA/WLCSP remain deprioritized.

## Catalog IDs

The verified leaf IDs are MLCC `313` and LDO `387`; MLCC parent capacitor category `312` was also observed. They are stored in `references/szlcsc-catalog.md` as dated routing metadata. They should be reused to avoid rediscovery, but new categories and endpoint changes must be revalidated.
