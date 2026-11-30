(function(){
  const KEY='shtab-profile';
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
  const save=(data)=>localStorage.setItem(KEY,JSON.stringify(data));
  const profile=read();
  function apply(){
    const name=profile.name||'Дмитрий',about=profile.about||'Управление задачами, целями и жизнью в одном месте';
    document.querySelectorAll('.avatar').forEach(el=>{el.textContent=profile.avatar?'':name.charAt(0);el.style.backgroundImage=profile.avatar?`url(${profile.avatar})`:'';el.style.backgroundSize='cover';el.style.backgroundPosition='center'});
    const card=document.querySelector('#section-profile .profile-card');
    if(card){const n=card.querySelector('.profile-head h2'),a=card.querySelector('.profile-head p');if(n)n.textContent=name;if(a)a.textContent=about;const av=card.querySelector('.profile-avatar');if(av){av.textContent=profile.avatar?'':name.charAt(0);av.style.backgroundImage=profile.avatar?`url(${profile.avatar})`:'';av.style.backgroundSize='cover';av.style.backgroundPosition='center'}}
  }
  function mount(){
    const card=document.querySelector('#section-profile .profile-card');if(!card||document.querySelector('.profile-editor'))return;
    card.insertAdjacentHTML('afterend','<article class="card profile-editor" hidden><p class="eyebrow">Настройки профиля</p><h2>Личная информация</h2><label>Имя<input id="profileNameInput" type="text" maxlength="60" /></label><label>О себе<textarea id="profileAboutInput" maxlength="180" rows="3" placeholder="Например: личная система опоры и управления делами"></textarea></label><label class="profile-photo-label">Фотография профиля<input id="profilePhotoInput" type="file" accept="image/*" /></label><div class="profile-editor-actions"><button class="primary-btn" id="saveProfileSettings">Сохранить</button><button class="soft-btn" id="cancelProfileSettings">Отмена</button></div></article>');
    document.querySelector('#profileNameInput').value=profile.name||'Дмитрий';document.querySelector('#profileAboutInput').value=profile.about||'';
    document.querySelector('#profilePhotoInput').onchange=e=>{const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{profile.avatar=reader.result;apply()};reader.readAsDataURL(file)};
    document.querySelector('#saveProfileSettings').onclick=()=>{profile.name=document.querySelector('#profileNameInput').value.trim()||'Дмитрий';profile.about=document.querySelector('#profileAboutInput').value.trim();save(profile);apply();document.querySelector('.profile-editor').hidden=true;toast('Профиль сохранён')};
    document.querySelector('#cancelProfileSettings').onclick=()=>document.querySelector('.profile-editor').hidden=true;
    document.querySelector('.profile-edit')?.addEventListener('click',()=>{const editor=document.querySelector('.profile-editor');editor.hidden=false;editor.scrollIntoView({behavior:'smooth',block:'start'})});
  }
  function toast(message){const el=document.querySelector('#toast');if(!el)return;el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3000)}
  function addLandscape(){const card=document.querySelector('#section-dashboard .focus-card');if(!card||card.querySelector('.focus-landscape'))return;card.insertAdjacentHTML('beforeend','<div class="focus-landscape" aria-hidden="true"><svg viewBox="0 0 240 150" preserveAspectRatio="none"><path class="mountain-back" d="M0 142 67 71l32 34 27-43 76 80Z"/><path class="mountain-front" d="M0 150 82 91l31 26 22-21 105 54Z"/><path class="flag-pole" d="M176 35v92"/><path class="flag" d="M176 37c17-10 30 7 47-2v28c-17 9-30-8-47 2Z"/></svg></div>')}
  apply();mount();addLandscape();new MutationObserver(()=>{apply();mount();addLandscape()}).observe(document.body,{childList:true,subtree:true});
})();

