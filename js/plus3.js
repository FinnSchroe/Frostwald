// ---------- Wetter: Regen und Schneesturm treiben die Leute nach drinnen ----------
let BWB=-1,BWV=false;
function badWx(g){const blk=Math.floor(g/3);if(blk===BWB)return BWV;BWB=blk;const w=weather(g);BWV=w.rain>.3||w.storm>.3;return BWV}

// ---------- Gartenzaun: umfasst nur den eigenen Garten, weicht anderen Häusern und ihren Gärten aus ----------
const FENCEP=30;const FCACHE=new Map();
const rectDist=(b,x,y)=>{const d=DB(b),dx=Math.max(b.x-x,0,x-(b.x+d.w-1)),dy=Math.max(b.y-y,0,y-(b.y+d.h-1));return Math.hypot(dx,dy)};
function fenceTiles(h){const pv=typeof YPL!=='undefined'&&YPL&&YPL.fence&&YPL.h===h.id,ft=pv&&YPL.ft||h.ft,fg=pv?YPL.fg:h.fg;
 const set=ft?null:autoFenceSet(h),k=(ft?'c'+ft.join(','):'a'+[...set].join(','))+'|'+(fg||[]).join(';')+':'+netVer+':'+S.b.length+(h.ent||'');const c=FCACHE.get('c'+h.id);if(c&&c.k===k)return c.v;
 const v=fenceEdges(h,fenceMain(h,set||new Set(ft.filter(i=>!OCC[i]&&!ROAD[i]&&!PLZ[i]&&!TT[i]&&!ELEV[i]))),fg);FCACHE.set('c'+h.id,{k,v});return v}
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
 // 5.92: Lattenzaun (Gartenzaun) statt Weidezaun: zwei Querlatten, davor spitze, helle Latten
function picket(a,b,n,H,SN){const col='#f7f1e3',sh='#e4d8bd';for(const z of[3.2,8.4]){ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],OUT,LW*1.7);ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],sh,LW*.7)}
 const dx=(b[0]-a[0])/n,dy=(b[1]-a[1])/n,w=.34;for(let k=0;k<n;k++){const t=k+.5,cx=a[0]+dx*t,cy=a[1]+dy*t,x0=cx-dx*w,y0=cy-dy*w,x1=cx+dx*w,y1=cy+dy*w;
  ctx.beginPath();ctx.moveTo(x0,y0+.5);ctx.lineTo(x1,y1+.5);ctx.lineTo(x1,y1-H);ctx.lineTo(cx,cy-H-2.6);ctx.lineTo(x0,y0-H);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=LW*.8;ctx.stroke();
  if(SN){ctx.fillStyle='#fbfdff';ctx.beginPath();ctx.moveTo(x0,y0-H+.4);ctx.lineTo(cx,cy-H-3.2);ctx.lineTo(x1,y1-H+.4);ctx.closePath();ctx.fill()}}}
for(const h of S.b){const pv=YPL&&YPL.fence&&YPL.h===h.id;if(!(h.fence||pv)||DB(h).kind!=='house'&&!isCare(h)||!built(h))continue;if(!vis(h.x+1,h.y+1,140))continue;const F=fenceTiles(h),SN=SNO();
  for(const e of F.edges){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=(e[0]+e[1]+e[2]+e[3])/2-1;ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.65}
   const post=p=>{ln(ctx,p,[p[0],p[1]-12.5],OUT,LW*2.6);ln(ctx,p,[p[0],p[1]-12.5],'#e9dfc8',LW*1.3);if(SN){ctx.fillStyle='#fbfdff';ctx.fillRect(p[0]-2,p[1]-14,4,2)}};
   post(a);picket(a,b,5,10,SN);if(pv)ctx.restore()}])}
  for(const e of F.stubs||[]){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=e[2]+e[3]-1.2;ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.65}picket(a,b,Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/(HW*.36))),10,SN);if(pv)ctx.restore()}])}
  for(const e of F.gates){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=(e[0]+e[1]+e[2]+e[3])/2-.95,pk=ePair(e)||ekey(e);ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.75}
   const gp=p=>{ln(ctx,p,[p[0],p[1]-14],OUT,LW*3);ln(ctx,p,[p[0],p[1]-14],'#e9dcc0',LW*1.6);el(ctx,p[0],p[1]-14.5,2.2,1.4,SN?'#fbfdff':'#cdb58a')};
   // Torflügel: zu, oder beim Durchgehen in den Garten aufgeschwenkt
   const now=performance.now(),g=GANG.get(pk)||{v:0,t:now},tgt=gateIsOpen(pk)?1:0;g.v=tgt>g.v?Math.min(1,g.v+(now-g.t)/220):Math.max(0,g.v-(now-g.t)/320);g.t=now;GANG.set(pk,g);
   const hz=e[1]===e[3],dir=hz?[1,0]:[0,1],inG=hz?(inMap(e[0],e[1]-1)&&F.tiles.has(ix(e[0],e[1]-1))?-1:1):(inMap(e[0]-1,e[1])&&F.tiles.has(ix(e[0]-1,e[1]))?-1:1),per=hz?[0,inG]:[inG,0];
   const th=g.v*Math.PI/2*.85,L=.92,qt=[e[0]+(dir[0]*Math.cos(th)+per[0]*Math.sin(th))*L,e[1]+(dir[1]*Math.cos(th)+per[1]*Math.sin(th))*L],q=W2(qt[0],qt[1]);
   gp(a);picket(a,q,5,10.5,SN);
   ln(ctx,[a[0],a[1]-3],[q[0],q[1]-9],'#cbbd98',LW*.9);ln(ctx,[q[0],q[1]],[q[0],q[1]-12],OUT,LW*1.8);ln(ctx,[q[0],q[1]],[q[0],q[1]-12],'#e9dfc8',LW*.8);
   gp(b);if(typeof YPL!=='undefined'&&YPL&&YPL.fence&&YPL.fm==='g'&&pv){ctx.beginPath();ctx.arc((a[0]+b[0])/2,(a[1]+b[1])/2-7,9,0,7);ctx.strokeStyle='#ffcf4a';ctx.lineWidth=2;ctx.stroke()}if(pv)ctx.restore()}])}}}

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
 if(W.early&&h>=W.early[0]&&h<W.early[1]){const jb=byId(W.bring.job);if(jb&&jb.ent)return{key:'kj'+jb.id,tile:jb.ent,hide:true}}
 if(h>=W.s&&h<W.s+.4){if(!W.bring)return inside;const bk='br'+i.id;if(pkDone('b'+p.id,day,h,.06))return inside;
  if(atKey(W.bring,bk)&&atKey(p,bk)){const t=PICKT.get('b'+p.id);if(!t||t.d!==day)PICKT.set('b'+p.id,{d:day,t:h})}return{key:bk,tile:i.ent,hide:i.type==='kindergarten',anim:null}}
 if(h>=W.s+.4&&h<W.e)return inside;
 if(h>=W.e&&h<W.e+PKW){if(!W.pick)return null;const ak='ab'+i.id,t=PICKT.get('a'+p.id);
  const kgI=i.type==='kindergarten';if(t&&t.d===day)return h-t.t<(kgI?.08:.05)?{key:ak,tile:i.ent,hide:kgI,anim:'chat'}:null;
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
