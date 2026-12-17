// Optional offline checks. Run with Node.js 22+ from the source or extracted archive.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const root=fs.existsSync(path.join(__dirname,'dist/index.html'))?path.join(__dirname,'dist'):__dirname
const read=name=>fs.readFileSync(path.join(root,name),'utf8')
const scripts=[...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
const env=vm.createContext({console,TextEncoder,TextDecoder,URL,atob,btoa,assert:require('node:assert/strict')})
for(const file of scripts){
 const script=new vm.Script(read(file),{filename:file})
 if(file!=='app.js')script.runInContext(env)
}
vm.runInContext(`
assert.equal(lessons.filter(Boolean).length,180)
assert.equal(baseNoteCount,120)
assert.equal(guides.length,baseNoteCount)
assert.equal(guideEntries.length,347)
assert.equal(new Set(guideEntries.map(e=>e.context[1])).size,guideEntries.length)
assert.equal(guides[8].types.length,9)
assert.equal(guideMatches('blind SQLi').length,2)
assert.equal(guideMatches('OOB SQLi')[0].link,'#note/8/5')
const location={hash:''}
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
assert.equal(exchanges.length,120)
assert.equal(signalExchanges.length,30)
assert.equal(webCaseRows.length,topics.length)
assert.equal(publishedHTTP.length,6)
assert.equal(checkSheets.join(','),'all,web,api')
assert.equal(checkTotal('web').length,446)
assert.equal(checkTotal('api').length,51)
assert.equal(new Set(checklist.map(c=>c.key)).size,checklist.length)
assert(attacks.every(a=>lessons[a.id]))
assert(courseRows.every(r=>lessons[r.id]))
assert.equal(lessons[120],undefined)
assert.equal(lessons[128].format,'detection')
assert.equal(lessons[187].format,'story')
assert.equal(resources[135].name,'WSDL 2.0 core language')
assert(!/\\b(?:android|ios|mobile|firebase|masvs)\\b/i.test(JSON.stringify([topics,lessons,resources,exercises,checklist,guides,attacks,plainLessons,plainCards,exchanges,signalExchanges,webCaseRows,courseRows,labs])))
for(const item of publishedHTTP){
 assert(item.request.includes('HTTP/1.1'))
 assert(item.response.startsWith('HTTP/1.1 '+item.status+' '))
 assert(publishedCollection().includes(item.title))
 assert(publishedExample(item.status).includes(item.url))
}
for(const c of webCaseRows){
 const [a,b]=c.pair
 assert.equal(a.req.text,b.req.text,c.title)
 assert.notEqual(a.res.text,b.res.text,c.title)
 assert(webCaseOutput(c.topic,0).includes('<mark>')||webCaseOutput(c.topic,1).includes('<mark>'),c.title)
 assert.equal(c.href,'#note/'+(investigations[c.topic].id+1))
 for(const mode of [false,true]){
   beginner=mode
   const content=newChapter(lessons[investigations[c.topic].id+1])
   assert(content.includes(esc(c.title))&&content.includes(esc(a.reading)))
   assert(content.includes(esc(caseSources[c.topic])))
   assert(webCaseOutput(c.topic,1).includes(esc(b.reading)))
 }
}
beginner=false
const allExamples=[...exchanges.flat(),...signalExchanges.flat(),...webCaseRows.flatMap(c=>c.pair)]
assert.equal(allExamples.length,467)
assert.equal(new Set(allExamples.map(x=>x.req.text+x.res.text)).size,467)
assert.equal(exchangeMatches('/monthly-reports')[0].url,'#note/8/7/http')
assert.equal(exchangeIndex.length,347)
for(const g of guides)assert.equal(exchanges[g.id].length,g.types.length,g.title)
for(const x of allExamples){
 assert(x.reading?.length>22,x.path)
 assert(x.path.startsWith('/')&&!x.path.includes(' '),x.path)
 assert(exchangeStatuses[x.status],x.path)
 assert.equal(x.req.headers.Host,'atlas.example')
 if(x.method==='GET'||x.method==='OPTIONS')assert.equal(x.req.body,'')
 if([304,204].includes(x.status))assert.equal(x.res.body,'')
 if(x.status===401)assert(x.res.headers['WWW-Authenticate'])
 if([301,303].includes(x.status))assert(x.res.headers.Location)
 for(const msg of [x.req,x.res]){
  if(msg.body)assert.equal(Number(msg.headers['Content-Length']),new TextEncoder().encode(msg.body).length,x.path)
  if(msg.headers['Content-Type']==='application/json')assert.doesNotThrow(()=>JSON.parse(msg.body))
  for(const key of Object.keys(msg.headers))assert(!['cookie','authorization','set-cookie'].includes(key.toLowerCase()))
 }
}
for(const f of investigations){
 const pair=signalExchanges[f.topic]
 assert.equal(pair.length,2)
 assert(signalExchange(f.topic,false).includes(esc(pair[0].reading)))
 assert(signalExchange(f.topic,true).includes(esc(pair[1].reading)))
}
for(const entry of guideEntries){
 location.hash=entry.link
 assert.equal(guideTarget(entry.id),entry.i,entry.link)
 const html=guideView(lessons[entry.id])
 const related=investigations[lessons[entry.id].topic].id
 assert(html.includes('id="concept'+entry.i+'" open'),entry.link)
 assert.equal(html.split(' open>').length-1,1,entry.link)
 assert(html.includes(esc(entry.context[1])),entry.label)
 assert(html.includes(esc(exchanges[entry.id][entry.i].reading)),entry.label)
 assert(html.includes(entry.link+'/http'),entry.label)
 assert(html.includes('href="#note/'+related+'"'))
 assert(html.includes('href="#note/'+(related+1)+'"'))
}
location.hash='#note/8/999'
assert.equal(guideTarget(8),-1)
assert.equal(guideMatches('time based blind')[0].link,'#note/8/4')
assert.equal(guideMatches('second-order SQL')[0].link,'#note/8/7')
for(const [i,g] of guides.entries()){
 assert.equal(i,g.id)
 assert(g.title&&g.intro&&g.types.length>=2,g.title)
 assert.equal(new Set(g.types.map(t=>t[0])).size,g.types.length)
 for(const row of g.types)assert(row.length===4&&row.every(v=>v.trim().length>1),g.title+' '+row)
}

assert.equal(resources.filter(Boolean).length,159)
assert.equal(labs.length,8)
assert.equal(checklist.length,497)
assert(checklist.every(c=>lessons[c.lesson]))
assert.equal(investigations.length,30)
assert.equal(topics.length,30)
assert.equal(new Set(caseSources).size,30)
assert.equal(exercises.length,120)
assert.equal(lessonOrder.length,lessons.filter(Boolean).length)
assert.equal(new Set(lessonOrder).size,lessons.filter(Boolean).length)
for(const [i,t] of topics.entries()){
 const f=investigations[i]
 const ls=lessons.filter(l=>l.topic===i)
 assert.equal(t.id,i)
 assert.equal(ls.length,6,t.name)
 assert.equal(+f.num,i)
 assert.equal(f.events.length,3)
 assert.equal(analystReadings[i].length,2)
 assert(analystReadings[i].every(a=>a.length>20))
 assert(f.events.some(e=>e.normal!==e.alert))
 assert(f.events.every(e=>e.normal&&e.alert&&e.source))
 assert.equal(ls[4].id,f.id)
 assert.equal(ls[4].format,'detection')
 assert.equal(ls[5].format,'story')
 assert.equal(ls[5].id,f.id+1)
 assert.equal(resources[f.ref].url,caseSources[i])
 assert.equal(new URL(caseSources[i]).protocol,'https:')
 assert.equal(lessonOrder[6*i],i*4)
 assert.equal(lessonOrder[6*i+5],f.id+1)
}
for(const [id,l] of lessons.entries()){
 if(!l)continue
 assert.equal(l.id,id)
 assert.equal(l.answers.length,3)
 assert(l.answers.every(s=>s && s.trim()))
 assert(l.title && l.question && l.why && l.lead)
 for(const rid of l.refs)assert(resources[rid]?.url,l.title)
 if(id>=baseNoteCount)continue
 const x=exercises[id]
 assert.equal(x.id,id)
 for(const [k,r] of [x.original,x.variant].entries()){
  const result=evalRecord(x,JSON.stringify(r))
  assert.equal(result.which,k+1,id+' '+result.error)
 }
}
assert.equal(plainLessons.length,120)
assert.equal(plainCards.length,30)
assert.equal(new Set(plainLessons.map(l=>l.intro)).size,120)
assert.equal(new Set(plainLessons.flatMap(l=>l.examples.map(row=>row[1]))).size,347)
beginner=true
for(const [i,o] of plainLessons.entries()){
 assert.equal(o.id,i)
 assert(o.intro&&o.remember)
 assert.equal(o.examples.length,guides[i].types.length)
 location.hash='#note/'+i
 const lesson=lessons[i],guide=guideView(lesson)
 assert(simpleIntro(lesson).includes(esc(o.intro)))
 assert(guide.includes(esc(o.remember)))
 for(const [k,pair] of o.examples.entries()){
  assert.equal(pair.length,2)
  assert(pair.every(s=>s.length>10&&guide.includes(esc(s))),i+' '+k)
  assert(plainStatus[exchanges[i][k].status])
  assert(guide.includes(esc(exchanges[i][k].reading)))
 }
}
for(const [i,card] of plainCards.entries()){
 assert(Object.values(card).every(s=>s.length>18))
 const id=investigations[i].id
 assert(simpleIntro(lessons[id]).includes(esc(card.question)))
 assert(simpleIntro(lessons[id+1]).includes(esc(card.story)))
 assert(signalExchange(i,false).includes(esc(card.routine)))
 assert(signalExchange(i,true).includes(esc(card.alert)))
}
beginner=false
console.log('Verified beginner summaries for all 180 notes, 347 request and response explanations and 30 topic cards.')
console.log('Verified 467 illustrative HTTP exchanges including 30 before/after cases, 6 published examples and 347 distinct scenarios across 120 core notes, 30 topics, 180 notes, 30 comparisons, 30 case sources, 159 references, 240 practice records, 497 checklist mappings and 8 labs.')
`,env)
const migration=read('app.js').split('function keepWebProgress')[1].split('keepWebProgress(state)')[0]
vm.runInContext(`function keepWebProgress${migration}
const memory={saved:['n8','n120','n133','t31','r127','r135','r137','r167'],done:[8,124,132,190],recent:127,studied:['WEB-001','API-001','RETIRED-001'],journal:{8:'A',123:'B',133:'C'},runs:{16:3,127:1}}
keepWebProgress(memory)
keepWebProgress(memory)
assert.equal(memory.saved.join(','),'n8,n133,r135,r137')
assert.equal(memory.done.join(','),'8,132')
assert.equal(memory.recent,null)
assert.equal(memory.studied.join(','),'WEB-001,API-001')
assert.equal(memory.archivedEntries.journal[123],'B')
assert.equal(memory.journal[133],'C')
assert.equal(memory.runs[16],3)
assert.equal(memory.archivedEntries.runs[127],1)
console.log('Verified bookmark and progress migration, published excerpts and case links.')
`,env)

