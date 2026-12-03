(function(){
  var links=[].slice.call(document.querySelectorAll('nav.cats a')),
      secs=[].slice.call(document.querySelectorAll('main section')),t=0,cur=null;
  if(!links.length)return;
  function update(){
    t=0;var y=80,id=secs[0].id;
    secs.forEach(function(s){if(s.getBoundingClientRect().top<=y)id=s.id});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id=secs[secs.length-1].id;
    if(id===cur)return;cur=id;
    links.forEach(function(a){var on=a.getAttribute('href')==='#'+id;a.classList.toggle('active',on);
      if(on){a.setAttribute('aria-current','true');var u=a.parentNode.parentNode;u.scrollTo({left:u.scrollLeft+a.getBoundingClientRect().left-u.getBoundingClientRect().left-(u.clientWidth-a.offsetWidth)/2,behavior:'smooth'})}else a.removeAttribute('aria-current')});
  }
  addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(update)},{passive:true});
  update();
})();

(function(){var b=document.getElementById('theme');if(!b)return;b.addEventListener('click',function(){var d=document.documentElement,n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}})})();
(function(){var b=document.getElementById('lang');if(!b)return;b.addEventListener('click',function(){var d=document.documentElement,n=d.dataset.l==='ar'?'en':'ar';d.dataset.l=n;d.lang=n;d.dir=n==='ar'?'rtl':'ltr';try{localStorage.setItem('lang',n)}catch(e){}})})();
