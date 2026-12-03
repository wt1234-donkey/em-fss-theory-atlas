(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    finite:{assumptions:'N_x×N_y 个实际单元；阵列边界、支撑和馈源均可能与无限周期模型不同。',chain:[
      {title:'从周期散射得到无限阵列基线',equations:['b_p=Σ_q S_pq^∞(ω,k_t)a_q','T_∞=Σ_(透射开放 p)|S_pq^∞|²'],note:'这是单元 Floquet 模型；测量有限样品时还存在边缘衍射和照射非均匀性。'},
      {title:'将有限阵列场写成单元叠加',equations:['E_far(k_t)≈Σ_(m,n) w_mn E_elem,mn(k_t)e^{j k_t·r_mn}','均匀平面波且弱边缘近似时 w_mn≈常数'],note:'边缘电流与互耦使 E_elem,mn 随位置改变，简单阵列因子只是第一近似。'},
      {title:'定义实际测量的归一化指标',equations:['T_meas=P_with_sample/P_reference（相同门控和接收口径）','ΔT=T_meas−T_∞'],note:'参考测量必须保留相同天线、距离、时域门控和极化；不能混用场幅值比与功率比。'},
      {title:'用尺寸与照射扫描分离边缘效应',equations:['改变 N_x,N_y 后比较 ΔT(N_x,N_y)','对非均匀照射使用权重 W_mn=|E_inc(r_mn)|²'],note:'非局域耦合、表面波或有限共形阵列可使简单周长/面积修正失效。'}]},
    targets:{assumptions:'以功率归一化 S 为输入，设计变量 x 包括几何、材料和层距；频率、角度和极化样本明确。',chain:[
      {title:'把 dB 指标换成功率边界',equations:['IL_dB=−20log₁₀|S₂₁|=−10log₁₀ T（仅目标传播端口）','IL≤1 dB ⇒ T≥10^{−0.1}≈0.794'],note:'若高阶模存在，定义所需的是目标零阶透射还是总透射，不能混写。'},
      {title:'建立通带与阻带不等式',equations:['通带：g_p(x,f,θ,pol)=T_min−T(x,f,θ,pol)≤0','阻带：g_s(x,f,θ,pol)=T(x,f,θ,pol)−T_max≤0'],note:'例如 −10 dB 的目标为 T≤0.1，−7 dB 为 T≤10^{−0.7}。'},
      {title:'增加极化与相位约束',equations:['|T_TE−T_TM|≤δ_T','|unwrap(arg S₂₁,TE−arg S₂₁,TM)|≤δ_φ','|φ(x,f,θ)−φ_ref(f,θ)|≤δ_radome'],note:'相位差必须选相同端口参考面和连续展开的频率分支。'},
      {title:'用最坏情形与平均吸收检验',equations:['g_worst(x)=max_(f,θ,pol,ξ∈U)g(x,f,θ,pol,ξ)','〈A〉_(2–40)=1/(38 GHz)∫_(2 GHz)^(40 GHz) A(f)df'],note:'平均吸收按整个 2–40 GHz 区间积分时透射窗口也在分母与积分内；离散频点需说明采样权重。'}]},
    numerics:{assumptions:'同一周期单元及材料数据；比较 FEM 频域、FDTD 时域与端口提取时对齐激励和参考面。',chain:[
      {title:'从 Maxwell 方程建立频域算子',equations:['∇×μ⁻¹∇×E−ω²ε_cE=−jωJ_src','e^{+jωt}，ε_c=ε−jσ/ω'],note:'ε_c 的符号须与求解器时间约定一致。'},
      {title:'说明两种离散的不同误差',equations:['FEM：a(E,v)=∫(μ⁻¹∇×E·∇×v*−ω²ε_c E·v*)dV','FDTD：Δt≤[c_max√(Δx⁻²+Δy⁻²+Δz⁻²)]⁻¹（均匀真空 Yee 基线）'],note:'CFL 是稳定性条件，不是精度保证；边缘网格、材料色散与 PML 仍须收敛。'},
      {title:'施加相同周期相位',equations:['E(r+a_i)=E(r)e^{−jk_t·a_i}','k_t,mn=k_t+G_mn'],note:'FDTD 的斜入射宽带 Bloch 激励需要求解器专门设置，不可直接照搬单频相位。'},
      {title:'用共同可测量比较收敛',equations:['ΔS_h=|S₂₁(h)−S₂₁(h/2)|','ε_P=|1−R_all−T_all−A_material|'],note:'相位、频带边缘和高阶端口都应检查；数值功率闭合不能替代测量验证。'}]},
    'rcs-radome':{assumptions:'远区单站或双站散射，入射强度 S_i，观测距离 R 足够大；总目标包括罩体与被罩天线。',chain:[
      {title:'用远场定义散射截面',equations:['E_s(R,θ,φ)≈F_s(θ,φ)e^{−jkR}/R','σ(θ,φ)=lim_(R→∞)4πR²|E_s|²/|E_i|²'],note:'σ 单位 m²；极化和入射/观测方向必须写清。'},
      {title:'分解裸天线、罩体与多次耦合场',equations:['E_s,total=E_s,antenna+E_s,radome+E_s,multiple','|E_s,total|² 含 2Re(E_a E_r*) 等干涉项'],note:'各项 RCS 不能简单按数值相加；相位很关键。'},
      {title:'把透射与回程路径接入天线项',equations:['E_s,antenna≈t_in t_out E_s,bare（单次穿罩近似）','σ_antenna,approx≈|t_in t_out|²σ_bare'],note:'曲面入射角、极化转换及内部多次反射可破坏简单双程乘法。'},
      {title:'比较罩前后与角域指标',equations:['Δσ_dB=10log₁₀(σ_with/σ_bare)','同时核对主瓣、旁瓣、交叉极化及口径效率'],note:'低插损不自动意味着低散射；天线激励和罩体边缘须在同一全波模型或试验中核查。'}]},
    'em-thermal':{assumptions:'稳态或准稳态温度场；电磁场用峰值相量、材料随温度变化可迭代。',chain:[
      {title:'从电磁解计算局部热源',equations:['q_vol=½Re(J·E*)（W/m³）','p_sheet=½Re(J_s·E_t*)（W/m²）'],note:'介质与磁损耗按求解器本构分区求出，避免与导电损耗重复计算。'},
      {title:'把片热源接入热方程',equations:['ρc_p∂_t T=∇·(k_T∇T)+q_vol','在薄片界面：−[k_T∂_nT]_-^+=p_sheet（法向约定保持一致）'],note:'对流、辐射与接触热阻作为边界条件另加。'},
      {title:'由温度改变几何和电磁材料',equations:['ε=ε(ω,T)，R_s=R_s(T)','热应变 ε_th=α(T−T₀)I','δg=G_T δT'],note:'G_T 是热弹结构求解得到的映射，不应假设均匀热胀就足以描述曲面变形。'},
      {title:'迭代至能量与结构收敛',equations:['E^(n)→q^(n)→T^(n+1)→g^(n+1)→E^(n+1)','max|T^(n+1)−T^(n)|<tol_T，|S₂₁^(n+1)−S₂₁^(n)|<tol_S'],note:'强反馈、温升大或主动器件时还需检查多稳态和瞬态热失稳。'}]},
    green:{assumptions:'均匀无限空间标量 Helmholtz 基线，外向辐射条件；e^{+jωt}。',chain:[
      {title:'建立点源 Green 方程',equations:['(∇²+k²)G(r,r′)=−δ(r−r′)','R=|r−r′|，G=e^{−jkR}/(4πR)'],note:'e^{+jωt} 的外向波在空间取 e^{−jkR}。'},
      {title:'用算子作用验证源项',equations:['R>0 时 (∇²+k²)G=0','lim_(a→0)∮_(|R|=a)∇G·n dS=−1'],note:'奇点的体积分给出 −δ 源；仅验证 R>0 的波动方程不够。'},
      {title:'把分布源卷积为位势',equations:['A(r)=μ∫G(r,r′)J(r′)dV′','φ(r)=ε⁻¹∫G(r,r′)ρ(r′)dV′'],note:'通过 Lorenz 规范与连续方程连接两个势，才能得到完整电场。'},
      {title:'恢复表面电流辐射场',equations:['E=−jωA−∇φ，H=μ⁻¹∇×A','薄片电流：∫_V JdV′→∫_S J_s dS′'],note:'自由空间核适合均匀背景；有 PET 多层或罩体曲面时需要分层 Green 函数或数值边界处理。'}]},
    'characteristic-modes':{assumptions:'理想 PEC、适当辐射积分方程，阻抗算子 Z=R+jX；在无损形式下 R、X 为实对称。',chain:[
      {title:'从 MoM 阻抗矩阵分离功率与储能',equations:['Z I=V，Z=R+jX','P_rad=½ I† R I，P_reactive=½ I† X I'],note:'R 可含辐射功率；有损导体需把欧姆电阻与辐射算子分开。'},
      {title:'写广义本征值问题',equations:['X I_n=λ_n R I_n','在 R 正定子空间选择 I_m† R I_n=δ_mn'],note:'R 可能半正定，非辐射零空间和数值奇异需要特别处理。'},
      {title:'由模态比值定义显著度',equations:['λ_n=(I_n† X I_n)/(I_n† R I_n)','MS_n=|1/(1+jλ_n)|=1/√(1+λ_n²)'],note:'λ_n≈0 是该模态反应功率接近零的条件，不等于整个器件的透射峰。'},
      {title:'结合激励与角度判断可见模式',equations:['V_n=I_n†V，a_n∝V_n/(1+jλ_n)','改变入射极化和 k_t 时 V_n 也改变'],note:'模态显著度高而激励投影很小时，该模态仍可能在实际 S 参数中不明显。'}]},
    'bias-device-network':{assumptions:'有源 FSS 在指定直流偏置点附近线性化；器件端口与电磁片层共用一致的电流方向。',chain:[
      {title:'在工作点作一阶展开',equations:['i(v_b+δv)≈i(v_b)+g_d δv','g_d=(∂i/∂v)|_(v_b)','小信号 Y_d(ω,v_b)=g_d+jωC_d+…'],note:'大信号调制、限幅和温漂不能由单一小信号导纳代表。'},
      {title:'把器件接入片层网络',equations:['Y_sheet=Y_pattern(ω,k_t)+Y_d,eff(ω,v_b)','M_sheet=[1,0;Y_sheet,1]'],note:'支路是串联还是并联应由真实走线决定；此式仅针对并联电片拓扑。'},
      {title:'分开射频与直流功率账本',equations:['P_RF,device=½Re(Ṽ_d Ĩ_d*)','P_DC=V_b I_b','P_heat≈P_DC+P_RF,abs−P_RF,delivered（按端口方向）'],note:'有源增益时 RF 端口可输出功率；不能沿用被动 A=1−R−T≥0 的限制。'},
      {title:'检查偏置回路的稳定性',equations:['L(s)=Z_bias(s)Y_d(s)（仅示意回路定义）','闭环特征方程 det[I+L(s)]=0'],note:'实际证书需要完整器件模型、寄生互连与热反馈，不能仅凭 S₂₁ 峰值断定稳定。'}]}
  });
})();
