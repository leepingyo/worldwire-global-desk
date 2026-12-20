import assert from 'node:assert/strict';
import worker from '../worker/index.js';
const html=await(await worker.fetch(new Request('https://test/'))).text();
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(script);
const feeds=JSON.parse(script.match(/const feeds=(\[.*?\]);/s)[1]);
const {sectionAllowsArticle,isTaiwanDomesticArticle,isTaiwan,matchesPublisher}=new Function(script.slice(script.indexOf('function isTech'),script.indexOf('function parse'))+';return {sectionAllowsArticle,isTaiwanDomesticArticle,isTaiwan,matchesPublisher}')();
const article=(extra={})=>({title:'Taiwan policy news',desc:'',url:'https://news.google.com/rss/articles/example',f:{lang:'en',name:'Foreign Media'},...extra});
for(const domain of ['focustaiwan.tw','www.cna.com.tw','www.taiwanplus.com','www.taipeitimes.com','en.rti.org.tw','id.rti.org.tw','es.rti.org.tw','www.taiwannews.com.tw','taiwantoday.tw','taiwaninfo.nat.gov.tw']){
 for(const a of [article({url:'https://'+domain+'/news'}),article({publisherUrl:'https://'+domain}),article({url:'https://www.bing.com/news?url='+encodeURIComponent(encodeURIComponent('https://'+domain+'/news'))})]){assert.ok(isTaiwanDomesticArticle(a),domain);assert.ok(!sectionAllowsArticle(a,'taiwan'),domain)}
}
for(const name of ['中央社','Central News Agency','Focus Taiwan','TaiwanPlus','Taiwan Plus','Taiwan+','Taipei Times','央廣','Rti','Radio Taiwan International','Radio Taiwan Internasional','Radio Taiwán Internacional','Taiwan News']){assert.ok(!sectionAllowsArticle(article({f:{name,lang:'en'}}),'taiwan'),name)}
assert.ok(sectionAllowsArticle(article({url:'https://www.channelnewsasia.com/asia/taiwan',f:{name:'CNA',publisher:'CNA',country:'新加坡',lang:'en'}}),'taiwan'),'Singapore CNA remains foreign media');
assert.ok(!isTaiwanDomesticArticle(article({publisherUrl:'https://rti.org.tw.example.org'})));
assert.ok(sectionAllowsArticle(article({title:'Taiwan Plus mentioned by foreign media',publisherUrl:'https://www.bbc.com',f:{lang:'en',name:'BBC'}}),'taiwan'),'headline mentions do not determine origin');
for(const title of ['Taiwán y China disputan sus relaciones diplomáticas','La postura de Pekín sobre Taiwán','Guatemala refuerza sus vínculos con Taiwán','Paraguay y Taiwán amplían cooperación','Ejército chino inicia maniobras alrededor de Taiwán'])assert.ok(sectionAllowsArticle(article({title,f:{lang:'es',name:'ABC Color'}}),'taiwan'),title);
for(const title of ['Taiwán gana campeonato de béisbol','Taiwán y China juegan la final de béisbol','Un terremoto sacude Taiwán'])assert.ok(!sectionAllowsArticle(article({title,f:{lang:'es',name:'El País'}}),'taiwan'),title);
for(const title of ['Taivaniečių atstovybė Vilniuje','Taipėjaus ryšiai su Lietuva','Taivanui svarbūs santykiai'])assert.ok(isTaiwan(title),title);
for(const lang of ['fr','de','th','vi','id','lt'])assert.ok(feeds.some(f=>f.watch==='taiwan'&&f.lang===lang),lang);
for(const lang of ['vi','id'])for(const topic of ['migrant','trade']){const f=feeds.find(f=>f.lang===lang&&f.taiwanTopic===topic);assert.ok(f&&f.requiredDomains.length>=5);assert.ok(new URL(f.url).searchParams.get('q').includes('site:'));}
for(const country of ['立陶宛','巴拉圭','瓜地馬拉']){const f=feeds.find(f=>f.search&&f.country===country);assert.ok(f&&f.requiredDomains.length>=4,country);}
assert.ok(feeds.filter(f=>f.watch==='taiwan'&&f.search).every(f=>!new URL(f.url).searchParams.get('q').includes('site:facebook.com OR')));
console.log('Passed: Taiwan publisher exclusions, encoded redirects, Singapore CNA, Spanish political scope, Lithuanian forms and seven local-media search channels.');

for(const domain of ['prensalibre.com','abc.com.py','15min.lt','antaranews.com','vnexpress.net']){const url='https://www.bing.com/news/apiclick.aspx?url='+encodeURIComponent(encodeURIComponent('https://www.'+domain+'/news'));assert.ok(matchesPublisher(article({url}),domain),domain);assert.ok(!matchesPublisher(article({url:'https://'+domain+'.example.org/news'}),domain));}

