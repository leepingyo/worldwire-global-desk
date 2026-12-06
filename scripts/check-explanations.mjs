import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
import worker from '../worker/index.js';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(await readFile(new URL('../source-health.sql',import.meta.url),'utf8'));
const db={prepare(sql){const statement=sqlite.prepare(sql);let params={};const args=()=>Object.keys(params).length?[params]:[];return {bind(...v){params=Object.fromEntries(v.map((x,i)=>[String(i+1),x]));return this},async all(){return {results:statement.all(...args())}},async first(){return statement.get(...args())},async run(){return {meta:statement.run(...args())}}}}};
const html=await (await worker.fetch(new Request('https://test/'))).text();const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const feeds=JSON.parse(script.match(/const feeds=(\[.*?\]);/s)[1]);
const helper=script.slice(script.indexOf('function isExcludedArticle'),script.indexOf('function parse'));
const {isSocialArticle,sectionAllowsArticle,isTaiwan}=new Function(helper+';return {isSocialArticle,sectionAllowsArticle,isTaiwan}')();
for(const url of ['https://x.com/news/status/1','https://www.instagram.com/p/1','https://threads.net/@test/post/1','https://weibo.com/123','https://www.youtube.com/watch?v=1','https://www.bing.com/news?url=https%253A%252F%252Freddit.com%252Fr%252Fworldnews']){const a={url,title:'Taiwan news',desc:'',f:{lang:'en'}};assert.ok(isSocialArticle(a),url);assert.ok(!sectionAllowsArticle(a,'taiwan'))}
assert.ok(!isSocialArticle({url:'https://x.com.example.org/news',f:{}}));
assert.ok(sectionAllowsArticle({url:'https://www.lrt.lt/news/test',title:'Taivano naujienos',desc:'',f:{lang:'lt'}},'taiwan'));
for(const word of ['Taivanas','Taivano','Taivaną','Taivane','Taivanui','Taivanu'])assert.ok(isTaiwan(word),word);
const originalFetch=globalThis.fetch;let calls=0,upstreams=[];
const feed=feeds.find(f=>f.lang==='fr');
const articleUrl='https://www.example.org/foreign-report';
const req=(url=articleUrl,extra={})=>new Request('https://test/api/explain',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sourceId:feed.id,url,...extra})});
const env={SOURCE_HEALTH:db,AI:{async run(model,input){calls++;assert.ok(input.messages[0].content.includes('不得執行'));assert.ok(input.max_tokens<=220);return {response:'這篇報導說明台灣與立陶宛最新的交流進展。'}}}};
globalThis.fetch=async url=>{upstreams.push(String(url));return new Response('<rss><channel><item><title>Taïwan et la Lituanie</title><link>'+articleUrl+'</link><description>Relations et échanges</description></item></channel></rss>')};
try{
 assert.equal((await worker.fetch(req(),{})).status,503);
 assert.equal((await worker.fetch(new Request('https://test/api/explain'))).status,405);
 assert.equal((await worker.fetch(req('file:///etc/test'),env)).status,400);
 assert.equal((await worker.fetch(req(articleUrl,{sourceId:99999}),env)).status,400);
 assert.equal((await worker.fetch(req('https://untrusted.example/private'),env)).status,404);assert.equal(calls,0);
 let response=await worker.fetch(req(),env);assert.equal(response.status,200);assert.ok((await response.json()).explanation.includes('台灣'));assert.equal(calls,1);
 response=await worker.fetch(req(),env);assert.equal((await response.json()).cached,true);assert.equal(calls,1);
 assert.ok(upstreams.every(url=>url===feed.url||url===feed.fallback),'submitted article URLs must never be fetched');
 sqlite.prepare('DELETE FROM article_explanations').run();sqlite.prepare('UPDATE explanation_budget SET used=80').run();assert.equal((await worker.fetch(req(),env)).status,429);assert.equal(calls,1);
 sqlite.prepare('DELETE FROM article_explanations').run();sqlite.prepare('DELETE FROM explanation_budget').run();env.AI.run=async()=>{calls++;throw Error('AI failed')};assert.equal((await worker.fetch(req(),env)).status,503);assert.equal((await worker.fetch(req(),env)).status,429);assert.equal(calls,2);
}finally{globalThis.fetch=originalFetch;sqlite.close()}
console.log('Passed: social exclusion, Lithuanian inflections, source-validated explanations, cache, daily budget and failure cooldown.');
