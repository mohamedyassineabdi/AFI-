"""Inventory directly referenced GIS assets; no network requests are made."""
from pathlib import Path
from urllib.parse import urlsplit
import csv
import hashlib
import sys
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'gis' / 'public'

def inventory():
    result = {}
    for page in ('index.html', 'list.html'):
        soup = BeautifulSoup((PUBLIC / page).read_text(encoding='utf-8'), 'html.parser')
        for node in soup.find_all(['script', 'link']):
            url = node.get('src') if node.name == 'script' else node.get('href')
            if not url:
                continue
            parts = urlsplit(url)
            if parts.scheme or parts.netloc:
                continue
            rel = parts.path.lstrip('/')
            while rel.startswith('../'):
                rel = rel[3:]
            target = (PUBLIC / rel).resolve()
            if not target.is_relative_to(PUBLIC.resolve()):
                continue
            key = '/' + rel
            row = result.setdefault(key, {'asset': key, 'pages': [], 'sha256': '', 'bytes': '', 'license': 'à vérifier'})
            row['pages'].append(page)
            if target.is_file():
                content = target.read_bytes()
                row['sha256'] = hashlib.sha256(content).hexdigest()
                row['bytes'] = len(content)
    return [dict(row, pages=','.join(sorted(set(row['pages'])))) for _, row in sorted(result.items())]

if __name__ == '__main__':
    writer = csv.DictWriter(sys.stdout, fieldnames=['asset', 'pages', 'bytes', 'sha256', 'license'], lineterminator='\n')
    writer.writeheader()
    writer.writerows(inventory())
