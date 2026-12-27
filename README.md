# WORLDWIRE｜全球新聞工作台

為每天大量閱讀外文新聞的國際新聞記者製作的繁體中文介面，保留英語、日語、韓文原標題、RSS 摘錄與原文連結。

## 功能

- 140 個追蹤入口：86 個媒體及智庫 RSS 來源，加上 54 個專題、研究及擴充媒體入口。原有來源（含 8 個日語頻道、7 個韓文頻道與 29 個智庫與研究來源），涵蓋亞洲、中東、歐洲、北美洲、南美洲、非洲及大洋洲。
- 新增日語來源：NHK（綜合／國際／經濟）、朝日新聞、每日新聞、共同通信社、時事通信、ITmedia NEWS。
- 新增韓文來源：聯合新聞、韓民族日報、京鄉新聞、東亞日報、朝鮮日報、SBS 政治、ZDNet Korea。
- 新增智庫：Global Taiwan Institute、Pacific Forum、ISEAS Fulcrum、MERICS、SWP、Atlantic Council、Stimson、ISDP、East-West Center、AEI、Hudson。RUSI 已更新為官方出版品 RSS。
- **政治與經濟**、軍事、**醫療與健康（含科技）**、**藝術與娛樂**圖示分類；新增 **台灣**、**F-16** 獨立專區。
- **付費報導**獨立圖示與專區：訂閱來源或 RSS 標示受限的文章集中展示。
- **智庫報告**獨立圖示與專區：依 Taiwan、China、Chinese、Asia-Pacific、Indo-Pacific、East Asia、South China Sea、cross-strait 等字詞篩選標題及摘錄。
- 英／日／韓／法／德／西／越／印尼／泰語言篩選、多語分類、搜尋、來源所在地區篩選、來源篩選、24 小時／7 天篩選、依時間排序、分批顯示、標題與網址去重。
- 收藏保存在目前瀏覽器的 localStorage，沒有帳號同步。
- 頁面可見時每五分鐘更新，顯示來源成功／失敗狀態。

## 區域新聞與研究擴充

新增東南亞、中國與港澳、日韓專區。東南亞收錄新加坡、馬來西亞、越南、泰國、緬甸、寮國、印尼的英文來源，直接來源優先於新聞索引。日韓區只展示英文報導。

中國與港澳納入界面公開首頁文章清單、澎湃的限站新聞索引、香港電台本地新聞及澳門 Macao Daily Times、Macao News。界面列表沒有時間欄位時標示日期未提供。搜尋索引保留提供者標記。

Brookings 使用官方 WordPress 公開文章 API，保留標題、摘要及原文連結，依台灣、中國與亞太關鍵字篩選。另加入美國陸軍戰爭學院 Parameters、海軍戰爭學院 Review 與 CMSI China Maritime Reports，以及 War on the Rocks。既有智庫以外新增的來源仍包括研究評論，未聲稱全部都是正式報告。

## 台灣與 F-16 專題

**台灣**：保留原有英、日、韓等來源的台灣內容，另透過 Google 新聞搜尋 RSS 追蹤六種語言，無法取得時自動改用 Bing 新聞 RSS；並直接讀取 RFI、France 24、Le Monde、Spiegel、DW、VnExpress、Thanh Niên、Tuổi Trẻ、ANTARA、Matichon、Khaosod 的相關或國際新聞 RSS。

| 語言 | 關鍵字 |
| --- | --- |
| 法文 | Taïwan、Taiwan |
| 德文 | Taiwan |
| 西班牙文 | Taiwán、Taiwan |
| 越南文 | Đài Loan |
| 印尼文 | Taiwan |
| 泰文 | ไต้หวัน |

**F-16**：比對英文來源中的 F-16、F16、F 16、Fighting Falcon 及型號變體，加入美國、英國、印度、澳洲版 Google 新聞索引，以及 The Aviationist、The War Zone、Breaking Defense、Air & Space Forces Magazine 的 RSS。只收符合詞組的內容，不將單獨 Viper 或 F-160 當作 F-16。

兩區都包含符合條件的付費文章及智庫內容並保留標記。依標題與 RSS 摘錄比對，不抓全文。搜尋索引呈現原媒體名稱，連結經 Google／Bing 新聞轉至原報導，畫面會標示實際使用的索引；無法確認的媒體所在地不推測。新聞索引是搜尋服務，不計入各洲新聞媒體家數。

去重先移除 Google 新聞附加的來源後綴，再正規化大小寫、全半形、標點與空白；相同標題只保留一則，優先保留原始 RSS 版本。不同語言或不同標題的同一事件仍會分開顯示。RSS 與搜尋索引均有收錄和更新限制，不代表網路上所有歷史或最新報導。

## 來源調整

已移除 Taipei Times，替換為美國 PBS News Hour 官方 RSS。新聞索引查詢排除其網域，並依來源名稱、文章網址及 RSS 原媒體網址過濾所有相關結果；既有本機收藏也會於開啟新版網站時清除該來源文章。其他媒體針對 Taipei Times 的報導不因標題提及該名稱而自動排除。

## 各洲新聞媒體涵蓋

只計不同新聞媒體品牌；BBC 與 NHK 的多個頻道各算一家，20 個智庫另列。分類依媒體主要所在地或編輯部，亞洲包含中東，不是文章發生地。

| 大洲 | 不同新聞媒體 |
| --- | ---: |
| 亞洲 | 20 |
| 歐洲 | 10 |
| 非洲 | 8 |
| 北美洲 | 11 |
| 南美洲 | 8 |
| 大洋洲 | 11 |

南極洲不設定六家本地媒體目標；南極相關報導仍由全球來源涵蓋。網站顯示各洲的收錄媒體數、目前連線媒體數及智庫數；點擊大洲卡片可查看媒體清單。收錄數不代表每家目前都能連線。

本次新增：The Namibian、Punch、MyJoyOnline、Premium Times、The New Times、Newsroom、PNG Post-Courier、The Rio Times、MercoPress、Cook Islands News、Peru Reports、Colombia Reports、Brazil Reports、Latin America Reports、Argentina Reports、Island Times、Kaniva Tonga、FBC News、Pacific Islands News Association、Matangi Tonga、Islands Business、Daily Trust。

## 自動維護媒體來源

Cloudflare 每 15 分鐘檢查一批 RSS，每個媒體頻道約每六小時檢查一次。連線錯誤、非 RSS 回應，或缺少可用標題與 HTTP(S) 文章網址會記為失敗。成功後歸零。連續三次失敗即停用，並在「來源與連線」保留停用原因。新聞搜尋索引與智庫另行管理，專題未命中關鍵字也不計為失敗。

每週一上午 09:00（台北時間）檢查停用名單，從同洲候補中驗證並補入其他媒體。這版有 15 個候補，涵蓋六大洲。若同洲候補都已使用或無法取得文章，來源會維持等待狀態。候補名單由維護者更新，停用來源不會再被請求。

正式環境使用 `SOURCE_HEALTH` D1 綁定。自行部署時可修改 `wrangler.jsonc` 內的資料庫設定，並先用 `source-health.sql` 建表。可執行 `node scripts/check-source-health.mjs` 驗證停用與替換流程。

## 本機執行

需要 Node.js 22 或以上。基本預覽與檢查不需要安裝套件。

```sh
npm run check
npm start
```

開啟 http://127.0.0.1:4173 。可用 PORT 環境變數更換埠號。RSS 需要可連線的網路。

## 部署成公開網站

這個網站有 `/api/feed` 伺服器端 RSS 代理，不能單靠 GitHub Pages 靜態託管提供完整功能。GitHub 儲存庫用於公開程式碼；網站服務可部署至 Cloudflare Workers。

安裝官方 Wrangler，登入自己的 Cloudflare 帳號，再部署：

```sh
npm install --save-dev wrangler
npx wrangler login
npm run deploy
```

Wrangler 會顯示部署網址。第一次 npx 或 npm 安裝需要網路；Cloudflare 帳號的方案與流量限制適用。若供團隊長期使用，建議鎖定 Wrangler 版本並提交產生的 lockfile。

官方說明：[Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)。

## 檔案

| 路徑 | 用途 |
| --- | --- |
| `worker/index.js` | Cloudflare Worker、允許的 RSS 來源、嵌入式前端 |
| `wrangler.jsonc` | Worker 部署設定 |
| `scripts/preview.mjs` | Node 本機預覽 |
| `scripts/check.mjs` | 無網路驗證 |

新增來源時，編輯 `worker/index.js` 開頭的 `feeds` 陣列。格式為 `[名稱, 國家或地區, 區域, RSS網址, 選填分類, 是否付費來源, 語言代碼 en/ja/ko]`；分類 `智庫` 會啟用相關關鍵字篩選。

## 已知限制

- RSS 是盡力取得，不能保證涵蓋每個國家、媒體或所有文章，也不是逐秒推播。每次每個一般來源最多讀取 70 篇、專題來源最多 100 篇；沒有歷史資料庫。來源維護由伺服器排程執行，文章列表在開啟頁面時同步。
- 初期測試中，Brookings、RAND、Chatham House 的設定端點未成功回應；狀態頁會顯示失敗，需後續維護端點。其他來源也可能隨時變更。
- 主題採英文、日文與韓文關鍵字規則；未命中其他類別的報導歸入綜合，並非人工核實分類。
- 付費區按來源預設與 RSS 字詞判斷，可能包含可免費閱讀文章，也可能漏掉個別付費文章；不會登入、破解或繞過付費牆。
- 智庫區依標題／摘錄文字判斷，不下載全文，也包含政策評論；無法保證是正式研究報告，或找出僅在全文提到相關地區的內容。
- 專案只代理預設來源，沒有任意網址抓取介面。來源資料作為純文字顯示；原文連結限定 HTTP(S)。

## 內容權利

本專案不包含新聞全文資料庫。文章、標題、摘錄及媒體名稱的權利屬於各原始權利人。公開部署與商業使用前，應依各來源的 RSS 使用條款取得必要授權。程式碼目前未指定開源授權。

## 軍事新聞來源

The War Zone、The Aviationist、Breaking Defense、Air & Space Forces Magazine 已擴大為一般軍事新聞來源，加入 Naval News、Defense One、UK Defence Journal。所有可取得的 RSS 條目均可進入軍事分類，不再限定 F-16；符合 F-16 關鍵字的英文條目也會同步出現在 F-16 專區。這些一般媒體納入既有連續三次失敗停用及每週同洲候補機制。

## 中文重點頭條與品牌圖示

全球總覽上方每9秒輪播最多五則繁體中文頭條，可手動切換或暫停；減少動態偏好預設暫停。僅從每批執行時間前一小時已發布的英文 RSS 中，依台灣關聯與重大事件關鍵字排名，每類（軍事、政治、經濟、科技、東南亞）最多一則；缺稿不以舊聞補位。標示 AI 編譯、原媒體、原文連結與台北更新時間。

後台沿用15分鐘 Cron，每次檢查台北三小時批次（00、03、06、09、12、15、18、21時），以 D1 原子鎖確保同批只完成一次。首次開站可初始化空資料庫，之後訪客請求只讀取快取，不觸發編譯。上游失敗最多嘗試三次，保留上一批並標示延遲。無發布時間、超過一小時與未來時間的稿件不入選。

需要 Workers AI 綁定 `AI`，使用 `@cf/meta/llama-3.1-8b-instruct-fast`，僅傳送標題與短摘錄。D1 的 `headline_batches` 表會自動建立。AI 用量依帳號方案及額度計算。未設定 AI 時顯示服務未設定，不會假裝已翻譯。`node scripts/check-headlines.mjs` 驗證時間窗口、去重、排程鎖及失敗狀態。

Q版「小地球記者」是本專案原創 SVG，使用於品牌與 favicon；來源檔為 `assets/worldwire-logo.svg`，由 Worker `/logo.svg` 提供。

## 專區顯示與討論趨勢調整

中國與港澳以當地中文來源優先排序，保留當地英文來源作補充。日韓以當地日語、韓語來源優先；英文作補充，已標示付費或可能受限的文章只在付費報導區顯示。台灣專區依來源名稱、原媒體網址及導向網址排除 Facebook，並於搜尋查詢排除其網域；其他媒體針對 Facebook 的新聞仍可收入。付費判斷依來源預設、網址及 RSS 標示，未抓取全文或登入驗證每則付費牆。

新增「國際新聞討論趨勢」側欄卡片，使用既有 RSS 資料、零新增 AI 呼叫。比較近一小時與前一小時的主題報導量，至少兩家不同媒體提及才顯示；排除搜尋索引、智庫、Facebook，避免重複計數。這是跨媒體新聞關注主題，不是完整事件聚類或 Reddit 社群統計。Reddit 搜尋連結由使用者自行開啟；網站未讀取 Reddit、未捏造票數或留言數。卡片隨既有五分鐘同步更新，沿用原側欄響應式設定。

## Polymarket 官方行情與閱讀體驗

預測市場使用 Polymarket 官方網站嵌入元件：https://ticker.polymarket.com/ ，官方允許網站使用的說明：https://help.polymarket.com/en/articles/13364174-how-to-use-embeds 。使用 builder 產生的 Breaking News、Politics、Technology、Finance & Earnings 原始分類URL與參數。展開「預測市場觀察」後按載入才會連線，一次只載入一個48px iframe；可切換分類或停止。本站不擷取、代理、儲存、快取、AI編譯或再分發行情資料，也不建立交易或錢包功能。行情由官方元件更新並保留品牌。若來源不可用或地區限制，不提供繞過，只提供官方來源連結。Kalshi 未取得書面授權，仍未啟用。

新聞載入最多12個來源並行，初次載入逐批顯示與完成進度。五分鐘背景同步不直接重排正在閱讀的清單，新增結果由「有新報導，更新清單」按鈕套用。手動更新會直接套用。切換專區清除殘留篩選；清除篩選保留專區與其語言預設。新增精簡／舒適閱讀切換，偏好只存本機。手機版保留可展開的情報工具，不再隱藏新聞趨勢與研究卡片。

## 2026-12-06：台灣原文、中文來源與研究擴充

保留原有29個智庫與研究來源的名稱與URL，新增8個研究頻道（含Chatham House補充頻道）：SIPRI、CGD、IFPRI、arXiv Economics、BIS、IAEA及Federal Reserve。共158個基礎頻道；研究區37個頻道。依既有Taiwan／China／Asia-Pacific等關鍵字收錄，無相關題名或摘要時不強行收入。來源性質分為智庫評論、研究解讀、央行論文、國際組織出版與未必經同儕審查的預印本；不將每篇都宣稱為正式研究報告。

台灣區新增LRT立陶宛語RSS，辨識Taivanas、Taivano、Taivaną等詞形及Taiwan；重複標題沿用既有去重。社群排除擴充至Facebook、Instagram、Threads、X/Twitter、Reddit、TikTok、YouTube、微博、小紅書、B站、PTT、Dcard等，以來源名稱、來源網址、文章網址及可解碼的導向網址判斷；一般媒體報導社群事件不排除。台灣搜尋查詢同時排除主要社群網域。索引若未提供原始網址或可辨識來源，仍可能存在辨識限制。

中國港澳新增香港電台大中華／國際／財經RSS、中新網即時／國際／時政／大灣區RSS、澳門新聞局官方發布，以及正報的官方中文新聞列表。澳門新聞局清楚標成政府發布；正報電子報列表有收錄及更新延遲，不宣稱所有來源均零延遲。

非英文報導附「簡單中文解釋」。中文原文直接引用來源摘要，其他語言點擊展開才由現有Workers AI模型編譯一至兩句繁體中文，不抓付費全文。伺服器只接受已配置且啟用的來源ID及該RSS內文章URL，不接受使用者提供的任意文字、文章抓取或第三方網址代理。結果D1快取48小時，同篇併發鎖60秒；失敗冷卻15分鐘。全站每天最多80次新編譯、每次最多220輸出tokens（另有短標題與摘要輸入），以台北日界計算，額滿保留原文閱讀。服務資料表於首次請求自動CREATE IF NOT EXISTS，沿用既有AI與SOURCE_HEALTH綁定。

官方來源依據與連線驗證限制見 [研究筆記](research/source-expansion-2026-12-06.md)。新增檢查：`node scripts/check-explanations.mjs`。

供稿限制：正式站驗證時，CGD與正報回傳403，來源目錄如實顯示，沿用連續三次失敗停用機制；不繞過來源限制。其他新增RSS可讀，是否有入選文章仍依關鍵字及供稿批次而定。

## 2026-12-14：版面與AI科技擴充

取消左側欄，導覽移至橫向頁首；中間分類卡片放大，藍橙綠配色、黑色2px搜尋框，保留手機版排列。綜合分類按鈕改為AI與科技，科技不再併入醫療健康。新增ScienceDaily科技及科學、MIT人工智慧、MIT資訊工程、MIT研究、arXiv cs.AI及cs.LG，共165基礎來源、40研究頻道。官方目錄：https://www.sciencedaily.com/newsfeeds.htm 、https://news.mit.edu/rss 、https://info.arxiv.org/help/rss.html 。

研究篩選擴及全球AI、新科技，不再只限台灣、中國、亞太；相關報告、預測與研究論文可進智庫區，保留來源性質標記。趨勢只採英文、繁簡中文來源，並排除日韓文字標題。頭條改選最近24小時最新8則不重複報導，最多36個英文新聞來源，三小時更新；不足8則如實顯示。沿用一批AI編譯，使用新headline_batches_v2表啟用八則規則，保留舊表供回復。RSS及來源存取限制仍無法保證所有網路文章皆收齊。

## 2026-12-16：研究分類調整

AI與科技改為獨立專區，包含新聞、學術論文、AI與新科技研究，以及研究來源的預測／前瞻報告；即使同時提及台灣、亞太，也優先進AI與科技而不重複出現在智庫區。付費標記保留。智庫區限兩岸關係、亞太軍事、印太與區域安全相關研究，擴充日本、韓半島、菲律賓、澳洲、ASEAN、AUKUS、Quad及島鏈關鍵字。

新增RSIS官方出版品RSS（https://rsis.edu.sg/rss-2/）、CSIS官方分析列表（https://www.csis.org/analysis）、NBR官方出版列表（https://www.nbr.org/publications/）。列表只擷取標題與原文連結，不抓全文，不推測日期；如遭來源限制會如實顯示。原有研究來源保留，共168個基礎來源、43個研究來源。分類按題名與RSS短摘錄自動判斷，有關鍵字辨識限制。

補充：新增Jamestown Foundation與CSIS ChinaPower官方RSS候選，共170基礎來源、45研究頻道。正式站首輪RSIS回400、CSIS/NBR回403，保留真實失敗狀態並沿用三次失敗停用機制，不以繞過限制的方式抓取。擴充chip/chips、semiconductor詞形及biotechnology，避免晶片研究漏留在智庫區。

## 採編行事曆（2026-12-16）

新增上方「行事曆」入口，預設台北今天、當月及選取今天，過去日期不可選。月曆顯示西曆與農曆，紅色◈標示台灣國定假日／補假，藍色◎會議、橙色⚑賽事、紫色◆重要事件；點日期看來源與日期證據，另列接下來12筆重要日程。2026年底至2027年假日依人事總處官方日曆（https://www.dgpa.gov.tw/information?pid=12574&uid=83 、https://www.dgpa.gov.tw/information?pid=12983&uid=82），補假與本日分開；一般企業出勤依適用規定。2028後假日未核對時明確提示，不將週末誤標為國定假日。

Node ICU78.3對2027-02-06顯示臘月三十，與官方春節日不符，因此2026-12-09至2027年底使用官方農曆月首對照校正（https://www.hko.gov.hk/tc/gts/time/calendar/pdf/files/2027.pdf ，與人事總處日曆交叉核對）。其餘日期用Intl Chinese calendar，台北時區計算今天與日期界線。

零新增AI呼叫。從既有RSS標題／短摘要識別會議、賽事、選舉、發射、聽證、頒獎等詞與明確日期，要求將來／排定／舉行等語境；支援ISO、中文年月日、英文月份及日月格式。只收入今天至未來366天，來源報導須近30天；排除取消、延期、周年及無明確日期，無年份僅允許明確跨年語境。僅以報導提及日期列示，時間／活動時區不明時不推算；每筆標示「日期待核對」、來源連結與依據，不宣稱活動已由主辦單位確認。僅存公開事件資料於瀏覽器本機30天，來源重新同步時依新摘要重新判斷。同標題同日期去重，最多300筆，未來事件不受新聞列表篩選影響。

檢查：`node scripts/check-calendar.mjs`，涵蓋台北午夜、官方農曆與補假、無效日期、明確事件、取消／過期／未定日期排除、跨年、來源連結及去重。

台灣專區改為優先外國本地媒體：台灣媒體來源以媒體名稱及來源／文章網址（含編碼轉址）排除，包含中央社／Focus Taiwan、TaiwanPlus、Taipei Times、央廣／Rti、Taiwan News、Taiwan Today 及常見台灣媒體外語站。保留新加坡 CNA（channelnewsasia.com）；僅在文章標題提到台灣媒體不構成來源排除。
西文搜尋及專區分類聚焦邦交、中國立場、兩岸政治／安全關係，另有巴拉圭（ABC Color、Última Hora、La Nación、Hoy）及瓜地馬拉（Prensa Libre、La Hora、Soy502、Emisoras Unidas）本地媒體索引。越南文、印尼文保留廣泛追蹤，分別新增移工、貿易頻道，並以本地媒體來源網址核對；立陶宛保留 LRT 官方 RSS，新增 LRT／Delfi／15min／Lrytas／Verslo žinios 本地媒體索引及 Taivaniečių／Taipėjaus 等詞形。既有來源 ID 保持不變，追加 7 個頻道，共 177 個基礎來源、27 個台灣追蹤頻道（13 個搜尋頻道）。沿用去重、非英文簡單中文解釋、來源失敗停用與週檢機制。
新增驗證：`node scripts/check-taiwan.mjs`。7 個新增 Google News RSS 均實測 HTTP 200，來源標籤確認為當地媒體；索引收錄及來源限制仍可能造成延遲、缺漏。
實站修正：Cloudflare 執行端對 Google News 可能無法連線，改以精簡的 Bing RSS 備援查詢維持收錄；本地媒體核對支援 Bing 公開 apiclick 轉址內的原始網址，不需額外請求轉址目的地。保留完整 Google 主查詢、前端來源名單及台灣媒體排除規則。

## 原創 Q 版耶誕主題

頁首加入原創 SVG 耶誕老人、雪橇、兩隻麋鹿、雪人及冬夜雪景；全站採耶誕紅、森林綠、奶油白與金色，Logo 戴上耶誕帽。角色浮動、揮手、麋鹿步伐、星光及飄雪以 CSS 動畫呈現，不使用付費圖庫、第三方插圖、外部字型或動畫套件。

素材保存在 `assets/christmas-scene.svg`、`assets/worldwire-christmas-logo.svg`、`assets/christmas-theme.css`，同步內嵌於 Worker 供單檔部署。原版 `/logo.svg` 保留，節慶 Logo 使用 `/christmas-logo.svg`。按「暫停動畫」可停止所有新增角色與飄雪效果，設定存在本機；尊重 `prefers-reduced-motion`，手機減少雪花數量。裝飾不攔截滑鼠，保留原新聞資料、分類、搜尋、跑馬燈、行事曆及來源維護邏輯。

## 2027 跨年迎新主題

以原創 SVG 替換耶誕橫幅：台北101、雪梨歌劇院、紐約時代廣場、2027標誌、錯開循環的煙火及紙花動畫，採午夜藍、金色、粉紫與湖水綠。Logo 改戴派對帽；不使用外部圖庫、字型或套件。手機加上清楚的三地標文字標示；「暫停動畫」同步停止煙火、紙花及跨年球燈光，保留本機設定並尊重減少動態效果偏好。素材為 `assets/newyear-2027-scene.svg`、`assets/worldwire-newyear-logo.svg`、`assets/newyear-2027-theme.css`，內嵌於 Worker；新 Logo 路徑 `/newyear-logo.svg`。新聞收錄、分類、行事曆與既有資料邏輯不變。

