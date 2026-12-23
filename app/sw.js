/* guaitaNuvol 0.7.1N · service worker: fa funcionar l'app sense connexió.
   SPDX-License-Identifier: AGPL-3.0-only · © 2026 SBS BiM Consulting, Jordi Subirós
   Xarxa primer (sempre es veu l'última versió) i memòria cau com a reserva. */
const CACHE = 'guaita-nuvol-0.7.1N';
const SHELL = ['./', 'HLP_guaitaNuvol-ajuda.html', 'HLP_guaitaNuvol-help_EN.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.startsWith('guaita-nuvol-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
