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
 const st=document.createElement('style');st.textContent='#mg{position:fixed;inset:0;z-index:2400;background:#241d33;display:flex;flex-direction:column;padding:calc(var(--st,0px) + 6px) calc(var(--sr,0px) + 8px) calc(var(--sb,0px) + 8px) calc(var(--sl,0px) + 8px)}#mg[hidden]{display:none}#mg .mgh{display:flex;align-items:center;gap:10px;color:#f4ecff;padding:0 4px 6px}#mg .mgh b{font-size:17px;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#mg .mgh .btn{flex:none;padding:6px 12px;color:#3a2616}#mg .mgs{font-variant-numeric:tabular-nums;opacity:.85;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}@media (max-width:480px){#mgZ{display:none}}#mg .mgw{position:relative;flex:1;border-radius:14px;overflow:hidden}#mgc{position:absolute;inset:0;width:100%;height:100%;touch-action:none}#mgHint{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:rgba(255,250,238,.93);color:#3a2616;padding:7px 16px;border-radius:16px;font-size:14px;line-height:1.35;pointer-events:none;transition:opacity .4s;width:max-content;max-width:min(92%,520px);box-sizing:border-box;text-align:center}#mgI{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(20,14,30,.55);overflow:auto}#mgI[hidden]{display:none}#mgI .mgbox{max-width:440px;max-height:100%;overflow:auto;box-sizing:border-box}#mgI ol{margin:8px 0 12px;padding-left:20px}#mgI li{margin:5px 0;line-height:1.35}#mgO{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:12px;background:linear-gradient(rgba(20,14,30,.55),rgba(20,14,30,0) 75%)}#mgO[hidden]{display:none}@media(orientation:landscape){#mgO.side{justify-content:flex-end;background:linear-gradient(90deg,rgba(20,14,30,0) 40%,rgba(20,14,30,.5))}#mgO.side .mgbox{max-width:340px}}#mg .mgbox{max-width:380px;width:100%;padding:14px 18px}#mg .mgbox h2{margin:0;font-size:20px}#mg .mgbig{font-size:36px;font-weight:600;margin:4px 0;font-variant-numeric:tabular-nums;color:#b8741a}#mg .mgbig small{font-size:18px;font-weight:500}#mg .mgbox p{margin:4px 0}';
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
function mgHint(s,sec){const h=$('mgHint');h.textContent=s;h.style.opacity=1;let tp=10;try{if(MGON&&MGON.G.hintTop&&MGON.cw)tp=MGON.G.hintTop(MGON)}catch(e){}h.style.top=tp+'px';if(MGON)MGON.hint=sec}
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
