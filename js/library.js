/* Croydon Library: shelves, covers, page turning, library cards. */
(function(){
'use strict';
var B=window.BOOKS,by={},$=function(s,r){return (r||document).querySelector(s);};
B.forEach(function(b){by[b.id]=b;b.cast=b.cast||{};b.ask=b.ask||[];
 /* *several words* becomes *several* *words*, so italics survive a page break */
 if(b.genre==='novel')b.chapters.forEach(function(c){c.text=c.text.replace(/\*([^*]+)\*/g,function(m,x){return x.split(' ').map(function(w){return '*'+w+'*';}).join(' ');});});});
var GEN={funny:{name:'Funny',long:'Funny and wacky',bg:'#C9302C'},magic:{name:'Magic',long:'Magic and fantasy',bg:'#241757'},life:{name:'Real Life',long:'School, friends and adventures',bg:'#1F6E9E'},spooky:{name:'Spooky',long:'Spooky stories',bg:'#14262E'},chapter:{name:'Chapter Books',long:'Chapter books with pictures'},novel:{name:'Novels',long:'Novels: all words, and you imagine the pictures',bg:'#2E3A46'},
 animals:{name:'Animals',long:'Animals',bg:'#2F6B45'},space:{name:'Space and Earth',long:'Space, oceans, volcanoes and weather',bg:'#1B2450'},people:{name:'Amazing People',long:'Amazing people and their true stories',bg:'#8A4B22'},history:{name:'American History',long:'American history',bg:'#24466B'}};
var FLOORS={home:['funny','magic','spooky','chapter','novel','life'],true:['animals','space','people','history']},floor='home',SCARE=['','A little giggly-spooky','Quite spooky','Really spooky'];
var ORDER={funny:['principal-potato','super-sock','burpzilla','inspector-quackers','talking-toilet','grandma-turbo','super-sock-2','robot-homework','space-chickens','quackers-pickle','knight-who-tooted','broccoli-bandits','great-pants-escape','backward-machine','mayor-nibbles','ninja-nap','brave-banana']};
function fact(b){return !!b.quiz;}
function plain(t){return t.replace(/\*/g,'');}
function factText(p){return p[1]+(/[.!?]$/.test(p[1])?'':'.')+' '+p[2]+(p[3]?' Did you know? '+p[3]:'');}
function list(g){var l=B.filter(function(b){return g==='chapter'?b.chapters&&b.genre!=='novel':b.genre===g;}),o=ORDER[g];
 return l.map(function(b,i){return [b,(b.isNew&&g!=='chapter'?0:1000)+(o&&o.indexOf(b.id)>=0?o.indexOf(b.id):i)];}).sort(function(a,b){return a[1]-b[1];}).map(function(x){return x[0];});}
function storyText(b){return b.pages?b.pages.map(function(p){return fact(b)?factText(p):p[1];}).join(' '):b.chapters.map(function(c){return c.text.replace(/\[\[[\s\S]*?\]\]/g,' ');}).join(' ');}
function minutes(b){return Math.max(3,Math.round(storyText(b).split(/\s+/).length/(b.chapters?130:110)));}
function ghosts(n){var o='';for(var i=1;i<=3;i++)o+='<svg viewBox="0 0 24 26" style="opacity:'+(i<=n?1:.28)+'" aria-hidden="true"><path d="M3 25V12a9 9 0 0 1 18 0v13l-4.500-3.500L12 25l-4.500-3.500z" fill="#fff"/><circle cx="9" cy="11.500" r="1.800" fill="#14262E"/><circle cx="15" cy="11.500" r="1.800" fill="#14262E"/></svg>';return '<span class="ghosts">'+o+'</span>';}
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Pages are measured with the reading fonts, so those load first. */
var FONTS=false,fontsReady=document.fonts&&document.fonts.load?Promise.all(['400 20px Andika','700 20px Andika','800 20px Grandstander','700 20px Grandstander','20px "Luckiest Guy"','20px "Berkshire Swash"','20px Creepster','20px "Passion One"','20px "Young Serif"'].map(function(f){return document.fonts.load(f);})).catch(function(){}).then(function(){FONTS=true;}):Promise.resolve();
/* ---- saved on this device only ---- */
var KEY='croydon.library.v1',S;
try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!S||!S.readers)S={readers:[],cur:0,size:1};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function me(){return S.readers[S.cur]||S.readers[0]||{name:'',face:0,kept:[],pos:{},done:{}};}
function kept(id){return me().kept.indexOf(id)>=0;}
function toggleKeep(id){var m=me(),i=m.kept.indexOf(id);if(i>=0)m.kept.splice(i,1);else m.kept.unshift(id);save();toast(i>=0?'Put back on the shelf':'Saved in My Books');return i<0;}

var FACES=[['super-sock','sock'],['wren-1','wren'],['bubble-dragon','em'],['inspector-quackers','q'],['ninja-nap','moe'],['lantern-fox','jun'],['spelling-bee','hugo'],['robot-homework','glitch'],['lost-library-book','kiki'],['clockwork-owl','tick'],['principal-potato','spud'],['loose-tooth','omar'],['werewolf-play','wolf'],['funny-bone','rat'],['sleepover-vampire','nico'],['ch-moose','moose']];
function faceSvg(i){var f=FACES[i]||FACES[0];return Art.portrait(by[f[0]].cast[f[1]],'happy');}
var INKY={th:'octo',col:'#F27EA9',glasses:1};

var I={x:'<path d="M5 5l14 14M19 5L5 19"/>',back:'<path d="M15 4l-8 8 8 8"/>',flip:'<path d="M4 9a8 8 0 0 1 14-2M20 15a8 8 0 0 1-14 2M18 2v5h-5M6 22v-5h5"/>',ribbon:'<path d="M6 3h12v18l-6-5-6 5z"/>',say:'<path d="M4 9v6h4l6 5V4L8 9zM17 9a4 4 0 0 1 0 6M19.5 6a8 8 0 0 1 0 12"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',shelf:'<path d="M4 4v16M9 4v16M14 5l5 15M3 21h18"/>',book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'};
function ic(n,fill){return '<svg class="ic" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';}
var RIB='<svg class="ribbon" viewBox="0 0 20 44" aria-hidden="true"><path d="M1 0h18v42l-9-8-9 8z" fill="#E5484D" stroke="#221B2E" stroke-width="2"/></svg>';
var SEAL='<svg class="seal" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2l7 6 9-2 3 9 9 3-2 9 6 7-6 7 2 9-9 3-3 9-9-2-7 6-7-6-9 2-3-9-9-3 2-9-6-7 6-7-2-9 9-3 3-9 9 2z" transform="translate(1 -3) scale(.96)" fill="#FFC93C" stroke="#221B2E" stroke-width="3"/><path d="M18 30l8 9 16-18" fill="none" stroke="#221B2E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}

/* ---- shelves ---- */
var view='home';
function bookBtn(b,extra){var m=me(),p=m.pos[b.id],pc=p?(p.of?p.w/p.of:p/((b.pages?b.pages.length:20)+5)):0;
 return '<button class="bk" data-book="'+b.id+'" aria-label="'+esc(b.title)+'"><img src="covers/'+b.id+'.jpg" alt="" loading="lazy" decoding="async" draggable="false">'+(kept(b.id)?RIB:'')+(b.isNew&&!p&&!m.done[b.id]?'<span class="new">New</span>':'')+(m.done[b.id]?SEAL:(extra&&p?'<span class="prog"><i style="width:'+Math.round(pc*100)+'%"></i></span>':''))+'</button>';}
function grid(l,x){var n=innerWidth<=700?3:innerHeight>innerWidth?4:5,pad=(n-l.length%n)%n;return '<div class="grid">'+l.map(function(b){return '<div class="cell">'+bookBtn(b,x)+'</div>';}).join('')+new Array(pad+1).join('<div class="cell"></div>')+'</div>';}
function desk(){var m=me();return '<header class="desk"><div class="inky">'+Art.portrait(INKY,'joy')+'</div><h1>Croydon Library</h1><button class="pick" data-act="pick">Pick one for me</button><div class="sp"></div><div class="tabs" role="tablist"><button role="tab" data-view="home" aria-selected="'+(view!=='mine'&&floor==='home')+'">Stories</button><button role="tab" data-view="true" aria-selected="'+(view!=='mine'&&floor==='true')+'">True Books</button><button role="tab" data-view="mine" aria-selected="'+(view==='mine')+'">My Books</button></div><button class="who" data-act="cards" aria-label="Library cards. Reading now: '+esc(m.name||'Reader')+'"><i class="face">'+faceSvg(m.face)+'</i><span>'+esc(m.name||'Reader')+'</span></button></header>';}
var MASCOT={funny:['super-sock','sock','brave'],magic:['bubble-dragon','em','joy'],life:['first-day','rosie','joy'],spooky:['funny-bone','rat','laugh']};
var BADGE={animals:['lion',-180,-215,370,240,'#8ED08A'],space:['pl',-95,-62,190,124,'#1B2450','saturn'],people:['stovepipe',-95,-92,190,160,'#F4C98B'],history:['liberty',-85,-345,190,240,'#9CC3E6'],novel:['quill',-92,-105,190,190,'#E9DFC6']};
function badge(g){var a=BADGE[g];return '<svg viewBox="'+a.slice(1,5).join(' ')+'">'+(Art.setInk('#24303C',g==='animals'||g==='history'?3.4:2.6),Art.kit.PR[a[0]](a[6]))+'</svg>';}
function mascot(g){return BADGE[g]?badge(g): g==='chapter'?Art.portrait({th:'book',col:'#E5484D',glasses:1},'proud'):Art.portrait(by[MASCOT[g][0]].cast[MASCOT[g][1]],MASCOT[g][2]);}
function home(){return '<div class="home">'+FLOORS[floor].map(function(g){var l=list(g);
 return '<section class="bay '+g+'"><button class="sign" data-view="'+g+'" aria-label="See all '+GEN[g].name+' books"><span class="who2">'+mascot(g)+'</span><b>'+GEN[g].name+'</b><small>See all '+l.length+'</small></button><div class="row" data-row="'+g+'">'+l.map(function(b){return bookBtn(b,1);}).join('')+'</div><div class="plank"></div></section>';}).join('')+'</div>';}
function hall(g){return '<div class="hall '+g+'"><button class="backbtn" data-view="'+floor+'">'+ic('back')+(floor==='true'?'True Books':'Stories')+'</button><h2>'+GEN[g].long+'</h2>'+grid(list(g),1)+'</div>';}
function mine(){var m=me(),go=Object.keys(m.pos).filter(function(id){return by[id]&&!m.done[id];}).map(function(id){return by[id];}),ke=m.kept.map(function(id){return by[id];}).filter(Boolean),fin=Object.keys(m.done).filter(function(id){return by[id];}),dn=fin.filter(function(id){return !kept(id);}).map(function(id){return by[id];});
 var h='<div class="hall mine"><h2>'+(m.name?esc(m.name)+'\u2019s books':'My Books')+'</h2>'+(fin.length?'<p class="tally">Finished '+fin.length+' of '+B.length+'</p>':'');
 if(!go.length&&!ke.length&&!fin.length)h+='<div class="empty">'+Art.portrait(INKY,'think')+'<div>Your shelf is empty. Open any book and tap <b>Keep this book</b>, and it will wait for you here.</div></div>';
 if(go.length)h+='<h3>Keep reading</h3>'+grid(go,1);
 if(ke.length)h+='<h3>Books I kept</h3>'+grid(ke,0);
 if(dn.length)h+='<h3>Books I finished</h3>'+grid(dn,0);
 return h+'</div>';}
var scr={};
function render(){var r=$('.room'),rows=document.querySelectorAll('.row');if(r)scr[r.dataset.v]=r.scrollTop;rows.forEach(function(x){scr['r'+x.dataset.row]=x.scrollLeft;});
 $('#app').innerHTML=desk()+'<main class="room" data-v="'+view+'">'+(FLOORS[view]?home():view==='mine'?mine():hall(view))+'</main>';
 $('.room').scrollTop=scr[view]||0;document.querySelectorAll('.row').forEach(function(x){x.scrollLeft=scr['r'+x.dataset.row]||0;});}
$('#app').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
 if(t.dataset.book)return detail(t.dataset.book);
 if(t.dataset.view){view=t.dataset.view;if(FLOORS[view])floor=view;scr[view]=FLOORS[view]?scr[view]:0;return render();}
 if(t.dataset.act==='cards')return cards();
 if(t.dataset.act==='pick'){var on=B.filter(function(b){return fact(b)===(floor==='true');}),l=on.filter(function(b){return !me().done[b.id]&&!(b.scare>2);});if(!l.length)l=on;detail(l[Math.floor(Math.random()*l.length)].id);}});
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('up');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('up');},1700);}

/* ---- pages ---- */
function star1(b){var k=Object.keys(b.cast)[0];return b.cast[k];}
function barcode(id){var o='',x=4,s=0,i;for(i=0;i<id.length;i++)s+=id.charCodeAt(i)*(i+3);for(i=0;i<26;i++){s=(s*73+41)%997;var w=1+s%3;o+='<rect x="'+x+'" y="4" width="'+w+'" height="30"/>';x+=w+1+(s%2);}return '<svg viewBox="0 0 96 38" aria-hidden="true"><rect width="96" height="38" rx="3" fill="#fff"/>'+o+'</svg>';}
function light(c){return parseInt(c.substr(1,2),16)*.3+parseInt(c.substr(3,2),16)*.59+parseInt(c.substr(5,2),16)*.11>150;}
function mini(b){if(star1(b))return Art.portrait(star1(b),'wink');return '<svg viewBox="'+((b.crop||100)+30)+' 30 540 540" preserveAspectRatio="xMidYMid slice" class="rnd">'+Art.scene(b.cover,{},b.genre)+'</svg>';}
function backHtml(b){var c=Art.col(b.color);
 return '<div class="bc" style="background:'+c+';color:'+(light(c)?'#221B2E':'#fff')+'"><div class="bl">'+esc(b.blurb)+'</div><div class="mini">'+mini(b)+'</div><div class="ft"><div>'+(b.series?'A '+esc(b.series)+' book<br>':'')+'Croydon Library<br>'+(b.scare?'Scare level '+b.scare+' of 3<br>':'')+'About '+minutes(b)+' minutes</div>'+barcode(b.id)+'</div></div>';}
function spans(t,k){return t.split(' ').map(function(w){return '<span data-w="'+(k++)+'">'+esc(w).replace(/\*(.+)\*/,'<em>$1</em>')+'</span>';}).join(' ');}
function blocks(d,live,b){var k=0;return d.blocks.map(function(x){
  if(x.art)return '<div class="art">'+(live?Art.svg(Art.scene(x.art,b.cast,b.genre)):'')+'</div>';
  if(x.v)return '<div class="vig" style="height:'+x.s+'px">'+(live?Art.portrait(b.cast[x.v],x.e):'')+'</div>';
  if(x.h)return '<div class="chh"><span>Chapter '+x.n+'</span><h4>'+esc(x.h)+'</h4></div>';
  var o='<p'+(x.cont?' class="cont"':'')+'>'+spans(x.p,k)+'</p>';k+=x.p.split(' ').length;return o;}).join('');}
/* Chapter books are poured into pages to suit the screen and the chosen word size. */
function pour(b){var M=$('#measure'),f=Math.max(13,Math.min(R.w*.043,30)*S.size),out=[],w=0;R.font=f;M.className='g-'+b.genre;
 M.innerHTML='<div class="page txt prose" style="position:relative;width:'+R.w+'px;height:'+R.h+'px;--u:'+R.w/100+'px;--f:'+f+'px"><div class="flow"></div></div>';
 var fl=$('.flow',M),cur;function over(){return fl.scrollHeight>fl.clientHeight+1;}
 function fresh(ch){cur={t:'prose',ch:ch,blocks:[],w0:w};out.push(cur);}
 function put(x){cur.blocks.push(x);fl.innerHTML=blocks(cur,false,b);if(!over())return true;cur.blocks.pop();return false;}
 b.chapters.forEach(function(c,ci){fresh(ci);if(c.art)put({art:c.art});put({h:c.t,n:ci+1});
  c.text.split(/\n\s*\n/).forEach(function(q){q=q.trim();var a=q.match(/^\[\[([\s\S]*)\]\]$/);
   if(a){if(!put({art:a[1]})){fresh(ci);put({art:a[1]});}return;}
   var ws=q.split(/\s+/),cont=false;
   while(ws.length){if(put({p:ws.join(' '),cont:cont})){w+=ws.length;break;}
    var lo=0,hi=ws.length-1;while(lo<hi){var mid=(lo+hi+1)>>1;if(put({p:ws.slice(0,mid).join(' '),cont:cont})){cur.blocks.pop();lo=mid;}else hi=mid-1;}
    if(lo>=6||(!cur.blocks.length&&lo>0)){if(ws.length-lo<3)lo=Math.max(1,ws.length-3);cur.blocks.push({p:ws.slice(0,lo).join(' '),cont:cont});w+=lo;ws=ws.slice(lo);cont=true;}
    else if(!cur.blocks.length){cur.blocks.push({p:ws.join(' '),cont:cont});w+=ws.length;break;}
    fresh(ci);}});
  /* never leave a page with just one lonely line: bring the paragraph before it along */
  var pv=out[out.length-2],words=function(bl){return bl.reduce(function(n,x){return n+(x.p?x.p.split(' ').length:0);},0);};
  if(pv&&pv.ch===ci&&!cur.blocks.some(function(x){return x.art;})&&words(cur.blocks)<26&&pv.blocks.length>3&&pv.blocks[pv.blocks.length-1].p){
   var was=cur.blocks.slice(),mv=pv.blocks[pv.blocks.length-1],nw=was.slice();if(nw[0]&&nw[0].cont)nw[0]={p:mv.p+' '+nw[0].p,cont:mv.cont};else nw.unshift(mv);
   cur.blocks=nw;fl.innerHTML=blocks(cur,false,b);if(over())cur.blocks=was;else{pv.blocks.pop();cur.w0-=mv.p.split(' ').length;}}
  /* a small drawing fills the space when a chapter ends near the top of a page */
  fl.innerHTML=blocks(cur,false,b);var last=fl.lastElementChild,free=fl.clientHeight-(last.offsetTop+last.offsetHeight),ks=Object.keys(b.cast);if(ks.length&&free>R.w*.34)cur.blocks.push({v:ks[ci%ks.length],e:['happy','wow','think','smile'][ci%4],s:Math.floor(Math.min(free-R.w*.07,R.w*.62))});});
 M.innerHTML='';R.words=w;return out;}
function planFor(b){var p=[{t:'cover'},{t:'plate'},{t:'title'}];
 if(b.chapters){var pr=pour(b);p.push({t:'toc'});p=p.concat(pr);if(pr.length%2===0)p.push({t:star1(b)?'cast':'draw'});}
 else b.pages.forEach(function(x,i){p.push({t:'pic',p:x,i:i});});
 return p.concat([{t:fact(b)?'quiz':'talk'},{t:'fin'},{t:'back'}]);}
function factHtml(p){var k=p[1].split(' ').length,n=p[2].split(' ').length;return '<div class="fx"><h5>'+spans(p[1],0)+'</h5><p>'+spans(p[2],k)+'</p>'+(p[3]?'<div class="dyk"><b>Did you know?</b> '+spans(p[3],k+n+3)+'</div>':'')+'</div>';}
/* answers sit in a steady but mixed-up order, so the right one is never always first */
function mix3(b,q){var s=q*5+b.id.length+b.id.charCodeAt(3)+b.id.charCodeAt(b.id.length-1);return [[0,1,2],[2,0,1],[1,2,0],[0,2,1],[2,1,0],[1,0,2]][s%6];}
function quizHtml(b){var got=R.qz||{};return '<div class="wd"><b>'+esc(b.word[0])+'</b> '+esc(b.word[1])+'</div><h5>What do you remember?</h5>'+b.quiz.map(function(q,i){var g=got[i]||{};return '<div class="q"><p>'+esc(q[0])+'</p><div>'+mix3(b,i).map(function(a){return '<button data-q="'+i+'" data-v="'+a+'" class="'+(g[a]?(a===q[2]?'yes':'no'):'')+'">'+esc(q[1][a])+'</button>';}).join('')+'</div></div>';}).join('')+'<div class="qs" role="status">'+qSay(b)+'</div>';}
function qSay(b){var got=R.qz||{},r=0,m=0;b.quiz.forEach(function(q,i){var g=got[i]||{};if(g[q[2]])r++;[0,1,2].forEach(function(a){if(g[a]&&a!==q[2])m++;});});return r===b.quiz.length?(m?'You got there. All three are right!':'Three out of three. You\u2019re an expert!'):m||r?(r+' right so far'):'Tap an answer.';}
function answer(t){var b=R.b,i=+t.dataset.q,a=+t.dataset.v,q=b.quiz[i];R.qz=R.qz||{};var g=R.qz[i]=R.qz[i]||{};if(g[q[2]])return;g[a]=1;t.className=a===q[2]?'yes now':'no now';$('.qs',t.closest('.page')).textContent=qSay(b);}
function pageInner(b,i){var d=R.plan[i],c=Art.col(b.color);
 if(d.t==='cover')return ['cov',Art.cover(b)];
 if(d.t==='plate')return ['plate" style="background:'+Art.lt(c,.25),'<div class="lab">'+Art.portrait(INKY,'calm')+'This book lives at<b>Croydon Library</b>'+(me().name?'Borrowed by '+esc(me().name):'Please turn the pages gently')+'</div>'];
 if(d.t==='title'&&b.genre==='novel')return ['ttl txt','<h4>'+esc(b.title)+'</h4><p>Written by<br>Claude for Croydon Library</p>'];
 if(d.t==='title')return ['ttl txt','<h4>'+esc(b.title)+'</h4><div class="pic"><svg viewBox="'+((b.crop||100)+30)+' 20 540 540" preserveAspectRatio="xMidYMid slice">'+Art.scene(b.cover,b.cast,b.genre)+'</svg></div><p>Written and illustrated by<br>Claude for Croydon Library</p>'];
 if(d.t==='toc')return ['toc txt','<h4>Chapters</h4>'+b.chapters.map(function(x,n){return '<button data-ch="'+n+'"><b>'+(n+1)+'</b><span>'+esc(x.t)+'</span></button>';}).join('')];
 if(d.t==='cast')return ['castpg txt','<h4>In this story</h4><div>'+Object.keys(b.cast).slice(0,6).map(function(k){return Art.portrait(b.cast[k],'happy');}).join('')+'</div>'];
 if(d.t==='draw')return ['talk txt','<div><h5>You made the pictures</h5><p>There are no drawings in this book, because you made them all in your head.</p><p>Get some paper. Draw the part that you saw most clearly. Nobody else in the world saw it just the way you did.</p></div>'];
 if(d.t==='quiz')return ['quiz txt',quizHtml(b)];
 if(d.t==='prose')return ['txt prose','<div class="flow">'+blocks(d,true,b)+'</div><div class="num">'+(i-3)+'</div>'];
 if(d.t==='pic'&&fact(b))return ['txt','<div class="art">'+Art.svg(Art.scene(d.p[0],{},b.genre),0,'role="img" aria-label="Picture for '+esc(d.p[1])+'"')+'</div><div class="words">'+factHtml(d.p)+'</div><div class="num">'+(d.i+1)+'</div>'];
 if(d.t==='pic'){var p=d.p;return ['txt','<div class="art">'+Art.svg(Art.scene(p[0],b.cast,b.genre),0,'role="img" aria-label="Picture for page '+(d.i+1)+'"')+'</div><div class="words"><p>'+spans(p[1],0)+'</p></div><div class="num">'+(d.i+1)+'</div>'];}
 if(d.t==='talk')return ['talk txt','<div class="wd"><b>'+esc(b.word[0])+'</b><br>'+esc(b.word[1])+'</div><div><h5>Let\u2019s talk about it</h5>'+b.ask.map(function(q){return '<p>'+esc(q)+'</p>';}).join('')+'</div>'];
 if(d.t==='fin')return ['fin txt','<h4>The End</h4><div class="slip" data-slip>Croydon Library<i></i><i></i><i></i><i></i><div class="ink">FINISHED<br><span></span></div></div>'];
 return ['',backHtml(b)];}

/* ---- front and back of one book ---- */
var D=$('#detail');
function detail(id){var b=by[id],m=me(),W=innerWidth,H=innerHeight,port=H>W,h=port?Math.min(H*.56,W*.78/.75):Math.min(H*.84,W*.46/.75),w=h*.75,rot=0;
 var sib=b.series?B.filter(function(x){return x.series===b.series&&x.id!==id;}):[];
 D.style.background=GEN[b.genre].bg;D.hidden=false;
 var p=m.pos[id],cont=p&&!m.done[id];
 D.innerHTML='<button class="x" data-a="x" aria-label="Back to the shelves">'+ic('x')+'</button><div class="turn" style="width:'+w+'px;height:'+h+'px" role="img" aria-label="Cover of '+esc(b.title)+'"><div class="solid"><div><img src="covers/'+id+'.jpg" alt="" draggable="false"></div><div class="bk2 page" style="--u:'+w/100+'px;position:absolute">'+backHtml(b)+'</div></div></div><div class="acts"><p class="facts">'+(fact(b)?'True book with a quiz':b.genre==='novel'?'Novel, '+b.chapters.length+' chapters, no pictures':b.chapters?'Chapter book, '+b.chapters.length+' chapters':b.pages.length>14?'Extra-long picture book':'Picture book')+', about '+minutes(b)+' minutes'+(b.scare?'<br>'+ghosts(b.scare)+SCARE[b.scare]:'')+'</p><button class="big go" data-a="read">'+ic('book')+(cont?'Keep reading':m.done[id]?'Read it again':'Read it')+'</button><button class="big'+(kept(id)?' on':'')+'" data-a="keep"></button><button class="big" data-a="flip">'+ic('flip')+'<span>See the back</span></button>'+(sib.length?'<p>More '+esc(b.series)+' books</p><div class="sibs">'+sib.map(function(s){return '<button data-sib="'+s.id+'" aria-label="'+esc(s.title)+'"><img src="covers/'+s.id+'.jpg" alt=""></button>';}).join('')+'</div>':'')+'</div>';
 var so=$('.solid',D),kb=$('[data-a=keep]',D);
 function lab(){kb.className='big'+(kept(id)?' on':'');kb.innerHTML=ic('ribbon',kept(id))+(kept(id)?'In My Books':'Keep this book');}lab();
 function set(r){so.style.transform='rotateY('+r+'deg)';}
 function spin(to){var from=rot,t0=performance.now();if(calm){rot=to;set(to);}else requestAnimationFrame(function f(t){var k=Math.min(1,(t-t0)/480);k=k<.5?2*k*k:1-Math.pow(2-2*k,2)/2;rot=from+(to-from)*k;set(rot);if(k<1)requestAnimationFrame(f);});$('[data-a=flip] span',D).textContent=Math.round(Math.abs(to)/180)%2?'See the front':'See the back';}
 var sx=null,base=0,mv=0,tn=$('.turn',D);
 tn.onpointerdown=function(e){sx=e.clientX;base=Math.round(rot/180)*180;mv=0;try{tn.setPointerCapture(e.pointerId);}catch(_){}};
 tn.onpointermove=function(e){if(sx==null)return;mv=e.clientX-sx;rot=base+mv/w*180;set(rot);};
 tn.onpointerup=tn.onpointercancel=function(){if(sx==null)return;sx=null;if(Math.abs(mv)<8)return spin(base-180);spin(Math.abs(mv)>w*.18?base+(mv>0?180:-180):base);};
 D.onclick=function(e){var t=e.target.closest('button');if(!t)return;var a=t.dataset.a;
  if(t.dataset.sib)return detail(t.dataset.sib);
  if(a==='x'){D.hidden=true;D.innerHTML='';render();}
  if(a==='read')read(id,cont?p:0);
  if(a==='keep'){toggleKeep(id);lab();}
  if(a==='flip')spin(Math.round(rot/180)*180-180);};
 D.dataset.id=id;}

/* ---- reading, with pages that turn under your finger ---- */
var Rd=$('#reader'),R=null;
function read(id,at){var b=by[id];Rd.hidden=false;Rd.className='g-'+b.genre;Rd.style.background=GEN[b.genre].bg;
 Rd.innerHTML='<div class="bar"><button data-a="x" aria-label="Close book">'+ic('x')+'</button><button data-a="say">'+ic('say')+'<span>Read to me</span></button><div class="track"><i></i></div><button data-a="size" aria-label="Change word size"><span style="display:inline;font-size:22px">Aa</span></button><button data-a="keep" aria-label="Keep this book">'+ic('ribbon',kept(id))+'</button></div><div class="stage"><div class="book"></div></div>';
 R={b:b,pos:0,el:{},busy:false,page:typeof at==='number'?at:0,word:at&&at.w!=null?at.w:null};
 layout();var q0=R;if(!FONTS)fontsReady.then(function(){if(R===q0&&!R.busy&&!F)layout();});
 var st=$('.stage',Rd);st.onpointerdown=down;st.onpointermove=move;st.onpointerup=st.onpointercancel=up;
 Rd.onclick=function(e){var t=e.target.closest('button');if(!t)return;var a=t.dataset.a;
  if(t.dataset.q&&e.detail===0)return answer(t);
  if(a==='x')return closeBook();
  if(a==='keep'){toggleKeep(id);t.innerHTML=ic('ribbon',kept(id));}
  if(a==='size'){S.size=S.size>=1.3?.85:S.size>=1?1.3:1;save();R.el={};R.font=0;layout();toast(S.size>1?'Big words':S.size<1?'Small words':'Medium words');}
  if(a==='say')talking?hush():startTalk();};
 mark();}
function closeBook(){hush();var id=R.b.id;R=null;Rd.hidden=true;Rd.innerHTML='';render();detail(id);}
function layout(){if(!R)return;var st=$('.stage',Rd),W=st.clientWidth-20,H=st.clientHeight-16,dbl=W>H*1.12;
 var h=dbl?Math.min(H,W/2/.75):Math.min(H,W/.72),w=dbl?h*.75:Math.min(W,h*.78);
 R.dbl=dbl;R.w=Math.floor(w);R.h=Math.floor(h);R.el={};R.font=0;R.plan=planFor(R.b);var tail=R.n?R.n-R.page:0;R.n=R.plan.length;
 if(R.b.chapters){if(R.word!=null){R.plan.forEach(function(d,i){if(d.t==='prose'&&d.w0<=R.word)R.page=i;});}else if(tail&&tail<6&&R.page>4)R.page=R.n-tail;}
 R.pos=dbl?Math.floor((R.page+1)/2):R.page;
 var bk=$('.book',Rd);bk.style.width=(dbl?2*R.w:R.w)+'px';bk.style.height=R.h+'px';bk.style.left=Math.round((st.clientWidth-(dbl?2*R.w:R.w))/2)+'px';bk.style.top=Math.round((st.clientHeight-R.h)/2)+'px';
 settle();}
function maxPos(){return R.dbl?R.n/2:R.n-1;}
function Lp(p){return R.dbl?2*p-1:null;}function Rp(p){return R.dbl?2*p:p;}
function fit(){if(R.font)return R.font;var M=$('#measure'),f=Math.min(R.w*.048,31)*S.size,b=R.b;M.className='g-'+b.genre;
 M.innerHTML='<div class="page txt" style="position:relative;width:'+R.w+'px;height:'+R.h+'px;--u:'+R.w/100+'px"><div class="words"><p></p></div></div>';
 var w=$('.words',M),p=$('p',M),cs=getComputedStyle(w),room=w.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 if(fact(b)){var box=$('.words',M);b.pages.forEach(function(x){box.innerHTML=factHtml(x);var q=box.firstChild;q.style.fontSize=f+'px';while(q.offsetHeight>room&&f>11){f-=.5;q.style.fontSize=f+'px';}});M.innerHTML='';return R.font=f;}
 var long=b.pages.map(function(x){return x[1];}).sort(function(a,c){return c.length-a.length;}).slice(0,3);
 long.forEach(function(t){p.textContent=t;p.style.fontSize=f+'px';while(p.offsetHeight>room&&f>11){f-=.5;p.style.fontSize=f+'px';}});
 M.innerHTML='';return R.font=f;}
function pgv(){return R.b.chapters?R.font:0;}
function pg(i,side){if(i==null||i<0||i>=R.n)return null;var e=R.el[i];
 if(!e){var q=pageInner(R.b,i);e=document.createElement('div');e.innerHTML='<div class="page '+q[0]+'">'+q[1]+'</div>';e=e.firstChild;e.style.setProperty('--u',R.w/100+'px');var p=$('.fx',e)||$('.words p',e);if(p)p.style.fontSize=fit()+'px';if(pgv())e.style.setProperty('--f',R.font+'px');
  var sl=$('[data-slip]',e);if(sl){var d=me().done[R.b.id];if(d){sl.classList.add('done');$('span',sl).textContent=d;}}
  R.el[i]=e;}
 e.classList.remove('l','r','s');e.classList.add(!R.dbl?'s':side);return e;}
function slot(x,e){var s=document.createElement('div');s.className='slot';s.style.left=x+'px';s.style.width=R.w+'px';if(e)s.appendChild(e);return s;}
function shift(p){if(!R.dbl)return 0;return p<=0?-R.w/2:p>=maxPos()?R.w/2:0;}
function slide(x){$('.book',Rd).style.transform='translateX('+x+'px)';}
function settle(){var bk=$('.book',Rd);bk.innerHTML='';bk.classList.remove('drag');
 if(R.dbl){bk.appendChild(slot(0,pg(Lp(R.pos),'l')));bk.appendChild(slot(R.w,pg(Rp(R.pos),'r')));}else bk.appendChild(slot(0,pg(R.pos,'s')));
 slide(shift(R.pos));$('.track i',Rd).style.width=(R.pos/maxPos()*100)+'%';
 Object.keys(R.el).forEach(function(k){if(Math.abs(k-(R.dbl?2*R.pos:R.pos))>5)delete R.el[k];});
 var q=R;setTimeout(function(){if(R!==q||R.busy)return;(R.dbl?[2*R.pos+1,2*R.pos+2]:[R.pos+1]).forEach(function(i){if(i<R.n)pg(i,i%2?'l':'r');});},60);}
function mark(){var m=me(),id=R.b.id,last=R.dbl?Math.min(R.n-1,2*R.pos):R.pos;R.page=R.dbl?Math.max(0,2*R.pos-1):R.pos;
 if(!S.readers.length)return;
 if(last>=R.n-2){R.word=null;var first=!m.done[id];if(first)m.done[id]=new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toUpperCase().replace(',','');delete m.pos[id];
  var e=R.el[R.n-2],sl=e&&$('[data-slip]',e);if(sl&&!sl.classList.contains('done')){$('span',sl).textContent=m.done[id];sl.classList.add('done','now');}}
 else if(R.b.chapters){var d=R.plan[R.page]&&R.plan[R.page].t==='prose'?R.plan[R.page]:R.plan[last];R.word=d&&d.t==='prose'?d.w0:null;if(R.word!=null&&R.word>0)m.pos[id]={w:R.word,of:R.words};}
 else if(R.page>1)m.pos[id]=R.page;
 save();}
var F=null,dn=null;
function leaf(dir,to){var t=to==null?R.pos+dir:to;if(t<0||t>maxPos())return null;var bk=$('.book',Rd),w=R.w,lf=document.createElement('div');lf.className='leaf';lf.style.width=w+'px';lf.style.left=(R.dbl?w:0)+'px';lf.style.transformOrigin='0 50%';lf.style.webkitTransformOrigin='0 50%';
 var a=dir>0?R.pos:t,c=dir>0?t:R.pos,fr=document.createElement('div'),ba=document.createElement('div'),sh=document.createElement('div'),sh2=sh.cloneNode();fr.className='f';ba.className='b';sh.className=sh2.className='shade';
 bk.innerHTML='';
 if(R.dbl){bk.appendChild(slot(0,pg(Lp(a),'l')));bk.appendChild(slot(w,pg(Rp(c),'r')));var f1=pg(Rp(a),'r'),b1=pg(Lp(c),'l');if(f1)fr.appendChild(f1);if(b1)ba.appendChild(b1);}
 else{bk.appendChild(slot(0,pg(c,'s')));fr.appendChild(pg(a,'s'));var bl=document.createElement('div');bl.className='page l';bl.style.background='#E9E4F2';ba.appendChild(bl);}
 fr.appendChild(sh);ba.appendChild(sh2);lf.appendChild(fr);lf.appendChild(ba);bk.appendChild(lf);bk.classList.add('drag');
 return {dir:dir,to:t,el:lf,fr:fr,ba:ba,sh:[sh,sh2],p:0};}
function turnTo(L,p){L.p=p;var k=L.dir>0?p:1-p,a=-180*k;L.el.style.transform='rotateY('+a+'deg)';L.el.style.webkitTransform='rotateY('+a+'deg)';
 L.fr.style.visibility=k<.5?'visible':'hidden';L.ba.style.visibility=k<.5?'hidden':'visible';var d=Math.sin(Math.PI*k)*.35;L.sh[0].style.opacity=L.sh[1].style.opacity=d;
 slide(shift(R.pos)+(shift(L.to)-shift(R.pos))*p);}
function finish(L,done,cb){R.busy=true;var from=L.p,to=done?1:0,t0=performance.now(),ms=calm?1:Math.max(160,520*Math.abs(to-from)),q=R;
 requestAnimationFrame(function f(t){if(R!==q)return;var k=Math.min(1,Math.max(0,(t-t0)/ms)),e=1-Math.pow(1-k,2.4);turnTo(L,from+(to-from)*e);if(k<1)return requestAnimationFrame(f);
  R.busy=false;F=null;if(done)R.pos=L.to;settle();if(done)mark();if(cb)cb();else if(done&&talking)speak();});}
function go(dir,cb,to){if(!R||R.busy||F)return;F=leaf(dir,to);if(!F)return;finish(F,true,cb);}
function down(e){if(!R||R.busy)return;dn={x:e.clientX,y:e.clientY,t:performance.now(),lx:e.clientX,v:0};try{$('.stage',Rd).setPointerCapture(e.pointerId);}catch(_){}}
function move(e){if(!dn||!R)return;var dx=e.clientX-dn.x;dn.v=.7*dn.v+.3*(e.clientX-dn.lx);dn.lx=e.clientX;
 if(!F){if(Math.abs(dx)<9)return;if(window.speechSynthesis)speechSynthesis.cancel();F=leaf(dx<0?1:-1);if(!F){dn=null;if(talking)speak();return;}}
 var w=R.dbl?R.w*1.7:R.w*1.05;turnTo(F,Math.max(0,Math.min(1,-dx*F.dir/w)));}
function up(e){if(!dn||!R)return;var d=dn;dn=null;
 if(F){var fast=-d.v*F.dir>3;var back=-d.v*F.dir<-3;finish(F,!back&&(fast||F.p>.28),null);return;}
 if(performance.now()-d.t<500){var hit=document.elementFromPoint(e.clientX,e.clientY),qb=hit&&hit.closest&&hit.closest('[data-q]'),cb=hit&&hit.closest&&hit.closest('[data-ch]');
  if(qb)return answer(qb);if(hit&&hit.closest&&hit.closest('.q'))return;
  if(cb){var k=+cb.dataset.ch,ix=0;while(!(R.plan[ix].t==='prose'&&R.plan[ix].ch===k))ix++;var tp=R.dbl?Math.floor((ix+1)/2):ix;if(tp===R.pos)return;if(window.speechSynthesis)speechSynthesis.cancel();return go(tp>R.pos?1:-1,null,tp);}
  var r=$('.stage',Rd).getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(window.speechSynthesis)speechSynthesis.cancel();go(x<.3?-1:1);}}
addEventListener('keydown',function(e){if(!R||R.busy)return;if(e.key==='ArrowRight'||e.key===' ')go(1);if(e.key==='ArrowLeft')go(-1);if(e.key==='Escape')closeBook();});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(R){F=null;dn=null;R.busy=false;layout();if(talking)speak();}else{if(K.hidden)render();if(!D.hidden)detail(D.dataset.id);}},160);});

/* ---- read to me ---- */
var talking=false,tok=0;
function voice(){var v=speechSynthesis.getVoices().filter(function(x){return /^en/i.test(x.lang);});return v.filter(function(x){return /samantha|ava|allison|zoe|jenny|google us/i.test(x.name);})[0]||v.filter(function(x){return /en[-_]US/i.test(x.lang);})[0]||v[0];}
function startTalk(){if(!window.speechSynthesis)return toast('This device can\u2019t read aloud');talking=true;btn();speak();}
function hush(){talking=false;tok++;if(window.speechSynthesis)speechSynthesis.cancel();document.querySelectorAll('.hl').forEach(function(x){x.classList.remove('hl');});btn();}
function btn(){var t=$('[data-a=say]',Rd);if(t){t.className=talking?'on':'';t.innerHTML=ic(talking?'stop':'say')+'<span>'+(talking?'Stop reading':'Read to me')+'</span>';}}
function sayText(i){var b=R.b,d=R.plan[i];if(d.t==='cover')return b.title;if(d.t==='pic')return fact(b)?factText(d.p):d.p[1];if(d.t==='quiz')return b.word[0]+'. '+b.word[1]+' What do you remember? '+b.quiz.map(function(q,i){return q[0]+' '+mix3(b,i).map(function(a){return q[1][a];}).join(', or ')+'?';}).join(' ');if(d.t==='draw')return 'You made the pictures. Draw the part that you saw most clearly.';if(d.t==='prose')return d.blocks.filter(function(x){return x.p;}).map(function(x){return plain(x.p);}).join(' ');if(d.t==='talk')return b.word[0]+'. '+b.word[1]+' Let\u2019s talk about it. '+b.ask.join(' ');if(d.t==='fin')return 'The end.';return '';}
function speak(){if(!talking||!R)return;var my=++tok;speechSynthesis.cancel();var q=(R.dbl?[2*R.pos-1,2*R.pos]:[R.pos]).filter(function(i){return i>=0&&i<R.n&&sayText(i);});
 (function next(){if(my!==tok||!R||!talking)return;
  if(!q.length){if(R.pos>=maxPos()||(R.dbl?2*R.pos:R.pos)>=R.n-2)return hush();return go(1,function(){setTimeout(function(){if(talking&&my===tok)speak();},250);});}
  var i=q.shift(),t=sayText(i),u=new SpeechSynthesisUtterance(t),v=voice(),el=R.el[i];if(v)u.voice=v;u.lang='en-US';u.rate=.88;u.pitch=1.06;
  u.onboundary=function(e){if(my!==tok||!/pic|prose/.test(R.plan[i].t)||!el||(e.name&&e.name!=='word'))return;var k=t.slice(0,e.charIndex).split(' ').length-1,o=$('.hl',el),s=$('[data-w="'+k+'"]',el);if(o)o.classList.remove('hl');if(s)s.classList.add('hl');};
  u.onend=function(){var o=el&&$('.hl',el);if(o)o.classList.remove('hl');if(my===tok)setTimeout(next,420);};
  u.onerror=function(){if(my===tok)hush();};
  window.__u=u;speechSynthesis.speak(u);})();}
document.addEventListener('visibilitychange',function(){if(document.hidden&&talking)hush();});

/* ---- library cards, one per reader ---- */
var K=$('#cards');
function cards(){if(!S.readers.length)return newCard(-1);K.hidden=false;
 K.innerHTML='<div class="cardbox"><h2>Who is reading?</h2><div class="people">'+S.readers.map(function(r,i){return '<button data-r="'+i+'" class="'+(i===S.cur?'cur':'')+'"><i class="face">'+faceSvg(r.face)+'</i>'+esc(r.name||'Reader')+'</button>';}).join('')+(S.readers.length<8?'<button data-new="1"><i class="face plus">'+'<svg viewBox="0 0 24 24" style="width:46px;height:46px" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></i>New card</button>':'')+'</div><button class="lnk" data-edit="1">Change my card</button></div>';
 K.onclick=function(e){var t=e.target.closest('button');if(!t)return;if(t.dataset.r){S.cur=+t.dataset.r;save();K.hidden=true;render();}if(t.dataset.new)newCard(-1);if(t.dataset.edit)newCard(S.cur);};}
function newCard(ix){var old=S.readers[ix],f=old?old.face:S.readers.length%FACES.length;K.hidden=false;
 K.innerHTML='<div class="cardbox"><h2>'+(old?'Change your card':S.readers.length?'A new library card':'Welcome to Croydon Library')+'</h2><p>'+(S.readers.length?'Each card keeps its own books.':'Make a library card, and we\u2019ll remember your books.')+'</p><form class="lc"><label for="nm">My name</label><input id="nm" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false"><label style="margin-top:22px">My picture</label><div class="faces">'+FACES.map(function(_,i){return '<button type="button" data-f="'+i+'" aria-pressed="'+(i===f)+'" aria-label="Picture '+(i+1)+'">'+faceSvg(i)+'</button>';}).join('')+'</div><button class="big go" style="width:100%" type="submit">'+(old?'Save my card':'Get my card')+'</button></form>'+(S.readers.length?'<button class="lnk" data-no="1">Never mind</button>':'')+'</div>';
 var nm=$('#nm',K);nm.value=old?old.name:'';
 K.onclick=function(e){var t=e.target.closest('button');if(!t)return;if(t.dataset.f){f=+t.dataset.f;K.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.f===f);});}if(t.dataset.no)K.hidden=true;};
 $('form',K).onsubmit=function(e){e.preventDefault();var n=nm.value.trim()||'Reader';if(old){old.name=n;old.face=f;}else{S.readers.push({name:n,face:f,kept:[],pos:{},done:{}});S.cur=S.readers.length-1;}save();nm.blur();K.hidden=true;window.scrollTo(0,0);render();};}

render();if(!S.readers.length)newCard(-1);
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
document.addEventListener('gesturestart',function(e){e.preventDefault();});
window.Croydon={read:read,detail:detail,go:go,state:function(){return {S:S,R:R};}};
})();
