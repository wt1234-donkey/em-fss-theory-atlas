(function(){
  'use strict';
  const app=document.getElementById('app');
  const audit=window.ATLAS.coverageAudit;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function draw(){
    if(location.hash.match(/^#\/lesson\//))return;
    const marker=app.querySelector('#derivation-paths')||app.querySelector('#topics');
    if(!marker||app.querySelector('#coverage-audit'))return;
    marker.insertAdjacentHTML('beforebegin','<section id="coverage-audit" class="coverage-audit"><div class="section-head"><div><div class="eyebrow">COVERAGE AUDIT / 2026</div><h2>已覆盖什么，仍缺什么</h2></div><p>按电磁研究链条核对专题，而非以专题数量代替完整性</p></div><p class="coverage-note">本图谱聚焦微波、电磁结构、FSS/FSR 和雷达罩。电磁理论持续扩展，以下“已有主干”与“本版补强”表示可沿网站学习的专题，并非声称整个电磁学已经完整覆盖。</p><div class="coverage-grid">'+audit.map(row=>'<article class="coverage-item"><span class="coverage-status">'+esc(row.status)+'</span><h3>'+esc(row.title)+'</h3><p>'+esc(row.details)+'</p>'+(row.ids.length?'<div class="derivation-links">'+row.ids.map(id=>{const l=window.ATLAS.lessons.find(x=>x.id===id);return l?'<a class="path-node" href="#/lesson/'+esc(id)+'" data-coverage-lesson="'+esc(id)+'">'+esc(l.title)+'</a>':''}).join('')+'</div>':'')+'</article>').join('')+'</div></section>');
  }
  app.addEventListener('click',e=>{const a=e.target.closest('a[data-coverage-lesson]');if(a){e.preventDefault();location.hash='#/lesson/'+a.dataset.coverageLesson;window.scrollTo(0,0)}});
  let pending=false;
  new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;draw()})}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));
  draw();
})();
