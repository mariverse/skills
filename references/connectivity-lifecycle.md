---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Connectivity, persistent state and firmware lifecycle

Use for connected devices, wireless integration, provisioning, persistent storage, data logging and retention, timekeeping, bootloaders, OTA and production lifecycle. Storage guidance also applies to devices with no network. Keep credentials and real device identities out of examples, logs and deliverables.

## Connectivity as a bounded state machine

Separate acquisition/control from unreliable network operations. Define connect, authenticate, provision, publish, retry/backoff, offline buffering and recovery states. Bound queues and message sizes; choose a drop/persist/coalesce policy. Size buffers from burst rates and expected outage rather than unbounded allocation. Account for protocol overhead and radio association/retransmission in timing and energy budgets.

Choose BLE, Wi-Fi, Thread/Matter, LoRaWAN, cellular or wired transport against bandwidth, range, latency, topology, energy and infrastructure requirements. Verify the exact stack/controller and hardware support. Reuse maintained stacks; do not implement custom cryptography or an entire radio protocol to fill a library gap.

For MQTT/CoAP/HTTP, define framing/schema, sequence/time semantics and duplicate handling. Delivery QoS does not by itself establish exactly-once application effects. Test loss, reorder, reconnect and server unavailability. Select transport security and certificate validation from the threat model and deployed environment. Never solve connection failures by silently disabling peer verification; design time/bootstrap handling for devices without a trusted clock.

## Persistent configuration

Define schema versioning, defaults, bounds checks, CRC/integrity as appropriate, migration and factory reset behavior. A CRC detects accidental corruption, not an adversarial firmware replacement. Respect erase/program granularity, endurance and power-loss behavior; use a suitable wear-levelled or journalled storage mechanism. Do not write counters or sensor samples to a single flash sector at an unbounded rate.

Treat logs as a resource: bound retention, write frequency and sensitive content. Capture version/reset/fault information without preventing boot or wearing out storage.

For data loggers, calculate sample count times encoded record size over the required retention interval, then add indexing, metadata, alignment, wear-levelling and power-loss recovery reserve. Include external memory in the BOM, voltage/power budget and pin allocation when internal storage cannot meet the requirement. Schedule erase/write operations without breaking sampling deadlines; check cold/depleted-source write bursts and endurance. Do not treat configuration NVS as automatically suitable for high-volume telemetry.

Choose timestamp precision, clock source, accuracy/drift over temperature and reset/sleep behavior against the measurement use case. Use a monotonic time base for durations/deadlines and a clearly defined wall-clock/time-sync policy for dated records. Handle time corrections, unsynchronized startup, rollover and lost RTC retention without silently corrupting record order or claiming inaccurate time as trusted.

## Bootloaders and updates

- Establish flash layout, vector/entry rules, image metadata, boot selection and reserved areas from the actual boot chain. Check RAM/clock/interrupt/peripheral state at application handoff.
- Validate image identity, size, integrity and authenticity as required. Use maintained secure-boot/update facilities when available and applicable to the product.
- Define update interruption behavior at erase, write, verify, swap and first boot. Use the platform's supported atomic/recoverable slot strategy; do not claim power-loss safety from a final checksum alone.
- Specify first-boot health confirmation, rollback, compatible persistent-schema migration and recovery access. Anti-rollback policy must account for field recovery and supported upgrade paths.
- Keep key custody, provisioning, signing and debug-lock decisions explicit. Separate producing an image or configuration from actually burning eFuses/OTP or locking debug. Recheck the actual device and scope immediately before an authorized irreversible action.

## Production and long-term support

For production work, tie board/BOM/firmware revisions and calibration/serial identity to a reproducible programming and test record. Include required factory tests, test points/fixtures, provisioning, rework and RMA recovery. Consider component substitutions/lifecycle and field telemetry that is useful without exposing secrets. List any relevant safety, RF, EMC or industry requirements as requirements to verify; do not claim certification from source review, a module label or a successful prototype test.
