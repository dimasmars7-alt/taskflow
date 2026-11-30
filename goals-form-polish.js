(()=>{
  const K='shtab-v4';
  const state=()=>JSON.parse(localStorage.getItem(K)||'{"goals":[]}');
  const save=x=>localStorage.setItem(K,JSON.stringify(x));
  function addFields(){
    const form=document.querySelector('#goalFormCard .goal-form');
    if(!form||form.dataset.polished)return;
    form.dataset.polished='1';
    const title=document.getElementById('goalTitleInput');
    const desc=document.getElementById('goalDescriptionInput');
    title.outerHTML='<label class="goal-wide-label">Название цели'+title.outerHTML+'</label>';
    desc.outerHTML='<label class="goal-wide-label">Зачем это важно'+desc.outerHTML+'</label>';
    const art=document.createElement('div');
    art.className='goal-wide-label goal-art-field';
    art.innerHTML='<span>Обложка цели</span><div class="goal-art-picker"><button type="button" class="goal-art-choice goal-art-choice-0" data-goal-art="0" aria-label="Финансы"></button><button type="button" class="goal-art-choice goal-art-choice-1" data-goal-art="1" aria-label="Дом"></button><button type="button" class="goal-art-choice goal-art-choice-2" data-goal-art="2" aria-label="Здоровье"></button><button type="button" class="goal-art-choice goal-art-choice-3" data-goal-art="3" aria-label="Отдых"></button></div>';
    form.insertBefore(art,document.getElementById('goalDueInput').closest('label'));
    const status=document.getElementById('goalStatusInput').closest('label');
    status.insertAdjacentHTML('afterend','<label class="goal-wide-label">Следующий шаг<input id="goalNextInput" placeholder="Например: выбрать первый вариант"></label>');
    const progress=document.getElementById('goalProgressInput');
    progress.closest('label').classList.add('goal-wide-label','goal-progress-field');
    progress.insertAdjacentHTML('beforebegin','<input id="goalProgressRange" type="range" min="0" max="100" value="0">');
    progress.closest('label').insertAdjacentHTML('afterbegin','<output id="goalProgressOutput">0%</output>');
    const range=document.getElementById('goalProgressRange'),out=document.getElementById('goalProgressOutput');
    const sync=v=>{v=Math.max(0,Math.min(100,Number(v)||0));range.value=v;progress.value=v;out.value=v+'%'};
    range.addEventListener('input',()=>sync(range.value));progress.addEventListener('input',()=>sync(progress.value));
    form.addEventListener('click',e=>{const b=e.target.closest('[data-goal-art]');if(!b)return;form.querySelectorAll('[data-goal-art]').forEach(x=>x.classList.toggle('selected',x===b));});
  }
  function fill(){
    const f=document.getElementById('goalFormCard');if(!f||f.hidden)return;
    addFields();const s=state(),i=f.dataset.editIndex,g=i===''||i==null?null:s.goals?.[Number(i)],p=Number(g?.progress)||0;
    document.getElementById('goalNextInput').value=g?.next||'';document.getElementById('goalProgressRange').value=p;document.getElementById('goalProgressInput').value=p;document.getElementById('goalProgressOutput').value=p+'%';
    f.querySelectorAll('[data-goal-art]').forEach(x=>x.classList.toggle('selected',Number(x.dataset.goalArt)===Number(g?.art??(Number(i)||0)%4)));
  }
  document.addEventListener('click',e=>{if(e.target.closest('#addGoal,[data-goal-open]'))setTimeout(fill,30);if(e.target.closest('#saveGoalForm'))setTimeout(()=>{const f=document.getElementById('goalFormCard'),s=state(),i=f.dataset.editIndex,g=i===''||i==null?s.goals.length-1:Number(i),x=s.goals?.[g];if(!x)return;x.next=document.getElementById('goalNextInput')?.value.trim()||'';x.art=Number(f.querySelector('[data-goal-art].selected')?.dataset.goalArt??x.art??0);x.progress=Math.max(0,Math.min(100,Number(document.getElementById('goalProgressInput')?.value)||0));save(s)},40)},true);
  setInterval(()=>{if(document.getElementById('goalFormCard')&&!document.getElementById('goalFormCard').hidden)addFields()},300);
})();

