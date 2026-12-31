/* أذكار المسلم — offline support.
   App shell: from the cache at once, so the app opens without waiting for the network; a new version is fetched
   in the background, checked, and used the next time the app is opened. Other pages: network first, cache fallback.
   Quran data + fonts: cache first, in a separate cache that survives site updates (bump DATA only when those files change),
   so returning visitors don't download the Quran text and fonts again after each release.
   Only successful, same-origin, basic responses are cached. */
const CACHE='athkar-v3.64';
const DATA='athkar-data-1';
const AUDIO='athkar-audio-1'; /* surahs people downloaded: never removed by an update */
const CORE=['./','index.html','app.js','err.js','fonts.css','glass.css','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const SHELL=CORE.slice(1).map(p=>new URL(p,self.registration.scope).pathname),ROOT=new URL('./',self.registration.scope).pathname;
/* fetched past the browser's own cache; if the server still sends the old app.js, stop and try again on the next visit */
const fill=()=>Promise.all(CORE.map(p=>fetch(p,{cache:'reload'}).then(async r=>{
  if(!good(r))throw new Error(p);
  if(p==='app.js'&&!(await r.clone().text()).includes('APPVER="'+CACHE.slice(8)+'"'))throw new Error('old app.js');
  return[p,r]}))).then(a=>caches.open(CACHE).then(c=>Promise.all(a.map(([p,r])=>c.put(p,r)))));
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
  fill(),
  caches.open(DATA).then(c=>c.match('quran/ar.json').then(r=>r||c.add('quran/ar.json')))
]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==DATA&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>caches.open(DATA)).then(c=>c.keys().then(ks=>Promise.all(ks.filter(r=>/\/quran\/tr-(?!fr)[a-z]{2}\.json$/.test(r.url)).map(r=>c.delete(r))))).then(()=>self.clients.claim()))});
const good=r=>r&&r.ok&&r.type==='basic';
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(e.request.headers.has('range')||/\/(adhan|audio)\//.test(u.pathname))return; /* audio streams: let the browser handle range requests */
  if(/\/(quran|fonts)\//.test(u.pathname)){
    e.respondWith(caches.open(DATA).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(good(n))c.put(e.request,n.clone());return n}))));return}
  if(u.pathname===ROOT||SHELL.includes(u.pathname)||/\/l10n\/[\w-]+\.json$/.test(u.pathname)){
    const k=u.pathname===ROOT?'index.html':u.pathname;
    e.respondWith(caches.open(CACHE).then(c=>c.match(k).then(r=>r||fetch(e.request,{cache:'no-cache'}).then(n=>{if(good(n))c.put(k,n.clone());return n}))));return}
  e.respondWith(fetch(e.request).then(n=>{if(good(n)){const cp=n.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return n})
    .catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))
});
