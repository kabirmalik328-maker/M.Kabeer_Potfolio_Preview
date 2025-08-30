'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "26aa78454d52b90ce1b771ab392f0cde",
"assets/AssetManifest.bin.json": "572014057bd4da31072a0bc944713043",
"assets/AssetManifest.json": "260d8b991d8451e13439529b8615fa59",
"assets/assets/fonts/sta/OpenSans_Condensed-Bold.ttf": "9a8b3d4395da2a08ae86ec6392408b78",
"assets/assets/fonts/sta/OpenSans_Condensed-Regular.ttf": "f9a3a9e32baf605db0382cd39021424a",
"assets/assets/fonts/static/Montserrat-Regular.ttf": "38712903602f88435ddddec98862f8b8",
"assets/assets/images/canva.png": "d1f49c1051f2638c31f9c4ba0b5a29ec",
"assets/assets/images/center.jpg": "a5a65139df9fa0368c61661cafcfb957",
"assets/assets/images/contact.jpg": "6f633e135cd54db81e600d99e902e514",
"assets/assets/images/css.png": "0a5c1f226525c799a1805ede360e662d",
"assets/assets/images/dart.png": "2b879e6b87497e631d8251e59853cc14",
"assets/assets/images/Devsinn.jpg": "30ff363dccee17fbbfa534842b0621e5",
"assets/assets/images/Facebook.png": "e7599d07ba0bcec49383b339f2718b61",
"assets/assets/images/flutter.png": "92e891eff8d28ea388c2404d08bdb841",
"assets/assets/images/git.png": "9efbf790c3f31a5ca33ad0e57fc93142",
"assets/assets/images/github.png": "1f9d9a8c8cfb8965fdceccc18cc42b25",
"assets/assets/images/html.png": "7a02936a3f8bcef7d0706b2693fecb7f",
"assets/assets/images/java.png": "b964db58724ec2feb9f15fe0bf611075",
"assets/assets/images/k.png": "0f3332ba8a71a26c53a555ef1d06cf04",
"assets/assets/images/kabeer.png": "4751b9424cfe2c7a17e674875fccc756",
"assets/assets/images/kabeerb.jpeg": "ca2a92c0289c50ae2ada87432989bf9a",
"assets/assets/images/kaber.png": "e6648cd5c72ccad27fc87cb977b1c5fa",
"assets/assets/images/linke.png": "ca08559d88ae54324f451b9757f2e42f",
"assets/assets/images/post.png": "2967240be208d96adbbaf852da3ec56f",
"assets/assets/images/postman.png": "9b95485e7c766c5f650d40d30b1d8ce2",
"assets/assets/images/posts.png": "41f153808a98328ecff5b2cb6faafa9e",
"assets/assets/images/profile1.png": "73abbaa54d672126fd39b5f72a764077",
"assets/assets/images/ss.png": "25a975a18b4cc2ba7ee4990ec639150c",
"assets/assets/images/sup.jpg": "f388a46bf0b50e6ed2edc8cf6e6e1890",
"assets/assets/images/sw.png": "0f48b3734c8bb087796e093db7b164f7",
"assets/assets/images/swa.png": "7f46b0d37ac9599ba72846695a8ef3e9",
"assets/assets/images/virtual.jpg": "78bc031f23b2854177dfa9141cbdb277",
"assets/assets/images/WhatsApp.png": "c56fcba5dbd7077c7d3da5e99f968dfd",
"assets/FontManifest.json": "9407e1071d73a286e3932010ead7554a",
"assets/fonts/MaterialIcons-Regular.otf": "e19ce35bba1b78d8c5c0c15d617e1091",
"assets/NOTICES": "2958f70ef994ecfb6410430f5e0d586b",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "928d974d685af1febcce34d0b1fc3bb2",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "6f41d8bdbab5ca585f67d5049eefb1f5",
"/": "6f41d8bdbab5ca585f67d5049eefb1f5",
"main.dart.js": "f43e1221c778ec9ba766a9a8d7cbeae0",
"manifest.json": "59071c726b6bf49d1fb367e02ac4457a",
"version.json": "4a5423b49575ed2828f4b9fc45d11716"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
