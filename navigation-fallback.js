(function(){
  'use strict';
  const root=document.querySelector('main');
  if(!root)return;
  function panel(name,title,body){let el=document.getElementById('section-'+name);if(!el){el=document.createElement('section');el.className='section';el.id='section-'+name;el.innerHTML='<div class="section-head"><div><p class="eyebrow">МОЙ ШТАБ 2.0</p><h2>'+title+'</h2></div></div>'+body;root.appendChild(el)}return el}
  panel('calendar','Календарь','<article class="card"><p class="muted">События и задачи на ближайшие дни собраны в одном месте.</p><div class="category-grid"><div class="card category-card"><h3>Сегодня</h3><p>Проверь задачи на сегодня и добавь важные события.</p><button class="primary-btn" data-section="dashboard" data-scroll="task-card">Открыть задачи</button></div><div class="card category-card"><h3>Новая запись</h3><p>Добавление событий будет доступно из календаря.</p><button class="soft-btn" data-section="dashboard">Вернуться на главную</button></div></div></article>');
  panel('goals','Цели','<article class="card"><p class="muted">Здесь будут направления и измеримые шаги. Пока добавь первую цель через задачи.</p><button class="primary-btn" data-section="dashboard">Открыть главную</button></article>');
  function show(name){document.querySelectorAll('.section').forEach(x=>x.classList.toggle('active',x.id==='section-'+name));document.querySelectorAll('[data-section]').forEach(x=>x.classList.toggle('active',x.dataset.section===name));window.scrollTo(0,0)}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-section]');if(!b)return;const name=b.dataset.section;if(name==='calendar'||name==='goals'){e.preventDefault();e.stopImmediatePropagation();show(name)}else if(name==='dashboard'&&b.dataset.scroll){e.preventDefault();e.stopImmediatePropagation();show('dashboard');document.getElementById(b.dataset.scroll)?.scrollIntoView({behavior:'smooth',block:'center'})}},true);
})();

