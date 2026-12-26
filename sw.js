const C='gym-brothers-v11';

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(async c=>{
    await c.addAll(['./','./index.html']);
    await Promise.allSettled(
      ['./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>c.add(p))
    );
  }).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>
    Promise.all(ks.filter(k=>k.startsWith('gym-brothers-')&&k!==C)
    .map(k=>caches.delete(k)))
  ).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.headers.has('range')||
  new URL(e.request.url).origin!==location.origin||
  e.request.url.includes('/videos/')||
  e.request.url.includes('/music/'))return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
