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
  if(ad.length&&!ad.some(q=>{const aq=A.get(q.id);return!aq||aq.key==='h'+hm.id||aq.key==='kl'+hm.id})){const ts=ad.map(q=>o(q,g));if(ts.every(t=>t&&t.key!=='h'+hm.id&&t.key!=='kl'+hm.id)){const t=ts.find(t=>t&&VPRE.test(t.key))||ts.find(t=>t&&t.hide)||ts[0];if(t)return t.hide?{key:t.key,tile:t.tile,hide:true,host:t.host}:{key:t.key,tile:t.tile,anim:'play',roam:t.roam||null,host:t.host}}}}}}catch(e){}return r}}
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
 let h=`<p class="lt" style="margin:8px 0 2px">${EN?'Do something now':'Jetzt etwas unternehmen'}${n>=3?(EN?' (enough for today)':' (für heute genug)'):''}:</p><div class="row" style="flex-wrap:wrap;margin-top:2px;align-items:center"><button class="btn light" data-fokdd="w${p.id}" style="min-width:170px;display:flex;justify-content:space-between;align-items:center;gap:10px"><span>${esc((W.find(x=>x[0]===w)||W[0])[1])}</span><span>${FOKDD==='w'+p.id?'▴':'▾'}</span></button></div>`+
  (FOKDD==='w'+p.id?`<div class="dd"><div class="ddh">${EN?'With whom?':'Mit wem?'}</div>${W.map(([v,l])=>`<button data-fokwhov="${p.id}:${v}" class="${v===w?'on':''}"><b>${esc(l)}</b></button>`).join('')}</div>`:'');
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
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokact]');if(!t||window.VISIT)return;e.stopPropagation();const[id,k]=t.dataset.fokact.split(':'),p=fokP(+id);if(p)fokActDo(p,k)},true);
{const o=fokRun;fokRun=function(a){if(a.t!=='act')return o(a);const p=fokP(a.pid);if(!p)return;const q=a.rid&&fokP(a.rid),A=FACT.find(x=>x[0]===a.k),EN=fokEN(),v=['gasthaus','tanz','biergarten'].includes(a.k)?5:4;
 p.sat=clamp(p.sat+v,0,100);if(q){q.sat=clamp(q.sat+v+(q.kid?1:0),0,100);if(p.friends.includes(q.id))fokBump(p,q,8)}
 const F=fokS();F.log.unshift({g:fokGh(),s:`${A?(EN?A[2]:A[1]):''}: ${p.first}${q?(EN?' and ':' und ')+q.first:''} (+${v}).`,pid:p.id,o:q?[q.id]:[],q:1});if(F.log.length>60)F.log.length=60}}
// Im Fokus-Kasten und im Reiter auf der Karte anzeigen
{const o=fokPersonHtml;fokPersonHtml=function(p){const h=o(p);if(!isFok(p))return h;const i=h.indexOf(`<h3>${fokEN()?'Friends':'Freunde'}</h3>`),ah=actHtml(p);return i>=0?h.slice(0,i)+ah+h.slice(i):h+ah}}
// ===== 5.99 (Finn): Erst treffen, dann zusammen los =====
// Geht es zu mehreren aus dem Haus (Spaziergang, Wald, See, Spielplatz, Gasthaus …), holt die Person ihre Begleitung zuerst dort ab, wo diese gerade ist,
// etwa an der Haustür oder vor dem Haus des Freundes. Erst wenn alle beisammen sind, gehen sie gemeinsam los. Kommt nach gut einer Stunde niemand, geht es trotzdem los.
function fokMeetLoc(O){const lead=O.act&&O.act.pid&&O.pids.includes(O.act.pid)?O.act.pid:O.pids[0],tid=O.act&&O.act.rid&&O.pids.includes(O.act.rid)?O.act.rid:O.pids.find(id=>id!==lead);
 const a=tid!=null&&A.get(tid);if(!a||!a.goal||!a.goal.tile)return null;const t=a.goal.tile,c=[t[0]+.5,t[1]+.5];let pt=c;
 if(!a.hide&&!a.path.length&&Math.hypot(a.x-c[0],a.y-c[1])<4){const X=Math.floor(a.x),Y=Math.floor(a.y);if(inMap(X,Y)&&!(typeof yardAt==='function'&&yardAt(ix(X,Y)))&&!OCC[ix(X,Y)])pt=[a.x,a.y]}
 return{tile:[t[0],t[1]],pt,lead,tid}}
const fokMeetOK=(O,M)=>O.pids.every(id=>{const q=fokP(id);if(!q||q.sick)return true;const a=A.get(id);return a&&!a.hide&&!a.path.length&&Math.hypot(a.x-M.pt[0],a.y-M.pt[1])<1.7});
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(!S.fok||!S.fok.out.length||!r||typeof r.key!=='string'||!/^f[ow]\d/.test(r.key))return r;const day=Math.floor(g/24),h=g%24;
 const O=S.fok.out.find(O=>O.day===day&&h>=O.s&&h<O.e&&O.pids.includes(p.id));if(!O||O.met||O.pids.length<2||!O.loc||!(O.loc.b||O.loc.tile))return r;
 if(h>=O.s+1.2){O.met=1;return r}if(Math.abs(g-fokGh())>.05||!A.size)return r;
 if(!O.mt){O.mt=fokMeetLoc(O);if(!O.mt){O.met=1;return r}}const M=O.mt;
 if(fokMeetOK(O,M)){O.met=1;O.e=Math.min(21.4,O.e+Math.max(0,h-O.s));return r}
 const k=O.pids.indexOf(p.id),wait=p.id===M.tid;let off=wait?[0,0]:[Math.cos(k*2.1)*.5,Math.sin(k*2.1)*.35];{const X=Math.floor(M.pt[0]+off[0]),Y=Math.floor(M.pt[1]+off[1]),i=inMap(X,Y)?ix(X,Y):-1;if(i<0||OCC[i]&&!PLZ[i]||TREE[i]||TT[i]&&!BRIDGE[i]||ELEV[i]||typeof yardAt==='function'&&yardAt(i))off=[0,0]}
 return{key:'fm'+Math.round(O.s*100)+'_'+M.tile[0]+'_'+M.tile[1],tile:M.tile,anim:'chat',roam:[[M.pt[0]+off[0],M.pt[1]+off[1]]],exact:1,meet:1}}catch(e){}return r}}
// Unterwegs beieinander bleiben (Finn): Die Begleitung geht neben der Person her, nicht auf demselben Fleck. Fällt jemand zurück, wartet die Person kurz.
function fokGroups(g){const day=Math.floor(g/24),h=g%24,G=[];if(!S.fok||!S.fok.out.length)return G;for(const O of S.fok.out){if(O.day!==day||h<O.s||h>=O.e||O.pids.length<2||!O.loc||!(O.loc.b||O.loc.tile))continue;if(!O.met&&h<O.s+1.2)continue;
  const lead=O.act&&O.act.pid&&O.pids.includes(O.act.pid)?O.act.pid:O.pids[0];G.push([lead,O.pids.filter(id=>id!==lead)])}return G}
const fokTileOK=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y);if(!inMap(X,Y))return false;const i=ix(X,Y);return!(OCC[i]&&!PLZ[i])&&!TREE[i]&&!(TT[i]&&!BRIDGE[i])&&!ELEV[i]&&!(typeof yardAt==='function'&&yardAt(i))};
const FOKGO=new Set();
{const o=updAgents;updAgents=function(dt,g){const G=fokGroups(g),keep=[];{const ids=new Set(G.flatMap(x=>x[1]));for(const a of[...FOKGO])if(![...ids].some(id=>A.get(id)===a)){if(a.o0!=null){a.o=a.o0;a.o0=null}FOKGO.delete(a)}}for(const[l]of G){const L=A.get(l);if(L)keep.push([L,L.x,L.y])}o(dt,g);
 try{for(const[l,fs]of G){const L=A.get(l);if(!L||L.hide)continue;const pv=keep.find(k=>k[0]===L);let far=false;
   const mx=pv?L.x-pv[1]:0,my=pv?L.y-pv[2]:0,mv=Math.hypot(mx,my);if(mv>1e-4){L.fdx=mx/mv;L.fdy=my/mv}const dx=L.fdx||1,dy=L.fdy||0;
   fs.forEach((id,k)=>{const a=A.get(id);if(!a||a.hide||a.key!==L.key)return;const d=Math.hypot(a.x-L.x,a.y-L.y);if(d>1.5)far=true;
    // Auf dem Weg: eine eigene Spur neben der Person statt genau dahinter
    if(a.o0==null)a.o0=a.o;a.o=clamp((L.o||0)+(k%2?-.6:.6)*(1+Math.floor(k/2)*.5),-.9,.9);FOKGO.add(a);if(a.path.length)return;
    // seitlich neben der Person, ein Stück dahinter; abwechselnd links und rechts
    const sd=k%2?-1:1,r=.42+.18*Math.floor(k/2);let tx=L.x-dy*sd*r-dx*.15,ty=L.y+dx*sd*r-dy*.15;if(!fokTileOK(tx,ty)){tx=L.x-dx*.45;ty=L.y-dy*.45;if(!fokTileOK(tx,ty)){tx=L.x;ty=L.y}}
    const dd=Math.hypot(tx-a.x,ty-a.y);a.rt=Math.max(a.rt||0,.4);
    if(d>2.6){if(!a.rp||!a.fpT||performance.now()-a.fpT>700){a.fpT=performance.now();const pp=roamPath([Math.floor(a.x),Math.floor(a.y)],[Math.floor(L.x),Math.floor(L.y)]);if(pp)a.rp=[...pp.map(q=>[q[0]+.5,q[1]+.5]),[tx,ty]]}}
    else if(dd>.25)a.rp=[[tx,ty]];else if(a.rp&&a.rp.length===1)a.rp=null;
    if(!a.rp&&L.anim)a.anim=L.anim});
   // Fällt jemand zurück, bleibt die Person stehen, bis alle wieder da sind
   if(far&&pv&&!L.path.length){L.x=pv[1];L.y=pv[2];L.mv=false}}}catch(e){}}
// 6.00 (Finn): Kinder, die mit einem Erwachsenen aus dem Haushalt unterwegs sind, bleiben in seiner Nähe (etwas Abstand ist in Ordnung)
{const o=updAgents;updAgents=function(dt,g){o(dt,g);try{const now=performance.now();for(const p of S.p){if(!p.kid||ageOf(p)>=12)continue;const a=A.get(p.id);if(!a||a.hide||a.path.length||!a.key||/^(h|play|y|pl|hp|kg|kl|s$|eg)/.test(String(a.key)))continue; // 6.78: kl = Klogang, da geht jeder allein
  let G=null,bd=1e9;for(const q of S.p){if(q.kid||q.home!==p.home)continue;const b=A.get(q.id);if(!b||b.hide||b.key!==a.key)continue;const d=Math.hypot(b.x-a.x,b.y-a.y);if(d<bd){bd=d;G=b}}if(!G)continue;
  const fin=a.rp&&a.rp.length?a.rp[a.rp.length-1]:[a.x,a.y];if(Math.hypot(fin[0]-G.x,fin[1]-G.y)<=1.6)continue;if(a.kpT&&now-a.kpT<600)continue;a.kpT=now;
  let tx=G.x+(hsh(p.id,Math.floor(now/4000))-.5)*1.4,ty=G.y+(hsh(p.id+7,Math.floor(now/4000))-.5)*1.4;if(!fokTileOK(tx,ty)){tx=G.x;ty=G.y}
  if(bd>2.4){const pp=roamPath([Math.floor(a.x),Math.floor(a.y)],[Math.floor(tx),Math.floor(ty)]);a.rp=pp?[...pp.map(q=>[q[0]+.5,q[1]+.5]),[tx,ty]]:[[tx,ty]]}else a.rp=[[tx,ty]];a.anim=null}}catch(e){}}}}
// ===== 6.01 (Finn): Leben im Kindergarten =====
// Die Kinder teilen sich auf (malen, Bauklötze, Ringelreihen, Puppen, Ball rollen), essen mittags am Tisch und schlafen danach auf Matten aus dem Schrank.
// Die Kindergärtnerin ist sichtbar unterwegs: kocht (in der Küche), deckt den Tisch, liest vor, räumt auf, legt die Matten aus und wacht über den Schlaf.
const KGW=[[1.15,4.2,'chat',8,['liest den Kindern vor','reads to the children']],[3.6,4.4,'chat',6,['schaut beim Bauen zu','watches the block building']],[.85,1.4,'serve',5,['räumt das Regal auf','tidies the shelf']],[5.9,4.3,'chat',6,['spielt Ringelreihen mit','joins the ring game']],[8.6,4.7,'chat',5,['hilft beim Puppenspiel','helps with the dolls']],[4.6,1.0,'serve',5,['räumt den Tisch auf','clears the table']]];
const KGMAT=[...Array(10)].map((_,k)=>[2.75+(k%5)*.95,4.8+Math.floor(k/5)*1.15]),KGMS=.016;
function kgPhase(hr,dow){if(dow>=5)return'play';if(hr>=12&&hr<12.75)return'meal';if(hr>=12.75&&hr<14.25)return'nap';if(hr>=11.8&&hr<12)return'set';if(hr>=10.6&&hr<11.8)return'cook';return'play'}
function kgMatN(hr){return hr<12.75||hr>=14.25?0:Math.min(10,Math.floor((hr-12.75)/KGMS)+1)}
function kgTeacher(hr,dow,T,gi){const ph=kgPhase(hr,dow),EN=LANG==='en',L=(d,e)=>EN?e:d,walk=T*9;
 if(ph==='cook')return gi?{x:4.0,y:1.05,an:'serve',txt:L('räumt den Tisch auf','clears the table')}:{kit:true,txt:L('kocht das Mittagessen','cooks lunch')};
 if(ph==='set'){const f=(T/7)%2,u=f<1?f:2-f;return{x:2+u*5,y:1.0,an:null,mv:true,ph:walk,txt:L('deckt den Tisch','sets the table')}}
 if(ph==='meal')return{x:1.15,y:2.55,an:'sit',txt:L('isst mit den Kindern','eats with the children')};
 if(ph==='nap'){const q=(hr-12.75)/KGMS;if(q<10){const m=KGMAT[Math.min(9,Math.floor(q))],f=q%1,src=[8.0,5.2],u=f<.5?f*2:2-f*2;return{x:src[0]+(m[0]-src[0])*u,y:src[1]+(m[1]-src[1])*u,an:null,mv:true,ph:walk,txt:L('legt die Matten aus','lays out the mats')}}
  if(hr>=14.1)return{x:7.9,y:4.9+Math.sin(T*.8)*.6,an:null,mv:true,ph:walk,txt:L('räumt die Matten weg','puts the mats away')};
  return{x:1.25,y:3.95,an:'sit',txt:L('wacht über den Mittagsschlaf','watches over the nap')}}
 {const w=roundWalk(KGW.map(k=>[k[0],k[1],k[3]]),KGOBS,T+gi*17,.9),k=KGW[w.i];if(!w.mv)return{x:w.x,y:w.y,an:k[2],txt:L(...k[4])};return{x:w.x,y:w.y,an:null,mv:true,ph:walk,txt:L('passt auf die Kinder auf','looks after the children')}}
 return{x:1.3,y:3.9,an:'chat',txt:L('passt auf die Kinder auf','looks after the children')}}
const KGACTS=[['draw',6],['blocks',4],['ring',6],['dolls',3],['roll',2]],KGTXT={draw:['malt im Kindergarten am Tisch','is drawing at the table at kindergarten'],blocks:['baut im Kindergarten mit Bauklötzen','builds with blocks at kindergarten'],ring:['spielt im Kindergarten Ringelreihen','plays ring-a-roses at kindergarten'],dolls:['spielt im Kindergarten mit Puppen','plays with dolls at kindergarten'],roll:['rollt im Kindergarten einen Ball hin und her','rolls a ball back and forth at kindergarten']};
function kgAssign(kids,hr){const blk=Math.floor(hr*1.5),cnt={},out=new Map(),cap=n=>KGACTS.find(x=>x[0]===n)[1];
 for(const p of[...kids].sort((a,b)=>a.id-b.id)){const ord=KGACTS.map((a,k)=>[a[0],hsh(p.id*13+blk,k+1)]).sort((x,y)=>x[1]-y[1]);for(const[n]of ord)if((cnt[n]||0)<cap(n)){cnt[n]=(cnt[n]||0)+1;out.set(p.id,n);break}}
 // Ringelreihen erst ab drei Kindern, Ball rollen genau zu zweit
 const fix=(n,min)=>{if(!cnt[n]||cnt[n]>=min)return;for(const[id,v]of[...out])if(v===n){const alt=['blocks','draw','dolls'].find(a=>(cnt[a]||0)<cap(a))||'draw';out.set(id,alt);cnt[alt]=(cnt[alt]||0)+1;cnt[n]--}};fix('ring',3);fix('roll',2);return out}
function kgKidsHere(b,G){return G?G.kids.filter(p=>{const a=A.get(p.id);return a&&a.hide&&!a.path.length&&a.key==='kg'+b.id}):[]}
function kgGroupOf(b,p){return careGroups(b).find(G=>G&&G.kids.includes(p))}
{const o=doingOf;doingOf=function(p){const r=o(p);try{const a=A.get(p.id);if(!a)return r;const k=String(a.key||''),g=gNow(),hr=g%24,dow=Math.floor(g/24)%7,EN=LANG==='en';
 if(k.startsWith('kg')){const b=byId(+k.slice(2));if(!b||b.type!=='kindergarten')return r;const ph=kgPhase(hr,dow),G=kgGroupOf(b,p),ks=kgKidsHere(b,G).sort((x,y)=>x.id-y.id);
  if(ph==='meal')return EN?'is having lunch at kindergarten':'isst im Kindergarten zu Mittag';
  if(ph==='nap'){const i=Math.max(0,ks.indexOf(p));return i<kgMatN(hr)?(EN?'is napping at kindergarten':'hält im Kindergarten Mittagsschlaf'):(EN?'waits for a mat at kindergarten':'wartet im Kindergarten auf eine Matte')}
  const m=kgAssign(ks,hr).get(p.id);return m?KGTXT[m][EN?1:0]:r}
 if(k[0]==='w'&&a.hide){const b=byId(+k.slice(1));if(b&&b.type==='kindergarten'){const gi=careGroups(b).findIndex(G=>G&&G.t===p);if(gi>=0)return kgTeacher(hr,dow,performance.now()/1000,gi).txt}}}catch(e){}return r}}
function kgRoomDraw(c,R,u,b,t,add,hr,dow,seats,ppl,tch,gi,Tb){const ph=kgPhase(hr,dow),T=performance.now()/1000,TAU=6.2832;let cnt=0;
 // 6.39 (Finn): Wer vor dem langen Tisch steht (vor der Längsseite oder rechts neben der Stirnseite), wird nach dem Tisch gezeichnet; der Tisch hat die Tiefe x1+y1
 const put=(p,x,y,an,mv,pph,hint,dz)=>{const q=R(x,y,0);RHIT.push({p,x:q[0],y:q[1]-u});if(dz==null&&Tb&&((y>Tb.y1-.05&&x>Tb.x0-.6&&x<Tb.x1+.6)||(x>Tb.x1-.05&&y>Tb.y0-.6&&y<Tb.y1+.6)))dz=Tb.x1+Tb.y1+.2+x*.001;add(dz!=null?dz:x+y,()=>{PLAYHINT.v=hint||null;try{person(c,p,q[0],q[1],u/13*(p.kid?.85:1),an,t,!!mv,pph||0,true)}finally{PLAYHINT.v=null}});cnt++};
 const kids=[...ppl].sort((a,b2)=>a.id-b2.id);
 if(ph==='meal')kids.slice(0,seats.length).forEach((p,i)=>{const s=seats[i];put(p,s[0],s[1],s[2]?'sitb':'sit',0,0,null,s[3])});
 else if(ph==='nap'){const mn=kgMatN(hr);
  for(let k=0;k<mn;k++){const m=KGMAT[k];add(1.05+k*.001,()=>pf(c,[R(m[0]-.4,m[1]-.27,.03),R(m[0]+.4,m[1]-.27,.03),R(m[0]+.4,m[1]+.27,.03),R(m[0]-.4,m[1]+.27,.03)],['#9ec3d8','#b8d4a0','#e8c9a8'][k%3]))}
  kids.forEach((p,i)=>{if(i<mn&&i<KGMAT.length){const m=KGMAT[i],hq=R(m[0]-.24,m[1],.12);RHIT.push({p,x:hq[0],y:hq[1]-u*.2});cnt++;
    add(1.1+i*.001,()=>{box(c,R,m[0]-.12,m[1]-.2,m[0]+.36,m[1]+.2,.03,.13,mix(p.look.c,'#ffffff',.35),mix(p.look.c,'#ffffff',.2),mix(p.look.c,'#000000',.15));const hd=R(m[0]-.24,m[1],.16);el(c,hd[0],hd[1],u*.12,u*.11,'#f2c9a5');c.beginPath();c.ellipse(hd[0],hd[1]-u*.04,u*.13,u*.07,0,Math.PI,0);c.fillStyle=p.look.h;c.fill();
     c.font=`600 ${u*.28}px Fredoka`;c.fillStyle='rgba(255,255,255,.85)';const f=(t*.35+i*.23)%1;c.globalAlpha=1-f;c.fillText('z',hd[0]+u*.2+f*u*.3,hd[1]-u*.3-f*u*.6);c.globalAlpha=1})}
   else{const s=seats[i%seats.length];put(p,s[0],s[1],s[2]?'sitb':'sit',0,0,null,s[3])}})}
 else{const as=kgAssign(kids,hr),grp={};for(const p of kids){const n=as.get(p.id)||'draw';(grp[n]=grp[n]||[]).push(p)}
  (grp.draw||[]).forEach((p,j)=>{const s=seats[j%seats.length];put(p,s[0],s[1],s[2]?'sitb':'sit',0,0,null,s[3]);const py=s[2]?Tb.y1-.28:Tb.y0+.28,col=['#d9473e','#3f6596','#5f9f46','#e8b84a'][(p.id+j)%4];
   add(Tb.x1+Tb.y1+.01,()=>{pf(c,[R(s[0]-.2,py-.13,Tb.h+.11),R(s[0]+.2,py-.13,Tb.h+.11),R(s[0]+.2,py+.13,Tb.h+.11),R(s[0]-.2,py+.13,Tb.h+.11)],'#fbfdff');const a0=R(s[0]-.1,py,Tb.h+.12),a1=R(s[0]+.08+Math.sin(T*3+j)*.05,py+Math.cos(T*2.3+j)*.06,Tb.h+.12);ln(c,a0,a1,col,LW*1.2)})});
  const bl=grp.blocks||[];if(bl.length){const cx=3.6,cy=5.4,n=1+Math.floor((T%27)/3);add(cx+cy,()=>{for(let k=0;k<n;k++){const z=k*.12,dx=(k%2)*.04;{const cl=['#d9473e','#3f6596','#e8b84a','#5f9f46'][k%4];box(c,R,cx-.1+dx,cy-.1,cx+.1+dx,cy+.1,z,z+.12,cl,mix(cl,'#000000',.15),mix(cl,'#000000',.3))}}});bl.forEach((p,j)=>{const a=j*TAU/bl.length+.6;put(p,cx+Math.cos(a)*.62,cy+Math.sin(a)*.52,'play',0,0,'kg:blocks')})}
  const rg=grp.ring||[];rg.forEach((p,j)=>{const a=T*.45+j*TAU/rg.length;put(p,5.9+Math.cos(a)*.8,5.35+Math.sin(a)*.65,'play',1,T*7+j,'kg:ring')});
  (grp.dolls||[]).forEach((p,j)=>put(p,[7.5,8.3,7.95][j%3],[4.3,4.05,4.85][j%3],'play',0,0,'toy:B'));
  const rl=grp.roll||[];if(rl.length===2){const A0=[1.15,5.0],A1=[1.85,6.4];put(rl[0],A0[0],A0[1],'play',0,0,'kg:roll');put(rl[1],A1[0],A1[1],'play',0,0,'kg:roll');const f=(T/1.8)%2,w=f<1?f:2-f,bx=A0[0]+.15+(A1[0]-A0[0]-.3)*w,by=A0[1]+.25+(A1[1]-A0[1]-.5)*w;add(bx+by,()=>{const q=R(bx,by,.1);el(c,q[0],q[1],u*.1,u*.1,'#d9473e')})}}
 if(tch){const tp=kgTeacher(hr,dow,T,gi);if(!tp.kit)put(tch,tp.x,tp.y,tp.an,tp.mv,tp.ph)}
 return cnt}
// Wer in einer Werkstatt arbeitet, wechselt zwischen zwei Arbeitsplätzen hin und her, statt nur auf der Stelle zu stehen
// 6.40 (Finn: Leute liefen durch Möbel): Wege zwischen zwei Plätzen gehen um die Möbel des Raums herum (ROBST aus room.js, roomRoute)
const wRoute=(a,b)=>typeof ROBST!=='undefined'&&ROBST.length&&RWALKON?roomRoute([a[0],a[1]],[b[0],b[1]],ROBST):[[a[0],a[1]],[b[0],b[1]]];
function workerWalk(i,t,spots,id){if(!spots||spots.length<2)return null;const a=spots[i%spots.length],b=spots[(i+1+id%3)%spots.length];if(a===b)return null;const P=16+(id%5)*2,f=((t+id*3.7)%P)/P;
 if(f<.42)return[a[0],a[1],false];if(f<.5){const u=(f-.42)/.08,W=wRoute(a,b),q=polyAt(W,polyLen(W)*u);return[q[0],q[1],true]}if(f<.92)return[b[0],b[1],false];const u=(f-.92)/.08,W=wRoute(b,a),q=polyAt(W,polyLen(W)*u);return[q[0],q[1],true]}
// ===== 6.04: Grundstücke =====
// Welche Felder zu einem Garten oder Hof gehören (Hausgarten, Hof von Kindergarten und Schule, Gartendinge); andere Betriebe arbeiten dort nicht
let PLOTC={k:'',s:new Map()};
function plotSet(){const k=netVer+':'+S.b.length+':'+(typeof YVER!=='undefined'?YVER:'');if(PLOTC.k===k)return PLOTC.s;const s=new Map();
 for(const o of S.b){try{const d=DB(o);if(d.kind==='house'&&o.ent){for(const i of fenceTiles(o).tiles)s.set(i,o.id)}else if(isCare(o)){for(const i of hofTiles(o))s.set(i,o.id)}for(const y of o.yard||[])if(inMap(y.x,y.y))s.set(ix(y.x,y.y),o.id)}catch(e){}}PLOTC={k,s};return s}
// ===== 6.04 (Finn): Gasthaus innen =====
// Gäste holen sich ab und zu an der Theke etwas zu trinken; die Wirtin geht hinter der Theke dorthin; in den beiden Gästekammern sieht man die Wanderer.
const INNP=38,INNSLOT=[1.8,3.0];
function innBar(p,t,seat){if(hsh(p.id,3)>.6)return null;const f=((t+hsh(p.id,7)*INNP)%INNP)/INNP,sl=[2.05,INNSLOT[p.id%2]];
 const P=typeof roomRoute==='function'?roomRoute([seat[0],seat[1]],sl,INNOBS):[seat,sl],L=polyLen(P);
 if(f<.1){const q=polyAt(P,L*f/.1);return[q[0],q[1],true]}if(f<.22)return[sl[0],sl[1],false];if(f<.32){const q=polyAt(P,L*(1-(f-.22)/.1));return[q[0],q[1],true]}return null}
const INNOBS=GT.map(([x,y])=>[x-.45,y-.36,x+.45,y+.5]);
const INNK=new Map();
function innKeeper(b,t,guests){let ty=null;for(const p of guests){if(hsh(p.id,3)>.6)continue;const f=((t+hsh(p.id,7)*INNP)%INNP)/INNP;if(f>=.06&&f<.24){ty=INNSLOT[p.id%2];break}}
 if(ty==null)ty=2.4+Math.sin(t*.13)*1.3;const st=INNK.get(b.id)||{y:ty,t};const dt=Math.min(.2,Math.max(0,t-st.t)),d=ty-st.y,stp=Math.min(Math.abs(d),dt*.9);st.y+=Math.sign(d)*stp;st.t=t;INNK.set(b.id,st);return[.78,st.y,stp>1e-4]}
function innGuests(b,g){const L=(S.wand||[]).filter(w=>w.inn===b.id&&g>=w.arr&&g<w.dep).sort((a,c)=>a.id-c.id);
 // 6.89: Jeder behält seine Kammer (w.rm), auch wenn der andere Gast abreist
 for(const w of L)if(w.rm==null||L.some(o=>o!==w&&o.id<w.id&&o.rm===w.rm))w.rm=[0,1].find(r=>!L.some(o=>o!==w&&o.rm===r));return L}
function innStube(b,g){return innGuests(b,g).filter(w=>{const s=wandState(w,g);return s&&s.in==='inn'&&s.where==='stube'})}
// In der Gaststube sitzen Wanderer beim Frühstück, mittags, bei schlechtem Wetter und abends
function innEvening(c,R,u,b,t,add,hr,SEATS,used){if(!SEATS)return;const ws=innStube(b,gNow());
 // 6.89: fester Platz je Gast, von hinten her, damit die Bewohner (vorn in der Liste) niemanden verdrängen
 const st=new Set(ws),G=innGuests(b,gNow()).map(w=>{const s=wandState(w,gNow());w.p.wtxt=wandTxt(w);return{id:w.id,p:w.p,wh:st.has(w)?'stube':s&&s.in==='inn'?s.where:'out',rv:'gk'+((w.rm||0)+1),zt:[w.rm?8.1:2.9,.35]}});
 const Z=gastStube(c,R,u,b,t,add,G,[],SEATS.slice(0,20).map((s,i)=>[s[0],s[1],i%4===3?'sitb':'sit']),{ord:[18,16,14,12,10,8,17,13,9,6,4,2,0,5,1,19,15,11,7,3],busy:[...Array(Math.min(20,used)).keys()]});
 for(const z of Z.m.values())if(z.st==='da'&&z.q[2]==='sitb')ROCC.add(Math.round(z.q[0]*10)+','+Math.round(z.q[1]*10))}
// Gästekammer: Bett, Waschtisch mit Krug, Stuhl, Kleiderhaken
function innRoom(c,R,u,b,t,add,L,k,hr){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),w=innGuests(b,gNow()).find(w=>w.rm===k)||null,ws=w&&wandState(w,gNow()),wh=ws&&ws.in==='inn'?ws.where:'out',away=w&&wh!=='room'&&wh!=='bed',P=w&&w.p;if(w)P.wtxt=wandTxt(w);const sleep=gastZimmer(c,R,u,b,t,add,w&&{id:w.id,p:P,wh},[2.9-k*.05,3.7],[3.1,2.37,'sit',.01],[1.55,1.7,null]);if(sleep){const q=R(.72,1.2,.6);RHIT.push({p:P,x:q[0],y:q[1]})}
 add(.5,()=>pf(c,[R(1.7,1.5,.01),R(3.7,1.5,.01),R(3.7,3.2,.01),R(1.7,3.2,.01)],'#9a3e3a'));
 // Kleiderhaken an der Rückwand, mit Mantel wenn jemand da ist
 if(!(PLANO&&PLANO.partB))add(0,()=>{ln(c,R(3.7,0,1.75),R(4.6,0,1.75),'#6a4126',LW*1.6);for(let j=0;j<3;j++){const q=R(3.85+j*.3,0,1.75);el(c,q[0],q[1]+u*.04,u*.04,u*.04,'#3a3640',false)}if(w&&!away){const q=R(3.85,0,1.65);el(c,q[0],q[1]+u*.25,u*.12,u*.28,P.look.c)}});
 // Bett an der linken Wand, Kopfende hinten
 add(1.2,()=>{B(.2,.3,1.25,2.4,0,.38,'#a87a4e','#8a5a36','#6a4126');B(.2,.3,1.25,.4,.38,.95,'#8a5a36','#8a5a36','#6a4126');B(.28,.4,1.18,2.35,.38,.5,'#f4ecd8','#e2d6bc','#c9bca0');const pw=R(.72,.68,.55);el(c,pw[0],pw[1],u*.26,u*.12,'#fbfdff');
  if(sleep){const hd=R(.72,.74,.64);el(c,hd[0],hd[1],u*.19,u*.17,'#f2c9a5');c.beginPath();c.ellipse(hd[0],hd[1]-u*.06,u*.2,u*.11,0,Math.PI,0);c.fillStyle=P.look.r||P.look.h||'#5a3424';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();B(.3,1.0,1.16,2.3,.5,.64,mix(P.look.c,'#ffffff',.4),mix(P.look.c,'#ffffff',.25),mix(P.look.c,'#000000',.1));
   c.font=`600 ${u*.34}px Fredoka`;c.fillStyle='rgba(255,255,255,.9)';const f=(t*.35)%1;c.globalAlpha=1-f;c.fillText('z',hd[0]+u*.25+f*u*.3,hd[1]-u*.35-f*u*.6);c.globalAlpha=1}
  else B(.3,1.0,1.16,2.3,.5,.6,'#b8433a','#a83a32','#8a2a26')});
 // Waschtisch mit Schüssel und Krug
 add(4.2,()=>{for(const[a,bb]of[[3.6,.85],[4.5,.85],[4.5,.4]])ln(c,R(a,bb,0),R(a,bb,.8),OUT,LW*1.6);B(3.5,.35,4.6,.9,.8,.88,'#a87a4e','#8a5a36','#6a4126');const bw=R(3.85,.6,.88);c.beginPath();c.ellipse(bw[0],bw[1]-u*.08,u*.24,u*.1,0,0,Math.PI);c.lineTo(bw[0]-u*.24,bw[1]-u*.08);c.fillStyle='#f4f6fa';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,bw[0],bw[1]-u*.08,u*.24,u*.1,'#fbfdff');el(c,bw[0],bw[1]-u*.07,u*.17,u*.065,'#bcd6e8',false);ln(c,[bw[0]-u*.22,bw[1]-u*.04],[bw[0]+u*.22,bw[1]-u*.04],'#6a8ab0',LW*.7);
  const j=R(4.3,.6,.88);c.strokeStyle=OUT;c.lineWidth=LW*1.8;c.beginPath();c.arc(j[0]+u*.1,j[1]-u*.16,u*.07,-1.4,1.4);c.stroke();c.strokeStyle='#fbfdff';c.lineWidth=LW*.8;c.stroke();cyl(c,j[0],j[1],u*.09,u*.26,'#fbfdff','#e2e8f0');pf(c,[[j[0]-u*.07,j[1]-u*.26],[j[0]-u*.17,j[1]-u*.31],[j[0]-u*.05,j[1]-u*.22]],'#fbfdff');ln(c,[j[0]-u*.09,j[1]-u*.12],[j[0]+u*.09,j[1]-u*.12],'#6a8ab0',LW*.7)});
 // 6.57: Truhe am Fußende des Betts
 add(1.15+2.95,()=>{B(.3,2.5,1.15,2.95,0,.32,'#8a5a36','#7a4b2e','#5a3424');B(.28,2.48,1.17,2.97,.32,.44,'#9a6a40','#8a5a36','#6a4126');for(const x of[.5,.95])ln(c,R(x,2.95,0),R(x,2.97,.44),'#3a3640',LW*1.4);const lk=R(.72,2.96,.3);pf(c,[[lk[0]-u*.04,lk[1]-u*.05],[lk[0]+u*.04,lk[1]-u*.05],[lk[0]+u*.04,lk[1]+u*.04],[lk[0]-u*.04,lk[1]+u*.04]],'#c9a54a')});
 // Tischchen mit Kerze, davor ein Hocker
 const tx=3.1,ty=1.75,cx=3.1,cy=2.35;add(tx+ty,()=>{for(const[a,bb]of[[tx-.3,ty+.25],[tx+.3,ty+.25],[tx+.3,ty-.25]])ln(c,R(a,bb,0),R(a,bb,.72),OUT,LW*1.6);B(tx-.35,ty-.3,tx+.35,ty+.3,.72,.8,'#a87a4e','#8a5a36','#6a4126');const q=R(tx+.12,ty-.08,.8);cyl(c,q[0],q[1],u*.05,u*.16,'#fbf3dc','#e8dcc0');el(c,q[0],q[1]-u*.22,u*.04,u*.06,'#ffd27a',false);if(w){const bk=R(tx-.12,ty+.05,.8);pf(c,[R(tx-.28,ty-.05,.81),R(tx+.02,ty-.05,.81),R(tx+.02,ty+.17,.81),R(tx-.28,ty+.17,.81)],'#6a4a8a')}});
 L.push([...R(tx+.12,ty-.08,1.05),45,.6]);
 add(cx+cy,()=>{B(cx-.18,cy-.18,cx+.18,cy+.18,.4,.47,'#8a5a36','#7a4b2e','#5a3424');for(const[a,bb]of[[cx-.15,cy+.15],[cx+.15,cy+.15],[cx+.15,cy-.15]])ln(c,R(a,bb,0),R(a,bb,.4),OUT,LW*1.4)});
 // Reisesack am Fußende
 if(w)add(1.6+2.6,()=>{const q=R(1.55,2.55,0);c.beginPath();c.moveTo(q[0]-u*.22,q[1]);c.quadraticCurveTo(q[0]-u*.28,q[1]-u*.4,q[0]-u*.06,q[1]-u*.5);c.lineTo(q[0]+u*.06,q[1]-u*.5);c.quadraticCurveTo(q[0]+u*.28,q[1]-u*.4,q[0]+u*.22,q[1]);c.closePath();c.fillStyle=w.m?'#8a6440':'#7a8a5a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()});
 if(!w)add(1e5,()=>{const q=R(2.6,2.4,0);c.font=`500 ${Math.max(10,u*.24)}px Fredoka`;c.fillStyle='rgba(255,255,255,.75)';c.textAlign='center';c.fillText(LANG==='en'?'Free':'Frei',q[0],q[1]);c.textAlign='left'})}
// ===== 6.04 (Finn): In den Werkstätten arbeiten die Leute an ihren Geräten =====
// Je Gewerbe Arbeitsplätze vor den Möbeln aus room.js workRoom, mit passender Bewegung; die Leute wechseln nach einer Weile den Platz. Kundschaft steht vor der Theke.
const WST={arzt:[[4.2,2.6,'work'],[.9,1.05,'work'],[1.6,4.65,'chat']],papiermuehle:[[1.4,2.6,'fork'],[3,2.6,'fork'],[4.5,2.45,'work']],zeitung:[[2.5,2.75,'work'],[3.85,1.75,'work'],[1.5,4.75,'work']],
 hof:[[1.3,1.8,'fork'],[4.4,2.05,'fork'],[6.6,2.0,'work']],schaefer:[[2.0,3.4,'work'],[.8,1.05,'fork'],[6.4,4.0,'work']],holzf:[[2.55,2.55,'chop'],[4.45,3.35,'chop'],[4.45,1.85,'work']],koehler:[[1.85,1.85,'shovel'],[4.55,1.75,'work'],[2.95,1.5,'work'],[4.95,2.55,'work']],
 fischer:[[3.1,3.75,'work'],[4.7,3.1,'work'],[4.15,.85,'work']],imker:[[4.9,2.95,'work'],[2.25,1.75,'work'],[3.7,3.45,'work']],muehle:[[4.3,3.75,'shovel'],[5.45,2.1,'work'],[1.55,1.75,'work'],[2.5,2.3,'sack']],
 baecker:[[2.2,2.35,'peelL',4.6],[3.0,2.2,'work',5.0],[4.4,2.9,'work',5.4]],schmiede:[[2.65,.65,'work'],[2.4,2.55,'chop'],[3.6,2.1,'chop']],saege:[[2.2,2.85,'work'],[.7,1.45,'work'],[4.3,3.05,'work']],
 ackerhof:[[1.0,1.35,'shovel'],[2.35,.95,'work'],[4.1,3.3,'work']],kontor:[[1.6,3.35,'work'],[4.4,3.35,'work'],[1.05,1.5,'work']],pfarrhaus:[[2.1,3.0,'work'],[1.05,1.5,'work'],[5,4.4,'chat']],
 fischerei:[[1.3,2.85,'work'],[4.5,2.5,'work'],[2,1.25,'work']],flusshafen:[[1.3,2.85,'work'],[4.5,1.4,'work'],[2.3,1.2,'work',3.5]],raeucherei:[[4.5,1.85,'work'],[4.3,3.85,'chop'],[.9,1.6,'work']],
 bootsbauer:[[2,3.95,'chop',8.5],[3.8,3.95,'chop',8.5],[3,1.75,'work']],jaeger:[[4.0,3.75,'work'],[3.8,.95,'work'],[2.75,2.85,'work'],[.8,1.5,'work']],schreiner:[[2.4,3.05,'chop'],[3.5,3.05,'work'],[4.9,4.25,'work']],
 toepfer:[[3.2,2.95,'work'],[1.95,1.6,'work'],[4.6,.95,'work']],kraemer:[[2.6,2.55,'work',5.5],[3.9,2.55,'work',5.5],[4.6,.95,'work']],apotheke:[[2.6,2.55,'work',5.5],[3.9,2.55,'work',5.5],[4.6,.95,'work']],
 steinbruch:[[1.4,1.85,'chop'],[4.5,3.3,'chop'],[3,3.7,'work']],abriss:[[1.4,1.85,'chop'],[4.5,3.3,'chop'],[3,3.7,'work']],brauerei:[[1.8,2.95,'shovel'],[3.1,1.6,'work'],[4.9,2.65,'work']],
 weberei:[[2.15,3.1,'work'],[4.35,3.1,'work'],[1.8,4.4,'work']],post:[[2.4,2.6,'work'],[3.8,2.6,'work'],[1.05,1.5,'work']]};
const CUST={kraemer:[[2.4,4.25],[3.4,4.3],[4.3,4.2]],apotheke:[[2.4,4.25],[3.4,4.3],[4.3,4.2]],baecker:[[3.4,4.35],[4.3,4.4],[5.1,4.3]],post:[[2,4.2],[3,4.25],[4,4.2]]};
function stationWalk(i,t,ST,id){const n=ST.length;if(!n)return null;if(n===1)return[ST[0][0],ST[0][1],false,ST[0][2]];const D=ST.D||10,seg=[];let tot=0;for(let k=0;k<n;k++){const a=ST[k],b=ST[(k+1)%n],W=wRoute(a,b),L0=polyLen(W),tr=L0/.8;seg.push([a,b,tot,tr,W,L0]);tot+=D+tr}
 const off=seg[i%n][2],q=(t+off+(Math.floor(i/n))*D*.5)%tot;for(const[a,b,t0,tr,W,L0]of seg){if(q<t0+D)return[a[0],a[1],false,a[2],a[3]];if(q<t0+D+tr){const u=(q-t0-D)/tr,p=polyAt(W,L0*u);return[p[0],p[1],true,b[2]==='carry'?'carry':null,a[3]!=null&&b[3]!=null?Math.min(a[3],b[3]):null]}}return[ST[0][0],ST[0][1],false,ST[0][2]]}
// ===== 6.04 (Finn): Kinder im Kindergarten- oder Schulhof =====
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);try{const k=a&&typeof a.key==='string'?a.key:'';if(k.startsWith('hp')){const b=byId(+k.slice(2)),kg=b&&b.type==='kindergarten',EN=LANG==='en',mv=a.path&&a.path.length>1||b&&!hofIn(b,Math.floor(a.x),Math.floor(a.y));
  if(p.kid)return mv?(EN?(kg?'is going out into the kindergarten yard':'is going out into the school yard'):(kg?'geht raus in den Kindergartenhof':'geht raus auf den Schulhof')):(EN?(kg?'is playing in the kindergarten yard':'is playing in the school yard at break'):(kg?'spielt draußen im Kindergartenhof':'spielt in der Pause auf dem Schulhof'));
  return EN?(kg?'is watching the children in the kindergarten yard':'is on break duty in the school yard'):(kg?'passt draußen im Kindergartenhof auf die Kinder auf':'hat Pausenaufsicht auf dem Schulhof')}}catch(e){}return o(p)}}
// ===== 6.04 (Finn): Geliehene Pferde stehen angebunden am Gewerbe oder fahren mit zur Kundschaft =====
// Zweimal am Tag fährt jemand vom Gewerbe mit Pferd und Wagen zu den Abnehmern (Mühle → Bäcker, Krämer usw.), lädt ab und kommt zurück.
// Sonst steht das Pferd am Pfosten neben dem Eingang, vom Hinbringen am Morgen bis zum Abholen am Nachmittag (7.04, leihe.js). Abends und an freien Tagen ist es auf dem Hof, deshalb behält der Hof die Hälfte seines Pferde-Vorteils.
const RENTDEST={muehle:['baecker','kraemer'],holzf:['saege','koehler','schreiner'],koehler:['schmiede','kraemer'],saege:['schreiner','bootsbauer','kraemer'],steinbruch:['schmiede','kraemer'],brauerei:['gasthaus','hafenschenke','biergarten'],kraemer:['muehle','baecker','hof'],abriss:['saege','kraemer'],schreiner:['kraemer'],ackerhof:['muehle','kraemer']};
const RTW=[[9.5,11],[14,15.5]],RPC=new Map();
function rentDests(b){const r=[];for(const ty of RENTDEST[b.type]||[]){let best=null,bd=1e9;for(const o of S.b)if(o.type===ty&&o!==b&&o.ent&&built(o)){const d=Math.hypot(o.x-b.x,o.y-b.y);if(d<bd){bd=d;best=o}}if(best)r.push(best)}return r}
function rentPath(b,o){const k=b.id+':'+o.id+':'+netVer;if(RPC.has(k))return RPC.get(k);let p=null;try{p=tilesPath([b.ent[0]+.5,b.ent[1]+.5],[o.ent[0]+.5,o.ent[1]+.5]);const e=p[p.length-1];if(p.length<3||Math.hypot(e[0]-o.ent[0]-.5,e[1]-o.ent[1]-.5)>.6)p=null}catch(e){p=null}if(RPC.size>200)RPC.clear();RPC.set(k,p);return p}
function rentWorkers(b,g){const dow=Math.floor(g/24)%7;return workers(b).filter(p=>{if(!worksOn(p,dow,CARE))return false;const a=A.get(p.id);return a&&a.key==='w'+b.id&&a.hide&&!(a.path&&a.path.length)&&!rentJob(p,g)}).sort((x,y)=>x.id-y.id)}
function rentTrip(b,g,k){if(!b.rent||k>=b.rent||!b.ent||!built(b))return null;const h=g%24,day=Math.floor(g/24);
 for(let w=0;w<RTW.length;w++){const a=RTW[w][0]+k*.75,e=RTW[w][1]+k*.75;if(h<a||h>=e)continue;if(!rentFree(b,k,day*24+a,day*24+e))return null;const ds=rentDests(b);if(!ds.length)return null;const o=ds[(day+w+k)%ds.length],P=rentPath(b,o);if(!P)return null;
  const ws=rentWorkers(b,g);if(!ws.length)return null;const pr=ws[(day+w+k)%ws.length];const f=(h-a)/(e-a);let q,ph,mv=true;
  if(f<.4)q=alongPath(P,f/.4),ph=0;else if(f<.6){q=P[P.length-1];ph=1;mv=false}else q=alongPath(P,1-(f-.6)/.4),ph=2;
  const q2=ph===1?(f<.5?P[P.length-2]:P[P.length-1]):ph===0?alongPath(P,Math.min(1,f/.4+.02)):alongPath(P,Math.max(0,1-(f-.6)/.4-.02));const ln0=P[P.length-1],lb=P[P.length-2],at=ph===0?f/.4:ph===2?1-(f-.6)/.4:1,sg=ph===1?1:ph===0?1:-1,u0=alongPath(P,Math.max(0,at-.001)),u1=alongPath(P,Math.min(1,at+.001)),sx=ph===1?(ln0[0]-lb[0])-(ln0[1]-lb[1]):sg*((u1[0]-u0[0])-(u1[1]-u0[1]));
  return{pos:q,v:[q2[0]-q[0],q2[1]-q[1]],mv,ph,dest:o,p:pr,dir:ph===1&&f>=.5?(sx>=0?2:0):(sx>=0?0:2)}}return null}
