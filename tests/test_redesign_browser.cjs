// Local smoke test. Start redesign/server.py --port 8002 before running.
const {spawn}=require('child_process'),os=require('os'),fs=require('fs'),path=require('path');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'afi-redesign-browser-'));
const chrome=process.env.AFI_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const cp=spawn(chrome,['--headless=new','--disable-gpu','--no-proxy-server','--remote-debugging-port=19225','--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{
 let pages;for(let i=0;i<80;i++){try{pages=await(await fetch('http://127.0.0.1:19225/json')).json();if(pages.length)break}catch{}await sleep(250)}
 if(!pages)throw Error('Chrome DevTools unavailable');
 const ws=new WebSocket(pages[0].webSocketDebuggerUrl);await new Promise((ok,fail)=>{ws.onopen=ok;ws.onerror=fail});
 let n=0;const pending=new Map(),errors=[],networkErrors=[];
 ws.onmessage=event=>{const msg=JSON.parse(event.data);if(msg.id){const p=pending.get(msg.id);if(p){pending.delete(msg.id);msg.error?p.reject(msg.error):p.resolve(msg.result)}}else if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.exception?.description||msg.params.exceptionDetails.text);else if(msg.method==='Network.loadingFailed')networkErrors.push(msg.params.errorText);else if(msg.method==='Fetch.requestPaused'){
   const u=new URL(msg.params.request.url);if(u.pathname.startsWith('/api/')){call('Fetch.continueRequest',{requestId:msg.params.requestId});return}
   const base=u.pathname.startsWith('/gis-assets/')?path.join(process.cwd(),'gis','public'):path.join(process.cwd(),'redesign','public');
   let rel=u.pathname.startsWith('/gis-assets/')?u.pathname.slice(12):u.pathname.slice(1);if(!rel)rel='index.html';
   const file=path.resolve(base,rel);let code=200,body=Buffer.alloc(0);try{if(!file.startsWith(path.resolve(base)+path.sep))throw Error('invalid path');body=fs.readFileSync(file)}catch{code=404}
   const ext=path.extname(file);const type={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp'}[ext]||'application/octet-stream';
   const headers=[{name:'Content-Type',value:type},{name:'Content-Security-Policy',value:"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}];
   call('Fetch.fulfillRequest',{requestId:msg.params.requestId,responseCode:code,responseHeaders:headers,body:body.toString('base64')}).catch(err=>{if(!String(err.message||'').includes('Invalid InterceptionId'))errors.push(JSON.stringify(err))});
 }};
 function call(method,params={}){return new Promise((resolve,reject)=>{const id=++n;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
 async function evaluate(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value}
 async function until(expression,timeout=30000){const end=Date.now()+timeout;while(Date.now()<end){if(await evaluate(expression))return;await sleep(300)}const diagnostic=await evaluate(`({leaflet:typeof L, map:document.querySelector('#map')?.textContent, count:document.querySelector('#result-count')?.textContent, resources:performance.getEntriesByType('resource').filter(x=>x.name.includes('leaflet')).map(x=>({name:x.name,status:x.responseStatus,duration:x.duration,encoded:x.encodedBodySize,decoded:x.decodedBodySize}))})`);throw Error('Timed out: '+expression+'; errors: '+JSON.stringify(errors)+'; network: '+JSON.stringify(networkErrors)+'; diagnostic: '+JSON.stringify(diagnostic))}
 await call('Runtime.enable');await call('Page.enable');await call('Network.enable');if(process.argv.includes('--fixture-assets'))await call('Fetch.enable',{patterns:[{urlPattern:'http://127.0.0.1:8002/*'}]});await call('Page.navigate',{url:'http://127.0.0.1:8002/'});
 await until("document.querySelector('h1')?.textContent.includes('Chaque usine')");
 await until("document.querySelector('.construction-sequence')?.dataset.ready==='true'");
 await evaluate("document.querySelector('[data-story-stage=\"2\"]').click()");
 await until("document.querySelector('[data-story-stage=\"2\"]')?.getAttribute('aria-current')==='step'");
 await until("Number(document.querySelector('.construction-sequence')?.dataset.progress)>=.4");
 if(!await evaluate("[...document.querySelectorAll('a')].filter(a=>a.textContent==='Réserver un terrain').every(a=>a.href==='http://127.0.0.1:8001/') && document.querySelector('.header-action').href==='http://127.0.0.1:8001/' && !document.querySelector('#notice')"))throw Error('Reservation link or notice failed');
 if(process.argv.includes('--screenshot')){const img=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(os.tmpdir(),'afi-redesign-home.png'),Buffer.from(img.data,'base64'))}
 await evaluate("location.hash='terrains'");await until("document.querySelectorAll('#results .lot').length>0");
 await evaluate("document.querySelector('[name=q]').value='Sousse';document.querySelector('#filter-form').requestSubmit()");
 await until("document.querySelector('#result-count')?.textContent.includes('résultats') && document.querySelector('#results .lot')?.textContent.includes('Sousse')");
 if(!await evaluate("location.hash.startsWith('#terrains?') && new URLSearchParams(location.hash.split('?')[1]).get('q')==='Sousse'"))throw Error('Search is not reflected in the shareable URL');
 await evaluate("document.querySelector('[name=q]').value='zzzz-invalid';document.querySelector('#filter-form').requestSubmit()");
 await until("document.querySelector('#result-count')?.textContent.startsWith('0 ') && !!document.querySelector('#results .empty')");
 await evaluate("document.querySelector('[name=q]').value='Sousse';document.querySelector('#filter-form').requestSubmit()");
 await until("!document.querySelector('#result-count')?.textContent.startsWith('0 ') && document.querySelector('#result-count')?.textContent.match(/^\\d+/) && document.querySelector('#results .lot')?.textContent.includes('Sousse')");
 await evaluate("document.querySelector('[data-view=map]').click()");await until("document.querySelectorAll('.leaflet-marker-icon').length>0");
 await evaluate("document.querySelector('[data-view=list]').click()");await until("document.querySelector('#results .lot a')");
 await evaluate("document.querySelector('#results .lot a').click()");await until("location.hash.startsWith('#terrain/') && !!document.querySelector('#detail-map')");
 await evaluate("document.querySelector('#language').value='ar';document.querySelector('#language').dispatchEvent(new Event('change',{bubbles:true}))");await until("document.documentElement.dir==='rtl'");
 if(await evaluate("document.querySelector('#language').getAttribute('aria-label')")!=='اللغة')throw Error('Language selector lacks Arabic accessible name');
 await evaluate("location.hash='terrains'");await until("!!document.querySelector('[name=q]')");
 await evaluate("document.querySelector('[name=q]').value='أريانة المطار';document.querySelector('#filter-form').requestSubmit()");
 await until("document.querySelector('#results .lot')?.textContent.includes('أريانة المطار')");
 await evaluate("document.querySelector('#language').value='en';document.querySelector('#language').dispatchEvent(new Event('change',{bubbles:true}))");
 await until("document.documentElement.lang==='en' && document.documentElement.dir==='ltr'");
 await evaluate("document.querySelector('#language').value='ar';document.querySelector('#language').dispatchEvent(new Event('change',{bubbles:true}))");
 await until("document.documentElement.dir==='rtl'");
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await evaluate("location.hash='accueil'");await until("document.documentElement.dir==='rtl' && !!document.querySelector('.construction-story')");
 await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await evaluate("document.querySelector('[data-story-stage=\"3\"]').click()");
 await until("document.querySelector('[data-story-stage=\"3\"]')?.getAttribute('aria-current')==='step'");
 await call('Emulation.setEmulatedMedia',{features:[]});
 await evaluate("document.querySelector('#menu-toggle').click()");
 if(!await evaluate("document.querySelector('#menu-toggle').getAttribute('aria-expanded')==='true' && document.documentElement.scrollWidth<=window.innerWidth"))throw Error('Mobile navigation or width failed');
 if(!await evaluate("document.querySelector('.mobile-reserve')?.href==='http://127.0.0.1:8001/' && document.querySelector('.mobile-reserve').getClientRects().length>0"))throw Error('Mobile reservation link is missing');
 await call('Emulation.setDeviceMetricsOverride',{width:320,height:640,deviceScaleFactor:1,mobile:true});
 if(!await evaluate('document.documentElement.scrollWidth<=window.innerWidth'))throw Error('Narrow viewport overflows');
 await evaluate("document.documentElement.style.fontSize='200%'");
 if(!await evaluate('document.documentElement.scrollWidth<=window.innerWidth'))throw Error('Text enlargement overflows at 320px');
 await evaluate("document.querySelector('.skip').focus()");
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
 await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
 if(!await evaluate("document.activeElement?.id==='language'"))throw Error('Keyboard focus order failed');
 await evaluate("location.hash='accueil'");await until("!!document.querySelector('.construction-story')");
 await evaluate("document.querySelector('.skip').click()");
 if(!await evaluate("location.hash==='#accueil' && document.activeElement?.id==='main'"))throw Error('Skip link changed the route');
 if(errors.length)throw Error('JavaScript errors: '+errors.join(' | '));
 console.log('Browser smoke: home, search, map, detail and RTL language passed');
 ws.close();cp.kill();
})().catch(err=>{console.error(err);cp.kill();process.exitCode=1});
