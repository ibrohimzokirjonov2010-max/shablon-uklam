/* Sayt Studio ilovasi. Sahifalar va buyurtmalar doim internetdan olinadi, faqat aloqa yo'q paytdagi sahifa saqlanadi: eski narx yoki eski buyurtma ko'rinib qolmaydi. */
const BOX = "ss-ilova-2";
self.addEventListener("install", (event) => { event.waitUntil(caches.open(BOX).then((box) => box.add(new Request("/aloqa-yoq.html", { cache: "reload" }))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("ss-ilova-") && key !== BOX).map((key) => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate" || event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).catch(async () => (await caches.match("/aloqa-yoq.html")) ?? Response.error()));
});

/* Yangi buyurtma: server yuboradi, panel yopiq bo'lsa ham chiqadi. */
self.addEventListener("push", (event) => {
  let note = {};
  try { note = event.data.json(); } catch { /* bo'sh xabar */ }
  const show = self.registration.showNotification(note.title || "Yangi buyurtma", { body: note.body || "Panelni oching", icon: "/brand/icon-192.png", badge: "/brand/badge-96.png", tag: note.tag || "buyurtma", renotify: true, vibrate: [180, 80, 180], timestamp: Date.now(), lang: "uz", data: { url: note.url || "/kabinet/buyurtmalar" } });
  const count = Number(note.count) > 0 && self.navigator.setAppBadge ? self.navigator.setAppBadge(Number(note.count)).catch(() => null) : null;
  event.waitUntil(Promise.all([show, count]));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || "/kabinet/buyurtmalar", self.location.origin);
  if (url.origin !== self.location.origin) return;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (list) => {
    const open = list.find((one) => /^\/(kabinet|panel|ilova)/.test(new URL(one.url).pathname));
    if (!open) return self.clients.openWindow(url.href);
    await open.focus().catch(() => null);
    return open.navigate(url.href).catch(() => self.clients.openWindow(url.href));
  }));
});
