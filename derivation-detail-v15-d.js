(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'gyrotropic-bias':{assumptions:'均匀旋磁介质，偏置沿 +z，传播也沿 +z；此处用电介质张量示例并采用 e^{+jωt}。',chain:[
      {title:'写偏置诱导的横向本构',equations:['D=ε·E，ε_tens=[ε_t,jg,0;−jg,ε_t,0;0,0,ε_z]','g(B₀)=−g(−B₀)'],note:'介质物理模型决定 g 的符号；旋磁铁氧体也可由 μ 张量而非 ε 张量描述。'},
      {title:'取圆极化本征矢',equations:['e_±=(x̂±jŷ)/√2','ε_tens e_±=(ε_t∓g)e_±'],note:'手性标签随传播方向、观察方向定义而变；此处严格按给出的基底。'},
      {title:'求两本征传播常数',equations:['k_±²=ω²μ(ε_t∓g)','E(z)=E_+e^{−jk_+z}+E_-e^{−jk_-z}'],note:'损耗介质取被动衰减分支；线偏振可分解为这两个圆模。'},
      {title:'由相位差得到偏转并检查非互易',equations:['Δφ=(Re k_+−Re k_-)L','线偏振旋转量的大小 |θ_F|≈|Δφ|/2'],note:'反向传播与反偏置要重新定义端口极化；非互易不能仅用两条同向相位曲线证明。'}]},
    'nonlinear-polarization':{assumptions:'弱非线性、局域标量 χ² 基线，单频输入实场 E=E₀cosωt；忽略泵耗尽。',chain:[
      {title:'展开极化中的二阶项',equations:['P=ε₀(χ^(1)E+χ^(2)E²+…)','E²=E₀²[1+cos(2ωt)]/2'],note:'有中心反演对称的体介质常无电偶极二阶响应；界面可例外。'},
      {title:'识别直流和二次谐波源',equations:['P^(2)(0)=ε₀χ^(2)E₀²/2','P^(2)(2ω)=ε₀χ^(2)E₀²/2（实余弦幅度）'],note:'若使用复振幅定义，数值系数需与正负频率展开配套。'},
      {title:'求传播中的相位累加',equations:['Δk=k_(2ω)−2k_ω','E_(2ω)(L)∝∫₀^L e^{−jΔkz}dz=L e^{−jΔkL/2}sinc(ΔkL/2)'],note:'模式重叠、边界和损耗另乘系数；相位匹配 Δk≈0 才有相干平方增长。'},
      {title:'给出功率与设计边界',equations:['P_(2ω)∝|E_(2ω)|²∝L²sinc²(ΔkL/2)','能量账本含泵浦与所有产生的频率端口'],note:'非线性 FSS 的谐波不能只用同频 S₁₁、S₂₁ 计算吸收。'}]},
    'hertz-nearfar':{assumptions:'自由空间短电偶极子，Iℓ 为均匀电流矩、ℓ≪λ；e^{+jωt}。',chain:[
      {title:'由外向 Green 函数求矢势',equations:['G(R)=e^{−jkR}/(4πR)','A_z(r)=μ₀Iℓ G(r,0)'],note:'短偶极近似把电流沿线积分为 Iℓ。'},
      {title:'由势恢复电磁场',equations:['H=μ₀⁻¹∇×A，E=−jωA−∇φ','∇·A+jωμ₀ε₀φ=0'],note:'φ 的梯度产生近场项；只计算 −jωA 会遗漏纵向电场。'},
      {title:'抽取远场主项',equations:['E_θ≈jη₀kIℓ sinθ·e^{−jkr}/(4πr)','H_φ≈E_θ/η₀'],note:'电、磁远场相位和比值可作为全波电流结果的检查。'},
      {title:'积分辐射功率与分区尺度',equations:['P_rad=η₀k²|Iℓ|²/(12π)','R_rad=2P_rad/|I|²=η₀(kℓ)²/(6π)','近场另含 1/r² 与 1/r³ 项'],note:'电流按峰值相量；加载端电流非均匀时应积分真实 J。'}]},
    'multipole-radiation':{assumptions:'局域源尺寸 a≪λ、满足电荷守恒；以原点选定的电流/电荷分布展开。',chain:[
      {title:'展开远场相位因子',equations:['e^{+jk r̂·r′}=1+jk r̂·r′+O[(ka)²]','A_far∝e^{−jkr}/r ∫J(r′)e^{+jk r̂·r′}dV′'],note:'展开小参数是 ka，非单纯几何尺寸 a。'},
      {title:'由连续方程定义低阶矩',equations:['jωρ+∇·J=0','p=∫rρ dV=(1/jω)∫J dV','m=½∫r×J dV'],note:'积分分部假定局域源在边界消失。'},
      {title:'识别更高阶辐射',equations:['Q_ij=∫(3r_i r_j−r²δ_ij)ρ dV','远场幅度按电偶极、磁偶极、电四极等矩排列'],note:'高阶项的物理分解依赖原点；完整可观测远场不依赖原点。'},
      {title:'检查超表面单元的模态解释',equations:['P_rad∝∫|F(r̂)|²dΩ','比较 p、m、Q 的幅相与全波远场'],note:'强耦合周期阵列还要计入晶格和基板响应，不能把孤立单元矩直接当阵列透射。'}]},
    'photonic-bands':{assumptions:'无损、非磁性、空间周期 ε_r(r+a)=ε_r(r)；频率域 Maxwell 本征问题。',chain:[
      {title:'从 Maxwell 构造磁场本征算子',equations:['∇×E=−jωμ₀H，∇×H=jωε₀ε_r E','∇×[ε_r⁻¹(r)∇×H]=(ω/c)²H'],note:'无源且 ε_r>0 时可在合适函数空间求实本征频率。'},
      {title:'使用 Bloch 条件分离晶格相位',equations:['H_k(r)=e^{−jk·r}u_k(r)','u_k(r+a)=u_k(r)'],note:'这里与全站 e^{−jk·r} 传播因子一致。'},
      {title:'代回周期本征值方程',equations:['[(∇−jk)×ε_r⁻¹(r)(∇−jk)×]u_k=(ω_n(k)/c)²u_k','k 取第一 Brillouin 区'],note:'要同时施加 ∇·H=0，剔除数值纵向伪模。'},
      {title:'区分能带间隙与表面阻带',equations:['带隙：给定 k 路径或全区间无相应实传播模','有限 FSS 阻带：T_all(ω,θ,pol) 低'],note:'有限层反射阻带不能自动称为完整三维光子带隙。'}]},
    'thermal-kirchhoff':{assumptions:'热平衡、线性被动且互易，逐频率、方向、极化模式比较；环境与物体同温基线。',chain:[
      {title:'按单个模式定义吸收率',equations:['α_m(ν)=P_abs,m/P_inc,m','α_m=1−Σ_(全部输出 n)|S_nm|²'],note:'功率归一化并包含全部衍射及交叉极化输出通道。'},
      {title:'用热平衡的详细平衡关系',equations:['ε_m(ν)=α_(time-reversed m)(ν)','互易且端口配对一致时，定向发射率与相应定向吸收率相等'],note:'不平衡驱动、主动器件及非互易系统不能直接套同一方向的简式。'},
      {title:'乘单极化黑体谱得到热发射',equations:['B_ν,pol(T)=hν³/[c²(e^{hν/(k_BT)}−1)]','L_ν,m(T)=ε_m(ν)B_ν,pol(T)'],note:'每频率每立体角的谱辐亮度按单极化计；两正交极化相加才得到通常的 2hν³/c² 系数。'},
      {title:'在微波极限取近似',equations:['hν≪k_BT ⇒ B_ν,pol(T)≈k_BTν²/c²','发射同时增加接收系统等效噪声温度'],note:'热设计需要实际温度场及视场，不能只用室温常数替代工作状态。'}]},
    'dispersion-map':{assumptions:'二维周期、给定外部介质 k(ω) 和面内波矢 k_t；可有基板导模。',chain:[
      {title:'从晶格求所有空间谐波',equations:['G_mn=(2πm/p_x)x̂+(2πn/p_y)ŷ','k_t,mn=k_t+G_mn'],note:'m=n=0 为入射同阶通道。'},
      {title:'寻找辐射通道开启边界',equations:['k_z,mn²=k²(ω)−|k_t,mn|²','k_z,mn=0 为 Rayleigh 阈值'],note:'阈值是端口改变，不一定是表面本征模。'},
      {title:'寻找导模相位匹配',equations:['β_g(ω)≈|k_t+G_mn|','D_mode(ω,k_t)=0 为导模/表面模的本征条件'],note:'β_g 需由真实多层基板的色散方程求得。'},
      {title:'把两类曲线与实测叠加',equations:['画 ω_R(k_t)、ω_mode(k_t) 及 |S₂₁(ω,k_t)|','同时比较表面电流、局域场和开放端口总功率'],note:'仅凭透射谱中的一个峰谷，无法唯一判定 Rayleigh 异常或导模共振。'}]},
    'rayleigh-surface':{assumptions:'无限周期表面及可能存在导波的分层基板；线性时不变，入射切向波矢 k_t。',chain:[
      {title:'求周期模的纵向传播常数',equations:['k_t,mn=k_t+G_mn','k_z,mn=√[k²−|k_t,mn|²]'],note:'根选外向辐射/被动衰减分支。'},
      {title:'区分开启点与真正极点',equations:['Rayleigh 阈值：k_z,mn=0','共振极点：D(ω,k_t)=0（相应散射算子的分母）'],note:'分支点引起谱线突变，极点表示可激励本征态，两者并不等价。'},
      {title:'用层状基板给出可算分母示例',equations:['D_slab=1−r_top r_bottom e^{−2jk_zd}','D_slab≈0 时内部多次反射增强'],note:'这是单模层状示例；周期结构一般需要耦合模矩阵的行列式。'},
      {title:'以角度与场型核对归属',equations:['改变 k_t，比较异常轨迹与 k_z,mn=0','同时比较 |E_near|、表面电流和 R_all+T_all+A'],note:'高阶端口开启后只看零阶 S₂₁ 会把功率再分配误写成吸收。'}]}
  });
})();
