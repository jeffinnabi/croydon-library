/* Croydon Library illustration kit: every picture is drawn from these parts. */
(function(){
'use strict';
var INK='#2b2233', W=4;
var PAL={red:'#E5484D',orange:'#F5873B',yellow:'#FFC93C',green:'#4CAF6D',teal:'#2BA6A0',blue:'#3B82D6',navy:'#2C4485',purple:'#7D5BD0',pink:'#F27EA9',brown:'#8B5A3C',black:'#3A3644',white:'#FFFFFF',gray:'#A7A9B8',lime:'#A5D64C',sky:'#9AD4F5',cream:'#FFF3D6',gold:'#F2B632',maroon:'#9B2F4D',lilac:'#C9B3F5',mint:'#A8E6CF',tan:'#D9B382',silver:'#D5DAE6',rust:'#C4572E',plum:'#53307A',peach:'#FFC6A3',forest:'#2E7350',s1:'#FFE0C7',s2:'#F6C9A0',s3:'#DFA474',s4:'#B9784C',s5:'#8A5433',s6:'#64402B'};
function col(c){return PAL[c]||c||'#ccc';}
function mix(a,b,t){a=col(a);b=col(b);var o='#';for(var i=1;i<6;i+=2){var x=parseInt(a.substr(i,2),16),y=parseInt(b.substr(i,2),16);o+=('0'+Math.round(x+(y-x)*t).toString(16)).slice(-2);}return o;}
function dk(c,t){return mix(c,'#241a3a',t||.2);} function lt(c,t){return mix(c,'#ffffff',t||.3);}
function st(s,w){return s==='none'||s===0?'':' stroke="'+(s?col(s):INK)+'" stroke-width="'+(w==null?W:w)+'" stroke-linejoin="round" stroke-linecap="round"';}
function P(d,f,s,w){return '<path d="'+d+'" fill="'+col(f==null?'none':f).replace('#ccc',f?'#ccc':'none')+'"'+st(s,w)+'/>';}
function N(d,s,w){return '<path d="'+d+'" fill="none"'+st(s,w)+'/>';}
function E(x,y,a,b,f,s,w,r){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+col(f)+'"'+st(s,w)+(r?' transform="rotate('+r+' '+x+' '+y+')"':'')+'/>';}
function C(x,y,r,f,s,w){return E(x,y,r,r,f,s,w);}
function R(x,y,w,h,r,f,s,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col(f)+'"'+st(s,sw)+'/>';}
function G(x,y,s,inner,rot,flip){return '<g transform="translate('+x+' '+y+')'+(rot?' rotate('+rot+')':'')+' scale('+(flip?-s:s)+' '+s+')">'+inner+'</g>';}
function O(o,i){return '<g opacity="'+o+'">'+i+'</g>';}
function T(x,y,t,sz,f,font,anchor,stroke,sw){return '<text x="'+x+'" y="'+y+'" font-family="'+(font||'Grandstander')+',sans-serif" font-weight="'+(font?400:700)+'" font-size="'+sz+'" text-anchor="'+(anchor||'middle')+'" fill="'+col(f||INK)+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+(sw||8)+'" stroke-linejoin="round" paint-order="stroke"':'')+'>'+esc(t)+'</text>';}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
var X='none';
function rnd(seed){var s=seed||1;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function star(x,y,r,f,s,w,n,k){n=n||5;k=k||.45;var d='';for(var i=0;i<n*2;i++){var a=-Math.PI/2+i*Math.PI/n,q=i%2?r*k:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1);}return P(d+'Z',f,s,w);}
function puff(pts,f,s){var o='',i;for(i=0;i<pts.length;i++)o+=C(pts[i][0],pts[i][1],pts[i][2],f,s);for(i=0;i<pts.length;i++)o+=C(pts[i][0],pts[i][1],pts[i][2]-W/2+.3,f,X);return o;}

/* ---------- faces ---------- */
var EX={smile:['arc','smile'],happy:['dot','smile'],joy:['arc','open'],laugh:['squint','open'],sad:['dot','frown','sad'],cry:['shut','wail','sad',1],mad:['dot','grit','mad'],shock:['wide','o','up'],worry:['dot','wob','sad'],sly:['half','smirk','sly'],sleepy:['shut','small'],proud:['arc','smile','up'],silly:['cross','tongue'],calm:['shut','smile'],love:['heart','smile'],meh:['half','flat'],wow:['wide','open','up'],think:['side','flat','sly'],scared:['wide','wob','sad'],yell:['squint','wail','mad'],wink:['wink','smirk'],dizzy:['swirl','wob'],brave:['dot','smile','mad']};
function eyes(k,sx,y,s,ic){
 var o='',i,e='#2a2030';
 for(i=-1;i<=1;i+=2){var x=i*sx;
  if(k==='dot')o+=E(x,y,4.8*s,6.6*s,e,X)+C(x+1.6*s,y-2.4*s,1.9*s,'#fff',X);
  else if(k==='arc')o+=N('M'+(x-7*s)+','+(y+3*s)+' q'+7*s+','+(-11*s)+' '+14*s+',0',e,3.6*s);
  else if(k==='shut')o+=N('M'+(x-7*s)+','+(y-1*s)+' q'+7*s+','+8*s+' '+14*s+',0',e,3.6*s);
  else if(k==='squint')o+=N('M'+(x-6*s*i)+','+(y-6*s)+' L'+(x+5*s*-i*-1)+','+y+' L'+(x-6*s*i)+','+(y+6*s),e,3.6*s);
  else if(k==='wide')o+=C(x,y,11.5*s,'#fff',e,2.6*s)+C(x+1.5*s,y,4.4*s,e,X);
  else if(k==='half')o+=C(x,y,9.5*s,'#fff',e,2.4*s)+C(x+3*s,y+1.5*s,4.4*s,e,X)+P('M'+(x-10*s)+','+(y-1*s)+' a'+10*s+','+10*s+' 0 0 1 '+20*s+',0Z',ic||'#eee',e,2.4*s);
  else if(k==='side')o+=C(x,y,9.5*s,'#fff',e,2.4*s)+C(x+4*s,y-3.5*s,4.4*s,e,X);
  else if(k==='cross')o+=C(x,y,i<0?12*s:9*s,'#fff',e,2.6*s)+C(x-i*3.5*s,y+(i<0?2:-2)*s,4*s,e,X);
  else if(k==='heart')o+=P('M'+x+','+(y+8*s)+' c'+(-16*s)+','+(-10*s)+' '+(-8*s)+','+(-20*s)+' 0,'+(-11*s)+' c'+8*s+','+(-9*s)+' '+16*s+','+1*s+' 0,'+11*s+'Z','#E5484D',X);
  else if(k==='swirl')o+=N('M'+x+','+y+' a3,3 0 1 1 -3,3 a6,6 0 1 1 9,-3 a8,8 0 0 1 -14,4',e,2.4);
  else if(k==='wink')o+=i<0?E(x,y,4.8*s,6.6*s,e,X)+C(x+1.6*s,y-2.4*s,1.9*s,'#fff',X):N('M'+(x-7*s)+','+y+' q'+7*s+','+(-7*s)+' '+14*s+',0',e,3.6*s);
 } return o;}
function brows(k,sx,y,s,c){if(!k)return '';var o='';for(var i=-1;i<=1;i+=2){var x=i*sx,a=k==='mad'?6:k==='sad'?-5:k==='sly'?(i>0?-3:5):0,u=k==='up'?-5:(k==='sly'&&i>0?-4:0);
 o+=N('M'+(x+i*8*s)+','+(y-14*s-a*s*.6+u*s)+' L'+(x-i*6*s)+','+(y-14*s+a*s+u*s)+'',c||'#2a2030',3.6*s);}return o;}
function mouth(k,y,s){var e='#2a2030',m='#8E2238',g='#F2788F';
 if(k==='smile')return N('M'+-11*s+','+y+' q'+11*s+','+11*s+' '+22*s+',0',e,3.4*s);
 if(k==='smirk')return N('M'+-8*s+','+(y+4*s)+' q'+10*s+','+5*s+' '+18*s+','+-7*s,e,3.4*s);
 if(k==='small')return N('M'+-6*s+','+(y+2*s)+' q'+6*s+','+5*s+' '+12*s+',0',e,3.2*s);
 if(k==='open')return P('M'+-14*s+','+(y-2*s)+' q'+14*s+','+5*s+' '+28*s+',0 q'+-1*s+','+21*s+' '+-14*s+','+21*s+' q'+-13*s+',0 '+-14*s+','+-21*s+'Z',m,e,3*s)+E(0,y+14*s,7*s,4*s,g,X);
 if(k==='frown')return N('M'+-10*s+','+(y+7*s)+' q'+10*s+','+-10*s+' '+20*s+',0',e,3.4*s);
 if(k==='wail')return P('M'+-13*s+','+(y+13*s)+' q'+13*s+','+-28*s+' '+26*s+',0 q'+-13*s+','+6*s+' '+-26*s+',0Z',m,e,3*s);
 if(k==='grit')return R(-12*s,y-2*s,24*s,12*s,5*s,'#fff',e,3*s)+N('M'+-12*s+','+(y+4*s)+'h'+24*s+' M'+-4*s+','+(y-2*s)+'v'+12*s+' M'+5*s+','+(y-2*s)+'v'+12*s,e,1.8*s);
 if(k==='o')return E(0,y+6*s,7*s,9.5*s,m,e,3*s);
 if(k==='wob')return N('M'+-12*s+','+(y+4*s)+' q'+4*s+','+-7*s+' '+8*s+',0 t'+8*s+',0 t'+8*s+',0',e,3.2*s);
 if(k==='flat')return N('M'+-8*s+','+(y+3*s)+'h'+16*s,e,3.4*s);
 if(k==='tongue')return N('M'+-11*s+','+y+' q'+11*s+','+10*s+' '+22*s+',0',e,3.4*s)+P('M'+-1*s+','+(y+5*s)+' v'+8*s+' a'+5*s+','+5*s+' 0 0 0 '+10*s+',0 v'+-10*s+'Z',g,e,2.6*s);
 return '';}
function face(ex,o){o=o||{};var f=EX[ex]||EX.happy,s=o.s||1,y=o.y||0,sx=(o.sx||16)*s,dx=o.dx==null?5:o.dx;
 var r='';
 if(o.cheek!==0)r+=O(.5,E(-sx-8*s,y+11*s,7*s,5*s,o.cheek||'#F0717F',X)+E(sx+8*s,y+11*s,7*s,5*s,o.cheek||'#F0717F',X));
 r+=eyes(f[0],sx,y,s,o.lid)+brows(f[2],sx,y,s,o.brow);
 if(f[3])r+=P('M'+(-sx-2*s)+','+(y+6*s)+' q'+-9*s+','+16*s+' 0,'+18*s+' q'+8*s+','+-2*s+' 0,'+-18*s+'Z','#7CC7F2','#4a8fc0',1.6)+P('M'+(sx+2*s)+','+(y+6*s)+' q'+-7*s+','+16*s+' 2,'+18*s+' q'+9*s+','+-2*s+' -2,'+-18*s+'Z','#7CC7F2','#4a8fc0',1.6);
 if(o.nose)r+=N('M'+-1*s+','+(y+4*s)+' q'+8*s+','+5*s+' 0,'+8*s,o.nose,3*s);
 if(o.mouth!==0)r+=G(0,0,1,mouth(f[1],y+(o.my||17)*s,(o.ms||1)*s));
 return '<g transform="translate('+dx+' 0)">'+r+'</g>';}

/* ---------- hair ---------- */
function cap(c){return P('M-46,2 C-54,-46 -24,-60 2,-58 C38,-60 54,-34 46,2 C42,-14 36,-24 28,-29 C8,-19 -18,-20 -32,-29 C-40,-18 -43,-10 -46,2Z',c);}
function part(c){return P('M-46,4 C-54,-44 -24,-58 0,-56 C26,-58 54,-44 46,4 C42,-16 26,-34 2,-40 C-22,-34 -40,-16 -46,4Z',c);}
var HAIR={
 none:[function(){return'';},function(){return'';}],
 short:[null,cap],
 buzz:[null,function(c){return P('M-45,-6 C-48,-46 -22,-54 0,-54 C26,-54 50,-44 45,-6 C38,-26 20,-33 0,-33 C-20,-33 -38,-26 -45,-6Z',c);}],
 spiky:[null,function(c){return P('M-46,0 L-58,-22 L-46,-26 L-52,-50 L-32,-46 L-26,-70 L-8,-54 L8,-74 L18,-53 L40,-62 L38,-42 L58,-38 L48,-20 L46,0 C42,-18 34,-26 26,-30 L16,-22 L4,-32 L-8,-22 L-20,-31 C-36,-24 -42,-14 -46,0Z',c);}],
 swoop:[null,function(c){return P('M-46,2 C-58,-40 -36,-66 0,-62 C20,-76 52,-62 54,-44 C58,-28 50,-10 46,2 C44,-16 40,-24 32,-30 C4,-14 -18,-22 -30,-34 C-40,-20 -43,-10 -46,2Z',c);}],
 curly:[function(c){return puff([[-42,-14,16],[42,-14,16]],c);},function(c){return puff([[-40,-26,15],[-26,-42,17],[-5,-50,18],[18,-48,17],[36,-34,16],[-16,-34,11],[6,-36,12],[24,-34,10]],c);}],
 afro:[function(c){return puff([[-44,0,22],[44,0,22],[-50,-28,24],[50,-28,24],[-34,-54,25],[34,-54,25],[0,-64,27]],c)+C(0,-22,50,c,X);},function(c){return P('M-44,-8 C-42,-40 -20,-50 0,-50 C20,-50 42,-40 44,-8 C36,-22 30,-26 22,-26 C14,-34 6,-32 0,-28 C-8,-34 -16,-32 -22,-26 C-32,-26 -38,-20 -44,-8Z',c,X);}],
 puffs:[function(c){return puff([[-46,-38,21],[46,-38,21]],c);},part],
 long:[function(c){return P('M-48,-10 C-56,-62 56,-62 50,-10 C52,20 56,44 50,62 C20,72 -20,72 -50,62 C-56,44 -50,20 -48,-10Z',c);},part],
 bob:[function(c){return P('M-48,-10 C-60,-64 60,-64 50,-10 C56,14 56,26 52,38 C30,46 -30,46 -52,38 C-56,26 -54,14 -48,-10Z',c);},cap],
 pony:[function(c){return P('M30,-40 C70,-62 86,-20 70,26 C66,14 56,-4 36,-18Z',c);},cap],
 pigtails:[function(c){return P('M-40,-20 C-76,-34 -84,10 -70,34 C-62,18 -50,8 -40,-2Z',c)+P('M40,-20 C76,-34 84,10 70,34 C62,18 50,8 40,-2Z',c);},part],
 braids:[function(c){var o='';for(var i=0;i<4;i++)o+=E(-46,10+i*17,10,11,c)+E(46,10+i*17,10,11,c);return o+C(-46,80,6,'#E5484D')+C(46,80,6,'#E5484D');},part],
 bun:[function(c){return C(0,-62,20,c);},part],
 locs:[function(c){var o='';for(var i=0;i<6;i++){o+=R(-54+i*3.5,-16,11,50+(i%2)*10,5,c)+R(42-i*3.5,-16,11,50+((i+1)%2)*10,5,c);}return o;},cap],
 hijab:[function(c){return P('M-50,0 C-60,-64 60,-64 50,0 C52,30 58,50 46,64 C16,76 -16,76 -46,64 C-58,50 -52,30 -50,0Z',c);},function(c){return '<path d="M-51,4 C-56,-62 56,-62 51,4 C48,38 24,54 2,54 C-24,54 -48,38 -51,4Z M-35,4 C-34,28 -18,40 2,40 C24,40 38,26 37,2 C36,-22 20,-32 0,-32 C-22,-32 -36,-20 -35,4Z" fill="'+col(c)+'" fill-rule="evenodd"'+st()+'/>';}],
 tufts:[function(c){return puff([[-46,-4,13],[-48,10,10],[46,-4,13],[48,10,10]],c);},function(){return N('M-18,-34 q16,-8 34,0',INK,2);}],
 granny:[function(c){return C(0,-62,18,c)+puff([[-44,-8,13],[44,-8,13]],c);},function(c){return puff([[-38,-26,13],[-22,-40,14],[0,-45,15],[22,-40,14],[38,-26,13]],c);}],
 wiz:[function(c){return P('M-46,-14 C-60,-50 60,-50 46,-14 C56,20 60,50 52,70 L30,58 L-30,58 L-52,70 C-60,50 -56,20 -46,-14Z',c);},cap]
};
function beard(c,big){return big?P('M-44,2 C-46,40 -34,74 4,104 C40,74 50,40 48,2 C40,14 30,16 24,12 C12,4 0,4 -12,12 C-24,18 -38,14 -44,2Z',c):P('M-43,4 C-44,34 -20,54 3,54 C28,54 48,34 46,4 C38,18 30,18 24,14 C12,6 -2,6 -12,14 C-22,20 -36,18 -43,4Z',c);}
function hat(k,c){c=col(c||'purple');
 switch(k){
 case'wizard':return P('M-34,-34 C-20,-70 -4,-96 26,-122 C22,-100 26,-64 38,-34Z',c)+E(2,-34,60,12,c)+star(4,-62,9,'yellow',X)+star(16,-88,6,'yellow',X)+N('M-31,-42 Q2,-32 35,-42','#F2B632',6);
 case'crown':return P('M-30,-38 L-36,-76 L-16,-58 L0,-82 L16,-58 L36,-76 L30,-38 Q0,-30 -30,-38Z','gold')+C(0,-52,5,'red',X)+C(-18,-48,4,'teal',X)+C(18,-48,4,'teal',X);
 case'tiara':return P('M-28,-42 Q-20,-58 -12,-50 Q0,-76 12,-50 Q20,-58 28,-42 Q0,-34 -28,-42Z','gold')+C(0,-56,4,'pink',X);
 case'cap':return P('M-42,-24 C-42,-64 42,-64 44,-24 Q0,-34 -42,-24Z',c)+P('M6,-30 Q50,-36 70,-18 Q40,-16 8,-20Z',dk(c,.15));
 case'chef':return puff([[-24,-68,20],[0,-78,24],[24,-68,20]],'#fff')+R(-32,-62,64,28,6,'#fff')+R(-28,-66,56,18,4,'#fff',X);
 case'knight':return P('M-48,6 C-54,-62 54,-62 50,6 L40,8 L38,-16 L-36,-16 L-38,8Z','silver')+N('M0,-54 L0,-16','#8d93a8',3)+P('M0,-52 C-4,-92 30,-90 46,-70 C30,-72 18,-66 8,-50Z',c);
 case'fire':return P('M-40,-28 C-40,-74 42,-74 42,-28Z',c)+E(1,-27,58,10,c)+P('M-10,-62 h22 v18 q-11,10 -22,0Z','gold');
 case'police':return P('M-46,-46 C-40,-72 42,-72 48,-46 L40,-30 L-38,-30Z',c)+P('M-34,-30 Q2,-40 38,-30 Q2,-12 -34,-30Z','#22202c')+star(1,-50,9,'gold',INK,2);
 case'beanie':return P('M-44,-16 C-46,-64 46,-64 46,-16Z',c)+R(-47,-28,94,16,8,lt(c,.35))+C(0,-62,12,'#fff');
 case'tophat':return R(-26,-92,54,60,4,c)+E(1,-34,46,9,c)+R(-26,-52,54,12,0,'red',X);
 case'sleuth':return P('M-46,-22 C-40,-66 42,-66 48,-22 Q0,-34 -46,-22Z',c)+P('M-46,-22 q-20,2 -24,14 q18,0 30,-8Z',dk(c))+P('M48,-22 q18,2 22,14 q-18,0 -30,-8Z',dk(c))+N('M-20,-54 L-14,-28 M22,-54 L16,-28 M-36,-40 Q0,-50 38,-40',dk(c,.3),3);
 case'bow':return P('M26,-46 L2,-62 L4,-34Z',c)+P('M26,-46 L50,-62 L48,-32Z',c)+C(26,-46,7,lt(c));
 case'space':return O(.35,C(2,-2,62,'#CFEFFF',X))+C(2,-2,62,'none',INK,W).replace('fill="none"','fill="none"')+N('M-38,-30 Q-26,-48 -8,-50','#fff',6);
 case'hard':return P('M-42,-26 C-42,-68 44,-68 44,-26Z','yellow')+R(-50,-32,102,11,5,'yellow')+R(-7,-62,16,32,5,lt('yellow',.3));
 case'flower':return G(30,-34,1,petal(c));
 case'pirate':return P('M-54,-26 C-40,-40 -30,-74 0,-74 C30,-74 42,-40 56,-26 Q0,-44 -54,-26Z','black')+C(0,-54,8,'#fff',X);
 case'party':return P('M-20,-44 L4,-100 L30,-42 Q4,-34 -20,-44Z',c)+C(4,-100,9,'yellow')+N('M-12,-60 L18,-70 M-16,-50 L26,-56','#fff',4);
 case'helmet':return P('M-46,-14 C-48,-66 48,-66 48,-14 Q0,-28 -46,-14Z',c)+N('M-20,-50 Q-26,-34 -24,-24 M0,-56 L0,-24 M22,-50 Q28,-34 26,-24',dk(c),4);
 case'straw':return E(1,-32,62,13,'#F0CC7A')+P('M-30,-36 C-30,-66 32,-66 32,-36Z','#F0CC7A')+N('M-30,-40 Q0,-32 32,-40',c,7);
 case'nurse':return P('M-28,-38 L-34,-66 L36,-66 L30,-38 Q0,-44 -28,-38Z','#fff')+P('M-3,-62h8v6h6v8h-6v6h-8v-6h-6v-8h6Z','red',X);
 } return '';}
function petal(c){var o='';for(var i=0;i<5;i++){var a=i*1.257;o+=C(10*Math.cos(a),10*Math.sin(a),8,c,INK,2.5);}return o+C(0,0,6.5,'yellow',INK,2.5);}

/* ---------- limbs and poses ---------- */
var ARM={down:[7,26,5,50],wave:[26,-6,38,-42],up:[24,-22,42,-60],hips:[28,18,0,38],out:[28,4,56,-4],low:[26,14,50,24],point:[30,-6,64,-14],think:[16,24,-16,-10],hold:[12,24,-12,30],cheek:[30,4,14,-34],cross:[14,24,-26,22],back:[-6,26,-14,46],fold:[10,24,-20,8],tall:[10,-34,14,-72]};
var POSE={stand:['down','down','stand'],wave:['down','wave','stand'],cheer:['up','up','stand'],hips:['hips','hips','stand'],point:['down','point','stand'],shrug:['low','low','stand'],think:['hips','think','stand'],hold:['hold','hold','stand'],gasp:['cheek','cheek','stand'],cross:['cross','cross','stand'],walk:['low','hold','walk'],run:['out','wave','run'],jump:['up','up','jump'],sit:['down','down','sit'],sitwave:['down','wave','sit'],sithold:['hold','hold','sit'],sitcheer:['up','up','sit'],sitthink:['down','think','sit'],sneak:['hold','hold','walk'],hug:['out','out','stand'],fly:['out','point','fly'],ride:['hold','hold','ride'],lift:['tall','tall','stand'],reach:['down','tall','stand'],lie:['down','down','stand'],dance:['up','hips','dance'],kick:['out','out','kick'],show:['low','out','stand'],hero:['hips','up','stand'],fall:['up','up','fly']};
var LEG={stand:[[0,-30,-2,0],[0,-30,2,0]],walk:[[-8,-30,-18,0],[10,-30,18,0]],run:[[-14,-26,-44,-22],[20,-34,26,-4]],jump:[[-16,-26,-22,-8],[16,-26,22,-8]],sit:[[-22,-30,-26,0],[22,-30,26,0]],fly:[[-10,-26,-24,-2],[8,-26,0,0]],ride:[[-18,-34,-14,-6],[18,-34,14,-6]],dance:[[-10,-30,-4,0],[22,-32,34,-16]],kick:[[-2,-30,-4,0],[28,-46,56,-40]]};
function limb(p,w,f){return N(p,INK,w+W*1.9)+N(p,col(f),w);}

function kid(c,pose,ex,item){
 var po=POSE[pose]||POSE.stand,age=c.age||'kid';
 var B={kid:[58,54,26,1,15],adult:[88,80,31,.94,17],baby:[30,40,24,1,14],big:[84,86,46,.98,22],old:[70,70,32,.96,16]}[age];
 var LL=B[0],TL=B[1],HW=B[2]*(c.w||1),HS=B[3],AW=B[4];
 var skin=col(c.sp?(c.fur||SP[c.sp].fur):(c.skin||'s2')),top=col(c.top||'red'),bot=col(c.bot||'navy'),shoe=col(c.shoe||'#fff'),an=!!c.sp,S=an?SP[c.sp]||{}:{};
 var drop=po[2]==='sit'?LL-30:0;
 var hipY=-(LL)+drop-4, shY=hipY-TL+8, neck=hipY-TL, hy=neck-36*HS;
 var o='',lg=LEG[po[2]]||LEG.stand,k=LL/58;
 var robe=c.fit==='robe'||c.fit==='dress';
 if(c.cape)o+=P('M-20,'+(neck+4)+' C-50,'+(neck+50)+' -60,'+(hipY+20)+' -56,'+(hipY+36*k)+' Q-28,'+(hipY+22*k)+' 0,'+(hipY+38*k)+' Q28,'+(hipY+22*k)+' 56,'+(hipY+36*k)+' C58,'+(hipY)+' 46,'+(neck+40)+' 20,'+(neck+4)+'Z',c.cape);
 if(S.wing||c.wings)o+=wings(c.wings||S.wing,shY);
 if(S.tail)o+=G(0,hipY+2,1,tail(S.tail,c));
 // legs
 if(c.fin){var fh=hipY+4;o+=P('M'+(-HW)+','+fh+' C'+(-HW-6)+','+(fh+30)+' -12,'+(fh+44)+' -4,-14 L-40,2 Q-30,-22 -6,-20 L10,-20 Q34,-22 44,2 L8,-14 C16,'+(fh+40)+' '+(HW+8)+','+(fh+30)+' '+HW+','+fh+'Z',c.fin)+N('M-14,'+(fh+20)+' q7,8 14,0 q7,8 14,0 M-7,'+(fh+33)+' q7,8 14,0',lt(c.fin,.4),3);}
 else for(var i=0;i<2;i++){var l=lg[i],sx=(i?1:-1)*HW*.5,sy=hipY+2,bare=c.fit==='dress'||c.shorts||(an&&!c.bot),f=-8;
  var ky=sy+(f-sy)*.5,kx=sx+l[0],fx=sx+l[2],fy=f+(l[3]||0)*.9;
  if(l[3]!==0)ky=sy+ (l[1]+58)*k*.9;
  var d='M'+sx+','+sy+' Q'+kx+','+ky+' '+fx+','+fy;
  o+=limb(d,AW+3,bare?skin:bot);
  if(c.shorts)o+=N('M'+sx+','+sy+' L'+(sx+(kx-sx)*.5)+','+(sy+(ky-sy)*.75),bot,AW+4);
  if(!(an&&c.barefoot!==0&&!c.shoe))o+=P('M'+(fx-10)+','+(fy+8)+' q-3,-15 9,-16 q14,0 19,9 q4,7 -4,7Z',shoe);
  else o+=E(fx+3,fy+2,14,8,S.foot||skin);
 }
 // torso
 var tb=hipY+10,tw=HW;
 if(robe){var hem=c.fit==='robe'?-12+Math.min(0,-drop*.0):hipY+32*k;if(po[2]==='sit')hem=-8;o+=P('M'+(-tw*.72)+','+(neck+3)+' C'+(-tw-4)+','+(neck+28)+' '+(-tw-12)+','+(hem-18)+' '+(-tw-16)+','+hem+' Q0,'+(hem+9)+' '+(tw+16)+','+hem+' C'+(tw+12)+','+(hem-18)+' '+(tw+4)+','+(neck+28)+' '+(tw*.72)+','+(neck+3)+' Q0,'+(neck-6)+' '+(-tw*.72)+','+(neck+3)+'Z',top);
  if(c.trim)o+=N('M'+(-tw-14)+','+(hem-5)+' Q0,'+(hem+4)+' '+(tw+14)+','+(hem-5),c.trim,6)+(c.fit==='robe'?N('M0,'+(neck+6)+' L0,'+(hem),c.trim,4):N('M'+(-tw-3)+','+(hipY-10)+' Q0,'+(hipY-4)+' '+(tw+3)+','+(hipY-10),c.trim,7));
 } else {
  o+=P('M'+(-tw*.78)+','+(neck+4)+' C'+(-tw-3)+','+(neck+18)+' '+(-tw-2)+','+(tb-10)+' '+(-tw+2)+','+tb+' Q0,'+(tb+7)+' '+(tw-2)+','+tb+' C'+(tw+2)+','+(tb-10)+' '+(tw+3)+','+(neck+18)+' '+(tw*.78)+','+(neck+4)+' Q0,'+(neck-5)+' '+(-tw*.78)+','+(neck+4)+'Z',(an&&!c.top)?skin:top);
  if(an&&!c.top&&S.belly!==0)o+=E(3,(neck+tb)/2+5,tw*.62,(tb-neck)*.4,c.belly||S.belly||lt(skin,.5),X);
  if(c.fit==='stripes'){var a=col(c.trim||'#fff');for(var q=neck+17;q<tb-4;q+=15)o+=N('M'+(-tw+2)+','+q+' Q0,'+(q+5)+' '+(tw-2)+','+q,a,5.5);}
  if(c.fit==='overalls')o+=P('M'+(-tw*.62)+','+(neck+24)+' h'+(tw*1.24)+' v'+(tb-neck-24)+' Q0,'+(tb+7)+' '+(-tw*.62)+','+tb+'Z',bot)+N('M'+(-tw*.52)+','+(neck+26)+' L'+(-tw*.58)+','+(neck+4)+' M'+(tw*.52)+','+(neck+26)+' L'+(tw*.58)+','+(neck+4),bot,7)+C(-tw*.5,neck+29,3,'gold',X)+C(tw*.5,neck+29,3,'gold',X);
  if(c.fit==='coat')o+=N('M1,'+(neck+4)+' L1,'+(tb+2),dk(top,.35),3)+C(8,neck+24,3,c.trim||'gold',X)+C(8,neck+38,3,c.trim||'gold',X)+N('M-12,'+(neck)+' L1,'+(neck+16)+' L14,'+neck,dk(top,.35),3.5);
  if(c.fit==='star')o+=star(1,(neck+tb)/2+2,14,c.trim||'yellow',INK,2.5);
  if(c.fit==='bolt')o+=P('M6,'+(neck+12)+' l-16,20 h10 l-5,17 l18,-22 h-10 l7,-15Z',c.trim||'yellow',INK,2.5);
  if(c.fit==='heart')o+=G(1,(neck+tb)/2+2,.6,PR.heart(c.trim||'#fff'));
  if(c.fit==='pocket')o+=R(4,neck+20,13,14,3,dk(top,.12),X);
  if(c.fit==='armor')o+=N('M'+(-tw+2)+','+(neck+30)+' Q0,'+(neck+38)+' '+(tw-2)+','+(neck+30)+' M0,'+(neck+6)+' V'+tb,'#8d93a8',3);
  if(c.fit==='tie')o+=P('M0,'+(neck+2)+' l7,8 l-3,4 l5,24 l-8,9 l-8,-9 l5,-24 l-3,-4Z',c.trim||'red',INK,2.5);
 }
 if(c.scarf)o+=R(-22,neck-3,46,15,7,c.scarf)+P('M10,'+(neck+6)+' l12,30 l-15,3 l-8,-30Z',c.scarf);
 if(c.badge)o+=star(-10,neck+22,8,'gold',INK,2);
 // arms
 var late='',hands=[],vw=(c.ls!==0&&(c.fit==='robe'||c.fit==='coat'||c.ls))?1:0,upA=(an&&!c.top)?skin:top;
 for(i=0;i<2;i++){var A=ARM[po[i]],m=i?1:-1,ax=m*(HW-4),ay=shY+6,z=TL/54*.5+.5;
  if(po[2]==='sit'&&po[i]==='down')A=[12,24,2,42];
  var ex1=ax+m*A[0]*z,ey=ay+A[1]*z,hx=ax+m*A[2]*z,hhy=ay+A[3]*z;hands[i]=[hx,hhy];
  var d2='M'+ax+','+ay+' Q'+ex1+','+ey+' '+hx+','+hhy;
  var mx=ax*.25+ex1*.5+hx*.25,my=ay*.25+ey*.5+hhy*.25;
  var s=limb(d2,AW,vw?top:skin)+(vw?'':N('M'+ax+','+ay+' Q'+((ax+ex1)/2)+','+((ay+ey)/2)+' '+mx.toFixed(1)+','+my.toFixed(1),upA,AW))+C(hx,hhy,AW*.62,c.glove||skin);
  if(/think|cheek|fold/.test(po[i]))late+=s;else o+=s;}
 var it='';
 if(item&&item.length){var tw2=/hold|sneak|sithold|ride/.test(pose);var H=tw2?[0,(hands[0][1]+hands[1][1])/2]:hands[1];it=G(H[0],H[1],item[1]||.5,prop(item[0],item[2]),item[3]||0);}
 // head
 var h='';
 if(an)h=animalHead(c,ex,S);
 else{var H2=HAIR[c.hair||'short']||HAIR.short,hc=col(c.hc||'brown');
  h+=(H2[0]?H2[0](hc):'');
  if(c.hair!=='hijab')h+=C(-44,2,9,skin)+C(44,2,9,skin);
  if(c.ears==='pointy')h+=P('M-40,-4 L-70,-18 L-44,14Z',skin)+P('M40,-4 L70,-18 L44,14Z',skin);
  h+=E(0,0,45,43,skin);
  if(c.horns)h+=P('M-26,-34 q-16,-10 -12,-28 q12,6 24,20Z',c.horns)+P('M26,-34 q16,-10 12,-28 q-12,6 -24,20Z',c.horns);
  if(c.beard)h+=beard(c.beard,c.bigbeard);
  h+=face(ex,{y:0,nose:dk(skin,.35),cheek:mix(skin,'#E5405A',.55),lid:skin,brow:dk(hc,.25),my:c.beard?18:17});
  if(c.fangs)h+=P('M-5,21 l4,10 l4,-9Z M9,22 l4,9 l4,-10Z','#fff',INK,2);
  if(c.nosebig)h+=E(6,9,12,9,mix(skin,'#E5405A',.25));
  if(c.stache)h+=P('M6,13 q-14,-8 -26,4 q12,10 26,0 q14,10 28,0 q-14,-12 -28,-4Z',c.stache,INK,2.5);
  if(c.freckles)h+=[[-20,10],[-14,13],[-25,14],[26,10],[32,13],[21,14]].map(function(p){return C(p[0],p[1],1.6,dk(skin,.35),X);}).join('');
  h+=H2[1]?H2[1](hc):'';
 }
 if(c.glasses)h+=N('M-7,0 h6','#2a2030',3)+O(.25,C(-11+5-5,0,13,'#fff',X)+C(21,0,13,'#fff',X))+C(-11,0,14,'#fff',INK,3.4).replace(/fill="[^"]*"/,'fill="none"')+C(21,0,14,'#fff',INK,3.4).replace(/fill="[^"]*"/,'fill="none"');
 if(c.mask)h+='<path d="M-46,-12 Q0,-22 48,-12 Q50,12 30,14 Q14,14 5,4 Q-6,14 -22,14 Q-46,12 -46,-12Z M-11,0 m-11,0 a11,11 0 1 0 22,0 a11,11 0 1 0 -22,0 M21,0 m-11,0 a11,11 0 1 0 22,0 a11,11 0 1 0 -22,0" fill-rule="evenodd" fill="'+col(c.mask)+'"'+st(INK,3)+'/>';
 if(c.hat)h+=hat(c.hat,c.hatc);
 o+=G(0,hy,HS,h);
 if(pose==='lie')return {svg:G(0,-20,1,'<g transform="rotate(-90)"><g transform="translate(0 100)">'+o+late+it+'</g></g>'),hy:-60,hx:60};
 return {svg:o+late+it,hy:hy-30,hx:0};
}
function wings(k,y){var d=k==='bat';var c=d?'#FFB65C':k;
 if(d||k==='dragon')return [1,-1].map(function(m){return '<g transform="translate(0 '+y+') scale('+m+' 1)">'+P('M14,8 C40,-50 76,-58 104,-46 C92,-30 96,-18 104,-4 C88,-8 78,0 76,14 C62,4 48,8 42,24Z',c)+N('M18,8 Q58,-34 102,-44 M24,12 Q60,-12 100,-5',INK,2.5)+'</g>';}).join('');
 return [1,-1].map(function(m){return '<g transform="translate(0 '+y+') scale('+m+' 1)">'+O(.9,E(54,-22,38,24,c,INK,3,-28)+E(48,16,28,17,c,INK,3,22))+'</g>';}).join('');}
function tail(k,c){var f=col(c.fur||SP[c.sp].fur);
 return {dog:limb('M-16,0 Q-50,-4 -54,-34',10,f),cat:limb('M-14,0 Q-60,10 -56,-40 Q-54,-56 -42,-54',9,f),fox:P('M-10,4 C-50,20 -86,-10 -70,-56 C-52,-44 -30,-36 -12,-10Z',f)+P('M-70,-56 C-60,-50 -52,-44 -46,-40 C-54,-34 -68,-30 -75,-34 Q-76,-46 -70,-56Z','#fff'),puff:C(-26,-4,14,lt(f,.6)),mouse:limb('M-12,4 Q-44,20 -62,-4 Q-72,-22 -86,-10',4,'#F4A9B8'),pig:N('M-24,-4 q-16,-10 -10,-18 q10,-4 8,8 q-6,12 -22,2',INK,4),ring:P('M-10,4 C-46,16 -80,-4 -72,-46 C-50,-40 -28,-30 -12,-8Z',f)+N('M-34,10 L-28,-22 M-54,2 L-48,-34',INK,8),dragon:P('M-8,-14 C-30,10 -60,16 -92,-8 L-108,-20 L-104,4 C-70,40 -20,36 6,14Z',f),cow:limb('M-16,0 Q-44,6 -46,26',5,f)+C(-46,30,8,INK,X),lion:limb('M-16,0 Q-56,4 -54,-32',7,f)+C(-54,-38,11,'#A85B24')}[k]||'';}
var SP={dog:{fur:'#C98B52',ear:'flop',mz:'snout',tail:'dog'},cat:{fur:'#F2A54A',ear:'point',mz:'cat',tail:'cat'},bear:{fur:'#8B5A3C',ear:'round',mz:'snout',tail:'puff'},bunny:{fur:'#E8E1EC',ear:'long',mz:'cat',tail:'puff'},fox:{fur:'#E8703A',ear:'point',mz:'fox',tail:'fox'},mouse:{fur:'#B9BACB',ear:'big',mz:'cat',tail:'mouse'},hamster:{fur:'#F0B568',ear:'round',mz:'cheeks',tail:0},pig:{fur:'#F7A8B8',ear:'tri',mz:'pig',tail:'pig'},frog:{fur:'#6CBF4B',ear:'eyes',mz:'none',belly:'#DDF0B0'},owl:{fur:'#9A6B4B',ear:'tuft',mz:'owl',belly:'#F0DDBB',foot:'#F2A93B'},penguin:{fur:'#3A4560',ear:'',mz:'beakface',belly:'#FFFFFF',foot:'#F2A93B'},raccoon:{fur:'#9A9DAE',ear:'point',mz:'mask',tail:'ring'},duck:{fur:'#FFF7E0',ear:'quiff',mz:'bill',belly:'#FFFFFF',foot:'#F2A93B'},chicken:{fur:'#FFFFFF',ear:'comb',mz:'beak',belly:'#FFF3D6',foot:'#F2A93B'},dragon:{fur:'#58B368',ear:'horn',mz:'dragon',tail:'dragon',wing:'bat',belly:'#FBE6A2'},monkey:{fur:'#8A5A3B',ear:'side',mz:'monkey',tail:'cat'},elephant:{fur:'#9FB0CB',ear:'flap',mz:'trunk'},cow:{fur:'#FFFFFF',ear:'cow',mz:'wide',tail:'cow'},hippo:{fur:'#A99BC6',ear:'small',mz:'hippo'},lion:{fur:'#F0B04C',ear:'mane',mz:'snout',tail:'lion'},goat:{fur:'#EDE7DC',ear:'goat',mz:'snout'},turtle:{fur:'#8CC46A',ear:'',mz:'none',belly:'#F1DFA0'},walrus:{fur:'#A77B62',ear:'',mz:'walrus'},sheep:{fur:'#F6EBDD',ear:'wool',mz:'cat'},panda:{fur:'#FFFFFF',ear:'round',mz:'panda',foot:'#3A3644'},wolf:{fur:'#7E8AA3',ear:'point',mz:'fox',tail:'fox'},pumpkin:{fur:'#F08A2C',ear:'stem',mz:'pumpkin',belly:0},moose:{fur:'#8A5B3E',ear:'antler',mz:'wide'}};
function animalHead(c,ex,S){
 var f=col(c.fur||S.fur),d=dk(f,.18),l=lt(f,.55),b='',t='',fo={y:-6,cheek:mix(f,'#E5405A',.5),lid:f,my:22};
 switch(S.ear){
 case'flop':t=P('M-34,-30 C-62,-34 -66,14 -50,24 C-38,20 -34,-4 -28,-22Z',d)+P('M34,-30 C62,-34 66,14 50,24 C38,20 34,-4 28,-22Z',d);break;
 case'point':b=P('M-42,-12 L-46,-64 L-10,-38Z',f)+P('M42,-12 L46,-64 L10,-38Z',f)+P('M-37,-26 L-39,-50 L-22,-38Z','#F4A9B8',X)+P('M37,-26 L39,-50 L22,-38Z','#F4A9B8',X);break;
 case'round':b=C(-34,-34,17,c.sp==='panda'?INK:f)+C(34,-34,17,c.sp==='panda'?INK:f)+C(-34,-34,8,c.sp==='panda'?INK:'#E9A58F',X)+C(34,-34,8,c.sp==='panda'?INK:'#E9A58F',X);break;
 case'big':b=C(-42,-32,26,f)+C(42,-32,26,f)+C(-42,-32,15,'#F4A9B8',X)+C(42,-32,15,'#F4A9B8',X);break;
 case'long':b=E(-20,-68,13,38,f,INK,W,-8)+E(20,-68,13,38,f,INK,W,10)+E(-20,-66,6,26,'#F4A9B8',X,0,-8)+E(20,-66,6,26,'#F4A9B8',X,0,10);break;
 case'tri':t=P('M-40,-30 L-46,-58 L-16,-42Z',d)+P('M40,-30 L46,-58 L16,-42Z',d);break;
 case'eyes':b=C(-22,-38,19,f)+C(24,-38,19,f);fo.y=-38;fo.sx=23;fo.dx=1;fo.my=44;break;
 case'tuft':b=P('M-40,-16 L-48,-58 L-14,-40Z',d)+P('M40,-16 L48,-58 L14,-40Z',d);break;
 case'quiff':b=P('M-6,-38 C-14,-64 4,-66 2,-54 C10,-70 26,-58 12,-38Z',f);break;
 case'stem':b=P('M-8,-36 C-10,-56 -2,-66 14,-66 L16,-56 C8,-56 8,-48 10,-36Z','#4B7A3A');break;
 case'comb':b=puff([[-14,-46,10],[2,-52,12],[18,-46,10]],'#E5484D');break;
 case'horn':b=P('M-26,-32 C-40,-46 -38,-62 -32,-70 C-26,-58 -16,-50 -10,-40Z','#FBE6A2')+P('M26,-32 C40,-46 38,-62 32,-70 C26,-58 16,-50 10,-40Z','#FBE6A2')+P('M-44,0 L-66,-14 L-46,16Z',f)+P('M44,0 L66,-14 L46,16Z',f);break;
 case'side':b=C(-46,-4,15,f)+C(46,-4,15,f)+C(-46,-4,8,'#F0C79E',X)+C(46,-4,8,'#F0C79E',X);break;
 case'flap':b=P('M-34,-26 C-92,-54 -100,24 -62,34 C-44,34 -38,12 -34,0Z',f)+P('M34,-26 C92,-54 100,24 62,34 C44,34 38,12 34,0Z',f)+P('M-42,-18 C-78,-34 -82,14 -62,22Z','#F2B9C6',X)+P('M42,-18 C78,-34 82,14 62,22Z','#F2B9C6',X);break;
 case'cow':b=E(-52,-14,18,10,f,INK,W,20)+E(52,-14,18,10,f,INK,W,-20)+P('M-26,-36 q-14,-8 -10,-24 q12,4 22,18Z','#F3E3C0')+P('M26,-36 q14,-8 10,-24 q-12,4 -22,18Z','#F3E3C0');t=P('M14,-42 C36,-44 48,-20 40,-2 C26,-2 10,-20 14,-42Z','#4A4453',X);break;
 case'antler':b=N('M-26,-34 Q-48,-50 -60,-80 M-42,-54 L-70,-54 M-50,-66 L-40,-84 M26,-34 Q48,-50 60,-80 M42,-54 L70,-54 M50,-66 L40,-84',INK,17)+N('M-26,-34 Q-48,-50 -60,-80 M-42,-54 L-70,-54 M-50,-66 L-40,-84 M26,-34 Q48,-50 60,-80 M42,-54 L70,-54 M50,-66 L40,-84','#E3C08F',9)+E(-50,-12,16,9,f,INK,W,20)+E(50,-12,16,9,f,INK,W,-20);break;
 case'small':b=C(-28,-38,11,f)+C(28,-38,11,f);break;
 case'mane':var m=[];for(var i=0;i<12;i++)m.push([54*Math.cos(i*.524),50*Math.sin(i*.524),18]);b=puff(m,'#A85B24')+C(0,0,50,'#A85B24',X);t=C(-34,-34,12,f)+C(34,-34,12,f);break;
 case'goat':b=P('M-20,-34 C-30,-60 -46,-64 -54,-58 C-44,-52 -40,-40 -34,-28Z','#CDB98F')+P('M20,-34 C30,-60 46,-64 54,-58 C44,-52 40,-40 34,-28Z','#CDB98F')+E(-54,-2,18,8,f,INK,W,24)+E(54,-2,18,8,f,INK,W,-24);break;
 case'wool':b=E(-50,0,16,8,'#F0C8B4',INK,W,20)+E(50,0,16,8,'#F0C8B4',INK,W,-20);t=puff([[-30,-32,14],[-12,-42,15],[10,-43,15],[30,-32,14]],'#fff');break;
 }
 var h=E(0,0,46,42,f);
 switch(S.mz){
 case'snout':h+=E(5,18,24,17,l,INK,2.5);t+='';fo.y=-10;fo.n=P('M-4,8 q9,-6 18,0 q-2,10 -9,10 q-7,0 -9,-10Z','#2a2030',X);fo.my=32;fo.ms=.75;break;
 case'cat':fo.n=P('M0,6 h10 l-5,6Z','#E8718A',INK,2)+N('M-22,10 L-46,6 M-22,16 L-46,18 M32,10 L56,6 M32,16 L56,18',INK,2);fo.my=21;break;
 case'fox':h+=P('M-46,2 C-30,-2 -14,2 5,16 C24,2 40,-2 46,2 C44,30 20,44 2,42 C-20,44 -42,30 -46,2Z','#fff',X)+E(0,0,46,42,'none').replace(/fill="[^"]*"/,'fill="none"');fo.n=E(5,10,7,5.5,'#2a2030',X);fo.my=26;fo.ms=.85;break;
 case'cheeks':h+=E(-24,16,21,18,'#fff',X)+E(32,16,20,18,'#fff',X)+E(0,0,46,42,'none').replace(/fill="[^"]*"/,'fill="none"');fo.n=E(5,6,5,4,'#E8718A',INK,2)+R(1,25,8,9,2,'#fff',INK,2);fo.my=16;fo.ms=.8;break;
 case'pig':fo.n=E(5,12,17,12,lt(f,.25),INK,3)+E(-1,12,3,4.5,dk(f,.5),X)+E(11,12,3,4.5,dk(f,.5),X);fo.my=34;fo.ms=.75;fo.y=-12;break;
 case'owl':h+=C(-13,-6,20,'#F0DDBB',INK,2.5)+C(23,-6,20,'#F0DDBB',INK,2.5);fo.sx=18;fo.cheek=0;fo.n=P('M-2,4 L12,4 L5,20Z','#F2A93B',INK,2.5);fo.my=26;fo.ms=.6;break;
 case'beakface':h+=P('M4,-22 C-20,-44 -44,-20 -34,8 C-24,36 32,36 42,8 C50,-20 26,-44 4,-22Z','#fff',X);fo.n=P('M-7,4 Q5,-3 17,4 Q5,18 -7,4Z','#F2A93B',INK,2.5);fo.my=22;fo.ms=.7;break;
 case'mask':h+=P('M-45,-14 C-20,-26 30,-26 45,-14 C48,8 30,14 5,2 C-20,14 -46,8 -45,-14Z','#4A4A5A',X)+E(5,20,20,14,'#fff',X);fo.n=E(5,11,7,5,'#2a2030',X);fo.my=24;fo.ms=.75;fo.cheek=0;fo.white=1;break;
 case'bill':fo.n=P('M-20,10 Q5,-2 34,10 Q38,20 26,20 Q5,16 -14,20 Q-24,18 -20,10Z','#F2A93B',INK,3);fo.y=-12;fo.my=32;fo.ms=.8;break;
 case'beak':fo.n=P('M-6,4 L18,10 L-6,18Z','#F2A93B',INK,2.5)+E(4,26,6,8,'#E5484D',INK,2.5);fo.y=-10;fo.mouth=0;break;
 case'pumpkin':h+=N('M-22,-36 Q-40,0 -22,37 M0,-41 V41 M22,-36 Q40,0 22,37',dk(f,.2),3);fo.cheek=0;fo.y=-8;break;
 case'dragon':h+=E(5,20,30,18,lt(f,.28),INK,2.5);fo.n=E(-4,11,2.6,3.4,dk(f,.6),X)+E(15,11,2.6,3.4,dk(f,.6),X);fo.y=-12;fo.my=32;fo.ms=.85;b+=P('M-8,-38 L2,-58 L12,-38Z','#F5873B');break;
 case'monkey':h+=P('M4,-16 C-18,-34 -38,-14 -28,4 C-36,30 46,30 38,4 C48,-14 26,-34 4,-16Z','#F0C79E',INK,2.5);fo.n=E(5,8,5,3,'#7a4a30',X);fo.my=18;break;
 case'trunk':fo.n=limb('M5,6 Q8,34 0,50 Q-4,62 -20,58',13,f)+N('M-3,26h14 M-5,38h13',d,2.5);fo.y=-10;fo.mouth=0;break;
 case'wide':h+=E(4,22,32,20,c.sp==='cow'?'#F7B7C2':l,INK,3);fo.n=E(-8,18,4,5,'#7b4650',X)+E(18,18,4,5,'#7b4650',X);fo.y=-12;fo.my=40;fo.ms=.7;break;
 case'hippo':h+=E(3,22,42,24,l,INK,3);fo.n=E(-12,12,4,5.5,dk(f,.5),X)+E(18,12,4,5.5,dk(f,.5),X)+R(-10,42,8,9,2,'#fff',INK,2)+R(10,42,8,9,2,'#fff',INK,2);fo.y=-16;fo.my=40;fo.ms=.9;break;
 case'walrus':fo.n=R(-10,24,10,30,5,'#fff',INK,3)+R(12,24,10,30,5,'#fff',INK,3)+E(-9,18,18,13,l,INK,3)+E(20,18,18,13,l,INK,3)+E(5,8,8,6,'#2a2030',X);fo.mouth=0;fo.y=-12;break;
 case'panda':h+=E(-13,-6,14,17,'#3A3644',X,0,20)+E(24,-6,14,17,'#3A3644',X,0,-20);fo.n=E(5,10,7,5,'#2a2030',X);fo.cheek=0;fo.white=1;fo.my=22;break;
 }
 var fc=face(ex,fo);
 if(fo.white)fc='<g>'+C(-11,fo.y,10,'#fff',X)+C(21,fo.y,10,'#fff',X)+'</g>'+fc;
 return b+h+(fo.n||'')+fc+t;
}

/* ---------- object people ---------- */
var TH={
 potato:{h:150,w:46,fy:-92,d:function(c){return P('M-40,-50 C-60,-100 -36,-150 4,-150 C48,-148 58,-96 44,-50 C34,-24 -28,-24 -40,-50Z',c||'#D2A467')+C(-26,-62,3,'#8d6538',X)+C(30,-118,3.5,'#8d6538',X)+C(20,-52,3,'#8d6538',X)+C(-24,-128,3,'#8d6538',X);}},
 sock:{h:190,w:30,fy:-136,d:function(c){c=col(c||'#fff');return P('M-28,-190 L28,-190 L30,-90 C32,-70 74,-70 76,-46 C76,-24 20,-26 -8,-30 C-34,-36 -30,-70 -28,-90Z',c)+R(-32,-196,64,20,7,'#E5484D')+P('M44,-66 C66,-64 76,-56 76,-44 C74,-32 58,-30 44,-29Z','#E5484D')+N('M-28,-166 h56','#3B82D6',7);}},
 pickle:{h:180,w:32,fy:-118,d:function(c){var o=P('M-30,-60 C-40,-120 -30,-182 4,-182 C38,-180 38,-110 32,-60 C26,-26 -22,-26 -30,-60Z',c||'#6DA544');[[-18,-150],[20,-160],[24,-78],[-20,-72],[6,-48],[-24,-96],[8,-170]].forEach(function(p){o+=C(p[0],p[1],3.6,'#4C7D2E',X);});return o;}},
 toilet:{h:170,w:48,fy:-122,legs:0,d:function(c){return R(-46,-170,94,92,12,c||'#F4F8FC')+R(-54,-182,110,18,8,'#DCE6F0')+R(34,-160,20,9,4,'#C9CFDB')+P('M-40,-34 L-28,0 L30,0 L42,-34Z','#E6EEF6')+P('M-56,-74 C-56,-24 58,-24 58,-74Z','#F4F8FC')+E(1,-74,58,13,'#DCE6F0');}},
 burrito:{h:170,w:42,fy:-100,d:function(c){return puff([[-20,-154,13],[0,-162,14],[20,-154,13]],'#6CBF4B')+C(-8,-150,8,'#E5484D')+C(14,-148,8,'#FFC93C')+P('M-42,-148 Q0,-132 44,-148 C48,-100 44,-50 30,-30 Q0,-16 -28,-30 C-46,-50 -46,-100 -42,-148Z',c||'#F0D6A2')+P('M-42,-70 Q0,-54 46,-76 L40,-44 Q34,-30 28,-28 Q0,-16 -28,-30 Q-40,-44 -42,-70Z','#D5DAE6');}},
 broccoli:{h:170,w:24,fs:.78,fy:-78,d:function(c){c=c||'#4FA34A';return P('M-22,-110 L-18,-30 Q0,-20 18,-30 L24,-110Z','#B9DB8A')+puff([[-40,-112,22],[40,-112,22],[-28,-138,24],[28,-138,24],[0,-148,27],[0,-116,24]],c);}},
 banana:{h:190,w:28,fy:-112,d:function(c){return P('M-14,-186 L2,-190 C8,-176 34,-150 34,-96 C34,-56 14,-28 -14,-22 C-26,-26 -22,-36 -16,-40 C-26,-80 -28,-140 -14,-186Z',c||'#FFD94A')+P('M-14,-186 L2,-190 L4,-178 L-12,-174Z','#7A5A2A')+N('M18,-140 Q28,-90 4,-44','#E0AE22',3);}},
 cloud:{h:110,w:56,fy:-62,legs:0,d:function(c){return puff([[-52,-44,28],[50,-44,30],[-24,-74,32],[22,-76,34],[0,-40,32]],c||'#fff')+R(-52,-54,104,32,12,c||'#fff',X);}},
 ghost:{h:160,w:42,fy:-112,legs:0,d:function(c){return O(.93,P('M-46,-10 C-52,-60 -50,-160 2,-160 C54,-160 52,-60 48,-10 L30,-24 L14,-6 L0,-24 L-16,-6 L-30,-24Z',c||'#F3F6FF'));}},
 star:{h:150,w:30,fy:-82,d:function(c){return star(0,-82,74,c||'yellow',INK,W,5,.58);}},
 book:{h:160,w:48,fy:-98,d:function(c){return R(-44,-160,98,128,6,'#fff')+N('M52,-146 V-38 M48,-150 V-36','#c9c3d6',2)+R(-52,-162,96,132,8,c||'red')+N('M-38,-160 V-32',dk(c||'red',.3),4);}},
 toast:{h:140,w:48,fy:-84,d:function(c){return P('M-44,-40 L-44,-96 C-66,-120 -40,-142 0,-140 C42,-142 66,-120 46,-96 L46,-40 Q0,-30 -44,-40Z',c||'#F3CE8B')+N('M-44,-40 L-44,-96 C-66,-120 -40,-142 0,-140 C42,-142 66,-120 46,-96 L46,-40 Q0,-30 -44,-40Z','#B9743A',5);}},
 tooth:{h:150,w:42,fy:-100,d:function(c){return P('M-44,-120 C-46,-156 -14,-148 0,-140 C16,-150 48,-156 46,-118 C46,-80 36,-30 22,-30 C12,-30 12,-62 0,-62 C-12,-62 -10,-30 -22,-30 C-36,-32 -44,-84 -44,-120Z',c||'#fff');}},
 dryer:{h:210,w:78,fy:-164,legs:0,d:function(c){return R(-80,-210,162,210,14,c||'#C6D2E6')+R(-80,-210,162,22,10,dk(c||'#C6D2E6',.15))+C(1,-78,56,'#8d93a8')+C(1,-78,43,'#2F3550')+P('M-34,-66 L-22,-46 L-10,-66 L2,-46 L14,-66 L26,-46 L36,-66 A43,43 0 0 0 -34,-66Z','#fff',INK,3);}},
 apple:{h:130,w:50,fy:-76,d:function(c){return P('M0,-122 C-62,-150 -66,-26 -14,-24 Q0,-32 14,-24 C66,-26 62,-150 0,-122Z',c||'red')+N('M0,-122 Q0,-140 12,-148',INK,6)+P('M6,-134 q20,-18 34,-4 q-14,16 -34,4Z','green');}},
 map:{h:170,w:50,fy:-104,d:function(c){return R(-46,-158,94,122,2,c||'#F3DDA6')+N('M-36,-62 Q-16,-46 4,-58 T38,-66','#E5484D',4)+N('M30,-58 l10,10 M40,-58 l-10,10','#E5484D',4)+P('M-34,-132 l8,-14 l8,14Z','#8CCB8C',INK,2)+P('M20,-132 l8,-14 l8,14Z','#8CCB8C',INK,2)+R(-58,-172,118,20,10,'#C98B52')+R(-58,-44,118,20,10,'#C98B52');}},
 skeleton:{h:215,w:30,fy:-172,mech:1,limb:'#F7F5EC',d:function(c){var o=R(-5,-130,12,96,5,'#F7F5EC');[-118,-102,-86].forEach(function(y,i){o+=R(-30+i*3,y,62-i*6,10,5,'#F7F5EC',INK,3);});return o+P('M-24,-50 Q0,-66 26,-50 L20,-32 Q0,-42 -18,-32Z','#F7F5EC')+P('M-44,-178 C-46,-226 52,-226 48,-178 C48,-160 38,-154 32,-150 L30,-134 H-24 L-26,-150 C-34,-154 -44,-160 -44,-178Z','#F7F5EC')+P('M1,-166 l5,-9 l5,9Z',INK,X);}},
 mummy:{h:200,w:36,fy:-158,mech:1,limb:'#EFE6CF',d:function(c){var k='#EFE6CF',o=P('M-36,-34 L-38,-116 Q0,-128 40,-116 L38,-34 Q0,-24 -36,-34Z',k)+E(0,-158,46,44,k);return o+N('M-37,-100 Q0,-84 39,-104 M-36,-78 Q0,-66 38,-82 M-36,-56 Q0,-44 38,-60 M-44,-178 Q0,-196 42,-180 M-40,-136 Q0,-122 42,-138 M-30,-192 Q6,-186 34,-190','#B7A67C',3)+R(-40,-172,84,27,10,'#C9A77A',INK,2.5)+P('M38,-50 q24,14 18,42 l-10,-2 q2,-20 -14,-28Z',k,INK,3);}},
 shadow:{h:250,w:46,fy:-190,legs:0,arms:0,noface:1,d:function(c){return O(.86,P('M-60,0 C-54,-60 -70,-120 -52,-170 C-46,-240 50,-250 54,-172 C74,-120 56,-60 66,0 C40,-12 30,6 10,-6 C-10,8 -30,-10 -60,0Z',c||'#15121F',X))+E(-14,-186,7,10,'#FFF3B0',X)+E(20,-186,7,10,'#FFF3B0',X);}},
 nessie:{h:290,w:60,fy:-238,legs:0,arms:0,d:function(c){c=col(c||'#4FA08A');return P('M-150,0 C-140,-60 -90,-60 -80,0Z',c)+P('M-60,0 C-50,-90 -40,-130 -38,-190 C-52,-206 -50,-276 6,-280 C66,-280 70,-212 40,-200 C34,-120 60,-70 78,0Z',c)+P('M-118,-46 l10,-20 l12,18Z M-34,-150 l-22,-8 l16,-16Z M-44,-108 l-22,-6 l16,-18Z','orange',INK,3)+E(8,-216,28,13,lt(c,.3),INK,2.5)+P('M-20,-274 l-8,-26 l20,18Z M26,-274 l14,-24 l2,28Z','#FBE6A2',INK,3);}},
 egg:{h:140,w:44,fy:-78,d:function(c){return P('M-46,-70 C-46,-110 -22,-142 2,-142 C28,-142 50,-110 48,-70 C46,-30 -44,-30 -46,-70Z',c||'#FFF3D6');}},
 door:{h:220,w:54,fy:-140,legs:0,d:function(c){return P('M-58,0 V-160 C-56,-220 58,-220 60,-160 V0Z',dk(c||'teal',.3))+P('M-46,0 V-156 C-44,-204 46,-204 48,-156 V0Z',c||'teal')+C(32,-84,6,'gold')+R(-30,-70,48,56,5,dk(c||'teal',.12),X);}},
 robot:{h:200,w:42,fy:-152,mech:1,d:function(c){c=col(c||'#8FB8DE');return N('M0,-194 V-212',INK,4)+C(0,-216,8,'#E5484D')+R(-46,-194,94,76,14,c)+R(-36,-178,74,46,10,'#E9F6FF',INK,3)+R(-54,-168,10,26,4,'#8d93a8')+R(46,-168,10,26,4,'#8d93a8')+R(-40,-112,82,72,12,c)+R(-26,-98,54,28,6,dk(c,.25),INK,3)+C(-14,-84,6,'#E5484D',X)+C(1,-84,6,'#FFC93C',X)+C(16,-84,6,'#4CAF6D',X);}},
 monster:{h:180,w:54,fy:-112,d:function(c){c=col(c||'#8C6BD8');return P('M-34,-160 q-20,-14 -18,-34 q20,4 32,24Z','#FBE6A2')+P('M34,-160 q20,-14 18,-34 q-20,4 -32,24Z','#FBE6A2')+P('M-58,-40 L-64,-64 L-54,-72 L-66,-94 L-52,-102 C-56,-150 -30,-176 2,-176 C34,-176 58,-150 54,-102 L68,-94 L56,-72 L66,-64 L60,-40 C40,-20 -38,-20 -58,-40Z',c)+E(4,-58,32,24,lt(c,.35),X);}},
 snowman:{h:190,w:34,fs:.72,fy:-162,legs:0,d:function(c){return C(0,-44,46,c||'#fff')+C(0,-108,35,'#fff')+C(0,-154,30,'#fff')+C(0,-112,4,INK,X)+C(0,-94,4,INK,X)+C(0,-54,4,INK,X)+R(-28,-132,58,13,6,'#E5484D')+P('M4,-146 L30,-140 L4,-136Z','orange',INK,2);}},
 octo:{h:150,w:48,fy:-98,legs:0,arms:0,d:function(c){c=col(c||'#E86A8A');var o='';[-58,-38,-16,16,38,58].forEach(function(x,i){o+=limb('M'+(x*.6)+',-46 Q'+(x*1.3)+',-30 '+(x*1.25)+',-8 q'+(x>0?10:-10)+',10 '+(x>0?18:-18)+',-2',13,c);});return o+P('M-50,-60 C-66,-156 66,-156 52,-60 C50,-34 -48,-34 -50,-60Z',c)+C(-28,-112,5,lt(c,.35),X)+C(-16,-121,4,lt(c,.35),X);}},
 moon:{h:150,w:58,fy:-76,legs:0,arms:0,d:function(c){return C(0,-75,74,c||'#FFF0B8')+C(-38,-114,10,'#F0DB90',X)+C(44,-44,13,'#F0DB90',X)+C(38,-112,7,'#F0DB90',X)+C(-44,-38,7,'#F0DB90',X);}},
 sun:{h:150,w:58,fy:-76,legs:0,arms:0,d:function(c){return star(0,-75,92,'#F5A63B',INK,W,14,.78)+C(0,-75,58,c||'#FFD94A');}},
 whale:{h:230,w:120,fy:-96,fs:1.25,legs:0,arms:0,d:function(c){c=col(c||'#5F86C9');return P('M110,-70 C150,-90 160,-150 150,-176 Q176,-160 184,-168 Q200,-190 222,-186 C214,-150 196,-60 120,-22Z',c)+P('M-140,-70 C-140,-190 110,-200 130,-70 C130,-6 60,0 0,0 C-70,0 -140,-10 -140,-70Z',c)+P('M-136,-50 C-90,-20 60,-16 124,-50 C110,-4 50,0 0,0 C-70,0 -126,-10 -136,-50Z','#DCE9F7',INK,3)+P('M-60,-22 q-6,34 -40,40 q-6,-26 14,-46Z',dk(c,.12))+N('M0,-172 q0,-26 -22,-34 M0,-172 q0,-26 22,-34','#BFE6F8',8);}},
 wand:{h:200,w:10,fy:-150,legs:0,arms:0,d:function(c){return limb('M0,-4 Q-10,-60 0,-120',13,c||'#9A6B4B')+star(0,-152,48,'yellow',INK,W,5,.62);}},
 meatball:{h:110,w:50,fy:-64,d:function(c){var o=C(0,-62,48,c||'#A85B38');[[-24,-90],[20,-96],[30,-44],[-28,-40],[2,-28]].forEach(function(p){o+=E(p[0],p[1],6,4,'#84401F',X);});return o+P('M-44,-82 C-30,-120 34,-120 46,-82 C36,-74 30,-90 20,-80 C10,-70 2,-88 -10,-78 C-22,-70 -30,-88 -44,-82Z','#E5484D');}},
 pants:{h:160,w:42,fy:-112,legs:0,d:function(c){c=col(c||'#4A7FC1');return P('M-42,-150 H44 L52,0 H12 L2,-80 L-10,0 H-50Z',c)+R(-44,-156,90,18,5,dk(c,.2))+C(1,-147,4,'gold',X)+N('M-50,-12h38 M14,-12h36',lt(c,.4),4);}},
 flame:{h:140,w:36,fy:-54,legs:0,d:function(c){return P('M-38,-36 C-56,-80 -18,-94 -20,-136 C8,-120 14,-100 16,-88 C24,-94 26,-102 26,-108 C52,-80 52,-50 40,-32 C24,-8 -24,-8 -38,-36Z','#F5873B')+P('M-22,-30 C-30,-62 -4,-70 0,-96 C22,-74 32,-50 22,-28 C12,-12 -14,-12 -22,-30Z','#FFD94A',X);}},
 umbrella:{h:190,w:10,fy:-142,legs:0,arms:0,d:function(c){c=col(c||'purple');return N('M0,-110 V-20 q0,18 16,16 q10,-2 10,-12',INK,11)+N('M0,-110 V-20 q0,18 16,16 q10,-2 10,-12','#D9B382',5)+P('M-78,-104 C-76,-200 78,-200 80,-104 Q66,-118 52,-104 Q40,-118 26,-104 Q12,-118 0,-104 Q-14,-118 -26,-104 Q-40,-118 -52,-104 Q-64,-118 -78,-104Z',c);}}
};
function thing(c,pose,ex,item){var t=TH[c.th],po=POSE[pose]||POSE.stand,o='',skin=c.limb||t.limb||(t.mech?'#8d93a8':INK),th=t.mech?9:5;
 var drop=po[2]==='sit'?-4:0;
 if(c.cape)o+=P('M-18,'+(-t.h*.62)+' C-64,'+(-t.h*.4)+' -74,-30 -66,-10 Q-36,-22 0,-8 Q36,-22 66,-10 C74,-30 64,'+(-t.h*.4)+' 18,'+(-t.h*.62)+'Z',c.cape);
 if(c.wings)o+=wings(c.wings,-t.h*.5);
 if(t.legs!==0){var l=LEG[po[2]]||LEG.stand;for(var i=0;i<2;i++){var sx=(i?1:-1)*t.w*.4;var fy=-4+(l[i][3]||0)*.6;o+=N('M'+sx+',-34 Q'+(sx+l[i][0]*.8)+',-18 '+(sx+l[i][2]*.7)+','+fy,INK,th+(t.mech?7:0))+(t.mech?N('M'+sx+',-34 Q'+(sx+l[i][0]*.8)+',-18 '+(sx+l[i][2]*.7)+','+fy,skin,th):'')+E(sx+l[i][2]*.7+5,fy+2,12,6.5,c.shoe||'#E5484D');}}
 var arms='',hands=[];
 if(t.arms!==0)for(i=0;i<2;i++){var A=ARM[po[i]],m=i?1:-1,ax=m*(t.w),ay=-t.h*.48,hx=ax+m*A[2]*.8,hy=ay+A[3]*.8;hands[i]=[hx,hy];arms+=N('M'+ax+','+ay+' Q'+(ax+m*A[0]*.8)+','+(ay+A[1]*.8)+' '+hx+','+hy,INK,th+(t.mech?7:0))+(t.mech?N('M'+ax+','+ay+' Q'+(ax+m*A[0]*.8)+','+(ay+A[1]*.8)+' '+hx+','+hy,skin,th):'')+C(hx,hy,8,c.glove||'#fff',INK,3);}
 var fo={y:t.fy,s:c.fs||t.fs||1,dx:c.th==='sock'?2:4,lid:'#ddd',my:17};
 var body=t.d(c.col)+(t.noface?'':face(ex,fo));
 if(c.stache)body+=G(4,t.fy+11,1,P('M0,2 q-14,-8 -26,4 q12,10 26,0 q14,10 28,0 q-14,-12 -28,-4Z',c.stache,INK,2.5));
 if(c.glasses)body+=C(-12,t.fy,14,'#fff',INK,3.4).replace(/fill="[^"]*"/,'fill="none"')+C(20,t.fy,14,'#fff',INK,3.4).replace(/fill="[^"]*"/,'fill="none"');
 if(c.mask)body+='<g transform="translate(-1 '+t.fy+') scale(.8)"><path d="M-46,-12 Q0,-22 48,-12 Q50,12 30,14 Q14,14 5,4 Q-6,14 -22,14 Q-46,12 -46,-12Z M-15,0 m-11,0 a11,11 0 1 0 22,0 a11,11 0 1 0 -22,0 M26,0 m-11,0 a11,11 0 1 0 22,0 a11,11 0 1 0 -22,0" fill-rule="evenodd" fill="'+col(c.mask)+'"'+st(INK,3)+'/></g>';
 if(c.tie)body+=P('M2,'+(t.fy+40)+' l7,8 l-3,4 l5,20 l-8,9 l-8,-9 l5,-20 l-3,-4Z',c.tie,INK,2.5);
 if(c.hat)body+=G(0,-t.h+32,.95,hat(c.hat,c.hatc));
 o+=body+arms;
 if(item)o+=G((hands[1]||[40,-60])[0],(hands[1]||[40,-60])[1],item[1]||.5,prop(item[0],item[2]),item[3]||0);
 return {svg:o,hy:-t.h,hx:0};}

/* ---------- four-legged friends (facing right) ---------- */
function quad(c,pose,ex){var k=c.q,f=col(c.fur||{horse:'#B9784C',unicorn:'#FFFFFF',pup:'#E0A868',kitty:'#8D8FA6',lamb:'#FFFFFF',bigdragon:'#4FA3A5',moo:'#FFFFFF',dino:'#7CC46A',lizard:'#8CC46A'}[k]),o='',run=pose==='run'||pose==='fly'||pose==='jump',h='',hx=70,hy=-118;
 var small=k==='pup'||k==='kitty',legL=small?26:k==='lamb'?34:52,by=-(legL+34),lw=small?13:17;
 if(small||k==='lamb'){hx=58;hy=by-34;}
 if(c.wings)o+=wings(c.wings,by-10);
 [[-42,0],[-26,1],[30,1],[46,0]].forEach(function(l,i){var dx=run?(i<2?-22:24):0;o+=limb('M'+l[0]+','+(by+14)+' L'+(l[0]+dx)+',-7',lw,l[1]?dk(f,.14):f)+(k==='lamb'||small?'':R(l[0]+dx-lw/2-1,-11,lw+2,11,3,k==='unicorn'?'gold':'#4a3a3a'));});
 if(k==='pup')o+=limb('M-54,'+(by-4)+' Q-80,'+(by-16)+' -76,'+(by-42),10,f);
 if(k==='kitty')o+=limb('M-54,'+(by)+' Q-88,'+(by+4)+' -82,'+(by-50),9,f);
 if(k==='horse'||k==='unicorn')o+=P('M-54,'+(by-16)+' C-96,'+(by-20)+' -100,'+(by+30)+' -86,'+(by+52)+' C-78,'+(by+30)+' -66,'+(by+16)+' -54,'+(by+4)+'Z',c.mane||(k==='unicorn'?'lilac':'#5c3a28'));
 if(k==='bigdragon'||k==='dino'||k==='lizard')o+=P('M-40,'+(by-20)+' C-80,'+(by-10)+' -110,'+(by+10)+' -140,'+(by-16)+' C-124,'+(by+40)+' -70,'+(by+46)+' -36,'+(by+22)+'Z',f);
 if(k==='lamb')o+=puff([[-44,by,24],[-26,by-20,24],[0,by-26,26],[26,by-20,24],[44,by,24],[24,by+14,22],[-4,by+16,24],[-28,by+14,22]],f)+E(0,by-2,46,24,f,X);
 else o+=E(0,by,60,small?28:36,f);
 if(k==='moo')o+=P('M-30,'+(by-30)+' q24,-6 26,14 q-10,20 -30,8Z','#4A4453',X)+E(26,by+10,16,12,'#4A4453',X);
 if(k==='bigdragon'||k==='dino')for(var i=0;i<5;i++)o+=P('M'+(-48+i*20)+','+(by-26-(2-Math.abs(2-i))*5)+' l10,-20 l10,18Z','#F5873B');
 if(!small&&k!=='lamb'){o+=P('M22,'+(by-22)+' L'+(hx-22)+','+(hy+6)+' L'+(hx+20)+','+(hy+22)+' L56,'+(by+10)+'Z',f)+P('M24,'+(by-14)+' L'+(hx-18)+','+(hy+14)+' L'+(hx+12)+','+(hy+24)+' L50,'+(by+10)+'Z',f,X);}
 if(k==='horse'||k==='unicorn'){var mn=c.mane||(k==='unicorn'?'lilac':'#5c3a28');
  h=P('M-16,-24 L-20,-52 L-2,-34Z',f)+P('M-28,-6 C-28,-36 4,-40 16,-28 C38,-14 54,0 50,16 C46,30 24,28 10,20 C-12,22 -28,14 -28,-6Z',f)+E(40,12,3,4,dk(f,.4),X)+P('M-6,-36 C-34,-44 -46,-10 -44,20 C-40,44 -56,56 -60,64 C-34,62 -22,38 -26,10 C-26,-8 -18,-18 -2,-24Z',mn);
  if(k==='unicorn'||c.horn)h+=c.horn==='bent'?P('M2,-34 L10,-66 L-8,-84 L26,-70 L18,-32Z','gold'):P('M2,-34 L18,-84 L18,-30Z','gold');
  h+=qface(ex,6,-8,38,18);}
 else if(k==='pup'||k==='kitty'||k==='moo'){var sp={pup:'dog',kitty:'cat',moo:'cow'}[k];h=G(0,0,small?.78:.86,animalHead({sp:sp,fur:f},ex,SP[sp]));}
 else if(k==='lamb')h=G(4,6,.74,animalHead({sp:'sheep',fur:c.face||'#F6EBDD'},ex,SP.sheep));
 else h=G(4,0,k==='bigdragon'?1:.9,animalHead({sp:'dragon',fur:f},ex,k==='lizard'?{ear:'',mz:'none'}:SP.dragon));
 if(c.hat)h+=G(4,2,.8,hat(c.hat,c.hatc));
 if(k==='bigdragon'&&!c.wings)o+=G(0,0,1,P('M-10,'+(by-20)+' C-30,'+(by-90)+' -70,'+(by-100)+' -104,'+(by-84)+' C-88,'+(by-66)+' -90,'+(by-52)+' -94,'+(by-40)+' C-74,'+(by-44)+' -64,'+(by-34)+' -60,'+(by-22)+' C-46,'+(by-30)+' -30,'+(by-24)+' -22,'+(by-8)+'Z','#FFB65C'));
 o+=G(hx,hy,1,h);
 return {svg:o,hy:hy-40,hx:hx};}
function qface(ex,x,y,mx,my){var f=EX[ex]||EX.happy;return '<g transform="translate('+x+' '+y+')">'+eyes(f[0],0,0,.95).slice(0)+'</g>'+G(mx-4,my-4,.55,mouth(f[1],0,1));}

/* ---------- props (centered on 0,0, about 100 wide) ---------- */
var PR={
 scarf:function(c){c=c||'pink';var d='M-110,10 Q-60,-50 0,0 T110,-10';return N(d,INK,26)+N(d,col(c),18)+'<path d="'+d+'" fill="none" stroke="'+lt(c,.5)+'" stroke-width="18" stroke-dasharray="12 20"/>';},
 bat:function(c){return P('M0,-10 L-7,-24 L-10,-10 C-30,-34 -56,-30 -72,-14 C-58,-14 -52,-4 -52,6 C-42,-2 -32,0 -28,10 C-20,2 -10,6 0,20 C10,6 20,2 28,10 C32,0 42,-2 52,6 C52,-4 58,-14 72,-14 C56,-30 30,-34 10,-10 L7,-24Z',c||'#4A3A66')+C(-5,-3,2.6,'yellow',X)+C(6,-3,2.6,'yellow',X);},
 tomb:function(t){return P('M-42,0 V-70 C-42,-112 42,-112 42,-70 V0Z','#A3AAB8')+N('M-22,-66 H22 M-16,-50 H16','#6f7789',4)+P('M-52,0 q6,-16 14,-4 q6,-18 16,0Z','#4f7d57',INK,3);},
 jack:function(){return PR.pumpkin()+P('M-28,-6 l12,-14 l6,14Z M10,-6 l6,-14 l12,14Z M-28,12 q28,10 56,0 q-8,20 -28,20 q-20,0 -28,-20Z','#FFE27A',INK,3);},
 eyes:function(c){return E(-14,0,10,13,c||'#FFE88A',X)+E(14,0,10,13,c||'#FFE88A',X)+E(-12,2,3.5,7,INK,X)+E(12,2,3.5,7,INK,X);},
 web:function(c){var s=c||'#D9DEE8';return N('M0,0 L130,20 M0,0 L96,88 M0,0 L20,130',s,2.5)+N('M44,7 Q38,24 32,30 Q20,36 7,44 M84,13 Q74,42 62,57 Q40,72 13,86 M120,18 Q108,60 90,82 Q60,106 18,122',s,2.5);},
 crow:function(){return P('M-24,6 C-22,-20 14,-26 22,-10 L40,-4 L22,2 C18,22 -4,24 -14,16 L-46,26Z','#2C2A3A')+C(14,-8,3,'yellow',X)+N('M-2,20 v14 M8,18 v16',INK,3);},
 frame:function(c){return R(-44,-54,88,108,5,'gold')+R(-34,-44,68,88,2,c||'#5b5468',INK,3);},
 photo:function(c){var xs=c?[-32,-16,0,16,32]:[-28,-10,10,28];return R(-50,-42,100,84,3,'#fff')+R(-42,-34,84,60,1,'#B9A98A',INK,2)+xs.map(function(x,i){var f=c&&i===2?'#E4F0FA':'#6e5d48';return C(x,-10,7,f,X)+P('M'+(x-9)+',25 q0,-27 9,-27 q9,0 9,27Z',f,X);}).join('');},
 gate:function(){var o='';for(var i=-3;i<=3;i++)o+=N('M'+(i*26)+',0 V-130',INK,6)+P('M'+(i*26-6)+',-128 l6,-16 l6,16Z',INK,X);return o+N('M-82,-30H82 M-82,-100H82',INK,6)+R(-104,-150,22,150,2,'#8d93a8')+R(82,-150,22,150,2,'#8d93a8');},
 elevator:function(c){return R(-90,-230,180,230,4,'#6b4a2e')+R(-74,-210,148,210,2,c||'#FFE9A8')+N('M-50,-210V0 M-25,-210V0 M0,-210V0 M25,-210V0 M50,-210V0 M-74,-140H74 M-74,-70H74','#C79A3A',4)+P('M-40,-236 a40,40 0 0 1 80,0Z','gold')+N('M0,-238 L22,-262',INK,5);},
 bell:function(){return P('M-28,16 C-28,-28 28,-28 28,16Z','gold')+R(-36,14,72,10,4,'#5b5468')+C(0,-22,6,'gold');},
 corn:function(){return N('M0,0 C4,-60 -4,-110 0,-150','#6b8a3a',9)+P('M0,-40 C-40,-60 -50,-100 -54,-116 C-30,-104 -6,-80 0,-56Z M0,-70 C40,-90 46,-130 50,-146 C28,-134 6,-110 0,-86Z','#7fa145',INK,3)+E(8,-106,10,24,'yellow',INK,3,14);},
 cross:function(){return R(-7,-210,14,210,2,'#8A6A4F')+R(-90,-160,180,13,2,'#8A6A4F');},
 mirror:function(c){return E(0,-90,56,86,'gold')+E(0,-90,44,74,c||'#BFD5E4',INK,3)+N('M-22,-120 L4,-146 M-20,-96 L22,-138','#fff',5);},
 wheelchair:function(c){return N('M-34,-120 V-44 H34 V-20 M-44,-118 H-30',INK,11)+N('M-34,-120 V-44 H34 V-20 M-44,-118 H-30',c||'#3B82D6',5)+C(-12,-36,36,'none',INK,8).replace(/fill="[^"]*"/,'fill="none"')+N('M-12,-70V-2 M-46,-36H22',"#8d93a8",3)+C(36,-10,10,'#5b5468')+N('M34,-18 h16',INK,6);},
 cardrocket:function(c){return P('M-96,-20 V-76 L60,-86 Q110,-60 120,-36 L112,-20Z',c||'#D9B382')+P('M-96,-72 L-140,-112 L-132,-44 L-96,-30Z','red')+star(-40,-50,15,'yellow',INK,2.5)+N('M-10,-62 h56 M-10,-46 h70','#a9713a',3)+C(-62,-14,18,'#3a3644')+C(66,-14,18,'#3a3644')+C(-62,-14,7,'silver')+C(66,-14,7,'silver');},
 cardcar:function(c){return P('M-90,-20 V-66 H-50 L-34,-96 H24 L42,-66 H92 V-20Z',c||'#D9B382')+R(-26,-88,44,22,2,'#CFEFFF')+C(-52,-14,18,'#3a3644')+C(54,-14,18,'#3a3644')+C(-52,-14,7,'silver')+C(54,-14,7,'silver');},
 tallsand:function(){var o='',cs=['#E6B36A','#4CAF6D','#E5484D','#FFD469','#F7A8B8','#8B4A2B'];for(var i=0;i<20;i++)o+=R(-60+((i*37)%13)-6,-22-i*20,120,18,8,cs[i%6],INK,3);return o;},
 medicine:function(){return PR.bandage();},
 watch:function(){return N('M0,-26 Q20,-60 54,-50','gold',4)+C(0,0,26,'gold')+C(0,0,19,'#fff',INK,3)+N('M0,0V-12 M0,0L9,4',INK,3);},
 ring:function(c){return C(0,8,20,'none','#F2B632',8).replace(/fill="[^"]*"/,'fill="none"')+G(0,-18,.42,PR.gem(c||'teal'));},
 cheese:function(){return P('M-54,22 V-10 L40,-36 Q56,-20 54,22Z','#FFD45C')+C(-20,6,8,'#E0A92E',INK,2.5)+C(18,-6,10,'#E0A92E',INK,2.5)+C(34,12,5,'#E0A92E',INK,2.5);},
 leash:function(c){return N('M-90,-30 Q0,40 90,0',c||'red',6);},
 ladder:function(){var o=N('M-22,90 V-90 M22,90 V-90',INK,11)+N('M-22,90 V-90 M22,90 V-90','#D9B382',5);for(var i=-80;i<90;i+=26)o+=N('M-22,'+i+' H22',INK,10)+N('M-20,'+i+' H20','#D9B382',5);return o;},
 staff:function(){return limb('M0,80 V-60 q0,-30 22,-28 q22,4 14,26',7,'#B9784C');},
 hollow:function(){var w='#8F7BC4',r='#5A3F9A',y='#FFE88A',o=puff([[-120,-90,62],[-40,-120,74],[50,-116,78],[130,-84,60],[0,-70,60]],'#D9DDF8')+R(-130,-96,260,50,20,'#D9DDF8',X)+R(-90,-56,180,90,0,w);[[-100,60,120],[-22,44,170],[56,44,110]].forEach(function(t){o+=R(t[0],-56,t[1],t[2]+56,0,w)+P('M'+(t[0]-10)+','+t[2]+' H'+(t[0]+t[1]+10)+' L'+(t[0]+t[1]/2)+','+(t[2]+64)+'Z',r);});[[-84,-20],[-84,30],[-84,76],[-8,0],[-8,50],[-8,100],[70,-16],[70,34],[-46,-10],[34,-10]].forEach(function(p){o+=R(p[0],p[1],15,24,7,y,INK,2.5);});return o;},
 eiffel:function(c){c=c||'#8A7BA8';return P('M-14,-250 L-6,-290 H6 L14,-250 C20,-130 40,-50 90,0 H50 C40,-36 20,-50 0,-50 C-20,-50 -40,-36 -50,0 H-90 C-40,-50 -20,-130 -14,-250Z',c)+R(-34,-130,68,12,2,c)+R(-58,-66,116,13,2,c)+N('M0,-290V-320',INK,5)+N('M-20,-118 L26,-68 M20,-118 L-26,-68',INK,3);},
 ball:function(c){return C(0,0,26,c||'red')+N('M-25,-6 Q0,8 25,-6 M-8,-25 Q6,0 -8,25','#fff',5);},
 soccer:function(){return C(0,0,26,'#fff')+star(0,0,13,INK,X,0,5,.8)+N('M0,-13V-26 M12,-4L25,-8 M8,10L15,21 M-8,10L-15,21 M-12,-4L-25,-8',INK,3);},
 cake:function(c){return R(-46,-10,92,46,8,c||'pink')+P('M-46,2 q11,14 23,0 q11,14 23,0 q11,14 23,0 q11,14 23,0 V-8 Q0,-18 -46,-8Z','#fff')+[-24,0,24].map(function(x){return R(x-4,-34,8,24,3,'sky',INK,2.5)+P('M'+x+',-50 q9,10 0,16 q-9,-6 0,-16Z','orange',INK,2);}).join('');},
 cupcake:function(c){return P('M-24,2 L-16,34 H16 L24,2Z','#F5B56B')+puff([[-14,-6,15],[14,-6,15],[0,-20,16]],c||'pink')+C(0,-38,6,'red');},
 pizza:function(){return P('M-40,-28 Q0,-46 40,-28 L0,48Z','#FFD469')+N('M-40,-28 Q0,-46 40,-28','#C77C3A',13)+C(-12,-10,7,'red',INK,2.5)+C(13,-6,7,'red',INK,2.5)+C(0,16,6,'red',INK,2.5);},
 sandwich:function(){return P('M-44,-6 Q0,-50 44,-6Z','#E6B36A')+N('M-46,0 q12,12 23,0 q12,12 23,0 q12,12 23,0 q12,12 23,0',"#4CAF6D",8)+R(-44,8,88,9,3,'red',INK,3)+R(-44,18,88,14,6,'#E6B36A');},
 icecream:function(c){return P('M-20,-4 L0,50 L20,-4Z','#E6B36A')+N('M-12,8 L8,24 M12,6 L-6,28','#B9743A',2.5)+C(0,-18,23,c||'pink')+C(0,-44,7,'red');},
 popsicle:function(c){return R(-5,20,10,26,4,'#E6C08A')+P('M-18,24 V-22 Q0,-52 18,-22 V24Z',c||'red');},
 apple:function(c){return P('M0,-16 C-34,-34 -38,30 -8,30 Q0,26 8,30 C38,30 34,-34 0,-16Z',c||'red')+N('M0,-16 Q0,-28 8,-32',INK,4)+P('M4,-24 q14,-12 22,-2 q-10,10 -22,2Z','green',INK,2.5);},
 carrot:function(){return P('M-12,-20 L14,-20 L2,40Z','orange')+P('M-4,-20 q-16,-20 -6,-26 q8,6 8,14 q2,-18 12,-16 q4,14 -4,28Z','green',INK,3);},
 cookie:function(){return C(0,0,26,'#D9A05B')+[[-8,-10],[10,-6],[-4,8],[12,10],[-14,2]].map(function(p){return C(p[0],p[1],4,'#6b3f22',X);}).join('');},
 donut:function(c){return C(0,0,28,'#E6B36A')+C(0,-1,23,c||'pink',X)+C(0,0,9,'#fff')+N('M-16,-8 l4,4 M12,-14 l4,-3 M14,8 l-4,4 M-10,14 l-5,0','#FFC93C',4);},
 lemon:function(){return E(0,0,28,20,'yellow',INK,W,-15)+C(27,-7,4,'yellow');},
 lemonade:function(c){return P('M-26,-34 L-18,38 H18 L26,-34Z','#F1FBFF')+P('M-23,-14 L-18,36 H18 L23,-14Z',c||'#FFE066',X)+N('M-26,-34 L-18,38 H18 L26,-34Z',INK)+N('M6,10 L22,-54','#E5484D',6)+C(-4,2,7,'#fff',X);},
 lemonstand:function(){return R(-96,-10,192,80,6,'#FFD94A')+R(-104,-20,208,18,6,'#C98B52')+R(-96,-240,10,224,2,'#C98B52')+R(86,-240,10,224,2,'#C98B52')+P('M-108,-262 H108 V-228 q-18,18 -36,0 q-18,18 -36,0 q-18,18 -36,0 q-18,18 -36,0 q-18,18 -36,0 q-18,18 -36,0Z','#E5484D')+T(0,44,'LEMONADE',29,'#2b2233');},
 spaghetti:function(){return E(0,20,62,16,'#fff')+puff([[-28,2,16],[28,2,16],[-10,-8,18],[12,-8,18]],'#FFDC7A')+N('M-34,6 q16,-22 34,-4 t34,-2 M-20,-10 q20,-12 40,4','#D9A23B',3)+P('M-22,-12 Q0,-36 24,-12 Q10,-2 0,-8 Q-12,0 -22,-12Z','#E5484D',INK,3);},
 meatball:function(){return C(0,0,22,'#A85B38')+C(-8,-7,3,'#84401F',X)+C(8,5,3,'#84401F',X);},
 burger:function(){return P('M-36,-4 C-36,-40 36,-40 36,-4Z','#E6A95A')+R(-40,-4,80,10,5,'green',INK,3)+R(-38,6,76,13,6,'#8B4A2B',INK,3)+R(-36,19,72,15,7,'#E6A95A');},
 milk:function(){return P('M-20,-20 L0,-44 L20,-20 V36 H-20Z','#fff')+R(-20,-2,40,20,0,'sky',INK,3);},
 soda:function(c){return R(-20,-32,40,66,8,c||'red')+N('M-20,-4 q20,-16 40,4','#fff',7)+E(0,-32,18,5,'silver',INK,3);},
 lunchbox:function(c){return N('M-16,-26 q0,-18 16,-18 q16,0 16,18',INK,6)+R(-40,-26,80,56,10,c||'teal')+R(-8,-4,16,12,3,'yellow',INK,3);},
 dumplings:function(){return E(0,22,62,13,'#9AD4F5')+[-34,0,34].map(function(x){return P('M'+(x-22)+',16 Q'+x+',-32 '+(x+22)+',16 Q'+x+',24 '+(x-22)+',16Z','#FFF0D2')+N('M'+(x-8)+',-2 l4,8 M'+(x+2)+',-5 l0,9 M'+(x+11)+',-1 l-4,8','#D9B382',3);}).join('');},
 pancakes:function(){return E(0,30,56,12,'#fff')+[20,8,-4].map(function(y){return E(0,y,44,12,'#E8B162');}).join('')+P('M-22,-8 Q0,-18 24,-8 Q28,6 18,10 Q10,0 0,2 Q-16,6 -22,-8Z','#9A5A24',X)+R(-9,-16,18,12,3,'#FFE88A',INK,2.5);},
 soup:function(){return P('M-46,-4 C-44,44 44,44 46,-4Z','teal')+E(0,-4,46,12,'#F5A04B')+N('M-16,-24 q-8,-12 0,-22 M14,-24 q-8,-12 0,-22','#fff',5);},
 wand:function(c){return limb('M-4,40 L10,-22',7,'#8B5A3C')+star(13,-34,20,c||'yellow');},
 broom:function(){return limb('M0,-60 L0,20',7,'#B9784C')+P('M-10,18 H10 L26,64 Q0,72 -26,64Z','gold')+N('M-10,28h20',"#E5484D",5);},
 cauldron:function(c){return puff([[-26,-26,12],[-4,-34,15],[20,-26,12]],c||'lime')+E(0,-18,50,12,'#4A4453')+P('M-50,-16 C-66,46 66,46 50,-16 Q0,2 -50,-16Z','#4A4453')+N('M-34,36 l-6,14 M34,36 l6,14',INK,7)+N('M-34,0 q-4,16 6,26','#7d778c',5);},
 potion:function(c){return P('M-10,-36 V-14 C-40,0 -36,40 0,40 C36,40 40,0 10,-14 V-36Z','#EAF8FF')+P('M-28,8 C-32,32 -14,37 0,37 C14,37 32,32 28,8 Q14,16 0,8 Q-14,0 -28,8Z',c||'purple',X)+N('M-10,-36 V-14 C-40,0 -36,40 0,40 C36,40 40,0 10,-14 V-36Z',INK)+R(-13,-48,26,14,4,'#B9784C')+C(-8,20,4,'#fff',X)+C(8,26,3,'#fff',X);},
 book:function(c){return R(-24,-32,52,66,4,'#fff')+R(-30,-34,52,68,5,c||'red')+N('M-20,-34 V34',dk(c||'red',.3),3)+R(-10,-20,24,12,2,lt(c||'red',.6),X);},
 openbook:function(c){return P('M0,-18 C-16,-34 -44,-32 -60,-24 V26 C-44,18 -16,18 0,30 C16,18 44,18 60,26 V-24 C44,-32 16,-34 0,-18Z',c||'#fff')+N('M0,-18 V30 M-48,-12 q20,-6 36,2 M-48,0 q20,-6 36,2 M48,-12 q-20,-6 -36,2 M48,0 q-20,-6 -36,2','#8d86a0',3);},
 books:function(){return R(-44,18,88,18,4,'blue')+R(-36,0,78,18,4,'red')+R(-42,-18,76,18,4,'green')+R(-30,-34,64,16,4,'yellow');},
 paper:function(c){return R(-30,-38,60,76,3,c||'#fff',INK,3)+N('M-20,-22h40 M-20,-8h40 M-20,6h40 M-20,20h24','#9aa3c0',3);},
 map:function(){return P('M-50,-30 L-16,-40 L16,-28 L50,-40 V30 L16,42 L-16,30 L-50,42Z','#F3DDA6')+N('M-16,-40 V30 M16,-28 V42','#C79E55',3)+N('M-38,20 Q-20,-10 0,8 T32,-10','#E5484D',4)+N('M26,-20 l14,14 M40,-20 l-14,14','#E5484D',5);},
 envelope:function(c){return R(-40,-26,80,54,4,c||'#fff')+N('M-40,-24 L0,8 L40,-24',INK,3.5)+C(0,8,9,'red',INK,2.5);},
 crown:function(){return G(0,56,1,hat('crown'));},
 trophy:function(){return N('M-26,-24 q-26,0 -14,24 q6,8 18,6 M26,-24 q26,0 14,24 q-6,8 -18,6',INK,6)+P('M-28,-38 H28 C28,8 14,18 0,18 C-14,18 -28,8 -28,-38Z','gold')+R(-6,18,12,14,0,'gold')+R(-24,32,48,12,4,'#8B5A3C')+star(0,-12,12,'#fff',X);},
 medal:function(c){return P('M-20,-50 L-4,-8 H8 L22,-50 L8,-50 L1,-28 L-6,-50Z',c||'blue')+C(1,12,24,'gold')+star(1,12,13,'#fff',X);},
 gem:function(c){return P('M-34,-14 L-18,-34 H18 L34,-14 L0,36Z',c||'teal')+N('M-34,-14 H34 M-12,-14 L0,36 L12,-14 L0,-34 L-12,-14',dk(c||'teal',.3),3);},
 chest:function(){return P('M-54,-10 C-54,-52 54,-52 54,-10Z','#A9683A')+R(-54,-10,108,52,5,'#A9683A')+R(-54,-14,108,11,0,'gold',INK,3)+R(-11,-18,22,24,4,'gold')+C(0,-8,4,INK,X);},
 chestopen:function(){return P('M-54,-20 L-46,-62 Q0,-82 46,-62 L54,-20Z','#7A4A28')+puff([[-28,-18,14],[0,-24,16],[28,-18,14]],'gold')+R(-54,-12,108,52,5,'#A9683A')+R(-11,-16,22,20,4,'gold');},
 key:function(){return C(-26,0,18,'gold')+C(-26,0,7,'#fff',INK,3)+R(-8,-5,50,10,2,'gold')+R(24,4,7,14,1,'gold',INK,3)+R(36,4,7,10,1,'gold',INK,3);},
 lantern:function(c){return N('M-16,-34 q16,-26 32,0',INK,5)+R(-22,-36,44,11,4,'#5b5468')+R(-20,-25,40,52,8,c||'#FFE88A')+P('M0,-12 q14,14 0,28 q-14,-14 0,-28Z','orange',X)+R(-24,26,48,11,4,'#5b5468');},
 candle:function(){return R(-10,-16,20,48,4,'#fff')+P('M0,-46 q16,16 0,28 q-16,-12 0,-28Z','orange',INK,3);},
 umbrella:function(c){return G(0,60,.7,TH.umbrella.d(c));},
 kite:function(c){return N('M0,50 Q24,80 -6,104 T10,150',INK,3)+P('M0,-56 L38,0 L0,52 L-38,0Z',c||'red')+P('M0,-56 L38,0 H0Z',lt(c||'red',.5),X)+P('M0,52 L-38,0 H0Z',lt(c||'red',.5),X)+N('M0,-56 V52 M-38,0 H38',INK,3);},
 balloon:function(c){return N('M0,36 Q12,64 -4,96',INK,2.5)+P('M0,36 l-8,10 h16Z',c||'red')+E(0,0,30,37,c||'red')+E(-10,-14,6,10,'#fff',X,0,20);},
 hotair:function(c){return N('M-36,38 L-20,86 M36,38 L20,86',INK,3)+P('M-72,-34 C-72,-122 72,-122 72,-34 C66,10 40,30 30,44 H-30 C-40,30 -66,10 -72,-34Z',c||'red')+P('M-26,-96 C-40,-40 -30,20 -12,44 H12 C30,20 40,-40 26,-96 Q0,-104 -26,-96Z','yellow',INK,3)+R(-24,84,48,34,6,'#B9784C');},
 heart:function(c){return P('M0,30 C-50,0 -36,-42 -2,-20 Q0,-18 2,-20 C36,-42 50,0 0,30Z',c||'red');},
 star:function(c){return star(0,0,32,c||'yellow');},
 sparkle:function(c){return [[0,0,26],[34,-24,12],[-32,20,13]].map(function(p){return star(p[0],p[1],p[2],c||'#FFF3B0',X,0,4,.28);}).join('');},
 stars:function(c){var r=rnd(7),o='';for(var i=0;i<14;i++)o+=star(r()*400-200,r()*200-100,6+r()*9,c||'#FFE88A',X,0,4,.35);return o;},
 swirl:function(c){return N('M-90,20 C-60,-60 30,-60 40,-10 C44,30 -10,30 -6,0 C0,-24 60,-20 96,-40',c||'#FFE88A',7)+star(96,-40,18,'yellow')+star(-60,-30,9,'#fff',X,0,4,.3)+star(50,34,10,'#fff',X,0,4,.3);},
 zap:function(c){return P('M10,-50 L-26,8 H-4 L-14,52 L28,-10 H4Z',c||'yellow');},
 note:function(c){return N('M-12,24 V-28 L22,-36 V14',INK,6)+E(-20,26,11,8,c||INK,INK,3,-15)+E(14,16,11,8,c||INK,INK,3,-15);},
 zzz:function(){return T(-20,20,'Z',34,'#fff',0,0,INK,6)+T(8,-8,'Z',44,'#fff',0,0,INK,6)+T(44,-42,'Z',56,'#fff',0,0,INK,6);},
 question:function(c){return T(0,24,'?',86,c||'yellow','Luckiest Guy',0,INK,10);},
 bang:function(c){return T(0,24,'!',86,c||'red','Luckiest Guy',0,INK,10);},
 flower:function(c){return N('M0,8 V60','#3f8f55',6)+P('M0,44 q18,-16 26,0 q-14,10 -26,0Z','green',INK,2.5)+G(0,0,1.5,petal(c||'pink'));},
 flowers:function(c){return [-44,0,40].map(function(x,i){return G(x,i%2?-8:6,.8,PR.flower([c||'pink','yellow','lilac'][i]));}).join('');},
 sunflower:function(){var o=N('M0,10 V100','#3f8f55',9)+P('M0,70 q30,-24 40,0 q-20,14 -40,0Z','green');for(var i=0;i<12;i++)o+=E(34*Math.cos(i*.524),34*Math.sin(i*.524),15,8,'yellow',INK,2.5,i*30);return o+C(0,0,24,'#7A4A28');},
 sprout:function(){return N('M0,30 V-4','#3f8f55',7)+P('M0,0 Q-34,-34 -36,0 Q-18,14 0,0Z','lime')+P('M0,-4 Q32,-40 38,-8 Q20,10 0,-4Z','lime');},
 pumpkin:function(){return R(-6,-46,12,20,3,'#3f8f55')+E(-26,4,24,30,'orange')+E(26,4,24,30,'orange')+E(0,4,24,33,'orange');},
 mushroom:function(c){return P('M-14,0 L-16,36 Q0,44 16,36 L14,0Z','#FFF3D6')+P('M-42,4 C-40,-44 40,-44 42,4 Q0,14 -42,4Z',c||'red')+C(-16,-14,7,'#fff',X)+C(10,-20,8,'#fff',X)+C(24,-4,5,'#fff',X);},
 tree:function(c){return P('M-13,0 L-10,-90 H10 L15,0Z','#9A6B4B')+puff([[-44,-104,34],[44,-104,34],[-26,-146,36],[28,-146,36],[0,-112,40]],c||'#5DB36A')+C(-30,-150,8,lt(c||'#5DB36A',.3),X)+C(20,-120,7,lt(c||'#5DB36A',.3),X);},
 pine:function(c){return R(-9,-22,18,24,0,'#8B5A3C')+P('M-50,-20 L0,-90 L50,-20Z',c||'#3E8E63')+P('M-40,-62 L0,-126 L40,-62Z',c||'#3E8E63')+P('M-28,-100 L0,-156 L28,-100Z',c||'#3E8E63');},
 palm:function(){return limb('M0,0 Q20,-70 6,-140',16,'#B9784C')+[[-70,-120],[-50,-178],[64,-182],[84,-124],[10,-196]].map(function(p){return P('M6,-142 Q'+((p[0]+6)/2)+','+(p[1]-30)+' '+p[0]+','+p[1]+' Q'+((p[0])/2)+','+(p[1]+8)+' 6,-142Z','green');}).join('')+C(0,-132,9,'#7A4A28');},
 bush:function(c){return puff([[-40,-20,24],[0,-32,30],[40,-20,24]],c||'#5DB36A')+R(-42,-22,84,20,8,c||'#5DB36A',X);},
 rock:function(c){return P('M-48,0 L-38,-34 L-4,-50 L34,-36 L50,0Z',c||'#A7A9B8')+N('M-14,-34 L0,-22 L18,-28','#7f8296',3);},
 puddle:function(c){return E(0,0,80,16,c||'#8CCBF0',INK,3)+E(-20,-4,22,4,'#fff',X);},
 mud:function(){return E(0,0,90,20,'#8A5B3E',INK,3)+E(-24,-4,18,4,'#B07F5C',X)+C(104,4,6,'#8A5B3E')+C(-106,2,5,'#8A5B3E');},
 leaf:function(c){return P('M-26,12 C-20,-30 18,-34 32,-22 C30,8 2,28 -26,12Z',c||'orange',INK,3)+N('M-34,20 L20,-12',INK,3);},
 backpack:function(c){return N('M-14,-34 q14,-20 28,0',INK,6)+P('M-32,36 V-14 C-32,-44 32,-44 32,-14 V36Z',c||'red')+R(-22,4,44,26,6,lt(c||'red',.25))+N('M-8,14h16',INK,4);},
 suitcase:function(c){return N('M-14,-26 v-14 h28 v14',INK,6)+R(-44,-26,88,58,8,c||'rust')+N('M-24,-26 v58 M24,-26 v58',dk(c||'rust',.3),6);},
 box:function(c){return R(-44,-32,88,66,3,c||'tan')+P('M-44,-32 L-60,-50 H-6 L0,-32Z',lt(c||'tan',.3))+P('M44,-32 L60,-50 H6 L0,-32Z',lt(c||'tan',.3))+R(-10,-32,20,24,0,'#C79E55',X);},
 gift:function(c){return R(-38,-20,76,56,4,c||'teal')+R(-44,-32,88,18,4,c||'teal')+R(-8,-32,16,68,0,'yellow',INK,3)+P('M0,-34 q-34,-28 -30,-2 q12,8 30,2 q34,-28 30,-2 q-12,8 -30,2Z','yellow',INK,3);},
 sock:function(c){return G(0,60,.6,TH.sock.d(c));},
 pants:function(c){return G(0,54,.7,TH.pants.d(c));},
 shoe:function(c){return P('M-34,14 V-16 Q-20,-8 -10,-20 Q10,0 30,2 Q42,6 38,16Z',c||'red')+R(-36,12,76,10,4,'#fff',INK,3);},
 egg:function(c){return E(0,0,24,31,c||'#FFF3D6')+C(-8,-8,4,'sky',X)+C(8,4,5,'pink',X)+C(-6,14,4,'mint',X);},
 potato:function(c){return E(0,0,32,24,c||'#D2A467',INK,W,-12)+C(-10,-4,2.5,'#8d6538',X)+C(12,6,2.5,'#8d6538',X)+C(8,-10,2.5,'#8d6538',X);},
 pickle:function(){return G(0,52,.5,TH.pickle.d());},
 banana:function(){return P('M-34,-20 C-30,24 14,34 40,10 C44,2 38,-2 32,0 C10,10 -12,2 -24,-24 Q-32,-32 -34,-20Z','yellow');},
 burrito:function(){return G(0,48,.5,TH.burrito.d());},
 broccoli:function(){return G(0,46,.5,TH.broccoli.d());},
 chips:function(){return P('M-28,-38 H28 L24,38 H-24Z','orange')+C(0,0,15,'yellow',INK,3);},
 telescope:function(){return N('M0,0 L-24,60 M0,0 L24,60 M0,0 V60',INK,6)+G(0,0,1,R(-50,-14,80,28,5,'navy')+R(28,-18,22,36,4,'gold')+R(-62,-9,14,18,3,'gold'),-28);},
 magnifier:function(){return limb('M14,14 L40,42',10,'#8B5A3C')+O(.6,C(-4,-4,26,'#D9F1FF',X))+N('M-30,-4 a26,26 0 1 0 52,0 a26,26 0 1 0 -52,0',INK,11)+N('M-30,-4 a26,26 0 1 0 52,0 a26,26 0 1 0 -52,0','#F2B632',5);},
 toilet:function(){return G(0,80,.9,TH.toilet.d());},
 tp:function(){return R(-22,-24,46,50,4,'#fff')+E(1,-24,23,8,'#fff')+E(1,-24,8,3,'#B9784C',INK,2)+P('M24,20 q20,20 10,46 l-14,-4 q4,-20 -10,-36Z','#fff',INK,3);},
 plunger:function(){return limb('M0,-56 V6',8,'#D9B382')+P('M-28,36 C-28,0 28,0 28,36Z','red');},
 soap:function(c){return R(-34,-14,68,34,14,c||'pink')+C(-18,-26,9,'#EAF8FF',INK,2.5)+C(4,-32,12,'#EAF8FF',INK,2.5)+C(26,-24,7,'#EAF8FF',INK,2.5);},
 bubbles:function(c){var r=rnd(c&&c.length||11),o='';for(var i=0;i<12;i++){var x=r()*260-130,y=r()*180-90,q=8+r()*18;o+=O(.75,C(x,y,q,'#DDF4FF',INK,2.5))+E(x-q*.35,y-q*.35,q*.22,q*.3,'#fff',X);}return o;},
 tv:function(c){return N('M-16,-44 L-30,-70 M10,-44 L26,-70',INK,5)+R(-66,-46,132,92,10,'#5b5468')+R(-56,-36,96,72,8,c||'sky')+C(53,-20,5,'red',X)+C(53,0,5,'yellow',X);},
 tablet:function(c){return R(-28,-38,56,76,7,'#3a3644')+R(-22,-31,44,60,3,c||'sky',X);},
 clock:function(c){return C(0,0,36,c||'#fff',INK,6)+N('M0,0 V-22 M0,0 L14,8',INK,5)+[0,1,2,3].map(function(i){return C(28*Math.cos(i*1.571),28*Math.sin(i*1.571),2.6,INK,X);}).join('');},
 phone:function(){return R(-18,-34,36,68,7,'#3a3644')+R(-13,-26,26,48,2,'sky',X);},
 mic:function(){return R(-7,0,14,48,5,'#5b5468')+C(0,-14,18,'silver')+N('M-12,-22 L12,-6 M-14,-10 L6,2 M-6,-30 L14,-16','#8d93a8',2.5);},
 micstand:function(){return N('M0,0 V120 M-26,122 H26',INK,7)+PR.mic();},
 guitar:function(c){return G(0,0,1,R(-6,-88,12,66,2,'#7A4A28')+R(-10,-104,20,20,4,'#7A4A28')+C(0,-10,22,c||'orange')+C(0,26,30,c||'orange')+C(0,-4,16,c||'orange',X)+C(0,16,8,INK,X)+N('M-3,-84 V34 M3,-84 V34','#fff',1.5),35);},
 drum:function(c){return R(-36,-18,72,50,4,c||'red')+E(0,-18,36,10,'#fff')+N('M-36,-6 L-18,28 L0,-4 L18,28 L36,-6','gold',4);},
 violin:function(){return PR.guitar('rust');},
 paintset:function(){return P('M-48,0 C-48,-44 48,-44 48,0 C48,30 20,10 10,22 C4,40 -48,34 -48,0Z','#E6C08A')+C(-26,-10,8,'red',X)+C(-6,-20,8,'yellow',X)+C(16,-18,8,'blue',X)+C(30,-4,8,'green',X);},
 brush:function(c){return limb('M-20,34 L10,-10',7,'#D9B382')+P('M6,-6 L18,-36 L24,-8 L14,2Z',c||'blue');},
 easel:function(c){return N('M-34,80 L-10,-60 M34,80 L10,-60',INK,9)+R(-46,-50,92,84,3,'#fff')+(c?C(0,-8,24,c,X):'');},
 pencil:function(c){return G(0,0,1,R(-8,-44,16,64,0,c||'yellow')+P('M-8,20 L0,42 L8,20Z','#F3DDA6')+R(-8,-54,16,12,3,'pink'),30);},
 blocks:function(){return R(-46,4,42,42,4,'red')+R(0,4,42,42,4,'blue')+R(-24,-38,42,42,4,'yellow')+T(-25,35,'A',28,'#fff')+T(21,35,'B',28,'#fff')+T(-3,-7,'C',28);},
 sandcastle:function(){return R(-60,-30,120,46,2,'#F0D08E')+R(-50,-66,30,40,1,'#F0D08E')+R(20,-66,30,40,1,'#F0D08E')+R(-16,-84,32,58,1,'#F0D08E')+P('M-12,16 V-8 q12,-14 24,0 V16Z','#B98C4A')+N('M0,-84 V-110',INK,3)+P('M0,-110 l24,8 l-24,8Z','red',INK,2.5);},
 tent:function(c){return P('M-120,60 L0,-90 L120,60Z',c||'orange')+P('M-34,60 L0,-60 L34,60Z',dk(c||'orange',.5))+P('M0,-60 L34,60 L50,40Z',lt(c||'orange',.4),INK,3);},
 fort:function(c){return P('M-150,70 L-130,-50 Q0,-100 130,-50 L150,70Z',c||'lilac')+P('M-44,70 L-26,-20 Q0,-34 26,-20 L44,70Z','#4b3a63')+C(-90,0,11,'yellow',X)+C(90,-4,11,'pink',X)+C(-74,42,11,'teal',X)+C(84,44,11,'yellow',X)+N('M-130,-50 Q0,-100 130,-50',"#fff",6)+[-96,-48,0,48,96].map(function(x){return C(x,-82+Math.abs(x)*.2,6,'#FFE88A',INK,2);}).join('');},
 campfire:function(){return limb('M-36,24 L36,10',12,'#8B5A3C')+limb('M36,24 L-36,10',12,'#8B5A3C')+G(0,16,.62,TH.flame.d());},
 marshmallow:function(){return limb('M-40,40 L16,-16',4,'#8B5A3C')+R(8,-34,28,24,8,'#fff');},
 table:function(c){return R(-110,0,220,18,6,c||'#C98B52')+R(-96,18,14,72,2,dk(c||'#C98B52',.15))+R(82,18,14,72,2,dk(c||'#C98B52',.15));},
 desk:function(c){return R(-60,0,120,14,4,c||'#E6B36A')+N('M-50,14 L-54,70 M50,14 L54,70','#7f8296',8);},
 chair:function(c){return R(-26,-60,52,56,8,c||'blue')+R(-30,-6,60,13,4,c||'blue')+N('M-24,8 V52 M24,8 V52','#7f8296',7);},
 couch:function(c){return R(-110,-62,220,70,22,c||'teal')+R(-92,-16,92,34,10,lt(c||'teal',.15))+R(0,-16,92,34,10,lt(c||'teal',.15))+R(-128,-34,40,66,16,c||'teal')+R(88,-34,40,66,16,c||'teal');},
 bed:function(c){return R(-130,-80,16,130,5,'#9A6B4B')+R(114,-30,16,80,5,'#9A6B4B')+R(-116,-10,232,42,6,'#fff')+R(-112,-30,62,30,13,'#fff')+P('M-44,-22 Q40,-38 116,-16 V34 H-44Z',c||'blue')+N('M-44,0 Q40,-14 116,6',lt(c||'blue',.35),7);},
 bath:function(){return puff([[-60,-22,18],[-30,-32,22],[6,-34,22],[40,-28,20],[66,-20,14]],'#EAF8FF')+P('M-96,-20 H96 C92,40 70,48 50,48 H-50 C-70,48 -92,40 -96,-20Z','#fff')+R(-104,-26,208,14,7,'#DCE6F0');},
 shelf:function(){return R(-60,-120,120,180,4,'#9A6B4B')+[-108,-52,4].map(function(y,j){var o=R(-52,y,104,48,0,'#6e4630',X);for(var i=0;i<7;i++)o+=R(-50+i*14,y+8+(i*j%3)*4,12,40-(i*j%3)*4,1,['red','teal','yellow','purple','green','blue','pink'][(i+j)%7],INK,2);return o;}).join('');},
 door:function(c){return R(-52,-200,104,200,4,dk(c||'red',.3))+R(-44,-192,88,192,2,c||'red')+R(-32,-176,64,64,4,dk(c||'red',.14),X)+R(-32,-96,64,76,4,dk(c||'red',.14),X)+C(30,-98,6,'gold');},
 arch:function(c){return P('M-62,0 V-120 C-60,-200 60,-200 62,-120 V0Z',c||'#FFF3B0')+N('M-62,0 V-120 C-60,-200 60,-200 62,-120 V0',"#F2B632",8);},
 window:function(c){return R(-50,-50,100,100,6,'#fff')+R(-42,-42,84,84,2,c||'sky')+N('M0,-42V42 M-42,0H42','#fff',7);},
 stairs:function(c){return [0,1,2,3,4].map(function(i){return R(-90+i*36,-i*30-30,180-i*36,30,1,c||'#C98B52',INK,3);}).join('');},
 slide:function(c){return N('M-60,0 V-120 M-30,0 V-120 M-60,-30h30 M-60,-60h30 M-60,-90h30','#7f8296',8)+P('M-64,-124 H-20 C10,-120 30,-20 90,-14 V4 C10,4 -6,-90 -28,-104 H-64Z',c||'red');},
 swing:function(){return N('M-90,0 L-60,-170 L-30,0 M90,0 L60,-170 L30,0 M-60,-170 H60',INK,13)+N('M-90,0 L-60,-170 L-30,0 M90,0 L60,-170 L30,0 M-60,-170 H60','#3B82D6',6)+N('M-22,-168 V-46 M22,-168 V-46',INK,3)+R(-30,-48,60,10,3,'red');},
 goal:function(){return N('M-110,0 V-130 H110 V0','#fff',10)+O(.7,N('M-80,-126V0 M-50,-126V0 M-20,-126V0 M10,-126V0 M40,-126V0 M70,-126V0 M-106,-100H106 M-106,-70H106 M-106,-40H106 M-106,-12H106','#fff',2.5));},
 bike:function(c){return C(-50,-34,32,'#fff',INK,7).replace('#FFFFFF','none').replace('fill="#fff"','fill="none"')+C(54,-34,32,'#fff',INK,7).replace('fill="#fff"','fill="none"')+N('M-50,-34 L-22,-82 L32,-82 L4,-34Z M-22,-82 L4,-34 M54,-34 L30,-100',INK,12)+N('M-50,-34 L-22,-82 L32,-82 L4,-34Z M-22,-82 L4,-34 M54,-34 L30,-100',c||'#E5484D',6)+R(-40,-94,34,10,5,INK)+N('M30,-100 h22',INK,7);},
 scooter:function(c){return C(-50,-12,12,'#5b5468')+C(50,-12,12,'#5b5468')+R(-56,-30,104,10,4,c||'teal')+N('M48,-22 L36,-118 M20,-118 h34',INK,9);},
 rscooter:function(c){return P('M-64,-40 l-46,-14 l16,14 l-26,6 l28,8 l-12,12Z','orange')+C(-44,-20,20,'#5b5468')+C(64,-20,20,'#5b5468')+C(-44,-20,8,'silver')+C(64,-20,8,'silver')+P('M-70,-34 C-70,-66 -20,-66 -10,-44 H36 L44,-96 H60 L70,-34Z',c||'purple')+N('M36,-100 h34',INK,8)+R(-58,-76,54,14,7,'#3a3644')+star(8,-34,8,'yellow',X);},
 skateboard:function(c){return C(-26,10,9,'#5b5468')+C(26,10,9,'#5b5468')+P('M-54,-12 Q-44,2 -34,2 H34 Q44,2 54,-12 L46,-14 Q40,-8 32,-8 H-32 Q-40,-8 -46,-14Z',c||'pink');},
 sled:function(c){return N('M-60,16 H50 q24,0 20,-26 M-36,0 V16 M30,0 V16',INK,7)+R(-60,-12,110,14,5,c||'red');},
 bus:function(c){return R(-150,-116,290,104,16,c||'yellow')+P('M120,-64 h28 q16,2 16,20 v32 h-44Z',c||'yellow')+[-134,-78,-22,34].map(function(x){return R(x,-102,46,38,6,'#CFEFFF');}).join('')+R(92,-102,38,76,5,'#CFEFFF')+N('M-150,-48 H90',INK,5)+C(-90,-12,26,'#3a3644')+C(-90,-12,11,'silver')+C(96,-12,26,'#3a3644')+C(96,-12,11,'silver')+C(156,-36,6,'#fff',INK,2.5);},
 car:function(c){return P('M-96,-24 V-52 H-62 C-50,-92 34,-92 50,-54 C90,-52 100,-44 100,-20Z',c||'blue')+P('M-46,-54 C-38,-80 -8,-80 -4,-80 V-54Z','#CFEFFF')+P('M6,-80 C26,-80 34,-66 38,-54 H6Z','#CFEFFF')+C(-54,-20,20,'#3a3644')+C(56,-20,20,'#3a3644')+C(-54,-20,8,'silver')+C(56,-20,8,'silver');},
 firetruck:function(){return R(-160,-96,240,82,8,'red')+P('M80,-116 H130 Q152,-100 156,-66 V-14 H80Z','red')+P('M94,-102 H126 Q138,-90 140,-64 H94Z','#CFEFFF')+R(96,-132,26,14,6,'sky')+R(-166,-120,240,11,3,'silver')+N('M-140,-120v11 M-110,-120v11 M-80,-120v11 M-50,-120v11 M-20,-120v11 M10,-120v11 M40,-120v11',INK,3)+R(-146,-78,60,40,5,'silver')+R(-70,-78,60,40,5,'silver')+N('M-160,-26 H156','#fff',6)+C(-100,-12,26,'#3a3644')+C(-100,-12,11,'silver')+C(100,-12,26,'#3a3644')+C(100,-12,11,'silver');},
 gtruck:function(){return R(-150,-130,180,116,14,'#5DA356')+N('M-120,-120V-24 M-90,-120V-24',dk('#5DA356',.25),5)+P('M34,-100 H92 Q118,-76 122,-50 V-14 H34Z','#F5EBDD')+P('M48,-88 H86 Q98,-72 102,-54 H48Z','#CFEFFF')+T(-28,-64,'TRASH',30,'#fff')+C(-90,-12,24,'#3a3644')+C(-90,-12,10,'silver')+C(80,-12,24,'#3a3644')+C(80,-12,10,'silver');},
 truck:function(c){return R(-150,-130,190,116,6,c||'#F5EBDD')+P('M44,-90 H100 Q126,-70 130,-50 V-14 H44Z','orange')+P('M58,-78 H94 Q106,-66 110,-50 H58Z','#CFEFFF')+T(-56,-60,'MOVING',32)+C(-90,-12,24,'#3a3644')+C(-90,-12,10,'silver')+C(84,-12,24,'#3a3644')+C(84,-12,10,'silver');},
 rocket:function(c){return P('M-18,62 Q0,110 18,62Z','orange')+P('M-30,30 L-58,70 L-24,62Z',c||'red')+P('M30,30 L58,70 L24,62Z',c||'red')+P('M-32,62 C-44,0 -26,-64 0,-96 C26,-64 44,0 32,62Z','#fff')+P('M-21,-60 Q-8,-88 0,-96 Q8,-88 21,-60 Q0,-52 -21,-60Z',c||'red')+C(0,-14,17,'sky');},
 ufo:function(c){return O(.9,P('M-36,-10 C-36,-62 36,-62 36,-10Z','#CFEFFF'))+E(0,0,90,24,c||'silver')+[-56,-20,20,56].map(function(x){return C(x,4,7,'yellow',INK,2.5);}).join('')+E(0,20,36,9,dk(c||'silver',.2));},
 beam:function(c){return O(.45,P('M-30,-120 L30,-120 L100,120 H-100Z',c||'#FFF3A0',X));},
 boat:function(c){return N('M0,0 V-110',INK,8)+P('M6,-108 Q70,-60 66,-14 H6Z','#fff')+P('M-6,-94 L-50,-14 H-6Z',lt(c||'red',.5))+P('M-90,0 H90 Q70,44 40,46 H-44 Q-76,42 -90,0Z',c||'red');},
 train:function(c){return R(-110,-80,80,70,6,c||'red')+R(-98,-68,26,28,3,'#CFEFFF')+R(-66,-68,26,28,3,'#CFEFFF')+R(-20,-60,110,50,16,c||'red')+R(50,-92,20,36,3,'#5b5468')+R(-30,-104,50,96,6,'navy')+R(-20,-92,30,32,3,'#CFEFFF')+[-90,-54,-6,34,72].map(function(x){return C(x,-8,16,'#3a3644')+C(x,-8,6,'silver');}).join('')+puff([[64,-116,12],[80,-136,16],[104,-150,20]],'#fff');},
 cloud:function(c){return G(0,50,1,TH.cloud.d(c));},
 storm:function(){return G(0,50,1,TH.cloud.d('#8D90A8'))+P('M4,34 L-16,70 H0 L-8,100 L24,58 H8 L18,34Z','yellow',INK,3);},
 rainbow:function(){return ['red','orange','yellow','green','blue','purple'].map(function(c,i){var r=170-i*16;return '<path d="M'+-r+',0 A'+r+','+r+' 0 0 1 '+r+',0" fill="none" stroke="'+col(c)+'" stroke-width="17"/>';}).join('');},
 moon:function(c){return P('M14,-46 A48,48 0 1 0 46,20 A38,38 0 1 1 14,-46Z',c||'#FFF0B8');},
 fullmoon:function(){return C(0,0,48,'#FFF0B8')+C(-16,-14,8,'#F0DB90',X)+C(16,10,11,'#F0DB90',X);},
 sun:function(){return star(0,0,58,'#FFB13B',INK,W,12,.74)+C(0,0,36,'#FFD94A');},
 planet:function(c){return C(0,0,38,c||'orange')+N('M-34,-10 Q0,4 36,-14',lt(c||'orange',.3),7)+N('M-38,8 C-84,34 -50,34 0,14 C60,-10 84,-36 38,-16',INK,11)+N('M-38,8 C-84,34 -50,34 0,14 C60,-10 84,-36 38,-16','#FFE88A',5);},
 earth:function(){return C(0,0,60,'#6DB8EC')+P('M-40,-34 Q-10,-54 0,-30 Q20,-20 2,-4 Q-20,4 -30,-10Z','#6CBF6B',INK,2.5)+P('M10,16 Q40,0 46,20 Q34,46 14,48Z','#6CBF6B',INK,2.5);},
 fish:function(c){return P('M30,0 L56,-22 V22Z',c||'orange')+E(0,0,38,24,c||'orange')+C(-18,-6,5,INK,X)+C(-20,-8,1.8,'#fff',X)+N('M-2,-14 q10,14 0,28',dk(c||'orange',.25),3)+N('M-32,8 q6,4 10,0',INK,3);},
 fishbowl:function(){return P('M-36,-36 C-66,-10 -54,44 0,44 C54,44 66,-10 36,-36Z','#CFEFFF')+G(0,8,.55,PR.fish())+E(0,-36,38,8,'#EAF8FF');},
 shell:function(c){return P('M0,34 L-12,26 C-54,16 -44,-34 0,-38 C44,-34 54,16 12,26Z',c||'pink')+N('M0,28 V-34 M-8,24 L-26,-24 M8,24 L26,-24 M-12,22 L-40,-4 M12,22 L40,-4',dk(c||'pink',.25),3);},
 coral:function(c){return limb('M0,0 V-60 M0,-26 Q-30,-30 -32,-62 M0,-34 Q28,-36 32,-74',13,c||'#F2788F');},
 seaweed:function(c){return limb('M0,0 Q-20,-30 0,-60 T0,-120',11,c||'green');},
 bird:function(c){return P('M-20,0 C-20,-28 24,-28 26,-2 C24,20 -4,22 -20,0Z',c||'blue')+P('M-20,0 L-46,-8 L-40,10Z',c||'blue')+P('M26,-8 L42,-2 L26,4Z','orange',INK,2.5)+C(14,-8,3.5,INK,X)+P('M-8,0 Q0,-26 14,2 Q4,12 -8,0Z',dk(c||'blue',.18),INK,2.5);},
 butterfly:function(c){return E(-18,-12,18,15,c||'orange',INK,3,30)+E(18,-12,18,15,c||'orange',INK,3,-30)+E(-13,14,12,11,lt(c||'orange',.3),INK,3)+E(13,14,12,11,lt(c||'orange',.3),INK,3)+R(-4,-22,8,44,4,INK);},
 bee:function(){return O(.85,E(-4,-20,12,16,'#EAF8FF',INK,2.5,-20)+E(12,-20,12,16,'#EAF8FF',INK,2.5,20))+E(0,0,28,18,'yellow')+N('M-6,-16v32 M8,-16v32',INK,6)+C(-18,-3,3,INK,X);},
 spider:function(){return N('M-10,0 L-36,-16 M-10,4 L-40,8 M-8,8 L-30,28 M10,0 L36,-16 M10,4 L40,8 M8,8 L30,28',INK,4)+C(0,0,18,'#5b5468')+C(-6,-4,5,'#fff',X)+C(6,-4,5,'#fff',X)+C(-5,-3,2.4,INK,X)+C(7,-3,2.4,INK,X);},
 feather:function(c){return P('M-20,36 C-40,-6 0,-50 34,-52 C36,-16 16,24 -20,36Z',c||'sky')+N('M-30,52 L22,-38',INK,3);},
 flame:function(){return G(0,60,.8,TH.flame.d());},
 smoke:function(c){return O(.9,puff([[-30,10,22],[0,-10,28],[32,6,22],[10,-40,20]],c||'#D9DBE6'));},
 splat:function(c){return P('M0,-50 C10,-30 30,-48 34,-30 C60,-34 40,-6 58,4 C50,20 32,14 34,36 C18,30 10,52 -4,40 C-16,54 -24,30 -38,34 C-36,16 -62,14 -50,-4 C-58,-24 -34,-22 -32,-38 C-18,-28 -10,-44 0,-50Z',c||'lime')+C(64,-26,7,c||'lime')+C(-62,26,6,c||'lime');},
 slime:function(c){return P('M-80,10 C-84,-24 -40,-10 -30,-30 C-10,-50 20,-40 24,-20 C50,-30 84,-14 80,10 Q0,26 -80,10Z',c||'lime')+E(-30,-8,10,5,'#fff',X);},
 speed:function(c){return N('M-90,-30 H-10 M-110,0 H-20 M-90,30 H-10',c||'#fff',7);},
 burst:function(c){return star(0,0,110,c||'yellow',INK,W,12,.66);},
 confetti:function(){var r=rnd(23),o='',cs=['red','yellow','teal','pink','purple','lime'];for(var i=0;i<46;i++)o+=G(r()*700-350,r()*240-120,1,R(-5,-3,11,7,1,cs[i%6],X),r()*180);return o;},
 banner:function(c){var o=N('M-300,-20 Q0,50 300,-20',INK,3);for(var i=0;i<9;i++){var x=-264+i*66,y=14-(x*x)/3000+2;o+=P('M'+(x-20)+','+y+' H'+(x+20)+' L'+x+','+(y+36)+'Z',['red','yellow','teal','pink','purple'][i%5],INK,3);}return o;},
 lights:function(){var o=N('M-380,-20 Q-190,40 0,-10 Q190,40 380,-20',INK,3);for(var i=0;i<13;i++){var x=-360+i*60;o+=C(x,12+10*Math.sin(i*1.05+1),8,['yellow','pink','sky','lime'][i%4],INK,2.5);}return o;},
 curtain:function(c){return P('M-400,-300 H-250 Q-270,-60 -330,40 Q-380,90 -400,300Z',c||'red')+P('M400,-300 H250 Q270,-60 330,40 Q380,90 400,300Z',c||'red')+P('M-400,-300 H400 V-236 Q340,-196 280,-236 Q210,-196 140,-236 Q70,-196 0,-236 Q-70,-196 -140,-236 Q-210,-196 -280,-236 Q-340,-196 -400,-236Z',c||'red');},
 machine:function(c){return R(-90,-130,180,130,14,c||'purple')+C(-44,-84,25,'#fff')+N('M-44,-84 L-30,-98','red',5)+R(0,-112,70,46,6,'#3a3644')+N('M6,-90 q8,-20 16,0 t16,0 t16,0','lime',4)+C(12,-40,10,'red')+C(40,-40,10,'yellow')+C(66,-40,10,'green')+limb('M90,-100 q40,-10 30,-60',10,'silver')+C(118,-166,13,'red');},
 satellite:function(){return R(-20,-16,40,32,4,'silver')+R(-74,-12,48,24,2,'blue')+R(26,-12,48,24,2,'blue');},
 trashcan:function(c){return P('M-34,-24 L-26,44 H26 L34,-24Z',c||'gray')+R(-40,-36,80,13,5,c||'gray')+N('M-12,-12 L-9,34 M12,-12 L9,34',INK,3);},
 wheelbarrow:function(c){return C(-40,26,16,'#3a3644')+P('M-54,-22 H44 L26,18 H-30Z',c||'green')+N('M30,10 L80,-14 M24,18 V40',INK,7);},
 wateringcan:function(c){return P('M30,-10 L66,-36 L70,-26 L32,14Z',c||'teal')+N('M-28,-20 q-30,10 -6,40',INK,8)+R(-32,-24,64,56,8,c||'teal');},
 shovel:function(c){return limb('M0,-56 V6',7,'#D9B382')+P('M-18,4 H18 Q20,40 0,50 Q-20,40 -18,4Z',c||'silver')+N('M-12,-58h24',INK,8);},
 bandage:function(){return G(0,0,1,R(-34,-12,68,24,12,'#F0C79E')+R(-12,-12,24,24,2,'#FFE3C8',INK,2.5),-25);},
 tooth:function(){return G(0,46,.5,TH.tooth.d());},
 coin:function(){return C(0,0,20,'gold')+star(0,0,10,'#FFE88A',X);},
 coins:function(){return G(-20,8,1,PR.coin())+G(20,10,1,PR.coin())+G(0,-10,1,PR.coin());},
 pillow:function(c){return P('M-46,-24 Q0,-16 46,-24 Q36,0 46,24 Q0,16 -46,24 Q-36,0 -46,-24Z',c||'sky');},
 teddy:function(c){return C(-18,-38,9,c||'#C98B52')+C(18,-38,9,c||'#C98B52')+E(0,18,24,26,c||'#C98B52')+C(0,-18,26,c||'#C98B52')+E(0,-10,11,8,'#F0D6B0',INK,2)+C(-9,-23,3,INK,X)+C(9,-23,3,INK,X)+C(0,-13,3,INK,X)+C(-26,10,9,c||'#C98B52')+C(26,10,9,c||'#C98B52')+C(-14,42,10,c||'#C98B52')+C(14,42,10,c||'#C98B52');},
 stroller:function(c){return C(-28,34,13,'#5b5468')+C(28,34,13,'#5b5468')+P('M-46,-4 H46 C42,24 -42,24 -46,-4Z',c||'pink')+P('M-46,-4 C-46,-52 0,-52 0,-52 V-4Z',lt(c||'pink',.3))+N('M46,-4 L66,-34',INK,7);},
 crib:function(){return R(-70,-50,140,86,6,'#fff').replace('fill="#FFFFFF"','fill="none"')+N('M-50,-50V36 M-30,-50V36 M-10,-50V36 M10,-50V36 M30,-50V36 M50,-50V36 M-70,-50H70 M-70,36H70','#fff',7)+R(-70,14,140,18,4,'sky');},
 blackboard:function(c){return R(-130,-80,260,150,4,'#B9784C')+R(-120,-70,240,130,2,'#35684F');},
 stamp:function(){return R(-26,12,52,16,3,'#5b5468')+R(-8,-20,16,34,3,'#B9784C')+C(0,-28,15,'#B9784C');},
 cage:function(){return P('M-50,40 V-20 C-50,-64 50,-64 50,-20 V40Z','#EAF8FF')+N('M-30,40V-44 M-10,40V-54 M10,40V-54 M30,40V-44 M-50,0H50',INK,3)+R(-56,38,112,13,4,'#3B82D6');},
 wheel:function(){return C(0,0,44,'#fff',INK,8).replace('fill="#FFFFFF"','fill="none"')+N('M0,-40V40 M-40,0H40 M-28,-28L28,28 M28,-28L-28,28','#7f8296',4)+N('M0,0 L-30,62 M0,0 L30,62',INK,6);},
 helmet:function(c){return G(0,30,1,hat('helmet',c||'blue'));},
 hat:function(c){return G(0,60,1,hat('wizard',c));},
 tophat:function(c){return G(0,60,1,hat('tophat',c||'black'));},
 shield:function(c){return P('M-34,-40 Q0,-28 34,-40 C38,10 20,36 0,48 C-20,36 -38,10 -34,-40Z',c||'blue')+star(0,-2,16,'yellow',INK,2.5);},
 flag:function(c){return N('M-20,60 V-54',INK,7)+P('M-18,-52 Q8,-66 24,-52 T56,-52 V-12 Q40,0 24,-12 T-18,-12Z',c||'red');},
 bridge:function(c){return P('M-190,40 C-120,-50 120,-50 190,40 V66 H140 C100,0 -100,0 -140,66 H-190Z',c||'#A7A9B8')+N('M-170,26 C-110,-70 110,-70 170,26','#8B5A3C',8)+N('M-110,-34v34 M-50,-50v34 M10,-52v32 M70,-46v32',"#8B5A3C",7);},
 signpost:function(c){return R(-6,-60,12,100,2,'#9A6B4B')+R(-60,-90,120,44,6,c||'#E6C08A');},
 net:function(){return limb('M-10,60 L6,-6',6,'#B9784C')+P('M-20,-20 Q10,-50 40,-20 Q24,20 10,26 Q-8,10 -20,-20Z','#EAF8FF')+N('M-10,-18 L12,20 M10,-30 L14,20 M28,-20 L10,14',INK,2);},
 snowflake:function(c){return N('M0,-26V26 M-23,-13L23,13 M-23,13L23,-13 M-6,-20L0,-14L6,-20 M-6,20L0,14L6,20',c||'#fff',4);},
 snowball:function(){return C(0,0,18,'#fff')+N('M-6,8 q8,4 12,-4','#c5d5ea',3);},
 snowpile:function(){return P('M-110,0 C-90,-50 -40,-40 -20,-60 C10,-80 40,-40 60,-44 C90,-40 110,-20 116,0Z','#fff');},
 plate:function(){return E(0,0,50,14,'#fff')+E(0,-2,32,7,'#E3E9F2',X);},
 tray:function(){return R(-60,-6,120,14,6,'silver');},
 fridge:function(c){return R(-50,-190,100,190,10,c||'mint')+N('M-50,-124 H50 M-34,-150 V-136 M-34,-108 V-80',INK,5);},
 stove:function(){return R(-60,-100,120,100,6,'#fff')+R(-44,-64,88,48,6,'#3a3644')+[-36,-12,12,36].map(function(x){return C(x,-82,6,'red',INK,2.5);}).join('');},
 basket:function(c){return N('M-34,-10 C-30,-60 30,-60 34,-10',INK,7)+P('M-44,-12 H44 L34,34 H-34Z',c||'#D9A05B')+N('M-40,2 H40 M-36,18 H36','#a9713a',3);},
 laundry:function(){return puff([[-26,-20,18],[0,-32,20],[26,-20,18]],'#9AD4F5')+C(10,-26,12,'pink',X)+C(-18,-20,11,'yellow',X)+P('M-52,-14 H52 L42,40 H-42Z','#fff')+N('M-30,0v24 M-10,0v24 M10,0v24 M30,0v24','#a7b3c8',6);},
 gears:function(){return [[-20,0,26],[22,-20,17]].map(function(p){return star(p[0],p[1],p[2]+7,'gold',INK,3,10,.78)+C(p[0],p[1],p[2]*.35,'#fff',INK,3);}).join('');},
 compass:function(){return C(0,0,32,'gold')+C(0,0,24,'#fff',INK,3)+P('M0,-20 L7,0 L0,20 L-7,0Z','red',INK,2);},
 wheat:function(){return '';},
 hole:function(){return E(0,0,80,18,'#3b2b3a',INK,3);},
 cape:function(c){return P('M-20,-40 H20 C40,-10 50,30 46,44 Q0,24 -46,44 C-50,30 -40,-10 -20,-40Z',c||'red');},
 bubblebig:function(){return O(.7,C(0,0,62,'#DDF4FF',INK,3))+N('M-40,-20 Q-28,-44 -6,-46','#fff',7);},
 painteddoor:function(c){return P('M-56,0 V-130 C-54,-200 54,-200 56,-130 V0Z',c||'purple')+P('M-42,0 V-126 C-40,-180 40,-180 42,-126 V0Z',lt(c||'purple',.35),INK,3)+C(28,-76,6,'gold')+star(0,-132,15,'yellow',INK,2.5)+N('M-56,0 q-8,18 2,26 M20,0 q6,20 -2,30',c||'purple',7);},
 giantfoot:function(){return P('M-60,0 C-70,-60 -50,-200 -46,-300 H40 C40,-180 50,-90 110,-60 C150,-40 150,0 130,0Z','#A9683A');},
 beanpole:function(){return limb('M0,0 V-160',6,'#D9B382')+[-20,-60,-100,-140].map(function(y,i){return P('M0,'+y+' q'+(i%2?34:-34)+',-24 '+(i%2?40:-40)+',0 q'+(i%2?-20:20)+',14 '+(i%2?-40:40)+',0Z','green',INK,3);}).join('');},
 tomato:function(){return C(0,2,22,'red')+star(0,-16,13,'green',INK,2.5);},
 wall:function(c){return R(-200,-200,400,200,2,c||'#D77E5B')+O(.35,N('M-200,-160H200 M-200,-120H200 M-200,-80H200 M-200,-40H200 M-120,-200v40 M20,-200v40 M-60,-160v40 M90,-160v40 M-130,-120v40 M10,-120v40 M140,-120v40 M-60,-80v40 M90,-80v40 M-130,-40v40 M20,-40v40',INK,3));},
 cushion:function(c){return E(0,0,56,20,c||'pink');},
 scroll:function(){return R(-34,-40,68,80,2,'#FFF3D6',INK,3)+R(-42,-48,84,14,7,'#E6C08A')+R(-42,34,84,14,7,'#E6C08A')+N('M-22,-20h44 M-22,-6h44 M-22,8h30','#8d6538',3);}
};
function prop(n,c){if(!PR[n]){miss('prop '+n);return '';}return PR[n](c);}
var misses={};function miss(k){misses[k]=(misses[k]||0)+1;}

/* ---------- scenes ---------- */
function sky(m,a){var c=m.night?['#1E2559','#3A3F86']:m.sunset?['#FF9E6B','#FFD58A']:m.rain?['#8FA3BC','#B8C7D6']:m.snow?['#BFD9EE','#E6F1FA']:a||['#8ED1F4','#D3F0FC'];
 var o=R(0,0,800,600,0,c[1],X)+'<path d="M0,0H800V230Q600,300 400,240T0,250Z" fill="'+c[0]+'"/>';
 if(m.night){var r=rnd(m.seed||5);for(var i=0;i<34;i++)o+=star(r()*800,r()*330,2+r()*5,'#FFF3B0',X,0,4,.35);if(!m.nomoon)o+=G(680,90,.9,PR.fullmoon());}
 else if(m.sunset)o+=C(600,250,60,'#FFF0B0',X);
 else if(!m.rain&&!m.snow&&!m.nosun)o+=G(706,84,.85,PR.sun());
 if(!m.night)o+=O(.9,G(150,120,.7,puffs())+G(480,80,.5,puffs()));
 return o;}
function puffs(){return [[-52,0,30],[50,0,30],[-20,-24,36],[24,-22,34],[0,6,32]].map(function(p){return C(p[0],p[1],p[2],'#fff',X);}).join('');}
function weather(m){var o='',r=rnd(9),i;if(m.rain)for(i=0;i<60;i++){var x=r()*820,y=r()*560;o+=N('M'+x.toFixed(0)+','+y.toFixed(0)+' l-8,26','#DDF0FF',3);}if(m.snow)for(i=0;i<50;i++)o+=C(r()*800,r()*560,3+r()*5,'#fff',X);return o;}
function tint(m,c){return m.night?mix(c,'#232a66',.5):m.sunset?mix(c,'#F2844B',.18):m.snow?mix(c,'#ffffff',.86):c;}
function hill(y,a,c,w){return P('M-10,'+y+' Q200,'+(y-a)+' 420,'+(y-a*.3)+' T810,'+(y-a*.5)+' V610 H-10Z',c,w||X);}
function room(wall,floor,o){o=o||{};var s=R(0,0,800,600,0,wall,X);if(o.dots)for(var i=0;i<40;i++)s+=C((i%10)*88+((i/10|0)%2?44:0),((i/10)|0)*100+40,6,lt(wall,.35),X);if(o.stripes)for(i=0;i<9;i++)s+=R(i*96,0,44,430,0,lt(wall,.18),X);s+=R(0,428,800,172,0,floor,X)+R(0,418,800,14,0,'#fff',X)+N('M0,432 H800 M0,418 H800',INK,2.5);if(o.planks)for(i=0;i<4;i++)s+=N('M0,'+(468+i*38)+' H800',dk(floor,.12),3);if(o.tiles){for(i=0;i<9;i++)s+=N('M'+(i*130-120)+',600 L'+(i*92+20)+',432',dk(floor,.1),3);s+=N('M0,480H800 M0,540H800',dk(floor,.1),3);}return s;}
function win(x,y,s,m){return G(x,y,s||1.3,PR.window(m.night||m.nw?'#2A3070':m.rain?'#9FB2C8':m.sunset?'#FFB98A':'#AEE0F8')+(m.night||m.nw?star(-18,-16,5,'#FFF3B0',X,0,4,.35)+star(20,12,4,'#FFF3B0',X,0,4,.35)+(m.nw?'':C(20,-22,9,'#FFF0B8',X)):''));}
function house(x,y,s,c,r){return G(x,y,s,R(-70,-100,140,100,2,c)+P('M-88,-96 L0,-170 L88,-96Z',r||'#B5523B')+R(-16,-56,34,56,2,'#7A4A28')+R(-56,-80,30,30,3,'#FFF0B0')+R(30,-80,30,30,3,'#FFF0B0'));}
function bld(x,w,h,c,m){var o=R(x,430-h,w,h+10,2,c);for(var i=0;i<Math.floor(w/34);i++)for(var j=0;j<Math.floor(h/42);j++)o+=R(x+12+i*33,444-h+j*40,16,20,2,(m.night?((i*3+j)%3?'#FFE88A':'#4a4f80'):'#EAF6FF'),X);return o;}
var BG={
 bedroom:function(m){return room(m.night?'#5A5C9E':'#BFD7F2',m.night?'#54487a':'#E3BE8E',{dots:1,planks:1})+win(620,170,1.3,m)+G(140,330,.8,PR.shelf())+E(400,540,260,40,m.night?'#7a5fa8':'#F7B7C9',X);},
 girlroom:function(m){return room(m.night?'#6A4E8C':'#FFD3DF',m.night?'#54406e':'#E9C79B',{stripes:1,planks:1})+win(180,170,1.3,m)+G(680,330,.8,PR.shelf())+E(400,540,260,40,'#FFF3D6',X);},
 kitchen:function(m){return room('#FFE6A8','#F3F0EA',{tiles:1})+win(400,130,1.2,m)+G(90,430,1.25,PR.fridge())+G(240,430,1.15,PR.stove())+R(560,310,260,120,4,'#6FBFB3')+R(550,296,280,18,4,'#F7F2E6')+N('M640,314V430 M730,314V430',INK,3)+R(560,90,230,90,5,'#6FBFB3')+N('M675,90v90',INK,3);},
 living:function(m){return room(m.night?'#6B5B95':'#F9CDB0','#C99566',{stripes:1,planks:1})+win(150,160,1.3,m)+G(430,392,1.25,PR.couch('teal'))+R(330,120,90,70,4,'#fff')+C(375,155,20,'red',X)+R(450,100,70,90,4,'#fff')+C(485,145,18,'green',X)+G(700,420,1.1,PR.shelf())+E(400,540,290,40,'#FBE3B5',X);},
 bathroom:function(m){var o=room('#BDE6E6','#F7FBFC',{tiles:1});for(var i=0;i<9;i++)o+=N('M'+(i*100)+',250 V418','#fff',3);return o+N('M0,250H800 M0,334H800','#fff',3)+win(620,140,1,m)+G(150,390,1.1,PR.bath());},
 classroom:function(m){return room('#CFE8C9','#E3C08F',{planks:1})+G(400,180,1.25,PR.blackboard())+G(90,160,1,PR.window(m.rain?'#9FB2C8':'#AEE0F8'))+G(720,140,1,PR.clock())+R(640,210,150,70,4,'#FFD3DF')+star(680,245,16,'yellow',INK,2.5)+star(740,245,16,'teal',INK,2.5)+O(.9,T(400,172,(m.board||'ROOM 12').replace(/_/g,' '),46,'#EAF6EC'));},
 hallway:function(){var o=room('#FBE2A0','#CFD7E6',{tiles:1});for(var i=0;i<8;i++)o+=R(i*104-10,160,96,262,4,['#E5676B','#4AA3C7'][i%2])+N('M'+(i*104+10)+',190h54 M'+(i*104+10)+',206h54',INK,3)+C(i*104+70,300,5,'#fff',INK,2.5);return o+R(0,60,800,54,0,'#fff')+T(400,98,'HAVE A GREAT DAY',32,'#3B82D6');},
 corridor:function(){return room('#D5DCE6','#B98F63',{planks:1})+R(0,250,800,168,0,'#B7C2D2',X)+N('M0,250H800','#fff',8)+[90,710].map(function(x,i){return G(x,428,1.15,PR.door(['#7F8FA8','#8FA38C'][i]));}).join('')+G(400,120,1,PR.window('#C9D6E4'))+N('M400,0V30',INK,4);},
 mgclass:function(m){return BG.tower({}).replace('<path d="M320,330 V150 Q400,50 480,150 V330Z"','<path opacity="0" d="M0,0"')+R(0,0,0,0,0,'#fff',X)+G(400,170,1.25,PR.blackboard('#35684F'))+T(400,168,(m.board||'').replace(/_/g,' '),40,'#EAF6EC');},
 haunted:function(m){m.night=1;var w='#4B4668',y=m.dark?'#2b2744':'#FFD76A';return sky(m)+hill(410,70,'#2B3A4A')+G(430,400,1.15,R(-120,-150,240,150,0,w)+R(-150,-220,80,220,0,'#413C5E')+R(70,-190,70,190,0,'#413C5E')+P('M-164,-216 L-110,-310 L-56,-216Z','#2A2740')+P('M58,-186 L105,-262 L152,-186Z','#2A2740')+P('M-76,-146 L0,-226 L76,-146Z','#2A2740')+R(-20,-70,42,70,20,'#221E36')+[[-126,-180],[-126,-110],[92,-150],[92,-90],[-60,-120],[34,-120]].map(function(p,i){return R(p[0],p[1],26,36,i%2?2:12,i===3?'#2b2744':y)+N('M'+(p[0]+13)+','+p[1]+'v36',INK,2.5);}).join(''))+P('M90,470 C80,380 110,330 70,230 M84,330 Q50,300 30,250 M88,290 Q120,260 140,220',0,'#1b1830',15).replace('fill="#ccc"','fill="none"')+hill(470,24,'#3A4E56')+G(230,160,.5,PR.bat('#1b1830'))+G(560,120,.35,PR.bat('#1b1830'));},
 graveyard:function(m){m.night=1;return sky(m)+hill(400,40,'#35485A')+[[90,450,1],[230,430,.8],[600,430,.85],[730,455,1.05]].map(function(p){return G(p[0],p[1],p[2],PR.tomb());}).join('')+hill(460,20,'#46606A')+O(.28,E(200,470,260,24,'#DCE6F0',X)+E(620,490,280,26,'#DCE6F0',X));},
 oldhall:function(m){var o=R(0,0,800,600,0,'#4A3F55',X);for(var i=0;i<9;i++)o+=R(i*96,0,44,420,0,'#55485F',X);return o+R(0,330,800,98,0,'#5E4636',X)+R(0,428,800,172,0,'#6E5140',X)+N('M0,330H800 M0,428H800',INK,3)+N('M0,480H800 M0,540H800','#5b4234',3)+G(120,180,1.1,PR.frame('#6d7f86'))+G(690,180,1.1,PR.frame('#7d6a5a'))+G(400,130,.9,PR.window(m.day?'#AEE0F8':'#2A3070'))+G(0,0,.9,PR.web())+G(800,0,.8,PR.web(),0,1)+E(400,540,260,36,'#7B3B4A',X);},
 cornfield:function(m){var o=sky(m)+R(0,400,800,210,0,tint(m,'#B9973F'),X);for(var i=0;i<14;i++)o+=G(i*62,430,1.1+(i%3)*.12,O(m.night?.9:1,PR.corn()));return o+P('M260,610 Q340,480 370,430 H450 Q480,500 560,610Z',tint(m,'#D8B865'),X);},
 lake:function(m){return sky(m)+hill(330,50,tint(m,'#4E8A68'))+[60,150,640,740].map(function(x,i){return G(x,340,.9+(i%2)*.2,PR.pine(tint(m,'#3E8E63')));}).join('')+R(0,330,800,200,0,tint(m,'#4A90B5'),X)+N('M90,390q20,-10 40,0 M300,430q20,-10 40,0 M540,380q20,-10 40,0 M660,450q20,-10 40,0',m.night?'#8FA8D8':'#fff',3.5)+P('M0,520 Q200,480 420,520 T800,510 V610 H0Z',tint(m,'#A89468'),INK,3)+(m.fog?O(.4,E(200,360,300,26,'#fff',X)+E(600,400,300,30,'#fff',X)+E(400,330,260,20,'#fff',X)):'');},
 station:function(m){m.night=1;return sky(m)+R(0,430,800,180,0,'#5b5468')+R(0,420,800,20,0,'gold')+R(60,90,14,340,2,'#2C2A3A')+R(726,90,14,340,2,'#2C2A3A')+P('M0,90 L400,40 L800,90 V120 H0Z','#3A3652')+G(400,190,1,PR.clock())+N('M400,60V150',INK,5)+O(.3,E(300,440,360,26,'#DCE6F0',X));},
 traincar:function(m){return R(0,0,800,600,0,'#6B3A3F',X)+[0,1,2].map(function(i){return R(50+i*250,80,200,150,10,'#1E2559')+star(110+i*250,130,7,'#FFF3B0',X,0,4,.35)+star(200+i*250,180,5,'#FFF3B0',X,0,4,.35);}).join('')+N('M0,40H800 M0,290H800','gold',6)+R(0,440,800,170,0,'#3E2A33',X)+[0,1,2].map(function(i){return R(40+i*250,300,220,170,18,'#3E6F5B')+R(56+i*250,316,188,30,10,'#56907a',X);}).join('');},
 lobby:function(m){return R(0,0,800,600,0,m.old?'#B98A4E':'#7C4B52',X)+[0,1,2,3,4,5,6,7].map(function(i){return E(50+i*100,90,26,34,m.old?'#C79A5C':'#8A575E',X)+E(100+i*100,220,26,34,m.old?'#C79A5C':'#8A575E',X);}).join('')+R(0,428,800,180,0,'#4B3A3A',X)+[0,1,2,3,4,5,6,7].map(function(i){return P('M'+(i*110)+',428 h55 l-20,180 h-60Z','#E8DCC4',X);}).join('')+N('M0,428H800',INK,3)+R(-10,300,230,132,4,'#8A5228')+R(-16,286,244,18,4,'#B8743C')+[0,1,2].map(function(j){return [0,1,2,3].map(function(i){return R(24+i*42,130+j*40,34,32,2,'#5c3a28',INK,2);}).join('');}).join('')+G(180,272,.6,PR.bell())+N('M500,0V60','gold',5)+[440,500,560].map(function(x){return C(x,76,14,'#FFF0B0');}).join('')+N('M430,92 Q500,120 570,92','gold',6);},
 hotelhall:function(m){return R(0,0,800,600,0,'#5E6E5E',X)+[0,1,2,3,4,5,6,7,8].map(function(i){return R(i*96,0,40,420,0,'#687A68',X);}).join('')+R(0,428,800,180,0,'#8E2F3E',X)+N('M0,428H800',INK,3)+[130,670].map(function(x,i){return G(x,428,1.3,PR.door('#8A5228'))+T(x,232,['12','14'][i],30,'#FFE9A8');}).join('')+[280,520].map(function(x){return C(x,180,20,'#FFE88A')+R(x-5,196,10,26,2,'gold',INK,2.5);}).join('');},
 cafeteria:function(){return room('#FFD9A0','#EDEFF5',{tiles:1})+G(90,150,1.1,PR.window())+G(250,150,1.1,PR.window())+R(440,150,360,40,4,'#E5484D')+T(620,180,'LUNCH',30,'#fff')+R(440,300,370,128,4,'#9FB6CC')+R(430,284,390,18,4,'silver')+[500,590,680,760].map(function(x,i){return E(x,282,34,10,['orange','green','brown','yellow'][i]);}).join('');},
 schoolyard:function(m){return sky(m)+R(180,170,440,260,2,'#D77E5B')+R(330,110,140,320,2,'#E59273')+P('M320,114 L400,50 L480,114Z','#7A4A5A')+G(400,160,.7,PR.clock())+T(400,224,'SCHOOL',26,'#fff')+R(368,340,64,90,2,'#5b5468')+[210,270,500,560].map(function(x){return R(x,210,42,50,3,'#CFEFFF')+R(x,310,42,50,3,'#CFEFFF');}).join('')+R(0,428,800,180,0,tint(m,'#8ED081'),X)+P('M340,430 H460 L560,610 H240Z',tint(m,'#E6D9C0'),X)+G(80,440,1.1,PR.tree(tint(m,'#5DB36A')))+G(730,440,1,PR.tree(tint(m,'#5DB36A')))+weather(m);},
 playground:function(m){return sky(m)+hill(400,40,tint(m,'#A9DC8C'))+R(0,420,800,190,0,tint(m,'#86CB77'),X)+G(660,440,1.2,PR.slide())+G(170,440,1.2,PR.swing())+weather(m);},
 street:function(m){return sky(m)+house(110,420,1.1,tint(m,'#F7B7C9'),tint(m,'#A84A4A'))+house(320,420,1,tint(m,'#FFE08A'),tint(m,'#4A7FA8'))+house(520,420,1.15,tint(m,'#A8DCC9'),tint(m,'#8a5a8f'))+house(720,420,1,tint(m,'#F2B48A'),tint(m,'#55774a'))+R(0,416,800,40,0,tint(m,'#8ED081'),X)+R(0,452,800,50,0,tint(m,'#DAD5CC'),X)+R(0,500,800,110,0,tint(m,'#8C90A3'),X)+N('M0,456H800 M0,500H800',INK,2.5)+N('M20,556h80 M180,556h80 M340,556h80 M500,556h80 M660,556h80','#fff',7)+weather(m);},
 yard:function(m){return sky(m)+house(620,420,1.7,tint(m,'#FFE08A'),tint(m,'#C4572E'))+hill(420,10,tint(m,'#86CB77'))+R(0,410,800,200,0,tint(m,'#86CB77'),X)+[0,1,2,3,4,5,6,7,8,9].map(function(i){return P('M'+(i*48)+',430 v-70 l18,-18 l18,18 v70Z',tint(m,'#FFFFFF'),INK,3);}).join('')+G(80,420,1.2,PR.tree(tint(m,'#5DB36A')))+weather(m);},
 city:function(m){return sky(m)+bld(-10,120,300,tint(m,'#F2A79A'),m)+bld(120,90,220,tint(m,'#9FC6E8'),m)+bld(220,130,340,tint(m,'#F7D38A'),m)+bld(360,100,250,tint(m,'#B7A6E0'),m)+bld(470,130,370,tint(m,'#8FD0C0'),m)+bld(610,90,210,tint(m,'#F2B5CC'),m)+bld(710,110,310,tint(m,'#A7B6D9'),m)+R(0,430,800,50,0,tint(m,'#D8D6DC'),X)+R(0,478,800,130,0,tint(m,'#7E8296'),X)+N('M0,430H800 M0,478H800',INK,2.5)+N('M20,545h90 M200,545h90 M380,545h90 M560,545h90 M740,545h90','#FFE88A',7)+weather(m);},
 rooftop:function(m){return sky(m)+bld(-10,140,140,tint(m,'#F2A79A'),m)+bld(150,90,200,tint(m,'#9FC6E8'),m)+bld(560,120,180,tint(m,'#B7A6E0'),m)+bld(690,130,120,tint(m,'#F7D38A'),m)+R(0,420,800,190,0,tint(m,'#C98C74'))+R(0,410,800,26,0,tint(m,'#E3AE97'))+N('M0,480H800 M0,540H800',dk(tint(m,'#C98C74'),.12),3)+weather(m);},
 park:function(m){return sky(m)+hill(390,60,tint(m,'#B4E094'))+hill(440,30,tint(m,'#8FD07C'))+G(90,430,1.2,PR.tree(tint(m,'#5DB36A')))+G(710,430,1.3,PR.tree(tint(m,'#6FBF62')))+G(230,420,.8,PR.tree(tint(m,'#7CC46A')))+P('M330,610 Q380,500 480,440 L530,440 Q480,520 520,610Z',tint(m,'#F0DDB2'),X)+weather(m);},
 forest:function(m){return sky(m,['#A9DFC4','#DDF3DD'])+hill(380,40,tint(m,'#8CCB8C'))+[40,170,300,480,620,760].map(function(x,i){return G(x,430+(i%2)*14,1.3+(i%3)*.15,i%2?PR.pine(tint(m,'#3E8E63')):PR.tree(tint(m,'#55A868')));}).join('')+hill(470,26,tint(m,'#6DB86F'))+weather(m);},
 darkforest:function(m){var o=R(0,0,800,600,0,'#232B57',X)+(m.nomoon?'':C(600,110,64,'#FFF0B8',X));[60,160,290,420,540,680,770].forEach(function(x,i){o+=P('M'+(x-20)+',470 C'+(x-8)+',300 '+(x-14)+',120 '+(x-40)+',0 H'+(x+44)+' C'+(x+14)+',120 '+(x+10)+',300 '+(x+26)+',470Z',i%2?'#1A2048':'#2F386E',X);});return o+hill(470,20,'#2E4A5E')+[[120,380],[340,300],[610,360],[480,420],[240,430]].map(function(p){return C(p[0],p[1],5,'#FFE88A',X)+O(.25,C(p[0],p[1],14,'#FFE88A',X));}).join('');},
 castle:function(m){return sky(m,['#B9A6F0','#F7D5E8'])+hill(420,70,tint(m,'#9BD3A0'))+G(400,420,1,(function(){var w=tint(m,'#D9D3EA'),r=tint(m,'#7D5BD0');return R(-150,-150,300,150,0,w)+R(-200,-230,70,230,0,w)+R(130,-230,70,230,0,w)+R(-45,-260,90,260,0,w)+P('M-214,-228 L-165,-310 L-116,-228Z',r)+P('M116,-228 L165,-310 L214,-228Z',r)+P('M-62,-256 L0,-360 L62,-256Z',r)+P('M-28,0 V-60 q28,-36 56,0 V0Z','#5c3a28')+[-165,0,165].map(function(x){return R(x-12,x?-190:-200,24,38,12,'#FFF0B0');}).join('')+N('M0,-360 V-390',INK,4)+P('M0,-390 l36,11 l-36,11Z','red');})())+hill(450,20,tint(m,'#7CC482'))+weather(m);},
 hall:function(m){var o=R(0,0,800,600,0,m.cold?'#6F7FB5':'#6A4E93',X);for(var i=0;i<5;i++)o+=P('M'+(i*170-10)+',420 V180 Q'+(i*170+60)+',60 '+(i*170+130)+',180 V420Z','#54397C',X)+P('M'+(i*170+30)+',380 V200 Q'+(i*170+60)+',140 '+(i*170+92)+',200 V380Z',i%2?'#FFD98A':'#8FC7F0',INK,3);return o+R(0,424,800,180,0,'#A88BC9',X)+P('M300,424 H500 L640,610 H160Z','#C23B5E',X)+N('M0,424H800',INK,3)+[120,290,510,680].map(function(x){return G(x,110,.7,PR.candle());}).join('');},
 tower:function(m){return R(0,0,800,600,0,'#4B3B78',X)+O(.25,N('M0,80H800 M0,160H800 M0,240H800 M0,320H800 M0,400H800 M100,0v80 M300,0v80 M560,0v80 M200,80v80 M440,80v80 M680,80v80 M80,160v80 M600,160v80 M220,240v80 M700,240v80 M120,320v80 M640,320v80','#fff',4))+R(0,428,800,180,0,'#8A6A4F',X)+N('M0,428H800 M0,480H800 M0,540H800',INK,2.5)+P('M320,330 V150 Q400,50 480,150 V330Z','#2A3070')+star(370,170,8,'#FFF3B0',X,0,4,.35)+star(430,230,6,'#FFF3B0',X,0,4,.35)+C(430,150,18,'#FFF0B8',X)+G(120,400,1.2,PR.shelf())+G(680,400,1.2,PR.shelf());},
 maglib:function(m){var o=R(0,0,800,600,0,'#3E2F66',X);for(var j=0;j<4;j++){o+=R(0,j*104+14,800,88,0,'#2C2050',X);for(var i=0;i<44;i++){var h=58+((i*7+j*5)%5)*5;if((i+j)%11===5)continue;o+=R(i*18.4+2,j*104+102-h,15,h,1,['#C2506E','#3E9C97','#E0A93A','#7D5BD0','#4C9F6A','#4A7FC1','#D9755A'][(i*3+j)%7],'#1d1538',2);}o+=R(0,j*104+100,800,12,0,'#9A6B4B',X);}return o+R(0,428,800,180,0,'#6E4A70',X)+E(400,530,280,44,'#8E5F8C',X)+N('M0,428H800',INK,3);},
 library:function(m){var o=room('#CDE6EE','#D9A873',{planks:1});[0,1,2].forEach(function(k){o+=G(120+k*280,410,1.5,PR.shelf());});return o+R(60,40,680,56,8,'#F2788F')+T(400,80,m.board||'LIBRARY',36,'#fff');},
 lab:function(m){return room('#B8DDE8','#DDE3EE',{tiles:1})+G(130,430,1.3,PR.machine('teal'))+R(520,280,290,150,4,'#8B9BC0')+R(510,266,310,18,4,'#F4F6FB')+G(580,240,.7,PR.potion('lime'))+G(650,240,.7,PR.potion('pink'))+G(730,240,.7,PR.potion('orange'))+R(480,70,220,110,6,'#35684F')+N('M510,110 q20,-24 40,0 t40,0 M510,146 h70 M610,140 l20,14 l30,-50','#EAF6EC',4);},
 space:function(m){var o=R(0,0,800,600,0,'#1B1F4B',X)+O(.5,E(300,240,380,120,'#3A2F7E',X,0,-20)+E(560,420,300,80,'#4A3A92',X,0,-14)),r=rnd(4);for(var i=0;i<60;i++)o+=star(r()*800,r()*600,2+r()*5,i%5?'#FFF3B0':'#9AD4F5',X,0,4,.35);return o+G(120,130,.9,PR.planet('#F2788F'))+G(690,160,.6,PR.planet('#5DC2B8'));},
 moon:function(m){return BG.space(m)+G(620,110,.9,PR.earth())+hill(430,30,'#D5D3E4',INK)+[[120,500,50],[330,545,70],[610,500,60],[740,560,40]].map(function(p){return E(p[0],p[1],p[2],p[2]*.28,'#B5B2CB',INK,3);}).join('');},
 underwater:function(m){var o=R(0,0,800,600,0,m.night?'#1E4B82':'#4DB4D7',X)+O(.3,P('M100,0 L220,0 L140,600 L-40,600Z','#fff',X)+P('M420,0 L500,0 L520,600 L380,600Z','#fff',X)+P('M640,0 L740,0 L860,600 L700,600Z','#fff',X));return o+hill(470,30,'#F0DCA0',INK)+G(70,500,1.1,PR.seaweed())+G(120,510,.8,PR.seaweed('teal'))+G(720,500,1.1,PR.coral())+G(650,520,.8,PR.coral('purple'))+G(260,140,1,PR.bubbles());},
 beach:function(m){return sky(m)+R(0,300,800,140,0,tint(m,'#4FB3DA'),X)+N('M40,350q20,-12 40,0 M240,380q20,-12 40,0 M500,340q20,-12 40,0 M660,390q20,-12 40,0','#fff',4)+P('M0,420 Q200,390 400,425 T800,410 V610 H0Z',tint(m,'#F7DD9A'),X)+G(80,450,1.3,PR.palm())+weather(m);},
 sea:function(m){return sky(m)+R(0,330,800,280,0,tint(m,'#3E9FCC'),X)+[0,1,2].map(function(i){return P('M-20,'+(380+i*76)+' q40,-30 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 V620 H-20Z',tint(m,['#5BB8DE','#3E9FCC','#2E86B5'][i]),X);}).join('')+weather(m);},
 mountain:function(m){return sky(m)+P('M-20,440 L160,150 L300,360 L440,90 L640,400 L720,280 L820,440Z',tint(m,'#93A4CE'))+P('M160,150 L120,214 L150,200 L170,226 L204,216Z','#fff',INK,3)+P('M440,90 L388,186 L424,166 L446,198 L504,188Z','#fff',INK,3)+hill(440,40,tint(m,'#8FD07C'))+weather(m);},
 snowy:function(m){m.snow=m.night?0:1;return sky(m)+hill(390,60,m.night?'#8FA0CC':'#EAF3FB')+[90,230,600,730].map(function(x,i){return G(x,430,1+(i%2)*.3,PR.pine(m.night?'#2B5E5A':'#5FA48A')+P('M-16,-128 L0,-156 L16,-128 Q0,-120 -16,-128Z','#fff',INK,3));}).join('')+hill(450,26,m.night?'#B4C2E6':'#fff')+weather({snow:1});},
 cave:function(m){return R(0,0,800,600,0,'#4A3A5E',X)+P('M0,0 H800 V120 L740,210 L690,110 L610,180 L560,80 L470,150 L400,70 L320,170 L260,90 L170,190 L110,100 L50,220 L0,130Z','#32264A',X)+hill(450,24,'#6B5680',INK)+G(80,470,.9,PR.gem('purple'))+G(720,470,1.1,PR.gem('teal'))+G(660,490,.6,PR.gem('pink'))+O(.15,C(400,330,240,'#FFE88A',X));},
 farm:function(m){return sky(m)+hill(390,40,tint(m,'#B4E094'))+G(620,420,1.2,R(-90,-110,180,110,0,tint(m,'#D2453F'))+P('M-104,-106 L-70,-170 H70 L104,-106Z',tint(m,'#8B3A3A'))+R(-34,-70,68,70,0,'#fff')+N('M-34,-70 L34,0 M34,-70 L-34,0',"#D2453F",6))+G(740,420,1,R(-30,-190,60,190,4,tint(m,'#C9CFDB'))+P('M-30,-186 q30,-46 60,0Z',tint(m,'#8d93a8')))+hill(440,16,tint(m,'#8FD07C'))+[0,1,2,3,4,5].map(function(i){return N('M'+(20+i*70)+',470 v-70','#fff',9);}).join('')+N('M0,420H400 M0,446H400','#fff',8)+weather(m);},
 garden:function(m){return sky(m)+hill(390,30,tint(m,'#B4E094'))+G(700,420,1.1,PR.tree(tint(m,'#6FBF62')))+R(0,416,800,194,0,tint(m,'#86CB77'),X)+[0,1,2].map(function(i){return E(260+i*20,462+i*44,250,17,tint(m,'#9A6B4B'),INK,3);}).join('')+weather(m);},
 stage:function(m){return R(0,0,800,600,0,'#3C2A5E',X)+O(.28,P('M200,0 L260,0 L420,470 L120,470Z','#FFF3A0',X)+P('M600,0 L540,0 L390,470 L690,470Z','#FFF3A0',X))+R(0,450,800,160,0,'#C98B52')+N('M0,490H800 M0,540H800','#a9713a',3)+G(400,300,1,PR.curtain());},
 pool:function(m){return sky(m)+R(0,360,800,80,0,'#F0E2C8',X)+R(0,410,800,200,0,'#58C2E0',X)+N('M0,410H800',INK,4)+N('M60,460q20,-12 40,0 M260,500q20,-12 40,0 M480,450q20,-12 40,0 M640,520q20,-12 40,0','#fff',5);},
 cloudland:function(m){return sky(m,m.night?0:['#9CC9F5','#FFE0EC'])+[[0,480,120],[150,520,120],[320,500,130],[500,520,130],[680,490,130],[800,520,100]].map(function(p){return C(p[0],p[1],p[2],m.night?'#B9BFE8':'#fff',X);}).join('')+R(0,520,800,90,0,m.night?'#B9BFE8':'#fff',X);},
 sky:function(m){return sky(m)+O(.95,G(120,470,1.4,puffs())+G(640,500,1.6,puffs())+G(400,560,1.3,puffs()));},
 field:function(m){return sky(m)+hill(370,30,tint(m,'#6FBF62'))+R(0,390,800,220,0,tint(m,'#7CCB6C'),X)+P('M0,390H800V430H0Z M0,490H800V545H0Z',tint(m,'#8AD67A'),X)+G(660,430,1,PR.goal())+weather(m);},
 camp:function(m){m.night=m.day?0:1;return sky(m)+hill(380,50,tint(m,'#6FA97C'))+[60,160,680,760].map(function(x,i){return G(x,430,1.2+(i%2)*.2,PR.pine(tint(m,'#3E8E63')));}).join('')+hill(440,16,tint(m,'#7CC482'))+G(230,420,.9,PR.tent());},
 museum:function(m){return room('#E9DFF2','#C9B8D8',{tiles:1})+[150,400,650].map(function(x,i){return R(x-70,100,140,120,3,'gold')+R(x-58,112,116,96,0,['#9AD4F5','#F7B7C9','#A8E6CF'][i],INK,3)+[PR.sun,PR.flower,PR.boat][i]().replace(/^/,'<g transform="translate('+x+' 160) scale(.5)">')+'</g>';}).join('');},
 shop:function(m){return room('#C9B3F5','#9A6B4B',{planks:1})+[120,250].map(function(y){return R(30,y+34,740,13,3,'#8B5A3C')+[0,1,2,3,4,5,6,7,8].map(function(i){return G(74+i*81,y,.72,PR.potion(['red','lime','sky','pink','orange','purple','teal','yellow'][(i*3+y)%8]));}).join('');}).join('')+R(-10,360,820,80,4,'#A9683A')+R(-10,346,820,18,4,'#C98B52');},
 store:function(m){return room('#D9F0C9','#E6E9F0',{tiles:1})+[150,270].map(function(y,j){return R(20,y+44,760,12,2,'#8d93a8')+[0,1,2,3,4,5,6,7,8,9].map(function(i){return (i+j)%2?R(44+i*74,y-8,36,52,4,['red','blue','yellow','teal','pink'][i%5]):C(62+i*74,y+22,21,['orange','green','purple','lime','gold'][i%5]);}).join('');}).join('')+T(400,90,'SUPER FOOD MART',36,'#2E7350');},
 attic:function(m){return R(0,0,800,600,0,'#8A6A4F',X)+P('M0,0 H400 L0,330Z','#6E513C',X)+P('M800,0 H400 L800,330Z','#6E513C',X)+N('M400,0 L0,330 M400,0 L800,330',INK,4)+R(0,430,800,180,0,'#B98F63',X)+N('M0,430H800 M0,480H800 M0,540H800',INK,2.5)+C(400,180,50,m.night?'#2A3070':'#AEE0F8',INK,7)+N('M350,180H450 M400,130V230',INK,5)+G(110,440,1.1,PR.box())+G(690,440,1.2,PR.box())+G(700,370,.8,PR.box());},
 town:function(m){return sky(m,['#F9C7DD','#FFE9D0'])+[[90,'#9FC6E8'],[230,'#F7D38A'],[370,'#F2A79A'],[510,'#A8DCC9'],[660,'#C9B3F5']].map(function(h,i){return G(h[0],430,1.15+(i%2)*.15,R(-62,-170,124,170,2,tint(m,h[1]))+P('M-76,-166 L-20,-250 L0,-226 L20,-250 L76,-166Z',tint(m,'#7A4A6A'))+R(-46,-142,34,40,16,'#FFF0B0')+R(14,-142,34,40,16,'#FFF0B0')+P('M-18,0 V-58 q18,-26 36,0 V0Z','#7A4A28')+(i%2?R(-60,-86,120,18,3,tint(m,'#E5484D')):''));}).join('')+R(0,428,800,180,0,tint(m,'#CDBFD6'),X)+[0,1,2,3].map(function(i){return [0,1,2,3,4,5,6].map(function(j){return E(j*130+(i%2)*65,456+i*40,52,13,tint(m,'#DDD1E4'),X);}).join('');}).join('')+N('M0,428H800',INK,3)+weather(m);},
 bridge:function(m){return sky(m,['#A9DFC4','#DDF3DD'])+hill(380,50,tint(m,'#8CCB8C'))+R(0,460,800,150,0,tint(m,'#5BB8DE'),X)+N('M90,520q20,-12 40,0 M600,540q20,-12 40,0 M360,570q20,-12 40,0','#fff',4)+G(400,400,1.9,PR.bridge())+G(60,430,1,PR.tree(tint(m,'#55A868')))+G(750,430,1,PR.tree(tint(m,'#55A868')))+weather(m);},
 businside:function(){return R(0,0,800,600,0,'#F6D56A',X)+[0,1,2,3].map(function(i){return R(30+i*195,70,160,150,14,'#BFE6F8');}).join('')+R(0,440,800,170,0,'#8C90A3',X)+N('M0,440H800 M0,30H800',INK,4)+[0,1,2,3].map(function(i){return R(20+i*200,300,150,190,22,'#3E7FB8')+R(34+i*200,314,122,30,10,'#5A98CE',X);}).join('');},
 fairground:function(m){return sky(m)+G(620,300,1,C(0,0,140,'#fff',INK,8).replace('fill="#FFFFFF"','fill="none"')+N('M0,-136V136 M-136,0H136 M-96,-96L96,96 M96,-96L-96,96','#7f8296',5)+[0,1,2,3,4,5,6,7].map(function(i){return R(136*Math.cos(i*.785)-17,136*Math.sin(i*.785)-6,34,28,7,['red','yellow','teal','pink'][i%4]);}).join('')+N('M0,0L-60,160 M0,0L60,160',INK,9))+G(150,430,1,P('M-120,0 V-110 L0,-200 L120,-110 V0Z','#fff')+P('M-120,0V-110L0,-200L-50,-110V0Z','red',INK,3)+P('M120,0V-110L0,-200L50,-110V0Z','red',INK,3))+R(0,430,800,180,0,tint(m,'#F0DDB2'),X)+N('M0,430H800',INK,3);},
 plain:function(m){var c=m.c?'#'+m.c:'#FFD94A';var o=R(0,0,800,600,0,c,X);for(var i=0;i<18;i++){var a=i*20*Math.PI/180,b=a+10*Math.PI/180;o+=P('M400,330 L'+(400+900*Math.cos(a)).toFixed(0)+','+(330+900*Math.sin(a)).toFixed(0)+' L'+(400+900*Math.cos(b)).toFixed(0)+','+(330+900*Math.sin(b)).toFixed(0)+'Z',lt(c,.3),X);}return o;},
 dream:function(m){var o=R(0,0,800,600,0,'#6A58B8',X);[['#8E78D8',560],['#B79AEB',430],['#E3B9F0',300],['#FFE3EC',170]].forEach(function(r){o+=E(400,330,r[1],r[1]*.72,r[0],X);});var q=rnd(3);for(var i=0;i<26;i++)o+=star(q()*800,q()*600,4+q()*8,'#FFF3B0',X,0,4,.35);return o;}
};

/* ---------- scene language ---------- */
var FACT={animals:1,space:1,people:1,history:1};
function label(x,y,tx,ty,t){var l=wrap(t,17),m=Math.max.apply(0,l.map(function(a){return a.length;})),w=m*11.6+22,h=l.length*23+12;x=Math.min(Math.max(x,w/2+8),792-w/2);return (tx==null?'':'<path d="M'+x+','+y+' L'+tx+','+ty+'" stroke="#fff" stroke-width="6"/><path d="M'+x+','+y+' L'+tx+','+ty+'" stroke="#24303C" stroke-width="2.5"/>'+C(tx,ty,5,'#fff','#24303C',2.5))+R(x-w/2,y-h/2,w,h,7,'#fff','#24303C',2.5)+l.map(function(a,i){return T(x,y-h/2+24+i*23,a,20,'#24303C');}).join('');}
function wrap(t,n){var w=t.split(' '),l=[],c='';w.forEach(function(x){if((c+' '+x).trim().length>n&&c){l.push(c);c=x;}else c=(c+' '+x).trim();});l.push(c);return l;}
function bubble(x,y,t,heads){var n=t.length>34?18:t.length>16?14:16,l=wrap(t,n),m=Math.max.apply(0,l.map(function(a){return a.length;})),w=Math.max(70,m*13.4+36),h=l.length*27+24;
 x=Math.min(Math.max(x,w/2+10),790-w/2);y=Math.min(Math.max(y,h/2+10),560);
 var best=null,bd=1e9;heads.forEach(function(p){var d=Math.hypot(p[0]-x,(p[1]-y)*.8);if(d<bd){bd=d;best=p;}});
 var tail='';
 if(best){var dx=best[0]-x,dy=best[1]-y,L=Math.hypot(dx,dy)||1,ex=x+dx*Math.max(.3,(L-10)/L),ey=y+dy*Math.max(.3,(L-10)/L);
  if(Math.abs(dy)>h/2||Math.abs(dx)>w/2){var bx=x+Math.max(-w/2+26,Math.min(w/2-26,dx*.35)),by=y+(Math.abs(dy)>h*.5?(dy>0?h/2-5:-h/2+5):0),hz=Math.abs(dy)<=h*.5;
   if(hz)bx=x+(dx>0?w/2-5:-w/2+5);
   tail=hz?'M'+bx+','+(by-10)+' L'+ex.toFixed(0)+','+ey.toFixed(0)+' L'+bx+','+(by+10)+'Z':'M'+(bx-11)+','+by+' L'+ex.toFixed(0)+','+ey.toFixed(0)+' L'+(bx+11)+','+by+'Z';}}
 return (tail?P(tail,'#fff'):'')+R(x-w/2,y-h/2,w,h,24,'#fff')+(tail?P(tail,'#fff',X):'')+l.map(function(a,i){return T(x,y-h/2+33+i*27,a,23,'#2b2233');}).join('');}
function fx(t,x,y,s,c,r){return G(x,y,s||1,T(0,0,t,70,c||'yellow','Luckiest Guy',0,INK,13),r==null?-7:r);}
function num(s){var p=s.split(',');return [parseFloat(p[0]),p[1]==null?null:parseFloat(p[1])];}
var BASE=1.3;
function scene(src,cast,genre){
 W=genre==='funny'?4.6:genre==='magic'?3.6:4;INK=genre==='funny'?'#1f1a26':genre==='magic'?'#2a1d4e':genre==='spooky'?'#15121F':'#3a2c38';if(FACT[genre]||genre==='novel'){W=2.4;INK='#24303C';}
 var parts=src.split('|').map(function(s){return s.trim();}).filter(Boolean),b=parts.shift().split(/\s+/),m={};
 b.slice(1).forEach(function(k){var q=k.split('=');m[q[0]]=q[1]||1;});
 if(!BG[b[0]])miss('bg '+b[0]);
 var o=(BG[b[0]]||BG.plain)(m)+(m.night&&/store|corridor|bathroom|kitchen|classroom|hallway|library|lab|shop|cafeteria|museum|stage/.test(b[0])&&b[0]!=='maglib'?O(.5,R(0,0,800,600,0,'#232a66',X)):''),heads=[],talk='',later='';
 if(m.dim)[[330,290],[390,350],[450,410]].forEach(function(r){o+='<path d="M0,0H800V600H0Z M'+(400-r[0])+',390 a'+r[0]+','+r[1]+' 0 1 0 '+2*r[0]+',0 a'+r[0]+','+r[1]+' 0 1 0 -'+2*r[0]+',0Z" fill="#0E0A20" opacity=".24" fill-rule="evenodd"/>';});
 if(m.mist)o+=O(.3,E(180,500,330,34,'#E6EEF5',X)+E(620,470,330,30,'#E6EEF5',X));
 parts.forEach(function(p){
  var k=p.charAt(0);
  if(k==='@'){var a=p.slice(1).match(/^(\S+)\s+([\s\S]*)$/);later+='\u0001'+a[1]+'\u0002'+a[2];return;}
  if(k==='!'){var f=p.slice(1).match(/^(.*?)\s+(\d+,\d+)(.*)$/);if(!f){miss('fx '+p);return;}var q=num(f[2]),sc=1,cc='yellow',rr=-7;f[3].trim().split(/\s+/).forEach(function(z){if(/^[\d.]+$/.test(z))sc=+z;else if(/^r-?\d+$/.test(z))rr=+z.slice(1);else if(z)cc=z;});talk+=fx(f[1],q[0],q[1],sc,cc,rr);return;}
  if(k==='^'){var lb=p.slice(1).match(/^(\d+),(\d+)(?:>(\d+),(\d+))?\s+([\s\S]*)$/);if(!lb){miss('label '+p);return;}talk+=label(+lb[1],+lb[2],lb[3]==null?null:+lb[3],+lb[4],lb[5]);return;}
  if(k==='~'){var g=p.slice(1).match(/^(\S+)\s+(\S+)\s+([\s\S]*)$/);var q2=num(g[1]),zz=g[2].split(',');o+=T(q2[0],q2[1],g[3],+zz[0],zz[1]||INK);return;}
  var tk=p.split(/\s+/);
  if(k==='*'){var nm=tk[0].slice(1),pos=num(tk[1]),s=1,c=null,rot=0,fl=false;tk.slice(2).forEach(function(z){if(/^[\d.]+$/.test(z))s=+z;else if(z==='<')fl=true;else if(/^r-?\d+$/.test(z))rot=+z.slice(1);else c=z;});o+=G(pos[0],pos[1],s,prop(nm,c),rot,fl);return;}
  var c0=cast[tk[0]];if(!c0){miss('actor '+tk[0]+' in '+src.slice(0,40));return;}
  if(!POSE[tk[1]])miss('pose '+tk[1]);if(!EX[tk[2]])miss('expr '+tk[2]);
  var xy=num(tk[3]||'400'),y=xy[1]==null?545:xy[1],ss=(c0.s||1)*BASE,flip=false,ro=0,it=null;if(isNaN(xy[0]))miss('pos '+p);
  tk.slice(4).forEach(function(z){if(z==='<')flip=true;else if(z==='>')flip=false;else if(/^s[\d.]+$/.test(z))ss=+z.slice(1)*BASE;else if(/^r-?\d+$/.test(z))ro=+z.slice(1);else if(z.charAt(0)==='+'){var u=z.slice(1).split(':');it=[u[0],u[1]?+u[1]:.5,u[2],u[3]?+u[3]:0];}else miss('flag '+z);});
  var air=/jump|fly|fall|ride/.test(tk[1]);
  var ob=c0.q?quad(c0,tk[1],tk[2]):c0.th?thing(c0,tk[1],tk[2],it):kid(c0,tk[1],tk[2],it);
  if(!air&&!c0.float&&tk[1]!=='lie')o+=O(.18,E(xy[0],y+1,(c0.q?76:c0.th?52:44)*ss,9*ss,'#1a1030',X));
  if(c0.th==='ghost'||c0.float)y-=14;
  o+=G(xy[0],y,ss,ob.svg,ro,flip);
  var tp=y+ob.hy*ss*.94;heads.push([xy[0]+(flip?-1:1)*ob.hx*ss,tp+2]);
 });
 if(later)later.split('\u0001').filter(Boolean).forEach(function(z){var a=z.split('\u0002'),q=num(a[0]);talk+=bubble(q[0],q[1],a[1],heads);});
 return o+talk;
}
function svg(inner,vb,extra){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(vb||'0 0 800 600')+'" '+(extra||'')+'>'+inner+'</svg>';}
/* ---------- covers (600 x 800) ---------- */
function lines(l,x,y,sz,f,fill,w,anchor){return l.map(function(t,i){return '<text x="'+x+'" y="'+(y+i*sz*w)+'" font-family="'+f+',serif" font-size="'+sz+'" text-anchor="'+(anchor||'middle')+'" fill="'+fill+'">'+esc(t)+'</text>';}).join('');}
function factCover(b){var c=col(b.color),l=wrap(b.title.toUpperCase(),14),lg=Math.max.apply(0,l.map(function(x){return x.length;})),sz=Math.min(104,Math.floor(1120/lg),Math.floor(172/l.length)),lum=parseInt(c.substr(1,2),16)*.3+parseInt(c.substr(3,2),16)*.59+parseInt(c.substr(5,2),16)*.11,k=lum>150?'#1B2530':'#fff';
 return svg('<svg x="0" y="0" width="600" height="560" viewBox="'+(b.crop==null?80:b.crop)+' 0 643 600" preserveAspectRatio="xMidYMid slice">'+scene(b.cover,{},b.genre)+'</svg>'+R(0,548,600,252,0,c,X)+R(0,548,600,10,0,k,X)+lines(l,34,560+(186-l.length*sz*.9)/2+sz*.84,sz,'Passion One',k,.9,'start')+'<text x="34" y="776" font-family="Grandstander,sans-serif" font-weight="700" font-size="25" fill="'+k+'">A true book</text>','0 0 600 800','preserveAspectRatio="none"');}
function novelCover(b){var l=wrap(b.title,13),lg=Math.max.apply(0,l.map(function(x){return x.length;})),sz=Math.min(82,Math.floor(900/lg)),k=b.light?'#1B2530':'#fff',h=l.length*sz*1.08;
 return svg('<svg x="0" y="0" width="600" height="800" viewBox="'+(b.crop==null?175:b.crop)+' 0 450 600" preserveAspectRatio="xMidYMid slice">'+scene(b.cover,{},'novel')+'</svg>'+'<rect width="600" height="'+(h+96)+'" fill="'+col(b.color)+'" opacity=".82"/>'+lines(l,40,48+sz*.86,sz,'Young Serif',k,1.08,'start')+'<rect x="40" y="'+(h+58)+'" width="120" height="7" fill="'+k+'"/>','0 0 600 800','preserveAspectRatio="none"');}
var FONT={funny:'Luckiest Guy',magic:'Berkshire Swash',life:'Grandstander',spooky:'Creepster',animals:'Passion One',space:'Passion One',people:'Passion One',history:'Passion One',novel:'Young Serif'};
function cover(b){
 if(FACT[b.genre])return factCover(b);if(b.genre==='novel')return novelCover(b);
 var art=scene(b.cover,b.cast,b.genre),c=col(b.color),f=FONT[b.genre];
 var words=b.title.toUpperCase===undefined?b.title:b.title,mx=b.genre==='funny'?13:b.genre==='magic'?15:15;
 var l=wrap(b.title,b.title.length>26?mx+2:mx),longest=Math.max.apply(0,l.map(function(x){return x.length;}));
 var sz=Math.min(86,Math.floor((b.genre==='funny'?880:b.genre==='spooky'?1150:b.genre==='magic'?900:930)/longest),Math.floor((b.genre==='spooky'?168:l.length>2?182:205)/l.length));
 var o=R(0,0,600,800,0,c,X);
 // full-bleed art, cropped to the cover
 o+='<svg x="0" y="200" width="600" height="600" viewBox="'+(b.crop||100)+' 0 600 600" preserveAspectRatio="xMidYMid slice">'+art+'</svg>';
 if(b.genre==='funny'){
  o+=P('M0,0 H600 V196 L560,226 L520,200 L470,232 L420,204 L370,234 L320,206 L270,236 L220,206 L170,232 L120,202 L70,228 L30,200 L0,222Z',c,INK,6);
  var dd='';for(var i=0;i<60;i++)dd+=C((i%12)*52+((i/12|0)%2?26:0),((i/12)|0)*44+14,7,lt(c,.18),X);o+=dd;
 }else if(b.genre==='magic'){
  o+=P('M0,0 H600 V190 C480,250 400,190 300,226 C200,190 120,250 0,190Z',c,'#F2B632',7)+star(40,40,11,'#FFE88A',X,0,4,.35)+star(560,46,13,'#FFE88A',X,0,4,.35)+star(540,170,8,'#FFE88A',X,0,4,.35)+star(52,164,9,'#FFE88A',X,0,4,.35);
  o+='<rect x="14" y="14" width="572" height="772" rx="18" fill="none" stroke="#F2B632" stroke-width="6"/>';
 }else if(b.genre==='spooky'){
  o+=P('M0,0 H600 V204 L585,190 C575,236 560,236 552,200 C540,190 520,196 512,214 C500,262 486,262 478,212 C440,186 400,200 380,206 C370,244 352,244 344,208 C300,190 240,196 214,206 C206,256 188,256 180,210 C140,190 110,200 92,206 C82,236 66,236 58,204 C40,190 16,196 0,214Z',c,INK,6);
 }else{
  o+=P('M0,0 H600 V204 Q300,250 0,204Z',c,'#fff',9);
 }
 var lum=parseInt(c.substr(1,2),16)*.3+parseInt(c.substr(3,2),16)*.59+parseInt(c.substr(5,2),16)*.11,ink=lum>165?'#2b2233':'#fff',tf=b.genre==='funny'?(lum>165?'#E5303A':'#FFE04A'):b.genre==='magic'?'#FFEFB0':b.genre==='spooky'?(lum>150?'#3A1230':'#FFD27A'):ink;
 if(b.genre==='magic'&&lum>150)tf='#3a1d6e';
 var lh=sz*1.0,y0=112-(l.length-1)*lh/2+sz*.32;
 l.forEach(function(t,i){o+='<text x="300" y="'+(y0+i*lh)+'" font-family="'+f+',sans-serif" font-weight="'+(b.genre==='life'?800:400)+'" font-size="'+sz+'" text-anchor="middle" fill="'+tf+'"'+(b.genre==='funny'?' stroke="'+(lum>165?'#fff':INK)+'" stroke-width="12" stroke-linejoin="round" paint-order="stroke"':'')+'>'+esc(t)+'</text>';});
 if(b.chapters)o+=P('M0,736 H600 V800 H0Z',INK,X)+T(300,780,'A chapter book',34,'#fff');
 return svg(o,'0 0 600 800','preserveAspectRatio="none"');}
function portrait(c,ex){W=4.6;INK='#1f1a26';var o=c.q?quad(c,'stand',ex):c.th?thing(c,'stand',ex,null):kid(c,'stand',ex,null);var s=c.th==='octo'?204:c.th?190:176,x=c.q?o.hx-s/2:-s/2,y=c.th?-TH[c.th].h-34:c.q?o.hy+40-s*.5:o.hy+30-s*.58;return svg(o.svg,x+' '+y+' '+s+' '+s);}
window.Art={portrait:portrait,kit:{PR:PR,BG:BG,P:P,N:N,E:E,C:C,R:R,G:G,O:O,T:T,X:X,star:star,puff:puff,limb:limb,lt:lt,dk:dk,mix:mix,col:col,hill:hill,sky:sky,tint:tint,rnd:rnd,ink:function(){return INK;}},scene:scene,svg:svg,cover:cover,misses:misses,col:col,mix:mix,lt:lt,dk:dk,FONT:FONT,prop:prop,G:G,setInk:function(i,w){INK=i;W=w;},list:{BG:Object.keys(BG),PR:Object.keys(PR),POSE:Object.keys(POSE),EX:Object.keys(EX),HAIR:Object.keys(HAIR),TH:Object.keys(TH),SP:Object.keys(SP)}};
})();
