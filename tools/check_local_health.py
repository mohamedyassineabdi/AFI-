"""Read-only health check for the local AFI redesign, not production monitoring."""
import argparse
import json
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def fetch(base, route):
    request = urllib.request.Request(base + route, headers={'Accept': 'application/json' if route.startswith('/api/') else 'text/html'})
    with urllib.request.urlopen(request, timeout=5) as response:
        body = response.read(2_000_001)
        if len(body) > 2_000_000:
            raise ValueError('réponse trop volumineuse')
        return body


def inspect(port):
    report = {'status': 'ok', 'checked_at_utc': datetime.now(timezone.utc).isoformat(),
              'checks': {}, 'business_updated_at': None,
              'notice': 'Instantané local non officiel ; fraîcheur métier non vérifiée.'}
    base = f'http://127.0.0.1:{port}'
    try:
        page = fetch(base, '/')
        if b'<html' not in page.lower():
            raise ValueError('réponse HTML attendue')
        report['checks']['site'] = 'ok'
        zones = json.loads(fetch(base, '/api/zones'))['elements']
        lots = json.loads(fetch(base, '/api/terrains?page=1'))
        if not isinstance(zones, list) or not zones or not isinstance(lots['total'], int) or lots['total'] < 0 or not isinstance(lots['elements'], list):
            raise ValueError('structure API inattendue')
        provenance = lots['provenance']
        if provenance.get('instantane') is not True:
            raise ValueError('provenance de capture absente')
        report['business_updated_at'] = provenance.get('date_mise_a_jour_metier')
        report['checks']['api'] = 'ok'
        report['zone_count'] = len(zones)
        report['lot_count'] = lots['total']
        raw_zones = json.loads((ROOT / 'gis/data/zones.json').read_text(encoding='utf-8'))
        raw_lots = json.loads((ROOT / 'gis/data/plots.json').read_text(encoding='utf-8'))
        zone_ids = [str(z['ZONE_ID']) for z in raw_zones]
        lot_ids = [str(lot['LOT_ID']) for lot in raw_lots]
        known_zones = set(zone_ids)
        if not zone_ids or not lot_ids or len(zone_ids) != len(known_zones) or len(lot_ids) != len(set(lot_ids)) or any(str(lot['ZONE_ID']) not in known_zones for lot in raw_lots):
            raise ValueError('identifiants ou références du catalogue incohérents')
        report['checks']['snapshot_integrity'] = 'ok'
    except (OSError, ValueError, KeyError, TypeError, json.JSONDecodeError) as exc:
        report['status'] = 'error'
        report['error'] = str(exc)
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8002)
    parser.add_argument('--json', action='store_true')
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error('port hors limites')
    report = inspect(args.port)
    if args.json:
        print(json.dumps(report, ensure_ascii=True))
    else:
        print('État :', report['status'])
        for name, status in report['checks'].items():
            print(f'{name}: {status}')
        if report['status'] == 'error':
            print('Erreur :', report['error'])
        else:
            print(f"Zones : {report['zone_count']} ; terrains : {report['lot_count']}")
        print(report['notice'])
    return 0 if report['status'] == 'ok' else 1


if __name__ == '__main__':
    sys.exit(main())
