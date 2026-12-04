function collect(b,sx,sy){const amt=Math.floor(b.pend||0);if(amt<1){toast(b.wip>=1?`Noch nichts in der Kasse. ${Math.floor(b.wip)} Punkte kommen um 17 Uhr dazu.`:'Die Kasse ist noch leer.');return}S.pts+=amt;b.pend-=amt;
 const r=$('hPts').getBoundingClientRect();for(let i=0;i<Math.min(9,3+amt/8|0);i++)parts.push({k:1,x:sx+(rnd()-.5)*30,y:sy+(rnd()-.5)*20,tx:r.left+6,ty:r.top+r.height/2,l:-i*.06,ml:.9});
 toast(`+${amt} Punkte abgeholt`);updHud();save()}
$('rc').addEventListener('click',e=>{const r=$('rc').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,b=byId(roomB);
 if(rcDragged){rcDragged=false;return}
 let best=null,bd=1e9;for(const h of RHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;best=h}}if(best&&bd<60){openCard(best.p);return}
 if(b&&BT[b.type].kind==='house'){let bb=null,d3=1e9;for(const h of BHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<d3){d3=d;bb=h}}if(bb&&d3<90)bedCard(b.beds.indexOf(bb.bd))}});

// Modal
function modal(h){$('mC').innerHTML=h;$('modal').hidden=false}
$('mC').addEventListener('click',e=>{if(e.target.closest('[data-close]'))$('modal').hidden=true});
function intro(){modal(`<h1>Frostwald</h1>
 <h3>Einstellungen</h3>
 <div class="row" style="align-items:center"><b style="min-width:6em">Sprache</b><button class="btn ${LANG==='de'?'':'light'}" data-lang="de">Deutsch</button><button class="btn ${LANG==='en'?'':'light'}" data-lang="en">English</button></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Spielstand</b><button class="btn light" data-expf>Exportieren</button><button class="btn light" data-impf>Importieren</button></div>
 ${(()=>{const pi=playInfo(),d=new Date(pi.st);return`<div class="row" style="align-items:center"><b style="min-width:6em">Spielzeit</b><span>${fmt(Math.round(pi.h*10)/10)} Stunden gespielt · Dorf gegründet am ${d.toLocaleDateString(LANG==='en'?'en-GB':'de-DE')}</span></div>`})()}
 <h3>Kurzanleitung</h3>
 <p>Ein Dorf um 1900: ein kleiner Hof in einer Lichtung, ringsum Wald, Berge und ein Fluss. Mit <b>Punkten</b> rodest du Wald, baust Häuser, Gewerbe, Treffpunkte, Brücken und Wege und richtest alles ein.</p>
 <p><b>Zeit:</b> 1 echter Tag sind 2 Spielwochen, ein Jahr hat 52 Wochen und vier Jahreszeiten. Kinder werden mit 15 erwachsen, Paare bekommen Kinder, Leute werden krank und alt.</p>
 <p><b>Bauen:</b> Gebäude wählen und an eine freie Stelle ziehen. Bäume vorher roden (antippen). Ein Pfad entsteht von selbst. Wege antippen, um sie auszubauen. Mehr Land gibt es unter Bauen → Sonstiges.</p>
 <p><b>Arbeit:</b> Tagsüber wird gearbeitet, nach Feierabend um 17 Uhr kommt der Tageslohn in die Kasse der Arbeitsstelle. Dort holst du ihn ab. Ein Teil kann für den Markttag zurückgelegt werden. Jede Person hat feste Wochentage. Kleine Kinder brauchen immer jemanden aus der Familie zu Hause. Gewerbe brauchen eine Mindestbelegschaft, sonst schließen sie nach einigen Wochen.</p>
 <p><b>Glück:</b> Vier Arbeitstage verträgt jede und jeder. Traumberuf, Ausbildung, Einrichtung im Lieblingsstil, gute Betten, Familie und Freunde bringen bis zu einen fünften Tag. Den sechsten gibt es nur mit Festen, und er verfliegt wieder. Je größer das Dorf, desto teurer wird alles. Leute auf der Karte oder im Haus kannst du antippen.</p>
 <div class="row"><button class="btn" data-close>Ins Dorf</button></div>`);try{localStorage.setItem(KEY+'i','1')}catch(e){}}
function saveBlob(){save();const m=metaGet(),vs={};for(const v of m.vs){const s=localStorage.getItem(vKey(v.id));if(s)vs[v.id]=s}
 return JSON.stringify({game:'frostwald',ver:1,at:new Date().toISOString(),meta:m,villages:vs,lang:LANG})}
function exportModal(){const txt=saveBlob(),kb=Math.round(txt.length/1024);const d=new Date(),name=`Frostwald ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
 modal(`<h1>Spielstand exportieren</h1><p>${villages().length>1?'Alle '+villages().length+' Dörfer':'Dein Dorf'} in einer Datei (${kb} KB). Auf dem neuen Handy im Menü unter Importieren wieder laden.</p>
  <div class="row"><button class="btn" data-expsave>Als Datei speichern</button><button class="btn light" data-expcopy>Text kopieren</button><button class="btn light" data-close>Schließen</button></div>
  <p style="font-size:13px;opacity:.7">Falls das Speichern als Datei nicht klappt: Text kopieren und zum Beispiel in einer Notiz oder E-Mail an dich selbst ablegen.</p>`);
 EXPORT={txt,name}}
let EXPORT=null;
async function doExportFile(){if(!EXPORT)return;const f=new File([EXPORT.txt],EXPORT.name,{type:'application/json'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Frostwald'});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=EXPORT.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Datei gespeichert.')}catch(e){toast('Speichern ging nicht. Nutze Text kopieren.')}}
async function doExportCopy(){if(!EXPORT)return;try{await navigator.clipboard.writeText(EXPORT.txt);toast('Spielstand in die Zwischenablage kopiert.')}catch(e){const ta=document.createElement('textarea');ta.value=EXPORT.txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Spielstand in die Zwischenablage kopiert.')}catch(_){toast('Kopieren ging nicht.')}ta.remove()}}
function importModal(){modal(`<h1>Spielstand importieren</h1><p>Lädt einen exportierten Spielstand. <b>Das ersetzt dein jetziges Spiel</b> mit allen Dörfern.</p>
 <div class="row"><button class="btn" data-impfile>Datei wählen</button><input type="file" id="impF" accept=".json,application/json,text/plain" hidden></div>
 <p>Oder den kopierten Text hier einfügen:</p><textarea id="impT" rows="4" style="width:100%;box-sizing:border-box;font:13px monospace;border:2px solid var(--out,#2b2238);border-radius:10px;padding:6px"></textarea>
 <div class="row"><button class="btn light" data-imptext>Text laden</button><button class="btn light" data-close>Abbrechen</button></div><p id="impMsg"></p>`);
 $('impF').onchange=async e=>{const f=e.target.files[0];if(f)askImport(await f.text())}}
let IMPORT=null;
function askImport(txt){let d=null;try{d=JSON.parse(txt.trim())}catch(e){}
 if(!d||d.game!=='frostwald'||!d.meta||!d.villages||!Object.keys(d.villages).length){$('impMsg').textContent=tr('Das ist kein gültiger Frostwald-Spielstand.');return}
 IMPORT=d;const n=d.meta.vs.length,p=d.meta.vs.reduce((s,v)=>s+(v.pop||0),0);
 modal(`<h1>Wirklich importieren?</h1><p>Gefunden: ${n} ${n===1?'Dorf':'Dörfer'} mit zusammen ${p} Einwohnern, exportiert am ${esc(String(d.at||'').slice(0,10))}.</p><p><b>Dein jetziges Spiel wird dabei ersetzt.</b></p>
  <div class="row"><button class="btn" data-impgo>Ja, ersetzen</button><button class="btn light" data-close>Abbrechen</button></div>`)}
function doImport(){const d=IMPORT;if(!d)return;window.NOSAVE=true;try{for(const v of villages())localStorage.removeItem(vKey(v.id));localStorage.removeItem(KEY);localStorage.removeItem(MKEY);
  for(const[id,s]of Object.entries(d.villages))localStorage.setItem(vKey(+id),s);localStorage.setItem(MKEY,JSON.stringify(d.meta));localStorage.setItem(KEY+'i','1')}catch(e){window.NOSAVE=false;toast('Import fehlgeschlagen: zu wenig Speicher?');return}
 location.reload()}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);const lg=G('[data-lang]');if(lg){if(lg.dataset.lang!==LANG){save();setLang(lg.dataset.lang)}return}
 if(G('[data-expf]')){exportModal();return}if(G('[data-impf]')){importModal();return}if(G('[data-expsave]')){doExportFile();return}if(G('[data-expcopy]')){doExportCopy();return}
 if(G('[data-impfile]')){$('impF').click();return}if(G('[data-imptext]')){askImport($('impT').value);return}if(G('[data-impgo]')){doImport();return}});

// Eingabe Karte
const pts=new Map();let drag=null,pinch=null,moved=false,gdrag=null;
function ghostHit(sx,sy){if(!ghost)return false;const d=BT[ghost.type],c=w2s(...W2(ghost.x+d.w/2,ghost.y+d.h/2));return Math.abs(sx-c[0])<(d.w+d.h)*HW*zoom*.55&&sy>c[1]-80*zoom&&sy<c[1]+(d.w+d.h)*HH*zoom*.6}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pts.size===1){moved=false;drag={p:[e.clientX,e.clientY],c:[cam.x,cam.y]};gdrag=null;
  if(mode==='place'&&ghostHit(e.clientX,e.clientY)){const[tx,ty]=w2t(...s2w(e.clientX,e.clientY));gdrag={ox:ghost.x-tx,oy:ghost.y-ty};drag=null}
}
 else if(pts.size===2){const[a,b]=[...pts.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:zoom,w:s2w(...m)};moved=true;drag=null;gdrag=null}});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pinch&&pts.size>=2){const[a,b]=[...pts.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];zoom=clamp(pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d,.42,4.5);cam.x=pinch.w[0]-(m[0]-W/2)/zoom;cam.y=pinch.w[1]-(m[1]-H/2)/zoom;clampCam();return}
 if(gdrag){moved=true;const[tx,ty]=w2t(...s2w(e.clientX,e.clientY)),d=BT[ghost.type],nx=clamp(tx+gdrag.ox,0,N-d.w),ny=clamp(ty+gdrag.oy,0,N-d.h);if(nx!==ghost.x||ny!==ghost.y){ghost.x=nx;ghost.y=ny;evalGhost()}return}
 if(drag){const dx=e.clientX-drag.p[0],dy=e.clientY-drag.p[1];if(Math.hypot(dx,dy)>8)moved=true;if(moved){cam.x=drag.c[0]-dx/zoom;cam.y=drag.c[1]-dy/zoom;clampCam()}}});
function up(e){if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(!pts.size){if(!moved&&e.type==='pointerup')tap(e.clientX,e.clientY);if(mode==='roden'&&moved)save();drag=null;pinch=null;gdrag=null}
 else if(pts.size===1){pinch=null;drag={p:[...pts.values()][0],c:[cam.x,cam.y]};moved=true}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();const w=s2w(e.clientX,e.clientY);zoom=clamp(zoom*Math.exp(-e.deltaY*.0015),.42,4.5);cam.x=w[0]-(e.clientX-W/2)/zoom;cam.y=w[1]-(e.clientY-H/2)/zoom;clampCam()},{passive:false});
function tap(sx,sy){
 if(mode==='place'){const[tx,ty]=w2t(...s2w(sx,sy)),d=BT[ghost.type];ghost.x=clamp(tx-Math.floor(d.w/2),GX0,GX0+GW-d.w);ghost.y=clamp(ty-Math.floor(d.h/2),GY0,GY0+GH-d.h);evalGhost();return}
 if(mode==='bridge'){bridgeTap(sx,sy);return}if(mode==='roden'){rodeAt(sx,sy);return}
 if(!mode){for(const h of SIGNHIT)if(Math.hypot(sx-h.x,sy-h.y)<h.r){signModal(h.vid);return}}
 if(mode==='plaza'){const[x,y]=w2t(...s2w(sx,sy)),b=byId(roomB);if(b&&plazaCanAdd(b,x,y)){if(!pay(plazaExtCost(b)))return;occupy(b,false);b.ext.push([x,y]);occupy(b,true);rebuildNet();const c=W2(x+.5,y+.5);puff(c[0],c[1],8);showBar(`<b>Dorfplatz vergrößern:</b> Tippe gelbe Felder an. ${plazaExtCost(b)} Punkte pro Feld. Platz für ${plazaCap()} Leute.`,false,null);$('mOK').hidden=true;save()}else toast('Nur freie Felder direkt am Platz.');return}
 for(const B of BUBBLES)if(B.k==='coin'&&Math.abs(sx-B.x)<B.w/2+8&&sy>B.y-22&&sy<B.y+18){collect(B.b,B.x,B.y);return}
 let bp=null,bd=1e9;for(const h of PHIT){if(Math.abs(sx-h.x)<12*zoom+6&&sy<h.y+6&&sy>h.y-36*zoom){const d=Math.abs(sx-h.x)+Math.abs(sy-(h.y-18*zoom));if(d<bd){bd=d;bp=h.p}}}
 if(bp){openCard(bp);return}
 let best=null,bk=-1;for(const b of S.b){const d=BT[b.type],sp=w2s(...bCenter(b)),hw=(d.w+d.h)/2*HW*zoom*.85,top=(d.kind==='deco'?40:50+22*Math.max(d.w,d.h))*zoom;
  if(Math.abs(sx-sp[0])<hw&&sy>sp[1]-top&&sy<sp[1]+(d.w+d.h)/2*HH*zoom&&bKey(b)>bk){bk=bKey(b);best=b}}
 if(best){if(!built(best))toast(`${BT[best.type].n} wird noch gebaut.`);else{closeCard();openRoom(best)}return}
 const[tx,ty]=w2t(...s2w(sx,sy));if(inMap(tx,ty)&&ROAD[ix(tx,ty)]){selSeg=segment(ix(tx,ty));panel='weg';railOn(null);$('panel').hidden=false;wegPanel();return}
 if(cardP)closeCard();else if(panel)closePanel()}

// Querformat-Hinweis
let rotOK=false;try{rotOK=!!sessionStorage.getItem('fwrot')}catch(e){}
function rotCheck(){$('rot').hidden=rotOK||innerWidth>=innerHeight}
addEventListener('resize',rotCheck);$('rotX').onclick=()=>{rotOK=true;try{sessionStorage.setItem('fwrot','1')}catch(e){}rotCheck()};rotCheck();
function centerCam(){const b=S.b.find(x=>x.type==='bauernhaus')||S.b[0];const c=b?bCenter(b):W2(START[0],START[1]);cam.x=c[0]-40;cam.y=c[1]-30}

// Start
const ld=load();let first=!ld;if(first)newGame();updSeason();if(ld==='mig')setTimeout(()=>modal(`<h1>Neue Version</h1><p>Dein Dorf ist übernommen. Neu sind Jahreszeiten, Betten, Kinder, die erwachsen werden, Geburten, Krankheit und Ärzte, Ausbildung, Koppeln mit Tieren, Ausstattung für Gewerbe, Möbel zum Verschieben, ein größerer Dorfplatz und mehr Land zum Erschließen.</p><p>Die Zeit läuft jetzt doppelt so schnell: <b>1 echter Tag sind 2 Spielwochen</b>. Arbeitstage stellst du jetzt pro Wochentag ein.</p><div class="row"><button class="btn" data-close>Ins Dorf</button></div>`),400);
{const g0=gNow(),old=S.simGh,pb=S.b.reduce((s,b)=>s+(b.pend||0),0),nb=S.news.length?S.news[0].g:0;advance(g0);
 const elp=g0-old;if(!first&&elp>1){const gain=S.b.reduce((s,b)=>s+(b.pend||0),0)-pb,full=S.b.some(b=>BT[b.type].kind==='work'&&b.pend>=cap(b)),nw=S.news.filter(n=>n.g>nb).slice(0,6);
  modal(`<h1>Willkommen zurück</h1><p>Seit deinem letzten Besuch sind <b>${fmt(elp/24)} Spieltage</b> vergangen.</p>
   <p>${gain>=1?`Deine Leute haben <b>${Math.floor(gain)} Punkte</b> erarbeitet. Sie liegen in den Kassen der Arbeitsstellen bereit.`:'In der Zwischenzeit wurde kaum gearbeitet.'}${full?' Mindestens eine Kasse ist voll.':''}</p>
   ${nw.length?'<p><b>Was passiert ist:</b></p>'+nw.map(n=>`<div class="news">${esc(n.s)}</div>`).join(''):''}<div class="row"><button class="btn" data-close>Ins Dorf</button></div>`)}}
let seen=false;try{seen=!!localStorage.getItem(KEY+'i')}catch(e){}if(!seen)intro();
centerCam();updHud();save();
let last=performance.now(),hudT=0,saveT=5,sideT=1,skip=0;
function frame(ms){const dt=Math.min(.1,(ms-last)/1000);last=ms;FDT=dt;const t=ms/1000,g=gNow();
 advance(g);updSeason();
 for(const b of S.b)if(!b.ann&&built(b)){b.ann=1;if(BT[b.type].kind==='house'&&!b.moved){b.moved=true;moveInFamily(b);save()}else if(b.dur&&BT[b.type].kind!=='deco'){toast(`${BT[b.type].n} ist fertig!`);if(b.dur>10000)press(`Neu im Dorf: ${BT[b.type].n}`,BT[b.type].d)}}
 updAgents(dt,g);updTraffic(dt);updDeer(dt);updParts(dt);
 if(roomB&&!$('room').hidden){const r=$('rc').getBoundingClientRect(),c=$('rc');if(c.width!==Math.round(r.width*DPR)){c.width=Math.round(r.width*DPR);c.height=Math.round(r.height*DPR)}const x=c.getContext('2d');x.setTransform(DPR,0,0,DPR,0,0);const b=byId(roomB);if(b)drawRoom(x,r.width,r.height,b,t,roomTab==='b'&&BT[b.type].kind==='house'?'kammer':'');
  sideT-=dt;if(sideT<0){sideT=1;const pe=$('rPend');if(b&&pe){pe.textContent=Math.floor(b.pend||0);const wi=$('rWip');if(wi)wi.textContent=Math.floor(b.wip||0);$('rBar').style.width=(b.pend||0)/cap(b)*100+'%'}}}
 else if(zoom>=.7||(skip=1-skip))render(t);
 hudT-=dt;if(hudT<0){hudT=.5;updHud()}saveT-=dt;if(saveT<0){saveT=5;save()}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);

let moveSel=null;
const bedCost=bd=>Math.round(BEDL[Math.min(3,bd.lvl+1)][1]*(bd.o.length>1?1.5:1)*priceI());
function bedUp(i){const b=byId(roomB),bd=b.beds[i];if(!bd||bd.lvl>=3)return;if(!pay(bedCost(bd)))return;bd.lvl++;toast(`Neues ${BEDL[bd.lvl][0]}.`);rerender();save()}
function bedMarry(i){const b=byId(roomB),bd=b.beds[i];const p=S.p.find(q=>q.id===bd.o[0]),o=p&&b.beds.find(x=>x!==bd&&x.o.includes(p.partner));if(!o){toast('Der Partner wohnt nicht hier.');return}if(!pay(20))return;bd.o=[...bd.o,...o.o];bd.lvl=Math.max(bd.lvl,o.lvl);b.beds=b.beds.filter(x=>x!==o);toast('Ehebett gebaut. Beide schlafen jetzt zufriedener.');rerender();save()}
function bedCard(i){const b=byId(roomB),bd=b.beds[i];if(!bd)return;roomTab='b';const own=bd.o.map(id=>S.p.find(p=>p.id===id)).filter(Boolean);
 cardP=null;$('pc').hidden=false;$('pcA').textContent='';$('pcA').style.background='#8a5a36';$('pcT').textContent=BEDL[bd.lvl][0]+(bd.o.length>1?' (Ehebett)':'');
 let h=`<p>Hier schläft ${own.map(p=>esc(p.first)).join(' und ')}. Ein besseres Bett schenkt jede Nacht etwas Zufriedenheit${bd.o.length>1?', das Ehebett noch ein wenig mehr':''}.</p><div class="row">`;
 if(bd.lvl<3)h+=`<button class="btn" data-bedup="${i}">${BEDL[bd.lvl+1][0]} · ${bedCost(bd)}</button>`;
 const p=own[0];if(bd.o.length===1&&p&&p.partner&&b.beds.some(x=>x!==bd&&x.o.includes(p.partner)))h+=`<button class="btn light" data-bedmar="${i}">Zum Ehebett zusammenstellen · 20</button>`;
 $('pcB').innerHTML=h+'</div>'}

// Gemeinde, Markt, Möbel ziehen
const offName=p=>S.mayor===p.id?(p.sex==='f'?'Bürgermeisterin':'Bürgermeister'):(S.council||[]).includes(p.id)?'Gemeinderat':'';
function govHtml(){const n=pop(),cm=councilMax(),ad=adults().filter(p=>!p.kid);let h=`<p>Ab 20 Einwohnern wählt das Dorf eine Bürgermeisterin oder einen Bürgermeister, ab 50 kommen 4 Leute in den Gemeinderat, ab 100 sind es 9. Du bestimmst, wer. Der Berufszweig eines Amtsträgers arbeitet im ganzen Dorf etwas besser (Bürgermeister +8 %, jedes Ratsmitglied +3 %, zusammen höchstens +20 %). Die Ämter kosten aber Zeit: Wer eines hat, arbeitet selbst etwas weniger (Bürgermeister −15 %, Rat −8 %).</p>`;
 if(n<20)return h+`<div class="kasse"><b>Noch ${20-n} Einwohner bis zur ersten Wahl.</b></div>`;
 const m=S.p.find(p=>p.id===S.mayor),opt=(sel,ex)=>`<option value="">${sel}</option>`+ad.filter(p=>!ex.includes(p.id)).map(p=>`<option value="${p.id}">${esc(pName(p))} · ${esc(jobName(p))}</option>`).join('');
 h+=`<h3>${m&&m.sex==='f'?'Bürgermeisterin':'Bürgermeister'}</h3>`;
 if(m)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(m))}</b><span>${esc(jobName(m))}${m.job?` · stärkt ${esc(BT[byId(m.job).type].n)} um 8 %`:' · ohne Beruf kein Bonus'}</span></div><button class="btn light" data-mrem>Abberufen</button></div>`;
 h+=`<div class="row"><select data-gov="m" aria-label="Bürgermeister wählen">${opt(m?'Jemand anderes wählen …':'Jemanden wählen …',[S.mayor])}</select></div>`;
 h+=`<h3>Gemeinderat (${S.council.length} von ${cm})</h3>`;if(!cm)return h+`<p>Ab 50 Einwohnern gibt es einen Gemeinderat.</p>`;
 for(const id of S.council){const p=S.p.find(q=>q.id===id);if(!p)continue;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${esc(jobName(p))}</span></div><button class="btn light" data-crem="${p.id}">Entlassen</button></div>`}
 if(S.council.length<cm)h+=`<div class="row"><select data-gov="c" aria-label="Ratsmitglied wählen">${opt('Jemanden in den Rat holen …',[S.mayor,...S.council])}</select></div>`;
 return h}
