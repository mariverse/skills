# Independent baseline assessment: embedded-developer

**Score: 97/100.** This is a fresh assessment of the written baseline, not a score-increase exercise. The skill is strong enough to use as a personal local skill. No critical or major defect was established by this static review. Three minor authoring issues account for the deductions.

## Scope and evidence limits

- Evaluated only `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer`.
- Read `SKILL.md`, `agents/openai.yaml`, and all 11 files under `references/`: connectivity-lifecycle, hardware, mcu-memory, peripherals, platforms, power, realtime, sensors-analog, sources, sourcing, and validation.
- Applied the local authoring guidance at `C:/Users/Admin/.codex/skills/.system/skill-creator/SKILL.md`, particularly preserving intent, matching specificity to risk, precise discovery, and progressive disclosure.
- Accepted the confirmed user intent: this is personal local guidance; LCSC/立创商城-first sourcing is desired; current task/project requirements take precedence. Neither one entry point nor a bundle is required. A bundle is appropriate only if responsibility boundaries justify it.
- Did not inspect other reviews or candidate files, follow candidate-provenance links, edit the skill, install tools, or operate hardware. No web research was performed; this is an assessment of the supplied instructions, not independent certification of every technical statement or external link.
- Read-only inspection found 13 files, a 63-line entry point, and no broken relative Markdown links. This checks local reference accessibility, not external-link freshness or semantic correctness. No official validator, behavioral agent trial, firmware build, simulator, or hardware test was run.

All paths and line references below are relative to the evaluated baseline folder. Quoted text is evidence from the files. Predicted consequences are static judgments, not observed execution failures.

## Dimensions

| Dimension | Score | Basis and deductions |
| --- | ---: | --- |
| Discovery / trigger precision | **20/20** | `SKILL.md:3` names embedded hardware/firmware work and excludes ordinary desktop programming and standalone FPGA/HDL work. Its breadth matches the intended responsibility. `SKILL.md:10` explicitly keeps focused driver work focused. No deduction merely for supporting several embedded domains. Actual selection precision was not behaviorally measured. |
| Practical task execution | **23/25** | `SKILL.md:14–23` starts from existing artifacts and asks only consequential questions; `:45–49` requires actionable implementation and feasible checks; `:63` requires an executable next check when verification is unavailable. Domain references provide concrete decision criteria and failure handling. **−1 M1** for not explicitly subordinating the personal sourcing default to current project/task requirements; **−1 M2** for an unqualified document-check list that does not fit every component selection. |
| Engineering correctness | **25/25** | No concrete technical error established. Strong provisions cover target-specific register semantics, DMA/cache ownership, asynchronous cancellation, clock/time-base validity, RTOS context, energy boundaries, measurement uncertainty, and power-loss recovery. These are instructions to verify actual target contracts, not universal code recipes. Full rubric credit here means no supported deduction from this review; it does not certify every implementation the skill might produce. |
| Evidence honesty | **15/15** | `SKILL.md:58,63` explicitly forbids invented validation and reporting plans as completed tests. `references/validation.md:24–28,34,38` distinguishes what review, host tests, simulation, builds, measurements, and limited traces prove. `references/sourcing.md:10,16,30` handles freshness and unchecked procurement fields. No fabricated runtime evidence was found in the evaluated instructions. |
| Progressive disclosure | **9/10** | The short entry point routes all 11 references by task and says to load only relevant guidance (`SKILL.md:27–41`). References are short and structured. **−1 M3** for retaining creation/comparison history in the operational source-selection reference. No deduction for the number of references or for using a single entry point. |
| Portability | **5/5** | Internal links are relative and resolve. The skill requires no particular local path, bundled binary, paid connector, or installation. `references/platforms.md:3,35` adapts to project versions and tools; `references/sourcing.md:30` supports offline work. A personal regional procurement preference is intentional and is not a portability defect. |
| **Total** | **97/100** | **20 + 23 + 25 + 15 + 9 + 5.** Each deduction is charged once. |

## Findings and minimal improvements

### Critical issues

**None established.** No instruction was found that mandates an inherently unsafe hardware action, falsified evidence, or an irreversible operation outside the requested target and scope. This is a static finding, not a hardware safety certification.

### Major issues

**None established.** The baseline has usable routing, implementation expectations, validation boundaries, and task-specific engineering guidance. Missing target-specific commands or exhaustive coverage are not major defects in a skill that explicitly defers to the current project and manufacturer documentation.

### M1 — Minor: sourcing-default precedence is implicit

**Deduction:** practical task execution −1.

**Exact evidence:** `SKILL.md:46` says, “For component selection, start with 嘉立创/立创商城 (LCSC) and read the sourcing reference.” `references/sourcing.md:8` says, “Search [立创商城] ... first,” and `:12` broadens the search “If no suitable available candidate exists.”

The preference itself is correct and explicitly requested. The narrow issue is that the operational wording does not expressly handle a current project that already mandates an approved distributor, fixed BOM, or explicit alternative sourcing instruction. The fallback at sourcing line 12 addresses unsuitable/unavailable candidates, not an overriding project requirement. This could produce an unnecessary preliminary catalog search or explanation.

**Mitigation and evidence strength:** `SKILL.md:10,14,20,47` already emphasizes actual requirements and project conventions; sourcing line 3 calls this a “procurement preference.” Higher-priority user instructions also remain controlling. Thus this is a small ambiguity, not evidence that the skill actually overrides users.

**Minimal improvement:** qualify the default once in the sourcing reference: “Apply LCSC/立创商城-first sourcing unless the current task or project specifies otherwise; preserve already-selected parts unless selection or substitution is in scope.” Make the entry-point sentence refer to that qualified default. No removal of LCSC-first guidance is warranted.

### M2 — Minor: component-selection document checklist is overbroad

**Deduction:** practical task execution −1.

**Exact evidence:** `SKILL.md:46` says, “Check the exact device datasheet, reference manual and errata, and the installed SDK headers/source.” Meanwhile, `references/sourcing.md:3` applies sourcing to “MCU, sensor, passive, regulator, transceiver, connector and other BOM choices.”

The entry-point sentence does not qualify which documents apply. It is useful for target firmware and complex device decisions, but an ordinary connector or passive selection does not generally have an installed SDK or register reference manual to inspect. Read literally, the instruction can add irrelevant work or imply unavailable artifacts are prerequisites. The authoring guidance asks for specificity proportional to the actual task.

**Mitigation and evidence strength:** the surrounding skill repeatedly asks for relevance and minimal scope, so a capable agent may interpret the sentence appropriately. No unnecessary lookup or blocked task was observed. This is a wording defect, not an engineering error.

**Minimal improvement:** change the sentence to require the exact datasheet and applicable errata, adding reference-manual checks for register-level decisions and installed headers/source for SDK/API decisions. Keep the requirement to substantiate consequential electrical limits and calculations.

### M3 — Minor: source-selection reference contains non-operational creation history

**Deduction:** progressive disclosure −1.

**Exact evidence:** `references/sources.md:30–36` contains “Candidate skill provenance,” “Compared during creation on 2026-10-16,” and three candidate repository links with reviewed commit identifiers. Line 3 also discusses those external candidates. `SKILL.md:41` routes this file for “Source selection and official documentation starting points.”

The provenance records do not direct current engineering decisions or establish target-specific authority. They add comparison history whenever the operational source guide is loaded. The authoring guidance recommends task-specific references and removing material that does not change decisions. This is a small context-efficiency issue, not a claim that attribution is inherently undesirable or that the provenance is false.

**Minimal improvement:** remove the candidate-comparison section from the runtime reference unless there is a separate archival or attribution requirement. Retain the manufacturer/SDK authority hierarchy, offline handling, and official source starting points. Do not create another runtime document solely to relocate these nine lines.

## Engineering strengths supporting the rating

- **DMA and cancellation:** `references/mcu-memory.md:21–27` addresses accessible memory, ownership, cache-line isolation, pre/post RX handling, aborts, and physical bus completion. `references/realtime.md:25` explicitly says a timeout must not free or reuse a buffer while hardware can still access it.
- **Concurrency and watchdogs:** `references/realtime.md:15–19,23–27` separates ISR/task contexts and synchronization requirements. Lines 31–35 require health/progress evidence and address stale event-group bits rather than treating any wake as success.
- **Electrical and analog work:** `references/hardware.md:15–22` distinguishes operating limits, pin tolerance, backfeeding, regulator requirements, interface levels, and actuator protection. `references/sensors-analog.md:23–33` covers transfer functions, error budgets, acquisition settling, aliasing, and physical calibration evidence.
- **Power accounting:** `references/power.md:15–25` defines the supply boundary, accounts for transitions and overlap, distinguishes rail current from battery current, and qualifies service-life estimates. Lines 29–39 connect sleep races and state residency to meaningful measurement.
- **Procurement:** `references/sourcing.md:9–11,16,26–30` separates manufacturer electrical authority from distributor information, retail availability from assembly eligibility, and apparent interchangeability from verified substitution.
- **Lifecycle and incomplete evidence:** `references/connectivity-lifecycle.md:15–29` covers endurance, retention, time semantics, interrupted updates, rollback, and provisioning boundaries. `references/validation.md:38` requires setup, stimulus, expected result, and acceptance condition when hardware verification remains unperformed.

These citations establish the presence and quality of safeguards in the text. They do not show that an agent successfully applied them to a real board or codebase.

## Optional expansions — no deduction

- A small independent behavioral evaluation would add confidence: a focused driver fix in an existing project, a BOM selection with an explicit supplier override, and a power estimate without measurement equipment. Observe routing, scope, completed artifacts, and truthful evidence reporting. These trials were not performed in this assessment.
- Add scripts or reusable templates only after a repeated task demonstrates value. Their absence is not a defect in a cross-platform engineering guidance skill.
- Split into a bundle only if actual usage reveals distinct responsibility or routing needs, such as independent PCB-design and embedded-Linux workflows. The present reference structure is coherent; neither splitting nor retaining one entry point is a scoring requirement.
- More platform, protocol, compliance, or control-theory material could be useful for a future concrete task. Lack of exhaustive coverage is not a baseline deduction.

The proposed changes are limited to the three minor findings. The current skill's engineering invariants, personal sourcing preference, and task-sensitive reference structure should be preserved.
