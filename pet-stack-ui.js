(function(){
  'use strict';
  const ids=new Set(['pet-slab-transfer','uniform-sheet-transmission','ito-ac-sheet']);
  const app=document.getElementById('app'),calculate=window.ATLAS.calcPetStack;
  const fields=[['fGHz','频率','GHz',0.1,100,0.1],['thetaDeg','空气侧入射角','°',0,80,1],['sheetOhm','连续片直流片阻','Ω/□',1,1000000000,1],['epsR','PET 相对介电常数','',1,30,0.01],['tanDelta','PET 损耗角正切','',0,0.5,0.001],['thicknessMm','PET 厚度','mm',0,20,0.01]];
  let state={fGHz:38,thetaDeg:5,sheetOhm:1000,epsR:3,tanDelta:0.01,thicknessMm:0.125},scheduled=false;
  const fmt=(v,n=3)=>Number(v).toFixed(n).replace(/\.?0+$/,'');
  function drawResult(form){
    const output=form.querySelector('.pet-stack-output');
    try{
      if(fields.some(([key])=>form.elements[key].value.trim()===''))throw new RangeError('请填写所有参数。');
      const x=calculate(Object.fromEntries(fields.map(([key])=>[key,Number(form.elements[key].value)])));
      const summary=(s)=>'<span>透射 '+fmt(100*s.T,2)+'%</span><span>反射 '+fmt(100*s.R,2)+'%</span><span>吸收 '+fmt(100*s.A,2)+'%</span><span>插损 '+fmt(s.lossDb,2)+' dB</span><span>透射相位 '+fmt(s.phaseDeg,1)+'°</span>';
      output.innerHTML='<p>此处以两侧相同空气功率端口归一化：T=|S₂₁|²，R=|S₁₁|²，A=1−T−R；相位未扣除相同厚度的空气传播。对每种极化分别计算：</p><div class="pet-stack-table"><div class="pet-stack-row pet-stack-head"><strong>极化 / 模型</strong><strong>透射</strong><strong>反射</strong><strong>吸收</strong><strong>插损</strong><strong>透射相位</strong></div>'+['TE','TM'].map(pol=>[['裸 PET',x[pol].bare],['连续片 + PET',x[pol].coated]].map(([label,s])=>'<div class="pet-stack-row"><strong>'+pol+' · '+label+'</strong>'+summary(s)+'</div>').join('')).join('')+'</div>';
    }catch(e){output.textContent=e.message;}
  }
  function draw(){
    scheduled=false;const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1];
    if(!ids.has(id)||!app.querySelector('#application')||app.querySelector('#pet-stack-check'))return;
    const section=document.createElement('section');section.className='article-section pet-stack-check';section.id='pet-stack-check';
    section.innerHTML='<div class="section-kicker">LAYER CHECK / 层矩阵核算</div><h2>从自由片走到连续 ITO/PET</h2><p>空气 / 连续纯电阻片 / 均匀 PET / 空气。输入片阻及可测的 PET 参数，对照裸 PET 和覆片后的 TE/TM 功率。片阻在此假定不随频率变化；图案、铜层、胶层、粗糙度和高阶衍射均未进入模型。</p><form class="pet-stack-form"><div class="baseline-fields">'+fields.map(([key,label,unit,min,max,step])=>'<label>'+label+' <span>'+unit+'</span><input name="'+key+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" inputmode="decimal" value="'+state[key]+'" required></label>').join('')+'</div><div class="pet-stack-output" role="status" aria-live="polite"></div></form><p class="baseline-explain">时间因子 e<sup>+jωt</sup>；εᵣ*=εᵣ(1−j tanδ)，q=√(εᵣ*−sin²θ)，δ=k₀qh（h 为 PET 厚度）；M=M<sub>sheet</sub>M<sub>PET</sub>。两侧空气阻抗 Z₀,TE=η₀/cosθ、Z₀,TM=η₀cosθ；S₂₁=2/(A+B/Z₀+C Z₀+D)。根取被动衰减支，片放在入射面。截止/导模、非局域电流和实际 ITO 的复片电导需另算。</p>';
    app.querySelector('#application').insertAdjacentElement('beforebegin',section);
    const form=section.querySelector('form');form.addEventListener('input',()=>{state=Object.fromEntries(fields.map(([key])=>[key,form.elements[key].value]));drawResult(form)});
    const nav=app.querySelector('.reader-actions'),anchor=nav?.querySelector('a[data-scroll="application"]');if(anchor){const link=document.createElement('a');link.href='#pet-stack-check';link.textContent='层矩阵核算';link.addEventListener('click',e=>{e.preventDefault();section.scrollIntoView({behavior:'smooth'})});nav.insertBefore(link,anchor)}
    drawResult(form);
  }
  new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(draw)}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));draw();
})();
