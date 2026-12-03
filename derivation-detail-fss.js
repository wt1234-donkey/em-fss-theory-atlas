(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'electrostatic-gap':{assumptions:'准静态、给定单元与介质几何、指定一对等效端子和电压 V；忽略辐射后才可定义单一集总 C。',chain:[
      {title:'以导体电位建立边值问题',equations:['∇·D=ρ_f，D=εE，E=−∇φ','介质体内 ρ_f=0 ⇒ ∇·(ε∇φ)=0','端子 A：φ=V；端子 B：φ=0；周期侧边施加相容条件'],note:'导体上的表面电荷由解的法向 D 得到，并非先猜一个平行板公式。'},
      {title:'积分法求端子电荷',equations:['Q_A=∮∂A D·n_A dS','C_Q=Q_A/V'],note:'法向指从导体进入介质；检查相邻端子电荷与外边界通量账本。'},
      {title:'独立用场能核查',equations:['W_e=½∫_介质 E·D dV','线性无损时 W_e=½CV²','C_W=2W_e/V²，检查 C_W≈C_Q'],note:'非线性介质时电荷微分电容与大信号能量电容不再相同。'},
      {title:'用理想平行板算例完整检验',equations:['忽略边缘场且 0≤x≤g：d²φ/dx²=0，φ(0)=V，φ(g)=0','积分两次：φ(x)=V(1−x/g)，E_x=−dφ/dx=V/g','Q=∫_A εE_x dS=εAV/g ⇒ C_Q=εA/g','W_e=½∫_体积 ε(V/g)²dΩ=εAV²/(2g) ⇒ C_W=εA/g'],note:'这是验证量纲和积分步骤的可解极限；实际周期缝隙的边缘电场必须由二维或三维边值问题求得。'},
      {title:'解释近似与寄生',equations:['平行板基线 C≈εA/g','真实缝隙电场有边缘弯曲 ⇒ C_eff 取决于周期、层间和偏振','若 p/λ 不小：C_eff(ω,k_t) 可随频率与入射角变化'],note:'单层的提取值不能直接照搬到五层堆叠；互电容和边缘电场应纳入。'}]},
    'magnetostatic-path':{assumptions:'准静态、闭合电流回路和指定端口；同一电流 I 激发，线性 μ。',chain:[
      {title:'从端口电流求磁场',equations:['∇×H=J，∇·B=0，B=μH','∮_C H·dl=I_enc'],note:'回流路径也属于电感计算域；只截取一段金属路径而不指定回路会使 L 含糊。'},
      {title:'由磁通链定义电感',equations:['Ψ=Σ_匝∫_S B·n dS','L_Ψ=Ψ/I'],note:'单匝也要明确跨哪一回路选面，以及其它回路的互感耦合。'},
      {title:'由磁能给出第二种提取',equations:['W_m=½∫_域 B·H dV','W_m=½LI² ⇒ L_W=2W_m/I²'],note:'在线性稳态的相同端口激励下，两种提取应一致。'},
      {title:'区分自感与互感',equations:['Ψ_i=Σ_j L_ij I_j','W_m=½ Σ_iΣ_j L_ij I_iI_j','中间层电流较强或回流较远时 W_m 可增大，但不能仅由金属层位置推断 L_i'],note:'多层 FSS 中需要看电流模态、回路面积和端口定义，避免把拟合寄生电感误解为几何自感。'}]},
    'sheet-angle-pol':{assumptions:'两侧同媒质、零厚度电导片、单一传播模；以切向 E 为振幅。',chain:[
      {title:'由平面波求切向导纳',equations:['k_z=k cosθ，η=√(μ/ε)','Y_TE=H_t/E_t=k_z/(ωμ)=cosθ/η','Y_TM=H_t/E_t=ωε/k_z=1/(ηcosθ)'],note:'TE 与 TM 对斜入射的导纳变化方向相反。'},
      {title:'写两个片边界条件',equations:['E_t=E_i+E_r','H_i−H_r−H_t=Y_s E_t','Y_pol(E_i−E_r−E_t)=Y_sE_t'],note:'波的传播方向决定反射 H 的负号。'},
      {title:'消去 r 后求 t',equations:['E_t=E_i+E_r ⇒ E_i−E_r−E_t=2(E_i−E_t)','2Y_pol(E_i−E_t)=Y_s E_t','t_pol=E_t/E_i=2Y_pol/(2Y_pol+Y_s)'],note:'若片本身具有角度和波数相关表面导纳，必须使用 Y_s(ω,k_t,pol)。'},
      {title:'用极限检查宽角趋势',equations:['θ→0：Y_TE=Y_TM=1/η','θ 增大：Y_TE↓、Y_TM↑','固定 Y_s 时，两极化的 t_pol 往往分离'],note:'实际 FSS 的片导纳也会随角度变化，可能补偿或加强此差异。'}]},
    'fss-circuit':{assumptions:'亚波长单模、局部集总近似；片层放在两侧相同的实波阻抗 Z_pol 中。',chain:[
      {title:'写出两种不同片支路',equations:['串联 LC 支路：Z_b=R+jωL+1/(jωC)','作为并联在传输线上的片导纳：Y_s=1/Z_b','并联 LC 支路：Y_s=G+jωC+1/(jωL)'],note:'同样的 L、C 如果接在不同拓扑位置，透射峰和反射谷会互换。'},
      {title:'把支路写进边界解',equations:['t=2/(2+Z_pol Y_s)','r=−Z_pol Y_s/(2+Z_pol Y_s)'],note:'这是单一电薄片、对称媒质的关系；介质基板和多层反馈需要级联。'},
      {title:'对比谐振点的片导纳',equations:['ω₀=1/√(LC)','理想串联 LC：Z_b(ω₀)→0 ⇒ |Y_s|→∞ ⇒ t→0','理想并联 LC：Y_s(ω₀)=0 ⇒ t→1'],note:'由此判断所画电路的带通或带阻性质，避免把“LC 谐振”直接等同于带通。'},
      {title:'添加损耗和寄生',equations:['串联支路在 ω₀：Y_s≈1/R','A=1−|r|²−|t|²','几何变更会改变 L、C、R 和互耦，并使高阶本征模偏离单支路模型'],note:'拟合参数应与端口、电流路径及频率范围一起报告。'}]},
    floquet:{assumptions:'二维无限周期，周期 p_x、p_y；入射切向波数 k_t0；外侧均匀介质。',chain:[
      {title:'写 Bloch 准周期边界',equations:['F(x+p_x,y)=F(x,y)e^{−jk_x0 p_x}','F(x,y+p_y)=F(x,y)e^{−jk_y0 p_y}'],note:'采用空间因子 e^{−jk·r}；另一种相量约定会改变指数符号。'},
      {title:'将周期部分作 Fourier 级数',equations:['F_t(x,y)=e^{−j(k_x0x+k_y0y)} u(x,y)','u=Σ_mn u_mn e^{−j(2πm x/p_x+2πn y/p_y)}','k_t,mn=k_t0+(2πm/p_x,2πn/p_y)'],note:'每个整数对 (m,n) 对应一个 Floquet 空间谐波。'},
      {title:'用色散关系决定是否传播',equations:['k_z,mn²=k²−|k_t,mn|²','|k_t,mn|≤k ⇒ k_z,mn 为实数并传输功率','|k_t,mn|>k ⇒ k_z,mn 为虚数，远离表面指数衰减'],note:'介质两侧的 k 不同，应分别统计可传播级次。'},
      {title:'核对端口功率闭合',equations:['P_out=Σ_反射传播模 P_r,mn+Σ_透射传播模 P_t,mn','A=1−P_out/P_in'],note:'当高阶模打开时，单个 S₂₁ 不能代表总透射。'}]},
    'multimode-s':{assumptions:'所有开放端口使用功率波归一化；被动线性网络，输入仅 q 端口。',chain:[
      {title:'将正交传播模归一化',equations:['每一开放模式的 |a_q|²、|b_p|² 分别表示入射和出射功率','b_p=Σ_q S_pq a_q'],note:'截止以下的倏逝模可参与近场耦合，但不作为远处输出功率端口。'},
      {title:'单位激励并求各通道功率',equations:['a_q=1，其余 a=0 ⇒ b_p=S_pq','P_out/P_in=Σ_开放 p |S_pq|²'],note:'包括交叉极化、衍射级次和两侧端口，不只零阶同极化。'},
      {title:'由守恒构造耗散矩阵',equations:['P_abs=a†(I−S†S)a','对 q：A_q=1−Σ_p|S_pq|²','无损时 S†S=I；被动有损时 I−S†S 为半正定'],note:'如果得出负 A，先检查功率归一化和遗漏端口。'},
      {title:'把表面耗散与端口账本相核对',equations:['P_sheet=½∫_S Re(Y_s)|E_t|²dS','A_sheet=P_sheet/P_in','Σ_所有材料 A_i≈1−Σ_p|S_pq|²'],note:'PML 吸收的是逸出计算域的波，不应算进材料耗散。'}]},
    'filter-synthesis':{assumptions:'线性、无损、匹配的理想滤波器原型；频率变量 Ω 是相应低通变换后的归一化频率。',chain:[
      {title:'从幅度要求写等纹波目标',equations:['|S₂₁(Ω)|²=1/[1+ε²T_N²(Ω)]','|S₁₁|²=1−|S₂₁|²'],note:'T_N 为 N 阶 Chebyshev 多项式；通带内 |T_N|≤1 产生等纹波。'},
      {title:'由指定通带波纹定 ε',equations:['通带最小功率透射为 1/(1+ε²)','L_ripple,dB=10log₁₀(1+ε²)','ε=√(10^(L_ripple,dB/10)−1)'],note:'这里的损耗是无损反射导致的理想波纹，不等于实际介质或电阻插损。'},
      {title:'选阶数的示例不等式',equations:['给定阻带 Ω_s>1 且要求 |S₂₁(Ω_s)|²≤T_max','T_N(Ω_s)=cosh[N arcosh(Ω_s)]','1/[1+ε²cosh²(N arcoshΩ_s)]≤T_max'],note:'求最小整数 N；再进行低通到带通的频率变换并综合耦合矩阵。'},
      {title:'从滤波器原型映射到多层 FSS',equations:['谐振片 ≈ 谐振器，间隔层 ≈ 相位/阻抗变换段','M_total=M_1M_d,1M_2⋯','用全波 S₂₁(f,θ,pol) 回算极点、零点和角度漂移'],note:'理想阶数只是初选；有限周期、寄生和各层互耦会移动极点零点。'}]},
    'multilayer-phase':{assumptions:'以单模等效网络说明推导；各层使用一致的 TE/TM 波阻抗和端口方向。',chain:[
      {title:'逐层写片和间隔矩阵',equations:['M_sheet,i=[1,0;Y_i,1]','M_d,i=[cosδ_i,jZ_i sinδ_i;j sinδ_i/Z_i,cosδ_i]','δ_i=k_zi d_i'],note:'片的 Y_i 可随 ω、θ、pol 改变，不能视为几何常数。'},
      {title:'先显式乘第一片与第一间隔',equations:['令 c₁=cosδ₁，s₁=sinδ₁；M_s1=[1,0;Y₁,1]','M_s1 M_d1=[c₁,jZ₁s₁;Y₁c₁+js₁/Z₁,jY₁Z₁s₁+c₁]'],note:'逐项使用 [a,b;c,d][e,f;g,h]=[ae+bg,af+bh;ce+dg,cf+dh]。'},
      {title:'右乘第二片看到互加载',equations:['若前一结果为 [A,B;C,D]，则 [A,B;C,D][1,0;Y₂,1]=[A+BY₂,B;C+DY₂,D]','例如 A₂=c₁+jZ₁s₁Y₂，C₂=Y₁c₁+js₁/Z₁+(jY₁Z₁s₁+c₁)Y₂'],note:'即使一层导纳 Y₂ 固定，总网络的 A、C 也受间隔相位与前一层导纳影响。'},
      {title:'按层序组成五层网络',equations:['M_total=M_s1 M_d1 M_s2 M_d2 M_s3 M_d3 M_s4 M_d4 M_s5','记 M_total=[A,B;C,D]'],note:'若金属层数与介质层数不同，应按实际结构删改，不能套图。'},
      {title:'计算幅度和相位',equations:['S₂₁=2/(A+B/Z₀+C Z₀+D)','|S₂₁| 为透射振幅；φ_t=arg S₂₁','Δφ(θ,pol)=φ_t(θ,pol)−φ_t(0,pol)'],note:'相位须 unwrap，并确认同一参考面；相位零点附近不宜直接比较。'},
      {title:'识别寄生 L 而非猜测',equations:['对第 i 层提取 J_i(r)，W_m,i≈½∫关联磁场 B_i·H_i dV','L_eff,i≈2W_m,i/I_i²（需定义端口与其他层的激励）','全耦合时 Ψ_i=Σ_jL_ijI_j'],note:'中间层拟合电感很大可能含互感、回流路径和模态归一化，不能只以层位解释。'}]},
    'spatial-circuit':{assumptions:'单模等效薄片；同侧均匀介质或已去嵌的基板；e^{+jωt}。',chain:[
      {title:'斜入射改变外部波阻抗',equations:['Z_TE=η/cosθ，Z_TM=ηcosθ','k_t=k sinθ'],note:'角度进入外部波导纳，也会改变周期图案内部的局域耦合。'},
      {title:'建立局部支路基线',equations:['Y_s(ω,k_t,pol)≈G(ω,k_t)+jωC_eff(ω,k_t)−j/[ωL_eff(ω,k_t)]','B_s=ImY_s'],note:'这是并联 LC 型近似；不能对所有 FSS 拓扑统一写成此式。'},
      {title:'用薄片散射式连接可测量量',equations:['t_pol=2/[2+Z_polY_s]','r_pol=−Z_polY_s/[2+Z_polY_s]'],note:'给定材料与几何时，应由全波或测量反演 Y_s；单个频率不能唯一分离 L 和 C。'},
      {title:'求共振频率的角度变化',equations:['若 B_s≈ωC_eff−1/(ωL_eff)，B_s(ω₀,k_t)=0','ω₀(k_t)≈1/√[L_eff(k_t)C_eff(k_t)]','小扰动：δω₀/ω₀≈−½(δL/L+δC/C)'],note:'TE/TM 一致性需同时比较外部 Z_pol 和内部 L、C 变化。'}]},
    fsr:{assumptions:'有限频段、无源双层或多层 FSR；每个入射角与极化都须保留开放传播模。',chain:[
      {title:'分别建立电阻层与带通层',equations:['电阻支路 Y_R(ω)=G_R+jB_R','选择层 Y_P(ω) 在透波窗应允许较大 |t|','间隔层 M_d=[cosδ,jZ sinδ;j sinδ/Z,cosδ]'],note:'结构特定支路拓扑应由表面电流与损耗图验证。'},
      {title:'级联得到整体散射',equations:['M_total=M_R M_d M_P=[A,B;C,D]','同阻抗单模：S₂₁=2/(A+B/Z₀+C Z₀+D)'],note:'角度、极化改变 Z、δ 和表面导纳。'},
      {title:'在通带检查电阻层是否被隔离',equations:['P_R=½∫_S Re(Y_R)|E_t|²dS','P_R/P_in 越小，通带电阻插损越小','T_pass=Σ_透射开放模|S_pq|²'],note:'仅令电阻数值变大并不能自动保证透射，关键是通带电场或电流经过电阻的程度。'},
      {title:'在吸收带闭合功率并定义平均值',equations:['A(f,θ,pol)=1−R_all−T_all','A_avg=(1/|B|)∫_B A(f)df'],note:'若平均带 B 包含透射窗口，该窗口低吸收也应计入平均，不得剔除。'}]},
    'radome-phase-beam':{assumptions:'标量局部透射、远场孔径近似、窄角主瓣；沿 x 的单一孔径方向。',chain:[
      {title:'写罩后等效孔径场',equations:['E_out(x)=E_in(x)t(x)','t(x)=|t(x)|e^{jφ_t(x)}'],note:'真实曲面需先映射到物理孔径并考虑矢量极化。'},
      {title:'由等效孔径积分求远场',equations:['F(θ)∝∫_A E_out(x)e^{+jk₀xsinθ}dx','代入 E_out=E_in|t|e^{jφ_t} ⇒ F(θ)∝∫_A E_in(x)|t(x)|e^{j[φ_t(x)+k₀xsinθ]}dx'],note:'采用 e^{+jωt} 和该远场核，若选相反核，偏转符号也相反。'},
      {title:'让线性相位项抵消',equations:['φ_t(x)=φ₀+g x','积分相位斜率为 g+k₀sinθ','最大相干叠加近似要求 g+k₀sinθ_peak≈0'],note:'若进场已有相位斜率 g_in，要用 g_in+g_t。'},
      {title:'得到主瓣偏转近似',equations:['sinθ_peak≈−g/k₀','小角度：Δθ≈−g/[k₀cosθ_ref]','非线性剩余相位 δφ(x)=φ_t(x)−(φ₀+gx) 会展宽或抬升旁瓣'],note:'插损、口径加权和多次反射同时影响增益，不能只看相位梯度。'}]}
  });
})();
