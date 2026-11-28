"""Optional, authorized public read-only GIS detail collection. No map tile bulk downloads."""
import argparse,json,time
from pathlib import Path
from urllib.robotparser import RobotFileParser
import requests
ROOT=Path(__file__).resolve().parent/'gis'/'data'
BASE='https://afi.e-industrie.gov.tn'; UA='AFI-Local-Research-Mirror/1.0'
FIELDS={'ZONE_ID','ZONE_NAME_FR','GVT_LIB_FR','LOT_ID','LOT_NUM','LOT_ETAT','LOT_ETAPE','LOT_LIB_ETAPE','LOT_SUP_LOTIS','LOT_PRIX'}
def sanitize_geo(d):
    if not isinstance(d,dict) or d.get('type')!='FeatureCollection' or not isinstance(d.get('features'),list):raise ValueError('Unexpected GeoJSON structure')
    out=[]
    for f in d['features']:
        if f.get('type')!='Feature' or not isinstance(f.get('properties'),dict):raise ValueError('Unexpected feature')
        out.append({**{k:f[k] for k in ('type','id','geometry') if k in f},'properties':{k:v for k,v in f['properties'].items() if k in FIELDS}})
    return {'type':'FeatureCollection','features':out}
def sanitize_amenities(d):
    if not isinstance(d,list) or not all(isinstance(f,dict) for f in d):raise ValueError('Unexpected amenities structure')
    return [{k:v for k,v in f.items() if k in {'COM_ID','COM_LIB_FR','COM_IMAGE','LIB_FR','VALUE'}} for f in d]
def main():
    p=argparse.ArgumentParser();p.add_argument('--refresh',action='store_true');p.add_argument('--delay',type=float,default=2);a=p.parse_args();s=requests.Session();s.headers['User-Agent']=UA
    try:
        r=s.get(BASE+'/robots.txt',timeout=20,allow_redirects=False);rp=RobotFileParser()
        if r.status_code==404:rp.parse([])
        elif r.status_code==200:rp.parse(r.text.splitlines())
        else:raise ValueError('Cannot verify robots.txt: HTTP '+str(r.status_code))
    except (ValueError,requests.RequestException) as e:print(e);return 1
    failures={};zones=json.loads((ROOT/'zones.json').read_text(encoding='utf-8'));n=0
    for z in zones:
        zid=str(z['ZONE_ID'])
        if not zid.isdigit():continue
        for name,path,clean in [('geometry','/data/lots_kml.php',sanitize_geo),('amenities','/data/zone-commodites.php',sanitize_amenities)]:
            dest=ROOT/f'{name}_{zid}.json';url=BASE+path+'?zone_id='+zid
            if dest.exists() and not a.refresh:continue
            if not rp.can_fetch(UA,url):failures[url]='robots disallows';continue
            try:
                time.sleep(max(a.delay,1.5));r=s.get(url,timeout=(10,30),allow_redirects=False)
                if r.status_code==429:raise RuntimeError('HTTP 429 — stopping collection')
                if r.status_code!=200:raise ValueError('HTTP '+str(r.status_code))
                data=clean(r.json());tmp=dest.with_suffix('.tmp');tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8');tmp.replace(dest);n+=1;print('Saved',dest.name,flush=True)
            except RuntimeError as e:failures[url]=str(e);(ROOT/'../collection_failures.json').write_text(json.dumps(failures,indent=2));return 1
            except (ValueError,requests.RequestException) as e:failures[url]=str(e);print('MISSING',url,e,flush=True)
    (ROOT/'../collection_failures.json').write_text(json.dumps(failures,indent=2));print('New detail files:',n,'Failures:',len(failures));return int(bool(failures))
if __name__=='__main__':raise SystemExit(main())
