# lcsc-mcp-server-node 与 Skill 调用路径独立验收

验收结论：本机安装及 Skill → 本地桥接 → stdio MCP → 公开查询接口的调用路径可复用。check、关键词 search、三个不同 C 编号的 detail、一次 datasheet 均实际执行成功，四条桥接命令退出码均为 0。接口足以获得身份和采购线索，**不足以形成“5V 转 3.3V、至少 1A、国内立创优先、大陆品牌、便于手焊”的最终推荐**。三个器件均保持“待核验”，没有认定其中任何一个符合全部要求。

本次新证据采集：2026-10-19 04:57:03–04:58:01 UTC（北京时间 12:57:03–12:58:01）。测试仅使用用户给出的三个已观察编号，未读取已有 baseline/report、其他代理答案或 evals/results。源技能、项目仅作读取；所有新增文件均在本验收目录。没有安装依赖、修改全局配置、关闭 TLS 校验或下单。网络调用串行；search 的 POST 是公开检索，不是购物车写入。

## 入口、版本及独立证据

- 技能：`C:/Users/Admin/.agents/skills/embedded-developer/SKILL.md`。
- 实际读取的指导：该技能下 `references/lcsc-mcp.md`、`references/sourcing.md`、`references/power.md`。
- 实际入口：`C:/Users/Admin/.agents/skills/embedded-developer/scripts/lcsc.mjs`。
- 桥接读取该技能的 `local/lcsc-mcp.json`，定位 `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node`，从项目 `node_modules` 导入 MCP SDK，并用当前 Node 启动 `dist/index.js`。
- 实测 Node v24.22.0，项目 package 0.1.0，SDK 1.29.0；MCP 服务声明 `lcsc-component-library` 0.1.0。
- Git HEAD 经只读核验为 `8f654e50fa075def348af41603de584c6dfbaa5e`。HEAD 不能单独证明工作区未修改，另保存了实际执行文件及锁文件指纹。
- 执行文件 SHA-256：`5000101622180ab2efe155b3f2a4fababf52c7692c6da0806d814e518eb7a49e`。
- package-lock SHA-256：`9280466713f7be8c219d602e2b8886b79c8dac2f73b6c392790b564c89c0c740`。
- 10 个所读关键文件的运行前后 SHA-256 全部相同，记录在 `manifest.json`。这证明这些文件在本轮采集前后未变化，不声称全目录已做完整审计。

原始证据目录：`C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-test/raw-2026-10-19T04-57-03-476Z`。

该目录内 `01-check.json`、`02-search.json`、`03-detail.json`、`04-datasheet.json` 保存完整 MCP 返回，包括 request、raw_result、assessment、时间及运行指纹；各有对应 `.stdout.txt` 和 `.stderr.txt`。`manifest.json` 保存实际 executable、完整 argv、cwd、起止时间和退出码。这里的“原始”指桥接收到的 MCP 原始响应；适配器已经格式化了上游 HTTP JSON，不能冒称保存了完整上游字段。

## 实际命令和退出码

下列变量只是把 manifest 中的绝对参数展开为便于复核的 PowerShell 写法；实际命令由 `run-acceptance.mjs` 使用 spawnSync 按顺序启动，没有并发桥接进程。工作目录为本验收目录。

```powershell
$nodeExe = 'C:/Program Files/nodejs/node.exe'
$bridge = 'C:/Users/Admin/.agents/skills/embedded-developer/scripts/lcsc.mjs'
$evidence = 'C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-test/raw-2026-10-19T04-57-03-476Z'

& $nodeExe $bridge check --out "$evidence/01-check.json"
# exit 0
& $nodeExe $bridge search '1117 3.3' --page 1 --page-size 5 --out "$evidence/02-search.json"
# exit 0
& $nodeExe $bridge detail C5205141 C51038980 C56232792 --out "$evidence/03-detail.json"
# exit 0；内部顺序执行三次 lcsc_detail
& $nodeExe $bridge datasheet C5205141 --out "$evidence/04-datasheet.json"
# exit 0
```

| 操作 | 实际观察 | 解释 |
| --- | --- | --- |
| check | 列出 lcsc_search、lcsc_detail、lcsc_datasheet；calls 为空 | 初始化与工具发现成功，check 本身不验证目录查询 |
| search | keyword=`1117 3.3`，page=1，page_size=5；报告 total=336，返回 5 项，assessment=observed | total 是接口报告值；只检查第一页，未抓取全部结果 |
| detail | 三项均 assessment=observed，返回 C 编号与请求一致，MPN/品牌均非空 | 身份格式通过，未完成制造商真伪或电气适配验证 |
| datasheet | C5205141，assessment=link_only_unverified | 返回与 detail 相同的文档 URL；工具本身没有下载或阅读 PDF |

search 五项身份为：C6186 / AMS1117-3.3 / Advanced Monolithic Systems；C9662 / LM1117MPX-3.3/NOPB / Texas Instruments；C23984 / LM1117IMPX-3.3/NOPB / Texas Instruments；C24253 / CJA1117B-3.3 / Jiangsu Changjing Electronics Technology Co., Ltd.；C73181 / LM1117DTX-3.3/NOPB / Texas Instruments。检索没有按大陆品牌、电流或手焊封装筛选，不将这些检索命中作为合格推荐。

其他实际执行命令及结果：

```powershell
node 'C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-test/run-acceptance.mjs'
# exit 0；生成上面的四条命令及其证据

git -C 'C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node' rev-parse HEAD
# exit 128；Git detected dubious ownership。完整 stderr 在 manifest.json。

git -c safe.directory=C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node -C 'C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node' rev-parse HEAD
# exit 0；8f654e50fa075def348af41603de584c6dfbaa5e
# -c 仅作用于本次进程，没有写入全局或项目配置。

node 'C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-test/save-supplement.mjs'
# exit 0；包含上述 Git 只读复核、已构建源码摘录和一次公开 PDF GET。
```

四个桥接 stderr 均仅记录 `Server started via stdio`，本次没有出现重试或限流日志。技能源码及项目源码的读取命令均正常完成。

## 三个 detail 身份与原始采购字段

以下均为国际 LCSC 适配器返回值，库存不是国内库存，`$` 未核实为 ISO 币种，也不是人民币；“最小起订”保留原标签，不接受为真实 MOQ。

| C 编号 | 完整型号 / 返回品牌 | 描述中的封装 | 返回库存 | 原标签“最小起订” | 返回价格阶梯 | 电气证据状态 |
| --- | --- | --- | ---: | ---: | --- | --- |
| C5205141 | AMS1117-3.3V / JSMSEMI | SOT-223 | 106440 | 2500 | 10+: $0.0570；100+: $0.0452；300+: $0.0393；2500+: $0.0349 | 名称为 800mA Bipolar Linear Regulator，Output Current 却为 1.2A；不能据此认定 ≥1A |
| C51038980 | FS1117-3.3 / FOSAN | SOT-89-3L | 16880 | 1000 | 10+: $0.0395；100+: $0.0314；300+: $0.0273；1000+: $0.0243 | 名称为空，无技术参数列表；没有连续输出电流、压差、输入范围等证据 |
| C56232792 | YT1117-3.3 / YONGYUTAI | SOT-223 | 20000 | 2500 | 10+: $0.0538；100+: $0.0428；300+: $0.0373；2500+: $0.0331 | 名称为空，无技术参数列表；型号中的 3.3 不能替代文档参数 |

三项都返回了不同的 datasheet URL，已完整保存在 `03-detail.json`。品牌字段只是目录身份，尚未通过厂家主体信息证实大陆品牌归属。封装名称是手焊评估线索，尚未核对原厂封装尺寸、引脚与焊盘。

## datasheet 能力及额外可达性检查

工具给出的 C5205141 链接保存在 `04-datasheet.json` 的 assessment.url。本轮在桥接测试全部完成后另以 Node 原生 fetch 发起一次 GET：HTTP 200，Content-Type=`application/pdf`，文件头 `%PDF-`，保存 1,084,066 字节至 `C5205141-returned-document.pdf`。SHA-256 为 `ad6c72de7270a2ad55efcc423e7b0724dd61dd809805127a5c8066e29ed8cf29`，响应头和时间见 `datasheet-download.json`。

这项额外检查证明本次返回链接可下载 PDF 字节，没有证明文档对应精确订货型号、来自原厂或是最新版本。本次没有阅读全文或完成原厂文档门槛；HTTP Last-Modified 不是文档修订日期。另一次 web.open 对该 URL 未提供可用正文，未用其作为文档内容证据。其余两个文档未下载。

## 矛盾、缺口与解释边界

1. **电流直接矛盾**：C5205141 同一响应中存在 800mA 与 1.2A。未知哪项代表保证的稳压输出电流、典型限流值或错误录入；不能挑较大的值作为 ≥1A 依据，也不能仅据 800mA 名称完成最终淘汰。需要精确型号原厂文档消歧。
2. **部分参数缺失**：C51038980、C56232792 只有身份、封装描述与采购线索；C5205141 的 Operating Voltage=15V 也没有解释是推荐上限还是绝对最大额定。工具说明中的“完整技术参数”不是本次结果能够兑现的保证。
3. **MOQ 语义及价格阶梯不一致**：三项“最小起订”都是 1000/2500，却有 10 件价格阶梯。已读 src/index.ts，并在实际执行的 dist/index.js 中保存摘录，确认该标签来自 minPacketNumber。包装数量不能直接当作最小购买量；价格阶梯也不足以单独推断可以购买 10 件，真实 MOQ、订单倍数仍需国内商品页确认。
4. **地区、币种与品牌筛选缺口**：search 是 overseas JLCPCB 端点；detail 是 wmsc.lcsc.com。没有国内店铺/中国大陆/国产品牌筛选参数。search 硬编码 `$`；detail 缺失币种符号时也回退 `$`。不能将返回值转换成国内 RMB 库存价格结论。
5. **原始字段有损**：服务将结果转成文本；价格只保留前四档，缺库存可变为 0，搜索缺少预期列表结构可被折叠为空结果。MCP raw_result 保留的是该文本，未包含完整上游业务状态或所有价格/采购字段。`ok=true` 和退出码 0 仅代表协议/格式认可。
6. **时效证据有限**：服务内缓存 TTL 为一小时，没有 hit/fetched-at 元数据。本次每条 CLI 创建新服务进程，三个 detail 又是不同编号，未发现复用先前进程缓存；仍不能把桥接 observed_at_utc 当作供应商数据更新时间。桥接该时间实际在调用前记录，应结合 completed_at_utc 理解为一次观测区间。
7. **限流范围有限**：最小请求间隔、冷却状态和缓存均属单个服务进程。三编号 detail 批次内部串行；独立 CLI 启动之间不会共享 3 秒节流状态。本轮没有重叠调用且未触发限流，但不能宣称多次启动 CLI 后仍存在跨进程统一节流。复用时保持串行并给不同进程之间留出间隔；不要并发加速或叠加重试。

## 形成最终推荐前仍需的证据

- 国内 `szlcsc.com` / 商品页的精确 C 编号与订货型号对应、国产/大陆筛选记录、人民币价格、库存、实际购买数量和订单倍数；厂家主体资料证明品牌归属大陆。
- 精确型号、后缀和封装对应的原厂数据手册，以及适用的参考设计/应用说明、勘误；核查可用最新版本，记录修订日期和决定性章节。本次下载的分销商 PDF 可作为后续阅读线索，未完成原厂核验。
- 保证的连续 ≥1A 输出能力及其测试条件、5V 输入的推荐工作范围、1A 时最坏压差、3.3V 输出精度、最小负载、启动/限流/热保护以及输入输出电容容量/ESR/布局要求。
- 热设计：在给定 5V → 3.3V、1A 下，压差功耗项为 `(5−3.3)×1=1.7W`，另加实际器件定义下的静态/地电流损耗。需原厂热阻及其测试 PCB 条件、允许结温、实际环境与铜面积/散热路径，才能证明连续工作。用户未指定环境温度，不人为增加温度等级门槛；板级散热条件仍待落实。
- 原厂封装尺寸、引脚排列和焊盘图，用于确认手焊可行性及热设计。不能把 SOT-223/SOT-89 名称等同于实际 1A 热能力。

## 可复用性与验收范围

已确认当前本机入口可直接复用，无需全局 MCP 注册或重新安装。复用依赖本地配置中的 checkout 路径、已构建 dist/index.js 和其 node_modules SDK；移动目录时需更新本地路径或使用 --server-root。--out 必须指定新文件路径，桥接拒绝覆盖已有证据；本轮的 runner 每次创建新时间戳目录。

该路径适合关键词检索、已知 C 编号补充查询、保存可追溯身份和文档链接。现有地区和参数能力不足以独立完成本用户的采购/电气选型。未执行全轮浏览器选型、原厂文档适配审查、板级热验证、异常注入或长期稳定性测试；没有将本轮正常路径通过扩展为这些能力的保证。
