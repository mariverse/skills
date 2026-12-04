---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Hardware system design and architecture

Use for product-level hardware architecture, board partitioning, MCU/SoC boundary decisions, power trees, interface allocation, environmental constraints, and design reviews before detailed implementation. A system design is complete only when its interfaces and budgets can be checked against component evidence.

## Establish the system contract

Write the operating modes and supplied external conditions first: input sources and ranges, loads, mechanical envelope, stated environment, safety/EMC expectations, service life, manufacturing volume, cost and field-update/recovery needs. Do not add a temperature-grade range or drift coefficient when operating conditions are unspecified; keep those requirements unspecified under the default sourcing profile. Device ratings, heat dissipation and physically necessary limits still constrain the design. Identify measurable acceptance limits for boot time, latency/jitter, throughput, sensor accuracy, energy, thermal rise, availability and fault behavior where relevant. Mark estimates, requirements and measurements separately.

Partition responsibilities among power entry, protection, compute, sensors/analog, communications, storage, actuation, debug/programming and host/cloud interfaces. For each boundary define voltage/logic levels, timing, ownership, reset behavior, error signaling, data units, update/lifecycle responsibility and test access. Resolve whether a requirement belongs in hardware, firmware, a separate companion MCU, an embedded Linux SoC or an external service before choosing parts.

## Produce the architecture budgets

Maintain linked budgets with units, conditions and margin:

- Power tree: source range, rail tolerances, peak/average current, startup/inrush, sequencing, brownout, reverse current, regulator thermal loss and sleep leakage.
- Compute and memory: CPU/DSP/NPU workload, worst-case latency, flash/RAM, stacks, DMA buffers, logs, calibration, bootloader and update slots.
- Timing and interfaces: clock sources/tolerance, bus occupancy, interrupt latency, protocol overhead, queue depth, cable/trace loading and synchronization.
- Analog/sensor: range, reference, noise, settling, aliasing, error/drift/calibration and mechanical placement.
- Thermal, EMC and physical: dissipation paths, hot spots, enclosure, airflow, return paths, switching loops, antenna/RF keep-outs, impedance, ESD/surge and accessible test points.

For every budget, identify the limiting assumption, evidence source, margin and next verification. Do not hide an unknown inside an oversized MCU, regulator or battery. A candidate part can pass one budget and fail another; preserve the cross-budget conclusion.

## Architecture review gates

Before freezing a system architecture, check:

1. Every final candidate has passed the component documentation gate in `sourcing.md`, with exact manufacturer documents and sections recorded.
2. Pin mux, boot straps, debug access, clocks, DMA/request routing, interrupt sources, memory regions and external interfaces are feasible together on the selected package and revision.
3. Power states have an entry/exit contract, wake sources, rail sequencing, load-switch/backfeed behavior and a measured or justified energy target.
4. Reset, watchdog, fault containment, safe actuator states, recovery, factory provisioning and field update/rollback paths are defined.
5. Test points and observability can distinguish rail, clock, reset, bus, sensor, storage and firmware failures. Production programming, calibration, serialization and rework are feasible.
6. Substitutions are classified as same-footprint, schematic/PCB change or architectural change; firmware and validation impact are recorded.
7. Assembly and rework assumptions are explicit. If hand soldering is the intended path, prefer leaded or larger passive packages and expose thermal pads/test points appropriately; do not select a difficult bottom-terminated or fine-pitch package solely because the catalog parameter is attractive.

Deliver a system block diagram or text equivalent, interface/pin and rail tables, linked resource budgets, candidate evidence matrix, major risks with owners/next checks, and an explicit list of decisions still blocked by missing documents or measurements. Do not present an unverified architecture as production-ready.
