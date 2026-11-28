import sys
import unittest
import threading
import urllib.request
import urllib.error
import json
import gzip
from http.server import ThreadingHTTPServer
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'redesign'))
import catalog

class CatalogTests(unittest.TestCase):
    def test_snapshot_is_marked_and_complete(self):
        data = catalog.find_lots({})
        self.assertEqual(data['total'], 720)
        self.assertTrue(data['provenance']['instantane'])
        self.assertIsNone(data['provenance']['date_mise_a_jour_metier'])
        self.assertLessEqual(len(data['elements']), 30)

    def test_search_filters_and_pagination(self):
        result = catalog.find_lots({'q': ['sousse'], 'surface_min': ['1000'], 'page': ['1']})
        self.assertGreater(result['total'], 0)
        self.assertTrue(all('sousse' in (x['zone']+' '+x['gouvernorat']).lower() and x['superficie_m2'] >= 1000 for x in result['elements']))
        self.assertEqual(catalog.find_lots({'q':['zzzz-invalid']})['total'], 0)
        zone = catalog.find_lots({'zone_id':['930607']})
        self.assertGreater(zone['total'], 0)
        self.assertTrue(all(x['zone_id']=='930607' for x in zone['elements']))
        self.assertEqual(zone['zone_ids'], ['930607'])
        prices = catalog.find_lots({'prix_max':['50']})
        self.assertGreater(prices['total'], 0)
        self.assertTrue(all(x['prix_dt_m2'] is not None and x['prix_dt_m2'] <= 50 for x in prices['elements']))
        arabic = catalog.find_lots({'q':['أريانة المطار']})
        self.assertGreater(arabic['total'], 0)
        self.assertTrue(all('أريانة' in x['zone_ar'] for x in arabic['elements']))

    def test_invalid_query_is_rejected(self):
        for query in ({'page':['-1']}, {'surface_min':['-3']}, {'surface_min':['nan']}, {'prix_max':['inf']}, {'statut':['bogus']}, {'zone_id':['bad']}, {'prix_max':['-1']}, {'q':['x'*101]}):
            with self.subTest(query=query), self.assertRaises(ValueError):
                catalog.find_lots(query)

    def test_unknown_geometry_not_empty_geometry(self):
        with self.assertRaises(KeyError): catalog.get_geometry('not-an-id')
        self.assertEqual(catalog.get_geometry('931705')['etat'], 'vide')

    def test_read_only_http_api(self):
        from server import Handler
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True); thread.start()
        base = 'http://127.0.0.1:' + str(server.server_port)
        try:
            with urllib.request.urlopen(base + '/api/terrains?q=sousse', timeout=10) as response:
                result = json.load(response)
                self.assertTrue(result['provenance']['instantane'])
                self.assertGreater(result['total'], 0)
                self.assertIn("script-src 'self'", response.headers['Content-Security-Policy'])
            with urllib.request.urlopen(base + '/gis-assets/_vendor/tile.openstreetmap.org/1/0/0.png', timeout=10) as response:
                self.assertEqual(response.headers['Content-Type'], 'image/png')
                self.assertTrue(response.read().startswith(b'\x89PNG'))
            leaflet = '/gis-assets/_vendor/unpkg.com/leaflet@1.8.0/dist/leaflet.js'
            req = urllib.request.Request(base + leaflet, headers={'Accept-Encoding': 'gzip'})
            with urllib.request.urlopen(req, timeout=10) as response:
                self.assertEqual(response.headers['Content-Encoding'], 'gzip')
                self.assertEqual(gzip.decompress(response.read()), (Path(__file__).resolve().parents[1] / 'gis/public/_vendor/unpkg.com/leaflet@1.8.0/dist/leaflet.js').read_bytes())
            for route, code in [('/api/terrains?page=-1', 400), ('/api/terrain/invalid', 404), ('/%2e%2e/catalog.py', 404), ('/gis-assets/%2e%2e/catalog.py', 404)]:
                with self.assertRaises(urllib.error.HTTPError) as e: urllib.request.urlopen(base + route, timeout=10)
                self.assertEqual(e.exception.code, code)
            with self.assertRaises(urllib.error.HTTPError) as e:
                urllib.request.urlopen(urllib.request.Request(base + '/api/terrains', data=b''), timeout=10)
            self.assertEqual(e.exception.code, 405)
        finally:
            server.shutdown(); server.server_close(); thread.join()

if __name__ == '__main__': unittest.main()
