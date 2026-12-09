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
 h+=fokPickHtml();const nx=n<2?10:n<3?20:n<4?30:n<5?100:0;if(nx)h+=`<p class="lt">${EN?`Another place from ${nx} residents.`:`Ein weiterer Platz ab ${nx} Einwohnern.`}</p>`;
 if(F.log.length)h+=`<h3>${EN?'What happened':'Was passiert ist'}</h3>`+fokLogHtml(null,15);return h};
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokx]');if(!t)return;e.stopPropagation();const id=+t.dataset.fokx;if(FOKX.has(id))FOKX.delete(id);else FOKX.add(id);rerender()},true);

// Suche filtert das Ausklappmenü (nur die Suche öffnet die Tastatur)
document.addEventListener('input',e=>{if(e.target.id!=='fokQ')return;const q=e.target.value.trim().toLowerCase(),sel=$('fokSel');if(!sel)return;let first=null,n=0;for(const o of sel.options){if(!o.value)continue;const ok=!q||o.textContent.toLowerCase().includes(q);o.hidden=!ok;o.disabled=!ok;if(ok){n++;if(!first)first=o}}sel.value=n===1&&first?first.value:(q&&first?first.value:'')});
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
function habPlan(){const F=fokS(),EN=fokEN();for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid||p.sick)continue;const H=habOf(p),L=HABS.map(h=>h[0]).filter(k=>H[k]&&habOK(p,k));if(!L.length||F.out.some(O=>O.pids.includes(p.id))||rnd()>.65)continue;
  const k=L[(rnd()*L.length)|0];let pids=[p.id],loc=null,mode='free',act={t:'habit',k,pid:p.id};
  if(k==='kind'){const ks=fokHH(p).filter(q=>q.kid&&ageOf(q)>=2&&q.fam===p.fam&&!q.sick);if(!ks.length)continue;pids=[p.id,...ks.map(q=>q.id)];loc=fokYard(p)||(fokShop('spielplatz',p)?{b:fokShop('spielplatz',p).id}:null);mode='kid'}
  else if(k==='spazier')loc=rnd()<.5&&fokForest(p)||fokWalk(p);
  else if(k==='freunde'){const fr=p.friends.map(fokP).filter(q=>q&&!q.sick&&q.home);if(!fr.length)continue;fr.sort((a,b)=>fsOf(p,b)-fsOf(p,a));const q=fr[Math.min(fr.length-1,(rnd()*Math.min(3,fr.length))|0)],hb=byId(q.home);if(!hb)continue;loc={home:hb.id,host:[q.id]};act.rid=q.id;mode=true}
  else if(k==='partner'){const q=fokP(p.partner);if(!q||q.sick)continue;pids=[p.id,q.id];loc=rnd()<.5&&fokLake(p)||fokWalk(p);act.rid=q.id}
  if(!loc)continue;fokOuting(pids,loc,act,mode)}}
{const o=fokRun;fokRun=function(a){if(a.t!=='habit')return o(a);const p=fokP(a.pid);if(!p)return;const r=a.rid&&fokP(a.rid);p.sat=clamp(p.sat+3,0,100);if(r){r.sat=clamp(r.sat+3,0,100);if(a.k==='freunde')fokBump(p,r,6)}
 if(a.k==='kind')for(const q of fokHH(p))if(q.kid)q.sat=clamp(q.sat+3,0,100);
 const F=fokS(),EN=fokEN(),T={kind:EN?'played with the children':'hat mit den Kindern gespielt',spazier:EN?'went for a walk':'war spazieren',freunde:EN?`visited ${r?r.first:'friends'}`:`hat ${r?r.first:'Freunde'} besucht`,partner:EN?`spent time with ${r?r.first:'the partner'}`:`hat Zeit mit ${r?r.first:'dem Partner'} verbracht`}[a.k];
 F.log.unshift({g:fokGh(),s:`${p.first} ${T}.`,pid:p.id,o:r?[r.id]:[],q:1});if(F.log.length>60)F.log.length=60}}
{const o=fokDaily;fokDaily=function(){o();try{if(S.fok)habPlan()}catch(e){console.error(e)}}}
{const o=fokPersonHtml;fokPersonHtml=function(p){const h=o(p);if(!isFok(p))return h;const i=h.indexOf(`<h3>${fokEN()?'Friends':'Freunde'}</h3>`);const hb=habHtml(p);return i>=0?h.slice(0,i)+hb+h.slice(i):h+hb}}
// ===== 5.97 (Finn): Direkt etwas unternehmen, ohne Frage =====
// Mit wem (allein, Partner, Kind, Freund) und was. Haben alle gerade frei, geht es sofort los: Die Person holt ihre Begleitung ab und sie gehen zusammen hin.
// Sonst beim nächsten Zeitpunkt, an dem alle frei sind (heute oder morgen). Jede Unternehmung bringt etwas Zufriedenheit, mit Freunden auch Freundschaft. Höchstens 3 am Tag je Person.
habPlan=function(){};habHtml=function(){return''};
const FACT=[['spazier','Spaziergang','A walk','apf'],['wald','Waldspaziergang','A walk in the woods','apfk'],['see','An den See','To the lake','apfk'],['karten','Karten spielen (zu Hause)','Play cards (at home)','pf'],['abend','Gemütlicher Abend zu Hause','A cosy evening at home','p'],
 ['besuch','Besuchen','Visit','f'],['gasthaus','Ins Gasthaus','To the inn','pf'],['biergarten','In den Biergarten','To the beer garden','pf'],['tanz','Tanzen gehen','Go dancing','pf'],
 ['draussen','Draußen spielen','Play outside','k'],['drinnen','Drinnen spielen','Play indoors','k'],['spielplatz','Auf den Spielplatz','To the playground','k']];
const FWHO={};
function factLoc(k,p,q){const ho=byId(p.home);switch(k){case'spazier':return fokWalk(p);case'wald':return fokForest(p);case'see':return fokLake(p);case'draussen':return fokYard(p);
 case'karten':case'abend':case'drinnen':return ho?{home:ho.id,host:[p.id]}:null;case'besuch':{const hb=q&&byId(q.home);return hb?{home:hb.id,host:[q.id]}:null}
 case'gasthaus':{const b=fokShop('gasthaus',p)||fokShop('hafenschenke',p);return b?{b:b.id,hide:true}:null}case'biergarten':{if(SEA===0||SEA===3)return null;const b=fokShop('biergarten',p);return b?{b:b.id}:null}
 case'tanz':{const b=fokShop('tanzsaal',p);return b?{b:b.id,hide:true}:null}case'spielplatz':{const b=fokShop('spielplatz',p);return b?{b:b.id}:null}}return null}
function fokWhoList(p){const EN=fokEN(),L=[['a',EN?'Alone':'Allein']];const pt=p.partner&&fokP(p.partner);if(pt)L.push(['p'+pt.id,(EN?'Partner: ':'Partner: ')+pt.first]);
 for(const k of fokHH(p).filter(q=>q.kid&&ageOf(q)>=2&&q.fam===p.fam))L.push(['k'+k.id,(EN?'Child: ':'Kind: ')+k.first+' ('+ageOf(k)+')']);
 for(const q of p.friends.map(fokP).filter(Boolean).sort((a,b)=>fsOf(p,b)-fsOf(p,a)))L.push(['f'+q.id,(EN?'Friend: ':'Freund: ')+q.first+' · '+fsName(fsOf(p,q),q)]);return L}
const factN=p=>{const F=fokS(),D=fokDay();F.actN=F.actN||{};return F.actN[p.id+':'+D]||0};
function actHtml(p){if(window.VISIT||p.kid)return'';const EN=fokEN(),W=fokWhoList(p);let w=FWHO[p.id];if(!W.some(x=>x[0]===w))w=FWHO[p.id]=W.length>1?W[1][0]:'a';const t=w[0],q=t==='a'?null:fokP(+w.slice(1));
 const busy=fokS().out.find(O=>O.pids.includes(p.id)),n=factN(p),A=FACT.filter(a=>a[3].includes(t==='a'?'a':t)&&factLoc(a[0],p,q));
 let h=`<p class="lt" style="margin:8px 0 2px">${EN?'Do something now':'Jetzt etwas unternehmen'}${n>=3?(EN?' (enough for today)':' (für heute genug)'):''}:</p><div class="row" style="flex-wrap:wrap;margin-top:2px;align-items:center"><select data-fokwho="${p.id}" style="min-width:150px">${W.map(([v,l])=>`<option value="${v}"${v===w?' selected':''}>${esc(l)}</option>`).join('')}</select></div>`;
 if(busy)return h+`<p class="lt">${EN?'Already has something planned:':'Hat schon etwas vor:'} ${esc(fokPlanHtml(p.id).replace(/<[^>]+>/g,'').replace(/^[^:]*:\s*/,''))}</p>`;
 return h+`<div class="row" style="flex-wrap:wrap;margin-top:4px">${A.map(a=>`<button class="btn light mini" data-fokact="${p.id}:${a[0]}"${n>=3?' disabled':''}>${EN?a[2]:a[1]}</button>`).join('')||`<span class="lt">${EN?'Nothing possible right now.':'Gerade nichts möglich.'}</span>`}</div>`}
function fokActDo(p,k){const F=fokS(),EN=fokEN(),w=FWHO[p.id]||'a',t=w[0],q=t==='a'?null:fokP(+w.slice(1));if(factN(p)>=3)return;const loc=factLoc(k,p,q);if(!loc){toast(EN?'That is not possible here.':'Das geht hier gerade nicht.');return}
 const pids=[p.id,...(q?[q.id]:[])],len=['abend','karten','gasthaus','tanz'].includes(k)?2:1.6,g=fokGh();
 // sofort, wenn alle frei sind, sonst der nächste gemeinsame freie Zeitpunkt in den nächsten 36 Stunden
 let st=null;for(let dt=0;dt<=36;dt+=.5){if(fokFreeNow(pids,g+dt,len)){st=g+dt;break}}
 if(st==null){toast(EN?`${q?q.first+' and '+p.first+' have':p.first+' has'} no free time together in the next day and a half.`:`${q?p.first+' und '+q.first+' haben':p.first+' hat'} in den nächsten anderthalb Tagen keine gemeinsame freie Zeit.`);return}
 const s0=st===g?(g%24)+.02:st%24,day=Math.floor(st/24),A=FACT.find(a=>a[0]===k);F.out.push({pids:fokCareAt(pids,day*24+s0),loc,act:{t:'act',k,pid:p.id,rid:q?q.id:null,with:q&&t==='f'?q.id:null},day,s:s0,e:Math.min(23,s0+len)});
 F.actN=F.actN||{};F.actN[p.id+':'+fokDay()]=factN(p)+1;
 const when=st===g?(EN?'right now':'jetzt gleich'):fokWhen();toast(EN?`${p.first}${q?' and '+q.first:''}: ${A[2].toLowerCase()} (${when}).`:`${p.first}${q?' und '+q.first:''}: ${A[1]} (${when}).`);save();rerender()}
document.addEventListener('change',e=>{const t=e.target.closest('[data-fokwho]');if(!t)return;FWHO[+t.dataset.fokwho]=t.value;rerender()},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokact]');if(!t||window.VISIT)return;e.stopPropagation();const[id,k]=t.dataset.fokact.split(':'),p=fokP(+id);if(p)fokActDo(p,k)},true);
{const o=fokRun;fokRun=function(a){if(a.t!=='act')return o(a);const p=fokP(a.pid);if(!p)return;const q=a.rid&&fokP(a.rid),A=FACT.find(x=>x[0]===a.k),EN=fokEN(),v=['gasthaus','tanz','biergarten'].includes(a.k)?5:4;
 p.sat=clamp(p.sat+v,0,100);if(q){q.sat=clamp(q.sat+v+(q.kid?1:0),0,100);if(p.friends.includes(q.id))fokBump(p,q,8)}
 const F=fokS();F.log.unshift({g:fokGh(),s:`${A?(EN?A[2]:A[1]):''}: ${p.first}${q?(EN?' and ':' und ')+q.first:''} (+${v}).`,pid:p.id,o:q?[q.id]:[],q:1});if(F.log.length>60)F.log.length=60}}
