(function(){
  'use strict';
  const details=window.ATLAS.deepDerivations;
  details['pet-slab-transfer']={assumptions:'空气 / 入射面连续零厚电片 / 均匀 PET / 空气；e^{+jωt}，前向波 e^{−jk_z z}。以下为单一镜面平面波、各向同性非磁 PET；εᵣ*=εᵣ(1−j tanδ)、实片阻 R_□ 与无损空气端口。若单元图案打开高阶 Floquet 级或激发显著非局域响应，此二端口层模型不成立。',chain:[
    {title:'先由切向动量和被动根求 PET 相位',equations:['k₀=ω/c₀，k_t=k₀sinθ₀；εᵣ*=εᵣ(1−j tanδ)','q=√(εᵣ*−sin²θ₀)，取 Re q≥0、Im q≤0 的被动传播根','k_zd=k₀q，δ=k_zd h；e^{−jδ} 的幅值随 h 增大而衰减'],note:'h 是 PET 厚度；入射/透射均为空气，故 k_t 守恒；这个复根约定必须和时间因子一致。'},
    {title:'用切向电场求两极化的波阻抗',equations:['Z₀,TE=η₀/cosθ₀，Z₀,TM=η₀cosθ₀','Z_d,TE=ωμ₀/k_zd=η₀/q','Z_d,TM=k_zd/(ωε₀εᵣ*)=η₀q/εᵣ*'],note:'这里的 TM 电场指切向分量；把总电场幅值当成切向幅值会误算斜入射功率。'},
    {title:'分别写薄片和传播层的链矩阵',equations:['片边界：E_t,左=E_t,右；H_t,左=H_t,右+Y_sE_t，Y_s=1/R_□','M_s=[1,0;Y_s,1]','M_d=[cosδ,jZ_d sinδ;j sinδ/Z_d,cosδ]'],note:'链矩阵把右侧切向场映射到左侧；M_s M_d 表示薄片贴在入射面，反面贴片则顺序反过来。'},
    {title:'显式乘开片与 PET 的矩阵',equations:['M=M_s M_d=[A,B;C,D]','A=cosδ，B=jZ_d sinδ','C=Y_s cosδ+j sinδ/Z_d','D=cosδ+jY_s Z_d sinδ'],note:'每个极化代入自身 Z₀、Z_d；薄片电导与介质相位在 D 项相乘，不能把损耗按分贝简单相加。'},
    {title:'把输入反射和输出透射代回 ABCD',equations:['以 E_i=1：E_L=1+r，H_L=(1−r)/Z₀；E_R=t，H_R=t/Z₀','1+r=t(A+B/Z₀)，1−r=t(C Z₀+D)','两式相加：S₂₁=t=2/(A+B/Z₀+C Z₀+D)','两式相减：S₁₁=r=(A+B/Z₀−C Z₀−D)/(A+B/Z₀+C Z₀+D)'],note:'两侧为空气且用相同切向场波阻抗，所以 T=|S₂₁|²、R=|S₁₁|²；异介质端口必须加功率导纳比。'},
    {title:'裸 PET、自由片和纯空气是三个极限校验',equations:['设 Y_s=0：M=M_d，得到裸 PET 基线','再设 h=0：M=M_s ⇒ t=2/(2+Z₀Y_s)，r=−Z₀Y_s/(2+Z₀Y_s)','若 εᵣ*=1、Y_s=0：r=0，t=e^{−jk₀h cosθ₀}，T=1'],note:'同一参考面下自由片与纯空气极限能检验矩阵乘法、相位符号和功率换算。'},
    {title:'以 38 GHz 薄 PET 作可复核的示例',equations:['取 θ₀=5°、h=0.125 mm、εᵣ=3、tanδ=0.01、R_□=1000 Ω/□','TE：裸 PET T≈98.73%、R≈0.98%、A≈0.29%；覆片 T≈70.28%、R≈3.46%、A≈26.26%','TM：裸 PET T≈98.75%；覆片 T≈70.45%，对应插损约 1.52 dB','每一种情形均核对 A=1−T−R≥0，且 T+R+A=1'],note:'数值仅为给定假设的演示，并非 PET 或 ITO 的实测参数；先输入实测 εᵣ、tanδ 与厚度，再用实测复片导纳替代纯电阻模型。'},
    {title:'区分总吸收和材料分区耗散',equations:['A_total=1−|S₁₁|²−|S₂₁|²（仅两个镜面端口）','P_sheet=½∫_sheet Re(Y_s)|E_t|²dS，P_PET=½∫_PET ωε₀εᵣ tanδ |E|²dV','A_total=(P_sheet+P_PET)/P_in；若开放高阶级次，须把其功率先加入 R_all、T_all'],note:'层矩阵只给总吸收，不能单凭 A_total 判定哪一层发热；实际阵列还须检查高阶透反射与交叉极化。'}]};
  details['uniform-sheet-transmission'].chain.push({title:'进入 PET 后重新核算门槛',equations:['均匀自由片的 t=2/(2+η₀/R_□) 是 h=0 的极限','h>0 时 M=M_s M_d，再由 A、B、C、D 求复 S₂₁','37.5–38.5 GHz、TE/TM 和所需角度均应逐点检查 |S₂₁|²>10^(−0.1)'],note:'此前约 1544 Ω/□ 的门槛不自动适用于覆 PET 的片，也不能替代图案化单元的全端口功率。'});
  details['ito-ac-sheet'].chain.push({title:'将测得的复电导放进 PET 层矩阵',equations:['将 Y_s=1/R_□ 替换成实测 Y_s(f)，或经验证的 σ(f)d','M_s=[1,0;Y_s(f),1]，M_total=M_s M_PET','复 S₁₁、S₂₁ 同时拟合可约束反射、相位与耗散；单测 |S₂₁| 不足以唯一反演材料'],note:'计算面板当前仅取实且不随频率变化的片阻；使用 Drude 或测得复电导需独立材料参数和模型验证。'});
})();
