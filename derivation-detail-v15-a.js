(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    microstrip:{assumptions:'非磁性微带线、横截面尺寸远小于导波波长；准 TEM 静电近似，忽略高阶模。',chain:[
      {title:'在相同几何中分别求基板与空气电容',equations:['C′=Q′/V（含介质横截面）','C₀′=Q₀′/V（将介质全换为空气）'],note:'两次求解要保持金属宽度、厚度、地板和边界相同。'},
      {title:'用磁静态关系得到线参数',equations:['ε_eff=C′/C₀′','L′≈1/(c² C₀′)','v_p=1/√(L′C′)=c/√ε_eff'],note:'导体非理想、频散或边缘辐射时 L′、C′ 为频率相关有效量。'},
      {title:'求特性阻抗和电长度',equations:['Z₀≈√(L′/C′)=1/[c√(C′C₀′)]','β≈ω√(L′C′)=k₀√ε_eff','φ=βℓ'],note:'不能用整块基板 ε_r 直接代替 ε_eff；场有一部分在空气中。'},
      {title:'加损耗并连接阻抗匹配',equations:['γ=√[(R′+jωL′)(G′+jωC′)]','Γ_L=(Z_L−Z₀)/(Z_L+Z₀)'],note:'贴片 FSS 的微带偏置走线可能成为寄生辐射通道，需单独检查。'}]},
    'passive-matching':{assumptions:'线性、时不变、无源且无损匹配网络；Foster 条件在一端口无源无损反应性区间适用。',chain:[
      {title:'由储能给出反应性斜率',equations:['Z_in(jω)=jX(ω)（无损一端口）','在非极点区间 dX/dω>0（Foster 电抗定理）'],note:'有损或含主动元件时不能照搬；在极点处 X 跳变。'},
      {title:'对具体并联 RC 负载建立反射',equations:['Y_L(s)=1/R+sC','Γ(s)=[Z_in(s)−R₀]/[Z_in(s)+R₀]'],note:'匹配网络会改变 Z_in，但其解析性和被动性限制可实现的 Γ 频谱。'},
      {title:'写这一负载拓扑的 Bode–Fano 界',equations:['对于匹配到 R 的并联 RC：∫₀^∞ ln[1/|Γ(ω)|]dω≤π/(RC)','若 |Γ|≤Γ_max 持续角带宽 Δω，则 Δω ln(1/Γ_max)≤π/(RC)'],note:'系数依赖负载类型和网络条件；不能作为任意 FSS/FSR 厚度的通用公式。'},
      {title:'把界限转成设计核查',equations:['Γ_max≥exp[−π/(RCΔω)]','A=1−R_all−T_all'],note:'先提取等效负载和可用传输通道，再谈匹配极限；宽带吸收还受厚度和材料因果性约束。'}]},
    's-cascade':{assumptions:'两层线性单模二端口 A、B，中间均匀传播段 d；相同参考阻抗和端口方向。',chain:[
      {title:'写一次正向穿越和一次往返',equations:['p=e^{−jβd}','第一条透射幅度 t_A p t_B','一轮往返因子 q=r_A′r_B p²'],note:'r_A′ 是 A 从右侧看入的反射，不能总用左侧 r_A 代替。'},
      {title:'将所有往返求几何级数',equations:['t_tot=t_A p t_B[1+q+q²+…]','t_tot=t_A t_B p/(1−r_A′r_Bp²)'],note:'对有损或适当解析延拓的稳定系统，级数有物理意义；在无损共振处用矩阵解更稳健。'},
      {title:'推导总反射系数',equations:['r_tot=r_A+t_A′r_Bp²t_A[1+q+…]','r_tot=r_A+t_A′t_A r_Bp²/(1−r_A′r_Bp²)'],note:'透射系数方向相反时 t_A′ 与 t_A 的定义不可互换。'},
      {title:'扩展为多层链矩阵',equations:['M_total=M_A M_d M_B，M_d=[cosβd,jZsinβd;j sinβd/Z,cosβd]','S₂₁=2/(A+B/Z₀+CZ₀+D)（同一 Z₀）'],note:'高阶 Floquet 模开放时改用多模级联；单模级联可能遗漏功率。'}]},
    'johnson-noise':{assumptions:'经典热平衡电阻 R，hf≪k_BT；采用单边噪声谱、匹配带宽 B。',chain:[
      {title:'定义单边开路热噪声谱',equations:['S_v(f)=4k_BTR（V²/Hz）','〈v_n²〉=∫_B S_v(f)df≈4k_BTRB'],note:'双边谱密度采用不同系数，须和积分频率范围配套。'},
      {title:'将源电阻接匹配负载',equations:['R_L=R ⇒ V_L=v_n/2','P_av=〈V_L²〉/R=k_BTB'],note:'P_av 是可用噪声功率；非匹配负载需计算分压。'},
      {title:'级联有损罩体的等效噪声温度',equations:['线性被动损耗 L≥1、物理温度 T_p：T_e=(L−1)T_p','罩后信号功率 P_s,out=P_s,in/L'],note:'公式适用于匹配的单模器件；失配和多端口辐射需用噪声波矩阵。'},
      {title:'给出接收链信噪比',equations:['N_out≈k_BB(T_source+T_e)G（按参考面）','SNR=P_signal/N'],note:'FSS 通带插损与热噪声共同决定系统指标，不能只优化 |S₂₁|。'}]},
    coupling:{assumptions:'两个弱耦合线性谐振模，频率 ω₁、ω₂，阻尼 γ₁、γ₂；模幅按储能归一化。',chain:[
      {title:'写两个模的时间演化',equations:['da₁/dt=(jω₁−γ₁)a₁+jκa₂+s₁','da₂/dt=(jω₂−γ₂)a₂+jκa₁+s₂'],note:'κ 的符号可随模相位重定义；端口激励系数还需满足能量归一化。'},
      {title:'代入同频驱动消去时间导数',equations:['a_i(t)=a_i e^{jωt}','[γ₁+j(ω−ω₁),−jκ;−jκ,γ₂+j(ω−ω₂)] [a₁,a₂]ᵀ=[s₁,s₂]ᵀ'],note:'这是指定模幅约定的矩阵；驻波频率与线宽来自复频平面极点。'},
      {title:'取行列式定位耦合极点',equations:['D(ω)=[γ₁+j(ω−ω₁)][γ₂+j(ω−ω₂)]+κ²','无损同频时 ω_±≈ω₀±κ'],note:'实频透射峰仍受端口耦合和背景直通路径控制，未必正好位于极点实部。'},
      {title:'把层间距映射到耦合',equations:['κ(d)=κ_near(d)+κ_rad(d)','Q_loaded⁻¹=Q_internal⁻¹+Q_external⁻¹'],note:'多层 FSS 要分别辨认近场耦合和开放端口辐射耦合，不能只靠几何间距拟合。'}]},
    materials:{assumptions:'各向同性、局域、线性介质；使用 e^{+jωt}，被动 ε(ω)=ε′−jε″、ε″≥0。',chain:[
      {title:'写频域本构和色散关系',equations:['D(ω)=ε(ω)E(ω)','k²(ω)=ω²μ(ω)ε(ω)','n(ω)=ck(ω)/ω'],note:'复平方根取被动传播分支，材料频率数据不能逐点任意拼接。'},
      {title:'由平面波得到衰减',equations:['E(z)=E₀e^{−jkz}，k=β−jα（α≥0）','E(z)=E₀e^{−jβz}e^{−αz}'],note:'在本时间约定中被动衰减对应 Im k≤0。'},
      {title:'分离相位与群延迟',equations:['v_p=ω/β','τ_g=dβ/dω·d（窄带、传播长度 d）'],note:'有强吸收时群延迟不宜直接解释为能量传播速度。'},
      {title:'用耗散和 Kramers–Kronig 检验材料卡',equations:['p_loss=½ωε″|E|²','χ′ 与 χ″由因果 Hilbert 变换联系'],note:'有限频带拟合需要外带假设；还应检查测量参考面和厚度不确定度。'}]},
    cavity:{assumptions:'封闭 PEC 腔、内部均匀无损介质；本征场按 e^{+jωt}，忽略外耦合。',chain:[
      {title:'从 Maxwell 消去磁场',equations:['∇×E=−jωμH，∇×H=jωεE','∇×μ⁻¹∇×E=ω²εE'],note:'PEC 壁上 n×E=0，构成边界本征值问题。'},
      {title:'用模式场求储能',equations:['W_e=¼∫_V ε|E|²dV','W_m=¼∫_V μ|H|²dV','本征模无损周期平均 W_e=W_m'],note:'强色散介质需要更一般的频散能量定义。'},
      {title:'加入导体、介质和外端口损耗',equations:['P_loss=P_cond+P_diel+P_ext','Q_loaded=ω₀(W_e+W_m)/P_loss','Q_loaded⁻¹=Q_cond⁻¹+Q_diel⁻¹+Q_ext⁻¹'],note:'所有 Q 必须使用同一储能归一化。'},
      {title:'由 Q 估计窄带响应',equations:['Δω_3dB≈ω₀/Q_loaded（单一弱耦合谐振近似）','ω₀ 由本征值或 S 参数拟合核对'],note:'FSS 多层与 Fano 干涉会使 3 dB 带宽不再由单个 Q 唯一决定。'}]},
    aperture:{assumptions:'平面有限孔径 A，观察点远区，均匀背景；标量单极化近似，e^{+jωt}。',chain:[
      {title:'将孔径分解为等效源',equations:['E_A(ρ) 为 z=0 处切向孔径场','外向传播核 G=e^{−jk|r−ρ|}/[4π|r−ρ|]'],note:'真实电磁场的极化方向图因子需用矢量等效源补齐。'},
      {title:'在远区展开距离',equations:['|r−ρ|≈r−r̂·ρ','G≈e^{−jkr}e^{+jk r̂_t·ρ}/(4πr)'],note:'孔径最大尺寸 D 的 Fraunhofer 条件量级为 r≫2D²/λ。'},
      {title:'得到孔径傅里叶积分',equations:['F(k_t)∝∫_A E_A(ρ)e^{+jk_t·ρ}d²ρ','k_t=k r̂_t'],note:'孔径振幅和相位决定主瓣、旁瓣和极化；积分号正负随传播相量约定改变。'},
      {title:'用线性相位求指向变化',equations:['E_A(ρ)=A(ρ)e^{j g·ρ}','F(k_t)∝F_A(k_t+g) ⇒ k_t,peak≈−g'],note:'雷达罩附加相位梯度会移动波束；非线性相位残差还会改变旁瓣。'}]}
  });
})();
