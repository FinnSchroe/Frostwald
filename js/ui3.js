function collect(b,sx,sy){const amt=Math.round((b.pend||0)*10)/10;if(amt<.1){toast(b.wip>=.1?`Noch nichts in der Kasse. ${fmtP(b.wip)} Punkte kommen um 17 Uhr dazu.`:'Die Kasse ist noch leer.');return}S.pts+=amt;b.pend=0;
 const r=$('hPts').getBoundingClientRect();for(let i=0;i<Math.min(9,3+amt/8|0);i++)parts.push({k:1,x:sx+(rnd()-.5)*30,y:sy+(rnd()-.5)*20,tx:r.left+6,ty:r.top+r.height/2,l:-i*.06,ml:.9});
 toast(`+${amt} Punkte abgeholt`);updHud();save()}
$('rc').addEventListener('click',e=>{const r=$('rc').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,b=byId(roomB);
 if(rcDragged){rcDragged=false;return}
 {const pa=panelAt(x,y);if(pa&&pa.k!==RVIEW){cancelPreview();RVIEW=pa.k;if(pa.k==='kammer')roomTab='b';else if(roomTab!=='e')roomTab='e';renderRoomSide();return}}
 let best=null,bd=1e9;for(const h of RHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;best=h}}if(best&&bd<60){openCard(best.p);return}
 if(b&&DB(b).kind==='house'){let bb=null,d3=1e9;for(const h of BHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<d3){d3=d;bb=h}}if(bb&&d3<90)bedCard(b.beds.indexOf(bb.bd))}});

// Modal
function modal(h){$('mC').innerHTML=h;$('modal').hidden=false}
$('mC').addEventListener('click',e=>{if(e.target.closest('[data-close]'))$('modal').hidden=true;if(e.target.closest('[data-colall]')){let amt=0,n=0;for(const b of S.b){const v=Math.round((b.pend||0)*10)/10;if(v>=.1){amt+=v;n++;b.pend=0}}amt=Math.round(amt*10)/10;S.pts+=amt;const r=$('hPts').getBoundingClientRect();for(let i=0;i<Math.min(14,4+amt/8|0);i++)parts.push({k:1,x:innerWidth/2+(rnd()-.5)*120,y:innerHeight/2+(rnd()-.5)*60,tx:r.left+6,ty:r.top+r.height/2,l:-i*.05,ml:.9});toast(`+${fmtP(amt)} Punkte aus ${n} ${n===1?'Kasse':'Kassen'} eingesammelt`);updHud();save();moneyModal()}});
function intro(){modal(`<h1>Frostwald</h1><div class="row" style="margin-top:0"><button class="btn" data-close>Zurück ins Dorf</button></div>
 <h3>Einstellungen</h3>
 <div class="row" style="align-items:center"><b style="min-width:6em">Sprache</b><button class="btn ${LANG==='de'?'':'light'}" data-lang="de">Deutsch</button><button class="btn ${LANG==='en'?'':'light'}" data-lang="en">English</button></div>
${(()=>{let m='';try{m=localStorage.getItem('fw_err')||''}catch(e){}return m?`<p style="font-size:12px;opacity:.75;word-break:break-all"><b>${LANG==='en'?'Last drawing error':'Letzter Zeichenfehler'}</b> (${(()=>{try{return localStorage.getItem('fw_errn')||1}catch(e){return 1}})()}×): ${esc(m)} <button class="btn light" data-errclr>${LANG==='en'?'Clear':'Löschen'}</button></p>`:''})()}
 <div class="row" style="align-items:center"><b style="min-width:6em">Wege</b>${['Bisher','A','B','C','D','Neu'].map((n,i)=>`<button class="btn ${ROADSTYLE===i?'':'light'}" data-rst="${i}">${n}</button>`).join('')}</div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Spielstand</b><button class="btn light" data-expf>Exportieren</button><button class="btn light" data-impf>Importieren</button><button class="btn light" data-newg>Neues Spiel</button></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Sicherung</b><button class="btn light" data-bkrem>${lsGet('fw_bkoff')?'Erinnerung aus':'Erinnerung jede Woche'}</button><span class="lt" id="persTxt"></span></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Version</b><span>${FWVER}</span><button class="btn light" data-upall>Update-Verlauf</button></div>
 ${typeof lbRow==='function'?lbRow():''}
 ${(()=>{const W=curW(),yw=yWeek(W),left=13-(yw%13);return`<div class="row" style="align-items:center"><b style="min-width:6em">Kalender</b><span>${dateTxt(doyOf(gNow()))} · ${SEASONS[SEA]}, noch ${left} ${left===1?'Woche':'Wochen'} · Woche ${W-(S.week0!=null?S.week0:W)+1} im Spiel (Jahr ${yearOf(W)-yearOf(S.week0!=null?S.week0:W)+1})</span></div>`})()}
 ${(()=>{const pi=playInfo(),d=new Date(pi.st);return`<div class="row" style="align-items:center"><b style="min-width:6em">Spielzeit</b><span>${fmt(Math.round(pi.h*10)/10)} Stunden gespielt · Dorf gegründet am ${d.toLocaleDateString(LANG==='en'?'en-GB':'de-DE')}</span></div>`})()}
 ${typeof tutMenuHtml==='function'?tutMenuHtml():''}
 <h3>Kurzanleitung</h3>
 <p>Ein Dorf um 1900: ein kleiner Hof in einer Lichtung, ringsum Wald, Berge und ein Fluss. Mit <b>Punkten</b> rodest du Wald, baust Häuser, Gewerbe, Treffpunkte, Brücken und Wege und richtest alles ein.</p>
 <p><b>Zeit:</b> 1 echter Tag sind 2 Spielwochen, ein Jahr hat 52 Wochen und vier Jahreszeiten. Mit 16 dürfen Jugendliche einen Tag pro Woche arbeiten, mit 18 sind sie volljährig. Paare bekommen Kinder (mit Mutterschutz), Leute werden krank und alt.</p>
 <p><b>Meilensteine und Gemeinderat:</b> Unter Leute → Gemeinde stehen die Meilensteine mit ein paar Punkten Belohnung. Einmal im Monat tagt der Gemeinderat (erster Mittwoch, 19:45 Uhr, im Gasthaus oder beim Bürgermeister) und schlägt jedes Mal ein Projekt vor. Wer es bis zur nächsten Sitzung umsetzt, bekommt Punkte und zufriedenere Leute. Am Jahresende erscheint ein Jahresrückblick.</p>
 <p><b>Kontor:</b> Eingesammelt wird in den Betrieben: Tippe auf die Münze über einem Betrieb. Ab 25 Einwohnern gibt es das Kontor. Arbeitet dort ein Buchhalter, sammelt ein Tipp auf die Münze über dem Kontor alle Kassen auf einmal ein.</p>
 <p><b>Schnee:</b> Nach starkem Schneefall kommen alle auf den Wegen langsamer voran. Wer gerade frei hat und keine Kinder betreuen muss, schaufelt, von der eigenen Haustür aus, bis alle Wege frei sind.</p>
 <p><b>Ausbildung:</b> Mühle, Schmiede, Brauerei, Apotheke und Post arbeiten ohne Ausbildung nur mit halber Kraft, die Arztpraxis gar nicht. Ausbilden kann die Schule, das dauert Wochen. Schneller: Im Gewerbe unter Leute eine Anzeige aufgeben. Der Beruf kommt auf die Liste unter Leute → Warteliste, wer als Nächstes zuzieht, bringt ihn oft mit und fängt gleich an. Die Reihenfolge legst du dort fest.</p>
 <p><b>Rangliste:</b> Wer mag, macht bei der Rangliste mit (Knopf „Ranking“): Einwohner aller eigenen Dörfer zusammen. Über „Besuchen“ kannst du die Dörfer der anderen ansehen, mit Leuten und Innenräumen. Beim Besuch wird nichts gespeichert und nichts gebaut, „Nach Hause“ bringt dich zurück.</p>
 <p><b>Treffpunkte:</b> Treffpunkte haben eine feste Zahl Plätze. Abends kommen und gehen die Leute, jeder bleibt ein bis zwei Stunden. Ist es voll, warten ein paar vor der Tür, die anderen kommen später oder bleiben zu Hause. Die Kirche hält sonntags mehrere Gottesdienste, wenn einer nicht reicht. Der Dorfplatz fasst mehr, wenn du ihn vergrößerst. Wer bei einem Fest keinen Platz findet, feiert im Sommer auf den Wegen und in den Gärten ringsum, sonst drinnen in Gasthaus und Tanzsaal.</p>
 <p><b>Freunde:</b> Nachbarn, Kollegen, Kinder aus einer Gruppe und Leute aus einem Verein freunden sich mit der Zeit an. Freunde gehen abends zusammen aus, machen Spaziergänge, Kinder besuchen sich zum Spielen. Ab und zu gibt jemand ein Fest für den Freundeskreis, dann stehen auch draußen vor dem Haus Gäste. Nach einem Dorffest wird bei Alleinstehenden oft noch weitergefeiert.</p>
 <p><b>Schäferei:</b> An manchen Tagen zieht der Schäfer mit der Herde durch die Wälder in der Nähe. Hütehunde (bis zu drei) bringen je +5 % Leistung. Ab zwei Hunden bleibt die Herde im Frühling und Sommer auch mal über Nacht draußen.</p>
 <p><b>Feuer:</b> Selten bricht ein Brand aus, sehr selten greift er auf ein Nachbarhaus über. Abgebrannte Häuser und Gewerbe bleiben als Ruine stehen und lassen sich gegen Punkte wieder aufbauen. Bis dahin kommen die Bewohner bei anderen unter, Angestellte bleiben eingetragen und warten. Eine freiwillige Feuerwehr (Feuerwehrhaus) löscht manchmal rechtzeitig und mindert sonst den Schaden, umso mehr mit mehr Mitgliedern und besserer Ausrüstung.</p>
 <p><b>Flusshafen:</b> Steht direkt am Fluss. Die Schiffer fahren mit eigenen Booten flussab zum Meer und verkaufen dort Waren der Gewerbe ringsum: bis 10 Felder entfernt bringen diese bis zu 20 % mehr, je mehr Boote fahren und je besser die Wege sind. Im Winter ist der Fluss zu.</p>
 <p><b>Wohnen:</b> Ein neues Haus steht erst leer. Im Haus legst du fest, ob ein Single oder eine Familie (3 bis 4 Leute) gesucht wird. In die ersten beiden selbst gebauten Häuser zieht sofort jemand ein, ins dritte und vierte nach wenigen Tagen. Danach dauert es Tage bis Wochen, in einem zufriedenen Dorf kürzer. Freie Plätze in bewohnten Wohnungen bleiben frei. Unter Leute → Gemeinde → Leerstand siehst du alle leeren Wohnungen und Gewerbe mit freien Stellen. Fachwerkhaus und geteiltes Gutshaus haben zwei Wohnungen. Familien können sich auf die Warteliste für ein größeres oder kleineres Zuhause setzen lassen. Tippe oben auf die Punkte für eine Übersicht über Einnahmen und Kosten.</p>
 <p><b>Bauen:</b> Gebäude wählen und an eine freie Stelle ziehen. Bäume vorher roden (antippen). Ein Pfad entsteht von selbst. Unter Gelände legst du Wege selbst an oder nimmst sie weg. Wege und Brücken antippen, um sie auszubauen. Mehr Land gibt es unter Bauen → Sonstiges.</p>
 <p><b>Arbeit:</b> Tagsüber wird gearbeitet, nach Feierabend um 17 Uhr kommt der Tageslohn in die Kasse der Arbeitsstelle. Dort holst du ihn ab. Ein Teil kann für den Markttag zurückgelegt werden. Jede Person hat feste Wochentage. Kleine Kinder brauchen immer jemanden aus der Familie zu Hause. Gewerbe brauchen eine Mindestbelegschaft, sonst schließen sie nach einigen Wochen.</p>
 <p><b>Glück:</b> Drei Arbeitstage verträgt jede und jeder. Traumberuf, Ausbildung, Einrichtung im Lieblingsstil, gute Betten, Familie und Freunde bringen bis zu zwei Tage mehr. Den sechsten gibt es nur mit Festen, und er verfliegt wieder. Je größer das Dorf, desto teurer wird alles. Leute auf der Karte oder im Haus kannst du antippen.</p>
 <div class="row"><button class="btn" data-close>Zurück ins Dorf</button></div>`);try{localStorage.setItem(KEY+'i','1')}catch(e){}
 try{navigator.storage&&navigator.storage.persisted&&navigator.storage.persisted().then(p=>{const e=$('persTxt');if(e)e.textContent=tr(p?'Der Browser hält den Spielstand dauerhaft fest.':'Der Browser darf den Spielstand bei Platzmangel löschen.')})}catch(e){}}
function saveBlob(){save();const m=metaGet(),vs={};for(const v of m.vs){const s=localStorage.getItem(vKey(v.id));if(s)vs[v.id]=s}
 return JSON.stringify({game:'frostwald',ver:1,at:new Date().toISOString(),meta:m,villages:vs,lang:LANG})}
function exportModal(){const txt=saveBlob(),kb=Math.round(txt.length/1024);const d=new Date(),name=`Frostwald ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
 modal(`<h1>Spielstand exportieren</h1><p>${villages().length>1?'Alle '+villages().length+' Dörfer':'Dein Dorf'} in einer Datei (${kb} KB). Auf dem neuen Handy im Menü unter Importieren wieder laden.</p>
  <div class="row"><button class="btn" data-expsave>Als Datei speichern</button><button class="btn light" data-expcopy>Text kopieren</button><button class="btn light" data-close>Schließen</button></div>
  <p style="font-size:13px;opacity:.7">Falls das Speichern als Datei nicht klappt: Text kopieren und zum Beispiel in einer Notiz oder E-Mail an dich selbst ablegen.</p>`);
 EXPORT={txt,name}}
let EXPORT=null;
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const bkDone=()=>lsSet('fw_lastexp',String(Date.now()));
// Sicherungs-Erinnerung: einmal pro Woche eine Datei außerhalb des Browsers anbieten
function bkCheck(){if(lsGet('fw_bkoff')||window.TUT||document.getElementById('inst')||document.getElementById('stn')||!$('modal').hidden)return;const now=Date.now();if(!lsGet('fw_first')){lsSet('fw_first',String(now));return}
 const last=Math.max(+lsGet('fw_lastexp')||0,+lsGet('fw_first')||0,+lsGet('fw_remind')||0),d=Math.floor((now-(+lsGet('fw_lastexp')||+lsGet('fw_first')))/864e5);if(now-last<7*864e5)return;
 modal(`<h1>Spielstand sichern?</h1><p>${lsGet('fw_lastexp')?`Deine letzte Sicherung ist ${d} Tage alt.`:'Du hast deinen Spielstand noch nie gesichert.'} Eine Datei in deinen Downloads oder in der Cloud bleibt erhalten, auch wenn Browserdaten gelöscht werden.</p><div class="row"><button class="btn" data-expf>Jetzt sichern</button><button class="btn light" data-bklater>Später</button></div>`)}
setTimeout(bkCheck,25000);
async function doExportFile(){if(!EXPORT)return;const f=new File([EXPORT.txt],EXPORT.name,{type:'application/json'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Frostwald'});bkDone();return}}catch(e){if(e&&e.name==='AbortError')return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=EXPORT.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);bkDone();toast('Datei gespeichert.')}catch(e){toast('Speichern ging nicht. Nutze Text kopieren.')}}
async function doExportCopy(){if(!EXPORT)return;try{await navigator.clipboard.writeText(EXPORT.txt);bkDone();toast('Spielstand in die Zwischenablage kopiert.')}catch(e){const ta=document.createElement('textarea');ta.value=EXPORT.txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Spielstand in die Zwischenablage kopiert.')}catch(_){toast('Kopieren ging nicht.')}ta.remove()}}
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
  const gn=gNow();for(const[id,s]of Object.entries(d.villages)){let s2=s;try{const o=JSON.parse(s);o.simGh=gn;o.noWelcome=1;s2=JSON.stringify(o)}catch(_){}localStorage.setItem(vKey(+id),s2)}localStorage.setItem(MKEY,JSON.stringify(d.meta));localStorage.setItem(KEY+'i','1');if(d.lang)localStorage.setItem('frostwald_lang',d.lang)}catch(e){window.NOSAVE=false;toast('Import fehlgeschlagen: zu wenig Speicher?');return}
 location.reload()}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);const l1=G('[data-lang1]');if(l1){const l=l1.dataset.lang1;if(l!==LANG){save();setLang(l)}else{try{localStorage.setItem('frostwald_lang',l)}catch(_){}intro()}return}const lg=G('[data-lang]');if(lg){if(lg.dataset.lang!==LANG){save();setLang(lg.dataset.lang)}return}
 if(G('[data-expf]')){exportModal();return}if(G('[data-bklater]')){lsSet('fw_remind',String(Date.now()-4*864e5));$('modal').hidden=true;return}{const bk=G('[data-bkrem]');if(bk){lsSet('fw_bkoff',lsGet('fw_bkoff')?null:'1');bk.textContent=tr(lsGet('fw_bkoff')?'Erinnerung aus':'Erinnerung jede Woche');return}}if(G('[data-impf]')){importModal();return}if(G('[data-expsave]')){doExportFile();return}if(G('[data-expcopy]')){doExportCopy();return}
 if(G('[data-newg]')){modal(`<h1>Neues Spiel?</h1><p><b>Alle Dörfer und Fortschritte werden gelöscht.</b> Das lässt sich nicht rückgängig machen.</p><p>Tipp: Vorher exportieren, dann kannst du dein Dorf später wieder laden.</p><div class="row"><button class="btn light" data-expf>Erst exportieren</button><button class="btn" data-newgo>Ja, neu anfangen</button><button class="btn light" data-close>Abbrechen</button></div>`);return}
 if(G('[data-newgo]')){window.NOSAVE=true;try{for(const v of villages())localStorage.removeItem(vKey(v.id));localStorage.removeItem(KEY);localStorage.removeItem(MKEY)}catch(_){}location.reload();return}
 if(G('[data-impfile]')){$('impF').click();return}if(G('[data-imptext]')){askImport($('impT').value);return}if(G('[data-impgo]')){doImport();return}});

// Eingabe Karte
const pts=new Map();let drag=null,pinch=null,moved=false,gdrag=null;
function ghostHit(sx,sy){if(!ghost)return false;const d=DB(ghost),c=w2s(...W2(ghost.x+d.w/2,ghost.y+d.h/2));return Math.abs(sx-c[0])<(d.w+d.h)*HW*zoom*.55&&sy>c[1]-80*zoom&&sy<c[1]+(d.w+d.h)*HH*zoom*.6}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pts.size===1){moved=false;drag={p:[e.clientX,e.clientY],c:[cam.x,cam.y]};gdrag=null;
  if(mode==='place'&&ghostHit(e.clientX,e.clientY)){const[tx,ty]=w2t(...s2w(e.clientX,e.clientY));gdrag={ox:ghost.x-tx,oy:ghost.y-ty};drag=null}
}
 else if(pts.size===2){const[a,b]=[...pts.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:zoom,w:s2w(...m)};moved=true;drag=null;gdrag=null}});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pinch&&pts.size>=2){const[a,b]=[...pts.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];zoom=clamp(pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d,.42,4.5);cam.x=pinch.w[0]-(m[0]-W/2)/zoom;cam.y=pinch.w[1]-(m[1]-H/2)/zoom;clampCam();return}
 if(gdrag){moved=true;const[tx,ty]=w2t(...s2w(e.clientX,e.clientY)),d=DB(ghost),nx=clamp(tx+gdrag.ox,0,N-d.w),ny=clamp(ty+gdrag.oy,0,N-d.h);if(nx!==ghost.x||ny!==ghost.y){ghost.x=nx;ghost.y=ny;evalGhost()}return}
 if(drag){const dx=e.clientX-drag.p[0],dy=e.clientY-drag.p[1];if(Math.hypot(dx,dy)>8)moved=true;if(moved){cam.x=drag.c[0]-dx/zoom;cam.y=drag.c[1]-dy/zoom;clampCam()}}});
function up(e){if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(!pts.size){if(!moved&&e.type==='pointerup')tap(e.clientX,e.clientY);if(mode==='roden'&&moved)save();drag=null;pinch=null;gdrag=null}
 else if(pts.size===1){pinch=null;drag={p:[...pts.values()][0],c:[cam.x,cam.y]};moved=true}}
cv.addEventListener('pointerup',up);
// Geisterklick verhindern: Öffnet ein Tipp auf die Karte ein Fenster, darf der nachfolgende Klick keinen Knopf darin auslösen (z. B. „Single suchen“)
{let MAPUP=0;cv.addEventListener('pointerup',()=>{MAPUP=performance.now()},true);document.addEventListener('click',e=>{if(performance.now()-MAPUP<450&&e.target!==cv&&e.target.closest&&e.target.closest('#room,#panel,#pc,#modal')){e.stopPropagation();e.preventDefault()}},true)}cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();const w=s2w(e.clientX,e.clientY);zoom=clamp(zoom*Math.exp(-e.deltaY*.0015),.42,4.5);cam.x=w[0]-(e.clientX-W/2)/zoom;cam.y=w[1]-(e.clientY-H/2)/zoom;clampCam()},{passive:false});
function tap(sx,sy){if(typeof tutTap==='function'&&tutTap(sx,sy))return;
 if(panel==='weg'&&segPart&&selSeg){const[tx,ty]=w2t(...s2w(sx,sy)),i=ix(tx,ty);if(inMap(tx,ty)&&ROAD[i]){if(ROAD[i]!==ROAD[selSeg[0]]){toast('Nur Felder mit gleichem Ausbau.');return}if(selSeg.includes(i)){if(selSeg.length>1)selSeg=selSeg.filter(x=>x!==i)}else selSeg=[...selSeg,i];wegPanel();return}}
 if(mode==='place'){const[tx,ty]=w2t(...s2w(sx,sy)),d=DB(ghost);ghost.x=clamp(tx-Math.floor(d.w/2),GX0,GX0+GW-d.w);ghost.y=clamp(ty-Math.floor(d.h/2),GY0,GY0+GH-d.h);evalGhost();return}
 if(mode==='bridge'){bridgeTap(sx,sy);return}if(mode==='roden'){landAt(sx,sy);return}if(mode==='yard'){if(YPL&&YPL.fence){fenceTap(sx,sy);return}if(YPL&&YPL.t){yardTap(sx,sy);return}quitMode()}if(mode==='hsitz'){hsTap(sx,sy);return}if(mode==='hdprev')return;
 if(!mode){for(const h of SIGNHIT)if(Math.hypot(sx-h.x,sy-h.y)<h.r){signModal(h.vid);return}}
 if(mode==='plaza'){plxTap(sx,sy);return}
 for(const B of BUBBLES)if(B.k==='coin'&&Math.abs(sx-B.x)<B.w/2+8&&sy>B.y-22&&sy<B.y+18){if(B.all)collectAll(B.x,B.y);else collect(B.b,B.x,B.y);return}
 let bp=null,bd=1e9;for(const h of PHIT){if(Math.abs(sx-h.x)<12*zoom+6&&sy<h.y+6&&sy>h.y-36*zoom){const d=Math.abs(sx-h.x)+Math.abs(sy-(h.y-18*zoom));if(d<bd){bd=d;bp=h.p}}}
 if(bp){openCard(bp);return}
 let best=null,bk=-1;for(const b of S.b){const d=DB(b);if(d.plaza)continue;const sp=w2s(...bCenter(b)),hw=(d.w+d.h)/2*HW*zoom*.85,top=(d.kind==='deco'?40:50+22*Math.max(d.w,d.h))*zoom;
  if(Math.abs(sx-sp[0])<hw&&sy>sp[1]-top&&sy<sp[1]+(d.w+d.h)/2*HH*zoom&&bKey(b)>bk){bk=bKey(b);best=b}}
 // Der Dorfplatz ist flach: Er zählt nur, wenn direkt auf eins seiner Felder getippt wird und kein Gebäude davor steht
 if(!best){const[tx,ty]=w2t(...s2w(sx,sy));if(inMap(tx,ty)&&PLZ[ix(tx,ty)]){const pb=byId(OCC[ix(tx,ty)]);if(pb)best=pb}}
 if(best){if(best.burn){closeCard();roomB=best.id;openPanel('bld')}else if(!built(best))toast(`${DB(best).n} wird noch gebaut.`);else{closeCard();openRoom(best)}return}
 const[tx,ty]=w2t(...s2w(sx,sy));if(inMap(tx,ty)&&ROAD[ix(tx,ty)]){segTap=ix(tx,ty);selSeg=segment(segTap);segPart=false;panel='weg';railOn(null);$('panel').hidden=false;wegPanel();return}
 if(cardP)closeCard();else if(panel)closePanel()}

// Querformat-Hinweis
let rotOK=false;try{rotOK=!!sessionStorage.getItem('fwrot')}catch(e){}
function rotCheck(){$('rot').hidden=rotOK||innerWidth>=innerHeight}
addEventListener('resize',rotCheck);$('rotX').onclick=()=>{rotOK=true;try{sessionStorage.setItem('fwrot','1')}catch(e){}rotCheck()};rotCheck();
function centerCam(){const b=S.b.find(x=>x.type==='bauernhaus')||S.b[0];const c=b?bCenter(b):W2(START[0],START[1]);cam.x=c[0]-40;cam.y=c[1]-30}

// Start
const ld=load();let first=!ld;if(first)newGame();updSeason();if(ld==='mig')setTimeout(()=>modal(`<h1>Neue Version</h1><p>Dein Dorf ist übernommen. Neu sind Jahreszeiten, Betten, Kinder, die erwachsen werden, Geburten, Krankheit und Ärzte, Ausbildung, Koppeln mit Tieren, Ausstattung für Gewerbe, Möbel zum Verschieben, ein größerer Dorfplatz und mehr Land zum Erschließen.</p><p>Die Zeit läuft jetzt doppelt so schnell: <b>1 echter Tag sind 2 Spielwochen</b>. Arbeitstage stellst du jetzt pro Wochentag ein.</p><div class="row"><button class="btn" data-close>Ins Dorf</button></div>`),400);
// Nachholen der verpassten Zeit erst, wenn alle Skripte geladen sind (sonst fehlen Kontor, Meilensteine usw. beim Nachrechnen): Aufruf am Ende von tut.js
function initAdvance(){const g0=gNow(),old=S.simGh,A0=awaySnap();advance(g0);
 const elp=g0-old;if(S.noWelcome){delete S.noWelcome}else if(!first&&elp>1&&$('modal').hidden)modal(awayHtml(A0,elp))}
let seen=false,hasLang=true;try{seen=!!localStorage.getItem(KEY+'i');hasLang=!!localStorage.getItem('frostwald_lang')}catch(e){}
if(!hasLang)modal(`<h1>Frostwald</h1><p>Sprache wählen · Choose your language</p><div class="row"><button class="btn" data-lang1="de">Deutsch</button><button class="btn" data-lang1="en">English</button></div><p style="font-size:13px;opacity:.7">Später änderbar im Menü · You can change this later in the menu.</p>`);else if(!seen)intro();
centerCam();updHud();save();
let last=performance.now(),hudT=0,saveT=5,sideT=1,skip=0;
let LASTG=null;
// 6.24 (Finn): Ein Fehler beim Zeichnen darf das Spiel nicht einfrieren (sonst bleibt nur der halb gemalte Boden stehen). Der nächste Frame ist immer schon bestellt; Fehler werden gemerkt (fwErr).
function frame(ms){requestAnimationFrame(frame);try{frame0(ms)}catch(e){fwErr(e,'frame')}}
function frame0(ms){const dt=Math.min(.1,(ms-last)/1000);last=ms;FDT=dt;const t=ms/1000,g=gNow();
 // Nach einer Pause (App im Hintergrund, Bildschirm aus) nicht alle von ihren alten Plätzen nach Hause laufen lassen: alle stehen gleich dort, wo sie jetzt sein sollten.
 if(LASTG!=null&&g-LASTG>.5&&!window.TUT){A.clear();TRAF.length=0}LASTG=g;
 advance(g);updSeason();
 for(const b of S.b)if(!b.ann&&built(b)){b.ann=1;if(DB(b).kind==='house'&&!b.moved){b.moved=true;moveInFamily(b);save()}else if(b.dur&&DB(b).kind!=='deco'){toast(`${DB(b).n} ist fertig!`);if(b.dur>10000)press(`Neu im Dorf: ${DB(b).n}`,DB(b).d)}}
 updAgents(dt,g);updTraffic(dt);updDeer(dt);updParts(dt);
 if(roomB&&!$('room').hidden){const r=$('rc').getBoundingClientRect(),c=$('rc');if(c.width!==Math.round(r.width*DPR)||c.height!==Math.round(r.height*DPR)){c.width=Math.round(r.width*DPR);c.height=Math.round(r.height*DPR)}const x=c.getContext('2d');x.setTransform(DPR,0,0,DPR,0,0);const b=byId(roomB);if(b)drawRooms(x,r.width,r.height,b,t,roomTab==='b'&&DB(b).kind==='house'?'kammer':'');
  sideT-=dt;if(sideT<0){sideT=1;const pe=$('rPend');if(b&&pe){pe.textContent=fmtP(b.pend||0);const wi=$('rWip');if(wi)wi.textContent=fmtP(b.wip||0);const ee=$('rEst');if(ee)ee.textContent=fmtP(tillEst(b).pend);$('rBar').style.width=(b.pend||0)/cap(b)*100+'%'}}}
 else if(zoom>=.7||(skip=1-skip))render(t);
 hudT-=dt;if(hudT<0){hudT=.5;updHud()}saveT-=dt;if(saveT<0){saveT=5;save()}}
// 6.00: Erst zeichnen, wenn alle Skripte geladen sind und die verpasste Zeit nachgerechnet ist (Aufruf am Ende von tut.js). Vorher sah man kurz ein halbes Dorf ohne Bäume.
let FWRUN=false;function fwStart(){if(FWRUN)return;FWRUN=true;last=performance.now();requestAnimationFrame(ms=>{frame(ms);const b=document.getElementById('boot');if(b){b.classList.add('off');setTimeout(()=>b.remove(),450)}})}
setTimeout(fwStart,15000);
addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);

let moveSel=null;
const bedCost=bd=>Math.round(BEDL[Math.min(3,bd.lvl+1)][1]*(bd.o.length>1?1.5:1)*priceI());
function bedUp(i){const b=byId(roomB),bd=b.beds[i];if(!bd||bd.lvl>=3)return;if(S.pts<bedCost(bd)){toast(`Dafür fehlen noch ${Math.ceil(bedCost(bd)-S.pts)} Punkte.`);return}cancelPreview();const n=BEDL[bd.lvl+1][0];UPREV={b:b.id,k:'bed',bd,v:bd.lvl+1,p:bedCost(bd),n};$('rbuyT').innerHTML=`<b>${esc(n)}</b><br><span>Vorschau im Bild · ${UPREV.p} Punkte</span>`;$('rbuyOK').textContent='Kaufen';$('rbuy').hidden=false;rerender()}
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
 if(m)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(m))}</b><span>${esc(jobName(m))}${m.job?` · stärkt ${esc(DB(byId(m.job)).n)} um 8 %`:' · ohne Beruf kein Bonus'}</span></div><button class="btn light" data-mrem>Abberufen</button></div>`;
 h+=govPick('m',m?'Jemand anderes wählen …':'Jemanden wählen …',ad.filter(p=>p.id!==S.mayor));
 h+=`<h3>Gemeinderat (${S.council.length} von ${cm})</h3>`;if(!cm)return h+`<p>Ab 50 Einwohnern gibt es einen Gemeinderat.</p>`;
 for(const id of S.council){const p=S.p.find(q=>q.id===id);if(!p)continue;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${esc(jobName(p))}</span></div><button class="btn light" data-crem="${p.id}">Entlassen</button></div>`}
 if(S.council.length<cm)h+=govPick('c','Jemanden in den Rat holen …',ad.filter(p=>p.id!==S.mayor&&!S.council.includes(p.id)));
 return h}
function marketHtml(){const st=mktStock(),cool=mktCool(),fee=mktFee(),n=mktStalls(),si=supplyInfo();
 let h=`<h3>Markttag</h3><p>${LANG==='en'?'On market day the workshops fill up their raw material stores, for example flour for the bakery. What the village makes itself is cheap here, the rest comes from traders on the market. Without a market, workshops order directly from traders when their store is nearly empty, which costs them a good deal more and eats into their profit. Goods set aside sell for 40 % more here. One market day per day.':'Am Markttag füllen die Gewerbe ihre Rohstofflager auf, etwa Mehl für die Bäckerei. Was das Dorf selbst herstellt, gibt es hier billig, den Rest bei Händlern auf dem Markt. Ohne Markt bestellen die Betriebe bei fast leerem Lager direkt bei fremden Händlern, das kostet sie deutlich mehr und schmälert ihren Gewinn. Zurückgelegte Ware bringt hier 40 % mehr. Ein Markttag pro Tag.'}</p>`;
 const nk=Object.keys(si.need).filter(k=>si.need[k]>=1);
 h+=`<div class="kasse"><b>${si.low?`${si.low} ${si.low===1?'Betrieb hat':'Betriebe haben'} fast leere Lager`:'Die Lager der Betriebe sind gut gefüllt'}</b><p>${nk.length?'Gebraucht wird: '+nk.map(k=>`${Math.ceil(si.need[k])} ${RES[k].n} (im Dorf ${Math.floor(S.res[k]||0)})`).join(', ')+`. Rücklagen der Betriebe: ${si.fund} Punkte.`:'Gerade braucht niemand etwas.'}</p>
  ${(()=>{const EN=LANG==='en',sel=mktSellers(),rv=Math.round(st*mktMul()),ok=n>0&&S.pts>=fee;return`<p>${n?(EN?`${n} ${n===1?'stall':'stalls'}: ${sel.map(b=>tr(DB(b).n)).join(', ')}. Goods worth ${Math.floor(st)} points sell for ${rv} on the market.`:`${n} ${n===1?'Stand':'Stände'}: ${sel.map(b=>DB(b).n).join(', ')}. Ware für ${Math.floor(st)} Punkte bringt auf dem Markt ${rv}.`):(EN?'<b>No workshop has goods set aside for the market right now.</b> Without stalls there is no market day.':'<b>Gerade hat kein Betrieb Ware für den Markt zurückgelegt.</b> Ohne Stände gibt es keinen Markttag.')}${mktMul()>1.5?(EN?' <b>A merchant is visiting: goods bring 70 % more instead of 40 %.</b>':' <b>Ein Kaufmann ist zu Gast: Die Ware bringt gerade 70 % mehr statt 40 %.</b>'):''}</p>
  ${(()=>{const mb=marketBuy(true),est=rv+mb.local-fee;return`<div class="kasse" style="margin:.4em 0"><b>${EN?`Estimated profit for the village: ${est>=0?'+':''}${est} points`:`Geschätzter Gewinn fürs Dorf: ${est>=0?'+':''}${est} Punkte`}</b><p>${EN?`Sales at the stalls ${rv}, raw materials from the village store ${mb.local}, minus ${fee} for holding the market.${mb.save>0?` The workshops also save about ${mb.save} points on supplies compared with ordering from traders.`:''}`:`Verkauf an den Ständen ${rv}, Rohstoffe aus dem Dorflager ${mb.local}, minus ${fee} Kosten für den Markt.${mb.save>0?` Die Betriebe sparen außerdem etwa ${mb.save} Punkte beim Einkauf gegenüber der Bestellung bei Händlern.`:''}`}</p></div>`})()}
  <p>${EN?`Holding the market costs the village ${fee} points (grows with the village).`:`Den Markt auszurichten kostet das Dorf ${fee} Punkte (steigt mit der Größe des Dorfs).`} ${EN?'Whoever has time comes to shop, the others keep working.':'Wer Zeit hat, kommt zum Einkaufen, die anderen arbeiten weiter.'}${cool>0?(EN?` Next market day in ${dur(realMin(cool))}.`:` Nächster Markttag in ${dur(realMin(cool))}.`):''}</p><button class="btn" data-mkt${cool>0||!ok||plazaBusy()?' disabled':''}>${EN?'Hold market day':'Markttag abhalten'}</button></div>`})()}`;
 return h}
const MOVABLE=['herd','ofen','sitz','sitz2','tisch','musik','schrank','spiel'];const MULTI=['sitz','tisch','schrank','musik','spiel'];let GTAB='rat',KGPICK=null,FAMPICK=null;const KGMAX=3;
const loadTxt=(f,now)=>LANG==='en'?(f>=.05?`${now?'':'then '}${fmt(f)} ${Math.abs(f-1)<.05?'day':'days'} to spare`:f<=-.05?`${now?'':'then '}${fmt(-f)} ${Math.abs(f+1)<.05?'day':'days'} too many`:`${now?'':'then '}fully booked`):f>=.05?`${now?'':'danach '}noch ${fmt(f)} ${Math.abs(f-1)<.05?'Tag':'Tage'} Luft`:f<=-.05?`${now?'':'danach '}${fmt(-f)} ${Math.abs(f+1)<.05?'Tag':'Tage'} zu viel`:`${now?'':'danach '}genau ausgelastet`;
const IKU=b=>{const k=RVIEW==='oben'&&b&&roomsOf(b)&&roomsOf(b).some(r=>r[0]==='oben')?['items2','pos2']:['items','pos'];if(b){b[k[0]]=b[k[0]]||{};b[k[1]]=b[k[1]]||{}}return k};
const bIt=b=>b[IKU(b)[0]],bPos=b=>b[IKU(b)[1]];
function previewItem(b,x,key){cancelPreview();key=key||x.slot;const P=bPos(b);RPREV={b:b.id,sl:key,id:x.id,pk:IKU(b)[1],ik:IKU(b)[0],old:P[key]?[...P[key]]:null};if(key.includes('#')&&!P[key])P[key]=autoPos(b,key);const mv=MOVABLE.includes(x.slot)||x.id==='licht_M';
 $('rbuyT').innerHTML=`<b>${esc(x.n)}</b><br><span>${mv?'Im Bild verschieben, dann':'Vorschau,'} ${itemPrice(x)} Punkte</span>`;$('rbuyOK').textContent='Kaufen';$('rbuy').hidden=false}
function cancelPreview(){if(UPREV||RREM){UPREV=null;RREM=null;$('rbuy').hidden=true;$('rbuyOK').textContent='Kaufen'}if(!RPREV)return;const b=byId(RPREV.b),P=b&&b[RPREV.pk];if(P){if(RPREV.old)P[RPREV.sl]=RPREV.old;else delete P[RPREV.sl]}RPREV=null;$('rbuy').hidden=true}
$('rbuyX').onclick=()=>{if(RREM){RREM=null;$('rbuy').hidden=true;return}if(UPREV){UPREV=null;$('rbuy').hidden=true;rerender();return}cancelPreview();rerender()};
$('rbuyOK').onclick=()=>{if(RREM){doRemove();return}if(UPREV){buyUp();return}if(!RPREV)return;const b=byId(RPREV.b),x=ITEM[RPREV.id];if(!b){cancelPreview();return}if(!pay(itemPrice(x)))return;(b[RPREV.ik]=b[RPREV.ik]||{})[RPREV.sl]=x.id;if(RPREV.sl==='tisch'&&b.tdef)delete b.tdef[RPREV.ik];RPREV=null;$('rbuy').hidden=true;toast(`${x.n} steht jetzt im Haus.`);rerender();save()};
let RDRAG=null,RD0=null,rcDragged=false;
const upPrice=v=>Math.round(v*priceI());
function extraKey(b,sl){const I=bIt(b);let n=2;while(I[sl+'#'+n])n++;return sl+'#'+n}
function autoPos(b,key){const P=bPos(b),I=bIt(b),occ=[];for(const k of Object.keys(I)){const bs=k.split('#')[0];if(!DEFPOS[bs])continue;occ.push(P[k]||DEFPOS[bs])}occ.push(DEFPOS.herd);for(const bd of b.beds||[])if(bd.p)occ.push([bd.p[0]+.5,bd.p[1]+.9]);
 const mx=(b.type==='kate'||b.type==='bauernhaus'||RVIEW==='oben')?5.2:6.3;let best=[1.5,2.5],bv=-1;for(let x=.7;x<=mx;x+=.35)for(let y=.6;y<=5.6;y+=.35){const d=Math.min(...occ.map(o=>Math.hypot(o[0]-x,o[1]-y)));if(d>bv){bv=d;best=[x,y]}}return best}
function askRemove(k){const b=byId(roomB);if(!b)return;if(k==='herd'){toast('Die Kochnische gehört zum Haus. Ausbauen kannst du sie oben in der Liste unter Küche.');return}const id=bIt(b)[k];if(!id)return;const v=tischRefund(b,IKU(b)[0],k,id,Math.round(itemPrice(ITEM[id])*.25));RREM={b:b.id,k};$('rbuyT').innerHTML=`<b>${esc(ITEM[id].n)} entfernen?</b><br><span>${v?`Du bekommst ${v} Punkte zurück.`:'Er gehörte zum Haus, dafür gibt es nichts zurück.'}</span>`;$('rbuyOK').textContent='Entfernen';$('rbuy').hidden=false}
function doRemove(){const b=byId(RREM.b),k=RREM.k;RREM=null;$('rbuy').hidden=true;$('rbuyOK').textContent='Kaufen';if(!b)return;const ik=IKU(b)[0],id=bIt(b)[k];if(!id)return;const v=tischRefund(b,ik,k,id,Math.round(itemPrice(ITEM[id])*.25));if(k==='tisch'&&b.tdef)delete b.tdef[ik];delete bIt(b)[k];delete bPos(b)[k];S.pts+=v;toast(`${ITEM[id].n} weggegeben: +${v}`);updHud();rerender();save()}
function buyUp(){const U=UPREV,b=byId(U.b);if(!b||!pay(U.p))return;if(U.k==='bed')U.bd.lvl=U.v;else b[U.k]=U.v;UPREV=null;$('rbuy').hidden=true;toast(`${U.n}: fertig.`);updHud();rerender();save()}
function kitchenHtml(b){const ai=IKU(b)[0]==='items2'?1:0,kh=true,kv=kueOf(b,ai),tv=tszOf(b,ai);let h='';
 if(kh){h+=`<div class="slot"><b>Küche: ${esc(KUE[kv][0])}</b><p class="lt">${esc(KUE[kv][2])} Ab 16 Uhr wird hier gekocht.</p>${kv<3?`<div class="ch3">${KUE.slice(kv+1).map((k,i)=>{const v=kv+1+i,lk=k[3]&&!hasBuilt(k[3]);return`<button data-kue="${v}"${lk?' style="opacity:.5"':''}><b>${esc(k[0])}</b><span>${esc(k[2])}</span><span>${lk?'braucht '+esc(BT[k[3]].n):upPrice(k[1])+' Punkte'}</span></button>`}).join('')}</div>`:''}</div>`}
 h+=`<div class="slot"><b>Tischgröße: ${esc(TSZ[tv][0])} (${TSZ[tv][2]} Plätze)</b><p class="lt">An einem größeren Tisch haben große Familien Platz, und öfter kommt Besuch zum Abendessen.</p>${tv<2?`<div class="ch3">${TSZ.slice(tv+1).map((k,i)=>{const v=tv+1+i,lk=k[3]&&!hasBuilt(k[3]);return`<button data-tsz="${v}"${lk?' style="opacity:.5"':''}><b>${esc(k[0])}</b><span>${k[2]} Plätze</span><span>${lk?'braucht '+esc(BT[k[3]].n):upPrice(k[1])+' Punkte'}</span></button>`}).join('')}</div>`:''}</div>`;return h}
const rcv=$('rc');
const flo=(x,y)=>{const{u,ox,oy,mir}=FLOORM,a=(x-ox)/u,c2=(y-oy)*2/u,p=(a+c2)/2,q=(c2-a)/2;return mir?[q,p]:[p,q]};
rcv.addEventListener('pointerdown',e=>{const b=byId(roomB);if(!b||DB(b).kind!=='house'||!FLOORM)return;const r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;{const pa=panelAt(x,y);if(pa&&pa.k!==RVIEW)return}
 if(roomTab==='b'&&!RPREV){let bb=null,d3=1e9;for(const h of BHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<d3){d3=d;bb=h}}if(bb&&d3<Math.max(40,FLOORM.u*1.2)){const f=flo(x,y);RD0={bed:bb.bd,x,y,dx:f[0]-bb.x0,dy:f[1]-bb.y0};try{rcv.setPointerCapture(e.pointerId)}catch(_){}}return}
 if(roomTab!=='e'&&!RPREV)return;
 let bs=null,bd=1e9;for(const h of IHIT){if(RPREV&&h.sl!==RPREV.sl&&roomTab!=='e')continue;const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;bs=h}}
 if(bs&&bd<Math.max(36,FLOORM.u*1.1)){RD0={sl:bs.sl,x,y,ox:bs.x-x,oy:bs.y-y};try{rcv.setPointerCapture(e.pointerId)}catch(_){}}});
rcv.addEventListener('pointermove',e=>{if(!RD0)return;const b=byId(roomB),r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!RDRAG&&Math.hypot(x-RD0.x,y-RD0.y)<8)return;RDRAG={sl:RD0.sl};
 if(RD0.bed){const f=flo(x,y);RD0.bed.p=[f[0]-RD0.dx,f[1]-RD0.dy];return}
 const{u}=FLOORM,zc=WALLZ[RD0.sl]||.5,sx=x+RD0.ox,sy=y+RD0.oy+u*zc,ff=flo(sx,sy);if(WALLZ[RD0.sl]){const wx=clamp(ff[0],0,RX),wy=clamp(ff[1],0,RY);bPos(b)[RD0.sl]=wx<wy?[0,clamp(wy,.5,RY-.6)]:[clamp(wx,.5,RX-.6),0];return}const fx=clamp(ff[0],.4,FURNMAX),fy=clamp(ff[1],.4,RY-.4);bPos(b)[RD0.sl]=b.wc&&typeof wcPush==='function'?wcPush(b,fx,fy,.6):[fx,fy]});
function rcUp(){if(!RDRAG&&RD0&&RD0.sl&&!RPREV&&!UPREV&&roomTab==='e')askRemove(RD0.sl);if(RDRAG){rcDragged=true;if(!RPREV)save()}if(RDRAG&&RD0&&RD0.bed){const bd=RD0.bed;bd.p=[clamp(bd.p[0],.1,RX-1),clamp(bd.p[1],.1,RY-1.95)];const b0=byId(roomB),wr=b0&&typeof wcRect==='function'&&wcRect(b0);if(wr&&RV===(b0.wc.rv||'one')){const wd=bd.o.length>1?1.75:.95;if(bd.p[0]<wr[2]&&bd.p[0]+wd>wr[0]&&bd.p[1]<wr[3]&&bd.p[1]+1.85>wr[1]){if(b0.wc.s==='B')bd.p[1]=wr[3]+.15;else bd.p[0]=wr[2]+.15}}}RDRAG=null;RD0=null}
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
function compHtml(){const cool=compCool(),fee=compFee();let h=`<h3>Wettkämpfe</h3><p>Vier Disziplinen. Die acht Besten des Dorfs treten an, aber auch die Tagesform zählt: Nicht immer gewinnt die oder der Stärkste. Jeder Mensch hat eigene Talente, das Alter spielt mit, und auf den Trainingsplätzen (Bauen → Treffpunkte) werden die Leute besser.</p><p>${LANG==='en'?`Costs ${fee} points from the village fund for prizes and food and drink.`:`Kosten: ${fee} Punkte aus der Dorfkasse für Preise und Verpflegung.`} ${LANG==='en'?'What it brings: the winner +12 satisfaction, 2nd place +8, 3rd +5, the other participants +2. The whole village +3 and a bit of festive spirit, and some new friendships. Losing does not make anyone unhappier.':'Was es bringt: Siegerin oder Sieger +12 Zufriedenheit, Platz 2 +8, Platz 3 +5, die anderen Teilnehmenden +2. Das ganze Dorf +3 und etwas Festschwung, dazu ein paar neue Freundschaften. Verlieren macht niemanden unzufriedener.'}${cool>0?` Nächster Wettkampf in ${dur(realMin(cool))}.`:''}</p>`;
 for(const D of discs()){const best=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,3);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${D.n}</b><span>Favoriten: ${best.map(p=>`${esc(p.first)} ${abil(p,D.id)}`).join(', ')||(LANG==='en'?'nobody':'niemand')}</span></div><button class="btn" data-comp="${D.id}"${cool>0||S.pts<fee||plazaBusy()?' disabled':''}>Austragen</button></div>`}
 if(!multi())return h+'<p>Gibt es später mehrere Dörfer, treten sie hier auch gegeneinander an.</p>';
 const t=teamOf(S);h+=`<h3>Region: ${villages().length} Dörfer</h3><p>Beim Dorfwettkampf schickt jedes Dorf eine Person pro Disziplin. Das stärkere Team hat bessere Chancen, aber Glück gehört dazu. Das Siegerdorf bekommt ${cupPrize()} Punkte in seine eigene Kasse. Die Teams der anderen Dörfer stellst du dort auf.</p>`;
 for(const D of discs()){const opts=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,25);h+=`<div class="row" style="align-items:center"><b style="min-width:9em">${D.n}</b><select data-team="${D.id}" aria-label="Team ${D.n}"><option value="">Automatisch: ${t[D.id]?esc(t[D.id].first)+' '+abil(t[D.id],D.id):'niemand'}</option>${opts.map(p=>`<option value="${p.id}"${S.team[D.id]===p.id?' selected':''}>${esc(pName(p))} · ${abil(p,D.id)}</option>`).join('')}</select></div>`}
 const cc=cupCool();h+=`<div class="kasse"><b>Dorfwettkampf</b><p>Höchstens einmal pro echtem Tag.${cc>0?` Wieder möglich in ${dur(realMin(cc))}.`:''}</p><button class="btn" data-cup${cc>0||plazaBusy()?' disabled':''}>Dorfwettkampf austragen</button></div>`;
 const rc=regCool(),rf=regFee();if((S.vid||0)===0)h+=`<div class="kasse"><b>Regionalfest</b><p>Einmal im Monat lädt das Ursprungsdorf alle Dörfer ein. Alle werden zufriedener und bekommen vollen Festschwung. Kosten: ${rf} Punkte.${rc>0?` Wieder möglich in ${dur(realMin(rc))}.`:''}</p><button class="btn" data-reg${rc>0||S.pts<rf||plazaBusy()?' disabled':''}>Regionalfest feiern</button></div>`;
 else h+=`<p>Das Regionalfest richtet ${esc(villages().find(v=>v.id===0).name)} aus, einmal im Monat.</p>`;return h}
