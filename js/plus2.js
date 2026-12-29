function gateBlk(e,set){const a=e[1]===e[3]?[e[0],e[1]-1]:[e[0]-1,e[1]],o=inMap(...a)&&set.has(ix(...a))?[e[0],e[1]]:a;if(!inMap(...o))return true;const i=ix(...o);return!!(OCC[i]&&!PLZ[i]||TT[i]&&!BRIDGE[i]||ELEV[i]||TREE[i])}
function fenceEdges(h,set,fg){const d=DB(h),inFoot=(x,y)=>x>=h.x&&x<h.x+d.w&&y>=h.y&&y<h.y+d.h;
 const inR=(x,y)=>inFoot(x,y)||inMap(x,y)&&set.has(ix(x,y)),edges=[];
 for(const i of set){const x=tX(i),y=tY(i);if(!inR(x,y-1))edges.push([x,y,x+1,y]);if(!inR(x,y+1))edges.push([x,y+1,x+1,y+1]);if(!inR(x-1,y))edges.push([x,y,x,y+1]);if(!inR(x+1,y))edges.push([x+1,y,x+1,y+1])}
 const ks=new Set(edges.map(ekey));let gk=new Set((fg||[]).filter(k=>ks.has(k)));
 if(!gk.size&&edges.length){let g=0,bd=1e9;const t=h.ent||[h.x+d.w/2,h.y+d.h];edges.forEach((e,j)=>{const mx=(e[0]+e[2])/2,my=(e[1]+e[3])/2,dd=Math.hypot(mx-(t[0]+.5),my-(t[1]+.5))+(gateBlk(e,set)?50:0);if(dd<bd){bd=dd;g=j}});gk=new Set([ekey(edges[g])])}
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
const FWD0=['#d6a66d','#cf9d63','#dcae77','#c99860','#d3a46b'],FIN='#b8875a',FRAIL='#9d6a3c',FPOST='#8a5a34';
const FCTX=ctx;// Zäune an Gewerben zeichnen auch ins Baumenü-Bild (c), Gärten ins Dorf
function fenceRun(a,b,t0,t1,n,H,SN,inside,seed,hf,c){const ctx=c||FCTX,P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],A=P(t0),B=P(t1),dx=(B[0]-A[0])/n,dy=(B[1]-A[1])/n,w=.47;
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
const fPost=(p,h,SN,ball,c)=>{const ctx=c||FCTX,w=1.6;if(ball){el(ctx,p[0],p[1]-h-2.6,2.3,2,'#9a6a40');ctx.strokeStyle=OUT;ctx.lineWidth=LW*.8;ctx.beginPath();ctx.ellipse(p[0],p[1]-h-2.6,2.3,2,0,0,7);ctx.stroke()}ctx.beginPath();ctx.moveTo(p[0]-w,p[1]+.6);ctx.lineTo(p[0]+w,p[1]+.6);ctx.lineTo(p[0]+w,p[1]-h);ctx.lineTo(p[0],p[1]-h-1.6);ctx.lineTo(p[0]-w,p[1]-h);ctx.closePath();ctx.fillStyle=FPOST;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=LW*.9;ctx.stroke();if(SN){ctx.fillStyle='#fbfdff';ctx.fillRect(p[0]-w,p[1]-h-1.4,2*w,1.4)}};
function picket(a,b,n,H,SN,inside,seed){fenceRun(a,b,0,1,n,H,SN,!!inside,seed||1)}
function fenceObs(ob,vis){if(typeof YPL!=='undefined'&&YPL&&YPL.fence){const h=byId(YPL.h);if(h){const F=fenceTiles(h),d=DB(h);ob.push([-1e9,()=>{for(let y=h.y-3;y<h.y+d.h+3;y++)for(let x=h.x-3;x<h.x+d.w+3;x++){if(!inMap(x,y))continue;const i=ix(x,y),inG=F.tiles.has(i),cut=!inG&&(YPL.ft||[]).includes(i);if(!inG&&!cut&&fenceCand(h,x,y))continue;const s=W2(x,y);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(s[0]+HW*MIRV,s[1]+HH);ctx.lineTo(s[0],s[1]+2*HH);ctx.lineTo(s[0]-HW*MIRV,s[1]+HH);ctx.closePath();ctx.fillStyle=inG?'rgba(120,220,120,.38)':cut?'rgba(230,90,80,.36)':'rgba(255,255,255,.14)';ctx.fill()}}])}}
 // 5.94: Holz-Lattenzaun, geschlossen. Die Latten zeigen nach außen: Wer von innen draufschaut, sieht die Rückseite mit den Querlatten davor.
for(const h of S.b){const pv=YPL&&YPL.fence&&YPL.h===h.id;if(!(h.fence||pv)||DB(h).kind!=='house'&&!isCare(h)||!built(h))continue;const F=fenceTiles(h);if(!vis(h.x+1,h.y+1,140)&&![...F.tiles].some(i=>vis(tX(i),tY(i),40)))continue;const SN=SNO(),d=DB(h);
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
// Kind: 0 = unterwegs mit dem Elternteil hin, 1 = drin, 2 = wartet auf Abholung; davor oder danach evtl. mit im Betrieb
// Bringen und Abholen (Finn, 5.80): Das Kind wartet drinnen, bis das Elternteil an der Tür ist. Dann kurz zusammen an der Tür, danach gehen beide gleich los.
const PICKT=new Map(),PKW=.6;
const pkDone=(id,day,h,dt)=>{const t=PICKT.get(id);return!!(t&&t.d===day&&h-t.t>=dt)};
const atKey=(q,key)=>{const a=q&&A.get(q.id);return!!(a&&a.key===key&&!a.path.length)};
function kidInst(p,g){const W=instWin(p,g);if(!W)return null;const h=g%24,day=Math.floor(g/24),i=W.inst,kin=i.type==='schule'?'s':'kg'+i.id,inside={key:kin,tile:i.ent,hide:true};
 if(W.early&&h>=W.early[0]-1.5&&h<W.early[1]){const jb=byId(W.bring.job),ab=A.get(W.bring.id),ka=A.get(p.id),e0=PICKT.get('e'+p.id);if(jb&&jb.ent){if(e0&&e0.d===day||h>=W.early[0]+.3)return{key:'kj'+jb.id,tile:jb.ent,hide:true};if(ab&&ab.key==='w'+jb.id&&!ab.hide&&(!ka||Math.hypot(ab.x-ka.x,ab.y-ka.y)<4)){PICKT.set('e'+p.id,{d:day,t:h});return{key:'kj'+jb.id,tile:jb.ent,hide:true}}}}
 if(h>=W.s&&h<W.s+.4){if(!W.bring)return inside;const bk='br'+i.id;if(pkDone('b'+p.id,day,h,.06))return inside;
  if(atKey(W.bring,bk)&&atKey(p,bk)){const t=PICKT.get('b'+p.id);if(!t||t.d!==day)PICKT.set('b'+p.id,{d:day,t:h})}return{key:bk,tile:i.ent,hide:i.type==='kindergarten',anim:null}}
 if(h>=W.s+.4&&h<W.e)return inside;
 if(h>=W.e&&h<W.e+PKW){if(!W.pick)return null;const ak='ab'+i.id,t=PICKT.get('a'+p.id);
  const kgI=i.type==='kindergarten';if(t&&t.d===day){if(h-t.t<(kgI?.08:.05))return{key:ak,tile:i.ent,hide:kgI,anim:'chat'};if(W.late){const jb=byId(W.pick.job);if(jb&&jb.ent)return{key:'kj'+jb.id,tile:jb.ent,hide:true}}return null}
  if(atKey(W.pick,ak)){PICKT.set('a'+p.id,{d:day,t:h});return{key:ak,tile:i.ent,hide:kgI,anim:'chat'}}return inside}
 if(W.late&&h>=W.late[0]&&h<W.late[1]){const jb=byId(W.pick.job);if(jb&&jb.ent)return{key:'kj'+jb.id,tile:jb.ent,hide:true}}
 return null}
// Zeiten, in denen jemand kurz von der Arbeit weg ist, um Kinder zu bringen oder abzuholen
function awayOf(p,d){const out=[],home=byId(p.home);if(!home||!p.job)return out;const g=d*24+12;for(const k of aptMem(home,p.apt||0)){if(!k.kid)continue;const W=instWin(k,g);if(!W)continue;if(W.bring===p&&W.early)out.push([W.s-.15,W.s+.45]);if(W.pick===p&&W.late)out.push([W.e-.15,W.e+.45])}return out}
// Elternteil: bringt morgens vor der Arbeit, holt nach der Arbeit ab
function parentInst(p,g){if(p.kid||isTeen(p))return null;const home=byId(p.home);if(!home)return null;const h=g%24;
 const day=Math.floor(g/24);for(const k of aptMem(home,p.apt||0)){if(!k.kid)continue;const W=instWin(k,g);if(!W)continue;const kgI=W.inst.type==='kindergarten';if(W.bring===p&&h>=W.s&&h<W.s+.4&&!pkDone('b'+k.id,day,h,.06))return{key:'br'+W.inst.id,tile:W.inst.ent,hide:kgI,anim:'chat'};if(W.pick===p&&h>=W.e&&h<W.e+PKW&&!pkDone('a'+k.id,day,h,kgI?.08:.05))return{key:'ab'+W.inst.id,tile:W.inst.ent,hide:kgI,anim:'chat'}}return null}

// ===================== Kindergarten und Schule: Gruppen, Hof, Pausen =====================
const HOFN={kindergarten:8,schule:12};
// Felder, die schon zu einem Garten oder Hof gehören
function hofTaken(i,self,careOnly){for(const o of S.b){if(o.id===self)continue;if(isCare(o)){if(hofTiles(o).includes(i))return true}else if(!careOnly&&o.fence&&DB(o).kind==='house'&&fenceTiles(o).tiles.has(i))return true}return false}
// Hof suchen: zusammenhängend ums Gebäude, lieber hinten als vorne am Eingang
function hofCalc(type,x,y,rot,ent,self,avoid){const d=DT(type,rot||0),N=HOFN[type],inF=(a,b)=>a>=x&&a<x+d.w&&b>=y&&b<y+d.h,cx=x+d.w/2,cy=y+d.h/2;
 const ev=ent?[ent[0]+.5-cx,ent[1]+.5-cy]:[0,1],el2=Math.hypot(ev[0],ev[1])||1;
 const ok=(a,b)=>{if(!inMap(a,b)||inF(a,b))return false;const i=ix(a,b);if(OCC[i]&&OCC[i]!==self||ROAD[i]||PLZ[i]||TT[i]||ELEV[i]||BRIDGE[i])return false;if(ent&&a===ent[0]&&b===ent[1])return false;if(avoid&&avoid.has(i))return false;if(yardAt(i)&&yardAt(i).h.id!==self)return false;return!hofTaken(i,self)};
 const sc=(a,b)=>{const rd=Math.max(0,x-a-1,a-(x+d.w),y-b-1,b-(y+d.h));const f=((a+.5-cx)*ev[0]+(b+.5-cy)*ev[1])/el2;return rd*1.2+Math.max(0,f)*.9+hsh(a*3+1,b*7+2)*.05};
 // Startfelder rund ums Gebäude, das beste zuerst; von dort zusammenhängend wachsen
 const seeds=[];for(let j=-1;j<=d.h;j++)for(let i2=-1;i2<=d.w;i2++){const a=x+i2,b=y+j;if((i2===-1||i2===d.w)!==(j===-1||j===d.h)&&ok(a,b))seeds.push([sc(a,b),a,b])}seeds.sort((p,q)=>p[0]-q[0]);
 let best=[];for(const s0 of seeds.slice(0,8)){const seen=new Set([ix(s0[1],s0[2])]),open=[s0],out=[];
  while(open.length&&out.length<N){open.sort((p,q)=>p[0]-q[0]);const[,a,b]=open.shift();out.push(ix(a,b));for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1]]){const na=a+da,nb=b+db;if(!inMap(na,nb))continue;const ni=ix(na,nb);if(seen.has(ni))continue;seen.add(ni);if(ok(na,nb)&&Math.max(0,x-na-1,na-(x+d.w),y-nb-1,nb-(y+d.h))<=3)open.push([sc(na,nb),na,nb])}}
  if(out.length>best.length)best=out;if(best.length>=N)break}return best}
function hofSet(b){if(!b.pt)return;for(const i of b.pt)TREE[i]=0;b.fence=true;b.ft=null;if(typeof FBT!=='undefined')FBT=-1}
const hofTiles=b=>b.ft?b.ft:(b.pt||[]);
// 6.89 (Finn): nur Felder innerhalb des gezeichneten Zauns, nicht alle gespeicherten Hoffelder (abgeschnittene oder bebaute liegen draußen)
const hofIn=(b,x,y)=>inMap(x,y)&&fenceTiles(b).tiles.has(ix(x,y));
function hofSpots(b){const s=[];for(const y of b.yard||[])if(YARD[y.t]&&!YARD[y.t].hide&&hofIn(b,y.x,y.y))s.push([y.x+.5,y.y+.65]);for(const i of fenceTiles(b).tiles)if(!yardAt(i))s.push([tX(i)+.5,tY(i)+.5]);return s}
// Gruppen: careSplit (more.js). Kranke Kraft: ihr Raum bleibt zu (sick)
function careGroups(b){return careSplit(b)}
// Pausen im Hof (an Werktagen, nicht bei Regen oder Sturm)
const PLAYW={kindergarten:[[10,11],[14.5,15.5]],schule:[[10,10.35],[12.2,12.7]]};
function inPlay(b,g){const h=g%24,dow=Math.floor(g/24)%7;if(dow>=5||!b||!b.ent||!isCare(b)||badWx(g))return false;{const w=weather(g);if(w.rain>.03||w.storm>.1)return false}return PLAYW[b.type].some(([a,e])=>h>=a&&h<e)&&fenceTiles(b).tiles.size>0}
{const o=kidTarget;kidTarget=function(p,g,home){const r=o(p,g,home);if(r&&r.hide&&(r.key==='s'||String(r.key).startsWith('kg'))){const b=byId(CAREB.get(p.id));if(b&&inPlay(b,g)&&(b.pt||b.ft))return{key:'hp'+b.id,tile:b.ent,anim:'play',roam:hofSpots(b)}}return r}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(r&&r.hide&&(r.key==='s'||String(r.key).startsWith('kg'))&&CAREB.has(p.id)){const b=byId(CAREB.get(p.id));if(b&&inPlay(b,g)&&(b.pt||b.ft))return{key:'hp'+b.id,tile:b.ent,anim:'play',roam:hofSpots(b)}}
 if(r&&r.hide&&typeof r.key==='string'&&r.key[0]==='w'){const b=byId(+r.key.slice(1));if(isCare(b)&&inPlay(b,g)&&(b.pt||b.ft)&&S.p.some(k=>CAREB.get(k.id)===b.id))return{key:'hp'+b.id,tile:b.ent,anim:'chat',roam:hofSpots(b)}}return r}}
// Versetzen: Hof neu suchen, Spielgeräte außerhalb fallen weg
{const o=moveB;moveB=function(b,x,y,rot){o(b,x,y,rot);if(isCare(b)){b.pt=hofCalc(b.type,b.x,b.y,b.rot,b.ent,b.id);b.yard=(b.yard||[]).filter(q=>b.pt.includes(ix(q.x,q.y)));b.fg=null;hofSet(b)}}}
// 6.84 (Finn): b.pt (Hof) und b.ft (angepasster Zaun) sind gespeicherte Feldnummern (ix). Wächst die Karte, bekommen alle Felder neue Nummern.
// Vorher blieben die alten stehen: Der Hofzaun verschwand am Gebäude und stand mitten im Wald, auch nach dem Neuladen.
function hofRemap(ox,oy,ow){const m=i=>ix(i%ow+ox,Math.floor(i/ow)+oy);for(const b of S.b)for(const k of['pt','ft'])if(b[k])b[k]=b[k].map(m);FCACHE.clear();FBK='';FBT=-1}
// Alte Spielstände reparieren: die Kartengröße suchen, mit der die Nummern wieder rund ums Gebäude liegen (Karten wachsen in Schritten von 12)
const hofNear=(b,x,y)=>{const d=DB(b);return Math.max(b.x-x,x-(b.x+d.w-1),b.y-y,y-(b.y+d.h-1))<=4&&!(x>=b.x&&x<b.x+d.w&&y>=b.y&&y<b.y+d.h)};
function hofFind(b,L){const xs=new Set([GX0]),ys=new Set([GY0]),ws=new Set([GW]);for(let v=0;v>GX0;v-=12)xs.add(v);for(let v=0;v>GY0;v-=12)ys.add(v);for(let v=N;v<GW;v+=12)ws.add(v);
 let best=[],top=0;for(const w of ws)for(const x0 of xs)for(const y0 of ys){const r=[];for(const i of L){const x=i%w+x0,y=Math.floor(i/w)+y0;if(hofNear(b,x,y)&&inMap(x,y))r.push(ix(x,y))}if(r.length>top){top=r.length;best=r}}return best}
// Erst alle Nummern umrechnen, dann prüfen: Sonst belegen noch falsche Nummern eines anderen Hofs Felder, die in Wahrheit frei sind (6.92)
function hofRenum(b){const care=isCare(b);if(!care&&DB(b).kind!=='house')return false;if(!care&&b.fence&&b.ft&&!b.ft.length)b.ft=null;let ch=false;
 for(const k of['pt','ft'])if(b[k]&&b[k].some(i=>!(i>=0&&i<GW*GH)||!hofNear(b,tX(i),tY(i)))){const n=b[k].length,r=hofFind(b,b[k]);b[k]=r.length>=Math.max(2,n*.6)?r:null;ch=true}return ch}
// Inzwischen bebaute oder vergebene Felder fallen weg; reicht der Hof dann nicht mehr, wird er ergänzt oder neu gesucht, aber nie gegen einen kleineren getauscht.
function hofRepair(b){const care=isCare(b);
 const free=i=>!OCC[i]&&!ROAD[i]&&!PLZ[i]&&!TT[i]&&!ELEV[i]&&!S.b.some(o=>o!==b&&o.fence&&fenceTiles(o).tiles.has(i));
 if(!care){if(b.ft){b.ft=b.ft.filter(free);if(!b.ft.length)b.ft=null}return}
 const N=HOFN[b.type],raw=[...hofTiles(b)],old=raw.filter(free),size=L=>L.length?fenceMain(b,new Set(L)).size:0;
 if(b.ft&&size(old)>=N){b.ft=old;if(!b.pt)b.pt=[...old]}
 else if(size(old)>=N)b.pt=old;
 else if(b.ent){const calc=hofCalc(b.type,b.x,b.y,b.rot,b.ent,b.id),both=[...new Set([...old,...calc])];let best=old;for(const L of[calc,both])if(size(best)<N&&size(L)>size(best))best=L;
  // Gar kein Platz mehr: die eigenen Felder merken, der Hof kommt zurück, sobald dort wieder frei ist
  if(!size(best))best=raw;const L=[...best];if(best!==raw)for(const q of b.yard||[]){const i=inMap(q.x,q.y)?ix(q.x,q.y):-1;if(i>=0&&!L.includes(i)&&hofNear(b,q.x,q.y))L.push(i)}
  b.ft=null;b.pt=L}
 for(const i of hofTiles(b))if(!OCC[i])TREE[i]=0;b.fence=true}
// Läuft nach dem Laden, wenn Gebäude und Wege wieder eingetragen sind. Ein Hof ohne ein einziges gezeichnetes Feld wird ebenfalls neu gesucht.
function hofFixAll(){const L=S.b.filter(b=>{try{return hofRenum(b)}catch(e){console.error(e);return false}});FCACHE.clear();FBK='';FBT=-1;
 for(const b of S.b)try{if(L.includes(b)||isCare(b)&&b.ent&&!fenceTiles(b).tiles.size){hofRepair(b);FCACHE.clear();FBK='';FBT=-1}}catch(e){console.error(e)}}
// Alte Spielstände: Hof nachrüsten, überzählige Räume und Stellen zurücknehmen
function careFix(){for(const b of S.b){if(!isCare(b))continue;if((b.cl||0)>CLMAX){let r=0;for(let c=CLMAX+1;c<=b.cl;c++)r+=Math.round((b.type==='schule'?180:120)*c*priceI());S.pts+=r;b.cl=CLMAX;news(`${DB(b).n}: Es gibt jetzt höchstens zwei Gruppenräume. ${r} Punkte für die übrigen Ausbauten kamen zurück.`)}
  const ws=workers(b).sort((a,c)=>a.id-c.id);for(const p of ws.slice(careRooms(b))){p.job=null;news(`${pName(p)} hat im ${DB(b).n} keine eigene Gruppe mehr und sucht eine neue Arbeit.`)}
  }}// fehlender Hof: hofFixAll nach dem Laden, hier sind Gebäude und Wege noch nicht eingetragen
// Neubau: Hof gleich mit anlegen, so wie in der Vorschau gezeigt
{const o=placeB;placeB=function(type,x,y,rot){const b=o(type,x,y,rot);if(isCare(b)&&b.ent){const g=typeof ghost!=='undefined'?ghost:null;b.pt=g&&g.hof&&g.type===type&&g.x===x&&g.y===y&&!g.mv?[...g.hof]:hofCalc(type,x,y,b.rot,b.ent,b.id);hofSet(b)}return b}}
// Vorschau beim Bauen: Hof muss groß genug sein
function hofGhost(g){if(!g||!isCare(g)||!g.ok||!g.ent){if(g)g.hof=null;return}const self=g.mv?g.mv.id:0;g.hof=hofCalc(g.type,g.x,g.y,g.rot,g.ent,self,new Set(g.path||[]));const N=HOFN[g.type];
 if(g.hof.length>=N){const t=$('mT');if(t&&!t.dataset.hof){t.insertAdjacentHTML('beforeend',` ${tr('Mit eingezäuntem Hof')} (${N} ${tr('Felder')}).`)}}
 if(g.hof.length<N){g.ok=false;showBar(`<b>${DB(g).n}:</b> ${tr('Zu wenig Platz für den Hof')}: ${g.hof.length} von ${N} Feldern frei. Zum Verschieben ziehen.`,null,null)}}
function drawHofGhost(){const g=ghost;if(!g||!g.hof||!g.hof.length)return;const set=new Set(g.hof),N=HOFN[g.type],ok=set.size>=N;
 for(const i of set){const x=tX(i),y=tY(i);pf(ctx,[W2(x,y),W2(x+1,y),W2(x+1,y+1),W2(x,y+1)],ok?'rgba(140,230,110,.5)':'rgba(230,120,90,.45)',false)}
 if(ok){const F=fenceEdges({type:g.type,x:g.x,y:g.y,rot:g.rot,ent:g.ent},set,null);ctx.save();ctx.globalAlpha=.8;for(const e of F.edges){const a=W2(e[0],e[1]),b=W2(e[2],e[3]);ln(ctx,a,[a[0],a[1]-11],OUT,LW*2.4);ln(ctx,a,[a[0],a[1]-11],'#f2ead8',LW*1.1);for(const z of[4,8]){ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],OUT,LW*2);ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],'#f2ead8',LW*1)}}ctx.restore()}}
// Übersicht im Gebäude
function careHtml(b){careSets(0);const kg=b.type==='kindergarten',per=CAREPER[b.type],rm=careRooms(b),G=careGroups(b),n=S.p.filter(p=>CAREB.get(p.id)===b.id).length,GN=kg?'Gruppe':'Klasse',KR=kg?'Betreuungskraft':'Lehrkraft',HOF=kg?'Spielhof':'Schulhof';
 const wait=S.p.filter(p=>{const a=ageFr(p);return(kg?a<CAREMAX:a>=CAREMAX&&a<18)&&!CKG.has(p.id)&&!CSC.has(p.id)}).length;
 let h=`<div class="kasse"><b>${n} ${n===1?'Kind':'Kinder'} in ${G.length===2?'zwei':'einer'} ${G.length===2?(kg?'Gruppen':'Klassen'):GN}</b><p>Jeder Raum hat eine ${KR} für bis zu ${per} Kinder. Sind es weniger, teilen sie sich gleichmäßig auf die Räume auf.</p>`;
 if(!G.length)h+=`<p style="color:var(--acc)">Noch keine ${KR} angestellt, darum bleiben die Kinder zu Hause.</p>`;
 G.forEach((g,i)=>{h+=`<p><b>${GN} ${i+1}</b> · ${esc(pName(g.t))}${g.sick?(LANG==='en'?' (sick, closed: the parents look after the children)':' (krank, geschlossen: die Eltern passen auf)'):''}: ${g.kids.length} von ${per} Kindern${g.kids.length?(()=>{const a=Math.floor(Math.min(...g.kids.map(k=>ageFr(k)))),e=Math.floor(Math.max(...g.kids.map(k=>ageFr(k))));return a===e?` (${a} Jahre)`:` (${a} bis ${e} Jahre)`})():''}</p>`});
 if(G.length<rm)h+=`<p>${LANG==='en'?`Room ${G.length+1} stays dark: another ${KR==='Lehrkraft'?'teacher':'carer'} is needed to open a ${kg?'second group':'second class'}.`:`Raum ${G.length+1} bleibt dunkel: Für eine zweite ${GN} braucht es eine weitere ${KR}.`}</p>`;
 h+=`<p>${LANG==='en'?'Carers and teachers work Monday to Friday. Their own children come along. If one is sick, the group stays closed and the parents look after the children.':'Betreuungs- und Lehrkräfte arbeiten fest Montag bis Freitag. Eigene Kinder kommen mit. Ist eine Kraft krank, bleibt ihre Gruppe zu, und die Eltern passen auf.'}</p>`;
 if(wait)h+=`<p>${wait} ${wait===1?'Kind wartet':'Kinder warten'} auf einen Platz.</p>`;
 h+=`<p><b>Tagesablauf:</b> ${kg?'Ab 8 Uhr Spielen und Basteln, um 10 Uhr in den Hof, um 12 Uhr Mittagessen aus der eigenen Küche, danach Ruhe, um halb drei wieder raus.':'Unterricht ab 8 Uhr, um 10 Uhr große Pause im Hof, um 12 Uhr Mittagessen aus der eigenen Küche, danach kurz raus. Nachmittags lernen hier Erwachsene einen Beruf.'}</p>`;
 h+=`<p><b>${HOF}:</b> ${hofTiles(b).length} Felder, eingezäunt. Für zwei volle ${kg?'Gruppen':'Klassen'} braucht es mindestens ${HOFN[b.type]}.</p><div class="row" style="margin:0">`;
 h+=rm<2&&!kg?`<button class="btn light" data-clup${S.pts<clCost(b)?' disabled':''}>Zweiter ${kg?'Gruppenraum':'Klassenraum'}: +${per} Plätze, eine Stelle mehr · ${clCost(b)}</button>`:'';
 return h+`<button class="btn light" data-hof>${HOF} einrichten</button></div></div>`}
function hofHtml(b){const kg=b.type==='kindergarten',ys=b.yard||[];let h=`<p>Der ${kg?'Spielhof':'Schulhof'} ist eingezäunt. In den Pausen spielen die Kinder hier, die ${kg?'Betreuungskräfte':'Lehrkräfte'} passen auf. Spielgeräte machen die Pausen schöner.</p>`;
 h+=`<h3>Hofzaun</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${hofTiles(b).length} Felder</b><span>Mindestens ${HOFN[b.type]} Felder, damit zwei volle ${kg?'Gruppen':'Klassen'} Platz haben. Felder und Tore kannst du anpassen.</span></div><button class="btn light" data-fedit>Anpassen</button></div>`;
 if(ys.length){h+='<h3>Im Hof</h3>';ys.forEach((y,i)=>{if(YARD[y.t].hide)return;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${YARD[y.t].n}</b><span>${esc(YARD[y.t].d)}</span></div><button class="btn light" data-yrem="${i}">Abbauen</button></div>`})}
 h+='<h3>Spielgeräte</h3><p class="lt">Wähle etwas aus. Es erscheint als Vorschau im Hof, ein anderes Feld antippen verschiebt es. Bezahlt wird beim Bestätigen.</p>';
 for(const k of['sandkasten','schaukel','wippe','rutsche','kletter','reck','bank']){const y=YARD[k],on=YPL&&YPL.t===k;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto${on?';background:#ffe9a8':''}"><div><b>${y.n}</b><span>${esc(y.d)}</span></div><button class="btn ${on?'':'light'}" data-ybuy="${k}"${S.pts<yPrice(k)&&!on?' disabled':''}>${on?'Gewählt':'Wählen · '+yPrice(k)}</button></div>`}return h}
// ===================== Winter: Schlittschuhlaufen auf Fluss und Weiher =====================
// Die Eisbahn bleibt der Treffpunkt; vereinzelt laufen Leute in der freien Zeit draußen auf dem Eis
let ICEK='',ICEA=[];
function iceAreas(){const k=netVer+':'+S.b.length+':'+GW+':'+GH;if(k===ICEK)return ICEA;ICEK=k;ICEA=[];const seen=new Set(),hs=S.b.filter(b=>DB(b).kind==='house');if(!hs.length)return ICEA;
 const cx=hs.reduce((s,b)=>s+b.x,0)/hs.length,cy=hs.reduce((s,b)=>s+b.y,0)/hs.length;
 for(let y=GY0;y<GY0+GH;y++)for(let x=GX0;x<GX0+GW;x++){const i=ix(x,y);if(!TT[i]||TT[i]===4||TT[i]===2||BRIDGE[i]||seen.has(i)||Math.hypot(x-cx,y-cy)>22)continue;
  let land=null;for(const[a,b]of NB){const nx=x+a,ny=y+b;if(inMap(nx,ny)){const n=ix(nx,ny);if(!TT[n]&&!OCC[n]&&!TREE[n]&&!ELEV[n]){land=[nx,ny];break}}}if(!land)continue;
  const sp=[];for(let j=-2;j<=2;j++)for(let q=-2;q<=2;q++){const X=x+q,Y=y+j;if(inMap(X,Y)){const n=ix(X,Y);if(TT[n]&&TT[n]!==4&&TT[n]!==2&&!BRIDGE[n]){sp.push([X+.5,Y+.5]);seen.add(n)}}}
  if(sp.length>=5)ICEA.push({land,sp,d:Math.hypot(x-cx,y-cy)})}ICEA.sort((a,b)=>a.d-b.d);ICEA=ICEA.slice(0,6);return ICEA}
// Wie viele passen gleichzeitig hinein: Treffpunkte haben Plätze, Besucher kommen und gehen; wer zu früh kommt, wartet kurz vor der Tür
const MEETCAP={spielplatz:10,bootsverleih:8,hafenschenke:16,gasthaus:22,eislauf:20,biergarten:16,tanzsaal:30,rennbahn:14,kirche:40,pfarrhaus:15,hackplatz:10,rodelhang:16,stockbahn:10,liederhalle:26};
const meetCap=b=>b.type==='dorfplatz'?plazaCap():(MEETCAP[b.type]||DB(b).w*DB(b).h*3)*(1+.5*((b.up&&Object.keys(b.up).length)||0)/4);
const qSpots=b=>{const e=b.ent||[b.x,b.y],o=[];for(let k=0;k<8;k++){const a=k/8*6.283+.4,r=.9+(k%3)*.35;o.push([e[0]+.5+Math.cos(a)*r,e[1]+.5+Math.sin(a)*r*.7])}return o};
// Belegungsplan: Zeitfenster in Viertelstunden, je Gast ein Besuch von 1 bis 1¾ Stunden
function slotPlan(ps,cap,t0,t1,dmin,dmax,seed){const B=Math.round((t1-t0)*4),occ=new Array(B).fill(0),wq=new Array(B).fill(0),wcap=Math.max(2,Math.ceil(cap*.2)),plan=new Map();
 ps=ps.slice().sort((a,c)=>hsh(a.id,seed)-hsh(c.id,seed));
 for(const p of ps){const pref=Math.floor(hsh(p.id,seed+11)*(B*.55)),du=Math.round((dmin+hsh(p.id,seed+13)*(dmax-dmin))*4);let got=-1;
  for(let st=pref;st+du<=B;st++){let ok=true;for(let k=st;k<st+du;k++)if(occ[k]>=cap){ok=false;break}if(ok){got=st;break}}if(got<0)continue;for(let k=got;k<got+du;k++)occ[k]++;
  let ws=null;if(got>pref){const w0=Math.max(pref,got-2);let ok=true;for(let k=w0;k<got;k++)if(wq[k]>=wcap){ok=false;break}if(ok){for(let k=w0;k<got;k++)wq[k]++;ws=t0+w0/4}}
  plan.set(p.id,{s:t0+got/4,e:t0+(got+du)/4,ws})}return plan}
let MPL={k:''};
function meetPlan(day,o){const k=day+':'+S.p.length+':'+S.b.length;if(MPL.k===k)return MPL;const want=new Map(),gg=day*24+18.2;
 for(const p of S.p){let r;try{r=o(p,gg)}catch(e){continue}if(r&&typeof r.key==='string'&&/^m\d/.test(r.key)){const id=+r.key.slice(1);if(!want.has(id))want.set(id,[]);want.get(id).push(p)}}
 const plans=new Map();for(const[id,ps]of want){const b=byId(id);if(!b)continue;plans.set(id,slotPlan(ps,Math.max(1,Math.round(meetCap(b))),17.5,23,1,1.75,day*3+7))}MPL={k,plans};return MPL}
// Winter: Eisbahn mit Wechsel am Nachmittag, dazu vereinzelt draußen auf dem Eis (je Stelle höchstens 6)
let SKD={k:''};
function skaters(day,we){const k=day+':'+we+':'+S.p.length+':'+S.b.length;if(SKD.k===k)return SKD;const rink=S.b.filter(b=>b.type==='eislauf'&&built(b)&&b.ent&&staffed(b)),A=iceAreas();
 const pool=S.p.filter(p=>!p.sick&&ageOf(p)>=5&&ageOf(p)<65),rk=new Map(),wild=new Map();const t0=we?13:16.6,t1=we?17:18.6;
 const wr=pool.filter(p=>rink.length&&hsh(p.id*3+1,day)<(we?.22:.1));rink.forEach((m,i)=>{const ps=wr.filter((p,j)=>j%rink.length===i),pl=slotPlan(ps,Math.round(meetCap(m)),t0,t1,.75,1.25,day*5+i);for(const[id,v]of pl)rk.set(id,Object.assign({m},v))});
 const used=new Map();for(const p of pool){if(rk.has(p.id)||!A.length||hsh(p.id*7+5,day)>=(we?.07:.03))continue;const ai=Math.floor(hsh(day,p.fam||1)*A.length);const n=used.get(ai)||0;if(n>=6)continue;used.set(ai,n+1);wild.set(p.id,A[ai])}
 SKD={k,rk,wild,t0,t1};return SKD}
// Feste: Wer auf dem Dorfplatz keinen Platz findet, feiert in der Nähe: im Sommer auf Wegen und in Gärten, sonst drinnen
let FOV={k:''};
function festOverflow(day){const pz=plazaB();const k=day+':'+S.p.length+':'+S.b.length+':'+(pz?(pz.ext||[]).length:0);if(FOV.k===k)return FOV;const cap=plazaCap(),ps=S.p.filter(p=>ageOf(p)>=2).sort((a,c)=>hsh(a.id,day*7+3)-hsh(c.id,day*7+3));
 const on=new Set(ps.slice(0,cap).map(p=>p.id)),out=new Map();const rest=ps.slice(cap);if(!rest.length||!pz){FOV={k,on,out};return FOV}
 const c=[pz.x+1.5,pz.y+1.5],near=ROADS.filter(i=>!PLZ[i]&&Math.hypot(tX(i)+.5-c[0],tY(i)+.5-c[1])<8).sort((a,b2)=>Math.hypot(tX(a)-c[0],tY(a)-c[1])-Math.hypot(tX(b2)-c[0],tY(b2)-c[1])).slice(0,24).map(i=>[tX(i)+.5,tY(i)+.5]);
 const gardens=S.b.filter(h=>DB(h).kind==='house'&&built(h)&&h.ent&&Math.hypot(h.x-c[0],h.y-c[1])<12&&(h.yard||[]).length).slice(0,6);
 const halls=S.b.filter(b=>['gasthaus','tanzsaal','liederhalle','hafenschenke'].includes(b.type)&&built(b)&&b.ent),hcap=halls.map(b=>Math.round(meetCap(b)));
 let gi=0;for(const p of rest){const o={};if(near.length){if(gardens.length&&hsh(p.id,day+5)<.3){const h=gardens[gi++%gardens.length];o.o={key:'fg'+h.id,tile:h.ent,anim:'dance',roam:yardSpots(h,false)}}else{const sp=near[Math.floor(hsh(p.id,day+9)*near.length)];o.o={key:'fr'+Math.floor(sp[0])+'_'+Math.floor(sp[1]),tile:[Math.floor(sp[0]),Math.floor(sp[1])],anim:'dance',roam:near.slice(0,12)}}}
  const j=hcap.findIndex(v=>v>0);if(j>=0){hcap[j]--;o.i={key:'m'+halls[j].id,tile:halls[j].ent,hide:true}}out.set(p.id,o)}
 FOV={k,on,out};return FOV}
// Hausfeste: ab und zu feiert jemand mit Freunden, nach einem Dorffest gibt es Nachfeiern in Wohnungen von Alleinstehenden
const HPDM=new Map();
function houseParties(day){const k=day+':'+S.p.length+':'+S.b.length,c0=HPDM.get(day);if(c0&&c0.k===k)return c0;if(HPDM.size>6)HPDM.clear();let HPD;const dow=day%7,we=dow>=4,fest=!!(S.fest&&Math.floor((S.fest.until-.01)/24)===day),list=[];
 const hosts=S.p.filter(p=>!p.kid&&!isTeen(p)&&ageOf(p)<60&&!p.sick&&byId(p.home)&&byId(p.home).ent&&(p.friends||[]).length>=2);
 for(const p of hosts){const single=aptMem(byId(p.home),p.apt||0).every(q=>q.id===p.id);
  const ch=fest&&single?.12:(we?.02:.006)*(single?2:1);if(hsh(p.id*13+day,77)<ch)list.push({h:p.home,host:p.id,after:!!(fest&&single),guests:new Set([...(p.friends||[]),...((S.p.find(x=>x.id===p.partner)||{}).friends||[])].filter(id=>{const q=S.p.find(x=>x.id===id);return q&&!q.kid&&q.id!==p.partner}).slice(0,10))})}
 HPD={k,list:list.slice(0,4)};HPDM.set(day,HPD);return HPD}
function partyAt(p,g){const h=g%24,day=Math.floor(g/24);const L=[];const add=(d,hh)=>{for(const P of houseParties(d).list){const t0=P.after?21.5:20,t1=P.after?25.5:23.5;if(hh>=t0&&hh<t1&&(P.host===p.id||P.guests.has(p.id)||p.home===P.h&&!p.kid))L.push(P)}};add(day,h);add(day-1,h+24);return L[0]||null}
// Freunde gehen abends oft zusammen aus: wer mag, geht dorthin, wo ein Freund an diesem Abend hingeht
const BUD=new Map();
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const h=g%24;if(h<17.5||p.kid||!p.friends||!p.friends.length||!r||typeof r.key!=='string'||!/^(m\d|h\d)/.test(r.key))return r;const day=Math.floor(g/24);
 let c=BUD.get(p.id);if(!c||c.day!==day){c={day,t:null};if(hsh(p.id*5+day,31)<.4){const f=S.p.find(q=>q.id===p.friends[(hsh(p.id,day+17)*p.friends.length)|0]);if(f&&!f.kid&&!f.sick){let rf=null;try{rf=o(f,day*24+18.2)}catch(e){}if(rf&&typeof rf.key==='string'&&/^m\d/.test(rf.key))c.t=rf}}BUD.set(p.id,c)}
 if(!c.t||c.t.key===r.key||p.sick)return r;const m=byId(+c.t.key.slice(1));if(!m||!built(m))return r;return DB(m).plaza?Object.assign({},c.t,{tile:plazaSpot(m,p.id,1)}):c.t}}
{const o=targetOf;targetOf=function(p,g){let r=o(p,g);const h=g%24,day=Math.floor(g/24),dow=day%7;
 // Dorffest: nur so viele auf den Platz, wie hinpassen
 if(r&&typeof r.key==='string'&&r.key.startsWith('fest')){const F=festOverflow(day);if(!F.on.has(p.id)){const x=F.out.get(p.id)||{},sum=SEA===2&&!badWx(g);if(sum&&x.o)return x.o;if(x.i)return x.i;const home=byId(p.home);if(home)return{key:'h'+home.id,tile:home.ent||[home.x,home.y],hide:true}}return r}
 const freeK=k=>!k||typeof k==='string'&&/^(m\d|play|y\d|h\d|st)/.test(k);
 // Hausfest: manche Gäste stehen draußen, so sieht man es auch von außen
 if(!p.kid&&freeK(r&&r.key)&&!(r&&r.key&&String(r.key).startsWith('h')&&h>=0&&h<7&&!(h<1.7))){const P=partyAt(p,g);if(P){const hb=byId(P.h);if(hb&&hb.ent){const out=SEA!==0&&!badWx(g)&&hsh(p.id,day+21)<.45;return out?{key:'pt'+hb.id,tile:hb.ent,anim:hsh(p.id,3)<.5?'dance':'chat',roam:homeSpots(hb)}:{key:p.home===hb.id?'h'+hb.id:'v'+hb.id,tile:hb.ent,hide:true}}}}
 if(r&&typeof r.key==='string'&&/^m\d/.test(r.key)&&h>=17.5){const id=+r.key.slice(1),pl=meetPlan(day,o).plans.get(id),e=pl&&pl.get(p.id),b=byId(id);
  if(e&&h>=e.s&&h<e.e)return r;if(e&&e.ws!=null&&h>=e.ws&&h<e.s&&b&&b.ent)return{key:'mw'+id,tile:b.ent,anim:'chat',roam:qSpots(b)};const home=byId(p.home);if(home)return{key:'h'+home.id,tile:home.ent||[home.x,home.y],hide:true}}
 if(SEA!==0||p.sick||badWx(g))return r;const a=ageOf(p);if(a<5||a>=65)return r;
 if(!freeK(r&&r.key)||r&&r.skate)return r;const we=dow>=5,K=skaters(day,we);if(h<K.t0||h>=K.t1)return r;
 const sk=K.rk.get(p.id);if(sk){if(h>=sk.s&&h<sk.e)return{key:'m'+sk.m.id,tile:sk.m.ent,skate:sk.m};if(sk.ws!=null&&h>=sk.ws&&h<sk.s)return{key:'mw'+sk.m.id,tile:sk.m.ent,anim:'chat',roam:qSpots(sk.m)}}
 const ar=K.wild.get(p.id);if(ar&&h<K.t0+2.2)return{key:'ice'+ar.land.join('_'),tile:ar.land,anim:'skate',roam:ar.sp};
 return r}}
// Kirche: sonntags mehrere Gottesdienste, wenn eine Messe voll ist; Familien bleiben zusammen, vor der Tür warten nur wenige
let CHP={k:''};const SVC=[[9,10.25],[10.75,12],[17.5,18.75]];
function churchPlan(day,o){const k=day+':'+S.p.length+':'+S.b.length;if(CHP.k===k)return CHP;const c=churchOf(),go=[];if(c)for(const p of S.p){let r=null;try{r=o(p,day*24+10)}catch(e){}if(r)go.push(p)}
 const cap=c?Math.round(meetCap(c)):0,fams=new Map();for(const p of go){const f=p.fam||p.id;if(!fams.has(f))fams.set(f,[]);fams.get(f).push(p)}
 const occ=SVC.map(()=>0),as=new Map(),wq=SVC.map(()=>0),wcap=Math.max(3,Math.ceil(cap*.25));const fl=[...fams.values()].sort((a,b2)=>hsh(a[0].fam||a[0].id,day)-hsh(b2[0].fam||b2[0].id,day));
 for(const f of fl){const si=occ.findIndex((v,i)=>v+f.length<=cap&&(i<2||occ[0]+occ[1]>=cap*1.6));if(si<0)continue;occ[si]+=f.length;for(const p of f){const w=wq[si]<wcap&&hsh(p.id,day+2)<.5;if(w)wq[si]++;as.set(p.id,{si,w})}}
 CHP={k,as,occ,c};return CHP}
{const o=churchGoer;churchGoer=function(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(dow!==6||h>=16.9&&o(p,g))return o(p,g);const day=Math.floor(g/24),P=churchPlan(day,o),a=P.as.get(p.id);if(!a||!P.c)return null;
 const[t0,t1]=SVC[a.si];if(h>=t0&&h<t1)return{key:'k'+P.c.id,tile:P.c.ent,hide:true};if(a.w&&h>=t0-.35&&h<t0)return{key:'kw'+P.c.id,tile:P.c.ent,anim:'chat',roam:qSpots(P.c)};return null}}

// ---------- 6.81 (Finn): in den Hochsitz der Jägerei reingucken ----------
// Antippen auf der Karte öffnet eine kleine Innenansicht mit Blick auf den Wald. Oben sitzt, wer von der Jägerei gerade direkt am Hochsitz arbeitet.
function hsWho(b,y){const g=gNow(),hr=((g%24)+24)%24;return workers(b).filter(p=>{const a=typeof A!=='undefined'&&A.get(p.id);return a&&!a.mv&&!(a.path&&a.path.length)&&!a.hide&&Math.hypot(a.x-(y.x+.5),a.y-(y.y+.5))<=1.3})}
function hsHit(sx,sy){let best=null,bd=1e9;for(const b of S.b){if(b.type!=='jaeger'||!built(b))continue;for(const y of b.yard||[]){if(y.t!=='hochsitz')continue;const s=w2s(...W2(y.x+.5,y.y+.5));if(Math.abs(sx-s[0])<16*zoom+8&&sy<s[1]+10*zoom&&sy>s[1]-56*zoom){const d=Math.abs(sx-s[0])+Math.abs(sy-(s[1]-28*zoom));if(d<bd){bd=d;best=[b,y]}}}}return best}
let HSV=null;
let HSVL=0;
function hsView(b,y){const en=LANG==='en';HSV={b:b.id,x:y.x,y:y.y};if(!HSVL){HSVL=1;$('mC').addEventListener('click',e=>{if(e.target.closest('[data-hsvj]')&&HSV){const b2=byId(HSV.b);HSV=null;$('modal').hidden=true;if(b2&&built(b2))openRoom(b2)}})}
 modal(`<h1>${en?'Raised hide':'Hochsitz'}</h1><p class="lt" id="hsvT"></p><canvas id="hsvC" style="width:100%;max-width:420px;aspect-ratio:4/3;border-radius:14px;display:block;margin:6px auto"></canvas><div class="row"><button class="btn light" data-hsvj>${en?'To the hunting lodge':'Zur Jägerei'}</button><button class="btn" data-close>${en?'Back to the village':'Zurück ins Dorf'}</button></div>`);
 const loop=()=>{const cv2=$('hsvC');if(!cv2||$('modal').hidden||!HSV){HSV=null;return}hsDraw(cv2);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function hsDraw(cv2){const b=byId(HSV.b),y=b&&(b.yard||[]).find(q=>q.t==='hochsitz'&&q.x===HSV.x&&q.y===HSV.y);if(!y){$('modal').hidden=true;HSV=null;return}
 const dpr=Math.min(2,window.devicePixelRatio||1),Wd=cv2.clientWidth||360,Hd=Wd*.75;if(cv2.width!==Math.round(Wd*dpr)){cv2.width=Math.round(Wd*dpr);cv2.height=Math.round(Hd*dpr)}
 const c=cv2.getContext('2d'),k=Wd/360,t=performance.now()/1000,g=gNow(),hr=((g%24)+24)%24,SN=SNO(),en=LANG==='en';c.setTransform(dpr*k,0,0,dpr*k,0,0);const L0=LW;LW=1.6;
 const day=hr>=7&&hr<17.5,dusk=!day&&(hr>=17.5&&hr<19||hr>=6&&hr<7),night=!day&&!dusk;
 // Blick nach draußen: Himmel, Hügel, Waldrand, Lichtung
 const ox=34,oy=34,ow=292,oh=118;c.save();c.beginPath();c.rect(ox,oy,ow,oh);c.clip();
 const sk=c.createLinearGradient(0,oy,0,oy+oh);if(day){sk.addColorStop(0,SN?'#b9cde0':'#8fbbe6');sk.addColorStop(1,SN?'#e6eef5':'#d6ebf5')}else if(dusk){sk.addColorStop(0,'#3a3a6a');sk.addColorStop(1,'#f0a868')}else{sk.addColorStop(0,'#0b1030');sk.addColorStop(1,'#1e2a52')}c.fillStyle=sk;c.fillRect(ox,oy,ow,oh);
 if(night){c.fillStyle='rgba(255,255,240,.85)';for(let i=0;i<26;i++){const sx=ox+((i*97)%ow),sy=oy+((i*53)%60)+4,tw=.5+.5*Math.sin(t*2+i);c.globalAlpha=.4+.6*tw;c.fillRect(sx,sy,1.6,1.6)}c.globalAlpha=1;el(c,ox+ow-50,oy+24,9,9,'#f4f0d8',false)}
 c.fillStyle=SN?'#dfe8f0':night?'#24304a':'#9ab08a';c.beginPath();c.moveTo(ox,oy+78);for(let x=0;x<=ow;x+=12)c.lineTo(ox+x,oy+70-14*Math.sin(x/70)-6*Math.sin(x/23));c.lineTo(ox+ow,oy+oh);c.lineTo(ox,oy+oh);c.fill();
 const fir=(x,b0,h,col)=>{c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=1;for(let j=0;j<3;j++){const w2=h*(.42-j*.1),yb=b0-j*h*.28;c.beginPath();c.moveTo(x-w2,yb);c.lineTo(x,yb-h*.45);c.lineTo(x+w2,yb);c.closePath();c.fill();c.stroke();if(SN){c.fillStyle='#f4f8fd';c.beginPath();c.moveTo(x-w2*.45,yb-h*.25);c.lineTo(x,yb-h*.45);c.lineTo(x+w2*.45,yb-h*.25);c.closePath();c.fill();c.fillStyle=col}}};
 const fc=night?'#1c3a32':'#2f6a4a',fc2=night?'#163028':'#25583c';for(let i=0;i<9;i++)fir(ox+10+i*36+(i%2)*8,oy+92+(i%3)*3,44+(i*7)%14,i%2?fc2:fc);
 c.fillStyle=SN?'#f2f6fa':night?'#2a3a2a':'#8fb46a';c.fillRect(ox,oy+98,ow,oh-98);
 // ab und zu zieht ein Reh über die Lichtung
 {const cyc=(t%40)/40;if(cyc<.55&&!night){const dx=ox-30+cyc/.55*(ow+60),dy=oy+104,st=Math.sin(t*8)*2;c.fillStyle='#9a6a40';c.strokeStyle=OUT;c.lineWidth=1;c.beginPath();c.ellipse(dx,dy,11,5,0,0,6.283);c.fill();c.stroke();for(const lx of[-7,-3,4,8])ln(c,[dx+lx,dy+3],[dx+lx+(lx<0?st:-st)*.5,dy+12],OUT,1.4);c.beginPath();c.moveTo(dx+8,dy-2);c.lineTo(dx+13,dy-10);c.lineTo(dx+17,dy-9);c.lineTo(dx+12,dy);c.closePath();c.fill();c.stroke();el(c,dx-11,dy-2,2.2,2,'#f4ead6',false)}}
 if(night||dusk){c.fillStyle=night?'rgba(10,14,40,.25)':'rgba(60,30,60,.12)';c.fillRect(ox,oy,ow,oh)}c.restore();
 // Kanzel von innen: Bretterwände, Fensterrahmen, Sims, Boden, Bank
 c.fillStyle='#8a5a36';c.beginPath();c.rect(0,0,360,270);c.rect(ox,oy,ow,oh);c.fill('evenodd');c.strokeStyle='rgba(40,22,12,.35)';c.lineWidth=1;for(let yy=8;yy<270;yy+=13){c.beginPath();c.moveTo(0,yy);c.lineTo(ox,yy);c.moveTo(ox+ow,yy);c.lineTo(360,yy);if(yy<oy||yy>oy+oh){c.moveTo(ox,yy);c.lineTo(ox+ow,yy)}c.stroke()}
 c.strokeStyle=OUT;c.lineWidth=2.5;c.strokeRect(ox,oy,ow,oh);c.fillStyle='#6a4126';c.fillRect(ox-6,oy-8,ow+12,8);c.strokeRect(ox-6,oy-8,ow+12,8);c.fillStyle='#a8784e';c.fillRect(ox-10,oy+oh,ow+20,12);c.strokeRect(ox-10,oy+oh,ow+20,12);
 c.fillStyle='#7a4b2e';c.fillRect(0,214,360,56);c.strokeStyle='rgba(40,22,12,.4)';for(let xx=0;xx<360;xx+=40){c.beginPath();c.moveTo(xx,214);c.lineTo(xx-20,270);c.stroke()}
 // Fernglas auf dem Sims, Thermoskanne, Gewehr an der Wand rechts
 {c.fillStyle='#3a3640';c.strokeStyle=OUT;c.lineWidth=1.2;for(const d of[0,9]){c.beginPath();c.roundRect?c.roundRect(250+d,oy+oh-9,7,10,2):c.rect(250+d,oy+oh-9,7,10);c.fill();c.stroke()}ln(c,[256,oy+oh-5],[260,oy+oh-5],'#3a3640',2);cyl(c,92,oy+oh+1,5,16,'#3f6596','#c9ccd6')}
 ln(c,[338,96],[322,212],OUT,5);ln(c,[338,96],[322,212],'#4a4652',3);ln(c,[326,180],[320,214],'#7a4b2e',6);
 if(!day){const lx=22,ly=110;ln(c,[lx,96],[lx,104],OUT,1.5);pf(c,[[lx-6,104],[lx+6,104],[lx+4,118],[lx-4,118]],'#ffe7a0');const gl=c.createRadialGradient(lx,111,2,lx,111,90);gl.addColorStop(0,'rgba(255,210,120,.35)');gl.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=gl;c.fillRect(0,20,200,250)}
 const who=hsWho(b,y);who.slice(0,2).forEach((p,i)=>person(c,p,who.length>1?(130+i*100):180,212,3,'sit',t,false,i,true));// sitzt hinter der Banklehne, die Beine verdeckt die Bank
 c.fillStyle='#a8784e';c.strokeStyle=OUT;c.lineWidth=2;c.fillRect(60,192,240,18);c.strokeRect(60,192,240,18);ln(c,[60,198],[300,198],'rgba(40,22,12,.35)',1);for(const lx of[72,288]){c.fillStyle='#8a5a36';c.fillRect(lx-4,210,8,20);c.strokeRect(lx-4,210,8,20)}
 if(!who.length){c.fillStyle='#5a3a24';c.beginPath();c.moveTo(120,196);c.quadraticCurveTo(118,170,134,168);c.lineTo(150,168);c.quadraticCurveTo(166,170,164,196);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=1.5;c.stroke()}
 LW=L0;
 const T=$('hsvT');if(T){const nm=who.map(p=>esc(pName(p))),txt=who.length?(en?`${nm.join(' and ')} ${who.length>1?'are':'is'} sitting up here and watching the forest edge.`:`${nm.join(' und ')} ${who.length>1?'sitzen':'sitzt'} oben und beobachtet den Waldrand.`.replace('sitzen oben und beobachtet','sitzen oben und beobachten')):(en?'Nobody is up here right now. When the hunters work at this hide, you can see them here.':'Gerade sitzt niemand oben. Arbeiten die Jäger an diesem Hochsitz, siehst du sie hier.');if(T.dataset.t!==txt){T.dataset.t=txt;T.innerHTML=txt}}}
