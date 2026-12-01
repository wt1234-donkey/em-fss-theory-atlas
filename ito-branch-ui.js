(function(){
  'use strict';
  const app=document.getElementById('app');
  const figures={
    'uniform-sheet-transmission':{label:'独立均匀电阻片将入射波分为反射、透射和片内耗散',
      shape:'<path d="M305 39 V283" stroke="#f4bfa4" stroke-width="7"/><path d="M63 118 H279 M278 177 H93 M330 119 H559" stroke="#85ecd8" stroke-width="4" marker-end="url(#arrow8)"/><text x="79" y="95">入射 1</text><text x="98" y="208">反射 r</text><text x="435" y="96">透射 t</text><text x="266" y="315">Yₛ</text><text x="346" y="259">A = 1 − R − T</text>'},
    'sheet-angle-pol':{label:'斜入射 TE 与 TM 的切向波导纳不同',
      shape:'<path d="M42 213 H593" stroke="#bdcbd5" stroke-width="3"/><path d="M320 211 V50 M116 54 L309 198" stroke="#7fe8d5" stroke-width="4" marker-end="url(#arrow8)"/><path d="M328 211 L510 55" stroke="#9facff" stroke-width="4" marker-end="url(#arrow8)"/><text x="77" y="54">θ</text><text x="365" y="265">Y_TE = cosθ/η</text><text x="365" y="292">Y_TM = 1/(ηcosθ)</text><text x="83" y="257">ITO 薄片</text>'},
    'pet-slab-transfer':{label:'ITO 薄片和 PET 的两次界面反射及层内传播形成整体透射',
      shape:'<path d="M155 51 V274" stroke="#f1b994" stroke-width="6"/><rect x="158" y="52" width="310" height="220" fill="#4b6880" opacity=".72"/><path d="M468 50 V274" stroke="#d3e4ef" stroke-width="3"/><path d="M35 126 H145 M168 126 H451 M465 126 H590" stroke="#83ebd5" stroke-width="4" marker-end="url(#arrow8)"/><path d="M436 173 H190 M204 198 H426" stroke="#9fabff" stroke-width="3" marker-end="url(#arrow8)"/><text x="52" y="91">空气</text><text x="244" y="91">PET · h, εᵣ</text><text x="493" y="91">空气</text><text x="100" y="309">ITO: Yₛ</text><text x="282" y="309">δ = βh</text>'},
    'ito-pattern-resonance':{label:'ITO 图案的电流路径与缝隙储能共同产生频率选择',
      shape:'<rect x="155" y="63" width="325" height="204" rx="17" fill="none" stroke="#81ecd7" stroke-width="25"/><path d="M311 53 V110 M329 53 V110" stroke="#182d42" stroke-width="8"/><path d="M177 155 Q194 89 277 89" stroke="#dfb694" stroke-width="4" marker-end="url(#arrow8)"/><text x="44" y="45">电流路径 → L 与 R</text><text x="347" y="52">缝隙 → C</text><text x="196" y="307">f₀ ≈ 1/(2π√LC)</text>'},
    'ito-loss-balance':{label:'各传播端口与 ITO、PET 的局域损耗积分共同闭合功率',
      shape:'<rect x="252" y="91" width="161" height="124" rx="14" fill="#45677b"/><path d="M45 152 H236 M430 152 H590 M274 224 L183 284 M392 224 L479 284 M252 98 L171 51" stroke="#80e8d5" stroke-width="4" marker-end="url(#arrow8)"/><text x="47" y="125">P 入射</text><text x="470" y="125">T 多模</text><text x="106" y="46">R 多模</text><text x="65" y="306">P_ITO</text><text x="475" y="306">P_PET</text><text x="291" y="161">结构</text>'},
    'sheet-parameter-retrieval':{label:'空夹具、PET 和 ITO/PET 的复透射对照用于片导纳去嵌',
      shape:'<rect x="38" y="65" width="135" height="182" rx="12" fill="#25475b"/><rect x="250" y="65" width="135" height="182" rx="12" fill="#355a70"/><rect x="461" y="65" width="135" height="182" rx="12" fill="#4a6b7a"/><path d="M181 155 H244 M392 155 H453" stroke="#8cebd4" stroke-width="4" marker-end="url(#arrow8)"/><text x="62" y="153">空夹具</text><text x="281" y="153">PET</text><text x="475" y="153">ITO/PET</text><text x="112" y="288">复 S₁₁、S₂₁ + 材料厚度 + 参考面</text>'}
  };
  const base='<defs><marker id="arrow8" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9" fill="#85ecd8"/></marker></defs><rect width="640" height="320" fill="#102537"/>';
  function draw(){
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1],d=figures[id],box=app.querySelector('#diagram .figure-box');
    if(!d||!box||box.dataset.ito8===id)return;
    box.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="'+d.label+'" xmlns="http://www.w3.org/2000/svg"><g fill="#e1f1ef" font-size="17" font-family="Arial,sans-serif">'+base+d.shape+'</g></svg>';
    box.dataset.ito8=id;
    app.querySelector('#diagram .figure-caption').textContent=d.label+'。示意图用于对照推导，不按比例绘制。';
  }
  let pending=false;
  new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;draw()})}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));draw();
})();
