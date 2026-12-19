/* About page: reshapes the existing page at load. Words are unchanged. */
(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
  var main=$('#main'),hero=$('#hero'),ph=$('.ph'),NS='http://www.w3.org/2000/svg';

  /* people (dots) behind the name; lines form near the finger or mouse */
  var cv=el('canvas');cv.id='embers';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
  var cx=cv.getContext('2d'),W,H,P=[],px=-999,py=-999,on=true;
  function size(){var d=Math.min(devicePixelRatio||1,2),r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
    P=[];var n=Math.min(90,W*H/11000);for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,a:(Math.random()-.5)*.25,b:(Math.random()-.5)*.25,r:Math.random()*1.6+.6})}
  function draw(){cx.clearRect(0,0,W,H);
    P.forEach(function(p,i){p.x=(p.x+p.a+W)%W;p.y=(p.y+p.b+H)%H;
      var near=Math.hypot(p.x-px,p.y-py)<170;
      cx.fillStyle=near?'#FFB24A':'rgba(251,241,230,.4)';cx.beginPath();cx.arc(p.x,p.y,near?p.r+1:p.r,0,7);cx.fill();
      if(near){cx.strokeStyle='rgba(255,178,74,.5)';cx.beginPath();cx.moveTo(px,py);cx.lineTo(p.x,p.y);cx.stroke()}
      for(var j=i+1;j<P.length;j++){var q=P[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<90){cx.strokeStyle='rgba(255,178,74,'+(1-dd/90)*.22+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}});
    if(on&&!still)requestAnimationFrame(draw)}
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;
  });
  hero.addEventListener('pointerleave',function(){px=py=-999});
  new IntersectionObserver(function(e){var was=on;on=e[0].isIntersecting;if(on&&!was&&!still)requestAnimationFrame(draw)}).observe(hero);

  /* territory: two circles that meet as you scroll */
  var left=$('#territory .two>div');
  left.insertAdjacentHTML('beforeend','<svg class="venn" viewBox="0 0 320 180" aria-hidden="true"><clipPath id="vc"><circle cx="120" cy="90" r="78" class="a"/></clipPath><g clip-path="url(#vc)"><circle class="lens b" cx="200" cy="90" r="78"/></g><circle class="a" cx="120" cy="90" r="78"/><circle class="b" cx="200" cy="90" r="78"/><circle class="d" cx="160" cy="90" r="5"/></svg>');
  var venn=$('.venn');

  /* the case studies already have their own page and footer link */
  var cases=$('.works .wk[href="../use-cases/"]');if(cases)cases.remove();

  /* a moving picture for each piece of work */
  var G=[
    '<path d="M48 8v18M48 46v18"/><path d="M4 36h88" opacity=".3"/><circle class="fl pass" cx="10" cy="36" r="6"/>',
    '<path d="M2 36h24l6-10 8 20 10-38 10 52 8-24h26" opacity=".2"/><path class="am ecgl" pathLength="1" d="M2 36h24l6-10 8 20 10-38 10 52 8-24h26"/>',
    '<circle class="am brg" cx="48" cy="36" r="34" opacity=".35"/><circle class="am brg" cx="48" cy="36" r="23" opacity=".65"/><circle class="am brg" cx="48" cy="36" r="12"/><circle class="fl" cx="48" cy="36" r="4"/>',
    '<path opacity=".22" d="M14 14h66M14 29h54M14 44h62M14 59h36"/><path class="wl" pathLength="1" d="M14 14h66"/><path class="wl" pathLength="1" d="M14 29h54"/><path class="wl" pathLength="1" d="M14 44h62"/><path class="wl am" pathLength="1" d="M14 59h36"/>',
    '', null,
    '<path class="am lk" d="M16 16L80 20L70 58L22 54zM16 16L70 58M80 20L22 54"/><circle class="fl" cx="16" cy="16" r="6"/><circle class="fl" cx="80" cy="20" r="6"/><circle class="fl" cx="70" cy="58" r="6"/><circle class="fl" cx="22" cy="54" r="6"/>'
  ];
  for(var y=0;y<4;y++)for(var x=0;x<5;x++)G[4]+='<rect class="px" x="'+(14+x*14)+'" y="'+(9+y*14)+'" width="11" height="11" rx="2" style="animation-delay:'+(((x*7+y*3)%11)*.28)+'s"/>';
  $$('.wk').forEach(function(a,i){
    var cover=i===4?'pixelated-souls-cover.jpg':i===5?'the-interrupted-cover.jpg':null,art=cover?el('div','cv2','<img src="../assets/'+cover+'" alt="" loading="lazy">'):null;
    if(!art){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 96 72');s.setAttribute('class','g');s.setAttribute('aria-hidden','true');s.innerHTML=G[i];art=s}
    a.prepend(art);
    a.addEventListener('pointermove',function(e){var r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px')});
  });

  $('.end').insertAdjacentHTML('afterbegin','<div class="rings" aria-hidden="true"><i></i><i></i><i></i></div>');

  /* one thread from the photo to the last button; it draws as you scroll */
  var th=document.createElementNS(NS,'svg');th.id='thread';th.setAttribute('aria-hidden','true');
  th.innerHTML='<path class="bg"/><path class="fg"/><circle class="tip" r="6"/>';main.prepend(th);
  var bg=th.children[0],fg=th.children[1],tip=th.children[2],L=0;
  /* the thread stays in the left margin so it never runs over words */
  function lay(){var w=main.clientWidth,h=main.scrollHeight,y=hero.offsetHeight-40,edge=Math.max(0,(w-1200)/2),
      a=w<700?5:edge+8,b=w<700?14:edge+32,d='M'+a+' '+y,i=0,step=w<700?300:460,x=a;
    while(y<h-140){var ny=Math.min(y+step,h-140),nx=i%2?a:b;d+='C'+x+' '+(y+(ny-y)*.5)+' '+nx+' '+(y+(ny-y)*.5)+' '+nx+' '+ny;x=nx;y=ny;i++}
    bg.setAttribute('d',d);fg.setAttribute('d',d);L=fg.getTotalLength();fg.style.strokeDasharray=L;move()}
  function move(){var r=main.getBoundingClientRect(),y0=hero.offsetHeight-40,target=innerHeight*.7-r.top,end=fg.getPointAtLength(L).y;
    var lo=0,hi=L;for(var k=0;k<18;k++){var m=(lo+hi)/2;if(fg.getPointAtLength(m).y<target)lo=m;else hi=m}
    var at=still||target>=end?L:(target<=y0?0:lo);fg.style.strokeDashoffset=L-at;var p=fg.getPointAtLength(at);tip.setAttribute('cx',p.x);tip.setAttribute('cy',p.y);
    var v=venn.getBoundingClientRect();
    if(still||v.top<innerHeight*.78)venn.classList.add('join');else if(v.top>innerHeight*.98)venn.classList.remove('join')}
  var tick=false;addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;move()})}},{passive:true});
  var lw=innerWidth;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;size();lay()}});
  size();draw();lay();
  if(window.ResizeObserver)new ResizeObserver(function(){lay()}).observe(main);
})();
