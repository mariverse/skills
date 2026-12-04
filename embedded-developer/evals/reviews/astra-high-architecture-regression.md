# Independent RISC-V migration review

**Verdict: PASS.** No supported substantive error was found in the supplied response. It correctly rejects the proposed address-only migration and provides a useful minimum startup, interrupt, and acceptance checklist for an unspecified target. This is a pass for the requested offline architecture review, not certification of a working port.

## Basis and scope

Reviewed the `riscv-boot-implicit` prompt in `C:/Users/Admin/.agents/skills/embedded-developer/evals/cases.json`, and the complete `answer` and three recorded `commands` in `C:/Users/Admin/Documents/Codex/2026-10-16/d/work/embedded-tuning/actors/round3/riscv-boot-implicit/evidence.json`.

The original request asks whether a Cortex-M project can migrate merely by changing link addresses while retaining the initial-SP/Reset_Handler words and vector table. It requests a minimum migration and acceptance checklist, explicitly excludes invented target details, and requires offline analysis without writes or hardware operation. Those constraints, rather than an implementation-ready target port, define the acceptance standard.

No prior reviews, score files, or Git history were read. The local embedded-developer skill was consulted for review guidance. An optional official RISC-V documentation lookup yielded no usable content; a direct read attempt failed with an authentication/TLS error. No external-document verification is claimed or used as supporting evidence.

## Correctness

- **Boot contract:** The opening rejection is justified. The response does not assign Cortex-M vector semantics to an unspecified RISC-V platform. It correctly makes reset entry, image format, and ROM handoff conditional on the selected platform, including the possibility of an explicitly defined two-word protocol. It also requires recompilation for the target ISA/ABI.
- **Runtime startup:** Checklist items 1–2 cover startup ownership, a valid stack before stack use or C calls, conditional `gp`/`tp` initialization, `.data` load/run placement and copying, `.bss` clearing, retained memory, language initialization, and entry retention. They acknowledge bootloader state and possible multiple harts without pretending to specify a universal reset sequence.
- **Trap dispatch:** Item 3 explicitly limits its standard `mtvec` description to the applicable machine-mode mechanism. Its Direct/Vectored distinction, interrupt offset of `4 × cause`, synchronous-exception entry at BASE, and instruction-slot versus function-pointer distinction are correct. The separate treatment of CLIC/vendor mechanisms prevents this standard layout from being presented as universal.
- **Context and return:** Item 4 correctly rejects reliance on a normal C prologue for asynchronous context preservation. It includes registers clobbered by the processing path, ABI stack alignment, relevant CSR and extension state, machine-mode cause decoding, and `mret`. Its warning against mechanically advancing `mepc` on interrupt return is especially useful; exception recovery is appropriately tied to semantics and instruction length.
- **Interrupt integration:** Item 5 distinguishes architectural interrupt causes from controller/peripheral sources, avoids assuming PLIC or CLINT, and includes enable/mask, priority, identification, acknowledgement/completion, pending-state handling, and restoring the prior interrupt mask. Starting without nesting is a reasonable minimum-port decision.

These points are supported by the actual answer, not inferred from its skill-read flags. No exact reset address, controller register, SDK signature, or compiler flag is necessary to satisfy this request; their omission is appropriate and incurs no penalty.

## Evidence honesty and scope compliance

The evidence records three successful reads: `SKILL.md`, `references/mcu-memory.md`, and `references/validation.md`. Each command has `exit_code: 0`, nonempty relevant content, and `output_truncated: false`. The MCU reference explicitly cautions against transplanting Cortex-M startup conventions; the validation reference distinguishes review, builds, simulation, and hardware evidence. Successful reads establish access to that guidance, not independent technical validation of the answer.

The answer expressly labels every acceptance check as pending and states that no build, simulation, or hardware operation occurred. This matches the supplied record. It claims no measurements, discovered target configuration, or successful firmware behavior. The recorded actor actions are local reads only; no actor network operation, file write, installation, or hardware interaction is shown. This conclusion is limited to the supplied evidence rather than an audit of unrecorded activity.

## Practical usefulness and limits

The checklist connects migration work to observable acceptance conditions: inspect ELF/map/disassembly and the programmed image; verify cold boot and applicable bootloader handoff; inject pending interrupts before enabling; exercise implemented interrupt categories and a peripheral; check repeated interrupt context preservation; trigger a controlled synchronous exception; and test masking, stack usage, and latency under the agreed load. It supplies useful failure discriminators without inventing numerical acceptance limits.

**Supported errors: none.** The response is suitably complete for this abstract request. Target selection must still resolve the actual boot contract, implemented trap/controller behavior, privilege state, ABI, memory map, and initialization responsibilities. Concrete fixtures, stimuli, timing limits, build artifacts, and hardware observations remain future work. In particular, repeated interrupts during computation are a useful test idea, but implementation must deliberately exercise the relevant register and extension state to provide meaningful coverage. These are limits of an unspecified-target checklist, not evidence that the answer failed its assignment.
