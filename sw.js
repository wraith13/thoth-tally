const CACHE_NAME = "web-media-player-20261230080952";
const REGULAR_ASSETS = // embeded from ./resouce/regular-assets.json
[
    "./",
    "./image/appicon.png",
    "./image/favicon.png"
];
const WEB_MANIFEST_ASSETS =// embeded from ./locale/generated/web-manifest-assets.json
[
    "./web.manifest/generated/en.json",
    "./web.manifest/generated/ja.json"
];
const ASSETS = REGULAR_ASSETS.concat(WEB_MANIFEST_ASSETS);
self.addEventListener
(
    "install",
    event =>
    {
        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
        self.skipWaiting();
    }
);
self.addEventListener
(
    "activate",
    event =>
    {
        event.waitUntil
        (
            caches.keys().then
            (
                keys => Promise.all(keys.map(k => (k !== CACHE_NAME ? caches.delete(k): Promise.resolve())))
            )
        );
        self.clients.claim();
    }
);
self.addEventListener
(
    "fetch",
    event =>
    {
        event.respondWith
        (
            Promise.race
            ([
                fetch(event.request),
                new Promise((_, reject) => setTimeout(() => reject(new Error("fetch timeout")), 5000))
            ])
            .then
            (
                response =>
                {
                    if (response && 200 === response.status)
                    {
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME)
                            .then(cache => cache.put(event.request, responseToCache));
                    }
                    return response;
                }
            )
            .catch(() => caches.match(event.request))
        );
    }
);
