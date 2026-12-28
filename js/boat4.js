// Immer möglich, wenn nichts Dringendes ansteht: Der Rat hat in jeder Sitzung einen Vorschlag
const newWorkType=()=>Object.keys(BT).find(t=>bauList().includes(t)&&BT[t].kind==='work'&&BT[t].rate>0&&canB(t)&&!typeCount(t)&&!resMissing(t).length&&!BT[t].need)||null;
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
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-propb]');if(!t)return;const b=t.dataset.propb;bauTab=b&&BT[b]?bcat(b):bauWorkTab();openPanel('bauen')},true);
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
 const home=byId(p.home);if(!home)return false;const hh=aptMem(home,p.apt||0),kids=hh.filter(q=>q.kid&&ageFr(q,g)<CAREMAX&&(A.get(q.id)||{}).key==='h'+home.id);
 if(kids.length){const ad=hh.filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&(A.get(q.id)||{}).key!==undefined).sort((a,b)=>a.id-b.id);if(!ad.length||rotPick(ad,gNow(),p.home)===p)return false}return true}
let SHVC=null;function shovelers(g){const k=Math.floor(g*6);if(SHVC&&SHVC.k===k)return SHVC.v;const v=shovelers0(g);SHVC={k,v};return v}
// Finn: nicht den ganzen Tag schaufeln. Während es schneit, wartet man ab; danach räumt gut die Hälfte der Freien ein Stück Weg vor der eigenen Tür (höchstens 10 Felder, je etwa 3 Minuten).
function shovelers0(g){const h=g%24,d=Math.floor(g/24);if(!(S.rs>.08)||h<8||h>=16||weather(g).snow>.3)return[];return S.p.filter(p=>hsh(p.id*3+1,d)<.6&&canShovel(p,g))}
function shovelTile(p){const home=byId(p.home);if(!home)return null;const c=clrSet(),cur=SHASG.get(p.id);if(cur!=null&&!c.has(cur))return cur;
 const taken=new Set(SHASG.values());for(const i of roadOrder(home).slice(0,10))if(!c.has(i)&&!taken.has(i)){SHASG.set(p.id,i);SHPR.set(p.id,0);return i}SHASG.delete(p.id);return null}
function snowTick(g){// 6.22 (Finn): Ist der Schnee im Gelände weg, liegt auch auf den Wegen keiner mehr, auch direkt nach dem Öffnen
 if(SNOWV<.5&&S.rs>0)S.rs=Math.min(S.rs,Math.max(0,(SNOWV-.15)*2.5));if(RSG==null||g<RSG||g-RSG>48){RSG=g;return}const dh=g-RSG;if(dh<.02)return;RSG=g;S.rs=S.rs||0;const r0=S.rs;
 if(SNOWV>.5){const w=weather(g);if(w.snow>.3){S.rs=Math.min(1,S.rs+w.snow*.15*dh);if(S.rs>.15&&(S.clr||[]).length)clrReset()}else S.rs=Math.max(0,S.rs-.01*dh);
  for(const p of shovelers(g)){const i=SHASG.get(p.id),a=A.get(p.id);if(i==null||!a||a.key!=='sn'+i||a.path.length||a.hide)continue;const v=(SHPR.get(p.id)||0)+dh;if(v>=.05){clrAdd(i);SHASG.delete(p.id);SHPR.delete(p.id)}else SHPR.set(p.id,v)}
  if(S.rs>.08&&ROADS.length&&clrSet().size>=ROADS.length)S.rs=0;else{const sv=shovelers(g);if(sv.length&&clrSet().size&&sv.every(p=>shovelTile(p)==null))S.rs=0}}else S.rs=Math.max(0,S.rs-.2*dh);
 if(S.rs<=.08&&(S.clr||[]).length)clrReset();
 if(r0<.4&&S.rs>=.4&&!S.rsN){S.rsN=1;news(LANG==='en'?'Lots of snow on the paths: everyone moves more slowly. Whoever is free grabs a shovel.':'Viel Schnee auf den Wegen: Alle kommen langsamer voran. Wer gerade frei hat, greift zur Schaufel.')}
 if(S.rsN&&S.rs<=.08){S.rsN=0;news(LANG==='en'?'The paths have been shovelled clear again.':'Die Wege sind wieder frei geschaufelt.')}}
{const o=updAgents;updAgents=function(dt,g){try{snowTick(g)}catch(e){}return o.apply(this,arguments)}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(S.rs>.08&&!p.kid&&r&&typeof r.key==='string'&&/^(h|y|cy|x|sn)\d*/.test(r.key)&&!r.key.startsWith('hc')){const sv=shovelers(g);if(sv.includes(p)){const i=shovelTile(p);if(i!=null)return{key:'sn'+i,tile:[tX(i),tY(i)],anim:'shovel'}}else SHASG.delete(p.id)}}catch(e){}return r}}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);if(a&&typeof a.key==='string'&&a.key.startsWith('sn')){if(a.path&&a.path.length>1)return'geht Schnee schaufeln';const h=byId(p.home),i=+a.key.slice(2);return h&&h.ent&&Math.hypot(tX(i)-h.ent[0],tY(i)-h.ent[1])<2.5?'schaufelt den Schnee vor der Haustür':'schaufelt Schnee'}return o.apply(this,arguments)}}

// ===================== Dorfbote: Bilder zu den Artikeln =====================
// Gebäude-Artikel bekommen ein Bild des Gebäudes (in Sepia), andere eine kleine Strichzeichnung.
const PIC={
 pram:'<path d="M12 22h30a12 12 0 0 1-12 12H22a10 10 0 0 1-10-12z" fill="#e8dcc0"/><path d="M12 22a15 15 0 0 1 15-15v15" fill="#cdbb94"/><path d="M42 22l6-8h5"/><circle cx="20" cy="40" r="4"/><circle cx="36" cy="40" r="4"/><path d="M16 27h24M18 30h20" opacity=".5"/>',
 rings:'<circle cx="25" cy="27" r="10" fill="none" stroke-width="3"/><circle cx="38" cy="27" r="10" fill="none" stroke-width="3"/><path d="M22 6l-4 6h8zM42 6l-4 6h8z" fill="#cdbb94"/><path d="M31 3v6"/>',
 fire:'<path d="M32 42c-10 0-15-7-13-15 2-6 7-8 6-16 6 4 9 9 8 15 2-2 3-5 3-8 5 5 8 11 6 16-2 5-5 8-10 8z" fill="#e8c08a"/><path d="M32 42c-4 0-6-3-5-6 1-3 3-4 3-8 3 3 5 6 5 9 0 3-1 5-3 5z" fill="#c96a3a"/><path d="M10 44h44"/>',
 cross:'<path d="M32 6v34M24 15h16" stroke-width="3"/><path d="M14 40c4-10 10-14 18-14s14 4 18 14" fill="none"/><path d="M16 36l-4-2M20 31l-4-3M44 31l4-3M48 36l4-2"/>',
 stall:'<path d="M10 18h44l-4-10H14z" fill="#e8dcc0"/><path d="M14 18v24M50 18v24M10 30h44" /><path d="M18 8l-2 10M26 8l-2 10M34 8v10M42 8l2 10" /><circle cx="22" cy="26" r="3" fill="#cdbb94"/><circle cx="30" cy="26" r="3" fill="#cdbb94"/><rect x="38" y="23" width="8" height="5" fill="#cdbb94"/>',
 walker:'<circle cx="28" cy="11" r="4" fill="#e8dcc0"/><path d="M21 8h14l-3-4h-8z" fill="#3b2f2a"/><path d="M28 15v14l-6 13M28 29l6 13M28 19l-7 6M28 19l9 4"/><path d="M40 4l-3 40" stroke-width="2"/><rect x="14" y="18" width="7" height="9" rx="2" fill="#cdbb94"/>',
 tree:'<path d="M32 4l-12 14h6L16 30h8L12 42h40L40 30h8L38 18h6z" fill="#cdbb94"/><path d="M32 42v4"/><path d="M32 1l1.5 3h3l-2.5 2 1 3-3-2-3 2 1-3-2.5-2h3z" fill="#e8c25a"/><circle cx="26" cy="24" r="1.5"/><circle cx="38" cy="33" r="1.5"/><circle cx="30" cy="36" r="1.5"/>',
 flags:'<path d="M8 10q24 14 48 0"/><path d="M14 13l3 8 4-6zM24 16l3 8 3-7zM34 16l3 7 3-8zM44 13l4 6 3-8z" fill="#cdbb94"/><path d="M32 22v22M26 44h12"/><path d="M28 28h8M28 34h8" opacity=".5"/>',
 cup:'<path d="M22 8h20v8a10 10 0 0 1-20 0z" fill="#e8c25a"/><path d="M22 11h-5a5 5 0 0 0 5 9M42 11h5a5 5 0 0 1-5 9"/><path d="M32 26v8M24 40h16v-6H24z" fill="#cdbb94"/><path d="M12 30c2 6 6 10 12 12M52 30c-2 6-6 10-12 12" opacity=".6"/>',
 cart:'<rect x="12" y="18" width="30" height="14" fill="#e8dcc0"/><rect x="16" y="10" width="10" height="8" fill="#cdbb94"/><rect x="28" y="12" width="9" height="6" fill="#cdbb94"/><circle cx="20" cy="38" r="5"/><circle cx="36" cy="38" r="5"/><path d="M42 22l12-6"/>',
 cake:'<rect x="16" y="24" width="32" height="14" rx="2" fill="#e8dcc0"/><path d="M16 29q4 3 8 0t8 0 8 0 8 0"/><path d="M24 24v-7M32 24v-8M40 24v-7"/><path d="M24 15q1-2 0-4M32 14q1-2 0-4M40 15q1-2 0-4" stroke="#c96a3a"/><path d="M12 40h40"/>',
 clash:'<path d="M8 10h22v12H18l-5 5v-5H8z" fill="#e8dcc0"/><path d="M34 20h22v12h-5v5l-5-5H34z" fill="#cdbb94"/><path d="M19 13v4M19 19v1M45 23v4M45 29v1" stroke-width="2.4"/>',
 cal:'<rect x="14" y="10" width="36" height="32" rx="2" fill="#e8dcc0"/><path d="M14 18h36M22 6v8M42 6v8"/><path d="M20 24h4M28 24h4M36 24h4M20 30h4M28 30h4M36 30h4M20 36h4M28 36h4" opacity=".6"/><circle cx="38" cy="36" r="4" fill="none" stroke="#c96a3a"/>',
 quill:'<path d="M46 4C30 10 22 22 18 38l4-1c3-12 10-22 24-33z" fill="#e8dcc0"/><path d="M18 38l-4 6"/><rect x="34" y="34" width="14" height="10" rx="2" fill="#cdbb94"/><path d="M38 34v-3h6v3"/>'};
const PICRX=[[/Nachwuchs|Freudige Nachricht|Geburt/,'pram'],[/Hochzeit/,'rings'],[/Feuer|Brand/,'fire'],[/Nachruf|Traurige/,'cross'],[/Markttag/,'stall'],[/Besuch im Gasthaus|Kaufmann|Wanderer/,'walker'],[/Weihnacht/,'tree'],[/begeistert|Regionalfest|Fest/,'flags'],[/siegt|gewinnt/,'cup'],[/Umzug|neues Zuhause/,'cart'],[/Geburtstag/,'cake'],[/Skandal|erschüttert|Streit/,'clash'],[/Jahresrückblick|Year in review/,'cal']];
const picSvg=(k,w)=>`<svg class="ppic" viewBox="0 0 64 48" width="${w||64}" height="${Math.round((w||64)*.75)}" fill="none" stroke="#3b2f2a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${PIC[k]||PIC.quill}</svg>`;
function artPic(a,lead){const bt=/^(Neu im Dorf|Neu gegründet): (.+)$/.exec(a.h);if(bt){const k=Object.keys(BT).find(t=>BT[t].n===bt[2]);if(k)return`<canvas class="ppic pbld" width="152" height="128" data-pk="${k}" style="width:${lead?120:76}px;height:${lead?101:64}px"></canvas>`}
 if(a.pl&&a.pl.length&&a._i!=null&&!/Jahresrückblick|Year in review|Markttag/.test(a.h))return`<div class="pavs">${a.pl.slice(0,2).map((q,k)=>pavHtml('p:'+a._i,k,lead)).join('')}</div>`;
 let k='quill';for(const[r,v]of PICRX)if(r.test(a.h)){k=v;break}return picSvg(k,lead?96:60)}
function paperPaint(root){try{pavPaint(root)}catch(e){}for(const cv of (root||document).querySelectorAll('canvas[data-pk]')){const k=cv.dataset.pk,c=cv.getContext('2d'),d=BT[k];if(!d)continue;const o=LW;LW=1.8;try{const s2=d.w===3||d.h===3?.75:1;c.setTransform(s2,0,0,s2,0,0);drawBldg(c,k,1,76/s2,(d.kind==='deco'?96:104)/s2,0,null,0,true,null,'L',0)}catch(e){}LW=o}}

// ===================== Bilder der Leute in Neuigkeiten und Dorfbote =====================
// Wer in einer Meldung namentlich vorkommt, wird mit seinem Aussehen gespeichert (auch nach dem Tod noch zeichenbar).
function namesIn(s){const out=[];if(!S||!S.p)return out;for(const p of S.p){if(out.length>=2)break;if(s.includes(p.first+' '+p.sur))out.push(p)}
 if(out.length<2){const cnt={};for(const p of S.p)cnt[p.first]=(cnt[p.first]||0)+1;for(const p of S.p){if(out.length>=2)break;if(out.includes(p)||cnt[p.first]>1||p.first.length<3)continue;const i=s.indexOf(p.first);if(i<0)continue;const a=s[i-1],b=s[i+p.first.length];if((!a||!/[A-Za-zÄÖÜäöüß]/.test(a))&&(!b||!/[A-Za-zÄÖÜäöüß]/.test(b)))out.push(p)}}
 return out.map(p=>({id:p.id,first:p.first,sur:p.sur,sex:p.sex,kid:!!p.kid,born:p.born,look:p.look}))}
{const o=news;news=function(s){o(s);try{if(!window.TUT&&S.news[0]&&S.news[0].s===s){const pl=namesIn(s);if(pl.length)S.news[0].pl=pl}}catch(e){}}}
{const o=press;press=function(h,t){const n0=(S.paper||[]).length,top=S.paper&&S.paper[0];o(h,t);try{if(!window.TUT&&S.paper&&S.paper[0]&&S.paper[0]!==top){const pl=namesIn(h+' '+(t||''));if(pl.length)S.paper[0].pl=pl}}catch(e){}}}
const pavHtml=(src,k,big)=>`<canvas class="pav${big?' big':''}" width="${big?96:72}" height="${big?96:72}" data-pav="${src}:${k}"></canvas>`;
function pavPaint(root){for(const cv of(root||document).querySelectorAll('canvas[data-pav]')){const[w,i,k]=cv.dataset.pav.split(':'),L=w==='n'?S.news:S.paper,e=L&&L[+i],pp=e&&e.pl&&e.pl[+k];if(!pp)continue;
 const c=cv.getContext('2d'),W=cv.width;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,W);c.fillStyle=w==='n'?'#e9eef6':'#efe5cc';c.beginPath();c.arc(W/2,W/2,W/2,0,6.283);c.fill();c.save();c.beginPath();c.arc(W/2,W/2,W/2-1,0,6.283);c.clip();
 const s=W/(pp.kid?16:20),o=LW;try{LW=1.4;person(c,pp,W/2,W*(pp.kid?1.62:1.72),s,null,0,false,0,true)}catch(e){}LW=o;c.restore()}}

// ---------- Eisloch: Im Winter hacken Fischer am Fluss oder Weiher morgens erst ein Loch ins Eis. Über Nacht friert es wieder zu. ----------
const ICEW=i=>TT[i]===1||TT[i]===3,IHC=new Map();
// Jeder Fischer hackt sein eigenes Eisloch (möglichst weit auseinander) und hält die Angelschnur genau hinein.
function iceHoles(b,g){if(SEA!==0||!b||b.type!=='fischer'||!built(b))return[];const day=Math.floor(g/24),k=day+':'+netVer+':'+S.p.length,c0=IHC.get(b.id);if(c0&&c0.k===k)return c0.v;let v=[];
 const c=[];for(const s of workSpots(b)){const X=Math.floor(s[0]),Y=Math.floor(s[1]);for(const[a,d]of NB){const x=X+a,y=Y+d;if(inMap(x,y)&&ICEW(ix(x,y)))c.push({spot:[X+.5+a*.28,Y+.5+d*.28],hole:[x+.5-a*.18,y+.5-d*.18]})}}
 const dow=day%7,ws=workers(b).filter(p=>worksOn(p,dow,CARE)).sort((a,q)=>a.id-q.id);
 // Eislöcher anderer Fischerhütten am selben Ufer nicht mitbenutzen (mindestens anderthalb Felder Abstand)
 {const tk=S.b.filter(x=>x.type==='fischer'&&x.id<b.id&&built(x)).flatMap(x=>iceHoles(x,g)).map(o=>o.hole),far=o=>tk.every(q=>Math.hypot(q[0]-o.hole[0],q[1]-o.hole[1])>=1.6),cf=c.filter(far);if(cf.length)c.splice(0,c.length,...cf)}
 if(c.length&&ws.length){const n=Math.min(c.length,ws.length),first=c[(hsh(b.id,day)*c.length)|0];v=[first];
  while(v.length<n){let best=null,bd=-1;for(const o of c){if(v.includes(o))continue;const d=Math.min(...v.map(q=>Math.hypot(q.hole[0]-o.hole[0],q.hole[1]-o.hole[1])));if(d>bd){bd=d;best=o}}if(!best)break;v.push(best)}
  v=v.map((o,i)=>{const mine=ws.filter((p,j)=>j===i);const h0=Math.min(...mine.map(p=>jobHrs(p)[0]));return Object.assign({},o,{h0:h0+.35,h1:h0+1.15,ids:mine.map(p=>p.id)})});
  // Wer übrig bleibt (mehr als zwei je Loch, weil das Ufer zu kurz ist), geht zum Loch mit den wenigsten Leuten
  for(const p of ws)if(!v.some(o=>o.ids.includes(p.id))){const o=v.slice().sort((a,q)=>a.ids.length-q.ids.length)[0];o.ids.push(p.id)}}
 IHC.set(b.id,{k,v});return v}
function iceHole(b,g,p){const v=iceHoles(b,g);if(!v.length)return null;return p&&v.find(o=>o.ids.includes(p.id))||v[0]}
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&t.anim==='fish'&&(!t.roam||!t.roam.length))return Object.assign({},t,{hide:true,anim:null,roam:null});if(t&&t.anim==='fish'&&SEA===0&&typeof t.key==='string'&&/^w\d+$/.test(t.key)){const H=iceHole(byId(+t.key.slice(1)),g,p);if(H){const k2=H.ids.indexOf(p.id),f0=[H.hole[0]-.234,H.hole[1]+.359],okT=q=>{const X=Math.floor(q[0]),Y=Math.floor(q[1]);if(!inMap(X,Y))return false;const i=ix(X,Y);return!TREE[i]&&!OCC[i]&&!ELEV[i]&&TT[i]!==4},sp=k2>0?[f0[0]+.45*k2,f0[1]+.2*k2]:okT(f0)?f0:H.spot,r=[sp];
  return(g%24)<H.h1?Object.assign({},t,{key:t.key+'c',anim:'chop',roam:r,exact:1}):Object.assign({},t,{roam:r,exact:1})}}}catch(e){}return t}}
function iceObs(ob,t,vis){if(SEA!==0)return;const g=gNow(),h=g%24;for(const b of S.b){if(b.type!=='fischer')continue;for(const H of iceHoles(b,g)){if(h<H.h0)continue;
 const[x,y]=H.hole;if(vis&&!vis(x,y,40))continue;const pr=clamp((h-H.h0)/(H.h1-H.h0),0,1),fr=h>=21?clamp((h-21)/3,0,1):0,w=W2(x,y);
 ob.push([x+y-1.6,()=>{ctx.save();ctx.translate(w[0],w[1]);
  // Risse im Eis, dann das offene Loch mit Eisbrocken am Rand
  ctx.strokeStyle='rgba(120,150,180,.8)';ctx.lineWidth=1;for(let k=0;k<6;k++){const a=k*1.05+hsh(b.id,k)*.5,l=(5+hsh(k,b.id)*7)*Math.min(1,.4+pr);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*l*1.6,Math.sin(a)*l*.8);ctx.stroke()}
  const r=7*pr;if(r>.5){ctx.fillStyle=fr?`rgba(${Math.round(28+150*fr)},${Math.round(52+140*fr)},${Math.round(80+130*fr)},1)`:'#1f3a55';ctx.beginPath();ctx.ellipse(0,0,r*1.5,r*.75,0,0,6.283);ctx.fill();
   ctx.strokeStyle='rgba(235,245,252,.9)';ctx.lineWidth=1.2;ctx.stroke();if(!fr&&pr>=1){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(0,0,r*.9*(.6+.4*Math.sin(t*1.5)),r*.45,0,0,6.283);ctx.stroke()}
   ctx.fillStyle='#eef6fb';for(let k=0;k<5;k++){const a=k*1.26+hsh(b.id,k+9),d=r*1.5+2;ctx.beginPath();ctx.ellipse(Math.cos(a)*d,Math.sin(a)*d*.5,2.2,1.2,a,0,6.283);ctx.fill()}}
  ctx.restore()}])}}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{iceObs(ob,t,vis)}catch(e){}}}

// ---------- Dorfplatz: Winterschmuck und eine Belegung ohne Überlappung ----------
// Winterschmuck (s:'w') steht nur im Winter. Christbaum, Schneemann und Eisskulptur (per) gelten für einen Winter und werden im Frühling abgebaut, der Glühweinstand wird eingelagert.
// Jahreszeiten-Schmuck: s = Jahreszeit (0 Winter … 3 Herbst, alt 'w' = Winter). per = gilt eine Saison und wird danach abgebaut, sonst eingelagert.
const decS=d=>d.s==='w'?0:d.s,nextY=s=>yearOf(curW())+(SEA<=s?0:1),winterIdx=()=>nextY(0);
function decorOn(id){if(!(S.decV>=1))decorMig();const d=DECOR.find(x=>x.id===id);if(!d||!S.decor.includes(id))return false;if(d.s==null)return true;if(SEA!==decS(d))return false;return!d.per||(S.decY||{})[id]===yearOf(curW())}
function decorOwned(id){if(!(S.decV>=1))decorMig();const d=DECOR.find(x=>x.id===id);if(!d||!S.decor.includes(id))return false;return!d.per||(S.decY||{})[id]>=nextY(decS(d))}
function decorMig(){if(S.decV>=1)return;S.decY=S.decY||{};for(const id of S.decor||[]){const d=DECOR.find(x=>x.id===id);if(d&&d.per)S.decY[id]=winterIdx()}S.decV=1}
function decorSeason(){if(!S.decor)return;const gone=[];S.decor=S.decor.filter(id=>{const d=DECOR.find(x=>x.id===id);if(d&&d.per&&SEA!==decS(d)&&((S.decY||{})[id]??-1)<nextY(decS(d))){gone.push(d);return false}return true});
 if(gone.length)news(LANG==='en'?`The season is over: decorations on the village square have been taken down (${gone.map(d=>tr(d.n)).join(', ')}). Next year you can put up new ones.`:`Die Saison ist vorbei: Schmuck auf dem Dorfplatz ist abgebaut (${gone.map(d=>d.n).join(', ')}). Im nächsten Jahr kannst du neuen aufstellen.`)}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{decorMig();decorSeason()}catch(e){console.error(e)}return r}}
// Belegung: Mitte = Brunnen. Jedes Ding bekommt ein eigenes Feld. Große Dinge (Karussell, Pavillon, Zirkuszelt) halten die Nachbarfelder frei.
// Umriss des Platzes: ist er (mit Erweiterungen) ein volles Rechteck, hängen Lampions und Laternen an dessen Rand, sonst am Grundplatz
function plazaBox(pz){const T=bTiles(pz);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of T){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1)}
 const set=new Set(T.map(([x,y])=>x+','+y));let full=true;for(let y=y0;y<y1&&full;y++)for(let x=x0;x<x1;x++)if(!set.has(x+','+y)){full=false;break}
 return full&&(x1-x0>3||y1-y0>3)?{x0,y0,x1,y1,big:1}:{x0:pz.x,y0:pz.y,x1:pz.x+3,y1:pz.y+3}}
function plazaPosts(pz){const B=plazaBox(pz),mx=(B.x0+B.x1)/2,my=(B.y0+B.y1)/2;return[[mx,B.y0+.05],[B.x1-.05,my],[mx,B.y1-.05],[B.x0+.05,my]]}
const PLK=[[-1,-1],[1,-1],[1,1],[-1,1]],PLE=[[0,-1],[1,0],[0,1],[-1,0]];const PLC={k:'',v:null};
function plazaLayout(pz){const g=gNow(),day=Math.floor(g/24),te=typeof tempActive==='function'&&tempActive(),fa=festActive(),hol=typeof holG==='function'&&holG(g),[mo]=mdOf(doyOf(g)),vis=S.decor.filter(decorOn);
 const k=[pz.id,pz.x,pz.y,(pz.ext||[]).length,vis.join(','),te?te.id:'',fa?S.fest.id+(S.fest.n||0):'',mo===4?'mai':'',hol&&hol.id==='jo'?'jo':''].join('|');if(PLC.k===k)return PLC.v;
 const cx=pz.x+1.5,cy=pz.y+1.5,key=(o)=>Math.floor(cx+o[0])+','+Math.floor(cy+o[1]),occ=new Set([key([0,0])]),obj=new Set(),half=new Set(),bigs=new Set(),pos=new Map();
 const ext=(pz.ext||[]).map(([x,y])=>[x+.5-cx,y+.5-cy]),nb=(o,L)=>L.map(([a,b])=>key([o[0]+a,o[1]+b]));
 // Jedes Ding hält rundum ein Feld Abstand zu allen anderen. Nur Marktstände dürfen nebeneinander stehen.
 const solid=new Set(),take=(id,list,_big,stall)=>{for(const o of list){const kk=key(o);if(occ.has(kk)||half.has(kk))continue;
   if(nb(o,[...PLE,...PLK]).some(n=>solid.has(n)||!stall&&obj.has(n)))continue;
   occ.add(kk);obj.add(kk);if(!stall)solid.add(kk);pos.set(id,o);return o}return null};
 if(te&&te.id==='eisbahn')for(const o of plazaBox(pz).big?[...PLE,...PLK]:PLE)occ.add(key(o));
 // Laternenpfähle stehen auf der Kante zwischen Randfeld und Erweiterung: das Feld dahinter bleibt frei
 if(vis.includes('laternen'))for(const[a,b]of plazaPosts(pz))half.add(Math.floor(a)+','+Math.floor(b));
 if(te&&te.id==='kegeln'){const side=[[-1,-1],[-1,0],[-1,1]].every(o=>!occ.has(key(o)))?-1:1;for(const y of[-1,0,1]){const kk=key([side,y]);occ.add(kk);obj.add(kk);solid.add(kk)}pos.set('temp',[side,0])}
 if(mo===4)take('mai',[[-1,1],...PLK,...PLE,...ext]);
 if(hol&&hol.id==='jo')take('fire',[[0,1],...PLE,...ext]);
 const ord=['karussell','pavillon','bude','tanne','erntekrone','schirm','eisfigur','kuerbis','blumen','schneemann'].filter(id=>vis.includes(id));
 // Außen zuerst: so passen auf einen vergrößerten Platz mehr Dinge mit Abstand. Der Christbaum steht möglichst hinten.
 const ch=o=>Math.max(Math.abs(o[0]),Math.abs(o[1])),ALL=[...PLK,...PLE,...ext],outer=back=>ALL.slice().sort((a,b)=>ch(b)-ch(a)||(back?(a[0]+a[1])-(b[0]+b[1]):(b[0]-b[1])-(a[0]-a[1])));
 if(te&&te.id==='zirkus')take('temp',outer(false));
 if(te&&te.id==='kasperle')take('temp',outer(false));
 if(vis.includes('tanne'))take('d:tanne',outer(true));
 for(const id of ord)if(id!=='tanne')take('d:'+id,outer(false));
 // 6.35 (Finn): Auf einem größeren Platz breitet sich der Markt aus: etwa ein Stand je 5 Felder (Händler von auswärts kommen dazu), höchstens 40
 if(fa&&S.fest.id==='markttag'){const n=Math.max(1,Math.min(40,Math.max(Math.min(8,S.fest.n||3),Math.floor((9+(pz.ext||[]).length)/5))));for(let i=0;i<n;i++)take('st'+i,[...PLE,...ext,...PLK],0,1)}
 const hidden=ord.filter(id=>!pos.has('d:'+id));PLC.k=k;PLC.v={pos,occ,hidden};return PLC.v}
// PZOFF-Punkte (Maibaum, Johannisfeuer) folgen der Belegung
{const o=pzPt;pzPt=function(pz,k){try{const q=plazaLayout(pz).pos.get(k);if(q)return[pz.x+1.5+q[0],pz.y+1.5+q[1]]}catch(e){}return o(pz,k)}}
// Marktstand: Tisch mit Waren unter einer gestreiften Plane
function marketStall(c,x,y,k,lit,L){const P=isoP(x,y),cols=[['#b8433a','#f3e9d6'],['#2f6f8f','#f3e9d6'],['#3e7a52','#f3e9d6'],['#c08a1e','#f3e9d6']][k%4];
 box(c,P,-.24,-.16,.24,.16,0,10,'#c99a66','#a8784e','#8a5a38');
 const goods=[['#d9733a','#e8b84a','#c4442e'],['#8a5a38','#c9a46a','#e8dcc0'],['#6a9a4a','#a8c45a','#d9473e'],['#e8dcc0','#b0a090','#7a6a5a']][(k*7)%4];for(let i=0;i<4;i++){const q=P(-.15+i*.1,-.03+(i%2)*.07,10);el(c,q[0],q[1]-2,3,2.1,goods[i%3])}
 for(const[a,b]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]]){const p=P(a,b,0);ln(c,p,[p[0],p[1]-24],OUT,LW*1.4);ln(c,p,[p[0],p[1]-24],'#8a5a38',LW*.7)}
 for(let i=0;i<4;i++){const u0=i/4,u1=(i+1)/4,A=P(-.28+.56*u0,-.22,24),B=P(-.28+.56*u1,-.22,24),C2=P(-.28+.56*u1,.22,20),D2=P(-.28+.56*u0,.22,20);pf(c,[A,B,C2,D2],cols[i%2])}
 if(L&&lit>.05){const q=P(0,0,18);L.push([q[0],q[1],30,lit*.6,'#ffcf6a'])}}

// ---------- Dorfplatz-Eingänge: pro Seite (Richtung) nur ein Weg, der als Eingang an den Platz anschließt ----------
// Gemerkt in pz.pe[k] (k = Richtung vom Platz zum Weg, Index in NB). Fällt der Weg weg, rückt der nächste Weg an dieser Seite nach.
const PENT={v:-1,s:new Set()};
function plazaEnts(){if(PENT.v===netVer)return PENT.s;PENT.v=netVer;const out=new Set(),pz=plazaB();if(!pz){PENT.s=out;return out}
 pz.pe=pz.pe||{};const T=bTiles(pz),P=new Set(T.map(([x,y])=>ix(x,y))),mx=T.reduce((s,t)=>s+t[0],0)/T.length,my=T.reduce((s,t)=>s+t[1],0)/T.length;
 for(let k=0;k<4;k++){const[a,b]=NB[k],cand=[];for(const[x,y]of T){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const r=ix(nx,ny);if(ROAD[r]&&!PLZ[r]&&!P.has(r))cand.push(r)}
  let e=pz.pe[k];if(!cand.includes(e)){e=cand.sort((p,q)=>(ROOTM&&ROOTM[q]?1:0)-(ROOTM&&ROOTM[p]?1:0)||Math.hypot(tX(p)-mx,tY(p)-my)-Math.hypot(tX(q)-mx,tY(q)-my))[0];if(e!=null)pz.pe[k]=e;else delete pz.pe[k]}
  if(e!=null)out.add(e*4+k)}
 PENT.s=out;return out}

// ---------- Einmalig: Eingangsfeld vor die gezeichnete Tür legen, fehlende Wegstücke kostenlos bauen ----------
function doorMig(){if(!S||S.doorV>=1)return;let n=0;for(const b of S.b){const d=DB(b);if(!b.ent||d.plaza||d.kind==='deco'||(b.face!=='L'&&b.face!=='R'))continue;const en=entOf(b.type,b.x,b.y,b.id,b.rot);if(!en)continue;if(en.e[0]!==b.ent[0]||en.e[1]!==b.ent[1]||en.face!==b.face){b.ent=en.e;b.face=en.face;n++}}
 S.doorV=1;if(n){rebuildNet();try{save()}catch(e){}}return n}
// 5.64: Gedrehte Häuser (Drehung 2 und 3) haben ihren Eingang wieder hinten. 5.63 hatte sie versehentlich nach vorne gelegt. Fehlende Wegstücke baut das Dorf kostenlos.
function doorMig2(){if(!S||S.doorV>=2)return;doorMig();let n=0;const r=rootTile(),M=r?comp(r):null;
 for(const b of S.b){const d=DB(b);if((b.rot||0)<2||!b.ent||d.plaza||d.kind==='deco')continue;const en=entOf(b.type,b.x,b.y,b.id,b.rot);if(!en||en.face!=='B')continue;
  if(en.e[0]!==b.ent[0]||en.e[1]!==b.ent[1]){b.ent=en.e;b.face=en.face;n++;if(M)try{const p=route(en.e,M,false);if(p)for(const i of p)M[i]=1}catch(e){}}}
 S.doorV=2;if(n){rebuildNet();try{save()}catch(e){}}return n}
{const o=initAdvance;initAdvance=function(...a){try{doorMig2()}catch(e){console.error(e)}return o.apply(this,a)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{doorMig2()}catch(e){}return r}}

// ---------- Klohäuschen: Plumpsklo und Abort stehen draußen am Haus, die Leute gehen wirklich hin ----------
// Immer draußen (Finn): Stufe 0 Plumpsklo (Bretter), 1 Abort mit Kalkgrube (gekalkt), 2 Torfstreuklosett (gemauert, Ziegeldach). Das erste Häuschen stellt das Spiel beim Hausbau hin, verschieben geht im Garten.
// r = Drehung (Tür vorne links, vorne rechts, hinten rechts, hinten links). Hinten sieht man die Rückwand mit Lüftungsloch.
function drawKloHut(c,P,x,y,lv,r){r=r||0;withRot(r,r>=2,()=>{const A=.19,Hh=17,SN=SNO(),wl=lv===2?'#c4583a':lv?'#ece6da':'#a8784e',wr=lv===2?'#9a4430':lv?'#ccc4b4':'#835a38';el(c,x+3,y+1.5,9,3.6,'rgba(70,95,150,.18)',false);
 box(c,P,-A,-A,A,A,0,Hh,null,wl,wr);if(!lv)for(let k=1;k<3;k++){const u=-A+k*A*2/3;ln(c,P(u,A,0),P(u,A,Hh),'rgba(40,20,10,.3)',LW*.5);ln(c,P(A,u,0),P(A,u,Hh),'rgba(40,20,10,.3)',LW*.5)}
 if(lv===2)for(let z=2.5;z<Hh;z+=3){ln(c,P(-A,A,z),P(A,A,z),'rgba(60,10,0,.25)',LW*.45);ln(c,P(A,-A,z),P(A,A,z),'rgba(60,10,0,.25)',LW*.45)}
 // Pultdach, hinten höher
 const rc=lv===2?'#59607a':lv?'#9a4a3a':'#6b5040',o=A+.05;pf(c,[P(-o,-o,Hh+4),P(o,-o,Hh+4),P(o,o,Hh),P(-o,o,Hh)],SN?'#f6f9fe':rc);pf(c,[P(-o,o,Hh),P(o,o,Hh),P(o,o,Hh-1.2),P(-o,o,Hh-1.2)],'#4a3426');pf(c,[P(A,-A,Hh),P(A,-A,Hh+3.6),P(A,A,Hh)],wr);
 if(BACK){const h0=P(0,A+.005,Hh-4);c.fillStyle='#2b2238';c.beginPath();c.moveTo(h0[0],h0[1]+1.6);c.bezierCurveTo(h0[0]-2.4,h0[1]-.3,h0[0]-1.2,h0[1]-2.1,h0[0],h0[1]-.8);c.bezierCurveTo(h0[0]+1.2,h0[1]-2.1,h0[0]+2.4,h0[1]-.3,h0[0],h0[1]+1.6);c.fill()}
 else{const d=[P(-.11,A+.005,0),P(.11,A+.005,0),P(.11,A+.005,13.5),P(-.11,A+.005,13.5)];pf(c,d,lv?'#7a5a3a':'#6a4126');const m=lerp(d[3],d[2],.5),hy=m[1]+3;c.fillStyle='#2b2238';c.beginPath();c.moveTo(m[0],hy+1.7);c.bezierCurveTo(m[0]-2.4,hy-.3,m[0]-1.2,hy-2.1,m[0],hy-.8);c.bezierCurveTo(m[0]+1.2,hy-2.1,m[0]+2.4,hy-.3,m[0],hy+1.7);c.fill();
  const k=lerp(d[0],d[2],.55);el(c,k[0]+2.2,k[1],.7,.7,'#e8b84a',false)}
 if(lv===2){const v=P(.1,-.1,Hh+3.2);ln(c,v,[v[0],v[1]-7],OUT,LW*2);ln(c,v,[v[0],v[1]-7],'#8a8494',LW*.9)}})}
// Wo die Leute stehen, wenn sie hineingehen: vor der Tür, je nach Drehung
const KLODOOR=[[.5,.74],[.74,.5],[.5,.26],[.26,.5]],KLOFRONT=[[0,1],[1,0],[0,-1],[-1,0]]; // 5.88: Stehplatz direkt vor der Tür, Anlauf vom Feld vor der Tür
const kloDoorPt=k=>{const q=KLODOOR[(k.r||0)&3];return[k.x+q[0],k.y+q[1]]};
// Platz fürs Häuschen: ein Feld bis zwei Felder vom Haus, lieber direkt daneben und hinten, weg von Tür, Weg und Garten.
// o: {x,y,w,h,ent,self,block:Set (geplante Wegfelder),tree:true = Bäume zählen als frei (nur einmalig für bestehende Häuser)}
function kloFind(o){let best=null,bs=1e9;const e=o.ent,inH=(x,y)=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h;
 for(let y=o.y-2;y<o.y+o.h+2;y++)for(let x=o.x-2;x<o.x+o.w+2;x++){if(inH(x,y)||!inMap(x,y))continue;const i=ix(x,y);
  if(OCC[i]&&OCC[i]!==o.self||ROAD[i]||PLZ[i]||TT[i]||ELEV[i]||o.block&&o.block.has(i)||hofTaken(i,0,true))continue;if(TREE[i]&&(!o.tree||TREE[i]===4))continue;
  const ya=yardAt(i);if(ya&&!(ya.h.id===o.self&&ya.y.t==='klohaus'))continue;if(e&&Math.abs(e[0]-x)+Math.abs(e[1]-y)<=1)continue;
  const dx=Math.max(o.x-x,0,x-(o.x+o.w-1)),dy=Math.max(o.y-y,0,y-(o.y+o.h-1)),far=Math.max(dx,dy)>1?5:0;
  const back=(y<o.y||x<o.x)?0:3,corner=dx&&dy?2:0,road=NB.some(([a,b])=>inMap(x+a,y+b)&&ROAD[ix(x+a,y+b)])?4:0,tr=TREE[i]?8:0;
  const sc=far+back+corner+road+tr+(e?-(Math.abs(e[0]-x)+Math.abs(e[1]-y))*.3:0)+hsh(x*3+1,y*7+(o.self||0))*.5;if(sc<bs){bs=sc;best=[x,y]}}return best}
function kloSpot(h,tree){const d=DB(h);return kloFind({x:h.x,y:h.y,w:d.w,h:d.h,ent:h.ent,self:h.id,tree})}
function kloOf(h){return(h.yard||[]).find(y=>y.t==='klohaus')||null}
let KLOFELL=0;
function kloEnsure(h,tree){const d=DB(h);if(d.kind!=='house'||!h.ent)return;h.yard=h.yard||[];let k=kloOf(h);
 if(k&&(rectDist(h,k.x,k.y)>3||hofTaken(ix(k.x,k.y),0,true))){h.yard.splice(h.yard.indexOf(k),1);YVER='';k=null}
 if(!k){const sp=kloSpot(h)||(tree?kloSpot(h,true):null);if(sp){const i=ix(sp[0],sp[1]);if(TREE[i]){TREE[i]=0;KLOFELL++}h.yard.push({t:'klohaus',x:sp[0],y:sp[1]});YVER='';k=kloOf(h);if(k)k.nf=1}}
 // 6.00: Die Tür muss auf ein freies Feld zeigen (nicht aufs Haus); neue Häuschen schauen zur Haustür hin
 if(k){const fr=r=>{const f=KLOFRONT[r&3];return[k.x+f[0],k.y+f[1]]},free=q=>{if(!inMap(q[0],q[1]))return false;const i=ix(q[0],q[1]);return ELEV[i]===0&&!TREE[i]&&(!TT[i]||BRIDGE[i])&&(!OCC[i]||PLZ[i])&&!(typeof yardAt==='function'&&yardAt(i))};
  if(k.nf||!free(fr(k.r||0))){const rs=[0,1,2,3].filter(r=>free(fr(r))).sort((a,b)=>{const qa=fr(a),qb=fr(b);return Math.hypot(qa[0]-h.ent[0],qa[1]-h.ent[1])-Math.hypot(qb[0]-h.ent[0],qb[1]-h.ent[1])});if(rs.length)k.r=rs[0]}delete k.nf}}
// Einmalregel (Finn): Bestehende Häuser ohne freien Platz bekommen kostenlos einen Baum gefällt. Danach nie mehr automatisch.
function kloAll(){if(!S)return;const mig=(S.kloV||0)<1;KLOFELL=0;for(const h of S.b)try{kloEnsure(h,mig)}catch(e){}if(mig){S.kloV=1;if(KLOFELL)news(KLOFELL===1?'Für ein Klohäuschen wurde ein Baum am Haus gefällt.':LANG==='en'?`${KLOFELL} trees next to houses were felled to make room for privy huts.`:`Für ${KLOFELL} Klohäuschen wurde je ein Baum am Haus gefällt.`)}}
{const o=placeB;placeB=function(...a){const b=o.apply(this,a);try{kloEnsure(b)}catch(e){}return b}}
{const o=moveB;moveB=function(b,...a){const r=o.call(this,b,...a);try{kloEnsure(b)}catch(e){}return r}}
{const o=initAdvance;initAdvance=function(...a){try{kloAll()}catch(e){console.error(e)}return o.apply(this,a)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{kloAll()}catch(e){}return r}}
// 6.78: Weglänge von der Haustür zum Häuschen in Feldern. Ohne Weg oder viel zu weit bleibt man drinnen (Nachttopf), statt vor der Tür zu stehen
const KLOWC=new Map();
function kloWay(h,k,via){const n=performance.now(),q=netVer+':'+k.x+','+k.y+','+(k.r||0)+':'+h.ent,c=KLOWC.get(h.id);if(c&&c.q===q&&n-c.n<5000)return c.d;const p=roamPath(h.ent,via||[k.x,k.y]),d=p?p.length:1e9;KLOWC.set(h.id,{q,n,d});return d}
// Wer zu Hause ist und aufs Klo muss, geht hinaus zum Häuschen und ist kurz darin verschwunden
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&t.hide&&p.home&&t.key==='h'+p.home&&kloAt(p,g)){const h=byId(p.home),k=h&&(h.klo||0)<2&&kloOf(h);if(k&&h.ent&&!(typeof kloIndoor==='function'&&kloIndoor(h)&&hsh(p.id*3+1,Math.floor(g/3))>.3)){const f=KLOFRONT[(k.r||0)&3],fx=k.x+f[0],fy=k.y+f[1],vi=inMap(fx,fy)?ix(fx,fy):-1,via=vi>=0&&(walkable(vi)||ELEV[vi]===0&&!TREE[vi]&&(!TT[vi]||BRIDGE[vi])&&(!OCC[vi]||PLZ[vi])&&!(typeof yardAt==='function'&&yardAt(vi)))?[fx,fy]:null;if(kloWay(h,k,via)>20)return t;return{key:'kl'+h.id,tile:h.ent,roam:[kloDoorPt(k)],via,exact:true,klo:1}}}}catch(e){}return t}}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);if(a&&typeof a.key==='string'&&a.key.startsWith('kl')){const h=byId(+a.key.slice(2)),lv=h&&h.klo||0,inn=kloIn(a),n=(gNow()%24)<5;return inn?['ist auf dem Plumpsklo','ist auf dem Abort','ist auf dem Torfklosett'][lv]||'ist auf dem Klo':n?'stolpert schlaftrunken zum Klo':'geht zum Klohäuschen'}return o(p)}}
{const o=homeAct;homeAct=function(p,g){const r=o(p,g);try{const h=r&&r.a==='klo'&&byId(p.home),k=h&&(h.klo||0)<2&&h.ent&&kloOf(h),a=k&&A.get(p.id);if(a&&a.key==='h'+h.id&&!a.path.length&&!(typeof kloIndoor==='function'&&kloIndoor(h)))return{a:'klo',t:'benutzt den Nachttopf'}}catch(e){}return r}}
