# Independent candidate assessment

**Score: 98/100. Accept for the stated personal local use. No mandatory source changes identified before acceptance; two minor authoring improvements are recommended.** This is a static assessment of authoring and engineering guidance, not a measured task-success score or hardware qualification.

Reviewed on 2026-10-16. Target: `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/candidate`. Candidate-relative evidence locations below refer exclusively to this directory. No previous evaluation, review, score or parent conclusion was used.

**Scope and method**

Read the complete `SKILL.md`, `agents/openai.yaml`, and all 12 runtime references: `hardware.md`, `mcu-memory.md`, `peripherals.md`, `platforms.md`, `power.md`, `realtime.md`, `sensors-analog.md`, `connectivity-lifecycle.md`, `embedded-linux.md`, `sources.md`, `sourcing.md`, and `validation.md`. Did not read candidate evals, runners, fixtures, maintenance reviews or earlier scores. The statement about maintenance provenance in `references/sources.md:3` was not followed into those materials.

Authoring rubric: `C:/Users/Admin/.codex/skills/.system/skill-creator/SKILL.md`, particularly lines 14–28 (decision-changing content, scope, proportional specificity, discovery and disclosure), 76 and 119 (conditional references and avoiding duplication), and 211 (structural validation does not establish decision quality). Also read its `references/openai_yaml.md`, including lines 30–49 for UI fields and invocation defaults. These local documents are the authoring authority for this review.

Applied the confirmed user intent literally: this is a personal installation, LCSC/立创商城-first sourcing is desired, and current task/project requirements override that default. Neither splitting into multiple skills nor keeping a single entrypoint is a requirement. The staging directory name `candidate` is not treated as an installation-name defect.

**Dimension scores**

| Dimension | Score | Evidence and independent rationale |
| --- | ---: | --- |
| Discovery / trigger precision | 20/20 | `SKILL.md:3` names embedded engineering and explicitly includes analysis, calculations, review, implementation and device-facing host tools, while excluding ordinary desktop/backend work and standalone HDL. Line 10 assigns the device boundary in mixed systems without claiming the whole application. This is broad but coherent for the requested engineering responsibility. `agents/openai.yaml:2–4` agrees with that scope and invokes the correct skill name. No concrete selection defect identified from the text. |
| Practical task execution | 25/25 | `SKILL.md:14–16` inspects available artifacts, asks only for consequential missing facts and permits abstract/host-testable work to proceed. Lines 38–42 require actual source/configuration changes when requested, relevant checks, and a concrete report; design/review requests have their own deliverables. `references/sourcing.md:7–18` defines usable selection/BOM evidence; `references/embedded-linux.md:21–23` requires coherent build/integration and unwind paths; `references/validation.md:38` supplies actionable unperformed-test descriptions. No advice-only stopping rule or mandatory installation obstructs execution. This scores the instructions, not observed task completion. |
| Engineering correctness | 25/25 | The inspected text consistently conditions target-specific behavior on the actual device, port and project. Strong examples are DMA ownership/cache preparation (`references/mcu-memory.md:21–27`), schedulability and non-preemptible bus blocking (`references/realtime.md:9–13`), watchdog health-window freshness (line 37), supply-boundary accounting (`references/power.md:15–27`), and dependency-aware Linux teardown (`references/embedded-linux.md:15–17`). No concrete incorrect formula, unsafe universal register/API recipe or contradictory lifecycle rule was identified. Full marks here mean no substantiated static correctness deduction, not exhaustive verification of every platform. |
| Evidence honesty | 15/15 | `SKILL.md:16` prohibits invented registers, APIs, inventory and measurements; lines 41–42 separate host/build checks from physical validation and label unperformed checks. `references/validation.md:24–28,34,38` explains the limits of each evidence layer. `references/sourcing.md:10,16,30` requires dated observations or explicit unknowns. These are operational distinctions, not just a generic request to be accurate. |
| Progressive disclosure | 8/10 | The 50-line entrypoint says “Read only the references needed for the task” (`SKILL.md:20`) and provides task-linked routing. All 12 references are reachable. Deduct one point for repeated Linux guidance after delegation in `references/platforms.md:29–33`, and one for the indirect route to standalone persistent configuration/storage work in `SKILL.md:32`. See the two minor findings below. |
| Portability | 5/5 | Runtime references use relative local links and do not hard-code this Windows workspace, require a proprietary connector, or prescribe installation commands. `references/platforms.md:3,37` adapts to pinned environments. `references/sourcing.md:3` both gives project constraints precedence and instructs reuse for another user to establish their procurement constraints. Offline behavior is explicit at `references/sourcing.md:30` and `references/sources.md:9`. The personal procurement preference is intentional, not a portability defect. |
| **Total** | **98/100** | **Static authoring and engineering-guidance assessment.** |

**Concrete findings**

**Critical: none identified. Major: none identified. Minor: two.** Neither minor issue demonstrates incorrect engineering output or warrants blocking acceptance.

1. **Minor — Linux ownership is declared, then partly duplicated.** Exact evidence: `references/platforms.md:29` delegates to `embedded-linux.md`, saying it “owns source/deployment identity, kernel/DT acceptance and asynchronous teardown” and that the overview “only establishes the boundary with MCU firmware.” Nevertheless, lines 31–33 repeat source-layer, generated-output, kernel API, binding, power and real-time selection guidance already present in `references/embedded-linux.md:3,7,9,13`. The instructions currently agree, so this is not a technical contradiction. The concrete defect is unnecessary repeated operational guidance after delegation, increasing maintenance burden and context use when both files are loaded. This conflicts with the local authoring guidance at lines 14 and 76. Recommended correction: retain the boundary and link in the platform overview, with the detailed Linux decisions owned by the Linux reference. Deduction: progressive disclosure −1.

2. **Minor — Standalone persistent configuration/storage lacks an explicit entrypoint route.** Exact evidence: `SKILL.md:32` routes “Connectivity, protocol contracts, data logging/timekeeping, boot/updates” to lifecycle guidance. `references/connectivity-lifecycle.md:3` explicitly includes “persistent storage” and says “Storage guidance also applies to devices with no network”; lines 13–19 cover schema migration, erase/program constraints, endurance, power-loss behavior and logging capacity. A request such as repairing power-loss corruption of an offline device's settings does not plainly match the entrypoint's listed triggers, even though the needed reference exists. This is an internal discoverability gap, not proof of misrouting and not a missing engineering capability. Recommended correction: include persistent configuration/storage in the existing routing row. Do not expand the global description into an exhaustive inventory. Deduction: progressive disclosure −1.

**Engineering evidence examined in detail**

- `references/peripherals.md:9` gives `Rmin = (Vpullup - VOLmax) / IOL` and `Rmax = tr_max / (0.8473 * Cbus)` with the first-order RC assumption, participating-device limits and parallel pull-up/loading caveats. The instructions do not turn a nominal resistor value into a universal rule.
- `references/mcu-memory.md:15–17` distinguishes MMIO side effects from ordinary memory, warns against read-modify-write on status registers, and separates volatile from synchronization. Lines 23–27 cover both pre-receive cache preparation and post-completion synchronization while avoiding a universal cache-line size or cache operation recipe.
- `references/realtime.md:13` explicitly includes wire occupancy and actual resource-held waiting, explains that inheritance/DMA cannot shorten an indivisible transaction, and requires legal split points before chunking. Line 37 considers stale event-group bits and continued failure across later watchdog iterations instead of treating a returned wait as proof of health.
- `references/power.md:23–27` keeps battery-side and rail-side quantities distinct, allows direct capacity/current estimates under stated assumptions, and warns against double-counting regulator losses. Its approximate converter expression is conditioned on the actual efficiency/Iq definitions.
- `references/embedded-linux.md:9` separates DTS compilation from schema validation and matches checks to the pinned tree. Lines 15–17 distinguish managed release from asynchronous synchronization and explicitly require teardown order to follow the real dependencies.
- `references/sensors-analog.md:23–26` distinguishes device transfer-function conventions, settling, systematic error and aliasing. `references/connectivity-lifecycle.md:15,25–29` separates CRC from authenticity and requires interrupted-update recovery beyond a final checksum.

These are findings about what the runtime text actually says. They are not demonstrations that an executing agent will implement these requirements correctly. External primary-source requests yielded no usable returned material during this review; no independent external-document verification is claimed.

**Checks performed and their limits**

Read-only PowerShell inspection counted 14 runtime files: one entrypoint, one UI metadata file and 12 references. The entrypoint contains 50 lines and approximately 697 whitespace-delimited words; individual references contain approximately 380–789 words. A Markdown relative-link existence check examined 14 local link occurrences and found zero missing targets. This establishes local reachability, not whether an agent chooses the right reference or whether every external URL remains live.

The UI short description contains 56 characters, within the local guidance's 25–64 range. Manual inspection found quoted UI string values and an explicit `$embedded-developer` mention in the default prompt. No explicit-only invocation policy is present, consistent with the local documented implicit-invocation default. This is manual metadata review, not a successful YAML-parser validation.

Attempted the bundled structural validator with:

```powershell
python -X utf8 -B 'C:\Users\Admin\.codex\skills\.system\skill-creator\scripts\quick_validate.py' 'C:\Users\Admin\Documents\Codex\2026-10-16\d\work\embedded-tuning\candidate'
```

It exited with code 1 before candidate validation because `import yaml` raised `ModuleNotFoundError: No module named 'yaml'`. This is an environment limitation, not a demonstrated candidate failure. No dependency was installed. No validator pass is claimed.

No behavioral forward-test, engineering build, simulation, live stock check, device operation or hardware measurement was performed. No runtime source was edited. The only written artifact is this report. Consequently, the review supplies static confidence and limited structural evidence, with no measured trigger precision, task completion rate or hardware correctness claim.

For reproducibility, the inspected entrypoint SHA-256 is `F61CC427CBBB67E05CC7738B1EB14ECDB4B7185E5854600995563D3AC8C2B78C`; the UI metadata SHA-256 is `48B7F6700B4D63A3E36A3E2B199D203D950D6064D5DC453F1C7E3B1C2410B9FE`.

**Optional expansions, separate from defects**

Independent forward-testing would strengthen confidence: suitable cases include a board-independent protocol parser, an approved-vendor requirement overriding LCSC, a battery-side calculation, a shared-bus deadline diagnosis, and asynchronous Linux removal. These are proposed behavioral checks, not tests executed here or required additions to runtime instructions. Re-running the bundled validator in an existing environment with PyYAML would close the structural-validation limitation without changing the skill.

Additional platform catalogs, reusable code templates, helper scripts, or splitting Linux/sourcing into separately selectable skills are optional. The present responsibility boundaries and conditional references justify a single entrypoint; a later bundle would also be reasonable if independent discovery and maintenance needs warranted it. Neither architecture merits an automatic scoring bonus or penalty.

**Acceptance decision:** accept this candidate for the confirmed personal scope. The two minor authoring cleanups are non-blocking. Behavioral reliability remains unmeasured, and the structural validator remains uncompleted for the stated dependency reason; neither is represented as a source defect or a successful test.
