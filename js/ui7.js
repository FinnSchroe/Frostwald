const rcv=$('rc');
const flo=(x,y)=>{const{u,ox,oy,mir}=FLOORM,a=(x-ox)/u,c2=(y-oy)*2/u,p=(a+c2)/2,q=(c2-a)/2;return mir?[q,p]:[p,q]};
rcv.addEventListener('pointerdown',e=>{const b=byId(roomB);if(!b||DB(b).kind!=='house'||!FLOORM)return;const r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;{const pa=panelAt(x,y);if(pa&&pa.k!==RVIEW)return}
 if(roomTab==='b'&&!RPREV){let bb=null,d3=1e9;for(const h of BHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<d3){d3=d;bb=h}}if(bb&&d3<Math.max(40,FLOORM.u*1.2)){const f=flo(x,y);RD0={bed:bb.bd,x,y,dx:f[0]-bb.x0,dy:f[1]-bb.y0};try{rcv.setPointerCapture(e.pointerId)}catch(_){}}return}
 if(roomTab!=='e'&&!RPREV)return;
 let bs=null,bd=1e9;for(const h of IHIT){if(RPREV&&h.sl!==RPREV.sl&&roomTab!=='e')continue;const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;bs=h}}
 if(bs&&bd<Math.max(36,FLOORM.u*1.1)){RD0={sl:bs.sl,x,y,ox:bs.x-x,oy:bs.y-y};try{rcv.setPointerCapture(e.pointerId)}catch(_){}}});
rcv.addEventListener('pointermove',e=>{if(!RD0)return;const b=byId(roomB),r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!RDRAG&&Math.hypot(x-RD0.x,y-RD0.y)<8)return;RDRAG={sl:RD0.sl};
 if(RD0.bed){const f=flo(x,y);RD0.bed.p=[f[0]-RD0.dx,f[1]-RD0.dy];return}
 const{u}=FLOORM,zc=WALLZ[RD0.sl]||.5,sx=x+RD0.ox,sy=y+RD0.oy+u*zc,ff=flo(sx,sy);if(WALLZ[RD0.sl]){const wx=clamp(ff[0],0,RX),wy=clamp(ff[1],0,RY);bPos(b)[RD0.sl]=wx<wy?[0,clamp(wy,.5,RY-.6)]:[clamp(wx,.5,RX-.6),0];return}const fx=clamp(ff[0],.4,FURNMAX),fy=clamp(ff[1],.4,RY-.4);bPos(b)[RD0.sl]=[fx,fy]});
function rcUp(){if(!RDRAG&&RD0&&RD0.sl&&!RPREV&&!UPREV&&roomTab==='e')askRemove(RD0.sl);if(RDRAG){rcDragged=true;if(!RPREV)save()}if(RDRAG&&RD0&&RD0.bed){const bd=RD0.bed;bd.p=[clamp(bd.p[0],.1,RX-1),clamp(bd.p[1],.1,RY-1.95)]}RDRAG=null;RD0=null}
rcv.addEventListener('pointerup',rcUp);rcv.addEventListener('pointercancel',rcUp);

// Spätspiel-Oberfläche
function bookHtml(){const B=S.book;let h='<h3>Haushaltsbuch</h3>';if(!B)return h+'<p>Nach dem ersten Feierabend steht hier, was der Tag gebracht und gekostet hat.</p>';
 h+=`<div class="kasse"><b>Gestern: ${Math.round(B.net)} Punkte übrig von ${Math.round(B.gross)} erarbeiteten</b><p>Essen und Alltag der Arbeitenden: −${Math.round(B.food)} · Essen für Kinder, Alte und Leute ohne Arbeit: −${fmt(B.dep)} · Instandhaltung der Gebäude: −${fmt(B.maint)}${B.owe>=1?` · noch offen: ${Math.round(B.owe)}`:''}</p>
  <p>Die Kosten gehen abends vom Tageslohn ab, bevor er in die Kassen kommt. Schöne Häuser, gute Möbel und Ausstattung kosten mehr Instandhaltung.</p>
  <p><b>Kreisabgabe:</b> Erspartes über ${taxFree()} Punkten verliert jede Woche 12 % an den Landkreis.${B.tax?` Letzte Woche: −${B.tax}.`:''} Geld will also ausgegeben werden.</p></div>`;return h}
function villageHtml(){const vs=villages(),cost=expedCost(),fd=freeDirs(),ok=canExped();
 let h=`<h3>Neue Dörfer</h3>`;
 if(!isMain())h+=`<p>Expeditionen brechen immer vom Ursprungsdorf auf. Dafür braucht es dort mindestens ${EXP_MAIN} Einwohner, und jedes Nachbardorf, auch dieses hier, braucht mindestens ${EXP_NB}.</p>`;
 else{const sm=nbSmall();h+=LANG==='en'?`<p>Once the village has at least ${EXP_MAIN} inhabitants (now ${pop()}) and every neighbouring village at least ${EXP_NB}, you can equip an expedition: up to 5 people set off in one direction and found a new village with at most ${MAXPOPN} inhabitants. Every village has its own treasury; money does not travel with them. Expedition: ${cost} points.</p>`:`<p>Hat das Dorf mindestens ${EXP_MAIN} Einwohner (jetzt ${pop()}) und jedes Nachbardorf mindestens ${EXP_NB}, kannst du eine Expedition ausrüsten: Bis zu 5 Leute ziehen in eine Himmelsrichtung los und gründen ein neues Dorf mit höchstens ${MAXPOPN} Einwohnern. Jedes Dorf hat seine eigene Kasse, Geld wandert nicht mit. Expedition: ${cost} Punkte.</p>`;
  if(fd.length)h+=`<div class="row">${fd.map(d=>`<button class="btn light" data-exped="${d}"${!ok||S.pts<cost?' disabled':''}>${DIRN[d]}</button>`).join('')}</div>`;else h+='<p>In alle Richtungen gibt es schon Nachbardörfer.</p>';
  if(pop()<EXP_MAIN)h+=`<p>Noch ${EXP_MAIN-pop()} Einwohner bis zur nächsten Expedition.</p>`;
  if(sm.length)h+=`<p>Noch zu klein: ${sm.map(v=>`${esc(v.name)} (${v.pop||0} von ${EXP_NB})`).join(', ')}.</p>`}
 if(vs.length>1){h+='<h3>Dörfer der Region</h3>';for(const v of vs){const me=v.id===(S.vid||0);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(v.name)}${v.id===0?' (Ursprungsdorf)':''}</b><span>${me?pop():v.pop||0} von ${v.max||MAXPOPN} Einwohnern</span></div>${me?'<span class="pr">hier bist du</span>':`<button class="btn light" data-vgo="${v.id}">Hinwandern</button>`}</div>`}
  h+='<p>Am Kartenrand stehen Wegweiser zu den Nachbardörfern. Antippen bringt dich hinüber.</p>'}
 return h}
function groundHtml(b){const D=DISC.find(x=>x.id===DB(b).ground),tr=(b.tr||[]).map(id=>S.p.find(p=>p.id===id)).filter(Boolean);
 let h=`<div class="kasse"><b>Trainingsgruppe ${D.n} (${tr.length} von 6)</b><p>Wer hier übt, kommt an Werktagen abends von 17:30 bis 19:30 Uhr und wird langsam besser, aber nur bis an sein Talent heran. Das Alter zählt mit: Am besten ist man zwischen ${D.peak[0]} und ${D.peak[1]} Jahren. Üben macht auch ein wenig zufriedener.</p></div>`;
 for(const p of tr)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}, ${ageOf(p)}</b><span>Jetzt ${abil(p,D.id)} · Talent ${talCap(p,D.id)} (${talWord(p.tal[D.id])}) · Training ${Math.round((p.sk[D.id]||0)*100)} %</span></div><button class="btn light" data-trrem="${p.id}">Raus</button></div>`;
 if(tr.length<6){const cand=S.p.filter(p=>ageOf(p)>=8&&!tr.includes(p)).sort((a,c2)=>c2.tal[D.id]-a.tal[D.id]);h+=`<div class="row"><select data-tradd="${b.id}" aria-label="In die Trainingsgruppe"><option value="">Jemanden zum Training holen …</option>${cand.map(p=>`<option value="${p.id}">${esc(pName(p))}, ${ageOf(p)} · jetzt ${abil(p,D.id)}, Talent ${talCap(p,D.id)}${groundOf(p)?' · übt woanders':''}</option>`).join('')}</select></div>`}
 return h}
function compHtml(){const cool=compCool(),fee=compFee();let h=`<h3>Wettkämpfe</h3><p>Vier Disziplinen. Die acht Besten des Dorfs treten an, aber auch die Tagesform zählt: Nicht immer gewinnt die oder der Stärkste. Jeder Mensch hat eigene Talente, das Alter spielt mit, und auf den Trainingsplätzen (Bauen → Treffpunkte) werden die Leute besser. Startgeld ${fee} Punkte.${cool>0?` Nächster Wettkampf in ${dur(realMin(cool))}.`:''}</p>`;
 for(const D of discs()){const best=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,3);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${D.n}</b><span>Favoriten: ${best.map(p=>`${esc(p.first)} ${abil(p,D.id)}`).join(', ')||(LANG==='en'?'nobody':'niemand')}</span></div><button class="btn" data-comp="${D.id}"${cool>0||S.pts<fee||plazaBusy()?' disabled':''}>Austragen</button></div>`}
 if(!multi())return h+'<p>Gibt es später mehrere Dörfer, treten sie hier auch gegeneinander an.</p>';
 const t=teamOf(S);h+=`<h3>Region: ${villages().length} Dörfer</h3><p>Beim Dorfwettkampf schickt jedes Dorf eine Person pro Disziplin. Das stärkere Team hat bessere Chancen, aber Glück gehört dazu. Das Siegerdorf bekommt ${cupPrize()} Punkte in seine eigene Kasse. Die Teams der anderen Dörfer stellst du dort auf.</p>`;
 for(const D of discs()){const opts=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,25);h+=`<div class="row" style="align-items:center"><b style="min-width:9em">${D.n}</b><select data-team="${D.id}" aria-label="Team ${D.n}"><option value="">Automatisch: ${t[D.id]?esc(t[D.id].first)+' '+abil(t[D.id],D.id):'niemand'}</option>${opts.map(p=>`<option value="${p.id}"${S.team[D.id]===p.id?' selected':''}>${esc(pName(p))} · ${abil(p,D.id)}</option>`).join('')}</select></div>`}
 const cc=cupCool();h+=`<div class="kasse"><b>Dorfwettkampf</b><p>Höchstens einmal pro echtem Tag.${cc>0?` Wieder möglich in ${dur(realMin(cc))}.`:''}</p><button class="btn" data-cup${cc>0||plazaBusy()?' disabled':''}>Dorfwettkampf austragen</button></div>`;
 const rc=regCool(),rf=regFee();if((S.vid||0)===0)h+=`<div class="kasse"><b>Regionalfest</b><p>Einmal im Monat lädt das Ursprungsdorf alle Dörfer ein. Alle werden zufriedener und bekommen vollen Festschwung. Kosten: ${rf} Punkte.${rc>0?` Wieder möglich in ${dur(realMin(rc))}.`:''}</p><button class="btn" data-reg${rc>0||S.pts<rf||plazaBusy()?' disabled':''}>Regionalfest feiern</button></div>`;
 else h+=`<p>Das Regionalfest richtet ${esc(villages().find(v=>v.id===0).name)} aus, einmal im Monat.</p>`;return h}
function lateClick(G){
 const cp=G('[data-comp]');if(cp){const r=holdComp(cp.dataset.comp);if(!r){toast(plazaBusy()||'Gerade nicht möglich.');return true}modal(`<h1>${r.D.n}</h1>${r.top.slice(0,6).map((o,i)=>`<p>${i<3?['1.','2.','3.'][i]:(i+1)+'.'} <b>${esc(pName(o.p))}</b>, ${ageOf(o.p)} Jahre · ${o.s} Punkte</p>`).join('')}<p>Das ganze Dorf hat zugeschaut: alle +3 Zufriedenheit.</p><div class="row"><button class="btn" data-close>Weiter</button></div>`);rerender();updHud();save();return true}
 if(G('[data-reg]')){if(!holdRegional())toast(plazaBusy()||'Gerade nicht möglich.');rerender();updHud();save();return true}
 if(G('[data-cup]')){const r=holdCup();if(!r){toast(plazaBusy()||'Gerade nicht möglich.');return true}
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

function resHtml(){return`<div class="resl"><b>Lager im Dorf:</b> ${RESK.map(k=>{const c=resCap(k),v=Math.floor(S.res[k]||0);return`<span class="tag" style="background:${RES[k].c};${!c&&!v?'opacity:.55':''}">${RES[k].n} ${v}${c?'/'+c:''}</span>`}).join(' ')}<br><small>Blasse Rohstoffe stellt noch niemand im Dorf her. Fehlt etwas, kaufen die Betriebe am Markttag bei fremden Händlern.</small></div>`}
function paperHtml(){const P=S.paper||[],EN=LANG==='en',g0=gNow();let h=`<div class="paper"><div class="mast">${EN?`The ${esc(S.vname)} Herald`:`${esc(S.vname)}er Dorfbote`}</div><div class="sub"><span>${EN?'No.':'Nr.'} ${Math.max(1,P.length)}</span><span>${dateTxt(doyOf(g0))}</span><span>${EN?'Price 5 pfennig':'Preis 5 Pfennig'}</span></div>`;if(!P.length)return h+`<p>${EN?'The editors are still waiting for news.':'Die Redaktion wartet noch auf Neuigkeiten.'}</p></div>`;
 const now=gNow(),P2=[...P.filter(a=>a.top&&a.top>now),...P.filter(a=>!(a.top&&a.top>now))].map(a=>Object.assign({},a,{_i:P.indexOf(a)}));if(!P2.some(a=>a.top&&a.top>now))P2[0]=Object.assign({},P2[0],{lead:1});
 return h+P2.map(a=>{const ld=a.lead||a.top&&a.top>now;return`<article${ld?' class="lead"':''}>${typeof artPic==='function'?`<div class="pimg">${artPic(a,ld)}</div>`:''}<div class="ptx"><h4>${esc(a.h)}</h4><p>${esc(a.t)}</p><small>${gLabel(a.g)} · Woche ${weekOf(a.g)}</small></div></article>`}).join('')+'</div>'}
// Räume in größeren Häusern
const ROOMS={fachwerk:[['stube','Stube'],['kammer','Kammer']],gutshaus:[['stube','Salon'],['kammer','Schlafzimmer'],['kueche','Küche']]};
let RVIEW='stube';
const roomsOf=b=>{if(isCare(b)){const G=b.type==='schule'?'Klasse':'Gruppe';return careRooms(b)>1?[['g1',G+' 1'],['g2',G+' 2'],['kueche','Küche']]:[['g1',G+' 1'],['kueche','Küche']]}const rs=ROOMS[b.type];if(!rs)return null;return b.type==='fachwerk'||b.type==='gutshaus'&&b.split?[...rs,['oben',b.type==='fachwerk'?'Oben':'2. Wohnung']]:rs};
function roomViews(){const b=byId(roomB),el=$('rvw');const rs=b&&roomsOf(b);if(!rs||$('room').hidden){el.hidden=true;return}if(!rs.some(r=>r[0]===RVIEW))RVIEW=rs[0][0];
 // Stockwerke: Erdgeschoss mit allen Räumen nebeneinander, oben die zweite Wohnung
 const up=b.type==='fachwerk'&&rs.find(r=>r[0]==='oben');if(rs.length>1&&!up){el.hidden=true;return}
 if(up){const g=rs.find(r=>r[0]!=='oben'),on=RVIEW==='oben';el.innerHTML=`<button class="btn ${on?'light':''}" data-rv="${g[0]}">Erdgeschoss</button><button class="btn ${on?'':'light'}" data-rv="oben">${up[1]==='Oben'?'Obergeschoss':up[1]}</button>`;el.hidden=false;return}
 el.innerHTML=rs.map(([k,l])=>`<button class="btn ${RVIEW===k?'':'light'}" data-rv="${k}">${l}</button>`).join('');el.hidden=false}
$('rvw').addEventListener('click',e=>{const bt=e.target.closest('[data-rv]');if(bt){cancelPreview();RVIEW=bt.dataset.rv;roomViews();renderRoomSide()}});

// Leben: Wohnungen, Warteliste, Anwerben, Kinderwunsch, Streit, Geldübersicht
function aptHtml(b){PRDO=1;try{return aptHtml0(b)}finally{PRDO=0}}
function aptHtml0(b){const cs=aptCaps(b),W=curW();let h=b.cut?'<p style="color:var(--acc)">Achtung: kein Weg ins Dorf.</p>':'';
 if(b.type==='fachwerk')h+='<p>Das Fachwerkhaus hat zwei Wohnungen: unten und oben. Das Stockwerk wechselst du rechts im Bild, ein Zimmer antippen wählt es zum Einrichten aus.</p>';
 cs.forEach((cap,i)=>{const m=aptMem(b,i),ad=m.filter(p=>!p.kid),fam=ad[0]&&ad[0].fam,sp=m.length?cap/m.length:0;
  h+=`<h3>${cs.length>1?(i===0?'Wohnung unten':'Wohnung oben')+' · ':''}${m.length} von ${cap} Plätzen${m.some(q=>q.preg||q.wish)?` (+1 Baby ${m.some(q=>q.preg)?'unterwegs':'geplant'}, Platz ist reserviert)`:''}</h3>`;
  if(m.length){h+=`<p>${sp>=2?'Viel Platz: alle fühlen sich wohl (+0,4 Tage).':sp>=1.5?'Angenehm geräumig (+0,25 Tage).':sp>=1.2?'Etwas Platz übrig (+0,1 Tage).':'Eng, aber es geht. Mehr Platz pro Person macht zufriedener.'}</p>`+m.map(personRow).join('')+petsHtml(b,i);
   const e=(S.wl||[]).find(x=>x.fam===fam&&!x.pid),eo=(S.wl||[]).filter(x=>x.pid&&m.some(q=>q.id===x.pid));
   for(const x of eo){const q=S.p.find(r=>r.id===x.pid);h+=`<div class="kasse"><b>${esc(q.first)} möchte ein eigenes Zuhause</b><p>Steht auf der Warteliste für eine Kate oder eine Wohnung für Alleinstehende (seit ${Math.max(0,W-x.since)} Wochen). Zieht aus, sobald so etwas frei ist, oder wenn ${q.sex==='f'?'sie':'er'} einen Partner findet.</p><div class="row" style="margin:0"><button class="btn light" data-wlpid="${q.id}">Doch hierbleiben</button></div></div>`}
   if(e){const ls=[...S.wl].sort((a,c)=>wlScore(c)-wlScore(a)),pos=ls.indexOf(e)+1;h+=`<div class="kasse"><b>${LANG==='en'?`On the waiting list: looking for a ${e.dir==='up'?'bigger':'smaller'} home`:`Auf der Warteliste: ${e.dir==='up'?'größeres':'kleineres'} Zuhause gesucht`}</b><p>Platz ${pos} von ${ls.length}, seit ${Math.max(0,W-e.since)} Wochen. Die Reihenfolge ergibt sich aus Ansehen der Familie (${famStatus(fam)}) und Wartezeit. Wird etwas Passendes frei, zieht die Familie um und ihre alte Wohnung wird frei.</p><div class="row" style="margin:0"><button class="btn" data-wlbump="${fam}"${S.pts<wlBumpCost()?' disabled':''}>Nach vorne · ${wlBumpCost()}</button><button class="btn light" data-wlleave="${fam}">Von der Liste nehmen</button></div></div>`}
   else if(fam)h+=`<div class="row"><button class="btn light" data-wl="${fam},up">Größeres Zuhause suchen</button>${m.length>1||cap>=4?`<button class="btn light" data-wl="${fam},down">Kleineres suchen</button>`:''}</div>`}
  else h+=orderHtml(b,i)});
 if(b.type==='gutshaus'){const m1=aptMem(b,1).length,m0=aptMem(b,0).length;h+=`<h3>Aufteilung</h3><p>${b.split?'Das Gutshaus ist in zwei Wohnungen geteilt (5 und 4 Plätze). Beide gehen vom Flur am Eingang ab.':'Das Gutshaus ist eine große Wohnung für 9 Leute, mit Bibliothek und Gästezimmer: Wer hier wohnt, ist etwas zufriedener. Geteilt passen zwei Familien hinein (5 und 4 Plätze), Bibliothek und Gästezimmer werden dann zur zweiten Wohnung.'}</p>`;
  if(b.split)h+=`<div class="row"><button class="btn light" data-split="0"${m1?' disabled':''}>Wieder zusammenlegen</button></div>${m1?'<p>Geht erst, wenn oben niemand mehr wohnt.</p>':''}`;
  else h+=`<div class="row"><button class="btn light" data-split="1"${m0>5?' disabled':''}>In zwei Wohnungen teilen · ${Math.round(40*priceI())}</button></div>${m0>5?'<p>Dafür wohnen gerade zu viele Leute hier.</p>':''}`}
 return h}
