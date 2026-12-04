---
version: "1.0.0"
changelog:
  - "1.0.0 - Add document revision metadata."
---

# Embedded Linux, BSP and kernel-driver work

Use for Linux SoC boards, boot/DTS problems, Yocto/Buildroot integration and kernel-driver lifecycle faults. Identify the pinned kernel/vendor tree and existing subsystem before choosing an API or patch location. Bare-metal register/cache recipes do not transfer to Linux.

## Locate the source of truth

Establish the bootloader, selected kernel/DTB/overlays, rootfs build, board revision and deployed image identity. Inspect the existing layer/recipe/defconfig/DTS and deployment configuration. Fix source-controlled inputs in the proper project layer, not generated build output. For userspace work, identify the exposed kernel interface and actual scheduling/latency requirements; do not introduce a new driver or PREEMPT_RT merely because the device is embedded.

For device-tree changes, find the applicable binding and verify compatible strings, supply/clock/reset/pinctrl/IRQ properties and their dependencies. Use the pinned tree's targeted `dtbs_check`; also use targeted `dt_binding_check` for new/changed bindings. A compilable DTS does not establish schema validity. Separate pre-existing failures from introduced ones, and report unavailable tooling rather than inventing a pass. When a deployed change appears ignored, verify which DTB/overlay the boot chain actually loaded and compare the live device description.

## Driver design and fault diagnosis

Prefer the existing subsystem's interfaces, locking, device-resource, runtime-PM and DMA-mapping conventions. Follow upstream/vendor examples for the project's version; avoid assuming callbacks have identical signatures or context across releases. For IIO/input/hwmon or other established subsystems, consider their facilities before designing custom character-device or sysfs ABI.

Map data/IRQ/work/timer/DMA producers, owned resources, locks and runtime-PM references. Distinguish managed resource release from synchronization: `devm_*` does not prove pending asynchronous users have stopped. Check partial-probe failures after each activation point as well as normal remove/shutdown/suspend paths.

For asynchronous teardown, first prevent new submissions and requeue sources, then quiesce/synchronize the relevant hardware, IRQ, work/timer and DMA activity with APIs appropriate to the subsystem and kernel. Preserve accessible state and power until all users finish; release resources afterward. Determine the ordering from the actual dependencies, including in-flight callbacks and runtime PM, instead of applying one universal function sequence. Cancelling work without stopping racing enqueues can leave a use-after-free or powered-off-device access.

## Implement and establish acceptance

Deliver the coherent source change: driver/subsystem code, Kconfig/Makefile, binding/DTS, and relevant image-layer/build configuration as required by the request. Include unwind/recovery paths and ABI/documentation changes where needed. For a diagnosis-only request, tie each proposed cause to a discriminating source/log/live-state observation.

Use the project's build and scoped kernel/DT checks that are available. If target operations are authorized and supported, test relevant bind/unbind/rebind, failed probe, runtime suspend/resume, repeated traffic and removal with pending work. State which checks were actually run and which require hardware. A host test, module build or clean boot alone cannot prove lifecycle race freedom or physical timing.

Official references: [devres](https://docs.kernel.org/driver-api/driver-model/devres.html), [workqueues](https://docs.kernel.org/core-api/workqueue.html), [DT schema checks](https://docs.kernel.org/devicetree/bindings/writing-schema.html), and [DMA mapping](https://docs.kernel.org/core-api/dma-api-howto.html). Match them to the pinned project version.
