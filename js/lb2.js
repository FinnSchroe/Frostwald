function lbRestoreModal(){modal(`<h1>Dörfer wiederherstellen</h1><p>Holt deine Dörfer vom Server auf dieses Gerät. Tippe ins Passwortfeld, dann schlägt das Handy den gespeicherten Zugang vor. Oder füge den Code ein.</p>
 <form id="lbRsF" autocomplete="on"><p><input name="username" autocomplete="username" placeholder="${tr('Benutzername')}" style="font:inherit;font-size:15px;padding:8px 10px;border-radius:10px;border:2px solid #2b2238;width:100%;box-sizing:border-box"></p><p><input id="lbRsP" name="password" type="password" autocomplete="current-password" placeholder="${tr('Passwort oder Code')}" style="font:inherit;font-size:15px;padding:8px 10px;border-radius:10px;border:2px solid #2b2238;width:100%;box-sizing:border-box"></p>
 <p id="lbRsE" style="color:var(--acc);min-height:1.2em;margin:0"></p><div class="row"><button class="btn" type="submit">Wiederherstellen</button><button class="btn light" type="button" data-close>Abbrechen</button></div></form>
 <p class="lt">Achtung: Die Dörfer auf diesem Gerät werden dabei ersetzt. Exportiere sie vorher, wenn du sie behalten willst.</p>`);
 if(window.PasswordCredential&&navigator.credentials)navigator.credentials.get({password:true,mediation:'optional'}).then(cr=>{if(cr&&cr.password&&$('lbRsP')){$('lbRsP').value=cr.password}}).catch(()=>{});
 $('lbRsF').addEventListener('submit',e=>{e.preventDefault();lbRestore(($('lbRsP')||{}).value)})}
async function lbRestore(code){const E=$('lbRsE'),say=t=>{if(E)E.textContent=tr(t)};code=(code||'').trim();const m=/^([0-9a-f-]{36})\.([0-9a-f]{16,})$/i.exec(code);if(!m){say('Der Code stimmt nicht.');return}return lbRestoreIds(m[1],m[2],say)}
async function lbRestoreIds(id,sec,say){if(!lbOn()){say('Die Rangliste ist noch nicht eingerichtet.');return}
 say('Lädt…');try{const B=await lbRpc('fw_board',{}),me=Array.isArray(B)&&B.find(r=>r.id===id);if(!me){say('Zu diesem Code gibt es keine Dörfer auf dem Server.');return}
  const ok=await lbRpc('fw_submit',{p_id:id,p_secret:sec,p_name:me.name,p_pop:me.pop,p_villages:me.villages,p_vnames:me.vnames||'',p_save:null,p_ver:FWVER});if(!ok){say('Der Code stimmt nicht.');return}
  let srvAt=null;try{const B2=await lbRpc('fw_board',{}),m2=Array.isArray(B2)&&B2.find(r=>r.id===id);if(m2)srvAt=m2.updated_at}catch(er){}
  const txt=await lbUnpack(await lbRpc('fw_save',{p_id:id})),vs=txt?JSON.parse(txt):null;if(!Array.isArray(vs)||!vs.length){say('Von diesem Dorf gibt es noch keinen Spielstand.');return}
  cfAsk(tr('Dörfer auf diesem Gerät ersetzen?')+'<br><b>'+vs.map(v=>esc(v.name)).join(', ')+'</b>',()=>{window.NOSAVE=true;try{for(const v of villages())localStorage.removeItem(vKey(v.id));localStorage.removeItem(KEY)}catch(er){}
   const ms={vs:[],cur:vs.some(v=>v.id===0)?0:vs[0].id,nid:Math.max(...vs.map(v=>v.id))+1,lastReg:-9999,lastCup:-9999,vnR:1};
   for(const v of vs){let s2=v.s;try{const o=JSON.parse(v.s);o.noWelcome=1;s2=JSON.stringify(o);ms.vs.push({id:v.id,name:o.vname||v.name,pop:(o.p||[]).length,max:o.max||MAXPOPN})}catch(er){ms.vs.push({id:v.id,name:v.name,pop:v.pop||0,max:MAXPOPN})}try{localStorage.setItem(vKey(v.id),s2)}catch(er){}}
   localStorage.setItem(MKEY,JSON.stringify(ms));lbSet({id,secret:sec,name:me.name,joined:true,saveAt:Date.now(),at:Date.now(),srvAt});localStorage.setItem('fw_lbask','1');localStorage.setItem(KEY+'i','1');location.reload()})}
 catch(er){say('Gerade keine Verbindung. Später noch einmal versuchen.')}}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);
 if(G('[data-lbcopy]')){const code=lbCode(lbCfg());(navigator.clipboard?navigator.clipboard.writeText(code):Promise.reject()).then(()=>toast(tr('Code kopiert.')),()=>{const i=$('lbPwP');if(i){i.type='text';i.removeAttribute('readonly');i.select()}toast(tr('Bitte den Code markieren und kopieren.'))});return}
 if(G('[data-lbsave]')){lbPwModal(false);return}if(G('[data-lbrestore]')){lbRestoreModal();return}});
try{if(/[?&]fwpw=1/.test(location.search)){history.replaceState(null,'',location.pathname);setTimeout(()=>toast(tr('Wenn das Handy gefragt hat: Zugang gespeichert.')),1500)}}catch(e){}
// Einmaliger Hinweis für alle, die schon spielen: Neu ist die Sicherung über die Rangliste
setInterval(()=>{try{if(localStorage.getItem('fw_pwinfo')||window.NOSAVE||window.VISIT||window.TUT||!localStorage.getItem(KEY+'i')||!$('modal').hidden||!$('room').hidden||mode)return;
 const c=lbCfg();if(!(c&&c.joined)&&!localStorage.getItem('fw_lbask'))return;localStorage.setItem('fw_pwinfo','1');
 if(c&&c.joined){modal(`<h1>Neu: Dörfer sichern</h1><p>Deine Dörfer liegen schon auf dem Server. Jetzt kannst du sie auch zurückholen, etwa auf einem neuen Handy oder nachdem der Browser seine Daten gelöscht hat. Dafür speicherst du einmal den Zugang im Passwortmanager deines Handys.</p><div class="row"><button class="btn" data-lbsave>Jetzt sichern</button><button class="btn light" data-close>Später</button></div><p class="lt">Später geht es über „Ranking“ → „Dörfer sichern“.</p>`)}
 else modal(`<h1>Neu: Dörfer sichern</h1><p>Wer bei der Rangliste mitmacht, kann seine Dörfer jetzt auf dem Server sichern und auf einem neuen Handy wiederherstellen, auch wenn der Browser seine Daten gelöscht hat.</p><div class="row"><button class="btn" data-lbjoin>Mitmachen</button><button class="btn light" data-close>Nein danke</button></div><p class="lt">Mitmachen geht jederzeit über den Knopf „Ranking“.</p>`)}catch(e){}},5000);

// Zwei Geräte mit demselben Zugang: das zuletzt aktive gewinnt nicht einfach, sondern das ältere fragt nach
let LBCF=false;
function lbConflictModal(){if(LBCF||!$('modal').hidden||window.TUT)return;LBCF=true;const c=lbCfg()||{};
 modal(`<h1>Anderes Gerät</h1><p>Dein Ranglisten-Zugang wurde auf einem anderen Gerät benutzt (Stand ${lbWhen(c.conflict)}). Damit sich die Spielstände nicht gegenseitig überschreiben, lädt dieses Gerät gerade nichts hoch.</p>
 <div class="row"><button class="btn" data-lbpull>Dörfer vom Server holen</button><button class="btn light" data-lbtake>Mit diesem Gerät weiterspielen</button></div>
 <p class="lt">„Vom Server holen“ ersetzt die Dörfer hier durch den Stand vom anderen Gerät. „Mit diesem Gerät weiterspielen“ lädt den Stand von hier hoch, der Stand vom anderen Gerät wird dann auf dem Server überschrieben.</p><p id="lbRsE" style="color:var(--acc);min-height:1.2em;margin:0"></p>`)}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);
 if(G('[data-lbtake]')){const c=lbCfg();if(c){c.conflict=null;c.srvAt=null;lbSet(c)}LBCF=false;$('modal').hidden=true;LBNEXT=0;lbSync(true);toast(tr('Dieses Gerät lädt wieder hoch.'));return}
 if(G('[data-lbpull]')){const c=lbCfg();if(!c)return;const E=$('lbRsE');lbRestoreIds(c.id,c.secret,t=>{if(E)E.textContent=tr(t)});return}});
setInterval(()=>{try{const c=lbCfg();if(c&&c.joined&&c.conflict&&!window.NOSAVE)lbConflictModal()}catch(e){}},20000);
