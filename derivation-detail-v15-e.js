(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'equivalence-huygens':{assumptions:'包围源的闭合面 S，法向 n 指向保留的外部区域；面上已知原问题的切向 E、H。',chain:[
      {title:'由边界场构造等效片源',equations:['J_eq=n×H_t','M_eq=−n×E_t'],note:'法向与等效的外部/内部区域一旦改变，符号也要随之改变。'},
      {title:'以 Love 等效替换内部',equations:['在 S 外令 E_eq=E_original，H_eq=H_original','在 S 内令 E_eq=0，H_eq=0'],note:'跨面场跃迁由 J_eq、M_eq 提供；外部边界场因此保持不变。'},
      {title:'把面流传播到观察点',equations:['E_out(r)=∫_S [G_EJ(r,r′)·J_eq(r′)+G_EM(r,r′)·M_eq(r′)]dS′','H_out 用对应的磁场 Green 算子求取'],note:'两种等效流都要计入，除非额外边界条件允许消去其中一个。'},
      {title:'连接到有限孔径与罩体',equations:['T_local(r′) 将罩前切向场映射为罩后场','由罩后 E_t,H_t 求 J_eq,M_eq 再积分远场'],note:'局部片响应和有限罩体边缘的近场耦合仍须另行验证。'}]},
    'fresnel-fraunhofer':{assumptions:'均匀标量介质、孔径横向尺度 D，传播距离 z，傍轴且源与观测面平行。',chain:[
      {title:'展开孔径到观察点的距离',equations:['R=√[z²+|ρ−ρ′|²]','R≈z+|ρ−ρ′|²/(2z)−|ρ−ρ′|⁴/(8z³)+…'],note:'振幅分母先取 R≈z，保留相位项的阶数决定近远场模型。'},
      {title:'保留二次相位得到 Fresnel 积分',equations:['U(ρ,z)∝e^{−jkz}/z ∫_A U₀(ρ′)e^{−jk|ρ−ρ′|²/(2z)}d²ρ′','Fresnel 数 N_F=D²/(λz)'],note:'仍要求傍轴与被略去的四次相位足够小。'},
      {title:'远场把孔径二次项略去',equations:['|ρ−ρ′|²=|ρ|²−2ρ·ρ′+|ρ′|²','若 kD²/(2z)≪1，则 U(ρ,z)∝∫_A U₀(ρ′)e^{+jkρ·ρ′/z}d²ρ′'],note:'与远场方向图的孔径傅里叶变换一致。'},
      {title:'给出工程检查距离',equations:['常用 Fraunhofer 判据 z≳2D²/λ（约定相位容差）','对罩体有限开口比较近场扫描与远场变换'],note:'判据不是数学硬边界，实际精度取决于口径、相位误差和测量动态范围。'}]},
    'dyadic-green':{assumptions:'均匀、各向同性背景；电流源 J，时间相量 e^{+jωt}，外向辐射条件。',chain:[
      {title:'从 Maxwell 构建电场算子',equations:['∇×E=−jωμH，∇×H=J+jωεE','L_E E≡(∇×∇×−k²I)E=−jωμJ'],note:'k²=ω²με；导体和介质界面要另加对应边界条件。'},
      {title:'定义并矢 Green 函数',equations:['L_E G̿_E(r,r′)=Iδ(r−r′)','g(R)=e^{−jkR}/(4πR)，G̿_E=(I+∇∇/k²)g'],note:'在源点奇异项按分布处理，不能只用 R>0 的导数验证。'},
      {title:'把电流卷积成电场',equations:['E(r)=−jωμ∫G̿_E(r,r′)·J(r′)dV′','薄片 J(r)=J_s(r_t)δ(z) 时体积分转为面积分'],note:'标量 g 乘 J 仅给矢势，纵向修正由 ∇∇/k² 项产生。'},
      {title:'在远区取得横向投影',equations:['G̿_E→(I−r̂r̂)e^{−jkr}e^{+jk r̂·r′}/(4πr)','E_far⊥r̂'],note:'源附近需要全并矢核；远场投影与偶极、孔径方向图一致。'}]},
    bianisotropy:{assumptions:'局域、线性、时不变媒质；采用 D=εE+ξH、B=ζE+μH 的张量定义。',chain:[
      {title:'把交叉本构代入平面波 Maxwell 式',equations:['k×E=ω(ζE+μH)','k×H=−ω(εE+ξH)'],note:'平面波取 e^{jωt−jk·r}，张量排列与单位必须固定。'},
      {title:'合并成六维本征系统',equations:['[k×−ωζ,−ωμ;ωε,k×+ωξ][E,H]ᵀ=0','行列式为零给允许的 k、ω 与本征极化'],note:'单一标量 ε_eff 无法表示磁电交叉耦合。'},
      {title:'以反应互易式约束材料',equations:['互易局域媒质：εᵀ=ε，μᵀ=μ，ξᵀ=−ζ','非互易偏置或时变时这些关系可失效'],note:'这是指定本构定义下的条件；S 参数仍须按配对端口基底检验。'},
      {title:'映射到超表面双极化设计',equations:['[P_t,M_t]ᵀ=χ̿ [E_av,H_av]ᵀ','计算 T_xx、T_xy、T_yx、T_yy 及反向端口'],note:'几何对称、互易和低交叉极化是不同约束，需逐项核对。'}]},
    'layered-dyadic':{assumptions:'各层在 x、y 平面平移不变、沿 z 分层；e^{+jωt}，源和观察点位于指定层。',chain:[
      {title:'对横向坐标作二维傅里叶变换',equations:['G(r,r′)=∫d²k_t/(2π)² g̃(k_t,z,z′)e^{−jk_t·(ρ−ρ′)}','k_z,l²=k_l²−|k_t|²'],note:'每个 k_t 对应独立的 TE/TM 平面波谱分量。'},
      {title:'求均匀背景的纵向核',equations:['(∂_z²+k_z²)g̃₀=−δ(z−z′)','g̃₀=e^{−jk_z|z−z′|}/(2jk_z)'],note:'倏逝波分支取 k_z=−jα，保证远离源时衰减。'},
      {title:'在界面叠加反射与透射谱',equations:['同侧反射项 ∝r_TE/TM(k_t)e^{−jk_z(z+z′)}','多层 r_eff=(r_12+r_23 e^{−2jk_zd})/[1+r_12r_23 e^{−2jk_zd}]（一致反射约定）'],note:'分母符号取决于 r_ij 的定义；实际计算须从边界条件复核。'},
      {title:'逆变换取得源辐射与表面波',equations:['G̿_layer(r,r′)=∫(TE/TM 投影并矢)·g̃(k_t,z,z′)d²k_t/(2π)²','谱极点对应导模，分支点对应辐射连续谱'],note:'Sommerfeld 积分的路径、奇点与近场收敛需数值处理。'}]},
    'extinction-balance':{assumptions:'单个被动散射体置于均匀背景；包围物体的闭合面覆盖所有散射方向。',chain:[
      {title:'把总场分解为入射和散射',equations:['E=E_i+E_s，H=H_i+H_s','〈S〉=½Re[(E_i+E_s)×(H_i+H_s)*]'],note:'功率含入射、自散射以及两项交叉干涉。'},
      {title:'积分封闭面上的功率',equations:['∮S_i·n dS=0（无源入射背景场）','P_sca=∮½Re(E_s×H_s*)·n dS'],note:'入射平面波本身通过封闭面的净通量为零，但前后面通量各不为零。'},
      {title:'由 Poynting 定理得到消光',equations:['P_ext=−∮½Re(E_i×H_s*+E_s×H_i*)·n dS','P_ext=P_sca+P_abs'],note:'消光是入射束损失，既包含散射又包含热吸收。'},
      {title:'按入射强度定义截面',equations:['σ_ext=P_ext/I_inc，σ_sca=P_sca/I_inc','σ_abs=σ_ext−σ_sca'],note:'镜面透射的降低不能单独当 σ_abs；需测量或估计所有角向散射。'}]},
    'lorentz-wave':{assumptions:'真空中的惯性系 S′ 相对 S 沿 +x 以速度 v 运动；场为平面波，|v|<c。',chain:[
      {title:'从相位不变性变换频率波矢',equations:['ωt−k_xx=ω′t′−k_x′x′','ω′=γ(ω−vk_x)，k_x′=γ(k_x−vω/c²)'],note:'γ=1/√(1−v²/c²)；横向 k_y、k_z 不变。'},
      {title:'变换平行与垂直的电磁场',equations:['E′_∥=E_∥，B′_∥=B_∥','E′_⊥=γ(E_⊥+v×B)，B′_⊥=γ(B_⊥−v×E/c²)'],note:'v 为 S′ 相对 S 的速度；反向变换须把 v 反号。'},
      {title:'对共线传播求多普勒极限',equations:['k_x=ω/c ⇒ ω′=γω(1−v/c)','v≪c ⇒ Δω/ω≈−v/c'],note:'运动方向与波传播方向相反时符号变更。'},
      {title:'在运动界面选正确参考系',equations:['在界面静止系先施加切向相位匹配与 Maxwell 边界','再把频率、波矢和极化变换回实验系'],note:'移动或时变表面可交换机械能，静态同频 S 矩阵不一定适用。'}]},
    'mie-sphere':{assumptions:'均匀非磁性球半径 a、介电常数 ε_s，背景 ε_b、μ_b；平面波单频入射。',chain:[
      {title:'建立无量纲尺寸与材料对比',equations:['x=k_b a，m=√(ε_s/ε_b)','入射平面波展开成 l=1,2,… 的矢量球谐'],note:'l=1 对应偶极起始项，较大 x 需要更多偏波阶。'},
      {title:'在球面匹配两种切向场',equations:['r=a：E_t,out=E_t,in，H_t,out=H_t,in','逐 l 分别解电型 a_l 与磁型 b_l 的边界线性系统'],note:'外向球波使用与 e^{+jωt} 一致的 Hankel 第二类函数。'},
      {title:'对全部偏波积分散射功率',equations:['C_sca=(2π/k_b²)Σ_(l≥1)(2l+1)(|a_l|²+|b_l|²)','截断阶数 L 增大直到 C_sca 收敛'],note:'吸收截面还需消光与散射之差；被动性和球波归一化须核对。'},
      {title:'检验 Rayleigh 小球极限',equations:['α_e≈4π ε_b a³(ε_s−ε_b)/(ε_s+2ε_b)','C_sca≈k_b⁴|α_e|²/(6π ε_b²)（低损、ka≪1）'],note:'共振、高损耗或强相邻颗粒耦合时小球极限失效。'}]},
    'quantized-mode':{assumptions:'单个低损 LC 电磁模的量子化；采用电容电荷 q 与电感磁通 Φ 作为正则变量。',chain:[
      {title:'从经典模储能建立谐振器',equations:['H_class=q²/(2C)+Φ²/(2L)','ω₀=1/√(LC)'],note:'这里代表一个明确归一化的模，而非任意宽带自由空间场。'},
      {title:'量子化正则变量',equations:['[Φ,q]=iℏ','Φ=Φ_zpf(a+a†)，q=−i q_zpf(a−a†)','Φ_zpf=√(ℏZ/2)，q_zpf=√(ℏ/(2Z))，Z=√(L/C)'],note:'a、a† 的相位定义可整体变化，物理能量不变。'},
      {title:'代入得到光子能量',equations:['[a,a†]=1','H=ℏω₀(a†a+½)','E_n=ℏω₀(n+½)'],note:'零点能不能作为可被普通被动探测器无条件提取的功率。'},
      {title:'连接电场幅度与计数',equations:['V_zpf=q_zpf/C=√(ℏω₀/(2C))','平行板长度 d：E_zpf≈V_zpf/d','相干态：Var(n)=〈n〉'],note:'真实 FSS 近场需用数值模态体积和开放系统量子噪声，而非简单平行板 d。'}]}
  });
})();
