// Static examples only. Nothing here sends a request.
const exchangeStatuses = {
 200:'OK',201:'Created',202:'Accepted',204:'No Content',
 301:'Moved Permanently',303:'See Other',304:'Not Modified',
 400:'Bad Request',401:'Unauthorized',403:'Forbidden',409:'Conflict',410:'Gone',
 422:'Unprocessable Content',429:'Too Many Requests',500:'Internal Server Error',503:'Service Unavailable'
}
function exchangeValue(value){
 if (/^(?:true|false|null|\d+(?:\.\d+)?|\[.*\]|\{.*\})$/.test(value))return JSON.parse(value)
 return value
}
function exchangeMessage(first,fields,request,emptyAllowed){
 const headers=request?{Host:'atlas.example'}:{Date:'Wed, 16 Dec 2026 08:00:00 GMT'}
 const data={}
 const rawAt=fields.indexOf(';!')
 const meta=rawAt<0?fields:fields.slice(0,rawAt)
 let body=rawAt<0?'':fields.slice(rawAt+2)
 for(const pair of meta.split(';').filter(Boolean)){
   const at=pair.indexOf('=')
   if(at<1)throw Error('Invalid field in '+first)
   const key=pair.slice(0,at),value=pair.slice(at+1)
   if(key[0]==='@')headers[key.slice(1)]=value
   else data[key]=exchangeValue(value)
 }
 if(Object.keys(data).length){
   headers['Content-Type']='application/json'
   body=JSON.stringify(data,null,2)
 }
 if(body||(!request&&!emptyAllowed))headers['Content-Length']=String(new TextEncoder().encode(body).length)
 const lines=Object.entries(headers).map(([name,value])=>name+': '+value)
 return {first,headers,body,text:[first,...lines,'',body].join('\r\n')}
}
function parseExchange(row){
 const [request,response,reading]=row.split('|')
 const [,method,path,fields='']=request.match(/^([A-Z]+) (\S+)(?: (.+))?$/)
 const status=Number(response.slice(0,3))
 const req=exchangeMessage(method+' '+path+' HTTP/1.1',fields,true,false)
 const res=exchangeMessage('HTTP/1.1 '+status+' '+exchangeStatuses[status],response.slice(4),false,status===204||status===304)
 return {method,path,status,req,res,reading}
}
function exchangeGroups(source){
 const groups=[]
 for(const line of source.trim().split('\n')){
  if(/^\d+$/.test(line)){
   if(+line!==groups.length)throw Error('Unexpected exchange group '+line)
   groups.push([])
  }else if(line)groups.at(-1).push(parseExchange(line))
 }
 return groups
}
const exchanges=exchangeGroups(exchangeSource)
const signalExchanges=exchangeGroups(signalExchangeSource)
const exchangeIndex=guideEntries.map(e=>{
 const x=exchanges[e.id][e.i]
 return {label:e.label,url:e.link+'/http',path:x.path,title:x.method+' '+x.path+' · '+x.status+' · '+e.label,
 index:[x.method,x.path,x.status,exchangeStatuses[x.status],...Object.keys(x.req.headers),...Object.keys(x.res.headers),e.label,lessons[e.id].title].join(' ').toLowerCase()}
})
function exchangeMatches(query){
 const terms=query.toLowerCase().replace(/\bhttp(?:\/1\.1)?\b/g,' ').trim().split(/\s+/)
 if(terms[0].length<2&&terms.length<2)return []
 return exchangeIndex.filter(e=>terms.every(t=>e.index.includes(t))).sort((a,b)=>Number(b.path===query)-Number(a.path===query))
}
function exchangeBlock(x,side,comparison=null){
 const req=side==='req',msg=x[side]
 const start=req?`<b>${x.method}</b> ${esc(x.path)} <i>HTTP/1.1</i>`:`<i>HTTP/1.1</i> <b>${x.status} ${exchangeStatuses[x.status]}</b>`
 const mark=(line,changed)=>comparison&&changed?`<mark>${line}</mark>`:line
 const lines=Object.entries(msg.headers).map(([k,v])=>{
  const changed=k!=='Content-Length'&&comparison?.headers[k]!==v
  return mark(`<span class="wireHeader"><i>${esc(k)}:</i> ${esc(v)}</span>`,changed)
 }).join('\n')
 const normalize=s=>s.trim().replace(/,$/,'')
 const original=new Set(comparison?.body.split('\n').map(normalize))
 const body=msg.body?'\n\n'+msg.body.split('\n').map(line=>{
  const key=normalize(line)
  return mark(esc(line),key.length>1&&!original.has(key))
 }).join('\n'):''
 return `<div class="wireBlock ${req?'outbound':'inbound'}">
 <div class="wireLabel"><span aria-hidden="true">${req?'↗':'↙'}</span> ${req?'Request':'Response'}</div>
 <pre tabindex="0" aria-label="HTTP ${req?'request':'response'}"><code>${mark(start,comparison?.first!==msg.first)}
${lines}${body}</code></pre></div>`
}
function exchangeView(x,label,link='',mode='',comparison=null){
 return `<section class="httpExchange" tabindex="-1" aria-label="${esc(label)} HTTP exchange">
 ${link?`<div class="wireTitle">${esc(label)}</div>`:''}
 <div class="wireBar"><strong>${mode?esc(mode)+' · ':''}Request &amp; response</strong>
 <div class="wireActions">${link?`<a href="${link}" title="Link to this exchange" aria-label="Link to this exchange">${icon('link',15)}</a>`:''}
 <button type="button" data-wire-copy aria-label="Copy request and response" title="Copy request and response">${icon('copy',15)} Copy</button></div></div>
 <div class="wirePair">${exchangeBlock(x,'req')}${exchangeBlock(x,'res',comparison)}</div>
 <div class="wireNote"><strong>What to notice</strong><p>${esc(x.reading)}</p></div>
 <small>Fictional HTTP example · Authentication details omitted</small>
 </section>`
}
function signalExchange(id,alert){
 const full=exchangeView(signalExchanges[id][Number(alert)],topics[id].name,'',alert?'Alert':'Routine')
 return beginner?simpleSignal(id,alert,full):full
}
function focusExchange(){
 const id=guideTarget(current)
 if(id<0||location.hash.split('/')[3]!=='http')return false
 const row=$('#concept'+id)
 if(!row)return false
 row.open=true
 const raw=row.querySelector('.rawLesson')
 if(raw)raw.open=true
 const w=row.querySelector('.httpExchange')
 w.classList.add('wireTarget')
 w.focus({preventScroll:true})
 const target=row.querySelector('.simplePair')||w
 target.scrollIntoView({block:'start'})
 return true
}
async function copyExchange(button){
 const block=button.closest('.httpExchange')
 const summary=block.querySelector('.wireNote p').textContent
 const messages=[...block.querySelectorAll('pre')].map(node=>node.textContent)
 const text=['Fictional HTTP exchange · Authentication details omitted','Request',messages[0],'Response',messages[1],summary].join('\n\n')
 try{await navigator.clipboard.writeText(text);toast('Exchange copied')}
 catch{
   const range=document.createRange(),sel=getSelection()
   range.selectNodeContents(block)
   sel.removeAllRanges()
   sel.addRange(range)
   toast('Exchange selected. Use your copy shortcut.')
 }
}
