# LCSC MCP 本地安装与 Skill 集成

日期：2026-10-19（Asia/Shanghai）。

结论：`lcsc-mcp-server-node` 已在本机安装、构建并通过真实 stdio MCP 调用。适合用来加速关键词检索、C 编号批量核查及数据手册链接获取。现有 `embedded-developer` Skill 已增加本地桥接入口，继续保留国内立创优先与原厂文档门槛。

## 安装与版本

- 项目目录：`C:/Users/Admin/Documents/Codex/2026-10-16/d/work/lcsc-mcp-server-node`。
- 上游固定提交：`8f654e50fa075def348af41603de584c6dfbaa5e`，项目版本 0.1.0，锁定 MCP SDK 1.29.0。
- 实测 Node 24.22.0、npm 11.19.1。
- 已执行 `npm ci --ignore-scripts --no-audit --no-fund`（98 个依赖）和 `npm run build`，均成功。构建完成不单独计为工具运行成功。
- 原项目源码保持干净。未全局安装 npm 包、注册全局 Codex MCP、修改默认模型或关闭 TLS 校验。

## 可复用入口

Skill 在 `C:/Users/Admin/.agents/skills/embedded-developer`。`scripts/lcsc.mjs` 从已安装项目导入官方 MCP SDK，启动原版服务器；没有另写商城接口或复制上游实现。

```powershell
$skillDir = Join-Path $env:USERPROFILE '.agents/skills/embedded-developer'
node "$skillDir/scripts/lcsc.mjs" check
node "$skillDir/scripts/lcsc.mjs" search '1117 3.3' --page-size 5 --out ./search-new.json
node "$skillDir/scripts/lcsc.mjs" detail C5205141 C51038980 C56232792 --out ./details-new.json
node "$skillDir/scripts/lcsc.mjs" datasheet C56232792 --out ./datasheet-new.json
```

输出路径必须不存在。每次保存原始 MCP 返回、参数、请求/响应时间、身份核查状态、执行文件及锁文件指纹。`local/lcsc-mcp.json` 保存本机路径并由 Git 忽略；复制 Skill 到另一台机器时需另行配置安装路径。普通嵌入式任务不依赖此 MCP。

## 已观察到的实际能力

原服务器协议探针成功初始化并发现 `lcsc_search`、`lcsc_detail`、`lcsc_datasheet`。空关键词与非法编号被拒绝。搜索 `1117 3.3` 报告 336 项，第一页获得 5 项；重复详情/手册调用验证了进程内缓存。探针保存了两次真实 HTTP 请求的状态及公开业务结构，见 `protocol-probe.json` 和 `protocol-fetch.jsonl`。

桥接批量查询拿到三款不同器件，C 编号及完整型号均与上一轮国内浏览器证据一致，见 `bridge-three-details.json`、`identity-comparison.json`。

| C 编号 | 返回型号 / 品牌 | 返回描述中的封装 | 本轮用途 |
| --- | --- | --- | --- |
| C5205141 | AMS1117-3.3V / JSMSEMI | SOT-223 | 身份与字段冲突核查 |
| C51038980 | FS1117-3.3 / FOSAN | SOT-89-3L | 身份与采购线索 |
| C56232792 | YT1117-3.3 / YONGYUTAI | SOT-223 | 身份与采购线索 |

这满足至少取得三款不同商城器件的检索广度指标，不代表取得三款符合电气条件的推荐。上一轮原厂核验对 JSMSEMI 的 0.8A 淘汰结论、另外两款的待核验状态继续保留；本轮没有通过接口重新批准它们。接口自身甚至同时返回 JSMSEMI 的“800mA”名称和“1.2A”参数，不能挑选较大的数字作为依据。

## 使用边界

- 搜索走海外 JLCPCB，详情走国际 LCSC；没有国内店铺、中国大陆/国产品牌、封装或电气参数筛选能力。国内商城浏览器路径仍是首选，MCP 用于已知 C 编号的补充查询或明确标注的国际回退。
- `$` 可能由适配器硬编码或缺省填入，不能当作人民币或已核实 ISO 币种；返回库存不能当作国内库存。
- `最小起订` 实际映射 `minPacketNumber`，需要另查最低购买量、包装数和购买倍数。
- 原服务器会将部分缺失数据折叠为空结果或库存 0，文本也只保留部分价格档；成功响应不保证上游字段完整。保存的是原始 MCP 响应，不冒称完整 HTTP 原始 JSON。
- 手册工具只返回链接；每个最终候选仍需阅读精确型号原厂最新可得数据手册、必要参考设计/勘误，记录版本、关键章节、适配结论与未决风险。5V→3.3V、1A 的约 1.7W 耗散仍需板级热设计验证。
- 进程内缓存为一小时且没有命中/抓取时间标识。新入口区分请求分派时间与响应观察时间；两者都不是供应商数据更新时间。
- 查询串行执行，每个新查询进程先等 3 秒，再保留服务器内 3 秒请求间隔和一次重试。15 秒只约束 HTTP 响应头；完整 MCP 调用另设 90 秒超时，失败后关闭子进程并保留部分结果。不支持并发进程共享节流。

## 验证与迭代

离线桥接检查 7/7 通过；评测框架回归 5/5 通过；官方 Skill 格式校验及本地结构/链接校验通过。官方校验器在本机默认 GBK 模式下读取中文失败，使用 Python `-X utf8` 后通过；这不是运行时技能依赖。

独立调用验收与独立代码评审均使用用户指定的 `gpt-6-astra / high`。第一轮真实调用成功；其实际工具记录确认读取了 Skill，并按引用找到桥接入口。验收发现的时间戳和跨 CLI 间隔问题已修正，随后启动新的独立代理复测。独立评审的离线响应体实验另外揭示了原服务器超时范围，已在输出字段和文档中准确标注，未改动原项目。

最终复测、评分与本地 Git 版本信息见同目录 `acceptance.md`。历史版本及本轮源指纹保存在 Skill 的本地 Git 和 `evals/results/v1.3.0/`；不发布云端或远程注册表。
