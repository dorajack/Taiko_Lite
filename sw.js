/* TaikoAura iPhone 版: プログラムと内蔵スキンをおぼえておいて、ネットがなくても開けるようにする */
const V = '5dfef4fa4e', FILES = ["app.js", "icon-180.png", "icon-512.png", "index.html", "manifest.json", "ogg-vorbis-decoder.min.js", "pop.json", "pop.pak", "title_back.ogg", "title_bgm.ogg", "title_burst.ogg", "title_move.ogg", "title_ok.ogg", "title_start.ogg", "title_tab.ogg", "title_vanish.ogg"];
self.addEventListener('install', e => e.waitUntil(caches.open('tl-' + V).then(c => Promise.all(FILES.map(f => fetch(f, { cache: 'reload' }).then(r => { if (!r.ok) throw new Error(f); return c.put(f, r); })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.startsWith('tl-') && k !== 'tl-' + V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const base = new URL('./', location.href).pathname; let p = u.pathname.startsWith(base) ? u.pathname.slice(base.length) : null; if (p === '') p = 'index.html'; if (!FILES.includes(p)) return;
  e.respondWith(caches.open('tl-' + V).then(c => c.match(p)).then(r => r || fetch(e.request)));
});
