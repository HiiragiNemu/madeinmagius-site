const VERSION = "eb7c69c48e9c0bc42f82400b"
const FILES = {
  "index.html": "sha256-7+t47ScSXiOIxqbAMAVl+0Tl2TTs+T/ZFHAPMWwLMxc=",
  "style.css": "sha256-cHNcZ0eQTpG7kVuj7rdu86nnmIGo1VTEULmQRsOvcYA=",
  "app.js": "sha256-Vbx4BvMUztbTFU6mJDXmfHun+ywYeDU/YZQEL1Xii1k=",
  "manifest.webmanifest": "sha256-RpNOP1V/iDylzBg0w9YNmOiETC7dYs1QrqYcwt/Yq98=",
  "app-icon.svg": "sha256-271UAqU2iyyu1Qwafp++eBKa81yiuw/NMmP6Q1wkHi0=",
  "app-icon-192.png": "sha256-16IfcYBGWmmpboSn2igWc5aMpKKM/LTAYMN2jBm7uQY=",
  "app-icon-512.png": "sha256-4nSJay/3K7RTCT+aCqq21I4o3nUcW401gejTTQUJ5yQ=",
  "fonts/fusion-pixel-12px-monospaced-ja.2026.07.20.woff2": "sha256-xZxAZz/n5mQWk9qTIkWWyIr0+uRkYR+okTG+jsvesyo=",
  "fonts/fusion-pixel-12px-monospaced-zh_hans.2026.07.20.woff2": "sha256-egiqK/iXDRC8D5Aukla4ZijxfhGe/Nm7zWxKFpKQ2Gc="
}
// build.mjs supplies VERSION and FILES (an exact path -> SRI map).
const scope = self.registration.scope
const prefix = 'nightdesk:' + scope + ':'
const current = prefix + VERSION
const index = new URL('index.html', scope).href
// Static hosts can redirect index.html to its canonical directory URL.
const shell = new Map(Object.entries(FILES).map(([name, hash]) => [
  name === 'index.html' ? scope : new URL(name, scope).href, hash
]))

// Install a complete, matching release or keep the previous one. Do not force
// an update while another window may be editing an unsaved story.
self.addEventListener('install', event => {
  const requests = Array.from(shell, ([url, integrity]) => new Request(url, {
    integrity, cache: 'reload', mode: 'same-origin', credentials: 'omit', redirect: 'error'
  }))
  event.waitUntil(caches.open(current).then(cache => cache.addAll(requests)))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name =>
      name.startsWith(prefix) && name !== current && /^[a-f0-9]{24}$/.test(name.slice(prefix.length))
    ).map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

// Only static shell files. Never store runtime fetches, shared URLs, photos,
// drafts, LAN data or unrelated resources on the same origin.
self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || request.headers.has('range')) return
  const url = new URL(request.url)
  url.hash = ''
  if (request.mode === 'navigate') url.search = ''
  const key = url.href === index ? scope : url.href
  if (!shell.has(key)) return
  event.respondWith(caches.match(key, { cacheName: current }).then(hit => hit || fetch(request)))
})
