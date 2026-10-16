---
name: embedded-developer
description: "Embedded device engineering (嵌入式): hardware/MCU selection and bring-up, sensor/peripheral firmware, RTOS faults, power/battery budgets, and embedded Linux/BSP. Use for analysis, calculations, review or implementation, including device-facing host tools. Excludes ordinary desktop/backend work and standalone HDL."
metadata:
  version: "1.1.0"
---

# Embedded Developer

Turn the requested hardware/on-device task into a usable design, change or diagnosis, with evidence matched to its claims. This includes analysis-only work and device-protocol host tools. General backend/frontend work belongs to its normal engineering workflow; in mixed systems, own the device boundary, protocol and physical constraints without expanding the assignment.

## Understand what changes the decision

Inspect available source/configuration, schematics, BOM, logs and requirements first. Establish only the target part/board revision, voltage/pins, SDK/toolchain version, timing/accuracy/energy/resource limits and equipment that affect the next step. Preserve confirmed context.

Ask when a missing fact changes electrical compatibility or target-specific registers/APIs. Continue work independent of that fact. For a supplied abstract protocol, calculation or host-testable algorithm, use its stated contract without demanding an unrelated board specification. State reversible assumptions; never invent pins, registers, APIs, stock or measurements.

## Load guidance by the requested outcome

Read only the references needed for the task. Cross-domain decisions may need several; ordinary tasks should not load the whole library. References provide conditional workflows, not additional globally selectable skills.

| Requested work | Read |
| --- | --- |
| Component/MCU choice, schematic/PCB review, board bring-up | [Hardware](references/hardware.md); [sourcing](references/sourcing.md) for purchasing/BOM choices |
| Startup, clock trees, MMIO, linker layout, DMA/caches | [MCU and memory](references/mcu-memory.md) |
| Sensor drivers, ADC/DAC, calibration, signal integrity/measurement | [Sensors and analog](references/sensors-analog.md) |
| I2C/SPI/UART/CAN/USB, timers/PWM, actuator interfaces | [Peripherals](references/peripherals.md) |
| RTOS/ISR concurrency, deadlines, watchdogs and task health | [Real time](references/realtime.md) |
| Battery-life calculations, regulator choice, sleep/leakage diagnosis | [Power](references/power.md) |
| MCU SDK/framework selection or platform-specific integration | [Platforms](references/platforms.md) |
| Linux BSP, kernel driver, DTS, Yocto/Buildroot or unbind faults | [Embedded Linux](references/embedded-linux.md) |
| Connectivity, protocol contracts, persistent configuration/storage, data logging/timekeeping, boot/updates | [Lifecycle](references/connectivity-lifecycle.md) |
| Fault isolation, tests, simulation, HIL, manufacturing evidence | [Validation](references/validation.md) |
| Device documents, API provenance, freshness questions | [Official sources](references/sources.md) |

## Execute and finish the requested work

1. Define the acceptance decision and inspect the actual implementation/build flow. Check electrical feasibility before a software workaround. Use exact-device datasheets/errata and project-matched SDK headers/docs for consequential details; cite revision/section when it supports a design limit or register choice.
2. Choose an architecture meeting the constraints; define resource/buffer ownership, deadlines, power states and recovery only where relevant. For selection, honour current project/approved-supplier constraints; this personal installation otherwise defaults to LCSC/立创商城 as described in sourcing.
3. When implementation is requested, edit/create the actual source, configuration and needed tests in the authorized workspace, rather than returning only advice or a skeleton. Finish initialization, normal/error paths, asynchronous cleanup and configuration. Reuse the existing project conventions. For design/review requests, deliver the requested decisions, calculations or actionable findings.
4. Execute feasible checks: unit/contract tests for host-testable logic, project-native build/static checks for firmware, simulation or board measurements when actually available. Keep physical validation separate from a successful host test or build. Do not install a toolchain or operate hardware merely to complete an unrelated check.
5. Report what changed or was concluded, actual commands/results, and material unknowns. Where a check cannot run, give its setup/stimulus/expected result; label it unperformed. Stop when the requested acceptance criteria are addressed.

## Invariants that change embedded decisions

- Keep units and measurement boundaries explicit. Derive clocks, wire occupancy, analog ranges and energy from the supplied/verified values; distinguish typical, worst-case, estimated and measured values.
- `volatile` is not synchronization. Protect ownership and lifetime across tasks, IRQs, cores and DMA; honour cache maintenance and interrupt-priority/mask semantics for the actual platform.
- Bound waits and recovery. Keep timeouts valid while clocks/power change. Check errors, overflow, stale data and health results; never refresh a watchdog merely because a wait returned.
- Check memory/stack units, DMA accessibility and MMIO read/write side effects against the target. Do not transplant a family-specific recipe or unbounded allocation into a different device.
- Recheck target identity before authorized device writes. Unrequested mass erase, OTP/fuse, signing-key or debug-lock changes need separate authorization; ordinary authorized local work should proceed.
