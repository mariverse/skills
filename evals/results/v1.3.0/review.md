独立只读审阅：embedded-developer 的 LCSC MCP 集成

审阅日期：2026-10-19，Asia/Shanghai。**最终评分：97/100。最终版本可用于本地、串行的 MCP 选型辅助；本次范围内没有尚未解决的必须修复项。** 初始版本的三个可复现问题保留在下文：两项已修复实现，一项通过准确标注上游边界解决了集成层的承诺问题。当前仍有两项低优先级改进建议。

评价目标是本地可复用、国内立创优先、原厂文档门槛不退化。全局注册、国内商城 API 自动化和跨进程并发服务不是验收要求。评分只针对最终核对的文件，不代表验证了真实商城的当日可用性。

**范围与独立性。** 阅读了 SKILL.md、references/lcsc-mcp.md、references/sourcing.md、scripts/lcsc.mjs、evals/test_lcsc_bridge.mjs；为检查门槛的一致性，补读 hardware.md、sources.md。核对了本地原项目 src/index.ts、dist/index.js、package.json、锁文件，以及已安装 SDK 的 client/index.js、client/stdio.js 和 shared/protocol.js。未读取先前评审报告或目标分；用户后续提供修正范围后，以源码与独立离线测试复核，不采用其他代理的评分或真实查询结论。

受审源未被本审阅修改；写入仅位于本报告所在独立目录。每轮测试都对八个核心受审文件做前后 SHA-256 比对。执行了真实安装的 `check`，它只握手、列工具，`calls` 为空；所有检索/详情测试均使用假 MCP 服务，或在导入真实服务器构建产物之前替换 `globalThis.fetch`，没有真实商城调用。未更改全局配置、安装依赖或重建原项目。

| 评分维度 | 得分 | 判断依据 |
| --- | ---: | --- |
| 发现与路由 | 20/20 | SKILL.md 第25行把器件选择引向 sourcing 与适配器说明；第40–41行保留国内优先和原厂文档门槛。适配器明确承担国际补充查询/回退，缺失时回到国内商城。 |
| 实际可执行性 | 25/25 | 本机配置可直接运行，无需全局注册；默认配置与显式 server-root 均通过握手。真实 SDK 的离线端到端调用验证了批次执行、输出文件和退出状态。最终首调延迟覆盖串行 CLI。 |
| 工程正确性 | 23/25 | 参数预校验、别名去重、身份匹配、遇错停止、部分证据保留、防覆盖、子进程关闭和有界工具调用设计成立。扣2分：随技能交付的7项测试仍只覆盖纯函数，没有把此次暴露的主流程边界纳入持续回归。 |
| 证据诚实 | 15/15 | 最终版本区分请求/收取时间、响应头/整次调用超时、观察时间/供应商更新时间；保存原始 MCP 结果及构建指纹，明确国际数据、币种、MOQ、缓存及文档链接的局限。 |
| 渐进披露 | 10/10 | 总入口保留必要决策规则，采购流程、适配器和可执行脚本分层；普通固件工作无需加载 MCP 或 Node。 |
| 可移植性 | 4/5 | 路径可由本机配置或参数提供，脚本根据自身位置定位技能，无独立桥接依赖。扣1分：命令示例仍固定 Windows 的 `.agents` 安装布局，SDK 导入依赖已安装 checkout 的 dist 布局；本次只验证 Windows/Node 24.22.0。 |
| **总分** | **97/100** | **以最终版本为准。** |

**需求符合性。** [SKILL.md](C:/Users/Admin/.agents/skills/embedded-developer/SKILL.md:40)、[sourcing.md](C:/Users/Admin/.agents/skills/embedded-developer/references/sourcing.md:15) 和 [lcsc-mcp.md](C:/Users/Admin/.agents/skills/embedded-developer/references/lcsc-mcp.md:7) 一致要求先访问国内商城，使用可用的中国大陆/国产品牌筛选，国际结果分别记录区域、价格和库存。文档也没有把“三个商城结果”偷换成“三个最终推荐”。

原厂文档门槛保持明确：最终候选必须读取准确型号/后缀的最新可得原厂资料，记录修订、日期、关键章节、适配结论和未解决风险；缺证据者进入 pending verification。资料下载链接、商城参数、标题电流和封装标签均不能替代该门槛。国内品牌优先和手焊封装偏好服从电气、热和制造条件。此判断来自规则和代码审阅；未另行执行完整自然语言选型任务，也未据此宣称模型在所有任务中都会遵守。

**初始版本发现与最终状态。** P2表示应修正的中等影响行为/契约问题，P3表示低影响准确性或维护问题。本次没有发现P0/P1。

| 编号 | 初始严重度 | 初始实测 | 最终状态 |
| --- | --- | --- | --- |
| F1 跨串行CLI间隔失效 | P2 | 前一进程退出后才启动下一进程，模拟上游请求间隔仅291 ms，报告仍列 min_interval_ms=3000。 | **已修复。** 查询进程首调前等待3秒；最终相同离线场景间隔3356 ms。 |
| F2 观察时间记录在请求前 | P3 | 模拟响应延迟约1.1秒，observed_at_utc 比完成时间早1111 ms。 | **已修复。** requested_at_utc 独立记录请求，observed_at_utc 在 await callTool 返回后设置。 |
| F3 15秒超时被当作完整上游请求界限 | P2 | 立即提供响应头，正文延迟16206 ms；未中止且结果成功。初始元数据叫 request_timeout_ms。 | **集成层标注已修正；上游限制保留并接受。** 最终明确 upstream_headers_timeout_ms=15000，tool_timeout_ms=90000，说明正文由整次 MCP 调用上限兜底。 |

F1的定位与复现：初始桥接每次生成一个新服务进程，原项目 [src/index.ts](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node/src/index.ts:17) 的 lastRequestTime 为进程内变量；只串行启动CLI不能自动共享它。独立测试依次调用两个CLI，使用真实构建服务器与只记时、立即返回的假 fetch，初始间隔291 ms；同一CLI内两次请求间隔3013 ms，证明缺口在进程边界。最终 [lcsc.mjs](C:/Users/Admin/.agents/skills/embedded-developer/scripts/lcsc.mjs:131) 已在 requests 非空时等待3秒，最终同一进程间隔3006 ms、跨串行CLI间隔3356 ms。该修复满足本地串行使用；不要求增加共享服务或全局锁。应保留“禁止重叠运行、限流后不加外层重试”的说明。

F2的定位与复现：初始版在调用之前初始化 observed_at_utc，语义与适配器文档的“收取时间”不一致。使用延迟1100 ms的假 MCP 响应即可稳定看到秒级偏差。最终 [lcsc.mjs](C:/Users/Admin/.agents/skills/embedded-developer/scripts/lcsc.mjs:135) 记录请求时间，第139行在收取后记录观察时间。最终证据：requested_at_utc=05:02:58.674Z，假服务发出响应=05:02:59.789Z，observed_at_utc=05:02:59.791Z，间隔1117 ms。客户端错误场景没有伪造 observed_at_utc。建议把“响应有延迟”和“客户端无响应失败”两类测试加入技能自身评测。

F3的定位与复现：原项目 [src/index.ts](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node/src/index.ts:145) 在 fetch 返回时清除定时器；[parseJsonResponse](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node/src/index.ts:242) 随后才消费正文。离线夹具返回有 AbortSignal 监听的 Response 流，正文延迟16.2秒，整个过程中不使用网络。最终复测正文等待16211 ms、signal.aborted=false、report.ok=true，与最终声明相符。

F3无需为了此次集成去修改原项目。最终 [execution 元数据](C:/Users/Admin/.agents/skills/embedded-developer/scripts/lcsc.mjs:113) 和 [适配器说明](C:/Users/Admin/.agents/skills/embedded-developer/references/lcsc-mcp.md:37) 已明确15秒仅覆盖响应头。桥接以90秒调用超时捕获 client_error，停止后续批次并进入 finally 关闭子进程。已核对 SDK 1.29.0 的 client/index.js 第490行将 options 传入 request，shared/protocol.js 第712–714行设置定时器且默认不按进度重置；client/stdio.js 的 close 在关闭stdin后有2秒等待、SIGTERM、再等2秒及SIGKILL兜底。**本次没有实际等待一次90秒正文挂起超时；该终止路径的依据是源码核对及已有子进程断开测试。** 90秒是单次 MCP 调用界限，不是含启动、整批请求和清理的整个CLI总时长。

**必须修复与剩余建议。** 最终版本在本次需求范围内没有未闭合的必须修复问题。以下建议不阻止本地串行使用：

| 编号 | 严重度/性质 | 可复现依据 | 具体建议 |
| --- | --- | --- | --- |
| R1 主流程回归覆盖不足 | P3，建议改进 | [test_lcsc_bridge.mjs](C:/Users/Admin/.agents/skills/embedded-developer/evals/test_lcsc_bridge.mjs:3) 只导入四个纯函数，七项测试没有执行 main/CLI；初始时间与限流问题存在时仍全部通过。 | 将本报告的假MCP/假fetch场景精简移入evals，覆盖首调等待、串行CLI间隔、请求/收取时间分离、check无等待、首错停止、子进程退出、已有证据拒绝覆盖。可注入测试时钟/超时参数以缩短执行，但至少保留一次真实stdio链路测试。 |
| R2 迁移说明依赖个人目录示例 | P3，文档/可移植性建议 | [lcsc-mcp.md](C:/Users/Admin/.agents/skills/embedded-developer/references/lcsc-mcp.md:9) 要求按文件位置定位，示例第12行却固定 USERPROFILE/.agents；搬到其他技能目录后照抄仍指向旧路径。当前安装正常。 | 明确该路径是当前个人安装示例，提供“将skillDir设为实际技能根目录”的替换方式；列出已验证Node版本与需要的checkout/dist/node_modules。保留显式server-root入口即可，无需全局注册或自动安装。 |

**可接受局限。** 国际 LCSC/JLCPCB 查询不能提供国内筛选和国内RMB库存报价；文档明确要求国内采购事实另查，这符合“国内优先、MCP补充”的需求。适配器输出经过上游文本化和归一化，raw_result 是完整 MCP 结果，并非原始商城 HTTP JSON；缺库存变0、MOQ标签、价格截断/货币符号、空结果和缓存等边界已披露。缺失字段应留未知，不能由成功响应补成已核实事实。

datasheet动作只给未经核实的链接，不能证明原厂身份、对应型号、最新修订或电气适配；技能没有据此降低原厂门槛。并发进程没有共享限流、冷却状态也不跨进程持久化；最终文档明确限制串行使用及错误后的重试，符合当前范围。以后若要并行/长期无人值守批量查询，应先增加共享节流与冷却状态再扩大承诺。15秒响应头、90秒工具调用的分层上限属于已披露上游限制，未来可考虑把正文消费纳入上游计时，但不是本次必须修改原项目的理由。

**实测证据与复现。** 初始证据保存在 [offline-run-r0ToC5/summary.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-review/offline-run-r0ToC5/summary.json)，没有改写；当时运行的脚本为 [offline-review.mjs](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-review/offline-review.mjs)。它包含针对初始缺陷的断言，直接对已修正版本重跑会失败，不应把该失败解释为最终回归。

最终证据保存在 [final-run-WcNXfV/summary.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-review/final-run-WcNXfV/summary.json)，可使用以下命令重新生成新的独立证据目录：

```powershell
node 'C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-review/final-review.mjs'
```

该脚本使用当前受审桥接、已安装SDK以及离线夹具，依次运行，无真实查询。最终正常退出码0。可查看同目录下各次 execution.json、report.json、protocol-events.jsonl 与 fetch-events.jsonl 交叉核对，测试结果包括：

| 检查 | 结果 |
| --- | --- |
| 技能原有7项纯函数测试 | 7/7通过，初始与最终均通过 |
| 真实安装握手与三个工具发现 | 通过；无tools/call |
| 默认本机配置路由 | 通过，见 [default-route-check.json](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-independent-review/default-route-check.json) |
| 别名去重、批次串行、首个工具错误后停止 | 通过；C1成功、C2失败，C3不执行 |
| 子进程退出后的部分证据保存 | 通过；保留已完成C1和C9的client_error |
| 既有输出拒绝覆盖 | 通过；内容未变且无新服务启动/查询 |
| 请求/响应时间分离 | 通过；约1117 ms模拟响应等待被准确区分 |
| 首次查询前延迟 / check不延迟 | 3011 ms / check约285 ms且calls为空 |
| 两个串行CLI / 同进程请求间隔 | 3356 ms / 3006 ms |
| 响应正文超过15秒与最终边界标注 | 通过；16211 ms正文后正常返回，元数据明确headers/整次调用分界 |
| 最终测试期间受审源哈希 | 八个文件前后一致 |

测试脚本自身曾在 final-run-UTf9xa 中因严格比较两个Windows进程的墙钟值出现1 ms倒差而中止。已将跨进程墙钟比较容差设为25 ms，同时保留“延迟1100 ms后才记录响应”的强断言；最终整套重跑通过。这个夹具修正未修改受审代码，失败现场亦保留。

未执行真实商城查询、全流程厂商文档选型、Linux/macOS运行、实际90秒超时等待或硬件验证。未把其他代理正在进行的串行真实查询计入本报告已执行检查。

**版本锚点。** 原项目HEAD为 `8f654e50fa075def348af41603de584c6dfbaa5e`，读取时工作树干净；package 0.1.0，已安装SDK 1.29.0，运行Node v24.22.0。以下SHA-256区分独立观察到的初始与最终集成版本：

| 文件 | 初始SHA-256 | 最终SHA-256 |
| --- | --- | --- |
| scripts/lcsc.mjs | `4ba7d475255537ec5ae9383f241874c3ac995f5b655cf16d5c4195165f6be861` | `3e9440e4d22777432af25c937e480dc9f2a294bf57593fd1c52e8d506501e149` |
| references/lcsc-mcp.md | `433d0c3aa3bd02d9dd0017ec50a392164ebe4152421c6720f3e0d4725d7c824e` | `ac44dfd97655db6eff79bb06a02668a80dce2659bf126a341512ae2c57660896` |
| 原项目src/index.ts（两轮相同） | `329d5a665da14ae3656d11979f771c92f9545196922a21e4e610edaa11288238` | 同初始 |
| 原项目dist/index.js（两轮相同） | `5000101622180ab2efe155b3f2a4fababf52c7692c6da0806d814e518eb7a49e` | 同初始 |

其余受审文件和锁文件的完整哈希见两轮summary.json。后续若脚本、构建产物或SDK变化，应以新指纹重新核对相关行为。
