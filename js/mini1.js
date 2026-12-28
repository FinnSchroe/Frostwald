// Minispiele in den Gewerben (5.76). Erstes Spiel: Strohballen stapeln im Bauernhof.
// Regeln (Finn, 8. Dezember 2026): 12 Lohnrunden pro ECHTEM Tag über alle Gewerbe. Je Gewerbeart: bei einer Art mit Spiel alle 12, bei zwei je 6, ab drei je höchstens 4.
// Nur mit Personal. Die 12 Runden bringen zusammen höchstens 0,7 × (bis 5.82: 1,2 ×) den Preis der günstigsten Kate (costOf('kate')), je Runde anteilig nach Leistung.
// Danach weiter spielbar: 3 Extrarunden je Art und Tag geben allen Angestellten dieser Art bis zu +2 Zufriedenheit (nicht über 90), danach nur noch zum Spaß.
const MGN=12,MGX=3,MGSAT=2,MGSATCAP=90,MGPAY=.7; // 5.83 (Finn): 0,7 statt 1,2 Katen am Tag
const MINIG={hof:{n:['Strohballen stapeln','Stacking straw bales']}};
const mgL=(de,en)=>LANG==='en'?en:de;
function mgDay(){const d=new Date(now());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function mgState(){const k=mgDay();if(!S.mg||S.mg.d!==k)S.mg={d:k,n:{},x:{}};return S.mg}
function mgTypes(){return Object.keys(MINIG).filter(t=>S.b.some(b=>b.type===t&&built(b)))}
function mgPer(){const k=mgTypes().length;return k<=1?MGN:k===2?MGN/2:4}
function mgUsed(){return Object.values(mgState().n).reduce((a,b)=>a+b,0)}
function mgLeft(t){const m=mgState();return Math.max(0,Math.min(MGN-mgUsed(),mgPer()-(m.n[t]||0)))}
function mgXLeft(t){return Math.max(0,MGX-(mgState().x[t]||0))}
const mgRoundMax=()=>MGPAY*costOf('kate')/MGN;
const mgStaff=b=>!b.dec&&workers(b).length>0;
const mgCrew=t=>S.p.filter(p=>!p.kid&&p.job!=null&&(byId(p.job)||{}).type===t);
function mgMode(t){return mgLeft(t)>0?'pay':mgXLeft(t)>0?'sat':'free'}

// Turm-Modell: Scherung + Pendel + Wind, runde Kanten rutschen nach außen
const MGS={W:14,BW:1.6,BH:.9,cfg:{n:12,wob:2,round:1},
 make(cfg,rnd){rnd=rnd||Math.random;const c=Object.assign({},this.cfg,cfg||{}),g={c,rnd,t:0,heaps:[],tower:[],x0:null,th:0,tv:0,wind:0,over:0,won:0,settle:0,stacked:0};
  for(let tries=0;tries<400;tries++){g.heaps=[];let left=c.n,ok=true;const zc=1.4+rnd()*(this.W-2.8);
   while(left>0){const k=Math.min(left,1+Math.floor(rnd()*(c.n>13?4:3)));let x,f=0;
    for(f=0;f<60;f++){x=1+rnd()*(this.W-2);if(Math.abs(x-zc)>this.BW*1.08&&g.heaps.every(h=>Math.abs(h.x-x)>this.BW+.12))break}
    if(f>=60){ok=false;break}g.heaps.push({x,b:Array.from({length:k},()=>({ox:(rnd()-.5)*.24,r:(rnd()-.5)*.06,s:rnd()*1e6|0}))});left-=k}
   if(ok)break}
  return g},
 loose(g){return g.heaps.reduce((s,h)=>s+h.b.length,0)},
 xs(g){const r=[];let x=g.x0;for(const b of g.tower){x+=b.dx;r.push(x)}return r},
 xd(g){return this.xs(g).map((x,i)=>x+g.th*this.BH*(i+.5))},
 topX(g){const d=this.xd(g);return d[d.length-1]},
 topY(g){return g.tower.length*this.BH},
 lim(g,j){return this.BW/2*(j===0?1-.2*g.c.round:1-.35*g.c.round)},
 fail(g){const d=this.xd(g),n=d.length;let sum=0;for(let j=n-1;j>=0;j--){sum+=d[j];const com=sum/(n-j),sc=j===0?g.x0:d[j-1];if(Math.abs(com-sc)>this.lim(g,j))return j}return -1},
 canBase(g,x){return x>this.BW/2&&x<this.W-this.BW/2&&g.heaps.every(h=>!h.b.length||Math.abs(h.x-x)>=this.BW*.98)},
 place(g,x,vx,bale){const w=this.BW;
  if(!g.tower.length){g.x0=x;g.tower.push(Object.assign({},bale,{dx:0}));g.stacked=1;return 'ok'}
  let dx=x-this.topX(g);const r=Math.abs(dx)/w;if(r>.25)dx+=Math.sign(dx)*(r-.25)*w*g.c.round*1.1;
  const n=g.tower.length;dx-=g.th*this.BH;g.tower.push(Object.assign({},bale,{dx}));
  g.tv+=g.c.wob*(.05*(dx/w)*Math.sqrt(n)+.004*vx+.01*(g.rnd()-.5));
  if(this.fail(g)===g.tower.length-1){g.tower.pop();g.tv+=g.c.wob*.06*Math.sign(dx)*Math.sqrt(n);return 'off'}
  g.stacked=g.tower.length;return 'ok'},
 step(g,dt){const n=g.tower.length;g.t+=dt;if(g.over||n<1)return null;
  const c=g.c,w2=30/(1+.15*n),om=Math.sqrt(w2),xs=this.xs(g),com=xs.reduce((a,b)=>a+b,0)/n,lean=c.wob*.02*n*(com-g.x0)/this.BW,sig=c.wob*(.2+.09*n)*(n>1?1:.2);
  g.wind+=((g.rnd()+g.rnd()+g.rnd()-1.5)*2*sig-g.wind)*Math.min(1,dt*2.2);
  g.tv+=(-w2*(g.th-lean)-2*.09*om*g.tv+g.wind)*dt;g.th+=g.tv*dt;
  const f=this.fail(g);if(f>=0){g.over=1;g.failAt=f;g.stacked=Math.max(0,n-1);return 'fall'} // der oberste zählt nur, wenn der Turm hält
  if(!this.loose(g)&&!g.held){g.settle+=dt;if(g.settle>2.2){g.won=1;g.over=1;return 'win'}}
  return null}};


// Rahmen für alle Minispiele: Fenster, Zählen, Lohn, Ergebnis. Jedes Spiel in MINIG[t].g liefert new(R), frame(R,c,dt,t), down/move/up(R,x,y) in Bildschirmpunkten, hud(R).
let MGON=null,MGV=null;
{const st=document.createElement('style');st.textContent='.mgbar{margin:0 0 10px}.mgbar .btn{max-width:100%}.mgbar span{display:block;font-size:14px;opacity:.85;margin-top:4px}';document.head.appendChild(st)}
function mgEl(){let o=$('mg');if(o)return o;o=document.createElement('div');o.id='mg';o.hidden=true;
 o.innerHTML='<div class="mgh"><b id="mgT"></b><span class="mgs" id="mgS"></span><span class="mgs" id="mgZ"></span><button class="btn light" id="mgQ" aria-label="Erklärung">?</button><button class="btn light" id="mgX" aria-label="Schließen">✕</button></div><div class="mgw"><canvas id="mgc"></canvas><div id="mgHint"></div><div id="mgI" hidden><div class="pan mgbox"><h2 id="mgIT"></h2><p id="mgIP"></p><ol id="mgIL"></ol><div class="row"><button class="btn" id="mgIGo"></button></div></div></div><div id="mgO" hidden><div class="pan mgbox"><h2 id="mgOT"></h2><div class="mgbig" id="mgOB"></div><p id="mgOP"></p><p id="mgOL"></p><div class="row"><button class="btn" id="mgA"></button><button class="btn light" id="mgB"></button></div></div></div></div>';
 const st=document.createElement('style');st.textContent='#mg{position:fixed;inset:0;z-index:2400;background:#241d33;display:flex;flex-direction:column;padding:calc(var(--st,0px) + 6px) calc(var(--sr,0px) + 8px) calc(var(--sb,0px) + 8px) calc(var(--sl,0px) + 8px)}#mg[hidden]{display:none}#mg .mgh{display:flex;align-items:center;gap:10px;color:#f4ecff;padding:0 4px 6px}#mg .mgh b{font-size:17px;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#mg .mgh .btn{flex:none;padding:6px 12px;color:#3a2616}#mg .mgs{font-variant-numeric:tabular-nums;opacity:.85;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}@media (max-width:480px){#mgZ{display:none}}#mg .mgw{position:relative;flex:1;border-radius:14px;overflow:hidden}#mgc{position:absolute;inset:0;width:100%;height:100%;touch-action:none}#mgHint{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:rgba(255,250,238,.93);color:#3a2616;padding:7px 16px;border-radius:16px;font-size:14px;line-height:1.35;pointer-events:none;transition:opacity .4s;width:max-content;max-width:min(92%,520px);box-sizing:border-box;text-align:center}#mgI{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(20,14,30,.55);overflow:auto}#mgI[hidden]{display:none}#mgI .mgbox{max-width:440px;max-height:100%;overflow:auto;box-sizing:border-box}#mgI ol{margin:8px 0 12px;padding-left:20px}#mgI li{margin:5px 0;line-height:1.35}#mgI .mgbox>.row{position:sticky;bottom:-14px;background:inherit;padding:8px 0 4px;margin:0}@media (orientation:landscape) and (max-height:520px){#mg #mgI .mgbox{max-width:760px}#mgI ol{columns:2;column-gap:22px}#mgI li{break-inside:avoid}}#mgO{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:12px;background:linear-gradient(rgba(20,14,30,.55),rgba(20,14,30,0) 75%)}#mgO[hidden]{display:none}@media(orientation:landscape){#mgO.side{justify-content:flex-end;background:linear-gradient(90deg,rgba(20,14,30,0) 40%,rgba(20,14,30,.5))}#mgO.side .mgbox{max-width:340px}}#mg .mgbox{max-width:380px;width:100%;padding:14px 18px}#mg .mgbox h2{margin:0;font-size:20px}#mg .mgbig{font-size:36px;font-weight:600;margin:4px 0;font-variant-numeric:tabular-nums;color:#b8741a}#mg .mgbig small{font-size:18px;font-weight:500}#mg .mgbox p{margin:4px 0}';
 document.head.appendChild(st);document.body.appendChild(o);
 $('mgX').onclick=()=>{const R=MGON;if(!R)return;if(R.counted&&!R.done)cfAsk(mgL('Runde abbrechen? Sie zählt trotzdem als gespielt und bringt nichts.','Stop this round? It still counts as played and earns nothing.'),mgClose);else mgClose()};
 $('mgA').onclick=()=>{if(MGON)mgNew(MGON.b)};$('mgQ').onclick=()=>{if(MGON&&!MGON.done)mgIntro(MGON.t)};$('mgIGo').onclick=()=>{$('mgI').hidden=true;mgSeen(MGON&&MGON.t,1)};$('mgB').onclick=mgClose;
 const cv=$('mgc'),xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointerdown',e=>{const R=MGON;if(!R||R.done||!MGV&&!R.cw)return;const[x,y]=xy(e);if(R.G.down(R,x,y)){mgBegin();cv.setPointerCapture(e.pointerId);e.preventDefault()}});
 cv.addEventListener('pointermove',e=>{const R=MGON;if(R&&!R.done&&R.G.move){const[x,y]=xy(e);R.G.move(R,x,y)}});
 const up=e=>{const R=MGON;if(R&&!R.done&&R.G.up){const[x,y]=xy(e);R.G.up(R,x,y)}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 return o}
function mgOpen(b){if(!MINIG[b.type])return;if(!mgStaff(b)){toast(mgL('Ohne Personal geht das nicht.','Not without staff.'));return}mgEl().hidden=false;mgNew(b);requestAnimationFrame(mgFrame)}
function mgClose(){if(MGON&&MGON.counted&&!MGON.done){MGON.done=1;save()}MGON=null;if($('mg'))$('mg').hidden=true;if(typeof rerender==='function')rerender()}
function mgNew(b){const t=b.type,G=MINIG[t].g;MGON={b,t,G,t0:null,counted:false,done:0,mode:mgMode(t),last:performance.now(),hint:0};
 $('mgT').textContent=mgL(MINIG[t].n[0],MINIG[t].n[1]);$('mgO').hidden=true;G.new(MGON);
 const m=MGON.mode,mx=mgRoundMax(),how=mgL(MINIG[t].how[0],MINIG[t].how[1]);
 $('mgI').hidden=true;const pl=m==='pay'?mgL(`Diese Runde bringt bis zu ${fmtP(mx)} Punkte.`,`This round pays up to ${fmtP(mx)} points.`):m==='sat'?mgL(`Ohne Lohn: macht die Leute in diesem Betrieb zufriedener.`,`No pay: cheers up the workers of this business.`):mgL('Nur zum Spaß.','Just for fun.');
 if(!mgSeen(t))mgIntro(t);else mgHint(pl,3);mgHud()}
// Erklärung einmal je Spiel (merkt sich das Gerät), jederzeit über „?“; Spielhinweise danach nur einmal je Sitzung (mgTip)
function mgSeen(t,set){let o={};try{o=JSON.parse(localStorage.getItem('fw_mgseen')||'{}')}catch(e){}if(set&&t){o[t]=1;try{localStorage.setItem('fw_mgseen',JSON.stringify(o))}catch(e){}}return!!o[t]}
function mgIntro(t){const R=MGON,m=R?R.mode:mgMode(t),mx=mgRoundMax(),G=MINIG[t];$('mgIT').textContent=mgL('So geht’s: ','How to play: ')+mgL(G.n[0],G.n[1]);
 $('mgIP').textContent=m==='pay'?mgL(`Eine Runde bringt bis zu ${fmtP(mx)} Punkte, je nachdem wie gut du bist. Auch eine schwache Runde bringt etwas.`,`A round pays up to ${fmtP(mx)} points depending on how well you do. Even a weak round earns something.`):m==='sat'?mgL('Die Lohnrunden für heute sind aufgebraucht. Diese Runde macht die Leute in genau diesem Betrieb zufriedener.','Today’s paid rounds are used up. This round cheers up the workers of exactly this business.'):mgL('Heute nur noch zum Spaß.','Just for fun for the rest of today.');
 $('mgIL').innerHTML=(LANG==='en'?G.steps[1]:G.steps[0]).map(x=>'<li>'+esc(x)+'</li>').join('');$('mgIGo').textContent=mgL('Los geht’s','Let’s go');$('mgHint').style.opacity=0;$('mgI').hidden=false}
const MGTIP=new Set();function mgTip(k,s,sec){if(MGTIP.has(k))return;MGTIP.add(k);mgHint(s,sec)}
// 6.30 (Finn): Spiele mit Anzeigen am oberen Rand geben mit G.hintTop(R) an, wo der Hinweis stehen soll, damit er sie nicht verdeckt
function mgHint(s,sec){const h=$('mgHint');h.textContent=s;h.style.opacity=1;let tp=10;try{if(MGON&&MGON.G.hintTop&&!MGON.cw){const r=$('mgc').getBoundingClientRect();if(r.width){MGON.cw=r.width;MGON.ch=r.height}}if(MGON&&MGON.G.hintTop&&MGON.cw)tp=MGON.G.hintTop(MGON)}catch(e){}h.style.top=tp+'px';if(MGON)MGON.hint=sec}
function mgHud(){const R=MGON;if(!R)return;$('mgS').textContent=R.G.hud(R);const s=R.t0==null?0:Math.floor(((R.end||performance.now())-R.t0)/1000);$('mgZ').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
// Runde zählt ab der ersten Berührung im Spiel
function mgBegin(){const R=MGON;if(!R||R.counted)return;R.counted=true;R.t0=performance.now();R.mode=mgMode(R.t);const m=mgState();
 if(R.mode==='pay')m.n[R.t]=(m.n[R.t]||0)+1;else if(R.mode==='sat')m.x[R.t]=(m.x[R.t]||0)+1;save()}
// Lohn bzw. Zufriedenheit für eine Runde mit Leistung f (0 bis 1); gilt für alle Minispiele
function mgPayout(R,f){R.f=f;let big,L;
 if(R.mode==='pay'){const mx=mgRoundMax(),amt=Math.round(mx*f*10)/10;S.pts+=amt;R.amt=amt;updHud();big='+'+fmtP(amt)+' <small>'+mgL('Punkte','points')+'</small>';
  L=mgL(`Schon in deiner Kasse. Höchstens ${fmtP(mx)} je Runde. Heute noch ${mgLeft(R.t)} Lohnrunden hier frei.`,`Already in your funds. At most ${fmtP(mx)} per round. ${mgLeft(R.t)} paid rounds left here today.`);if(amt>0)toast(mgL(`+${fmtP(amt)} Punkte aus dem Minispiel`,`+${fmtP(amt)} points from the mini-game`))}
 else if(R.mode==='sat'){const gain=Math.round(MGSAT*f*10)/10,crew=workers(R.b).filter(p=>!p.kid);let k=0;for(const p of crew)if(p.sat<MGSATCAP&&gain>0){p.sat=Math.min(MGSATCAP,p.sat+gain);k++}
  big=mgL('Laune','Mood')+' +'+(LANG==='en'?gain:String(gain).replace('.',','));
  L=mgL(`Für ${k} ${k===1?'Person':'Leute'} aus genau diesem Betrieb${k<crew.length?' (wer schon sehr zufrieden ist, bekommt nichts mehr)':''}. Heute noch ${mgXLeft(R.t)} solche Runden.`,`For ${k} ${k===1?'person':'people'} from exactly this business${k<crew.length?' (anyone already very happy gets nothing more)':''}. ${mgXLeft(R.t)} such rounds left today.`)}
 else{big=mgL('Nur zum Spaß','Just for fun');L=mgL('Heute bringt das nichts mehr.','Nothing more to gain today.')}
 save();return[big,L]}
// Rundenende: f = Leistung 0 bis 1, title und detail vom Spiel
function mgEnd(title,f,detail){const R=MGON;if($('mgO'))$('mgO').classList.toggle('side',!!(R&&R.G.side));if(!R||R.done)return;if(!R.counted)mgBegin();R.done=1;R.end=performance.now();const[big,L]=mgPayout(R,f),sec=Math.floor((R.end-(R.t0||R.end))/1000);
 $('mgOT').textContent=title;$('mgOB').innerHTML=big;$('mgOP').textContent=detail+' · '+Math.round(f*100)+' % · '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');$('mgOL').textContent=L;
 $('mgA').textContent=mgL('Nochmal','Again');$('mgB').textContent=mgL('Zurück','Back');mgHud();setTimeout(()=>{if(MGON===R)$('mgO').hidden=false},300)}
function mgFrame(ms){const R=MGON;if(!R||$('mg').hidden)return;const cv=$('mgc'),r=cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
 if(cv.width!==Math.round(r.width*dpr)||cv.height!==Math.round(r.height*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr)}
 const dt=Math.min(.05,(ms-R.last)/1000)||0;R.last=ms;const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);R.G.frame(R,c,dt,ms/1000,r.width,r.height);
 if(R.hint>0){R.hint-=dt;if(R.hint<=0)$('mgHint').style.opacity=0}if(!R.done)mgHud();requestAnimationFrame(mgFrame)}
const mgStraw=s=>{let a=Math.abs(Math.round(s))%2147483646+1;const r=()=>(a=(a*16807)%2147483647)/2147483647,o=[];for(let i=0;i<24;i++)o.push([r()-.5,r()-.5,(r()-.5)*.5,r()<.5]);return o};

// Gemeinsame Zeichnung: Maße in Metern. MGV={W,H,s,ox,fy}: s Pixel je Meter, ox Bildschirm-x von Meter 0, fy Bildschirm-y des Bodens
const mgP=(x,y)=>[MGV.ox+x*MGV.s,MGV.fy-y*MGV.s];
const mgRect=(c,x0,y0,x1,y1,col)=>{const a=mgP(x0,y1),b=mgP(x1,y0);c.fillStyle=col;c.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1])};
const mgBeam=(c,x0,z0,x1,z1,wd,col)=>{const a=mgP(x0,z0),b=mgP(x1,z1);c.strokeStyle=col;c.lineWidth=wd*MGV.s;c.lineCap='butt';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()};
// Fenster wie in room.js: Himmel nach Tageszeit, Sterne, Nordlicht, Boden nach Jahreszeit, Tanne, Schnee oder Regen
function mgWindow(c,x0,z0,x1,z1,t,n,wx){const s=MGV.s,A=mgP(x0,z1),B=mgP(x1,z0),w=B[0]-A[0],h=B[1]-A[1];if(B[0]<0||A[0]>MGV.W)return;
 c.save();c.beginPath();c.rect(A[0],A[1],w,h);c.clip();const sky=c.createLinearGradient(0,A[1],0,B[1]);sky.addColorStop(0,mix('#8fb6e0','#08102a',n));sky.addColorStop(1,mix('#e6eef7','#1b2b52',n));c.fillStyle=sky;c.fillRect(A[0],A[1],w,h);
 if(n>.3){c.fillStyle='#fff';for(let i=0;i<12;i++)c.fillRect(A[0]+hsh(i,1)*w,A[1]+hsh(i,2)*h*.6,1.5,1.5)}
 if(wx.aur*n>.05){c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.strokeStyle=`rgba(80,255,170,${.35*wx.aur*n})`;c.lineWidth=h*.12;c.beginPath();for(let i=0;i<=20;i++){const x=A[0]+w*i/20,y=A[1]+h*(.18+k*.09)+Math.sin(i*.6+t*.5+k)*h*.05;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.globalCompositeOperation='source-over'}
 c.fillStyle=SNO()?'#f4f8fd':GRASS[SEA][0];c.beginPath();c.moveTo(A[0],B[1]);for(let i=0;i<=12;i++)c.lineTo(A[0]+w*i/12,B[1]-h*(.2+Math.sin(i*1.3)*.05));c.lineTo(B[0],B[1]);c.fill();
 const oL=LW;LW=Math.max(1,s/40);drawTree(c,A[0]+w*.68,B[1]-h*.16,h/95,.8,false);LW=oL;
 if(wx.snow>.05||wx.rain>.05){const rn=wx.rain>.05;c.fillStyle='#fff';for(let i=0;i<(rn?26:18);i++){const fx=A[0]+((hsh(i,3)+(rn?0:Math.sin(t+i)*.02))%1)*w,fy=A[1]+((t*(rn?1.5:.3)*(1+wx.storm)+hsh(i,4))%1)*h;c.fillRect(fx,fy,rn?1:2,rn?5:2)}}
 c.restore();c.strokeStyle='#f7f1e6';c.lineWidth=Math.max(2,s*.05);c.strokeRect(A[0],A[1],w,h);c.beginPath();c.moveTo(A[0]+w/2,A[1]);c.lineTo(A[0]+w/2,B[1]);c.moveTo(A[0],A[1]+h/2);c.lineTo(B[0],A[1]+h/2);c.stroke()}
const mgNight=()=>1-daylight(gNow()%24);
// Holzwand eines langen Gebäudes von innen, Abschnitte alle sec Meter (Pfosten, Fenster, Laterne), Heuboden ab LZ. x0/x1: sichtbarer Bereich in Metern
function mgWall(c,t,opt){const V=MGV,s=V.s,n=mgNight(),wx=weather(gNow()),EZ=3.4,LZ=opt.loft||6.9,sec=opt.sec,x0=(0-V.ox)/s,x1=(V.W-V.ox)/s,TOP=mgP(0,LZ)[1];
 c.fillStyle=opt.wall||'#9a5e40';c.fillRect(0,0,V.W,V.fy);
 c.strokeStyle='rgba(50,25,10,.22)';c.lineWidth=Math.max(1,s/50);for(let z=.35;z<LZ;z+=.35){const y=mgP(0,z)[1];c.beginPath();c.moveTo(0,y);c.lineTo(V.W,y);c.stroke()}
 for(let i=0;i<50;i++){const p=mgP(x0+hsh(i,21)*(x1-x0),hsh(i,22)*LZ);c.fillStyle='rgba(60,30,12,.12)';c.fillRect(p[0],p[1],Math.max(2,s*.12),Math.max(1,s*.02))}
 mgBeam(c,x0-1,EZ,x1+1,EZ,.26,'#6a3a24');
 const k0=Math.floor((x0-sec)/sec),k1=Math.ceil(x1/sec);
 for(let k=k0;k<=k1;k++){const b=k*sec,posts=[b-1.4,b+opt.play+1.4,b+opt.play+1.4+(sec-opt.play-2.8)/2];
  for(const px of posts){mgBeam(c,px,0,px,LZ,.22,'#7a4b2e')}
  mgBeam(c,b-1.4,EZ-.1,b-.2,EZ-1.2,.14,'#7a4b2e');mgBeam(c,b+opt.play+1.4,EZ-.1,b+opt.play+.2,EZ-1.2,.14,'#7a4b2e');
  // Giebel (Finn): Sparren als Dreieck zur Mitte, Querbalken, Firstständer; kein zweites Fenster
  {const L0=b-1.4,R0=b+opt.play+1.4,cx=(L0+R0)/2,z0=EZ+.15,pk=LZ-.05,cz=z0+(pk-z0)*.45,f=(cz-z0)/(pk-z0);mgBeam(c,L0,z0,cx,pk,.2,'#6a3a24');mgBeam(c,R0,z0,cx,pk,.2,'#6a3a24');mgBeam(c,L0+(cx-L0)*f,cz,R0-(R0-cx)*f,cz,.18,'#7a4b2e');mgBeam(c,cx,cz,cx,pk,.14,'#7a4b2e')}
  mgWindow(c,b+.45,1.2,b+1.95,2.6,t,n,wx);mgRect(c,b+.37,1.15,b+2.03,1.22,'#f7f1e6');
  const lx=b+opt.play-1.1,lp=mgP(lx,EZ-.75);mgBeam(c,lx,EZ,lx,EZ-.55,.04,'#2b1d12');mgRect(c,lx-.13,EZ-.95,lx+.13,EZ-.55,'#2b1d12');mgRect(c,lx-.08,EZ-.9,lx+.08,EZ-.62,'#ffd27a');
  (opt.lamps=opt.lamps||[]).push(lp)}
 // Dachraum über dem Boden: dunkel, Sparren, gelagerte Ballen
 if(TOP>0){c.fillStyle='#4a3028';c.fillRect(0,0,V.W,TOP);for(let k=Math.floor(x0/2.2)-2;k<x1/2.2+2;k++){mgBeam(c,k*2.2,LZ+.2,k*2.2+3,LZ+12,.16,'#3a2418')}
  if(opt.loftDraw)opt.loftDraw(LZ,x0,x1);c.fillStyle='rgba(20,10,5,.3)';c.fillRect(0,0,V.W,TOP);mgRect(c,x0-1,LZ,x1+1,LZ+.28,'#7a4b2e');mgRect(c,x0-1,LZ-.12,x1+1,LZ,'#5a3a26')}
 const F=V.fy;c.fillStyle=opt.floor||'#c9a46a';c.fillRect(0,F,V.W,V.H-F);c.fillStyle='#7a4b2e';c.fillRect(0,F-Math.max(2,s*.06),V.W,Math.max(2,s*.06));
 c.strokeStyle='rgba(120,80,30,.45)';c.lineWidth=1;for(let i=0;i<60;i++){const x=hsh(i,31)*V.W,y=F+3+hsh(i,32)*Math.max(2,V.H-F-6);c.beginPath();c.moveTo(x,y);c.lineTo(x+6,y-1.5);c.stroke()}}
function mgLight(c,lamps){const V=MGV,n=mgNight();if(n>.02){c.fillStyle=`rgba(12,10,32,${.42*n})`;c.fillRect(0,0,V.W,V.H)}c.globalCompositeOperation='lighter';
 for(const lp of lamps||[]){if(lp[0]<-V.s*4||lp[0]>V.W+V.s*4)continue;const gl=c.createRadialGradient(lp[0],lp[1],3,lp[0],lp[1],V.s*4.2);gl.addColorStop(0,`rgba(255,200,110,${.3+.35*n})`);gl.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=gl;c.fillRect(0,0,V.W,V.H)}c.globalCompositeOperation='source-over'}

// ===== Strohballen stapeln (Bauernhof): drei Stapel je Runde, je 12 Ballen; die Kamera fährt nach jedem Stapel zum nächsten Abschnitt der Scheune =====
const MGK=.5,MGPLAY=MGS.W*MGK,MGSEC=20,STR_N=3;
function strBalePath(c,w,h){const r=h*.32,bx=w*.035,by=h*.07;c.beginPath();c.moveTo(-w/2+r,-h/2);c.quadraticCurveTo(0,-h/2-by,w/2-r,-h/2);c.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);c.quadraticCurveTo(w/2+bx,0,w/2,h/2-r);c.quadraticCurveTo(w/2,h/2,w/2-r,h/2);c.quadraticCurveTo(0,h/2+by,-w/2+r,h/2);c.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);c.quadraticCurveTo(-w/2-bx,0,-w/2,-h/2+r);c.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);c.closePath()}
// Ballen bei Modell-Koordinaten (x,y) im Abschnitt off (Meter)
function strBale(c,b,off,x,y,rot,lift){if(!b.st)b.st=mgStraw(b.s||1);const s=MGV.s,w=MGS.BW*MGK*s,h=MGS.BH*MGK*s,p=mgP(off+x*MGK,y*MGK);if(p[0]<-w||p[0]>MGV.W+w)return;c.save();c.translate(p[0],p[1]);c.rotate(-rot);
 if(lift){c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=12;c.shadowOffsetY=7}
 strBalePath(c,w,h);const gr=c.createLinearGradient(0,-h/2,0,h/2);gr.addColorStop(0,'#f6d77a');gr.addColorStop(.55,'#e2b24c');gr.addColorStop(1,'#b8862f');c.fillStyle=gr;c.fill();c.shadowColor='transparent';
 c.save();c.clip();c.lineWidth=Math.max(1,h*.035);c.lineCap='round';for(const[a,e,d,l]of b.st){c.strokeStyle=l?'rgba(255,246,200,.55)':'rgba(120,78,22,.4)';c.beginPath();c.moveTo(a*w,e*h);c.lineTo(a*w+d*h*.9,e*h+h*.12);c.stroke()}
 c.fillStyle='rgba(90,55,20,.18)';c.fillRect(-w/2,h*.28,w,h*.3);c.restore();
 c.strokeStyle='#7a4c22';c.lineWidth=Math.max(1.3,h*.07);for(const f of[-.24,.24]){c.beginPath();c.moveTo(f*w,-h/2-h*.04);c.quadraticCurveTo(f*w+w*.02,0,f*w,h/2+h*.04);c.stroke()}
 strBalePath(c,w,h);c.strokeStyle='rgba(110,70,25,.55)';c.lineWidth=1;c.stroke();c.restore()}
function strShadow(c,off,x,wd){const p=mgP(off+x*MGK,0);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(p[0],p[1]+1,wd*MGK*MGV.s/2,MGV.s*.06,0,0,7);c.fill()}
const STRG={
 new(R){R.k=0;R.gs=[this.mk()];R.res=[];R.cam=0;R.pan=null;R.held=null;R.drop=null},
 mk(){const g=MGS.make();g.fall=[];for(const h of g.heaps)for(const x of h.b)x.st=mgStraw(x.s);return g},
 hud(R){const g=R.gs[R.k];return mgL(`Stapel ${R.k+1}/${STR_N} · `,`Stack ${R.k+1}/${STR_N} · `)+(g.over?g.stacked:g.tower.length)+'/'+g.c.n},
 view(W,H,cam){const s=Math.min(W/(MGPLAY+.8),H/7.4);MGV={W,H,s,ox:(W-MGPLAY*s)/2-cam*s,fy:H-Math.max(10,.32*s)}},
 pt(R,x,y){return[((x-MGV.ox)/MGV.s-R.k*MGSEC)/MGK,(MGV.fy-y)/MGV.s/MGK]},
 frame(R,c,dt,t,W,H){const B=MGS,BH=B.BH,BW=B.BW,g=R.gs[R.k];
  if(R.pan){R.pan.t+=dt/1.6;const e=Math.min(1,R.pan.t),q=e<.5?2*e*e:1-(-2*e+2)**2/2;R.cam=R.pan.a+(R.pan.b-R.pan.a)*q;if(e>=1){R.pan=null;mgHint(mgL(`Stapel ${R.k+1} von ${STR_N}`,`Stack ${R.k+1} of ${STR_N}`),2)}}
  if(!g.over&&!R.drop&&!R.pan){g.held=!!R.held||g.fall.some(f=>f.back);for(let k=0;k<4;k++){const e=B.step(g,dt/4);if(e==='fall'){this.topple(R,g);break}if(e==='win'){this.next(R);break}}}
  if(R.drop){const d=R.drop;d.v+=25*dt;d.y-=d.v*dt;if(d.y<=B.topY(g)+BH/2){R.drop=null;this.land(R,g,d)}}
  for(const G of R.gs)for(const f of G.fall){if(f.rest)continue;f.vy-=22*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.vr*dt;if(f.y<BH/2){f.y=BH/2;f.vy*=-.25;f.vx*=.6;f.vr*=.5;if(Math.abs(f.vy)<1.2){f.rest=1;f.vy=0}}f.x=Math.max(BW/2-3,Math.min(B.W-BW/2+3,f.x))}
  this.view(W,H,R.cam);const opt={sec:MGSEC,play:MGPLAY,lamps:[],loftDraw:(LZ,x0,x1)=>{for(let k=Math.floor(x0/1.1)-1;k<x1/1.1+1;k++){const hh=1+(Math.abs(k*7)%3);for(let i=0;i<hh;i++)strBale(c,{s:k*13+i},0,(k*1.1+(i%2)*.06)/MGK,(LZ+.28)/MGK+BH*(i+.5),0,false)}}};
  mgWall(c,t,opt);
  R.gs.forEach((G,k)=>{const off=k*MGSEC;if(Math.abs(off-R.cam)>MGSEC*.9)return;
   for(const h of G.heaps)if(h.b.length)strShadow(c,off,h.x,BW*1.05);if(G.tower.length&&!(G.over&&!G.won))strShadow(c,off,G.x0+G.th*1.5,BW*1.1);
   for(const h of G.heaps)h.b.forEach((b,i)=>strBale(c,b,off,h.x+b.ox,BH*(i+.5),b.r,false));
   if(!G.over||G.won){const d=B.xd(G);G.tower.forEach((b,i)=>strBale(c,b,off,d[i],BH*(i+.5),G.th*.55,false))}else{const d=G.xdF;G.tower.slice(0,G.failAt).forEach((b,i)=>strBale(c,b,off,d[i],BH*(i+.5),0,false))}
   for(const f of G.fall)strBale(c,f.b,off,f.x,f.y,f.r,false)});
  const off=R.k*MGSEC;if(R.drop)strBale(c,R.drop.b,off,R.drop.x,R.drop.y,0,false);
  if(R.held){const h=R.held,a=mgP(off+h.x*MGK,(h.y-BH/2)*MGK),b=mgP(off+h.x*MGK,g.tower.length?B.topY(g)*MGK:0);strBale(c,h.b,off,h.x,h.y,0,true)}
  mgLight(c,opt.lamps)},
 // Stapel fertig (gehalten oder umgefallen): nächster Abschnitt oder Rundenende
 next(R){const g=R.gs[R.k];if(g.done)return;g.done=1;R.res.push(g.won?g.c.n:g.stacked);
  if(R.k<STR_N-1){R.k++;R.gs.push(this.mk());R.pan={a:R.cam,b:R.k*MGSEC,t:0};mgHint(g.won?mgL('Stapel geschafft!','Stack done!'):mgL(`Umgefallen bei ${g.stacked}. Weiter zum nächsten Stapel.`,`Fell at ${g.stacked}. On to the next stack.`),1.6);return}
  const tot=R.res.reduce((a,b)=>a+b,0),all=STR_N*g.c.n;
  mgEnd(R.res.every((v,i)=>R.gs[i].won)?mgL('Alle drei Stapel geschafft','All three stacks done'):mgL('Drei Stapel gebaut','Three stacks built'),tot/all,mgL(`${tot} von ${all} Ballen (${R.res.join(' + ')})`,`${tot} of ${all} bales (${R.res.join(' + ')})`))},
 land(R,g,d){const B=MGS;if(d.base){B.place(g,d.x,0,d.b);if(R.k===0&&g.tower.length===1)mgTip('st_top',mgL('Gut. Leg die nächsten Ballen oben drauf. Der Turm wackelt.','Good. Put the next bales on top. The stack wobbles.'),3);return}
  const r=B.place(g,d.x,d.vx,d.b);if(r==='off'){const sg=Math.sign(d.x-B.topX(g))||1;g.fall.push({b:d.b,x:d.x,y:B.topY(g)+B.BH/2,vx:sg*2.2,vy:1,vr:-sg*3,back:1});mgHint(mgL('Zu weit am Rand. Der Ballen ist abgerutscht.','Too close to the edge. The bale slid off.'),2.5);setTimeout(()=>this.back(R,g,d.b),1100)}},
 back(R,g,b){if(MGON!==R)return;const B=MGS,BW=B.BW,i=g.fall.findIndex(f=>f.b===b);if(i<0)return;const f=g.fall[i];g.fall.splice(i,1);if(g.over)return;
  const far=h=>!g.tower.length||Math.abs(h.x-g.x0)>BW*1.05;let best=g.heaps.find(h=>!h.b.length&&Math.abs(h.x-f.x)<BW&&far(h));const fx=Math.max(BW/2,Math.min(B.W-BW/2,f.x));
  if(!best&&B.canBase(g,fx)&&far({x:fx})){best={x:fx,b:[]};g.heaps.push(best)}
  if(!best)best=g.heaps.filter(far).sort((a,e)=>a.b.length-e.b.length||Math.abs(a.x-f.x)-Math.abs(e.x-f.x))[0];b.ox=0;b.r=(Math.random()-.5)*.05;best.b.push(b)},
 topple(R,g){const d=MGS.xd(g),j=g.failAt,dir=Math.sign(g.th||1);g.xdF=d;
  g.tower.slice(j).forEach((b,k)=>{const i=j+k,y=MGS.BH*(i+.5);g.fall.push({b,x:d[i],y,vx:dir*(1.2+g.tv*y*.6)+(Math.random()-.5),vy:.5,vr:-dir*(1.5+Math.random()*2)})});setTimeout(()=>{if(MGON===R)this.next(R)},1500)},
 down(R,px,py){const g=R.gs[R.k];if(g.over||R.held||R.drop||R.pan)return false;const B=MGS,[x,y]=this.pt(R,px,py);let pick=null,bd=1e9;
  for(const h of g.heaps){if(!h.b.length)continue;const i=h.b.length-1,b=h.b[i],bx=h.x+b.ox,by=B.BH*(i+.5);if(x>bx-B.BW/2-.3&&x<bx+B.BW/2+.3&&y>-.4&&y<by+B.BH/2+.4){const d=Math.abs(x-bx);if(d<bd){bd=d;pick={h,b,bx,by}}}}
  if(!pick)return false;pick.h.b.pop();R.held={b:pick.b,x:pick.bx,y:pick.by,dx:pick.bx-x,dy:pick.by-y,from:pick.h,vx:0,lx:x,lt:performance.now()};mgBegin();return true},
 move(R,px,py){if(!R.held)return;const h=R.held,B=MGS,[x,y]=this.pt(R,px,py),n=performance.now(),dt=Math.max(1,n-h.lt)/1000;h.vx=h.vx*.6+((x-h.lx)/dt)*.4;h.lx=x;h.lt=n;
  h.x=Math.max(B.BW/2,Math.min(B.W-B.BW/2,x+h.dx));h.y=Math.max(B.BH/2,Math.min(13.4,y+h.dy))},
 up(R){if(!R.held)return;const h=R.held,g=R.gs[R.k],B=MGS;R.held=null;
  if(!g.tower.length){if(B.canBase(g,h.x)){R.drop={b:h.b,x:h.x,y:h.y,v:0,vx:0,base:1};return}h.from.b.push(h.b);mgHint(mgL('Dort ist kein Platz. Such eine freie Stelle am Boden.','No room there. Find a free spot on the floor.'),2.5);return}
  const tx=B.topX(g),ty=B.topY(g);if(Math.abs(h.x-tx)<B.BW*.95&&h.y-B.BH/2>ty-B.BH*.35){R.drop={b:h.b,x:h.x,y:Math.max(h.y,ty+B.BH/2),v:0,vx:h.vx};return}
  h.from.b.push(h.b);mgHint(mgL('Leg den Ballen oben auf den Stapel.','Put the bale on top of the stack.'),2.5)}};
MINIG.hof.g=STRG;MINIG.hof.steps=[['Zieh einen Ballen von einem Haufen und leg ihn auf eine freie Stelle am Boden.','Leg die übrigen Ballen oben drauf. Der Turm wackelt, und am Rand rutschen die runden Ballen ab.','Pro Runde baust du drei Stapel mit je 12 Ballen. Fällt einer um, geht es mit dem nächsten weiter. Jeder Ballen auf dem Turm zählt.'],['Drag a bale from a heap and put it on a free spot on the floor.','Put the other bales on top. The stack wobbles, and round bales slide off near the edge.','Each round you build three stacks of 12 bales. If one falls, carry on with the next. Every bale on a stack counts.']];MINIG.hof.how=['Drei Stapel mit je 12 Ballen bauen. Fällt einer um, geht es mit dem nächsten weiter.','Build three stacks of 12 bales each. If one falls, carry on with the next.'];

// ===== Holz sägen (Holzfällerhütte): Baum umsägen (je schneller, desto schneller fällt er), Stamm am Boden heranziehen, in 10 gleich lange Stücke schneiden =====
// Wertung (5.79, Finn: 5.77 war zu großzügig): q = exp(−(3,5 × mittlere Abweichung + 1 × größte Abweichung)), Abweichung relativ zur mittleren Länge.
// f = 0,08 + 0,92 × q; weniger als 10 Stücke (Stamm vorher aufgebraucht): × (0,4 + 0,6 × (n/10)^1,5). Jede fertige Runde bringt also etwas.
const HZ={L:5,FELL:24,CUT:7,MIN:.12,KH:.42}; // 5.95 (Finn): jedes Stück braucht deutlich mehr Sägezüge (CUT 4,2 → 7) // 5.83 (Finn): Sägen 1,5-mal so lang wie in 5.77 (FELL 16, CUT 2,2)
const hzRow=()=>MGV?Math.min(-.55,-(MGV.H-MGV.fy)/MGV.s*.45):-.55;
const hzD=x=>.46-.16*Math.max(0,Math.min(1,x/HZ.L)); // Durchmesser am Stamm (verjüngt sich)
function hzScore(P,L){const n=P.length;if(!n)return{f:0,u:0,rms:0,mx:0};const m=P.reduce((a,b)=>a+b,0)/n,dev=P.map(v=>Math.abs(v-m)/m),rms=Math.sqrt(dev.reduce((a,b)=>a+b*b,0)/n),mx=Math.max(...dev);
 const u=Math.exp(-(2.8*rms+.8*mx)),f=(.08+.92*u)*(n>=10?1:.4+.6*Math.pow(n/10,1.5));return{f,u,rms,mx}}
// Tanne in Seitenansicht (Bildschirm-Pixel): Fuß x,yb, Höhe h, Breite w
function mgFir(c,x,yb,h,w,col,dark,snow,tr){c.fillStyle=tr||'#5a3a22';c.fillRect(x-w*.06,yb-h*.18,w*.12,h*.18);const n=5;
 for(let i=0;i<n;i++){const y0=yb-h*.12-i*h*.17,ww=w*(1-i*.17)/2,hh=h*.34;c.fillStyle=i%2?col:dark;c.beginPath();c.moveTo(x-ww,y0);c.quadraticCurveTo(x,y0-hh*.18,x+ww,y0);c.lineTo(x,y0-hh);c.closePath();c.fill();
  if(snow){c.fillStyle='rgba(244,248,253,.95)';c.beginPath();c.moveTo(x-ww*.55,y0-hh*.45);c.lineTo(x,y0-hh);c.lineTo(x+ww*.55,y0-hh*.45);c.quadraticCurveTo(x,y0-hh*.32,x-ww*.55,y0-hh*.45);c.fill()}}}
// Rinde: Längsrisse und Astnarben auf einem Stück von X0 bis X1 (Pixel)
function hzBark(c,X0,Yt,X1,Yb,seed){c.save();c.lineCap='round';const W=X1-X0,H=Yb-Yt;
 for(let i=0;i<Math.max(8,W/7);i++){const a=X0+hsh(seed+i,5)*W,b=Yt+H*(.12+hsh(seed+i,6)*.8),l=W*.04+hsh(seed+i,7)*W*.08;c.strokeStyle=hsh(seed+i,8)>.7?'rgba(255,225,180,.18)':'rgba(35,18,8,.38)';c.lineWidth=Math.max(1,H*.035);c.beginPath();c.moveTo(a,b);c.lineTo(Math.min(X1,a+l),b+(hsh(seed+i,9)-.5)*H*.08);c.stroke()}
 for(let i=0;i<Math.max(1,W/90);i++){const a=X0+W*(.15+.7*hsh(seed+i,11)),b=Yt+H*(.3+.4*hsh(seed+i,12));c.fillStyle='rgba(40,20,8,.5)';c.beginPath();c.ellipse(a,b,H*.09,H*.06,0,0,7);c.fill()}c.restore()}
function hzRings(c,cx,cy,rx,ry){c.fillStyle='#5a3a22';c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.fill();const g=c.createRadialGradient(cx,cy,0,cx,cy,Math.max(rx,ry));g.addColorStop(0,'#c98f4e');g.addColorStop(.25,'#efd3a0');g.addColorStop(1,'#dcb47a');c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,rx*.86,ry*.86,0,0,7);c.fill();
 c.strokeStyle='rgba(150,95,45,.5)';c.lineWidth=1;for(let k=1;k<5;k++){c.beginPath();c.ellipse(cx,cy,rx*.86*k/5,ry*.86*k/5,0,0,7);c.stroke()}}
// liegendes Stammstück von a bis b (Meter am Stamm), Unterkante auf Höhe y, Maßstab k, Verschiebung ox
function hzLog(c,a,b,ox,y,k,capR){const s=MGV.s*k,P=x=>MGV.ox+(ox+x*k)*MGV.s,Yb=MGV.fy-y*MGV.s,d0=hzD(a)*s,d1=hzD(b)*s,X0=P(a),X1=P(b);if(X1-X0<1)return;
 c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse((X0+X1)/2,Yb+1,(X1-X0)/2+d0*.2,Math.max(2,d0*.12),0,0,7);c.fill();
 const g=c.createLinearGradient(0,Yb-d0,0,Yb);g.addColorStop(0,'#9a6a42');g.addColorStop(.3,'#7d5233');g.addColorStop(1,'#4a2e1a');c.fillStyle=g;c.beginPath();c.moveTo(X0,Yb);c.lineTo(X1,Yb);c.lineTo(X1,Yb-d1);c.lineTo(X0,Yb-d0);c.closePath();c.fill();
 c.save();c.clip();hzBark(c,X0,Yb-d0,X1,Yb,Math.round(a*10)+3);c.restore();
 if(b>=HZ.L-.01){c.fillStyle='#6a4428';c.beginPath();c.ellipse(X1,Yb-d1/2,d1*.16,d1/2,0,0,7);c.fill();c.fillStyle='#b98a58';c.beginPath();c.ellipse(X1,Yb-d1/2,d1*.1,d1*.36,0,0,7);c.fill()}
 else if(capR)hzRings(c,X1,Yb-d1/2,d1*.16,d1/2);
 hzRings(c,X0,Yb-d0/2,d0*.16,d0/2)}
// stehendes Stück (Länge h) bei x auf Grundlinie y
function hzPiece(c,x,y,h,d,col){const s=MGV.s,X=MGV.ox+x*s,Y=MGV.fy-y*s,w=d*s,H=h*s,ry=Math.max(2,w*.2);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(X+w*.1,Y,w*.62,ry*.8,0,0,7);c.fill();
 const g=c.createLinearGradient(X-w/2,0,X+w/2,0);g.addColorStop(0,col?'#9a8a7a':'#5a3a22');g.addColorStop(.35,col||'#946240');g.addColorStop(1,col?'#6a5a4a':'#4a2e1a');c.fillStyle=g;c.beginPath();c.moveTo(X-w/2,Y-H);c.lineTo(X-w/2,Y);c.ellipse(X,Y,w/2,ry,0,Math.PI,0,true);c.lineTo(X+w/2,Y-H);c.closePath();c.fill();
 hzBark(c,X-w/2,Y-H,X+w/2,Y,Math.round(x*13));hzRings(c,X,Y-H,w/2,ry)}
// Bügelsäge: Blatt entlang x (−0,5 bis 0,5 m), Zähne nach +y, Bogen nach −y
function hzSaw(c,x,y,ang){const s=MGV.s,X=MGV.ox+x*s,Y=MGV.fy-y*s;c.save();c.translate(X,Y);c.rotate(ang||0);
 c.strokeStyle='#b8452f';c.lineWidth=Math.max(3,s*.055);c.lineCap='round';c.beginPath();c.moveTo(-.5*s,-.02*s);c.quadraticCurveTo(-.5*s,-.46*s,0,-.46*s);c.quadraticCurveTo(.5*s,-.46*s,.5*s,-.02*s);c.stroke();
 c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=Math.max(1,s*.015);c.beginPath();c.moveTo(-.46*s,-.06*s);c.quadraticCurveTo(-.46*s,-.42*s,0,-.42*s);c.stroke();
 const bg=c.createLinearGradient(0,-.035*s,0,.035*s);bg.addColorStop(0,'#eef2f6');bg.addColorStop(1,'#9aa6b4');c.fillStyle=bg;c.fillRect(-.52*s,-.035*s,1.04*s,.07*s);
 c.fillStyle='#7a8696';for(let i=0;i<16;i++){const tx=-.52*s+i*.065*s;c.beginPath();c.moveTo(tx,.034*s);c.lineTo(tx+.0325*s,.075*s);c.lineTo(tx+.065*s,.034*s);c.fill()}
 c.fillStyle='#8a5a36';c.beginPath();c.roundRect?c.roundRect(-.72*s,-.07*s,.24*s,.14*s,.05*s):c.rect(-.72*s,-.07*s,.24*s,.14*s);c.fill();c.fillStyle='rgba(255,255,255,.2)';c.fillRect(-.7*s,-.06*s,.2*s,.03*s);c.restore()}
// Späne: x,y in Metern, fallen auf den Boden (y=0) bzw. die Reihe davor und bleiben kurz liegen
function hzChips(R,x,y,dir,n,spd){for(let i=0;i<n;i++){if(R.ch.length>260)R.ch.shift();const a=Math.random();R.ch.push({x,y,vx:dir*(.6+Math.random()*1.6)*spd+(Math.random()-.5)*.6,vy:.5+Math.random()*1.8,r:Math.random()*6,vr:(Math.random()-.5)*14,z:.02+Math.random()*.035,c:a<.45?'#f0d6a4':a<.8?'#dcb27a':'#b98652',life:2.5+Math.random()*2,gy:-Math.random()*.35})}}
function hzChipTick(R,dt){for(const p of R.ch){p.life-=dt;if(p.y>p.gy){p.vy-=9*dt;p.vx*=Math.pow(.4,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.y<=p.gy){p.y=p.gy;p.vx=0;p.vy=0;p.vr=0}}}R.ch=R.ch.filter(p=>p.life>0)}
function hzChipDraw(c,R){const s=MGV.s;for(const p of R.ch){const q=mgP(p.x,p.y);c.globalAlpha=Math.min(1,p.life);c.save();c.translate(q[0],q[1]);c.rotate(p.r);c.fillStyle=p.c;c.fillRect(-p.z*s,-p.z*s*.35,p.z*s*2,p.z*s*.7);c.restore()}c.globalAlpha=1}
// Lichtung im Wald, nach Jahreszeit, Tageszeit und Wetter
function hzScene(c,t,shk){const V=MGV,s=V.s,n=mgNight(),wx=weather(gNow()),sn=SNO(),gr=sn?'#eef3f9':GRASS[SEA][0],gr2=sn?'#dfe7f1':GRASS[SEA][1];
 const sky=c.createLinearGradient(0,0,0,V.fy);sky.addColorStop(0,mix('#7fa9d8','#08102a',n));sky.addColorStop(1,mix('#e9f0f6','#1b2b52',n));c.fillStyle=sky;c.fillRect(0,0,V.W,V.fy+2);
 if(n>.3){c.fillStyle='#fff';for(let i=0;i<50;i++){c.globalAlpha=.4+.6*hsh(i,3);c.fillRect(hsh(i,1)*V.W,hsh(i,2)*V.fy*.6,1.6,1.6)}c.globalAlpha=1}
 if(wx.aur*n>.05){c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.strokeStyle=`rgba(80,255,170,${.3*wx.aur*n})`;c.lineWidth=s*.5;c.beginPath();for(let i=0;i<=30;i++){const x=V.W*i/30,y=V.fy*(.12+k*.06)+Math.sin(i*.5+t*.4+k)*s*.4;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.globalCompositeOperation='source-over'}
 // Hügel und zwei Reihen Tannen mit Dunst
 const hz=mix('#9fb4c8','#141c38',n);c.fillStyle=hz;c.beginPath();c.moveTo(0,V.fy);for(let i=0;i<=24;i++)c.lineTo(V.W*i/24,V.fy-s*(1.4+Math.sin(i*.7+1)*.35+Math.sin(i*1.9)*.15));c.lineTo(V.W,V.fy);c.fill();
 const far=mix(sn?'#7f99a8':'#5f8a78','#111a30',n),far2=mix(sn?'#6f8a9a':'#4f7a68','#0e1628',n);for(let i=0;i<22;i++){const x=hsh(i,41)*V.W*1.1-V.W*.05,h=s*(1.1+hsh(i,42)*.7);mgFir(c,x,V.fy-s*.55,h,h*.5,far,far2,sn,far2)}
 c.fillStyle=mix(gr2,'#1a2238',n*.8);c.fillRect(0,V.fy-s*.6,V.W,s*.62);
 const mid=mix(sn?'#3f6a5a':'#2f6448','#0b1424',n),mid2=mix(sn?'#335a4c':'#24563c','#08101e',n);for(let i=0;i<8;i++){const x=(i+.5)/8*V.W+(hsh(i,43)-.5)*s*.9;if(Math.abs(x-mgP(HZ.L/2,0)[0])<s*1.4)continue;const h=s*(1.9+hsh(i,44)*.8);mgFir(c,x,V.fy-s*.32,h,h*.5,mid,mid2,sn,'#4a2e1a')}
 // Boden: Lichtung, vorn dunkler (dort stehen die Stücke)
 const g=c.createLinearGradient(0,V.fy-s*.32,0,V.H);g.addColorStop(0,mix(gr,'#1a2238',n*.7));g.addColorStop(1,mix(gr2,'#10162a',n*.7));c.fillStyle=g;c.fillRect(0,V.fy-s*.32,V.W,V.H);
  if(sn||SEA===0){for(let i=0;i<26;i++){const x=hsh(i,51)*V.W,y=V.fy-s*.2+hsh(i,52)*(V.H-V.fy+s*.2),r=s*(.25+hsh(i,53)*.35);c.fillStyle=mix('#c9d6e6','#1a2238',n*.8);c.globalAlpha=.35;c.beginPath();c.ellipse(x,y,r,r*.12,0,0,7);c.fill()}c.globalAlpha=1}
 else{c.strokeStyle=mix(SEA===3?'#8a7a40':'#3f7a36','#10162a',n*.7);c.lineWidth=Math.max(1,s/70);c.lineCap='round';for(let i=0;i<55;i++){const x=hsh(i,51)*V.W,y=V.fy-s*.2+hsh(i,52)*(V.H-V.fy+s*.2),l=s*(.06+hsh(i,53)*.07)*(.6+.6*(y-V.fy+s*.2)/(V.H-V.fy+s*.2));c.beginPath();for(let k=-2;k<=2;k++){c.moveTo(x+k*l*.12,y);c.quadraticCurveTo(x+k*l*.2,y-l*.6,x+k*l*.42,y-l*(1-Math.abs(k)*.18))}c.stroke()}}
 // Baumstumpf und Steine als Halt fürs Auge
 const st=mgP(-.9,-.1);c.fillStyle='#5a3a22';c.fillRect(st[0]-s*.22,st[1]-s*.28,s*.44,s*.28);hzRings(c,st[0],st[1]-s*.28,s*.22,s*.07);if(sn){c.fillStyle='#f4f8fd';c.beginPath();c.ellipse(st[0],st[1]-s*.3,s*.2,s*.06,0,0,7);c.fill()}
 for(const[x,y,r]of[[5.8,-.15,.18],[6.1,-.05,.12],[-1.3,.05,.1]]){const p=mgP(x,y);c.fillStyle='#8a8f9a';c.beginPath();c.ellipse(p[0],p[1],r*s*1.3,r*s*.8,0,Math.PI,0);c.fill();c.fillStyle=sn?'#f4f8fd':'rgba(255,255,255,.15)';c.beginPath();c.ellipse(p[0],p[1]-r*s*.6,r*s*.8,r*s*.25,0,0,7);c.fill()}}
function hzWeather(c,t){const V=MGV,wx=weather(gNow());if(wx.snow>.05||wx.rain>.05){const rn=wx.rain>.05;c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<(rn?90:70);i++){const fx=((hsh(i,3)+(rn?0:Math.sin(t*.7+i)*.01))%1)*V.W,fy=((t*(rn?1.1:.12)*(1+wx.storm)+hsh(i,4))%1)*V.H;c.fillRect(fx,fy,rn?1:2.4,rn?7:2.4)}}}
function hzNightOver(c){const n=mgNight();if(n>.02){c.fillStyle=`rgba(12,10,32,${.34*n})`;c.fillRect(0,0,MGV.W,MGV.H)}}
const HOLZG={side:1,
 new(R){Object.assign(R,{ph:'fell',fell:0,saw:0,spd:0,tw:0,ang:0,pull:0,cur:0,P:[],fly:[],ch:[],cutX:null,cutP:0,lock:false,ptr:null,shake:0})},
 hud(R){return R.ph==='fell'?mgL('Baum fällen ','Felling ')+Math.round(100*R.fell/HZ.FELL)+' %':R.ph==='fall'||R.ph==='pull'?mgL('Stamm heranziehen','Pull the trunk'):mgL(`Stücke ${R.P.length}/10`,`Pieces ${R.P.length}/10`)},
 view(W,H){const s=Math.min(W/6.6,H/3.8);MGV={W,H,s,ox:(W-HZ.L*s)/2,fy:Math.min(H-1.05*s,H*.66)}},
 pt(x,y){return[(x-MGV.ox)/MGV.s,(MGV.fy-y)/MGV.s]},
 rowX(i){return -.25+i*.57+(this.R?this.R.rowOff||0:0)},
 frame(R,c,dt,t,W,H){this.view(W,H);const s=MGV.s;R.tw+=dt;this.R=R;
  R.spd*=Math.pow(.05,dt);
  if(R.ph==='fell'&&R.fell>.75*HZ.FELL)R.ang=(R.fell/HZ.FELL-.75)*.08+Math.sin(R.tw*30)*.004*R.spd;
  if(R.ph==='fall'){R.ang=Math.min(Math.PI/2,Math.max(0,R.ang)+dt*(.25+R.ang*2.4));if(R.ang>=Math.PI/2){R.ph='pull';R.shake=.35;const sn=SNO();for(let i=0;i<40;i++)R.ch.push({x:HZ.L/2+1+Math.random()*4,y:.1,vx:(Math.random()-.5)*2.4,vy:.6+Math.random()*1.6,r:0,vr:0,z:.03+Math.random()*.05,c:sn?'#ffffff':'#9a8a6a',life:.8+Math.random(),gy:-9});mgTip('hz_pull',mgL('Zieh den Stamm zu dir nach vorn.','Pull the trunk towards you.'),3)}}
  if(R.ph==='pull'&&!R.ptr&&R.pull>0&&R.pull<1)R.pull=Math.max(0,R.pull-dt*.6);
  for(const f of R.fly)f.t=Math.min(1,f.t+dt/.75);
  hzChipTick(R,dt);
  if(R.ph==='done'&&!R.ended&&R.fly.every(f=>f.t>=1)){R.ended=1;this.finish(R)}
  if(R.ended&&MGV.W>MGV.H){const want=((MGV.W-360)/2-MGV.ox)/MGV.s-2.32;R.rowOff=(R.rowOff||0)+(want-(R.rowOff||0))*Math.min(1,dt*4)}
  c.save();if(R.shake>0){R.shake-=dt;c.translate((Math.random()-.5)*s*.08*R.shake/.35,(Math.random()-.5)*s*.06*R.shake/.35)}
  hzScene(c,t);
  if(R.ph==='fell'||R.ph==='fall'){// stehender Baum, fällt nach rechts; Drehpunkt rechts an der Kerbe
   const bx=HZ.L/2,d=hzD(0)*s,base=mgP(bx,0),hinge=mgP(bx+hzD(0)/2,HZ.KH),sn=SNO();
   c.fillStyle='#5a3a22';c.fillRect(base[0]-d/2-2,hinge[1],d+4,base[1]-hinge[1]);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(base[0],base[1],d*.9,d*.15,0,0,7);c.fill();
   const sg=c.createLinearGradient(base[0]-d/2,0,base[0]+d/2,0);sg.addColorStop(0,'#4a2e1a');sg.addColorStop(.35,'#8a5a36');sg.addColorStop(1,'#3e2616');c.fillStyle=sg;c.fillRect(base[0]-d/2,hinge[1],d,base[1]-hinge[1]);
   c.save();c.translate(hinge[0],hinge[1]);c.rotate(R.ang);c.translate(-hinge[0],-hinge[1]);
   const tg=c.createLinearGradient(base[0]-d/2,0,base[0]+d/2,0);tg.addColorStop(0,'#4a2e1a');tg.addColorStop(.35,'#8a5a36');tg.addColorStop(1,'#3e2616');c.fillStyle=tg;c.beginPath();c.moveTo(base[0]-d/2,hinge[1]);c.lineTo(base[0]-d*.3,hinge[1]-14*s);c.lineTo(base[0]+d*.3,hinge[1]-14*s);c.lineTo(base[0]+d/2,hinge[1]);c.fill();
   c.strokeStyle='rgba(30,15,6,.35)';c.lineWidth=Math.max(1,d*.05);for(let i=0;i<16;i++){const x=base[0]+(hsh(i,61)-.5)*d*.8,y=hinge[1]-hsh(i,62)*6*s,l=s*(.2+hsh(i,63)*.4);c.beginPath();c.moveTo(x,y);c.lineTo(x+(hsh(i,64)-.5)*d*.1,y-l);c.stroke()}
   for(let i=0;i<7;i++){const by=hinge[1]-(1.75+i*1.15)*s,w=(1.9-i*.22)*s,hh=1.75*s,x=base[0];c.fillStyle=i%2?'#2e6644':'#285c40';c.beginPath();c.moveTo(x-w,by);c.quadraticCurveTo(x,by-hh*.2,x+w,by);c.lineTo(x,by-hh);c.closePath();c.fill();
    c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.moveTo(x,by-hh);c.lineTo(x+w,by);c.quadraticCurveTo(x+w*.5,by-hh*.08,x,by-hh*.1);c.fill();
    if(sn){c.fillStyle='#f4f8fd';c.beginPath();c.moveTo(x-w*.6,by-hh*.42);c.lineTo(x,by-hh);c.lineTo(x+w*.6,by-hh*.42);c.quadraticCurveTo(x,by-hh*.3,x-w*.6,by-hh*.42);c.fill()}}
   c.restore();
   if(R.ph==='fell'){const kw=Math.min(1,R.fell/HZ.FELL)*d*.92,k=mgP(bx-hzD(0)/2,HZ.KH);c.fillStyle='#24140a';c.beginPath();c.moveTo(k[0],k[1]-s*.035);c.lineTo(k[0]+kw,k[1]-1);c.lineTo(k[0]+kw,k[1]+1);c.lineTo(k[0],k[1]+s*.035);c.fill();
    hzSaw(c,bx-hzD(0)/2+Math.min(.92,R.fell/HZ.FELL)*hzD(0)-.5+.02+R.saw,HZ.KH,0)}}
  if(R.ph==='pull'){const p=R.pull,e=1-(1-p)*(1-p),k=.6+.4*e,y=.3*(1-e),ox=HZ.L*(1-k)/2;hzLog(c,0,HZ.L,ox,y,k);
   if(p<.05){const a=mgP(HZ.L/2,y-.25),b=mgP(HZ.L/2,y-.9),w=Math.sin(R.tw*5)*.08*s;c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]+w);c.lineTo(b[0],b[1]+w);c.moveTo(b[0]-10,b[1]-12+w);c.lineTo(b[0],b[1]+w);c.lineTo(b[0]+10,b[1]-12+w);c.stroke()}}
  if(R.ph==='cut'||R.ph==='done'){if(R.cur<HZ.L-.001)hzLog(c,R.cur,HZ.L,0,0,1);
   if(R.ph==='cut'&&R.cutX!=null){const d=hzD(R.cutX);if(R.cutP>0){const k=mgP(R.cutX,d),kh=R.cutP*d*s;c.fillStyle='#24140a';c.fillRect(k[0]-2,k[1],4,kh)}
    else{const a=mgP(R.cutX,d+.12),b=mgP(R.cutX,-.06);c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([4,4]);c.lineWidth=1.5;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([])}
    hzSaw(c,R.cutX,d-R.cutP*d+.5+R.saw*.35,Math.PI/2)}}
  // Reihe vorn: fertige Stücke stehen auf der Schnittfläche
  R.P.forEach((h,i)=>{const f=R.fly[i];if(!f)return;const e=f.t<1?1-(1-Math.max(0,f.t))**3:1,x=f.x0+(this.rowX(i)-f.x0)*e,y=(hzRow())*e+Math.sin(Math.max(0,f.t)*Math.PI)*.5*(f.t<1);
   if(f.t<1){const p=mgP(x,y),d=hzD(f.a)*s;c.save();c.translate(p[0],p[1]);c.rotate(-e*Math.PI/2);const g=c.createLinearGradient(0,-d,0,0);g.addColorStop(0,'#946240');g.addColorStop(1,'#4a2e1a');c.fillStyle=g;c.fillRect(0,-d,h*s,d);hzRings(c,0,-d/2,d*.16,d/2);c.restore()}else hzPiece(c,x,hzRow(),h,hzD(f.a),f.scrap?'#8a7a6a':null)});
  hzChipDraw(c,R);
  if(R.ph==='done'&&R.ended){const id=HZ.L/10,a=mgP(this.rowX(0)-.35,hzRow()+id),b=mgP(this.rowX(9)+.35,hzRow()+id);c.strokeStyle='rgba(255,255,255,.9)';c.setLineDash([6,5]);c.lineWidth=2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([]);
   c.fillStyle='#2b1d12';c.font=`600 ${Math.max(11,Math.round(s*.2))}px Fredoka,sans-serif`;c.textAlign='center';R.P.forEach((h,i)=>{if(R.fly[i].scrap)return;const p=mgP(this.rowX(i),hzRow()-.24);c.fillStyle='rgba(255,250,238,.8)';c.fillRect(p[0]-s*.2,p[1]-s*.19,s*.4,s*.24);c.fillStyle='#2b1d12';c.fillText(Math.round(h*100),p[0],p[1])});c.textAlign='left'}
  hzWeather(c,t);hzNightOver(c);c.restore()},
 down(R,px,py){const[x,y]=this.pt(px,py);R.ptr={x,y,lx:x,ly:y,t:performance.now()};mgBegin();
  // 5.88 (Finn: klemmt noch): Antippen irgendwo im Bild setzt die Säge an die nächste Stelle am Stamm, egal wie hoch der Finger liegt
  if(R.ph==='cut'){if(R.lock)return true;R.cutX=Math.max(R.cur+HZ.MIN,Math.min(HZ.L-.02,x));R.cutP=0}
  return true},
 move(R,px,py){const p=R.ptr;if(!p)return;const[x,y]=this.pt(px,py),dx=x-p.lx,dy=y-p.ly;p.lx=x;p.ly=y;const now=performance.now(),dt=Math.max(.008,(now-(p.t||now))/1000);p.t=now;
  if(R.ph==='fell'){const ns=Math.max(-.32,Math.min(.32,R.saw+dx)),mv=Math.abs(ns-R.saw);R.saw=ns;if(!mv)return;const v=mv/dt;R.spd=Math.max(R.spd,Math.min(4,v));
   // je schneller gesägt wird, desto mehr bringt jeder Zentimeter
   R.fell+=mv*(.5+Math.min(1.6,v*.55));hzChips(R,HZ.L/2+(dx>0?hzD(0)/2:-hzD(0)/2),HZ.KH,Math.sign(dx),Math.min(4,1+Math.round(mv*12)),Math.min(1.5,.5+v*.3));
   if(R.fell>=HZ.FELL){R.fell=HZ.FELL;R.ph='fall';R.ptr=null;mgHint(mgL('Baum fällt!','Timber!'),2)}return}
  if(R.ph==='pull'){if(dy<0)R.pull=Math.min(1,R.pull-dy/1.6);if(R.pull>=1){R.ph='cut';R.ptr=null;mgTip('hz_cut',mgL('10 gleich lange Stücke: Säge anlegen, auf und ab sägen.','10 equal pieces: place the saw, saw up and down.'),4)}return}
  if(R.ph==='cut'&&R.cutX!=null){
   // 5.83 (Finn: blieb hängen): Vor dem Einrasten verschiebt seitliches Wischen die Säge. Sobald sich der Finger merklich auf und ab bewegt, rastet sie ein
   // (R.lock) und bleibt bis zum Schnitt stehen. Jede Auf-und-ab-Bewegung zählt, auch ganz kleine (vorher fielen Schritte unter 0,004 weg, daher das Hängen).
   if(!R.lock){p.ax=(p.ax||0)+Math.abs(dx);p.ay=(p.ay||0)+Math.abs(dy);if(p.ay<.03||p.ax>p.ay*1.4){if(Math.abs(dx)>Math.abs(dy))R.cutX=Math.max(R.cur+HZ.MIN,Math.min(HZ.L-.02,R.cutX+dx));return}R.lock=true;mgTip('hz_lock',mgL('Säge sitzt. Jetzt auf und ab sägen.','Saw set. Now saw up and down.'),2)}
   // 5.88: Jede Auf-und-ab-Bewegung zählt voll, auch über den Hub der Säge hinaus (vorher blieb sie am Ende des Hubs stehen und der Rest des Zugs ging verloren)
   const mv=Math.min(.15,Math.abs(dy));R.saw=Math.max(-.3,Math.min(.3,R.saw+dy));if(mv>0){const v=mv/dt;R.cutP=Math.min(1,R.cutP+mv*(.6+Math.min(1,v*.35))/HZ.CUT*1.3);
    const d=hzD(R.cutX);if(Math.random()<.8)hzChips(R,R.cutX+(Math.random()<.5?-.03:.03),d*(1-R.cutP)+.02,Math.random()<.5?-1:1,Math.min(3,1+Math.round(mv*10)),.6+Math.min(1,v*.3));
    if(R.cutP>=1)this.cut(R)}}},
 up(R){R.ptr=null},
 cut(R){const a=R.cur,b=R.cutX;R.P.push(b-a);R.fly.push({x0:a,a,t:0});R.cur=b;R.cutX=null;R.cutP=0;R.lock=false;R.saw=0;
  const left=HZ.L-R.cur,id=HZ.L/10;
  if(R.P.length===9&&left>=HZ.MIN){R.P.push(left);R.fly.push({x0:R.cur,a:R.cur,t:-.3});R.cur=HZ.L;R.ph='done';return}
  if(left<id*.35){if(left>.005){R.scrap=left;R.P.push(left);R.fly.push({x0:R.cur,a:R.cur,t:-.3,scrap:1})}R.cur=HZ.L;R.ph='done';return}},
 finish(R){const P=R.P.filter((v,i)=>!R.fly[i].scrap),sc=hzScore(P,HZ.L),n=P.length;
  mgEnd(n>=10?mgL('Zehn Stücke gesägt','Ten pieces cut'):mgL(`Nur ${n} Stücke`,`Only ${n} pieces`),sc.f,mgL(`${n} Stücke, Abweichung im Schnitt ${Math.round(sc.rms*100)} %, höchstens ${Math.round(sc.mx*100)} %`,`${n} pieces, average deviation ${Math.round(sc.rms*100)} %, largest ${Math.round(sc.mx*100)} %`))}};
MINIG.holzf={n:['Holz sägen','Sawing logs'],g:HOLZG,steps:[['Wisch hin und her, um den Baum umzusägen. Je schneller du sägst, desto schneller fällt er.','Zieh den gefallenen Stamm nach unten zu dir heran.','Tipp auf den Stamm, um die Säge anzulegen. Seitlich schieben verschiebt sie, auf und ab sägt.','Ziel: 10 gleich lange Stücke, ohne Hilfsmarken. Je gleichmäßiger, desto mehr Punkte.'],['Swipe back and forth to saw the tree down. The faster you saw, the faster it falls.','Pull the fallen trunk down towards you.','Tap the trunk to place the saw. Sliding sideways moves it, up and down saws.','Goal: 10 pieces of equal length, without guide marks. The more even, the more points.']],how:['Säg den Baum um (je schneller, desto schneller fällt er), zieh ihn heran und schneide 10 gleich lange Stücke.','Saw the tree down (the faster you saw, the faster it falls), pull it over and cut 10 pieces of equal length.']};
