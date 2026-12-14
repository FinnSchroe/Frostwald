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
 {m:11,d:24,n:'Heiligabend',b:6,off:1,id:'xe',t:'Heiligabend: Den ganzen Nachmittag wird gekocht, abends geht es in die Kirche, danach ist Bescherung unter dem Weihnachtsbaum.'},
 {m:11,d:25,n:'Erster Weihnachtstag',b:4,off:1,id:'x1',t:'Frohe Weihnachten! Mittags gibt es Gänsebraten, nachmittags besuchen viele ihre Verwandten.'},
 {m:11,d:26,n:'Zweiter Weihnachtstag',b:2,off:1,id:'x2',t:'Zweiter Weihnachtstag: ein ruhiger Tag mit der Familie.'},
 {m:0,d:1,n:'Neujahr',b:4,off:1,id:'ny',t:'Neujahr: Um Mitternacht standen alle vor den Häusern, Raketen stiegen in den Himmel.'},
 {m:3,d:8,n:'Ostern',b:4,off:1,id:'os',t:'Ostern: Die Glocken läuten, am Vormittag suchen die Kinder bunte Eier in den Gärten.'},
 {m:4,d:1,n:'Maifeiertag',b:4,off:1,id:'ma',pz:1,t:'Erster Mai: Auf dem Dorfplatz steht der Maibaum, am Nachmittag wird darum getanzt.'},
 {m:5,d:24,n:'Johannisnacht',b:3,id:'jo',pz:1,t:'Johannisnacht: Am Abend brennt auf dem Dorfplatz ein großes Feuer, die Jungen springen darüber.'},
 {m:9,d:2,n:'Erntedank',b:3,off:1,id:'ed',pz:1,t:'Erntedank: Körbe voller Früchte schmücken die Kirche, nachmittags feiert das Dorf auf dem Platz.'},
 {m:10,d:11,n:'Martinstag',b:2,id:'mt',pz:1,t:'Martinstag: Am Abend ziehen die Kinder mit Laternen durchs Dorf.'}];
// Feiertag heute (für den Wochentag dow, wenn es um heute geht)
const holG=g=>holiOf(doyOf(Math.floor(g/24)*24+12));
// Wer arbeitet auch an Feiertagen?
const HOLWORK=new Set(['baecker','gasthaus','hafenschenke','biergarten','tanzsaal','kirche','pfarrhaus','arzt','feuerwehr','hof','schaefer','leuchtturm','bootsverleih','eislauf','rodelhang','spielplatz','hackplatz','stockbahn','rennbahn','liederhalle']);
function holOff(p,dow){if(!S||!p.job)return false;const g=S.simGh!=null?S.simGh:gNow(),day=Math.floor(g/24);if(day%7!==dow)return false;const h=holG(g);if(!h||!h.off)return false;const b=byId(p.job);return!(b&&HOLWORK.has(b.type))}
const holiOf=doy=>{const[m,d]=mdOf(doy);return HOLI.find(h=>h.m===m&&h.d===d)};
function calDay(day){const g=day*24+1,doy=doyOf(g),hol=holiOf(doy);S.party=null;S.parties=[];
 if(hol){news(hol.t+(hol.pz&&!plazaB()?' Ohne Dorfplatz feiert jede Familie für sich.':''));for(const p of S.p)p.sat=clamp(p.sat+hol.b,0,100);if(hol.m===11&&hol.d===24)press('Frohe Weihnachten!','Das ganze Dorf wünscht sich ein gesegnetes Fest. Am Heiligabend war die Kirche voll.')}
 const bd=S.p.filter(p=>bdOf(p)===doy);
 for(const p of bd){const a=ageOf(p);p.sat=clamp(p.sat+8,0,100);const h=byId(p.home);
  news(`${pName(p)} hat heute Geburtstag und wird ${a}. ${p.kid?'Am Nachmittag gibt es Kuchen.':'Abends kommen Familie und Freunde vorbei.'}`);
  if(h){// Teilen sich zwei Geburtstagskinder einen großen Teil ihrer Leute, feiern sie zusammen
   const circ=q=>new Set(q.friends||[]),me=circ(p);
   const joint=S.parties.find(P=>P.ps.some(id=>{const q=S.p.find(x=>x.id===id);if(!q)return false;const o=circ(q),sh=[...me].filter(x=>o.has(x)).length+(me.has(q.id)?1:0);return q.home===p.home||sh>=Math.max(1,.5*Math.min(me.size,o.size))}));
   if(joint)joint.ps.push(p.id);else S.parties.push({day,h:h.id,p:p.id,ps:[p.id]});if(!S.party)S.party=S.parties[0]}
  if(a%10===0&&a>=30)press(`Runder Geburtstag`,`${pName(p)} feiert den ${a}. Geburtstag. Das halbe Dorf hat gratuliert.`)}}
// Wer geht heute Abend zur Geburtstagsfeier?
function partyOf(g){const day=Math.floor(g/24);return(S.parties||(S.party?[Object.assign({ps:[S.party.p]},S.party)]:[])).filter(P=>P.day===day)}
function partyGuest(p,g){const h=g%24;if(h<17.5||h>=21.5)return null;const Ps=partyOf(g);if(!Ps.length)return null;
 for(const P of Ps){const b=byId(P.h);if(!b||!b.ent)continue;if(p.home===b.id)return{key:'h'+b.id,tile:b.ent,hide:true};if(P.ps.includes(p.id))return{key:'v'+b.id,tile:b.ent,hide:true,host:P.ps.filter(id=>id!==p.id)}}
 for(const P of Ps){const b=byId(P.h);if(!b||!b.ent)continue;const hosts=P.ps.map(id=>S.p.find(q=>q.id===id)).filter(Boolean);
  const ok=hosts.some(host=>(host.friends||[]).includes(p.id)||(p.friends||[]).includes(host.id)||p.fam===host.fam||p.partner===host.id)||p.kid&&S.p.some(q=>q.home===p.home&&!q.kid&&hosts.some(host=>(host.friends||[]).includes(q.id)||q.fam===host.fam));
  if(ok)return{key:'v'+b.id,tile:b.ent,hide:true,host:P.ps.slice()}}return null}

// ===================== Glaube =====================
const relOf=p=>{if(typeof p.fth!=='number'){const v=hsh(p.id||1,41);p.fth=Math.round((v<.45?v*.33:v<.85?.15+(v-.45)*.9:.5+(v-.85)*3.3)*100)/100}return p.fth};
const relWord=r=>r<.12?'gar nicht gläubig':r<.3?'wenig gläubig':r<.55?'gläubig':r<.8?'sehr gläubig':'tief fromm';
const churchOf=()=>S.b.find(b=>b.type==='kirche'&&built(b)&&b.ent&&staffed(b))||(!S.b.some(b=>b.type==='kirche'&&built(b))?S.b.find(b=>b.type==='pfarrhaus'&&built(b)&&b.ent&&workers(b).length):null);
function relSat(p){const r=relOf(p);if(r<.05)return 0;let s=0;if(S.b.some(b=>b.type==='kirche'&&built(b)&&staffed(b)))s+=.5;s+=.15*Math.min(2,S.p.filter(q=>{const b=q.job&&byId(q.job);return b&&b.type==='pfarrhaus'&&!q.sick&&built(b)}).length);
 const h=byId(p.home),hi=h&&((p.apt||0)===1?h.items2:h.items);if(hi&&hi.glaube)s+=.3;return r*(Math.min(.9,s)-.35)*.6}
function churchGoer(p,g){const h=g%24,dow=Math.floor(g/24)%7,doy=doyOf(g),hol=holiOf(doy),r=relOf(p);
 const sun=(dow===6||hol&&['os','x1','x2','ed','ny'].includes(hol.id))&&h>=9.5&&h<11.5,xmas=hol&&hol.m===11&&hol.d===24&&h>=17&&h<18.5;if(!sun&&!xmas)return null;
 if(r<.3&&!(xmas&&r>=.1))return null;if(p.sick)return null;const c=churchOf();if(!c)return null;return{key:'k'+c.id,tile:c.ent,hide:true}}

// ===================== Kinderbetreuung, Kindergruppen, Schule, Qualifikation =====================
const ageFr=(p,g)=>Math.max(0,(weekAbs(g==null?(S.simGh!=null?S.simGh:gNow()):g)-p.born)/52);
// Ein Raum je Gruppe bzw. Klasse (höchstens 2), je Raum eine Kraft: Kindergarten 10, Schule 14 Kinder
const CAREPER={kindergarten:10,schule:14},CLMAX=1,isCare=b=>!!b&&(b.type==='kindergarten'||b.type==='schule');
// Kindergarten (5.80) und Schule (5.81): beide Räume von Anfang an (Finn). Belegt wird ein Raum nur mit eigener Kraft.
const careRooms=b=>1+CLMAX;
const kgPlaces=b=>careRooms(b)*10,scPlaces=b=>careRooms(b)*14;
const slotsOf=b=>isCare(b)?careRooms(b):DB(b).slots;
const staffOK=b=>workers(b).filter(p=>!p.sick&&!p.retired).length;
const careCap=b=>built(b)&&!b.dec&&!b.burn?Math.min(careRooms(b),staffOK(b))*CAREPER[b.type]:0;
const kgCap=()=>S.b.filter(b=>b.type==='kindergarten').reduce((s,b)=>s+careCap(b),0);
const scCap=()=>S.b.filter(b=>b.type==='schule').reduce((s,b)=>s+careCap(b),0);
const clCost=b=>Math.round((b.type==='schule'?200:140)*priceI());
let CKG=new Set(),CSC=new Set(),CAREB=new Map(),CROOMT=new Map(),CMITK=new Set(),CSTAFFP=new Map(),CROOMS=new Map();
// Kräfte eines Hauses, eine je Raum (auch kranke: ihr Raum bleibt dann zu, statt dass die Kinder neu verteilt werden)
const careStaff=b=>workers(b).filter(p=>!p.retired).sort((a,c)=>a.id-c.id).slice(0,careRooms(b));
const careWorker=p=>!!(p&&p.job&&!p.retired&&isCare(byId(p.job)));
// Ist der Raum dieses Kindes an dem Wochentag zu, weil seine Kraft krank ist? Dann passen die Eltern auf (Finn, 5.80).
// Kinder einer Betreuungskraft (CSTAFFP): Ist die Kollegin krank, kommen sie mit ins Haus des eigenen Elternteils (Finn, 5.81: nie Vertretung nötig).
const closedOn=(k,dow)=>{const t=CROOMT.get(k.id);if(!(t&&t.sick&&sickOn(t,dow)))return false;const pa=CSTAFFP.get(k.id);return!(pa&&pa!==t&&!(pa.sick&&sickOn(pa,dow)))};
// Kinder auf Häuser und Räume verteilen. Platzwahl je Kind: p.cpk (Kindergarten) bzw. p.cps (Schule): undefined = automatisch, 0 = kein Platz (Familie/Kindergruppe), Zahl = dieses Haus.
// Jeder Raum hat eine Kraft und CAREPER Plätze. Finn: Geschwister nur zusammen und im selben Raum (5.80).
// Kinder von Betreuungskräften (5.81): zuerst ein Platz in der Gruppe einer Kollegin im selben Haus; gibt es keinen, kommen sie in die Gruppe des eigenen Elternteils mit und belegen keinen Platz (CMITK).
function careSets(dow){CKG=new Set();CSC=new Set();CAREB=new Map();CROOMT=new Map();CMITK=new Set();CSTAFFP=new Map();CROOMS=new Map();
 for(const[ty,set,lo,hi,fk]of[['kindergarten',CKG,0,CAREMAX,'cpk'],['schule',CSC,CAREMAX,18,'cps']]){const per=CAREPER[ty],bs=S.b.filter(b=>b.type===ty&&built(b)&&!b.dec&&!b.burn).map(b=>{const st=careStaff(b),rooms=st.map(t=>({t,c:per,kids:[]}));CROOMS.set(b.id,rooms);return{b,st,rooms}});if(!bs.length)continue;
  const take=(p,o,r)=>{set.add(p.id);CAREB.set(p.id,o.b.id);CROOMT.set(p.id,r.t);r.kids.push(p)};
  const best=(rs,n,not)=>rs.filter(r=>r.t!==not&&r.c>=n).sort((a,b)=>b.c-a.c)[0]||null;
  if(ty==='kindergarten')for(const o of bs)for(const t of o.st){const hm=byId(t.home);if(!hm)continue;const K=aptMem(hm,t.apt||0).filter(k=>k.kid&&ageFr(k)<CAREMAX&&k[fk]!==0&&!set.has(k.id));if(!K.length)continue;
   const r=best(o.rooms,K.length,t);if(r){for(const k of K)take(k,o,r);r.c-=K.length}else{const own=o.rooms.find(x=>x.t===t);for(const k of K){take(k,o,own);CMITK.add(k.id)}}for(const k of K)CSTAFFP.set(k.id,t)}
  const ks=S.p.filter(p=>{const a=ageFr(p);return a>=lo&&a<hi&&p[fk]!==0&&!set.has(p.id)});
  for(const p of ks.filter(p=>p[fk]).sort((a,b)=>a.born-b.born)){let o=bs.find(x=>x.b.id===p[fk]),r=o&&best(o.rooms,1);if(!r)for(const x of bs){r=best(x.rooms,1);if(r){o=x;break}}if(!r)continue;take(p,o,r);r.c--}
  const fm=new Map();for(const p of ks)if(!p[fk]){const k=ty==='kindergarten'?(p.fam||-p.id):-p.id;if(!fm.has(k))fm.set(k,[]);fm.get(k).push(p)}
  for(const f of[...fm.values()].sort((a,b)=>Math.min(...a.map(p=>p.born))-Math.min(...b.map(p=>p.born)))){let o=null,r=null;for(const x of bs){r=best(x.rooms,f.length);if(r){o=x;break}}if(!r)continue;for(const p of f.sort((a,c)=>a.born-c.born))take(p,o,r);r.c-=f.length}}}
// Räume eines Hauses mit ihren Kindern (aus careSets)
function careSplit(b){const rs=CROOMS.get(b.id)||careStaff(b).map(t=>({t,kids:[]}));return rs.map(r=>({t:r.t,kids:r.kids.slice(),sick:!!r.t.sick}))}
const holOffDow=dow=>{const g=S.simGh!=null?S.simGh:gNow();if(Math.floor(g/24)%7!==dow)return false;const h=holG(g);return!!(h&&h.off)};
// Ist ein Kind an diesem Wochentag (von heute aus gesehen) noch krank?
const sickOn=(q,dow)=>{if(!q.sick)return false;const t=Math.floor(gNow()/24),off=((dow-t%7)+7)%7;return(q.sick.until||0)>(t+off)*24+8};
const needsCare=(p,dow)=>{const a=ageFr(p);return p.kid&&sickOn(p,dow)||a<CAREMAX&&(dow>=5||holOffDow(dow)||!CKG.has(p.id)&&!CSC.has(p.id)||closedOn(p,dow))};
const groupOf=fam=>(S.kgroups||[]).find(g=>g.fams.includes(fam));
function hhAdults(h,ai){return aptMem(h,ai).filter(p=>!p.kid&&!isTeen(p)&&!p.sick)}
// Eltern = Erwachsene im Haushalt der Kinder einer Familie; Großeltern = ältere Verwandte
function famHH(f){const s=new Map();for(const k of S.p)if(k.fam===f&&k.kid&&k.home)s.set(k.home+':'+(k.apt||0),[k.home,k.apt||0]);return[...s.values()]}
function parentsOf(f){const out=[];for(const[h,a]of famHH(f))for(const p of S.p)if(p.home===h&&(p.apt||0)===a&&!p.kid&&!isTeen(p)&&!out.includes(p))out.push(p);if(!out.length)for(const p of S.p)if(p.fam===f&&!p.kid&&!isTeen(p))out.push(p);return out}
function grandOf(f){const pa=parentsOf(f);if(!pa.length)return[];const ya=Math.min(...pa.map(ageOf));return S.p.filter(q=>!q.kid&&!isTeen(q)&&!pa.includes(q)&&ageOf(q)>=Math.max(45,ya+17)&&pa.some(a=>kin(a,q)))}
function helpersOf(gr){const m=new Map();for(const f of gr.fams){for(const p of parentsOf(f))if(!m.has(p.id))m.set(p.id,{p,r:p.sex==='f'?'Mutter':'Vater',f});for(const p of grandOf(f))if(!m.has(p.id))m.set(p.id,{p,r:p.sex==='f'?'Oma':'Opa',f})}return[...m.values()]}
const youngKids=f=>S.p.filter(p=>p.fam===f&&p.kid&&ageFr(p)<CAREMAX);
function kgBump(){S.kgv=(S.kgv||0)+1}
// Braucht eine Familie die Kindergruppe noch? Nur wenn ein Kind bis 6 keinen Platz in Kindergarten oder Schule hat.
function famNeedsGroup(f){careSets(0);return youngKids(f).some(k=>!CKG.has(k.id)&&!CSC.has(k.id))}
function kgPrune(){if(!S.kgroups||!S.kgroups.length)return;careSets(0);const need=f=>youngKids(f).some(k=>!CKG.has(k.id)&&!CSC.has(k.id));
 for(let gi=S.kgroups.length-1;gi>=0;gi--){const gr=S.kgroups[gi],gone=gr.fams.filter(f=>!need(f));if(!gone.length)continue;
  gr.fams=gr.fams.filter(need);const keep=new Set(helpersOf(gr).map(x=>x.p.id)),freed=[];
  gr.duty=gr.duty.map((id,d)=>{if(id&&!keep.has(id)){freed.push(d);return null}return id});
  const EN=LANG==='en';for(const f of gone)news(EN?`The ${famName(f)} family no longer needs the childcare group (kindergarten or school) and has left it.${freed.length&&gr.fams.length?` On ${freed.map(d=>tr(WD[d])).join(', ')} nobody looks after the group now.`:''}`:`Familie ${famName(f)} braucht die Kindergruppe nicht mehr (Kindergarten oder Schule) und ist ausgetreten.${freed.length&&gr.fams.length?` Am ${freed.map(d=>WD[d]).join(', ')} passt in der Gruppe jetzt niemand mehr auf.`:''}`);
  if(!gr.fams.length){S.kgroups.splice(gi,1);news(EN?'A childcare group has been dissolved: all its children now have a place in kindergarten or school.':'Eine Kindergruppe hat sich aufgelöst: Alle ihre Kinder haben jetzt einen Platz in Kindergarten oder Schule.')}kgBump()}}
let DUTYV=-1,DUTY=null;
function dutyMap(){const v=(S.kgv||0)*1000+(S.kgroups||[]).length;if(DUTY&&v===DUTYV)return DUTY;DUTYV=v;DUTY=[0,1,2,3,4,5,6].map(()=>new Set());for(const g of S.kgroups||[])(g.duty||[]).forEach((id,d)=>{if(id)DUTY[d].add(id)});return DUTY}
function dutyOn(p,dow){return dutyMap()[dow].has(p.id)}
function dutyDays(p){const D=dutyMap();return[0,1,2,3,4,5,6].filter(d=>D[d].has(p.id))}
const jobDay=(p,dow)=>!!(p.job&&p.wd[dow]&&!p.retired&&!mschutz(p)&&(!isTeen(p)||dow>=5));
// Wie jobDay, zählt aber Arbeitstage mit, die nur wegen Kinderbetreuung ausfallen (p.wdc, Bitmaske). So bleibt die Betreuungsrechnung stabil.
const jobDayC=(p,dow)=>!!(p.job&&(p.wd[dow]||((p.wdc||0)>>dow&1))&&!p.retired&&!mschutz(p)&&(!isTeen(p)||dow>=5));
const wdOff=(p,d)=>{if(p&&p.job&&p.wd[d]){p.wd[d]=0;p.wdc=(p.wdc||0)|(1<<d);return true}return false};
// Wer passt an diesem Wochentag auf welches Kind auf? Kinder gehen immer vor: notfalls bleibt ein Elternteil per Los zu Hause.
let ICCH=0;
function careCalc(dow){const jobDay=jobDayC;careSets(dow);ICCH=0;const st=new Set(),by=new Map(),prob=[],auto=[],W=curW();
 for(const id of dutyMap()[dow]){const p=S.p.find(q=>q.id===id);if(p&&!p.sick)st.add(id)}
 // Kranke Kinder bleiben zu Hause, und ein Elternteil bleibt bei ihnen (zuerst wer ohnehin frei hat, sonst wer die Kindergruppe gehabt hätte, sonst per Los)
 const sickH=new Map(),sickP=new Set();
 for(const h of S.b){if(DB(h).kind!=='house')continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai),sk=m.filter(q=>q.kid&&sickOn(q,dow));if(!sk.length)continue;const adOk=m.filter(p=>!p.kid&&!isTeen(p)&&!p.sick);
  if(!adOk.length){for(const k of sk)by.set(k.id,{how:'nachbarn'});continue}const fr=adOk.filter(p=>!jobDay(p,dow)&&!dutyOn(p,dow)),dp=adOk.find(p=>dutyOn(p,dow));
  const c=fr[0]||dp||adOk.slice().sort((a,b)=>hsh(a.id,dow*7+h.id)-hsh(b.id,dow*7+h.id))[0];st.add(c.id);sickP.add(c.id);sickH.set(h.id+':'+ai,c);for(const k of sk)by.set(k.id,{how:'krank',p:c});
  if(jobDay(c,dow)&&!dutyOn(c,dow))prob.push({h,ai,kids:sk,p:c,dow,sick:1})}}
 // Kindergruppe: Wer Dienst hat, aber krank ist oder ein krankes Kind zu Hause hat, wird von einem anderen Elternteil der Gruppe vertreten (nicht in einem Haus mit krankem Kind)
 const gEff=new Map();(S.kgroups||[]).forEach((gr,gi)=>{const id=gr.duty&&gr.duty[dow],d=id&&S.p.find(q=>q.id===id);if(!d)return;const hk=q=>q.home+':'+(q.apt||0),bad=q=>q.sick||sickH.has(hk(q))||sickP.has(q.id);
  if(!bad(d)){gEff.set(gi,d);return}const cand=S.p.filter(q=>!q.kid&&!isTeen(q)&&gr.fams.includes(q.fam)&&!bad(q)&&!dutyMap()[dow].has(q.id));
  cand.sort((a,b)=>(jobDay(a,dow)?1:0)-(jobDay(b,dow)?1:0)||hsh(a.id,dow)-hsh(b.id,dow));const sub=cand[0]||null;gEff.set(gi,sub);if(sub){st.add(sub.id);if(jobDay(sub,dow)){const sh=byId(sub.home);if(sh)prob.push({h:sh,ai:sub.apt||0,kids:[],p:sub,dow,vert:d,gi})}}});
 for(const h of S.b){if(DB(h).kind!=='house')continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai),ks=m.filter(q=>q.kid&&ageFr(q)<CAREMAX&&!sickOn(q,dow));if(!ks.length)continue;
  const adOk=m.filter(p=>!p.kid&&!isTeen(p)&&!p.sick);let need=ks.filter(q=>needsCare(q,dow));
  for(const k of ks)if(!need.includes(k))by.set(k.id,{how:CKG.has(k.id)?'kg':'sc'});
  if(!need.length)continue;
  const home=sickH.get(h.id+':'+ai);if(home){for(const k of need)by.set(k.id,{how:'eltern',p:home});continue}
  // Kindergruppe nur für Kinder ohne Platz in Kindergarten oder Schule. Wer einen Platz hat, braucht am Wochenende ein eigenes Elternteil.
  const needG=need.filter(k=>!CKG.has(k.id)&&!CSC.has(k.id));
  let gp=null;for(const k of needG){const gr=groupOf(k.fam),gi=gr?(S.kgroups||[]).indexOf(gr):-1,p=gi>=0?gEff.get(gi):null;if(p&&!p.sick){gp=p;break}}
  const fam0=need[0].fam,stale=()=>{const pl0=icPlan(fam0);if(pl0.a[dow]){pl0.a[dow]=0;ICCH=1}};
  if(gp){for(const k of needG)by.set(k.id,{how:'gruppe',p:gp});need=need.filter(k=>!needG.includes(k));if(!need.length){stale();continue}}
  // Betreuung der eigenen Kinder. Von Hand eingestellt (pl.m) geht vor. Sonst stellt das Spiel jemanden ein (pl.a, Art in pl.k):
  // 'f' = ein Elternteil hat an dem Tag frei (voreingestellt, zählt ab dem zweiten Betreuungstag der Woche als Arbeitstag), 'c' = alle arbeiten, das Los schickt jemanden nach Hause.
  // Der erste solche Plantag pro Woche und Person (♥) kostet keinen Arbeitstag; jeder weitere ist ein Aufsichtsproblem.
  const pl=icPlan(need[0].fam),mp=pl.m[dow]&&adOk.find(p=>p.id===pl.m[dow]&&!(careWorker(p)&&dow<5));
  if(mp){if(wdOff(mp,dow))ICCH=1;if(pl.a[dow]){pl.a[dow]=0;ICCH=1}for(const k of need)by.set(k.id,{how:'plan',p:mp,man:1});continue}
  const ill=pl.m[dow]?S.p.find(q=>q.id===pl.m[dow]&&q.sick):null,fam=need[0].fam,cntAll=p=>pl.m.filter((x,d)=>x===p.id&&d!==dow).length+pl.a.filter((x,d)=>x===p.id&&d!==dow).length;
  const free=adOk.filter(p=>!jobDay(p,dow)||st.has(p.id));
  if(free.length){let fp=pl.a[dow]&&pl.k[dow]==='f'&&free.find(p=>p.id===pl.a[dow]);
   if(!fp){fp=free.slice().sort((a,b)=>cntAll(a)-cntAll(b)||hsh(a.id,dow*13+fam)-hsh(b.id,dow*13+fam))[0];pl.a[dow]=fp.id;pl.k[dow]='f'}
   for(const k of need)by.set(k.id,ill?{how:'eltern',p:fp,auto:1,sub:ill}:{how:'eltern',p:fp,auto:1});if(!ill)auto.push({h,ai,kids:need,p:fp,dow,kind:'f'});continue}
  // Kräfte aus Kindergarten oder Schule bleiben nicht zu Hause, sie nehmen die Kinder mit zur Arbeit (Finn, 5.80)
  {const cw=adOk.find(p=>careWorker(p)&&jobDay(p,dow));if(cw&&!adOk.some(p=>!careWorker(p))){for(const k of need)by.set(k.id,{how:'mit',p:cw});continue}}
  if(adOk.length){const adL=adOk.filter(p=>!careWorker(p));let f=pl.a[dow]&&pl.k[dow]==='c'&&adL.find(p=>p.id===pl.a[dow]);
   if(!f){f=adL.slice().sort((a,b)=>cntAll(a)-cntAll(b)||a.wd.filter(Boolean).length-b.wd.filter(Boolean).length||hsh(a.id,dow*13+fam)-hsh(b.id,dow*13+fam))[0];pl.a[dow]=f.id;pl.k[dow]='c'}
   if(wdOff(f,dow))ICCH=1;const before=pl.m.filter((x,d)=>x===f.id&&d<dow).length+pl.a.filter((x,d)=>x===f.id&&d<dow&&(pl.k[d]==='c'||pl.k[d]==='f')).length,heart=!before&&!ill;
   for(const k of need)by.set(k.id,ill?{how:'los',p:f,man:0,sub:ill}:{how:'plan',p:f,man:heart?2:0});
   // 5.94: Ist nur der Kindergarten oder die Schule vorübergehend zu (Erzieherin oder Lehrerin krank), ist das kein Fehler im Plan: nicht als Betreuungsproblem zeigen
   const tmp=dow<5&&!holOffDow(dow)&&need.every(k=>(CKG.has(k.id)||CSC.has(k.id))&&closedOn(k,dow)&&!sickOn(k,dow));
   if(ill)prob.push({h,ai,kids:need,p:f,dow,ill,tmp});else prob.push({h,ai,kids:need,p:f,dow,heart,tmp});continue}
  for(const k of need)by.set(k.id,{how:'nachbarn'})}}
 if(ICCH){ICCH=0;kgBump()}const car=new Set(),sic=new Set();for(const c of by.values())if(c.p){if(c.how==='gruppe')car.add(c.p.id);if(c.how==='krank')sic.add(c.p.id)}return{st,by,prob,auto,car,sic}}
function careStay2(dow){return careCalc(dow).st}
function icPlan(f){S.ic=S.ic||{};let pl=S.ic[f];if(!pl||!pl.a||!pl.m)pl=S.ic[f]={a:[0,0,0,0,0,0,0],m:[0,0,0,0,0,0,0]};if(!pl.k)pl.k=pl.a.map(x=>x?'c':0);return pl}
// Einzelbetreuung der eigenen Kinder an Tagen, an denen die Person sonst arbeiten würde. Der erste solche Tag der Woche ist geschenkt (aus Liebe zu den Kindern).
// Tage, an denen jemand die eigenen Kinder betreut: eingeteilt, per Los oder voreingestellt an freien Tagen (Finn: auch das ist Arbeit). Der erste Tag der Woche ist geschenkt (♥), die weiteren zählen als Arbeitstage.
function icDays(p){if(!S||!S.p)return[];const o=[];for(let d=0;d<7;d++){const C=careCalcC(d);for(const c of C.by.values())if(c.p===p&&!c.sub&&(c.how==='plan'||c.how==='eltern'&&c.auto)&&!dutyOn(p,d)){o.push(d);break}}return o}
function icWork(p,dow){const ds=icDays(p);return ds.includes(dow)&&ds[0]!==dow}
let CCK='',CCV=null;
function careCalcC(dow){const k=Math.floor(gNow()/24)+':'+(S.kgv||0)+':'+S.p.length+':'+S.b.length+':'+S.p.reduce((h,p)=>p.sick?(h*31+p.id)%1e9:h,7);if(k!==CCK){CCK=k;CCV=[]}return CCV[dow]||(CCV[dow]=careCalc(dow))}
function careTxt(k,dow,short){const E=LANG==='en',c0=careCalcC(dow).by.get(k.id);if(c0&&c0.how==='krank')return c0.p?(short?`${c0.p.first} (${E?'sick':'krank'})`:E?`sick at home, ${c0.p.first} stays with ${k.sex==='f'?'her':'him'}${jobDayC(c0.p,dow)&&!dutyOn(c0.p,dow)?' and misses work':''}`:`krank zu Hause, ${c0.p.first} bleibt bei ${k.sex==='f'?'ihr':'ihm'}${jobDayC(c0.p,dow)&&!dutyOn(c0.p,dow)?' und fehlt bei der Arbeit':''}`):E?'sick, the neighbours look in':'krank, Nachbarn schauen vorbei';if(ageFr(k)>=10)return short?(E?'independent':'selbstständig'):E?'no longer needs looking after (10 and over)':'braucht keine Aufsicht mehr (ab 10)';const c=c0;if(!c)return'—';
 if(c.how==='kg')return E?'Kindergarten':'Kindergarten';if(c.how==='sc')return E?'School':'Schule';if(c.how==='nachbarn')return short?(E?'Neighbours':'Nachbarn'):E?'Neighbours (everyone is sick)':'Nachbarn (alle krank)';
 if(c.how==='mit')return short?`${c.p.first} (${E?'at work':'Arbeit'})`:E?`comes along to work with ${c.p.first}`:`kommt mit ${c.p.first} zur Arbeit`;
 if(c.sub&&c.how==='eltern')return short?`${c.p.first} (${E?'for':'für'} ${c.sub.first})`:E?`${c.p.first} (${c.sub.first} is planned but sick)`:`${c.p.first} (geplant ist ${c.sub.first}, krank)`;
 const nm=c.p.first;if(E)return c.how==='gruppe'?(short?nm:`${nm} (childcare group)`):c.how==='los'?(short?nm+' (!)':`${nm} (the planned person is sick, ${nm} steps in and misses work)`):c.how==='plan'?(short?nm+(c.man===1?'':c.man===2?' (♥ !)':' (!)'):`${nm} (${c.man===1?'care plan':c.man===2?'assigned by the game by lot, misses work; first day of the week ♥':'assigned by the game by lot, misses work'})`):c.auto?(short?nm+' (auto)':`${nm} (preset by the game, has the day off)`):nm;
 return c.how==='gruppe'?(short?nm:`${nm} (Kindergruppe)`):c.how==='los'?(short?nm+' (!)':`${nm} (die geplante Person ist krank, ${nm} springt ein und fehlt bei der Arbeit)`):c.how==='plan'?(short?nm+(c.man===1?'':c.man===2?' (♥ !)':' (!)'):`${nm} (${c.man===1?'laut Betreuungsplan':c.man===2?'vom Spiel per Los eingeteilt, fehlt bei der Arbeit; erster Tag der Woche ♥':'vom Spiel per Los eingeteilt, fehlt bei der Arbeit'})`):c.auto?(short?nm+' (auto)':`${nm} (vom Spiel voreingestellt, hat an dem Tag frei)`):nm}
function careProbs(){const out=[];for(let d=0;d<7;d++)for(const pr of careCalcC(d).prob)if(!pr.tmp)out.push(pr);return out}
function careAutos(){const out=[];for(let d=0;d<7;d++)for(const pr of careCalcC(d).auto||[])out.push(pr);return out}
// Arbeitstage zurückgeben, die nur wegen Betreuung ausgefallen sind, sobald niemand sie mehr braucht (Gruppe aufgelöst, Tag abgewählt, Kind im Kindergarten)
let CSYNC=0;function careSync(){if(CSYNC||!S||!S.p)return;CSYNC=1;let ch=[];try{for(const p of S.p){if(!p.wdc)continue;for(let d=0;d<7;d++){if(!(p.wdc>>d&1))continue;let used=dutyOn(p,d);if(!used){const C=careCalcC(d);for(const c of C.by.values())if(c.how==='plan'&&c.p===p){used=true;break}}
  if(used)continue;p.wdc&=~(1<<d);if(p.job&&!p.retired){p.wd[d]=1;ch.push([p,d])}}}}finally{CSYNC=0}
 if(ch.length){kgBump();const by=new Map();for(const[p,d]of ch){if(!by.has(p))by.set(p,[]);by.get(p).push(d)}return[...by].map(([p,ds])=>LANG==='en'?`${p.first} works again on ${ds.map(d=>tr(WD[d])).join(', ')}.`:`${p.first} arbeitet am ${ds.map(d=>WD[d]).join(', ')} wieder.`)}return[]}
function kidProbDays(k){const o=[];for(let d=0;d<7;d++){const c=careCalcC(d).by.get(k.id);if(c&&(c.how==='los'||c.how==='plan'&&c.man!==1))o.push([d,c.p])}return o}
// Was eine Person an jedem Wochentag für die Kinder tut: 'g' Kindergruppe, 'm' von Hand, 'c' vom Spiel (kostet Arbeit), 'h' vom Spiel (♥, erster Tag, bleibt Aufsichtsproblem), 'f' voreingestellt (hat frei, zählt als Arbeitstag), 'F' wie 'f', aber erster Betreuungstag der Woche (♥, geschenkt), 0 nichts
function careDayKinds(p){const o=[];for(let d=0;d<7;d++){if(dutyOn(p,d)){o.push('g');continue}let r=0;for(const c of careCalcC(d).by.values()){if(c.sub===p&&!r){r='m';continue}if(c.p!==p||c.sub)continue;if(c.how==='plan')r=c.man===1?'m':c.man===2?'h':'c';else if(c.how==='los')r='c';else if(c.how==='eltern'&&c.auto&&!r)r='f';if(r&&r!=='f')break}o.push(r)}const i=o.findIndex(x=>x==='f'||x==='m'||x==='h'||x==='c');if(i>=0&&o[i]==='f')o[i]='F';else if(i>=0&&o[i]==='m')o[i]='M';return o}
// Brauchen die Kinder im Haushalt von p am Tag d jemanden aus der Familie (also keine Gruppe, kein Kindergarten, keine Schule)?
function famCareNeed(p,d){for(const k of S.p){if(!k.kid||k.home!==p.home||(k.apt||0)!==(p.apt||0))continue;const c=careCalcC(d).by.get(k.id);if(c&&(c.how==='plan'||c.how==='eltern'||c.how==='los'))return k.fam}return 0}
function dutyHome(p,dow){if(dow==null)dow=Math.floor(gNow()/24)%7;const c=careCalcC(dow).by.get(p.id);return c&&c.how==='gruppe'&&c.p&&!c.p.sick?byId(c.p.home):null}
function grpHosts(dow){const C=careCalcC(dow),o=new Set();for(const c of C.by.values())if(c.how==='gruppe'&&c.p)o.add(c.p.home);return o}
// Kindergarten (bis 6) geht werktags bis 16:30, Schulkinder (ab 7) bis 14 Uhr
const instEnd=p=>ageFr(p)<CAREMAX?16.5:14;
// Die Kindergruppe läuft, solange die Eltern der betreuten Kinder arbeiten: ab kurz vor dem ersten Arbeitsbeginn bis kurz nach dem letzten Feierabend
let GWK='',GWV=new Map();
// Jedes Kind ist in der Gruppe, solange seine eigenen Eltern arbeiten; die Aufsicht so lange, wie noch ein Kind da ist
function grpWins(dow){const C=careCalcC(dow),k=CCK+':'+dow;if(k===GWK)return GWV;GWK=k;GWV=new Map();
 for(const[kid,c]of C.by){if(c.how!=='gruppe'||!c.p)continue;const k2=S.p.find(q=>q.id===kid);if(!k2)continue;const hm=byId(k2.home);let s=99,e=-1;
  if(hm)for(const q of aptMem(hm,k2.apt||0)){if(q.kid||q.id===c.p.id||!worksOn(q,dow,C.st))continue;const[a,b]=jobHrs(q);s=Math.min(s,a-.35);e=Math.max(e,b+.35)}
  const w=e<0?[8,16.5]:[clamp(s,5.5,9),clamp(e,13,19.5)];GWV.set('k'+kid,w);const cw=GWV.get('c'+c.p.id);GWV.set('c'+c.p.id,cw?[Math.min(cw[0],w[0]),Math.max(cw[1],w[1])]:w.slice())}
 return GWV}
function grpWin(cid,dow){return grpWins(dow).get('c'+cid)||[8,16.5]}
// Die Kindergruppe ist immer zusammen: alle Kinder und die Aufsicht sind gemeinsam drinnen oder gemeinsam draußen (vormittags und nachmittags je eine Runde, wenn es hell ist und das Wetter passt)
function grpOut(g){const h=g%24,dark=h<SUNT[SEA][0]-.3||h>=SUNT[SEA][1]+.2;return!badWx(g)&&!dark&&(h>=9.5&&h<11.75||h>=14.25&&h<16.25)}
function grpKidT(p,g,home){const h=g%24,dow=Math.floor(g/24)%7,a=ageFr(p,g);if(!p.kid||a>=CAREMAX||p.sick||!needsCare(p,dow))return null;const W=kidGrpWin(p,dow);if(!W||h<W[0]||h>=W[1])return null;const dh=dutyHome(p,dow);if(!dh||!dh.ent)return null;
 const cid=careCalcC(dow).by.get(p.id).p.id,out=grpOut(g);if(dh===home)return out?{key:'play'+dh.id,tile:dh.ent,anim:'play',roam:yardSpots(dh,true)}:{key:'h'+dh.id,tile:dh.ent,hide:true};
 if(!out)return{key:'v'+dh.id,tile:dh.ent,hide:true,host:[cid]};return{key:'play'+dh.id,tile:dh.ent,anim:'play',roam:yardSpots(dh,true),host:[cid]}}
function kidGrpWin(p,dow){const c=careCalcC(dow).by.get(p.id);return c&&c.how==='gruppe'&&c.p&&!c.p.sick?grpWins(dow).get('k'+p.id)||null:null}
function kidTarget(p,g,home){const h=g%24,dow=Math.floor(g/24)%7,a=ageFr(p,g),bad=badWx(g);
 if(a<CAREMAX){const ki=kidInst(p,g);if(ki)return ki}else if(dow<5&&h>=8&&h<14&&CSC.has(p.id)&&!holOffDow(dow)&&!closedOn(p,dow)){const s=byId(CAREB.get(p.id));if(s&&s.ent)return{key:'s',tile:s.ent,hide:true}}
 {const gt=grpKidT(p,g,home);if(gt)return gt}
 if(a<3||bad)return null;const pl=S.b.find(b=>b.type==='spielplatz'&&built(b)&&staffed(b));
 if(pl&&a>=3&&a<CAREMAX&&plDay(p,g)){const ad=plAdult(p,g);if(ad)return{key:'pl'+pl.id,tile:pl.ent,anim:'play',roam:workSpots(pl)}}
 if(h>=8.5&&h<16.5){if(pl&&a>=CAREMAX&&h>=14&&hsh(p.id,Math.floor(g/24))<.45)return{key:'pl'+pl.id,tile:pl.ent,anim:'play',roam:workSpots(pl)};
  if(home&&home.ent&&(a>=CAREMAX||kidSeen(p,g,home)))return{key:'play'+home.id,tile:home.ent,anim:'play',roam:yardSpots(home,true)}}
 return null}
// Kleine Kinder spielen nur draußen, wenn ein Erwachsener vom Haushalt auch draußen ist oder die Aufsicht der Gruppe hier ist
// Spielplatz am Wochenende: kleinere Kinder gehen mit einem Elternteil hin, das an dem Tag frei hat
function plDay(p,g){const d=Math.floor(g/24),dow=d%7,h=g%24;if(dow<5||badWx(g))return false;if(!(h>=10&&h<11.8||h>=14.5&&h<16.8))return false;return hsh(p.fam||p.id,d*3+(h<12?1:2))<.4}
function plAdult(p,g){const home=byId(p.home);if(!home)return null;const dow=Math.floor(g/24)%7;return aptMem(home,p.apt||0).find(q=>!q.kid&&!isTeen(q)&&!q.sick&&!worksOn(q,dow,CARE)&&!dutyOn(q,dow))||null}
{const o=targetOf;targetOf=function(p,g){const hh=g%24;if(!p.kid&&Math.floor(g/24)%7>=5&&(hh>=10&&hh<11.8||hh>=14.5&&hh<16.8)&&!isTeen(p)){const home=byId(p.home),pl=home&&S.b.find(b=>b.type==='spielplatz'&&built(b)&&staffed(b));if(pl&&pl.ent){for(const k of aptMem(home,p.apt||0))if(k.kid&&ageFr(k,g)>=3&&ageFr(k,g)<10&&plDay(k,g)&&plAdult(k,g)===p)return{key:'pl'+pl.id,tile:pl.ent,anim:'chat',roam:workSpots(pl)}}}return o(p,g)}}
function kidSeen(p,g,home){const ai=p.apt||0;for(const q of aptMem(home,ai)){if(q.kid||isTeen(q))continue;const a=A.get(q.id);if(a&&!a.hide&&a.key&&(a.key.startsWith('y')||a.key.startsWith('cy')||a.key==='play'+home.id))return true}
 const dow=Math.floor(g/24)%7;return grpHosts(dow).has(home.id)}
// Aufsichtsperson der Kindergruppe ist tagsüber mit den Kindern draußen am Haus
function carerTarget(p,g,home){const h=g%24,dow=Math.floor(g/24)%7;if(p.kid||h<5.5||h>=19.5||!home||!home.ent)return null;
 const C=careCalcC(dow),isCarer=C.car.has(p.id),sickStay=C.sic.has(p.id);
 if(sickStay)return{key:'h'+home.id,tile:home.ent,hide:true};
 if(isCarer){const W=grpWin(p.id,dow);if(h>=W[0]&&h<W[1]){return!grpOut(g)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'cy'+home.id,tile:home.ent,anim:'chat',roam:yardSpots(home,true)}}}
 if(h<8.5||h>=16.5)return null;
 if(dutyOn(p,dow))return{key:'h'+home.id,tile:home.ent,hide:true};
 if(CARE&&CARE.has(p.id))return{key:'h'+home.id,tile:home.ent,hide:true};return null}
function eduWeek(){for(const p of S.p){const a=ageFr(p);if(a>=18||a<2.5)continue;if(CSC.has(p.id))p.edw=(p.edw||0)+1;else if(CKG.has(p.id))p.edw=(p.edw||0)+.5}}
function comeOfAge(p){const e=p.edw||0;p.ql=e>=450?3:e>=250?2:e>=80?1:0;news(`${pName(p)} ist volljährig. ${['Ohne Schulbildung','Mit etwas Schulbildung','Mit solider Schulbildung','Mit sehr guter Bildung'][p.ql]} geht es ins Arbeitsleben.`)}
const qualOf=p=>{if(p.ql==null){if(p.kid||ageOf(p)<18)return 0;p.ql=Math.floor(hsh(p.id||1,43)*2.6)}return p.ql};
const QW=['keine','einfache','solide','sehr gute'];
// 6.20 (Finn): Wer für einen Beruf ausgebildet ist, ist dafür voll geeignet (3 von 3)
const aptOf=(p,t)=>{if(p&&p.edu&&p.edu===t)return 1;let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))%997;return clamp(.2+.6*hsh(p.id||1,h)+(t===p.fav?.25:0),0,1)};
// Mit Ausbildung ist der Beruf öfter auch der Traumberuf (muss aber nicht)
function eduFav(p){if(p&&p.edu&&p.fav!==p.edu&&Math.random()<.4)p.fav=p.edu}
const jobFit=(p,b)=>.82+.22*aptOf(p,b.type)+.06*qualOf(p);
const dots3=v=>v>=.75?'●●●':v>=.5?'●●○':v>=.25?'●○○':'○○○';
// Kindergruppen aufräumen, alte Gruppen (Familien-Rotation) übernehmen
function kgFix(){S.kgroups=S.kgroups||[];for(const gr of S.kgroups){if(!gr.duty){gr.duty=[0,1,2,3,4,5,6].map(d=>{const f=gr.fams[((gr.rota||[])[d]||0)%Math.max(1,gr.fams.length)],ad=parentsOf(f);const fr=ad.filter(p=>!jobDay(p,d));return(fr[0]||null)&&fr[0].id});delete gr.rota}}kgBump()}
function groupWeek(){let ch=false;for(const gr of S.kgroups||[]){const n0=gr.fams.length;gr.fams=gr.fams.filter(f=>youngKids(f).length);if(gr.fams.length!==n0){ch=true;if(gr.fams.length)news('Eine Familie verlässt die Kindergruppe: Ihre Kinder sind jetzt groß genug.')}
  const hs=helpersOf(gr).map(x=>x.p.id);gr.duty=(gr.duty||[]).map(id=>id&&hs.includes(id)?id:null);
  if(gr.fams.length<2)continue;
  const ad=helpersOf(gr).map(x=>x.p);if(ad.length<2)continue;const a=ad[(rnd()*ad.length)|0],b=ad[(rnd()*ad.length)|0];if(a===b||a.partner===b.id)continue;
  if(rnd()<.18*frShy(a)&&befriend(a,b)){news(`${a.first} und ${b.first} sind über die Kindergruppe Freunde geworden.`)}
  else if(rnd()<.05&&typeof startFight==='function')startFight(a,b,1,'die Kindergruppe')}
 const n1=(S.kgroups||[]).length;S.kgroups=(S.kgroups||[]).filter(g=>g.fams.length>=1);if(S.kgroups.length!==n1)news('Eine Kindergruppe hat sich aufgelöst: Die Kinder sind groß geworden.');kgBump()}
function startFight(a,b,str,why){if(fighting(a)||fighting(b))return;const W=curW();S.fights=S.fights||[];S.fights.push({a:a.id,b:b.id,str,ctx:'freunde',why,job:null,until:W+1+(rnd()*2|0)});a.sat=clamp(a.sat-5,0,100);b.sat=clamp(b.sat-5,0,100);news(`${a.first} und ${b.first} streiten über ${why}.`)}

// ===================== Garten am Haus (Außen einrichten) und Abort =====================
const YARD={feuerstelle:{n:'Feuerstelle',p:20,d:'Abends sitzt die Familie am Feuer.',kid:0},teich:{n:'Gartenteich',p:45,d:'Ein kleiner Teich mit Seerosen.',kid:0},
 gemuesebeet:{n:'Gemüsebeet',p:18,d:'Kohl, Bohnen und Salat für die Küche.',kid:0},sauna:{n:'Sauna',p:90,d:'Eine kleine Holzsauna, im Winter beliebt.',kid:0},
 schaukel:{n:'Schaukel',p:25,d:'Zwischen zwei Pfosten, für die Kinder.',kid:1},sandkasten:{n:'Sandkasten',p:15,d:'Mit Eimer und Schaufel.',kid:1},
 wippe:{n:'Wippe',p:20,d:'Für zwei Kinder.',kid:1},baumhaus:{n:'Baumhaus',p:60,d:'In einer alten Linde, mit Strickleiter.',kid:1},
 rutsche:{n:'Rutsche',p:35,d:'Holzrutsche mit Leiter.',kid:1,care:1},kletter:{n:'Klettergerüst',p:40,d:'Aus Rundhölzern, zum Klettern und Hangeln.',kid:1,care:1},reck:{n:'Turnreck',p:22,d:'Eine Eisenstange zwischen zwei Pfosten, zum Turnen.',kid:1,care:1},bank:{n:'Gartenbank',p:12,d:'Zum Ausruhen und Zuschauen.',kid:0},
 hochsitz:{n:'Hochsitz',p:0,d:'Hochsitz der Jägerei am Waldrand.',kid:0,hide:1},klohaus:{n:'Klohäuschen',p:0,d:'Das Klo hinterm Haus.',kid:0,hide:1}};
const yPrice=k=>Math.round(YARD[k].p*priceI());
let YSET=new Map(),YVER='';
function yardIdx(){let v=S.b.length*.5;for(const b of S.b)if(b.yard)for(let k=0;k<b.yard.length;k++){const y=b.yard[k];v=(v*31+b.id*7+k+y.x*131+y.y*977)%1e12}v=v+'|'+(S.b.length);if(v===YVER)return YSET;YVER=v;YSET=new Map();for(const h of S.b)for(const y of h.yard||[])YSET.set(ix(y.x,y.y),{h,y});return YSET}
const yardAt=i=>yardIdx().get(i);
function yardOK(h,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const d=DB(h);if(isCare(h)){const i=ix(x,y);if(!fenceTiles(h).tiles.has(i))return'Nur innerhalb des Hofzauns.';if(TREE[i])return'Hier steht ein Baum. Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';return''}if(x<h.x-2||y<h.y-2||x>=h.x+d.w+2||y>=h.y+d.h+2)return'Nur direkt am Haus (bis 2 Felder entfernt).';
 const i=ix(x,y);if(OCC[i])return'Hier steht ein Gebäude.';if(ROAD[i])return'Nicht auf den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Hier steht ein Baum. Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';return''}
function yardSuggest(h){const d=DB(h),F=h.fence&&typeof fenceTiles==='function'?fenceTiles(h).tiles:null,e=h.ent;let best=null,bs=1e9;
 for(let y=h.y-4;y<h.y+d.h+4;y++)for(let x=h.x-4;x<h.x+d.w+4;x++){if(!inMap(x,y)||yardOK(h,x,y))continue;const i=ix(x,y);let s=rectDist(h,x,y)*2+(F&&!F.has(i)?6:0)+(e&&Math.abs(e[0]-x)+Math.abs(e[1]-y)<=1?4:0)+hsh(x*5+1,y*3+2);if(s<bs){bs=s;best=[x,y]}}return best}
function yardSpots(h,kid){const s=[];for(const y of h.yard||[])if(!YARD[y.t].hide&&!!YARD[y.t].kid===!!kid){s.push([y.x+.5,y.y+.65]);if(kid)s.push([y.x+.5,y.y+.65],[y.x+.5,y.y+.65])}if(kid||!s.length)for(const q of homeSpots(h))s.push(q);return s}
function yardBonus(h){return Math.min(.12,.03*(h.yard||[]).filter(y=>!YARD[y.t].hide).length)+(h.kloIn?.15:[0,.05,.12][h.klo||0])}
const KLO=[{n:'Plumpsklo',d:'Ein Holzhäuschen mit Herz in der Tür.',p:0},{n:'Abort mit Kalkgrube',d:'Gemauerte Grube, sauberer und riecht weniger. Etwas seltener krank.',p:35},{n:'Torfstreuklosett',d:'Gemauertes Häuschen mit Ziegeldach. Statt in die Grube streut man trockenen Torf, Eimer und Klappe macht der Schmied. Riecht kaum noch, deutlich seltener krank.',p:110,req:'schmiede'}];
// 6.22 (Finn): Abends im Garten nur mit echten Gartensachen (nicht Klohäuschen/Hochsitz) und umso öfter, je mehr dort steht; im Herbst seltener.
// Man steht neben den Sachen auf freiem Gartenboden, nie auf dem Weg, nicht auf dem Klohäuschen und nicht direkt davor.
function yardStand(home,ys){const out=[],kl=(home.yard||[]).filter(y=>y.t==='klohaus').map(y=>[y.x,y.y]),bad=i=>ROAD[i]||PLZ[i]||OCC[i]||TT[i]||ELEV[i]||TREE[i]||yardAt(i);
 for(const y of ys)for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1]]){const x=y.x+dx,z=y.y+dy;if(!inMap(x,z)||bad(ix(x,z)))continue;if(kl.some(([a,b])=>Math.abs(a-x)+Math.abs(b-z)<=1))continue;out.push([x+.5,z+.55]);if(out.length>=6)break}
 return out}
function adultYard(p,g,home){const h=g%24;if(!home||!home.yard||!home.yard.length||h<18||h>=21||p.kid||badWx(g))return null;const ys=home.yard.filter(y=>!YARD[y.t].kid&&!YARD[y.t].hide&&(y.t!=='sauna'||SEA===0||SEA===3)&&(y.t==='sauna'||SEA!==0));
 const pr=Math.min(.45,.12+.09*ys.length)*(SEA===3?.6:1);
 if(!ys.length||hsh(p.id,Math.floor(g/24)+5)>pr)return null;const st=yardStand(home,ys);if(!st.length)return null;return{key:'y'+home.id,tile:home.ent,anim:'chat',roam:st,yard:1}}
// Kinder, deren Eltern gerade zu Besuch sind, spielen im Garten der Gastgeber
function visitKid(p,g){if(p.kid&&ageFr(p,g)>=6&&ageFr(p,g)<12&&!badWx(g)){
  // nachmittags zu Kindern befreundeter Familien mit Spielsachen
  const h=g%24,day=Math.floor(g/24);if(h>=14&&h<16.5&&hsh(p.id,day*3)<.3){const par=S.p.find(q=>!q.kid&&q.home===p.home);if(par)for(const fid of par.friends||[]){const f=S.p.find(q=>q.id===fid),b=f&&byId(f.home);if(b&&b.ent&&b.id!==p.home&&(b.yard||[]).some(y=>YARD[y.t].kid)&&S.p.some(q=>q.kid&&q.home===b.id))return{key:'vk'+b.id,tile:b.ent,anim:'play',roam:b.yard.filter(y=>YARD[y.t].kid).map(y=>[y.x+.5,y.y+.65]),host:S.p.filter(q=>q.kid&&q.home===b.id).map(q=>q.id)}}}}
 return null}

// Wer gerade in der Kindergruppe ist, geht nicht allein zu Freunden: die Gruppe bleibt zusammen
{const o=visitKid;visitKid=function(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(p.kid&&ageFr(p,g)<CAREMAX&&needsCare(p,dow)){const W=kidGrpWin(p,dow);if(W&&h>=W[0]&&h<W[1])return null}return o(p,g)}}
// ===================== Meer und Hafen =====================
const SEAN={sw:[0,1],se:[1,0],nw:[-1,0],ne:[0,-1]};
function seaV(x,y){const d=S.seaDir;if(!d)return -99;const ph=S.ph||0,w=(a)=>Math.sin(a*.23+ph)*1.2+vn((S.seed||1)+12,a,a*.5,6)*2.4;
 return d==='sw'?y-(N-7)-w(x):d==='se'?x-(N-7)-w(y):d==='nw'?6-x-w(y):6-y-w(x)}
let SEAB=null,SEAK='';
function seaBand(){const k=GX0+','+GY0+','+GW+','+GH+','+S.seaDir;if(SEAB&&SEAK===k)return SEAB;SEAK=k;SEAB=new Float32Array(NN);for(let i=0;i<NN;i++)SEAB[i]=seaV(tX(i),tY(i));return SEAB}
const isBeach=i=>{const v=seaBand()[i];return v<0&&v>=-1.8&&!TT[i]};
function pickSeaDir(){if(S.seaDir!==undefined)return;const nb=S.nb||{};S.seaDir=['sw','se','nw','ne'].find(d=>nb[d]==null)||null}
function seaify(){if(!S.seaDir||S.seaOK===S.seaDir)return;S.seaOK=S.seaDir;SEAB=null;const sb=seaBand();
 for(let i=0;i<NN;i++){const v=sb[i];if(v>=0){if(OCC[i]||ROAD[i]||PLZ[i])continue;TT[i]=4;ELEV[i]=0;TREE[i]=0;BRIDGE[i]=0}else if(v>=-1.8){if(!OCC[i]){ELEV[i]=0;if(TREE[i]&&TREE[i]!==4)TREE[i]=0}}}}
const nearSea=(x,y,w,h)=>{for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)if(inMap(x+i,y+j)&&TT[ix(x+i,y+j)]===4)return true;return false};
// Boote: fahren morgens hinaus, fischen draußen und kommen am Nachmittag zurück
function boatsOf(b){const g=S.simGh!=null?gNow():gNow(),h=g%24,dow=Math.floor(g/24)%7,ws=workers(b).filter(p=>worksOn(p,dow,CARE)).length;
 const nb=Math.min(3,Math.ceil(ws/2),1+S.b.filter(x=>x.type==='bootsbauer'&&built(x)).length);const st=S.b.filter(x=>x.type==='steg'&&built(x)).sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y))[0];
 const n=SEAN[S.seaDir]||[0,1],base=st?[st.x+.5+n[0]*1.6,st.y+.5+n[1]*1.6]:[b.x+1.5+n[0]*2.5,b.y+1+n[1]*2.5],o=[];const tot=Math.max(nb,1+S.b.filter(x=>x.type==='bootsbauer'&&built(x)).length,1);
 for(let k=0;k<tot;k++){const side=[-n[1],n[0]],dock=[base[0]+side[0]*(k-.5)*.9,base[1]+side[1]*(k-.5)*.9];let p=dock,mv=0,out=k<nb&&h>=7.3&&h<17.4;
  if(out){let dist=4+k*1.4,far;for(;dist>1.5;dist-=.5){far=[dock[0]+n[0]*dist+side[0]*Math.sin(k*2.1)*2.5,dock[1]+n[1]*dist+side[1]*Math.sin(k*2.1)*2.5];const fx=Math.floor(far[0]),fy=Math.floor(far[1]);if(inMap(fx-1,fy-1)&&inMap(fx+1,fy+1)&&TT[ix(fx,fy)]===4)break}
   if(h<9){const f=clamp((h-7.3)/1.7,0,1);p=lerp(dock,far,f);mv=1}else if(h>=16){const f=clamp((h-16)/1.4,0,1);p=lerp(far,dock,f);mv=1}else{const a=g*.4+k*2;p=[far[0]+Math.cos(a)*.4,far[1]+Math.sin(a)*.4]}}
  o.push({x:p[0],y:p[1],out,mv,k})}return o}
function drawBoat(c,x,y,t,k,out){const bob=Math.sin(t*2+k)*1.2;c.save();c.translate(x,y+bob);el(c,0,4,16,4,'rgba(255,255,255,.35)',false);
 c.beginPath();c.moveTo(-15,-2);c.lineTo(15,-2);c.lineTo(10,5);c.lineTo(-10,5);c.closePath();c.fillStyle='#8a5236';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[-14,0],[14,0],'#d9b26a',LW*.8);
 ln(c,[0,-2],[0,-26],OUT,LW*1.4);c.beginPath();c.moveTo(1,-25);c.lineTo(13,-5);c.lineTo(1,-5);c.closePath();c.fillStyle=k%2?'#efe6d0':'#d9b8a0';c.fill();c.strokeStyle=OUT;c.stroke();
 if(out){el(c,-6,-6,2.6,2.6,'#f2c9a5');el(c,-6,-8.5,3,1.4,'#e0c27a');el(c,-9,-5,2.4,2.4,'#f2c9a5')}c.restore()}
function drawSteg(c,b,cx,cy,t){const P=isoP(cx,cy),n=SEAN[S.seaDir]||[0,1],lo=[-.4,-.4],hi=[.4,.4];if(n[0]>0)hi[0]+=1.9;if(n[0]<0)lo[0]-=1.9;if(n[1]>0)hi[1]+=1.9;if(n[1]<0)lo[1]-=1.9;
 const pts=[[lo[0],lo[1]],[hi[0],lo[1]],[hi[0],hi[1]],[lo[0],hi[1]]];for(const[a,bb]of[[lo[0]+.08,lo[1]+.08],[hi[0]-.08,lo[1]+.08],[hi[0]-.08,hi[1]-.08],[lo[0]+.08,hi[1]-.08]]){const q=P(a,bb,4);ln(c,[q[0],q[1]+9],q,OUT,LW*2.4);ln(c,[q[0],q[1]+9],q,'#6a4126',LW*1.2)}
 pf(c,pts.map(([a,bb])=>P(a,bb,4)),SNO()?'#eef3fa':'#a8784e');const along=n[0]?0:1;for(let k=1;k<14;k++){const f=k/14;if(along){const y=lo[1]+(hi[1]-lo[1])*f;ln(c,P(lo[0],y,4),P(hi[0],y,4),'rgba(70,40,20,.35)',LW*.6)}else{const x=lo[0]+(hi[0]-lo[0])*f;ln(c,P(x,lo[1],4),P(x,hi[1],4),'rgba(70,40,20,.35)',LW*.6)}}
 const e=P(lo[0]+(hi[0]-lo[0])*(n[0]>0?.85:n[0]<0?.15:.5),lo[1]+(hi[1]-lo[1])*(n[1]>0?.85:n[1]<0?.15:.5),4);cyl(c,e[0],e[1],3,5,'#7a4b2e','#5a3424')}
function drawLighthouse(c,cx,cy,t,lit,L){const P=isoP(cx,cy),b=P(0,0,0);el(c,b[0],b[1],14,7,'#9aa0ad');for(let k=0;k<5;k++){const r0=11-k*1.2,r1=11-(k+1)*1.2;pf(c,[[b[0]-r0,b[1]-k*14],[b[0]+r0,b[1]-k*14],[b[0]+r1,b[1]-(k+1)*14],[b[0]-r1,b[1]-(k+1)*14]],k%2?'#f6f2ea':'#c4442e')}
 const tp=[b[0],b[1]-70];pf(c,[[tp[0]-7,tp[1]],[tp[0]+7,tp[1]],[tp[0]+7,tp[1]-10],[tp[0]-7,tp[1]-10]],'#ffe9a0');pf(c,[[tp[0]-9,tp[1]-10],[tp[0]+9,tp[1]-10],[tp[0],tp[1]-20]],'#2b2238');
 if(lit>.05){const a=t*1.4,dx=Math.cos(a)*140,dy=Math.sin(a)*40;c.save();c.globalAlpha=.25*lit;c.fillStyle='#fff3c0';c.beginPath();c.moveTo(tp[0],tp[1]-5);c.lineTo(tp[0]+dx-dy*.3,tp[1]-5+dy-18);c.lineTo(tp[0]+dx+dy*.3,tp[1]-5+dy+18);c.closePath();c.fill();c.restore();if(L)L.push([tp[0],tp[1]-5,60,lit,'#fff0b0'])}}
