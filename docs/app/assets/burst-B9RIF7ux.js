const c=(o,a,n)=>Array.from({length:o*2},(e,t)=>{const r=t%2?n:a*(t%4?.88:1),s=t*Math.PI/o-1.5;return`${(r*Math.cos(s)).toFixed(1)},${(r*Math.sin(s)).toFixed(1)}`}).join(" ");export{c as b};
