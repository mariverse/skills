# Independent static assessment: embedded-developer

Date: 2026-10-16 (Asia/Shanghai)  
Runtime: C:/Users/Admin/.agents/skills/embedded-developer  
Assessment: fresh static review of the permitted runtime snapshot  
**Total: 100/100 for static instruction quality under the requested rubric.**

No substantiated defect was identified in the inspected material. This score means that this review found no evidence-backed reason to deduct within the six requested dimensions; it is not a guarantee of correct agent execution, comprehensive engineering coverage, or working hardware.

## Scope and method

Read the runtime's SKILL.md, agents/openai.yaml, and all 12 files under references/. Applied the official local guide at C:/Users/Admin/.codex/skills/.system/skill-creator/SKILL.md and its references/openai_yaml.md metadata specification. No evals, reviews, results, previous scores, Git history, or other runtime directories were read.

The user's intended scope governs the assessment: personal local embedded engineering across hardware, firmware, embedded Linux, and device-facing host integration; LCSC/立创商城 is the default with task/project overrides. Multiple modes or a bundle are acceptable when triggers and outcomes justify them. No single-entry architecture mandate was imposed.

Assessment criteria from the guide include preserving user intent and scope, risk-proportionate specificity, precise discovery, useful execution guidance, self-contained resources, and progressive disclosure. I did not deduct for missing optional textbooks, exhaustive platform lists, executable helpers without a demonstrated need, optional UI icons, or the absence of hardware testing in this deliberately static assignment.

The following citations are relative to the runtime root; line numbers are from the inspected files.

## Dimension scores

| Dimension | Score | Evidence and rationale |
| --- | ---: | --- |
| Discovery | 20/20 | SKILL.md:3 names embedded device engineering, concrete task families, analysis/review/implementation, and device-facing host tools. It excludes ordinary desktop/backend and standalone HDL work. SKILL.md:10 clarifies mixed-system ownership. agents/openai.yaml:2–4 provides consistent UI metadata and an explicit $embedded-developer invocation. There is no explicit-only policy; omission preserves the documented default. |
| Practical execution | 25/25 | SKILL.md:14–16 requires inspection, preserves context, asks only for consequential unknowns, and allows independent work to continue. SKILL.md:38–42 requires real implementation when requested, complete error/cleanup paths, feasible checks, and a deliverable matched to the request. references/hardware.md:7–11 closes component choice with margins and evidence; references/embedded-linux.md:7–23 connects source changes to build/deployment identity and acceptance. references/sourcing.md:3–12 implements the requested default and overrides without granting purchasing permission. |
| Engineering correctness | 25/25 | No contradictory technical instruction or demonstrably incorrect formula was found. Target-specific limits are preserved rather than replaced by universal recipes. Strong examples include references/mcu-memory.md:7–27 on reset conventions, MMIO, ownership and DMA/cache transitions; references/realtime.md:9–13,25–37 on deadlines, asynchronous lifetime and watchdog freshness; references/power.md:15–27 on supply-boundary arithmetic; references/peripherals.md:7–15,25 on protocol and electrical constraints; references/embedded-linux.md:15–17 on teardown dependencies. This is a static judgment, not per-platform certification. |
| Evidence honesty | 15/15 | SKILL.md:16,41–46 prohibits invented device facts and separates estimates, builds and physical results. references/sourcing.md:10,16,30 requires observed procurement data or explicit unknowns. references/validation.md:24–28,34–40 distinguishes review, host tests, emulation, builds and measurements, including the limits of observed maxima and compliance claims. references/sources.md:5–7 separates distributor authority from manufacturer authority and states an offline fallback. |
| Progressive disclosure | 10/10 | SKILL.md is 50 lines, including frontmatter, with a task/outcome routing table at lines 22–34. Line 20 explicitly limits loading to relevant references. All 12 references are directly discoverable, and the 14 local Markdown links resolve. references/platforms.md:27–29 delegates the Linux workflow instead of reproducing it. The modes produce distinct decisions or artifacts and justify their separation. Some shared safety/evidence reminders recur, but the inspected repetition does not establish a material disclosure or maintenance defect. |
| Portability | 5/5 | Runtime reference paths are relative and stay inside the skill. There are no required machine-specific executable paths or mandatory external tools in the inspected instructions. references/sourcing.md:3 explicitly limits the personal supplier default to this installation and requires reassessment for another user. references/platforms.md:3,7–25 preserves target/version distinctions; references/sources.md:7 and references/sourcing.md:30 support offline work. Portability does not require removing the user's requested personal preference. |
| **Total** | **100/100** | **No evidence-backed deductions in this static review.** |

## Defects and severity

**Confirmed defects: none.** No critical, high, medium, or low severity defect is asserted.

Severity would reflect an evidenced consequence: critical/high for materially unsafe or seriously incorrect engineering direction, medium for a likely wrong result or blocked workflow, and low for a concrete localized discovery, usability, or maintenance defect. A broad topic that could be expanded, a hypothetical model mistake, or an optional example is insufficient to create a finding.

No corrective runtime edit is recommended on the evidence of this review alone. The absence of a finding is bounded by the inspected material and the static method.

## Decision-sensitive evidence

- **Personal sourcing preference is implemented without overriding the project.** references/sourcing.md:3 states: “Current task instructions, approved-vendor lists, region and assembly constraints take precedence.” It also says the preference is not permission to order. Lines 9–11 distinguish manufacturer electrical evidence, observed stock/price, and assembly-service eligibility. SKILL.md:39 points to this policy. LCSC retail availability is not silently promoted to JLCPCB assembly availability.

- **Abstract and host-side work can proceed without irrelevant board interrogation.** SKILL.md:16 says: “For a supplied abstract protocol, calculation or host-testable algorithm, use its stated contract without demanding an unrelated board specification.” SKILL.md:10 assigns the device boundary and physical constraints in a mixed system while preserving the requested scope. This supports embedded full-stack collaboration without making unrelated application work a mandatory embedded workflow.

- **DMA receive guidance accounts for both sides of ownership transfer.** references/mcu-memory.md:27 requires preparation before DMA, completion/abort and ownership establishment, then the required invalidation/synchronization before CPU access. It rejects a universal post-transfer-only recipe and unrelated adjacent-data operations. Lines 21–25 separately cover accessibility, count units, cache-line isolation and physical-transfer completion.

- **Real-time guidance asks for a feasibility decision.** references/realtime.md:13 requires execution/transfer cost, blocking, interference and a resulting response bound compared to the deadline. It explicitly notes that priority inheritance or DMA does not shorten an indivisible transaction already in progress. Lines 33–37 require current task progress and health-window freshness before watchdog refresh; merely returning from a wait is insufficient.

- **Power calculations preserve the measurement boundary.** references/power.md:17 defines a time-weighted average at one supply boundary; lines 23–27 distinguish rail power from battery-side current, warn against double counting, and qualify capacity/current lifetime estimates. The converter approximation at line 25 is expressly conditional on actual efficiency/Iq definitions. It is not presented as a universally additive loss formula.

- **Driver teardown is dependency-based.** references/embedded-linux.md:15 states that devm resource release does not establish that asynchronous users have stopped. Line 17 requires preventing new submissions/requeues, quiescing relevant activity, retaining accessible state/power until users finish, and only then releasing resources. It avoids imposing one universal API call sequence.

- **Persistent storage and lifecycle work have concrete engineering outcomes.** references/connectivity-lifecycle.md:15–21 covers storage granularity/endurance, retained data sizing, write scheduling and timestamp semantics. Lines 25–29 cover flash layout, interruption, first-boot confirmation, rollback, migration and authorization for irreversible actions. This is useful task guidance, not a demand to implement every lifecycle mechanism for every device.

- **Sensor and bus guidance avoids common unsupported shortcuts.** references/sensors-analog.md:15–17 requires correct decoding, explicit validity/freshness and bounded recovery; lines 23–26 ties ADC scaling, settling and anti-aliasing to the device and signal. references/peripherals.md:9 scopes the pull-up equations to their electrical assumptions, and lines 15,21 distinguish DMA/register completion from physical transmission completion.

These are statements about the quality and internal consistency of the instructions. They do not establish that an agent following them will always choose the correct target-specific implementation.

## Checks actually performed

Read all 14 permitted runtime files: 57,967 bytes in total. The reference files range from 25 to 41 lines; the metadata file has four lines.

Ran an inline read-only Python check with bytecode writing disabled, using the existing PyYAML 6.0.3 dependency at C:/Users/Admin/Documents/Codex/2026-10-16/d/work/validation-deps. Both YAML documents parsed successfully. The skill name meets the local guide's naming rule, required name/description fields are present, metadata is preserved, the UI short description is 56 characters (within the guide's 25–64 range), and the default prompt explicitly mentions $embedded-developer.

Checked all 14 relative Markdown link occurrences: every target exists and resolves within the runtime root. Computed SHA-256 over the exact source bytes and rechecked the aggregate before writing this report.

The official quick_validate.py was not read or executed: this request limits source reads to the specified documents and references. The checks above are independently described checks, not a claimed official validator pass. No runtime file was edited, no dependency was installed, no hardware was operated, and no web source was opened. External source availability, currency and target-specific contents were not verified.

## Confidence and proof boundary

**High static confidence** in the observed structure, metadata, routing, source identity, supplier-override policy, and explicit evidence/authorization boundaries.

**Moderate confidence in broad engineering completeness and correctness** across all supported task families. The text handles significant cross-domain failure modes and contains no substantiated technical defect found here, but this review did not compare every instruction to every manufacturer's revision, SDK port, kernel version or circuit.

**Behavioral proof: none from this assessment.** There were no forward task runs, model routing experiments, implementation trials, target builds, or evaluation artifacts read. The score does not predict a measured task success rate.

**Hardware proof: none from this assessment.** No board, instrument, firmware flashing, timing/current measurement, electrical validation, endurance test or certification activity occurred.

Future confidence could be increased by independently exercising representative procurement override, protocol implementation, DMA cancellation, deadline, power-budget and Linux teardown tasks. These are possible follow-up experiments, not missing mandatory runtime content or deductions for this static assignment.

## Runtime source SHA-256

The aggregate identifies only the permitted runtime source set, not uninspected directories.

**Aggregate source-manifest SHA-256:**  
`8b3cfe26773d32e16f4cc2808aa47bff9c35b44b71e32082bfbeb97546eb041c`

Reproduction: for each file below, hash its unmodified bytes with SHA-256. Sort by the case-sensitive relative POSIX path. Concatenate one UTF-8 line per file in the format `<lowercase hex digest><two ASCII spaces><relative path><LF>`, including a final LF. SHA-256 of those manifest bytes is the aggregate above. File contents were not normalized.

| Runtime source | SHA-256 |
| --- | --- |
| SKILL.md | ff537b061d4729df8185b23458bceea7800e04193bde55cba247ff5a1469a4d3 |
| agents/openai.yaml | 48b7f6700b4d63a3e36a3e2b199d203d950d6064d5dc453f1c7e3b1c2410b9fe |
| references/connectivity-lifecycle.md | e0d4153abbde537a8a2d362f18f76d72b278129bb3e409f00a5739fb2cae3d77 |
| references/embedded-linux.md | 979786f5f05aacd25c0d60e931c0e0c31d5c7ec564c56e55d5b607f4c11838ca |
| references/hardware.md | 593a2e3d8775985bf54385dc7354acff5dd80237a2ea4ad3c0245bd5cc155ea6 |
| references/mcu-memory.md | a86fa8512654c6758071211829b9a20998676e33dc325a41ba87e14891ab7467 |
| references/peripherals.md | c0f9ffff7e60ca4b9c22b9569473169a4b4364ba69ff1d9018b91bff98bf762c |
| references/platforms.md | 36ccc648c744d701acf25c2d0337dda8797df6c78bae5d8474c67709f6a5027c |
| references/power.md | aaefc72d87ac9a40d32b510f850c42944ac36e896eec8a87bb860897e2ddfdf5 |
| references/realtime.md | e80a6700bbd6fc870727a86486d31b9e6b99c7bd2ade20ff16a427c6b194d531 |
| references/sensors-analog.md | 4b296fafa70bcf8dfbfc44702dd1272648939f4d85bd90ce2b336f1a8d581c5f |
| references/sources.md | b8a67404a00393e1465e563f73a166e76c06d9e47dd0ce32bc0646909c2e5a93 |
| references/sourcing.md | ef00b9c7c21e8530a0308872924e6d2e1fe89a6b0d7820adc145db811ca12d62 |
| references/validation.md | a8d81869e0fe228688c3766a84fd610c170b6ac5bddadaf7b912dcb8c4b902ae |
