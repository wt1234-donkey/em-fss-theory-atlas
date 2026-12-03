(function(){
  'use strict';
  Object.assign(window.ATLAS.deepDerivations ||= {},{
    duality:{assumptions:'线性各向同性介质，峰值相量 e^{+jωt}；σ≥0，ε、μ 为不含传导项的实数基线。',chain:[
      {title:'把实场改写成相量',equations:['E(t)=Re{Ẽ e^{jωt}}','∂_t E(t)=Re{jωẼ e^{jωt}}'],note:'相量的物理场取实部；时间微分换成乘 jω。'},
      {title:'合并传导与位移电流',equations:['∇×H̃=σẼ+jωεẼ','σ+jωε=jω(ε−jσ/ω)','ε_c=ε−jσ/ω'],note:'采用相反时间约定的材料数据库会给出相反的虚部符号。'},
      {title:'从平均功率确定被动符号',equations:['〈p〉=½Re(J̃·Ẽ*)=½σ|Ẽ|²','若 ε_c=ε′−jε″，则 〈p〉=½ωε″|Ẽ|²≥0'],note:'对被动介质 ε″≥0；不能将复 ε 与实 ε 的能量储存公式无条件混用。'},
      {title:'给出损耗角与使用边界',equations:['tanδ=ε″/ε′','纯电导基线：tanδ=σ/(ωε′)','k²=ω²με_c'],note:'强色散或各向异性时 ε_c 是频率相关张量，标量损耗角只是简化。'}]},
    potentials:{assumptions:'时谐、均匀线性介质；允许电荷 ρ 和电流 J，采用 e^{+jωt}。',chain:[
      {title:'由无磁单极约束引入矢势',equations:['∇·B=0 ⇒ B=∇×A','∇×(E+jωA)=0 ⇒ E=−∇φ−jωA'],note:'势并非唯一；第二式由 Faraday 方程得到。'},
      {title:'证明规范变换不改变场',equations:['A′=A+∇χ，φ′=φ−jωχ','∇×A′=∇×A，−∇φ′−jωA′=E'],note:'χ 是任意足够光滑的标量函数。'},
      {title:'选 Lorenz 规范以解耦',equations:['∇·A+jωμεφ=0','(∇²+k²)A=−μJ','(∇²+k²)φ=−ρ/ε，k²=ω²με'],note:'源满足 ∇·J+jωρ=0；有电导或色散时需相应复参数和一致的连续方程。'},
      {title:'由势恢复可观测场',equations:['B=∇×A','E=−∇φ−jωA','H=B/μ'],note:'源附近的纵向电场来自 φ 与 A 的组合，不可只保留辐射矢势项。'}]},
    reciprocity:{assumptions:'两个同频场状态 a、b；材料线性、时不变且 εᵀ=ε、μᵀ=μ，边界相同。',chain:[
      {title:'对两个状态组成交叉能流',equations:['∇·(E_a×H_b−E_b×H_a)','=H_b·(∇×E_a)−E_a·(∇×H_b)−H_a·(∇×E_b)+E_b·(∇×H_a)'],note:'这里不取复共轭；这是反应互易式而非 Poynting 功率式。'},
      {title:'代入两组 Maxwell 方程',equations:['∇×E_i=−jωμH_i，∇×H_i=J_i+jωεE_i','∇·(E_a×H_b−E_b×H_a)=E_b·J_a−E_a·J_b'],note:'材料交叉项恰因张量对称而消去。'},
      {title:'在封闭区域积分',equations:['∮_∂V(E_a×H_b−E_b×H_a)·n dS','=∫_V(E_b·J_a−E_a·J_b)dV'],note:'外边界为相同辐射条件、PEC 或适当端口时可进一步化成源互易关系。'},
      {title:'换成功率归一化端口',equations:['a_i,b_i 为相同模式基底的入射与出射幅度','b=S a，互易二端口满足 S₁₂=S₂₁'],note:'有偏置旋磁、时变调制或非线性工作点时此结论须重新检查；互易不要求无损。'}]},
    'maxwell-stress':{assumptions:'真空中包围物体的闭合积分面；表面位于均匀真空且场足够光滑。',chain:[
      {title:'写出局部电磁力密度',equations:['f=ρE+J×B','由 Maxwell 方程以 ∇·E=ρ/ε₀、∇×B=μ₀J 消去源'],note:'力密度作用于包围面内部的电荷与电流。'},
      {title:'识别场动量与应力',equations:['g=ε₀ E×B','T_ij=ε₀(E_iE_j−½δ_ij|E|²)+(1/μ₀)(B_iB_j−½δ_ij|B|²)','f=∇·T−∂_t g'],note:'在本约定中 T 的外法向通量与内部场动量导数共同决定机械力。'},
      {title:'对闭合面求物体总力',equations:['F_mech=∮_∂V T·n dS−d/dt∫_V g dV','稳态周期平均：〈F〉=∮_∂V〈T〉·n dS'],note:'有限积分面须包住全部受力实体；表面选在物体内部会引入材料应力歧义。'},
      {title:'转成峰值相量供数值积分',equations:['〈E_iE_j〉=½Re(Ẽ_i Ẽ_j*)','〈B_iB_j〉=½Re(B̃_i B̃_j*)'],note:'求取辐射压或罩体载荷时，对角项也须使用 〈|E|²〉=|Ẽ|²/2。'}]},
    polarization:{assumptions:'给定传播方向与两正交横向基 x、y；场为单频相干波，e^{+jωt}。',chain:[
      {title:'分解两正交分量',equations:['Ẽ_t=E_x x̂+E_y ŷ','E_x=A_x e^{jφ_x}，E_y=A_y e^{jφ_y}，Δ=φ_y−φ_x'],note:'两分量的幅度和相位差都影响极化。'},
      {title:'对时间取实部得到轨迹',equations:['E_x(t)=A_x cos(ωt+φ_x)','E_y(t)=A_y cos(ωt+φ_y)','(E_x/A_x)²+(E_y/A_y)²−2(E_xE_y/A_xA_y)cosΔ=sin²Δ'],note:'Δ=0 或 π 退化为直线；A_x=A_y 且 Δ=±π/2 才为圆。'},
      {title:'构造 Jones 传输矩阵',equations:['[E_x^out,E_y^out]ᵀ=T[E_x^in,E_y^in]ᵀ','T=[t_xx,t_xy;t_yx,t_yy]'],note:'对角元对应同极化，非对角元对应交叉极化；端口模式先统一相位和功率归一化。'},
      {title:'在斜入射下旋转局部基底',equations:['e_TE∝n×k̂，e_TM=e_TE×k̂（取明确取向）','T_TE/TM=R_out⁻¹ T_xy R_in'],note:'TE/TM 随入射面变化，固定 x/y 的交叉项不能直接当成斜入射 TE/TM 的交叉项。'}]},
    'anisotropic-media':{assumptions:'均匀、无源、局域、线性介质；ε 为常数张量，μ 为标量，平面波 e^{jωt−jk·r}。',chain:[
      {title:'把平面波代入旋度方程',equations:['k×E=ωμH','k×H=−ωε·E'],note:'第二式负号来自 ∇×H=jωε·E 与 ∇→−jk。'},
      {title:'消去磁场建立矢量本征方程',equations:['k×(k×E)+ω²με·E=0','[k kᵀ−k²I+ω²με]E=0'],note:'无非零 E 的条件是该矩阵行列式为零。'},
      {title:'取单轴传播的可算特例',equations:['ε=diag(ε_t,ε_t,ε_z)，k=k_z ẑ','横向 E_z=0 时 k_z²=ω²με_t'],note:'一般方向要解 3×3 本征方程；位移 D 的横向性是 k·D=0，而 E 未必横向。'},
      {title:'核对界面模式与功率',equations:['k_t,inc=k_t,refl=k_t,trans','〈S〉=½Re(E×H*)'],note:'各向异性中相位法向与能流方向可能不同，宽角结构不能只比较标量折射率。'}]},
    smith:{assumptions:'单一传输线、特性阻抗 Z₀ 为实正数；负载 Z_L，均按相同参考面。',chain:[
      {title:'由行波定义反射系数',equations:['V=V⁺+V⁻，I=(V⁺−V⁻)/Z₀','Z_L=V/I ⇒ Γ_L=V⁻/V⁺=(Z_L−Z₀)/(Z_L+Z₀)'],note:'Z₀ 复数时常用功率波的 Γ 定义需另行指定。'},
      {title:'用归一化阻抗表示圆图坐标',equations:['z=Z_L/Z₀=r+jx','Γ=(z−1)/(z+1)','z=(1+Γ)/(1−Γ)'],note:'无源负载 r≥0 映射到 |Γ|≤1。'},
      {title:'沿无损线移动参考面',equations:['Γ(z)=Γ_L e^{−2jβℓ}（从负载向源移动距离 ℓ）','Z_in=Z₀(1+Γ(z))/(1−Γ(z))'],note:'圆图上旋转 2βℓ；有损线需同时缩小反射系数幅度。'},
      {title:'把导纳与匹配条件接入 FSS',equations:['y=Y/Y₀=1/z，Γ=(1−y)/(1+y)','匹配：Γ=0 ⇔ z=1 ⇔ y=1'],note:'片导纳通常为并联元件，用导纳圆图比串联阻抗视角更直接。'}]},
    waveguide:{assumptions:'理想 PEC 矩形波导宽 a、高 b，内部均匀无损介质；沿 +z 传播 e^{−jβz}。',chain:[
      {title:'将纵向场分离变量',equations:['(∇_t²+k_c²)H_z=0（TE），(∇_t²+k_c²)E_z=0（TM）','k²=ω²με，β²=k²−k_c²'],note:'TE 表示 E_z=0，TM 表示 H_z=0。'},
      {title:'施加 PEC 侧壁条件',equations:['TE：∂_n H_z=0；TM：E_z=0','k_c²=(mπ/a)²+(nπ/b)²'],note:'TE 的 m,n 不可同时为零；TM 的 m,n 均不为零。'},
      {title:'计算截止与传播常数',equations:['f_c=(1/(2π√(με)))√[(mπ/a)²+(nπ/b)²]','f>f_c ⇒ β=√(ω²με−k_c²) 为实数'],note:'低于截止时 β 为虚数，模态沿 z 衰减而不作为传播功率端口。'},
      {title:'由横纵场比取得模式阻抗',equations:['Z_TE=ωμ/β，Z_TM=β/(ωε)','TE₁₀：f_c=1/(2a√(με))'],note:'临近截止 Z_TE→∞、Z_TM→0；端口阻抗不是任意模式下的自由空间 η。'}]}
  });
})();
