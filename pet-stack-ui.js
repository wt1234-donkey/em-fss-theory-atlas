(function(){
  'use strict';
  const ids=new Set(['pet-slab-transfer','uniform-sheet-transmission','ito-ac-sheet']);
  const app=document.getElementById('app'),calculate=window.ATLAS.calcPetStack,scan=window.ATLAS.scanPetWindow;
  const fields=[['fGHz','当前频率','GHz',0.1,100,0.1],['thetaDeg','当前入射角','°',0,80,1],['sheetOhm','连续片直流片阻','Ω/□',1,1000000000,1],['tauFs','Drude 散射时间 τ','fs',0,10000,1],['epsR','PET 相对介电常数','',1,30,0.01],['tanDelta','PET 损耗角正切','',0,0.5,0.001],['thicknessMm','PET 厚度','mm',0,20,0.01]];
  let state={fGHz:38,thetaDeg:5,sheetOhm:1000,tauFs:0,epsR:3,tanDelta:0.01,thicknessMm:0.125},scheduled=false;
  const fmt=(v,n=3)=>Number(v).toFixed(n).replace(/\.?0+$/,'');
  function drawResult(form){
    const output=form.querySelector('.pet-stack-output');
    try{
      if(fields.some(([key])=>form.elements[key].value.trim()===''))throw new RangeError('请填写所有参数。');
      const values=Object.fromEntries(fields.map(([key])=>[key,Number(form.elements[key].value)])),x=calculate(values),windowResult=scan(values);
      const summary=(s)=>'<span>透射 '+fmt(100*s.T,2)+'%</span><span>反射 '+fmt(100*s.R,2)+'%</span><span>吸收 '+fmt(100*s.A,2)+'%</span><span>插损 '+fmt(s.lossDb,2)+' dB</span><span>透射相位 '+fmt(s.phaseDeg,1)+'°</span>';
      const worst=(pol)=>{const s=windowResult[pol];return '<li>'+pol+'：网格最低 T='+fmt(100*s.T,2)+'%（插损 '+fmt(s.lossDb,2)+' dB，'+fmt(s.fGHz,2)+' GHz，'+s.angleDeg+'°）</li>'};
      output.innerHTML='<p>当前频率的均匀层计算：两侧相同空气端口，T=|S₂₁|²，R=|S₁₁|²，A=1−T−R；透射相位未扣除同厚空气传播。</p><p>当前 ωτ='+fmt(x.omegaTau,4)+'；Drude 片导纳 Y<sub>s</sub>='+fmt(1000*x.Y.re,4)+(x.Y.im<0?' − ':' + ')+fmt(Math.abs(1000*x.Y.im),4)+'j mS/□。τ=0 时退化为频率无关的纯电阻片。</p><div class="pet-stack-table"><div class="pet-stack-row pet-stack-head"><strong>极化 / 模型</strong><strong>透射</strong><strong>反射</strong><strong>吸收</strong><strong>插损</strong><strong>透射相位</strong></div>'+['TE','TM'].map(pol=>[['裸 PET',x[pol].bare],['连续片 + PET',x[pol].coated]].map(([label,s])=>'<div class="pet-stack-row"><strong>'+pol+' · '+label+'</strong>'+summary(s)+'</div>').join('')).join('')+'</div><div class="pet-window-result"><h4>37.5–38.5 GHz 透波窗网格检查</h4><p>每 0.01 GHz、每 1° 采样一次（0°–5°，两极化，连续片 + PET）。目标为每个点 T&gt;10<sup>−0.1</sup>≈79.43%，即插损 &lt;1 dB。</p><ul>'+worst('TE')+worst('TM')+'</ul><p class="pet-window-verdict">'+(windowResult.passesGrid?'所列采样点均满足目标。':'存在采样点不满足目标。')+'这只是离散网格的理想均匀层初筛，不证明连续频角域及图案器件达标。</p></div>';
    }catch(e){output.textContent=e.message;}
  }
  function draw(){
    scheduled=false;const id=location.hash.match(/^#\/lesson\/([^/?#]+)/)?.[1];
    if(!ids.has(id)||!app.querySelector('#application')||app.querySelector('#pet-stack-check'))return;
    const section=document.createElement('section');section.className='article-section pet-stack-check';section.id='pet-stack-check';
    section.innerHTML='<div class="section-kicker">LAYER CHECK / 层矩阵核算</div><h2>从自由片走到连续 ITO/PET</h2><p>空气 / 连续片 / 均匀 PET / 空气。用直流片阻和散射时间构建单载流子 Drude 片导纳，比较裸 PET 与覆片的 TE/TM 功率，并对透波窗做网格初筛。PET 的 εᵣ、tanδ 在本次扫描内假定常数；实际 ITO 的复电导须由测量验证。</p><form class="pet-stack-form"><div class="baseline-fields">'+fields.map(([key,label,unit,min,max,step])=>'<label>'+label+' <span>'+unit+'</span><input name="'+key+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" inputmode="decimal" value="'+state[key]+'" required></label>').join('')+'</div><div class="pet-stack-output" role="status" aria-live="polite"></div></form><p class="baseline-explain">时间因子 e<sup>+jωt</sup>；Y<sub>s</sub>(f)=(1/R□)/(1+j2πfτ)，εᵣ*=εᵣ(1−j tanδ)，q=√(εᵣ*−sin²θ)，δ=k₀qh（h 为 PET 厚度），M=M<sub>sheet</sub>M<sub>PET</sub>。片放在入射面；图案、铜层、胶层、粗糙度、开放高阶衍射和非局域电流未进入模型。</p>';
    app.querySelector('#application').insertAdjacentElement('beforebegin',section);
    const form=section.querySelector('form');form.addEventListener('input',()=>{state=Object.fromEntries(fields.map(([key])=>[key,form.elements[key].value]));drawResult(form)});
    const nav=app.querySelector('.reader-actions'),anchor=nav?.querySelector('a[data-scroll="application"]');if(anchor){const link=document.createElement('a');link.href='#pet-stack-check';link.textContent='层矩阵核算';link.addEventListener('click',e=>{e.preventDefault();section.scrollIntoView({behavior:'smooth'})});nav.insertBefore(link,anchor)}
    drawResult(form);
  }
  new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(draw)}}).observe(app,{childList:true,subtree:false});
  window.addEventListener('hashchange',()=>queueMicrotask(draw));draw();
})();
