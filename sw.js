const C='nafaa-v17';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/manifest.webmanifest','/icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/api/'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
async function rappel(){const c=await caches.open('nafaa-etat'),j=new Date().toLocaleDateString('fr-CA');
const vu=await c.match('/vu');if((vu&&await vu.text()==j)||new Date().getHours()<9)return;
let m='Pense à noter tes dépenses du jour.';const r=await c.match('/etat');
if(r){const e=await r.json();if(e.d==j&&e.n)m=`Il te reste ${e.n} objectif(s) aujourd’hui.`}
await self.registration.showNotification('SMA XALISS',{body:m,icon:'/icon-192.png'});await c.put('/vu',new Response(j))}
self.addEventListener('periodicsync',e=>{if(e.tag=='rappel')e.waitUntil(rappel())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('/'))});
