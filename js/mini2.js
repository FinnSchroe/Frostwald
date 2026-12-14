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
