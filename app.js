(()=>{const s=document.createElement('script');s.src='./app-core.js?v=8';s.onload=()=>{const key='shtab-v4',defaults=[{title:'Финансовая стабильность',progress:0},{title:'Обустройство спальни',progress:0},{title:'Здоровье и привычки',progress:0},{title:'Отдых и PS4',progress:0}],saved=JSON.parse(localStorage.getItem(key)||'{}');if(!Array.isArray(saved.goals)||!saved.goals.length){saved.goals=defaults;localStorage.setItem(key,JSON.stringify(saved));location.reload();return}const q=document.querySelector('#quickAdd'),m=document.querySelector('#taskFormCard');if(q&&m)q.onclick=()=>{m.hidden=false;document.querySelector('#newTaskText')?.focus()};const old=document.querySelector('#focusInput');if(old&&old.tagName==='INPUT'){const t=document.createElement('textarea');t.id='focusInput';t.className=old.className;t.placeholder=old.placeholder;t.value=old.value;t.rows=2;t.style.whiteSpace='normal';t.style.resize='none';t.style.lineHeight='1.25';old.replaceWith(t)}};document.head.appendChild(s)})();
(()=>{const t=document.createElement('script');t.src='./tasks-enhanced.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./tasks-guard.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./calendar-enhanced.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./calendar-visual-polish.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./calendar-reference-polish.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./production-finance.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./calendar-modal-polish.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./goals-enhanced.js?v=1';document.head.appendChild(t)})();
(()=>{const t=document.createElement('script');t.src='./goals-form-polish.js?v=1';document.head.appendChild(t)})();

