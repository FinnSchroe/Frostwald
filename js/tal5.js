// Gründen-Knopf: in echten Gruppen erst Platz sichern
document.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('[data-talfound]');if(!f||!gRealCodes().length||f.dataset.gok||talOv())return;e.stopPropagation();e.preventDefault();const i=+f.dataset.talfound;f.disabled=true;
 gFound(i).then(ok=>{f.disabled=false;if(ok){const q=document.querySelector(`#mC [data-talfound="${i}"]`)||f;q.dataset.gok='1';q.click();delete q.dataset.gok}})},true);
// Gleich nach dem Gründen melden, damit die anderen das Dorf sehen (bis 7.09 lief das schon vor der Rückfrage ab und kam erst bis zu einer Minute später an)
{const o=talFound;talFound=function(i){const n=o(i);if(n&&!window.TUT)setTimeout(()=>{try{if(talInOv())for(const k of gRealCodes())gMe(k,S.tal.p,true).catch(()=>{})}catch(e){}},900);return n}}
// In einer echten Gruppe hat jeder genau einen Platz
document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('[data-talpick],[data-talfound]');if(!k)return;const ov=talOv();if(ov){e.stopPropagation();e.preventDefault();toast(TLx(`Du hast schon ein Küstendorf im ${talName(ov.p)}. Es spielt auf allen Karten mit, ein zweites gibt es nicht.`,`You already have a coastal village in the ${talName(ov.p)}. It plays on every map, there is no second one.`))}},true);

// ---------- Aushangbrett 6.65: Verkaufszettel zu festen Preisen (echte Gruppen über den Server, Testkarte auf dem Gerät) ----------
// Zettel = „verkaufe n × Ware“. Der Käufer zahlt seinen festen Spielerpreis (plBuy), der Verkäufer bekommt seinen (plSell), jeder nach eigenem Spielstand.
// Annehmen: genau einer gewinnt, der Zweite bekommt „schon angenommen“. Die Ware geht beim Aushängen aus dem Lager, das Geld kommt beim nächsten Abruf.
function bPay(o,vid){const p=price(o.k,'plSell',o.n),put=s=>{s.pts=(+s.pts||0)+p.kt};if(vid===(S.vid||0)){put(S)}else{const s=vLoad(vid);if(s){put(s);vStore(s)}}const hp=homeEarn(p.hp);if((S.vid||0)===vid||(S.vid||0)===0)save();return{kt:p.kt,hp}}
function bPaidNews(o,r){news(TLx(`${o.by||'Jemand'} hat deine ${o.n} ${rn(o.k)} gekauft: +${r.kt} Küstentaler, +${fmtP(r.hp)} Punkte daheim.`,`${o.by||'Someone'} bought your ${o.n} ${rn(o.k)}: +${r.kt} coast thalers, +${fmtP(r.hp)} home points.`))}
gDeliver=function(o){const m=metaGet(),rec=(m.bown||{})[o.id]||{},vid=rec.vid!=null&&villages().some(v=>v.id===rec.vid)?rec.vid:(S.vid||0);
 if(o.want_k!=='fix'){const k=o.want_k,n=o.want_n,put=s=>{if(k==='kt')s.pts=(+s.pts||0)+n;else{s.res=s.res||{};s.res[k]=(s.res[k]||0)+n}};if(vid===(S.vid||0)){put(S);save()}else{const s=vLoad(vid);if(s){put(s);vStore(s)}}}
 else bPaidNews({by:o.by,k:o.give_k,n:o.give_n},bPay({k:o.give_k,n:o.give_n},vid));if(m.bown){const m2=metaGet();delete m2.bown[o.id];metaSet(m2)}};
// Testkarte: erfundene Nachbarn verkaufen jede Woche ihre Spezialität und kaufen auch selbst (manchmal ist ein Zettel schon weg)
function tbGet(){const m=metaGet(),g=talGet().grp,w=Math.floor(gNow()/168);let B=m.tb||{w:-1,offers:[],mine:[]},ch=!m.tb;
 if(g&&B.w!==w){B.w=w;B.offers=(g.nb||[]).map((n,i)=>{const P=TALPL[n.p],k=P&&TALSPEZ[P.k]?TALSPEZ[P.k][0]:'saat';return{id:w*10+i,who:n.owner,vil:n.name,k,n:3+(Math.random()*5|0),takeAt:Math.random()<.4?gNow()+6+Math.random()*60:1e12,by:null}});ch=true}
 if(ch){m.tb=B;metaSet(m)}return B}
function tbSet(B){const m=metaGet();m.tb=B;metaSet(m)}
function tbTick(){if(!S||!S.tal||talReal())return;const B=tbGet(),now=gNow(),g=talGet().grp;let ch=false;
 for(const o of B.mine)if(!o.done&&o.sellAt<=now){const nb=(g&&g.nb||[]);o.by=nb.length?nb[Math.random()*nb.length|0].owner:'Reisende';o.done=1;ch=true;bPaidNews(o,bPay(o,o.vid!=null&&villages().some(v=>v.id===o.vid)?o.vid:(S.vid||0)))}
 if(ch){tbSet(B);save()}}
brettTick=function(){try{tbTick()}catch(e){}return{offers:[],mine:[]}};
function bList(){const me=gAcc().id;if(talReal()){const of=(talGet().grp||{}).offers||[];return{at:(talGet().grp||{}).at,
  vis:of.filter(o=>!o.taker&&o.seller!==me&&o.want_k==='fix').map(o=>({id:o.id,who:o.who,vil:o.vil,k:o.give_k,n:o.give_n})),mine:of.filter(o=>o.seller===me&&!o.taker).map(o=>({id:o.id,k:o.give_k,n:o.give_n}))}}
 const B=tbGet();return{at:B.seen,vis:B.offers.filter(o=>!o.by&&!(o.takeAt<=(B.seen||0))),mine:B.mine.filter(o=>!o.done&&!o.back)}}
brettModal=function(){const L=bList(),stand=S.tal&&S.b.some(b=>b.type==='tauschstand'&&built(b)),real=talReal();
 let h=`<h1>${TLx('Aushangbrett','Notice board')}</h1><p>${TLx('Verkaufszettel deiner Gruppe zu festen Preisen. Jeder zahlt und bekommt seinen eigenen Preis, passend zum Spielstand, und bei Mitspielern ist es günstiger als beim Händler. Stand:','Sale notes from your group at fixed prices. Everyone pays and gets their own price, matching their progress, and it is cheaper with players than with the trader. As of:')} ${real&&L.at?new Date(L.at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):TLx('vorhin','earlier')} · <button class="btn light" data-rbre>${TLx('Neu anschauen','Look again')}</button></p>`;
 if(!S.tal)h+=`<p><b>${TLx('Kaufen und Aushängen geht in deinem Küstendorf dieser Karte.','You can buy and post notes in your coastal village on this map.')}</b></p>`;else if(!stand)h+=`<p><b>${TLx('Zum Kaufen und Aushängen braucht dieses Küstendorf einen Tauschstand.','To buy or post notes, this coastal village needs a trading stall.')}</b></p>`;
 h+=`<h3>${TLx('Zettel der Mitspieler','Notes from fellow players')}</h3>`;if(!L.vis.length)h+=`<p>${TLx('Gerade hängt nichts.','Nothing is up right now.')}</p>`;
 for(const o of L.vis){const p=price(o.k,'plBuy',o.n),can=stand&&S.pts>=p.kt&&talHomePts()>=p.hp;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(o.who||'?')}${o.vil?' · '+esc(o.vil):''}</b><span>${TLx('verkauft','sells')} <b>${o.n} ${esc(rn(o.k))}</b> · ${TLx('du zahlst','you pay')} ${prTxt(p)} <span class="lt">(${TLx('Händler','trader')}: ${prTxt(price(o.k,'pcBuy',o.n))})</span></span></div><button class="btn" data-rbok="${o.id}"${can?'':' disabled'}>${TLx('Kaufen','Buy')}</button></div>`}
 h+=`<h3>${TLx('Deine Zettel','Your notes')} · ${L.mine.length}/${BRETTMAX}</h3>`;for(const o of L.mine)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div>${TLx('Du verkaufst','You sell')} <b>${o.n} ${esc(rn(o.k))}</b><span>${TLx('du bekommst','you get')} ${prTxt(price(o.k,'plSell',o.n))}</span></div><button class="btn light" data-rbback="${o.id}">${TLx('Abnehmen','Take down')}</button></div>`;
 if(stand&&L.mine.length<BRETTMAX){const ks=BGOODS.filter(k=>(S.res[k]||0)>=1);if(!ks.length)h+=`<p class="lt">${TLx('Für einen Zettel fehlen noch Waren im Lager.','You need goods in store to post a note.')}</p>`;
  else{const k0=ks[0],n0=Math.min(5,Math.floor(S.res[k0]));h+=`<div class="kasse" style="padding:8px 10px"><b>${TLx('Neuer Zettel','New note')}</b><div class="row" style="flex-wrap:wrap;gap:6px;align-items:center"><span>${TLx('Ich verkaufe','I sell')}</span><button class="btn light rbs" data-rbn="-1" aria-label="${TLx('Weniger','Less')}">−</button><b id="rbNt" style="min-width:1.6em;text-align:center;font-size:18px">${n0}</b><button class="btn light rbs" data-rbn="1" aria-label="${TLx('Mehr','More')}">+</button><input id="rbGn" type="hidden" value="${n0}"><input id="rbGk" type="hidden" value="${k0}"></div>
   <div class="rbw" role="radiogroup" aria-label="${TLx('Ware','Goods')}">${ks.map(k=>`<button class="rbk${k===k0?' on':''}" role="radio" aria-checked="${k===k0}" data-rbk="${k}">${resIco(k,22)}<span>${esc(rn(k))}</span><i>${Math.floor(S.res[k])}</i></button>`).join('')}</div>
   <p class="lt" id="rbHint" style="margin:4px 0"></p><button class="btn" data-rbpost>${TLx('Aushängen','Post')}</button></div>`}}
 h+=`<div class="row"><button class="btn light" data-sello>${TLx('Händler','Trader')}</button><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`;modal(h);rbHint()};
function rbHint(){const H=$('rbHint'),K=$('rbGk'),N=$('rbGn');if(!H||!K||!N)return;const k=K.value,n=Math.max(1,Math.floor(+N.value||1));H.innerHTML=TLx(`Du bekommst ${prTxt(price(k,'plSell',n))}, sobald jemand kauft. Beim Händler wären es ${prTxt(price(k,'pcSell',n))}.`,`You get ${prTxt(price(k,'plSell',n))} once someone buys. The trader would pay ${prTxt(price(k,'pcSell',n))}.`)}
// 6.76 (Finn): Warenauswahl als Knöpfe im Spielstil statt Auswahlliste des Browsers
{const st=document.createElement('style');st.textContent=`.rbw{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:6px;margin:8px 0 6px}.rbk{display:flex;align-items:center;gap:6px;min-height:44px;padding:4px 8px;font:inherit;font-size:14px;font-weight:500;text-align:left;color:var(--ink);background:#fff;border:2px solid var(--ink);border-radius:12px;cursor:pointer}.rbk span{flex:1;min-width:0;line-height:1.15;overflow-wrap:anywhere}.rbk i{font-style:normal;font-weight:600;font-size:13px;opacity:.7}.rbk.on{background:#ffcf4a;box-shadow:2px 2px 0 var(--ink)}.btn.rbs{width:44px;min-height:44px;padding:0;font-size:20px}`;document.head.appendChild(st)}
$('mC').addEventListener('click',e=>{const a=e.target.closest('[data-rbk]'),b=e.target.closest('[data-rbn]'),K=$('rbGk'),N=$('rbGn');if(!a&&!b||!K||!N)return;let n=+N.value||1;
 if(a){K.value=a.dataset.rbk;for(const q of $('mC').querySelectorAll('[data-rbk]')){const on=q===a;q.classList.toggle('on',on);q.setAttribute('aria-checked',on)}}else n+=+b.dataset.rbn;
 n=clamp(n,1,Math.max(1,Math.min(50,Math.floor(S.res[K.value]||0))));N.value=n;$('rbNt').textContent=n;rbHint()});
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);let x;const c=talCode(),real=talReal();
 if(!G('[data-rbre],[data-rbok],[data-rbback],[data-rbpost]'))return;e.stopImmediatePropagation();
 if(G('[data-rbre]')){if(real)gSync(c).then(()=>brettModal());else{const B=tbGet();B.seen=gNow();for(const o of B.offers)if(!o.by&&o.takeAt<=B.seen){const ot=(talGet().grp.nb||[]).filter(n=>n.owner!==o.who);o.by=ot.length?ot[Math.random()*ot.length|0].owner:'?'}tbSet(B);brettModal()}return}
 if(x=G('[data-rbok]')){const id=+x.dataset.rbok,o=bList().vis.find(q=>q.id===id);if(!o)return;const p=price(o.k,'plBuy',o.n);
  cfAsk(TLx(`Von <b>${esc(o.who)}</b> ${o.n} ${esc(rn(o.k))} kaufen für ${prTxt(p)}?`,`Buy ${o.n} ${esc(rn(o.k))} from <b>${esc(o.who)}</b> for ${prTxt(p)}?`),()=>{
   const done=r=>{if(r==='ok'){if(!talHomePay(p.hp)){toast(TLx('Daheim fehlen Punkte.','Not enough home points.'));return}S.pts=Math.max(0,S.pts-p.kt);S.res[o.k]=(S.res[o.k]||0)+o.n;save();updHud();toast(TLx(`Gekauft: ${o.n} ${rn(o.k)} sind im Lager.`,`Bought: ${o.n} ${rn(o.k)} are in store.`))}
    else if(String(r).startsWith('weg:'))toast(TLx(`Geht nicht mehr: ${r.slice(4)||'Jemand'} hat das Angebot schon angenommen.`,`Too late: ${r.slice(4)||'someone'} has already taken this offer.`));else toast(TLx('Der Zettel hängt nicht mehr.','The note is no longer up.'))};
   if(S.pts<p.kt||talHomePts()<p.hp){toast(TLx('Dafür reicht das Geld nicht.','Not enough money.'));return}
   if(real)gRpc('fw_o_take',{p_offer:id,p_name:gAcc().name||''}).then(r=>{done(r);return gSync(c,true)}).then(()=>{if(!$('modal').hidden)brettModal()}).catch(er=>toast(gErr(er)));
   else{const B=tbGet(),q=B.offers.find(z=>z.id===id);let r='nein';if(q&&!q.by){if(q.takeAt<=gNow()){const ot=(talGet().grp.nb||[]).filter(n=>n.owner!==q.who);q.by=ot.length?ot[Math.random()*ot.length|0].owner:'?';r='weg:'+q.by}else{q.by=TLx('dir','you');r='ok'}}tbSet(B);done(r);brettModal()}});return}
 if(x=G('[data-rbback]')){const id=+x.dataset.rbback;
  if(real){const o=((talGet().grp||{}).offers||[]).find(q=>q.id===id);if(!o)return;x.disabled=true;gRpc('fw_o_cancel',{p_offer:id}).then(ok=>{if(ok){const m=metaGet(),rec=(m.bown||{})[id]||{},vid=rec.vid!=null&&villages().some(v=>v.id===rec.vid)?rec.vid:(S.vid||0);if(vid===(S.vid||0))S.res[o.give_k]=(S.res[o.give_k]||0)+o.give_n;else{const s=vLoad(vid);if(s){s.res=s.res||{};s.res[o.give_k]=(s.res[o.give_k]||0)+o.give_n;vStore(s)}}if(m.bown){delete m.bown[id];metaSet(m)}save();toast(TLx('Zettel abgenommen, die Ware ist zurück im Lager.','Note taken down, the goods are back in store.'))}else toast(TLx('Zu spät: Jemand hat schon gekauft.','Too late: someone has already bought it.'));return gSync(c,true)}).then(()=>brettModal()).catch(er=>{x.disabled=false;toast(gErr(er))})}
  else{const B=tbGet(),o=B.mine.find(q=>q.id===id);if(o&&!o.done){o.back=1;S.res[o.k]=(S.res[o.k]||0)+o.n;tbSet(B);save();toast(TLx('Zettel abgenommen, die Ware ist zurück im Lager.','Note taken down, the goods are back in store.'))}brettModal()}return}
 if(x=G('[data-rbpost]')){const k=($('rbGk')||{}).value,n=Math.floor(+($('rbGn')||{}).value||0);if(!RES[k]||n<1||n>50||n>(S.res[k]||0)){toast(TLx('So viel liegt nicht im Lager.','You do not have that much in store.'));return}
  cfAsk(TLx(`Zettel aushängen: ${n} ${esc(rn(k))} für ${prTxt(price(k,'plSell',n))}? Die Ware geht dafür schon aus dem Lager.`,`Post a note: ${n} ${esc(rn(k))} for ${prTxt(price(k,'plSell',n))}? The goods leave your store now.`),()=>{S.res[k]-=n;save();
   if(real)gRpc('fw_o_post',{p_code:c,p_name:gAcc().name||'',p_vname:S.vname||'',p_give_k:k,p_give_n:n,p_want_k:'fix',p_want_n:1}).then(id=>{if(!id){S.res[k]+=n;save();toast(TLx('Aushängen hat nicht geklappt.','Posting did not work.'));return}const m=metaGet();m.bown=m.bown||{};m.bown[id]={vid:S.vid||0};metaSet(m);toast(TLx('Der Zettel hängt.','Your note is up.'));return gSync(c,true)}).then(()=>brettModal()).catch(er=>{S.res[k]+=n;save();toast(gErr(er))});
   else{const B=tbGet();B.mine.push({id:Date.now(),k,n,vid:S.vid||0,sellAt:gNow()+12+Math.random()*48});tbSet(B);toast(TLx('Der Zettel hängt.','Your note is up.'));brettModal()}});return}
},true);
// Neues Küstendorf startet mit Küstengebäuden statt Bauernhaus und Bauernhof (gleiche Größe)
{const o=talFound;talFound=function(i){const n=o(i);if(n&&S.tal){for(const b of S.b){if(b.type==='bauernhaus')b.type='talhuette';else if(b.type==='hof'){b.type='wegstation';delete b.animals}}try{rebuildNet();save()}catch(e){}}return n}}

// ===== 6.66 (Finn): Spezialitäten anderer Plätze als Baustoff an der Küste =====
// Größere Küstengebäude und der Hafen-Ausbau brauchen Spezialitäten. Die kommen vom eigenen Platz, vom Aushangbrett oder vom Händler.
const TALMAT={talherberge:{reet:4,eichenholz:2,salz:2},lagerhaus:{eichenholz:3,seeeis:2},hafenkran:{eichenholz:4,flachs:2},bootswerft:{eichenholz:4,birkensaft:2,flachs:2}};
{const o=resCost;resCost=function(t){if(S&&S.tal&&TALMAT[t])return Object.assign({},TALMAT[t]);if(S&&S.tal&&t==='kindergarten')return null;return o(t)}}// 6.76: Holz gibt es an der Küste nicht, der Kindergarten kostet dort nur Geld
// 7.03 (Finn): Oben im Küsten-Baumenü nur Waren, die es im Küstendorf wirklich gibt: selbst herstellbare, dazu fremde Spezialitäten, die als Baustoff
// gebraucht werden. Alles andere (auch Waren aus dem Heimatdorf) steht nur da, wenn etwas davon im Lager liegt.
function talResGrp(){const sp=(TALSPEZ[talK()]||[])[0],has=k=>(S.res[k]||0)>=1,need=new Set(Object.values(TALMAT).flatMap(o=>Object.keys(o))),own=RESK.filter(k=>RES[k].tal&&(k===sp||!Object.values(TALSPEZ).some(z=>z[0]===k)||resCap(k)>0));
 return{own,buy:RESK.filter(k=>!own.includes(k)&&(has(k)||need.has(k)))}}
{const o=resHtml;resHtml=function(){if(!S.tal)return o();const{own,buy}=talResGrp(),
  tag=k=>{const c=resCap(k),v=Math.floor(S.res[k]||0),q=RES[k].c,n=parseInt(q.slice(1),16),hell=(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>165;return`<span class="tag" data-res="${k}" style="background:${q};${hell?'color:#2b2238;':''}${!c&&!v?'opacity:.7':''}">${rn(k)} ${v}${c?'/'+c:''}</span>`},
  row=(t,L)=>L.length?`<div style="flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px;align-items:center"><b>${t}</b> ${L.map(tag).join(' ')}</div>`:'',stand=S.b.some(b=>b.type==='tauschstand'&&built(b));
  return`<div class="resl" data-notr>${row(TLx('Aus deinem Küstendorf:','From your coastal village:'),own)}${row(TLx('Von anderswo:','From elsewhere:'),buy)}<small>${buy.length?stand?TLx('Waren von anderswo brauchst du für größere Gebäude. Du kaufst sie beim Händler oder günstiger bei Mitspielern am Aushangbrett.','You need goods from elsewhere for larger buildings. Buy them from the trader, or for less from fellow players at the notice board.'):TLx('Waren von anderswo brauchst du für größere Gebäude. Kaufen kannst du sie, sobald du einen Tauschstand hast.','You need goods from elsewhere for larger buildings. You can buy them once you have a trading stall.'):''}</small>${buy.length&&stand?`<button class="btn light mini" style="margin:0" data-sello>${TLx('Händler','Trader')}</button>`:''}</div>`}}
const matTxt=t=>TALMAT[t]?Object.entries(TALMAT[t]).map(([k,n])=>{const have=Math.floor(S.res[k]||0);return`${n} ${rn(k)}${have<n?` <b style="color:#b5473a">(${TLx('hast','have')} ${have})</b>`:''}`}).join(', '):'';
{const o=hafHtml;hafHtml=function(){let h=o();const nx=HAFST.find(([k])=>!S.b.some(b=>b.type===k));if(nx&&TALMAT[nx[0]]&&pop()>=nx[1]){const miss=resMissing(nx[0]).length;h+=`<p>${TLx('Baustoff','Materials')}: ${matTxt(nx[0])}</p>`;if(miss)h+=`<p class="lt">${TLx('Fehlende Spezialitäten bekommst du am Aushangbrett von Mitspielern oder teurer beim Händler.','Get missing specialities from fellow players at the notice board, or for more from the trader.')} <button class="btn light mini" data-brett>${TLx('Aushangbrett','Notice board')}</button> <button class="btn light mini" data-sello>${TLx('Händler','Trader')}</button></p>`}return h}}

// ===== 6.72 (Finn): EIN Küstendorf auf festem Platz, dasselbe in allen Gruppen und auf der Testkarte =====
// meta.tal.ov = {vid,p}. Beitreten nur, wenn dieser Platz in der Gruppe frei ist (fw_g_join2). Ein zweites Küstendorf gibt es nicht.
// Wer schon mehrere hatte: das mit den meisten Einwohnern wird das Online-Dorf, die anderen bleiben als Dörfer ohne Gruppe erhalten.
function talOvRaw(){const m=metaGet(),T=m.tal||{};if(T.ov&&m.vs.some(v=>v.id===T.ov.vid))return T.ov;return null}
function talMigOv(){const m=metaGet();let T=m.tal;if(!T||!T.G||T.ovMig)return;const all=[];for(const k in T.G)for(const o of(T.G[k].tv||[]))if(m.vs.some(v=>v.id===o.vid)&&!all.some(x=>x.vid===o.vid))all.push(o);
 if(all.length&&!(T.ov&&m.vs.some(v=>v.id===T.ov.vid))){const popOf=o=>((m.vs.find(v=>v.id===o.vid)||{}).pop||0);all.sort((a,b)=>popOf(b)-popOf(a));T.ov={vid:all[0].vid,p:all[0].p}}
 for(const k in T.G){T.G[k].tv=[];T.G[k].p=null}T.ovMig=1;m.tal=T;metaSet(m)}
const talOv=()=>{try{talStore()}catch(e){}return talOvRaw()};
const talInOv=()=>{const ov=talOvRaw();return!!(S&&S.tal&&ov&&ov.vid===(S.vid||0))};
const gRealCodes=()=>{const[m,T]=talStore();return Object.keys(T.G).filter(k=>k!=='TEST'&&T.G[k].grp&&T.G[k].grp.real&&!T.G[k].grp.gone)};
{const o=talStore;talStore=function(){let r=o();if(!r[1].ovMig){talMigOv();r=o()}if(!r[1].G.__solo){r[1].G.__solo={tv:[],grp:null}}return r}}
talCode=function(T){T=T||talStore()[1];if(S&&S.tal){const ov=T.ov;if(!ov||ov.vid!==(S.vid||0))return'__solo'}return T.cur&&T.cur!=='__solo'?T.cur:'TEST'};
talGet=function(){const[m,T]=talStore(),c=talCode(T),t=T.G[c]||(T.G[c]={tv:[]}),ov=talOvRaw();t.tv=c!=='__solo'&&ov?[{p:ov.p,vid:ov.vid}]:[];
 if(c==='TEST'&&t.grp)t.grp.nb=TALTEST.nb.filter(n=>!ov||n.p!==ov.p).map(n=>Object.assign({},n));
 if(c!=='TEST'&&c!=='__solo'&&t.grp&&ov)t.grp.nb=(t.grp.nb||[]).filter(n=>n.p!==ov.p);return t};
talSet=function(o){const[m,T]=talStore(),c=talCode(T),nv=(o.tv||[]).find(x=>!T.ov||x.vid!==T.ov.vid);if(nv&&!talOvRaw())T.ov={vid:nv.vid,p:nv.p};T.G[c]=Object.assign({},o,{tv:[]});m.tal=T;metaSet(m);TALIMG=null;TALCACHE={};TALWD=null;TISK=null};
talTvAll=function(){const ov=talOvRaw();return ov?[Object.assign({g:talStore()[1].cur},ov)]:[]};
{const o=talJoin;talJoin=function(code){const r=o(code);TALCACHE={};return r}}
// kein zweites Küstendorf
{const o=talFound;talFound=function(i){if(talOvRaw())return null;return o(i)}}
// Kartenfenster: Platz-Knöpfe weg, sobald es das Online-Dorf gibt
{const o=talInfoHtml;talInfoHtml=function(){let h=o();const ov=talOvRaw();if(ov&&TALSEL!=null&&TALSEL!==ov.p){h=h.replace(/<button class="btn"[^>]*data-tal(found|pick)="\d+"[^>]*>[\s\S]*?<\/button>/g,'').replace(/<p>Für dich reserviert[\s\S]*?<\/p>|<p>Reserved for you[\s\S]*?<\/p>/,'');
  if(!talNbAt(talGet(),TALSEL))h=h.replace('</div></div>',`<p class="lt">${TLx(`Dein Küstendorf steht im ${esc(talName(ov.p))} und spielt auf allen Karten mit. Ein zweites gibt es nicht.`,`Your coastal village is in the ${esc(talName(ov.p))} and plays on every map. There is no second one.`)}</p></div></div>`)}return h}}
try{talStore()}catch(e){}

// ---------- Alle Waren haben an der Küste einen Zweck ----------
// Bergforelle und Stockfisch: Gäste der Fährherberge frühstücken Fisch und zahlen dann 50 % mehr (1 Fisch je Nacht).
// Saatgut und Jungtiere: Blockhütten legen Gärten an und halten Tiere. Jede Woche 1 Saatgut je Hütte und 1 Jungtier je 2 Hütten, das macht die Leute zufriedener.
function hofNeed(){const n=S.b.filter(b=>['talhuette','talkapitaen'].includes(b.type)&&built(b)).length;return{n,saat:n,jt:Math.ceil(n/2)}}
function hofWeek(){if(!S||!S.tal)return;const w=Math.floor(gNow()/168);if(S.hofW===w)return;const first=S.hofW==null;S.hofW=w;const N=hofNeed();if(!N.n){S.hofS=0;S.hofJ=0;return}
 const s=Math.min(N.saat,Math.floor(S.res.saat||0)),j=Math.min(N.jt,Math.floor(S.res.jungtier||0));S.res.saat=(S.res.saat||0)-s;S.res.jungtier=(S.res.jungtier||0)-j;S.hofS=N.saat?s/N.saat:0;S.hofJ=N.jt?j/N.jt:0;
 if(!first&&(s||j))news(TLx(`In ${S.vname} sind die Gärten bestellt${j?' und die Jungtiere im Stall':''}: ${s} Saatgut${j?`, ${j} Jungtiere`:''}.`,`In ${S.vname} the gardens are sown${j?' and the young animals are in the barn':''}: ${s} seed${j?`, ${j} young animals`:''}.`))}
{const o=updTraffic;let T2=0;updTraffic=function(dt){o(dt);const n=performance.now();if(S&&S.tal&&n-T2>3000){T2=n;try{hofWeek()}catch(e){}}}}
{const o=satDelta;satDelta=function(p){let d=o.apply(this,arguments);if(S&&S.tal)d+=.15*(S.hofS||0)+.1*(S.hofJ||0);return d}}
function talHofHtml(){const N=hofNeed();return`<h3>${TLx('Gärten und Tiere','Gardens and animals')}</h3><p>${TLx(`Jede Woche brauchen die ${N.n} Wohnhäuser <b>${N.saat} Saatgut</b> für die Gärten und <b>${N.jt} Jungtiere</b> für den Stall. Diese Woche versorgt: Gärten ${Math.round((S.hofS||0)*100)} %, Tiere ${Math.round((S.hofJ||0)*100)} %. Gut versorgt sind die Leute zufriedener.`,`Every week the ${N.n} homes need <b>${N.saat} seed</b> for the gardens and <b>${N.jt} young animals</b> for the barn. Supplied this week: gardens ${Math.round((S.hofS||0)*100)} %, animals ${Math.round((S.hofJ||0)*100)} %. Well supplied people are happier.`)}</p>`}
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&S.tal&&roomTab==='a'&&['talhuette','talkapitaen'].includes(b.type)){const B=$('rB'),tb=B.querySelector('.tabs'),d=document.createElement('div');d.className='card';d.style.cssText='padding:8px 12px;margin:8px 0';d.innerHTML=talHofHtml();tb?tb.after(d):B.prepend(d)}}catch(e){}return r}}
{const o=gastHtml;gastHtml=function(b){return o(b)+`<p class="lt">${TLx(`Mit Bergforelle oder Stockfisch im Lager gibt es Frühstück: Dann zahlt jeder Gast 50 % mehr und isst 1 Fisch pro Nacht. Im Lager: ${Math.floor(S.res.forelle||0)} Forelle, ${Math.floor(S.res.stockfisch||0)} Stockfisch.`,`With mountain trout or stockfish in store there is breakfast: every guest then pays 50 % more and eats 1 fish per night. In store: ${Math.floor(S.res.forelle||0)} trout, ${Math.floor(S.res.stockfisch||0)} stockfish.`)}</p>`}}

// ===== 6.73 (Finn): Die 8 Ortsgebäude haben eigene Formen statt desselben Häuschens in anderer Farbe =====
// kbau(...) liefert den Bauplan für specOf. dl = Tür vorne links, sonst vorne rechts. raw = ganz eigene Zeichnung statt Wände+Dach (bodyB in world.js).
const KBAU=new Set(['eiskeller','forellenteich','birkenzapferei','stockfischgestell','eichenhauer','flachsroeste','reetschneider','salzsiederei']);
function kbau(type,dl,t,lit,L){const SN=SNO(),ICE=SN||SEA===0,wood='#8a6a4a',dark='#5a4030';
 // Q/bx: Koordinaten „entlang der Türwand, davor“, für beide Türseiten der 2x2-Gebäude; X: Verschiebung der Freifläche bei 3x2
 const Q=P=>dl?P:(a,b,z)=>P(b,a,z),bx=(c,P,a0,b0,a1,b1,z0,z1,top,l,r)=>dl?box(c,P,a0,b0,a1,b1,z0,z1,top,l,r):box(c,P,b0,a0,b1,a1,z0,z1,top,l,r),X=dl?0:-1.45;
 const bar=(c,a,b,col,w)=>{ln(c,a,b,OUT,w+LW*1.3);ln(c,a,b,col,w)},pole=(c,P,x,y,z0,z1,col,w)=>bar(c,P(x,y,z0),P(x,y,z1),col||wood,w||2);
 const puffs=(c,p,n,s)=>{if(!t&&t!==0)return;for(let k=0;k<n;k++){const q=(t*.28+k/n)%1;el(c,p[0]+Math.sin(t*.8+k*2)*3*q,p[1]-q*26*s,(3+q*7)*s,(2.4+q*5)*s,`rgba(255,255,255,${(.5*(1-q)).toFixed(2)})`,false)}};
 const cone=(c,p,r,h,col,rib,sn)=>{c.beginPath();c.moveTo(p[0]-r,p[1]);c.quadraticCurveTo(p[0],p[1]+r*.75,p[0]+r,p[1]);c.lineTo(p[0]+r*.12,p[1]-h);c.lineTo(p[0]-r*.12,p[1]-h);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();if(rib)for(const k of[-.6,-.2,.2,.6])ln(c,[p[0]+k*r,p[1]+r*.25],[p[0]+k*r*.15,p[1]-h+2],rib,LW*.7);if(sn)pf(c,[[p[0]-r*.42,p[1]-h*.62],[p[0]+r*.42,p[1]-h*.62],[p[0]+r*.12,p[1]-h],[p[0]-r*.12,p[1]-h]],'#f6f9fe')};
 const win=(a,b,z0,z1)=>[a,b,z0,z1,1];
 // Halme auf der vorderen Dachfläche, dazu ein First aus Stroh
 const thatch=(c,P,f,h,rh,ridge,col)=>{if(SN)return;const o=.12,R=ridge==='y'?(a,b,z)=>P(b,a,z):P,a0=ridge==='y'?f[1]:f[0],a1=ridge==='y'?f[3]:f[2],b0=ridge==='y'?f[0]:f[1],b1=ridge==='y'?f[2]:f[3],m=(b0+b1)/2;
  for(let i=0;i<=11;i++){const a=a0-o+(a1-a0+2*o)*i/11;ln(c,R(a,m+(b1-m)*.12,h+rh*.88),R(a,b1+o,h-3),'rgba(70,45,10,.28)',LW*.7)}
  bar(c,R(a0-o,m,h+rh+1),R(a1+o,m,h+rh+1),col,3.4)};
 switch(type){
 // Erdhügel mit gemauertem Portal: der Keller steckt im Hang
 case'eiskeller':return{f:[-.78,-.78,.78,.78],h:26,rh:16,wl:'#aeb4c0',wr:'#8a909e',dl:dl?[-.17,.17,18]:null,dr:dl?null:[-.17,.17,18],raw:(c,P)=>{const q=Q(P),m=P(-.08,-.08,0),g=SN?'#f1f6fc':mix(GRASS[SEA][1],'#3e6a3a',.22);
   pf(c,[P(-1,-1,0),P(1.25,-1,0),P(1.25,1.05,0),P(-1,1.05,0)],'rgba(70,95,150,.13)',false);
   c.beginPath();c.moveTo(m[0]-56,m[1]+3);c.bezierCurveTo(m[0]-50,m[1]-34,m[0]-26,m[1]-54,m[0],m[1]-54);c.bezierCurveTo(m[0]+26,m[1]-54,m[0]+50,m[1]-34,m[0]+56,m[1]+3);c.bezierCurveTo(m[0]+40,m[1]+30,m[0]-40,m[1]+30,m[0]-56,m[1]+3);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
   el(c,m[0]-14,m[1]-36,19,8,'rgba(255,255,255,.22)',false);c.strokeStyle=SN?'#b9cbe0':'#4f7a42';c.lineWidth=LW;for(const[x,y]of[[-34,-12],[-22,-30],[6,-44],[28,-26],[40,-6],[-42,4]]){c.beginPath();c.moveTo(m[0]+x-3,m[1]+y-4);c.lineTo(m[0]+x,m[1]+y);c.lineTo(m[0]+x+3,m[1]+y-5);c.stroke()}
   const v=[m[0]+4,m[1]-50];pf(c,[[v[0]-4,v[1]],[v[0]+4,v[1]],[v[0]+4,v[1]-10],[v[0]-4,v[1]-10]],wood);pf(c,[[v[0]-8,v[1]-9],[v[0],v[1]-16],[v[0]+8,v[1]-9]],SN?'#fbfdff':dark);
   if(!BACK){bx(c,P,-.46,.2,.46,.78,0,27,SN?'#fbfdff':'#c9ced8','#aeb4c0','#8a909e');bx(c,P,-.54,.16,.54,.84,27,31,SN?'#fbfdff':'#9aa1ae','#7c8391','#666d7b');
    const F=(u,z)=>q(u,.785,z);for(const[u,z]of[[-.4,5],[-.4,14],[-.4,23],[.3,5],[.3,14],[.3,23]])pf(c,[F(u,z-2.5),F(u+.12,z-2.5),F(u+.12,z+2),F(u,z+2)],'rgba(60,70,90,.18)',false);
    const A=(r,h)=>{const o=[F(-r,0),F(-r,h*.6)];for(let k=1;k<6;k++){const an=Math.PI*(1-k/6);o.push(F(Math.cos(an)*r,h*.6+Math.sin(an)*h*.4))}o.push(F(r,h*.6),F(r,0));return o};
    pf(c,A(.27,24),'#dfe3ea');pf(c,A(.2,20.5),'#5b4636');for(const z of[5,13]){ln(c,F(-.19,z),F(.12,z),'#2b2f3a',LW*1.6)}const k=F(.12,9);el(c,k[0],k[1],1.4,1.4,'#e8b84a',false);
    const l=F(.38,20);pf(c,[[l[0]-2,l[1]],[l[0]+2,l[1]],[l[0]+2,l[1]-6],[l[0]-2,l[1]-6]],lit>.05?'#ffe7a0':'#e8e0c6');if(L&&lit>.05)L.push([l[0],l[1]-3,58,lit])}
   const I=(a,b,z)=>bx(c,P,a,b,a+.24,b+.24,z,z+9,'#e6f5fd','#b4dbf0','#93c4e2');I(.62,.12,0);I(.62,.4,0);I(.62,.68,0);I(.62,.24,9);I(.62,.52,9)}};
 // Drei gemauerte Becken als Treppe, eine Holzrinne bringt das Wasser vom Fall
 case'forellenteich':{const f=dl?[-1.38,-.8,-.32,.4]:[.32,-.8,1.38,.4];const feat=(c,P)=>{const wa=ICE?'#cfe6f4':'#5a96c8',wl=ICE?'#eef8fe':'#a8d4ee',B=(x0,y0,x1,y1,h,n)=>{x0+=X;x1+=X;box(c,P,x0,y0,x1,y1,0,h,SN?'#f4f8fd':'#b9bdc8','#9a9fac','#7c8290');pf(c,[P(x0+.09,y0+.09,h),P(x1-.09,y0+.09,h),P(x1-.09,y1-.09,h),P(x0+.09,y1-.09,h)],wa);
    if(!ICE)for(let k=0;k<n;k++){const a=(t||0)*.35+k*2.4,x=(x0+x1)/2+Math.cos(a)*(x1-x0)*.27,y=(y0+y1)/2+Math.sin(a)*(y1-y0)*.25,p=P(x,y,h);el(c,p[0],p[1],3.6,1.5,'#d08a5e',false);pf(c,[[p[0]+3,p[1]],[p[0]+6,p[1]-1.8],[p[0]+6,p[1]+1.8]],'#b8704a',false)}};
    const fall=(a,b)=>{pf(c,[a[0],a[1],b[1],b[0]],wl,false)};
    for(const x of[.02,.3])pole(c,P,x+X,-.9,0,30,wood,2);
    B(-.12,-.72,.52,-.08,17,2);const r0=P(.18+X,-1,33),r1=P(.18+X,-.62,27);bar(c,r0,r1,wood,6);bar(c,r0,r1,wl,2.4);ln(c,r1,[r1[0],P(.18+X,-.55,17)[1]],wl,4);
    B(.6,-.72,1.38,-.08,10,2);fall([P(.52+X,-.5,17),P(.52+X,-.3,17)],[P(.66+X,-.5,10),P(.66+X,-.3,10)]);
    B(-.12,.02,1.38,.82,5,4);fall([P(.85+X,-.08,10),P(1.1+X,-.08,10)],[P(.85+X,.12,5),P(1.1+X,.12,5)]);
    const n=P(1.38+X,.45,5);bar(c,n,[n[0]+3,n[1]-24],wood,1.6);el(c,n[0]+3,n[1]-27,5,4,'rgba(255,255,255,.45)')};
   return{f,h:20,wl:'#7a94b0',wr:'#62809c',pat:'vplank',pl:4,rh:24,rc:'#4f5f70',sh:'#33475a',cur:'#f2dca0',wl2:dl?[win(-1.26,-1.04,8,16)]:[win(.46,.68,8,16),win(1.02,1.24,8,16)],dl:dl?[-.82,-.56,17,'#4a3020']:null,wr2:dl?[]:[],dr:dl?null:[-.3,-.02,17,'#4a3020'],ch:[f[0]+.2,-.5],pre:dl?null:(c,P)=>feat(c,P),post:(QL,QR,c,P)=>{if(dl)feat(c,P)}}}
 // Haus mit Birkenrinde, davor der Kupferkessel, an den Birken hängen Eimer
 case'birkenzapferei':{const f=dl?[-.9,-.85,.2,.3]:[-.85,-.9,.3,.2],h=22;return{f,h,ridge:dl?'x':'y',wl:'#f1ece0',wr:'#d6cfbd',pl:3,rh:38,rc:'#6a8f52',sh:'#4a6a3a',cur:'#f2dca0',wl2:dl?[win(-.18,.06,8,17)]:[],dl:dl?[-.68,-.44,18,'#6a4a30']:null,wr2:dl?[]:[win(-.18,.06,8,17)],dr:dl?null:[-.68,-.44,18,'#6a4a30'],ch:null,
   post:(QL,QR,c,P)=>{const q=Q(P),tree=(a,b,s)=>{const p=q(a,b,0);drawBirch(c,p[0],p[1],s,.3,1);ln(c,[p[0]-1,p[1]-15*s],[p[0]+5*s,p[1]-13*s],OUT,LW*1.4);cyl(c,p[0]+5*s,p[1]-5*s,3.6*s,7*s,'#a8744a','#e6dca8')};
    for(const[u,z]of[[-.8,6],[-.3,12],[-.34,5],[.12,18],[-.78,16],[.1,5]]){const a=dl?P(u,f[3],z):P(f[2],u,z),b=dl?P(u+.09,f[3],z):P(f[2],u+.09,z);ln(c,a,b,'#4a4440',LW*1.3)}for(const[u,z]of[[-.7,7],[-.3,15],[0,9],[.1,18]]){const a=dl?P(f[2],u-.1,z):P(u-.1,f[3],z),b=dl?P(f[2],u,z):P(u,f[3],z);ln(c,a,b,'#4a4440',LW*1.2)}
    tree(.55,-.72,1.05);const k=q(.62,.12,0);for(const d of[-9,0,9])ln(c,[k[0]+d,k[1]+(d?1:4)],[k[0],k[1]-32],OUT,LW*2.6);for(const d of[-9,0,9])ln(c,[k[0]+d,k[1]+(d?1:4)],[k[0],k[1]-32],wood,LW*1.2);
    el(c,k[0],k[1]+1,8,3.5,'#4a4048');for(const d of[-3,1,4])pf(c,[[k[0]+d-2,k[1]+1],[k[0]+d+2,k[1]+1],[k[0]+d,k[1]-6-(Math.sin((t||0)*7+d)+1)*1.5]],d===1?'#ffd35a':'#ee7a34',false);
    c.beginPath();c.moveTo(k[0]-9,k[1]-17);c.quadraticCurveTo(k[0]-9,k[1]-6,k[0],k[1]-6);c.quadraticCurveTo(k[0]+9,k[1]-6,k[0]+9,k[1]-17);c.closePath();c.fillStyle='#c8743c';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,k[0],k[1]-17,9,3.4,'#e8dca0');puffs(c,[k[0],k[1]-20],3,.8);if(L&&lit>.05)L.push([k[0],k[1]-4,54,lit]);
    tree(.42,.86,.72)}}}
 // Rotes Fischerhaus und ein hohes Dreiecksgestell voller Fische, höher als das Haus
 case'stockfischgestell':{const f=dl?[-1.38,-.62,-.5,.5]:[.5,-.62,1.38,.5],feat=(c,P)=>{const H=50,W=.82,xs=[-.25,.28,.81,1.34].map(x=>x+X),y=(z,s)=>s*W*(1-z/H),zs=[12,23,34];
    for(const z of zs)bar(c,P(xs[0]-.06,y(z,-1),z),P(xs[3]+.06,y(z,-1),z),'#7a5a3c',1.4);for(const x of xs)bar(c,P(x,-W,0),P(x,-.0,H+3),'#8a6a4a',2);bar(c,P(xs[0]-.1,0,H),P(xs[3]+.1,0,H),'#7a5a3c',2.2);
    for(const z of[34,23,12]){bar(c,P(xs[0]-.06,y(z,1),z),P(xs[3]+.06,y(z,1),z),'#7a5a3c',1.4);for(let k=0;k<11;k++){const p=P(xs[0]+.04+k*.152,y(z,1),z),sw=Math.sin((t||0)*1.6+k+z)*.7;pf(c,[[p[0]-1.6,p[1]+1],[p[0]+1.6,p[1]+1],[p[0]+2.3+sw,p[1]+6],[p[0]+.6+sw,p[1]+9.5],[p[0]+2.2+sw,p[1]+12],[p[0]-2.2+sw,p[1]+12],[p[0]-.6+sw,p[1]+9.5],[p[0]-2.3+sw,p[1]+6]],k%3?'#d2b988':'#bda06c')}}
    for(const x of xs)bar(c,P(x,W,0),P(x,0,H+3),'#8a6a4a',2);if(SN)ln(c,P(xs[0]-.1,0,H+2),P(xs[3]+.1,0,H+2),'#fbfdff',2)};
   return{f,h:21,wl:'#c0443a',wr:'#9c342e',pat:'vplank',pl:5,rh:24,rc:'#46505c',sh:'#f4efe6',cur:'#f4efe6',wl2:dl?[win(-1.27,-1.07,9,17)]:[win(.62,.82,9,17),win(1.06,1.26,9,17)],dl:dl?[-.86,-.62,18,'#f4efe6']:null,wr2:dl?[[-.14,.1,9,17]]:[],dr:dl?null:[-.14,.12,18,'#f4efe6'],ch:null,pre:dl?null:(c,P)=>feat(c,P),post:(QL,QR,c,P)=>{for(const[a,b]of[[f[0],f[3]],[f[2],f[3]],[f[2],f[1]]])ln(c,P(a,b,5),P(a,b,20),'#f4efe6',LW*1.6);if(dl)feat(c,P)}}}
 // Offene Zimmermannshalle auf dicken Pfosten, daneben ein mächtiger Eichenstamm auf Böcken
 case'eichenhauer':{const s=dl?0:.05,f=dl?[-1.4,-.75,.12,.6]:[-.1,-.75,1.4,.6];const trunk=(c,P)=>{const xm=.82+X;for(const y of[-.5,.42]){const a=P(xm-.34,y,0),b=P(xm+.34,y,0),m=P(xm,y,11);bar(c,a,[m[0]+5,m[1]-3],dark,2.4);bar(c,b,[m[0]-5,m[1]-3],dark,2.4)}
    const a=P(xm,-.85,20),b=P(xm,.78,20),r=11,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l*r,ny=dx/l*r;c.beginPath();c.moveTo(a[0]+nx,a[1]+ny);c.lineTo(b[0]+nx,b[1]+ny);c.lineTo(b[0]-nx,b[1]-ny);c.lineTo(a[0]-nx,a[1]-ny);c.closePath();c.fillStyle='#7a5438';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
    for(const k of[-.55,-.1,.4])ln(c,[a[0]+nx*k+dx*.08,a[1]+ny*k+dy*.08],[b[0]+nx*k-dx*.16,b[1]+ny*k-dy*.16],'rgba(40,20,10,.4)',LW*.9);if(SN)ln(c,[a[0],a[1]-r+2],[b[0],b[1]-r+2],'#fbfdff',3.4);
    el(c,b[0],b[1],r*.92,r,'#d9ae76');el(c,b[0],b[1],r*.6,r*.66,'#c99a60');el(c,b[0],b[1],r*.25,r*.28,'#a8743f');
    const m=P(xm,-.05,30);pf(c,[[m[0]-2,m[1]+8],[m[0]+3,m[1]+9],[m[0]+3,m[1]-24],[m[0]-2,m[1]-24]],'#c3ccd8');bar(c,[m[0]-8,m[1]-24],[m[0]+9,m[1]-24],wood,2)};
   return{f,h:26,rh:26,wl:'#6a4a32',wr:'#523826',dl:dl?[-.78,-.5,18]:null,dr:dl?null:[-.1,.16,18],raw:(c,P,det)=>{const[x0,y0,x1,y1]=f,h=26;pf(c,[P(x0,y0,0),P(x1+.3,y0,0),P(x1+.3,y1+.2,0),P(x0,y1+.2,0)],'rgba(70,95,150,.2)',false);if(!dl)trunk(c,P);
    pf(c,[P(x0,y0,0),P(x1,y0,0),P(x1,y1,0),P(x0,y1,0)],'#b08a5e');pf(c,[P(x0,y0,0),P(x1,y0,0),P(x1,y0,h),P(x0,y0,h)],'#5b3f2b');pf(c,[P(x0,y0,0),P(x0,y1,0),P(x0,y1,h),P(x0,y0,h)],'#4a3323');
    for(let u=x0+.16;u<x1;u+=.16)ln(c,P(u,y0,0),P(u,y0,h),'rgba(0,0,0,.25)',LW*.7);
    box(c,P,x0+.2,-.6,x1-.25,-.36,0,7,'#d2a86e','#a87a4a','#8a603a');box(c,P,x0+.2,-.32,x1-.25,-.08,0,7,'#dcb47c','#a87a4a','#8a603a');box(c,P,x0+.3,-.5,x1-.35,-.2,7,14,'#e2bd88','#b0824e','#8f653c');
    for(const[a,b]of[[x1,y0],[x0,y1],[(x0+x1)/2,y1],[x1,y1]])box(c,P,a-.06,b-.06,a+.06,b+.06,0,h,null,'#8a5f3e','#6a4630');for(const[a,s2]of[[x0,1],[x1,-1]])bar(c,P(a,y1,14),P(a+s2*.26,y1,h-1),'#8a5f3e',2);
    if(L&&lit>.05){const p=P((x0+x1)/2,0,18);L.push([p[0],p[1],70,lit])}
    c._wl='#7a5438';c._wr='#6a4630';roof(c,P,f,h,26,'x','#4f5a3e',null,det,0);if(dl)trunk(c,P);
    const q=P(dl?.3:-.35,.88,0);if(!BACK){cyl(c,q[0],q[1],5.5,7,'#7a5438',SN?'#f6f9fe':'#d9ae76');bar(c,[q[0]+1,q[1]-8],[q[0]+9,q[1]-20],wood,1.4);pf(c,[[q[0]-3,q[1]-7],[q[0]+3,q[1]-11],[q[0]+5,q[1]-7],[q[0],q[1]-4]],'#aab4c2')}}}}
 // Hohe Trockenscheune mit offenem Boden voller Flachs, davor Röstteich, Garben und blaue Blüten
 case'flachsroeste':{const f=dl?[-1.4,-.75,-.05,.45]:[.05,-.75,1.4,.45],h=33,feat=(c,P)=>{const R=.62,m=P(.72+X,-.32,0);if(!SN&&SEA!==0)for(let j=0;j<3;j++)for(let k=0;k<9;k++){const p=P(.08+k*.15+X,.56+j*.15,0);ln(c,p,[p[0],p[1]-7],'#6a9a4a',LW);if(SEA!==3)el(c,p[0],p[1]-8,1.8,1.6,'#6f8fe0',false)}
    el(c,m[0],m[1],R*48,R*24,SN?'#dfe8f2':'#8f8a78');el(c,m[0],m[1],R*41,R*19.5,ICE?'#cfe6f4':'#6f9a9a');for(const[a,b]of[[-12,-3],[4,-6],[10,3],[-5,5]]){ln(c,[m[0]+a-7,m[1]+b],[m[0]+a+7,m[1]+b],OUT,6);ln(c,[m[0]+a-6.5,m[1]+b],[m[0]+a+6.5,m[1]+b],'#c2a85e',4);ln(c,[m[0]+a,m[1]+b-2],[m[0]+a,m[1]+b+2],dark,LW)}
    for(const[a,b]of[[.12,.3],[.5,.42],[.9,.36],[1.3,.2]]){const p=P(a+X,b,0);cone(c,p,6.5,19,'#d6bc6c','rgba(110,80,20,.5)',SN);ln(c,[p[0]-3.6,p[1]-9],[p[0]+3.6,p[1]-9],'#8a5a30',LW*1.4);if(!SN)for(const d of[-3,0,3])el(c,p[0]+d,p[1]-20-Math.abs(d)*-.3,1.7,1.4,'#a8803c',false)}};
   return{f,h,wl:'#b08a5a',wr:'#8e6c44',pat:'vplank',pl:3,rh:26,rc:'#c0a158',sh:'#6a4a30',cur:'#f2dca0',wl2:[],dl:dl?[-.9,-.56,15,'#5a3c28']:null,wr2:[],dr:dl?null:[-.3,.04,15,'#5a3c28'],ch:null,pre:dl?null:(c,P)=>feat(c,P),
    post:(QL,QR,c,P)=>{const lo=(q,u0,u1)=>{pf(c,q(u0,u1,18,30),'#3a2a22');const n=Math.round((u1-u0)/.13);for(let k=0;k<n;k++){const u=u0+.065+k*(u1-u0)/n,a=q(u,u,29,29)[0];pf(c,[[a[0]-1.6,a[1]],[a[0]+1.6,a[1]],[a[0]+3,a[1]+10],[a[0]-3,a[1]+10]],k%2?'#d8c078':'#c8ac60')}const a=q(u0,u1,24,24);ln(c,a[0],a[1],'#6a4a30',LW*1.4)};lo(QL,f[0]+.1,f[2]-.1);lo(QR,f[1]+.14,f[3]-.14);thatch(c,P,f,h,26,'x','#8f7236');if(dl)feat(c,P)}}}
 // Reetdach fast bis zum Boden, daneben mannshohe Reetgarben
 case'reetschneider':{const f=dl?[-.92,-.85,.42,.36]:[-.85,-.92,.36,.42],h=17;return{f,h,ridge:dl?'x':'y',wl:'#f0e6d2',wr:'#d2c4a6',pl:3,rh:46,rc:'#c4a75e',sh:'#4a7a8a',cur:'#f2dca0',wl2:[],dl:null,wr2:[],dr:null,ch:null,
   ...(dl?{dl:[-.4,-.12,16,'#3f6a7a']}:{dr:[-.4,-.12,16,'#3f6a7a']}),
   post:(QL,QR,c,P)=>{const q=Q(P);thatch(c,P,f,h,46,dl?'x':'y','#8a7038');
    if(!BACK){const g=(u0,u1,z0,z1)=>{const E=(u,z)=>{const k=(z-(h-3))/49;return q(u,.48-k*.725,z)};return[E(u0,z0),E(u1,z0),E(u1,z1),E(u0,z1)]};const a=g(-.36,-.12,20,33);pf(c,a,'#f7f1e6');pf(c,g(-.33,-.15,22,31),lit>.05?'#ffd57e':'#8fb6dd');c.beginPath();c.moveTo(a[0][0]-3,a[0][1]-9);c.quadraticCurveTo((a[2][0]+a[3][0])/2,a[2][1]-11,a[1][0]+4,a[1][1]-8);c.lineWidth=4.6;c.strokeStyle=OUT;c.stroke();c.lineWidth=2.8;c.strokeStyle=SN?'#f6f9fe':'#a88c48';c.stroke()}
    for(const[a,b,s]of[[.78,-.62,1.05],[.8,-.05,1.15],[.74,.55,1]]){const p=q(a,b,0);cone(c,p,8.5*s,34*s,'#cdb267','rgba(100,75,20,.5)',SN);for(const z of[10,22])ln(c,[p[0]-8.5*s*(1-z/38),p[1]-z*s],[p[0]+8.5*s*(1-z/38),p[1]-z*s],'#7a5230',LW*1.7);if(!SN)for(const d of[-3,-1,1,3])ln(c,[p[0]+d*.5,p[1]-33*s],[p[0]+d*1.6,p[1]-42*s],'#8a6a3a',LW*1.2)}
    const y=q(-.62,.72,0);if(!BACK){bar(c,y,[y[0]+4,y[1]-24],wood,1.5);c.beginPath();c.moveTo(y[0]+4,y[1]-24);c.quadraticCurveTo(y[0]-7,y[1]-27,y[0]-11,y[1]-17);c.lineWidth=LW*2.4;c.strokeStyle=OUT;c.stroke();c.lineWidth=LW*1.2;c.strokeStyle='#c3ccd8';c.stroke()}}}}
 // Siedehaus mit Dampfhaube, dickem Ziegelschlot und Salzkegeln
 case'salzsiederei':{const f=dl?[-1.4,-.75,.05,.6]:[-.05,-.75,1.4,.6],stack=(c,P)=>{const p=P(.5+X,-.52,0),r=11,H=74;c.beginPath();c.moveTo(p[0]-r,p[1]);c.quadraticCurveTo(p[0],p[1]+r,p[0]+r,p[1]);c.lineTo(p[0]+r*.62,p[1]-H);c.lineTo(p[0]-r*.62,p[1]-H);c.closePath();c.fillStyle='#b4604a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();for(let z=8;z<H-4;z+=8){const w=r*(1-.38*z/H);c.beginPath();c.moveTo(p[0]-w,p[1]-z);c.quadraticCurveTo(p[0],p[1]-z+4,p[0]+w,p[1]-z);c.strokeStyle='rgba(70,20,10,.35)';c.lineWidth=LW*.8;c.stroke()}
     el(c,p[0],p[1]-H,r*.82,4,SN?'#fbfdff':'#7a4034');el(c,p[0],p[1]-H-.5,r*.5,2.4,'#2b2238',false);if(c._smk)c._smk([p[0],p[1]-H-3])},
    heaps=(c,P)=>{for(const[a,b,r]of[[1.05,-.55,11],[.68,.12,10],[1.2,.15,12],[.5,.66,8]]){const p=P(a+X,b,0);cone(c,p,r,r*1.75,'#fbfcff',null,false);pf(c,[[p[0]+r*.1,p[1]-r*1.7],[p[0]+r*.92,p[1]+1],[p[0]+r*.2,p[1]+r*.33]],'rgba(120,140,180,.28)',false)}const s=P(.98+X,.7,0);bar(c,[s[0]+1,s[1]],[s[0]+7,s[1]-22],wood,1.6);pf(c,[[s[0]-3,s[1]+3],[s[0]+3,s[1]+3],[s[0]+4,s[1]-6],[s[0]-2,s[1]-6]],'#aab4c2')};
   return{f,h:21,wl:'#e8e4dc',wr:'#c9c2b6',pat:'stone',pl:4,rh:21,rc:'#96503e',sh:'#5a6a7a',cur:'#f2dca0',wl2:dl?[win(-1.22,-.98,8,16),win(-.34,-.1,8,16)]:[win(.12,.36,8,16),win(.98,1.22,8,16)],dl:dl?[-.8,-.5,17,'#4a3020']:null,wr2:dl?[[-.2,.1,8,16]]:[],dr:dl?null:[-.22,.08,17,'#4a3020'],ch:null,pre:(c,P)=>{stack(c,P);if(!dl)heaps(c,P)},
    post:(QL,QR,c,P)=>{const m=(f[0]+f[2])/2,y=(f[1]+f[3])/2;box(c,P,m-.36,y-.13,m+.36,y+.17,36,47,null,'#5a4a42','#463a34');for(const u of[-.24,0,.24])ln(c,P(m+u,y+.17,38),P(m+u,y+.17,46),'#d8cfc0',LW*1.2);pf(c,[P(m-.44,y+.24,46),P(m+.44,y+.24,46),P(m+.44,y+.02,55),P(m-.44,y+.02,55)],SN?'#f6f9fe':'#96503e');pf(c,[P(m+.44,y+.24,46),P(m+.44,y-.2,46),P(m+.44,y+.02,55)],'#7a4034');puffs(c,P(m,y,54),4,1.05);if(dl)heaps(c,P)}}}
 }return null}
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){return KBAU.has(type)?kbau(type,face!=='R',t,lit,L):o.apply(this,arguments)}}

// ===== 6.73 (Finn): Wegstation und Fährherberge innen ausgebaut =====
// Hinten die Gaststube mit Rückwand und Fenster, vorn die Nebenräume (halbhohe Zwischenwände, gezeichnet wie beim Gasthaus als Grundriss).
// room.js fragt hier nach: talRoomDim (Größe), talPlan (Lage), talSub (Nebenräume) und talStube (Gaststube).
const TALROOMS={talherberge:[['one','Gaststube',12,6.5],['tz0','Zimmer 1',3,4],['tz1','Zimmer 2',3,4],['tz2','Zimmer 3',3,4],['tz3','Zimmer 4',3,4]],wegstation:[['one','Gaststube',10.5,6],['tk','Küche',5,4],['ts','Pferdestall',5.5,4]]};
const TALRN={Gaststube:'Tavern room','Zimmer 1':'Room 1','Zimmer 2':'Room 2','Zimmer 3':'Room 3','Zimmer 4':'Room 4','Küche':'Kitchen',Pferdestall:'Stable'};
const talRoomDim=(b,k)=>{const r=b&&TALROOMS[b.type],q=r&&r.find(x=>x[0]===k);return q?[q[2],q[3]]:null};
{const o=roomsOf0;roomsOf0=b=>b&&TALROOMS[b.type]?TALROOMS[b.type].map(([k,l])=>[k,TLx(l,TALRN[l])]):o(b)}
function talPlan(b,fl){const D=TALROOMS[b.type],W=D[0][2],Y=D[0][3],L=k=>(fl.find(r=>r[0]===k)||[k,k])[1],items=[{k:'one',l:L('one'),x:0,y:0,w:W,d:Y,door:true,edgeR:true,ri:0}];let x=0;
 for(const[k,,w,d]of D.slice(1)){items.push({k,l:L(k),x,y:Y,w,d,door:false,edgeR:false,ri:1,gx:w/2,noDL:true});x+=w}return{X:W,Y:Y+D[1][3],items}}
Object.assign(WST,{talherberge:[[.6,1.9,'work'],[4.1,1.0,'work'],[6.0,3.1,'serve']],wegstation:[[1.2,.95,'work'],[5.5,2.9,'serve'],[8.0,3.45,'serve']]});
CUST.wegstation=[[1.0,2.6],[1.9,2.65]];
// Gäste als Figuren (nur Anzeige). Herberge: die echten Übernachtungsgäste. Nachts im Bett, morgens und abends in der Gaststube, sonst im Zimmer oder unterwegs.
const talFig=(id,f,c,r)=>({id,sex:f?'f':'m',kid:false,look:{c,h:f?'#c9b48a':'#2b2238',r,hs:Math.abs(id)%3}});
const talGFig=g=>talFig(-7000-(g.bed||0)-(g.b||0)*7,g.f,g.c,g.h);
function talGWhere(g,hr){if(hr>=21.5||hr<6.8)return'bed';if(hr<9||hr>=18)return'stube';return hsh(g.bed*7+Math.floor(hr/2)+(g.b||0),Math.floor(gNow()/24))<.45?'room':'out'}
// Wegstation: Hier sitzt nur, wer auf der Karte wirklich eingekehrt ist (reise.js), und nur an Tagen, an denen jemand arbeitet (gastOffen, 6.89).
// Erfundene Rastende gibt es nur noch beim Blick in fremde Dörfer (nachbar.js), dort steht der Verkehr
function talRast(b){return window.VISIT&&VISIT.nb?talRast0(b):reiInside(b).slice(0,12).map(reiTap)}
function talRast0(b){const g=gNow(),hr=g%24,d=Math.floor(g/24);if(hr<9||!gastOffen(b))return[];const s=d*12+Math.floor(hr/2),busy=hr>=11&&hr<14||hr>=17,n=Math.min(6,Math.round((busy?2.6:.8)*(talNearRoad(b)?1:.4)+hsh(b.id,s)*2.4)),o=[];
 for(let i=0;i<n;i++){const q=k=>hsh(s*3+i*17+k,b.id+k);const f=q(1)<.45,p=talFig(-8000-(s%40)*8-i,f,GLOOK[q(2)*GLOOK.length|0],GHAIR[q(3)*GHAIR.length|0]),L=f?F_NAMES:M_NAMES;
  p.wtxt=`${L[q(4)*L.length|0]} ${SURN[q(5)*SURN.length|0]} ${TLx('aus','from')} ${REIFROM[q(6)*REIFROM.length|0]} · ${gastWhy(s+i,b.id+7)} · ${TLx('macht hier Rast, will dann nach','is resting here, then on to')} ${gastTo(s+i,b.id+8)}`;o.push(p)}return o}
// Gaststube beider Häuser. H = Helfer aus workRoom (room.js)
function talStube(c,R,u,b,t,add,L,H){const{B,brl,lampR,fpR,table}=H,hb=b.type==='talherberge',hr=gNow()%24;
 const bench=(x0,x1,y)=>add((x0+x1)/2+y+.12,()=>{for(const x of[x0+.12,x1-.12])B(x-.05,y-.1,x+.05,y+.1,0,.4,null,'#7a4b2e','#5a3424');B(x0,y-.14,x1,y+.14,.4,.47,'#a87a4e','#8a5a36','#6a4126')});
 const plate=(x,y,z,k)=>{const q=R(x,y,z);el(c,q[0],q[1],u*.15,u*.07,'#f6f2ea');if(k%3===0){el(c,q[0],q[1]-u*.02,u*.1,u*.035,'#a8bccc',false);pf(c,[[q[0]+u*.08,q[1]-u*.02],[q[0]+u*.14,q[1]-u*.05],[q[0]+u*.14,q[1]+u*.01]],'#a8bccc',false)}else if(k%3===1)el(c,q[0],q[1]-u*.03,u*.08,u*.045,'#c98f4a',false);else el(c,q[0],q[1]-u*.02,u*.09,u*.035,'#b5473a',false)};
 const mug=(x,y,z)=>{const q=R(x,y,z);cyl(c,q[0],q[1],u*.06,u*.14,'#c98f2b','#fbf6e6')},candle=(x,y,z)=>{const q=R(x,y,z);cyl(c,q[0],q[1],u*.035,u*.16,'#fbf3dc','#e8dcc0');el(c,q[0],q[1]-u*.21,u*.035,u*.06,'#ffd27a',false);L.push([q[0],q[1]-u*.2,55,.7])};
 const trunk=(x0,y0,x1,y1,z,h,col)=>{B(x0,y0,x1,y1,z,z+h,mix(col,'#ffffff',.18),col,mix(col,'#000000',.25));for(const f of[.25,.75]){const x=x0+(x1-x0)*f;ln(c,R(x,y1,z),R(x,y1,z+h),'#c9a84a',LW*1.3);ln(c,R(x,y1,z+h),R(x,y0,z+h),'#c9a84a',LW*1.1)}};
 // Kamin an der Rückwand: gemauert, mit Sims, Feuer und Holzkorb
 const hearth=x=>{add(x+.75+.6,()=>{fpR(x,.02,x+1.5,.6,0,3.2);const st='#b6a99a',s2='#958877',s3='#786b5c';B(x,.02,x+1.5,.6,0,1.45,st,s2,s3);B(x+.22,.02,x+1.28,.42,1.45,3.2,st,s2,s3);B(x-.12,-.02,x+1.62,.74,1.42,1.54,'#a87a4e','#8a5a36','#6a4126');
   for(const[a,z]of[[.05,.2],[.05,.62],[.05,1.04],[1.26,.2],[1.26,.62],[1.26,1.04],[.35,2],[.8,2.5]])pf(c,[R(x+a,z>1.5?.425:.605,z),R(x+a+.2,z>1.5?.425:.605,z),R(x+a+.2,z>1.5?.425:.605,z+.22),R(x+a,z>1.5?.425:.605,z+.22)],'rgba(60,45,30,.16)',false);
   const F=(a,z)=>R(x+a,.61,z);pf(c,[F(.32,.08),F(1.18,.08),F(1.18,.75),F(1.0,1.0),F(.5,1.0),F(.32,.75)],'#2b2230');for(const[a,h]of[[.55,.42],[.75,.62],[.95,.4]]){const w=h+Math.sin(t*7+a*9)*.06;pf(c,[F(a-.13,.16),F(a+.13,.16),F(a+Math.sin(t*4+a)*.03,.16+w)],'#ff8a2e',false);pf(c,[F(a-.06,.16),F(a+.06,.16),F(a,.16+w*.6)],'#ffd56a',false)}ln(c,F(.42,.14),F(1.08,.2),'#6a4126',LW*3);ln(c,F(.42,.2),F(1.08,.14),'#7a4b2e',LW*3);const f=F(.75,.4);L.push([f[0],f[1],150,1,'#ff9a50']);
   for(const[a,k]of[[.2,0],[.75,1],[1.3,2]]){const q=R(x+a,.4,1.54);if(k===1){pf(c,[[q[0]-u*.12,q[1]],[q[0]+u*.12,q[1]],[q[0]+u*.12,q[1]-u*.3],[q[0]-u*.12,q[1]-u*.3]],'#8a5a36');el(c,q[0],q[1]-u*.18,u*.07,u*.08,'#fbf6e6')}else cyl(c,q[0],q[1],u*.05,u*.2,'#c9a54a','#fbf3dc')}});
  brl(x+1.95,.45,.24,.42,'#c9a46a');add(x+1.95+.47,()=>{for(const[a,z]of[[-.1,.5],[.08,.5],[0,.6]]){const q=R(x+1.95+a,.45,z);el(c,q[0],q[1],u*.1,u*.06,'#e0b57c')}})};
 const clock=x=>add(x+.6,()=>{fpR(x,.05,x+.5,.45,0,2.3);B(x,.05,x+.5,.45,0,2.0,'#7a4b2e','#6a4126','#4a2a1a');B(x-.05,.02,x+.55,.5,2.0,2.12,'#9a6a40','#7a4b2e','#5a3424');const q=R(x+.25,.455,1.62);el(c,q[0],q[1],u*.15,u*.17,'#fbf6e6');const m=hr*Math.PI*2,h=hr/12*Math.PI*2;ln(c,q,[q[0]+Math.sin(m)*u*.11,q[1]-Math.cos(m)*u*.12],OUT,LW);ln(c,q,[q[0]+Math.sin(h)*u*.07,q[1]-Math.cos(h)*u*.08],OUT,LW*1.4);const pd=R(x+.25+Math.sin(t*2.4)*.07,.455,.6);ln(c,R(x+.25,.455,1.25),pd,'#c9a54a',LW);el(c,pd[0],pd[1],u*.06,u*.06,'#e8c86a')});
 // Tisch samt Geschirr in einem Stück, damit Gäste davor und dahinter die Teller nie verdecken
 const seats=[];const tafel=(x0,x1,y,w)=>{const Y=y+w,n=Math.max(2,Math.round((x1-x0)/.85));bench(x0+.1,x1-.1,y-.38);bench(x0+.1,x1-.1,Y+.38);
  add((x0+x1)/2+Y,()=>{for(const[a,d]of[[x0+.06,Y-.06],[x1-.06,Y-.06],[x1-.06,y+.06]])ln(c,R(a,d,0),R(a,d,.75),OUT,LW*1.8);B(x0,y,x1,Y,.75,.87,'#9a6a40','#9a6a40','#74502f');for(let k=0;k<n;k++){const x=x0+(k+.5)*(x1-x0)/n;plate(x,y+.2,.88,k);plate(x,Y-.18,.88,k+1);mug(x+.24,y+.26,.88);mug(x-.24,Y-.24,.88)}candle((x0+x1)/2,y+w/2,.88)});
  for(let k=0;k<n;k++){const x=x0+(k+.5)*(x1-x0)/n;seats.push([x,y-.34,'sit'],[x,Y+.44,'sitb'])}};
 if(hb){
  add(.05,()=>pf(c,[R(6.2,1.7,.01),R(10.3,1.7,.01),R(10.3,4.55,.01),R(6.2,4.55,.01)],'rgba(150,52,52,.8)'));add(.06,()=>pf(c,[R(6.4,1.9,.01),R(10.1,1.9,.01),R(10.1,4.35,.01),R(6.4,4.35,.01)],'rgba(214,170,96,.35)'));
  // Empfang: Schlüsselbrett mit vier Haken (belegte Zimmer ohne Schlüssel), Tresen mit Gästebuch und Glocke
  add(.1,()=>{const used=new Set(gastAt(b).map(g=>g.bed));pf(c,[R(.02,1.1,1.4),R(.02,2.5,1.4),R(.02,2.5,2.3),R(.02,1.1,2.3)],'#7a4b2e');pf(c,[R(.03,1.18,1.48),R(.03,2.42,1.48),R(.03,2.42,2.22),R(.03,1.18,2.22)],'#a87a4e',false);for(let k=0;k<4;k++){const q=R(.04,1.33+k*.31,2.05);el(c,q[0],q[1],u*.03,u*.03,'#3a3040',false);if(!used.has(k)){ln(c,q,[q[0],q[1]+u*.26],'#e8c86a',LW*1.8);el(c,q[0],q[1]+u*.05,u*.05,u*.05,'#e8c86a');ln(c,[q[0],q[1]+u*.24],[q[0]+u*.07,q[1]+u*.24],'#e8c86a',LW*1.6)}}});
  for(let y0=.9;y0<3.0;y0+=.7)add(1.4+y0+.35,()=>{B(1.15,y0,1.65,y0+.7,0,1.0,'#a87a4e','#8a5a36','#6a4126');B(1.08,y0-.04,1.72,y0+.74,1.0,1.08,'#c9a46a','#a87a4e','#8a5a36');if(y0<1)return;if(y0<2){pf(c,[R(1.18,y0+.12,1.09),R(1.62,y0+.12,1.09),R(1.62,y0+.58,1.09),R(1.18,y0+.58,1.09)],'#fbf6e6');ln(c,R(1.4,y0+.12,1.095),R(1.4,y0+.58,1.095),'#a89878',LW)}else{const q=R(1.4,y0+.35,1.08);c.beginPath();c.arc(q[0],q[1],u*.11,Math.PI,0);c.closePath();c.fillStyle='#e8c86a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,q[0],q[1]-u*.13,u*.03,u*.03,'#c9a54a')}});
  // Frühstücksbuffet unter der Rückwand
  add(4.15+.55,()=>{B(3.3,.08,5.0,.55,0,.9,'#8a5a36','#7a4b2e','#5a3424');B(3.24,.04,5.06,.6,.9,.98,'#f2ead6','#e0d4b8','#c9bb9a');for(const x of[3.72,4.14,4.56]){ln(c,R(x,.555,.08),R(x,.555,.84),'rgba(30,15,8,.4)',LW)}const q=R(3.6,.32,.98);el(c,q[0],q[1]-u*.05,u*.2,u*.12,'#c98f4a');for(const d of[-.08,.02,.12])ln(c,[q[0]+d*u-u*.03,q[1]-u*.12],[q[0]+d*u+u*.03,q[1]-u*.04],'#8a5a30',LW);const k=R(4.15,.32,.98);cyl(c,k[0],k[1],u*.12,u*.3,'#5a8cbd','#fbfdff');plate(4.45,.32,.98,0);const j=R(4.8,.32,.98);cyl(c,j[0],j[1],u*.08,u*.2,'#e8dcc0','#b5473a')});
  add(.02,()=>{const f=(x0,x1,z0,z1,k)=>{pf(c,[R(x0,.02,z0),R(x1,.02,z0),R(x1,.02,z1),R(x0,.02,z1)],'#8a5a36');pf(c,[R(x0+.08,.03,z0+.08),R(x1-.08,.03,z0+.08),R(x1-.08,.03,z1-.08),R(x0+.08,.03,z1-.08)],k?'#cfe2ee':'#8fb6dd',false);const m=R((x0+x1)/2,.04,(z0+z1)/2-.05);if(k){pf(c,[[m[0]-u*.03,m[1]+u*.2],[m[0]+u*.05,m[1]+u*.22],[m[0]+u*.03,m[1]-u*.2],[m[0]-u*.01,m[1]-u*.21]],'#c4463a');}else{pf(c,[[m[0]-u*.24,m[1]-u*.02],[m[0]+u*.24,m[1]+u*.18],[m[0]+u*.14,m[1]+u*.24],[m[0]-u*.16,m[1]+u*.1]],'#7a4b2e');pf(c,[[m[0],m[1]+u*.06],[m[0],m[1]-u*.3],[m[0]+u*.2,m[1]+u*.12]],'#fbf6e6')}};f(3.5,4.7,1.5,2.4,0);f(6.15,6.75,1.45,2.35,1)});
  clock(5.4);hearth(7.4);
  // Regal mit Buddelschiff und Büchern, darunter Lesesessel
  add(.3,()=>{for(const z of[1.35,2.05]){B(9.95,.02,11.7,.3,z,z+.07,'#a87a4e','#8a5a36','#6a4126')}const cs=['#b5473a','#3f6fb5','#3e7a52','#c98f2b','#8a5a9a'];for(let k=0;k<9;k++){const h=.3+(k*7%4)*.04;B(10.05+k*.1,.06,10.13+k*.1,.24,1.42,1.42+h,cs[k%5],cs[k%5],mix(cs[k%5],'#000000',.25))}const q=R(11.3,.2,1.56);el(c,q[0],q[1],u*.26,u*.13,'rgba(200,228,240,.85)');pf(c,[[q[0]-u*.14,q[1]+u*.02],[q[0]+u*.12,q[1]+u*.05],[q[0]+u*.06,q[1]+u*.09],[q[0]-u*.1,q[1]+u*.07]],'#7a4b2e',false);pf(c,[[q[0],q[1]+u*.02],[q[0],q[1]-u*.1],[q[0]+u*.09,q[1]+u*.02]],'#fbfdff',false);for(const x of[10.4,11.0,11.5]){const p=R(x,.18,2.12);cyl(c,p[0],p[1],u*.08,u*.18,['#c98f2b','#3e6a3a','#b5473a'][Math.round(x*2)%3],'#f6f0dc')}});
  for(const[y,col]of[[1.3,'#4a7a8a'],[2.85,'#a8604a']])add(11.2+y+.1,()=>{fpR(10.75,y-.38,11.6,y+.38,0,1.25);const d=mix(col,'#000000',.2),l=mix(col,'#ffffff',.18);B(11.4,y-.38,11.62,y+.38,0,1.2,l,col,d);B(10.8,y-.38,11.4,y-.22,0,.68,l,col,d);B(10.8,y-.22,11.4,y+.22,0,.46,l,col,d);B(10.8,y+.22,11.4,y+.38,0,.68,l,col,d)});
  add(11.15+2.08,()=>{const q=R(11.15,2.08,.6);ln(c,R(11.15,2.08,0),q,OUT,LW*2.4);el(c,q[0],q[1],u*.26,u*.13,'#9a6a40');cyl(c,q[0],q[1],u*.06,u*.14,'#fbfdff','#8a5a36')});
  tafel(6.7,9.8,2.75,.8);lampR(6.95);
  // Gepäck neben dem Aufgang zu den Zimmern
  add(11+5.3,()=>{trunk(10.6,4.75,11.6,5.3,0,.5,'#7a4b2e');trunk(10.75,4.82,11.45,5.22,.5,.34,'#5a6a3a')});
  add(2.6+5.0,()=>{const q=R(2.6,4.95,0);cyl(c,q[0],q[1],u*.2,u*.32,'#a8603a','#5a3a26');for(const[dx,h]of[[-.2,.8],[0,1.0],[.2,.78],[-.1,.6],[.12,.6]]){ln(c,[q[0]+dx*u*.3,q[1]-u*.32],[q[0]+dx*u,q[1]-u*h],'#3e7a42',LW*2);el(c,q[0]+dx*u,q[1]-u*h,u*.12,u*.15,'#5f9f56')}});
  // Übernachtungsgäste und Reisende von der Karte, die nur kurz einkehren
  gastStube(c,R,u,b,t,add,gastAt(b).map(g=>{const p=talGFig(g),wh=talGWhere(g,hr);p.wtxt=herbTxt(g,wh);return{id:gastKey(g),p,wh,rv:'tz'+g.bed,zt:[g.bed*3+1.5,RY-.3]}}),reiInside(b).slice(0,3).map(v=>({id:v.p.id,p:reiTap(v)})),seats,{ord:[0,3,6,1,4,7,2,5]})
 }else{
  // Theke mit Zapfhahn, dahinter Flaschenregal; Fahrplan und Wegekarte an der Rückwand
  add(.25,()=>{for(const z of[1.35,1.9]){B(.02,.3,.3,2.2,z,z+.06,'#a87a4e','#8a5a36','#6a4126');for(let k=0;k<7;k++){const q=R(.18,.45+k*.25,z+.06),col=['#3e6a3a','#8a2a26','#c98f2b','#5a7a9a'][(k+(z>1.5?1:0))%4];pf(c,[[q[0]-u*.05,q[1]],[q[0]+u*.05,q[1]],[q[0]+u*.05,q[1]-u*.2],[q[0]+u*.02,q[1]-u*.32],[q[0]-u*.02,q[1]-u*.32],[q[0]-u*.05,q[1]-u*.2]],col)}}});
  add(1.4+2.0,()=>{B(.6,1.45,2.5,2.0,0,1.0,'#a87a4e','#8a5a36','#6a4126');B(.54,1.39,2.56,2.06,1.0,1.08,'#c9a46a','#a87a4e','#8a5a36');for(const x of[1.07,1.55,2.03])ln(c,R(x,2.005,.1),R(x,2.005,.92),'rgba(30,15,8,.35)',LW);const q=R(1.0,1.7,1.08);cyl(c,q[0],q[1],u*.17,u*.36,'#9a6a40','#7a4b2e');ln(c,[q[0]+u*.15,q[1]-u*.1],[q[0]+u*.26,q[1]-u*.06],'#c9a54a',LW*2);for(const x of[1.5,1.75,2.0])mug(x,1.78,1.08);const b0=R(2.32,1.7,1.08);el(c,b0[0],b0[1],u*.08,u*.05,'#c9a84a')});
  brl(.42,.62,.28,.62);
  add(.02,()=>{pf(c,[R(3.5,.02,1.15),R(5.3,.02,1.15),R(5.3,.02,2.35),R(3.5,.02,2.35)],'#8a5a36');pf(c,[R(3.58,.03,1.23),R(5.22,.03,1.23),R(5.22,.03,2.27),R(3.58,.03,2.27)],'#e8dcb8',false);pf(c,[R(3.58,.035,1.23),R(5.22,.035,1.23),R(5.22,.035,1.42),R(4.4,.035,1.55),R(3.58,.035,1.4)],'#9cc3de',false);c.strokeStyle='#8a5a36';c.lineWidth=LW*1.5;c.beginPath();[[3.7,1.75],[4.0,1.62],[4.3,1.9],[4.7,1.7],[5.1,1.95]].forEach(([x,z],i)=>{const q=R(x,.04,z);i?c.lineTo(...q):c.moveTo(...q)});c.stroke();for(const[x,z]of[[3.7,1.75],[4.3,1.9],[5.1,1.95]])el(c,...R(x,.04,z),u*.05,u*.05,'#d9473e',false);
   pf(c,[R(5.7,.02,1.2),R(7.1,.02,1.2),R(7.1,.02,2.3),R(5.7,.02,2.3)],'#5a3424');pf(c,[R(5.77,.03,1.27),R(7.03,.03,1.27),R(7.03,.03,2.23),R(5.77,.03,2.23)],'#36443c',false);for(let k=0;k<4;k++){const z=2.05-k*.2;ln(c,R(5.9,.04,z),R(6.2,.04,z),'rgba(250,250,235,.85)',LW*1.2);ln(c,R(6.35,.04,z),R(6.6+(k*3%4)*.1,.04,z),'rgba(250,250,235,.6)',LW*1.1)}});
  hearth(7.9);
  add(.1,()=>{ln(c,R(.02,3.0,1.75),R(.02,4.3,1.75),'#6a4126',LW*2.4);const n=Math.min(3,[...((gastSpur(b,'one')||{m:new Map()}).m.values())].filter(z=>z.st==='da').length);for(let k=0;k<3;k++){const y=3.2+k*.42,q=R(.04,y,1.72);el(c,q[0],q[1],u*.04,u*.04,'#3a3040',false);if(k>=n)continue;const col=['#5a6a8a','#8a4a3a','#5a7a4a'][k];pf(c,[q,R(.04,y-.17,1.6),R(.04,y-.22,.85),R(.04,y+.22,.85),R(.04,y+.17,1.6)],col);ln(c,q,R(.04,y,.88),'rgba(30,20,40,.35)',LW*.8)}});
  tafel(6.0,8.3,2.15,.75);tafel(8.0,9.9,4.3,.7);
  add(3.6+3.3,()=>{const q=R(3.6,3.3,.78);ln(c,R(3.6,3.3,0),q,OUT,LW*2.6);el(c,q[0],q[1],u*.5,u*.25,'#a06a40');mug(3.45,3.2,.8);mug(3.8,3.35,.8);const k=R(3.55,3.5,.8);pf(c,[[k[0]-u*.05,k[1]-u*.05],[k[0]+u*.07,k[1]-u*.05],[k[0]+u*.07,k[1]+u*.04],[k[0]-u*.05,k[1]+u*.04]],'#fbf6e6')});
  for(const[x,y]of[[2.95,3.3],[4.25,3.3]]){add(x+y,()=>{for(const[a,d]of[[-.13,.13],[.13,.13],[.13,-.13]])ln(c,R(x+a,y+d,0),R(x+a,y+d,.42),OUT,LW*1.5);B(x-.17,y-.17,x+.17,y+.17,.42,.48,'#8a5a36','#7a4b2e','#5a3424')});seats.push([x,y+.03,'sit'])}
  add(5.7+5.2,()=>{trunk(5.2,4.75,6.1,5.2,0,.48,'#7a4b2e');trunk(5.35,4.8,5.95,5.15,.48,.3,'#5a6a3a')});
  gastWalk(c,R,u,b,t,add,talRast(b).map(p=>({id:p.id,p})),seats,{ord:[4,1,0,5,8,10,3,7,9,11,2,6]});
  lampR(3.3)}}
