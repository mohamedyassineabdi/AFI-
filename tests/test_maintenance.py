import json
import subprocess
import sys
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / 'tools' / 'check_local_health.py'


class FakeSite(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            body = b'<html><title>AFI</title></html>'
        elif self.path == '/api/zones':
            body = json.dumps({'elements': [{'id': '1'}]}).encode()
        elif self.path == '/api/terrains?page=1':
            body = json.dumps({'total': 1, 'elements': [{'id': '2', 'zone_id': '1'}], 'provenance': {'instantane': True, 'date_mise_a_jour_metier': None}}).encode()
        else:
            self.send_error(404)
            return
        self.send_response(200)
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


class MaintenanceTests(unittest.TestCase):
    def test_available_server_reports_unknown_business_freshness(self):
        server = ThreadingHTTPServer(('127.0.0.1', 0), FakeSite)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            result = subprocess.run([sys.executable, str(SCRIPT), '--port', str(server.server_port), '--json'], capture_output=True, text=True, encoding='utf-8', timeout=15)
            self.assertEqual(result.returncode, 0, result.stderr)
            report = json.loads(result.stdout)
            self.assertEqual(report['status'], 'ok')
            self.assertIsNone(report['business_updated_at'])
        finally:
            server.shutdown()
            server.server_close()
            thread.join()

    def test_unavailable_server_returns_failure(self):
        server = ThreadingHTTPServer(('127.0.0.1', 0), FakeSite)
        port = server.server_port
        server.server_close()
        result = subprocess.run([sys.executable, str(SCRIPT), '--port', str(port), '--json'], capture_output=True, text=True, encoding='utf-8', timeout=15)
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(json.loads(result.stdout)['status'], 'error')


if __name__ == '__main__':
    unittest.main()
