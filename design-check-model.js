(function(){
  'use strict';
  const c=299792458,eta=376.730313668,a=Math.pow(10,-1/20);
  function calculate(input){
    const {fGHz,pxMm,pyMm,thetaDeg,phiDeg,sheetOhm}=input;
    if(!Number.isFinite(fGHz)||fGHz<0.1||fGHz>100||!Number.isFinite(pxMm)||pxMm<0.1||pxMm>100||!Number.isFinite(pyMm)||pyMm<0.1||pyMm>100||!Number.isFinite(thetaDeg)||thetaDeg<0||thetaDeg>80||!Number.isFinite(phiDeg)||phiDeg<0||phiDeg>360||!Number.isFinite(sheetOhm)||sheetOhm<1||sheetOhm>1e6)throw new RangeError('请在输入框给出的范围内填写有效数值。');
    const lambdaMm=c/(fGHz*1e9)*1000,theta=thetaDeg*Math.PI/180,phi=phiDeg*Math.PI/180;
    const st=Math.sin(theta),ct=Math.cos(theta),limitX=Math.ceil(pxMm/lambdaMm*(1+st))+1,limitY=Math.ceil(pyMm/lambdaMm*(1+st))+1;
    const orders=[],cutoff=[];
    for(let m=-limitX;m<=limitX;m++)for(let n=-limitY;n<=limitY;n++){
      const q=Math.hypot(st*Math.cos(phi)+m*lambdaMm/pxMm,st*Math.sin(phi)+n*lambdaMm/pyMm);
      if(q<1-1e-9)orders.push({m,n,q});
      else if(Math.abs(q-1)<=1e-9)cutoff.push({m,n,q});
    }
    orders.sort((u,v)=>u.q-v.q||u.m-v.m||u.n-v.n);
    function sheet(Z){
      const x=Z/sheetOhm,t=2/(2+x),r=-x/(2+x),T=t*t,R=r*r,A=1-T-R;
      return {Z,t,r,T,R,A,lossDb:-20*Math.log10(t),minimumOhm:a*Z/(2*(1-a))};
    }
    return {lambdaMm,pSafeMm:lambdaMm/(1+st),orders,cutoff,TE:sheet(eta/ct),TM:sheet(eta*ct)};
  }
  window.ATLAS.calcBaseline=calculate;
})();
