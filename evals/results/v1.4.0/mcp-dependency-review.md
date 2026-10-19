# embedded-developer MCP 依赖拆分评审

- 日期：2026-10-19
- 范围：`SKILL.md`、`references/lcsc-mcp.md`、`references/szlcsc-catalog.md`、`scripts/szlcsc-search.mjs`、MCP server 的 package/lock、本地配置及相关评测引用。
- 源文件：未修改。
- 评分：**86/100**
- 判定：**可以删除 MCP 运行时组件，但必须先完成引用和评测清理。**

## 删除后保留的能力

- **嵌入式系统设计：完整。** `SKILL.md` 及硬件、MCU、外设、实时、功耗、平台、嵌入式 Linux、生命周期和验证参考均不依赖 MCP SDK 或 server。
- **原厂文档门槛：完整。** `SKILL.md:41`、`references/sourcing.md:17-20` 和 `references/sources.md:3-7` 仍要求精确 MPN/后缀/封装、最新 datasheet、应用笔记/errata、版本日期、决定性章节、适配结论和未决风险。商城结果仍只能作为采购发现证据。
- **国内直连候选搜索：保留。** `scripts/szlcsc-search.mjs` 只使用 Node 内置 `fetch`，直连 `https://so.szlcsc.com/query/product`，支持分类、关键词、品牌归属、品牌 ID、封装/规格、标签、分页和价格/库存等候选字段。3/3 离线测试通过；2026-10-19 在线 LDO 查询返回 HTTP 200、业务码 200、总数 1500 和 3 条记录。
- **目录路由元数据：保留。** `references/szlcsc-catalog.md` 的常用分类 ID、品牌 ID 和 `$` 多值语法仍可用于国内搜索路由。

## 删除后明确缺失的能力

- 国际 LCSC/JLCPCB 回退和 MCP 工具互操作。
- 旧 MCP 的 `lcsc_detail` C 编号详情查询。
- 旧 MCP 的 `lcsc_datasheet` 链接获取能力。
- MCP 专用离线/运行时评测。
- 国内 helper 的实时详情、原厂文档读取、版本验证和电气适配判断；这些仍需走制造商官方来源流程。

国内直连搜索不是旧 MCP 的功能等价替代：当前 helper 没有 datasheet URL 归一化字段、没有详情 API、没有超时/重试/共享限流，也不做 MPN/参数满足性校验。它足够支撑候选发现，但不能把 HTTP 200 或商城描述当作最终器件结论。

目录文件是日期化静态导航快照，不是实时库存/价格/详情缓存；覆盖常见电子元件，明确遗漏连接器、机械件、工具和耗材。`国产品牌` 的观测值为 `中国大陆$中国台湾`，所以 mainland-only 查询必须使用 `brandPlaceFilter=中国大陆`，不能把 `国产品牌` 当作同义路由。

## 必须修复项

1. **清理硬引用。** 删除或改写 `SKILL.md:25`、`references/sourcing.md:43-47`、`references/sources.md:26` 中对 `references/lcsc-mcp.md`、`lcsc-mcp-server-node` 和 MCP adapter 的引用。
2. **清理评测入口。** 删除/改写 `evals/test_lcsc_bridge.mjs`、`evals/test_lcsc_runtime.mjs`、`evals/test_runner.py` 中对 `scripts/lcsc.mjs`、`local/lcsc-mcp.json`、MCP SDK 和 server checkout 的读取；同步更新 `evals/README.md`。
3. **处理历史证据。** `evals/provenance.md` 和 `evals/results/v1.3.0` 仍描述 MCP 安装和运行。若保留，必须标为归档资料；否则删除后更新 provenance，避免默认验证或文档链接断裂。
4. **明确剩余硬依赖。** 删除 MCP 后国内 helper 仍要求 Node.js 18+（全局 `fetch`）、公网 DNS/TLS 和 `so.szlcsc.com` 可达；不需要 npm install、MCP SDK 或 `local/lcsc-mcp.json`。
5. **修正路由说明。** `references/szlcsc-catalog.md` 同时描述 `list.szlcsc.com/category/product` 和 `so.szlcsc.com/query/product`，但 helper 只实现后者；应明确类别 API 是人工复核路线，或另行实现对应 helper。
6. **保留文档门槛措辞。** 删除 MCP 后不得把国内搜索返回的商城描述、库存、封装或文件标志写成原厂 datasheet 已验证；最终候选仍须进入 `pending verification`/原厂文档门槛。

## 最终结论

删除 `lcsc-mcp-server-node`、MCP SDK、`scripts/lcsc.mjs`、`local/lcsc-mcp.json` 和 MCP 专用评测后，**嵌入式系统设计能力、原厂文档门槛、国内候选搜索和常用目录路由仍然可用**；但**国际回退、C 编号详情、datasheet 链接获取和 MCP 互操作会丢失**。完成上述 6 项清理后，拆分方案可接受。
