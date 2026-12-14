function drawBldg(c,type,v,cx,cy,lit,L,t,det,smoke,face,dec,rot){dec=dec||0;rot=rot||0;const P=isoP(cx,cy);c._smk=smoke&&!dec?smoke:null;
 if(type==='dorfplatz'){drawPlaza(c,P,t,lit,L,det);return}
 if(type==='eislauf'){drawRink(c,P,t,lit,L);return}
 if(type==='laterne'){lantern(c,cx,cy,lit,L);return}
 if(type==='koppel'){drawKoppel(c,null,cx,cy,t);return}if(type==='unterstand'){drawShelter(c,null,cx,cy,t);return}if(type==='feld'){drawField(c,null,cx,cy,t);return}
 if(type==='rennbahn'){drawTrack(c,null,cx,cy,t);return}
 if(type==='friedhof'){drawFriedhof(c,null,cx,cy,t);return}
 if(type==='biergarten'){drawBier(c,P,t,lit,L);return}if(type==='steg'){drawSteg(c,null,cx,cy,t);return}if(type==='leuchtturm'){drawLighthouse(c,cx,cy,t,lit,L);return}if(type==='spielplatz'){drawPlay(c,P,t);return}if(type==='hackplatz'){drawHack(c,P,t);return}if(type==='rodelhang'){drawRodel(c,P,t);return}if(type==='stockbahn'){drawStock(c,P,t);return}
 withRot(rot,face==='B',()=>{const P=isoP(cx,cy),fc=rot&1?(face==='R'?'L':'R'):face;const s=specOf(c,type,v,fc,t,lit,L);if(!s)return;if(type==='muehle'||type==='papiermuehle')millSetup(s,c,P,t,rot,face);const post=s.post;if(post)s.post=(QL,QR)=>post(QL,QR,c,P);
 bodyB(c,P,s,lit,L,det,smoke,dec)})}
// 6.00 (Finn): Das Mühlrad sitzt an der Seite zum Wasser, nie direkt vor der Tür. Liegt das Wasser hinten, steht das Rad hinter dem Haus.
function millWaterSide(b){if(!b||b.x==null||typeof DB!=='function')return null;const d=DB(b),W=(X,Y)=>inMap(X,Y)&&(flowAt(X,Y)||TT[ix(X,Y)]===2),n={'+x':0,'-x':0,'+y':0,'-y':0};
 for(let j=0;j<d.h;j++){if(W(b.x+d.w,b.y+j))n['+x']++;if(W(b.x-1,b.y+j))n['-x']++}for(let i=0;i<d.w;i++){if(W(b.x+i,b.y+d.h))n['+y']++;if(W(b.x+i,b.y-1))n['-y']++}return n}
function millSetup(s,c,P,t,rot,face){const odd=rot&1,toW=l=>({'+a':odd?'+y':'+x','-a':odd?'-y':'-x','+b':odd?'+x':'+y','-b':odd?'-x':'-y'})[l],door=face==='B'?'-b':'+b';
 const n=millWaterSide(HSNOW);let side='+a';if(n){const L=['+a','-a','+b','-b'].filter(l=>n[toW(l)]>0).sort((x,y)=>n[toW(y)]-n[toW(x)]||(x===door)-(y===door)||(x[0]==='+'?-1:1)-(y[0]==='+'?-1:1));if(L.length){side=L.find(l=>l!==door)||L[0]}}
 const[x0,y0,x1,y1]=s.f,my=(y0+y1)/2,onDoor=side===door;let A,B,pl,bx;
 if(side==='+a'){A=x1+.21;B=my;pl='a';bx=[x1,my-.1,x1+.15,my+.1]}else if(side==='-a'){A=x0-.21;B=my;pl='a';bx=[x0-.15,my-.1,x0,my+.1]}
 else{const ax=onDoor?x0+.3:(x0+x1)/2;A=ax;pl='b';if(side==='+b'){B=y1+.21;bx=[ax-.1,y1,ax+.1,y1+.15]}else{B=y0-.21;bx=[ax-.1,y0-.15,ax+.1,y0]}}
 // Tür auf derselben Seite: Rad ans eine Ende, Tür ans andere
 if(onDoor&&side==='+b'&&s.dl)s.dl=[x1-.42,x1-.14,s.dl[2]];
 const draw=()=>{box(c,P,bx[0],bx[1],bx[2],bx[3],8,26,null,'#7a4b2e','#5b3a26');millwheel(c,P,A,B,18,15,t,pl);const w=P(A,B,2);c.fillStyle='rgba(120,180,230,.55)';c.beginPath();c.ellipse(w[0],w[1]+4,12,4,0,0,6.283);c.fill()};
 if(side[0]==='-'){const pr=s.pre;s.pre=()=>{if(pr)pr();draw()}}else{const po=s.post;s.post=(QL,QR,c2,P2)=>{if(po)po(QL,QR,c2,P2);draw()}}}
function withRot(rot,nod,fn){rot=rot||0;if(!rot&&!nod)return fn();const m=MIRV,nd=NODOOR,bk=BACK;if(rot&1)MIRV=-MIRV;if(nod){NODOOR=true;BACK=true}try{return fn()}finally{MIRV=m;NODOOR=nd;BACK=bk}}
function drawPlaza(c,P,t,lit,L,det){const SN=SNO();
 const TE=typeof tempActive==='function'&&tempActive();if(TE){const pz=typeof plazaB==='function'&&plazaB(),q=pz&&typeof plazaLayout==='function'?plazaLayout(pz).pos.get('temp'):null;if(TE.id==='eisbahn'){const k=pz&&typeof plazaBox==='function'&&plazaBox(pz).big?1.15:1;tempDraw(c,k>1?(x,y,z)=>P(x*k,y*k,z):P,t,lit,L,k>1?'eisbahnG':TE.id)}else if(q){const home=TE.id==='zirkus'?[-1,-1]:TE.id==='kasperle'?[1,-1]:[-1,0],m=TE.id==='kegeln'&&q[0]>0?-1:1,dx=TE.id==='kegeln'?0:q[0]-home[0],dy=TE.id==='kegeln'?0:q[1]-home[1];tempDraw(c,(x,y,z)=>P(x*m+dx,y+dy,z),t,lit,L,TE.id)}}
 cyl(c,...P(0,0,0),11,9,'#9a94a0',SN?'#5a7aa8':'#4f8fc4');el(c,...P(0,0,9),8,4,SN?'#f6f9fe':'#6aa6d6',false);for(const a of[-.22,.22]){const p=P(a,a*-1,9);ln(c,p,[p[0],p[1]-20],OUT,LW*2.2);ln(c,p,[p[0],p[1]-20],'#8a5236',LW)}
 const r=P(0,0,30);c.beginPath();c.moveTo(r[0]-16,r[1]+4);c.lineTo(r[0],r[1]-8);c.lineTo(r[0]+16,r[1]+4);c.closePath();c.fillStyle='#8a5236';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();if(SN){c.beginPath();c.moveTo(r[0]-14,r[1]+2);c.lineTo(r[0],r[1]-9);c.lineTo(r[0]+14,r[1]+2);c.lineTo(r[0],r[1]-4);c.closePath();c.fillStyle='#f6f9fe';c.fill()}}
function drawRink(c,P,t,lit,L){const SN=SNO();pf(c,[P(-1.45,-1.45,0),P(1.45,-1.45,0),P(1.45,1.45,0),P(-1.45,1.45,0)],GRASS[SEA][0],false);c.beginPath();const ce=P(0,0,0);c.ellipse(ce[0],ce[1],78,38,0,0,6.283);c.fillStyle=SN?'#bfe2f5':'#5a8cbd';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=LW;if(!SN){c.strokeStyle='rgba(255,255,255,.35)';const o=(t*8)%20;for(let i=0;i<4;i++){c.beginPath();c.ellipse(ce[0]-20+i*14,ce[1]-8+i*5+o*.2,10,3,0,0,3.14);c.stroke()}}else for(let i=0;i<5;i++){c.beginPath();c.ellipse(ce[0]+(i-2)*8,ce[1],30+i*7,14+i*3,0,.3,2.2);c.stroke()}
 for(let k=0;k<6;k++){const a=k/6*6.283,p=[ce[0]+Math.cos(a)*86,ce[1]+Math.sin(a)*42];lantern(c,p[0],p[1],lit,L)}}
function lantern(c,x,y,lit,L){el(c,x+2,y+1,4,1.6,'rgba(70,95,150,.2)',false);ln(c,[x,y],[x,y-24],OUT,LW*2.8);ln(c,[x,y],[x,y-24],'#5a3424',LW*1.2);
 pf(c,[[x-3.5,y-24],[x+3.5,y-24],[x+3,y-32],[x-3,y-32]],lit>.05?'#ffe08a':'#e8dcb0');pf(c,[[x-4.5,y-32],[x+4.5,y-32],[x,y-37]],'#3a3040');el(c,x,y-37,2.4,1,'#fbfdff',false);if(L&&lit>.05)L.push([x,y-28,75,lit])}

// Natur
// Eiche: kräftiger Stamm, breite runde Krone. Im Winter kahle Äste mit Schnee, im Herbst braun-orange.
function drawOak(c,x,y,s,v,det){el(c,x+7*s,y+2*s,19*s,7*s,'rgba(70,95,150,.18)',false);c.lineCap='round';
 const tr=(a,b,w)=>{ln(c,a,b,OUT,w+LW*1.6);ln(c,a,b,'#6b4a34',w)};tr([x,y],[x,y-20*s],5.2*s);
 const br=[[0,-20,-12,-31],[0,-20,11,-32],[0,-22,-3,-38],[0,-21,6,-36]];for(const[a,b,cx,cy]of br)tr([x+a*s,y+b*s],[x+cx*s,y+cy*s],2.2*s);
 if(SEA===0){c.lineWidth=LW;for(const[a,b,cx,cy]of br){ln(c,[x+cx*s,y+cy*s],[x+(cx*1.35)*s,y+(cy-5)*s],'#5a4030',1*s+.4);ln(c,[x+cx*.8*s,y+cy*.85*s],[x+(cx*.8+(cx>0?5:-5))*s,y+(cy*.85-3)*s],'#5a4030',.8*s+.4);ln(c,[x+cx*s,y+cy*s],[x+(cx*.85)*s,y+(cy-7)*s],'#5a4030',.8*s+.4);if(SNO())el(c,x+cx*s,y+(cy-.8)*s,3.4*s,1.4*s,'#f6f9fe',false)}
  if(SNO())el(c,x,y-20.5*s,3*s,1.2*s,'#f6f9fe',false);return}
 const K=[[],['#b5d67e','#93c063','#7aaa50'],['#5f9a44','#4c8638','#3c7230'],['#d7892f','#b8692a','#9a5a2a']][SEA],k=SEA===3&&v>.6?['#c9a24a','#a8823a','#8a6a30']:K;
 for(const[ox,oy,r,j]of[[-10,-30,9,2],[10,-31,9,2],[0,-28,10,1],[-6,-39,10,1],[7,-40,10,0],[0,-46,9,0]]){el(c,x+ox*s,y+oy*s,r*s,r*.82*s,k[j])}
 if(det&&SEA===3)for(let i=0;i<4;i++)el(c,x+(-8+i*5)*s,y+(1+(i%2))*s,1.6*s,.8*s,'#b8692a',false)}
function drawTree(c,x,y,s,v,det){el(c,x+7*s,y+2*s,17*s,6.5*s,'rgba(70,95,150,.18)',false);
 pf(c,[[x-2.6*s,y+1],[x+2.6*s,y+1],[x+2.6*s,y-9*s],[x-2.6*s,y-9*s]],'#6b4630');
 const SN=SNO(),gl=SN?(v>.7?'#3a7a5c':'#33705a'):(v>.7?'#4a8a5c':'#3f7f58'),gd=SN?(v>.7?'#245a45':'#1f4f3f'):(v>.7?'#2e6644':'#285c40');
 for(let i=0;i<3;i++){const w=(20-i*4.8)*s,b=y-6*s-i*10.5*s,h=(19-i*1.2)*s,tp=b-h;
  c.beginPath();c.moveTo(x,tp);c.quadraticCurveTo(x-w*.45,b-h*.45,x-w,b);c.quadraticCurveTo(x,b+5*s,x+w,b);c.quadraticCurveTo(x+w*.45,b-h*.45,x,tp);c.closePath();c.fillStyle=gd;c.fill();
  c.beginPath();c.moveTo(x,tp);c.quadraticCurveTo(x-w*.45,b-h*.45,x-w,b);c.quadraticCurveTo(x-w*.5,b+3.5*s,x+w*.05,b+4*s);c.closePath();c.fillStyle=gl;c.fill();
  c.beginPath();c.moveTo(x,tp);c.quadraticCurveTo(x-w*.45,b-h*.45,x-w,b);c.quadraticCurveTo(x,b+5*s,x+w,b);c.quadraticCurveTo(x+w*.45,b-h*.45,x,tp);c.closePath();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
  if(!SN)continue;c.beginPath();c.moveTo(x,tp-1.2*s);c.quadraticCurveTo(x-w*.32,tp+h*.25,x-w*.46,tp+h*.48);c.quadraticCurveTo(x-w*.25,tp+h*.36,x-w*.08,tp+h*.52);c.quadraticCurveTo(x+w*.12,tp+h*.38,x+w*.3,tp+h*.5);c.quadraticCurveTo(x+w*.4,tp+h*.32,x,tp-1.2*s);
  c.fillStyle='#f6f9fe';c.fill();c.lineWidth=LW*.8;c.stroke();
  if(det){c.beginPath();c.moveTo(x-w,b);c.quadraticCurveTo(x-w*.75,b-4.5*s,x-w*.48,b+.5*s);c.quadraticCurveTo(x-w*.3,b-3*s,x-w*.08,b+2.4*s);c.lineTo(x-w*.4,b+3*s);c.closePath();c.fillStyle='#eef4fc';c.fill();c.lineWidth=LW*.6;c.stroke()}}}
function treeLo(c,x,y,s,v,birch){if(birch){c.fillStyle='#efe8dc';c.fillRect(x-1.6*s,y-30*s,3.2*s,30*s);c.fillStyle='rgba(120,90,70,.55)';c.beginPath();c.ellipse(x,y-28*s,11*s,14*s,0,0,6.283);c.fill();return}
 c.fillStyle=v>.7?'#2c6650':'#255c48';c.beginPath();c.moveTo(x,y-46*s);c.lineTo(x-17*s,y-4*s);c.lineTo(x+17*s,y-4*s);c.closePath();c.fill();c.fillStyle='#f6f9fe';c.beginPath();c.moveTo(x,y-47*s);c.lineTo(x-8*s,y-28*s);c.lineTo(x+8*s,y-28*s);c.closePath();c.fill()}
function drawBirch(c,x,y,s,v,det){el(c,x+5*s,y+2*s,12*s,5*s,'rgba(70,95,150,.16)',false);
 c.lineCap='round';const tr=(a,b,w)=>{ln(c,a,b,OUT,w+LW*1.6);ln(c,a,b,'#f2ece0',w)};
 tr([x,y],[x,y-34*s],3.6*s);if(det){c.fillStyle=OUT;for(let k=0;k<5;k++)c.fillRect(x-1.6*s+(k%2)*1.2*s,y-(6+k*6)*s,2*s,1*s)}
 const br=[[-1,18,-12,28],[1,22,11,31],[-1,26,-9,37],[1,30,7,40],[0,33,-2,44]];c.lineWidth=LW;
 for(const[dir,z0,dx,z1]of br){const a=[x,y-z0*s],b=[x+dx*s,y-z1*s];ln(c,a,b,'#5a4a4a',1.4*s+.5);ln(c,b,[b[0]+dir*4*s,b[1]-5*s],'#5a4a4a',.8*s+.4);if(SNO())el(c,b[0],b[1]-.5,3*s,1.3*s,'#f6f9fe',false)}
 if(SEA===0){c.fillStyle='rgba(150,110,90,.25)';c.beginPath();c.ellipse(x,y-34*s,13*s,11*s,0,0,6.283);c.fill()}
 else{const cols=[[],['#a8d27a','#8cc060'],['#6aa84a','#55923a'],['#e8a83a','#d9792a']][SEA],k=SEA===3&&v>.6?['#d9c23a','#c9a22a']:cols;for(const[ox,oy,r]of[[-7,-36,9],[6,-38,9],[0,-45,10],[-3,-30,8],[7,-29,7]]){el(c,x+ox*s,y+oy*s,r*s,r*.85*s,k[(ox>0)|0])}}
 c.lineCap='butt'}
function drawRock(c,x,y,v){const s=.7+v*.4;el(c,x+5,y+3,15*s,5*s,'rgba(70,95,150,.16)',false);
 pf(c,[[x-14*s,y],[x-11*s,y-10*s],[x-2*s,y-16*s],[x+9*s,y-12*s],[x+14*s,y-2*s],[x+4*s,y+4*s],[x-8*s,y+3*s]],'#8b94a6');
 pf(c,[[x-2*s,y-16*s],[x+9*s,y-12*s],[x+14*s,y-2*s],[x+4*s,y+4*s],[x+1*s,y-7*s]],'#687184');
 if(SNO())pf(c,[[x-11*s,y-10*s],[x-2*s,y-16*s],[x+9*s,y-12*s],[x+5*s,y-9*s],[x-2*s,y-11*s],[x-8*s,y-7*s]],'#f3f7fc')}
function drawMount(c,x,y,e,v,det){
 if(e===1){const r=HW*(1.05+v*.2),hh=16+v*12;el(c,x+6,y+4,r,r*.5,'rgba(70,95,150,.18)',false);c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x-r*.6,y-hh*1.2,x,y-hh);c.quadraticCurveTo(x+r*.6,y-hh*1.2,x+r,y);c.quadraticCurveTo(x,y+r*.35,x-r,y);c.closePath();c.fillStyle=SNO()?'#eef3fa':GRASS[SEA][1];c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
  c.fillStyle='rgba(150,170,205,.45)';c.beginPath();c.moveTo(x+r*.15,y-hh*.98);c.quadraticCurveTo(x+r*.6,y-hh*1.1,x+r,y);c.quadraticCurveTo(x+r*.5,y+r*.22,x+r*.1,y+r*.2);c.quadraticCurveTo(x+r*.35,y-hh*.4,x+r*.15,y-hh*.98);c.fill();
  if(v>.88)drawRock(c,x-6,y+2,v*.6);return}
 const h=(e===2?58:96)+v*30,w=HW*(1.25+v*.25),d=HH*(1.2+v*.2),ax=x+(v-.5)*14,ay=y-h;
 el(c,x+10,y+6,w*1.05,d*.9,'rgba(60,80,130,.2)',false);
 const Lp=[x-w,y],F=[x,y+d],Rp=[x+w,y],Ap=[ax,ay];
 pf(c,[Lp,F,Ap],'#8d93a6');pf(c,[F,Rp,Ap],'#646a80');
 if(det){for(let k=1;k<4;k++){const t=k/4;ln(c,lerp(Ap,lerp(Lp,F,t*.9+.05),.55),lerp(Ap,lerp(Lp,F,t*.9+.05),.95),'rgba(30,30,50,.22)',LW*.9)}}
 const sl=SNO()?(e===2?.42:.55):(e===2?.2:.32),jag=(a,b,n,o)=>{const pts=[];for(let i=0;i<=n;i++){const p=lerp(lerp(Ap,a,sl),lerp(Ap,b,sl),i/n);pts.push([p[0],p[1]+(i%2?o:0)])}return pts};
 c.beginPath();c.moveTo(Ap[0],Ap[1]);for(const p of jag(Lp,F,4,7))c.lineTo(p[0],p[1]);c.closePath();c.fillStyle='#f6f9fe';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 c.beginPath();c.moveTo(Ap[0],Ap[1]);for(const p of jag(F,Rp,4,6))c.lineTo(p[0],p[1]);c.closePath();c.fillStyle='#cfdaea';c.fill();c.stroke();
 pf(c,[Lp,F,Rp,Ap],null)}
// Fahrzeuge & Tiere
// 6.16 (Finn): schöneres Pferd. Gewölbter Hals mit Mähne, langer Kopf, schlanke Beine mit Hufen, wehender Schweif. Nach rechts schauend, Ursprung am Boden.
const HCOAT=[['#8a5a36','#2e1e16'],['#a8643a','#6a3418'],['#4a3a32','#1e1614'],['#d6cfc4','#8a847a'],['#c49a62','#f0e6d0']],HCC={};
function hcoat(k){const v=HCOAT[k%HCOAT.length];return HCC[k%HCOAT.length]||(HCC[k%HCOAT.length]=[v[0],v[1],mix(v[0],'#1a1420',.32),mix(v[0],'#1a1420',.18)])}
function horseBody(c,k,t,mv,graze,saddle){const[col,mane,far,shd]=hcoat(k),run=mv?Math.sin(t*10):0,sock=k%3===1,sw=Math.sin(t*2.1+k)*1.2;
 c.lineCap='round';c.lineJoin='round';
 const leg=(x0,y0,kx,ky,x1,lc,ft)=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(kx,ky);c.lineTo(x1,0);c.strokeStyle=OUT;c.lineWidth=3.6;c.stroke();c.strokeStyle=lc;c.lineWidth=2.1;c.stroke();if(ft){c.beginPath();c.moveTo(kx+(x1-kx)*.45,ky+(0-ky)*.45);c.lineTo(x1,-.6);c.strokeStyle='#f4efe6';c.lineWidth=2.1;c.stroke()}c.fillStyle=OUT;c.fillRect(x1-1.7,-1.3,3.4,1.6)};
 // ferne Beine
 leg(7,-8,7.5-run*1.5,-4,7.5-run*2.6,far,0);leg(-7,-9,-9.2+run*1.5,-4.5,-7.8+run*2.6,far,0);
 // Schweif
 c.beginPath();c.moveTo(-11,-15);c.bezierCurveTo(-15.5,-14+sw*.3,-15.5+sw,-9,-13.5+sw*1.4,-4.5);c.strokeStyle=OUT;c.lineWidth=4.6;c.stroke();c.strokeStyle=mane;c.lineWidth=3;c.stroke();
 // Rumpf
 c.beginPath();c.moveTo(6,-17.2);c.quadraticCurveTo(0,-15.6,-7,-17);c.bezierCurveTo(-11.5,-17.6,-13.4,-13.6,-11.6,-10.2);c.quadraticCurveTo(-10.4,-7.4,-6.5,-6.8);c.quadraticCurveTo(0,-5.4,5.5,-6.8);c.bezierCurveTo(9.5,-7.2,11.8,-9.6,11.2,-13);c.quadraticCurveTo(10,-16.6,6,-17.2);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
 c.beginPath();c.ellipse(-1,-8.4,7,1.6,0,0,6.283);c.fillStyle=shd;c.fill();
 if(saddle){c.beginPath();c.moveTo(-4.5,-16.6);c.quadraticCurveTo(0,-15.4,3.5,-16.6);c.lineTo(3,-11);c.quadraticCurveTo(-.5,-10,-4,-11);c.closePath();c.fillStyle='#7a3a2a';c.fill();c.strokeStyle=OUT;c.lineWidth=1;c.stroke()}
 // nahe Beine
 leg(9,-8,9.4+run*1.5,-4,9.2+run*2.6,col,sock);leg(-6.5,-9.5,-8.6-run*1.5,-4.5,-7-run*2.6,col,sock);
 // Hals und Kopf (beim Grasen gesenkt)
 if(graze>.5){c.beginPath();c.moveTo(4.2,-15.5);c.quadraticCurveTo(11.5,-15.6,15.6,-7.6);c.lineTo(17.2,-4.6);c.quadraticCurveTo(13.2,-8.6,11.6,-11.2);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
  c.beginPath();c.moveTo(15.4,-8.4);c.lineTo(12.6,-10);c.lineTo(15.8,-10);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1;c.stroke();
  c.beginPath();c.moveTo(14.4,-8);c.quadraticCurveTo(16.8,-9.6,18,-7.4);c.lineTo(19.6,-1.8);c.quadraticCurveTo(19.4,-.2,17.6,-.3);c.lineTo(16.2,-1);c.quadraticCurveTo(15,-3,14.8,-5);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
  c.beginPath();c.ellipse(18.2,-1.4,1.6,1.2,0,0,6.283);c.fillStyle=far;c.fill();
  if(k%4===2){c.beginPath();c.moveTo(17,-7.6);c.lineTo(18.4,-2.6);c.strokeStyle='#f4efe6';c.lineWidth=1.2;c.stroke()}
  c.fillStyle=OUT;c.beginPath();c.arc(16.4,-6,.7,0,6.283);c.fill();
  c.beginPath();c.moveTo(4.6,-16.4);c.quadraticCurveTo(11,-15.8,14.6,-8.8);c.strokeStyle=OUT;c.lineWidth=3.6;c.stroke();c.strokeStyle=mane;c.lineWidth=2.2;c.stroke();return}
 c.beginPath();c.moveTo(4.2,-15.5);c.quadraticCurveTo(6.5,-23.5,11.6,-26.4);c.lineTo(15.4,-23.6);c.quadraticCurveTo(12.6,-18,11.6,-11.2);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
 c.beginPath();c.moveTo(11.4,-27);c.lineTo(12.4,-30.4);c.lineTo(13.8,-26.6);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1;c.stroke();
 c.beginPath();c.moveTo(11,-26.6);c.quadraticCurveTo(14.2,-28,16.2,-25.6);c.lineTo(20.4,-20.6);c.quadraticCurveTo(21.2,-18.4,19,-17.8);c.lineTo(16.6,-18);c.quadraticCurveTo(14.2,-19.4,13.4,-21.8);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
 c.beginPath();c.ellipse(19.2,-19,1.9,1.3,.7,0,6.283);c.fillStyle=far;c.fill();
 if(k%4===2){c.beginPath();c.moveTo(15.4,-25);c.lineTo(19.2,-20.4);c.strokeStyle='#f4efe6';c.lineWidth=1.3;c.stroke()}
 c.fillStyle=OUT;c.beginPath();c.arc(14.6,-24.2,.75,0,6.283);c.fill();
 c.beginPath();c.moveTo(11.4,-26.8);c.quadraticCurveTo(7,-24,4.6,-16.4);c.strokeStyle=OUT;c.lineWidth=3.6;c.stroke();c.strokeStyle=mane;c.lineWidth=2.2;c.stroke();
 c.beginPath();c.moveTo(12.6,-26.4);c.lineTo(14.6,-25.4);c.strokeStyle=mane;c.lineWidth=1.6;c.stroke();
 if(saddle){c.beginPath();c.moveTo(13.6,-21.6);c.lineTo(17.8,-21.8);c.moveTo(13.6,-21.6);c.lineTo(9,-16);c.strokeStyle='#3a2418';c.lineWidth=.8;c.stroke()}
}
function hk(s){let h=0;for(let i=0;i<s.length;i++)h=h*31+s.charCodeAt(i)|0;return Math.abs(h)}
// 6.17 (Finn): Pferdewagen in Seitenansicht wie das Pferd: Leiterwagen mit Säcken, zwei Deichseln, Kummet, Räder drehen sich. drv: Kutscher auf dem Bock.
function cartSide(c,t,mv){const sp=mv?t*5:0;c.lineCap='round';c.lineJoin='round';
 const wheel=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,6.283);c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.4;c.stroke();c.beginPath();for(let i=0;i<4;i++){const an=sp+i*.785;c.moveTo(x+Math.cos(an)*r*.8,y+Math.sin(an)*r*.8);c.lineTo(x-Math.cos(an)*r*.8,y-Math.sin(an)*r*.8)}c.strokeStyle=OUT;c.lineWidth=.8;c.stroke();c.beginPath();c.arc(x,y,1.3,0,6.283);c.fillStyle='#e8b84a';c.fill()};
 // ferne Deichsel und fernes Rad
 c.beginPath();c.moveTo(-19,-12.5);c.lineTo(8,-14.5);c.strokeStyle=OUT;c.lineWidth=2.2;c.stroke();c.strokeStyle='#5a3a26';c.lineWidth=1;c.stroke();
 wheel(-27.5,-8,5.4,'#4a3226');
 // Ladefläche (Innenseite) mit Säcken
 c.beginPath();c.moveTo(-42,-15.5);c.lineTo(-19,-15.5);c.lineTo(-16.5,-18.5);c.lineTo(-39.5,-18.5);c.closePath();c.fillStyle='#5a2a22';c.fill();c.strokeStyle=OUT;c.lineWidth=1.2;c.stroke();
 for(const[sx,sy,r]of[[-36,-18.5,3.6],[-30.5,-19,3.8],[-25,-18.2,3.4]]){c.beginPath();c.ellipse(sx,sy,r,r*.78,0,0,6.283);c.fillStyle='#e2d3b2';c.fill();c.strokeStyle=OUT;c.lineWidth=1;c.stroke();c.beginPath();c.moveTo(sx-r*.3,sy-r*.6);c.lineTo(sx+r*.2,sy-r*.75);c.strokeStyle='#b8a47e';c.lineWidth=.8;c.stroke()}
 // Seitenwand mit Brettern
 c.beginPath();c.moveTo(-42,-15.5);c.lineTo(-19,-15.5);c.lineTo(-19.5,-9);c.lineTo(-41.5,-9);c.closePath();c.fillStyle='#9a3a2c';c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
 c.beginPath();c.moveTo(-41.5,-12.3);c.lineTo(-19.3,-12.3);for(const px of[-36,-30.5,-25])c.moveTo(px,-15.3),c.lineTo(px,-9.2);c.strokeStyle='#6e2620';c.lineWidth=.8;c.stroke();
 c.beginPath();c.moveTo(-42,-15.5);c.lineTo(-19,-15.5);c.strokeStyle='#c2563e';c.lineWidth=1.1;c.stroke();
 wheel(-31,-5.6,5.6,'#6a4630')}
