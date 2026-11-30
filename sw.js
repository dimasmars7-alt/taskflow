const CACHE='shtab-2-v20';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting().then(()=>caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./styles.css','./ui-overrides.css','./unified-design.css','./reference-structure.css','./food.css','./app.js','./ui-fixes.js','./update-manager.js','./design-lock.js','./profile-settings.js','./navigation-lock.js','./update-manifest.json','./supabase-config.js','./manifest.webmanifest'])))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.url.includes('/api/')||e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(x=>{const copy=x.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return x}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});

