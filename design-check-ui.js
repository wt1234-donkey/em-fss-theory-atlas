(function(){
  'use strict';
  const ids=new Set(['grating','floquet-checklist','uniform-sheet-transmission','sheet-angle-pol','ito-ac-sheet']);
  const app=document.getElementById('app'),calculate=window.ATLAS.calcBaseline;
  const defaults={fGHz:38,pxMm:10,pyMm:10,thetaDeg:5,phiDeg:0,sheetOhm:100};
  let state={...defaults},scheduled=false;
  const fields=[['fGHz','频率','GHz',0.1,100,0.1],['pxMm','x 向周期','mm',0.1,100,0.1],['pyMm','y 向周期','mm',0.1,100,0.1],['thetaDeg','入射角 θ','°',0,80,1],['phiDeg','方位角 φ','°',0,360,1],['sheetOhm','均匀片阻 R□','Ω/□',1,1000000,1]];
  const fmt=(v,d=3)=>Number(v).toFixed(d).replace(/\.?0+$/,'');
  function render(panel){
    const result=panel.querySelector('.baseline-output');
    const values=Object.fromEntries(fields.map(([key])=>[key,Number(panel.elements[key].value)]));
    try{
      if(fields.some(([key])=>panel.elements[key].value.trim()===''))throw new RangeError('请填写所有参数。');
      const x=calculate(values),sample=x.orders.slice(0,12).map(o=>'('+o.m+','+o.n+')').join('，');
      const block=(title,s)=>'<div class="baseline-result"><h4>'+title+'</h4><p>Z='+fmt(s.Z,2)+' Ω；t='+fmt(s.t,4)+'，r='+fmt(s.r,4)+'</p><p>T='+fmt(100*s.T,2)+'%，R='+fmt(100*s.R,2)+'%，A='+fmt(100*s.A,2)+'%；插损 '+fmt(s.lossDb,2)+' dB</p><p>−1 dB 初筛：R□ &gt; '+fmt(s.minimumOhm,1)+' Ω/□</p></div>';
      result.innerHTML='<div class="baseline-results"><div class="baseline-result"><h4>二维空气侧开放级次</h4><p>λ₀='+fmt(x.lambdaMm)+' mm；全方位保守无高阶初筛：pₓ、pᵧ &lt; '+fmt(x.pSafeMm)+' mm</p><p>当前角度与方位共有 <strong>'+x.orders.length+'</strong> 个开放空间级次（含 0,0）；首批：'+sample+'</p><p>代入式：qₘₙ²=(sinθ cosφ+mλ₀/pₓ)²+(sinθ sinφ+nλ₀/pᵧ)²；qₘₙ&lt;1 时开放。'+(x.cutoff.length?'另有 '+x.cutoff.length+' 个恰在截止处的级次。':'')+'</p></div>'+block('均匀纯电片 · TE',x.TE)+block('均匀纯电片 · TM',x.TM)+'</div>';
    }catch(e){result.textContent=e.message;}
  }
  function draw(){
    scheduled=false;
    const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1];
    if(!ids.has(id)||!app.querySelector('#application')||app.querySelector('#baseline-check'))return;
    const section=document.createElement('section');section.className='article-section baseline-check';section.id='baseline-check';
    section.innerHTML='<div class="section-kicker">PARAMETER CHECK / 参数核算</div><h2>把推导代入自己的参数</h2><p class="baseline-intro">两套独立的理想基线：二维无限周期在均匀空气中的传播判据；自由悬置、连续、频率无关纯电阻片的 TE/TM 响应。开放级次不等于实际分配的功率，片阻结果不等于图案化 ITO/PET 器件性能。</p><form class="baseline-form"><div class="baseline-fields">'+fields.map(([key,label,unit,min,max,step])=>'<label>'+label+' <span>'+unit+'</span><input name="'+key+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" inputmode="decimal" value="'+state[key]+'" required></label>').join('')+'</div><div class="baseline-output" role="status" aria-live="polite"></div></form><p class="baseline-explain">计算式：t=2/(2+Z<sub>pol</sub>/R□)，r=t−1，T=t²，R=r²，A=1−T−R。空气中 Z<sub>TE</sub>=η₀/cosθ，Z<sub>TM</sub>=η₀cosθ。−1 dB 指镜面通道的功率门槛 T&gt;10<sup>−0.1</sup>。实际结构需另查 PET、图案电抗、开放级功率和材料损耗。</p>';
    app.querySelector('#application').insertAdjacentElement('beforebegin',section);
    const form=section.querySelector('form');form.addEventListener('input',()=>{state=Object.fromEntries(fields.map(([key])=>[key,form.elements[key].value]));render(form)});
    const nav=app.querySelector('.reader-actions'),anchor=nav?.querySelector('a[data-scroll="application"]');if(anchor){const link=document.createElement('a');link.href='#baseline-check';link.textContent='参数核算';link.addEventListener('click',e=>{e.preventDefault();section.scrollIntoView({behavior:'smooth'})});nav.insertBefore(link,anchor)}
    render(form);
  }
  new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(draw)}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));
  draw();
})();
