function drawBldg(c,type,v,cx,cy,lit,L,t,det,smoke,face,dec,rot){dec=dec||0;rot=rot||0;const P=isoP(cx,cy);c._smk=smoke&&!dec?smoke:null;
 if(type==='dorfplatz'){drawPlaza(c,P,t,lit,L,det);return}
 if(type==='eislauf'){drawRink(c,P,t,lit,L);return}
 if(type==='laterne'){lantern(c,cx,cy,lit,L);return}
 if(type==='koppel'){drawKoppel(c,null,cx,cy,t);return}if(type==='unterstand'){drawShelter(c,null,cx,cy,t);return}if(type==='feld'){drawField(c,null,cx,cy,t);return}
 if(type==='rennbahn'){drawTrack(c,null,cx,cy,t);return}
 if(type==='friedhof'){drawFriedhof(c,null,cx,cy,t);return}
 if(type==='biergarten'){drawBier(c,P,t,lit,L);return}if(type==='steg'){drawSteg(c,null,cx,cy,t);return}if(type==='leuchtturm'){drawLighthouse(c,cx,cy,t,lit,L);return}if(type==='spielplatz'){drawPlay(c,P,t);return}if(type==='hackplatz'){drawHack(c,P,t);return}if(type==='rodelhang'){drawRodel(c,P,t);return}if(type==='stockbahn'){drawStock(c,P,t);return}
 withRot(rot,face==='B',()=>{const P=isoP(cx,cy),fc=rot&1?(face==='R'?'L':'R'):face;const s=specOf(c,type,v,fc,t,lit,L);if(!s)return;const post=s.post;if(post)s.post=(QL,QR)=>post(QL,QR,c,P);
 bodyB(c,P,s,lit,L,det,smoke,dec)})}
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
function person(c,p,x,y,s,anim,t,mv,ph,det){const L0=LW;LW=L0/Math.max(.2,s*(p.kid?.74:1));try{return person0(c,p,x,y,s,anim,t,mv,ph,det)}finally{LW=L0}}
function person0(c,p,x,y,s,anim,t,mv,ph,det){const kid=p.kid,f=p.sex==='f',L=p.look,k=kid?.74:1,warm=COLDV<.15+hsh(p.id||1,3)*.7,CC=warm?(L.cs||(L.cs=mix(L.c,'#fff4dc',.38))):L.c;c.save();c.translate(x,y);c.scale(s*k,s*k);
 if(anim==='swim'){const lw0=LW;el(c,0,0,9,3.4,'rgba(255,255,255,.35)',false);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=lw0*.8;c.beginPath();c.ellipse(0,0,7+Math.sin(t*3+(p.id||0))*1.5,2.6,0,0,6.283);c.stroke();el(c,0,-4,5,5,'#f2c9a5');c.strokeStyle=OUT;c.lineWidth=lw0;c.beginPath();c.arc(0,-4,5,0,6.283);c.stroke();c.beginPath();c.arc(0,-5,5.2,Math.PI,0);c.fillStyle=f?L.r||L.h:L.h==='#efe6d0'?'#7a5a3a':L.h;c.fill();c.stroke();const sw2=Math.sin(t*4+(p.id||0));ln(c,[-5,-1],[-9,-3+sw2*2],OUT,lw0*2.2);ln(c,[5,-1],[9,-3-sw2*2],OUT,lw0*2.2);ln(c,[-5,-1],[-9,-3+sw2*2],'#f2c9a5',lw0*1.1);ln(c,[5,-1],[9,-3-sw2*2],'#f2c9a5',lw0*1.1);c.restore();return}
 if(anim==='sit'||anim==='pew'||anim==='cards')c.translate(0,3);
 const lw=LW*1.15;if(anim!=='ride')el(c,0,0,6.5,2.5,'rgba(50,60,100,.25)',false);
 let bob=0,sw=0;if(mv){sw=Math.sin(ph);bob=Math.abs(Math.cos(ph))*1.2}
 if(anim==='dance'){bob=Math.abs(Math.sin(t*6+p.id))*3;sw=Math.sin(t*6+p.id)*.8}if(anim==='play'){bob=Math.max(0,Math.sin(t*4+p.id))*4}if(anim==='skate'){sw=Math.sin(t*3+p.id)*.6}
 c.translate(0,-bob);c.lineCap='round';c.lineJoin='round';
 const leg=(a,b,col)=>{c.strokeStyle=OUT;c.lineWidth=4.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=col;c.lineWidth=2.4;c.stroke()};
 if(anim==='ride'){leg([-2,-8],[-5,-4],'#3a3a4a');leg([2,-8],[5,-4],'#3a3a4a')}
 else if(!f||kid){leg([-2,-8],[-2+sw*2.4,-.8],'#3a3a4a');leg([2,-8],[2-sw*2.4,-.8],'#3a3a4a');el(c,-2+sw*2.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*2.4,-.6,2.4,1.5,'#3a2a22')}
 else{el(c,-2+sw*1.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*1.4,-.6,2.4,1.5,'#3a2a22')}
 c.beginPath();if(f&&!kid){c.moveTo(-7.5+sw*.6,-1.2);c.quadraticCurveTo(-5,-12,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-12,7.5+sw*.6,-1.2);c.quadraticCurveTo(0,.6,-7.5+sw*.6,-1.2)}
 else if(f){c.moveTo(-6.5,-6.5);c.quadraticCurveTo(-5,-15,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-15,6.5,-6.5);c.quadraticCurveTo(0,-4.8,-6.5,-6.5)}
 else{c.moveTo(-5.5,-6);c.lineTo(-5,-18);c.quadraticCurveTo(0,-20.5,5,-18);c.lineTo(5.5,-6);c.quadraticCurveTo(0,-5,-5.5,-6)}
 c.closePath();c.fillStyle=CC;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();
 if(f&&!kid){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(-3.2,-15);c.lineTo(3.2,-15);c.lineTo(4.4,-4);c.lineTo(-4.4,-4);c.closePath();c.fill()}
 c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(-4.5,-17);c.quadraticCurveTo(-4,-12,-5,-7);c.lineTo(-3,-7);c.quadraticCurveTo(-2.4,-12,-2.6,-18);c.fill();
 if(det&&!f){el(c,0,-14,.7,.7,OUT,false);el(c,0,-10.5,.7,.7,OUT,false)}
 if(!warm){c.fillStyle=L.h==='#efe6d0'?'#b8433a':L.h;c.beginPath();c.ellipse(0,-18.6,5,1.8,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.stroke()}
 const arm=(a,b)=>{c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=CC;c.lineWidth=2.3;c.stroke();el(c,b[0],b[1],1.5,1.5,'#f2c9a5',false)};
 if(anim==='chop'){const a=-1.9+Math.sin(t*8)*1.2,e=[4+Math.cos(a)*8,-16+Math.sin(a)*8];arm([4,-16],e);arm([-4,-16],[-2,-11]);c.strokeStyle='#7a4b2e';c.lineWidth=1.6;c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7);c.stroke();el(c,e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7,2.4,1.8,'#a4adbb')}
 else if(anim==='shovel'){const s=Math.sin(t*4),d=s*2;arm([4,-16],[7,-9+d]);arm([-4,-16],[2,-13+d]);ln(c,[-1,-18+d],[10,0+d*.4],'#7a4b2e',1.4);pf(c,[[8,-1+d*.4],[14,1+d*.4],[13,4+d*.4],[7,2+d*.4]],'#9aa0ad');if(s>.5){el(c,14,-5-s*5,1.8,1.3,'#f6f9fe',false);el(c,16,-8-s*4,1.2,1,'#f6f9fe',false)}}
 else if(anim==='fork'){const d=Math.sin(t*3)*1.5;arm([4,-16],[6,-10+d]);arm([-4,-16],[1,-13+d]);ln(c,[-3,-22+d],[10,-2+d],'#7a4b2e',1.4);ln(c,[-3,-22+d],[-5,-26+d],'#9aa0ad',1);ln(c,[-3,-22+d],[-2,-26.5+d],'#9aa0ad',1)}
 else if(anim==='fish'){arm([4,-16],[7,-12]);arm([-4,-16],[3,-12]);ln(c,[6,-12],[18,-26],'#7a4b2e',1.2);c.strokeStyle='rgba(30,30,50,.6)';c.lineWidth=.6;c.beginPath();c.moveTo(18,-26);c.lineTo(19,-2+Math.sin(t*2));c.stroke()}
 else if(anim==='dance'){const a=Math.sin(t*6+p.id);arm([4,-16],[8,-24+a*3]);arm([-4,-16],[-8,-23-a*3])}
 else if(anim==='play'){arm([4,-16],[7,-22]);arm([-4,-16],[-6,-10]);el(c,8,-24,1.8,1.8,'#fbfdff')}
 else if(anim==='skate'){arm([4,-16],[10,-15]);arm([-4,-16],[-10,-14])}
 else if(anim==='ride'){arm([4,-16],[8,-12]);arm([-4,-16],[3,-11])}
 else if(anim==='serve'){arm([4,-16],[8,-21]);arm([-4,-16],[-6,-11]);pf(c,[[5,-21.5],[11.5,-21.5],[12,-20.5],[4.5,-20.5]],'#b08a5a');cyl(c,6.8,-22,1.5,3.2,'#e8c25a','#fbf6e6');cyl(c,9.8,-22,1.5,3.2,'#e8c25a','#fbf6e6')}
 else if(anim==='cards'){const a=Math.sin(t*.9+(p.id||0)*2),pl=Math.max(0,Math.sin(t*.7+(p.id||0)*1.7)-.75)*8;arm([4,-16],[6,-13-pl]);arm([-4,-16],[-3,-13]);
  c.save();c.translate(4.5,-14-pl*.5);c.rotate(-.25+a*.05);for(let i=0;i<4;i++){c.save();c.rotate((i-1.5)*.22);c.fillStyle='#fbf6e6';c.strokeStyle=OUT;c.lineWidth=LW*.55;c.beginPath();c.rect(-1.1,-4.2,2.2,3.4);c.fill();c.stroke();c.fillStyle=i%2?'#c4442e':'#2a2a3a';c.fillRect(-.45,-3.6,.9,.9);c.restore()}c.restore()}
 else if(anim==='sit'||anim==='pew'){const a=Math.sin(t*1.5+(p.id||0));arm([4,-16],[7,-12+a*.6]);arm([-4,-16],[-6,-12]);if(anim==='sit'&&hsh(p.id||1,8)<.6){cyl(c,7.6,-11+a*.6,1.8,4,'#e8c25a','#fbf6e6')}}
 else if(anim==='chat'){const a=Math.sin(t*2+(p.id||0))*.5;arm([4,-16],[6,-11+a]);arm([-4,-16],[-6,-9.5])}
 else{arm([4,-16],[5.5+sw*.6,-9.5-sw]);arm([-4,-16],[-5.5-sw*.6,-9.5+sw])}
 el(c,0,-24,5.4,5.4,'#f2c9a5');
 if(det){el(c,-1.9,-24.3,.75,.95,OUT,false);el(c,1.9,-24.3,.75,.95,OUT,false);el(c,-3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);el(c,3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);
  c.strokeStyle=OUT;c.lineWidth=.6;c.beginPath();c.arc(0,-22.2,1.3,.3,2.8);c.stroke();if(!f&&!kid&&(p.id||0)%3===0){c.lineWidth=1;c.beginPath();c.moveTo(-2.6,-21.2);c.quadraticCurveTo(0,-22.6,2.6,-21.2);c.stroke()}}
 if(kid){c.beginPath();c.arc(0,-25,5.6,Math.PI,0);c.closePath();const kh=warm?(f?L.r||'#7a5a3a':'#8a6a44'):L.h;c.fillStyle=kh;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();if(!warm){el(c,0,-31.5,2.2,2.2,'#fbfdff');pf(c,[[-5.8,-25.5],[5.8,-25.5],[5.8,-24],[-5.8,-24]],'#fbfdff',false)}else if(f){el(c,-5.6,-23,1.6,2.4,kh)}}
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
