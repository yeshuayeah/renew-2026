"""產生每家攤商的分享頁 s/<攤商編號>/index.html。
分享到 LINE、FB 時會顯示該攤商的第一張照片和店名，打開後自動跳到網站上的攤商頁。
data/vendors.js 有新增攤商、改店名、換照片後，重新執行一次：python3 tools/make-share.py
"""
import json, os, re, html, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://yeshuayeah.github.io/renew-2026/'
src = open(os.path.join(ROOT, 'data/vendors.js'), encoding='utf8').read()
rows = [json.loads(l.rstrip().rstrip(',')) for l in src.split('\n') if l.startswith('["V')]
out = os.path.join(ROOT, 's')
shutil.rmtree(out, ignore_errors=True)
for r in rows:
    vid, name, cat, area, stall, social, post, desc, about, pics = r[:10]
    if not name: continue
    vl = vid.lower()
    where = f'攤位 {stall}' if stall else (f'{area} 區' if area else '')
    title = f'{name}｜2026 耶YEAH!市集'
    d = re.sub(r'\s+', ' ', (desc or '')).strip()
    d = f'{where}・{d}' if where else d
    img = BASE + 'assets/vendors/' + pics[0] if pics else BASE + 'assets/brand/og-image.jpg'
    e = html.escape
    page = f'''<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(d)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="耶YEAH!市集">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(d)}">
<meta property="og:url" content="{BASE}s/{vl}/">
<meta property="og:image" content="{img}">
<meta property="og:locale" content="zh_TW">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url=../../#v-{vl}">
<link rel="canonical" href="{BASE}#v-{vl}">
<script>location.replace('../../'+location.search+'#v-{vl}')</script>
</head>
<body style="font-family:sans-serif;text-align:center;padding:40px">
<p>正在前往「{e(name)}」…</p>
<p><a href="../../#v-{vl}">沒有自動跳轉請點這裡</a></p>
</body>
</html>
'''
    os.makedirs(os.path.join(out, vl), exist_ok=True)
    open(os.path.join(out, vl, 'index.html'), 'w', encoding='utf8').write(page)
print(len(os.listdir(out)), 'share pages')
