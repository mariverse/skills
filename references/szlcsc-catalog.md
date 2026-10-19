# szlcsc catalog and filter metadata

This is a dated local metadata snapshot for the domestic `szlcsc.com` search route. It is a routing cache, not an electrical authority. Observed 2026-10-19 through the built-in browser and repeated with public read-only requests. Revalidate when the storefront schema, category, or returned aggregation changes.

## Verified catalog IDs

| Catalog | ID | Endpoint context | Verification |
| --- | ---: | --- | --- |
| 贴片电容（MLCC） | `313` | `list.szlcsc.com/category/product` numeric `catalogIdFilter` | category page `/catalog/313.html` |
| 线性稳压器（LDO） | `387` | `so.szlcsc.com/query/product` string `catalogIdFilter` | keyword search `1117 3.3` |

The parent category 电容 was observed as `312`; use the leaf category `313` for MLCC selection. Do not assume these IDs cover every IC family. For a new IC category, resolve the catalog ID from the visible category or search response, then save it with the date and exact page/query.

## Verified MLCC brand IDs

The MLCC category aggregation returned these `queryProductGradePlateId` values:

| User label | Storefront brand | `brandIdFilter` value |
| --- | --- | ---: |
| 三环 | `CCTC(三环)` | `11714` |
| 风华 | `FH(风华)` | `63` |
| 富捷 | `FOJAN(富捷)` | `13046` |
| 利容 | `LEACAP(利容)` | `17158` |

## Multi-value syntax

For the domestic category endpoint, multiple values use an ASCII dollar sign `$`, not an ASCII comma:

```json
{
  "catalogIdFilter": 313,
  "brandIdFilter": "11714$63$13046$17158",
  "standardFilter": "0402$0603"
}
```

The comma forms were replayed and returned HTTP 200 with `code: 200` but zero results. The dollar forms returned product records. Treat HTTP success alone as insufficient; require a recognized response and inspect result counts/identities.

For `so.szlcsc.com/query/product`, the observed LDO search uses the same `$` convention for multiple semantic values, for example `brandPlaceFilter: "中国大陆$中国台湾"` for the storefront's `国产品牌` checkbox. Use `brandPlaceFilter: "中国大陆"` when the requirement is mainland brands only.

## Package values

MLCC uses literal catalog values such as `0402`, `0603`, `0805` in `standardFilter`. These values are category-specific. IC categories expose their own package aggregation through the response's parameter metadata; use the exact returned names, such as `SOP-8`, `TSSOP`, `SOT-23`, `WSON`, `DFN`, `QFN`, or other catalog spelling, after verifying that category.

The user permits hand soldering WSON and DFN. The engineering filter should therefore classify packages by assembly difficulty rather than reject every bottom-terminated package:

- Prefer leaded SMD and larger passives when electrically comparable.
- Allow WSON/DFN when the user accepts the assembly method and the exact footprint, exposed pad, stencil/thermal-pad method, pad geometry and rework constraints are checked.
- Deprioritize BGA, WLCSP and very fine-pitch packages unless the design or assembly process justifies them.
- Keep package filtering separate from electrical suitability; the original-manufacturer package drawing and recommended land pattern remain mandatory.

## Example domestic MLCC request

```json
{
  "currentPage": 1,
  "pageSize": 30,
  "catalogIdFilter": 313,
  "brandIdFilter": "11714$63$13046$17158",
  "standardFilter": "0402$0603",
  "brandPlaceFilter": "中国大陆",
  "brandOriginFilter": "",
  "spotFilter": 1,
  "discountFilter": 1,
  "hasDataFile": false
}
```

Preserve the remaining fields from the current storefront request template. The response contains marketplace identity, package, stock and price observations; it does not satisfy the manufacturer-document gate.
