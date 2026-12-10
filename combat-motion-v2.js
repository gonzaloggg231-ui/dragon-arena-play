// Local +Z is forward. Rotate around local X to land on the back, for either facing.
const smooth=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
export function fallMotion(age){
 const fall=smooth(.18,1.02,age),settle=smooth(1.02,1.65,age);
 const bounce=age>1.02?Math.sin((age-1.02)*18)*Math.exp(-(age-1.02)*8):0;
 return {angle:-1.49*fall+.055*bounce,retreat:.62*smooth(0,.95,age),height:.82*(1-fall)+.08*Math.max(0,bounce),settle,impact:age>=1.02};
}
