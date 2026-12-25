// Brīvie noteikumi: augšējo drīkst likt jebkurā burkā, kur ir vieta. Pilna vienas šķirnes burka ir aizvērta.
const uni=j=>{for(let i=1;i<j.length;i++)if(j[i]!==j[0])return false;return true};
const fin=(j,cap)=>j.length===cap&&uni(j),won=(s,cap)=>s.every(x=>!x||fin(x,cap));
// novērtējums: kas nav pareizi uz pamatnes + ieslodzītās ogas
function h(s){let v=0;const base={};for(const j of s){if(!j)continue;let r=1;while(r<j.length&&j[r]===j[0])r++;v+=(j.length-r)*2;base[j[0]]=Math.max(base[j[0]]||0,r);for(let i=r;i<j.length-1;i++)if(j[i]!==j[i+1])v+=.3;v-=r*r*.12}const c={};for(const j of s)if(j)c[j[0]]=(c[j[0]]||0)+1;for(const k in c)v+=(c[k]-1)*1.2;return v}
function solve(s0,cap,W=120){let beam=[{s:s0,p:null,h:h(s0)}];if(won(s0,cap))return[];const seen=new Set([[...s0].sort().join()]);
 for(let d=0;d<220&&beam.length;d++){const nx=[];for(const n of beam){const s=n.s;for(let a=0;a<s.length;a++){const A=s[a];if(!A||fin(A,cap))continue;let e=0;for(let b=0;b<s.length;b++){if(a===b||s[b].length>=cap)continue;if(!s[b]){if(e||A.length===1)continue;e=1}
  const q=s.slice();q[b]+=A[A.length-1];q[a]=A.slice(0,-1);const k=[...q].sort().join();if(seen.has(k))continue;seen.add(k);const m={s:q,p:n,m:[a,b],h:h(q)};if(won(q,cap)){const r=[];for(let x=m;x.p;x=x.p)r.push(x.m);return r.reverse()}nx.push(m)}}}
  nx.sort((x,y)=>x.h-y.h);beam=nx.slice(0,W)}return null}
module.exports={uni,fin,won,solve};
