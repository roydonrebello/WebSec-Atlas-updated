// Only the two supplied example records contribute to course progress.
function sampleText(p){return JSON.stringify(p,null,2)}
function evalRecord(c,text){
 let p
 try{p=JSON.parse(text)}catch{return {error:'Invalid JSON. Check double quotes, commas and matching brackets, or choose Reset.'}}
 if(!p||typeof p!=='object'||Array.isArray(p))return {error:'Use one JSON object inside braces.'}
 const keys=Object.keys(c.original)
 if(keys.length!==Object.keys(p).length||keys.some(k=>!Object.hasOwn(p,k)))return {error:'Keep exactly these fields — '+keys.join(', ')+'.'}
 for(const k of keys){
 const value=p[k],a=c.original[k],b=c.variant[k]
 const type=x=>Array.isArray(x)?'list':typeof x
 const choices=[...new Set([type(a),type(b)])]
 if(!choices.includes(type(value)))return {error:k+' must be a '+choices.join(' or ')+'.'}
 if(typeof value==='number'&&(!whole(value)||value>1000000))return {error:k+' should be a whole number from 0 to 1,000,000.'}
 if(typeof value==='string'&&value.length>240)return {error:'Limit '+k+' to 240 characters.'}
 if(Array.isArray(value)&&(value.length>12||value.some(v=>typeof v!==typeof (Array.isArray(a)?a:b)[0]||(typeof v==='number'&&(!whole(v)||v>1000000)))))return {error:k+' takes up to 12 '+(typeof (Array.isArray(a)?a:b)[0]==='number'?'whole numbers from 0 to 1,000,000':'strings')+'.'}
 }
 if(c.id===34&&!oneOf(p.policy,c.original.policy,c.variant.policy)||c.id===94&&!oneOf(p.logout,c.original.logout,c.variant.logout))return {error:'This comparison supports only the two named choices in the presets.'}
 if(c.id===43&&(p.excluded>=p.total||p.verified>p.total-p.excluded))return {error:'Keep at least one applicable check. Verified checks cannot exceed the applicable count.'}
 if(c.id===94&&p.sessions<1)return {error:'Begin with at least one active session.'}
 if((c.id===1&&p.deliveries<1)||(c.id===107&&p.notifications<1))return {error:'Use one or more deliveries for this exercise.'}
 const matches=r=>keys.every(k=>JSON.stringify(r[k])===JSON.stringify(p[k]))
 const which=matches(c.original)?1:matches(c.variant)?2:0
 return {which,result:c.rule(p)?c.yes:c.no,trace:c.inspect?c.inspect(p):'',record:p}
}
const runFlags=id=>state.runs[id]||0
const runDone=id=>runFlags(id)===3
const runCount=()=>exercises.filter(c=>runDone(c.id)).length
const pairValue=(c,variant)=>JSON.stringify((variant?c.variant:c.original)[c.changed])
const explainChange=c=>`This changes <code>${c.changed}</code> from <code>${esc(pairValue(c,false))}</code> to <code>${esc(pairValue(c,true))}</code>.`
function directions(c){
 return `<ol class="directions">
 <li><b>Run the baseline.</b> Select Run locally with the original payload. Look for “${esc(c.yes)}”.</li>
 <li><b>Choose Variation and run again.</b> ${explainChange(c)} Expect “${esc(c.rule(c.variant)?c.yes:c.no)}”.</li>
 <li><b>Try a new case.</b> ${esc(c.retest)}</li></ol>`
}
function exerciseInNote(l){
 let c=exercises[l.id]
 return `<section class="howto"><h2>How to perform the exercise</h2><p>${esc(c.goal)}</p>${directions(c)}
 <p>${esc(c.why)}</p><a class="btn primary" href="#practice/${l.id}">${icon('terminal',19)}Open payload exercise</a></section>`
}
let practiceQuery='',practiceTopic='all',practiceRemaining=false,practiceY=0
function findExercise(c,q){
 let l=lessons[c.id]
 return match(['payloads exercise walkthrough',l.title,topics[l.topic].name,c.goal,c.original,c.variant,c.why,attacks.filter(a=>a.id===c.id).map(a=>a.name)],q)
}
function practiceIndex(){
 main.innerHTML=`<div class="wrap page practList"><a class="crumb" href="#labs">${icon('pad',17)}Playground</a>
 <div class="row"><div class="sectionTitle"><h1>Payload exercises</h1><p>Choose a lesson, run two example payloads and compare what changes. Each exercise uses fictional data in your browser.</p></div>
 <div class="pct"><b>${runCount()} / ${exercises.length}</b> practiced<div class="progress"><i style="width:${100*runCount()/exercises.length}%"></i></div></div></div>
 <div class="practiceFilters"><label class="field">${icon('search',18)}<input type="search" aria-label="Search exercises" placeholder="Search by name, field or attack…" value="${esc(practiceQuery)}"></label>
 <label class="select"><select aria-label="Filter by topic"><option value="all">All topics</option>${topics.map(t=>`<option value="${t.id}" ${String(t.id)===practiceTopic?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label>
 <label class="remaining"><input id="todo" type="checkbox" ${practiceRemaining?'checked':''}>To practice</label></div>
 <div id="practiceMatches"></div></div>`
 function draw(){
 const list=exercises.filter(c=>(practiceTopic==='all'||lessons[c.id].topic===Number(practiceTopic))&&(!practiceRemaining||!runDone(c.id))&&findExercise(c,practiceQuery))
 $('#practiceMatches').innerHTML=`<small role="status">${list.length} of ${exercises.length} exercises</small>`+(list.length?topics.map(t=>{
 const entries=list.filter(c=>lessons[c.id].topic===t.id)
 if(!entries.length)return ''
 return `<section class="exerciseGroup"><h2>${art(t.art,t.color)}${esc(t.name)}</h2>${entries.map(c=>`<a href="#practice/${c.id}" class="exerciseRow">
 <div><strong>${esc(lessons[c.id].title)}</strong><small>${esc(c.goal)}</small></div><span class="${runDone(c.id)?'yes':''}">${icon(runDone(c.id)?'check':'terminal',17)}${runDone(c.id)?'Practiced':runFlags(c.id)?'Continue':'Practice'}</span></a>`).join('')}</section>`
 }).join(''):`<div class="empty"><h3>No matching exercises</h3><p>Try another topic or include completed exercises.</p><button class="btn secondary" id="clearPractice">Clear filters</button></div>`)
 if($('#clearPractice'))$('#clearPractice').onclick=()=>{practiceQuery='';practiceTopic='all';practiceRemaining=false;practiceIndex()}
 }
 $('.practiceFilters input[type=search]').oninput=e=>{practiceQuery=e.target.value;draw()}
 $('.practiceFilters select').onchange=e=>{practiceTopic=e.target.value;draw()}
 $('#todo').onchange=e=>{practiceRemaining=e.target.checked;draw()}
 draw()
}
function comparison(c){
 return [c.original,c.variant].map((p,i)=>{let d=evalRecord(c,sampleText(p));return {name:i?'Variation':'Baseline',p,...d}})
}
function reportFor(c){
 return ['WebSec Atlas · '+lessons[c.id].title,'Local simulation with fictional data',c.goal,...comparison(c).map(d=>[d.name,sampleText(d.p),d.result,d.trace].filter(Boolean).join('\n')),c.why,'Retest · '+c.retest].join('\n\n')
}
async function practiceCopy(text,button,feedback){
 try{await navigator.clipboard.writeText(text);toast(feedback)}
 catch{
 const field=document.createElement('textarea');field.value=text;field.readOnly=true;field.setAttribute('aria-label','Copy text')
 button.after(field);field.focus();field.select();toast('Text selected. Use your copy shortcut.');field.onblur=()=>field.remove()
 }
}

function practicePage(id){
 if(Number.isNaN(id))return practiceIndex()
 const c=exercises[id],l=lessons[id],t=topics[l.topic],preset=[c.original,c.variant]
 const outcomes=comparison(c)
 main.innerHTML=`<div class="wrap page practice">
 <div class="row trail"><a class="crumb" href="#practice">${icon('list',17)}All exercises</a><a class="crumb" href="#note/${id}">${icon('book',17)}Read lesson</a></div>
 <div class="sectionTitle"><div class="eyebrow">${esc(t.name)} · Exercise ${id+1} of ${exercises.length}</div>
 <h1>${esc(l.title)}</h1><p>${esc(c.goal)}</p></div>
 <div class="guidance"><div class="row"><h2>How to perform the exercise</h2><span id="runCount"></span></div>
 <div class="steps"><div data-step="1"><b>1</b><div><strong>Run the baseline</strong><p>Use the original JSON below and select Run locally.</p></div></div>
 <div data-step="2"><b>2</b><div><strong>Run the variation</strong><p>Choose Variation. ${explainChange(c)} Then run it locally.</p></div></div>
 <div><b>3</b><div><strong>Compare and retest</strong><p>Review the results, then edit a value for the retest below.</p></div></div></div></div>
 <div class="workpad">
 <section class="editPane"><div class="row panelHead"><h2>${icon('terminal',19)}JSON payload</h2>
 <button id="copyInput" class="textBtn">${icon('copy',16)}Copy</button></div>
 <div class="row presetBar"><div class="inline"><button data-pick="0">Baseline</button><button data-pick="1">Variation</button></div>
 <button class="textBtn" id="resetInput">${icon('reset',15)}Reset</button></div>
 <textarea id="caseInput" aria-label="JSON payload" maxlength="2400" spellcheck="false" autocorrect="off" autocapitalize="off"></textarea>
 <div class="row runBar"><button id="runCase" class="btn primary">${icon('play',16,true)}Run locally</button><small>Fictional data only</small></div>
 </section>
 <section class="readPane"><div class="row panelHead"><h2>${icon('spark',18)}Result</h2><span class="local">Local simulation</span></div>
 <div id="caseOutput" role="status" aria-live="polite" aria-atomic="true"></div></section></div>
 <section class="comparison"><div class="row"><h2>Compare the results</h2><button id="copyReport" class="textBtn">${icon('copy',16)}Copy walkthrough</button></div>
 <div class="pairGrid">${outcomes.map((r,i)=>`<div class="pairCell"><div class="row"><b>${r.name}</b><small data-status="${i}"></small></div><code>${c.changed} = ${esc(pairValue(c,i))}</code><strong>${esc(r.result)}</strong>${r.trace?`<pre>${esc(r.trace)}</pre>`:''}</div>`).join('')}</div>
 <h3>Why it works</h3><p>${esc(c.why)}</p>
 <h3>Retest</h3><p>${esc(c.retest)}</p>
 <small>This browser saves which presets you ran. Custom edits disappear when you leave this page. The model does not send requests or test a live application.</small></section>
 <div class="finish"><a class="btn secondary" href="#note/${id}">${icon('book',17)}Study note</a>
 <div class="inline">${id?`<a class="btn secondary" href="#practice/${id-1}">Previous</a>`:''}<a class="btn primary" href="${id===exercises.length-1?'#practice':'#practice/'+(id+1)}">${id===exercises.length-1?'All exercises':'Next exercise'}</a></div></div>
 </div>`
 const input=$('#caseInput'),output=$('#caseOutput')
 let selected=0
 function showStatus(){
 const flags=runFlags(id)
 $('#runCount').innerHTML=runDone(id)?icon('check',16)+' Both presets run':(flags?1:0)+' of 2 presets run'
 for(let i=0;i<2;i++){
 const done=!!(flags&(1<<i)),step=$('[data-step="'+(i+1)+'"]')
 step.classList.toggle('passed',done)
 step.querySelector('b').innerHTML=done?icon('check',16):String(i+1)
 $('[data-status="'+i+'"]').textContent=done?'Completed':'Expected'
 }
 }
 function idle(edited=false){
 output.innerHTML=`<div class="ready">${icon('terminal',32)}<h3>${edited?'Ready to run your edit':'Ready for the '+(selected?'variation':'baseline')}</h3><p>${edited?'Run the edited record to replace the previous result.':'Predict the result, then run the sample to compare it with the expected outcome.'}</p></div>`
 }
 function choose(i){
 selected=i
 input.value=sampleText(preset[i])
 $$('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.pick)===selected))
 idle()
 }
 function run(){
 const r=evalRecord(c,input.value)
 if(r.error){output.innerHTML=`<div class="decision"><h3 class="no">Check the payload</h3><p>${esc(r.error)}</p></div>`;return}
 if(r.which){
 state.runs[id]=runFlags(id)|r.which
 persist();showStatus()
 }
 const diffs=Object.keys(r.record).filter(k=>JSON.stringify(r.record[k])!==JSON.stringify(c.original[k]))
 const diff=diffs.length?diffs.map(k=>k+' · '+JSON.stringify(c.original[k])+' → '+JSON.stringify(r.record[k])).join('\n'):'Original values'
 output.innerHTML=`<div class="decision"><div class="eyebrow">${r.which===1?'Baseline':r.which===2?'Variation':'Custom input'}</div>
 <h3>${esc(r.result)}</h3><pre>${esc([diff,r.trace].filter(Boolean).join('\n\n'))}</pre>
 <p>${esc(c.why)}</p>${r.which&&!(runFlags(id)&(r.which===1?2:1))?`<button id="loadNext" class="textBtn">Load ${r.which===1?'variation':'baseline'} →</button>`:''}</div>`
 if($('#loadNext'))$('#loadNext').onclick=()=>{choose(r.which===1?1:0);$('#runCase').focus({preventScroll:true})}
 }
 input.oninput=()=>{$$('[data-pick]').forEach(b=>b.setAttribute('aria-pressed','false'));idle(true)}
 input.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}}
 $('#resetInput').onclick=()=>choose(selected)
 $$('[data-pick]').forEach(b=>b.onclick=()=>choose(+b.dataset.pick))
 $('#runCase').onclick=run
 $('#copyInput').onclick=e=>practiceCopy(input.value,e.currentTarget,'Payload copied')
 $('#copyReport').onclick=e=>practiceCopy(reportFor(c),e.currentTarget,'Preset walkthrough copied')
 choose(0);showStatus()
}

const labGuides=[
 ['Select POST /books and read the title in the request body.','Choose Send locally, then Show response. Find the 201 status and the Location header.','Switch to GET /edition and repeat. Compare the cached representation’s 304 response with the new record’s 201.'],
 ['Type Tea & coffee and compare the bytes with the encoded component.','Replace coffee with café. Watch how many bytes the accented letter needs.','Compare Base64 and Base64url. A changed representation still contains the same data.'],
 ['Leave Secure and HttpOnly selected. Choose Cross-site form POST with SameSite Lax.','Switch the context to Cross-site top-level GET and compare the send decision.','Choose Strict and repeat. Notice that script access remains a separate decision.'],
 ['Start with a verified signature and a clock of 10:00 UTC.','Set expiry to 10:00 and locate the failed claim check. This profile has no clock tolerance.','Restore 11:00 and select Events service. Compare the audience decision with the time decision.'],
 ['Set Owner, Edit and Draft in the same workspace.','Switch only the document state to Published and read the reason for denial.','Return to Draft and clear the workspace checkbox. Compare the two different reasons for denying an edit.'],
 ['Select No parents and locate frame-ancestors in the response.','Choose Same origin and compare the new directive with the first policy.','Set the referrer policy to no-referrer and verify that the framing rule remains independent.'],
 ['Start with an accepted image, a clean scan and an authorized viewer.','Change Scanner result to Timeout. The preview must remain unavailable while the result is unknown.','Restore Clean and remove viewer access. Compare release readiness with preview permission.'],
 ['Keep Payment successful in the browser with no verified provider event. Expect zero fulfillments.','Select Payment captured and set Delivery attempts to Three times. Expect one fulfillment.','Select Amount mismatch. Compare the stored ₹800 order with the event and confirm the order is held.']
]
function labWalkthrough(id){
 return `<div class="labGuide"><h2>How to perform the exercise</h2><ol class="directions">${labGuides[id].map(s=>`<li>${esc(s)}</li>`).join('')}</ol><a href="#practice/${labs[id].note}">${icon('terminal',17)} Open related payload exercise</a></div>`
}
