"""Hardening shared by the three local servers (local_http.py) and the catalog sort option."""
import gzip
import http.client
import json
import sys
import threading
import unittest
from http.server import ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / 'redesign'))
import catalog  # noqa: E402
import local_http  # noqa: E402


def load_handler(directory, name):
    """Import <directory>/server.py under a unique module name (both files are called server.py)."""
    import importlib.util
    spec = importlib.util.spec_from_file_location(name, ROOT / directory / 'server.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.Handler


class Server:
    def __init__(self, handler):
        self.httpd = ThreadingHTTPServer(('127.0.0.1', 0), handler)
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)

    def __enter__(self):
        self.thread.start()
        return self

    def __exit__(self, *exc):
        self.httpd.shutdown(); self.httpd.server_close(); self.thread.join()

    def request(self, method, path, headers=None, body=None):
        conn = http.client.HTTPConnection('127.0.0.1', self.httpd.server_port, timeout=10)
        conn.request(method, path, body=body, headers=headers or {})
        response = conn.getresponse()
        data = response.read()
        conn.close()
        return response, data


class HelperTests(unittest.TestCase):
    def test_host_allow_list(self):
        for good in ('127.0.0.1:8002', 'localhost:8001', 'LOCALHOST', '[::1]:8000', '127.0.0.1'):
            self.assertTrue(local_http.host_allowed(good), good)
        for bad in ('', 'evil.example:8002', '127.0.0.1.evil.example', 'localhost.evil.example:80', '[::2]:8000'):
            self.assertFalse(local_http.host_allowed(bad), bad)

    def test_accept_gzip_parsing(self):
        self.assertTrue(local_http.accepts_gzip('gzip, deflate, br'))
        self.assertTrue(local_http.accepts_gzip('br;q=1, gzip;q=0.5'))
        self.assertFalse(local_http.accepts_gzip('gzip;q=0'))
        self.assertFalse(local_http.accepts_gzip(''))


class ServerHardeningTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.redesign = load_handler('redesign', 'redesign_server')
        cls.gis = load_handler('gis', 'gis_server')

    def test_dns_rebinding_host_is_refused(self):
        for handler in (self.redesign, self.gis):
            with self.subTest(handler=handler.__module__), Server(handler) as server:
                response, _ = server.request('GET', '/', {'Host': 'attacker.example:8002'})
                self.assertEqual(response.status, 421)

    def test_security_headers_and_anonymous_server(self):
        with Server(self.redesign) as server:
            response, _ = server.request('GET', '/api/zones')
            self.assertEqual(response.status, 200)
            csp = response.getheader('Content-Security-Policy')
            self.assertIn("style-src 'self';", csp)
            self.assertNotIn('unsafe-inline', csp)
            self.assertEqual(response.getheader('X-Frame-Options'), 'DENY')
            self.assertEqual(response.getheader('Cross-Origin-Opener-Policy'), 'same-origin')
            self.assertEqual(response.getheader('Cross-Origin-Resource-Policy'), 'same-origin')
            self.assertIn('camera=()', response.getheader('Permissions-Policy'))
            self.assertEqual(response.getheader('Cache-Control'), 'no-store')
            self.assertNotIn('Python', response.getheader('Server'))

    def test_no_directory_listing(self):
        with Server(self.redesign) as server:
            for path in ('/animation/', '/animation/construction/desktop/', '/gis-assets/_vendor/'):
                response, body = server.request('GET', path)
                self.assertEqual(response.status, 404, path)
                self.assertNotIn(b'Directory listing', body)
        with Server(self.gis) as server:
            response, _ = server.request('GET', '/_vendor/')
            self.assertEqual(response.status, 404)

    def test_gzip_and_caching_for_static_and_api(self):
        with Server(self.redesign) as server:
            response, body = server.request('GET', '/app.js', {'Accept-Encoding': 'gzip'})
            self.assertEqual(response.getheader('Content-Encoding'), 'gzip')
            self.assertEqual(gzip.decompress(body), (ROOT / 'redesign/public/app.js').read_bytes())
            self.assertEqual(response.getheader('Cache-Control'), 'no-cache')
            modified = response.getheader('Last-Modified')
            response, body = server.request('GET', '/app.js', {'Accept-Encoding': 'gzip', 'If-Modified-Since': modified})
            self.assertEqual(response.status, 304)
            response, body = server.request('GET', '/api/terrains', {'Accept-Encoding': 'gzip'})
            self.assertEqual(response.getheader('Content-Encoding'), 'gzip')
            self.assertEqual(json.loads(gzip.decompress(body))['total'], 720)
            response, _ = server.request('GET', '/gis-assets/_vendor/unpkg.com/leaflet@1.8.0/dist/images/marker-icon.png')
            self.assertIn('max-age', response.getheader('Cache-Control'))
        with Server(self.gis) as server:
            response, body = server.request('GET', '/_vendor/unpkg.com/leaflet@1.8.0/dist/leaflet.js', {'Accept-Encoding': 'gzip'})
            self.assertEqual(response.getheader('Content-Encoding'), 'gzip')
            self.assertEqual(gzip.decompress(body), (ROOT / 'gis/public/_vendor/unpkg.com/leaflet@1.8.0/dist/leaflet.js').read_bytes())

    def test_write_methods_and_api_head_refused(self):
        with Server(self.redesign) as server:
            for method in ('POST', 'PUT', 'PATCH', 'DELETE'):
                response, _ = server.request(method, '/api/terrains', body=b'{}', headers={'Content-Length': '2'})
                self.assertEqual(response.status, 405, method)
            response, body = server.request('HEAD', '/api/terrains')
            self.assertEqual(response.status, 405)
            self.assertEqual(body, b'')
            response, _ = server.request('GET', '/api/terrains?page=1&page=2')
            self.assertEqual(response.status, 400)

    def test_gis_zone_parameter_is_validated(self):
        with Server(self.gis) as server:
            response, body = server.request('GET', '/data/lots_kml.php?zone_id=../plots')
            self.assertEqual(response.status, 200)
            self.assertTrue(json.loads(body)['local_capture_missing'])


class CatalogSortTests(unittest.TestCase):
    def test_sort_orders_and_keeps_missing_values_last(self):
        for key, field, descending in (('superficie_asc', 'superficie_m2', False), ('superficie_desc', 'superficie_m2', True),
                                       ('prix_asc', 'prix_dt_m2', False), ('prix_desc', 'prix_dt_m2', True)):
            with self.subTest(sort=key):
                values = [x[field] for x in catalog.find_lots({'q': ['sousse'], 'tri': [key]})['elements']]
                known = [v for v in values if v is not None]
                self.assertEqual(known, sorted(known, reverse=descending))
                self.assertEqual(values[:len(known)], known)

    def test_invalid_sort_and_lot_lookup(self):
        with self.assertRaises(ValueError):
            catalog.find_lots({'tri': ['DROP TABLE']})
        first = catalog.find_lots({})['elements'][0]
        self.assertEqual(catalog.get_lot(first['id']), first)
        for bad in ('١٢', '12a', '9' * 40):
            with self.assertRaises(KeyError):
                catalog.get_lot(bad)


if __name__ == '__main__':
    unittest.main()
