// ===================== 6.99 (Finn): Ein Fenster „Online“ mit Rangliste, Freunden und Karte, dazu die Kartenwahl beim Knopf „Zur Küste“ =====================
// Reiter: lbTabsHtml (freunde.js). Rangliste und Freunde zeichnet lbBoard, die Karte talModal, beide mit demselben Kopf.
// Kartenwahl: Das Küstendorf steht auf allen Karten (Gruppen) am selben Platz. Bei zwei oder mehr Karten fragt die Reise zur Küste, auf welcher man spielt.
// meta.tal.def = Code der Standardkarte (dann ohne Frage dorthin), fehlt er, wird gefragt. Gehört man nicht mehr zur Gruppe, gilt der Standard nicht mehr.
function mpMapOk(){return!window.VISIT&&!(window.TUT&&!window.TUTK)}
function mpOpen(){const ask=frGet().list.some(f=>f.st==='in');if(LBTAB==='karte'&&mpMapOk()&&!ask)talModal();else lbBoard()}
const mpName=k=>{const g=(talStore()[1].G[k]||{}).grp||{};return g.name||k};
const mpMany=()=>!window.TUT&&!window.VISIT&&!!talOvRaw()&&gRealCodes().length>1;
function mpDef(){const d=talStore()[1].def;return d&&gRealCodes().includes(d)?d:null}
function mpSetDef(k){const[m,T]=talStore();if(k)T.def=k;else delete T.def;m.tal=T;metaSet(m)}
// Karte wechseln: an der Küste sofort, sonst gilt sie ab der nächsten Reise
function mpUse(k){talJoin(k);TALSEL=null;if(Date.now()-((talGet().grp||{}).at||0)>60e3)gSync(k,true).then(()=>{try{talMiniDraw(true);mpChip()}catch(e){}});try{talMiniDraw(true);mpChip()}catch(e){}}
let MPGO=false;
function mpTravel(k){const ov=talOvRaw();if(!ov)return;mpUse(k);if((S.vid||0)===ov.vid){toast(TLx(`Du spielst jetzt auf der Karte „${mpName(k)}“.`,`You are now playing on the map “${mpName(k)}”.`));return}MPGO=true;try{goVillage(ov.vid)}finally{MPGO=false}}
{const o=goVillage;goVillage=function(id){const ov=talOvRaw();if(!MPGO&&ov&&id===ov.vid&&id!==(S.vid||0)&&mpMany()){const d=mpDef();if(d)mpTravel(d);else mpAsk();return}return o.apply(this,arguments)}}
// Bei mehreren Karten führt „Zur Küste“ immer ins Online-Dorf, denn nur das steht auf den Karten
{const o=talToCoast;talToCoast=function(){if(mpMany()){goVillage(talOvRaw().vid);return}return o()}}
function mpAsk(){if(!mpMany())return;const T=talStore()[1],me=gAcc().id,here=talInOv(),cur=talCode(T),d=mpDef(),v=villages().find(x=>x.id===talOvRaw().vid)||{};
 let h=`<div data-notr><h1>${TLx('Auf welcher Karte spielen?','Which map to play on?')}</h1><p>${TLx(`${esc(v.name||'Dein Küstendorf')} steht auf jeder deiner Karten. Je nach Karte triffst du andere Nachbarn und siehst ein anderes Aushangbrett.`,`${esc(v.name||'Your coastal village')} is on every one of your maps. Each map has different neighbours and its own notice board.`)}</p>`;
 for(const k of gRealCodes()){const g=T.G[k].grp||{},L=(g.members||[]).filter(x=>x.player!==me).map(x=>x.name||'?'),on=here&&k===cur;
  h+=`<div class="opt mpo${on?' on':''}"><div><b>${esc(mpName(k))}${g.leader===me?' ★':''}${k===d?` <i class="mpd">${TLx('Standard','Default')}</i>`:''}</b><span>${L.length?TLx('mit ','with ')+esc(L.join(', ')):TLx('noch ohne Mitspieler','no other players yet')}</span></div>${on?`<span class="lt">${TLx('Du bist hier','You are here')}</span>`:`<button class="btn" data-mpgo="${esc(k)}">${here?TLx('Wechseln','Switch'):TLx('Hinreisen','Travel')}</button>`}</div>`}
 h+=`<label class="mpl"><input type="checkbox" id="mpD"><span>${d?TLx('Meine Wahl als neuen Standard merken','Remember my choice as the new default'):TLx('Meine Wahl als Standard merken und nicht mehr fragen','Remember my choice as default and stop asking')}<small>${TLx('Änderbar unter Online → Karte','Can be changed under Online → Map')}</small></span></label><div class="row"><button class="btn light" data-close>${here?TLx('Zurück ins Dorf','Back to the village'):TLx('Hierbleiben','Stay here')}</button></div></div>`;modal(h)}
// Reiter Karte: Standard einstellen und auf der gewählten Karte spielen
function mpDefHtml(){const d=mpDef(),B=(k,t)=>`<button class="btn ${(d||'')===k?'':'light '}mini" data-mpdef="${esc(k)}" aria-pressed="${(d||'')===k}">${t}</button>`;
 return`<div class="kasse mpk"><b>${TLx('Knopf „Zur Küste“ führt zu','The “To the coast” button leads to')}</b><div class="row">${B('',TLx('Immer fragen','Always ask'))}${gRealCodes().map(k=>B(k,esc(mpName(k)))).join('')}</div></div>`}
{const o=talGrpHtml;talGrpHtml=function(){let h=o();if(window.TUT||window.VISIT)return h;const ov=talOvRaw(),cur=talCode(),real=gRealCodes().includes(cur);let a='';
 if(ov&&real)a+=talInOv()?(mpMany()?`<p class="lt" style="margin:4px 0">${TLx(`Du spielst gerade auf der Karte „${esc(mpName(cur))}“. Tippe oben auf eine andere, um zu wechseln.`,`You are playing on the map “${esc(mpName(cur))}”. Tap another one above to switch.`)}</p>`:''):S.tal?'':`<div class="row" style="margin:6px 0"><button class="btn" data-mpgo="${esc(cur)}">⚓ ${TLx(`Auf „${esc(mpName(cur))}“ spielen`,`Play on “${esc(mpName(cur))}”`)}</button></div>`;
 if(mpMany())a+=mpDefHtml();if(!a)return h;const i=h.indexOf('</div>');return h.slice(0,i+6)+a+h.slice(i+6)}}
// Wer schon in einer Gruppe ist, sieht zuerst Gruppen und Karte, die Erklärung steht darunter
{const o=talModal;talModal=function(){const r=o.apply(this,arguments);try{const p=$('talIntro'),l=$('mC').querySelector('.tallist');if(p&&l&&gRealCodes().length)l.after(p)}catch(e){}return r}}
// Reiseliste und Menü: Karte auch dann frei wählbar, wenn ein Standard eingestellt ist
const mpPickBtn=()=>`<button class="btn light" data-mpask>${TLx('Karte wählen','Choose map')}</button>`;
{const o=vilPick;vilPick=function(){const r=o.apply(this,arguments);try{if(mpMany()&&(mpDef()||talInOv())){const x=$('mC').querySelector('.row:last-child');if(x)x.insertAdjacentHTML('afterbegin',mpPickBtn())}}catch(e){}return r}}
{const o=talMenuHtml;talMenuHtml=function(){let h=o();if(mpMany()&&(mpDef()||talInOv()))h=h.replace('</div>',mpPickBtn()+'</div>');return h}}
// An der Küste: Schild mit der laufenden Karte über der kleinen Karte, antippen wechselt
let MPC=null;
function mpChip(){const show=mpMany()&&talInOv();if(!show){if(MPC)MPC.hidden=true;return}const w=talMiniEl();
 if(!MPC){MPC=document.createElement('button');MPC.id='mpC';MPC.className='pan';MPC.setAttribute('data-notr','');MPC.onclick=e=>{e.stopPropagation();mpAsk()};w.appendChild(MPC)}
 MPC.hidden=false;const t=mpName(talCode());if(MPC.dataset.k!==t+LANG){MPC.dataset.k=t+LANG;MPC.innerHTML=`<span>${esc(t)}</span><b aria-hidden="true">⇄</b>`;MPC.title=TLx('Karte wechseln','Switch map')}}
{const o=updHud;updHud=function(){const r=o.apply(this,arguments);try{mpChip()}catch(e){}return r}}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);let x;
 if(x=G('[data-mpgo]')){const k=x.dataset.mpgo;if($('mpD')&&$('mpD').checked)mpSetDef(k);$('modal').hidden=true;mpTravel(k);return}
 if(x=G('[data-mpdef]')){mpSetDef(x.dataset.mpdef||null);const g=$('talGrp');if(g)g.innerHTML=talGrpHtml();return}
 if(G('[data-mpask]')){mpAsk();return}});
{const st=document.createElement('style');st.textContent=`.opt.mpo{grid-template-columns:minmax(0,1fr) auto}.opt.mpo.on{background:#eef6f0}.opt.mpo>div{min-width:0;overflow-wrap:break-word}.mpd{font-style:normal;font-size:12px;font-weight:600;background:#ffcf4a;border:1.5px solid var(--ink);border-radius:8px;padding:0 6px;white-space:nowrap}
.mpl{display:flex;align-items:center;gap:10px;margin:10px 0 4px;min-height:40px;font-weight:600;cursor:pointer}.mpl input{width:24px;height:24px;flex:none;accent-color:#3f8f6a}.mpl small{display:block;font-weight:400;font-size:13px;opacity:.75}
.mpk{padding:8px 10px;margin:6px 0}.mpk .row{margin:6px 0 0;flex-wrap:wrap;gap:6px}
#mpC{position:absolute;left:0;bottom:calc(100% + 6px);max-width:196px;display:flex;align-items:center;gap:8px;min-height:36px;padding:0 10px;font:inherit;font-size:14px;font-weight:600;color:var(--ink);pointer-events:auto;cursor:pointer}#mpC[hidden]{display:none}#mpC span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (orientation:portrait){#mpC{max-width:176px}}
#lbTabs{flex-wrap:nowrap}@media (max-width:360px){#lbTabs{gap:4px}#lbTabs button{padding:0 3px;font-size:13px}.mpo .btn{padding:0 10px;font-size:14px}}`;document.head.appendChild(st)}
try{updHud()}catch(e){}
