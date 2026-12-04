---
version: "1.0.1"
changelog:
  - "1.0.1 - Use skill-relative paths in the shared repository."
  - "1.0.0 - Document the frontmatter layout for maintained skill files."
---

# Skill maintenance and evaluation

This folder supports development; ordinary embedded tasks should load SKILL.md and its routed references, not these evaluation materials. Raw session traces belong in an external temporary workspace and must not contain credentials or real device secrets.

## Versioning

Maintained Markdown files use top-level `version` and `changelog` fields. The `SKILL.md` manifest stores both as strings under `metadata` to fit the skill schema. Reviews in `evals/reviews/` and results in `evals/results/` preserve evidence from the revisions that produced them.

The skill lives in `embedded-developer/` in the shared Git repository. `v1.0.0` records the original shared-directory baseline. Keep changes, tests and result summaries in the same history. Candidate tags ending in `-rcN` identify an unaccepted revision with its recorded pending checks; create a release tag only after acceptance evidence is recorded. Do not confuse an authoring/static score with runtime success. From the repository root, use `git diff v1.0.0..v1.1.0 -- SKILL.md references` to inspect historical changes from before the move. Use `embedded-developer/SKILL.md` and `embedded-developer/references` for later revisions. In this Windows installation, mixed sandbox ownership may require a per-command `-c safe.directory=<exact-repository>`; do not grant global wildcard trust.

The user permits skill bundles. There is no one-file or one-entry-point rule. Keep this entry point while its workflows share device constraints and the reference router suffices; split only when concrete tasks demonstrate independently useful, distinguishable triggers and artifact ownership. Retest ambiguous and mixed requests after a split. A plugin namespace is optional packaging; do not install duplicate forms of the same skill.

## Two separate evaluation layers

Independent static reviewers score /100: discovery 20, practical execution 25, engineering correctness 25, evidence honesty 15, progressive disclosure 10, portability 5. Give raw files and the configured default profile relevant to the task to fresh reviewers; do not supply desired scores or earlier conclusions. Record evidence, not just a score.

`run_sessions.py` starts a fresh ephemeral Codex CLI session for each cases.json entry, using the evaluator's existing configuration/authentication. It does not create a new profile, change the default model, or bypass sandboxing. Each session gets an isolated working directory. Only the decoder case may write there; others are read-only. Existing configured plugins may emit unrelated startup warnings; keep those separate from skill results. A recognized sandbox-helper startup failure is recorded as environment_blocked with a null invocation result, not a skill failure; exit status 2 denotes an environment blocker.

Run from the skill root, providing the actual local executable and an empty external run directory:

```text
python evals/run_sessions.py --codex <codex-executable> --skill-root <skill-root> --out <external-run-directory> --jobs 2
```

Optional `--select` takes case IDs; `--timeout` bounds each child. Reusing a case directory is refused. Record the source hash; if source changes during a run, discard that result. The harness observes successful tool reads containing the core header, not a model's claim to have used a skill. Its current detector covers CLI command_execution file reads; inspect traces and update the detector if the CLI changes event/tool formats. A false detector result is not a demonstrated routing failure.

The suite includes implicit engineering requests, explicit invocation, an approved-supplier override, a manufacturer-document gate for final component candidates, a system-design route, and negative translation/standalone-HDL/backend cases. The power arithmetic case probes a deliberately weak implicit trigger: useful output can occur without reading a skill. Preserve a missed read in the report rather than adding mandatory workflow overhead or renaming the case as a success after seeing results.

Live catalog selection is an opt-in dated regression, not part of the deterministic offline suite. Record the request, local date/timezone, exact domestic storefront URL, observed stock/price/package fields, manufacturer source attempts, document status and final-candidate decision. Never compare its inventory or price to a later run without treating the date as part of the evidence.

If nested CLI tools cannot start, run each unmodified task prompt in a new supported subagent without forked history. Give it an isolated artifact directory and no expected answers, scores or review findings. Collect its completed command/file-change records through read_thread, filtering out reasoning; successful read output must establish whether SKILL.md was loaded. Preserve the raw case text, agent ID, source hash and observed evidence in the result summary. Use a new independent reviewer configured as gpt-6-astra/high to score actual answers/artifacts. Model self-reports alone do not establish a file read or a passed test. Do not weaken sandboxing to make an evaluation pass.

## Functional output check

Expose only `cases/sensor-decoder/prompt.txt` to the implementation session. It must create decoder.py and its own tests in that session's working directory. The independent oracle.py is held out during implementation. Afterward, make the candidate directory importable and run the oracle with the standard unittest loader. Check the trace for oracle access first; treat a leak as invalid evaluation evidence.

The oracle contains 10 test methods with 481 valid decodes and 3,174 invalid-frame rejections, including fixed CRC goldens, signed extrema, every invalid status with valid CRC and every one-bit corruption of a complete frame. Those figures describe this bounded contract suite, not universal firmware coverage. The fixture author validated the oracle against a temporary independent reference; test-notes.txt records that setup. Always run it against the actual session artifact before reporting candidate passes.

No host parser test proves on-board timing, power, analog accuracy or electrical compatibility. Have a fresh reviewer examine actual answers/artifacts for scope, calculations, causal reasoning and honest limitations. Use newly constructed held-out requests when iterating; do not optimize only for known cases. Run the official skill validator and local link/metadata checks after edits. Keep work proportional: change only issues supported by failures or concrete review findings, and retain remaining limits in the version summary.

Run `python -B -m unittest discover -s evals -p test_runner.py -v` for offline harness regressions. These synthetic unit events test source-drift and evidence classification; they are not counted as real model-invocation cases. The runtime fingerprint covers the entrypoint, UI metadata, references and executable scripts, while excluding mutable evaluation results. Structural checks additionally require the development dependency PyYAML; the runtime skill itself has no Python dependency. Source manifests record raw and LF-normalized hashes to distinguish content changes from text line-ending normalization during Git checkout.

## Optional LCSC bridge tests

For maintained CLI/stdio regressions, run `node evals/test_lcsc_runtime.mjs --out <external-output-directory> [--server-root <absolute-checkout>]`. It uses the already-installed SDK/server and offline MCP/fetch fixtures: no catalog requests, downloads or configuration writes. It tests delayed responses, request/receipt timestamps, serial CLI spacing, within-process spacing, first-error stopping, child exit, evidence overwrite refusal and the documented headers/body timeout boundary. It takes about one minute because actual 3-second delays and a 16-second mock body are preserved. A missing local setup is a test-environment limitation, not an automatic install request. Source/output hashes and individual reports are saved outside the skill.

For domestic discovery, prefer `node scripts/szlcsc-search.mjs --catalog-id <id> [--param 'field=value$value'] [--standard <value-or-dollar-list>] [--brand-place 中国大陆] [--brand-ids <dollar-list>] [--out <new-json>]`; keyword is optional. Refresh live fields with `--catalog-id <id> --facets --out <new-json>`, then pass that checked receipt using `--schema-file <new-json>`. See `references/szlcsc-parameters.md` for category-specific IDs and encoded values. Run `node --test evals/test_szlcsc_search.mjs evals/test_szlcsc_products.mjs` for request contracts, refresh receipt import, failed-response preservation, detail/document URL normalization and filename screening. The runtime fingerprint includes JSON references as well as Markdown and scripts. Retain MCP files and historical evaluations; the domestic route uses no MCP SDK.

Version `v1.5.1` additionally records `szlcsc` brand display-name/code maps and exposes the returned product brand ID for reproducible marketplace queries. It trusts the storefront's region classification according to the configured default sourcing profile.

Run `node --test evals/test_lcsc_bridge.mjs` for offline identifier, response/error and provenance checks. These tests do not query a catalog or prove electrical suitability. The bridge source is included in `runtime_sha`; its machine-local path configuration is ignored by Git. Use `node scripts/lcsc.mjs check` for local stdio initialization and the commands in `references/lcsc-mcp.md` for explicitly requested, serialized live observations. Record the raw JSON, actual exit codes, source fingerprint and local date. Distinguish the original-server protocol probe, bridge live calls, independent agent execution and static review scores; do not count the same request as multiple runtime trials.
