(function(){
  'use strict';
  const c0=299792458,eta0=376.730313668;
  const z=(re,im=0)=>({re,im}),add=(a,b)=>z(a.re+b.re,a.im+b.im),neg=a=>z(-a.re,-a.im),
    mul=(a,b)=>z(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re),
    div=(a,b)=>{const d=b.re*b.re+b.im*b.im;return z((a.re*b.re+a.im*b.im)/d,(a.im*b.re-a.re*b.im)/d)},
    scale=(a,x)=>z(a.re*x,a.im*x),abs2=a=>a.re*a.re+a.im*a.im;
  const J=z(0,1),two=z(2);
  function sqrt(a){const h=Math.hypot(a.re,a.im);return z(Math.sqrt(Math.max(0,(h+a.re)/2)),Math.sign(a.im)*Math.sqrt(Math.max(0,(h-a.re)/2)))}
  function trig(a){return {cos:z(Math.cos(a.re)*Math.cosh(a.im),-Math.sin(a.re)*Math.sinh(a.im)),sin:z(Math.sin(a.re)*Math.cosh(a.im),Math.cos(a.re)*Math.sinh(a.im))}}
  function calculate(input){
    const {fGHz,thetaDeg,sheetOhm,epsR,tanDelta,thicknessMm}=input,tauFs=input.tauFs===undefined?0:input.tauFs;
    if(!Number.isFinite(fGHz)||fGHz<0.1||fGHz>100||!Number.isFinite(thetaDeg)||thetaDeg<0||thetaDeg>80||!Number.isFinite(sheetOhm)||sheetOhm<1||sheetOhm>1e9||!Number.isFinite(tauFs)||tauFs<0||tauFs>10000||!Number.isFinite(epsR)||epsR<1||epsR>30||!Number.isFinite(tanDelta)||tanDelta<0||tanDelta>0.5||!Number.isFinite(thicknessMm)||thicknessMm<0||thicknessMm>20)throw new RangeError('请填写有效参数：f 0.1–100 GHz，θ 0–80°，R□ 1–10⁹ Ω/□，τ 0–10000 fs，εᵣ 1–30，tanδ 0–0.5，厚度 0–20 mm。');
    const theta=thetaDeg*Math.PI/180,st=Math.sin(theta),ct=Math.cos(theta),k0=2*Math.PI*fGHz*1e9/c0;
    const eps=z(epsR,-epsR*tanDelta),q=sqrt(add(eps,z(-st*st))),phase=scale(q,k0*thicknessMm*1e-3),{cos:C,sin:S}=trig(phase);
    const omegaTau=2*Math.PI*fGHz*1e9*tauFs*1e-15,Y=div(z(1/sheetOhm),z(1,omegaTau));
    function polar(pol){
      const Za=z(pol==='TE'?eta0/ct:eta0*ct),Zd=pol==='TE'?div(z(eta0),q):div(scale(q,eta0),eps);
      const B=mul(mul(J,Zd),S),Cslab=div(mul(J,S),Zd);
      function network(sheet){
        const A=C,D=sheet?add(C,mul(Y,B)):C,K=sheet?add(Cslab,mul(Y,C)):Cslab;
        const bz=div(B,Za),kz=mul(K,Za),den=add(add(A,bz),add(kz,D));
        const t=div(two,den),r=div(add(add(A,bz),neg(add(kz,D))),den);
        const T=abs2(t),R=abs2(r),rawA=1-T-R;
        return {t,r,T,R,A:Math.abs(rawA)<1e-12?0:rawA,lossDb:-10*Math.log10(T),phaseDeg:Math.atan2(t.im,t.re)*180/Math.PI};
      }
      return {bare:network(false),coated:network(true)};
    }
    return {TE:polar('TE'),TM:polar('TM'),eps,q,phase,Y,omegaTau};
  }
  function scanWindow(input){
    const result={TE:{T:Infinity},TM:{T:Infinity}},angles=6,frequencies=101;
    for(let a=0;a<angles;a++)for(let i=0;i<frequencies;i++){
      const angleDeg=a,fGHz=37.5+i/100,x=calculate({...input,fGHz,thetaDeg:angleDeg});
      for(const pol of ['TE','TM'])if(x[pol].coated.T<result[pol].T)result[pol]={T:x[pol].coated.T,lossDb:x[pol].coated.lossDb,fGHz,angleDeg};
    }
    const worst=result.TE.T<result.TM.T?{pol:'TE',...result.TE}:{pol:'TM',...result.TM};
    return {TE:result.TE,TM:result.TM,worst,passesGrid:worst.T>Math.pow(10,-0.1),angles,frequencies};
  }
  window.ATLAS.calcPetStack=calculate;
  window.ATLAS.scanPetWindow=scanWindow;
})();
