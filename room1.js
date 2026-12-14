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
