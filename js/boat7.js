$('mC').addEventListener('click',e=>{if(e.target.closest('[data-giftbau]')){$('modal').hidden=true;setTimeout(()=>{bauTab='work';openPanel('bauen')},0)}});

// ---------- Jedes Haus hat von Anfang an einen einfachen Tisch (Bauerntisch, verschiebbar) ----------
// Steht dort schon etwas, sucht der Tisch eine freie Stelle; der Teppich darf darunter liegen. Wegnehmen bringt kein Geld, er war ja geschenkt.
const TDEF='tisch_'+STYK[0];
function tischSpot(b,ik){const P=b[ik==='items2'?'pos2':'pos']||{},I=b[ik]||{},obs=[];
 for(const k of Object.keys(I)){const bs=k.split('#')[0];if(!FURNR[bs]||bs==='tisch')continue;const p=P[k]||DEFPOS[bs],o=ORG[bs];if(p)obs.push([p[0]+(o?.35:0),p[1]+(o?.3:0),FURNR[bs]])}
 obs.push([DEFPOS.herd[0]+.35,DEFPOS.herd[1]+.3,FURNR.herd]);
 const clr=q=>Math.min(...obs.map(([x,y,r])=>Math.hypot(q[0]+.35-x,q[1]+.3-y)-r-FURNR.tisch*.8));
 if(clr(DEFPOS.tisch)>=0)return null;const mx=b.type==='kate'||b.type==='bauernhaus'||ik==='items2'?4.2:5.2;let best=null,bv=-1e9;
 for(let x=.6;x<=mx;x+=.25)for(let y=1.2;y<=4.6;y+=.25){if(x<1.5&&y>3.4)continue;const v=Math.min(clr([x,y]),1)-Math.hypot(x-DEFPOS.tisch[0],y-DEFPOS.tisch[1])*.05;if(v>bv){bv=v;best=[Math.round(x*100)/100,Math.round(y*100)/100]}}return best}
function giveTisch(b){if(!b||DB(b).kind!=='house')return;const n=aptCaps(b).length;for(let ai=0;ai<n;ai++){const ik=ai?'items2':'items',pk=ai?'pos2':'pos';b[ik]=b[ik]||{};if(b[ik].tisch)continue;const p=tischSpot(b,ik);b[ik].tisch=TDEF;if(p){b[pk]=b[pk]||{};b[pk].tisch=p}b.tdef=b.tdef||{};b.tdef[ik]=1}}
function tischMig(){if(!S||S.tischV)return;S.tischV=1;for(const b of S.b)giveTisch(b)}
{const o=placeB;placeB=function(){const b=o.apply(this,arguments);try{giveTisch(b)}catch(e){}return b}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{tischMig()}catch(e){}return r}}
try{tischMig()}catch(e){}
const tischRefund=(b,ik,k,id,v)=>k==='tisch'&&id===TDEF&&b.tdef&&b.tdef[ik]?0:v;

// ---------- Kranke bleiben im Bett, Kinder gehen zu ihrer Schlafenszeit heim ----------
{const o=targetOf;targetOf=function(p,g){const home=byId(p.home),hm=home&&home.ent&&built(home);if(hm&&p.sick)return{key:'h'+home.id,tile:home.ent,hide:true};const r=o(p,g);
 if(hm&&p.kid&&r&&r.key!=='h'+home.id&&!holG(g)&&sleepSt(p,g)==='sleep'&&!(typeof grpKidT==='function'&&grpKidT(p,g,home)))return{key:'h'+home.id,tile:home.ent,hide:true};return r}}

// ---------- Entschädigung für bestehende Dörfer: leichterer Start kam erst mit 5.55 ----------
// Erstattet wird nur, was das Dorf für schon Gekauftes zu viel bezahlt hat: Bauten, Einrichtung, Garten, Abort, Betten, Tiere, Ausbaustufen
// (Kaufzeitpunkt unbekannt: Einwohnerzahl in Bau-Reihenfolge linear bis heute angenommen, Einrichtung zählt wie ihr Gebäude).
function pacComp(){const bs=S.b.filter(b=>BT[b.type]&&b.type!=='laterne').sort((a,c)=>a.id-c.id),n=bs.length,P=pop();let sum=0,hc=0;const tc={};
 bs.forEach((b,i)=>{const d=BT[b.type],pp=Math.max(3,P*(i+1)/Math.max(1,n));let base;if(d.kind==='house'){base=(d.cost+(b.type==='kate'?20:30)*Math.max(0,hc-1))*(1+pp/24);hc++}else if(d.kind==='work'){base=d.cost*(1+.25*(tc[b.type]||0))*(1+pp/12);tc[b.type]=(tc[b.type]||0)+1}else base=d.cost*(1+pp/12);sum+=base*(1-earlyF(pp));
  let ex=0;for(const ik of['items','items2'])for(const[k,id]of Object.entries(b[ik]||{})){const x=ITEM[id];if(x&&!(k==='tisch'&&b.tdef&&b.tdef[ik]&&id===TDEF))ex+=x.p}
  for(const y of b.yard||[])ex+=(YARD[y.t]||{p:0}).p;for(let l=1;l<=(b.klo||0);l++)ex+=(KLO[l]||{p:0}).p;for(const bd of b.beds||[])for(let l=1;l<=(bd.lvl||0);l++)ex+=BEDL[l][1]*(bd.o.length>1?1.5:1);for(const a of b.animals||[])ex+=(ANIM[a.t]||{p:0}).p;
  for(const k of Object.keys(b.up||{}))for(let l=0;l<upLvl(b,k);l++)ex+=Math.max(20,d.cost*.12)*(l+1)*(k==='spez'?1.6:1);sum+=ex*(1+pp/60)*(1-earlyF(pp))});
 return Math.round(Math.min(3000,sum)/10)*10}
function pacMig(){if(!S||S.pacV>=5||window.TUT||window.VISIT)return;
 // 5.55 hatte kurz eine großzügigere Formel; wer die schon bekommen hat, wird auf die neue umgerechnet
 if(S.pacV&&S.pacGot==null){S.pacV=5;return}const v=pacComp(),old=S.pacV?S.pacGot||0:0;S.pacV=5;S.pts=Math.max(0,S.pts+v-old);S.pacGot=v;
 if(!old)news(LANG==='en'?`🎉 Refund for the cheaper start: ${v} points for ${S.vname}.`:`🎉 Erstattung für den günstigeren Start: ${v} Punkte für ${S.vname}.`);try{save()}catch(e){}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{pacMig()}catch(e){}return r}}
try{pacMig()}catch(e){}

// ---------- Kontor: mit Buchhalter sammelst du alle Kassen auf einmal ein (über die Münze am Kontor). Nichts passiert von allein. ----------
function kontorB(){return S.b.find(b=>b.type==='kontor'&&built(b)&&!b.dec)||null}
function kontorOK(){const k=kontorB();return k&&workers(k).length?k:null}
const pendAll=()=>S.b.reduce((s,b)=>s+(b.pend||0),0);
function collectAll(sx,sy){const amt=Math.round(pendAll()*10)/10;if(amt<.1){toast(LANG==='en'?'All tills are empty.':'Alle Kassen sind leer.');return}for(const b of S.b)b.pend=0;S.pts+=amt;S.kgot=(S.kgot||0)+amt;
 const r=$('hPts').getBoundingClientRect();for(let i=0;i<Math.min(14,4+amt/10|0);i++)parts.push({k:1,x:sx+(rnd()-.5)*36,y:sy+(rnd()-.5)*24,tx:r.left+6,ty:r.top+r.height/2,l:-i*.05,ml:.9});
 toast(LANG==='en'?`+${amt} points collected from all businesses`:`+${amt} Punkte aus allen Betrieben eingesammelt`);updHud();save()}
function kontorTxt(){const k=kontorB();if(!k)return'';const EN=LANG==='en';
 if(!workers(k).length)return EN?'The counting house has no bookkeeper yet. Until someone works there, collect in each business.':'Im Kontor arbeitet noch niemand. Bis dahin sammelst du in jedem Betrieb einzeln ein.';
 return EN?'Tap the coin above the counting house to collect all tills at once. You can still collect in a single business; the counting house then simply has less to collect.':'Tippe auf die Münze über dem Kontor, dann sammelst du alle Kassen auf einmal ein. Einzelne Betriebe kannst du weiter selbst einsammeln, das Kontor holt dann nur, was noch übrig ist.'}

// ---------- Während du weg warst: die wichtigsten Ereignisse, nach Bedeutung sortiert ----------
function awaySnap(){return{pb:S.b.reduce((s,b)=>s+(b.pend||0),0),nb:S.news.length?S.news[0].g:-1e9,kg:S.kgot||0,pop:S.p.length,pts:S.pts,ms:(S.ms||[]).length}}
const AWP=[[/Feuer im|ausgebrannt|Brand/,0],[/mit \d+ Jahren ge|beerdigt/,0],[/haben (einen Sohn|eine Tochter|Zwillinge)|erwarten ein Kind/,0],[/Gönner|Erstattung|Meilenstein|benefactor|Refund|Milestone/,0],[/gewinnt/,1],[/zieht ins Dorf|Neue Nachbarn|das Dorf verlassen|zieht ins /,1],[/Ab jetzt kannst du bauen/,1],[/hat geschlossen|beginnt zu verfallen|erfroren|verdorben/,1],[/Gemeinderat|Vorschlag|Council meeting|council/,1],[/erkrankt|nach der Geburt/,2],[/Ruhestand|volljährig|Ausbildung|gründet|Wanderer|Kaufmann|Markttag/,2]];
const AWSKIP=/Geburtstag|angefreundet|befreundet|verwandt|vertragen|wieder gesund|streiten|Freunde geworden|ist jetzt in der Kindergruppe/;
function awayHtml(A0,elp){const EN=LANG==='en',gain=S.b.reduce((s,b)=>s+(b.pend||0),0)-A0.pb,kg=(S.kgot||0)-A0.kg,full=S.b.some(b=>DB(b).kind==='work'&&b.pend>=cap(b)),nw=S.news.filter(n=>n.g>A0.nb);
 const pr=s=>{for(const[r,v]of AWP)if(r.test(s))return v;return 3},seen=new Set(),top=[];
 for(const n of nw){if(AWSKIP.test(n.s))continue;const k=n.s.replace(/\d+/g,'#');if(seen.has(k))continue;seen.add(k);top.push(n)}
 top.sort((a,b)=>pr(a.s)-pr(b.s)||b.g-a.g);const L=top.slice(0,8),gs=nw.filter(n=>/wieder gesund/.test(n.s)).length,fr=nw.filter(n=>/angefreundet|Freunde geworden/.test(n.s)).length,dp=S.p.length-A0.pop;
 let h=`<h1>${EN?'Welcome back':'Willkommen zurück'}</h1><p>${EN?`<b>${fmt(elp/24)} game days</b> have passed since your last visit.`:`Seit deinem letzten Besuch sind <b>${fmt(elp/24)} Spieltage</b> vergangen.`}</p><p>`;
 if(gain>=1)h+=(EN?`<b>${Math.floor(gain)} points</b> are waiting in the tills of the businesses.`:`<b>${Math.floor(gain)} Punkte</b> liegen in den Kassen der Betriebe bereit.`);
 if(gain<1)h+=EN?'Hardly any work was done in the meantime.':'In der Zwischenzeit wurde kaum gearbeitet.';if(full)h+=EN?' At least one till is full.':' Mindestens eine Kasse ist voll.';
 if(dp)h+=EN?` The village now has ${S.p.length} inhabitants (${dp>0?'+':''}${dp}).`:` Das Dorf hat jetzt ${S.p.length} Einwohner (${dp>0?'+':''}${dp}).`;h+='</p>';
 if(L.length||gs||fr)h+=`<p><b>${EN?'What happened':'Was passiert ist'}:</b></p>`+L.map(n=>`<div class="news">${esc(n.s)}</div>`).join('')+(gs>1?`<div class="news">${EN?`${gs} people are healthy again.`:`${gs} Leute sind wieder gesund.`}</div>`:'')+(fr>1?`<div class="news">${EN?`${fr} new friendships.`:`${fr} neue Freundschaften.`}</div>`:'');
 if(typeof msNext==='function'){const m=msNext();if(m)h+=`<p class="lt">${EN?'Next milestone':'Nächster Meilenstein'}: ${esc(EN?m.en:m.de)}</p>`}
 return h+`<div class="row"><button class="btn" data-close>${EN?'To the village':'Ins Dorf'}</button></div>`}
// Auch wenn die App nur im Hintergrund lag: beim Zurückkommen nach mehr als 8 Spielstunden
{let HID=null;addEventListener('visibilitychange',()=>{try{if(document.hidden){HID={g:gNow(),A:awaySnap()};return}if(!HID)return;const H=HID;HID=null;const g0=gNow();if(g0-H.g<8||window.TUT||window.VISIT||mode)return;advance(g0);if($('modal').hidden&&$('room').hidden)modal(awayHtml(H.A,g0-H.g))}catch(e){}})}

// ===================== Jahresstatistik (für den Jahresrückblick und Meilensteine) =====================
function ystat(){const y=yearOf(curW());if(!S.yst||S.yst.y!==y)S.yst={y,births:0,deaths:0,newc:0,left:0,wins:[],fires:0,built:{},pop0:S.p.length,best:0,fest:0,wed:0};return S.yst}
{const o=news;news=function(s){o(s);try{const Y=ystat();if(/haben (einen Sohn|eine Tochter|Zwillinge)/.test(s)){Y.births++;S.born=1}else if(/mit \d+ Jahren ge/.test(s))Y.deaths++;else if(/zieht ins Dorf|Neue Nachbarn/.test(s))Y.newc++;else if(/das Dorf verlassen/.test(s))Y.left++;else if(/Feuer im/.test(s))Y.fires++;else if(/sind jetzt ein Paar|heiraten|Hochzeit/.test(s))Y.wed++;
 const w=/^([^:]{2,40}): (.{2,40}) gewinnt/.exec(s);if(w&&Y.wins.length<6)Y.wins.push(w[2]+' ('+w[1]+')')}catch(e){}}}
{const o=placeB;placeB=function(t){const b=o.apply(this,arguments);try{if(b&&!window.TUT){const Y=ystat();Y.built[t]=(Y.built[t]||0)+1}}catch(e){}return b}}

// ===================== Meilensteine: anfangs lenkend, später grob bis ins Endspiel =====================
const workTypes=()=>new Set(S.b.filter(b=>DB(b).kind==='work'&&DB(b).rate>0&&built(b)).map(b=>b.type)).size;
const nHouses=()=>S.b.filter(b=>DB(b).kind==='house'&&built(b)).length;
const MS=[
 ['holzf',8,'Baue eine Holzfällerhütte','Build a woodcutter\'s hut',()=>hasBuilt('holzf')],
 ['kate',8,'Baue eine zweite Wohnung, zum Beispiel eine Kate','Build a second home, for example a cottage',()=>nHouses()>=2],
 ['platz',8,'Lege den Dorfplatz an','Lay out the village square',()=>hasBuilt('dorfplatz')],
 ['pop8',10,'8 Einwohner','8 inhabitants',()=>pop()>=8],
 ['gew3',10,'3 verschiedene Gewerbe','3 different businesses',()=>workTypes()>=3],
 ['gast',12,'Baue ein Gasthaus','Build an inn',()=>hasBuilt('gasthaus')],
 ['kind',15,'Das erste Kind kommt im Dorf zur Welt','The first child is born in the village',()=>!!S.born],
 ['bruecke',12,'Baue eine Brücke','Build a bridge',()=>{for(const i of ROADS)if(BRIDGE[i])return true;return false}],
 ['pop15',15,'15 Einwohner','15 inhabitants',()=>pop()>=15],
 ['fest',15,'Feiert ein Fest auf dem Dorfplatz','Hold a festival on the square',()=>S.lastFest>-999||Object.keys(S.sf||{}).length>0],
 ['gew5',20,'5 verschiedene Gewerbe','5 different businesses',()=>workTypes()>=5],
 ['kiga',20,'Kindergarten oder Schule','A kindergarten or a school',()=>hasBuilt('kindergarten')||hasBuilt('schule')],
 ['markt',20,'Halte einen Markttag ab','Hold a market day',()=>S.lastMkt>-999],
 ['kontor',20,'Baue ein Kontor','Build a counting house',()=>hasBuilt('kontor')],
 ['eis',20,'Lege eine Eisbahn an','Build an ice rink',()=>hasBuilt('eislauf')],
 ['pop30',25,'30 Einwohner','30 inhabitants',()=>pop()>=30],
 ['gew8',30,'8 verschiedene Gewerbe','8 different businesses',()=>workTypes()>=8],
 ['wett',25,'Veranstalte einen Wettkampf','Hold a competition',()=>S.lastComp>-999],
 ['feuer',25,'Gründe eine Feuerwehr','Set up a fire brigade',()=>hasBuilt('feuerwehr')],
 ['pop50',35,'50 Einwohner','50 inhabitants',()=>pop()>=50],
 ['jahr',40,'Ein ganzes Jahr im Dorf','A whole year in the village',()=>S.week0!=null&&yearOf(curW())>yearOf(S.week0)],
 ['arzt',30,'Ein Arzt für das Dorf','A doctor for the village',()=>hasBuilt('arzt')],
 ['tanz',40,'Baue einen Tanzsaal','Build a dance hall',()=>hasBuilt('tanzsaal')],
 ['gut',40,'Baue ein Gutshaus','Build a manor house',()=>hasBuilt('gutshaus')],
 ['gew12',40,'12 verschiedene Gewerbe','12 different businesses',()=>workTypes()>=12],
 ['pop100',50,'100 Einwohner','100 inhabitants',()=>pop()>=100],
 ['pfarr',50,'Ein Pfarrer kommt ins Dorf (Pfarrhaus)','A priest comes to the village (rectory)',()=>hasBuilt('pfarrhaus')],
 ['rennbahn',55,'Baue eine Rennbahn','Build a racecourse',()=>hasBuilt('rennbahn')],
 ['dorf2',50,'Gründe ein zweites Dorf','Found a second village',()=>{try{return metaGet().vs.length>=2}catch(e){return false}}],
 ['zeitung',50,'Das Dorf bekommt eine Zeitung','The village gets a newspaper',()=>hasBuilt('zeitung')],
 ['post',60,'Das Dorf bekommt eine Post','The village gets a post office',()=>hasBuilt('post')],
 ['jahr3',60,'Drei Jahre im Dorf','Three years in the village',()=>S.week0!=null&&yearOf(curW())-yearOf(S.week0)>=3],
 ['gew16',60,'16 verschiedene Gewerbe','16 different businesses',()=>workTypes()>=16],
 ['pop150',60,'150 Einwohner','150 inhabitants',()=>pop()>=150],
 ['kirche',70,'Baue die Kirche','Build the church',()=>hasBuilt('kirche')],
 ['dorf3',80,'Gründe ein drittes Dorf','Found a third village',()=>{try{return metaGet().vs.length>=3}catch(e){return false}}],
 ['pop200',80,'200 Einwohner','200 inhabitants',()=>pop()>=200],
 ['gew20',100,'20 verschiedene Gewerbe','20 different businesses',()=>workTypes()>=20],
 ['pop250',100,'250 Einwohner','250 inhabitants',()=>pop()>=250],
 ['gew25',120,'25 verschiedene Gewerbe','25 different businesses',()=>workTypes()>=25],
 ['jahr5',100,'Fünf Jahre im Dorf','Five years in the village',()=>S.week0!=null&&yearOf(curW())-yearOf(S.week0)>=5],
 ['pop300',120,'300 Einwohner','300 inhabitants',()=>pop()>=300]].map(([id,b,de,en,ok])=>({id,b,de,en,ok}));
const msRew=m=>Math.round(m.b*(1+pop()/12));
function msNext(){const d=new Set(S.ms||[]);return MS.find(m=>!d.has(m.id))||null}
const MS2=['bruecke','markt','kontor','eis','wett','feuer','arzt','tanz','gut','pfarr','rennbahn','post','jahr3','dorf3','pop250','gew25','jahr5'];
function msCheck(quiet){if(!S||window.TUT||window.VISIT)return;const sat=m=>{try{return m.ok()}catch(e){return false}};
 if(!S.msV){S.msV=2;S.ms=MS.filter(sat).map(m=>m.id);return}
 if(S.msV<2){S.msV=2;S.ms=S.ms||[];for(const m of MS)if(MS2.includes(m.id)&&!S.ms.includes(m.id)&&sat(m))S.ms.push(m.id)}
 const d=new Set(S.ms=S.ms||[]);for(const m of MS){if(d.has(m.id))continue;let ok=false;try{ok=m.ok()}catch(e){}if(!ok)continue;const r=msRew(m);S.ms.push(m.id);d.add(m.id);(S.msP=S.msP||{})[m.id]=r;try{ystat().ms=(ystat().ms||0)+1}catch(e){}
  news(LANG==='en'?`Milestone reached: ${m.en}. The reward (${r} points) is waiting under People → Community → Milestones.`:`Meilenstein erreicht: ${m.de}. Die Belohnung (${r} Punkte) liegt unter Leute → Gemeinde → Meilensteine bereit.`);if(!quiet){const EN=LANG==='en';toast(EN?`Milestone: ${m.en}! Collect ${r} points under People → Community → Milestones.`:`Meilenstein: ${m.de}! Hol dir ${r} Punkte ab unter Leute → Gemeinde → Meilensteine.`)}}}
function msOpen(){return Object.keys(S.msP||{}).length}
function msClaim(id,sx,sy){const r=(S.msP||{})[id];if(r==null)return;delete S.msP[id];S.pts+=r;const h=$('hPts').getBoundingClientRect();if(sx!=null)for(let i=0;i<6;i++)parts.push({k:1,x:sx+(rnd()-.5)*30,y:sy+(rnd()-.5)*20,tx:h.left+6,ty:h.top+h.height/2,l:-i*.06,ml:.9});toast(LANG==='en'?`+${r} points`:`+${r} Punkte`);updHud();save()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-msc]');if(!t)return;const r=t.getBoundingClientRect();msClaim(t.dataset.msc,r.left+r.width/2,r.top);rerender()},true);
{const o=daily;daily=function(day){o(day);try{msCheck(S.simGh!=null&&Math.abs(S.simGh-gNow())>2)}catch(e){}}}
setInterval(()=>{try{if(S&&!document.hidden)msCheck(false)}catch(e){}},4000);
function msHtml(){const EN=LANG==='en',d=new Set(S.ms||[]),nx=msNext();let h=`<p>${EN?'Milestones show what is worth doing next. Each one brings a few points, more the bigger the village.':'Meilensteine zeigen, was sich als Nächstes lohnt. Jeder bringt ein paar Punkte, je größer das Dorf, desto mehr.'}</p>`;
 const PP=S.msP||{},open=MS.filter(m=>PP[m.id]!=null),rest=MS.filter(m=>PP[m.id]==null);
 for(const m of[...open,...rest]){const done=d.has(m.id),pend=PP[m.id]!=null,isN=nx&&m.id===nx.id;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto;${done&&!pend?'opacity:.55;':''}${isN?'background:#fff2c4;':''}${pend?'background:#dff0d6;':''}"><div><b>${done?'✓ ':''}${esc(EN?m.en:m.de)}</b>${pend?`<span>${EN?'Reached! Collect your reward.':'Erreicht! Hol dir die Belohnung ab.'}</span>`:isN?`<span>${EN?'Next milestone':'Nächster Meilenstein'}</span>`:''}</div>${pend?`<button class="btn mini" data-msc="${m.id}">${EN?'Collect':'Abholen'} +${PP[m.id]}</button>`:`<div class="lt">${done?(EN?'done':'erreicht'):'+'+msRew(m)}</div>`}</div>`}return h}

// ===================== Vorschlag des Gemeinderats, einmal pro Woche =====================
const kidsU=(a0,a1)=>S.p.filter(p=>{const a=ageFr(p);return p.kid&&a>=a0&&a<a1}).length;
const jobless=()=>S.p.filter(p=>!p.kid&&!isTeen(p)&&!p.retired&&!p.job&&!p.sick).length;
const canB=t=>BT[t]&&!reqMsg(t)&&!(unique(t)&&S.b.some(b=>b.type===t));
const PROPS=[
 {id:'spiel',ok:()=>kidsU(3,12)>=4&&!typeCount('spielplatz')&&canB('spielplatz'),b:'spielplatz',de:()=>'Die Kinder brauchen einen Spielplatz. Auf der Straße zu spielen ist gefährlich.',en:()=>'The children need a playground. Playing in the street is dangerous.',done:()=>hasBuilt('spielplatz')},
 {id:'kiga',ok:()=>kidsU(0,6)>=4&&!typeCount('kindergarten')&&canB('kindergarten'),b:'kindergarten',de:()=>'Ein Kindergarten würde viele Eltern entlasten.',en:()=>'A kindergarten would take a lot off parents\' shoulders.',done:()=>hasBuilt('kindergarten')},
 {id:'schule',ok:()=>kidsU(6,14)>=3&&!typeCount('schule')&&canB('schule'),b:'schule',de:()=>'Die Kinder sollten lesen und rechnen lernen. Das Dorf braucht eine Schule.',en:()=>'The children should learn to read and count. The village needs a school.',done:()=>hasBuilt('schule')},
 {id:'gast',ok:()=>pop()>=8&&!typeCount('gasthaus')&&canB('gasthaus'),b:'gasthaus',de:()=>'Abends fehlt ein Ort zum Zusammensitzen. Ein Gasthaus wäre schön.',en:()=>'There is nowhere to sit together in the evening. An inn would be nice.',done:()=>hasBuilt('gasthaus')},
 {id:'arzt',ok:()=>pop()>=45&&!typeCount('arzt')&&canB('arzt'),b:'arzt',de:()=>'Bei so vielen Leuten braucht das Dorf einen Arzt.',en:()=>'With so many people, the village needs a doctor.',done:()=>hasBuilt('arzt')},
 {id:'feuer',ok:()=>pop()>=30&&!typeCount('feuerwehr')&&canB('feuerwehr'),b:'feuerwehr',de:()=>'Ein Brand wäre gefährlich. Eine Feuerwehr gibt Sicherheit.',en:()=>'A fire would be dangerous. A fire brigade would make everyone safer.',done:()=>hasBuilt('feuerwehr')},
 {id:'arbeit',ok:()=>jobless()>=3,de:()=>`${jobless()} Leute suchen Arbeit. Ein neues Gewerbe würde ihnen helfen.`,en:()=>`${jobless()} people are looking for work. A new business would help them.`,done:()=>jobless()<=1,tab:'work'},
 {id:'klo',ok:()=>!!kloHouse(),h:()=>kloHouse(),de:P=>{const h=byId(P.h);return`Bei Familie ${h?famName((aptMem(h,0)[0]||{}).fam):''} reicht das Plumpsklo nicht mehr. Ein Abort mit Kalkgrube hält gesünder.`},en:P=>{const h=byId(P.h);return`The ${h?famName((aptMem(h,0)[0]||{}).fam):''} family's outhouse is no longer enough. A privy with a lime pit keeps people healthier.`},done:P=>{const h=byId(P.h);return!h||(h.klo||0)>=1}},
 {id:'ofen',ok:()=>SEA===0&&!!coldHouse(),h:()=>coldHouse(),de:P=>{const h=byId(P.h);return`Familie ${h?famName((aptMem(h,0)[0]||{}).fam):''} friert. Ein Ofen in der Stube würde helfen.`},en:P=>{const h=byId(P.h);return`The ${h?famName((aptMem(h,0)[0]||{}).fam):''} family is cold. A stove in the living room would help.`},done:P=>{const h=byId(P.h);return!h||!!(h.items&&h.items.ofen)}}];
