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
const SPR=new Map();let SPRZ=0,SPRLW=0;
function sprDraw(key,w,h,ax,ay,at,fn){const sc=Math.max(.5,Math.round(zoom*DPR*4)/4);if(sc!==SPRZ||LW!==SPRLW||SPR.size>400){SPR.clear();SPRZ=sc;SPRLW=LW}
 let cv=SPR.get(key);if(!cv){cv=document.createElement('canvas');cv.width=Math.ceil(w*sc);cv.height=Math.ceil(h*sc);const g=cv.getContext('2d');g.scale(sc,sc);g.translate(ax,ay);fn(g);SPR.set(key,cv)}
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
