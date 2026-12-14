function adultYard(p,g,home){const h=g%24;if(!home||!home.yard||!home.yard.length||h<18||h>=21||p.kid||badWx(g))return null;const ys=home.yard.filter(y=>!YARD[y.t].kid&&!YARD[y.t].hide&&(y.t!=='sauna'||SEA===0||SEA===3)&&(y.t==='sauna'||SEA!==0));
 const pr=Math.min(.45,.12+.09*ys.length)*(SEA===3?.6:1);
 if(!ys.length||hsh(p.id,Math.floor(g/24)+5)>pr)return null;const st=yardStand(home,ys);if(!st.length)return null;return{key:'y'+home.id,tile:home.ent,anim:'chat',roam:st,yard:1}}
// Kinder, deren Eltern gerade zu Besuch sind, spielen im Garten der Gastgeber
function visitKid(p,g){if(p.kid&&ageFr(p,g)>=6&&ageFr(p,g)<12&&!badWx(g)){
  // nachmittags zu Kindern befreundeter Familien mit Spielsachen
  const h=g%24,day=Math.floor(g/24);if(h>=14&&h<16.5&&hsh(p.id,day*3)<.3){const par=S.p.find(q=>!q.kid&&q.home===p.home);if(par)for(const fid of par.friends||[]){const f=S.p.find(q=>q.id===fid),b=f&&byId(f.home);if(b&&b.ent&&b.id!==p.home&&(b.yard||[]).some(y=>YARD[y.t].kid)&&S.p.some(q=>q.kid&&q.home===b.id))return{key:'vk'+b.id,tile:b.ent,anim:'play',roam:b.yard.filter(y=>YARD[y.t].kid).map(y=>[y.x+.5,y.y+.65]),host:S.p.filter(q=>q.kid&&q.home===b.id).map(q=>q.id)}}}}
 return null}

// Wer gerade in der Kindergruppe ist, geht nicht allein zu Freunden: die Gruppe bleibt zusammen
{const o=visitKid;visitKid=function(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(p.kid&&ageFr(p,g)<CAREMAX&&needsCare(p,dow)){const W=kidGrpWin(p,dow);if(W&&h>=W[0]&&h<W[1])return null}return o(p,g)}}
// ===================== Meer und Hafen =====================
const SEAN={sw:[0,1],se:[1,0],nw:[-1,0],ne:[0,-1]};
function seaV(x,y){const d=S.seaDir;if(!d)return -99;const ph=S.ph||0,w=(a)=>Math.sin(a*.23+ph)*1.2+vn((S.seed||1)+12,a,a*.5,6)*2.4;
 return d==='sw'?y-(N-7)-w(x):d==='se'?x-(N-7)-w(y):d==='nw'?6-x-w(y):6-y-w(x)}
let SEAB=null,SEAK='';
function seaBand(){const k=GX0+','+GY0+','+GW+','+GH+','+S.seaDir;if(SEAB&&SEAK===k)return SEAB;SEAK=k;SEAB=new Float32Array(NN);for(let i=0;i<NN;i++)SEAB[i]=seaV(tX(i),tY(i));return SEAB}
const isBeach=i=>{const v=seaBand()[i];return v<0&&v>=-1.8&&!TT[i]};
function pickSeaDir(){if(S.seaDir!==undefined)return;const nb=S.nb||{};S.seaDir=['sw','se','nw','ne'].find(d=>nb[d]==null)||null}
function seaify(){if(!S.seaDir||S.seaOK===S.seaDir)return;S.seaOK=S.seaDir;SEAB=null;const sb=seaBand();
 for(let i=0;i<NN;i++){const v=sb[i];if(v>=0){if(OCC[i]||ROAD[i]||PLZ[i])continue;TT[i]=4;ELEV[i]=0;TREE[i]=0;BRIDGE[i]=0}else if(v>=-1.8){if(!OCC[i]){ELEV[i]=0;if(TREE[i]&&TREE[i]!==4)TREE[i]=0}}}}
const nearSea=(x,y,w,h)=>{for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)if(inMap(x+i,y+j)&&TT[ix(x+i,y+j)]===4)return true;return false};
// Boote: fahren morgens hinaus, fischen draußen und kommen am Nachmittag zurück
function boatsOf(b){const g=S.simGh!=null?gNow():gNow(),h=g%24,dow=Math.floor(g/24)%7,ws=workers(b).filter(p=>worksOn(p,dow,CARE)).length;
 const nb=Math.min(3,Math.ceil(ws/2),1+S.b.filter(x=>x.type==='bootsbauer'&&built(x)).length);const st=S.b.filter(x=>x.type==='steg'&&built(x)).sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y))[0];
 const n=SEAN[S.seaDir]||[0,1],base=st?[st.x+.5+n[0]*1.6,st.y+.5+n[1]*1.6]:[b.x+1.5+n[0]*2.5,b.y+1+n[1]*2.5],o=[];const tot=Math.max(nb,1+S.b.filter(x=>x.type==='bootsbauer'&&built(x)).length,1);
 for(let k=0;k<tot;k++){const side=[-n[1],n[0]],dock=[base[0]+side[0]*(k-.5)*.9,base[1]+side[1]*(k-.5)*.9];let p=dock,mv=0,out=k<nb&&h>=7.3&&h<17.4;
  if(out){let dist=4+k*1.4,far;for(;dist>1.5;dist-=.5){far=[dock[0]+n[0]*dist+side[0]*Math.sin(k*2.1)*2.5,dock[1]+n[1]*dist+side[1]*Math.sin(k*2.1)*2.5];const fx=Math.floor(far[0]),fy=Math.floor(far[1]);if(inMap(fx-1,fy-1)&&inMap(fx+1,fy+1)&&TT[ix(fx,fy)]===4)break}
   if(h<9){const f=clamp((h-7.3)/1.7,0,1);p=lerp(dock,far,f);mv=1}else if(h>=16){const f=clamp((h-16)/1.4,0,1);p=lerp(far,dock,f);mv=1}else{const a=g*.4+k*2;p=[far[0]+Math.cos(a)*.4,far[1]+Math.sin(a)*.4]}}
  o.push({x:p[0],y:p[1],out,mv,k})}return o}
function drawBoat(c,x,y,t,k,out){const bob=Math.sin(t*2+k)*1.2;c.save();c.translate(x,y+bob);el(c,0,4,16,4,'rgba(255,255,255,.35)',false);
 c.beginPath();c.moveTo(-15,-2);c.lineTo(15,-2);c.lineTo(10,5);c.lineTo(-10,5);c.closePath();c.fillStyle='#8a5236';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[-14,0],[14,0],'#d9b26a',LW*.8);
 ln(c,[0,-2],[0,-26],OUT,LW*1.4);c.beginPath();c.moveTo(1,-25);c.lineTo(13,-5);c.lineTo(1,-5);c.closePath();c.fillStyle=k%2?'#efe6d0':'#d9b8a0';c.fill();c.strokeStyle=OUT;c.stroke();
 if(out){el(c,-6,-6,2.6,2.6,'#f2c9a5');el(c,-6,-8.5,3,1.4,'#e0c27a');el(c,-9,-5,2.4,2.4,'#f2c9a5')}c.restore()}
function drawSteg(c,b,cx,cy,t){const P=isoP(cx,cy),n=SEAN[S.seaDir]||[0,1],lo=[-.4,-.4],hi=[.4,.4];if(n[0]>0)hi[0]+=1.9;if(n[0]<0)lo[0]-=1.9;if(n[1]>0)hi[1]+=1.9;if(n[1]<0)lo[1]-=1.9;
 const pts=[[lo[0],lo[1]],[hi[0],lo[1]],[hi[0],hi[1]],[lo[0],hi[1]]];for(const[a,bb]of[[lo[0]+.08,lo[1]+.08],[hi[0]-.08,lo[1]+.08],[hi[0]-.08,hi[1]-.08],[lo[0]+.08,hi[1]-.08]]){const q=P(a,bb,4);ln(c,[q[0],q[1]+9],q,OUT,LW*2.4);ln(c,[q[0],q[1]+9],q,'#6a4126',LW*1.2)}
 pf(c,pts.map(([a,bb])=>P(a,bb,4)),SNO()?'#eef3fa':'#a8784e');const along=n[0]?0:1;for(let k=1;k<14;k++){const f=k/14;if(along){const y=lo[1]+(hi[1]-lo[1])*f;ln(c,P(lo[0],y,4),P(hi[0],y,4),'rgba(70,40,20,.35)',LW*.6)}else{const x=lo[0]+(hi[0]-lo[0])*f;ln(c,P(x,lo[1],4),P(x,hi[1],4),'rgba(70,40,20,.35)',LW*.6)}}
 const e=P(lo[0]+(hi[0]-lo[0])*(n[0]>0?.85:n[0]<0?.15:.5),lo[1]+(hi[1]-lo[1])*(n[1]>0?.85:n[1]<0?.15:.5),4);cyl(c,e[0],e[1],3,5,'#7a4b2e','#5a3424')}
function drawLighthouse(c,cx,cy,t,lit,L){const P=isoP(cx,cy),b=P(0,0,0);el(c,b[0],b[1],14,7,'#9aa0ad');for(let k=0;k<5;k++){const r0=11-k*1.2,r1=11-(k+1)*1.2;pf(c,[[b[0]-r0,b[1]-k*14],[b[0]+r0,b[1]-k*14],[b[0]+r1,b[1]-(k+1)*14],[b[0]-r1,b[1]-(k+1)*14]],k%2?'#f6f2ea':'#c4442e')}
 const tp=[b[0],b[1]-70];pf(c,[[tp[0]-7,tp[1]],[tp[0]+7,tp[1]],[tp[0]+7,tp[1]-10],[tp[0]-7,tp[1]-10]],'#ffe9a0');pf(c,[[tp[0]-9,tp[1]-10],[tp[0]+9,tp[1]-10],[tp[0],tp[1]-20]],'#2b2238');
 if(lit>.05){const a=t*1.4,dx=Math.cos(a)*140,dy=Math.sin(a)*40;c.save();c.globalAlpha=.25*lit;c.fillStyle='#fff3c0';c.beginPath();c.moveTo(tp[0],tp[1]-5);c.lineTo(tp[0]+dx-dy*.3,tp[1]-5+dy-18);c.lineTo(tp[0]+dx+dy*.3,tp[1]-5+dy+18);c.closePath();c.fill();c.restore();if(L)L.push([tp[0],tp[1]-5,60,lit,'#fff0b0'])}}

// ---------- Zeichnen: Gartendinge und Abort ----------
function drawYard(c,t0,x,y,t,lit,L,ctxb){const SN=SNO(),P=isoP(x,y);if(t0==='hochsitz'){drawHochsitz(c,x,y,t);return}if(t0==='klohaus'){const hb=ctxb&&ctxb.b;if(hb&&YPL&&YPL.kmv&&YPL.h===hb.id)return;const lv=hb?(YPL&&YPL.klo!=null&&YPL.h===hb.id?YPL.klo:hb.klo||0):YPL&&YPL.kmv?(byId(YPL.h)||{}).klo||0:0,r=hb?(ctxb.y&&ctxb.y.r)||0:YPL&&YPL.kmv?YPL.kr||0:0;if(typeof drawKloHut==='function')drawKloHut(c,P,x,y,lv,r);return}
 if(t0==='feuerstelle'){el(c,x,y,9,4,'#8a8494');for(let k=0;k<6;k++){const a=k/6*6.283;el(c,x+Math.cos(a)*8,y+Math.sin(a)*3.5,2.4,1.6,'#9aa0ad')}const ev=(gNow()%24)>=17.5;if(ev&&!SN){const f=Math.sin(t*9)*1.5;c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(x-5,y);c.quadraticCurveTo(x,y-14-f,x+5,y);c.fill();c.fillStyle='#ffd56a';c.beginPath();c.moveTo(x-2.5,y);c.quadraticCurveTo(x,y-8-f,x+2.5,y);c.fill();if(L)L.push([x,y-5,70,.9,'#ffa050'])}else{ln(c,[x-4,y],[x+4,y-1],'#5a3424',LW*1.6)}}
 else if(t0==='teich'){c.beginPath();c.ellipse(x,y,15,6,0,0,6.283);c.fillStyle=SN?'#d6ecf8':'#5a8cbd';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();if(!SN){el(c,x-5,y-1,3,1.3,'#5f9a46',false);el(c,x+4,y+1,2.4,1.1,'#5f9a46',false);el(c,x+4,y,1,1,'#f6f2f2',false)}}
 else if(t0==='gemuesebeet'){pf(c,[P(-.4,-.4,0),P(.4,-.4,0),P(.4,.4,0),P(-.4,.4,0)],SN?'#eef3fa':'#8a5a36');if(!SN&&SEA!==0)for(let i=0;i<3;i++)for(let j=0;j<3;j++){const q=P(-.25+i*.25,-.25+j*.25,0);el(c,q[0],q[1]-2,3,2.4,SEA===3?'#8cc0a8':'#6aa84a',false)}}
 else if(t0==='sauna'){box(c,P,-.4,-.35,.4,.35,0,16,null,'#8a5a38','#7a4b2e');pf(c,[P(-.45,-.4,16),P(.45,-.4,16),P(.45,.4,13),P(-.45,.4,13)],SN?'#f4f8fd':'#5a3a24');const ch=P(.2,-.2,18);ln(c,ch,[ch[0],ch[1]-8],OUT,LW*2.4);if((gNow()%24)>=17&&(SEA===0||SEA===3))for(let k=0;k<3;k++){const ph=(t*.4+k/3)%1;c.fillStyle=`rgba(255,255,255,${.5*(1-ph)})`;c.beginPath();c.arc(ch[0]+Math.sin(t+k)*3,ch[1]-10-ph*20,3+ph*4,0,6.283);c.fill()}}
 else if(t0==='schaukel'){const a=P(-.35,0,0),b=P(.35,0,0);for(const q of[a,b]){ln(c,q,[q[0],q[1]-22],OUT,LW*2.2);ln(c,q,[q[0],q[1]-22],'#7a4b2e',LW)}ln(c,[a[0],a[1]-22],[b[0],b[1]-22],'#7a4b2e',LW*1.6);const m=lerp(a,b,.5),sw=Math.sin(t*2.2)*4;ln(c,[m[0],m[1]-22],[m[0]+sw,m[1]-7],OUT,LW*.6);pf(c,[[m[0]+sw-4,m[1]-7],[m[0]+sw+4,m[1]-7],[m[0]+sw+4,m[1]-5],[m[0]+sw-4,m[1]-5]],'#c4442e')}
 else if(t0==='sandkasten'){pf(c,[P(-.4,-.4,0),P(.4,-.4,0),P(.4,.4,0),P(-.4,.4,0)],SN?'#f4f8fd':'#ecd9a0');box(c,P,-.42,-.42,.42,-.33,0,3,'#a8784e','#8a5a38','#7a4b2e');box(c,P,-.42,-.42,-.33,.42,0,3,'#a8784e','#8a5a38','#7a4b2e');box(c,P,-.42,.33,.42,.42,0,3,'#a8784e','#8a5a38','#7a4b2e');box(c,P,.33,-.42,.42,.42,0,3,'#a8784e','#8a5a38','#7a4b2e');if(!SN)el(c,x+3,y-1,2,2,'#d9473e')}
 else if(t0==='wippe'){const tl=Math.sin(t*1.6)*4,a=P(-.4,0,0),b=P(.4,0,0);pf(c,[[x-3,y],[x+3,y],[x,y-6]],'#7a4b2e');ln(c,[a[0],a[1]-6-tl],[b[0],b[1]-6+tl],OUT,LW*2.4);ln(c,[a[0],a[1]-6-tl],[b[0],b[1]-6+tl],'#2f6f8f',LW*1.3)}
 else if(t0==='baumhaus'){ln(c,[x,y],[x,y-30],OUT,LW*4);ln(c,[x,y],[x,y-30],'#6a4126',LW*2.4);const cols=SN?['#eef3fa','#dfe8f3']:SEA===3?['#d9792a','#c4442e']:['#4f8f3a','#5f9f46'];el(c,x,y-44,17,12,cols[0]);el(c,x-9,y-38,10,8,cols[1]);el(c,x+10,y-38,10,8,cols[1]);
  box(c,isoP(x,y-24),-.28,-.22,.28,.22,0,9,'#a8784e','#8a5a38','#7a4b2e');pf(c,[...[[-.32,-.26],[.32,-.26],[.32,.26],[-.32,.26]].map(([a,b])=>isoP(x,y-24)(a,b,9))],null);ln(c,[x+8,y-24],[x+8,y-2],'#c9a46a',LW*.7);ln(c,[x+11,y-24],[x+11,y-2],'#c9a46a',LW*.7)}}
 // Spielgeräte für Kindergarten und Schule
{const o=drawYard;drawYard=function(c,t0,x,y,t,lit,L,ex){if(!['rutsche','kletter','reck','bank'].includes(t0))return o(c,t0,x,y,t,lit,L,ex);const SN=SNO(),P=isoP(x,y),W='#a8784e',Wd='#7a4b2e',post=(q,h,col)=>{ln(c,q,[q[0],q[1]-h],OUT,LW*2.4);ln(c,q,[q[0],q[1]-h],col||W,LW*1.2)};
 if(t0==='rutsche'){post(P(-.44,-.13,0),13);post(P(-.2,-.13,0),13);post(P(-.44,.13,0),13);post(P(-.2,.13,0),13);
  // Finn (5.80): flacher und quer zur Blickrichtung, damit man die Neigung sieht; kurzer Auslauf am Ende
  box(c,P,-.46,-.15,-.18,.15,11.5,13,SN?'#f4f8fd':'#c9a46a','#8a5a38','#7a4b2e');for(let k=0;k<3;k++){const q=P(-.48,0,3+k*3.5);ln(c,[q[0]-3,q[1]],[q[0]+3,q[1]],Wd,LW*.9)}
  const sl=SN?'#e8eef6':'#c4442e';pf(c,[P(-.18,-.11,12.5),P(-.18,.11,12.5),P(.36,.11,2.2),P(.36,-.11,2.2)],sl);pf(c,[P(.36,-.11,2.2),P(.36,.11,2.2),P(.52,.11,1.6),P(.52,-.11,1.6)],sl);
  for(const b of[-.11,.11]){ln(c,P(-.18,b,14.3),P(.36,b,4),OUT,LW*1.3);ln(c,P(.36,b,4),P(.52,b,3.4),OUT,LW*1.3)}}
 else if(t0==='kletter'){const pts=[[-.35,-.35],[.35,-.35],[.35,.35],[-.35,.35]];for(const[a,b]of pts)post(P(a,b,0),22);for(const z of[7,14,21]){for(let k=0;k<4;k++){const[a,b]=pts[k],[a2,b2]=pts[(k+1)%4];ln(c,P(a,b,z),P(a2,b2,z),OUT,LW*1.8);ln(c,P(a,b,z),P(a2,b2,z),SN&&z===21?'#f4f8fd':'#c9a46a',LW*.9)}}
  for(let k=1;k<4;k++){ln(c,P(-.35+k*.175,-.35,21),P(-.35+k*.175,.35,21),'#c9a46a',LW*.9)}}
 else if(t0==='reck'){const a=P(-.38,0,0),b=P(.38,0,0);post(a,16,'#5a5662');post(b,16,'#5a5662');ln(c,[a[0],a[1]-15],[b[0],b[1]-15],OUT,LW*1.8);ln(c,[a[0],a[1]-15],[b[0],b[1]-15],'#c9ccd6',LW*.9);
  for(const q of[a,b])for(const s of[-1,1])ln(c,[q[0],q[1]-6],[q[0]+s*5,q[1]+2],'#5a5662',LW*.8)}
 else{box(c,P,-.38,-.1,.38,.1,4,5.5,SN?'#f4f8fd':'#a8784e','#8a5a38','#7a4b2e');box(c,P,-.38,.06,.38,.12,5.5,11,null,'#a8784e','#8a5a38');for(const a of[-.32,.32]){ln(c,P(a,0,0),P(a,0,4),OUT,LW*1.6)}}}}
function drawKlo(c,b,cx,cy){const d=DB(b),P=isoP(cx,cy),x=d.w/2-.26,y=-d.h/2+.26,lv=YPL&&YPL.klo!=null&&YPL.h===b.id?YPL.klo:(b.klo||0),SN=SNO();if(typeof kloOf==='function'&&kloOf(b))return;
 if(lv<2){box(c,P,x-.16,y-.16,x+.16,y+.16,0,14,null,lv?'#c9a46a':'#8a5a38',lv?'#b8904e':'#7a4b2e');pf(c,[P(x-.2,y-.2,16),P(x+.2,y-.2,16),P(x+.2,y+.2,13),P(x-.2,y+.2,13)],SN?'#f4f8fd':lv?'#7a2a26':'#5a3a24');const h=P(x,y+.16,9);el(c,h[0],h[1],1.6,1.4,'#2b2238',false)}
 else{box(c,P,x-.18,y-.18,x+.18,y+.18,0,13,null,'#c4442e','#a8342e');pf(c,[P(x-.22,y-.22,15),P(x+.22,y-.22,15),P(x+.22,y+.22,12),P(x-.22,y+.22,12)],SN?'#f4f8fd':'#59607a');const h=P(x,y+.18,8);el(c,h[0],h[1],2,2,'#fbfdff',false)}}
