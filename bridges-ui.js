(function(){
  'use strict';
  const app=document.getElementById('app');
  const diagrams={
    'equivalence-huygens':{
      label:'闭合等效面上的电流和磁流重建外部辐射场',
      shapes:'<ellipse cx="275" cy="160" rx="118" ry="103" fill="#123746" stroke="#7ee9d8" stroke-width="3" stroke-dasharray="7 5"/><rect x="237" y="125" width="76" height="71" rx="9" fill="#a67e64"/><path d="M277 113 V62 M384 160 H518 M166 158 H83" stroke="#87e7d8" stroke-width="3" marker-end="url(#a)"/><text x="221" y="169">真实源</text><text x="250" y="44">n</text><text x="365" y="145">Jₛ, Mₛ</text><text x="459" y="190">外场</text><text x="118" y="293">将闭合面内部场置零，保留同一外部场</text>'},
    'fresnel-fraunhofer':{
      label:'传播距离增加时，二次相位由 Fresnel 近区走向 Fraunhofer 远区',
      shapes:'<path d="M95 58 V257" stroke="#ffd0a4" stroke-width="10"/><path d="M90 70 Q315 154 495 80 M90 244 Q315 154 495 225" stroke="#77e4d2" stroke-width="3" fill="none"/><path d="M270 39 V269 M493 39 V269" stroke="#537986" stroke-dasharray="6 6" stroke-width="2"/><text x="68" y="286">孔径 D</text><text x="220" y="290">二次相位重要</text><text x="440" y="290">角谱远场</text><text x="235" y="65">Fresnel</text><text x="440" y="65">Fraunhofer</text>'},
    'em-thermal':{
      label:'电磁功率损耗成为热源，温度反过来改变片阻和介电参数',
      shapes:'<rect x="50" y="110" width="143" height="82" rx="12" fill="#214d5d"/><rect x="249" y="110" width="143" height="82" rx="12" fill="#4b3d4d"/><rect x="449" y="110" width="143" height="82" rx="12" fill="#214d5d"/><path d="M194 150 H245 M393 150 H444 M520 207 Q330 276 132 205" stroke="#8be8d6" stroke-width="3" fill="none" marker-end="url(#a)"/><text x="79" y="159">电磁场 E, J</text><text x="285" y="159">热源 Q</text><text x="473" y="159">温度 T</text><text x="226" y="277">Rₛ(T), ε(T) 与变形反馈</text>'},
    'adjoint-gradient':{
      label:'一次正向求解和一次伴随求解组成所有设计变量的梯度',
      shapes:'<rect x="55" y="95" width="156" height="98" rx="12" fill="#214d5d"/><rect x="249" y="95" width="156" height="98" rx="12" fill="#214d5d"/><rect x="443" y="95" width="156" height="98" rx="12" fill="#214d5d"/><path d="M212 144 H245 M406 144 H439" stroke="#8be8d6" stroke-width="3" marker-end="url(#a)"/><text x="79" y="137">Au=b</text><text x="79" y="168">正向场 u</text><text x="272" y="137">A†λ=Fᵤ†</text><text x="274" y="168">伴随场 λ</text><text x="459" y="137">dF/dxᵢ</text><text x="458" y="168">全部变量</text><text x="104" y="270">每个独立目标与激励需单独定义伴随源</text>'}
  };
  const common='<defs><marker id="a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9" fill="#8be8d6"/></marker></defs><rect width="640" height="320" fill="#102537"/>';
  function draw(){
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1];
    const d=diagrams[id], box=app.querySelector('#diagram .figure-box');
    if(!d||!box||box.dataset.bridge===id)return;
    box.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="'+d.label+'" xmlns="http://www.w3.org/2000/svg"><g fill="#e1f1ef" font-size="17" font-family="Arial,sans-serif">'+common+d.shapes+'</g></svg>';
    box.dataset.bridge=id;
    app.querySelector('#diagram .figure-caption').textContent=d.label+'。示意图用于对照推导，不按比例绘制。';
  }
  let pending=false;
  new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;draw()})}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));
  draw();
})();
