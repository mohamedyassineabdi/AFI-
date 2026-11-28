"""Capture and replay public AFI institutional pages. Local development only."""
import argparse, base64, hashlib, html, json, mimetypes, re, time
from collections import deque
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, urljoin, quote, unquote
from urllib.robotparser import RobotFileParser
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from local_http import SecureMixin
ROOT=Path(__file__).resolve().parent
STORE=ROOT/'institutional'/'store'; STORE.mkdir(parents=True,exist_ok=True)
MANIFEST=ROOT/'institutional'/'manifest.json'
HOSTS={'www.afi.nat.tn','afi.nat.tn'}
ASSET_HOSTS={'fonts.googleapis.com','fonts.gstatic.com','cdnjs.cloudflare.com','cdn.jsdelivr.net','unpkg.com','code.jquery.com','cdn.datatables.net'}
UA='AFI-Local-Research-Mirror/1.0'
SEEDS=json.loads((ROOT/'seeds.json').read_text(encoding='utf-8'))

def canonical(url):
    p=urlsplit(url); host=(p.hostname or '').lower()
    if host in HOSTS: host='www.afi.nat.tn'
    # Preserve query string; normalize Unicode paths to encoded URL.
    return urlunsplit(('https',host,quote(unquote(p.path or '/'),safe='/!$&\'()*+,;=:@-._~'),p.query,''))
def allowed(url, asset=False):
    p=urlsplit(url)
    if p.scheme not in ('http','https') or p.username or p.password: return False
    try:
        if p.port not in (None,80,443): return False
    except ValueError:return False
    return (p.hostname or '').lower() in (HOSTS|ASSET_HOSTS if asset else HOSTS)
def crawlable(u):
    p=urlsplit(u); path=unquote(p.path).lower()
    if any(x in path for x in ('/wp-admin','/wp-login','/xmlrpc.php','/logout','/login','/cart','/checkout','/wp-json/users')):return False
    if any(x in p.query.lower() for x in ('nonce=','token=','action=','logout','add-to-cart','preview=')):return False
    return len(p.query)<300

def key(url):return hashlib.sha256(canonical(url).encode()).hexdigest()[:32]
def load():return json.loads(MANIFEST.read_text(encoding='utf-8')) if MANIFEST.exists() else {'entries':{},'failures':{}}
def save(m):
    tmp=MANIFEST.with_suffix('.tmp');tmp.write_text(json.dumps(m,ensure_ascii=False,indent=2),encoding='utf-8');tmp.replace(MANIFEST)
def record(m,u,data,mime):
    u=canonical(u); k=key(u); (STORE/k).write_bytes(data)
    m['entries'][u]={'key':k,'mime':mime,'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest(),'captured_at':datetime.now(timezone.utc).isoformat()};m['failures'].pop(u,None)
def target(u,base):
    if not u or u.startswith(('#','data:','blob:')):return u
    if u.lower().startswith(('javascript:','mailto:','tel:')):return '#'
    absolute=urljoin(base,u); p=urlsplit(absolute)
    if p.hostname=='afi.e-industrie.gov.tn':return 'http://127.0.0.1:8001/' + (p.path.lstrip('/') if p.path!='/' else '')
    if allowed(absolute,True) and crawlable(absolute):
        path='/_capture/'+key(absolute) if p.hostname not in HOSTS else canonical(absolute).split('www.afi.nat.tn',1)[1]
        return path+('#'+p.fragment if p.fragment else '')
    return '/_external?url='+quote(absolute,safe='')
CSS_URL=re.compile(r'url\(\s*([\'"]?)(.*?)\1\s*\)',re.I)
CSS_IMPORT=re.compile(r'(@import\s+)([\'"])(.*?)\2',re.I)
def css_transform(s,base,collect=None):
    def rewrite(u):
        if collect:collect(u,base,True);return u
        return target(u,base)
    s=CSS_URL.sub(lambda m:'url("'+rewrite(m.group(2))+'")',s)
    return CSS_IMPORT.sub(lambda m:m.group(1)+'"'+rewrite(m.group(3))+'"',s)
def parse_html(raw,base,collect=None):
    from bs4 import BeautifulSoup
    soup=BeautifulSoup(raw,'html.parser')
    tagbase=soup.find('base',href=True)
    if tagbase:base=urljoin(base,tagbase['href'])
    if not collect:
        for x in soup.find_all('base'):x.decompose()
        for x in soup.find_all('meta',attrs={'http-equiv':re.compile('refresh|content-security-policy',re.I)}):x.decompose()
        for x in soup.find_all(['form']):x['action']='/_disabled';x['method']='post';x['onsubmit']='return false'
        for x in soup.find_all(['input','button','textarea','select']):
            if x.find_parent('form') and (x.name=='button' or x.get('type','').lower() in ('submit','password','file','email','tel')):x['disabled']='disabled'
        for x in soup.find_all('script',src=True):
            if not allowed(urljoin(base,x['src']),True):x.decompose()
        for x in soup.find_all(['iframe','object','embed']):
            # No third-party embedded services in the offline replay.
            if not allowed(urljoin(base,x.get('src',x.get('data',''))),True):x.decompose()
    for x in soup.find_all(True):
        for attr in ('href','src','poster','data-src','data-lazy-src','data-original','data-background','data'):
            u=x.get(attr)
            if not isinstance(u,str) or not u:continue
            if attr=='data' and x.name!='object':continue
            if x.name=='base':continue
            asset=x.name not in ('a','area') and not (x.name=='link' and any(y in x.get('rel',[]) for y in ('alternate','canonical','shortlink')))
            if collect:collect(u,base,asset)
            else:x[attr]=target(u,base)
        for attr in ('srcset','data-srcset'):
            if not x.get(attr) or str(x[attr]).startswith('data:'):continue
            out=[]
            for item in str(x[attr]).split(','):
                parts=item.strip().split()
                if not parts:continue
                if collect:collect(parts[0],base,True)
                else:parts[0]=target(parts[0],base)
                out.append(' '.join(parts))
            if not collect:x[attr]=', '.join(out)
        if x.get('style'):x['style']=css_transform(x['style'],base,collect)
        if x.name=='style' and x.string:x.string.replace_with(css_transform(str(x.string),base,collect))
    if collect:return
    notice=soup.new_tag('div',id='afi-local-copy-notice');notice['style']='position:fixed;bottom:0;right:0;z-index:2147483647;background:#fff5d9;color:#473500;border:1px solid #c8a14f;padding:6px 10px;font:12px Arial;max-width:95vw';notice.string='COPIE LOCALE NON OFFICIELLE — formulaire désactivé — '
    a=soup.new_tag('a',href='/_coverage');a.string='Couverture';notice.append(a)
    if soup.body:soup.body.append(notice)
    else:soup.append(notice)
    return str(soup).encode('utf-8')

def capture(args):
    import requests
    m=load(); q=deque((canonical(u),False) for u in SEEDS); queued={u for u,a in q}; seen=set(); robots={}; total=0; requests_made=0; skipped=0; last=0
    sess=requests.Session();sess.headers['User-Agent']=UA
    def fetch(u):
        nonlocal last
        time.sleep(max(0,args.delay-(time.monotonic()-last)));last=time.monotonic()
        return sess.get(u,timeout=(10,30),allow_redirects=False,stream=True)
    def permission(u):
        host=urlsplit(u).netloc
        if host not in robots:
            rp=RobotFileParser();rp.set_url('https://'+host+'/robots.txt')
            try:
                with fetch(rp.url) as r:
                    if r.status_code==404:rp.parse([])
                    elif r.status_code==200:rp.parse(r.text.splitlines())
                    else:robots[host]=None;return False
                robots[host]=rp
            except requests.RequestException:robots[host]=None;return False
        return robots[host] is not None and robots[host].can_fetch(UA,u)
    def enqueue(u,base,asset):
        absolute=urljoin(base,u)
        if not allowed(absolute,asset) or not crawlable(absolute):return
        v=canonical(absolute)
        if v not in queued:queued.add(v);q.append((v,asset))
    # Sitemap discovery when allowed; URLs from nested XML sitemaps are followed.
    for u in ('https://www.afi.nat.tn/wp-sitemap.xml','https://www.afi.nat.tn/sitemap_index.xml','https://www.afi.nat.tn/sitemap.xml'):enqueue(u,u,False)
    while q and requests_made<args.limit:
        u,asset=q.popleft()
        if u in seen:continue
        seen.add(u);total+=1
        try:
            if u in m['entries'] and not args.refresh:
                e=m['entries'][u]
                if 'redirect' in e:enqueue(e['redirect'],u,asset);continue
                raw=(STORE/e['key']).read_bytes();mime=e['mime']
                if mime.split(';')[0]=='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' and 'not well-formed' in m['failures'].get(u,'') and raw.startswith(b'PK'):
                    m['failures'].pop(u,None)
            else:
                prior=m['failures'].get(u,'')
                if re.search(r'\b(?:401|403)\b',prior) or (not args.refresh and not getattr(args,'retry_failed',False) and re.search(r'\b(?:404|410)\b',prior)):
                    skipped+=1;continue
                if not permission(u):raise ValueError('robots.txt disallows or could not be checked')
                requests_made+=1
                with fetch(u) as r:
                    if 300<=r.status_code<400:
                        dest=urljoin(u,r.headers.get('Location',''));enqueue(dest,u,asset)
                        if allowed(dest,asset) and crawlable(dest):m['entries'][u]={'redirect':canonical(dest)}
                        else:raise ValueError('redirect outside approved hosts')
                        save(m);continue
                    if r.status_code==429:
                        m['failures'][u]='HTTP 429; stopped to respect rate limit';save(m);break
                    r.raise_for_status();mime=r.headers.get('Content-Type','application/octet-stream');chunks=[];size=0
                    for chunk in r.iter_content(65536):
                        size+=len(chunk)
                        if size>args.max_mb*1024*1024:raise ValueError('resource exceeds configured size limit')
                        chunks.append(chunk)
                    raw=b''.join(chunks)
                record(m,u,raw,mime);save(m)
            print(f'[{total}] {u} ({len(raw)} bytes)',flush=True)
            if 'text/html' in mime:parse_html(raw,u,enqueue)
            elif 'text/css' in mime:css_transform(raw.decode('utf-8','replace'),u,enqueue)
            elif mime.split(';')[0].strip().lower() in ('text/xml','application/xml','application/rss+xml','application/atom+xml') or urlsplit(u).path.endswith('.xml'):
                import xml.etree.ElementTree as ET
                for el in ET.fromstring(raw).iter():
                    if el.tag.split('}')[-1]=='loc' and el.text:enqueue(el.text,u,False)
        except Exception as e:
            # Report failures, never treat uncaptured URLs as successful.
            if u in m['entries'] and 'redirect' in m['entries'][u]:enqueue(m['entries'][u]['redirect'],u,asset);continue
            m['failures'][u]=str(e);save(m);print('  MISSING:',str(e)[:160],flush=True)
    m['capture_run']={'processed':total,'new_requests':requests_made,'skipped_terminal_failures':skipped,'pending':len(q),'limit':args.limit,'finished_at':datetime.now(timezone.utc).isoformat()};save(m)
    print('Captured entries:',len(m['entries']),'Failures:',len(m['failures']),'Pending:',len(q),'New requests:',requests_made,'Skipped prior terminal failures:',skipped)

def import_har(path):
    m=load(); n=0
    for e in json.loads(Path(path).read_text(encoding='utf-8-sig'))['log']['entries']:
        r=e['request'];u=r['url'];res=e['response'];c=res.get('content',{})
        if r['method']!='GET' or res['status']!=200 or not allowed(u,True) or not crawlable(u) or 'text' not in c:continue
        mime=c.get('mimeType','application/octet-stream')
        if any(t in u.lower() for t in ('wp-admin','wp-login','token=','nonce=')):continue
        raw=base64.b64decode(c['text']) if c.get('encoding')=='base64' else c['text'].encode('utf-8');record(m,u,raw,mime);n+=1
    save(m);print(f'Imported {n} public GET response bodies. Review the capture for personal information before using.')

class Handler(SecureMixin, BaseHTTPRequestHandler):
    # Captured pages need their own inline scripts; they stay isolated on this origin (port 8000).
    csp="default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' data:; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-src 'self'; frame-ancestors 'none'; form-action 'none'; object-src 'none'; base-uri 'self'"
    def send(self,body,status=200,mime='text/html; charset=utf-8'):
        self.send_body(body,status,mime)
    def do_POST(self):
        # Drain only small, declared request bodies so Windows can deliver the
        # rejection before closing the socket. Never process or store them.
        self.drain_small_body()
        self.send(b'Local read-only copy: submission disabled.',405,'text/plain; charset=utf-8')
    do_PUT=do_PATCH=do_DELETE=do_POST
    def do_GET(self):
        p=urlsplit(self.path);m=load();entries=m['entries'];u=canonical('https://www.afi.nat.tn'+self.path)
        if p.path=='/_coverage' or (p.path=='/' and u not in entries):
            pages=[(k,v) for k,v in entries.items() if 'text/html' in v.get('mime','') and urlsplit(k).hostname in HOSTS];rows=''.join('<li><a href="'+html.escape(target(k,k),quote=True)+'">'+html.escape(k)+'</a></li>' for k,v in pages);missing=''.join('<li>'+html.escape(s)+'</li>' for s in SEEDS if canonical(s) not in entries)
            return self.send(f'''<!doctype html><meta charset="utf-8"><title>AFI local replica — coverage</title><style>body{{font:16px system-ui;max-width:1000px;margin:50px auto;padding:0 20px;line-height:1.55}}a{{color:#005f89}}small{{color:#555}}.notice{{background:#fff5d9;padding:16px}}li{{overflow-wrap:anywhere}}</style><h1>AFI — local replica coverage</h1><p class="notice">Unofficial, read-only development copy. This is a coverage page, NOT a reproduction of the AFI homepage.</p><p><a href="http://127.0.0.1:8001/">Open recovered GIS portal</a> · <a href="/fr/page-daccueil/">French institutional homepage (if captured)</a></p><p>{len(pages)} institutional HTML pages captured; {len(entries)} total resources/redirects; {len(m['failures'])} recorded failures.</p><h2>Captured pages</h2><ul>{rows or '<li>No institutional HTML captured yet. Run CAPTURE_WINDOWS.bat with authorization.</li>'}</ul><h2>Known seeds not captured</h2><ul>{missing}</ul><p><small>Seed inventory is not an exhaustive sitemap. See README for limitations.</small></p>'''.encode())
        if p.path=='/_external':return self.send(b'<h1>External service not mirrored</h1><p>No connection was made. <a href="/_coverage">Coverage</a></p>',404)
        if p.path.startswith('/_capture/'):
            k=p.path.rsplit('/',1)[-1];u=next((x for x,v in entries.items() if v.get('key')==k),'')
        e=entries.get(u)
        if not e:return self.send(('<h1>Resource not captured</h1><p>'+html.escape(u)+'</p><p><a href="/_coverage">Coverage</a></p>').encode(),404)
        if 'redirect' in e:self.send_response(302);self.send_header('Location',target(e['redirect'],u));self.end_headers();return
        raw=(STORE/e['key']).read_bytes();mime=e['mime']
        if 'text/html' in mime:raw=parse_html(raw,u);mime='text/html; charset=utf-8'
        elif 'text/css' in mime:raw=css_transform(raw.decode('utf-8','replace'),u).encode();mime='text/css; charset=utf-8'
        self.send(raw,mime=mime)

def main():
    p=argparse.ArgumentParser();sub=p.add_subparsers(dest='mode',required=True);c=sub.add_parser('capture');c.add_argument('--delay',type=float,default=1.5);c.add_argument('--limit',type=int,default=2000);c.add_argument('--max-mb',type=int,default=50);c.add_argument('--refresh',action='store_true');c.add_argument('--retry-failed',action='store_true',help='Recheck previously recorded terminal HTTP errors only where authorized');h=sub.add_parser('import-har');h.add_argument('path');s=sub.add_parser('serve');s.add_argument('--port',type=int,default=8000);a=p.parse_args()
    if a.mode=='capture':a.delay=max(a.delay,1.0);capture(a)
    elif a.mode=='import-har':import_har(a.path)
    else:ThreadingHTTPServer(('127.0.0.1',a.port),Handler).serve_forever()
if __name__=='__main__':main()
