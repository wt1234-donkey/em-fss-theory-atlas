(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    continuity:{assumptions:'电荷密度与电流局部可微；体积 V 固定，外法线向外。',chain:[
      {title:'对固定体积列电荷账本',equations:['Q_V(t)=∫_V ρ_f(r,t)dV','dQ_V/dt=−∮_∂V J_f·n dS'],note:'正向外电流让体内自由电荷减少。'},
      {title:'化为局部连续性方程',equations:['∫_V ∂_tρ_f dV=−∫_V ∇·J_f dV','任意 V：∂_tρ_f+∇·J_f=0'],note:'第二步依赖体积任意，而非仅对某个器件成立。'},
      {title:'对原安培定律取散度',equations:['若 ∇×H=J_f，则 ∇·J_f=∇·(∇×H)=0','但一般 ∇·J_f=−∂_tρ_f≠0'],note:'时变电荷使缺少位移电流的形式自相矛盾。'},
      {title:'加入位移电流并检查',equations:['∇×H=J_f+∂_tD','取散度：0=∇·J_f+∂_t∇·D','由 ∇·D=ρ_f 恢复 ∂_tρ_f+∇·J_f=0'],note:'电容间隙的位移电流保证环路和跨面的积分一致。'}]},
    skin:{assumptions:'良导体 σ≫ωε、均匀 μ、半无限区域 z>0；峰值相量 e^{+jωt}，场向 +z 衰减。',chain:[
      {title:'在导体内联立旋度方程',equations:['∇×H≈σE，∇×E=−jωμH','均匀且 ∇·E≈0 ⇒ ∇²E≈jωμσE'],note:'位移电流可忽略仅限良导体频段。'},
      {title:'求衰减传播常数',equations:['E_x(z)=E_0 e^{−γz}，γ²=jωμσ','√j=(1+j)/√2 ⇒ γ=(1+j)/δ','δ=√[2/(ωμσ)]'],note:'场幅到深度 δ 变为表面值的 e⁻¹。'},
      {title:'由 Faraday 定律求 H',equations:['∇×E=−γE_x ŷ=−jωμH_y ŷ','H_y=(γ/jωμ)E_x','E_x(0)/H_y(0)=jωμ/γ'],note:'导体内 E、H 有相位差，不可用自由空间阻抗替代。'},
      {title:'化简表面阻抗',equations:['Z_s=jωμδ/(1+j)=(1+j)/(σδ)','R_s=ReZ_s=1/(σδ)'],note:'粗糙度、非局域输运与薄膜厚度接近 δ 时需改用更完整模型。'}]},
    telegrapher:{assumptions:'准 TEM 均匀传输线，单位长度 R、L、G、C；电压和电流沿 +z 定向。',chain:[
      {title:'对长度 dz 写电压回路',equations:['V(z,t)−V(z+dz,t)=R dz I+L dz ∂_t I','dz→0：∂_zV=−RI−L∂_t I'],note:'串联电阻和磁储能分别给出两项。'},
      {title:'对长度 dz 写电流节点',equations:['I(z,t)−I(z+dz,t)=G dz V+C dz ∂_tV','dz→0：∂_zI=−GV−C∂_tV'],note:'漏电导与电容位移电流都是分布并联支路。'},
      {title:'进入频域求传播常数',equations:['dV/dz=−(R+jωL)I，dI/dz=−(G+jωC)V','d²V/dz²=(R+jωL)(G+jωC)V','γ=√[(R+jωL)(G+jωC)]'],note:'取 Reγ≥0 对应被动线的衰减分支。'},
      {title:'代回行波求特性阻抗',equations:['V⁺=V₀e^{−γz} ⇒ I⁺=γV⁺/(R+jωL)','Z_c=V⁺/I⁺=(R+jωL)/γ=√[(R+jωL)/(G+jωC)]','R=G=0：Z_c=√(L/C)，γ=jω√(LC)'],note:'这也说明微波层状介质为什么能用传输线矩阵描述。'}]},
    reflection:{assumptions:'均匀线阻抗 Z₀、长度 ℓ、负载 Z_L，电流向负载流动；相量 e^{+jωt}。',chain:[
      {title:'写末端电压和电流',equations:['V_L=V⁺+V⁻','I_L=(V⁺−V⁻)/Z₀','Z_L=V_L/I_L'],note:'反向行波电流必须带负号。'},
      {title:'消元得到负载反射系数',equations:['Z_L/Z₀=(1+Γ_L)/(1−Γ_L)，Γ_L=V⁻/V⁺','Γ_L=(Z_L−Z₀)/(Z_L+Z₀)'],note:'短路 Γ_L=−1，开路 Γ_L=+1。'},
      {title:'把负载反射搬回输入端',equations:['Γ_in=Γ_L e^{−2γℓ}','Z_in=Z₀(1+Γ_in)/(1−Γ_in)'],note:'往返路径是 2ℓ；损耗线的反射幅度也随之衰减。'},
      {title:'无损线化为正切形式',equations:['γ=jβ ⇒ Z_in=Z₀(Z_L+jZ₀tanβℓ)/(Z₀+jZ_Ltanβℓ)','βℓ=π/2：Z_in=Z₀²/Z_L'],note:'四分之一波长阻抗倒换需避开带宽和寄生限制。'}]},
    absorber:{assumptions:'正入射、无透射金属背板、均匀无损间隔层、单电阻片；中心频率比较理想 Salisbury 屏。',chain:[
      {title:'从背板短路求间隔层输入阻抗',equations:['Z_L=0','Z_d,in=jZ_d tan(βd)','βd=π/2 ⇒ |Z_d,in|→∞'],note:'四分之一波长把金属短路变换成片层处的开路。'},
      {title:'将片层与输入支路并联',equations:['Y_in=Y_s+1/Z_d,in','中心频率：Y_in≈Y_s=1/R_s'],note:'无损且理想背板使透射 T=0。'},
      {title:'令前表面反射为零',equations:['r=(Y₀−Y_in)/(Y₀+Y_in)','r=0 ⇒ Y_in=Y₀=1/Z₀','R_s=Z₀（同媒质正入射）'],note:'这是等效方阻，不等于任意图案的直流片阻。'},
      {title:'由功率闭合判断吸收',equations:['A=1−R−T=1−|r|²','匹配且背板无漏：r=0，T=0 ⇒ A=1'],note:'斜入射需改用各极化 Z_TE/TM；薄层与宽带匹配不能套用单频结论。'}]},
    'radome-group-delay':{assumptions:'线性时不变局部透射，在有限通带内 |t(ω)| 不接近零且相位连续展开。',chain:[
      {title:'对输入窄带包络作频率分解',equations:['E_in(t)=Re∫ A(ω)e^{jωt}dω','t(ω)=|t(ω)|e^{jφ(ω)}','E_out(t)∝∫ A(ω)|t(ω)|e^{j[ωt+φ(ω)]}dω'],note:'φ 必须采用同一参考面和连续展开，不能直接微分包裹在 ±π 的相位。'},
      {title:'在中心频率展开相位',equations:['φ(ω)≈φ(ω₀)+φ′(ω₀)(ω−ω₀)+½φ″(ω₀)(ω−ω₀)²','线性项的总相位对 ω 的导数是 t+φ′(ω₀)'],note:'二阶项给群延迟色散，会改变脉冲形状。'},
      {title:'由驻相条件求延迟',equations:['t_peak+φ′(ω₀)=0','τ_g=−dφ/dω|ω₀'],note:'相位斜率表示包络到达时间；透射零点附近不保证简单脉冲解释。'},
      {title:'比较罩面不同位置',equations:['Δτ_g(r)=τ_g(r)−〈τ_g〉_A','Δφ(r,ω)≈Δφ(r,ω₀)−(ω−ω₀)Δτ_g(r)'],note:'不同罩面位置的延迟差可使宽带波束随频率变形。'}]},
    'quantum-backaction':{assumptions:'连续线性位置测量的基线；噪声为双边谱且规范化一致，量子极限指理想效率。',chain:[
      {title:'把读数写成信号与测量误差',equations:['y(ω)=x(ω)+x_imp(ω)','S_yy=S_xx,signal+S_xx,imp+其它项'],note:'探测器本身的 imprecision 必须折算到被测量的单位。'},
      {title:'把测量扰动传到被测系统',equations:['F_BA(ω) 作用于对象','x_BA(ω)=χ(ω)F_BA(ω)','S_xx,add=S_xx,imp+|χ|²S_FF,BA（无相关项时）'],note:'χ 是位置对力的线性响应；有相关噪声还需交叉谱项。'},
      {title:'应用不确定度并最小化',equations:['S_xx,imp S_FF,BA≥ℏ²/4（理想无交叉相关约定）','a+b≥2√(ab) ⇒ S_xx,add≥ℏ|χ|'],note:'因单/双边谱约定差一个 2，比较文献前必须核对谱定义。'},
      {title:'指出实际测量边界',equations:['η<1 ⇒ 输入等效误差增大；损耗和暗噪声再叠加','相关噪声：S_xx,add=S_imp+|χ|²S_FF+2Re(χ* S_xF)'],note:'这个基线不是所有原子量子探测器的通用极限式；具体跃迁和读出需单独建模。'}]},
    'nonlinear-array-global':{assumptions:'具体状态方程 ẋ=F(x,p) 已知；固定参数 p；下式只对认证集合内成立。',chain:[
      {title:'把周期解写成随时间变化的参考轨道',equations:['x*(t+T)=x*(t)','e(t)=x(t)−x*(t)','ė=F(e+x*(t),p)−F(x*(t),p)'],note:'只看线性化的 Floquet 乘子，仅能判定轨道附近扰动。'},
      {title:'构造周期 Lyapunov 候选',equations:['V(e,t+T)=V(e,t)，V(0,t)=0','α₁(|e|)≤V(e,t)≤α₂(|e|)'],note:'必须让 V 在实际饱和、热反馈和负载模型中仍有界。'},
      {title:'沿非线性轨道求全导数',equations:['dV/dt=∂_tV+∇_eV·[F(e+x*,p)−F(x*,p)]','dV/dt≤−α₃(|e|) 在 Ω_c={V≤c} 中对所有 t 成立'],note:'若只用有限采样点检验，尚不能保证连续时间与整个状态域。'},
      {title:'由边界向内性得到结论',equations:['x(0)−x*(0)∈Ω_c ⇒ e(t)∈Ω_c','若适用 LaSalle/比较原理条件成立，则 e(t)→0'],note:'Ω_c 是经证明的吸引域下界；要声称全局还必须覆盖全部物理可达状态。'}]},
    'localization-transfer':{assumptions:'一维随机分层、固定横向波数与极化；先求无损线性样本。',chain:[
      {title:'把每一层变成传输矩阵',equations:['[E_t,H_t]_left=M_i[E_t,H_t]_right','M_i=[cosδ_i,jZ_i sinδ_i;j sinδ_i/Z_i,cosδ_i]'],note:'TE/TM 的 Z_i 不同；相量约定与前面多层专题一致。'},
      {title:'按真实顺序复合 N 层',equations:['M_N=M_1M_2⋯M_N=[A_N,B_N;C_N,D_N]','t_N=2/(A_N+B_N/Z₀+C_NZ₀+D_N)'],note:'矩阵不可交换；数值很长时采用散射矩阵或稳定的正交化。'},
      {title:'多随机实现求 Lyapunov 指数',equations:['γ_L=−〈ln T_N〉/(2L)，T_N=|t_N|²','ξ≈1/γ_L（采用强度指数衰减 T∼e^{−2L/ξ} 的约定）'],note:'先声明 ξ 定义；一些文献用 T∼e^{−L/ξ}，相差系数 2。'},
      {title:'用功率账本区分材料吸收',equations:['无损且仅两端口：R+T=1','有损时 A=1−R−T；单靠 −〈lnT〉 不足以识别局域化'],note:'一维基线不能直接证明三维开放系统的局域化相变。'}]},
    'thermo-parameter-metrology':{assumptions:'一维稳态导热试样，横截面积 A、厚度 d；热流均匀，界面热阻 R_K 单位 m²K/W。',chain:[
      {title:'由傅里叶定律求层内温差',equations:['q″=−k dT/dz','层内稳态且 k 为常数：ΔT_bulk=q″d/k'],note:'梯度取向须与热流正向一致。'},
      {title:'串联界面温降',equations:['ΔT_interface=q″R_K','ΔT_total=q″(d/k+R_K,1+R_K,2)'],note:'仅凭一个厚度的总温差不能区分 k 和 R_K。'},
      {title:'多厚度线性拟合识别参数',equations:['R_area=ΔT_total/q″=d/k+R_K,sum','斜率 ∂R_area/∂d=1/k，截距=R_K,sum'],note:'改变厚度时材料状态和接触方式也应保持可比。'},
      {title:'扩展到频率与方向',equations:['瞬态热扩散率 a=k/(ρc_p)','复介电参数 ε*(f,T) 需在频率与温度网格实测','各向异性材料分别拟合 k_∥、k_⊥ 与 α_∥、α_⊥'],note:'最终成品罩体仍需要独立的热、力和罩后电磁验证。'}]},
    'adjoint-gradient':{assumptions:'线性离散正问题 A(p)u=b(p)，目标 J(u,p) 为实标量；复数形式需使用一致的实变量或共轭约定。',chain:[
      {title:'先对正问题微分',equations:['A(p)u(p)=b(p)','A δu+(δA)u=δb','δu=A⁻¹[δb−(δA)u]'],note:'逐设计变量解一次 δu 成本很高。'},
      {title:'对目标做链式法则',equations:['δJ=J_u δu+J_p δp','δJ=J_u A⁻¹[δb−(δA)u]+J_p δp'],note:'J_u 是对离散状态的导数，行向量写法。'},
      {title:'定义一次伴随方程',equations:['Aᵀλ=J_uᵀ（实变量版本）','J_u A⁻¹=λᵀ'],note:'复频域问题常用 Hermitian 伴随及 Wirtinger/实虚拆分，不能机械套转置。'},
      {title:'逐参数积累梯度',equations:['δJ=λᵀ[δb−(δA)u]+J_p δp','dJ/dp_i=λᵀ(∂b/∂p_i−(∂A/∂p_i)u)+∂J/∂p_i'],note:'一次正向和一次伴随之后，可对许多像素或水平集参数求梯度。'}]},
    'sheet-parameter-retrieval':{assumptions:'两侧相同实 Z₀、零厚度纯电片、单开放模；S 已校准并去嵌到片面。',chain:[
      {title:'写片边界与散射',equations:['E_t=E_i+E_r ⇒ t=1+r','r=−Z₀Y_s/(2+Z₀Y_s)','t=2/(2+Z₀Y_s)'],note:'电片无磁面流给出 t=1+r，可作为模型残差检验。'},
      {title:'仅用复透射反求片导纳',equations:['1/t=1+Z₀Y_s/2','Y_s=(2/Z₀)(1/t−1)'],note:'必须使用复数相位；只知道 |t| 不能唯一反演复 Y_s。'},
      {title:'用反射做独立核查',equations:['Y_s=−2r/[Z₀(1+r)]','残差 ε_bc=t−(1+r)'],note:'两个反演不一致提示基板、磁响应、参考面或高阶模遗漏。'},
      {title:'检查被动性和数值条件',equations:['被动电片：ReY_s≥0','t→0 时 |dY_s/dt|=2/(Z₀|t|²) 很大'],note:'透射深零点附近反演病态，宜联合多角度/多频点拟合与误差条。'}]},
    gstc:{assumptions:'零厚度电磁表面，法向 n 指向介质 2；先取均匀表面和无面内法向极化梯度的简化式。',chain:[
      {title:'从电磁场跳变定义平均场',equations:['ΔH=H₂−H₁，ΔE=E₂−E₁','E_av=(E₁+E₂)/2，H_av=(H₁+H₂)/2'],note:'跳变和平均都在同一几何面评估。'},
      {title:'以极化表面流表示跳变',equations:['K_e=jωP_t，K_m=jωμ₀M_t','n×ΔH=K_e，ΔE×n=K_m'],note:'磁流为等效源，符号依照本页法向/叉积定义；有法向极化时须补面梯度项。'},
      {title:'代入面响应得到可综合的关系',equations:['P_t=ε₀χ_ee E_av+√(ε₀μ₀)χ_em H_av','M_t=√(ε₀/μ₀)χ_me E_av+χ_mm H_av'],note:'这里 χ 的单位定义需与所选 GSTC 文献一致；磁电张量不能当标量。'},
      {title:'限定局部综合的适用域',equations:['给定入射/反射/透射场 ⇒ 算 ΔH、ΔE、E_av、H_av','再解 χ；多入射条件下检查同一 χ 是否同时满足方程'],note:'非局域结构、高阶衍射或强互耦需扩展为 k_t 相关的空间色散模型。'}]},
    'angular-spectrum':{assumptions:'均匀半空间、标量单频场；选 e^{+jωt} 和 e^{−jk·r} 的向 +z 展开。',chain:[
      {title:'把平面 z=0 的场作 Fourier 分解',equations:['E(x,y,0)=∬ A(k_x,k_y)e^{−j(k_xx+k_yy)}dk_xdk_y','A=(2π)⁻² ∬E(x,y,0)e^{+j(k_xx+k_yy)}dxdy'],note:'每一谱点都是一个给定切向波数的平面波。'},
      {title:'由 Helmholtz 色散给纵向波数',equations:['k_z²=k²−k_x²−k_y²','k_z=+√(k²−k_t²) 对向 +z 传播的模'],note:'超过光锥的分支取 Im k_z≤0，令 e^{−jk_zz} 随 z 衰减。'},
      {title:'将各谱分量推进到 z',equations:['A(k_x,k_y;z)=A(k_x,k_y;0)e^{−jk_zz}','E(x,y,z)=∬A(k_x,k_y;0)e^{−j(k_xx+k_yy+k_zz)}dk_xdk_y'],note:'高空间频率在近场重要，远场中倏逝分量衰减。'},
      {title:'连接局部斜入射角',equations:['k_t=k sinθ，k_z=k cosθ','给每个谱点计算 t(k_t,pol)，再逆变换求罩后场'],note:'曲面罩体有偏振转换时应改用矢量角谱和 Jones 矩阵。'}]},
    'passive-absorption-bound':{assumptions:'被动、线性、时不变结构；有限厚度和目标频带的约束只作建模起点，具体积分界需要所选材料与背板模型。',chain:[
      {title:'先写每个频率的功率闭合',equations:['A(ω)=1−R_all(ω)−T_all(ω)','有金属背板且无侧漏：T_all≈0 ⇒ A≈1−R'],note:'频带平均吸收和单频峰值是不同指标。'},
      {title:'将目标区间明确定义',equations:['〈A〉_B=(1/|B|)∫_B A(f)df','若透射窗 W⊂B：∫_B A df=∫_(B\\W)A df+∫_W A df'],note:'用户的 2–40 GHz 平均口径含透射窗，不能把透射窗从分母中删掉。'},
      {title:'由被动片阻看阻抗匹配范围',equations:['r=(Y₀−Y_in)/(Y₀+Y_in)','A≈1−|r|²（无透射背板）','宽频高 A 要求 Y_in(ω) 在频带内接近 Y₀'],note:'单层四分之一波长的精确匹配通常只在邻近中心频率成立。'},
      {title:'建立厚度可行性核查',equations:['给定 d、ε(ω)、μ(ω) 与背板，计算因果被动的 r(ω)','将候选设计的 ∫_B ln[1/|r(ω)|]dω 与相应厚度/静态响应界比较'],note:'不同 Rozanov 型界的积分变量和前提不同；不能凭一个无来源常数断言某结构违反极限。'}]}
  });
})();
