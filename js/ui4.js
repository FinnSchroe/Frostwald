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
function intro(){modal(`<h1>Frostwald</h1>
 <h3>Einstellungen</h3>
 <div class="row" style="align-items:center"><b style="min-width:6em">Sprache</b><button class="btn ${LANG==='de'?'':'light'}" data-lang="de">Deutsch</button><button class="btn ${LANG==='en'?'':'light'}" data-lang="en">English</button></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Spielstand</b><button class="btn light" data-expf>Exportieren</button><button class="btn light" data-impf>Importieren</button><button class="btn light" data-newg>Neues Spiel</button></div>
 <div class="row" style="align-items:center"><b style="min-width:6em">Version</b><span>${FWVER}</span></div>
 ${(()=>{const W=curW(),yw=yWeek(W),left=13-(yw%13);return`<div class="row" style="align-items:center"><b style="min-width:6em">Kalender</b><span>${dateTxt(doyOf(gNow()))} · ${SEASONS[SEA]}, noch ${left} ${left===1?'Woche':'Wochen'} · Woche ${W+1} im Spiel (Jahr ${Math.floor(W/52)+1})</span></div>`})()}
 ${(()=>{const pi=playInfo(),d=new Date(pi.st);return`<div class="row" style="align-items:center"><b style="min-width:6em">Spielzeit</b><span>${fmt(Math.round(pi.h*10)/10)} Stunden gespielt · Dorf gegründet am ${d.toLocaleDateString(LANG==='en'?'en-GB':'de-DE')}</span></div>`})()}
 ${typeof tutMenuHtml==='function'?tutMenuHtml():''}
 <h3>Kurzanleitung</h3>
 <p>Ein Dorf um 1900: ein kleiner Hof in einer Lichtung, ringsum Wald, Berge und ein Fluss. Mit <b>Punkten</b> rodest du Wald, baust Häuser, Gewerbe, Treffpunkte, Brücken und Wege und richtest alles ein.</p>
 <p><b>Zeit:</b> 1 echter Tag sind 2 Spielwochen, ein Jahr hat 52 Wochen und vier Jahreszeiten. Mit 16 dürfen Jugendliche einen Tag pro Woche arbeiten, mit 18 sind sie volljährig. Paare bekommen Kinder (mit Mutterschutz), Leute werden krank und alt.</p>
 <p><b>Wohnen:</b> Ein neues Haus steht erst leer. Im Haus legst du fest, ob ein Single oder eine Familie (3 bis 4 Leute) gesucht wird; nach ein bis drei Wochen kommt jemand. Freie Plätze in bewohnten Wohnungen bleiben frei. Unter Leute → Gemeinde → Leerstand siehst du alle leeren Wohnungen und Gewerbe mit freien Stellen. Fachwerkhaus und geteiltes Gutshaus haben zwei Wohnungen. Familien können sich auf die Warteliste für ein größeres oder kleineres Zuhause setzen lassen. Tippe oben auf die Punkte für eine Übersicht über Einnahmen und Kosten.</p>
 <p><b>Bauen:</b> Gebäude wählen und an eine freie Stelle ziehen. Bäume vorher roden (antippen). Ein Pfad entsteht von selbst. Wege antippen, um sie auszubauen. Mehr Land gibt es unter Bauen → Sonstiges.</p>
 <p><b>Arbeit:</b> Tagsüber wird gearbeitet, nach Feierabend um 17 Uhr kommt der Tageslohn in die Kasse der Arbeitsstelle. Dort holst du ihn ab. Ein Teil kann für den Markttag zurückgelegt werden. Jede Person hat feste Wochentage. Kleine Kinder brauchen immer jemanden aus der Familie zu Hause. Gewerbe brauchen eine Mindestbelegschaft, sonst schließen sie nach einigen Wochen.</p>
 <p><b>Glück:</b> Drei Arbeitstage verträgt jede und jeder. Traumberuf, Ausbildung, Einrichtung im Lieblingsstil, gute Betten, Familie und Freunde bringen bis zu zwei Tage mehr. Den sechsten gibt es nur mit Festen, und er verfliegt wieder. Je größer das Dorf, desto teurer wird alles. Leute auf der Karte oder im Haus kannst du antippen.</p>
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
  const gn=gNow();for(const[id,s]of Object.entries(d.villages)){let s2=s;try{const o=JSON.parse(s);o.simGh=gn;o.noWelcome=1;s2=JSON.stringify(o)}catch(_){}localStorage.setItem(vKey(+id),s2)}localStorage.setItem(MKEY,JSON.stringify(d.meta));localStorage.setItem(KEY+'i','1');if(d.lang)localStorage.setItem('frostwald_lang',d.lang)}catch(e){window.NOSAVE=false;toast('Import fehlgeschlagen: zu wenig Speicher?');return}
 location.reload()}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);const l1=G('[data-lang1]');if(l1){const l=l1.dataset.lang1;if(l!==LANG){save();setLang(l)}else{try{localStorage.setItem('frostwald_lang',l)}catch(_){}intro()}return}const lg=G('[data-lang]');if(lg){if(lg.dataset.lang!==LANG){save();setLang(lg.dataset.lang)}return}
 if(G('[data-expf]')){exportModal();return}if(G('[data-impf]')){importModal();return}if(G('[data-expsave]')){doExportFile();return}if(G('[data-expcopy]')){doExportCopy();return}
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
 if(mode==='bridge'){bridgeTap(sx,sy);return}if(mode==='roden'){landAt(sx,sy);return}if(mode==='yard'){if(YPL&&YPL.t){yardTap(sx,sy);return}quitMode()}if(mode==='hsitz'){hsTap(sx,sy);return}if(mode==='hdprev')return;
 if(!mode){for(const h of SIGNHIT)if(Math.hypot(sx-h.x,sy-h.y)<h.r){signModal(h.vid);return}}
 if(mode==='plaza'){const[x,y]=w2t(...s2w(sx,sy)),b=byId(roomB);if(b&&plazaCanAdd(b,x,y)){if(!pay(plazaExtCost(b)))return;occupy(b,false);b.ext.push([x,y]);occupy(b,true);rebuildNet();const c=W2(x+.5,y+.5);puff(c[0],c[1],8);showBar(`<b>Dorfplatz vergrößern:</b> Tippe gelbe Felder an. ${plazaExtCost(b)} Punkte pro Feld. Platz für ${plazaCap()} Leute.`,false,null);$('mOK').hidden=true;save()}else toast('Nur freie Felder direkt am Platz.');return}
 for(const B of BUBBLES)if(B.k==='coin'&&Math.abs(sx-B.x)<B.w/2+8&&sy>B.y-22&&sy<B.y+18){collect(B.b,B.x,B.y);return}
 let bp=null,bd=1e9;for(const h of PHIT){if(Math.abs(sx-h.x)<12*zoom+6&&sy<h.y+6&&sy>h.y-36*zoom){const d=Math.abs(sx-h.x)+Math.abs(sy-(h.y-18*zoom));if(d<bd){bd=d;bp=h.p}}}
 if(bp){openCard(bp);return}
 let best=null,bk=-1;for(const b of S.b){const d=DB(b),sp=w2s(...bCenter(b)),hw=(d.w+d.h)/2*HW*zoom*.85,top=(d.kind==='deco'?40:50+22*Math.max(d.w,d.h))*zoom;
  if(Math.abs(sx-sp[0])<hw&&sy>sp[1]-top&&sy<sp[1]+(d.w+d.h)/2*HH*zoom&&bKey(b)>bk){bk=bKey(b);best=b}}
 if(best){if(!built(best))toast(`${DB(best).n} wird noch gebaut.`);else{closeCard();openRoom(best)}return}
 const[tx,ty]=w2t(...s2w(sx,sy));if(inMap(tx,ty)&&ROAD[ix(tx,ty)]){segTap=ix(tx,ty);selSeg=segment(segTap);segPart=false;panel='weg';railOn(null);$('panel').hidden=false;wegPanel();return}
 if(cardP)closeCard();else if(panel)closePanel()}

// Querformat-Hinweis
let rotOK=false;try{rotOK=!!sessionStorage.getItem('fwrot')}catch(e){}
function rotCheck(){$('rot').hidden=rotOK||innerWidth>=innerHeight}
addEventListener('resize',rotCheck);$('rotX').onclick=()=>{rotOK=true;try{sessionStorage.setItem('fwrot','1')}catch(e){}rotCheck()};rotCheck();
function centerCam(){const b=S.b.find(x=>x.type==='bauernhaus')||S.b[0];const c=b?bCenter(b):W2(START[0],START[1]);cam.x=c[0]-40;cam.y=c[1]-30}

// Start
const ld=load();let first=!ld;if(first)newGame();updSeason();if(ld==='mig')setTimeout(()=>modal(`<h1>Neue Version</h1><p>Dein Dorf ist übernommen. Neu sind Jahreszeiten, Betten, Kinder, die erwachsen werden, Geburten, Krankheit und Ärzte, Ausbildung, Koppeln mit Tieren, Ausstattung für Gewerbe, Möbel zum Verschieben, ein größerer Dorfplatz und mehr Land zum Erschließen.</p><p>Die Zeit läuft jetzt doppelt so schnell: <b>1 echter Tag sind 2 Spielwochen</b>. Arbeitstage stellst du jetzt pro Wochentag ein.</p><div class="row"><button class="btn" data-close>Ins Dorf</button></div>`),400);
{const g0=gNow(),old=S.simGh,pb=S.b.reduce((s,b)=>s+(b.pend||0),0),nb=S.news.length?S.news[0].g:0;advance(g0);
 const elp=g0-old;if(S.noWelcome){delete S.noWelcome}else if(!first&&elp>1){const gain=S.b.reduce((s,b)=>s+(b.pend||0),0)-pb,full=S.b.some(b=>DB(b).kind==='work'&&b.pend>=cap(b)),nw=S.news.filter(n=>n.g>nb).slice(0,6);
  modal(`<h1>Willkommen zurück</h1><p>Seit deinem letzten Besuch sind <b>${fmt(elp/24)} Spieltage</b> vergangen.</p>
   <p>${gain>=1?`Deine Leute haben <b>${Math.floor(gain)} Punkte</b> erarbeitet. Sie liegen in den Kassen der Arbeitsstellen bereit.`:'In der Zwischenzeit wurde kaum gearbeitet.'}${full?' Mindestens eine Kasse ist voll.':''}</p>
   ${nw.length?'<p><b>Was passiert ist:</b></p>'+nw.map(n=>`<div class="news">${esc(n.s)}</div>`).join(''):''}<div class="row"><button class="btn" data-close>Ins Dorf</button></div>`)}}
let seen=false,hasLang=true;try{seen=!!localStorage.getItem(KEY+'i');hasLang=!!localStorage.getItem('frostwald_lang')}catch(e){}
if(!hasLang)modal(`<h1>Frostwald</h1><p>Sprache wählen · Choose your language</p><div class="row"><button class="btn" data-lang1="de">Deutsch</button><button class="btn" data-lang1="en">English</button></div><p style="font-size:13px;opacity:.7">Später änderbar im Menü · You can change this later in the menu.</p>`);else if(!seen)intro();
centerCam();updHud();save();
let last=performance.now(),hudT=0,saveT=5,sideT=1,skip=0;
function frame(ms){const dt=Math.min(.1,(ms-last)/1000);last=ms;FDT=dt;const t=ms/1000,g=gNow();
 advance(g);updSeason();
 for(const b of S.b)if(!b.ann&&built(b)){b.ann=1;if(DB(b).kind==='house'&&!b.moved){b.moved=true;moveInFamily(b);save()}else if(b.dur&&DB(b).kind!=='deco'){toast(`${DB(b).n} ist fertig!`);if(b.dur>10000)press(`Neu im Dorf: ${DB(b).n}`,DB(b).d)}}
 updAgents(dt,g);updTraffic(dt);updDeer(dt);updParts(dt);
 if(roomB&&!$('room').hidden){const r=$('rc').getBoundingClientRect(),c=$('rc');if(c.width!==Math.round(r.width*DPR)){c.width=Math.round(r.width*DPR);c.height=Math.round(r.height*DPR)}const x=c.getContext('2d');x.setTransform(DPR,0,0,DPR,0,0);const b=byId(roomB);if(b)drawRooms(x,r.width,r.height,b,t,roomTab==='b'&&DB(b).kind==='house'?'kammer':'');
  sideT-=dt;if(sideT<0){sideT=1;const pe=$('rPend');if(b&&pe){pe.textContent=fmtP(b.pend||0);const wi=$('rWip');if(wi)wi.textContent=fmtP(b.wip||0);$('rBar').style.width=(b.pend||0)/cap(b)*100+'%'}}}
 else if(zoom>=.7||(skip=1-skip))render(t);
 hudT-=dt;if(hudT<0){hudT=.5;updHud()}saveT-=dt;if(saveT<0){saveT=5;save()}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
