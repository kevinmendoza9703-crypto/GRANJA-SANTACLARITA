const C='santaclarita-v116';const F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./inventario/index.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.all(['./plantillas/REGISTROS_SC_2026.xlsx','./plantillas/REGISTROS_SC_III_2026.xlsx','./REGISTROS_SC_2026.xlsx','./REGISTROS_SC_III_2026.xlsx'].map(u=>c.add(u).catch(()=>{}))))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});

self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{},t=e.notification.title||'',b=e.notification.body||'';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){c.postMessage({alerta:1,t,b});return c.focus()}}return clients.openWindow('./?al='+encodeURIComponent(t)+'&ab='+encodeURIComponent(b))}))});

// avisos push (Firebase): llegan aunque la app esté cerrada
self.addEventListener('push',e=>{let j={};try{j=e.data?e.data.json():{}}catch(x){j={data:{cuerpo:e.data&&e.data.text()}}}
 const d=j.data||j.notification||j||{};const t=d.titulo||d.title||'Aplicativo Granja',b=d.cuerpo||d.body||'';
 e.waitUntil(self.registration.showNotification(t,{body:b,icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'granja',renotify:true,requireInteraction:true,vibrate:[700,200,700,200,700,200,1200],silent:false,data:{url:'./'}}))});
