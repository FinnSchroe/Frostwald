// ---------- Welt-Renderer ----------
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1,zoom=1.2;const cam={x:0,y:0};
let KOB=null,KOT=0,SIGNHIT=[],parts=[],FDT=.016,BUBBLES=[],PHIT=[],ghost=null,selSeg=null,mode=null;
const STARS=Array.from({length:120},()=>[Math.random(),Math.random()*.6,Math.random()*1.4+.3,Math.random()*6]);
const FLAKES=Array.from({length:150},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2+.6,s:Math.random()*.5+.45,p:Math.random()*6}));
const DECO_OFF={tanne:[-.85,-.85],schneemann:[1,-.9],bude:[1.05,.25],pavillon:[-.9,.45],eisfigur:[1.05,1.05],karussell:[.15,1.05]};
function resize(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR|0;cv.height=H*DPR|0}
addEventListener('resize',resize);resize();
zoom=clamp(H/330,.8,1.7);
function clampCam(){const xs=[W2(GX0,GY0+GH)[0],W2(GX0+GW,GY0)[0]],ys=[W2(GX0,GY0)[1],W2(GX0+GW,GY0+GH)[1]];cam.x=clamp(cam.x,Math.min(...xs),Math.max(...xs));cam.y=clamp(cam.y,ys[0],ys[1])}
const s2w=(sx,sy)=>[(sx-W/2)/zoom+cam.x,(sy-H/2)/zoom+cam.y];
const w2s=(wx,wy)=>[(wx-cam.x)*zoom+W/2,(wy-cam.y)*zoom+H/2];
const w2t=(wx,wy)=>{wx*=MIRV;return[Math.floor((wx/HW+wy/HH)/2),Math.floor((wy/HH-wx/HW)/2)]};
function weather(g){const nk=Math.floor((g-12)/24),blk=Math.floor(g/3);const sn=hsh(blk,5)<.3?1:0,sn2=hsh(blk+1,5)<.3?1:0,fr=(g/3)%1,pr=sn*(1-sm(.8,1,fr))+sn2*sm(.8,1,fr),sea=seasonOf(weekAbs(g));
 const st=SNOWV>.5&&sn&&hsh(blk,9)<.08?pr:0;return{aur:hsh(nk,77)<[.42,.12,0,.22][sea]?(.65+.35*hsh(nk,78))*aurEnv(nk,g)*(1-.45*(SNOWV>.5?pr:0)):0,snow:SNOWV>.5?pr:0,storm:st,rain:SNOWV<=.5&&sea!==2?pr*(hsh(blk,13)<.3?1:.8):sea===2?pr*(hsh(blk,13)<.25?.95:.3):0}}
function occupied(b){for(const p of S.p){const a=A.get(p.id);if(a&&a.hide&&!a.path.length&&(a.key==='h'+b.id||a.key==='w'+b.id||a.key==='m'+b.id||a.key==='s'&&b.type==='schule'))return true}return false}
function litOf(b,h,n){const k=DB(b).kind;if(n<.02||b.dec)return 0;if(k==='deco'||k==='meet'&&(DB(b).plaza||b.type==='eislauf'))return n;
 if((b.type==='tanzsaal'||b.type==='gasthaus'||b.type==='kirche'||b.type==='biergarten'&&SEA!==0)&&h>16&&h<23)return n;if(k==='work'&&workers(b).length&&h>=7&&h<17.5)return n;return occupied(b)?n:0}
function emitSmoke(pt){if(Math.random()<FDT*3)parts.push({x:pt[0],y:pt[1],vx:5+Math.random()*3,vy:-12,l:0,ml:3.5,r:3,k:0})}
function drawSky(n,h,t,wx){const dusk=Math.max(0,1-Math.abs(h-16.6)/1.2)+Math.max(0,1-Math.abs(h-7.8)/1),gr=ctx.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,mix('#93b8e0','#060d24',n));gr.addColorStop(1,mix(mix('#e6eef7','#f2b39a',Math.min(1,dusk)*.75),'#1b2b52',n));ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
 if(n>.25){for(const s of STARS){ctx.fillStyle=`rgba(255,255,255,${(n-.25)*(.6+.4*Math.sin(t*1.5+s[3]))})`;ctx.fillRect(s[0]*W,s[1]*H,s[2],s[2])}}
 }
// Polarlichter: einzelne lange Bänder, fest über Orten der Karte. Sie ziehen in der Nacht langsam von links nach rechts,
// mal weiter vorne, mal weiter hinten. Nur in manchen Nächten, mit ein oder zwei Höhepunkten.
const AURC=[[[60,255,130],[40,210,230],[170,100,255]],[[255,80,170],[150,90,255],[80,255,180]],[[110,255,120],[255,210,110],[60,190,255]]];
function aurEnv(nk,g){const hn=((g-12)%24+24)%24,gs=(c,w)=>Math.exp(-((hn-c)*(hn-c))/(2*w*w));const p1=8+hsh(nk,79)*6.5;let e=gs(p1,1.4);if(hsh(nk,80)<.55)e=Math.max(e,.85*gs(7+hsh(nk,81)*9,1.1));e=Math.max(e,.3*clamp(hn-6,0,1)*clamp(18-hn,0,1));return e<.04?0:e}
let AOC=null;
function aurora(a,t){const fade=clamp((a-.08)/.12,0,1);if(fade<=0)return;const g=gNow(),nk=Math.floor((g-12)/24),hn=((g-12)%24+24)%24,pk=Math.max(.45,Math.min(1,a/.75));
 // 5.80 (Finn: fast immer zwei): zweites Band nur noch in 20 % der Nächte (war 35 %), Lücken im Band schwächer, damit ein Band nicht wie zwei aussieht.
 // Auf der Karte verankert: ein Band zieht sich über die ganze Kartenbreite, die Höhe über der Karte wechselt von Nacht zu Nacht; schwache Nordlichter werden auf eine Mindeststärke angehoben
 if(!AOC){AOC=document.createElement('canvas');AOC.width=768;AOC.height=150}const oc=AOC,o=oc.getContext('2d'),OW=oc.width,OH=oc.height,rgb=(c,al)=>`rgba(${c[0]},${c[1]},${c[2]},${al})`;
 const C4=[W2(GX0,GY0),W2(GX0+GW,GY0),W2(GX0,GY0+GH),W2(GX0+GW,GY0+GH)],xL=Math.min(...C4.map(c=>c[0])),MW=Math.max(...C4.map(c=>c[0]))-xL,yT=Math.min(...C4.map(c=>c[1])),yB=Math.max(...C4.map(c=>c[1])),nb=1+(hsh(nk,82)<.2?1:0);ctx.save();ctx.setTransform(zoom*DPR,0,0,zoom*DPR,(W/2-cam.x*zoom)*DPR,(H/2-cam.y*zoom)*DPR);ctx.globalCompositeOperation='lighter';
 for(let k=0;k<nb;k++){const d=(hsh(nk,90+k)*.8+k*.37)%1,yg=yT+(yB-yT)*(.15+.7*d),Lw=MW*1.06,hh=(200+90*hsh(nk,96+k))*(.85+.3*d);
  const cx=xL+MW/2,ia=fade*(.55+.45*Math.min(1,a/.6))*(.8+.2*hsh(nk,105+k)),C=AURC[(q=>q<.6?0:q<.85?2:1)(hsh(nk,108+k))];if(ia<.03)continue;
  const x0=cx-Lw/2,y0=yg-hh*1.15;if(!vis2(x0,y0,Lw,hh*1.4))continue;
  o.globalCompositeOperation='source-over';o.clearRect(0,0,OW,OH);const ph=t*.1+k*2.1+hsh(nk,120+k)*6,yb=x=>OH*.78+Math.sin(x*.017+ph)*OH*.13+Math.sin(x*.041-ph*1.5)*OH*.06+Math.sin(x*.0065+ph*.4)*OH*.08;
  const gr=o.createLinearGradient(0,0,0,OH);gr.addColorStop(0,rgb(C[2],0));gr.addColorStop(.4,rgb(C[2],.16+.22*pk));gr.addColorStop(.68,rgb(C[1],.3+.3*pk));gr.addColorStop(.86,rgb(C[0],.7+.3*pk));gr.addColorStop(.95,rgb(C[0],.9));
  o.fillStyle=gr;o.beginPath();o.moveTo(0,0);for(let x=0;x<=OW;x+=6)o.lineTo(x,yb(x));o.lineTo(OW,0);o.closePath();o.fill();
  o.strokeStyle=rgb(pk>.75?[255,120,200]:C[0],.25+.3*pk);o.lineWidth=4;o.beginPath();for(let x=0;x<=OW;x+=6){const y=yb(x)+2;x?o.lineTo(x,y):o.moveTo(x,y)}o.stroke();
  for(let x=(k*7)%9;x<OW;x+=6){const f=.5+.5*Math.sin(x*.07+t*(.7+k*.2)+k)*Math.sin(x*.012-t*.3),y=yb(x);if(f<.45)continue;const r=o.createLinearGradient(0,y-OH*.8,0,y);r.addColorStop(0,rgb(C[2],0));r.addColorStop(.7,rgb(C[1],.25*f));r.addColorStop(1,rgb(C[0],.55*f*(.6+.4*pk)));o.fillStyle=r;o.fillRect(x,y-OH*.8,3,OH*.8)}
  o.globalCompositeOperation='destination-in';const m=o.createLinearGradient(0,0,OW,0);for(let j=0;j<=12;j++){const u=j/12,tp=Math.min(1,Math.sin(Math.PI*u)*3.5),pt=.78+.22*Math.sin(u*14+hsh(nk,111+k)*6+t*.05);m.addColorStop(u,`rgba(0,0,0,${Math.max(0,tp*pt)})`)}o.fillStyle=m;o.fillRect(0,0,OW,OH);
  ctx.globalAlpha=Math.min(1,ia*1.35);ctx.drawImage(oc,x0,y0,Lw,hh);
  const gl=ctx.createLinearGradient(0,yg-hh*.5,0,yg+hh*.25);gl.addColorStop(0,rgb(C[0],0));gl.addColorStop(.7,rgb(C[0],.08*ia));gl.addColorStop(1,rgb(C[0],0));ctx.fillStyle=gl;ctx.fillRect(x0,yg-hh*.5,Lw,hh*.75)}
 ctx.restore()}
function vis2(x,y,w,h){const sx=(x-cam.x)*zoom+W/2,sy=(y-cam.y)*zoom+H/2;return sx<W&&sx+w*zoom>0&&sy<H&&sy+h*zoom>0}
// Schnee und Regen hängen an der Karte: Flocken wandern beim Verschieben mit und wachsen beim Zoomen
const WXP=420;
function weatherFX(wx,t){const wx0=cam.x-W/2/zoom,wy0=cam.y-H/2/zoom,wx1=cam.x+W/2/zoom,wy1=cam.y+H/2/zoom,cx0=Math.floor(wx0/WXP),cx1=Math.floor(wx1/WXP),cy0=Math.floor(wy0/WXP),cy1=Math.floor(wy1/WXP),cells=(cx1-cx0+1)*(cy1-cy0+1);
 const S2=(x,y)=>[(x-cam.x)*zoom+W/2,(y-cam.y)*zoom+H/2];
 if(wx.rain>.02){const n=Math.min(FLAKES.length,Math.floor(FLAKES.length*wx.rain*Math.min(1,6/cells)));for(let i=0;i<n;i++){const f=FLAKES[i];f.ry=((f.ry==null?f.y:f.ry)+f.s*FDT*320/WXP)%1}
  ctx.strokeStyle=`rgba(200,215,240,${.5*wx.rain})`;ctx.lineWidth=Math.max(.8,1.2*Math.min(1.6,zoom));ctx.beginPath();
  for(let cx=cx0;cx<=cx1;cx++)for(let cy=cy0;cy<=cy1;cy++)for(let i=0;i<n;i++){const f=FLAKES[i],p=S2((cx+f.x)*WXP,(cy+f.ry)*WXP);if(p[0]<-20||p[0]>W+20||p[1]<-20||p[1]>H+20)continue;ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-3*zoom,p[1]+12*zoom)}ctx.stroke()}
 if(wx.snow>.02){const ws=wx.storm||0;if(ws>.02){ctx.fillStyle=`rgba(235,240,250,${.32*ws})`;ctx.fillRect(0,0,W,H)}const n=Math.min(FLAKES.length,Math.floor(FLAKES.length*wx.snow*Math.min(1,6/cells)));
  for(let i=0;i<n;i++){const f=FLAKES[i];f.sy=((f.sy==null?f.y:f.sy)+f.s*FDT*(22+ws*60)/WXP)%1;f.sx=(((f.sx==null?f.x:f.sx)+(Math.sin(t*.8+f.p)*6+ws*70)*FDT/WXP)%1+1)%1}
  ctx.fillStyle=`rgba(255,255,255,${.85*wx.snow})`;const rs=Math.max(.5,Math.min(2.6,zoom));
  for(let cx=cx0;cx<=cx1;cx++)for(let cy=cy0;cy<=cy1;cy++){ctx.beginPath();for(let i=0;i<n;i++){const f=FLAKES[i],p=S2((cx+f.sx)*WXP,(cy+f.sy)*WXP);if(p[0]<-5||p[0]>W+5||p[1]<-5||p[1]>H+5)continue;const r=f.r*rs;ctx.moveTo(p[0]+r,p[1]);ctx.arc(p[0],p[1],r,0,6.283)}ctx.fill()}}}
const bKey=b=>b.x+b.y+(DB(b).w+DB(b).h-2)/2;
const bCenter=b=>W2(b.x+DB(b).w/2,b.y+DB(b).h/2);
let GDOFF=0,ROADOFF=0,ROADC=null,ROADK='';let ROADSTYLE=5;try{const v=localStorage.getItem('fw_roadstyle');if(v!=null)ROADSTYLE=+v||0}catch(e){}
const RW=[0,8,15,24],RC=[[0,0],['#cfc6b6','#e2dbd0'],['#b8a88e','#d2c4ac'],['#8f8478','#b8ae9e']];
function render(t){
 const g=gNow(),h=g%24,day=daylight(h),n=1-day,wx=weather(g),det=zoom>1.25,lo=zoom<.75;
 LW=Math.min(2,2.1/zoom);BUBBLES=[];PHIT=[];SIGNHIT=[];KOB=typeof kontorOK==='function'?kontorOK():null;KOT=KOB?pendAll():0;
 ctx.setTransform(DPR,0,0,DPR,0,0);{const inM=(sx,sy)=>{const wx2=cam.x+(sx-W/2)/zoom,wy2=cam.y+(sy-H/2)/zoom,a=wx2*MIRV/HW,b=wy2/HH,tx=(a+b)/2,ty=(b-a)/2;return tx>GX0+.5&&tx<GX0+GW-.5&&ty>GY0+.5&&ty<GY0+GH-.5};if(!(inM(0,0)&&inM(W,0)&&inM(0,H)&&inM(W,H)))drawSky(n,h,t,wx)}
 const WT=()=>ctx.setTransform(zoom*DPR,0,0,zoom*DPR,(W/2-cam.x*zoom)*DPR,(H/2-cam.y*zoom)*DPR);WT();
 const vx0=cam.x-W/2/zoom-90,vx1=cam.x+W/2/zoom+90,vy0=cam.y-H/2/zoom-60,vy1=cam.y+H/2/zoom+160;
 const cs=[[vx0,vy0-80],[vx1,vy0-80],[vx0,vy1],[vx1,vy1]].map(([a,b])=>w2t(a,b)),TX0=Math.max(GX0,Math.min(...cs.map(c=>c[0]))-1),TX1=Math.min(GX0+GW,Math.max(...cs.map(c=>c[0]))+2),TY0=Math.max(GY0,Math.min(...cs.map(c=>c[1]))-1),TY1=Math.min(GY0+GH,Math.max(...cs.map(c=>c[1]))+2);
 const SN=SNO(),GPL=gpal();
 const vis=(x,y,m=0)=>{const sx=(x-y)*HW*MIRV,sy=(x+y)*HH;return sx>vx0-m&&sx<vx1+m&&sy>vy0-m&&sy<vy1+m};
 // Sockel (im Taldorf statt dessen Nachbarland, tal.js)
 if(S.tal&&typeof TALGROUND==='function')try{TALGROUND(ctx,vx0,vx1,vy0,vy1,SNO(),gpal(),lo,t)}catch(e){fwErr(e,'talg')}
 // 6.55 (Finn): Im Taldorf sitzt die Kante am Ende des ganzen Tals, genau wie die Kante ums Heimatdorf
 const TE=S.tal&&typeof TALW!=='undefined'?[-S.tal.ox,-S.tal.oy,TALW-S.tal.ox,TALH-S.tal.oy]:[GX0,GY0,GX0+GW,GY0+GH];
 const A0=W2(TE[0],TE[3]),B0=W2(TE[2],TE[3]),C0=W2(TE[2],TE[1]),D=110;
 {pf(ctx,[A0,B0,[B0[0],B0[1]+D],[A0[0],A0[1]+D]],'#7f8eab');pf(ctx,[B0,C0,[C0[0],C0[1]+D],[B0[0],B0[1]+D]],'#5c6886')}
 for(const f of[.38,.7]){ln(ctx,[A0[0],A0[1]+D*f],[B0[0],B0[1]+D*f],'rgba(30,30,60,.25)',2);ln(ctx,[B0[0],B0[1]+D*f],[C0[0],C0[1]+D*f],'rgba(30,30,60,.25)',2)}
 // Boden
 const pond=(x,y)=>SN||SNOWV>.3&&Math.hypot(x-POND[0],y-POND[1])<5;
 const TSM=S.tal&&typeof talSeaMap==='function'?talSeaMap():null;// 6.76: Meer im Küstendorf (dort TT 1) als Meer zeichnen
 const GB=[0,1,2,3,4,5,6,7].map(()=>new Path2D()),FL=[],NG=[],SANDP=new Path2D(),BM=beachMap();
 for(let y=TY0;y<TY1;y++)for(let x=TX0;x<TX1;x++){const sx=(x-y)*HW*MIRV,sy=(x+y)*HH;if(sx<vx0||sx>vx1||sy<vy0-40||sy>vy1)continue;const i=ix(x,y);
  if(!TT[i]&&!PLZ[i]){const l=hsh(x,y),gp=BM[i]?SANDP:GB[(l*7.99)|0];gp.moveTo(sx,sy);gp.lineTo(sx+HW,sy+HH);gp.lineTo(sx,sy+2*HH);gp.lineTo(sx-HW,sy+HH);gp.closePath();if(hsh(y,x)>.88&&!ROAD[i])FL.push(W2(x+.5,y+.5),hsh(x,y)>.5)}else NG.push(i)}
 for(let q=0;q<8;q++){ctx.fillStyle=GPL[q];ctx.fill(GB[q])}
 if(zoom>1.25&&!GDOFF&&typeof groundDetail==='function')try{groundDetail(ctx,GB)}catch(e){fwErr(e,'ground');GDOFF=1};ctx.fillStyle=SNOWV>.5?'#eef0ec':'#e6d4a4';ctx.fill(SANDP);
 if(!lo&&FL.length){const fc=SN?['#fbfdff','#fbfdff']:SEA===2||SEA===1?['#f6f2f2','#f2e06a']:['#a8783a','#a8783a'];for(const k of[0,1]){ctx.fillStyle=fc[k];ctx.beginPath();for(let j=0;j<FL.length;j+=2){if(FL[j+1]!==!!k)continue;const p=FL[j];ctx.moveTo(p[0]-5+(SN?9:3),p[1]);ctx.ellipse(p[0]-5,p[1],SN?9:3,SN?3.2:2,0,0,6.283)}ctx.fill()}}
 for(const i of NG){const x=tX(i),y=tY(i),sx=(x-y)*HW*MIRV,sy=(x+y)*HH;
  ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+HW,sy+HH);ctx.lineTo(sx,sy+2*HH);ctx.lineTo(sx-HW,sy+HH);ctx.closePath();
  if(TT[i]===2){ctx.fillStyle=GPL[(hsh(x,y)*7.99)|0];ctx.fill();const c=W2(x+.5,y+.5),nb=NB.filter(([a,b])=>inMap(x+a,y+b)&&TT[ix(x+a,y+b)]);ctx.lineCap='round';
   for(const[w,col]of[[11,SN?'#9fc0dc':'#3f6f9f'],[7,SN?'#d6ecf8':'#5a8cbd']]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();if(!nb.length){ctx.moveTo(c[0]-6,c[1]);ctx.lineTo(c[0]+6,c[1])}for(const[a,b]of nb){const e=W2(x+.5+a*.5,y+.5+b*.5);ctx.moveTo(c[0],c[1]);ctx.lineTo(e[0],e[1])}ctx.stroke()}
   if(!lo&&!SN){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.2;const o=(t*8+TV[i]*20)%14-7;ctx.beginPath();ctx.moveTo(c[0]+o-3,c[1]+o*.5);ctx.lineTo(c[0]+o+3,c[1]+o*.5);ctx.stroke()}
   if(ROAD[i]){ctx.fillStyle='#a8784e';ctx.strokeStyle=OUT;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(c[0]-10,c[1]-5);ctx.lineTo(c[0]+10,c[1]-5);ctx.lineTo(c[0]+10,c[1]+3);ctx.lineTo(c[0]-10,c[1]+3);ctx.closePath();ctx.fill();ctx.stroke()}ctx.lineCap='butt'}
  else if(TT[i]===4||TSM&&TT[i]&&TSM[i]>=0){const dp=TSM?clamp(TSM[i]/7,0,1):clamp(seaBand()[i]/5,0,1),col=SN?[[176,198,214],[150,176,200]]:[[98,160,200],[52,98,150]],cc=col[0].map((a,k)=>Math.round(a+(col[1][k]-a)*dp));ctx.fillStyle=`rgb(${cc.join(',')})`;ctx.fill();
   if(!lo){ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1.3;const o=((t*9+TV[i]*50)%40)-20;ctx.beginPath();ctx.moveTo(sx-12+o*.3,sy+12+o*.12);ctx.quadraticCurveTo(sx-4+o*.3,sy+9+o*.12,sx+4+o*.3,sy+12+o*.12);ctx.stroke();
    for(const[a,b]of NB){if(inMap(x+a,y+b)&&TT[ix(x+a,y+b)]!==4&&!(TSM&&TT[ix(x+a,y+b)])&&!WET(ix(x+a,y+b))){const c=W2(x+.5+a*.45,y+.5+b*.45);ctx.strokeStyle=`rgba(255,255,255,${.55+.3*Math.sin(t*2+x+y)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(c[0],c[1],13,4,0,0,6.283);ctx.stroke()}}}}
  else if(TT[i]){if(pond(x,y)){ctx.fillStyle=TV[i]>.5?'#bfe0f2':'#c9e6f5';ctx.fill();if(!lo){ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(sx-12+TV[i]*8,sy+12);ctx.lineTo(sx+4+TV[i]*8,sy+20);ctx.stroke()}}
   else{ctx.fillStyle=TV[i]>.5?'#4f82b4':'#5a8cbd';ctx.fill();if(!lo){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.3;const o=((t*6+TV[i]*40)%40)-20;ctx.beginPath();ctx.moveTo(sx-10+o*.3,sy+14+o*.15);ctx.lineTo(sx+6+o*.3,sy+22+o*.15);ctx.stroke();
    // Eisrand am Ufer und treibende Schollen: werden mit der Schneeschmelze durchsichtiger und kleiner und sind weg, sobald der Schnee weg ist
    if(SNOWV>.05){const ia=clamp((SNOWV-.05)/.6,0,1);ctx.fillStyle=`rgba(232,243,251,${ia})`;for(const[a,b]of NB){if(inMap(x+a,y+b)&&!TT[ix(x+a,y+b)]){const c=W2(x+.5+a*.42,y+.5+b*.42);ctx.beginPath();ctx.ellipse(c[0],c[1],15*(.5+.5*ia),5*(.5+.5*ia),0,0,6.283);ctx.fill()}}
     if(TV[i]>.8){const c=W2(x+.5+Math.sin(t*.2+i)*.15,y+.5);ctx.fillStyle=`rgba(238,246,252,${ia})`;ctx.beginPath();ctx.ellipse(c[0],c[1],7*(.4+.6*ia),3*(.4+.6*ia),0,0,6.283);ctx.fill()}}
    else if(TV[i]>.8){const c=W2(x+.5+Math.sin(t*.3+i)*.2,y+.5);ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(c[0],c[1],6,1.6,0,0,6.283);ctx.fill()}}}}
  else if(PLZ[i]){ctx.fillStyle=(x+y)%2?'#cfcac2':'#c4beb6';ctx.fill();if(det&&typeof plazaOver!=='function'){for(let k=0;k<4;k++){const p=W2(x+.25+(k%2)*.5,y+.25+(k>>1)*.5);ctx.fillStyle=(k+x)%2?'#d9d4cc':'#b8b2aa';ctx.beginPath();ctx.ellipse(p[0],p[1],8,3.6,0,0,6.283);ctx.fill()}}if(SN&&hsh(x,y)>.6&&typeof plazaOver!=='function'){const p=W2(x+.5,y+.5);ctx.fillStyle='#f6f9fe';ctx.beginPath();ctx.ellipse(p[0],p[1],10,3.6,0,0,6.283);ctx.fill()}}
  else{const l=hsh(x,y);ctx.fillStyle=GPL[(l*7.99)|0];ctx.fill();if(hsh(y,x)>.88&&!ROAD[i]){const p=W2(x+.5,y+.5);ctx.fillStyle=SN?'#fbfdff':SEA===2||SEA===1?(hsh(x,y)>.5?'#f2e06a':'#f6f2f2'):'#a8783a';ctx.beginPath();ctx.ellipse(p[0]-5,p[1],SN?9:3,SN?3.2:2,0,0,6.283);ctx.fill()}}}
 if(mode==='yard'&&YPL){const h=byId(YPL.h);if(h){const d=DB(h);for(let y=h.y-2;y<h.y+d.h+2;y++)for(let x=h.x-2;x<h.x+d.w+2;x++){if(!inMap(x,y))continue;const ok=!yardOK(h,x,y),s=W2(x,y);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(s[0]+HW*MIRV,s[1]+HH);ctx.lineTo(s[0],s[1]+2*HH);ctx.lineTo(s[0]-HW*MIRV,s[1]+HH);ctx.closePath();ctx.fillStyle=ok?'rgba(120,220,120,.35)':'rgba(0,0,0,0)';ctx.fill()}}}
 // Wege
 {let rk='',rc=ctx;if(ROADSTYLE&&!ROADOFF&&ctx.getTransform){let h=ROADS.length*7+S.b.length;for(const i of ROADS)h=(h*31+i*4+ROAD[i])|0;for(const b of S.b)h=(h*17+b.x*5+b.y*3+(b.done?1:0)+(b.rot||0))|0;rk=[cam.x,cam.y,zoom,MIRV,cv.width,cv.height,ROADSTYLE,SEA,SNOWV>.5,det,lo,h].join('|');if(!ROADC){ROADC=document.createElement('canvas')}if(ROADC.width!==cv.width||ROADC.height!==cv.height){ROADC.width=cv.width;ROADC.height=cv.height;ROADK=''}}
  if(rk&&rk===ROADK){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(ROADC,0,0);ctx.restore()}else{if(rk){rc=ROADC.getContext('2d');if(!rc){ROADC.width=ROADC.height=0;ROADC=null;ROADOFF=1;rk='';rc=ctx}}if(rk){rc.setTransform(1,0,0,1,0,0);rc.clearRect(0,0,ROADC.width,ROADC.height);rc.setTransform(ctx.getTransform())}
  const RP=[null,new Path2D(),new Path2D(),new Path2D()];for(let L=1;L<=3;L++){const P2=RP[L];
  for(const i of ROADS){if(ROAD[i]!==L)continue;const x=tX(i),y=tY(i);if(!vis(x+.5,y+.5,60))continue;const c=W2(x+.5,y+.5),TA=S.tal&&typeof talArms==='function'?[]:null;if(TA&&talIsPier(x,y))continue;if(!TA){P2.moveTo(c[0],c[1]);P2.lineTo(c[0]+.01,c[1])}
   for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const nx=x+a,ny=y+b;if(!inMap(nx,ny)){if(TA&&talRdOut(nx,ny))TA.push([a,b,.5]);continue}const j=ix(nx,ny);let to=0;if(brSide(i,j))continue;
    if(ROAD[j]===L)to=TA?.5:(a>0||b>0)?1:0;else if(ROAD[j])to=.5;else if(PLZ[j]){const E=typeof plazaEnts==='function'?plazaEnts():null;if(!E||E.has(i*4+NB.findIndex(q=>q[0]===-a&&q[1]===-b)))to=.6}else if(OCC[j]){const bb=byId(OCC[j]);if(bb&&bb.ent&&bb.ent[0]===x&&bb.ent[1]===y){const dp=typeof doorPt==='function'&&doorPt(bb);if(dp){const d=W2(dp[0],dp[1]);P2.moveTo(c[0],c[1]);P2.lineTo(d[0],d[1]);if(TA)TA.push([0,0,0])}else to=.55}}
    if(to&&TA)TA.push([a,b,to]);else if(to){const d=W2(x+.5+a*to,y+.5+b*to);P2.moveTo(c[0],c[1]);P2.lineTo(d[0],d[1])}}if(TA)talArms(P2,x,y,TA,talIsRd)}}
  rc.lineCap='round';rc.lineJoin='round';if(typeof roadStyled==='function'&&ROADSTYLE)try{roadStyled(rc,RP,det,lo)}catch(e){fwErr(e,'road');rc.setLineDash&&rc.setLineDash([]);for(let L=1;L<=3;L++){rc.strokeStyle=RC[L][1];rc.lineWidth=RW[L];rc.stroke(RP[L])}}else for(let L=1;L<=3;L++)for(const pass of[0,1]){rc.strokeStyle=RC[L][pass];rc.lineWidth=RW[L]+(pass?0:4);rc.stroke(RP[L])}rc.lineJoin='miter';
  if(rk){ROADK=rk;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(ROADC,0,0);ctx.restore()}}}
 if(S.rs>.08&&typeof clrSet==='function'){const C=clrSet();ctx.lineCap='round';ctx.strokeStyle=`rgba(244,248,253,${Math.min(.88,.25+S.rs*.7).toFixed(2)})`;for(let L=1;L<=3;L++){ctx.lineWidth=RW[L];ctx.beginPath();for(const i of ROADS){if(ROAD[i]!==L||C.has(i))continue;const x=tX(i),y=tY(i);if(!vis(x+.5,y+.5,60))continue;const c=W2(x+.5,y+.5),TA=S.tal&&typeof talArms==='function'?[]:null;if(TA&&talIsPier(x,y))continue;ctx.moveTo(c[0],c[1]);if(!TA)ctx.lineTo(c[0]+.01,c[1]);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const j=ix(nx,ny);if(ROAD[j]&&!C.has(j)&&!brSide(i,j)){if(TA){TA.push([a,b,.5]);continue}const d=W2(x+.5+a*.5,y+.5+b*.5);ctx.moveTo(c[0],c[1]);ctx.lineTo(d[0],d[1])}}if(TA)talArms(ctx,x,y,TA,talIsRd)}ctx.stroke()}}
 ctx.lineCap='butt';
 if(typeof plazaOver==='function')try{plazaOver(ctx,det,lo)}catch(e){fwErr(e,'plaza')}
 if(det&&!ROADSTYLE){ctx.fillStyle='rgba(90,80,70,.35)';for(const i of ROADS){if(ROAD[i]<3)continue;const x=tX(i),y=tY(i);if(!vis(x+.5,y+.5))continue;for(let k=0;k<5;k++){const p=W2(x+hsh(i,k),y+hsh(k,i));ctx.beginPath();ctx.ellipse(p[0],p[1],3,1.4,0,0,6.283);ctx.fill()}}}
 // Brücken: je zusammenhängendem Lauf gezeichnet
 {const BS=new Set();for(const i of ROADS){if(!BRIDGE[i]||BS.has(i))continue;if(S.tal&&typeof talIsPier==='function'&&talIsPier(tX(i),tY(i)))continue;const r=bridgeRun(i);for(const j of r.t)BS.add(j);if(r.t.some(j=>vis(tX(j)+.5,tY(j)+.5,S.tal?200:60)))drawBridge(ctx,S.tal?talBrFull(r):r,lo)}}
 if(S.tal&&typeof talPiers==='function'){const P=[];for(const i of ROADS)if(BRIDGE[i]&&talIsPier(tX(i),tY(i))&&vis(tX(i)+.5,tY(i)+.5,60))P.push([tX(i),tY(i)]);if(P.length)talPiers(ctx,talPierOut(P),SN)}
 if(selSeg){ctx.strokeStyle='#ffcf4a';ctx.lineWidth=3/zoom+2;for(const i of selSeg){const c=W2(tX(i)+.5,tY(i)+.5);ctx.beginPath();ctx.ellipse(c[0],c[1],18,9,0,0,6.283);ctx.stroke()}}
 if(typeof hbDrawRing==='function')try{hbDrawRing(t)}catch(e){fwErr(e,'hafen')}
 // Geist
 if(ghost){const d=DB(ghost);for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){const a=W2(ghost.x+i,ghost.y+j),b=W2(ghost.x+i+1,ghost.y+j),c=W2(ghost.x+i+1,ghost.y+j+1),e=W2(ghost.x+i,ghost.y+j+1);
   pf(ctx,[a,b,c,e],ghost.ok?'rgba(70,190,110,.45)':'rgba(220,60,70,.42)',false)}
  if(ghost.rr){ctx.setLineDash([5,4]);ctx.strokeStyle='#8a5236';ctx.lineWidth=3;ctx.lineJoin='round';for(const L0 of ghost.rr.lines||[]){ctx.beginPath();L0.forEach((k,i)=>{const c=W2(tX(k)+.5,tY(k)+.5);if(i)ctx.lineTo(...c);else ctx.moveTo(...c)});ctx.stroke()}ctx.setLineDash([]);
   ctx.strokeStyle='rgba(196,68,46,.85)';ctx.lineWidth=2.2;for(const k of ghost.rr.rm){const c=W2(tX(k)+.5,tY(k)+.5);ctx.beginPath();ctx.moveTo(c[0]-6,c[1]-3);ctx.lineTo(c[0]+6,c[1]+3);ctx.moveTo(c[0]+6,c[1]-3);ctx.lineTo(c[0]-6,c[1]+3);ctx.stroke()}}
  if(ghost.path){ctx.setLineDash([5,5]);ctx.strokeStyle='#5a3424';ctx.lineWidth=2.5;ctx.beginPath();ghost.path.forEach((k,j)=>{const c=W2(tX(k)+.5,tY(k)+.5);j?ctx.lineTo(...c):ctx.moveTo(...c)});ctx.stroke();ctx.setLineDash([])}
  if(ghost.ent){const c=W2(ghost.ent[0]+.5,ghost.ent[1]+.5);el(ctx,c[0],c[1],8,4,'#ffcf4a')}if(ghost.hof)drawHofGhost()}
 if(mode==='bridge'&&typeof BRP!=='undefined'&&BRP){const pu=.55+.2*Math.sin(t*4);for(const k of BRP.t){const x=tX(k),y=tY(k);pf(ctx,[W2(x,y),W2(x+1,y),W2(x+1,y+1),W2(x,y+1)],`rgba(176,122,78,${pu})`,false);for(const f of[.3,.7]){const vx=BRP.t.length>1&&tY(BRP.t[1])===tY(BRP.t[0]);ln(ctx,vx?W2(x+f,y+.15):W2(x+.15,y+f),vx?W2(x+f,y+.85):W2(x+.85,y+f),'rgba(90,52,36,.6)',1.2)}}}
 if(typeof WEGPLAN!=='undefined'&&WEGPLAN&&mode==='roden'){for(const k of WEGPLAN.p){if(ROAD[k]||PLZ[k])continue;const x=tX(k),y=tY(k);pf(ctx,[W2(x,y),W2(x+1,y),W2(x+1,y+1),W2(x,y+1)],'rgba(200,150,90,.5)',false)}ctx.setLineDash([5,5]);ctx.strokeStyle='#5a3424';ctx.lineWidth=2.5;ctx.beginPath();WEGPLAN.p.forEach((k,j)=>{const c=W2(tX(k)+.5,tY(k)+.5);j?ctx.lineTo(...c):ctx.moveTo(...c)});ctx.stroke();ctx.setLineDash([]);const c=W2(tX(WEGPLAN.to)+.5,tY(WEGPLAN.to)+.5);el(ctx,c[0],c[1],8,4,'#ffcf4a')}
 // Objekte
 const ob=[],L=[];
 if(S.tal&&typeof TALOB==='function')try{TALOB(ob,vis,det,SN,t)}catch(e){fwErr(e,'talob')}
 if(mode==='plaza'&&(typeof PLX==='undefined'||!PLX||PLX.m==='f')){const pz=byId(roomB);if(pz)for(let y=TY0;y<TY1;y++)for(let x=TX0;x<TX1;x++)if(plazaCanAdd(pz,x,y)){const a=W2(x,y),b=W2(x+1,y),c=W2(x+1,y+1),e=W2(x,y+1);pf(ctx,[a,b,c,e],`rgba(255,207,74,${.35+.2*Math.sin(t*5)})`,false)}}
 for(let y=TY0;y<TY1;y++)for(let x=TX0;x<TX1;x++){const i=ix(x,y);if(ELEV[i]){if(OCC[i])continue;if(!vis(x+.5,y+.5,120))continue;const c=W2(x+.5,y+.5),e=ELEV[i];
   const rk=e===1&&TREE[i]===4;ob.push([x+y,()=>drawMount(ctx,c[0],c[1],e,TV[i],det,rk)]);continue}
  const tr=TREE[i];if(!tr||!vis(x+.5,y+.5,40))continue;const c=W2(x+.5,y+.5),v=TV[i];
  const vq=Math.round(v*7)/7;if(tr===4)ob.push([x+y,()=>drawRock(ctx,c[0],c[1],v)]);else ob.push([x+y,tr===2?()=>sprDraw('b'+vq+SN+SEA+det,56,84,26,72,c,g=>drawBirch(g,0,0,.9+vq*.3,vq,det)):tr===3?()=>sprDraw('o'+vq+SN+SEA+det,72,84,34,72,c,g=>drawOak(g,0,0,.85+vq*.25,vq,det)):()=>sprDraw('t'+vq+SN+det,68,82,32,66,c,g=>drawTree(g,0,0,.9+vq*.35,vq,det))])}
 const pz=plazaB();
 for(const b of S.b){const d=DB(b),c=bCenter(b);if(!vis(b.x+d.w/2,b.y+d.h/2,160))continue;
  if(b.burn){ob.push([bKey(b),()=>{HSNOW=b;drawBldg(ctx,b.type,b.v,c[0],c[1],0,null,t,det,null,b.face,b.burn>=.6?3:2,b.rot);HSNOW=null;fireDraw(ctx,b,c[0],c[1],t)}]);continue}
  if(!built(b)){ob.push([bKey(b),()=>{ctx.save();ctx.globalAlpha=.35;HSNOW=b;drawBldg(ctx,b.type,b.v,c[0],c[1],0,null,t,false,null,b.face,0,b.rot);HSNOW=null;ctx.restore();const P=isoP(c[0],c[1]),hw=d.w/2-.15,hh=d.h/2-.15;
   if(d.kind!=='deco'){for(const[a,bb]of[[-hw,hh],[hw,hh],[hw,-hh]])ln(ctx,P(a,bb,0),P(a,bb,48),'#8a6a48',LW*1.4);for(const z of[16,32])pf(ctx,[P(-hw,hh,z),P(hw,hh,z),P(hw,-hh,z),P(hw,-hh,z+2),P(hw,hh,z+2),P(-hw,hh,z+2)],'#b08a5a')}
   const sp=w2s(c[0],c[1]-70);BUBBLES.push({k:'bau',x:sp[0],y:sp[1],fr:clamp(1-(b.done-now())/(b.dur||20000),0,1)})}]);continue}
  const lit=litOf(b,h,n),occ=occupied(b)||d.kind==='work'&&workers(b).length&&h>=7&&h<17;
  if(b.yard&&b.yard.length)for(const y of b.yard){const yc=W2(y.x+.5,y.y+.5);ob.push([y.x+y.y,()=>drawYard(ctx,y.t,yc[0],yc[1],t,lit,L,{b,y})])}
  ob.push([b.type==='feld'?b.x+b.y-.5:bKey(b),b.type==='friedhof'?()=>drawFriedhof(ctx,b,c[0],c[1],t):b.type==='rennbahn'?()=>drawTrack(ctx,b,c[0],c[1],t):b.type==='koppel'?()=>drawKoppel(ctx,b,c[0],c[1],t):b.type==='feld'?()=>drawField(ctx,b,c[0],c[1],t):b.type==='unterstand'?()=>drawShelter(ctx,b,c[0],c[1],t):()=>{if(d.kind==='house')drawKlo(ctx,b,c[0],c[1]);HSNOW=b;drawBldg(ctx,b.type,b.v,c[0],c[1],lit,L,t,det,occ?emitSmoke:null,b.face,b.dec,b.rot);HSNOW=null;if(S.fire&&S.fire.on&&S.fire.b.includes(b.id))fireDraw(ctx,b,c[0],c[1],t);if(b.hd&&b.hd.length||HDPV&&HDPV.b===b.id)hdecoDraw(ctx,b,c[0],c[1],t,lit,L)}]);
  if(d.kind==='work'||d.staff){const top=b.type==='faehre'&&shipTop(b)||w2s(c[0],c[1]-(d.w===3?96:84));if(KOB&&b===KOB?KOT>=1:pendOpen(b)>=1)BUBBLES.push(KOB&&b===KOB?{k:'coin',x:top[0],y:top[1],b,all:1,tot:KOT,full:S.b.some(q=>(q.pend||0)>=cap(q))}:{k:'coin',x:top[0],y:top[1],b,full:b.pend>=cap(b)});
   else if(b.dec||b.cut||workers(b).length<(d.min||0)||d.staff&&!staffed(b)||b.type==='ackerhof'&&typeof acN==='function'&&built(b)&&!acN(b))BUBBLES.push({k:'warn',x:top[0],y:top[1],b,txt:b.dec?DECN[b.dec]:b.cut?'kein Weg':d.staff&&!staffed(b)?'kein Personal':workers(b).length<(d.min||0)?`${workers(b).length}/${d.min} Leute`:'kein Feld'})}else if(d.kind==='house'&&b.dec){const top=w2s(c[0],c[1]-(d.w===3?96:84));BUBBLES.push({k:'warn',x:top[0],y:top[1],b,txt:DECN[b.dec]})}}
 if(pz)for(const id of S.decor){if(typeof decorOn==='function'&&!decorOn(id))continue;const o=DECO_OFF[id],cx=pz.x+1.5,cy=pz.y+1.5;
  if(id==='lichter'){const B=typeof plazaBox==='function'?plazaBox(pz):{x0:pz.x,y0:pz.y,x1:pz.x+3,y1:pz.y+3};ob.push([B.x1+B.y1-.8,()=>{const e=B.big?-.05:.1,cn=[[B.x0+e,B.y0+e],[B.x1-e,B.y0+e],[B.x1-e,B.y1-e],[B.x0+e,B.y1-e]].map(([a,b])=>W2(a,b));const cols=['#ff7a5e','#ffd24a','#ffb86a','#ff9a4a'];
    for(let k=0;k<4;k++){const a=[cn[k][0],cn[k][1]-40],b2=[cn[(k+1)%4][0],cn[(k+1)%4][1]-40],M=[(a[0]+b2[0])/2,(a[1]+b2[1])/2+18];ctx.strokeStyle=OUT;ctx.lineWidth=LW*.6;ctx.beginPath();ctx.moveTo(...a);ctx.quadraticCurveTo(...M,...b2);ctx.stroke();
     for(let i=1;i<9;i++){const u=i/9,x=(1-u)*(1-u)*a[0]+2*u*(1-u)*M[0]+u*u*b2[0],y=(1-u)*(1-u)*a[1]+2*u*(1-u)*M[1]+u*u*b2[1],col=cols[(i+k)%4],tw=.6+.4*Math.sin(t*2+i*1.3+k);el(ctx,x,y+3,2.6,3.4,n>.05?col:mix(col,'#ffffff',.2));if(n>.05&&i%2)L.push([x,y+3,26,n*tw,col])}}
    for(const q of cn){ln(ctx,q,[q[0],q[1]-41],OUT,LW*2.4);ln(ctx,q,[q[0],q[1]-41],'#5a3424',LW)}}])}
  else if(id==='wimpel'){const B=typeof plazaBox==='function'?plazaBox(pz):{x0:pz.x,y0:pz.y,x1:pz.x+3,y1:pz.y+3},e=B.big?-.05:.1,poles=!S.decor.includes('lichter')||!decorOn('lichter');ob.push([B.x1+B.y1-.75,()=>{const cn=[[B.x0+e,B.y0+e],[B.x1-e,B.y0+e],[B.x1-e,B.y1-e],[B.x0+e,B.y1-e]].map(([a,b])=>W2(a,b));const cols=['#d9473e','#2f6f8f','#e8c25a','#3e7a52','#f6f2ea'];
    for(let k=0;k<4;k++){const a=[cn[k][0],cn[k][1]-34],b2=[cn[(k+1)%4][0],cn[(k+1)%4][1]-34],M=[(a[0]+b2[0])/2,(a[1]+b2[1])/2+14];ctx.strokeStyle=OUT;ctx.lineWidth=LW*.6;ctx.beginPath();ctx.moveTo(...a);ctx.quadraticCurveTo(...M,...b2);ctx.stroke();
     for(let i=1;i<12;i++){const u=i/12,x=(1-u)*(1-u)*a[0]+2*u*(1-u)*M[0]+u*u*b2[0],y=(1-u)*(1-u)*a[1]+2*u*(1-u)*M[1]+u*u*b2[1],sw=Math.sin(t*2+i+k)*1.5;pf(ctx,[[x-3.5,y],[x+3.5,y],[x+sw,y+8]],cols[(i+k)%5],false)}}
    if(poles)for(const q of cn){ln(ctx,q,[q[0],q[1]-35],OUT,LW*2.4);ln(ctx,q,[q[0],q[1]-35],'#5a3424',LW)}}])}
  else if(id==='osterbrunnen'){const c0=W2(cx,cy);ob.push([cx+cy+.2,()=>{const x=c0[0],y=c0[1],cols=['#e8483a','#f2c84a','#5aa0d9','#7ac45a','#c45ab0','#f6f2ea'];
    ctx.strokeStyle='#4f8a3e';ctx.lineWidth=5;for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(x+s*26,y-6);ctx.quadraticCurveTo(x+s*24,y-44,x,y-52);ctx.stroke()}ctx.beginPath();ctx.ellipse(x,y-4,24,10,0,0,Math.PI);ctx.stroke();
    for(let i=0;i<14;i++){const s=i<7?-1:1,u=(i%7)/7+.07,px=(1-u)*(1-u)*(x+s*26)+2*u*(1-u)*(x+s*24)+u*u*x,py=(1-u)*(1-u)*(y-6)+2*u*(1-u)*(y-44)+u*u*(y-52);el(ctx,px,py,2.6,3.4,cols[i%6],false)}
    for(let i=0;i<8;i++){const a=i/8*Math.PI;el(ctx,x+Math.cos(a)*24,y-4+Math.sin(a)*10,2.6,3.4,cols[(i+2)%6],false)}el(ctx,x,y-56,4,5,'#e8c25a')}])}
  else if(id==='laternen'){const P4=typeof plazaPosts==='function'?plazaPosts(pz):[[cx,cy-1.45],[cx+1.45,cy],[cx,cy+1.45],[cx-1.45,cy]];for(const[a,b2]of P4){const c=W2(a,b2);ob.push([a+b2-1,()=>lantern(ctx,c[0],c[1],n,L)])}}
  else{const q=typeof plazaLayout==='function'?plazaLayout(pz).pos.get('d:'+id):o;if(!q)continue;const c=W2(cx+q[0],cy+q[1]),big=DECOR.find(d=>d.id===id)?.big;ob.push([cx+q[0]+cy+q[1]-1,()=>{if(big){ctx.save();ctx.translate(c[0],c[1]);ctx.scale(.82,.82);ctx.translate(-c[0],-c[1])}decorDraw(ctx,id,c[0],c[1],n,L,t,det);if(big)ctx.restore()}])}}
 if(pz&&typeof plazaLayout==='function'){const Lo=plazaLayout(pz),cx=pz.x+1.5,cy=pz.y+1.5;for(const[k,q]of Lo.pos){if(!k.startsWith('st'))continue;const c=W2(cx+q[0],cy+q[1]);ob.push([cx+q[0]+cy+q[1]-1,()=>marketStall(ctx,c[0],c[1],+k.slice(2),n,L)])}}
 if(ghost){const c=W2(ghost.x+DB(ghost).w/2,ghost.y+DB(ghost).h/2),en=ghost.face;ob.push([ghost.x+ghost.y+(DB(ghost).w+DB(ghost).h-2)/2,()=>{ctx.save();ctx.globalAlpha=.7;HSNOW=ghost;drawBldg(ctx,ghost.type,ghost.v||0,c[0],c[1],0,null,t,det,null,en,0,ghost.rot);HSNOW=null;ctx.restore()}])}
 for(const p of S.p){const a=A.get(p.id);if(!a||a.hide||typeof kloIn==='function'&&kloIn(a))continue;let fx=a.x,fy=a.y,anim=a.anim;
  if(a.skate&&!a.path.length){const m=a.skate;if(DB(m).open){if(hsh(p.id,6)<.25){fx=m.x+.3+hsh(p.id,4)*.6;fy=m.y+.75+hsh(p.id,5)*1.05;anim='chat'}else{fx=m.x+1.2+hsh(p.id,4)*1.45;fy=m.y+1+[-.69,-.21,.16,.64][(hsh(p.id,5)*4)|0];anim='sit'}}else if(SNO()){const rr=.45+hsh(p.id,7)*.95,dir=hsh(p.id,8)<.75?1:-1,an=dir*t*.55/(rr+.25)+hsh(p.id,4)*6.283;fx=m.x+1.5+Math.cos(an)*rr;fy=m.y+1.5+Math.sin(an)*rr*.8;anim='skate'}else{const an=t*.18+hsh(p.id,4)*6.283;fx=m.x+1.5+Math.cos(an)*.85;fy=m.y+1.5+Math.sin(an)*.65;anim='swim'}}
  if(!vis(fx,fy,30))continue;const c=W2(fx,fy);let fw=null;if(anim==='fish'&&!a.mv){const X=Math.floor(fx),Y=Math.floor(fy);for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1]])if(inMap(X+dx,Y+dy)&&WET(ix(X+dx,Y+dy))){const q=W2(fx+dx*.6,fy+dy*.6);fw=[q[0]-c[0],q[1]-c[1]];break}}ob.push([fx+fy-1,()=>{FISHW=fw;person(ctx,p,c[0],c[1],1,anim,t,a.mv,a.ph,det);FISHW=null;if(a.path.length&&typeof a.key==='string'&&a.key.startsWith('hc'))carryItem(ctx,c[0],c[1],a.key.slice(-1),p.kid);const s=w2s(c[0],c[1]);PHIT.push({p,x:s[0],y:s[1]})}])}
 if(S.guests&&S.guests.length&&festActive()&&S.fest.id==='regional'){const pz=plazaB();if(pz)S.guests.forEach((gp,i)=>{const sp=plazaSpot(pz,900+i,S.fest.until),fx=sp[0]+.3+hsh(i,7)*.4,fy=sp[1]+.3+hsh(7,i)*.4;if(!vis(fx,fy,30))return;const c=W2(fx,fy);
  ob.push([fx+fy-1,()=>{person(ctx,gp,c[0],c[1],1,'dance',t,false,i,det);const s=w2s(c[0],c[1]);PHIT.push({p:gp,x:s[0],y:s[1]})}])})}
 for(const d of DEER){if(!vis(d.x,d.y,30))continue;const c=W2(d.x,d.y);ob.push([d.x+d.y-1,()=>deer(ctx,c[0],c[1],d.f||1,d.ph,d.w<=0,d.t)])}
 for(const[dir,vid]of Object.entries(S.nb||{})){const mx=GX0+GW/2|0,my=GY0+GH/2|0,tp={nw:[GX0+1,my],se:[GX0+GW-2,my],ne:[mx,GY0+1],sw:[mx,GY0+GH-2]}[dir];if(!tp)continue;
  const v=villages().find(x=>x.id===vid),nm=v?v.name:'?',c=W2(tp[0]+.5,tp[1]+.5);ob.push([tp[0]+tp[1],()=>{ln(ctx,c,[c[0],c[1]-52],OUT,LW*3.4);ln(ctx,c,[c[0],c[1]-52],'#8a5236',LW*1.8);
   ctx.font='600 16px Fredoka,sans-serif';const tw=ctx.measureText(nm).width+26,bx=c[0]-tw/2,by=c[1]-78;ctx.fillStyle='#e8c88a';ctx.strokeStyle=OUT;ctx.lineWidth=LW*1.4;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+tw-10,by);ctx.lineTo(bx+tw,by+13);ctx.lineTo(bx+tw-10,by+26);ctx.lineTo(bx,by+26);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle=OUT;ctx.textAlign='center';ctx.fillText(nm,c[0]-4,by+19);ctx.textAlign='left';const s=w2s(c[0],c[1]-62);SIGNHIT.push({vid,nm,x:s[0],y:s[1],r:Math.max(26,tw*zoom*.6)})}])}
 plusObs(ob,t,L,n,vis);
 ob.sort((a,b)=>a[0]-b[0]);RSTAT.ob=ob.length;RSTAT.n++;for(const o of ob){try{o[1]()}catch(e){fwErr(e,'ob');try{ctx.restore()}catch(_){}WT()}}
 for(const q of parts)if(q.k===0){const a=1-q.l/q.ml;ctx.fillStyle=`rgba(226,232,242,${a*.6})`;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,6.283);ctx.fill()}else if(q.k===2){const a=1-q.l/q.ml;ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,6.283);ctx.fill()}
 // Nacht
 ctx.setTransform(DPR,0,0,DPR,0,0);
 const dusk=Math.max(0,1-Math.abs(h-16.6)/1.2)+Math.max(0,1-Math.abs(h-7.8)/1);if(dusk>0){ctx.fillStyle=`rgba(255,140,100,${.12*Math.min(1,dusk)})`;ctx.fillRect(0,0,W,H)}
 if(n>0){ctx.fillStyle=`rgba(14,22,62,${.6*n})`;ctx.fillRect(0,0,W,H)}
 if(wx.aur*n>.03)aurora(wx.aur*n,t);if(typeof newYearSky==='function')try{newYearSky(t)}catch(e){}
 WT();
 if(n>.02){ctx.globalCompositeOperation='lighter';
  for(const[x,y,r,s,col]of L){const gr=ctx.createRadialGradient(x,y,0,x,y,r),cc=col?hex(col):[255,175,90];gr.addColorStop(0,`rgba(${cc[0]},${cc[1]},${cc[2]},${Math.min(.38,(r<30?.22:.32)*s)})`);gr.addColorStop(1,`rgba(${cc[0]},${cc[1]},${cc[2]},0)`);ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2)}
  ctx.globalCompositeOperation='source-over';
  for(let i=0;i<L.length;i+=3){const[x,y,,s]=L[i],tw=Math.pow(Math.max(0,Math.sin(t*2.2+i*1.7)),6)*s;if(tw>.1)spark(x,y-2,3+tw*5,tw)}
  for(let k=0;k<70;k++){const gx=GX0+hsh(k,11)*GW,gy=GY0+hsh(11,k)*GH,tw=Math.pow(Math.max(0,Math.sin(t*1.6+k)),10)*n;if(tw<.15||!vis(gx,gy))continue;const p=W2(gx,gy);spark(p[0],p[1],2.5+hsh(k,2)*2,tw)}}
 ctx.setTransform(DPR,0,0,DPR,0,0);
 weatherFX(wx,t);
 if(typeof hbDrawMarks==='function')try{hbDrawMarks()}catch(e){fwErr(e,'hafen')}
 BUBBLES.sort((a,b)=>(a.all?1:0)-(b.all?1:0));// Kontor liegt immer über den anderen
 for(const B of BUBBLES){if(mode==='hbr')break;if(B.all){kontorBubble(B);continue}if(B.k==='coin'){const txt=String(Math.floor(B.all?B.tot:B.b.pend)),w=26+txt.length*8;B.w=w+4;
   ctx.fillStyle=OUT;rr(B.x-w/2+2,B.y-12,w,24,12);ctx.fill();ctx.fillStyle=B.full?'#ffe1dc':'#fff8ec';rr(B.x-w/2,B.y-14,w,24,12);ctx.fill();ctx.strokeStyle=B.full?'#e0483e':OUT;ctx.lineWidth=2;ctx.stroke();
   coin(B.x-w/2+13,B.y-2,7);ctx.font='600 14px Fredoka,sans-serif';ctx.textAlign='left';ctx.fillStyle=OUT;ctx.fillText(txt,B.x-w/2+23,B.y+3);pf(ctx,[[B.x-5,B.y+10],[B.x+5,B.y+10],[B.x,B.y+16]],B.full?'#ffe1dc':'#fff8ec',false)}
  else if(B.k==='warn'){ctx.font='600 13px Fredoka,sans-serif';const w=ctx.measureText(B.txt).width+30;B.w=w;ctx.fillStyle=OUT;rr(B.x-w/2+2,B.y-12,w,24,12);ctx.fill();ctx.fillStyle='#ffe1dc';rr(B.x-w/2,B.y-14,w,24,12);ctx.fill();ctx.strokeStyle='#e0483e';ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle='#e0483e';ctx.beginPath();ctx.arc(B.x-w/2+12,B.y-2,7,0,6.283);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('!',B.x-w/2+12,B.y+3);ctx.fillStyle=OUT;ctx.textAlign='left';ctx.fillText(B.txt,B.x-w/2+22,B.y+3)}
  else{ctx.fillStyle=OUT;rr(B.x-30,B.y-6,60,12,6);ctx.fill();ctx.fillStyle='#ffcf4a';rr(B.x-28,B.y-4,56*B.fr,8,4);ctx.fill()}}
 for(const q of parts)if(q.k===1&&q.l>=0){const a=q.l/q.ml,e=a*a*(3-2*a);coin(q.x+(q.tx-q.x)*e,q.y+(q.ty-q.y)*e-Math.sin(a*3.14)*60,8)}}
// 6.80 (Finn): Sammelknopf am Kontor hebt sich ab: gelbes Schild mit Münzstapel statt heller Sprechblase, etwas größer. Roter Punkt = irgendwo ist eine Kasse voll
function kontorBubble(B){const txt=fmtP(Math.floor(B.tot)).replace(/[.,]0$/,'');ctx.font='600 17px Fredoka,sans-serif';const w=ctx.measureText(txt).width+48,h=32,x=B.x-w/2,y=B.y-22,f='#ffcf4a';B.w=w+4;
 const path=()=>{ctx.beginPath();const r=8,b=y+h;ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,b,r);ctx.arcTo(x+w,b,B.x,b,r);ctx.lineTo(B.x+8,b);ctx.lineTo(B.x,b+9);ctx.lineTo(B.x-8,b);ctx.arcTo(x,b,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()};
 ctx.lineJoin='round';path();ctx.strokeStyle=OUT;ctx.lineWidth=9;ctx.stroke();ctx.strokeStyle='#fffaf0';ctx.lineWidth=5.5;ctx.stroke();ctx.fillStyle=f;ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=1.6;ctx.stroke();ctx.lineJoin='miter';
 for(const[a,b]of[[14,24],[27,24],[20.5,13]]){coin(x+a,y+b-2,6.5);ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(x+a,y+b-2,2.6,0,6.283);ctx.fill()}
 ctx.font='600 17px Fredoka,sans-serif';ctx.textAlign='left';ctx.fillStyle=OUT;ctx.fillText(txt,x+39,y+22);
 if(B.full){ctx.beginPath();ctx.arc(x+w-1,y+1,6,0,6.283);ctx.fillStyle='#e0483e';ctx.fill();ctx.strokeStyle='#fffaf0';ctx.lineWidth=2;ctx.stroke()}}
function spark(x,y,s,a){ctx.fillStyle=`rgba(255,255,240,${a})`;ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x,y,x+s,y);ctx.quadraticCurveTo(x,y,x,y+s);ctx.quadraticCurveTo(x,y,x-s,y);ctx.quadraticCurveTo(x,y,x,y-s);ctx.fill()}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
// Münze: daheim gold (Punkte), an der Küste silbern (Küstentaler)
function coin(x,y,r){const KT=!!(S&&S.tal);ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(x+1,y+1,r,0,6.283);ctx.fill();ctx.fillStyle=KT?'#e3e8ef':'#ffcf4a';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle=KT?'#a9b2c0':'#e6a21f';ctx.beginPath();ctx.arc(x,y,r*.55,0,6.283);ctx.fill()}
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
// 6.52 (Finn: grüne Fläche beim Ranzoomen, eher nach langem Spielen, nach Neustart oft weg): Vermutung: iOS gibt bei knappem Grafikspeicher
// neue Zwischenbilder ohne Inhalt heraus (getContext klappt, gezeichnet wird aber nichts). Beim Ranzoomen werden alle Baum-/Haus-Bilder
// neu und größer angelegt, dann bleiben nur Boden und Gras übrig. Darum trägt jedes Bild unten eine unsichtbare Prüfzeile mit einem
// Prüfpunkt (sprMark). Fehlt der Punkt (beim ersten Bild nach einem Zoomwechsel, bei jedem 20. neuen Bild und alle 2 s bei einem
// gespeicherten Bild in gfxCheck), wird für 20 s direkt gezeichnet (SPRBADT), beim dritten Mal für den Rest der Sitzung.
let SPRCHK=1,SPRNEW=0,SPRBADT=0,SPRFAIL=0;
function sprMark(cv){try{const d=cv.getContext('2d').getImageData(0,cv.height-1,1,1).data;return d[3]>200&&d[0]>200&&d[1]<60}catch(e){return true}}
function sprLost(why){SPRFAIL++;cvFree(SPR);SPRPX=0;SPRZ=0;SPRBAD=1;SPRBADT=SPRFAIL>=3?0:performance.now()+20000;try{fwErr(new Error('Zwischenbild leer ('+why+', '+SPRFAIL+'×)'),'spr')}catch(e){}}
function sprDraw(key,w,h,ax,ay,at,fn){const raw=zoom*DPR;if(SPRBAD&&SPRBADT&&performance.now()>SPRBADT&&!GFXBAD){SPRBAD=0;SPRBADT=0;SPRCHK=1}if(raw>5||SPRBAD){if(SPR.size){cvFree(SPR);SPRPX=0;SPRZ=0}ctx.save();ctx.translate(at[0],at[1]);fn(ctx);ctx.restore();return}
 const sc=Math.max(.5,Math.round(raw*4)/4);if(sc!==SPRZ||LW!==SPRLW||SPR.size>300||SPRPX>12e6){cvFree(SPR);SPRPX=0;SPRZ=sc;SPRLW=LW;SPRCHK=1}
 let cv=SPR.get(key);if(!cv){cv=document.createElement('canvas');cv.width=Math.ceil(w*sc);cv.height=Math.ceil(h*sc)+1;const g=cv.getContext('2d');if(!g){cv.width=cv.height=0;SPRBAD=1;cvFree(SPR);ctx.save();ctx.translate(at[0],at[1]);fn(ctx);ctx.restore();return}g.save();g.scale(sc,sc);g.translate(ax,ay);fn(g);g.restore();g.clearRect(0,cv.height-1,cv.width,1);g.fillStyle='#ff1010';g.fillRect(0,cv.height-1,1,1);
  if(SPRCHK||++SPRNEW%20===0){SPRCHK=0;if(!sprMark(cv)){cv.width=cv.height=0;sprLost('neu');ctx.save();ctx.translate(at[0],at[1]);fn(ctx);ctx.restore();return}}SPR.set(key,cv);SPRPX+=cv.width*cv.height}
 if(cv.width<1||cv.height<2){SPR.delete(key);ctx.save();ctx.translate(at[0],at[1]);fn(ctx);ctx.restore();return}
 ctx.drawImage(cv,0,0,cv.width,cv.height-1,at[0]-ax,at[1]-ay,w,h)}

// ---------- Brücken: Holzsteg, Holzbrücke, Steinbrücke ----------
function bridgeRun(i){const x=tX(i),y=tY(i),B=(a,b)=>inMap(a,b)&&BRIDGE[ix(a,b)],R=(a,b)=>inMap(a,b)&&(ROAD[ix(a,b)]||PLZ[ix(a,b)]);
 const A=brAx(i),ax=A?(A===1?1:0):B(x+1,y)||B(x-1,y)?1:B(x,y+1)||B(x,y-1)?0:(R(x+1,y)||R(x-1,y))?1:0,ay=1-ax;let sx=x,sy=y;while(B(sx-ax,sy-ay)){sx-=ax;sy-=ay}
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
