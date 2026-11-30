(function(){
  const icon=(name)=>{const p={home:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',tasks:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m7 12 3 3 7-7"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',goal:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="m15 9 4-4M16 5h3v3"/>',money:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',food:'<path d="M6 3v8M3 3v5a3 3 0 0 0 6 0V3M6 11v10M16 3v18M16 3c3 2 3 6 0 8"/>',home2:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-6h6v6"/>',health:'<path d="M20.8 8.7c0 5.6-8.8 10.3-8.8 10.3S3.2 14.3 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"/><path d="M9 11h6M12 8v6"/>',people:'<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.7-7 10-7 10Z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.6-1H6v-2.6h.4A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2H15V5a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V14H21a1.7 1.7 0 0 0-1.6 1Z"/>',flag:'<path d="M5 21V4M5 5c5-4 9 4 14 0v9c-5 4-9-4-14 0"/>'};return `<svg class="ref-icon" viewBox="0 0 24 24" aria-hidden="true">${p[name]||p.home}</svg>`};
  const nav=document.querySelector('.sidebar .nav-list');
  if(!nav)return;
  const items=[
    ['dashboard','home','Главная'],['dashboard','tasks','Задачи','task-card'],['calendar','calendar','Календарь'],['goals','goal','Цели'],
    ['divider'],['money','money','Финансы'],['food','food','Питание'],['home','home2','Дом и быт'],['health','health','Здоровье'],['people','people','Знакомства'],
    ['divider'],['access','settings','Настройки']
  ];
  nav.innerHTML=items.map(x=>x[0]==='divider'?'<span class="nav-divider" aria-hidden="true"></span>':`<button class="nav-item" data-section="${x[0]}" ${x[3]?`data-scroll="${x[3]}"`:''}>${icon(x[1])}<span>${x[2]}</span></button>`).join('');
  document.querySelectorAll('.bottom-nav .nav-item').forEach(btn=>{const key=btn.dataset.section==='dashboard'?(btn.dataset.scroll?'tasks':'home'):btn.dataset.section;btn.innerHTML=icon(key==='tasks'?'tasks':key==='calendar'?'calendar':key==='goals'?'goal':'home')+`<span>${btn.querySelector('span')?.textContent||''}</span>`});
  const titles={dashboard:'Добрый день, Дмитрий',calendar:'Календарь',goals:'Цели',money:'Финансы',food:'Питание',home:'Дом и быт',health:'Здоровье',people:'Знакомства',access:'Настройки'};
  nav.querySelector('[data-section="dashboard"]').classList.add('active');
  nav.querySelectorAll('.nav-item').forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.section;
    nav.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x===btn));
    document.querySelectorAll('.section').forEach(x=>x.classList.toggle('active',x.id===`section-${id}`));
    const title=document.querySelector('#pageTitle');if(title)title.textContent=titles[id]||'МОЙ ШТАБ 2.0';
    document.querySelector('.sidebar')?.classList.remove('open');
    if(btn.dataset.scroll)setTimeout(()=>document.querySelector(`.${btn.dataset.scroll}`)?.scrollIntoView({behavior:'smooth',block:'start'}),0);
  });
  const date=document.querySelector('#dateLabel');
  if(date&&!date.textContent)date.textContent=new Date().toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long'});
  const profile=document.querySelector('#section-profile .profile-card');
  if(profile&&!profile.querySelector('.profile-activity')){
    profile.querySelector('.profile-head')?.insertAdjacentHTML('beforeend','<button class="profile-edit" type="button" aria-label="Редактировать профиль">✎</button>');
    profile.insertAdjacentHTML('beforeend','<div class="profile-activity"><div class="profile-activity-head"><div><p class="eyebrow">Активность</p><h3>Ритм по дням недели</h3></div></div><div class="profile-bars"><i style="height:42%"></i><i style="height:60%"></i><i style="height:50%"></i><i style="height:76%"></i><i style="height:54%"></i><i style="height:35%"></i><i style="height:44%"></i></div><div class="profile-week"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div></div>');
  }
  const brand=document.querySelector('.brand-mark');if(brand)brand.innerHTML=icon('flag');
  const focusIcon=document.querySelector('.focus-icon');if(focusIcon)focusIcon.outerHTML=icon('goal');
  const taskHeading=document.querySelector('#section-dashboard .task-card .card-heading');if(taskHeading&&!taskHeading.querySelector('.section-icon'))taskHeading.querySelector('div')?.insertAdjacentHTML('afterbegin',`<span class="section-icon">${icon('tasks')}</span>`);
  document.querySelectorAll('.dashboard-event .card-heading,.dashboard-goals .card-heading').forEach((h,i)=>{if(!h.querySelector('.section-icon'))h.querySelector('div')?.insertAdjacentHTML('afterbegin',`<span class="section-icon">${icon(i?'goal':'calendar')}</span>`)});
  const taskCard=document.querySelector('#section-dashboard .task-card');
  if(taskCard&&!taskCard.querySelector('.task-fab')){const fab=document.createElement('button');fab.className='task-fab';fab.type='button';fab.setAttribute('aria-label','Добавить задачу');fab.textContent='+';fab.onclick=()=>{const input=taskCard.querySelector('#taskInput');if(input){input.focus();input.scrollIntoView({behavior:'smooth',block:'center'})}};taskCard.appendChild(fab)}
})();

