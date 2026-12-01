(function(){
  'use strict';
  const app=document.getElementById('app');
  const catalog=window.SYMBOL_CATALOG,map=window.SYMBOL_MAP;
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let scheduled=false;
  function draw(){
    scheduled=false;
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1],keys=map[id];
    if(!keys||!app.querySelector('#derivation')||app.querySelector('#symbol-guide'))return;
    const lesson=window.ATLAS.lessons.find(l=>l.id===id);
    const panel=document.createElement('section');panel.className='article-section symbol-guide';panel.id='symbol-guide';panel.dataset.symbolFor=id;
    panel.innerHTML='<div class="section-kicker">SYMBOL GUIDE / 符号图解</div><h2>公式中的符号分别指什么</h2><p class="symbol-lead">点击一个符号，查看它的物理含义、单位及对应示意。符号的具体用法以本页推导为准。</p><div class="symbol-layout"><div class="symbol-list">'+keys.filter(k=>catalog[k]).map((k,i)=>{const c=catalog[k];return '<button class="symbol-item'+(i===0?' active':'')+'" type="button" data-symbol-key="'+k+'" aria-pressed="'+(i===0?'true':'false')+'"><strong>'+escape(c[0])+'</strong><span>'+escape(c[1])+'</span><small>'+escape(c[2])+'</small></button>'}).join('')+'</div><div class="symbol-detail" id="symbol-detail" aria-live="polite"></div></div>';
    const diagram=app.querySelector('#diagram');diagram.insertAdjacentElement('afterend',panel);
    const nav=app.querySelector('.reader-actions');if(nav){const link=document.createElement('a');link.href='#symbol-guide';link.textContent='符号图解';link.addEventListener('click',e=>{e.preventDefault();panel.scrollIntoView({behavior:'smooth'})});const anchor=nav.querySelector('a[data-scroll="application"]');nav.insertBefore(link,anchor)}
    select(panel,keys[0]);
    const special=window.ATLAS.specialReferences?.[id];
    if(special){const a=document.createElement('a');a.href=special.url;a.textContent=special.label;a.target='_blank';a.rel='noopener noreferrer';app.querySelector('#sources .references').prepend(a)}
    if(lesson)app.querySelector('#diagram .figure-caption').textContent='先观察图中的方向和边界，再在下方选择符号查看单独解释。示意图不按比例绘制。';
  }
  function select(panel,key){
    const c=catalog[key];if(!c)return;
    panel.querySelectorAll('.symbol-item').forEach(el=>{const active=el.dataset.symbolKey===key;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))});
    panel.querySelector('#symbol-detail').innerHTML=window.symbolVisual(key)+'<div class="symbol-detail-copy"><div class="symbol-glyph">'+escape(c[0])+'</div><div><h3>'+escape(c[1])+'</h3><p>'+escape(c[3])+'</p><span>单位：'+escape(c[2])+'</span></div></div>';
  }
  app.addEventListener('click',e=>{const button=e.target.closest('[data-symbol-key]');if(button)select(app.querySelector('#symbol-guide'),button.dataset.symbolKey)});
  new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(draw)}}).observe(app,{childList:true,subtree:true});
  draw();
})();
