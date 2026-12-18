// Service worker de PROlimpio: solo muestra los avisos que manda el Apps Script de la planilla de cierres.
// No guarda nada en caché, así la app se sigue actualizando como siempre.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "PROlimpio", {
    body: d.body || "", tag: d.tag || undefined, icon: "/prolimpio2026/icon.png", badge: "/prolimpio2026/icon.png",
    data: { url: d.url || "/prolimpio2026/" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/prolimpio2026/";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) { if (w.url.indexOf("/prolimpio2026/") >= 0 && "focus" in w) return w.focus(); }
    return self.clients.openWindow(url);
  }));
});
