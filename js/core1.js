// ---------- Karte, Wege, Zustand, Simulation ----------
let OFF=0;
const now=()=>Date.now()+OFF;
const gOf=t=>(t-new Date(t).getTimezoneOffset()*60000)/GHMS;
const gNow=()=>gOf(now());
const rnd=Math.random,pick=a=>a[rnd()*a.length|0];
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
function genTile(x,y){const sd=S.seed,ph=S.ph,dS=Math.hypot(x-START[0],y-START[1]);
 const n1=vn(sd+1,x,y,9),n2=vn(sd+2,x,y,4),n3=vn(sd+3,x,y,6),n4=vn(sd+4,x,y,5),big=vn(sd+6,x,y,22);
 const m=n1*.5+n2*.16+Math.max(0,1-Math.hypot(x-4,y-5)/24)*.8+Math.max(0,1-Math.hypot(x-52,y-51)/15)*.62+Math.max(0,1-Math.hypot(x-51,y-6)/12)*.5+Math.max(0,big-.52)*1.8*clamp((dS-34)/20,0,1);
 let el=m>.97?3:m>.85?2:m>.73?1:0,tt=0,tr=0;const cx=Math.round(38+Math.sin(y*.16+ph)*5+Math.sin(y*.05+ph*2)*4);
 if(x>=cx-4&&x<=cx+3){if(x>=cx-1&&x<=cx)tt=1;el=Math.min(el,Math.abs(x-cx)>2?1:0)}
 const dp=((x-POND[0])/3.2)**2+((y-POND[1])/2.3)**2;if(dp<1)tt=1;if(dp<2.5)el=0;
 const lk=vn(sd+7,x,y,11);if(dS>34&&lk<.14){tt=1;el=0}else if(dS>34&&lk<.2)el=0;
 if(dS<5+n2*2.5)return[dS<5?0:tt,0,0];
 if(!tt&&el<2){let den=clamp(n3*1.5-.05,0,.94);if(el)den*=.3;if(Math.abs(x-cx)<=2)den*=.4;if(dp<2.2||lk<.2&&dS>34)den*=.4;if(h2(sd+9,x,y)<den)tr=n4>.64?2:1;else if(h2(sd+11,x,y)<.02)tr=4}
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
const expCost=()=>Math.round(150*Math.pow(1.4,S.exp||0));

// Zustand & Zeit
let S=null,netVer=0,ROADS=[],ROOTM=null,SEA=0,SNOWV=1;
const byId=id=>S.b.find(b=>b.id===id);
const built=b=>now()>=b.done;
const pop=()=>S.p.length;
const adults=()=>S.p.filter(p=>!p.kid);
const pName=p=>`${p.first} ${p.sur}`;
const stage=()=>{let s=STAGES[0][1];for(const[n,t]of STAGES)if(pop()>=n)s=t;return s};
const weekAbs=g=>Math.floor(g/168);
const yWeek=w=>((w+S.yoff)%52+52)%52;
const seasonOf=w=>Math.floor(yWeek(w)/13);
const ageOf=p=>Math.max(0,Math.floor((weekAbs(gNow())-p.born)/52));
const nDays=p=>p.wd.filter(Boolean).length;
function updSeason(){const yw=yWeek(weekAbs(gNow()));SEA=Math.floor(yw/13);SNOWV=yw<=11?1:yw===12?.7:yw===13?.35:yw===50?.4:yw===51?.75:0}
const walkable=i=>ROAD[i]>0||PLZ[i]===1;
const passable=(x,y)=>{if(!inMap(x,y))return false;const i=ix(x,y);return ELEV[i]===0&&(!TT[i]||BRIDGE[i])&&(!OCC[i]||PLZ[i])};
function bTiles(b){const d=BT[b.type],t=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)t.push([b.x+i,b.y+j]);for(const e of b.ext||[])t.push(e);return t}
function occupy(b,on){const d=BT[b.type];for(const[x,y]of bTiles(b)){if(!inMap(x,y))continue;const k=ix(x,y);OCC[k]=on?b.id:0;PLZ[k]=on&&d.plaza?1:0;if(on){TREE[k]=0;if(ROAD[k]<3&&!d.plaza)ROAD[k]=0}}}
function entOf(type,x,y,self){const d=BT[type];if(d.kind==='deco')return null;const c=[];
 const ord=n=>{const o=[];const m=Math.floor((n-1)/2);for(let k=0;k<n;k++){const a=m+(k%2?-(k+1)/2:k/2);if(a>=0&&a<n&&!o.includes(a))o.push(a)}for(let a=0;a<n;a++)if(!o.includes(a))o.push(a);return o};
 for(const i of ord(d.w))c.push([x+i,y+d.h,'L']);for(const j of ord(d.h))c.push([x+d.w,y+j,'R']);for(const i of ord(d.w))c.push([x+i,y-1,'B']);for(const j of ord(d.h))c.push([x-1,y+j,'B']);
 const ok=c.filter(([a,b])=>{if(!inMap(a,b))return false;const k=ix(a,b);return ELEV[k]===0&&(!TT[k]||BRIDGE[k])&&(!OCC[k]||OCC[k]===self||PLZ[k])});
 if(!ok.length)return null;const r=ok.find(([a,b])=>ROAD[ix(a,b)]>0)||ok[0];return{e:[r[0],r[1]],face:r[2]}}
function forestAt(cx,cy){let n=0;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=Math.floor(cx+i),y=Math.floor(cy+j);if(inMap(x,y)&&Math.hypot(i,j)<=5.5&&(TREE[ix(x,y)]===1||TREE[ix(x,y)]===2))n++}return n}
function needOK(type,x,y){const d=BT[type];if(!d.need)return'';
 if(d.need==='water'){for(let j=-1;j<=d.h;j++)for(let i=-1;i<=d.w;i++)if(inMap(x+i,y+j)&&TT[ix(x+i,y+j)])return'';return'Muss direkt am Wasser stehen.'}
 if(d.need==='mount'){for(let j=-3;j<d.h+3;j++)for(let i=-3;i<d.w+3;i++)if(inMap(x+i,y+j)&&ELEV[ix(x+i,y+j)])return'';return'Muss nah am Berg stehen.'}
 return forestAt(x+d.w/2,y+d.h/2)>=8?'':'Zu wenig Wald in der Nähe (mindestens 8 Bäume).'}
function canPlace(type,x,y,self){const d=BT[type];
 for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){if(!inMap(x+i,y+j))return'Außerhalb der Karte.';const k=ix(x+i,y+j);
  if(ELEV[k]&&type!=='steinbruch')return'Am Berg kann man nicht bauen.';if(TT[k])return BRIDGE[k]?'Auf der Brücke kann man nicht bauen.':'Nicht aufs Wasser.';
  if(OCC[k]&&OCC[k]!==self)return'Hier steht schon etwas.';if(TREE[k])return'Hier stehen noch Bäume oder Felsen. Erst roden.';if(ROAD[k]>=3&&!d.plaza)return'Hier verläuft eine Fahrstraße. Erst zurückbauen.'}
 if(d.kind!=='deco'&&!entOf(type,x,y,self))return'Kein Platz für einen Eingang.';return needOK(type,x,y)}

// Wegenetz
function rootTile(){const b=S.b.find(b=>b.type==='hof'&&b.ent)||S.b.find(b=>b.ent);return b?b.ent:null}
function comp(r){const m=new Uint8Array(NN);if(!r||!inMap(r[0],r[1]))return m;const s=ix(r[0],r[1]);if(!walkable(s))return m;const q=[s];m[s]=1;
 for(let k=0;k<q.length;k++){const c=q[k],x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!m[n]&&walkable(n)){m[n]=1;q.push(n)}}}return m}
function route(from,mark,dry){const fi=ix(from[0],from[1]);if(mark[fi])return[fi];const M=NN*5,dist=new Float32Array(M).fill(1e9),prev=new Int32Array(M).fill(-1),H=[];
 const push=(d,i)=>{H.push([d,i]);let k=H.length-1;while(k){const p=(k-1)>>1;if(H[p][0]<=H[k][0])break;[H[p],H[k]]=[H[k],H[p]];k=p}};
 const pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const a=2*k+1,b=a+1;let m=k;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return t};
 const s0=fi*5+4;dist[s0]=0;push(0,s0);let end=-1;
 while(H.length){const[d,s]=pop();if(d>dist[s])continue;const c=s/5|0,dr=s%5;if(mark[c]){end=s;break}const x=tX(c),y=tY(c);
  for(let k=0;k<4;k++){const nx=x+NB[k][0],ny=y+NB[k][1];if(!passable(nx,ny))continue;const n=ix(nx,ny);const w=(ROAD[n]||PLZ[n]?1:TREE[n]===4?14:TREE[n]?7:3)+(dr!==4&&dr!==k?2:0),ns=n*5+k;if(d+w<dist[ns]){dist[ns]=d+w;prev[ns]=s;push(d+w,ns)}}}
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
const dwellers=b=>S.p.filter(p=>p.home===b.id);
const abrissOn=()=>S.b.some(b=>b.type==='abriss'&&built(b)&&!b.dec&&workers(b).length>=BT.abriss.min);
const demoCost=b=>{const c=Math.max(8,Math.round(BT[b.type].cost*.25));return abrissOn()?Math.ceil(c/2):c};
const upCost=L=>[0,0,4,10][L+1]||0;
const downCost=L=>{const c=[0,0,2,3][L]||0;return abrissOn()?Math.max(1,Math.ceil(c/2)):c};
function typeCount(t){return S.b.filter(b=>b.type===t).length}
const priceT=()=>1+pop()/12, priceI=()=>1+pop()/60;
function costOf(t){const d=BT[t];if(d.kind==='house'){const n=S.b.filter(b=>BT[b.type].kind==='house').length;return Math.round((d.cost+(t==='kate'?20:30)*Math.max(0,n-1))*(1+pop()/24))}
 if(t==='laterne')return Math.round(d.cost*priceI());if(d.kind==='work')return Math.round(d.cost*(1+.25*typeCount(t))*priceT());return Math.round(d.cost*priceT())}
const itemPrice=x=>Math.round(x.p*priceI());const decorPrice=d=>Math.round(d.p*priceT());const animPrice=a=>Math.round(ANIM[a].p*priceI());
const festPrice=f=>Math.round(f.p+(f.h||0)*pop());const reopenCost=b=>Math.round(BT[b.type].cost*priceT()*[0,.2,.5,.8][b.dec]);
const mktFee=()=>Math.round(20+2*pop());
const unique=t=>BT[t].kind==='meet';
const plazaB=()=>S.b.find(b=>b.type==='dorfplatz'&&built(b));
const plazaCap=()=>{const b=plazaB();return b?(9+(b.ext||[]).length)*3:0};
const plazaExtCost=b=>Math.round((12+2*(b.ext||[]).length)*priceI());
function plazaCanAdd(b,x,y){if(!inMap(x,y))return false;const k=ix(x,y);if(OCC[k]||TREE[k]||TT[k]||ELEV[k]||ROAD[k]>=3)return false;return NB.some(([a,c])=>inMap(x+a,y+c)&&OCC[ix(x+a,y+c)]===b.id)}

// Leute
function usedNames(){return new Set(S.p.map(p=>p.first))}
const curW=()=>weekAbs(gNow());
function mkP(o){const sex=o.sex||(rnd()<.5?'m':'f'),kid=!!o.kid,used=usedNames();
 const pool=(kid?(sex==='m'?KM_NAMES:KF_NAMES):(sex==='m'?M_NAMES:F_NAMES)).filter(n=>!used.has(n));
 const age=o.age!=null?o.age:kid?2+(rnd()*11|0):19+(rnd()*40|0);delete o.age;
 const P0=Object.assign({id:S.nid++,first:pick(pool.length?pool:(sex==='m'?M_NAMES:F_NAMES)),sur:'Neu',sex,kid,born:curW()-age*52-(rnd()*51|0),fam:0,home:null,job:null,wd:[1,1,1,0,0,0,0],sat:72,
  style:pick(STYK),social:rnd()<.5?'Familie':'Freunde',fav:pick(WORKS),edu:null,train:null,sick:null,partner:null,friends:[],native:false,tal:mkTal(),sk:{holz:0,lauf:0,eis:0,sang:0},spend:Math.round((.1+rnd()*.15)*100)/100,wins:0,look:{c:pick(COATS),h:pick(HATS),r:pick(HAIR),hs:rnd()*3|0}},o,{sex,kid});if(!P0.clans)P0.clans=[P0.fam];return P0}
function freeSur(){const u=new Set(S.p.map(p=>p.sur));const f=SURN.filter(s=>!u.has(s));return pick(f.length?f:SURN)}
function family(h,size){const sur=freeSur(),fam=S.nid++,a=mkP({sur,fam,home:h.id});if(rnd()<.25)a.edu=pick(QUALS);S.p.push(a);const out=[a];
 if(size>=2){const b=mkP({sur,fam,home:h.id,sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*10-5|0),19,60)});a.partner=b.id;b.partner=a.id;S.p.push(b);out.push(b)}
 for(let k=2;k<size;k++){const c=mkP({sur,fam,home:h.id,kid:true});S.p.push(c);out.push(c)}return out}
function moveInFamily(h){const cap=BT[h.type].cap,r=rnd();const size=Math.max(1,Math.min(cap,r<.2?1:r<.5?2:r<.8?3:4));const f=family(h,size);f.forEach(q=>q.arr=1);ensureBeds();
 news(size===1?`${pName(f[0])} zieht ein.`:`Familie ${f[0].sur} zieht ein (${size} Personen).`);toast(`Neue Nachbarn: Familie ${f[0].sur}`)}
const jobName=p=>{if(p.kid)return ageOf(p)<2?'Kleinkind':schoolOn()&&ageOf(p)>=2?'Schulkind':'Kind';if(p.retired)return'im Ruhestand';const b=p.job&&byId(p.job);return b?BT[b.type].job[p.sex==='f'?1:0]:'ohne Arbeit'};
const favName=p=>BT[p.fav].job[p.sex==='f'?1:0];
const eduName=k=>BT[k].job[0]+'/in';
function freeBed(){return S.b.find(b=>BT[b.type].kind==='house'&&built(b)&&b.moved&&BT[b.type].cap>dwellers(b).length)}
function ensureBeds(){for(const h of S.b){if(BT[h.type].kind!=='house')continue;h.beds=h.beds||[];const dw=dwellers(h).map(p=>p.id);
 for(const bd of h.beds)bd.o=bd.o.filter(id=>dw.includes(id));h.beds=h.beds.filter(bd=>bd.o.length);
 for(const id of dw)if(!h.beds.some(bd=>bd.o.includes(id)))h.beds.push({o:[id],lvl:0})}}
const bedOf=p=>{const h=byId(p.home);return h&&h.beds?h.beds.find(bd=>bd.o.includes(p.id)):null};
function removePerson(p,why){S.p=S.p.filter(q=>q!==p);for(const q of S.p){q.friends=q.friends.filter(id=>id!==p.id);if(q.partner===p.id)q.partner=null}A.delete(p.id);if(S.mayor===p.id)S.mayor=null;if(S.council)S.council=S.council.filter(id=>id!==p.id);ensureBeds();if(why)news(why)}

// Zufriedenheit & Arbeit
function tolParts(p){const b=p.job&&byId(p.job),h=byId(p.home);const job=b&&b.type===p.fav?.6:0,n=h?Object.values(h.items||{}).filter(id=>ITEM[id]&&ITEM[id].s===p.style).length:0;
 const soc=p.social==='Familie'?((p.partner||S.p.some(q=>q!==p&&q.fam===p.fam&&q.home===p.home))?.4:0):(p.friends.length>=3?.4:p.friends.length>=2?.3:p.friends.length?.15:0);
 const edu=b&&p.edu&&p.edu===b.type?.4:0,bd=bedOf(p),bed=bd?[0,.2,.4,.6][bd.lvl]+(bd.o.length>1?.2:0):0,int=Math.min(.6,n*.15);
 const com=Math.min(2,job+int+soc+edu+bed);return{job,int,n,soc,edu,bed,com,fest:Math.min(1,p.fb||0)}}
const tol=p=>{const t=tolParts(p);return Math.min(6,3+t.com+t.fest)};
const offMul=p=>S.mayor===p.id?.85:(S.council||[]).includes(p.id)?.92:1;
const eff=p=>(p.sat>=50?1+(p.sat-50)/250:.35+.65*p.sat/50)*(p.train?.8:1)*offMul(p);
const eduMul=(p,b)=>BT[b.type].qual&&p.edu!==b.type?(BT[b.type].qual===2?0:.5):1;
const cap=b=>Math.round(5*9*BT[b.type].rate*BT[b.type].slots+5*animDay(b).pts);
const schoolOn=()=>operating('schule');
const arztOn=()=>S.b.some(b=>b.type==='arzt'&&built(b)&&!b.dec&&workers(b).some(p=>p.edu==='arzt'&&!p.sick));
function operating(t){return S.b.some(b=>b.type===t&&built(b)&&!b.dec&&workers(b).length>=BT[t].min)}
const careAge=()=>schoolOn()?2:5;
function careStay(dow){const st=new Set(),ca=careAge();for(const h of S.b){if(BT[h.type].kind!=='house')continue;const dw=dwellers(h);if(!dw.some(p=>p.kid&&ageOf(p)<ca))continue;
 const ad=dw.filter(p=>!p.kid&&!p.sick);if(!ad.length)continue;if(ad.some(p=>!(p.job&&p.wd[dow]&&!p.retired)))continue;
 ad.sort((a,b)=>eff(a)-eff(b));st.add(ad[0].id)}return st}
const worksOn=(p,dow,st)=>!!(p.job&&p.wd[dow]&&!p.sick&&!p.retired&&!(st&&st.has(p.id)));
function prodInfo(b,dow,stIn){const d=BT[b.type],ws=workers(b),st=dow==null?null:(stIn||careStay(dow)),pr=dow==null?ws.filter(p=>!p.sick):ws.filter(p=>worksOn(p,dow,st)),f=[];let m=1;
 if(b.dec)return{m:0,f:['geschlossen'],n:pr.length};if(b.cut)return{m:0,f:['kein Weg ins Dorf'],n:pr.length};
 if(pr.length<d.min)return{m:0,f:[`zu wenig Leute (mindestens ${d.min})`],n:pr.length};
 const sf=d.slots===d.min?1:.6+.4*(pr.length-d.min)/(d.slots-d.min);if(sf<1)f.push(`nur ${pr.length} von ${d.slots} Leuten: ×${Math.round(sf*100)} %`);m*=sf;
 const rb=[0,1,1.1,1.2][b.rl||0];if(rb>1)f.push(`${LVL[b.rl]} ins Dorf: +${Math.round((rb-1)*100)} %`);m*=rb;
 if(d.road&&(b.rl||0)<d.road){m*=.3;f.push(`braucht ${LVL[d.road]}: nur 30 %`)}
 if(d.need==='forest'){const r=clamp((b.res||12)/12,.3,1);if(r<1)f.push(`wenig Wald: ×${Math.round(r*100)} %`);m*=r}
 if(d.syn&&operating(d.syn)){m*=1.15;f.push(`${BT[d.syn].n} im Dorf: +15 %`)}
 if(b.type==='kraemer'){const k=Math.min(10,WORKS.filter(t=>t!=='kraemer'&&operating(t)).length);m*=1+.03*k;if(k)f.push(`${k} andere Gewerbe: +${k*3} %`)}
 const ns=S.b.filter(x=>x.type===b.type&&built(x)&&!x.dec).length;if(ns>1&&!['schule','arzt'].includes(b.type)){const sf2=Math.max(.6,1-.08*(ns-1));m*=sf2;f.push(`${ns} gleiche Betriebe im Dorf: −${Math.round((1-sf2)*100)} %`)}
 const um=upMul(b);if(um>1){m*=um;f.push(`Ausstattung: +${Math.round((um-1)*100)} %`)}const am=animMul(b);if(am>1){m*=am;f.push(`Tiere: +${Math.round((am-1)*100)} %`)}
 const gb=govBonus(b);if(gb.v){m*=1+gb.v;f.push(`${gb.t}: +${Math.round(gb.v*100)} %`)}
 {const ia=inputAvail(b);if(ia<1){const f2=.5+.5*ia;m*=f2;f.push(`${ia<=0?'Rohstoffe fehlen':'Rohstoffe knapp'}: ×${Math.round(f2*100)} %`)}}
 const sm=SEAMUL[b.type];if(sm&&sm[SEA]!==1){m*=sm[SEA];f.push(`${SEASONS[SEA]}: ${sm[SEA]>1?'+':''}${Math.round((sm[SEA]-1)*100)} %`)}
 if(d.qual&&pr.some(p=>p.edu!==b.type))f.push(d.qual===2?'ohne Ausbildung geht es nicht':'ohne Ausbildung nur halbe Kraft');
 return{m,f,n:pr.length}}
