// Keep the original notes intact and attach the introductory wording by note ID.
const plainLessons=plainSource.split(/\n(?=\d+\|)/).map(block=>{
 const [header,...examples]=block.split('\n')
 const [id,intro,remember]=header.split('|')
 return {id:Number(id),intro,remember,examples:examples.map(s=>s.split('|'))}
})
const plainCards=plainTopics.split('\n').map(s=>{
 const [description,question,routine,alert,story]=s.split('|')
 return {description,question,routine,alert,story}
})
let beginner=false
const plainStatus={
 200:'The server answered',201:'Created',202:'Accepted for processing',204:'Success, no content',
 301:'Moved permanently',303:'See another page',304:'Use the saved copy',
 400:'Request problem',401:'Sign-in needed',403:'Permission denied',409:'Conflicting information',410:'No longer available',
 422:'Check the information',429:'Too many requests',500:'Server error',503:'Temporarily unavailable'
}
function levelPicker(){
 return `<div class="readLevel" role="group" aria-label="Explanation style">
 <button type="button" data-level="beginner" aria-pressed="${beginner}">Beginner</button><button type="button" data-level="detailed" aria-pressed="${!beginner}">Detailed</button>
 </div>`
}
function simpleWords(){
 return `<details class="plainWords"><summary>${icon('book',16)} New to HTTP? Learn the terms</summary>
 <dl>${[
 ['Browser','The app you use to visit websites, such as Chrome or Firefox.'],
 ['Server','A computer or program that answers requests from your browser or app.'],
 ['HTTP','The rules browsers and servers use to exchange messages. HTTPS protects those messages while they travel.'],
 ['Request','A question or action sent to the server. For example, “Please show my order.”'],
 ['Method','The action word. GET asks for information. POST sends something for processing. PUT usually replaces a record, PATCH changes part of it and DELETE asks to remove it.'],
 ['Response','The server’s answer, which can include a page, data or a reason it could not finish.'],
 ['Status code','A three-digit number in the reply. The first digit is a clue. A 2 means success at this step, 3 often means a redirect or a saved copy, 4 points to a request or access problem, and 5 points to a server problem.'],
 ['Header','A label attached to a message. Content-Type, for instance, says what kind of content is inside.'],
 ['Body','The main contents of a message, such as a form, receipt or photo. Some messages have no body.'],
 ['JSON','A text format for named pieces of data. In {"seats": 3}, the name is seats and its value is 3.'],
 ['API','A set of rules that lets one program ask another for data or an action.'],
 ['Log and alert','A log records an event. An alert draws attention to an event that might need a closer look.']
 ].map(([word,meaning])=>`<dt>${esc(word)}</dt><dd>${esc(meaning)}</dd>`).join('')}</dl></details>`
}
function simpleIntro(l){
 const text=l.format?(l.format==='detection'?plainCards[l.topic].question:plainCards[l.topic].story):plainLessons[l.id].intro
 return `<p class="lead">${esc(text)}</p>${simpleWords()}`
}
function simplePair(g,i,full){
 const [ask,answer]=plainLessons[g.id].examples[i],code=exchanges[g.id][i].status
 return `<div class="simplePair">
 <div><h4>Request</h4><p>${esc(ask)}</p></div>
 <div><h4>Response <span>${code} · ${esc(plainStatus[code])}</span></h4><p>${esc(answer)}</p></div>
 <details class="rawLesson"><summary>See the HTTP request and response</summary>${full}</details>
 </div>`
}
function quickTakeaway(id){
 return `<div class="quickTake"><strong>Remember</strong><p>${esc(plainLessons[id].remember)}</p></div>`
}
function guideExampleBlock(g,i,row){
 const [name,description,example,action]=row
 const full=exchangeView(exchanges[g.id][i],name,'#note/'+g.id+'/'+(i+1)+'/http')+publishedExample(exchanges[g.id][i].status)
 if(beginner)return simplePair(g,i,full)+`<details class="deeper"><summary>Technical explanation and prevention</summary>
 <p>${esc(description)}</p><div class="guideExample"><h4>Example</h4><p>${esc(example)}</p></div>
 <div class="guideFix"><h4>What helps</h4><p>${esc(action)}</p></div></details>`
 return `<p>${esc(description)}</p>
 <div class="guideExample"><h4>Illustrative example</h4><p>${esc(example)}</p></div>
 ${full}<div class="guideFix"><h4>What helps</h4><p>${esc(action)}</p></div>`
}
function simpleSignal(topic,isAlert,full){
 const text=plainCards[topic][isAlert?'alert':'routine']
 return `<div class="quickTake"><strong>${isAlert?'Why this needs attention':'What went as expected'}</strong><p>${esc(text)}</p></div>
 <details class="rawLesson"><summary>See the HTTP request and response</summary>${full}</details>`
}
function changeLevel(button){
 const next=button.dataset.level==='beginner'
 if(next===beginner)return
 const expanded=$$('.concept[open]').map(el=>el.id)
 const showingFix=!!$('[data-web-mode="1"][aria-pressed="true"]')
 const watchingRoutine=!!$('.signalBox.routine')
 const terms=$('.plainWords')?.open
 const journal=$('.journal')?.open
 const openHttp=$$('.concept').filter(el=>el.querySelector('.rawLesson')?.open).map(el=>el.id)
 beginner=next
 state.readingLevel=next?'beginner':'detailed'
 notePage(current)
 $$('.concept').forEach(el=>{
  el.open=expanded.includes(el.id)
  const detail=el.querySelector('.rawLesson')
  if(detail&&(openHttp.includes(el.id)||(guideTarget(current)===Number(el.id.slice(7))&&location.hash.endsWith('/http'))))detail.open=true
 })
 if(showingFix)$('[data-web-mode="1"]')?.click()
 if(watchingRoutine)$('[data-stage="normal"]')?.click()
 if(terms&&$('.plainWords'))$('.plainWords').open=true
 if(journal)$('.journal').open=true
 $('.readLevel [aria-pressed="true"]').focus({preventScroll:true})
}
