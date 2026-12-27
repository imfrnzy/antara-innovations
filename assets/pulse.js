/* PulseX page: download at the top, a shorter page, and a heartbeat that runs. The words come from the page itself. */
(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function q(s,r){return (r||document).querySelector(s)}
function qa(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function make(t,c,p){var e=document.createElement(t);if(c)e.className=c;if(p)p.appendChild(e);return e}
var hero=q('#hero'),main=q('#main');if(!hero||!main)return;
qa('.rv',main).forEach(function(e){e.classList.remove('rv')});

/* top: stores and price move up, the film becomes the phone */
var wrap=q('.wrap',hero),ecg=q('.ecg',hero);if(ecg)ecg.remove();
var grid=make('div','ph-grid'),left=make('div','',grid),right=make('div','phone-col',grid);
while(wrap.firstChild)left.appendChild(wrap.firstChild);wrap.appendChild(grid);
var h1=q('.h1',left),get=q('#get'),stores=get&&q('.stores',get),price=get&&q('.prose2 p',get);
if(stores){var after=h1.nextSibling;left.insertBefore(stores,after);if(price){price.className='price';left.insertBefore(price,after)}
  var qr=get&&q('.qr',get);if(qr)left.insertBefore(qr,after);
  var gb=q('a[href="#get"]',left);if(gb)gb.remove();get.id='';stores.id='get';
  var head=q('.two>div',get);if(head)head.remove();var t=q('.wrap',get);if(t)t.classList.remove('two')}
var tag=left.lastElementChild;if(tag&&tag.tagName==='P'){tag.removeAttribute('style');tag.className='tag'}
var watch=q('#watch'),video=watch&&q('video',watch);
if(video){var frame=make('div','phone-frame',right);frame.appendChild(video);video.removeAttribute('style');
  var eb=q('.eyebrow',watch),h2=q('.h2',watch),pr=q('.prose2',watch);
  if(eb)right.appendChild(eb);if(h2)right.appendChild(h2);
  if(pr){right.appendChild(pr)}
  watch.remove();
  if(!still){video.muted=true;video.loop=true;video.autoplay=true;var p=video.play();if(p&&p.catch)p.catch(function(){})}}

/* heartbeat behind the top */
var cv=make('canvas');cv.id='beat';cv.setAttribute('aria-hidden','true');hero.insertBefore(cv,hero.firstChild);
var x=cv.getContext('2d'),W=0,H=0,on=false,raf=0;
function size(){var d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
var SH=[[0,0],[.3,0],[.34,-.12],[.38,0],[.44,0],[.47,.18],[.5,-1],[.54,.55],[.57,0],[.68,0],[.74,-.22],[.8,0],[1,0]];
function yAt(px,base,amp){var u=(px%360)/360;for(var i=1;i<SH.length;i++)if(u<=SH[i][0]){var a=SH[i-1],b=SH[i];return base+amp*(a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]))}return base}
function draw(ms){
  x.clearRect(0,0,W,H);
  x.strokeStyle='rgba(111,227,193,.06)';x.lineWidth=1;
  for(var gx=0;gx<W;gx+=36){x.beginPath();x.moveTo(gx,0);x.lineTo(gx,H);x.stroke()}
  for(var gy=0;gy<H;gy+=36){x.beginPath();x.moveTo(0,gy);x.lineTo(W,gy);x.stroke()}
  (W<821?[[H-42,44,.22,'255,143,107',1]]:[[H-48,62,.2,'255,143,107',1],[H*.22,34,.09,'111,227,193',.45]]).forEach(function(L,n){
    var head=still?W:((ms*.18*L[4]+n*500)%(W+420));
    for(var px=0;px<W;px+=4){var age=head-px;if(age<0)age+=W+420;var o=age<520?(1-age/520):0,al=Math.max(L[2],o*.95);
      x.strokeStyle='rgba('+L[3]+','+al.toFixed(3)+')';x.lineWidth=1.4+o*1.8;x.beginPath();x.moveTo(px,yAt(px,L[0],L[1]));x.lineTo(px+4,yAt(px+4,L[0],L[1]));x.stroke()}
    if(!still&&head<W){var y=yAt(head,L[0],L[1]);x.shadowColor='rgb('+L[3]+')';x.shadowBlur=22;x.fillStyle='#fff';x.beginPath();x.arc(head,y,4,0,7);x.fill();x.shadowBlur=0}});
  if(on&&!still)raf=requestAnimationFrame(draw)}
function go(v){cancelAnimationFrame(raf);on=v;if(v)raf=requestAnimationFrame(draw)}
size();addEventListener('resize',function(){size();if(still)draw(0)});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){go(e[0].isIntersecting)}).observe(hero);else go(true);

/* little moving pictures: one per feature. Drawn in code, no images. */
function svg(b){return '<svg viewBox="0 0 200 120" aria-hidden="true">'+b+'</svg>'}
function T(x,y,t,c,sz){return '<text x="'+x+'" y="'+y+'" class="'+(c||'ink')+'" font-size="'+(sz||9)+'" text-anchor="middle">'+t+'</text>'}
function R(x,y,w,h,c,r,extra){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r===undefined?5:r)+'" class="'+c+'" '+(extra||'')+'/>'}
function C(x,y,r,c,extra){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'" '+(extra||'')+'/>'}
function P(d,c,extra){return '<path d="'+d+'" class="'+c+'" '+(extra||'')+'/>'}
function D(s){return 'style="animation-delay:'+s+'s"'}
function each(n,f){var o='';for(var k=0;k<n;k++)o+=f(k);return o}
var V={
 assistant:function(){return C(100,60,17,'fa pulse')+C(100,60,30,'ln ripple')+C(100,60,30,'ln ripple',D(1.2))+P('M86 60h8l4-9 5 18 4-9h7','wh')+
   each(6,function(k){var a=k*Math.PI/3-.3,x=100+Math.cos(a)*68,y=60+Math.sin(a)*46;return P('M100 60L'+x+' '+y,'flow',D(k*.3))+C(x,y,6,'so bob',D(k*.4))})},
 letters:function(){return R(58,10,84,100,'paper',6)+each(7,function(k){return R(68,24+k*11,k%3==2?40:64,4,'mu type',2,D(k*.35))})+P('M70 100c8-12 10 4 18-6s8 6 16-2','co draw')+C(142,100,13,'fa pop',D(2.6))+P('M136 100l4 4 8-9','wh pop',D(2.6))},
 followups:function(){return each(5,function(k){var x=30+k*35;return C(x,32,9,k==3?'fc blink':'so')+P('M'+(x-13)+' 56c0-16 26-16 26 0z',k==3?'fc blink':'so')})+R(70,70,96,30,'paper fly',12)+R(82,80,60,4,'mu fly',2)+R(82,89,40,4,'mu fly',2)+P('M135 58L135 68','co flow')},
 voice:function(){return each(17,function(k){return R(22+k*5.5,42,3,36,k%2?'fa wave':'fc wave',1.5,D((k%6)*.13))})+P('M122 60h14m-5-5 5 5-5 5','ink-s')+R(142,30,40,60,'paper',6)+each(3,function(k){return R(148,38+k*17,28,12,'so',3)})+R(148,55,28,12,'fa pop',3,D(1.6))},
 smart:function(){return each(4,function(k){return each(3,function(j){var x=38+j*44,y=14+k*24;if(k==1&&j==1)return R(x,y,36,18,'ln dash')+R(x,y,36,18,'fc drop',5);return R(x,y,36,18,(j+k)%3?'so':'fa dim')})})+C(118,36,10,'ln ripple',D(1))},
 visits:function(){var d='M26 94C60 94 50 40 92 46S130 96 174 30';return P(d,'road')+P(d,'flow')+C(26,94,7,'fa')+C(174,30,7,'fc pulse')+'<g><rect x="-10" y="-6" width="20" height="10" rx="4" class="ink"/><circle cx="-5" cy="5" r="3" class="fa"/><circle cx="6" cy="5" r="3" class="fa"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" path="'+d+'"/></g>'},
 where:function(){return R(18,50,164,30,'so',15)+R(20,52,54,26,'fa slide',13)+P('M34 40l13-12 13 12v0M38 38v10h18V38','ink-s')+P('M140 30h18v18h-18zM149 34v10M144 39h10','ink-s')+each(5,function(k){return C(40+k*30,100,6,k%2?'fc':'fa',D(k*.5))})},
 life:function(){return R(34,14,132,94,'paper',8)+each(4,function(k){return R(44,26+k*20,112,14,'so',4)})+R(44,26,70,14,'fa inx',4)+R(44,46,48,14,'fc inx',4,D(.6))+R(96,66,60,14,'fa inx',4,D(1.2))+P('M140 89c-6-8-16 1 0 11 16-10 6-19 0-11z','fc pop',D(1.8))},
 nudges:function(){return R(60,4,80,112,'ink',14)+R(64,9,72,102,'paper',10)+each(3,function(k){return '<g class="slip" '+D(k*1.1)+'>'+R(70,20+k*27,60,22,'so',6)+C(79,31+k*27,4,k==1?'fc':'fa')+R(87,26+k*27,36,3,'mu',1.5)+R(87,33+k*27,24,3,'mu',1.5)+'</g>'})+P('M152 30q10 10 0 20M48 30q-10 10 0 20','co blink')},
 learns:function(){return each(9,function(k){var h=[30,48,38,66,54,82,70,92,100][k];return R(30+k*16,108-h,10,h,k>6?'fc grow':'fa grow',3,D(k*.18))})+P('M34 76C70 66 90 50 120 40S160 14 172 8','ink-s draw')},
 memory:function(){return each(4,function(k){return '<g class="'+(k==2?'gone':'')+'">'+R(36,14+k*25,128,19,'paper',5)+C(48,23.5+k*25,4,'fa')+R(58,21+k*25,56,5,'mu',2)+P('M132 '+(27+k*25)+'l8-8 3 3-8 8h-3z','ink-s')+P('M150 '+(19+k*25)+'l9 9m0-9-9 9','co')+'</g>'})},
 signin:function(){return R(40,26,120,44,'paper',8)+P('M40 30l60 28 60-28','ink-s')+each(6,function(k){return R(36+k*22,84,18,22,'so',5)+C(45+k*22,95,4,'fa pop',D(k*.35))})},
 lock:function(){return C(100,60,44,'ln')+'<circle cx="100" cy="60" r="44" class="co draw lockring" transform="rotate(-90 100 60)"/>'+P('M87 58v-9a13 13 0 0 1 26 0v9','ink-s shack')+R(80,58,40,30,'fa',7)+C(100,72,4,'whf')},
 noname:function(){return R(30,36,140,48,'paper',12)+C(52,60,11,'fa pulse')+R(72,48,76,6,'ink',3)+R(72,64,54,9,'mu blurbar',4)+P('M132 58l20 20m0-20-20 20','co pop',D(1))},
 record:function(){return R(16,30,62,60,'paper',8)+T(47,64,'Cliniko','ink',12)+R(122,30,62,60,'fa',8)+T(153,64,'PulseX','whf',12)+P('M80 50h40','flow')+P('M120 72H80','flow rev')},
 solo:function(){return C(100,60,15,'fa')+T(100,64,'You','whf',10)+'<g class="spin">'+each(4,function(k){var a=k*Math.PI/2,x=100+Math.cos(a)*44,y=60+Math.sin(a)*44;return C(x,y,9,k%2?'fc':'so')})+'</g>'+C(100,60,44,'ln dash')},
 clinic:function(){return R(72,82,56,26,'paper',6)+T(100,99,'Cliniko','ink',10)+each(3,function(k){var x=50+k*50;return P('M'+x+' 56L100 82','flow',D(k*.4))+C(x,26,11,k==1?'fc bob':'fa bob',D(k*.5))+P('M'+(x-15)+' 55c0-19 30-19 30 0z',k==1?'fc':'fa')})}
};
function tile(vis,k,title,html){var f=make('figure','tl');f.tabIndex=0;f.innerHTML='<div class="vz">'+svg(V[vis]())+'<div class="tx">'+html+'</div></div><figcaption><span>'+k+'</span>'+(title?'<b>'+title+'</b>':'')+'</figcaption>';
  f.onclick=function(e){if(e.target.closest('a'))return;var o=!f.classList.contains('open');qa('.tl.open').forEach(function(n){n.classList.remove('open')});f.classList.toggle('open',o)};
  f.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();f.click()}};return f}
function wallOf(sec,keys,cls){var cs=qa('.card',sec);if(!cs.length)return;var holder=cs[0].parentNode,w=make('div','wall '+cls);
  cs.forEach(function(c,n){var h=q('h3',c),p=q('p',c);w.appendChild(tile(keys[n],q('.k',c).textContent,h?h.textContent:'',p.innerHTML))});
  holder.parentNode.insertBefore(w,holder);holder.remove();return w}
var beyond=q('#beyond');if(beyond)wallOf(beyond,['assistant','letters','followups','voice','smart','visits','where','life','nudges','learns','memory'],'w4');
var priv=q('#private');if(priv)wallOf(priv,['signin','lock','noname','record'],'w4');

/* the four short lines run past as a ribbon */
var all=q('#all');
if(all){var items=qa('.card',all).map(function(c){return '<span><b>'+q('.k',c).textContent+'</b> '+q('p',c).textContent+'</span>'}).join('');
  all.className='ribbon';all.innerHTML='<div class="run">'+items+'<span class="dup" aria-hidden="true" style="display:contents">'+items+'</span></div>'}

/* starting point and why: two pictures side by side */
var start=q('#start'),why=q('#why');
if(start&&why){var duo=make('section','sec');duo.id='duo';var dw=make('div','wrap duo',duo);start.parentNode.insertBefore(duo,start);
  var a1=make('div','',dw),a2=make('div','',dw);
  a1.innerHTML=q('.wrap>div',start).innerHTML;var t1=tile('record','PulseX &#8646; Cliniko','',q('.prose2',start).innerHTML);t1.classList.add('big');a1.appendChild(t1);
  var wh=q('.wrap>div',why);a2.appendChild(q('.eyebrow',wh));a2.appendChild(q('.h2',wh));
  var pile=['The evening notes.','The Sunday diary check.','The drive-time maths.','The letters that sit on the pile.'];
  var f=make('figure','tl big',a2);f.tabIndex=0;f.innerHTML='<div class="vz">'+svg(C(160,60,24,'fa pulse')+T(160,64,'PulseX','whf',10)+pile.map(function(w,n){return '<g class="suck" style="animation-delay:'+n*1.1+'s;--dy:'+(60-(18+n*28))+'px"><text x="6" y="'+(21+n*28)+'" class="ink" font-size="8.5">'+w+'</text></g>'}).join(''))+'<div class="tx">'+q('.prose2',wh).innerHTML+'</div></div>';
  f.onclick=function(){f.classList.toggle('open')};
  wallOf(why,['solo','clinic','visits'],'w3');var w3=q('.wall',why);if(w3)a2.appendChild(w3);
  start.remove();why.remove()}

/* the day: one heartbeat runs through seven moments */
var day=q('#day .day');
if(day){var rows=qa('.dr',day),mon=make('div','mon');day.parentNode.insertBefore(mon,day);day.remove();
  var d='M0 70';rows.forEach(function(r,i){var c=(i+.5)*1000/rows.length;d+=' L'+(c-34)+' 70 L'+(c-22)+' 58 L'+(c-12)+' 70 L'+(c-5)+' 84 L'+c+' 8 L'+(c+7)+' 104 L'+(c+14)+' 70 L'+(c+36)+' 70'});d+=' L1000 70';
  mon.innerHTML='<svg class="mon-s" viewBox="0 0 1000 110" preserveAspectRatio="none" aria-hidden="true"><path class="bg" d="'+d+'"/><path class="fg" pathLength="1" d="'+d+'"/></svg>';
  var bar=make('div','mon-t',mon),pan=make('div','mon-p',mon),fg=q('.fg',mon),i=0,timer=0,mine=false;pan.setAttribute('aria-live','polite');
  var fr=[];setTimeout(function(){var L=fg.getTotalLength();rows.forEach(function(r,k){var c=(k+.5)*1000/rows.length,lo=0,hi=L;for(var n=0;n<30;n++){var m=(lo+hi)/2;if(fg.getPointAtLength(m).x<c)lo=m;else hi=m}fr[k]=lo/L});show(i)},0);
  var bs=rows.map(function(r,k){var b=make('button','',bar);b.type='button';b.textContent=q('time',r).textContent;b.onclick=function(){mine=true;clearInterval(timer);show(k)};return b});
  function show(k){i=k;bs.forEach(function(b,n){b.setAttribute('aria-pressed',n===k)});var body=q('time+div',rows[k]);pan.innerHTML=body.innerHTML;
    fg.style.strokeDashoffset=1-(fr[k]!==undefined?fr[k]:(k+.5)/rows.length)}
  show(0);
  if(!still&&'IntersectionObserver' in window)new IntersectionObserver(function(e){clearInterval(timer);if(e[0].isIntersecting&&!mine)timer=setInterval(function(){show((i+1)%rows.length)},3500)},{threshold:.4}).observe(mon)}

/* setup: a key travels the four steps */
var con=q('#connect');if(con){var ol=q('ol',con);if(ol){var rail=make('div','rail');rail.setAttribute('aria-hidden','true');rail.innerHTML='<i><svg viewBox="0 0 24 24"><circle cx="7" cy="12" r="4.5"/><path d="M11.500 12H22M18 12v5M22 12v4"/></svg></i>';ol.parentNode.insertBefore(rail,ol)}}

/* features first, background after */
var day2=q('#day');if(beyond&&day2){day2.parentNode.insertBefore(beyond,day2);var duo2=q('#duo'),set=q('#connect');set=set&&set.closest('section');if(duo2&&set)set.parentNode.insertBefore(duo2,set)}
/* pictures only move while you can see them */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('paused',!e.isIntersecting);var s=q('svg',e.target);if(s&&s.pauseAnimations){e.isIntersecting&&!still?s.unpauseAnimations():s.pauseAnimations()}})});qa('.tl,.ribbon').forEach(function(n){io.observe(n)})}
})();
