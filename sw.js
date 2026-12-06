const V="qalb-v6";
const CORE=["./", "index.html", "lib/jspdf.umd.min.js", "lib/jszip.min.js", "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-400-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-500-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-600-normal.woff2"];
const EXTRA=["img/icon.png", "img/lockup-light.png", "img/lockup.png", "img/logo-light.png", "img/logo.png", "img/p1.jpg", "img/p10.jpg", "img/p11.jpg", "img/p12.jpg", "img/p2.jpg", "img/p3.jpg", "img/p4.jpg", "img/p5.jpg", "img/p6.jpg", "img/p7.jpg", "img/p8.jpg", "img/p9.jpg", "img/wallpaper.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>Promise.all(EXTRA.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.searchParams.has("fresh"))return;
  if(r.mode==="navigate"){
    /* offline-first: open instantly from the phone, refresh the stored copy in the background */
    const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put("index.html",cp))}return res});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(caches.match("index.html").then(m=>m||net));
    return;
  }
  if(u.origin===location.origin){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
  }
});
