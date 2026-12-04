---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# MCU startup, MMIO, memory and DMA

Use for low-level firmware, boot failures, linker errors, memory pressure, clock setup and DMA faults. Read the device reference manual and errata alongside installed headers.

## Startup and clocks

Check the actual architecture/SoC's reset and entry convention, boot mode and startup responsibilities. Where hardware supplies a vector table and initial stack pointer, such as Cortex-M, verify their location/alignment and reset-handler entry. Where startup software establishes the stack and trap/interrupt entry, verify those paths instead; do not transplant the Cortex-M first-two-vector-word convention to RISC-V or assume one reset convention across all RISC-V SoCs. Establish who copies `.data`, zeros `.bss`, runs C/C++ initialization and configures clocks before application code. Retained or `.noinit` regions need explicit validity checks after reset. Do not assume a bootloader leaves the same state as a power-on reset.

Derive peripheral kernel clocks from their actual selected sources, prescalers and any device-specific timer multipliers. Verify PLL lock, flash wait states, voltage/performance range and oscillator failure behavior for the transition. Keep timeout time bases valid while changing clocks; distinguish core, bus and peripheral clocks.

For linker changes, inspect `MEMORY`/`SECTIONS`, VMA versus LMA, alignment, vector retention and startup symbols. Separate bootloader, application, persistent configuration, update slots and reserved RAM. Protect persistent areas in flashing scripts. Confirm placement with the map and ELF, rather than assuming a source attribute was sufficient.

## MMIO and concurrency

Use vendor definitions where available. Check access width, alignment, reset state, reserved bits and synchronization requirements. A read-modify-write operation can be wrong for status registers or registers shared with hardware/interrupts. For write-one-to-clear status, write only the documented flags to acknowledge; a read-to-clear register must not be read casually for logging.

`volatile` does not provide atomicity, mutual exclusion, cache maintenance, or general inter-core ordering. For Cortex-M bare-metal critical sections, preserve and restore the prior mask state; unconditional interrupt enabling can break a caller's critical section. In an RTOS, prefer the appropriate port primitives. An ISR cannot spin on a lock held by the task it preempted. Choose lock-free atomics only after checking target support and ISR suitability.

## DMA, caches and buffer ownership

- Verify peripheral-to-channel/request mapping, transfer direction, element width, alignment, count units and accessible memory banks. Some RAM is CPU-accessible but inaccessible to a particular DMA engine.
- Define ownership transitions for every buffer: who may write/read, when a transfer ends, and when memory can be reused or released. Include timeout, cancellation and error completion.
- On cache-equipped systems, follow the device/SDK's clean/invalidate and barrier protocol for the transfer direction. Align and isolate buffers to cache-line boundaries where required; invalidating shared cache lines can discard unrelated dirty CPU data.
- Start reception and configure completion/error handling in the sequence required by the peripheral. DMA completion may precede the last physical bus bit; distinguish memory transfer completion from peripheral idle before disabling a driver or changing chip select.
- Double/ring buffers need producer/consumer ownership, wrap handling and overrun detection. `volatile` alone does not establish DMA or multicore coherence.

For a cacheable RX buffer, reason through both sides of the transfer: prepare the buffer before DMA so dirty CPU lines cannot later overwrite newly received data; establish completion/abort and ownership; then perform the required invalidation/synchronization before CPU reads. Use the platform's actual protocol for the memory attributes and DMA direction. Do not reduce this to unconditional post-transfer invalidation, operate on unrelated adjacent data, or assume a universal cache-line size. Correctly configured non-cacheable memory can be an alternative when supported.

## Memory and performance evidence

Use the map and symbol sizes for flash/static RAM, plus measured or analysed heap and stack demand. Include nested exception stacks, task stacks, library calls, formatting, buffers and update storage. Check whether stack parameters/watermarks are in bytes or words for the actual RTOS port; ESP-IDF and upstream FreeRTOS conventions can differ.

Optimize the measured bottleneck using compiler reports, profiling or traces. Check alignment, cache locality, FPU/ABI configuration, integer overflow, fixed-point range and saturation before replacing arithmetic. Do not assume a faster clock improves battery life or worst-case deadlines. Keep toolchain, build flags and measurement method with every size/performance result.
