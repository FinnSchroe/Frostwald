// ---------- Innenansichten ----------
const GT=[[3.1,2.3],[6.8,2.3],[3.1,6.1],[6.8,6.1],[9.3,4.2]];
const HALLS=new Set(['gasthaus','tanzsaal','kirche','liederhalle','hafenschenke']);
let RX=6,RY=5,BEDX=5.65,FURNMAX=5.1,RV='one';const RZ=3.4;let RHIT=[],RPREV=null,ROCC=new Set(),CHNB=false;
// 5.82 (Finn): drei Ausführungen je Stil. Ausführung 2 und 3 färben die Zeichnung des Grundstücks um:
// Holz heller bzw. dunkler, kräftige Farben im Farbkreis gedreht, helle Stoffe leicht getönt; Umriss, Gold und Messing bleiben.
const VPAR={G:[{h:-125,w:.2,t:'#90b0d8'},{h:35,w:-.22,t:'#e0c890'}],B:[{h:150,w:.12,t:'#e0a8bc'},{h:-70,w:-.18,t:'#a8c8a0'}],M:[{h:-140,w:.18,t:'#a8b8d8'},{h:110,w:-.2,t:'#e0c8a0'}],
 H:[{h:-110,w:.22,t:'#a0b0d8'},{h:130,w:-.25,t:'#b0d0b0',s:.55}],E:[{h:-90,w:.16,t:'#d8a8c8'},{h:140,w:-.18,t:'#a8c0e0'}]};
const VTEX=new Set(['tapete','boden','vorhang','tisch','sitz','sitz2','spiel']);let VREC=null;const VCM=new Map();
function vpOf(id,sl){const x=ITEM[id];if(!x||!x.v)return null;const P=VPAR[x.s][x.v-1],tx=VTEX.has(sl||x.slot);const V=x.v;return{h:P.h,w:P.w,s:P.s||1,t:P.t,tf:tx?.4:.22,m:V===1?'#8a4a2a':'#1f5a66',g:V,k:x.s+x.v+(tx?'t':'')}}
function vcol(v,P){const key=P.k+v;let r=VCM.get(key);if(r!==undefined)return r;r=v;try{let R,G,B,a=null;const m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v),q=/^rgba?\(([^)]+)\)$/i.exec(v);
 if(m){let x=m[1];if(x.length===3)x=x.replace(/./g,'$&$&');R=parseInt(x.slice(0,2),16);G=parseInt(x.slice(2,4),16);B=parseInt(x.slice(4,6),16)}else if(q){const z=q[1].split(',').map(Number);[R,G,B]=z;if(z.length>3)a=z[3]}else{VCM.set(key,v);return v}
 const r0=R/255,g0=G/255,b0=B/255,mx=Math.max(r0,g0,b0),mn=Math.min(r0,g0,b0),l=(mx+mn)/2,d=mx-mn,sa=d?d/(1-Math.abs(2*l-1)):0;let h=0;if(d){h=mx===r0?((g0-b0)/d)%6:mx===g0?(b0-r0)/d+2:(r0-g0)/d+4;h*=60;if(h<0)h+=360}
 let H=h,S2=sa,L2=l;const wood=h>=8&&h<=46&&sa>=.14&&sa<=.72&&l>=.14&&l<=.64,gold=h>=36&&h<=56&&sa>.5&&l>.48;
 if(l<.15||v===OUT){}else if(wood){L2=Math.max(.1,Math.min(.8,l*(1+P.w)));H=h+P.w*12}else if(gold){if(P.g===1){H=h-14;L2=l*.9}else{S2=.08;L2=Math.min(.86,l*1.08)}}else if((sa<.26&&l>.74)||l>.86){{const T=hex(P.t);const f=P.tf;R=R+(T[0]-R)*f;G=G+(T[1]-G)*f;B=B+(T[2]-B)*f;r=a!==null?`rgba(${R|0},${G|0},${B|0},${a})`:`rgb(${R|0},${G|0},${B|0})`;VCM.set(key,r);return r}}else if(sa<.26&&l<.5&&l>=.2){const T=hex(P.m),f=.6;R=R+(T[0]-R)*f;G=G+(T[1]-G)*f;B=B+(T[2]-B)*f;r=a!==null?`rgba(${R|0},${G|0},${B|0},${a})`:`rgb(${R|0},${G|0},${B|0})`;VCM.set(key,r);return r}else if(sa>=.1){H=(h+P.h+360)%360;S2=Math.max(sa,.24)*P.s;if(H>=255&&H<=335)S2*=.6}
 if(H!==h||L2!==l||S2!==sa){const C=(1-Math.abs(2*L2-1))*S2,X=C*(1-Math.abs((H/60)%2-1)),M=L2-C/2;let[a1,b1,c1]=H<60?[C,X,0]:H<120?[X,C,0]:H<180?[0,C,X]:H<240?[0,X,C]:H<300?[X,0,C]:[C,0,X];
  const f=z=>Math.round((z+M)*255);r=a!==null?`rgba(${f(a1)},${f(b1)},${f(c1)},${a})`:`rgb(${f(a1)},${f(b1)},${f(c1)})`}}catch(e){r=v}
 if(VCM.size>6000)VCM.clear();VCM.set(key,r);return r}
const VCTX=new WeakSet();function vcx(c){if(!c||VCTX.has(c))return;VCTX.add(c);const P=CanvasRenderingContext2D.prototype;for(const nm of['fillStyle','strokeStyle']){const D=Object.getOwnPropertyDescriptor(P,nm);if(!D||!D.set)continue;
 Object.defineProperty(c,nm,{configurable:true,get(){return D.get.call(this)},set(v){D.set.call(this,VREC&&typeof v==='string'?vcol(v,VREC):v)}})}}
const vwith=(P,f)=>{const o=VREC;VREC=P;try{f()}finally{VREC=o}};
const IK=()=>RV==='oben'?['items2','pos2']:['items','pos'];
const roomItems=b=>{const it=b[IK()[0]]||{};return RPREV&&RPREV.b===b.id?Object.assign({},it,{[RPREV.sl]:RPREV.id}):it};
const SC={G:{w:'#8a5a36',f:'#b0503e',a:'#3e7a52'},B:{w:'#c08a5a',f:'#e8c87a',a:'#2f6f8f'},M:{w:'#6a4126',f:'#3e7a52',a:'#c98f2b'},H:{w:'#4a2a22',f:'#8a2f4a',a:'#e8c86a'},E:{w:'#a8845a',f:'#8fb09a',a:'#d9a0b8'}};
const TAPC={G:['#f3e3c8','#e8d4b2'],B:['#eef0e2','#dde2cc'],M:['#c9a27a','#b08a62'],H:['#a8485e','#913a50'],E:['#dfe8cf','#c9d6b6']};
const RUGO=[.9,.7];let RUGH=null;
const rugC=PS=>{if(PS.boden)return[PS.boden[0]-RUGO[0],PS.boden[1]-RUGO[1]];const tp=PS.tisch||DEFPOS.tisch;return[tp[0]+.2,tp[1]]};
const WALLZ={glaube:1.7,wand:2.5};
const wallAt=(p,dl,db)=>!p?dl!=null?['L',dl]:['B',db]:p[0]===0?['L',p[1]]:['B',p[0]];
const ORG={herd:[2.45,.45],ofen:[.7,.6],sitz:[.7,2.9],sitz2:[.7,2.9],tisch:[2.8,2.9],musik:[5.3,1.7],schrank:[4.1,.4],licht:[1.55,1.45],spiel:[3.6,4.6]};
const DEFPOS={herd:[2.45,.45],ofen:[.7,.6],sitz:[.7,3.5],sitz2:[4.6,3.2],tisch:[2.6,3.5],musik:[4.55,5.4],schrank:[3.9,.4],licht:[1.7,1.7],spiel:[3.6,5.2]};
let IHIT=[],BHIT=[],FLOORM=null,RZM=1,RPAN=[0,0],RMIR=false,RACT=null;try{RMIR=localStorage.getItem('frostwald_rmir')==='1'}catch(e){}
function drawRoom(c,w,h,b,t,mode){vcx(c);
 RV=(DB(b).kind==='house'&&typeof ROOMS!=='undefined'&&ROOMS[b.type])||isCare(b)?RVIEW:b.type==='gasthaus'&&(RVIEW==='gk1'||RVIEW==='gk2')?RVIEW:b.type==='rathaus'?(['buero','rat','ball'].includes(RVIEW)?RVIEW:'ball'):'one';if(PLANO&&PLANO.ps)RV=PLANO.ps;if(isCare(b)&&!['g1','g2','kueche','garderobe'].includes(RV))RV='g1';
 if((RV==='one'||RV==='oben')&&DB(b).kind==='house'){RX=9;RY=6.4;BEDX=5.65;FURNMAX=RX-.5}else if(RV==='stube'){RX=7;RY=6;BEDX=99;FURNMAX=RX-.5}else if(RV==='kammer'){RX=7;RY=6.6;BEDX=.35;FURNMAX=RX-.5}else if(RV==='kueche'){RX=6;RY=5}else if(RV==='g1'||RV==='g2'){RX=9;RY=7}else if(RV==='flur'){RX=3;RY=6}else if(RV==='treppe'||RV==='treppe2'){RX=3.4;RY=6}else if(RV==='biblio'||RV==='gast'){RX=6;RY=6}else if(RV==='garderobe'){RX=3;RY=7}else if(RV==='gk1'||RV==='gk2'){RX=5.25;RY=4}else if(b.type==='rathaus'){if(RV==='buero'){RX=4.5;RY=4}else if(RV==='rat'){RX=6;RY=4}else{RX=10.5;RY=8}}else if(HALLS.has(b.type)){RX=b.type==='kirche'?11:10.5;RY=b.type==='kirche'?9:8}else if(b.type==='hof'||b.type==='schaefer'){RX=8;RY=6}else{RX=6;RY=5}
 if(PLANO&&PLANO.RY)RY=PLANO.RY;if(PLANO&&PLANO.RX)RX=PLANO.RX;
 const g=gNow(),hr=g%24,n=1-daylight(hr),wx=weather(g),zf=(!RPANELS||RV===RACT)?RZM:1;let u0=Math.min(w/(RX+RY+.8),h/((RX+RY)/2+RZ+.9)),u=u0*zf;const oy0=RZ*u0+(h-((RX+RY)/2+RZ)*u0)/2+u0*.1;
 let ox=w/2+(RMIR?(RX-RY):(RY-RX))*u/2+(zf>1?RPAN[0]:0);let oy=h/2+(oy0+(RX+RY)*u0/4-RZ*u0/2-h/2)*zf-(RX+RY)*u/4+RZ*u/2+(zf>1?RPAN[1]:0);
 if(PLANO){const yo=PLANO.yoff||0;u=PLANO.u;u0=PLANO.u0;ox=PLANO.ox+(RMIR?-1:1)*(PLANO.xoff-yo)*u;oy=PLANO.oy+(PLANO.xoff+yo)*u/2}
 const R0=(x,y,z)=>[ox+(x-y)*u,oy+(x+y)*u/2-z*u],R=RMIR?(x,y,z)=>R0(y,x,z):R0;FLOORM={u,ox,oy,mir:RMIR};
 const oLW=LW;LW=Math.max(1.6,u/20);
 RHIT=[];IHIT=[];BHIT=[];ROCC.clear();if(!PLANO||PLANO.first){c.clearRect(0,0,w,h);const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#3a3150');bg.addColorStop(1,'#241d33');c.fillStyle=bg;c.fillRect(0,0,w,h)}
 const d=DB(b),k=d.kind,it=roomItems(b);
 const WOOD=['#a86a48','#8a5238'],wallCol={hof:WOOD,holzf:WOOD,koehler:WOOD,schaefer:WOOD,fischer:['#7a94b0','#62809c'],imker:WOOD,abriss:['#a89a88','#8a7c6a'],saege:WOOD,schreiner:WOOD,baecker:['#f4e6c4','#e2cfa2'],kraemer:['#e4f0e6','#c9ddcc'],apotheke:['#e8f0e8','#cfdccf'],arzt:['#eef2f0','#d6dedc'],schmiede:['#8a8490','#6e6874'],muehle:['#e6e0d2','#cfc7b4'],toepfer:['#e8cfae','#d6b892'],steinbruch:['#b6b2bc','#9a96a2'],brauerei:['#c47a5e','#a8624a'],weberei:['#efe4cc','#dccdae'],post:['#f2e4b0','#ddca8a'],schule:['#efe4cc','#dccdae'],gasthaus:['#e8d6b4','#d2bc94'],rathaus:['#f3e8cc','#e0d0aa'],tanzsaal:['#f0d8e6','#dcbcd0'],kirche:['#ece6dc','#d6cfc2']}[b.type];
 const tap=it.tapete&&ITEM[it.tapete].s;let wl=wallCol?wallCol[1]:'#efe6d6',wr=wallCol?wallCol[0]:'#e2d8c6';if(tap){wl=TAPC[tap][0];wr=TAPC[tap][1]}
 const floor=RV==='veranda'?(SNO()?'#e4ebf4':'#b98a5e'):b.type==='eislauf'?(SNO()?'#bfe2f5':'#5a8cbd'):b.type==='hof'||b.type==='schaefer'?'#c9a46a':b.type==='schmiede'||b.type==='steinbruch'||b.type==='kirche'?'#a6a2ae':b.type==='tanzsaal'?'#f2ead8':'#c99a66';
 pf(c,[R(0,0,0),R(RX,0,0),R(RX,RY,0),R(0,RY,0)],floor);
 c.save();c.beginPath();const fp=[R(0,0,0),R(RX,0,0),R(RX,RY,0),R(0,RY,0)];c.moveTo(...fp[0]);fp.forEach(p=>c.lineTo(...p));c.clip();c.transform(RMIR?-u:u,u/2,RMIR?u:-u,u/2,ox,oy);
 if(b.type==='tanzsaal'){for(let y=0;y<RY;y++)for(let x=0;x<RX;x++)if((x+y)%2){c.fillStyle='#2b2238';c.fillRect(x,y,1,1)}}
 else if(b.type==='rathaus'){if(RV==='ball'){for(let y=0;y<RY*2;y++)for(let x=0;x<RX*2;x++){c.fillStyle=(x+y)%2?'#b5824e':'#d3a46c';c.fillRect(x/2,y/2,.5,.5)}c.strokeStyle='rgba(90,55,25,.35)';c.lineWidth=.02;for(let y=0;y<RY*2;y++)for(let x=0;x<RX*2;x++){c.beginPath();if((x+y)%2){c.moveTo(x/2,y/2+.25);c.lineTo(x/2+.5,y/2+.25)}else{c.moveTo(x/2+.25,y/2);c.lineTo(x/2+.25,y/2+.5)}c.stroke()}}else{c.fillStyle='rgba(90,50,30,.25)';c.fillRect(0,0,RX,RY)}}
 else if(['baecker','kraemer','post','apotheke','arzt','kirche','brauerei'].includes(b.type)){for(let y=0;y<RY*2;y++)for(let x=0;x<RX*2;x++)if((x+y)%2){c.fillStyle='rgba(60,40,30,.18)';c.fillRect(x/2,y/2,.5,.5)}}
 else if(b.type!=='eislauf'){c.strokeStyle='rgba(70,40,20,.28)';c.lineWidth=.03;for(let y=.5;y<RY;y+=.5){c.beginPath();c.moveTo(0,y);c.lineTo(RX,y);c.stroke()}}
 if((k==='house'||k==='work')&&it.boden&&RV!=='kammer'&&RV!=='kueche'&&!PSEUDO.has(RV)){const PS=b[IK()[1]]||{},rc=rugC(PS);c.save();c.translate(rc[0]-3,rc[1]-3);vwith(vpOf(it.boden,'boden'),()=>rug(c,ITEM[it.boden].s,t));c.restore();RUGH=[rc[0]+RUGO[0],rc[1]+RUGO[1]]}else RUGH=null

 c.restore();
 if(RUGH){const hp=R(RUGH[0],RUGH[1],.5);IHIT.push({sl:'boden',x:hp[0],y:hp[1]});if(RDRAG&&RDRAG.sl==='boden'){const fp=R(RUGH[0],RUGH[1],0);c.save();c.globalAlpha=.4;el(c,fp[0],fp[1],u*.5,u*.25,'#ffffff',false);c.restore()}}
 // Im Grundriss: Zwischenwände zu Nachbarräumen nur halbhoch mit Türöffnung, damit man in beide Räume sieht
 const PT=!!(PLANO&&PLANO.part),PB=!!(PLANO&&PLANO.partB),WZ=PT?.55:RZ,BZ=PB?.55:RZ;
 const DY0=RY/2-.55,DY1=RY/2+.55,GC=PB?(PLANO.gx!=null?PLANO.gx:RX/2):0,DX0=GC-.55,DX1=GC+.55;
 // 6.21 (Finn): mehrere Türen in der hinteren Zwischenwand (PLANO.gxs), linke Zwischenwand ohne Tür (PLANO.noDL)
 const GCS=PB?(PLANO.gxs||[GC]):[],SEGB=(()=>{const q=[];let a=0;for(const g of GCS){q.push([a,g-.55]);a=g+.55}q.push([a,RX]);return q})(),PTD=PT&&!PLANO.noDL;
 const frame=(a0,a1,side)=>{const P2=side==='L'?(v,z)=>R(0,v,z):(v,z)=>R(v,0,z);const B2=side==='L'?(v0,v1,z0,z1,tp,l,r)=>box(c,R,-.14,v0,.06,v1,z0,z1,tp,l,r):(v0,v1,z0,z1,tp,l,r)=>box(c,R,v0,-.14,v1,.06,z0,z1,tp,l,r);
  pf(c,[P2(a0,.01),P2(a1,.01),side==='L'?R(.08,a1,.01):R(a1,.08,.01),side==='L'?R(.08,a0,.01):R(a0,.08,.01)],'#8a5a38');for(const v of[a0,a1])B2(v-.07,v+.07,0,2.15,'#8a5238','#8a5238','#6a3a24');B2(a0-.07,a1+.07,2.05,2.22,'#a86a48','#8a5238','#6a3a24')};
 VREC=k==='house'&&it.tapete?vpOf(it.tapete,'tapete'):null;const VER=RV==='veranda';if(VER){wl='#f1e4c8';wr='#e6d6b4'}
 if(VER){}else if(PT&&!PTD)pf(c,[R(0,0,0),R(0,RY,0),R(0,RY,WZ),R(0,0,WZ)],wl);else if(PT){pf(c,[R(0,0,0),R(0,DY0,0),R(0,DY0,WZ),R(0,0,WZ)],wl);pf(c,[R(0,DY1,0),R(0,RY,0),R(0,RY,WZ),R(0,DY1,WZ)],wl)}else pf(c,[R(0,0,0),R(0,RY,0),R(0,RY,WZ),R(0,0,WZ)],wl);
 if(PB){for(const[a,e]of SEGB)pf(c,[R(a,0,0),R(e,0,0),R(e,0,BZ),R(a,0,BZ)],wr)}else pf(c,[R(0,0,0),R(RX,0,0),R(RX,0,RZ),R(0,0,RZ)],wr);
 if(!VER&&(tap||b.type==='tanzsaal')){if(!PT)wallPat(c,u,ox,oy,'L',tap||'K');if(!PB)wallPat(c,u,ox,oy,'R',tap||'K')}VREC=null;
 if(wallCol===WOOD||b.type==='gasthaus'){for(let z=.35;z<RZ;z+=.35){if(!PT)ln(c,R(0,0,z),R(0,RY,z),'rgba(50,25,10,.22)',LW*.6);if(!PB)ln(c,R(0,0,z),R(RX,0,z),'rgba(50,25,10,.22)',LW*.6)}}
 pf(c,[R(0,RY,0),R(0,0,0),R(RX,0,0),R(RX,0,.18),R(0,0,.18),R(0,RY,.18)],'#7a4b2e');
 // Wandkronen: halbhohe Wände bekommen eine schmale Abdeckung, volle Wände die dunkle Kante
 if(VER){}else if(PT&&!PTD){pf(c,[R(0,RY,WZ),R(0,0,WZ),R(-.14,0,WZ+.06),R(-.14,RY,WZ+.06)],'#7a4b2e');pf(c,[R(0,RY,0),R(0,RY,WZ),R(-.14,RY,WZ+.06),R(-.14,RY,-.03)],'#3a2f4c')}else if(PT){pf(c,[R(0,DY0,WZ),R(0,0,WZ),R(-.14,0,WZ+.06),R(-.14,DY0,WZ+.06)],'#7a4b2e');pf(c,[R(0,RY,WZ),R(0,DY1,WZ),R(-.14,DY1,WZ+.06),R(-.14,RY,WZ+.06)],'#7a4b2e');pf(c,[R(0,RY,0),R(0,RY,WZ),R(-.14,RY,WZ+.06),R(-.14,RY,-.03)],'#3a2f4c');frame(DY0,DY1,'L')}
 else{pf(c,[R(0,RY,RZ),R(0,0,RZ),R(-.25,-.25,RZ+.25),R(-.25,RY,RZ+.25)],'#5a4a6a');pf(c,[R(0,RY,0),R(0,RY,RZ),R(-.25,RY,RZ+.25),R(-.25,RY,-.05)],'#3a2f4c')}
 if(PB){for(const[a,e]of SEGB)pf(c,[R(a,0,BZ),R(e,0,BZ),R(e,-.14,BZ+.06),R(a,-.14,BZ+.06)],'#7a4b2e');for(const g of GCS)frame(g-.55,g+.55,'B')}
 else pf(c,[R(0,0,RZ),R(RX,0,RZ),R(RX,-.25,RZ+.25),R(PT?-.14:-.25,-.25,RZ+.25)],'#5a4a6a');
 if(!(PLANO&&!PLANO.edgeR))pf(c,[R(RX,0,0),R(RX,0,BZ),R(RX,-.25,BZ+.25),R(RX,-.25,-.05)],'#2e2540');
 if(!PB&&RV!=='treppe'&&RV!=='treppe2'){const W0=1.5,W1=3.0,Z0=1.2,Z1=2.6;const sky=c.createLinearGradient(0,R(W0,0,Z1)[1],0,R(W0,0,Z0)[1]);sky.addColorStop(0,mix('#8fb6e0','#08102a',n));sky.addColorStop(1,mix('#e6eef7','#1b2b52',n));
 pf(c,[R(W0,0,Z0),R(W1,0,Z0),R(W1,0,Z1),R(W0,0,Z1)],sky);
 c.save();c.beginPath();c.moveTo(...R(W0,0,Z0));c.lineTo(...R(W1,0,Z0));c.lineTo(...R(W1,0,Z1));c.lineTo(...R(W0,0,Z1));c.clip();
 if(n>.3){c.fillStyle='#fff';for(let i=0;i<14;i++){const p=R(W0+hsh(i,1)*(W1-W0),0,Z0+.4+hsh(i,2)*(Z1-Z0-.4));c.fillRect(p[0],p[1],1.5,1.5)}}
 if(wx.aur*n>.05){c.globalCompositeOperation='lighter';for(let k2=0;k2<3;k2++){c.strokeStyle=`rgba(80,255,170,${.35*wx.aur*n})`;c.lineWidth=u*.25;c.beginPath();for(let x=W0;x<=W1;x+=.1){const p=R(x,0,Z1-.3-k2*.15+Math.sin(x*3+t*.5+k2)*.12);x===W0?c.moveTo(...p):c.lineTo(...p)}c.stroke()}c.globalCompositeOperation='source-over'}
 c.fillStyle=SNO()?'#f4f8fd':GRASS[SEA][0];c.beginPath();c.moveTo(...R(W0,0,Z0));for(let x=W0;x<=W1+.01;x+=.25)c.lineTo(...R(x,0,Z0+.25+Math.sin(x*4)*.08));c.lineTo(...R(W1,0,Z0));c.fill();
 drawTreeR(c,R((W0+W1)/2+.3,0,Z0+.2),u*.035);
 if(wx.snow>.05||wx.rain>.05){c.fillStyle='#fff';for(let i=0;i<20;i++){const p=R(W0+hsh(i,3)*(W1-W0),0,Z1-((t*(wx.rain>.05?1.5:.3)+hsh(i,4))%1)*(Z1-Z0));c.fillRect(p[0],p[1],wx.rain>.05?1:2,wx.rain>.05?4:2)}}
 c.restore();
 ln(c,R((W0+W1)/2,0,Z0),R((W0+W1)/2,0,Z1),'#f7f1e6',LW*2);ln(c,R(W0,0,(Z0+Z1)/2),R(W1,0,(Z0+Z1)/2),'#f7f1e6',LW*1.6);
 c.strokeStyle='#f7f1e6';c.lineWidth=LW*2.4;c.beginPath();c.moveTo(...R(W0,0,Z0));c.lineTo(...R(W1,0,Z0));c.lineTo(...R(W1,0,Z1));c.lineTo(...R(W0,0,Z1));c.closePath();c.stroke();
 pf(c,[R(W0-.1,0,Z0-.05),R(W1+.1,0,Z0-.05),R(W1+.1,.18,Z0-.05),R(W0-.1,.18,Z0-.05)],'#f7f1e6');
 if((k==='house'||k==='work')&&it.vorhang)vwith(vpOf(it.vorhang,'vorhang'),()=>curtains(c,R,u,ITEM[it.vorhang].s,W0,W1,Z0,Z1));}
 if((PLANO?PLANO.door:!PT)&&RV!=='treppe2'){const D=RY-1.3;pf(c,[R(0,D,0),R(0,D+.9,0),R(0,D+.9,2.1),R(0,D,2.1)],'#8a5236');pf(c,[R(0,D+.15,.2),R(0,D+.75,.2),R(0,D+.75,.95),R(0,D+.15,.95)],'#7a4630');pf(c,[R(0,D+.15,1.15),R(0,D+.75,1.15),R(0,D+.75,1.9),R(0,D+.15,1.9)],'#7a4630');el(c,...R(0,D+.8,1.05),u*.06,u*.06,'#e8b84a',false)}
 const ob=[],L=[];const add=(k2,f)=>ob.push([k2,f]);
 const here=S.p.filter(p=>{const a=A.get(p.id);if(!a||a.path.length)return false;if(k==='house'){const multi=typeof aptCaps==='function'&&aptCaps(b).length>1;if(multi&&a.key==='h'+b.id&&p.home===b.id&&((p.apt||0)===1)!==(RV==='oben'))return false;return a.hide&&(a.key==='h'+b.id&&p.home===b.id||a.key==='v'+b.id)}return a.hide&&(a.key===(k==='work'?'w':'m')+b.id||a.key==='rat'+b.id||k==='meet'&&a.key==='w'+b.id||(k==='work'||k==='meet')&&a.key==='kj'+b.id||(b.type==='schule'&&a.key==='s')||(b.type==='kirche'&&a.key==='k'+b.id)||a.key==='sh'+b.id)||(b.type==='eislauf'&&a.key==='m'+b.id)});
 const asleep=hr<SUNT[SEA][0]-.5||hr>=22,inBed=k==='house'&&typeof homeAct==='function'?here.filter(p=>{if(p.home!==b.id)return false;const x=homeAct(p,g).a;return x==='sleep'||x==='sick'}):(asleep?here:[]),awake=here.filter(p=>!inBed.includes(p));let shown=here;
 if(PSEUDO.has(RV)){pseudoRoom(c,R,u,b,t,n,add,L);shown=[]}
 else if(b.type==='gasthaus'&&(RV==='gk1'||RV==='gk2')){innRoom(c,R,u,b,t,add,L,RV==='gk2'?1:0,hr);shown=[]}
 else if(b.type==='rathaus'&&typeof rhRoom==='function'){rhRoom(c,R,u,b,t,add,L,RV,hr,g);shown=[]}
 else if(k==='house'){if(RV==='kueche'){kitchen(c,R,u,b,t,n,add,L);shown=awake.slice(0,3)}
  else if(RV==='kammer'){const sl=drawBeds(c,R,u,b,t,add,inBed);bedroomDecor(c,R,u,b,t,add,L);shown=[]}
  else if(RV==='stube'){houseItems(c,R,u,b,t,n,add,L,it);houseDecor(c,R,u,b,t,add,L);shown=awake}
  else{const sl=drawBeds(c,R,u,b,t,add,inBed);shown=awake;houseItems(c,R,u,b,t,n,add,L,it);houseDecor(c,R,u,b,t,add,L);if(b.wc&&typeof wcDraw==='function'&&(b.wc.rv||'one')===RV)wcDraw(c,R,u,b,t,add,L)}
  if(k==='house'&&RV!=='kammer'&&RV!=='kueche'&&!PSEUDO.has(RV))FURNSP=roomPlaces(b,hr,it,shown.slice(0,14),g)}
else if(isCare(b)){CARESH=careRoom(c,R,u,b,t,n,add,L,hr);shown=[]}
else if(b.type==='feuerwehr')fwRoom(c,R,u,b,t,n,add,L);
else{workRoom(c,R,u,b,t,n,add,L);if(b.rent&&typeof rentOnTrip==='function')shown=shown.filter(q=>!rentOnTrip(q))}
 const spots=k==='house'?(RV==='kueche'?[[2.6,3.4],[3.6,3.6],[1.8,3.8]]:RV==='stube'?[[2.1,5.1],[3.3,5.0],[4.6,3.3],[1.5,5.5],[2.8,5.6],[5.6,2.2],[5.2,4.6]]:[[2.1,5.4],[3.3,5.3],[4.2,3.3],[1.5,5.9],[2.8,6],[4.4,2.2],[3.6,1.6]]):b.type==='schule'?[[1.8,4.3],[2.6,4.4],[3.4,4.5],[4.2,4.4],[5,4.3],[1.4,3.6]]:b.type==='eislauf'?null:[[2.2,4.2],[3.6,4.4],[4.6,3.7],[1.5,4.6],[4.3,4.75],[2.9,3.9]];
 const fsp=k==='house'&&RV!=='kammer'&&RV!=='kueche'?FURNSP:null;FURNSP=null;
 {const STF=k==='meet'?shown.filter(p=>{const a=A.get(p.id);return a&&a.key==='w'+b.id}):[];if(STF.length){shown=shown.filter(p=>!STF.includes(p));STF.forEach((p,j)=>{const srv=['gasthaus','hafenschenke','biergarten','tanzsaal'].includes(b.type),ch=b.type==='kirche';
  let x=srv?RX*.5+Math.sin(t*.22+j*2.1)*RX*.32:ch?RX*.5:1.1+j*.9,y=srv?RY*.5+Math.cos(t*.17+j*1.3)*RY*.3:ch?1.2:1.2,mv=srv,an=srv?'serve':'chat';
  // 6.04: Im Gasthaus steht die erste Kraft hinter der Theke und geht dorthin, wo gerade ein Gast etwas holt
  if(b.type==='gasthaus'&&j===0&&typeof innKeeper==='function'){const k2=innKeeper(b,t,shown);x=k2[0];y=k2[1];mv=k2[2];an=mv?null:'serve'}
  const q=R(x,y,0),MV=mv,AN=an;RHIT.push({p,x:q[0],y:q[1]-u});add(x+y,()=>person(c,p,q[0],q[1],u/13,AN,t,MV,t*9,true))})}}
 // 6.37 (Finn): Kinder, die mit Vater oder Mutter zur Arbeit kommen (Schlüssel kj…), arbeiten in Gasthaus, Kirche, Tanzsaal usw. nicht mit:
 // Sie sitzen vorn rechts auf Hockern und spielen. In Werkstätten macht das schon der Zweig k==='work' weiter unten.
 if(k!=='work'&&k!=='house'){const KJ=shown.filter(p=>p.kid&&String((A.get(p.id)||{}).key||'').startsWith('kj'));if(KJ.length){shown=shown.filter(p=>!KJ.includes(p));KJ.slice(0,4).forEach((p,j)=>{const x=Math.max(.6,RX-.8-.6*j),y=RY-.75,q=R(x,y,0);
  add(x+y-.01,()=>box(c,R,x-.2,y-.2,x+.2,y+.2,0,.42,'#c08a5a','#a06a40','#7a4b2e'));RHIT.push({p,x:q[0],y:q[1]-u});add(x+y,()=>person(c,p,q[0],q[1],u/13,'sit',t,false,t*9,true))})}}
 let wkI=0,custI=0,kjI=0;const SHN=k==="meet"?(b.type==="kirche"?48:30):14;const SEATS=b.type==='gasthaus'?[...GT.flatMap(([x,y])=>[[x-.62,y+.12],[x+.62,y+.12],[x,y-.45],[x,y+.68]]),[1.95,1.2],[1.95,2.4],[1.95,3.6]]:b.type==='kirche'?[...Array(6)].flatMap((_,r)=>[0,1,2,3].flatMap(k=>[[1.15+k*.95,2.35+r*1.2],[6.95+k*.95,2.35+r*1.2]])):null;shown.slice(0,SHN).forEach((p,i)=>{let x,y,an=null;let ph=null,wmv=false,dk=null;const fq=fsp&&fsp.get(p.id)||(SEATS&&SEATS[i]?[SEATS[i][0],SEATS[i][1],b.type==='kirche'?'pew':b.type==='gasthaus'&&i<20?(cardsAt(b,i,shown.length,g)?(i%4===3?'cardsb':'cards'):(i%4===3?'sitb':'sit')):'chat']:null);if(fq){x=fq[0];y=fq[1];an=fq[2]||null;if(/^(sitb|cardsb)/.test(an||''))ROCC.add(Math.round(x*10)+','+Math.round(y*10));if(an==='play'&&!p.kid)an='chat';if(an==='play')ph=fq[3]||'in';if(b.type==='gasthaus'&&i<20&&typeof innBar==='function'){const ib=innBar(p,t,[x,y]);if(ib){x=ib[0];y=ib[1];if(ib[2]){wmv=true;an=null}else an='chat'}}}else if(b.type==='eislauf'){const a=t*.5+i*1.3;x=3+Math.cos(a)*1.6;y=2.7+Math.sin(a)*1.3;an=SNO()?'skate':'chat'}else{const s=i<spots.length?spots[i]:[.9+((i-spots.length)%6)*.82,1.7+Math.floor((i-spots.length)/6)*.75+((i-spots.length)%2)*.2];x=Math.min(RX-.4,s[0]);y=Math.min(RY-.3,s[1]);
   an=b.type==='tanzsaal'?'dance':k==='work'&&DB(b).out?DB(b).out:'chat';if(k==='work'&&b.type!=='schule'){const ak=String((A.get(p.id)||{}).key||''),ST=typeof wstOf==='function'?wstOf(b):typeof WST!=='undefined'&&WST[b.type];
     if(ak.startsWith('kj')){x=Math.min(RX-.5,.8+.6*kjI);y=RY-.75;kjI++;an='sit';const X=x,Y=y;add(X+Y-.01,()=>box(c,R,X-.2,Y-.2,X+.2,Y+.2,0,.42,'#c08a5a','#a06a40','#7a4b2e'))}
     else if(ak.startsWith('sh')){const C=CUST[b.type]||[[2.2,4.2],[3.2,4.3],[4.2,4.2]],q=C[custI++%C.length];x=q[0];y=q[1];an='chat'}
     else if(ST){const w=stationWalk(wkI++,t,ST,p.id||i);x=w[0];y=w[1];dk=w[4]!=null?w[4]:null;if(w[2]){wmv=true;an=w[3]||null}else an=w[3];if(an==='milk'){an='sit';const X=x,Y=y;add(X+Y-.02,()=>{box(c,R,X-.13,Y-.13,X+.13,Y+.13,0,.32,'#a87a4e','#8a5a36','#6a4126')});add(X+Y+.05,()=>{const q=R(X+.28,Y-.12,0);cyl(c,q[0],q[1],u*.11,u*.2,'#c9ccd6','#9aa0ad');el(c,q[0],q[1]-u*.2,u*.08,u*.035,'#fbfdff',false)})}}
     else if(i<spots.length&&typeof workerWalk==='function'){const w=workerWalk(i,t,spots.slice(0,Math.max(2,Math.min(spots.length,shown.length+2))),p.id||i);if(w){x=Math.min(RX-.4,w[0]);y=Math.min(RY-.3,w[1]);if(w[2]){wmv=true;an=null}}}}}const FLP=an==='shovelL'||an==='peelL';if(FLP)an=an==='peelL'?'peel':'shovel';const q=R(x,y,0),WM=wmv;RHIT.push({p,x:q[0],y:q[1]-u});add(dk!=null?dk:x+y,()=>{PLAYHINT.v=ph;if(FLP){c.save();c.translate(q[0]*2,0);c.scale(-1,1)}try{person(c,p,q[0],q[1],u/13,an,t,WM,t*9,true)}finally{PLAYHINT.v=null;if(FLP)c.restore()}})});
 if(k==='work'&&typeof wandShopDraw==='function')wandShopDraw(c,R,u,b,t,add,custI);
 if(b.type==='gasthaus'&&RV==='one'&&typeof innEvening==='function')innEvening(c,R,u,b,t,add,hr,SEATS,Math.min(shown.length,SHN));
 if(k==='house'&&RV!=='kammer'&&RV!=='kueche'&&!PSEUDO.has(RV))petsRoom(c,R,u,b,t,add);
 ob.sort((a,b2)=>a[0]-b2[0]);for(const o of ob)o[1]();
 if((k==='house'||k==='work')&&it.licht&&ITEM[it.licht]&&ITEM[it.licht].s==='H'&&!PSEUDO.has(RV)){const tp=b.pos&&b.pos.tisch||DEFPOS.tisch;vwith(vpOf(it.licht,'licht'),()=>chandelier(c,R,u,t,n,L,tp[0]+.2,tp[1]+.1))}
 else if(!PSEUDO.has(RV)&&here.length&&n>.1&&!(k==='house'&&it.licht)){const lx=k==='house'?2.6:3,tp=R(lx,2.6,RZ),bp=R(lx,2.6,2.6);ln(c,tp,bp,OUT,LW);el(c,bp[0],bp[1]+u*.08,u*.09,u*.11,asleep&&k==='house'?'#c9c0a0':'#fff2b0');if(!(asleep&&k==='house'))L.push([bp[0],bp[1]+u*.1,110,1])}
 const outside=k==='work'&&DB(b).out&&hr>=7&&hr<17.5?workers(b).filter(p=>{const a=A.get(p.id);return a&&!a.hide&&a.key==='w'+b.id&&!a.path.length&&worksOn(p,Math.floor(g/24)%7,CARE)}).length:0;
 const lamps=L.length;if(PLANO){PLANO.L.push(...L);PLANO.n=n}else{c.fillStyle=`rgba(20,20,60,${.42*n})`;c.fillRect(0,0,w,h)}
 if(!PLANO&&(n>.05||lamps)){c.globalCompositeOperation='lighter';for(const[x,y,r,s,col]of L){const cc=col?hex(col):[255,180,100];const gr=c.createRadialGradient(x,y,0,x,y,r*u/30);gr.addColorStop(0,`rgba(${cc},${.35*s})`);gr.addColorStop(1,`rgba(${cc},0)`);c.fillStyle=gr;c.fillRect(x-r*u/30,y-r*u/30,r*u/15,r*u/15)}c.globalCompositeOperation='source-over'}
 if(asleep&&k==='house'&&here.length&&(RV==='one'||RV==='kammer'||RV==='oben')){c.font=`600 ${u*.4}px Fredoka`;c.fillStyle='rgba(255,255,255,.8)';for(const hb of BHIT){if(!hb.sleep)continue;const f=(t*.4+hb.x*.01)%1;c.globalAlpha=1-f;c.fillText('z',hb.x+u*.3+f*u*.4,hb.y-u*.6-f*u*.8);c.fillText('Z',hb.x+u*.55+f*u*.5,hb.y-u*.9-f*u);c.globalAlpha=1}}
 c.font=`500 ${Math.max(RPANELS?10:13,Math.min(16,u0*.36))}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(255,255,255,.8)';const MP=PLANO?R(RX/2,RY*.62,0):[w/2,h-12];
 if(outside)c.fillText(LANG==='en'?`${outside} working outside the building right now`:`${outside} ${outside===1?'arbeitet':'arbeiten'} gerade draußen vor dem Gebäude`,MP[0],MP[1]);
 else if(isCare(b)&&CARESH>=0){if(!CARESH)c.fillText(tr(RV==='kueche'?(hr>=10.5&&hr<12.3&&gNow()/24%7<5?'Das Mittagessen kocht':'Gerade wird nicht gekocht'):'Gerade niemand im Raum'),MP[0],MP[1]);CARESH=-1}
 else if(!(isCare(b)&&PLANO)&&!(RV==='gk1'||RV==='gk2')&&b.type!=='rathaus'&&!(b.type==='gasthaus'&&typeof innStube==='function'&&innStube(b,g).length)&&!(k==='work'&&typeof wandState==='function'&&(S.wand||[]).some(w=>{const q=wandState(w,g);return q&&q.in==='shop'&&q.b===b}))&&(!PLANO||k!=='house'||RV===RACT)&&(!here.length||(k==='house'&&RV==='kammer'&&!asleep)))c.fillText(tr(k==='house'?(here.length?'Gerade niemand im Zimmer':'Gerade niemand zu Hause'):k==='work'?'Gerade niemand bei der Arbeit':'Gerade ist hier niemand'),MP[0],MP[1]);
 c.textAlign='left';LW=oLW}
function drawTreeR(c,p,s){const o=LW;drawTree(c,p[0],p[1],s,.8,false);LW=o}
function wallPat(c,u,ox,oy,side,s){c.save();c.beginPath();const P=side==='L'?[[0,0],[RY,0],[RY,RZ],[0,RZ]]:[[0,0],[RX,0],[RX,RZ],[0,RZ]];
 const M=side==='L'?[-u,u/2,0,-u,ox,oy]:[u,u/2,0,-u,ox,oy];c.transform(...M);c.moveTo(0,0);for(const p of P)c.lineTo(p[0],p[1]);c.clip();const len=side==='L'?RY:RX;
 if(s==='G'){for(let y=.2;y<RZ;y+=.4)for(let x=.2;x<len;x+=.4){const o=(Math.round(y/.4)%2)*.2;c.fillStyle='#d9473e';c.beginPath();c.arc(x+o,y,.045,0,6.283);c.fill();c.fillStyle='#3e8a5c';c.fillRect(x+o+.04,y-.02,.06,.03)}}
 if(s==='B'){for(let x=0;x<len;x+=.4){c.fillStyle='rgba(60,110,140,.22)';c.fillRect(x,0,.12,RZ);c.fillStyle='rgba(200,150,60,.25)';c.fillRect(x+.22,0,.04,RZ)}}
 if(s==='M'){c.fillStyle='rgba(70,40,20,.25)';c.fillRect(0,0,len,1.2);c.strokeStyle='rgba(50,25,10,.35)';c.lineWidth=.03;for(let x=.4;x<len;x+=.6)c.strokeRect(x-.25,.15,.5,.9);c.fillStyle='rgba(60,30,10,.4)';c.fillRect(0,1.2,len,.06)}
 if(s==='H'){for(let x=0;x<len;x+=.5){c.fillStyle='rgba(255,220,150,.18)';c.fillRect(x,0,.22,RZ)}c.fillStyle='rgba(255,215,140,.35)';for(let y=.4;y<RZ;y+=.8)for(let x=.36;x<len;x+=1){c.beginPath();c.ellipse(x,y,.08,.16,0,0,6.283);c.fill()}}
 if(s==='E'){c.strokeStyle='rgba(80,110,60,.5)';c.lineWidth=.03;for(let x=.3;x<len;x+=.9){c.beginPath();c.moveTo(x,0);for(let y=0;y<RZ;y+=.1)c.lineTo(x+Math.sin(y*3)*.15,y);c.stroke();c.fillStyle='rgba(217,160,184,.6)';for(let y=.4;y<RZ;y+=.7){c.beginPath();c.arc(x+Math.sin(y*3)*.15+.1,y,.06,0,6.283);c.fill()}}}
 if(s==='K'){c.fillStyle='rgba(255,255,255,.08)';for(let x=0;x<len;x+=.6)c.fillRect(x,0,.3,RZ)}
 c.restore()}
function rug(c,s,t){const tp=[3,3];
 if(s==='G'){const cols=['#d9473e','#e3a32b','#3f6fb5','#3e8a5c','#f2ead8'];for(let i=0;i<5;i++){c.fillStyle=cols[i];c.beginPath();c.ellipse(3,3,1.6-i*.28,1.2-i*.21,0,0,6.283);c.fill()}}
 if(s==='B'){c.fillStyle='#2f7f8f';c.fillRect(1,2.4,4,1.2);c.fillStyle='#c98f2b';c.fillRect(1,2.55,4,.12);c.fillRect(1,3.33,4,.12);c.fillStyle='#f2ead8';for(let x=1.3;x<5;x+=.5)c.fillRect(x,2.85,.25,.3)}
 if(s==='M'){// 5.83: Webteppich gestreift mit Fransen (vorher kaum vom Dielenboden zu unterscheiden)
  c.fillStyle='#4f6f8f';c.fillRect(1.6,2,2.8,2);const st=['#e8dcc0','#b8433a','#e8dcc0','#2f4a6a','#e8dcc0','#b8433a','#e8dcc0'];st.forEach((col,i)=>{c.fillStyle=col;c.fillRect(1.6,2.18+i*.26,2.8,.09)});c.strokeStyle='#e8dcc0';c.lineWidth=.04;for(let y=2.05;y<4;y+=.12){c.beginPath();c.moveTo(1.6,y);c.lineTo(1.42,y);c.moveTo(4.4,y);c.lineTo(4.58,y);c.stroke()}}
 if(s==='H'){c.fillStyle='#8a2f3a';c.fillRect(1.5,1.8,3,2.4);c.strokeStyle='#e8c86a';c.lineWidth=.08;c.strokeRect(1.65,1.95,2.7,2.1);c.fillStyle='#2f4772';c.beginPath();c.ellipse(3,3,.55,.4,0,0,6.283);c.fill();c.fillStyle='#e8c86a';c.beginPath();c.ellipse(3,3,.2,.15,0,0,6.283);c.fill()}
 if(s==='E'){c.fillStyle='#c9d6b6';c.beginPath();c.ellipse(3,3,1.7,1.2,0,0,6.283);c.fill();for(let k=0;k<8;k++){const a=k/8*6.283;c.fillStyle=k%2?'#d9a0b8':'#6e7f3a';c.beginPath();c.arc(3+Math.cos(a)*1.2,3+Math.sin(a)*.8,.16,0,6.283);c.fill()}}}
function curtains(c,R,u,s,W0,W1,Z0,Z1){const col={G:'#c84a3a',B:'#f6f2ea',M:'#d8c8a0',H:'#7a1f2e',E:'#7a9a6a'}[s];
 for(const[a,b2]of[[W0-.35,W0+.12],[W1-.12,W1+.35]]){pf(c,[R(a,0,Z1+.3),R(b2,0,Z1+.3),R(b2-.05,0,Z0-.4),R(a+.05,0,Z0-.4)],col);for(let k=1;k<3;k++){const x=a+(b2-a)*k/3;ln(c,R(x,0,Z1+.3),R(x,0,Z0-.4),'rgba(0,0,0,.15)',LW*.6)}}
 if(s==='G'){for(let z=Z0;z<Z1;z+=.2)ln(c,R(W0-.35,0,z),R(W0+.12,0,z),'rgba(255,255,255,.5)',LW*.5)}
 if(s==='H'){pf(c,[R(W0-.4,0,Z1+.45),R(W1+.4,0,Z1+.45),R(W1+.4,0,Z1+.2),R(W0-.4,0,Z1+.2)],col);el(c,...R(W0-.1,0,Z0+.5),u*.08,u*.08,'#e8c86a')}
 ln(c,R(W0-.45,0,Z1+.32),R(W1+.45,0,Z1+.32),'#5a3424',LW*1.6)}
function chandelier(c,R,u,t,n,L,x,y){const top=R(x,y,RZ),p=R(x,y,2.45);ln(c,top,p,OUT,LW);c.beginPath();c.ellipse(p[0],p[1],u*.55,u*.2,0,0,Math.PI);c.fillStyle='#e8c86a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 for(let i=0;i<5;i++){const xx=p[0]-u*.45+i*u*.225,yy=p[1]+u*.12;ln(c,[xx,yy-u*.15],[xx,yy],'#e8c86a',LW);el(c,xx,yy-u*.2,u*.05,u*.08,'#fff6d0',false);c.fillStyle=`rgba(200,240,255,${.6+.4*Math.sin(t*3+i)})`;c.fillRect(xx-1,yy+2,2,u*.12);L.push([xx,yy-u*.2,40,1])}}
function houseItems(c,R,u,b,t,n,add,L,it,opt){it=it||roomItems(b);const pos=opt&&opt.pos||b[IK()[1]]||{},AL=opt&&opt.alias||{};
 const at=sl=>{const p=pos[sl]||DEFPOS[sl],d=ORG[sl],dx=p[0]-d[0],dy=p[1]-d[1];return[(x,y,z)=>R(x+dx,y+dy,z),p]};
 const st=sl=>it[sl]&&ITEM[it[sl]]&&ITEM[it[sl]].s;
 const put=(sl,f)=>{const[Rs,p]=at(sl),key=AL[sl]||sl;const sp=Rs(ORG[sl][0],ORG[sl][1],.5);IHIT.push({sl:key,x:sp[0],y:sp[1]});const pv=RPREV&&RPREV.b===b.id&&RPREV.sl===key,dr=RDRAG&&RDRAG.sl===key;add(p[0]+p[1],()=>{if(pv||dr){const fp=Rs(ORG[sl][0],ORG[sl][1],0);c.save();c.globalAlpha=.35;el(c,fp[0],fp[1],u*.9,u*.45,pv?'#ffcf4a':'#ffffff',false);c.restore()}vwith(vpOf(it[sl],sl),()=>f(Rs,(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,Rs,x0,y0,x1,y1,z0,z1,tp,l,r)))})};
 const legs=(Rs,x0,y0,x1,y1,z,col)=>{for(const[a,bb]of[[x0+.06,y1-.06],[x1-.06,y1-.06],[x1-.06,y0+.06]])ln(c,Rs(a,bb,0),Rs(a,bb,z),col||OUT,LW*1.6)};
 const chairs=(Rs,B,E,front,C,nx,pick)=>{const[x0,y0,x1,y1]=E,cx=(x0+x1)/2,cy=(y0+y1)/2,w=C.w||'#a06a40',d=mix(w,'#000000',.25);nx=nx||1;const xs=[...Array(nx)].map((_,i)=>x0+(x1-x0)*(i+.5)/nx);
  const one=(x,y,ox,oy)=>{legs(Rs,x-.17,y-.17,x+.17,y+.17,.45,d);B(x-.2,y-.2,x+.2,y+.2,.45,.53,w,w,d);if(ox)B(x+ox*.17-.04,y-.2,x+ox*.17+.04,y+.2,.53,1.15,w,w,d);else B(x-.2,y+oy*.17-.04,x+.2,y+oy*.17+.04,.53,1.15,w,w,d)};
  const L2=!front?[...xs.map(x=>[x,y0-.38,0,-1]),[x0-.38,cy,-1,0]]:[[x1+.38,cy,1,0],...xs.map(x=>[x,y1+.38,0,1])];if(pick==='list')return L2;L2.forEach((q,i)=>{if(pick==null||pick===i)one(...q)})};
 if(!opt&&herdHere(b)){const lv=kueOf(b);put('herd',(Rs,B)=>drawHerd(c,Rs,B,u,t,L,lv,n,legs))}
 const s1=st('ofen');if(s1)put('ofen',(Rs,B)=>{const C=SC[s1];const hr0=gNow()%24,fire=n>.1||hr0>=16||hr0<8||SEA===0,fl=.6+.25*Math.sin(t*9)+.15*Math.sin(t*13);
  if(s1==='G'||s1==='E'){const cl=s1==='G'?['#5a9a78','#4f8a6a','#3e7056']:['#f2ead6','#e6dcc2','#cfc2a2'],gl=s1==='G'?'rgba(255,255,255,.35)':'rgba(47,111,143,.55)';
   B(.12,.08,1.3,1.12,0,.22,'#6a5a52','#5a4a44','#4a3c38');B(.2,.15,1.2,1.05,.22,1.95,cl[0],cl[1],cl[2]);
   for(let z=.55;z<1.95;z+=.35){ln(c,Rs(.2,1.05,z),Rs(1.2,1.05,z),gl,LW*.7);ln(c,Rs(1.2,.15,z),Rs(1.2,1.05,z),gl,LW*.7)}
   for(let k=.45;k<1.2;k+=.25){ln(c,Rs(k,1.05,.22),Rs(k,1.05,1.95),gl,LW*.6);ln(c,Rs(1.2,k-.1,.22),Rs(1.2,k-.1,1.95),gl,LW*.6)}
   if(s1==='E')for(let z=.72;z<1.9;z+=.35)for(let k=.32;k<1.2;k+=.25)el(c,...Rs(k,1.05,z),u*.035,u*.035,'#2f6f8f',false);
   B(.1,.05,1.3,1.15,1.95,2.12,cl[1],cl[1],cl[2]);B(.38,.32,1.02,.88,2.12,2.62,cl[0],cl[1],cl[2]);B(.32,.26,1.08,.94,2.62,2.74,cl[1],cl[1],cl[2]);
   if(s1==='E')B(.36,.3,1.04,.9,2.74,2.82,'#d9a0b8','#c98f2b','#a87a24');
   pf(c,[Rs(.48,1.06,.38),Rs(.92,1.06,.38),Rs(.92,1.06,.92),Rs(.48,1.06,.92)],'#2b2238');pf(c,[Rs(.53,1.07,.43),Rs(.87,1.07,.43),Rs(.87,1.07,.87),Rs(.53,1.07,.87)],fire?`rgba(255,${150+fl*60|0},60,.9)`:'#3a2a22');
   for(let k=.6;k<.86;k+=.08)ln(c,Rs(k,1.075,.43),Rs(k,1.075,.87),'rgba(43,34,56,.7)',LW*.5);el(c,...Rs(.95,1.07,.65),u*.035,u*.035,'#e8c86a',false);
   B(1.2,.12,1.58,1.08,.5,.62,'#a06a40','#8a5a36','#7a4b2e');legs(Rs,1.2,.12,1.58,1.08,.5,'#5a3424');
   if(fire){const f=Rs(.7,1.08,.65);L.push([f[0],f[1],70,.8+fl*.2,'#ffa050'])}}
  else if(s1==='B'){const p=Rs(.7,.6,0);B(.25,.15,1.15,1.05,0,.06,'#4a4652','#3a3640','#2e2a34');cyl(c,p[0],p[1]-u*.06,u*.38,u*1.2,'#3a3640','#2b2238');
   for(const z of[.35,.75,1.1]){const q=Rs(.7,.6,z+.06);c.strokeStyle='#8a8494';c.lineWidth=LW*.9;c.beginPath();c.ellipse(q[0],q[1],u*.38,u*.19,0,0,Math.PI);c.stroke()}
   const d0=Rs(.95,.9,.55);pf(c,[[d0[0]-u*.12,d0[1]],[d0[0]+u*.12,d0[1]-u*.06],[d0[0]+u*.12,d0[1]-u*.32],[d0[0]-u*.12,d0[1]-u*.26]],'#2b2238');el(c,d0[0],d0[1]-u*.14,u*.07,u*.06,fire?`rgba(255,${140+fl*80|0},50,1)`:'#5a4a40',false);
   const tp=Rs(.7,.6,1.26);el(c,tp[0],tp[1],u*.4,u*.2,'#4a4652');ln(c,Rs(.7,.6,1.26),Rs(.7,.6,RZ),OUT,LW*3);ln(c,Rs(.7,.6,1.26),Rs(.7,.6,RZ),'#4a4652',LW*1.6);if(fire)L.push([d0[0],d0[1]-u*.14,60,.8,'#ff9a3a'])}
  else if(s1==='M'){B(.3,.3,1.25,1.1,0,.12,null,'#2e2a34','#2b2238');legs(Rs,.32,.32,1.23,1.08,.12,'#2b2238');B(.32,.32,1.22,1.08,.12,1.05,'#3a3640','#4a4652','#2e2a34');
   ln(c,Rs(.32,1.12,.95),Rs(1.22,1.12,.95),'#c98f2b',LW*1.2);ln(c,Rs(1.26,.32,.95),Rs(1.26,1.08,.95),'#c98f2b',LW*1.2);
   pf(c,[Rs(.45,1.085,.25),Rs(1.05,1.085,.25),Rs(1.05,1.085,.75),Rs(.45,1.085,.75)],'#2b2238');ln(c,Rs(.5,1.1,.7),Rs(1,1.1,.7),'#c9ccd6',LW*1.2);
   for(const[x,y]of[[.55,.55],[.95,.85]]){const q=Rs(x,y,1.06);c.strokeStyle='#8a8494';c.lineWidth=LW;c.beginPath();c.ellipse(q[0],q[1],u*.16,u*.08,0,0,6.283);c.stroke()}
   const k=Rs(.55,.55,1.06);cyl(c,k[0],k[1],u*.13,u*.2,'#c9ccd6','#9aa0ad');ln(c,[k[0]+u*.13,k[1]-u*.12],[k[0]+u*.24,k[1]-u*.2],'#9aa0ad',LW*1.2);
   if(fire)for(let i=0;i<3;i++){const ph=(t*.6+i/3)%1;c.fillStyle=`rgba(255,255,255,${.5*(1-ph)})`;c.beginPath();c.arc(k[0]+Math.sin(t*2+i)*u*.06,k[1]-u*(.3+ph*.6),u*(.05+ph*.06),0,6.283);c.fill()}
   ln(c,Rs(.75,.4,1.05),Rs(.75,.4,RZ),OUT,LW*3.4);ln(c,Rs(.75,.4,1.05),Rs(.75,.4,RZ),'#4a4652',LW*1.8)}
  else{B(0,.3,.5,1.7,0,1.9,'#f4f0ea','#efe9e0','#ddd5c8');for(let z=.25;z<1.9;z+=.25)ln(c,Rs(.5,.3,z),Rs(.5,1.7,z),'rgba(160,140,120,.35)',LW*.5);
   pf(c,[Rs(.5,.6,0),Rs(.5,1.4,0),Rs(.5,1.4,1.1),Rs(.5,.6,1.1)],'#2b2238');for(let k=0;k<3;k++){const a=Rs(.5,.75+k*.2,.08),bb=Rs(.5,.95+k*.2,.18);ln(c,a,bb,'#6a4126',LW*2)}
   const f=Rs(.5,1,.3);c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(f[0]-u*.25,f[1]);c.quadraticCurveTo(f[0],f[1]-u*(.6+.1*Math.sin(t*9)),f[0]+u*.25,f[1]);c.fill();c.fillStyle='#ffd56a';c.beginPath();c.moveTo(f[0]-u*.12,f[1]);c.quadraticCurveTo(f[0],f[1]-u*(.35+.08*Math.sin(t*11)),f[0]+u*.12,f[1]);c.fill();L.push([f[0],f[1]-u*.2,90,1,'#ffa050']);
   B(-.05,.2,.62,1.8,1.9,2.05,'#efe9e0','#e8c86a','#d6b45a');const ck=Rs(.3,1,2.05);B(.18,.88,.42,1.12,2.05,2.4,'#6a4126','#7a4b2e','#5a3424');el(c,...Rs(.42,1,2.25),u*.07,u*.07,'#f6f0e6');
   for(const y of[.45,1.55]){const q=Rs(.3,y,2.05);ln(c,q,[q[0],q[1]-u*.25],'#f6f0e6',LW*2);el(c,q[0],q[1]-u*.3,u*.03,u*.05,'#ffd56a',false)}}});
 for(const SL of['sitz','sitz2']){const s2=st(SL);if(SL==='sitz2'&&!s2)continue;put(SL,(Rs,B)=>{const C=s2?SC[s2]:{w:'#a06a40',f:'#b07a4e'};
  if(!s2||s2==='G'){B(.2,2.0,.7,3.8,.45,.6,C.w,C.w,mix(C.w,'#000000',.25));legs(Rs,.2,2.0,.7,3.8,.45,'#5a3424');if(s2)B(.25,2.3,.65,3.0,.6,.7,C.f,C.f,mix(C.f,'#000000',.2))}
  else if(s2==='B'){B(.3,2.0,1.05,3.8,.4,.75,C.f,C.f,mix(C.f,'#000000',.2));B(.2,2.0,.4,3.8,.4,1.5,C.w,C.w,mix(C.w,'#000000',.2));pf(c,[Rs(.4,2.1,.8),Rs(.4,3.7,.8),Rs(.4,3.7,1.4),Rs(.4,2.1,1.4)],C.f);legs(Rs,.3,2,1.05,3.8,.4,C.w)}
  else if(s2==='M'){const d=mix(C.f,'#000000',.2),y0=2.0,y1=3.9;// Ohrenkanapee: durchgehende Lehne mit Ohren (vorher zwei lose Sessel mit verrutschten Lehnen)
   legs(Rs,.25,y0,1.1,y1,.4,'#5a3424');B(.15,y0-.05,.42,y1+.05,.4,1.75,C.f,C.f,d);B(.42,y0-.05,1.1,y0+.12,.4,.95,C.f,C.f,d);B(.42,y0-.05,.72,y0+.12,.95,1.55,C.f,C.f,d);
   B(.42,y0+.12,1.1,y1-.12,.4,.7,mix(C.f,'#ffffff',.08),C.f,d);ln(c,Rs(.42,(y0+y1)/2,.7),Rs(1.1,(y0+y1)/2,.7),'rgba(0,0,0,.25)',LW*.8);
   B(.42,y1-.12,1.1,y1+.05,.4,.95,C.f,C.f,d);B(.42,y1-.12,.72,y1+.05,.95,1.55,C.f,C.f,d)}
  else if(s2==='H'){B(.3,1.9,1.15,3.9,.4,.85,C.f,C.f,mix(C.f,'#000000',.25));B(.15,1.8,.4,4,.4,1.8,C.f,C.f,mix(C.f,'#000000',.25));B(.4,1.8,1.15,1.95,.4,1.2,C.f,C.f,mix(C.f,'#000000',.25));B(.4,3.85,1.15,4,.4,1.2,C.f,C.f,mix(C.f,'#000000',.25));for(let y=2.2;y<3.8;y+=.4)el(c,...Rs(.28,y,1.35),u*.04,u*.04,C.a,false);legs(Rs,.3,1.9,1.15,3.9,.4,C.a)}
  else{const d=mix(C.f,'#000000',.2),lt=mix(C.f,'#ffffff',.18);legs(Rs,.3,2,1.1,3.9,.35,C.w);// Chaiselongue: Lehne zum Kopfende hin ansteigend, Kopfende mit Rolle
   pf(c,[Rs(.42,2.05,.6),Rs(.42,3.35,.6),Rs(.42,3.35,.95),Rs(.42,2.05,1.45)],C.f);pf(c,[Rs(.2,2.05,1.45),Rs(.42,2.05,1.45),Rs(.42,3.35,.95),Rs(.2,3.35,.95)],lt);pf(c,[Rs(.2,3.35,.35),Rs(.42,3.35,.35),Rs(.42,3.35,.95),Rs(.2,3.35,.95)],d);
   B(.42,2.05,1.1,3.9,.35,.62,lt,C.f,d);B(.3,1.9,1.1,2.08,.35,1.05,C.f,C.f,d);{const a=Rs(.3,1.99,1.1),e=Rs(1.1,1.99,1.1);ln(c,a,e,OUT,u*.24);ln(c,a,e,lt,u*.18);el(c,e[0],e[1],u*.09,u*.11,d)}
   el(c,...Rs(.75,2.35,.72),u*.22,u*.1,mix(C.a||'#c98f2b','#ffffff',.3))}})}
 const sg=st('glaube');if(sg){const[gS,gs]=opt?['L',1.2]:wallAt(pos.glaube,sg==='M'||sg==='E'?null:sg==='B'?.35:sg==='G'?1.2:1.3,1.2),WR=(a,z)=>gS==='L'?R(.02,a,z):R(a,.02,z),FR=(a,o,z)=>gS==='L'?R(o,a,z):R(a,o,z);{const hp=sg==='G'||sg==='B'||sg==='M'||sg==='E'?WR(gs,1.7):FR(gs,.25,.9);if(!opt)IHIT.push({sl:'glaube',x:hp[0],y:hp[1]})}
 add(.3,()=>vwith(vpOf(it.glaube,'glaube'),()=>{const W0=WR(gs,1.9),C0=W0;if(RDRAG&&RDRAG.sl==='glaube'){const fp=FR(gs,.3,0);c.save();c.globalAlpha=.4;el(c,fp[0],fp[1],u*.5,u*.25,'#ffffff',false);c.restore()}if(sg==='G'||sg==='B'){const p=sg==='B'?WR(gs,2.1):W0;if(sg==='B'){pf(c,[WR(gs-.25,1.7),WR(gs+.25,1.7),FR(gs,.4,1.7)],'#8a5a36')}ln(c,[p[0],p[1]-u*.1],[p[0],p[1]-u*.75],'#6a4126',LW*2.4);ln(c,[p[0]-u*.18,p[1]-u*.55],[p[0]+u*.18,p[1]-u*.55],'#6a4126',LW*2.2);{const gv=ITEM[it.glaube]&&ITEM[it.glaube].v;if(gv===1){for(let i=0;i<7;i++){const a=i/6*Math.PI;el(c,p[0]+Math.cos(a)*u*.16,p[1]-u*.3+Math.sin(a)*u*.2,u*.03,u*.03,'#b8343a',false)}ln(c,[p[0],p[1]-u*.1],[p[0],p[1]+u*.05],'#b8343a',LW)}else if(gv===2){for(const[dx,dy]of[[-.1,-.62],[-.16,-.68],[-.05,-.7],[.1,-.6],[.15,-.66]])el(c,p[0]+dx*u,p[1]+dy*u,u*.05,u*.025,'#3e7a52',false)}}if(sg==='B'){el(c,p[0]-u*.22,p[1]+u*.05,u*.07,u*.07,'#d9473e',false);el(c,p[0]+u*.22,p[1]+u*.05,u*.07,u*.07,'#ffcf4a',false)}}
  else if(sg==='M'||sg==='E'){const p=C0;pf(c,[[p[0]-u*.25,p[1]-u*.1],[p[0]+u*.25,p[1]+u*.02],[p[0]+u*.25,p[1]-u*.62],[p[0]-u*.25,p[1]-u*.74]],sg==='E'?'#c98f2b':'#6a4126');pf(c,[[p[0]-u*.18,p[1]-u*.16],[p[0]+u*.18,p[1]-u*.06],[p[0]+u*.18,p[1]-u*.56],[p[0]-u*.18,p[1]-u*.66]],sg==='E'?'#e8c86a':'#e8dcc0');el(c,p[0],p[1]-u*.42,u*.07,u*.09,'#f2c9a5',false);if(sg==='E'){el(c,p[0],p[1]+u*.15,u*.05,u*.06,'#d9473e',false);L.push([p[0],p[1]+u*.1,40,.8,'#ffb060'])}}
  else{const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);if(gS==='L')B(.05,gs-.3,.45,gs+.3,0,.9,'#8a5a36','#7a4b2e','#6a3e26');else B(gs-.3,.05,gs+.3,.45,0,.9,'#8a5a36','#7a4b2e','#6a3e26');const q=FR(gs,.25,.9);ln(c,q,[q[0],q[1]-u*.5],'#c98f2b',LW*1.8);ln(c,[q[0]-u*.12,q[1]-u*.35],[q[0]+u*.12,q[1]-u*.35],'#c98f2b',LW*1.6);for(const o of[-.18,.18]){const k=FR(gs+o,.25,.9);ln(c,k,[k[0],k[1]-u*.18],'#f6f0e6',LW*1.6);el(c,k[0],k[1]-u*.22,u*.03,u*.05,'#ffd56a',false)}}}))}
 const sp=st('spiel');if(sp)put('spiel',(Rs,B)=>{if(sp==='G'||sp==='H'){const base=Rs(3.6,4.6,0);if(sp==='H'){c.strokeStyle='#8a5a36';c.lineWidth=LW*2;c.beginPath();c.ellipse(base[0],base[1],u*.4,u*.12,0,0,Math.PI);c.stroke()}else B(3.3,4.45,3.9,4.75,.08,.16,'#a8784e','#8a5a38','#7a4b2e');const bd=Rs(3.6,4.6,.45);el(c,bd[0],bd[1],u*.28,u*.14,sp==='H'?'#f6f0e6':'#c98f5a');el(c,bd[0]+u*.24,bd[1]-u*.16,u*.1,u*.12,sp==='H'?'#f6f0e6':'#c98f5a');for(const o of[-.12,.12])ln(c,[bd[0]+o*u,bd[1]],[bd[0]+o*u,base[1]-u*.05],'#5a3424',LW*1.3)}
  else if(sp==='B'){// Puppenstube als kleines Haus mit Giebel und Fenstern (vorher ein roter Würfel)
  B(3.3,4.35,3.95,4.85,0,.62,'#f6e3b4','#f2ead8','#e2d4b8');pf(c,[Rs(3.95,4.35,.62),Rs(3.95,4.85,.62),Rs(3.625,4.85,.98),Rs(3.625,4.35,.98)],'#b8343a');pf(c,[Rs(3.3,4.85,.62),Rs(3.95,4.85,.62),Rs(3.625,4.85,.98)],'#f2ead8');
  for(const x of[3.45,3.7])pf(c,[Rs(x,4.85,.18),Rs(x+.14,4.85,.18),Rs(x+.14,4.85,.36),Rs(x,4.85,.36)],'#8fb6dd');for(const y of[4.45,4.65])pf(c,[Rs(3.95,y,.18),Rs(3.95,y+.12,.18),Rs(3.95,y+.12,.36),Rs(3.95,y,.36)],'#8fb6dd');pf(c,[Rs(3.58,4.85,.46),Rs(3.67,4.85,.46),Rs(3.67,4.85,.56),Rs(3.58,4.85,.56)],'#d9473e')}else if(sp==='M'){for(let k=0;k<3;k++)B(3.1+k*.38,4.5,3.42+k*.38,4.72,0,.22,['#d9473e','#2f6f8f','#4f8f3a'][k],['#d9473e','#2f6f8f','#4f8f3a'][k],'#2b2238')}else{B(3.2,4.4,4.1,4.8,0,.6,'#c98f5a','#a8784e','#8a5a38');for(let k=0;k<3;k++)el(c,...Rs(3.35+k*.28,4.55,.62),u*.05,u*.05,['#d9473e','#ffcf4a','#4f8f3a'][k],false)}});
 const s3=st('tisch'),TZ=opt?0:tszOf(b),SX=[1,1.45,1.9][TZ];if(s3)put('tisch',(Rs,B)=>{const E0=s3==='G'?[2.1,2.3,3.5,3.5]:s3==='H'?[2.15,2.35,3.45,3.45]:!s3?[2.35,2.45,3.35,3.45]:s3==='E'?[2.25,2.55,3.45,3.45]:[2.0,2.4,3.7,3.6],E=[2.85+(E0[0]-2.85)*SX,E0[1],2.85+(E0[2]-2.85)*SX,E0[3]],Rt=(x,y,z)=>Rs(2.85+(x-2.85)*SX,y,z),Bt=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,Rt,x0,y0,x1,y1,z0,z1,tp,l,r),CC=s3?SC[s3]:{w:'#b07a4e'};((Rs,B)=>{const C=CC;
  if(!s3){legs(Rs,2.4,2.5,3.3,3.4,.7,'#7a4b2e');B(2.35,2.45,3.35,3.45,.7,.82,'#b07a4e','#a06a40','#7a4b2e');for(let k=1;k<4;k++)ln(c,Rs(2.35+k*.25,2.45,.83),Rs(2.35+k*.25,3.45,.83),'rgba(90,50,30,.35)',LW*.5);const bw=Rs(2.85,2.95,.83);el(c,bw[0],bw[1]-u*.03,u*.14,u*.07,'#e8dcc0');return}
  if(s3==='G'){legs(Rs,2.2,2.4,3.4,3.4,.95,'#6a3a26');B(2.1,2.3,3.5,3.5,.95,1.1,'#f6f0e6',C.w,mix(C.w,'#000000',.25));for(let i=0;i<5;i++){ln(c,Rs(2.1+i*.28,2.3,1.11),Rs(2.1+i*.28,3.5,1.11),'rgba(217,71,62,.55)',LW*1.2);ln(c,Rs(2.1,2.3+i*.28,1.11),Rs(3.5,2.3+i*.28,1.11),'rgba(217,71,62,.55)',LW*1.2)}}
  else if(s3==='H'){B(2.2,2.4,3.4,3.4,0,.12,C.w,C.w,mix(C.w,'#000000',.25));ln(c,Rs(2.8,2.9,0),Rs(2.8,2.9,.85),OUT,LW*4);B(2.15,2.35,3.45,3.45,.85,.98,'#f4f0ea','#e6e0d6','#cfc8bc')}
  else{const rx=(s3==='E'?.6:.85)*SX,ry=(s3==='E'?.45:.6)*(1+(SX-1)*.35);ln(c,Rs(2.85,3,0),Rs(2.85,3,.85),OUT,LW*3.2);ln(c,Rs(2.85,3,0),Rs(2.85,3,.85),C.w,LW*1.8);const p=Rs(2.85,3,.85);c.beginPath();c.ellipse(p[0],p[1],u*rx*1.05,u*ry*.75,0,0,6.283);c.fillStyle=C.w;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
   c.beginPath();c.ellipse(p[0],p[1]-u*.04,u*rx*.95,u*ry*.66,0,0,6.283);c.fillStyle=s3==='M'?'#f6f0e6':mix(C.w,'#ffffff',.25);c.fill();if(s3==='E'){c.strokeStyle=C.a;c.lineWidth=LW;c.beginPath();c.ellipse(p[0],p[1]-u*.04,u*rx*.6,u*ry*.4,0,0,6.283);c.stroke()}}
  const s5=st('licht'),VT0=VREC;VREC=vpOf(it.licht,'licht');if(s5&&s5!=='M'&&s5!=='H'){const tz=s3==='G'?1.1:s3==='H'?.98:.85,p=Rs(2.6,2.9,tz);if(s5==='G'){ln(c,p,[p[0],p[1]-u*.35],'#f6f0dc',LW*2);el(c,p[0],p[1]-u*.42,u*.04,u*.07,'#ffd56a',false);el(c,p[0],p[1],u*.1,u*.04,'#c98f2b');L.push([p[0],p[1]-u*.4,60,1])}
   else if(s5==='B'){el(c,p[0],p[1],u*.12,u*.05,'#8a5a36');c.fillStyle='rgba(255,240,200,.85)';c.beginPath();c.ellipse(p[0],p[1]-u*.32,u*.1,u*.2,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();L.push([p[0],p[1]-u*.32,90,1])}
   else{ln(c,p,[p[0],p[1]-u*.4],'#6e7f3a',LW*2);c.beginPath();c.moveTo(p[0]-u*.3,p[1]-u*.35);c.quadraticCurveTo(p[0],p[1]-u*.8,p[0]+u*.3,p[1]-u*.35);c.closePath();c.fillStyle='#e8a84a';c.fill();c.strokeStyle=OUT;c.stroke();for(let k=-2;k<=2;k++)el(c,p[0]+k*u*.12,p[1]-u*.36,u*.035,u*.035,['#d9a0b8','#6aa0c9','#e8c86a'][(k+2)%3],false);L.push([p[0],p[1]-u*.45,90,1,'#ffc070'])}}VREC=VT0})(Rt,Bt)});
 // 5.99: Jeder Stuhl mit eigener Tiefe: Die hinteren stehen hinter den Sitzenden, bei den vorderen ist die Lehne vor ihnen
 if(s3){const E0=s3==='G'?[2.1,2.3,3.5,3.5]:s3==='H'?[2.15,2.35,3.45,3.45]:!s3?[2.35,2.45,3.35,3.45]:s3==='E'?[2.25,2.55,3.45,3.45]:[2.0,2.4,3.7,3.6],E=[2.85+(E0[0]-2.85)*SX,E0[1],2.85+(E0[2]-2.85)*SX,E0[3]],CC=SC[s3],[Rs0,tp0]=at('tisch'),ddx=tp0[0]-ORG.tisch[0],ddy=tp0[1]-ORG.tisch[1],B0=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,Rs0,x0,y0,x1,y1,z0,z1,tp,l,r);
  for(const fr of[0,1])chairs(Rs0,B0,E,fr,CC,1+TZ,'list').forEach((q,i)=>add(q[0]+q[1]+ddx+ddy+(fr?.22:-.22),()=>{CHNB=!!fr&&ROCC.has(Math.round((q[0]+ddx)*10)+','+Math.round((q[1]+ddy)*10));vwith(vpOf(it.tisch,'tisch'),()=>chairs(Rs0,B0,E,fr,CC,1+TZ,i));CHNB=false}))}
 const s5=st('licht');if(s5==='M')put('licht',(Rs,B)=>{const b0=Rs(1.55,1.45,0),tp=Rs(1.55,1.45,1.9);el(c,b0[0],b0[1],u*.18,u*.08,'#5a4a3a');ln(c,b0,tp,OUT,LW*2.4);ln(c,b0,tp,'#c98f2b',LW);c.beginPath();c.moveTo(tp[0]-u*.3,tp[1]+u*.05);c.lineTo(tp[0]-u*.12,tp[1]-u*.3);c.lineTo(tp[0]+u*.12,tp[1]-u*.3);c.lineTo(tp[0]+u*.3,tp[1]+u*.05);c.closePath();c.fillStyle='#e8d9b0';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();L.push([tp[0],tp[1]-u*.1,90,1])});
 const s6=st('musik');if(s6)put('musik',(Rs,B)=>{const C=SC[s6];
  if(s6==='G'){// Zither auf einem Tischchen (vorher eine Kiste am Boden)
   legs(Rs,4.9,1.2,5.7,2.1,.72,mix(C.w,'#000000',.3));B(4.9,1.2,5.7,2.1,.72,.82,C.w,C.w,mix(C.w,'#000000',.25));B(5.0,1.32,5.6,1.98,.82,.92,'#c98f5a','#b07a4e','#8a5a38');const z=[Rs(5.05,1.4,.93),Rs(5.55,1.4,.93),Rs(5.55,1.9,.93),Rs(5.05,1.9,.93)];el(c,...lerp(z[0],z[2],.5),u*.08,u*.04,'#3a2418',false);for(let k=0;k<6;k++)ln(c,lerp(z[0],z[3],.1+k*.16),lerp(z[1],z[2],.1+k*.16),'#f2ead8',LW*.45)}
  else if(s6==='B'){ln(c,Rs(5.3,1.7,0),Rs(5.3,1.7,.9),OUT,LW*3);B(5.05,1.45,5.55,1.95,.9,1.25,C.f,C.w,mix(C.w,'#000000',.2));const p=Rs(5.3,1.7,1.25);ln(c,p,[p[0],p[1]-u*.25],OUT,LW);el(c,p[0],p[1]-u*.3,u*.06,u*.08,'#d9a0b8')}
  else if(s6==='M'){B(4.9,1.3,5.7,2.1,0,.75,C.w,C.w,mix(C.w,'#000000',.25));B(5.0,1.4,5.6,2.0,.75,1.0,'#a06a40','#a06a40','#7a4b2e');{const tt=Rs(5.3,1.7,1.0);el(c,tt[0],tt[1],u*.26,u*.13,'#2b2238');el(c,tt[0],tt[1],u*.06,u*.03,'#d9473e',false)}
   // Trichter: gebogener Hals aus dem Kasten, vorn eine runde Öffnung (vorher ein flaches Dreieck)
   const hb=Rs(5.5,1.5,1.0),q=[hb[0]+u*.05,hb[1]-u*.45],m=[hb[0]+u*.42,hb[1]-u*.98],dx=m[0]-q[0],dy=m[1]-q[1],dl=Math.hypot(dx,dy),px=-dy/dl,py=dx/dl,ra=u*.34,ang=Math.atan2(py,px);
   ln(c,hb,q,OUT,LW*3.2);ln(c,hb,q,'#b8862e',LW*1.8);c.beginPath();c.moveTo(q[0]+px*u*.05,q[1]+py*u*.05);c.lineTo(m[0]+px*ra,m[1]+py*ra);c.lineTo(m[0]-px*ra,m[1]-py*ra);c.lineTo(q[0]-px*u*.05,q[1]-py*u*.05);c.closePath();c.fillStyle='#d9a848';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
   c.beginPath();c.ellipse(m[0],m[1],ra,ra*.5,ang,0,6.283);c.fillStyle='#e8c070';c.fill();c.stroke();c.beginPath();c.ellipse(m[0]+dx/dl*u*.03,m[1]+dy/dl*u*.03,ra*.7,ra*.33,ang,0,6.283);c.fillStyle='#7a5418';c.fill()}
  else if(s6==='H'){// Klavier: Korpus hinten, Tastatur auf der sichtbaren Vorderseite (+x), Deckel über den Tasten
   const wd='#3a2a2a';B(4.95,.8,5.45,2.6,0,1.9,'#4a3434','#4a3434','#2e2020');B(5.45,.85,5.9,2.55,.15,.85,null,'#3e2c2c','#2e2020');
   B(5.45,.85,5.9,2.55,.85,.95,'#f6f2ea','#e8e2d6','#d8d2c6');for(let k=0;k<=13;k++){const y=.85+k*1.7/13;ln(c,Rs(5.5,y,.951),Rs(5.9,y,.951),'rgba(43,34,56,.55)',LW*.5)}
   for(let k=0;k<13;k++){if([2,6,9].includes(k%7))continue;const y=.85+(k+1)*1.7/13;B(5.45,y-.04,5.68,y+.04,.95,1.0,wd,wd,wd)}
   B(5.45,.85,5.52,2.55,.95,1.22,wd,wd,'#241818');for(const y of[1.0,2.4])ln(c,Rs(5.85,y,0),Rs(5.85,y,.15),'#c98f2b',LW*1.6);const cs=Rs(5.2,1.1,1.9);cyl(c,cs[0],cs[1],u*.06,u*.22,'#f6f0dc','#f6f0dc');el(c,cs[0],cs[1]-u*.28,u*.03,u*.05,'#ffd56a',false)}
  else{// Harfe: Sockel, Säule vorn, geschwungener Hals, schräger Resonanzkörper, Saiten
   const P=(y,z)=>Rs(5.3,y,z),gd='#d9a848',wd='#b07a4e';B(5.05,1.45,5.55,2.6,0,.16,wd,'#a06a40','#7a4b2e');
   const sb=[P(2.5,.16),P(2.22,.16),P(1.92,2.02),P(2.04,2.08)];pf(c,sb,wd);ln(c,lerp(sb[1],sb[0],.5),lerp(sb[2],sb[3],.5),'rgba(60,30,10,.35)',LW*.8);
   const nk=t2=>{const a=P(1.58,2.42),cc=P(1.95,2.62),e=P(2.0,2.06);const s=1-t2;return[s*s*a[0]+2*s*t2*cc[0]+t2*t2*e[0],s*s*a[1]+2*s*t2*cc[1]+t2*t2*e[1]]};
   for(let k=1;k<9;k++){const top=nk(k/9),bot=lerp(sb[1],sb[2],1-k/9);ln(c,top,[bot[0],bot[1]],'rgba(255,250,230,.85)',LW*.45)}
   c.beginPath();const a0=nk(0);c.moveTo(...a0);for(let k=1;k<=12;k++)c.lineTo(...nk(k/12));c.strokeStyle=OUT;c.lineWidth=LW*3.4;c.stroke();c.strokeStyle=gd;c.lineWidth=LW*2;c.stroke();
   const c0=P(1.58,.16),c1=P(1.58,2.45);ln(c,c0,c1,OUT,LW*3.8);ln(c,c0,c1,gd,LW*2.4);el(c,c1[0],c1[1]-u*.04,u*.09,u*.07,gd);el(c,c0[0],c0[1]-u*.04,u*.1,u*.05,gd)}
  if(n<.5||true){const nt=Rs(5.3,1.6,2+((t*.5)%1)*.6);c.font=`${u*.3}px serif`;c.fillStyle=`rgba(43,34,56,${(1-(t*.5)%1)*.8})`;c.fillText('♪',nt[0],nt[1])}});
 const s7=st('schrank');if(s7)put('schrank',(Rs,B)=>{const C=SC[s7];
  if(s7==='G'){B(3.4,.1,4.8,.7,0,2.3,mix(C.w,'#000000',.3),'#4f7aa8','#3f6596');for(const x of[3.75,4.45]){const p=Rs(x,.7,1.3);el(c,p[0],p[1],u*.14,u*.18,'#e8c86a',false);el(c,p[0],p[1],u*.07,u*.09,'#d9473e',false)}ln(c,Rs(4.1,.7,0),Rs(4.1,.7,2.3),OUT,LW)}
  else if(s7==='B'){B(3.4,.1,4.8,.65,0,1.05,C.w,C.w,mix(C.w,'#000000',.25));for(let z=.3;z<1;z+=.33)ln(c,Rs(3.45,.65,z),Rs(4.75,.65,z),OUT,LW*.6);const v=Rs(4.1,.4,1.05);cyl(c,v[0],v[1],u*.12,u*.3,'#f2ead6','#3e7a52')}
  else if(s7==='M'){B(3.4,.1,4.8,.6,0,2.4,mix(C.w,'#ffffff',.14),C.w,mix(C.w,'#000000',.25));for(let z=.25;z<2.4;z+=.55){pf(c,[Rs(3.4,.6,z),Rs(4.8,.6,z),Rs(4.8,.6,z+.05),Rs(3.4,.6,z+.05)],'#3a2418');for(let i=0;i<9;i++)pf(c,[Rs(3.48+i*.145,.58,z+.06),Rs(3.6+i*.145,.58,z+.06),Rs(3.6+i*.145,.58,z+.42),Rs(3.48+i*.145,.58,z+.42)],['#8a2f3a','#2f4772','#3e7a52','#c98f2b','#6a4126'][(i+z*7|0)%5],false)}}
  else if(s7==='H'){B(3.4,.1,4.8,.65,0,2.4,C.w,C.w,mix(C.w,'#000000',.25));pf(c,[Rs(3.55,.65,.9),Rs(4.65,.65,.9),Rs(4.65,.65,2.25),Rs(3.55,.65,2.25)],'rgba(190,220,240,.55)');for(let z=1.15;z<2.2;z+=.45)for(let i=0;i<4;i++)el(c,...Rs(3.7+i*.26,.6,z),u*.08,u*.04,'#f6f2ea',false)}
  else{const d=mix(C.w,'#000000',.25);B(3.4,.1,4.8,.65,0,1.0,C.w,C.w,d);for(const z of[.35,.68])ln(c,Rs(3.45,.65,z),Rs(4.75,.65,z),OUT,LW*.6);for(const x of[3.75,4.45])for(const z of[.2,.53])el(c,...Rs(x,.65,z),u*.04,u*.04,C.a,false);
   pf(c,[Rs(3.4,.65,1.0),Rs(4.8,.65,1.0),Rs(4.8,.42,1.32),Rs(3.4,.42,1.32)],mix(C.w,'#ffffff',.15));pf(c,[Rs(4.8,.65,1.0),Rs(4.8,.42,1.32),Rs(4.8,.42,1.0)],d);
   B(3.45,.1,4.75,.42,1.32,2.25,C.w,C.w,d);pf(c,[Rs(3.6,.42,1.45),Rs(4.05,.42,1.45),Rs(4.05,.42,2.1),Rs(3.6,.42,2.1)],'rgba(190,220,240,.55)');pf(c,[Rs(4.15,.42,1.45),Rs(4.6,.42,1.45),Rs(4.6,.42,2.1),Rs(4.15,.42,2.1)],'rgba(190,220,240,.55)');
   B(3.38,.05,4.82,.5,2.25,2.38,mix(C.w,'#ffffff',.1),C.w,d);const tp=Rs(4.1,.28,2.38);c.beginPath();c.moveTo(tp[0]-u*.35,tp[1]);c.quadraticCurveTo(tp[0],tp[1]-u*.4,tp[0]+u*.35,tp[1]);c.closePath();c.fillStyle=C.w;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,tp[0],tp[1]-u*.15,u*.05,u*.05,C.a,false)}});
 const s8=st('wand');if(s8){const wd0={G:1.5,B:2.75,M:1.6,H:2.85}[s8]||2.8,[wS,ws]=opt?['L',wd0]:wallAt(pos.wand,wd0,wd0),WRw=(a,z)=>wS==='L'?R(0,a-wd0+ws,z):R(a-wd0+ws,0,z);{const hp=WRw(wd0,2.5);if(!opt)IHIT.push({sl:'wand',x:hp[0],y:hp[1]})}
 add(0,()=>vwith(vpOf(it.wand,'wand'),()=>{const R=(x0,a,z)=>WRw(a,z);const Q=(y0,y1,z0,z1)=>[R(0,y0,z0),R(0,y1,z0),R(0,y1,z1),R(0,y0,z1)];if(RDRAG&&RDRAG.sl==='wand'){const fp=WRw(wd0,.02);c.save();c.globalAlpha=.4;el(c,fp[0],fp[1],u*.5,u*.25,'#ffffff',false);c.restore()}
  if(s8==='G'){const p=R(0,1.5,2.6);pf(c,[[p[0]-u*.3,p[1]+u*.15],[p[0],p[1]-u*.3],[p[0]+u*.3,p[1]-u*.15],[p[0]+u*.3,p[1]+u*.4],[p[0]-u*.3,p[1]+u*.55]],'#7a4b2e');el(c,p[0],p[1]+u*.15,u*.13,u*.13,'#f7f1e6');const a=Math.sin(t*3)*.4;ln(c,[p[0],p[1]+u*.55],[p[0]+Math.sin(a)*u*.4,p[1]+u*.55+Math.cos(a)*u*.4],OUT,LW)}
  else if(s8==='B'){for(let k=0;k<3;k++){const q=Q(2+k*.5,2.4+k*.5,2.2+(k%2)*.3,2.75+(k%2)*.3);pf(c,q,'#f6f0e2');const m=lerp(q[0],q[2],.5);el(c,m[0],m[1],u*.1,u*.14,'#2b2238',false)}}
  else if(s8==='M'){pf(c,Q(1.35,1.85,1.4,3),'#6a4126');el(c,...R(0,1.6,2.7),u*.16,u*.16,'#f7f1e6');const a=Math.sin(t*2.2)*.3,p=R(0,1.6,2.4);ln(c,p,[p[0]+Math.sin(a)*u*.25,p[1]+u*.55],'#e8c86a',LW);el(c,p[0]+Math.sin(a)*u*.25,p[1]+u*.6,u*.07,u*.07,'#e8c86a')}
  else if(s8==='H'){pf(c,Q(2.1,3.6,2,3),'#e8c86a');pf(c,Q(2.22,3.48,2.1,2.88),'#8fb6dd');pf(c,[R(0,2.22,2.1),R(0,3.48,2.1),R(0,3.48,2.4),R(0,2.8,2.6),R(0,2.22,2.35)],'#3e8a5c',false)}
  else{pf(c,Q(2.3,3.3,1.9,3.05),'#6e7f3a');pf(c,Q(2.4,3.2,2,2.95),'#efe2c4');const m=R(0,2.8,2.5);el(c,m[0],m[1]-u*.15,u*.12,u*.14,'#d9a0b8',false);c.strokeStyle='#6e7f3a';c.lineWidth=LW;c.beginPath();c.moveTo(m[0],m[1]);c.quadraticCurveTo(m[0]-u*.2,m[1]+u*.2,m[0]+u*.05,m[1]+u*.35);c.stroke()}}))}
 if(!opt)for(const k of Object.keys(it)){if(!k.includes('#'))continue;const bs=k.split('#')[0];if(!ORG[bs]||!ITEM[it[k]])continue;const pp=pos[k]||[clamp(DEFPOS[bs][0]+1.6,.4,FURNMAX),clamp(DEFPOS[bs][1]+.8,.4,RY-.4)];houseItems(c,R,u,b,t,n,add,L,{[bs]:it[k]},{pos:{[bs]:pp},alias:{[bs]:k}})}
}
