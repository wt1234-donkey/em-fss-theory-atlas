(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'pet-slab-transfer':{assumptions:'空气 / 零厚电片 / PET 层 / 空气；单模、线性层，均采用 e^{+jωt} 和相同的 ABCD 电流方向。',chain:[
      {title:'为每一极化确定纵向波数',equations:['k_t=k₀sinθ₀，k_zd=√(k_d²−k_t²)','Z_d,TE=ωμ_d/k_zd，Z_d,TM=k_zd/(ωε_d)'],note:'斜入射时不能只使用正入射的 η_d；复介电参数的根取被动传播分支。'},
      {title:'写片层及 PET 的链矩阵',equations:['M_s=[1,0;Y_s,1]','δ_d=k_zd d，M_d=[cosδ_d,jZ_d sinδ_d;j sinδ_d/Z_d,cosδ_d]'],note:'片在 PET 入射面时 M_total=M_s M_d；放在另一侧顺序反过来。'},
      {title:'逐项相乘得到 ABCD',equations:['A=cosδ_d，B=jZ_d sinδ_d','C=Y_s cosδ_d+j sinδ_d/Z_d','D=cosδ_d+jY_sZ_d sinδ_d'],note:'D 中的混合项反映片电流与介质层相位的共同作用。'},
      {title:'换算 S 并设计去嵌检验',equations:['S₂₁=2/(A+B/Z₀+C Z₀+D)（两侧同一 Z₀）','若完整复链矩阵已由多标准校准确定，M_s=M_total M_d⁻¹'],note:'单独一个复 S₂₁ 不能普遍唯一确定任意片层与基板的全部未知参数；先测裸 PET 基线。'}]},
    'ito-pattern-resonance':{assumptions:'单一主导电流模式、亚波长且局部线性；将 ITO 图案映射为等效并联在外部传输线上的串联 RLC 支路。',chain:[
      {title:'从导体路径和缝隙定义储能',equations:['W_m=½L_eff I²，W_e=½C_eff V²','图案的有限片阻产生 R_eff>0'],note:'L、C、R 必须由场分布或匹配频段的拟合提取，不能仅凭直流片阻确定。'},
      {title:'形成支路阻抗与片导纳',equations:['Z_b=R_eff+jωL_eff+1/(jωC_eff)','Y_b=1/Z_b'],note:'本例的串联 RLC 支路并接在线路上；若换电路拓扑，透反射结论会变。'},
      {title:'在谐振附近代入薄片散射式',equations:['ω₀≈1/√(L_eff C_eff)，Z_b(ω₀)≈R_eff','t=2/(2+Z_polY_b)，r=−Z_polY_b/(2+Z_polY_b)'],note:'在本拓扑中低 R_eff 使 Y_b 较大，谐振点倾向阻带；透射峰可由不同支路或层间干涉产生。'},
      {title:'以全波图验证电路映射',equations:['由 E_t(r)、J_s(r) 求 P_loss=½∫_S Re(Y_s)|E_t|²dS','同时比较 |S₁₁|、|S₂₁|、arg S₂₁ 和表面电流模态'],note:'高频带外模、非局域耦合和 PET 多次反射时单支路不能代表完整图案。'}]},
    'ito-loss-balance':{assumptions:'固定入射端口 q，所有开放衍射与极化端口采用功率归一化；ITO 片响应被动。',chain:[
      {title:'由边界 Poynting 功率定义总通道',equations:['R_all=Σ_反射开放 p|S_pq|²，T_all=Σ_透射开放 p|S_pq|²','P_in=P_R+P_T+Σ_iP_abs,i'],note:'PML 对离开域的功率不能算作材料吸收。'},
      {title:'由能量守恒求吸收',equations:['A=1−R_all−T_all','仅零阶双端口开放时 A=1−|S₁₁|²−|S₂₁|²'],note:'斜入射、高频或大周期时检查高阶 Floquet 模。'},
      {title:'单独提取 ITO 片耗散',equations:['J_s=Y_s E_t','P_ITO=½∫_ITO Re(J_s·E_t*)dS=½∫_ITO Re(Y_s)|E_t|²dS'],note:'峰值相量对应前面的 1/2；PET 与胶层的体损耗要另行积分。'},
      {title:'用分区热账本作交叉检验',equations:['A_i=P_abs,i/P_in','Σ_i A_i≈1−R_all−T_all'],note:'误差超出数值容差时优先排查端口遗漏、材料重叠、网格与参考面。'}]},
    'ito-fsr-decouple':{assumptions:'损耗层 ITO 与无源带通层的单模近似；具体形状必须通过局域场和全端口功率核对。',chain:[
      {title:'把通带电阻损失写成场重叠',equations:['P_ITO(f)=½∫_S Re(Y_ITO(f))|E_t(f,r)|²dS','a_ITO(f)=P_ITO(f)/P_in'],note:'即使材料低片阻，若通带的局部 E_t 被抑制，损耗仍可较小。'},
      {title:'在窗口内同时控制两类损失',equations:['T_pass=1−R_all−A_total（无侧向遗漏）','目标 T_pass≥T_min ⇒ R_all+A_total≤1−T_min'],note:'只优化 ITO 电阻损失而不控制反射，不保证通带低插损。'},
      {title:'在吸收带区分两个工作机制',equations:['A_stop=1−R_all−T_all','要 A_stop≥A_min ⇒ R_all+T_all≤1−A_min'],note:'带通层须让能量在吸收带耦合到损耗层，同时抑制反射和漏透。'},
      {title:'把两个目标写进联合优化',equations:['min_x [Σ_(f∈P) w_p(1−T)+Σ_(f∈B) w_b(1−A)]','对每个 f、θ、pol 计算 J_s(r)、P_ITO、R_all、T_all'],note:'若平均带 B 含透射窗口 P，平均吸收积分仍须包含窗口。'}]},
    'high-order':{assumptions:'线性被动周期单元；路径长度模型仅为排查候选，最终以全波模态、散射端口核对。',chain:[
      {title:'先用一维电流路径估谐振',equations:['假设沿长度 ℓ_eff 的电流近似驻波','β_eff ℓ_eff≈mπ，m=1,2,…'],note:'边界开短和端部电容会移动相位条件，因此这个整数式不是严格本征方程。'},
      {title:'由场能表述真实模态',equations:['W_e=¼∫Re(E·D*)dV，W_m=¼∫Re(H·B*)dV（无强色散基线）','孤立低损谐振附近 W_e≈W_m'],note:'强色散或有损介质需要频散储能定义；只看电流热点不够。'},
      {title:'检查周期衍射开启',equations:['k_t,mn=k_t,0+G_mn','k_z,mn²=k²−|k_t,mn|²','k_z,mn²=0 为级次开启的边界'],note:'新的透射峰也可能是 Floquet 或导模耦合，而非更高的集总 LC 支路。'},
      {title:'按机制验证带外峰',equations:['比较表面电流节点数、各层储能与模态场分布','T_all=Σ_透射开放模|S_pq|²；R_all=Σ_反射开放模|S_pq|²'],note:'端口总功率和单个 S₂₁ 不一致时，先确认是否打开高阶模。'}]},
    '3d-fss':{assumptions:'三维金属或介质单元周期排列，e^{+jωt}；单元内部允许显著的纵向电流。',chain:[
      {title:'把电流分解到切向与纵向',equations:['J(r)=J_t(r)+J_z(r)ẑ','连续式 jωρ+∇_t·J_t+∂_zJ_z=0'],note:'立体路径改变电荷分布、回流长度与跨层电容。'},
      {title:'用周期性固定外部模式',equations:['k_t,mn=k_t,0+G_mn','k_z,mn²=k²−|k_t,mn|²'],note:'外部开放通道仍受周期和入射角控制，立体几何不免除衍射检查。'},
      {title:'通过体能量提取耦合参数',equations:['W_m=¼∫Re(B·H*)dV，W_e=¼∫Re(E·D*)dV','耦合多回路：Ψ_i=Σ_jL_ij I_j'],note:'层间耦合可能让拟合出的单个 L_i 随激励和模式变化。'},
      {title:'检查宽角双极化性能',equations:['Z_TE=η/cosθ，Z_TM=ηcosθ','逐 θ、pol 比较 T_all、通带相位与交叉极化'],note:'纵向电流提供调谐自由度，也可能引入带外寄生和偏振敏感性。'}]},
    'fsr-resistor':{assumptions:'局部线性电阻片 R_s 实数且使用峰值表面电流；其余介质耗散单独统计。',chain:[
      {title:'由欧姆定律求局部电阻热',equations:['E_t=R_s J_s','p_s″=½Re(E_t·J_s*)=½R_s|J_s|²'],note:'面功率密度单位 W/m²。'},
      {title:'积分并核对端口收支',equations:['P_R=½∫_S R_s|J_s|²dS','A_R=P_R/P_in≤A_total=1−R_all−T_all'],note:'若 A_R 超过总吸收，检查端口归一化、片阻单位及材料重叠。'},
      {title:'通带使电流避开电阻',equations:['通带损失近似 A_R,pass∝∫_S R_s|J_s,pass|²dS','|J_s,pass| 降低时 A_R,pass 降低，但 R_all 仍须独立检查'],note:'可由局域场零点、支路隔离或层间谐振实现，不能只令 R_s 很大。'},
      {title:'吸收带布置多谐振电流峰',equations:['A(f)=1−R_all(f)−T_all(f)','〈A〉_B=|B|⁻¹∫_B A(f)df'],note:'峰值展宽和平均带内覆盖同时评价；包含通带的 B 不可删掉透射窗。'}]},
    'conformal-fss':{assumptions:'光滑参数曲面 r(u,v)，局部单元尺寸 p 远小于曲率半径 R_c；入射波矢为 k。',chain:[
      {title:'由参数曲面建立切向基和法向',equations:['r_u=∂r/∂u，r_v=∂r/∂v','n=(r_u×r_v)/|r_u×r_v|'],note:'参数坐标不一定正交或等距，不能把平面周期直接当物理周期。'},
      {title:'由度量求物理长度',equations:['g_ij=∂_i r·∂_j r','ds²=g_uu du²+2g_uv du dv+g_vv dv²'],note:'制图与加工应使用物理长度和实际缝宽。'},
      {title:'将全局波矢投影到局部单元',equations:['cosθ_local=|k̂·n|','k_t,local=k−(k·n)n'],note:'每个单元的 TE/TM 基底随法线旋转；还应检查交叉极化。'},
      {title:'标出局部周期近似的误差尺度',equations:['κp≈p/R_c','p/R_c≪1 时可先用局部平面 FSS 散射 S(ω,k_t,local)','再用有限曲面仿真/测量检验边缘和邻元失配'],note:'曲率诱导间距变化和有限阵列边缘可使局部近似失效。'}]}
  });
})();
