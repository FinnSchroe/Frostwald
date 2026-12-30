// ===================== 7.10 (Finn): Das Küstendorf (Online-Dorf) gibt es nur mit Netz, die Heimatdörfer gehen immer =====================
// Kein Netz heißt: das Gerät meldet sich ab (navigator.onLine) oder zwei Proben nacheinander scheitern. Eine Probe klappt, sobald die Spielseite ODER der Server antwortet,
// ein ausgefallener Server allein sperrt die Küste also nicht. Proben zählen erst, wenn auf diesem Gerät schon einmal eine geklappt hat (in einer Vorschau ohne Netzrechte klappt nie eine).
// Fällt das Netz an der Küste aus, erscheint ein Hinweis; erst nach NETGR Sekunden geht es nach Hause. Verloren geht nichts, das Küstendorf läuft weiter wie bei jeder Reise.
const NETGR=60;
const NET={fail:0,down:false,since:0,busy:null,at:0,go:false};
const netOff=()=>navigator.onLine===false||NET.down;
const netAct=()=>!window.VISIT&&!window.TUT&&!window.NOSAVE&&talInOv();
function netCheck(){if(NET.busy)return NET.busy;return NET.busy=(async()=>{NET.at=Date.now();let ok=false;
  if(navigator.onLine!==false){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),7000),q=(u,o)=>fetch(u,Object.assign({cache:'no-store',signal:ac.signal},o));
   try{ok=await Promise.any([/^http/.test(location.protocol)?q('manifest.webmanifest?netz='+Date.now(),{method:'HEAD'}).then(()=>true):Promise.reject(),q(LB_URL.replace(/\/$/,'')+'/auth/v1/health',{mode:'no-cors'}).then(()=>true)])}catch(e){ok=false}clearTimeout(tm)}
  let seen=false;try{if(ok)localStorage.setItem('fw_netok','1');seen=localStorage.getItem('fw_netok')==='1'}catch(e){}
  if(ok){NET.fail=0;NET.down=false}else if(navigator.onLine!==false&&seen){NET.fail++;if(NET.fail>1)NET.down=true}
  return!netOff()})().finally(()=>{NET.busy=null;try{netTick()}catch(e){}})}
function netModal(home){modal(`<div data-notr><h1>${home?TLx('Zurück im Heimatdorf','Back in your home village'):TLx('Gerade kein Netz','No connection right now')}</h1><p>${TLx('Dein Küstendorf liegt auf der gemeinsamen Karte und ist nur mit Internet erreichbar. Es läuft trotzdem weiter und wartet auf dich.','Your coastal village is on the shared map and can only be reached with internet. It keeps running anyway and waits for you.')}</p><p>${TLx('Daheim spielst du wie immer, auch ohne Netz.','At home you can play as always, even offline.')}</p><div class="row"><button class="btn" data-close>${TLx('Im Heimatdorf bleiben','Stay in the home village')}</button><button class="btn light" data-netre>${TLx('Noch einmal versuchen','Try again')}</button></div></div>`)}
// Alle Wege zur Küste: Knopf, Reiseliste, Karte. Meldet das Gerät Netz, wird bei Zweifel erst nachgesehen.
const netBlock=id=>{const ov=talOvRaw();return!!(ov&&id===ov.vid&&id!==(S.vid||0)&&!window.TUT&&!window.VISIT&&netOff())};
{const o=goVillage;goVillage=function(id){if(netBlock(id)){netModal();return}return o.apply(this,arguments)}}
{const o=talGoto;talGoto=function(id){if(netBlock(id)){netModal();return}return o.apply(this,arguments)}}
function netHome(){if(NET.go)return;NET.go=true;NET.since=0;netBar();try{if(MGON)mgClose();$('cfN')&&$('cfN').offsetParent&&$('cfN').click();$('modal').hidden=true;goVillage(0)}catch(e){fwErr(e,'netz')}
 setTimeout(()=>{NET.go=false;if(!S.tal&&$('modal').hidden&&netOff())netModal(1)},1300)}
let NETB=null;
function netBar(){const on=!!NET.since;if(!on){if(NETB)NETB.hidden=true;return}
 if(!NETB){NETB=document.createElement('div');NETB.id='netB';NETB.className='pan';NETB.setAttribute('role','status');NETB.setAttribute('data-notr','');document.body.appendChild(NETB);NETB.addEventListener('click',e=>{if(e.target.closest('button'))netHome()})}
 NETB.hidden=false;const s=Math.max(0,Math.ceil(NETGR-(Date.now()-NET.since)/1000)),k=LANG+s;if(NETB.dataset.k===k)return;NETB.dataset.k=k;if(!NETB.firstChild)NETB.innerHTML='<span></span><button class="btn mini"></button>';
 NETB.firstChild.innerHTML=`<b>${TLx('Kein Netz.','No connection.')}</b> ${s?TLx(`In ${s} Sekunden geht es nach Hause.`,`Travelling home in ${s} seconds.`):TLx('Gleich geht es nach Hause.','Travelling home shortly.')}`;NETB.lastChild.textContent=TLx('Nach Hause','Home')}
function netTick(){if(!netAct()||NET.go){NET.since=0;netBar();return}
 if(!netOff()){if(NET.since){NET.since=0;toast(TLx('Das Netz ist wieder da.','You are back online.'))}netBar();return}
 if(!NET.since)NET.since=Date.now();netBar();
 // Ein laufendes Minispiel darf zu Ende gespielt werden, höchstens zwei Minuten länger
 const t=(Date.now()-NET.since)/1000;if(t>NETGR&&!(MGON&&!MGON.done&&t<NETGR+120))netHome()}
setInterval(()=>{try{if(document.hidden)return;netTick();if(netAct()&&!NET.busy&&Date.now()-NET.at>(NET.fail?6e3:30e3))netCheck()}catch(e){fwErr(e,'netz')}},1000);
addEventListener('offline',()=>{try{netTick()}catch(e){}});
addEventListener('online',()=>{NET.fail=0;NET.down=false;netCheck()});
// Zurück aus dem Hintergrund: Handys brauchen einen Moment, bis das Netz wieder steht, darum beginnt die Wartezeit neu
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(NET.since)NET.since=Date.now();if(netAct())netCheck()});
$('mC').addEventListener('click',e=>{const b=e.target.closest('[data-netre]');if(!b)return;b.disabled=true;b.textContent=TLx('Sucht Netz…','Looking for a connection…');NET.fail=0;
 netCheck().then(ok=>{const ov=talOvRaw();if(!$('mC').contains(b)||$('modal').hidden)return;if(ok&&ov){$('modal').hidden=true;goVillage(ov.vid)}else{b.disabled=false;b.textContent=TLx('Noch einmal versuchen','Try again');toast(TLx('Immer noch kein Netz.','Still no connection.'))}})});
{const st=document.createElement('style');st.textContent=`#netB{position:fixed;left:50%;top:calc(var(--st) + 56px);transform:translateX(-50%);z-index:45;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;width:max-content;max-width:min(94vw,520px);font-size:15px;line-height:1.25}#netB[hidden]{display:none}#netB .btn{flex:none;min-height:40px;margin:0}
@media (orientation:portrait){#netB{top:calc(var(--st) + 104px)}}.opt .lbon{display:inline!important;font-size:inherit!important;font-weight:500;white-space:nowrap}`;document.head.appendChild(st)}
// Spielstart ohne Netz: Lag man zuletzt an der Küste, beginnt das Spiel daheim (LOADV = Küstendorf, das tut.js gleich nachladen würde)
try{if(!window.VISIT&&navigator.onLine===false){const ov=talOvRaw();if(ov&&(window.LOADV===ov.vid||talInOv())){window.LOADV=0;if(talInOv())switchVillage(0);setTimeout(()=>{if($('modal').hidden&&!S.tal)netModal(1)},1500)}}}catch(e){fwErr(e,'netz')}
