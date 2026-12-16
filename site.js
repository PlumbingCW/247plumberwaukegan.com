(function(){
  var d=document, de=d.documentElement;
  var hamb=d.getElementById('hamburger'), drawer=d.getElementById('mobDrawer'), ov=d.getElementById('mobOverlay'), cl=d.getElementById('mobClose');
  function openM(){drawer.classList.add('open');ov.classList.add('open');drawer.setAttribute('aria-hidden','false');hamb.setAttribute('aria-expanded','true');de.style.overflow='hidden';}
  function closeM(){drawer.classList.remove('open');ov.classList.remove('open');drawer.setAttribute('aria-hidden','true');hamb.setAttribute('aria-expanded','false');de.style.overflow='';}
  if(hamb&&drawer){hamb.addEventListener('click',openM);ov.addEventListener('click',closeM);cl.addEventListener('click',closeM);
    drawer.addEventListener('click',function(e){if(e.target.closest('a')){closeM();}});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'){closeM();}});
    window.addEventListener('resize',function(){if(window.innerWidth>768){closeM();}});}
  d.querySelectorAll('.acc-item').forEach(function(it){
    var btn=it.querySelector('.acc-head'), body=it.querySelector('.acc-body');
    if (!btn || !body) return;
    if(it.classList.contains('open')){body.style.maxHeight=body.scrollHeight+'px';}
    btn.addEventListener('click',function(){
      var open=it.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      body.style.maxHeight=open?body.scrollHeight+'px':'0px';
    });
  });
})();
