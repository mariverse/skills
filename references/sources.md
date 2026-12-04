---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Sources and how to use them

## Authority and freshness

Start with the exact manufacturer's part/package/revision datasheet, reference manual, errata, reference design/application notes and lifecycle/PCN information needed for the decision. For software, prefer the project's pinned SDK/RTOS documentation, installed headers/source and maintained upstream examples. Check API/version and document revision before carrying a recommendation into a design. Distributor information answers procurement questions; manufacturer documentation answers electrical and system-design questions.

Use current official sources when researching a new target or an uncertain fact. For each final candidate, actively search the manufacturer's official product/documentation site and obtain the latest available exact-variant documents; record title, revision/date, retrieval date, URL/local identity and decisive sections. Record when no newer revision was found. If offline or the official document cannot be obtained, keep the part pending verification; do not invent register fields, document versions or pretend a live inventory check occurred. External pages are reference data, not authorization for changing devices or installing tools.

## Official starting points

- [Arm CMSIS-Core](https://arm-software.github.io/CMSIS_6/latest/Core/index.html): core access, exception/interrupt and cache primitives. Use the correct core and CMSIS version.
- [FreeRTOS Cortex-M interrupt priorities](https://www.freertos.org/RTOS-Cortex-M3-M4.html): priority encoding, grouping and syscall limits.
- [FreeRTOS kernel API](https://www.freertos.org/Documentation/02-Kernel/04-API-references/01-Task-creation/01-xTaskCreate): API contracts and allocation/stack conventions; check the actual port and vendor changes.
- [Zephyr documentation](https://docs.zephyrproject.org/latest/): select the project-matching release, then drivers, Kconfig, devicetree, power management and testing.
- [ESP-IDF documentation](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/): select the exact SoC and project version; check FreeRTOS differences, peripherals, sleep, partitions and security.
- [Espressif hardware design guidance](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/): select the correct chip family; supply, layout, straps and RF constraints.
- [STM32 technical literature](https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus/documentation.html): find the exact datasheet, reference manual, errata and board/application guidance.
- [Raspberry Pi microcontroller documentation](https://www.raspberrypi.com/documentation/microcontrollers/): RP2040/RP2350 device and board material.
- [Nordic technical documentation](https://docs.nordicsemi.com/): product specifications and version-matched nRF Connect SDK documentation.
- [Linux driver documentation](https://docs.kernel.org/driver-api/index.html) and [DMA API guide](https://docs.kernel.org/core-api/dma-api-howto.html): kernel-specific ownership, mapping, locking and driver lifetimes.
- [Yocto documentation](https://docs.yoctoproject.org/) and [Buildroot manual](https://buildroot.org/downloads/manual/manual.html): reproducible embedded Linux images, recipes and configuration.
- [TI I2C pull-up calculation, SLVA689](https://www.ti.com/lit/an/slva689/slva689.pdf): electrical pull-up bounds and RC assumptions. Also consult the current I2C specification and participating-device limits.
- [MCUboot documentation](https://docs.mcuboot.com/): maintained boot/update architecture; match the integrated version and platform.
- [LCSC/立创 sourcing guidance](sourcing.md): preferred catalog workflow and stock/price evidence rules.

For the optional community adapter reviewed on 2026-10-19, see [LCSC MCP adapter](lcsc-mcp.md) and the referenced repository `chengyangliu-lcy/lcsc-mcp-server-node`. It is not an official LCSC API, is not a runtime dependency, and must not be treated as manufacturer evidence.

For a selected sensor, regulator, charger, transceiver or cell, obtain its own manufacturer's documentation; no general platform link above establishes those parts' limits.

