function updAgents(dt,g){for(const p of S.p){let a=A.get(p.id);const tg=targetOf(p,g);
 if(!a){const ar=p.arr&&ROADS.length;delete p.arr;const st=ar?[tX(ROADS[0]),tY(ROADS[0])]:tg.tile;a={x:st[0]+.5,y:st[1]+.5,tx:st[0],ty:st[1],path:[],key:ar?'':tg.key,hide:ar?false:!!tg.hide,anim:ar?null:tg.anim||null,skate:ar?null:tg.skate||null,ph:rnd()*6,o:(hsh(p.id,9)-.5)*.45,mv:false,goal:ar?null:tg,rt:rnd()*3};A.set(p.id,a)}
 if(tg.key!==a.key||a.nv!==netVer&&a.path.length){a.key=tg.key;a.nv=netVer;{const cx=Math.floor(a.x),cy=Math.floor(a.y);if(inMap(cx,cy)&&!walkable(ix(cx,cy))&&a.goal&&a.goal.roam){const pre=roamPath([cx,cy],null);if(pre&&pre.length){const r0=pre[pre.length-1];a.path=[...pre,...bfs(r0,tg.tile)];a.tx=cx;a.ty=cy}else a.path=bfs([a.tx,a.ty],tg.tile)}else a.path=bfs([a.tx,a.ty],tg.tile)}a.goal=tg;a.hide=false;a.anim=null;a.skate=null;a.rp=null;a.rt=0}
 else if(tg.hide&&!a.hide&&a.goal&&!a.goal.hide&&!a.path.length){a.goal=tg;a.rp=null;a.anim=null;a.skate=null;a.path=bfs([a.tx,a.ty],tg.tile);if(!a.path.length)a.hide=true}
 else if(!tg.hide&&a.hide&&a.goal&&a.goal.hide&&!a.path.length){a.goal=tg;a.hide=false;a.anim=tg.anim||null;a.rt=rnd()*2}
 else if(a.goal&&tg.roam)a.goal.roam=tg.roam;
 a.mv=false;{const nw=a.path.length?a.path[0]:a.rp&&a.rp[0];if(nw){const cx=Math.floor(a.x),cy=Math.floor(a.y),nx=Math.floor(nw[0]),ny=Math.floor(nw[1]);if((cx!==nx||cy!==ny)&&Math.hypot(nw[0]-a.x,nw[1]-a.y)<1.3&&typeof gateTouch==='function')gateTouch(cx,cy,nx,ny)}}
 if(a.path.length){const w=a.path[0],dp=a.path.length===1&&a.goal&&a.goal.hide&&typeof doorAt==='function'?doorAt(w):null,gx=dp?dp[0]:w[0]+.5+a.o*.6,gy=dp?dp[1]:w[1]+.5-a.o*.6,dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy),st=1.3*dt*(S.rs>.05&&typeof snowSpd==='function'?snowSpd(a):1);a.mv=true;a.ph+=dt*10;
  if(d<=st||d>6){a.x=gx;a.y=gy;a.tx=w[0];a.ty=w[1];a.path.shift();if(!a.path.length&&a.goal){a.hide=!!a.goal.hide;a.anim=a.goal.anim||null;a.skate=a.goal.skate||null;a.rt=1+rnd()*4}}else{a.x+=dx/d*st;a.y+=dy/d*st}}
 else if(a.goal&&a.goal.roam&&a.goal.roam.length&&!a.hide&&!a.skate){if(!a.rp){a.rt=(a.rt||0)-dt;if(a.rt<=0){const r0=a.goal.seq?a.goal.roam[(a.ri=(a.ri==null?-1:a.ri)+1)%a.goal.roam.length]:a.goal.roam[(rnd()*a.goal.roam.length)|0],tt=a.goal.via||[Math.floor(r0[0]),Math.floor(r0[1])],pp=roamPath([Math.floor(a.x),Math.floor(a.y)],tt);
   if(pp){a.rp=pp.map(q=>[q[0]+.5+(rnd()-.5)*.3,q[1]+.5+(rnd()-.5)*.3]);a.rp.push(a.goal.exact?[r0[0],r0[1]]:[r0[0]+(rnd()-.5)*.4,r0[1]+(rnd()-.5)*.4]);a.anim=a.goal.anim==='skate'?'skate':null}else a.rt=3}}
  else{const w=a.rp[0],dx=w[0]-a.x,dy=w[1]-a.y,d=Math.hypot(dx,dy),st=1.1*dt;if(d<=st||d>3){a.x=w[0];a.y=w[1];a.tx=Math.floor(w[0]);a.ty=Math.floor(w[1]);a.rp.shift();if(!a.rp.length){a.rp=null;a.anim=a.goal.anim||null;a.rt=a.goal.klo?1e9:a.goal.stroll?1.5+rnd()*5:5+rnd()*12}}else{a.mv=true;a.ph+=dt*10;a.x+=dx/d*st;a.y+=dy/d*st}}}}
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
const wBlk=(x,y)=>{if(!inMap(x,y))return true;const i=ix(x,y);return(OCC[i]&&!PLZ[i])||(TT[i]&&!BRIDGE[i])||ELEV[i]||TREE[i]===4||(typeof yardAt==='function'&&!!yardAt(i))};
// Zaunkanten: Schritt von Feld a nach b (auch schräg) geht nicht durch einen Gartenzaun
// geschlossene Tore zählen für Tiere wie Zaun
function fCross(ax,ay,bx,by){if(ax===bx&&ay===by||typeof fenceBlock!=='function')return false;const FB=fenceBlock();if(!FB.size&&!GATEB.size)return false;
 const e=(x0,y0,x1,y1)=>{if(!inMap(x0,y0)||!inMap(x1,y1))return false;const a=ix(x0,y0),b=ix(x1,y1),k=Math.min(a,b)+'|'+Math.max(a,b);return FB.has(k)||GATEB.has(k)&&!gateIsOpen(k)};
 if(ax===bx||ay===by)return e(ax,ay,bx,by);return(e(ax,ay,bx,ay)||e(bx,ay,bx,by))&&(e(ax,ay,ax,by)||e(ax,by,bx,by))}
const wLine=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0),n=Math.ceil(l/.3);let px=Math.floor(x0),py=Math.floor(y0);for(let k=1;k<=n;k++){const f=k/n,X=Math.floor(x0+(x1-x0)*f),Y=Math.floor(y0+(y1-y0)*f);if(wBlk(X,Y)||fCross(px,py,X,Y))return false;px=X;py=Y}return true};
function updDeer(dt){if(!DEER.length)for(let k=0;k<8;k++)spawnWild();
 for(let n=DEER.length-1;n>=0;n--){const d=DEER[n];if(!d.t)d.t='reh';if(!d.vis&&!wildOK(Math.floor(d.x),Math.floor(d.y))&&!wildOK(Math.floor(d.tx),Math.floor(d.ty))){DEER.splice(n,1);continue}if(d.w>0){d.w-=dt;continue}const dx=d.tx-d.x,dy=d.ty-d.y,l=Math.hypot(dx,dy);
  if(l<.05){d.w=3+rnd()*8;if(d.vis){d.vis--;if(!d.vis){d.home=null}}
   const visit=!d.vis&&rnd()<(d.t==='fuchs'?.05:.02),r=visit||!wildOK(Math.floor(d.x),Math.floor(d.y))?10:3;
   for(let t=0;t<14;t++){const x=Math.floor(d.x+(rnd()-.5)*2*r),y=Math.floor(d.y+(rnd()-.5)*2*r);if((visit||d.vis?freeT(x,y)&&!wildOK(x,y):wildOK(x,y))&&wLine(d.x,d.y,x+.5,y+.5)){d.tx=x+.5;d.ty=y+.5;if(visit)d.vis=2;break}}
}
  else{const sp=(d.t==='fuchs'?.9:.7)*(d.vis?1.3:1),st=Math.min(l,sp*dt),nx=d.x+dx/l*st,ny=d.y+dy/l*st;if(wBlk(Math.floor(nx),Math.floor(ny))&&!wBlk(Math.floor(d.x),Math.floor(d.y))||fCross(Math.floor(d.x),Math.floor(d.y),Math.floor(nx),Math.floor(ny))){d.tx=d.x;d.ty=d.y;continue}d.x=nx;d.y=ny;d.ph+=dt*(d.t==='fuchs'?12:9);d.f=dx-dy>0?1:-1}}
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
const upCostOf=(b,k)=>Math.round(Math.max(20,DB(b).cost*.12)*(upLvl(b,k)+1)*priceI()*(k==='spez'?1.6:1));
const spz=(b,e)=>upEff(b.type)===e?upLvl(b,'spez'):0;
const spzSum=e=>S.b.reduce((s,b)=>s+(built(b)?spz(b,e):0),0);
const upMul=b=>1+.02*WUP.reduce((s,[k])=>s+upLvl(b,k),0)+.03*spz(b,'out');
const animTypes=t=>Object.keys(ANIM).filter(a=>ANIM[a].at.includes(t));
const pastures=b=>S.b.filter(k=>k.type==='koppel'&&built(k)&&Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2))<=7);
const stallCap=b=>4+2*spz(b,'stall');
const animCap=b=>stallCap(b)+4*pastures(b).length;
const animMul=b=>{const n=(b.animals||[]).filter(a=>a.t==='pferd').length-(b.type==='hof'&&typeof rentedFrom==='function'?rentedFrom(b)*.5:0);return 1+Math.min(.2,n*ANIM.pferd.boost)};
const onPasture=(b,g)=>{const h=(g==null?gNow():g)%24;return SEA!==0&&h>7&&h<18.5&&pastures(b).length>0};
function animObj(t,age){const A0=ANIM[t],W=curW(),ag=age!=null?age:A0.good?1:3,born=W-Math.round(ag*52),life=A0.life[0]+rnd()*(A0.life[1]-A0.life[0]);
 const used=new Set(S.b.flatMap(b=>(b.animals||[]).map(a=>a.n)));const nm=A0.names?A0.names.filter(n=>!used.has(n)):[];
 return{id:S.nid++,t,born,die:Math.max(W+20,born+Math.round(life*52)),n:A0.names?(nm.length?pick(nm):pick(A0.names)):'',e:0}}
const pastF=b=>SEA===0?.8:pastures(b).length?1.25:1;
function animDay(b){const an=b.animals||[],per={};let pts=0;const pf=pastF(b);for(const a of an){const A0=ANIM[a.t];if(!A0||!A0.good)continue;const v=A0.per*A0.price*pf;per[a.id]=v;pts+=v}return{pts,per,pf}}
function goodsOf(b){const m={},pf=pastF(b);for(const a of b.animals||[]){const A0=ANIM[a.t];if(!A0.good)continue;m[A0.good]=m[A0.good]||{n:0,u:A0.unit,pts:0};m[A0.good].n+=A0.per*pf;m[A0.good].pts+=A0.per*A0.price*pf}return m}
function fixState(){S.council=S.council||[];if(S.mayor===undefined)S.mayor=null;if(S.lastMkt==null)S.lastMkt=-999;
 for(const p of S.p){if(!p.clans)p.clans=[p.fam];if(p.native==null)p.native=false;if(!p.tal)p.tal=mkTal();if(!p.sk)p.sk={holz:0,lauf:0,eis:0,sang:0};if(p.spend==null)p.spend=Math.round((.1+rnd()*.15)*100)/100;if(p.wins==null)p.wins=0}
 S.res=S.res||{};if(S.unlU==null)S.unlU=pop();if(!S.mBr){for(let i=0;i<NN;i++)if(BRIDGE[i])BRIDGE[i]=Math.max(BRIDGE[i],Math.min(3,ROAD[i]||1));S.mBr=1}if(!S.mBach){for(let i=0;i<NN;i++)if(TT[i]===2&&ROAD[i])BRIDGE[i]=1;S.mBach=1}S.paper=S.paper||[];S.wl=S.wl||[];S.fights=S.fights||[];S.kgroups=S.kgroups||[];S.graves=S.graves||[];plusFix();ordFix();if(typeof careFix==='function')careFix();for(const p of S.p){if(typeof p.rel==='number'){p.fth=p.rel;p.rel=null}if(!isFinite(p.sat))p.sat=60;p.sk=p.sk||{};if(p.sk.reit==null)p.sk.reit=0;p.tal=p.tal||{};if(p.tal.reit==null)p.tal.reit=Math.round((.15+.85*Math.pow(hsh(p.id,47),1.3))*100)/100}kgFix();pickSeaDir();seaify();if(S.max===150)S.max=MAXPOPN;if(S.max===250)S.max=MAXPOP0;for(const p of S.p)if(isTeen(p)&&p.wd.slice(0,5).some(Boolean))p.wd=[0,0,0,0,0,1,0];fixApts();for(const b of S.b){if(DB(b).kind==='work'&&!b.founder){const w=workers(b)[0];if(w){b.founder=w.id;b.ffam=w.fam;b.fname=pName(w)}}}if(!S.inv0){S.inv0=1;for(const b of S.b)if(INPUT[b.type]&&!b.inv){b.inv={};for(const k in INPUT[b.type])b.inv[k]=INPUT[b.type][k]*10}}if(S.vid==null)S.vid=0;if(!S.vname)S.vname='Frostwald';if(!S.max)S.max=S.vid?MAXPOPN:MAXPOP0;S.nb=S.nb||{};S.team=S.team||{};if(S.lastComp==null)S.lastComp=-999;
 for(const b of S.b){if(!b.animals)continue;b.animals=b.animals.filter(a=>typeof a!=='string'||ANIM[a]).map(a=>typeof a==='string'?animObj(a):a)}
 const hof=S.b.find(b=>b.type==='hof');if(hof&&!S.cows0){S.cows0=1;hof.animals=hof.animals||[];if(!hof.animals.some(a=>a.t==='kuh'))hof.animals.unshift(animObj('kuh',4),animObj('kuh',2))}}

// Verwandtschaft
const kin=(a,b)=>(a.clans||[a.fam]).some(c=>(b.clans||[b.fam]).includes(c));
const REL={cousin:['Cousin','Cousine'],onkel:['Onkel','Tante'],neffe:['Neffe','Nichte'],bruder:['Bruder','Schwester']};
const RELB={cousin:'cousin',onkel:'neffe',neffe:'onkel',bruder:'bruder'};
function relative(h){const free=DB(h).cap-dwellers(h).length;if(free<1)return false;const pool=adults().filter(p=>ageOf(p)>=19);if(!pool.length)return false;
 const r=pick(pool),ra=ageOf(r),ks=['cousin','cousin','onkel','neffe'];if(!r.native)ks.push('bruder','bruder');let k=pick(ks);
 if(k==='onkel'&&ra>52)k='cousin';if(k==='neffe'&&ra<40)k='cousin';
 const age=clamp(k==='onkel'?ra+16+(rnd()*14|0):k==='neffe'?ra-18-(rnd()*12|0):k==='bruder'?ra+(rnd()*16-8|0):ra+(rnd()*20-10|0),19,72);
 const sex=rnd()<.5?'m':'f',sur=k==='bruder'||(k==='onkel'&&rnd()<.5)?(r.sur0||r.sur):freeSur(),fam=S.nid++;
 const p=mkP({sur,fam,home:h.id,sex,age,clans:[...(r.clans||[r.fam])],rel:{id:r.id,k}});if(rnd()<.25){p.edu=pick(QUALS);eduFav(p)}p.arr=1;S.p.push(p);ensureBeds();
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
// 6.06: Verkaufen dürfen nur Betriebe, die Ware zurückgelegt haben und Leute haben, die am Stand stehen können (höchstens 8 Stände)
const mktSellers=()=>S.b.filter(b=>(b.mkt||0)>=1&&built(b)&&workers(b).some(p=>!p.sick)).sort((a,b)=>b.mkt-a.mkt||a.id-b.id).slice(0,8);
const mktStock=()=>mktSellers().reduce((s,b)=>s+(b.mkt||0),0);
const mktStalls=()=>mktSellers().length;
const mktMul=()=>1.4+(typeof merchantHere==='function'&&merchantHere(gNow())?.3:0);
function holdMarket(){const pz=plazaB(),sel=mktSellers(),st=mktStock(),fee=mktFee();if(!pz||mktCool()>0||plazaBusy()||!sel.length||S.pts<fee)return false;const n=sel.length,rev=Math.round(st*mktMul());
 for(const b of sel)b.mkt=0;S.pts+=rev-fee;const mb=marketBuy();const g=gNow();S.lastMkt=g;S.fest={id:'markttag',until:g+4,n,sel:sel.map(b=>b.id)};const bon=Math.min(12,3+n*1.5)|0;
 for(const p of S.p){p.sat=clamp(p.sat+bon,0,100);p.fb=Math.max(p.fb||0,.25)}for(let k=0;k<3;k++)tryFriend(.5,'auf dem Markt');
 press('Markttag auf dem Dorfplatz',`${n} Stände boten ihre Waren an und nahmen ${rev} Punkte ein.`);news(`Markttag: ${n} Stände verkaufen Waren für ${rev} Punkte (Kosten für den Markt ${fee}). Die Gewerbe kaufen Rohstoffe: ${mb.local} Punkte im Dorf, ${mb.trade} Punkte bei fremden Händlern.${mb.miss?` Es fehlte noch Ware für ${mb.miss} Einheiten.`:''} Alle +${bon} Zufriedenheit.`);{const net=rev-fee+mb.local;toast(`Markttag! ${net>=0?'+':''}${net} Punkte, Zufriedenheit +${bon}`)};return{rev,bon,mb,fee}}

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

// Lieferketten: Rohstofflager der Gewerbe, Rücklage, Einkauf am Markttag
const invCap=(b,k)=>Math.round(INPUT[b.type][k]*14*(1+.5*upLvl(b,'lager')));
const inpF=b=>1-.15*spz(b,'inp');
function inputAvail(b){const I=INPUT[b.type];if(!I)return 1;if(!b.inv)b.inv={};let a=1;for(const k in I)a=Math.min(a,(b.inv[k]||0)/(I[k]*inpF(b)));return clamp(a,0,1)}
function consume(b){const I=INPUT[b.type],wh=b.wh||0;b.wh=0;if(!I||!wh)return;b.inv=b.inv||{};const fr=Math.min(1,wh/(9*DB(b).slots));for(const k in I)b.inv[k]=Math.max(0,(b.inv[k]||0)-I[k]*fr*inpF(b))}
const fundTarget=b=>{const I=INPUT[b.type];if(!I)return 0;let s=0;for(const k in I)s+=invCap(b,k)*RES[k].v*1.25;return Math.round(s)};
// 6.07: dry=true rechnet nur (für die Schätzung im Marktpanel); save = was die Betriebe gegenüber dem direkten Händlerkauf sparen
function marketBuy(dry){let local=0,trade=0,miss=0,save=0;const want={},res={};
 for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;const inv=dry?{...(b.inv||{})}:(b.inv=b.inv||{});let fund=b.fund||0;
  for(const k in I){let def=Math.max(0,invCap(b,k)-(inv[k]||0));if(def<.5)continue;want[k]=(want[k]||0)+def;const have=(res[k]??(S.res[k]||0));
   const loc=Math.min(def,have,fund/RES[k].v);if(loc>0){inv[k]=(inv[k]||0)+loc;res[k]=have-loc;if(!dry)S.res[k]-=loc;const p=loc*RES[k].v;fund-=p;if(!dry)S.pts+=p;local+=p;save+=loc*RES[k].v*(TRADER_DIRECT-1);def-=loc}
   const tr=Math.min(def,fund/(RES[k].v*TRADER));if(tr>0){inv[k]=(inv[k]||0)+tr;const p=tr*RES[k].v*TRADER;fund-=p;trade+=p;save+=tr*RES[k].v*(TRADER_DIRECT-TRADER);def-=tr}
   if(def>.5)miss+=def}if(!dry)b.fund=fund}
 return{local:Math.round(local),trade:Math.round(trade),miss:Math.round(miss),save:Math.round(save),want}}
