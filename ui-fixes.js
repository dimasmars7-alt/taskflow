(function(){
  function fixName(){const el=document.querySelector('#pageTitle');if(el&&el.textContent.includes('Даша'))el.textContent='Добрый день, Дмитрий'}
  fixName();
  new MutationObserver(fixName).observe(document.body,{subtree:true,childList:true,characterData:true});
  setInterval(fixName,250);
})();

