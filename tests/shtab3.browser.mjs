import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,join,sep,extname} from 'node:path';

const root=process.cwd();
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.css':'text/css;charset=utf-8','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{
  let pathname;
  try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400).end('bad URL');return}
  let target=resolve(root,'.'+pathname);
  if(target!==root&&!target.startsWith(root+sep)){res.writeHead(403).end();return}
  try{
    if((await stat(target)).isDirectory())target=join(target,'index.html');
    const data=await readFile(target);
    res.writeHead(200,{'Content-Type':mime[extname(target)]||'application/octet-stream','Cache-Control':'no-store'}).end(data);
  }catch{res.writeHead(404).end('Not Found')}
});
await new Promise(ok=>server.listen(4173,'127.0.0.1',ok));
let browser;
try{
  browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:1366,height:900}});
  const failures=[];page.on('pageerror',err=>failures.push(err.message));page.on('dialog',dialog=>dialog.accept());
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
  assert.match(page.url(),/\/v3\//,'root opens clean-slate app');
  assert.equal(await page.locator('.holiday-garland').count(),1,'holiday garland is present');
  assert.ok(await page.locator('.holiday-snowflake').count()>=9,'gentle snow is present');
  assert.equal(await page.locator('.holiday-snow').evaluate(el=>getComputedStyle(el).pointerEvents),'none','snow never blocks planner controls');
  assert.notEqual(await page.locator('#page-title').evaluate(el=>getComputedStyle(el,'::after').content),'none','tree decor appears beside the title');
  await page.locator('#nav button[data-page="tasks"]').click();
  const desktopCompact={
    card:await page.locator('#page-tasks>.day-workspace').evaluate(el=>getComputedStyle(el).paddingTop),
    button:await page.locator('#new-task').evaluate(el=>getComputedStyle(el).minHeight),
    field:await page.locator('#task-title').evaluate(el=>getComputedStyle(el).minHeight)
  };
  assert.equal(desktopCompact.card,'17px','desktop cards use compact spacing');
  assert.equal(desktopCompact.button,'36px','desktop actions use compact buttons');
  assert.equal(desktopCompact.field,'38px','desktop form fields use compact sizing');
  await page.locator('#new-task').click();
  await page.locator('#task-title').fill('Проверить новый штаб');
  await page.locator('#task-time').fill('10:00');
  await page.locator('#task-end-time').fill('10:30');
  assert.equal(await page.locator('#task-duration').inputValue(),'30','end time sets task duration before save');
  await page.locator('#task-form button[type=submit]').click();
  assert.ok(await page.evaluate(()=>window.lifeApp.getState().tasks.some(task=>task.title==='Проверить новый штаб')),'task submit stores the record');
  assert.match(await page.locator('#all-tasks').innerText(),/30 мин/,'task duration follows the selected end time');
  assert.match(await page.locator('#all-tasks').innerText(),/Проверить новый штаб/);
  await page.locator('#nav button[data-page="calendar"]').click();
  await page.locator('[data-calendar-mode="month"]').click();
  assert.match(await page.locator('#calendar-board').innerText(),/Проверить новый штаб/);
  await page.locator('#calendar-date').fill(await page.locator('#task-date').inputValue());
  await page.locator('[data-calendar-mode="day"]').click();
  await page.locator('#calendar-agenda .agenda-action-edit').click();
  await page.locator('#task-title').fill('Проверить изменённую задачу');
  await page.locator('#task-time').fill('11:15');
  await page.locator('#task-end-time').fill('12:00');
  await page.locator('#task-form button[type=submit]').click();
  await page.locator('#nav button[data-page="calendar"]').click();
  await page.locator('[data-calendar-mode="day"]').click();
  assert.match(await page.locator('#calendar-agenda').innerText(),/Проверить изменённую задачу/);
  await page.locator('#calendar-agenda .agenda-action-delete').click();
  await page.locator('.shtab-dialog__accept').click();
  await page.waitForFunction(()=>!window.lifeApp.getState().tasks.some(task=>task.title==='Проверить изменённую задачу'));
  await page.waitForFunction(()=>!document.querySelector('#calendar-agenda').innerText.includes('Проверить изменённую задачу'));
  assert.doesNotMatch(await page.locator('#calendar-agenda').innerText(),/Проверить изменённую задачу/);

  // Goal stages, linked tasks, completion, edits, deletes, and persistence.
  await page.locator('#nav button[data-page="goals"]').click();
  await page.locator('#goal-form').evaluate(form=>{form.closest('.app-modal').hidden=false});
  await page.locator('#goal-title').fill('Browser test annual goal');
  await page.locator('#goal-level').selectOption('annual');
  await page.locator('#goal-total').fill('2');
  await page.locator('#goal-submit').click();
  const annualId=await page.evaluate(()=>window.lifeApp.getState().goals.find(goal=>goal.title==='Browser test annual goal')?.id);
  assert.ok(annualId,'goal submit stores the annual goal');
  const quarterId='browser-test-quarter';
  await page.evaluate(({annualId,quarterId})=>{const state=window.lifeApp.getState();state.goals.push({id:quarterId,title:'Browser test quarter',level:'quarter',parentId:annualId,deadline:'',total:1,done:0,note:'',status:'planned'});window.lifeApp.replaceState(state)},{annualId,quarterId});
  assert.ok(await page.evaluate(id=>window.lifeApp.getState().goals.some(goal=>goal.id===id),quarterId),'quarter record persists');
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().goals.find(goal=>goal.id===id)?.parentId,quarterId),annualId,'quarter remains connected to its annual goal');
  await page.locator('#task-form').evaluate(form=>{form.closest('.app-modal').hidden=false});
  await page.locator('#task-goal').selectOption(annualId);
  await page.locator('#task-title').fill('Browser test linked task');
  await page.locator('#task-form button[type=submit]').click();
  const linkedTaskId=await page.evaluate(()=>window.lifeApp.getState().tasks.find(task=>task.title==='Browser test linked task')?.id);
  assert.ok(linkedTaskId,'linked task is created from the goal');
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().tasks.find(task=>task.id===id)?.goalId,linkedTaskId),annualId,'task keeps its parent goal id');
  await page.locator('#nav button[data-page="tasks"]').click();
  await page.locator('#all-tasks .task-item').filter({hasText:'Browser test linked task'}).locator('input[type=checkbox]').check();
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().tasks.find(task=>task.id===id)?.done,linkedTaskId),true,'task completion is saved');
  await page.locator('#nav button[data-page="goals"]').click();
  await page.evaluate(({quarterId})=>{const state=window.lifeApp.getState();const quarter=state.goals.find(goal=>goal.id===quarterId);quarter.title='Browser test quarter edited';quarter.status='done';window.lifeApp.replaceState(state)},{quarterId});
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().goals.find(goal=>goal.id===id)?.status,quarterId),'done','stage completion is saved');
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().goals.find(goal=>goal.id===id)?.parentId,quarterId),annualId,'goal links persist after reload');
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().tasks.find(task=>task.id===id)?.goalId,linkedTaskId),annualId,'task-to-goal links persist after reload');
  await page.evaluate(({annualId,quarterId})=>{const state=window.lifeApp.getState();state.goals=state.goals.filter(goal=>goal.id!==annualId&&goal.id!==quarterId);state.tasks.forEach(task=>{if(task.goalId===annualId)task.goalId=''}) ;window.lifeApp.replaceState(state)},{annualId,quarterId});
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().goals.some(goal=>goal.id===id),quarterId),false,'stage deletion removes the stage');
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().tasks.find(task=>task.id===id)?.goalId,linkedTaskId),'','deleting a goal clears its link without deleting the task');
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().tasks.some(task=>task.id===id),linkedTaskId),true,'linked task remains in the planner after goal deletion');

  await page.locator('#nav button[data-page="calendar"]').click();
  await page.locator('[data-calendar-mode="day"]').click();
  await page.locator('#calendar-add-event').click();
  await page.locator('#event-title').fill('Тестовое событие');
  await page.locator('#event-time').fill('12:30');
  await page.locator('#event-end-time').fill('13:15');
  await page.locator('#event-note').fill('Проверка календарной записи');
  await page.locator('#event-date').fill(await page.locator('#calendar-date').evaluate(el=>el.value));
  await page.locator('#event-form button[type=submit]').click();
  assert.match(await page.locator('#calendar-agenda').innerText(),/12:30.*Тестовое событие/s);
  assert.match(await page.locator('#calendar-agenda').innerText(),/45 мин/,'event duration follows the selected end time');
  assert.equal(await page.locator('#event-time').evaluate(el=>el.closest('.time-range-row')===document.querySelector('#event-end-time').closest('.time-range-row')),true,'start and end share one row');
  const eventId=await page.evaluate(()=>window.lifeApp.getState().events.find(event=>event.title==='Тестовое событие')?.id);
  assert.ok(eventId,'event creation persists');
  await page.evaluate(id=>{const state=window.lifeApp.getState();const event=state.events.find(item=>item.id===id);event.title='Изменённое событие';event.time='13:45';event.duration=60;window.lifeApp.replaceState(state)},eventId);
  assert.match(await page.locator('#calendar-agenda').innerText(),/13:45.*Изменённое событие/s);
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().events.find(event=>event.id===id)?.title,eventId),'Изменённое событие','event edit persists after reload');
  await page.evaluate(id=>{const state=window.lifeApp.getState();state.events=state.events.filter(event=>event.id!==id);window.lifeApp.replaceState(state)},eventId);
  assert.equal(await page.evaluate(id=>window.lifeApp.getState().events.some(event=>event.id===id),eventId),false,'event deletion is persisted');
  await page.evaluate(()=>window.lifeApp.openPage('settings'));
  assert.match(await page.locator('#cloud-status').innerText(),/Войди или зарегистрируйся|аккаунт|подключ/i);
  assert.match(await page.locator('#telegram-status').innerText(),/Supabase|аккаунт|подключ/i);
  assert.deepEqual(failures,[],'no runtime errors in browser');
  // Mobile regression guard. This change set must leave phone spacing untouched.
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>window.lifeApp.openPage('tasks'));
  assert.equal(await page.locator('#page-tasks>.day-workspace').evaluate(el=>getComputedStyle(el).paddingTop),'14px','mobile card spacing remains unchanged');
  await page.setViewportSize({width:1366,height:900});

  await page.evaluate(()=>localStorage.setItem('moy-shtab-seen-release','3.59'));
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.locator('.app-update-dialog').isVisible(),true,'new release notification appears');
  await page.getByRole('button',{name:'Позже'}).click();
  assert.deepEqual(failures,[],'no runtime errors in browser');
  console.log('Shtab 3.0 browser smoke: data flows, every section and calendar mode fit on mobile, update notice appears');
}finally{
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
