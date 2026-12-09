// ---- Entscheiden ----
function fokChoose(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d)return;const p=fokP(d.pid),r=d.rid?fokP(d.rid):null,EN=fokEN();if(!p||d.rid&&!r){F.q=F.q.filter(x=>x!==d);return}
 const o=d.opts[i];
 if(d.t==='gift'){const G=GIFTS[o.gi],sh=G[1]?fokShop(G[1],p):null,c=sh?fokCost(G[2]):0;if(c&&!auto&&!pay(c))return;F.q=F.q.filter(x=>x!==d);const gid=F.nid++;F.gifts.push({id:gid,pid:p.id,rid:r.id,gi:o.gi,day:d.bd,bought:sh?0:1});
  if(sh){const e=fokErr(p,sh,'p',{t:'giftbuy',pid:p.id,rid:r.id,gid});fokLog(EN?`${p.first} wants to give ${r.first} ${tr(G[0])} and ${fokErrTxt(e)}.`:`${p.first} will ${r.first} ${G[0]} schenken und ${fokErrTxt(e)}.`,p.id)}
  else fokLog(EN?`${p.first} makes ${r.first} a present: ${tr(G[0])}${auto?' (decided by itself)':''}.`:`${p.first} macht ${r.first} ein Geschenk: ${G[0]}${auto?' (von selbst entschieden)':''}.`,p.id);return}
 const I=fokOptInfo(o.k,p);if(!I||!I.ok&&!auto)return;if(I.c&&!auto&&!pay(I.c))return;F.q=F.q.filter(x=>x!==d);
 const act={t:d.t,k:o.k,pid:p.id,rid:d.rid,auto};
 if(d.t==='trip'&&I.trip){const T=I.trip,L=T[0]==='wald'?fokForest(p):{b:I.b.id,hide:T[0]==='gasthaus'||T[0]==='hafenschenke'||T[0]==='kirche'};const fam=fokHH(p).map(q=>q.id),dd=fokOuting(fam,L,act,false);
  fokLog(EN?`${p.first}'s family plans: ${T[2]} (${fokWhen()}).`:`${gen(p.first)} Familie plant: ${T[1]} (${fokWhen()}).`,p.id);return}
 if(I.mode==='out'&&I.b){const dd=fokOuting(d.t==='love'?[p.id,r.id]:[p.id],{b:I.b.id,hide:true},act,true);fokLog(EN?`${p.first}: ${I.en} (${fokWhen()}).`:`${p.first}: ${I.de} (${fokWhen()}).`,p.id);return}
 if(I.mode==='shop'&&I.b){const e=fokErr(p,I.b,o.k==='apo'||o.k==='arzt'?'m':o.k==='kuchen'||o.k==='kuchenbring'?'b':'k',act);fokLog(EN?`${p.first} ${fokErrTxt(e)}.`:`${p.first} ${fokErrTxt(e)}.`,p.id);return}
 fokRun(act)}
// ---- Täglich (am Ende jedes Spieltags): Besorgungen und Ausflüge abschließen, Geschenke überreichen, von selbst entscheiden, neue Fragen ----
function fokDaily(){if(!S.fok)return;const F=fokS(),D=fokDay(),g=fokGh(),EN=fokEN();
 for(const e of[...F.err]){if(e.day!=null&&e.day<=D){F.err=F.err.filter(x=>x!==e);try{fokRun(e.act)}catch(er){console.error(er)}}else if(e.day==null){const p=fokP(e.pid),b=byId(e.b);if(!p||!b){F.err=F.err.filter(x=>x!==e);continue}const sl=fokSlot(p,b,D+1,0);if(sl){e.day=sl.day;e.s=sl.s}}}
 for(const O of[...F.out])if(O.day<=D){F.out=F.out.filter(x=>x!==O);try{fokRun(O.act)}catch(er){console.error(er)}}
 for(const x of F.gifts.filter(x=>x.day<=D)){const p=fokP(x.pid),r=fokP(x.rid);if(!p||!r)continue;
  if(!x.bought){r.sat=clamp(r.sat+2,0,100);fokLog(EN?`${p.first} did not get to the shop in time and only wished ${r.first} a happy birthday.`:`${p.first} kam nicht mehr rechtzeitig in den Laden und hat ${r.first} nur gratuliert.`,p.id);F.err=F.err.filter(e=>!(e.act&&e.act.gid===x.id));continue}
  const lk=giftLike(r,x.gi);r.gLike=r.gLike||{};r.gLike[x.gi]=lk;r.sat=clamp(r.sat+[0,2,6,10][lk],0,100);p.sat=clamp(p.sat+[0,1,3,5][lk],0,100);if(lk>=2&&!p.friends.includes(r.id)&&!fokFam(p).includes(r))befriend(p,r);
  fokLog(EN?`${r.first} unwrapped ${p.first}'s present (${tr(GIFTS[x.gi][0])}) and ${LIKEEN[lk]}.`:`${r.first} hat ${gen(p.first)} Geschenk (${GIFTS[x.gi][0]}) ausgepackt und ${LIKEDE[lk]}.`,p.id)}
 F.gifts=F.gifts.filter(x=>x.day>D);
 for(const d of[...F.q])if(g>=d.dl){let i=0;if(d.t==='gift'){const hm=d.opts.findIndex(o=>!GIFTS[o.gi][1]);if(hm>=0)i=hm;else{d.opts.push({gi:GCARD});i=d.opts.length-1}}else i=Math.max(0,d.opts.findIndex(o=>o.k===FOKDEF[d.t]));fokChoose(d.id,i,true)}
 try{fokGen()}catch(e){console.error(e)}}
{const o=daily;daily=function(day){const r=o(day);try{fokDaily()}catch(e){console.error(e)}return r}}
// ---- Oberfläche ----
function fokQHtml(d){const EN=fokEN(),left=Math.max(0,Math.ceil((d.dl-fokGh())/24));return`<div class="kasse"><b>${esc(fokP(d.pid).first)}: ${esc(fokQText(d))}</b><p class="lt">${EN?`Decides itself in ${left} ${left===1?'day':'days'}.`:`Entscheidet sich in ${left} ${left===1?'Tag':'Tagen'} von selbst.`}</p><div class="fokg">${d.opts.map((o,i)=>fokOptHtml(d,i)).join('')}</div></div>`}
function fokPlanHtml(pid){const F=fokS(),EN=fokEN(),L=[];for(const e of F.err)if(e.pid===pid)L.push(fokErrTxt(e));for(const O of F.out)if(O.pids.includes(pid)){const T=O.act&&O.act.k&&TRIPS.find(T=>'trip:'+T[0]===O.act.k),b=O.loc.b&&byId(O.loc.b),wq=O.act&&O.act.with&&fokP(O.act.with);L.push((O.act&&(O.act.t==='kid'||O.act.t==='partner')&&typeof FAMA!=='undefined'?(EN?FAMA[O.act.k][1]:FAMA[O.act.k][0])+(fokP(O.act.rid)?(EN?' with ':' mit ')+fokP(O.act.rid).first:''):O.act&&O.act.t==='leisure'?leisT(O.act.lk)+(wq?(EN?' with ':' mit ')+wq.first:''):T?(EN?T[2]:T[1]):b?(EN?tr(DB(b).n):DB(b).n):'')+' · '+FWD(O.day%7)+(O.s>=18?(EN?' evening':'abend'):(EN?' afternoon':'nachmittag')))}
 return L.length?`<p class="lt">${EN?'Planned':'Geplant'}: ${L.map(esc).join(' · ')}</p>`:''}
function fokLogHtml(pid,n){const F=fokS(),L=F.log.filter(l=>pid==null||l.pid===pid||(l.o||[]).includes(pid)).slice(0,n);return L.map(l=>`<div class="news"><div>${esc(l.s)}<small>${gLabel(l.g)} · ${dateOf(l.g)}</small></div></div>`).join('')}
function fokPickHtml(){const F=fokS(),EN=fokEN();if(F.sl.length>=fokSlots()||window.VISIT)return'';const C=S.p.filter(p=>!p.kid&&!isFok(p)).sort((a,b)=>pName(a)<pName(b)?-1:1);
 return`<div class="row" style="align-items:center;flex-wrap:wrap"><input id="fokIn" list="fokDL" autocomplete="off" placeholder="${EN?'Type or pick a name…':'Name eingeben oder auswählen…'}" style="flex:1;min-width:180px;font:inherit;padding:8px 10px;border:2px solid #2b2238;border-radius:12px"><datalist id="fokDL">${C.map(p=>`<option value="${esc(pName(p))} (${ageOf(p)})">`).join('')}</datalist><button class="btn" data-fokpick>${EN?'Into focus':'In den Fokus nehmen'}</button></div>`}
function fokHtml(){const F=fokS(),EN=fokEN(),n=fokSlots(),W=curW(),V=!!window.VISIT;
 let h=`<p>${EN?'Optional: pick a few people to follow more closely. They come to you with small decisions: presents, friendships, love, errands, outings. Unanswered questions decide themselves after four game weeks (about two real days).':'Freiwillig: Nimm ein paar Leute in den Fokus. Sie fragen dich bei kleinen Dingen: Geschenke, Freundschaften, Liebe, Besorgungen, Ausflüge. Was du nicht beantwortest, entscheidet sich nach vier Spielwochen (etwa zwei echten Tagen) von selbst.'}</p>`;
 h+=`<h3>${EN?'Focus residents':'Fokusbewohner'} · ${F.sl.length}/${n}</h3>`;
 for(const x of F.sl){const p=fokP(x.pid),lock=x.since+FOKQ-W;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>★ ${esc(pName(p))}</b><span>${ageOf(p)} ${EN?'years':'Jahre'} · ${esc(jobName(p))}${lock>0?' · '+(EN?`can be swapped in ${lock} ${lock===1?'week':'weeks'}`:`tauschbar in ${lock} ${lock===1?'Woche':'Wochen'}`):''}</span>${fokPlanHtml(p.id)}</div><div class="row" style="margin:0"><button class="btn light mini" data-pcard="${p.id}">${EN?'Card':'Karte'}</button>${V?'':`<button class="btn light mini" data-fokrem="${p.id}"${lock>0?' disabled':''}>${EN?'Release':'Abgeben'}</button>`}</div></div>`}
 h+=fokPickHtml();const nx=n<2?10:n<3?20:n<4?30:n<5?100:0;if(nx)h+=`<p class="lt">${EN?`Another place from ${nx} residents.`:`Ein weiterer Platz ab ${nx} Einwohnern.`}</p>`;
 h+=`<h3>${EN?'Open questions':'Offene Fragen'} · ${F.q.length}/${FOKMAX}</h3>`+(F.q.length?F.q.map(fokQHtml).join(''):`<p>${EN?'Nothing to decide right now.':'Gerade gibt es nichts zu entscheiden.'}</p>`);
 if(F.log.length)h+=`<h3>${EN?'What happened':'Was passiert ist'}</h3>`+fokLogHtml(null,15);return h}
// Reiter „Fokus“ in der Personenkarte (bei Erwachsenen): Fragen, Pläne und Verlauf dieser Person, oder in den Fokus nehmen
function fokPersonHtml(p){const F=fokS(),EN=fokEN(),x=F.sl.find(s=>s.pid===p.id),W=curW(),V=!!window.VISIT;let h='';
 if(!x){const fr=F.sl.length<fokSlots();h+=`<p>${EN?'Focus residents ask you about small things in their lives: presents, friendships, love, errands and outings.':'Fokusbewohner fragen dich bei kleinen Dingen in ihrem Leben: Geschenke, Freundschaften, Liebe, Besorgungen und Ausflüge.'}</p>`;
  if(!V)h+=fr?`<div class="row"><button class="btn" data-fokadd="${p.id}">★ ${EN?'Into focus':'In den Fokus nehmen'}</button></div>`:`<p class="lt">${EN?`All ${fokSlots()} places are taken. Release someone under People → Focus first.`:`Alle ${fokSlots()} Plätze sind belegt. Gib zuerst unter Leute → Fokus jemanden ab.`}</p>`;return h}
 const lock=x.since+FOKQ-W,q=F.q.filter(d=>d.pid===p.id);h+=`<p><b>★ ${EN?'Focus resident':'Fokusbewohner'+(p.sex==='f'?'in':'')}</b>${lock>0?' · '+(EN?`can be released in ${lock} ${lock===1?'week':'weeks'}`:`abgeben möglich in ${lock} ${lock===1?'Woche':'Wochen'}`):''}</p>`+fokPlanHtml(p.id);
 h+=q.length?q.map(fokQHtml).join(''):`<p>${EN?'No open questions.':'Keine offenen Fragen.'}</p>`;const lg=fokLogHtml(p.id,10);if(lg)h+=`<h3>${EN?'History':'Verlauf'}</h3>`+lg;
 if(!V)h+=`<div class="row"><button class="btn light" data-fokrem="${p.id}"${lock>0?' disabled':''}>${EN?'Release':'Abgeben'}</button></div>`;return h}
{const o=detail;detail=function(p){if(p.kid||window.VISIT&&!isFok(p))return o(p);const fk=DTAB==='fok';if(fk)DTAB=p.kid?'sat':'job';let h=o(p);if(fk)DTAB='fok';
 try{const a=h.indexOf('<div class="tabs dtabs">');if(a<0)return h;const b2=h.indexOf('</div>',a);const lab=(isFok(p)?'★ ':'')+(fokEN()?'Focus':'Fokus')+(S.fok&&S.fok.q.filter(d=>d.pid===p.id).length?' ('+S.fok.q.filter(d=>d.pid===p.id).length+')':'');
  let tabs=h.slice(a,b2)+`<button data-dtab="fok" class="${fk?'on':''}">${lab}</button>`;if(fk)tabs=tabs.replace(/ class="on"/,' class=""').replace(`data-dtab="fok" class=""`,`data-dtab="fok" class="on"`);
  if(!fk)return h.slice(0,a)+tabs+h.slice(b2);return h.slice(0,a)+tabs+'</div>'+fokPersonHtml(p)+'</div>'}catch(e){console.error(e);return h}}}
{const o=leutePanel;leutePanel=function(){if(leuteTab==='f'){leuteTab='b';o();leuteTab='f';const t=$('pB').querySelector('.tabs');$('pB').innerHTML='';if(t){t.querySelectorAll('button').forEach(b=>b.classList.remove('on'));$('pB').appendChild(t)}$('pB').insertAdjacentHTML('beforeend',fokHtml())}else o();
 try{const t=$('pB').querySelector('.tabs');if(t&&!t.querySelector('[data-tab="f"]')){const n=S.fok?S.fok.q.length:0;t.insertAdjacentHTML('beforeend',`<button data-tab="f" class="${leuteTab==='f'?'on':''}">${fokEN()?'Focus':'Fokus'}${n?' ('+n+')':''}</button>`)}}catch(e){}}}
function fokTake(p){const F=fokS(),EN=fokEN();if(!p||p.kid||isFok(p)||F.sl.length>=fokSlots())return;cfAsk(EN?`Put <b>${esc(p.first)}</b> into focus? The place can only be given to someone else again after ${FOKQ} weeks (a quarter).`:`<b>${esc(pName(p))}</b> in den Fokus nehmen? Der Platz lässt sich erst nach ${FOKQ} Wochen (einem Vierteljahr) neu vergeben.`,()=>{F.sl.push({pid:p.id,since:curW()});toast(EN?`${p.first} is now a focus resident.`:`${p.first} ist jetzt Fokusbewohner${p.sex==='f'?'in':''}.`);try{fokGen()}catch(e){}save();rerender()})}
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokc],[data-fokadd],[data-fokrem],[data-fokpick],[data-pcard]');if(!t)return;if(t.dataset.pcard){e.stopPropagation();const p=fokP(+t.dataset.pcard);if(p){DTAB='fok';openCard(p)}return}if(window.VISIT)return;e.stopPropagation();const EN=fokEN(),F=fokS();
 if(t.dataset.fokc){const[id,i]=t.dataset.fokc.split(':').map(Number);fokChoose(id,i,false);save();rerender();updHud();return}
 if(t.dataset.fokadd){fokTake(fokP(+t.dataset.fokadd));return}
 if(t.hasAttribute('data-fokpick')){const v=($('fokIn')||{}).value||'',C=S.p.filter(p=>!p.kid&&!isFok(p));const p=C.find(p=>`${pName(p)} (${ageOf(p)})`===v)||C.find(p=>pName(p).toLowerCase()===v.trim().toLowerCase())||(()=>{const m=C.filter(p=>pName(p).toLowerCase().includes(v.trim().toLowerCase()));return v.trim()&&m.length===1?m[0]:null})();
  if(!p){toast(EN?'Pick a name from the list.':'Wähle einen Namen aus der Liste.');return}fokTake(p);return}
 if(t.dataset.fokrem){const id=+t.dataset.fokrem,x=F.sl.find(s=>s.pid===id);if(!x||x.since+FOKQ>curW())return;const pp=fokP(id);cfAsk(EN?`Really release <b>${esc(pp?pp.first:'')}</b> from focus? Open questions are dropped; friendships stay remembered.`:`<b>${esc(pp?pName(pp):'')}</b> wirklich aus dem Fokus abgeben? Offene Fragen fallen weg, die Freundschaften bleiben gespeichert.`,()=>{F.sl=F.sl.filter(s=>s!==x);F.q=F.q.filter(d=>d.pid!==id);save();rerender()});return}},true);
// ===== 5.91 (Finn): Freundschaftsstufen, Freizeit mit Freunden, Streit =====
// Freundschaftsstärke 0–100 nur für Fokusbewohner (paarweise in S.fok.fp, siehe fpKey); Stufen: Freund (unter 40), guter Freund (40–69), enger Freund (ab 70).
// Gemeinsames steigert sie, wer 3 Wochen nichts zusammen macht, verliert 1 (Fokus: 2) pro Woche. Bei 0 schläft die Freundschaft ein (nur im Fokus).
// Die Werte bleiben gespeichert, wenn jemand den Fokus verlässt, und sinken dann nur langsam weiter.
const LEIST={spazier:'Spaziergang durchs Dorf',wald:'Waldspaziergang',besuch:'Besuch',gasthaus:'Abend im Gasthaus',biergarten:'Biergarten',tanzsaal:'Tanzabend',hafenschenke:'Hafenschenke',liederhalle:'Gesangverein',bootsverleih:'Bootsfahrt',eislauf:'Schlittschuhlaufen',rodelhang:'Rodeln',stockbahn:'Eisstockschießen',hackplatz:'Holzhacken',rennbahn:'Pferderennen'};
const leisT=k=>{const L=FLEIS.find(L=>L[0]===k);return fokEN()?(L?L[2][0].toUpperCase()+L[2].slice(1):''):LEIST[k]||''};
const fsTier=v=>v>=70?3:v>=40?2:1;
const fsName=(v,q)=>{const t=fsTier(v),EN=fokEN(),f=q&&q.sex==='f';return EN?['','friend','good friend','close friend'][t]:['',f?'Freundin':'Freund',f?'gute Freundin':'guter Freund',f?'enge Freundin':'enger Freund'][t]};
// Stärke gehört dem Paar, nicht einer Seite: S.fok.fp['kleineId_großeId']={v,seen}. So stimmen die Werte bei zwei Fokusbewohnern immer überein.
const fpKey=(a,b)=>a<b?a+'_'+b:b+'_'+a;
function fpGet(p,q,mk){const F=fokS();F.fp=F.fp||{};const k=fpKey(p.id,q.id);let e=F.fp[k];if(!e&&mk&&p.friends.includes(q.id)){const lo=Math.min(p.id,q.id),hi=Math.max(p.id,q.id);e=F.fp[k]={v:Math.round(22+hsh(lo*31+hi,5)*30),seen:curW()}}return e||null}
function fokFS(p){const m={};for(const id of p.friends){const q=fokP(id);if(!q)continue;const e=fpGet(p,q,true);if(e)m[id]=e.v}return{m}}
function fokBump(p,q,dv){if(!p||!q||!p.friends.includes(q.id))return;if(!isFok(p)&&!isFok(q)&&!fpGet(p,q,false))return;const e=fpGet(p,q,true);if(!e)return;e.v=clamp(e.v+dv,0,100);if(dv>0)e.seen=curW()}
function fpSet(p,q,v){const e=fpGet(p,q,true);if(e){e.v=v;e.seen=curW()}}
const fsOf=(p,q)=>{const e=fpGet(p,q,p.friends.includes(q.id));return e?e.v:0};
function fokWeekly(){const F=fokS(),W=curW();if(F.wk===W)return;F.wk=W;F.fp=F.fp||{};delete F.fs;
 for(const x of F.sl){const p=fokP(x.pid);if(p)fokFS(p)}
 for(const[k,e]of Object.entries(F.fp)){const[a,b]=k.split('_').map(Number),A=fokP(a),B=fokP(b);if(!A||!B||!A.friends.includes(b)){delete F.fp[k];continue}if(W-(e.seen||W)<3)continue;const fk=isFok(A)||isFok(B);e.v-=fk?2:1;
  if(e.v<=0){if(fk){A.friends=A.friends.filter(x=>x!==b);B.friends=B.friends.filter(x=>x!==a);delete F.fp[k];const P=isFok(A)?A:B,Q=P===A?B:A;fokLog(fokEN()?`${P.first} and ${Q.first} have drifted apart.`:`Die Freundschaft zwischen ${P.first} und ${Q.first} ist eingeschlafen.`,P.id)}else e.v=1}}}
// Freizeit: Lust auf etwas, und mit wem? Am Anfang Spaziergänge und Besuche, später Gasthaus, Biergarten usw.
const FLEIS=[['spazier','einen Spaziergang durchs Dorf','a walk through the village',0,null,'any'],['wald','einen Waldspaziergang','a walk in the woods',0,null,'any'],['besuch','Besuch bei Freunden','visiting friends',0,null,'any'],
 ['gasthaus','einen Abend im Gasthaus','an evening at the inn',4,'gasthaus','any'],['biergarten','den Biergarten','the beer garden',4,'biergarten','warm'],['tanzsaal','Tanzen im Tanzsaal','dancing at the dance hall',3,'tanzsaal','any'],
 ['hafenschenke','die Hafenschenke','the harbour tavern',4,'hafenschenke','any'],['liederhalle','Singen im Gesangverein','singing at the choir',0,'liederhalle','any'],['bootsverleih','eine Bootsfahrt','a boat trip',4,'bootsverleih','warm'],
 ['eislauf','Schlittschuhlaufen','skating',0,'eislauf','winter'],['rodelhang','Rodeln','sledging',0,'rodelhang','winter'],['stockbahn','Eisstockschießen','curling',0,'stockbahn','winter'],['hackplatz','Holzhacken am Hackplatz','wood chopping at the chopping ground',0,'hackplatz','any'],['rennbahn','die Pferderennbahn','the race course',3,'rennbahn','any']];
function leisOpts(p){const out=[];for(const L of FLEIS){if(L[5]==='warm'&&(SEA===0||SEA===3)||L[5]==='winter'&&SEA!==0)continue;if(L[0]==='wald'){if(fokForest(p))out.push(L);continue}if(L[0]==='besuch'){if(p.friends.length)out.push(L);continue}if(L[0]==='spazier'){out.push(L);continue}if(fokShop(L[4],p))out.push(L)}return out}
function fokWalk(p){const h=byId(p.home);if(!h||!h.ent)return null;const R0=[];for(let i=0;i<NN;i++){if(!ROAD[i]||!ROOTM||!ROOTM[i])continue;const x=tX(i),y=tY(i),d=Math.hypot(x-h.ent[0],y-h.ent[1]);if(d<=10)R0.push([x,y,d])}if(R0.length<3)return null;R0.sort((a,b)=>hsh(a[0]*9+a[1],p.id+fokDay())-hsh(b[0]*9+b[1],p.id+fokDay()));const pts=R0.slice(0,8).sort((a,b)=>Math.atan2(a[1]-h.ent[1],a[0]-h.ent[0])-Math.atan2(b[1]-h.ent[1],b[0]-h.ent[0]));return{tile:[pts[0][0],pts[0][1]],roam:pts.map(q=>[q[0]+.5,q[1]+.5]),seq:1}}
{const o=fokGen;fokGen=function(){o();const F=fokS(),D=fokDay(),W=curW(),EN=fokEN();
 for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid)continue;fokFS(p);
  // Streit: die Fokusperson selbst
  for(const f of S.fights||[]){if(F.q.length>=FOKMAX)return;if(f.a!==p.id&&f.b!==p.id)continue;const q=fokP(f.a===p.id?f.b:f.a);if(!q||F.q.some(d=>d.t==='fight'&&d.pid===p.id&&d.rid===q.id)||(f.fokAsk||0)>W-2)continue;f.fokAsk=W;fokAdd({t:'fight',pid:p.id,rid:q.id,why:f.why,str:f.str,opts:[{k:'sorry'},{k:'talk'},{k:'hard'},{k:'wait'}]})}
  // Streit zwischen zwei Leuten, die der Fokusperson nahestehen
  const near=new Set([...p.friends,...fokFam(p).map(q=>q.id)]);
  for(const f of S.fights||[]){if(F.q.length>=FOKMAX)return;if(f.a===p.id||f.b===p.id||!near.has(f.a)||!near.has(f.b)||(f.fokSide||0)>W-2||F.q.some(d=>d.t==='side'&&d.fa===f.a&&d.fb===f.b))continue;f.fokSide=W;fokAdd({t:'side',pid:p.id,rid:f.a,fa:f.a,fb:f.b,why:f.why,opts:[{k:'pa'},{k:'pb'},{k:'mediate'},{k:'out'}]})}
  if(F.q.length>=FOKMAX)return;
  // Gerede: jemand hat über die Fokusperson gelästert
  if(rnd()<.025&&!fighting(p)){const c=S.p.filter(q=>q!==p&&!q.kid&&!fighting(q)&&q.fam!==p.fam&&(!p.friends.includes(q.id)||fsOf(p,q)<35));if(c.length){const q=c[(rnd()*c.length)|0];fokAdd({t:'gossip',pid:p.id,rid:q.id,opts:[{k:'confront'},{k:'ignore'}]});continue}}
  // Freizeit
  if((x.nl||0)>D||rnd()>.17||F.out.some(O=>O.pids.includes(p.id)))continue;x.nl=D+3;const L=leisOpts(p);if(!L.length)continue;const act=L[(rnd()*L.length)|0];
  const fr=p.friends.map(fokP).filter(q=>q&&!q.sick).sort((a,b)=>fsOf(p,b)-fsOf(p,a)),pick4=fr.slice(0,3);const rest=fr.slice(3);if(rest.length)pick4.push(rest[(rnd()*rest.length)|0]);
  const opts=pick4.map(q=>({k:'with:'+q.id}));if(act[0]!=='besuch')opts.push({k:'allein'});opts.push({k:'nein'});if(opts.length<2)continue;fokAdd({t:'leisure',pid:p.id,lk:act[0],opts})}}}
{const o=fokQText;fokQText=function(d){const p=fokP(d.pid),EN=fokEN();if(!p)return'';const r=d.rid?fokP(d.rid):null;
 if(d.t==='fight'){const lv=EN?['','A small quarrel','A heated argument','A big row'][d.str||1]:['','Kleiner Streit','Heftiger Streit','Großer Krach'][d.str||1];return EN?`${lv}: ${p.first} and ${r.first} are at odds over ${tr(d.why)}. What does ${p.first} do?`:`${lv}: ${p.first} und ${r.first} streiten über ${d.why}. Was tut ${p.first}?`}
 if(d.t==='side'){const a=fokP(d.fa),b=fokP(d.fb);if(!a||!b)return'';return EN?`${a.first} and ${b.first} are quarrelling over ${tr(d.why)}. Both want ${p.first} on their side.`:`${a.first} und ${b.first} streiten über ${d.why}. Beide wollen ${p.first} auf ihrer Seite.`}
 if(d.t==='gossip')return EN?`${p.first} heard that ${pName(r)} has been talking behind ${p.sex==='f'?'her':'his'} back.`:`${p.first} hat gehört, dass ${pName(r)} hinter ${p.sex==='f'?'ihrem':'seinem'} Rücken redet.`;
 if(d.t==='leisure'){const L=FLEIS.find(L=>L[0]===d.lk);return EN?`${p.first} fancies ${L[2]}. With whom?`:`${p.first} hat Lust auf ${L[1]}. Mit wem?`}
 return o(d)}}
