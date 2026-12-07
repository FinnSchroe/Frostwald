function freeSur(){const u=new Set(S.p.map(p=>p.sur));const f=SURN.filter(s=>!u.has(s));return pick(f.length?f:SURN)}
function family(h,size){const sur=freeSur(),fam=S.nid++,a=mkP({sur,fam,home:h.id});if(rnd()<.25)a.edu=pick(QUALS);S.p.push(a);const out=[a];
 if(size>=2){const b=mkP({sur,fam,home:h.id,sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*10-5|0),19,60)});a.partner=b.id;b.partner=a.id;S.p.push(b);out.push(b)}
 for(let k=2;k<size;k++){const c=mkP({sur,fam,home:h.id,kid:true});S.p.push(c);out.push(c)}return out}
function moveInFamily(h){if(pop()+1>vMax()){news(`${DB(h).n} ist fertig, aber das Dorf ist voll.`);return}news(`${DB(h).n} ist fertig und steht leer. Im Haus legst du fest, ob ein Single oder eine Familie gesucht wird.`);toast(`${DB(h).n} ist fertig: Wer soll einziehen? (im Haus)`)}
const jobName=p=>{if(p.kid){if(typeof CSC!=='undefined'){if(CSC.has(p.id))return'Schulkind';if(CKG.has(p.id))return'Kindergartenkind'}return ageOf(p)<3?'Kleinkind':'Kind'}if(p.retired)return'im Ruhestand';const b=p.job&&byId(p.job);if(typeof isTeen==='function'&&isTeen(p))return b?DB(b).job[p.sex==='f'?1:0]+' (Aushilfe)':p.sex==='f'?'Jugendliche':'Jugendlicher';return b?DB(b).job[p.sex==='f'?1:0]:'ohne Arbeit'};
const favName=p=>BT[p.fav].job[p.sex==='f'?1:0];
const eduName=k=>BT[k].job[0]+'/in';
function freeBed(){const s=freeSlot();return s&&s.h}
function freeSlot(ex,need,emerg){need=need||1;let best=null,bc=1e9,any=null;for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved||b.dec||b===ex)continue;const cs=aptCaps(b);for(let i=0;i<cs.length;i++){const l=aptLoad(b,i);if(!l&&cs[i]>=need&&cs[i]<bc){bc=cs[i];best={h:b,i}}else if(emerg&&l+need<=cs[i]&&!any)any={h:b,i}}}return best||any}
function ensureBeds(){for(const h of S.b){if(DB(h).kind!=='house')continue;h.beds=h.beds||[];const dw=dwellers(h).map(p=>p.id);
 for(const bd of h.beds)bd.o=bd.o.filter(id=>dw.includes(id));h.beds=h.beds.filter(bd=>bd.o.length);
 for(const id of dw)if(!h.beds.some(bd=>bd.o.includes(id)))h.beds.push({o:[id],lvl:0})}}
const bedOf=p=>{const h=byId(p.home);return h&&h.beds?h.beds.find(bd=>bd.o.includes(p.id)):null};
function removePerson(p,why){S.p=S.p.filter(q=>q!==p);for(const q of S.p){q.friends=q.friends.filter(id=>id!==p.id);if(q.partner===p.id)q.partner=null}A.delete(p.id);if(S.mayor===p.id)S.mayor=null;if(S.council)S.council=S.council.filter(id=>id!==p.id);if(S.wl)S.wl=S.wl.filter(e=>S.p.some(q=>q.fam===e.fam));ensureBeds();if(why)news(why);fixOrphans()}

// Zufriedenheit & Arbeit
function tolParts(p){const b=p.job&&byId(p.job),h=byId(p.home);const job=b&&b.type===p.fav?.6:0,n=h?Object.values(((p.apt||0)===1?h.items2:h.items)||{}).filter(id=>ITEM[id]&&ITEM[id].s===p.style).length:0;
 const soc=p.social==='Familie'?((p.partner||S.p.some(q=>q!==p&&q.fam===p.fam&&q.home===p.home))?.4:0):Math.min(.4,.4*p.friends.length/Math.min(3,frCap(p)));
 const edu=b&&p.edu&&p.edu===b.type?.4:0,bd=bedOf(p),bed=bd?[0,.2,.4,.6][bd.lvl]+(bd.o.length>1?.2:0):0,int=Math.min(.6,n*.15);
 const sp=spaceBonus(p),com=Math.min(2,job+int+soc+edu+bed+sp);return{job,int,n,soc,edu,bed,sp,com,fest:Math.min(1,p.fb||0)}}
const tol=p=>{const t=tolParts(p);return Math.min(6,3+t.com+t.fest)};
const offMul=p=>S.mayor===p.id?.85:(S.council||[]).includes(p.id)?.92:1;
const eff=p=>(p.sat>=50?1+(p.sat-50)/250:.35+.65*p.sat/50)*(p.train?.8:1)*offMul(p);
const eduMul=(p,b)=>(DB(b).qual&&p.edu!==b.type?(DB(b).qual===2?0:.5):1)*(typeof jobFit==='function'?jobFit(p,b):1);
// Kasse: fasst fünf Tage bei voller Belegschaft, bester Laune und der aktuellen Ausstattung (wächst mit dem Ausbau)
const cap=b=>{const d=DB(b);return Math.round(5*(9*d.rate*d.slots*1.2*(typeof upMul==='function'?upMul(b):1)*(d.syn?1.15:1)+animDay(b).pts))};
const schoolOn=()=>operating('schule');
const arztOn=()=>S.b.some(b=>b.type==='arzt'&&built(b)&&!b.dec&&workers(b).some(p=>p.edu==='arzt'&&!p.sick));
function operating(t){return S.b.some(b=>b.type===t&&built(b)&&!b.dec&&workers(b).length>=BT[t].min)}
const careAge=()=>schoolOn()?2:5;
function careStay(dow){return typeof careCalcC==='function'&&!(S.simGh!=null&&S.simGh<gNow()-2)?careCalcC(dow).st:careStay2(dow)}
const worksOn=(p,dow,st)=>!!(p.job&&p.wd[dow]&&!p.sick&&!p.retired&&!(st&&st.has(p.id))&&!mschutz(p)&&(!isTeen(p)||dow>=5)&&!dutyOn(p,dow)&&!(typeof holOff==='function'&&holOff(p,dow)));
function prodInfo(b,dow,stIn){const d=DB(b),ws=workers(b),st=dow==null?null:(stIn||careStay(dow)),pr=dow==null?ws.filter(p=>!p.sick):ws.filter(p=>worksOn(p,dow,st)),f=[];let m=1;
 if(b.dec)return{m:0,f:['geschlossen'],n:pr.length};if(b.cut)return{m:0,f:['kein Weg ins Dorf'],n:pr.length};
 if(pr.length<d.min)return{m:0,f:[`zu wenig Leute (mindestens ${d.min})`],n:pr.length};
 const sf=d.slots===d.min?1:.85+.15*(pr.length-d.min)/(d.slots-d.min);if(sf<1)f.push(`nur ${pr.length} von ${d.slots} Leuten: ×${Math.round(sf*100)} %`);m*=sf;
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
// Lebenserwartung: im Mittel 80 Jahre, die meisten zwischen 72 und 88 (Normalverteilung, Streuung 5 Jahre), fest je Person.
// Wer beim Umstieg schon älter ist als sein Los, bekommt noch ein paar Jahre dazu, damit niemand plötzlich stirbt.
function lifeOf(p){if(p.life)return p.life;const u1=Math.max(1e-6,hsh(p.id*31+7,977)),u2=hsh(p.id*17+3,331),z=Math.sqrt(-2*Math.log(u1))*Math.cos(6.2832*u2);let L=clamp(80+5*z,60,99);const a=ageFr(p);if(a>=L-.2)L=a+.6+hsh(p.id,55)*4;return p.life=Math.round(L*100)/100}
function news(s){const g=S.simGh!=null?S.simGh:gNow();S.news.unshift({g,s});if(S.news.length>200)S.news.length=200}
function earn(dow,dt,st){for(const b of S.b){const d=DB(b);if(d.kind!=='work'||!built(b))continue;const pi=prodInfo(b,dow,st);if(!pi.m)continue;let r=0;
 const dg=S.dg||(S.dg={gross:0,food:0});for(const p of workers(b))if(worksOn(p,dow,st)){const v=d.rate*eff(p)*eduMul(p,b)*pi.m*dt,fd=v*(p.spend||.17)*FOODF();r+=v-fd;dg.gross+=v;dg.food+=fd;b.wh=(b.wh||0)+dt;b.dg=b.dg||{g:0,f:0};b.dg.g+=v;b.dg.f+=fd}b.wip=(b.wip||0)+r}}
function flush(){const bs=[];let N=0,an=0;for(const b of S.b){const d=DB(b);if(d.kind!=='work'&&!(d.staff&&d.rate)||!built(b))continue;if(b.type==='ackerhof')fieldWork(b,b.wh||0);const ad=animDay(b);const v=(b.wip||0)+ad.pts;b.wip=0;an+=ad.pts;
  if(ad.pts)for(const a of b.animals)a.e=(a.e||0)+(ad.per[a.id]||0);bs.push([b,v]);N+=v}
 const F=dayFixed(),owe=(S.owe||0)+F.total,pay=Math.min(owe,N);S.owe=Math.min(owe-pay,F.total*3);const k=N>0?(N-pay)/N:0,dg=S.dg||{gross:0,food:0};
 S.book={gross:dg.gross+an,food:dg.food,dep:F.dep,maint:F.maint,due:F.total,paid:pay,net:N-pay,owe:S.owe,tax:(S.book&&S.book.tax)||0};S.dg={gross:0,food:0};
 for(const[b,v0]of bs){consume(b);const v=v0*k,bg=b.dg||{g:0,f:0};b.dg={g:0,f:0};const an2=animDay(b).pts;b.bk={g:bg.g+an2,f:bg.f,fix:v0-v,fund:0,res:0,mkt:0,pend:0};b.today=v;if(v<=0)continue;let rest=v;
  if(INPUT[b.type]&&(b.fund||0)<fundTarget(b)){const put=Math.min(rest*.25,fundTarget(b)-(b.fund||0));b.fund=(b.fund||0)+put;rest-=put;b.bk.fund=put}
  const rk=resOf(b.type);if(rk&&b.keep){const want=v*b.keep/RES[rk].v*(1+.15*spz(b,'res')),room=Math.max(0,resCap(rk)-(S.res[rk]||0)),got=Math.min(want,room);S.res[rk]=(S.res[rk]||0)+got;const pc=got*RES[rk].v/(1+.15*spz(b,'res'));rest-=pc;b.kept=got;b.bk.res=pc}else b.kept=0;
  const rs=b.resv||0,mk=Math.min(rest*rs,Math.max(0,mktCap(b)-(b.mkt||0)));b.mkt=(b.mkt||0)+mk;b.bk.mkt=mk;const add=rest-mk,room=Math.max(0,cap(b)-(b.pend||0));b.bk.pend=Math.min(add,room);b.bk.lost=add-b.bk.pend;b.pend=(b.pend||0)+b.bk.pend}}
const resOf=t=>RESK.find(k=>RES[k].src===t);
// Was vom Tageslohn wohin geht, ohne etwas zu verändern (für die Vorschau in der Kasse). Ist das Dorflager voll, geht alles als Punkte in die Kasse.
function tillSplit(b,v){const o={v,fund:0,res:0,mkt:0,pend:0,lost:0,full:0};if(v<=0)return o;let rest=v;
 if(INPUT[b.type]&&(b.fund||0)<fundTarget(b)){o.fund=Math.min(rest*.25,fundTarget(b)-(b.fund||0));rest-=o.fund}
 const rk=resOf(b.type);if(rk&&b.keep){const m=1+.15*spz(b,'res'),want=v*b.keep/RES[rk].v*m,room=Math.max(0,resCap(rk)-(S.res[rk]||0)),got=Math.min(want,room);o.res=got*RES[rk].v/m;rest-=o.res;if(got<want-.01)o.full=1}
 o.mkt=Math.min(rest*(b.resv||0),Math.max(0,mktCap(b)-(b.mkt||0)));const add=rest-o.mkt,room=Math.max(0,cap(b)-(b.pend||0));o.pend=Math.min(add,room);o.lost=add-o.pend;return o}
function tillEst(b){const B=S.book,k=B&&B.net+B.paid>0?B.net/(B.net+B.paid):1;return tillSplit(b,((b.wip||0)+animDay(b).pts)*k)}
const resCap=k=>S.b.filter(b=>b.type===RES[k].src&&built(b)).reduce((s,b)=>s+40+40*upLvl(b,'lager'),0);
const mktCap=b=>Math.round(cap(b)*.4*(1+.5*upLvl(b,'lager'))*(1+.3*spz(b,'mkt')));
function resCost(t){const r=RCOST[t];if(!r)return null;const m=1+pop()/80,o={};for(const k in r)o[k]=Math.ceil(r[k]*m);return o}
function resMissing(t){const r=resCost(t);if(!r)return[];return Object.keys(r).filter(k=>(S.res[k]||0)<r[k]).map(k=>[k,r[k]-Math.floor(S.res[k]||0)])}
function payRes(t){const r=resCost(t);if(!r)return true;if(resMissing(t).length)return false;for(const k in r)S.res[k]-=r[k];return true}
function press(h,t){if(!operating('zeitung'))return;const g=S.simGh!=null?S.simGh:gNow();(S.paper=S.paper||[]).unshift({g,h,t:t||''});if(S.paper.length>40)S.paper.length=40}
function maintOf(b){const d=DB(b);if(!built(b)||b.dec||d.kind==='deco'&&b.type!=='koppel')return d.kind==='deco'?.01:0;let m=d.cost*.002*({gutshaus:1.5,fachwerk:1.2,kirche:1.2}[b.type]||1);
 if(d.kind==='house'){for(const id of[...Object.values(b.items||{}),...Object.values(b.items2||{})])if(ITEM[id])m+=ITEM[id].p*.003;for(const bd of b.beds||[])m+=bd.lvl*.04}
 if(d.kind==='work')m+=(WUP.reduce((s,[k])=>s+upLvl(b,k),0)+upLvl(b,'spez')*1.5)*.12;return m}
function dayFixed(){let dep=0;for(const p of S.p){if(p.job&&!p.retired&&!p.kid){const jb=byId(p.job);if(!(jb&&DB(jb).rate===0))continue}dep+=(p.kid&&ageOf(p)<5?.5:.8)*FOODF()}let maint=0;for(const b of S.b)maint+=maintOf(b);return{dep,maint,total:dep+maint}}
function dayEst(b){const d=DB(b),pi=prodInfo(b,null);let r=0;if(pi.m)for(const p of workers(b))if(!p.sick&&!p.retired)r+=d.rate*eff(p)*eduMul(p,b);return{work:r*pi.m*9,anim:animDay(b).pts,pi}}
// Wie viele Freunde jemand haben kann: im Schnitt 4. Eigenbrötler 1 bis 2 (finden auch schwerer Freunde), Gesellige 6 bis 7.
function frCap(p){const u=hsh(p.id,91);return u<.15?1+(hsh(p.id,92)<.5?0:1):u<.85?3+Math.floor(hsh(p.id,92)*3):6+(hsh(p.id,92)<.5?0:1)}
const frShy=p=>hsh(p.id,91)<.15?.35:hsh(p.id,91)<.3?.7:1;
// Freundschaft nur unter Gleichaltrigen: Kinder und Jugendliche höchstens 2 Jahre auseinander (unter 5 Jahren höchstens 1), Erwachsene nur mit Erwachsenen
function frAgeOK(a,b){const x=ageFr(a),y=ageFr(b),ya=x<18,yb=y<18;if(ya!==yb)return false;if(!ya)return true;return Math.abs(x-y)<=(Math.min(x,y)<5?1:2)}
function befriend(a,b){if(a===b||a.friends.includes(b.id)||a.partner===b.id||a.friends.length>=frCap(a)||b.friends.length>=frCap(b)||!frAgeOK(a,b))return false;a.friends.push(b.id);b.friends.push(a.id);return true}
function tryFriend(prob,where){where=where||'im Dorf';const ad=S.p.filter(p=>!p.kid||ageOf(p)>=12);if(ad.length<2)return;const a=pick(ad),b=pick(ad);if(a!==b&&a.fam!==b.fam&&rnd()<prob&&befriend(a,b))news(`${a.first} und ${b.first} haben sich ${where} angefreundet.`)}
const WHERE={bootsverleih:'beim Rudern',rennbahn:'an der Rennbahn',friedhof:'auf dem Friedhof',hafenschenke:'in der Hafenschenke',spielplatz:'auf dem Spielplatz',pfarrhaus:'im Pfarrhaus',biergarten:'im Biergarten',hackplatz:'am Hackplatz',rodelhang:'am Rodelhang',stockbahn:'an der Eisstockbahn',liederhalle:'im Gesangverein',dorfplatz:'am Brunnen',gasthaus:'im Gasthaus',eislauf:'am Weiher',tanzsaal:'beim Tanzen',kirche:'nach der Messe'};
const bedBonus=p=>{const bd=bedOf(p);return bd?[0,.15,.3,.45][bd.lvl]+(bd.o.length>1?.3:0):0};
function sickDays(p,sev){return(2+sev*2+rnd()*3)*(arztOn()?.55:1)*Math.max(.5,1-.1*spzSum('heal'))}
function unlockCheck(){const p=pop();if(S.unlU==null){S.unlU=p;return}if(p<=S.unlU)return;const nu=BUILDABLE.filter(k=>BT[k].u>S.unlU&&BT[k].u<=p);const ex=isMain()&&S.unlU<EXP_MAIN&&p>=EXP_MAIN&&canExped();S.unlU=p;if(ex){news('Das Dorf ist groß genug: Unter Bauen → Sonstiges kann jetzt eine Expedition ein neues Dorf gründen.');if(S.simGh==null)toast('Ab jetzt ist eine Expedition möglich.')}if(!nu.length)return;const t=nu.map(k=>BT[k].n).join(', ');news(`Das Dorf wächst: Ab jetzt kannst du bauen: ${t}.`);if(S.simGh==null)toast(`Neu baubar: ${t}`)}
// Tägliche Änderung der Zufriedenheit (auch für die Vorschau in der Laune-Ansicht)
function satDelta(p,dow,st,MB,HDB){const w=worksOn(p,dow,st)||!p.sick&&(dutyOn(p,dow)||icWork(p,dow)),t=tol(p),hh0=byId(p.home);let dlt=(w?-(7-t):t)+MB+(HDB[p.home]||0)+(p.job?(HDB[p.job]||0)*.6:0)+relSat(p)+(hh0?yardBonus(hh0)+homeBonus(p,hh0):0)+mournEff(p)+(S.b.some(b=>b.type==='leuchtturm'&&built(b))?.05:0);
 const hi=hh0&&((p.apt||0)===1?hh0.items2:hh0.items);if(SEA===0&&!(hi&&hi.ofen))dlt-=.6;if(SEA===1)dlt+=.2;if(SEA===2)dlt+=.4;if(p.sick)dlt-=1;return dlt}
function satHDB(){const HDB={};for(const b of S.b)if(b.hd&&b.hd.length)HDB[b.id]=Math.min(.15,.04*HDECO.filter(x=>x.s===SEA&&b.hd.includes(x.id)).length);return HDB}
// Vorschau: Zufriedenheit in zwei Wochen, wenn alles so weiterläuft
function satIn2W(p){const day=Math.floor(gNow()/24),MB=meetBonus()+.05*spzSum('dorf'),HDB=satHDB();let s=p.sat;for(let k=1;k<=14;k++){const dow=(day+k)%7;s=clamp(s+satDelta(p,dow,careStay2(dow),MB,HDB),0,100)}return s}
// Punkte, die jemand an einem Arbeitstag erarbeitet (vor Essen und Dorfkosten), bei Zufriedenheit sat
function dayPts(p,sat){const b=p.job&&byId(p.job);if(!b||!built(b))return 0;const d=DB(b);if(!d.rate)return 0;const pi=d.kind==='work'?prodInfo(b,null):{m:1};const e=(sat>=50?1+(sat-50)/250:.35+.65*sat/50)*(p.train?.8:1)*offMul(p);return d.rate*e*eduMul(p,b)*(pi.m||0)*9}
function daily(day){unlockCheck();const dow=day%7,W=Math.floor(day/7),st=careStay2(dow),ar=arztOn(),gh=day*24+24;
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
  const kh=byId(p.home);let ch=.0025*(SEA===0?2:SEA===3?1.3:1)*(a>65?2:1)*(ar?.6:1)*[1,.85,.7][(kh&&kh.klo)||0];if(rnd()<ch){const sev=rnd()<.7?1:rnd()<.8?2:3;p.sick={sev,until:gh+sickDays(p,sev)*24};news(`${p.first} ist ${['','leicht','ernsthaft','schwer'][sev]} erkrankt.`)}}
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
