---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Peripheral drivers and physical interfaces

Use for buses, timing peripherals and actuator-facing drivers. Establish electrical compatibility, pin mux, kernel clocks, ownership, transaction boundaries, timeouts and error recovery before choosing polling, interrupt or DMA mode.

## I2C

Confirm 7-bit versus 10-bit addresses and whether the selected API expects a shifted address. Do not repeatedly scan a bus if unknown devices can treat probes as commands. For register access, follow the device's required repeated-start/stop sequence rather than joining arbitrary read/write functions.

Size pull-ups using bus voltage, sink capability, low-level limits, bus capacitance and allowed rise time. For the applicable first-order RC approximation, `Rmin = (Vpullup - VOLmax) / IOL` and `Rmax = tr_max / (0.8473 * Cbus)`; validate assumptions against the relevant I2C mode/specification and actual devices. Account for parallel pull-ups, level translators, cables and probe capacitance. Do not prescribe 4.7 kOhm universally.

Distinguish address/data NACK, arbitration loss, timeout and bus-stuck faults. Implement target-specific STOP/abort and controller recovery. Bus-clear clock pulses are appropriate only when the topology/devices permit them and the bus is not legitimately owned by another controller. Check the MCU's errata for single-/multi-byte receive end sequences.

## SPI

Confirm CPOL/CPHA, bit order, word width, maximum frequency, chip-select setup/hold and whether CS must remain asserted across command/address/data. Describe full-duplex dummy bytes and received-data offsets. Check MISO release/shared-bus behavior. Use peripheral-idle evidence before deasserting CS or disabling DMA-driven output; DMA completion alone may be insufficient. A mutex covers the whole transaction, including asynchronous completion.

## UART, RS-232 and RS-485

Derive baud error from the actual peripheral clock and divider. Specify framing, flow control and physical transceiver levels. Define framing and resynchronization above the byte stream: length/delimiter, maximum payload, integrity check and malformed-frame behavior. Handle overrun, parity/framing errors, ring-buffer wrap and producer/consumer races.

For RS-485, distinguish data-register empty from shift-register/line transmission complete when controlling DE. Check turnaround, bus termination/bias and common-mode range. Never connect MCU UART pins directly to RS-232 voltages.

## CAN/CAN FD, USB and Ethernet

For CAN, derive nominal/data phase rates and sample points from the actual clock, prescaler and encoded segment lengths. Show decoded values and register encoding separately; calculate the resulting rate rather than repeating a comment. Confirm transceiver mode, termination, clock tolerance, filters, bus-off recovery and classic versus FD limits. Validate DLC/length and identifiers before touching buffers.

For USB, use the supported stack and check role, speed, descriptors/endpoints, clock accuracy, VBUS sensing/power policy and board routing. For Ethernet, check MAC/PHY interface, reference clock, straps, reset, magnetics, address and DMA descriptors/cache ownership. A raw controller driver is not a substitute for the protocol stack.

## Timers, PWM and actuators

Derive timer clock, prescaler, period and resolution together. Account for counter mode, rollover, capture overflow, dead time and synchronized updates. Specify the reset/fault state and active polarity of outputs. For motors, heaters or power stages, separate supervisory application code from time-critical control/protection; verify hardware interlocks and current/temperature feedback where required. Avoid universal ISR duration, DMA length or PWM-frequency thresholds.

## Driver acceptance

Expose initialization/configuration, transactions, cancellation/recovery and error results at the existing project abstraction. State buffer lifetime and thread/ISR context. Validate timeouts with an independent or still-running time base, and test busy/disconnected/rebooting peers as well as normal traffic. Capture the wire waveform when a software success result cannot establish timing or signal integrity.
