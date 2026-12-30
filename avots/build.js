const fs=require('fs');const s=fs.readFileSync('src.html','utf8').replace('/*LEVELS*/',fs.readFileSync('levels.json','utf8').trim()).replace('/*PICS*/',fs.readFileSync('pics.json','utf8').trim());
fs.mkdirSync('site',{recursive:true});fs.writeFileSync('play.html',s.replace('<!--PWA-->\n',''));
fs.writeFileSync('site/index.html',s.replace('<!--PWA-->','<link rel="manifest" href="manifest.json">\n<link rel="apple-touch-icon" href="icon-180.png">\n<meta name="apple-mobile-web-app-title" content="Ogu talka">').replace('</body>',"<script>navigator.serviceWorker?.register('sw.js').catch(()=>{})</script>\n</body>"));
fs.writeFileSync('site/manifest.json',JSON.stringify({name:'Ogu talka',short_name:'Ogu talka',lang:'lv',start_url:'./',scope:'./',display:'standalone',background_color:'#efece4',theme_color:'#efece4',icons:[192,512].map(z=>({src:`icon-${z}.png`,sizes:`${z}x${z}`,type:'image/png'}))},null,1));
fs.writeFileSync('site/sw.js',`const C='ogu-talka-11',F=['./','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ogu-talka')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
`);
