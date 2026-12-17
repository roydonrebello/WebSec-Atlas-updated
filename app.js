const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const main=$('main'),dlg=$('#dialog')
const nav=[['Library','book','home'],['Workbook','note','workbook'],['Test cases','list','checks'],['Playground','pad','labs'],['Resources','stack','resources'],['Bookmarks','mark','saved']]
const state={studied:[],runs:{},reviewed:[],saved:[],done:[],journal:{},motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,view:'grid',recent:null,best:null}
try{Object.assign(state,JSON.parse(localStorage.getItem('websec-atlas:1')||'{}'))}catch{}
beginner=state.readingLevel!=="detailed"
// Earlier public builds used chapter IDs 128+ for a retired collection.
// Keep that data intact while carrying over all IDs that belong to the original library.
if(state.libraryRevision!=='detections-1'){
 const old={saved:state.saved.filter(k=>+k.slice(1)>=({r:baseReferenceCount,t:topics.length,n:baseNoteCount}[k[0]]??Infinity)),done:state.done.filter(n=>n>=baseNoteCount),journal:{},runs:{}}
 for(const k of ['journal','runs'])for(const id of Object.keys(state[k]))if(+id>=baseNoteCount){old[k][id]=state[k][id];delete state[k][id]}
 if(old.saved.length||old.done.length||Object.keys(old.journal).length||Object.keys(old.runs).length)state.retiredCollection=old
 state.saved=state.saved.filter(k=>!old.saved.includes(k))
 state.done=state.done.filter(n=>n<baseNoteCount)
 if(state.recent>=baseNoteCount)state.recent=null
 state.libraryRevision='detections-1'
}
// Retain old private entries locally without including retired chapters in search, export or progress.
function keepWebProgress(store){
 const library={n:lessons,r:resources,t:topics}
 const archived=store.archivedEntries||{}
 const keys=new Set(checklist.map(c=>c.key))
 const active={saved:k=>!!library[k[0]]?.[+k.slice(1)],done:id=>!!lessons[id],studied:k=>keys.has(k)}
 for(const [field,keep] of Object.entries(active)){
  const retired=store[field].filter(item=>!keep(item))
  if(retired.length)archived[field]=[...new Set([...(archived[field]||[]),...retired])]
  store[field]=store[field].filter(keep)
 }
 for(const field of ['journal','runs']){
  const records=field==='journal'?lessons:exercises
  for(const id of Object.keys(store[field]))if(!records[id]){
   archived[field]??={}
   archived[field][id]=store[field][id]
   delete store[field][id]
  }
 }
 if(Object.keys(archived).length)store.archivedEntries=archived
 if(!lessons[store.recent])store.recent=null
}
keepWebProgress(state)
function persist(){try{localStorage.setItem('websec-atlas:1',JSON.stringify(state))}catch{toast('Storage unavailable. Changes last for this visit only.')}}
let filter='All topics',resourceFilter='All',resourceQuery='',toastTimer,position=0,quiz=null,current=0,route='',searchIndex=0
const completed=id=>state.done.includes(id)
const items=t=>lessons.filter(l=>l.topic===t)
const section=t=>items(t).find(l=>!completed(l.id))?.id??t*4
function toast(msg){const t=$('#toast');t.innerText=msg;t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('on'),2300)}
const btn=(action,label,ico,cls='',content='')=>`<button class="btn ${cls}" data-act="${action}" aria-label="${esc(label)}" title="${esc(label)}">${ico?icon(ico,18):''}${content}</button>`
const bookmark=(key,name)=>`<button type="button" data-mark="${key}" class="bookmark ${state.saved.includes(key)?'saved':''}" aria-pressed="${state.saved.includes(key)}" aria-label="Bookmark ${esc(name)}" title="${state.saved.includes(key)?'Remove bookmark':'Add bookmark'}">${icon('mark',21,state.saved.includes(key))}</button>`
function shell(){
 const active=['lab','practice'].includes(route)?'labs':['note','detections'].includes(route)?'home':route
 $('header').innerHTML=`<div class="wrap bar"><a class="brand" href="#home">${logo}<span>WebSec <b>Atlas</b></span></a>
 <nav aria-label="Main">${nav.map(([n,i,p])=>`<a href="#${p==='workbook'?lastWorksheet:p==='checks'&&route!=='checks'?caseRoute:p}" ${active===p?'aria-current="page"':''}>${icon(i,18)}${n}</a>`).join('')}</nav>
 <div class="tools"><button class="search" data-act="search" aria-label="Search notes and resources">${icon('search',18)}<span>Search notes...</span><kbd>/</kbd></button>
 <button class="avatar" data-act="profile" title="Progress and settings" aria-label="Progress and settings">${avatar}</button></div></div>`
 $('footer').innerHTML=`<div class="wrap"><span>${logo} WebSec Atlas</span><small>For authorized assessments and local practice</small><button data-act="profile">Progress & settings</button></div>`
}
function motion(){document.body.classList.toggle('still',!state.motion);const m=$('#motion');if(m){m.innerHTML=icon(state.motion?'pause':'play',16,true);m.title=state.motion?'Pause animations':'Play animations';m.setAttribute('aria-label',m.title)}}
const continueId=()=>state.recent!==null&&!completed(state.recent)?state.recent:lessonOrder.find(id=>!completed(id))??0
function filters(names,sel,attr){return names.map(n=>`<button class="chip" data-${attr}="${n}" aria-pressed="${sel===n}">${n}</button>`).join('')}
function home(){
 main.innerHTML=`<section class="hero"><div class="sky"></div><div class="stars" aria-hidden="true">${Array.from({length:45},(_,i)=>`<i style="left:${(i*37+3)%91}%;top:${(i*13+7)%55}%;animation-delay:-${i*.7}s"></i>`).join('')}<span></span></div>
 <div class="wrap scene"><h1>Web Application<br><em>Pentesting</em><span class="cursor"></span></h1>
 <div class="stats"><span>${icon('book',18)}${lessonOrder.length} notes</span><span><a class="statLink" href="#checks">${icon('list',18)}${checklist.length} test cases</a></span><span class="labStat">${icon('pad',19)}${labs.length} labs</span><span>${icon('stack',18)}${resources.filter(Boolean).length} resources</span></div>
 <div class="actions"><a class="btn primary" href="#note/${continueId()}">${icon('play',16,true)}${state.recent===null?'Start learning':state.done.length===lessonOrder.length?'Review notes':'Resume learning'}</a><a class="btn secondary practiceAction" href="#practice">${icon("terminal",19)}Payloads</a><button class="btn secondary" data-act="quiz" aria-label="Quick quiz" title="Quick quiz">${icon('zap',18)}<span>Quick quiz</span></button></div>
 <button class="motion" id="motion" data-act="motion"></button></div></section>
 <section class="wrap library"><div class="row libraryTop"><h2>Topic library</h2><div class="chips" id="filters"></div><a class="detectionIndex" href="#detections">${pulseIcon}Web cases</a><button data-act="index" class="indexBtn">${icon("list",17)}Attack index</button><div class="views"></div></div><div id="cards"></div></section>`
 showCards()
}
function showCards(){
 $('#filters').innerHTML=filters(['All topics',...new Set(topics.map(t=>t.category))],filter,'filter')
 $('.views').innerHTML=['grid','list'].map(v=>`<button data-view="${v}" title="${v==='grid'?'Grid':'List'} view" aria-label="${v} view" aria-pressed="${state.view===v}">${icon(v,18)}</button>`).join('')
 $('#cards').innerHTML=cards(topics.filter(t=>filter==='All topics'||filter===t.category))
}
function cards(entries){return `<div class="cards ${state.view}">${entries.map(t=>{
 const ls=items(t.id),n=ls.filter(l=>completed(l.id)).length,mins=Math.ceil(ls.reduce((a,l)=>a+JSON.stringify([l,tables[l.id]||'',exercises[l.id],guides[l.id]]).split(' ').length,0)/110)
 return `<article class="card" style="--tone:${t.color}"><div class="sprite">${art(t.art,t.color)}</div>
 <div class="cardCopy"><h3><a href="#note/${section(t.id)}">${t.name}</a></h3><p>${beginner?esc(plainCards[t.id].description):t.desc}</p>${lessonRoutes(t)}</div>
 <div class="meta"><span>${icon('file',16)}${ls.length} notes</span><i></i><span>${icon('clock',16)}${mins} min</span>${n?`<span class="readCount">${icon('check',15)}${n}/${ls.length} read</span>`:''}</div>
 ${bookmark('t'+t.id,t.name)}</article>`
 }).join('')}</div>`}
function titleSection(title,desc){return `<div class="sectionTitle"><h1>${title}</h1><p>${desc}</p></div>`}
function refRow(r,i){return `<div class="ref line"><span class="publisher">${r.src}</span><a href="${r.url}" target="_blank" rel="noopener noreferrer"><strong>${esc(r.name)}</strong><small>${esc(r.desc)}</small></a><span class="type">${r.type}</span>${icon('link',17)}${bookmark('r'+i,r.name)}</div>`}
const match=(data,q)=>q.trim().toLowerCase().split(/\s+/).every(w=>JSON.stringify(data).toLowerCase().includes(w))
function references(){
 main.innerHTML=`<div class="wrap page">${titleSection('Resources',resources.filter(Boolean).length+' sources including real-world examples, guides, standards and tools. Links open in a new tab.')}
 <div class="refTools"><div id="resourceTabs" class="chips"></div><label class="field">${icon('search',18)}<input id="refSearch" placeholder="Filter resources" aria-label="Filter resources" value="${esc(resourceQuery)}"></label></div>
 <div id="refList"></div></div>`;drawRefs()
 $('#refSearch').oninput=e=>{resourceQuery=e.target.value;drawRefs()}
}
function drawRefs(){
 $('#resourceTabs').innerHTML=filters(['All','Guides','Cheat sheets','Standards','Tools','Notebook','Examples'],resourceFilter,'resource')
 $('#refList').innerHTML=resources.map((r,i)=>match([r.name,r.desc,r.src,r.type],resourceQuery)&&(resourceFilter==='All'||r.type===resourceFilter)?refRow(r,i):'').join('')||empty('No matching resources','Try another term or category.','clearRefs','Clear filters')
}
const empty=(h,t,a,c)=>`<div class="empty">${icon('book',38)}<h3>${h}</h3><p>${t}</p>${a?btn(a,c,'','primary',c):''}</div>`
function saved(){
 const entries=k=>state.saved.filter(s=>s[0]===k).map(s=>+s.slice(1))
 const block=(label,s)=>s?`<h2 class="subtitle">${label}</h2>${s}`:''
 let journal=Object.keys(state.journal).map(Number).filter(id=>state.journal[id]?.trim())
 main.innerHTML=`<div class="wrap page">${titleSection('Bookmarks','Your saved topics, reading list, and personal notes on this browser.')}
 ${block('Topics',entries('t').length?cards(entries('t').map(id=>topics[id])):'')}
 ${block('Notes',entries('n').map(id=>noteRow(id)).join(''))}
 ${block('Resources',entries('r').map(id=>refRow(resources[id],id)).join(''))}
 ${block('My notes',journal.map(id=>noteRow(id,state.journal[id])).join(''))}
 ${!state.saved.length&&!journal.length?empty('Your reading list is empty','Select a bookmark on any topic, note, or resource to save it here.','home','Browse library'):''}</div>`
}
function noteRow(id,preview){let l=lessons[id];return `<div class="line">${icon(completed(id)?'check':'file')}<a href="#note/${id}"><strong>${l.title}</strong><small>${esc(preview||topics[l.topic].name)}</small></a>${preview?'':bookmark('n'+id,l.title)}</div>`}
function table(l){if(!tables[l.id])return ''
 return `<h2>Quick reference</h2><div class="table"><table>${tables[l.id].map((r,i)=>'<tr>'+r.map(c=>!i?'<th>'+c+'</th>':`<td>${Number.isInteger(c)?`<a href="#note/${c}">${lessons[c].title}</a>`:esc(c)}</td>`).join('')+'</tr>').join('')}</table></div>`}
function notePage(id){
 let l=lessons[id], t=topics[l.topic];state.recent=id;persist()
 const pos=lessonOrder.indexOf(id),prev=lessonOrder[pos-1],next=lessonOrder[pos+1],siblings=items(t.id),num=siblings.indexOf(l)+1
 main.innerHTML=`<div class="wrap reader"><aside><a class="crumb" href="#home">${icon('grid',16)} Topic library</a>
 <div class="asideHead">${art(t.art,t.color)}<h3>${t.name}</h3></div>
 <div id="contents"></div><label class="mobileTopics"><span class="select"><select aria-label="Choose a note">${items(t.id).map((n,j)=>`<option value="${n.id}" ${n.id===id?'selected':''}>${j+1}. ${n.title}</option>`).join('')}</select></span></label>
 <div class="topicSwitch">${t.id>0?`<a href="#note/${t.id*4-4}">Previous topic</a>`:''}${t.id<topics.length-1?`<a href="#note/${t.id*4+4}">Next topic</a>`:''}</div></aside>
 <article class="reading">
 <div class="row"><span class="eyebrow">Note ${num} of ${siblings.length}</span><div class="inline">${l.format?`<a class="practiceMini toIndex" href="#detections" aria-label="All detections and web cases">${pulseIcon}<span>All cases</span></a>`:`<a class="practiceMini" aria-label="Payload exercise" title="Payload exercise" href="#practice/${id}">${icon('terminal',17)}<span>Payload exercise</span></a>`}${btn('print','Print this note','print','plain')}${bookmark('n'+id,l.title)}</div></div>
 ${levelPicker()}
 ${l.format?newChapter(l):`<h1>${l.title}</h1>${beginner?simpleIntro(l):`<p class="lead">${l.lead}</p>`}
 ${guideView(l)}
 ${beginner?'<details class="extraNotes"><summary>More detail and a worked example</summary>':''}
 ${[l.partA,l.partB].map(([a,b])=>`<h2>${a}</h2><p>${b}</p>`).join('')}
 <div class="example"><div class="row"><span>${icon('terminal',17)} Worked example</span>${btn('copy','Copy example','copy','plain')}</div><pre><code>${esc(l.example)}</code></pre></div>
 <p>${l.explain}</p>
 ${beginner?'</details>':''}
 ${applicationPanel(l)}
 ${beginner?'<details class="extraNotes"><summary>Practice and reference tables</summary>':''}
 ${exerciseInNote(l)}
 ${caseLinks(l.id)}
 ${table(l)}
 ${l.lab!==undefined?`<a class="labLink" href="#lab/${l.lab}">${icon('pad',24)}<span>Try the interactive lab<strong>${labs[l.lab].name}</strong></span><b>Open lab</b></a>`:''}
 ${beginner?'</details>':''}
 `}
 <section class="check" id="check">${question(l)}</section>
 <h2>Further reading</h2><div class="readingLinks">${l.refs.map(i=>refRow(resources[i],i)).join('')}</div>
 <details class="journal" ${state.journal[id]?'open':''}><summary>My notes</summary><textarea maxlength="10000" aria-label="My notes" placeholder="Write a takeaway or a question…">${esc(state.journal[id]||'')}</textarea><small>Saved in this browser. Find all your notes in Bookmarks.</small></details>
 <div class="finish"><button data-act="read" class="btn" id="read"></button><div class="inline">${prev!==undefined?`<a class="btn secondary" href="#note/${prev}">Previous</a>`:''}<a class="btn primary" href="${next===undefined?'#home':'#note/'+next}">${next===undefined?'Library':num===siblings.length?'Next topic':'Next note'}</a></div></div></article></div>`
 bindSample()
 if($('#webCaseJump')) $('#webCaseJump').onchange=e=>location.hash=e.target.value
 bindGuide(id)
 $('.mobileTopics select').onchange=e=>location.hash='note/'+e.target.value
 $('.journal textarea').oninput=e=>{state.journal[id]=e.target.value;persist()};updateRead()
}
function updateRead(){let ls=items(lessons[current].topic),n=ls.filter(l=>completed(l.id)).length
 $('#contents').innerHTML=`<div class="progress"><i style="width:${100*n/ls.length}%"></i></div><small>${n} of ${ls.length} notes completed</small>${ls.map(l=>`<a class="chapter ${l.id===current?'active':''}" href="#note/${l.id}">${completed(l.id)?icon('check',17):l.format==='detection'?pulseIcon:icon(l.format?'book':'file',17)}<span>${l.format?`<small class="chapterType">${l.format==='story'?'Real-world example':'Detection'}</small>`:''}${esc(l.title)}</span></a>`).join('')}`
 $('#read').classList.toggle('read',completed(current));$('#read').innerHTML=icon('check',18)+(completed(current)?'Completed':'Mark complete')
}
function question(l,sprint=false){return `<div class="eyebrow">${sprint?'Quick quiz · '+(quiz.index+1)+' of 5':'Knowledge check'}</div><h3>${l.question}</h3>
 <div class="answers">${shuffle([0,1,2]).map((a,i)=>`<button data-answer="${a}"><b>${'ABC'[i]}</b>${esc(l.answers[a])}</button>`).join('')}</div><div class="feedback" role="status"></div>`}
function answer(b){
 let container=b.parentNode.parentNode,sprint=dlg.open,l=sprint?quiz.set[quiz.index]:lessons[current],ok=b.dataset.answer==='0'
 container.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true;if(x.dataset.answer==='0')x.classList.add('right')})
 if(!ok)b.classList.add('wrong')
 if(sprint&&ok)quiz.score++
 container.querySelector('.feedback').innerHTML=`<p><strong>${ok?'Correct.':'Review the highlighted answer.'}</strong> ${l.why}</p>${sprint?btn('advance',quiz.index===4?'See score':'Next question','','primary',quiz.index===4?'See score':'Next question'):btn('again','Try again','reset','plain','Try again')}`
}
function modal(body,style=''){dlg.setAttribute('aria-label',style==='find'?'Library search':style==='quiz'?'Quick quiz':'Progress and settings');dlg.className=style;dlg.innerHTML=`<button aria-label="Close" class="close" data-act="close">${icon('close')}</button>`+body;if(!dlg.open)dlg.showModal();else dlg.querySelector('button').focus({preventScroll:true});dlg.scrollTop=0}
function startQuiz(){quiz={index:0,set:shuffle(lessons.filter(Boolean)).slice(0,5),score:0};modal(question(quiz.set[0],true),'quiz')}
function advance(){
 if(++quiz.index<5){modal(question(quiz.set[quiz.index],true),'quiz');return}
 state.best=Math.max(state.best||0,quiz.score);persist()
 modal(`<div class="eyebrow">Quiz complete</div><h2>${quiz.score} / 5 correct</h2><p>Review the notes behind these questions.</p>${quiz.set.map(l=>`<a class="review" href="#note/${l.id}">${icon('book',17)}${l.title}</a>`).join('')}<div class="actions">${btn('quiz','New quiz','zap','primary','New quiz')}</div>`,'quiz')
}
function profile(){modal(`<div class="eyebrow">My progress</div><h2>${state.done.length} of ${lessonOrder.length} notes complete</h2><div class="progress"><i style="width:${100*state.done.length/lessonOrder.length}%"></i></div><p>${runCount()} of ${exercises.length} payload exercises practiced</p><p><a class="textBtn" href="#checks">${state.studied.length} of ${checklist.length} test cases reviewed</a></p><p>${state.saved.length} bookmarks · Best quick quiz score &nbsp; ${state.best===null?'—':state.best+' / 5'}</p><div class="row setting"><strong>Animations</strong>${btn('toggle','Toggle animations',state.motion?'pause':'play','secondary',state.motion?'On':'Off')}</div><p>Progress, bookmarks, and your notes are stored in this browser. Clearing site data removes them.</p><div class="actions"><a class="btn primary" href="#note/${continueId()}">${state.recent===null?'Start learning':'Resume learning'}</a>${btn('export','Save a copy of personal notes','note','secondary','Export notes')}</div>`)}
function exportNotes(){let copy=lessons.filter(l=>state.journal[l.id]?.trim()).map(l=>'## '+l.title+'\n\n'+state.journal[l.id]).join('\n\n')
 const archived=Object.entries(state.retiredCollection?.journal||{}).filter(([k,v])=>v.trim()).map(([k,v])=>'## Previous collection · '+k+'\n\n'+v).join('\n\n')
 if(archived)copy+=(copy?'\n\n':'')+archived
 if(!copy){toast('Write a personal note in any chapter first.');dlg.close();return}
 const u=URL.createObjectURL(new Blob(['# WebSec Atlas · My notes\n\n'+copy],{type:'text/markdown'}));let a=document.createElement('a');a.href=u;a.download='WebSec-Atlas-Notes.md';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}

function search(indexOnly=false){
 modal(`<label class="field">${icon('search')}<input aria-label="Search library" placeholder="${indexOnly?"Find an attack or abbreviation":"Search notes, labs, and resources"}" autocomplete="off" id="query" autofocus></label><div id="results"></div>`,'find')
 const q=$('#query')
 function results(){
 const query=q.value.trim(),rows=[]
 function group(label,list,name,link,ic){if(list.length)rows.push(`<div class="eyebrow">${label} · ${list.length}</div>`+list.map(o=>`<a class="result" href="${link(o)}" ${link(o).startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${icon(ic,18)}<span>${esc(name(o))}</span></a>`).join(''))}
 const attackList=attacks.filter(a=>match(a.name,query))
 if(indexOnly)group('Attack index',attackList,a=>a.name,a=>'#note/'+a.id,'shield')
 else if(!query){group('Detection',[1],()=>'Compare logs and HTTP case studies',()=>'#detections','list');group('Start here',[lessons[continueId()],lessons[1],lessons[6],lessons[32],lessons[43]].filter((l,i,a)=>a.indexOf(l)===i),l=>l.title,l=>'#note/'+l.id,'file')}
 else{
 if(match('detections SOC logs alerts examples real world',query))group('Detection',[1],()=>'All detection notes',()=>'#detections','list')
 if(match('payloads exercises practice walkthroughs',query))group('Playground',[1],()=>'All payload exercises',()=>'#practice','terminal')
 if(match('security checklist test cases',query))group('Security checklist',[1],()=>'Browse all test cases',()=>'#checks','list')
 const caseHits=webCaseRows.filter(c=>match([c,topics[c.topic].name,investigations[c.topic].caseTitle],query))
 if(caseHits.length<=12)group('HTTP case studies',caseHits,c=>c.title+' · '+c.org,c=>c.href,'book')
 const wireHits=exchangeMatches(query)
 if(wireHits.length&&(wireHits.length<=12||/^(?:http|[1-5][0-9][0-9]|get |post |patch |put |delete |options |\/)/i.test(query)))group('HTTP exchanges',wireHits.slice(0,12),e=>e.title,e=>e.url,'terminal')
 const typeHits=guideMatches(query)
 if(typeHits.length&&typeHits.length<=16)group('Types & examples',typeHits,e=>e.label+' · '+lessons[e.id].title,e=>e.link,'book')
 const hits=checklist.filter(c=>caseMatch(c,query)).sort((a,b)=>+match([b.key,b.title],query)- +match([a.key,a.title],query))
 if(hits.length)group('Test cases',hits.slice(0,10),c=>c.key+' · '+c.title,c=>'#checks/'+c.key,'list')
 group('Topics',topics.filter(t=>match(t,query)),t=>t.name,t=>'#note/'+section(t.id),'book')
 group('Notes',lessons.filter(l=>match([l,tables[l.id],guides[l.id],plainLessons[l.id],l.format?plainCards[l.topic]:null,l.format?investigations[l.topic].events:''],query)).sort((a,b)=>+match(b.title,query)- +match(a.title,query)),l=>l.title,l=>'#note/'+l.id,'file')
 group('Attack index',attackList,a=>a.name,a=>'#note/'+a.id,'shield')
 group('Payload exercises',exercises.filter(c=>findExercise(c,query)),c=>lessons[c.id].title,c=>'#practice/'+c.id,'terminal')
 group('Workbook',courseRows.filter(r=>match([r.label,'row '+r.row],query)),r=>(r.key[0]==='A'?'Advanced':'Basics')+' · Row '+r.row+' · '+r.label,r=>'#note/'+r.id,'note')
 group('Playground',labs.filter(l=>match(l,query)),l=>l.name,l=>'#lab/'+labs.indexOf(l),'pad')
 group('Resources',resources.filter(r=>match(r,query)),r=>r.name,r=>r.url,'link')
 }
 $('#results').innerHTML=rows.join('')||empty('No matches','Try HTTP, JWT, XSS, or another topic.');$('#results').scrollTop=0;searchIndex=-1
 }
 q.oninput=results;results();q.focus()
 q.onkeydown=e=>{const links=$$('.result');if(!links.length)return
 if(e.key==='Enter'){e.preventDefault();links[Math.max(searchIndex,0)].click()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();links[searchIndex]?.classList.remove('sel');searchIndex=(searchIndex+(e.key==='ArrowDown'?1:searchIndex===-1?0:-1)+links.length)%links.length;links[searchIndex].classList.add('sel');links[searchIndex].scrollIntoView({block:'nearest'})}}
}
function toggleMark(key){
 if(state.saved.includes(key))state.saved=state.saved.filter(k=>k!==key);else state.saved.unshift(key)
 persist()
 if(route==='saved')saved()
 else $$('[data-mark="'+key+'"]').forEach(el=>{el.outerHTML=bookmark(key,el.getAttribute('aria-label').slice(9))})
 toast(state.saved.includes(key)?'Added to bookmarks':'Bookmark removed')
}
window.addEventListener('keydown',e=>{
 if((e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&!e.target.matches('input,textarea,select')&&!dlg.open){e.preventDefault();search()}
})
document.addEventListener('click',async e=>{
 if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();return}
 const el=e.target.closest('button,a');if(!el)return
 if(el.tagName==='A'){
 if(el.hash.startsWith('#note/')&&route==='workbook')workbookY=scrollY
 if(el.classList.contains('skip')){e.preventDefault();main.focus();return}
 if(dlg.open)dlg.close()
 if(el.hash===location.hash&&el.getAttribute('href').startsWith('#')){window.scrollTo(0,0);if(route==='note')focusGuide(current)}
 if(el.getAttribute('href')==='#home'){filter='All topics';position=0;if(route==='home')showCards()}
 return}
 if(el.dataset.webMode!==undefined){selectWebMode(el);return}
 if(el.dataset.level){changeLevel(el);return}
 if(el.hasAttribute('data-wire-copy')){await copyExchange(el);return}
 const d=el.dataset
 if(d.mark)return toggleMark(d.mark)
 if(d.filter){filter=d.filter;showCards();return}
 if(d.view){state.view=d.view;persist();showCards();return}
 if(d.resource){resourceFilter=d.resource;drawRefs();return}
 if(d.answer!==undefined){answer(el);return}
 switch(d.act){
 case 'motion':case 'toggle': state.motion=!state.motion;persist();motion();if(dlg.open)profile();break
 case 'home':location.hash='home';break
 case 'clearRefs':resourceFilter='All';resourceQuery='';references();break
 case 'close':dlg.close();break
 case 'quiz':startQuiz();break
 case 'advance':advance();break
 case 'again':$('#check').innerHTML=question(lessons[current]);break
 case 'search':search();break
 case 'index':search(true);break
 case 'clearStudy':workbookQuery='';workbookPending=false;workbookPage();break
 case 'profile':profile();break
 case 'export':exportNotes();break
 case 'print':window.print();break
 case 'copy':try{await navigator.clipboard.writeText(lessons[current].example);toast('Example copied')}catch{let range=document.createRange();range.selectNodeContents($('.example code'));getSelection().removeAllRanges();getSelection().addRange(range);toast('Example selected. Use your copy shortcut.')}break
 case 'read':if(completed(current))state.done=state.done.filter(n=>n!==current);else state.done.push(current);persist();updateRead();toast(completed(current)?'Note marked complete':'Completion removed');break
 }
})
function render(){
 if(dlg.open)dlg.close()
 if(route==='home')position=scrollY
 if(route==='checks')caseY=scrollY
 if(route==='practice'&&Number.isNaN(current))practiceY=scrollY
 let [p,v]=location.hash.slice(1).split('/')
 if(p==='main')p='home'
 let id=Number(v)
 if(!['home','labs','resources','saved','lab','note','workbook','practice','checks','detections'].includes(p)||(p==='practice'&&v!==undefined&&(!/^\d+$/.test(v)||!exercises[id]))||(['note','lab'].includes(p)&&(!Number.isInteger(id)||!(p==='note'?lessons:labs)[id])))p='home'
 if(p==='workbook'){
 const next=v==='advanced'?'workbook/advanced':'workbook'
 if(next!==lastWorksheet){workbookQuery='';workbookY=0}
 lastWorksheet=next
 }
 const oldRoute=route;current=id;route=p;shell()
 ;({home,detections:signalPage,checks:casePage,practice:practicePage,workbook:workbookPage,resources:references,saved,note:notePage,labs:playground,lab:labPage})[route](current)
 document.title=(route==='home'?'Web Application Pentesting':$('main h1')?.textContent)+' · WebSec Atlas'
 motion();window.scrollTo(0,route==='checks'&&oldRoute!=='checks'?caseY:route==='practice'&&Number.isNaN(current)&&oldRoute==='practice'?practiceY:route==='workbook'&&oldRoute==='note'?workbookY:route==='home'&&location.hash!=='#home'?position:0)
 if(route==='note')focusGuide(current)
}
history.scrollRestoration='manual'
window.addEventListener('hashchange',render)
render()
