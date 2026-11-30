(function(){
  const titles={dashboard:'Добрый день, Дмитрий',week:'Недельный ритм',money:'Финансы',food:'Питание',home:'Дом и быт',health:'Здоровье',people:'Знакомства',calendar:'Календарь',goals:'Цели',access:'Доступ помощника',profile:'Личный кабинет Дмитрия'};
  function openSection(id,scroll){
    document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active',s.id===`section-${id}`));
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.section===id&&!b.dataset.scroll));
    const title=document.querySelector('#pageTitle');if(title)title.textContent=titles[id]||'МОЙ ШТАБ 2.0';
    document.querySelector('.sidebar')?.classList.remove('open');
    if(scroll)setTimeout(()=>document.querySelector(`.${scroll}`)?.scrollIntoView({behavior:'smooth',block:'start'}),30);
  }
  function bind(){
    document.addEventListener('click',e=>{
      const nav=e.target.closest?.('.nav-item');
      if(nav){e.preventDefault();e.stopPropagation();openSection(nav.dataset.section,nav.dataset.scroll);return;}
      if(e.target.closest?.('#menuToggle')){e.preventDefault();document.querySelector('.sidebar')?.classList.toggle('open');return;}
      if(e.target.closest?.('.avatar')){e.preventDefault();openSection('profile');return;}
    },true);
    document.querySelectorAll('.bottom-nav .nav-item').forEach(b=>b.setAttribute('type','button'));
    window.__shtabReady=true;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
})();

