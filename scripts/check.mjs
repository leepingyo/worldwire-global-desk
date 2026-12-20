import assert from 'node:assert/strict';
import worker from '../worker/index.js';

const response = await worker.fetch(new Request('https://worldwire.example/'));
assert.equal(response.status, 200);
const html = await response.text();
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script);
new Function(script);
assert.ok(html.includes("['智庫報告','▤','think']"));
assert.ok(html.includes("['付費報導','▣','paid']"));
const feeds = JSON.parse(script.match(/const feeds=(\[.*?\]);/s)[1]);
assert.equal(feeds.length, 177);
assert.equal(feeds.filter(f => f.id < 86).length, 86);
assert.ok(!feeds.some(f => /taipei\s*times/i.test(f.name)));
assert.ok(feeds.some(f => f.name === 'PBS News Hour' && f.region === '北美洲' && f.lang === 'en'));
assert.equal(feeds.filter(f => f.watch === 'taiwan').length, 27);
assert.equal(feeds.filter(f => f.watch === 'taiwan' && f.search).length, 13);
assert.ok(feeds.filter(f => f.search).every(f => f.fallback?.startsWith('https://www.bing.com/news/search?')));
assert.equal(feeds.filter(f => f.watch === 'f16').length, 4);
for (const name of ["The War Zone","The Aviationist","Breaking Defense","Air & Space Forces Magazine","Naval News","Defense One","UK Defence Journal"]) {
  const f=feeds.find(f=>f.name===name);
  assert.ok(f && !f.watch && f.category==='軍事' && f.lang==='en', name+' must collect general military news');
}
assert.equal(feeds.filter(f => f.lang === 'ja').length, 8);
assert.equal(feeds.filter(f => f.lang === 'ko').length, 7);
assert.equal(feeds.filter(f => f.category === '智庫').length, 45);
for (const region of ['亞洲', '歐洲', '非洲', '北美洲', '南美洲', '大洋洲']) {
  const media = new Set(feeds.filter(f => f.region === region && f.category !== '智庫' && !f.watch).map(f => f.publisher));
  assert.ok(media.size >= 6, `${region}: ${media.size} different news outlets`);
  console.log(`${region}: ${media.size} different news outlets`);
}
assert.equal(new Set(feeds.filter(f => f.name.startsWith('BBC ')).map(f => f.publisher)).size, 1);
assert.equal(new Set(feeds.filter(f => f.name.startsWith('NHK ')).map(f => f.publisher)).size, 1);
assert.ok(!feeds.some(f => ['拉丁美洲', '中東'].includes(f.region)));
assert.ok(html.includes('id="coverage"'));
assert.ok(html.includes('id="language"'));
for (const section of ['東南亞','中國與港澳','日韓','政治與經濟']) assert.ok(html.includes(section));
for (const country of ['新加坡','馬來西亞','越南','泰國','緬甸','寮國','印尼']) assert.ok(feeds.some(f=>f.country===country&&f.lang==='en'), country);
assert.ok(feeds.some(f=>f.country==='澳門'&&f.watch==='china'));
assert.ok(feeds.some(f=>f.format==='jiemian'&&f.lang==='zh'));
assert.ok(feeds.some(f=>f.format==='brookings'));
const categorySource = script.slice(script.indexOf('function isTech('), script.indexOf('function parse('));
const classify = new Function(categorySource + '; return category;')();
for (const [title, expected] of [
  ['半導体メーカーが新技術を発表', 'AI與科技'],
  ['韓国の大統領選挙が始まる', '政治與經濟'],
  ['정부, 새로운 경제 정책 발표', '政治與經濟'],
  ['백신 임상 시험 시작', '醫療與健康'],
  ['미사일 시험 발사', '軍事'],
  ['映画祭が開幕', '藝術與娛樂'],
  ['Literature exhibition opens', '藝術與娛樂'],
  ['Awards showcase fashion brilliance', '綜合'],
  ['Environmental champion honoured', '綜合']
]) assert.equal(classify(title, {}), expected, title);
assert.equal(classify('Public health update', {category:'健康'}), '醫療與健康');
const {isFacebookArticle,isPaidArticle,sectionAllowsArticle,sectionPriority,buildNewsTrends} = new Function(categorySource + ';return {isFacebookArticle,isPaidArticle,sectionAllowsArticle,sectionPriority,buildNewsTrends};')();
const article=(overrides={})=>({title:'Taiwan policy update',desc:'',date:Date.now()-1000,url:'https://news.example/report',f:{name:'News',publisher:'News',country:'日本',lang:'ja'},...overrides});
for(const a of [article({f:{name:'Facebook'}}),article({url:'https://m.facebook.com/story.php?id=1'}),article({publisherUrl:'https://www.facebook.com/'}),article({url:'https://www.bing.com/news?url=https%253A%252F%252Ffb.watch%252Fexample'})]){
  assert.ok(isFacebookArticle(a));assert.ok(!sectionAllowsArticle(a,'taiwan'));
}
assert.ok(sectionAllowsArticle(article({title:'Taiwan investigates Facebook advertising',f:{name:'CNA',lang:'en'}}),'taiwan'),'legitimate reporting about Facebook stays');
assert.ok(!isFacebookArticle(article({url:'https://facebook.com.example.org/news'})));
for(const a of [article({paid:true}),article({url:'https://www.japantimes.co.jp/news/example'}),article({title:'この記事は有料です'}),article({title:'구독자 전용 기사'}),article({publisherUrl:'https://asia.nikkei.com'})]){
  assert.ok(isPaidArticle(a));assert.ok(!sectionAllowsArticle(a,'jpkorea'));assert.ok(sectionAllowsArticle(a,'paid'));
}
assert.ok(sectionAllowsArticle(article(),'jpkorea'));
assert.ok(sectionAllowsArticle(article({f:{country:'韓國',lang:'ko'}}),'jpkorea'));
assert.ok(sectionPriority(article(),'jpkorea')<sectionPriority(article({f:{country:'日本',lang:'en'}}),'jpkorea'));
assert.ok(sectionPriority(article({f:{country:'香港',lang:'zh-Hant'}}),'china')<sectionPriority(article({f:{country:'香港',lang:'en'}}),'china'));
const trendNow=Date.now();
const trend=buildNewsTrends([
 article({title:'Taiwan policy',date:trendNow-1000,f:{publisher:'A',name:'A'}}),
 article({title:'Taiwan policy',date:trendNow-1000,f:{publisher:'A',name:'A'}}),
 article({title:'China policy',date:trendNow-2000,f:{publisher:'B',name:'B'}}),
 article({title:'Taiwan earlier',date:trendNow-4000000,f:{publisher:'A',name:'A'}}),
 article({title:'Taiwan future',date:trendNow+1000,f:{publisher:'C',name:'C'}}),
 article({title:'Taiwan search',date:trendNow-1000,f:{publisher:'D',name:'D',search:true}})
],trendNow).find(t=>t.label==='台海與中國');
assert.equal(trend.count,2);assert.equal(trend.publishers,2);assert.equal(trend.delta,1);
assert.ok(html.includes('非 Reddit 票數或留言統計'));
assert.ok(!html.includes('日本與韓國英文新聞，保留英文原標題與來源。'));
const {isTaiwan, isF16, deduplicate} = new Function(categorySource + '; return {isTaiwan,isF16,deduplicate};')();
const isExcludedArticle = new Function(categorySource + '; return isExcludedArticle;')();
for (const article of [
  {f:{name:'Taipei Times'},url:'https://news.google.com/rss/articles/example'},
  {f:{name:'TaipeiTimes'},url:'https://www.bing.com/news/example'},
  {f:{name:'Other'},url:'https://www.taipeitimes.com/News/example'},
  {f:{name:'Other'},url:'https://www.bing.com/news?url=https%3A%2F%2Fwww.taipeitimes.com%2FNews%2Fexample'},
  {f:{name:'Other'},publisherUrl:'https://taipeitimes.com',url:'https://news.google.com/rss/articles/example'}
]) assert.ok(isExcludedArticle(article));
assert.ok(!isExcludedArticle({title:'Taipei Times mentioned by another outlet',f:{name:'PBS News Hour'},url:'https://www.pbs.org/newshour/world/example'}));
for (const text of ['Taïwan', 'Taiwans Wirtschaft', 'Taiwán', 'Đài Loan', 'Taiwan Indonesia', 'ไต้หวัน', '台灣', '台湾', '대만']) assert.ok(isTaiwan(text), text);
assert.ok(!isTaiwan('Thailand and Vietnam'));
for (const text of ['F-16 fighter', 'F16', 'F 16', 'F‑16V', 'F-16C/D', 'Fighting Falcon']) assert.ok(isF16(text), text);
for (const text of ['F-160 truck', 'Viper snake', 'F-35 aircraft']) assert.ok(!isF16(text), text);
const duplicates = deduplicate([
  {title:'Taiwan: new report!', url:'https://a.test/1', date:1, f:{}},
  {title:'TAIWAN — new report', url:'https://news.google.com/rss/2', date:2, f:{watch:'taiwan'}},
  {title:'Different title', url:'https://a.test/1', date:0, f:{}}
]);
assert.equal(duplicates.length, 1);
assert.equal(duplicates[0].url, 'https://a.test/1');
for (const id of ['999', '-1', 'https://example.com', '']) {
  assert.equal((await worker.fetch(new Request(`https://worldwire.example/api/feed?id=${encodeURIComponent(id)}`))).status, 400);
}
assert.equal((await worker.fetch(new Request('https://worldwire.example/missing'))).status, 404);
const originalFetch = globalThis.fetch;
try {
  const tracker = feeds.find(f => f.search && f.lang === 'fr');
  globalThis.fetch = async url => String(url).includes('news.google.com')
    ? new Response('Unavailable', {status:403})
    : new Response('<?xml version="1.0" encoding="UTF-8"?><rss><channel><item><title>Taïwan report</title></item></channel></rss>');
  const fallback = await worker.fetch(new Request(`https://worldwire.example/api/feed?id=${tracker.id}`));
  assert.equal(fallback.status, 200);
  assert.equal(fallback.headers.get('X-News-Index'), 'bing');
  assert.ok((await fallback.text()).includes('Taïwan report'));
} finally { globalThis.fetch = originalFetch; }
console.log('Passed: HTML, embedded JavaScript, section buttons, feed allowlist, and 404 routing.');

const cp=feeds.find(f=>f.format==='chengpou');
assert.ok(cp && cp.lang==='zh-Hant' && cp.country==='澳門');
const beforeCP=globalThis.fetch;
globalThis.fetch=async()=>new Response('<a href="/dailynews/123456.html"><p class="news-list-tilte">澳門公布最新公共交通規劃</p><div class="news-list-description">官方新聞列表提供的短摘要。</div><p class="news-list-date">2026-12-06</p></a><a href="/About.html">關於我們</a>');
try{const result=await worker.fetch(new Request('https://test/api/feed?id='+cp.id));assert.equal(result.status,200);const xml=await result.text();assert.ok(xml.includes('https://www.chengpou.com.mo/dailynews/123456.html'));assert.ok(xml.includes('澳門公布最新公共交通規劃'));assert.ok(!xml.includes('關於我們'));assert.ok(xml.includes('Sat, 05 Dec 2026 16:00:00 GMT'));}finally{globalThis.fetch=beforeCP}
console.log('Passed: Macao official listing titles, short excerpts and publication dates.');

const extraHelpers=new Function(script.slice(script.indexOf('function isTech'),script.indexOf('function parse'))+';return {isTech,isResearchArticle,buildNewsTrends}')();
assert.ok(extraHelpers.isTech('New quantum computing science discovery'));
assert.ok(extraHelpers.isResearchArticle({title:'AI forecast report for 2030',desc:'',f:{}}));
assert.ok(!extraHelpers.isResearchArticle({title:'Football match report',desc:'',f:{}}));
assert.ok(!extraHelpers.buildNewsTrends([{title:'China Taiwan',date:Date.now()-1000,f:{lang:'ja',name:'A'}},{title:'China policy',date:Date.now()-1000,f:{lang:'ja',name:'B'}}]).length);
assert.ok(html.includes('border:2px solid #111'));assert.ok(!html.includes('<aside>'));

const routing=new Function(categorySource+';return {sectionAllowsArticle,isRegionalResearch,isTechArticle}')();
for(const title of ['AI policy research report','New quantum computing research','Indo-Pacific forecast 2030']){const a={title,desc:'',f:{category:'智庫',lang:'en'}};assert.ok(routing.sectionAllowsArticle(a,'tech'));assert.ok(!routing.sectionAllowsArticle(a,'think'));}
for(const title of ['Taiwan Strait deterrence and cross-strait relations','Japan naval strategy in the western Pacific','AUKUS defense cooperation']){const a={title,desc:'',f:{category:'智庫',lang:'en'}};assert.ok(routing.sectionAllowsArticle(a,'think'));assert.ok(!routing.sectionAllowsArticle(a,'tech'));}
assert.ok(!routing.sectionAllowsArticle({title:'European farming policy',desc:'',f:{category:'智庫'}},'think'));

assert.ok(routing.sectionAllowsArticle({title:'How Taiwan Built the World’s Chip Powerhouse',desc:'',f:{category:'智庫'}},'tech'));

