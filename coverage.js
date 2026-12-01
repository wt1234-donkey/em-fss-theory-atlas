/* Coverage audit: explicit bridges from field theory to FSS/FSR engineering. */
(function(){
  'use strict';
  const A=window.ATLAS;
  A.lessons.push(
    {id:'anisotropic-media',chapter:'wave',title:'各向异性介质与张量本征波',level:'补充主线',time:25,history:'晶体光学与人工介质表明，介电响应可能依赖场方向；雷达罩纤维增强层及印刷网格也可能表现为各向异性。',idea:'用张量 D=ε·E 替代标量 εE，电场方向与位移矢量一般不平行。',steps:[['写本构关系','在固定频率的线性局域介质中 D=ε̿(ω)·E，B=μ̿(ω)·H；对无源耗散需检验采用 e^{+jωt} 约定时的功率符号。'],['求平面波本征问题','令 E,H∝e^{−jk·r}，由 k×E=ωB、k×H=−ωD 得 k×μ̿⁻¹·(k×E)+ω²ε̿·E=0。'],['找可传播模式','非零 E 要求相应的 3×3 算子行列式为零；本征矢给偏振，本征值关系给波数与方向，法向 D 由 k·D=0 限制。'],['界面匹配','切向 E、H 连续；在斜入射时一般要匹配两种本征波，TE/TM 未必仍能独立求解。'],['在 FSS 中验证','旋转织物、蜂窝或 ITO 纹理方向并比较 x/y 与多方位响应，不能用单一标量 ε 替代已观察到的偏振耦合。']],formula:'D=ε̿·E   [k×μ̿⁻¹(k×·)+ω²ε̿]E=0',figure:'polarization',use:'识别轻质支撑、PET/ITO 和层压纤维的方向依赖，校核宽角双极化设计。',caution:'本征方程假设均匀、局域、线性介质；复杂周期复合材料的有效张量可能随横向波矢变化。',symbols:['E','D','H','B','epsilon','mu','k','theta']},
    {id:'causal-dispersion',chapter:'guide',title:'色散、因果性与复介电参数',level:'补充主线',time:24,history:'材料极化对电场有有限响应时间，频域参数因此随频率变化；Kramers–Kronig 关系把色散与损耗联系起来。',idea:'实际材料的复响应受因果性约束，跨宽频带不能随意指定独立的介电常数实部和虚部。',steps:[['写因果卷积','D(t)=ε₀E(t)+∫₀∞χ(τ)E(t−τ)dτ；只依赖过去的输入。'],['变成频域参数','在 e^{+jωt} 下 ε(ω)=ε₀+∫₀∞χ(τ)e^{−jωτ}dτ，故 D(ω)=ε(ω)E(ω)。'],['检查耗散号','对被动介质采用本网站时间约定，若写 ε=ε′−jε″，则 ε″≥0；时间平均介质损耗密度 p=ωε″|E|²/2（无额外电导时）。'],['理解实虚部关联','解析性导致适当扣除高频常数后的实部与虚部满足 Hilbert 变换关系；只给单频 ε′、tanδ 不能确定全带频散。'],['落实仿真','2–40 GHz 分别核对介质参数、薄膜片阻与基板损耗；比较模型频带外插值，并用测量约束参数。']],formula:'D(ω)=ε(ω)E(ω)   ε=ε′−jε″   p_loss=ωε″|E|²/2',figure:'material',use:'检验超宽频 FSR 中 PET、5880、ITO 与电阻膜的材料数据设置。',caution:'色散介质的电磁储能通常不能直接写成简单的 ½ε|E|²；有磁损耗、传导电流时需分别计入。',symbols:['epsilon','omega','E','D','Ploss','f']},
    {id:'antenna-receive',chapter:'guide',title:'接收天线、有效孔径与链路功率',level:'补充主线',time:24,history:'互易性将发射方向图同接收能力联系起来；有效孔径把入射功率密度映射为负载上的可用功率。',idea:'罩体的透射损失和相位误差最终体现在接收功率、天线增益与指向上。',steps:[['定义入射能流','均匀平面波入射功率密度 S_inc=|E_inc|²/(2η)，注意极化与传播方向。'],['定义有效孔径','共轭匹配且极化匹配时 A_e=P_av/S_inc；对通常的互易天线 A_e=Gλ²/(4π)。'],['扣除失配','极化不匹配因子 0≤ρ_pol≤1，接收功率 P_rec≈S_inc A_e ρ_pol×端口匹配因子。'],['构造自由空间链路','发射功率 P_t、增益 G_t、距离 R 时 S≈P_tG_t/(4πR²)，代入接收有效孔径得 Friis 关系。'],['连接罩体','若罩体使孔径场出现非均匀透射，相干增益变化不能只用单点 |S₂₁|² 代替；需积分罩后孔径场并比较有罩/无罩方向图。']],formula:'A_e=Gλ²/(4π)   P_r=P_tG_tG_r(λ/4πR)²（理想匹配）',figure:'radome',use:'从 FSS 通带插损延伸到雷达罩整机的有效孔径、接收灵敏度与波束质量。',caution:'Friis 公式要求远场、极化及阻抗匹配、自由空间直视链路；罩体近场和多次散射需联算。',symbols:['E','Svec','eta','lambdaWave','Ggain','Ae','S21']},
    {id:'babinet-fss',chapter:'periodic',title:'巴比涅互补原理与贴片—缝隙 FSS',level:'补充主线',time:25,history:'电磁巴比涅原理把金属图案与互补开口关联起来；它为贴片型与开槽型 FSS 的成对设计提供初始直觉。',idea:'把金属区域与空隙区域互换，同时交换电磁激励角色，可比较相互补充的散射响应。',steps:[['构造互补平面','同一无限平面上，原结构的 PEC 区域与开口区域互换，形成互补结构；保留相同图案尺度和周期。'],['应用电磁对偶','在理想零厚度 PEC、两侧均匀相同媒质条件下，以相互正交的互补极化比较两者的透反射；场的电磁对偶是必要条件。'],['观察 LC 对应','贴片间隙集中电场、呈电容性；互补开槽的电流和磁场路径可以产生对应的带阻或带通特征。'],['检查功率通道','只在零级单传播模条件下以简单互补的 t/r 关系推断频谱；高阶衍射级、极化转换会改变标量比较。'],['回到实际基板','基板、铜厚、片阻和多层加载打破理想互补条件；对互补候选分别仿真 TE/TM 和斜入射，不把谐振点强行视作完全相同。']],formula:'金属域 ↔ 开口域；电磁对偶需同时交换互补激励的极化',figure:'fss',use:'从已有单连通金属 FSS 生成对应的开槽种子，比较宽阻带和寄生透射。',caution:'“互补图案”不意味着同极化下 S₂₁ 曲线互为 1−S₂₁；严格关系依赖理想屏、媒质与极化定义。',symbols:['E','H','S11','S21','p','theta']},
    {id:'multimode-s',chapter:'periodic',title:'多模 S 矩阵、功率归一化与吸收闭合',level:'补充主线',time:28,history:'周期表面随频率与角度可开启多个 Floquet 模；单独看零级 S₂₁ 容易把衍射功率误计成吸收。',idea:'把每个传播衍射级和两个偏振都当作独立端口，以功率波统一记账。',steps:[['列出模式','对每个 (m,n) 求 k_t,mn=k_t,inc+G_mn，k_z,mn²=k²−|k_t,mn|²；只把实法向功率的传播级计入远场功率。'],['功率归一化','定义入射功率波向量 a 与出射 b=Sa，令 a†a、b†b 分别等于端口总功率；不同介质的场幅度不能直接逐项相加。'],['无损被动条件','无损且收录全部传播模时 S†S=I；有材料耗散时 I−S†S 为半正定矩阵。'],['单次入射功率闭合','仅激励入射端口 q，A_q=1−Σ_p|S_pq|²；求和包含反射、透射、同极化、交叉极化的全部传播端口。'],['检验 FSR 曲线','在高频与大角端核对打开的级次、端口模式数及收敛；当旧端口集合改变时，曲线上的突变可能来自模式开启。']],formula:'b=Sa   A_q=1−Σ_p|S_pq|²   无损全端口：S†S=I',figure:'grating',use:'检查 2–40 GHz 平均吸收率及宽角 FSS 的零级透射与额外散射。',caution:'倏逝模虽不在远区功率和中，却参与近场耦合；端口必须按真实功率归一化。',symbols:['M','S21','S11','Aabs','ktmn','kz','Gvec']},
    {id:'rayleigh-surface',chapter:'advanced-field',title:'Rayleigh 异常、导模耦合与表面波',level:'补充主线',time:27,history:'光栅级次擦边开启的 Rayleigh 条件与表面/泄漏模被周期调制耦合的谐振机制可能在谱线上相邻出现。',idea:'一个是通道的传播阈值，另一个涉及结构自身的模式；要用色散、场分布及功率检查区分。',steps:[['查衍射阈值','级次 (m,n) 满足 |k_t,inc+G_mn|=k_medium 时 k_z,mn=0，处于擦边传播的 Rayleigh 条件。'],['查结构模式','单独求层状结构或周期单元的导模色散 β_mode(ω)，周期耦合条件 β_mode≈|k_t,inc+G_mn|。'],['对比局部场','若频点处基板/界面上有长程横向能流和强局部驻波，进一步检查是否有导模或泄漏模参与。'],['区分谱线特征','阈值线由晶格和介质决定；谐振线也受厚度、材料和图案影响。移动周期与介质厚度做两组扰动比单看透射谷更可靠。'],['避免数值假象','在 k_z≈0 附近增密频率、角度采样并检查 Floquet 端口收敛，近阈值的格林函数/端口归一化可能数值敏感。']],formula:'Rayleigh：|k_t+G_mn|=k   导模耦合：β_mode≈|k_t+G_mn|',figure:'grating',use:'追踪宽阻带内突然出现的通带尖峰、窄吸收谷或大角失稳。',caution:'Rayleigh 条件本身只是某衍射级的阈值，并不保证有强共振；两个机制可能同时发生。',symbols:['k_t','Gvec','ktmn','kz','beta','p','theta']},
    {id:'filter-synthesis',chapter:'line',title:'滤波器原型、极点零点与 FSS 多层综合',level:'补充主线',time:28,history:'微波滤波器的原型与耦合网络用可控通带纹波、边带陡度及传输零点指导物理结构的设计。',idea:'先从目标频谱确定响应阶数和零点，再映射到可实现的片层、间距和耦合。',steps:[['明确规范化目标','给定通带边界、允许纹波、阻带频率及抑制；把物理频率映射为归一化低通变量 Ω。'],['选择理想原型','等纹波 Chebyshev 原型满足 |S₂₁|²=1/[1+ε²T_N²(Ω)]；N 控制过渡陡度，ε 控制通带纹波。'],['安排传输零点','引入有限频传输零点时需要可实现的额外耦合路径或谐振支路；仅增加层数不保证恰好产生目标零点。'],['映射多层 FSS','将每层等效为频变片导纳，间隔层给相移；用 ABCD 矩阵级联，再拟合全波得到层间耦合和损耗。'],['扩展宽角双极化','原型是给定端口阻抗下的目标；每个入射角的 Z_TE/TM 与耦合都变化，需对频率–角度–极化的最坏值再优化。']],formula:'|S₂₁|²=1/[1+ε²T_N²(Ω)]（理想等纹波原型）',figure:'circuit',use:'为 1.5–1.7 GHz 通带、2–18 GHz 分段阻带确定多层阶数与传输零点策略。',caution:'原型公式对应理想、无损、匹配的设计模型；真实 FSS 的高阶 Floquet 模和有限阵列不由标量原型描述。',symbols:['S21','M','Ys','ZTE','ZTM','f']},
    {id:'mom-efie',chapter:'method',title:'矩量法：电场积分方程到阻抗矩阵',level:'补充主线',time:29,history:'矩量法将满足边界条件的积分方程离散为线性矩阵，是导体图案电流、有限阵列与特征模计算的重要起点。',idea:'未知量从空间电场改为表面电流；先选基函数，再用测试函数把连续边界残差变为矩阵方程。',steps:[['写 PEC 边界','在金属表面 n×(E_inc+E_scat[J_s])=0；散射场通过相应环境的格林函数由 J_s 计算。'],['展开未知电流','用保持切向电流连续的基函数 f_n，写 J_s(r)≈Σ_n I_n f_n(r)。'],['测试边界残差','对每个测试函数 w_m 积分，得到 Z_mn=⟨w_m,E_scat[f_n]⟩，V_m=−⟨w_m,E_inc⟩。'],['求系数并还原场','解 ZI=V，回代得到导体电流与散射场；频率和入射方向改变时通常需要重新装配或求解。'],['工程校核','网格加密、基函数选择、奇异核积分、边缘电流与能量闭合均要检查；周期阵列要使用周期格林函数或周期全波边界。']],formula:'J_s≈Σ_n I_n f_n   Z_mn=⟨w_m,E_scat[f_n]⟩   ZI=V',figure:'field',use:'读懂 FSS 的金属表面电流分布、有限阵列边缘效应与特征模结果。',caution:'积分方程符号受测试内积与散射场定义影响；有介质层时需用相应多层格林函数或耦合积分方程。',symbols:['Js','G','Zn','Jn','E','S21']},
    {id:'fem-pml',chapter:'method',title:'有限元弱形式与 PML 吸收边界',level:'补充主线',time:27,history:'有限元把旋度方程投影到网格基函数，PML 用复坐标拉伸模拟开放空间的出射波。',idea:'先从 Maxwell 方程建立频域弱式，再把截断边界的反射误差与真实结构损耗区分。',steps:[['写频域方程','在 e^{+jωt} 下且按外加电流 J_s 定义，∇×(μ⁻¹∇×E)−ω²εE=−jωJ_s；材料损耗写入复本构参数。'],['乘测试函数并分部积分','对测试场 v 积分旋度项，得到体积分 ∫(∇×v*)·μ⁻¹(∇×E)−ω²v*·εE dV；边界项由端口或辐射条件确定。'],['边元离散','用保证切向场连续的边元近似 E=Σ e_n N_n，组装稀疏矩阵；保持界面上的切向边界条件。'],['设置开放边界','PML 把坐标延拓为复路径，使向外传播波在计算域内衰减；理想匹配基于连续方程和合适材料设置。'],['做收敛检查','改变空气层厚度、PML 厚度/吸收轮廓、网格与端口模数，记录 S 参数和功率平衡；不能把 PML 吸收的外逸功率算作材料吸收。']],formula:'∇×μ⁻¹(∇×E)−ω²εE=−jωJ_s   E≈Σe_nN_n',figure:'cell',use:'核对 CST/HFSS 有限元及有限雷达罩模型的开放边界、网格和吸收功率定义。',caution:'弱式边界项、源符号及 PML 实现随求解器约定而变；PML 对导模、斜入射或不连续材料需特别检查。',symbols:['E','mu','epsilon','omega','J','S11','S21']},
    {id:'fdtd-cfl',chapter:'method',title:'Yee 网格、时域更新与 CFL 稳定条件',level:'补充主线',time:24,history:'交错网格让 E 与 H 在时间、空间错位更新，可一次时域激励得到宽带频谱。',idea:'离散 Maxwell 旋度方程时，时间步必须足够小，传播波才不会在网格上数值发散。',steps:[['交错存储','E 分量在网格边上、H 分量在网格面中心；E 与 H 的更新时间错开半步。'],['中心差分旋度','由 ∂B/∂t=−∇×E 与 ∂D/∂t=∇×H−J 分别更新 H 和 E，并按材料参数处理每一网格边/面。'],['给均匀正交网格限制','在无损均匀介质中 Δt≤1/[v√(Δx⁻²+Δy⁻²+Δz⁻²)]，v=1/√(με)；保守取模型中最快波速。'],['设周期与开放边界','周期单元使用匹配的 Bloch 相移，开放区域用吸收层；宽带斜入射的时间边界实现需要专门检查。'],['求宽带响应','做 DFT 提取复 S 参数；延长时间窗至储能衰减，检查时窗、网格和时间步收敛。']],formula:'Δt_CFL≤[v√(Δx⁻²+Δy⁻²+Δz⁻²)]⁻¹',figure:'cell',use:'理解时域宽频仿真中高 Q 寄生峰、时窗不足和数值发散的原因。',caution:'CFL 是稳定性上限而非精度保证；非均匀网格、色散材料和特殊边界需按实际算法验证。',symbols:['E','H','D','B','epsilon','mu','f']},
    {id:'rcs-radome',chapter:'application',title:'散射截面、罩体散射与整机评估',level:'补充主线',time:25,history:'雷达散射截面用远场散射强度相对入射功率密度表征目标可探测性；透波罩同时影响天线波束和罩体自身散射。',idea:'定义观测方向和极化后，分开计算结构散射、天线工作时的透波效应与整机响应。',steps:[['分解入射与散射场','给定平面波 E_inc，在远区提取 E_scat；采用相同的入射极化基底与参考方向。'],['定义双站散射截面','σ(θ_s,φ_s)=lim_{r→∞}4πr²|E_scat|²/|E_inc|²；收发同向回视为单站情形，需标明极化通道。'],['区分透射和散射','|S₂₁| 描述周期样件的一个端口透射，不能直接推出有限罩体的 RCS；边缘、曲率和天线终端会贡献散射。'],['联算实际系统','建立罩体、支撑、接缝及天线/负载，比较有罩/无罩方向图、单站/双站 RCS 和指定角域。'],['核对测量','校准自由空间参考、时门和背景散射，报告频率、极化、姿态与入射角；大角度指标取最坏情形。']],formula:'σ=lim_{r→∞}4πr²|E_scat|²/|E_inc|²',figure:'radome',use:'将 FSS 透波指标与雷达罩有限结构的散射及雷达应用验证连接。',caution:'RCS 定义使用同一场幅归一化和远区条件；工作天线的辐射与受照散射是不同测试工况。',symbols:['E','S21','theta','azimuth','rFar','S11']}
  );
  A.lessons.sort((a,b)=>A.chapters.findIndex(c=>c.id===a.chapter)-A.chapters.findIndex(c=>c.id===b.chapter));
  Object.assign(window.SYMBOL_CATALOG,{
    lambdaWave:['λ','自由空间波长','m','λ=c₀/f，决定接收有效孔径及自由空间传播损耗。','wave'],
    Ggain:['G','天线功率增益','1','相对于各向同性辐射的指定方向增益，包含效率。','angle'],
    Ae:['A_e','接收有效孔径','m²','匹配且极化对齐条件下可用接收功率与入射功率密度之比。','power'],
    rFar:['r','远区观测距离','m','从目标散射中心到远场观测点的距离。','length']
  });
  Object.assign(window.SYMBOL_MAP,{
    'anisotropic-media':['E','D','H','B','epsilon','mu','k','theta'],
    'causal-dispersion':['epsilon','omega','E','D','Ploss','f'],
    'antenna-receive':['E','Svec','eta','lambdaWave','Ggain','Ae','S21'],
    'babinet-fss':['E','H','S11','S21','p','theta'],
    'multimode-s':['M','S21','S11','Aabs','ktmn','kz','Gvec'],
    'rayleigh-surface':['k_t','Gvec','ktmn','kz','beta','p','theta'],
    'filter-synthesis':['S21','M','Ys','ZTE','ZTM','f'],
    'mom-efie':['Js','G','Zn','Jn','E','S21'],
    'fem-pml':['E','mu','epsilon','omega','J','S11','S21'],
    'fdtd-cfl':['E','H','D','B','epsilon','mu','f'],
    'rcs-radome':['E','S21','theta','azimuth','rFar','S11']
  });
  Object.assign(A.specialReferences,{
    'anisotropic-media':{label:'MIT OCW · 各向异性媒质中的波',url:'https://ocw.mit.edu/courses/22-611j-introduction-to-plasma-physics-i-fall-2003/pages/lecture-notes/'},
    'causal-dispersion':{label:'MIT OCW · Advanced Electromagnetism（色散材料）',url:'https://ocw.mit.edu/courses/6-635-advanced-electromagnetism-spring-2003/pages/lecture-notes/'},
    'antenna-receive':{label:'MIT OCW · 接收天线与有效孔径',url:'https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/MIT6_013S09_lec19.pdf'},
    'babinet-fss':{label:'Falcone 等 (2004) · Babinet 原理与超表面',url:'https://doi.org/10.1103/PhysRevLett.93.197401'},
    'multimode-s':{label:'MIT OCW · 周期结构的电磁波',url:'https://ocw.mit.edu/courses/6-635-advanced-electromagnetism-spring-2003/resources/mar19_1/'},
    'rayleigh-surface':{label:'Bruno 等 · Wood 异常附近的周期散射',url:'https://arxiv.org/abs/1704.01017'},
    'filter-synthesis':{label:'IEEE · 微波滤波器综合与全波设计',url:'https://ieeexplore.ieee.org/document/8984411/'},
    'mom-efie':{label:'MIT OCW · Method of Moments in Electromagnetics',url:'https://ocw.mit.edu/courses/6-635-advanced-electromagnetism-spring-2003/resources/mar10/'},
    'fem-pml':{label:'MIT OCW · Perfectly Matched Layers',url:'https://ocw.mit.edu/courses/18-369-mathematical-methods-in-nanophotonics-spring-2008/resources/pml/'},
    'fdtd-cfl':{label:'MIT · FDTD Yee 网格与 CFL 稳定性讲义',url:'https://math.mit.edu/~stevenj/18.369/spring16/Computation-18.369.pdf'},
    'rcs-radome':{label:'MIT OCW · 电磁散射理论',url:'https://ocw.mit.edu/courses/6-635-advanced-electromagnetism-spring-2003/pages/lecture-notes/'}
  });
  A.coverageAudit=[
    {title:'基础方程、边界与静态等效',status:'已有主干',details:'Maxwell、矢量定理、边界、坡印廷、缝隙 C 与路径 L。',ids:['maxwell','electrostatic-gap','magnetostatic-path']},
    {title:'材料与传播',status:'本版补强',details:'各向异性本征波、因果色散与损耗，连接斜入射和宽频材料建模。',ids:['anisotropic-media','causal-dispersion','fresnel']},
    {title:'天线、波束与散射',status:'本版补强',details:'接收有效孔径、Friis、罩体相位/群延迟和 RCS。',ids:['antenna-receive','radome-phase-beam','rcs-radome']},
    {title:'FSS 周期模态与网络',status:'本版补强',details:'互补图案、多模 S 矩阵、Rayleigh 阈值与导模耦合。',ids:['babinet-fss','multimode-s','rayleigh-surface']},
    {title:'综合设计与计算方法',status:'本版补强',details:'滤波器原型、矩量法、有限元/PML 与 FDTD 稳定条件。',ids:['filter-synthesis','mom-efie','fem-pml','fdtd-cfl']},
    {title:'尚需专题深化',status:'不宣称完整',details:'非线性/时变结构、主动器件噪声与偏置、电磁热力耦合、多尺度随机介质、严格宽带极限仍需独立课程或专题。',ids:[]}
  ];
})();
