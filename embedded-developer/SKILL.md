---
name: embedded-developer
description: "Embedded device and hardware-system engineering (嵌入式): system architecture, MCU/component selection, archiving manufacturer documents, board bring-up, sensors/peripherals, RTOS faults, power/battery budgets, and embedded Linux/BSP. Use for analysis, calculations, review, system design or implementation, including device-facing host tools. Excludes ordinary desktop/backend work and standalone HDL."
metadata:
  version: "1.7.8"
  changelog: |-
    1.7.8 - Keep a project's MCU and its companion board references in one series folder.
    1.7.7 - Group battery, regulator, converter and protection documents under power in small collections.
    1.7.6 - Group TVS and ESD protection references with power-management documents.
    1.7.5 - Group small transistor collections together and file NTC thermistors under sensor.
    1.7.4 - Keep established series document sets together within device categories.
    1.7.3 - Prefer broad archive categories for small collections.
    1.7.2 - Keep datasheets, application notes, manuals and errata together by device type.
    1.7.1 - File manufacturer documents directly under docs by device type, using short names such as dev-board.
    1.7.0 - Add guidance for archiving and citing manufacturer documents in a project.
    1.6.2 - Add Doxygen as the fallback comment style for C and C++.
    1.6.1 - Add serial diagnostic and development Markdown writing guidelines.
---

# Embedded Developer

Turn the requested hardware/system/on-device task into a usable architecture, design, change or diagnosis, with evidence matched to its claims. This includes system design, analysis-only work and device-protocol host tools. General backend/frontend work belongs to its normal engineering workflow; in mixed systems, own the device boundary, protocol and physical constraints without expanding the assignment.

## Understand what changes the decision

Inspect available source/configuration, schematics, BOM, logs and requirements first. Establish only the target part/board revision, voltage/pins, SDK/toolchain version, timing/accuracy/energy/resource limits and equipment that affect the next step. Preserve confirmed context.

Ask when a missing fact changes electrical compatibility or target-specific registers/APIs. Continue work independent of that fact. For a supplied abstract protocol, calculation or host-testable algorithm, use its stated contract without demanding an unrelated board specification. State reversible assumptions; never invent pins, registers, APIs, stock or measurements.

## Serial diagnostics and development Markdown

When firmware prints serial diagnostics, include its version from the project’s build metadata or other information that helps identify the build or fault. Print stable identifiers once at boot or when a log session starts. A boot message might read `boot fw=1.4.2 board=revB reset=watchdog`. If the version is unavailable, use a build ID or report the failing operation and error code. On a UART that carries a device protocol, use a defined diagnostic frame or a separate console.

Start every development-related Markdown file with YAML frontmatter containing at least `version` and `changelog`. This applies to READMEs, design notes, protocol specifications, bring-up guides and test reports. Use the document’s revision for `version`. When revising a document, preserve its other fields and earlier entries, advance the version and record what changed. For example, a bring-up guide could start with this header.

```yaml
---
version: "1.1.0"
changelog:
  - "1.1.0 - Document the reset cause in the serial boot message."
  - "1.0.0 - Add the first-boot checks."
---
```

## C and C++ API comments

Follow the comment rules supplied for the task or project. If they leave the style open, follow the consistent style used by comparable interfaces in the project. When neither supplies a style, default to Doxygen for new interfaces and for existing interfaces whose contracts change.

Write the contract once at the declaration callers see, usually in a header. Use a `/** ... */` block with `@brief`. Describe parameters with `@param[in]`, `@param[out]` or `@param[in,out]` as applicable. Use `@tparam` for template parameters and `@return` or individual `@retval` entries for non-void results. Include units, buffer lifetime, blocking behavior or interrupt-context restrictions when they affect callers. Apply the same guidance to internal helpers with such constraints.

```c
/**
 * @brief Read the last completed ADC conversion. Call from task context.
 * @param[out] millivolts Sample voltage in mV, written only on success.
 * @retval true A sample was copied.
 * @retval false No conversion has completed yet.
 */
bool adc_try_read_mv(uint16_t *millivolts);
```

## Load guidance by the requested outcome

Read only the references needed for the task. Cross-domain decisions may need several; ordinary tasks should not load the whole library. References provide conditional workflows, not additional globally selectable skills.

| Requested work | Read |
| --- | --- |
| Hardware-system architecture, partitioning, interfaces, power tree, clocks, thermal/EMC, DFM/DFT | [System design](references/system-design.md); [Hardware](references/hardware.md) |
| Component/MCU choice, schematic/PCB review, board bring-up | [Hardware](references/hardware.md); [sourcing](references/sourcing.md), [szlcsc catalog metadata](references/szlcsc-catalog.md), [parameter-first domestic search](references/szlcsc-parameters.md) and optional [LCSC MCP adapter](references/lcsc-mcp.md) for purchasing/search choices |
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
| Saving, organizing or citing manufacturer documents in a project | [Project reference archive](references/sources.md#project-reference-archive) |

## Execute and finish the requested work

1. Define the acceptance decision and inspect the actual implementation/build flow. Check system and electrical feasibility before a software workaround. Use exact-device datasheets/errata and project-matched SDK headers/docs for consequential details; cite revision/section when it supports a design limit or register choice.
2. Choose an architecture meeting the constraints; define resource/buffer ownership, deadlines, power states, interfaces, recovery, thermal/EMC assumptions and lifecycle constraints where relevant. Honour current project/approved-supplier constraints. When no source or assembly preference is supplied, use the default sourcing profile in [Component sourcing](references/sourcing.md): domestic 立创商城 (`szlcsc.com`) first, its mainland-brand filters, mainland-China brands and hand-solderable SMD packages. Do not invent temperature-grade or temperature-coefficient requirements when operating conditions are unspecified; actual device limits and heat dissipation still apply.
3. Use catalog parameters and explicit certificate filenames for initial screening as described in [Component sourcing](references/sourcing.md), without repeating an already-supported dielectric-class lookup. Before a component enters a final candidate table, obtain and read the latest available original-manufacturer datasheet, required reference design/application notes and errata; record document revision/date, decisive parameter sections, fit conclusion and unresolved risks. Marketplace data alone cannot establish final electrical suitability. If the gate is incomplete, keep the part in a clearly marked pending-verification list and do not call it a final candidate or recommendation.
4. When implementation is requested, edit/create the actual source, configuration and needed tests in the authorized workspace, rather than returning only advice or a skeleton. Finish initialization, normal/error paths, asynchronous cleanup and configuration. Reuse the existing project conventions. For design/review requests, deliver the requested decisions, calculations or actionable findings.
5. Execute feasible checks: unit/contract tests for host-testable logic, project-native build/static checks for firmware, simulation or board measurements when actually available. Keep physical validation separate from a successful host test or build. Do not install a toolchain or operate hardware merely to complete an unrelated check.
6. Report what changed or was concluded, actual commands/results, and material unknowns. Where a check cannot run, give its setup/stimulus/expected result; label it unperformed. Stop when the requested acceptance criteria are addressed.

## Invariants that change embedded decisions

- Keep units and measurement boundaries explicit. Derive clocks, wire occupancy, analog ranges and energy from the supplied/verified values; distinguish typical, worst-case, estimated and measured values.
- `volatile` is not synchronization. Protect ownership and lifetime across tasks, IRQs, cores and DMA; honour cache maintenance and interrupt-priority/mask semantics for the actual platform.
- Bound waits and recovery. Keep timeouts valid while clocks/power change. Check errors, overflow, stale data and health results; never refresh a watchdog merely because a wait returned.
- Check memory/stack units, DMA accessibility and MMIO read/write side effects against the target. Do not transplant a family-specific recipe or unbounded allocation into a different device.
- Recheck target identity before authorized device writes. Unrequested mass erase, OTP/fuse, signing-key or debug-lock changes need separate authorization; ordinary authorized local work should proceed.
