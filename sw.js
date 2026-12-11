// Cチーム早見表の入口ページ用。インストールに必要な最低限のサービスワーカー（中身はキャッシュせず、そのままネットにつなぐ）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
