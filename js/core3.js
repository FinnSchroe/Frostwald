function advance(to){if(S.simGh==null)S.simGh=to;if(to-S.simGh>24*7*60)S.simGh=to-24*7*60;let g=S.simGh,day=-1,st=null;
 while(g<to-1e-9){const nx=Math.min(to,Math.floor(g)+1),dt=nx-g,hr=Math.floor(g)%24,dy=Math.floor(g/24),dow=dy%7;S.simGh=g;if(dy!==day){day=dy;st=careStay(dow)}
  if(hr>=8&&hr<17)earn(dow,dt,st);if(hr===17&&g===Math.floor(g))flush();if(Math.floor(nx/24)>dy){updSeasonAt(dy+1);daily(dy)}g=nx}S.simGh=to}
function updSeasonAt(day){SEA=seasonOf(Math.floor(day/7))}
const festCool=()=>Math.max(0,S.lastFest+96-gNow());
const festActive=()=>S.fest&&S.fest.until>gNow();
const festBonus=f=>{const raw=f.b+spzSum('fest')+S.decor.reduce((s,id)=>s+DECOR.find(d=>d.id===id).b,0),c=plazaCap();return Math.round(raw*Math.min(1,c/Math.max(1,pop())))};
const yearOf=w=>Math.floor((w+S.yoff)/52);
function seasonFestOpen(f){const w=curW(),yw=yWeek(w);return SEASONS[f.s]&&Math.floor(yw/13)===f.s&&yw%13>=f.w[0]&&yw%13<=f.w[1]&&(S.sf[f.id]!==yearOf(w))}
function startFest(f){const seasonal=!!FESTS_S.includes(f),fp=festPrice(f);if(!plazaB()||S.pts<fp||(!seasonal&&(festCool()>0||pop()<f.u))||(seasonal&&!seasonFestOpen(f)))return;S.pts-=fp;const g=gNow();S.fest={id:f.id,until:g+4};
 if(seasonal)S.sf[f.id]=yearOf(curW());else S.lastFest=g;const bon=festBonus(f),sw=festSwing(f);for(const p of S.p){p.sat=clamp(p.sat+bon,0,100);p.fb=Math.max(p.fb||0,sw)}
 for(let k=0;k<(seasonal?6:4);k++)tryFriend(.6,'auf dem Fest');news(`${f.n} auf dem Dorfplatz: alle +${bon} Zufriedenheit, Festschwung für ${fmtD(sw)} Extratag.`);press(`${f.n} begeistert das Dorf`,`Auf dem Dorfplatz wurde gefeiert. Die Stimmung ist bestens.`);toast(`${f.n} beginnt! Zufriedenheit +${bon}`)}
const festSwing=f=>{const c=plazaCap();return Math.round((FESTS_S.includes(f)?1:(f.sw||.5))*Math.min(1,c/Math.max(1,pop()))*100)/100};
const fmtD=v=>String(Math.round(v*10)/10).replace('.',',');
const festById=id=>FESTS.find(f=>f.id===id)||FESTS_S.find(f=>f.id===id)||({markttag:{id,n:'Markttag'},wettkampf:{id,n:'Wettkampf'},regional:{id,n:'Regionalfest'},cup:{id,n:'Dorfwettkampf'}}[id]||null);

// Bauen, Abreißen, Versetzen
function placeB(type,x,y,rot){const d=DT(type,rot||0),b={id:S.nid++,type,x,y,rot:rot||0,v:rnd()*5|0,pend:0,items:{},beds:[],ext:[],done:now()+(d.kind==='deco'?1500:d.kind==='house'?20000:30000),moved:d.kind!=='house',dec:0,under:0};
 if(typeof resOf==='function'&&resOf(type))b.keep=.25;if(INPUT[type]){b.inv={};for(const k in INPUT[type])b.inv[k]=INPUT[type][k]*10}
 b.dur=b.done-now();const en=entOf(type,x,y,b.id,b.rot);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}S.b.push(b);rebuildNet();return b}
function moveB(b,x,y,rot){occupy(b,false);if(rot!=null)b.rot=rot;const dx=x-b.x,dy=y-b.y;b.x=x;b.y=y;b.ext=(b.ext||[]).map(([a,c])=>[a+dx,c+dy]).filter(([a,c])=>inMap(a,c)&&!OCC[ix(a,c)]&&!TT[ix(a,c)]&&!ELEV[ix(a,c)]);
 const en=entOf(b.type,x,y,b.id,b.rot);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}b.done=now()+8000;b.dur=8000;rebuildNet()}
function demolish(b){occupy(b,false);S.b=S.b.filter(x=>x!==b);for(const p of S.p){if(p.job===b.id)p.job=null}
 const hl=S.p.filter(p=>p.home===b.id),groups=new Map();for(const p of hl){const k=p.apt||0;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p)}
 for(const g of groups.values())rehouse(g,b);
 for(const p of S.p){p.friends=p.friends.filter(id=>S.p.some(q=>q.id===id));if(p.partner&&!S.p.some(q=>q.id===p.partner))p.partner=null}ensureBeds();rebuildNet()}

// Speichern
const KEY='frostwald1900';
const enc=a=>Array.from(a).join('');
function save(){if(window.NOSAVE)return;try{S.bounds=[GX0,GY0,GW,GH];S.tt=enc(TT);S.el=enc(ELEV);S.tree=enc(TREE);S.road=enc(ROAD);S.bridge=enc(BRIDGE);localStorage.setItem(vKey(S.vid||0),JSON.stringify(S));metaTouch()}catch(e){console.error(e)}}
function restore(){[GX0,GY0,GW,GH]=S.bounds;alloc();for(let i=0;i<NN;i++){TT[i]=+S.tt[i]||0;ELEV[i]=+S.el[i]||0;TREE[i]=+S.tree[i]||0;ROAD[i]=+S.road[i]||0;BRIDGE[i]=+S.bridge[i]||0;TV[i]=h2(S.seed+5,tX(i),tY(i))}
 fixState();if(S.pond)POND=S.pond;OCC.fill(0);PLZ.fill(0);for(const b of S.b)occupy(b,true);ensureBeds();rebuildNet()}
function migrate3(s){S=s;const L=legacyGen(s.seed);S.ph=L.ph;S.pond=L.pond;POND=L.pond;S.bounds=[0,0,56,56];S.tt=enc(L.tt);S.el=enc(L.el);
 S.simGh*=2;S.lastFest*=2;if(S.fest)S.fest.until*=2;for(const n of S.news)n.g*=2;S.week0*=2;const W=weekAbs(S.simGh);S.yoff=(52-W%52+1)%52;S.sf={};S.exp=0;
 for(const p of S.p){p.born=W-p.age*52-(rnd()*51|0);delete p.age;const d=p.days==null?4:p.days;p.wd=[0,1,2,3,4,5,6].map(k=>k<d?1:0);delete p.days;p.edu=null;p.train=null;p.sick=null;if(p.style==='M'&&rnd()<.4)p.style='B'}
 for(const b of S.b){b.ext=b.ext||[];b.beds=[];const it={};for(const[k,v]of Object.entries(b.items||{})){const m={tap_g:'tapete_G',tap_m:'tapete_M',tap_e:'tapete_E',bod_g:'boden_G',bod_m:'boden_B',bod_e:'boden_H',sof_g:'sitz_M',sof_m:'sitz_B',sof_e:'sitz_E',tis_g:'tisch_G',tis_m:'tisch_M',tis_e:'tisch_H',lam_g:'licht_G',lam_m:'licht_M',lam_e:'licht_H',ofe_g:'ofen_G',ofe_m:'ofen_M',ofe_e:'ofen_H',med_g:'musik_G',med_m:'musik_M',med_e:'musik_H',dek_g:'wand_G',dek_m:'wand_M',dek_e:'wand_H'}[v];if(m)it[ITEM[m].slot]=m}b.items=it}
 S.v=4;restore()}
function load(){try{const M=metaGet(),cv=M.vs.find(v=>v.id===M.cur)?M.cur:0;const s=JSON.parse(localStorage.getItem(vKey(cv))||localStorage.getItem(KEY));if(s&&s.v===4&&s.tt){S=s;restore();return'ok'}if(s&&s.v===3&&s.tree){migrate3(s);return'mig'}}catch(e){console.error(e)}return false}
function newGame(o){o=o||{};const seed=rnd()*1e9|0;S={v:4,seed,rv2:1,stfV:1,frcV:1,pacV:5,tischV:1,msV:2,ph:(seed%1000)/159,pts:180,b:[],p:[],nid:o.nid||1,decor:[],fest:null,lastFest:-999,lastMkt:-999,lastComp:-999,news:[],simGh:null,sf:{},exp:0,mayor:null,council:[],res:{},paper:[],vid:0,vname:vnRandom(),max:MAXPOP0,nb:{},team:{},dg:{gross:0,food:0},kgroups:[],wl:[],fights:[],graves:[]};
 POND=[13+(seed%4),38+((seed>>3)%4)];S.pond=POND;GX0=0;GY0=0;GW=N;GH=N;alloc();for(let i=0;i<NN;i++)TV[i]=h2(seed+5,tX(i),tY(i));S.seaDir=o.dir?['sw','se','nw','ne'].find(d=>d!==OPP[o.dir]):'sw';S.seaOK=S.seaDir;fillTiles(0,0,N,N);
 const g=gNow();S.simGh=g;S.week0=weekAbs(g);S.yoff=(52-S.week0%52+1)%52;
 const hof=placeB('hof',19,24);hof.done=0;hof.pend=12;const hs=placeB('bauernhaus',23,26);hs.done=0;hs.moved=true;
 if(o.settlers){settle(hof,hs,o);return}
 const sur=pick(SURN),fam=S.nid++,ag=29+(rnd()*13|0);
 const a=mkP({sur,fam,sex:'m',age:ag,home:hs.id,fav:'hof',style:'G',social:'Familie'});S.p.push(a);
 const b=mkP({sur,fam,sex:'f',age:clamp(ag+(rnd()*8-5|0),24,45),home:hs.id,style:'B',social:'Freunde'});S.p.push(b);
 const c=mkP({sur,fam,kid:true,age:4+(rnd()*8|0),home:hs.id});S.p.push(c);
 a.partner=b.id;b.partner=a.id;a.job=hof.id;b.job=hof.id;hof.founder=a.id;hof.ffam=fam;hof.fname=a.first+' '+sur;a.wd=[1,1,1,0,0,0,0];b.wd=[1,1,1,0,0,0,0];
 S.cows0=1;hof.animals=[animObj('kuh',4),animObj('kuh',2)];ensureBeds();news(`Familie ${sur} bewirtschaftet einen kleinen Hof im verschneiten Wald.`)}

// ---------- Figuren & Tiere (nur Anzeige) ----------
const A=new Map();
function bfs(s,t){if(!inMap(...s)||!inMap(...t))return[t];const si=ix(s[0],s[1]),ti=ix(t[0],t[1]);if(si===ti)return[t];if(!walkable(si)||!walkable(ti))return[t];const prev=new Int32Array(NN).fill(-1),q=[si];prev[si]=si;
 for(let k=0;k<q.length;k++){const c=q[k];if(c===ti)break;const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev[n]<0&&walkable(n)){prev[n]=c;q.push(n)}}}
 if(prev[ti]<0)return[t];const p=[];for(let c=ti;c!==prev[c];c=prev[c])p.push([tX(c),tY(c)]);return p.reverse()}
const plazaSpot=(b,k1,k2)=>{let t=bTiles(b);if(DB(b).plaza){const cx=b.x+1.5,cy=b.y+1.5,bl=new Set([(b.x+1)+','+(b.y+1)]);const add=o=>bl.add(Math.floor(cx+o[0])+','+Math.floor(cy+o[1]));
 if(typeof DECO_OFF!=='undefined')for(const id of S.decor||[])if(DECO_OFF[id])add(DECO_OFF[id]);const te=typeof tempActive==='function'&&tempActive();if(te){if(te.id==='zirkus')add([-1.1,-1.1]);if(te.id==='kasperle')add([.95,-.95]);if(te.id==='kegeln'){add([-1.2,-.8]);add([-1.2,.2]);add([-1.2,1])}}
 const t2=t.filter(([x,y])=>!bl.has(x+','+y));if(t2.length)t=t2}return t[(hsh(k1,k2)*t.length)|0]};
let CARE=new Set(),CAREDAY=-1;
// Arbeitszeiten: Bäcker fangen früh an, Läden haben bis in den Abend offen
const JOBH={baecker:[-1.5,-2.5],kraemer:[1,1.8],raeucherei:[1,1.8],gasthaus:[6,5.5],hafenschenke:[6,5.5],biergarten:[4,4],tanzsaal:[9,6],liederhalle:[9,2.5],bootsverleih:[2,1.5],rennbahn:[2,2.5],eislauf:[2,3],spielplatz:[1.5,0],hackplatz:[2,2.5],rodelhang:[2,2.5],stockbahn:[2,2.5]};
function jobHrs(p){const sl=hsh(p.id,3),b=p.job!=null?byId(p.job):null,o=b&&JOBH[b.type]||[0,0];return[7.3+sl*.6+o[0],17+sl*.5+o[1]]}
function targetOf(p,g){const h=g%24,day=Math.floor(g/24),dow=day%7,sl=hsh(p.id,3),home=byId(p.home),a=ageOf(p),bad=badWx(g);
 const homeT=home&&home.ent&&built(home)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'x',tile:ROADS.length?[tX(ROADS[p.id%ROADS.length]),tY(ROADS[p.id%ROADS.length])]:START,anim:'chat'};
 if(p.sick)return homeT;const pz=plazaB();
 if(festActive()&&pz&&h>7&&h<23.6&&a>=2){const sp=plazaSpot(pz,p.id,S.fest.until);return{key:'fest'+sp,tile:sp,anim:'dance'}}
 {const ck=typeof careCalcC==='function'?(careCalcC(dow),CCK):day;if(CAREDAY!==ck){CAREDAY=ck;CARE=careStay2(dow)}}
 if(!p.kid){const pi=parentInst(p,g);if(pi)return pi}else if(ageFr(p,g)<10){const ki=kidInst(p,g);if(ki)return ki}
 const [r0,s0]=SUNT[SEA];if(p.kid&&typeof grpKidT==='function'){const gt=grpKidT(p,g,home);if(gt)return gt}
 // Wer früh anfängt (Bäcker), geht auch im Dunkeln zur Arbeit
 const early=!p.kid&&h<12&&worksOn(p,dow,CARE)&&h>=jobHrs(p)[0];if(!early&&(h<r0-1.2+sl||h>=21.3+sl*1.5))return homeT;
 if(!p.kid&&worksOn(p,dow,CARE)&&h>=jobHrs(p)[0]&&h<jobHrs(p)[1]){const b=byId(p.job);if(b&&built(b)&&!b.dec&&b.ent){const o=DB(b).out;if(p.train&&h>=13&&h<16){const sc=S.b.find(x=>x.type==='schule'&&x.ent);if(sc)return{key:'s',tile:sc.ent,hide:true}}return{key:'w'+b.id,tile:b.ent,hide:!o,anim:o,roam:o?workSpots(b):null}}}
 {const cg=churchGoer(p,g);if(cg)return cg;const gv=graveVisit(p,g);if(gv)return gv;const pg=partyGuest(p,g);if(pg)return pg;const dg=dinnerGuest(p,g);if(dg)return dg}
 {const ct=carerTarget(p,g,home);if(ct)return ct}
 {const fg=famGuard(p,g,home,homeT);if(fg)return fg}
 if(p.kid){const vk=visitKid(p,g);if(vk)return vk;const kt=kidTarget(p,g,home);if(kt)return kt;return homeT}
 {const ay=adultYard(p,g,home);if(ay)return ay}
 if(h>=17.3&&h<19.8&&dow<6){const tg=S.b.find(b=>b.tr&&b.tr.includes(p.id)&&built(b)&&b.ent&&staffed(b));if(tg&&(!bad||tg.type==='liederhalle')){const D=DISC.find(x=>x.id===DB(tg).ground);return tg.type==='liederhalle'||tg.type==='rennbahn'?{key:'t'+tg.id,tile:tg.ent,hide:true}:{key:'t'+tg.id,tile:tg.ent,anim:D.an}}}
 if(!p.kid&&h>=10&&h<17.3&&(p.friends.length||p.aff)&&hsh(p.id*7,day*9+Math.floor(h/2))<(p.aff?.35:.22)){const fid=p.aff&&hsh(p.id,day)<.5?p.aff:p.friends[(hsh(p.id,day+Math.floor(h/2))*p.friends.length)|0],f=S.p.find(x=>x.id===fid),fh=f&&byId(f.home);
  if(fh&&fh.ent&&built(fh)&&fh.id!==p.home)return{key:'v'+fh.id,tile:fh.ent,hide:true,host:[f.id]}}
 {const te=!bad&&typeof tempActive==='function'&&tempActive();if(te&&pz&&h>=16&&h<21&&hsh(p.id,day+3)<.45){const sp=plazaSpot(pz,p.id+7,day);return{key:'tp'+te.id,tile:sp,anim:te.an}}}
 if(h>=17.5){const ms=S.b.filter(b=>DB(b).kind==='meet'&&built(b)&&!(bad&&(DB(b).open||DB(b).plaza||b.type==='eislauf'||b.type==='rennbahn'||b.type==='biergarten'||b.type==='bootsverleih'))&&meetW(b)>0);if(ms.length&&hsh(p.id,day)<.65){const wt=ms.map(b=>typeof meetW==='function'?meetW(b):(DB(b).sea||[1,1,1,1])[SEA]),tot=wt.reduce((s,v)=>s+v,0);let rr=hsh(day,p.id)*tot,m=ms[ms.length-1];for(let i=0;i<ms.length;i++){rr-=wt[i];if(rr<=0){m=ms[i];break}}
  if(DB(m).open)return{key:'m'+m.id,tile:m.ent,skate:m,anim:'chat'};
  if(DB(m).plaza)return{key:'m'+m.id,tile:plazaSpot(m,p.id,1),anim:'chat'};return m.type==='eislauf'?{key:'m'+m.id,tile:m.ent,skate:SEA===0||SEA===2?m:null,anim:SEA===0||SEA===2?null:'chat'}:{key:'m'+m.id,tile:m.ent,hide:true}}}
 const blk=Math.floor(h/1.5);if(!bad&&hsh(p.id,day*20+blk)<.5&&ROADS.length){if(pz&&hsh(p.id,blk+day)<.6)return{key:'st'+blk,tile:plazaSpot(pz,blk,p.id),anim:'chat'};
  const r=ROADS[(hsh(p.id*3,blk+day)*ROADS.length)|0];return{key:'st'+blk,tile:[tX(r),tY(r)],anim:'chat'}}
 return homeT}
function updAgents(dt,g){for(const p of S.p){let a=A.get(p.id);const tg=targetOf(p,g);
 if(!a){const ar=p.arr&&ROADS.length;delete p.arr;const st=ar?[tX(ROADS[0]),tY(ROADS[0])]:tg.tile;a={x:st[0]+.5,y:st[1]+.5,tx:st[0],ty:st[1],path:[],key:ar?'':tg.key,hide:ar?false:!!tg.hide,anim:ar?null:tg.anim||null,skate:ar?null:tg.skate||null,ph:rnd()*6,o:(hsh(p.id,9)-.5)*.45,mv:false,goal:ar?null:tg,rt:rnd()*3};A.set(p.id,a)}
 if(tg.key!==a.key||a.nv!==netVer&&a.path.length){a.key=tg.key;a.nv=netVer;{const cx=Math.floor(a.x),cy=Math.floor(a.y);if(inMap(cx,cy)&&!walkable(ix(cx,cy))&&a.goal&&a.goal.roam){const pre=roamPath([cx,cy],null);if(pre&&pre.length){const r0=pre[pre.length-1];a.path=[...pre,...bfs(r0,tg.tile)];a.tx=cx;a.ty=cy}else a.path=bfs([a.tx,a.ty],tg.tile)}else a.path=bfs([a.tx,a.ty],tg.tile)}a.goal=tg;a.hide=false;a.anim=null;a.skate=null;a.rp=null;a.rt=0}
 else if(tg.hide&&!a.hide&&a.goal&&!a.goal.hide&&!a.path.length){a.goal=tg;a.rp=null;a.anim=null;a.skate=null;a.path=bfs([a.tx,a.ty],tg.tile);if(!a.path.length)a.hide=true}
 else if(!tg.hide&&a.hide&&a.goal&&a.goal.hide&&!a.path.length){a.goal=tg;a.hide=false;a.anim=tg.anim||null;a.rt=rnd()*2}
 else if(a.goal&&tg.roam)a.goal.roam=tg.roam;
 a.mv=false;{const nw=a.path.length?a.path[0]:a.rp&&a.rp[0];if(nw){const cx=Math.floor(a.x),cy=Math.floor(a.y),nx=Math.floor(nw[0]),ny=Math.floor(nw[1]);if((cx!==nx||cy!==ny)&&Math.hypot(nw[0]-a.x,nw[1]-a.y)<1.3&&typeof gateTouch==='function')gateTouch(cx,cy,nx,ny)}}
 if(a.path.length){const w=a.path[0],gx=w[0]+.5+a.o*.6,gy=w[1]+.5-a.o*.6,dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy),st=1.6*dt*(S.rs>.05&&typeof snowSpd==='function'?snowSpd(a):1);a.mv=true;a.ph+=dt*11;
  if(d<=st||d>6){a.x=gx;a.y=gy;a.tx=w[0];a.ty=w[1];a.path.shift();if(!a.path.length&&a.goal){a.hide=!!a.goal.hide;a.anim=a.goal.anim||null;a.skate=a.goal.skate||null;a.rt=1+rnd()*4}}else{a.x+=dx/d*st;a.y+=dy/d*st}}
 else if(a.goal&&a.goal.roam&&a.goal.roam.length&&!a.hide&&!a.skate){if(!a.rp){a.rt=(a.rt||0)-dt;if(a.rt<=0){const r0=a.goal.roam[(rnd()*a.goal.roam.length)|0],tt=[Math.floor(r0[0]),Math.floor(r0[1])],pp=roamPath([Math.floor(a.x),Math.floor(a.y)],tt);
   if(pp){a.rp=pp.map(q=>[q[0]+.5+(rnd()-.5)*.3,q[1]+.5+(rnd()-.5)*.3]);a.rp.push([r0[0]+(rnd()-.5)*.4,r0[1]+(rnd()-.5)*.4]);a.anim=a.goal.anim==='skate'?'skate':null}else a.rt=3}}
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
