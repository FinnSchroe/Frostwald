// ===================== Kalender (ohne Jahr), Geburtstage, Feiertage =====================
const MONTHS=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],MLEN=[31,28,31,30,31,30,31,31,30,31,30,31];
const MONTHS_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
// Tag im Spieljahr (0..363) → echter Kalendertag (0..364). Woche 0 des Spieljahrs beginnt am 1. Dezember.
const doyOf=g=>yWeek(weekAbs(g))*7+Math.floor(g/24)%7;
const realDay=doy=>(334+Math.floor(doy*365/364))%365;
function mdOf(doy){let d=realDay(doy),m=0;while(d>=MLEN[m]){d-=MLEN[m];m++}return[m,d+1]}
const dateTxt=(doy,short)=>{const[m,d]=mdOf(doy);return LANG==='en'?`${MONTHS_EN[m].slice(0,short?3:9)} ${d}`:`${d}. ${short?MONTHS[m].slice(0,3)+(MONTHS[m].length>4?'.':''):MONTHS[m]}`};
const dateOf=g=>dateTxt(doyOf(g));
const doyFor=(m,d)=>{let r=d-1;for(let i=0;i<m;i++)r+=MLEN[i];return Math.round(((r-334+365)%365)*364/365)};
const bdOf=p=>(yWeek(p.born)*7+((hsh(p.id||1,31)*7)|0))%364;
const HOLI=[
 {m:11,d:24,n:'Heiligabend',b:3,t:'Heiligabend: Die Familien feiern zu Hause, viele gehen abends in die Kirche.'},
 {m:11,d:25,n:'Erster Weihnachtstag',b:2,t:'Frohe Weihnachten! Im ganzen Dorf duftet es nach Gänsebraten.'},
 {m:0,d:1,n:'Neujahr',b:2,t:'Neujahr: Um Mitternacht krachten Böller, alle wünschen sich ein gutes neues Jahr.'},
 {m:3,d:8,n:'Ostern',b:2,t:'Ostern: Die Kinder suchen bunte Eier, die Glocken läuten.'},
 {m:4,d:1,n:'Maifeiertag',b:2,t:'Erster Mai: Auf dem Dorfplatz wird ein Maibaum aufgestellt.'},
 {m:5,d:24,n:'Johannisnacht',b:2,t:'Johannisnacht: Am Abend brennen Feuer, die Jungen springen darüber.'},
 {m:9,d:2,n:'Erntedank',b:2,t:'Erntedank: Körbe voller Früchte schmücken die Kirche.'},
 {m:10,d:11,n:'Martinstag',b:1,t:'Martinstag: Die Kinder ziehen mit Laternen durchs Dorf.'}];
const holiOf=doy=>{const[m,d]=mdOf(doy);return HOLI.find(h=>h.m===m&&h.d===d)};
function calDay(day){const g=day*24+1,doy=doyOf(g),hol=holiOf(doy);S.party=null;
 if(hol){news(hol.t);for(const p of S.p)p.sat=clamp(p.sat+hol.b,0,100);if(hol.m===11&&hol.d===24)press('Frohe Weihnachten!','Das ganze Dorf wünscht sich ein gesegnetes Fest. Am Heiligabend war die Kirche voll.')}
 const bd=S.p.filter(p=>bdOf(p)===doy);
 for(const p of bd){const a=ageOf(p);p.sat=clamp(p.sat+8,0,100);const h=byId(p.home);
  news(`${pName(p)} hat heute Geburtstag und wird ${a}. ${p.kid?'Am Nachmittag gibt es Kuchen.':'Abends kommen Familie und Freunde vorbei.'}`);
  if(h&&!S.party)S.party={day,h:h.id,p:p.id};
  if(a%10===0&&a>=30)press(`Runder Geburtstag`,`${pName(p)} feiert den ${a}. Geburtstag. Das halbe Dorf hat gratuliert.`)}}
// Wer geht heute Abend zur Geburtstagsfeier?
function partyGuest(p,g){const P=S.party;if(!P||Math.floor(g/24)!==P.day)return null;const h=g%24;if(h<17.5||h>=21.5)return null;const b=byId(P.h),host=S.p.find(q=>q.id===P.p);if(!b||!host||!b.ent)return null;
 if(p.home===b.id)return{key:'h'+b.id,tile:b.ent,hide:true};
 const fr=(host.friends||[]).includes(p.id)||(p.friends||[]).includes(host.id),fam=p.fam===host.fam||p.partner===host.id;
 if(!(fr||fam)&&!(p.kid&&S.p.some(q=>q.home===p.home&&!q.kid&&((host.friends||[]).includes(q.id)||q.fam===host.fam))))return null;
 return{key:'v'+b.id,tile:b.ent,hide:true}}

// ===================== Glaube =====================
const relOf=p=>{if(typeof p.fth!=='number'){const v=hsh(p.id||1,41);p.fth=Math.round((v<.45?v*.33:v<.85?.15+(v-.45)*.9:.5+(v-.85)*3.3)*100)/100}return p.fth};
const relWord=r=>r<.12?'gar nicht gläubig':r<.3?'wenig gläubig':r<.55?'gläubig':r<.8?'sehr gläubig':'tief fromm';
const churchOf=()=>S.b.find(b=>(b.type==='kirche'||b.type==='pfarrhaus')&&built(b)&&b.ent);
function relSat(p){const r=relOf(p);if(r<.05)return 0;let s=0;if(S.b.some(b=>b.type==='kirche'&&built(b)))s+=.5;if(typeof operating==='function'&&operating('pfarrhaus'))s+=.3;
 const h=byId(p.home),hi=h&&((p.apt||0)===1?h.items2:h.items);if(hi&&hi.glaube)s+=.3;return r*(Math.min(.9,s)-.35)*.6}
function churchGoer(p,g){const h=g%24,dow=Math.floor(g/24)%7,doy=doyOf(g),hol=holiOf(doy),r=relOf(p);
 const sun=dow===6&&h>=9.5&&h<11.5,xmas=hol&&hol.m===11&&hol.d===24&&h>=17&&h<18.5;if(!sun&&!xmas)return null;
 if(r<.3&&!(xmas&&r>=.1))return null;if(p.sick)return null;const c=churchOf();if(!c)return null;return{key:'k'+c.id,tile:c.ent,hide:true}}

// ===================== Kinderbetreuung, Kindergruppen, Schule, Qualifikation =====================
const ageFr=(p,g)=>Math.max(0,(weekAbs(g==null?(S.simGh!=null?S.simGh:gNow()):g)-p.born)/52);
// Ein Raum je Gruppe bzw. Klasse (höchstens 2), je Raum eine Kraft: Kindergarten 10, Schule 14 Kinder
const CAREPER={kindergarten:10,schule:14},CLMAX=1,isCare=b=>!!b&&(b.type==='kindergarten'||b.type==='schule');
const careRooms=b=>1+Math.min(CLMAX,b.cl||0);
const kgPlaces=b=>careRooms(b)*10,scPlaces=b=>careRooms(b)*14;
const slotsOf=b=>isCare(b)?careRooms(b):DB(b).slots;
const staffOK=b=>workers(b).filter(p=>!p.sick&&!p.retired).length;
const careCap=b=>built(b)&&!b.dec&&!b.burn?Math.min(careRooms(b),staffOK(b))*CAREPER[b.type]:0;
const kgCap=()=>S.b.filter(b=>b.type==='kindergarten').reduce((s,b)=>s+careCap(b),0);
const scCap=()=>S.b.filter(b=>b.type==='schule').reduce((s,b)=>s+careCap(b),0);
const clCost=b=>Math.round((b.type==='schule'?200:140)*priceI());
let CKG=new Set(),CSC=new Set(),CAREB=new Map();
// Kinder auf die Häuser verteilen, solange Plätze frei sind (Älteste zuerst)
function careSets(dow){CKG=new Set();CSC=new Set();CAREB=new Map();
 for(const[ty,set,lo,hi]of[['kindergarten',CKG,2.5,6],['schule',CSC,6,18]]){const bs=S.b.filter(b=>b.type===ty).map(b=>({b,c:careCap(b)})).filter(o=>o.c>0);let bi=0;
  for(const p of S.p.filter(p=>{const a=ageFr(p);return a>=lo&&a<hi}).sort((a,b)=>a.born-b.born)){while(bi<bs.length&&bs[bi].c<=0)bi++;if(bi>=bs.length)break;set.add(p.id);CAREB.set(p.id,bs[bi].b.id);bs[bi].c--}}}
const needsCare=(p,dow)=>{const a=ageFr(p);return a<10&&(dow>=5||!CKG.has(p.id)&&!CSC.has(p.id))};
const groupOf=fam=>(S.kgroups||[]).find(g=>g.fams.includes(fam));
function hhAdults(h,ai){return aptMem(h,ai).filter(p=>!p.kid&&!isTeen(p)&&!p.sick)}
// Eltern = Erwachsene im Haushalt der Kinder einer Familie; Großeltern = ältere Verwandte
function famHH(f){const s=new Map();for(const k of S.p)if(k.fam===f&&k.kid&&k.home)s.set(k.home+':'+(k.apt||0),[k.home,k.apt||0]);return[...s.values()]}
function parentsOf(f){const out=[];for(const[h,a]of famHH(f))for(const p of S.p)if(p.home===h&&(p.apt||0)===a&&!p.kid&&!isTeen(p)&&!out.includes(p))out.push(p);if(!out.length)for(const p of S.p)if(p.fam===f&&!p.kid&&!isTeen(p))out.push(p);return out}
function grandOf(f){const pa=parentsOf(f);if(!pa.length)return[];const ya=Math.min(...pa.map(ageOf));return S.p.filter(q=>!q.kid&&!isTeen(q)&&!pa.includes(q)&&ageOf(q)>=Math.max(45,ya+17)&&pa.some(a=>kin(a,q)))}
function helpersOf(gr){const m=new Map();for(const f of gr.fams){for(const p of parentsOf(f))if(!m.has(p.id))m.set(p.id,{p,r:p.sex==='f'?'Mutter':'Vater',f});for(const p of grandOf(f))if(!m.has(p.id))m.set(p.id,{p,r:p.sex==='f'?'Oma':'Opa',f})}return[...m.values()]}
const youngKids=f=>S.p.filter(p=>p.fam===f&&p.kid&&ageFr(p)<10);
function kgBump(){S.kgv=(S.kgv||0)+1}
let DUTYV=-1,DUTY=null;
function dutyMap(){const v=(S.kgv||0)*1000+(S.kgroups||[]).length;if(DUTY&&v===DUTYV)return DUTY;DUTYV=v;DUTY=[0,1,2,3,4,5,6].map(()=>new Set());for(const g of S.kgroups||[])(g.duty||[]).forEach((id,d)=>{if(id)DUTY[d].add(id)});return DUTY}
function dutyOn(p,dow){return dutyMap()[dow].has(p.id)}
function dutyDays(p){const D=dutyMap();return[0,1,2,3,4,5,6].filter(d=>D[d].has(p.id))}
const jobDay=(p,dow)=>!!(p.job&&p.wd[dow]&&!p.retired&&!mschutz(p)&&(!isTeen(p)||dow>=5));
// Wer passt an diesem Wochentag auf welches Kind auf? Kinder gehen immer vor: notfalls bleibt ein Elternteil per Los zu Hause.
let ICCH=0;
function careCalc(dow){careSets(dow);ICCH=0;const st=new Set(),by=new Map(),prob=[],W=curW();
 for(const id of dutyMap()[dow]){const p=S.p.find(q=>q.id===id);if(p&&!p.sick)st.add(id)}
 for(const h of S.b){if(DB(h).kind!=='house')continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai),ks=m.filter(q=>q.kid&&ageFr(q)<10);if(!ks.length)continue;
  const adOk=m.filter(p=>!p.kid&&!isTeen(p)&&!p.sick),need=ks.filter(q=>needsCare(q,dow));
  for(const k of ks)if(!need.includes(k))by.set(k.id,{how:CKG.has(k.id)?'kg':'sc'});
  if(!need.length)continue;
  let gp=null;for(const k of need){const gr=groupOf(k.fam),id=gr&&gr.duty&&gr.duty[dow],p=id&&S.p.find(q=>q.id===id);if(p&&!p.sick){gp=p;break}}
  if(gp){for(const k of need)by.set(k.id,{how:'gruppe',p:gp});continue}
  // Fester Betreuungsplan: Ein eingeplanter Tag ersetzt den Arbeitstag (wie bei der Kindergruppe). Von Hand gewählt (m) geht vor, dann der Plan (a),
  // sonst passt ein freies Elternteil auf. Erst wenn alle arbeiten, legt das Spiel einen Planeintrag fest (gilt als Betreuungsproblem).
  const pl=icPlan(need[0].fam),use=(p,man)=>{if(jobDay(p,dow)){p.wd[dow]=0;ICCH=1}for(const k of need)by.set(k.id,{how:'plan',p,man});if(!man)prob.push({h,ai,kids:need,p,dow})};
  const mp=pl.m[dow]&&adOk.find(p=>p.id===pl.m[dow]);if(mp){use(mp,1);continue}
  let ap=pl.a[dow]&&adOk.find(p=>p.id===pl.a[dow]);if(ap&&adOk.some(p=>p!==ap&&(!p.job||p.retired))){pl.a[dow]=0;ap=null}
  if(ap){use(ap,0);continue}
  const free=adOk.filter(p=>!jobDay(p,dow)||st.has(p.id));
  if(free.length){free.sort((a,b)=>(a.job?1:0)-(b.job?1:0));for(const k of need)by.set(k.id,{how:'eltern',p:free[0]});continue}
  if(adOk.length){const sk=pl.a[dow]&&S.p.find(q=>q.id===pl.a[dow]);if(sk&&sk.sick&&sk.home===h.id&&(sk.apt||0)===ai){const f2=adOk[(hsh(dow,h.id*3+ai)*adOk.length)|0];st.add(f2.id);for(const k of need)by.set(k.id,{how:'los',p:f2});prob.push({h,ai,kids:need,p:f2,dow});continue}
   const cnt=p=>pl.a.filter((x,d)=>x===p.id&&d!==dow).length+pl.m.filter(x=>x===p.id).length,f=adOk.slice().sort((a,b)=>cnt(a)-cnt(b)||a.wd.filter(Boolean).length-b.wd.filter(Boolean).length||hsh(a.id,need[0].fam)-hsh(b.id,need[0].fam))[0];
   pl.a[dow]=f.id;use(f,0);continue}
  for(const k of need)by.set(k.id,{how:'nachbarn'})}}
 if(ICCH){ICCH=0;kgBump()}return{st,by,prob}}
function careStay2(dow){return careCalc(dow).st}
function icPlan(f){S.ic=S.ic||{};let pl=S.ic[f];if(!pl||!pl.a||!pl.m)pl=S.ic[f]={a:[0,0,0,0,0,0,0],m:[0,0,0,0,0,0,0]};return pl}
// Einzelbetreuung der eigenen Kinder an Tagen, an denen die Person sonst arbeiten würde. Der erste solche Tag der Woche ist geschenkt (aus Liebe zu den Kindern).
function icDays(p){if(!S||!S.p)return[];const o=[];for(let d=0;d<7;d++){const C=careCalcC(d);for(const c of C.by.values())if(c.how==='plan'&&c.p===p&&!dutyOn(p,d)){o.push(d);break}}return o}
function icWork(p,dow){const ds=icDays(p);return ds.includes(dow)&&ds[0]!==dow}
let CCK='',CCV=null;
function careCalcC(dow){const k=Math.floor(gNow()/24)+':'+(S.kgv||0)+':'+S.p.length+':'+S.b.length+':'+S.p.filter(p=>p.sick).length;if(k!==CCK){CCK=k;CCV=[]}return CCV[dow]||(CCV[dow]=careCalc(dow))}
function careTxt(k,dow,short){if(ageFr(k)>=10)return short?'selbstständig':'braucht keine Aufsicht mehr (ab 10)';const c=careCalcC(dow).by.get(k.id);if(!c)return'—';
 if(c.how==='kg')return'Kindergarten';if(c.how==='sc')return'Schule';if(c.how==='nachbarn')return short?'Nachbarn':'Nachbarn (alle krank)';
 const nm=c.p.first;return c.how==='gruppe'?(short?nm:`${nm} (Kindergruppe)`):c.how==='los'?(short?nm+' (!)':`${nm} (die geplante Person ist krank, ${nm} springt ein und fehlt bei der Arbeit)`):c.how==='plan'?(short?nm+(c.man?'':' (!)'):`${nm} (laut Betreuungsplan${c.man?'':', vom Spiel eingeteilt'})`):nm}
function careProbs(){const out=[];for(let d=0;d<7;d++)for(const pr of careCalcC(d).prob)out.push(pr);return out}
function kidProbDays(k){const o=[];for(let d=0;d<7;d++){const c=careCalcC(d).by.get(k.id);if(c&&(c.how==='los'||c.how==='plan'&&!c.man))o.push([d,c.p])}return o}
function dutyHome(p,dow){if(dow==null)dow=Math.floor(gNow()/24)%7;const gr=groupOf(p.fam),id=gr&&gr.duty&&gr.duty[dow],d=id&&S.p.find(q=>q.id===id);return d&&!d.sick?byId(d.home):null}
// Kindergarten und Schule (unter 10) gehen werktags bis 16:30, ältere Schulkinder bis 14 Uhr
const instEnd=p=>ageFr(p)<10?16.5:14;
function kidTarget(p,g,home){const h=g%24,dow=Math.floor(g/24)%7,a=ageFr(p,g),bad=badWx(g);
 if(a<10){const ki=kidInst(p,g);if(ki)return ki}else if(dow<5&&h>=8&&h<14&&CSC.has(p.id)){const s=byId(CAREB.get(p.id));if(s&&s.ent)return{key:'s',tile:s.ent,hide:true}}
 if(h>=8.5&&h<16.5&&a<10&&needsCare(p,dow)){const dh=dutyHome(p,dow);if(dh&&dh.ent&&dh!==home){if(a<3||bad)return{key:'v'+dh.id,tile:dh.ent,hide:true};return{key:'play'+dh.id,tile:dh.ent,anim:'play',roam:yardSpots(dh,true)}}}
 if(a<3||bad)return null;const pl=S.b.find(b=>b.type==='spielplatz'&&built(b));
 if(h>=8.5&&h<16.5){if(pl&&a>=10&&h>=14&&hsh(p.id,Math.floor(g/24))<.45)return{key:'pl'+pl.id,tile:pl.ent,anim:'play',roam:workSpots(pl)};
  if(home&&home.ent&&(a>=10||kidSeen(p,g,home)))return{key:'play'+home.id,tile:home.ent,anim:'play',roam:yardSpots(home,true)}}
 return null}
// Kleine Kinder spielen nur draußen, wenn ein Erwachsener vom Haushalt auch draußen ist oder die Aufsicht der Gruppe hier ist
function kidSeen(p,g,home){const ai=p.apt||0;for(const q of aptMem(home,ai)){if(q.kid||isTeen(q))continue;const a=A.get(q.id);if(a&&!a.hide&&a.key&&(a.key.startsWith('y')||a.key.startsWith('cy')||a.key==='play'+home.id))return true}
 const dow=Math.floor(g/24)%7;return(S.kgroups||[]).some(gr=>{const id=gr.duty&&gr.duty[dow],d=id&&S.p.find(q=>q.id===id);return d&&d.home===home.id&&!d.sick})}
// Aufsichtsperson der Kindergruppe ist tagsüber mit den Kindern draußen am Haus
function carerTarget(p,g,home){const h=g%24,dow=Math.floor(g/24)%7;if(p.kid||h<8.5||h>=16.5||!home||!home.ent)return null;
 if(dutyOn(p,dow))return badWx(g)?{key:'cy'+home.id,tile:home.ent,hide:true}:{key:'cy'+home.id,tile:home.ent,anim:'chat',roam:yardSpots(home,true)};
 if(CARE&&CARE.has(p.id))return{key:'h'+home.id,tile:home.ent,hide:true};return null}
function eduWeek(){for(const p of S.p){const a=ageFr(p);if(a>=18||a<2.5)continue;if(CSC.has(p.id))p.edw=(p.edw||0)+1;else if(CKG.has(p.id))p.edw=(p.edw||0)+.5}}
function comeOfAge(p){const e=p.edw||0;p.ql=e>=450?3:e>=250?2:e>=80?1:0;news(`${pName(p)} ist volljährig. ${['Ohne Schulbildung','Mit etwas Schulbildung','Mit solider Schulbildung','Mit sehr guter Bildung'][p.ql]} geht es ins Arbeitsleben.`)}
const qualOf=p=>{if(p.ql==null){if(p.kid||ageOf(p)<18)return 0;p.ql=Math.floor(hsh(p.id||1,43)*2.6)}return p.ql};
const QW=['keine','einfache','solide','sehr gute'];
const aptOf=(p,t)=>{let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))%997;return clamp(.2+.6*hsh(p.id||1,h)+(t===p.fav?.25:0),0,1)};
const jobFit=(p,b)=>.82+.22*aptOf(p,b.type)+.06*qualOf(p);
const dots3=v=>v>=.75?'●●●':v>=.5?'●●○':v>=.25?'●○○':'○○○';
// Kindergruppen aufräumen, alte Gruppen (Familien-Rotation) übernehmen
function kgFix(){S.kgroups=S.kgroups||[];for(const gr of S.kgroups){if(!gr.duty){gr.duty=[0,1,2,3,4,5,6].map(d=>{const f=gr.fams[((gr.rota||[])[d]||0)%Math.max(1,gr.fams.length)],ad=parentsOf(f);const fr=ad.filter(p=>!jobDay(p,d));return(fr[0]||null)&&fr[0].id});delete gr.rota}}kgBump()}
function groupWeek(){let ch=false;for(const gr of S.kgroups||[]){const n0=gr.fams.length;gr.fams=gr.fams.filter(f=>youngKids(f).length);if(gr.fams.length!==n0){ch=true;if(gr.fams.length)news('Eine Familie verlässt die Kindergruppe: Ihre Kinder sind jetzt groß genug.')}
  const hs=helpersOf(gr).map(x=>x.p.id);gr.duty=(gr.duty||[]).map(id=>id&&hs.includes(id)?id:null);
  if(gr.fams.length<2)continue;
  const ad=helpersOf(gr).map(x=>x.p);if(ad.length<2)continue;const a=ad[(rnd()*ad.length)|0],b=ad[(rnd()*ad.length)|0];if(a===b||a.partner===b.id)continue;
  if(rnd()<.18&&!a.friends.includes(b.id)){a.friends.push(b.id);b.friends.push(a.id);news(`${a.first} und ${b.first} sind über die Kindergruppe Freunde geworden.`)}
  else if(rnd()<.05&&typeof startFight==='function')startFight(a,b,1,'die Kindergruppe')}
 const n1=(S.kgroups||[]).length;S.kgroups=(S.kgroups||[]).filter(g=>g.fams.length>=1);if(S.kgroups.length!==n1)news('Eine Kindergruppe hat sich aufgelöst: Die Kinder sind groß geworden.');kgBump()}
function startFight(a,b,str,why){if(fighting(a)||fighting(b))return;const W=curW();S.fights=S.fights||[];S.fights.push({a:a.id,b:b.id,str,ctx:'freunde',why,job:null,until:W+1+(rnd()*2|0)});a.sat=clamp(a.sat-5,0,100);b.sat=clamp(b.sat-5,0,100);news(`${a.first} und ${b.first} streiten über ${why}.`)}

// ===================== Garten am Haus (Außen einrichten) und Abort =====================
const YARD={feuerstelle:{n:'Feuerstelle',p:20,d:'Abends sitzt die Familie am Feuer.',kid:0},teich:{n:'Gartenteich',p:45,d:'Ein kleiner Teich mit Seerosen.',kid:0},
 gemuesebeet:{n:'Gemüsebeet',p:18,d:'Kohl, Bohnen und Salat für die Küche.',kid:0},sauna:{n:'Sauna',p:90,d:'Eine kleine Holzsauna, im Winter beliebt.',kid:0},
 schaukel:{n:'Schaukel',p:25,d:'Zwischen zwei Pfosten, für die Kinder.',kid:1},sandkasten:{n:'Sandkasten',p:15,d:'Mit Eimer und Schaufel.',kid:1},
 wippe:{n:'Wippe',p:20,d:'Für zwei Kinder.',kid:1},baumhaus:{n:'Baumhaus',p:60,d:'In einer alten Linde, mit Strickleiter.',kid:1},
 rutsche:{n:'Rutsche',p:35,d:'Holzrutsche mit Leiter.',kid:1,care:1},kletter:{n:'Klettergerüst',p:40,d:'Aus Rundhölzern, zum Klettern und Hangeln.',kid:1,care:1},reck:{n:'Turnreck',p:22,d:'Eine Eisenstange zwischen zwei Pfosten, zum Turnen.',kid:1,care:1},bank:{n:'Gartenbank',p:12,d:'Zum Ausruhen und Zuschauen.',kid:0},
 hochsitz:{n:'Hochsitz',p:0,d:'Hochsitz der Jägerei am Waldrand.',kid:0,hide:1}};
const yPrice=k=>Math.round(YARD[k].p*priceI());
let YSET=new Map(),YVER='';
function yardIdx(){const v=S.b.map(b=>b.yard?b.id+':'+b.yard.length:'').join();if(v===YVER)return YSET;YVER=v;YSET=new Map();for(const h of S.b)for(const y of h.yard||[])YSET.set(ix(y.x,y.y),{h,y});return YSET}
const yardAt=i=>yardIdx().get(i);
function yardOK(h,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const d=DB(h);if(isCare(h)){const i=ix(x,y);if(!fenceTiles(h).tiles.has(i))return'Nur innerhalb des Hofzauns.';if(TREE[i])return'Hier steht ein Baum. Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';return''}if(x<h.x-2||y<h.y-2||x>=h.x+d.w+2||y>=h.y+d.h+2)return'Nur direkt am Haus (bis 2 Felder entfernt).';
 const i=ix(x,y);if(OCC[i])return'Hier steht ein Gebäude.';if(ROAD[i])return'Nicht auf den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Hier steht ein Baum. Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';return''}
