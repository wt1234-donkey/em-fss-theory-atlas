(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'nonlinear-array-periodic':{assumptions:'具体有源单元和耦合已写成连续可微状态方程 ẋ=F(x,t)，驱动周期 T_d；只判断指定周期解的局部稳定。',chain:[
      {title:'先求与驱动同周期的状态',equations:['F(x,t+T_d)=F(x,t)','寻找 x_p(t+T_d)=x_p(t)'],note:'谐波平衡或射频瞬态可求候选，但需对截断与器件记忆收敛核查。'},
      {title:'沿周期轨道线性化',equations:['x=x_p+δx','δẋ=A(t)δx+O(|δx|²)，A(t)=∂F/∂x|_(x_p,t)'],note:'只在轨道附近的小扰动近似有效。'},
      {title:'积分变分方程一个周期',equations:['Φ̇(t)=A(t)Φ(t)，Φ(0)=I','δx(T_d)=Φ(T_d)δx(0)'],note:'Φ(T_d) 是单周期映射的线性近似。'},
      {title:'由 Floquet 乘子检验局部稳定',equations:['μ_i=eig Φ(T_d)','外驱固定周期且所有 |μ_i|<1 ⇒ 该周期解局部渐近稳定'],note:'自激自治周期轨道有一个中性相位乘子；|μ|<1 也不证明大扰动全局稳定。'}]},
    'localization-diagnostics':{assumptions:'有限开放样本的横向尺寸和开放端口数 N 明确；多实现、多尺寸，并分别报告真实耗散。',chain:[
      {title:'先构造完整透射矩阵',equations:['b_trans=t a_in','g(L)=Tr(t†t)=Σ_(n=1)^N τ_n'],note:'τ_n 为功率透射本征值，遗漏交叉极化/高阶模会低估 g。'},
      {title:'由不同样本尺寸估计标度',equations:['β(g)=d ln g/d ln L','β_eff=[ln g(L₂)−ln g(L₁)]/ln(L₂/L₁)'],note:'固定纵横比、无序统计和边界耦合，报告多个实现的分布。'},
      {title:'建立反射、透射、吸收账本',equations:['R_all+T_all+L_side+A=1','A=P_abs/P_in'],note:'镜面相干透射降低也可能来自漫散射，不能代替总 T。'},
      {title:'进行低损对照',equations:['保持随机几何，比较实测材料损耗与近无损模型的 g(L)','若 L/L_a 不小，β_eff 的下降可能被吸收长度 L_a 主导'],note:'单个深 S₂₁ 谷值不证明强局域化。'}]},
    'mom-efie':{assumptions:'理想导体表面、已知背景格林函数、单频线性问题；选测试函数 w_m 和基函数 f_n。',chain:[
      {title:'由 PEC 切向边界建立积分方程',equations:['n×(E_inc+E_scat[J_s])=0','n×E_scat[J_s]=−n×E_inc'],note:'散射场算子由自由空间或分层背景格林函数决定。'},
      {title:'用有限基函数表示未知电流',equations:['J_s(r)≈Σ_n I_n f_n(r)','E_scat[J_s]≈Σ_n I_n E_scat[f_n]'],note:'基函数需兼顾网格连续性和电荷守恒。'},
      {title:'对每个测试函数投影',equations:['Σ_n I_n 〈w_m,−E_scat[f_n]〉=〈w_m,E_inc〉','定义 Z_mn=〈w_m,−E_scat[f_n]〉，V_m=〈w_m,E_inc〉'],note:'符号由 Z 的定义固定；另一教材若将负号放入 V，矩阵元素也会改变。'},
      {title:'求矩阵解并核查',equations:['Z I=V','残差 r=Z I−V，且网格加密时目标 S 参数应收敛'],note:'介质层需相应多层格林函数或耦合表面/体积分方程。'}]},
    'fem-pml':{assumptions:'频域 e^{+jωt}，线性介质；电场向量弱式用合适 H(curl) 边元，PML 是坐标拉伸实现。',chain:[
      {title:'从两条旋度方程消去 H',equations:['∇×E=−jωμH ⇒ H=−(jω)⁻¹μ⁻¹∇×E','∇×H=J+jωεE ⇒ ∇×μ⁻¹∇×E−ω²εE=−jωJ'],note:'源号来自时间因子，不能从采用 e^{−jωt} 的教材直接复制。'},
      {title:'乘测试函数并分部积分',equations:['∫_Ω v·[∇×μ⁻¹∇×E−ω²εE]dΩ=−jω∫_Ωv·JdΩ','∫_Ω(∇×v)·μ⁻¹(∇×E)dΩ−ω²∫_Ωv·εE dΩ=−jω∫_Ωv·JdΩ+边界通量'],note:'PEC 给切向 E=0；自然/端口边界项按具体条件保留。'},
      {title:'用矢量边元离散',equations:['E_h=Σ_n e_n N_n','K_mn=∫(∇×N_m)·μ⁻¹(∇×N_n)dΩ−ω²∫N_m·εN_n dΩ','Σ_nK_mn e_n=f_m'],note:'节点标量基通常不能正确表示一般带旋度电场。'},
      {title:'在外侧加 PML 并做收敛对照',equations:['复坐标拉伸 x̃=∫s_x(x)dx，使外行波在 PML 内衰减','比较不同 PML 厚度、位置、网格的 S 和能量账本'],note:'PML 不应被当作器件材料吸收。'}]},
    'fdtd-cfl':{assumptions:'无损均匀 Yee 网格基线；各向同性波速 v，三维正交网格。色散材料和非均匀算法需重新检验。',chain:[
      {title:'在错位网格上交替更新时间与空间',equations:['∇×E=−μ∂_tH ⇒ H^(n+1/2)=H^(n−1/2)−(Δt/μ)curl_h E^n','∇×H=ε∂_tE ⇒ E^(n+1)=E^n+(Δt/ε)curl_h H^(n+1/2)'],note:'E 与 H 的时间相差半步，空间分量也按 Yee 单元错位。'},
      {title:'用离散平面波代入更新式',equations:['E^n_i∝exp[j(nωΔt−i k_xΔx−…)]','sin²(ωΔt/2)=v²Δt²Σ_(a=x,y,z) sin²(k_aΔa/2)/Δa²'],note:'符号可随波空间指数约定变化，但平方形式的稳定条件不变。'},
      {title:'令右侧最大值不超过一',equations:['sin²(k_aΔa/2)≤1','v²Δt²(Δx⁻²+Δy⁻²+Δz⁻²)≤1','Δt≤[v√(Δx⁻²+Δy⁻²+Δz⁻²)]⁻¹'],note:'这保证该基线离散波不出现由更新式本身引起的指数增长。'},
      {title:'另做精度与边界检验',equations:['数值色散由上面的 sin² 色散式决定，通常 k_num≠ω/v','网格加密并分别检查 S(f)、共振频率和能量守恒'],note:'满足 CFL 并不保证细金属缝、ITO 阻值或高阶 Floquet 模得到足够精度。'}]},
    measurement:{assumptions:'线性自由空间两端口测量，基线与试样频点及参考面一致；示意采用相干复 S 参数。',chain:[
      {title:'把仪器与环境响应分开',equations:['S_raw,sample(f)=G(f)t_sample(f)+L(f)','S_raw,ref(f)=G(f)t_ref(f)+L(f)'],note:'G 包含天线和链路响应，L 是可由背景测量估计的泄漏/串扰项。'},
      {title:'用背景与参考做简化校准',equations:['S_bg≈L，t_ref≈1（同一去嵌参考面）','t_sample≈[S_raw,sample−S_bg]/[S_raw,ref−S_bg]'],note:'仅在模型和几何确实相同的情形下成立；真实系统可能需要 TRL、多标准或时域门控。'},
      {title:'将幅相变成指标',equations:['IL_dB=−20log₁₀|t_sample|','φ=unwrap arg(t_sample)，τ_g=−dφ/dω'],note:'相位需统一参考面和空气路径，否则不能直接归因于罩体。'},
      {title:'把误差传播到结论',equations:['y=f(x)，小扰动 δy≈J_f δx','Cov(y)≈J_f Cov(x)J_fᵀ'],note:'位置、入射角、极化、重复装夹和校准的不确定度都需记录。'}]},
    robustness:{assumptions:'设计 x 和制造/材料扰动 ξ 的集合 U 明确；性能约束 g(x,ξ)≤0。',chain:[
      {title:'把名义设计改为扰动族',equations:['g_nom(x)=g(x,ξ₀)','制造后应检查 g(x,ξ) 对 ξ∈U 的变化'],note:'误差来源可含缝宽、层间错位、片阻、介电参数与曲率。'},
      {title:'写区间最坏情形约束',equations:['g_wc(x)=max_(ξ∈U)g(x,ξ)','鲁棒合格当 g_wc(x)≤0'],note:'若 U 无界或被低估，结论没有工程意义。'},
      {title:'另一种是概率合格率',equations:['ξ∼p(ξ)','Pr_ξ[g(x,ξ)≤0]≥1−α'],note:'概率要求需经批次统计估 p；不能把少量蒙特卡洛无失败等同于任意高可靠度。'},
      {title:'给出线性敏感度快速筛查',equations:['g(x,ξ₀+δξ)≈g(x,ξ₀)+∇_ξg·δξ','|δξ_i|≤Δ_i ⇒ g_wc≈g_nom+Σ_i|∂g/∂ξ_i|Δ_i'],note:'最后一式是局部线性盒约束近似；强非线性或模式跳变时需全波重算。'}]},
    'floquet-checklist':{assumptions:'双周期 p_x、p_y 的无限单元，外部两侧各有均匀端口区域；每一频率与角度单独核对开放模。',chain:[
      {title:'由入射角生成切向波矢',equations:['k_x0=k₀sinθcosφ，k_y0=k₀sinθsinφ','k_x,m=k_x0+2πm/p_x，k_y,n=k_y0+2πn/p_y'],note:'Bloch 侧边相位应与这里的 k_t 和软件 e^{±jωt} 约定一致。'},
      {title:'逐侧判断衍射级次',equations:['k_z,mn²=k_side²−k_x,m²−k_y,n²','k_z,mn²≥0 的级次为传播模；两侧介质各自计算'],note:'在截止附近改变端口模式数可能引起伪不连续。'},
      {title:'按端口功率归一化',equations:['R_all=Σ_反射开放 p |S_pq|²','T_all=Σ_透射开放 p |S_pq|²'],note:'要核对端口 TE/TM 方向、交叉极化和负 z 行波的端口编号。'},
      {title:'闭合功率并检查网格与空间',equations:['A=1−R_all−T_all','P_material≈½∫_损耗域 Re(J·E*)dV+½∫_片 Re(J_s·E_t*)dS'],note:'数值吸收、PML 距离和端口高度收敛后再比较材料损耗。'}]}
  });
})();
