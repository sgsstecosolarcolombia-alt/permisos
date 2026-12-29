// Permite instalar la página como app y mostrar los avisos, también con la app cerrada. No guarda datos: todo se pide en línea.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* sin caché: siempre en línea */ });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = (e.data.json() || {}).data || {}; } catch (err) { /* aviso sin contenido */ }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Permisos SST', {
    body: d.detalle || 'Tienes un aviso pendiente. Abre la app para verlo.',
    icon: 'icono-192.png', badge: 'icono-192.png', tag: 'permisos-sst', renotify: true, vibrate: [300, 150, 300, 150, 300]
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) { if ('focus' in l[i]) return l[i].focus(); }
    return self.clients.openWindow('./');
  }));
});
