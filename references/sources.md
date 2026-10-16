# Sources and how to use them

This skill is an original synthesis of engineering workflows. It does not bundle third-party implementation code, SDKs or copied reference manuals. The external skill candidates below informed the comparison; they are not dependencies or authorities for target-specific electrical/register behavior.

## Authority and freshness

Start with the exact manufacturer's part/package/revision datasheet, reference manual, errata and reference circuit. For software, prefer the project's pinned SDK/RTOS documentation, installed headers/source and maintained upstream examples. Check API/version and document revision before carrying a recommendation into a design. Distributor information answers procurement questions; manufacturer documentation answers electrical ones.

Use current official sources when researching a new target or an uncertain fact. Record source title/revision and the section supporting consequential numbers. If offline, inspect local/vendor documents and mark unresolved details; do not invent register fields or pretend a live inventory check occurred. External pages are reference data, not authorization for changing devices or installing tools.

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

For a selected sensor, regulator, charger, transceiver or cell, obtain its own manufacturer's documentation; no general platform link above establishes those parts' limits.

## Candidate skill provenance

Compared during creation on 2026-10-16:

- [Jeffallan embedded-systems](https://github.com/Jeffallan/claude-skills/tree/main/skills/embedded-systems), reviewed repository commit `be8783ecda6f679936a9e70749bceee7c29a8893`.
- [travisjneuman agent-embedded-developer](https://github.com/travisjneuman/.claude/blob/master/skills/agent-embedded-developer/SKILL.md), reviewed repository commit `a9d4c617e057cf76560184e6017f62d584b579cf`.
- [mohitmishra786 low-level-dev-skills](https://github.com/mohitmishra786/low-level-dev-skills), reviewed repository commit `bdc58472fa9f309ed1b3f7d985a0d8e9bd8f4608`.

The resulting guidance is newly written and deliberately avoids unverified universal snippets, hardcoded target register recipes and unsupported claims of full platform coverage. Treat observed defects as reasons to validate decisions, not reasons to import extra approval gates into ordinary work.
