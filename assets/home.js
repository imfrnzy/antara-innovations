/* Home movement: circles of dots turning round one person. Far dots are machine colour, near dots warm up. */
(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function orbit(sec,cv,place){
  var x=cv.getContext('2d'),W=0,H=0,R=[],tx=0,ty=0,last=-1e9,on=false,raf=0,gap=50;
  function size(){var d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
    var p=place(W,H);tx=p.x;ty=p.y;gap=p.gap;R=[];var max=Math.hypot(W,H)*.7;
    for(var i=1;i*gap<max;i++){var r=i*gap,n=Math.round(4+i*3.2),a=[];for(var j=0;j<n;j++)a.push({a:j/n*6.2832+Math.random()*.35,s:1+Math.random()*1.8});
      R.push({r:r,d:a,v:(i%2?1:-1)*(.16/Math.sqrt(i)),x:p.x,y:p.y,ease:Math.max(.015,.09-i*.008)})}}
  function at(e){var b=cv.getBoundingClientRect();tx=e.clientX-b.left;ty=e.clientY-b.top;last=performance.now()}
  sec.addEventListener('pointermove',at);sec.addEventListener('pointerdown',at);
  function frame(ms){
    var t=ms/1000,p=place(W,H),cs=getComputedStyle(sec),far=cs.getPropertyValue('--far'),near=cs.getPropertyValue('--near'),glow=cs.getPropertyValue('--glow');
    if(ms-last>2500){tx=p.x+Math.cos(t*.35)*p.wx;ty=p.y+Math.sin(t*.5)*p.wy}
    x.clearRect(0,0,W,H);
    var c=R[0];if(!c)return;
    var g=x.createRadialGradient(c.x,c.y,0,c.x,c.y,gap*6);if(glow.trim()){g.addColorStop(0,'rgba('+glow+',.30)');g.addColorStop(1,'rgba('+glow+',0)');}x.fillStyle=g;x.fillRect(0,0,W,H);
    var wave=((t%3.4)/3.4)*gap*11,breath=1+Math.sin(t*.8)*.035;
    R.forEach(function(ring,i){
      ring.x+=(tx-ring.x)*ring.ease;ring.y+=(ty-ring.y)*ring.ease;
      var r=ring.r*breath,hit=Math.max(0,1-Math.abs(wave-r)/(gap*.9)),col=i<3?near:far;
      var fade=function(px,py){return p.fade?p.fade(px,py,W,H):1};
      x.strokeStyle='rgba('+col+','+(.07+hit*.14).toFixed(3)+')';x.lineWidth=1;
      if(fade(ring.x,ring.y)>.6){x.beginPath();x.arc(ring.x,ring.y,r,0,6.2832);x.stroke()}
      ring.d.forEach(function(d){var a=d.a+(still?0:t*ring.v),px=ring.x+Math.cos(a)*r,py=ring.y+Math.sin(a)*r;if(px<-6||py<-6||px>W+6||py>H+6)return;
        var f=fade(px,py),o=(Math.max(.22,.75-i*.05)+hit*.45)*f;
        x.fillStyle='rgba('+col+','+Math.min(1,o).toFixed(3)+')';x.beginPath();x.arc(px,py,d.s+hit*2.4,0,6.2832);x.fill()})});
    x.shadowColor='rgba('+glow+',1)';x.shadowBlur=30;x.fillStyle='rgb('+near+')';x.beginPath();x.arc(c.x,c.y,13+Math.sin(t*1.6)*2,0,6.2832);x.fill();x.shadowBlur=0;
    if(on&&!still)raf=requestAnimationFrame(frame)}
  size();var w=W,h=H;addEventListener('resize',function(){if(cv.clientWidth!==w||Math.abs(cv.clientHeight-h)>80){size();w=W;h=H;if(still)frame(0)}});
  new MutationObserver(function(){if(still)frame(0)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  function go(v){cancelAnimationFrame(raf);on=v;if(v)raf=requestAnimationFrame(frame)}
  var vis=true,cov=false;function upd(){var want=vis&&!cov;if(want!==on)go(want)}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;upd()}).observe(sec);else go(true);
  addEventListener('scroll',function(){var c=scrollY>sec.offsetHeight+80;if(c!==cov){cov=c;upd()}},{passive:true});
}
function canvas(sec,id){var c=document.createElement('canvas');if(id)c.id=id;else c.className='ring-cv';c.setAttribute('aria-hidden','true');sec.insertBefore(c,sec.firstChild);return c}

var hero=document.getElementById('hero'),old=document.getElementById('rails');
if(hero&&old){old.parentNode.removeChild(old);
  orbit(hero,canvas(hero,'orbit'),function(W,H){var ph=W<821;
    return ph?{x:W*.5,y:H-125,wx:W*.1,wy:14,gap:30,fade:function(px,py,W,H){return Math.max(.08,Math.min(1,(py-H*.62)/(H*.14)))}}
      :{x:W*.76,y:H*.5,wx:W*.04,wy:H*.07,gap:Math.max(40,H/15),fade:function(px,py,W){return Math.max(.07,Math.min(1,(px-W*.44)/(W*.16)))}}})}

var end=document.querySelector('#main .end');
if(end)orbit(end,canvas(end),function(W,H){return{x:W*.5,y:H*1.02,wx:W*.12,wy:10,gap:44,fade:function(px,py,W,H){return Math.max(.12,Math.min(1,Math.abs(px-W*.5)/(W*.36)))}}});
})();
