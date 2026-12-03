(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    grating:{assumptions:'二维周期 p_x、p_y，均匀外部介质波数 k；入射切向波矢 k_t。',chain:[
      {title:'从 Bloch 相位求各级切向波矢',equations:['E(r_t+p_x x̂)=E(r_t)e^{−jk_xp_x}','G_mn=(2πm/p_x)x̂+(2πn/p_y)ŷ','k_t,mn=k_t+G_mn'],note:'取相反指数基时 G 的符号可重标 m,n，不改变开放模集合。'},
      {title:'由色散关系求纵向分量',equations:['k_z,mn²=k²−|k_t,mn|²','|k_t,mn|≤k ⇒ k_z,mn 为实传播模'],note:'在等号处是 Rayleigh 阈值；倏逝模仍可影响近场耦合。'},
      {title:'一维周期给出角度阈值',equations:['k_t=k sinθ，G_m=2πm/p','|sinθ+mλ/p|≤1 为 m 级传播条件'],note:'两侧介质波长不同，应分别用各自 k 检查反射与透射端口。'},
      {title:'把各级功率计入收支',equations:['R_all=Σ_(开放反射 p)|S_pq|²，T_all=Σ_(开放透射 p)|S_pq|²','A=1−R_all−T_all'],note:'S 必须为功率归一化；只记录 00 级的 |S₂₁|² 会在衍射开启后误判吸收。'}]},
    sheet:{assumptions:'z=0 的无限薄电片，两侧同一均匀介质，正入射、无磁片流，局部片导纳 Y_s；e^{+jωt}。',chain:[
      {title:'写入射、反射、透射的切向场',equations:['E₁=E_i+E_r，E₂=E_t','H₁=(E_i−E_r)/Z，H₂=E_t/Z'],note:'反向传播的 H 与 E 符号相反，片两侧取相同的切向电场参考方向。'},
      {title:'施加电场连续及片流跃迁',equations:['E_t=E_i+E_r','H₁−H₂=J_s=Y_sE_t','(E_i−E_r−E_t)/Z=Y_sE_t'],note:'此方向约定等价于适当取向的 n×(H₂−H₁)=J_s。'},
      {title:'联立方程消元',equations:['E_t/E_i=t=2/(2+ZY_s)','E_r/E_i=r=−ZY_s/(2+ZY_s)','t=1+r'],note:'Y_s→0 时 t→1；Y_s→∞ 时 r→−1，作为极限检查。'},
      {title:'求阻片吸收上限',equations:['A=1−|r|²−|t|²=4Re(ZY_s)/|2+ZY_s|²','实数 Y_s≥0：dA/d(ZY_s)=0 ⇒ ZY_s=2，A_max=1/2'],note:'50% 上限只针对两侧相同、单一纯电片和双向自由辐射通道，不适用于背板或多层。'}]},
    angle:{assumptions:'两侧均匀相同介质中的薄电片，入射面固定；单模范围内以 TE/TM 波阻抗处理。',chain:[
      {title:'从平面波场关系取得波阻抗',equations:['k_z=k cosθ','Z_TE=ωμ/k_z=η/cosθ','Z_TM=k_z/(ωε)=ηcosθ'],note:'相同片导纳在两极化下仍面对不同的外部波阻抗。'},
      {title:'代入薄片边界的反射透射',equations:['r_pol=−Z_polY_s/(2+Z_polY_s)','t_pol=2/(2+Z_polY_s)','R_pol=|r_pol|²，T_pol=|t_pol|²'],note:'这仅是两侧相同介质及局域电片的基线。'},
      {title:'量化角度敏感度',equations:['X_pol(θ)=Z_pol(θ)Y_s(ω,θ)','∂_θ ln Z_TE=tanθ，∂_θ ln Z_TM=−tanθ'],note:'真实周期片的 Y_s 也可能随 k_t 变化；宽角设计需同时控制材料外阻抗和几何空间色散。'},
      {title:'按功率和相位核对双极化',equations:['ΔT(ω,θ)=T_TE−T_TM','Δφ(ω,θ)=arg t_TE−arg t_TM','所有开放通道的总功率仍满足 A=1−R_all−T_all'],note:'通带幅度一致不代表透射相位一致；雷达罩要分别约束两者。'}]},
    symmetry:{assumptions:'线性、时不变、互易周期单元；正常入射时 x/y 模式正交且功率归一化。',chain:[
      {title:'把 Jones 矩阵作用于旋转场',equations:['E_out=T E_in','四重旋转 R=[0,−1;1,0]','结构 C₄ 不变 ⇒ TR=RT'],note:'仅几何旋转对称不足以说明斜入射的所有入射面等价。'},
      {title:'求与四重旋转对易的矩阵',equations:['设 T=[a,b;c,d]，TR=RT','解得 d=a，c=−b ⇒ T=[a,b;−b,a]'],note:'旋转对称可允许旋光型非对角项；不能仅凭 C₄ 就断言交叉极化为零。'},
      {title:'加入镜面对称以抑制交叉项',equations:['M_x=diag(−1,1)，TM_x=M_xT','与 C₄ 约束联立 ⇒ b=0 ⇒ T=aI'],note:'镜面对称对应相应入射条件；手性或非对称层叠可使 b 非零。'},
      {title:'区分互易与极化简并',equations:['适当配对端口上 S_ij=S_ji','T_forward 与 T_backward 的矩阵关系受基底方向定义影响'],note:'互易性是端口交换性质，不能单独推出 TE/TM 在斜入射角下相同。'}]},
    'babinet-fss':{assumptions:'理想零厚 PEC、无限平面互补图案，两侧同一均匀介质；无损且采用互补电磁场的对偶极化。',chain:[
      {title:'写片电流与孔径的互补边界',equations:['金属区域：E_t=0；开孔区域：连续 E_t','互补屏交换金属区域与开孔区域'],note:'厚铜、有限电导、介质基板与多层耦合会破坏理想互补条件。'},
      {title:'用电磁对偶关系映射边界',equations:['E_d=ηH，H_d=−E/η','电流型与磁流型等效源交换'],note:'要同时旋转入射极化，不能将同一固定 x 极化的两条曲线直接相加。'},
      {title:'在统一参考面得到互补透射',equations:['t_pattern(ω)+t_complement,dual(ω)=1','相应反射振幅由 t=1+r（电屏约定）及磁屏符号约定重建'],note:'等式是复振幅关系，不是 T₁+T₂=1 的功率关系。'},
      {title:'对实际 FSS 给出诊断边界',equations:['λ≫金属厚度且基板扰动小 ⇒ 理想关系可作设计基线','偏差 Δt=t_pattern+t_complement,dual−1'],note:'将 Δt 随频率角度绘出，检验片厚、介质和交叉极化带来的偏离。'}]},
    'homogenization-nonlocal':{assumptions:'无限周期薄片，周期 p，外部波长 λ；考虑有无高阶模式和面内波矢 k_t。',chain:[
      {title:'由 Bloch 展开分离宏观与微观场',equations:['E_t(r_t)=Σ_G E_G e^{−j(k_t+G)·r_t}','G=0 是基波平均场；G≠0 是空间谐波'],note:'高阶倏逝模即使不远传，也能改变等效片参数。'},
      {title:'定义非局域片响应',equations:['J̄_s(k_t,ω)=Y_s(k_t,ω) Ē_t(k_t,ω)','局域近似：Y_s(k_t,ω)≈Y_s(0,ω)'],note:'Bloch 平均场的定义和参考面必须固定，否则不同提取的 Y_s 不可直接比较。'},
      {title:'把角度展开写成检验量',equations:['镜面对称时 Y_s(k_t,ω)=Y_s(0,ω)+α(ω)|k_t|²+O(|k_t|⁴)','相对变化 δ_Y=|Y_s(k_t)−Y_s(0)|/max(|Y_s(0)|,Y_ref)'],note:'非对称结构还可能出现 k_t 的奇次项或磁电耦合。'},
      {title:'比较周期、衍射和拟合残差',equations:['p/λ≪1 是候选条件，不足以保证局域性','ΔS(ω,θ)=S_full−S_sheet[Y_s(0,ω)]'],note:'若高阶模开启或 ΔS 随角度明显增大，改用非局域张量、多模网络或全波模型。'}]},
    radome:{assumptions:'薄罩对孔径场的作用可表示为复透射 t(r)=a(r)e^{jφ(r)}；标量远场近似。',chain:[
      {title:'把罩前场映射到罩后孔径',equations:['E_after(r)=t(r)E_before(r)','F(k_t)=∫_A E_after(r)e^{j k_t·r}dA'],note:'符号与所取远场方向约定配套；矢量交叉极化时须用 Jones 矩阵。'},
      {title:'分离平均相位和空间梯度',equations:['φ(r)=φ₀+g·r+δφ(r)','F_after(k_t)=e^{jφ₀}∫_A a(r)E_before(r)e^{j(k_t+g)·r+jδφ(r)}dA'],note:'均匀 φ₀ 不改变方向，线性相位梯度导致波束平移。'},
      {title:'由相位梯度估计波束偏转',equations:['若原主瓣在 k_t,0，则新峰近似 k_t,new≈k_t,0−g','小角度：Δθ≈−g/k₀（沿对应扫描平面）'],note:'非均匀 δφ 会展宽、副瓣升高，不能只用一个平均梯度代表整个罩体。'},
      {title:'用能量和相位 RMS 验证',equations:['σ_φ²=〈(δφ−〈δφ〉)²〉_A','T_ap=∫_A|aE_before|²dA/∫_A|E_before|²dA'],note:'孔径加权平均与均匀面积平均不同；有限罩体边缘需全波或实测核查。'}]},
    curvature:{assumptions:'光滑曲面 r(u,v)，单元尺寸 p；局部切平面近似只用于 p/R_c≪1。',chain:[
      {title:'求切向度量与法向',equations:['a_u=∂_u r，a_v=∂_v r，n=(a_u×a_v)/|a_u×a_v|','g_ij=a_i·a_j，ds²=g_uu du²+2g_uv du dv+g_vv dv²'],note:'用参数平面上的相同 Δu、Δv 不保证制造出的物理间距相同。'},
      {title:'把全局入射波投到局部平面',equations:['cosθ_loc=|k̂·n|','k_t,loc=k−(k·n)n','TE_loc∝n×k̂'],note:'曲面上极化基底随位置转动。'},
      {title:'估计相邻单元法向差',equations:['|Δn|=O(p/R_c)','局部响应 S_loc≈S_flat(ω,k_t,loc,p_loc)'],note:'这只是误差尺度估计，缝隙宽度与元间耦合还需由曲面上的实际度量计算。'},
      {title:'将局部响应回传孔径',equations:['E_after(r)=T_loc(r)E_before(r)','F(k_t)=∫_A E_after(r)e^{j k_t·r}dA'],note:'在边缘、曲率突变或 p/R_c 不小时，局部周期近似会失效，应进行有限罩体全波验证。'}]}
  });
})();
