(function(){
  'use strict';
  const app=document.getElementById('app');
  const paths=window.ATLAS.derivationPaths;
  const lessons=window.ATLAS.lessons;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const byId=id=>lessons.find(l=>l.id===id);
  const newIds=new Set(['electrostatic-gap','magnetostatic-path','radome-phase-beam','radome-group-delay','passive-absorption-bound']);
  function link(id){const l=byId(id);return '<a href="#/lesson/'+encodeURIComponent(id)+'" class="path-node" data-open-lesson="'+esc(id)+'">'+esc(l?.title||id)+'</a>'}
  function svg(id){
    const shell=(content,label)=>'<svg viewBox="0 0 640 320" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg"><defs><marker id="darr" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9" fill="#8cf0dc"/></marker></defs><rect x="0" y="0" width="640" height="320" fill="#102537"/>'+content+'</svg>';
    const t=(x,y,v)=>'<text x="'+x+'" y="'+y+'" fill="#d6e8e9" font-size="16" font-family="Arial,sans-serif">'+v+'</text>';
    if(id==='electrostatic-gap')return shell('<rect x="122" y="68" width="150" height="185" rx="4" fill="#b69b76"/><rect x="367" y="68" width="150" height="185" rx="4" fill="#b69b76"/><path d="M272 88 C315 72 326 72 367 88 M272 117 C315 108 326 108 367 117 M272 148 H367 M272 180 C315 190 326 190 367 180 M272 214 C315 236 326 236 367 214" fill="none" stroke="#75e1d2" stroke-width="3" marker-end="url(#darr)"/>'+t(170,48,'+Q, V')+t(414,48,'−Q, 0')+t(301,273,'g')+t(294,144,'E')+t(23,296,'E 集中在缝隙；边缘场使实际 C 偏离平行板近似'),'缝隙两侧金属带相反电荷，电场横跨缝隙并在边缘弯曲');
    if(id==='magnetostatic-path')return shell('<path d="M104 253 V83 H235 V193 H397 V83 H527 V253" fill="none" stroke="#dcb583" stroke-width="24" stroke-linejoin="round"/><path d="M105 225 V109 H218 V206 H416 V110 H526 V224" fill="none" stroke="#78ebd9" stroke-width="3" marker-end="url(#darr)"/><path d="M177 53 C115 100 110 161 157 205 M318 151 C291 122 266 123 247 149 M470 53 C536 97 543 152 492 204" fill="none" stroke="#a7a1f8" stroke-width="2" stroke-dasharray="7 5"/>'+t(28,286,'回流 / 端口 I')+t(274,248,'路径增长与邻元互感')+t(314,111,'B'),'曲折的金属电流路径及其周围的磁场和回流端口');
    if(id==='radome-phase-beam')return shell('<path d="M60 251 H566 M92 233 V250 M157 207 V250 M222 183 V250 M287 159 V250 M352 136 V250 M417 113 V250 M482 89 V250" stroke="#8bcdcf" stroke-width="3"/><path d="M92 218 L482 73" stroke="#ffbf90" stroke-width="4"/><path d="M323 172 L470 32" stroke="#7de9d4" stroke-width="4" marker-end="url(#darr)"/>'+t(58,286,'孔径坐标 x')+t(97,75,'线性透射相位 φ(x)=φ₀+gx')+t(472,37,'主瓣 θ')+t(277,306,'罩面相位斜率对应波束偏转'),'孔径相位沿横向线性变化，使波束转向');
    if(id==='radome-group-delay')return shell('<path d="M77 249 H566 M77 249 V48" stroke="#87a9b5" stroke-width="3"/><path d="M105 80 C205 104 294 141 519 221" fill="none" stroke="#79ebd7" stroke-width="4"/><path d="M105 119 C235 155 352 164 519 191" fill="none" stroke="#eeb891" stroke-width="4"/>'+t(87,48,'展开后的 φ(ω)')+t(491,278,'ω')+t(342,91,'−斜率 = τ_g')+t(45,300,'两位置的相位斜率不同 → 包络到达时间不同'),'两个罩面位置的相位频率曲线斜率不同，群延迟不同');
    return shell('<rect x="102" y="76" width="14" height="165" fill="#e3b08a"/><rect x="376" y="76" width="15" height="165" fill="#efc98c"/><path d="M118 155 H373" stroke="#89baba" stroke-width="3" stroke-dasharray="7 6"/><path d="M42 120 H90" stroke="#79e8d2" stroke-width="4" marker-end="url(#darr)"/><path d="M274 104 V204 M269 109 C236 103 237 205 274 200" stroke="#8fd7d0" fill="none" stroke-width="3"/>'+t(53,69,'入射')+t(80,261,'电阻片 Rₛ')+t(184,144,'间隔层 d≈λ₀/4')+t(406,156,'PEC 背板')+t(36,301,'背板消除透射；中心频率阻抗匹配降低反射'),'Salisbury 屏的电阻片、四分之一波长间隔层与金属背板');
  }
  function draw(){
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1];
    if(id&&newIds.has(id)){
      const derivation=app.querySelector('#derivation');
      if(!derivation||derivation.querySelector('.derivation-crosslinks'))return;
      const path=paths.find(p=>p.ids.includes(id));
      derivation.insertAdjacentHTML('beforeend','<div class="derivation-crosslinks"><strong>这条推导在图谱中的位置</strong><p>'+esc(path.summary)+'</p><div class="derivation-links">'+path.ids.map(link).join('')+'</div></div>');
      const figure=app.querySelector('#diagram .figure-box');
      if(figure){figure.innerHTML=svg(id);app.querySelector('#diagram .figure-caption').textContent='图中标出本专题的几何、场量或相位关系；按公式推导逐项对照。示意不按比例绘制。'}
    }
    if(!id){
      const topics=app.querySelector('#topics');
      if(!topics||app.querySelector('#derivation-paths'))return;
      topics.insertAdjacentHTML('beforebegin','<section class="pathways" id="derivation-paths"><div class="section-head"><div><div class="eyebrow">DERIVATION PATHS</div><h2>从场方程走到研究指标</h2></div><p>沿 '+paths.length+' 条路径依次阅读，查看每一步的来源、公式和适用范围</p></div><div class="pathways-grid">'+paths.map((p,i)=>'<div class="pathway"><small>推导主线 '+String(i+1).padStart(2,'0')+'</small><h3>'+esc(p.name)+'</h3><p>'+esc(p.summary)+'</p><div class="derivation-links">'+p.ids.map(link).join('')+'</div></div>').join('')+'</div></section>');
    }
  }
  app.addEventListener('click',e=>{const a=e.target.closest('a[data-open-lesson]');if(a){e.preventDefault();location.hash='#/lesson/'+a.dataset.openLesson;window.scrollTo(0,0);}});
  let scheduled=false;
  new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;draw()})}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));
  draw();
})();
