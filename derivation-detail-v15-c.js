(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'rough-scattering':{assumptions:'统计平稳、均方根高度 σ_h 的高斯粗糙表面；单次散射与局部相位屏近似。',chain:[
      {title:'由高度扰动计算镜面相位',equations:['反射路径变化 Δℓ≈2h cosθ','Δφ≈2kh cosθ'],note:'斜入射、曲面及多次散射可能改变此简单几何路径。'},
      {title:'对高斯高度作相干平均',equations:['〈e^{jΔφ}〉=exp[−Var(Δφ)/2]','Var(Δφ)=4k²σ_h²cos²θ'],note:'平均的是复场，不能先平均功率再套同一指数。'},
      {title:'求镜面相干功率损失',equations:['|〈E_spec〉|²/|E_spec,flat|²≈exp[−4k²σ_h²cos²θ]','P_diffuse=P_inc−P_spec−P_abs−P_other'],note:'镜面降低包含扩散散射，绝不全部等于真实吸收。'},
      {title:'用相关长度判断角向散射',equations:['C_h(ρ)=〈h(r)h(r+ρ)〉','PSD_h(q)=∫C_h(ρ)e^{−jq·ρ}d²ρ'],note:'角分布受 PSD 控制；只报 RMS 高度不足以预测接收角窗内的功率。'}]},
    'radiative-transfer':{assumptions:'稀疏随机散射体、相位相干项可忽略、强度输运近似；不适用于强局域化。',chain:[
      {title:'定义吸收和散射的平均自由程',equations:['μ_t=μ_a+μ_s','ℓ_s=1/μ_s，ℓ_a=1/μ_a'],note:'μ_s 是离开原方向的散射率，不是材料热耗散率。'},
      {title:'写方向强度的平衡方程',equations:['ŝ·∇I(r,ŝ)=−μ_t I(r,ŝ)+μ_s∫p(ŝ′→ŝ)I(r,ŝ′)dΩ′+Q','∫p(ŝ′→ŝ)dΩ=1'],note:'相函数的归一化使散射项只在方向间重新分配能量。'},
      {title:'在无源均匀层求弹道项',equations:['dI_ball/dz=−μ_t I_ball','I_ball(L)=I₀e^{−μ_t L}'],note:'相干或弹道透射下降并不能单独证明吸收增加。'},
      {title:'积分求真正吸收',equations:['P_abs=∫_V μ_a∫_(4π)I(r,ŝ)dΩ dV','P_in=P_out,all+P_abs（稳态、含所有边界）'],note:'多次散射会拉长光程并间接增强吸收，但需分开记录逃逸通道。'}]},
    'curved-physical-optics':{assumptions:'高频局部平滑曲面、曲率半径远大于波长；PEC 的物理光学近似先作基线。',chain:[
      {title:'用局部反射估计照明区电流',equations:['J_PO(r)=2n(r)×H_inc(r)（PEC 照明区）','阴影区第一近似 J_PO≈0'],note:'边缘绕射、阴影边界和爬行波未由此式描述。'},
      {title:'把电流积分到远区',equations:['F_J(r̂)=∫_S J_PO(r′)e^{+jk r̂·r′}dS′','E_s(r)∝e^{−jkr}/r ·[r̂×(r̂×F_J)]'],note:'实际幅度常数取决于电流与 Green 函数归一化，不能忽略观测极化投影。'},
      {title:'对透波罩改用局部双侧场',equations:['J_eq=n×H_t，M_eq=−n×E_t','E_t(r)=T_local(r,ω,k_t)E_inc,t(r)'],note:'仅用 PEC 的 2n×H 式不适用于透波 FSS 罩体。'},
      {title:'通过尺寸与模型差检查误差',equations:['ε_curv=λ/R_c，ε_cell=p/R_c','ΔF=F_fullwave−F_PO'],note:'小 ε_curv 仍不保证边缘和强表面波效应小，应与有限罩体仿真或测量对照。'}]},
    'random-coherent':{assumptions:'稀疏、弱散射、统计均匀随机介质；平均相干场可用有效消光系数描述。',chain:[
      {title:'区分复场平均与强度平均',equations:['E_coh=〈E〉','I_total∝〈|E|²〉=|〈E〉|²+〈|E−〈E〉|²〉'],note:'第二项是非相干涨落，不能在镜面接收口径的 S₂₁ 中自动计入。'},
      {title:'由散射和吸收得到相干衰减',equations:['μ_t=μ_s+μ_a','E_coh(z)≈E₀e^{−μ_t z/2}e^{−jk_eff z}','I_coh(z)≈I₀e^{−μ_t z}'],note:'这是一阶输运基线，强相关、多重相干散射时不成立。'},
      {title:'对所有出口做能量收支',equations:['P_in=P_spec+P_diffuse+P_abs','A=P_abs/P_in，T_spec=P_spec/P_in'],note:'1−T_spec 通常同时包含反射、漫散射与吸收。'},
      {title:'通过角分辨实测排查误判',equations:['T_all=∫_(透射半空间) I_out(ŝ)dΩ/P_in','A=1−T_all−R_all'],note:'天线有限接收角只能测部分通道；需积分、球面测量或模型外推。'}]},
    'correlated-disorder':{assumptions:'平移统计均匀、同类弱散射体；单次散射近似，体密度 ρ。',chain:[
      {title:'将多体远场相位相加',equations:['F(q)=f(q)Σ_(n=1)^N e^{j q·r_n}','q=k_s−k_i'],note:'单体散射振幅 f 与位置结构需要分别定义。'},
      {title:'对强度求系综平均',equations:['〈|F(q)|²〉=|f(q)|²〈Σ_(n,m)e^{j q·(r_n−r_m)}〉','定义 S(q)=N⁻¹〈|Σ_n e^{j q·r_n}|²〉'],note:'q≈0 的相干前向峰要和漫散射背景分开。'},
      {title:'用对分布函数表示结构因子',equations:['S(q)=1+ρ∫[g(r)−1]e^{j q·r}d³r（非前向连续部分）','dσ/dΩ∝N|f(q)|²S(q)'],note:'相关性会把散射功率重分布到不同角度，不等于直接改变材料内耗。'},
      {title:'将设计目标与能量闭合分开',equations:['目标角域：∫_Ωtarget |f(q)|²S(q)dΩ','A=1−R_all−T_all'],note:'抑制某角的散射还须检查其它角域、极化及真正吸收。'}]},
    'active-stability':{assumptions:'有源片与偏置网络在固定工作点小信号线性化；大信号另需非线性模型。',chain:[
      {title:'建立闭环小信号关系',equations:['δy=P(s)δu，δu=δu_ext−K(s)δy','[I+P(s)K(s)]δy=P(s)δu_ext'],note:'P、K 的端口方向、直流偏置和 RF 参考面必须明确。'},
      {title:'从特征方程定位极点',equations:['D(s)=det[I+P(s)K(s)]','闭环稳定要求全部 D(s)=0 的可控可观测极点满足 Re(s)<0'],note:'注意可能的极零抵消；单一 S 参数幅值小不等于稳定。'},
      {title:'用 Nyquist 和参数域检查',equations:['标量 L(s)=P(s)K(s)：围绕 −1 的环绕数与开环右半平面极点数配对','∀ξ∈U：max Re λ(A_cl(ξ))<0（状态空间基线）'],note:'相位裕度仅适合相应单环路交越假设，不能代替 MIMO 全域证明。'},
      {title:'标出小信号证书边界',equations:['δẋ=A_cl δx+O(|δx|²)','若要全局稳定还需 V(x)>0、V̇(x)<0 覆盖指定状态域'],note:'器件饱和、热反馈、偏置切换和高阶 Floquet 模需要补入实际器件模型。'}]},
    'inverse-design':{assumptions:'设计变量 x 表示几何和材料，目标包含频率、角度、极化与制造扰动；全波求解器为高保真标签。',chain:[
      {title:'将物理指标写成目标和约束',equations:['min_x J(x)=Σ_i w_i max(0,g_i(x))²','g_pass=T_min−T(x,f,θ,pol)，g_stop=T(x,f,θ,pol)−T_max'],note:'透波窗与吸收带的统计频段和权重应预先固定。'},
      {title:'建立代理预测和不确定度',equations:['ŝ(x)≈S_fullwave(x)，u(x) 为预测不确定度','J_sur(x)=J(ŝ(x))+λu(x)（保守利用示例）'],note:'代理误差需在独立样本上检验；复 S 的幅相和功率约束不能仅拟合幅值。'},
      {title:'选取主动学习的新仿真点',equations:['x_next=argmax_(x∈X) Acquisition(ŝ(x),u(x))','D_(n+1)=D_n∪{x_next,S_fullwave(x_next)}'],note:'采样既要覆盖性能候选，也要覆盖不确定区域与制造公差边界。'},
      {title:'用全波和实测完成闭环',equations:['x* 在全波网格/频点上重新计算 max_i g_i(x*)','制造扰动 ξ：max_(ξ∈U)g_i(x*,ξ)≤0'],note:'代理给出的最优值不是器件实测结论；材料批次、曲率与有限阵列还需验证。'}]},
    'born-inversion':{assumptions:'非磁性弱散射 χ(r)=ε_r(r)−1，均匀背景 k₀；标量单次散射近似。',chain:[
      {title:'从非均匀 Helmholtz 方程分离散射场',equations:['(∇²+k₀²[1+χ(r)])E(r)=0','E=E_i+E_s，(∇²+k₀²)E_s=−k₀²χE'],note:'矢量问题还涉及纵向场与边界条件，标量模型适用范围有限。'},
      {title:'用外向 Green 函数形成积分方程',equations:['(∇²+k₀²)G(r,r′)=−δ(r−r′)','E_s(r)=k₀²∫G(r,r′)χ(r′)E(r′)dV′'],note:'方程的核与源项负号相互配套。'},
      {title:'作 Born 近似并得到傅里叶采样',equations:['|E_s|≪|E_i| ⇒ E(r′)≈E_i(r′)','E_i=e^{−jk_i·r′}，远场 F_s(k_s)∝∫χ(r′)e^{j(k_s−k_i)·r′}dV′'],note:'多视角与多频率覆盖的 q=k_s−k_i 区域决定可辨识空间频率。'},
      {title:'以残差和正则化作反演',equations:['χ̂=argmin_χ ||Aχ−d||_W²+λR(χ)','检查 ||Aχ̂−d||、分辨率及噪声传播'],note:'强散射、多次反射和相位缺失时 Born 线性反演会偏差，需要非线性全波迭代。'}]}
  });
})();
