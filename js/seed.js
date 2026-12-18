// Dados de demonstração: 24 turmas, jogadores, sorteio e resultados (1.ª ronda completa, oitavos em curso)
function seedData(){
 let x=20261209;const rnd=()=>(x=(x*1664525+1013904223)%4294967296)/4294967296,ri=n=>Math.floor(rnd()*n);
 const F=["Ana","Bruno","Carla","Dinis","Elsa","Fábio","Gina","Hélder","Inês","João","Kátia","Luís","Mário","Nádia","Osvaldo","Paula"],Li=["Silva","Santos","Pereira","Neto","Costa","Lopes","Gomes","Fernandes","Bento","Cardoso","Domingos"],C=["Eng. Informática","Eng. Civil","Eng. Electrónica","Gestão","Eng. Petróleos","Arquitectura"];
 const N=["CTB M1","CTB M2","CTB1 M3","ECN M1","ECN M2","ECON M1","ECON M2","Electro M1","Electro M2","Electro M3","EMC M1","EMC M2","EINF M1","EINF M2","EPI M1","EPI M2","EPT1 M1","EPT1 M2","EQ M1","EQM M2","Geo M1","GEMP M1","GEMP M2","GEMP M3"];const teams=[];for(let i=0;i<N.length;i++){const t={id:"t"+(i+1),name:N[i],course:"",players:[]};for(let j=0;j<9+i%6;j++)t.players.push({id:t.id+"p"+j,n:F[(i*3+j)%F.length]+" "+Li[(i+j*2)%Li.length],m:"2026"+String(i*20+j+1).padStart(4,"0"),gk:j==0});teams.push(t)}
 S={teams,matches:mk()};
 const ids=teams.map(t=>t.id);for(let i=ids.length-1;i>0;i--){const j=ri(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
 S.matches.filter(m=>m.r==0).forEach((m,i)=>{m.a=ids[2*i];m.b=ids[2*i+1]});
 const play=(m,st)=>{const A=T(side(m,"a")),B=T(side(m,"b")),live=st=="live";let sa=live?1+ri(2):ri(4),sb=live?ri(2):ri(4);
  m.sa=sa;m.sb=sb;m.st=st;m.t0=Date.now()-(live?5+ri(4):60+ri(120))*60000;
  const goals=(t,n,k)=>{const f=t.players.filter(p=>!p.gk);for(let i=0;i<n;i++)m.ev.push({id:uid(),t:"g",p:f[ri(f.length)].id,k,min:1+ri(live?4:17)})};
  goals(A,sa,"a");goals(B,sb,"b");m.ev.sort((p,q)=>p.min-q.min);
  if(!live&&sa==sb)m.pen=ri(2)?[3,2]:[2,3]};
 for(let i=1;i<=12;i++)play(M("R"+i),"done");
 play(M("O1"),"done");play(M("O2"),"done");play(M("O3"),"live");
 return S}
