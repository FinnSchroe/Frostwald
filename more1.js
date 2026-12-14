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
