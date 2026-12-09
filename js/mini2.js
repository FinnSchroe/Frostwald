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
  if(R.held){const h=R.held,a=mgP(off+h.x*MGK,(h.y-BH/2)*MGK),b=mgP(off+h.x*MGK,g.tower.length?B.topY(g)*MGK:0);c.strokeStyle='rgba(255,240,200,.4)';c.setLineDash([4,6]);c.lineWidth=1.5;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([]);strBale(c,h.b,off,h.x,h.y,0,true)}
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
 const u=Math.exp(-(3.5*rms+1*mx)),f=(.08+.92*u)*(n>=10?1:.4+.6*Math.pow(n/10,1.5));return{f,u,rms,mx}}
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
