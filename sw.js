// Copia l'app sul telefono. A ogni pubblicazione cambia VERSIONE.
const VERSIONE = 'rotta-genio-1.2.0';
const FILE = ['./', 'index.html', 'css/stile.css', 'js/app.js', 'js/logica.js', 'dati/materie.js', 'dati/domande.js', 'dati/carte.js', 'dati/lezioni.js', 'dati/guide.js', 'dati/guide2.js', 'dati/aiuti.js', 'dati/libri.js', 'font/b612.woff2', 'font/b612-bold.woff2', 'manifest.webmanifest', 'icone/icona.svg', 'icone/icona-192.png', 'icone/icona-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSIONE).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' }))))));
// Cancella solo le proprie copie: sullo stesso indirizzo github.io ci sono altre app.
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('rotta-genio-') && x !== VERSIONE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'attiva') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSIONE).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('index.html')) || fetch(e.request)));
});
