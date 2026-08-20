const cache_name = "tea_shop";

const static_assets = ["./", "./index.html", "./js/main.js", "./css/w3.css"];

self.addEventListener("install", (event)=> {
    console.log("Service worker installing...");
    event.waitUntil(
        caches.open(cache_name)
            .then((cache) => {
                return cache.addAll(static_assets);
            })
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;

    if(request.url.includes("/api/")) {
        event.respondWith(networkFirst(request));
        return;
    }

    event.respondWith(cacheFirst(request));
});

async function cacheFirst(request) {
    const cached = await caches.match(request);
    if(cached) {
        return cached;
    }

    return fetch(request);
}

async function networkFirst(request) {
    try {
        console.log("Trying network", request.url);
        const response = await fetch(request);
        return response;
    }
    catch(error) {
        console.log("Network failed. Checking cache");

        const cached = await caches.match(request);
        if(cached) {
            return cached;
        }

        return new Response(
            JSON.stringify({
                error: "Offline"
            }),
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }
}


self.addEventListener("activate", (event) => {
    console.log("Service worker: activating....");
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.filter((cacheName) => {
                        return(cacheName !== cache_name);
                    })
                )
            })
            .map((cacheName) => {
                console.log("Deleting old cache", cacheName);
            })
    );
});