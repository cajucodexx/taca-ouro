// Regras do torneio (sem DOM): quadro, vencedores, repescagem
const uid=()=>(typeof crypto!=="undefined"&&crypto.randomUUID)?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2);
function mk(){const m=[];for(let i=1;i<=12;i++)m.push({id:"R"+i,r:0});for(let i=1;i<=8;i++)m.push({id:"O"+i,r:1});for(let i=1;i<=4;i++)m.push({id:"Q"+i,r:2});m.push({id:"S1",r:3},{id:"S2",r:3},{id:"T",r:4},{id:"F",r:4});return m.map(x=>({...x,a:null,b:null,sa:0,sb:0,st:"todo",pen:null,ev:[]}))}
// Quadro fixo até à final (V = vencedor, P = melhor derrotado n, L = derrotado)
const SRC={O1:["W:R1","W:R2"],O2:["W:R3","P:1"],O3:["W:R4","W:R5"],O4:["W:R6","P:2"],O5:["W:R7","W:R8"],O6:["W:R9","P:3"],O7:["W:R10","W:R11"],O8:["W:R12","P:4"],Q1:["W:O1","W:O2"],Q2:["W:O3","W:O4"],Q3:["W:O5","W:O6"],Q4:["W:O7","W:O8"],S1:["W:Q1","W:Q2"],S2:["W:Q3","W:Q4"],F:["W:S1","W:S2"],T:["L:S1","L:S2"]};
let S={teams:[],matches:mk()};
const M=id=>S.matches.find(m=>m.id==id),T=id=>S.teams.find(t=>t.id==id);
const win=m=>{if(m.st!="done")return null;if(m.sa!=m.sb)return m.sa>m.sb?"a":"b";return m.pen?(m.pen[0]>m.pen[1]?"a":"b"):null};
function rep(){const R=S.matches.filter(m=>m.r==0);if(!R.length||R.some(m=>m.st!="done"||!win(m)))return[];
 return R.map(m=>{const w=win(m),l=w=="a"?"b":"a";return{id:m[l],p:m.sa==m.sb?1:0,gf:m["s"+l],d:m["s"+l]-m["s"+w]}}).sort((x,y)=>y.p-x.p||y.gf-x.gf||y.d-x.d).slice(0,4).map(x=>x.id)}
function side(m,k){if(m[k])return m[k];const s=SRC[m.id];if(!s)return null;const[t,x]=s[k=="a"?0:1].split(":");if(t=="P")return rep()[x-1]||null;const q=M(x),w=win(q);return w?(t=="W"?q[w]:q[w=="a"?"b":"a"]):null}
const short=n=>{const p=n.trim().split(/\s+/);return p.length>1?p[0]+" "+p[p.length-1]:p[0]};
const far=tid=>Math.max(-1,...S.matches.filter(m=>m.st!="todo"&&(side(m,"a")==tid||side(m,"b")==tid)).map(m=>m.r));
