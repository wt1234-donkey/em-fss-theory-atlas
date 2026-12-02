/* Version 10: collision kinetics, quantum backaction, nonlinear stability, localization and measured thermophysical parameters. */
(function(){
  'use strict';
  const A=window.ATLAS;
  A.lessons.push(
    {id:'collision-kinetics',chapter:'wave',title:'碰撞动力学：从 Vlasov 到输运方程',level:'拓展推导',time:34,
      history:'无碰撞 Vlasov 模型适于集体运动；粒子间散射使速度空间分布松弛，需在方程右侧加入碰撞算子。',idea:'碰撞频率与波频率的比值决定能否忽略碰撞，算子还必须满足相应的粒子数、动量和能量账本。',
      steps:[['加入碰撞项','对物种 s 写 ∂ₜf_s+v·∇_r f_s+(q_s/m_s)(E+v×B)·∇_v f_s=Σ_t C_st[f_s,f_t]。'],['辨别守恒','同一物种弹性碰撞满足 ∫C_ss{1,m_sv,m_sv²/2}d³v=0；跨物种各自的动量和能量可交换，总和守恒。'],['读 Fokker–Planck 结构','小角库仑散射可写速度空间通量形式 C=−∇_v·J_v；漂移与扩散系数取决于各物种分布，不是任意常数。'],['建立简化基线','BGK 近似 C≈−ν(f−f_M)，若 f_M 与 f 共享相应的局部守恒矩，可用于受限的松弛演示；电子–中性粒子动量损失可得 m(∂ₜ+ν)u≈qE。'],['连接电磁响应','均匀线性低温模型在 e^{+jωt} 下 σ(ω)=nq²/[m(ν+jω)]；比较 ν/ω 和平均自由程与结构尺度，再决定是否需要完整碰撞算子。']],
      formula:'∂ₜf+v·∇_r f+(q/m)(E+v×B)·∇_v f=C[f]；σ=nq²/[m(ν+jω)]',figure:'collision',use:'估计气体放电等离子体加载 FSS 的碰撞损耗、截止频率漂移和热化时间。',caution:'Drude 式是恒定有效动量碰撞率的线性近似；单物种 BGK 不能直接替代多物种库仑碰撞、非局域边界或强场非平衡输运。',symbols:['fDist','collisionOp','nuColl','sigmaComplex','omega','meanFreePath']},
    {id:'nonmaxwell-response',chapter:'wave',title:'非 Maxwell 分布：共振斜率与不稳定性',level:'拓展推导',time:35,
      history:'Landau 的 Maxwell 分布阻尼公式依赖平衡速度斜率；束流、尾部粒子和温度各向异性会改变共振响应。',idea:'先测或假设归一化 f₀(v)，再求其在相速度附近的导数与因果积分；不能只替换一个有效温度。',
      steps:[['建立一维模型','取无磁场、均匀静态分布 F₀s(v) 且 ∫F₀s dv=n_s，扰动取 e^{jωt−jkx}，只论纵向静电线性波。'],['线性化并消去 f₁','由 Vlasov 与 Poisson 方程得到 ε_L(ω,k)=1−Σ_s[q_s²/(ε₀m_sk²)]∫(∂_vF₀s)/(v−ω/k)dv；积分按初值问题因果延拓。'],['检查 Maxwell 极限','把 Maxwell F₀ 代入积分，恢复上一节的等离子体色散函数 Z(ζ)；此式保留了任意可微 F₀ 的局部共振斜率。'],['分析束流','双峰或束流分布可能在共振区改变斜率，复根可能给增长而非阻尼；须解整个色散关系，不能单凭局部斜率断定全部根。'],['参数和观测','测量速度分布、波数与衰减或增长率；扫描束流密度、漂移速度和尾部分布，并核对线性化与样本的因果初值。']],
      formula:'ε_L=1−Σ_s[q_s²/(ε₀m_sk²)]∫_C (∂_vF₀s)/(v−ω/k)dv=0',figure:'nonmaxwell',use:'判断等离子体透波窗或偏置可调表面是否因非热分布出现不同于 Maxwell 基线的色散、阻尼或束流不稳定。',caution:'公式限一维、无磁、均匀、线性静电波；积分轮廓随时间约定而变。κ 分布或双流需要明确归一化、稳定性和边界条件。',symbols:['fEquilibrium','phaseVelocity','epsilonLong','k','omega','nuColl']},
    {id:'quantum-backaction',chapter:'advanced-field',title:'量子测量反作用：精度与扰动的账本',level:'拓展推导',time:34,
      history:'连续弱测量能降低读出不精度，但探针涨落也会扰动被测系统；两者的权衡决定实际可达灵敏度。',idea:'把测量不精度和反作用作为两个噪声输入，通过系统响应传到同一读出量，明确谱密度归一化。',
      steps:[['指定可测量量','以线性谐振器位移 x 为例，外力到位移的响应 χ_m(ω)=1/[m(ω_m²−ω²+jΓ_mω)]，采用 e^{+jωt}。'],['分开噪声','读出 x_est=x+x_imp；探针反作用力 F_BA 经 χ_m 转为位移，故 S_x^add=S_x^imp+|χ_m|²S_F^BA+2Re[χ_m S_{xF}]。'],['量子约束','对理想线性连续位置测量，若采用双边、对称化角频率谱密度，S_x^imp S_F^BA−|S_{xF}|²≥ℏ²/4；使用单边谱会改变数值因子。'],['无关联基线','在 S_{xF}=0 时用乘积约束优化测量强度，得 S_x^add≥ℏ|χ_m|；仅是该测量条件下的基线，不是普适传感器界限。'],['安排验证','同时记录温度、探测效率、带宽、损耗、校准响应与谱密度约定，再比较热噪声、散粒噪声和反作用。']],
      formula:'S_x^add=S_x^imp+|χ_m|²S_F^BA+2Re(χ_m S_xF)；S_x^imp S_F^BA−|S_xF|²≥ℏ²/4',figure:'backaction',use:'阅读微波腔量子传感和机电耦合实验，辨别提高读出功率何时降低不精度却增加反作用。',caution:'这里是理想线性连续位置测量的双边对称化谱约定；相关读出、反作用规避、非线性器件和真实损耗需另行计算，不能直接外推常温 FSS 检测。',symbols:['chiMechanical','Simp','Sback','Scross','hbar','GammaMechanical']},
    {id:'quantum-readout-chain',chapter:'advanced-field',title:'量子读出链：效率、等效输入噪声与校准',level:'拓展推导',time:31,
      history:'测量极限只有在探测器、放大器和损耗的噪声都折算到同一输入端后才可比较。',idea:'读出链的损耗混入环境涨落，增益可以压低后级噪声的输入折算值，却不能恢复损失的信息。',
      steps:[['定义输入模式','对窄带单模与指定频率，用无量纲正交量 X_in，真空对称化方差记作 V_vac=1/2；声明带宽和归一化。'],['表示前级损耗','效率 η 的无源混合 X_η=√η X_in+√(1−η)X_env；独立输入得 V_η=ηV_in+(1−η)V_env。'],['加入放大器','功率增益 G 后，输出噪声折回放大器输入端为 V_η+V_add；再折回原信号端时 V_eq=[(1−η)V_env+V_add]/η。'],['连接反作用','同时估计探测链的读出不精度和源端扰动，不能仅用放大器噪声温度宣称整体量子极限。'],['建立校准流程','逐级标定 η、G、带宽和等效输入噪声，采用已知热源或量子参照，并报告漂移与不确定度。']],
      formula:'V_η=ηV_in+(1−η)V_env；V_eq=[(1−η)V_env+V_add]/η',figure:'readout',use:'将微波接收链、原子传感读出与量子检测论文放到一致的输入端和噪声单位比较。',caution:'方差 1/2 为所声明的正交量约定；相位保持放大器、相敏放大器及频带相关损耗有不同极限。',symbols:['etaDetect','gainPower','Vvac','Vadded','noiseEquivalent','hbar']},
    {id:'nonlinear-array-periodic',chapter:'advanced-fss',title:'非线性阵列：谐波平衡与周期解稳定',level:'拓展推导',time:35,
      history:'有源 FSS 中器件大信号非线性和单元耦合可激起自激、倍频或旁带，线性化静态极点不能证明周期轨道稳定。',idea:'先找偏置与驱动下的周期解，再沿该解线性化；Floquet 乘子仅判定此周期轨道附近的小扰动。',
      steps:[['建立状态','有限阵列写 ẋ=F(x,t;V_b,P,T)，状态包括器件储能、偏置回路与耦合场；周期驱动 F(t+T_d)=F(t)。'],['求周期解','以谐波展开 x_p(t)=Σ_{n=−N}^{N}x_n e^{jnΩ_dt} 代入并逐谐波平衡，或直接积分求 x_p(t+T_d)=x_p(t)。'],['检查功率通道','把 DC 供能、驱动输入、各频率出射、导体/介质热损耗逐项闭合；谐波不应误计为基频吸收。'],['计算单周期扰动','沿 x_p 计算 δẋ=J(t)δx、J=∂F/∂x|_{x_p}；单周期状态转移矩阵 Φ(T_d) 的特征值为 Floquet 乘子 μ_i。'],['解释局部稳定','受迫周期解所有 |μ_i|<1 才局部渐近稳定；自治极限环通常有一个相位中性乘子 μ=1，其他横向乘子须在单位圆内。']],
      formula:'x_p(t+T_d)=x_p(t)；δx(T_d)=Φ(T_d)δx(0)；μ_i=eig Φ(T_d)',figure:'periodic-array',use:'检查大信号可调 FSS 在每一偏压、照射功率、温度和有限阵列尺寸下的周期响应。',caution:'谐波截断、器件记忆与辐射边界须收敛；Floquet 乘子只是指定周期解的局部判据，不足以证明全局稳定。',symbols:['arrayState','drivePeriod','harmonicIndex','monodromy','floquetMultiplier','Vbias']},
    {id:'nonlinear-array-global',chapter:'advanced-fss',title:'非线性有源阵列：吸引域与全局稳定证据',level:'拓展推导',time:34,
      history:'同一非线性阵列可有多个平衡点或周期吸引子；单一频扫、Nyquist 或一个周期轨道不能排除另一初始条件下的自激。',idea:'“全局”必须先定义状态域和外加驱动，再给出覆盖该域的能量或 Lyapunov 证据；数值扫描只能给有限范围证据。',
      steps:[['指定目标域','对无外驱或给定参考轨道的状态误差 z，定义物理允许域 D、饱和、温度与偏置边界；不变性须单独检查。'],['构造储能函数','找 V(z)>0 且 V(0)=0，若对 D\{0} 有 V̇=∇V·F(z)<0，且轨道在 D 内有界，则可在相应条件下证明该域渐近稳定。'],['讨论全局条件','若 D=全状态空间且 V 径向无界、F 解全局存在并满足严格导数条件，才可称全局渐近稳定；被动储能或小增益也需覆盖全部非线性增量。'],['处理周期和多稳态','对受迫周期系统可改用 Poincaré 映射的不动点和其吸引域；扫描初值、功率与偏置寻找共存解、跳变与参数漂移。'],['报告证据等级','区分解析证书、区间上界、有限样本时域模拟与实测；阴性扫描不能证明所有初始条件均稳定。']],
      formula:'V(z)>0，V̇(z)=∇V·F(z)<0；全局结论还需径向无界与完整解等条件',figure:'global-stability',use:'为有源雷达罩的偏置切换、热漂移和高功率照射制定稳定性声明与测试范围。',caution:'一般高维非线性有源阵列不存在一条简单通用的“全局稳定公式”；本页提供证明条件与证据层级，非对具体结构的全局保证。',symbols:['lyapunovV','stateDomain','arrayState','Vbias','Ttemp','floquetMultiplier']},
    {id:'localization-transfer',chapter:'application',title:'强局域化：一维随机层的传输矩阵',level:'拓展推导',time:33,
      history:'弱散射的平均强度衰减不能描述长随机样本中多次相干回散射；一维无序层可用传输矩阵累积相位。',idea:'无损一维随机样本的典型透射往往随长度指数下降，但能量主要返回反射端，不能把下降直接当吸收。',
      steps:[['设样本和端口','一维、线性、无损、单通道随机层的场振幅写 [a⁺,a⁻]ᵀ，层传输矩阵连乘 M_N=M_N⋯M_2M_1；统一功率归一化。'],['求每次透射','用总 M_N 与两端匹配边界算 T_N=|t_N|²；无损时 R_N+T_N=1。'],['取典型而非平均','对多个无序实现计算 ⟨ln T_N⟩；定义本页局域长度 ξ 使 ⟨ln T(L)⟩≈−2L/ξ，因子 2 属所声明约定。'],['查看波场','局域模在空间强烈起伏；平均 T 与 exp⟨ln T⟩不同，报告 T 分布、样本数及有限尺寸收敛。'],['排除吸收','测或算所有反射、透射和局部耗散；当材料有损时 ln T 的衰减同时含散射与吸收，不能单独拟合 ξ。']],
      formula:'M_N=M_N⋯M_1；⟨ln T(L)⟩≈−2L/ξ（无损单通道约定）',figure:'localization',use:'解释随机层、缺陷晶格与雷达罩轻量芯层的窄带透波异常和强回散射。',caution:'该简式限一维单通道、平稳无损无序及合适的大样本极限；多模、有限厚度、边界耦合和吸收必须单独处理。',symbols:['transferRandom','transmissionRandom','xiLocal','sampleLength','Rpow','Aabs']},
    {id:'localization-diagnostics',chapter:'application',title:'局域化判别：尺寸标度、吸收与开放通道',level:'拓展推导',time:32,
      history:'三维随机介质和有限多模结构中，“低透射”可能来自带隙、阻抗失配、吸收或局域化，需多种观测量交叉核查。',idea:'改变样品长度和损耗，比较典型透射、总反射、空间场与频谱统计，才可讨论局域化。',
      steps:[['清点传播通道','对每个频率列出入射、透射、反射和侧向传播通道及损耗；开放边界还会使局域模泄漏。'],['定义标度量','在相同统计分布下改变长度 L 和横向尺寸 W，统计 ⟨ln T⟩、Var(ln T)、频率相关和空间强度分布。'],['与扩散基线比','弱散射扩散、带隙与强回散射可有相似低 T；检验输运平均自由程 ℓ* 与有效波数，kℓ*≈1 只作经验警示而非普适阈值。'],['控制耗散','通过独立材料损耗、热源积分或改变损耗的仿真估计吸收长度，比较无损极限及 R_all+T_all+A=1。'],['给有限尺寸结论','报告频段、极化、角度、尺寸和无序集合；若无标度与损耗分离，只称强散射或窄带驻波，不宣称 Anderson 局域化。']],
      formula:'g(L)=Σ_n T_n；β(g)=d ln g/d ln L；A=1−R_all−T_all',figure:'localization-diagnostics',use:'审查 Gyroid、蜂窝或随机 FSS 的低透射与高场热点是否具有真正的强局域化证据。',caution:'无量纲电导和 β 函数需要明确模态数与样本几何；开放、耗散和相关无序会改变尺寸标度，不能用单个 S₂₁ 谷值证明局域化。',symbols:['dimensionlessG','betaScale','transportLength','sampleLength','transmissionRandom','Aabs']},
    {id:'thermo-parameter-metrology',chapter:'application',title:'热力材料参数实测：从试样到模型输入',level:'拓展推导',time:33,
      history:'ITO/PET、胶层、晶格与基板的热参数随温度、取向和制造方式变化；手册室温值未必代表成品罩体。',idea:'先列出热模型中的可辨参数、温度区间与试样方向，再选择测量方法并记录不确定度。',
      steps:[['列参数表','记录面内/厚向 k(T)、ρ、c_p(T)、α_T(T)、弹性张量 C(T)、界面热阻 R_K、发射率和实际几何/孔隙率。'],['热扩散与导热','对可用激光闪射法的适当均匀试样测热扩散率 a=k/(ρc_p)，结合独立测得 ρ、c_p 求 k；薄膜与界面可用热反射频域拟合。'],['膨胀与刚度','膨胀仪或薄膜专用方法给 ε_th(T)=∫_{T₀}^{T}α_T(θ)dθ；拉伸/动态测试确认温度相关刚度和各向异性。'],['界面和电参数','多层热响应拟合 R_K，并在同一温区测片阻、复介电常数和形貌；避免温度与层厚参数互相代偿。'],['移植到成品','在相同工艺、频段、功率和环境下对热像、位移与复 S 参数联合核对，记录校准、重复性和样本间离散度。']],
      formula:'a=k/(ρc_p)；ε_th(T)=∫_{T₀}^{T}α_T(θ)dθ；ΔT_interface=q″R_K',figure:'material-metrology',use:'为 PET/ITO/铜/胶层和轻量芯层的电磁—热—结构联合仿真建立可追溯材料卡。',caution:'热反射拟合、激光闪射、膨胀测试适用的厚度与均匀性各异；不能把体材料值直接当薄膜或多孔等效参数。',symbols:['thermalDiffusivity','kHeat','rhoMass','heatCapacity','alphaT','Rinterface']},
    {id:'thermo-parameter-inference',chapter:'application',title:'热力参数反演：可辨识性与不确定度传播',level:'拓展推导',time:34,
      history:'热响应曲线常可由多组 k、热容和接触热阻近似拟合；参数反演需要灵敏度与独立观测约束。',idea:'好拟合不等于参数唯一，且材料参数误差必须传到温度、形变和罩后波束指标。',
      steps:[['定义正问题','将测量向量 y（温升、相位、位移等）写作 h(p)，p 包含 k、ρc_p、R_K、α_T、C 等；残差 r=y−h(p)。'],['加权估计','若测量协方差 Σ_y 已知，最小化 rᵀΣ_y⁻¹r，并保留温度依赖、参数边界与批次差异。'],['检查可辨识性','求灵敏度矩阵 J_ij=∂h_i/∂p_j；若 JᵀΣ_y⁻¹J 近奇异，参数强相关，需增加温度点、频率或独立试验。'],['线性近似传播','局部近似 Cov(p)≈(JᵀΣ_y⁻¹J)⁻¹ 仅在满秩且模型误差可忽略时成立；再用 G=∂q/∂p 得 Cov(q)≈G Cov(p) Gᵀ。'],['报告预测区间','对非线性、模型误差或明显多峰后验，用重采样或蒙特卡洛传播，给出最大温升、相位偏差和波束偏转的区间。']],
      formula:'J_ij=∂h_i/∂p_j；Cov(p)≈(JᵀΣ_y⁻¹J)⁻¹；Cov(q)≈G Cov(p)Gᵀ',figure:'parameter-inference',use:'判断热力实验中应优先测量哪些参数，以及雷达罩幅相稳定预测能有多大可信区间。',caution:'逆矩阵是局部线性高斯近似，需处理模型偏差、先验、共线性和热边界的不确定性；单组热像无法辨识全部材料卡。',symbols:['paramVector','observationVector','sensitivityJ','covY','covP','Gprediction']}
  );
  A.lessons.sort((a,b)=>A.chapters.findIndex(c=>c.id===a.chapter)-A.chapters.findIndex(c=>c.id===b.chapter));
  Object.assign(window.SYMBOL_CATALOG,{
    collisionOp:['C[f]','碰撞算子','m⁻⁶s²','速度空间散射导致的分布变化率。','material'],nuColl:['ν','有效碰撞率','s⁻¹','简化动量松弛模型的时间尺度倒数。','wave'],sigmaComplex:['σ(ω)','复电导率','S/m','碰撞频率与相量约定决定实部与虚部。','material'],meanFreePath:['ℓ_mfp','平均自由程','m','粒子两次碰撞之间的典型距离。','length'],fEquilibrium:['F₀(v)','一维平衡速度分布','s/m⁴','一维速度积分等于数密度 n。','material'],phaseVelocity:['vφ','相速度','m/s','纵向波的 ω/k。','wave'],epsilonLong:['ε_L','纵向介电函数','1','静电纵向扰动的复色散函数。','material'],chiMechanical:['χ_m','力到位移的机械响应','m/N','频域外力引起的复位移。','wave'],Simp:['S_x^imp','位移不精度谱','m²·s','双边角频率谱密度约定。','power'],Sback:['S_F^BA','反作用力谱','N²·s','探针对系统施加的等效随机力谱。','power'],Scross:['S_xF','交叉谱','m·N·s','读出不精度与反作用力间的谱相关。','power'],GammaMechanical:['Γ_m','机械阻尼率','s⁻¹','谐振器运动方程的速度阻尼系数。','wave'],gainPower:['G','功率增益','1','读出链中放大器的线性功率增益。','circuit'],Vvac:['V_vac','真空正交量方差','1','所选归一化下为 1/2。','power'],Vadded:['V_add','放大器附加噪声方差','1','折算至放大器输入端的噪声。','power'],noiseEquivalent:['V_eq','输入折算噪声方差','1','折回原始信号端的附加噪声。','power'],arrayState:['x','阵列状态向量','混合','器件、偏置与耦合场状态。','circuit'],drivePeriod:['T_d','驱动周期','s','周期输入重复的时间。','wave'],harmonicIndex:['n','谐波序号','1','谐波平衡的整数频率索引。','wave'],monodromy:['Φ(T_d)','单周期转移矩阵','1','周期解附近扰动的一周期映射。','circuit'],floquetMultiplier:['μ_i','Floquet 乘子','1','单周期转移矩阵的特征值。','wave'],lyapunovV:['V(z)','Lyapunov 函数','J 或 1','所选状态标度下正定的储能型函数。','power'],stateDomain:['D','状态域','—','稳定性声明覆盖的状态、偏置和温度范围。','circuit'],transferRandom:['M_N','随机层传输矩阵','1','功率归一化前后行波的矩阵连乘。','circuit'],transmissionRandom:['T_N','透射功率比','1','第 N 个无序实现的透射率。','power'],xiLocal:['ξ','局域长度','m','本页以 ⟨ln T⟩≈−2L/ξ 定义。','length'],sampleLength:['L','样本长度','m','随机介质沿传播方向的有限长度。','length'],dimensionlessG:['g','无量纲电导','1','所有传播本征通道透射本征值之和。','power'],betaScale:['β(g)','标度函数','1','d ln g/d ln L，需注明几何和通道。','wave'],transportLength:['ℓ*','输运平均自由程','m','方向随机化所需的典型传播距离。','length'],thermalDiffusivity:['a','热扩散率','m²/s','k/(ρc_p)。','material'],rhoMass:['ρ','质量密度','kg/m³','体积单位的质量。','material'],heatCapacity:['c_p','定压比热容','J/(kg·K)','与密度合成体积热容。','material'],Rinterface:['R_K','界面热阻面积积','m²·K/W','界面温差与热流密度之比。','material'],paramVector:['p','待反演参数向量','混合','包含导热、热容、界面和力学参数。','material'],observationVector:['y','观测向量','混合','温升、相位或位移等测量量。','wave'],sensitivityJ:['J','灵敏度矩阵','混合','观测对材料参数的局部偏导。','material'],covY:['Σ_y','测量协方差','混合','观测不确定度和相互相关。','power'],covP:['Cov(p)','参数协方差','混合','局部反演参数不确定度。','material'],Gprediction:['G_q','预测灵敏度','混合','研究指标对材料参数的偏导。','wave']
  });
  for(const l of A.lessons)if(l.symbols)window.SYMBOL_MAP[l.id]=l.symbols;
  Object.assign(A.specialReferences,{
    'collision-kinetics':{label:'MIT OCW · Plasma Transport Theory：碰撞算子与 Fokker–Planck',url:'https://ocw.mit.edu/courses/22-616-plasma-transport-theory-fall-2003/pages/lecture-notes/'},
    'nonmaxwell-response':{label:'MIT OCW · Plasma Physics I：动力学波与双流不稳定',url:'https://ocw.mit.edu/courses/22-611j-introduction-to-plasma-physics-i-fall-2003/pages/lecture-notes/'},
    'quantum-backaction':{label:'NIST · 微波辐射压散粒噪声与测量反作用',url:'https://www.nist.gov/publications/overwhelming-thermomechanical-motion-microwave-radiation-pressure-shot-noise'},
    'quantum-readout-chain':{label:'NIST · 非互易放大器与微波量子测量',url:'https://www.nist.gov/publications/microwave-measurement-beyond-quantum-limit-nonreciprocal-amplifier'},
    'nonlinear-array-periodic':{label:'MIT OCW · Dynamics of Nonlinear Systems',url:'https://ocw.mit.edu/courses/6-243j-dynamics-of-nonlinear-systems-fall-2003/pages/lecture-notes/'},
    'nonlinear-array-global':{label:'MIT OCW · Lyapunov Functions and Storage Functions',url:'https://ocw.mit.edu/courses/6-243j-dynamics-of-nonlinear-systems-fall-2003/pages/lecture-notes/'},
    'localization-transfer':{label:'MIT OCW · Wave Propagation：Wave Localization',url:'https://ocw.mit.edu/courses/2-062j-wave-propagation-spring-2017/pages/lecture-notes/'},
    'localization-diagnostics':{label:'MIT OCW · Scaling Theory of Localization',url:'https://ocw.mit.edu/courses/8-512-theory-of-solids-ii-spring-2009/resources/mit8_512s09_lec06/'},
    'thermo-parameter-metrology':{label:'NIST · 多层薄膜与界面导热的 FDTR 测量指南',url:'https://www.nist.gov/publications/instrumentation-guide-measuring-thermal-conductivity-using-frequency-domain'},
    'thermo-parameter-inference':{label:'NIST · 热物性参数测量不确定度评估',url:'https://www.nist.gov/publications/assessing-measurement-uncertainty-thermophysical-properties'}
  });
  A.derivationPaths.push(
    {name:'碰撞与非平衡：从 Vlasov 到复杂色散',summary:'Vlasov 速度矩 → 碰撞松弛 → 非 Maxwell 共振根',ids:['vlasov-moments','collision-kinetics','landau-response','nonmaxwell-response']},
    {name:'量子读出：从计数到反作用',summary:'光子统计 → 不精度和反作用 → 效率与链路校准',ids:['photon-detection','quantum-backaction','quantum-readout-chain']},
    {name:'非线性有源阵列：从局部极点到吸引域',summary:'偏置模型 → 周期轨道 → Floquet → Lyapunov 证据',ids:['bias-device-network','active-stability','nonlinear-array-periodic','nonlinear-array-global']},
    {name:'强无序：从散射账本到尺寸标度',summary:'相干衰减 → 一维局域长度 → 多模和吸收判别',ids:['random-coherent','localization-transfer','localization-diagnostics']},
    {name:'热力实测：从材料卡到波束可信区间',summary:'薄片热源 → 材料试验 → 参数反演 → 热变形',ids:['surface-to-thermal','thermo-parameter-metrology','thermo-parameter-inference','thermoelastic-radome']}
  );
  A.coverageAudit.splice(A.coverageAudit.length-1,1,
    {title:'碰撞与非 Maxwell 分布',status:'第 10 版补强',details:'碰撞算子、守恒矩和 Drude 基线，继而用任意一维速度分布求因果纵向色散。',ids:['collision-kinetics','nonmaxwell-response']},
    {title:'量子测量反作用',status:'第 10 版补强',details:'不精度与反作用的谱账本，接入探测效率、环境噪声和输入折算读出链。',ids:['quantum-backaction','quantum-readout-chain']},
    {title:'非线性有源阵列稳定',status:'第 10 版补强',details:'谐波平衡、周期轨道 Floquet 乘子；明确全局稳定需要覆盖状态域的证书。',ids:['nonlinear-array-periodic','nonlinear-array-global']},
    {title:'强局域化',status:'第 10 版补强',details:'无损一维随机层的典型透射标度，再用尺寸、反射和耗散分离核查。',ids:['localization-transfer','localization-diagnostics']},
    {title:'实验热力材料参数',status:'第 10 版补强',details:'温度相关热物性测量、界面热阻、参数可辨识性与波束预测区间。',ids:['thermo-parameter-metrology','thermo-parameter-inference']}
  );
  A.coverageAudit.push({title:'后续研究边界',status:'持续拓展',details:'磁化多物种碰撞、开放量子系统、具体器件的大范围稳定性证书、三维耗散局域化与成品罩体批次数据仍需专门模型或实验支持。',ids:[]});
})();
