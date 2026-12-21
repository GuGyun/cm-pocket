const V='gamri-f523c09d04',FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png", "cad.js", "laws.json", "dwg/NOTICE.txt", "dwg/dist/libredwg-web.js", "dwg/wasm/libredwg-web.js", "dwg/wasm/libredwg-web.wasm"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({includeUncontrolled:true})).then(cs=>cs.forEach(c=>c.postMessage('cached'))))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
