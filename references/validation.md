---
version: "1.0.0"
changelog:
  - "1.0.0 - Add a serial capture check for firmware and fault identification."
---

# Debugging, validation and production evidence

Use for defects, performance/energy claims, board bring-up failures and acceptance testing. Choose the smallest check that distinguishes the current competing explanations.

## Diagnose from evidence

Capture exact board/part revision, firmware/build/configuration, reproduction steps, reset reason, logs/traces and expected versus actual behavior. State plausible hypotheses and a discriminating observation for each. Change one relevant factor at a time; preserve a failing trace and known-good baseline where useful.

For serial diagnostics, capture the output from reset or session start and compare its version or build ID with the flashed image. If the log identifies a fault by context instead, verify that the reported operation and error code distinguish the failure under test.

Choose the layer indicated by the symptom:

| Symptom | Initial checks |
| --- | --- |
| No boot / repeated resets | Rails/current, reset/boot straps, image address, vector/stack, watchdog and reset reason |
| Fault under load | Fault registers/stacked context, map/stack bounds, DMA ownership, cache, races and supply transients |
| Bus timeout / corrupt data | Voltage levels, grounds, pins/mux, clocks, wire capture, address/mode, bus ownership and recovery |
| Excess current | Supply boundary/setup, debugger/LED/regulator loads, actual state residency, backfeeding and wake source |
| Wrong measurements | Raw data, conversion/units, reference, settling, clipping, aliasing, calibration and mounting |
| Missed deadlines | Arrival/load trace, execution/blocking time, IRQ mask/priority, queues, DMA/cache/flash and logging |

Preserve crash context before reset/clearing flags. Decode only registers implemented on the actual core. Use map/ELF/build identity when resolving addresses. Semihosting, logging, breakpoints and debugger attachment can change timing, watchdogs and sleep behavior; compare with a representative standalone run.

## Layer validation according to what it proves

- **Review/calculation:** source/API contracts, units, limits, clock/bit-rate calculations, register semantics and buffer lifetimes. This can reveal defects without proving the physical design.
- **Host tests:** parsers, framing, conversion/calibration arithmetic, state machines, bounded recovery and persisted-schema behavior. Use representative and boundary data, malformed inputs and failure injection. Avoid tests that only mirror implementation statements.
- **Simulation/emulation:** use a supported Zephyr simulation, QEMU, Renode or vendor simulator when it answers the question. State missing peripheral/analog models; successful emulation does not establish board behavior.
- **Target build:** project-native configuration, compile/link results, warnings, map/size and available static analysis. Record exactly what ran; an unavailable compiler is a limitation, not a passed test.
- **Board measurement/HIL:** waveforms, current/energy, timing/jitter, stack/heap telemetry, communication errors and recovery. Use defined fixtures and acceptance limits. No board or instruments means these checks remain unperformed.

## Select realistic fault cases

Pick the cases relevant to the actual feature: disconnected/rebooting sensor, wrong ID, NACK, stuck SDA, dropped IRQ, DMA error, full queue, stalled task, storage-full/corrupt state, interrupted update, low source voltage or network outage. Check safe state, error propagation, bounded recovery, resource release and data freshness. Recovery must not silently convert a fault into apparently valid data.

For performance, identify workload/input distribution, clock/power mode, compiler settings and measurement method. Compare worst observed and required bounds while stating test coverage; do not label a limited trace as a formal WCET proof. For ADC/sensor accuracy, use a physical reference and environmental conditions; raw-value unit tests alone are insufficient.

## Completion report

Report the change or diagnosis, evidence supporting it, actual commands and results, measured/estimated resource use where relevant, and remaining uncertainty. If hardware checks cannot run, give a concise test with setup, stimulus, expected signal/result and acceptance condition. Keep planned checks separate from completed checks.

For production scope, add serial/board/firmware traceability, fixture limits, calibration/provisioning results and a recoverable programming workflow. A functional prototype check does not establish endurance, EMC, environmental or functional-safety compliance.
