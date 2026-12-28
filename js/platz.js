// ===== 6.51 (Finn): Dorfplatz neu gepflastert =====
// Wird nach den Wegen gezeichnet (Haken in render.js) und deckt damit die Wegenden auf dem Platz ab:
//  - ein Pflaster wie bei der Straße, Bordstein nur am Außenrand, weicher Rand mit Grasbüscheln wie bei den Wegen,
//  - Wege, die als Eingang an den Platz stoßen (plazaEnts), münden in einem Trichter aus Pflaster statt hineinzuragen,
//  - liegt ein Gebäude am Platz, reicht das Pflaster bis an die Hauswand (kein Grünstreifen vor der Tür).
// Geometrie in Weltkoordinaten (Path2D), zwischengespeichert, solange sich Platz, Wege und Gebäude nicht ändern.
const PZG={k:'',v:null};
const PZHW=[0,.16,.25,.43],PZW0=[0,.36,.42,.5];
function plazaGeoKey(){let h=netVer*7+S.b.length;for(const b of S.b){if(!DB(b).plaza&&!b.ent)continue;h=(h*31+b.x*7+b.y*13+(b.rot||0)+(b.ext?b.ext.length*5:0))|0}return h+'|'+MIRV}
function plazaGeo(){const k=plazaGeoKey();if(PZG.k===k)return PZG.v;PZG.k=k;
 const pzs=S.b.filter(b=>DB(b).plaza);if(!pzs.length){PZG.v=null;return null}
 const T=new Set(),own=new Map();for(const pz of pzs)for(const[x,y]of bTiles(pz))if(inMap(x,y)){T.add(ix(x,y));own.set(ix(x,y),pz)}
 const P=(x,y)=>W2(x,y),fill=new Path2D(),curb=new Path2D(),apr=new Set(),mouth=new Set();
 const E=typeof plazaEnts==='function'?plazaEnts():new Set();
 // Bauten am Platz: Pflaster bis an die Wand (Tiefe D ins Hausfeld, der Rest liegt unter dem Haus)
 const D=.62,aprons=[];
 for(const b of S.b){const d=DB(b);if(d.plaza||d.kind==='deco'||!inMap(b.x,b.y))continue;const mine=new Set(bTiles(b).map(([x,y])=>inMap(x,y)?ix(x,y):-1));
  for(const[x,y]of bTiles(b)){if(!inMap(x,y))continue;for(let n=0;n<4;n++){const[a,c]=NB[n],nx=x+a,ny=y+c;if(!inMap(nx,ny)||!T.has(ix(nx,ny)))continue;aprons.push([x,y,a,c,mine]);apr.add(ix(nx,ny)*4+NB.findIndex(q=>q[0]===-a&&q[1]===-c))}}}
 // Platzfelder
 for(const i of T){const x=tX(i),y=tY(i),A=P(x,y),B=P(x+1,y),C=P(x+1,y+1),Dd=P(x,y+1);fill.moveTo(...A);fill.lineTo(...B);fill.lineTo(...C);fill.lineTo(...Dd);fill.closePath()}
 // Trichter an den Wegmündungen
 const mouths=[];for(const e of E){const r=e>>2,kk=e&3,[a0,b0]=NB[kk],rx=tX(r),ry=tY(r),px=rx-a0,py=ry-b0;if(!inMap(px,py)||!T.has(ix(px,py))||BRIDGE[r])continue;mouths.push([rx,ry,-a0,-b0,ROAD[r]||1]);mouth.add(ix(px,py)*4+NB.findIndex(q=>q[0]===a0&&q[1]===b0))}
 const funnel=(rx,ry,a,b,L,path,edgeOnly)=>{const q=[-b,a],m=[rx+.5+a*.5,ry+.5+b*.5],hw=PZHW[L]||.2,w0=PZW0[L]||.4,Lf=.4,pt=(u,v)=>P(m[0]-a*u+q[0]*v,m[1]-b*u+q[1]*v);
  if(edgeOnly&&w0<.5){path.moveTo(...pt(0,.5));path.lineTo(...pt(0,w0));path.moveTo(...pt(0,-w0));path.lineTo(...pt(0,-.5))}
  const s0=pt(0,w0),c1=pt(.05,hw+.03),e1=pt(Lf,hw),e2=pt(Lf,-hw),c2=pt(.05,-hw-.03),s1=pt(0,-w0);
  path.moveTo(...s0);path.quadraticCurveTo(...c1,...e1);if(edgeOnly){path.moveTo(...e2)}else path.lineTo(...e2);path.quadraticCurveTo(...c2,...s1);if(!edgeOnly)path.closePath()};
 for(const[rx,ry,a,b,L]of mouths)funnel(rx,ry,a,b,L,fill,false);
 // Schürzen vor den Häusern
 const apath=new Path2D();for(const[x,y,a,c]of aprons){const q=[-c,a],m=[x+.5+a*.5,y+.5+c*.5],pt=(u,v)=>P(m[0]-a*u+q[0]*v,m[1]-c*u+q[1]*v);apath.moveTo(...pt(0,.5));apath.lineTo(...pt(D,.5));apath.lineTo(...pt(D,-.5));apath.lineTo(...pt(0,-.5));apath.closePath()}
 // Seitenkanten der Schürzen, wo die Reihe endet
 const aset=new Set(aprons.map(([x,y,a,c])=>x+','+y+','+a+','+c));
 for(const[x,y,a,c]of aprons){const q=[-c,a];for(const s of[1,-1]){const nx=x+q[0]*s,ny=y+q[1]*s;if(aset.has(nx+','+ny+','+a+','+c)||inMap(nx,ny)&&ROAD[ix(nx,ny)])continue;const m=[x+.5+a*.5,y+.5+c*.5],pt=u=>P(m[0]-a*u+q[0]*.5*s,m[1]-c*u+q[1]*.5*s);curb.moveTo(...pt(0));curb.lineTo(...pt(D*.85))}}
 // Außenkante des Platzes (ohne Mündungen und Schürzen), dazu die Trichterkanten
 const edge=new Path2D();for(const i of T){const x=tX(i),y=tY(i);for(let n=0;n<4;n++){const[a,c]=NB[n],nx=x+a,ny=y+c;if(inMap(nx,ny)&&T.has(ix(nx,ny)))continue;if(mouth.has(i*4+n)||apr.has(i*4+n))continue;
  const q=[-c,a],m=[x+.5+a*.5,y+.5+c*.5];edge.moveTo(...P(m[0]+q[0]*.5,m[1]+q[1]*.5));edge.lineTo(...P(m[0]-q[0]*.5,m[1]-q[1]*.5))}}
 curb.addPath(edge);const soft=new Path2D();soft.addPath(edge);for(const[rx,ry,a,b,L]of mouths)funnel(rx,ry,a,b,L,soft,true);
 // Rosette um den Brunnen des Grundplatzes
 const ros=pzs.map(pz=>W2(pz.x+1.5,pz.y+1.5));
 PZG.v={fill,apath,edge:soft,curb,ros,n:T.size};return PZG.v}
function plazaStonePat(sn){return cobblePat(sn?'#e4e6ea':'#d3cdc1',sn?'#d6d9df':'#c3bcae',sn?'#a9adb6':'#8f887d',7)}
function plazaOver(ctx,det,lo){const G=plazaGeo();if(!G)return;const sn=SNOWV>.5;
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 // weicher Rand: leichter Schatten und Grasbüschel, innen deckt das Pflaster ihn ab
 ctx.strokeStyle='rgba(70,60,35,.08)';ctx.lineWidth=16;ctx.stroke(G.edge);ctx.strokeStyle='rgba(70,60,35,.1)';ctx.lineWidth=8;ctx.stroke(G.edge);
 if(!lo&&typeof clumpPat==='function'){ctx.strokeStyle=clumpPat();ctx.lineWidth=9;ctx.stroke(G.edge)}
 const pat=lo?(sn?'#dfe2e7':'#cac3b7'):plazaStonePat(sn);ctx.fillStyle=pat;ctx.fill(G.fill);ctx.fill(G.apath);
 if(!lo){ctx.fillStyle='rgba(255,255,255,.07)';ctx.fill(G.fill)}
 // Rosette
 if(!lo)for(const c of G.ros){ctx.strokeStyle='rgba(110,98,84,.38)';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(c[0],c[1],HW*1.18,HH*1.18,0,0,6.283);ctx.stroke();ctx.strokeStyle=sn?'rgba(255,255,255,.6)':'rgba(236,230,218,.75)';ctx.lineWidth=2;ctx.stroke();
  ctx.strokeStyle='rgba(110,98,84,.28)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(c[0],c[1],HW*.62,HH*.62,0,0,6.283);ctx.stroke()}
 // Bordstein
 ctx.strokeStyle=sn?'rgba(120,130,150,.45)':'rgba(84,76,66,.45)';ctx.lineWidth=3.4;ctx.stroke(G.curb);ctx.strokeStyle=sn?'#eef2f8':'#dcd6ca';ctx.lineWidth=1.7;ctx.stroke(G.curb);
 // Schnee
 if(SNOWV>.05){ctx.fillStyle=`rgba(244,248,253,${(.62*Math.min(1,SNOWV)).toFixed(2)})`;ctx.fill(G.fill);ctx.fill(G.apath)}
 ctx.restore()}

// ===== 6.52 (Finn: bei Festen stehen die Leute oft alle auf einem Fleck) =====
// Vorher bekam jede Person per Zufall ein Platzfeld (plazaSpot), auf manchen Feldern standen dann vier, fünf Leute, andere blieben leer,
// und auf einem Feld standen alle auf derselben Schräglinie. Jetzt: Wer beim Fest auf dem Platz ist (festOverflow.on), bekommt der Reihe nach
// ein freies Feld (Felder einmal je Fest gemischt), erst wenn jedes Feld jemanden hat, kommt ein zweiter dazu, und auf einem Feld hat jeder
// einen eigenen Fleck (PZSUB). Bei Ostern, Laternenumzug und Zirkus & Co. (ef, mz, tp) bekommt jeder auf seinem Feld einen eigenen Fleck.
let PZFS={k:'',m:null};
const PZSUB=[[.27,.3],[.73,.3],[.28,.74],[.74,.72],[.5,.52]];
function pzFree(pz){let t=bTiles(pz).filter(([x,y])=>inMap(x,y));if(typeof plazaLayout==='function'){const bl=plazaLayout(pz).occ,t2=t.filter(([x,y])=>!bl.has(x+','+y));if(t2.length)t=t2}return t}
function pzFestSlots(pz,day){const F=typeof festOverflow==='function'?festOverflow(day):null,sd=(S.fest&&S.fest.until)|0,te=typeof tempActive==='function'&&tempActive();
 const k=[sd,day,pz.id,netVer,F?F.k:S.p.length,(S.decor||[]).length,te?te.id:''].join('|');if(PZFS.k===k)return PZFS.m;
 const T=pzFree(pz).map(t=>[t,hsh(t[0]*31+t[1],sd)]).sort((a,b)=>a[1]-b[1]).map(q=>q[0]),m=new Map();
 if(T.length){const ids=(F?[...F.on]:S.p.map(p=>p.id)).map(id=>[id,hsh(id,sd*3+1)]).sort((a,b)=>a[1]-b[1]).map(q=>q[0]);
  ids.forEach((id,r)=>{const t=T[r%T.length],o=PZSUB[Math.floor(r/T.length)%PZSUB.length];m.set(id,{tile:t,pt:[t[0]+o[0]+(hsh(id,7)-.5)*.12,t[1]+o[1]+(hsh(id,8)-.5)*.12]})})}
 PZFS={k,m};return m}
function pzSub(id,t,salt){const o=PZSUB[Math.floor(hsh(id,salt)*4)];return[t[0]+o[0]+(hsh(id,salt+1)-.5)*.12,t[1]+o[1]+(hsh(id,salt+2)-.5)*.12]}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(r&&!r.hide&&typeof r.key==='string'&&r.tile){
  if(r.key.startsWith('fest')){const pz=plazaB();if(pz){const s=pzFestSlots(pz,Math.floor(g/24)).get(p.id);if(s)return Object.assign({},r,{key:'fest'+s.tile,tile:s.tile,roam:[s.pt],exact:1})}}
  else if(!r.roam&&/^(ef|mz|tp)/.test(r.key)&&PLZ[ix(r.tile[0],r.tile[1])])return Object.assign({},r,{roam:[pzSub(p.id,r.tile,Math.floor(g/24)+5)],exact:1})}}catch(e){}return r}}
