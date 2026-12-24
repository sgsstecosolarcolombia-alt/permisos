// Permite instalar la página como app en el celular. No guarda datos: todo se pide en línea.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* sin caché: siempre en línea */ });
