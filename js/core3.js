// ---------- Figuren & Tiere (nur Anzeige) ----------
const A=new Map();
function bfs(s,t){if(!inMap(...s)||!inMap(...t))return[t];const si=ix(s[0],s[1]),ti=ix(t[0],t[1]);if(si===ti)return[t];if(!walkable(si)||!walkable(ti))return[t];const prev=new Int32Array(NN).fill(-1),q=[si];prev[si]=si;
 for(let k=0;k<q.length;k++){const c=q[k];if(c===ti)break;const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev[n]<0&&walkable(n)){prev[n]=c;q.push(n)}}}
 if(prev[ti]<0)return[t];const p=[];for(let c=ti;c!==prev[c];c=prev[c])p.push([tX(c),tY(c)]);return p.reverse()}
const plazaSpot=(b,k1,k2)=>{let t=bTiles(b);if(BT[b.type].plaza){const cx=b.x+1.5,cy=b.y+1.5,bl=new Set([(b.x+1)+','+(b.y+1)]);const add=o=>bl.add(Math.floor(cx+o[0])+','+Math.floor(cy+o[1]));
 if(typeof DECO_OFF!=='undefined')for(const id of S.decor||[])if(DECO_OFF[id])add(DECO_OFF[id]);const te=typeof tempActive==='function'&&tempActive();if(te){if(te.id==='zirkus')add([-1.1,-1.1]);if(te.id==='kasperle')add([.95,-.95]);if(te.id==='kegeln'){add([-1.2,-.8]);add([-1.2,.2]);add([-1.2,1])}}
 const t2=t.filter(([x,y])=>!bl.has(x+','+y));if(t2.length)t=t2}return t[(hsh(k1,k2)*t.length)|0]};
let CARE=new Set(),CAREDAY=-1;
function targetOf(p,g){const h=g%24,day=Math.floor(g/24),dow=day%7,sl=hsh(p.id,3),home=byId(p.home),a=ageOf(p),bad=badWx(g);
 const homeT=home&&home.ent&&built(home)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'x',tile:ROADS.length?[tX(ROADS[p.id%ROADS.length]),tY(ROADS[p.id%ROADS.length])]:START,anim:'chat'};
 if(p.sick)return homeT;const pz=plazaB();
 if(festActive()&&pz&&h>7&&h<23.6&&a>=2){const sp=plazaSpot(pz,p.id,S.fest.until);return{key:'fest'+sp,tile:sp,anim:'dance'}}
 if(CAREDAY!==day){CAREDAY=day;CARE=careStay2(dow)}
 if(!p.kid){const pi=parentInst(p,g);if(pi)return pi}else if(ageFr(p,g)<10){const ki=kidInst(p,g);if(ki)return ki}
 const [r0,s0]=SUNT[SEA];if(h<r0-1.2+sl||h>=21.3+sl*1.5)return homeT;
 if(!p.kid&&worksOn(p,dow,CARE)&&h>=7.3+sl*.6&&h<17+sl*.5){const b=byId(p.job);if(b&&built(b)&&!b.dec&&b.ent){const o=BT[b.type].out;if(p.train&&h>=13&&h<16){const sc=S.b.find(x=>x.type==='schule'&&x.ent);if(sc)return{key:'s',tile:sc.ent,hide:true}}return{key:'w'+b.id,tile:b.ent,hide:!o,anim:o,roam:o?workSpots(b):null}}}
 {const cg=churchGoer(p,g);if(cg)return cg;const gv=graveVisit(p,g);if(gv)return gv;const pg=partyGuest(p,g);if(pg)return pg;const dg=dinnerGuest(p,g);if(dg)return dg}
 {const ct=carerTarget(p,g,home);if(ct)return ct}
 {const fg=famGuard(p,g,home,homeT);if(fg)return fg}
 if(p.kid){const vk=visitKid(p,g);if(vk)return vk;const kt=kidTarget(p,g,home);if(kt)return kt;return homeT}
 {const ay=adultYard(p,g,home);if(ay)return ay}
 if(h>=17.3&&h<19.8&&dow<6){const tg=S.b.find(b=>b.tr&&b.tr.includes(p.id)&&built(b)&&b.ent);if(tg&&(!bad||tg.type==='liederhalle')){const D=DISC.find(x=>x.id===BT[tg.type].ground);return tg.type==='liederhalle'||tg.type==='rennbahn'?{key:'t'+tg.id,tile:tg.ent,hide:true}:{key:'t'+tg.id,tile:tg.ent,anim:D.an}}}
 if(!p.kid&&h>=10&&h<17.3&&(p.friends.length||p.aff)&&hsh(p.id*7,day*9+Math.floor(h/2))<(p.aff?.35:.22)){const fid=p.aff&&hsh(p.id,day)<.5?p.aff:p.friends[(hsh(p.id,day+Math.floor(h/2))*p.friends.length)|0],f=S.p.find(x=>x.id===fid),fh=f&&byId(f.home);
  if(fh&&fh.ent&&built(fh)&&fh.id!==p.home)return{key:'v'+fh.id,tile:fh.ent,hide:true}}
 {const te=!bad&&typeof tempActive==='function'&&tempActive();if(te&&pz&&h>=16&&h<21&&hsh(p.id,day+3)<.45){const sp=plazaSpot(pz,p.id+7,day);return{key:'tp'+te.id,tile:sp,anim:te.an}}}
 if(h>=17.5){const ms=S.b.filter(b=>BT[b.type].kind==='meet'&&built(b)&&!(bad&&(BT[b.type].open||BT[b.type].plaza||b.type==='eislauf'||b.type==='rennbahn'||b.type==='biergarten')));if(ms.length&&hsh(p.id,day)<.65){const wt=ms.map(b=>(BT[b.type].sea||[1,1,1,1])[SEA]),tot=wt.reduce((s,v)=>s+v,0);let rr=hsh(day,p.id)*tot,m=ms[ms.length-1];for(let i=0;i<ms.length;i++){rr-=wt[i];if(rr<=0){m=ms[i];break}}
  if(BT[m.type].open)return{key:'m'+m.id,tile:m.ent,skate:m,anim:'chat'};
  if(BT[m.type].plaza)return{key:'m'+m.id,tile:plazaSpot(m,p.id,1),anim:'chat'};return m.type==='eislauf'?{key:'m'+m.id,tile:m.ent,skate:SEA===0||SEA===2?m:null,anim:SEA===0||SEA===2?null:'chat'}:{key:'m'+m.id,tile:m.ent,hide:true}}}
 const blk=Math.floor(h/1.5);if(!bad&&hsh(p.id,day*20+blk)<.5&&ROADS.length){if(pz&&hsh(p.id,blk+day)<.6)return{key:'st'+blk,tile:plazaSpot(pz,blk,p.id),anim:'chat'};
  const r=ROADS[(hsh(p.id*3,blk+day)*ROADS.length)|0];return{key:'st'+blk,tile:[tX(r),tY(r)],anim:'chat'}}
 return homeT}
function updAgents(dt,g){for(const p of S.p){let a=A.get(p.id);const tg=targetOf(p,g);
 if(!a){const ar=p.arr&&ROADS.length;delete p.arr;const st=ar?[tX(ROADS[0]),tY(ROADS[0])]:tg.tile;a={x:st[0]+.5,y:st[1]+.5,tx:st[0],ty:st[1],path:[],key:ar?'':tg.key,hide:ar?false:!!tg.hide,anim:ar?null:tg.anim||null,skate:ar?null:tg.skate||null,ph:rnd()*6,o:(hsh(p.id,9)-.5)*.45,mv:false,goal:ar?null:tg,rt:rnd()*3};A.set(p.id,a)}
 if(tg.key!==a.key||a.nv!==netVer&&a.path.length){a.key=tg.key;a.nv=netVer;{const cx=Math.floor(a.x),cy=Math.floor(a.y);if(inMap(cx,cy)&&!walkable(ix(cx,cy))&&a.goal&&a.goal.roam){const pre=roamPath([cx,cy],null);if(pre&&pre.length){const r0=pre[pre.length-1];a.path=[...pre,...bfs(r0,tg.tile)];a.tx=cx;a.ty=cy}else a.path=bfs([a.tx,a.ty],tg.tile)}else a.path=bfs([a.tx,a.ty],tg.tile)}a.goal=tg;a.hide=false;a.anim=null;a.skate=null;a.rp=null;a.rt=0}
 else if(a.goal&&tg.roam)a.goal.roam=tg.roam;
 a.mv=false;if(a.path.length){const w=a.path[0],gx=w[0]+.5+a.o*.6,gy=w[1]+.5-a.o*.6,dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy),st=1.6*dt;a.mv=true;a.ph+=dt*11;
  if(d<=st||d>6){a.x=gx;a.y=gy;a.tx=w[0];a.ty=w[1];a.path.shift();if(!a.path.length&&a.goal){a.hide=!!a.goal.hide;a.anim=a.goal.anim||null;a.skate=a.goal.skate||null;a.rt=1+rnd()*4}}else{a.x+=dx/d*st;a.y+=dy/d*st}}
 else if(a.goal&&a.goal.roam&&a.goal.roam.length&&!a.hide&&!a.skate){if(!a.rp){a.rt=(a.rt||0)-dt;if(a.rt<=0){const r0=a.goal.roam[(rnd()*a.goal.roam.length)|0],tt=[Math.floor(r0[0]),Math.floor(r0[1])],pp=roamPath([Math.floor(a.x),Math.floor(a.y)],tt);
   if(pp){a.rp=pp.map(q=>[q[0]+.5+(rnd()-.5)*.3,q[1]+.5+(rnd()-.5)*.3]);a.rp.push([r0[0]+(rnd()-.5)*.4,r0[1]+(rnd()-.5)*.4]);a.anim=null}else a.rt=3}}
  else{const w=a.rp[0],dx=w[0]-a.x,dy=w[1]-a.y,d=Math.hypot(dx,dy),st=1.1*dt;if(d<=st||d>3){a.x=w[0];a.y=w[1];a.tx=Math.floor(w[0]);a.ty=Math.floor(w[1]);a.rp.shift();if(!a.rp.length){a.rp=null;a.anim=a.goal.anim||null;a.rt=5+rnd()*12}}else{a.mv=true;a.ph+=dt*10;a.x+=dx/d*st;a.y+=dy/d*st}}}}
 for(const id of A.keys())if(!S.p.some(p=>p.id===id))A.delete(id)}
const TRAF=[];
function updTraffic(dt){let n2=0,n3=0;for(const i of ROADS){if(ROAD[i]>=2)n2++;if(ROAD[i]>=3)n3++}
 const want=[...Array(Math.min(4,n2/10|0)).fill(2),...Array(Math.min(2,n3/12|0)).fill(3)];while(TRAF.length>want.length)TRAF.pop();
 for(let k=0;k<want.length;k++){if(!TRAF[k]||TRAF[k].lv!==want[k]||TRAF[k].nv!==netVer&&!(ROAD[TRAF[k].t]>=want[k])){const c=ROADS.filter(i=>ROAD[i]>=want[k]);if(!c.length)continue;const s=pick(c);TRAF[k]={lv:want[k],x:tX(s)+.5,y:tY(s)+.5,t:s,prev:-1,c:pick(COATS),nv:netVer}}
  const v=TRAF[k],tx=tX(v.t)+.5,ty=tY(v.t)+.5,dx=tx-v.x,dy=ty-v.y,d=Math.hypot(dx,dy),st=(v.lv===3?1.3:1.1)*dt;
  if(d<=st||d>3){v.x=tx;v.y=ty;const x=tX(v.t),y=tY(v.t),opts=NB.map(([a,b])=>[x+a,y+b]).filter(([a,b])=>inMap(a,b)&&ROAD[ix(a,b)]>=v.lv).map(([a,b])=>ix(a,b));
   const o2=opts.filter(i=>i!==v.prev);v.prev=v.t;v.t=o2.length?pick(o2):opts.length?opts[0]:v.t}else{v.x+=dx/d*st;v.y+=dy/d*st;v.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3)}}}
const DEER=[];
function wildOK(x,y){if(!inMap(x,y))return false;const i=ix(x,y);if(TT[i]||ELEV[i]||OCC[i]||ROAD[i]||TREE[i])return false;let tr=0;for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){if(!inMap(x+k,y+j))continue;const q=ix(x+k,y+j);if(OCC[q]||ROAD[q]||PLZ[q])return false;if(Math.abs(j)<=2&&Math.abs(k)<=2&&TREE[q]&&TREE[q]!==4)tr++}return tr>=3}
const wildType=()=>{const r=rnd();return r<.12?'hirsch':r<.27?'fuchs':'reh'};
const freeT=(x,y)=>{if(!inMap(x,y))return false;const i=ix(x,y);return!TT[i]&&!ELEV[i]&&!OCC[i]&&!TREE[i]};
function spawnWild(){for(let t=0;t<80;t++){const x=GX0+(rnd()*GW|0),y=GY0+(rnd()*GH|0);if(wildOK(x,y)){DEER.push({x:x+.5,y:y+.5,tx:x+.5,ty:y+.5,w:rnd()*5,ph:0,t:wildType()});return}}}
function updDeer(dt){if(!DEER.length)for(let k=0;k<8;k++)spawnWild();
 for(let n=DEER.length-1;n>=0;n--){const d=DEER[n];if(!d.t)d.t='reh';if(!d.vis&&!wildOK(Math.floor(d.x),Math.floor(d.y))&&!wildOK(Math.floor(d.tx),Math.floor(d.ty))){DEER.splice(n,1);continue}if(d.w>0){d.w-=dt;continue}const dx=d.tx-d.x,dy=d.ty-d.y,l=Math.hypot(dx,dy);
  if(l<.05){d.w=3+rnd()*8;if(d.vis){d.vis--;if(!d.vis){d.home=null}}
   const visit=!d.vis&&rnd()<(d.t==='fuchs'?.05:.02),r=visit||!wildOK(Math.floor(d.x),Math.floor(d.y))?10:3;
   for(let t=0;t<14;t++){const x=Math.floor(d.x+(rnd()-.5)*2*r),y=Math.floor(d.y+(rnd()-.5)*2*r);if(visit||d.vis?freeT(x,y)&&!wildOK(x,y):wildOK(x,y)){d.tx=x+.5;d.ty=y+.5;if(visit)d.vis=2;break}}
}
  else{const sp=(d.t==='fuchs'?.9:.7)*(d.vis?1.3:1),st=Math.min(l,sp*dt);d.x+=dx/l*st;d.y+=dy/l*st;d.ph+=dt*(d.t==='fuchs'?12:9);d.f=dx-dy>0?1:-1}}
 if(DEER.length<6&&rnd()<dt*.05)spawnWild()}
// Freischaltungen, Ausstattung, Tiere
const hasBuilt=t=>S.b.some(b=>b.type===t&&built(b));
function reqMsg(t){const d=BT[t];if(pop()<d.u)return`ab ${d.u} Einwohnern`;const m=(d.req||[]).filter(r=>!hasBuilt(r));return m.length?'braucht '+m.map(r=>BT[r].n).join(' und '):''}
// Einrichtung kommt aus den Gewerben im Dorf: wer Möbel will, braucht eine Schreinerei, für Teppiche Schafe oder eine Weberei und so weiter
const ITEMREQ={B:['schreiner'],M:['kraemer'],H:['schreiner','kraemer'],E:['weberei','toepfer']};
const SLOTREQ={ofen:{B:'schmiede',M:'schmiede',H:'steinbruch',E:'toepfer'},boden:'schafe',vorhang:'weberei',musik:'schreiner',tapete:'papiermuehle',sitz:{M:'weberei',H:'weberei',E:'weberei'},sitz2:{G:'schreiner',M:'weberei',H:'weberei',E:'weberei'},spiel:'schreiner',schrank:'schreiner',licht:{G:'imker'}};
const hasSheep=()=>S.b.some(b=>(b.animals||[]).some(a=>a.t==='schaf'))||hasBuilt('weberei');
function itemLock(it){const sr=SLOTREQ[it.slot],s1=typeof sr==='object'?sr[it.s]:it.s==='G'?null:sr;const m=[...(it.s==='G'?[]:ITEMREQ[it.s]),s1].filter(Boolean).filter(r=>r==='schafe'?!hasSheep():!hasBuilt(r));return m.length?'braucht '+[...new Set(m)].map(r=>r==='schafe'?'Schafe im Dorf':BT[r].n).join(', '):''}
const upLvl=(b,k)=>(b.up&&b.up[k])||0;
const upCostOf=(b,k)=>Math.round(Math.max(20,BT[b.type].cost*.12)*(upLvl(b,k)+1)*priceI()*(k==='spez'?1.6:1));
const spz=(b,e)=>upEff(b.type)===e?upLvl(b,'spez'):0;
const spzSum=e=>S.b.reduce((s,b)=>s+(built(b)?spz(b,e):0),0);
const upMul=b=>1+.02*WUP.reduce((s,[k])=>s+upLvl(b,k),0)+.03*spz(b,'out');
const animTypes=t=>Object.keys(ANIM).filter(a=>ANIM[a].at.includes(t));
const pastures=b=>S.b.filter(k=>k.type==='koppel'&&built(k)&&Math.hypot(k.x+1.5-(b.x+BT[b.type].w/2),k.y+1-(b.y+BT[b.type].h/2))<=7);
const stallCap=b=>4+2*spz(b,'stall');
const animCap=b=>stallCap(b)+4*pastures(b).length;
const animMul=b=>{const n=(b.animals||[]).filter(a=>a.t==='pferd').length-(b.type==='hof'&&typeof rentedFrom==='function'?rentedFrom(b):0);return 1+Math.min(.2,n*ANIM.pferd.boost)};
const onPasture=(b,g)=>{const h=(g==null?gNow():g)%24;return SEA!==0&&h>7&&h<18.5&&pastures(b).length>0};
function animObj(t,age){const A0=ANIM[t],W=curW(),ag=age!=null?age:A0.good?1:3,born=W-Math.round(ag*52),life=A0.life[0]+rnd()*(A0.life[1]-A0.life[0]);
 const used=new Set(S.b.flatMap(b=>(b.animals||[]).map(a=>a.n)));const nm=A0.names?A0.names.filter(n=>!used.has(n)):[];
 return{id:S.nid++,t,born,die:Math.max(W+20,born+Math.round(life*52)),n:A0.names?(nm.length?pick(nm):pick(A0.names)):'',e:0}}
const pastF=b=>SEA===0?.8:pastures(b).length?1.25:1;
function animDay(b){const an=b.animals||[],per={};let pts=0;const pf=pastF(b);for(const a of an){const A0=ANIM[a.t];if(!A0||!A0.good)continue;const v=A0.per*A0.price*pf;per[a.id]=v;pts+=v}return{pts,per,pf}}
function goodsOf(b){const m={},pf=pastF(b);for(const a of b.animals||[]){const A0=ANIM[a.t];if(!A0.good)continue;m[A0.good]=m[A0.good]||{n:0,u:A0.unit,pts:0};m[A0.good].n+=A0.per*pf;m[A0.good].pts+=A0.per*A0.price*pf}return m}
function fixState(){S.council=S.council||[];if(S.mayor===undefined)S.mayor=null;if(S.lastMkt==null)S.lastMkt=-999;
 for(const p of S.p){if(!p.clans)p.clans=[p.fam];if(p.native==null)p.native=false;if(!p.tal)p.tal=mkTal();if(!p.sk)p.sk={holz:0,lauf:0,eis:0,sang:0};if(p.spend==null)p.spend=Math.round((.1+rnd()*.15)*100)/100;if(p.wins==null)p.wins=0}
 S.res=S.res||{};S.paper=S.paper||[];S.wl=S.wl||[];S.fights=S.fights||[];S.kgroups=S.kgroups||[];S.graves=S.graves||[];plusFix();ordFix();for(const p of S.p){if(typeof p.rel==='number'){p.fth=p.rel;p.rel=null}if(!isFinite(p.sat))p.sat=60;p.sk=p.sk||{};if(p.sk.reit==null)p.sk.reit=0;p.tal=p.tal||{};if(p.tal.reit==null)p.tal.reit=Math.round((.15+.85*Math.pow(hsh(p.id,47),1.3))*100)/100}kgFix();pickSeaDir();seaify();if(S.max===150)S.max=MAXPOPN;if(S.max===250)S.max=MAXPOP0;for(const p of S.p)if(isTeen(p)&&p.wd.slice(0,5).some(Boolean))p.wd=[0,0,0,0,0,1,0];fixApts();for(const b of S.b){if(BT[b.type].kind==='work'&&!b.founder){const w=workers(b)[0];if(w){b.founder=w.id;b.ffam=w.fam;b.fname=pName(w)}}}if(!S.inv0){S.inv0=1;for(const b of S.b)if(INPUT[b.type]&&!b.inv){b.inv={};for(const k in INPUT[b.type])b.inv[k]=INPUT[b.type][k]*10}}if(S.vid==null)S.vid=0;if(!S.vname)S.vname='Frostwald';if(!S.max)S.max=S.vid?MAXPOPN:MAXPOP0;S.nb=S.nb||{};S.team=S.team||{};if(S.lastComp==null)S.lastComp=-999;
 for(const b of S.b){if(!b.animals)continue;b.animals=b.animals.filter(a=>typeof a!=='string'||ANIM[a]).map(a=>typeof a==='string'?animObj(a):a)}
 const hof=S.b.find(b=>b.type==='hof');if(hof&&!S.cows0){S.cows0=1;hof.animals=hof.animals||[];if(!hof.animals.some(a=>a.t==='kuh'))hof.animals.unshift(animObj('kuh',4),animObj('kuh',2))}}

// Verwandtschaft
const kin=(a,b)=>(a.clans||[a.fam]).some(c=>(b.clans||[b.fam]).includes(c));
const REL={cousin:['Cousin','Cousine'],onkel:['Onkel','Tante'],neffe:['Neffe','Nichte'],bruder:['Bruder','Schwester']};
const RELB={cousin:'cousin',onkel:'neffe',neffe:'onkel',bruder:'bruder'};
function relative(h){const free=BT[h.type].cap-dwellers(h).length;if(free<1)return false;const pool=adults().filter(p=>ageOf(p)>=19);if(!pool.length)return false;
 const r=pick(pool),ra=ageOf(r),ks=['cousin','cousin','onkel','neffe'];if(!r.native)ks.push('bruder','bruder');let k=pick(ks);
 if(k==='onkel'&&ra>52)k='cousin';if(k==='neffe'&&ra<40)k='cousin';
 const age=clamp(k==='onkel'?ra+16+(rnd()*14|0):k==='neffe'?ra-18-(rnd()*12|0):k==='bruder'?ra+(rnd()*16-8|0):ra+(rnd()*20-10|0),19,72);
 const sex=rnd()<.5?'m':'f',sur=k==='bruder'||(k==='onkel'&&rnd()<.5)?(r.sur0||r.sur):freeSur(),fam=S.nid++;
 const p=mkP({sur,fam,home:h.id,sex,age,clans:[...(r.clans||[r.fam])],rel:{id:r.id,k}});if(rnd()<.25)p.edu=pick(QUALS);p.arr=1;S.p.push(p);ensureBeds();
 const lbl=REL[k][sex==='f'?1:0];news(`${pName(p)} zieht ins Dorf – ${sex==='f'?'die':'der'} ${lbl} von ${r.first}.`);toast(`${r.first} bekommt Besuch für immer: ${lbl} ${p.first}`);return true}
function relsOf(p){const out=[];if(p.rel){const r=S.p.find(q=>q.id===p.rel.id);if(r)out.push({p:r,t:REL[RELB[p.rel.k]][r.sex==='f'?1:0]})}
 for(const q of S.p)if(q.rel&&q.rel.id===p.id)out.push({p:q,t:REL[q.rel.k][q.sex==='f'?1:0]});return out}

// Gemeinde
const councilMax=()=>{const n=pop();return n>=100?9:n>=50?4:0};
const mayorOK=()=>pop()>=20;
function govTrim(){S.council=(S.council||[]).filter(id=>S.p.some(p=>p.id===id&&!p.kid)&&id!==S.mayor);if(S.council.length>councilMax())S.council.length=councilMax();
 if(S.mayor&&!S.p.some(p=>p.id===S.mayor))S.mayor=null}
function govBonus(b){if(!S.mayor&&!(S.council||[]).length)return{v:0};let v=0,t=[];const m=S.p.find(p=>p.id===S.mayor),mb=m&&m.job&&byId(m.job);
 if(m&&mayorOK()&&mb&&mb.type===b.type){v+=.08;t.push('Bürgermeister')}
 const cn=(S.council||[]).map(id=>S.p.find(p=>p.id===id)).filter(p=>p&&p.job&&byId(p.job)&&byId(p.job).type===b.type).length;if(cn){v+=.03*cn;t.push(cn>1?cn+' Ratsmitglieder':'Gemeinderat')}
 return{v:Math.min(.2,v),t:t.join(' & ')||''}}

// Markttag
const MKT_COOL=336;
const mktCool=()=>Math.max(0,S.lastMkt+MKT_COOL-gNow());
const mktStock=()=>S.b.reduce((s,b)=>s+(b.mkt||0),0);
const mktStalls=()=>S.b.filter(b=>(b.mkt||0)>=1).length;
function holdMarket(){const pz=plazaB(),st=mktStock(),fee=mktFee();if(!pz||mktCool()>0||festActive()||S.pts<fee)return false;const n=mktStalls(),rev=Math.round(st*1.4);
 for(const b of S.b)b.mkt=0;S.pts+=rev-fee;const mb=marketBuy();const g=gNow();S.lastMkt=g;S.fest={id:'markttag',until:g+4};const bon=Math.min(12,3+n*1.5)|0;
 for(const p of S.p){p.sat=clamp(p.sat+bon,0,100);p.fb=Math.max(p.fb||0,.25)}for(let k=0;k<3;k++)tryFriend(.5,'auf dem Markt');
 press('Markttag auf dem Dorfplatz',`${n} Stände boten ihre Waren an und nahmen ${rev} Punkte ein.`);news(`Markttag: ${n} Stände verkaufen Waren für ${rev} Punkte (Standgeld ${fee}). Die Gewerbe kaufen Rohstoffe: ${mb.local} Punkte im Dorf, ${mb.trade} Punkte bei fremden Händlern.${mb.miss?` Es fehlte noch Ware für ${mb.miss} Einheiten.`:''} Alle +${bon} Zufriedenheit.`);{const net=rev-fee+mb.local;toast(`Markttag! ${net>=0?'+':''}${net} Punkte, Zufriedenheit +${bon}`)};return{rev,bon,mb,fee}}

// Affären (selten) und Drama (noch seltener)
function affairs(){for(const p of S.p){if(p.kid||!p.partner)continue;
  if(p.aff){const q=S.p.find(x=>x.id===p.aff);if(!q){p.aff=null;continue}if(p.id>q.id)continue;
   if(rnd()<.008){p.aff=null;q.aff=null;continue}
   if(rnd()<.003){drama(p,q);continue}continue}
  if(ageOf(p)>60||rnd()>.0012)continue;const fr=p.friends.map(id=>S.p.find(x=>x.id===id)).filter(q=>q&&!q.kid&&!q.aff&&q.id!==p.partner&&!kin(p,q)&&ageOf(q)<60);
  if(fr.length){const q=pick(fr);p.aff=q.id;q.aff=p.id}}}
function drama(p,q){p.aff=null;q.aff=null;const wp=S.p.find(x=>x.id===p.partner),wq=q.partner&&S.p.find(x=>x.id===q.partner);
 for(const w of[wp,wq])if(w){w.sat=clamp(w.sat-25,0,100);w.friends=w.friends.filter(id=>id!==p.id&&id!==q.id)}p.sat=clamp(p.sat-12,0,100);q.sat=clamp(q.sat-12,0,100);
 let s=`Skandal! Die Affäre von ${pName(p)} und ${pName(q)} ist aufgeflogen.`;const split=[];
 for(const[x,w]of[[p,wp],[q,wq]])if(w&&rnd()<.55){x.partner=null;w.partner=null;split.push(`${w.first} hat sich von ${x.first} getrennt`);const h=byId(x.home);if(h&&w.home===x.home){const nh=freeSlot(h,x.preg?2:1);if(nh){x.home=nh.h.id;x.apt=nh.i;split.push(`${x.first} zieht aus`)}}}
 if(split.length)s+=' '+split.join(', ')+'.';news(s);toast('Skandal im Dorf! Eine Affäre ist aufgeflogen.');press('Skandal im Dorf!',s);ensureBeds()}
