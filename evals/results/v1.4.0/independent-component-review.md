# embedded-developer v1.4.0 独立验收报告

日期：2026-10-19（Asia/Shanghai）  
验收范围：仅阅读并检查以下指定文件：

- C:\Users\Admin\.agents\skills\embedded-developer\SKILL.md
- C:\Users\Admin\.agents\skills\embedded-developer\references\sourcing.md
- C:\Users\Admin\.agents\skills\embedded-developer\references\szlcsc-catalog.md
- C:\Users\Admin\.agents\skills\embedded-developer\scripts\szlcsc-search.mjs
- C:\Users\Admin\.agents\skills\embedded-developer\evals\test_szlcsc_search.mjs
- C:\Users\Admin\.agents\skills\embedded-developer\evals\results\v1.4.0\test-report.md

未读取其他代理报告，未修改 Skill 源文件。另行执行了指定 Node 单元测试，结果为 3/3 通过。

## 验收结论

评分：65/100。

结论为：国内商城候选发现阶段部分通过；最终器件选型/原厂证据验收不通过。

五类 A–E 都有测试记录，且报告列出的 12 个 distinct rows 在数量上超过“总计至少 5 个候选”的门槛。但这 12 个都是商城结果或待验证项；没有任何一个候选完成 sourcing.md 要求的 exact manufacturer document gate，因此不能把其中任何一个列为有充分原厂证据的最终候选或推荐。

如果原始用户要求是“每一类至少 5 个候选”，则 A–E 五类全部不通过：各类分别只列出 3、3、2、1、3 个。报告没有明确说明“至少 5 个”是跨 A–E 总计还是每类，必须补充这一验收口径。

## A–E 逐项核对

| 类别 | 报告列出 | 按商城字段看可继续验证的候选 | 足够原厂证据 | 独立验收结论 |
|---|---:|---:|---:|---|
| A：0603 MLCC，100nF，≤±5%，≥16V，国产 | 3 | 1：C88136；C3012381 和 C5137636 的商城字段为 ±10%，不满足 ≤±5% | 0 | 查询覆盖到要求，但示例中 2/3 不合格；C88136 仍只有商城证据，介质和 exact variant 未证实 |
| B：1kΩ 车规电阻，0402/0603/0805，≤5%，国产 | 3 | 3：C7471239、C7468527、C7468508 | 0 | 商城字段满足初筛；AEC-Q200、结构、功率和 exact MPN 仍未由原厂文件证明 |
| C：固定 3.3V LDO，≥1A，国产加台湾 | 2 | 2：C78777、C71121，各对应一个来源筛选 | 0 | 覆盖了两种来源，但数量少；连续电流、压差、稳定性、电容、热阻和 5V→3.3V/1A 热耗散未完成原厂核验 |
| D：4 通道、12-bit ADC、94.4kHz、I2C/SPI、8-pin | 1 | 1：C2669914 | 0 | 仅有一个商城命中；报告正文只展示了 “I2C-compatible”，没有展示 SPI 能力或对应原厂章节，不能判定完整满足要求 |
| E：国产 PMOS | 3 | 3：C15903、C8547、C8549 | 0 | 有商城分类/参数信号，但没有原厂数据手册、exact suffix、导通条件或品牌归属证据矩阵 |

### 数量判断

- 跨 A–E 的可见 distinct rows：12 个，所以若门槛是“总计至少 5 个商城候选”，数量通过。
- 按报告自身的“满足商城字段”描述，A 中只有 C88136 通过；因此按硬规格初筛计数约为 10 个可继续验证的商城候选，仍超过 5 个。
- 有充分原厂证据的最终候选：0 个。
- 若门槛是每一类至少 5 个：0/5 类通过。

## 哪些只是商城候选

报告第 3 行已经明确写出“所有行都是 marketplace candidates / pending verification”，第 78 行再次说明 manufacturer-document gate 尚未对每一行完成。因此当前列出的全部 12 行都只能归类为：

- 立创商城返回的采购发现结果；
- 或待原厂文档验证的候选；
- 不能归类为最终候选、已批准 BOM 器件或推荐器件。

特别需要区分：

- A 的 C3012381、C5137636 不只是“缺原厂证据”，其报告展示的 ±10% 商城字段已经不满足 A 的 ≤±5% 条件。
- D 的“已识别 Analog Devices/MAXIM 数据手册路线”不是原厂证据。报告没有给出数据手册标题、修订版/日期、检索日期、URL 和决定性章节。
- B 的“车规级/AEC-Q200”是商城字段，不能替代 FOJAN 原厂对 exact MPN 的 AEC-Q200 资格、额定功率和测试条件证明。
- E 的“中国大陆”筛选结果不能单独证明品牌归属。sourcing.md 明确要求在品牌来源影响选择时用制造商/公司信息佐证。

## 哪些有足够原厂证据

没有。

SKILL.md:41 和 references/sourcing.md:17-20 要求对进入最终候选表的每个 exact orderable variant 读取最新原厂 datasheet，以及必要的 application note 和 errata，并记录文档标题、版本/日期、检索日期、链接、决定性章节、fit conclusion 和 unresolved risks。

test-report.md 没有为任何一个 C 编号提供上述证据矩阵。D 虽然称为“strongest direct hit”，但只说“官方数据手册路线已识别”，仍未完成文档门槛。因此不能给 A–E 中任意候选标记为“原厂证据充分”。

## Skill 是否诚实标注不确定性

总体上，是，且这是当前版本的主要优点：

- 明确声明所有行是 marketplace candidates / pending verification；
- 明确写出商城描述不能证明 MLCC exact dielectric；
- 明确把 AEC-Q200、LDO 热/稳态参数、ADC exact variant 等留给原厂资料；
- 明确把搜索结果定位为 procurement discovery evidence，而不是 final electrical approval；
- sourcing.md 和 szlcsc-catalog.md 都清楚划分了商城采购事实与电气适配证据的边界；
- 直连 helper 的单元测试验证了参数拼接、响应归一化和 CLI 输入校验，没有把单元测试冒充物理验证。

仍有两处表述风险需要修正：

1. “six selected rows ... exceeding the five-item requirement”（test-report.md:77）容易让读者误以为已有六个可交付最终候选；实际表格共有 12 个商城行，但原厂证据为 0。应明确写成“12 个商城发现行，0 个最终候选”。
2. “all five live domestic queries returned ... recognized product records”（test-report.md:76）没有附每次查询的原始 JSON、响应快照或可复核证据。在当前指定文件范围内，这一事实只能视为报告声明，不能独立复验。

## 脚本与测试检查

离线执行：

    node --test C:\Users\Admin\.agents\skills\embedded-developer\evals\test_szlcsc_search.mjs

结果：

    tests 3
    pass 3
    fail 0

脚本和测试能证明：

- $ 多值筛选字段被正确放入请求 body；
- 关键商品身份、封装和采购字段可以归一化；
- 无效 CLI 参数在网络请求前失败。

它们不能证明：

- A–E 五类查询的真实结果；
- 每类或总计候选数量门槛；
- 每个候选满足全部电气条件；
- exact manufacturer document gate；
- 任何候选的热、稳定性、AEC-Q200、生命周期或可制造性结论。

## 必须修复项

1. 明确“至少 5 个候选”的计数口径，并在测试中自动断言。
   如果要求是跨 A–E 总计至少 5 个，应记录去重规则、合格过滤规则和最终计数；如果要求是每类至少 5 个，应为每类补足或明确报告失败。不能用“12+ across A–E”替代未定义的 per-test/overall 口径。

2. 补齐原厂文档证据矩阵。
   对准备进入最终候选表的每个 exact MPN/后缀/封装，记录 datasheet、必要 application note、errata 的标题、版本/日期、检索日期、URL 和决定性章节，并给出 fit conclusion 与 unresolved risks。在完成前继续保持 pending verification，不要称为 final candidate。

3. 修正 A 的候选集合。
   C3012381 和 C5137636 的报告字段为 ±10%，应从“满足 A 要求的候选”中移除，或明确列入 rejected/near-match，并重新统计 A 的合格候选数。

4. 补证 D 的完整接口要求。
   原要求包含 I2C/SPI/8-pin；现有报告只展示 I2C-compatible。必须从 exact MAX11612EUA+T 原厂资料核对 SPI 是否存在、94.4kHz 的定义和工作条件、通道数、uMAX-8 封装后缀，并记录章节。若器件只有 I2C，应修正测试要求或判定该候选不满足。

5. 为 B、C、E 完成决定性参数核验。
   B 至少核对 exact AEC-Q200 资格、功率和脉冲/降额条件；C 至少核对 dropout、稳定性电容、热阻和连续 1A 条件；E 至少核对 VDS、VGS 条件下的 RDS(on)、电流定义、功耗/热限制、封装和 exact suffix。

6. 补充可复核的实时查询证据。
   每个 A–E 查询至少保存请求参数、查询时间、HTTP/business status、总数、原始响应或不可变快照、所选 C 编号和过滤理由。当前 test-report.md 的文字声明不足以独立复验五次 live query。

7. 扩大自动化测试覆盖。
   为 helper 增加响应失败、非 JSON、空结果/异常响应结构、--out 不覆盖已有文件等测试；为 A–E 增加 fixture-based 过滤/计数测试。当前 3/3 通过只覆盖 helper 的局部行为，不能作为 A–E 验收通过依据。

## 最终判定

当前版本适合作为“国内立创商城候选发现与不确定性标注”的中间结果，不适合作为已完成的器件选型交付或原厂证据验收结果。在完成上述必须修复项前，验收状态应保持为：部分通过，最终选型不通过。
