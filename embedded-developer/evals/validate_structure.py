"""Development check; requires PyYAML and does not run hardware/toolchains."""
import json
from pathlib import Path
import re
import sys
import yaml

root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
body = (root / 'SKILL.md').read_text(encoding='utf-8')
metadata = yaml.safe_load(body.split('---', 2)[1])
assert metadata['name'] == root.name or root.name == 'candidate'
assert metadata['name'] == 'embedded-developer'
assert re.fullmatch(r'\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?', str(metadata['metadata']['version']))
ui = yaml.safe_load((root / 'agents/openai.yaml').read_text(encoding='utf-8'))
assert 25 <= len(ui['interface']['short_description']) <= 64
assert '$embedded-developer' in ui['interface']['default_prompt']
assert ui.get('policy', {}).get('allow_implicit_invocation', True)
reachable = set()
links = 0
documents = [root / 'SKILL.md', *sorted((root / 'references').glob('*.md'))]
for path in documents:
    content = path.read_text(encoding='utf-8')
    assert '[TODO:' not in content and '$ARGUMENTS' not in content
    for target in re.findall(r'\]\(([^)]+)\)', content):
        if target.startswith(('https://', 'http://', '#')):
            continue
        destination = (path.parent / target.split('#', 1)[0]).resolve()
        assert destination.is_relative_to(root) and destination.is_file(), (path, target)
        reachable.add(destination)
        links += 1
assert set((root / 'references').glob('*.md')) <= reachable
cases = json.loads((root / 'evals/cases.json').read_text(encoding='utf-8'))
assert len({case['id'] for case in cases}) == len(cases)
for case in cases:
    assert ('prompt' in case) != ('prompt_file' in case)
    if 'prompt_file' in case:
        path = (root / 'evals' / case['prompt_file']).resolve()
        assert path.is_relative_to(root / 'evals') and path.is_file()
print(json.dumps({'version':metadata['metadata']['version'], 'runtime_references':len(documents)-1, 'valid_internal_links':links, 'entrypoint_words':len(body.split()), 'cases':len(cases)}, indent=2))
