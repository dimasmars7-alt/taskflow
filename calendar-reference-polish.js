(()=>{
  const sync=()=>{const active=document.getElementById('page-calendar')?.classList.contains('active');document.querySelector('.topbar')?.classList.toggle('calendar-topbar-hidden',!!active)};
  new MutationObserver(sync).observe(document.getElementById('page-calendar')||document.body,{attributes:true,attributeFilter:['class']});
  sync();
})();

