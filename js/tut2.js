const TSUBS=['rat','markt','schule','kita','garten','wege','boote','hafen','feuer','exped'];
// Hilfen für die neuen Tutorials
function tutPlace(t,near,pred){const d=BT[t];let best=null,bd=1e9;for(let y=GY0;y<GY0+GH-d.h;y++)for(let x=GX0;x<GX0+GW-d.w;x++){const dd=Math.hypot(x-near[0],y-near[1]);if(dd>=bd||dd>30)continue;if(pred&&!pred(x,y))continue;let m=canPlace(t,x,y,0,0);if(m&&/roden|Bäume|Felsen/.test(m)){for(let j=-1;j<=d.h;j++)for(let i=-1;i<=d.w;i++)if(inMap(x+i,y+j)&&TREE[ix(x+i,y+j)]!==4)TREE[ix(x+i,y+j)]=0;m=canPlace(t,x,y,0,0)}if(!m){best=[x,y];bd=dd}}
 if(!best)return null;const b=placeB(t,best[0],best[1],0);b.done=0;b.ann=1;b.moved=true;rebuildNet();return b}
function tutRiver(){if(TB.fh&&byT('fh'))return;const b=tutPlace('flusshafen',START);if(!b)return;TB.fh=b.id;const fr=adults().filter(p=>!p.retired&&!isTeen(p)&&!p.job).slice(0,2);for(const p of fr){p.job=b.id;p.wd=[1,1,1,1,1,0,0]}}
function tutShedTileB(){const b=byT('fh');if(!b)return null;let best=null;for(let y=b.y-3;y<b.y+5;y++)for(let x=b.x-3;x<b.x+6;x++)if(inMap(x,y)&&!shedOK(b,x,y)){const d=Math.abs(x-b.x-1)+Math.abs(y-b.y-1);if(!best||d<best[2])best=[x,y,d]}return best}
function tutFire(){if(TB.fw&&byT('fw'))return;const fw=tutPlace('feuerwehr',[START[0]+4,START[1]-4]);if(fw)TB.fw=fw.id;const k=byT('empty');if(k){TB.brand=k.id;burnB(k,.8)}}
let TUTWEG=null;
function tutWegTile(){if(TUTWEG&&!ROAD[ix(...TUTWEG)])return TUTWEG;if(TUTWEG&&ROAD[ix(...TUTWEG)])return TUTWEG;const c=byT('kraemer')||byT('house');if(!c)return null;let best=null;
 for(const i of ROADS){if(!ROOTM[i])continue;for(const[a,b]of NB){const x=tX(i)+a,y=tY(i)+b;if(!inMap(x,y))continue;const k=ix(x,y);if(ROAD[k]||PLZ[k]||TREE[k]||OCC[k]||TT[k]||ELEV[k]||yardAt(k))continue;const d=Math.hypot(x-c.x,y-c.y);if(!best||d<best[2])best=[x,y,d]}}
 if(!best)return null;TUTWEG=[best[0],best[1]];return TUTWEG}
function tutCoast(){const clr=(x,y)=>{for(let j=-2;j<=3;j++)for(let i=-2;i<=4;i++)if(inMap(x+i,y+j)&&TREE[ix(x+i,y+j)]!==4)TREE[ix(x+i,y+j)]=0};
 const spot=(t,near)=>{const d=BT[t];let best=null,bd=1e9;for(let y=0;y<N-d.h;y++)for(let x=0;x<N-d.w;x++){if(!nearSea(x,y,d.w,d.h))continue;const dd=Math.hypot(x-near[0],y-near[1]);if(dd>=bd)continue;let m=canPlace(t,x,y,0,0);if(m&&/roden|Bäume|Felsen/.test(m)){clr(x,y);m=canPlace(t,x,y,0,0)}if(!m){best=[x,y];bd=dd}}return best};
 const mk=t=>{const q=spot(t,START);if(!q)return null;const b=placeB(t,q[0],q[1],0);b.done=0;b.ann=1;b.moved=true;rebuildNet();return b};
 const st=mk('steg'),bb=mk('bootsbauer'),fi=mk('fischerei');if(!fi)return;TB.steg=st&&st.id;TB.bb=bb&&bb.id;TB.fi=fi.id;
 const fr=adults().filter(p=>!p.retired&&!isTeen(p)).slice(0,4);if(bb&&fr[0]){fr[0].job=bb.id}for(const p of fr.slice(1,4)){p.job=fi.id;p.wd=[1,1,1,1,1,0,0]}
 fi.yard=fi.yard||[];for(let y=fi.y-3;y<fi.y+5&&shedsOf(fi).length<1;y++)for(let x=fi.x-3;x<fi.x+6&&shedsOf(fi).length<1;x++)if(!shedOK(fi,x,y))fi.yard.push({t:'shed',x,y});BPLAN.key='';rebuildNet()}
function tutShedTile(){const b=byT('fi');if(!b)return null;let best=null;for(let y=b.y-3;y<b.y+5;y++)for(let x=b.x-3;x<b.x+6;x++)if(!shedOK(b,x,y)){const d=Math.abs(x-b.x-1)+Math.abs(y-b.y-1);if(!best||d<best[2])best=[x,y,d]}return best}

// ---------- Ablauf ----------
function tutStart(id){const T=TUTS[id];if(!T)return;tutSandbox();TS={id,steps:T.steps(),i:-1,wait:0};tutUI();tutGo(0)}
function tutGo(i){TS.i=i;TS.wait=0;TS.dn=0;const s=TS.steps[i];if(!s){tutEnd(true);return}try{if(s.prep)s.prep()}catch(e){console.error(e)}TS.st=performance.now();tutDraw();setTimeout(()=>{const r=tutTarget(s);if(r&&r.el){const b=r.el.getBoundingClientRect(),sc=r.el.closest&&r.el.closest('#rB,#pB'),sb=sc&&sc.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight)r.el.scrollIntoView({block:'center'});else if(sb&&(b.top<sb.top||b.bottom>sb.bottom))r.el.scrollIntoView({block:'nearest'})}},60)}
function tutEnd(done){const id=TS&&TS.id;if(done&&id){const o=tutGet();o.done=o.done||{};o.done[id]=1;tutSet(o)}window.NOSAVE=true;location.reload()}
function tutUI(){if($('tutHi'))return;const st=document.createElement('style');st.textContent=`#tutHi{position:fixed;z-index:2000;border:3px solid #ffcf4a;border-radius:14px;box-shadow:0 0 0 4000px rgba(24,18,40,.55),0 0 18px 4px rgba(255,207,74,.8);pointer-events:none;transition:all .18s;animation:tutP 1.2s infinite}
#tutHi.none{border:0;animation:none;box-shadow:0 0 0 4000px rgba(24,18,40,.55)}
@keyframes tutP{50%{box-shadow:0 0 0 4000px rgba(24,18,40,.55),0 0 28px 9px rgba(255,207,74,.95)}}
#tutB{position:fixed;z-index:2001;width:min(440px,calc(100vw - 24px));padding:12px 14px;font-size:15px;line-height:1.35}
body.tutOn #pB,body.tutOn #rB,body.tutOn #mC,body.tutOn #rail{overflow:hidden!important;touch-action:none}
@media (max-height:430px),(max-width:360px){#tutB{font-size:13.5px;padding:8px 11px;line-height:1.3}#tutB .tr{margin-top:6px!important}#tutB .btn{min-height:32px!important}}
#tutB .tr{display:flex;align-items:center;gap:8px;margin-top:10px}#tutB .tr span{flex:1;font-size:12.5px;color:var(--mute)}#tutB .btn{min-height:38px}`;document.head.appendChild(st);
 const hi=document.createElement('div');hi.id='tutHi';document.body.appendChild(hi);const bb=document.createElement('div');bb.id='tutB';bb.className='pan';bb.setAttribute('data-notr','');document.body.appendChild(bb);
 bb.addEventListener('click',e=>{if(e.target.closest('[data-tnext]')){const s=TS.steps[TS.i];if(s&&s.last){tutEnd(true);return}tutGo(TS.i+1)}else if(e.target.closest('[data-tquit]'))tutEnd(false)});
 document.body.classList.add('tutOn');requestAnimationFrame(tutTick)}
function tutDraw(){const s=TS.steps[TS.i],n=TS.steps.length,T=TUTS[TS.id];const bb=$('tutB');
 bb.innerHTML=`<div>${L2(s.t[0],s.t[1])}</div><div class="tr"><span>${L2(T.n[0],T.n[1])} · ${TS.i+1}/${n}</span>${s.next?`<button class="btn" data-tnext>${s.last?L2('Zurück in mein Dorf','Back to my village'):L2('Weiter','Next')}</button>`:''}</div>`;}
function tutTarget(s){if(!s)return null;if(s.tb)return bRect(byT(s.tb));if(s.tt){const q=s.tt();if(!q)return null;const c=w2s(...W2(q[0]+.5,q[1]+.5)),w=HW*zoom*.9,h=HH*zoom*.9;return{x:c[0]-w,y:c[1]-h,w:w*2,h:h*2}}const e=s.hl?(typeof s.hl==='function'?s.hl():Q(s.hl)):s.el?(typeof s.el==='function'?s.el():Q(s.el)):null;if(!e)return null;const r=e.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height,el:e}}
// Ziel auf der Karte: Blase an eine Seite (quer) oder nach oben/unten (hoch) und die Karte so verschieben, dass das Ziel frei daneben liegt
function tutLayout(r,bb){const VW=innerWidth,VH=innerHeight,land=VW>VH*1.15,w=land?Math.min(440,Math.max(230,Math.round(VW*.4))):0;bb.style.width=w?w+'px':'';const bw=bb.offsetWidth,bh=bb.offsetHeight,top=56,rail=land?96:0;
 const opts=land?[{x:VW-bw-10,y:clamp((VH-bh)/2,10,Math.max(10,VH-bh-10)),fr:[rail,top,VW-bw-20-rail,VH-top-8]}]:[{x:(VW-bw)/2,y:VH-bh-12,fr:[8,top,VW-16,VH-bh-24-top]},{x:(VW-bw)/2,y:top,fr:[8,top+bh+12,VW-16,VH-bh-24-top-12]}];
 const cxr=r.x+r.w/2,cyr=r.y+r.h/2,inside=o=>cxr>o.fr[0]+r.w*.3&&cxr<o.fr[0]+o.fr[2]-r.w*.3&&cyr>o.fr[1]+r.h*.3&&cyr<o.fr[1]+o.fr[3]-r.h*.3;
 const o=opts.find(inside)||opts[0];if(!inside(o)){const fx=o.fr[0]+o.fr[2]/2,fy=o.fr[1]+o.fr[3]/2;cam.x-=(fx-cxr)/zoom;cam.y-=(fy-cyr)/zoom}
 return{i:TS.i,x:o.x,y:o.y,w}}
function tutTick(){if(!TS)return;const s=TS.steps[TS.i],hi=$('tutHi'),bb=$('tutB');
 {const ro=rotOn();hi.style.display=ro?'none':'';bb.style.display=ro?'none':'';if(ro){requestAnimationFrame(tutTick);return}}
 if(s){const r=tutTarget(s);TS.r=r;if(r){hi.className='';const p=5;hi.style.left=r.x-p+'px';hi.style.top=r.y-p+'px';hi.style.width=r.w+p*2+'px';hi.style.height=r.h+p*2+'px'}else{hi.className='none';hi.style.left='50%';hi.style.top='50%';hi.style.width='0';hi.style.height='0'}
  if(r&&(s.tb||s.tt)){if(!TS.lay||TS.lay.i!==TS.i)TS.lay=tutLayout(r,bb);const LY=TS.lay;bb.style.width=LY.w?LY.w+'px':'';bb.style.left=LY.x+'px';bb.style.top=LY.y+'px'}else{
  const bw=bb.offsetWidth,bh=bb.offsetHeight,VW=innerWidth,VH=innerHeight,cx=v=>clamp(v,8,Math.max(8,VW-bw-8)),cy=v=>clamp(v,8,Math.max(8,VH-bh-8));let best=null,bs=1e18;const cs=[[(VW-bw)/2,VH-bh-12],[(VW-bw)/2,12],[12,(VH-bh)/2],[VW-bw-12,(VH-bh)/2],[12,VH-bh-12],[VW-bw-12,VH-bh-12],[12,12],[VW-bw-12,12]];
  if(r)cs.push([r.x+r.w+14,r.y+r.h/2-bh/2],[r.x-bw-14,r.y+r.h/2-bh/2],[r.x+r.w/2-bw/2,r.y-bh-14],[r.x+r.w/2-bw/2,r.y+r.h+14]);
  for(let[x,y]of cs){x=cx(x);y=cy(y);let ov=0;if(r){const ox=Math.max(0,Math.min(x+bw,r.x+r.w+10)-Math.max(x,r.x-10)),oy=Math.max(0,Math.min(y+bh,r.y+r.h+10)-Math.max(y,r.y-10));ov=ox*oy*1000+(r.el?0:0)}if(ov<bs){bs=ov;best=[x,y]}}
  // Einmal schmal, bleibt schmal (sonst springt die Blase zwischen zwei Breiten hin und her)
  if(r&&bs>0&&r.w*r.h<40000&&TS.nw!==TS.i){TS.nw=TS.i;TS.nwv=Math.min(440,Math.max(220,VW-(r.x+r.w)-30))}bb.style.width=TS.nw===TS.i?TS.nwv+'px':'';
  bb.style.left=best[0]+'px';bb.style.top=best[1]+'px'}
  if(s.done&&!TS.dn&&performance.now()-TS.st>250){let ok=false;try{ok=s.done()}catch(e){}if(ok){TS.dn=1;setTimeout(()=>{if(s.last)tutEnd(true);else tutGo(TS.i+1)},450)}}}
 requestAnimationFrame(tutTick)}
// Eingaben außerhalb der markierten Stelle abfangen
const rotOn=()=>{const r=$('rot');return r&&!r.hidden};
function tutAllowed(e){if(!TS||typeof CFOK!=='undefined'&&CFOK)return true;if(rotOn())return!!(e.target.closest&&e.target.closest('#rot'));const t=e.target;if(t.closest&&t.closest('#tutB,#cfm'))return true;const s=TS.steps[TS.i];if(!s||s.next&&!s.done)return false;if(TS.dn)return false;
 const r=TS.r;if(!r)return false;if(r.el){const ok=s.hl?(t.closest&&t.closest(typeof s.hl==='string'?s.hl:'#__')):r.el.contains(t);if(ok)return true}
 const x=e.clientX!=null?e.clientX:e.touches&&e.touches[0]?e.touches[0].clientX:null,y=e.clientY!=null?e.clientY:e.touches&&e.touches[0]?e.touches[0].clientY:null;
 if((s.tb||s.tt)&&x!=null&&t===cv)return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;return false}
for(const ev of['pointerdown','mousedown','touchstart','click','dblclick','wheel','contextmenu'])addEventListener(ev,e=>{if(TS&&!tutAllowed(e)){e.stopPropagation();e.stopImmediatePropagation();if(ev!=='touchstart'&&ev!=='pointerdown')e.preventDefault()}},{capture:true,passive:false});
for(const ev of['pointermove','touchmove'])addEventListener(ev,e=>{if(TS&&e.target===cv){e.stopImmediatePropagation();if(ev==='touchmove')e.preventDefault()}},{capture:true,passive:false});
setInterval(()=>{if(!TS)return;const r=TS.r,s0=TS.steps[TS.i];if(r&&r.el&&r.el.closest('#rail')&&!TS.dn&&s0&&!(s0.done&&s0.done())&&performance.now()-TS.st>400){const b=r.el.getBoundingClientRect(),hi=$('tutHi'),bb=$('tutB'),d0=hi.style.display,d1=bb.style.display;hi.style.display='none';bb.style.display='none';const top=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);hi.style.display=d0;bb.style.display=d1;if(top&&!r.el.contains(top)&&panel)closePanel()}if(r&&r.el){const b=r.el.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight||b.left<0||b.right>innerWidth)r.el.scrollIntoView({block:'center',inline:'center'})}},500);
addEventListener('keydown',e=>{if(TS&&!(e.target.closest&&e.target.closest('#tutB'))){e.stopPropagation();e.preventDefault()}},true);
function tutFreeSpot(t){const d=BT[t],ref=byT('kraemer'),em=byT('empty');for(let r=3;r<16;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const x=ref.x+i,y=ref.y+j;if(em&&Math.abs(x-em.x)+Math.abs(y-em.y)<6)continue;if(!canPlace(t,x,y,0,0)&&!canPlace(t,x,y,0,1)){let rd=false;for(let jj=0;jj<d.h;jj++)for(let ii=0;ii<d.w;ii++)if(inMap(x+ii,y+jj)&&ROAD[ix(x+ii,y+jj)])rd=true;if(!rd)return[x,y]}}return null}

// ---------- Angebote und Einstellungen ----------
let TUTASK={};
function tutReachCheck(boot){if(TS||window.TUT||window.NOSAVE)return;const o=tutGet();o.reach=o.reach||{};o.done=o.done||{};let ch=false;
 for(const id of TSUBS){try{if(!o.reach[id]&&TUTS[id].reach()){o.reach[id]=1;ch=true}}catch(e){}}if(ch)tutSet(o);
 if(!$('modal').hidden||mode||!$('room').hidden)return;
 if(!o.offered){o.offered=1;tutSet(o);tutOffer('main');return}
 for(const id of TSUBS)if(o.reach[id]&&!o.done[id]&&!TUTASK[id]){TUTASK[id]=1;tutOffer(id);return}}
function tutOffer(id){const T=TUTS[id],m=id==='main';modal(`<div data-notr><h1>${m?L2('Tutorial','Tutorial'):L2('Neues Tutorial','New tutorial')}: ${L2(T.n[0],T.n[1])}</h1><p>${m?L2('Ein kurzer Rundgang (etwa fünf Minuten) durch die wichtigsten Funktionen, in einem Übungsdorf. Dein Spielstand bleibt dabei unverändert.','A short tour (about five minutes) of the most important features, in a practice village. Your save stays unchanged.'):L2('Dein Dorf hat eine neue Stufe erreicht. Ein kurzes Tutorial in einem Übungsdorf zeigt dir, worum es geht. Dein Spielstand bleibt unverändert. Wenn du es jetzt nicht machst, fragt das Spiel beim nächsten Start wieder.','Your village has reached a new stage. A short tutorial in a practice village shows what it is about. Your save stays unchanged. If you skip it now, the game will ask again next time you start.')}</p><div class="row"><button class="btn" data-tutgo="${id}">${L2('Tutorial starten','Start tutorial')}</button><button class="btn light" data-close>${m?L2('Später (im Menü)','Later (in the menu)'):L2('Später','Later')}</button></div></div>`)}
function tutMenuHtml(){const o=tutGet(),dn=o.done||{};let h=`<div data-notr><h3>${L2('Tutorials','Tutorials')}</h3><div class="row"><button class="btn light" data-tutgo="main">${L2('Grundlagen','The basics')}${dn.main?' ✓':''}</button></div><p style="margin-top:8px"><b>${L2('Weitere Tutorials','More tutorials')}</b> · ${L2('werden frei, sobald du im Spiel so weit bist und sie einmal gemacht hast.','unlock once you reach that stage in the game and have done them once.')}</p><div class="row">`;
 for(const id of TSUBS){const T=TUTS[id],ok=!!dn[id];h+=`<button class="btn light" data-tutgo="${id}"${ok?'':' disabled style="opacity:.45"'}>${L2(T.n[0],T.n[1])}${ok?' ✓':''}</button>`}return h+'</div></div>'}
$('mC').addEventListener('click',e=>{const g=e.target.closest('[data-tutgo]');if(g&&!g.disabled){$('modal').hidden=true;tutStart(g.dataset.tutgo)}});
setTimeout(()=>tutReachCheck(true),1200);setInterval(()=>tutReachCheck(false),6000);

function tutTap(sx,sy){if(!TS)return false;const s=TS.steps[TS.i];if(!s||!s.tb)return false;const r=TS.r;if(!r||sx<r.x||sx>r.x+r.w||sy<r.y||sy>r.y+r.h)return false;const b=byT(s.tb);if(!b)return false;closeCard();if(b.burn){roomB=b.id;openPanel('bld');return true}openRoom(b);return true}
// Erster Start: nach der Sprachwahl gleich das Tutorial anbieten
function tutFirst(){const o=tutGet();if(o.offered)return;o.offered=1;tutSet(o);tutOffer('main')}
if(typeof seen!=='undefined'&&!seen&&typeof hasLang!=='undefined'&&hasLang)tutFirst();
$('mC').addEventListener('click',e=>{if(e.target.closest('[data-lang1]'))setTimeout(()=>{if(!$('modal').hidden)tutFirst()},0)});
// ---------- Installationsanleitung beim allerersten Öffnen (nur auf der echten Webseite, nicht als App) ----------
let BIP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;const b=document.getElementById('instGo');if(b)b.hidden=false});
function instGuide(force){let done=false;try{done=!!localStorage.getItem('fw_inst')}catch(e){}
 const app=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone;
 if(!force&&app&&location.protocol==='https:'&&window.top===window){stNote();return}
 if(!force&&(done||app||location.protocol!=='https:'||window.top!==window))return;if(!$('instCss')){const st=document.createElement('style');st.id='instCss';st.textContent='#inst ol{padding-left:22px;margin:6px 0}#inst li{margin:6px 0;line-height:1.35}#inst .ik{display:inline-block;padding:0 6px;border:1.5px solid currentColor;border-radius:6px;font-weight:600;line-height:1.3}';document.head.appendChild(st)}
 const de=(localStorage.getItem('frostwald_lang')||navigator.language||'de').toLowerCase().startsWith('de'),T=(a,b)=>de?a:b,ua=navigator.userAgent,
  ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),and=/Android/.test(ua),safari=ios&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
 let steps;
 if(ios)steps=T(`<ol><li>${safari?'':'Öffne diese Seite am besten in <b>Safari</b>. '}Tippe unten auf <b>Teilen</b> <span class="ik">□↑</span>. In neueren iOS-Versionen erst auf <b>•••</b>, dann auf <b>Teilen</b>.</li><li>Scrolle nach unten und wähle <b>„Zum Home-Bildschirm“</b>.</li><li>Lass <b>„Als Web-App öffnen“</b> eingeschaltet und tippe auf <b>Hinzufügen</b>.</li><li>Starte Frostwald ab jetzt über das neue Symbol auf dem Home-Bildschirm.</li></ol>`,
  `<ol><li>${safari?'':'Ideally open this page in <b>Safari</b>. '}Tap <b>Share</b> <span class="ik">□↑</span> at the bottom. On newer iOS versions tap <b>•••</b> first, then <b>Share</b>.</li><li>Scroll down and choose <b>“Add to Home Screen”</b>.</li><li>Keep <b>“Open as Web App”</b> switched on and tap <b>Add</b>.</li><li>From now on, start Frostwald from the new icon on your home screen.</li></ol>`);
 else if(and)steps=T(`<ol><li>Tippe oben rechts auf das Menü <span class="ik">⋮</span>.</li><li>Wähle <b>„App installieren“</b> oder <b>„Zum Startbildschirm hinzufügen“</b> und bestätige.</li><li>Starte Frostwald ab jetzt über das neue Symbol.</li></ol>`,
  `<ol><li>Tap the menu <span class="ik">⋮</span> at the top right.</li><li>Choose <b>“Install app”</b> or <b>“Add to Home screen”</b> and confirm.</li><li>From now on, start Frostwald from the new icon.</li></ol>`);
 else steps=T('<p>Am Computer kannst du in Chrome oder Edge rechts in der Adressleiste auf das Installieren-Symbol klicken. Am schönsten spielt es sich aber auf dem Handy.</p>','<p>On a computer you can click the install icon on the right of the address bar in Chrome or Edge. It plays best on a phone, though.</p>');
 const o=document.createElement('div');o.id='inst';o.setAttribute('data-notr','');
 o.style.cssText='position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;background:#1b2b52;padding:16px;overflow:auto';
 o.innerHTML=`<div class="pan" style="max-width:520px;width:100%;padding:16px 18px;max-height:100%;overflow:auto"><h1 style="margin:0 0 6px">${T('Frostwald installieren','Install Frostwald')}</h1>
  <p>${T('Frostwald läuft am besten als App auf dem Startbildschirm: im Vollbild, ohne Browserleiste und mit sicherem Spielstand. Das dauert eine halbe Minute.','Frostwald works best as an app on your home screen: full screen, no browser bar, and a safer save. It takes half a minute.')}</p>
  <h3 style="margin:10px 0 4px">${ios?'iPhone / iPad':and?'Android':T('Computer','Computer')}</h3>${steps}
  <p style="font-size:13px;opacity:.75">${ios?T('Wichtig: Spielstand im Browser und in der App sind getrennt. Am besten gleich installieren und dann nur noch die App benutzen.','Important: the browser and the app keep separate saves. Best install right away and then only use the app.'):T('Am besten gleich installieren und dann nur noch die App benutzen.','Best install right away and then only use the app.')}</p>
  <div class="row" style="margin:8px 0 0"><button class="btn" id="instGo" hidden>${T('Jetzt installieren','Install now')}</button><button class="btn light" id="instX">${T('Im Browser weiterspielen','Keep playing in the browser')}</button></div></div>
  <div class="pan" id="instW" style="display:none;max-width:520px;width:100%;padding:16px 18px;max-height:100%;overflow:auto"><h1 style="margin:0 0 6px">${T('Wirklich im Browser spielen?','Really play in the browser?')}</h1>
  <p>${T('Im Browser geht der Spielstand leichter verloren: beim Löschen von Browserdaten, im privaten Modus'+(ios?' oder wenn du die Seite ein paar Tage nicht öffnest':'')+'. Als App ist er sicherer.','In the browser your save is easier to lose: when browser data is cleared, in private mode'+(ios?' or if you do not open the page for a few days':'')+'. As an app it is safer.')}</p>
  <p style="font-size:13px;opacity:.8">${stTxt(T,ios)}</p>
  <div class="row" style="margin:8px 0 0"><button class="btn" id="instBack">${T('Doch installieren','Install after all')}</button><button class="btn light" id="instX2">${T('Im Browser spielen','Play in the browser')}</button></div></div>`;
 document.body.appendChild(o);if(BIP)$('instGo').hidden=false;
 $('instGo').onclick=async()=>{if(!BIP)return;BIP.prompt();try{const r=await BIP.userChoice;if(r&&r.outcome==='accepted'){try{localStorage.setItem('fw_inst','1')}catch(e){}o.remove()}}catch(e){}BIP=null;$('instGo').hidden=true};
 const box=o.firstElementChild;$('instX').onclick=()=>{box.style.display='none';$('instW').style.display=''};$('instBack').onclick=()=>{$('instW').style.display='none';box.style.display=''};
 $('instX2').onclick=()=>{try{localStorage.setItem('fw_inst','1');localStorage.setItem('fw_stnote','1')}catch(e){}o.remove()}}
// Wo der Spielstand liegt: einmal knapp erklären
function stTxt(T,ios){return ios?T('Gut zu wissen: Löschst du das App-Symbol, ist auch der Spielstand weg. Sichern kannst du ihn unter Menü → Spielstand → Exportieren.','Good to know: deleting the app icon also deletes the save. You can back it up under Menu → Save game → Export.')
 :T('Gut zu wissen: Der Spielstand liegt auch bei der App im Speicher deines Browsers. Den Cache leeren („Bilder und Dateien“) schadet nicht. Websitedaten löschen, den Speicher des Browsers leeren oder den Browser neu installieren löscht ihn, auch mit App. Sichern kannst du ihn unter Menü → Spielstand → Exportieren.','Good to know: even with the app, the save lives in your browser’s storage. Clearing the cache (“images and files”) is harmless. Clearing site data, clearing the browser’s storage or reinstalling the browser deletes it, even with the app. You can back it up under Menu → Save game → Export.')}
function stNote(){try{if(localStorage.getItem('fw_stnote'))return}catch(e){return}const de=(localStorage.getItem('frostwald_lang')||navigator.language||'de').toLowerCase().startsWith('de'),T=(a,b)=>de?a:b,ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const o=document.createElement('div');o.id='stn';o.setAttribute('data-notr','');o.style.cssText='position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;background:rgba(27,43,82,.75);padding:16px';
 o.innerHTML=`<div class="pan" style="max-width:480px;width:100%;padding:16px 18px"><h1 style="margin:0 0 6px">${T('Dein Spielstand','Your save')}</h1><p>${stTxt(T,ios)}</p><div class="row" style="margin:8px 0 0"><button class="btn" id="stnX">${T('Verstanden','Got it')}</button></div></div>`;
 document.body.appendChild(o);$('stnX').onclick=()=>{try{localStorage.setItem('fw_stnote','1')}catch(e){}o.remove()}}
instGuide();

// Verpasste Zeit nachrechnen, jetzt wo alle Teile geladen sind
try{initAdvance()}catch(e){console.error(e)}
try{fwStart()}catch(e){console.error(e)}
// 6.31: Fokusbewohner sind entfernt, darum auch kein Tutorial mehr dafür
try{delete TUTS.fokus}catch(e){}
