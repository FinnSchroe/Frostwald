// Freunde in der Personenkarte (Reiter Fokus)
function fokFriendsHtml(p){const e=fokFS(p),EN=fokEN(),L=p.friends.map(fokP).filter(Boolean).sort((a,b)=>(e.m[b.id]||0)-(e.m[a.id]||0));if(!L.length)return`<h3>${EN?'Friends':'Freunde'}</h3><p>${EN?'No friends yet.':'Noch keine Freunde.'}</p>`;
 return`<h3>${EN?'Friends':'Freunde'}</h3>`+L.map(q=>{const v=e.m[q.id]||0;return`<div class="ppl" style="margin:0 0 4px"><button data-pcard="${q.id}" style="grid-template-columns:auto minmax(0,1fr) 70px"><div class="av" style="background:${q.look.c}">${esc(q.first[0])}</div><div><b>${esc(pName(q))}</b><span>${'♥'.repeat(fsTier(v))}${'♡'.repeat(3-fsTier(v))} ${esc(fsName(v,q))}</span></div><div class="bar"><i style="width:${v}%;background:#c4442e"></i></div></button></div>`}).join('')}
{const o=fokPersonHtml;fokPersonHtml=function(p){const h=o(p);if(!isFok(p))return h;const i=h.indexOf(`<h3>${fokEN()?'History':'Verlauf'}</h3>`);const fh=fokFriendsHtml(p);return i>=0?h.slice(0,i)+fh+h.slice(i):h+fh}}
// ===== 5.91 (Finn): Familie: mit dem Kind spielen, zu zweit mit dem Partner =====
// Kinder bis 6 brauchen Aufsicht: Gehen alle Erwachsenen des Haushalts weg, kommen sie mit. Ab 7 können sie allein zu Hause bleiben.
function fokCare(pids){const set=new Set(pids);for(const id of pids){const q=fokP(id);if(!q)continue;const hh=fokHH(q);const ad=hh.filter(x=>!x.kid&&!isTeen(x));if(ad.length&&ad.every(x=>set.has(x.id)))for(const k of hh)if(k.kid&&ageOf(k)<=6)set.add(k.id)}return[...set]}
// Wer zur Ausflugszeit arbeitet, ist nicht zu Hause; Kinder im Kindergarten oder in der Schule bleiben dort
function fokCareAt(pids,g){const set=new Set(pids);for(const id of pids){const q=fokP(id);if(!q)continue;const home=byId(q.home),hh=fokHH(q),ad=hh.filter(x=>!x.kid&&!isTeen(x)&&!x.sick);if(!ad.length||!ad.every(x=>set.has(x.id)||busyNow(x,g)))continue;
 for(const k of hh)if(k.kid&&ageOf(k)<=6&&!(home&&kidAwayNow(k,g,home)))set.add(k.id)}return[...set]}
{const o=fokOuting;fokOuting=function(pids,loc,act,mode){const d=o(pids,loc,act,mode),F=fokS(),O=F.out[F.out.length-1];if(O)try{O.pids=fokCareAt(O.pids,O.day*24+O.s)}catch(e){O.pids=fokCare(O.pids)}return d}}
// See oder Weiher in der Nähe: Ufer zum Spazieren, Weg als Ziel
function fokLake(p){const h=byId(p.home);if(!h||!h.ent)return null;const hx=h.ent[0],hy=h.ent[1];let f=null,fd=1e9;for(let y=Math.max(0,hy-25);y<Math.min(N,hy+26);y++)for(let x=Math.max(0,hx-25);x<Math.min(N,hx+26);x++){if(!passable(x,y)||TREE[ix(x,y)])continue;let w=0;for(const[a,c]of NB)if(inMap(x+a,y+c)&&TT[ix(x+a,y+c)]&&TT[ix(x+a,y+c)]!==2)w++;if(!w)continue;const d=Math.hypot(x-hx,y-hy);if(d<fd){fd=d;f=[x,y]}}
 if(!f)return null;let t=null,td=1e9;for(let y=f[1]-7;y<=f[1]+7;y++)for(let x=f[0]-7;x<=f[0]+7;x++){if(!inMap(x,y)||!ROAD[ix(x,y)]||!ROOTM||!ROOTM[ix(x,y)])continue;const d=Math.hypot(x-f[0],y-f[1]);if(d<td){td=d;t=[x,y]}}if(!t)return null;
 const roam=[];for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){const x=f[0]+a,y=f[1]+c;if(!inMap(x,y)||!passable(x,y)||TREE[ix(x,y)])continue;if(NB.some(([a2,c2])=>inMap(x+a2,y+c2)&&TT[ix(x+a2,y+c2)]))roam.push([x+.5,y+.5])}return{tile:t,roam:roam.length?roam:[[f[0]+.5,f[1]+.5]]}}
function fokYard(p){const h=byId(p.home);if(!h||!h.ent)return null;const roam=[];for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){const x=h.ent[0]+a,y=h.ent[1]+c;if(inMap(x,y)&&passable(x,y)&&!TREE[ix(x,y)]&&!OCC[ix(x,y)])roam.push([x+.5,y+.5])}return roam.length>2?{tile:h.ent,roam}:null}
const FAMA={spielplatz:['Auf dem Spielplatz spielen','Play at the playground'],stube:['Im Wohnzimmer spielen','Play in the living room'],garten:['Draußen vor dem Haus spielen','Play outside the house'],see:['An den See gehen','Go to the lake'],
 spazier:['Spaziergang zu zweit','A walk together'],wald:['Waldspaziergang zu zweit','A walk in the woods together'],gasthaus:['Zu zweit ins Gasthaus','Out to the inn, just the two'],abend:['Gemütlicher Abend zu Hause','A cosy evening at home'],nein:['Gerade keine Zeit','No time right now']};
function famLoc(k,p){if(k==='spielplatz'){const b=fokShop('spielplatz',p);return b?{b:b.id}:null}if(k==='see')return fokLake(p);if(k==='garten')return fokYard(p);if(k==='wald')return fokForest(p);if(k==='spazier')return fokWalk(p);if(k==='gasthaus'){const b=fokShop('gasthaus',p)||fokShop('hafenschenke',p);return b?{b:b.id,hide:true}:null}return'home'}
{const o=fokGen;fokGen=function(){o();const F=fokS(),D=fokDay();
 for(const x of F.sl){if(F.q.length>=FOKMAX)return;const p=fokP(x.pid);if(!p||p.kid||(x.nf||0)>D||F.out.some(O=>O.pids.includes(p.id)))continue;
  const kids=fokHH(p).filter(q=>q.kid&&ageOf(q)>=2&&q.fam===p.fam&&!q.sick),pt=p.partner&&fokP(p.partner);
  if(kids.length&&fokRoll()){x.nf=D+3;const c=kids[(rnd()*kids.length)|0],opts=['spielplatz','stube','garten','see'].filter(k=>famLoc(k,p)).map(k=>({k:'fam:'+k}));opts.push({k:'fam:nein'});fokAdd({t:'kid',pid:p.id,rid:c.id,opts});continue}
  if(pt&&!pt.sick&&fokRoll()){x.nf=D+3;const opts=['spazier','wald','see','gasthaus','abend'].filter(k=>famLoc(k,p)).map(k=>({k:'fam:'+k}));opts.push({k:'fam:nein'});fokAdd({t:'partner',pid:p.id,rid:pt.id,opts})}}}}
Object.assign(FOKDEF,{kid:'fam:nein',partner:'fam:nein'});
{const o=fokQText;fokQText=function(d){const p=fokP(d.pid),r=d.rid&&fokP(d.rid),EN=fokEN();if(d.t==='kid'&&p&&r)return EN?`${r.first} (${ageOf(r)}) wants to play with ${p.first}.`:`${r.first} (${ageOf(r)}) möchte mit ${p.first} spielen.`;
 if(d.t==='partner'&&p&&r)return EN?`${p.first} and ${r.first} could do something together again.`:`${p.first} und ${r.first} könnten mal wieder etwas zu zweit unternehmen.`;return o(d)}}
{const o=fokOptHtml;fokOptHtml=function(d,i){if(d.t!=='kid'&&d.t!=='partner')return o(d,i);const k=d.opts[i].k.slice(4),A=FAMA[k],EN=fokEN(),p=fokP(d.pid);const sm=d.t==='partner'&&k!=='abend'&&k!=='nein'&&fokHH(p).some(q=>q.kid&&ageOf(q)<=6)&&fokHH(p).filter(q=>!q.kid&&!isTeen(q)).length<=2;
 const c=k==='gasthaus'?fokCost(5):0;return`<button class="btn light" data-fokc="${d.id}:${i}"${window.VISIT||c&&S.pts<c?' disabled':''}><b>${EN?A[1]:A[0]}</b>${c||sm?`<br><small>${[c?c+(EN?' points':' Punkte'):'',sm?(EN?'the little ones come along':'die Kleinen kommen mit'):''].filter(Boolean).join(' · ')}</small>`:''}</button>`}}
{const o=fokChoose;fokChoose=function(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d||d.t!=='kid'&&d.t!=='partner')return o(id,i,auto);const p=fokP(d.pid),r=fokP(d.rid),EN=fokEN();if(!p||!r){F.q=F.q.filter(x=>x!==d);return}
 const k=d.opts[i].k.slice(4),c=k==='gasthaus'?fokCost(5):0;if(c&&!auto&&!pay(c))return;F.q=F.q.filter(x=>x!==d);const act={t:d.t,k,pid:p.id,rid:r.id,auto};
 if(k==='nein'||k==='stube'||k==='abend'){fokRun(act);return}const loc=famLoc(k,p);if(!loc||loc==='home'){fokRun(act);return}
 const dd=fokOuting([p.id,r.id],loc,act,k==='gasthaus'?true:d.t==='kid'?'kid':'free'),O=F.out[F.out.length-1],A=FAMA[k];fokLog(EN?`${p.first} and ${r.first}: ${A[1].toLowerCase()} (${fokWhen()}).`:`${p.first} und ${r.first}: ${A[0]} (${fokWhen()}).`,p.id)}}
{const o=fokRun;fokRun=function(a){if(a.t!=='kid'&&a.t!=='partner')return o(a);const p=fokP(a.pid),r=fokP(a.rid),EN=fokEN();if(!p||!r)return;const A=FAMA[a.k],sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'';
 if(a.k==='nein'){if(a.t==='kid')r.sat=clamp(r.sat-1,0,100);fokLog((EN?`${p.first} had no time for ${r.first} this time.`:`${p.first} hatte diesmal keine Zeit für ${r.first}.`)+sfx,p.id);return}
 const v=a.t==='kid'?(a.k==='stube'?4:6):(a.k==='abend'?4:6);r.sat=clamp(r.sat+v,0,100);p.sat=clamp(p.sat+(a.t==='kid'?4:v),0,100);
 fokLog(EN?`${A[1]}: ${p.first} and ${r.first} had a lovely time (+${v}).`:`${A[0]}: ${p.first} und ${r.first} hatten eine schöne Zeit (+${v}).`,p.id)}}

// Beteiligte merken, damit ein Eintrag im Verlauf beider Personen steht (z. B. zwei Fokusbewohner, die zusammen etwas unternehmen)
{const o=fokRun;fokRun=function(a){const old=FOKREL;FOKREL=[a.rid,a.with,a.fa,a.fb];try{return o(a)}finally{FOKREL=old}}}
{const o=fokChoose;fokChoose=function(id,i,auto){const d=S.fok&&S.fok.q.find(x=>x.id===id),old=FOKREL;let w=null;try{const k=d&&d.opts[i]&&d.opts[i].k;if(k&&k.startsWith('with:'))w=+k.slice(5)}catch(e){}FOKREL=d?[d.rid,w,d.fa,d.fb]:[];try{return o(id,i,auto)}finally{FOKREL=old}}}
{const o=fokDaily;fokDaily=function(){const old=FOKREL;try{return o()}finally{FOKREL=old}}}
// ===== 5.94: Wettkampf und krankes Kind =====
// Ein krankes Kind unter 7 braucht jemanden. Sind alle gesunden Erwachsenen im Haushalt beim Wettkampf eingeteilt (oder gibt es keinen), passt eine Nachbarin oder ein Nachbar auf: Das Kind kommt zu ihnen nach Hause.
let FSC={k:null,v:null};
function festSit(){const k=S.fest?S.fest.until+':'+S.p.filter(p=>p.sick).length:null;if(FSC.k===k&&FSC.v)return FSC.v;const v={kid:new Map(),sit:new Set()};FSC={k,v};if(!S.fest||!festActive())return v;const who=S.fest.who||[];
 for(const h of S.b){if(DB(h).kind!=='house'||!built(h))continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai),sk=m.filter(q=>q.kid&&q.sick&&ageOf(q)<CAREMAX);if(!sk.length)continue;
  if(m.some(q=>!q.kid&&!isTeen(q)&&!q.sick&&!who.includes(q.id)))continue;
  const nb=S.b.filter(b=>DB(b).kind==='house'&&built(b)&&b.ent&&b.id!==h.id).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y));let sitter=null;
  for(const b of nb){sitter=S.p.find(q=>q.home===b.id&&!q.kid&&!isTeen(q)&&!q.sick&&!who.includes(q.id)&&!v.sit.has(q.id));if(sitter)break}
  if(!sitter)continue;v.sit.add(sitter.id);for(const c of sk)v.kid.set(c.id,sitter)}}return v}
{const o=targetOf;targetOf=function(p,g){try{if(p.kid&&p.sick&&S.fest&&festActive()){const s=festSit().kid.get(p.id);if(s){const sh=byId(s.home);if(sh&&sh.ent)return{key:'v'+sh.id,tile:sh.ent,hide:true,host:[s.id]}}}}catch(e){}return o(p,g)}}
{const o=doingOf;doingOf=function(p){try{if(S.fest&&festActive()){const F=festSit();if(p.kid&&F.kid.has(p.id)){const s=F.kid.get(p.id);return LANG==='en'?`is ill and staying with ${s.first} during the competition`:`ist krank und während des Wettkampfs bei ${s.first} ${s.sur}`}if(F.sit.has(p.id))return LANG==='en'?'is looking after a sick neighbour child':'passt auf ein krankes Nachbarskind auf'}}catch(e){}return o.apply(this,arguments)}}
// ===== 5.94: Fokus-Reiter unter Leute: je Fokusbewohner ein Kasten mit offenen Fragen, Plänen und Einstellungen, ausklappbar =====
const FOKX=new Set();// zugeklappt
fokHtml=function(){const F=fokS(),EN=fokEN(),n=fokSlots(),W=curW(),V=!!window.VISIT;
 let h=`<p>${EN?'Optional: pick a few people to follow more closely. They come to you with small decisions. Unanswered questions decide themselves after four game weeks (about two real days).':'Freiwillig: Nimm ein paar Leute in den Fokus. Sie fragen dich bei kleinen Dingen. Was du nicht beantwortest, entscheidet sich nach vier Spielwochen (etwa zwei echten Tagen) von selbst.'}</p>`;
 h+=`<h3>${EN?'Focus residents':'Fokusbewohner'} · ${F.sl.length}/${n}</h3>`;
 for(const x of F.sl){const p=fokP(x.pid);if(!p)continue;const lock=x.since+FOKQ-W,q=F.q.filter(d=>d.pid===p.id),shut=FOKX.has(p.id);
  h+=`<div class="kasse" style="background:#fffdf7;border:2.5px solid #2b2238;border-radius:16px;padding:10px 12px;margin:0 0 10px">
   <button data-fokx="${p.id}" style="all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;width:100%"><b style="flex:1">★ ${esc(pName(p))}${q.length?` <span style="background:#c4442e;color:#fff;border-radius:9px;padding:0 7px;font-size:.85em">${q.length}</span>`:''}</b><span>${shut?'▸':'▾'}</span></button>
   <span class="lt">${ageOf(p)} ${EN?'years':'Jahre'} · ${esc(jobName(p))}${lock>0?' · '+(EN?`can be released in ${lock} ${lock===1?'week':'weeks'}`:`abgeben möglich in ${lock} ${lock===1?'Woche':'Wochen'}`):''}</span>`;
  if(!shut){h+=fokPlanHtml(p.id);h+=q.length?q.map(fokQHtml).join(''):`<p class="lt">${EN?'No open questions.':'Keine offenen Fragen.'}</p>`;
   h+=(typeof actHtml==='function'?actHtml(p):'');
   h+=`<div class="row" style="flex-wrap:wrap;margin-top:6px"><button class="btn light mini" data-pcard="${p.id}">${EN?'Card, friends and history':'Karte, Freunde und Verlauf'}</button>${V?'':`<button class="btn light mini" data-fokrem="${p.id}"${lock>0?' disabled':''}>${EN?'Release':'Abgeben'}</button>`}</div>`}
  h+='</div>'}
 h+=fokPickHtml();const nx=n<2?25:n<3?50:0;if(nx)h+=`<p class="lt">${EN?`Another place from ${nx} residents.`:`Ein weiterer Platz ab ${nx} Einwohnern.`}</p>`;
 if(F.log.length)h+=`<h3>${EN?'What happened':'Was passiert ist'}</h3>`+fokLogHtml(null,15);return h};
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokx]');if(!t)return;e.stopPropagation();const id=+t.dataset.fokx;if(FOKX.has(id))FOKX.delete(id);else FOKX.add(id);rerender()},true);

// Suche filtert das Ausklappmenü (nur die Suche öffnet die Tastatur)
document.addEventListener('input',e=>{if(e.target.id!=='fokQ')return;const q=e.target.value.trim().toLowerCase(),dd=e.target.closest('.dd');if(!dd)return;for(const b of dd.querySelectorAll('[data-fokselv]'))b.style.display=!q||b.textContent.toLowerCase().includes(q)?'':'none'});
// Spielstil-Auswahl: auf- und zuklappen, wählen (Fokusperson und „mit wem“)
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokdd],[data-fokselv],[data-fokwhov]');if(!t)return;e.stopPropagation();
 if(t.dataset.fokdd!=null){FOKDD=FOKDD===t.dataset.fokdd?'':t.dataset.fokdd;rerender();if(FOKDD==='pick')setTimeout(()=>{const b=document.querySelector('[data-fokselv].on');if(b)b.scrollIntoView({block:'nearest'})},0);return}
 if(t.dataset.fokselv){FOKSELV=+t.dataset.fokselv;FOKDD='';rerender();return}
 if(t.dataset.fokwhov){const[id,v]=t.dataset.fokwhov.split(':');FWHO[+id]=v;FOKDD='';rerender()}},true);
// ===== 5.95 (Finn): Besuch, Schlaf und Kinder am Abend =====
// Wo gerade Besuch ist (Haus-ID → Gäste), aus den Zielen der Leute
let VISH={t:0,m:new Map()};
function visHouses(){const n=performance.now();if(n-VISH.t<700)return VISH.m;const m=new Map();for(const[id,a]of A){if(!a||typeof a.key!=='string')continue;const r=/^(?:v|kv)(\d+)/.exec(a.key);if(!r)continue;const hid=+r[1];if(!m.has(hid))m.set(hid,[]);m.get(hid).push(id)}VISH={t:n,m};return m}
// Solange Besuch da ist, gehen die Erwachsenen im Haus nicht schlafen (z. B. bei einer Geburtstagsfeier)
{const o=sleepSt;sleepSt=function(p,g){const r=o(p,g);try{if(r&&!p.kid&&!isTeen(p)&&Math.abs(g-gNow())<1){const h=g%24;if(h>=16&&h<23.6){const v=visHouses().get(p.home);if(v&&v.some(id=>{const q=S.p.find(x=>x.id===id);return q&&q.home!==p.home}))return null}}}catch(e){}return r}}
// Schläft schon ein Erwachsener im Haus, kommt kein Besuch mehr
const VPRE=/^(?:v|kv)(\d+)/;
function houseAsleep(hid,g){const ad=S.p.filter(q=>q.home===hid&&!q.kid&&!isTeen(q));if(!ad.length)return false;return ad.some(q=>{const a=A.get(q.id);if(a&&typeof a.key==='string'&&a.key!=='h'+hid)return false;const s=sleepSt(q,g);return s==='sleep'||s==='tobed'})}
{const o=targetOf;targetOf=function(p,g){let r=o(p,g);try{
 if(r&&typeof r.key==='string'){const m=VPRE.exec(r.key);if(m&&+m[1]!==p.home){const hid=+m[1],v=visHouses().get(hid),there=v&&v.includes(p.id);const a=A.get(p.id);const arrived=a&&a.key===r.key;if(!arrived&&houseAsleep(hid,g)){const hm=byId(p.home);if(hm&&hm.ent&&built(hm))r={key:'h'+hm.id,tile:hm.ent,hide:true}}}}
 // Kleine Kinder bleiben abends nicht allein zu Hause: Sind alle Erwachsenen des Haushalts woanders, kommt das Kind mit
 const h=g%24;if(p.kid&&ageFr(p,g)<CAREMAX&&!p.sick&&h>=16&&h<23.6&&r&&r.key==='h'+p.home){const hm=byId(p.home);if(hm&&DB(hm).kind==='house'){const ad=aptMem(hm,p.apt||0).filter(q=>!q.kid&&!isTeen(q)&&!q.sick);
  if(ad.length&&!ad.some(q=>{const aq=A.get(q.id);return!aq||aq.key==='h'+hm.id})){const ts=ad.map(q=>o(q,g));if(ts.every(t=>t&&t.key!=='h'+hm.id)){const t=ts.find(t=>t&&VPRE.test(t.key))||ts.find(t=>t&&t.hide)||ts[0];if(t)return t.hide?{key:t.key,tile:t.tile,hide:true,host:t.host}:{key:t.key,tile:t.tile,anim:'play',roam:t.roam||null,host:t.host}}}}}}catch(e){}return r}}
// Gastgeber kümmern sich um den Besuch: sitzen mit am Tisch oder in der Stube, manchmal kochen sie etwas
{const o=homeAct;homeAct=function(p,g){const r=o(p,g);try{if(p.kid||isTeen(p)||!r||['sleep','tobed','sick','klo','eat','cook'].includes(r.a))return r;const a=A.get(p.id);if(!a||a.key!=='h'+p.home)return r;
 const v=(visHouses().get(p.home)||[]).map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&q.home!==p.home);if(!v.length)return r;const EN=LANG==='en',h=g%24;
 if(h<18&&hsh(p.id*3+Math.floor(h*2),Math.floor(g/24))<.2)return{a:'cook',t:EN?'is cooking something for the guests':'kocht etwas für den Besuch'};
 const nm=[...new Set(v.filter(q=>!q.kid).map(q=>q.first))].slice(0,2);return{a:'sit',t:EN?`is chatting with ${nm.length?nm.join(' and '):'the visitors'}`:`unterhält sich mit ${nm.length?nm.join(' und '):'dem Besuch'}`}}catch(e){}return r}}
// ===== 5.95 (Finn): Feste Gewohnheiten für Fokusbewohner (dauerhaft eingestellt, ohne Frage) =====
// Jeden Tag macht die Person höchstens eine davon, wenn sie frei hat: mit den Kindern spielen, spazieren gehen, Freunde besuchen, Zeit zu zweit.
const HABS=[['kind','Mit den Kindern spielen','Play with the children'],['spazier','Spazieren gehen','Go for walks'],['freunde','Freunde besuchen','Visit friends'],['partner','Zeit zu zweit','Time as a couple']];
const habOK=(p,k)=>k==='kind'?fokHH(p).some(q=>q.kid&&ageOf(q)>=2&&q.fam===p.fam):k==='freunde'?p.friends.length>0:k==='partner'?!!p.partner:true;
const habOf=p=>{const F=fokS();F.hab=F.hab||{};return F.hab[p.id]||(F.hab[p.id]={})};
function habHtml(p){if(window.VISIT)return'';const H=habOf(p),EN=fokEN(),L=HABS.filter(([k])=>habOK(p,k));if(!L.length)return'';
 return`<p class="lt" style="margin:6px 0 2px">${EN?'Habits (whenever there is free time, no question needed):':'Gewohnheiten (wenn frei ist, ohne Nachfrage):'}</p><div class="row" style="flex-wrap:wrap;margin-top:2px">${L.map(([k,de,en])=>`<button class="btn ${H[k]?'':'light'} mini" data-fokhab="${p.id}:${k}">${H[k]?'✓ ':''}${EN?en:de}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokhab]');if(!t||window.VISIT)return;e.stopPropagation();const[id,k]=t.dataset.fokhab.split(':'),p=fokP(+id);if(!p)return;const H=habOf(p);H[k]=H[k]?0:1;save();rerender()},true);
