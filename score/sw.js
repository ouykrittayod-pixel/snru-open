// ให้ติดตั้งเป็นแอปได้ · ไม่เก็บแคช (ข้อมูลมาจากระบบสดเสมอ)
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){});
