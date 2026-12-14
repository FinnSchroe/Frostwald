// ===== Ballonschießen (Jägerei, 5.83): Übungsstand am Waldrand. Halten zielt (das Fadenkreuz sitzt über dem Finger und schwankt leicht), Loslassen schießt. =====
const SB={N:40,AMMO:50}; // 5.87 (Finn): 40 Ballons je Runde; Tempo steigt steil von 1,15 auf 2,3 und ist nach 60 % der Ballons am Höchstwert, Abstand wird kürzer
const BALLC=['#d9473e','#e8b84a','#3f7ac4','#4f9f5a','#c45aa8','#f08a3a'];
const BALLG={side:1,
 new(R){Object.assign(R,{bl:[],next:.8,spawned:0,shots:0,hits:0,miss:0,ammo:SB.AMMO,aim:null,parts:[],flash:0,rec:0,wind:(Math.random()-.5)*.6,fin:0,idle:{x:.62,ph:0}})},
 hud(R){return mgL(`Ballons ${R.hits}/${SB.N} · Patronen ${R.ammo}`,`Balloons ${R.hits}/${SB.N} · Cartridges ${R.ammo}`)},
 ret(R,t){const s=MGV.s,a=R.aim;if(!a)return null;const hold=Math.min(1,(t-(a.t0||t))/2.5);const sw=s*(.006+.01*hold);return[a.x+Math.sin(t*1.7)*sw+Math.sin(t*3.9)*sw*.5,a.y-s*.13+Math.cos(t*1.3)*sw]},
 frame(R,c,dt,t,W,H){const s=Math.min(W,H*1.6);MGV={W,H,s};const n=mgNight(),SN=SNO(),gy=H*.8,bank=H*.7;
  // Himmel, Wald, Hang mit Kugelfang
  const sky=c.createLinearGradient(0,0,0,gy);sky.addColorStop(0,mix(SN?'#9cc0e4':'#8fc0ea','#0b1430',n));sky.addColorStop(1,mix(SN?'#e2ecf6':'#dceef6','#1b2b52',n));c.fillStyle=sky;c.fillRect(0,0,W,gy);
  for(let i=0;i<14;i++){const x=(i+.3)/13*W+(hsh(i,7)-.5)*W*.05,h=H*(.22+hsh(i,3)*.12);mgFir(c,x,bank+H*.02,h,h*.55,mix('#2f6448','#0b1424',n),mix('#24563c','#08101e',n),SN,mix('#5a3a22','#1a1410',n))}
  c.fillStyle=mix(SN?'#f2f6fb':'#7aa55a','#1a2236',n*.8);c.fillRect(0,gy,W,H-gy);
  c.fillStyle=mix(SN?'#c6d3e2':'#8a6a48','#1a1a2a',n*.8);c.beginPath();c.moveTo(0,gy);c.quadraticCurveTo(W*.5,bank-H*.1,W,gy);c.closePath();c.fill();c.strokeStyle=mix('#2b2238','#000',n*.5);c.lineWidth=2;c.beginPath();c.moveTo(0,gy);c.quadraticCurveTo(W*.5,bank-H*.1,W,gy);c.stroke();for(const x of[.22,.78]){const X=W*x,Y=gy-H*.235,r=s*.05;c.fillStyle=mix('#6a4126','#1a1410',n*.7);c.fillRect(X-r*.75,Y,s*.012,gy-Y+H*.01);c.fillRect(X+r*.75-s*.012,Y,s*.012,gy-Y+H*.01);c.fillStyle='#f6f0e6';c.beginPath();c.arc(X,Y,r,0,7);c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();for(const[k,col]of[[.7,'#d9473e'],[.4,'#f6f0e6'],[.2,'#2b2238']]){c.fillStyle=col;c.beginPath();c.arc(X,Y,r*k,0,7);c.fill()}}
  c.strokeStyle=mix('#6a4126','#1a1410',n*.7);c.lineWidth=Math.max(2,s*.008);for(const x of[.08,.92]){c.beginPath();c.moveTo(W*x,gy);c.lineTo(W*x,gy-H*.2);c.stroke()}c.beginPath();c.moveTo(W*.06,gy-H*.19);c.lineTo(W*.94,gy-H*.19);c.stroke();
  for(let i=0;i<9;i++){const x=W*(.12+i*.095);c.fillStyle=mix('#8a5a36','#1a1410',n*.7);c.fillRect(x-s*.004,gy-H*.19,s*.008,H*.19)}
  // Kiste, aus der die Ballons aufsteigen
  const bxX=W*.5,bxW=s*.16,bxH=s*.08,bxY=gy+H*.02;R.box={x:bxX,y:bxY-bxH,w:bxW};c.fillStyle=mix('#a8784e','#1a1410',n*.6);c.fillRect(bxX-bxW/2,bxY-bxH,bxW,bxH);c.strokeStyle=OUT;c.lineWidth=2;c.strokeRect(bxX-bxW/2,bxY-bxH,bxW,bxH);
  c.strokeStyle=mix('#6a4126','#1a1410',n*.6);c.lineWidth=1.5;for(const f of[.33,.66]){c.beginPath();c.moveTo(bxX-bxW/2,bxY-bxH*f);c.lineTo(bxX+bxW/2,bxY-bxH*f);c.stroke()}
  c.fillStyle=mix('#8a5a36','#1a1410',n*.6);c.beginPath();c.moveTo(bxX+bxW/2,bxY-bxH);c.lineTo(bxX+bxW/2+s*.05,bxY-bxH-s*.06);c.lineTo(bxX+bxW/2+s*.05,bxY-bxH-s*.045);c.lineTo(bxX+bxW/2,bxY-bxH+s*.012);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();
  // Ballons
  if(R.counted&&!R.fin){R.next-=dt;if(R.next<=0&&R.spawned<SB.N&&R.ammo>0){R.spawned++;const pr=Math.min(1,R.spawned/(SB.N*.6));R.next=(.75+Math.random()*.6)*(1-.45*pr);const r=s*(.028+Math.random()*.016),fast=1.15+1.15*Math.sqrt(pr),bx=R.box||{x:W*.5,y:gy,w:s*.16};
    R.bl.push({x:bx.x+(Math.random()-.5)*bx.w*.6,y:bx.y-r*.6,vx:(Math.random()-.5)*s*.16,vy:-s*(.1+Math.random()*.07)*fast,r,col:BALLC[R.spawned%BALLC.length],ph:Math.random()*6,born:t})}}
  R.wind=Math.max(-.8,Math.min(.8,R.wind+(Math.random()-.5)*dt*.4));
  for(const b of R.bl){b.ph+=dt;b.x+=(b.vx+R.wind*s*.05+Math.sin(b.ph*1.3)*s*.02)*dt;b.y+=b.vy*dt;if(b.y<-b.r*3||b.x<-b.r*3||b.x>W+b.r*3){b.gone=1;R.miss++}}
  R.bl=R.bl.filter(b=>!b.gone&&!b.pop);
  if(!R.counted){R.idle.ph+=dt;const b={x:W*R.idle.x,y:H*.42+Math.sin(R.idle.ph*1.2)*s*.02,r:s*.04,col:BALLC[0],ph:R.idle.ph};mgBalloon(c,b,n)}
  for(const b of R.bl){if(t-(b.born||0)<.35){c.save();c.beginPath();c.rect(0,0,W,R.box?R.box.y:H);c.clip();mgBalloon(c,b,n);c.restore()}else mgBalloon(c,b,n)}
  for(const p of R.parts){p.l-=dt;p.vy+=s*.5*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.globalAlpha=Math.max(0,Math.min(1,p.l*2));c.fillStyle=p.c;c.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);c.restore()}R.parts=R.parts.filter(p=>p.l>0);
  // Gewehr unten rechts, zeigt aufs Fadenkreuz; Rückstoß nach dem Schuss
  const rt=this.ret(R,t)||[W*.5,H*.4],bx=W*.86,by=H*1.04,ang=Math.atan2(rt[1]-by,rt[0]-bx);R.rec=Math.max(0,R.rec-dt*4);c.save();c.translate(bx,by);c.rotate(ang);c.translate(-R.rec*s*.05,0);
  c.fillStyle='#6a4126';c.beginPath();c.moveTo(-s*.12,-s*.03);c.lineTo(s*.07,-s*.022);c.lineTo(s*.07,s*.022);c.lineTo(-s*.12,s*.05);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();
  c.fillStyle='#3a3640';c.fillRect(s*.06,-s*.012,s*.26,s*.024);c.strokeRect(s*.06,-s*.012,s*.26,s*.024);if(R.flash>0){c.fillStyle=`rgba(255,220,120,${R.flash*3})`;c.beginPath();c.arc(s*.34,0,s*.03,0,7);c.fill()}c.restore();R.flash=Math.max(0,R.flash-dt);
  if(n>.02){c.fillStyle=`rgba(12,10,32,${.35*n})`;c.fillRect(0,0,W,H)}
  // Fadenkreuz
  if(R.aim&&!R.fin){const[x,y]=rt,r=s*.045;c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.strokeStyle='#2b2238';c.lineWidth=1.6;c.beginPath();c.arc(x,y,r,0,7);c.moveTo(x-r*1.5,y);c.lineTo(x-r*.35,y);c.moveTo(x+r*.35,y);c.lineTo(x+r*1.5,y);c.moveTo(x,y-r*1.5);c.lineTo(x,y-r*.35);c.moveTo(x,y+r*.35);c.lineTo(x,y+r*1.5);c.stroke();c.fillStyle='#d9473e';c.beginPath();c.arc(x,y,2.2,0,7);c.fill()}
  if(R.counted&&!R.fin&&((R.spawned>=SB.N||R.ammo<=0)&&!R.bl.length)){R.fin=1;setTimeout(()=>{if(MGON===R)this.finish(R)},500)}},
 down(R,px,py){mgBegin();R.aim={x:px,y:py,t0:performance.now()/1000};mgTip('sb_aim',mgL('Halten zielt, loslassen schießt.','Hold to aim, let go to shoot.'),3);return true},
 move(R,px,py){if(R.aim){R.aim.x=px;R.aim.y=py}},
 up(R){if(!R.aim||R.fin){R.aim=null;return}const rt=this.ret(R,performance.now()/1000);R.aim=null;if(!rt||R.ammo<=0)return;R.ammo--;R.shots++;R.flash=.25;R.rec=1;
  let hit=null,bd=1e9;for(const b of R.bl){const d=Math.hypot(b.x-rt[0],b.y-rt[1]);if(d<b.r*1.1&&d<bd){bd=d;hit=b}}
  if(hit){hit.pop=1;R.hits++;const s=MGV.s;for(let i=0;i<14;i++){const a=Math.random()*6.283,v=s*(.15+Math.random()*.35);R.parts.push({x:hit.x,y:hit.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:a,vr:(Math.random()-.5)*12,w:s*(.008+Math.random()*.012),c:hit.col,l:.6+Math.random()*.5})}mgHint(mgL('Peng! Getroffen.','Bang! Hit.'),.8)}
  else mgHint(mgL('Daneben.','Missed.'),.6)},
 finish(R){const acc=R.shots?R.hits/R.shots:0,f=Math.min(1,.06+.94*(R.hits/SB.N)*(.8+.2*acc));
  mgEnd(R.hits>=SB.N?mgL('Alle Ballons getroffen','Every balloon hit'):mgL(`${R.hits} von ${SB.N} Ballons`,`${R.hits} of ${SB.N} balloons`),f,mgL(`${R.shots} Schüsse, ${Math.round(acc*100)} % Treffer`,`${R.shots} shots, ${Math.round(acc*100)} % hits`))}};
function mgBalloon(c,b,n){const r=b.r,x=b.x,y=b.y;c.strokeStyle=mix('#f6f0e6','#555066',n*.6);c.lineWidth=1.2;c.beginPath();c.moveTo(x,y+r*1.15);c.quadraticCurveTo(x+Math.sin(b.ph*3)*r*.5,y+r*2,x-Math.sin(b.ph*2)*r*.3,y+r*2.9);c.stroke();
 c.fillStyle=mix(b.col,'#101020',n*.45);c.beginPath();c.ellipse(x,y,r*.86,r,0,0,7);c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(x-r*.14,y+r*1.12);c.lineTo(x+r*.14,y+r*1.12);c.lineTo(x,y+r*.96);c.closePath();c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x-r*.32,y-r*.38,r*.16,r*.26,-.5,0,7);c.fill()}
MINIG.jaeger={n:['Ballonschießen','Balloon shooting'],g:BALLG,steps:[['Auf dem Übungsstand steigen Ballons aus einer Kiste auf, einer nach dem anderen.','Halte den Finger aufs Bild: Das Fadenkreuz sitzt etwas über dem Finger und schwankt leicht, je länger du zielst, desto mehr.','Loslassen schießt. Triffst du, platzt der Ballon.','Ziel: 40 Ballons mit 50 Patronen. Gegen Ende werden sie immer schneller. Je mehr Treffer, desto besser.'],['On the practice range, balloons rise from a crate, one after another.','Hold your finger on the picture: the crosshair sits a little above it and sways slightly, more the longer you aim.','Let go to shoot. A hit pops the balloon.','Goal: 40 balloons with 50 cartridges. Towards the end they get faster and faster. The more hits, the better.']],how:['Halten zielt, loslassen schießt: Triff 40 Ballons, die aus einer Kiste aufsteigen und immer schneller werden, mit 50 Patronen.','Hold to aim, let go to shoot: hit 40 balloons rising from a crate, faster and faster, with 50 cartridges.']};
// Während des Spiels die Innenansicht dahinter nicht zeichnen
{const o=drawRooms;drawRooms=function(...a){if(MGON)return;return o(...a)}}
// Knopf oben auf der Gewerbeseite
function mgBtnHtml(b){const t=b.type,ok=mgStaff(b),m=mgMode(t),left=mgLeft(t),tot=MGN-mgUsed(),per=mgPer(),nm=mgL(MINIG[t].n[0],MINIG[t].n[1]);
 const info=!ok?mgL('Erst mit Personal spielbar.','Needs staff first.'):m==='pay'?(per<MGN?mgL(`Heute noch ${tot} frei, ${left} dieser Art`,`${tot} left today, ${left} of this kind`):mgL(`Heute noch ${left} frei`,`${left} left today`)):
  m==='sat'?mgL(`Lohnrunden aufgebraucht. Noch ${mgXLeft(t)}×: macht die Leute in diesem Betrieb zufriedener`,`Paid rounds used up. ${mgXLeft(t)} more: cheers up the workers of this business`):mgL('Heute nur noch zum Spaß','Just for fun for the rest of today');
 return`<div class="mgbar"><button class="btn${ok?'':' light'}" data-mg title="${esc(nm)}">${mgL('Minispiel','Mini-game')}: ${esc(nm)}</button><span>${info}</span></div>`}
{const o=renderRoomSide;renderRoomSide=function(){o();const b=byId(roomB);if(!b||$('room').hidden||!MINIG[b.type]||!built(b)||DB(b).kind!=='work')return;$('rB').insertAdjacentHTML('afterbegin',mgBtnHtml(b))}}
$('rB').addEventListener('click',e=>{if(!e.target.closest('[data-mg]'))return;e.stopPropagation();const b=byId(roomB);if(b)mgOpen(b)},true);
// Mehl mahlen: ein Block, die Zeilen eingerückt, damit build.py ihn nicht in zwei Dateien teilt
{
 // ===== 6.02 (Finn): Mehl mahlen in der Mühle =====
 // Schütz regelt das Wasser (der Bach schwillt langsam an und ab), Kornbündel in den Trichter, Drehzahl im Grünen halten, volle Mehlsäcke auf den Wagen.
 // Keine Zeitgrenze: 12 Bündel sind eine Runde. Lohn nach feinem Anteil, grob und heiß gemahlenes zu 40 %, jedes Glühen der Steine kostet 10 %.
 const OUT='#2b2238',TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ML=(de,en)=>typeof mgL==='function'?mgL(de,en):de;
 const STEPS=['Zieh den Hebel am Schütz hoch oder runter: Mehr Wasser dreht das Rad schneller. Der Bach schwillt an und wird wieder schwächer, also immer wieder nachstellen.',
 'Zieh die Kornbündel vom Stapel in den Trichter. Läuft der Trichter leer, mahlen die Steine trocken und werden heiß.',
 'Halte die Drehzahl im grünen Bereich: zu langsam wird nur grober Schrot, zu schnell werden die Steine heiß. Glühen sie, nehmen sie Schaden.',
 'Volle Mehlsäcke ziehst du auf den Wagen, sonst staubt das Mehl daneben. Ist alles Korn gemahlen, ist die Runde vorbei: Der Lohn richtet sich danach, wie viel davon fein ist und wie die Steine es überstanden haben.'];
 const BUND=12,GOAL=BUND*.5,GREEN=[.45,.75];
 let rs=1;const rnd=()=>{rs=(rs*16807)%2147483647;return(rs-1)/2147483646};
 const el=(c,x,y,rx,ry,f,o=true,lw=2)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(o){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
 const rr=(c,x,y,w,h,r,f,lw=2.2)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
 const ln=(c,a,b,col,w)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()};
 const pf=(c,pts,f,lw=2.2)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
 const MUEHLEG={
 new(R){rs=1+Math.floor(Math.random()*1e6);Object.assign(R,{time:0,g:.3,w:0,wa:0,hop:.5,left:BUND-1,heat:0,hot:0,stop:0,fill:0,qs:0,sacks:[],spill:0,drag:null,parts:[],hint:'',ht:0,flash:0,done:false,wp:rnd()*6,fl:0,am:{fein:0,grob:0,heiss:0},fall:null,bp:0,sg:(()=>{const a=[];let t=8+rnd()*5,up=rnd()<.6;while(t<300){const d=4+rnd()*3;a.push([t,d,up?.55+rnd()*.2:-(.38+rnd()*.12)]);t+=d+9+rnd()*9;up=rnd()<.6?!up:up}return a})()})},
 // Hinweis unter die Leisten „Hitze“ und „Korn im Trichter“
 hintTop(R){const L=this.lay(R,R.cw,R.ch);return Math.round(L.mB[1]+L.mB[3]+10)},
 lay(R,W,H){const P=H>W*1.05,S=Math.min(W,H);
  if(!P)return{P,S,W,H,brook:[0,H*.72,W*.36,H*.18],wheel:[W*.2,H*.62,Math.min(H*.2,W*.11)],gate:[W*.33,H*.3,H*.4],mill:[W*.56,H*.44,Math.min(W*.13,H*.22)],hop:[W*.56,H*.15,Math.min(W*.11,H*.19)],pile:[W*.86,H*.26],sack:[W*.56,H*.82],cart:[W*.86,H*.8],mB:[W*.03,H*.05,W*.2,S*.045],mR:[W*.26,H*.05,W*.2,S*.045],hy0:H*.12,ga:[W*.73,H*.56,Math.min(W*.07,H*.12)]};
  return{P,S,W,H,brook:[0,H*.3,W,H*.07],wheel:[W*.42,H*.24,Math.min(W*.17,H*.1)],gate:[W*.12,H*.12,H*.17],mill:[W*.52,H*.6,Math.min(W*.2,H*.11)],hop:[W*.52,H*.46,Math.min(W*.17,H*.09)],pile:[W*.18,H*.55],sack:[W*.5,H*.82],cart:[W*.82,H*.83],mB:[W*.04,H*.045,W*.42,S*.06],mR:[W*.54,H*.045,W*.42,S*.06],hy0:H*.09,ga:[W*.84,H*.7,Math.min(W*.13,H*.07)]}},
 say(R,t){if(!R.onEnd&&typeof mgHint==='function'){if(R.msg!==t||!(R.hint>0)){R.msg=t;mgHint(t,2.4)}else R.hint=Math.max(R.hint,1.2);return}if(R.msg!==t){R.msg=t;R.mt=2.4}else R.mt=Math.max(R.mt,1.2)},
 // 6.19 (Finn): Der Bach schwankt wieder deutlich: stärkere Wellen plus Schwall und Flaute, die vorher angesagt werden
 water(R){const t=R.time,p=R.wp;let v=.78+.3*Math.sin(t*TAU/8+p)+.2*Math.sin(t*TAU/4.7+p*2.3)+.12*Math.sin(t*TAU/13+p*.7);for(const[t0,d,a]of R.sg||[]){if(t>t0&&t<t0+d){const u=(t-t0)/d;v+=a*Math.min(1,u*4,(1-u)*4)}}return clamp(v,.25,1.55)},
 frame(R,c,dt,t0,W0,H0){if(W0){R.cw=W0;R.ch=H0}const W=R.cw,H=R.ch,L=this.lay(R,W,H);if(!R.fin)R.time+=dt;R.mt=Math.max(0,(R.mt||0)-dt);R.flash=Math.max(0,R.flash-dt);
  if(!R.fin&&R.time>=300)this.finish(R,ML('Feierabend','Closing time'));
  if(!R.fin&&dt>0){
   // Wasser und Rad
   const wt=R.stop>0?0:clamp(R.g*this.water(R)*1.15,0,1.2);R.w+=(wt-R.w)*Math.min(1,dt/.8);R.bp+=dt*(.25+this.water(R)*.9);for(const g of R.sg||[]){if(!g[3]&&R.time>g[0]-1.8&&R.time<g[0]){g[3]=1;this.say(R,g[2]>0?ML('Ein Schwall kommt den Bach herunter! Schütz runter.','A surge is coming down the brook! Lower the sluice.'):ML('Der Bach wird schwächer. Schütz hoch.','The brook is getting weaker. Raise the sluice.'))}}R.wa+=R.w*dt*4;R.stop=Math.max(0,R.stop-dt);
   const w=R.w,grind=w>.18&&R.hop>0;let q=1,cat='fein';
   if(w<.3){q=.45;cat='grob'}else if(w<GREEN[0]){q=.7;cat='grob'}else if(w>.9){q=.55;cat='heiss'}else if(w>GREEN[1]){q=.75;cat='heiss'}
   // Hitze: zu schnell oder trocken laufend
   if(R.hop<=0&&w>.18&&R.left>0){R.heat+=dt*.35;this.say(R,ML('Der Trichter ist leer! Die Steine laufen trocken.','The hopper is empty! The stones are grinding dry.'))}
   else if(w>.9){R.heat+=dt*.3;this.say(R,ML('Viel zu schnell, die Steine werden heiß!','Far too fast, the stones are getting hot!'))}else if(w>GREEN[1]){R.heat+=dt*.1}else R.heat=Math.max(0,R.heat-dt*.12);
   if(R.heat>=1){R.heat=.3;R.stop=3;R.hot++;R.flash=.6;R.g=Math.min(R.g,.2);this.say(R,ML('Die Steine glühen! Schütz zu, kurze Pause.','The stones are glowing! Sluice shut, short break.'))}
   if(w<.3&&w>.05&&R.hop>0)this.say(R,ML('Zu langsam, das wird nur grober Schrot.','Too slow, that only makes coarse meal.'));
   if(grind){const r=.16*w;const used=Math.min(R.hop,r*dt),made=used;R.hop-=used;if(R.fill<1){const add=Math.min(made,1-R.fill);R.fill+=add;R.qs+=add*q;R.am[cat]+=add;R.ov=0}else if((R.ov=(R.ov||0)+dt)>1.2){R.spill+=made;if(Math.random()<dt*10)R.parts.push({x:L.sack[0]+(rnd()-.5)*L.S*.1,y:L.sack[1]-L.S*.12,vx:(rnd()-.5)*40,vy:20+rnd()*20,r:3+rnd()*3,t:0,life:1,col:'rgba(250,246,236,.9)'});this.say(R,ML('Der Sack ist voll! Zieh ihn auf den Wagen.','The sack is full! Drag it onto the cart.'))}
    if(Math.random()<dt*8)R.parts.push({x:L.mill[0]+L.mill[2]*.05,y:L.mill[1]+L.mill[2]*.55,vx:(rnd()-.5)*8,vy:40,r:2+rnd()*2,t:0,life:.6,col:'rgba(250,246,236,.85)'})}
   // Ist alles Korn gemahlen, ist die Runde vorbei (Finn: keine Zeitgrenze, sondern eine Menge Korn)
   if(!R.fin&&R.left<=0&&R.hop<=1e-4&&!R.fall&&!(R.drag&&R.drag.k==='grain')){R.endT=(R.endT||0)+dt;if(R.endT>.8){if(R.fill>.01){R.sacks.push(R.qs/Math.max(R.fill,1e-6));R.fill=0}this.finish(R,ML('Alles Korn gemahlen','All the grain is ground'))}}}
  if(R.fall){R.fall.t+=dt*2.5;if(R.fall.t>=1){R.fall=null;R.hop=Math.min(1,R.hop+.5)}}
  for(const p of R.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}R.parts=R.parts.filter(p=>p.t<p.life);
  this.draw(R,c,L)},
 finish(R,title){if(R.fin)return;R.fin=1;const A=R.am;
  // Lohn: feines Mehl voll, grobes und heiß gemahlenes zu 40 %; jedes Glühen schadet den Steinen (je 10 %, höchstens 50 %)
  const dmg=Math.min(.5,.08*R.hot),f=clamp((A.fein+.5*(A.grob+A.heiss))/(GOAL*.88)*(1-dmg),0,1),fein=Math.round(A.fein/GOAL*100);
  if(f>=.95)title=ML('Feines Mehl, volle Runde!','Fine flour, a perfect round!');
  const det=ML(`${fein} % fein gemahlen · ${R.hot?`Steine ${R.hot}× zu heiß`:'Steine heil'}`,`${fein} % ground fine · ${R.hot?`stones overheated ${R.hot}×`:'stones unharmed'}`);
  if(R.onEnd)R.onEnd(title,f,det);else mgEnd(title,f,det)},
 hud(R){return ML(`Kornbündel übrig: ${R.left} · Säcke ${R.sacks.length}`,`Sheaves left: ${R.left} · Sacks ${R.sacks.length}`)},
 gateY(L,g){const[gx,gy,gl]=L.gate;return gy+gl*(1-g)},
 down(R,x,y){if(R.fin)return false;const L=this.lay(R,R.cw,R.ch),S=L.S,[gx,gy,gl]=L.gate;
  if(Math.abs(x-gx)<S*.09&&y>gy-S*.06&&y<gy+gl+S*.06){R.drag={k:'gate'};this.move(R,x,y);return true}
  if(R.left>0&&Math.hypot(x-L.pile[0],y-L.pile[1])<S*.14){R.drag={k:'grain',x,y};return true}
  if(R.fill>=.98&&Math.hypot(x-L.sack[0],y-L.sack[1])<S*.14){R.drag={k:'flour',x,y};return true}
  return false},
 move(R,x,y){const d=R.drag;if(!d)return;const L=this.lay(R,R.cw,R.ch);if(d.k==='gate'){const[gx,gy,gl]=L.gate;R.g=clamp(1-(y-gy)/gl,0,1)}else{d.x=x;d.y=y}},
 up(R,x,y){const d=R.drag;R.drag=null;if(!d||R.fin)return;const L=this.lay(R,R.cw,R.ch),S=L.S;
  if(d.k==='grain'){if(Math.hypot(x-L.hop[0],y-L.hop[1])<S*.18){if(R.hop>.6||R.fall){this.say(R,ML('Der Trichter ist noch voll genug.','The hopper is still full enough.'));return}R.left--;R.fall={t:0};for(let i=0;i<14;i++)R.parts.push({x:L.hop[0]+(rnd()-.5)*S*.08,y:L.hop[1]-S*.08,vx:(rnd()-.5)*30,vy:30+rnd()*40,r:2,t:0,life:.6,col:'#d9a64a'})}}
  if(d.k==='flour'){if(Math.hypot(x-L.cart[0],y-L.cart[1])<S*.2){R.sacks.push(R.qs/Math.max(R.fill,1e-6));R.fill=0;R.qs=0;this.say(R,R.sacks.length<GOAL?ML('Aufgeladen. Ein neuer Sack hängt am Auslauf.','Loaded. A new sack hangs at the spout.'):ML('Der Wagen ist voll.','The cart is full.'))}}},
 // ===== Zeichnen =====
 draw(R,c,L){const{W,H,S,P}=L,t=R.time;
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#2f4a6e');sky.addColorStop(1,'#4a6a8e');c.fillStyle='#d9c6a0';c.fillRect(0,0,W,H);
  // Innenraum der Mühle: Bretterwand, Balken
  for(let x=0;x<W;x+=S*.09){c.fillStyle=(Math.floor(x/(S*.09))%2)?'#cdb48a':'#d6bf96';c.fillRect(x,0,S*.09,H)}
  c.fillStyle='#a8784e';c.fillRect(0,H*.9,W,H*.1);ln(c,[0,H*.9],[W,H*.9],OUT,2);
  // Bach mit Rad (draußen, durch eine Öffnung)
  const[bx,by,bw,bh]=L.brook;const wv=this.water(R),bk=bh*(.15+.22*(wv-.8));rr(c,bx,by-bk,bw,bh*1.2+bk*2,0,wv>1.1?'#4a72a6':wv<.55?'#3a5a84':'#3f6596',2);const nw=4+Math.round(wv*4);for(let i=0;i<nw;i++){const x=bx+((R.bp*60+i*bw/nw)%bw),y=by+bh*(.2+(i%3)*.25);ln(c,[x,y],[x+S*(.025+.03*wv),y],`rgba(255,255,255,${(.3+.35*Math.min(1,wv)).toFixed(2)})`,wv>1.1?3:2)}
  this.wheel(c,L,R);this.gate(c,L,R);
  // Mahlwerk: Trichter, Steine, Auslauf
  const[mx,my,mr]=L.mill,[hx,hy,hr]=L.hop;
  rr(c,mx-mr*1.3,my-mr*.35,mr*2.6,mr*.95,8,'#a8784e');rr(c,mx-mr*1.1,my-mr*.55,mr*2.2,mr*.3,8,'#9aa0ad');rr(c,mx-mr*1.1,my-mr*.25,mr*2.2,mr*.3,8,'#8a909d');
  for(let k=0;k<5;k++){const a=R.wa*1.5+k*TAU/5,x=mx+Math.cos(a)*mr*.95;if(Math.sin(a)>0)ln(c,[x,my-mr*.52],[x,my-mr*.28],'rgba(43,34,56,.45)',2)}
  pf(c,[[hx-hr,hy-hr*.6],[hx+hr,hy-hr*.6],[hx+hr*.25,hy+hr*.55],[hx-hr*.25,hy+hr*.55]],'#b07a4e');
  {const lv=R.hop;if(lv>0){c.save();c.beginPath();c.moveTo(hx-hr,hy-hr*.6);c.lineTo(hx+hr,hy-hr*.6);c.lineTo(hx+hr*.25,hy+hr*.55);c.lineTo(hx-hr*.25,hy+hr*.55);c.closePath();c.clip();const top=hy+hr*.55-lv*hr*1.15;c.fillStyle='#e0b35a';c.fillRect(hx-hr,top,hr*2,hr*2);for(let i=0;i<14;i++)el(c,hx-hr+((i*37)%100)/100*hr*2,top+((i*53)%100)/100*hr*1.1,2,1.4,'#c9962e',false);c.restore()}
   pf(c,[[hx-hr,hy-hr*.6],[hx+hr,hy-hr*.6],[hx+hr*.25,hy+hr*.55],[hx-hr*.25,hy+hr*.55]],null);if(R.hop<=0){c.fillStyle='#d9473e';c.font=`600 ${Math.round(S*.038)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(ML('leer!','empty!'),hx,hy+hr*.1)}}
  ln(c,[hx,hy+hr*.55],[mx,my-mr*.55],OUT,4);
  // Hitze glüht auf den Steinen
  if(R.heat>.3){c.globalAlpha=clamp((R.heat-.3)/.7,0,1)*.6;el(c,mx,my-mr*.25,mr*1.15,mr*.3,'#ff6a3a',false);c.globalAlpha=1}
  const[sx,sy]=L.sack;ln(c,[mx+mr*.05,my+mr*.6],[sx,sy-S*.16],'#a8784e',6);
  // Mehlsack am Auslauf
  if(!(R.drag&&R.drag.k==='flour'))this.sackDraw(c,sx,sy,S,R.fill,R.fill>=.98);
  // Kornstapel
  const[px,py]=L.pile,np=Math.min(R.left-(R.drag&&R.drag.k==='grain'?1:0),5);for(let i=0;i<np;i++)this.bundle(c,px+(i-2)*S*.065,py+(i%2)*S*.03,S*1.1,(i-2)*.1);c.fillStyle=OUT;c.font=`500 ${Math.round(S*.034)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(R.left>0?ML(`Korn · ${R.left} Bündel`,`Grain · ${R.left} sheaves`):ML('Kein Korn mehr','No grain left'),px,py+S*.19);
  // Wagen
  const[cx,cy]=L.cart;rr(c,cx-S*.17,cy-S*.06,S*.34,S*.1,5,'#8a5a36');el(c,cx-S*.11,cy+S*.06,S*.045,S*.045,'#6a4126');el(c,cx+S*.11,cy+S*.06,S*.045,S*.045,'#6a4126');
  {const pos=[[-1,0],[0,0],[1,0],[-.5,1],[.5,1],[0,2],[-1.5,0],[1.5,0]];R.sacks.forEach((q,i)=>{const p=pos[i%pos.length],x=cx+p[0]*S*.085,y=cy-S*.06-p[1]*S*.075;this.sackDraw(c,x,y,S*.62,1,false,q)})}c.fillStyle=OUT;c.fillText(ML('Wagen','Cart'),cx,cy+S*.15);
  // Gezogenes
  if(R.drag&&R.drag.k==='grain')this.bundle(c,R.drag.x,R.drag.y,S*1.1,0);
  if(R.fall){const e=R.fall.t;c.save();c.globalAlpha=1-e*.6;this.bundle(c,hx,hy-hr*.4+e*hr*.6,S*1.1*(1-e*.5),e*.6);c.restore()}
  if(R.drag&&R.drag.k==='flour')this.sackDraw(c,R.drag.x,R.drag.y,S,1,false);
  for(const p of R.parts){c.globalAlpha=Math.max(0,1-p.t/p.life);el(c,p.x,p.y,p.r,p.r,p.col,false);c.globalAlpha=1}
  this.gauge(c,L,R);
  // Leisten oben: Hitze und Trichter
  const bar=(m,lab,v,col)=>{const[x,y,w,h]=m;c.fillStyle='#2b2238';c.font=`600 ${Math.round(S*.04)}px Fredoka,sans-serif`;c.textAlign='left';c.fillText(lab,x,y-4);rr(c,x,y,w,h,h/2,'#fff8ea');rr(c,x,y,Math.max(h,w*clamp(v,0,1)),h,h/2,col,0);rr(c,x,y,w,h,h/2,null)};
  bar(L.mB,ML('Hitze der Steine','Heat of the stones'),R.heat,R.heat<.4?'#7ab85a':R.heat<.75?'#f2b33d':'#d9473e');bar(L.mR,ML('Korn im Trichter','Grain in the hopper'),R.hop,'#e0b35a');
  if(R.stop>0){c.fillStyle='rgba(217,71,62,.12)';c.fillRect(0,0,W,H)}
  if(R.flash>0){c.fillStyle=`rgba(217,71,62,${R.flash*.45})`;c.fillRect(0,0,W,H)}
  if(R.mt>0&&R.msg){c.globalAlpha=Math.min(1,R.mt*2);const fs=Math.round(S*.042);c.font=`500 ${fs}px Fredoka,sans-serif`;const tw=Math.min(W*.94,c.measureText(R.msg).width+28);rr(c,W/2-tw/2,L.hy0,tw,fs*1.8,12,'#fff8ea');c.fillStyle=OUT;c.textAlign='center';c.fillText(R.msg,W/2,L.hy0+fs*1.22,W*.9);c.globalAlpha=1}},
 wheel(c,L,R){const[x,y,r]=L.wheel,a=R.wa;c.save();c.translate(x,y);el(c,0,0,r,r,'#8a5a36');el(c,0,0,r*.78,r*.78,'#a8784e');for(let k=0;k<10;k++){const b=a+k*TAU/10;ln(c,[Math.cos(b)*r*.2,Math.sin(b)*r*.2],[Math.cos(b)*r*.98,Math.sin(b)*r*.98],'#6a4126',3);c.save();c.rotate(b);rr(c,r*.78,-r*.07,r*.3,r*.14,2,'#b07a4e',1.6);c.restore()}el(c,0,0,r*.16,r*.16,'#5a5662');c.restore();
  if(R.w>.1){for(let i=0;i<3;i++){const f=(R.time*2+i/3)%1;c.globalAlpha=(1-f)*.7;el(c,x+r*(.6+f*.5),y+r*(.85+f*.2),S8(L)*(1+f*2),S8(L)*(.6+f),'#e6f0fa',false);c.globalAlpha=1}}},
 gate(c,L,R){const[gx,gy,gl]=L.gate,S=L.S,hy=this.gateY(L,R.g);rr(c,gx-S*.025,gy-S*.02,S*.05,gl+S*.04,S*.02,'#6a4126');for(let k=0;k<=4;k++){const yy=gy+gl*k/4;ln(c,[gx-S*.04,yy],[gx-S*.025,yy],OUT,2)}
  rr(c,gx-S*.07,hy-S*.03,S*.14,S*.06,S*.02,'#d9473e');c.fillStyle=OUT;c.font=`500 ${Math.round(S*.034)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(ML('Schütz','Sluice'),gx,gy+gl+S*.08);
  c.font=`500 ${Math.round(S*.028)}px Fredoka,sans-serif`;c.fillText(ML('auf','open'),gx+S*.07,gy+S*.01);c.fillText(ML('zu','shut'),gx+S*.07,gy+gl)},
 gauge(c,L,R){const[gx,gy,gr]=L.ga;c.beginPath();c.arc(gx,gy,gr,Math.PI,0);c.lineWidth=gr*.24;c.strokeStyle='#fff8ea';c.stroke();const A=v=>Math.PI+clamp(v/1.1,0,1)*Math.PI;
  for(const[a,b,col]of[[0,.3,'#c9bca0'],[.3,GREEN[0],'#f2b33d'],[GREEN[0],GREEN[1],'#7ab85a'],[GREEN[1],.9,'#f2b33d'],[.9,1.1,'#d9473e']]){c.beginPath();c.arc(gx,gy,gr,A(a),A(b));c.strokeStyle=col;c.stroke()}
  c.beginPath();c.arc(gx,gy,gr*1.13,Math.PI,0);c.lineWidth=2;c.strokeStyle=OUT;c.stroke();const pa=A(R.w);ln(c,[gx,gy],[gx+Math.cos(pa)*gr*.95,gy+Math.sin(pa)*gr*.95],OUT,4);el(c,gx,gy,5,5,'#a8443a');c.fillStyle=OUT;c.font=`500 ${Math.round(L.S*.034)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(ML('Drehzahl','Speed'),gx,gy+L.S*.06)},
 bundle(c,x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot||0);const h=s*.22,w=s*.12;
  // Garbe in Sanduhrform: unten die abgeschnittenen Halme, in der Mitte gebunden, oben ein Fächer aus Ähren
  pf(c,[[-w*.22,0],[w*.22,0],[w*.52,h*.44],[-w*.52,h*.44]],'#d6a23e');for(let i=-3;i<=3;i++)ln(c,[i*w*.06,h*.02],[i*w*.15,h*.42],'#b0802c',1.3);
  for(let i=-3;i<=3;i++)el(c,i*w*.145,h*.44,w*.07,w*.035,'#9a6a22',false);
  pf(c,[[-w*.22,0],[w*.22,0],[w*.55,-h*.3],[-w*.55,-h*.3]],'#e2b24a');for(let i=-3;i<=3;i++)ln(c,[i*w*.06,-h*.02],[i*w*.16,-h*.3],'#b0802c',1.2);
  for(const k of[-3,3,-2,2,-1,1,0]){const ex=k*w*.17,ey=-h*.36-(3-Math.abs(k))*h*.035;c.save();c.translate(ex,ey);c.rotate(k*.16);el(c,0,0,w*.1,h*.15,'#f3cb62',true,1.3);for(let j=-1;j<=1;j++)ln(c,[-w*.05,j*h*.06],[w*.05,j*h*.06-h*.02],'#c99a36',1);ln(c,[0,-h*.14],[0,-h*.24],'#c99a36',1);c.restore()}
  rr(c,-w*.3,-h*.05,w*.6,h*.1,2,'#8a5a36',1.6);ln(c,[-w*.3,0],[w*.3,0],'#6a4126',1);c.restore()},
 grainSack(c,x,y,s){rr(c,x-s*.06,y-s*.07,s*.12,s*.13,s*.04,'#c9a06a',2);ln(c,[x-s*.04,y-s*.065],[x+s*.04,y-s*.065],'#8a5a36',2);c.fillStyle='#8a5a36';c.font=`600 ${Math.round(s*.04)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText('K',x,y+s*.03)},
 sackDraw(c,x,y,S,fill,full,q){const w=S*.14,h=S*.17*(.55+.45*fill);c.save();c.translate(x,y);
  // Bauchiger Leinensack, oben zugebunden, mit blauen Streifen und Mühlenstempel
  const body=()=>{c.beginPath();c.moveTo(-w*.1,-h*.9);c.quadraticCurveTo(-w*.5,-h*.86,-w*.55,-h*.55);c.bezierCurveTo(-w*.6,-h*.3,-w*.58,-h*.06,-w*.48,0);c.quadraticCurveTo(0,h*.06,w*.48,0);c.bezierCurveTo(w*.58,-h*.06,w*.6,-h*.3,w*.55,-h*.55);c.quadraticCurveTo(w*.5,-h*.86,w*.1,-h*.9);c.closePath()};
  body();c.fillStyle='#f1e8d2';c.fill();c.save();body();c.clip();for(const yy of[-.42,-.36])ln(c,[-w*.7,h*yy],[w*.7,h*yy],'#5a7ab0',1.8);el(c,0,-h*.18,w*.13,w*.13,null,true,1.3);c.fillStyle='#8a5a36';c.font=`600 ${Math.round(w*.16)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText('M',0,-h*.18+w*.06);c.restore();
  body();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();
  pf(c,[[-w*.09,-h*.9],[w*.09,-h*.9],[w*.24,-h*1.04],[w*.12,-h*1.0],[w*.04,-h*1.07],[-w*.05,-h*1.0],[-w*.15,-h*1.06],[-w*.24,-h*1.02]],'#e8dcc0',1.6);rr(c,-w*.13,-h*.95,w*.26,h*.06,2,'#a8784e',1.4);
  if(full){c.globalAlpha=.6+.4*Math.sin(performance.now()/150);c.beginPath();c.ellipse(0,-h*.5,w*.72,h*.62,0,0,TAU);c.strokeStyle='#f2b33d';c.lineWidth=3;c.stroke();c.globalAlpha=1}
  if(q==null&&fill<.98){c.fillStyle='#8a5a36';c.font=`600 ${Math.round(S*.03)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(Math.round(fill*100)+' %',0,-h*.58)}c.restore()}
 };
 const S8=L=>L.S*.012;
 MINIG.muehle={n:['Mehl mahlen','Grinding flour'],g:MUEHLEG,steps:[STEPS,['Pull the lever on the sluice up or down: more water turns the wheel faster. The brook swells and weakens again, so keep adjusting.', 'Drag the sheaves of grain from the pile into the hopper. If the hopper runs empty, the stones grind dry and get hot.', 'Keep the speed in the green: too slow gives only coarse meal, too fast heats the stones. If they glow, they get damaged.', 'Drag full flour sacks onto the cart, or the flour spills. When all the grain is ground, the round is over: your pay depends on how much of it is fine and how the stones held up.']],how:['Regle mit dem Schütz das Wasser, wirf Kornbündel in den Trichter, halte die Drehzahl im Grünen und lade volle Mehlsäcke auf den Wagen. Zwölf Bündel sind eine Runde.','Control the water with the sluice, throw sheaves into the hopper, keep the speed in the green and load full flour sacks onto the cart. Twelve sheaves make a round.']};
}
