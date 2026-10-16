# Platform and toolchain integration

Use when choosing an implementation path or modifying platform-specific configuration. Match documentation and APIs to the project's pinned versions and exact target. This file provides routing decisions, not frozen installation recipes or universal board pin maps.

## STM32 and ARM Cortex-M

Read the exact device datasheet, reference manual and errata; STM32 families differ in registers, clocks, DMA, caches and boot behavior. Preserve generated Cube configuration boundaries and existing HAL/LL/CMSIS choices. Check startup/system files, linker script, peripheral clocks, interrupt priorities and the actual probe target. For Cortex-M faults, use the matching core's implemented status registers and stacked-frame format rather than assuming every M-profile core has the same features.

## ESP32 and ESP-IDF

Identify the exact chip family, module, flash/PSRAM configuration and ESP-IDF version. Do not transfer classic ESP32 pin/strapping, core count, ISA or sleep assumptions to C3/S3/C6 and other variants. Use the project's `sdkconfig` and supported driver APIs, including migration notes when needed. Check reserved flash/PSRAM pins, ADC calibration/constraints, RF burst power, sleep retention and driver power locks.

Verify IDF-specific FreeRTOS stack units, SMP/core affinity, ISR allocation/IRAM requirements and synchronization. Do not wrap multicore shared data with a one-core interrupt-disable assumption. Keep partition tables, NVS and OTA layout consistent with image size and security settings.

## Zephyr and nRF Connect SDK

Identify upstream Zephyr versus a vendor SDK and its west manifest revision. Determine the supported board/SoC target names from that revision. Separate hardware description (devicetree/bindings/overlays) from feature configuration (Kconfig). Inspect resolved configuration/generated devicetree when settings appear ignored; do not edit generated files as the source fix.

Use device readiness checks and the supported driver APIs. Include CMake, Kconfig and overlay/binding changes needed for a complete feature. Use ztest/Twister and an appropriate simulation target for logic checks; confirm hardware-specific peripheral behavior on the target. Account for workqueue context, blocking limits and PM/device-runtime ownership. nRF radio stacks and vendor controllers can impose additional memory, interrupt and power constraints.

## Pico, Arduino and embedded Rust

For Pico, distinguish RP2040/RP2350 and board supply/pin constraints; verify SDK, PIO, multicore and boot/update behavior for that target. For Arduino, identify the board core, library versions, pin numbering and bootloader; use the existing framework unless requirements demonstrate a limit.

For Rust, align target triple, PAC/HAL/runtime and linker/memory layout with the device. Check `no_std`, allocator/panic policy, ownership across DMA/interrupts and executor/RTIC/Embassy behavior. Keep `unsafe` limited to justified hardware/concurrency boundaries; language ownership alone does not establish peripheral timing or electrical validity.

## Embedded Linux, BSP and larger SoCs

For this workflow, read [Embedded Linux](embedded-linux.md), which owns source/deployment identity, kernel/DT acceptance and asynchronous teardown. The platform overview here only establishes the boundary with MCU firmware.

Identify boot firmware, kernel, board DTS, rootfs build system and userspace boundary. For Yocto/Buildroot, make changes in the appropriate layer/recipe/configuration and preserve reproducibility, rather than editing generated output. For driver work, use kernel APIs and the kernel's locking, DMA mapping, power and device-resource lifetime rules; bare-metal MMIO/cache recipes do not transfer directly.

Use device bindings, regulators, clocks, pinctrl and reset descriptions consistently. Diagnose boot and probe deferral with logs and actual hardware configuration. Distinguish userspace scheduling needs from hard real-time guarantees; consider PREEMPT_RT, a dedicated MCU or other architecture only when requirements justify them.

## Build outputs

Record toolchain/SDK versions, target, build command, configuration and flashed image identity. Run the project's feasible warnings/static checks without forcing arbitrary flags onto an incompatible SDK. Distinguish a compiler issue from link layout, packaging, signing or target connection problems. Never install an entire SDK or overwrite system tools merely to produce an unnecessary check.
