// ===================== Rangliste: freiwillig, über Supabase (kostenlos), funktioniert auch offline =====================
// Project URL und anon/publishable key aus Supabase → Project Settings → API hier eintragen:
let LB_URL='https://xuzolrzxvyavcfozqncv.supabase.co',LB_KEY='sb_publishable_4N6UchkQxcaDaXKkP1NjTw_7n3jnKes';
try{LB_URL=localStorage.getItem('fw_lburl')||LB_URL;LB_KEY=localStorage.getItem('fw_lbkey')||LB_KEY}catch(e){}
const lbOn=()=>!!(LB_URL&&LB_KEY);
function lbCfg(){try{return JSON.parse(localStorage.getItem('fw_lb')||'null')}catch(e){return null}}
function lbSet(c){try{localStorage.setItem('fw_lb',JSON.stringify(c))}catch(e){}}
function lbRand(n){const a=new Uint8Array(n);(crypto&&crypto.getRandomValues?crypto.getRandomValues(a):a.forEach((v,i)=>a[i]=Math.random()*256|0));return[...a].map(v=>v.toString(16).padStart(2,'0')).join('')}
function lbUuid(){if(crypto&&crypto.randomUUID)return crypto.randomUUID();const h=lbRand(16);return`${h.slice(0,8)}-${h.slice(8,12)}-4${h.slice(13,16)}-a${h.slice(17,20)}-${h.slice(20,32)}`}
// Sperrliste: grobe Schimpfwörter und Hassbegriffe, auch mit Ziffern statt Buchstaben
const LB_BAD=['fick','fuck','fotze','wichs','arschloch','hurensohn','hure','nutte','schlampe','bitch','cunt','shit','scheiss','scheiß','penis','vagina','porno','porn','nazi','hitler','sieg heil','heil hitler','auschwitz','nigg','neger','kanake','schwuchtel','faggot','spast','missgeburt','vergas','judensau','kinderf','pedo','pädo','rape','vergewalt','kkk','isis','terror'];
function lbBadName(s){const n=s.toLowerCase().replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/@/g,'a').replace(/\$/g,'s').replace(/[^a-zäöüß ]/g,'');const m=n.replace(/ /g,'');return LB_BAD.some(w=>n.includes(w)||m.includes(w.replace(/ /g,'')))}
function lbCheckName(s){s=(s||'').trim().replace(/\s+/g,' ');if(s.length<2)return[null,'Der Name braucht mindestens 2 Zeichen.'];if(s.length>24)return[null,'Höchstens 24 Zeichen.'];if(lbBadName(s))return[null,'Bitte einen anderen Namen wählen.'];return[s,null]}
async function lbRpc(fn,body){const h={'Content-Type':'application/json',apikey:LB_KEY};if(!/^sb_/.test(LB_KEY))h.Authorization='Bearer '+LB_KEY;
 const ac=typeof AbortController!=='undefined'?new AbortController():null,tm=setTimeout(()=>{try{ac&&ac.abort()}catch(e){}},9000);
 try{const r=await fetch(`${LB_URL.replace(/\/$/,'')}/rest/v1/rpc/${fn}`,{method:'POST',headers:h,body:JSON.stringify(body||{}),cache:'no-store',signal:ac?ac.signal:undefined});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(tm)}}
const lbPop=()=>{try{if(!window.NOSAVE)metaTouch()}catch(e){}const vs=villages();return{pop:vs.reduce((s,v)=>s+(v.pop||0),0),n:vs.length,names:vs.map(v=>v.name||'Dorf').join(', ').slice(0,300)}};
// Spielstände zum Besuchen: alle eigenen Dörfer, gepackt (etwa 10 bis 20 KB je Dorf), höchstens alle 30 Minuten
function lbB64(buf){const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
async function lbPack(str){try{if(typeof CompressionStream!=='undefined'){const st=new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));return'gz:'+lbB64(await new Response(st).arrayBuffer())}}catch(e){}return'js:'+str}
async function lbUnpack(s){if(!s)return null;if(s.startsWith('js:'))return s.slice(3);if(!s.startsWith('gz:'))return null;const bin=atob(s.slice(3)),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const st=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(st).text()}
async function lbSaves(){try{if(!window.NOSAVE)save()}catch(e){}const vs=villages().slice().sort((a,b)=>(b.pop||0)-(a.pop||0)).slice(0,6),out=[];
 for(const v of vs){const s=localStorage.getItem(vKey(v.id))||(v.id===0?localStorage.getItem(KEY):null);if(s)out.push({id:v.id,name:v.name||'Dorf',pop:v.pop||0,s})}return out.length?lbPack(JSON.stringify(out)):null}
let LBBUSY=false,LBNEXT=0;
async function lbSync(force){if(window.NOSAVE||window.VISIT)return;const c=lbCfg();if(!c||!c.joined||!lbOn()||LBBUSY)return;if(navigator.onLine===false)return;const now=Date.now();if(!force&&now<LBNEXT)return;
 const P=lbPop(),key=c.name+'|'+P.pop+'|'+P.n+'|'+P.names,dueS=force||!c.saveAt||now-c.saveAt>30*60e3;if(!force&&key===c.last&&!dueS&&now-(c.at||0)<6*3600e3){LBNEXT=now+5*60e3;return}
 LBBUSY=true;try{if(c.conflict){LBNEXT=now+10*60e3;return}
  // Wurde der Zugang inzwischen auf einem anderen Gerät benutzt? Dann nichts überschreiben, sondern fragen.
  const meOf=B=>Array.isArray(B)&&B.find(r=>r.id===c.id);if(c.srvAt){const me=meOf(await lbRpc('fw_board',{}));if(me&&me.updated_at!==c.srvAt){const c3=lbCfg()||c;c3.conflict=me.updated_at;lbSet(c3);LBNEXT=now+10*60e3;lbConflictModal();return}}
  let sv=null;if(dueS)try{sv=await lbSaves()}catch(e){sv=null}
  const ok=await lbRpc('fw_submit',{p_id:c.id,p_secret:c.secret,p_name:c.name,p_pop:P.pop,p_villages:P.n,p_vnames:P.names,p_save:sv,p_ver:FWVER});const c2=lbCfg()||c;if(ok){c2.last=key;c2.at=now;if(sv)c2.saveAt=now;c2.err=null;try{const me2=meOf(await lbRpc('fw_board',{}));if(me2)c2.srvAt=me2.updated_at}catch(e){}}else c2.err='abgelehnt';lbSet(c2);LBNEXT=now+10*60e3}
 catch(e){const c2=lbCfg()||c;c2.err='offline';lbSet(c2);LBNEXT=now+2*60e3}finally{LBBUSY=false}}
setInterval(()=>{try{lbSync(false)}catch(e){}},30e3);addEventListener('online',()=>{LBNEXT=0;lbSync(false)});
function lbJoin(name){const c=lbCfg()||{},nw=!c.id;if(!c.id){c.id=lbUuid();c.secret=lbRand(24)}c.name=name;c.joined=true;c.last=null;lbSet(c);try{localStorage.setItem('fw_lbask','1')}catch(e){}LBNEXT=0;setTimeout(()=>lbSync(true),500);return nw}
async function lbLeave(){const c=lbCfg();if(!c)return;c.joined=false;lbSet(c);if(lbOn())try{await lbRpc('fw_leave',{p_id:c.id,p_secret:c.secret})}catch(e){}}
// Fenster
function lbNameForm(title,intro,btn){const c=lbCfg();return`<h1>${title}</h1>${intro}<p><input id="lbName" maxlength="24" value="${esc((c&&c.name)||'')}" placeholder="${tr('Dein Name')}" style="font:inherit;font-size:17px;padding:10px 12px;border-radius:12px;border:2.5px solid var(--ink,#2b2238);width:100%;box-sizing:border-box"></p><p id="lbErr" style="color:var(--acc);min-height:1.2em;margin:0"></p><p style="font-size:13px;opacity:.75">Der Name ist für alle sichtbar, die mitmachen. Kein Passwort nötig, ändern lässt er sich jederzeit über „Ranking“.</p><div class="row"><button class="btn" data-lbok>${btn}</button><button class="btn light" data-lbno>${c&&c.joined?'Abbrechen':'Nein danke'}</button></div>`}
function lbAsk(){modal(lbNameForm('Rangliste','<p>Bei der Rangliste mitmachen? Gezählt werden die Einwohner aller deiner Dörfer. Dazu kannst du deine Dörfer auf dem Server sichern und auf einem neuen Handy wiederherstellen. Gespielt wird auch ohne Netz weiter, hochgeladen wird, sobald wieder Netz da ist.</p><p>Wenn du jetzt ablehnst, kannst du später jederzeit über den Knopf „Ranking“ mitmachen.</p>','Mitmachen'))}
const lbWhen=t=>{if(!t)return tr('noch nie');const d=new Date(t),L=LANG==='en'?'en-GB':'de-DE';return d.toLocaleDateString(L)+' '+d.toLocaleTimeString(L,{hour:'2-digit',minute:'2-digit'})};
function lbCache(){try{return JSON.parse(localStorage.getItem('fw_lbboard')||'null')}catch(e){return null}}
function lbListHtml(L){const me=(lbCfg()||{}).id;return L.map((r,i)=>`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto${r.id===me?';background:#fff4d6':''}"><div><b>${i+1}. ${esc(r.name)} · ${r.pop} Einwohner</b><span>${r.villages} ${r.villages===1?'Dorf':'Dörfer'}${r.vnames?': '+esc(r.vnames):''}</span><span style="font-size:12px;opacity:.7">Stand ${lbWhen(r.updated_at)}</span></div>${r.has_save&&r.id!==me?`<button class="btn light mini" data-lbvisit="${r.id}" data-lbn="${esc(r.name)}">Besuchen</button>`:''}</div>`).join('')}
function lbHead(){const c=lbCfg()||{},bc=lbCache();return`<p style="font-size:12.5px;margin:2px 0;opacity:.75">Dein Stand hochgeladen: ${c.joined?lbWhen(c.at):'–'}${c.joined&&c.err==='offline'?' · '+tr('wartet auf Netz'):''}${c.joined&&c.conflict?' · '+tr('pausiert, Zugang auf anderem Gerät benutzt'):''} · Rangliste geladen: <span id="lbAt">${bc?lbWhen(bc.at):tr('noch nie')}</span></p>`}
async function lbBoard(){const bc=lbCache(),c0=lbCfg()||{};modal(`<h1>Rangliste</h1><div id="lbH">${lbHead()}</div><div class="row">${c0.joined?`<span>Du bist dabei als <b>${esc(c0.name)}</b></span><button class="btn light mini" data-lbedit>Name ändern</button><button class="btn light mini" data-lbleave>Austreten</button>`:'<button class="btn" data-lbjoin>Mitmachen</button>'}</div><div class="row">${c0.joined?'<button class="btn light mini" data-lbsave>Dörfer sichern</button>':''}${window.VISIT?'':'<button class="btn light mini" data-lbrestore>Dörfer wiederherstellen</button>'}</div><p id="lbSt">${lbOn()?'Lädt…':'Die Rangliste ist noch nicht eingerichtet.'}</p><div id="lbL">${bc?lbListHtml(bc.list):''}</div><div class="row"><button class="btn" data-close>Schließen</button></div>`);if(!lbOn())return;
 try{const c1=lbCfg();if(c1&&c1.joined){const P=lbPop();if(c1.last!==c1.name+'|'+P.pop+'|'+P.n+'|'+P.names){LBNEXT=0;try{await lbSync(false)}catch(e){}}}
  const L=await lbRpc('fw_board',{});if(!Array.isArray(L))throw new Error('bad');try{localStorage.setItem('fw_lbboard',JSON.stringify({at:Date.now(),list:L}))}catch(e){}const el=$('lbL'),st=$('lbSt');if(!el)return;st.textContent=tr(L.length?'Einwohner aller Dörfer zusammen.':'Noch niemand dabei.');el.innerHTML=lbListHtml(L);const h=$('lbH');if(h)h.innerHTML=lbHead()}
 catch(e){const st=$('lbSt');if(st)st.textContent=tr(lbCache()?'Gerade keine Verbindung. Du siehst den zuletzt geladenen Stand.':'Gerade keine Verbindung. Später noch einmal versuchen.')}}
// Besuch: das fremde Dorf wird nur angesehen. Nichts wird gespeichert, bauen und kaufen geht nicht, „Nach Hause“ lädt das eigene Dorf neu.
async function lbVisit(id,name){modal(`<h1>${esc(name)}</h1><p id="lbSt">Lädt…</p><div id="lbVs"></div><div class="row"><button class="btn light" data-lbboard>Zurück zur Rangliste</button></div>`);
 try{const raw=await lbRpc('fw_save',{p_id:id});const txt=await lbUnpack(raw);const vs=txt?JSON.parse(txt):null;const st=$('lbSt');if(!st)return;if(!Array.isArray(vs)||!vs.length){st.textContent=tr('Von diesem Dorf gibt es noch keinen Spielstand.');return}
  LBV={owner:name,vs};if(vs.length===1){visitStart(0);return}st.textContent=tr('Welches Dorf möchtest du besuchen?');
  $('lbVs').innerHTML=vs.map((v,i)=>`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(v.name)}</b><span>${v.pop} Einwohner</span></div><button class="btn mini" data-lbvgo="${i}">Besuchen</button></div>`).join('')}
 catch(e){const st=$('lbSt');if(st)st.textContent=tr('Gerade keine Verbindung. Später noch einmal versuchen.')}}
let LBV=null;
function visitStart(i){const v=LBV&&LBV.vs[i];if(!v)return;let s;try{s=JSON.parse(v.s)}catch(e){toast(tr('Dieses Dorf lässt sich nicht öffnen.'));return}if(!s||s.v!==4||!s.tt){toast(tr('Dieses Dorf lässt sich nicht öffnen.'));return}
 try{save()}catch(e){}window.NOSAVE=true;window.VISIT={owner:LBV.owner,name:v.name};
 try{$('modal').hidden=true;cancelPreview();roomB=null;$('room').hidden=true;closePanel();closeCard();if(mode)endMode();
  s.simGh=gNow();s.noWelcome=1;S=s;restore();A.clear();TRAF.length=0;DEER.length=0;CAREDAY=-1;try{updSeasonAt(Math.floor(gNow()/24));updSeason()}catch(e){}centerCam();updHud()}
 catch(e){console.error(e);location.reload();return}
 document.body.classList.add('visit');let bar=$('visitBar');if(!bar){bar=document.createElement('div');bar.id='visitBar';bar.className='pan';document.body.appendChild(bar)}
 bar.innerHTML=`<span>Zu Besuch bei ${esc(LBV.owner)}: <b>${esc(v.name)}</b></span><button class="btn" data-visithome>Nach Hause</button>`;bar.hidden=false;toast(tr('Beim Besuch kannst du nur schauen.'))}
const VIS_OK='[data-p="rang"],[data-tab],[data-btab],[data-dtab],[data-gtab],[data-close],[data-visithome],#visitBar *,#rBack,#rtools *,#rvw *,.x,#pcX,[data-p="leute"],[data-lbview],[data-lbboard],[data-lbvisit],[data-lbvgo],#cfN';
document.addEventListener('click',e=>{if(!window.VISIT)return;if(e.target.closest('[data-visithome]')){e.stopPropagation();e.preventDefault();location.reload();return}
 const el=e.target.closest('button,a,input,select,label,[data-p]');if(!el||el.closest('#rail')&&el.matches('[data-p="leute"],[data-p="rang"]'))return;if(el.closest('#rB')&&el.matches('[data-tab="e"],[data-tab="b"],[data-tab="d"],[data-tab="g"]')){e.stopPropagation();e.preventDefault();toast(tr('Beim Besuch kannst du nur schauen.'));return}if(el.matches(VIS_OK)||el.closest('#visitBar'))return;e.stopPropagation();e.preventDefault();toast(tr('Beim Besuch kannst du nur schauen.'))},true);
function lbRow(){const c=lbCfg(),on=c&&c.joined;return`<div class="row" style="align-items:center"><b style="min-width:6em">Rangliste</b>${on?`<span>${esc(c.name)}${c.err==='offline'?' · wartet auf Netz':''}</span><button class="btn light" data-lbview>Ansehen</button><button class="btn light" data-lbedit>Name ändern</button><button class="btn light" data-lbleave>Austreten</button>`:`<button class="btn light" data-lbjoin>Mitmachen</button>`}</div>`}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);let x;
 if(G('[data-lbok]')){const[n,err]=lbCheckName(($('lbName')||{}).value);if(err){$('lbErr').textContent=tr(err);return}const nw=lbJoin(n);$('modal').hidden=true;toast(tr('Du bist bei der Rangliste dabei.'));if(nw)setTimeout(()=>lbPwModal(true),900);return}
 if(G('[data-lbno]')){try{localStorage.setItem('fw_lbask','1')}catch(er){}$('modal').hidden=true;const c=lbCfg();if(!c||!c.joined)toast(tr('Mitmachen kannst du später über den Knopf „Ranking“.'));return}
 if(G('[data-lbjoin]')){lbAsk();return}
 if(G('[data-lbedit]')){modal(lbNameForm('Name ändern','','Speichern'));return}
 if(G('[data-lbleave]')){cfAsk(tr('Bei der Rangliste austreten? Dein Eintrag wird gelöscht.'),()=>{lbLeave();lbBoard()});return}
 if(G('[data-lbview]')||G('[data-lbboard]')){lbBoard();return}
 if(x=G('[data-lbvisit]')){lbVisit(x.dataset.lbvisit,x.dataset.lbn);return}
 if(x=G('[data-lbvgo]')){visitStart(+x.dataset.lbvgo);return}});
// Einmal fragen: bei neuen Spielen nach der Einführung, bei bestehenden Dörfern beim nächsten Öffnen
setInterval(()=>{try{if(window.NOSAVE||window.VISIT||localStorage.getItem('fw_lbask')||!localStorage.getItem(KEY+'i')||window.TUT||!$('modal').hidden||!$('room').hidden||mode||(lbCfg()||{}).joined)return;if(typeof tutActive==='function'&&tutActive())return;localStorage.setItem('fw_lbask','1');lbAsk()}catch(e){}},4000);

// Dorfnamen: umbenennen (Leute → Gemeinde), einmalig neue Zufallsnamen für bestehende Dörfer
function vnRow(){return`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(S.vname)}</b><span>So heißt dein Dorf</span></div>${window.VISIT?'':'<button class="btn light mini" data-vren>Umbenennen</button>'}</div>`}
function vnRename(){modal(`<h1>Dorf umbenennen</h1><p><input id="vnName" maxlength="24" value="${esc(S.vname)}" style="font:inherit;font-size:17px;padding:10px 12px;border-radius:12px;border:2.5px solid var(--ink,#2b2238);width:100%;box-sizing:border-box"></p><p id="vnErr" style="color:var(--acc);min-height:1.2em;margin:0"></p><p style="font-size:13px;opacity:.75">Wenn du bei der Rangliste mitmachst, sehen die anderen den Namen.</p><div class="row"><button class="btn" data-vnok>Speichern</button><button class="btn light" data-vnrand>Zufällig</button><button class="btn light" data-close>Abbrechen</button></div>`)}
$('pB').addEventListener('click',e=>{if(e.target.closest('[data-vren]')&&!window.VISIT)vnRename()});
$('mC').addEventListener('click',e=>{if(e.target.closest('[data-vnrand]')){const i=$('vnName');if(i)i.value=vnRandom(new Set(villages().map(v=>v.name)));return}
 if(!e.target.closest('[data-vnok]'))return;const[n,err]=lbCheckName(($('vnName')||{}).value);const el=$('vnErr');if(err){el.textContent=tr(err);return}
 if(villages().some(v=>v.id!==(S.vid||0)&&v.name===n)){el.textContent=tr('Eins deiner Dörfer heißt schon so.');return}
 S.vname=n;try{metaTouch()}catch(er){}save();$('modal').hidden=true;LBNEXT=0;try{updHud();renderPanel()}catch(er){}toast(tr('Das Dorf heißt jetzt')+' '+n+'.')});
function vnMigrate(){if(window.NOSAVE||window.VISIT||window.TUT)return;const m=metaGet();if(m.vnR)return;const used=new Set();
 for(const v of m.vs){const n=vnRandom(used);used.add(n);if(v.id===(S.vid||0))S.vname=n;else{const s=vLoad(v.id);if(s){s.vname=n;try{localStorage.setItem(vKey(v.id),JSON.stringify(s))}catch(e){}}}v.name=n}
 m.vnR=1;metaSet(m);save();try{metaTouch();updHud()}catch(e){}setTimeout(()=>{try{toast(tr('Dein Dorf hat einen eigenen Namen bekommen:')+' '+S.vname+'. '+tr('Ändern kannst du ihn unter Leute → Gemeinde.'))}catch(e){}},2500)}
try{vnMigrate()}catch(e){}
try{if(!window.NOSAVE&&/Rabenbrück|Steinhof|Kaltbrunn/i.test(S.vname)){S.vname=vnRandom(new Set(villages().map(v=>v.name)));metaTouch();save()}}catch(e){}

// Beim Besuch: keine Kasse leeren, nichts im Raum verschieben
{const o=collect;collect=function(...a){if(window.VISIT){toast(tr('Beim Besuch kannst du nur schauen.'));return}return o(...a)}}
$('rc').addEventListener('pointerdown',()=>{if(window.VISIT)setTimeout(()=>{RD0=null;RDRAG=null},0)},true);

// ===================== Sicherung über die Rangliste: Zugang im Passwortmanager (oder als Code), Dörfer auf jedem Gerät wiederherstellen =====================
const lbCode=c=>c&&c.id&&c.secret?c.id+'.'+c.secret:'';
const lbUser=c=>'Frostwald · '+((c&&c.name)||'');
function lbPwModal(first){const c=lbCfg();if(!c||!c.id)return;modal(`<h1>Dörfer sichern</h1><p>${first?'Deine Dörfer liegen ab jetzt auch auf dem Server. ':''}Damit du sie auf einem neuen Handy oder nach dem Löschen des Browsers zurückholen kannst, speichere den Zugang im Passwortmanager deines Handys.</p>
 <form id="lbPwF" method="get" action="./" autocomplete="on"><input type="hidden" name="fwpw" value="1"><p><input id="lbPwU" autocomplete="username" value="${esc(lbUser(c))}" style="font:inherit;font-size:15px;padding:8px 10px;border-radius:10px;border:2px solid #2b2238;width:100%;box-sizing:border-box"></p><p><input id="lbPwP" type="password" autocomplete="new-password" value="${esc(lbCode(c))}" style="font:inherit;font-size:15px;padding:8px 10px;border-radius:10px;border:2px solid #2b2238;width:100%;box-sizing:border-box"></p>
 <div class="row"><button class="btn" type="submit">Im Passwortmanager speichern</button><button class="btn light" type="button" data-lbcopy>Code kopieren</button><button class="btn light" type="button" data-close>Später</button></div></form>
 <p class="lt">Nach „Speichern“ bietet das Handy an, das Passwort zu sichern, eventuell lädt das Spiel dabei kurz neu. Fragt es nicht, kopiere den Code und lege ihn in einer Notiz ab. Wiederherstellen: „Ranking“ → „Dörfer wiederherstellen“.</p>`);
 const f=$('lbPwF');f.addEventListener('submit',async e=>{try{save()}catch(er){}if(window.PasswordCredential&&navigator.credentials){e.preventDefault();try{await navigator.credentials.store(new PasswordCredential({id:lbUser(c),password:lbCode(c),name:lbUser(c)}));$('modal').hidden=true;toast(tr('Zugang gespeichert.'))}catch(er){f.submit()}}})}
