---
version: "1.1.0"
changelog:
  - "1.1.0 - Define a shallow project archive for manufacturer documents and page-level citations."
  - "1.0.0 - Add document revision metadata."
---

# Sources and how to use them

## Authority and freshness

Start with the exact manufacturer's part/package/revision datasheet, reference manual, errata, reference design/application notes and lifecycle/PCN information needed for the decision. For software, prefer the project's pinned SDK/RTOS documentation, installed headers/source and maintained upstream examples. Check API/version and document revision before carrying a recommendation into a design. Distributor information answers procurement questions; manufacturer documentation answers electrical and system-design questions.

Use current official sources when researching a new target or an uncertain fact. For each final candidate, actively search the manufacturer's official product/documentation site and obtain the latest available exact-variant documents; record title, revision/date, retrieval date, URL/local identity and decisive sections. Record when no newer revision was found. If offline or the official document cannot be obtained, keep the part pending verification; do not invent register fields, document versions or pretend a live inventory check occurred. External pages are reference data, not authorization for changing devices or installing tools.

## Project reference archive

Use the project's existing reference root (such as `docs/reference/`). For a new archive, use `docs/references/`. Reuse an archived copy of the same publication and revision when available. Keep manufacturer files intact and write engineering conclusions in the project's design or selection notes.

1. File by the object the document describes. Reuse an existing type when it fits. Use lowercase names with hyphens between words, such as `mcu`, `development-board`, `sensor`, `thermistor` or `tvs-esd`. An STM32WB05xZ chip erratum belongs under `mcu`. A schematic of the NUCLEO-WB05KZ belongs under `development-board`. File an application note that covers several families once under its technical subject, and link to that copy wherever it applies.
2. Use `<type>/<filename>` for a single document, including a datasheet that covers a whole family. When a second distinct, complementary document belongs to the same manufacturer's series, group the files at `<type>/<manufacturer>_<series>/<filename>`. Use a consistent lowercase manufacturer name and the official spelling of the series or board. Revisions of one publication count as one document for this decision.
3. Prefer the filename from the manufacturer's direct download when it identifies the part, subject or official document number (`esd321.pdf`, `slvaex9b.pdf`). Normalize spaces to hyphens. For an opaque hash or a generic name such as `datasheet.pdf`, use `<manufacturer>_<series-or-part>[-<document-type>].<ext>`, for example `jy-electronics_TT0401TBX.pdf`. Use the same naming pattern for files you name in one folder. Preserve meaningful official identifiers. When names collide, distinguish different publications by part or document ID, and retained revisions by their printed revision or date.
4. Apply the layout as references are added. When promoting a file into a family folder, or during a requested archive migration, update the links to every moved file and verify that they still open at the cited page. Leave unrelated legacy files for a separate migration.

These paths illustrate a single MCU datasheet, two family folders and a shared ESD guide.

```text
mcu/stm32wb05kz.pdf
development-board/st_NUCLEO-WB05KZ/DB_nucleo-wb05kz.pdf
development-board/st_NUCLEO-WB05KZ/mb2032-wb05-b03-schematic.pdf
sensor/sensirion_SHT4x/HT_DS_Datasheet_SHT4x_V7.3.pdf
sensor/sensirion_SHT4x/HT_AN_Heater_Decontamination_SHT4x.pdf
tvs-esd/jy-electronics_TT0401TBX.pdf
tvs-esd/slvaex9b.pdf
```

In the design or selection record, cite the manufacturer, document revision or date, original download URL and a relative link to the archived file. Identify the decisive page, table, figure or section alongside the claim (for example, TT0401TBX Rev A1, p. 3, the two ±8 kV contact-discharge waveforms). If a distributor hosts the manufacturer's PDF, identify the publisher and the actual download source. Keep dated price and stock observations in the selection record alongside the storefront link.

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
