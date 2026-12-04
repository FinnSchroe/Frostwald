function updAgents(dt,g){for(const p of S.p){let a=A.get(p.id);const tg=targetOf(p,g);
 if(!a){const ar=p.arr&&ROADS.length;delete p.arr;const st=ar?[tX(ROADS[0]),tY(ROADS[0])]:tg.tile;a={x:st[0]+.5,y:st[1]+.5,tx:st[0],ty:st[1],path:[],key:ar?'':tg.key,hide:ar?false:!!tg.hide,anim:ar?null:tg.anim||null,skate:ar?null:tg.skate||null,ph:rnd()*6,o:(hsh(p.id,9)-.5)*.45,mv:false};A.set(p.id,a)}
 if(tg.key!==a.key||a.nv!==netVer&&a.path.length){a.key=tg.key;a.nv=netVer;a.path=bfs([a.tx,a.ty],tg.tile);a.goal=tg;a.hide=false;a.anim=null;a.skate=null}
 a.mv=false;if(a.path.length){const w=a.path[0],gx=w[0]+.5+a.o*.6,gy=w[1]+.5-a.o*.6,dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy),st=1.6*dt;a.mv=true;a.ph+=dt*11;
  if(d<=st||d>6){a.x=gx;a.y=gy;a.tx=w[0];a.ty=w[1];a.path.shift();if(!a.path.length&&a.goal){a.hide=!!a.goal.hide;a.anim=a.goal.anim||null;a.skate=a.goal.skate||null}}else{a.x+=dx/d*st;a.y+=dy/d*st}}}
 for(const id of A.keys())if(!S.p.some(p=>p.id===id))A.delete(id)}
const TRAF=[];
function updTraffic(dt){let n2=0,n3=0;for(const i of ROADS){if(ROAD[i]>=2)n2++;if(ROAD[i]>=3)n3++}
 const want=[...Array(Math.min(4,n2/10|0)).fill(2),...Array(Math.min(2,n3/12|0)).fill(3)];while(TRAF.length>want.length)TRAF.pop();
 for(let k=0;k<want.length;k++){if(!TRAF[k]||TRAF[k].lv!==want[k]||TRAF[k].nv!==netVer&&!(ROAD[TRAF[k].t]>=want[k])){const c=ROADS.filter(i=>ROAD[i]>=want[k]);if(!c.length)continue;const s=pick(c);TRAF[k]={lv:want[k],x:tX(s)+.5,y:tY(s)+.5,t:s,prev:-1,c:pick(COATS),nv:netVer}}
  const v=TRAF[k],tx=tX(v.t)+.5,ty=tY(v.t)+.5,dx=tx-v.x,dy=ty-v.y,d=Math.hypot(dx,dy),st=(v.lv===3?1.3:1.1)*dt;
  if(d<=st||d>3){v.x=tx;v.y=ty;const x=tX(v.t),y=tY(v.t),opts=NB.map(([a,b])=>[x+a,y+b]).filter(([a,b])=>inMap(a,b)&&ROAD[ix(a,b)]>=v.lv).map(([a,b])=>ix(a,b));
   const o2=opts.filter(i=>i!==v.prev);v.prev=v.t;v.t=o2.length?pick(o2):opts.length?opts[0]:v.t}else{v.x+=dx/d*st;v.y+=dy/d*st;v.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3)}}}
const DEER=[];
function updDeer(dt){if(!DEER.length)for(let k=0;k<8;k++){for(let t=0;t<40;t++){const x=GX0+(rnd()*GW|0),y=GY0+(rnd()*GH|0),i=ix(x,y);if(!TT[i]&&!ELEV[i]&&!OCC[i]&&!ROAD[i]&&Math.hypot(x-START[0],y-START[1])>9){DEER.push({x:x+.5,y:y+.5,tx:x+.5,ty:y+.5,w:rnd()*5,ph:0});break}}}
 for(const d of DEER){if(d.w>0){d.w-=dt;continue}const dx=d.tx-d.x,dy=d.ty-d.y,l=Math.hypot(dx,dy);
  if(l<.05){d.w=3+rnd()*8;for(let t=0;t<10;t++){const x=Math.floor(d.x+(rnd()-.5)*6),y=Math.floor(d.y+(rnd()-.5)*6);if(inMap(x,y)){const i=ix(x,y);if(!TT[i]&&!ELEV[i]&&!OCC[i]&&!ROAD[i]){d.tx=x+.5;d.ty=y+.5;break}}}}
  else{const st=Math.min(l,.7*dt);d.x+=dx/l*st;d.y+=dy/l*st;d.ph+=dt*9;d.f=dx-dy>0?1:-1}}}

// Freischaltungen, Ausstattung, Tiere
const hasBuilt=t=>S.b.some(b=>b.type===t&&built(b));
function reqMsg(t){const d=BT[t];if(pop()<d.u)return`ab ${d.u} Einwohnern`;const m=(d.req||[]).filter(r=>!hasBuilt(r));return m.length?'braucht '+m.map(r=>BT[r].n).join(' und '):''}
const ITEMREQ={B:[['schreiner'],8],M:[['kraemer'],12],H:[['schreiner','kraemer'],18],E:[['weberei','toepfer'],28]};
const SLOTREQ={ofen:'schmiede',boden:'weberei',vorhang:'weberei',musik:'schreiner'};
function itemLock(it){if(it.s==='G')return'';const[rq,u]=ITEMREQ[it.s];if(pop()<u)return`ab ${u} Einw.`;const m=[...rq,SLOTREQ[it.slot]].filter(Boolean).filter(r=>!hasBuilt(r));return m.length?'braucht '+[...new Set(m)].map(r=>BT[r].n).join(', '):''}
const upLvl=(b,k)=>(b.up&&b.up[k])||0;
const upCostOf=(b,k)=>Math.round(Math.max(20,BT[b.type].cost*.12)*(upLvl(b,k)+1)*priceI());
const upMul=b=>1+.02*WUP.reduce((s,[k])=>s+upLvl(b,k),0);
const animTypes=t=>Object.keys(ANIM).filter(a=>ANIM[a].at.includes(t));
const pastures=b=>S.b.filter(k=>k.type==='koppel'&&built(k)&&Math.hypot(k.x+1.5-(b.x+BT[b.type].w/2),k.y+1-(b.y+BT[b.type].h/2))<=7);
const animCap=b=>3+4*pastures(b).length;
const animMul=b=>{const n=(b.animals||[]).filter(a=>a.t==='pferd').length;return 1+Math.min(.2,n*ANIM.pferd.boost)};
const onPasture=(b,g)=>{const h=(g==null?gNow():g)%24;return SEA!==0&&h>7&&h<18.5&&pastures(b).length>0};
function animObj(t,age){const A0=ANIM[t],W=curW(),ag=age!=null?age:A0.good?1:3,born=W-Math.round(ag*52),life=A0.life[0]+rnd()*(A0.life[1]-A0.life[0]);
 const used=new Set(S.b.flatMap(b=>(b.animals||[]).map(a=>a.n)));const nm=A0.names?A0.names.filter(n=>!used.has(n)):[];
 return{id:S.nid++,t,born,die:Math.max(W+20,born+Math.round(life*52)),n:A0.names?(nm.length?pick(nm):pick(A0.names)):'',e:0}}
const pastF=b=>SEA===0?.8:pastures(b).length?1.25:1;
function animDay(b){const an=b.animals||[],per={};let pts=0;const pf=pastF(b);for(const a of an){const A0=ANIM[a.t];if(!A0||!A0.good)continue;const v=A0.per*A0.price*pf;per[a.id]=v;pts+=v}return{pts,per,pf}}
function goodsOf(b){const m={},pf=pastF(b);for(const a of b.animals||[]){const A0=ANIM[a.t];if(!A0.good)continue;m[A0.good]=m[A0.good]||{n:0,u:A0.unit,pts:0};m[A0.good].n+=A0.per*pf;m[A0.good].pts+=A0.per*A0.price*pf}return m}
function fixState(){S.council=S.council||[];if(S.mayor===undefined)S.mayor=null;if(S.lastMkt==null)S.lastMkt=-999;
 for(const p of S.p){if(!p.clans)p.clans=[p.fam];if(p.native==null)p.native=false;if(!p.tal)p.tal=mkTal();if(!p.sk)p.sk={holz:0,lauf:0,eis:0,sang:0};if(p.spend==null)p.spend=Math.round((.1+rnd()*.15)*100)/100;if(p.wins==null)p.wins=0}
 S.res=S.res||{};S.paper=S.paper||[];if(!S.inv0){S.inv0=1;for(const b of S.b)if(INPUT[b.type]&&!b.inv){b.inv={};for(const k in INPUT[b.type])b.inv[k]=INPUT[b.type][k]*10}}if(S.vid==null)S.vid=0;if(!S.vname)S.vname='Frostwald';if(!S.max)S.max=S.vid?MAXPOPN:MAXPOP0;S.nb=S.nb||{};S.team=S.team||{};if(S.lastComp==null)S.lastComp=-999;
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
 for(const[x,w]of[[p,wp],[q,wq]])if(w&&rnd()<.55){x.partner=null;w.partner=null;split.push(`${w.first} hat sich von ${x.first} getrennt`);const h=byId(x.home);if(h&&w.home===x.home){const nh=freeBed();if(nh&&nh!==h){x.home=nh.id;split.push(`${x.first} zieht aus`)}}}
 if(split.length)s+=' '+split.join(', ')+'.';news(s);toast('Skandal im Dorf! Eine Affäre ist aufgeflogen.');press('Skandal im Dorf!',s);ensureBeds()}

// Lieferketten: Rohstofflager der Gewerbe, Rücklage, Einkauf am Markttag
const invCap=(b,k)=>Math.round(INPUT[b.type][k]*14*(1+.5*upLvl(b,'lager')));
function inputAvail(b){const I=INPUT[b.type];if(!I)return 1;if(!b.inv)b.inv={};let a=1;for(const k in I)a=Math.min(a,(b.inv[k]||0)/I[k]);return clamp(a,0,1)}
function consume(b){const I=INPUT[b.type],wh=b.wh||0;b.wh=0;if(!I||!wh)return;b.inv=b.inv||{};const fr=Math.min(1,wh/(9*BT[b.type].slots));for(const k in I)b.inv[k]=Math.max(0,(b.inv[k]||0)-I[k]*fr)}
const fundTarget=b=>{const I=INPUT[b.type];if(!I)return 0;let s=0;for(const k in I)s+=invCap(b,k)*RES[k].v*1.25;return Math.round(s)};
function marketBuy(){let local=0,trade=0,miss=0;const want={};
 for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;b.inv=b.inv||{};b.fund=b.fund||0;
  for(const k in I){let def=Math.max(0,invCap(b,k)-(b.inv[k]||0));if(def<.5)continue;want[k]=(want[k]||0)+def;
   const loc=Math.min(def,S.res[k]||0,b.fund/RES[k].v);if(loc>0){b.inv[k]=(b.inv[k]||0)+loc;S.res[k]-=loc;const p=loc*RES[k].v;b.fund-=p;S.pts+=p;local+=p;def-=loc}
   const tr=Math.min(def,b.fund/(RES[k].v*TRADER));if(tr>0){b.inv[k]=(b.inv[k]||0)+tr;const p=tr*RES[k].v*TRADER;b.fund-=p;trade+=p;def-=tr}
   if(def>.5)miss+=def}}
 return{local:Math.round(local),trade:Math.round(trade),miss:Math.round(miss),want}}
function supplyInfo(){const need={};let fund=0,low=0;for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;fund+=b.fund||0;if(inputAvail(b)<1)low++;for(const k in I)need[k]=(need[k]||0)+Math.max(0,invCap(b,k)-((b.inv||{})[k]||0))}return{need,fund:Math.round(fund),low}}
