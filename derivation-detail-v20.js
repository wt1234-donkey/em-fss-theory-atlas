(function(){
  'use strict';
  const d=window.ATLAS.deepDerivations;
  d['ito-ac-sheet'].chain.push(
    {title:'将直流片阻与散射时间变成可复算的复片导纳',equations:['G₀=1/R_□,dc，u=ωτ=2πfτ','Y_s(f)=G₀/(1+ju)=G₀(1−ju)/(1+u²)','ReY_s=G₀/(1+u²)≥0，ImY_s=−G₀u/(1+u²)','τ=0 ⇒ Y_s=G₀；τ>0 时单载流子 Drude 片带有复电抗'],note:'τ 的输入单位为 fs，代入 ωτ 前须乘 10⁻¹⁵ s/fs；这只是可验证的单 Drude 假设，真实薄膜应以复 S 参数拟合或测量。'},
    {title:'把复导纳接到有损 PET 并核对被动性',equations:['εᵣ*=εᵣ(1−j tanδ)，q=√(εᵣ*−sin²θ)，δ=k₀qh','M=M_s(Y_s)M_d(εᵣ*,h)，S₂₁=2/(A+B/Z₀+C Z₀+D)','T=|S₂₁|²，R=|S₁₁|²，A=1−T−R≥0','对裸 PET 取 Y_s=0；对纯电片取 τ=0；对自由片再取 h=0'],note:'同一空气端口才可直接用 |S|²；薄片与基板的总吸收不能自动拆成各层损耗。'}
  );
  d['pet-slab-transfer'].chain.push(
    {title:'允许片层是复导纳，而不把片阻当作频域常数',equations:['设 G₀=1/R_□,dc、u=2πfτ，Y_s(f)=G₀/(1+ju)','C=Y_s(f)cosδ+j sinδ/Z_d，D=cosδ+jY_s(f)Z_d sinδ','Z₀,TE=η₀/cosθ、Z₀,TM=η₀cosθ；分别代入同一个 S 参数公式','R_□,dc 和 τ 只决定这个单 Drude 片；εᵣ、tanδ、h 决定此 PET 模型'],note:'频率扫描中的 PET 参数暂视为常数；真实材料的色散、接触层及图案几何可使预测偏离测量。'},
    {title:'将 38 GHz 单点扩展到透波窗采样',equations:['f_i=37.5+0.01i GHz，i=0,…,100；θ_j=j°，j=0,…,5','T_pol,min^grid=min_(i,j)|S₂₁(f_i,θ_j,pol)|²，pol∈{TE,TM}','若所有采样点都满足 T>10^(−0.1)≈0.7943，则网格插损均小于 1 dB','将最差点的 f、θ、极化、T 和插损一起报告，而不是只给 38 GHz 单点'],note:'这是 606 个频角采样点 × 两种极化的有限网格检查；连续频角域、材料不确定度和图案的高阶端口尚未验证。'}
  );
  d['ito-fsr-decouple'].chain.push({title:'把透波窗口指标写成离散最差值检查',equations:['T_min^grid=min_(f_i,θ_j,pol)T(f_i,θ_j,pol)','S₂₁,dB=10log₁₀T ⇒ T>10^(−0.1) 等价于 S₂₁,dB>−1 dB','若出现高阶透射，则另报告零级 T₀₀ 与 T_all；若要求镜面通带，应以 T₀₀ 核查'],note:'当前连续片/PET 面板只含两个镜面端口；FSR 多层、有损图案及全频平均吸收必须回到完整模型逐一计算。'});
})();
