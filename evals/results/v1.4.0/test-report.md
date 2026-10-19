# A–E 国内直连选型测试

日期：2026-10-19（Asia/Shanghai）。传输：无 Cookie、无 token 的 `szlcsc.com` 公开只读搜索接口；未使用 MCP。所有行都是 marketplace candidates / pending verification，未直接升级为最终推荐。

## MCP 必要性

本轮五类测试均可由 `so.szlcsc.com/query/product` 直连完成。新增的 `scripts/szlcsc-search.mjs` 不依赖 Node MCP SDK、MCP server、`local/lcsc-mcp.json` 或国际 LCSC 接口。

因此 MCP 不是 Skill 的硬依赖。可删除的可选组件包括：

- `lcsc-mcp-server-node` 独立 checkout、其 `node_modules` 和构建产物；
- `scripts/lcsc.mjs` 及其 MCP 专用离线/运行时测试；
- `local/lcsc-mcp.json`；
- `references/lcsc-mcp.md` 及国际 MCP 评测证据。

删除它们仍保留嵌入式系统设计、原厂文档门槛、国内目录缓存和国内直连候选发现。保留它们的价值是国际 LCSC/JLCPCB 回退、既有 MCP 工具互操作和补充 C 编号查号。

## Test A — 0603 MLCC, 100nF, ≤±5%, ≥16V, mainland brand

查询：`catalogIdFilter=313`, `keyword=100nF`, `standardFilter=0603`, `brandPlaceFilter=中国大陆`。接口返回 91 项。

| 状态 | C 编号 | MPN | 品牌 | 封装 | 商城字段 |
| --- | --- | --- | --- | --- | --- |
| pending verification | C88136 | 0603B104J500NT | FH(风华) | 0603 | 100nF ±5% 50V |
| rejected by marketplace tolerance | C3012381 | CSA0603X7R104K500JT | HRE(芯声) | 0603 | 100nF ±10% 50V |
| rejected by marketplace tolerance | C5137636 | FCC0603B104K500CT | FOJAN(富捷) | 0603 | 100nF ±10% 50V |

Only C88136 passes the marketplace text for capacitance, tolerance, voltage and package. Its exact dielectric still requires the exact manufacturer datasheet; the marketplace description contains generic material text and cannot by itself prove the exact variant is X5R/X7R.

## Test B — 1kΩ automotive resistor, 0402/0603/0805, tolerance ≤5%, mainland brand

查询：`catalogIdFilter=439`, `keyword=1K`, `standardFilter=0402$0603$0805`, `labelFilter=车规级`, `brandPlaceFilter=中国大陆`。接口返回 29 项；返回聚合也标记 `车规级`。

| 状态 | C 编号 | MPN | 品牌 | 封装 | 商城字段 |
| --- | --- | --- | --- | --- | --- |
| pending verification | C7471239 | FRQ0402J102 TS | FOJAN(富捷) | 0402 | 1kΩ ±5%, 车规级/AEC-Q200 |
| pending verification | C7468527 | FRQ0603F1001TS | FOJAN(富捷) | 0603 | 1kΩ ±1%, 车规级/AEC-Q200 |
| pending verification | C7468508 | FRQ0805F1001TS | FOJAN(富捷) | 0805 | 1kΩ ±1%, 车规级/AEC-Q200 |

These three satisfy the marketplace-level test. Exact AEC-Q200 qualification, resistor construction, power rating and tolerance must still come from the manufacturer document.

## Test C — fixed 3.3V LDO, ≥1A, mainland plus Taiwan candidate

查询：`catalogIdFilter=387`, `keyword=3.3V`, separately with `brandPlaceFilter=中国大陆` and `中国台湾`.

| 状态 | C 编号 | MPN | 品牌/来源 filter | 封装 | 商城字段 |
| --- | --- | --- | --- | --- | --- |
| pending verification | C78777 | CJT1117B-3.3 | CJ(江苏长电/长晶), mainland | SOT-223 | 3.3V 1A 15V |
| pending verification | C71121 | LD1117AG-33-AA3-A-R | UTC(友顺), Taiwan filter | SOT-223-4 | 3.3V 1A 15V |

Both are marketplace candidates. The previous exact-document gate still applies: current rating, dropout, stability capacitors, package thermal resistance and the 1.7W nominal dissipation at 5V→3.3V/1A must be checked.

## Test D — 4-channel, 12-bit ADC, 94.4kHz, I2C/SPI, 8-pin

查询：`catalogIdFilter=614`, `keyword=12位 4通道`.

| 状态 | C 编号 | MPN | 品牌 | 封装 | Marketplace signal |
| --- | --- | --- | --- | --- | --- |
| pending exact-document gate | C2669914 | MAX11612EUA+T | ADI(亚德诺)/MAXIM(美信) | uMAX-8 | 12-bit, I2C-compatible, 4-channel/94.4ksps candidate |

This is the strongest direct hit. The exact manufacturer data sheet should be treated as the authority for channel count, 94.4ksps operating mode, interface timing and the exact uMAX-8 ordering variant. The official Analog Devices/MAXIM data-sheet route was identified for this part.

## Test E — mainland PMOS

查询：`catalogIdFilter=381`, `keyword=P沟道`, `brandPlaceFilter=中国大陆`.

| 状态 | C 编号 | MPN | 品牌 | 封装 | Marketplace signal |
| --- | --- | --- | --- | --- | --- |
| pending verification | C15903 | CJ3407 | CJ(江苏长电/长晶) | SOT-23 | P-channel, −30V, −4.1A |
| pending verification | C8547 | CJ2301 S1 | CJ(江苏长电/长晶) | SOT-23 | P-channel, −20V, −2.3A |
| pending verification | C8549 | CJ2305 | CJ(江苏长电/长晶) | SOT-23 | P-channel, −12V, −4.1A |

## Validation

- Direct domestic helper unit tests: 3/3 passed.
- All five live domestic queries returned HTTP 200, business code 200 and recognized product records.
- Distinct marketplace discovery rows collected: 12 across A–E; eight representative rows are recorded above. The “at least five” threshold is interpreted as total across the A–E batch, not five per test. If the intended threshold is five per test, this run does not meet it.
- Final candidates with completed manufacturer-document gate: 0. All rows remain marketplace candidates or pending verification.
- Manufacturer-document gate: not completed for every row in this discovery pass; rows remain pending verification. The search result is procurement discovery evidence, not final electrical approval.
