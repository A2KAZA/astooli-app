// Firebase Cloud Messaging service worker for the PWA.
// Shows push notifications (e.g. "طلب توصيل جديد") when the app tab is closed or in the background.
// The Firebase JS SDK registers this file automatically at /firebase-messaging-sw.js.

importScripts("app-config.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

const cfg = (self.APP_CONFIG && self.APP_CONFIG.firebase) || {};

if (cfg.apiKey && cfg.projectId && cfg.messagingSenderId && cfg.appId) {
  firebase.initializeApp(cfg);
  const messaging = firebase.messaging();

  // Messages with a `notification` block are displayed by the SDK itself.
  // Data-only messages are displayed here so they are not lost.
  messaging.onBackgroundMessage((payload) => {
    if (payload.notification) return;
    const data = payload.data || {};
    const title = data.title || "تنبيه من نظام التوصيل";
    self.registration.showNotification(title, {
      body: data.body || "",
      icon: "icons/Icon-192.png",
      badge: "icons/Icon-192.png",
      dir: "rtl",
      lang: "ar",
      tag: data.order_id ? "order-" + data.order_id : undefined,
      renotify: true,
      data: data,
    });
  });
}

// Tapping a notification focuses the open app, or opens it.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const scope = self.registration.scope;
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windows) => {
      for (const client of windows) {
        if (client.url.startsWith(scope) && "focus" in client) return client.focus();
      }
      return clients.openWindow(scope);
    })
  );
});
