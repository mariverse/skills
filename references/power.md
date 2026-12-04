---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Power delivery, batteries and low-power operation

Use for regulator/battery selection, battery-life estimates, unexpected sleep current and power state design. Model the complete board at the supply boundary that matters to the user.

## Supply and battery design

Check source voltage across charge/discharge, load and temperature; regulator dropout/duty-cycle limits; efficiency versus actual load; quiescent/shutdown current; leakage; startup/inrush; transient response; stability and thermal margin. Include MCU, sensors, radios, external memory, LEDs, dividers, translators, pull-ups and debugger circuitry. A development board's LED or USB bridge can dominate sleep current.

For rechargeable cells, identify chemistry, series count, cell limits, charger profile, protection, temperature limits, power-path/load sharing and thermistor requirements from the actual cell and IC documentation. Do not prescribe a generic charger, voltage or charge current for an unspecified cell. Check primary-cell pulse capability and internal resistance for radio bursts. A charger and a protection circuit serve different purposes.

Distinguish logic power control from load power control. Check FET drive, reverse current, body diode paths and rail discharge. When switching a sensor rail, make connected signal pins safe to prevent backfeeding, then honour power-on and conversion settling times after wake-up.

## LDO current and dissipation checks

Distinguish guaranteed regulated output current from a typical current-limit value or a short pulse rating. For the supplied input/output voltage and load, check recommended input range, dropout at that current, output tolerance, minimum load where applicable, stability/capacitor requirements and startup/shutdown behavior. Compute dissipation as approximately `(Vin - Vout) * Iout + Vin * Iq`, using the part's actual ground-current definition. A headline current rating alone does not prove continuous-current capability on the target board.

Use the package's documented thermal data with its stated PCB/test conditions and maximum junction temperature; identify what remains dependent on copper area, vias, enclosure and actual ambient. Do not invent an ambient-temperature qualification range or drift specification merely to make this calculation. Record a required thermal design/verification condition when the board is unspecified. Preserve the requested LDO topology; any switching-converter comparison is an explicitly optional tradeoff, not a replacement for answering the LDO request.

## Calculate at a defined boundary

For states measured at the same supply boundary:

`Iavg = sum(I_state * t_state) / T`, with `T = sum(t_state)`.

Include wake/boot, sensing/settling, computation, radio association/transmit/retries, storage and idle/sleep intervals. Add transition energy if state currents exclude it, and avoid double-counting overlap or regulator losses.

If loads use different voltages, convert through power or energy:

Label each voltage and current at its own boundary. A board's regulated 3.3 V does not establish battery voltage: do not multiply battery-side current by board-rail voltage and call the result battery power. If currents are already total battery-side measurements, avoid adding regulator losses or component currents a second time. Ask for battery voltage only when a required energy/power conversion actually needs it; capacity divided by battery-side average current may already answer the stated approximation.

`Pload = sum(Vrail * Irail)`; a converter's approximate battery current is `Pload / (Vbattery * efficiency) + Iq`, using the efficiency/Iq definitions of the actual part and avoiding double counting.

Estimate lifetime using usable battery energy and average battery power, or usable capacity and battery-side average current under a justified discharge approximation. Do not divide battery mAh by a current on an unrelated voltage rail. Account for cutoff voltage, temperature, aging, self-discharge, discharge rate and burst droop; present a range rather than an unjustified precise guarantee. Declared capacity alone does not prove service life.

## Design power states

Write a state table covering clocks, powered rails, pin state, RAM/peripheral retention, wake source, wake latency and entry/exit preconditions. Check wake pins, pulls, RTC/low-speed clocks, pending interrupts and debugger effects against the exact MCU mode. Guard the work-to-sleep transition so an event cannot arrive after checking an empty queue and then be lost during sleep entry.

Use supported SDK/RTOS power management and tickless mechanisms. Check driver PM constraints and wake preparation rather than directly gating a clock used by an active peripheral. Select deep sleep only when saved energy exceeds transition cost and retained state/wake latency meet requirements. A reset-on-wake mode needs a valid restart/retained-state strategy.

Balance sampling, batching, peripheral/radio duty cycling and compute speed against latency and total energy. Avoid repeatedly power-cycling a sensor when warm-up or calibration costs exceed sleep savings.

## Measurement and acceptance

Measure at the specified battery/input boundary using equipment with appropriate range, bandwidth and burden voltage. Capture short bursts and long sleep intervals; low-rate averages can miss peaks and autoranging can perturb the device. Compare with and without debugger/USB and with production-equivalent pull-ups, LEDs and regulator circuitry.

Correlate a GPIO/event trace with current to identify states. Test cold start, depleted source, radio retry/failure, sensor disconnect and wake storms where relevant. Report supply voltage, temperature, firmware/build, equipment/setup, integration window and measured trace alongside estimates. Validate both average energy and transient supply margin.
