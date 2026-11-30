(function(){
  const titles={dashboard:'Добрый день, Дмитрий',calendar:'Календарь',goals:'Цели',money:'Финансы',food:'Питание',home:'Дом и быт',health:'Здоровье',people:'Знакомства',access:'Настройки'};
  function go(id,scroll,source){
    document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active',s.id===`section-${id}`));
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b===source || (id==='dashboard'&&!scroll&&b.dataset.section==='dashboard'&&!b.dataset.scroll)));
    const title=document.querySelector('#pageTitle');if(title)title.textContent=titles[id]||'МОЙ ШТАБ 2.0';
    document.querySelector('.sidebar')?.classList.remove('open');
    if(scroll)setTimeout(()=>document.querySelector(`.${scroll}`)?.scrollIntoView({behavior:'smooth',block:'start'}),50);
  }
  function bind(){
    document.querySelectorAll('.sidebar .nav-item,.bottom-nav .nav-item').forEach(btn=>{btn.type='button';btn.onclick=e=>{e.preventDefault();e.stopPropagation();const id=btn.dataset.section;go(id,btn.dataset.scroll,btn)}});
  }
  bind();new MutationObserver(bind).observe(document.body,{childList:true,subtree:true});
})();

