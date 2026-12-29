
(function(){
  var t,box,skok=0,otw=null;
  if(parent!==window){var st=document.createElement('style');st.textContent='html{scrollbar-width:none}.reveal-up,.reveal-left,.reveal-right,.fade-in,.advantages-image-container,.advantages-content{opacity:1!important;transform:none!important}';document.head.appendChild(st)}

  if(document.body.classList.contains('pg-jest'))document.querySelectorAll('.swiper').forEach(function(s){var w=s.querySelector('.swiper-wrapper');if(!w)return;
    w.querySelectorAll('.swiper-slide-duplicate').forEach(function(x){x.remove()});w.style.transform='none';w.style.transition='none';w.style.width='max-content';s.style.overflowX='auto';s.style.scrollbarWidth='none';
    s.parentElement.querySelectorAll('.elementor-swiper-button,.swiper-button-next,.swiper-button-prev').forEach(function(b){b.style.cursor='pointer';b.addEventListener('click',function(e){e.preventDefault();s.scrollBy({left:(/prev/.test(b.className)?-1:1)*s.clientWidth,behavior:'smooth'})})})});

  var cb=document.querySelector('.pg-jest .av-callbar');if(cb){var kb=document.getElementById('biuro'),pasek=function(){var x=scrollY>innerHeight*.9&&(!kb||kb.getBoundingClientRect().top>innerHeight);cb.hidden=!x;cb.classList.toggle('is-visible',x)};addEventListener('scroll',pasek,{passive:true});pasek()}
  function info(m){if(!box){box=document.createElement('div');box.className='pg-info';box.setAttribute('role','status');document.body.appendChild(box)}
    box.textContent=m;box.classList.add('on');clearTimeout(t);t=setTimeout(function(){box.classList.remove('on')},2600)}
  document.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();info('To podgląd. Formularz niczego nie wysyła.')},true);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('[data-demo]');if(!a)return;e.preventDefault();e.stopPropagation();
    info(a.dataset.demo==='tel'?'To podgląd. Na prawdziwej stronie zaczyna się rozmowa.':a.dataset.demo==='film'?'Tu będzie film. Trzeba go jeszcze nagrać.':a.dataset.demo==='mail'?'To podgląd. Na prawdziwej stronie otwiera się e-mail.':'To podgląd. Ten link działa na prawdziwej stronie.')
  },true);

  if(parent!==window)addEventListener('keydown',function(e){if(e.ctrlKey||e.altKey||e.metaKey||!/^(ArrowLeft|ArrowRight|Escape)$/.test(e.key))return;
    if(e.target.closest&&e.target.closest('input,textarea,select,.po-rzad,[role=slider],[data-slider]'))return;parent.postMessage({typ:'klawisz',k:e.key},'*')});
  addEventListener('message',function(e){
    var d=e.data;if(!d||d.typ!=='idz')return;var el=d.cel==='gora'?document.body:document.querySelector(d.cel);if(!el)return;

    var dt=el.closest&&el.closest('details');if(otw&&otw!==dt)otw.open=false;if(otw!==dt)otw=null;
    if(dt){if(!dt.open){dt.open=true;otw=dt}el=dt}

    var nr=++skok,ile=0;['wheel','touchstart','pointerdown','keydown'].forEach(function(z){addEventListener(z,function(){if(nr===skok)skok++},{once:true,passive:true})});
    (function ustaw(){if(nr!==skok)return;var y=d.cel==='gora'?0:Math.max(0,el.getBoundingClientRect().top+scrollY-(d.odstep||64));
      if(Math.abs(y-scrollY)>3)scrollTo({top:y,behavior:'instant'});if(++ile<16)setTimeout(ustaw,ile<6?120:250)})()
  });
})();
