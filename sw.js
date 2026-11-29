const CACHE_NAME='zidancode-kids-g5-gold-v5';
const CORE=["./", "./index.html", "./manifest.json", "./curriculum_g5.json", "./grade1.html", "./grade2.html", "./grade3.html", "./grade4.html", "./grade5.html", "./grade6.html", "./icon-192.png", "./icon-512.png", "./index.html", "./logo.svg", "./manifest.json", "./zidan-kids-logo-192.png", "./zidan-kids-logo-512.png"];
const REST=["./zk_lock_g5.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(async()=>{const c=await caches.open(CACHE_NAME);for(let i=0;i<REST.length;i+=10){await Promise.allSettled(REST.slice(i,i+10).map(u=>c.add(u)));}}).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.url.includes('translate_tts'))return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{if(r)return r;return fetch(e.request).then(res=>{if(res.ok){const cl=res.clone();caches.open(CACHE_NAME).then(c=>c.put(e.request,cl));}return res;});}));});
