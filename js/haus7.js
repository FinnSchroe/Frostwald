// Tiere wandern von Feld zu Feld (nur zu Nachbarfeldern, so bleiben sie auch in verwinkelten Koppeln drinnen)
const KWK=new Map();
function kWalk(k,seed,t){const s=kSet(k),arr=[...s],T=6.5,o=hsh(seed,1)*T,i=Math.floor((t+o)/T),f=(t+o)/T-i,key=k.id+':'+seed;let w=KWK.get(key);
 if(!w||!s.has(w.a)||!s.has(w.b)||i<w.i||i>w.i+20){const st=arr[Math.floor(hsh(seed,i)*arr.length)];w={i,a:st,b:st}}
 while(w.i<i){w.i++;w.a=w.b;const x=tX(w.a),y=tY(w.a),nb=[[0,0],...NB].map(([a,b])=>[x+a,y+b]).filter(([u,v])=>inMap(u,v)&&s.has(ix(u,v)));const q=nb[Math.floor(hsh(seed*3+w.i,7)*nb.length)];w.b=ix(q[0],q[1])}
 KWK.set(key,w);const pt=(c,j)=>[tX(c)+.3+hsh(seed+j,3)*.4,tY(c)+.3+hsh(seed,j*5+1)*.4],A=pt(w.a,i-1),B=pt(w.b,i);
 let x=B[0],y=B[1],mv=false,ph=0;if(f<.45){const e=f/.45,sm=e*e*(3-2*e);x=A[0]+(B[0]-A[0])*sm;y=A[1]+(B[1]-A[1])*sm;mv=true;const a=W2(A[0],A[1]),b=W2(B[0],B[1]);ph=Math.hypot(b[0]-a[0],b[1]-a[1])*sm+i*7}const sx=((B[0]-A[0])-(B[1]-A[1]))*MIRV;return[x,y,sx>=0?1:-1,mv&&Math.hypot(B[0]-A[0],B[1]-A[1])>.05,ph]}
const kSeed=(k,j,F)=>k.id*31+j*7+F.id*13;
function kAnimals(k){const list=[];let farm=null;for(const f of S.b){if(!f.animals||!f.animals.length)continue;f.animals.forEach((a,j)=>{if(animOn(f,j)!==k.id)return;farm=farm||f;if(!(typeof inHerd==='function'&&inHerd(f,j))&&!kDriving(f,j))list.push([a,j,f])})}return{farm,list}}
{const o=drawKoppel;drawKoppel=function(c,b,cx,cy,t){if(!b||!built(b))return o(c,b,cx,cy,t)}}// gezeichnet wird in kObs
function kObs(ob,t,vis){const zz=animAsleep(),SN=SNO();for(const k of S.b){if(k.type!=='koppel'||!built(k))continue;const s=kSet(k);let on=false;for(const i of s)if(vis(tX(i)+.5,tY(i)+.5,40)){on=true;break}if(!on)continue;/* 6.68: ein sichtbares Feld reicht, nicht nur die Grundfläche */const E=kEdgesAll(k),g=kGate(k),GS=kGates(k);
  let mn=1e9;for(const i of s)mn=Math.min(mn,tX(i)+tY(i));
  if(!SN)ob.push([mn-1.2,()=>{ctx.beginPath();for(const i of s){const x=tX(i),y=tY(i),a=Pw(x,y),b=Pw(x+1,y),c2=Pw(x+1,y+1),d=Pw(x,y+1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c2[0],c2[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()}ctx.fillStyle='rgba(120,170,80,.25)';ctx.fill()}]);
  // 6.39 (Finn): Zaunstück neben einem Gebäude: vor dem Zaun stehende Gebäude immer danach, dahinter stehende immer davor zeichnen.
  // Ein breites Gebäude hat nur eine Tiefe (seine Mitte); ohne diese Klammer lag der Zaun an seiner Rückseite teils über der Wand.
  const kKey=e=>{let m=(e[0]+e[2])/2+(e[1]+e[3])/2-1;const front=e[6]+e[7]<e[4]+e[5],dx=e[1]===e[3]?1:0,dy=dx?0:1;
   for(const o of[0,-1,1]){const x=e[4]+dx*o,y=e[5]+dy*o;if(!inMap(x,y))continue;const id=OCC[ix(x,y)];if(!id||id===k.id)continue;const b=byId(id);if(!b||b.type==='koppel'||PLZ[ix(x,y)])continue;const bk=bKey(b);if(front)m=Math.min(m,bk-.05);else m=Math.max(m,bk+.05)}return m};
  // Jede Zaunkante in vier Stücke mit eigener Tiefe, Pfosten nur an den Feldecken. So liegt der Zaun weder über Leuten, die knapp davor stehen, noch über Tieren dahinter.
  const kCl=(e,v)=>{const front=e[6]+e[7]<e[4]+e[5],dx=e[1]===e[3]?1:0,dy=dx?0:1;for(const o of[0,-1,1]){const x=e[4]+dx*o,y=e[5]+dy*o;if(!inMap(x,y))continue;const id=OCC[ix(x,y)];if(!id||id===k.id)continue;const b=byId(id);if(!b||b.type==='koppel'||PLZ[ix(x,y)])continue;const bk=bKey(b);v=front?Math.min(v,bk-.05):Math.max(v,bk+.05)}return v};
  const posts=new Map();
  for(const e of E){if(GS.some(x=>kSame(x,e))){ob.push([kKey(e),()=>kGateDraw(k,e,t)]);continue}
   for(let q=0;q<4;q++){const a=[e[0]+(e[2]-e[0])*q/4,e[1]+(e[3]-e[1])*q/4],b2=[e[0]+(e[2]-e[0])*(q+1)/4,e[1]+(e[3]-e[1])*(q+1)/4];
    ob.push([kCl(e,(a[0]+b2[0])/2+(a[1]+b2[1])/2-1),()=>{tzRail(ctx,Pw(e[0],e[1]),Pw(e[2],e[3]),q/4,(q+1)/4,SN)}])}
   for(const c0 of[[e[0],e[1]],[e[2],e[3]]]){const kk=c0[0]+','+c0[1];if(!posts.has(kk))posts.set(kk,[c0,[]]);posts.get(kk)[1].push(e)}}
  for(const[c0,es]of posts.values()){let v=c0[0]+c0[1]-1;for(const e of es)v=kCl(e,v);ob.push([v+.01,()=>{tzPost(ctx,Pw(c0[0],c0[1]),SN)}])}
  const{list}=kAnimals(k),gi=g?kGateIn(g):[k.x+1.5,k.y+1];
  list.forEach(([a,j,F],n)=>{const D=DRV.get(F.id);let w=zz?[tX([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(k.id,n)*.4,tY([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(n,3)*.4,hsh(n,3)<.5?1:-1,false]:kWalk(k,kSeed(k,j,F),t*.9);
   // gerade angekommen: vom Tor aus auf die Weide verteilen
   const ar=D&&D.arr&&D.arr[k.id];if(ar&&!zz){const f=(t-ar)/5;if(f<1){const e2=f*f*(3-2*f),a0=W2(gi[0],gi[1]),a1=W2(w[0],w[1]);w=[gi[0]+(w[0]-gi[0])*e2,gi[1]+(w[1]-gi[1])*e2,w[2],true,Math.hypot(a1[0]-a0[0],a1[1]-a0[1])*e2]}}
   ob.push([w[0]+w[1]-1,()=>{const p=W2(w[0],w[1]);animal(ctx,a.t,p[0],p[1],.9,zz?0:w[3]&&w[4]!=null?w[4]*.075:t,j+k.id,w[2],w[3])}])})}}
// ---------- Austrieb und Heimtrieb ----------
// Morgens ab 7 Uhr holt der Bauer die Tiere am Hof ab und führt sie zum Tor, abends ab 18:30 holt er sie am Tor ab und bringt sie zurück.
// Geht der Bauer nicht mit (krank, keiner da), laufen die Tiere den Weg allein. Nach 1,3 Spielstunden ist der Trieb in jedem Fall vorbei.
const DRV=new Map();
const farmerOf=b=>S.p.find(p=>p.job===b.id&&!p.sick&&!p.retired&&!p.kid);
const kDriving=(farm,j)=>{const D=DRV.get(farm.id);return!!(D&&D.on&&D.gs.some(G=>!G.done&&G.ks.has(j)))};
function driveGroups(F,ph){const ps=pastures(F);if(!ps.length||!F.ent)return[];const out=[];
 // gleiche Aufteilung auf die Koppeln wie beim Zeichnen (pastPlan), getrieben werden nur Tiere, die nachts im Stall stehen und tags auf die Koppel passen
 const base=F.animals.map((a,j)=>[a,j]).filter(([a,j])=>!(typeof inHerd==='function'&&inHerd(F,j)));
 ps.forEach((k,pi)=>{const g=kGate(k);if(!g)return;const sel=base.filter(([a,j])=>!animOn(F,j,false)&&animOn(F,j,true)===k.id);if(!sel.length)return;
  const go=kGateOut(g),path=roamPath(F.ent,[g[4],g[5]],4000);if(!path)return;const P=[[F.ent[0]+.5,F.ent[1]+.5],...path.map(([x,y])=>[x+.5,y+.5])];
  out.push({k,ks:new Set(sel.map(x=>x[1])),an:sel,P:ph==='out'?P:[kGateIn(g),...P.slice().reverse()],gi:kGateIn(g),go,done:false,sh:null,t0:null,lead:pi===0,met:ph==='out'})});
 out.sort((a,b)=>b.an.length-a.an.length);out.forEach((G,i)=>G.lead=i===0);return out}
function pathAt(P,d){for(let i=1;i<P.length;i++){const s=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=s){const f=s?d/s:1;return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f,false]}d-=s}return[...P[P.length-1],true]}
function driveNow(F,g){if(SEA===0||!built(F)||F.dec||!(F.animals||[]).length||!F.ent)return null;const h=g%24;if(F.type==='schaefer'&&typeof herdNow==='function'&&herdNow(F,g))return null;
 if(h>=7&&h<8.3)return'out';if(h>=18.5&&h<19.8)return'in';return null}
let DRVT=0;
function driveUpd(t){const dt=clamp(t-DRVT,0,.25);DRVT=t;const g=gNow(),day=Math.floor(g/24);
 for(const F of S.b){if(!(F.animals||[]).length||!animTypes(F.type).length)continue;const ph=driveNow(F,g);let D=DRV.get(F.id);
  if(!ph){if(D&&D.on){D.on=false;D.gs=[]}continue}
  if(!D){D={on:false,gs:[],arr:{},key:''};DRV.set(F.id,D)}const key=ph+day;
  if(D.key!==key){D.key=key;D.on=true;D.ph=ph;D.gs=driveGroups(F,ph);D.ts=t;for(const G of D.gs)G.met=false}
  if(!D.on)continue;const fm=farmerOf(F),a=fm&&A.get(fm.id);
  for(const G of D.gs){if(G.done)continue;let anc,lead=false;
   const ag=G.lead&&a&&!a.hide&&typeof a.key==='string'&&a.key.slice(0,2)==='kd'&&a.key.endsWith('_'+F.id)?a:null;
   // Erst abholen: morgens warten die Tiere vor dem Hof, abends innen am Tor, bis der Bauer da ist (ohne Bauer gehen sie nach 25 s allein los)
   if(!G.met){const pick=ph==='out'?G.P[0]:G.go;anc=ph==='out'?G.P[0]:G.gi;
    if(ag&&Math.hypot(ag.x-pick[0],ag.y-pick[1])<1.4||!(G.lead&&fm)||!ag&&t-D.ts>25){G.met=true;G.t0=t}if(ph==='in'&&G.met)kOpen(G.k,2500)}
   if(anc==null){if(ag){anc=[ag.x,ag.y];lead=true}else{if(G.t0==null)G.t0=t;const q=pathAt(G.P,Math.max(0,t-G.t0)*1.1);anc=[q[0],q[1]];if(q[2])G.end=true}}
   if(!G.sh){const s0=G.an.map(([x,j],n)=>{if(ph==='in'){const w=kWalk(G.k,kSeed(G.k,j,F),t*.9);return{x:w[0],y:w[1],f:1,mv:false}}return{x:G.P[0][0]+(hsh(n,F.id)-.5)*.6,y:G.P[0][1]+(hsh(F.id,n)-.5)*.6,f:1,mv:false}});G.sh=s0}
   // Ankunft
   const tgt=ph==='out'?G.go:G.P[G.P.length-1],dEnd=Math.hypot(anc[0]-tgt[0],anc[1]-tgt[1]);
   if(ph==='out'&&dEnd<2.2)kOpen(G.k);
   if(dEnd<1.1&&(lead||G.end)||G.end&&ph==='in'){G.done=true;if(ph==='out'){D.arr[G.k.id]=t;kOpen(G.k,3500)}continue}
   const mvx=anc[0]-(G.lx==null?anc[0]:G.lx),mvy=anc[1]-(G.ly==null?anc[1]:G.ly),ml=Math.hypot(mvx,mvy);if(ml>.002){const k2=Math.min(1,ml*3);G.dx=(G.dx||0)+(mvx/ml-(G.dx||0))*k2*.5;G.dy=(G.dy||0)+(mvy/ml-(G.dy||0))*k2*.5;const n=Math.hypot(G.dx,G.dy)||1;G.dx/=n;G.dy/=n}G.lx=anc[0];G.ly=anc[1];
   // Laufen: die Tiere in Zweierreihen hinter dem Bauern. Warten: lose Gruppe um den Sammelpunkt
   const walk=G.met&&(G.dx!=null);G.sh.forEach((s,i)=>{let gx,gy;if(walk){const row=Math.floor(i/2)+1,side=(i%2?1:-1)*(.32+hsh(i,F.id)*.1);gx=anc[0]-G.dx*(.75*row)-G.dy*side;gy=anc[1]-G.dy*(.75*row)+G.dx*side}else{const ang=hsh(i,F.id*3)*6.283,rr=.35+hsh(F.id,i*5)*.55;gx=anc[0]+Math.cos(ang)*rr;gy=anc[1]+Math.sin(ang)*rr*.8}
    const dx=gx-s.x,dy=gy-s.y,d=Math.hypot(dx,dy);if(d>12){s.x=gx;s.y=gy;s.mv=false;return}if(d>.12){const st=Math.min(d,1.25*dt*(1+d*.4)),p0=W2(s.x,s.y);s.x+=dx/d*st;s.y+=dy/d*st;const p1=W2(s.x,s.y);s.pd=(s.pd||0)+Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);s.mv=true;const sx=(dx-dy)*MIRV;if(Math.abs(sx)>.02)s.f=sx>0?1:-1}else s.mv=false})}
  if(D.gs.every(G=>G.done))D.on=false}}
// Der Bauer geht mit: morgens vom Hof zum Tor, abends zum Tor und mit den Tieren zurück
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(p.kid||p.job==null)return r;const F=byId(p.job);if(!F||!(F.animals||[]).length)return r;const D=DRV.get(F.id);if(!D||!D.on||farmerOf(F)!==p)return r;
 const k=r&&typeof r.key==='string'?r.key:'';if(k!==''&&!/^(w\d|h\d|m\d|y\d|v\d|kd)/.test(k))return r;const G=D.gs.find(x=>x.lead&&!x.done);if(!G)return r;
 if(D.ph==='out')return{key:'kdo_'+F.id,tile:F.ent,roam:[G.go]};
 return G.met?{key:'kdi_'+F.id,tile:F.ent,roam:[G.P[G.P.length-1]]}:{key:'kdw_'+F.id,tile:F.ent,roam:[G.go]}}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{driveUpd(t);kObs(ob,t,vis);
  for(const[fid,D]of DRV){if(!D.on)continue;const F=byId(fid);if(!F)continue;for(const G of D.gs){if(G.done||!G.sh)continue;G.sh.forEach((s,i)=>{const A0=G.an[i];if(!A0||!vis(s.x,s.y,20))return;const c=W2(s.x,s.y);ob.push([s.x+s.y-.6,()=>animal(ctx,A0[0].t,c[0],c[1],.9,s.mv?(s.pd||0)*.075:t,A0[1]+F.id,s.f*MIRV,s.mv)])})}}
  if(mode==='kext'&&KXP){const k=byId(KXP.b);if(k){const s=kSet(k),ext=new Set((k.ext||[]).map(([x,y])=>ix(x,y)));ob.push([-1e9,()=>{const R=7;for(let y=k.y-R;y<k.y+2+R;y++)for(let x=k.x-R;x<k.x+3+R;x++){if(!inMap(x,y))continue;const i=ix(x,y),own=s.has(i),add=!own&&KXP.m==='f'&&!kCanAdd(k,x,y),del=own&&ext.has(i)&&KXP.m==='f';if(!own&&!add)continue;
    const a=W2(x,y),b=W2(x+1,y),c=W2(x+1,y+1),d=W2(x,y+1);pf(ctx,[a,b,c,d],del?'rgba(230,90,80,.42)':own?'rgba(120,220,120,.45)':`rgba(255,207,74,${.45+.2*Math.sin(t*5)})`,false)}
    if(KXP.m==='g'){const GS=kGates(k);for(const e of kEdgesAll(k)){const A0=W2(e[0],e[1]),B0=W2(e[2],e[3]),on=GS.some(x=>kSame(x,e));ctx.lineCap='round';ln(ctx,A0,B0,on?'rgba(255,207,74,.95)':'rgba(255,255,255,.55)',LW*(on?5:3))}}}])}}
 }catch(e){if(typeof fwErr==='function')fwErr(e,'koppel')}}}
// Koppel versetzen: zugekaufte Felder wandern mit. Felder, die am neuen Ort belegt, Weg, Wasser oder steil wären, oder nicht mehr an der Koppel hängen, fallen weg.
{const o=moveB;moveB=function(b,x,y,rot){if(b.type!=='koppel'||!(b.ext||[]).length)return o(b,x,y,rot);const dx=x-b.x,dy=y-b.y,d=DB(b);
 const base=new Set();for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)base.add(ix(x+i,y+j));
 let keep=b.ext.map(([ex,ey])=>[ex+dx,ey+dy]).filter(([ex,ey])=>{if(!inMap(ex,ey))return false;const k=ix(ex,ey);return!base.has(k)&&(!OCC[k]||OCC[k]===b.id)&&!ROAD[k]&&!PLZ[k]&&!TT[k]&&!ELEV[k]});
 const all=new Set([...base,...keep.map(([ex,ey])=>ix(ex,ey))]),seen=new Set(base),q=[...base];while(q.length){const c=q.pop();for(const[a,e]of NB){const nx=tX(c)+a,ny=tY(c)+e;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(all.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}
 keep=keep.filter(([ex,ey])=>seen.has(ix(ex,ey)));occupy(b,false);b.ext=keep.map(([ex,ey])=>[ex-dx,ey-dy]);occupy(b,true);const r=o(b,x,y,rot);KSC.delete(b.id);return r}}

// 6.34 (Finn): Koppelzäune sperren Fußgänger, nur durch die Tore. roamPath fragt fenceBlock(); dort kommen die Zaunkanten der Koppeln dazu.
let FBKK='',KFB=null,KFB0=null;const KGP=new Map();
let KFBT=-2;{const o=fenceBlock;fenceBlock=function(){const G=o();if(KFB&&KFBT===FBT&&G===KFB0)return KFB;KFBT=FBT;KFB0=G;const ks=S.b.filter(b=>b.type==='koppel'&&built(b));const key=FBK+'#'+netVer+'#'+ks.map(k=>k.id+'@'+k.x+','+k.y+'/'+(k.ext||[]).length+'/'+JSON.stringify(k.kgs||k.kg||0)).join(';');if(key===FBKK&&KFB)return KFB;FBKK=key;
 KFB=new Set(G);KGP.clear();for(const k of ks){const GS=kGates(k);for(const e of kEdgesAll(k)){if(!inMap(e[4],e[5]))continue;const a=ix(e[4],e[5]),b=ix(e[6],e[7]),p=Math.min(a,b)+'|'+Math.max(a,b);if(GS.some(g=>kSame(g,e)))KGP.set(p,[k,e]);else KFB.add(p)}}return KFB}}
{const o=gateTouch;gateTouch=function(ax,ay,bx,by){o(ax,ay,bx,by);if(!KGP.size||ax===bx&&ay===by)return;const t=(x0,y0,x1,y1)=>{const q=gKey(x0,y0,x1,y1),g=q&&KGP.get(q);if(g)kOpen(g[0],1100,g[1])};if(ax===bx||ay===by)t(ax,ay,bx,by);else{t(ax,ay,bx,ay);t(bx,ay,bx,by);t(ax,ay,ax,by);t(ax,by,bx,by)}}}

// ===== 6.34 (Finn): Dorfplatz gut erweitern =====
// Drei Werkzeuge: einzelne Felder antippen, eine Fläche aufziehen (zwei Ecken antippen, Vorschau, dann pflastern) und Felder wieder abgeben.
// Auch Wege und Fahrstraßen lassen sich zupflastern; der Platz zählt dann selbst als Fahrstraße (core.js RLV, rebuildNet nimmt PLZ schon als jede Stufe).
const plazaYard=k=>{if(typeof yardAt==='function'&&yardAt(k))return true;for(const o of S.b)if(o.fence&&(DB(o).kind==='house'||isCare(o))&&fenceTiles(o).tiles.has(k))return true;return false};
let PLX=null;const PLXMAX=200;
function plxArea(b,a,c){const x0=Math.min(a[0],c[0]),x1=Math.max(a[0],c[0]),y0=Math.min(a[1],c[1]),y1=Math.max(a[1],c[1]),cand=new Set(),bad=[];
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!inMap(x,y))continue;const k=ix(x,y);if(OCC[k]===b.id)continue;if(OCC[k]||TREE[k]||TT[k]||ELEV[k]||plazaYard(k)){bad.push(k);continue}cand.add(k)}
 // nur, was über die Fläche am Platz hängt
 const own=[...bTiles(b)].filter(([x,y])=>inMap(x,y)).map(([x,y])=>ix(x,y)),seen=new Set(),q=[];for(const k of own)for(const[a2,b2]of NB){const nx=tX(k)+a2,ny=tY(k)+b2;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(cand.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}
 while(q.length){const k=q.shift();for(const[a2,b2]of NB){const nx=tX(k)+a2,ny=tY(k)+b2;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(cand.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}
 const sel=[...seen].slice(0,PLXMAX),off=[...cand].filter(k=>!seen.has(k)).concat(bad);let cost=0;const n0=(b.ext||[]).length;sel.forEach((k,i)=>cost+=plazaExtCost(b,n0+i));return{sel,off,cost,cut:seen.size>PLXMAX}}
function plxBar(){const b=byId(roomB);if(!b||!PLX)return;$('mX').textContent=PLX.sel?'Abbrechen':'Fertig';const M=PLX.m,tb=(k,l)=>`<button class="btn ${M===k?'':'light'}" data-plxm="${k}">${l}</button>`;
 const head=`<span class="ltools">${tb('f','Feld')}${tb('a','Fläche')}${tb('d','Abgeben')}</span><b>Dorfplatz</b> · ${9+(b.ext||[]).length} Felder · Platz für ${plazaCap()} Leute`;
 if(M==='a'&&PLX.sel){const A=PLX.sel;showBar(head+`<span class="lt">${A.sel.length} ${A.sel.length===1?'Feld':'Felder'} pflastern für ${A.cost} Punkte.${A.off.length?' Rote Felder bleiben draußen (Haus, Baum, Wasser, Garten oder nicht am Platz).':''}${A.cut?` Höchstens ${PLXMAX} Felder auf einmal.`:''}</span>`,false,A.sel.length?'Pflastern':null);if(!A.sel.length)$('mOK').hidden=true;return}
 showBar(head+`<span class="lt">${M==='f'?`Gelbes Feld antippen: ${plazaExtCost(b)} Punkte. Wege und Straßen dürfen mit drunter, sie werden Teil des Platzes.`:M==='a'?(PLX.a?'Jetzt die gegenüberliegende Ecke antippen.':'Erste Ecke der Fläche antippen.'):'Feld am Rand des Platzes antippen: Es wird wieder ein Weg. Keine Erstattung.'}</span>`,false,null);$('mOK').hidden=true}
function plxTap(sx,sy){const b=byId(roomB);if(!b||!PLX)return;const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;
 if(PLX.m==='f'){if(plazaCanAdd(b,x,y)){if(!pay(plazaExtCost(b)))return;occupy(b,false);b.ext.push([x,y]);occupy(b,true);rebuildNet();const c=W2(x+.5,y+.5);puff(c[0],c[1],8);updHud();save();plxBar()}else toast('Nur freie Felder direkt am Platz (Wege gehen auch).');return}
 if(PLX.m==='a'){if(!PLX.a||PLX.sel){PLX.a=[x,y];PLX.sel=null;plxBar();return}PLX.sel=plxArea(b,PLX.a,[x,y]);PLX.c=[x,y];plxBar();return}
 const j=(b.ext||[]).findIndex(e=>e[0]===x&&e[1]===y);if(j<0){toast(OCC[ix(x,y)]===b.id?'Die Mitte des Platzes bleibt.':'Das gehört nicht zum Platz.');return}
 const rest=new Set(bTiles(b).filter(([u,v])=>!(u===x&&v===y)).map(([u,v])=>ix(u,v))),st=[...rest][0],seen=new Set([st]),q=[st];while(q.length){const c=q.pop();for(const[a2,b2]of NB){const nx=tX(c)+a2,ny=tY(c)+b2;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(rest.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}
 if(seen.size!==rest.size){toast('Dann wäre der Platz zweigeteilt.');return}occupy(b,false);b.ext.splice(j,1);occupy(b,true);const k=ix(x,y);ROAD[k]=1;rebuildNet();save();plxBar()}
function plxBuy(){const b=byId(roomB);if(!b||!PLX||!PLX.sel)return;const A=plxArea(b,PLX.a,PLX.c||PLX.a);if(!A.sel.length)return;if(!pay(A.cost))return;occupy(b,false);b.ext=b.ext||[];for(const k of A.sel)b.ext.push([tX(k),tY(k)]);occupy(b,true);rebuildNet();
 for(const k of A.sel.filter((x,i)=>i%4===0)){const c=W2(tX(k)+.5,tY(k)+.5);puff(c[0],c[1],5)}toast(`${A.sel.length} Felder gepflastert.`);PLX.a=null;PLX.sel=null;updHud();save();plxBar()}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-plxm]');if(x&&PLX){PLX.m=x.dataset.plxm;PLX.a=null;PLX.sel=null;plxBar()}});
{const ok0=$('mOK').onclick;$('mOK').onclick=e=>{if(mode==='plaza'&&PLX&&PLX.sel){plxBuy();return}return ok0(e)}}
{const o=endMode;endMode=function(){if(mode==='plaza'&&PLX&&(PLX.a||PLX.sel)){PLX.a=null;PLX.sel=null;plxBar();return}if(mode==='plaza')PLX=null;return o()}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);if(mode!=='plaza'||!PLX)return;const b=byId(roomB);if(!b)return;
 ob.push([-1e9,()=>{const q=(k,col)=>{const x=tX(k),y=tY(k);pf(ctx,[W2(x,y),W2(x+1,y),W2(x+1,y+1),W2(x,y+1)],col,false)};
  if(PLX.m==='a'&&PLX.sel){for(const k of PLX.sel.sel)q(k,`rgba(255,207,74,${.5+.15*Math.sin(t*5)})`);for(const k of PLX.sel.off)q(k,'rgba(230,90,80,.4)')}
  else if(PLX.m==='a'&&PLX.a){q(ix(PLX.a[0],PLX.a[1]),'rgba(255,207,74,.8)')}
  if(PLX.m==='d')for(const[x,y]of b.ext||[])if(inMap(x,y))q(ix(x,y),'rgba(230,90,80,.35)')}])}}

// ===== 6.35 (Finn): Auf dem Dorfplatz um alles herum, was dort steht =====
// Brunnen, Maibaum, Johannisfeuer, Schmuck, Karussell, Buden usw. (plazaLayout.occ) sind für Fußgänger und Fuhrwerke gesperrt.
// Marktstände sperren nur die Fuhrwerke: Fußgänger quetschen sich zwischen den Ständen durch. Ist der Markt voll, kommt kein Fuhrwerk mehr über den Platz.
let PZBK='',PZBV={ped:new Set(),cart:new Set()};
function plzBlock(){const pz=plazaB();if(!pz)return PZBV;let Lo;try{Lo=plazaLayout(pz)}catch(e){return PZBV}const k=PLC.k+'#'+netVer;if(k===PZBK)return PZBV;PZBK=k;
 const cx=pz.x+1.5,cy=pz.y+1.5,st=new Set();for(const[id,q]of Lo.pos)if(id.startsWith('st'))st.add(Math.floor(cx+q[0])+','+Math.floor(cy+q[1]));
 const ped=new Set(),cart=new Set();for(const kk of Lo.occ){const[x,y]=kk.split(',').map(Number);if(!inMap(x,y))continue;const i=ix(x,y);cart.add(i);if(!st.has(kk))ped.add(i)}PZBV={ped,cart};return PZBV}
const mktNSt=()=>{const pz=plazaB();if(!pz)return 0;try{let n=0;for(const id of plazaLayout(pz).pos.keys())if(id.startsWith('st'))n++;return n}catch(e){return 0}};
// Stände ohne Händler aus dem Dorf: dort verkauft jemand von auswärts
const TRDC=['#7a4b2e','#3e5a7a','#6a7a3e','#8a3a3a','#5a4a6a','#b07a3a'];
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{if(!(S.fest&&S.fest.id==='markttag'&&festActive()))return;const h=gNow()%24;if(h<7||h>=22)return;const sel=S.fest.sel||[],N=mktNSt();
  for(let i=sel.length;i<N;i++){const q=mktStallPos(i);if(!q||!vis(q[0],q[1],10))continue;const x=q[0],y=q[1]-.34,c=W2(x,y),f=hsh(i,77)<.5;
   ob.push([x+y-1,()=>person(ctx,{look:{c:TRDC[i%TRDC.length],h:f?'#c9b48a':'#2b2238',r:['#3a2a1f','#8a5a36','#c9a46a'][i%3],hs:i%3},sex:f?'f':'m',kid:false,id:9000+i},c[0],c[1],1,'work',t,false,0,false)])}}catch(e){}}}

// ===== 6.36 (Finn): Bürgermeister- und Ratswahl mit eigener Auswahlliste im Spiel-Stil statt Android-Auswahl, mit Namenssuche =====
let GOVDD=null;
function govPick(kind,label,cand){const op=GOVDD===kind,L=cand.slice().sort((a,b)=>pName(a)<pName(b)?-1:1);
 let h=`<div class="row"><button class="btn light" data-govdd="${kind}" style="flex:1;display:flex;justify-content:space-between;align-items:center"><span>${label}</span><span>${op?'▴':'▾'}</span></button></div>`;
 if(!op)return h;
 h+=`<div class="dd"><div class="ddh">${kind==='m'?'Wer soll das Dorf führen?':'Wer kommt in den Gemeinderat?'}</div><div style="padding:6px 8px;border-top:1px solid #eee3cf"><input id="govQ" type="search" autocomplete="off" placeholder="Namen suchen" style="width:100%;box-sizing:border-box;font:inherit;padding:7px 10px;border:2px solid #2b2238;border-radius:12px"></div><div style="max-height:320px;overflow:auto">`;
 h+=L.map(p=>`<button data-govsel="${kind}:${p.id}" data-n="${esc(pName(p).toLowerCase())}"><b>${esc(pName(p))}</b><span>${ageOf(p)} Jahre · ${esc(jobName(p))}</span></button>`).join('')+(L.length?'':'<p style="padding:8px 10px">Niemand verfügbar.</p>')+'</div></div>';return h}
for(const id of['pB','pcB'])$(id).addEventListener('click',e=>{const x=e.target.closest('[data-govdd]');if(x){GOVDD=GOVDD===x.dataset.govdd?null:x.dataset.govdd;rerender();setTimeout(()=>{const q=$('govQ');if(q){q.closest('.dd').scrollIntoView({block:'nearest',behavior:'smooth'});if(matchMedia('(pointer:fine)').matches)q.focus()}},30);return}
 const y=e.target.closest('[data-govsel]');if(y){const[k,v]=y.dataset.govsel.split(':');GOVDD=null;sideChange({target:{closest:s=>s==='[data-gov]'?{value:v,dataset:{gov:k}}:null}})}},true);
document.addEventListener('input',e=>{if(e.target.id!=='govQ')return;const q=e.target.value.trim().toLowerCase();const box=e.target.closest('.dd');if(!box)return;for(const b of box.querySelectorAll('[data-govsel]'))b.style.display=!q||b.dataset.n.includes(q)?'':'none'});

// 6.89 (Finn): Hofpause: vor der Tür noch nicht spielen, sondern gleich durchs Tor. Kommt man zu Fuß nicht hinein (Tor zugebaut), geht es durch die Hintertür in den Hof.
{const o=updAgents;updAgents=function(dt,g){o.apply(this,arguments);try{for(const[,a]of A){if(a.hide||typeof a.key!=='string'||!/^hp\d/.test(a.key)||a.path.length||a.rp||!a.goal||!a.goal.roam||!a.goal.roam.length)continue;const b=byId(+a.key.slice(2));if(!b||hofIn(b,Math.floor(a.x),Math.floor(a.y)))continue;
  a.anim=null;a.sp=null;if(a.rt>.8)a.rt=.8*rnd();const r=a.goal.roam[(rnd()*a.goal.roam.length)|0];if(!roamPath([Math.floor(a.x),Math.floor(a.y)],[Math.floor(r[0]),Math.floor(r[1])])){a.x=r[0];a.y=r[1];a.tx=Math.floor(r[0]);a.ty=Math.floor(r[1]);a.anim=a.goal.anim||null;a.rt=3+rnd()*6}}}catch(e){}}}
