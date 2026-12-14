// Gera supabase/seed.sql a partir de js/core.js + js/seed.js:  node tools/gerar-seed.js
const fs=require("fs"),vm=require("vm"),path=require("path");
const R=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const ctx=vm.createContext({console,Date,Math});
vm.runInContext(R("js/core.js")+"\n"+R("js/seed.js")+"\nglobalThis.X=seedData();",ctx);
const X=ctx.X,now=Date.now();
const q=v=>v==null?"null":typeof v=="number"||typeof v=="boolean"?String(v):"'"+String(v).replace(/'/g,"''")+"'";
const ins=(t,cols,rows)=>rows.length?`insert into ${t} (${cols}) values\n`+rows.map(r=>"  ("+r.join(",")+")").join(",\n")+";":"";
const o=["-- Dados de demonstração (gerado por tools/gerar-seed.js). Apaga tudo antes de inserir.","truncate events, matches, player_private, players, teams cascade;"];
o.push(ins("teams","id,name,course,ord",X.teams.map((t,i)=>[q(t.id),q(t.name),q(t.course),i])));
const P=[];X.teams.forEach(t=>t.players.forEach((p,j)=>P.push([t,p,j])));
o.push(ins("players","id,team_id,name,gk,ord",P.map(([t,p,j])=>[q(p.id),q(t.id),q(p.n),p.gk,j])));
o.push(ins("player_private","player_id,matricula",P.map(([t,p])=>[q(p.id),q(p.m)])));
o.push(ins("matches","id,round,a,b,sa,sb,st,pen_a,pen_b,t0",X.matches.map(m=>[q(m.id),m.r,q(m.a),q(m.b),m.sa,m.sb,q(m.st),m.pen?m.pen[0]:"null",m.pen?m.pen[1]:"null",m.st=="live"?`(extract(epoch from now())*1000)::bigint-${now-m.t0}`:(m.t0||"null")])));
const E=[];X.matches.forEach(m=>m.ev.forEach((e,i)=>E.push([q(e.id),q(m.id),q(e.p),q(e.k),e.min,i])));
o.push(ins("events","id,match_id,player_id,side,minute,ord",E));
fs.writeFileSync(path.join(__dirname,"..","supabase","seed.sql"),o.filter(Boolean).join("\n\n")+"\n");
console.log("seed.sql:",X.teams.length,"equipas,",P.length,"jogadores,",E.length,"golos");
