// 6.85: Hafenstücke stehen mit in der Bauliste. Antippen führt wie im Kontor zum Setzen auf die Karte (hafBuild), der Reihe nach.
{const o=talBauList;talBauList=function(){return[...o().filter(k=>!BT[k].hafen),...HAFST.map(q=>q[0])]}}
for(const[u,ks]of TALSTUFEN)for(const k of ks)if(BT[k].tal)BT[k].u=u;
for(const[k,u]of HAFST){BT[k].u=u;BT[k].one=1}
{const o=reqMsg;reqMsg=function(t){if(S&&S.tal&&BT[t].hafen&&t!=='hafenkontor'&&pop()>=BT[t].u&&!S.b.some(b=>b.type===t)){const nx=HAFST.find(([q])=>!S.b.some(b=>b.type===q));if(nx&&nx[0]!==t)return TLx(`erst nach: ${BT[nx[0]].n}`,`only after: ${hafN(nx[0])}`)}return o(t)}}
// Im Raum des Kontors (Übersicht) steht der Hafenausbau ganz oben
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&b.type==='hafenkontor'&&S.tal&&roomTab==='a'){const B=$('rB'),tb=B.querySelector('.tabs'),d=document.createElement('div');d.className='card hafbox';d.style.cssText='padding:8px 12px;margin:8px 0';d.innerHTML=hafHtml();tb?tb.after(d):B.prepend(d)}}catch(e){}return r}}
// 6.61 (Finn: Innenansichten der Küstengebäude): eigene Räume (room.js), Arbeitsplätze an den neuen Möbeln
for(const k of['hafenkontor','fischmarkt','lagerhaus','bootswerft','wegstation','holzlager','tauschstand','stockfischgestell','eichenhauer','flachsroeste','salzsiederei'])delete TALINT[k];
Object.assign(TALWALL,{hafenkontor:'kontor',fischmarkt:'fischer',lagerhaus:'holzf',bootswerft:'schreiner',wegstation:'gasthaus',holzlager:'holzf',tauschstand:'kraemer',stockfischgestell:'fischer',eichenhauer:'saege',flachsroeste:'weberei',salzsiederei:'abriss'});
HALLS.delete('wegstation');
Object.assign(WST,{hafenkontor:[[2.6,1.95,'work'],[4.75,2.4,'work'],[1.3,3.0,'work']],fischmarkt:[[2.8,1.6,'work'],[4.4,1.6,'work'],[1.0,1.05,'work']],
 lagerhaus:[[1.6,1.1,'sack'],[3.4,3.05,'work'],[2.3,3.6,'sack']],bootswerft:[[1.9,3.4,'chop'],[3.7,3.4,'chop'],[5.4,3.9,'work']],
 wegstation:[[1.2,1.0,'work'],[5.0,2.9,'work']],holzlager:[[1.75,3.05,'chop'],[3.9,3.1,'work'],[2.6,.95,'sack']],
 tauschstand:[[2.6,1.8,'work'],[4.0,1.8,'work'],[2.6,.75,'work']],stockfischgestell:[[1.8,1.95,'work'],[3.8,1.95,'work'],[2.0,3.4,'work']],
 eichenhauer:[[2.4,3.25,'chop'],[3.8,1.95,'chop'],[1.8,1.0,'work']],flachsroeste:[[2.0,2.55,'work'],[4.6,2.2,'work'],[2.8,3.15,'chop']],
 salzsiederei:[[2.4,3.0,'shovel'],[3.8,3.0,'shovel'],[4.8,2.0,'work']]});
Object.assign(CUST,{fischmarkt:[[2.6,3.3],[3.6,3.35],[4.5,3.3]],tauschstand:[[2.5,3.4],[3.5,3.45],[4.4,3.4]],wegstation:[[1.0,2.5],[1.8,2.55]]});

// ===== 6.63 (Finn): Gäste in der Fährherberge und das Aushangbrett zum Tauschen =====
// Fährherberge: Reisende checken abends ein (18 bis 21 Uhr), bleiben 1 bis 3 Nächte in einem der drei Betten und zahlen jeden Morgen GPREIS Küstentaler.
// Ohne Personal kommt niemand. An der Landstraße, mit Nachbarn und an der Hafenbucht kommen mehr. Verpasste Stunden (Spiel zu) werden beim Laden nachgeholt, höchstens 14 Tage.
const GPREIS=8,GBEDS=4;
const GLOOK=['#3f6fb5','#3e7a52','#b5473a','#8a5a9a','#c98f2b','#5a6a7a'],GHAIR=['#6a4a30','#2b2238','#c9a46a','#a8503a','#8a8a8a'];
function gastAt(b){return(S.gast||[]).filter(g=>g.b===b.id)}
function gastHour(H){if(!S.tal)return;S.gast=(S.gast||[]).filter(g=>S.b.some(b=>b.id===g.b));const h=((H%24)+24)%24;
 if(h===7){let sum=0;for(const g of S.gast){let p=Math.round(GPREIS*(talK()==='bucht'?1.25:1));const fk=(S.res.forelle||0)>=(S.res.stockfisch||0)?'forelle':'stockfisch';if((S.res[fk]||0)>=1){S.res[fk]-=1;p=Math.round(p*1.5);g.fish=(g.fish||0)+1}S.pts+=p;sum+=p;g.n2=(g.n2||0)+1}S.gast=S.gast.filter(g=>g.out>H+3);if(sum){const w=Math.floor(H/168);if(S.gastW!==w){S.gastW=w;S.gastSum=0}S.gastSum=(S.gastSum||0)+sum}}
 if(h>=18&&h<=21)for(const b of S.b){if(b.type!=='talherberge'||!built(b)||b.dec||!workers(b).length)continue;const used=gastAt(b).map(g=>g.bed);if(used.length>=GBEDS)continue;
  const p=.3*(typeof ferMul==='function'?ferMul(Math.floor(H/24)%7):1)*(talNearRoad(b)?1:.4)*(1+talNbN()*.05)*(talK()==='bucht'?1.25:1);if(Math.random()>p)continue;let bed=0;while(used.includes(bed))bed++;
  const f=Math.random()<.5,nm=(f?F_NAMES:M_NAMES)[Math.random()*(f?F_NAMES:M_NAMES).length|0],nights=1+(Math.random()*3|0);
  S.gast.push({b:b.id,bed,nm,f,c:GLOOK[Math.random()*GLOOK.length|0],h:GHAIR[Math.random()*GHAIR.length|0],out:H-h+24*nights+9,from:['Bergen','Lübeck','Ribe','Visby','Aalborg','Kiel'][Math.random()*6|0]})}}
function gastCatch(){if(!S||!S.tal)return;const H=Math.floor(gNow());if(S.gastH==null){S.gastH=H;return}if(H<=S.gastH)return;const from=Math.max(S.gastH+1,H-14*24);for(let x=from;x<=H;x++)gastHour(x);S.gastH=H}
{const o=updTraffic;updTraffic=function(dt){o(dt);try{gastCatch()}catch(e){}}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{gastCatch()}catch(e){}return r}}
function gastHtml(b){const gs=gastAt(b),w=workers(b).length,p=Math.round(GPREIS*(talK()==='bucht'?1.25:1)),wk=Math.floor(gNow()/168);
 let h=`<h3>${TLx('Gäste','Guests')} · ${gs.length}/${GBEDS} ${TLx('Zimmer belegt','rooms taken')}</h3>`;
 if(!w)h+=`<p>${TLx('Ohne Personal nimmt die Herberge keine neuen Gäste auf. Wer schon ein Zimmer hat, bleibt bis zur Abreise.','Without staff the inn takes no new guests. Those who already have a room stay until they leave.')}</p>`;
 if(gs.length)h+='<p>'+gs.map(g=>{const n=Math.max(1,Math.round((g.out-gNow())/24));return`<b>${esc(g.nm)} ${esc(herbSur(g))}</b> ${TLx('aus','from')} ${esc(g.from)} · ${esc(herbInfo(g))} · ${TLx(`noch ${n} ${n===1?'Nacht':'Nächte'}`,`${n} more ${n===1?'night':'nights'}`)}`}).join('<br>')+'</p>';
 else if(w)h+=`<p>${TLx('Gerade keine Gäste. Reisende kommen abends zwischen 18 und 21 Uhr.','No guests right now. Travellers arrive in the evening between 6 and 9 pm.')}</p>`;
 h+=`<p>${TLx(`Jeder Gast zahlt morgens <b>${p} Küstentaler</b> pro Nacht. Diese Woche eingenommen: <b>${S.gastW===wk?S.gastSum||0:0}</b>.`,`Every guest pays <b>${p} coast thalers</b> per night in the morning. Taken this week: <b>${S.gastW===wk?S.gastSum||0:0}</b>.`)}</p>`;return h}
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&S.tal&&roomTab==='a'&&(b.type==='talherberge'||b.type==='tauschstand')){const B=$('rB'),tb=B.querySelector('.tabs'),d=document.createElement('div');d.className='card';d.style.cssText='padding:8px 12px;margin:8px 0';
  d.innerHTML=b.type==='talherberge'?gastHtml(b):`<h3>${TLx('Aushangbrett','Notice board')}</h3><p>${TLx('Hier hängen die Tauschangebote aller Dörfer deiner Gruppe.','The trade offers of every village in your group hang here.')}</p><button class="btn" data-brett>${TLx('Zum Aushangbrett','Open the notice board')}</button>`;tb?tb.after(d):B.prepend(d)}}catch(e){}return r}}

// Aushangbrett (Finn): Tauschangebote der Gruppe. Nicht live: Die Liste ist der Stand vom letzten Hinschauen.
// Annehmen fragt sofort beim Brett nach. Hat inzwischen jemand anders zugegriffen, gibt es „schon angenommen“ und niemand bekommt doppelt.
// Testgruppe: Die erfundenen Nachbarn hängen jede Woche je ein Angebot mit ihrer Spezialität aus und greifen auch selbst zu.
// Später mit Server: annehmen = ein Aufruf „setze by=ich, wenn by noch leer“; nur wer ihn gewinnt, bekommt die Ware.
const BRETTMAX=3,BGOODS=['seeeis','forelle','birkensaft','stockfisch','eichenholz','flachs','reet','salz','saat','jungtier'];
const rn=k=>typeof tr==='function'?tr(RES[k].n):RES[k].n;
function brettGet(){const m=metaGet(),g=talGet().grp,w=Math.floor(gNow()/168);let B=m.brett||{w:-1,offers:[],mine:[],seen:0},ch=!m.brett;
 if(g&&B.w!==w){B.w=w;B.offers=(g.nb||[]).map((n,i)=>{const P=TALPL[n.p],give=P&&TALSPEZ[P.k]?TALSPEZ[P.k][0]:'saat',pool=BGOODS.filter(k=>k!==give);return{id:w*10+i,who:n.owner,vil:n.name,give:[give,3+(Math.random()*5|0)],want:[pool[Math.random()*pool.length|0],2+(Math.random()*4|0)],takeAt:Math.random()<.45?gNow()+6+Math.random()*60:1e12,by:null}});B.seen=gNow();ch=true}
 if(ch){m.brett=B;metaSet(m)}return B}
function brettSet(B){const m=metaGet();m.brett=B;metaSet(m)}
function brettGive(vid,k,n){if(vid===(S.vid||0)){S.res[k]=(S.res[k]||0)+n;return}const v=vLoad(vid);if(!v)return;v.res=v.res||{};v.res[k]=(v.res[k]||0)+n;vStore(v)}
function brettTick(){const B=brettGet(),g=talGet().grp,now=gNow(),nbG=new Set((g&&g.nb||[]).map(n=>TALPL[n.p]&&TALSPEZ[TALPL[n.p].k]?TALSPEZ[TALPL[n.p].k][0]:null));let ch=false;
 for(const o of B.mine){if(o.done||o.back)continue;if(o.acceptAt==null)o.acceptAt=nbG.has(o.want[0])?o.t0+12+Math.random()*48:1e12;if(now>=o.acceptAt){const nb=(g.nb||[]).find(n=>TALPL[n.p]&&TALSPEZ[TALPL[n.p].k]&&TALSPEZ[TALPL[n.p].k][0]===o.want[0]);o.done=nb?nb.owner:'?';brettGive(o.vid,o.want[0],o.want[1]);news(TLx(`${o.done} hat dein Angebot am Aushangbrett angenommen: ${o.want[1]} ${rn(o.want[0])} sind angekommen.`,`${o.done} took your offer on the notice board: ${o.want[1]} ${rn(o.want[0])} have arrived.`));ch=true}}
 if(ch){brettSet(B);save()}return B}
function brettModal(){const B=brettTick(),now=gNow(),hasStand=S.tal&&S.b.some(b=>b.type==='tauschstand'&&built(b));
 const vis=B.offers.filter(o=>!o.by&&!(o.takeAt<=B.seen)),open=B.mine.filter(o=>!o.done&&!o.back);
 let h=`<h1>${TLx('Aushangbrett','Notice board')}</h1><p>${TLx('Biete gegen Suche: Tauschangebote aller Dörfer deiner Gruppe. Die Zettel zeigen den Stand von','Offer for want: trade offers from every village in your group. The notes show the state of')} ${TLx('vorhin','earlier')} · <button class="btn light" data-brettre>${TLx('Neu anschauen','Look again')}</button></p>`;
 if(!hasStand)h+=`<p><b>${TLx('Zum Annehmen und Aushängen braucht dieses Küstendorf einen Tauschstand.','To accept or post offers, this coastal village needs a trading stall.')}</b></p>`;
 h+=`<h3>${TLx('Angebote der Nachbarn','Neighbours’ offers')}</h3>`;if(!vis.length)h+=`<p>${TLx('Gerade hängt nichts Neues.','Nothing new is up right now.')}</p>`;
 for(const o of vis){const have=Math.floor(S.res[o.want[0]]||0);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${o.give[1]} ${esc(rn(o.give[0]))}</b> ${TLx('gegen','for')} <b>${o.want[1]} ${esc(rn(o.want[0]))}</b><span>${esc(o.who)} · ${esc(o.vil)} · ${TLx(`du hast ${have}`,`you have ${have}`)}</span></div><button class="btn" data-brettok="${o.id}"${!hasStand||have<o.want[1]?' disabled':''}>${TLx('Annehmen','Accept')}</button></div>`}
 h+=`<h3>${TLx('Deine Aushänge','Your notes')} · ${open.length}/${BRETTMAX}</h3>`;
 for(const o of open)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${o.give[1]} ${esc(rn(o.give[0]))}</b> ${TLx('gegen','for')} <b>${o.want[1]} ${esc(rn(o.want[0]))}</b><span>${esc((villages().find(v=>v.id===o.vid)||{}).name||'')} · ${TLx('wartet auf jemanden','waiting for someone')}</span></div><button class="btn light" data-brettback="${o.id}">${TLx('Abnehmen','Take down')}</button></div>`;
 const mine=BGOODS.filter(k=>(S.res[k]||0)>=1);
 if(hasStand&&open.length<BRETTMAX&&mine.length){const op=ks=>ks.map(k=>`<option value="${k}">${esc(rn(k))}</option>`).join('');
  h+=`<div class="opt" style="grid-template-columns:1fr"><div><b>${TLx('Neuer Aushang','New note')}</b><span>${TLx('Was du anbietest, kommt sofort aus dem Lager und liegt beim Brett, bis jemand annimmt oder du den Zettel abnimmst.','What you offer leaves your store at once and waits at the board until someone accepts or you take the note down.')}</span></div>
   <div class="row" style="flex-wrap:wrap;gap:6px;align-items:center">${TLx('Biete','Offer')} <input id="bgN" type="number" min="1" max="20" value="3" style="width:52px"> <select id="bgK">${op(mine)}</select> ${TLx('gegen','for')} <input id="bwN" type="number" min="1" max="20" value="3" style="width:52px"> <select id="bwK">${op(BGOODS)}</select> <button class="btn" data-brettpost>${TLx('Aushängen','Post')}</button></div></div>`}
 else if(hasStand&&!mine.length)h+=`<p>${TLx('Zum Aushängen fehlt dir noch Ware: Spezialitäten, Saatgut oder Jungtiere.','You have no goods to offer yet: specialities, seed or young animals.')}</p>`;
 h+=`<div class="row"><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`;modal(h)}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);
 if(G('[data-brettre]')){const B=brettGet();B.seen=gNow();for(const o of B.offers)if(!o.by&&o.takeAt<=B.seen){const g=talGet().grp,ot=(g&&g.nb||[]).filter(n=>n.owner!==o.who);o.by=ot.length?ot[Math.random()*ot.length|0].owner:'?'}brettSet(B);brettModal();return}
 const ok=G('[data-brettok]');if(ok){const B=brettGet(),o=B.offers.find(x=>x.id===+ok.dataset.brettok);if(!o)return;
  if(o.by||o.takeAt<=gNow()){if(!o.by){const g=talGet().grp,ot=(g&&g.nb||[]).filter(n=>n.owner!==o.who);o.by=ot.length?ot[Math.random()*ot.length|0].owner:'?'}brettSet(B);toast(TLx(`Geht nicht mehr: ${o.by} hat das Angebot schon angenommen.`,`Too late: ${o.by} has already accepted this offer.`));brettModal();return}
  if((S.res[o.want[0]]||0)<o.want[1])return;
  cfAsk(TLx(`<b>${o.want[1]} ${esc(rn(o.want[0]))}</b> gegen <b>${o.give[1]} ${esc(rn(o.give[0]))}</b> von ${esc(o.who)} tauschen?`,`Trade <b>${o.want[1]} ${esc(rn(o.want[0]))}</b> for <b>${o.give[1]} ${esc(rn(o.give[0]))}</b> from ${esc(o.who)}?`),()=>{
   const B2=brettGet(),o2=B2.offers.find(x=>x.id===o.id);if(!o2||o2.by||o2.takeAt<=gNow()){toast(TLx('Geht nicht mehr: Jemand war schneller.','Too late: someone was quicker.'));brettModal();return}
   if((S.res[o2.want[0]]||0)<o2.want[1])return;o2.by=LANG==='en'?'you':'dir';S.res[o2.want[0]]-=o2.want[1];S.res[o2.give[0]]=(S.res[o2.give[0]]||0)+o2.give[1];brettSet(B2);save();metaTouch();
   toast(TLx(`Getauscht: ${o2.give[1]} ${rn(o2.give[0])} sind im Lager.`,`Traded: ${o2.give[1]} ${rn(o2.give[0])} are in your store.`));brettModal()});return}
 const bk=G('[data-brettback]');if(bk){const B=brettGet(),o=B.mine.find(x=>x.id===+bk.dataset.brettback);if(!o||o.done||o.back)return;o.back=1;brettGive(o.vid,o.give[0],o.give[1]);brettSet(B);save();toast(TLx('Zettel abgenommen, die Ware ist zurück im Lager.','Note taken down, the goods are back in store.'));brettModal();return}
 if(G('[data-brettpost]')){const gk=$('bgK').value,wk=$('bwK').value,gn=Math.max(1,Math.min(20,$('bgN').value|0)),wn=Math.max(1,Math.min(20,$('bwN').value|0));if(gk===wk){toast(TLx('Biete und Suche müssen verschieden sein.','Offer and want must differ.'));return}
  if((S.res[gk]||0)<gn){toast(TLx(`Du hast nur ${Math.floor(S.res[gk]||0)} ${rn(gk)}.`,`You only have ${Math.floor(S.res[gk]||0)} ${rn(gk)}.`));return}
  const B=brettGet();if(B.mine.filter(o=>!o.done&&!o.back).length>=BRETTMAX)return;S.res[gk]-=gn;B.mine.push({id:Date.now(),vid:S.vid||0,give:[gk,gn],want:[wk,wn],t0:gNow()});brettSet(B);save();metaTouch();toast(TLx('Dein Zettel hängt am Brett.','Your note is up on the board.'));brettModal();return}
 if(G('[data-brett]')){brettModal();return}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#rB [data-brett]')){e.stopPropagation();brettModal()}else if(e.target.closest&&e.target.closest('#rB [data-sello],#pB [data-sello]')){e.stopPropagation();sellModal()}},true);
{const o=talMenuHtml;talMenuHtml=function(){let h=o();if(S.tal)h=h.replace('</div>',`<button class="btn light" data-brett>${TLx('Aushangbrett','Notice board')}</button></div>`);return h}}
{const o=updTraffic;let T0=0;updTraffic=function(dt){o(dt);const n=performance.now();if(S&&S.tal&&n-T0>5000){T0=n;try{brettTick()}catch(e){}}}}

// ===== 6.64 (Finn): neu starten an der Küste, Spezialitäten verkaufen, echte Gruppen mit Code und Leiter, mehrere Gruppen =====
// Speicher: meta.tal = {cur, G:{[code]:{grp,tv,p}}}. TEST = Testkarte mit erfundenen Nachbarn (nur auf diesem Gerät).
// Echte Gruppen laufen über Supabase (SQL in SUPABASE.md, Funktionen fw_g_* und fw_o_*), Zugang = eigene Id + Geheimnis wie bei der Rangliste.
function talStore(){const m=metaGet();let T=m.tal||{},ch=false;
 if(!T.G){const code=T.grp&&T.grp.code||'TEST';T={cur:code,G:{[code]:{grp:T.grp,tv:T.tv||[],p:T.p}}};ch=true}
 if(!T.G.TEST){T.G.TEST={tv:[]};ch=true}const X=T.G.TEST;if(!X.grp){X.grp={code:'TEST',name:TALTEST.name,nb:TALTEST.nb.filter(n=>!(X.tv||[]).some(o=>o.p===n.p)).map(n=>Object.assign({},n))};ch=true}
 if(!T.cur||!T.G[T.cur]){T.cur='TEST';ch=true}if(ch){m.tal=T;metaSet(m)}return[m,T]}
function talCode(T){T=T||talStore()[1];if(S&&S.tal){for(const k in T.G)if((T.G[k].tv||[]).some(o=>o.vid===(S.vid||0)))return k}return T.cur}
talGet=function(){const[m,T]=talStore(),c=talCode(T),t=T.G[c];t.tv=(t.tv||[]).filter(o=>m.vs.some(v=>v.id===o.vid));return t};
talSet=function(o){const[m,T]=talStore();T.G[talCode(T)]=o;m.tal=T;metaSet(m);TALIMG=null;TALCACHE={};TALWD=null;TISK=null};
function talTvAll(){const[m,T]=talStore(),out=[];for(const k in T.G)for(const o of(T.G[k].tv||[]))if(m.vs.some(v=>v.id===o.vid))out.push(Object.assign({g:k},o));return out}
talIsTv=function(id){return talTvAll().some(t=>t.vid===id)};
wandTargets=function(){const cur=S.vid||0,ids=[0,...talTvAll().map(o=>o.vid)];return ids.filter(id=>id!==cur&&villages().some(v=>v.id===id))};
talJoin=function(code){code=String(code||'').trim().toUpperCase();const[m,T]=talStore();if(!T.G[code])return false;T.cur=code;m.tal=T;metaSet(m);TALIMG=null;TALWD=null;TISK=null;return true};
talLeave=function(){};
const talReal=()=>{const g=talGet().grp;return!!(g&&g.real)};

// Einmal neu starten (Finn, 19.12.): alle bisherigen Küstendörfer weg, sie hatten noch Gebäude aus dem Heimatdorf
function talResetOnce(){const m=metaGet();if(m.talRS)return;const ids=new Set();
 for(const v of m.vs)if(v.id!==0){const s=v.id===(S.vid||0)?S:vLoad(v.id);if(s&&s.tal)ids.add(v.id)}
 if(ids.has(S.vid||0)){try{switchVillage(0)}catch(e){}}if(ids.has(S.vid||0))return;
 const m2=metaGet();m2.vs=m2.vs.filter(v=>!ids.has(v.id));for(const id of ids){try{localStorage.removeItem(vKey(id))}catch(e){}}
 m2.wand=(m2.wand||[]).filter(w=>!ids.has(w.from)).map(w=>ids.has(w.to)?Object.assign(w,{to:0}):w);delete m2.tal;delete m2.brett;delete m2.tsend;m2.talRS=1;metaSet(m2);
 TALIMG=null;TALWD=null;TISK=null;if(ids.size){try{news(TLx('Die Nordküste startet neu: Die alten Küstendörfer sind abgebaut. Such dir einen Platz und gründe frisch.','The North Coast starts afresh: the old coastal villages are gone. Pick a plot and found a new one.'))}catch(e){}try{save();updHud()}catch(e){}}}
try{if(S&&!window.VISIT)talResetOnce()}catch(e){}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{if(!window.VISIT)setTimeout(()=>{try{talResetOnce()}catch(e){}},0)}catch(e){}return r}}

// ---------- 6.65 (Finn): feste Preise je Spieler, wachsen mit dem Spielstand ----------
// Jeder Preis = Küstentaler (fest) + Punkte daheim (× Fortschritt PF, an der Kate daheim geankert).
// Mitspieler sind in beide Richtungen günstiger als der Händler: Verkauf an Spieler bringt mehr, Kauf bei Spielern kostet weniger.
// Wer weit ist, bekommt beim Verkauf viele Punkte; wer am Anfang steht, kauft für wenig. Punkte daheim aus Verkäufen: gedeckelt pro Woche über alle Gruppen.
function PF(){const h=(S.vid||0)===0?S:vLoad(0),kp=h&&h.kateP;return kp?Math.max(1,kp/BT.kate.cost):S&&S.talKP?Math.max(1,S.talKP/BT.kate.cost):1}
const PR={pcSell:[4,1.2],plSell:[6,1.8],plBuy:[7,2],pcBuy:[10,3]};
function price(k,kind,n){const v=RES[k].v,[a,b]=PR[kind];n=n||1;return{kt:Math.round(a*v)*n,hp:Math.round(b*v*PF()*10)/10*n}}
const prTxt=p=>`${p.kt} ${TLx('Taler','thalers')} + ${fmtP(Math.round(p.hp*10)/10)} ${TLx('Pkt. daheim','home pts')}`;
function sellCap(){return Math.round(BT.kate.cost*PF())}
function sellLeft(){const m=metaGet(),w=Math.floor(gNow()/168),q=m.hsell;return Math.max(0,Math.round((sellCap()-(q&&q.w===w?q.n:0))*10)/10)}
function homeAdd(n){if((S.vid||0)===0){S.pts=Math.round((S.pts+n)*10)/10}else{const h=vLoad(0);if(!h)return;h.pts=Math.round(((+h.pts||0)+n)*10)/10;vStore(h)}THP=null}
function homeEarn(n){const got=Math.min(n,sellLeft());if(got<=0)return 0;homeAdd(got);const m=metaGet(),w=Math.floor(gNow()/168);m.hsell={w,n:Math.round(((m.hsell&&m.hsell.w===w?m.hsell.n:0)+got)*10)/10};metaSet(m);return got}
function sellNow(k,n){if(!S.tal||!RES[k]||!RES[k].tal)return null;n=Math.min(n|0,Math.floor(S.res[k]||0));if(n<1)return null;const p=price(k,'pcSell',n);S.res[k]-=n;S.pts+=p.kt;const hp=homeEarn(p.hp);save();metaTouch();updHud();return{kt:p.kt,hp}}
function buyNow(k,n){if(!S.tal||!RES[k])return null;const p=price(k,'pcBuy',n);if(S.pts<p.kt||talHomePts()<p.hp)return null;if(!talHomePay(p.hp))return null;S.pts-=p.kt;S.res[k]=(S.res[k]||0)+n;save();metaTouch();updHud();return p}
{const st=document.createElement('style');st.textContent='@media (max-width:480px){#mC .opt:has(>[data-sell]),#mC .opt:has(>[data-buy]),#mC .opt:has(>[data-rbok]){grid-template-columns:minmax(0,1fr)!important}}';document.head.appendChild(st)}// 6.79: schmale Handys: Preis unter die Ware statt in eine zerquetschte Spalte
function sellModal(){const ks=BGOODS.filter(k=>(S.res[k]||0)>=1),stand=S.b.some(b=>b.type==='tauschstand'&&built(b)),left=sellLeft();
 let h=`<h1>${TLx('Handel am Tauschstand','Trading at the stall')}</h1><p>${TLx(`Feste Preise, passend zu deinem Spielstand. Beim <b>Händler</b> geht es immer, bei <b>Mitspielern</b> am Aushangbrett ist es in beide Richtungen günstiger. Punkte daheim aus Verkäufen gibt es diese Woche noch <b>${fmtP(left)} von ${fmtP(sellCap())}</b>, für alle Gruppen zusammen.`,`Fixed prices that match your progress. The <b>trader</b> always buys and sells; with <b>fellow players</b> at the notice board it is cheaper both ways. Home points from sales left this week: <b>${fmtP(left)} of ${fmtP(sellCap())}</b>, for all groups together.`)}</p>`;
 if(!stand)h+=`<p><b>${TLx('Handeln geht am Tauschstand. Bau zuerst einen.','Trading happens at the trading stall. Build one first.')}</b></p>`;
 else{h+=`<h3>${TLx('An den Händler verkaufen','Sell to the trader')}</h3>`;if(!ks.length)h+=`<p>${TLx('Im Lager liegt nichts zum Verkaufen.','Nothing to sell in store.')}</p>`;
  for(const k of ks){const a=Math.floor(S.res[k]),n=Math.min(5,a);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(rn(k))}</b><span>${a} ${TLx('im Lager','in store')} · ${TLx('Mitspieler zahlen','players pay')} ${prTxt(price(k,'plSell',n))}</span></div><button class="btn" data-sell="${k},${n}">${n} → ${prTxt(price(k,'pcSell',n))}</button></div>`}
  h+=`<h3>${TLx('Beim Händler kaufen','Buy from the trader')}</h3>`;for(const k of BGOODS){const p=price(k,'pcBuy',5),can=S.pts>=p.kt&&talHomePts()>=p.hp;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(rn(k))}</b><span>${TLx('bei Mitspielern','from players')} ${prTxt(price(k,'plBuy',5))}</span></div><button class="btn light" data-buy="${k},5"${can?'':' disabled'}>5 ${TLx('für','for')} ${prTxt(p)}</button></div>`}}
 h+=`<div class="row"><button class="btn light" data-brett>${TLx('Zum Aushangbrett','Notice board')}</button><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`;modal(h)}
$('mC').addEventListener('click',e=>{let b=e.target.closest('[data-sell]');if(b){const[k,n]=b.dataset.sell.split(','),N=+n;
  cfAsk(TLx(`${N} ${esc(rn(k))} an den Händler verkaufen für ${prTxt(price(k,'pcSell',N))}?`,`Sell ${N} ${esc(rn(k))} to the trader for ${prTxt(price(k,'pcSell',N))}?`),()=>{const r=sellNow(k,N);if(r)toast(TLx(`Verkauft: +${r.kt} Küstentaler, +${fmtP(r.hp)} Punkte daheim`,`Sold: +${r.kt} coast thalers, +${fmtP(r.hp)} home points`));sellModal()});return}
 b=e.target.closest('[data-buy]');if(b){const[k,n]=b.dataset.buy.split(','),N=+n;cfAsk(TLx(`${N} ${esc(rn(k))} beim Händler kaufen für ${prTxt(price(k,'pcBuy',N))}?`,`Buy ${N} ${esc(rn(k))} from the trader for ${prTxt(price(k,'pcBuy',N))}?`),()=>{const r=buyNow(k,N);toast(r?TLx(`Gekauft: ${N} ${rn(k)}`,`Bought: ${N} ${rn(k)}`):TLx('Dafür reicht das Geld nicht.','Not enough money.'));sellModal()});return}
 if(e.target.closest('[data-sello]'))sellModal()});
{const o=talMenuHtml;talMenuHtml=function(){let h=o();if(S.tal)h=h.replace('</div>',`<button class="btn light" data-sello>${TLx('Handel am Tauschstand','Trading at the stall')}</button></div>`);return h}}
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&S.tal&&roomTab==='a'&&b.type==='tauschstand'){const x=$('rB').querySelector('[data-brett]');if(x&&!x.parentNode.querySelector('[data-sello]')){const y=document.createElement('button');y.className='btn light';y.dataset.sello='1';y.textContent=TLx('Händler','Trader');y.style.marginLeft='6px';x.after(y)}}}catch(e){}return r}}

// ---------- echte Gruppen ----------
function gAcc(){let a=null;try{a=JSON.parse(localStorage.getItem('fw_gacc')||'null')}catch(e){}if(!a||!a.id){const c=lbCfg();a={id:lbUuid(),secret:lbRand(24),name:(c&&c.name)||''};try{localStorage.setItem('fw_gacc',JSON.stringify(a))}catch(e){}}return a}
function gAccSet(a){try{localStorage.setItem('fw_gacc',JSON.stringify(a))}catch(e){}}
async function gRpc(fn,body){const a=gAcc();return lbRpc(fn,Object.assign({p_id:a.id,p_secret:a.secret},body))}
const gErr=e=>/HTTP 404/.test(String(e&&e.message))?TLx('Der Gruppen-Server ist noch nicht eingerichtet.','The group server is not set up yet.'):TLx('Keine Verbindung zum Gruppen-Server. Später nochmal versuchen.','No connection to the group server. Try again later.');
const gSeed=id=>{let h=7;for(const ch of String(id))h=(h*31+ch.charCodeAt(0))%100000;return h};
function gEntry(code){const[m,T]=talStore();return[m,T,T.G[code]]}
// Stand holen: Mitglieder → Nachbarn auf der Karte, Angebote → Aushangbrett. Angenommene eigene Angebote werden dabei abgeholt.
// Läuft schon eine Abfrage, bekommen alle dasselbe Ergebnis. fresh = erst danach neu fragen (nach dem Reservieren, sonst käme der Stand von davor zurück).
let GSYNC={};
function gSync(code,quiet,fresh){if(!code||code==='TEST')return Promise.resolve(null);if(GSYNC[code])return fresh?GSYNC[code].then(()=>gSync(code,quiet)):GSYNC[code];return GSYNC[code]=gSyncRun(code,quiet).finally(()=>{GSYNC[code]=0})}
async function gSyncRun(code,quiet){try{const r=await gRpc('fw_g_state',{p_code:code});const[m,T,E]=gEntry(code);if(!E)return null;const me=gAcc().id;
  if(!r){E.grp.gone=1;E.grp.nb=[];m.tal=T;metaSet(m);TALWD=null;TALIMG=null;return'gone'}
  E.grp=Object.assign(E.grp||{},{code,name:r.name,real:1,leader:r.leader,members:r.members,offers:r.offers,bans:r.bans||[],at:Date.now(),gone:0});
  const ov=talOvRaw(),mine=r.members.find(x=>x.player===me),los=x=>!x.vname&&!x.info,old=E.p,clash=ov&&r.members.find(x=>x.player!==me&&x.plot===ov.p),was=E.grp.clash;
  // 7.10: Welcher Platz für wen reserviert ist, sagt allein der Server. Eine Vormerkung von vor 7.10 stand nur auf dem Gerät und wird einmal nachgemeldet.
  const nach=!ov&&!E.rs&&old!=null&&mine&&mine.plot==null&&!window.TUT;if(ov)E.p=null;else if(!window.TUT){E.p=mine&&mine.plot!=null?mine.plot:null;E.rs=1}
  E.grp.rv=r.members.filter(x=>x.player!==me&&x.plot!=null&&los(x)).map(x=>({p:x.plot,owner:x.name||'?'}));if(clash)E.grp.clash=clash.name||'?';else delete E.grp.clash;
  E.grp.nb=r.members.filter(x=>x.player!==me&&x.plot!=null&&!los(x)&&!(E.tv||[]).some(o=>o.p===x.plot)).map(x=>{let inf={};try{inf=JSON.parse(x.info||'{}')}catch(e){}return{p:x.plot,owner:x.name||'?',name:x.vname||'…',pop:x.pop||0,seed:gSeed(x.player),bl:inf.bl,rd:inf.rd,fs:inf.fs,da:inf.da,kf:inf.kf,li:typeof inf.li==='string'?inf.li:undefined,pl:x.player,real:1}});
  m.tal=T;metaSet(m);TALWD=null;TALIMG=null;TALCACHE={};if(nach)setTimeout(()=>gReserve(old),0);
  if(clash&&!was)toast(TLx(`${talName(ov.p)} gehört auf der Karte „${r.name}“ schon ${clash.name}. Mehr dazu unter Online → Karte.`,`On the map “${r.name}”, ${talName(ov.p)} already belongs to ${clash.name}. See Online → Map.`));
  if(ov&&mine&&mine.plot==null&&!clash&&!window.TUT)gMe(code,ov.p).catch(()=>{});
  for(const o of r.offers)if(o.seller===me&&o.taker&&!o.collected){try{if(await gRpc('fw_o_collect',{p_offer:o.id}))gDeliver(o)}catch(e){}}
  return'ok'}catch(e){if(!quiet)toast(gErr(e));return null}finally{GSYNC[code]=0}}
function gDeliver(o){const m=metaGet(),rec=(m.bown||{})[o.id]||{},vid=rec.vid!=null&&villages().some(v=>v.id===rec.vid)?rec.vid:(S.vid||0),k=o.want_k,n=o.want_n;
 const put=s=>{if(k==='kt')s.pts=(+s.pts||0)+n;else{s.res=s.res||{};s.res[k]=(s.res[k]||0)+n}};if(vid===(S.vid||0)){put(S);save()}else{const s=vLoad(vid);if(s){put(s);vStore(s)}}
 if(m.bown){delete m.bown[o.id];metaSet(m)}const what=k==='kt'?`${n} ${TLx('Küstentaler','coast thalers')}`:`${n} ${rn(k)}`;news(TLx(`${o.by||'Jemand'} hat dein Angebot am Aushangbrett angenommen: ${what} sind angekommen.`,`${o.by||'Someone'} accepted your offer on the notice board: ${what} arrived.`))}
// Eigenen Platz und Dorf melden (Häuser und Wege fürs Bild der anderen)
let GME={};
function gInfo(){if(!S.tal)return'';const ox=S.tal.ox,oy=S.tal.oy,bl=S.b.filter(b=>BT[b.type]).map(b=>[b.type,b.x+ox,b.y+oy,b.rot||0,b.v||0,...(b.ent?[b.ent[0]-b.x+1+(b.ent[1]-b.y+1)*10]:[])]),rd=[];// letzte Zahl: Eingangsfeld neben dem Haus
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){if(ROAD[x+y*GW]){const X=GX0+x+ox,Y=GY0+y+oy;if(X>=0&&Y>=0&&X<TALW&&Y<TALH)rd.push(X+Y*TALW)}}return JSON.stringify({bl:bl.slice(0,300),rd:rd.slice(0,3000)})}
async function gMe(code,plot,force){if(!code||code==='TEST')return'ok';const n=Date.now();if(!force&&n-(GME[code]||0)<10*60e3)return null;GME[code]=n;const a=gAcc();
 let I;if(S.tal&&talInOv()){I={vname:S.vname||'',pop:pop(),info:gInfo()};try{localStorage.setItem('fw_ovinfo',JSON.stringify(I))}catch(e){}}else{try{I=JSON.parse(localStorage.getItem('fw_ovinfo')||'null')}catch(e){}if(!I||!talOvRaw())I={vname:'',pop:0,info:''}}
 return gRpc('fw_g_me',{p_code:code,p_name:a.name||'',p_plot:plot==null?null:plot,p_vname:I.vname,p_pop:I.pop,p_info:I.info})}
{const o=updTraffic;let T1=0;updTraffic=function(dt){o(dt);const n=performance.now();if(S&&S.tal&&!window.VISIT&&n-T1>60e3){T1=n;try{const c=talCode();if(talInOv()&&navigator.onLine!==false){for(const k of gRealCodes())gMe(k,S.tal.p).then(r=>{if(r==='belegt')gSync(k,true)}).catch(()=>{});if(c!=='TEST'&&Date.now()-((talGet().grp||{}).at||0)>10*60e3)gSync(c,true)}}catch(e){}}}}
// Nachbarn aus echten Gruppen: ihre echten Häuser und Wege statt erfundener
{const o=talFake;talFake=function(n){if(!n.bl)return o(n);const pc=n.p%TALC,pr=n.p/TALC|0,RM=talRoads(),RS=new Set(n.rd||[]),OD=TRDOLD.map(q=>q[0]+q[1]*TALW).filter(j=>!RM[j]&&(j%TALW/TALP|0)===pc&&((j/TALW|0)/TALP|0)===pr),
 // 6.99 Nur wer den ganzen alten Bogen meldet, hat ihn noch; einzelne Felder davon sind eigene Wege und bleiben
 old=new Set(OD.filter(j=>RS.has(j)).length>OD.length*.6?OD:[]),rd=(n.rd||[]).filter(j=>RM[j]||!old.has(j)&&!TRCUTS.has(j)).map(i=>[i%TALW,i/TALW|0]),bs=[];// 6.80: Mitspieler mit altem Stand melden noch den alten Straßenbogen
 
 for(const[type,x,y,rot,v,en]of n.bl){const d=BT[type];if(!d)continue;bs.push({x,y,w:rot&1?d.h:d.w,h:rot&1?d.w:d.h,k:d.kind,type,rot,v,e:en>=0?[x-1+en%10,y-1+(en/10|0)]:null})}return{rd,bs,cx:pc*TALP+48,cy:pr*TALP+48}}}
// Gründen in einer echten Gruppe: erst den Platz beim Server sichern
async function gFound(i){if(!gRealCodes().length)return true;return gReserve(i,1)}
// ---------- 7.10 (Finn): Plätze sofort auf dem Server reservieren und beim Antippen frisch nachfragen ----------
// fw_g_claim sperrt alle eigenen Gruppen und vergibt den Platz in allen zugleich oder in keiner; dazu erlaubt fw_gmembers_plot jeden Platz je Gruppe nur einmal.
// Zwei Leute können denselben Platz also nie beide bekommen: Wer zuerst ankommt, hat ihn, der andere erfährt es sofort.
const gTaken=i=>{if(window.TUT&&!window.TUTK)return[];const o=[],T=talStore()[1],me=gAcc().id;for(const k of gRealCodes()){const g=T.G[k].grp,x=(g.members||[]).find(q=>q.plot===i&&q.player!==me);if(x)o.push({k,name:x.name||'?',map:g.name||k})}const c=talCode(T);if(talOvRaw())return o.filter(x=>x.k===c);return o.sort((a,b)=>(b.k===c)-(a.k===c))};
function gTakenHtml(i){const L=gTaken(i),h=L[0],here=h.k===talCode();return`<p><b>${here?TLx(`Reserviert von ${esc(h.name)}.`,`Reserved by ${esc(h.name)}.`):TLx(`Auf der Karte „${esc(h.map)}“ schon an ${esc(h.name)} vergeben.`,`Already taken by ${esc(h.name)} on the map “${esc(h.map)}”.`)}</b></p><p class="lt">${talOvRaw()?TLx('Hier steht bald ein Dorf.','A village will stand here soon.'):here?TLx('Hier steht bald ein Dorf. Such dir einen anderen Platz.','A village will stand here soon. Pick another plot.'):TLx('Dein Küstendorf steht auf allen deinen Karten am selben Platz, darum muss er überall frei sein.','Your coastal village stands on the same plot on all your maps, so it has to be free everywhere.')}</p>`}
let GCHK={at:0,busy:null,err:false};
const gCheckOn=()=>!window.TUT&&!window.VISIT&&!talOvRaw()&&gRealCodes().length>0;
function gCheckHtml(){if(!gCheckOn())return'';if(GCHK.err)return`<p><b>${TLx('Keine Verbindung.','No connection.')}</b> ${TLx('Ob der Platz frei ist, weiß nur der Server.','Only the server knows whether this plot is free.')}</p><button class="btn light" data-talcheck>${TLx('Noch einmal fragen','Ask again')}</button>`;
 return Date.now()-GCHK.at>20e3?`<button class="btn" disabled>${TLx('Prüft, ob der Platz frei ist…','Checking whether the plot is free…')}</button>`:''}
function gRedraw(){if($('modal').hidden||!$('talCv'))return;const g=$('talGrp'),i=$('talInfo');if(g)g.innerHTML=talGrpHtml();if(i)i.innerHTML=talInfoHtml();talDraw();talZoom()}
function gCheck(){if(GCHK.busy)return GCHK.busy;return GCHK.busy=Promise.all(gRealCodes().map(k=>gSync(k,true))).then(L=>{GCHK.err=L.some(x=>!x);if(!GCHK.err)GCHK.at=Date.now()}).finally(()=>{GCHK.busy=null;gRedraw()})}
// Beim Antippen gilt höchstens ein 2 Sekunden alter Stand, sonst wird neu gefragt (der Knopf wartet so lange)
function gCheckMaybe(){if(!gCheckOn()||GCHK.busy)return;if(Date.now()-GCHK.at>2e3){GCHK.at=0;GCHK.err=false;gCheck()}}
// Solange die Karte offen ist, alle 15 Sekunden nachsehen, ob inzwischen jemand einen Platz genommen hat
setInterval(()=>{try{if(document.hidden||$('modal').hidden||!$('talCv')||!gCheckOn()||navigator.onLine===false)return;gCheck()}catch(e){}},15e3);
function gSetP(p){const[m,T]=talStore();for(const k of gRealCodes()){T.G[k].p=p;T.G[k].rs=1}m.tal=T;metaSet(m);TALIMG=null;TALCACHE={}}
let GRSV=false;
async function gReserve(i,still){if(GRSV)return false;GRSV=true;let same=false;try{let r;try{r=await gRpc('fw_g_claim',{p_plot:i})}catch(e){if(!/HTTP 5/.test(String(e&&e.message)))throw e;r=await gRpc('fw_g_claim',{p_plot:i})}
  const all=()=>Promise.all(gRealCodes().map(k=>gSync(k,true,true)));
  if(r==='ok'){gSetP(i);if(!still)toast(TLx(`${talName(i)} ist für dich reserviert.`,`${talName(i)} is reserved for you.`));if(!still)await all();else same=true;return true}
  if(String(r).startsWith('belegt')){await all();const w=gTaken(i)[0];toast(w?TLx(`Zu spät: ${talName(i)} hat schon ${w.name} (Karte „${w.map}“). Such dir einen anderen Platz.`,`Too late: ${w.name} already has ${talName(i)} (map “${w.map}”). Pick another plot.`):TLx(`${talName(i)} ist gerade vergeben worden. Such dir einen anderen Platz.`,`${talName(i)} has just been taken. Pick another plot.`));return false}
  toast(TLx('Das hat nicht geklappt.','That did not work.'));return false}catch(e){toast(gErr(e));return false}finally{GRSV=false;GCHK.at=Date.now();GCHK.err=false;if(!same)gRedraw()}}
async function gRelease(){try{const R=await Promise.all(gRealCodes().map(k=>gMe(k,-1,true)));if(R.some(r=>r!=='ok'))throw new Error('nein');gSetP(null);toast(TLx('Reservierung aufgehoben.','Reservation cancelled.'))}catch(e){toast(gErr(e))}await Promise.all(gRealCodes().map(k=>gSync(k,true,true)));gRedraw()}
// Neue Gruppe oder Beitritt: Küstendorf melden bzw. die Reservierung auf die neue Karte mitnehmen
async function gCarry(c){const ov=talOvRaw();if(ov){try{await gMe(c,ov.p,true)}catch(e){}return}const T=talStore()[1],k=gRealCodes().find(k=>k!==c&&T.G[k].p!=null);if(k)await gReserve(T.G[k].p,1)}
document.addEventListener('click',e=>{const G=s=>e.target.closest&&e.target.closest(s);let x;if(!gCheckOn()||talOv())return;
 if(x=G('[data-talpick]')){e.stopPropagation();e.preventDefault();if(!talOK())return;x.disabled=true;x.textContent=TLx('Reserviert…','Reserving…');gReserve(+x.dataset.talpick)}
 else if(x=G('[data-talfree]')){x.disabled=true;gRelease()}
 else if(G('[data-talcheck]')){GCHK.err=false;GCHK.at=0;gCheck();gRedraw()}},true);
// Liste der Karten und Gruppenverwaltung im Kartenfenster
talGrpHtml=function(){const[m,T]=talStore(),cur=talCode(T),me=gAcc().id,g=(T.G[cur]||{}).grp||{};
 let h=`<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:4px">`;for(const k in T.G){if(k==='__solo'||k==='TEST')continue;const G=T.G[k].grp||{},nm=G.name||k;h+=`<button class="btn ${k===cur?'':'light '}mini" data-gpick="${esc(k)}"${S.tal&&!talInOv()&&k!==cur?' disabled':''}>${esc(nm)}${G.leader===me?' ★':''}</button>`}
 h+=`<button class="btn light mini" data-gnew>+ ${TLx('Gruppe gründen','Start a group')}</button><button class="btn light mini" data-gjoin>${TLx('Mit Code beitreten','Join with code')}</button></div>`;
 if(S.tal&&!talInOv())h+=`<p class="lt" style="margin:2px 0">${TLx('Dieses Küstendorf spielt in keiner Gruppe mit. Dein Online-Dorf ist ein anderes.','This coastal village plays in no group. Your online village is another one.')}</p>`;
 if(cur==='TEST'){const ov=talOvRaw();h+=`<div class="kasse" style="padding:8px 10px;margin:6px 0"><b>${TLx('Du spielst noch in keiner Gruppe.','You are not in a group yet.')}</b><p style="margin:4px 0 0">${ov?TLx(`Dein Küstendorf steht im ${esc(talName(ov.p))}. Gründe eine Gruppe und teile den Code mit Freunden, oder tritt mit einem Code bei. Dann siehst du hier ihre Dörfer und kannst handeln.`,`Your coastal village is in the ${esc(talName(ov.p))}. Start a group and share the code with friends, or join with a code. Then you see their villages here and can trade.`):TLx('Die Nordküste spielt man mit anderen: Gründe eine Gruppe und teile den Code, oder tritt mit einem Code bei. Danach suchst du dir einen Platz und gründest dein Küstendorf. Dafür braucht es Internet.','The North Coast is played with others: start a group and share the code, or join with a code. Then pick a plot and found your coastal village. This needs internet.')}</p></div>`}
 else if(g.gone)h+=`<p><b>${TLx('Du bist nicht mehr in dieser Gruppe.','You are no longer in this group.')}</b> ${TLx('Dein Küstendorf bleibt dir, die Nachbarn dieser Karte siehst du nicht mehr.','Your coastal village stays yours, but you no longer see this map’s neighbours.')}</p><button class="btn light mini" data-gdrop>${TLx('Aus der Liste nehmen','Remove from list')}</button>`;
 else{const lead=g.leader===me,mem=g.members||[];h+=`<div class="kasse" style="padding:8px 10px;margin:6px 0"><div class="row" style="align-items:center;margin:0;flex-wrap:wrap"><span>${TLx('Code','Code')}: <b style="letter-spacing:2px;font-size:18px">${esc(cur)}</b></span><button class="btn mini" data-gshare>${TLx('Code teilen','Share code')}</button><button class="btn light mini" data-gsync>${TLx('Aktualisieren','Refresh')}</button></div>`;
  h+=`<p style="margin:6px 0 2px">${mem.length}/8 ${TLx('Mitglieder','members')}${g.at?' · '+TLx('Stand','as of')+' '+new Date(g.at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):''}</p>`;
  for(const x of mem){const isL=x.player===g.leader,isMe=x.player===me;h+=`<div class="row" style="align-items:center;margin:2px 0;gap:6px"><span style="flex:1">${isL?'★ ':''}<b>${esc(x.name||'?')}</b>${isMe?' ('+TLx('du','you')+')':''}${x.plot!=null?' · '+esc(talName(x.plot))+(x.vname?' · '+esc(x.vname):'')+(x.vname||x.info?' · '+x.pop+' '+TLx('Einw.','inh.'):' · '+TLx('reserviert','reserved')):' · '+TLx('noch ohne Platz','no plot yet')}</span>${lead&&!isMe?`<button class="btn light mini" data-gkick="${esc(x.player)}" data-gkn="${esc(x.name||'?')}">${TLx('Entfernen','Remove')}</button>`:''}</div>`}
  if(lead&&(g.bans||[]).length){h+=`<p style="margin:8px 0 2px"><b>${TLx('Gesperrt','Blocked')}</b></p>`;for(const x of g.bans)h+=`<div class="row" style="align-items:center;margin:2px 0;gap:6px"><span style="flex:1">${esc(x.name||'?')}</span><button class="btn light mini" data-gunban="${esc(x.player)}" data-gkn="${esc(x.name||'?')}">${TLx('Wieder zulassen','Allow again')}</button></div>`}
  if(g.clash)h+=`<p><b>${TLx(`Dein Platz ist hier an ${esc(g.clash)} vergeben.`,`Your plot belongs to ${esc(g.clash)} here.`)}</b> ${TLx('Dein Küstendorf bleibt dir, aber die anderen auf dieser Karte sehen es nicht. Verlasse die Gruppe oder gründe eine eigene, dort ist dein Platz frei.','Your coastal village stays yours, but the others on this map cannot see it. Leave the group or start your own, where your plot is free.')}</p>`;
  h+=`<div class="row" style="margin:6px 0 0"><button class="btn light mini" data-gleave>${TLx('Gruppe verlassen','Leave group')}</button></div></div>`}
 return h+`<p id="talE" class="lt" style="min-height:1em;margin:0"></p>`};
{const o=talModal;talModal=function(){const r=o.apply(this,arguments);try{const c=$('mC');for(const p of c.querySelectorAll('p.lt'))if(/Gruppen-Codes für echte|Group codes for real/.test(p.textContent))p.remove();const cur=talCode();if(gCheckOn())gCheckMaybe();else if(cur!=='TEST'&&Date.now()-((talGet().grp||{}).at||0)>10e3)gSync(cur,true).then(x=>{if(x&&!$('modal').hidden&&$('talCv'))talModal()})}catch(e){}return r}}
function gNameRow(){const a=gAcc();return`<label style="display:block;margin:6px 0">${TLx('Dein Name für die anderen','Your name for the others')}<br><input id="gNm" maxlength="24" value="${esc(a.name||'')}" style="font:inherit;font-size:16px;padding:7px 10px;border-radius:10px;border:2px solid #2b2238;width:12em"></label>`}
function gTakeName(){const v=($('gNm')||{}).value,[n,err]=lbCheckName(v);if(err){const E=$('gE');if(E)E.textContent=err;return null}const a=gAcc();a.name=n;gAccSet(a);return n}
function gAdd(code,name){const[m,T]=talStore();if(!T.G[code])T.G[code]={tv:[],grp:{code,name,real:1,nb:[]}};T.cur=code;m.tal=T;metaSet(m);TALIMG=null;TALWD=null;TISK=null}
async function gShare(code){const g=(gEntry(code)[2]||{}).grp||{},txt=TLx(`Spiel mit mir an der Nordküste in Frostwald! Gruppe „${g.name||''}“, Code: ${code}`,`Play with me on the North Coast in Frostwald! Group “${g.name||''}”, code: ${code}`);
 try{if(navigator.share){await navigator.share({text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(txt);toast(TLx('Code kopiert.','Code copied.'))}catch(e){toast(TLx(`Code: ${code}`,`Code: ${code}`))}}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);let x;
 if(x=G('[data-gpick]')){if(S.tal&&!talInOv())return;talJoin(x.dataset.gpick);TALSEL=null;TALCACHE={};talModal();return}
 if(G('[data-gnew]')){modal(`<h1>${TLx('Gruppe gründen','Start a group')}</h1><p>${TLx('Du wirst Leiter: Du bekommst den Code zum Weitergeben und kannst Leute aus der Gruppe entfernen und wieder zulassen. Bis zu 8 Leute, jeder mit einem Platz.','You become the leader: you get the code to pass on and can remove people from the group and let them back in. Up to 8 people, each with a plot.')}</p><label style="display:block;margin:6px 0">${TLx('Name der Gruppe','Group name')}<br><input id="gGn" maxlength="30" placeholder="${TLx('z. B. Familie Nord','e.g. The Norths')}" style="font:inherit;font-size:16px;padding:7px 10px;border-radius:10px;border:2px solid #2b2238;width:12em"></label>${gNameRow()}<p id="gE" class="lt" style="min-height:1em"></p><div class="row"><button class="btn" data-gnewgo>${TLx('Gründen','Start')}</button><button class="btn light" data-talopen>${TLx('Zurück','Back')}</button></div>`);return}
 if(x=G('[data-gnewgo]')){const n=gTakeName();if(!n)return;const gn=(($('gGn')||{}).value||'').trim();if(gn&&lbBadName(gn)){$('gE').textContent=TLx('Bitte einen anderen Gruppennamen wählen.','Please choose another group name.');return}x.disabled=true;
  gRpc('fw_g_create',{p_name:n,p_gname:gn||TLx('Nordküste','North Coast')}).then(c=>{if(c==='zuviele'){$('gE').textContent=TLx('Du leitest schon 3 Gruppen oder bist in 6. Mehr geht nicht.','You already lead 3 groups or are in 6. That is the limit.');x.disabled=false;return}if(!c||c==='nein'||!/^[A-Z0-9]{8}$/.test(c)){$('gE').textContent=TLx('Das hat nicht geklappt.','That did not work.');x.disabled=false;return}
   gAdd(c,gn||'Nordküste');gCarry(c).catch(()=>{}).then(()=>gSync(c,true)).then(()=>{talModal();toast(TLx(`Gruppe gegründet. Code: ${c}`,`Group started. Code: ${c}`))})}).catch(er=>{$('gE').textContent=gErr(er);x.disabled=false});return}
 if(G('[data-gjoin]')){modal(`<h1>${TLx('Mit Code beitreten','Join with a code')}</h1><label style="display:block;margin:6px 0">${TLx('Gruppen-Code','Group code')}<br><input id="gCd" maxlength="10" style="font:inherit;font-size:18px;letter-spacing:2px;padding:7px 10px;border-radius:10px;border:2px solid #2b2238;width:8em;text-transform:uppercase"></label>${gNameRow()}<p id="gE" class="lt" style="min-height:1em"></p><div class="row"><button class="btn" data-gjoingo>${TLx('Beitreten','Join')}</button><button class="btn light" data-talopen>${TLx('Zurück','Back')}</button></div>`);return}
 if(x=G('[data-gjoingo]')){const n=gTakeName();if(!n)return;const c=(($('gCd')||{}).value||'').trim().toUpperCase();if(!/^[A-Z0-9]{6,8}$/.test(c)){$('gE').textContent=TLx('Ein Code hat 8 Zeichen.','A code has 8 characters.');return}x.disabled=true;
  gRpc('fw_g_join2',{p_name:n,p_code:c,p_plot:talOv()?talOv().p:null}).then(r=>{const M={belegt:TLx(`In dieser Gruppe ist dein Platz (${talOv()?talName(talOv().p):''}) schon besetzt. Du kannst nur bei Karten mitspielen, auf denen er frei ist.`,`Your plot (${talOv()?talName(talOv().p):''}) is already taken in this group. You can only join maps where it is free.`),unbekannt:TLx('Diesen Code gibt es nicht.','That code does not exist.'),voll:TLx('Die Gruppe ist voll (8 Leute).','The group is full (8 people).'),gesperrt:TLx('Du wurdest aus dieser Gruppe entfernt.','You were removed from this group.'),zuviele:TLx('Du bist schon in 6 Gruppen.','You are already in 6 groups.'),nein:TLx('Das hat nicht geklappt.','That did not work.')};
   if(r!=='ok'){$('gE').textContent=M[r]||M.nein;x.disabled=false;return}gAdd(c,c);gCarry(c).catch(()=>{}).then(()=>gSync(c,true,true)).then(()=>{talModal();toast(TLx('Willkommen in der Gruppe!','Welcome to the group!'))})}).catch(er=>{$('gE').textContent=gErr(er);x.disabled=false});return}
 if(G('[data-gshare]')){gShare(talCode());return}
 if(G('[data-gsync]')){gSync(talCode()).then(r=>{if(r)talModal()});return}
 if(x=G('[data-gkick]')){const pid=x.dataset.gkick,nm=x.dataset.gkn,c=talCode();cfAsk(TLx(`<b>${esc(nm)}</b> aus der Gruppe entfernen? ${esc(nm)} kann mit dem Code erst wieder beitreten, wenn du die Sperre aufhebst.`,`Remove <b>${esc(nm)}</b> from the group? ${esc(nm)} can only rejoin with the code once you lift the block.`),()=>{gRpc('fw_g_kick',{p_code:c,p_target:pid}).then(ok=>{toast(ok?TLx(`${nm} ist nicht mehr in der Gruppe.`,`${nm} is no longer in the group.`):TLx('Das hat nicht geklappt.','That did not work.'));return gSync(c,true)}).then(()=>talModal()).catch(er=>toast(gErr(er)))});return}
 if(x=G('[data-gunban]')){const pid=x.dataset.gunban,nm=x.dataset.gkn,c=talCode();cfAsk(TLx(`<b>${esc(nm)}</b> wieder zulassen? Danach kann ${esc(nm)} mit dem Code wieder beitreten.`,`Allow <b>${esc(nm)}</b> again? ${esc(nm)} can then rejoin with the code.`),()=>{gRpc('fw_g_unban',{p_code:c,p_target:pid}).then(ok=>{toast(ok?TLx(`${nm} darf wieder beitreten.`,`${nm} may join again.`):TLx('Das hat nicht geklappt.','That did not work.'));return gSync(c,true)}).then(()=>talModal()).catch(er=>toast(gErr(er)))});return}
 if(G('[data-gleave]')){const c=talCode();cfAsk(TLx('Die Gruppe verlassen? Dein Küstendorf bleibt dir, nur auf dieser Karte wird dein Platz für andere frei. Als Leiter gibst du die Leitung an das älteste Mitglied ab.','Leave the group? Your coastal village stays yours, only on this map your plot becomes free for others. As leader you hand over to the longest member.'),()=>{gRpc('fw_g_leave',{p_code:c}).then(()=>{const[m,T,E]=gEntry(c);if(E){delete T.G[c];T.cur=gFirst(T);m.tal=T;metaSet(m)}TALWD=null;TALIMG=null;talModal()}).catch(er=>toast(gErr(er)))});return}
 if(G('[data-gdrop]')){const c=talCode();const[m,T,E]=gEntry(c);if(E&&c!=='TEST'){delete T.G[c];T.cur=gFirst(T);m.tal=T;metaSet(m);talModal()}else toast(TLx('Hier stehen noch deine Küstendörfer.','Your coastal villages are still here.'));return}
},true);
