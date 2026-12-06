(function(){
  var lb=document.getElementById('lb'),li=lb.querySelector('img');
  document.querySelectorAll('.gallery img').forEach(function(im){im.addEventListener('click',function(){li.src=im.src.split('=h640').join('=h1400');li.alt=im.alt;li.className=im.closest('.phone')?'cropped':'';lb.classList.add('open')})});
  lb.addEventListener('click',function(){lb.classList.remove('open')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')});

  var nav=document.getElementById('nav');
  function onScroll(){nav.classList.toggle('scrolled',window.scrollY>12)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var burger=document.getElementById('burger'),mobile=document.getElementById('mobile');
  burger.addEventListener('click',function(){var o=mobile.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  mobile.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mobile.classList.remove('open');burger.setAttribute('aria-expanded','false')})});

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el)});
  } else { els.forEach(function(el){el.classList.add('in')}); }

  document.getElementById('yr').textContent=new Date().getFullYear();

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobileQ=window.matchMedia('(max-width: 760px)');
  var root=document.documentElement;

  /* Mouse → CSS vars (3D tilt, parallax chips, Bit's eyes) */
  if(!reduce){
    var raf=0,mx=0,my=0;
    window.addEventListener('mousemove',function(e){
      mx=e.clientX/window.innerWidth*2-1;my=e.clientY/window.innerHeight*2-1;
      if(!raf)raf=requestAnimationFrame(function(){root.style.setProperty('--mx',mx.toFixed(3));root.style.setProperty('--my',my.toFixed(3));raf=0});
    },{passive:true});
  }

  /* Featured architecture: request travels through the layers */
  var layers=document.querySelectorAll('.arch .layer'),li2=1;
  if(layers.length&&!reduce){setInterval(function(){layers.forEach(function(l,i){l.classList.toggle('hl',i===li2)});li2=(li2+1)%layers.length},1600)}

})();
