importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// --- THÊM ĐOẠN NÀY ĐỂ ÉP CẬP NHẬT ---
self.addEventListener('install', (event) => {
    self.skipWaiting(); // Kích hoạt ngay lập tức
});

self.addEventListener('activate', (event) => {
    event.waitUntil(clients.claim()); // Kiểm soát các tab ngay lập tức
});
// ------------------------------------

const firebaseConfig = {
    // ... (Giữ nguyên config cũ của bạn) ...
    apiKey: "AIzaSyAJasDp1jt-1WpmWcdSO7CMmm4XyOEdlxs",
    authDomain: "vinhprintshop.firebaseapp.com",
    projectId: "vinhprintshop",
    storageBucket: "vinhprintshop.firebasestorage.app",
    messagingSenderId: "210161218724",
    appId: "1:210161218724:web:d60b386d4cc814b5b46231",
    measurementId: "G-NJX87GF0NH"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[SW] Nhận tin nhắn background:', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
    
    // Thêm tag để không bị trùng lặp thông báo
    tag: 'simple-push-notification-tag',
    
    // Quan trọng: requireInteraction giữ thông báo luôn hiện đến khi user bấm tắt
    requireInteraction: true 
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});