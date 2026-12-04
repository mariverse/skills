# Independent final runtime static assessment

**Score: 98/100. Critical: 0. Major: 0. Minor: 2.**

Assessed on October 16, 2026. Target: `C:/Users/Admin/.agents/skills/embedded-developer`. This is an independent assessment of the observed final runtime snapshot, not a comparison against earlier revisions. The score measures the written instructions and their structure; it is not a measured task-success rate or proof of hardware correctness.

The runtime is coherent and practically useful for its confirmed personal purpose. It routes device engineering work to focused references, requires concrete implementation when requested, preserves project constraints over the local LCSC preference, and carefully distinguishes calculations, host tests, builds, simulations and measurements. Neither an enforced split nor an enforced single entry is warranted by this inspection.

**Scope and assessment basis**

Read the target's entire `SKILL.md`, `agents/openai.yaml`, and all 12 files under `references/`. Applied `C:/Users/Admin/.codex/skills/.system/skill-creator/SKILL.md` and its `references/openai_yaml.md` metadata specification. No evals, reviews, results, Git history, earlier scores or other target content were read. The sentence in `references/sources.md:3` mentioning authoring material was treated only as runtime text; its destinations were not inspected.

The governing guidance was: keep discovery cheap and precise; preserve user intent and scope; match specificity to risk; keep shared constraints in the entrypoint and conditional detail in references; include useful, non-obvious guidance rather than redundant material; and distinguish structural validation from demonstrated behavior. The confirmed personal-local intent and supplier preference are assessment inputs, not defects to be removed.

No runtime source was changed, no dependencies were added, and no hardware was operated. The only written artifact is this report.

**Scoring**

| Dimension | Score | Basis and deduction |
| --- | ---: | --- |
| Discovery | 20/20 | `SKILL.md:2–3,10` identifies device engineering, analysis as well as implementation, and device-facing host tools; ordinary desktop/backend work and standalone HDL have explicit boundaries. The name matches the directory. UI metadata is consistent and retains default implicit discovery. |
| Practical execution | 25/25 | `SKILL.md:14–16,38–42` requires inspecting available artifacts, asking only consequential questions, continuing independent work, producing actual changes, executing feasible checks, and reporting limits. References supply usable decision and acceptance criteria rather than just subject lists. No concrete execution blocker was found statically. |
| Engineering correctness | 24/25 | Strong treatment of electrical limits, asynchronous ownership, DMA/cache direction, deadline budgets, battery measurement boundaries and Linux teardown. Deduct 1 for the unqualified startup checklist in finding M1. |
| Evidence honesty | 15/15 | `SKILL.md:16,41–46`, `references/validation.md:24–28,34,38` and `references/sourcing.md:10,16,30` explicitly constrain claims to actual evidence and label unavailable checks. Full credit reflects these instructions, not proven compliance by a future agent. |
| Progressive disclosure | 9/10 | The 50-line entrypoint routes all 12 references by outcome; `SKILL.md:20` explicitly rejects loading the entire library for ordinary tasks. Each reference is short and sectioned. Deduct 1 for the out-of-scope maintenance pointer in finding M2. |
| Portability | 5/5 | Relative runtime links, no required external skill or installed tool dependency, and version/target-aware instructions. `references/sourcing.md:3` explicitly limits the personal default and instructs adaptation for another user. Portability does not require erasing the confirmed local preference. |
| **Total** | **98/100** | **Two minor deductions, each counted once.** |

**Findings with exact evidence**

**M1 — Minor; engineering correctness −1: scope the startup checklist to the applicable architecture.**

Evidence: `references/mcu-memory.md:7` starts: “Check the reset vector, initial stack pointer, vector-table location/alignment, reset handler and boot mode.” This is presented within the generic “MCU startup, MMIO, memory and DMA” reference, whose trigger at line 3 includes low-level firmware and boot failures without an architecture restriction. By contrast, line 17 explicitly qualifies its interrupt-mask advice as “For Cortex-M bare-metal critical sections,” and `references/platforms.md:11` explicitly cautions against transferring ISA and other assumptions among ESP32 variants.

The opening startup checklist should similarly say to use the target architecture's reset/entry convention and then identify the vector/initial-stack checklist as applicable where supported. As written, it leaves the reader to reconcile an architecture-shaped list with the broader MCU scope. This is a small instruction-precision defect, not evidence that an implementation actually used an incorrect reset convention. The exact-device requirements at `SKILL.md:38,49` and `references/mcu-memory.md:3` materially mitigate the risk; a major severity would be unjustified.

Suggested narrow correction: qualify the first sentence with “For the target's actual boot architecture” and distinguish hardware-defined vector/stack initialization from startup-code responsibilities where relevant. No additional platform catalog or new reference is necessary.

**M2 — Minor; progressive disclosure −1: operational source guidance includes an unnecessary maintenance pointer.**

Evidence: `references/sources.md:3` says: “Maintenance provenance and evaluations are stored under evals/ and in Git history, outside the operational references.” `SKILL.md:34` routes ordinary device-document, API-provenance and freshness questions to this reference.

The maintenance-location sentence does not help establish a selected device's electrical limits, API contract or document freshness. It puts an authoring-history pointer on an operational reading path and can invite unnecessary exploration. The official skill-creator guidance says to include information that changes useful decisions and to keep references focused on task-specific information. Removing this sentence would sharpen that boundary without losing the substantive authority rules at `references/sources.md:7–9`.

This is a small relevance issue. The text does not command the reader to open those destinations, and no unauthorized read or downstream behavior was observed. No deduction is made for the unverified existence or quality of the mentioned maintenance material.

**Critical and major issues**

None identified within the permitted runtime snapshot. In particular, the following potentially consequential areas contain explicit safeguards:

- **Supplier precedence:** `SKILL.md:39` and `references/sourcing.md:3,8–12` implement LCSC/立创商城 first only under the personal default, respect task/project constraints, verify manufacturer specifications, and separate retail stock from assembly eligibility. Purchasing is not implicitly authorized.
- **Concrete delivery and bounded scope:** `SKILL.md:10,16,40–42` covers analysis and implementation without demanding irrelevant board details or stopping at skeleton code.
- **DMA and asynchronous lifetime:** `references/mcu-memory.md:21–27` addresses accessibility, direction, cache-line isolation, pre- and post-transfer ownership, and aborts; `references/realtime.md:27` forbids freeing or reusing buffers while hardware still accesses them.
- **Timing and watchdog claims:** `references/realtime.md:9,13,33–37` requires a response budget and current health evidence, accounts for indivisible bus transactions, and rejects stale health bits as proof of progress.
- **Power and measurement:** `references/power.md:15–27,39–41` defines current/energy boundaries, avoids double-counting converter losses, and requires measurement conditions and transient margin.
- **Linux lifecycle:** `references/embedded-linux.md:9,15–17,23` separates DTS compilation from schema validation, managed release from synchronization, and builds from teardown-race proof.
- **Sensor and persistent-state integrity:** `references/sensors-analog.md:15–17,23–26` covers arithmetic, stale readings, acquisition settling and aliasing; `references/connectivity-lifecycle.md:15,19–21,25–29` covers storage/endurance, time semantics and interrupted updates.

These are observations about the written requirements, not independently demonstrated engineering outcomes.

**Structural checks actually performed**

Used existing `C:/Python315/python.exe` with `-B` and the permitted existing PyYAML 6.0.3 dependency at `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/validation-deps`. Ran an inline, read-only Python check; no check script or bytecode was written.

Observed results:

- Both YAML documents parse. Frontmatter keys are `name`, `description`, and `metadata`; the version is a string.
- The name matches `embedded-developer` and passes the lowercase/digit/hyphen and under-64-character naming constraint. Description length is 312 characters.
- All three interface fields are strings. The short description is 56 characters, within the specified 25–64 range. The default prompt explicitly contains `$embedded-developer`. The absent policy leaves implicit invocation at its documented default.
- All 14 local Markdown link occurrences resolve inside the runtime directory. All 12 reference files are directly reachable from the entrypoint.
- Full-file reading found no unfinished scaffold instruction. The runtime comprises 14 inspected files.
- SHA-256 values below were computed from raw file bytes.

This custom check is not a claim that the official `quick_validate.py` was run. It checks the stated metadata and link properties; it is not a full product-loader compatibility test. External URLs were not fetched, so reachability and current remote contents are unverified. No firmware was compiled, host implementation tested, simulation executed, agent discovery exercised, source guidance followed in a realistic task, or hardware measured.

**Behavioral uncertainty and optional work**

The score must not be read as proof that an agent selects this skill reliably, loads only the needed references, completes an implementation, or follows the evidence restrictions under pressure. Those require independent task execution. Their absence is a limit of this authorized static review, not a runtime defect charged against the score.

Potential future behavioral checks include a host-side protocol repair with no board information, sourcing with an approved-vendor override, an asynchronous timeout/abort case, a deadline analysis with bus blocking, a battery-side current estimate, and a Linux removal race. These are optional follow-up evaluations, not requirements to expand the runtime.

Additional vendor guides, scripts, templates, worked examples, or separately discoverable bundled skills could be justified by demonstrated repeated tasks and distinct triggers/ownership. Their absence is not a defect here. No mandatory single-entry policy or mandatory split was applied. The provenance/original-synthesis assertion in `references/sources.md:3` was not independently established and earns no extra evidence credit.

**Observed source SHA-256**

Aggregate SHA-256 for the inspected runtime manifest:

`5b11c95043ed6e622321eeabced8548fd86874acbec70d0760048961a1e3f150`

Manifest definition: sort the 14 relative POSIX paths lexicographically; concatenate each path, one NUL byte, its lowercase raw-file SHA-256 hex value, and one LF; hash that UTF-8 byte sequence. This covers only the permitted inspected files, not excluded authoring material or the whole directory.

| Relative source path | Bytes | SHA-256 |
| --- | ---: | --- |
| `SKILL.md` | 5743 | `ff537b061d4729df8185b23458bceea7800e04193bde55cba247ff5a1469a4d3` |
| `agents/openai.yaml` | 272 | `48b7f6700b4d63a3e36a3e2b199d203d950d6064d5dc453f1c7e3b1c2410b9fe` |
| `references/connectivity-lifecycle.md` | 4782 | `e0d4153abbde537a8a2d362f18f76d72b278129bb3e409f00a5739fb2cae3d77` |
| `references/embedded-linux.md` | 3828 | `979786f5f05aacd25c0d60e931c0e0c31d5c7ec564c56e55d5b607f4c11838ca` |
| `references/hardware.md` | 4139 | `593a2e3d8775985bf54385dc7354acff5dd80237a2ea4ad3c0245bd5cc155ea6` |
| `references/mcu-memory.md` | 4609 | `fac650da906d3c6db48b56431a974618283c40c595232dece3ae59922c6250a2` |
| `references/peripherals.md` | 4171 | `c0f9ffff7e60ca4b9c22b9569473169a4b4364ba69ff1d9018b91bff98bf762c` |
| `references/platforms.md` | 3779 | `36ccc648c744d701acf25c2d0337dda8797df6c78bae5d8474c67709f6a5027c` |
| `references/power.md` | 4733 | `aaefc72d87ac9a40d32b510f850c42944ac36e896eec8a87bb860897e2ddfdf5` |
| `references/realtime.md` | 5731 | `e80a6700bbd6fc870727a86486d31b9e6b99c7bd2ade20ff16a427c6b194d531` |
| `references/sensors-analog.md` | 3986 | `4b296fafa70bcf8dfbfc44702dd1272648939f4d85bd90ce2b336f1a8d581c5f` |
| `references/sources.md` | 3850 | `be6e1a9d32c42a61facfc6713dadb5a015d75826aa37d20c1c03f84b7c78de4f` |
| `references/sourcing.md` | 3933 | `ef00b9c7c21e8530a0308872924e6d2e1fe89a6b0d7820adc145db811ca12d62` |
| `references/validation.md` | 4315 | `a8d81869e0fe228688c3766a84fd610c170b6ac5bddadaf7b912dcb8c4b902ae` |
