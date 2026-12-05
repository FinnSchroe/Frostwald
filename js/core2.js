const tol=p=>{const t=tolParts(p);return Math.min(6,3+t.com+t.fest)};
const offMul=p=>S.mayor===p.id?.85:(S.council||[]).includes(p.id)?.92:1;
const eff=p=>(p.sat>=50?1+(p.sat-50)/250:.35+.65*p.sat/50)*(p.train?.8:1)*offMul(p);
const eduMul=(p,b)=>(BT[b.type].qual&&p.edu!==b.type?(BT[b.type].qual===2?0:.5):1)*(typeof jobFit==='function'?jobFit(p,b):1);
const cap=b=>Math.round(5*9*BT[b.type].rate*BT[b.type].slots+5*animDay(b).pts);
const schoolOn=()=>operating('schule');
const arztOn=()=>S.b.some(b=>b.type==='arzt'&&built(b)&&!b.dec&&workers(b).some(p=>p.edu==='arzt'&&!p.sick));
function operating(t){return S.b.some(b=>b.type===t&&built(b)&&!b.dec&&workers(b).length>=BT[t].min)}
const careAge=()=>schoolOn()?2:5;
function careStay(dow){return typeof careCalcC==='function'&&!(S.simGh!=null&&S.simGh<gNow()-2)?careCalcC(dow).st:careStay2(dow)}
const worksOn=(p,dow,st)=>!!(p.job&&p.wd[dow]&&!p.sick&&!p.retired&&!(st&&st.has(p.id))&&!mschutz(p)&&(!isTeen(p)||dow>=5)&&!dutyOn(p,dow));
function prodInfo(b,dow,stIn){const d=BT[b.type],ws=workers(b),st=dow==null?null:(stIn||careStay(dow)),pr=dow==null?ws.filter(p=>!p.sick):ws.filter(p=>worksOn(p,dow,st)),f=[];let m=1;
 if(b.dec)return{m:0,f:['geschlossen'],n:pr.length};if(b.cut)return{m:0,f:['kein Weg ins Dorf'],n:pr.length};
 if(pr.length<d.min)return{m:0,f:[`zu wenig Leute (mindestens ${d.min})`],n:pr.length};
 const sf=d.slots===d.min?1:.6+.4*(pr.length-d.min)/(d.slots-d.min);if(sf<1)f.push(`nur ${pr.length} von ${d.slots} Leuten: ×${Math.round(sf*100)} %`);m*=sf;
 const rb=[0,1,1.1,1.2][b.rl||0];if(rb>1)f.push(`${LVL[b.rl]} ins Dorf: +${Math.round((rb-1)*100)} %`);m*=rb;
 if(d.road&&(b.rl||0)<d.road){m*=.3;f.push(`braucht ${LVL[d.road]}: nur 30 %`)}
 if(d.need==='forest'){const r=clamp((b.res||12)/12,.3,1);if(r<1)f.push(`wenig Wald: ×${Math.round(r*100)} %`);m*=r}
 if(d.syn&&operating(d.syn)){m*=1.15;f.push(`${BT[d.syn].n} im Dorf: +15 %`)}
 if(b.type==='kraemer'){const k=Math.min(10,WORKS.filter(t=>t!=='kraemer'&&operating(t)).length);m*=1+.03*k;if(k)f.push(`${k} andere Gewerbe: +${k*3} %`)}
 const ns=S.b.filter(x=>x.type===b.type&&built(x)&&!x.dec).length;if(ns>1&&!['schule','arzt'].includes(b.type)){const sf2=Math.max(.6,1-.08*(ns-1));m*=sf2;f.push(`${ns} gleiche Betriebe im Dorf: −${Math.round((1-sf2)*100)} %`)}
 const um=upMul(b);if(um>1){m*=um;f.push(`Ausstattung: +${Math.round((um-1)*100)} %`)}const am=animMul(b);if(am>1){m*=am;f.push(`Tiere: +${Math.round((am-1)*100)} %`)}{const xm=extraMul(b);if(xm.m>1){m*=xm.m;f.push(...xm.t)}}
 const gb=govBonus(b);if(gb.v){m*=1+gb.v;f.push(`${gb.t}: +${Math.round(gb.v*100)} %`)}
 {const ia=inputAvail(b);if(ia<1){const f2=.5+.5*ia;m*=f2;f.push(`${ia<=0?'Rohstoffe fehlen':'Rohstoffe knapp'}: ×${Math.round(f2*100)} %`)}}
 {const fm=fightMul(b);if(fm<1){m*=fm;f.push(`Streit unter Kollegen: −${Math.round((1-fm)*100)} %`)}}
 const sm=SEAMUL[b.type];if(sm&&sm[SEA]!==1){m*=sm[SEA];f.push(`${SEASONS[SEA]}: ${sm[SEA]>1?'+':''}${Math.round((sm[SEA]-1)*100)} %`)}
 if(d.qual&&pr.some(p=>p.edu!==b.type))f.push(d.qual===2?'ohne Ausbildung geht es nicht':'ohne Ausbildung nur halbe Kraft');
 return{m,f,n:pr.length}}
function news(s){const g=S.simGh!=null?S.simGh:gNow();S.news.unshift({g,s});if(S.news.length>200)S.news.length=200}
function earn(dow,dt,st){for(const b of S.b){const d=BT[b.type];if(d.kind!=='work'||!built(b))continue;const pi=prodInfo(b,dow,st);if(!pi.m)continue;let r=0;
 const dg=S.dg||(S.dg={gross:0,food:0});for(const p of workers(b))if(worksOn(p,dow,st)){const v=d.rate*eff(p)*eduMul(p,b)*pi.m*dt,fd=v*(p.spend||.17)*FOODF();r+=v-fd;dg.gross+=v;dg.food+=fd;b.wh=(b.wh||0)+dt;b.dg=b.dg||{g:0,f:0};b.dg.g+=v;b.dg.f+=fd}b.wip=(b.wip||0)+r}}
function flush(){const bs=[];let N=0,an=0;for(const b of S.b){const d=BT[b.type];if(d.kind!=='work'||!built(b))continue;if(b.type==='ackerhof')fieldWork(b,b.wh||0);const ad=animDay(b);const v=(b.wip||0)+ad.pts;b.wip=0;an+=ad.pts;
  if(ad.pts)for(const a of b.animals)a.e=(a.e||0)+(ad.per[a.id]||0);bs.push([b,v]);N+=v}
 const F=dayFixed(),owe=(S.owe||0)+F.total,pay=Math.min(owe,N);S.owe=Math.min(owe-pay,F.total*3);const k=N>0?(N-pay)/N:0,dg=S.dg||{gross:0,food:0};
 S.book={gross:dg.gross+an,food:dg.food,dep:F.dep,maint:F.maint,paid:pay,net:N-pay,owe:S.owe,tax:(S.book&&S.book.tax)||0};S.dg={gross:0,food:0};
 for(const[b,v0]of bs){consume(b);const v=v0*k,bg=b.dg||{g:0,f:0};b.dg={g:0,f:0};const an2=animDay(b).pts;b.bk={g:bg.g+an2,f:bg.f,fix:v0-v,fund:0,res:0,mkt:0,pend:0};b.today=v;if(v<=0)continue;let rest=v;
  if(INPUT[b.type]&&(b.fund||0)<fundTarget(b)){const put=Math.min(rest*.25,fundTarget(b)-(b.fund||0));b.fund=(b.fund||0)+put;rest-=put;b.bk.fund=put}
  const rk=resOf(b.type);if(rk&&b.keep){const want=v*b.keep/RES[rk].v*(1+.15*spz(b,'res')),room=Math.max(0,resCap(rk)-(S.res[rk]||0)),got=Math.min(want,room);S.res[rk]=(S.res[rk]||0)+got;const pc=got*RES[rk].v/(1+.15*spz(b,'res'));rest-=pc;b.kept=got;b.bk.res=pc}else b.kept=0;
  const rs=b.resv||0,mk=Math.min(rest*rs,Math.max(0,mktCap(b)-(b.mkt||0)));b.mkt=(b.mkt||0)+mk;b.bk.mkt=mk;b.bk.pend=rest-mk;b.pend=Math.min(cap(b),(b.pend||0)+rest-mk)}}
const resOf=t=>RESK.find(k=>RES[k].src===t);
const resCap=k=>S.b.filter(b=>b.type===RES[k].src&&built(b)).reduce((s,b)=>s+40+40*upLvl(b,'lager'),0);
const mktCap=b=>Math.round(cap(b)*.4*(1+.5*upLvl(b,'lager'))*(1+.3*spz(b,'mkt')));
function resCost(t){const r=RCOST[t];if(!r)return null;const m=1+pop()/80,o={};for(const k in r)o[k]=Math.ceil(r[k]*m);return o}
function resMissing(t){const r=resCost(t);if(!r)return[];return Object.keys(r).filter(k=>(S.res[k]||0)<r[k]).map(k=>[k,r[k]-Math.floor(S.res[k]||0)])}
function payRes(t){const r=resCost(t);if(!r)return true;if(resMissing(t).length)return false;for(const k in r)S.res[k]-=r[k];return true}
function press(h,t){if(!operating('zeitung'))return;const g=S.simGh!=null?S.simGh:gNow();(S.paper=S.paper||[]).unshift({g,h,t:t||''});if(S.paper.length>40)S.paper.length=40}
function maintOf(b){const d=BT[b.type];if(!built(b)||d.kind==='deco'&&b.type!=='koppel')return d.kind==='deco'?.01:0;let m=d.cost*.002*({gutshaus:1.5,fachwerk:1.2,kirche:1.2}[b.type]||1);
 if(d.kind==='house'){for(const id of[...Object.values(b.items||{}),...Object.values(b.items2||{})])if(ITEM[id])m+=ITEM[id].p*.003;for(const bd of b.beds||[])m+=bd.lvl*.04}
 if(d.kind==='work')m+=(WUP.reduce((s,[k])=>s+upLvl(b,k),0)+upLvl(b,'spez')*1.5)*.12;return m}
function dayFixed(){let dep=0;for(const p of S.p){if(p.job&&!p.retired&&!p.kid){const jb=byId(p.job);if(!(jb&&BT[jb.type].rate===0))continue}dep+=(p.kid&&ageOf(p)<5?.5:.8)*FOODF()}let maint=0;for(const b of S.b)maint+=maintOf(b);return{dep,maint,total:dep+maint}}
function dayEst(b){const d=BT[b.type],pi=prodInfo(b,null);let r=0;if(pi.m)for(const p of workers(b))if(!p.sick&&!p.retired)r+=d.rate*eff(p)*eduMul(p,b);return{work:r*pi.m*9,anim:animDay(b).pts,pi}}
function befriend(a,b){if(a===b||a.friends.includes(b.id)||a.partner===b.id)return false;a.friends.push(b.id);b.friends.push(a.id);return true}
function tryFriend(prob,where){const ad=S.p.filter(p=>!p.kid||ageOf(p)>=12);if(ad.length<2)return;const a=pick(ad),b=pick(ad);if(a!==b&&a.fam!==b.fam&&rnd()<prob&&befriend(a,b))news(`${a.first} und ${b.first} haben sich ${where} angefreundet.`)}
const WHERE={hafenschenke:'in der Hafenschenke',spielplatz:'auf dem Spielplatz',pfarrhaus:'im Pfarrhaus',biergarten:'im Biergarten',hackplatz:'am Hackplatz',rodelhang:'am Rodelhang',stockbahn:'an der Eisstockbahn',liederhalle:'im Gesangverein',dorfplatz:'am Brunnen',gasthaus:'im Gasthaus',eislauf:'am Weiher',tanzsaal:'beim Tanzen',kirche:'nach der Messe'};
const bedBonus=p=>{const bd=bedOf(p);return bd?[0,.15,.3,.45][bd.lvl]+(bd.o.length>1?.3:0):0};
function sickDays(p,sev){return(2+sev*2+rnd()*3)*(arztOn()?.55:1)*Math.max(.5,1-.1*spzSum('heal'))}
function daily(day){const dow=day%7,W=Math.floor(day/7),st=careStay2(dow),ar=arztOn(),gh=day*24+24;
 const MB=meetBonus()+.05*spzSum('dorf'),HDB={};for(const b of S.b)if(b.hd&&b.hd.length)HDB[b.id]=Math.min(.15,.04*HDECO.filter(x=>x.s===SEA&&b.hd.includes(x.id)).length);
 for(const p of S.p){if(p.kid){p.sat+=(75-p.sat)*.2;continue}
  const w=worksOn(p,dow,st)||!p.sick&&dutyOn(p,dow),t=tol(p);const hh0=byId(p.home);let dlt=(w?-(7-t):t)+MB+(HDB[p.home]||0)+(p.job?(HDB[p.job]||0)*.6:0)+relSat(p)+(hh0?yardBonus(hh0)+homeBonus(p,hh0):0)+mournEff(p)+(S.b.some(b=>b.type==='leuchtturm'&&built(b))?.05:0);if(p.fb)p.fb=Math.max(0,p.fb-1/28);
  const h=byId(p.home),hi=h&&((p.apt||0)===1?h.items2:h.items);if(SEA===0&&!(hi&&hi.ofen))dlt-=.6;if(SEA===1)dlt+=.2;if(SEA===2)dlt+=.4;if(p.sick)dlt-=1;
  p.sat=clamp(p.sat+dlt,0,100)}
 // Krankheit
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.sick){if(gh>=p.sick.until){const pd=S.pan&&S.pan.until>W;let dr=p.sick.sev>=3?(ar?.002:.03):p.sick.sev===2?(ar?.0003:.004):0;if(a>70||a<2)dr*=2;
    if(pd&&S.pan.dead>=S.pan.cap)dr=0;if(rnd()<dr){if(pd)S.pan.dead++;mournDeath(p);removePerson(p,`${pName(p)} ist nach schwerer Krankheit verstorben.`);continue}
    p.sick=null;p.imm=W+6;news(`${p.first} ist wieder gesund.`)}else if(p.sick.until-gh>24*21)p.sick.until=gh+24*7;continue}
  if(p.imm&&W<p.imm)continue;
  const kh=byId(p.home);let ch=.0025*(SEA===0?2:SEA===3?1.3:1)*(a>65?2:1)*(ar?.6:1)*[1,.85,.7][(kh&&kh.klo)||0];if(rnd()<ch){const sev=rnd()<.7?1:rnd()<.8?2:3;p.sick={sev,until:gh+sickDays(p,sev)*24};news(`${p.first} ist ${['','leicht','ernsthaft','schwer'][sev]} erkrankt.`)}}
 if(!(S.pan&&S.pan.until>W)&&W>(S.week0+20)&&W>(S.lastPan||-99)+20&&rnd()<.00015){S.lastPan=W;S.pan={until:W+4,dead:0,cap:Math.floor(pop()/3)};news('Eine Grippewelle zieht durchs Land.');toast('Eine Grippewelle zieht durchs Land! Ein Arzt hilft sehr.');
  for(const p of S.p)if(!p.sick&&!(p.imm&&W<p.imm)&&rnd()<.4){const sev=rnd()<.6?1:2+(rnd()<.3);p.sick={sev,until:gh+sickDays(p,sev)*24*1.5}}}
 // Betriebe & Treffpunkte
 for(const b of S.b){const d=BT[b.type];if(!built(b))continue;
  if(d.kind==='work'){if(d.need==='forest')b.res=forestAt(b.x+d.w/2,b.y+d.h/2);
   if(!b.dec){if(workers(b).length<d.min){b.under=(b.under||0)+1;if(b.under>=42){b.dec=1;b.closed=0;news(`${d.n} musste schließen: zu wenig Leute.`)}}else b.under=0}
   else{b.closed=(b.closed||0)+1;const o=b.dec;if(b.closed>=70)b.dec=3;else if(b.closed>=28)b.dec=2;if(b.dec>o)news(`${d.n} verfällt weiter.`)}}
  if(d.kind==='meet'){const sw=d.ground?1:(d.sea||[1,1,1,1])[SEA],f=Math.min(.6,d.f*sw);for(let k=0;k<2;k++)tryFriend(f,WHERE[b.type]);
   if(rnd()<d.c*3*sw){const sg=adults().filter(p=>!p.partner&&ageOf(p)<60&&ageOf(p)>=18),a=pick(sg);if(a){const fr=sg.filter(q=>q!==a&&a.friends.includes(q.id)&&!kin(a,q)&&agesOK(a,q));if(fr.length){const b2=pick(fr);a.partner=b2.id;b2.partner=a.id;
    news(b.type==='kirche'?`Hochzeit! ${a.first} und ${b2.first} haben geheiratet.`:`${a.first} und ${b2.first} sind jetzt ein Paar.`);if(b.type==='kirche')press('Hochzeit in der Dorfkirche',`${pName(a)} und ${pName(b2)} haben sich das Jawort gegeben. Das ganze Dorf gratuliert.`);
    coupleMove(a,b2)}}}}}
 // Zuzug
 const avg=S.p.reduce((s,p)=>s+p.sat,0)/Math.max(1,S.p.length);
 zuzug(avg);
 govTrim();trainDay();affairs();fights();tempDay();rentDay();orderTick(curW());calDay(day+1);dinnerDay(day+1);
 if(dow===6)weekly(W+1)}
function weekly(W){const ar=arztOn();{const th=taxFree();if(S.pts>th){const tx=Math.round((S.pts-th)*.12);S.pts-=tx;S.book=S.book||{};S.book.tax=tx;S.taxSum=(S.taxSum||0)+tx}else if(S.book)S.book.tax=0}
 for(const b of S.b){if(!b.animals||!b.animals.length)continue;for(const a of[...b.animals])if(W>=a.die){b.animals=b.animals.filter(x=>x!==a);const yr=Math.round((W-a.born)/52);
  news(`${ANIM[a.t].n}${a.n?' '+a.n:''} vom ${BT[b.type].n} ist mit ${yr} Jahren gestorben.${a.e?` Sie hat ${Math.round(a.e)} Punkte eingebracht.`:''}`)}}
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.kid&&a>=16){p.kid=false;p.wd=[0,0,0,0,0,1,0];news(`${p.first} ist jetzt 16 und darf am Wochenende aushelfen.`)}
  if(!p.kid&&a===18&&!p.adult18){p.adult18=1;comeOfAge(p)}
  if(!p.kid&&a>=67&&!p.retired){p.retired=true;p.job=null;news(`${pName(p)} geht in den Ruhestand.`)}
  if(a>=76&&rnd()<.0025*(a-75)){press('Nachruf',`${pName(p)} ist mit ${a} Jahren friedlich eingeschlafen. Das Dorf trauert.`);mournDeath(p);removePerson(p,`${pName(p)} ist im Alter von ${a} Jahren friedlich eingeschlafen.`);continue}
  if(p.train&&W>=p.train.until){p.edu=p.train.k;p.train=null;news(`${p.first} hat die Ausbildung zum ${BT[p.edu].job[0]} abgeschlossen.`)}}
 shelterWeek(W);pregWeek(W);wlAuto();wgWeek();petWeek();fieldWeek(W);winterAnimals(W);eduWeek();groupWeek()}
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
function placeB(type,x,y){const d=BT[type],b={id:S.nid++,type,x,y,v:rnd()*5|0,pend:0,items:{},beds:[],ext:[],done:now()+(d.kind==='deco'?1500:d.kind==='house'?20000:30000),moved:d.kind!=='house',dec:0,under:0};
 if(typeof resOf==='function'&&resOf(type))b.keep=.25;if(INPUT[type]){b.inv={};for(const k in INPUT[type])b.inv[k]=INPUT[type][k]*10}
 b.dur=b.done-now();const en=entOf(type,x,y,b.id);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}S.b.push(b);rebuildNet();return b}
function moveB(b,x,y){occupy(b,false);const dx=x-b.x,dy=y-b.y;b.x=x;b.y=y;b.ext=(b.ext||[]).map(([a,c])=>[a+dx,c+dy]).filter(([a,c])=>inMap(a,c)&&!OCC[ix(a,c)]&&!TT[ix(a,c)]&&!ELEV[ix(a,c)]);
 const en=entOf(b.type,x,y,b.id);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}b.done=now()+8000;b.dur=8000;rebuildNet()}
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
function newGame(o){o=o||{};const seed=rnd()*1e9|0;S={v:4,seed,ph:(seed%1000)/159,pts:180,b:[],p:[],nid:o.nid||1,decor:[],fest:null,lastFest:-999,lastMkt:-999,lastComp:-999,news:[],simGh:null,sf:{},exp:0,mayor:null,council:[],res:{},paper:[],vid:0,vname:'Frostwald',max:MAXPOP0,nb:{},team:{},dg:{gross:0,food:0},kgroups:[],wl:[],fights:[],graves:[]};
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
