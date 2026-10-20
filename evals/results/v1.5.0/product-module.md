# szlcsc 商品归一化模块完成说明

日期：2026-10-20。实现与验证全部离线；没有网络请求，没有读取其他评审结果，没有执行 Git 操作，也没有修改已有 helper、技能文档或 lcsc-mcp。

## 变更路径

- `C:/Users/Admin/.agents/skills/embedded-developer/scripts/szlcsc-products.mjs`（新增独立模块）
- `C:/Users/Admin/.agents/skills/embedded-developer/evals/test_szlcsc_products.mjs`（新增 node:test）
- `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/szlcsc-param-2026-10-20/product-module-review.md`（本交接说明）

## 导出 API

唯一导出：`normalizeProductRecord(row)`，同步纯函数，无第三方依赖、无 I/O、不修改输入。输入为 `result.searchResult.productRecordList` 的单条记录；调用方式：

```js
import { normalizeProductRecord } from './szlcsc-products.mjs';
const products = response.result.searchResult.productRecordList.map(normalizeProductRecord);
```

返回字段：

| 字段 | 契约 |
| --- | --- |
| `product_id` | `productVO.productId` 的正整数字符串；合法安全整数输入会转为字符串，缺失或无效为 `null` |
| `c_number` | `productVO.productCode`，缺失为 `null` |
| `mpn` / `name` / `brand` / `package` | 分别读取 `productModel` / `productName` / `productGradePlateName` / `encapsulationModel`，不从型号或文件名猜测 |
| `stock` | 只读取 `productVO.stockNumber`；保留零，十进制数字字符串转为数字，缺失或非法数值为 `null`；不混用 `totalStockNumber`、`validStockNumber`、SMT 库存 |
| `stock_evidence_path` | `/productVO/stockNumber` |
| `detail_url` | `https://item.szlcsc.com/${product_id}.html`；缺少合法 productId 时为 `null`，绝不使用 C 号构造 |
| `parameters_raw` | 原样深复制 `paramLinkedMap`，保留未知参数键、值和高亮文本；缺失/非对象为 `null` |
| `parameters` | 参数独立深复制，仅移除顶层字符串值中的 span 高亮标签；不增加未知规格 |
| `parameters_evidence_path` | 参数存在时为 `/paramLinkedMap`，否则 `null` |
| `datasheets` | `productVO.fileTypeVOList` 中 `fileType === 'pdf_property'` 的全部条目 |
| `certificates` | `fileType === 'certification_data_property'` 的全部条目，包括 zip/rar 等非 PDF 附件 |
| `other_documents` | 其他文件分类，如样例中的 `industry_information`，不误归类为 datasheet |
| `dielectric_filename_signal` | 下述证书文件名初筛信号 |

三个资料数组均保留原始次序，不排序、不选择“最新版”。单个条目为：

```js
{
  fileName,       // 原始文件名，缺失 null
  fileUrl,        // 安全的 HTTP(S) URL，缺失或拒绝 null
  raw_file_url,  // 原始字符串，供审计；不要把此字段直接作为链接
  url_status,    // 'accepted' | 'missing' | 'rejected'
  file_type,     // 来源 fileType
  evidence_path // 如 /productVO/fileTypeVOList/1/detailVOList/0
}
```

相对 `fileUrl` 基于 `https://atta.szlcsc.com/` 解析；已有 HTTP(S) 绝对 URL 保持其主机与协议；协议相对 URL 使用 HTTPS。拒绝非 HTTP(S) scheme、控制字符、反斜杠、异常 scheme/authority 分隔、带凭证 URL 及无法解析的 URL。拒绝后仍保留文件名和证据路径。`linkAddress` 在指定样例中均为 null，模块不假定其业务含义、不把它作为 fileUrl 后备。

证据路径是相对输入 row 的 JSON Pointer。调用方若要记录整个响应的路径，应前置 `/result/searchResult/productRecordList/<index>`；原始数组索引不会因跳过非法项而改变。

## 证书文件名信号

`dielectric_filename_signal` 包含：

- `source: 'filename'`、`usage: 'screening_only'`。
- `values`：仅从证书文件名读取的 X7R/X7S 去重信号，忽略大小写；不扫描 URL、datasheet 文件名、MPN 或商品介绍，不把完整 MPN 中的子串当作独立材质标签。
- `evidence`：每项包含 `source`、原始 `filename`、指向 `/fileName` 的 `evidence_path` 和该文件名中的 `values`。
- `structured_value`、`structured_evidence_path`：商品结构化“温度系数”的现有值与来源；缺失为 null。
- `ambiguous`：文件名信号同时存在 X7R/X7S 时为 true，包括同一系列文件名或不同证书中的多种信号。
- `parameter_conflict`：可比较的结构化温度系数存在、且至少一份含信号的证书文件名不包含该温度系数时为 true；包含则 false；缺少可比较值或文件名信号时为 null。
- `conflict`：`ambiguous || parameter_conflict === true`，作为需进一步核验的保守标记。
- `conflict_reasons`：`multiple_filename_dielectrics` 和/或 `structured_parameter_mismatch`。

真实首条记录中，结构化参数是 X7R，两份系列证书均含 X7R/X7S，因此 `ambiguous=true`、`conflict=true`、`parameter_conflict=false`。这是系列范围多义性，不能当成该器件同时具有两种材质或已证实参数错误。没有从系列文件名提取容量、电压、温度范围、器件适用性或文档最新版本，也不会用文件名补全结构化参数。

## 原始样例与验证

研究来源：`C:/Users/Admin/Documents/Codex/2026-10-16/d/work/component-tests-2026-10-19/A_mlcc_0603_100nf.raw.json`。

实际结构为 `result.searchResult.productRecordList[].productVO.fileTypeVOList[].detailVOList[]`，文件组分类包括 `pdf_property`、`certification_data_property`、`industry_information`；结构化参数为每个 row 的 `paramLinkedMap`。测试内嵌首条记录的最小真实投影，不依赖本机原始文件路径。

已执行（所有 shell 调用 `login:false`）：

```powershell
node --test 'C:/Users/Admin/.agents/skills/embedded-developer/evals/test_szlcsc_products.mjs'
```

结果：12 tests，12 pass，0 fail。覆盖真实身份与 URL、库存来源/缺失/零值、全部附件和源索引、结构化参数及未知字段保留、源对象不变、文件名多义性/参数不一致/证书之间的多信号、恶意 URL、绝对及协议相对 URL、缺失附件 URL、其他文件分类及不推断规格/版本。

另对整个指定原始文件完成一次离线归一化检查：30 条商品、31 份 datasheet、175 份证书、7 份其他资料；原始 URL 拒绝数为 0；6 条多材质文件名信号；与可比较结构化温度系数的潜在不一致为 0。

这里的 datasheet 分类仅表示商城 `pdf_property` 资料清单；未下载或阅读文件，无法据此确认厂家作者身份、精确器件适用范围或最新版本。商品 URL 按指定 productId 规则生成，未联网验证页面可达性。本模块可直接供主代理导入，现有 helper 的接线由主代理另行处理。

## 2026-10-20 追加：独立评审 F3 修复证据

本节记录当前实现，取代上文初版中“仅 X7R/X7S”和“多类信号直接触发 conflict”的旧语义；上文 12 项测试及样例汇总属于初版验证记录。

本轮仅修改：
- `C:/Users/Admin/.agents/skills/embedded-developer/scripts/szlcsc-products.mjs`
- `C:/Users/Admin/.agents/skills/embedded-developer/evals/test_szlcsc_products.mjs`
并按要求追加本说明；未修改其他源码、helper 或文档，未联网、未执行 Git，shell 均使用 `login:false`。

F3 原因：文件名提取只识别 X7R/X7S，但结构化值比较范围更广，导致包含 X5R 的文件名被截取成只有 X7R，从而误报冲突。现在两端共用同一材质 token 规则：`[XYZ][0-9][A-Z]`、`C0G/COG`、`NP0/NPO`。保留 ASCII 字母/数字边界，仍排除完整 MPN 内部的材质子串。匹配不区分大小写，输出 token 大写；原始 filename 和证据路径保留。

比较时将 COG/C0G、NPO/NP0 分别视为同一 O/0 拼写组，防止拼写差异产生假冲突或假多材质标记；values/evidence 仍保留提取的拼写。此处不合并 C0G 与 NP0 两组，也不扩展推断器件规格。

明确区分：
- `family_ambiguity` / `ambiguous`：文件名集合覆盖多个材质类别，不能独立构成 actual conflict。
- `conflict=true`：存在可比较的结构化温度系数，且文件名材质集合实际不包含该值（经上述 O/0 拼写归一）。
- `fast_screen_supported=true`：文件名集合包含结构化值，来源为 filename/structured；无需为这个初筛点重复下载。
- 结构化值未知时：`fast_screen_supported=null`、`fast_screen_status='unknown'`、`parameter_conflict=null`、`conflict=false`；多类文件名仍保留 ambiguity。

新增/保留回归证据：
- `MLCC_X7R_X5R系列_RoHS.pdf` + structured X5R：`values=['X7R','X5R']`、`family_ambiguity=true`、`fast_screen_supported=true`、`conflict=false`。
- 单 X7S 文件名 + structured X7R：保留 `fast_screen_supported=false`、`conflict=true` 的真正不兼容用例。
- 表驱动覆盖 X5R/X6S/X7R/X7S/Y5V/Z5U/C0G/COG/NP0/NPO、大小写与 O/0 拼写差异。
- 扩展 token 作为完整 MPN 中间、前缀后或数字后缀前的子串时，不产生文件名证据，不误判冲突。

已执行：
```powershell
node --test 'C:/Users/Admin/.agents/skills/embedded-developer/evals/test_szlcsc_products.mjs'
```
结果：18 tests、18 pass、0 fail、0 skipped（退出码 0）。唯一导出仍为同步纯函数 `normalizeProductRecord(row)`，接口结构不变。
