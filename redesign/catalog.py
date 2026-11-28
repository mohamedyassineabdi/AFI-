"""Read-only catalog backed exclusively by the local, dated GIS snapshot."""
import json
import math
import threading
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / 'gis' / 'data'
PROVENANCE = {'source': 'Copie locale du registre cartographique AFI', 'instantane': True,
              'date_capture_initiale': '2026-11-24', 'date_mise_a_jour_metier': None}
STATUSES = {'1': 'à confirmer', '4': 'enchères'}
PAGE_SIZE = 30
SORTS = {'': None, 'superficie_asc': ('superficie_m2', False), 'superficie_desc': ('superficie_m2', True),
         'prix_asc': ('prix_dt_m2', False), 'prix_desc': ('prix_dt_m2', True)}
_cache = {}
_lock = threading.Lock()


def read(name):
    """Parse a snapshot file once; reload automatically when it changes on disk.

    Callers must treat the returned structure as read-only.
    """
    path = DATA / name
    stat = path.stat()
    stamp = (stat.st_mtime_ns, stat.st_size)
    with _lock:
        hit = _cache.get(name)
    if hit and hit[0] == stamp:
        return hit[1]
    data = json.loads(path.read_text(encoding='utf-8'))
    with _lock:
        _cache[name] = (stamp, data)
    return data


def number(value):
    try:
        result = float(value)
        return result if math.isfinite(result) else None
    except (ValueError, TypeError):
        return None


def get_zones():
    return [{'id': str(z['ZONE_ID']), 'nom': str(z.get('ZONE_NAME_FR') or ''),
             'nom_ar': str(z.get('ZONE_NAME_AR') or ''),
             'gouvernorat': str(z.get('GVT_LIB_FR') or ''),
             'gouvernorat_ar': str(z.get('GVT_LIB_AR') or ''),
             'latitude': number(z.get('ZONE_LAT')), 'longitude': number(z.get('ZONE_LONG'))}
            for z in read('zones.json')]


def _item(lot, zones):
    code = str(lot.get('LOT_ETAPE', ''))
    zone_info = zones.get(str(lot.get('ZONE_ID', '')), {})
    return {'id': str(lot.get('LOT_ID', '')), 'zone_id': str(lot.get('ZONE_ID', '')),
            'zone': str(lot.get('ZONE_NAME_FR') or ''), 'gouvernorat': str(lot.get('GVT_LIB_FR') or ''),
            'zone_ar': zone_info.get('nom_ar', ''), 'gouvernorat_ar': zone_info.get('gouvernorat_ar', ''),
            'numero': str(lot.get('LOT_NUM') or ''),
            'superficie_m2': number(lot.get('LOT_SUP_LOTIS')), 'prix_dt_m2': number(lot.get('ZONE_PRIX')),
            'statut': STATUSES.get(code, 'inconnu'), 'code_statut': code}


def _param(params, name, default=''):
    values = params.get(name, [default])
    if len(values) != 1:
        raise ValueError('Paramètre répété : ' + name)
    return values[0]


def find_lots(params):
    q = _param(params, 'q').strip().casefold()
    if len(q) > 100:
        raise ValueError('Recherche trop longue')
    if any(ord(c) < 32 for c in q):
        raise ValueError('Recherche invalide')
    status = _param(params, 'statut')
    if status not in ('', '1', '4'):
        raise ValueError('Statut invalide')
    zone_id = _param(params, 'zone_id')
    if zone_id and (not zone_id.isascii() or not zone_id.isdigit() or len(zone_id) > 32):
        raise ValueError('Zone invalide')
    sort = _param(params, 'tri')
    if sort not in SORTS:
        raise ValueError('Tri invalide')
    raw_page = _param(params, 'page', '1')
    if not raw_page.isascii() or not raw_page.isdigit() or len(raw_page) > 5:
        raise ValueError('Page invalide')
    page = int(raw_page)
    if page < 1 or page > 10000:
        raise ValueError('Page invalide')
    raw_min = _param(params, 'surface_min')
    minimum = 0 if raw_min == '' else number(raw_min)
    if minimum is None or minimum < 0:
        raise ValueError('Superficie invalide')
    raw_max = _param(params, 'prix_max')
    maximum = None if raw_max == '' else number(raw_max)
    if raw_max and (maximum is None or maximum < 0):
        raise ValueError('Prix invalide')

    zones = {z['id']: z for z in get_zones()}
    result = []
    for lot in read('plots.json'):
        if zone_id and str(lot.get('ZONE_ID', '')) != zone_id:
            continue
        item = _item(lot, zones)
        haystack = ' '.join((item['zone'], item['gouvernorat'], item['zone_ar'], item['gouvernorat_ar'], item['numero']))
        if q not in haystack.casefold():
            continue
        if status and status != item['code_statut']:
            continue
        if minimum and (item['superficie_m2'] is None or item['superficie_m2'] < minimum):
            continue
        if maximum is not None and (item['prix_dt_m2'] is None or item['prix_dt_m2'] > maximum):
            continue
        result.append(item)
    if SORTS[sort]:
        field, descending = SORTS[sort]
        known = sorted((x for x in result if x[field] is not None), key=lambda x: x[field], reverse=descending)
        result = known + [x for x in result if x[field] is None]  # missing values always last
    start = (page - 1) * PAGE_SIZE
    return {'elements': result[start:start + PAGE_SIZE], 'total': len(result), 'page': page,
            'par_page': PAGE_SIZE, 'tri': sort,
            'zone_ids': sorted({lot['zone_id'] for lot in result}),
            'pages': max(1, math.ceil(len(result) / PAGE_SIZE)), 'provenance': PROVENANCE}


def get_lot(lot_id):
    if not lot_id.isascii() or not lot_id.isdigit() or len(lot_id) > 32:
        raise KeyError(lot_id)
    for lot in read('plots.json'):
        if str(lot.get('LOT_ID')) == lot_id:
            return _item(lot, {z['id']: z for z in get_zones()})
    raise KeyError(lot_id)


def get_geometry(zone_id):
    if not zone_id.isascii() or not zone_id.isdigit() or zone_id not in {z['id'] for z in get_zones()}:
        raise KeyError(zone_id)
    path = DATA / ('geometry_' + zone_id + '.json')
    if not path.exists():
        return {'etat': 'indisponible', 'geojson': None, 'provenance': PROVENANCE}
    geo = read(path.name)
    return {'etat': 'disponible' if geo.get('features') else 'vide', 'geojson': geo, 'provenance': PROVENANCE}
