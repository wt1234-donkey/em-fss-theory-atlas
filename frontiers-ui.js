(function(){
  'use strict';
  const app=document.getElementById('app');
  const diagrams={
    'maxwell-stress':{
      label:'真空包围面上电磁应力的积分给出物体所受的平均力',
      content:'<ellipse cx="315" cy="155" rx="177" ry="105" fill="none" stroke="#8ce9d6" stroke-width="3" stroke-dasharray="8 6"/><rect x="272" y="113" width="86" height="81" rx="7" fill="#c6a17d"/><path d="M38 148 H252 M362 148 H575 M486 85 L536 69" stroke="#a1caf5" stroke-width="4" marker-end="url(#arrow6)"/><text x="36" y="118">入射动量</text><text x="468" y="129">散射</text><text x="254" y="165">罩体</text><text x="123" y="291">闭合真空面 S 上的 T·n 与体内动量变化</text>'},
    'extinction-balance':{
      label:'入射光束的消光被分解为所有方向的散射与材料吸收',
      content:'<path d="M46 158 H251" stroke="#87e5d4" stroke-width="6" marker-end="url(#arrow6)"/><rect x="260" y="111" width="84" height="91" rx="12" fill="#8b6e67"/><path d="M351 148 L502 57 M353 161 L559 160 M352 177 L499 259" stroke="#a8c7ff" stroke-width="4" marker-end="url(#arrow6)"/><text x="43" y="129">入射 I</text><text x="269" y="164">损耗</text><text x="474" y="45">散射</text><text x="407" y="295">前向干涉也重要</text><text x="74" y="280">C_ext = C_abs + C_sca</text>'},
    's-cascade':{
      label:'两层之间的多次反射形成反馈，改变总透射幅相',
      content:'<rect x="166" y="58" width="20" height="218" fill="#d2ab8c"/><rect x="458" y="58" width="20" height="218" fill="#d2ab8c"/><path d="M55 115 H154 M196 116 H447 M445 148 H197 M198 179 H446 M487 115 H579" stroke="#85e5d7" stroke-width="3" marker-end="url(#arrow6)"/><text x="146" y="42">A</text><text x="454" y="42">B</text><text x="295" y="98">p</text><text x="260" y="211">r′A · rB · p²</text><text x="229" y="300">层间反馈累加为 1/(1−r′A rB p²)</text>'},
    'curved-physical-optics':{
      label:'曲面局部法向变化，局部透射场需在整个罩面相干积分',
      content:'<path d="M79 257 Q320 -66 560 257" fill="none" stroke="#73e1d1" stroke-width="18"/><path d="M225 61 L259 129 M349 45 L347 100 M472 67 L429 137" stroke="#afcbff" stroke-width="4" marker-end="url(#arrow6)"/><path d="M246 145 L185 107 M345 115 L345 45 M433 155 L493 105" stroke="#ffbd94" stroke-width="3" marker-end="url(#arrow6)"/><text x="37" y="299">局部 θ(r), φ(r) → S → 等效面源 → 整机远场</text>'}
  };
  const head='<defs><marker id="arrow6" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9" fill="#8ce9d6"/></marker></defs><rect width="640" height="320" fill="#102537"/>';
  function draw(){
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1], d=diagrams[id], box=app.querySelector('#diagram .figure-box');
    if(!d||!box||box.dataset.frontier===id)return;
    box.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="'+d.label+'" xmlns="http://www.w3.org/2000/svg"><g fill="#e1f1ef" font-size="17" font-family="Arial,sans-serif">'+head+d.content+'</g></svg>';
    box.dataset.frontier=id;
    app.querySelector('#diagram .figure-caption').textContent=d.label+'。示意图不按比例绘制。';
  }
  let pending=false;
  new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;draw()})}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));draw();
})();
