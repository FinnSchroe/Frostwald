const TSUBS=['kueste','kinder','minispiel','einrichten','haus','karte','kita','garten','markt','wege','felder','rat','schule','kontor','feuer','hafen','boote','exped'];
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
function tutGo(i){TS.i=i;TS.wait=0;TS.dn=0;TS.miss=0;TS.hid=0;TS.hk=0;TS.q=0;TS.lay=null;const s=TS.steps[i];if(!s){tutEnd(true);return}try{if(s.prep)s.prep()}catch(e){console.error(e)}TS.st=performance.now();tutDraw();setTimeout(()=>{if(!TS||TS.i!==i)return;const r=tutTarget(s);if(r&&r.el){const b=r.el.getBoundingClientRect(),sc=r.el.closest&&r.el.closest('#rB,#pB'),sb=sc&&sc!==r.el&&sc.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight)r.el.scrollIntoView({block:'center'});else if(sb&&(b.top<sb.top||b.bottom>sb.bottom))r.el.scrollIntoView({block:'nearest'})}},60)}
function tutEnd(done){const id=TS&&TS.id;const o=tutGet();o.lastAt=Date.now();if(done&&id){o.done=o.done||{};o.done[id]=1}tutSet(o);window.NOSAVE=true;location.reload()}
function tutUI(){if($('tutHi'))return;const st=document.createElement('style');st.textContent=`#tutHi{position:fixed;z-index:2600;border:3px solid #ffcf4a;border-radius:14px;box-shadow:0 0 0 4000px rgba(24,18,40,.55),0 0 18px 4px rgba(255,207,74,.8);pointer-events:none;transition:all .18s;animation:tutP 1.2s infinite}
#tutHi.none{border:0;animation:none;box-shadow:0 0 0 4000px rgba(24,18,40,.55)}
@keyframes tutP{50%{box-shadow:0 0 0 4000px rgba(24,18,40,.55),0 0 28px 9px rgba(255,207,74,.95)}}
#tutB{position:fixed;z-index:2601;box-sizing:border-box;width:min(440px,calc(100vw - 24px));padding:12px 14px;font-size:15px;line-height:1.35;display:flex;flex-direction:column;max-height:calc(100vh - 16px);max-height:calc(100dvh - 16px)}
#tutB .tx{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y}
#tutSA{position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
body.tutOn #pB,body.tutOn #rB,body.tutOn #mC,body.tutOn #rail{overflow:hidden!important;touch-action:none}
body.tutOn #toast{pointer-events:none}
body.tutOn .dd>div:last-child{max-height:min(320px,34vh)!important;touch-action:pan-y}
#tutB .tr{flex:none;display:flex;align-items:center;gap:8px;margin-top:10px}#tutB .tr span{flex:1;min-width:0;font-size:12.5px;line-height:1.2;color:var(--mute)}#tutB .btn{min-height:40px}#tutB .tq{flex:none;width:36px;min-height:36px;padding:0;font-size:15px}
@media (max-height:430px),(max-width:360px){#tutB{font-size:13.5px;padding:8px 11px;line-height:1.3}#tutB .tr{margin-top:6px}#tutB .btn{min-height:34px}#tutB .tq{min-height:34px;width:34px}}`;document.head.appendChild(st);
 const hi=document.createElement('div');hi.id='tutHi';document.body.appendChild(hi);const sa=document.createElement('div');sa.id='tutSA';document.body.appendChild(sa);const bb=document.createElement('div');bb.id='tutB';bb.className='pan';bb.setAttribute('data-notr','');document.body.appendChild(bb);
 const next=()=>{const s=TS.steps[TS.i];if(s&&s.last)tutEnd(true);else tutGo(TS.i+1)};
 bb.addEventListener('click',e=>{const G=q=>e.target.closest(q);if(G('[data-tquit]')){TS.q=1;TS.lay=null;tutDraw()}else if(G('[data-tstay]')){TS.q=0;TS.lay=null;tutDraw()}else if(G('[data-tleave]'))tutEnd(false);else if(G('[data-tskip],[data-tnext]'))next()});
 // Handy gedreht: alles neu anordnen
 addEventListener('resize',()=>{if(TS){TS.lay=null;TS.nw=-1;TS.sa=null;TS.st=Math.max(TS.st,performance.now()-2000);TS.hid=0;TS.miss=0}});
 document.body.classList.add('tutOn');requestAnimationFrame(tutTick)}
function tutDraw(){const s=TS.steps[TS.i],n=TS.steps.length,T=TUTS[TS.id],bb=$('tutB'),end=L2('Zurück in mein Dorf','Back to my village');
 if(TS.q){bb.innerHTML=`<div class="tx">${L2('Tutorial beenden? Du findest es jederzeit im <b>Menü</b> wieder.','Leave the tutorial? You can find it again in the <b>Menu</b> at any time.')}</div><div class="tr"><button class="btn" data-tstay style="flex:1">${L2('Weitermachen','Keep going')}</button><button class="btn light" data-tleave>${L2('Beenden','Leave')}</button></div>`;return}
 bb.innerHTML=`<div class="tx">${L2(s.t[0],s.t[1])}</div><div class="tr">${s.last&&s.next?'':`<button class="btn light tq" data-tquit aria-label="${L2('Tutorial beenden','Leave tutorial')}">✕</button>`}<span>${L2(T.n[0],T.n[1])} · ${TS.i+1}/${n}</span>${s.next?`<button class="btn" data-tnext>${s.last?end:L2('Weiter','Next')}</button>`:TS.skip===TS.i?`<button class="btn light" data-tskip>${s.last?end:L2('Überspringen','Skip')}</button>`:''}</div>`}
function tutTarget(s){if(!s)return null;if(s.tb){const b=byT(s.tb);return b&&shipRect(b)||bRect(b)}if(s.tt){const q=s.tt();if(!q)return null;const c=w2s(...W2(q[0]+.5,q[1]+.5)),w=HW*zoom*.9,h=HH*zoom*.9;return{x:c[0]-w,y:c[1]-h,w:w*2,h:h*2}}const e=s.hl?(typeof s.hl==='function'?s.hl():Q(s.hl)):s.el?(typeof s.el==='function'?s.el():Q(s.el)):null;if(!e)return null;let r=e.getBoundingClientRect();const sc=e.closest('#rB,#pB,#mC');if(sc&&sc!==e){const q=sc.getBoundingClientRect(),x=Math.max(r.left,q.left),y=Math.max(r.top,q.top),X=Math.min(r.right,q.right),Y=Math.min(r.bottom,q.bottom);if(X-x>8&&Y-y>8)r={left:x,top:y,width:X-x,height:Y-y}}return{x:r.left,y:r.top,w:r.width,h:r.height,el:e}}
// Ränder, die Kamera-Loch und Wischleiste freihalten
function tutSafe(){if(!TS.sa){const c=getComputedStyle($('tutSA'));TS.sa=[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].map(v=>parseFloat(v)||0)}return TS.sa}
// Ziel auf der Karte (6.79): Blase an einen Rand und die Karte so verschieben, dass das Ziel frei liegt, also weder unter der Blase noch unter Leisten und Fenstern.
// Passt es nirgends, wird die Karte etwas kleiner gezoomt.
function tutLayout(s,bb){const VW=innerWidth,VH=innerHeight,land=VW>VH*1.15,[st,sr,sb,sl]=tutSafe(),w=land?Math.min(440,Math.max(230,Math.round(VW*.4))):0;bb.style.width=w?w+'px':'';const bw=bb.offsetWidth,bh=bb.offsetHeight;
 const obs=[];for(const id of['hud','rail','mbar','panel','tmmW','hudR','rotB']){const e=$(id);if(!e||e.hidden)continue;for(const q of id==='hud'||id==='rail'?e.children:[e]){const r=q.getBoundingClientRect();if(r.width>2&&r.height>2&&r.right>0&&r.bottom>0&&r.left<VW&&r.top<VH)obs.push([r.left,r.top,r.right,r.bottom])}}
 const cy=clamp((VH-bh)/2,8+st,Math.max(8+st,VH-bh-8-sb)),cand=land?[[VW-bw-10-sr,cy],[10+sl,cy],[(VW-bw)/2,VH-bh-8-sb],[(VW-bw)/2,8+st]]:[[(VW-bw)/2,VH-bh-12-sb],[(VW-bw)/2,8+st],[(VW-bw)/2,64+st]];
 const gap=(r,o)=>Math.max(o[0]-r[2],r[0]-o[2],o[1]-r[3],r[1]-o[3]);
 const score=(r,O)=>{let g=Math.min(r[0]-sl,r[1]-st,VW-sr-r[2],VH-sb-r[3]);for(const o of O)g=Math.min(g,gap(r,o));return g};
 let last=null;for(let tr=0;tr<5;tr++){const c0=[cam.x,cam.y];let best=null;
  for(let k=0;k<cand.length;k++){const[bx,by]=cand[k],O=[...obs,[bx,by,bx+bw,by+bh]];cam.x=c0[0];cam.y=c0[1];const r=tutTarget(s);if(!r)return null;const hw=r.w/2,hh=r.h/2,x0=r.x+hw,y0=r.y+hh;let bp=null;
   const at=(x,y)=>Math.min(24,score([x-hw,y-hh,x+hw,y+hh],O))-Math.hypot(x-x0,y-y0)*.002;bp=[at(x0,y0),x0,y0];
   for(let y=hh;y<=VH-hh;y+=12)for(let x=hw;x<=VW-hw;x+=16){const v=at(x,y);if(v>bp[0])bp=[v,x,y]}
   cam.x-=(bp[1]-x0)/zoom;cam.y-=(bp[2]-y0)/zoom;clampCam();const q=tutTarget(s),v=Math.min(16,score([q.x,q.y,q.x+q.w,q.y+q.h],O))-k*.5;if(!best||v>best[0])best=[v,cam.x,cam.y,bx,by]}
  cam.x=best[1];cam.y=best[2];last={i:TS.i,x:best[3],y:best[4],w};if(best[0]>=2||zoom<.7)break;zoom*=.86}
 return last}
function tutTick(){if(!TS)return;const s=TS.steps[TS.i],hi=$('tutHi'),bb=$('tutB');
 {const ro=rotOn();hi.style.display=ro?'none':'';bb.style.display=ro?'none':'';if(ro){TS.st=performance.now();requestAnimationFrame(tutTick);return}}
 if(s){const r=tutTarget(s);TS.r=r;if(r){hi.className='';const p=5;hi.style.left=r.x-p+'px';hi.style.top=r.y-p+'px';hi.style.width=r.w+p*2+'px';hi.style.height=r.h+p*2+'px'}else{hi.className='none';hi.style.left='50%';hi.style.top='50%';hi.style.width='0';hi.style.height='0'}
  if(r&&(s.tb||s.tt)&&(TS.lay||(TS.lay=tutLayout(s,bb)))){const LY=TS.lay;bb.style.width=LY.w?LY.w+'px':'';bb.style.left=LY.x+'px';bb.style.top=LY.y+'px'}else{
  const[st,sr,sb,sl]=tutSafe(),bw=bb.offsetWidth,bh=bb.offsetHeight,VW=innerWidth,VH=innerHeight,L=8+sl,R=VW-bw-8-sr,T=8+st,B=VH-bh-8-sb,cx=v=>clamp(v,L,Math.max(L,R)),cy=v=>clamp(v,T,Math.max(T,B));let best=null,bs=1e18;const cs=[[(VW-bw)/2,B],[(VW-bw)/2,T],[L,(VH-bh)/2],[R,(VH-bh)/2],[L,B],[R,B],[L,T],[R,T]];
  if(r)cs.push([r.x+r.w+14,r.y+r.h/2-bh/2],[r.x-bw-14,r.y+r.h/2-bh/2],[r.x+r.w/2-bw/2,r.y-bh-14],[r.x+r.w/2-bw/2,r.y+r.h+14]);
  for(let[x,y]of cs){x=cx(x);y=cy(y);let ov=0;if(r){const ox=Math.max(0,Math.min(x+bw,r.x+r.w+10)-Math.max(x,r.x-10)),oy=Math.max(0,Math.min(y+bh,r.y+r.h+10)-Math.max(y,r.y-10));ov=ox*oy*1000}if(ov<bs){bs=ov;best=[x,y]}}
  // Einmal schmal, bleibt schmal (sonst springt die Blase zwischen zwei Breiten hin und her)
  if(r&&bs>0&&r.w*r.h<40000&&TS.nw!==TS.i){TS.nw=TS.i;TS.nwv=Math.min(440,Math.max(220,VW-(r.x+r.w)-30-sr))}bb.style.width=TS.nw===TS.i?TS.nwv+'px':'';
  bb.style.left=best[0]+'px';bb.style.top=best[1]+'px'}
  if(!s.next&&TS.skip!==TS.i&&!TS.dn&&!TS.q)tutStuck(s,r);
  if(s.done&&!TS.dn&&performance.now()-TS.st>250){let ok=false;try{ok=s.done()}catch(e){}if(ok){TS.dn=1;setTimeout(()=>{if(s.last)tutEnd(true);else tutGo(TS.i+1)},450)}}}
 requestAnimationFrame(tutTick)}
// 6.52 (Finn: im Bürgermeister-Tutorial kam man nicht weiter): Notausgang. Fehlt das Ziel 3 s lang, ist es 4 s lang verdeckt
// oder außerhalb des Bildschirms, oder tut sich 25 s lang nichts, erscheint in der Blase „Überspringen“. So bleibt niemand hängen.
function tutStuck(s,r){const n=performance.now(),age=n-TS.st;let bad=!r;
 if(r&&r.el&&age>1500&&(!TS.hk||n-TS.hk>400)){TS.hk=n;const b=r.el.getBoundingClientRect(),x=b.left+Math.min(b.width/2,40),y=b.top+Math.min(b.height/2,30);
  if(b.width<2||b.height<2||x<0||y<0||x>innerWidth||y>innerHeight)TS.hid=(TS.hid||0)+1;else{const hi=$('tutHi'),bb=$('tutB'),d0=hi.style.display,d1=bb.style.display;hi.style.display='none';bb.style.display='none';const top=document.elementFromPoint(x,y);hi.style.display=d0;bb.style.display=d1;const ok=top&&(r.el.contains(top)||(s.hl&&top.closest&&top.closest(typeof s.hl==='string'?s.hl:'#__')));TS.hid=ok?0:(TS.hid||0)+1}}
 if(r&&r.el)bad=(TS.hid||0)>=10;
 if(!bad)TS.miss=0;else if(!TS.miss)TS.miss=n;
 if(TS.miss&&n-TS.miss>3000||age>25000){TS.skip=TS.i;tutDraw()}}
// Eingaben außerhalb der markierten Stelle abfangen
const rotOn=()=>{const r=$('rot');return r&&!r.hidden};
function tutAllowed(e){if(!TS||typeof CFOK!=='undefined'&&CFOK)return true;if(rotOn())return!!(e.target.closest&&e.target.closest('#rot'));const t=e.target;if(t.closest&&t.closest('#tutB,#cfm'))return true;const s=TS.steps[TS.i];if(!s||s.next&&!s.done)return false;if(TS.dn||TS.q)return false;
 const r=TS.r;if(!r)return false;if(r.el){const ok=s.hl?(t.closest&&t.closest(typeof s.hl==='string'?s.hl:'#__')):r.el.contains(t);if(ok)return true}
 const x=e.clientX!=null?e.clientX:e.touches&&e.touches[0]?e.touches[0].clientX:null,y=e.clientY!=null?e.clientY:e.touches&&e.touches[0]?e.touches[0].clientY:null;
 if((s.tb||s.tt)&&x!=null&&t===cv)return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;return false}
for(const ev of['pointerdown','mousedown','touchstart','click','dblclick','wheel','contextmenu'])addEventListener(ev,e=>{if(TS&&!tutAllowed(e)){e.stopPropagation();e.stopImmediatePropagation();if(ev!=='touchstart'&&ev!=='pointerdown')e.preventDefault()}},{capture:true,passive:false});
for(const ev of['pointermove','touchmove'])addEventListener(ev,e=>{if(TS&&e.target===cv){e.stopImmediatePropagation();if(ev==='touchmove')e.preventDefault()}},{capture:true,passive:false});
setInterval(()=>{if(!TS)return;const r=TS.r,s0=TS.steps[TS.i];if(r&&r.el&&r.el.closest('#rail')&&!TS.dn&&s0&&!(s0.done&&s0.done())&&performance.now()-TS.st>400){const b=r.el.getBoundingClientRect(),hi=$('tutHi'),bb=$('tutB'),d0=hi.style.display,d1=bb.style.display;hi.style.display='none';bb.style.display='none';const top=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);hi.style.display=d0;bb.style.display=d1;if(top&&!r.el.contains(top)&&panel)closePanel()}if(r&&r.el){const b=r.el.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight||b.left<0||b.right>innerWidth)r.el.scrollIntoView({block:'center',inline:'center'})}},500);
addEventListener('keydown',e=>{if(TS&&!(e.target.closest&&e.target.closest('#tutB'))){e.stopPropagation();e.preventDefault()}},true);
function tutFreeSpot(t){const d=BT[t],ref=!S.tal&&byT('kraemer')||{x:START[0],y:START[1]},em=S.tal?null:byT('empty');let alt=null;for(let r=3;r<16;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const x=ref.x+i,y=ref.y+j;if(!inMap(x,y)||em&&Math.abs(x-em.x)+Math.abs(y-em.y)<6)continue;if(!canPlace(t,x,y,0,0)&&!canPlace(t,x,y,0,1)){let rd=false;for(let jj=0;jj<d.h;jj++)for(let ii=0;ii<d.w;ii++)if(inMap(x+ii,y+jj)&&ROAD[ix(x+ii,y+jj)])rd=true;if(rd)continue;if(ghost&&ghost.type===t){ghost.x=x;ghost.y=y;evalGhost();if(!ghost.ok||!ghost.path){alt=alt||[x,y];continue}}return[x,y]}}return alt}

// ---------- Angebote und Einstellungen ----------
// 6.97 (Finn: ein Tutorial kommt wieder, bis es einmal gemacht wurde). Angeboten wird nur in einem ruhigen Moment und nie mehrere kurz hintereinander:
// gerade frei Gewordenes nach höchstens TGAP (das Küsten-Tutorial sofort nach dem Gründen), Älteres und Weggeklicktes mit TGAP2 Abstand, dasselbe Tutorial höchstens einmal in 24 Stunden.
// Küsten-Tutorials nur an der Küste, alle anderen nur daheim. Die Grundlagen kommen wieder, solange das Dorf klein ist (TMAIN).
const TGAP=10*60e3,TGAP2=30*60e3,TAGAIN=24*3600e3,TMAIN=20;let TTOUCH=0;
for(const ev of['pointerdown','touchstart','wheel'])addEventListener(ev,()=>{TTOUCH=Date.now()},{capture:true,passive:true});
function tutCalm(){return $('modal').hidden&&!mode&&$('room').hidden&&!panel&&!document.hidden&&!cfOpen()&&!rotOn()&&!$('inst')&&!$('stn')&&(!$('card')||$('card').hidden)&&!($('tbig')&&!$('tbig').hidden)&&Date.now()-TTOUCH>2500}
const tutHere=id=>(TUTS[id].at==='kueste')===!!S.tal;
let TRCHK=0;
function tutReachCheck(boot){if(TS||window.TUT||window.NOSAVE||window.VISIT)return;const o=tutGet();o.reach=o.reach||{};o.done=o.done||{};o.ask=o.ask||{};let ch=false;const now=Date.now();
 // Bis 6.95 bekamen Dörfer über 12 Einwohner einige Tutorials nie angeboten (n 99): zurücksetzen
 if(!o.v3){o.v3=1;ch=true;for(const id in o.ask)if(o.ask[id].n>=99)delete o.ask[id]}
 // reach = Zeitpunkt, seit wann es frei ist (alte Einträge: 1)
 if(now-TRCHK>5500||now<TRCHK){TRCHK=now;for(const id of TSUBS){try{if(!o.reach[id]&&tutHere(id)&&TUTS[id].reach()){o.reach[id]=now;ch=true}}catch(e){}}}if(ch)tutSet(o);
 if(boot?!$('modal').hidden||mode||!$('room').hidden:!tutCalm())return;
 if(!o.offered){o.offered=1;o.lastAt=now;o.ask.main={n:1,at:now};tutSet(o);tutOffer('main');return}
 if(boot)return;
 const id=tutNext(o,now);if(!id)return;const a=o.ask[id]||{n:0};o.ask[id]={n:a.n+1,at:now};o.lastAt=now;tutSet(o);tutOffer(id)}
// Was jetzt dran ist: erst gerade frei Gewordenes (Neuestes zuerst), dann noch nie Gezeigtes, dann Weggeklicktes (am längsten her zuerst)
function tutNext(o,now){const gap=now-(o.lastAt||0),L=[];if(gap<0)return'';
 for(const id of['main',...TSUBS]){if(o.done[id]||(id==='main'?S.tal||!isMain()||pop()>TMAIN:!o.reach[id]||!tutHere(id)))continue;const a=o.ask[id]||(id==='main'?{n:1,at:0}:{n:0,at:0}),fr=!a.n&&now-o.reach[id]<TAGAIN;
  if(a.n&&now-a.at<TAGAIN||!(TUTS[id].now&&!a.n)&&gap<(fr?TGAP:TGAP2))continue;L.push([fr?0:a.n?2:1,fr?-o.reach[id]:a.at,id])}
 L.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return L.length?L[0][2]:''}
function tutOffer(id){const T=TUTS[id],m=id==='main';modal(`<div data-notr><h1>${m?L2('Tutorial','Tutorial'):L2('Neues Tutorial','New tutorial')}: ${L2(T.n[0],T.n[1])}</h1>${T.why?`<p><b>${L2(T.why[0],T.why[1])}</b></p>`:''}<p>${m?L2('Ein kurzer Rundgang (etwa fünf Minuten) durch die wichtigsten Funktionen, in einem Übungsdorf. Dein Spielstand bleibt dabei unverändert. Alle Tutorials findest du jederzeit unter <b>Menü</b>.','A short tour (about five minutes) of the most important features, in a practice village. Your save stays unchanged. You can find all tutorials under <b>Menu</b> at any time.'):L2('Ein kurzes Tutorial in einem Übungsdorf zeigt dir, wie es geht. Dein Spielstand bleibt unverändert, und du findest es jederzeit unter <b>Menü</b>. Mit „Später“ kommt es an einem anderen Tag wieder, bis du es einmal gemacht hast.','A short tutorial in a practice village shows you how it works. Your save stays unchanged, and you can find it under <b>Menu</b> at any time. With “Later” it comes back another day until you have done it once.')}</p><div class="row"><button class="btn" data-tutgo="${id}">${L2('Tutorial starten','Start tutorial')}</button><button class="btn light" data-close>${L2('Später','Later')}</button></div></div>`)}
function tutMenuHtml(){const o=tutGet(),dn=o.done||{},rc=o.reach||{};let h=`<div data-notr><div data-tutmenu><h3>${L2('Tutorials','Tutorials')}</h3><div class="row"><button class="btn light" data-tutgo="main">${L2('Grundlagen','The basics')}${dn.main?' ✓':''}</button></div></div><p style="margin-top:8px"><b>${L2('Weitere Tutorials','More tutorials')}</b> · ${L2('werden frei, sobald du im Spiel so weit bist.','unlock once you reach that stage in the game.')}</p><div class="row" style="flex-wrap:wrap">`,lock='';
 for(const id of TSUBS){const T=TUTS[id];if(dn[id]||rc[id])h+=`<button class="btn light" data-tutgo="${id}">${L2(T.n[0],T.n[1])}${dn[id]?' ✓':''}</button>`;else lock+=`<li>${L2(T.n[0],T.n[1])}: ${L2(T.wann[0],T.wann[1])}</li>`}
 return h+'</div>'+(lock?`<p class="lt" style="margin:8px 0 2px"><b>${L2('Noch nicht frei','Not unlocked yet')}</b></p><ul class="lt" style="margin:0;padding-left:18px">${lock}</ul>`:'')+'</div>'}
$('mC').addEventListener('click',e=>{const g=e.target.closest('[data-tutgo]');if(g&&!g.disabled){$('modal').hidden=true;tutStart(g.dataset.tutgo)}});
setTimeout(()=>tutReachCheck(true),1200);setInterval(()=>tutReachCheck(false),2000);

function tutTap(sx,sy){if(!TS)return false;const s=TS.steps[TS.i];if(!s||!s.tb)return false;const r=TS.r;if(!r||sx<r.x||sx>r.x+r.w||sy<r.y||sy>r.y+r.h)return false;const b=byT(s.tb);if(!b)return false;closeCard();if(b.burn){roomB=b.id;openPanel('bld');return true}openRoom(b);return true}
// Erster Start: nach der Sprachwahl gleich das Tutorial anbieten
function tutFirst(){const o=tutGet();if(o.offered)return;o.offered=1;o.lastAt=Date.now();o.ask=o.ask||{};o.ask.main={n:1,at:Date.now()};tutSet(o);tutOffer('main')}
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
if(window.LOADV){try{if(switchVillage(LOADV)){updSeason();centerCam();updHud()}}catch(e){console.error(e)}window.LOADV=0}
try{initAdvance()}catch(e){console.error(e)}
try{fwStart()}catch(e){console.error(e)}
