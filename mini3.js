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
// ===== Angeln (Fischerhütte, 5.77): auswerfen, Biss abwarten, Spannung halten, im richtigen Moment ziehen → Fisch fliegt in den Eimer =====
// Im Winter (SEA 0) steht man auf dem Eis und angelt durch ein Loch. Ziel: 3 Fische, dafür 5 Köder. Dauer im Mittel etwa 50–70 s.
// Drill: Halten = einholen (Spannung steigt), Loslassen = Spannung fällt; Fluchten des Fisches ziehen sie hoch. Zu straff → Schnur reißt, zu locker → Fisch weg.
// Wertung: je Fisch q = 0,5 + 0,25 × Anteil der Drillzeit im grünen Bereich + 0,25 × Zug-Treffer; f = 0,1 + 0,9 × Summe q / 3.
const FI={N:3,BAIT:5,LO:.3,HI:.72,SNAP:.95,UP:.6,DN:.55,RUN:.62,REEL:.19,JUMP:1.35};
const FISHK=[{n:['Barsch','perch'],c:'#6f8a4a',b:'#c9c27a',st:1,l:.34},{n:['Forelle','trout'],c:'#7a8a8a',b:'#e9c8b4',sp:1,l:.38},{n:['Hecht','pike'],c:'#5a7a4a',b:'#d8d0a0',sp:1,l:.55},{n:['Rotauge','roach'],c:'#8a9aa8',b:'#e8ecef',fin:'#c8503a',l:.28},{n:['Saibling','char'],c:'#4f6a72',b:'#e89a5a',sp:1,l:.36}];
// Fisch in Seitenansicht (Pixel): Mitte x,y, Länge L, Richtung dir (1 = nach rechts), Schwanzschlag w
function mgFish(c,x,y,L,dir,k,w,rot){c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(dir,1);const h=L*.28*(k.n[0]==='Hecht'?.75:1);
 c.fillStyle=k.c;c.beginPath();c.moveTo(-L*.42,0);c.lineTo(-L*.62,-h*.6+w*h*.4);c.lineTo(-L*.6,h*.6+w*h*.4);c.closePath();c.fill();
 c.fillStyle=k.fin||k.c;c.beginPath();c.moveTo(-L*.05,-h*.45);c.lineTo(-L*.2,-h*.85);c.lineTo(L*.12,-h*.45);c.fill();
 const g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,k.c);g.addColorStop(.55,mix(k.c,k.b,.6));g.addColorStop(1,k.b);c.fillStyle=g;c.beginPath();c.ellipse(0,0,L*.45,h/2,0,0,7);c.fill();
 if(k.st){c.fillStyle='rgba(30,40,20,.45)';for(let i=0;i<4;i++){c.fillRect(-L*.25+i*L*.13,-h*.45,L*.04,h*.6)}}
 if(k.sp){c.fillStyle='rgba(40,30,30,.55)';for(let i=0;i<9;i++)c.fillRect(-L*.3+hsh(i,71)*L*.55,-h*.35+hsh(i,72)*h*.45,Math.max(1,L*.025),Math.max(1,L*.025))}
 c.fillStyle=k.fin||mix(k.c,k.b,.4);c.beginPath();c.moveTo(L*.08,h*.1);c.lineTo(-L*.06,h*.45);c.lineTo(L*.14,h*.3);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(L*.3,-h*.08,Math.max(1.5,L*.05),0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(L*.31,-h*.08,Math.max(1,L*.028),0,7);c.fill();
 c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1;c.beginPath();c.arc(L*.2,0,h*.38,-1.1,1.1);c.stroke();c.restore()}
const FISCHG={
 ice:()=>SEA===0,
 new(R){Object.assign(R,{ph:'cast',k:0,caught:[],bait:FI.BAIT,T:0,d:1,hold:false,tw:0,pt:[],amb:[0,1,2,3].map(i=>({x:hsh(i,81)*6,y:-.6-hsh(i,82)*1.1,v:(hsh(i,83)-.5)*.5||.2,k:FISHK[i%FISHK.length],l:.6+hsh(i,84)*.5})),msg:null,pi:Math.floor(Math.random()*Math.max(1,workers(R.b).length))});this.cfg(R)},
 cfg(R){const I=SEA===0;R.ice=I;R.hole=I?2.9:null;R.bob=I?2.9:4.55;R.tip=I?[2.55,1.05]:[3.05,2.15];R.hand=I?[1.75,.96]:[1.35,1.29];R.bk=I?[.85,.22]:[.35,.55];R.floor=I?.22:.55;R.near=I?[2.9,-.35]:[2.95,-.12]},
 hud(R){return mgL(`Fische ${R.caught.length}/${FI.N} · Köder ${R.bait}`,`Fish ${R.caught.length}/${FI.N} · Bait ${R.bait}`)},
 view(W,H){if(H>W*1.2){const s=Math.min(W/4.6,H/8.6);MGV={W,H,s,ox:.1*s,fy:H-Math.min(4.2*s,H*.5),tall:1};return}const s=Math.min(W/5.8,H/4.4);const fy=Math.min(H*.6,2.9*s+Math.max(30,H*.06));MGV={W,H,s,ox:(W-5.8*s)/2+.45*s,fy}},
 bottom(){return Math.max(-3.8,-(MGV.H-MGV.fy)/MGV.s+.3)},
 fishPos(R){const e=1-R.d,sx=Math.min(R.ice?4.3:4.55,(MGV.W-MGV.ox)/MGV.s-.5),sy=Math.max(this.bottom()+.35,MGV.tall?-2.4:-1.45),[nx,ny]=R.near;const w=R.run?Math.sin(R.tw*9)*.18:Math.sin(R.tw*2.3)*.08;return[sx+(nx-sx)*e+w,sy+(ny-sy)*e+Math.sin(R.tw*3.1)*.05]},
 splash(R,x,y,n,col){for(let i=0;i<n;i++)R.pt.push({x,y,vx:(Math.random()-.5)*2.2,vy:1+Math.random()*2.4,life:.5+Math.random()*.5,c:col||'rgba(220,240,255,.9)'})},
 frame(R,c,dt,t,W,H){this.view(W,H);if(!R.ice)R.bob=Math.min(4.55,(W-MGV.ox)/MGV.s-.45);const s=MGV.s,ice=R.ice,n=mgNight(),wx=weather(gNow()),sn=SNO()||ice;R.tw+=dt;
  // Ablauf
  if(R.ph==='throw'){R.th+=dt/.8;if(R.th>=1){R.ph='wait';R.wait=2.2+Math.random()*2.8;R.nib=[];const k=1+Math.floor(Math.random()*3);for(let i=0;i<k;i++)R.nib.push(.6+Math.random()*(R.wait-1));if(!ice)this.splash(R,R.bob,0,6)}}
  else if(R.ph==='wait'){R.wt=(R.wt||0)+dt;R.dip=0;for(const x of R.nib)if(R.wt>x&&R.wt<x+.35)R.dip=Math.sin((R.wt-x)/.35*Math.PI)*.07;
   if(R.wt>=R.wait){R.ph='drill';R.T=.45;R.d=1;R.run=0;R.runT=.4;R.zone=0;R.dtot=0;R.hiT=0;R.loT=0;R.fk=FISHK[Math.floor(Math.random()*FISHK.length)];R.fl=R.fk.l*(.85+Math.random()*.4);R.str=.85+R.fl*.6;R.wt=0;this.splash(R,R.bob,0,10);R.msg=[mgL('Biss!','Bite!'),1];mgTip('fi_drill',mgL('Halten holt ein, Loslassen gibt nach. Bleib im Grünen.','Hold to reel in, let go to give line. Stay in the green.'),3)}}
  else if(R.ph==='drill'){R.runT-=dt;if(R.runT<=0){R.run=!R.run;R.runT=R.run?.5+Math.random()*.9*R.str:.9+Math.random()*1.6}
   R.T+=((R.hold?FI.UP:-FI.DN)+(R.run?FI.RUN*R.str:0))*dt;R.T=Math.max(0,Math.min(1,R.T));const inz=R.T>=FI.LO&&R.T<=FI.HI;R.dtot+=dt;if(inz)R.zone+=dt;
   if(inz)R.d-=FI.REEL*dt*(R.hold?1:.55)*(R.run?.4:1);
   R.hiT=R.T>=FI.SNAP?R.hiT+dt:0;R.loT=R.T<=.08?R.loT+dt:0;
   if(R.hiT>.3)this.lose(R,mgL('Schnur gerissen! Zu viel Zug.','Line snapped! Too much pull.'));
   else if(R.loT>1.5)this.lose(R,mgL('Der Fisch hat sich losgemacht. Zu wenig Spannung.','The fish got away. Not enough tension.'));
   else if(R.d<=0){R.d=0;R.ph='surf';R.st=0;R.jumps=0;R.hold=false;R.msg=[mgL('Jetzt ziehen!','Pull now!'),1.1];mgTip('fi_surf',mgL('Tippe, wenn der Fisch ganz oben ist.','Tap when the fish is at the top.'),2.5)}}
  else if(R.ph==='surf'){R.st+=dt;const jp=(R.st%FI.JUMP)/FI.JUMP;if(R.st>=FI.JUMP*(R.jumps+1)){R.jumps++;this.splash(R,R.near[0],0,6);if(R.jumps>=4)this.lose(R,mgL('Zu lange gewartet, der Fisch ist weg.','Waited too long, the fish is gone.'))}R.jp=jp}
  else if(R.ph==='fly'){R.ft+=dt/.85;if(R.ft>=1){if(R.hit){R.caught.push(R.q);R.bucketSplash=.6;this.splash(R,R.bk[0],R.floor+.42,12);R.msg=[mgL(`${R.fk.n[0]} im Eimer!`,`${R.fk.n[1][0].toUpperCase()+R.fk.n[1].slice(1)} in the bucket!`),1.3]}else{R.ph='flop';R.fp=0;return this.frameDraw(R,c,dt,t)}this.next(R)}}
  else if(R.ph==='flop'){R.fp+=dt/1.1;if(R.fp>=1){this.splash(R,R.near[0],0,10);this.lose(R,mgL('Daneben! Der Fisch ist zurück ins Wasser gezappelt.','Missed! The fish flopped back into the water.'))}}
  else if(R.ph==='pause'){R.pz-=dt;if(R.pz<=0)this.next(R,1)}
  this.frameDraw(R,c,dt,t)},
 lose(R,msg){R.ph='pause';R.pz=1.2;R.lost=msg;R.msg=[msg,1.8];R.hold=false;R.T=0},
 next(R,afterLose){if(R.caught.length>=FI.N||R.bait<=0){if(!R.ended){R.ended=1;R.ph='end';setTimeout(()=>this.finish(R),afterLose?200:700)}return}R.ph='cast';R.wt=0;R.T=0;R.d=1},
 frameDraw(R,c,dt,t){const V=MGV,s=V.s,ice=R.ice,n=mgNight(),wx=weather(gNow()),sn=SNO()||ice,P=mgP;
  // Himmel
  const sky=c.createLinearGradient(0,0,0,V.fy);sky.addColorStop(0,mix('#7fa9d8','#08102a',n));sky.addColorStop(1,mix('#eaf1f7','#1b2b52',n));c.fillStyle=sky;c.fillRect(0,0,V.W,V.fy);
  if(n>.3){c.fillStyle='#fff';for(let i=0;i<50;i++){c.globalAlpha=.4+.6*hsh(i,3);c.fillRect(hsh(i,1)*V.W,hsh(i,2)*V.fy*.55,1.6,1.6)}c.globalAlpha=1}
  if(wx.aur*n>.05){c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.strokeStyle=`rgba(80,255,170,${.22*wx.aur*n})`;c.lineWidth=s*.28;c.beginPath();for(let i=0;i<=30;i++){const x=V.W*i/30,y=V.fy*(.12+k*.07)+Math.sin(i*.5+t*.4+k)*s*.35;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.globalCompositeOperation='source-over'}
  if(n<.7){c.fillStyle=`rgba(255,255,255,${.75*(1-n)})`;for(let i=0;i<5;i++){const x=((hsh(i,141)*V.W+t*(4+i*1.5))%(V.W+s*3))-s*1.5,y=V.fy*(.1+hsh(i,142)*.35),w=s*(.6+hsh(i,143)*.6);for(let k=0;k<4;k++){c.beginPath();c.ellipse(x+(k-1.5)*w*.42,y-(k%3===1?w*.12:0),w*.38,w*.2,0,0,7);c.fill()}}}
  // anderes Ufer mit Tannen
  const hb=V.fy-s*.28;c.fillStyle=mix('#9fb4c8','#141c38',n);c.beginPath();c.moveTo(0,hb);for(let i=0;i<=20;i++)c.lineTo(V.W*i/20,hb-s*(.75+Math.sin(i*.8+2)*.25+Math.sin(i*2.1)*.1));c.lineTo(V.W,hb);c.fill();
  const fc=mix(sn?'#6f8a9a':'#4f7a68','#0e1628',n),fc2=mix(sn?'#5f7a8a':'#3f6a58','#0a1222',n);for(let i=0;i<26;i++){const x=hsh(i,91)*V.W*1.1-V.W*.05,h=s*(.55+hsh(i,92)*.45);mgFir(c,x,hb+2,h,h*.5,fc,fc2,sn,fc2)}
  c.fillStyle=mix(sn?'#e6edf5':GRASS[SEA][1],'#1a2238',n*.8);c.fillRect(0,hb-2,V.W,s*.1);
  // Wasseroberfläche (flacher Blick) und Unterwasser
  const sf=c.createLinearGradient(0,hb,0,V.fy);sf.addColorStop(0,mix(ice?'#c9dbe8':'#7ea6c0','#1a2a48',n));sf.addColorStop(1,mix(ice?'#dfeaf3':'#5d8db0','#122040',n));c.fillStyle=sf;c.fillRect(0,hb+s*.08,V.W,V.fy-hb-s*.08);
  if(!ice){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;for(let i=0;i<16;i++){const y=hb+s*.12+hsh(i,95)*(V.fy-hb-s*.14),x=((hsh(i,96)*V.W+t*8*(1+hsh(i,97)))%(V.W+60))-30;c.beginPath();c.moveTo(x,y);c.lineTo(x+s*(.2+hsh(i,98)*.3),y);c.stroke()}}
  const uw=c.createLinearGradient(0,V.fy,0,V.H);uw.addColorStop(0,mix(ice?'#3f6f8c':'#3f86a0','#0b1830',n));uw.addColorStop(1,mix(ice?'#1c3550':'#1d4a5a','#050c1a',n));c.fillStyle=uw;c.fillRect(0,V.fy,V.W,V.H-V.fy);
  // Lichtstrahlen
  if(n<.6){c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=ice?P(R.hole,0)[0]:(i+.3)/5*V.W+Math.sin(t*.3+i)*s*.3;c.fillStyle=`rgba(180,230,255,${(ice?.07:.04)*(1-n)})`;c.beginPath();c.moveTo(x-s*.12,V.fy);c.lineTo(x+s*.12,V.fy);c.lineTo(x+s*(.6+i*.1)*(ice?.6:1),V.H);c.lineTo(x-s*(.3)*(ice?.6:1),V.H);c.fill();if(ice&&i>1)break}c.globalCompositeOperation='source-over'}
  // Grund: Sand, Steine, Pflanzen
  const by=P(0,this.bottom())[1];c.fillStyle=mix('#6a6248','#0a1020',n*.8);c.beginPath();c.moveTo(0,V.H);c.lineTo(0,by);for(let i=0;i<=16;i++)c.lineTo(V.W*i/16,by+Math.sin(i*1.7)*s*.08);c.lineTo(V.W,V.H);c.fill();
  for(let i=0;i<9;i++){const x=hsh(i,101)*V.W,y=by+s*.05;c.fillStyle=mix('#6a7078','#0a1020',n*.8);c.beginPath();c.ellipse(x,y,s*(.12+hsh(i,102)*.15),s*.08,0,Math.PI,0);c.fill()}
  c.strokeStyle=mix('#3f7a4a','#0a1a20',n*.8);c.lineWidth=Math.max(2,s*.05);c.lineCap='round';for(let i=0;i<10;i++){const x=hsh(i,111)*V.W,h=s*(.5+hsh(i,112)*.9);c.beginPath();c.moveTo(x,by+s*.05);c.quadraticCurveTo(x+Math.sin(t*1.2+i)*s*.18,by-h*.5,x+Math.sin(t*1.1+i*2)*s*.25,by-h);c.stroke()}
  // Fische im Hintergrund
  c.globalAlpha=.45;for(const f of R.amb){f.x+=f.v*dt;if(f.x>6.5)f.x=-1.2;if(f.x<-1.2)f.x=6.5;const p=P(f.x,f.y*(V.tall?1.9:1)+Math.sin(t+f.l*9)*.05);mgFish(c,p[0],p[1],f.l*.55*s,Math.sign(f.v)||1,f.k,Math.sin(t*6+f.l*7),0)}c.globalAlpha=1;
  // Eis oder Steg
  if(ice){const it=P(0,R.floor)[1],hx0=P(R.hole-.28,0)[0],hx1=P(R.hole+.28,0)[0];c.fillStyle=mix('#cfe2ee','#22304a',n*.7);c.fillRect(0,it,hx0,V.fy-it+s*.06);c.fillRect(hx1,it,V.W-hx1,V.fy-it+s*.06);
   c.fillStyle=mix('#f4f8fd','#2a3654',n*.7);c.fillRect(0,it-s*.06,hx0,s*.08);c.fillRect(hx1,it-s*.06,V.W-hx1,s*.08);
   c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;for(let i=0;i<8;i++){const x=hsh(i,121)*V.W;if(x>hx0-8&&x<hx1+8)continue;c.beginPath();c.moveTo(x,it+s*.06);c.lineTo(x+s*.15,V.fy);c.stroke()}
   c.fillStyle=mix('#1d4a66','#081428',n);c.fillRect(hx0,it+s*.02,hx1-hx0,V.fy-it);c.fillStyle='rgba(255,255,255,.7)';c.fillRect(hx0-3,it-s*.03,6,s*.05);c.fillRect(hx1-3,it-s*.03,6,s*.05)
   // Eisbrocken am Loch
   for(let i=0;i<4;i++){const p=P(R.hole+(i<2?-.45-i*.12:.4+(i-2)*.14),R.floor+.03);c.fillStyle='#e8f2fa';c.fillRect(p[0]-s*.05,p[1]-s*.05,s*.1,s*.06)}}
  else{const dy=P(0,R.floor)[1],x1=P(2.25,0)[0];for(const px of[-.3,.9,2.1]){const a=P(px,R.floor),b=P(px,this.bottom());c.fillStyle=mix('#5a3a22','#0a0a14',n*.6);c.fillRect(a[0]-s*.06,a[1],s*.12,b[1]-a[1])}
   c.fillStyle=mix('#9a6a40','#1a1420',n*.6);c.fillRect(0,dy,x1,s*.12);c.fillStyle=mix('#b98a58','#1a1420',n*.6);c.fillRect(0,dy,x1,s*.035);c.strokeStyle='rgba(40,20,8,.4)';c.lineWidth=1;for(let x=P(-1,0)[0];x<x1;x+=s*.32){c.beginPath();c.moveTo(x,dy);c.lineTo(x,dy+s*.12);c.stroke()}
   c.fillStyle='rgba(0,0,0,.15)';c.fillRect(0,V.fy,x1,s*.08)}
  // Eimer mit Wasser und gefangenen Fischen
  {const[bx,bz]=R.bk,b0=P(bx,bz),w=s*.42,h=s*.42;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(b0[0],b0[1],w*.6,s*.05,0,0,7);c.fill();
   R.caught.forEach((q,i)=>{const k=R.ck&&R.ck[i]||FISHK[0];mgFish(c,b0[0]-w*.15+i*w*.18,b0[1]-h-s*.05,s*.32,1,k,Math.sin(t*5+i)*.5,-1.2+i*.3)});
   const g=c.createLinearGradient(b0[0]-w/2,0,b0[0]+w/2,0);g.addColorStop(0,'#7a8696');g.addColorStop(.4,'#d3dae2');g.addColorStop(1,'#6a7484');c.fillStyle=g;c.beginPath();c.moveTo(b0[0]-w/2,b0[1]-h);c.lineTo(b0[0]+w/2,b0[1]-h);c.lineTo(b0[0]+w*.4,b0[1]);c.lineTo(b0[0]-w*.4,b0[1]);c.closePath();c.fill();
   c.strokeStyle='#5a6472';c.lineWidth=Math.max(1.5,s*.025);for(const f of[.25,.75]){const y=b0[1]-h*f;c.beginPath();c.moveTo(b0[0]-w*(.4+.1*f),y);c.lineTo(b0[0]+w*(.4+.1*f),y);c.stroke()}
   c.fillStyle=mix('#4a8ab0','#10204a',n*.6);c.beginPath();c.ellipse(b0[0],b0[1]-h,w/2,s*.06,0,0,7);c.fill();c.strokeStyle='#9aa4b2';c.lineWidth=Math.max(1.5,s*.03);c.stroke();
   c.strokeStyle='#4a5260';c.lineWidth=Math.max(1,s*.018);c.beginPath();c.arc(b0[0],b0[1]-h,w*.5,Math.PI*1.05,Math.PI*1.95);c.stroke();
   if(R.bucketSplash>0){R.bucketSplash-=dt}}
  // Angler: Leute vom Betrieb
  {const crew=workers(R.b),p=crew[R.pi||0]||crew[0]||S.p.find(q=>!q.kid);if(p){const[hx,hz]=R.hand,feet=P(hx-.35,R.floor),u=s*1.72/28;c.save();c.beginPath();c.rect(feet[0]-s*1.2,0,s*1.2+u*7.6,V.H);c.clip();try{person(c,p,feet[0],feet[1],u,'fish',t,false,0,true)}catch(e){}c.restore()}}
  // Rute (biegt sich mit der Spannung) und Schnur
  const H0=P(...R.hand),tipB=R.tip,ben=(R.ph==='drill'?R.T:R.ph==='surf'?.5:.05),tip=[tipB[0]-ben*.25,tipB[1]-ben*.55],T0=P(...tip),mid=P((R.hand[0]+tipB[0])/2+.05,(R.hand[1]+tipB[1])/2+.2-ben*.1);
  c.strokeStyle='#5a3a22';c.lineWidth=Math.max(2,s*.045);c.lineCap='round';c.beginPath();c.moveTo(H0[0],H0[1]);c.quadraticCurveTo(mid[0],mid[1],T0[0],T0[1]);c.stroke();c.strokeStyle='#2b1d12';c.lineWidth=Math.max(3,s*.07);c.beginPath();c.moveTo(H0[0],H0[1]);c.lineTo(H0[0]+(mid[0]-H0[0])*.3,H0[1]+(mid[1]-H0[1])*.3);c.stroke();
  // Ende der Schnur
  let end=null,fish=null;
  if(R.ph==='throw'){const e=R.th,x=tip[0]+(R.bob-tip[0])*e,y=tip[1]+(0-tip[1])*e+(ice?0:Math.sin(e*Math.PI)*1.2);end=[x,ice?tip[1]-(tip[1]+.5)*e:y]}
  else if(R.ph==='wait'){end=[R.bob,ice?-.5:-(R.dip||0)];R.fpre=R.fpre||0}
  else if(R.ph==='drill'){fish=this.fishPos(R);end=fish}
  else if(R.ph==='surf'){const jp=R.jp,air=jp>.2&&jp<.8,hh=air?Math.sin((jp-.2)/.6*Math.PI)*.9:0;fish=[R.near[0]+(air?(jp-.5)*.3:0),air?R.floor*0+hh-.05:R.near[1]+Math.sin(R.st*12)*.04];end=fish;if(jp>.18&&jp<.22&&!R.sp1){R.sp1=1;this.splash(R,R.near[0],0,8)}if(jp>.5)R.sp1=0}
  else if(R.ph==='fly'){const e=R.ft,a=R.f0,b=R.hit?[R.bk[0],R.bk[1]+.4]:R.miss;fish=[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e+Math.sin(e*Math.PI)*1.3];end=fish}
  else if(R.ph==='flop'){const e=R.fp,a=R.miss,tx=R.near[0];fish=[a[0]+(tx-a[0])*e,(e<.8?a[1]:a[1]-(e-.8)*5*(a[1]+.3))+Math.abs(Math.sin(e*Math.PI*4))*.25*(1-e)];end=null}
  else if(R.ph==='cast'||R.ph==='pause'||R.ph==='end'){end=[tip[0]+.02,tip[1]-.6]}
  if(end){const E=P(...end);c.strokeStyle='rgba(235,240,245,.8)';c.lineWidth=1.2;c.beginPath();c.moveTo(T0[0],T0[1]);if(R.ph==='drill'||R.ph==='surf')c.lineTo(E[0],E[1]);else c.quadraticCurveTo((T0[0]+E[0])/2,Math.max(T0[1],E[1])+s*.15,E[0],E[1]);c.stroke();
   if(!ice&&(R.ph==='wait'||R.ph==='throw')){const B=P(end[0],R.ph==='wait'?-(R.dip||0):end[1]);c.fillStyle='#fbfdff';c.beginPath();c.arc(B[0],B[1]-s*.05,s*.06,Math.PI,0);c.fill();c.fillStyle='#d8402e';c.beginPath();c.arc(B[0],B[1]-s*.05,s*.06,0,Math.PI);c.fill();c.fillStyle='#2b1d12';c.fillRect(B[0]-1,B[1]-s*.18,2,s*.08);
    if(R.ph==='wait'){const H=P(R.bob,-.75);c.strokeStyle='rgba(235,240,245,.45)';c.beginPath();c.moveTo(B[0],B[1]);c.lineTo(H[0],H[1]);c.stroke();c.fillStyle='#d07a5a';c.beginPath();c.arc(H[0],H[1],Math.max(2,s*.025),0,7);c.fill();
     // ein Fisch schnuppert am Köder
     const fx=R.bob+.5-Math.min(.42,(R.wt||0)/R.wait*.5)+(R.dip?.04:0),fp=P(fx,-.78);c.globalAlpha=.85;mgFish(c,fp[0],fp[1],s*.3,-1,FISHK[(R.k+R.bait)%FISHK.length],Math.sin(t*7),0);c.globalAlpha=1}}
   if(ice&&R.ph==='wait'){const H=P(R.bob,-.5);c.fillStyle='#d07a5a';c.beginPath();c.arc(H[0],H[1],Math.max(2,s*.025),0,7);c.fill();const fx=R.bob+.5-Math.min(.42,(R.wt||0)/R.wait*.5)+(R.dip?.04:0),fp=P(fx,-.55);c.globalAlpha=.85;mgFish(c,fp[0],fp[1],s*.3,-1,FISHK[(R.k+R.bait)%FISHK.length],Math.sin(t*7),0);c.globalAlpha=1}}
  if(fish){const F=P(...fish),L=(R.fl||.35)*s*1.2,dir=R.ph==='fly'?(R.hit||R.miss[0]<R.f0[0]?-1:1):R.ph==='flop'?1:-1,rot=R.ph==='surf'||R.ph==='fly'?-.9*dir:R.ph==='drill'?(R.run?.3:-.2):0;mgFish(c,F[0],F[1],L,dir,R.fk||FISHK[0],Math.sin(t*(R.run?18:8)),rot)}
  // Spritzer
  for(const q of R.pt){q.life-=dt;q.vy-=9*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const p=P(q.x,q.y);c.fillStyle=q.c;c.globalAlpha=Math.max(0,Math.min(1,q.life*2));c.beginPath();c.arc(p[0],p[1],Math.max(1.5,s*.03),0,7);c.fill()}c.globalAlpha=1;R.pt=R.pt.filter(q=>q.life>0);
  // Regen macht Ringe, Schnee/Regen fallen
  if(wx.rain>.05&&!ice){c.strokeStyle='rgba(255,255,255,.4)';for(let i=0;i<10;i++){const f=(t*1.3+hsh(i,131))%1,x=hsh(i,132)*V.W;c.beginPath();c.ellipse(x,V.fy-2,f*s*.2,f*s*.04,0,0,7);c.stroke()}}
  hzWeather(c,t);
  // Laterne nachts
  if(n>.25){const lp=P(ice?.2:2.1,(ice?R.floor:R.floor)+(ice?.45:.9));if(!ice){mgBeam(c,2.1,R.floor,2.1,R.floor+.8,.05,'#5a3a22')}c.fillStyle='#2b1d12';c.fillRect(lp[0]-s*.08,lp[1]-s*.1,s*.16,s*.2);c.fillStyle='#ffd27a';c.fillRect(lp[0]-s*.05,lp[1]-s*.07,s*.1,s*.14);hzNightOver(c);c.globalCompositeOperation='lighter';const gl=c.createRadialGradient(lp[0],lp[1],2,lp[0],lp[1],s*2.4);gl.addColorStop(0,`rgba(255,200,110,${.45*n})`);gl.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=gl;c.fillRect(0,0,V.W,V.H);c.globalCompositeOperation='source-over'}
  // Spannungsanzeige
  if(R.ph==='drill'){const bw=Math.max(14,s*.22),bh=Math.min(V.H*.55,s*2.4),x=V.tall?16:V.W-bw-16,y=V.tall?V.fy+s*.5:(V.H-bh)/2;c.fillStyle='rgba(255,250,238,.9)';c.beginPath();c.roundRect?c.roundRect(x-6,y-26,bw+12,bh+52,10):c.rect(x-6,y-26,bw+12,bh+52);c.fill();
   c.fillStyle='#e8d9c0';c.fillRect(x,y,bw,bh);c.fillStyle='#7bbf6a';c.fillRect(x,y+bh*(1-FI.HI),bw,bh*(FI.HI-FI.LO));c.fillStyle='#d8584a';c.fillRect(x,y,bw,bh*(1-FI.SNAP));
   const ty=y+bh*(1-R.T);c.fillStyle='#2b1d12';c.fillRect(x-4,ty-2,bw+8,4);c.font=`600 11px Fredoka,sans-serif`;c.textAlign='center';c.fillText(mgL('Zug','Pull'),x+bw/2,y-10);c.fillText(Math.round((1-R.d)*100)+'%',x+bw/2,y+bh+18);c.textAlign='left';
   if(R.run){c.fillStyle='rgba(255,250,238,.9)';const fp=P(...this.fishPos(R));c.font=`600 ${Math.max(12,s*.18)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(mgL('zieht!','pulling!'),fp[0],fp[1]-s*.3);c.textAlign='left'}}
  if(R.ph==='surf'){const F=P(R.near[0],.9),jp=R.jp,air=jp>.2&&jp<.8,q=air?Math.max(0,1-Math.abs(jp-.5)/.3):0;c.strokeStyle=`rgba(255,240,150,${.4+.6*q})`;c.lineWidth=3+5*q;c.beginPath();c.arc(F[0],F[1],s*.22,0,7);c.stroke()}
  if(R.ph==='cast'&&!R.ended){const p=P(R.ice?R.hole:R.bob,R.ice?-.7:.9),tx=mgL(R.ice?'Tippen: Köder ins Loch':'Tippen zum Auswerfen',R.ice?'Tap: lower the bait':'Tap to cast');c.font=`600 ${Math.max(13,s*.2)}px Fredoka,sans-serif`;const tw=c.measureText(tx).width,x=Math.max(tw/2+10,Math.min(V.W-tw/2-10,p[0]));c.fillStyle='rgba(255,250,238,.92)';c.textAlign='center';c.fillText(tx,x,p[1]);c.textAlign='left'}
  if(R.msg){R.msg[1]-=dt;const fs=Math.max(14,Math.min(20,s*.22)),mw=Math.min(V.W*.86,440);c.font=`600 ${fs}px Fredoka,sans-serif`;const L=[];let ln='';for(const w of R.msg[0].split(' ')){const tt=ln?ln+' '+w:w;if(c.measureText(tt).width>mw-28&&ln){L.push(ln);ln=w}else ln=tt}L.push(ln);
   const bw=Math.max(...L.map(x=>c.measureText(x).width))+32,lh=fs*1.3,bh=L.length*lh+14,cx=V.W/2,cy=Math.max(bh/2+12,V.fy-s*(V.tall?3.1:1.9));c.globalAlpha=Math.min(1,R.msg[1]*2);c.fillStyle='rgba(255,250,238,.95)';c.beginPath();c.roundRect?c.roundRect(cx-bw/2,cy-bh/2,bw,bh,14):c.rect(cx-bw/2,cy-bh/2,bw,bh);c.fill();c.fillStyle='#3a2616';c.textAlign='center';c.textBaseline='middle';L.forEach((x,i)=>c.fillText(x,cx,cy-bh/2+7+lh*(i+.5)));c.textAlign='left';c.textBaseline='alphabetic';c.globalAlpha=1;if(R.msg[1]<=0)R.msg=null}},
 down(R){mgBegin();
  if(R.ph==='cast'){if(R.bait<=0)return true;R.bait--;R.k++;R.ph='throw';R.th=0;R.wt=0;R.dip=0;return true}
  if(R.ph==='drill'){R.hold=true;return true}
  if(R.ph==='surf'){const jp=R.jp,air=jp>.2&&jp<.8;if(!air){R.msg=[mgL('Zu früh, warte bis er springt!','Too early, wait for the jump!'),1];return true}
   const q=Math.max(0,1-Math.abs(jp-.5)/.3);R.pq=q;R.hit=q>=.3;R.f0=[R.near[0],Math.sin((jp-.2)/.6*Math.PI)*.9];R.miss=[R.bk[0]+(jp<.5?.95:-.55)+(jp<.5?0:0),R.floor];R.ph='fly';R.ft=0;
   if(R.hit){R.q=.5+.25*(R.zone/Math.max(.1,R.dtot))+.25*Math.min(1,q/.8);(R.ck=R.ck||[]).push(R.fk)}return true}
  return true},
 move(){},
 up(R){R.hold=false},
 finish(R){const n=R.caught.length,sum=R.caught.reduce((a,b)=>a+(.8+.2*b),0),used=FI.BAIT-R.bait,f=n>=FI.N?Math.max(.85,1-.05*Math.max(0,used-FI.N)):Math.min(1,.1+.9*sum/FI.N); // 5.95 (Finn): 3 Fische mit 3 Ködern = volle Belohnung; jeder Köder mehr kostet 5 %
  mgEnd(n>=FI.N?mgL('Drei Fische im Eimer','Three fish in the bucket'):n?mgL(`${n} ${n===1?'Fisch':'Fische'} im Eimer`,`${n} fish in the bucket`):mgL('Heute beißt nichts','Nothing biting today'),f,mgL(`${n} von ${FI.N} Fischen, ${FI.BAIT-R.bait} Köder gebraucht`,`${n} of ${FI.N} fish, ${FI.BAIT-R.bait} bait used`))}};
MINIG.fischer={n:['Angeln','Fishing'],g:FISCHG,steps:[['Tippen wirft die Angel aus (im Winter durchs Eisloch). Warte, bis der Fisch richtig beißt.','Halten holt die Schnur ein, Loslassen gibt nach. Halte den Zeiger im grünen Bereich: zu straff reißt die Schnur, zu locker ist der Fisch weg.','Ist der Fisch oben, springt er. Tippe, wenn er ganz oben ist, dann fliegt er in den Eimer.','Ziel: 3 Fische. Du hast 5 Köder.'],['Tap to cast (in winter through the ice hole). Wait until the fish really bites.','Hold to reel in, let go to give line. Keep the marker in the green: too tight snaps the line, too slack loses the fish.','When the fish is up, it jumps. Tap when it is at the top and it flies into the bucket.','Goal: 3 fish. You have 5 baits.']],how:['Wirf aus, warte auf den Biss, halte die Spannung im grünen Bereich und zieh im richtigen Moment: 3 Fische in den Eimer.','Cast, wait for the bite, keep the tension in the green and pull at the right moment: 3 fish into the bucket.']};
