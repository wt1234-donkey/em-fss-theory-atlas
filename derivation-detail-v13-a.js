(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'cold-plasma':{assumptions:'均匀、无磁、固定离子背景和冷电子流体；有效动量碰撞率 ν 为常数，e^{+jωt}。',chain:[
      {title:'从电子动量方程开始',equations:['m_e(∂_t+ν)u_e=q_e E，q_e=−e','频域：m_e(ν+jω)u_e=−eE ⇒ u_e=−eE/[m_e(ν+jω)]'],note:'忽略压强梯度和空间色散，因此不是 Landau 阻尼模型。'},
      {title:'由速度求电流和电导率',equations:['J=n_e q_e u_e=−n_e e u_e','σ(ω)=J/E=n_e e²/[m_e(ν+jω)]'],note:'两个负号相乘后电导的实部非负。'},
      {title:'将传导电流并入复位移项',equations:['∇×H=J+jωε₀E=jωε₀[1+σ/(jωε₀)]E','ω_p²=n_e e²/(m_e ε₀)','ε_r(ω)=1−ω_p²/[ω(ω−jν)]'],note:'最后一步用 jω(ν+jω)=−ω(ω−jν)；损耗符号依赖时间约定。'},
      {title:'检查无碰撞传播极限',equations:['ν→0：ε_r=1−ω_p²/ω²','横波 k²=ω²μ₀ε₀ε_r；ω<ω_p 时 k²<0'],note:'截止只对该无限均匀冷模型；有限厚度、磁化和碰撞都会改变实测透射。'}]},
    'vlasov-moments':{assumptions:'无碰撞 Vlasov 方程；f_s 的速度尾部足够快使速度空间分部积分的边界项消失。',chain:[
      {title:'定义分布的前三个速度矩',equations:['n_s=∫f_s d³v，n_s u_s=∫v f_s d³v','P_s=m_s∫(v−u_s)(v−u_s)f_s d³v'],note:'P_s 是压强张量；各向同性标量压强需要额外假设。'},
      {title:'对 Vlasov 方程作零阶积分',equations:['∂_t f_s+v·∇f_s+(q_s/m_s)(E+v×B)·∇_v f_s=0','∫d³v：∂_t n_s+∇·(n_su_s)=0'],note:'速度导数项分部积分后为零，洛伦兹速度空间流无散度。'},
      {title:'乘 m_sv 后作一阶积分',equations:['∂_t(m_sn_su_s)+∇·[m_s∫vv f_s d³v]=q_sn_s(E+u_s×B)','m_s∫vv f_s d³v=m_sn_su_su_s+P_s'],note:'动量通量包含对流与热运动两部分。'},
      {title:'用连续式化为流体形式',equations:['m_sn_s(∂_t+u_s·∇)u_s=q_sn_s(E+u_s×B)−∇·P_s','还需二阶矩方程或本构闭合 P_s'],note:'忽略 P_s 得冷流体，但不能把冷流体当作 Vlasov 的一般精确解。'}]},
    'collision-kinetics':{assumptions:'空间均匀小信号 Drude 极限只在最后两步使用；更一般的碰撞算子需守恒矩检验。',chain:[
      {title:'在无碰撞输运方程右侧加碰撞项',equations:['∂_t f_s+v·∇_r f_s+(q_s/m_s)(E+v×B)·∇_v f_s=Σ_t C_st[f_s,f_t]','碰撞使分布偏离自由流线，不自动等于一个常数 ν'],note:'库仑碰撞的速度依赖和物种耦合不能由单一 Drude ν 完整表示。'},
      {title:'检查粒子数与成对动量',equations:['∫C_st d³v=0（不发生反应时各物种粒子数守恒）','R_st=∫m_s v C_st d³v，R_st+R_ts=0'],note:'求和所有物种的动量矩时内部碰撞交换抵消。'},
      {title:'引入静止背景的动量松弛近似',equations:['R_s≈−m_s n_sν_s u_s','m_s(∂_t+ν_s)u_s=q_sE（均匀、无磁、忽略压强）'],note:'背景吸收反向动量；这不是闭合多物种动量守恒方程。'},
      {title:'频域求 Drude 电导并核对极限',equations:['m_s(ν_s+jω)u_s=q_sE','J_s=n_sq_su_s=[n_sq_s²/(m_s(ν_s+jω))]E','ω→0：σ_dc=n_sq_s²/(m_sν_s)'],note:'ν_s 也许随温度、密度和速度改变；测量频带外推需谨慎。'}]},
    'landau-response':{assumptions:'一维均匀、无磁、无碰撞的线性静电波；采用 e^{+jωt−jkx}，因果轮廓由初值问题规定。',chain:[
      {title:'将平衡态与小扰动分开',equations:['f(v,x,t)=F₀(v)+f₁(v)e^{jωt−jkx}','E(x,t)=E₁e^{jωt−jkx}'],note:'平衡分布 F₀ 一开始可以任意；后面代入 Maxwell 分布才得到标准 Z 函数。'},
      {title:'线性化 Vlasov 方程并解 f₁',equations:['j(ω−kv)f₁+(q/m)E₁∂_vF₀=0','f₁=−(qE₁/m)∂_vF₀/[j(ω−kv)]'],note:'分母 ω−kv 在相速度 v=ω/k 附近产生共振。'},
      {title:'代入 Poisson 方程消去 E₁',equations:['−jkE₁=(q/ε₀)∫_C f₁dv','ε_L(ω,k)=1−q²/(ε₀mk²)∫_C [∂_vF₀/(v−ω/k)]dv','非零 E₁ 要求 ε_L(ω,k)=0'],note:'积分的因果解析延拓必须与 e^{+jωt} 约定一致；直接按普通实积分会遗漏极点贡献。'},
      {title:'用 Maxwell 分布得到熟知形式',equations:['F₀=n/(√π v_T)exp(−v²/v_T²)，v_T=√(2k_BT/m)','ζ=ω/(kv_T)，λ_D²=ε₀k_BT/(nq²)','ε_L=1+[1+ζZ(ζ)]/(k²λ_D²)'],note:'Z 的定义包含因果轮廓；根的虚部和衰减符号要按时间因子解释。'}]},
    'nonmaxwell-response':{assumptions:'一维无磁、均匀、无碰撞静电扰动；F₀s 分别归一化到 n_s，采用因果初值轮廓。',chain:[
      {title:'为每种物种线性化',equations:['f_s=F₀s(v)+f₁s(v)e^{jωt−jkx}','f₁s=−(q_sE₁/m_s)F₀s′/[j(ω−kv)]'],note:'不能把任意 κ、双峰或束流分布代入 Maxwell 专用 Z 函数。'},
      {title:'把所有物种的扰动电荷相加',equations:['ρ₁=Σ_s q_s∫_C f₁s dv','−jkE₁=ρ₁/ε₀'],note:'离子若可动也贡献响应；固定离子只适合指定时间尺度。'},
      {title:'得到一般纵向色散函数',equations:['ε_L(ω,k)=1−Σ_s q_s²/(ε₀m_sk²)∫_C F₀s′(v)/(v−ω/k)dv','ε_L(ω,k)=0 决定复根 ω(k)'],note:'轮廓不能由实轴上的“主值”单独替代。'},
      {title:'核对共振斜率与稳定性',equations:['v_φ=Reω/k；共振项由 F₀s′(v_φ) 参与','e^{+jωt}：若 Imω>0 则 e^{−Imω t} 衰减；若 Imω<0 则增长'],note:'局部斜率提示能量交换方向；完整不稳定性仍需解全色散函数并检查模态分支。'}]},
    'photon-detection':{assumptions:'相干态或等效 Poisson 光子流；独立探测、恒定效率 η_d、背景暗计数均值 b，无死时间。',chain:[
      {title:'由功率得到时间窗内平均光子数',equations:['单光子能量 E_γ=ℏω','μ=PΔt/(ℏω)'],note:'P 是入射到探测器有效模式的功率，而非整个系统输入功率。'},
      {title:'写入射数的生成函数',equations:['N_in∼Poisson(μ)，G_in(z)=exp[μ(z−1)]','每个光子独立保留概率 η_d ⇒ z→1−η_d+η_dz'],note:'Poisson thinning 保留统计形式。'},
      {title:'加入探测效率与暗计数',equations:['G_sig(z)=exp[η_d μ(z−1)]','G_dark(z)=exp[b(z−1)]','G_tot=G_sigG_dark=exp[(η_d μ+b)(z−1)]'],note:'独立暗计数均值相加；后脉冲、门限和饱和会破坏此简单模型。'},
      {title:'由生成函数求均值和方差',equations:['〈N〉=G′(1)=η_d μ+b','Var(N)=G″(1)+G′(1)−G′(1)²=η_d μ+b'],note:'热态、压缩态和相关探测计数可能不服从该 Poisson 方差。'}]},
    'rydberg-rf-sensing':{assumptions:'孤立两 Rydberg 能级、电偶极近似、近共振旋转波近似；Ω 定义为角频率。',chain:[
      {title:'写电偶极相互作用',equations:['H_int(t)=−d·E_RF cos(ω_RF t)','在 |a〉、|b〉 子空间定义 d_ab=〈a|d|b〉'],note:'射频电场偏振方向 ê 决定投影 d_ab·ê。'},
      {title:'旋转坐标下保留慢变化项',equations:['Δ=ω_RF−ω_ab，Ω_RF=|d_ab·E_RF|/ℏ','H_rot=(ℏ/2)[−Δ,Ω_RF;Ω_RF,Δ]（选定零能量与相位）'],note:'若采用复振幅或 RMS 电场定义，Ω 的倍数会改变。'},
      {title:'解二能级本征分裂',equations:['det(H_rot−λI)=λ²−(ℏ²/4)(Δ²+Ω_RF²)=0','λ_±=±(ℏ/2)√(Δ²+Ω_RF²)','共振 Δ=0：λ_+−λ_−=ℏΩ_RF'],note:'观察到的 EIT 光谱峰间隔还受光学读出和 Doppler 映射影响。'},
      {title:'由已校准分裂反求场幅',equations:['E_RF=ℏΩ_RF/|d_ab·ê|','对失谐：Ω_RF=√[(ΔE/ℏ)²−Δ²]'],note:'先量化跃迁偶极矩、失谐和光谱峰到原子能级分裂的转换，才能给绝对场强。'}]},
    'quantum-readout-chain':{assumptions:'线性单正交量读出、独立环境噪声；真空方差依所声明正交量约定为 1/2。',chain:[
      {title:'以虚拟分束器描述探测损失',equations:['X_η=√η X_in+√(1−η)X_env','若独立且均值已减：V_η=ηV_in+(1−η)V_env'],note:'η 包含指定链路的总传输与量子效率，不能与放大器内部噪声混淆。'},
      {title:'加入探测链输出噪声',equations:['X_out=X_η+n_add，Cov(X_η,n_add)=0','V_out=ηV_in+(1−η)V_env+V_add'],note:'若电子噪声与输入相关，还需交叉协方差。'},
      {title:'校准到输入平面',equations:['V_out/η=V_in+[(1−η)V_env+V_add]/η','V_eq=[(1−η)V_env+V_add]/η'],note:'输入等效噪声随着 η 降低放大；报告使用的单位和参考平面。'},
      {title:'用参考态反验效率',equations:['已知 V_in,ref 时：V_out,ref=ηV_in,ref+(1−η)V_env+V_add','用多种参考态分离斜率 η 与截距 (1−η)V_env+V_add'],note:'单一参考态一般不足以独立分辨效率和附加噪声。'}]}
  });
})();
