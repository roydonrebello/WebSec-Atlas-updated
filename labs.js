const labs=[
 {name:'HTTP exchange',desc:'Follow a request to a server and read the response one step at a time.',note:0,t:0},
 {name:'Encoding workbench',desc:'Compare UTF-8 bytes, URL encoding, Base64 and Base64url as you type.',note:3,t:6},
 {name:'Cookie behavior',desc:'Change cookie attributes to see when a browser might send or expose a cookie.',note:5,t:1},
 {name:'JWT claims',desc:'Compare a fictional token with the issuer, audience and time a service expects.',note:6,t:7},
 {name:'Access decisions',desc:'Explore which actions a draft owner, reviewer or guest is allowed to perform.',note:12,t:3},
 {name:'Response headers',desc:'Build a browser policy for a sample document and review the effect of each choice.',note:32,t:8},
 {name:'File release policy',desc:'Follow a profile photo from quarantine to a sanitized, authorized preview.',note:104,t:26},
 {name:'Payment confirmation',desc:'Compare settlement events with an ₹800 order and see what happens on a retry.',note:106,t:26}
]
function playground(){
 main.innerHTML=`<div class="wrap page">${titleSection('Playground','Practice with fictional data in your browser. The exercises and simulations run locally.')}
 <a class="practiceLaunch" href="#practice">${icon('terminal',28)}<div><h2>Payload exercises</h2><p>${exercises.length} guided exercises with editable JSON, expected results and retests</p></div><strong>Browse exercises →</strong></a>
 <h2 class="subtitle">Interactive labs</h2><div class="cards grid">${labs.map((l,i)=>`<article class="card" style="--tone:${topics[l.t].color}"><div class="sprite">${art(topics[l.t].art,topics[l.t].color)}</div><div class="cardCopy"><h3><a href="#lab/${i}">${l.name}</a></h3><p>${l.desc}</p></div><div class="meta"><span>${icon('pad',18)}Interactive lab</span></div></article>`).join('')}</div></div>`
}
function labPage(id){
 const l=labs[id]
 main.innerHTML=`<div class="wrap page lab"><a class="crumb" href="#labs">${icon('pad',18)} Playground</a>${titleSection(l.name,l.desc)}
 <div class="bench"><div class="settings"><div class="row"><h3>Controls</h3><button id="reset" class="reset">${icon('reset',15)} Reset</button></div><div id="settings"></div></div><div class="out"><div class="eyebrow">Local simulation</div><div id="out" aria-live="polite"></div></div></div>
 ${labWalkthrough(id)}<h2 class="subtitle">Related note</h2>${noteRow(l.note)}</div>`
 $('#reset').onclick=()=>labPage(id)
 const box=$('#settings'),out=$('#out')
 const select=(label,key,opts)=>`<label>${label}<span class="select"><select id="${key}">${opts.map(s=>`<option>${s}</option>`).join('')}</select></span></label>`
 const check=(label,key,v=true)=>`<label class="switch"><input type="checkbox" id="${key}" ${v?'checked':''}>${label}</label>`
 const code=(s,label='')=>`<div class="sample">${label?`<small>${label}</small>`:''}<pre>${esc(s)}</pre></div>`
 const val=k=>$('#'+k).value,on=k=>$('#'+k).checked,idx=k=>$('#'+k).selectedIndex
 const outcome=(good,label,reason)=>`<div class="resultLine"><b class="${good?'yes':'no'}">${label}</b><p>${reason}</p></div>`
 let run
 if(id===0){
 const requests=[
 ['GET /books','Accept: application/json','200 OK','Content-Type: application/json\n\n{"books":["HTTP Basics"]}','The server returns a representation of the current list.'],
 ['POST /books','Content-Type: application/json\nContent-Length: 19\n\n{"title":"Web 101"}','201 Created','Location: /books/12\nContent-Length: 0','A new resource was created. Location identifies it. A repeated POST can create an additional record.'],
 ['PUT /preferences/theme','Content-Type: text/plain\nContent-Length: 4\n\ndark','204 No Content','','The existing preference was updated. Sending the same replacement again leaves the preference set to dark.'],
 ['GET /account','Accept: application/json','401 Unauthorized','WWW-Authenticate: Bearer\nContent-Length: 0','The account resource requires valid credentials. The server advertises a challenge.'],
 ['GET /edition','If-None-Match: "v4"','304 Not Modified','ETag: "v4"','The stored copy can be reused after successful revalidation. The response carries no representation body.']]
 let phase=0
 box.innerHTML=select('Sample request','req',requests.map(a=>a[0]))+'<p id="step"></p><button id="next" class="btn primary"></button>'
 run=()=>{let [name,h,status,body,why]=requests[idx('req')],request=name+' HTTP/1.1\nHost: library.example\n'+h
 $('#step').textContent=['The browser prepares the request.','The service reads the method, path and headers.','The browser receives a response.'][phase]
 $('#next').textContent=['Send locally','Show response','Replay'][phase]
 out.innerHTML=`<div class="exchange"><span>${icon('terminal',28)}Browser</span><div class="wire phase${phase}"><i></i></div><span>${icon('stack',28)}Server</span></div>`+code(request,'Request')+(phase===2?code('HTTP/1.1 '+status+(body?'\n'+body:''),'Response')+'<p>'+why+'</p>':'')
 }
 $('#next').onclick=()=>{phase=(phase+1)%3;run()};$('#req').oninput=()=>phase=0
 }else if(id===1){
 box.innerHTML='<label>Sample text<textarea maxlength="600" id="plain" spellcheck="false">Tea &amp; coffee</textarea></label><p>Try a space, an ampersand, or a word in another language. Use sample text only.</p>'
 run=()=>{let text=val('plain'),bytes=new TextEncoder().encode(text),b64=btoa(String.fromCharCode(...bytes));out.innerHTML=code(Array.from(bytes).map(b=>b.toString(16).padStart(2,'0')).join(' '),'UTF-8 · '+bytes.length+' bytes')+code(encodeURIComponent(new TextDecoder().decode(bytes)),'URL component')+code(b64,'Base64')+code(b64.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),'Base64url · unpadded')+'<p>All four views represent the same data. Anyone can reverse these encodings.</p>'}
 }else if(id===2){
 box.innerHTML=check('Secure','sec')+check('HttpOnly','http')+select('SameSite','ss',['Lax','Strict','None'])+select('Request context','context',['Same-site request','Cross-site top-level GET','Cross-site form POST','Cross-site image'])+select('Destination transport','tls',['HTTPS','HTTP'])
 run=()=>{const rejected=val('ss')==='None'&&!on('sec'),transport=idx('tls')&&on('sec'),cross=idx('context')>0,denied=cross&&(val('ss')==='Strict'||(val('ss')==='Lax'&&idx('context')!==1))
 out.innerHTML=code('Set-Cookie: session=demo; Path=/'+(on('sec')?'; Secure':'')+(on('http')?'; HttpOnly':'')+'; SameSite='+val('ss'),'Sample HTTPS response')+
 outcome(!(rejected||transport||denied),rejected?'Cookie rejected':transport||denied?'Cookie withheld':'Eligible to send',rejected?'SameSite=None requires Secure.':transport?'Secure limits this cookie to HTTPS.':denied?'The SameSite policy excludes this cross-site context.':'The chosen context meets these cookie rules.')+
 outcome(on('http')||rejected,rejected?'No stored cookie':on('http')?'Hidden from document.cookie':'Readable by same-origin scripts',rejected?'The cookie was never accepted.':'Script access here refers to a matching HTTPS page. HttpOnly leaves browser-managed transmission possible.')+'<small>Assumes matching domain and path, an unexpired cookie and no extra browser privacy restrictions.</small>'}
 }else if(id===3){
 box.innerHTML=check('Signature verified','sig')+select('Issuer','iss',['Campus identity','Guest identity'])+select('Audience','aud',['Library service','Events service'])+select('Expiry (UTC)','exp',['11:00','10:00','09:30','Missing'])
 run=()=>{const c=[on('sig'),!idx('iss'),!idx('aud'),!idx('exp')],ok=c.every(Boolean)
 out.innerHTML=code('Clock      10:00 UTC\nIssuer     '+val('iss')+'\nAudience   '+val('aud')+'\nExpiry     '+val('exp'),'Fictional claims')+['Signature verified','Issuer is Campus identity','Audience includes Library service','Expiry is present and after 10:00 UTC'].map((s,i)=>`<p class="test ${c[i]?'yes':'no'}">${icon(c[i]?'check':'close',17)}${s}</p>`).join('')+outcome(ok,ok?'Eligible for authorization':'Rejected by this profile','This model assumes zero clock tolerance. A production verifier checks authenticity before trusting claims. Resource permissions are a separate decision.')}
 }else if(id===4){
 box.innerHTML=select('Relationship','role',['Owner','Reviewer','Guest'])+select('Action','task',['View','Edit','Comment'])+select('Document state','doc',['Draft','Published'])+check('In the same workspace','org')
 run=()=>{const allowed=[['View','Edit'],['View','Comment'],[]][idx('role')],org=on('org'),published=idx('doc')===1&&val('task')==='Edit',ok=org&&!published&&allowed.includes(val('task'))
 out.innerHTML=code('Owner      View, edit\nReviewer   View, comment\nGuest      No access\nPublished  Locked for editing','Workspace policy')+outcome(ok,ok?'Allow':'Deny',!org?'This rule only applies inside the workspace. No cross-workspace grant exists.':published?'A published document is locked. The owner must create a new revision.':ok?'The relationship grants this action, and the document state permits it.':'No rule grants this combination of relationship and action.')+'<p>Changes to the interface cannot grant access. The service evaluates the actual record and actor.</p>'}
 }else if(id===6){
 box.innerHTML=select('File policy','policy',['Type and size accepted','Type mismatch','Size or count exceeds limits'])+select('Scanner result','scan',['Clean','Pending','Timeout','Flagged'])+check('Location metadata removed','exif')+check('Viewer has access','access')
 run=()=>{
 const type=idx('policy')===0,scan=idx('scan'),safe=type&&scan===0&&on('exif')
 const hold=!type?'Rejected by policy':scan===3?'Blocked by scanner':scan===1||scan===2?'Held in quarantine':!on('exif')?'Awaiting metadata removal':'Ready for controlled release'
 const why=!type?'File contents and upload budgets must both pass before release.':scan===3?'A flagged file is isolated for review.':scan?'A delay or timeout is an unknown result. Only a clean verdict permits further processing.':!on('exif')?'The published copy must have location data removed under this policy.':'The example passed the type, budget, scanner and metadata checks.'
 out.innerHTML=code('Image      classroom-photo.png\nStorage    Private quarantine\nPolicy     Authorized viewers only','Example upload')+outcome(safe,hold,why)+outcome(safe&&on('access'),safe&&on('access')?'Preview available':'Preview unavailable',!safe?'The release checks must pass before a viewer can receive the file.':on('access')?'Only the sanitized copy can be displayed to this viewer.':'File approval and viewer authorization are independent requirements.')
 }
 }else if(id===7){
 box.innerHTML=select('Provider event','event',['No verified event yet','Payment captured','Amount mismatch','Signature invalid','Different order'])+select('Browser message','message',['Payment successful','Payment pending','Payment failed'])+select('Delivery attempts','deliveries',['Once','Twice','Three times'])
 run=()=>{
 const event=idx('event'),count=idx('deliveries')+1,match=event===1
 const why=['A browser message cannot confirm a payment. Wait for the provider or reconcile the order.','The signed event matches the amount, order, currency and required provider state.','The returned amount differs from the approved ₹800 total. Hold the order for review.','The service cannot authenticate this event. It must not change the order.','This event refers to another order and cannot authorize this delivery.'][event]
 out.innerHTML=code('Order         CLASS-24\nExpected      ₹800.00 INR\nBrowser       '+val('message')+'\nProvider      '+(event===2?'₹750.00 INR':val('event')),'Order record')+outcome(match,match?'Payment verified':'Order held',why)+outcome(match,'Fulfillments queued · '+(match?1:0),match?(count>1?count+' identical notifications produced one fulfillment. The order guard prevents duplicate delivery.':'The service records one fulfillment. Change the delivery count to model a retry.'):'A repeated or changed browser message cannot release an unverified order.')
 }
 }else{
 box.innerHTML=select('Frame permission','frames',['No parents','Same origin','No framing rule'])+select('Referrer policy','ref',['no-referrer','strict-origin-when-cross-origin'])+check('Block MIME sniffing','mime')+check('Disable camera and microphone','features')+check('Require HTTPS for one day','hsts',false)
 run=()=>{let h=["Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'none'"+["; frame-ancestors 'none'","; frame-ancestors 'self'",''][idx('frames')],'Referrer-Policy: '+val('ref')]
 if(on('mime'))h.push('X-Content-Type-Options: nosniff')
 if(on('features'))h.push('Permissions-Policy: camera=(), microphone=()')
 if(on('hsts'))h.push('Strict-Transport-Security: max-age=86400')
 out.innerHTML=code(h.join('\n'),'Illustrative HTTPS document')+'<p>'+['Framing is blocked.','Only same-origin ancestors can frame this page.','No parent restriction is set. default-src does not cover embedding parents.'][idx('frames')]+' '+(idx('ref')?'Secure cross-origin requests generally expose only the origin.':'Requests omit the referrer.')+'</p><p>'+(on('mime')?'Serve correct MIME types for scripts and styles. ':'This response omits nosniff. ')+(on('features')?'Camera and microphone use is excluded in supporting browsers. ':'Device access still depends on browser permissions. ')+(on('hsts')?'HTTPS must be reliable before committing to HSTS.':'')+'</p>'}
 }
 box.addEventListener('input',run);run()
}
