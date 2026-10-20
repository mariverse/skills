"""Offline regression tests for evaluation evidence handling (not model tasks)."""
from pathlib import Path
import json
import tempfile
import unittest

from run_sessions import inspect_trace, runtime_sha, sha


class RunnerEvidenceTests(unittest.TestCase):
    def test_json_filter_metadata_change_is_runtime_drift(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root/'agents').mkdir()
            (root/'references').mkdir()
            (root/'SKILL.md').write_text('# Embedded Developer\n', encoding='utf-8')
            (root/'agents/openai.yaml').write_text('interface: {}\n', encoding='utf-8')
            cache = root/'references/szlcsc-filter-schema.json'
            cache.write_text('{"field":"old"}\n', encoding='utf-8')
            snapshot = runtime_sha(root)
            cache.write_text('{"field":"new"}\n', encoding='utf-8')
            self.assertNotEqual(runtime_sha(root), snapshot)

    def test_script_change_invalidates_runtime_fingerprint(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root/'agents').mkdir()
            (root/'references').mkdir()
            (root/'scripts').mkdir()
            (root/'SKILL.md').write_text('# Embedded Developer\n', encoding='utf-8')
            (root/'agents/openai.yaml').write_text('interface: {}\n', encoding='utf-8')
            script = root/'scripts/lcsc.mjs'
            script.write_text('before\n', encoding='utf-8')
            snapshot = runtime_sha(root)
            script.write_text('after\n', encoding='utf-8')
            self.assertNotEqual(runtime_sha(root), snapshot)

    def test_reference_change_is_drift_even_with_unchanged_entrypoint(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root/'agents').mkdir()
            (root/'references').mkdir()
            (root/'SKILL.md').write_text('# Embedded Developer\n', encoding='utf-8')
            (root/'agents/openai.yaml').write_text('interface: {}\n', encoding='utf-8')
            reference = root/'references/domain.md'
            reference.write_text('before\n', encoding='utf-8')
            core_before = sha(root/'SKILL.md')
            snapshot = runtime_sha(root)
            reference.write_text('after\n', encoding='utf-8')
            self.assertEqual(sha(root/'SKILL.md'), core_before)
            self.assertNotEqual(runtime_sha(root), snapshot)
            reference.write_text('before\n', encoding='utf-8')
            self.assertEqual(runtime_sha(root), snapshot)

    def observe(self, command, output, exit_code=0):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)/'trace.jsonl'
            event = {'type':'item.completed','item':{'type':'command_execution','command':command,'exit_code':exit_code,'aggregated_output':output}}
            path.write_text(json.dumps(event)+'\n', encoding='utf-8')
            return inspect_trace(path)

    def test_known_sandbox_helper_error_is_environment_not_a_read(self):
        # The message was observed in the baseline nested CLI experiment.
        result = self.observe("Get-Content 'C:/test/embedded-developer/SKILL.md'", 'Failed to create unified exec process: helper_unknown_error: setup refresh had errors', -1)
        self.assertTrue(result['environment_blocked'])
        self.assertTrue(result['core_attempted'])
        self.assertFalse(result['core_read'])

    def test_header_alone_in_unrelated_read_does_not_prove_invocation(self):
        self.assertFalse(self.observe("Get-Content 'unrelated.md'", '# Embedded Developer\n')['core_read'])
        self.assertTrue(self.observe("Get-Content 'C:/test/embedded-developer/SKILL.md'", '# Embedded Developer\n')['core_read'])

    def test_failed_command_never_counts_as_successful_core_read(self):
        result = self.observe("Get-Content 'C:/test/embedded-developer/SKILL.md'", '# Embedded Developer\n', 1)
        self.assertTrue(result['core_attempted'])
        self.assertFalse(result['core_read'])


if __name__ == '__main__':
    unittest.main(verbosity=2)
