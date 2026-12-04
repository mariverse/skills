# v1.3.0 验收记录

日期：2026-10-19（Asia/Shanghai）。本轮接受本地串行 MCP 辅助检索能力，不接受据接口返回直接批准器件。

| 项目 | 实际结果 |
| --- | --- |
| 本地安装/构建 | 成功；固定上游提交 8f654e50fa075def348af41603de584c6dfbaa5e；源码无修改 |
| 原服务器 stdio 探针 | 三个工具真实调用成功；非法输入拒绝；缓存复用经过观察 |
| 最终独立调用 | check / search / 三编号 detail / datasheet 四条 CLI 均退出 0 |
| 器件广度 | C5205141、C51038980、C56232792；完整型号与前次国内证据一致 |
| Skill 实际读取 | 两轮代理的成功文件读取与桥接运行工具事件均有记录；不是仅据模型自述判定 |
| 最终源稳定性 | 独立代理比对的 21 个文件前后指纹一致 |
| 独立评审 | gpt-6-astra / high，97/100；最终无必须修复项 |
| 纯函数检查 | 7/7 通过 |
| 评测框架回归 | 5/5 通过，含脚本改动触发版本漂移检测 |
| 主流程回归 | 已将评审离线场景转为 evals/test_lcsc_runtime.mjs 并执行成功；12 组记录中一组复用了前述7项检查，不重复计数 |
| Skill 校验 | 官方校验与本地结构/链接检查通过；14 个引用、23 条内部链接、11 个既有评测用例 |
| 云端/远程发布 | 未执行；无全局 MCP 注册 |

本轮依据独立实测修正了串行 CLI 之间的初次等待、请求/响应时间记录，并明确原服务器的响应头超时边界。维护回归实测：跨串行 CLI 查询间隔 3348 ms，同一进程两次请求间隔 3008 ms；模拟响应延迟 1115 ms 被请求/观察时间准确区分。模拟正文等待 16206 ms 时不被15秒响应头计时器中止，与文档一致。实际90秒挂起超时没有等待测试，其上限与关闭路径经 SDK 源码核对，不计为已做故障注入。

评分针对当时稳定的运行源；随后增加的维护回归没有人为上调分数。评审的“持续回归不足”建议已落实；其跨操作系统/安装布局可移植性建议保留为后续工作，当前仅承诺已测的 Windows/Node 环境。

证据入口：

- `independent-final/result.md`：最终真实调用报告。
- `independent-final/invocation-evidence.json`：只含成功命令/工具输出等可观察事件，不含推理内容。
- `review.md`、`review-initial-summary.json`、`review-final-summary.json`：独立评分及修正前后离线证据。
- `maintained-runtime-summary.json`：纳入维护的离线主流程回归结果。
- `validation-receipts.json`：实际校验命令与退出码。
- `source-manifest.json`：当前运行源的原字节与LF归一化指纹。
- `initial/`：修正前桥接与文档快照，用于解释本轮迭代。

Skill 本地 Git 仓库使用标签 `v1.3.0`。本轮与 `v1.2.3` 的比较命令：

```powershell
$skillDir = Join-Path $env:USERPROFILE '.agents/skills/embedded-developer'
git -c "safe.directory=$skillDir" -C $skillDir diff v1.2.3..v1.3.0 -- SKILL.md scripts references evals
```

实际最终提交号记录在本交付目录的 `version.json`。本机路径配置由 Git 忽略，项目源码和依赖保持在独立安装目录。
