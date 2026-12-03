(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    'fss-circuit':{assumptions:'峰值相量 e^{+jωt}；单一零厚片、两侧同一无损媒质，只有零级同极化传播。串联 RLC 是跨接传输线的片支路，并非插入传输线的串联阻抗。数值门槛仅用于自由空间正入射的设计初筛。',chain:[
      {title:'由切向场边界消去反射波',equations:['E_t=E_i+E_r，J_s=Y_s E_t','H_i−H_r−H_t=J_s，H_i=E_i/Z，H_r=E_r/Z，H_t=E_t/Z','(E_i−E_r−E_t)/Z=Y_s E_t','令 t=E_t/E_i，r=E_r/E_i ⇒ t=1+r，2(1−t)=ZY_s t'],note:'片两侧的波阻抗都为 Z。介质不同或高阶模开放时必须重写边界和功率归一化。'},
      {title:'求出复透射、反射和功率',equations:['t=2/(2+ZY_s)，r=−ZY_s/(2+ZY_s)','T=|t|²，R=|r|²，A=1−T−R','令 x=ZY_s，若 Z 为正实数且 ReY_s≥0：A=4Re(x)/|2+x|²≥0'],note:'最后一式由 |2+x|²−4−|x|²=4Re(x) 得到，是数值仿真功率闭合的单片基线。'},
      {title:'将串联 RLC 转成片导纳',equations:['Z_b=R+jωL+1/(jωC)=R+j(ωL−1/(ωC))','Y_s=1/Z_b，ω₀=1/√(LC)','ω=ω₀ 时 Y_s=1/R，t₀=2R/(2R+Z)'],note:'无损极限 R→0 时 shunt 支路短路，产生带阻；这与 shunt 并联 LC 在谐振处开路、趋向带通的情况相反。'},
      {title:'把 5 GHz 阻带换成导纳门槛',equations:['S₂₁,dB(5 GHz)<−10 dB 等价于 |t|<10^(−10/20)≈0.3162','|2+ZY_s(5 GHz)|>2/0.3162≈6.325','若恰在串联支路谐振且 Z≈377 Ω：2R/(2R+377)<0.3162 ⇒ R<87.2 Ω'],note:'此 R 是支路等效耗散，不等于厂家给出的 ITO 片阻；有基板、极化与层间反馈时 87.2 Ω 不可直接使用。'},
      {title:'把 1.5–1.7 GHz 通带换成另一门槛',equations:['S₂₁,dB>−1 dB 等价于 |t|>10^(−1/20)≈0.8913','在整个 1.5–1.7 GHz：|2+ZY_s(f)|<2/0.8913≈2.244','若该频段 Y_s≈jB_s：|ZB_s|<√(2.244²−4)≈1.018'],note:'通带条件是整个频段的约束，不是单个 1.6 GHz 频点；上式的纯电抗限值仅为忽略损耗的初筛。'},
      {title:'同时检查几何、电路和全波模型',equations:['将 Z_b(f) 代回 t(f)，检查通带与阻带不等式是否同时成立','再由全波提取 Y_s^ret=(2/Z)(1/t−1)（单片对称参考面）','核对 ReY_s^ret≥0，以及 |r|²+|t|²+A≈1'],note:'一条复 S₂₁ 曲线不足以唯一确认几何自感、互感及高阶模；4–6 GHz 宽阻带还须逐频验证。'}]},
    'multilayer-phase':{assumptions:'沿 +z 传播、e^{+jωt}；在每层之间仅保留一个 TE 或 TM 传播通道。状态向量为切向 [E,H]ᵀ，链矩阵从输出面向输入面回推；片导纳定义为 H_left−H_right=Y_sE。',chain:[
      {title:'确定各层的波数与波阻抗',equations:['k_t=k₀n_in sinθ_in（平面分层时横向波数守恒）','k_zi=√(k_i²−k_t²)，取满足出射或衰减条件的分支','Z_TE,i=ωμ_i/k_zi，Z_TM,i=k_zi/(ωε_i)，δ_i=k_zi d_i'],note:'TE/TM 的外部阻抗和每个间隔层电长度都随角度变化。倏逝通道用复 k_zi，而不是把 θ_i 强行取实数。'},
      {title:'从界面条件写片与间隔矩阵',equations:['[E_left,H_left]ᵀ=M_s,i[E_right,H_right]ᵀ，M_s,i=[1,0;Y_i,1]','M_d,i=[cosδ_i,jZ_i sinδ_i;j sinδ_i/Z_i,cosδ_i]','det(M_s,i)=det(M_d,i)=1（此标量互易模型）'],note:'片的上下叠放顺序必须和实际结构一致；片与介质并不交换。'},
      {title:'手算前两步，显示层间加载',equations:['记 c=cosδ₁，s=sinδ₁：M_s1M_d1=[c,jZ₁s;Y₁c+js/Z₁,c+jY₁Z₁s]','若前一积为 [A,B;C,D]，右乘第二片得 [A+BY₂,B;C+DY₂,D]','所以 A₂=c+jZ₁sY₂，C₂=Y₁c+js/Z₁+(c+jY₁Z₁s)Y₂'],note:'Y₁Y₂ 的交叉项表示网络反馈，不应解释为某一层独有的“寄生电感”。'},
      {title:'按物理顺序组装五层金属模型',equations:['M=M_s1 M_d1 M_s2 M_d2 M_s3 M_d3 M_s4 M_d4 M_s5','将 M=[A,B;C,D]，逐层记录各步 A_i、B_i、C_i、D_i','对每层 Y_i=Y_i(ω,k_t,pol)，重新计算频率与入射角网格'],note:'这是五片四间隔的示例；实际层数与各层材料厚度应按样件结构替换。'},
      {title:'把链参数还原成可比较的 S 参数',equations:['同一实参考阻抗 Z_ref：D_S=A+B/Z_ref+C Z_ref+D','S₂₁=2/D_S，S₁₁=(A+B/Z_ref−C Z_ref−D)/D_S','T=|S₂₁|²，R=|S₁₁|²，A_abs=1−T−R'],note:'若入射与输出介质不同，需分别定义两侧功率波；|E_t/E_i|² 不能直接当作透射功率。'},
      {title:'分别提取插损、相位和群延迟',equations:['L_ins=−20log₁₀|S₂₁|，φ_t=unwrap[arg S₂₁]','τ_g=−dφ_t/dω（本页 S₂₁∝e^{−jωτ} 的参考面约定）','Δφ(θ,pol)=φ_t(θ,pol)−φ_t(0,pol)'],note:'相位比较必须统一端口参考面；在 |S₂₁| 逼近零处，unwrap 与群延迟容易失真。'},
      {title:'用电流与磁能检验“中间层电感大”',equations:['对指定端口或特征模：Ψ_i=Σ_j L_ij I_j','W_m=½Σ_iΣ_j L_ij I_i I_j（实准静态电流基线）','改变其中一层几何并重算 J_i、Ψ_i、S₂₁，比较敏感度 ∂S₂₁/∂Y_i'],note:'拟合电感包含回流路径、互感与模态归一化；须借助场图、受控扰动和全波结果才能定位主因。'}]},
    fsr:{assumptions:'线性无源 FSR；2–40 GHz 统计区间宽 38 GHz，37.5–38.5 GHz 透波窗宽 1 GHz。数值示例采用用户先前提出的全频段平均吸收率 ≥90%、窗口 S₂₁,dB>−1 dB 指标；各入射角和极化需分别验算。',chain:[
      {title:'把每层转成可级联的二端口',equations:['电阻层 Y_R=G_R+jB_R，选择层 Y_P=G_P+jB_P','M_s(Y)=[1,0;Y,1]，M_d=[cosδ,jZsinδ;j sinδ/Z,cosδ]','M=M_s(Y_R) M_d M_s(Y_P)=[A,B;C,D]'],note:'只在保留的单传播模近似中使用该二端口；高频衍射开启后需要多模端口。'},
      {title:'由端口和局部损耗双重核查',equations:['S₂₁=2/[A+B/Z_ref+C Z_ref+D]（两侧同一实 Z_ref）','T_all=Σ_透射传播模|S_pq|²，R_all=Σ_反射传播模|S_pq|²','A=1−T_all−R_all，P_R=½∫_电阻片 Re(Y_R)|E_t|²dS'],note:'S₂₁ 单通道只在其余传播模关闭时才等于总透射；P_R 需与介质、导体损耗一起闭合。'},
      {title:'明确透波窗口的分贝与功率换算',equations:['|S₂₁|>10^(−1/20)≈0.8913','因此该目标通道 T=|S₂₁|²>10^(−1/10)≈0.7943','无源且 R_all≥0 ⇒ 窗口内 A<1−0.7943≈0.2057'],note:'这是点频约束，不能仅检查 38 GHz 中心频点；实际透射越高，窗口吸收上限越低。'},
      {title:'按完整频带定义平均吸收',equations:['Ā_all=(1/38)∫₂⁴⁰ A(f)df','Ā_win=∫₃₇.₅³⁸.₅ A(f)df/1，Ā_out=∫_{[2,40]\\[37.5,38.5]}A(f)df/37','38Ā_all=1Ā_win+37Ā_out'],note:'积分按 GHz 作变量时，分子分母使用同一频率单位。区间外并非单个连续带，应分别积分后相加。'},
      {title:'算出窗口和吸收带之间的硬约束',equations:['若 Ā_all≥0.90 且 Ā_win≤0.2057：Ā_out≥(38×0.90−0.2057)/37≈0.9188','若窗口理想全透 Ā_win≈0：Ā_out≥34.2/37≈0.9243','无源极限 Ā_out≤1，故这些目标在代数上未矛盾，但不代表给定厚度或材料可实现'],note:'必须按实际角度、极化和所有开放模重新算，不能把透波窗从 2–40 GHz 平均值中剔除。'},
      {title:'将幅相和发热纳入雷达罩评价',equations:['通带 L_ins(f,θ,pol)=−20log₁₀|S₂₁|，φ_t=unwrap arg S₂₁','吸收带材料热源 P_loss=Σ_layers P_loss,i','罩后方向图 F∝∫_孔径 E_inc t(r,f,θ,pol)e^{+jk_t·r}dA'],note:'高平均吸收、窄透波窗、罩后波束和热载荷是联合指标，不能只用一个 Ā 数字代表整机性能。'}]},
    'quantized-mode':{assumptions:'单个可归一化的低损 LC 电磁模，电荷 q 与磁通 Φ 为正则变量，[Φ,q]=iℏ；C、L 是这个模式的等效参数。并非开放、耗散 FSS 任意近场的直接量子化。',chain:[
      {title:'从经典储能写 Hamiltonian',equations:['H_class=q²/(2C)+Φ²/(2L)','由 Φ̇=∂H/∂q=q/C，q̇=−∂H/∂Φ=−Φ/L','Φ̈+Φ/(LC)=0 ⇒ ω₀=1/√(LC)'],note:'正则变量的方程把电、磁两种储能连接为同一谐振模。'},
      {title:'定义模阻抗和零点涨落尺度',equations:['Z=√(L/C)，Φ_zpf=√(ℏZ/2)，q_zpf=√(ℏ/(2Z))','Φ_zpf q_zpf=ℏ/2，Φ_zpf²/L=q_zpf²/C=ℏω₀/2'],note:'Φ_zpf 的单位为 Wb，q_zpf 的单位为 C；这里 Z 是模阻抗，不必等于端口的 50 Ω。'},
      {title:'施加对易关系并引入升降算符',equations:['[a,a†]=1，Φ=Φ_zpf(a+a†)','q=−i q_zpf(a−a†)','[Φ,q]=2iΦ_zpf q_zpf=iℏ'],note:'改变 a 的整体相位不会改变物理结论；此处 q 为电荷，绝非品质因数 Q。'},
      {title:'代入 Hamiltonian 并消去 a² 项',equations:['H=q_zpf²[−(a−a†)²]/(2C)+Φ_zpf²(a+a†)²/(2L)','因 q_zpf²/C=Φ_zpf²/L=ℏω₀/2，a² 与 (a†)² 系数相消','H=ℏω₀(a†a+½)，E_n=ℏω₀(n+½)'],note:'零点能是模式基态能量，不能直接解释为被动接收机可无条件提取的功率。'},
      {title:'从电荷涨落得到可测量的电压尺度',equations:['V_zpf=q_zpf/C=√(ℏω₀/(2C))','若近似平行板间距 d，E_zpf≈V_zpf/d','示例 C=1 pF、f₀=5 GHz ⇒ V_zpf≈1.29 μV（说明数量级，非某样件实测）'],note:'场分布不均匀或开放边界下，应使用数值模式归一化与有效模式体积。'},
      {title:'说明与光子计数的衔接',equations:['N=a†a；数态 N|n〉=n|n〉','相干态 |α〉：〈N〉=|α|²，Var(N)=|α|²','模式能量均值 〈H〉=ℏω₀(〈N〉+½)'],note:'光子探测效率、暗计数、耗散环境与测量反作用另由后续专题处理。'}]}
  });
  Object.assign(window.SYMBOL_CATALOG,{
    qMode:['q','模电容电荷','C','电磁模式的正则电荷变量；小写 q 与品质因数 Q 完全不同。','charge'],
    fluxMode:['Φ','模电感磁通','Wb','与电荷 q 构成一对正则变量，电感储能为 Φ²/(2L)。','field'],
    zMode:['Z','模式等效阻抗','Ω','由 L/C 的平方根定义，决定该模式电荷与磁通的零点涨落。','circuit'],
    vzpf:['V_zpf','零点电压幅度','V','单模基态的电压涨落尺度 √(ℏω₀/(2C))。','field'],
    sFSS:['S₂₁','复透射系数','1','同一功率波参考面下的输出/输入振幅比。','port'],
    yLayer:['Y_i','第 i 层片导纳','S','频率、角度和极化相关的层级薄片模型参数。','surface']
  });
  Object.assign(window.SYMBOL_MAP,{
    'quantized-mode':['qMode','fluxMode','zMode','vzpf','aCreate','hbar','PhotonN','omega'],
    'multilayer-phase':['yLayer','M','ZTE','ZTM','sFSS','Dphi'],
    'fss-circuit':['L','C','Ys','ZTE','S21','Aabs'],
    fsr:['Ys','M','S11','S21','Aabs','Tpow']
  });
  const baseVisual=window.symbolVisual;
  window.symbolVisual=function(key){
    if(!['qMode','fluxMode','zMode','vzpf'].includes(key))return baseVisual(key);
    const glyph=window.SYMBOL_CATALOG[key][0];
    const highlight=key==='qMode'?'#ffbe91':'#83ead6';
    const labels={qMode:'q：电容极板上的电荷',fluxMode:'Φ：电感磁通',zMode:'Z = √(L/C)',vzpf:'V_zpf = q_zpf / C'};
    return '<svg viewBox="0 0 480 240" role="img" aria-label="'+labels[key]+'的 LC 模式示意" xmlns="http://www.w3.org/2000/svg">'
      +'<rect width="480" height="240" rx="12" fill="#0d2736"/>'
      +'<path d="M70 125 H135 M135 125 v-40 M153 85 v80 M153 125 H238 M238 125 q15-42 30 0 q15 42 30 0 q15-42 30 0 H406" fill="none" stroke="#82d6cb" stroke-width="3"/>'
      +'<text x="109" y="75" fill="'+highlight+'" font-size="20">+q</text><text x="147" y="191" fill="'+highlight+'" font-size="20">−q</text>'
      +'<text x="263" y="66" fill="#83ead6" font-size="20">Φ, L</text><text x="170" y="110" fill="#ffbe91" font-size="18">C</text>'
      +'<text x="88" y="220" fill="#b9d5d8" font-size="17">'+labels[key]+'</text>'
      +'<rect x="354" y="14" width="111" height="36" rx="8" fill="#20535a"/><text x="366" y="39" fill="#a3f8e5" font-size="18">'+glyph+'</text></svg>';
  };
})();
