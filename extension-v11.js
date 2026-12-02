/* Version 11: five research boundaries extended into models and verification routes. */
(function(){
  'use strict';
  const A=window.ATLAS;
  A.lessons.push(
    {id:'magnetized-multispecies',chapter:'wave',title:'磁化多物种碰撞：动量交换与迁移率张量',level:'专题推导',time:38,
      history:'单一 Drude 碰撞率无法描述电子、不同离子和中性粒子间的动量交换；外磁场还使输运在平行、垂直与 Hall 方向不同。',idea:'先为每一物种建立守恒的碰撞账本，再在线性、局域、冷流体基线下求张量响应。',
      steps:[['写成对碰撞项','对 s 物种写 ∂ₜf_s+v·∇f_s+(q_s/m_s)(E+v×B₀)·∇_vf_s=Σ_t C_st；C_st 与 C_ts 的动量交换需成对抵消。'],['取速度一阶矩','定义 R_st=∫m_sv C_st d³v，并要求 R_st=−R_ts；若含电离、复合或辐射，须把相应源项另列，不能套用封闭碰撞守恒。'],['做受限冷流体化','均匀 B₀=B₀ẑ、固定背景或已线性化的多流体耦合下，m_s(ν_s+jω)u_s−q_s u_s×B₀=q_sE；ν_s 为模型化动量松弛率。'],['反演横向响应','令 a_s=ν_s+jω、Ω_s=q_sB₀/m_s（带电荷符号），固定背景基线有 σ_xx,s=n_sq_s²a_s/[m_s(a_s²+Ω_s²)]、σ_xy,s=n_sq_s²Ω_s/[m_s(a_s²+Ω_s²)]、σ_zz,s=n_sq_s²/(m_sa_s)；σ_yx,s=−σ_xy,s。'],['核对物种耦合','对活动离子与电子应把 R_st 写成各速度差的矩阵方程后整体求逆，并核对 Σ_sΣ_tR_st=0、功率耗散非负及 B₀→0 极限。']],
      formula:'R_st=−R_ts；J=Σ_s n_sq_su_s=σ̿(ω,B₀)E；σ_xx,s=n_sq_s²a_s/[m_s(a_s²+Ω_s²)]',figure:'magnetized-mixture',use:'分析磁控等离子体加载 FSS 的偏振、非互易响应和碰撞损耗；以多流体矩阵替换单一有效碰撞率。',caution:'显式张量式只对固定背景、均匀冷流体和常数有效松弛率成立；完整库仑碰撞、空间色散及各向异性温度要回到动力学算子。',symbols:['collisionPair','momentumExchange','cyclotronSigned','conductivityTensor','nuColl','omega']},
    {id:'magnetized-kinetic-boundary',chapter:'wave',title:'磁化动力学适用域：回旋、碰撞与有限拉莫尔半径',level:'专题推导',time:34,
      history:'冷流体张量省略速度分布、共振和有限拉莫尔半径，需判明何时使用磁化 Fokker–Planck 或回旋动力学。',idea:'用几组无量纲尺度把“磁化”和“可流体化”分开，再选择碰撞算子和边界求解。',
      steps:[['建立尺度表','记录 |Ω_s|、ν_st、波频 ω、平行波数 k∥、热速 v_th,s、梯度尺度 L 和回旋半径 ρ_s=v_⊥/|Ω_s|。'],['判定磁化','|Ω_s|/ν_s≫1 表示典型碰撞前可多次回旋；k⊥ρ_s≪1 才能忽略该模的有限回旋半径修正，二者是不同条件。'],['判定动力学共振','若 ω−k∥v∥−nΩ_s 接近零或 λ_mfp/L 不小，需保留速度空间响应；简单黏滞和热流闭合可能失效。'],['选成对算子','采用保持粒子数、总动量和总能量的多物种线性化碰撞算子，说明背景分布、碰撞频率随速度变化及所做的近似。'],['连接电磁边界','由求得的 σ̿(ω,k) 构造 ε̿=I+σ̿/(jωε₀)，结合 FSS 周期边界与端口模式计算透反射；检查极限和功率账本。']],
      formula:'ρ_s=v_⊥/|Ω_s|；|Ω_s|/ν_s，k⊥ρ_s，λ_mfp/L；ε̿=I+σ̿/(jωε₀)',figure:'magnetized-scales',use:'确定等离子体表面仿真采用冷流体、多流体、动力学或全波耦合模型的具体门槛。',caution:'“≫” 与 “≪” 是模型阶次判断，不是通用固定阈值；磁场几何、边界鞘层、非 Maxwell 分布和碰撞算子需按器件重建。',symbols:['cyclotronSigned','gyroradius','meanFreePath','conductivityTensor','nuColl','k']},
    {id:'open-quantum-lindblad',chapter:'advanced-field',title:'开放量子系统：Kraus 映射到 Lindblad 主方程',level:'专题推导',time:37,
      history:'仅用测量反作用谱不能描述退相干、弛豫与环境耦合；密度矩阵和完全正的动力学映射给出开放系统基线。',idea:'用短时 Kraus 映射保持迹与正性，取连续时间极限得到 Markov 主方程。',
      steps:[['定义系统与环境','设系统密度矩阵 ρ、哈密顿量 H；短时约化映射 ρ(t+dt)=Σ_μK_μρK_μ†，Σ_μK_μ†K_μ=I。'],['作短时展开','取 K₀=I−(iH/ℏ+½Σ_jL_j†L_j)dt，K_j=√dt L_j；将其代回映射，保留 O(dt)。'],['得到生成元','ρ̇=−(i/ℏ)[H,ρ]+Σ_j(L_jρL_j†−½{L_j†L_j,ρ})，其中 L_j 是已标定的耗散通道。'],['指定腔例','对单模腔取 L_loss=√κ a、L_gain=√γ a† 作为线性近似；求 〈a〉与光子数动态，注意增益通道的噪声伴随。'],['对接测量','把读出效率和未监测损耗分别列为通道；由主方程算无条件平均，再用条件轨迹描述单次测量记录。']],
      formula:'ρ̇=−(i/ℏ)[H,ρ]+Σ_j[L_jρL_j†−½{L_j†L_j,ρ}]',figure:'lindblad',use:'分析超导微波腔、量子探测器的损耗、放大噪声和退相干如何影响传感读数。',caution:'Lindblad 形式以适当的 Markov、初始态和时间粗粒化条件为前提；强记忆、初始系统环境关联或非线性有源器件需专门模型。',symbols:['densityMatrix','hamiltonian','jumpOperator','lossRate','hbar','etaDetect']},
    {id:'quantum-conditional-trajectories',chapter:'advanced-field',title:'连续监测：无条件退相干与条件量子轨迹',level:'专题推导',time:35,
      history:'相同的平均主方程可对应不同监测方案；单条测量记录会更新对系统状态的知识。',idea:'对一个被同相检波连续监测的通道 c，区分环境耗散 D[c] 与信息更新 H[c]。',
      steps:[['指定监测方式','令 L=√κ c 且 0≤η≤1；同相检测输出的相位由 c 定义，未监测通道仍进入确定性 Lindblad 生成元。'],['定义超算符','D[L]ρ=LρL†−½{L†L,ρ}；H[L]ρ=Lρ+ρL†−Tr[(L+L†)ρ]ρ。'],['写条件方程','在理想白噪声、Itô 约定下 dρ_c=ℒρ_c dt+√η H[L]ρ_c dW，E[dW]=0、dW²=dt。'],['连接记录','归一化记录 dY=√η Tr[(L+L†)ρ_c]dt+dW；求期望时随机项均值消失，恢复 ρ̇=ℒρ。'],['核查观测','对同一个系统比较无条件均值、条件轨迹分布、效率下降和漏检，并与前一章输入折算读出噪声使用一致单位。']],
      formula:'dρ_c=ℒρ_cdt+√η H[L]ρ_c dW；dY=√η Tr[(L+L†)ρ_c]dt+dW',figure:'quantum-trajectories',use:'区分量子测量反作用、环境退相干与有限效率读出对单次微波实验的作用。',caution:'这是指定同相测量归一化和 Markov 白噪声的模型；异相、计数测量和有色环境采用不同轨迹方程，记录单位须重新标定。',symbols:['densityMatrix','jumpOperator','measurementRecord','wienerIncrement','etaDetect','lossRate']},
    {id:'device-domain-certificate',chapter:'advanced-fss',title:'有源器件证书：参数域、饱和与 Lyapunov 内估计',level:'专题推导',time:38,
      history:'抽象的 V̇<0 条件不能直接认证某个 FSS 器件；必须先提取器件、偏置、耦合、热反馈和限幅范围。',idea:'针对给定器件模型建立可复算的参数盒和正向不变集合，以 Lyapunov 子水平集给出吸引域内估计。',
      steps:[['冻结器件版本','记录单元布局、有限阵列边界、偏压回路、器件 I–V/C–V、S 参数、热参数及拟合残差，组成 ẋ=F(x,p,u)。'],['界定声明域','参数 p∈P 含工差、温度和偏置，输入 u∈U 含照射功率与切换；列出硬限幅、热失效边界和模型有效域 X。'],['选工作状态','求每个参数下的平衡 x*(p) 或受迫周期解；若工作状态随参数迁移，证明中须明确共同参考或参数依赖 V。'],['求内估计','构造 Ω_c={x:V(x)≤c}⊂X，在所有 p∈P、x∈Ω_c\{x*} 验证 V̇<0，并证明 Ω_c 正向不变；得吸引域的保守内估计。'],['报告反例与裕度','以多初值、电压切换、温漂和功率阶跃寻找共存振荡；报告最小 V̇ 裕度与模型误差界，区分数值候选和严格证书。']],
      formula:'Ω_c={x:V(x)≤c}⊂X；sup_{p∈P, x∈Ω_c\{x*}} ∇V·F(x,p,u)<0（无外扰基线）',figure:'certificate-domain',use:'为具体 PIN/变容二极管/有源放大单元阵列准备可复现的大范围稳定性认证输入。',caution:'这里给出生成证书的方法，未取得具体器件网表和参数实测，不能称其已经被认证；有非零时变输入时需另用 ISS 或周期轨道证书。',symbols:['lyapunovV','certifiedSet','paramBox','arrayState','Vbias','Ttemp']},
    {id:'device-robust-certificate',chapter:'advanced-fss',title:'有源阵列稳健证书：扰动、热反馈与周期切换',level:'专题推导',time:36,
      history:'功率脉冲、偏压切换与热反馈让固定参数的吸引域声明不足以覆盖真实工作序列。',idea:'把模型误差和外扰显式纳入耗散不等式，求最终有界范围与切换时的证书连接条件。',
      steps:[['写扰动模型','在已认证的 X、P 内写 ẋ=F(x,p)+B(x,p)w，|w|≤w_max，温度状态及偏压限幅不可省略。'],['证 ISS 型不等式','若 V 满足 α₁(|z|)≤V≤α₂(|z|)、V̇≤−α₃(|z|)+γ(|w|)，则在扰动界内得到输入到状态的有界性，而非零扰动下收敛到精确原点。'],['算边界裕度','在 V=c 边界验证 sup_{p,w} V̇<0，得到鲁棒正向不变集；用参数区间或 SOS 证书时还须验证求解器误差。'],['处理切换','偏置模式 i→j 切换时核对 V_j(x)≤c_j 对所有来自 Ω_i 的可达状态成立；若需驻留时间，写明最短切换间隔。'],['用实测收紧集合','比较阶跃、过驱、高低温、通道耦合和开短故障试验；发现模型残差超界就撤回或收缩证书范围。']],
      formula:'V̇≤−α₃(|z|)+γ(|w|)；sup_{x∈∂Ω_c,p∈P,|w|≤w_max} V̇<0',figure:'certificate-robust',use:'把有源雷达罩“稳定”的表述转为偏压、入射功率、温度、切换速率和器件公差均有边界的测试声明。',caution:'一般模型不一定存在可计算证书；ISS、SOS 或区间计算仅对其假设、参数域和验证误差有效，无法替代器件实测。',symbols:['lyapunovV','certifiedSet','paramBox','disturbanceW','Ttemp','Vbias']},
    {id:'localization-3d-loss',chapter:'application',title:'三维耗散无序介质：局域化与吸收分账',level:'专题推导',time:36,
      history:'三维复杂介质的透射降低同时可能来自吸收、反射、开口漏能或相干局域化；一维 ln T 斜率不能直接移用。',idea:'先建立包含所有通道的功率闭合，再在有损与低损对照上比较有限尺寸和时间空间分布。',
      steps:[['定完整端口','给定频率、偏振和入射模式，统计全部透射与反射传播通道及侧向辐射；与体耗散一起检查 T_all+R_all+L_side+A=1。'],['提取耗散','用复 ε、μ、σ 的频散和样品热量测量约束 A；样品厚度、封边与界面粗糙度需同步记录。'],['做无损对照','保持随机几何，数值置为近似无损的材料参数，对照有损样本的尺寸标度和驻留时间；这一对照是模型推断而非直接实验事实。'],['比较空间时域量','脉冲透射的横向展宽 w²(t) 与总透射幅值分开分析；在合适几何中吸收常主要改变总强度，但非均匀吸收仍可改变形状。'],['声明证据等级','同时报告多尺寸多实现统计、所有通道能量闭合及吸收参数区间；单条衰减曲线不足以认定三维 Anderson 转变。']],
      formula:'T_all+R_all+L_side+A=1；w²(t)=〈r_⊥²〉_I−〈r_⊥〉_I²',figure:'localization-3d',use:'在含损耗的泡沫、晶格或多孔罩体中区分带外散射抑制与真正相干局域化证据。',caution:'横向展宽独立于吸收只在近似均匀吸收及适当测量条件下成立；矢量近场、边界与共振损耗会破坏简单判据。',symbols:['Ttotal','Rtotal','sideLeak','absorption','transverseWidth','sampleLength']},
    {id:'localization-3d-scaling',chapter:'application',title:'三维有限尺寸标度：导通量与移动边界',level:'专题推导',time:35,
      history:'三维局域化涉及无限系统极限；实验和仿真只能用多个有限尺寸、多个无序实现推断临界行为。',idea:'固定材料和边界条件，按尺寸 L 扫描无量纲导通量 g 的分布和 β(g)，同时将吸收长度作为独立尺度。',
      steps:[['定义传播通道','在同一频率与边界下得到透射矩阵 t，令 g=Tr(t†t)=Σ_n τ_n；必须包含所宣称的传播通道。'],['控制三维尺度','各方向按同一纵横比放大 L，保持随机统计、填充率和表面封边；每个 L 做足够独立实现并给出置信区间。'],['计算有限差分','用 β_eff≈[ln g(L₂)−ln g(L₁)]/ln(L₂/L₁) 描述有限尺寸趋势；检验量级、频率和尺寸窗口的敏感性。'],['显式引入吸收','测或拟合吸收长度 L_a；如果 L 与 L_a 可比，损耗也会降低 g，需做吸收修正、时域形状或低损对照后再比较 β。'],['判断迁移边','在控制损耗后观察不同尺寸的标度流向和临界频率候选；有限样本只能给移动边界的估计及不确定度，不能直接证明无限体系相变。']],
      formula:'g=Tr(t†t)；β_eff≈Δln g/Δln L；同时报告 L/L_a',figure:'localization-scaling',use:'设计三维无序介质频率扫描和样品尺寸系列，避免把吸收造成的低透射当作强局域化。',caution:'经典无损单参数标度不自动适用于含强耗散、增益或非厄米结构；模型和临界指数必须针对具体材料重验。',symbols:['dimensionlessG','betaScale','absorptionLength','sampleLength','Ttotal','absorption']},
    {id:'radome-batch-plan',chapter:'application',title:'成品罩体批次：抽样、追溯与材料卡',level:'专题推导',time:36,
      history:'试片参数不能直接代表曲面成品；制造批次、局部厚度、孔隙与固化差异会影响热、力、电磁响应。',idea:'将批次、位置、方向、温度、仪器和不确定度一起记录，再逐级建立可复用材料卡。',
      steps:[['定义母体','以实际成品罩体批次 b 为母体，记录工艺、铺层、固化、胶层、金属/ITO 图案、罩体坐标与版本号。'],['分层抽样','按批次×曲率位置×层向/面内方向×试样/成品分层，预先选样本数与随机化方案；对损毁测试另做同批见证件。'],['建立原始记录','逐条记录 k∥(T)、k⊥(T)、ρc_p(T)、α(T)、C(T)、R_K、片阻、ε*(f,T)、厚度/孔隙率以及仪器校准和时间。'],['估计变异','用 y_bij=μ+u_b+v_bi+ε_bij 分开批间、批内位置和重复测量方差，并记录相关性；样本少时保留宽区间。'],['做成品对照','在同批成品测热像、位移、复 S 参数与波束指标，比较试样材料卡的预测误差；超出预定范围就修正模型并标识版本。']],
      formula:'y_bij=μ+u_b+v_bi+ε_bij；σ_total²=σ_batch²+σ_position²+σ_repeat²（独立基线）',figure:'radome-batch',use:'为共形轻量化 FSS/FSR 雷达罩建立可追溯的批次材料库和电磁—热—力验证记录。',caution:'这是一套采样与记录方案；目前没有用户的罩体批次原始数据，页面不提供任何虚构材料数值或合格率。方差相加要求分量独立。',symbols:['batchIndex','positionIndex','batchVariance','kHeat','alphaT','Rinterface']},
    {id:'radome-batch-prediction',chapter:'application',title:'批次数据到罩后指标：分层反演与预测区间',level:'专题推导',time:36,
      history:'单件罩体的拟合残差不能代表未来批次的波束质量；预测时应把批次差异和仪器不确定度一起传播。',idea:'将热力材料参数的分层估计接入全波和结构模型，用未参与拟合的批次检验外推能力。',
      steps:[['分层估计参数','对各批次建立 p_b=p_global+δ_b，记录 δ_b 的协方差及位置相关；将计量误差和真实批次散布分开估计。'],['构造成品正问题','给定环境温度、功率、曲率、角度与偏振，求温升和形变，再经电磁模型得到 q=(插损、透射相位、波束偏差等)。'],['传播多级误差','对局部线性近似用 Cov(q)≈G_p Cov(p)G_pᵀ+Σ_model+Σ_measure；对阈值和强非线性指标做整批次蒙特卡洛。'],['验证跨批预测','预留整批作为外部检验，比较预测区间覆盖率、最差工况及偏差；只在同件样品内留点会高估跨批泛化。'],['发布材料卡版本','每次提交需附批次样本数、温频范围、参数区间、仪器/校准、模型版本和质量控制；缺失字段保持“未测”，不可插值冒充实测。']],
      formula:'p_b=p_global+δ_b；Cov(q)≈G_p Cov(p)G_pᵀ+Σ_model+Σ_measure',figure:'batch-prediction',use:'评价同设计不同制造批次的透波窗插损、相位稳定与罩后波束预测可信度。',caution:'没有批次实测就只能建立流程和数据模式，无法给出实际分布或验收结论；线性协方差式亦不能涵盖尾部失效与模型偏差。',symbols:['paramVector','batchIndex','batchVariance','Gprediction','covP','observationVector']}
  );
  A.lessons.sort((a,b)=>A.chapters.findIndex(c=>c.id===a.chapter)-A.chapters.findIndex(c=>c.id===b.chapter));
  Object.assign(window.SYMBOL_CATALOG,{
    collisionPair:['C_st','物种间碰撞算子','分布率','s 与 t 的速度空间交换项，具体单位随 f 定义。','material'],
    momentumExchange:['R_st','物种间动量交换率','N/m³','对 C_st 取动量矩得到的体力。','power'],
    cyclotronSigned:['Ω_s','带符号回旋频率','s⁻¹','q_s B₀/m_s，符号决定 Hall 响应方向。','wave'],
    conductivityTensor:['σ̿','电导率张量','S/m','电流对矢量电场的线性局域响应。','material'],
    gyroradius:['ρ_s','回旋半径','m','垂直速度除以回旋频率绝对值。','length'],
    densityMatrix:['ρ','密度矩阵','1','开放量子系统的归一化正半定状态。','material'],
    hamiltonian:['H','系统哈密顿量','J','系统的相干演化生成元。','power'],
    jumpOperator:['L_j','耗散或监测通道算符','s⁻¹/²','进入 Lindblad 耗散子的跳跃算符。','circuit'],
    lossRate:['κ','损耗率','s⁻¹','单模通道的能量衰减率约定。','wave'],
    measurementRecord:['dY','归一化测量记录增量','s¹/²','白噪声约定下的随机读出增量。','wave'],
    wienerIncrement:['dW','Wiener 噪声增量','s¹/²','Itô 约定中 dW²=dt。','wave'],
    certifiedSet:['Ω_c','已认证子水平集','状态域','满足不变性与导数条件的状态集合。','circuit'],
    paramBox:['P','器件参数域','混合','偏置、温度、公差和拟合参数的范围。','material'],
    disturbanceW:['w','外部扰动','混合','照射、供电、热环境或模型残差的边界化输入。','wave'],
    Ttotal:['T_all','全通道透射','1','所有指定传播通道的功率透射和。','power'],
    Rtotal:['R_all','全通道反射','1','所有指定传播通道的功率反射和。','power'],
    sideLeak:['L_side','侧向漏能','1','超出主入射与出射端口的辐射能量比。','power'],
    absorption:['A','吸收率','1','材料真实耗散功率与输入功率之比。','power'],
    transverseWidth:['w²(t)','横向展宽方差','m²','时域透射强度分布的空间二阶中心矩。','length'],
    absorptionLength:['L_a','吸收长度','m','规定模式和材料下的衰减特征长度。','length'],
    batchIndex:['b','制造批次索引','1','同一工艺批次的标识，不表示测量值。','material'],
    positionIndex:['i','罩体位置索引','1','成品罩体上的抽样位置。','material'],
    batchVariance:['σ_batch²','批间方差','量²','制造批次对被测量变异的贡献。','power']
  });
  for(const l of A.lessons)if(l.symbols)window.SYMBOL_MAP[l.id]=l.symbols;
  Object.assign(A.specialReferences,{
    'magnetized-multispecies':{label:'MIT OCW · Plasma Transport Theory：多物种磁化碰撞输运',url:'https://ocw.mit.edu/courses/22-616-plasma-transport-theory-fall-2003/'},
    'magnetized-kinetic-boundary':{label:'MIT OCW · Classical Transport in Magnetized Plasma',url:'https://ocw.mit.edu/courses/22-616-plasma-transport-theory-fall-2003/pages/lecture-notes/'},
    'open-quantum-lindblad':{label:'MIT OCW · Open Quantum Systems, Chapter 8',url:'https://ocw.mit.edu/courses/22-51-quantum-theory-of-radiation-interactions-fall-2012/b24652d7f4f647f05174797b957bd3bf_MIT22_51F12_Ch8.pdf'},
    'quantum-conditional-trajectories':{label:'Primary research · Stochastic master equation and continuous measurement',url:'https://arxiv.org/abs/1410.7231'},
    'device-domain-certificate':{label:'MIT · Lyapunov invariant sets and region of attraction',url:'https://underactuated.mit.edu/lyapunov.html'},
    'device-robust-certificate':{label:'MIT · Robust Lyapunov and SOS certificates',url:'https://underactuated.mit.edu/lyapunov.html'},
    'localization-3d-loss':{label:'Primary research · Three dimensional transverse width and absorption',url:'https://arxiv.org/abs/1211.0471'},
    'localization-3d-scaling':{label:'Primary research · Finite size scaling of 3D light localization',url:'https://arxiv.org/abs/2408.04853'},
    'radome-batch-plan':{label:'NIST · Thermophysical measurement uncertainty',url:'https://www.nist.gov/publications/assessing-measurement-uncertainty-thermophysical-properties'},
    'radome-batch-prediction':{label:'NIST · Batch certified thermal reference material',url:'https://www.nist.gov/publications/certification-standard-reference-materialr-1450e-fibrous-glass-board'}
  });
  A.derivationPaths.push(
    {name:'磁化多物种：从碰撞到张量色散',summary:'碰撞守恒 → 多流体矩阵 → 回旋和自由程判据 → 全波边界',ids:['collision-kinetics','magnetized-multispecies','magnetized-kinetic-boundary']},
    {name:'开放量子系统：从反作用到条件轨迹',summary:'测量反作用 → 完全正动力学 → 连续监测记录',ids:['quantum-backaction','open-quantum-lindblad','quantum-conditional-trajectories']},
    {name:'有源器件：从全局条件到参数域证书',summary:'周期解 → Lyapunov 内估计 → 扰动与切换',ids:['nonlinear-array-periodic','nonlinear-array-global','device-domain-certificate','device-robust-certificate']},
    {name:'三维耗散局域化：从功率到标度',summary:'一维基线 → 三维能量分账 → 多尺寸标度',ids:['localization-transfer','localization-3d-loss','localization-3d-scaling']},
    {name:'罩体批次：从试片到跨批预测',summary:'热力计量 → 分层抽样 → 成品与跨批验证',ids:['thermo-parameter-metrology','thermo-parameter-inference','radome-batch-plan','radome-batch-prediction']}
  );
  const idx=A.coverageAudit.findIndex(x=>x.title==='后续研究边界');
  if(idx>=0)A.coverageAudit.splice(idx,1);
  A.coverageAudit.push(
    {title:'磁化多物种碰撞',status:'第 11 版专题',details:'成对动量交换、受限冷流体张量和回旋/碰撞/有限拉莫尔半径模型选型。',ids:['magnetized-multispecies','magnetized-kinetic-boundary']},
    {title:'开放量子系统',status:'第 11 版专题',details:'完全正短时映射、Lindblad 生成元与同相连续监测轨迹。',ids:['open-quantum-lindblad','quantum-conditional-trajectories']},
    {title:'具体器件稳定性证书',status:'第 11 版流程',details:'参数域、饱和与热反馈的 Lyapunov 内估计，以及扰动和切换证书条件；需器件模型才能实际认证。',ids:['device-domain-certificate','device-robust-certificate']},
    {title:'三维耗散局域化',status:'第 11 版专题',details:'全通道能量分账、时空诊断和有限尺寸标度；吸收不能简单视作局域化。',ids:['localization-3d-loss','localization-3d-scaling']},
    {title:'成品罩体批次数据',status:'第 11 版流程',details:'批次×位置×方向采样、分层方差、材料卡和跨批预测区间；真实数值等待试验录入。',ids:['radome-batch-plan','radome-batch-prediction']},
    {title:'模型与实测待闭环',status:'仍需专案',details:'具体等离子体分布与磁场、量子器件环境谱、有源单元网表、三维无序样本及罩体实测批次尚未提供，不能宣称已获得这些器件的验证结论。',ids:[]}
  );
})();
