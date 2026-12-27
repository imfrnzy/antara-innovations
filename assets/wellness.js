/* Wellness page: reshapes the existing page at load. Words are unchanged. */
(function(){
  var $=function(s){return document.querySelector(s)};
  var IMG=window.ANTARA_IMG||'https://www.antara.icu/assets/img/';
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};

  /* night sky */
  var cv=el('canvas');cv.id='sky';cv.setAttribute('aria-hidden','true');
  var au=el('div','aur');document.body.prepend(cv,au);
  var cx=cv.getContext('2d'),W,H,S=[],mx=0,my=0,d=Math.min(devicePixelRatio||1,2);
  function size(){W=cv.width=innerWidth*d;H=cv.height=innerHeight*d;S=[];var n=Math.min(200,innerWidth*innerHeight/8000);
    for(var i=0;i<n;i++)S.push({x:Math.random()*W,y:Math.random()*H,z:Math.random()*.9+.1,r:(Math.random()*1.3+.3)*d,p:Math.random()*6.3,g:Math.random()<.13})}
  function draw(t){cx.clearRect(0,0,W,H);
    S.forEach(function(s){var a=.3+.7*Math.abs(Math.sin(s.p+t*.0006)),x=s.x+mx*s.z*26*d,y=((s.y-scrollY*s.z*.25*d+my*s.z*18*d)%H+H)%H;
      cx.fillStyle=s.g?'rgba(242,200,121,'+a+')':'rgba(220,214,255,'+a*s.z+')';cx.beginPath();cx.arc(x,y,s.r,0,6.3);cx.fill();
      if(s.g){cx.fillStyle='rgba(242,200,121,'+a*.12+')';cx.beginPath();cx.arc(x,y,s.r*5,0,6.3);cx.fill()}});
    if(!still)requestAnimationFrame(draw)}
  size();addEventListener('resize',function(){size();if(still)draw(0)});requestAnimationFrame(draw);

  /* hero: store buttons at the top, the app inside the breathing rings */
  var hero=$('#hero'),stores=$('#get .stores'),cta=hero.querySelector('.cta');
  if(stores&&cta){var web=stores.querySelector('a.btn');var top=el('div','stores rv');top.style.setProperty('--d','520ms');
    stores.querySelectorAll('a:not(.btn)').forEach(function(a){top.appendChild(a)});cta.replaceWith(top);if(web)stores.className='stores rv';
    var qr=$('#get .qr');if(qr){qr.style.setProperty('--d','600ms');top.after(qr)}}
  var br=hero.querySelector('.br');
  br.removeAttribute('aria-hidden');
  br.querySelector('svg').insertAdjacentHTML('afterbegin','<defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2C879"/><stop offset="1" stop-color="#8D78FF"/></linearGradient></defs>');
  var dev=el('div','dev','<div class="scr"><img src="'+IMG+'home.webp" width="563" height="1155" alt="The Antara home screen"></div>');br.appendChild(dev);
  addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;
    if(!still){dev.style.setProperty('--ry',(mx*16)+'deg');dev.style.setProperty('--rx',(-my*10)+'deg')}},{passive:true});

  /* the idea: real screens instead of the drawn phone */
  var idea=$('#idea .two'),old=idea.querySelector('.phone');if(old)old.parentNode.remove();
  var fan=el('div','fan rv'),names=[['talk','Talk'],['reflect','Reflect'],['body','Heal body map'],['elevate','Elevate plan']];
  names.forEach(function(n,i){var b=el('button','', '<div class="scr"><img src="'+IMG+n[0]+'.webp" alt="'+n[1]+' screen" loading="lazy"></div>');b.type='button';b.style.zIndex=i===1?3:'';
    var k=i-1.5;b.style.setProperty('--x',(k*Math.min(innerWidth*.19,190))+'px');b.style.setProperty('--r',(k*6)+'deg');
    if(i===1)b.className='top';
    var pick=function(){fan.querySelectorAll('button').forEach(function(o){o.classList.remove('top');o.style.zIndex=''});b.classList.add('top')};
    b.addEventListener('click',pick);b.addEventListener('pointerenter',pick);fan.appendChild(b)});
  idea.appendChild(fan);

  /* product: a constellation that draws itself */
  var p=[[40,120],[140,55],[235,95],[330,30],[420,105],[515,60],[610,125],[720,50]];
  var c='<svg class="cons" viewBox="0 0 760 170" aria-hidden="true"><path pathLength="1" d="M'+p.map(String).join(' L')+'"/>';
  p.forEach(function(q,i){c+='<circle class="h" cx="'+q[0]+'" cy="'+q[1]+'" r="'+(i%3?11:18)+'"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(i%3?2.6:4)+'" style="animation-delay:'+i*.5+'s"/>'});
  $('#get .wrap').insertAdjacentHTML('afterbegin',c+'</svg>');
  $('.end .wrap').insertAdjacentHTML('afterbegin','<img class="lamp rv" src="'+(window.ANTARA_ICON||'https://www.antara.icu/assets/antra-icon-512.png')+'" alt="">');

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add(e.target.classList.contains('fan')?'open':'go');io.unobserve(e.target)}})},{threshold:.35});
  io.observe(fan);io.observe($('.cons'));
})();
