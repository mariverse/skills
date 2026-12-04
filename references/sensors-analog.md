---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Sensors, analog interfaces and trustworthy measurements

Use for sensor selection/integration, ADC/DAC configuration, calibration and signal quality. Establish the physical quantity, range, accuracy, resolution, bandwidth, response time, environment and mounting constraints first.

## Sensor selection and electrical integration

Distinguish resolution from accuracy, repeatability, drift, hysteresis and noise. Compare relevant operating conditions, calibration needs, warm-up, conversion latency, self-heating, contamination and long-term stability. Check physical placement: thermal conduction, airflow, optical geometry, pressure ports, mechanical stress, vibration and antenna/electrical interference can dominate the firmware error budget.

Check sensor supply/I/O levels, power sequencing, pull-ups, address straps, interrupt polarity and output drive, decoupling and startup time. Decide whether the bus, sensor and pull-ups remain powered during MCU sleep. Guard against back-powering through signal pins when a rail is switched off.

## Driver contract

1. Verify the part identity/revision where supported, reset sequence, readiness and configuration readback. Use the selected part's actual register map, not a family approximation.
2. Define conversion start, wait/data-ready/FIFO behavior, timestamp point, transport ownership and recovery. Prefer a state machine or task wait over busy-waiting for a long conversion.
3. Decode signedness, bit packing, endianness, scale factors, units, axis orientation and vendor compensation/calibration correctly. Preserve raw data for diagnostics. Check arithmetic width and intermediate overflow.
4. Associate quality with the sample: valid/invalid, timestamp, age, saturation, CRC/self-test/FIFO status. Never silently publish zero or the previous sample as a fresh successful reading.
5. Define bounded retries and escalation for missing devices, stuck buses, corrupt responses, FIFO overrun or reset mid-conversion. Keep fault counters so recovery does not hide persistent faults.

For IMU/sensor fusion, align timestamps and sample periods, document coordinate frames and account for latency, bias and calibration. An advertised output data rate does not establish application-visible bandwidth or synchronized acquisition.

## ADC, DAC and signal conditioning

- Check input range, absolute maximums, common-mode restrictions, reference accuracy/noise, differential versus single-ended semantics and transfer-function conventions. Derive scaling from the device's documented endpoint behavior rather than always using `2^N - 1`.
- Budget offset/gain, reference tolerance/drift, sensor error, resistor tolerance, noise and quantization using a justified worst-case or statistical model. State the model and conditions.
- Check source impedance, ADC sampling capacitor settling, acquisition time and multiplexer settling. A high-value battery divider can save current while causing sampling error; account for its RC, leakage and any buffer/switching circuit.
- Choose sample rate and analog anti-alias filtering for the signal bandwidth and interferers. Digital averaging cannot undo aliasing or remove systematic offset. Check op-amp input/output range, bandwidth, stability and load.
- For DAC/PWM outputs, check reconstruction filtering, ripple, settling, load impedance and reset/transient states.

## Calibration and validation

Define the reference instrument/fixture, conditions, points, units and acceptance limits. Store calibration with version, integrity and device identity as needed; detect missing/corrupt calibration explicitly. Separate factory calibration from in-field adaptation.

Test raw-to-engineering conversion at representative and boundary inputs, including negative/extreme values and invalid data. Validate physical accuracy against a reference across the required range and environmental conditions when hardware is available. Report numerical unit tests separately from measured sensor accuracy.
