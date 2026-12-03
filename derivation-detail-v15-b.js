(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'causal-dispersion':{assumptions:'线性、时不变、因果、局域介质；采用 e^{+jωt}，定义 χ=χ′−jχ″，被动 χ″≥0。',chain:[
      {title:'由时域因果核得到频域响应',equations:['P(t)=ε₀∫₀^∞ χ(τ)E(t−τ)dτ','χ(ω)=∫₀^∞χ(τ)e^{−jωτ}dτ'],note:'响应核在 τ<0 为零，频域实部与虚部不能独立指定。'},
      {title:'写正频率 Kramers–Kronig 关系',equations:['χ′(ω)−χ_∞=(2/π)P∫₀^∞ Ωχ″(Ω)/(Ω²−ω²)dΩ','χ″(ω)=−Imχ(ω)（本相量约定）'],note:'χ_∞、直流导电项和外带积分都必须与材料模型一致。'},
      {title:'以单极 Debye 模型检验符号',equations:['χ(ω)=Δχ/(1+jωτ)','χ′=Δχ/(1+ω²τ²)，χ″=Δχ ωτ/(1+ω²τ²)≥0'],note:'把 Debye 形式代回因果关系，可检查导入材料数据时虚部是否反号。'},
      {title:'连接传播常数与损耗',equations:['k(ω)=ω√[μ ε₀(1+χ(ω))]=β−jα','E(z)∝e^{−jβz−αz}'],note:'仅凭有限频段的 ε′ 曲线无法唯一恢复全频段损耗，需标明外推条件。'}]},
    'antenna-receive':{assumptions:'远区自由空间、匹配极化和匹配端口，单频窄带；发射与接收天线线性互易。',chain:[
      {title:'由辐射强度定义增益',equations:['U(θ,φ)=r²〈S_r〉','G(θ,φ)=4πU(θ,φ)/P_accepted'],note:'若以辐射功率而非接受功率归一化，得到指向性 D。'},
      {title:'用互易关系取得有效孔径',equations:['A_e,max=λ²G_r/(4π)','P_av,rx=S_inc A_e,max'],note:'有效孔径是匹配接收的可用功率面积，不等于物理开口面积。'},
      {title:'代入发射场得到 Friis 公式',equations:['S_inc=P_t G_t/(4πR²)','P_r=P_t G_tG_r(λ/(4πR))²'],note:'R 需在双方远区；线缆损耗、极化失配与罩体损耗另乘相应系数。'},
      {title:'把雷达罩复透射接入链路',equations:['P_r,radome≈T_forward P_r,bare（单程且目标通道）','双程回波的场幅度含 t_out t_in'],note:'罩体相位畸变、方向图变化和多径不能只用一个通带功率因子概括。'}]},
    'resonator-perturb':{assumptions:'封闭无损腔、小幅材料扰动，场型近似不变；频率远离模态简并。',chain:[
      {title:'写未扰动 Maxwell 本征方程',equations:['∇×μ⁻¹∇×E₀=ω₀²εE₀','W_e=¼∫ε|E₀|²dV，W_m=¼∫μ|H₀|²dV'],note:'PEC 边界和模式归一化保持不变。'},
      {title:'对材料参数作一阶变分',equations:['ε→ε+δε，μ→μ+δμ，ω→ω₀+δω','δω/ω₀≈−[∫δε|E₀|²dV+∫δμ|H₀|²dV]/[∫ε|E₀|²dV+∫μ|H₀|²dV]'],note:'均匀 δε 时得到 δω/ω₀≈−δε/(2ε)，作为量纲与系数检查。'},
      {title:'局部扰动给出空间灵敏度',equations:['δε(r)=Δε·1_Ω(r)','∂ω/∂ε_Ω∝−∫_Ω|E₀|²dV'],note:'电场热点对介电扰动敏感；磁场热点对磁扰动敏感。'},
      {title:'标记开系统与有损系统边界',equations:['ω̃=ω_r+jγ（e^{+jωt} 的衰减极点约定）','有损、开放系统需用复本征模和适当伴随归一化'],note:'一阶封闭腔公式不能直接替代多层 FSS 的复极点和 Q 计算。'}]},
    'array-factor-squint':{assumptions:'等间距一维阵列 p，单频相干激励、各单元模式相同；阵列沿 x。',chain:[
      {title:'写每个单元的远场相位',equations:['AF(θ,f)=Σ_(n=0)^(N−1) a_n e^{+j k(f)np sinθ}','a_n=e^{−jnψ} ⇒ AF=Σ e^{jn[kp sinθ−ψ]}'],note:'单元方向图还应与 AF 相乘。'},
      {title:'令相邻单元同相求主瓣',equations:['kp sinθ−ψ=2πm','m=0 主瓣：sinθ=ψ/(kp)'],note:'|sinθ|≤1 是传播方向条件，其它整数 m 可形成栅瓣。'},
      {title:'固定相移时推导波束偏斜',equations:['ψ=k(f₀)p sinθ₀','sinθ(f)=(f₀/f)sinθ₀'],note:'宽带扫描常用真时延 τ，使 ψ(f)=2πfτ 来抑制此类偏斜。'},
      {title:'给出栅瓣的检查方程',equations:['sinθ_m=sinθ₀+mλ/p','对所有工作 f、扫描角和整数 m≠0 检查 |sinθ_m|>1'],note:'雷达罩 FSS 的周期衍射与天线栅瓣是不同结构的相似相位条件，不能混为一谈。'}]},
    'ito-ac-sheet':{assumptions:'均匀 ITO 膜厚 d≪电磁穿透尺度；Drude 单载流子近似及局部线性响应。',chain:[
      {title:'从载流子运动解复电导',equations:['m dv/dt+m v/τ=qE','ṽ=(qτ/m)Ẽ/(1+jωτ)','σ(ω)=σ_dc/(1+jωτ)'],note:'与 e^{+jωt} 一致；真实 ITO 可有晶界、频散与多通道输运。'},
      {title:'把体电导积分成片参数',equations:['Y_s(ω)≈σ(ω)d','R_s,dc=1/(σ_dc d)','Y_s(ω)≈R_s,dc⁻¹/(1+jωτ)'],note:'非均匀膜层要按厚度积分 σ(z,ω)，不能只取表面一点。'},
      {title:'代入零厚片的透反射基线',equations:['t=2/(2+Z Y_s)，r=−ZY_s/(2+ZY_s)','A=1−|r|²−|t|²'],note:'两侧相同介质正入射时成立；PET 基板须用传输矩阵处理。'},
      {title:'区分可见光透明与微波片阻',equations:['T_opt 由可见光复折射率、膜厚、界面和基板共同决定','R_s,dc 与 T_opt 需分别测量'],note:'透明导电膜的“透明”不意味着在 2–40 GHz 都高透射。'}]},
    'causal-material-response':{assumptions:'被动线性材料，测得复 ε_c(ω) 或片电导 Y_s(ω)；e^{+jωt}。',chain:[
      {title:'把耗散方向固定为正',equations:['ε_c=ε′−jε″，ε″≥0','P_abs=½ω∫ε″|E|²dV+½∫_S Re(Y_s)|E_t|²dS'],note:'体电导若已并入 ε″，不能再加一次 σ|E|²。'},
      {title:'由时间因果性约束频谱',equations:['P(t)=ε₀∫₀^∞χ(τ)E(t−τ)dτ','χ′−χ_∞=(2/π)P∫₀^∞Ωχ″(Ω)/(Ω²−ω²)dΩ'],note:'这里 χ″是正损耗量，即 −Imχ；完整积分依赖带外模型。'},
      {title:'检验被动片层的输入功率',equations:['Re(Y_s(ω))≥0（被动、适当端口参考）','A_calc=1−R_all−T_all≥−ε_num'],note:'若反演片参数出现非物理负耗散，先检查参考面、端口和噪声。'},
      {title:'拟合可用于时域的材料模型',equations:['ε_fit(ω)=ε_∞+Σ_l Δε_l/(1+jωτ_l)−jσ_dc/(ωε₀)','在验证频带内比较 Reε、−Imε、S₁₁、S₂₁'],note:'拟合误差小不自动保证全频段因果和被动；极点及残数需要约束。'}]},
    'time-floquet':{assumptions:'介质参数以 Ω 周期调制，线性时变但不含显式空间调制；小幅调制便于截断。',chain:[
      {title:'把材料与场展开为时间谐波',equations:['ε(t)=ε₀+δε cosΩt','E(t)=Σ_n E_n e^{j(ω+nΩ)t}'],note:'ω+nΩ 可为负频表示，需按实场共轭关系处理。'},
      {title:'求位移场频率卷积',equations:['D_n=ε₀E_n+(δε/2)(E_(n−1)+E_(n+1))','∇×H_n=j(ω+nΩ)D_n'],note:'一阶余弦调制只直接耦合相邻边带。'},
      {title:'截断边带并检查收敛',equations:['n∈[−N,N] 建立耦合线性系统','增大 N，直到目标 S_(m←n) 与端口总功率收敛'],note:'若空间也调制，还要包含动量偏移和衍射级次。'},
      {title:'写含泵浦的能量账本',equations:['P_out,all+P_diss=P_in+P_mod','对无损实数 ε(t)：P_mod=−½〈∫_V (∂_t ε)|E_real(t)|²dV〉'],note:'正 P_mod 表示调制泵浦向电磁场供能；时变系统不能直接强制所有边带的 R+T+A=1。'}]},
    'gstc-synthesis':{assumptions:'z=0 零厚极化片，局域线性、切向表面极化 P_t、M_t；忽略法向极化的切向梯度。',chain:[
      {title:'将体极化压缩为片源',equations:['P(r)=P_t(r_t)δ(z)，M(r)=M_t(r_t)δ(z)','J_s=jωP_t，K_m=jωμ₀M_t'],note:'磁表面流的定义不同教材可差一个 μ₀，必须和采用的 M 单位统一。'},
      {title:'对 Maxwell 旋度式跨片积分',equations:['n×(H₂−H₁)=J_s=jωP_t','n×(E₂−E₁)=−K_m=−jωμ₀M_t'],note:'n 从 1 指向 2；若有法向极化梯度，还要加相应梯度项。'},
      {title:'以平均场连接面极化',equations:['E_av=(E₁+E₂)/2，H_av=(H₁+H₂)/2','P_t=ε₀χ_ee E_av+χ_em H_av/c','M_t=χ_mm H_av+χ_me E_av/η₀'],note:'这里的 χ 写法是示意性张量参数化，交叉项的单位与具体定义需固定。'},
      {title:'由目标波求所需片响应',equations:['先由给定 E₁,H₁,E₂,H₂ 求 ΔH、ΔE','再由 GSTC 求 P_t、M_t 并拟合可制造 χ'],note:'还要检查互易、被动、空间色散及有限单元实现，不能仅凭局部 χ 达成无损任意波变换。'}]}
  });
})();
