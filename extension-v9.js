/* Version 9: five extension branches; peak phasors use exp(+jωt). */
(function(){
  'use strict';
  const A=window.ATLAS;
  A.lessons.push(
    {id:'vlasov-moments',chapter:'wave',title:'Vlasov–Maxwell：分布函数到流体矩',level:'拓展推导',time:32,
      history:'冷等离子体只跟踪平均载流子位移；动力学理论改用相空间分布，连接粒子速度、集体电流和电磁场。',idea:'流体闭合是动力学方程取矩后的近似，热压强及更高阶矩必须另作假设。',
      steps:[['定义分布','令 f_s(r,v,t)d³r d³v 表示物种 s 的粒子数，n_s=∫f_s d³v，u_s=∫v f_s d³v/n_s。'],['沿轨道守恒','无碰撞且非相对论时 ∂_t f_s+v·∇_r f_s+(q_s/m_s)(E+v×B)·∇_v f_s=0，与 Maxwell 场方程联立。'],['取零阶矩','对 v 积分，边界项在分布足够快衰减时消失，得 ∂_t n_s+∇·(n_s u_s)=0。'],['取一阶矩','乘 m_s v 后积分：m_s n_s(∂_t+u_s·∇)u_s=q_s n_s(E+u_s×B)−∇·P_s。'],['检查闭合','P_s=m_s∫(v−u_s)(v−u_s)f_s d³v；其演化依赖更高矩，取 P_s≈p_s I 才得到简化流体模型。']],
      formula:'∂_t f_s+v·∇f_s+(q_s/m_s)(E+v×B)·∇_v f_s=0',figure:'phase-space',use:'判别冷等离子体介电函数何时足够，何时热速度、碰撞或非局域响应会改变微波传播。',caution:'Vlasov 假定集体平均场与可忽略碰撞；强碰撞需 Boltzmann/Fokker–Planck 项，稀薄边界和非平衡分布不能直接用标量压强闭合。',symbols:['fDist','ns','us','Ps','E','B']},
    {id:'landau-response',chapter:'wave',title:'Landau 阻尼：速度共振与复介电函数',level:'拓展推导',time:34,
      history:'Landau 的线性初值分析表明，即使无粒子碰撞，波与接近相速度的粒子仍能交换能量。',idea:'速度积分的共振极点及因果初值决定阻尼符号，不能把它当作普通欧姆损耗。',
      steps:[['限定问题','无磁场、均匀稳定分布 f₀(v)，取一维静电扰动 ∝exp[jωt−jkx]；只研究线性、小扰动。'],['线性化','Vlasov 方程给 f₁=(qE₁/m)(∂_v f₀)/[j(kv−ω)]，与 Poisson 方程共同形成色散关系。'],['引入热尺度','Maxwell 分布下 v_t=√(2k_B T/m)、λ_D=√(ε₀k_B T/(nq²))、ζ=ω/(k v_t)。'],['写介电函数','电子、固定离子近似：ε_L(ω,k)=1+[1+ζ Z(ζ)]/(k²λ_D²)，Z 的积分路径须按本页 e^{+jωt} 因果初值作解析延拓。'],['解复根','在 e^{+jωt} 约定，时间因子 e^{j(ω_r+jγ)t}=e^{−γt}e^{jω_rt}，γ>0 表示衰减；数值求 ε_L=0。']],
      formula:'ε_L=1+(1+ζZ(ζ))/(k²λ_D²)，ζ=ω/(k√(2k_BT/m))',figure:'landau',use:'理解等离子体滤波或可调表面在温度升高时的空间色散及波粒阻尼。',caution:'公式限均匀 Maxwell 电子、固定离子、线性静电一维模型；非 Maxwell 分布、磁化、多流不稳定及碰撞要重新建模。',symbols:['lambdaD','vt','zeta','fDist','omega','k']},
    {id:'photon-detection',chapter:'advanced-field',title:'光子计数：泊松统计、效率与暗计数',level:'拓展推导',time:31,
      history:'经典场能量被量子化后，弱光测量由离散光子事件、探测效率及噪声共同描述。',idea:'“量子探测”首先需要明确探测器输出的计数统计，而不是把所有噪声都归为量子极限。',
      steps:[['限定输入','对相干态、理想独立光子计数，时间窗 Δt 的入射平均光子数 μ=PΔt/(ℏω)。'],['加入效率','独立损失概率 1−η_d 使有效信号均值 η_d μ；另设泊松暗计数均值 b。'],['写计数分布','两独立泊松过程相加，N∼Poisson(η_d μ+b)，均值和方差均为 η_d μ+b。'],['给出计数信噪比','已知背景均值时，用一次读数估计信号均值，SNR_count=η_d μ/√(η_d μ+b)；多窗独立平均按 √M 改善。'],['与微波区别','38 GHz 室温接收链通常优先用热噪声和经典相干检测；光子计数模型适用于特定量子或低温探测方案。']],
      formula:'N∼Poisson(η_d μ+b)，μ=PΔt/(ℏω)，Var(N)=η_d μ+b',figure:'photon-count',use:'阅读单光子探测文献时核对效率、暗计数、积分时间和噪声定义；避免直接把光学探测极限套到常温 FSR 透射测试。',caution:'泊松计数限相干态和独立事件；热光呈超泊松统计，死时间、后脉冲、饱和和相关读出会改变方差。',symbols:['muPhoton','etaDetect','darkCount','Ncount','hbar','omega']},
    {id:'rydberg-rf-sensing',chapter:'advanced-field',title:'Rydberg 原子射频探测：跃迁耦合与场强',level:'拓展推导',time:33,
      history:'原子能级和电偶极矩为射频场提供可溯源的频率与幅度参照；光学 EIT 读出把场耦合映射为谱线。',idea:'在适当共振、弱探针和可分辨谱线条件下，频率分裂与局部射频场幅值成正比。',
      steps:[['建立两态耦合','两个 Rydberg 态 |a⟩、|b⟩ 的电偶极跃迁矩 d_ab 与局部 RF 峰值场 E_RF 耦合。'],['旋转波近似','近共振时 Ω_RF=|d_ab·E_RF|/ℏ，失谐 Δ=ω_RF−ω_ab；有效哈密顿量为 (ℏ/2)[−Δ Ω_RF; Ω_RF Δ]，相位选取后 Ω_RF 可取实。'],['对角化','两本征值相隔 ℏ√(Δ²+Ω_RF²)；恰好共振时角频率分裂为 Ω_RF。'],['换算场强','若光谱能分辨且读出校准正确，E_RF=ℏΩ_RF/|d_ab·ê|；保留极化投影与局部场因子。'],['建立误差账本','谱线宽、探针光散粒噪声、原子数涨落、热运动和 RF 非均匀性决定最小可分辨场。']],
      formula:'Ω_RF=|d_ab·E_RF|/ℏ；共振时 E_RF=ℏΩ_RF/|d_ab·ê|',figure:'rydberg',use:'作为微波场测量的延伸分支，比较 FSS 附近局部场与自由空间校准场。',caution:'可见光 EIT 分裂不是所有条件下都等于 RF Rabi 频率；失谐、Doppler 因子、饱和和非均匀展宽必须按具体读出方案修正。',symbols:['rabi','dipole','ERF','hbar','detuning']},
    {id:'bias-device-network',chapter:'advanced-fss',title:'有源 FSS 偏置网络：小信号加载与耗散',level:'拓展推导',time:31,
      history:'PIN 二极管、变容管和晶体管可调节单元响应，但偏置线、封装寄生与驱动器也会进入射频网络。',idea:'目标状态的 S 参数必须包含器件模型和偏置网络，而非仅给理想开关两态。',
      steps:[['选择工作点','在指定温度、偏压与输入功率下线性化器件，得增量导纳 Y_d(ω;V_b,T,P)。'],['连寄生支路','封装 L_p、C_p、偏置扼流和去耦网络构成 Y_bias(ω)，单元近似 Y_cell=Y_geom+Y_d+Y_bias。'],['接入片边界','局域且仅零级传播时以 Y_cell 接入片传输矩阵；真实周期偏置走线可引入各向异性与高阶模。'],['算耗散','对正实被动支路 P_d≈½Re(Y_d)|V_RF|²；有源供能时必须把 DC 供电纳入总能量账本。'],['验证状态','每一偏置状态扫频率、TE/TM、角度、功率和温度，并比较封装模型与实测复 S 参数。']],
      formula:'Y_cell≈Y_geom+Y_d(ω;V_b,T,P)+Y_bias(ω)',figure:'bias-network',use:'从静态 FSS 过渡到动态雷达罩时，量化偏置网络对通带插损和极化一致性的破坏。',caution:'并联导纳是局域近似；非线性大信号和空间周期性偏置必须用谐波平衡或全波电路联合求解。',symbols:['Ydevice','Vbias','Ybias','S21','Ttemp']},
    {id:'active-stability',chapter:'advanced-fss',title:'有源表面稳定性：闭环极点与增益裕度',level:'拓展推导',time:33,
      history:'含放大、反馈或负阻器件的超表面可能发生自激；静态某频率的 |S₂₁| 无法证明整体稳定。',idea:'对每个偏置点和端接条件检查线性化闭环极点，随后验证大信号响应与参数漂移。',
      steps:[['选择因果模型','在固定偏置平衡点线性化，令 ẋ=Ax+Bu、y=Cx+Du；状态包含器件和偏置储能。'],['求自然响应','令 u=0，x(t)=Σ c_i e^{λ_i t}v_i；连续时间内部渐近稳定要求所有状态极点 Re λ_i<0。'],['转到反馈形式','若开环 P(s) 与反馈 H(s) 有明确定义，L(s)=P(s)H(s)，特征方程 det[I+L(s)]=0。'],['用 Nyquist 核查','绕数应结合开环右半平面极点数和完整轮廓，不能只观察单条 S 参数幅值或相位。'],['做鲁棒性扫描','改变温度、偏压、阵列尺寸、端接与寄生，检查极点裕度并作瞬态和大信号谐波验证。']],
      formula:'ẋ=Ax+Bu；Re λ_i(A)<0；det[I+L(s)]=0',figure:'stability',use:'检验可调 FSS 或主动吸收层在宽频扫、热漂移和阵列耦合下是否自激。',caution:'稳定条件针对指定线性化点；被动器件一般不需负阻判据。Nyquist 必须计入开环不稳定极点，有限 S 参数带宽不足以单独作全局稳定证明。',symbols:['lambdaPole','loopGain','Vbias','Ttemp','S21']},
    {id:'random-coherent',chapter:'application',title:'无序介质相干透射：散射衰减与真实吸收',level:'拓展推导',time:31,
      history:'随机位置、孔隙或材料参数使复透射场的相干平均衰减；功率可能转入漫散射角域，并未全部变成热。',idea:'相干波幅值衰减与总能量吸收是不同观测量。',
      steps:[['定义不同平均','对随机样本 E，平均场 ⟨E⟩ 与平均强度 ⟨|E|²⟩ 不同，恒有 ⟨|E|²⟩=|⟨E⟩|²+⟨|E−⟨E⟩|²⟩。'],['弱散射模型','均匀统计、弱散射、远离强局域化时相干强度可近似 I_coh(z)=I₀ exp[−(μ_s+μ_a)z]，其中 μ_s、μ_a 分别为散射与吸收衰减系数。'],['区分通道','离开镜面端口的功率可流向漫反射、漫透射、侧向逃逸或材料耗散。'],['全边界积分','围住有限试样对所有传播方向积分能流，A_true=1−R_all−T_all；只测镜面时 1−R_spec−T_spec 不能叫吸收。'],['统计检验','对多种随机种子与尺寸报告相干透射、总透射、散射角分布与损耗积分的均值和离散度。']],
      formula:'⟨|E|²⟩=|⟨E⟩|²+⟨|E−⟨E⟩|²⟩；I_coh≈I₀e^{−(μ_s+μ_a)z}',figure:'random-balance',use:'区分轻量晶格、粗糙 ITO/PET 和曲面有限阵列中“镜面透射下降”与真实宽带吸收。',caution:'指数律为弱散射有效模型；边缘泄漏、相干回散射、相关缺陷、近场耦合和强局域化会使简单系数失效。',symbols:['muScatter','muAbsorb','Icoh','E','Aabs']},
    {id:'correlated-disorder',chapter:'application',title:'相关无序：结构因子与角向散射',level:'拓展推导',time:32,
      history:'独立随机粒子的散射近似在粒子位置有相关性或存在近场相互作用时失效。',idea:'两点位置关联可重分配散射角度；结构因子改变的是集体相干叠加，不自动等于更多吸收。',
      steps:[['定义位置和','N 个相同弱散射体位于 r_j，远场散射振幅在单次散射近似为 F(q)=f₁(q)Σ_j e^{−j q·r_j}，q=k_s−k_i。'],['求强度平均','⟨|F|²⟩=|f₁|²⟨Σ_{i,j}e^{−j q·(r_i−r_j)}⟩=N|f₁|²S(q)。'],['连续极限','各向同性均匀介质可写 S(q)=1+n∫[g(r)−1]e^{−j q·r}d³r，需处理前向相干峰和有限体积。'],['解释相关','排斥间距或周期性相关会在某些 q 处抑制或增强散射；直接比较角分布与总功率。'],['升级模型','填充率高或多次散射强时不能只用 f₁S，须考虑相关修正的输运模型或完整全波随机集合。']],
      formula:'⟨|F(q)|²⟩=N|f₁(q)|²S(q)，S(q)=1+n∫[g(r)−1]e^{−jq·r}d³r',figure:'structure-factor',use:'研究蜂窝、Gyroid 缺陷、Goldberg 离散或制程误差对雷达罩旁瓣与散射的影响。',caution:'式中相同单体与单次散射为关键假设；近场耦合与多重散射时结构因子乘法形式不严格。',symbols:['Sstruct','gpair','qScatter','muScatter','Rpow']},
    {id:'surface-to-thermal',chapter:'application',title:'电磁薄片热源：单元损耗到罩体温度场',level:'拓展推导',time:31,
      history:'电磁仿真给出 ITO、铜和介质的局域耗散；热模型需要守恒地将微米片层功率传给宏观基板与空气。',idea:'先做功率闭合，再把片上 W/m² 转成界面热通量，不能凭平均吸收率指定每层温升。',
      steps:[['提取分布热源','峰值相量下 q_s″=½Re(Y_s)|E_t|² (W/m²)，介质 q_v‴=½ωε₀ε″_r|E|² (W/m³)；金属导电损耗另计。'],['积分守恒','P_abs=∫_sheet q_s″dA+∫_volume q_v‴dV，须与所有端口功率差在数值误差内一致。'],['设热方程','体域 ρc_p∂_tT=∇·(k∇T)+q_v‴；薄片用界面跳跃条件，使两侧向外导热通量之和等于 q_s″，符号随法线约定。'],['添加边界','外表面对流 q″=h_c(T−T∞)，必要时加辐射 ε_rad σ_SB(T⁴−T_sur⁴)；粘接层用接触热阻。'],['跨尺度映射','用周期单元平均 q_s″ 或解析插值投到有限曲面，保留热点与面内各向异性，完成稳态与瞬态温度收敛。']],
      formula:'q_s″=½Re(Y_s)|E_t|²；ρc_p∂_tT=∇·(k∇T)+q_v‴',figure:'thermal-map',use:'把 2–40 GHz FSR 损耗热源连接到 PET/晶格雷达罩温度场与实际照射功率。',caution:'频域单位幅值场需按真实入射功率重新缩放；有限尺寸、热边界、胶层和重复脉冲工况决定温升，平均吸收率不直接给温度。',symbols:['qSheet','qVolume','Ttemp','kHeat','hc','Ys']},
    {id:'thermoelastic-radome',chapter:'application',title:'热变形反馈：曲率、相位与罩后波束',level:'拓展推导',time:33,
      history:'轻质共形罩体的温度梯度可改变厚度、曲率、材料参数与单元间距，电磁与结构评估因此需要迭代。',idea:'把热场转为位移和材料扰动，再计算每个孔径位置的复透射变化。',
      steps:[['求热应变','小变形线弹性下 ε_th=α_T(T−T₀)I，σ=C:[ε(u)−ε_th]，静力平衡 ∇·σ+f=0。'],['更新几何和材料','由 u 求罩面法线、局部周期、层厚与曲率；材料参数 ε_r(T)、Y_s(T) 若有测量再加入。'],['重求局部透射','在局部频率、角度、极化和温度下取 t(r;ω,θ,T,u)；需检验局部周期近似及边缘区域。'],['合成远场','孔径场 E_ap(r)=t(r)E_feed(r)，远区方向图与 ∫_A E_ap(r)e^{jk ŝ·r}dA 成正比，按坐标与矢量极化求值。'],['迭代并验证','若电磁损耗随温度和形状明显变化，更新热源后再求 T→u→S；检查热稳态、力学强度及主瓣/旁瓣误差。']],
      formula:'ε_th=α_TΔT I；σ=C:[ε(u)−ε_th]；E_far∝∫_A t(r)E_feed(r)e^{jkŝ·r}dA',figure:'thermo-radome',use:'评估轻量共形 FSS 雷达罩在持续照射或环境温差下的相位稳定性和波束质量。',caution:'线弹性、小变形与局部平面近似有边界；热致材料变化需测量，不能用单元无限阵列结果直接替代整机波束。',symbols:['alphaT','Ttemp','epsStrain','sigmaStress','uDisp','S21']}
  );
  A.lessons.sort((a,b)=>A.chapters.findIndex(c=>c.id===a.chapter)-A.chapters.findIndex(c=>c.id===b.chapter));
  Object.assign(window.SYMBOL_CATALOG,{
    fDist:['f_s','粒子分布函数','m⁻⁶s³','相空间单位体积的粒子数密度。','material'],ns:['n_s','数密度','m⁻³','速度积分得到的物种粒子数密度。','material'],us:['u_s','平均流速','m/s','分布函数的一阶速度矩。','wave'],Ps:['P_s','压强张量','Pa','速度涨落的二阶矩，非标量时含各向异性。','material'],
    lambdaD:['λ_D','Debye 长度','m','热压与静电恢复竞争的屏蔽尺度。','length'],vt:['v_t','热速度','m/s','本页定义为 √(2k_BT/m)。','wave'],zeta:['ζ','无量纲相速度','1','ω/(kv_t)，复根需因果解析延拓。','wave'],
    muPhoton:['μ','平均入射光子数','1','相干态在一个计数窗中的平均入射数。','power'],etaDetect:['η_d','探测效率','1','单个入射光子被记录的概率。','power'],darkCount:['b','平均暗计数','1','一个窗口中独立背景事件的均值。','power'],Ncount:['N','探测计数','1','时间窗中记录的离散事件数。','power'],
    rabi:['Ω_RF','RF Rabi 角频率','rad/s','电偶极矩与局部射频峰值场耦合强度。','wave'],dipole:['d_ab','跃迁电偶极矩','C·m','两个原子态之间的电偶极矩矩阵元。','material'],ERF:['E_RF','局部射频电场峰值','V/m','在原子所处位置的场，包含极化投影。','wave'],detuning:['Δ','RF 失谐','rad/s','驱动角频率与原子跃迁角频率之差。','wave'],
    Ydevice:['Y_d','器件增量导纳','S','指定偏置点附近的小信号导纳。','circuit'],Ybias:['Y_bias','偏置网络导纳','S','扼流、去耦与走线对射频端口的加载。','circuit'],Vbias:['V_b','偏置电压','V','决定器件工作点的直流电压。','circuit'],lambdaPole:['λ_i','系统极点','s⁻¹','线性化状态矩阵的特征值。','wave'],loopGain:['L(s)','环路增益','1','明确定义反馈拆分后的开环乘积。','circuit'],
    muScatter:['μ_s','散射系数','m⁻¹','弱散射输运近似中的平均散射损失率。','material'],muAbsorb:['μ_a','吸收系数','m⁻¹','介质真实耗散的平均衰减率。','material'],Icoh:['I_coh','相干强度','W/m²','平均场所对应的镜面相干强度。','power'],Sstruct:['S(q)','结构因子','1','随机粒子位置关联对单次散射的角向修正。','wave'],gpair:['g(r)','对分布函数','1','相距 r 的粒子对相对独立泊松分布的概率密度。','material'],qScatter:['q','散射波矢差','m⁻¹','出射与入射波矢之差。','wave'],
    qSheet:['q_s″','薄片面热源','W/m²','片导纳和切向场给出的平均面耗散。','power'],qVolume:['q_v‴','体积热源','W/m³','介质或金属体域内的局部耗散。','power'],Ttemp:['T','温度','K','热方程和材料温度依赖的状态变量。','material'],kHeat:['k','导热率','W/(m·K)','热方程中的材料导热系数。','material'],hc:['h_c','对流换热系数','W/(m²·K)','边界温差对应的热流系数。','power'],alphaT:['α_T','线膨胀系数','K⁻¹','温升转换为自由热应变的系数。','material'],epsStrain:['ε','应变张量','1','位移场对称梯度。','material'],sigmaStress:['σ','应力张量','Pa','弹性本构和热应变得到的力学应力。','material'],uDisp:['u','位移场','m','热载荷引起的罩体形变。','length']
  });
  for(const l of A.lessons)if(l.symbols)window.SYMBOL_MAP[l.id]=l.symbols;
  Object.assign(A.specialReferences,{
    'vlasov-moments':{label:'MIT OCW · Plasma Physics I：Vlasov–Maxwell 与流体矩',url:'https://ocw.mit.edu/courses/22-611j-introduction-to-plasma-physics-i-fall-2003/pages/lecture-notes/'},
    'landau-response':{label:'MIT OCW · Kinetic Theory of Plasma Waves and Landau Damping',url:'https://ocw.mit.edu/courses/22-611j-introduction-to-plasma-physics-i-fall-2006/resources/chap5/'},
    'photon-detection':{label:'NIST · 单光子探测器和探测模式',url:'https://www.nist.gov/quantum-information-science/quantum-sensing-explained/seeing-bits-light'},
    'rydberg-rf-sensing':{label:'NIST · Rydberg Atom-based Quantum RF Field Probes',url:'https://www.nist.gov/programs-projects/rydberg-atom-based-quantum-rf-field-probes'},
    'bias-device-network':{label:'IEEE · Active Metasurface with PIN-Diode Bias',url:'https://ieeexplore.ieee.org/abstract/document/11534899/authors'},
    'active-stability':{label:'MIT OCW · Stability via Frequency Response and Nyquist',url:'https://ocw.mit.edu/courses/res-6-010-electronic-feedback-systems-spring-2013/resources/lecture-7-stability-via-frequency-response/'},
    'random-coherent':{label:'MIT OCW · Advanced Electromagnetism: Random Scattering and Radiative Transfer',url:'https://ocw.mit.edu/courses/6-635-advanced-electromagnetism-spring-2003/pages/lecture-notes/'},
    'correlated-disorder':{label:'MIT OCW · Advanced Electromagnetism: Fundamentals of Random Scattering',url:'https://ocw.mit.edu/courses/6-635-advanced-electromagnetism-spring-2003/pages/lecture-notes/'},
    'surface-to-thermal':{label:'MIT OCW · Continuum Electromechanics: Field Coupling and Heat Transfer',url:'https://www.ocw.mit.edu/courses/6-642-continuum-electromechanics-fall-2008/pages/syllabus/'},
    'thermoelastic-radome':{label:'MIT OCW · Continuum Electromechanics: Thermal and Mechanical Coupling',url:'https://www.ocw.mit.edu/courses/6-642-continuum-electromechanics-fall-2008/pages/syllabus/'}
  });
  A.derivationPaths.push(
    {name:'等离子体动力学：从粒子分布到阻尼',summary:'冷模型 → Vlasov 速度矩 → 热速度共振 → 复色散',ids:['cold-plasma','vlasov-moments','landau-response']},
    {name:'量子探测：从光子数到射频场',summary:'模态量子化 → 计数噪声 → 原子能级耦合 → 场强',ids:['quantized-mode','photon-detection','rydberg-rf-sensing']},
    {name:'主动表面：从偏置加载到稳定性',summary:'片导纳 → 器件增量模型 → 闭环极点与鲁棒性',ids:['sheet','bias-device-network','active-stability']},
    {name:'随机介质：从相干衰减到角向功率',summary:'随机输运 → 平均场与总能量 → 位置关联',ids:['radiative-transfer','random-coherent','correlated-disorder']},
    {name:'多尺度热力：从损耗片到波束',summary:'功率闭合 → 面热源 → 热弹变形 → 孔径远场',ids:['ito-loss-balance','surface-to-thermal','thermoelastic-radome','radome-phase-beam']}
  );
  A.coverageAudit=[
    {title:'经典电磁场、微波与 FSS/FSR',status:'已有主干',details:'场、波、端口、周期结构、吸收、层叠与共形雷达罩。',ids:['maxwell','sparams','floquet','fsr']},
    {title:'ITO/PET 材料与图案',status:'第 8 版',details:'均匀片、TE/TM、基板、图案储能和多层功率闭合。',ids:['uniform-sheet-transmission','ito-pattern-resonance','ito-loss-balance']},
    {title:'等离子体动力学',status:'第 9 版补强',details:'从冷等离子体进入 Vlasov 速度矩与 Landau 线性阻尼，注明无碰撞和 Maxwell 分布条件。',ids:['cold-plasma','vlasov-moments','landau-response']},
    {title:'量子探测',status:'第 9 版补强',details:'相干态光子计数统计、探测效率与暗计数，以及 Rydberg 态射频场耦合。',ids:['quantized-mode','photon-detection','rydberg-rf-sensing']},
    {title:'主动器件稳定性',status:'第 9 版补强',details:'偏置器件小信号导纳、供电功率与闭环极点检查。',ids:['bias-device-network','active-stability']},
    {title:'复杂无序介质',status:'第 9 版补强',details:'区分镜面相干衰减与总功率吸收，引入位置相关的结构因子。',ids:['radiative-transfer','random-coherent','correlated-disorder']},
    {title:'多尺度热力耦合',status:'第 9 版补强',details:'薄片局部损耗映射至热方程，再把热变形反馈到雷达罩透射相位和波束。',ids:['em-thermal','surface-to-thermal','thermoelastic-radome']},
    {title:'仍需深挖',status:'持续拓展',details:'碰撞动力学与非 Maxwell 分布、量子测量反作用、非线性有源阵列全局稳定、强局域化和实验热力材料参数尚未系统覆盖。',ids:[]}
  ];
})();
