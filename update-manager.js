(function(){
  const VERSION='1.0.10';
  const MANIFEST_KEY='shtab-update-manifest-url';
  const getUrl=()=>localStorage.getItem(MANIFEST_KEY)||`${localStorage.getItem('shtab-api-base')||''}/update-manifest.json`;
  const toast=(message)=>{const el=document.querySelector('#toast');if(!el)return;el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3500)};
  function addButton(host){
    if(!host||host.querySelector('[data-check-update]'))return;
    const button=document.createElement('button');
    button.className='soft-btn update-button';
    button.dataset.checkUpdate='true';
    button.textContent='Проверить обновление';
    button.onclick=check;
    host.appendChild(button);
  }
  async function check(){
    const url=getUrl();
    if(!url){toast('Канал обновлений ещё не подключён');return}
    try{
      toast('Проверяю обновления…');
      const response=await fetch(url,{cache:'no-store'});
      if(!response.ok)throw new Error('manifest');
      const info=await response.json();
      if(!info.version||info.version===VERSION||!info.apkUrl){toast('Установлена последняя версия');return}
      const ok=confirm(`Доступна версия ${info.version}. Открыть загрузку обновления?`);
      if(ok){
        const downloadUrl=new URL(info.apkUrl,url).href;
        const updater=window.Capacitor?.Plugins?.AppUpdater;
        if(updater?.downloadAndInstall){toast('Скачиваю обновление…');await updater.downloadAndInstall({url:downloadUrl});toast('Обновление скачано. Подтверди установку Android.');}
        else window.open(downloadUrl,'_blank','noopener');
      }
    }catch{toast('Не удалось проверить обновления. Проверь интернет или адрес канала.')}
  }
  function mount(){
    addButton(document.querySelector('#section-profile .profile-card'));
    addButton(document.querySelector('#section-access .access-actions'));
  }
  mount();
  new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});
  window.MY_SHTAB_UPDATE={version:VERSION,check};
})();

