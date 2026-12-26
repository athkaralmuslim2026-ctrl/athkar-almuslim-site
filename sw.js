/* أذكار المسلم — offline support.
   App shell: network first (always fresh), cache fallback; its cache is renewed with every site version.
   Quran data + fonts: cache first, in a separate cache that survives site updates (bump DATA only when those files change),
   so returning visitors don't download the Quran text and fonts again after each release.
   Only successful, same-origin, basic responses are cached. */
const CACHE='athkar-v3.49';
const DATA='athkar-data-1';
const AUDIO='athkar-audio-1'; /* surahs people downloaded: never removed by an update */
const CORE=['./','index.html','app.js','err.js','fonts.css','glass.css','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
  caches.open(CACHE).then(c=>c.addAll(CORE)),
  caches.open(DATA).then(c=>c.match('quran/ar.json').then(r=>r||c.add('quran/ar.json')))
]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==DATA&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const good=r=>r&&r.ok&&r.type==='basic';
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(e.request.headers.has('range')||/\/adhan\//.test(u.pathname))return; /* audio streams: let the browser handle range requests */
  if(/\/(quran|fonts)\//.test(u.pathname)){
    e.respondWith(caches.open(DATA).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(good(n))c.put(e.request,n.clone());return n}))));return}
  e.respondWith(fetch(e.request).then(n=>{if(good(n)){const cp=n.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return n})
    .catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))
});
