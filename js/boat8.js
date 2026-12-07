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
 const R=ok[(hsh(day,31)*ok.length)|0],N={id:R.id,day,until:nextSess(day),rw:Math.round(20*(1+pop()/12)),h:R.h?R.h().id:null};try{if(R.init)R.init(N)}catch(e){}S.prop=N;news(LANG==='en'?`Council meeting ${sessWhere(L,true)}. Proposal: ${R.en(N)} Time until the next meeting.`:`Gemeinderatssitzung ${wo}. Vorschlag: ${R.de(N)} Zeit bis zur nächsten Sitzung.`)}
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
 const EN=LANG==='en';press(EN?`Year in review: The year ${yn} in ${S.vname}`:`Jahresrückblick: Das Jahr ${yn} in ${S.vname}`,yrevTxt(R,EN));news(EN?`The year ${yn} is over. The year in review is under People → Council.`:`Das Jahr ${yn} ist vorbei. Der Jahresrückblick steht unter Leute → Gemeinde.`)}
function yrevTxt(R,EN){const bn=R.built.map(([t,n])=>`${n}× ${BT[t]?BT[t].n:t}`).join(', ');const d=R.pop1-R.pop0;
 return EN?`The village grew from ${R.pop0} to ${R.pop1} inhabitants (${d>=0?'+':''}${d}). ${R.births} children were born, ${R.newc} newcomers moved in${R.left?`, ${R.left} left`:''}${R.deaths?`, ${R.deaths} died`:''}.${bn?' Built: '+bn+'.':''}${R.wins.length?' Winners: '+R.wins.join(', ')+'.':''}${R.fires?` ${R.fires} fires.`:''}${R.best!=null?` Best day: ${R.best} points.`:''}${R.ms?` ${R.ms} milestones reached.`:''}`
 :`Das Dorf wuchs von ${R.pop0} auf ${R.pop1} Einwohner (${d>=0?'+':''}${d}). ${R.births} Kinder kamen zur Welt, ${R.newc} Neue zogen zu${R.left?`, ${R.left} zogen weg`:''}${R.deaths?`, ${R.deaths} sind gestorben`:''}.${bn?' Gebaut: '+bn+'.':''}${R.wins.length?' Sieger: '+R.wins.join(', ')+'.':''}${R.fires?` ${R.fires} Brände.`:''}${R.best!=null?` Bester Tag: ${R.best} Punkte.`:''}${R.ms?` ${R.ms} Meilensteine erreicht.`:''}`}
function yrevHtml(i){const R=(S.yrevs||[])[i];if(!R)return'';const EN=LANG==='en',d=R.pop1-R.pop0,row=(a,b)=>`<li><em>${b}</em><span>${a}</span></li>`;
 let h=`<div class="paper"><div class="mast">${esc(R.v)}er Dorfbote · ${EN?'Special edition':'Sonderausgabe'}</div><div style="text-align:center;margin:4px 0">${picSvg('cal',84)}</div><h3>${EN?`The year ${R.yn} in ${esc(R.v)}`:`Das Jahr ${R.yn} in ${esc(R.v)}`}</h3><ul class="det">`+
  row(EN?'inhabitants at the end of the year':'Einwohner am Jahresende',`${R.pop1}`)+row(EN?'change since the start of the year':'Veränderung seit Jahresbeginn',`${d>=0?'+':''}${d}`)+row(EN?'children born':'Kinder geboren',R.births)+row(EN?'newcomers':'Zugezogene',R.newc)+(R.left?row(EN?'left the village':'weggezogen',R.left):'')+(R.deaths?row(EN?'died':'gestorben',R.deaths):'')+(R.fires?row(EN?'fires':'Brände',R.fires):'')+(R.best!=null?row(EN?'points on the best day':'Punkte am besten Tag',R.best):'')+(R.ms?row(EN?'milestones reached':'Meilensteine erreicht',R.ms):'')+(R.props?row(EN?'council proposals carried out':'Ratsvorschläge umgesetzt',R.props):'')+`</ul>`;
 if(R.built.length)h+=`<p><b>${EN?'Built':'Gebaut'}:</b> ${R.built.map(([t,n])=>`${n}× ${esc(BT[t]?BT[t].n:t)}`).join(', ')}</p>`;if(R.wins.length)h+=`<p><b>${EN?'Competition winners':'Wettkampfsieger'}:</b> ${R.wins.map(esc).join(', ')}</p>`;
 if((S.yrevs||[]).length>1)h+=`<div class="row">${S.yrevs.map((x,k)=>`<button class="btn ${k===i?'':'light'} mini" data-yrev="${k}">${EN?'Year':'Jahr'} ${x.yn}</button>`).join('')}</div>`;return h+'</div>'}
{const o=daily;daily=function(day){o(day);try{if(!window.TUT&&!window.VISIT&&yearOf(Math.floor((day+1)/7))>yearOf(Math.floor(day/7)))yrevMake(day)}catch(e){}}}
setInterval(()=>{try{if(S&&S.yrevNew&&!window.TUT&&!window.VISIT&&!document.hidden&&$('modal').hidden&&$('room').hidden&&!mode){S.yrevNew=0;modal(yrevHtml(0)+`<div class="row"><button class="btn" data-close>${LANG==='en'?'To the village':'Ins Dorf'}</button></div>`)}}catch(e){}},3000);
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-yrev]');if(!t)return;const i=+t.dataset.yrev,inM=t.closest('#mC');if(inM)modal(yrevHtml(i)+`<div class="row"><button class="btn" data-close>${LANG==='en'?'To the village':'Ins Dorf'}</button></div>`);else{const box=t.closest('.paper');if(box)box.outerHTML=yrevHtml(i)}},true);

// ===================== Schnee auf den Wegen: macht langsam, wer frei hat, schaufelt =====================
// S.rs = wie viel Schnee auf den Wegen liegt (0 bis 1), S.clr = schon frei geschaufelte Wegfelder. Geschaufelt wird ab der eigenen Haustür nach außen,
// von Erwachsenen, die gerade nicht arbeiten und keine Kinder betreuen müssen. Neuer Schneefall deckt alles wieder zu.
let RSG=null,CLRS=null,CLRSS=null,SHPR=new Map(),SHASG=new Map(),RDC={v:-1,m:new Map()};
function clrSet(){if(CLRSS!==S){CLRSS=S;CLRS=new Set(S.clr||[])}return CLRS}
function clrAdd(i){const c=clrSet();if(c.has(i))return;c.add(i);(S.clr=S.clr||[]).push(i)}
function clrReset(){S.clr=[];CLRS=new Set();CLRSS=S;SHASG.clear();SHPR.clear()}
function snowSpd(a){const x=Math.floor(a.x),y=Math.floor(a.y);if(!inMap(x,y))return 1;const i=ix(x,y);return ROAD[i]&&!clrSet().has(i)?1-.4*S.rs:1}
// Wegfelder nach Weglänge ab der Haustür sortiert
function roadOrder(h){if(RDC.v!==netVer)RDC={v:netVer,m:new Map()};if(RDC.m.has(h.id))return RDC.m.get(h.id);const out=[],seen=new Set(),q=[];
 const e=h.ent||[h.x,h.y];for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]]){const x=e[0]+a,y=e[1]+b;if(inMap(x,y)&&ROAD[ix(x,y)]&&!seen.has(ix(x,y))){seen.add(ix(x,y));q.push(ix(x,y))}}
 if(!q.length){const s=[...ROADS].sort((a,b)=>Math.hypot(tX(a)-e[0],tY(a)-e[1])-Math.hypot(tX(b)-e[0],tY(b)-e[1]))[0];if(s!=null){seen.add(s);q.push(s)}}
 while(q.length){const i=q.shift();out.push(i);const x=tX(i),y=tY(i);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const j=ix(nx,ny);if(ROAD[j]&&!seen.has(j)){seen.add(j);q.push(j)}}}
 RDC.m.set(h.id,out);return out}
// Wer darf schaufeln? Erwachsen, gesund, gerade keine Arbeit, keine Betreuungspflicht, nicht im Rat
function canShovel(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(p.kid||isTeen(p)||p.sick||p.retired||ageOf(p)>=70)return false;
 if(worksOn(p,dow,CARE)){const[a,b]=jobHrs(p);if(h>=a-.5&&h<b+.3)return false}
 if(CARE&&CARE.has(p.id))return false;if(typeof dutyOn==='function'&&dutyOn(p,dow))return false;try{const C=careCalcC(dow);if(C.car.has(p.id)||C.sic.has(p.id))return false}catch(e){}
 const home=byId(p.home);if(!home)return false;const hh=aptMem(home,p.apt||0),kids=hh.filter(q=>q.kid&&ageFr(q,g)<10&&(A.get(q.id)||{}).key==='h'+home.id);
 if(kids.length){const ad=hh.filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&(A.get(q.id)||{}).key!==undefined).sort((a,b)=>a.id-b.id);if(!ad.length||ad[0]===p)return false}return true}
let SHVC=null;function shovelers(g){const k=Math.floor(g*6);if(SHVC&&SHVC.k===k)return SHVC.v;const v=shovelers0(g);SHVC={k,v};return v}
function shovelers0(g){const h=g%24;if(!(S.rs>.08)||h<8||h>=16||weather(g).snow>.5)return[];return S.p.filter(p=>canShovel(p,g))}
function shovelTile(p){const home=byId(p.home);if(!home)return null;const c=clrSet(),cur=SHASG.get(p.id);if(cur!=null&&!c.has(cur))return cur;
 const taken=new Set(SHASG.values());for(const i of roadOrder(home))if(!c.has(i)&&!taken.has(i)){SHASG.set(p.id,i);SHPR.set(p.id,0);return i}SHASG.delete(p.id);return null}
function snowTick(g){if(RSG==null||g<RSG||g-RSG>48){RSG=g;return}const dh=g-RSG;if(dh<.02)return;RSG=g;S.rs=S.rs||0;const r0=S.rs;
 if(SNOWV>.5){const w=weather(g);if(w.snow>.3){S.rs=Math.min(1,S.rs+w.snow*.15*dh);if(S.rs>.15&&(S.clr||[]).length)clrReset()}else S.rs=Math.max(0,S.rs-.01*dh);
  for(const p of shovelers(g)){const i=SHASG.get(p.id),a=A.get(p.id);if(i==null||!a||a.key!=='sn'+i||a.path.length||a.hide)continue;const v=(SHPR.get(p.id)||0)+dh;if(v>=.12){clrAdd(i);SHASG.delete(p.id);SHPR.delete(p.id)}else SHPR.set(p.id,v)}
  if(S.rs>.08&&ROADS.length&&clrSet().size>=ROADS.length)S.rs=0;else{const sv=shovelers(g);if(sv.length&&clrSet().size&&sv.every(p=>shovelTile(p)==null))S.rs=0}}else S.rs=Math.max(0,S.rs-.2*dh);
 if(S.rs<=.08&&(S.clr||[]).length)clrReset();
 if(r0<.4&&S.rs>=.4&&!S.rsN){S.rsN=1;news(LANG==='en'?'Lots of snow on the paths: everyone moves more slowly. Whoever is free grabs a shovel.':'Viel Schnee auf den Wegen: Alle kommen langsamer voran. Wer gerade frei hat, greift zur Schaufel.')}
 if(S.rsN&&S.rs<=.08){S.rsN=0;news(LANG==='en'?'The paths have been shovelled clear again.':'Die Wege sind wieder frei geschaufelt.')}}
{const o=updAgents;updAgents=function(dt,g){try{snowTick(g)}catch(e){}return o.apply(this,arguments)}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(S.rs>.08&&!p.kid&&r&&typeof r.key==='string'&&/^(h|y|cy|x|sn)\d*/.test(r.key)&&!r.key.startsWith('hc')){const sv=shovelers(g);if(sv.includes(p)){const i=shovelTile(p);if(i!=null)return{key:'sn'+i,tile:[tX(i),tY(i)],anim:'shovel'}}else SHASG.delete(p.id)}}catch(e){}return r}}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);if(a&&typeof a.key==='string'&&a.key.startsWith('sn')){if(a.path&&a.path.length>1)return'geht Schnee schaufeln';const h=byId(p.home),i=+a.key.slice(2);return h&&h.ent&&Math.hypot(tX(i)-h.ent[0],tY(i)-h.ent[1])<2.5?'schaufelt den Schnee vor der Haustür':'schaufelt Schnee'}return o.apply(this,arguments)}}

// ===================== Dorfbote: Bilder zu den Artikeln =====================
