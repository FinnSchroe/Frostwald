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
function horse(c,x,y,dir,t,col,cart){const fl=(dir===0||dir===1?1:-1)*MIRV,run=Math.sin(t*10);c.save();c.translate(x,y);c.scale(fl,1);
 el(c,0,1,14,4,'rgba(50,60,100,.25)',false);
 if(cart){c.save();c.translate(-22,4);box(c,isoP(0,0),-.3,-.18,.3,.18,6,16,'#3a3040','#8a2f2a','#6a2220');pf(c,[...[isoP(0,0)(-.25,.18,16),isoP(0,0)(.25,.18,16),isoP(0,0)(.25,.18,22),isoP(0,0)(-.25,.18,22)]],'#5a2a2a');
  for(const a of[-.2,.2]){const p=isoP(0,0)(a,.2,5);el(c,p[0],p[1],5,5,'#5a3424');el(c,p[0],p[1],1.4,1.4,'#e8b84a',false)}c.restore();ln(c,[-14,-2],[-6,-6],OUT,LW)}
 for(const[lx,o]of[[-6,run],[-3,-run],[6,-run],[9,run]]){ln(c,[lx,-10],[lx+o*2,0],OUT,3.4);ln(c,[lx,-10],[lx+o*2,0],'#6a4630',1.8)}
 el(c,1.5,-12,11,6,'#7a4a2e');c.beginPath();c.moveTo(9,-14);c.lineTo(14,-22);c.lineTo(18,-21);c.lineTo(15,-12);c.closePath();c.fillStyle='#7a4a2e';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 el(c,17,-21,4,2.6,'#7a4a2e');ln(c,[11,-21],[8,-14],'#2b2238',2.4);ln(c,[-9,-13],[-13,-6],'#2b2238',2.4);
 if(!cart){c.scale(fl,1);c.restore();person(c,{look:{c:col,h:'#2b2238',r:'#3a2a1f',hs:1},sex:'m',kid:false,id:3},x+fl*1,y-12,1,'ride',t,false,0,false);return}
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
