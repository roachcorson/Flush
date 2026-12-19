// Flush offline helper. The page is checked online first, so updates arrive straight away; when there is no signal the
// copy on the phone is used. The other files are named by their contents, so a saved copy is always the right one.
const V='flush-cc76fe49e9',FILES=["Flush.html", "flush.5b78f1ebf5.css", "assets.46005b138c.js", "game.c174e7f626.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('flush-')&&k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
  const page=r.mode=='navigate'||/\/(Flush\.html)?$/.test(u.pathname);
  if(page){e.respondWith(Promise.race([fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n}),new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('Flush.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n})))});
