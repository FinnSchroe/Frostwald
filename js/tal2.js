// 6.93 Bestehende Küstendörfer: entfernte oder zurückgebaute Stücke der Straße kommen einmal zurück
function talUpFx(){S.talFx=1;const o=S.tal,RM=talRoads();for(let i=0;i<NN;i++){const X=tX(i)+o.ox,Y=tY(i)+o.oy;if(X<0||Y<0||X>=TALW||Y>=TALH||!RM[X+Y*TALW]||OCC[i]||PLZ[i])continue;if(ROAD[i]===1)ROAD[i]=2}
 if(talStamp()){TALIMG=null;TALWD=null;rebuildNet()}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{if(S&&S.tal&&!S.talFx&&!window.VISIT)talUpFx()}catch(e){fwErr(e,'strasse')}return r}}
function talUp680(){const o=S.tal;for(const[X,Y]of TRDOLD){const x=X-o.ox,y=Y-o.oy;if(!inMap(x,y))continue;const i=ix(x,y);if(ROAD[i]===3&&!OCC[i]&&!PLZ[i]){ROAD[i]=0;BRIDGE[i]=0}}
 talStamp();const G=talGrid(),X0=talGrid0().X,near=(x,y,d,f)=>{for(let b=-d;b<=d;b++)for(let a=-d;a<=d;a++)if(inMap(x+a,y+b)&&f(ix(x+a,y+b)))return true;return false};
 for(let i=0;i<NN;i++){const x=tX(i),y=tY(i),X=x+o.ox,Y=y+o.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;const j=X+Y*TALW;if(!X0[j]||!G.R[j]||TREE[i]||ROAD[i]||TT[i]||ELEV[i]>1||yardAt(i)||near(x,y,2,k=>OCC[k]||PLZ[k])||near(x,y,1,k=>ROAD[k]||yardAt(k)))continue;TREE[i]=G.R[j]}
 S.talRd=4;rebuildNet()}
// 6.85/6.88 Bestehende Küstendörfer: lange Stege kürzen. Seit 6.88 auch dann, wenn am alten Steg ein eigener Weg oder ein Eingang hängt:
// Der Eingang wandert an Land, Wege ins Leere verschwinden. Nur wenn dadurch ein Haus den Anschluss verlöre, bleibt der Steg, wie er war.
function talUpRd(){if((S.talRd||0)<4)talUp680();const RM=talRoads(),o=S.tal,at=j=>{const x=j%TALW-o.ox,y=(j/TALW|0)-o.oy;return inMap(x,y)?ix(x,y):-1};S.talRd=6;
 const L=[];for(const C of TRCUT)for(const j of C){const i=at(j);if(i>=0&&ROAD[i]&&TT[i]&&!OCC[i]&&!PLZ[i])L.push(i)}if(!L.length){talStamp();rebuildNet();return}
 const R0=ROAD.slice(),B0=BRIDGE.slice(),T0=TREE.slice(),E0=S.b.map(b=>[b,b.ent,b.face,b.cut]),conn=()=>{rebuildNet();return S.b.filter(b=>b.ent&&!b.cut).length},n0=conn(),gone=new Set(L);
 const kill=i=>{ROAD[i]=0;BRIDGE[i]=0;gone.add(i)};L.forEach(kill);
 // Eigene Planken auf offener See, die jetzt im Leeren enden
 for(let again=true;again;){again=false;for(let i=0;i<NN;i++){if(!ROAD[i]||!talOpenSea(i)||RM[tX(i)+o.ox+(tY(i)+o.oy)*TALW]===2)continue;const x=tX(i),y=tY(i),nb=NB.filter(([a,b])=>inMap(x+a,y+b)&&walkable(ix(x+a,y+b)));if(nb.length<2){kill(i);again=true}}}
 for(const b of S.b){if(!b.ent||!inMap(...b.ent)||!gone.has(ix(...b.ent)))continue;const e=entOf(b.type,b.x,b.y,b.id,b.rot||0);if(e){b.ent=e.e;b.face=e.face}}
 talStamp();if(conn()>=n0)return;
 ROAD.set(R0);BRIDGE.set(B0);TREE.set(T0);for(const[b,e,f,c]of E0){b.ent=e;b.face=f;b.cut=c}rebuildNet()}
// 6.88 (Finn): Die Stege für Fähre und Dampfer sind nicht ausbaubar. Auch keine Brücke darf an ihnen anfangen oder enden.
const talPierNear=i=>NB.some(([a,b])=>{const x=tX(i)+a,y=tY(i)+b;return inMap(x,y)&&talIsPier(x,y)});
{const o=bridgeAt;bridgeAt=function(x,y){const r=o(x,y);return r&&S.tal&&r.t.some(i=>talOpenSea(i)&&talPierNear(i))?null:r}}
// 6.80 Brücken aus Sicht der ganzen Karte (eigenes Gebiet und Nachbarland): Achse 1 = x, 2 = y, 0 = unklar. Wege docken nur an den Enden an.
function talIsBr(x,y){if(inMap(x,y)){const i=ix(x,y);return !!BRIDGE[i]&&!talIsPier(x,y)}const X=x+S.tal.ox,Y=y+S.tal.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)return false;const W=TALWF||talWorld(S.vid||0),j=X+Y*TALW;return W.T[j]===1&&W.RD[j]>0}
function talWet(x,y){if(inMap(x,y))return !!TT[ix(x,y)];const X=x+S.tal.ox,Y=y+S.tal.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)return false;const t=(TALWF||talWorld(S.vid||0)).T[X+Y*TALW];return t===1||t===4}
function talBrAx(x,y){return brAxOf(x,y,talIsBr,talWet,talIsRd)}
function talBrSide(x,y,a,b){const p=talIsBr(x,y),q=talIsBr(x+a,y+b);if(p===q)return false;const k=p?talBrAx(x,y):talBrAx(x+a,y+b);return k!==0&&k!==(a?1:2)}
// Brücke über die Grenze des eigenen Gebiets hinaus: als eine ganze Brücke zeichnen
function talBrFull(r){let{sx,sy,ax}=r,ay=1-ax,n=r.t.length;while(talIsBr(sx-ax,sy-ay)){sx-=ax;sy-=ay;n++}while(talIsBr(sx+ax*n,sy+ay*n))n++;return{t:Array(n),ax,ay,sx,sy,lv:r.lv}}
// Kamera darf im Küstendorf ein Stück ins Nachbarland
const TALM=999;
{const o=clampCam;clampCam=function(){if(!(S&&S.tal))return o();const t=S.tal,x0=Math.max(-t.ox,GX0-TALM),y0=Math.max(-t.oy,GY0-TALM),x1=Math.min(TALW-t.ox,GX0+GW+TALM),y1=Math.min(TALH-t.oy,GY0+GH+TALM);
 const xs=[W2(x0,y1)[0],W2(x1,y0)[0]],ys=[W2(x0,y0)[1],W2(x1,y1)[1]];cam.x=clamp(cam.x,Math.min(...xs),Math.max(...xs));cam.y=clamp(cam.y,ys[0],ys[1])}}
// Nachbarland: Boden (vor dem eigenen Boden gezeichnet) und Objekte (in die Tiefensortierung des Dorfs)
function talView(vx0,vx1,vy0,vy1){const cs=[[vx0,vy0-80],[vx1,vy0-80],[vx0,vy1+40],[vx1,vy1+40]].map(([a,b])=>w2t(a,b)),t=S.tal;
 return{x0:Math.max(-t.ox,Math.min(...cs.map(c=>c[0]))-1),x1:Math.min(TALW-t.ox,Math.max(...cs.map(c=>c[0]))+2),y0:Math.max(-t.oy,Math.min(...cs.map(c=>c[1]))-1),y1:Math.min(TALH-t.oy,Math.max(...cs.map(c=>c[1]))+2)}}
let TALVV=null;
// 6.76 Wege im Küstendorf und im Nachbarland: A = angeschlossene Seiten [a,b,wie weit]. Genau zwei Seiten über Eck werden zur weichen Kurve,
// dadurch laufen schräge Landstraßen glatt statt im Zickzack.
function talArms(P,x,y,A,rd){const c=W2(x+.5,y+.5);if(rd&&rd(x+1,y)&&rd(x,y+1)&&rd(x+1,y+1)){const e=W2(x+1.5,y+1.5),f=W2(x+1.5,y+.5),g=W2(x+.5,y+1.5);P.moveTo(c[0],c[1]);P.lineTo(e[0],e[1]);P.moveTo(f[0],f[1]);P.lineTo(g[0],g[1])}if(A.length===2&&A[0][2]===.5&&A[1][2]===.5&&A[0][0]*A[1][0]+A[0][1]*A[1][1]===0){const p=W2(x+.5+A[0][0]*.5,y+.5+A[0][1]*.5),q=W2(x+.5+A[1][0]*.5,y+.5+A[1][1]*.5);P.moveTo(p[0],p[1]);const br=A.some(([a,b])=>talIsBr(x+a,y+b)),k=br?1:.3,m=(1-k)/2;P.quadraticCurveTo(c[0]*k+(p[0]+q[0])*m,c[1]*k+(p[1]+q[1])*m,q[0],q[1]);return}
 P.moveTo(c[0],c[1]);P.lineTo(c[0]+.01,c[1]);for(const[a,b,t]of A){const d=W2(x+.5+a*t,y+.5+b*t);P.moveTo(c[0],c[1]);P.lineTo(d[0],d[1])}}
// Führt der Weg am Rand des eigenen Gebiets draußen weiter?
function talRdOut(x,y){const X=x+S.tal.ox,Y=y+S.tal.oy;return X>=0&&Y>=0&&X<TALW&&Y<TALH&&(TALWF||talWorld(S.vid||0)).RD[X+Y*TALW]>0}
function TALGROUND(c,vx0,vx1,vy0,vy1,SN,GPL,lo,t){const v=talView(vx0,vx1,vy0,vy1);TALVV=[vx0,vx1,vy0,vy1];const Wd=TALWF=talWorld(S.vid||0),SD=talSeaF(),o=S.tal,inOwn=(x,y)=>x>=GX0&&y>=GY0&&x<GX0+GW&&y<GY0+GH,ND=14;
 const GB=GPL.map(()=>new Path2D()),WA=[new Path2D(),new Path2D()],SA=new Path2D(),RDP=[null,new Path2D(),new Path2D(),new Path2D()],BR=[],SEB=[],PIER=[],WV=new Path2D(),LV=new Path2D(),FO=new Path2D(),IC=new Path2D(),ice=SN||SNOWV>.3,rim=!ice&&SNOWV>.05;for(let k=0;k<ND;k++)SEB.push(new Path2D());
 for(let y=v.y0;y<v.y1;y++)for(let x=v.x0;x<v.x1;x++){if(inOwn(x,y))continue;const sx=(x-y)*HW*MIRV,sy=(x+y)*HH;if(sx<vx0-HW||sx>vx1+HW||sy<vy0-60||sy>vy1+20)continue;const j=(x+o.ox)+(y+o.oy)*TALW,tt=Wd.T[j],w=tt===1||tt===4,tv=w?h2(S.seed+5,x,y):0;
  const P=tt===4?SEB[Math.min(ND-1,Math.round(Math.max(0,SD[j])/7*(ND-1)))]:tt===1?WA[tv>.5?1:0]:tt===5?SA:GB[(hsh(x,y)*7.99)|0];P.moveTo(sx,sy);P.lineTo(sx+HW,sy+HH);P.lineTo(sx,sy+2*HH);P.lineTo(sx-HW,sy+HH);P.closePath();
  // Wellen, Brandung, Eis: gleiche Zeichnung wie im eigenen Dorf
  if(w&&!lo){if(tt===4){const u=((t*9+tv*50)%40)-20;WV.moveTo(sx-12+u*.3,sy+12+u*.12);WV.quadraticCurveTo(sx-4+u*.3,sy+9+u*.12,sx+4+u*.3,sy+12+u*.12)}
   else if(ice){LV.moveTo(sx-12+tv*8,sy+12);LV.lineTo(sx+4+tv*8,sy+20)}else{const u=((t*6+tv*40)%40)-20;LV.moveTo(sx-10+u*.3,sy+14+u*.15);LV.lineTo(sx+6+u*.3,sy+22+u*.15)}
   if(tt===4||rim)for(const[a,b]of NB){const X=x+a+o.ox,Y=y+b+o.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;const q=Wd.T[X+Y*TALW];if(q===1||q===4)continue;const f=W2(x+.5+a*.45,y+.5+b*.45),Q=tt===4?FO:IC;Q.moveTo(f[0]+13,f[1]);Q.ellipse(f[0],f[1],13,4,0,0,6.283)}}
  const r=Wd.RD[j];if(r&&tt===4)PIER.push([x,y]);else if(r){const A=[];for(const[a,b]of NB){const X=x+a+o.ox,Y=y+b+o.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;const oi=inOwn(x+a,y+b)?ix(x+a,y+b):-1;if((oi>=0?ROAD[oi]:Wd.RD[X+Y*TALW])&&!talBrSide(x,y,a,b))A.push([a,b,.5])}talArms(RDP[Math.min(3,r)],x,y,A,talIsRd);if(tt===1)BR.push([x,y,r])}}
 // 6.99 Stück vom Wegfeld bis zur Haustür, wie im eigenen Dorf
 for(const b of Wd.BL){if(!b.e)continue;const x=b.e[0]-o.ox,y=b.e[1]-o.oy,j=b.e[0]+b.e[1]*TALW,r=Wd.RD[j];if(!r||Wd.T[j]===4||inOwn(x,y)||x<v.x0-1||x>v.x1||y<v.y0-1||y>v.y1)continue;
  const L={type:b.type,x:b.x-o.ox,y:b.y-o.oy,rot:b.rot,face:b.face},p=W2(x+.5,y+.5),d=doorPt(L)||[x+.5+(x<L.x?.55:x>=L.x+b.w?-.55:0),y+.5+(y<L.y?.55:y>=L.y+b.h?-.55:0)],q=W2(d[0],d[1]),P=RDP[Math.min(3,r)];P.moveTo(p[0],p[1]);P.lineTo(q[0],q[1])}
 for(let q=0;q<GPL.length;q++){c.fillStyle=GPL[q];c.fill(GB[q])}
 for(const k of[0,1]){c.fillStyle=ice?(k?'#bfe0f2':'#c9e6f5'):k?'#4f82b4':'#5a8cbd';c.fill(WA[k])}// 6.55: Meer wie im Heimatdorf, zur Tiefe hin dunkler
 for(let k=0;k<ND;k++){c.fillStyle=talSeaCol(k/(ND-1),SN);c.fill(SEB[k])}c.fillStyle=SNOWV>.5?'#eef0ec':'#e6d4a4';c.fill(SA);
 if(!lo){c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.3;c.stroke(WV);c.strokeStyle=ice?'rgba(255,255,255,.6)':'rgba(255,255,255,.35)';c.stroke(LV);c.strokeStyle=`rgba(255,255,255,${(.55+.3*Math.sin(t*2)).toFixed(2)})`;c.lineWidth=2;c.stroke(FO);if(rim){c.fillStyle=`rgba(232,243,251,${clamp((SNOWV-.05)/.6,0,1).toFixed(2)})`;c.fill(IC)}}
 c.lineCap='round';c.lineJoin='round';let sty=false;if(typeof roadStyled==='function'&&typeof ROADSTYLE!=='undefined'&&ROADSTYLE)try{roadStyled(c,RDP,!lo,lo);sty=true}catch(e){c.setLineDash&&c.setLineDash([])}
 if(!sty)for(const L of[1,2,3]){c.strokeStyle=RC[L][0];c.lineWidth=RW[L]+4;c.stroke(RDP[L]);c.strokeStyle=RC[L][1];c.lineWidth=RW[L];c.stroke(RDP[L])}
 {const done=new Set();for(const[x,y,r]of BR){if(done.has(x+','+y))continue;const q=talBrAx(x,y)||(talIsBr(x+1,y)||talIsBr(x-1,y)?1:2),R=talBrFull({t:[0],ax:q===1?1:0,sx:x,sy:y,lv:r>=3?3:2});let own=false;for(let k=0;k<R.t.length;k++){const X=R.sx+R.ax*k,Y=R.sy+R.ay*k;done.add(X+','+Y);if(inOwn(X,Y))own=true}if(!own)try{drawBridge(c,R,lo)}catch(e){}}}c.lineCap='butt';c.lineJoin='miter';
 try{talPiers(c,PIER,SN)}catch(e){}}
const talSeaCol=(dp,SN)=>{const C=SN?[[176,198,214],[150,176,200]]:[[98,160,200],[52,98,150]];return`rgb(${C[0].map((a,i)=>Math.round(a+(C[1][i]-a)*dp)).join(',')})`};
// 6.56 Holzsteg am Hafen: schmaler Plankensteg auf Pfählen. 6.76: schließt lückenlos an (auch um Ecken, an den Strand und über die Dorfgrenze)
const talIsPier=(x,y)=>{const X=x+S.tal.ox,Y=y+S.tal.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)return false;const j=X+Y*TALW;if(inMap(x,y)){const i=ix(x,y);return !!ROAD[i]&&talOpenSea(i)&&(talRoads()[j]===2||TRCUTS.has(j))}const W=TALWF||talWorld(S.vid||0);return W.T[j]===4&&W.RD[j]>0};
// 6.87 Reicht der Steg über die Grenze des eigenen Gebiets, werden die äußeren Felder mitgezeichnet. Sonst übermalt das eigene Wasser ihren Rand und der Steg hat eine Stufe
function talPierOut(P){const k=(x,y)=>x+','+y,D=new Set(P.map(p=>k(...p)));for(let i=0;i<P.length;i++)for(const[a,b]of NB){const x=P[i][0]+a,y=P[i][1]+b;if(!inMap(x,y)&&!D.has(k(x,y))&&talIsPier(x,y)){D.add(k(x,y));P.push([x,y])}}return P}
const talIsRd=(x,y)=>inMap(x,y)?ROAD[ix(x,y)]>0:talRdOut(x,y);
function talPiers(c,P,SN){const L=-5,z=(q,d=0)=>[q[0],q[1]+L+d],w=.24,top=SN?'#d9d2c6':'#b08458';P=P.slice().sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
 for(const[x,y]of P){const S4=NB.map(([a,b])=>talIsPier(x+a,y+b)?.5:talIsRd(x+a,y+b)?.8:0),e=k=>S4[NB.findIndex(q=>q[0]===k[0]&&q[1]===k[1])];
  const R=[],xl=e([-1,0]),xr=e([1,0]),yu=e([0,-1]),yd=e([0,1]);if(yu||yd||!(xl||xr))R.push([.5-w,.5-(yu||w),.5+w,.5+(yd||w),0]);if(xl||xr)R.push([.5-(xl||w),.5-w,.5+(xr||w),.5+w,1]);
  for(const[x0,y0,x1,y1]of R)for(const q of[[x0+.04,y0+.1],[x1-.04,y0+.1],[x0+.04,y1-.1],[x1-.04,y1-.1]]){const p=W2(x+q[0],y+q[1]);ln(c,z(p),[p[0],p[1]+6],'#4a3020',LW*2)}
  for(const[x0,y0,x1,y1,h]of R){const a=W2(x+x0,y+y0),b=W2(x+x1,y+y0),d=W2(x+x1,y+y1),f=W2(x+x0,y+y1);
   pf(c,[z(f),z(d),z(d,3),z(f,3)],'#6a4a30',false);pf(c,[z(b),z(d),z(d,3),z(b,3)],'#5a3a24',false);pf(c,[z(a),z(b),z(d),z(f)],top,false);
   const n=Math.max(2,Math.round((h?x1-x0:y1-y0)*4));for(let i=0;i<n;i++){const u=i/n,q=h?W2(x+x0+(x1-x0)*u,y+y0):W2(x+x0,y+y0+(y1-y0)*u),r=h?W2(x+x0+(x1-x0)*u,y+y1):W2(x+x1,y+y0+(y1-y0)*u);ln(c,z(q),z(r),'rgba(60,35,20,.45)',LW*.6)}
   for(const[p,q]of h?[[a,b],[f,d]]:[[a,f],[b,d]])ln(c,z(p),z(q),OUT,LW*.8)}
  if((yu>0)+(yd>0)+(xl>0)+(xr>0)<2){const m=yu?[.5,.9]:yd?[.5,.1]:xl?[.9,.5]:[.1,.5],q=W2(x+m[0],y+m[1]);cyl(c,q[0]+6,q[1]+L,2.2,7,'#5a3a24','#7a5232')}}}
// Fähren und Küstendampfer: reise.js
function TALOB(ob,vis,det,SN,t){if(!TALVV)return;const[vx0,vx1,vy0,vy1]=TALVV,v=talView(vx0,vx1,vy0,vy1),Wd=talWorld(S.vid||0),o=S.tal,inOwn=(x,y)=>x>=GX0&&y>=GY0&&x<GX0+GW&&y<GY0+GH;
 for(let y=v.y0;y<v.y1;y++)for(let x=v.x0;x<v.x1;x++){if(inOwn(x,y))continue;const j=(x+o.ox)+(y+o.oy)*TALW;if(Wd.T[j]===1||Wd.T[j]===4)continue;const e=Wd.E[j],tr=Wd.R[j];
  if(e){if(!vis(x+.5,y+.5,120))continue;const c=W2(x+.5,y+.5),tv=h2(S.seed+5,x,y);ob.push([x+y,()=>drawMount(ctx,c[0],c[1],e,tv,det)]);continue}
  if(!tr||!vis(x+.5,y+.5,40))continue;const c=W2(x+.5,y+.5),vv=h2(S.seed+5,x,y),vq=Math.round(vv*7)/7;
  if(tr===4)ob.push([x+y,()=>drawRock(ctx,c[0],c[1],vv)]);else ob.push([x+y,tr===2?()=>sprDraw('b'+vq+SN+SEA+det,56,84,26,72,c,g=>drawBirch(g,0,0,.9+vq*.3,vq,det)):tr===3?()=>sprDraw('o'+vq+SN+SEA+det,72,84,34,72,c,g=>drawOak(g,0,0,.85+vq*.25,vq,det)):()=>sprDraw('t'+vq+SN+det,68,82,32,66,c,g=>drawTree(g,0,0,.9+vq*.35,vq,det))])}
 for(const b of Wd.BL){const x=b.x-o.ox,y=b.y-o.oy;if(inOwn(x,y)||!BT[b.type])continue;if(!vis(x+b.w/2,y+b.h/2,160))continue;const c=W2(x+b.w/2,y+b.h/2);
  ob.push([x+y+(b.w+b.h-2)/2,()=>{try{drawBldg(ctx,b.type,b.v||0,c[0],c[1],0,null,t,det,null,b.face||null,0,b.rot||0)}catch(e){}}])}}

// ---------- 6.76 (Finn): Bewuchs für die leeren Flächen ----------
// 6.43 Abgespecktes Küstendorf: weniger Gebäude, Ausbau nur eine Stufe, Wege bis Reitweg
const TALBAU=['kate','bauernhaus','fachwerk','hof','ackerhof','feld','holzf','fischer','imker','muehle','baecker','schaefer','saege','toepfer','kraemer','schreiner','spielplatz','dorfplatz','gasthaus','biergarten','steg','koppel','laterne'];
function upMx(){return S.tal?1:3}

// 6.43 Reisen zwischen den Dörfern: kurze Reise-Blende und Dorf-Schnellwahl oben im HUD
function talIsTv(id){return(talGet().tv||[]).some(t=>t.vid===id)}
function fwTravelFx(name,tal,go){let o=$('trv');if(!o){o=document.createElement('div');o.id='trv';document.body.appendChild(o);
  const st=document.createElement('style');st.textContent=`#trv{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;pointer-events:none;opacity:0;transition:opacity .38s ease;background:radial-gradient(ellipse at 50% 60%,#3c5a7a 0%,#1d2a40 70%,#121a2a 100%);color:#fff;font:600 22px Fredoka,sans-serif}
#trv.on{opacity:1;pointer-events:auto}#trv .tw{position:relative;width:min(320px,70vw);height:70px;overflow:hidden}#trv .tw i{position:absolute;bottom:14px;left:0;right:0;height:3px;background:repeating-linear-gradient(90deg,#e9eef5 0 18px,transparent 18px 30px);animation:trvR .5s linear infinite}
#trv .tw b{position:absolute;bottom:16px;left:50%;margin-left:-26px;width:52px;height:40px;animation:trvB .45s ease-in-out infinite alternate}#trv small{font-size:15px;opacity:.75;font-weight:500}
#trv .sn{position:absolute;inset:0;background-image:radial-gradient(#fff 1.2px,transparent 1.6px),radial-gradient(#fff 1px,transparent 1.4px);background-size:42px 42px,27px 27px;background-position:0 0,13px 9px;opacity:.35;animation:trvS 2.4s linear infinite}
@keyframes trvR{to{background-position:-30px 0}}@keyframes trvB{to{transform:translateY(-3px) rotate(-2deg)}}@keyframes trvS{to{background-position:-42px 84px,-14px 63px}}
.chip.vil{pointer-events:auto;cursor:pointer;max-width:42vw}.chip.vil span{overflow:hidden;text-overflow:ellipsis}`;document.head.appendChild(st)}
 const sled='<svg viewBox="0 0 52 40"><path d="M6 30h38q6 0 6-6" fill="none" stroke="#2b2238" stroke-width="3" stroke-linecap="round"/><path d="M6 30h38q6 0 6-6" fill="none" stroke="#c9d4e2" stroke-width="1.4" stroke-linecap="round"/><rect x="10" y="16" width="30" height="10" rx="2" fill="#b0603a" stroke="#2b2238" stroke-width="2"/><rect x="14" y="8" width="16" height="9" rx="2" fill="'+(tal?'#3f8f6a':'#d9473e')+'" stroke="#2b2238" stroke-width="2"/><path d="M14 26v4M36 26v4" stroke="#2b2238" stroke-width="2"/></svg>';
 o.innerHTML=`<div class="sn"></div><div>${TLx('Unterwegs nach','Travelling to')} ${esc(name)}</div><small>${tal?TLx('Küstendorf','Coastal village'):TLx('Heimatdorf','Home village')}</small><div class="tw"><i></i><b>${sled}</b></div>`;
 o.classList.add('on');setTimeout(()=>{try{go()}catch(e){fwErr(e,'trv')}setTimeout(()=>o.classList.remove('on'),520)},400)}
{const o=goVillage;goVillage=function(id){if(id===(S.vid||0))return;const v=villages().find(x=>x.id===id);if(!v){o(id);return}fwTravelFx(v.name,talIsTv(id),()=>o(id))}}
{const o=talGoto;talGoto=function(vid){if(vid===(S.vid||0))return;const v=villages().find(x=>x.id===vid);fwTravelFx(v?v.name:'',true,()=>{o(vid);try{afterSwitch()}catch(e){}})}}
function vilHud(){const h=$('hud');if(!h)return;let c=$('hVil');const vs=villages();if(vs.length<2){if(c)c.hidden=true;return}
 if(!c){c=document.createElement('div');c.id='hVil';c.className='chip pan vil';c.onclick=vilPick;h.appendChild(c)}c.hidden=false;const t=!!S.tal,k=S.vname+'|'+t;if(c.dataset.k===k)return;c.dataset.k=k;
 c.innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 11l8-6 8 6v9H4z" fill="${t?'#3f8f6a':'#d9473e'}" stroke="#2b2238" stroke-width="1.8" stroke-linejoin="round"/><rect x="10" y="14" width="4" height="6" fill="#ffe7a8" stroke="#2b2238" stroke-width="1.4"/><path d="M17 3l3 3-3 3" fill="none" stroke="#2b2238" stroke-width="1.8" stroke-linecap="round"/></svg><span>${esc(S.vname)}</span>`;c.title=TLx('Dorf wechseln','Switch village')}
// 6.80 (Finn): An der Küste gibt es keinen Dorfplatz, also weder Feste noch Markttag: Der Knopf „Feste“ führte dort ins Leere
{const o=updHud;updHud=function(){const r=o.apply(this,arguments);const f=document.querySelector('.rb[data-p="feste"]');if(f){const d=S.tal&&!plazaB()?'none':'';if(f.style.display!==d)f.style.display=d}return r}}
function vilPick(){const cur=S.vid||0,vs=villages();let h=`<h1>${TLx('Wohin reisen?','Where to?')}</h1><p>${TLx('Jedes Dorf läuft weiter, während du woanders bist.','Every village keeps running while you are away.')}</p>`;
 for(const v of vs){const me=v.id===cur,tv=talIsTv(v.id);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto${tv?';background:#eef6f0':''}"><div><b>${esc(v.name)}</b><span>${v.id===0?TLx('Heimatdorf','Home village'):tv?TLx('Küstendorf','Coastal village'):TLx('Dorf der Region','Region village')} · ${v.pop||0} ${TLx('Einwohner','inhabitants')}</span></div>${me?`<span class="lt">${TLx('Du bist hier','You are here')}</span>`:`<button class="btn" data-trvgo="${v.id}">${TLx('Hinreisen','Travel')}</button>`}</div>`}
 h+=`<div class="row"><button class="btn light" data-close>${TLx('Bleiben','Stay')}</button></div>`;modal(h)}
$('mC').addEventListener('click',e=>{const b=e.target.closest('[data-trvgo]');if(b){$('modal').hidden=true;goVillage(+b.dataset.trvgo)}});
{const o=updHud;updHud=function(){o.apply(this,arguments);try{vilHud()}catch(e){}}}

// 6.43 Gemeinsame Kasse (Finn): Küstendörfer haben keinen eigenen Geldtopf. Im Küstendorf gilt der Kassenstand des Heimatdorfs;
// jede Änderung (Ausgaben, Einnahmen) wird beim Speichern ins Heimatdorf gebucht. S.talB = Stand beim letzten Abgleich.
function talBankIn(){if(!S||!S.tal)return;const h=vLoad(0);if(!h)return;S.pts=+h.pts||0;S.talB=S.pts}
function talBankOut(){if(!S||!S.tal||S.talB==null||window.VISIT)return;const d=S.pts-S.talB;if(Math.abs(d)<1e-9)return;const h=vLoad(0);if(!h)return;h.pts=Math.round(((+h.pts||0)+d)*10)/10;vStore(h);S.talB=S.pts}
{const o=save;save=function(){try{talBankOut()}catch(e){}return o.apply(this,arguments)}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{talBankIn()}catch(e){}return r}}
{const o=talFound;talFound=function(i){const n=o(i);if(n){talBankIn();try{save();updHud()}catch(e){}}return n}}

// ===== 6.45 Eigene Küsten-Häuser (Finn): Küstendörfer bauen mit eigenen Gebäuden, am Anfang nur wenige =====
Object.assign(BT,{
 talhuette:{n:'Blockhütte',kind:'house',w:2,h:2,cap:3,cost:60,u:0,tal:1,d:'Dunkles Blockhaus mit steilem Schindeldach. Hier wohnen die Leute an der Küste.'},
 talkapitaen:{n:'Kapitänshaus',kind:'house',w:2,h:2,cap:5,cost:110,u:8,tal:1,d:'Rotes Holzhaus mit Aussichtsplattform auf dem Dach. Eine Wohnung mit Stube und Kammer für 5 Personen.'},
 wegstation:{n:'Wegstation',kind:'work',w:3,h:2,job:['Stationswirt','Stationswirtin'],slots:2,min:1,rate:2.4,cost:110,u:0,tal:1,d:'Rasthaus an der Landstraße. Reisende und Leute aus den Nachbardörfern kehren ein, aber nur an Tagen, an denen hier jemand arbeitet. Steht sie direkt an der Landstraße, verdient sie viel mehr.'},
 holzlager:{n:'Holzlager',kind:'work',w:2,h:2,job:['Holzknecht','Holzmagd'],slots:2,min:1,rate:2.2,cost:70,u:0,need:'forest',out:'chop',tal:1,d:'Offener Schuppen mit Holzstapeln. Die Leute schlagen Holz im Wald ringsum und lagern es hier. Braucht Wald in der Nähe.'},
 tauschstand:{n:'Tauschstand',kind:'work',w:2,h:2,job:['Händler','Händlerin'],slots:1,min:1,rate:1.7,cost:80,u:0,tal:1,d:'Marktstand mit Brett für Aushänge. Hier wird getauscht und gehandelt. Mehr Nachbarn in der Gruppe bringen mehr Kundschaft.'}});
if(typeof WST!=='undefined'){WST.holzlager=WST.holzf;if(WST.gasthaus)WST.wegstation=WST.gasthaus}
if(typeof CUST!=='undefined'){if(CUST.kraemer)CUST.tauschstand=CUST.kraemer;if(CUST.gasthaus)CUST.wegstation=CUST.gasthaus}
// Was das Küstendorf bauen kann: anfangs nur die eigenen Häuser, mit mehr Einwohnern kommt mehr dazu
// 6.57 (Finn): an der Küste nur eigene Küsten-Gebäude, keine Gebäude aus dem Heimatdorf. Schon gebaute bleiben stehen.
const TALSTUFEN=[[0,['talhuette','holzlager','wegstation','tauschstand','kindergarten','laterne']],[12,[]],[8,['talkapitaen']]];
// 6.85 (Finn): wie daheim stehen alle Gebäude in der Liste, noch gesperrte grau mit der nötigen Einwohnerzahl (BT[k].u, gesetzt am Ende der Hafenstücke)
function talBauList(){const out=[];for(const[,ks]of TALSTUFEN)for(const k of ks)if(BT[k])out.push(k);return out}
function talBauMin(k){for(const[u,ks]of TALSTUFEN)if(ks.includes(k))return u;return 999}
// Wegstation: an der Landstraße viel Kundschaft, abseits kaum; Nachbardörfer bringen etwas dazu. Tauschstand: je Nachbar mehr.
function talNearRoad(b){if(!S.tal)return false;const RM=talRoads(),d=DB(b);for(let y=b.y-2;y<b.y+d.h+2;y++)for(let x=b.x-2;x<b.x+d.w+2;x++){const X=x+S.tal.ox,Y=y+S.tal.oy;if(X>=0&&Y>=0&&X<TALW&&Y<TALH&&RM[X+Y*TALW])return true}return false}
function talNbN(){const g=talGet().grp;return g&&g.nb?g.nb.length:0}
{const o=prodInfo;prodInfo=function(b){const r=o.apply(this,arguments);if(!r||!r.m||!b)return r;
 if(b.type==='wegstation'){if(talNearRoad(b)){r.m*=1.3;r.f.push(TLx('an der Landstraße: +30 %','on the country road: +30 %'))}else{r.m*=.4;r.f.push(TLx('abseits der Landstraße: nur 40 %','away from the country road: only 40 %'))}}
 if(b.type==='wegstation'||b.type==='tauschstand'){const n=talNbN();if(n){const k=b.type==='tauschstand'?.08:.04;r.m*=1+n*k;r.f.push(TLx(`${n} Nachbardörfer: +${Math.round(n*k*100)} %`,`${n} neighbouring villages: +${Math.round(n*k*100)} %`))}}
 return r}}
// Aussehen
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){const dl=face!=='R',SN=SNO();
 if(type==='talhuette')return{f:[-.62,-.55,.62,.55],h:22,wl:'#6a4a36',wr:'#4f3626',pat:'log',pl:3,rh:38,rc:'#41505f',sh:'#2e3a46',cur:'#f2dca0',
  wl2:dl?[[-.48,-.24,8,16,1],[.24,.46,8,16,1]]:[[-.4,-.14,8,16,1],[.16,.4,8,16,1]],dl:dl?[-.1,.12,18,'#3a2a20']:null,wr2:dl?[[-.14,.12,8,16]]:[],dr:dl?null:[-.1,.12,18,'#3a2a20'],ch:[-.3,.3],
  post:(QL,QR,c,P)=>{box(c,P,dl?-.5:.66,dl?.62:-.45,dl?-.12:.8,dl?.76:.05,0,6,SN?'#fbfdff':'#8a6a4a','#6a4a30','#4f3626')}};
 // 6.98 Kapitänshaus: rotes Bretterhaus, weiße Eckbretter und Fensterrahmen, oben die Aussichtsplattform mit Geländer
 if(type==='talkapitaen'){const f=[-.82,-.64,.82,.6],h=40,rh=29,W='#f4f1e8',U=[[-.62,-.38],[.38,.62]],V=[[-.46,-.22],[.18,.42]],win=(us,zs)=>zs.flatMap(z=>us.map(u=>[u[0],u[1],z,z+10]));
  const bar=(c,a,b,col,w)=>{ln(c,a,b,OUT,w+LW*1.4);ln(c,a,b,col,w)};
  return{f,h,wl:'#a8443a',wr:'#87342d',pat:'plank',pl:4,rh,rc:'#3f4a5a',cur:'#cfe0ea',wl2:[...win(dl?U:[...U,[-.12,.12]],[9]),...win([...U,[-.12,.12]],[26])],dl:dl?[-.15,.15,21,'#2f5f7a']:null,wr2:[...win(dl?V:[],[9]),...win(V,[26])],dr:dl?null:[-.17,.13,21,'#2f5f7a'],ch:[.5,-.3],
   mid0:(QL,QR)=>{for(const[Q,a,b]of[[QL,f[0],f[2]],[QR,f[1],f[3]]]){pf(c,Q(a,a+.06,4,h),W,false);pf(c,Q(b-.06,b,4,h),W,false);pf(c,Q(a,b,21.6,23),W,false);pf(c,Q(a,b,h-2.2,h),W,false)}},
   post:(QL,QR,c,P)=>{const m=(f[1]+f[3])/2,z0=h+rh-5,z1=h+rh+3,z2=z1+8,x0=-.36,x1=.22,y0=m-.24,y1=m+.24;box(c,P,x0,y0,x1,y1,z0,z1,SN?'#fbfdff':'#c9b08a',W,'#d5d0c2');
    const C=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],rail=(a,b)=>{const n=4;for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,y=a[1]+(b[1]-a[1])*k/n;ln(c,P(x,y,z1),P(x,y,z2),k%n?W:OUT,LW*(k%n?1:1.8))}bar(c,P(a[0],a[1],z2),P(b[0],b[1],z2),W,LW*1.2)};
    rail(C[0],C[1]);rail(C[0],C[3]);const p=P(-.07,m,z1);bar(c,p,[p[0],p[1]-17],'#8a6a4a',LW*1.2);const w=Math.sin((t||0)*2)*1.2;pf(c,[[p[0],p[1]-17],[p[0]+11,p[1]-14.5+w],[p[0],p[1]-11.5]],'#3f7f9f');rail(C[3],C[2]);rail(C[1],C[2]);
    if(BACK)return;const q=dl?P:(a,b,z)=>P(b+f[2]-f[3],a,z),e=f[3];// Tür: Stufe, Vordach, Laterne, Anker daneben
    if(dl)box(c,P,-.22,e,.22,e+.16,0,2.4,SN?'#eef3fa':'#b9b4ac','#9a97a3','#76737f');else box(c,P,f[2],-.22,f[2]+.16,.2,0,2.4,SN?'#eef3fa':'#b9b4ac','#9a97a3','#76737f');
    pf(c,[q(-.24,e,26),q(.24,e,26),q(.27,e+.2,22.5),q(-.27,e+.2,22.5)],SN?'#f6f9fe':'#3f4a5a');
    const a=q(dl?-.52:.44,e+.2,0),I='#39424f';bar(c,[a[0],a[1]-1],[a[0]+3,a[1]-14],I,LW*1.7);ln(c,[a[0]-2,a[1]-11.5],[a[0]+7,a[1]-10.5],OUT,LW*2);c.beginPath();c.moveTo(a[0]-7,a[1]-6);c.quadraticCurveTo(a[0]-4,a[1]+2,a[0],a[1]);c.quadraticCurveTo(a[0]+6,a[1]+2,a[0]+8,a[1]-5);c.strokeStyle=OUT;c.lineWidth=LW*3.4;c.stroke();c.strokeStyle=I;c.lineWidth=LW*1.7;c.stroke();c.beginPath();c.arc(a[0]+3.4,a[1]-16,2,0,6.283);c.strokeStyle=OUT;c.lineWidth=LW*1.5;c.stroke();
    const l=q(.3,e+.03,19);el(c,l[0],l[1],2.1,2.7,lit>.05?'#ffe7a0':'#e8e0c6');if(L&&lit>.05)L.push([l[0],l[1],55,lit])}}}
 if(type==='wegstation')return{f:[-1.3,-.72,1.3,.72],h:28,wl:'#b98a5a',wr:'#946a42',pat:'plank',pl:4,rh:30,rc:'#8a3a2e',sh:'#6a2a22',cur:'#f5e2b0',
  wl2:dl?[[-1.1,-.85,9,18,1],[-.55,-.3,9,18,1],[.35,.6,9,18,1],[.85,1.1,9,18,1]]:[[-.5,-.2,9,18,1],[.2,.5,9,18,1]],dl:dl?[-.14,.14,20,'#5a2e1e']:null,wr2:dl?[[-.3,0,9,18]]:[[-1,-.7,9,18],[.7,1,9,18]],dr:dl?null:[-.14,.14,20,'#5a2e1e'],ch:[.8,-.3],
  post:(QL,QR,c,P)=>{// Schild am Arm, Anbindebalken und Tränke
   const a=dl?P(.45,.8,0):P(1.42,.3,0),a2=[a[0],a[1]-30];ln(c,a,a2,OUT,LW*2.4);ln(c,a,a2,'#5a3424',LW);ln(c,a2,[a2[0]+12,a2[1]-2],'#5a3424',LW*1.2);pf(c,[[a2[0]+4,a2[1]+2],[a2[0]+16,a2[1]],[a2[0]+16,a2[1]+9],[a2[0]+4,a2[1]+11]],'#e8c86a');el(c,a2[0]+10,a2[1]+5.5,2.2,2.2,'#8a3a2e',false);
   const r0=dl?P(-1.1,.85,0):P(1.45,-.6,0),r1=dl?P(-.5,.85,0):P(1.45,-.05,0);for(const q of[r0,r1]){ln(c,q,[q[0],q[1]-9],OUT,LW*2.2);ln(c,q,[q[0],q[1]-9],'#6a4a30',LW)}ln(c,[r0[0],r0[1]-8],[r1[0],r1[1]-8],'#6a4a30',LW*1.4);
   box(c,P,dl?.8:1.38,dl?.78:.45,dl?1.2:1.52,dl?.9:.75,0,5,SN?'#e8f2fb':'#6aa6d6','#7a5232','#5b3a26')}};
 if(type==='holzlager')return{f:[-.7,-.35,.7,.6],h:16,wl:'#7a5232',wr:'#5b3a26',pat:'plank',pl:3,rh:14,rc:'#5a4a3a',sh:'#433628',wl2:[],dl:dl?[-.5,.5,14,'#3a2a20']:null,wr2:[],dr:dl?null:[-.25,.25,14,'#3a2a20'],
  post:(QL,QR,c,P)=>{logs(c,P,.75,-.35,1.0,.55,3);const s=P(-.6,.85,0);cyl(c,s[0],s[1],3.6,5,'#8a5a36',SN?'#f6f9fe':'#c79a64');ln(c,[s[0]+.5,s[1]-6],[s[0]-3.5,s[1]-13],'#7a4b2e',LW*1.3)}};
 if(type==='tauschstand')return{f:[-.55,-.45,.45,.35],h:12,wl:'#c9a26a',wr:'#a8824e',pat:'plank',pl:2,rh:10,rc:'#c0463a',sh:'#9a3a30',wl2:[],dl:null,wr2:[],dr:null,
  post:(QL,QR,c,P)=>{// Kisten mit Ware und ein Brett für Aushänge (später: schwarzes Brett)
   box(c,P,.55,-.4,.8,-.15,0,6,'#d9a85a','#a8744a','#7a5232');box(c,P,.55,-.05,.8,.2,0,6,'#7aa05a','#a8744a','#7a5232');box(c,P,-.3,.45,0,.7,0,6,'#e07a4a','#a8744a','#7a5232');
   const b0=P(.75,.55,0),b1=P(.75,.85,0);for(const q of[b0,b1]){ln(c,q,[q[0],q[1]-24],OUT,LW*2.2);ln(c,q,[q[0],q[1]-24],'#5a3424',LW)}
   pf(c,[[b0[0],b0[1]-24],[b1[0],b1[1]-24],[b1[0],b1[1]-11],[b0[0],b0[1]-11]],'#3a3040');pf(c,[[b0[0]+2,b0[1]-21],[b0[0]+7,b0[1]-19],[b0[0]+7,b0[1]-14],[b0[0]+2,b0[1]-16]],'#f5ecd0');pf(c,[[b0[0]+9,b0[1]-17],[b1[0]-2,b1[1]-20],[b1[0]-2,b1[1]-15],[b0[0]+9,b0[1]-12]],'#f5ecd0')}};
 return o.apply(this,arguments)}}

// 6.46 Preise im Küstendorf wachsen mit dem Heimatdorf (Finn): Anker ist der Preis einer Kate daheim.
// Daheim wird er beim Speichern im Spielstand vermerkt (S.kateP), im Küstendorf beim Abgleich der Kasse übernommen (S.talKP).
function talKF(){return S&&S.tal&&S.talKP?Math.max(1,S.talKP/BT.kate.cost):1}
{const o=save;save=function(){try{if(S&&!S.tal&&!(S.vid||0)){S.kateP=costOf('kate');S.homeP=pop()}}catch(e){}return o.apply(this,arguments)}}
{const o=talBankIn;talBankIn=function(){o();try{if(S&&S.tal){const h=vLoad(0);if(h&&h.kateP)S.talKP=h.kateP}}catch(e){}}}
const TALCO0=costOf;// 6.50: im Küstendorf zahlt man den Grundpreis in Küstentalern, den geankerten Preis daheim (talHomeCost)

// 6.46 Minimap im Küstendorf (Finn): unten links die ganze Küste klein, mit deinem Dorf live und dem Bildausschnitt. Antippen springt hin.
// Daneben ein deutlicher Knopf „Nach Hause“.
let TMM=null,TMMT=0;
function talMiniEl(){if(TMM)return TMM;const w=document.createElement('div');w.id='tmmW';w.innerHTML='<canvas id="tmm"></canvas><button class="btn" id="tmmH"></button>';document.body.appendChild(w);
 const st=document.createElement('style');st.textContent=`#tmmW{position:fixed;left:calc(var(--sl) + 92px);bottom:calc(var(--sb) + 8px);z-index:6;display:flex;align-items:flex-end;gap:8px;pointer-events:none}
#tmmW[hidden]{display:none}#tmm{width:196px;height:98px;border:2.5px solid var(--ink);border-radius:10px;box-shadow:3px 3px 0 var(--ink);background:#dfe8f0;pointer-events:auto;touch-action:none}
#tmmH{pointer-events:auto;min-height:40px;padding:0 12px;font-size:15px}#tmmH[hidden]{display:none!important}
@media (orientation:portrait){#tmmW{left:8px;bottom:calc(var(--sb) + 96px)}#tmm{width:176px;height:88px}}`;document.head.appendChild(st);
 const cv=w.querySelector('#tmm');const go=e=>{const r=cv.getBoundingClientRect(),gx=(e.clientX-r.left)/r.width*TALW,gy=(e.clientY-r.top)/r.height*TALH,o=S.tal;if(!o)return;const p=W2(gx-o.ox,gy-o.oy);cam.x=p[0];cam.y=p[1];try{clampCam()}catch(er){}talMiniDraw(true)};
 let dn=false;cv.addEventListener('pointerdown',e=>{dn=true;e.preventDefault();e.stopPropagation();go(e)});cv.addEventListener('pointermove',e=>{if(dn){e.preventDefault();go(e)}});addEventListener('pointerup',()=>dn=false);
 w.querySelector('#tmmH').onclick=e=>{e.stopPropagation();goVillage(0)};TMM=w;return w}
function talMiniDraw(force){const t=S&&S.tal;if(!t||window.TUT||window.VISIT){if(TMM)TMM.hidden=true;return}const w=talMiniEl();w.hidden=false;
 const hb=w.querySelector('#tmmH'),hn=(villages().find(v=>v.id===0)||{}).name||'';const lbl='⌂ '+TLx('Nach Hause','Home');if(hb.textContent!==lbl){hb.textContent=lbl;hb.title=hn}
 const now=performance.now();if(!force&&now-TMMT<350)return;TMMT=now;
 const cv=w.querySelector('#tmm'),r=cv.getBoundingClientRect();if(!r.width)return;const dp=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*dp),H=Math.round(r.height*dp);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const c=cv.getContext('2d'),sx=W/TALW,sy=H/TALH;let img=null;try{img=talPaint()}catch(e){}if(img){c.imageSmoothingEnabled=true;c.drawImage(img,0,0,W,H)}else{c.fillStyle='#dfe8f0';c.fillRect(0,0,W,H)}
 // eigener Platz hervorheben
 const pc=t.p%TALC,pr=t.p/TALC|0;c.strokeStyle='#ffcf4a';c.lineWidth=2*dp;c.strokeRect(pc*TALP*sx,pr*TALP*sy,TALP*sx,TALP*sy);
 // dein Dorf live: Wege und Gebäude
 c.fillStyle='rgba(120,90,60,.9)';for(let i=0;i<NN;i++){if(!ROAD[i])continue;const X=tX(i)+t.ox,Y=tY(i)+t.oy;c.fillRect(X*sx,Y*sy,Math.max(1,sx),Math.max(1,sy))}
 for(const b of S.b){const d=DB(b);if(!d)continue;const k=d.kind;talHouse(c,(b.x+t.ox)*sx,(b.y+t.oy)*sy,d.w*sx,d.h*sy,k==='house'||k==='work'||k==='meet'?k:'x',sx)}
 // Bildausschnitt als Raute
 const Wc=innerWidth,Hc=innerHeight,cs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const q=w2t(cam.x+a*Wc/2/zoom,cam.y+b*Hc/2/zoom);return[(q[0]+t.ox)*sx,(q[1]+t.oy)*sy]});
 c.beginPath();cs.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='rgba(255,255,255,.18)';c.fill();c.strokeStyle='#fff';c.lineWidth=1.6*dp;c.stroke();c.strokeStyle='#2b2238';c.lineWidth=.8*dp;c.stroke()}
{const o=render;render=function(){const r=o.apply(this,arguments);try{talMiniDraw()}catch(e){}return r}}

// 6.46 Nordlicht: Im Fjord-Platz leuchtet es fast jede Nacht (auch im Küstendorf selbst zu sehen)
{const o=weather;weather=function(g){const w=o(g);try{if(S&&S.tal&&TALPL[S.tal.p]&&TALPL[S.tal.p].k==='fjord'){const e=.85*aurEnv(Math.floor((g-12)/24),g);if(e>(w.aur||0))return Object.assign({},w,{aur:e})}}catch(e){}return w}}

// 6.47: Der Spielstand wird schon vor tal.js geladen. Darum hier einmal nachholen, was die restore-Wrapper sonst tun (Landstraße hochstufen, Kasse abgleichen).
try{if(typeof S!=='undefined'&&S&&S.tal){if((S.talRd||0)<6)talUpRd();if(!S.talFj)talUpFj();if(!S.talFx)talUpFx();talBankIn();try{updHud()}catch(e){}}}catch(e){}

// 6.47 Große Karte (Finn): Minimap auf Vollbild, mit Zoomen (Zwei-Finger/Mausrad) und Verschieben. Kurz antippen springt dorthin.
let TBIG=null;
function talBigOpen(){const o=S.tal;if(!o)return;let w=$('tbig');if(!w){w=document.createElement('div');w.id='tbig';w.innerHTML='<canvas></canvas><div class="tbh pan"></div><button class="x" aria-label="Schließen">×</button><div class="tbz"><button class="btn light">+</button><button class="btn light">−</button></div>';document.body.appendChild(w);
  const st=document.createElement('style');st.textContent=`#tbig{position:fixed;inset:0;z-index:40;background:#1d2a40;touch-action:none}#tbig[hidden]{display:none}#tbig canvas{position:absolute;inset:0;width:100%;height:100%}
#tbig .x{position:absolute;top:calc(var(--st) + 10px);right:calc(var(--sr) + 10px)}#tbig .tbh{position:absolute;top:calc(var(--st) + 10px);left:calc(var(--sl) + 10px);padding:8px 14px;font-weight:600;font-size:15px;max-width:60vw}
#tbig .tbz{position:absolute;right:calc(var(--sr) + 10px);bottom:calc(var(--sb) + 14px);display:flex;flex-direction:column;gap:8px}#tbig .tbz .btn{width:48px;min-height:48px;font-size:24px;padding:0}`;document.head.appendChild(st);
  const cv=w.querySelector('canvas'),P=new Map();let mv=0,last=null;
  const zoomAt=(f,cx,cy)=>{const B=TBIG,nz=clamp(B.z*f,B.zmin,B.zmin*12);B.x=cx-(cx-B.x)*nz/B.z;B.y=cy-(cy-B.y)*nz/B.z;B.z=nz;talBigDraw()};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);mv=0;last=null});
  cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId),B=TBIG;if(P.size===1){B.x+=e.clientX-p[0];B.y+=e.clientY-p[1];mv+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1])}
   else if(P.size===2){const q=[...P.values()],d0=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);P.set(e.pointerId,[e.clientX,e.clientY]);const r=[...P.values()],d1=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);mv+=99;if(d0>0)zoomAt(d1/d0,(r[0][0]+r[1][0])/2,(r[0][1]+r[1][1])/2);return}
   P.set(e.pointerId,[e.clientX,e.clientY]);talBigDraw()});
  const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(!P.size&&mv<8){const B=TBIG,gx=(e.clientX-B.x)/(B.z),gy=(e.clientY-B.y)/(B.z);if(gx>=0&&gy>=0&&gx<TALW&&gy<TALH){const p=W2(gx-S.tal.ox,gy-S.tal.oy);cam.x=p[0];cam.y=p[1];try{clampCam()}catch(er){}w.hidden=true}}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>P.delete(e.pointerId));
  cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY)},{passive:false});
  w.querySelector('.x').onclick=()=>{w.hidden=true};const zb=w.querySelectorAll('.tbz .btn');zb[0].onclick=()=>zoomAt(1.4,innerWidth/2,innerHeight/2);zb[1].onclick=()=>zoomAt(1/1.4,innerWidth/2,innerHeight/2)}
 w.hidden=false;const zmin=Math.min(innerWidth/TALW,innerHeight/TALH)*.96;
 // Start: ganzes Tal, leicht auf den eigenen Platz gezoomt
 const z=zmin*1.6,pc=o.p%TALC,pr=o.p/TALC|0,cx=(pc+.5)*TALP,cy=(pr+.5)*TALP;TBIG={z,zmin,x:innerWidth/2-cx*z,y:innerHeight/2-cy*z};
 w.querySelector('.tbh').textContent=TLx('Die Nordküste · ziehen, zoomen, antippen zum Hinspringen','The North Coast · drag, zoom, tap to jump there');talBigDraw()}
function talBigDraw(){const w=$('tbig');if(!w||w.hidden||!TBIG)return;if(!S||!S.tal){w.hidden=true;return}const cv=w.querySelector('canvas'),dp=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;if(cv.width!==Math.round(W*dp)){cv.width=Math.round(W*dp);cv.height=Math.round(H*dp)}
 const c=cv.getContext('2d'),B=TBIG,o=S.tal;c.setTransform(dp,0,0,dp,0,0);c.fillStyle='#1d2a40';c.fillRect(0,0,W,H);c.imageSmoothingEnabled=true;let img=null;try{img=talPaint(B.z*dp>3.5?TALSHI:TALS)}catch(e){}
 if(img)c.drawImage(img,B.x,B.y,TALW*B.z,TALH*B.z);
 const T=(X,Y)=>[B.x+X*B.z,B.y+Y*B.z];
 // Platzgrenzen, eigener Platz gelb
 c.strokeStyle='rgba(43,34,56,.16)';c.lineWidth=1;c.setLineDash([3,6]);for(let i=1;i<TALC;i++){const a=T(i*TALP,0),b=T(i*TALP,TALH);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}{const a=T(0,TALP),b=T(TALW,TALP);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.setLineDash([]);
 {const pc=o.p%TALC,pr=o.p/TALC|0,a=T(pc*TALP,pr*TALP);c.strokeStyle='#ffcf4a';c.lineWidth=3;c.strokeRect(a[0],a[1],TALP*B.z,TALP*B.z)}
 // dein Dorf live
 c.save();c.translate(...T(o.ox,o.oy));talMapRoads(c,B.z,(X,Y)=>inMap(X,Y)?(TT[ix(X,Y)]?-1:1)*ROAD[ix(X,Y)]:0,GX0,GY0,GW,GH);c.restore();
 for(const b of S.b){const d=DB(b);if(!d)continue;const k=d.kind,p=T(b.x+o.ox,b.y+o.oy);talHouse(c,p[0],p[1],d.w*B.z,d.h*B.z,k==='house'||k==='work'||k==='meet'?k:'x',B.z)}
 // Bildausschnitt
 const cs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const q=w2t(cam.x+a*innerWidth/2/zoom,cam.y+b*innerHeight/2/zoom);return T(q[0]+o.ox,q[1]+o.oy)});c.beginPath();cs.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='rgba(255,255,255,.2)';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();
 // Namen: Plätze, Nachbarn, eigene Dörfer
 const t=talGet(),lab=(X,Y,s1,s2,col)=>{const p=T(X,Y);c.font='600 14px Fredoka,sans-serif';c.textAlign='center';const w1=Math.max(c.measureText(s1).width,s2?c.measureText(s2).width*.85:0)+16;c.fillStyle='rgba(255,253,245,.92)';c.strokeStyle='#2b2238';c.lineWidth=2;c.beginPath();c.roundRect?c.roundRect(p[0]-w1/2,p[1]-14,w1,s2?36:24,10):c.rect(p[0]-w1/2,p[1]-14,w1,s2?36:24);c.fill();c.stroke();c.fillStyle=col||'#2b2238';c.fillText(s1,p[0],p[1]+3);if(s2){c.font='500 12px Fredoka,sans-serif';c.fillStyle='#6a5f78';c.fillText(s2,p[0],p[1]+17)}};
 for(const n of(t.grp&&t.grp.nb)||[]){const pc=n.p%TALC,pr=n.p/TALC|0;lab((pc+.5)*TALP,(pr+.5)*TALP-14,n.name,`${n.owner} · ${n.pop} ${TLx('Einw.','pop.')}`)}
 for(const v of t.tv||[]){const pc=v.p%TALC,pr=v.p/TALC|0,vv=villages().find(q=>q.id===v.vid);if(vv)lab((pc+.5)*TALP,(pr+.5)*TALP-14,vv.name,TLx('dein Küstendorf','your coastal village'),'#8a5a00')}
 for(let p=0;p<TALPL.length;p++){const pc=p%TALC,pr=p/TALC|0;if(B.z>=B.zmin*1.3){const P0=T(pc*TALP+6,pr*TALP+6);c.font='600 12px Fredoka,sans-serif';c.textAlign='left';c.fillStyle='rgba(43,34,56,.75)';c.fillText(talName(p),P0[0],P0[1]+10)}}}
{const o=talMiniEl;talMiniEl=function(){const had=!!TMM,w=o();if(!had){const b=document.createElement('button');b.className='btn light';b.id='tmmBig';b.textContent='⤢';b.title=TLx('Große Karte','Big map');b.style.cssText='position:absolute;left:4px;top:4px;min-height:30px;width:34px;padding:0;font-size:18px;pointer-events:auto';w.style.position='fixed';w.appendChild(b);b.onclick=e=>{e.stopPropagation();talBigOpen()};tmmInit(w)}return w}}
// 6.85 (Finn): Karte einklappbar. Zu = kleiner Knopf unten links (gemerkt in fw_tmm). Ist unten eine Leiste offen (Gelände, Bauen, Garten), klappt sie von selbst ein
// und sitzt über der Leiste; dort antippen öffnet sie nur für diesmal.
let TMMB=false,TMMF=1e3;
const tmmBar=()=>$('mbar').classList.contains('on'),tmmShut=()=>tmmBar()?!TMMB:localStorage.getItem('fw_tmm')==='0';
function tmmInit(w){const x=document.createElement('button'),o=document.createElement('button');x.className='btn light';x.id='tmmX';x.textContent='–';x.title=x.ariaLabel=TLx('Karte einklappen','Fold the map away');
 o.className='btn light';o.id='tmmO';o.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="#cfe3c0" stroke="#2b2238" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="#2b2238" stroke-width="1.5"/></svg><span>${TLx('Karte','Map')}</span>`;w.append(x,o);
 const st=document.createElement('style');st.textContent=`#tmmX{position:absolute;left:158px;top:4px;min-height:30px;width:34px;padding:0;font-size:18px;pointer-events:auto}#tmmO{display:none;pointer-events:auto;min-height:44px;padding:0 12px;gap:6px;align-items:center;font-size:14px}
#tmmW.zu #tmm,#tmmW.zu #tmmBig,#tmmW.zu #tmmX{display:none!important}#tmmW.zu #tmmO{display:inline-flex}#tmmW.weg #tmmO{display:none}@media (orientation:portrait){#tmmX{left:138px}}`;document.head.appendChild(st);
 const set=v=>{if(tmmBar())TMMB=v;else try{localStorage.setItem('fw_tmm',v?'1':'0')}catch(e){}tmmPos();if(v)talMiniDraw(true)};x.onclick=e=>{e.stopPropagation();set(false)};o.onclick=e=>{e.stopPropagation();if(TMMF<104)talBigOpen();else set(true)};
 new MutationObserver(tmmPos).observe($('mbar'),{attributes:true,childList:true,subtree:true,characterData:true});addEventListener('resize',tmmPos);tmmPos()}
function tmmPos(){const w=TMM;if(!w)return;const on=tmmBar();if(!on)TMMB=false;let b='',fr=1e3;if(on){const r=$('mbar').getBoundingClientRect(),l=w.getBoundingClientRect().left;if(r.height){b=Math.round(innerHeight-r.top+8)+'px';
  // Platz zwischen Leiste und oberer Anzeige: auf sehr flachen Handys passt die Karte dort nicht hin, dann öffnet der Knopf die große Karte, zur Not fällt er weg
  let hb=0;for(const e of $('hud').children)if(e.offsetWidth){const q=e.getBoundingClientRect();if(q.left<l+200&&q.right>l)hb=Math.max(hb,q.bottom)}fr=r.top-8-hb}}
 TMMF=fr;const z=tmmShut()||fr<104;w.classList.toggle('zu',z);w.classList.toggle('weg',fr<50);if(w.style.bottom!==b)w.style.bottom=b}

// 6.47 Wanderschaft (Finn): Leute ziehen zwischen Heimatdorf und Küstendorf um. Partner und Kinder des Haushalts gehen mit.
// Unterwegs 2 Spielwochen, im Meta-Speicher m.wand=[{to,from,arr,ps:[Personen]}]. Nur wenn im Zieldorf genug freie Betten sind.
const WANDH=2*168;
function wandGroup(p){const g=[p];const q=p.partner&&S.p.find(z=>z.id===p.partner);if(q&&q.home===p.home)g.push(q);for(const k of S.p)if((k.kid||isTeen(k))&&k.home&&k.home===p.home&&(k.apt||0)===(p.apt||0)&&!g.includes(k))g.push(k);return g}
function wandFree(vid){const m=metaGet(),inc=(m.wand||[]).filter(w=>w.to===vid).reduce((s,w)=>s+w.ps.length,0);const s=vid===(S.vid||0)?S:vLoad(vid);if(!s||!s.b)return 0;
 let cap=0;for(const b of s.b){const d=BT[b.type];if(d&&d.kind==='house'&&!b.burn&&(b.done||0)<=now())cap+=d.cap||0}const housed=(s.p||[]).filter(p=>p.home).length;return Math.max(0,cap-housed-inc)}
function wandTargets(){const cur=S.vid||0,t=talGet(),ids=[0,...(t.tv||[]).map(o=>o.vid)];return ids.filter(id=>id!==cur&&villages().some(v=>v.id===id))}
function wandSend(p,to){const g=wandGroup(p);if(wandFree(to)<g.length)return false;const m=metaGet(),copies=g.map(q=>JSON.parse(JSON.stringify(q)));
 for(const q of g)removePerson(q,null);const from=S.vid||0;m.wand=[...(m.wand||[]),{to,from,arr:gNow()+WANDH,ps:copies}];metaSet(m);
 const dn=(villages().find(v=>v.id===to)||{}).name||'';news(TLx(`${g.map(q=>q.first).join(', ')} ${g.length>1?'gehen':'geht'} auf Wanderschaft nach ${dn}. In zwei Wochen ${g.length>1?'kommen sie':'kommt '+(p.sex==='f'?'sie':'er')} dort an.`,`${g.map(q=>q.first).join(', ')} set${g.length>1?'':'s'} off on a journey to ${dn}. ${g.length>1?'They':'They'} will arrive in two weeks.`));
 save();metaTouch();return true}
function wandArrive(){const m=metaGet();if(!m.wand||!m.wand.length)return;const cur=S.vid||0,g=gNow(),here=m.wand.filter(w=>w.to===cur&&g>=w.arr);if(!here.length)return;
 m.wand=m.wand.filter(w=>!here.includes(w));metaSet(m);
 for(const w of here){const ids=new Set(w.ps.map(p=>p.id)),map=new Map();for(const p of w.ps){let nid=p.id;if(S.p.some(q=>q.id===nid)){nid=S.nid++}map.set(p.id,nid)}
  for(const p of w.ps){p.id=map.get(p.id);p.job=null;p.home=null;p.apt=0;if(p.partner!=null)p.partner=ids.has(p.partner)?map.get(p.partner):null;p.friends=(p.friends||[]).filter(id=>ids.has(id)).map(id=>map.get(id));p.rel=null;p.arr=1;S.p.push(p);if(S.nid<=p.id)S.nid=p.id+1}
  const houses=S.b.filter(b=>DB(b).kind==='house'&&built(b)),room=h=>DB(h).cap-dwellers(h).length;const ad=w.ps.filter(p=>!p.kid&&!isTeen(p)),need=w.ps.length;
  const h=houses.find(x=>room(x)>=need)||houses.find(x=>room(x)>0);for(const p of w.ps){const hh=(h&&room(h)>0)?h:houses.find(x=>room(x)>0);if(hh){p.home=hh.id;p.apt=0}}
  try{ensureBeds()}catch(e){}const fn=(villages().find(v=>v.id===w.from)||{}).name||'';news(TLx(`${w.ps.map(p=>p.first).join(', ')} ${w.ps.length>1?'sind':'ist'} von der Wanderschaft aus ${fn} angekommen und ${w.ps.length>1?'wohnen':'wohnt'} jetzt hier.`,`${w.ps.map(p=>p.first).join(', ')} arrived from ${fn} after the journey and now live${w.ps.length>1?'':'s'} here.`));
  try{toast(TLx(`Willkommen: ${w.ps.map(p=>p.first).join(', ')} aus ${fn}!`,`Welcome: ${w.ps.map(p=>p.first).join(', ')} from ${fn}!`))}catch(e){}}
 save();metaTouch()}
