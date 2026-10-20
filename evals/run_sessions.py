"""Run fresh CLI sessions; score observable file reads, not self-reported skill use."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import subprocess
import time


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def runtime_sha(root: Path) -> str:
    paths = [root / 'SKILL.md', root / 'agents/openai.yaml', *sorted(p for p in (root / 'references').rglob('*') if p.is_file()), *sorted(p for p in (root / 'scripts').rglob('*') if p.is_file())]
    records = [{'path':p.relative_to(root).as_posix(), 'sha256':sha(p)} for p in paths]
    return hashlib.sha256(json.dumps(records, sort_keys=True, separators=(',', ':')).encode('utf-8')).hexdigest()


def inspect_trace(path: Path) -> dict:
    events = []
    parse_errors = 0
    for line in path.read_text(encoding="utf-8-sig", errors="replace").splitlines():
        try:
            events.append(json.loads(line))
        except json.JSONDecodeError:
            parse_errors += 1
    reads = []
    attempts = []
    infrastructure_errors = []
    for event in events:
        if event.get("type") != "item.completed":
            continue
        item = event.get("item", {})
        command = item.get("command", "")
        output = item.get("aggregated_output", "")
        if item.get("type") == "command_execution":
            if "embedded-developer" in command and "SKILL.md" in command:
                attempts.append({"command": command, "exit_code": item.get("exit_code")})
            if "helper_unknown_error: setup refresh had errors" in output:
                infrastructure_errors.append(output)
        if item.get("type") == "command_execution" and item.get("exit_code") == 0:
            if re.search(r"Get-Content|\bcat\b|\btype\b|read_text|readFile|open\(", command, re.I):
                reads.append({"command": command, "core_header_seen": "# Embedded Developer" in output and 'embedded-developer' in command and 'SKILL.md' in command, "output_bytes": len(output.encode("utf-8"))})
    return {"turn_completed": any(e.get("type") == "turn.completed" for e in events), "core_read": any(r["core_header_seen"] for r in reads), "core_attempted": bool(attempts), "environment_blocked": bool(infrastructure_errors), "core_attempts": attempts, "oracle_read": any("oracle.py" in r["command"] for r in reads), "read_evidence": reads, "json_parse_errors": parse_errors}


def run_case(case: dict, args, suite_root: Path, before_sha: str) -> dict:
    destination = args.out.resolve() / case["id"]
    destination.mkdir(parents=True, exist_ok=False)
    prompt = case.get("prompt")
    if prompt is None:
        prompt = (suite_root / case["prompt_file"]).read_text(encoding="utf-8-sig")
    (destination / "prompt.txt").write_text(prompt, encoding="utf-8")
    command = [str(args.codex), "exec", "--ephemeral", "--skip-git-repo-check", "--sandbox", case.get("sandbox", "read-only"), "--json", "--cd", str(destination), "--output-last-message", str(destination / "answer.txt"), "-"]
    started = time.monotonic()
    timed_out = False
    with (destination / "trace.jsonl").open("wb") as stdout, (destination / "stderr.txt").open("wb") as stderr:
        try:
            result = subprocess.run(command, input=prompt.encode("utf-8"), stdout=stdout, stderr=stderr, timeout=args.timeout, check=False)
            exit_code = result.returncode
        except subprocess.TimeoutExpired:
            timed_out = True
            exit_code = None
    trace = inspect_trace(destination / "trace.jsonl")
    summary = {"id": case["id"], "expected_core": case["expected_core"], "exit_code": exit_code, "timed_out": timed_out, "seconds": round(time.monotonic()-started, 2), "skill_sha256": before_sha, "runtime_sha256": args.runtime_sha, "source_changed_during_run": runtime_sha(args.skill_root) != args.runtime_sha, **trace}
    summary["invocation_pass"] = not timed_out and exit_code == 0 and trace["turn_completed"] and trace["json_parse_errors"] == 0 and not summary["source_changed_during_run"] and trace["core_read"] == case["expected_core"]
    if summary["environment_blocked"]:
        summary["invocation_pass"] = None
    (destination / "result.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({"id": case["id"], "invocation_pass": summary["invocation_pass"], "core_read": summary["core_read"], "seconds": summary["seconds"]}), flush=True)
    return summary


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--codex", type=Path, required=True)
    parser.add_argument("--skill-root", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--select", nargs="*")
    parser.add_argument("--jobs", type=int, default=2, choices=(1, 2))
    parser.add_argument("--timeout", type=int, default=300)
    args = parser.parse_args()
    suite_root = Path(__file__).resolve().parent
    cases = json.loads((suite_root / "cases.json").read_text(encoding="utf-8"))
    if args.select:
        selected = set(args.select)
        unknown = selected - {c["id"] for c in cases}
        if unknown:
            parser.error(f"Unknown cases: {sorted(unknown)}")
        cases = [c for c in cases if c["id"] in selected]
    before_sha = sha(args.skill_root / "SKILL.md")
    args.runtime_sha = runtime_sha(args.skill_root)
    args.out.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        results = list(pool.map(lambda c: run_case(c, args, suite_root, before_sha), cases))
    report = {"cases": len(results), "invocation_passes": sum(r["invocation_pass"] is True for r in results), "environment_blocked": sum(r["environment_blocked"] for r in results), "skill_sha256": before_sha, "results": results}
    (args.out / "summary.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    return 2 if any(r["environment_blocked"] for r in results) else (0 if all(r["invocation_pass"] for r in results) else 1)


if __name__ == "__main__":
    raise SystemExit(main())
