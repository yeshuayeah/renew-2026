# 耶YEAH!市集 2026 RENEW — 攤位地圖網站

活動日期：2026/12/12（六）–12/13（日）15:00–20:30，台塑王氏昆仲公園
網址：https://yeshuayeah.github.io/renew-2026/

網站是純靜態網頁，放在 GitHub Pages，不需要伺服器或資料庫。改檔案、上傳到 GitHub，1～2 分鐘後網站就會更新。

## 資料夾結構

```
renew-2026/
├── index.html              網頁本體（版面、地圖、程式）——一般不需要改
├── README.md               這份說明
├── data/
│   ├── vendors.js          ★ 攤商資料、貨卡車車位（最常改）
│   └── event.js            ★ 營業時間、活動日期、節目表
└── assets/
    ├── fonts/              阿里巴巴普惠體（只含網站用到的字）
    ├── brand/              logo、RENEW! 主視覺字（kv-renew-2026-text 是高解析版；wordmark-renew 只有 RENEW! 字樣、wordmark-yeah-2026 是「耶YEAH!市集 2026」字樣）
    ├── characters/         角色圖（char-*.png）
    ├── illustrations/      聖誕樹（tree-*、trees-pair）、房子（house-*）、音符（note-* 單音、notes-* 雙音）、燈串（string-lights*）、星星（star-*）、琴鍵（piano-keys-wave）、表情（face-pink）
    └── vendors/            攤商照片（依固定 ID 命名）
```

攤商資料的來源是「RENEW2026_攤商資料整合.xlsx」的攤商總表，固定 ID（V001…）兩邊一致。

## 常見工作

### 1. 改攤商資料（data/vendors.js）
`LIST` 裡一家一行，欄位依序：

`[固定ID, 店名, 類別, 區域, 攤位編號, 社群連結, IG介紹貼文, 一句介紹, 完整介紹, 照片檔名, 販售商品內容]`

- 類別只能是：熟食、甜點、飲品、文創
- 區域：A（貨卡車）、B、C、D；攤位編號例如 `'B5'`
- 不知道的欄位填 `''`，照片沒有填 `[]`
- 文字裡如果有英文單引號 `'`，整段要用雙引號 `"..."` 包起來
- 新增攤商：複製一行改內容，固定 ID 不要重複

### 2. 活動當天填貨卡車車位（data/vendors.js 的 SLOTS）
```
const SLOTS={
 'A1':'力正讚好韓式炸雞',
 'A2':'DDMT pizza',
};
```
店名要跟 `LIST` 一字不差，同一個車位不要出現兩次。沒填的貨卡車會顯示「位置當天公布」。

### 3. 攤商照片（assets/vendors/）
- 封面（RENEW 宣傳卡）：`V046_00.jpg`
- 其他照片：`V046_01.jpg`、`V046_02.jpg`…
- 列表頭像：`V046_s.jpg`（160×160 正方形，商品特寫）
- 建議：寬度 720～800px、JPG，單張 200KB 以內
- 放好照片後，要在 `LIST` 那一家的「照片檔名」欄列出檔名，例如 `["V046_00.jpg","V046_02.jpg"]`
- 頭像不見時網頁會自動改用角色圖，不會破圖

### 4. 營業時間、節目表（data/event.js）
- `OPEN`、`CLOSE`：營業時間，倒數和「市集進行中」都看這裡
- `SCHEDULE_READY`：節目表公布了沒。`false` 時活動時間頁只顯示「節目表即將公布」，改成 `true` 才會顯示節目表
- `STAGES`：每個舞台（主舞台、小舞台）的節目，`days` 裡每天的節目 `[開始, 結束, 節目名稱, 說明]`
- `RECUR`：聖誕老人巡場時段（只顯示在 `santa:true` 的舞台）
- 目前節目是**範例**，正式節目確定後替換；`S0`、`S1` 是時間表的起訖時間

### 5. 預覽活動當天的畫面
網址後面加 `?now=時間`，例如：
`https://yeshuayeah.github.io/renew-2026/?now=2026-12-12T16:30#schedule`

節目表還沒公布（`SCHEDULE_READY=false`）時，想先看節目表效果，網址加 `?preview`：
`https://yeshuayeah.github.io/renew-2026/?preview#schedule`（可以和 `now` 一起用：`?preview&now=2026-12-12T16:30`）

### 7. 裝置藝術介紹（data/event.js 的 ARTS）
地圖上點「心的角落」「羽翼之座」（作品或藍色泡泡）會跳出介紹。介紹文字填在 `ARTS` 的 `desc`，留空時顯示「作品介紹即將公布」。

### 6. 分享預覽圖
貼到 LINE / FB 時顯示的圖是 `assets/brand/og-image.jpg`（1200×630），文字在 index.html 開頭的 `og:` 標籤。
更新圖片後 LINE 可能會快取舊圖一段時間。

## 上傳到 GitHub 的注意事項
- **改了 data/ 裡的檔案後，把 index.html 裡 `event.js?v=…`、`vendors.js?v=…` 的數字改掉**（例如改成當天日期），手機才不會拿到舊的資料檔
- GitHub 網頁一次最多上傳 100 個檔案，多的要分批
- 拖「檔案」到目標資料夾裡；拖「資料夾」會多一層資料夾
- 手機看不到更新時，關掉分頁重開，或等幾分鐘（瀏覽器快取）
- 瀏覽人數用 GoatCounter（yeshuayeah.goatcounter.com），計數器數字最多延遲 4 小時

## 還沒完成的事
- D 區（28 攤）與 B33、B34 還沒有地圖位置，目前只在攤商頁顯示編號
- 節目表是範例，尚未公布（`SCHEDULE_READY=false`）
- 一片花磚 V036_02.jpg 原檔損壞

### 8. 字型（阿里巴巴普惠體 Bold 2019 版，全站統一）
為了讓手機載入快，`assets/fonts/` 只放網站用到的約 1500 個字。新增攤商或文字後若有字顯示成別的字型，用 `tools/subset-font.py` 重新產生（步驟寫在檔案開頭，需要原始字型檔 Alibaba PuHuiTi Bold（2019 版））。

### 9. 場地地圖的底圖
- 地圖背景是設計師的圖：`assets/map/map-full.webp`（含標記）。純底圖 `map-base.webp` 和各標記 `assets/map/markers/` 留著以後改圖用。
- 攤位格子、裝置藝術的點擊範圍是程式疊上去的，座標用原圖像素（6586×4500），寫在 index.html 的「位置＝底圖上的黃線」那一段。
- 換新底圖時，尺寸維持 6586×4500、黃線位置不變，直接覆蓋 map-full.webp 就好；位置有變的話要一起改座標。

## 10. Gift Trail 分享頁
- 活動專頁在 `#gift`，內容在 `data/event.js` 的 `TRAIL`。
- 對外分享請用 `https://yeshuayeah.github.io/renew-2026/gift/`：這頁只放分享預覽圖（`assets/brand/og-gift.jpg`）和標題，打開後會自動跳到 `#gift`。

## 11. 圖片（WebP）
- 小人物、插圖、主視覺、地圖標記的原圖是 PNG，網頁實際載入同名的 `.webp`（縮到需要的大小，檔案約小 70%）。
- 新增或替換 PNG 後，要一起產生 WebP（最長邊：小人物 300、插圖 420、主視覺 1100、地圖標記 320）。

## 12. 離線備援（sw.js）
- 第一次打開後，網頁、資料、字型、地圖、小人物、攤商小頭像會存在手機裡，沒訊號也能看。
- 網頁本身每次都先抓最新版；`data/*.js` 靠 `?v=` 更新，記得照舊改版本號。
- 只處理本網站的檔案，GoatCounter 計數、代禱牆、照片上傳不經過它。

## 13. 攤商分享頁（s/）
- 每家攤商有自己的分享網址 `…/renew-2026/s/v046/`，LINE、FB 預覽會顯示該攤商的照片和店名，打開後自動跳到攤商頁。
- 攤商頁的「分享」按鈕已經用這個網址。改了店名、介紹或照片後執行：`python3 tools/make-share.py`

## 14. A 區貨卡車車位（Google 試算表即時更新）
- `data/vendors.js` 的 `TRUCK_SHEET` 是試算表的 CSV 網址：`https://docs.google.com/spreadsheets/d/<試算表ID>/gviz/tq?tqx=out:csv&sheet=車位`。試算表要設成「知道連結的任何人」至少可檢視。
- 試算表第一欄「車位」（A1～A16）、第二欄「攤商名稱」（從下拉選單選）。留白的攤商網頁顯示「位置當天公布」。
- 網頁每 2 分鐘、以及手機切回網頁時會重新抓；試算表一改就讀得到，沒有發布延遲。抓不到時用上次抓到的結果，再不行用 `SLOTS`。
