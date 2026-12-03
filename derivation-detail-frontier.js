(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'magnetized-multispecies':{assumptions:'均匀 B₀=B₀ẑ、冷流体、固定背景动量松弛基线；完整多流体须保持成对碰撞矩。',chain:[
      {title:'从速度矩定义成对力密度',equations:['R_st=∫m_s v C_st[f_s,f_t]d³v','封闭二体碰撞：R_st=−R_ts','Σ_sΣ_t R_st=0'],note:'第三式只在所有碰撞伙伴和动量源都纳入时成立。'},
      {title:'对一个固定背景线性化',equations:['m_s(∂_t+ν_s)u_s=q_s(E+u_s×B₀)','e^{+jωt}：a_su_s−Ω_s u_s×ẑ=(q_s/m_s)E','a_s=ν_s+jω，Ω_s=q_sB₀/m_s'],note:'这是固定背景近似，不会自动满足活动物种间 R_st=−R_ts。'},
      {title:'在横向写并反演 2×2 系统',equations:['[a_s,−Ω_s;Ω_s,a_s][u_x,u_y]ᵀ=(q_s/m_s)[E_x,E_y]ᵀ','[u_x,u_y]ᵀ=(q_s/m_s)/(a_s²+Ω_s²)[a_s,Ω_s;−Ω_s,a_s][E_x,E_y]ᵀ'],note:'Ω_s 保留电荷符号，电子与离子的 Hall 项反向。'},
      {title:'乘 n_sq_s 得电导张量',equations:['σ_xx,s=σ_yy,s=n_sq_s²a_s/[m_s(a_s²+Ω_s²)]','σ_xy,s=−σ_yx,s=n_sq_s²Ω_s/[m_s(a_s²+Ω_s²)]','σ_zz,s=n_sq_s²/(m_sa_s)，J=Σ_s n_sq_su_s'],note:'两个物种都自由运动时应联立其速度差阻尼项，再整体求逆。'}]},
    'magnetized-kinetic-boundary':{assumptions:'尺度判据，不是具体样品的数值阈值。',chain:[
      {title:'由回旋频率求轨道半径',equations:['|Ω_s|=|q_s|B₀/m_s','ρ_s=v_⊥/|Ω_s|'],note:'热速定义和 v_⊥ 的统计口径应说明。'},
      {title:'比较回旋与碰撞时间',equations:['τ_gyro≈1/|Ω_s|，τ_coll≈1/ν_s','|Ω_s|/ν_s≫1 ⇒ 粒子碰撞前典型地完成多次回旋'],note:'电子和每种离子的比值不同，不能给整个等离子体一个共同“磁化率”。'},
      {title:'比较波动和空间尺度',equations:['k_⊥ρ_s≪1 ⇒ 该模可作小回旋半径展开','λ_mfp/L≪1 有利于局部流体闭合','ω−k_∥v_∥−nΩ_s≈0 ⇒ 存在动力学共振'],note:'只满足第一式并不保证无 Landau 或回旋共振。'},
      {title:'由电流到本构',equations:['J(ω,k)=σ̿(ω,k)E(ω,k)','∇×H=jωε₀E+J=jωε₀ε̿E','ε̿=I+σ̿/(jωε₀)'],note:'在磁化动力学模型中 σ̿ 可含空间色散，不一定能用局域片导纳代替。'}]},
    'open-quantum-lindblad':{assumptions:'短时完全正、保迹 Markov 映射；有限维或算符域处理良好。',chain:[
      {title:'短时 Kraus 展开',equations:['ρ(t+dt)=Σ_μ K_μρ(t)K_μ†','K₀=I−[iH/ℏ+½Σ_jL_j†L_j]dt','K_j=√dt L_j'],note:'保留到 dt 一阶，ΣK_μ†K_μ=I+O(dt²)。'},
      {title:'计算无跃迁通道',equations:['令 C=iH/ℏ+½Σ_jL_j†L_j，则 K₀=I−Cdt','K₀ρK₀†=ρ−Cρdt−ρC†dt+O(dt²)=ρ−(i/ℏ)[H,ρ]dt−½Σ_j{L_j†L_j,ρ}dt+O(dt²)'],note:'反对易项来自 K₀ 的左右两次乘法。'},
      {title:'计算跃迁通道并相加',equations:['Σ_j K_jρK_j†=dt Σ_j L_jρL_j†','[ρ(t+dt)−ρ(t)]/dt=−(i/ℏ)[H,ρ]+Σ_j[L_jρL_j†−½{L_j†L_j,ρ}]'],note:'取 dt→0 得 Lindblad 主方程。'},
      {title:'检查迹与示例',equations:['Tr(LρL†)=Tr(L†Lρ) ⇒ Tr ρ̇=0','单模损耗 L=√κ a ⇒ d〈a†a〉/dt=−κ〈a†a〉（无驱动）'],note:'强非 Markov 记忆或初始关联时不能只加一个常数 κ。'}]},
    'quantum-conditional-trajectories':{assumptions:'单通道 L 的同相连续检测；Itô 白噪声，效率 0≤η≤1；记录归一化与正文相同。',chain:[
      {title:'写无条件生成元',equations:['ℒρ=−(i/ℏ)[H,ρ]+D[L]ρ+其它未监测通道','D[L]ρ=LρL†−½{L†L,ρ}'],note:'未被读出的环境通道仍造成平均退相干。'},
      {title:'定义创新项',equations:['H[L]ρ=Lρ+ρL†−Tr[(L+L†)ρ]ρ','dW²=dt，E[dW]=0'],note:'H[L] 迹为零，故随机更新不破坏 Trρ=1。'},
      {title:'条件状态与记录联立',equations:['dρ_c=ℒρ_cdt+√η H[L]ρ_c dW','dY=√η Tr[(L+L†)ρ_c]dt+dW'],note:'每条记录 dY 都对应一条随机条件轨迹。'},
      {title:'对记录取无条件平均',equations:['ρ̄=E[ρ_c]','E[dW|过去记录]=0 ⇒ dρ̄/dt=ℒρ̄'],note:'只看平均主方程无法恢复单条测量记录的信息。'}]},
    'device-domain-certificate':{assumptions:'给定具体器件连续状态方程与参数区间；先讨论无外扰平衡点。',chain:[
      {title:'把物理模型转成状态空间',equations:['ẋ=F(x,p)，p∈P，x∈X','F(x*(p),p)=0'],note:'器件 I–V/C–V、偏置、辐射耦合和温度必须纳入模型有效域。'},
      {title:'构造候选子水平集',equations:['V(x,p)>0（x≠x*），V(x*,p)=0','Ω_c(p)={x:V(x,p)≤c}⊂X'],note:'如果平衡点随 p 变化，公共证书与参数依赖证书的假设不同。'},
      {title:'在整个参数域验证导数',equations:['V̇=∇_xV·F(x,p)','对所有 p∈P 与 x∈Ω_c\{x*}：V̇<0','边界 V=c 上 V̇<0 ⇒ 轨道不能从 Ω_c 向外穿越'],note:'单次优化器求得负值只给候选；严格证书需区间界或可验证的 SOS 条件。'},
      {title:'报告证书覆盖范围',equations:['x(0)∈Ω_c(p) ⇒ x(t)∈Ω_c(p)','在完整解和相关规则条件下 x(t)→x*(p)'],note:'这认证的是指定参数和初值域内的吸引域下界，并非整个状态空间的全局结论。'}]},
    'device-robust-certificate':{assumptions:'已知模型有效域、外扰幅度界和各偏置模式；形式化不等式只针对这些边界。',chain:[
      {title:'将外扰写进状态方程',equations:['ẋ=F_i(x,p)+B_i(x,p)w，p∈P，|w|≤w_max','相对模式 i 的工作点：z=x−x*_i(p)'],note:'热反馈、供电波动与模型残差在此仅当已被可靠包络时才可算入 w。'},
      {title:'给出输入到状态耗散不等式',equations:['α₁(|z|)≤V_i(z)≤α₂(|z|)','V̇_i≤−α₃(|z|)+γ(|w|)'],note:'w≠0 时一般只能保证最终有界或 ISS，不能称精确收敛到零。'},
      {title:'求稳健不变边界',equations:['Ω_i={x:V_i(x)≤c_i}','sup_{p∈P,|w|≤w_max,x∈∂Ω_i} V̇_i(x,p,w)<0'],note:'状态域边界处的最坏情况仍指向内部。'},
      {title:'核对切换可达集合',equations:['从模式 i 切至 j：Reach_i(Ω_i,切换时刻)⊂Ω_j','若不满足，需限制切换区或增加最短驻留时间'],note:'必须把偏置瞬态当作状态变化，不可只对两个稳态分别认证。'}]},
    'localization-3d-loss':{assumptions:'固定入射模式、测量孔径和频率；所有能流用同一入射功率归一化。',chain:[
      {title:'用 Poynting 积分建立功率账本',equations:['P_in=P_R,all+P_T,all+P_side+P_abs','R_all+T_all+L_side+A=1'],note:'样品漏边、端口遗漏会把散射错误算为吸收。'},
      {title:'分开相干与非相干强度',equations:['E=〈E〉+δE，〈δE〉=0','〈|E|²〉=|〈E〉|²+〈|δE|²〉'],note:'相干透射衰减不等于总透射功率损失。'},
      {title:'用时域空间分布减少混淆',equations:['〈r_⊥〉_I=∫r_⊥ I(r_⊥,t)d²r/∫I d²r','w²(t)=〈|r_⊥|²〉_I−|〈r_⊥〉_I|²'],note:'近似均匀吸收可能缩小幅值却不改变归一化横向形状；非均匀损耗则可能改变形状。'},
      {title:'给出最低证据链',equations:['比较多个厚度 L、随机实现及低损几何对照','同时测/算 R_all、T_all、L_side、A 和 w²(t)'],note:'只有功率衰减曲线不足以证明三维强局域化。'}]},
    'localization-3d-scaling':{assumptions:'固定纵横比、无序统计和外边界；g 必须来自所有传播透射本征通道。',chain:[
      {title:'对透射矩阵做奇异值分解',equations:['t=U diag(√τ₁,√τ₂,…) V†','g=Tr(t†t)=Σ_n τ_n'],note:'τ_n 是功率透射本征值，交叉极化和多模通道都应计入。'},
      {title:'定义尺寸标度',equations:['β(g)=d ln g/d ln L','β_eff=[ln g(L₂)−ln g(L₁)]/ln(L₂/L₁)'],note:'有限差分是估计量，需要尺寸和无序实现的置信区间。'},
      {title:'把吸收列为另一独立长度',equations:['L_a=吸收主导的特征衰减长度','若 L/L_a 不小，g 随 L 下降可能只来自耗散'],note:'无损单参数 β(g) 结论不能直接照搬到强耗散样本。'},
      {title:'做损耗受控的流向对比',equations:['保持随机几何，比较实测损耗模型与近无损数值对照','再用 R、A 和时域展宽核查同一候选临界区'],note:'有限样本给移动边界估计，不能等同无限体相变证明。'}]},
    'radome-batch-plan':{assumptions:'批次 b、位置 i、重复 j 已在采样方案预先定义；下面方差分解先假设随机效应独立。',chain:[
      {title:'分层记录每条材料测量',equations:['y_bij=μ+u_b+v_bi+ε_bij','E[u_b]=E[v_bi]=E[ε_bij]=0'],note:'必须记录温度、方向、频率、仪器、校准与试样几何；不同量纲的 y 分别建模。'},
      {title:'由独立方差求总散布',equations:['Var(y)=Var(u_b)+Var(v_bi)+Var(ε_bij)','σ_total²=σ_batch²+σ_position²+σ_repeat²'],note:'若位置、工艺或测量误差相关，还需加协方差项。'},
      {title:'把材料卡映射到成品试验',equations:['p_b={k_∥(T),k_⊥(T),ρc_p(T),α(T),R_K,ε*(f,T),…}','q_b=h(p_b,几何_b,边界_b)'],note:'见证件与成品曲率、层压及胶层差异必须另行核对。'},
      {title:'明确数据缺失状态',equations:['未测量的 p_b：标记“未测”，不以文献均值替代实测','同批验证残差 r_b=q_meas,b−h(p_b)'],note:'没有真实批次记录时只能公布数据结构和采样方法。'}]},
    'radome-batch-prediction':{assumptions:'批次间随机效应已用多个批次识别；局部线性传播只在足够小扰动时适用。',chain:[
      {title:'把总体与批次参数拆开',equations:['p_b=p_global+δ_b','E[δ_b]=0，Cov(δ_b)=Σ_batch'],note:'少数批次无法可靠估计尾部失效概率。'},
      {title:'局部线性化成品预测',equations:['q=h(p_b)，G_p=∂h/∂p|p̂','q≈h(p̂)+G_p(p_b−p̂)'],note:'温升、形变、复 S 和波束指标属于同一个正问题链。'},
      {title:'传播多级不确定度',equations:['δq≈G_p δp+ε_model+ε_measure','Cov(q)≈G_p Cov(p)G_pᵀ+Σ_model+Σ_measure'],note:'各误差相互相关时不能简单相加，应保留交叉协方差。'},
      {title:'使用留出整批检验',equations:['用训练批次估 p_global、Σ_batch','对未参与估计的批次核对实际 q 是否落入预先声明的预测区间'],note:'同一成品内部留点验证不能代表跨批预测。'}]},
    'surface-to-thermal':{assumptions:'片电导 Y_s 被动、峰值相量；热方程使用体积热容 ρc_p。',chain:[
      {title:'由片电流算每面积热源',equations:['J_s=Y_s E_t','q_s″=½Re(J_s·E_t*)=½Re(Y_s)|E_t|²'],note:'单位 W/m²；片阻模型可能随 T 与频率改变。'},
      {title:'将薄片热源映射到体网格',equations:['对跨片薄体积 V_cell：Q_cell=∫_S q_s″dS','q_v‴≈Q_cell/V_cell'],note:'积分后总功率必须守恒，不要同时使用片热源和体热源重复计入。'},
      {title:'求解瞬态热扩散',equations:['ρc_p ∂T/∂t=∇·(k̿∇T)+q_v‴','界面：ΔT=q_n″R_K'],note:'各向异性 k̿、散热边界和温度相关材料参数影响温度场。'},
      {title:'回代更新电磁参数',equations:['T→Y_s(T),ε(T),几何(T)→E_t(T)→q_s″(T)','重复直到能量和温度场变化满足预设收敛条件'],note:'强热反馈需要稳定性检查，迭代收敛不等于物理稳态唯一。'}]},
    'thermoelastic-radome':{assumptions:'小变形线弹性基线；曲面法线和相位在变形后重新计算。',chain:[
      {title:'由温升积分得到本征热应变',equations:['ε_th(T)=∫_(T₀)^T α(ϑ)dϑ·I','小温区常数 α：ε_th≈αΔT I'],note:'复合材料可能需要各向异性膨胀张量。'},
      {title:'机械平衡求位移场',equations:['ε(u)=½(∇u+∇uᵀ)','σ=C:[ε(u)−ε_th]','∇·σ+f=0，施加支撑与接缝边界'],note:'固定边界可把自由膨胀转成应力和曲率变化。'},
      {title:'更新电磁口径与透射',equations:['r′=r+u(r)，n′∝∂_u r′×∂_v r′','E_a(r′)=t(f,θ_local,T,几何′)E_feed(r′)'],note:'热致几何变化与材料 ε(T) 同时改变复透射。'},
      {title:'求远场并比较有无热载荷',equations:['E_far(ŝ)∝∫_A E_a(r′)e^{jkŝ·r′}dA′','Δφ(r)=arg t_hot(r)−arg t_ref(r)','比较插损、主瓣偏转、旁瓣和交叉极化'],note:'单纯最大温升不能替代罩后波束指标。'}]},
    'thermo-parameter-inference':{assumptions:'测量误差协方差 Σ_y 已标定；以下协方差逆式为局部线性高斯近似。',chain:[
      {title:'建立正问题和加权残差',equations:['y=h(p)+ε，Cov(ε)=Σ_y','r(p)=y−h(p)','χ²(p)=rᵀΣ_y⁻¹r'],note:'热边界、试样厚度与校准偏差也应进入 p 或误差模型。'},
      {title:'在估计点线性化',equations:['h(p̂+δp)≈h(p̂)+Jδp','J_ij=∂h_i/∂p_j'],note:'J 的列若近线性相关，温升曲线可能不能区分导热率与界面热阻。'},
      {title:'从法方程得局部协方差',equations:['δχ² 的二次项≈δpᵀJᵀΣ_y⁻¹Jδp','Cov(p)≈(JᵀΣ_y⁻¹J)⁻¹'],note:'只在满秩且模型误差可忽略时可用；近奇异时需要额外测量或先验。'},
      {title:'传播到雷达罩指标',equations:['q=g(p)，G=∂g/∂p','Cov(q)≈G Cov(p)Gᵀ'],note:'对阈值、极端温度或非线性失效，应使用重采样或蒙特卡洛。'}]}
  });
})();
