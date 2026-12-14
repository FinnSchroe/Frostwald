// Punkte, die jemand an einem Arbeitstag erarbeitet (vor Essen und Dorfkosten), bei Zufriedenheit sat
function dayPts(p,sat){const b=p.job&&byId(p.job);if(!b||!built(b))return 0;const d=DB(b);if(!d.rate)return 0;const pi=d.kind==='work'?prodInfo(b,null):{m:1};const e=(sat>=50?1+(sat-50)/250:.35+.65*sat/50)*(p.train?.8:1)*offMul(p);return d.rate*e*eduMul(p,b)*(pi.m||0)*9}
function daily(day){unlockCheck();try{traderRestock()}catch(e){}const dow=day%7,W=Math.floor(day/7),st=careStay2(dow),ar=arztOn(),gh=day*24+24;
 const MB=meetBonus()+.05*spzSum('dorf'),HDB={};for(const b of S.b)if(b.hd&&b.hd.length)HDB[b.id]=Math.min(.15,.04*HDECO.filter(x=>x.s===SEA&&b.hd.includes(x.id)).length);
 for(const p of S.p){if(p.kid){p.sat+=(75-p.sat)*.2;continue}
  const dlt=satDelta(p,dow,st,MB,HDB);if(p.fb)p.fb=Math.max(0,p.fb-1/28);
  p.sat=clamp(p.sat+dlt,0,100)}
 // Krankheit
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.sick){if(gh>=p.sick.until){const pd=S.pan&&S.pan.until>W;let dr=p.sick.sev>=3?(ar?.002:.03):p.sick.sev===2?(ar?.0003:.004):0;if(a>70||a<2)dr*=2;
    if(pd&&S.pan.dead>=S.pan.cap)dr=0;if(rnd()<dr){if(pd)S.pan.dead++;mournDeath(p);removePerson(p,`${pName(p)} ist nach schwerer Krankheit verstorben.`);continue}
    p.sick=null;p.imm=W+6;news(`${p.first} ist wieder gesund.`)}else if(p.sick.until-gh>24*21)p.sick.until=gh+24*7;continue}
  if(p.imm&&W<p.imm)continue;
  const kh=byId(p.home);let ch=.0025*(SEA===0?2:SEA===3?1.3:1)*(a>65?2:1)*(ar?.6:1)*(kh&&kh.kloIn?.6:[1,.85,.7][(kh&&kh.klo)||0]);if(rnd()<ch){const sev=rnd()<.7?1:rnd()<.8?2:3;p.sick={sev,until:gh+sickDays(p,sev)*24};news(`${p.first} ist ${['','leicht','ernsthaft','schwer'][sev]} erkrankt.`)}}
 if(!(S.pan&&S.pan.until>W)&&W>(S.week0+20)&&W>(S.lastPan||-99)+20&&rnd()<.00015){S.lastPan=W;S.pan={until:W+4,dead:0,cap:Math.floor(pop()/3)};news('Eine Grippewelle zieht durchs Land.');toast('Eine Grippewelle zieht durchs Land! Ein Arzt hilft sehr.');
  for(const p of S.p)if(!p.sick&&!(p.imm&&W<p.imm)&&rnd()<.4){const sev=rnd()<.6?1:2+(rnd()<.3);p.sick={sev,until:gh+sickDays(p,sev)*24*1.5}}}
 // Betriebe & Treffpunkte
 for(const b of S.b){const d=DB(b);if(!built(b))continue;
  if(d.kind==='work'){if(d.need==='forest')b.res=forestAt(b.x+d.w/2,b.y+d.h/2);
   if(!b.dec){if(workers(b).length<d.min){b.under=(b.under||0)+1;if(b.under>=DECAY[0]){b.dec=1;b.closed=0;news(LANG==='en'?`${tr(d.n)}: no staff for four weeks. It has closed and is starting to decay. Demolish or reopen?`:`${d.n} steht seit vier Wochen ohne Leute da und hat geschlossen. Es beginnt zu verfallen: abreißen oder wieder eröffnen?`);if(S.simGh==null)toast(`${d.n} hat geschlossen und verfällt.`)}}else b.under=0}
   else decayStep(b,d)}
  if(d.kind==='house'&&b.moved){const empty=!dwellers(b).length&&!(b.ord&&Object.keys(b.ord).length);
   if(!b.dec){if(empty){b.under=(b.under||0)+1;if(b.under>=DECAY[0]){b.dec=1;b.closed=0;news(`${d.n} steht seit vier Wochen leer und beginnt zu verfallen: abreißen oder renovieren?`);if(S.simGh==null)toast(`${d.n} steht leer und verfällt.`)}}else b.under=0}
   else if(empty)decayStep(b,d);else{b.dec=0;b.under=0;b.closed=0}}
  if(d.kind==='meet'){const sw=d.ground?1:typeof meetW==='function'?meetW(b):(d.sea||[1,1,1,1])[SEA],f=Math.min(.6,d.f*sw);for(let k=0;k<2;k++)tryFriend(f,WHERE[b.type]);
   if(rnd()<d.c*3*sw){const sg=adults().filter(p=>!p.partner&&ageOf(p)<60&&ageOf(p)>=18),a=pick(sg);if(a){const fr=sg.filter(q=>q!==a&&a.friends.includes(q.id)&&!kin(a,q)&&agesOK(a,q));if(fr.length){const b2=pick(fr);a.partner=b2.id;b2.partner=a.id;
    news(b.type==='kirche'?`Hochzeit! ${a.first} und ${b2.first} haben geheiratet.`:`${a.first} und ${b2.first} sind jetzt ein Paar.`);if(b.type==='kirche')press('Hochzeit in der Dorfkirche',`${pName(a)} und ${pName(b2)} haben sich das Jawort gegeben. Das ganze Dorf gratuliert.`);
    coupleMove(a,b2)}}}}}
 // Zuzug
 const avg=S.p.reduce((s,p)=>s+p.sat,0)/Math.max(1,S.p.length);
 zuzug(avg);
 govTrim();trainDay();affairs();fights();tempDay();rentDay();orderTick(curW());calDay(day+1);dinnerDay(day+1);if(typeof fireDay==='function')fireDay(day+1);
 if(dow===6)weekly(W+1)}
function weekly(W){const ar=arztOn();{const th=taxFree();if(S.pts>th){const tx=Math.round((S.pts-th)*.12);S.pts-=tx;S.book=S.book||{};S.book.tax=tx;S.taxSum=(S.taxSum||0)+tx}else if(S.book)S.book.tax=0}
 for(const b of S.b){if(!b.animals||!b.animals.length)continue;for(const a of[...b.animals])if(W>=a.die){b.animals=b.animals.filter(x=>x!==a);const yr=Math.round((W-a.born)/52);
  news(`${ANIM[a.t].n}${a.n?' '+a.n:''} vom ${DB(b).n} ist mit ${yr} Jahren gestorben.${a.e?` Sie hat ${Math.round(a.e)} Punkte eingebracht.`:''}`)}}
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.kid&&a>=16){p.kid=false;p.wd=[0,0,0,0,0,1,0];news(`${p.first} ist jetzt 16 und darf am Wochenende aushelfen.`)}
  if(!p.kid&&a===18&&!p.adult18){p.adult18=1;comeOfAge(p)}
  if(!p.kid&&a>=67&&!p.retired){p.retired=true;p.job=null;news(`${pName(p)} geht in den Ruhestand.`)}
  if(ageFr(p)>=lifeOf(p)){press('Nachruf',`${pName(p)} ist mit ${a} Jahren friedlich eingeschlafen. Das Dorf trauert.`);mournDeath(p);removePerson(p,`${pName(p)} ist im Alter von ${a} Jahren friedlich eingeschlafen.`);continue}
  if(p.train&&W>=p.train.until){p.edu=p.train.k;p.train=null;eduFav(p);news(`${p.first} hat die Ausbildung zum ${BT[p.edu].job[0]} abgeschlossen.`)}}
 shelterWeek(W);pregWeek(W);wlAuto();wgWeek();petWeek();fieldWeek(W);winterAnimals(W);eduWeek();groupWeek()}
function advance(to){if(S.simGh==null)S.simGh=to;if(to-S.simGh>24*7*60)S.simGh=to-24*7*60;let g=S.simGh,day=-1,st=null;
 while(g<to-1e-9){const nx=Math.min(to,Math.floor(g)+1),dt=nx-g,hr=Math.floor(g)%24,dy=Math.floor(g/24),dow=dy%7;S.simGh=g;if(dy!==day){day=dy;st=careStay(dow)}
  if(hr>=8&&hr<17)earn(dow,dt,st);if(hr===17&&g===Math.floor(g))flush();if(Math.floor(nx/24)>dy){updSeasonAt(dy+1);daily(dy)}g=nx}S.simGh=to}
function updSeasonAt(day){SEA=seasonOf(Math.floor(day/7))}
const festCool=()=>Math.max(0,S.lastFest+96-gNow());
const festActive=()=>S.fest&&S.fest.until>gNow();
// Auf dem Dorfplatz geht immer nur eine Sache: ein Fest, ein Markttag, ein Wettkampf oder ein Feiertag auf dem Platz
function plazaBusy(){const EN=LANG==='en';if(festActive()){const f=festById(S.fest.id);return EN?`${tr(f?f.n:'Fest')} is on right now.`:`Gerade läuft: ${f?f.n:'ein Fest'}.`}
 const hol=typeof holG==='function'&&holG(gNow());if(hol&&hol.pz&&plazaB())return EN?`Today is ${tr(hol.n)}, the square is taken.`:`Heute ist ${hol.n}, der Platz ist belegt.`;return null}
const festBonus=f=>{const raw=f.b+spzSum('fest')+S.decor.reduce((s,id)=>s+(typeof decorOn!=='function'||decorOn(id)?DECOR.find(d=>d.id===id).b:0),0),c=plazaCap();return Math.round(raw*Math.min(1,c/Math.max(1,pop())))};
const yearOf=w=>Math.floor((w+S.yoff)/52);
function seasonFestOpen(f){const w=curW(),yw=yWeek(w);return SEASONS[f.s]&&Math.floor(yw/13)===f.s&&yw%13>=f.w[0]&&yw%13<=f.w[1]&&(S.sf[f.id]!==yearOf(w))}
function startFest(f){const seasonal=!!FESTS_S.includes(f),fp=festPrice(f);if(!plazaB()||plazaBusy()||S.pts<fp||(!seasonal&&(festCool()>0||pop()<f.u))||(seasonal&&!seasonFestOpen(f)))return;S.pts-=fp;const g=gNow();S.fest={id:f.id,until:g+4};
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
function newGame(o){o=o||{};const seed=rnd()*1e9|0;S={v:4,seed,rv2:1,stfV:1,frcV:1,doorV:2,kloV:1,decV:1,pacV:5,tischV:1,msV:2,ph:(seed%1000)/159,pts:180,b:[],p:[],nid:o.nid||1,decor:[],fest:null,lastFest:-999,lastMkt:-999,lastComp:-999,news:[],simGh:null,sf:{},exp:0,mayor:null,council:[],res:{},paper:[],vid:0,vname:vnRandom(),max:MAXPOP0,nb:{},team:{},dg:{gross:0,food:0},kgroups:[],wl:[],fights:[],graves:[]};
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
// 6.35 (Finn): Auf dem Dorfplatz geht niemand durch Brunnen, Maibaum, Schmuck oder Buden (plzBlock in haus.js). Zwischen Marktständen quetschen sich Fußgänger durch.
function bfs(s,t,nb){if(!inMap(...s)||!inMap(...t))return[t];const si=ix(s[0],s[1]),ti=ix(t[0],t[1]);if(si===ti)return[t];if(!walkable(si)||!walkable(ti))return[t];const PB=!nb&&typeof plzBlock==='function'?plzBlock().ped:null,prev=new Int32Array(NN).fill(-1),q=[si];prev[si]=si;
 for(let k=0;k<q.length;k++){const c=q[k];if(c===ti)break;const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev[n]<0&&walkable(n)&&!(PB&&n!==ti&&PB.has(n))){prev[n]=c;q.push(n)}}}
 if(prev[ti]<0)return PB&&PB.size?bfs(s,t,1):[t];const p=[];for(let c=ti;c!==prev[c];c=prev[c])p.push([tX(c),tY(c)]);return p.reverse()}
const plazaSpot=(b,k1,k2)=>{let t=bTiles(b);if(DB(b).plaza&&typeof plazaLayout==='function'){const bl=plazaLayout(b).occ,t2=t.filter(([x,y])=>!bl.has(x+','+y));if(t2.length)t=t2;return t[(hsh(k1,k2)*t.length)|0]}if(DB(b).plaza){const cx=b.x+1.5,cy=b.y+1.5,bl=new Set([(b.x+1)+','+(b.y+1)]);const add=o=>bl.add(Math.floor(cx+o[0])+','+Math.floor(cy+o[1]));
 if(typeof DECO_OFF!=='undefined')for(const id of S.decor||[])if(DECO_OFF[id])add(DECO_OFF[id]);const te=typeof tempActive==='function'&&tempActive();if(te){if(te.id==='zirkus')add([-1.1,-1.1]);if(te.id==='kasperle')add([.95,-.95]);if(te.id==='kegeln'){add([-1.2,-.8]);add([-1.2,.2]);add([-1.2,1])}}
 const t2=t.filter(([x,y])=>!bl.has(x+','+y));if(t2.length)t=t2}return t[(hsh(k1,k2)*t.length)|0]};
let CARE=new Set(),CAREDAY=-1;
// Arbeitszeiten: Bäcker fangen früh an, Läden haben bis in den Abend offen
const JOBH={kindergarten:[-.9,0],baecker:[-1.5,-2.5],kraemer:[1,1.8],raeucherei:[1,1.8],gasthaus:[6,5.5],hafenschenke:[6,5.5],biergarten:[4,4],tanzsaal:[9,6],liederhalle:[9,2.5],bootsverleih:[2,1.5],rennbahn:[2,2.5],eislauf:[2,3],spielplatz:[1.5,0],hackplatz:[2,2.5],rodelhang:[2,2.5],stockbahn:[2,2.5]};
function jobHrs(p){const sl=hsh(p.id,3),b=p.job!=null?byId(p.job):null,o=b&&JOBH[b.type]||[0,0];return[7.3+sl*.6+o[0],17+sl*.5+o[1]]}
// 5.82 (Finn): ziellos draußen ('st') morgens selten, tagsüber und abends etwas seltener als vorher (war 28 % je 1,5-h-Block)
const stollP=(h,dow)=>h<9?(dow>=5?.07:.04):h<11?(dow>=5?.16:.11):h>=20?.2:.23;
function targetOf(p,g){const h=g%24,day=Math.floor(g/24),dow=day%7,sl=hsh(p.id,3),home=byId(p.home),a=ageOf(p),bad=badWx(g);
 const homeT=home&&home.ent&&built(home)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'x',tile:ROADS.length?[tX(ROADS[p.id%ROADS.length]),tY(ROADS[p.id%ROADS.length])]:START,anim:'chat'};
 if(p.sick)return homeT;const pz=plazaB();
 if(festActive()&&S.fest.id!=='markttag'&&pz&&h>7&&h<23.6){
  // 5.92: Fest oder Wettkampf: Babys kommen mit (stehen dabei). Ist ein kleines Kind krank, bleibt ein Erwachsener des Haushalts bei ihm zu Hause.
  if(!p.kid&&home&&DB(home).kind==='house'){const m=aptMem(home,p.apt||0),sk=m.some(q=>q.kid&&q.sick&&ageOf(q)<CAREMAX);if(sk){const who=S.fest.who||[],ad=m.filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&!who.includes(q.id)).sort((x,y)=>x.id-y.id);if(ad[0]===p)return homeT}}
  if(!p.kid&&typeof festSit==='function'&&festSit().sit.has(p.id))return homeT;
  const sp=plazaSpot(pz,p.id,S.fest.until);return{key:'fest'+sp,tile:sp,anim:a>=2?'dance':null}}
 {const ck=typeof careCalcC==='function'?(careCalcC(dow),CCK):day;if(CAREDAY!==ck){CAREDAY=ck;CARE=careStay2(dow)}}
 if(!p.kid){const pi=parentInst(p,g);if(pi)return pi}else if(ageFr(p,g)<CAREMAX){const ki=kidInst(p,g);if(ki)return ki}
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
 const blk=Math.floor(h/1.5);if(!bad&&hsh(p.id,day*20+blk)<stollP(h,dow)&&ROADS.length){if(pz&&hsh(p.id,blk+day)<.6)return{key:'st'+blk,tile:plazaSpot(pz,blk,p.id),anim:'chat'};
  const r=ROADS[(hsh(p.id*3,blk+day)*ROADS.length)|0];return{key:'st'+blk,tile:[tX(r),tY(r)],anim:'chat'}}
 return homeT}
