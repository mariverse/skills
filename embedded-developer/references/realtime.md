---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Interrupts, RTOS and real-time behavior

Use for concurrency, task design, missed deadlines, buffer races, watchdogs and low-latency processing. Identify the exact RTOS/port/version, core count, interrupt controller and scheduler configuration.

## Choose an execution model

Use a superloop/state machine if it meets the requirements; introduce tasks when independent blocking activities or timing/resource ownership justify them. State task/event responsibilities, priorities, stack budgets, queue capacity and overflow policy. Separate acquisition/control from formatting, storage and networking when their delays would violate a deadline.

Define deadlines, jitter limits, periodic/sporadic arrivals, worst-case execution and blocking time. Assign priorities from those constraints rather than a universal sensor/network/logging hierarchy. Include preemption, priority inversion, bus contention, DMA, cache/flash stalls, interrupt masking and multicore contention. An observed average or trace maximum alone does not prove worst-case schedulability.

For periodic work, use the RTOS's absolute/periodic wake primitive when appropriate. Handle missed releases explicitly instead of silently accumulating drift. Check tick rate, conversion rounding, rollover and clock behavior in sleep. A zero-tick delay does not guarantee lower-priority tasks run.

For a deadline decision, close the loop with a compact budget: release pattern, deadline, execution/transfer cost, shared-resource blocking, interference and resulting response bound. Compare that bound to the requirement before claiming feasibility. Include non-preemptible wire occupancy and only the device wait time for which the resource is actually held. Priority inheritance or DMA does not shorten an indivisible bus transaction already in progress. If the budget fails, change legal transaction granularity, ownership/topology or the requirement; verify legal split points and protocol overhead before proposing a maximum chunk size. Use the scheduler's actual inheritance behavior and timing analysis, not an assumed ideal protocol.

## ISR-to-task handoff

- Acknowledge the correct interrupt cause and capture necessary hardware state. Keep work bounded; defer parsing, long transfers, logging and allocation to an appropriate context.
- Use the actual RTOS's ISR-safe API and documented priority limits. On Cortex-M FreeRTOS, distinguish logical priorities from shifted register encoding and check implemented priority bits, priority grouping and the configured syscall threshold. Smaller numeric NVIC values represent higher urgency.
- Include whether a woken higher-priority task requires a yield on ISR exit. A peripheral's callback may run in an ISR, a driver task or a workqueue: verify the context instead of guessing.
- A single flag can merge events and a single byte can overwrite unread data. Use a queue, counter, notification or ring buffer according to whether events may coalesce and whether every sample must be retained. Check send/full/drop results.
- Do not use a task mutex or a potentially blocking/hidden locking function in an ISR. Confirm atomic operations are lock-free on the target before using them there.

## Shared data and asynchronous operations

Define ownership before adding locks. Use a mutex for task-owned shared resources when priority inheritance is needed; a binary semaphore for signalling does not generally provide that protection. Never hold a short critical section across a blocking operation. Preserve interrupt-mask state in bare-metal code; use the RTOS port's supported critical-section mechanism in RTOS code.

Document lock order, maximum hold time and timeout/recovery. An asynchronous transfer retains ownership of its buffer and bus transaction until completion/error/cancellation is settled. A timeout must not free or reuse a buffer while hardware can still access it. For single-producer/single-consumer buffers, prove the index/update publication rules for the actual architecture; `volatile` is insufficient for multicore ordering.

Select static versus dynamic allocation from lifetime, fragmentation, failure recovery and determinism needs. Check creation/allocation failures. Determine stack units from the actual port, include interrupt stack usage, and combine watermarks with analysis and stress tests. A watermark only reflects execution paths exercised so far.

## Watchdogs and fault containment

Choose an independent hardware watchdog when appropriate; an RTOS software timer is not an equivalent fallback if the scheduler fails. Refresh only after all required health conditions pass. Inspect timeout/health results; merely waking from an event wait does not mean every task is healthy. Track task progress rather than unconditional heartbeat bits where stuck loops could falsely report health.

Persist useful reset reasons without disrupting the recovery path. Validate watchdog expiry, task starvation, queue overflow and deadlock recovery under representative loads. Derive timeout windows from startup, flash operations, radio activity and required fault response, not an arbitrary fixed number.

For a FreeRTOS event-group health gate, inspect the returned bit snapshot and require `(seen & required) == required` plus the other health conditions before refreshing. Verify clear-on-exit and timeout semantics in the pinned kernel: do not assume old bits were cleared after an incomplete wait. Define progress within the current health window using epochs/counters or freshness where appropriate; stale bits must not make a later window appear healthy. Withholding refresh on a failed check must remain effective on subsequent iterations until the chosen recovery policy is satisfied.
