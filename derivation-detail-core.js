/* Hand-checked, equation-by-equation derivations. Phasors use exp(+jωt). */
(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    vector:{assumptions:'连续、足够光滑的矢量场；跨介质突变处改用积分形式或分布意义。',chain:[
      {title:'从微元通量定义散度',equations:['Φ_out=∮∂V F·n dS','∇·F=lim_{ΔV→0} Φ_out/ΔV'],note:'相邻微元共用面的法向相反，内部通量在求和时成对抵消。'},
      {title:'由小体积求和取连续极限',equations:['Σ_i (∇·F)_i ΔV_i=Σ_i∮∂V_i F·n_i dS','lim_{mesh→0} Σ_i (∇·F)_i ΔV_i=∫_V ∇·F dV=∮∂V F·dS'],note:'只有外边界仍保留通量；这给出高斯定理。'},
      {title:'用小环路定义旋度',equations:['n·(∇×F)=lim_{ΔS→0}(1/ΔS)∮∂S F·dl','Σ_i∮∂S_i F·dl=∮∂S F·dl'],note:'相邻小片的内部边方向相反，线积分同样抵消。'},
      {title:'取面片极限',equations:['lim_(max ΔS_i→0) Σ_i (∇×F)_i·n_i ΔS_i=∫_S (∇×F)·n dS','∮∂S F·dl=∫_S (∇×F)·n dS'],note:'这是斯托克斯定理；以后用跨界面的薄环路推导切向场边界。'}]},
    maxwell:{assumptions:'SI 单位；自由电荷 ρ_f、自由电流 J_f；含磁/电极化的材料响应归入 B、D。',chain:[
      {title:'电荷源和磁通约束',equations:['∮∂V D·dS=Q_f(V)=∫_V ρ_f dV','∮∂V B·dS=0','由高斯定理：∇·D=ρ_f，∇·B=0'],note:'对任意小体积均成立，才可由积分式推出局部微分式。'},
      {title:'时变磁通给出电场环量',equations:['∮∂S E·dl=−d/dt∫_S B·dS','∫_S(∇×E+∂_t B)·dS=0','对任意 S：∇×E=−∂_t B'],note:'法向与边界方向遵守右手定则；负号来自楞次定律。'},
      {title:'修正安培定律以保持电荷守恒',equations:['∇·J_f+∂_tρ_f=0，且 ρ_f=∇·D','∇·(J_f+∂_tD)=0','∇×H=J_f+∂_tD'],note:'旋度的散度恒为零，位移电流项使两式自洽。'},
      {title:'闭合本构并进入频域',equations:['线性各向同性：D=εE，B=μH，J_f=σE','e^{+jωt}：∇×E=−jωB，∇×H=J_f+jωD'],note:'在色散或非局域媒质中 ε、μ、σ 可是频率/波数相关张量，不能当常数。'}]},
    boundary:{assumptions:'界面单位法向 n 从 1 指向 2；电表面电流 K_s 和自由表面电荷 ρ_s；无奇异磁表面流。',chain:[
      {title:'让 Faraday 环路跨越界面',equations:['∮_C E·dl=−∂_t∫_S B·dS','环路高度 h→0：面积项→0','(E₂t−E₁t)·ℓ=0 ⇒ n×(E₂−E₁)=0'],note:'切向电场连续，前提是 B 没有足以补偿趋零面积的奇异项。'},
      {title:'对安培环路保留表面电流',equations:['∮_C H·dl=∫_S (J_f+∂_tD)·dS','h→0：体电流与位移项→0，片电流→K_s·(跨越方向)','n×(H₂−H₁)=K_s'],note:'电流方向与环路方向固定后，法向不能中途倒置。'},
      {title:'对高斯薄柱计算法向通量',equations:['∮_pillbox D·dS=Q_f=ρ_s ΔS','n·(D₂−D₁)=ρ_s','∮_pillbox B·dS=0 ⇒ n·(B₂−B₁)=0'],note:'薄柱侧面面积在高度趋零时消失。'},
      {title:'得到理想导体边界',equations:['PEC 内部 E=0；切向连续 ⇒ E_t,out=0','n×H_out=K_s（取 PEC 为介质 1）'],note:'有限导电率需使用表面阻抗或体材料模型，不能仍强制 E_t=0。'}]},
    poynting:{assumptions:'瞬时线性、非色散、无运动介质；峰值相量的周期平均另算。',chain:[
      {title:'使用矢量恒等式',equations:['∇·(A×B)=B·(∇×A)−A·(∇×B)','取 A=E、B=H ⇒ ∇·(E×H)=H·(∇×E)−E·(∇×H)'],note:'此处是局部恒等式，还没有引入材料损耗。'},
      {title:'代入 Maxwell 两条旋度方程',equations:['∇×E=−∂_tB；∇×H=J_f+∂_tD','∇·(E×H)=−H·∂_tB−E·∂_tD−E·J_f'],note:'每项都是 W/m³；有耗散时 E·J_f 为电磁能转成其它形式的功率密度。'},
      {title:'在所述本构下识别储能',equations:['H·∂_tB+E·∂_tD=∂_t[(B·H+D·E)/2]','u=(B·H+D·E)/2，S=E×H','∂_t u+∇·S+E·J_f=0'],note:'强色散材料的瞬时储能不能照搬简单的 ε|E|²/2。'},
      {title:'对周期相量取时间平均',equations:['〈S〉=½Re(Ẽ×H̃*)','〈p_J〉=½Re(J̃·Ẽ*)','∫∂V〈S〉·n dS=−∫_V〈p_J〉dV（稳态）'],note:'全部出射端口和侧向泄漏都计入后，才可把 A 写成 1−R−T。'}]},
    waveeq:{assumptions:'均匀、无源、线性、无损、各向同性介质；e^{+jωt}。',chain:[
      {title:'写频域旋度方程',equations:['∇×E=−jωμH','∇×H=jωεE'],note:'此处无自由电流；μ 和 ε 为均匀标量。'},
      {title:'对第一式再取旋度',equations:['∇×∇×E=−jωμ(∇×H)','=−jωμ(jωεE)=+ω²μεE'],note:'两个 j 相乘是 −1，前面还有负号，故得到正号。'},
      {title:'用无源高斯定律消去纵向项',equations:['∇×∇×E=∇(∇·E)−∇²E','∇·D=ε∇·E=0 ⇒ ∇·E=0','∇²E+ω²μεE=0，k²=ω²με'],note:'若 ε 不均匀，不能直接令 ∇·E=0。'},
      {title:'代入沿 +z 的平面波并求阻抗',equations:['E=E₀ x̂ e^{−jkz}；∇×E=−jk E₀ ŷ e^{−jkz}','−jkE₀ ŷ=−jωμH ⇒ H=(k/ωμ)E₀ ŷ','η=|E|/|H|=ωμ/k=√(μ/ε)'],note:'场、传播方向构成右手系；对损耗介质 k、η 一般是复数。'}]},
    fresnel:{assumptions:'平面界面、各向同性均匀媒质、无片电流；一对同极化平面波，法线从 1 指向 2。',chain:[
      {title:'切向相位匹配得到 Snell 关系',equations:['e^{−jk₁ sinθ₁ x}=e^{−jk₂ sinθ₂ x} 对所有 x','k₁sinθ₁=k₂sinθ₂'],note:'反射波的切向波数与入射波相同。'},
      {title:'由 k×E=ωμH 求波阻抗',equations:['Z_TE=E_t/H_t=ωμ/k_z=η/cosθ','Z_TM=E_t/H_t=k_z/(ωε)=ηcosθ','Y_pol=1/Z_pol'],note:'H_t 在反射波的切向标量方向取反，这是边界代数中反射负号的来源。'},
      {title:'用切向场连续联立',equations:['E_i+E_r=E_t','Y₁(E_i−E_r)=Y₂E_t','代入 E_t=E_i+E_r：Y₁(E_i−E_r)=Y₂(E_i+E_r)'],note:'这里的 E 指切向电场振幅；TM 若使用全电场幅度，其系数需另做投影。'},
      {title:'解反射和透射振幅',equations:['r_t=E_r/E_i=(Y₁−Y₂)/(Y₁+Y₂)=(Z₂−Z₁)/(Z₂+Z₁)','t_t=E_t/E_i=1+r_t=2Y₁/(Y₁+Y₂)','无损传播模：R=|r_t|²，T=(ReY₂/ReY₁)|t_t|²'],note:'先用功率归一化检查 R+T=1；复媒质和全反射须明确功率流定义。'}]},
    'uniform-sheet-transmission':{assumptions:'零厚度均匀电薄片、两侧同一无损均匀媒质（实波阻抗 η）、正入射、单一传播模；Y_s 可为复数且被动 ReY_s≥0。',chain:[
      {title:'写电场连续条件',equations:['E_t=E_i+E_r','t=1+r'],note:'纯电薄片无磁表面流，切向 E 连续。'},
      {title:'写切向 H 的跳变',equations:['H_i−H_r−H_t=J_s=Y_sE_t','H=E/η ⇒ (E_i−E_r−E_t)/η=Y_sE_t'],note:'这里正负号按传播方向给 H 的符号，等价于 n×ΔH=J_s。'},
      {title:'消去反射幅度',equations:['E_i−E_r−(E_i+E_r)=−2E_r','−2r/η=Y_s(1+r)','r=−ηY_s/(2+ηY_s)，t=2/(2+ηY_s)'],note:'Y_s→0 时 t→1；Y_s→∞ 时 r→−1，是两个必要的极限检查。'},
      {title:'用功率闭合推导吸收',equations:['R=|r|²，T=|t|²','A=1−R−T=4Re(ηY_s)/|2+ηY_s|²','Y_s=G_s≥0 为实数：A=4x/(2+x)²，x=ηG_s'],note:'dA/dx=4(2−x)/(2+x)³，故 x=2 时 A_max=1/2；反射背板会改变此上限。'}]},
    sparams:{assumptions:'所有端口采用参考阻抗 Z₀ 和功率波归一化；某一频率，线性网络。',chain:[
      {title:'定义入射与出射功率波',equations:['a_i=(V_i+Z₀I_i)/(2√Z₀)','b_i=(V_i−Z₀I_i)/(2√Z₀)','P_i,net=|a_i|²−|b_i|²（实 Z₀）'],note:'电流方向取流入网络；若 Z₀ 复数要指定功率波或伪波的不同定义。'},
      {title:'线性网络引出 S 矩阵',equations:['b_i=Σ_j S_ij a_j','仅激励端口 1 且其余匹配：S₁₁=b₁/a₁，S₂₁=b₂/a₁'],note:'未匹配的其它端口会产生再反射，不能直接把一次测得的比例当定义值。'},
      {title:'功率比例与插入损耗',equations:['R=|S₁₁|²，T=|S₂₁|²（两端口、功率归一化）','IL_dB=−10log₁₀T=−20log₁₀|S₂₁|','A=1−Σ_全部出射端口|S_p1|²'],note:'周期表面打开高阶 Floquet 模后，单个 S₂₁ 不再代表所有透射功率。'},
      {title:'由传输相位求群延迟',equations:['S₂₁(ω)=|S₂₁|e^{jφ(ω)}','t_out(t) 的相位项 ωt+φ(ω)，驻相条件 t+φ′(ω)=0','τ_g=−dφ/dω'],note:'先展开相位再求导；在透射零点附近，群延迟的物理解释需谨慎。'}]},
    abcd:{assumptions:'端口 2 的电流 I₂ 取从网络流向负载，故 [V₁,I₁]ᵀ=M[V₂,I₂]ᵀ；同一实参考阻抗 Z₀。',chain:[
      {title:'把电片写成并联导纳矩阵',equations:['V₁=V₂；I₁=I₂+Y_sV₂','[V₁,I₁]ᵀ=[1,0;Y_s,1][V₂,I₂]ᵀ'],note:'电场跨片连续对应电压连续；片电流使磁场或等效线电流跳变。'},
      {title:'串接矩阵按物理顺序相乘',equations:['[V₁,I₁]ᵀ=M_A[V_m,I_m]ᵀ','[V_m,I_m]ᵀ=M_B[V₂,I₂]ᵀ','M_total=M_A M_B'],note:'左边矩阵对应更靠近端口 1 的一层；交换次序一般改变结果。'},
      {title:'匹配端口 2 并求端口 1 入射波',equations:['V₂=Z₀ I₂；[V₁,I₁]ᵀ=[A Z₀+B,C Z₀+D]ᵀ I₂','a₁=(V₁+Z₀I₁)/(2√Z₀)','b₂=V₂/√Z₀（端口 2 无反向入射）'],note:'这一波变量归一化与散射参数专题一致。'},
      {title:'得到 S₂₁ 并核对单片极限',equations:['S₂₁=b₂/a₁=2/(A+B/Z₀+C Z₀+D)','对 M_sheet=[1,0;Y_s,1]：S₂₁=2/(2+Y_sZ₀)'],note:'与电磁边界的薄片推导相同，是矩阵约定的检验。'}]},
    multilayer:{assumptions:'单一传播模、均匀无损层、层波阻抗 Z_i、相位厚度 δ_i=k_zi d_i；同一 ABCD 电流方向约定。',chain:[
      {title:'层内解为两束反向波',equations:['V(z)=V⁺e^{−jk_z z}+V⁻e^{+jk_z z}','I(z)=[V⁺e^{−jk_z z}−V⁻e^{+jk_z z}]/Z_i'],note:'TE/TM 用各自的 Z_i；只要传播级次相互耦合，此标量 2×2 模型就不完整。'},
      {title:'由右端场反解行波振幅',equations:['V⁺e^{−jδ_i}=(V_d+Z_iI_d)/2','V⁻e^{+jδ_i}=(V_d−Z_iI_d)/2'],note:'下标 d 表示层右端 z=d_i。'},
      {title:'代回左端并用 Euler 恒等式',equations:['V_0=V_d cosδ_i+jZ_iI_d sinδ_i','I_0=j(V_d/Z_i)sinδ_i+I_d cosδ_i','M_i=[cosδ_i,jZ_i sinδ_i;j sinδ_i/Z_i,cosδ_i]'],note:'此相量和坐标约定下的符号可通过 d→0 时 M→I 检验。'},
      {title:'级联片层后换算 S',equations:['M_total=M_sheet,1 M_d,1 M_sheet,2⋯','S₂₁=2/(A+B/Z₀+C Z₀+D)','同阻抗、无损网络：|S₁₁|²+|S₂₁|²=1'],note:'毫米波多层 FSS 应检查高阶 Floquet 模和有限尺寸，不能只看 2×2 近似。'}]},
    resonance:{assumptions:'理想、线性、集总 L 与 C；单一模式；加载损耗较小时。',chain:[
      {title:'写串联 LC 的阻抗',equations:['Z_L=jωL；Z_C=1/(jωC)=−j/(ωC)','Z_series=j(ωL−1/(ωC))'],note:'电感与电容两项虚部符号相反。'},
      {title:'令虚部抵消求固有频率',equations:['ω₀L−1/(ω₀C)=0','ω₀²=1/(LC) ⇒ ω₀=1/√(LC)'],note:'有限电阻不会使阻抗严格为零；峰值频率还依赖端口加载。'},
      {title:'写并联 LC 导纳',equations:['Y_parallel=1/(jωL)+jωC=j(ωC−1/(ωL))','ω=ω₀ 时 Y_parallel=0'],note:'并联 LC 在理想谐振处对并联支路呈开路；映射到 FSS 透反射必须说明它是串联片还是并联片。'},
      {title:'由储能和损耗定义 Q',equations:['W_max=½LI_pk²=½CV_pk²','Q=ω₀ W_stored/P_loss','1/Q_loaded≈1/Q_internal+1/Q_external'],note:'最后一式假定可分离的弱损耗通道；用 3 dB 带宽估 Q 还需孤立单峰和恰当端口条件。'}]}
  });
})();
