const icons={
phone:'M8 2h8a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Zm2 3h4m-3 14h2',
book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
pad:'M7.5 6h9c3 0 4.1 2 4.8 5l1 5c.8 4-2.5 5-4.7 2l-1.7-2H8l-1.8 2c-2.2 3-5.5 2-4.7-2l1-5C3.3 8 4.5 6 7.5 6ZM6 11h4m-2-2v4m7-1h.2m2.3-2h.2',
stack:'m2 8 10-5 10 5-10 5L2 8Zm0 4 10 5 10-5M2 16l10 5 10-5',
mark:'M5 20.8V5Q5 3 7 3H17Q19 3 19 5V21L12 16.6Z',
search:'M18 10.7A7.4 7.4 0 1 1 3.2 10.7 7.4 7.4 0 1 1 18 10.7ZM16 16l5.2 5.2',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M8 5h13M8 12h13M8 19h13M3 5h.6M3 12h.6M3 19h.6',
zap:'m14 2-11 12h8l-1 8 11-13h-8z',
file:'M13 2H6Q4 2 4 4V20Q4 22 6 22H18Q20 22 20 20V9ZM13 2V9H20M8 13h8M8 17h6',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
play:'M6 4.4Q6 2.8 7.5 3.7L20 11.1Q21.2 12 20 12.9L7.5 20.3Q6 21.2 6 19.6Z',
pause:'M8 5v14M16 5v14',close:'M6 6l12 12M6 18 18 6',
check:'m4 12 5 5L20 6',link:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2m2 7a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
copy:'M8 8h12v13H8zM4 16V4h12',
spark:'M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10ZM19 2v5m-2.5-2.5h5',menu:'M3 5h18M3 12h18M3 19h18',
reset:'M4 10a8.2 8.2 0 1 1 .4 5M4 4v6h6',
terminal:'m5 6 6 6-6 6m8 0h7',
note:'M4 4h16v16H4zM8 9h8M8 13h6',shield:'M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12l3 3 5-6',
award:'M18 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-10 5-1 8 5-3 5 3-1-8',
print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z'}
const icon=(key,w=20,filled=false)=>'<svg class="ico" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(key==='pause'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[key]+'"/></svg>'
const logo='<svg viewBox="0 0 36 32" fill="currentColor" aria-hidden="true" shape-rendering="crispEdges"><path fill-rule="evenodd" d="M6 1h3v3H6zm21 0h3v3h-3zM9 4h3v3H9zm15 0h3v3h-3zM6 10h6V7h12v3h6v3h3v3h3v10h-4v-6h-3v6h-4v-3H11v3H7v-6H4v6H0V16h3v-3h3zm3 4v5h5v-5zm13 0v5h5v-5zM7 27h7v3H7zm15 0h7v3h-7z"/></svg>'
const avatar='<svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="#1a1134" d="M4 17V5h2v1h2v2h8V6h2V5h2v12h-2v2h-2v1h2v4H6v-4h2v-1H6v-2z"/><path fill="#583793" d="M5 7h1v1h1v2H5zm12 2h1V8h1v3h-2zM7 17h2v2H7zm10-1h2v1h-2z"/><path fill="#d7b8ff" d="M7 12h2v3H7zm8 0h2v3h-2z"/><path fill="#eb95c9" d="M11 15h2v1h-2z"/><path fill="#7955c4" d="M8 20h8v1H8z"/></svg>'
function art(type,color){
 const palette=['#120e25','color-mix(in srgb, '+color+' 42%, #150f36)','color-mix(in srgb, '+color+' 75%, #1e1340)',color,'color-mix(in srgb, '+color+' 48%, white)','#fcf5ff']
 let s=''
 function p(c,d){s+='<path fill="'+palette[c]+'" d="'+d+'"/>'}
 function r(c,x,y,w,h){p(c,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z')}
 function rects(c,arr){arr.forEach(a=>r(c,...a))}
 function shine(x,y){r(4,x,y-1,1,3);r(4,x-1,y,3,1);r(5,x,y,1,1)}
 function disc(c,n=0){p(c,'M9 '+(3+n)+'h8v1h2v1h2v2h1v2h1v8h-1v2h-1v2h-2v1h-2v1H9v-1H7v-1H5v-2H4v-2H3V9h1V7h1V5h2V4h2z')}
 if(type==='globe'){
 disc(1);p(2,'M9 3h8v1h2v1h2v2h1v2h1v6h-1v2h-1v2h-3v2H8v-1H6v-2H4v-2H3V9h1V7h1V5h2V4h2z')
 p(3,'M9 3h7v1h3v1h2v2h1v5h-1v4h-2v2H8v-1H5v-2H3V9h1V7h1V5h2V4h2z')
 rects(1,[[3,12,20,1],[12,3,1,20],[5,7,16,1],[5,17,16,1],[7,9,1,7],[17,9,1,7],[8,6,1,3],[16,6,1,3],[9,5,1,1],[15,5,1,1],[10,4,1,1],[14,4,1,1],[8,16,1,3],[16,16,1,3],[9,19,1,2],[15,19,1,2],[10,21,1,1],[14,21,1,1]])
 rects(4,[[4,9,1,3],[5,7,2,1],[6,6,2,1],[7,5,2,1],[9,4,3,1],[13,4,1,3],[18,8,1,3],[5,13,1,3],[8,8,1,4],[9,13,1,3],[14,8,1,4]])
 rects(5,[[6,9,1,2],[10,5,1,1]]);shine(22,3);r(3,2,19,1,1)
 }else if(type==='lock'){
 p(1,'M6 12V6h1V4h2V2h7v1h2v2h2v7h-4V7h-1V6h-5v1H9v5z')
 p(3,'M6 11V6h1V4h2V3h1V2h6v1h2v2h1v6h-2V6h-1V5h-1V4h-5v1H9v1H8v5z')
 rects(5,[[7,5,1,3],[9,3,2,1],[11,2,4,1],[17,5,1,2]])
 p(1,'M4 11h1V10h16v1h1v11h-2v1H6v-1H4z');r(2,5,11,16,11);r(3,5,10,15,10);r(4,5,10,14,1);r(4,5,11,1,8);r(5,6,11,3,1)
 p(1,'M11 14h1v-1h3v1h1v3h-1v3h-3v-3h-1z')
 p(0,'M10 14h1v-1h3v1h1v2h-1v3h-3v-3h-1z');shine(22,6);r(3,2,15,1,1)
 }else if(type==='bug'){
 rects(3,[[7,3,2,2],[17,3,2,2],[9,5,2,2],[15,5,2,2],[3,7,2,4],[21,7,2,4],[5,10,4,2],[17,10,4,2],[2,14,21,2],[4,18,4,2],[3,20,2,2],[18,18,4,2],[21,20,2,2]])
 p(1,'M10 5h6v2h2v2h2v2h1v8h-2v2h-2v2H9v-2H7v-2H5v-8h1V9h2V7h2z')
 r(3,9,7,8,2);r(3,11,6,4,1);r(4,10,7,2,1)
 p(2,'M7 11h12v8h-2v2H9v-2H7z');p(3,'M7 10h12v7h-2v2H9v-2H7z');r(1,12,10,2,12)
 rects(4,[[7,11,1,5],[8,10,4,1],[14,10,4,1]]);r(5,8,11,2,1);rects(1,[[9,14,2,2],[15,14,2,2]])
 }else if(type==='key'){
 p(1,'M3 19h2v-2h2v-2h2v-2h2V7h2V5h2V3h6v2h2v2h1v7h-2v2h-2v1h-6v2h-3v3H8v2H3z')
 p(3,'M3 18h2v-2h2v-2h2v-2h2V6h2V4h2V2h6v2h2v8h-2v2h-2v1h-6v2h-3v3H7v2H3z');r(1,16,5,5,5);r(0,17,6,4,4);rects(5,[[15,3,5,1],[13,5,2,1],[12,6,1,5],[7,15,2,1],[5,17,2,1]]);shine(6,6)
 }else if(type==='monitor'||type==='window'||type==='map'){
 if(type==='monitor'){r(2,11,18,4,4);r(3,8,22,10,1)}
 r(1,2,5,22,15);r(3,2,4,21,15);r(4,3,4,18,1);r(0,4,6,17,11)
 if(type==='monitor'){p(3,'M6 8h2v1h1v1h2v3H9v1H8v1H6v-2h2v-1h1v-1H8v-1H6zM12 14h6v1h-6z')}
 else{r(3,4,6,17,2);rects(5,[[4,6,1,1],[6,6,1,1],[8,6,1,1]]);rects(3,[[6,10,10,1],[6,12,6,1],[6,14,8,1]])}
 shine(22,20)
 }else if(type==='server'){
 for(let y of [3,10,17]){r(1,3,y,20,6);r(3,3,y,19,5);r(4,4,y,17,1);r(0,5,y+2,2,2);r(5,8,y+2,2,2);r(1,14,y+2,6,1)}
 }else if(type==='braces'){
 for(let x of [4,16]){r(3,x,6,3,14);r(3,x===4?6:14,4,5,3);r(3,x===4?6:14,19,5,3);r(4,x===4?2:19,12,3,2)}r(4,11,12,2,2)
 }else if(type==='shield'){
 p(2,'M12 2h2v1h3v1h3v1h3v9h-1v3h-2v2h-2v2h-3v2h-4v-2H8v-2H6v-2H4v-3H3V5h3V4h3V3h3z')
 p(4,'M12 3h2v1h3v1h3v1h2v7h-1v3h-2v2h-2v2h-2v1h-4v-1H9v-2H7v-2H5v-3H4V6h2V5h3V4h3z')
 p(1,'M12 5h2v1h3v1h3v6h-1v3h-2v2h-2v1h-4v-1H9v-2H7v-3H6V7h3V6h3z');p(4,'M8 12h2v1h1v1h1v-2h2v-2h2V9h2v3h-2v2h-2v2h-4v-2H8z')
 }else if(type==='cube'){
 for(let i=0;i<5;i++){r(4,3+i*2,7-i,20-i*4,1);r(3,3+i*2,8+i,2,11);r(2,21-i*2,8+i,2,11);r(4,5+i*2,8+i,16-i*4,1)}shine(20,3)
 }else{
 r(1,5,3,16,21);r(3,5,2,15,20);r(4,6,3,13,18);r(2,14,2,6,6);r(0,16,2,4,4);for(let i=0;i<3;i++)r(1,8,10+i*3,9-i,1);shine(3,6)
 }
 return '<svg viewBox="0 0 26 26" class="pixel" shape-rendering="crispEdges" aria-hidden="true">'+s+'</svg>'
}
