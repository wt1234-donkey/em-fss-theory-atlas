/* Four research derivation paths, following the site's SI and e^{+jωt} convention. */
(function () {
  'use strict';
  const A = window.ATLAS;
  const paths = [
    {
      name: '缝隙电容：从电荷到储能',
      ids: ['electrostatic-gap', 'fss-circuit'],
      summary: '泊松方程 → 电位差与电荷 → 场能 → 等效 C → FSS 谐振'
    },
    {
      name: '金属路径电感：从电流到储能',
      ids: ['magnetostatic-path', 'fss-circuit'],
      summary: '安培定律 → 磁通和磁能 → 等效 L → 电流路径与谐振'
    },
    {
      name: '雷达罩：从透射相位到波束与群延迟',
      ids: ['aperture', 'radome-phase-beam', 'radome-group-delay'],
      summary: '罩面复透射 → 孔径相位 → 主瓣偏转 → 宽带群延迟'
    },
    {
      name: '吸收边界：从能量守恒到厚度约束',
      ids: ['absorber', 'passive-absorption-bound', 'fsr'],
      summary: '功率闭合 → 电阻片极限 → 四分之一波长匹配 → 被动厚度约束'
    }
  ];
  A.derivationPaths = paths;
  A.lessons.push(
    {
      id:'electrostatic-gap',chapter:'field',title:'缝隙电容：泊松方程、场能与等效 C',level:'推导主线',time:30,
      history:'静电势与泊松方程使任意边界形状的电容可以由场求出。FSS 图案的贴片边缘、开缝与层间耦合，都可在电尺寸较小时用这一思路建立等效电容。',
      idea:'给两侧金属规定电位差，解出缝隙电场；电荷和场能分别给出同一个等效电容。',
      steps:[
        ['明确几何与边界','选一对承担相反电荷的导体，电位分别固定为 V 和 0；介质内部无自由体电荷，金属表面视为等势。周期 FSS 还需设置与实际对称性一致的侧边界。'],
        ['从高斯定律得到势方程','E=−∇φ，D=εE，∇·D=ρ_f，因而 ∇·(ε∇φ)=−ρ_f；均匀且无源的缝隙内化为 ∇²φ=0。有介质界面时分别求解并满足 φ 连续、D 的法向跃变等于自由面电荷。'],
        ['由电位恢复电场与电荷','E=−∇φ；在任意包围正极板的闭合曲面上积分 Q=∮D·n dS。给定电位差 V，定义 C_Q=Q/V。这个 Q 是一个单元中所定义端口上的电荷，不能把不同端口混算。'],
        ['用场能独立校核','静态线性无损介质的电场能 W_e=½∫_Ω E·D dΩ=½CV²，所以 C_W=2W_e/V²；C_Q 与 C_W 的一致性可用于检查边界、网格和积分范围。'],
        ['平行板近似作为尺度检查','忽略边缘场、面积为 A、间距 g 且场近似均匀时，E≈V/g，Q≈εAV/g，故 C≈εA/g。FSS 缝隙的边缘场通常显著，不能把实际窄缝直接当成理想平行板。'],
        ['连接到 FSS 的谐振','把提取的 C 与同一模态的 L 配对，在单一弱损耗集总近似下 ω₀≈1/√(LC)；增大电场集中区域或缩小有效缝隙常增大 C，但需用全波检查耦合和频移。']
      ],
      formula:'∇·(ε∇φ)=−ρ_f   E=−∇φ   C=Q/V=2W_e/V²   W_e=½∫E·D dΩ',
      figure:'capacitor',use:'估算贴片间隙、层间开槽与交指结构的电容，对照 1.5–1.7 GHz 窗口的谐振调节。',
      caution:'静电等效要求单元在目标频段电尺寸较小且端口电荷定义清楚；色散、损耗和多模耦合时 C 可能不再是常数。',
      symbols:['phiPotential','epsilon','E','D','Qcharge','Vgap','We','C','gGap']
    },
    {
      id:'magnetostatic-path',chapter:'field',title:'电流路径电感：静磁场、磁通与等效 L',level:'推导主线',time:30,
      history:'稳恒电流的安培定律与磁场储能建立了电感的场定义。弯折导线、环路及网格 FSS 的电流路径可以用磁能解释其低频感性响应。',
      idea:'先指定电流及回流路径，再求磁场；从磁通链和磁场能量提取同一个端口电感。',
      steps:[
        ['指定闭合电流回路','给导体施加端口电流 I，同时明确回流路径或周期边界。仅取一根孤立“前进导线”无法定义唯一的回路电感；真实 FSS 还可能具有位移电流回流。'],
        ['求静磁场','在稳恒条件下 ∇×H=J、∇·B=0，且 B=μH；可令 B=∇×A，合适规范下在均匀介质中得到 ∇²A=−μJ。'],
        ['计算磁通链','沿选定回路围出的有向面求 Φ=∫_S B·n dS；单匝回路 L_Φ=Φ/I。多匝线圈用总磁链 Ψ=NΦ，L_Φ=Ψ/I。回路和定向应一致。'],
        ['由场能校核','静态线性无损介质的 W_m=½∫_Ω B·H dΩ=½LI²，故 L_W=2W_m/I²；正确覆盖近场和回流场时，L_Φ 与 L_W 应相符。'],
        ['分析几何变化','路径增长通常增加磁场占据范围和电感；并行回流、邻元互感、导体宽度与介质磁导率都改变数值，不能单凭线段总长决定 L。'],
        ['接回谐振电路','与同一模态的缝隙电容 C 联合，ω₀≈1/√(LC)。对毫米波图案要再检查趋肤效应、动力电感是否显著以及分布电流高阶模。']
      ],
      formula:'∇×H=J   B=μH   L=Ψ/I=2W_m/I²   W_m=½∫B·H dΩ',
      figure:'circuit',use:'比较单连通金属图案的不同绕行路径，定位 5 GHz 阻带电流环路和角度敏感的互感。',
      caution:'对周期开放结构，“L”依端口和模态的选择而定；磁通与能量提取时必须包含回流及邻单元场。',
      symbols:['J','Ipath','H','B','mu','A_vec','PsiFlux','Wm','L']
    },
    {
      id:'radome-phase-beam',chapter:'application',title:'雷达罩透射相位如何改变主瓣方向',level:'推导主线',time:28,
      history:'天线阵列理论和孔径积分把各位置的相位差转换成远场干涉。雷达罩增加的局部透射相位因此会表现为增益变化、波束偏移和旁瓣变化。',
      idea:'把罩面每一处的复透射系数乘到孔径场上，再对观测方向求相干叠加。',
      steps:[
        ['固定孔径和相位约定','用 e^{+jωt}，在 x 方向孔径上定义罩前场 E_in(x)；罩体的局部传输 t(x,ω)=|t|e^{jφ_t}，需使用相同参考面。'],
        ['构造罩后等效孔径','在局部透射、忽略多次散射近似下 E_out(x,ω)≈t(x,ω)E_in(x,ω)。空间常数相位只整体平移相位参考，不改变固定频率的功率方向图。'],
        ['计算远场角谱','对与孔径法向成 θ 的方向，F(θ)∝∫E_out(x)e^{+jk₀x sinθ}dx；二维孔径再对 y 积分，矢量极化与投影需另行处理。'],
        ['提取线性相位梯度','若 E_in 在参考方向为等相位，且 φ_t(x)=φ₀+gx，则相干峰近似满足 k₀ sinθ_peak+g=0，即 sinθ_peak≈−g/k₀。反向定义 x 或远场核时符号相应反转。'],
        ['分离非线性残差','对加权孔径相位先拟合常数项和线性斜率，剩余的非线性相位与振幅起伏引起主瓣展宽和旁瓣变化，需算完整方向图才能定量判定。'],
        ['回到共形雷达罩','不同罩面点的法线改变 θ_local 和 TE/TM 投影；先由 t(f,θ_local,φ_local,pol) 构造场，再用罩前/罩后全波或实测方向图验证。']
      ],
      formula:'F(θ)∝∫E_in(x)t(x)e^{+jk₀x sinθ}dx   sinθ_peak≈−(∂φ_t/∂x)/k₀',
      figure:'radome',use:'把罩体通带相位稳定性与波束指向、旁瓣和交叉极化指标联系起来。',
      caution:'局部透射与线性梯度结论依赖远场、弱多次散射、孔径振幅覆盖和一致参考面；强曲率时需有限罩体联算。',
      symbols:['tLocal','phase','gPhase','k0','theta','E','Ffar','Dphi']
    },
    {
      id:'radome-group-delay',chapter:'application',title:'雷达罩群延迟：相位斜率与宽带脉冲',level:'推导主线',time:26,
      history:'窄带方向图关注单频相位，宽带雷达还需考察传输相位随频率的变化；群延迟把这种频散对应到脉冲包络的到达时间。',
      idea:'同一个罩面位置的相位频率斜率决定局部延迟，位置间延迟差会让宽带波前随频率改变。',
      steps:[
        ['定义复传输','在固定入射角、极化和端口参考面，写 t(x,ω)=|t(x,ω)|e^{jφ(x,ω)}；先沿频率对 φ 展相，否则 ±π 跳变会制造虚假的延迟尖峰。'],
        ['在中心频率展开相位','φ(x,ω)≈φ(x,ω₀)+(ω−ω₀)φ′(x,ω₀)+½(ω−ω₀)²φ″(x,ω₀)。只保留一阶时频带须足够窄。'],
        ['得到群延迟','对 e^{+jωt} 及 t=e^{jφ}，包络时间位移 τ_g(x)=−∂φ(x,ω)/∂ω；纯传播 t=e^{−jωd/v} 给 τ_g=d/v>0，作为符号检查。'],
        ['关注空间差值','定义 Δτ_g(x)=τ_g(x)−参考孔径的加权平均。统一参考面后，共同的常数延迟不会造成孔径内相对时差。'],
        ['连接波束色散','各频率分别以 φ(x,ω) 求 F(θ,ω) 和 θ_peak(ω)；若相位梯度随频率变化，就会出现波束色散。局部 φ″ 还影响脉冲展宽。'],
        ['实际提取','对复 S₂₁ 的相位先去端口参考面传播、再展开和求导；在 |S₂₁| 很小或零点附近，相位不稳定，延迟应标为不可靠。']
      ],
      formula:'τ_g(x,ω)=−∂arg t(x,ω)/∂ω   Δτ_g=τ_g−⟨τ_g⟩   φ″=∂²φ/∂ω²',
      figure:'angle',use:'补充 1.5–1.7 GHz 通带的幅相验收，分析雷达罩对宽带脉冲和扫描方向的影响。',
      caution:'群延迟定义要求相位连续且传输幅值足够；相位基准的频率依赖必须先校准。',
      symbols:['tLocal','phase','omega','tauGroup','DeltaTau','phase2','S21']
    },
    {
      id:'passive-absorption-bound',chapter:'advanced-fss',title:'吸收带宽、被动性与厚度约束',level:'推导主线',time:32,
      history:'电阻片匹配、Salisbury 屏的四分之一波长间隔，以及 Rozanov 对金属背板被动吸波体的带宽—厚度研究，解释了薄型宽带强吸收为何困难。',
      idea:'从功率守恒区分“吸收”和“透射”；再由单片与背板模型看到结构约束，避免把背板吸波界限直接套给透射型 FSR。',
      steps:[
        ['先数清所有功率通道','被动线性结构中 A(ω)=1−ΣR_mn(ω)−ΣT_mn(ω)≥0；只取零级 |S₁₁|²、|S₂₁|² 的写法仅在没有其他传播级和交叉极化通道时成立。'],
        ['求对称电阻薄片的极限','两侧相同、单一传播模、无磁响应的零厚度实导纳片，令 x=Y_s Z₀≥0；r=−x/(2+x)、t=2/(2+x)，得 A=4x/(2+x)²。'],
        ['对片阻优化','dA/dx=4(2−x)/(2+x)³；x=2 给 A_max=0.5，即最佳 R_s=Z₀/2。此 50% 限值仅属于上述双侧对称电薄片模型。'],
        ['用背板消除透射','PEC 后方不存在透射，故 A=1−|Γ|²。自由空间间隔层的输入阻抗 Z_in=jZ₀tan(βd)（短路终端、e^{+jωt}），在 βd≈π/2 时输入导纳趋零。'],
        ['四分之一波长处匹配','在间隔层前方加实电阻片，总导纳 Y_tot≈1/R_s；取 R_s≈Z₀ 则 Γ≈0、A≈1。其中心频率厚度 d≈λ₀/4；离开中心时短路支路失配，产生有限带宽。'],
        ['说明被动带宽与厚度','被动、线性、时不变、因果且金属背板的平面吸波体，反射系数全谱的积分受静态材料参数及厚度约束（Rozanov）。计算具体下限须先核对材料、正入射及背板等条件；不能把此背板公式直接用于可透射 FSR。'],
        ['回到 FSR 指标','无背板 FSR 的吸收带须同时压低 R 与 T，通带则必须提高 T。若平均频段 B 包含透射窗口 P，且 P 内 T≥T_min，则 ⟨A⟩_B≤1−(|P|/|B|)T_min；优化前应明确平均时是否剔除通带。']
      ],
      formula:'A=1−R−T   A_sheet=4x/(2+x)²≤½   x=Y_s Z₀   d≈λ₀/4（背板匹配中心）',
      figure:'absorb',use:'规划 2–40 GHz 吸收带与 24 GHz 以上透射窗的权衡，并选择电阻层、间隔厚度和匹配策略。',
      caution:'四分之一波长是 Salisbury 型自由空间间隔的中心频率估计，不是所有吸波体的最低厚度；Rozanov 的经典结论针对金属背板，不可直接推广为无背板透射 FSR 的数值上界。',
      symbols:['Aabs','Rpow','Tpow','Rs','Ys','Z0','d','beta','Gamma','Bband','Pband']
    }
  );
  A.lessons.sort((a,b)=>A.chapters.findIndex(c=>c.id===a.chapter)-A.chapters.findIndex(c=>c.id===b.chapter));
  Object.assign(window.SYMBOL_CATALOG,{
    Qcharge:['Q','端口上的自由电荷','C','包围指定正极板的 D 通量；决定 C=Q/V。','power'],
    Vgap:['V','两导体间电位差','V','指定的导体电位差，电位零点可以任意选择。','circuit'],
    We:['W_e','电场储能','J','以静态线性无损介质的 ½∫E·D 计算。','field'],
    gGap:['g','缝隙宽度','m','两导体之间的有效间距；平行板近似忽略边缘场。','length'],
    Ipath:['I','端口回路电流','A','必须指定回流路径，才能定义自感与磁通。','current'],
    PsiFlux:['Ψ','磁通链','Wb','有向磁通按回路匝数加总，单匝时为 Φ。','field'],
    Wm:['W_m','磁场储能','J','由磁场积分得到，再用 L=2W_m/I² 提取电感。','field'],
    tLocal:['t(x,ω)','局部复透射系数','1','固定位置、频率、角度与极化时罩后的场幅与罩前场幅之比。','port'],
    gPhase:['g=∂φ/∂x','孔径相位梯度','rad/m','线性相位斜率决定相干峰的近似偏转方向。','angle'],
    k0:['k₀','自由空间波数','rad/m','k₀=ω/c₀；远场方向对应横向波数 k₀sinθ。','wave'],
    Ffar:['F(θ)','远场方向图复振幅','相对单位','孔径场沿观察方向相干叠加后的复振幅。','angle'],
    tauGroup:['τ_g','局部群延迟','s','与相位频率导数的负值对应，先展开相位再求导。','wave'],
    DeltaTau:['Δτ_g','孔径相对群延迟','s','局部群延迟减去孔径加权平均延迟。','angle'],
    phase2:['φ″','相位二阶频率导数','s²','群延迟色散的一个度量，关系到宽带脉冲展宽。','wave'],
    Bband:['B','平均吸收所用频带','Hz','作为积分或采样平均的整个频率集合；必须声明是否包含通带。','wave'],
    Pband:['P','B 内的透射窗口','Hz','与频带 B 求交后的通带集合，其带宽以 |P| 表示。','wave']
  });
  Object.assign(window.SYMBOL_MAP,{
    'electrostatic-gap':['phiPotential','epsilon','E','D','Qcharge','Vgap','We','C','gGap'],
    'magnetostatic-path':['J','Ipath','H','B','mu','PsiFlux','Wm','L'],
    'radome-phase-beam':['tLocal','phase','gPhase','k0','theta','Ffar','Dphi'],
    'radome-group-delay':['tLocal','phase','omega','tauGroup','DeltaTau','phase2','S21'],
    'passive-absorption-bound':['Aabs','Rpow','Tpow','Rs','Ys','Z0','d','beta','Gamma','Bband','Pband']
  });
  A.specialReferences['electrostatic-gap']={label:'MIT OCW · 泊松方程、场与电容（课程讲义）',url:'https://ocw.mit.edu/courses/8-022-physics-ii-electricity-and-magnetism-fall-2004/pages/lecture-notes/'};
  A.specialReferences['magnetostatic-path']={label:'MIT OCW · 自感与磁场能（课程讲义）',url:'https://ocw.mit.edu/courses/8-022-physics-ii-electricity-and-magnetism-fall-2004/pages/lecture-notes/'};
  A.specialReferences['radome-phase-beam']={label:'MIT OCW · 孔径天线与相控阵波束',url:'https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/MIT6_013S09_chap10.pdf'};
  A.specialReferences['radome-group-delay']={label:'MIT OCW · 连续相位和群延迟讲义',url:'https://ocw.mit.edu/courses/6-341-discrete-time-signal-processing-fall-2005/c1e8402bc2d0d548fbdc34e3db8dbf0d_lec02.pdf'};
  A.specialReferences['passive-absorption-bound']={label:'Rozanov (2000) · 金属背板吸波体厚度与带宽',url:'https://doi.org/10.1109/8.884491'};
})();
