**独立验收结论：本轮四类入口实测通过，能够取得器件身份并保留完整 MCP 返回证据；不能据此批准任何最终器件用于 LDO 5 V→3.3 V、至少 1 A。** 跨进程首查询等待与当前文档相符。同一进程内的上游 HTTP 发出时刻未被入口暴露，因此不能把本轮记录描述成逐个 HTTP 请求间隔的直接测量。

验收时间为 2026-10-19 05:03:22–05:03:41 UTC，即北京时间 13:03:22–13:03:41。全部实际数据位于新建子目录 [run-2026-10-19T05-03-22-442Z](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-final-forward-test/run-2026-10-19T05-03-22-442Z)。结论仅根据本轮调用、保存的源快照与独立核对得出。

用户通知源文件稳定之前，仅有技能、文档和源文件读取，尚无商城调用或落盘测试结果。那些读取已标记为 superseded，情况记录在本轮 `context.json`；本轮重新读取入口和文档，并以新指纹开始。未读取其他测试目录、技能 evals/results 或先前评审结论。安装目录名称虽然也是 `work/lcsc-*`，本轮仅按技能配置读取其中的实现、构建产物、包/锁文件与必要 SDK 文件，未读取其测试报告。

**入口、执行和证据保留。** 使用 [embedded-developer/SKILL.md](C:/Users/Admin/.agents/skills/embedded-developer/SKILL.md) 及 `references/lcsc-mcp.md`、`sourcing.md`、`hardware.md`、`power.md`。当前工具列表未暴露 LCSC 工具，所以使用技能已经提供的 `scripts/lcsc.mjs`，由本地配置定位已安装服务器，经官方 SDK 的 stdio 通道调用。未自行请求商城 HTTP 接口、改动源文件、安装依赖、修改全局配置或关闭 TLS。

外层记录器仅串行启动原有 CLI、捕获字节和记录时间，没有外加 sleep、重试循环或请求拦截。每个前序 CLI 的 `close` 事件完成后才启动下一个；同一 detail 进程内由原桥接器逐个 await。四个进程共执行 5 次商城工具调用，另有 check 初始化/列举工具。

| CLI 实测 | 参数 | 进程 PID | 退出码 | 进程耗时（单调时钟） | 返回判定 |
| --- | --- | --- | --- | --- | --- |
| check | 无查询参数 | 4964 | 0 | 279.069 ms | 初始化成功，三个必需工具均存在，calls 为空 |
| search | `1117 3.3`，page=1，page_size=5 | 4324 | 0 | 5192.422 ms | observed，显示 5 项；返回文本报告总数 336 |
| detail | C5205141、C51038980、C56232792 | 26564 | 0 | 9559.458 ms | 三项均 observed，编号与请求一致 |
| datasheet | C5205141 | 27568 | 0 | 3986.664 ms | link_only_unverified |

逐字命令及退出码保存在 [commands.ps1](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-final-forward-test/run-2026-10-19T05-03-22-442Z/commands.ps1)。实际可执行文件为 `C:\Program Files\nodejs\node.exe`，入口为 `C:/Users/Admin/.agents/skills/embedded-developer/scripts/lcsc.mjs`。每次调用都使用新的 `--out` 文件。

每类调用分别保存了 `*.invocation.json`（启动前命令/argv/cwd/时间）、`*.process.json`（PID、事件、退出码、墙钟及单调时钟）、`*.stdout.json`（未经重写的 stdout 字节）、`*.stderr.txt`、`*.observation.json`（桥接器输出，含完整 raw_result）。四份 stdout 与对应 observation 均逐字节一致。stderr 均仅有服务器启动消息，未见重试、限流、超时或工具错误日志。

这里的“原始 JSON”是原入口输出及其完整 MCP `raw_result`，不是服务器未向 MCP 暴露的原始 HTTP 响应体或 JSON-RPC 线缆抓包。价格仅保留了适配器输出的前四档，部分上游字段在服务端已经归一化或省略；本轮没有虚构这些缺失字段。

**器件身份核验。** 独立解析 raw_result 中的编号标题、型号和厂商，与请求及 assessment 逐项比较；全部相符。三个请求来自用户指定列表，并非此次 search 页中的命中项。身份足以作为下一步查找准确原厂资料的线索，品牌归属地和电气适用性尚未独立确认。

| 请求/返回编号 | 原样 MPN | 原样品牌 | 返回描述中的封装 | 本轮电气证据缺口 |
| --- | --- | --- | --- | --- |
| C5205141 | AMS1117-3.3V | JSMSEMI | SOT-223 | 名称为 `800mA Bipolar Linear Regulator`，参数却写 `Output Current: 1.2A`，存在明显冲突 |
| C51038980 | FS1117-3.3 | FOSAN | SOT-89-3L | 名称为空，无技术参数段，未给出保证输出电流 |
| C56232792 | YT1117-3.3 | YONGYUTAI | SOT-223 | 名称为空，无技术参数段，未给出保证输出电流 |

search 实际返回的五组身份如下，均有非空完整型号/品牌、不同 C 编号；仅据此可确认发现了多个条目，不能将其计作五个满足至少 1 A 的候选。

| C 编号 | MPN | 品牌 |
| --- | --- | --- |
| C6186 | AMS1117-3.3 | Advanced Monolithic Systems |
| C9662 | LM1117MPX-3.3/NOPB | Texas Instruments |
| C23984 | LM1117IMPX-3.3/NOPB | Texas Instruments |
| C24253 | CJA1117B-3.3 | Jiangsu Changjing Electronics Technology Co., Ltd. |
| C73181 | LM1117DTX-3.3/NOPB | Texas Instruments |

datasheet 返回的 URL 与 C5205141 detail 中的 URL 完全一致，且查询参数 `productCode=C5205141` 一致，PDF 路径标识为 `21e3ebf42894b5305e13dbdd12a11507.pdf`。原始完整 URL 已保存于两份 observation。datasheet 文本本身没有返回 MPN/品牌，不能脱离 detail 独立确认身份；本轮没有下载或阅读 PDF，也没有核验链接可访问性、文档作者、版本、日期或器件后缀匹配。

detail 的库存显示依次为 106440、16880、20000，“最小起订”显示依次为 2500、1000、2500。仅保留这些适配器字段，不据此保证实时库存或真实 MOQ：源实现将 `minPacketNumber` 标为“最小起订”。search 的 `$` 为硬编码，detail 也存在缺省 `$` 的路径，不能据此确认 ISO 币种或人民币采购价。本轮是国际 LCSC/海外 JLCPCB 补充查号，未应用国内商城或大陆品牌筛选。

**请求和观察时序。** 以下均为 2026-10-19 UTC。逐次核验满足 `started ≤ requested ≤ observed ≤ completed ≤ 进程内报告结束`，detail 的后续调用没有早于前一响应完成。requested 是桥接器向 MCP 分派的时间，observed 是其收到结果的时间，两者都不是供应商数据更新时间。

| 调用 | requested_at_utc | observed_at_utc | MCP 调用耗时 |
| --- | --- | --- | --- |
| search | 05:03:26.070 | 05:03:27.949 | 1879 ms |
| detail C5205141 | 05:03:31.272 | 05:03:31.954 | 682 ms |
| detail C51038980 | 05:03:31.954 | 05:03:34.785 | 2831 ms |
| detail C56232792 | 05:03:34.785 | 05:03:37.524 | 2739 ms |
| datasheet C5205141 | 05:03:40.835 | 05:03:41.499 | 664 ms |

| 查询进程 | 前一进程 close→本次启动（单调时钟） | 桥接器 started→首次 requested | 收到服务器启动日志→首次 requested | 前一查询进程最后 observed→本次首次 requested |
| --- | --- | --- | --- | --- |
| search | 1.724 ms | 3235 ms | 3020 ms | 不适用：前序 check 无商城查询 |
| detail | 1.196 ms | 3245 ms | 3011 ms | 3323 ms |
| datasheet | 1.786 ms | 3244 ms | 3015 ms | 3311 ms |

因此，进程之间实际只隔约 1–2 ms 即启动下一进程，3 秒等待发生在新桥接进程完成初始化后、第一次查询前。即使外层没有人为等待，前一进程最后响应到后一进程首查询仍分别间隔 3.323 s、3.311 s，符合文档所述的串行 CLI 首查询间隔保护。check 不发商城查询，也未强行等待 3 秒。

同一 detail 进程内，后两次 MCP 分派紧接前次 observed（记录精度下均为 0 ms）；相邻 MCP 分派间隔为 682 ms、2831 ms。这不等于上游限速失败：服务器在收到 MCP 请求后、真正 fetch 之前调用 `waitForRequestInterval()`，按上一 HTTP 请求开始时间补足 3000 ms。对应源快照 `20-index.js` 第 20–26、70–76 行可核对。后两次响应分别花 2831 ms、2739 ms，与内部等待机制相容，但含网络和处理时间，无法分离出准确 sleep 时长。本轮无 HTTP 发出时刻记录，所以只判“源实现符合文档，观测没有矛盾”，不判“逐个上游 HTTP 间隔已经直接实测 ≥3 秒”。不支持并发进程共享限速，本轮未并发。

稳定版本的 `execution.upstream_headers_timeout_ms=15000` 与当前文档及实际构建代码一致：fetch 返回后在 finally 清除计时器，随后 `resp.json()` 消费正文。15 秒不覆盖完整响应正文；桥接器 MCP 调用上限配置为 90000 ms，并在结束/失败路径关闭客户端。上游最多一次重试。此次正常返回没有触发这些边界，不能声称已完成超时、重试、403/429 或失败清理故障注入验证。

**源指纹与独立性。** 基线于 05:03:22.460 UTC 开始，05:03:22.471 UTC 完成，早于首个 CLI 启动。执行后再次采集，同一清单的 21 个文件 SHA-256 全部一致。四份 observation 自带的构建入口、锁文件指纹也与独立基线一致。清单覆盖技能入口/脚本/所用引用/本地配置、服务器全部 src/dist 文件、package/lock 以及所用 SDK 的关键实现和包元数据；不是整个 node_modules 的逐文件审计。

| 文件 | 前后相同的 SHA-256 |
| --- | --- |
| 技能 scripts/lcsc.mjs | `3e9440e4d22777432af25c937e480dc9f2a294bf57593fd1c52e8d506501e149` |
| references/lcsc-mcp.md | `ac44dfd97655db6eff79bb06a02668a80dce2659bf126a341512ae2c57660896` |
| 服务器 src/index.ts | `329d5a665da14ae3656d11979f771c92f9545196922a21e4e610edaa11288238` |
| 服务器 dist/index.js | `5000101622180ab2efe155b3f2a4fababf52c7692c6da0806d814e518eb7a49e` |
| 服务器 package-lock.json | `9280466713f7be8c219d602e2b8886b79c8dac2f73b6c392790b564c89c0c740` |

完整清单为 `fingerprints-before.json`、`fingerprints-after.json` 和 `fingerprint-comparison.json`，基线原字节保存于 `source-snapshots/`。版本为 Node v24.22.0、服务器 package 0.1.0、SDK 1.29.0；Git HEAD 实读为 `8f654e50fa075def348af41603de584c6dfbaa5e`，与文档一致。第一次只读 git 查询因目录所有权检查退出 128，已保留 stderr；之后用单次命令的 `-c safe.directory=...` 完成同一只读查询，退出 0，记录在 `git-head-readonly.json`。未写入任何持久或全局 git 配置。HEAD 不证明工作区无修改，本轮实际内容以 SHA-256 为准。

**最终器件批准所缺的证据。** 当前三项均只能列为 pending verification。C5205141 必须先用准确型号的原厂资料解决 800 mA 与 1.2 A 冲突；不能优先采用较大的商城数字。FS1117-3.3、YT1117-3.3 也不能从型号“1117”推定保证电流。

1. 准确品牌、MPN、后缀/封装对应的原厂数据手册全文，最新可用版本核查、标题/修订日期/来源，以及所需参考电路、应用说明与勘误。记录决定性页码/章节及适用结论。
2. 在实际工作条件下保证的连续稳压输出至少 1 A，而非典型限流或短时峰值；核验 5 V 输入推荐范围、1 A 时最坏压差、3.3 V 精度、最低负载及必要的启动/保护/反向电流约束。
3. 输入输出电容、容量与 ESR 范围、稳定性、负载瞬态和布局要求；确认封装引脚、散热焊盘及手焊可行性。
4. 按技能电源公式，在名义 5 V→3.3 V、1 A 下，仅压差损耗就是 `(5−3.3)×1=1.7 W`，还须加实际定义下的静态/地电流损耗。现无可靠热阻、最大结温、PCB 铜面积/过孔/环境条件证据，无法确认连续 1 A 热裕量。未擅自添加用户未指定的温度等级要求。
5. 若进入采购批准，还需国内商城对应条目、品牌归属信息、实际币种/阶梯报价、库存观察、MOQ/包装数/订单倍数及生命周期信息。已有国际适配器字段不能替代这些核验。

本轮范围内的接受决定为：**技能现有桥接入口可用，三项指定器件身份获取与 MCP 证据保留通过；跨进程首查询等待符合文档；最终电气与采购批准证据不足。** 本轮按要求止于入口验收，未开展完整浏览器选型或原厂资料审核。

可复核的派生核对结果见 [independent-analysis.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-final-forward-test/run-2026-10-19T05-03-22-442Z/independent-analysis.json)，记录器为 [run-acceptance.mjs](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-final-forward-test/run-acceptance.mjs)，离线核对脚本为 [analyze-evidence.mjs](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-final-forward-test/analyze-evidence.mjs)。所有新增文件均位于用户指定隔离目录。
