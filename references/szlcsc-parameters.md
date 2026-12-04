---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Domestic parametric selection — category filters first

Use the category's actual selectors before keyword search. Cache checked 2026-10-20, Asia/Shanghai, from `POST https://list.szlcsc.com/category/product`, using blank `keyword`. Browser requests on the MLCC page independently established the wire encoding. The full machine-readable fields, units and exact value lists for the five tested categories are in [szlcsc-filter-schema.json](szlcsc-filter-schema.json). Read only the requested catalog's fields; refresh `--facets` if a needed field/value is absent or the response contradicts the cache.

## Request model

`--catalog-id` without `--keyword` chooses the category endpoint. `--keyword` is optional and selects `https://so.szlcsc.com/query/product`; reserve it for exact MPNs or concepts the facet metadata cannot express. A blank keyword is valid with a category ID.

| Metadata ID | Request body property | Value convention |
| --- | --- | --- |
| `queryProductGradePlateId` | `brandIdFilter` | Numeric brand IDs joined by `$`; preserve the display-name/code map |
| `queryProductStandard` | `standardFilter` | Exact package strings joined by `$` |
| `queryPlaceProduction` | `brandPlaceFilter` | `中国大陆`, `中国台湾`, `国际`; explicit unions use `$` |
| `queryProductLabel` | `labelFilter` | Exact labels joined by `$`; qualification lead, not certification proof |
| `param_<id>...` | `queryParameterValue` | URL-encoded value/field pairs; see below |

The category page's `国产品牌` quick checkbox instead uses `brandOriginFilter: "中国大陆$中国台湾"`; the keyword search page uses `brandPlaceFilter` for that checkbox. Do not equate it with mainland-only filtering. Under the default sourcing profile, prefer `brandPlaceFilter: "中国大陆"`; query Taiwan separately when requested.

Record brand codes whenever a brand filter is used. Keep the storefront display name and numeric code together, for example `FH(风华) → 63`, `CCTC(三环) → 11714`, `FOJAN(富捷) → 13046`, and `LEACAP(利容) → 17158`. The code is a `szlcsc` request identifier, not a corporate identity proof; use the marketplace's displayed region classification as the authority for this workflow. The full per-catalog map is stored in `szlcsc-filter-schema.json` under `brand_codes`.

To select values, join repeated `value@field_id` pairs with `$`, then call `encodeURIComponent()` on the entire string exactly once. Do not encode each token twice, use commas, or join values before a single field suffix.

```js
const decoded = '±5%@param_10952_s$±1%@param_10952_s$35V@param_10953_n';
const queryParameterValue = encodeURIComponent(decoded);
// %C2%B15%25%40param_10952_s%24%C2%B11%25%40param_10952_s%2435V%40param_10953_n
const lastParamName = 'param_10953_n';
```

Within a field these selected values act as alternatives; selected fields compose. Browser `/parameter` calls update facet availability; `/category/product` applies the selection to the product list. In the tested UI, filling the numeric min/max boxes only narrowed the displayed choices: it did not add a numeric-range clause to the final request. For threshold requirements, enumerate the available values satisfying the threshold with unit-aware comparisons, then verify returned parameters. Do not invent an unobserved range syntax or silently substitute price limits for voltage/current.

## Checked electrical fields and common values

Use the exact cached strings, including unit spelling. A `-` value is unknown, not a passing specification. Every list below comes from that category's aggregation rather than a global dictionary.

### MLCC — catalog 313

| Parameter | Metadata ID | Common exact values |
| --- | --- | --- |
| 容值 | `param_10951_n` | `100nF`, `1uF`, `10uF`; unit list pF/nF/uF/mF/F |
| 精度 | `param_10952_s` | `±1%`, `±2%`, `±2.5%`, `±5%`, `±10%`, `±20%`; asymmetric values are separate entries |
| 额定电压 | `param_10953_n` | `6.3V`, `10V`, `16V`, `25V`, `35V`, `50V`, `63V`, `100V`; full list includes kV |
| 温度系数 | `param_10954` | `C0G`, `NP0`, `X5R`, `X7R`, `X7S`, `X7T`, `X8R`, `Y5V`; full spelling list in JSON |
| 商品标签 | `queryProductLabel` → `labelFilter` | `高Q电容`, `AEC-Q200`, `车规级` |

For symmetric tolerance ≤5%, select `±5%$±2.5%$±2%$±1%`, not ±10% near matches. Dielectrics are not a single lexical quality scale: explicitly state accepted classes when interpreting “not below X5R.” For example, accepting X5R/X7R does not imply accepting X7S solely because its temperature endpoint is higher; consider its allowed capacitance variation.

### Chip resistor — catalog 439

| Parameter | Metadata ID | Common exact values |
| --- | --- | --- |
| 电阻类型 | `param_11154` | `厚膜电阻`, `薄膜电阻`, `金属膜电阻`, `金属箔电阻`, `绕线电阻`, `保险电阻`, `碳膜电阻`, `碳成分电阻`, `陶瓷电阻`, `平面无感功率电阻` |
| 阻值 | `param_10835_n` | `0Ω`, `100Ω`, `1kΩ`, `10kΩ`; unit list mΩ/Ω/kΩ/MΩ |
| 精度 | `param_10836_s` | `±5%`, `±3%`, `±2%`, `±1%`, `±0.5%`, `±0.25%`, `±0.2%`, `±0.1%`, `±0.05%`, `±0.02%`, `±0.01%`, `±0.005%` |
| 商品标签 | `queryProductLabel` → `labelFilter` | `AEC-Q200`, `车规级` |

Example: `standardFilter: "0402$0603$0805"`, `labelFilter: "车规级"`, `1kΩ@param_10835_n`, plus the accepted precision pairs. A catalog tag helps retrieve the requested class; exact qualification remains a separate evidence field.

### MOSFET — catalog 381

| Parameter | Metadata ID | Complete observed values |
| --- | --- | --- |
| 类型 | `param_31730` | `N沟道`, `N沟道+P沟道`, `P沟道`, `-` |
| 数量 | `param_11379` | `1个N沟道`, `1个P沟道`, `1个N沟道+1个P沟道`, `2个N沟道`, `2个P沟道`, `2个N沟道+2个P沟道`, `3个N沟道`, `3个N沟道+3个P沟道`, `4个N沟道`, `4个P沟道`, `5个N沟道`, `6个N沟道`, `6个N沟道+6个P沟道`, `-` |
| 商品标签 | `queryProductLabel` → `labelFilter` | `AEC-Q101`, `AEC-Q100` |

“数量” denotes integrated channel topology, not stock or order quantity. Single PMOS: `P沟道@param_31730$1个P沟道@param_11379`. Keep N+P dual parts out of a single-P-channel result unless requested.

### ADC — catalog 614

| Parameter | Metadata ID | Common exact values |
| --- | --- | --- |
| 通道数 | `param_14548_n` | `1`, `2`, `4`, `8`, `16`, `24`, `32`; full list in JSON |
| 分辨率(位) | `param_14551` | `8`, `10`, `12`, `12位`, `14`, `16`, `16位`, `18`, `20`, `24`, `32` |
| 采样率 | `param_14550_n` | `10Hz`, `1kHz`, `10kHz`, `94.4kHz`, `1MHz`; use actual metadata for further rates |
| 接口类型 | `param_14546` | `I2C`, `I2S`, `I3C`, `JESD204B`, `CMOS`, `LVDS`, `SMBus`, `SPI`, `UART`, `串口`, `串行`, `并口`, `-` |

The same 12-bit resolution appears under both `12` and `12位`; select both if the task permits either catalog spelling. For I2C **or** SPI, add one pair for each. For 8-pin packages, select exact 8-pin facet names such as `MSOP-8`, not a substring query or the whole package family. Sampling rate here is a catalog acquisition-rate field; validate aggregate/per-channel throughput and bus timing for implementation.

### LDO — catalog 387

| Parameter | Metadata ID | Common exact values |
| --- | --- | --- |
| 输出类型 | `param_10849` | `固定`, `可调`, `可调与固定`, `-` |
| 输出通道数 | `param_13304_n` | `1`, `2`, `3`, `4`, `6`, `7`, `9`, `-` |
| 输出电压 | `param_13306_s` | `1V`, `1.2V`, `1.8V`, `2.5V`, `3.3V`, `5V`; adjustable ranges are distinct strings |
| 输出电流 | `param_13311_n` | `100mA`, `300mA`, `500mA`, `1A`, `1.5A`, `2A`, `3A`, `5A` |
| 商品标签 | `queryProductLabel` → `labelFilter` | `AEC-Q100`, `车规级` |

Fixed 3.3V selection needs both `固定@param_10849` and `3.3V@param_13306_s`. An output voltage range covering 3.3V is not the same as a fixed 3.3V ordering option. For ≥1A, choose the listed current values ≥1A using mA/A conversion. The marketplace current is a discovery field; previous AMS1117 counterexamples and thermal/continuous-current checks still apply.

## CLI and refresh

```powershell
$skillDir = Join-Path $env:USERPROFILE '.agents/skills/embedded-developer'
node "$skillDir/scripts/szlcsc-search.mjs" --catalog-id 313 --facets --out ./mlcc-facets-new.json
node "$skillDir/scripts/szlcsc-search.mjs" --catalog-id 313 --schema-file ./mlcc-facets-new.json --standard 0603 --brand-place 中国大陆 --param '容值=100nF' --param '精度=±5%$±2.5%$±2%$±1%' --param '额定电压=16V$25V$50V' --param '温度系数=X5R$X7R' --out ./mlcc-new.json
node "$skillDir/scripts/szlcsc-search.mjs" --catalog-id 381 --brand-place 中国大陆 --param '类型=P沟道' --param '数量=1个P沟道' --out ./pmos-new.json
```

Replace `$skillDir` with the installation path in the current environment when needed. The helper uses Node built-ins (`fetch`, `Response`, `AbortSignal.timeout`); validation was performed with Node 24.22.0. It has no MCP SDK dependency.

Single-quote `$` lists in PowerShell. `--param` accepts exact Chinese field names or verified IDs; repeat it for other fields. `--label`, `--standard`, `--brand-place`, `--brand-ids` map top-level selectors. Electrical values and label/package/origin selectors are checked against that catalog's metadata; numeric brand IDs receive syntax checks only. For a catalog without metadata, top-level selectors are explicitly marked unchecked rather than validated against a global dictionary.

When a needed field or value is missing, first save an unfiltered `--facets` receipt, inspect its exact values, then pass it with `--schema-file` as above. The importer checks success status, source endpoint and matching catalog ID; it accepts only supported field shapes. It uses the selected receipt without overwriting the bundled cache. Receipt provenance is recorded in the query output. Ordinary queries can omit `--schema-file` to use the dated bundled snapshot.

Existing output files are refused before network activity. `--out` saves the request, endpoint, timestamps, HTTP/business status and raw response. Failed HTTP/business/JSON/structure/identity checks exit nonzero and retain received JSON or text; a transport failure records unknown status explicitly. Valid empty results remain distinct from missing response structure. Stdout is a compact receipt; preserve the returned count and actual response page size, since the server can return fewer records than requested or cap totals.

Requests must be serialized; each new CLI query has a three-second initial gap and a 30-second timeout covering response body consumption, with no automatic retry loop. Keep `lcsc-mcp` installed and available as the already-authorized optional international fallback.

## Product and document normalization

`productVO.productId` is the domestic page ID; `productCode` is the C-number. Never build `/C<number>.html` or strip C and use that number as a domestic page ID. The real example `C3012381` maps to `productId=3517029`, hence `https://item.szlcsc.com/3517029.html`.

Documents live at `productVO.fileTypeVOList[].detailVOList[]`, grouped by `fileType`: `pdf_property` supplies datasheet leads and `certification_data_property` supplies certificates. Relative `fileUrl` is resolved against `https://atta.szlcsc.com/`; preserve absolute HTTP(S) URLs. For C3012381, the recorded file is `https://atta.szlcsc.com/upload/public/pdf/source/20220607/C4C6D1A5A6288D1A6A927211CD87897A.pdf`. Preserve file names, full URLs and JSON evidence paths rather than scanning the page's generic prose.

Read `paramLinkedMap` for the returned structured values. Explicit X7R/X7S certificate filenames can support dielectric-class initial screening without a second lookup for that fact. The parser also recognizes explicit X/Y/Z dielectric tokens, C0G/COG and NP0/NPO; embedded MPN substrings are excluded. Extraction and comparison use the same token grammar to avoid false conflicts caused by partial parsing. If structured X7R is included in an X7R/X7S family filename, retain the structured exact value and record filename family support; the family name is not a contradiction. If the structured value is absent and only a two-class family file is available, retain the two possible classes rather than inventing one. Actual incompatibility between the filename and structured value needs resolution. Filename screening does not prove latest revision or unrelated electrical specifications. Hosted manufacturer documents accelerate the remaining document gate; do not claim their revision is latest without checking it.
