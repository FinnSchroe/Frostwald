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
function yardBonus(h){return Math.min(.12,.03*(h.yard||[]).filter(y=>!YARD[y.t].hide).length)+[0,.05,.12][h.klo||0]}
const KLO=[{n:'Plumpsklo',d:'Ein Holzhäuschen mit Herz in der Tür.',p:0},{n:'Abort mit Kalkgrube',d:'Gemauerte Grube, sauberer und riecht weniger. Etwas seltener krank.',p:35},{n:'Torfstreuklosett',d:'Gemauertes Häuschen mit Ziegeldach. Statt in die Grube streut man trockenen Torf, Eimer und Klappe macht der Schmied. Riecht kaum noch, deutlich seltener krank.',p:110,req:'schmiede'}];
// 6.22 (Finn): Abends im Garten nur mit echten Gartensachen (nicht Klohäuschen/Hochsitz) und umso öfter, je mehr dort steht; im Herbst seltener.
// Man steht neben den Sachen auf freiem Gartenboden, nie auf dem Weg, nicht auf dem Klohäuschen und nicht direkt davor.
function yardStand(home,ys){const out=[],kl=(home.yard||[]).filter(y=>y.t==='klohaus').map(y=>[y.x,y.y]),bad=i=>ROAD[i]||PLZ[i]||OCC[i]||TT[i]||ELEV[i]||TREE[i]||yardAt(i);
 for(const y of ys)for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1]]){const x=y.x+dx,z=y.y+dy;if(!inMap(x,z)||bad(ix(x,z)))continue;if(kl.some(([a,b])=>Math.abs(a-x)+Math.abs(b-z)<=1))continue;out.push([x+.5,z+.55]);if(out.length>=6)break}
 return out}
function adultYard(p,g,home){const h=g%24;if(!home||!home.yard||!home.yard.length||h<18||h>=21||p.kid||badWx(g))return null;const ys=home.yard.filter(y=>!YARD[y.t].kid&&!YARD[y.t].hide&&(y.t!=='sauna'||SEA===0||SEA===3)&&(y.t==='sauna'||SEA!==0));
 const pr=Math.min(.45,.12+.09*ys.length)*(SEA===3?.6:1);
 if(!ys.length||hsh(p.id,Math.floor(g/24)+5)>pr)return null;const st=yardStand(home,ys);if(!st.length)return null;return{key:'y'+home.id,tile:home.ent,anim:'chat',roam:st,yard:1}}
