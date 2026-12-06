/* 離線備援（Service Worker）
   ・第一次打開網站後，把網頁、資料、字型、地圖、小人物和攤商小頭像存在手機裡，現場沒訊號時也能看。
   ・網頁本身（index.html）每次都先上網拿最新版，拿不到才用存起來的，所以更新會照常生效。
   ・只處理本網站的檔案；GoatCounter 計數、代禱牆、照片上傳等外部網站的請求完全不經過這裡，計數不受影響。
   ・之後如果要大改快取方式，把 CACHE 的版本號改掉即可（舊的會自動清掉）。 */
const CACHE = 'yeah-2026-v1';
const SCOPE = self.registration.scope;

const toWebp = f => (/^char-/.test(f) ? 'characters/' : /^(logo|kv|wordmark)-/.test(f) ? 'brand/' : 'illustrations/') + f.replace(/\.png$/, '.webp');

async function precacheList() {
  const files = new Set(['./', 'index.html']);
  const grab = async u => { try { const r = await fetch(u, { cache: 'no-store' }); return r.ok ? await r.text() : '' } catch (e) { return '' } };
  const html = await grab('index.html');
  /* index.html 裡直接寫到的檔案（含 ?v= 版本號） */
  for (const m of html.matchAll(/(?:src|href)="((?:data|assets)\/[^"#]+)"/g)) files.add(m[1]);
  for (const m of html.matchAll(/['"`]((?:assets)\/[\w\/.-]+\.(?:webp|woff2|jpg))/g)) files.add(m[1]);
  for (const m of html.matchAll(/url\((assets\/[^)]+)\)/g)) files.add(m[1]);   /* 字型 */
  /* 程式和資料裡用到的小人物、插圖 */
  const ev = await grab((html.match(/src="(data\/event\.js[^"]*)"/) || [])[1] || 'data/event.js');
  for (const m of (html + ev).matchAll(/['"]((?:char|tree|trees|house|note|notes|string|star|face|piano|kv|wordmark)[\w-]*\.png)['"]/g)) files.add('assets/' + toWebp(m[1]));
  for (const m of ev.matchAll(/'(assets\/[^']+)'/g)) files.add(m[1]);   /* 節目表圖片等 */
  for (const n of (html.match(/const P=\[([^\]]+)\]/) || ['', ''])[1].matchAll(/'([\w-]+)'/g)) files.add('assets/characters/char-' + n[1] + '.webp');
  /* 攤商列表的小頭像 */
  const vj = await grab((html.match(/src="(data\/vendors\.js[^"]*)"/) || [])[1] || 'data/vendors.js');
  for (const m of vj.matchAll(/^\["(V\d+)"[^\n]*\["V\d+_\d+\.jpg/gm)) files.add('assets/vendors/' + m[1] + '_s.jpg');
  return [...files];
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const list = await precacheList();
    /* 一個一個存，某個檔案失敗不影響其他 */
    await Promise.all(list.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !req.url.startsWith(SCOPE)) return;   /* 外部網站（計數、代禱牆…）不處理 */

  if (req.mode === 'navigate') {
    /* 網頁：先上網拿最新版（等 4 秒），失敗才用存起來的 */
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej('timeout'), 4000))]);
        if (net && net.ok && !url.pathname.match(/\/(s|gift)\/[^/]*$/)) c.put('index.html', net.clone());
        return net;
      } catch (err) {
        return (await c.match(req, { ignoreSearch: true })) || (await c.match('index.html')) || Response.error();
      }
    })());
    return;
  }

  /* 其他檔案：有存就先用（快），同時在背景更新 */
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req);
    const net = fetch(req).then(r => { if (r && r.ok && r.type === 'basic') c.put(req, r.clone()); return r }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit }
    return (await net) || Response.error();
  })());
});
