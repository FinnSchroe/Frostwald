function spark(x,y,s,a){ctx.fillStyle=`rgba(255,255,240,${a})`;ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x,y,x+s,y);ctx.quadraticCurveTo(x,y,x,y+s);ctx.quadraticCurveTo(x,y,x-s,y);ctx.quadraticCurveTo(x,y,x,y-s);ctx.fill()}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function coin(x,y,r){ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(x+1,y+1,r,0,6.283);ctx.fill();ctx.fillStyle='#ffcf4a';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#e6a21f';ctx.beginPath();ctx.arc(x,y,r*.55,0,6.283);ctx.fill()}
function updParts(dt){for(const q of parts){q.l+=dt;if(q.k===0||q.k===2){q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k===0)q.r+=dt*2.4;else q.vy+=60*dt}}parts=parts.filter(q=>q.l<q.ml)}
function puff(wx,wy,n){for(let i=0;i<n;i++)parts.push({k:2,x:wx+(Math.random()-.5)*20,y:wy+(Math.random()-.5)*10,vx:(Math.random()-.5)*50,vy:-30-Math.random()*30,l:0,ml:.7,r:1.8})}

// Bodenfarben: einmal pro Saisonstand berechnet, fließende Übergänge
let GPAL=null,GPK='';
function gpal(){if(!GBL)updSeason();const key=GBL[0].join()+GBL[1].join()+SNOWV.toFixed(3);if(key===GPK)return GPAL;GPK=key;GPAL=[];
 for(let q=0;q<8;q++){const l=q/7,g=GBL[0].map((v,i)=>v+(GBL[1][i]-v)*l),sn=[236-l*8,242-l*8,250-l*4],c=g.map((v,i)=>Math.round(v+(sn[i]-v)*SNOWV));GPAL.push(`rgb(${c.join(',')})`)}return GPAL}

// Sprite-Cache: Bäume werden einmal pro Zoomstufe gezeichnet und dann nur noch kopiert
const SPR=new Map();let SPRZ=0,SPRLW=0,SPRBAD=0;
// 6.20 (Finn): Beim Reinzoomen am Handy wurden die Baum-Bilder riesig (Zoom × Pixeldichte) und sprengten den Leinwand-Speicher von iOS: Dann blieb nur der Boden stehen.
// Jetzt: ab Faktor 5 werden Bäume direkt gezeichnet (nah sind es wenige), alte Bilder werden sofort freigegeben, und ohne Zeichenfläche wird direkt gezeichnet.
function cvFree(m){for(const v of m.values()){const c=v&&v.cv||v;if(c&&c.width!=null){c.width=0;c.height=0}}m.clear()}
function sprDraw(key,w,h,ax,ay,at,fn){const raw=zoom*DPR;if(raw>5||SPRBAD){ctx.save();ctx.translate(at[0],at[1]);fn(ctx);ctx.restore();return}
 const sc=Math.max(.5,Math.round(raw*4)/4);if(sc!==SPRZ||LW!==SPRLW||SPR.size>300){cvFree(SPR);SPRZ=sc;SPRLW=LW}
 let cv=SPR.get(key);if(!cv){cv=document.createElement('canvas');cv.width=Math.ceil(w*sc);cv.height=Math.ceil(h*sc);const g=cv.getContext('2d');if(!g){cv.width=cv.height=0;SPRBAD=1;cvFree(SPR);ctx.save();ctx.translate(at[0],at[1]);fn(ctx);ctx.restore();return}g.scale(sc,sc);g.translate(ax,ay);fn(g);SPR.set(key,cv)}
 ctx.drawImage(cv,at[0]-ax,at[1]-ay,w,h)}

// ---------- Brücken: Holzsteg, Holzbrücke, Steinbrücke ----------
function bridgeRun(i){const x=tX(i),y=tY(i),B=(a,b)=>inMap(a,b)&&BRIDGE[ix(a,b)],R=(a,b)=>inMap(a,b)&&(ROAD[ix(a,b)]||PLZ[ix(a,b)]);
 const ax=B(x+1,y)||B(x-1,y)?1:B(x,y+1)||B(x,y-1)?0:(R(x+1,y)||R(x-1,y))?1:0,ay=1-ax;let sx=x,sy=y;while(B(sx-ax,sy-ay)){sx-=ax;sy-=ay}
 const t=[];let cx=sx,cy=sy,lv=1;while(B(cx,cy)){const k=ix(cx,cy);t.push(k);lv=Math.max(lv,BRIDGE[k]);cx+=ax;cy+=ay}return{t,ax,ay,sx,sy,lv:Math.min(3,lv)}}
function drawBridge(c,r,lo){const{t,ax,sx,sy,lv}=r,n=t.length,SN=SNO(),hw=[0,.24,.33,.42][lv],A=[0,1,4,6][lv]*Math.min(1,n/2.5);
 const P=(u,v,z)=>{const w=ax?W2(sx+u,sy+.5+v):W2(sx+.5+v,sy+u);return[w[0],w[1]-z]};
 const e=u=>A*Math.sin(Math.PI*clamp(u/n,0,1)),U0=-.2,U1=n+.2,K=Math.max(2,n*3),us=[];for(let k=0;k<=K;k++)us.push(U0+(U1-U0)*k/K);
 const deckC=lv===3?(SN?'#d9dde6':'#b9b3bf'):(SN?'#d8cbb8':'#a8784e'),faceC=lv===3?'#8f8999':'#6a4630',dark='#2a3146';
 const edge=(v,dz)=>us.map(u=>P(u,v,e(u)+dz));
 // Pfähle bzw. Pfeiler hinten
 if(lv<3)for(let k=0;k<=n;k++){const u=k===0?.05:k===n?n-.05:k,ez=e(u);for(const v of[-hw]){const top=P(u,v,ez+3),bot=P(u,v,-6);ln(c,top,bot,OUT,LW*2.6);ln(c,top,bot,'#5a3a26',LW*1.4)}}
 // Deck
 const back=edge(-hw,4),front=edge(hw,4);pf(c,[...back,...front.slice().reverse()],deckC);
 if(!lo){if(lv<3){for(let k=1;k<K*2;k++){const u=U0+(U1-U0)*k/(K*2);ln(c,P(u,-hw,e(u)+4),P(u,hw,e(u)+4),'rgba(60,35,20,.28)',.8)}}
  else{for(let k=1;k<n*2;k++){const u=k/2;ln(c,P(u,-hw,e(u)+4),P(u,hw,e(u)+4),'rgba(40,40,60,.18)',.8)}const mid=edge(0,4);c.beginPath();mid.forEach((p,j)=>j?c.lineTo(...p):c.moveTo(...p));c.strokeStyle='rgba(40,40,60,.12)';c.lineWidth=1;c.stroke()}}
 // Geländer hinten
 const rail=(v,front)=>{if(lv===1){for(const u of[.05,n-.05]){const a=P(u,v,e(u)+4),b=P(u,v,e(u)+10);ln(c,a,b,OUT,LW*2.2);ln(c,a,b,'#8a5a38',LW*1.1)}const p=edge(v,8);c.beginPath();p.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=OUT;c.lineWidth=LW*1.4;c.stroke();c.strokeStyle='#c9a46e';c.lineWidth=LW*.6;c.stroke();return}
  if(lv===2){const top=edge(v,11),mid=edge(v,7);for(const L of[top,mid]){c.beginPath();L.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=OUT;c.lineWidth=LW*1.8;c.stroke();c.strokeStyle=SN&&L===top?'#f4f6fb':'#9a6a42';c.lineWidth=LW*.9;c.stroke()}
   for(let k=0;k<=n*3;k++){const u=k/3,a=P(u,v,e(u)+4),b=P(u,v,e(u)+11);ln(c,a,b,OUT,LW*(k%3?1.4:2.4));ln(c,a,b,'#8a5a38',LW*(k%3?.6:1.2))}
   for(const u of[-.15,n+.15]){const a=P(u,v,e(u)+4),b=P(u,v,e(u)+14);ln(c,a,b,OUT,LW*3);ln(c,a,b,'#8a5a38',LW*1.7);el(c,b[0],b[1],2,1.2,SN?'#f4f6fb':'#6a4630')}return}
  // Steinbrücke: Brüstung mit Deckstein
  const lo2=edge(v,4),hi=edge(v,10);pf(c,[...lo2,...hi.slice().reverse()],front?'#a7a1b0':'#9d97a6');const cap=edge(v,11);c.beginPath();cap.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=OUT;c.lineWidth=LW*2.6;c.stroke();c.strokeStyle=SN?'#f4f6fb':'#cfc9d6';c.lineWidth=LW*1.4;c.stroke();
  if(!lo)for(let k=1;k<n*2;k++){const u=k/2,a=P(u,v,e(u)+4),b=P(u,v,e(u)+10);ln(c,a,b,'rgba(40,40,60,.25)',.8)}
  for(const u of[-.15,n+.15]){const a=P(u,v,e(u)+4),b=P(u,v,e(u)+15);ln(c,a,b,OUT,LW*4.4);ln(c,a,b,'#b9b3bf',LW*3)}};
 rail(-hw,false);
 // Vorderseite: Balken mit Pfählen oder Steinbogen
 if(lv<3){const f0=edge(hw,4),f1=edge(hw,1);pf(c,[...f0,...f1.slice().reverse()],faceC);for(let k=0;k<=n;k++){const u=k===0?.05:k===n?n-.05:k,top=P(u,hw,e(u)+1),bot=P(u,hw,-6);ln(c,top,bot,OUT,LW*2.8);ln(c,top,bot,'#6a4630',LW*1.6)}}
 else{const f0=edge(hw,4),wb=us.map(u=>P(u,hw,-7));pf(c,[...f0,...wb.slice().reverse()],faceC);
  const ar=[];const m=Math.max(1,Math.round(n/2));for(let a=0;a<m;a++){const u0=n*a/m+.18,u1=n*(a+1)/m-.18;for(let k=0;k<=10;k++){const u=u0+(u1-u0)*k/10;ar.push(P(u,hw,-7+(e(u)+8)*.85*Math.pow(Math.sin(Math.PI*k/10),.6)))}pf(c,ar.splice(0),'rgba(30,36,56,.78)',false)}
  if(!lo){const row=z=>{const L=us.map(u=>P(u,hw,Math.min(z,e(u)+3)));c.beginPath();L.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.strokeStyle='rgba(40,40,60,.18)';c.lineWidth=.8;c.stroke()};row(1);row(-3)}}
 rail(hw,true)}

// ===== 6.16 (Finn): Boden mit feinem Gras, wenn man nah dran ist; Wege in vier Gestaltungen =====
// Muster werden einmal je Zoomstufe als kleine Kachel gezeichnet und dann nur noch als Füllmuster benutzt (kostet kaum Leistung).
const PATC=new Map();
function patOf(key,P,draw,iso){const sc=Math.min(4,Math.max(1,Math.round(zoom*DPR*2)/2)),k=key+'|'+sc+'|'+MIRV;let e=PATC.get(k);if(!e){if(PATC.size>40)cvFree(PATC);const cv=document.createElement('canvas'),n=Math.ceil(P*sc);cv.width=n;cv.height=iso?n:Math.ceil(P*sc/2);const g=cv.getContext('2d');if(!g)return'#a09888';g.scale(sc,sc);draw(g,P);const pt=ctx.createPattern(cv,'repeat');
 if(iso)pt.setTransform(new DOMMatrix([HW*2*MIRV/(P*sc)*.5,HH*2/(P*sc)*.5,-HW*2*MIRV/(P*sc)*.5,HH*2/(P*sc)*.5,0,0]));else pt.setTransform(new DOMMatrix([1/sc,0,0,1/sc,0,0]));e=pt;PATC.set(k,e)}return e}
const srnd=(a,b)=>{let h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h)};
function groundDetail(ctx,GB){const al=clamp((zoom-1.25)/.6,0,1);if(al<=0)return;const key='g'+SEA+(SNOWV>.5?'s':'');
 const pt=patOf(key,96,(g,P)=>{const H=P/2;if(SNOWV>.5){for(let k=0;k<40;k++){const x=srnd(k,1)*P,y=srnd(k,2)*H;g.fillStyle=k%3?'rgba(255,255,255,.55)':'rgba(170,195,225,.35)';g.beginPath();g.ellipse(x,y,1.6+srnd(k,3)*2.4,.7+srnd(k,4),0,0,6.283);g.fill()}return}
  const dark=SEA===3?'rgba(110,80,40,.35)':'rgba(40,80,30,.3)',lite=SEA===3?'rgba(230,190,110,.35)':'rgba(200,235,150,.32)';g.lineCap='round';
  for(let k=0;k<70;k++){const x=srnd(k,5)*P,y=srnd(k,6)*H,h2=1.6+srnd(k,7)*2.2,b=(srnd(k,8)-.5)*1.6;g.strokeStyle=k%2?dark:lite;g.lineWidth=.7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+b*.3,y-h2*.6,x+b,y-h2);g.stroke()}
  for(let k=0;k<10;k++){const x=srnd(k,9)*P,y=srnd(k,10)*H;g.fillStyle=SEA===3?'rgba(190,110,50,.45)':k%3?'rgba(120,100,80,.25)':'rgba(255,255,255,.35)';g.beginPath();g.ellipse(x,y,1.1,.6,0,0,6.283);g.fill()}},false);
 ctx.save();ctx.globalAlpha=al;ctx.fillStyle=pt;for(const p of GB)ctx.fill(p);ctx.restore()}
// Wege: 1 Trampelpfad, 2 Weg, 3 Straße. ROADSTYLE 1–4 sind die vier Vorschläge, 0 der alte Stand.
function cobblePat(c1,c2,gap,n){return patOf('cob'+c1+c2+n,64,(g,P)=>{g.fillStyle=gap;g.fillRect(0,0,P,P);const s=P/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=j%2?s/2:0,x=i*s+o,y=j*s,r=s*.42;for(const dx of[0,-P]){g.fillStyle=srnd(i,j)>.5?c1:c2;g.beginPath();g.ellipse(x+s/2+dx,y+s/2,r,r*.9,0,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x+s/2-r*.25+dx,y+s/2-r*.25,r*.45,r*.35,0,0,6.283);g.fill()}}},true)}
function walkPat(){return patOf('walk',32,(g,P)=>{g.fillStyle='#aaa397';g.fillRect(0,0,P,P);const n=4,q=P/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){g.fillStyle=['#dcd6ca','#d2ccbf','#e2dcd0','#cfc8bb'][(i*3+j*5+i*j)%4];g.fillRect(i*q+.7,j*q+.7,q-1.4,q-1.4);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(i*q+.7,j*q+.7,q-1.4,1)}},true)}
function flagPat(){return patOf('flag',64,(g,P)=>{g.fillStyle='#b9b0a2';g.fillRect(0,0,P,P);const R=[[0,0,.55,.45],[.55,0,.45,.6],[0,.45,.35,.55],[.35,.45,.2,.3],[.55,.6,.45,.4],[.35,.75,.2,.25]];R.forEach((q,k)=>{g.fillStyle=['#e2d9cb','#d8cfc0','#ddd4c6','#cfc6b8'][k%4];g.fillRect(q[0]*P+1.2,q[1]*P+1.2,q[2]*P-2.4,q[3]*P-2.4)})},true)}
function brickPat(){return patOf('brick',64,(g,P)=>{g.fillStyle='#8a5a42';g.fillRect(0,0,P,P);const s=P/4;for(let j=0;j<4;j++)for(let i=0;i<4;i++){const col=['#b0603e','#a4583a','#bb6c48','#9e5236'][(i+j*3)%4];g.fillStyle=col;if((i+j)%2)g.fillRect(i*s+1,j*s+1,s-2,s*2-2>s?s-2:s-2);else g.fillRect(i*s+1,j*s+1,s-2,s-2);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(i*s+1,j*s+1,s-2,2)}},true)}
function gravelPat(base,dots){return patOf('grav'+base,48,(g,P)=>{g.fillStyle=base;g.fillRect(0,0,P,P/2);for(let k=0;k<60;k++){g.fillStyle=dots[k%dots.length];g.beginPath();g.ellipse(srnd(k,21)*P,srnd(k,22)*P/2,.8+srnd(k,23)*1.3,.5+srnd(k,24)*.8,0,0,6.283);g.fill()}},false)}
// 6.17 (Finn): weicher Übergang Weg → Wiese: leichter Schatten, Grasbüschel unter der Kante, ausgefranster Rand
function clumpPat(){const sn=SNOWV>.5,g0=sn?'#eef3fa':GRASS[SEA][0];return patOf('clmp'+SEA+(sn?'s':''),48,(g,P)=>{const H=P/2,dk=sn?'#d2dde9':mix(g0,'#24401c',.3),lt=sn?'#ffffff':mix(g0,'#f4ffd8',.12);
  for(let k=0;k<22;k++){const x=srnd(k,31)*P,y=srnd(k,32)*H,r=1.6+srnd(k,33)*2.4;for(const dx of[0,-P,P])for(const dy of[0,-H,H]){g.fillStyle=dk;g.beginPath();g.ellipse(x+dx,y+dy,r*1.3,r*.8,0,0,6.283);g.fill();g.fillStyle=lt;g.beginPath();g.ellipse(x+dx-r*.3,y+dy-r*.3,r*.6,r*.4,0,0,6.283);g.fill()}}
  if(!sn){g.strokeStyle=dk;g.lineWidth=.7;g.lineCap='round';for(let k=0;k<22;k++){const x=srnd(k,34)*P,y=srnd(k,35)*H,h2=1.5+srnd(k,36)*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(srnd(k,37)-.5)*1.4,y-h2);g.stroke()}}},false)}
const RAGD=[6,3,2,5,4,4,1.5,6,3,2];
function roadStyled(ctx,RP,det,lo){const S2=(L,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke(RP[L])},W=RW,st=ROADSTYLE;
 const halo=(L,w)=>{S2(L,'rgba(70,60,35,.07)',w+10);S2(L,'rgba(70,60,35,.09)',w+4)},soft=(L,w)=>{halo(L,w);if(!lo)S2(L,clumpPat(),w+5)},
  // Kante: Grasbüschel wachsen etwas über den Rand, die Mitte bleibt frei und der Rand ausgefranst
  edge=(L,body,w)=>{if(lo)return;S2(L,clumpPat(),w+3);S2(L,body,w-4.5);ctx.setLineDash(RAGD);S2(L,body,w-1);ctx.setLineDash([])};
 if(st===5){// Vorschlag Stufen: 1 Trampelpfad (Erde), 2 Schotterweg mit Fahrspuren, 3 Pflasterstraße mit Bürgersteig (6.18). Feine Details nur nah (det), sonst wenige Striche.
  const GV=det?gravelPat('#c8bead',['#ada392','#e0d9cb','#9c9282','#d4c4a6']):'#c8bead',hl=(L,w)=>S2(L,'rgba(70,60,35,.1)',w+6);
  hl(1,W[1]);hl(2,W[2]);hl(3,28.6);if(det)S2(3,clumpPat(),31);
  S2(1,'#c4a87c',W[1]);if(det){edge(1,'#c4a87c',W[1]);S2(1,'rgba(232,214,180,.55)',W[1]*.36)}
  S2(2,GV,W[2]);if(det){edge(2,GV,W[2]);S2(2,'rgba(125,105,78,.26)',W[2]*.62);S2(2,GV,W[2]*.36)}
  // 6.18 (Finn): Bürgersteig und breiter Bordstein, alles innerhalb der Kachel (Kante 14,3 px von der Mitte)
  S2(3,'#8a847a',28.6);S2(3,det?walkPat():'#d6d0c4',27.6);S2(3,'#ece8e0',19.8);if(det)S2(3,'#b0aa9f',17.2);S2(3,'#4a4642',16.4);S2(3,lo?'#9c978e':cobblePat('#a8a49c','#928e86','#5e5a54',8),15.8);return}
 for(let L=1;L<=3;L++)soft(L,W[L]+(L===3?6:3));
 if(st===1){// Erdwege mit Fahrspuren, Kopfsteinpflaster
  S2(1,'rgba(90,70,45,.3)',W[1]+3);S2(1,'#c9b28a',W[1]);
  S2(2,'#8a6a46',W[2]+4);S2(2,'#b8956a',W[2]);if(!lo){S2(2,'#a07c54',W[2]*.62);S2(2,SNOWV>.5?'#e6ecf2':'rgba(110,145,70,.75)',W[2]*.18)}
  S2(3,'#5e564c',W[3]+5);S2(3,lo?'#8f8478':cobblePat('#9a8f82','#8a7f72','#5e564c',5),W[3])}
 else if(st===2){// Grauer Schotter, Granitpflaster mit Bordstein
  S2(1,'rgba(80,80,80,.25)',W[1]+3);S2(1,lo?'#cdc4b4':gravelPat('#cdc4b4',['#b4ab9c','#e2dccf','#a39a8b']),W[1]);
  S2(2,'#8f8a80',W[2]+4);S2(2,lo?'#bdb6aa':gravelPat('#bdb6aa',['#a39c90','#d6d0c4','#8f887c']),W[2]);
  S2(3,'#4a4640',W[3]+7);S2(3,'#d8d4cc',W[3]+3);S2(3,lo?'#9a968e':cobblePat('#a5a29c','#8f8c86','#5a5752',6),W[3])}
 else if(st===3){// Bilderbuch: helle Sandwege mit weichem Rand, große Steinplatten
  S2(1,'rgba(255,255,255,.4)',W[1]+4);S2(1,'#ecdcb9',W[1]);
  S2(2,'rgba(255,255,255,.45)',W[2]+5);S2(2,'#e3cc9e',W[2]);if(det){ctx.setLineDash([2,9]);S2(2,'rgba(170,140,95,.55)',3);ctx.setLineDash([])}
  S2(3,'rgba(255,255,255,.5)',W[3]+6);S2(3,'#a59c8e',W[3]+1.5);S2(3,lo?'#d8d0c4':flagPat(),W[3]-1)}
 else if(st===4){// Rustikal: Erdpfad, Kies mit Steinkante, Ziegelstraße mit Bordstein
  S2(1,'rgba(90,70,45,.3)',W[1]+3);S2(1,'#b89a70',W[1]);
  S2(2,'#7d756a',W[2]+5);S2(2,'#a39a8c',W[2]+2);S2(2,lo?'#c2b49a':gravelPat('#c2b49a',['#a89a80','#d8ccb2','#8f826c']),W[2]-1);
  S2(3,'#6a645c',W[3]+7);S2(3,'#a8a298',W[3]+3);S2(3,lo?'#b0603e':brickPat(),W[3])}}

// 6.24: Fehler beim Zeichnen merken (für die Fehlersuche auf dem Handy): letzter Fehler in localStorage fw_err, einmal pro Sitzung ein Hinweis
let FWERRN=0,FWERRM='';function fwErr(e,where){FWERRN++;const m0=(where||'')+(e&&e.message);if(m0===FWERRM&&FWERRN%120!==1)return;FWERRM=m0;try{const m=(where||'')+': '+(e&&e.message||e)+' | '+((e&&e.stack||'').split('\n').slice(0,3).join(' / '))+' | z'+zoom.toFixed(2)+' dpr'+DPR+' v'+FWVER;localStorage.setItem('fw_err',m.slice(0,600));localStorage.setItem('fw_errn',String((+localStorage.getItem('fw_errn')||0)+1));if(FWERRN===1&&typeof toast==='function')toast(LANG==='en'?'Drawing error caught. Details: Menu → Settings.':'Zeichenfehler abgefangen. Details: Menü → Einstellungen.')}catch(_){}}
