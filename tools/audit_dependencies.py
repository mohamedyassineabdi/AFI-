"""Query OSV for explicitly inventoried versions; no files or secrets uploaded."""
import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = [('jquery', '3.8.0'), ('leaflet', '1.8.0'), ('ion-rangeslider', '2.3.1'),
      ('datatables.net', '1.13.1'), ('datatables.net-responsive', '2.4.0'),
      ('datatables.net-searchbuilder', '1.4.0')]

def entries():
    python = []
    for line in (ROOT / 'requirements-lock.txt').read_text(encoding='utf-8').splitlines():
        match = re.fullmatch(r'([A-Za-z0-9_.-]+)==([A-Za-z0-9_.+-]+)', line.strip())
        if match:
            python.append((match.group(1), match.group(2), 'PyPI'))
    return python + [(name, version, 'npm') for name, version in JS]

def main():
    packages = entries()
    query = {'queries': [{'package': {'name': n, 'ecosystem': e}, 'version': v}
                         for n, v, e in packages]}
    request = urllib.request.Request('https://api.osv.dev/v1/querybatch',
        data=json.dumps(query).encode(), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            results = json.load(response)['results']
        if len(results) != len(packages):
            raise ValueError('Incomplete OSV response')
    except (OSError, ValueError, KeyError) as exc:
        print('Dependency audit unavailable:', exc, file=sys.stderr)
        return 2
    findings = 0
    for (name, version, ecosystem), result in zip(packages, results):
        ids = sorted(v['id'] for v in result.get('vulns', []))
        findings += len(ids)
        print(f"{ecosystem} {name} {version}: {', '.join(ids) if ids else 'no reported advisory'}")
    print('Only explicitly listed versions were checked; this is not a full SBOM or license review.')
    return 1 if findings else 0

if __name__ == '__main__':
    sys.exit(main())
