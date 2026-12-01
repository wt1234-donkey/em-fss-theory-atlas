(function(){
  'use strict';
  const app=document.getElementById('app');
  const diagrams={
    'cold-plasma':{label:'冷等离子体介电实部在理想截止频率附近跨越零',
      shape:'<path d="M58 260 H591 M76 47 V260" stroke="#87a6b7" stroke-width="3"/><path d="M115 254 Q198 248 257 228 Q305 211 321 207 Q374 166 421 134 Q489 111 555 104" stroke="#7eead5" stroke-width="4" fill="none"/><path d="M77 207 H576 M323 42 V260" stroke="#677f94" stroke-dasharray="7 6" stroke-width="2"/><text x="88" y="195">εr&lt;0</text><text x="420" y="176">εr&gt;0</text><text x="304" y="290">ωp</text><text x="524" y="290">ω</text>'},
    'photonic-bands':{label:'Bloch 波矢扫描时，相邻能带之间可能出现禁带',
      shape:'<path d="M69 250 H571 M69 250 V54" stroke="#8fa8b8" stroke-width="3"/><path d="M89 208 Q214 205 315 138 Q401 191 548 206 M89 90 Q214 93 315 104 Q421 63 548 77" stroke="#8ce9d6" stroke-width="4" fill="none"/><rect x="90" y="115" width="456" height="17" fill="#d8a489" opacity=".6"/><text x="82" y="37">ω</text><text x="473" y="285">Bloch k</text><text x="337" y="127">禁带候选</text>'},
    'mie-sphere':{label:'平面波照射单颗粒，电型与磁型偏波向多个角度散射',
      shape:'<path d="M38 114 H263 M38 151 H263 M38 188 H263" stroke="#8ce9d6" stroke-width="3" marker-end="url(#harr)"/><circle cx="328" cy="153" r="64" fill="#3a5968" stroke="#d4b49b" stroke-width="3"/><path d="M393 140 L541 74 M393 157 H560 M382 193 L535 252" stroke="#a9bcff" stroke-width="3" marker-end="url(#harr)"/><text x="288" y="162">半径 a</text><text x="442" y="52">aₗ, bₗ</text><text x="63" y="281">尺寸参量 x = ka；多阶偏波随尺寸开启</text>'},
    'quantized-mode':{label:'单个电磁本征模式在量子化后具有离散的能量台阶',
      shape:'<path d="M106 258 H551 M142 249 V46" stroke="#91acb7" stroke-width="3"/><path d="M164 241 H524 M164 187 H524 M164 133 H524 M164 79 H524" stroke="#84e7d7" stroke-width="3"/><text x="188" y="232">n=0，½ℏω</text><text x="188" y="179">n=1，3/2ℏω</text><text x="188" y="125">n=2，5/2ℏω</text><text x="42" y="43">能量</text><text x="360" y="292">单一模式的光子数</text>'},
    'born-inversion':{label:'多角度复场测量约束介电对比的反演，有限采样可能非唯一',
      shape:'<path d="M55 77 L232 148 M55 235 L232 160 M568 77 L397 144 M568 235 L397 169" stroke="#86e9d5" stroke-width="3" marker-end="url(#harr)"/><rect x="233" y="95" width="166" height="125" rx="13" fill="#345468"/><text x="259" y="151">Δε_r(r)</text><text x="259" y="180">未知结构</text><text x="51" y="53">多角度激励</text><text x="456" y="53">复幅相数据</text><text x="71" y="288">弱散射线性化后反演；再用完整全波正演验证</text>'}
  };
  const prefix='<defs><marker id="harr" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9" fill="#8ce9d6"/></marker></defs><rect width="640" height="320" fill="#102537"/>';
  function draw(){
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1],d=diagrams[id],box=app.querySelector('#diagram .figure-box');
    if(!d||!box||box.dataset.horizon===id)return;
    box.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="'+d.label+'" xmlns="http://www.w3.org/2000/svg"><g fill="#e1f1ef" font-size="17" font-family="Arial,sans-serif">'+prefix+d.shape+'</g></svg>';
    box.dataset.horizon=id;
    app.querySelector('#diagram .figure-caption').textContent=d.label+'。示意图用于对照推导，不按比例绘制。';
  }
  let pending=false;
  new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;draw()})}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));draw();
})();
