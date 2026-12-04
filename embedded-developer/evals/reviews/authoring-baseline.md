# Independent authoring and architecture review

**Score: 91/100.** The current architecture is serviceable: a short entry point selects focused engineering references and requires concrete changes plus proportionate validation. The principal actionable defect is a procurement preference embedded as an unconditional rule. Smaller discovery and disclosure issues warrant narrow corrections. A bundle is permitted, but the inspected artifact does not establish that decomposing it would improve invocation or task completion.

Reviewed on 2026-10-16. Read-only target: `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer`. File/line citations below are relative to that directory unless stated otherwise. No parent conclusions, intended score, or historical user preferences were assumed.

## Method and limits

Read all 13 target files: `SKILL.md`, `agents/openai.yaml`, and all 11 references. Read the supplied [official skill authoring guidance](C:/Users/Admin/.codex/skills/.system/skill-creator/SKILL.md) and its `references/openai_yaml.md`. Checked the 12 relative Markdown reference links; all resolve locally. The package totals 55,126 bytes; the entry point is 63 lines and 7,018 bytes. Line count alone understates its density because several instructions occupy long paragraphs.

This is static authoring and engineering review, not a behavioral benchmark. No firmware build, installed-skill discovery test, hardware test, remote link verification, or verification of the provenance claims was performed. No tools were installed and no target files were changed. The score measures the inspected instructions, not demonstrated success across every named platform.

## Scored dimensions

| Dimension | Score | Rationale |
| --- | ---: | --- |
| Discovery / trigger precision | **18/20** | The description identifies hardware and firmware work and excludes ordinary desktop programming and standalone HDL. The table supplies usable domain routes. Watchdog work is omitted from the explicit real-time route, and the boundary around device-connected host/cloud application work remains implicit. |
| Practical task execution | **22/25** | `SKILL.md:14–23` limits intake to consequential facts; `:45–49` requires a coherent implementation and feasible checks; `:63` requires an actionable next check when evidence is unavailable. The unconditional catalog-first instruction can divert otherwise well-specified selection work. No behavior test establishes that these instructions consistently produce artifacts. |
| Engineering correctness | **25/25** | No concrete engineering error was established in this review. The references distinguish target-specific registers and APIs, asynchronous ownership, cache maintenance, interrupt context, electrical compatibility, and measured versus inferred performance. This score is for the guidance inspected, not a claim of exhaustive device correctness. |
| Evidence honesty | **15/15** | `SKILL.md:58,63` and `references/validation.md:24–28,34,38–40` explicitly separate calculations, builds, simulation, physical measurement, planned checks, and certification. Sourcing also distinguishes live checks from unknown inventory. No unsupported execution claim by the reviewing agent is necessary to assess those rules. |
| Progressive disclosure | **8/10** | The entry point routes to every reference and explicitly avoids loading the whole library (`SKILL.md:27–41`). Some guidance is repeated across likely co-loaded files, and creation provenance shares a reference with operational source selection. Those are modest context/maintenance costs, not a broken architecture. |
| Portability / maintenance | **3/5** | Relative links, version-aware sources, no mandatory external skill dependency, and no frozen installation scripts support portability. A regional vendor preference is hardcoded in both the workflow and sourcing reference. Overlapping invariants create a smaller maintenance burden. |
| **Total** | **91/100** | Deductions reflect scope, invocation, context, and portability costs; no invented technical failure or mandatory bundle requirement is used to lower the score. |

The procurement finding affects both execution choices and portability; these are two effects of one defect, not two independent findings. The absence of runtime evaluation limits confidence but is not itself counted as a skill defect.

## Critical findings

**None established.** The package does not instruct the agent to fabricate hardware evidence or treat task authorization as permission for arbitrary irreversible operations. `SKILL.md:59` scopes operations and identifies unrequested fuse, OTP, locking, and erase changes as stopping points.

## Major findings

### M1. An unconditional sourcing rule silently supplies a user preference

**Evidence:** `SKILL.md:46`: “For component selection, start with 嘉立创/立创商城 (LCSC) and read the sourcing reference.” `references/sourcing.md:3`: “The user's preferred first search source … is 嘉立创/立创商城 (LCSC). Apply that preference to MCU, sensor, passive, regulator, transceiver, connector and other BOM choices.” `references/sourcing.md:8,12` requires the initial catalog search and broadening after suitable availability is not found. `references/sources.md:26` repeats the preferred-catalog framing.

**Failure and user impact:** The artifact promotes a context-dependent procurement preference into a default for every selection task. For example, a request to choose a regulator from an existing approved-distributor list can incur an unrelated LCSC search before the relevant candidates are compared. A technically suitable LCSC candidate also need not satisfy the project's authorized supply chain. Nothing in this review establishes that the present or future user adopted that preference. The electrical checks and no-ordering caveat in the sourcing reference mitigate other risks but do not fix the scope substitution.

**Small fix:** Make the rule conditional: “Use the user's specified procurement sources and assembly constraints. If LCSC/JLC is requested, follow the catalog-specific checks in sourcing.md.” In the reference, replace the asserted user preference with a scope statement for LCSC/JLC tasks and allow another authorized source immediately. Preserve the useful stock-date, full-MPN, assembly-eligibility, and substitution checks. A confirmed personal preference could live in explicitly scoped user/project configuration; it need not be deleted from an intentionally personal setup.

**Authoring basis:** Official guidance `SKILL.md:16` says not to turn a personal preference into a universal requirement; `:20–24` asks for risk-proportionate specificity and precise scope. This is a concrete instruction defect for a reusable general skill, not a preference for one distributor over another.

## Minor findings

### m1. The explicit router does not expose its watchdog specialist coverage

**Evidence:** `SKILL.md:36` routes “RTOS tasks, ISRs, shared data, scheduling and deadlines” to `realtime.md`. The actual reference explicitly includes watchdogs in its scope (`references/realtime.md:3`) and contains the dedicated health-gate and stale-window treatment at `:29–35`. The repeated-reset route in `references/validation.md:13` mentions watchdogs but does not link to that reference.

**Impact:** An agent following the table for “watchdog keeps being fed while a worker is stuck” can select validation and miss the document with the specific health-window rules. The root requirement at `SKILL.md:55` partially mitigates this, and an agent can infer the real-time connection; this is a discoverability weakness, not proof that such a request would fail.

**Small fix:** Add “watchdogs and task health” to the existing real-time row. Optionally link `realtime.md` from the repeated-reset diagnostic route. No new skill or reference is needed.

### m2. Operational source routing loads creation-history material

**Evidence:** `SKILL.md:41` offers `references/sources.md` for “Source selection and official documentation starting points.” That file begins with synthesis/provenance statements (`:3`) and ends with external candidate-skill comparisons, dates, and repository commits (`:30–38`).

**Impact:** A working agent seeking a device manual receives creation history and unrelated skill links in the same load. These links are explicitly described as nondependencies, so this is neither a hidden installation requirement nor a demonstrated authority-confusion failure. The cost is small but avoidable context and upkeep.

**Small fix:** Keep authority/freshness rules and official source links in the operational reference. Retain comparison provenance outside the runtime skill package if there is an actual maintenance or attribution need. Do not create an extra mandatory runtime provenance file merely to relocate it. The accuracy of the listed historical comparisons was not verified, and no allegation of fabrication is made.

## Architecture, overlap, and relevant coverage

The references are mostly decision guidance rather than copied manuals. Their short sections address useful failure modes, and every reference has a direct entry-point route. For example:

| Task | Relevant route | Concrete outcome supported |
| --- | --- | --- |
| New sensor board or board bring-up | `hardware.md`, plus the relevant sensor/power references | Requirement/margin table, rail/pin decisions, staged observations (`hardware.md:11,15–30`). |
| SPI DMA fault on a cache-equipped MCU | `peripherals.md`, `mcu-memory.md`; `realtime.md` when concurrency matters | Transaction ownership, completion versus wire-idle distinction, buffer/cache protocol (`peripherals.md:15`; `mcu-memory.md:21–27`). |
| Battery data logger | `power.md`, `connectivity-lifecycle.md`, sensor guidance as needed | Defined energy boundary, storage retention budget, timestamp policy and power-loss behavior (`power.md:15–25`; `connectivity-lifecycle.md:19–21`). |
| Embedded Linux BSP change | `platforms.md`, validation as needed | Kernel/userspace boundary, layer/recipe/DTS changes, reproducible build identity (`platforms.md:27–35`). This is lighter coverage than the MCU-specific material. |
| OTA or persistent-state change | `connectivity-lifecycle.md`, platform/memory guidance when relevant | Recoverable image flow, schema compatibility, first-boot health and explicit device-operation scope (`connectivity-lifecycle.md:15,25–29`). |

Overlap is substantial but usually purposeful: DMA ownership appears in memory, peripherals and real-time material; measurement limits appear in domain references and validation; power feasibility connects hardware and firmware. These are shared invariants of cross-domain tasks, not evidence that several independently selectable skills are colliding. Consolidating a canonical explanation with short local links could reduce repetition. Removing every reminder or prescribing a single load order would be an unjustified stylistic rewrite.

Outcome delivery is explicit. `SKILL.md:48` asks for changes and feasible checks rather than an advisory-only answer. `:63` and `references/validation.md:38` specify evidence and a usable next check. There is no evidence-based reason to require universal templates, scripts, a fixed test count, or exhaustive platform recipes. Optional UI metadata is present and consistent. Missing `default_prompt`, icons, or an explicit `allow_implicit_invocation: true` is not a defect under the supplied authoring guidance; automatic discovery is the default.

“Full-stack” needs a scope definition before expanding the package. The actual description promises hardware, firmware, and embedded Linux integration. `connectivity-lifecycle.md:7–11` covers the device end of networking and application-message semantics; it does not provide a backend, database, web UI, or fleet-console workflow. Their absence is not a broken promise in the inspected entry point. Conversely, the existence of an MQTT section should not be advertised as complete device-to-cloud application coverage. A concise boundary stating “hardware and on-device software; apply this guidance to device-facing contracts in mixed host/cloud tasks” would remove ambiguity without rejecting an authorized mixed-system implementation.

## Recommended scope boundary strategy

**Keep the current integrated hardware/on-device skill, repair the vendor rule and watchdog route, and clarify the host/cloud boundary. Do not decompose merely to obtain narrower file names.** This recommendation follows the existing cross-domain task structure and conditional reference loads; it does not assume that a single entry point is inherently required.

| Candidate architecture | Invocation/use assessment | Recommendation |
| --- | --- | --- |
| Integrated hardware + MCU/RTOS + current Linux integration route | Preserves joint pin/rail/timing/memory decisions. The current router already avoids loading every domain. | Best supported by this static review. |
| Core hardware/MCU skill plus an independently discoverable embedded Linux/BSP skill | Potentially improves selection for standalone Yocto, Buildroot, kernel, DTS, and boot-chain tasks, which use different ownership/build APIs. `platforms.md:29` already identifies that technical boundary. Adds discovery metadata and a handoff seam. | Defensible future split if those tasks recur and warrant substantive Linux-specific guidance; improvement is not demonstrated here. |
| Separate hardware, firmware, power, sensors, buses, RTOS, and lifecycle skills | Typical bring-up and battery-connected-device tasks would select several skills with overlapping correctness and evidence rules. More entry points do not remove those coupled decisions. | No present justification. |
| Add a full host/cloud/frontend skill to make the bundle “full-stack” | Broad application work is not uniquely embedded. It would overlap general software capabilities unless it owns specific device contracts and deliverables. | Do not add without concrete recurring requests. |

If the Linux split becomes justified, give each entry point an independent trigger and concrete outcome. The core skill should own circuit/MCU/bare-metal/RTOS work. The Linux skill should own BSP, kernel/device-tree, image-build and Linux runtime integration. A hybrid Linux-plus-MCU product can invoke both for their respective artifacts, with explicit ownership of the interprocessor interface. Each should remain usable independently; neither should require an unavailable sibling skill to complete ordinary tasks.

Before choosing that split, a small independent forward-test would be more informative than further taxonomy: compare routing and resulting artifacts for a focused DMA fix, a sensor-board design, a watchdog health defect, an approved-vendor substitution, a standalone BSP change, and a device-plus-host telemetry change. Judge unnecessary loads, scope drift, completed changes and honest validation. These are proposed future checks, not tests performed in this review.

The immediate improvement is a narrow authoring correction, not a package redesign. There are no established critical failures and no established need for a mandatory bundle.
