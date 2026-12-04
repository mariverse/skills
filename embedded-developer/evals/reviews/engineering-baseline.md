**Independent embedded engineering review — baseline, 2026-10-16**

**Score: 93/100.** This is a useful, technically careful engineering skill. Its strongest contributions are the electrical/software boundary, target-specific correctness checks, explicit ownership rules, and separation of estimates from measurements. The actionable gaps are concentrated in shared-resource deadline decisions and embedded Linux implementation/acceptance steps. I found no demonstrated incorrect formula or universal register recipe.

Reviewed target: `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer`. Read all 13 files: `SKILL.md`, `agents/openai.yaml`, and all 11 references. Authoring standard: `C:/Users/Admin/.codex/skills/.system/skill-creator/SKILL.md`, particularly its instructions to assume a capable model, preserve non-obvious operational invariants, match specificity to risk, and disclose conditional detail progressively. Scores were assigned independently; no parent rationale, target score, or other review report was used.

This was source inspection plus constructed engineering walkthroughs. The walkthroughs below are counterexamples to incomplete procedures, not observed outputs from a separately executed agent. No firmware, hardware, simulator, kernel build, inventory check, or certification test was run. Narrow official-source retrieval was attempted for Linux resource lifetime and DT validation, but produced no usable page content; direct retrieval failed with an authentication/TLS error. Those technical judgments therefore rely on engineering reasoning, not a successful external verification. The intended official follow-up references are listed below. There was no broad new research. Only this report was written.

| Dimension | Score | Evidence and basis |
| --- | ---: | --- |
| Discovery / trigger precision | 20/20 | `SKILL.md:3` identifies actual hardware/firmware work and excludes ordinary desktop and standalone HDL tasks. The domain list is broad but matches the reference library. No demonstrated misrouting. |
| Practical task execution | 21/25 | `SKILL.md:14`, `:45`, `:48`, `:49`, and `:63` connect repository evidence, acceptance criteria, implementation, checks, and next actions. F2 leaves quantitative admission implicit; F3 leaves an important Linux acceptance step implicit. |
| Engineering correctness | 23/25 | Strong handling of MMIO, DMA, interrupts, analog limits, power boundaries, and update recovery. F1 leaves Linux asynchronous teardown below the specificity warranted by its failure risk. No confirmed erroneous instruction; the deduction concerns missing operational protection, not false technical claims. |
| Evidence honesty | 15/15 | `SKILL.md:58` and `:63`; `references/validation.md:24` through its completion-report instructions explicitly distinguish what each check proves. `references/sourcing.md:10` requires dated observations and rejects invented inventory evidence. |
| Progressive disclosure | 10/10 | `SKILL.md:27` requires only relevant references; its table routes every supplied reference. Domain references are short and focused. No need to impose either a single skill or multiple skills as an architectural rule. |
| Portability / maintenance | 4/5 | Version-matched vendor documentation, project-native builds, and relative reference links are good. F4 identifies an embedded procurement preference that limits reuse unless its scope is established. |
| **Total** | **93/100** | Strong baseline; repair a few operational gaps rather than expand every domain. |

**F1 — P2: make Linux asynchronous teardown an explicit invariant.**

Evidence: [platforms.md:29](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/platforms.md:29) says, “use kernel APIs and the kernel's locking, DMA mapping, power and device-resource lifetime rules.” This is correct, but it is the only Linux-specific lifecycle direction. [validation.md:32](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/validation.md:32) lists many failure cases without identifying driver unbind, failed probe after partial activation, or removal with pending work. The general instruction to include cleanup in `SKILL.md:48` does not spell out the fragile ordering.

Impact: a sensor driver can use managed allocations and compile successfully while leaving a queued worker or IRQ producer able to access powered-off hardware or released state. Resource release alone cannot establish that asynchronous users have stopped. Work cancellation also needs protection against racing enqueues. This is a concurrency/lifetime concern, not an objection to managed APIs. Check the pinned kernel's devres and workqueue contracts when implementing the fix; intended official references are S1 and S2, whose pages could not be retrieved during this review.

Small fix: add a short conditional paragraph for drivers with asynchronous activity: stop new submissions/requeue sources; quiesce hardware and synchronize relevant IRQ/work/timer/DMA paths using the pinned kernel/subsystem APIs; preserve access/power until those users finish; then release resources. Check partial-probe unwind as well as normal removal. Do not give one universal call order for all subsystems, and do not imply that `devm_*` alone establishes quiescence. Add an unbind/rebind or equivalent lifecycle test only when the driver supports that operation and the task authorizes target testing.

Classification: concrete missing correctness invariant for an advertised task. This is not evidence that the skill instructs unsafe teardown, nor proof that a capable agent would necessarily omit it.

**F2 — P2: close the loop from timing inputs to a shared-resource feasibility decision.**

Evidence: [realtime.md:9](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/realtime.md:9) correctly asks for worst-case execution, blocking, bus contention, and interrupt masking. [realtime.md:25](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/realtime.md:25) asks for maximum lock hold time. [peripherals.md:15](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/peripherals.md:15) correctly keeps a mutex across the whole asynchronous SPI transaction. None explicitly requires comparing the resulting end-to-end response bound to the deadline or choosing a permitted maximum transaction size when it fails.

Impact: an answer can name the right scheduler concepts, select a mutex with inheritance, and use DMA, yet fail to reject an unschedulable shared-bus design. Inheritance is not a substitute for bounding the transaction that already owns the bus. Analysis must match the actual scheduler, resource protocol, and kernel implementation.

Small fix: add two sentences for deadline-driven work: produce a compact table of release pattern, deadline, execution cost, shared-resource blocking, interference, and resulting response bound; compare the bound with the requirement. Include non-preemptible wire occupancy and device wait time only for the interval during which the resource is actually held. If the bound fails, change the ownership/transaction granularity, topology, or requirement before claiming feasibility. Select an analysis appropriate to the scheduler; a response-time-analysis textbook or mandatory formula is unnecessary.

Classification: practical decision-step gap, not a wrong scheduling statement. Existing instructions provide most inputs, so this merits a limited deduction rather than treating real-time support as absent.

**F3 — P2, limited scope: distinguish Linux DT compilation from binding validation and deployment evidence.**

Evidence: [platforms.md:31](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/platforms.md:31) says to use bindings, regulators, clocks, pinctrl, and resets consistently. [platforms.md:35](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/platforms.md:35) records generic target/build/image identity. There is no Linux instruction to run the relevant DT schema checks or verify that the selected boot path actually loads the rebuilt DTB/overlay. By contrast, Zephyr gets a concrete generated-devicetree inspection step at `platforms.md:17`.

Impact: a compilable DTS can still violate the applicable schema: syntax compilation and schema validation establish different properties. Binding-schema checks and DT-instance checks address different inputs; verify the precise check targets and filtering behavior in the pinned tree (intended official reference S3). Independently, a correct build does not diagnose a deployed board that is still booting another DTB; the skill's generic image-identity instruction leaves that Linux-specific evidence implicit.

Small fix: for DT changes, identify the applicable binding and run targeted `dtbs_check`; for new/modified bindings, also run targeted `dt_binding_check`, using the project's kernel and available tooling. Record existing versus introduced failures. When deployment diagnosis is in scope, inspect boot selection and the live hardware description to establish which DTB/overlay took effect. If tools or hardware are unavailable, report that limitation. Do not install tooling just to satisfy this review or turn this into a universal check for unrelated firmware work.

Classification: missing operational acceptance steps, distinct from F1's lifetime invariant. No claim that the current text equates compilation with schema validation.

**F4 — P3: scope the procurement default rather than carrying it as universal user intent.**

Evidence: [SKILL.md:46](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/SKILL.md:46) says, “For component selection, start with 嘉立创/立创商城 (LCSC).” [sourcing.md:3](C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/baseline/embedded-developer/references/sourcing.md:3) calls this “The user's preferred first search source”; `sourcing.md:8` makes the first catalog mandatory.

Impact: reuse for an organization with an approved distributor list or a different assembly/procurement region causes irrelevant catalog work before the intended supply chain is considered. The reference otherwise makes good distinctions between electrical fit, catalog availability, assembly eligibility, and actual ordering authorization.

Small fix: preserve LCSC-first behavior when it is an established user/project preference; otherwise use the stated region, approved suppliers, and assembly constraints, with LCSC as an available route. This review has no evidence about the original author's user's preferences, so it does not label the recorded preference fabricated. If this is deliberately a personal skill with that standing preference, F4 is a documented portability tradeoff and the maintenance score can reasonably be 5/5 instead.

**Realistic task A — a FreeRTOS sensor logger with a hard acquisition deadline.**

Request: “Add DMA logging to SPI flash while an external SPI ADC is sampled every 1 ms. The ADC transaction must finish within 500 microseconds of its release. The bus is 8 MHz, the logger currently sends one indivisible 512-byte payload under the shared-bus mutex, and the ADC path takes 100 microseconds. Can priorities and DMA make this meet the deadline?” These are supplied hypothetical task facts, not claims about an unspecified component.

The skill helps immediately: sensor timestamps/data validity, DMA buffer/cache ownership, transaction-wide locking, measured wire timing, and storage interference are all covered (`sensors-analog.md:14`, `mcu-memory.md:22`, `peripherals.md:15`, `connectivity-lifecycle.md:19`). It should preserve those protections.

But the logger payload alone occupies `512 × 8 / 8,000,000 = 512 microseconds`. A release just after that transaction starts cannot meet a 500-microsecond completion deadline even before adding the ADC work; with the supplied ADC cost it needs approximately 612 microseconds, excluding further overhead. Raising the ADC task priority and adding DMA do not shorten an already indivisible wire transaction. This calculation is the missing decision that F2 makes explicit.

A useful answer rejects that transaction granularity, checks the actual flash protocol for a legal split point, and budgets maximum logger occupancy below the remaining deadline margin. From the hypothetical costs, the raw budget is 400 microseconds, or 400 bytes at 8 MHz, before command/address/CS and scheduling margins. It must not present 400 bytes as a validated device limit or assume a page program holds the bus throughout internal programming. If legal segmentation cannot meet the budget, consider a separate peripheral/bus or changed requirement. This is a small operational addition with a clear pass/fail consequence.

**Realistic task B — Linux SPI sensor integration that fails on removal and ignores a DT change.**

Request: “Integrate this interrupt-driven sensor into our pinned Yocto/kernel tree. Data-ready queues work; regulators are runtime-managed. Acquisition works after boot, but unbinding sometimes faults, and a DTS interrupt change seems ignored.” Assume sources, boot configuration, logs, and a captured fault are provided; this review does not operate the board.

The skill correctly directs inspection of the board DTS, recipe/layer, kernel APIs, reset/power configuration, and fault evidence (`platforms.md:29`, `platforms.md:31`, `validation.md:7`). It should also examine the existing subsystem implementation before introducing a new interface.

F1 changes the answer from generic advice about managed lifetimes to a concrete diagnosis: reconstruct IRQ producer, queued/running worker, runtime-PM reference, power-disable, and state-release order. Check whether removal prevents requeue before waiting for work to finish, and whether probe failure after IRQ activation has equivalent cleanup. A managed state allocation is not proof that pending work has stopped. A proposed patch should include the matching recovery/unwind paths and a permitted lifecycle test plan, not merely a successful compile.

F3 changes the DT diagnosis: compare the source change with the actual bootloader-selected and live device description before treating an ignored change as a register/driver bug. Run the scoped DT schema checks available in the pinned tree and record their results separately from the image build. These steps can identify the wrong deployed DTB or a schema mismatch without adding a large Linux manual to the skill.

**Coverage that should be retained, rather than counted as missing.**

| Area | Concrete existing value | Assessment |
| --- | --- | --- |
| Hardware | `hardware.md:7` solves package/pin/DMA conflicts together; `:15` covers rail sequencing/backfeeding; `:26` provides staged bring-up. | Actionable, with no arbitrary resistance/current threshold. |
| Sensor / analog | `sensors-analog.md:23` distinguishes transfer-function conventions; `:25` covers sampling-capacitor/source settling; `:26` covers aliasing and amplifier limits; `:31` specifies calibration evidence. | Useful for difficult analog integration; no justified need for generic ADC tutorials. |
| Buses | `peripherals.md:9` bounds I2C pull-ups with assumptions; `:11` constrains bus clearing; `:15` handles SPI physical completion; `:21` distinguishes RS-485 DE completion. | Strong non-obvious invariants. F2 concerns cross-client feasibility, not missing bus coverage. |
| Power | `power.md:17` defines a common averaging boundary; `:23` avoids mixing rail currents; `:29` addresses sleep-entry races; `:37` specifies bandwidth/burden effects. | Strong engineering usefulness; no demonstrated energy-equation defect. |
| MCU / real-time | `mcu-memory.md:27` covers both sides of cached RX DMA; `realtime.md:16` covers priority encoding; `:35` addresses stale watchdog health bits. | Specific and useful. Do not replace with generic “keep ISRs short” advice. |
| Lifecycle | `connectivity-lifecycle.md:15`, `:19`, `:21`, `:27`, and `:28` cover storage endurance/capacity, timestamps, interrupted updates, first-boot confirmation, rollback, and schema compatibility. | These topics are present. More detail is justified only by an actual selected platform/task. |

**Authoring and packaging judgment.** The existing reference structure has a purpose: hardware feasibility, analog measurement, transactions, concurrency, power, and lifecycle each change different engineering decisions. Some ownership/power reminders recur at their points of use; this is not by itself harmful duplication. Absence of scripts, canned register examples, exhaustive platform lists, or a prescribed number of intake questions is not a defect. A separate Linux skill could be justified if its distinct workflow grows, but splitting is optional; a short linked Linux procedure could also address F1/F3. A bundle is acceptable when discovery and responsibilities remain clear. No deduction assumes one required entry point or rewards more files for their own sake.

**Official follow-up references; retrieval unsuccessful.** These URLs identify the intended authorities for checking the Linux-specific implementation details. Their contents and current section labels were not successfully verified in this review. They are not evidence of target behavior or a validation of the links bundled with the skill. Use the project's pinned versions when implementing the proposed fixes.

- **[S1] Linux devres documentation:** verify managed-release and synchronization responsibilities. `https://docs.kernel.org/driver-api/driver-model/devres.html`
- **[S2] Linux workqueue documentation:** verify cancellation, racing-enqueue, and delayed-work API contracts. `https://docs.kernel.org/core-api/workqueue.html`
- **[S3] Linux devicetree schema documentation:** verify the available binding/instance validation targets and targeted-check syntax. `https://docs.kernel.org/devicetree/bindings/writing-schema.html`
