/* 장기 · 마지막 수 표시 — 오프라인 실행용 서비스워커 (GitHub Pages 정적 호스팅)
   페이지·글꼴·아이콘을 캐시해 두었다가, 네트워크가 없어도 홈 화면 앱이 바로 열리게 한다.
   파일을 바꿔 배포할 때는 아래 CACHE 이름의 버전을 올린다. */
const CACHE = 'janggi-lastmove-v1';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './fonts/pretendard-subset.woff2',
  './fonts/hahmlet-subset.woff2',
  './fonts/hanja-subset.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    })
  );
});
