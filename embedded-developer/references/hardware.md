---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Hardware selection, circuit review and bring-up

Use for new devices, hardware-system design reviews, board reviews, component selection and first power-up. Apply the final-candidate documentation gate in `sourcing.md` before accepting a part into a final selection table. This is a review method, not a substitute for the selected components' electrical specifications.

## Choose parts against requirements

Compare candidates using the actual package and operating range. Check flash/RAM with working buffers and update slots, compute/latency, ADC quality, timers, DMA routes, oscillator accuracy, debug access, low-power modes, and available libraries. A peripheral count is insufficient: solve pin multiplexing, package bonding, boot straps, debug pins and timer/DMA conflicts together.

Consider supply voltage/current, I/O thresholds, specified environmental/qualification limits, component availability/lifecycle, programming access, assembly method and total BOM cost. Under the default sourcing profile, do not impose a temperature grade or drift coefficient when conditions are unspecified; see sourcing defaults. Prefer hand-solderable SMD packages when they do not compromise electrical, thermal or RF requirements. Verify actual operating limits and dissipation regardless. Include external memory, crystals, antenna matching, transceivers and regulators in the comparison. Prefer a supported module over a custom RF layout when that fits the product constraints; do not assume module certification establishes final-product compliance.

Deliver an actionable selection table with requirement, selected capability, margin and evidence. Every final row must link to the original manufacturer's current datasheet/reference material/errata record and include the decisive document sections, fit conclusion and unresolved risks. State which requirements remain undecided; avoid selecting the largest MCU merely to hide missing budgets.

## Review the complete electrical path

- Build a rail table: source, operating range, startup sequence, peak/steady current, enable/reset behavior and loads. Check reverse current, USB/battery interaction, brownout and unpowered-device backfeeding.
- Verify recommended operating conditions, logic thresholds and absolute maximum ratings separately. A 3.3 V supply does not imply every pin is 5 V tolerant. Check analog-only pins, input injection current, and tolerance when a device is off.
- Trace decoupling and regulator input/output capacitors using the vendor's capacitance, ESR and layout requirements, including DC bias and temperature derating. Review transient load paths, return paths and switching hot loops.
- Check reset, boot straps, pull resistors, oscillator load/startup, analog references and debug connectors. Confirm connector orientation, pin 1, package footprint and exposed-pad requirements.
- For external interfaces, check pull-ups, translators, termination, ESD protection, cable capacitance, common-mode range, isolation where required and ground return. A logic-level UART cannot connect directly to RS-232 or RS-485 wiring.
- For actuators, verify gate/base drive, flyback or regenerative current paths, thermal dissipation, current limiting, fault feedback, reset defaults and a hardware-defined safe state. Logic-pin drive ratings do not establish a motor/relay power stage.

For PCB guidance, tie placement/routing advice to the vendor reference design and stackup. Review antenna keep-outs, RF feeds, impedance-controlled paths, analog placement, current return continuity, thermal paths and accessible test points as relevant. Do not invent trace widths or clearance limits without current, copper, stackup and applicable requirements.

## Bring up in observable stages

1. Inspect assembly, orientation, solder bridges and expected resistance to ground with power off. Use project-specific expectations rather than an arbitrary universal resistance threshold.
2. Power from the intended source or a suitable current-limited bench supply. Choose the limit from expected startup demand and hardware ratings; inspect rails, current and unexpected heating before increasing it.
3. Check reset and clocks, attach the probe, read device identity, and save reset/fault reasons before clearing them.
4. Run the smallest diagnostic using a GPIO, debug probe or serial output. Verify pin mux and clock configuration before adding concurrent software.
5. Add one peripheral/load at a time and capture expected versus observed voltage, clock, waveform and current. Include cold start, brownout and reset during traffic where relevant.

Separate a proposed schematic change from a confirmed fix. If the design involves a hazardous energy source, identify the actual isolation/protection and qualified measurement needs before suggesting an energised test.
