import assert from 'node:assert/strict';
import worker from '../worker/index.js';
const html=await(await worker.fetch(new Request('https://test/'))).text(),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(script);
const source=script.slice(script.indexOf('const CALENDAR_HOLIDAYS='),script.indexOf('const calendarInitialDay='));
const {taipeiDay,calendarISO,calendarLunar,calendarDates,calendarExtractEvents,CALENDAR_HOLIDAYS}=new Function(source+';return {taipeiDay,calendarISO,calendarLunar,calendarDates,calendarExtractEvents,CALENDAR_HOLIDAYS}')();
const now=Date.parse('2026-12-16T00:00:00+08:00');
assert.equal(taipeiDay(Date.parse('2026-12-15T16:01:00Z')),'2026-12-16');
assert.equal(calendarLunar('2027-02-06'),'正月初一');assert.equal(calendarLunar('2027-09-15'),'八月十五');
assert.equal(calendarISO(2027,2,29),'');assert.equal(calendarISO(2028,2,29),'2028-02-29');
assert.equal(CALENDAR_HOLIDAYS['2027-02-09'],'春節補假');assert.equal(CALENDAR_HOLIDAYS['2027-04-06'],'兒童節補假');assert.ok(CALENDAR_HOLIDAYS['2027-12-31'].includes('2028'));
const article=(title,desc='',extra={})=>({title,desc,date:now-3600000,url:'https://news.example/'+encodeURIComponent(title),f:{name:'Test Media'},...extra});
const input=[
article('Leaders will hold Indo-Pacific summit on January 12, 2027'),
article('World Cup final will take place on 20 December 2026'),
article('台灣將於2026年12月22日舉行選舉'),
article('Satellite launch is scheduled for 2027-01-20'),
article('Conference was held on December 10, 2026'),
article('Conference scheduled for December 22, 2026 is cancelled'),
article('The summit will take place next month'),
article('Conference will start on February 31, 2027'),
article('Summit will start on January 5'),
article('Leaders will meet in a summit on September 5'),
article('Election will take place on January 5, 2030'),
article('Election will take place on January 5, 2027','',{date:now-40*86400000}),
article('Summit will start on January 5','',{url:'javascript:alert(1)'})
];
input.push(article('国台办回应两岸问题','中新网北京12月16日电 国台办举行发布会。',{date:now}));
input.push(article('Asiana Airlines to end journey with final flight','The final flight will start on December 20, 2026'));
input.push(article('国台办回应两岸问题','中新网12月16日电 12月16日，国台办举行例行新闻发布会。',{date:now}));
const events=calendarExtractEvents(input,now);assert.equal(events.length,5,JSON.stringify(events));
assert.ok(events.find(e=>e.day==='2027-01-12'&&e.kind==='meeting'));
assert.ok(events.find(e=>e.day==='2026-12-20'&&e.kind==='sport'));
assert.ok(events.find(e=>e.day==='2026-12-22'&&e.kind==='event'));
assert.ok(events.find(e=>e.day==='2027-01-20'&&e.kind==='event'));
assert.ok(events.find(e=>e.day==='2027-01-05'));
assert.equal(calendarExtractEvents([input[0],input[0]],now).length,1);
assert.equal(calendarDates('31 February 2027','2026-12-16').length,0);
assert.ok(html.includes('EDITORIAL CALENDAR'));assert.ok(script.includes('refreshCalendarEvents(items)'));
console.log('Passed: Taipei midnight, lunar dates, official compensatory holidays, event dates, cancellation, stale articles, rollover, source links and deduplication.');

