function roomPlaces(b,hr,it,shown,g){const pos=b[IK()[1]]||{},P=sl=>pos[sl]||DEFPOS[sl],tp=P('tisch');
 const TC=it.tisch?tableChairs(b,it):{seats:[],stand:[]},seats=TC.seats;
 const sofa=[];if(it.sitz){const sp=P('sitz');sofa.push([sp[0]+.45,sp[1]+.45,'sit'],[sp[0]+.45,sp[1]+1.25,'sit'])}for(const k of Object.keys(it))if(k.startsWith('sitz#')){const q=pos[k];if(q)sofa.push([q[0]+.45,q[1]+.55,'sit'])}if(it.ofen){const op=P('ofen');sofa.push([op[0]+1,op[1]+.9,'sit'])}
 const hp=herdHere(b)?P('herd'):null,cook=hp?[[hp[0]+.1,hp[1]+.95,'chat'],[hp[0]+.75,hp[1]+1.1,'chat']]:it.ofen?[[P('ofen')[0]+.9,P('ofen')[1]+.6,'chat']]:[];
 const spl=it.spiel?P('spiel'):null,TS=it.spiel&&ITEM[it.spiel]&&ITEM[it.spiel].s,rug=[...(spl?[[spl[0]+.2,spl[1]-.55,'play','toy:'+(TS||'G')],[spl[0]+.95,spl[1]-.35,'play','toy:'+(TS||'G')]]:[]),[tp[0]+.5,tp[1]+1.7,'play'],[tp[0]+1.5,tp[1]+1.55,'play'],[tp[0]+1,tp[1]+2.2,'play'],[tp[0]-.3,tp[1]+2,'play']];
 const stand=[[3.3,1.5,null],[4.5,2.4,null],[1.7,4.6,null],[3.6,4.9,null],[5,4,null],[2.4,1.6,null]];
 const bx=typeof BEDX!=='undefined'&&BEDX<90?Math.max(2.4,BEDX-.55):4.4,L={eat:[...seats,...TC.stand],sit:[...sofa,...seats],cook:[...cook],help:[...cook.slice(1),...seats],play:[...rug],care:[...rug.map(r=>[r[0]+.5,r[1]-.2,'chat'])],stand:[...stand],klo:[[1.05,4.75,null],[1.5,5.05,null],[1.9,5.2,null]],tobed:[[bx,1.7,null],[bx,2.6,null],[bx,3.5,null],[bx,4.4,null],[bx-.5,2.1,null],[bx-.5,3,null]]};
 const out=new Map(),used=new Set();const take=(list,fb)=>{for(const s of list){const kk=s[0].toFixed(2)+','+s[1].toFixed(2);if(!used.has(kk)){used.add(kk);return s}}return fb?take(fb):null};
 // Erst die Erwachsenen (Gäste zuerst), dann Jugendliche, dann Kinder: Wer keinen Stuhl bekommt, steht
 const rk=p=>(p.kid?(isTeen(p)?2:3):0)+(p.home===b.id?.5:0);for(const p of[...shown].sort((x,y)=>rk(x)-rk(y)||x.id-y.id)){const ac=homeAct(p,g).a;const s=take(L[ac]||L.stand,L.stand)||[2.5+out.size*.4,3.5,null];out.set(p.id,s)}
 // Abends Karten am Tisch: mit Besuch öfter, sonst manchmal mit Partner oder Familie
 if(hr>=19&&hr<21.7&&it.tisch){const sk=new Set(seats.map(q=>q[0].toFixed(2)+','+q[1].toFixed(2))),at=shown.filter(p=>!p.kid&&!isTeen(p)&&(()=>{const q=out.get(p.id);return q&&sk.has(q[0].toFixed(2)+','+q[1].toFixed(2))})());
  const guest=shown.some(p=>p.home!==b.id),d=Math.floor((g==null?gNow():g)/24);if(at.length>=2&&hsh(b.id*7+3,d)<(guest?.6:.3))for(const p of at){const q=out.get(p.id);out.set(p.id,[q[0],q[1],q[2]==='sitb'?'cardsb':q[2]==='sitbx'?'cardsbx':'cards'])}}
 return out}

// ---------- Wetter: Regen und Schneesturm treiben die Leute nach drinnen ----------
let BWB=-1,BWV=false;
function badWx(g){const blk=Math.floor(g/3);if(blk===BWB)return BWV;BWB=blk;const w=weather(g);BWV=w.rain>.3||w.storm>.3;return BWV}

// ---------- Gartenzaun: umfasst nur den eigenen Garten, weicht anderen Häusern und ihren Gärten aus ----------
const FENCEP=30;const FCACHE=new Map();
const rectDist=(b,x,y)=>{const d=DB(b),dx=Math.max(b.x-x,0,x-(b.x+d.w-1)),dy=Math.max(b.y-y,0,y-(b.y+d.h-1));return Math.hypot(dx,dy)};
function fenceTiles(h){const pv=typeof YPL!=='undefined'&&YPL&&YPL.fence&&YPL.h===h.id,ft=pv&&YPL.ft||h.ft,fg=pv?YPL.fg:h.fg;
 const set=ft?null:autoFenceSet(h),k=(ft?'c'+ft.join(','):'a'+[...set].join(','))+'|'+(fg||[]).join(';')+':'+netVer+':'+S.b.length+(h.ent||'');const c=FCACHE.get('c'+h.id);if(c&&c.k===k)return c.v;
 const dd=DB(h),inF=(x,y)=>x>=h.x&&x<h.x+dd.w&&y>=h.y&&y<h.y+dd.h,byDoor=i=>{if(!h.ent||DB(h).kind!=='house')return false;const x=tX(i),y=tY(i);return Math.abs(x-h.ent[0])+Math.abs(y-h.ent[1])===1&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>inF(x+a,y+b))};
 const base=set||new Set(ft.filter(i=>!OCC[i]&&!ROAD[i]&&!PLZ[i]&&!TT[i]&&!ELEV[i])),cut=new Set([...base].filter(i=>!byDoor(i)));
 const v=fenceEdges(h,fenceMain(h,cut.size?cut:base),fg);FCACHE.set('c'+h.id,{k,v});return v}
// Ein Garten pro Haus: nur das größte zusammenhängende, begehbare Stück bekommt einen Zaun
function fenceMain(h,set){if(set.size<2)return set;const seen=new Set(),comps=[];
 for(const i of set){if(seen.has(i))continue;const c=[i],q=[i];seen.add(i);while(q.length){const j=q.pop(),x=tX(j),y=tY(j);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(set.has(n)&&!seen.has(n)){seen.add(n);c.push(n);q.push(n)}}}comps.push(c)}
 if(comps.length<2)return set;const t=h.ent||[h.x,h.y],dist=c=>Math.min(...c.map(i=>Math.abs(tX(i)-t[0])+Math.abs(tY(i)-t[1])));
 comps.sort((a,b)=>b.length-a.length||dist(a)-dist(b));return new Set(comps[0])}
const ekey=e=>e.join(',');
function fenceEdges(h,set,fg){const d=DB(h),inFoot=(x,y)=>x>=h.x&&x<h.x+d.w&&y>=h.y&&y<h.y+d.h;
 const inR=(x,y)=>inFoot(x,y)||inMap(x,y)&&set.has(ix(x,y)),edges=[];
 for(const i of set){const x=tX(i),y=tY(i);if(!inR(x,y-1))edges.push([x,y,x+1,y]);if(!inR(x,y+1))edges.push([x,y+1,x+1,y+1]);if(!inR(x-1,y))edges.push([x,y,x,y+1]);if(!inR(x+1,y))edges.push([x+1,y,x+1,y+1])}
 const ks=new Set(edges.map(ekey));let gk=new Set((fg||[]).filter(k=>ks.has(k)));
 if(!gk.size&&edges.length){let g=0,bd=1e9;const t=h.ent||[h.x+d.w/2,h.y+d.h];edges.forEach((e,j)=>{const mx=(e[0]+e[2])/2,my=(e[1]+e[3])/2,dd=Math.hypot(mx-(t[0]+.5),my-(t[1]+.5));if(dd<bd){bd=dd;g=j}});gk=new Set([ekey(edges[g])])}
 const gates=edges.filter(e=>gk.has(ekey(e)));
 // Zaunenden am Haus bis an die Hauswand führen (das Haus steht etwas eingerückt auf seinen Feldern)
 const deg=new Map(),dk=(x,y)=>x+','+y;for(const e of edges){deg.set(dk(e[0],e[1]),(deg.get(dk(e[0],e[1]))||0)+1);deg.set(dk(e[2],e[3]),(deg.get(dk(e[2],e[3]))||0)+1)}
 const stubs=[],I=.3;for(const[k,n]of deg){if(n%2===0)continue;const[x,y]=k.split(',').map(Number);if(x<h.x||x>h.x+d.w||y<h.y||y>h.y+d.h)continue;if(x>h.x&&x<h.x+d.w&&y>h.y&&y<h.y+d.h)continue;
  stubs.push([x,y,clamp(x,h.x+I,h.x+d.w-I),clamp(y,h.y+I,h.y+d.h-I)])}
 return{tiles:set,edges:edges.filter(e=>!gk.has(ekey(e))),gates,gate:gates[0]||null,stubs}}
function fenceCand(h,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const d=DB(h);if(x>=h.x&&x<h.x+d.w&&y>=h.y&&y<h.y+d.h)return'Das ist das Haus.';if(rectDist(h,x,y)>(isCare(h)?4:3))return isCare(h)?'Höchstens vier Felder vom Gebäude entfernt.':'Höchstens drei Felder vom Haus entfernt.';const i=ix(x,y);
 if(OCC[i])return'Hier steht ein Gebäude.';if(ROAD[i]||PLZ[i])return'Nicht über den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';const ya=yardAt(i);if(ya&&ya.h!==h)return'Das gehört zum Nachbargarten.';
 for(const o of S.b)if(o!==h&&o.fence&&(DB(o).kind==='house'||isCare(o))&&fenceTiles(o).tiles.has(i))return'Das gehört zum Nachbargarten.';return''}
const w2tf=(wx,wy)=>{wx*=MIRV;return[(wx/HW+wy/HH)/2,(wy/HH-wx/HW)/2]};
function gateTap(h,sx,sy){const[fx,fy]=w2tf(...s2w(sx,sy)),F=fenceTiles(h);let best=null,bd=.55;
 for(const e of[...F.edges,...F.gates]){const px=clamp(fx,Math.min(e[0],e[2]),Math.max(e[0],e[2])),py=clamp(fy,Math.min(e[1],e[3]),Math.max(e[1],e[3])),dd=Math.hypot(fx-px,fy-py);if(dd<bd){bd=dd;best=e}}
 if(!best){toast('Tippe direkt auf ein Zaunstück.');return}const k=ekey(best),g=F.gates.map(ekey);
 if(g.includes(k)){if(g.length<=1){toast('Ein Tor muss bleiben, sonst kommt niemand in den Garten.');return}YPL.fg=g.filter(x=>x!==k)}else YPL.fg=[...g,k];gardenBar()}
function fenceTap(sx,sy){if(!YPL||!YPL.fence)return;const h=byId(YPL.h),[x,y]=w2t(...s2w(sx,sy));if(!h||!inMap(x,y))return;if(YPL.fm==='g'){gateTap(h,sx,sy);return}const i=ix(x,y),a=YPL.ft||[],k=a.indexOf(i);
 if(k>=0){a.splice(k,1)}else{const e=fenceCand(h,x,y);if(e){toast(e);return}a.push(i)}YPL.ft=a.slice();gardenBar()}
let FBK='',FENCEB=new Set(),FBT=-1;
const ePair=e=>{let a,b;if(e[1]===e[3]){a=inMap(e[0],e[1]-1)?ix(e[0],e[1]-1):-1;b=inMap(e[0],e[1])?ix(e[0],e[1]):-1}else{a=inMap(e[0]-1,e[1])?ix(e[0]-1,e[1]):-1;b=inMap(e[0],e[1])?ix(e[0],e[1]):-1}return a>=0&&b>=0?Math.min(a,b)+'|'+Math.max(a,b):null};
let GATEB=new Set();const GOPEN=new Map(),GANG=new Map();
function fenceBlock(){const tq=Math.floor(performance.now()/200);if(tq===FBT)return FENCEB;FBT=tq;const fs=S.b.filter(b=>b.fence&&(DB(b).kind==='house'||isCare(b))&&built(b)),k=netVer+':'+S.b.length+':'+fs.map(b=>b.id+'/'+(b.ft?b.ft.join('.'):'a')+'/'+(b.fg||[]).join(';')).join(',');if(k===FBK)return FENCEB;FBK=k;FENCEB=new Set();GATEB=new Set();
 for(const h of fs){const F=fenceTiles(h);for(const e of F.edges){const p=ePair(e);if(p)FENCEB.add(p)}for(const e of F.gates){const p=ePair(e);if(p)GATEB.add(p)}}return FENCEB}
// Tore: wer durchgeht, öffnet sie kurz; danach fallen sie wieder zu
const gKey=(ax,ay,bx,by)=>{if(!inMap(ax,ay)||!inMap(bx,by))return null;const a=ix(ax,ay),b=ix(bx,by);return Math.min(a,b)+'|'+Math.max(a,b)};
function gateTouch(ax,ay,bx,by){if(ax===bx&&ay===by)return;fenceBlock();if(!GATEB.size)return;const now=performance.now(),k=(x0,y0,x1,y1)=>{const q=gKey(x0,y0,x1,y1);if(q&&GATEB.has(q))GOPEN.set(q,now+900)};
 if(ax===bx||ay===by)k(ax,ay,bx,by);else{k(ax,ay,bx,ay);k(bx,ay,bx,by);k(ax,ay,ax,by);k(ax,by,bx,by)}}
const gateIsOpen=q=>(GOPEN.get(q)||0)>performance.now();
function autoFence(h){return fenceEdges(h,autoFenceSet(h),null)}
function autoFenceSet(h){if(isCare(h))return new Set((h.pt||[]).filter(i=>!OCC[i]&&!ROAD[i]&&!PLZ[i]&&!TT[i]&&!ELEV[i]));const k=h.id+':'+S.b.length+':'+netVer+':'+S.b.reduce((s,b)=>s+(b.yard?b.yard.length:0),0);const c=FCACHE.get(h.id);if(c&&c.k===k)return c.v;
 const d=DB(h),R=2,hs=S.b.filter(b=>DB(b).kind==='house'&&b!==h),own=new Set((h.yard||[]).map(y=>ix(y.x,y.y))),set=new Set();
 const inFoot=(x,y)=>x>=h.x&&x<h.x+d.w&&y>=h.y&&y<h.y+d.h;
 const ok=(x,y)=>{if(!inMap(x,y)||inFoot(x,y))return false;const i=ix(x,y);if(own.has(i))return true;if(OCC[i]||ROAD[i]||TT[i]||ELEV[i]||PLZ[i]||hofTaken(i,h.id,true))return false;const ya=yardAt(i);if(ya&&ya.h!==h)return false;
  const md=rectDist(h,x,y);for(const b of hs){const od=rectDist(b,x,y);if(od<md||od===md&&b.id<h.id)return false;for(const y2 of b.yard||[])if(Math.abs(y2.x-x)+Math.abs(y2.y-y)<=1)return false}return md<=R};
 // vom Haus aus zusammenhängend
 const q=[];for(let x=h.x-1;x<=h.x+d.w;x++)for(let y=h.y-1;y<=h.y+d.h;y++)if(!inFoot(x,y)&&ok(x,y)){const i=ix(x,y);if(!set.has(i)){set.add(i);q.push([x,y])}}
 while(q.length){const[x,y]=q.shift();for(const[a,b2]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b2,i=inMap(nx,ny)?ix(nx,ny):-1;if(i<0||set.has(i)||!ok(nx,ny))continue;set.add(i);q.push([nx,ny])}}
 // Kanten zwischen Garten und draußen; ein Tor zur Straße bleibt offen
 FCACHE.set(h.id,{k,v:set});return set}
// Tiefe: Zaunstück nach seiner Mitte, in derselben Rechnung wie Bäume, Gartendinge und Leute (Feldecke x+y bzw. Position − 1). Vorher lag der Wert fast eine Reihe zu weit vorn, dann lief der Zaun über Bäume und Klohäuschen davor.
function fenceObs(ob,vis){if(typeof YPL!=='undefined'&&YPL&&YPL.fence){const h=byId(YPL.h);if(h){const F=fenceTiles(h),d=DB(h);ob.push([-1e9,()=>{for(let y=h.y-3;y<h.y+d.h+3;y++)for(let x=h.x-3;x<h.x+d.w+3;x++){if(!inMap(x,y))continue;const i=ix(x,y),inG=F.tiles.has(i),cut=!inG&&(YPL.ft||[]).includes(i);if(!inG&&!cut&&fenceCand(h,x,y))continue;const s=W2(x,y);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(s[0]+HW*MIRV,s[1]+HH);ctx.lineTo(s[0],s[1]+2*HH);ctx.lineTo(s[0]-HW*MIRV,s[1]+HH);ctx.closePath();ctx.fillStyle=inG?'rgba(120,220,120,.38)':cut?'rgba(230,90,80,.36)':'rgba(255,255,255,.14)';ctx.fill()}}])}}
 // 5.94: Holz-Lattenzaun, geschlossen. Die Latten zeigen nach außen: Wer von innen draufschaut, sieht die Rückseite mit den Querlatten davor.
const FWD0=['#d6a66d','#cf9d63','#dcae77','#c99860','#d3a46b'],FIN='#b8875a',FRAIL='#9d6a3c',FPOST='#8a5a34';
function fenceRun(a,b,t0,t1,n,H,SN,inside,seed,hf){const P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],A=P(t0),B=P(t1),dx=(B[0]-A[0])/n,dy=(B[1]-A[1])/n,w=.47;
 const rails=()=>{ctx.lineCap='butt';for(const z of[2.6,7.2]){ln(ctx,[A[0],A[1]-z],[B[0],B[1]-z],OUT,LW*2.3);ln(ctx,[A[0],A[1]-z],[B[0],B[1]-z],FRAIL,LW*1.3)}};
 if(!inside)rails();
 // In wenigen Pfaden gezeichnet (zwei Holztöne im Wechsel), damit viele Zäune flüssig bleiben
 const pk=[new Path2D(),new Path2D()],ln2=new Path2D(),sn=SN?new Path2D():null;
 for(let k=0;k<n;k++){const t=k+.5,cx=A[0]+dx*t,cy=A[1]+dy*t,x0=cx-dx*w,y0=cy-dy*w,x1=cx+dx*w,y1=cy+dy*w,hk=hf?hf((k+.5)/n):H+(((seed*7+k)*37)%9-4)*.1,Q=pk[(seed+k)&1];
  Q.moveTo(x0,y0+.4);Q.lineTo(x1,y1+.4);Q.lineTo(x1,y1-hk);Q.lineTo(cx,cy-hk-2.4);Q.lineTo(x0,y0-hk);Q.closePath();
  const gx=cx+(x1-cx)*.4,gy=cy+(y1-cy)*.4;ln2.moveTo(gx,gy-1.5);ln2.lineTo(gx,gy-hk*.6);
  if(sn){sn.moveTo(x0,y0-hk+.5);sn.lineTo(cx,cy-hk-2.9);sn.lineTo(x1,y1-hk+.5);sn.closePath()}}
 ctx.fillStyle=inside?FIN:FWD0[0];ctx.fill(pk[0]);ctx.fillStyle=inside?'#b0805a':FWD0[2];ctx.fill(pk[1]);ctx.strokeStyle=OUT;ctx.lineWidth=LW*.75;ctx.stroke(pk[0]);ctx.stroke(pk[1]);
 ctx.strokeStyle='rgba(90,50,20,.25)';ctx.lineWidth=LW*.45;ctx.stroke(ln2);if(sn){ctx.fillStyle='#fbfdff';ctx.fill(sn)}
 if(inside)rails()}
const fPost=(p,h,SN,ball)=>{const w=1.6;if(ball){el(ctx,p[0],p[1]-h-2.6,2.3,2,'#9a6a40');ctx.strokeStyle=OUT;ctx.lineWidth=LW*.8;ctx.beginPath();ctx.ellipse(p[0],p[1]-h-2.6,2.3,2,0,0,7);ctx.stroke()}ctx.beginPath();ctx.moveTo(p[0]-w,p[1]+.6);ctx.lineTo(p[0]+w,p[1]+.6);ctx.lineTo(p[0]+w,p[1]-h);ctx.lineTo(p[0],p[1]-h-1.6);ctx.lineTo(p[0]-w,p[1]-h);ctx.closePath();ctx.fillStyle=FPOST;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=LW*.9;ctx.stroke();if(SN){ctx.fillStyle='#fbfdff';ctx.fillRect(p[0]-w,p[1]-h-1.4,2*w,1.4)}};
function picket(a,b,n,H,SN,inside,seed){fenceRun(a,b,0,1,n,H,SN,!!inside,seed||1)}
for(const h of S.b){const pv=YPL&&YPL.fence&&YPL.h===h.id;if(!(h.fence||pv)||DB(h).kind!=='house'&&!isCare(h)||!built(h))continue;if(!vis(h.x+1,h.y+1,140))continue;const F=fenceTiles(h),SN=SNO(),d=DB(h);
  const inRg=(x,y)=>x>=h.x&&x<h.x+d.w&&y>=h.y&&y<h.y+d.h||inMap(x,y)&&F.tiles.has(ix(x,y));
  // Vorne liegt das Feld mit größerem x bzw. y: Ist dort der Garten, sieht man den Zaun von innen
  const ins=e=>inRg(e[0],e[1]);
  {const V=new Map();for(const e of[...F.edges,...F.gates]){V.set(e[0]+','+e[1],[e[0],e[1]]);V.set(e[2]+','+e[3],[e[2],e[3]])}for(const[vx,vy]of V.values()){const pp=W2(vx,vy);ob.push([vx+vy-.98,()=>{if(pv){ctx.save();ctx.globalAlpha=.65}fPost(pp,11.5,SN);if(pv)ctx.restore()}])}}
  for(const e of F.edges){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=(e[0]+e[1]+e[2]+e[3])/2-1;ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.65}
   fenceRun(a,b,.06,.94,6,9.4,SN,ins(e),e[0]*31+e[1]*7+e[2]);if(pv)ctx.restore()}])}
  // Stummel zum Haus: gleiche Seite wie das Zaunstück, das er fortsetzt (5.97)
  const stubIns=e=>{const dx=e[2]-e[0],dy=e[3]-e[1];let best=null,bv=-1;for(const f of F.edges){let ox,oy;if(f[0]===e[0]&&f[1]===e[1]){ox=f[0]-f[2];oy=f[1]-f[3]}else if(f[2]===e[0]&&f[3]===e[1]){ox=f[2]-f[0];oy=f[3]-f[1]}else continue;const v=Math.abs(ox*dx+oy*dy);if(v>bv){bv=v;best=f}}return best?ins(best):false};
  for(const e of F.stubs||[]){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=e[2]+e[3]-1.2;ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.65}fenceRun(a,b,.08,1,Math.max(1,Math.round(Math.hypot(e[2]-e[0],e[3]-e[1])*6)),9.4,SN,stubIns(e),e[0]*17+e[1]);if(pv)ctx.restore()}])}
  // Tor: nur die Mitte des Zaunstücks (Leute gehen genau dort durch), links und rechts geht der Zaun weiter
  // 5.98: Tor einmal je Bild fortschreiben; der Flügel bekommt eine eigene Tiefe nach seiner Mitte, und welche Seite man sieht, folgt seiner Drehung
  for(const e of F.gates){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=(e[0]+e[1]+e[2]+e[3])/2-.95,pk=ePair(e)||ekey(e);
   const now=performance.now(),g=GANG.get(pk)||{v:0,t:now},tgt=gateIsOpen(pk)?1:0,dt=Math.min(100,Math.max(0,now-g.t));g.v=tgt>g.v?Math.min(1,g.v+dt/450):tgt<g.v?Math.max(0,g.v-dt/650):g.v;g.t=now;GANG.set(pk,g);
   const hz=e[1]===e[3],dir=hz?[1,0]:[0,1],inG=hz?(inMap(e[0],e[1]-1)&&F.tiles.has(ix(e[0],e[1]-1))?-1:1):(inMap(e[0]-1,e[1])&&F.tiles.has(ix(e[0]-1,e[1]))?-1:1),per=hz?[0,inG]:[inG,0],iv=ins(e);
   const ev=g.v*g.v*(3-2*g.v),th=ev*Math.PI/2*.85,T0=.27,T1=.73,L=T1-T0,hx=e[0]+dir[0]*T0,hy=e[1]+dir[1]*T0,u=[dir[0]*Math.cos(th)+per[0]*Math.sin(th),dir[1]*Math.cos(th)+per[1]*Math.sin(th)],qt=[hx+u[0]*L,hy+u[1]*L],H0=W2(hx,hy),q=W2(qt[0],qt[1]),G1=W2(e[0]+dir[0]*T1,e[1]+dir[1]*T1);
   // Außenseite zeigt anfangs von der Gartenseite weg (−per) und dreht mit dem Flügel; sie ist zu sehen, wenn sie nach vorn (größeres x+y) zeigt
   const no=[-per[0]*Math.cos(th)+dir[0]*Math.sin(th),-per[1]*Math.cos(th)+dir[1]*Math.sin(th)],inside=th<.01?iv:!(no[0]+no[1]>0),lk=hx+hy+(u[0]+u[1])*L/2-1+.01;
   ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.75}
    fenceRun(a,b,.06,T0-.03,2,9.4,SN,iv,e[0]*31+e[1]*7);fPost(H0,12.5,SN,1);fPost(G1,12.5,SN,1);fenceRun(G1,b,.06,.94,2,9.4,SN,iv,e[0]*31+e[1]*7+5);
    if(typeof YPL!=='undefined'&&YPL&&YPL.fence&&YPL.fm==='g'&&pv){ctx.beginPath();ctx.arc((a[0]+b[0])/2,(a[1]+b[1])/2-7,9,0,7);ctx.strokeStyle='#ffcf4a';ctx.lineWidth=2;ctx.stroke()}if(pv)ctx.restore()}]);
   // Torflügel: gleich hohe Latten, Querlatten und Strebe auf der Innenseite
   ob.push([th<.01?key-.002:lk,()=>{if(pv){ctx.save();ctx.globalAlpha=.75}fenceRun(H0,q,.04,.96,4,8.6,SN,inside,e[0]*5+e[1],t=>6.6+5.2*Math.pow(2*t-1,2));const lt=[H0[0]+(q[0]-H0[0])*.88,H0[1]+(q[1]-H0[1])*.88-5];el(ctx,lt[0],lt[1],1.1,1.1,'#3a3640');if(inside){ln(ctx,[H0[0],H0[1]-2.6],[q[0],q[1]-7.2],OUT,LW*2.1);ln(ctx,[H0[0],H0[1]-2.6],[q[0],q[1]-7.2],FRAIL,LW*1.1)}if(pv)ctx.restore()}])}}}

// ---------- Kindergarten und Schule: so lange wie der Arbeitstag der Eltern, Bringen und Abholen ----------
const workStart=p=>jobHrs(p)[0],workEnd=p=>jobHrs(p)[1];
function instOf(k){if(!CKG.has(k.id)&&!CSC.has(k.id))return null;const b=byId(CAREB.get(k.id));return b&&b.ent?b:null}
// Kindergarten und Schule haben feste Zeiten. Fängt die Arbeit früher an, kommt das Kind mit in den Betrieb und wird zur Öffnung gebracht; endet sie später, wird es zur Schließung abgeholt und kommt wieder mit.
const KGO=7,KGC=17;
function instWin(k,g){const dow=Math.floor(g/24)%7;if(dow>=5||!k.kid||k.sick||ageFr(k,g)>=CAREMAX||closedOn(k,dow))return null;{const hh=holG(g);if(hh&&hh.off)return null}const inst=instOf(k);if(!inst)return null;const home=byId(k.home);if(!home)return null;
 const ad=aptMem(home,k.apt||0).filter(q=>!q.kid&&!isTeen(q)&&!q.sick);if(!ad.length)return{inst,s:7.8,e:16.5,bring:null,pick:null};
 // Kind einer Betreuungskraft: kommt mit ihr und geht mit ihr nach Hause
 if(CSTAFFP.has(k.id)){const t=CSTAFFP.get(k.id);if(t&&!t.sick&&ad.includes(t)){const[a0,e0]=jobHrs(t);return{inst,s:Math.max(5,a0-.4),e:e0,bring:t,pick:t}}}
 const wk=ad.filter(q=>worksOn(q,dow,CARE)),idle=ad.filter(q=>!wk.includes(q));if(!wk.length){const fr=ad[0],of=hsh(k.fam||k.id,Math.floor(g/24)*7+3);return{inst,s:7.6+of*.7,e:12.6+of*2.6,bring:fr,pick:fr}}
 const H=q=>jobHrs(q),st=Math.min(...wk.map(q=>H(q)[0])),en=Math.min(...wk.map(q=>H(q)[1]));let bring,s,early=null,pick,e,late=null;
 // Versatz je Familie und Tag (Finn, 5.80): nicht alle Eltern kommen in derselben Minute
 const of=hsh(k.fam||k.id,Math.floor(g/24)*7+3);
 if(idle.length){bring=idle[0];s=Math.max(KGO,st-.4-of*.5)}
 else{const lt=wk.filter(q=>H(q)[0]-.4>=KGO).sort((a,b)=>H(a)[0]-H(b)[0]);if(lt.length){bring=lt[0];s=Math.max(KGO,H(bring)[0]-.4-of*.3)}else{bring=[...wk].sort((a,b)=>H(b)[0]-H(a)[0])[0];s=KGO;early=[H(bring)[0]-.1,KGO]}}
 if(idle.length){pick=idle[0];e=Math.max(13.5,Math.min(KGC-.3,en)-of*1.4)}
 else{const ok=wk.filter(q=>H(q)[1]<=KGC).sort((a,b)=>H(a)[1]-H(b)[1]);if(ok.length){pick=ok[0];e=Math.min(KGC-.1,H(pick)[1]+of*.3)}else{pick=[...wk].sort((a,b)=>H(a)[1]-H(b)[1])[0];e=KGC-.35-of*.6;late=[e+PKW,H(pick)[1]]}}
 return{inst,s,e,bring,pick,early,late}}
