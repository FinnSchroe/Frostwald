function fokOptHtml(d,i){const o=d.opts[i],EN=fokEN(),V=!!window.VISIT,p=fokP(d.pid);
 if(d.t==='gift'){const G=GIFTS[o.gi],sh=G[1]?fokShop(G[1],p):null,c=fokCost(G[2]);const r=fokP(d.rid),kn=r&&r.gLike&&r.gLike[o.gi]!=null?r.gLike[o.gi]:null;
  return`<button class="btn light" data-fokc="${d.id}:${i}"${V||G[1]&&(S.pts<c||!sh)?' disabled':''}><b>${esc(tr(G[0]))}</b><br><small>${G[1]?(sh?(EN?`from the ${tr(DB(sh).n)}`:ausB(sh))+' · '+c+(EN?' pts':' Pkt.'):(EN?'no shop for this':'kein Laden dafür')):(EN?'home-made':'selbst gemacht')}${kn!=null?' · '+(EN?'last time: ':'letztes Mal: ')+(EN?LIKEEN:LIKEDE)[kn].split(' ').slice(-2).join(' '):''}</small></button>`}
 const I=fokOptInfo(o.k,p);if(!I)return'';return`<button class="btn light" data-fokc="${d.id}:${i}"${V||!I.ok||I.c&&S.pts<I.c?' disabled':''}><b>${EN?I.en:I.de}</b>${!I.ok||I.c||I.b?`<br><small>${!I.ok?(EN?'not in the village yet':'gibt es im Dorf noch nicht'):[I.b?(EN?tr(DB(I.b).n):DB(I.b).n):'',I.c?I.c+(EN?' points':' Punkte'):''].filter(Boolean).join(' · ')}</small>`:''}</button>`}
// ---- Wirkungen ----
const fokUp=(x,v)=>{x.sat=clamp(x.sat+v,0,100)};
function fokRun(a){const p=fokP(a.pid),r=a.rid?fokP(a.rid):null,EN=fokEN(),sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'';if(!p||a.rid&&!r)return;const k=a.k;
 if(a.t==='giftbuy'){const G=fokS().gifts.find(x=>x.id===a.gid);if(G){G.bought=1;fokLog(EN?`${p.first} bought ${tr(GIFTS[G.gi][0])} for ${r.first}.`:`${p.first} hat für ${r.first} gekauft: ${GIFTS[G.gi][0]}.`,p.id)}return}
 if(a.t==='friend'){if(k==='nein'){fokLog((EN?`${p.first} leaves it be with ${r.first}.`:`${p.first} lässt es mit ${r.first} bleiben.`)+sfx,p.id);return}
  const ch=(k==='kaffee'?.75:.5)*(r.sat>=50?1:.8);if(rnd()<ch&&befriend(p,r)){fokUp(p,4);fokUp(r,3);fokLog(EN?`${p.first} and ${r.first} are friends now.`:`${p.first} und ${r.first} sind jetzt befreundet.`,p.id)}else{fokUp(p,-2);fokLog(EN?`${r.first} was friendly but had little time. Maybe another day.`:`${r.first} war nett, hatte aber wenig Zeit. Vielleicht ein andermal.`,p.id)}return}
 if(a.t==='love'){if(k==='warten'){fokLog((EN?`${p.first} waits a little longer.`:`${p.first} wartet noch ab.`)+sfx,p.id);return}
  if(r.partner||p.partner){fokLog(EN?`Too late: ${r.first} is already spoken for.`:`Zu spät: ${r.first} ist schon vergeben.`,p.id);return}
  const ch=k==='tanz'?.65:k==='blumen'?.6:.45;if(rnd()<ch){p.partner=r.id;r.partner=p.id;fokUp(p,8);fokUp(r,8);fokLog(EN?`${p.first} and ${r.first} are a couple now!`:`${p.first} und ${r.first} sind jetzt ein Paar!`,p.id);try{coupleMove(p,r)}catch(e){}}
  else{fokUp(p,-6);fokLog(EN?`${r.first} likes ${p.first}, but only as a friend.`:`${r.first} mag ${p.first}, aber nur als ${p.sex==='f'?'Freundin':'Freund'}.`,p.id)}return}
 if(a.t==='treat'){const v={kuchen:8,kram:7,gast:9,ruhe:3}[k];fokUp(p,v);fokLog((EN?`${p.first} feels better (+${v} satisfaction).`:`${p.first} geht es besser (+${v} Zufriedenheit).`)+sfx,p.id);return}
 if(a.t==='sick'){if(!r.sick){fokLog(EN?`${r.first} was already well again.`:`${r.first} war schon wieder gesund.`,p.id);return}const f={apo:.4,arzt:.5,tee:.1}[k],rest=r.sick.until-fokGh();r.sick.until-=Math.max(0,rest*f);r.fokMed=fokDay();fokUp(r,k==='tee'?1:3);fokUp(p,1);
  fokLog((EN?`${r.first} recovers faster thanks to ${p.first}.`:`${r.first} wird dank ${p.first} schneller gesund.`)+sfx,p.id);return}
 if(a.t==='help'){if(k==='keine'){fokLog((EN?`${p.first} had no time for ${r.first}.`:`${p.first} hatte keine Zeit für ${r.first}.`)+sfx,p.id);return}fokUp(r,k==='holz'?4:6);fokUp(p,1);const fr=rnd()<(k==='holz'?.5:.75)&&befriend(p,r);
  fokLog(EN?`${r.first} was glad of the help.${fr?` ${p.first} and ${r.first} are friends now.`:''}`:`${r.first} hat sich über die Hilfe gefreut.${fr?` ${p.first} und ${r.first} sind jetzt befreundet.`:''}`,p.id);return}
 if(a.t==='trip'){if(k==='daheim'){fokLog((EN?`${p.first} stays at home with the family.`:`${p.first} bleibt mit der Familie zu Hause.`)+sfx,p.id);return}const T=TRIPS.find(T=>'trip:'+T[0]===k);const fam=fokHH(p).filter(q=>!q.sick),v=T&&T[3]?6:4;for(const q of fam)fokUp(q,v);
  fokLog(EN?`${T?T[2]:'Outing'}: ${p.first}'s family had a lovely time (+${v}).`:`${T?T[1]:'Ausflug'}: ${gen(p.first)} Familie hatte einen schönen Tag (+${v}).`,p.id);return}}
// ---- Entscheiden ----
function fokChoose(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d)return;const p=fokP(d.pid),r=d.rid?fokP(d.rid):null,EN=fokEN();if(!p||d.rid&&!r){F.q=F.q.filter(x=>x!==d);return}
 const o=d.opts[i];
 if(d.t==='gift'){const G=GIFTS[o.gi],sh=G[1]?fokShop(G[1],p):null,c=sh?fokCost(G[2]):0;if(c&&!auto&&!pay(c))return;F.q=F.q.filter(x=>x!==d);const gid=F.nid++;F.gifts.push({id:gid,pid:p.id,rid:r.id,gi:o.gi,day:d.bd,bought:sh?0:1});
  if(sh){const e=fokErr(p,sh,'p',{t:'giftbuy',pid:p.id,rid:r.id,gid});fokLog(EN?`${p.first} wants to give ${r.first} ${tr(G[0])} and ${fokErrTxt(e)}.`:`${p.first} will ${r.first} ${G[0]} schenken und ${fokErrTxt(e)}.`,p.id)}
  else fokLog(EN?`${p.first} makes ${r.first} a present: ${tr(G[0])}${auto?' (decided by itself)':''}.`:`${p.first} macht ${r.first} ein Geschenk: ${G[0]}${auto?' (von selbst entschieden)':''}.`,p.id);return}
 const I=fokOptInfo(o.k,p);if(!I||!I.ok&&!auto)return;if(I.c&&!auto&&!pay(I.c))return;F.q=F.q.filter(x=>x!==d);
 const act={t:d.t,k:o.k,pid:p.id,rid:d.rid,auto};
 if(d.t==='trip'&&I.trip){const T=I.trip,L=T[0]==='wald'?fokForest(p):{b:I.b.id,hide:T[0]==='gasthaus'||T[0]==='hafenschenke'||T[0]==='kirche'};let famL=fokHH(p).filter(q=>!q.sick);if(fokHH(p).some(q=>q.kid&&q.sick&&ageOf(q)<CAREMAX)){const keep=famL.find(q=>q!==p&&!q.kid&&!isTeen(q));if(keep)famL=famL.filter(q=>q!==keep)}const fam=famL.map(q=>q.id),dd=fokOuting(fam,L,act,false);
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
function fokPlanHtml(pid){const F=fokS(),EN=fokEN(),L=[];for(const e of F.err)if(e.pid===pid)L.push(fokErrTxt(e));for(const O of F.out)if(O.pids.includes(pid)){const T=O.act&&O.act.k&&TRIPS.find(T=>'trip:'+T[0]===O.act.k),b=O.loc.b&&byId(O.loc.b),wq=O.act&&O.act.with&&fokP(O.act.with);L.push((O.act&&O.act.t==='act'&&typeof FACT!=='undefined'?(()=>{const A=FACT.find(x=>x[0]===O.act.k),q=O.act.rid&&fokP(O.act.rid);return(A?(EN?A[2]:A[1]):'')+(q?(EN?' with ':' mit ')+q.first:'')})():O.act&&O.act.t==='habit'&&typeof HABS!=='undefined'?(()=>{const H=HABS.find(x=>x[0]===O.act.k);return H?(EN?H[2]:H[1]):''})():O.act&&(O.act.t==='kid'||O.act.t==='partner')&&typeof FAMA!=='undefined'?(EN?FAMA[O.act.k][1]:FAMA[O.act.k][0])+(fokP(O.act.rid)?(EN?' with ':' mit ')+fokP(O.act.rid).first:''):O.act&&O.act.t==='leisure'?leisT(O.act.lk)+(wq?(EN?' with ':' mit ')+wq.first:''):T?(EN?T[2]:T[1]):b?(EN?tr(DB(b).n):DB(b).n):'')+' · '+whenO(O))}
 return L.length?`<p class="lt">${EN?'Planned':'Geplant'}: ${L.map(esc).join(' · ')}</p>`:''}
function fokLogHtml(pid,n){const F=fokS(),L=F.log.filter(l=>pid==null||l.pid===pid||(l.o||[]).includes(pid)).slice(0,n);return L.map(l=>`<div class="news"><div>${esc(l.s)}<small>${gLabel(l.g)} · ${dateOf(l.g)}</small></div></div>`).join('')}
function fokPickHtml(){const F=fokS(),EN=fokEN();if(F.sl.length>=fokSlots()||window.VISIT)return'';const C=S.p.filter(p=>!p.kid&&!isFok(p)).sort((a,b)=>pName(a)<pName(b)?-1:1);
 // 5.99: eigenes Auswahlfeld im Spielstil statt der Handy-Auswahlliste; Tastatur nur, wenn man ins Suchfeld tippt
 const cur=C.find(p=>p.id===FOKSELV),op=FOKDD==='pick';
 let h=`<div class="row" style="align-items:center;flex-wrap:wrap"><button class="btn light" data-fokdd="pick" style="flex:1;min-width:180px;justify-content:space-between;align-items:center;display:flex"><span>${cur?esc(pName(cur))+' ('+ageOf(cur)+')':(EN?'Choose a person …':'Person auswählen …')}</span><span>${op?'▴':'▾'}</span></button><button class="btn" data-fokpick${cur?'':' disabled'}>${EN?'Into focus':'In den Fokus nehmen'}</button></div>`;
 if(op)h+=`<div class="dd"><div class="ddh">${EN?'Who should be in focus?':'Wen in den Fokus nehmen?'}</div>${C.length>12?`<div style="padding:6px 8px;border-top:1px solid #eee3cf"><input id="fokQ" type="search" autocomplete="off" placeholder="${EN?'Search a name':'Namen suchen'}" style="width:100%;box-sizing:border-box;font:inherit;padding:7px 10px;border:2px solid #2b2238;border-radius:12px"></div>`:''}<div style="max-height:320px;overflow:auto">${C.map(p=>`<button data-fokselv="${p.id}" class="${p.id===FOKSELV?'on':''}"><b>${esc(pName(p))}</b><span>${ageOf(p)} ${EN?'years':'Jahre'} · ${esc(jobName(p))}</span></button>`).join('')}</div></div>`;
 return h}
let FOKSELV=0,FOKDD='';
function fokHtml(){const F=fokS(),EN=fokEN(),n=fokSlots(),W=curW(),V=!!window.VISIT;
 let h=`<p>${EN?'Optional: pick a few people to follow more closely. They come to you with small decisions: presents, friendships, love, errands, outings. Unanswered questions decide themselves after four game weeks (about two real days).':'Freiwillig: Nimm ein paar Leute in den Fokus. Sie fragen dich bei kleinen Dingen: Geschenke, Freundschaften, Liebe, Besorgungen, Ausflüge. Was du nicht beantwortest, entscheidet sich nach vier Spielwochen (etwa zwei echten Tagen) von selbst.'}</p>`;
 h+=`<h3>${EN?'Focus residents':'Fokusbewohner'} · ${F.sl.length}/${n}</h3>`;
 for(const x of F.sl){const p=fokP(x.pid),lock=x.since+FOKQ-W;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>★ ${esc(pName(p))}</b><span>${ageOf(p)} ${EN?'years':'Jahre'} · ${esc(jobName(p))}${lock>0?' · '+(EN?`can be swapped in ${lock} ${lock===1?'week':'weeks'}`:`tauschbar in ${lock} ${lock===1?'Woche':'Wochen'}`):''}</span>${fokPlanHtml(p.id)}</div><div class="row" style="margin:0"><button class="btn light mini" data-pcard="${p.id}">${EN?'Card':'Karte'}</button>${V?'':`<button class="btn light mini" data-fokrem="${p.id}"${lock>0?' disabled':''}>${EN?'Release':'Abgeben'}</button>`}</div></div>`}
 h+=fokPickHtml();const nx=n<2?25:n<3?50:0;if(nx)h+=`<p class="lt">${EN?`Another place from ${nx} residents.`:`Ein weiterer Platz ab ${nx} Einwohnern.`}</p>`;
 h+=`<h3>${EN?'Open questions':'Offene Fragen'} · ${F.q.length}/${FOKMAX}</h3>`+(F.q.length?F.q.map(fokQHtml).join(''):`<p>${EN?'Nothing to decide right now.':'Gerade gibt es nichts zu entscheiden.'}</p>`);
 if(F.log.length)h+=`<h3>${EN?'What happened':'Was passiert ist'}</h3>`+fokLogHtml(null,15);return h}
// Reiter „Fokus“ in der Personenkarte (bei Erwachsenen): Fragen, Pläne und Verlauf dieser Person, oder in den Fokus nehmen
function fokPersonHtml(p){const F=fokS(),EN=fokEN(),x=F.sl.find(s=>s.pid===p.id),W=curW(),V=!!window.VISIT;let h='';
 if(!x){const fr=F.sl.length<fokSlots();h+=`<p>${EN?'Focus residents ask you about small things in their lives: presents, friendships, love, errands and outings.':'Fokusbewohner fragen dich bei kleinen Dingen in ihrem Leben: Geschenke, Freundschaften, Liebe, Besorgungen und Ausflüge.'}</p>`;
  if(!V)h+=fr?`<div class="row"><button class="btn" data-fokadd="${p.id}">★ ${EN?'Into focus':'In den Fokus nehmen'}</button></div>`:`<p class="lt">${EN?`All ${fokSlots()} places are taken. Release someone under People → Focus first.`:`Alle ${fokSlots()} Plätze sind belegt. Gib zuerst unter Leute → Fokus jemanden ab.`}</p>`;return h}
 const lock=x.since+FOKQ-W,q=F.q.filter(d=>d.pid===p.id);h+=`<p><b>★ ${EN?'Focus resident':'Fokusbewohner'+(p.sex==='f'?'in':'')}</b>${lock>0?' · '+(EN?`can be released in ${lock} ${lock===1?'week':'weeks'}`:`abgeben möglich in ${lock} ${lock===1?'Woche':'Wochen'}`):''}</p>`+fokPlanHtml(p.id);
 h+=q.length?q.map(fokQHtml).join(''):`<p>${EN?'No open questions.':'Keine offenen Fragen.'}</p>`;const lg=fokLogHtml(p.id,10);if(lg)h+=`<h3>${EN?'History':'Verlauf'}</h3>`+lg;
 if(!V)h+=`<div class="row"><button class="btn light" data-fokrem="${p.id}"${lock>0?' disabled':''}>${EN?'Release':'Abgeben'}</button></div>`;return h}
{const o=detail;detail=function(p){if(p.kid||FOKOFF){if(DTAB==='fok')DTAB=p.kid?'sat':'soc';return o(p)}
 // 5.95: Nur Fokusbewohner haben einen eigenen Reiter. Bei allen anderen steht der Fokus klein unter „Soziales“.
 if(!isFok(p)){if(DTAB==='fok')DTAB='soc';const h=o(p);if(DTAB!=='soc'||window.VISIT)return h;const F=fokS(),EN=fokEN(),fr=F.sl.length<fokSlots();
  const add=`<h3>${EN?'Focus':'Fokus'}</h3><p class="lt">${EN?'Focus residents ask you about presents, friendships, outings and more.':'Fokusbewohner fragen dich bei Geschenken, Freundschaften, Ausflügen und mehr.'}</p>${fr?`<div class="row"><button class="btn light" data-fokadd="${p.id}">★ ${EN?'Into focus':'In den Fokus nehmen'}</button></div>`:`<p class="lt">${EN?`All ${fokSlots()} places are taken.`:`Alle ${fokSlots()} Plätze sind belegt.`}</p>`}`;
  const i=h.lastIndexOf('</div>');return i>0?h.slice(0,i)+add+h.slice(i):h+add}const fk=DTAB==='fok';if(fk)DTAB=p.kid?'sat':'job';let h=o(p);if(fk)DTAB='fok';
 try{const a=h.indexOf('<div class="tabs dtabs">');if(a<0)return h;const b2=h.indexOf('</div>',a);const lab=(isFok(p)?'★ ':'')+(fokEN()?'Focus':'Fokus')+(S.fok&&S.fok.q.filter(d=>d.pid===p.id).length?' ('+S.fok.q.filter(d=>d.pid===p.id).length+')':'');
  let tabs=h.slice(a,b2)+`<button data-dtab="fok" class="${fk?'on':''}">${lab}</button>`;if(fk)tabs=tabs.replace(/ class="on"/,' class=""').replace(`data-dtab="fok" class=""`,`data-dtab="fok" class="on"`);
  if(!fk)return h.slice(0,a)+tabs+h.slice(b2);return h.slice(0,a)+tabs+'</div>'+fokPersonHtml(p)+'</div>'}catch(e){console.error(e);return h}}}
{const o=leutePanel;leutePanel=function(){if(FOKOFF){if(leuteTab==='f')leuteTab='b';return o()}if(leuteTab==='f'){leuteTab='b';o();leuteTab='f';const t=$('pB').querySelector('.tabs');$('pB').innerHTML='';if(t){t.querySelectorAll('button').forEach(b=>b.classList.remove('on'));$('pB').appendChild(t)}$('pB').insertAdjacentHTML('beforeend',fokHtml())}else o();
 try{const t=$('pB').querySelector('.tabs');if(t&&!t.querySelector('[data-tab="f"]')){const n=S.fok?S.fok.q.length:0;t.insertAdjacentHTML('beforeend',`<button data-tab="f" class="${leuteTab==='f'?'on':''}">${fokEN()?'Focus':'Fokus'}${n?' ('+n+')':''}</button>`)}}catch(e){}}}
function fokTake(p){const F=fokS(),EN=fokEN();if(!p||p.kid||isFok(p)||F.sl.length>=fokSlots())return;const go=()=>{F.sl.push({pid:p.id,since:curW()});toast(EN?`${p.first} is now a focus resident.`:`${p.first} ist jetzt Fokusbewohner${p.sex==='f'?'in':''}.`);try{fokGen()}catch(e){}save();rerender()};if(window.TUT){go();return}cfAsk(EN?`Put <b>${esc(p.first)}</b> into focus? The place can only be given to someone else again after ${FOKQ} weeks (a quarter).`:`<b>${esc(pName(p))}</b> in den Fokus nehmen? Der Platz lässt sich erst nach ${FOKQ} Wochen (einem Vierteljahr) neu vergeben.`,go)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokc],[data-fokadd],[data-fokrem],[data-fokpick],[data-pcard]');if(!t)return;if(t.dataset.pcard){e.stopPropagation();const p=fokP(+t.dataset.pcard);if(p){DTAB='fok';openCard(p)}return}if(window.VISIT)return;e.stopPropagation();const EN=fokEN(),F=fokS();
 if(t.dataset.fokc){const[id,i]=t.dataset.fokc.split(':').map(Number);fokChoose(id,i,false);save();rerender();updHud();return}
 if(t.dataset.fokadd){fokTake(fokP(+t.dataset.fokadd));return}
 if(t.hasAttribute('data-fokpick')){const C=S.p.filter(p=>!p.kid&&!isFok(p)),p=C.find(p=>p.id===FOKSELV);
  if(!p){toast(EN?'Pick a name from the list.':'Wähle einen Namen aus der Liste.');return}FOKSELV=0;FOKDD='';fokTake(p);return}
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
  if(rnd()<.2&&fokRoll()&&!fighting(p)){const c=S.p.filter(q=>q!==p&&!q.kid&&!fighting(q)&&q.fam!==p.fam&&(!p.friends.includes(q.id)||fsOf(p,q)<35));if(c.length){const q=c[(rnd()*c.length)|0];fokAdd({t:'gossip',pid:p.id,rid:q.id,opts:[{k:'confront'},{k:'ignore'}]});continue}}
  // Freizeit
  if((x.nl||0)>D||F.out.some(O=>O.pids.includes(p.id))||!fokRoll())continue;if(false||F.out.some(O=>O.pids.includes(p.id)))continue;x.nl=D+3;const L=leisOpts(p);if(!L.length)continue;const act=L[(rnd()*L.length)|0];
  const fr=p.friends.map(fokP).filter(q=>q&&!q.sick).sort((a,b)=>fsOf(p,b)-fsOf(p,a)),pick4=fr.slice(0,3);const rest=fr.slice(3);if(rest.length)pick4.push(rest[(rnd()*rest.length)|0]);
  const opts=pick4.map(q=>({k:'with:'+q.id}));if(act[0]!=='besuch')opts.push({k:'allein'});opts.push({k:'nein'});if(opts.length<2)continue;fokAdd({t:'leisure',pid:p.id,lk:act[0],opts})}}}
{const o=fokQText;fokQText=function(d){const p=fokP(d.pid),EN=fokEN();if(!p)return'';const r=d.rid?fokP(d.rid):null;
 if(d.t==='fight'){const lv=EN?['','A small quarrel','A heated argument','A big row'][d.str||1]:['','Kleiner Streit','Heftiger Streit','Großer Krach'][d.str||1];return EN?`${lv}: ${p.first} and ${r.first} are at odds over ${tr(d.why)}. What does ${p.first} do?`:`${lv}: ${p.first} und ${r.first} streiten über ${d.why}. Was tut ${p.first}?`}
 if(d.t==='side'){const a=fokP(d.fa),b=fokP(d.fb);if(!a||!b)return'';return EN?`${a.first} and ${b.first} are quarrelling over ${tr(d.why)}. Both want ${p.first} on their side.`:`${a.first} und ${b.first} streiten über ${d.why}. Beide wollen ${p.first} auf ihrer Seite.`}
 if(d.t==='gossip')return EN?`${p.first} heard that ${pName(r)} has been talking behind ${p.sex==='f'?'her':'his'} back.`:`${p.first} hat gehört, dass ${pName(r)} hinter ${p.sex==='f'?'ihrem':'seinem'} Rücken redet.`;
 if(d.t==='leisure'){const L=FLEIS.find(L=>L[0]===d.lk);return EN?`${p.first} fancies ${L[2]}. With whom?`:`${p.first} hat Lust auf ${L[1]}. Mit wem?`}
 return o(d)}}
const FOKO2={sorry:['Sich entschuldigen','Apologise',0],talk:['Aussprache bei einem Kaffee','Talk it out over coffee',2],hard:['Sich anlegen und hart bleiben','Stand firm and have it out',0],wait:['Abwarten','Wait and see',0],
 mediate:['Vermitteln','Mediate',0],out:['Sich raushalten','Stay out of it',0],confront:['Zur Rede stellen','Have it out',0],ignore:['Drüber stehen','Rise above it',0],allein:['Allein','Alone',0],nein:['Lieber nicht','Rather not',0]};
Object.assign(FOKDEF,{fight:'wait',side:'out',gossip:'ignore',leisure:'nein'});
{const o=fokOptHtml;fokOptHtml=function(d,i){if(!['fight','side','gossip','leisure'].includes(d.t))return o(d,i);const op=d.opts[i],EN=fokEN(),V=!!window.VISIT,p=fokP(d.pid);let lab='',sub='',c=0,dis=V;
 if(op.k.startsWith('with:')){const q=fokP(+op.k.slice(5));if(!q)return'';lab=(EN?'With ':'Mit ')+q.first;sub=fsName(fsOf(p,q),q)}
 else if(op.k==='pa'||op.k==='pb'){const q=fokP(op.k==='pa'?d.fa:d.fb);if(!q)return'';lab=(EN?'Side with ':'Zu ')+q.first+(EN?'':' halten');sub=p.friends.includes(q.id)?fsName(fsOf(p,q),q):(EN?'family':'Familie')}
 else{const F=FOKO2[op.k];lab=EN?F[1]:F[0];c=F[2]?fokCost(F[2]):0;if(c){sub=c+(EN?' points':' Punkte');if(S.pts<c)dis=true}}
 if(d.t==='leisure'&&op.k!=='nein'){const L=FLEIS.find(L=>L[0]===d.lk);if(L&&L[3]){c=fokCost(L[3]);sub=(sub?sub+' · ':'')+c+(EN?' points':' Punkte');if(S.pts<c)dis=true}}
 return`<button class="btn light" data-fokc="${d.id}:${i}"${dis?' disabled':''}><b>${esc(lab)}</b>${sub?`<br><small>${esc(sub)}</small>`:''}</button>`}}
{const o=fokChoose;fokChoose=function(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d||!['fight','side','gossip','leisure'].includes(d.t))return o(id,i,auto);const p=fokP(d.pid),EN=fokEN();if(!p){F.q=F.q.filter(x=>x!==d);return}
 const k=d.opts[i].k;let c=0;if(FOKO2[k]&&FOKO2[k][2])c=fokCost(FOKO2[k][2]);if(d.t==='leisure'&&k!=='nein'){const L=FLEIS.find(L=>L[0]===d.lk);if(L&&L[3])c=fokCost(L[3])}if(c&&!auto&&!pay(c))return;F.q=F.q.filter(x=>x!==d);
 const act=Object.assign({},d,{k,auto,t:d.t});delete act.opts;
 if(d.t==='leisure'&&k!=='nein'){const L=FLEIS.find(L=>L[0]===d.lk),q=k.startsWith('with:')?fokP(+k.slice(5)):null,pids=q?[p.id,q.id]:[p.id];let loc=null,mode='free';
  if(d.lk==='wald')loc=fokForest(p);else if(d.lk==='spazier')loc=fokWalk(p);else if(d.lk==='besuch'){const hb=q&&byId(q.home);loc=hb?{home:hb.id,host:[q.id]}:null}else{const b=fokShop(L[4],p);if(b){loc={b:b.id,hide:['gasthaus','hafenschenke','tanzsaal','liederhalle'].includes(L[0])};if(loc.hide)mode=true}}
  if(!loc){fokLog(EN?`${p.first} could not go after all.`:`${p.first} konnte doch nicht los.`,p.id);return}act.with=q?q.id:null;const dd=fokOuting(pids,loc,act,mode);const O=F.out[F.out.length-1];
  fokLog(d.lk==='besuch'&&q?(EN?`${p.first} will visit ${q.first} (${fokWhen()}).`:`${p.first} besucht ${q.first} (${fokWhen()}).`):(EN?`${p.first} plans ${L[2]}${q?' with '+q.first:''} (${fokWhen()}).`:`${p.first} plant ${L[1]}${q?' mit '+q.first:''} (${fokWhen()}).`),p.id);return}
 fokRun(act)}}
{const o=fokRun;fokRun=function(a){const p=fokP(a.pid),EN=fokEN(),W=curW();if(!p)return;const r=a.rid?fokP(a.rid):null,sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'',up=(x,v)=>{if(x)x.sat=clamp(x.sat+v,0,100)};
 const fight=(x,y)=>(S.fights||[]).find(f=>f.a===x.id&&f.b===y.id||f.a===y.id&&f.b===x.id),endF=f=>{if(f)f.until=W};
 if(a.t==='fight'){const f=r&&fight(p,r);if(!f){fokLog(EN?`${p.first} and ${r?r.first:''} had already made up.`:`${p.first} und ${r?r.first:''} hatten sich schon vertragen.`,p.id);return}
  if(a.k==='wait'){fokLog((EN?`${p.first} lets the quarrel with ${r.first} rest for now.`:`${p.first} lässt den Streit mit ${r.first} erst mal ruhen.`)+sfx,p.id);return}
  if(a.k==='sorry'){endF(f);up(p,-1);up(r,3);fokBump(p,r,5);fokLog(EN?`${p.first} apologised. ${r.first} accepted, and they are fine again.`:`${p.first} hat sich entschuldigt. ${r.first} nimmt es an, die beiden sind wieder gut miteinander.`,p.id);return}
  if(a.k==='talk'){if(rnd()<[0,.7,.5,.32][f.str]){endF(f);up(p,3);up(r,3);fokBump(p,r,8);fokLog(EN?`Over coffee ${p.first} and ${r.first} talked it all through and made up.`:`Bei einem Kaffee haben ${p.first} und ${r.first} alles ausgesprochen und sich versöhnt.`,p.id)}else{up(p,-2);fokLog(EN?`The talk with ${r.first} went nowhere. The quarrel goes on.`:`Die Aussprache mit ${r.first} hat nichts gebracht. Der Streit geht weiter.`,p.id)}return}
  if(a.k==='hard'){f.until=Math.max(f.until,W)+2;f.str=Math.min(3,f.str+1);up(p,2);up(r,-4);fokBump(p,r,-20);fokLog(EN?`${p.first} stands firm against ${r.first}. The quarrel gets louder.`:`${p.first} bleibt hart gegenüber ${r.first}. Der Streit wird lauter.`,p.id);return}}
 if(a.t==='side'){const A=fokP(a.fa),B=fokP(a.fb);if(!A||!B)return;const f=fight(A,B);if(!f){fokLog(EN?`${A.first} and ${B.first} had already made up.`:`${A.first} und ${B.first} hatten sich schon vertragen.`,p.id);return}
  if(a.k==='out'){fokLog((EN?`${p.first} stays out of the quarrel between ${A.first} and ${B.first}.`:`${p.first} hält sich aus dem Streit zwischen ${A.first} und ${B.first} heraus.`)+sfx,p.id);return}
  if(a.k==='mediate'){if(rnd()<.5){endF(f);fokBump(p,A,6);fokBump(p,B,6);up(A,3);up(B,3);up(p,3);fokLog(EN?`${p.first} brought ${A.first} and ${B.first} back together.`:`${p.first} hat zwischen ${A.first} und ${B.first} vermittelt. Die beiden vertragen sich wieder.`,p.id)}else{fokBump(p,A,-4);fokBump(p,B,-4);fokLog(EN?`${p.first} tried to mediate, but ${A.first} and ${B.first} would not listen.`:`${p.first} wollte vermitteln, aber ${A.first} und ${B.first} wollten nichts davon hören.`,p.id)}return}
  const fo=a.k==='pa'?A:B,ag=a.k==='pa'?B:A;fokBump(p,fo,10);fokBump(p,ag,-22);up(fo,3);up(ag,-3);fokLog(EN?`${p.first} sides with ${fo.first}. ${ag.first} is hurt.`:`${p.first} hält zu ${fo.first}. ${ag.first} ist gekränkt.`,p.id);return}
 if(a.t==='gossip'){if(!r)return;if(a.k==='ignore'){up(p,-1);fokLog((EN?`${p.first} rises above what ${r.first} said.`:`${p.first} steht über dem Gerede von ${r.first}.`)+sfx,p.id);return}
  if(rnd()<.4||fighting(p)||fighting(r)){up(p,2);fokLog(EN?`${r.first} was embarrassed and apologised to ${p.first}.`:`${r.first} war es peinlich, ${r.sex==='f'?'sie':'er'} hat sich bei ${p.first} entschuldigt.`,p.id);return}
  S.fights=S.fights||[];S.fights.push({a:p.id,b:r.id,str:1,ctx:'nachbarn',why:fokEN()?'talk behind someone’s back':'Gerede hinter dem Rücken',job:null,until:W+1+(rnd()*2|0)});up(p,-4);up(r,-4);fokBump(p,r,-15);fokLog(EN?`${p.first} confronted ${r.first}. Now they are quarrelling.`:`${p.first} hat ${r.first} zur Rede gestellt. Jetzt streiten die beiden.`,p.id);return}
 if(a.t==='leisure'){const L=FLEIS.find(L=>L[0]===a.lk),q=a.with?fokP(a.with):null;if(!L)return;if(a.k==='nein'){fokLog((EN?`${p.first} stays at home after all.`:`${p.first} bleibt doch lieber zu Hause.`)+sfx,p.id);return}const v=L[3]?6:4;up(p,v);
  if(q){up(q,v);const t0=p.friends.includes(q.id)?fsTier(fsOf(p,q)):0;fokBump(p,q,12);const t1=p.friends.includes(q.id)?fsTier(fsOf(p,q)):0,nt=t1>t0&&t0>0;fokLog(EN?`${leisT(a.lk)}: ${p.first} and ${q.first} had a lovely time (+${v}).${nt?` ${q.first} is now ${p.first}'s ${fsName(fsOf(p,q),q)}.`:''}`:`${leisT(a.lk)}: ${p.first} und ${q.first} hatten eine schöne Zeit (+${v}).${nt?` ${q.first} ist jetzt ${p.sex==='f'?'ihr':'sein'}${q.sex==='f'?'e':''} ${fsName(fsOf(p,q),q)}.`:''}`,p.id)}
  else fokLog(EN?`${leisT(a.lk)}: ${p.first} enjoyed it alone (+${v}).`:`${leisT(a.lk)}: ${p.first} hat es allein genossen (+${v}).`,p.id);return}
 o(a);
 // Gemeinsames stärkt die Freundschaft
 try{if(r&&a.t==='help'&&a.k!=='keine')fokBump(p,r,6);if(r&&a.t==='friend'&&p.friends.includes(r.id)){fpSet(p,r,35)}if(a.t==='trip'&&a.k!=='daheim')for(const q of fokHH(p))fokBump(p,q,3)}catch(e){}}}
{const o=fokDaily;fokDaily=function(){try{if(S.fok){fokWeekly();for(const x of S.fok.sl){const p=fokP(x.pid);if(p)fokFS(p)}}}catch(e){console.error(e)}
 // Geschenke an Freunde zählen für die Freundschaft (vorher merken, wer heute beschenkt wird)
 const F=S.fok,D=fokDay(),G=F?F.gifts.filter(x=>x.day<=D&&x.bought):[];o();try{for(const x of G){const p=fokP(x.pid),r=fokP(x.rid);if(p&&r&&r.gLike)fokBump(p,r,[0,2,6,10][r.gLike[x.gi]||0])}}catch(e){}}}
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
