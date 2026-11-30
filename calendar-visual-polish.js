(()=>{
  const K='shtab-v4',read=()=>JSON.parse(localStorage.getItem(K)||'{"tasks":[],"events":[]}');
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cat=x=>x==='health'?'health':x==='personal'?'personal':x==='home'?'home':'work';
  function paint(){const grid=document.getElementById('calendarGrid');if(!grid)return;const s=read(),items=[...(s.events||[]).map((x,i)=>({...x,kind:'event',idx:i})),...(s.tasks||[]).filter(x=>x.date).map((x,i)=>({...x,kind:'task',idx:i,category:x.category||'work'}))];grid.querySelectorAll('[data-calendar-date]').forEach(cell=>{const list=items.filter(x=>x.date===cell.dataset.calendarDate).slice(0,3);let box=cell.querySelector('.cell-events');if(!box){box=document.createElement('span');box.className='cell-events';cell.appendChild(box)}box.innerHTML=list.map(x=>`<i class="cell-event-chip ${cat(x.category)}" title="${esc(x.title||x.text)}">${esc(x.title||x.text)}</i>`).join('')})}
  setInterval(paint,500);paint();
})();

