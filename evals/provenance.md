# Maintenance provenance

This personal local skill was created on 2026-10-16 after comparing the following repositories. Their code/templates were not imported; official device/platform documentation remains the authority.

| Candidate | Reviewed repository commit |
| --- | --- |
| Jeffallan/claude-skills, skills/embedded-systems | be8783ecda6f679936a9e70749bceee7c29a8893 |
| travisjneuman/.claude, skills/agent-embedded-developer | a9d4c617e057cf76560184e6017f62d584b579cf |
| mohitmishra786/low-level-dev-skills | bdc58472fa9f309ed1b3f7d985a0d8e9bd8f4608 |

The LCSC/立创商城 default is an explicit standing preference of this user, confirmed on 2026-10-16 and clarified on 2026-10-19: domestic `szlcsc.com` first, its mainland-brand filters when available, mainland-China brands preferred, hand-solderable SMD packages preferred, and no default temperature-grade or drift-coefficient filter unless the user states operating conditions. A task/project's approved sources override these defaults. Manufacturer limits, stability and real heat dissipation still apply. This is personal configuration, not a claim about every user's procurement needs.

The 2026-10-19 live LDO selection regression is stored under `evals/results/v1.2.1/`. It found one procurement candidate but kept it pending because the original-manufacturer PDF was not locally retrievable and the storefront full MPN did not match the manufacturer order code found during the lookup. This is a dated online observation, not a stable inventory or price guarantee.

The follow-up 2026-10-19 regression is stored under `evals/results/v1.2.3/`. It met the three-item breadth benchmark using the domestic `国产品牌` storefront filter, then rejected or kept pending candidates according to exact manufacturer evidence and thermal analysis. At that revision, the community `lcsc-mcp-server-node` reference had been reviewed from repository snapshot `8f654e50fa075def348af41603de584c6dfbaa5e` but was not yet installed or configured.

For v1.3.0 on 2026-10-19, the user explicitly authorized local installation/execution. That same upstream revision was cloned into a separate workspace directory, installed using the lockfile with lifecycle scripts disabled, built and exercised through the real stdio MCP SDK. The upstream source was kept unchanged. The skill adds an independently written thin client and optional ignored machine-local path; it vendors no upstream source or node_modules and does not register global MCP configuration. Dated observations, exact fingerprints and independent evaluation are recorded under `evals/results/v1.3.0/`. Bundled OpenAI skill-creator instructions were read again on 2026-10-19; a live fetch of the public guidance page failed TLS authentication, so no newly fetched website text is claimed for that date.

For v1.3.1 on 2026-10-19, the built-in-browser probe verified domestic multi-value filtering and catalog metadata. `brandIdFilter` and `standardFilter` use `$`-separated values on the tested category endpoint; comma-separated values returned a successful empty response. The MLCC aggregation mapped CCTC/FH/FOJAN/LEACAP to 11714/63/13046/17158, and the observed leaf catalog IDs were MLCC 313 and LDO 387. The user accepts WSON/DFN hand soldering, so the package policy was refined to allow them after footprint, exposed-pad and thermal/rework checks while continuing to deprioritize BGA/WLCSP. These are dated routing observations, not a guarantee that catalog IDs or undocumented endpoints will remain stable.

For v1.3.2 on 2026-10-19, the built-in-browser directory page DOM was used to enumerate the common electronic-component catalog tree. The Skill's catalog reference now includes parent and frequently used child IDs for passives, diodes/protection, power and analog ICs, MCU/memory/logic, sensors/optoelectronics, clocks/interfaces, isolation and filtering. Connectors, mechanical products, tools, office goods and consumables remain outside this routing map. The directory snapshot is navigation evidence; it does not replace revalidation of changed links or the manufacturer-document gate.

Authoring basis: the local OpenAI skill-creator instructions and [OpenAI's skill guidance](https://developers.openai.com/plugins/build/skills): outcome-focused instructions, precise triggering, progressive disclosure, proportionate specificity, isolated behavioral evaluation and evidence-based revision. Guidance was consulted on 2026-10-16. There is no dependency on the creator/reviewer skills at runtime.

`v1.0.0` preserves the pre-tuning baseline. Review files record independent static judgments; runtime results separately record actual file reads, execution and held-out functional results. Scores are reviewer judgments, not measured global success probabilities. Keep prompts and scoring rules with results so a future version can be compared on the same cases; add unseen cases rather than optimizing solely for the known suite.
