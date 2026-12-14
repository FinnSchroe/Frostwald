// ---------- Besuch nur, wenn jemand zu Hause ist ----------
// Besuch nur, wenn die besuchte Person gerade zu Hause ist (bei der Kindergruppe: die Aufsichtsperson)
function atHouse(q,b){const a=A.get(q.id);if(!a||q.sick&&q.home!==b.id)return false;const k=typeof a.key==='string'?a.key:'';if(/^(v|kv|vk)\d/.test(k))return false;const t=a.goal&&a.goal.tile;if(t&&b.ent&&t[0]===b.ent[0]&&t[1]===b.ent[1])return true;const m=/^[a-z]+(\d+)/.exec(k);return!!m&&+m[1]===b.id}
function hostHome(b,p,ids){if(ids&&ids.length){for(const id of ids){const q=S.p.find(x=>x.id===id);if(q&&q!==p&&q.home===b.id&&atHouse(q,b))return true}return false}
 for(const q of S.p){if(q.home!==b.id||q===p)continue;if(atHouse(q,b))return true}return false}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||typeof r.key!=='string')return r;const m=/^(?:v|kv|vk|play)(\d+)$/.exec(r.key);if(!m)return r;const b=byId(+m[1]);if(!b||DB(b).kind!=='house'||b.id===p.home)return r;if(hostHome(b,p,r.host))return r;const home=byId(p.home);return home&&home.ent&&built(home)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'x',tile:ROADS.length?[tX(ROADS[p.id%ROADS.length]),tY(ROADS[p.id%ROADS.length])]:START,anim:'chat'}}}

// ---------- Geldgeschenk, wenn das Dorf festsitzt ----------
// Festsitzen heißt: die Kasse reicht nicht für das billigste Gewerbe, und bei den Einnahmen der letzten Tage käme sie auch in vier Spielwochen nicht dahin.
// Nach 10 solchen Spieltagen in Folge gibt es ein Geschenk für ein Gewerbe (ab 100 Einwohnern für zwei), höchstens alle 28 Spielwochen (etwa 14 echte Tage).
function stuckCheap(){let best=null;for(const k in BT){const d=BT[k];if(d.kind!=='work'||reqMsg(k)||resMissing(k).length)continue;const c=costOf(k);if(best==null||c<best)best=c}return best}
function stuckDay(day){if(window.TUT||window.VISIT)return;if(!S.p.some(p=>!p.kid&&!isTeen(p)&&!p.retired)){S.stk=0;return}const cheap=stuckCheap();if(cheap==null){S.stk=0;return}
 const L=(S.hist||[]).slice(-7),net=L.length?L.reduce((s,x)=>s+(x.m||0),0)/L.length:(S.book&&S.book.net||0),need=cheap-S.pts;
 S.stk=need>0&&net*28<need?(S.stk||0)+1:0;
 if(S.stk>=10&&day-(S.giftD==null?-9999:S.giftD)>=196){const amt=Math.ceil(((pop()>100?2:1)*cheap-S.pts)/10)*10;S.pts+=amt;S.giftD=day;S.giftN=(S.giftN||0)+1;S.giftMsg={amt,days:S.stk};S.stk=0;
  news(LANG==='en'?`A benefactor from town gives the village ${amt} points because it was stuck. Best put them into businesses.`:`Ein Gönner aus der Stadt schenkt dem Dorf ${amt} Punkte, weil es festsaß. Am besten in Gewerbe stecken.`)}}
// 5.80 (Finn): Geldgeschenk abgeschaltet. Mit den Minispielen kommt jedes Dorf selbst wieder heraus. stuckDay wird nicht mehr aufgerufen.
function giftModal(){const g=S.giftMsg;if(!g)return;S.giftMsg=null;const EN=LANG==='en',jl=S.p.filter(p=>!p.kid&&!isTeen(p)&&!p.retired&&!p.job).length;
 modal(EN?`<h1>A gift for your village</h1><p><b>Your village is stuck.</b> For ${g.days} days it has earned almost nothing: the costs eat up nearly all the wages, and the treasury does not even cover the cheapest business. On its own it would never get out of this.</p><p>A benefactor from town gives you <b>${g.amt} points</b>.</p><p><b>Please invest them in businesses</b> so that money comes in again. Only work brings wages. Empty houses and people without a job only cost money.${jl?` Right now ${jl} ${jl===1?'person has':'people have'} no job.`:''}</p><div class="row"><button class="btn" data-giftbau>Build a business</button><button class="btn light" data-close>Later</button></div>`
  :`<h1>Ein Geldgeschenk für dein Dorf</h1><p><b>Dein Dorf steckt fest.</b> Seit ${g.days} Tagen verdient es fast nichts: Die Kosten fressen den Lohn fast ganz auf, und die Kasse reicht nicht einmal für das billigste Gewerbe. Von allein käme es da nicht mehr heraus.</p><p>Ein Gönner aus der Stadt schenkt dir <b>${g.amt} Punkte</b>.</p><p><b>Bitte investiere sie in Gewerbe</b>, damit wieder Geld hereinkommt. Nur Arbeit bringt Lohn. Leere Häuser und Leute ohne Arbeit kosten nur.${jl?` Gerade ${jl===1?'hat 1 Person':`haben ${jl} Leute`} keine Arbeit.`:''}</p><div class="row"><button class="btn" data-giftbau>Gewerbe bauen</button><button class="btn light" data-close>Später</button></div>`)}
setInterval(()=>{try{if(S&&S.giftMsg&&!window.TUT&&!window.VISIT&&!document.hidden&&$('modal').hidden)giftModal()}catch(e){}},2500);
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
function awayHtml(A0,elp){const EN=LANG==='en',gain=S.b.reduce((s,b)=>s+(b.pend||0),0)-A0.pb,kg=(S.kgot||0)-A0.kg,full=S.b.filter(b=>{if(DB(b).kind!=='work'||!built(b)||!(b.pend>0))return false;const c=cap(b);return c>0&&b.pend>=c-.5}),nw=S.news.filter(n=>n.g>A0.nb);
 const pr=s=>{for(const[r,v]of AWP)if(r.test(s))return v;return 3},seen=new Set(),top=[];
 for(const n of nw){if(AWSKIP.test(n.s))continue;const k=n.s.replace(/\d+/g,'#');if(seen.has(k))continue;seen.add(k);top.push(n)}
 top.sort((a,b)=>pr(a.s)-pr(b.s)||b.g-a.g);const L=top.slice(0,8),gs=nw.filter(n=>/wieder gesund/.test(n.s)).length,fr=nw.filter(n=>/angefreundet|Freunde geworden/.test(n.s)).length,dp=S.p.length-A0.pop;
 let h=`<h1>${EN?'Welcome back':'Willkommen zurück'}</h1><p>${EN?`<b>${fmt(elp/24)} game days</b> have passed since your last visit.`:`Seit deinem letzten Besuch sind <b>${fmt(elp/24)} Spieltage</b> vergangen.`}</p><p>`;
 if(gain>=1)h+=(EN?`<b>${Math.floor(gain)} points</b> are waiting in the tills of the businesses.`:`<b>${Math.floor(gain)} Punkte</b> liegen in den Kassen der Betriebe bereit.`);
 if(gain<1)h+=EN?'Hardly any work was done in the meantime.':'In der Zwischenzeit wurde kaum gearbeitet.';if(full.length){const nm=full.slice(0,3).map(b=>EN?tr(DB(b).n):DB(b).n).join(', ');h+=EN?(full.length===1?` The till at ${nm} is full.`:` Tills are full: ${nm}${full.length>3?' …':''}.`):(full.length===1?` Die Kasse von ${nm} ist voll.`:` Volle Kassen: ${nm}${full.length>3?' …':''}.`)}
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
// 5.88 (Finn): Reihenfolge nach typischem Spielverlauf (Freischaltung u, Zeit). Ein Jahr = etwa 26 echte Tage, zweites Dorf erst ab 275 Einwohnern.
const MS=[
 ['holzf',8,'Baue eine Holzfällerhütte','Build a woodcutter\'s hut',()=>hasBuilt('holzf')],
 ['kate',8,'Baue eine zweite Wohnung, zum Beispiel eine Kate','Build a second home, for example a cottage',()=>nHouses()>=2],
 ['platz',8,'Lege den Dorfplatz an','Lay out the village square',()=>hasBuilt('dorfplatz')],
 ['pop8',10,'8 Einwohner','8 inhabitants',()=>pop()>=8],
 ['gew3',10,'3 verschiedene Gewerbe','3 different businesses',()=>workTypes()>=3],
 ['gast',12,'Baue ein Gasthaus','Build an inn',()=>hasBuilt('gasthaus')],
 ['bruecke',12,'Baue eine Brücke','Build a bridge',()=>{for(const i of ROADS)if(BRIDGE[i])return true;return false}],
 ['pop15',15,'15 Einwohner','15 inhabitants',()=>pop()>=15],
 ['fest',15,'Feiert ein Fest auf dem Dorfplatz','Hold a festival on the square',()=>S.lastFest>-999||Object.keys(S.sf||{}).length>0],
 ['gew5',20,'5 verschiedene Gewerbe','5 different businesses',()=>workTypes()>=5],
 ['kiga',20,'Kindergarten oder Schule','A kindergarten or a school',()=>hasBuilt('kindergarten')||hasBuilt('schule')],
 ['markt',20,'Halte einen Markttag ab','Hold a market day',()=>S.lastMkt>-999],
 ['pop30',25,'30 Einwohner','30 inhabitants',()=>pop()>=30],
 ['kontor',20,'Baue ein Kontor','Build a counting house',()=>hasBuilt('kontor')],
 ['eis',20,'Lege eine Eisbahn an','Build an ice rink',()=>hasBuilt('eislauf')],
 ['gew8',30,'8 verschiedene Gewerbe','8 different businesses',()=>workTypes()>=8],
 ['wett',25,'Veranstalte einen Wettkampf','Hold a competition',()=>S.lastComp>-999],
 ['feuer',25,'Gründe eine Feuerwehr','Set up a fire brigade',()=>hasBuilt('feuerwehr')],
 ['arzt',30,'Ein Arzt für das Dorf','A doctor for the village',()=>hasBuilt('arzt')],
 ['pop50',35,'50 Einwohner','50 inhabitants',()=>pop()>=50],
 ['tanz',40,'Baue einen Tanzsaal','Build a dance hall',()=>hasBuilt('tanzsaal')],
 ['gut',40,'Baue ein Gutshaus','Build a manor house',()=>hasBuilt('gutshaus')],
 ['gew12',40,'12 verschiedene Gewerbe','12 different businesses',()=>workTypes()>=12],
 ['pop100',50,'100 Einwohner','100 inhabitants',()=>pop()>=100],
 // 6.29 (Finn): Ein Kind braucht Zeit: Paar im selben Haushalt, dann 40 Wochen Schwangerschaft (etwa 20 echte Tage). Darum erst hier.
 ['kind',45,'Das erste Kind kommt im Dorf zur Welt','The first child is born in the village',()=>!!S.born],
 ['pfarr',50,'Ein Pfarrer kommt ins Dorf (Pfarrhaus)','A priest comes to the village (rectory)',()=>hasBuilt('pfarrhaus')],
 ['rennbahn',55,'Baue eine Rennbahn','Build a racecourse',()=>hasBuilt('rennbahn')],
 ['post',60,'Das Dorf bekommt eine Post','The village gets a post office',()=>hasBuilt('post')],
 ['zeitung',50,'Das Dorf bekommt eine Zeitung','The village gets a newspaper',()=>hasBuilt('zeitung')],
 ['jahr',40,'Ein ganzes Jahr im Dorf','A whole year in the village',()=>S.week0!=null&&yearOf(curW())>yearOf(S.week0)],
 ['gew16',60,'16 verschiedene Gewerbe','16 different businesses',()=>workTypes()>=16],
 ['pop150',60,'150 Einwohner','150 inhabitants',()=>pop()>=150],
 ['kirche',70,'Baue die Kirche','Build the church',()=>hasBuilt('kirche')],
 ['pop200',80,'200 Einwohner','200 inhabitants',()=>pop()>=200],
 ['gew20',100,'20 verschiedene Gewerbe','20 different businesses',()=>workTypes()>=20],
 ['pop250',100,'250 Einwohner','250 inhabitants',()=>pop()>=250],
 ['dorf2',50,'Gründe ein zweites Dorf','Found a second village',()=>{try{return metaGet().vs.length>=2}catch(e){return false}}],
 ['jahr3',60,'Drei Jahre im Dorf','Three years in the village',()=>S.week0!=null&&yearOf(curW())-yearOf(S.week0)>=3],
 ['gew25',120,'25 verschiedene Gewerbe','25 different businesses',()=>workTypes()>=25],
 ['pop300',120,'300 Einwohner','300 inhabitants',()=>pop()>=300],
 ['dorf3',80,'Gründe ein drittes Dorf','Found a third village',()=>{try{return metaGet().vs.length>=3}catch(e){return false}}],
 ['jahr5',100,'Fünf Jahre im Dorf','Five years in the village',()=>S.week0!=null&&yearOf(curW())-yearOf(S.week0)>=5]].map(([id,b,de,en,ok])=>({id,b,de,en,ok}));
