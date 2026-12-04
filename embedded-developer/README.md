---
version: "1.0.2"
changelog:
  - "1.0.2 - Document installation from the skills repository."
  - "1.0.1 - Link the C and C++ API comment guidelines."
  - "1.0.0 - Start tracking document revisions and link the writing guidelines."
---

# embedded-developer

Reusable Codex skill for embedded device and hardware-system engineering.

It covers system architecture, MCU and component selection, sensors and analog, peripherals, power and battery budgets, board bring-up, RTOS behavior, embedded Linux/BSP work, validation, and device-facing host tools.

Writing guidelines cover [serial diagnostics and development Markdown](SKILL.md#serial-diagnostics-and-development-markdown) and [C and C++ API comments](SKILL.md#c-and-c-api-comments).

## Defaults

When a task, project, or approved-supplier rule does not specify otherwise, the skill:

- searches domestic `szlcsc.com` first;
- prefers mainland-China brands and trusts the storefront's region classification for initial sourcing;
- prefers hand-solderable SMD packages when they fit the electrical and thermal constraints;
- leaves temperature grade and TCR/drift requirements unspecified unless operating conditions require them;
- treats the original manufacturer's current documents as the authority for final component decisions;
- keeps the community `lcsc-mcp-server-node` route optional for international or supplementary lookup.

## Installation

Clone `https://github.com/mariverse/skills.git`, then copy its `embedded-developer/` directory into your local Codex skills directory. Invoke it explicitly with `$embedded-developer` or let normal skill discovery select it.

The core skill has no MCP dependency. Read `references/sourcing.md` and `references/szlcsc-parameters.md` for domestic category-first selection. Configure `local/lcsc-mcp.json` only when the optional LCSC bridge is available in the host environment.

## Evidence boundary

Marketplace filters, stock, prices, product parameters, brand codes, and hosted document links support procurement discovery and initial screening. A final candidate still requires the exact manufacturer's datasheet, required reference design/application notes, errata, fit conclusion, and unresolved-risk record.

The `evals/` directory contains maintenance tests and versioned evaluation evidence. Runtime references are linked from `SKILL.md` and use progressive disclosure.
