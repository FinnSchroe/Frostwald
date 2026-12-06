function collect(b,sx,sy){const amt=Math.round((b.pend||0)*10)/10;if(amt<.1){toast(b.wip>=.1?`Noch nichts in der Kasse. ${fmtP(b.wip)} Punkte kommen um 17 Uhr dazu.`:'Die Kasse ist noch leer.');return}S.pts+=amt;b.pend=0;
 const r=$('hPts').getBoundingClientRect();for(let i=0;i<Math.min(9,3+amt/8|0);i++)parts.push({k:1,x:sx+(rnd()-.5)*30,y:sy+(rnd()-.5)*20,tx:r.left+6,ty:r.top+r.height/2,l:-i*.06,ml:.9});
 toast(`+${amt} Punkte abgeholt`);updHud();save()}
$('rc').addEventListener('click',e=>{const r=$('rc').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,b=byId(roomB);
 if(rcDragged){rcDragged=false;return}
 {const pa=panelAt(x,y);if(pa&&pa.k!==RVIEW){cancelPreview();RVIEW=pa.k;if(roomTab==='b'&&(pa.k==='stube'||pa.k==='kueche'))roomTab='e';else if(roomTab==='e'&&pa.k==='kammer')roomTab='b';renderRoomSide();return}}
 let best=null,bd=1e9;for(const h of RHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;best=h}}if(best&&bd<60){openCard(best.p);return}
 if(b&&DB(b).kind==='house'){let bb=null,d3=1e9;for(const h of BHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<d3){d3=d;bb=h}}if(bb&&d3<90)bedCard(b.beds.indexOf(bb.bd))}});

// Modal
function modal(h){$('mC').innerHTML=h;$('modal').hidden=false}
$('mC').addEventListener('click',e=>{if(e.target.closest('[data-close]'))$('modal').hidden=true;if(e.target.closest('[data-colall]')){let amt=0,n=0;for(const b of S.b){const v=Math.round((b.pend||0)*10)/10;if(v>=.1){amt+=v;n++;b.pend=0}}amt=Math.round(amt*10)/10;S.pts+=amt;const r=$('hPts').getBoundingClientRect();for(let i=0;i<Math.min(14,4+amt/8|0);i++)parts.push({k:1,x:innerWidth/2+(rnd()-.5)*120,y:innerHeight/2+(rnd()-.5)*60,tx:r.left+6,ty:r.top+r.height/2,l:-i*.05,ml:.9});toast(`+${fmtP(amt)} Punkte aus ${n} ${n===1?'Kasse':'Kassen'} eingesammelt`);updHud();save();moneyModal()}});
function intro(){modal(`<h1>Frostwald</h1><div class="row" style="margin-top:0"><button class="btn" data-close>Zurück ins Dorf</button></div>
 <h3>Einstellungen</h3>
 <div class="row" style="align-items:center"><b style="min-width:6em">Sprache</b><button class="btn ${LANG==='de'?'':'light'}" data-lang="de">Deutsch</button><button class="btn ${LANG==='en'?'':'light'}" data-lang="en">English</button></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Spielstand</b><button class="btn light" data-expf>Exportieren</button><button class="btn light" data-impf>Importieren</button><button class="btn light" data-newg>Neues Spiel</button></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Sicherung</b><button class="btn light" data-bkrem>${lsGet('fw_bkoff')?'Erinnerung aus':'Erinnerung jede Woche'}</button><span class="lt" id="persTxt"></span></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Version</b><span>${FWVER}</span></div>
 ${typeof lbRow==='function'?lbRow():''}
 ${(()=>{const W=curW(),yw=yWeek(W),left=13-(yw%13);return`<div class="row" style="align-items:center"><b style="min-width:6em">Kalender</b><span>${dateTxt(doyOf(gNow()))} · ${SEASONS[SEA]}, noch ${left} ${left===1?'Woche':'Wochen'} · Woche ${W-(S.week0!=null?S.week0:W)+1} im Spiel (Jahr ${yearOf(W)-yearOf(S.week0!=null?S.week0:W)+1})</span></div>`})()}
 ${(()=>{const pi=playInfo(),d=new Date(pi.st);return`<div class="row" style="align-items:center"><b style="min-width:6em">Spielzeit</b><span>${fmt(Math.round(pi.h*10)/10)} Stunden gespielt · Dorf gegründet am ${d.toLocaleDateString(LANG==='en'?'en-GB':'de-DE')}</span></div>`})()}
 ${typeof tutMenuHtml==='function'?tutMenuHtml():''}
 <h3>Kurzanleitung</h3>
 <p>Ein Dorf um 1900: ein kleiner Hof in einer Lichtung, ringsum Wald, Berge und ein Fluss. Mit <b>Punkten</b> rodest du Wald, baust Häuser, Gewerbe, Treffpunkte, Brücken und Wege und richtest alles ein.</p>
 <p><b>Zeit:</b> 1 echter Tag sind 2 Spielwochen, ein Jahr hat 52 Wochen und vier Jahreszeiten. Mit 16 dürfen Jugendliche einen Tag pro Woche arbeiten, mit 18 sind sie volljährig. Paare bekommen Kinder (mit Mutterschutz), Leute werden krank und alt.</p>
 <p><b>Ausbildung:</b> Mühle, Schmiede, Brauerei, Apotheke und Post arbeiten ohne Ausbildung nur mit halber Kraft, die Arztpraxis gar nicht. Ausbilden kann die Schule, das dauert Wochen. Schneller: Im Gewerbe unter Leute eine Anzeige aufgeben. Der Beruf kommt auf die Liste unter Leute → Warteliste, wer als Nächstes zuzieht, bringt ihn oft mit und fängt gleich an. Die Reihenfolge legst du dort fest.</p>
 <p><b>Rangliste:</b> Wer mag, macht bei der Rangliste mit (Knopf „Ranking“): Einwohner aller eigenen Dörfer zusammen. Über „Besuchen“ kannst du die Dörfer der anderen ansehen, mit Leuten und Innenräumen. Beim Besuch wird nichts gespeichert und nichts gebaut, „Nach Hause“ bringt dich zurück.</p>
 <p><b>Treffpunkte:</b> Treffpunkte haben eine feste Zahl Plätze. Abends kommen und gehen die Leute, jeder bleibt ein bis zwei Stunden. Ist es voll, warten ein paar vor der Tür, die anderen kommen später oder bleiben zu Hause. Die Kirche hält sonntags mehrere Gottesdienste, wenn einer nicht reicht. Der Dorfplatz fasst mehr, wenn du ihn vergrößerst. Wer bei einem Fest keinen Platz findet, feiert im Sommer auf den Wegen und in den Gärten ringsum, sonst drinnen in Gasthaus und Tanzsaal.</p>
 <p><b>Freunde:</b> Nachbarn, Kollegen, Kinder aus einer Gruppe und Leute aus einem Verein freunden sich mit der Zeit an. Freunde gehen abends zusammen aus, machen Spaziergänge, Kinder besuchen sich zum Spielen. Ab und zu gibt jemand ein Fest für den Freundeskreis, dann stehen auch draußen vor dem Haus Gäste. Nach einem Dorffest wird bei Alleinstehenden oft noch weitergefeiert.</p>
 <p><b>Schäferei:</b> An manchen Tagen zieht der Schäfer mit der Herde durch die Wälder in der Nähe. Hütehunde (bis zu drei) bringen je +5 % Leistung. Ab zwei Hunden bleibt die Herde im Frühling und Sommer auch mal über Nacht draußen.</p>
 <p><b>Feuer:</b> Selten bricht ein Brand aus, sehr selten greift er auf ein Nachbarhaus über. Abgebrannte Häuser und Gewerbe bleiben als Ruine stehen und lassen sich gegen Punkte wieder aufbauen. Bis dahin kommen die Bewohner bei anderen unter, Angestellte bleiben eingetragen und warten. Eine freiwillige Feuerwehr (Feuerwehrhaus) löscht manchmal rechtzeitig und mindert sonst den Schaden, umso mehr mit mehr Mitgliedern und besserer Ausrüstung.</p>
 <p><b>Flusshafen:</b> Steht direkt am Fluss. Die Schiffer fahren mit eigenen Booten flussab zum Meer und verkaufen dort Waren der Gewerbe ringsum: bis 10 Felder entfernt bringen diese bis zu 20 % mehr, je mehr Boote fahren und je besser die Wege sind. Im Winter ist der Fluss zu.</p>
 <p><b>Wohnen:</b> Ein neues Haus steht erst leer. Im Haus legst du fest, ob ein Single oder eine Familie (3 bis 4 Leute) gesucht wird. Ins erste selbst gebaute Haus zieht sofort jemand ein, ins zweite und dritte nach wenigen Tagen. Danach dauert es Tage bis Wochen, in einem zufriedenen Dorf kürzer. Freie Plätze in bewohnten Wohnungen bleiben frei. Unter Leute → Gemeinde → Leerstand siehst du alle leeren Wohnungen und Gewerbe mit freien Stellen. Fachwerkhaus und geteiltes Gutshaus haben zwei Wohnungen. Familien können sich auf die Warteliste für ein größeres oder kleineres Zuhause setzen lassen. Tippe oben auf die Punkte für eine Übersicht über Einnahmen und Kosten.</p>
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
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();const w=s2w(e.clientX,e.clientY);zoom=clamp(zoom*Math.exp(-e.deltaY*.0015),.42,4.5);cam.x=w[0]-(e.clientX-W/2)/zoom;cam.y=w[1]-(e.clientY-H/2)/zoom;clampCam()},{passive:false});
function tap(sx,sy){if(typeof tutTap==='function'&&tutTap(sx,sy))return;
 if(panel==='weg'&&segPart&&selSeg){const[tx,ty]=w2t(...s2w(sx,sy)),i=ix(tx,ty);if(inMap(tx,ty)&&ROAD[i]){if(ROAD[i]!==ROAD[selSeg[0]]){toast('Nur Felder mit gleichem Ausbau.');return}if(selSeg.includes(i)){if(selSeg.length>1)selSeg=selSeg.filter(x=>x!==i)}else selSeg=[...selSeg,i];wegPanel();return}}
 if(mode==='place'){const[tx,ty]=w2t(...s2w(sx,sy)),d=DB(ghost);ghost.x=clamp(tx-Math.floor(d.w/2),GX0,GX0+GW-d.w);ghost.y=clamp(ty-Math.floor(d.h/2),GY0,GY0+GH-d.h);evalGhost();return}
 if(mode==='bridge'){bridgeTap(sx,sy);return}if(mode==='roden'){landAt(sx,sy);return}if(mode==='yard'){if(YPL&&YPL.fence){fenceTap(sx,sy);return}if(YPL&&YPL.t){yardTap(sx,sy);return}quitMode()}if(mode==='hsitz'){hsTap(sx,sy);return}if(mode==='hdprev')return;
 if(!mode){for(const h of SIGNHIT)if(Math.hypot(sx-h.x,sy-h.y)<h.r){signModal(h.vid);return}}
 if(mode==='plaza'){const[x,y]=w2t(...s2w(sx,sy)),b=byId(roomB);if(b&&plazaCanAdd(b,x,y)){if(!pay(plazaExtCost(b)))return;occupy(b,false);b.ext.push([x,y]);occupy(b,true);rebuildNet();const c=W2(x+.5,y+.5);puff(c[0],c[1],8);showBar(`<b>Dorfplatz vergrößern:</b> Tippe gelbe Felder an. ${plazaExtCost(b)} Punkte pro Feld. Platz für ${plazaCap()} Leute.`,false,null);$('mOK').hidden=true;save()}else toast('Nur freie Felder direkt am Platz.');return}
 for(const B of BUBBLES)if(B.k==='coin'&&Math.abs(sx-B.x)<B.w/2+8&&sy>B.y-22&&sy<B.y+18){collect(B.b,B.x,B.y);return}
 let bp=null,bd=1e9;for(const h of PHIT){if(Math.abs(sx-h.x)<12*zoom+6&&sy<h.y+6&&sy>h.y-36*zoom){const d=Math.abs(sx-h.x)+Math.abs(sy-(h.y-18*zoom));if(d<bd){bd=d;bp=h.p}}}
 if(bp){openCard(bp);return}
 let best=null,bk=-1;for(const b of S.b){const d=DB(b),sp=w2s(...bCenter(b)),hw=(d.w+d.h)/2*HW*zoom*.85,top=(d.kind==='deco'?40:50+22*Math.max(d.w,d.h))*zoom;
  if(Math.abs(sx-sp[0])<hw&&sy>sp[1]-top&&sy<sp[1]+(d.w+d.h)/2*HH*zoom&&bKey(b)>bk){bk=bKey(b);best=b}}
 if(best){if(best.burn){closeCard();roomB=best.id;openPanel('bld')}else if(!built(best))toast(`${DB(best).n} wird noch gebaut.`);else{closeCard();openRoom(best)}return}
 const[tx,ty]=w2t(...s2w(sx,sy));if(inMap(tx,ty)&&ROAD[ix(tx,ty)]){segTap=ix(tx,ty);selSeg=segment(segTap);segPart=false;panel='weg';railOn(null);$('panel').hidden=false;wegPanel();return}
 if(cardP)closeCard();else if(panel)closePanel()}
