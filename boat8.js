// 6.29 (Finn): Belohnung wächst mit den Preisen im Dorf. (1+E/12) ist der Preisfaktor der Gewerbe, (1+E/60) der Faktor für Möbel und Kleinkram.
// Beides zusammen hält Schritt mit den Häusern, die mit jeder Kate teurer werden: bei 30 Einwohnern etwa ein Viertel, bei 300 etwa vier Fünftel einer neuen Kate.
const msF=n=>(1+n/12)*(1+n/60),msRew=m=>Math.round(m.b*msF(pop()));
// Angezeigt wird bei Einwohner-Zielen der Wert, den es beim Erreichen gibt (vorher zeigte die Liste den heutigen Wert, „300 Einwohner“ wirkte dadurch winzig)
const msShow=m=>{const t=/^pop(\d+)$/.exec(m.id);return Math.round(m.b*msF(Math.max(pop(),t?+t[1]:0)))};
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
function msHtml(){const EN=LANG==='en',d=new Set(S.ms||[]),nx=msNext();let h=`<p>${EN?'Milestones show what is worth doing next. The reward grows with the village, about as fast as building prices.':'Meilensteine zeigen, was sich als Nächstes lohnt. Die Belohnung wächst mit dem Dorf, ungefähr so schnell wie die Baupreise.'}</p>`;
 const PP=S.msP||{},open=MS.filter(m=>PP[m.id]!=null),rest=MS.filter(m=>PP[m.id]==null);
 for(const m of[...open,...rest]){const done=d.has(m.id),pend=PP[m.id]!=null,isN=nx&&m.id===nx.id;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto;${done&&!pend?'opacity:.55;':''}${isN?'background:#fff2c4;':''}${pend?'background:#dff0d6;':''}"><div><b>${done?'✓ ':''}${esc(EN?m.en:m.de)}</b>${pend?`<span>${EN?'Reached! Collect your reward.':'Erreicht! Hol dir die Belohnung ab.'}</span>`:isN?`<span>${EN?'Next milestone':'Nächster Meilenstein'}</span>`:''}</div>${pend?`<button class="btn mini" data-msc="${m.id}">${EN?'Collect':'Abholen'} +${PP[m.id]}</button>`:`<div class="lt">${done?(EN?'done':'erreicht'):(/^pop/.test(m.id)?'':(EN?'now ':'jetzt '))+'+'+msShow(m)}</div>`}</div>`}return h}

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
// Immer möglich, wenn nichts Dringendes ansteht: Der Rat hat in jeder Sitzung einen Vorschlag
const newWorkType=()=>Object.keys(BT).find(t=>BT[t].kind==='work'&&BT[t].rate>0&&canB(t)&&!typeCount(t)&&!resMissing(t).length&&!BT[t].need)||null;
PROPS.push(
 {id:'neugew',fb:1,ok:()=>!!newWorkType(),init:N=>{N.t=newWorkType()},b:null,de:P=>`Das Dorf hätte gern ${BT[P.t]?'ein neues Gewerbe: '+BT[P.t].n:'ein neues Gewerbe'}.`,en:P=>`The village would like ${BT[P.t]?'a new business: '+BT[P.t].n:'a new business'}.`,done:P=>!!P.t&&hasBuilt(P.t),tab:'work'},
 {id:'fest',fb:1,ok:()=>hasBuilt('dorfplatz'),init:N=>{N.g0=S.lastFest||-999},de:()=>'Es wird Zeit für ein Fest auf dem Dorfplatz.',en:()=>'It is time for a festival on the village square.',done:P=>(S.lastFest||-999)>P.g0},
 {id:'haus',fb:1,ok:()=>canB('kate'),init:N=>{N.n0=nHouses()},de:()=>'Junge Leute suchen Wohnraum. Ein weiteres Wohnhaus wäre gut.',en:()=>'Young people are looking for homes. Another house would be good.',done:P=>nHouses()>P.n0,b:'kate'},
 {id:'later',fb:1,ok:()=>true,init:N=>{N.n0=typeCount('laterne')},de:()=>'Die Wege sind abends dunkel. Stellt zwei neue Laternen auf.',en:()=>'The paths are dark in the evening. Put up two new lanterns.',done:P=>typeCount('laterne')>=P.n0+2,b:'laterne'});
function kloHouse(){return S.b.find(b=>DB(b).kind==='house'&&built(b)&&!(b.klo||0)&&S.p.filter(p=>p.home===b.id).length>=4)||null}
function coldHouse(){return S.b.find(b=>DB(b).kind==='house'&&built(b)&&!(b.items&&b.items.ofen)&&aptMem(b,0).length>=2)||null}
// ===================== Gemeinderatssitzung: einmal im Monat (erster Mittwoch), abends nach der Arbeit =====================
// Ort: Gasthaus, wenn es eins gibt (dann kein Barbetrieb, nur der Wirt bewirtet den Rat), sonst beim Bürgermeister zu Hause.
// Jede Sitzung bringt höchstens einen Vorschlag; Zeit bis zur nächsten Sitzung.
const SESS=[19.75,21.25];
function sessDay(day){if(!S.mayor||!S.p.some(p=>p.id===S.mayor))return false;const g=day*24+12,md=mdOf(doyOf(g))[1],dow=day%7;if(holG(g))return false;
 if(dow===2&&md<=7)return true;const gy=(day-1)*24+12;return dow===3&&md<=8&&!!holG(gy)&&mdOf(doyOf(gy))[1]<=7}
function nextSess(day){for(let d=day+1;d<day+90;d++)if(sessDay(d))return d;return day+31}
function sessLoc(){const G=S.b.find(b=>b.type==='gasthaus'&&built(b)&&!b.dec);if(G)return G;const m=S.p.find(p=>p.id===S.mayor),h=m&&byId(m.home);return h&&h.ent&&built(h)?h:null}
function sessMembers(){return[S.mayor,...(S.council||[])].map(id=>S.p.find(p=>p.id===id)).filter(p=>p&&!p.sick&&!p.kid)}
let SNC={k:-1,v:false};function sessNow(g){const k=Math.floor(g*20);if(SNC.k===k)return SNC.v;const h=g%24,v=h>=SESS[0]&&h<SESS[1]&&sessDay(Math.floor(g/24));SNC={k,v};return v}
function sessWhere(L,EN){if(!L)return'';const m=S.p.find(p=>p.id===S.mayor);return L.type==='gasthaus'?(EN?'at the inn':'im Gasthaus'):(EN?`at ${m?m.first:'the mayor'}'s home`:`bei ${m?m.first:'der Bürgermeisterin'} zu Hause`)}
function propReward(){const P=S.prop;if(!P)return false;const R=PROPS.find(r=>r.id===P.id);if(!R||!R.done(P))return false;const rw=P.rw;S.pts+=rw;try{ystat().props=(ystat().props||0)+1}catch(e){}for(const p of S.p)p.sat=clamp(p.sat+2,0,100);
 news(LANG==='en'?`The council thanks you: the proposal has been carried out. +${rw} points, and everyone is a little happier.`:`Der Gemeinderat dankt: Der Vorschlag ist umgesetzt. +${rw} Punkte, alle sind etwas zufriedener.`);if(S.simGh==null||Math.abs(S.simGh-gNow())<2)toast(LANG==='en'?`The council thanks you! +${rw} points.`:`Der Gemeinderat dankt! +${rw} Punkte.`);S.prop=null;return true}
function doSession(day){if(window.TUT||window.VISIT||S.sessDone===day)return;S.sessDone=day;const L=sessLoc(),wo=sessWhere(L,false);
 if(S.prop&&!propReward()){news(LANG==='en'?'The proposal from the last meeting was not carried out.':'Der Vorschlag aus der letzten Sitzung wurde nicht umgesetzt.');S.prop=null}
 const ok0=PROPS.filter(r=>{try{return r.ok()}catch(e){return false}}),sp=ok0.filter(r=>!r.fb),ok=sp.length?sp:ok0;
 const R=ok[(hsh(day,31)*ok.length)|0],N={id:R.id,day,until:nextSess(day),rw:Math.round(20*(1+pop()/12)),h:R.h?R.h().id:null};try{if(R.init)R.init(N)}catch(e){}S.prop=N;news(LANG==='en'?`Council meeting ${sessWhere(L,true)}. Proposal: ${R.en(N)} It should be done by the next meeting.`:`Gemeinderatssitzung ${wo}. Vorschlag: ${R.de(N)} Umzusetzen bis zur nächsten Sitzung.`)}
{const o=daily;daily=function(day){o(day);try{propReward();if(sessDay(day))doSession(day)}catch(e){}}}
setInterval(()=>{try{if(!S||document.hidden)return;propReward();const g=gNow();if(sessNow(g))doSession(Math.floor(g/24))}catch(e){}},5000);
function sessNextTxt(EN){if(!S.mayor)return EN?'Council meetings start once the village has a mayor.':'Gemeinderatssitzungen gibt es, sobald das Dorf einen Bürgermeister hat.';const d0=Math.floor(gNow()/24),d=sessDay(d0)&&gNow()%24<SESS[1]?d0:nextSess(d0),L=sessLoc();
 return(EN?`Next council meeting: ${WD_EN?WD_EN[d%7]:WD[d%7]}, ${dateTxt(doyOf(d*24+12))}, 7:45 pm ${sessWhere(L,true)}.`:`Nächste Gemeinderatssitzung: ${WD[d%7]}, ${dateTxt(doyOf(d*24+12))}, 19:45 Uhr ${sessWhere(L,false)}.`)}
var WD_EN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function propHtml(){const EN=LANG==='en',P=S.prop,R=P&&PROPS.find(r=>r.id===P.id);
 if(!R)return`<div class="kasse" style="background:#fff2c4"><b>${EN?'Council':'Gemeinderat'}</b><p>${sessNextTxt(EN)}${S.mayor?(EN?' At each meeting the council makes one proposal.':' In jeder Sitzung macht der Rat einen Vorschlag.'):''}</p></div>`;
 const left=Math.max(0,P.until-Math.floor(gNow()/24));
 return`<div class="kasse" style="background:#fff2c4"><b>${EN?'Proposal of the council':'Vorschlag des Gemeinderats'}</b><p>${esc(EN?R.en(P):R.de(P))}</p><p class="lt">${EN?`Time until the next meeting: ${left} days. Reward: ${P.rw} points, and everyone is a little happier.`:`Zeit bis zur nächsten Sitzung: ${left} Tage. Belohnung: ${P.rw} Punkte, und alle sind etwas zufriedener.`}</p><div class="row">${R.b||P.t?`<button class="btn mini" data-propb="${R.b||P.t}">${EN?'Build':'Bauen'}</button>`:R.tab?`<button class="btn mini" data-propb="">${EN?'Build':'Bauen'}</button>`:''}${P.h?`<button class="btn mini" data-goto="${P.h}">${EN?'Go to the house':'Zum Haus'}</button>`:''}</div></div>`}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-propb]');if(!t)return;const b=t.dataset.propb;bauTab=b&&BT[b]?({meet:'meet',house:'house',deco:'misc'}[BT[b].kind]||'work'):'work';openPanel('bauen')},true);
// Wer sitzt wo? Ratsleute zur Sitzung, Gasthaus ohne Barbetrieb, Kinder beim anderen Elternteil oder bei Nachbarn
let SKC={d:-1,m:new Map()};
function sessKidHost(kid,M){const d=Math.floor(gNow()/24);if(SKC.d!==d)SKC={d,m:new Map()};if(SKC.m.has(kid.id))return SKC.m.get(kid.id);let res=null;
 const home=byId(kid.home);if(home){const ad=aptMem(home,kid.apt||0).filter(q=>!q.kid&&!isTeen(q)&&!q.sick);if(ad.length&&ad.every(q=>M.includes(q))){
  const hs=S.b.filter(b=>DB(b).kind==='house'&&built(b)&&b.ent&&b.id!==home.id).sort((a,b)=>Math.hypot(a.x-home.x,a.y-home.y)-Math.hypot(b.x-home.x,b.y-home.y));
  for(const h of hs){const a=S.p.find(q=>q.home===h.id&&!q.kid&&!isTeen(q)&&!q.sick&&!M.includes(q)&&atHouse(q,h))||null;if(a){res={h,a};break}}
  if(!res)for(const h of hs){const a=S.p.find(q=>q.home===h.id&&!q.kid&&!q.sick&&!M.includes(q));if(a){res={h,a};break}}}}
 SKC.m.set(kid.id,res);return res}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(!sessNow(g))return r;const L=sessLoc();if(!L||!L.ent)return r;const M=sessMembers();
 if(M.includes(p)){if(L.type==='gasthaus')return{key:'rat'+L.id,tile:L.ent,hide:true};if(p.home===L.id)return{key:'h'+L.id,tile:L.ent,hide:true};return{key:'v'+L.id,tile:L.ent,hide:true,host:[S.mayor]}}
 if(L.type==='gasthaus'&&r&&r.key==='m'+L.id){const home=byId(p.home);if(home&&home.ent&&built(home))return{key:'h'+home.id,tile:home.ent,hide:true}}
 if(p.kid&&ageFr(p,g)<12){const nb=sessKidHost(p,M);if(nb)return{key:'v'+nb.h.id,tile:nb.h.ent,hide:true,host:[nb.a.id]}}}catch(e){}return r}}
{const o=doingOf;doingOf=function(p){try{const g=gNow();if(sessNow(g)){const M=sessMembers();if(M.includes(p)){const a=A.get(p.id);if(a&&a.path&&a.path.length>1)return'geht zur Gemeinderatssitzung';return p.id===S.mayor?'leitet die Gemeinderatssitzung':'sitzt in der Gemeinderatssitzung'}
 if(p.kid){const nb=SKC.m.get(p.id);if(nb){const a=A.get(p.id);if(a&&typeof a.key==='string'&&a.key==='v'+nb.h.id&&!(a.path&&a.path.length>1))return`ist während der Ratssitzung bei ${nb.a.first} ${nb.a.sur}`}}}}catch(e){}return o.apply(this,arguments)}}

// ===================== Jahresrückblick: am Jahresende eine Sonderseite =====================
function yrevMake(day){const Y=ystat(),w0=S.week0!=null?S.week0:Math.floor(day/7),yn=Y.y-yearOf(w0)+1,H=(S.hist||[]).filter(x=>yearOf(Math.floor(x.d/7))===Y.y),best=H.reduce((m,x)=>x.m>m.m?x:m,{m:-1e9,d:null});
 const R={yn,v:S.vname,pop0:Y.pop0,pop1:S.p.length,births:Y.births,deaths:Y.deaths,newc:Y.newc,left:Y.left,fires:Y.fires,wins:Y.wins.slice(),built:Object.entries(Y.built).sort((a,b)=>b[1]-a[1]).slice(0,6),best:best.d!=null?Math.round(best.m):null,ms:Y.ms||0,props:Y.props||0};
 S.yrevs=S.yrevs||[];S.yrevs.unshift(R);if(S.yrevs.length>10)S.yrevs.length=10;S.yrevNew=1;S.yst=null;
 const EN=LANG==='en';press(EN?`Year in review: Year ${yn} in ${S.vname}`:`Jahresrückblick: Das Jahr ${yn} in ${S.vname}`,yrevTxt(R,EN));news(EN?`Year ${yn} is over. The year in review is under People → Community.`:`Das Jahr ${yn} ist vorbei. Der Jahresrückblick steht unter Leute → Gemeinde.`)}
function yrevTxt(R,EN){const bn=R.built.map(([t,n])=>`${n}× ${BT[t]?BT[t].n:t}`).join(', ');const d=R.pop1-R.pop0;
 return EN?`The village grew from ${R.pop0} to ${R.pop1} inhabitants (${d>=0?'+':''}${d}). ${R.births} children were born, ${R.newc} newcomers moved in${R.left?`, ${R.left} left`:''}${R.deaths?`, ${R.deaths} died`:''}.${bn?' Built: '+bn+'.':''}${R.wins.length?' Winners: '+R.wins.join(', ')+'.':''}${R.fires?` ${R.fires} fires.`:''}${R.best!=null?` Best day: ${R.best} points.`:''}${R.ms?` ${R.ms} milestones reached.`:''}`
 :`Das Dorf wuchs von ${R.pop0} auf ${R.pop1} Einwohner (${d>=0?'+':''}${d}). ${R.births} Kinder kamen zur Welt, ${R.newc} Neue zogen zu${R.left?`, ${R.left} zogen weg`:''}${R.deaths?`, ${R.deaths} sind gestorben`:''}.${bn?' Gebaut: '+bn+'.':''}${R.wins.length?' Sieger: '+R.wins.join(', ')+'.':''}${R.fires?` ${R.fires} Brände.`:''}${R.best!=null?` Bester Tag: ${R.best} Punkte.`:''}${R.ms?` ${R.ms} Meilensteine erreicht.`:''}`}
function yrevHtml(i){const R=(S.yrevs||[])[i];if(!R)return'';const EN=LANG==='en',d=R.pop1-R.pop0,row=(a,b)=>`<li><em>${b}</em><span>${a}</span></li>`;
 let h=`<div class="paper"><div class="mast">${EN?`The ${esc(R.v)} Herald · Special edition`:`${esc(R.v)}er Dorfbote · Sonderausgabe`}</div><div style="text-align:center;margin:4px 0">${picSvg('cal',84)}</div><h3>${EN?`Year ${R.yn} in ${esc(R.v)}`:`Das Jahr ${R.yn} in ${esc(R.v)}`}</h3><ul class="det">`+
  row(EN?'inhabitants at the end of the year':'Einwohner am Jahresende',`${R.pop1}`)+row(EN?'change since the start of the year':'Veränderung seit Jahresbeginn',`${d>=0?'+':''}${d}`)+row(EN?'children born':'Kinder geboren',R.births)+row(EN?'newcomers':'Zugezogene',R.newc)+(R.left?row(EN?'left the village':'weggezogen',R.left):'')+(R.deaths?row(EN?'died':'gestorben',R.deaths):'')+(R.fires?row(EN?'fires':'Brände',R.fires):'')+(R.best!=null?row(EN?'points on the best day':'Punkte am besten Tag',R.best):'')+(R.ms?row(EN?'milestones reached':'Meilensteine erreicht',R.ms):'')+(R.props?row(EN?'council proposals carried out':'Ratsvorschläge umgesetzt',R.props):'')+`</ul>`;
 if(R.built.length)h+=`<p><b>${EN?'Built':'Gebaut'}:</b> ${R.built.map(([t,n])=>`${n}× ${esc(BT[t]?BT[t].n:t)}`).join(', ')}</p>`;if(R.wins.length)h+=`<p><b>${EN?'Competition winners':'Wettkampfsieger'}:</b> ${R.wins.map(esc).join(', ')}</p>`;
 if((S.yrevs||[]).length>1)h+=`<div class="row">${S.yrevs.map((x,k)=>`<button class="btn ${k===i?'':'light'} mini" data-yrev="${k}">${EN?'Year':'Jahr'} ${x.yn}</button>`).join('')}</div>`;return h+'</div>'}
{const o=daily;daily=function(day){o(day);try{if(!window.TUT&&!window.VISIT&&yearOf(Math.floor((day+1)/7))>yearOf(Math.floor(day/7)))yrevMake(day)}catch(e){}}}
