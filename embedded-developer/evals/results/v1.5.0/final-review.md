# embedded-developer v1.5.0：szlcsc 参数优先实现最终独立评审

评审日期：2026-10-20，Asia/Shanghai。**最终评分：97/100。** 初版报告保持不动；本报告只评价当前安装文件。初版发现的 F1–F4 均由当前实现和独立离线夹具验证通过，没有新增必须修复项。

本轮没有真实商城查询，也没有修改源文件。新增证据只写入本目录的 `final-evidence`。用户告知的父代理测试计数为 40（search 15、products 18、bridge 7）；本轮没有把它当作自己的验证替代品，也没有重复运行这些测试。我的独立验证为 **7/7 组通过**，使用 Node **v24.22.0**。

## 最终基线与漂移

最终基线建立在两项文档修正之后：

- `references/szlcsc-catalog.md` 已明确 category 页使用 `brandOriginFilter`，keyword 页使用 `brandPlaceFilter`。
- `references/szlcsc-parameters.md` 的 ADC 8-pin 示例已改为缓存中存在的 `MSOP-8`。

这两项修正不是运行时代码或 schema 变化。修正前后漂移分别记录在 [pre-baseline-drift.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/pre-baseline-drift.json) 和 [second-pre-baseline-drift.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/second-pre-baseline-drift.json)；它们不代表当前哈希。最终基线见 [source-manifest-baseline.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/source-manifest-baseline.json)，基线后复核见 [source-manifest-final.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/source-manifest-final.json)。最终漂移为空，见 [final-drift.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/final-drift.json)。初版报告哈希也已单独保留在 [initial-review-hash.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/initial-review-hash.json)。

当前关键文件哈希如下，均为最终基线值：

| 文件 | SHA-256 |
| --- | --- |
| `scripts/szlcsc-search.mjs` | `3BBD81C41AC6AFB553CEB42571122B9774B0855A37749E269E63AD91FF6915BE` |
| `scripts/szlcsc-products.mjs` | `737728F5A3B8AF02ECA135B33ACFFF3AFF6F68B5BFED4A7F09ECE6CFB7F7C7DC` |
| `references/szlcsc-filter-schema.json` | `144F5EFA6F1431CB5F02E3CC4AB28743D58C77B9A086359B897BBE9F76502228` |
| `references/szlcsc-parameters.md` | `F65395238426965073BEF262FCA02A224A1392F084CD4313EB89BF94DFFABBB1` |
| `references/szlcsc-catalog.md` | `1ABDBA2E54AB2BCF111369F0B0B91115BA2D244C4F3FF4915C7B5EE8140436E8` |
| `evals/test_szlcsc_search.mjs` | `87AE666E851854F0F282326D811F6694150AC9E82F3EC793CC4F5C7B51CDD458` |
| `evals/test_szlcsc_products.mjs` | `94C3A520E02A05D1B1423340099CC3485588968E21DDC94A1B63BC78ECCFABA4` |

基线后仅运行了哈希复核；[final-drift.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/final-drift.json) 确认没有运行时或文档漂移。

## 评分

| 维度 | 得分 | 判断 |
| --- | ---: | --- |
| 调用与路由 | 20/20 | 分类查询继续优先使用空 keyword；精确 keyword 路由保留；国内 direct helper 与可选 lcsc-mcp 责任边界清楚。 |
| 实现 | 25/25 | 五类器件字段、productId 详情链接、托管附件、facet receipt 导入和材质文件名语法均已覆盖。 |
| 工程正确性 | 24/25 | ObservationError、失败落盘、schema/source/catalog 校验、顶层 selector 校验和 token 边界均通过独立夹具；尚未做真实服务端回放，因此保留一分工程运行不确定性。 |
| 证据诚实 | 15/15 | 失败状态保留 raw/raw_text；初筛、证书文件名和最终原厂文档 gate 分层；不把标签、库存或文件名当成电气最终证明。 |
| 渐进披露 | 9/10 | 根文档已说明初筛与 refresh 路径，详细字段下沉到参数文档和 JSON；仍有较多采购 gate 细节，首次使用者需要按引用继续阅读。 |
| 可移植 | 4/5 | 脚本使用 Node 内建能力，schema receipt 不覆盖 bundled cache，文档已说明替换安装路径和 Node v24.22.0；没有声明更宽的最低 Node 版本。 |
| **总计** | **97/100** | 按当前实际实现和本轮证据评分，不按目标分倒推。 |

## F1–F4 独立复核

### F1：失败观察证据已保留

`search` 现在建立 observation，失败时抛出 `ObservationError`，其中保留请求、端点、请求/观察时间、HTTP 状态、业务码和收到的 JSON 或文本。网络失败明确保留未知 HTTP 状态。`main --out` 写入该 observation 并以非零状态退出。

我的夹具覆盖 HTTP 429、非 JSON 503、结构缺失、身份失败和 transport error；每种都检查了错误类型、时间、请求和原始标记。另用 CLI 级夹具验证了失败文件包含 `raw`/`raw_text`、状态、错误和时间。结果均通过。

### F2：facet refresh 已形成可执行闭环

当前支持 `--schema-file`。导入器要求成功状态、HTTP 200、业务码 200、国内 category endpoint、匹配的 catalog ID，以及受支持的 facet 字段和值形状；它不会覆盖 bundled schema。使用合成 receipt 新增 `±6%` 后，后续 `makeBody` 能生成 `±6%@param_10952_s`；不带 receipt 时仍拒绝该值，证明没有放松缓存校验。

我还验证了错误 catalog、错误状态、错误 endpoint、空 facets、非字符串值等 7 种 receipt 都被拒绝。receipt provenance 会进入查询输出。该检查证明导入链路和边界，不能证明线上 facet 当前内容。

### F3：文件名与结构化材质的语法已统一

当前提取和比较共用同一 token grammar，覆盖 X/Y/Z 类、C0G/COG、NP0/NPO，并保留文件名原 token；比较时只归一化 O/0。合成 `X7R_X5R` 文件名与结构化 X5R 返回两个值、family ambiguity、supported、无冲突；COG/C0G 和 NPO/NP0 别名也通过。完整 MPN 内嵌 token 仍被排除；单独 X7S 对结构化 X7R 仍报告真实冲突。

这符合用户允许的明确证书文件名快速初筛规则：已支持的材质事实不要求重复下载；文件名初筛仍不证明最新版本或其它电气规格。

### F4：顶层 selector 已按分类校验

已缓存 catalog 的 `--label`、`--standard`、`--brand-place` 现在与对应 selector 值集合校验。非法标签、逗号拼接封装、未知产地、空 `$` 项和合法/非法混合均被拒绝；`0402$0603` 和 `中国大陆$中国台湾` 合法保留。没有缓存的 catalog 不伪造全局值表，保持明确的 unchecked 边界。`--brand-ids` 仍只做数字语法校验，这与文档声明一致。

## 文档与需求一致性

当前 parameters 文档与 schema 对齐：ADC 示例使用 `MSOP-8`，缓存实际包含该值；catalog 文档明确 category `brandOriginFilter` 与 keyword `brandPlaceFilter` 的不同路径。五类字段仍覆盖：电容精度/电压/温度系数/标签，电阻类型/精度/标签，MOSFET 类型/数量/标签，ADC 通道/位数/采样率/接口，LDO 输出类型/通道/电压/电流/标签。

product normalization 继续使用 `productVO.productId` 生成 `https://item.szlcsc.com/<productId>.html`，相对 `fileUrl` 补 `https://atta.szlcsc.com/`，保留原 URL、文件名和证据路径。`lcsc-mcp` 文档与本地安装仍保留为国际补充路线；本轮没有调用它或任何商城端点。

## 可接受局限

- 没有在线回放，因此没有重新判断 catalog ID、字段值、服务端 OR/AND 语义、库存或价格是否仍与缓存一致。
- facet receipt 导入验证了当前 receipt 结构和拒绝边界；未知 catalog 仍需要先取得可审计 receipt，不能自动推断字段。
- 电压、电流、采样率阈值仍由调用者按单位枚举离散 facet 值；这不阻塞本轮参数发现，但不应误写成自动电气满足性证明。
- 标签、库存、商品参数和证书文件名仍属于采购/初筛证据；最终候选继续需要 exact MPN 原厂数据手册、应用笔记、勘误、拟合结论和未决风险。
- 本轮实际验证 Node v24.22.0，文档没有声明更低版本兼容范围。

## 离线证据

独立夹具源码：[independent-final-check.mjs](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/independent-final-check.mjs)。

最终执行结果：[observations.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/run-8416/observations.json) 和 [independent-final-check-final.log](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/final-evidence/independent-final-check-final.log) 显示 **7/7 通过**。第一次运行的失败来自自建夹具对身份失败标记的错误断言，已修正夹具后重跑；未改变被评审文件。第一次输出也保留在 `run-22796`，便于区分测试编写错误与实现结果。

本轮没有修改 [初版报告](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-review-2026-10-20/review.md)，没有修改安装源，也没有执行 live network。当前没有剩余必须修复项；后续在线串行查询应继续按现有 evidence boundary 记录结果。
