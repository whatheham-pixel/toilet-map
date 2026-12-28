// Only for notifications to the admin; pages are not cached here.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let news = {};
  try {
    news = e.data.json();
  } catch {}
  e.waitUntil(self.registration.showNotification(news.title || '台灣廁所地圖', {
    body: news.body || '有新的回報等你處理。', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'review', renotify: true,
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const page = new URL('admin/', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((open) => {
    const there = open.find((c) => c.url.startsWith(page));
    return there ? there.focus() : self.clients.openWindow(page);
  }));
});
