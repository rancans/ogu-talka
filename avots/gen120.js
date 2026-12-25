const fs=require('fs'),{uni,solve,won,fin}=require('./solver.js');let s=1225;const R=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
//            skaits, šķirnes, ietilpība, tukšas
const T=[[4,3,4,2],[6,3,4,1],[8,4,4,2],[12,4,4,1],[12,5,4,2],[13,5,4,1],[14,6,4,2],[15,6,4,1],[10,7,4,2],[10,7,4,1],[8,8,4,2],[8,8,4,1]];
const out=[];for(const[c,n,cap,e]of T){const a=[];while(a.length<c){const kinds=sh([0,1,2,3,4,5,6,7]).slice(0,n),b=sh(kinds.flatMap(k=>Array(cap).fill(k))),j=[];for(let q=0;q<n;q++)j.push(b.slice(q*cap,q*cap+cap).join(''));if(j.some(uni))continue;for(let q=0;q<e;q++)j.push('');const r=solve(j,cap);if(!r)throw Error('nav atrisināts '+j);if(r.length<9)continue;a.push([r.length,[cap,...j]])}a.sort((x,y)=>x[0]-y[0]);out.push(...a)}
fs.writeFileSync('levels.json',JSON.stringify(out.map(x=>x[1])));console.log(out.length,new Set(out.map(x=>x[1].join())).size,out.map(x=>x[0]).join(' '));
