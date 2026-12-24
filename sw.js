// بيحفظ شكل الصفحة على الموبايل عشان تفتح على طول. البيانات نفسها مبتعديش من هنا.
const C = 'rx-log-ebd9ac1d2f5a';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add(new Request('./', { cache: 'reload' })))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('rx-log-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(caches.open(C).then(c => c.match('./')).then(r => r || fetch(e.request))); });
