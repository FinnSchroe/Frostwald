function marketHtml(){const st=mktStock(),cool=mktCool(),fee=mktFee(),n=mktStalls(),si=supplyInfo();
 let h=`<h3>Markttag</h3><p>Auf dem Markt füllen die Gewerbe ihre Rohstofflager auf, etwa Mehl für die Bäckerei oder Papier für die Zeitung. Was das Dorf selbst herstellt und zurückhält, kaufen sie hier billig, den Rest teurer bei fremden Händlern. Ohne Markttag werden die Lager nach einigen Wochen leer, dann arbeiten die Betriebe nur noch mit halber Kraft. Betriebe können außerdem bis zu 30 % ihrer Ware zum Verkauf zurücklegen, die bringt hier 40 % mehr. Höchstens ein Markttag pro echtem Tag.</p>`;
 const nk=Object.keys(si.need).filter(k=>si.need[k]>=1);
 h+=`<div class="kasse"><b>${si.low?`${si.low} ${si.low===1?'Betrieb hat':'Betriebe haben'} fast leere Lager`:'Die Lager der Betriebe sind gut gefüllt'}</b><p>${nk.length?'Gebraucht wird: '+nk.map(k=>`${Math.ceil(si.need[k])} ${RES[k].n} (im Dorf ${Math.floor(S.res[k]||0)})`).join(', ')+`. Rücklagen der Betriebe: ${si.fund} Punkte.`:'Gerade braucht niemand etwas.'}</p>
  <p>${n} ${n===1?'Stand':'Stände'} mit Ware für ${Math.floor(st)} Punkte, Verkauf bringt ${Math.round(st*1.4)}. Standgeld: ${fee}.${cool>0?` Nächster Markttag in ${dur(realMin(cool))}.`:''}</p><button class="btn" data-mkt${cool>0||S.pts<fee||festActive()?' disabled':''}>Markttag abhalten</button></div>`;
 return h}
const MOVABLE=['ofen','sitz','tisch','musik','schrank'];
function previewItem(b,x){cancelPreview();RPREV={b:b.id,sl:x.slot,id:x.id,old:b.pos&&b.pos[x.slot]?[...b.pos[x.slot]]:null};const mv=MOVABLE.includes(x.slot)||x.id==='licht_M';
 $('rbuyT').innerHTML=`<b>${esc(x.n)}</b><br><span>${mv?'Im Bild verschieben, dann':'Vorschau,'} ${itemPrice(x)} Punkte</span>`;$('rbuyOK').textContent='Kaufen';$('rbuy').hidden=false}
function cancelPreview(){if(!RPREV)return;const b=byId(RPREV.b);if(b&&b.pos){if(RPREV.old)b.pos[RPREV.sl]=RPREV.old;else delete b.pos[RPREV.sl]}RPREV=null;$('rbuy').hidden=true}
$('rbuyX').onclick=()=>{cancelPreview();rerender()};
$('rbuyOK').onclick=()=>{if(!RPREV)return;const b=byId(RPREV.b),x=ITEM[RPREV.id];if(!b){cancelPreview();return}if(!pay(itemPrice(x)))return;b.items[x.slot]=x.id;RPREV=null;$('rbuy').hidden=true;toast(`${x.n} steht jetzt im Haus.`);rerender();save()};
let RDRAG=null,RD0=null,rcDragged=false;
const rcv=$('rc');
rcv.addEventListener('pointerdown',e=>{const b=byId(roomB);if(!b||BT[b.type].kind!=='house'||!FLOORM)return;if(roomTab!=='e'&&!RPREV)return;const r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 let bs=null,bd=1e9;for(const h of IHIT){if(RPREV&&h.sl!==RPREV.sl&&roomTab!=='e')continue;const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;bs=h}}
 if(bs&&bd<Math.max(36,FLOORM.u*1.1)){RD0={sl:bs.sl,x,y,ox:bs.x-x,oy:bs.y-y};try{rcv.setPointerCapture(e.pointerId)}catch(_){}}});
rcv.addEventListener('pointermove',e=>{if(!RD0)return;const b=byId(roomB),r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!RDRAG&&Math.hypot(x-RD0.x,y-RD0.y)<8)return;RDRAG={sl:RD0.sl};
 const{u,ox,oy}=FLOORM,sx=x+RD0.ox,sy=y+RD0.oy+u*.5,a=(sx-ox)/u,c2=(sy-oy)*2/u,fx=clamp((a+c2)/2,.4,FURNMAX),fy=clamp((c2-a)/2,.4,RY-.4);b.pos=b.pos||{};b.pos[RD0.sl]=[fx,fy]});
function rcUp(){if(RDRAG){rcDragged=true;if(!RPREV)save()}RDRAG=null;RD0=null}
rcv.addEventListener('pointerup',rcUp);rcv.addEventListener('pointercancel',rcUp);

// Spätspiel-Oberfläche
function bookHtml(){const B=S.book;let h='<h3>Haushaltsbuch</h3>';if(!B)return h+'<p>Nach dem ersten Feierabend steht hier, was der Tag gebracht und gekostet hat.</p>';
 h+=`<div class="kasse"><b>Gestern: ${Math.round(B.net)} Punkte übrig von ${Math.round(B.gross)} erarbeiteten</b><p>Essen und Alltag der Arbeitenden: −${Math.round(B.food)} · Essen für Kinder, Alte und Leute ohne Arbeit: −${fmt(B.dep)} · Instandhaltung der Gebäude: −${fmt(B.maint)}${B.owe>=1?` · noch offen: ${Math.round(B.owe)}`:''}</p>
  <p>Die Kosten werden abends vom Tageslohn abgezogen, bevor er in die Kassen kommt. Unter null kann das Dorf nicht fallen. Schöne Häuser, gute Möbel und Ausstattung kosten mehr Instandhaltung.</p>
  <p><b>Kreisabgabe:</b> Erspartes über ${taxFree()} Punkten verliert jede Woche 12 % an den Landkreis.${B.tax?` Letzte Woche: −${B.tax}.`:''} Geld will also ausgegeben werden.</p></div>`;return h}
function villageHtml(){const vs=villages(),cost=expedCost(),fd=freeDirs(),ok=canExped();
 let h=`<h3>Neue Dörfer</h3><p>Ist das Dorf voll (${pop()} von ${vMax()}), kannst du eine Expedition ausrüsten: Bis zu 5 Leute ziehen in eine Himmelsrichtung los und gründen ein neues Dorf mit höchstens ${MAXPOPN} Einwohnern. Jedes Dorf hat seine eigene Kasse, Geld wandert nicht mit. Expedition: ${cost} Punkte.</p>`;
 if(fd.length)h+=`<div class="row">${fd.map(d=>`<button class="btn light" data-exped="${d}"${!ok||S.pts<cost?' disabled':''}>${DIRN[d]}</button>`).join('')}</div>`;else h+='<p>In alle vier Richtungen gibt es schon Nachbarförfer.</p>';
 if(!ok)h+=`<p>Noch ${vMax()-pop()} Einwohner, bis das Dorf voll ist.</p>`;
 if(vs.length>1){h+='<h3>Dörfer der Region</h3>';for(const v of vs){const me=v.id===(S.vid||0);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(v.name)}${v.id===0?' (Ursprungsdorf)':''}</b><span>${me?pop():v.pop||0} von ${v.max||MAXPOPN} Einwohnern</span></div>${me?'<span class="pr">hier bist du</span>':`<button class="btn light" data-vgo="${v.id}">Hinwandern</button>`}</div>`}
  h+='<p>Am Kartenrand stehen Wegweiser zu den Nachbardörfern. Antippen bringt dich hinüber.</p>'}
 return h}
function groundHtml(b){const D=DISC.find(x=>x.id===BT[b.type].ground),tr=(b.tr||[]).map(id=>S.p.find(p=>p.id===id)).filter(Boolean);
 let h=`<div class="kasse"><b>Trainingsgruppe ${D.n} (${tr.length} von 6)</b><p>Wer hier übt, kommt an Werktagen abends von 17:30 bis 19:30 Uhr und wird langsam besser, aber nur bis an sein Talent heran. Das Alter zählt mit: Am besten ist man zwischen ${D.peak[0]} und ${D.peak[1]} Jahren. Üben macht auch ein wenig zufriedener.</p></div>`;
 for(const p of tr)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}, ${ageOf(p)}</b><span>Jetzt ${abil(p,D.id)} · Talent ${talCap(p,D.id)} (${talWord(p.tal[D.id])}) · Training ${Math.round((p.sk[D.id]||0)*100)} %</span></div><button class="btn light" data-trrem="${p.id}">Raus</button></div>`;
 if(tr.length<6){const cand=S.p.filter(p=>ageOf(p)>=8&&!tr.includes(p)).sort((a,c2)=>c2.tal[D.id]-a.tal[D.id]);h+=`<div class="row"><select data-tradd="${b.id}" aria-label="In die Trainingsgruppe"><option value="">Jemanden zum Training holen …</option>${cand.map(p=>`<option value="${p.id}">${esc(pName(p))}, ${ageOf(p)} · jetzt ${abil(p,D.id)}, Talent ${talCap(p,D.id)}${groundOf(p)?' · übt woanders':''}</option>`).join('')}</select></div>`}
 return h}
function compHtml(){const cool=compCool(),fee=compFee();let h=`<h3>Wettkämpfe</h3><p>Vier Disziplinen. Die acht Besten des Dorfs treten an, aber auch die Tagesform zählt: Nicht immer gewinnt die oder der Stärkste. Jeder Mensch hat eigene Talente, das Alter spielt mit, und auf den Trainingsplätzen (Bauen → Treffpunkte) werden die Leute besser. Startgeld ${fee} Punkte.${cool>0?` Nächster Wettkampf in ${dur(realMin(cool))}.`:''}</p>`;
 for(const D of DISC){const best=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,3);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${D.n}</b><span>Favoriten: ${best.map(p=>`${esc(p.first)} ${abil(p,D.id)}`).join(', ')||'niemand'}</span></div><button class="btn" data-comp="${D.id}"${cool>0||S.pts<fee||festActive()?' disabled':''}>Austragen</button></div>`}
 if(!multi())return h+'<p>Gibt es später mehrere Dörfer, treten sie hier auch gegeneinander an.</p>';
 const t=teamOf(S);h+=`<h3>Region: ${villages().length} Dörfer</h3><p>Beim Dorfwettkampf schickt jedes Dorf eine Person pro Disziplin. Das stärkere Team hat bessere Chancen, aber Glück gehört dazu. Das Siegerdorf bekommt ${cupPrize()} Punkte in seine eigene Kasse. Die Teams der anderen Dörfer stellst du dort auf.</p>`;
 for(const D of DISC){const opts=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,25);h+=`<div class="row" style="align-items:center"><b style="min-width:9em">${D.n}</b><select data-team="${D.id}" aria-label="Team ${D.n}"><option value="">Automatisch: ${t[D.id]?esc(t[D.id].first)+' '+abil(t[D.id],D.id):'niemand'}</option>${opts.map(p=>`<option value="${p.id}"${S.team[D.id]===p.id?' selected':''}>${esc(pName(p))} · ${abil(p,D.id)}</option>`).join('')}</select></div>`}
 const cc=cupCool();h+=`<div class="kasse"><b>Dorfwettkampf</b><p>Höchstens einmal pro echtem Tag.${cc>0?` Wieder möglich in ${dur(realMin(cc))}.`:''}</p><button class="btn" data-cup${cc>0||festActive()?' disabled':''}>Dorfwettkampf austragen</button></div>`;
 const rc=regCool(),rf=regFee();if((S.vid||0)===0)h+=`<div class="kasse"><b>Regionalfest</b><p>Einmal im Monat lädt das Ursprungsdorf alle Dörfer ein. Alle werden zufriedener und bekommen vollen Festschwung. Kosten: ${rf} Punkte.${rc>0?` Wieder möglich in ${dur(realMin(rc))}.`:''}</p><button class="btn" data-reg${rc>0||S.pts<rf||festActive()?' disabled':''}>Regionalfest feiern</button></div>`;
 else h+=`<p>Das Regionalfest richtet ${esc(villages().find(v=>v.id===0).name)} aus, einmal im Monat.</p>`;return h}
function lateClick(G){
 const cp=G('[data-comp]');if(cp){const r=holdComp(cp.dataset.comp);if(!r){toast('Gerade nicht möglich.');return true}modal(`<h1>${r.D.n}</h1>${r.top.slice(0,6).map((o,i)=>`<p>${i<3?['1.','2.','3.'][i]:(i+1)+'.'} <b>${esc(pName(o.p))}</b>, ${ageOf(o.p)} Jahre · ${o.s} Punkte</p>`).join('')}<p>Das ganze Dorf hat zugeschaut: alle +3 Zufriedenheit.</p><div class="row"><button class="btn" data-close>Weiter</button></div>`);rerender();updHud();save();return true}
 if(G('[data-reg]')){if(!holdRegional())toast('Gerade nicht möglich.');rerender();updHud();save();return true}
 if(G('[data-cup]')){const r=holdCup();if(!r){toast('Gerade nicht möglich.');return true}
  modal(`<h1>Dorfwettkampf</h1>${r.disc.map(x=>`<p><b>${x.D.n}:</b> ${x.rows.map(o=>`${esc(o.name)} (${o.p?esc(o.p.first):'—'}, ${o.s})`).join(' · ')}</p>`).join('')}<h3>Wertung</h3>${r.rank.map((o,i)=>`<p>${i+1}. <b>${esc(o.name)}</b> · ${o.pts} Punkte</p>`).join('')}<p><b>${esc(r.win.name)}</b> gewinnt ${r.prize} Punkte Preisgeld für die eigene Kasse.</p><div class="row"><button class="btn" data-close>Weiter</button></div>`);rerender();updHud();save();return true}
 const tr=G('[data-trrem]');if(tr){const b=byId(roomB);b.tr=(b.tr||[]).filter(id=>id!==+tr.dataset.trrem);rerender();save();return true}
 const ex=G('[data-exped]');if(ex){expedModal(ex.dataset.exped);return true}
 const vg=G('[data-vgo]');if(vg){goVillage(+vg.dataset.vgo);return true}
 return false}
function lateChange(e){const ta=e.target.closest('[data-tradd]');if(ta){const v=+ta.value;if(!v)return true;const b=byId(+ta.dataset.tradd);for(const o of S.b)if(o.tr)o.tr=o.tr.filter(id=>id!==v);b.tr=b.tr||[];if(b.tr.length<6)b.tr.push(v);rerender();save();return true}
 const tm=e.target.closest('[data-team]');if(tm){S.team[tm.dataset.team]=tm.value?+tm.value:null;rerender();save();return true}return false}
function expedModal(dir){const ad=adults().filter(p=>!p.retired).sort((a,b)=>ageOf(a)-ageOf(b));
 modal(`<h1>Expedition nach ${DIRN[dir]}</h1><p>Wähle bis zu 5 Erwachsene. Sie verlassen ${esc(S.vname)} und gründen ein neues Dorf mit eigenem Hof, eigenem Haus und eigener Kasse. Kinder bleiben bei ihren Familien. Kosten: ${expedCost()} Punkte aus der Kasse von ${esc(S.vname)}.</p>
  <div id="expL">${ad.map(p=>`<label class="row" style="margin:4px 0;align-items:center;gap:8px"><input type="checkbox" value="${p.id}"> ${esc(pName(p))}, ${ageOf(p)} · ${esc(jobName(p))}${p.partner?' · verheiratet':''}</label>`).join('')}</div>
  <div class="row"><button class="btn" data-expgo="${dir}">Aufbrechen</button><button class="btn light" data-close>Abbrechen</button></div>`)}
$('mC').addEventListener('change',e=>{const L=$('expL');if(!L)return;const ch=[...L.querySelectorAll('input:checked')];if(ch.length>5){e.target.checked=false;toast('Höchstens 5 Leute.')}});
$('mC').addEventListener('click',e=>{const g=e.target.closest('[data-expgo]');if(g){const ids=[...$('expL').querySelectorAll('input:checked')].map(i=>+i.value);if(!ids.length){toast('Wähle mindestens eine Person.');return}
  const nm=foundVillage(g.dataset.expgo,ids);if(!nm){toast('Die Expedition geht gerade nicht.');return}afterSwitch();modal(`<h1>${esc(nm)}</h1><p>Die Siedler sind angekommen. Ein kleiner Hof, ein Bauernhaus und eine Kate stehen schon. Ab jetzt hat ${esc(nm)} eine eigene Kasse und wächst bis zu ${MAXPOPN} Einwohner.</p><p>Am Kartenrand führt ein Wegweiser zurück.</p><div class="row"><button class="btn" data-close>Los geht's</button></div>`);return}
 const v=e.target.closest('[data-vgo2]');if(v){$('modal').hidden=true;goVillage(+v.dataset.vgo2)}});
function signModal(vid){const v=villages().find(x=>x.id===vid);if(!v)return;modal(`<h1>Nach ${esc(v.name)}</h1><p>${v.pop||0} Einwohner. ${esc(S.vname)} läuft weiter, während du weg bist.</p><div class="row"><button class="btn" data-vgo2="${vid}">Hinwandern</button><button class="btn light" data-close>Hierbleiben</button></div>`)}
function afterSwitch(){$('modal').hidden=true;cancelPreview();roomB=null;$('room').hidden=true;closePanel();closeCard();endMode();centerCam();updHud();save()}
function goVillage(id){if(!switchVillage(id)){toast('Dieses Dorf lässt sich gerade nicht laden.');return}afterSwitch();toast(`Willkommen in ${S.vname}!`)}

i18nStart();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

function resHtml(){const ks=RESK.filter(k=>resCap(k)>0||(S.res[k]||0)>=1);if(!ks.length)return'<p class="resl">Rohstoffe: Holz, Bretter, Stein, Ziegel und Eisen kommen aus den passenden Gewerben. Größere Bauten brauchen sie.</p>';
 return`<div class="resl">${ks.map(k=>`<span class="tag" style="background:${RES[k].c}">${RES[k].n} ${Math.floor(S.res[k]||0)}/${resCap(k)}</span>`).join(' ')}</div>`}
function paperHtml(){const P=S.paper||[];let h=`<div class="paper"><div class="mast">${esc(S.vname)}er Dorfbote</div>`;if(!P.length)return h+'<p>Die Redaktion wartet noch auf Neuigkeiten.</p></div>';
 return h+P.map(a=>`<article><h4>${esc(a.h)}</h4><p>${esc(a.t)}</p><small>${gLabel(a.g)} · Woche ${weekOf(a.g)}</small></article>`).join('')+'</div>'}
// Räume in größeren Häusern
const ROOMS={fachwerk:[['stube','Stube'],['kammer','Schlafkammer']],gutshaus:[['stube','Salon'],['kammer','Schlafzimmer'],['kueche','Küche']]};
let RVIEW='stube';
function roomViews(){const b=byId(roomB),el=$('rvw');const rs=b&&ROOMS[b.type];if(!rs||$('room').hidden){el.hidden=true;return}if(!rs.some(r=>r[0]===RVIEW))RVIEW=rs[0][0];
 el.innerHTML=rs.map(([k,l])=>`<button class="btn ${RVIEW===k?'':'light'}" data-rv="${k}">${l}</button>`).join('');el.hidden=false}
$('rvw').addEventListener('click',e=>{const bt=e.target.closest('[data-rv]');if(bt){RVIEW=bt.dataset.rv;roomViews()}});
