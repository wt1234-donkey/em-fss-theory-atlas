(function(){
  'use strict';
  const app=document.getElementById('app'),atlas=window.ATLAS;
  const details=atlas.deepDerivations||{},lessons=atlas.lessons||[];
  const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const lesson=id=>lessons.find(item=>item.id===id);
  function draw(){
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1];
    if(id){
      const data=details[id],section=app.querySelector('#derivation'),list=section?.querySelector('ol.derivation');
      if(!section||!list||section.dataset.deepDetail===id)return;
      if(!data){section.querySelector('h2').insertAdjacentHTML('afterend','<p class="deep-status">本专题目前提供推导概要；逐式推导已在其他专题中展开，可从总览页的“逐式推导专题”进入。</p>');section.dataset.deepDetail=id;return}
      section.querySelector('h2').insertAdjacentHTML('afterend','<div class="deep-assumptions"><strong>推导前提与约定</strong><p>'+esc(data.assumptions)+'</p></div>');
      list.classList.add('deep-derivation');
      list.innerHTML=data.chain.map((step,i)=>'<li><div class="deep-step"><h3>'+esc(step.title)+'</h3><div class="deep-equations" aria-label="第 '+(i+1)+' 步公式">'+step.equations.map((eq,j)=>'<div class="deep-equation"><span class="deep-eq-no">'+(i+1)+'.'+(j+1)+'</span><span class="deep-eq-text">'+esc(eq)+'</span></div>').join('')+'</div><p class="deep-note">'+esc(step.note)+'</p></div></li>').join('');
      section.querySelector('.equation')?.remove();
      const count=app.querySelector('.lesson-meta .pill:nth-child(3)');if(count)count.textContent=data.chain.length+' 组逐式推导 · '+data.chain.reduce((n,s)=>n+s.equations.length,0)+' 式';
      section.dataset.deepDetail=id;
      return;
    }
    const hero=app.querySelector('.hero');if(!hero||app.querySelector('#deep-derivation-index'))return;
    const ids=Object.keys(details).filter(key=>lesson(key));
    const groups=atlas.chapters.map(ch=>({chapter:ch,items:ids.map(lesson).filter(item=>item.chapter===ch.id)})).filter(g=>g.items.length);
    hero.insertAdjacentHTML('afterend','<section class="deep-index" id="deep-derivation-index"><div class="section-head"><div><div class="eyebrow">STEP-BY-STEP / V14</div><h2>逐式推导专题</h2></div><p>已展开 '+ids.length+' / '+lessons.length+' 个专题；选择一条主线深入</p></div><p class="deep-index-intro">每一题注明假设、边界和相量约定，把起始方程、代入、消元、结果与极限检查分开呈现。</p><div class="deep-index-grid">'+groups.map(group=>'<div class="deep-index-group"><h3>'+esc(group.chapter.name)+'</h3><div>'+group.items.map(item=>'<a href="#/lesson/'+encodeURIComponent(item.id)+'">'+esc(item.title)+' <span>↗</span></a>').join('')+'</div></div>').join('')+'</div></section>');
  }
  let pending=false;
  new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;draw()})}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));
  draw();
})();
