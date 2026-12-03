(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    grating:{assumptions:'e^{+jωt}、空间因子 e^{−jk·r}；先取均匀空气中的一维周期 p 和入射面沿周期方向，后推广到二维。阈值只判断传播通道是否开放，不预测该通道实际耦合强度。',chain:[
      {title:'从相邻单元相位得到倒格矢',equations:['F(x+p)=F(x)e^{−jk_xp}，k_x=k₀sinθ','令 F=e^{−jk_xx}u(x)，u(x+p)=u(x)','u(x)=Σ_m u_m e^{−j2πmx/p} ⇒ k_x,m=k₀sinθ+2πm/p'],note:'m 的正负随 Fourier 基底约定可互换，但整套开放级次不变。'},
      {title:'把横向动量放进空气色散式',equations:['k₀=2π/λ₀=ω/c；k_z,m²=k₀²−k_x,m²','|k_x,m|<k₀ ⇒ k_z,m 为实数，m 级可传播','|k_x,m|=k₀ 是截止边界；|k_x,m|>k₀ 为倏逝级'],note:'截止边界附近端口模和数值网格容易引起尖锐误差；可传播不等于该级一定携带显著功率。'},
      {title:'解首个反向衍射级的门槛',equations:['入射 k_x≥0，取 m=−1：k_x,−1/k₀=sinθ−λ₀/p','在负向掠射处令 sinθ−λ₀/p=−1','因此 p_cut=λ₀/(1+sinθ)；要让它关闭，取 p<p_cut'],note:'一维入射面内、同侧空气的首阶判据。等号处处于截止，不宜作为加工公差边界。'},
      {title:'代入 38 GHz 与 ±5° 计算',equations:['λ₀=c/f=299792458/(38×10⁹)≈7.889 mm','θ_max=5° ⇒ p_cut≈7.889/(1+sin5°)=7.257 mm','p=10 mm 或 16 mm 都大于 7.257 mm，38 GHz 的空气侧高阶级次在几何上开放'],note:'10/16 mm 不是因此绝对无法获得 38 GHz 高零级透射；须检查有多少功率分给各开放级。'},
      {title:'反算给定周期的开启频率',equations:['f_cut(θ)=c/[p(1+sinθ)]','p=10 mm：f_cut(0°)≈29.98 GHz，f_cut(5°)≈27.58 GHz','p=16 mm：f_cut(0°)≈18.74 GHz，f_cut(5°)≈17.23 GHz'],note:'一维空气侧的 m=−1 首开频率。以正反入射或方位角扫描时应逐个倒格矢再算。'},
      {title:'推广到二维和不同端口介质',equations:['k_t,mn=k_t,inc+(2πm/p_x,2πn/p_y)','k_z,mn,side²=k_side²−|k_t,mn|²','各侧分别用 k_side 检查 |k_t,mn|<k_side'],note:'有限 PET 膜内的传播级不必都能穿出空气端口；基板界面、导模和层间近场需另算。'},
      {title:'关闭高阶级时给出设计初筛',equations:['空气、入射面与一维周期：p<λ_min/(1+sinθ_max)','在 38 GHz、5°：p<7.257 mm（仅空气侧一维首阶初筛）','R_all=Σ_开放反射级|S_pq|²，T_all=Σ_开放透射级|S_pq|²'],note:'在 2–40 GHz 全带、二维晶格和实际介质中须重新列模；用零级 S₂₁ 不能代替总透射。'}]},
    'floquet-checklist':{assumptions:'无限矩形晶格 p_x,p_y；每一频率、角度和方位均检查入射/出射两侧；e^{+jωt}、Bloch 相位 e^{−jk_t·p}。端口 S 参数采用功率归一化。',chain:[
      {title:'计算 Bloch 相位而非只填角度',equations:['k_x0=k_inc sinθ cosφ，k_y0=k_inc sinθ sinφ','F(x+p_x,y)=F(x,y)e^{−jk_x0p_x}','F(x,y+p_y)=F(x,y)e^{−jk_y0p_y}'],note:'软件可能对端口方向和时间因子采用不同符号；用一束空域平面波先核对相位。'},
      {title:'枚举足够多的倒格级次',equations:['G_mn=(2πm/p_x,2πn/p_y)','k_t,mn=(k_x0+G_xm,k_y0+G_yn)','k_z,mn,s²=k_s²−|k_t,mn|²，s∈{反射侧,透射侧}'],note:'从小整数 m,n 扩展到所有可能满足传播不等式的级次；在扫频中模数可变化。'},
      {title:'区分传播极化、倏逝级和开口点',equations:['|k_t,mn|<k_s ⇒ 传播，须计入 TE 和 TM 两个独立极化','|k_t,mn|=k_s ⇒ Rayleigh 截止，纵向功率趋零','|k_t,mn|>k_s ⇒ 倏逝，端口远场不计功率但可能影响层间耦合'],note:'法向入射的某些简并级次须按软件功率归一化处理，不能简单按频率固定保留两模。'},
      {title:'从零级曲线改成全端口功率账本',equations:['R_all=Σ_(p∈反射开放模)|S_pq|²','T_all=Σ_(p∈透射开放模)|S_pq|²','A=1−R_all−T_all'],note:'若仅看零级 S₂₁，漏掉的高阶透射会被误称为吸收；交叉极化同样需要计入。'},
      {title:'以材料积分和数值收敛交叉验证',equations:['P_loss,s=½∫_片 Re(Y_s)|E_t|²dS','P_loss,v=½∫_体 Re(J·E*)dV（与介质损耗记账择一，避免重复）','A P_in≈ΣP_loss；提高端口级次、网格和空气层后再次比较'],note:'PML 接收的出射功率不属于材料吸收。对 10/16 mm、38 GHz 应报告零级与总透射两列。'}]},
    'uniform-sheet-transmission':{assumptions:'自由悬置、均匀、无磁、零厚导电片；两侧相同无损空气、正入射、只含镜面零级。先取实且频率不变的片阻 R_□，再讨论模型边界；与带 PET 或图案化样件不能直接划等号。',chain:[
      {title:'由边界条件解片的复振幅',equations:['J_s=Y_sE_t，Y_s=1/R_□（纯电阻情形）','E_i+E_r=E_t；(E_i−E_r−E_t)/η₀=Y_sE_t','t=2/(2+η₀Y_s)=2R_□/(2R_□+η₀)','r=t−1=−η₀/(2R_□+η₀)'],note:'η₀≈376.73 Ω；这里 R_□ 以 Ω/□ 表示，连续均匀膜才可直接写 Y_s=1/R_□。'},
      {title:'把功率透射和吸收写成片阻函数',equations:['T=t²=[2R_□/(2R_□+η₀)]²','R=r²=[η₀/(2R_□+η₀)]²','A=1−R−T=4η₀R_□/(2R_□+η₀)²'],note:'t≥0 为本理想模型的实振幅。反射、吸收和透射必须分别查看。'},
      {title:'求单张电片的最大吸收与两端极限',equations:['x=η₀/R_□：A=4x/(2+x)²','dA/dx=4(2−x)/(2+x)³=0 ⇒ x=2','R_□=η₀/2≈188.4 Ω/□ 时 A_max=50%','R_□→0：R→1；R_□→∞：T→1'],note:'50% 上限是对称自由空间单张纯电片的结论；背板和多层耦合可改变。'},
      {title:'将 38 GHz 透波窗的 −1 dB 转成片阻门槛',equations:['S₂₁,dB=20log₁₀|t|>−1 dB ⇒ t>a=10^(−1/20)≈0.89125','2R_□/(2R_□+η₀)>a','整理得 R_□>aη₀/[2(1−a)]≈1544 Ω/□'],note:'只对自由悬置均匀纯电阻 ITO 的零级透射成立，不是图案化 ITO 在 38 GHz 必须满足的材料门槛。'},
      {title:'核查几个片阻数量级',equations:['R_□=100 Ω/□：T≈0.120，插损≈9.20 dB','R_□=377 Ω/□：T≈0.445，插损≈3.52 dB','R_□=1000 Ω/□：T≈0.708，插损≈1.50 dB'],note:'这些是理想自由空间计算，不是文献结构的 38 GHz 结果；PET、铜、开缝和层间匹配会改写曲线。'},
      {title:'说明单一纯电阻为何没有窄带窗口',equations:['若 R_□ 与 η₀ 不随 f 变，则 t(f)=常数','微波下降趋势可来自 Y_s(f)、PET 的相位与损耗、图案谐振或开放衍射模','先计算裸 PET、均匀 ITO/PET、图案 ITO/PET 三组复 S 及全端口功率'],note:'不能由单条 |S₂₁| 下降曲线认定 ITO 不具备频率选择性，也不能把零级功率损失全当吸收。'}]},
    'sheet-angle-pol':{assumptions:'同一无损媒质两侧的各向同性、局域、均匀纯电片，只有镜面级；t 以切向电场为振幅。斜入射极化阻抗 Z_TE=η/cosθ、Z_TM=ηcosθ。',chain:[
      {title:'从 Maxwell 平面波关系求两种波导纳',equations:['k_z=k cosθ，η=√(μ/ε)','Y_w,TE=k_z/(ωμ)=cosθ/η','Y_w,TM=ωε/k_z=1/(ηcosθ)'],note:'TM 使用切向 E 的幅度；若改用总电场，需将投影因子加回。'},
      {title:'重复片边界的消元过程',equations:['t=1+r；Y_w(1−r−t)=Y_st','2Y_w(1−t)=Y_st','t_pol=2Y_w/(2Y_w+Y_s)=2/(2+Z_polY_s)'],note:'此处两侧波导纳相同；有 PET 基板时应使用不等端口导纳与层矩阵。'},
      {title:'代入实片阻并分析角度趋势',equations:['t_TE=2R_□cosθ/(2R_□cosθ+η)','t_TM=2R_□/(2R_□+ηcosθ)','固定 R_□ 时 θ 增大使 TE 透射降低、TM 透射升高'],note:'真实图案 Y_s(ω,k_t,pol) 本身会变，可能补偿或增强这两个趋势。'},
      {title:'把通带门槛推广到角度和极化',equations:['t_pol>a ⇒ R_□>aZ_pol/[2(1−a)]','自由空间 θ=60°：TE 门槛≈3087 Ω/□，TM 门槛≈772 Ω/□','θ=0° 时两者都回到约 1544 Ω/□'],note:'只是均匀片基线的 −1 dB 条件；±5° 的用户目标需沿整个 37.5–38.5 GHz 窗口逐点检验。'},
      {title:'明确何时需要多端口',equations:['若 p 足够大，T_all=Σ_开放透射级与极化|S_pq|²','S₂₁,00 的幅度与 T_all 不再等价','在同侧无损的单一镜面级，T=|t_pol|²'],note:'ITO 图案化后既可能有几何电抗，也可能产生高阶通道，不能照搬均匀片门槛。'}]},
    'ito-ac-sheet':{assumptions:'连续均匀膜，厚度 d 远小于波长与穿透尺度；局域单载流子 Drude 近似，e^{+jωt}。ω 是角频率，τ 为散射时间；参数必须由实测检验。',chain:[
      {title:'从载流子受迫运动求复电导',equations:['m_eff dv/dt+m_eff v/τ=qE','ṽ=(qτ/m_eff)Ẽ/(1+jωτ)','J̃=nqṽ ⇒ σ(ω)=nq²τ/[m_eff(1+jωτ)]','σ_dc=nq²τ/m_eff'],note:'q 含载流子符号，但 q² 使电导实部为正；真实 ITO 可能不服从单 Drude 模型。'},
      {title:'积分厚度并分解耗散和电抗',equations:['Y_s(ω)=∫₀ᵈσ(z,ω)dz≈σ(ω)d','G₀=σ_dc d=1/R_□,dc，u=ωτ','Y_s=G₀(1−ju)/(1+u²)','ReY_s=G₀/(1+u²)≥0，ImY_s=−G₀u/(1+u²)'],note:'薄膜的直流 Ω/□ 和微波复 Ω/□ 不是同一个频率测量量；非均匀厚度要积分。'},
      {title:'代入自由空间薄片透射式',equations:['t=2/(2+η₀Y_s)=2(1+ju)/(2(1+ju)+η₀G₀)','x=η₀G₀ ⇒ T(u)=4(1+u²)/[(2+x)²+4u²]','T(0)=4/(2+x)²；u→∞ 时 T→1'],note:'最后的高频极限仅属于此简化 Drude 导电片模型，不能外推真实 ITO 可见光表现。'},
      {title:'求趋势导数，避免误判曲线',equations:['令 v=u²：dT/dv=4[(2+x)²−4]/[(2+x)²+4v]²','只要 x>0，dT/dv>0','因此“常数参数的自由悬置单 Drude 片”不会独自导致 T 随频率持续下降'],note:'观察到下降时，应分别排查 PET、图案电抗、辐射级次、材料参数及端口参考面，而非直接否定 ITO 的选择性。'},
      {title:'形成可验证的材料与结构数据链',equations:['测 R_□,dc 与膜厚 d，拟合复 Y_s(f) 而非仅标称片阻','对裸 PET、连续 ITO/PET 和图案 ITO/PET 测复 S₁₁、S₂₁','对周期图案再算 T_all、R_all 和材料损耗以闭合功率'],note:'光学透射由可见光的复折射率和膜厚决定；不能由直流片阻推断 38 GHz 透波率。'}]}
  });
  window.ATLAS.specialReferences.grating={label:'MIT OCW · 电磁衍射与光栅',url:'https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/MIT6_013S09_chap12.pdf'};
  window.ATLAS.specialReferences['ito-ac-sheet']={label:'NIST · 透明导电膜微波表征',url:'https://www.nist.gov/publications/microwave-characterization-transparent-conducting-films'};
})();
