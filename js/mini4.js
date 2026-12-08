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
