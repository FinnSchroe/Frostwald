function news(s){const g=S.simGh!=null?S.simGh:gNow();S.news.unshift({g,s});if(S.news.length>60)S.news.length=60}
function earn(dow,dt,st){for(const b of S.b){const d=BT[b.type];if(d.kind!=='work'||!built(b))continue;const pi=prodInfo(b,dow,st);if(!pi.m)continue;let r=0;
 const dg=S.dg||(S.dg={gross:0,food:0});for(const p of workers(b))if(worksOn(p,dow,st)){const v=d.rate*eff(p)*eduMul(p,b)*pi.m*dt,fd=v*(p.spend||.17);r+=v-fd;dg.gross+=v;dg.food+=fd;b.wh=(b.wh||0)+dt}b.wip=(b.wip||0)+r}}
function flush(){const bs=[];let N=0,an=0;for(const b of S.b){const d=BT[b.type];if(d.kind!=='work'||!built(b))continue;const ad=animDay(b);const v=(b.wip||0)+ad.pts;b.wip=0;an+=ad.pts;
  if(ad.pts)for(const a of b.animals)a.e=(a.e||0)+(ad.per[a.id]||0);bs.push([b,v]);N+=v}
 const F=dayFixed(),owe=(S.owe||0)+F.total,pay=Math.min(owe,N);S.owe=Math.min(owe-pay,F.total*3);const k=N>0?(N-pay)/N:0,dg=S.dg||{gross:0,food:0};
 S.book={gross:dg.gross+an,food:dg.food,dep:F.dep,maint:F.maint,paid:pay,net:N-pay,owe:S.owe,tax:(S.book&&S.book.tax)||0};S.dg={gross:0,food:0};
 for(const[b,v0]of bs){consume(b);const v=v0*k;b.today=v;if(v<=0)continue;let rest=v;
  if(INPUT[b.type]&&(b.fund||0)<fundTarget(b)){const put=Math.min(rest*.25,fundTarget(b)-(b.fund||0));b.fund=(b.fund||0)+put;rest-=put}
  const rk=resOf(b.type);if(rk&&b.keep){const want=v*b.keep/RES[rk].v,room=Math.max(0,resCap(rk)-(S.res[rk]||0)),got=Math.min(want,room);S.res[rk]=(S.res[rk]||0)+got;rest-=got*RES[rk].v;b.kept=got}else b.kept=0;
  const rs=b.resv||0,mk=Math.min(rest*rs,Math.max(0,mktCap(b)-(b.mkt||0)));b.mkt=(b.mkt||0)+mk;b.pend=Math.min(cap(b),(b.pend||0)+rest-mk)}}
const resOf=t=>RESK.find(k=>RES[k].src===t);
const resCap=k=>S.b.filter(b=>b.type===RES[k].src&&built(b)).reduce((s,b)=>s+40+40*upLvl(b,'lager'),0);
const mktCap=b=>Math.round(cap(b)*.4*(1+.5*upLvl(b,'lager')));
function resCost(t){const r=RCOST[t];if(!r)return null;const m=1+pop()/80,o={};for(const k in r)o[k]=Math.ceil(r[k]*m);return o}
function resMissing(t){const r=resCost(t);if(!r)return[];return Object.keys(r).filter(k=>(S.res[k]||0)<r[k]).map(k=>[k,r[k]-Math.floor(S.res[k]||0)])}
function payRes(t){const r=resCost(t);if(!r)return true;if(resMissing(t).length)return false;for(const k in r)S.res[k]-=r[k];return true}
function press(h,t){if(!operating('zeitung'))return;const g=S.simGh!=null?S.simGh:gNow();(S.paper=S.paper||[]).unshift({g,h,t:t||''});if(S.paper.length>40)S.paper.length=40}
function maintOf(b){const d=BT[b.type];if(!built(b)||d.kind==='deco'&&b.type!=='koppel')return d.kind==='deco'?.01:0;let m=d.cost*.002*({gutshaus:1.5,fachwerk:1.2,kirche:1.2}[b.type]||1);
 if(d.kind==='house'){for(const id of Object.values(b.items||{}))if(ITEM[id])m+=ITEM[id].p*.003;for(const bd of b.beds||[])m+=bd.lvl*.04}
 if(d.kind==='work')m+=WUP.reduce((s,[k])=>s+upLvl(b,k),0)*.12;return m}
function dayFixed(){let dep=0;for(const p of S.p){if(p.job&&!p.retired&&!p.kid)continue;dep+=p.kid&&ageOf(p)<5?.5:.8}let maint=0;for(const b of S.b)maint+=maintOf(b);return{dep,maint,total:dep+maint}}
function dayEst(b){const d=BT[b.type],pi=prodInfo(b,null);let r=0;if(pi.m)for(const p of workers(b))if(!p.sick&&!p.retired)r+=d.rate*eff(p)*eduMul(p,b);return{work:r*pi.m*9,anim:animDay(b).pts,pi}}
function befriend(a,b){if(a===b||a.friends.includes(b.id)||a.partner===b.id)return false;a.friends.push(b.id);b.friends.push(a.id);return true}
function tryFriend(prob,where){const ad=S.p.filter(p=>!p.kid||ageOf(p)>=12);if(ad.length<2)return;const a=pick(ad),b=pick(ad);if(a!==b&&a.fam!==b.fam&&rnd()<prob&&befriend(a,b))news(`${a.first} und ${b.first} haben sich ${where} angefreundet.`)}
const WHERE={hackplatz:'am Hackplatz',rodelhang:'am Rodelhang',stockbahn:'an der Eisstockbahn',liederhalle:'im Gesangverein',dorfplatz:'am Brunnen',gasthaus:'im Gasthaus',eislauf:'am Weiher',tanzsaal:'beim Tanzen',kirche:'nach der Messe'};
const bedBonus=p=>{const bd=bedOf(p);return bd?[0,.15,.3,.45][bd.lvl]+(bd.o.length>1?.3:0):0};
function sickDays(p,sev){return(2+sev*2+rnd()*3)*(arztOn()?.55:1)}
function daily(day){const dow=day%7,W=Math.floor(day/7),st=careStay(dow),ar=arztOn(),gh=day*24+24;
 for(const p of S.p){if(p.kid){p.sat+=(75-p.sat)*.2;continue}
  const w=worksOn(p,dow,st),t=tol(p);let dlt=w?-(7-t):t;if(p.fb)p.fb=Math.max(0,p.fb-1/28);
  const h=byId(p.home);if(SEA===0&&!(h&&h.items&&h.items.ofen))dlt-=.6;if(SEA===1)dlt+=.2;if(SEA===2)dlt+=.4;if(p.sick)dlt-=1;
  p.sat=clamp(p.sat+dlt,0,100)}
 // Krankheit
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.sick){if(gh>=p.sick.until){const pd=S.pan&&S.pan.until>W;let dr=p.sick.sev>=3?(ar?.002:.03):p.sick.sev===2?(ar?.0003:.004):0;if(a>70||a<2)dr*=2;
    if(pd&&S.pan.dead>=S.pan.cap)dr=0;if(rnd()<dr){if(pd)S.pan.dead++;removePerson(p,`${pName(p)} ist nach schwerer Krankheit verstorben.`);continue}
    p.sick=null;news(`${p.first} ist wieder gesund.`)}continue}
  let ch=.0025*(SEA===0?2:SEA===3?1.3:1)*(a>65?2:1)*(ar?.6:1);if(rnd()<ch){const sev=rnd()<.7?1:rnd()<.8?2:3;p.sick={sev,until:gh+sickDays(p,sev)*24};news(`${p.first} ist ${['','leicht','ernsthaft','schwer'][sev]} erkrankt.`)}}
 if(!(S.pan&&S.pan.until>W)&&W>(S.week0+20)&&rnd()<.00015){S.pan={until:W+4,dead:0,cap:Math.floor(pop()/3)};news('Eine Grippewelle zieht durchs Land.');toast('Eine Grippewelle zieht durchs Land! Ein Arzt hilft sehr.');
  for(const p of S.p)if(!p.sick&&rnd()<.4){const sev=rnd()<.6?1:2+(rnd()<.3);p.sick={sev,until:gh+sickDays(p,sev)*24*1.5}}}
 // Betriebe & Treffpunkte
 for(const b of S.b){const d=BT[b.type];if(!built(b))continue;
  if(d.kind==='work'){if(d.need==='forest')b.res=forestAt(b.x+d.w/2,b.y+d.h/2);
   if(!b.dec){if(workers(b).length<d.min){b.under=(b.under||0)+1;if(b.under>=42){b.dec=1;b.closed=0;news(`${d.n} musste schließen: zu wenig Leute.`)}}else b.under=0}
   else{b.closed=(b.closed||0)+1;const o=b.dec;if(b.closed>=70)b.dec=3;else if(b.closed>=28)b.dec=2;if(b.dec>o)news(`${d.n} verfällt weiter.`)}}
  if(d.kind==='meet'){const f=d.f*(b.type==='eislauf'&&SEA!==0?.5:1);for(let k=0;k<2;k++)tryFriend(f,WHERE[b.type]);
   if(rnd()<d.c*3){const sg=adults().filter(p=>!p.partner&&ageOf(p)<60),a=pick(sg);if(a){const fr=sg.filter(q=>q!==a&&a.friends.includes(q.id)&&!kin(a,q));if(fr.length){const b2=pick(fr);a.partner=b2.id;b2.partner=a.id;
    news(b.type==='kirche'?`Hochzeit! ${a.first} und ${b2.first} haben geheiratet.`:`${a.first} und ${b2.first} sind jetzt ein Paar.`);if(b.type==='kirche')press('Hochzeit in der Dorfkirche',`${pName(a)} und ${pName(b2)} haben sich das Jawort gegeben. Das ganze Dorf gratuliert.`);
    const ha=byId(a.home),hb=byId(b2.home);if(ha&&hb&&ha!==hb){const la=dwellers(ha).length,lb=dwellers(hb).length;if(la===1&&lb<BT[hb.type].cap){a.home=hb.id;news(`${a.first} zieht zu ${b2.first}.`)}else if(lb===1&&la<BT[ha.type].cap){b2.home=ha.id;news(`${b2.first} zieht zu ${a.first}.`)}}ensureBeds()}}}}}
 // Zuzug
 const avg=S.p.reduce((s,p)=>s+p.sat,0)/Math.max(1,S.p.length);
 for(const h of S.b){if(BT[h.type].kind!=='house'||!built(h)||!h.moved)continue;const free=BT[h.type].cap-dwellers(h).length;
  if(free>0&&avg>=45&&pop()<vMax()&&rnd()<.11){if(rnd()<.28&&relative(h))continue;const sur=freeSur(),fam=S.nid++,a=mkP({sur,fam,home:h.id});if(rnd()<.25)a.edu=pick(QUALS);a.arr=1;S.p.push(a);
   if(free>=2&&rnd()<.4){const b2=mkP({sur,fam,home:h.id,sex:a.sex==='m'?'f':'m'});b2.arr=1;a.partner=b2.id;b2.partner=a.id;S.p.push(b2);
    if(free>=3&&rnd()<.5){const c=mkP({sur,fam,home:h.id,kid:true});c.arr=1;S.p.push(c)}news(`Das Ehepaar ${sur} zieht ins Dorf.`)}else news(`${pName(a)} zieht neu ins Dorf.`);ensureBeds()}}
 govTrim();trainDay();affairs();
 if(dow===6)weekly(W+1)}
function weekly(W){const ar=arztOn();{const th=taxFree();if(S.pts>th){const tx=Math.round((S.pts-th)*.12);S.pts-=tx;S.book=S.book||{};S.book.tax=tx;S.taxSum=(S.taxSum||0)+tx}else if(S.book)S.book.tax=0}
 for(const b of S.b){if(!b.animals||!b.animals.length)continue;for(const a of[...b.animals])if(W>=a.die){b.animals=b.animals.filter(x=>x!==a);const yr=Math.round((W-a.born)/52);
  news(`${ANIM[a.t].n}${a.n?' '+a.n:''} vom ${BT[b.type].n} ist mit ${yr} Jahren gestorben.${a.e?` Sie hat ${Math.round(a.e)} Punkte eingebracht.`:''}`)}}
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.kid&&a>=15){p.kid=false;p.wd=[1,1,1,0,0,0,0];news(`${p.first} ist jetzt erwachsen und kann arbeiten.`)}
  if(!p.kid&&a>=67&&!p.retired){p.retired=true;p.job=null;news(`${pName(p)} geht in den Ruhestand.`)}
  if(a>=76&&rnd()<.0025*(a-75)){press('Nachruf',`${pName(p)} ist mit ${a} Jahren friedlich eingeschlafen. Das Dorf trauert.`);removePerson(p,`${pName(p)} ist im Alter von ${a} Jahren friedlich eingeschlafen.`);continue}
  if(p.train&&W>=p.train.until){p.edu=p.train.k;p.train=null;news(`${p.first} hat die Ausbildung zum ${BT[p.edu].job[0]} abgeschlossen.`)}}
 for(const m of S.p.filter(p=>p.sex==='f'&&!p.kid&&p.partner&&pop()<vMax()*1.04)){const a=ageOf(m),f=S.p.find(q=>q.id===m.partner);if(!f||f.home!==m.home||a<18||a>42)continue;const h=byId(m.home);if(!h||dwellers(h).length>=BT[h.type].cap)continue;
  const kids=S.p.filter(q=>q.fam===m.fam&&q.kid).length;if(rnd()<.05/(1+kids*.6)){const sex=rnd()<.5?'m':'f',c=mkP({sur:m.sur,fam:m.fam,home:m.home,kid:true,sex,age:0,native:true,clans:[...new Set([...(m.clans||[m.fam]),...(f.clans||[f.fam])])].slice(-6)});c.born=W;for(const k of DISCK)c.tal[k]=clamp(((m.tal?m.tal[k]:.5)+(f.tal?f.tal[k]:.5))/2+(rnd()-.5)*.5,.08,1);S.p.push(c);
   news(`${m.first} und ${f.first} haben ${sex==='m'?'einen Sohn':'eine Tochter'} bekommen: ${c.first}.`);toast(`Ein Baby im Dorf: ${c.first} ${c.sur}`);press('Nachwuchs im Dorf',`${m.first} und ${f.first} ${m.sur} freuen sich über ${sex==='m'?'einen Sohn':'eine Tochter'}: ${c.first}.`);
   if(rnd()<(ar?.012:.05)){m.sick={sev:2,until:(W*7+7)*24+sickDays(m,2)*24};news(`${m.first} geht es nach der Geburt nicht gut. Sie braucht Ruhe.`)}
   if(rnd()<(ar?.0005:.004))removePerson(c,`${c.first} hat die ersten Tage leider nicht überstanden.`);ensureBeds()}}}
function advance(to){if(S.simGh==null)S.simGh=to;if(to-S.simGh>24*7*60)S.simGh=to-24*7*60;let g=S.simGh,day=-1,st=null;
 while(g<to-1e-9){const nx=Math.min(to,Math.floor(g)+1),dt=nx-g,hr=Math.floor(g)%24,dy=Math.floor(g/24),dow=dy%7;S.simGh=g;if(dy!==day){day=dy;st=careStay(dow)}
  if(hr>=8&&hr<17)earn(dow,dt,st);if(hr===17&&g===Math.floor(g))flush();if(Math.floor(nx/24)>dy){updSeasonAt(dy+1);daily(dy)}g=nx}S.simGh=to}
function updSeasonAt(day){SEA=seasonOf(Math.floor(day/7))}
const festCool=()=>Math.max(0,S.lastFest+96-gNow());
const festActive=()=>S.fest&&S.fest.until>gNow();
const festBonus=f=>{const raw=f.b+S.decor.reduce((s,id)=>s+DECOR.find(d=>d.id===id).b,0),c=plazaCap();return Math.round(raw*Math.min(1,c/Math.max(1,pop())))};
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
 const hl=S.p.filter(p=>p.home===b.id);for(const p of hl){const h=freeBed();if(h)p.home=h.id;else p.home=null}
 const gone=hl.filter(p=>!p.home);if(gone.length){S.p=S.p.filter(p=>!gone.includes(p));news(`${[...new Set(gone.map(p=>p.sur))].join(', ')} ${gone.length>1?'haben':'hat'} das Dorf verlassen. Es gab keinen Platz mehr.`)}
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
function newGame(o){o=o||{};const seed=rnd()*1e9|0;S={v:4,seed,ph:(seed%1000)/159,pts:180,b:[],p:[],nid:o.nid||1,decor:[],fest:null,lastFest:-999,lastMkt:-999,lastComp:-999,news:[],simGh:null,sf:{},exp:0,mayor:null,council:[],res:{},paper:[],vid:0,vname:'Frostwald',max:MAXPOP0,nb:{},team:{},dg:{gross:0,food:0}};
 POND=[13+(seed%4),38+((seed>>3)%4)];S.pond=POND;GX0=0;GY0=0;GW=N;GH=N;alloc();for(let i=0;i<NN;i++)TV[i]=h2(seed+5,tX(i),tY(i));fillTiles(0,0,N,N);
 const g=gNow();S.simGh=g;S.week0=weekAbs(g);S.yoff=(52-S.week0%52+1)%52;
 const hof=placeB('hof',19,24);hof.done=0;hof.pend=12;const hs=placeB('bauernhaus',23,26);hs.done=0;hs.moved=true;
 if(o.settlers){settle(hof,hs,o);return}
 const sur='Brandt',fam=S.nid++;
 const a=mkP({first:'Johann',sur,fam,sex:'m',age:38,home:hs.id,fav:'hof',style:'G',social:'Familie'});S.p.push(a);
 const b=mkP({first:'Anna',sur,fam,sex:'f',age:35,home:hs.id,fav:'baecker',style:'B',social:'Freunde'});S.p.push(b);
 const c=mkP({first:'Fritz',sur,fam,sex:'m',kid:true,age:9,home:hs.id});S.p.push(c);
 a.partner=b.id;b.partner=a.id;a.job=hof.id;b.job=hof.id;a.wd=[1,1,1,0,0,0,0];b.wd=[1,1,1,0,0,0,0];
 a.look={c:'#3f6596',h:'#5a4636',r:'#6b4a2e',hs:1};b.look={c:'#b8433a',h:'#c98f2b',r:'#9a5a32',hs:0};c.look={c:'#3e7a52',h:'#b8433a',r:'#c99a4a',hs:0};
 S.cows0=1;hof.animals=[animObj('kuh',4),animObj('kuh',2)];ensureBeds();news('Familie Brandt bewirtschaftet einen kleinen Hof im verschneiten Wald.')}

// ---------- Figuren & Tiere (nur Anzeige) ----------
const A=new Map();
function bfs(s,t){if(!inMap(...s)||!inMap(...t))return[t];const si=ix(s[0],s[1]),ti=ix(t[0],t[1]);if(si===ti)return[t];if(!walkable(si)||!walkable(ti))return[t];const prev=new Int32Array(NN).fill(-1),q=[si];prev[si]=si;
 for(let k=0;k<q.length;k++){const c=q[k];if(c===ti)break;const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev[n]<0&&walkable(n)){prev[n]=c;q.push(n)}}}
 if(prev[ti]<0)return[t];const p=[];for(let c=ti;c!==prev[c];c=prev[c])p.push([tX(c),tY(c)]);return p.reverse()}
const plazaSpot=(b,k1,k2)=>{const t=bTiles(b);return t[(hsh(k1,k2)*t.length)|0]};
let CARE=new Set(),CAREDAY=-1;
function targetOf(p,g){const h=g%24,day=Math.floor(g/24),dow=day%7,sl=hsh(p.id,3),home=byId(p.home),a=ageOf(p);
 const homeT=home&&home.ent&&built(home)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'x',tile:ROADS.length?[tX(ROADS[p.id%ROADS.length]),tY(ROADS[p.id%ROADS.length])]:START,anim:'chat'};
 if(p.sick)return homeT;const pz=plazaB();
 if(festActive()&&pz&&h>7&&h<23.6&&a>=2){const sp=plazaSpot(pz,p.id,S.fest.until);return{key:'fest'+sp,tile:sp,anim:'dance'}}
 const [r0,s0]=SUNT[SEA];if(h<r0-1.2+sl||h>=21.3+sl*1.5)return homeT;
 if(CAREDAY!==day){CAREDAY=day;CARE=careStay(dow)}
 if(!p.kid&&worksOn(p,dow,CARE)&&h>=7.3+sl*.6&&h<17+sl*.5){const b=byId(p.job);if(b&&built(b)&&!b.dec&&b.ent){const o=BT[b.type].out;if(p.train&&h>=13&&h<16){const sc=S.b.find(x=>x.type==='schule'&&x.ent);if(sc)return{key:'s',tile:sc.ent,hide:true}}return{key:'w'+b.id,tile:b.ent,hide:!o,anim:o}}}
 if(p.kid){if(a<3)return homeT;const sc=S.b.find(b=>b.type==='schule'&&built(b)&&!b.dec&&b.ent);if(sc&&schoolOn()&&dow<5&&h>=8&&h<13)return{key:'s',tile:sc.ent,hide:true};if(h>=8.5&&h<16.5&&home&&home.ent)return{key:'play',tile:home.ent,anim:'play'};return homeT}
 if(h>=17.3&&h<19.8&&dow<6){const tg=S.b.find(b=>b.tr&&b.tr.includes(p.id)&&built(b)&&b.ent);if(tg){const D=DISC.find(x=>x.id===BT[tg.type].ground);return tg.type==='liederhalle'?{key:'t'+tg.id,tile:tg.ent,hide:true}:{key:'t'+tg.id,tile:tg.ent,anim:D.an}}}
 if(!p.kid&&h>=10&&h<17.3&&(p.friends.length||p.aff)&&hsh(p.id*7,day*9+Math.floor(h/2))<(p.aff?.35:.22)){const fid=p.aff&&hsh(p.id,day)<.5?p.aff:p.friends[(hsh(p.id,day+Math.floor(h/2))*p.friends.length)|0],f=S.p.find(x=>x.id===fid),fh=f&&byId(f.home);
  if(fh&&fh.ent&&built(fh)&&fh.id!==p.home)return{key:'v'+fh.id,tile:fh.ent,hide:true}}
 if(h>=17.5){const ms=S.b.filter(b=>BT[b.type].kind==='meet'&&built(b));if(ms.length&&hsh(p.id,day)<.65){const m=ms[(hsh(day,p.id)*ms.length)|0];
  if(BT[m.type].plaza)return{key:'m'+m.id,tile:plazaSpot(m,p.id,1),anim:'chat'};return m.type==='eislauf'?{key:'m'+m.id,tile:m.ent,skate:SEA===0?m:null,anim:SEA===0?null:'chat'}:{key:'m'+m.id,tile:m.ent,hide:true}}}
 const blk=Math.floor(h/1.5);if(hsh(p.id,day*20+blk)<.5&&ROADS.length){if(pz&&hsh(p.id,blk+day)<.6)return{key:'st'+blk,tile:plazaSpot(pz,blk,p.id),anim:'chat'};
  const r=ROADS[(hsh(p.id*3,blk+day)*ROADS.length)|0];return{key:'st'+blk,tile:[tX(r),tY(r)],anim:'chat'}}
 return homeT}
