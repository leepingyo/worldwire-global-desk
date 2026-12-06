# WORLDWIRE 官方 RSS 來源擴充研究（2026-12-06）

## 查核範圍與限制

已讀 worker/index.js；保留現有 Brookings、RAND、US Army、US Naval War College、CMSI 等來源，不移除或替換。下列 URL 均不與已讀 feeds 的精確 URL 重複（同一機構不同欄目屬新增 coverage）。本報告不修改程式。

「官方確認」表示從機構自己的訂閱頁點出確切 feed URL；不是 HTTP/XML 可用性承諾。此工作階段 shell 已取得 network 權限，但 PowerShell 全部 HTTPS 遇到 Windows TLS credential 錯誤，Node fetch 同樣失敗。web 工具可讀官方說明頁，但 XML 端點大多回報 not accessible。因此以下均需部署端再抓取驗證 status、XML root、item 數與最新日期，不能寫成 HTTP 200 已實測。

## 建議先新增：17 個官方確認端點

| 名稱 | Feed URL | 國別／語言 | 機構性質／適用性 | 官方證據與連線結果 |
|---|---|---|---|---|
| LRT 最新新聞 | https://www.lrt.lt/?rss | 立陶宛／lt | 公共廣播；台灣原文追蹤 | https://www.lrt.lt/naujienos/naujausi 有 RSS 連結；點擊為 ?rss=；XML 工具不可讀 |
| RTHK 大中華 | https://rthk.hk/rthk/news/rss/c_expressnews_greaterchina.xml | 香港／zh-Hant | 公共廣播、即時新聞 | https://news.rthk.hk/rthk/ch/rss.feed 明列；現有僅本地欄目 |
| RTHK 國際 | https://rthk.hk/rthk/news/rss/c_expressnews_cinternational.xml | 香港／zh-Hant | 公共廣播、即時新聞 | 同上官方目錄 |
| RTHK 財經 | https://rthk.hk/rthk/news/rss/c_expressnews_cfinance.xml | 香港／zh-Hant | 公共廣播、即時財經 | 同上官方目錄 |
| GCS 澳門官方新聞 | https://govinfohub.gcs.gov.mo/api/rss/n/zh-hant | 澳門／zh-Hant | 政府新聞局，官方發布；不可標成獨立媒體 | https://www.gcs.gov.mo/rss-feeds/zh-hant「新聞 繁」直接指向；XML 工具不可讀；應用此新端點而非2005年舊ugcs路徑 |
| 中新網 即時 | https://www.chinanews.com.cn/rss/scroll-news.xml | 中國大陸／zh-Hans | 國有通訊社新聞網站、即時 | https://www.chinanews.com.cn/rss/ 明列 |
| 中新網 國際 | https://www.chinanews.com.cn/rss/world.xml | 中國大陸／zh-Hans | 國有通訊社新聞網站 | 同上官方目錄；與即時可能重複，以canonical去重 |
| 中新網 時政 | https://www.chinanews.com.cn/rss/china.xml | 中國大陸／zh-Hans | 國有通訊社新聞網站 | 同上官方目錄 |
| 中新網 大灣區 | https://www.chinanews.com.cn/rss/dwq.xml | 中國大陸／zh-Hans | 國有通訊社新聞網站；補港澳區域視角 | 同上官方目錄 |
| Chatham House What's new | https://www.chathamhouse.org/path/whatsnew.xml | 英國／en | 非營利國際事務智庫；研究、活動、新聞混合 | https://www.chathamhouse.org/rss-feeds 的 What's new 連結；XML 工具不可讀 |
| Chatham House Expert comment | https://www.chathamhouse.org/path/83/feed.xml | 英國／en | 非營利智庫專家分析；不是每筆皆研究報告 | 同上官方目錄 Expert comments 連結 |
| SIPRI | https://www.sipri.org/rss/combined.xml | 瑞典／en | 獨立和平與軍控研究機構；研究、評論、活動混合 | https://www.sipri.org/rss 的 SUBSCRIBE；XML 工具不可讀 |
| BIS Research papers | https://www.bis.org/doclist/bis_fsi_publs.rss | 瑞士／en | 國際組織；研究論文、金融穩定 | https://www.bis.org/rss 的 Research papers；XML 工具不可讀 |
| IFPRI Blog | https://www.ifpri.org/rss/?post_type=blog | 美國／en | CGIAR 非營利研究中心；研究解讀，非純論文 | https://www.ifpri.org/rss-feeds/ 的 Get New Blog Posts RSS link；XML 工具不可讀 |
| IFPRI News | https://www.ifpri.org/rss/?post_type=news | 美國／en | CGIAR 非營利研究中心；研究成果新聞 | 同上 Get Latest News RSS link |
| Federal Reserve Working papers | https://www.federalreserve.gov/feeds/working_papers.xml | 美國／en | 公共學術／政策研究，官方央行；不是非營利智庫 | https://www.federalreserve.gov/feeds/feeds.htm 的 All Federal Reserve Board working papers；XML 工具不可讀 |
| Federal Reserve IFDP | https://www.federalreserve.gov/feeds/ifdp.xml | 美國／en | 官方央行國際金融學術論文 | 同上 International Finance Discussion Papers；與all working papers重複時去重 |

## 立陶宛台灣追蹤

LRT 原文報導證據：https://www.lrt.lt/naujienos/pasaulyje/6/3018343/taivane-surengtos-pratybos-ju-metu-gyventojams-apribota-galimybe-naudotis-internetu 。標題及內文使用 Taivane / Taivanas；只比對完整 Taivanas 會漏屈折詞。建議以 Unicode case insensitive 詞根 `taivan` 加 `taiwan`，涵蓋 Taivanas、Taivano、Taivaną、Taivane、Taivanui、Taivanu 等；如需避免衍生無關字，以詞界與字母後綴匹配。

Google/Bing lt-LT 搜尋 RSS 可作跨站索引補充，必須標記 search:true、跨國索引，不能當成官方原站RSS或原文完整收錄保證。Google News 的 lt/LT 支援要實際驗證，不應只按其他語言URL套用。

## 待驗證候選，暫不宣稱可用

- 15min https://www.15min.lt/rss ：立陶宛商業媒體，第三方目錄記載；未取得當前官方頁面的RSS連結，web端點不可讀。
- Delfi https://www.delfi.lt/rss/feeds/daily.xml ：僅常見候選，未取得第一手確認；不應直接上線。
- 明報 https://news.mingpao.com/rss/ins/all.xml 、 https://news.mingpao.com/rss/ins/s00001.xml ：第三方記載，官方RSS目錄本階段不可讀，需再查；保留候選。
- 澳門論盡 https://aamacau.com/feed/ ：官方網站現存，但未成功讀feed或官方宣告；不得宣稱已驗證。
- TDM https://www.tdm.com.mo/zh-hant/news_zh ：官方頁在web僅JS提示。搜尋索引出現「即時新聞RSS」，但無確切feed URL；不得猜路徑。若新增HTML源，需另取實際頁面或官方API結構，本次沒有可證實的列表schema。
- FPRI https://www.fpri.org/feed/ 、Jamestown https://jamestown.org/feed/ ：合理非營利智庫候選，但本階段無第一手feed可讀結果。
- RAND https://www.rand.org/pubs/new.xml ：現有機構可補正式出版feed；第三方說明有效，但此次沒拿到當前官方目錄，所以不更換現有RAND。
- CSIS /analysis/feed 不能只憑第三方清單當官方可用feed；有第三方服務明示它是自己從頁面生成，需再核。
- E-International Relations 舊 https://www.e-ir.info/feed/ 已導向 https://www.e-ir.org/ 的 Substack頁，勿新增舊WordPress feed。

## 實作建議

先部署已官方確認且部署環境成功解析的端點；每一來源另存 publisher、country、lang、organizationType、sourceEvidence。研究feed常同時含活動與新聞，分類需讀題名、摘要、內容類型，不能全叫研究報告；政府新聞與智庫評論應保留性質標籤。來源可增加，既有智庫一律保留。

## 補充查核：8 種研究機構／國際組織與澳門中文媒體

以下補齊至8種研究來源機構（Chatham House、SIPRI、BIS、IFPRI、Federal Reserve、arXiv、IAEA、CGD）。前三個新增端點可與前表共組20個官方確認端點；仍需部署端連線檢驗。

| 名稱 | Feed URL | 國別／語言／性質 | 官方證據 |
|---|---|---|---|
| arXiv Economics | https://rss.arxiv.org/rss/econ | 美國／en／學術預印本平台；未必經同儕審查 | https://info.arxiv.org/help/rss.html 明確說明所有有效分類可接在 https://rss.arxiv.org/rss/ 後；econ為經濟學分類 |
| IAEA Publications | https://www.iaea.org/feeds/publications | 奧地利／en／國際組織，核能、核安研究及技術出版品 | https://www.iaea.org/feeds 的IAEA Publications直接連結；XML工具不可讀 |
| CGD Publications | https://www.cgdev.org/section/publications/feed | 美國／en／非營利發展政策智庫；書籍、政策簡報、論文 | https://www.cgdev.org/page/rss-and-social-networks 的CGD Publications，官方明確描述新出版品RSS |

澳門中文媒體已核實官方網站：

- 澳門日報 https://www.macaodaily.com/ ：官方首頁即2026-12-06電子報，有本地及國際新聞標題；可設 requiredDomain=macaodaily.com 的Google/Bing新聞索引補充。沒有本次可證實的官方RSS。每日電子報不應宣稱即時快訊。
- 正報 https://www.chengpou.com.mo/news.html ：官方新聞列表有本報訊與評論；https://www.chengpou.com.mo/About.html 官方介紹自稱正報有限公司。可設 requiredDomain=chengpou.com.mo；沒有本次可證實的官方RSS。
- 華僑報 vakiodaily.com / jornalvakio.com：本次兩官方候選站web均不可讀，僅第三方出版物列出，不建議把域名直接當已查核feed。

新聞索引必須保留search:true，顯示原媒體出版者與澳門zh-Hant語言，並讓requiredDomain在解析後驗證最終文章域名，避免索引回來的非指定站報導混入。


## 正式站驗證與最終採用（2026-12-06）

第一版正式站讀取結果：RTHK新增3頻道各取得20筆，中新網4頻道各取得30筆，澳門新聞局12筆；Chatham新增頻道7筆相關研究、BIS及Fed各1筆。LRT、SIPRI、IFPRI、arXiv與IAEA可讀但當批沒有符合台灣／中國／亞太篩選內容；0筆不代表斷線。CGD官方RSS回傳403，保留來源與失敗狀態，沿用三次失敗停用機制，未繞過存取限制。

立陶宛與澳門Google/Bing索引回空，未將空索引當作擴充成果；最終移除新增的立陶宛索引及澳門日報索引，保留可讀的LRT官方RSS，改以正報官方 /news.html 列表擷取標題、短摘要及日期，拒絕抓取文章全文。共新增18頻道，基礎158、研究37。既有29個研究頻道名稱與URL保留。

最終版部署dfdc893b已確認：正報官方列表亦由伺服器回傳403，程式保留可測試的官方列表解析器及真實連線失敗狀態，不繞過來源限制；澳門新聞局中文RSS已成功供稿。額外檢查論盡媒體官方首頁，其公告自2025-12-20停止更新，故未拿舊文充當即時新聞。正式版中文解釋已對台灣相關韓文新聞成功編譯並顯示時間。
