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
function fenceObs(ob,vis){if(typeof YPL!=='undefined'&&YPL&&YPL.fence){const h=byId(YPL.h);if(h){const F=fenceTiles(h),d=DB(h);ob.push([-1e9,()=>{for(let y=h.y-3;y<h.y+d.h+3;y++)for(let x=h.x-3;x<h.x+d.w+3;x++){if(!inMap(x,y))continue;const i=ix(x,y),inG=F.tiles.has(i);if(!inG&&fenceCand(h,x,y))continue;const s=W2(x,y);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(s[0]+HW*MIRV,s[1]+HH);ctx.lineTo(s[0],s[1]+2*HH);ctx.lineTo(s[0]-HW*MIRV,s[1]+HH);ctx.closePath();ctx.fillStyle=inG?'rgba(120,220,120,.38)':'rgba(255,255,255,.14)';ctx.fill()}}])}}
 for(const h of S.b){const pv=YPL&&YPL.fence&&YPL.h===h.id;if(!(h.fence||pv)||DB(h).kind!=='house'&&!isCare(h)||!built(h))continue;if(!vis(h.x+1,h.y+1,140))continue;const F=fenceTiles(h),SN=SNO();
  for(const e of F.edges){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=Math.max(e[0]+e[1],e[2]+e[3])-.6;ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.65}
   const post=p=>{ln(ctx,p,[p[0],p[1]-11],OUT,LW*2.4);ln(ctx,p,[p[0],p[1]-11],'#f2ead8',LW*1.2);if(SN){ctx.fillStyle='#fbfdff';ctx.fillRect(p[0]-2,p[1]-13,4,2)}};
   post(a);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];post(m);for(const z of[4,8]){ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],OUT,LW*1.8);ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],'#f2ead8',LW*.8)}if(pv)ctx.restore()}])}
  for(const e of F.gates){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=Math.max(e[0]+e[1],e[2]+e[3])-.55,pk=ePair(e)||ekey(e);ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.75}
   const gp=p=>{ln(ctx,p,[p[0],p[1]-14],OUT,LW*3);ln(ctx,p,[p[0],p[1]-14],'#e9dcc0',LW*1.6);el(ctx,p[0],p[1]-14.5,2.2,1.4,SN?'#fbfdff':'#cdb58a')};
   // Torflügel: zu, oder beim Durchgehen in den Garten aufgeschwenkt
   const now=performance.now(),g=GANG.get(pk)||{v:0,t:now},tgt=gateIsOpen(pk)?1:0;g.v=tgt>g.v?Math.min(1,g.v+(now-g.t)/220):Math.max(0,g.v-(now-g.t)/320);g.t=now;GANG.set(pk,g);
   const hz=e[1]===e[3],dir=hz?[1,0]:[0,1],inG=hz?(inMap(e[0],e[1]-1)&&F.tiles.has(ix(e[0],e[1]-1))?-1:1):(inMap(e[0]-1,e[1])&&F.tiles.has(ix(e[0]-1,e[1]))?-1:1),per=hz?[0,inG]:[inG,0];
   const th=g.v*Math.PI/2*.85,L=.92,qt=[e[0]+(dir[0]*Math.cos(th)+per[0]*Math.sin(th))*L,e[1]+(dir[1]*Math.cos(th)+per[1]*Math.sin(th))*L],q=W2(qt[0],qt[1]);
   gp(a);for(const z of[3,7,11])ln(ctx,[a[0],a[1]-z],[q[0],q[1]-z],OUT,LW*1.9);for(const z of[3,7,11])ln(ctx,[a[0],a[1]-z],[q[0],q[1]-z],'#b98e58',LW*.9);
   ln(ctx,[a[0],a[1]-3],[q[0],q[1]-11],'#8d6a3e',LW*.9);ln(ctx,[q[0],q[1]],[q[0],q[1]-12],OUT,LW*1.8);ln(ctx,[q[0],q[1]],[q[0],q[1]-12],'#b98e58',LW*.8);
   gp(b);if(typeof YPL!=='undefined'&&YPL&&YPL.fence&&YPL.fm==='g'&&pv){ctx.beginPath();ctx.arc((a[0]+b[0])/2,(a[1]+b[1])/2-7,9,0,7);ctx.strokeStyle='#ffcf4a';ctx.lineWidth=2;ctx.stroke()}if(pv)ctx.restore()}])}}}

// ---------- Kindergarten und Schule: so lange wie der Arbeitstag der Eltern, Bringen und Abholen ----------
const workStart=p=>7.3+hsh(p.id,3)*.6,workEnd=p=>17+hsh(p.id,3)*.5;
function instOf(k){if(!CKG.has(k.id)&&!CSC.has(k.id))return null;const b=byId(CAREB.get(k.id));return b&&b.ent?b:null}
function instWin(k,g){const dow=Math.floor(g/24)%7;if(dow>=5||!k.kid||ageFr(k,g)>=10)return null;const inst=instOf(k);if(!inst)return null;const home=byId(k.home);if(!home)return null;
 const ad=aptMem(home,k.apt||0).filter(q=>!q.kid&&!isTeen(q)&&!q.sick);if(!ad.length)return{inst,s:7.8,e:16.5,bring:null,pick:null};
 const wk=ad.filter(q=>worksOn(q,dow,CARE));if(wk.length){const br=[...wk].sort((a,b)=>workStart(a)-workStart(b))[0],pk=[...wk].sort((a,b)=>workEnd(a)-workEnd(b))[0];return{inst,s:workStart(br)-.4,e:workEnd(pk),bring:br,pick:pk}}
 const fr=ad[0];return{inst,s:7.8,e:13,bring:fr,pick:fr}}
// Kind: 0 = unterwegs mit dem Elternteil hin, 1 = drin, 2 = wartet auf Abholung
function kidInst(p,g){const W=instWin(p,g);if(!W)return null;const h=g%24,i=W.inst;
 if(h>=W.s&&h<W.s+.4)return W.bring?{key:'br'+i.id,tile:i.ent,anim:null}:{key:(i.type==='schule'?'s':'kg'+i.id),tile:i.ent,hide:true};
 if(h>=W.s+.4&&h<W.e)return{key:i.type==='schule'?'s':'kg'+i.id,tile:i.ent,hide:true};
 if(h>=W.e&&h<W.e+.35)return W.pick?{key:'ab'+i.id,tile:i.ent,anim:'chat'}:null;return null}
// Elternteil: bringt morgens vor der Arbeit, holt nach der Arbeit ab
function parentInst(p,g){if(p.kid||isTeen(p))return null;const home=byId(p.home);if(!home)return null;const h=g%24;
 for(const k of aptMem(home,p.apt||0)){if(!k.kid)continue;const W=instWin(k,g);if(!W)continue;if(W.bring===p&&h>=W.s&&h<W.s+.4)return{key:'br'+W.inst.id,tile:W.inst.ent,anim:'chat'};if(W.pick===p&&h>=W.e&&h<W.e+.35)return{key:'ab'+W.inst.id,tile:W.inst.ent,anim:'chat'}}return null}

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
function hofSpots(b){const s=[];for(const y of b.yard||[])if(YARD[y.t]&&!YARD[y.t].hide)s.push([y.x+.5,y.y+.65]);for(const i of hofTiles(b))if(!yardAt(i))s.push([tX(i)+.5,tY(i)+.5]);return s}
// Gruppen: Kinder dieses Hauses der Reihe nach (nach Alter) gleichmäßig auf die anwesenden Kräfte verteilt
function careGroups(b){const st=workers(b).filter(p=>!p.sick&&!p.retired).sort((a,c)=>a.id-c.id).slice(0,careRooms(b)),kids=S.p.filter(p=>CAREB.get(p.id)===b.id).sort((a,c)=>a.born-c.born),n=Math.max(1,st.length),out=[];
 if(!st.length)return[];let k=0;for(let i=0;i<st.length;i++){const m=Math.floor(kids.length/n)+(i<kids.length%n?1:0);out.push({t:st[i],kids:kids.slice(k,k+m)});k+=m}return out}
// Pausen im Hof (an Werktagen, nicht bei Regen oder Sturm)
const PLAYW={kindergarten:[[10,11],[14.5,15.5]],schule:[[10,10.35],[12.2,12.7]]};
function inPlay(b,g){const h=g%24,dow=Math.floor(g/24)%7;if(dow>=5||!b||!b.ent||!isCare(b)||badWx(g))return false;{const w=weather(g);if(w.rain>.03||w.storm>.1)return false}return PLAYW[b.type].some(([a,e])=>h>=a&&h<e)}
{const o=kidTarget;kidTarget=function(p,g,home){const r=o(p,g,home);if(r&&r.hide&&(r.key==='s'||String(r.key).startsWith('kg'))){const b=byId(CAREB.get(p.id));if(b&&inPlay(b,g)&&(b.pt||b.ft))return{key:'hp'+b.id,tile:b.ent,anim:'play',roam:hofSpots(b)}}return r}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(r&&r.hide&&(r.key==='s'||String(r.key).startsWith('kg'))&&CAREB.has(p.id)){const b=byId(CAREB.get(p.id));if(b&&inPlay(b,g)&&(b.pt||b.ft))return{key:'hp'+b.id,tile:b.ent,anim:'play',roam:hofSpots(b)}}
 if(r&&r.hide&&typeof r.key==='string'&&r.key[0]==='w'){const b=byId(+r.key.slice(1));if(isCare(b)&&inPlay(b,g)&&(b.pt||b.ft)&&S.p.some(k=>CAREB.get(k.id)===b.id))return{key:'hp'+b.id,tile:b.ent,anim:'chat',roam:hofSpots(b)}}return r}}
// Versetzen: Hof neu suchen, Spielgeräte außerhalb fallen weg
{const o=moveB;moveB=function(b,x,y,rot){o(b,x,y,rot);if(isCare(b)){b.pt=hofCalc(b.type,b.x,b.y,b.rot,b.ent,b.id);b.yard=(b.yard||[]).filter(q=>b.pt.includes(ix(q.x,q.y)));b.fg=null;hofSet(b)}}}
// Alte Spielstände: Hof nachrüsten, überzählige Räume und Stellen zurücknehmen
function careFix(){for(const b of S.b){if(!isCare(b))continue;if((b.cl||0)>CLMAX){let r=0;for(let c=CLMAX+1;c<=b.cl;c++)r+=Math.round((b.type==='schule'?180:120)*c*priceI());S.pts+=r;b.cl=CLMAX;news(`${DB(b).n}: Es gibt jetzt höchstens zwei Gruppenräume. ${r} Punkte für die übrigen Ausbauten kamen zurück.`)}
  const ws=workers(b).sort((a,c)=>a.id-c.id);for(const p of ws.slice(careRooms(b))){p.job=null;news(`${pName(p)} hat im ${DB(b).n} keine eigene Gruppe mehr und sucht eine neue Arbeit.`)}
  if(!b.pt&&b.ent){b.pt=hofCalc(b.type,b.x,b.y,b.rot,b.ent,b.id);hofSet(b)}}}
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
 const wait=S.p.filter(p=>{const a=ageFr(p);return(kg?a>=2.5&&a<6:a>=6&&a<18)&&!CKG.has(p.id)&&!CSC.has(p.id)}).length;
 let h=`<div class="kasse"><b>${n} ${n===1?'Kind':'Kinder'} in ${G.length===2?'zwei':'einer'} ${G.length===2?(kg?'Gruppen':'Klassen'):GN}</b><p>Jeder Raum hat eine ${KR} für bis zu ${per} Kinder. Sind es weniger, teilen sie sich gleichmäßig auf die Räume auf.</p>`;
 if(!G.length)h+=`<p style="color:var(--acc)">Noch keine ${KR} angestellt, darum bleiben die Kinder zu Hause.</p>`;
 G.forEach((g,i)=>{h+=`<p><b>${GN} ${i+1}</b> · ${esc(pName(g.t))}: ${g.kids.length} von ${per} Kindern${g.kids.length?(()=>{const a=Math.floor(Math.min(...g.kids.map(k=>ageFr(k)))),e=Math.floor(Math.max(...g.kids.map(k=>ageFr(k))));return a===e?` (${a} Jahre)`:` (${a} bis ${e} Jahre)`})():''}</p>`});
 if(G.length<rm)h+=`<p>Raum ${G.length+1} steht leer, es fehlt eine ${KR}.</p>`;
 if(wait)h+=`<p>${wait} ${wait===1?'Kind wartet':'Kinder warten'} auf einen Platz.</p>`;
 h+=`<p><b>Tagesablauf:</b> ${kg?'Ab 8 Uhr Spielen und Basteln, um 10 Uhr in den Hof, um 12 Uhr Mittagessen aus der eigenen Küche, danach Ruhe, um halb drei wieder raus.':'Unterricht ab 8 Uhr, um 10 Uhr große Pause im Hof, um 12 Uhr Mittagessen aus der eigenen Küche, danach kurz raus. Nachmittags lernen hier Erwachsene einen Beruf.'}</p>`;
 h+=`<p><b>${HOF}:</b> ${hofTiles(b).length} Felder, eingezäunt. Für zwei volle ${kg?'Gruppen':'Klassen'} braucht es mindestens ${HOFN[b.type]}.</p><div class="row" style="margin:0">`;
 h+=rm<2?`<button class="btn light" data-clup${S.pts<clCost(b)?' disabled':''}>Zweiter ${kg?'Gruppenraum':'Klassenraum'}: +${per} Plätze, eine Stelle mehr · ${clCost(b)}</button>`:'';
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
