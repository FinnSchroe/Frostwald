// ---------- Karte, Wege, Zustand, Simulation ----------
let OFF=0;
const now=()=>Date.now()+OFF;
const gOf=t=>(t-new Date(t).getTimezoneOffset()*60000)/GHMS;
const gNow=()=>gOf(now());
let RNGF=Math.random;const rnd=()=>RNGF(),pick=a=>a[rnd()*a.length|0];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const hsh=(a,b)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NB=[[1,0],[-1,0],[0,1],[0,-1]];
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// Raster mit beweglichen Grenzen
let GX0=0,GY0=0,GW=N,GH=N,NN=N*N,TT,ELEV,TREE,TV,ROAD,BRIDGE,OCC,PLZ;
function alloc(){NN=GW*GH;TT=new Uint8Array(NN);ELEV=new Uint8Array(NN);TREE=new Uint8Array(NN);TV=new Float32Array(NN);ROAD=new Uint8Array(NN);BRIDGE=new Uint8Array(NN);OCC=new Int32Array(NN);PLZ=new Uint8Array(NN)}
alloc();
const inMap=(x,y)=>x>=GX0&&y>=GY0&&x<GX0+GW&&y<GY0+GH;
const ix=(x,y)=>(x-GX0)+(y-GY0)*GW;
const tX=i=>i%GW+GX0,tY=i=>(i/GW|0)+GY0;
const START=[22,26];let POND=[15,40];
function h2(s,x,y){const v=Math.sin(x*127.1+y*311.7+(s%9973)*.731)*43758.5453;return v-Math.floor(v)}
function vn(s,x,y,st){const fx=x/st,fy=y/st,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty);return(h2(s,x0,y0)*(1-sx)+h2(s,x0+1,y0)*sx)*(1-sy)+(h2(s,x0,y0+1)*(1-sx)+h2(s,x0+1,y0+1)*sx)*sy}
function genTile(x,y){const g=genTile0(x,y);if(S.seaDir){const v=seaV(x,y);if(v>=0)return[4,0,0];if(v>=-1.8)return[g[0],0,g[2]===4?4:0]}return g}
function genTile0(x,y){const sd=S.seed,ph=S.ph,dS=Math.hypot(x-START[0],y-START[1]);
 const n1=vn(sd+1,x,y,9),n2=vn(sd+2,x,y,4),n3=vn(sd+3,x,y,6),n4=vn(sd+4,x,y,5),big=vn(sd+6,x,y,22);
 const m=n1*.5+n2*.16+Math.max(0,1-Math.hypot(x-4,y-5)/24)*.8+Math.max(0,1-Math.hypot(x-52,y-51)/15)*.62+Math.max(0,1-Math.hypot(x-51,y-6)/12)*.5+Math.max(0,big-.52)*1.8*clamp((dS-34)/20,0,1);
 let el=m>.97?3:m>.85?2:m>.73?1:0,tt=0,tr=0;
 // Der Fluss läuft immer quer zur Küste und mündet ins Meer (bei Meer im Südosten oder Nordwesten liegt er waagerecht; gilt für neue Dörfer)
 const hz=S.rv2&&(S.seaDir==='se'||S.seaDir==='nw'),ra=hz?x:y,rb=hz?y:x,cx=Math.round(38+Math.sin(ra*.16+ph)*5+Math.sin(ra*.05+ph*2)*4);
 if(rb>=cx-4&&rb<=cx+3){if(rb>=cx-1&&rb<=cx)tt=1;el=Math.min(el,Math.abs(rb-cx)>2?1:0)}
 const dp=((x-POND[0])/3.2)**2+((y-POND[1])/2.3)**2;if(dp<1)tt=1;if(dp<2.5)el=0;
 const lk=vn(sd+7,x,y,11);if(dS>34&&lk<.14){tt=1;el=0}else if(dS>34&&lk<.2)el=0;
 if(dS<5+n2*2.5)return[dS<5?0:tt,0,0];
 if(!tt&&el<2){let den=clamp(n3*1.5-.05,0,.94);if(el)den*=.3;if(Math.abs(rb-cx)<=2)den*=.4;if(dp<2.2||lk<.2&&dS>34)den*=.4;if(h2(sd+9,x,y)<den)tr=n4>.64?2:1;else if(h2(sd+11,x,y)<.02)tr=4}
 return[tt,el,tr]}
function legacyGen(seed){const L=56,R=rng(seed),ng=st=>{const n=Math.ceil(L/st)+2,g=[];for(let i=0;i<n*n;i++)g.push(R());return(x,y)=>{const fx=x/st,fy=y/st,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty),v=(a,b)=>g[a+b*n];return(v(x0,y0)*(1-sx)+v(x0+1,y0)*sx)*(1-sy)+(v(x0,y0+1)*(1-sx)+v(x0+1,y0+1)*sx)*sy}};
 const n1=ng(9),n2=ng(4);ng(6);ng(5);const tt=new Uint8Array(L*L),el=new Uint8Array(L*L);
 for(let y=0;y<L;y++)for(let x=0;x<L;x++){R();const m=n1(x,y)*.5+n2(x,y)*.16+Math.max(0,1-Math.hypot(x-4,y-5)/24)*.8+Math.max(0,1-Math.hypot(x-52,y-51)/15)*.62+Math.max(0,1-Math.hypot(x-51,y-6)/12)*.5;el[x+y*L]=m>.97?3:m>.85?2:m>.73?1:0}
 const ph=R()*6;for(let y=0;y<L;y++){const cx=Math.round(38+Math.sin(y*.16+ph)*5+Math.sin(y*.05+ph*2)*4);for(let x=cx-4;x<=cx+3;x++){if(x<0||x>=L)continue;const i=x+y*L;if(x>=cx-1&&x<=cx)tt[i]=1;el[i]=Math.min(el[i],Math.abs(x-cx)>2?1:0)}}
 const px=13+(R()*4|0),py=38+(R()*4|0);for(let y=py-4;y<=py+4;y++)for(let x=px-5;x<=px+5;x++){if(x<0||y<0||x>=L||y>=L)continue;const d=((x-px)/3.2)**2+((y-py)/2.3)**2;if(d<1)tt[x+y*L]=1;if(d<2.5)el[x+y*L]=0}
 for(let y=0;y<L;y++)for(let x=0;x<L;x++){const dS=Math.hypot(x-START[0],y-START[1]);if(dS<5+n2(x,y)*2.5){el[x+y*L]=0;if(dS<5)tt[x+y*L]=0}}
 return{tt,el,ph,pond:[px,py]}}
function fillTiles(x0,y0,x1,y1){for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=ix(x,y),g=genTile(x,y);TT[i]=g[0];ELEV[i]=g[1];TREE[i]=g[2]}}
function expandMap(dir,n){const o={TT,ELEV,TREE,ROAD,BRIDGE},ox=GX0,oy=GY0,ow=GW,oh=GH;
 if(dir==='nw'){GX0-=n;GW+=n}if(dir==='se')GW+=n;if(dir==='ne'){GY0-=n;GH+=n}if(dir==='sw')GH+=n;alloc();
 for(let y=GY0;y<GY0+GH;y++)for(let x=GX0;x<GX0+GW;x++){const i=ix(x,y);TV[i]=h2(S.seed+5,x,y);
  if(x>=ox&&y>=oy&&x<ox+ow&&y<oy+oh){const j=(x-ox)+(y-oy)*ow;TT[i]=o.TT[j];ELEV[i]=o.ELEV[j];TREE[i]=o.TREE[j];ROAD[i]=o.ROAD[j];BRIDGE[i]=o.BRIDGE[j]}
  else{const g=genTile(x,y);TT[i]=g[0];ELEV[i]=g[1];TREE[i]=g[2]}}
 for(const b of S.b)occupy(b,true);S.bounds=[GX0,GY0,GW,GH];rebuildNet()}
// 6.29 (Finn): Land erschließen wächst mit den Baupreisen (priceT wie bei Gewerben), sonst kostet es später weniger als eine Kate
const expCost=()=>Math.round(150*Math.pow(1.4,S.exp||0)*Math.max(1,priceT()));

// Zustand & Zeit
let S=null,netVer=0,ROADS=[],ROOTM=null,SEA=0,SNOWV=1;
const byId=id=>S.b.find(b=>b.id===id);
const built=b=>now()>=b.done&&!b.burn;
const pop=()=>S.p.length;
const adults=()=>S.p.filter(p=>!p.kid);
const pName=p=>`${p.first} ${p.sur}`;
// Drehung: ungerade Drehungen tauschen Breite und Tiefe
const DTC={};function DT(type,rot){if(!(rot&1))return BT[type];let o=DTC[type];if(!o){const d=BT[type];o=Object.create(d);o.w=d.h;o.h=d.w;DTC[type]=o}return o}
const DB=b=>DT(b.type,b.rot||0);
const stage=()=>{let s=STAGES[0][1];for(const[n,t]of STAGES)if(pop()>=n)s=t;return s};
const weekAbs=g=>Math.floor(g/168);
const yWeek=w=>((w+S.yoff)%52+52)%52;
const seasonOf=w=>Math.floor(yWeek(w)/13);
const ageOf=p=>Math.max(0,Math.floor((weekAbs(gNow())-p.born)/52));
const nDays=p=>p.wd.filter(Boolean).length+(typeof dutyDays==='function'&&S&&S.kgroups&&S.kgroups.length?dutyDays(p).filter(d=>!p.wd[d]).length:0)+(typeof icDays==='function'&&p.job?(ds=>ds.filter(d=>!p.wd[d]).length-(ds.length?1:0))(icDays(p)):0);
let COLDV=1,GBL=null;
function updSeason(){const g=gNow(),yw=yWeek(weekAbs(g)),fr=(g/168)%1;SEA=Math.floor(yw/13);const y=yw+fr;SNOWV=yw<=11?1:y<14?clamp(1-(y-12)/2,0,1):y>=49.5?clamp((y-49.5)/2.5,0,1):0;
 COLDV=y<13?1:y<21?1-(y-13)/8:y<38?0:clamp((y-38)/12,0,1);const k=yw%13+fr,f=k>=9?clamp((k-9)/4,0,1):0,nx=(SEA+1)%4;GBL=[0,1].map(j=>{const A=hex(GRASS[SEA][j]),B=hex(GRASS[nx][j]);return A.map((v,i)=>v+(B[i]-v)*f)})}
const walkable=i=>ROAD[i]>0||PLZ[i]===1;
const WET=i=>TT[i]===1||TT[i]===3||TT[i]===4;
const passable=(x,y)=>{if(!inMap(x,y))return false;const i=ix(x,y);return ELEV[i]===0&&(!TT[i]||BRIDGE[i])&&(!OCC[i]||PLZ[i])&&!yardAt(i)};
function bTiles(b){const d=DB(b),t=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)t.push([b.x+i,b.y+j]);for(const e of b.ext||[])t.push(e);return t}
function occupy(b,on){const d=DB(b);for(const[x,y]of bTiles(b)){if(!inMap(x,y))continue;const k=ix(x,y);OCC[k]=on?b.id:0;PLZ[k]=on&&d.plaza?1:0;if(on){TREE[k]=0;if(d.plaza||ROAD[k]<3)ROAD[k]=0}}}
function entOf(type,x,y,self,rot){rot=rot||0;const d=DT(type,rot);if(d.kind==='deco')return null;const c=[];
 const ord=n=>{const o=[];const m=Math.floor((n-1)/2);for(let k=0;k<n;k++){const a=m+(k%2?-(k+1)/2:k/2);if(a>=0&&a<n&&!o.includes(a))o.push(a)}for(let a=0;a<n;a++)if(!o.includes(a))o.push(a);return o};
 const G={L:ord(d.w).map(i=>[x+i,y+d.h,'L']),R:ord(d.h).map(j=>[x+d.w,y+j,'R']),T:ord(d.w).map(i=>[x+i,y-1,'B']),K:ord(d.h).map(j=>[x-1,y+j,'B'])},pref=[['L','R','T','K'],['R','L','K','T'],['T','K','L','R'],['K','T','R','L']][rot&3];
 const okT=([a,b])=>{if(!inMap(a,b))return false;const k=ix(a,b);return ELEV[k]===0&&(!TT[k]||BRIDGE[k])&&(!OCC[k]||OCC[k]===self||PLZ[k])&&!yardAt(k)};
 // Erst nur das Feld direkt vor der gezeichneten Tür, damit der Weg wirklich an der Tür ankommt
 // Die Drehung bestimmt die Seite: 0 vorne links, 1 vorne rechts, 2 hinten rechts, 3 hinten links. Vorne zuerst das Feld direkt vor der gezeichneten Tür, hinten die Mitte der Rückwand.
 if(!d.plaza)for(const sd of pref){if((sd==='L'||sd==='R')&&typeof doorU==='function'){const u=doorU(type,rot,sd);if(u!=null){const r=sd==='L'?[x+Math.max(0,Math.min(d.w-1,Math.floor(d.w/2+u))),y+d.h,'L']:[x+d.w,y+Math.max(0,Math.min(d.h-1,Math.floor(d.h/2+u))),'R'];if(okT(r))return{e:[r[0],r[1]],face:r[2],side:sd}}}
  const ok=G[sd].filter(okT);if(ok.length){const r=ok.find(([a,b])=>ROAD[ix(a,b)]>0)||ok[0];return{e:[r[0],r[1]],face:r[2],side:sd}}}
 for(const sd of pref){const ok=G[sd].filter(okT);if(ok.length){const r=ok.find(([a,b])=>ROAD[ix(a,b)]>0)||ok[0];return{e:[r[0],r[1]],face:r[2],side:sd}}}return null}
function forestAt(cx,cy){let n=0;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=Math.floor(cx+i),y=Math.floor(cy+j);if(inMap(x,y)&&Math.hypot(i,j)<=5.5&&(TREE[ix(x,y)]===1||TREE[ix(x,y)]===2||TREE[ix(x,y)]===3))n++}return n}
// Fließgewässer: der Fluss aus der Kartenerzeugung und gegrabene Flussarme, die über Fluss oder Flussarme mit dem Fluss oder dem Meer verbunden sind.
// Seen, Weiher, Bäche und Meer selbst zählen nicht als Fließgewässer.
function riverBand(x,y){const hz=S.rv2&&(S.seaDir==='se'||S.seaDir==='nw'),ra=hz?x:y,rb=hz?y:x,ph=S.ph,cx=Math.round(38+Math.sin(ra*.16+ph)*5+Math.sin(ra*.05+ph*2)*4);return rb>=cx-1&&rb<=cx&&((x-POND[0])/3.2)**2+((y-POND[1])/2.3)**2>=1}
let FLW=null,FLWK='';
function flowNet(){const k=GX0+','+GY0+','+GW+','+GH+','+(S.dug||[]).length+','+(S.dugV||0);if(FLW&&FLWK===k)return FLW;FLWK=k;FLW=new Uint8Array(TT.length);const q=[];
 for(let y=GY0;y<GY0+GH;y++)for(let x=GX0;x<GX0+GW;x++){const i=ix(x,y);if(TT[i]===1&&riverBand(x,y)){FLW[i]=1;q.push(i)}else if(TT[i]===4){FLW[i]=2;q.push(i)}}
 while(q.length){const i=q.pop(),x=i%N,y=i/N|0;for(const[a,b]of NB){if(!inMap(x+a,y+b))continue;const j=ix(x+a,y+b);if(!FLW[j]&&TT[j]===3){FLW[j]=1;q.push(j)}}}return FLW}
function flowAt(x,y){return inMap(x,y)&&flowNet()[ix(x,y)]===1}
// Gegrabenes Wasser ohne Anbindung: Flussarme müssen über Flussarme am Fluss oder Meer hängen, Bäche an irgendeinem Wasser (Fluss, See, Weiher, Meer, Flussarm)
function dugLoose(){const F=flowNet(),dug=new Set(S.dug||[]),ok=new Uint8Array(TT.length),q=[];
 for(let y=GY0;y<GY0+GH;y++)for(let x=GX0;x<GX0+GW;x++){const i=ix(x,y);if(TT[i]===1||TT[i]===4||TT[i]===3&&F[i]||TT[i]===2&&!dug.has(i)){ok[i]=1;q.push(i)}}
 while(q.length){const i=q.pop(),x=i%N,y=i/N|0;for(const[a,b]of NB){if(!inMap(x+a,y+b))continue;const j=ix(x+a,y+b);if(!ok[j]&&TT[j]===2){ok[j]=1;q.push(j)}}}
 for(const i of dug){if(TT[i]===3&&!F[i]||TT[i]===2&&!ok[i])return i}return-1}
const millSite=(type,x,y,w,h)=>{let f=0,b=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)for(const[a,c]of NB){const X=x+i+a,Y=y+j+c;if(X>=x&&X<x+w&&Y>=y&&Y<y+h||!inMap(X,Y))continue;if(flowAt(X,Y))f=1;else if(TT[ix(X,Y)]===2)b=1}return f?'fluss':b?'bach':''};
function needOK(type,x,y,rot){const d=DT(type,rot||0);if(!d.need)return'';
 if(d.need==='water'){for(let j=-1;j<=d.h;j++)for(let i=-1;i<=d.w;i++)if(inMap(x+i,y+j)&&WET(ix(x+i,y+j))&&(type!=='fischer'||TT[ix(x+i,y+j)]!==4))return'';return type==='fischer'&&nearSea(x,y,d.w,d.h)?'Die Fischerhütte steht an Fluss oder See. Am Meer baut man die Fischerei.':'Muss direkt an Fluss oder See stehen. Ein Bach reicht nicht, erst ein Flussarm.'}
 if(d.need==='coast'){if(!nearSea(x,y,d.w,d.h))return'Muss direkt am Meer stehen.'}
 if(d.need==='flow'){if(millSite(type,x,y,d.w,d.h))return'';return'Muss direkt an einem Fluss, Flussarm oder Bach stehen. Am See, Weiher oder Meer dreht sich kein Mühlrad.'}
 if(d.need==='river'){for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)for(const[a,b]of NB){const X=x+i+a,Y=y+j+b;if((X<x||X>=x+d.w||Y<y||Y>=y+d.h)&&flowAt(X,Y))return''}return'Muss direkt an einem Fluss oder Flussarm stehen, nicht am See, Weiher oder Meer.'}
 if(d.need==='river'){for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)for(const[a,b]of NB){const X=x+i+a,Y=y+j+b;if((X<x||X>=x+d.w||Y<y||Y>=y+d.h)&&inMap(X,Y)&&(TT[ix(X,Y)]===1||TT[ix(X,Y)]===3))return''}return'Muss direkt am Fluss stehen.'}
 if(d.need==='nearsea'){for(let j=-6;j<d.h+6;j++)for(let i=-6;i<d.w+6;i++)if(inMap(x+i,y+j)&&TT[ix(x+i,y+j)]===4)return'';return'Muss in der Nähe vom Meer stehen (höchstens 6 Felder).'}
 if(d.need==='pferd')return horseCount()>0?'':'Braucht mindestens ein Pferd im Dorf (am Bauernhof unter Tiere).';
 if(d.need==='glaube')return S.b.some(b=>(b.type==='kirche'||b.type==='pfarrhaus')&&built(b))?'':'Braucht eine Kirche oder ein Pfarrhaus im Dorf.';
 if(d.need==='koppel'){for(let j=-1;j<=d.h;j++)for(let i=-1;i<=d.w;i++){if(!inMap(x+i,y+j))continue;const o=OCC[ix(x+i,y+j)],k=o&&byId(o);if(k&&k.type==='koppel')return''}return'Muss direkt an eine Koppel grenzen.'}
 if(d.need==='mount'){for(let j=-3;j<d.h+3;j++)for(let i=-3;i<d.w+3;i++)if(inMap(x+i,y+j)&&ELEV[ix(x+i,y+j)])return'';return'Muss nah am Berg stehen.'}
 return forestAt(x+d.w/2,y+d.h/2)>=8?'':'Zu wenig Wald in der Nähe (mindestens 8 Bäume).'}
function canPlace(type,x,y,self,rot){const d=DT(type,rot||0);
 for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){if(!inMap(x+i,y+j))return'Außerhalb der Karte.';const k=ix(x+i,y+j);
  if(ELEV[k]&&type!=='steinbruch')return'Am Berg kann man nicht bauen.';if(typeof yardAt==='function'&&yardAt(k))return'Hier steht etwas im Garten.';if(TT[k])return BRIDGE[k]?'Auf der Brücke kann man nicht bauen.':TT[k]===2?'Hier fließt ein Bach.':'Nicht aufs Wasser.';
  if(OCC[k]&&OCC[k]!==self)return'Hier steht schon etwas.';if(TREE[k])return'Hier stehen noch Bäume oder Felsen. Erst roden.';if(ROAD[k]>=3&&!d.plaza)return'Hier verläuft eine Fahrstraße. Erst zurückbauen.'}
 for(const o of S.b){if(o.id===self||!o.ent)continue;const[ex,ey]=o.ent;if(ex>=x&&ex<x+d.w&&ey>=y&&ey<y+d.h)return`Hier ist der Eingang von ${DB(o).n}.`}
 if(d.kind!=='deco'&&!entOf(type,x,y,self,rot))return'Kein Platz für einen Eingang.';return needOK(type,x,y,rot)}

// Wegenetz
function rootTile(){const b=S.b.find(b=>b.type==='hof'&&b.ent)||S.b.find(b=>b.ent);return b?b.ent:null}
function comp(r){const m=new Uint8Array(NN);if(!r||!inMap(r[0],r[1]))return m;const s=ix(r[0],r[1]);if(!walkable(s))return m;const q=[s];m[s]=1;
 for(let k=0;k<q.length;k++){const c=q[k],x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!m[n]&&walkable(n)){m[n]=1;q.push(n)}}}return m}
function route(from,mark,dry,wb){const fi=ix(from[0],from[1]);if(mark[fi])return[fi];const M=NN*5,dist=new Float32Array(M).fill(1e9),prev=new Int32Array(M).fill(-1),H=[];
 const push=(d,i)=>{H.push([d,i]);let k=H.length-1;while(k){const p=(k-1)>>1;if(H[p][0]<=H[k][0])break;[H[p],H[k]]=[H[k],H[p]];k=p}};
 const pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const a=2*k+1,b=a+1;let m=k;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return t};
 const s0=fi*5+4;dist[s0]=0;push(0,s0);let end=-1;
 while(H.length){const[d,s]=pop();if(d>dist[s])continue;const c=s/5|0,dr=s%5;if(mark[c]){end=s;break}const x=tX(c),y=tY(c);
  const cw=wb&&TT[c]&&!BRIDGE[c];for(let k=0;k<4;k++){const nx=x+NB[k][0],ny=y+NB[k][1];if(cw&&k!==dr)continue;let wt=false;if(!passable(nx,ny)){if(!wb||!inMap(nx,ny))continue;const q=ix(nx,ny);if(!(TT[q]&&TT[q]!==4&&!BRIDGE[q]&&!ELEV[q]&&!OCC[q]))continue;wt=true}const n=ix(nx,ny);const w=(wt?30:ROAD[n]||PLZ[n]?1:TREE[n]===4?14:TREE[n]?7:3)+(dr!==4&&dr!==k?2:0),ns=n*5+k;if(d+w<dist[ns]){dist[ns]=d+w;prev[ns]=s;push(d+w,ns)}}}
 if(end<0)return null;const p=[];for(let s=end;s>=0;s=prev[s])p.push(s/5|0);
 if(!dry)for(const i of p){if(!ROAD[i]&&!PLZ[i])ROAD[i]=1;TREE[i]=0}return p}
function rebuildNet(){const r=rootTile();if(!r){ROADS=[];return}const ri=ix(r[0],r[1]);if(!walkable(ri))ROAD[ri]=1;
 const bs=S.b.filter(b=>b.ent).sort((a,b)=>a.id-b.id);
 for(const b of bs){if(!inMap(...b.ent))continue;const e=ix(b.ent[0],b.ent[1]);if(!walkable(e)){ROAD[e]=1;TREE[e]=0}const m=comp(r);b.cut=!m[e]&&!route(b.ent,m)}
 const m=comp(r),ents=new Set(bs.map(b=>ix(b.ent[0],b.ent[1])));
 for(let i=0;i<NN;i++)if(ROAD[i]===1&&!BRIDGE[i]&&!m[i]&&!ents.has(i))ROAD[i]=0;
 for(const b of bs)b.rl=0;
 for(const L of[3,2,1]){const q=[ri],mk=new Uint8Array(NN);if(!(ROAD[ri]>=L||PLZ[ri]))continue;mk[ri]=1;
  for(let k=0;k<q.length;k++){const c=q[k],x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!mk[n]&&(ROAD[n]>=L||PLZ[n])){mk[n]=1;q.push(n)}}}
  for(const b of bs){const e=ix(b.ent[0],b.ent[1]);if(!b.rl&&mk[e])b.rl=L}}
 ROOTM=comp(r);ROADS=[];for(let i=0;i<NN;i++)if(ROAD[i])ROADS.push(i);netVer++}
function segment(i0){const L=ROAD[i0],seg=[i0],seen=new Set([i0]);const deg=i=>NB.filter(([a,b])=>{const x=tX(i)+a,y=tY(i)+b;return inMap(x,y)&&(ROAD[ix(x,y)]||PLZ[ix(x,y)])}).length;
 const q=[i0];while(q.length&&seg.length<40){const c=q.shift();if(c!==i0&&deg(c)!==2)continue;const x=tX(c),y=tY(c);
  for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!seen.has(n)&&ROAD[n]===L&&!OCC[n]){seen.add(n);seg.push(n);q.push(n)}}}return seg}
function bridgeAt(x,y){const runs=[];for(const[dx,dy]of[[1,0],[0,1]]){let a=0,b=0;while(inMap(x-(a+1)*dx,y-(a+1)*dy)&&TT[ix(x-(a+1)*dx,y-(a+1)*dy)])a++;while(inMap(x+(b+1)*dx,y+(b+1)*dy)&&TT[ix(x+(b+1)*dx,y+(b+1)*dy)])b++;
  const s=[x-(a+1)*dx,y-(a+1)*dy],e=[x+(b+1)*dx,y+(b+1)*dy];if(!passable(...s)||!passable(...e))continue;const t=[];for(let k=-a;k<=b;k++)t.push(ix(x+k*dx,y+k*dy));if(t.length<=6)runs.push({t,dir:dx?'x':'y'})}
 runs.sort((p,q)=>p.t.length-q.t.length);return runs[0]||null}
const workers=b=>S.p.filter(p=>p.job===b.id);
// Freizeitgebäude mit Personal: ohne jemanden, der sich kümmert, bleiben sie zu (ältere Bauten haben eine Schonfrist)
const staffed=b=>{const d=DB(b);if(!d.staff)return true;if(b.sg&&curW()<b.sg)return true;return S.p.some(p=>p.job===b.id&&!p.sick&&!p.retired)};
const dwellers=b=>S.p.filter(p=>p.home===b.id);
const abrissOn=()=>S.b.some(b=>b.type==='abriss'&&built(b)&&!b.dec&&workers(b).length>=BT.abriss.min);
const demoCost=b=>{const c=Math.max(8,Math.round(DB(b).cost*.25));return abrissOn()?Math.ceil(c/2):c};
const upCost=L=>[0,0,4,10][L+1]||0;
const downCost=L=>{const c=[0,0,2,3][L]||0;return abrissOn()?Math.max(1,Math.ceil(c/2)):c};
function typeCount(t){return S.b.filter(b=>b.type===t).length}
// Aufbauhilfe gilt für alles, was Geld kostet: bis 4 Einwohner 60 %, ab 30 Einwohnern voller Preis
const priceT=()=>(1+pop()/12)*earlyF(pop()), priceI=()=>(1+pop()/60)*earlyF(pop());
// Aufbauhilfe: Bis 4 Einwohner kostet alles 60 %, ab 30 Einwohnern wieder den vollen Preis (dazwischen gleitend)
function earlyF(n){return EF0(n)}const EF0=n=>n>=30?1:.6+.4*Math.max(0,n-4)/26;
function costOf(t){const d=BT[t],ef=earlyF(pop());if(d.kind==='house'){const n=S.b.filter(b=>DB(b).kind==='house').length;return Math.round((d.cost+(t==='kate'?20:30)*Math.max(0,n-1))*(1+pop()/24)*ef)}
 if(t==='laterne')return Math.round(d.cost*priceI());if(d.kind==='work')return Math.round(d.cost*(1+.25*typeCount(t))*priceT());return Math.round(d.cost*priceT())}
const itemPrice=x=>Math.round(x.p*priceI());const decorPrice=d=>Math.round(d.p*priceT());const animPrice=a=>Math.round(ANIM[a].p*priceI());
const DECAY=[28,28,84],DECN=['','verfällt','verfällt stark','Ruine'],DECM=[0,.15,.4,.75];
function decayStep(b,d){b.closed=(b.closed||0)+1;const o=b.dec;if(b.closed>=DECAY[2])b.dec=3;else if(b.closed>=DECAY[1])b.dec=2;if(b.dec>o)news(`${d.n} ${b.dec===3?'ist nur noch eine Ruine':'verfällt weiter'}.`)}
const festPrice=f=>Math.round(f.p+(f.h||0)*pop());const reopenCost=b=>Math.round(DB(b).cost*(DB(b).kind==='house'?(1+pop()/24)*earlyF(pop()):priceT())*DECM[b.dec||0]);
const mktFee=()=>Math.round(20+2*pop());
const unique=t=>BT[t].kind==='meet'||!!BT[t].one;
const plazaB=()=>S.b.find(b=>b.type==='dorfplatz'&&built(b));
const plazaCap=()=>{const b=plazaB();return b?(9+(b.ext||[]).length)*3:0};
// 6.34: steigt langsamer, damit man auch größere Flächen pflastern kann
const plazaExtCost=(b,n)=>Math.round((12+.5*(n!=null?n:(b.ext||[]).length))*priceI());
function plazaCanAdd(b,x,y){if(!inMap(x,y))return false;const k=ix(x,y);if(OCC[k]||TREE[k]||TT[k]||ELEV[k]||plazaYard(k))return false;return NB.some(([a,c])=>inMap(x+a,y+c)&&OCC[ix(x+a,y+c)]===b.id)}

// Leute
function usedNames(){return new Set(S.p.map(p=>p.first))}
const curW=()=>weekAbs(S&&S.simGh!=null?S.simGh:gNow());
function mkP(o){const sex=o.sex||(rnd()<.5?'m':'f'),kid=!!o.kid,used=usedNames();
 const pool=(kid?(sex==='m'?KM_NAMES:KF_NAMES):(sex==='m'?M_NAMES:F_NAMES)).filter(n=>!used.has(n));
 const age=o.age!=null?o.age:kid?2+(rnd()*11|0):19+(rnd()*40|0);delete o.age;
 const P0=Object.assign({id:S.nid++,first:pick(pool.length?pool:(sex==='m'?M_NAMES:F_NAMES)),sur:'Neu',sex,kid,born:curW()-age*52-(rnd()*51|0),fam:0,home:null,job:null,wd:[1,1,1,0,0,0,0],sat:72,
  style:pick(STYK),social:rnd()<.5?'Familie':'Freunde',fav:pick(WORKS),edu:null,train:null,sick:null,partner:null,friends:[],native:false,tal:mkTal(),sk:{holz:0,lauf:0,eis:0,sang:0,reit:0},spend:Math.round((.1+rnd()*.15)*100)/100,wins:0,look:{c:pick(COATS),h:pick(HATS),r:pick(HAIR),hs:rnd()*3|0}},o,{sex,kid});if(!P0.clans)P0.clans=[P0.fam];return P0}
function freeSur(){const u=new Set(S.p.map(p=>p.sur));const f=SURN.filter(s=>!u.has(s));return pick(f.length?f:SURN)}
function family(h,size){const sur=freeSur(),fam=S.nid++,a=mkP({sur,fam,home:h.id});if(rnd()<.25){a.edu=pick(QUALS);eduFav(a)}S.p.push(a);const out=[a];
 if(size>=2){const b=mkP({sur,fam,home:h.id,sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*10-5|0),19,60)});a.partner=b.id;b.partner=a.id;S.p.push(b);out.push(b)}
 for(let k=2;k<size;k++){const c=mkP({sur,fam,home:h.id,kid:true});S.p.push(c);out.push(c)}return out}
function moveInFamily(h){if(pop()+1>vMax()){news(`${DB(h).n} ist fertig, aber das Dorf ist voll.`);return}news(`${DB(h).n} ist fertig und steht leer. Im Haus legst du fest, ob ein Single oder eine Familie gesucht wird.`);toast(`${DB(h).n} ist fertig: Wer soll einziehen? (im Haus)`)}
const jobName=p=>{if(p.kid){if(typeof CSC!=='undefined'){if(CSC.has(p.id))return'Schulkind';if(CKG.has(p.id))return'Kindergartenkind'}return ageOf(p)<3?'Kleinkind':'Kind'}if(p.retired)return'im Ruhestand';const b=p.job&&byId(p.job);if(typeof isTeen==='function'&&isTeen(p))return b?DB(b).job[p.sex==='f'?1:0]+' (Aushilfe)':p.sex==='f'?'Jugendliche':'Jugendlicher';return b?DB(b).job[p.sex==='f'?1:0]:'ohne Arbeit'};
const favName=p=>BT[p.fav].job[p.sex==='f'?1:0];
const eduName=k=>BT[k].job[0]+'/in';
function freeBed(){const s=freeSlot();return s&&s.h}
function freeSlot(ex,need,emerg){need=need||1;let best=null,bc=1e9,any=null;for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved||b.dec||b===ex)continue;const cs=aptCaps(b);for(let i=0;i<cs.length;i++){const l=aptLoad(b,i);if(!l&&cs[i]>=need&&cs[i]<bc){bc=cs[i];best={h:b,i}}else if(emerg&&l+need<=cs[i]&&!any)any={h:b,i}}}return best||any}
function ensureBeds(){for(const h of S.b){if(DB(h).kind!=='house')continue;h.beds=h.beds||[];const dw=dwellers(h).map(p=>p.id);
 for(const bd of h.beds)bd.o=bd.o.filter(id=>dw.includes(id));h.beds=h.beds.filter(bd=>bd.o.length);
 for(const id of dw)if(!h.beds.some(bd=>bd.o.includes(id)))h.beds.push({o:[id],lvl:0})}}
const bedOf=p=>{const h=byId(p.home);return h&&h.beds?h.beds.find(bd=>bd.o.includes(p.id)):null};
function removePerson(p,why){S.p=S.p.filter(q=>q!==p);for(const q of S.p){q.friends=q.friends.filter(id=>id!==p.id);if(q.partner===p.id)q.partner=null}A.delete(p.id);if(S.mayor===p.id)S.mayor=null;if(S.council)S.council=S.council.filter(id=>id!==p.id);if(S.wl)S.wl=S.wl.filter(e=>S.p.some(q=>q.fam===e.fam));ensureBeds();if(why)news(why);fixOrphans()}

// Zufriedenheit & Arbeit
function tolParts(p){const b=p.job&&byId(p.job),h=byId(p.home);const job=b&&b.type===p.fav?.6:0,n=h?Object.values(((p.apt||0)===1?h.items2:h.items)||{}).filter(id=>ITEM[id]&&ITEM[id].s===p.style).length:0;
 const soc=p.social==='Familie'?((p.partner||S.p.some(q=>q!==p&&q.fam===p.fam&&q.home===p.home))?.4:0):Math.min(.4,.4*p.friends.length/Math.min(3,frCap(p)));
 const edu=b&&p.edu&&p.edu===b.type?.4:0,bd=bedOf(p),bed=bd?[0,.2,.4,.6][bd.lvl]+(bd.o.length>1?.2:0):0,int=Math.min(.6,n*.15);
 const sp=spaceBonus(p),com=Math.min(2,job+int+soc+edu+bed+sp);return{job,int,n,soc,edu,bed,sp,com,fest:Math.min(1,p.fb||0)}}
const tol=p=>{const t=tolParts(p);return Math.min(6,3+t.com+t.fest)};
const offMul=p=>S.mayor===p.id?.85:(S.council||[]).includes(p.id)?.92:1;
const eff=p=>(p.sat>=50?1+(p.sat-50)/250:.35+.65*p.sat/50)*(p.train?.8:1)*offMul(p);
const eduMul=(p,b)=>(DB(b).qual&&p.edu!==b.type?(DB(b).qual===2?0:.5):1)*(typeof jobFit==='function'?jobFit(p,b):1);
// Kasse: fasst fünf Tage bei voller Belegschaft, bester Laune und der aktuellen Ausstattung (wächst mit dem Ausbau)
const cap=b=>{const d=DB(b);return Math.round(5*(9*d.rate*d.slots*1.2*(typeof upMul==='function'?upMul(b):1)*(d.syn?1.15:1)+animDay(b).pts))};
const schoolOn=()=>operating('schule');
const arztOn=()=>S.b.some(b=>b.type==='arzt'&&built(b)&&!b.dec&&workers(b).some(p=>p.edu==='arzt'&&!p.sick));
function operating(t){return S.b.some(b=>b.type===t&&built(b)&&!b.dec&&workers(b).length>=BT[t].min)}
const careAge=()=>schoolOn()?2:5;
function careStay(dow){return typeof careCalcC==='function'&&!(S.simGh!=null&&S.simGh<gNow()-2)?careCalcC(dow).st:careStay2(dow)}
const worksOn=(p,dow,st)=>!!(p.job&&p.wd[dow]&&!p.sick&&!p.retired&&!(st&&st.has(p.id))&&!mschutz(p)&&(!isTeen(p)||dow>=5)&&!dutyOn(p,dow)&&!(typeof holOff==='function'&&holOff(p,dow)));
function prodInfo(b,dow,stIn){const d=DB(b),ws=workers(b),st=dow==null?null:(stIn||careStay(dow)),pr=dow==null?ws.filter(p=>!p.sick):ws.filter(p=>worksOn(p,dow,st)),f=[];let m=1;
 if(b.dec)return{m:0,f:['geschlossen'],n:pr.length};if(b.cut)return{m:0,f:['kein Weg ins Dorf'],n:pr.length};
 if(pr.length<d.min)return{m:0,f:[`zu wenig Leute (mindestens ${d.min})`],n:pr.length};
 const sf=d.slots===d.min?1:.85+.15*(pr.length-d.min)/(d.slots-d.min);if(sf<1)f.push(`nur ${pr.length} von ${d.slots} Leuten: ×${Math.round(sf*100)} %`);m*=sf;
 const rb=[0,1,1.1,1.2][b.rl||0];if(rb>1)f.push(`${LVL[b.rl]} ins Dorf: +${Math.round((rb-1)*100)} %`);m*=rb;
 if(d.road&&(b.rl||0)<d.road){m*=.3;f.push(`braucht ${LVL[d.road]}: nur 30 %`)}
 if(d.need==='forest'){const r=clamp((b.res||12)/12,.3,1);if(r<1)f.push(`wenig Wald: ×${Math.round(r*100)} %`);m*=r}
 if(d.syn&&operating(d.syn)){m*=1.15;f.push(`${BT[d.syn].n} im Dorf: +15 %`)}
 if(b.type==='kraemer'){const k=Math.min(10,WORKS.filter(t=>t!=='kraemer'&&operating(t)).length);m*=1+.03*k;if(k)f.push(`${k} andere Gewerbe: +${k*3} %`)}
 const ns=S.b.filter(x=>x.type===b.type&&built(x)&&!x.dec).length;if(ns>1&&!['schule','arzt'].includes(b.type)){const sf2=Math.max(.6,1-.08*(ns-1));m*=sf2;f.push(`${ns} gleiche Betriebe im Dorf: −${Math.round((1-sf2)*100)} %`)}
 const um=upMul(b);if(um>1){m*=um;f.push(`Ausstattung: +${Math.round((um-1)*100)} %`)}const am=animMul(b);if(am>1){m*=am;f.push(`Tiere: +${Math.round((am-1)*100)} %`)}{const xm=extraMul(b);if(xm.m>1){m*=xm.m;f.push(...xm.t)}}
 const gb=govBonus(b);if(gb.v){m*=1+gb.v;f.push(`${gb.t}: +${Math.round(gb.v*100)} %`)}
 {const ia=inputAvail(b);if(ia<1){const f2=.5+.5*ia;m*=f2;f.push(`${ia<=0?'Rohstoffe fehlen':'Rohstoffe knapp'}: ×${Math.round(f2*100)} %`)}}
 {const fm=fightMul(b);if(fm<1){m*=fm;f.push(`Streit unter Kollegen: −${Math.round((1-fm)*100)} %`)}}
 const sm=SEAMUL[b.type];if(sm&&sm[SEA]!==1){m*=sm[SEA];f.push(`${SEASONS[SEA]}: ${sm[SEA]>1?'+':''}${Math.round((sm[SEA]-1)*100)} %`)}
 if(d.qual&&pr.some(p=>p.edu!==b.type))f.push(d.qual===2?'ohne Ausbildung geht es nicht':'ohne Ausbildung nur halbe Kraft');
 return{m,f,n:pr.length}}
// Lebenserwartung: im Mittel 80 Jahre, die meisten zwischen 72 und 88 (Normalverteilung, Streuung 5 Jahre), fest je Person.
// Wer beim Umstieg schon älter ist als sein Los, bekommt noch ein paar Jahre dazu, damit niemand plötzlich stirbt.
function lifeOf(p){if(p.life)return p.life;const u1=Math.max(1e-6,hsh(p.id*31+7,977)),u2=hsh(p.id*17+3,331),z=Math.sqrt(-2*Math.log(u1))*Math.cos(6.2832*u2);let L=clamp(80+5*z,60,99);const a=ageFr(p);if(a>=L-.2)L=a+.6+hsh(p.id,55)*4;return p.life=Math.round(L*100)/100}
function news(s){const g=S.simGh!=null?S.simGh:gNow();S.news.unshift({g,s});if(S.news.length>200)S.news.length=200}
function earn(dow,dt,st){for(const b of S.b){const d=DB(b);if(d.kind!=='work'||!built(b))continue;const pi=prodInfo(b,dow,st);if(!pi.m)continue;let r=0;
 const dg=S.dg||(S.dg={gross:0,food:0});for(const p of workers(b))if(worksOn(p,dow,st)){const v=d.rate*eff(p)*eduMul(p,b)*pi.m*dt,fd=v*(p.spend||.17)*FOODF();r+=v-fd;dg.gross+=v;dg.food+=fd;b.wh=(b.wh||0)+dt;b.dg=b.dg||{g:0,f:0};b.dg.g+=v;b.dg.f+=fd}b.wip=(b.wip||0)+r}}
function flush(){const bs=[];let N=0,an=0;for(const b of S.b){const d=DB(b);if(d.kind!=='work'&&!(d.staff&&d.rate)||!built(b))continue;if(b.type==='ackerhof')fieldWork(b,b.wh||0);const ad=animDay(b);const v=(b.wip||0)+ad.pts;b.wip=0;an+=ad.pts;
  if(ad.pts)for(const a of b.animals)a.e=(a.e||0)+(ad.per[a.id]||0);bs.push([b,v]);N+=v}
 const F=dayFixed(),owe=(S.owe||0)+F.total,pay=Math.min(owe,N);S.owe=Math.min(owe-pay,F.total*3);const k=N>0?(N-pay)/N:0,dg=S.dg||{gross:0,food:0};
 S.book={gross:dg.gross+an,food:dg.food,dep:F.dep,maint:F.maint,due:F.total,paid:pay,net:N-pay,owe:S.owe,tax:(S.book&&S.book.tax)||0};S.dg={gross:0,food:0};
 for(const[b,v0]of bs){consume(b);const v=v0*k,bg=b.dg||{g:0,f:0};b.dg={g:0,f:0};const an2=animDay(b).pts;b.bk={g:bg.g+an2,f:bg.f,fix:v0-v,fund:0,res:0,mkt:0,pend:0};b.today=v;if(v<=0)continue;let rest=v;
  if(INPUT[b.type]&&(b.fund||0)<fundTarget(b)){const put=Math.min(rest*.25,fundTarget(b)-(b.fund||0));b.fund=(b.fund||0)+put;rest-=put;b.bk.fund=put}
  const rk=resOf(b.type);if(rk&&b.keep){const want=v*b.keep/RES[rk].v*(1+.15*spz(b,'res')),room=Math.max(0,resCap(rk)-(S.res[rk]||0)),got=Math.min(want,room);S.res[rk]=(S.res[rk]||0)+got;const pc=got*RES[rk].v/(1+.15*spz(b,'res'));rest-=pc;b.kept=got;b.bk.res=pc}else b.kept=0;
  const rs=b.resv||0,mk=Math.min(rest*rs,Math.max(0,mktCap(b)-(b.mkt||0)));b.mkt=(b.mkt||0)+mk;b.bk.mkt=mk;const add=rest-mk,room=Math.max(0,cap(b)-(b.pend||0));b.bk.pend=Math.min(add,room);b.bk.lost=add-b.bk.pend;b.pend=(b.pend||0)+b.bk.pend}}
const resOf=t=>RESK.find(k=>RES[k].src===t);
// Was vom Tageslohn wohin geht, ohne etwas zu verändern (für die Vorschau in der Kasse). Ist das Dorflager voll, geht alles als Punkte in die Kasse.
function tillSplit(b,v){const o={v,fund:0,res:0,mkt:0,pend:0,lost:0,full:0};if(v<=0)return o;let rest=v;
 if(INPUT[b.type]&&(b.fund||0)<fundTarget(b)){o.fund=Math.min(rest*.25,fundTarget(b)-(b.fund||0));rest-=o.fund}
 const rk=resOf(b.type);if(rk&&b.keep){const m=1+.15*spz(b,'res'),want=v*b.keep/RES[rk].v*m,room=Math.max(0,resCap(rk)-(S.res[rk]||0)),got=Math.min(want,room);o.res=got*RES[rk].v/m;rest-=o.res;if(got<want-.01)o.full=1}
 o.mkt=Math.min(rest*(b.resv||0),Math.max(0,mktCap(b)-(b.mkt||0)));const add=rest-o.mkt,room=Math.max(0,cap(b)-(b.pend||0));o.pend=Math.min(add,room);o.lost=add-o.pend;return o}
function tillEst(b){const B=S.book,k=B&&B.net+B.paid>0?B.net/(B.net+B.paid):1;return tillSplit(b,((b.wip||0)+animDay(b).pts)*k)}
const resCap=k=>S.b.filter(b=>b.type===RES[k].src&&built(b)).reduce((s,b)=>s+40+40*upLvl(b,'lager'),0);
const mktCap=b=>Math.round(cap(b)*.4*(1+.5*upLvl(b,'lager'))*(1+.3*spz(b,'mkt')));
function resCost(t){const r=RCOST[t];if(!r)return null;const m=1+pop()/80,o={};for(const k in r)o[k]=Math.ceil(r[k]*m);return o}
function resMissing(t){const r=resCost(t);if(!r)return[];return Object.keys(r).filter(k=>(S.res[k]||0)<r[k]).map(k=>[k,r[k]-Math.floor(S.res[k]||0)])}
function payRes(t){const r=resCost(t);if(!r)return true;if(resMissing(t).length)return false;for(const k in r)S.res[k]-=r[k];return true}
function press(h,t){if(!operating('zeitung'))return;const g=S.simGh!=null?S.simGh:gNow();(S.paper=S.paper||[]).unshift({g,h,t:t||''});if(S.paper.length>40)S.paper.length=40}
function maintOf(b){const d=DB(b);if(!built(b)||b.dec||d.kind==='deco'&&b.type!=='koppel')return d.kind==='deco'?.01:0;let m=d.cost*.002*({gutshaus:1.5,fachwerk:1.2,villa:1.15,kirche:1.2}[b.type]||1);
 if(d.kind==='house'){for(const id of[...Object.values(b.items||{}),...Object.values(b.items2||{})])if(ITEM[id])m+=ITEM[id].p*.003;for(const bd of b.beds||[])m+=bd.lvl*.04}
 if(d.kind==='work')m+=(WUP.reduce((s,[k])=>s+upLvl(b,k),0)+upLvl(b,'spez')*1.5)*.12;return m}
function dayFixed(){let dep=0;for(const p of S.p){if(p.job&&!p.retired&&!p.kid){const jb=byId(p.job);if(!(jb&&DB(jb).rate===0))continue}dep+=(p.kid&&ageOf(p)<5?.5:.8)*FOODF()}let maint=0;for(const b of S.b)maint+=maintOf(b);return{dep,maint,total:dep+maint}}
function dayEst(b){const d=DB(b),pi=prodInfo(b,null);let r=0;if(pi.m)for(const p of workers(b))if(!p.sick&&!p.retired)r+=d.rate*eff(p)*eduMul(p,b);return{work:r*pi.m*9,anim:animDay(b).pts,pi}}
// Wie viele Freunde jemand haben kann: im Schnitt 4. Eigenbrötler 1 bis 2 (finden auch schwerer Freunde), Gesellige 6 bis 7.
function frCap(p){const u=hsh(p.id,91);return u<.15?1+(hsh(p.id,92)<.5?0:1):u<.85?3+Math.floor(hsh(p.id,92)*3):6+(hsh(p.id,92)<.5?0:1)}
const frShy=p=>hsh(p.id,91)<.15?.35:hsh(p.id,91)<.3?.7:1;
// Freundschaft nur unter Gleichaltrigen: Kinder und Jugendliche höchstens 2 Jahre auseinander (unter 5 Jahren höchstens 1), Erwachsene nur mit Erwachsenen
function frAgeOK(a,b){const x=ageFr(a),y=ageFr(b),ya=x<18,yb=y<18;if(ya!==yb)return false;if(!ya)return true;return Math.abs(x-y)<=(Math.min(x,y)<5?1:2)}
function befriend(a,b){if(a===b||a.friends.includes(b.id)||a.partner===b.id||a.friends.length>=frCap(a)||b.friends.length>=frCap(b)||!frAgeOK(a,b))return false;a.friends.push(b.id);b.friends.push(a.id);return true}
function tryFriend(prob,where){where=where||'im Dorf';const ad=S.p.filter(p=>!p.kid||ageOf(p)>=12);if(ad.length<2)return;const a=pick(ad),b=pick(ad);if(a!==b&&a.fam!==b.fam&&rnd()<prob&&befriend(a,b))news(`${a.first} und ${b.first} haben sich ${where} angefreundet.`)}
const WHERE={bootsverleih:'beim Rudern',rennbahn:'an der Rennbahn',friedhof:'auf dem Friedhof',hafenschenke:'in der Hafenschenke',spielplatz:'auf dem Spielplatz',pfarrhaus:'im Pfarrhaus',biergarten:'im Biergarten',hackplatz:'am Hackplatz',rodelhang:'am Rodelhang',stockbahn:'an der Eisstockbahn',liederhalle:'im Gesangverein',dorfplatz:'am Brunnen',gasthaus:'im Gasthaus',eislauf:'am Weiher',tanzsaal:'beim Tanzen',kirche:'nach der Messe'};
const bedBonus=p=>{const bd=bedOf(p);return bd?[0,.15,.3,.45][bd.lvl]+(bd.o.length>1?.3:0):0};
function sickDays(p,sev){return(2+sev*2+rnd()*3)*(arztOn()?.55:1)*Math.max(.5,1-.1*spzSum('heal'))}
function unlockCheck(){const p=pop();if(S.unlU==null){S.unlU=p;return}if(p<=S.unlU)return;const nu=BUILDABLE.filter(k=>BT[k].u>S.unlU&&BT[k].u<=p);const ex=isMain()&&S.unlU<EXP_MAIN&&p>=EXP_MAIN&&canExped();S.unlU=p;if(ex){news('Das Dorf ist groß genug: Unter Bauen → Sonstiges kann jetzt eine Expedition ein neues Dorf gründen.');if(S.simGh==null)toast('Ab jetzt ist eine Expedition möglich.')}if(!nu.length)return;const t=nu.map(k=>BT[k].n).join(', ');news(`Das Dorf wächst: Ab jetzt kannst du bauen: ${t}.`);if(S.simGh==null)toast(`Neu baubar: ${t}`)}
// Tägliche Änderung der Zufriedenheit (auch für die Vorschau in der Laune-Ansicht)
function satDelta(p,dow,st,MB,HDB){const w=worksOn(p,dow,st)||!p.sick&&(dutyOn(p,dow)||icWork(p,dow)),t=tol(p),hh0=byId(p.home);let dlt=(w?-(7-t):t)+MB+(HDB[p.home]||0)+(p.job?(HDB[p.job]||0)*.6:0)+relSat(p)+(hh0?yardBonus(hh0)+homeBonus(p,hh0):0)+mournEff(p)+(S.b.some(b=>b.type==='leuchtturm'&&built(b))?.05:0);
 const hi=hh0&&((p.apt||0)===1?hh0.items2:hh0.items);if(SEA===0&&!(hi&&hi.ofen))dlt-=.6;if(SEA===1)dlt+=.2;if(SEA===2)dlt+=.4;if(p.sick)dlt-=1;return dlt}
function satHDB(){const HDB={};for(const b of S.b)if(b.hd&&b.hd.length)HDB[b.id]=Math.min(.15,.04*HDECO.filter(x=>x.s===SEA&&b.hd.includes(x.id)).length);return HDB}
// Vorschau: Zufriedenheit in zwei Wochen, wenn alles so weiterläuft
function satIn2W(p){const day=Math.floor(gNow()/24),MB=meetBonus()+.05*spzSum('dorf'),HDB=satHDB();let s=p.sat;for(let k=1;k<=14;k++){const dow=(day+k)%7;s=clamp(s+satDelta(p,dow,careStay2(dow),MB,HDB),0,100)}return s}
// Punkte, die jemand an einem Arbeitstag erarbeitet (vor Essen und Dorfkosten), bei Zufriedenheit sat
function dayPts(p,sat){const b=p.job&&byId(p.job);if(!b||!built(b))return 0;const d=DB(b);if(!d.rate)return 0;const pi=d.kind==='work'?prodInfo(b,null):{m:1};const e=(sat>=50?1+(sat-50)/250:.35+.65*sat/50)*(p.train?.8:1)*offMul(p);return d.rate*e*eduMul(p,b)*(pi.m||0)*9}
function daily(day){unlockCheck();try{traderRestock()}catch(e){}const dow=day%7,W=Math.floor(day/7),st=careStay2(dow),ar=arztOn(),gh=day*24+24;
 const MB=meetBonus()+.05*spzSum('dorf'),HDB={};for(const b of S.b)if(b.hd&&b.hd.length)HDB[b.id]=Math.min(.15,.04*HDECO.filter(x=>x.s===SEA&&b.hd.includes(x.id)).length);
 for(const p of S.p){if(p.kid){p.sat+=(75-p.sat)*.2;continue}
  const dlt=satDelta(p,dow,st,MB,HDB);if(p.fb)p.fb=Math.max(0,p.fb-1/28);
  p.sat=clamp(p.sat+dlt,0,100)}
 // Krankheit
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.sick){if(gh>=p.sick.until){const pd=S.pan&&S.pan.until>W;let dr=p.sick.sev>=3?(ar?.002:.03):p.sick.sev===2?(ar?.0003:.004):0;if(a>70||a<2)dr*=2;
    if(pd&&S.pan.dead>=S.pan.cap)dr=0;if(rnd()<dr){if(pd)S.pan.dead++;mournDeath(p);removePerson(p,`${pName(p)} ist nach schwerer Krankheit verstorben.`);continue}
    p.sick=null;p.imm=W+6;news(`${p.first} ist wieder gesund.`)}else if(p.sick.until-gh>24*21)p.sick.until=gh+24*7;continue}
  if(p.imm&&W<p.imm)continue;
  const kh=byId(p.home);let ch=.0025*(SEA===0?2:SEA===3?1.3:1)*(a>65?2:1)*(ar?.6:1)*(kh&&kh.kloIn?.6:[1,.85,.7][(kh&&kh.klo)||0]);if(rnd()<ch){const sev=rnd()<.7?1:rnd()<.8?2:3;p.sick={sev,until:gh+sickDays(p,sev)*24};news(`${p.first} ist ${['','leicht','ernsthaft','schwer'][sev]} erkrankt.`)}}
 if(!(S.pan&&S.pan.until>W)&&W>(S.week0+20)&&W>(S.lastPan||-99)+20&&rnd()<.00015){S.lastPan=W;S.pan={until:W+4,dead:0,cap:Math.floor(pop()/3)};news('Eine Grippewelle zieht durchs Land.');toast('Eine Grippewelle zieht durchs Land! Ein Arzt hilft sehr.');
  for(const p of S.p)if(!p.sick&&!(p.imm&&W<p.imm)&&rnd()<.4){const sev=rnd()<.6?1:2+(rnd()<.3);p.sick={sev,until:gh+sickDays(p,sev)*24*1.5}}}
 // Betriebe & Treffpunkte
 for(const b of S.b){const d=DB(b);if(!built(b))continue;
  if(d.kind==='work'){if(d.need==='forest')b.res=forestAt(b.x+d.w/2,b.y+d.h/2);
   if(!b.dec){if(workers(b).length<d.min){b.under=(b.under||0)+1;if(b.under>=DECAY[0]){b.dec=1;b.closed=0;news(LANG==='en'?`${tr(d.n)}: no staff for four weeks. It has closed and is starting to decay. Demolish or reopen?`:`${d.n} steht seit vier Wochen ohne Leute da und hat geschlossen. Es beginnt zu verfallen: abreißen oder wieder eröffnen?`);if(S.simGh==null)toast(`${d.n} hat geschlossen und verfällt.`)}}else b.under=0}
   else decayStep(b,d)}
  if(d.kind==='house'&&b.moved){const empty=!dwellers(b).length&&!(b.ord&&Object.keys(b.ord).length);
   if(!b.dec){if(empty){b.under=(b.under||0)+1;if(b.under>=DECAY[0]){b.dec=1;b.closed=0;news(`${d.n} steht seit vier Wochen leer und beginnt zu verfallen: abreißen oder renovieren?`);if(S.simGh==null)toast(`${d.n} steht leer und verfällt.`)}}else b.under=0}
   else if(empty)decayStep(b,d);else{b.dec=0;b.under=0;b.closed=0}}
  if(d.kind==='meet'){const sw=d.ground?1:typeof meetW==='function'?meetW(b):(d.sea||[1,1,1,1])[SEA],f=Math.min(.6,d.f*sw);for(let k=0;k<2;k++)tryFriend(f,WHERE[b.type]);
   if(rnd()<d.c*3*sw){const sg=adults().filter(p=>!p.partner&&ageOf(p)<60&&ageOf(p)>=18),a=pick(sg);if(a){const fr=sg.filter(q=>q!==a&&a.friends.includes(q.id)&&!kin(a,q)&&agesOK(a,q));if(fr.length){const b2=pick(fr);a.partner=b2.id;b2.partner=a.id;
    news(b.type==='kirche'?`Hochzeit! ${a.first} und ${b2.first} haben geheiratet.`:`${a.first} und ${b2.first} sind jetzt ein Paar.`);if(b.type==='kirche')press('Hochzeit in der Dorfkirche',`${pName(a)} und ${pName(b2)} haben sich das Jawort gegeben. Das ganze Dorf gratuliert.`);
    coupleMove(a,b2)}}}}}
 // Zuzug
 const avg=S.p.reduce((s,p)=>s+p.sat,0)/Math.max(1,S.p.length);
 zuzug(avg);
 govTrim();trainDay();affairs();fights();tempDay();rentDay();orderTick(curW());calDay(day+1);dinnerDay(day+1);if(typeof fireDay==='function')fireDay(day+1);
 if(dow===6)weekly(W+1)}
function weekly(W){const ar=arztOn();{const th=taxFree();if(S.pts>th){const tx=Math.round((S.pts-th)*.12);S.pts-=tx;S.book=S.book||{};S.book.tax=tx;S.taxSum=(S.taxSum||0)+tx}else if(S.book)S.book.tax=0}
 for(const b of S.b){if(!b.animals||!b.animals.length)continue;for(const a of[...b.animals])if(W>=a.die){b.animals=b.animals.filter(x=>x!==a);const yr=Math.round((W-a.born)/52);
  news(`${ANIM[a.t].n}${a.n?' '+a.n:''} vom ${DB(b).n} ist mit ${yr} Jahren gestorben.${a.e?` Sie hat ${Math.round(a.e)} Punkte eingebracht.`:''}`)}}
 for(const p of[...S.p]){const a=ageOf(p);
  if(p.kid&&a>=16){p.kid=false;p.wd=[0,0,0,0,0,1,0];news(`${p.first} ist jetzt 16 und darf am Wochenende aushelfen.`)}
  if(!p.kid&&a===18&&!p.adult18){p.adult18=1;comeOfAge(p)}
  if(!p.kid&&a>=67&&!p.retired){p.retired=true;p.job=null;news(`${pName(p)} geht in den Ruhestand.`)}
  if(ageFr(p)>=lifeOf(p)){press('Nachruf',`${pName(p)} ist mit ${a} Jahren friedlich eingeschlafen. Das Dorf trauert.`);mournDeath(p);removePerson(p,`${pName(p)} ist im Alter von ${a} Jahren friedlich eingeschlafen.`);continue}
  if(p.train&&W>=p.train.until){p.edu=p.train.k;p.train=null;eduFav(p);news(`${p.first} hat die Ausbildung zum ${BT[p.edu].job[0]} abgeschlossen.`)}}
 shelterWeek(W);pregWeek(W);wlAuto();wgWeek();petWeek();fieldWeek(W);winterAnimals(W);eduWeek();groupWeek()}
function advance(to){if(S.simGh==null)S.simGh=to;if(to-S.simGh>24*7*60)S.simGh=to-24*7*60;let g=S.simGh,day=-1,st=null;
 while(g<to-1e-9){const nx=Math.min(to,Math.floor(g)+1),dt=nx-g,hr=Math.floor(g)%24,dy=Math.floor(g/24),dow=dy%7;S.simGh=g;if(dy!==day){day=dy;st=careStay(dow)}
  if(hr>=8&&hr<17)earn(dow,dt,st);if(hr===17&&g===Math.floor(g))flush();if(Math.floor(nx/24)>dy){updSeasonAt(dy+1);daily(dy)}g=nx}S.simGh=to}
function updSeasonAt(day){SEA=seasonOf(Math.floor(day/7))}
const festCool=()=>Math.max(0,S.lastFest+96-gNow());
const festActive=()=>S.fest&&S.fest.until>gNow();
// Auf dem Dorfplatz geht immer nur eine Sache: ein Fest, ein Markttag, ein Wettkampf oder ein Feiertag auf dem Platz
function plazaBusy(){const EN=LANG==='en';if(festActive()){const f=festById(S.fest.id);return EN?`${tr(f?f.n:'Fest')} is on right now.`:`Gerade läuft: ${f?f.n:'ein Fest'}.`}
 const hol=typeof holG==='function'&&holG(gNow());if(hol&&hol.pz&&plazaB())return EN?`Today is ${tr(hol.n)}, the square is taken.`:`Heute ist ${hol.n}, der Platz ist belegt.`;return null}
const festBonus=f=>{const raw=f.b+spzSum('fest')+S.decor.reduce((s,id)=>s+(typeof decorOn!=='function'||decorOn(id)?DECOR.find(d=>d.id===id).b:0),0),c=plazaCap();return Math.round(raw*Math.min(1,c/Math.max(1,pop())))};
const yearOf=w=>Math.floor((w+S.yoff)/52);
function seasonFestOpen(f){const w=curW(),yw=yWeek(w);return SEASONS[f.s]&&Math.floor(yw/13)===f.s&&yw%13>=f.w[0]&&yw%13<=f.w[1]&&(S.sf[f.id]!==yearOf(w))}
function startFest(f){const seasonal=!!FESTS_S.includes(f),fp=festPrice(f);if(!plazaB()||plazaBusy()||S.pts<fp||(!seasonal&&(festCool()>0||pop()<f.u))||(seasonal&&!seasonFestOpen(f)))return;S.pts-=fp;const g=gNow();S.fest={id:f.id,until:g+4};
 if(seasonal)S.sf[f.id]=yearOf(curW());else S.lastFest=g;const bon=festBonus(f),sw=festSwing(f);for(const p of S.p){p.sat=clamp(p.sat+bon,0,100);p.fb=Math.max(p.fb||0,sw)}
 for(let k=0;k<(seasonal?6:4);k++)tryFriend(.6,'auf dem Fest');news(`${f.n} auf dem Dorfplatz: alle +${bon} Zufriedenheit, Festschwung für ${fmtD(sw)} Extratag.`);press(`${f.n} begeistert das Dorf`,`Auf dem Dorfplatz wurde gefeiert. Die Stimmung ist bestens.`);toast(`${f.n} beginnt! Zufriedenheit +${bon}`)}
const festSwing=f=>{const c=plazaCap();return Math.round((FESTS_S.includes(f)?1:(f.sw||.5))*Math.min(1,c/Math.max(1,pop()))*100)/100};
const fmtD=v=>String(Math.round(v*10)/10).replace('.',',');
const festById=id=>FESTS.find(f=>f.id===id)||FESTS_S.find(f=>f.id===id)||({markttag:{id,n:'Markttag'},wettkampf:{id,n:'Wettkampf'},regional:{id,n:'Regionalfest'},cup:{id,n:'Dorfwettkampf'}}[id]||null);

// Bauen, Abreißen, Versetzen
function placeB(type,x,y,rot){const d=DT(type,rot||0),b={id:S.nid++,type,x,y,rot:rot||0,v:rnd()*5|0,pend:0,items:{},beds:[],ext:[],done:now()+(d.kind==='deco'?1500:d.kind==='house'?20000:30000),moved:d.kind!=='house',dec:0,under:0};
 if(typeof resOf==='function'&&resOf(type))b.keep=.25;if(INPUT[type]){b.inv={};for(const k in INPUT[type])b.inv[k]=INPUT[type][k]*10}
 b.dur=b.done-now();const en=entOf(type,x,y,b.id,b.rot);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}S.b.push(b);rebuildNet();return b}
function moveB(b,x,y,rot){occupy(b,false);if(rot!=null)b.rot=rot;const dx=x-b.x,dy=y-b.y;b.x=x;b.y=y;b.ext=(b.ext||[]).map(([a,c])=>[a+dx,c+dy]).filter(([a,c])=>inMap(a,c)&&!OCC[ix(a,c)]&&!TT[ix(a,c)]&&!ELEV[ix(a,c)]);
 const en=entOf(b.type,x,y,b.id,b.rot);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}b.done=now()+8000;b.dur=8000;rebuildNet()}
