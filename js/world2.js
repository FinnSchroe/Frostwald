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
function drawMount(c,x,y,e,v,det,rk){
 if(e===1){const r=HW*(1.05+v*.2),hh=16+v*12;el(c,x+6,y+4,r,r*.5,'rgba(70,95,150,.18)',false);c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x-r*.6,y-hh*1.2,x,y-hh);c.quadraticCurveTo(x+r*.6,y-hh*1.2,x+r,y);c.quadraticCurveTo(x,y+r*.35,x-r,y);c.closePath();c.fillStyle=SNO()?'#eef3fa':GRASS[SEA][1];c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
  c.fillStyle='rgba(150,170,205,.45)';c.beginPath();c.moveTo(x+r*.15,y-hh*.98);c.quadraticCurveTo(x+r*.6,y-hh*1.1,x+r,y);c.quadraticCurveTo(x+r*.5,y+r*.22,x+r*.1,y+r*.2);c.quadraticCurveTo(x+r*.35,y-hh*.4,x+r*.15,y-hh*.98);c.fill();
  if(rk===undefined?v>.88:rk)drawRock(c,x-6,y+2,v*.6);return}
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
function cartFront(c){// nahe Deichsel, Kummet und Geschirr über dem Pferd
 c.beginPath();c.moveTo(-19,-11);c.lineTo(9.5,-12.6);c.strokeStyle=OUT;c.lineWidth=2.4;c.stroke();c.strokeStyle='#7a5236';c.lineWidth=1.2;c.stroke();
 c.beginPath();c.moveTo(-6,-16.4);c.quadraticCurveTo(-5.4,-11.5,-5.8,-7.4);c.strokeStyle='#3a2418';c.lineWidth=1.2;c.stroke();
 c.save();c.translate(8.4,-15.6);c.rotate(-.55);c.beginPath();c.ellipse(0,0,2.4,4.6,0,0,6.283);c.strokeStyle=OUT;c.lineWidth=3.2;c.stroke();c.strokeStyle='#5a3424';c.lineWidth=2;c.stroke();c.beginPath();c.arc(0,-4.4,.9,0,6.283);c.fillStyle='#e8b84a';c.fill();c.restore()}
// dir: 0 = +x, 1 = +y, 2 = −x, 3 = −y. Im Bild zeigen 0 und 3 nach rechts, 1 und 2 nach links (bis 6.80 waren 1 und 3 vertauscht: Reiter und Wagen gingen rückwärts). P: wer reitet oder fährt
function horse(c,x,y,dir,t,col,cart,drv,P){const fl=(dir===0||dir===3?1:-1)*MIRV;c.save();c.translate(x,y);c.scale(fl,1);
 el(c,cart?-12:0,1,cart?28:14,4,'rgba(50,60,100,.25)',false);
 if(cart){cartSide(c,t,!!t);if(drv){c.restore();person(c,P||{look:{c:col,h:'#2b2238',r:'#3a2a1f',hs:1},sex:'m',kid:false,id:5},x+fl*-24,y-14,1,'ride',t,false,0,!!P);c.save();c.translate(x,y);c.scale(fl,1)}}
 horseBody(c,cart?0:hk(col)%5,t,!!t,0,!cart);
 if(cart){cartFront(c);if(drv){c.beginPath();c.moveTo(-20,-22);c.quadraticCurveTo(-4,-19,13.6,-21.6);c.strokeStyle='#3a2418';c.lineWidth=.7;c.stroke()}}
 if(!cart){c.restore();person(c,P||{look:{c:col,h:'#2b2238',r:'#3a2a1f',hs:1},sex:'m',kid:false,id:3},x+fl*1,y-12,1,'ride',t,false,0,!!P);return}
 c.restore()}
function deer(c,x,y,f,ph,mv,ty){c.save();c.translate(x,y);c.scale(f*MIRV,1);const r=mv?Math.sin(ph):0;
 if(ty==='fuchs'){el(c,0,1,7,2.2,'rgba(50,60,100,.2)',false);for(const[lx,o]of[[-3,r],[-1.5,-r],[3,-r],[4.5,r]])ln(c,[lx,-4],[lx+o,0],'#3a2a22',1.3);el(c,0,-5.5,6.5,2.8,'#d86a2a');el(c,0,-4.2,4,1.2,'#f2e6d2',false);
  c.beginPath();c.moveTo(-6,-6);c.quadraticCurveTo(-12,-6+Math.sin(ph*.5)*1.5,-14,-3);c.lineWidth=4;c.strokeStyle='#d86a2a';c.lineCap='round';c.stroke();el(c,-14,-3,1.8,1.6,'#fbfdff',false);
  el(c,7,-8,3.2,2.6,'#d86a2a');pf(c,[[5.5,-10],[6.2,-13.5],[7.6,-10.2]],'#d86a2a');pf(c,[[7.8,-10.2],[9,-13.2],[9.6,-9.6]],'#d86a2a');pf(c,[[9.5,-8.6],[12.5,-7.4],[9.6,-6.8]],'#f2e6d2');el(c,12.4,-7.4,.7,.6,'#2b2238',false);c.restore();return}
 const big=ty==='hirsch',body=big?'#8a5a34':'#b07c50';if(big)c.scale(1.35,1.35);el(c,0,1,9,3,'rgba(50,60,100,.2)',false);
 for(const[lx,o]of[[-4,r],[-2,-r],[4,-r],[6,r]])ln(c,[lx,-8],[lx+o,0],'#5a3a24',1.4);el(c,1,-10,7,4,body);el(c,-6,-11,1.6,1.4,'#fbfdff',false);
 c.beginPath();c.moveTo(6,-12);c.lineTo(9,-18);c.lineTo(12,-17);c.lineTo(9,-11);c.closePath();c.fillStyle=body;c.fill();c.strokeStyle=OUT;c.lineWidth=.8;c.stroke();el(c,11,-18,2.6,1.6,body);
 if(big){for(const s of[-1,1]){ln(c,[10,-19],[8+s*3,-28],'#e8dcc0',1.3);ln(c,[9+s*1.5,-23],[12+s*1.5,-25],'#e8dcc0',1);ln(c,[8.5+s*2.4,-26],[6+s*2.4,-29],'#e8dcc0',.9);ln(c,[8.8+s*2,-25],[11.5+s*2,-28.5],'#e8dcc0',.9)}}
 else{pf(c,[[9.4,-19.2],[8.6,-22],[10.4,-19.6]],body)}c.restore()}
// 6.00 (Finn): Kinder spielen nicht nur Hüpfen. Mit Spielgerät im Garten oder auf dem Spielplatz damit, mit Spielzeug zu Hause damit, sonst wechselnd anderes.
const PSIT=new Set(['sand','snow','top','train','dollk','swing','seesaw','blocks','roll']),PLAYHINT={v:null},PYMODE={schaukel:'swing',wippe:'seesaw',sandkasten:'sand',rutsche:'climb',kletter:'climb',reck:'climb'},PTOY={G:'horse',B:'dollk',M:'train',H:'stick',E:'shop'};
function playMode(p,t){const id=p.id||1,ch=(L,n)=>L[Math.floor(hsh(id*7+n,Math.floor(t/9+id*.37))*L.length)%L.length],H=PLAYHINT.v;
 if(H){if(H.startsWith('kg:'))return H.slice(3);if(H.startsWith('toy:')){const m=PTOY[H.slice(4)];if(m)return ch([m,m,m,'doll','top'],1)}return ch(['top','doll','hop','ball','dollk'],2)}
 const a=typeof A!=='undefined'&&A.get(p.id),ag=p.kid&&typeof ageOf==='function'?ageOf(p):7,snow=typeof SNO==='function'&&SNO()>.3;
 if(a){const X=Math.floor(a.x),Y=Math.floor(a.y);if(typeof yardAt==='function'&&inMap(X,Y)){const e=yardAt(ix(X,Y));const ty=e&&(e.y?e.y.t:e.t);if(ty&&PYMODE[ty])return PYMODE[ty]}
  const k=String(a.key||'');if(/^pl\d/.test(k))return['swing','seesaw','sand','climb','ball','hop','spin'][Math.floor(hsh(id,Math.floor(a.x*2)*31+Math.floor(a.y*2))*7)%7]}
 const L=['hop','ball','hoop','spin','top','stick'];if(snow)L.push('throw','snow','throw');if(ag<5)L.push('doll','doll');return ch(L,3)}
function playDraw(c,M,T,arm,p){const W='#fbfdff';
 if(M==='throw'){const f=(T%2.4)/2.4;if(f<.5){const b=f/.5;arm([4,-16],[8-b*6,-20-b*4]);el(c,8-b*6,-22-b*4,1.8,1.8,W)}else{const b=(f-.5)/.5;arm([4,-16],[9,-19]);el(c,9+b*26,-22-Math.sin(b*Math.PI)*9+b*6,1.8,1.8,W)}arm([-4,-16],[-7,-19]);return}
 if(M==='ball'){const by=-Math.abs(Math.sin(T*3.5))*11;arm([4,-16],[7,-10+by*.35]);arm([-4,-16],[-5,-10]);el(c,8,-1.4+by,2.4,2.4,'#c4442e');ln(c,[6,-1.4+by],[10,-1.4+by],W,.8);return}
 if(M==='hoop'){const r=Math.abs(Math.cos(T*2))*2.2+1.2;arm([4,-16],[7,-11]);arm([-4,-16],[-5,-10]);c.strokeStyle=OUT;c.lineWidth=2.2;c.beginPath();c.ellipse(11,-6,r,6,0,0,6.283);c.stroke();c.strokeStyle='#b07a4e';c.lineWidth=1.1;c.stroke();ln(c,[7,-11],[10.5,-7],'#7a4b2e',1);return}
 if(M==='spin'){const a=Math.sin(T*5)*1.5;arm([4,-16],[11,-17+a]);arm([-4,-16],[-11,-17-a]);return}
 if(M==='snow'){const g=1.8+(T%10)/10*2.4,d=Math.sin(T*3);arm([4,-16],[5,-6+d]);arm([-4,-16],[1,-6-d]);el(c,5,-3,g+.6,g,W);return}
 if(M==='top'){arm([4,-16],[6,-6]);arm([-4,-16],[-3,-9]);const w=Math.sin(T*9)*.5;c.save();c.translate(9,-1);c.rotate(w*.15);pf(c,[[-2.4,-3.5],[2.4,-3.5],[0,1.2]],['#c4442e','#3a6aa8','#e8c25a'][Math.floor(T*12)%3]);ln(c,[0,-3.5],[0,-5.5],'#7a4b2e',1);c.restore();return}
 if(M==='doll'||M==='dollk'){c.save();c.rotate(Math.sin(T*1.6)*.06);arm([4,-16],[2,-12]);arm([-4,-16],[-2,-12]);el(c,0,-11.6,2.2,3,'#c4442e');el(c,0,-15.4,1.6,1.6,'#f2c9a5');c.restore();return}
 if(M==='swing'){arm([4,-16],[4,-23]);arm([-4,-16],[-4,-23]);ln(c,[4,-23],[4,-38],'#7a6a5a',.8);ln(c,[-4,-23],[-4,-38],'#7a6a5a',.8);return}
 if(M==='seesaw'){arm([4,-16],[3,-11]);arm([-4,-16],[-3,-11]);return}
 if(M==='sand'){const d=Math.sin(T*3)*2;arm([4,-16],[7,-6+d]);arm([-4,-16],[-4,-9]);ln(c,[7,-6+d],[10,-2+d],'#7a4b2e',1);pf(c,[[9,-2.5+d],[12,-1.5+d],[11,.5+d],[8.5,-.5+d]],'#9aa0ad');cyl(c,-8,-1,2,3,'#c4442e','#e8d8b8');return}
 if(M==='climb'){arm([4,-16],[6,-34]);arm([-4,-16],[-6,-34]);ln(c,[-11,-34.5],[11,-34.5],OUT,2.4);ln(c,[-11,-34.5],[11,-34.5],'#9a7a5a',1.2);return}
 if(M==='train'){const o=Math.sin(T*1.2)*4;arm([4,-16],[6+o,-5]);arm([-4,-16],[-2,-9]);for(let k=0;k<2;k++){const x=8+o+k*4.6;pf(c,[[x-2,-3.8],[x+2,-3.8],[x+2,-.8],[x-2,-.8]],k?'#3a6aa8':'#c4442e');el(c,x-1.2,-.6,.9,.9,'#2b2238',false);el(c,x+1.2,-.6,.9,.9,'#2b2238',false)}ln(c,[8+o,-3.8],[8+o,-5.6],'#2b2238',1.2);return}
 if(M==='horse'){const o=Math.sin(T*1.4)*2.5;arm([4,-16],[7,-10]);arm([-4,-16],[-5,-10]);ln(c,[7,-10],[12+o,-6],'#7a6a5a',.6);el(c,13+o,-5,3,1.8,'#b07a4e');el(c,15.6+o,-7.4,1.4,1.2,'#b07a4e');pf(c,[[10+o,-2],[16+o,-2],[16+o,-1],[10+o,-1]],'#8a5a36');el(c,11+o,-.6,.9,.9,'#2b2238',false);el(c,15+o,-.6,.9,.9,'#2b2238',false);return}
 if(M==='stick'){arm([4,-16],[3,-15]);arm([-4,-16],[1,-12]);ln(c,[-4,0],[5,-21],'#7a4b2e',1.3);el(c,6.5,-22,2.6,1.7,'#b07a4e');el(c,8.4,-21.4,1.3,1,'#b07a4e');ln(c,[5.2,-23.4],[4.2,-21],'#5a3424',1);return}
 if(M==='shop'){const d=Math.max(0,Math.sin(T*2))*3;arm([4,-16],[7,-13-d]);el(c,7.6,-14.6-d,1.4,1.4,'#e8a84a');arm([-4,-16],[-6,-10]);ln(c,[-8.5,-12],[-3.5,-12],'#7a4b2e',1);pf(c,[[-8.5,-12],[-3.5,-12],[-4.2,-8.6],[-7.8,-8.6]],'#c9a06a');return}
 if(M==='blocks'){const d=Math.max(0,Math.sin(T*2.2))*4;arm([4,-16],[6,-6-d]);pf(c,[[4.6,-7.6-d],[7.4,-7.6-d],[7.4,-4.8-d],[4.6,-4.8-d]],['#d9473e','#3f6596','#e8b84a','#5f9f46'][Math.floor(T/2.85)%4]);arm([-4,-16],[-3,-8]);return}
 if(M==='ring'){arm([4,-16],[10,-12]);arm([-4,-16],[-10,-12]);return}
 if(M==='roll'){arm([4,-16],[5,-6]);arm([-4,-16],[-3,-6]);return}
 arm([4,-16],[7,-22]);arm([-4,-16],[-6,-10]);el(c,8,-24,1.8,1.8,W)}
let FISHW=null;
function person(c,p,x,y,s,anim,t,mv,ph,det){const L0=LW;if(ROBC&&RINV){const q=RINV(x,y),e=ROBC,r=.06,U=RUNIT;if(q[0]-r<e.x0)e.x0=q[0]-r;if(q[0]+r>e.x1)e.x1=q[0]+r;if(q[1]-r<e.y0)e.y0=q[1]-r;if(q[1]+r>e.y1)e.y1=q[1]+r;if(e.z1<1.5)e.z1=1.5;e.pp=1;if(mv)e.mv=1;if(x-U*.35<e.s0)e.s0=x-U*.35;if(x+U*.35>e.s1)e.s1=x+U*.35;if(y-U*1.6<e.t0)e.t0=y-U*1.6;if(y>e.t1)e.t1=y}LW=L0/Math.max(.2,s*(p.kid?.74:1));try{return person0(c,p,x,y,s,anim,t,mv,ph,det)}finally{LW=L0}}
// 6.27: Frisuren (Haarfarbe look.r). Frauen: Dutt, Zöpfe, Knoten mit Scheitel, offenes Haar. Männer: kurz, Seitenscheitel, Locken. Kinder ähnlich.
function hairDraw(c,p,kid,f,lw){const col=p.look.r||'#5a3a26',st=Math.floor(hsh((p.id||1)*5+1,23)*4),dk=mix(col,'#1a1420',.25);c.strokeStyle=OUT;c.lineWidth=lw;c.lineJoin='round';
 const cap=part=>{c.beginPath();c.moveTo(-5.9,-22.6);c.bezierCurveTo(-6.6,-31.2,6.6,-31.2,5.9,-22.6);if(part){c.quadraticCurveTo(4.6,-26.2,0,-27.2);c.quadraticCurveTo(-4.6,-26.2,-5.9,-22.6)}else{c.quadraticCurveTo(3.4,-27.4,-1.2,-26);c.quadraticCurveTo(-4.6,-25.2,-5.9,-22.6)}c.closePath();c.fillStyle=col;c.fill();c.stroke()};
 if(f){if(st===1||kid&&st===3){for(const s of[-1,1])for(let i=0;i<3;i++)el(c,s*(5.7+i*.25),-21.4+i*2.3,1.5,1.4,col);el(c,-6.3,-15.6,1,.8,'#b8433a',false);el(c,6.3,-15.6,1,.8,'#b8433a',false);cap(true)}
  else if(st===3){c.beginPath();c.moveTo(-6,-25);c.quadraticCurveTo(-7.4,-20,-6.4,-15.5);c.lineTo(-3.8,-16.5);c.lineTo(-4.4,-24);c.closePath();c.fillStyle=col;c.fill();c.stroke();c.beginPath();c.moveTo(6,-25);c.quadraticCurveTo(7.4,-20,6.4,-15.5);c.lineTo(3.8,-16.5);c.lineTo(4.4,-24);c.closePath();c.fill();c.stroke();cap(false)}
  else if(st===2){el(c,-5.4,-27.4,2.4,2.2,col);cap(true);ln(c,[0,-30],[0,-27.4],dk,.7)}
  else{el(c,0,-30.8,kid?2:2.7,kid?1.9:2.5,col);cap(false)}}
 else{if(st===2&&!kid){c.beginPath();for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;c.moveTo(Math.cos(a)*5.4+1.6,-25.4+Math.sin(a)*5.2);c.arc(Math.cos(a)*5.4,-25.4+Math.sin(a)*5.2,1.6,0,6.283)}c.fillStyle=col;c.fill();c.stroke();cap(false)}
  else{cap(st===1);if(st===1)ln(c,[-1.6,-30],[-1.2,-27],dk,.7)}}}
function person0(c,p,x,y,s,anim,t,mv,ph,det){// 6.09: sitb/cardsb = von hinten gesehen (am Tisch auf der vorderen Seite, in der Schulbank)
 const BACK=/^(sitb|cardsb)/.test(anim||'');let LDIR=1;if(BACK){LDIR=/x$/.test(anim)?-1:1;if(typeof RMIR!=='undefined'&&RMIR)LDIR=-LDIR;anim='sitback';det=false}
const kid=p.kid,f=p.sex==='f',L=p.look,k=kid?.74:1,warm=COLDV<.15+hsh(p.id||1,3)*.7,CC=warm?(L.cs||(L.cs=mix(L.c,'#fff4dc',.38))):L.c;c.save();c.translate(x,y);c.scale(s*k,s*k);
 if(anim==='swim'){const lw0=LW;el(c,0,0,9,3.4,'rgba(255,255,255,.35)',false);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=lw0*.8;c.beginPath();c.ellipse(0,0,7+Math.sin(t*3+(p.id||0))*1.5,2.6,0,0,6.283);c.stroke();el(c,0,-4,5,5,'#f2c9a5');c.strokeStyle=OUT;c.lineWidth=lw0;c.beginPath();c.arc(0,-4,5,0,6.283);c.stroke();c.beginPath();c.arc(0,-5,5.2,Math.PI,0);c.fillStyle=f?L.r||L.h:L.h==='#efe6d0'?'#7a5a3a':L.h;c.fill();c.stroke();const sw2=Math.sin(t*4+(p.id||0));ln(c,[-5,-1],[-9,-3+sw2*2],OUT,lw0*2.2);ln(c,[5,-1],[9,-3-sw2*2],OUT,lw0*2.2);ln(c,[-5,-1],[-9,-3+sw2*2],'#f2c9a5',lw0*1.1);ln(c,[5,-1],[9,-3-sw2*2],'#f2c9a5',lw0*1.1);c.restore();return}
 const PM=anim==='play'?playMode(p,t):null,PT=t+(p.id||0)*1.37;
 const SIT=anim==='sit'||anim==='pew'||anim==='cards'||anim==='sitback'||anim==='music'||anim==='read'||PM&&PSIT.has(PM);if(SIT)c.translate(0,anim==='pew'?5:anim==='sitback'?-1:1.5);
 if(PM==='swing'){const w=Math.sin(PT*2.2);c.translate(w*5,-Math.abs(w)*2.5)}if(PM==='seesaw')c.translate(0,-(Math.sin(PT*1.8)+1)*3.5);if(PM==='climb')c.translate(0,-7+Math.sin(PT*1.2));if(PM==='spin'&&Math.cos(PT*3)<0)c.scale(-1,1);
 const lw=LW*1.15;if(anim!=='ride')el(c,0,0,6.5,2.5,'rgba(50,60,100,.25)',false);
 let bob=0,sw=0;if(mv){sw=Math.sin(ph);bob=Math.abs(Math.cos(ph))*1.2}
 if(anim==='dance'){bob=Math.abs(Math.sin(t*6+p.id))*3;sw=Math.sin(t*6+p.id)*.8}if(anim==='pairL'||anim==='pairR'){const w=Math.sin(t*2.6);bob=Math.abs(w)*1.3;sw=w*.55;c.rotate((anim==='pairL'?1:-1)*.06*Math.sin(t*1.3))}if(anim==='play'){bob=PM==='hop'?Math.max(0,Math.sin(t*4+p.id))*4:PM==='stick'?Math.max(0,Math.sin(PT*6))*3:PM==='ball'||PM==='hoop'?Math.abs(Math.sin(PT*3))*.8:0;if(PM==='stick'||PM==='hoop'||PM==='horse')sw=Math.sin(PT*6)*.6}if(anim==='skate'){sw=Math.sin(t*3+p.id)*.6}
 c.translate(0,-bob);c.lineCap='round';c.lineJoin='round';
 const leg=(a,b,col)=>{c.strokeStyle=OUT;c.lineWidth=4.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=col;c.lineWidth=2.4;c.stroke()};
 if(anim==='ride'){leg([-2,-8],[-5,-4],'#3a3a4a');leg([2,-8],[5,-4],'#3a3a4a')}
 // 5.99: Sitzen mit angewinkelten Beinen: Knie nach vorn, Unterschenkel nach unten
 else if(anim==='sitback'){// von hinten: Oberschenkel gehen nach vorn unter den Tisch, die Unterschenkel hängen dort herab (der Knick)
  const lc=f&&!kid?'#5a4a5a':'#3a3a4a',d=LDIR;for(const o of[-1.4,1.4]){leg([o,-6.8],[d*4.6+o*.6,-9],lc);leg([d*4.6+o*.6,-9],[d*4.8+o*.6,-1.8],lc);el(c,d*5.5+o*.6,-1.3,2,1.1,'#3a2a22')}}
 else if(SIT&&anim==='pew'){const lc=f&&!kid?'#5a4a5a':'#3a3a4a';if(!f||kid){leg([-2,-8],[-2.6,-6],lc);leg([2,-8],[2.6,-6],lc)}leg([-2.6,-6],[-2.8,-3],lc);leg([2.6,-6],[2.8,-3],lc);el(c,-3,-2.8,2.3,1.4,'#3a2a22');el(c,3,-2.8,2.3,1.4,'#3a2a22')}
 else if(SIT){const lc=f&&!kid?'#5a4a5a':'#3a3a4a';if(!f||kid){leg([-2,-7.5],[-2.9,-4.8],lc);leg([2,-7.5],[2.9,-4.8],lc)}leg([-2.9,-4.8],[-3,-2.2],lc);leg([2.9,-4.8],[3,-2.2],lc);el(c,-3.1,-1.7,2.3,1.3,'#3a2a22');el(c,3.1,-1.7,2.3,1.3,'#3a2a22')}
 else if(!f||kid){leg([-2,-8],[-2+sw*2.4,-.8],'#3a3a4a');leg([2,-8],[2-sw*2.4,-.8],'#3a3a4a');el(c,-2+sw*2.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*2.4,-.6,2.4,1.5,'#3a2a22')}
 else{el(c,-2+sw*1.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*1.4,-.6,2.4,1.5,'#3a2a22')}
 c.beginPath();if(f&&!kid&&SIT){c.moveTo(-7,-5.6);c.quadraticCurveTo(-5,-12,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-12,7,-5.6);c.quadraticCurveTo(0,-3.8,-7,-5.6)}
 else if(f&&!kid){c.moveTo(-7.5+sw*.6,-1.2);c.quadraticCurveTo(-5,-12,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-12,7.5+sw*.6,-1.2);c.quadraticCurveTo(0,.6,-7.5+sw*.6,-1.2)}
 else if(f){c.moveTo(-6.5,-6.5);c.quadraticCurveTo(-5,-15,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-15,6.5,-6.5);c.quadraticCurveTo(0,-4.8,-6.5,-6.5)}
 else{c.moveTo(-5.5,-6);c.lineTo(-5,-18);c.quadraticCurveTo(0,-20.5,5,-18);c.lineTo(5.5,-6);c.quadraticCurveTo(0,-5,-5.5,-6)}
 c.closePath();c.fillStyle=CC;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();
 if(f&&!kid&&!BACK){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(-3.2,-15);c.lineTo(3.2,-15);c.lineTo(4.4,SIT?-6:-4);c.lineTo(-4.4,SIT?-6:-4);c.closePath();c.fill()}
 c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(-4.5,-17);c.quadraticCurveTo(-4,-12,-5,-7);c.lineTo(-3,-7);c.quadraticCurveTo(-2.4,-12,-2.6,-18);c.fill();
 if(det&&!f){el(c,0,-14,.7,.7,OUT,false);el(c,0,-10.5,.7,.7,OUT,false)}
 if(!warm){c.fillStyle=L.h==='#efe6d0'?'#b8433a':L.h;c.beginPath();c.ellipse(0,-18.6,5,1.8,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.stroke()}
 const arm=(a,b)=>{c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=CC;c.lineWidth=2.3;c.stroke();el(c,b[0],b[1],1.5,1.5,'#f2c9a5',false)};
 if(anim==='chop'){const a=-1.9+Math.sin(t*8)*1.2,e=[4+Math.cos(a)*8,-16+Math.sin(a)*8];arm([4,-16],e);arm([-4,-16],[-2,-11]);c.strokeStyle='#7a4b2e';c.lineWidth=1.6;c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7);c.stroke();el(c,e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7,2.4,1.8,'#a4adbb')}
 else if(anim==='peel'){// 6.25: Bäcker schiebt mit dem Brotschieber Laibe in den Ofen
  const s=Math.sin(t*1.6),d=s*3;arm([4,-16],[8+d,-12]);arm([-4,-16],[3+d,-13]);ln(c,[-2+d,-15],[16+d,-7],'#a07a4e',1.3);pf(c,[[14+d,-8.5],[22+d,-5.5],[21+d,-3],[13+d,-6]],'#c49a6a');if(s<.3)el(c,18+d,-7,2.6,1.3,'#c07a32')}
 else if(anim==='shovel'){const s=Math.sin(t*4),d=s*2;arm([4,-16],[7,-9+d]);arm([-4,-16],[2,-13+d]);ln(c,[-1,-18+d],[10,0+d*.4],'#7a4b2e',1.4);pf(c,[[8,-1+d*.4],[14,1+d*.4],[13,4+d*.4],[7,2+d*.4]],'#9aa0ad');if(s>.5){el(c,14,-5-s*5,1.8,1.3,'#f6f9fe',false);el(c,16,-8-s*4,1.2,1,'#f6f9fe',false)}}
 // 6.51 (Finn): Feldarbeit je nach Stand des Felds: hacken, pflügen, säen, mähen, ernten
 else if(anim==='hoe'||anim==='plow'){const s=Math.sin(t*(anim==='plow'?5:4)),up=Math.max(0,s),hx=11,hy=-1+up*-9;arm([4,-16],[6,-12-up*4]);arm([-4,-16],[2,-14-up*4]);ln(c,[-2,-20-up*5],[hx,hy],'#7a4b2e',1.4);pf(c,[[hx-1,hy-.5],[hx+3.5,hy+1],[hx+3,hy+3],[hx-1.5,hy+1.5]],'#8a909c');if(s<-.6){const k=(-s-.6)*2.5;for(let i=0;i<3;i++)el(c,hx+2+i*2.2,1-k*(2+i)*1.4,1.3,1,SNOWV>.5?'#eef3fa':'#7a5a3a',false)}}
 else if(anim==='sow'){const a=Math.sin(t*3),thr=a>.55;arm([-4,-16],[-6,-9]);el(c,-7,-7,4,3,'#c9a46a');ln(c,[-10,-9],[-4,-15],'#8a6a46',.9);arm([4,-16],[7+a*4,-17+Math.abs(a)*-3]);if(thr){const k=(a-.55)*2.2;for(let i=0;i<5;i++)el(c,10+i*2.4+k*4,-14+i*1.6+k*5,.8,.8,'#e8d48a',false)}}
 else if(anim==='scythe'){const a=-.5+Math.sin(t*2.6)*.9,hx=4+Math.cos(a)*9,hy=-12+Math.sin(a)*4;arm([4,-16],[hx,hy]);arm([-4,-16],[hx-6,hy-3]);ln(c,[hx-9,hy-5],[hx+5,hy+8],'#8a6a46',1.3);c.strokeStyle='#b0b6c2';c.lineWidth=1.6;c.beginPath();c.moveTo(hx+5,hy+8);c.quadraticCurveTo(hx+12,hy+8,hx+16,hy+3);c.stroke()}
 else if(anim==='dig'){const s=Math.sin(t*3.4),d=s*2;arm([4,-16],[7,-9+d]);arm([-4,-16],[2,-12+d]);ln(c,[-1,-18+d],[9,-1+d*.4],'#7a4b2e',1.3);pf(c,[[7,-2+d*.4],[11,-1+d*.4],[11,2+d*.4],[7,1+d*.4]],'#8a909c');c.fillStyle='#a8784e';c.strokeStyle=OUT;c.lineWidth=.8;c.beginPath();c.moveTo(-14,-5);c.lineTo(-6,-5);c.lineTo(-7,0);c.lineTo(-13,0);c.closePath();c.fill();c.stroke();for(let i=0;i<3;i++)el(c,-12+i*2.6,-5.6,1.6,1.2,i%2?'#c9b36a':'#b85a6a',false)}
 else if(anim==='fork'){const d=Math.sin(t*3)*1.5;arm([4,-16],[6,-10+d]);arm([-4,-16],[1,-13+d]);ln(c,[-3,-22+d],[10,-2+d],'#7a4b2e',1.4);ln(c,[-3,-22+d],[-5,-26+d],'#9aa0ad',1);ln(c,[-3,-22+d],[-2,-26.5+d],'#9aa0ad',1)}
 else if(anim==='fish'){// 6.23 (Finn): Angel zeigt zum Wasser, der Schwimmer liegt im Wasser (FISHW = Bildschirmversatz zum Wasser, aus render.js)
  const F=FISHW,d=F&&F[0]<0?-1:1,ex=F?F[0]:19,ey=F?F[1]+Math.sin(t*2)*.6:-2+Math.sin(t*2);arm([4*d,-16],[7*d,-12]);arm([-4*d,-16],[3*d,-12]);ln(c,[6*d,-12],[18*d,-26],'#7a4b2e',1.2);c.strokeStyle='rgba(30,30,50,.6)';c.lineWidth=.6;c.beginPath();c.moveTo(18*d,-26);c.quadraticCurveTo(ex+(18*d-ex)*.3,ey-6,ex,ey);c.stroke();
  if(F){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=.7;c.beginPath();c.ellipse(ex,ey+.6,3.2+Math.sin(t*1.5),1.3,0,0,6.283);c.stroke();c.fillStyle='#e04a3a';c.beginPath();c.arc(ex,ey,1.2,0,6.283);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex,ey-.7,.7,0,6.283);c.fill()}}
 else if(anim==='dance'){const a=Math.sin(t*6+p.id);arm([4,-16],[8,-24+a*3]);arm([-4,-16],[-8,-23-a*3])}
 else if(anim==='pairL'||anim==='pairR'){const d=anim==='pairL'?1:-1,a=Math.sin(t*2.6)*.6;arm([4*d,-16],[6.8*d,-16.5+a]);arm([-4*d,-16],[-2.2*d,-12.2]);if(f&&!kid){c.fillStyle=mix(L.c,'#ffffff',.25);c.beginPath();c.moveTo(-5,-4);c.quadraticCurveTo(0,-1.5+a,5,-4);c.lineTo(4,-8);c.lineTo(-4,-8);c.closePath();c.fill()}}
 else if(anim==='play')playDraw(c,PM,PT,arm,p)
 else if(anim==='skate'){arm([4,-16],[10,-15]);arm([-4,-16],[-10,-14])}
 else if(anim==='ride'){arm([4,-16],[8,-12]);arm([-4,-16],[3,-11])}
 else if(anim==='serve'){arm([4,-16],[8,-21]);arm([-4,-16],[-6,-11]);pf(c,[[5,-21.5],[11.5,-21.5],[12,-20.5],[4.5,-20.5]],'#b08a5a');cyl(c,6.8,-22,1.5,3.2,'#e8c25a','#fbf6e6');cyl(c,9.8,-22,1.5,3.2,'#e8c25a','#fbf6e6')}
 else if(anim==='cards'){const a=Math.sin(t*.9+(p.id||0)*2),pl=Math.max(0,Math.sin(t*.7+(p.id||0)*1.7)-.75)*8;arm([4,-16],[6,-13-pl]);arm([-4,-16],[-3,-13]);
  c.save();c.translate(4.5,-14-pl*.5);c.rotate(-.25+a*.05);for(let i=0;i<4;i++){c.save();c.rotate((i-1.5)*.22);c.fillStyle='#fbf6e6';c.strokeStyle=OUT;c.lineWidth=LW*.55;c.beginPath();c.rect(-1.1,-4.2,2.2,3.4);c.fill();c.stroke();c.fillStyle=i%2?'#c4442e':'#2a2a3a';c.fillRect(-.45,-3.6,.9,.9);c.restore()}c.restore()}
 // 6.57 (Finn): Bewohner nutzen die Einrichtung: Musik spielen, lesen, beten
 else if(anim==='music'){const a=Math.sin(t*5+(p.id||0)),b2=Math.sin(t*5+(p.id||0)+1.7);arm([4,-16],[8,-12+a*1.2]);arm([-4,-16],[5,-13+b2*1.2])}
 else if(anim==='read'){arm([4,-16],[3.5,-11]);arm([-4,-16],[-3.5,-11]);const fl=Math.sin(t*.4+(p.id||0))>.97?.8:0;pf(c,[[0,-11.6],[-4.6,-12.6+fl],[-4.4,-9],[0,-8.4]],'#fbf8ee');pf(c,[[0,-11.6],[4.6,-12.6],[4.4,-9],[0,-8.4]],'#f2ead8');ln(c,[-3.6,-11],[-1,-10.5],'rgba(43,34,56,.45)',.5);ln(c,[1,-10.5],[3.6,-11],'rgba(43,34,56,.45)',.5)}
 else if(anim==='pray'){arm([4,-16],[.9,-13.2]);arm([-4,-16],[-.9,-13.2]);el(c,0,-13.6,1.3,1.9,'#f2c9a5',false)}
 else if(anim==='sit'||anim==='pew'){const a=Math.sin(t*1.5+(p.id||0));arm([4,-16],[7,-12+a*.6]);arm([-4,-16],[-6,-12]);if(anim==='sit'&&hsh(p.id||1,8)<.6){cyl(c,7.6,-11+a*.6,1.8,4,'#e8c25a','#fbf6e6')}}
 else if(anim==='work'){const a=Math.sin(t*3.2+(p.id||0)),b2=Math.sin(t*3.2+(p.id||0)+2);arm([4,-16],[7.5,-12.5+a*1.2]);arm([-4,-16],[-3.5,-12.5+b2*1.2])}
 else if(anim==='sack'){arm([4,-15],[5,-11]);arm([-4,-15],[-5,-11]);c.fillStyle='#e8dcc0';c.strokeStyle=OUT;c.lineWidth=LW*.7;c.beginPath();c.moveTo(-5,-6);c.quadraticCurveTo(-6.5,-13,-2,-17);c.lineTo(2,-17);c.quadraticCurveTo(6.5,-13,5,-6);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(-1.6,-17);c.lineTo(-2.4,-19.5);c.lineTo(2.4,-19.5);c.lineTo(1.6,-17);c.fill();c.stroke();c.beginPath();c.moveTo(-2,-17.2);c.lineTo(2,-17.2);c.stroke()}
 else if(anim==='carry'){arm([4,-16],[5,-12]);arm([-4,-16],[-5,-12]);c.fillStyle='#e8dcc0';c.strokeStyle=OUT;c.lineWidth=LW*.7;c.beginPath();c.ellipse(0,-11.5,5,4,0,0,7);c.fill();c.stroke()}
 else if(anim==='sitback'){arm([4.4,-16],[6,-11.5]);arm([-4.4,-16],[-6,-11.5])}
 else if(anim==='chat'){const a=Math.sin(t*2+(p.id||0))*.5;arm([4,-16],[6,-11+a]);arm([-4,-16],[-6,-9.5])}
 else{arm([4,-16],[5.5+sw*.6,-9.5-sw]);arm([-4,-16],[-5.5-sw*.6,-9.5+sw])}
 el(c,0,-24,5.4,5.4,'#f2c9a5');
 if(BACK){const L2=p.look,hc=kid?L2.r:f?(L2.hs===0?(L2.h==='#2b2238'?'#b8433a':L2.h):L2.hs===2?'#efe6d0':L2.r):L2.r;el(c,0,-24.7,5.5,5.1,hc||'#5a3a26')}
 if(det){el(c,-1.9,-24.3,.75,.95,OUT,false);el(c,1.9,-24.3,.75,.95,OUT,false);el(c,-3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);el(c,3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);
  c.strokeStyle=OUT;c.lineWidth=.6;c.beginPath();c.arc(0,-22.2,1.3,.3,2.8);c.stroke();if(!f&&!kid&&(p.id||0)%3===0){c.lineWidth=1;c.beginPath();c.moveTo(-2.6,-21.2);c.quadraticCurveTo(0,-22.6,2.6,-21.2);c.stroke()}}
 if(kid&&warm&&!BACK)hairDraw(c,p,true,f,lw);
 else if(kid){c.beginPath();c.arc(0,-25,5.6,Math.PI,0);c.closePath();const kh=warm?(f?L.r||'#7a5a3a':'#8a6a44'):L.h;c.fillStyle=kh;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();if(!warm){el(c,0,-31.5,2.2,2.2,'#fbfdff');pf(c,[[-5.8,-25.5],[5.8,-25.5],[5.8,-24],[-5.8,-24]],'#fbfdff',false)}else if(f){el(c,-5.6,-23,1.6,2.4,kh)}}
 // 6.27 (Finn): Bei warmem Wetter tragen die meisten keine Kopfbedeckung mehr, sondern Haare in verschiedenen Frisuren. Nur manche behalten Mütze, Hut, Kopftuch oder Haube.
 else if(warm&&!BACK&&!(f?hsh((p.id||1)*7+3,17)<.2:(L.hs<2?hsh((p.id||1)*7+3,17)<.4:SEA===2&&hsh((p.id||1)*7+3,17)<.5)))hairDraw(c,p,false,f,lw);
 else if(!f){if(L.hs===0){c.beginPath();c.ellipse(0,-27.5,5.8,3.6,0,Math.PI,0);c.fillStyle=L.h;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();el(c,3.5,-27.2,3.6,1.3,L.h)}
  else if(L.hs===1){el(c,0,-27.6,7.6,2.2,L.h);c.beginPath();c.moveTo(-4.2,-28);c.lineTo(-3.6,-33);c.quadraticCurveTo(0,-34.5,3.6,-33);c.lineTo(4.2,-28);c.closePath();c.fillStyle=L.h;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();ln(c,[-4,-29.2],[4,-29.2],'#2b2238',1.2)}
  else if(warm){el(c,0,-27.4,8.4,2.4,'#e0c27a');c.beginPath();c.ellipse(0,-28.6,4.6,3.6,0,Math.PI,0);c.fillStyle='#e8cc84';c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();ln(c,[-4.4,-28.4],[4.4,-28.4],'#b8433a',1.1)}
  else{c.beginPath();c.moveTo(-5.8,-26);c.lineTo(-5.2,-33);c.quadraticCurveTo(0,-35,5.2,-33);c.lineTo(5.8,-26);c.closePath();c.fillStyle='#6b4a2e';c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();for(let k=-4;k<=4;k+=2)ln(c,[k,-27],[k*1.05,-33],'rgba(0,0,0,.2)',.6)}}
 else{if(L.hs===0){c.beginPath();c.moveTo(-6.2,-22);c.quadraticCurveTo(-6.8,-31,0,-31);c.quadraticCurveTo(6.8,-31,6.2,-22);c.quadraticCurveTo(4,-26,0,-26.6);c.quadraticCurveTo(-4,-26,-6.2,-22);c.fillStyle=L.h==='#2b2238'?'#b8433a':L.h;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();
   pf(c,[[-1,-21],[1,-21],[2,-17],[-2,-17]],L.h==='#2b2238'?'#b8433a':L.h)}
  else if(L.hs===1){c.beginPath();c.moveTo(-6,-20.5);c.quadraticCurveTo(-7.5,-30,0,-30);c.quadraticCurveTo(7.5,-30,6,-20.5);c.quadraticCurveTo(4.5,-26,0,-26.2);c.quadraticCurveTo(-4.5,-26,-6,-20.5);c.fillStyle=L.r;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();el(c,0,-31,3,2.6,L.r)}
  else{c.beginPath();c.moveTo(-7,-21);c.quadraticCurveTo(-8,-32,0,-32.5);c.quadraticCurveTo(8,-32,7,-21);c.quadraticCurveTo(4.6,-27,0,-27.5);c.quadraticCurveTo(-4.6,-27,-7,-21);c.fillStyle='#efe6d0';c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();ln(c,[-5,-21],[-3,-17],L.h,1.2);ln(c,[5,-21],[3,-17],L.h,1.2)}}
 if(anim==='skate'){ln(c,[-4,0],[0,0],'#c9ccd6',1);ln(c,[0,.4],[4,.4],'#c9ccd6',1)}
 c.restore()}
function cart(c,x,y){box(c,isoP(x,y),-.22,-.15,.22,.15,4,10,'#8a5a38','#9a6a40','#7a4b2e');for(const a of[-.15,.15]){const p=isoP(x,y)(a,.17,4);el(c,p[0],p[1],4,4,'#5a3424')}ln(c,isoP(x,y)(.22,0,7),isoP(x,y)(.55,0,3),'#7a4b2e',LW*1.4)}
function snowman(c,x,y,s){el(c,x+3,y+1,9*s,3*s,'rgba(70,95,150,.2)',false);el(c,x,y-6*s,7*s,6.5*s,'#fbfdff');el(c,x,y-16*s,5*s,4.8*s,'#fbfdff');el(c,x,y-23.5*s,3.6*s,3.6*s,'#fbfdff');
 pf(c,[[x,y-23.5*s],[x+5*s,y-22.8*s],[x,y-22.5*s]],'#ff8a2e',false);el(c,x-1.2*s,y-24.5*s,.6*s,.6*s,OUT,false);el(c,x+1.2*s,y-24.5*s,.6*s,.6*s,OUT,false);
 pf(c,[[x-3*s,y-26.5*s],[x+3*s,y-26.5*s],[x+2.4*s,y-31*s],[x-2.4*s,y-31*s]],'#2b2238');ln(c,[x-3.2*s,y-19.5*s],[x+3.2*s,y-19*s],'#b8433a',2*s)}
function decorDraw(c,id,x,y,lit,L,t,det){const P=isoP(x,y);
 if(id==='blumen'){for(const[dx,dy,k]of[[-9,-2,0],[9,3,1]]){const X=x+dx,Y=y+dy;pf(c,[[X-8,Y-12],[X+8,Y-12],[X+6,Y],[X-6,Y]],'#a86a48');ln(c,[X-8,Y-8],[X+8,Y-8],'#8a5238',1.2);
   for(let i=0;i<7;i++){const a=i/7*6.283,r=3+hsh(i,k)*3,fx=X+Math.cos(a)*r,fy=Y-15+Math.sin(a)*r*.5-hsh(k,i)*4;el(c,fx,fy+3,2.4,1.6,'#4f8a3e',false);el(c,fx,fy,2.2,2.2,['#e8483a','#f2c84a','#f6f2ea','#c45ab0'][(i+k)%4],false)}}return}
 if(id==='schirm'){box(c,P,-.28,-.08,.28,.08,6,8,'#b8865a','#8a5a38','#7a4a2e');for(const a of[-.22,.22])ln(c,P(a,0,0),P(a,0,6),OUT,LW*1.2);box(c,P,-.28,-.12,.28,-.08,8,16,'#b8865a','#9a6a42','#7a4a2e');
   const p=P(.05,.15,0);ln(c,p,[p[0],p[1]-40],OUT,LW*1.6);const top=[p[0],p[1]-40];for(let k=0;k<8;k++){const a0=k/8*6.283+t*0,a1=(k+1)/8*6.283;pf(c,[top,[top[0]+Math.cos(a0)*24,top[1]+8+Math.sin(a0)*8],[top[0]+Math.cos(a1)*24,top[1]+8+Math.sin(a1)*8]],k%2?'#f6f2ea':'#d9473e',false)}
   c.strokeStyle=OUT;c.lineWidth=LW;c.beginPath();c.ellipse(top[0],top[1]+8,24,8,0,0,6.283);c.stroke();return}
 if(id==='erntekrone'){const b=[x,y];el(c,x,y,6,2.5,'rgba(70,60,40,.25)',false);ln(c,b,[x,y-70],OUT,LW*2.6);ln(c,b,[x,y-70],'#c9a46a',LW*1.4);const cy2=y-62;
   el(c,x,cy2+6,15,5,null);c.strokeStyle='#d9b04a';c.lineWidth=4;c.beginPath();c.ellipse(x,cy2+6,15,5,0,0,6.283);c.stroke();for(let k=0;k<4;k++){const a=k/4*6.283,px=x+Math.cos(a)*15,py=cy2+6+Math.sin(a)*5;c.strokeStyle='#c99a3a';c.lineWidth=3;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo((px+x)/2,cy2-14,x,cy2-12);c.stroke()}
   for(let k=0;k<6;k++){const a=k/6*6.283+.3,px=x+Math.cos(a)*15,py=cy2+6+Math.sin(a)*5;ln(c,[px,py],[px+Math.sin(t*2+k)*2,py+16+(k%3)*3],['#d9473e','#2f6f8f','#e8c25a','#3e7a52'][k%4],2)}
   el(c,x,cy2-13,3,3,'#d9473e');return}
 if(id==='kuerbis'){box(c,P,-.3,-.18,.22,.18,0,11,'#e8cf7a','#d9b85a','#c4a04a');for(let k=0;k<5;k++){const q=P(-.24+k*.1,0,11);ln(c,[q[0],q[1]-2],[q[0]+3,q[1]+1],'#b8963e',1)}
   for(const[a,b2,r]of[[.32,.12,7],[.18,.3,5.5],[-.1,.32,6],[.05,0,4.5]]){const q=P(a,b2,b2===0?11:0);el(c,q[0],q[1]-r*.8,r*1.25,r,'#e2702a');for(const dx of[-r*.45,r*.45])ln(c,[q[0]+dx,q[1]-r*1.6],[q[0]+dx,q[1]],'rgba(150,60,20,.6)',1);ln(c,[q[0],q[1]-r*1.75],[q[0]+1.5,q[1]-r*2.2],'#4f6a2e',2)}return}
 if(id==='tanne'){drawTree(c,x,y,2.1,.9,det);for(let i=0;i<22;i++){const row=i%3,a=hsh(i,4),yy=y-12-row*22-a*14,w=(36-row*10)*(1-a*.55)*(hsh(i,7)<.5?-1:1)*.85,tw=.55+.45*Math.sin(t*2.5+i*2.1);
   ln(c,[x+w,yy],[x+w,yy-4],'#f6f0dc',1.6);el(c,x+w,yy-5.5,1,1.6,lit>.05?'#ffd56a':'#e8c86a',false);if(L&&lit>.05&&i%2)L.push([x+w,yy-5,20,lit*tw,'#ffd070'])}
  const st=[x,y-80];c.fillStyle='#ffd24a';c.beginPath();for(let k=0;k<10;k++){const r=k%2?2.4:5.5,an=k*Math.PI/5-Math.PI/2;c.lineTo(st[0]+Math.cos(an)*r,st[1]+Math.sin(an)*r)}c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.8;c.stroke()}
 else if(id==='schneemann'){snowman(c,x,y,1);snowman(c,x+14,y+5,.7)}
 else if(id==='bude'){box(c,P,-.35,-.3,.35,.3,0,20,null,'#b07a4e','#8a5a38');pf(c,[P(-.42,0,32),P(.42,0,32),P(.42,.42,20),P(-.42,.42,20)],'#b8433a');for(let i=0;i<4;i++){const a=i/4,b=(i+.5)/4;pf(c,[lerp(P(-.42,0,32),P(.42,0,32),a),lerp(P(-.42,0,32),P(.42,0,32),b),lerp(P(-.42,.42,20),P(.42,.42,20),b),lerp(P(-.42,.42,20),P(.42,.42,20),a)],'#fbfdff',false)}
  pf(c,[P(-.42,0,32),P(.42,0,32),P(.42,-.42,20),P(-.42,-.42,20)],'#f6f9fe');const q=P(0,.33,14);el(c,q[0]-4,q[1],1.6,2,'#e8e0c6',false);if(L&&lit>.05)L.push([q[0],q[1]-4,50,lit])}
 else if(id==='pavillon'){el(c,x,y,30,15,'#c9b896');el(c,x,y-3,30,15,'#e8dcc0');for(const fr of[0,1])for(let k=0;k<6;k++){const a=k/6*6.283,px=x+Math.cos(a)*24,py=y-3+Math.sin(a)*12;if((Math.sin(a)>=0)===!!fr){ln(c,[px,py],[px,py-26],OUT,LW*2.4);ln(c,[px,py],[px,py-26],'#fbfdff',LW)}}
  c.beginPath();c.ellipse(x,y-29,30,13,0,0,Math.PI);c.lineTo(x,y-52);c.closePath();c.fillStyle='#3e7a52';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();c.beginPath();c.moveTo(x-24,y-33);c.quadraticCurveTo(x-10,y-50,x,y-52);c.quadraticCurveTo(x+10,y-50,x+24,y-33);c.quadraticCurveTo(x,y-42,x-24,y-33);c.fillStyle='#f6f9fe';c.fill();c.stroke();
  c.strokeStyle='#e8b84a';c.lineWidth=2;c.beginPath();c.arc(x-6,y-12,4,0,5);c.stroke();ln(c,[x+6,y-8],[x+6,y-18],'#e8b84a',2)}
 else if(id==='eisfigur'){box(c,P,-.15,-.15,.15,.15,0,6,'#e6f4fc','#cfe8f6','#b5d8ee');c.globalAlpha=.85;c.beginPath();c.moveTo(x-8,y-8);c.quadraticCurveTo(x-12,y-20,x-4,y-22);c.quadraticCurveTo(x+2,y-34,x+6,y-26);c.quadraticCurveTo(x+3,y-22,x+2,y-18);c.quadraticCurveTo(x+12,y-16,x+8,y-8);c.closePath();c.fillStyle='#c4e6f8';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();c.globalAlpha=1}
 else if(id==='karussell'){el(c,x,y,26,13,'#c9b896');for(let k=0;k<5;k++){const a=t*.8+k/5*6.283,hx=x+Math.cos(a)*17,hy=y-6+Math.sin(a)*8.5,bob=Math.sin(t*3+k)*2;ln(c,[hx,hy-6+bob],[hx,y-30],OUT,LW*.8);el(c,hx,hy-4+bob,5,3,['#fbfdff','#c98f2b','#b8433a','#3f6596','#3e7a52'][k])}
  ln(c,[x,y],[x,y-32],OUT,LW*2.2);c.beginPath();c.ellipse(x,y-32,28,12,0,0,Math.PI);c.lineTo(x,y-50);c.closePath();c.fillStyle='#b8433a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
  c.fillStyle='#f6f9fe';c.beginPath();c.moveTo(x-20,y-38);c.quadraticCurveTo(x,y-56,x+20,y-38);c.quadraticCurveTo(x,y-44,x-20,y-38);c.fill();if(L&&lit>.05)L.push([x,y-30,60,lit])}}
