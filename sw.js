// Offline-Speicher für Jahrgang: lädt das Spiel einmal und startet danach auch ohne Internet.
const CACHE='jahrgang-v14';
const FILES=["./", "./index.html", "./manifest.json", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./splash-18pro-light.png", "./splash-18pro-dark.png", "./splash-18promax-light.png", "./splash-18promax-dark.png", "./splash-16-light.png", "./splash-16-dark.png", "./splash-16plus-light.png", "./splash-16plus-dark.png", "./splash-14-light.png", "./splash-14-dark.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com/.test(e.request.url);
  // Schriften: zuerst Speicher (ändern sich nie), sonst laden und merken
  if(font){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r})));return}
  // Spiel: zuerst Netz (für Updates), ohne Internet aus dem Speicher
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});
