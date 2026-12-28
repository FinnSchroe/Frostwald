// ---------- Gemeinsame Karte (6.41): ein Tal mit 8 Plätzen ----------
// Stufe 1 (lokal, ohne Server): feste Küstenkarte, Platz aussuchen ab 9 Einwohnern. Gruppen per Code folgen.
// Die Plätze grenzen direkt aneinander (4 Spalten x 2 Reihen, je TALP x TALP Felder). Das eigene Dorf liegt mittig im Platz;
// Gelände rundherum kommt aus talTile() und läuft über die Platzgrenzen weiter (Fluss, Küste, Gebirge).
// Leistung (gemessen mit s221-Dorf, 15.12.2026): Kartengröße 56², 112², 168² ändert die Bildzeit nicht (Renderer schneidet aufs Bild zu).
// Grenze für die Zahl der Plätze sind Ladezeit und Übersicht, nicht das Ruckeln: 8 Plätze.
const TALP=96,TALC=4,TALR=2,TALW=TALP*TALC,TALH=TALP*TALR,TALSD=7717,TALMIN=9;
const TLx=(de,en)=>LANG==='en'?en:de;
const TALPL=[
 {k:'see',n:['Bergsee','Mountain lake'],d:['Ein klarer See zwischen hohen Gipfeln. Im Winter friert er spiegelglatt zu.','A clear lake between high peaks. In winter it freezes as smooth as glass.']},
 {k:'fall',n:['Wasserfall','Waterfall'],d:['Hier stürzt der große Fluss von den Felsen. Er fließt hinab bis ins Meer.','Here the great river tumbles off the cliffs. It runs all the way down to the sea.']},
 {k:'birke',n:['Birkenhain','Birch grove'],d:['Helle Birkenwälder und ein alter Steinbruch auf dem Hügel.','Bright birch woods and an old quarry on the hill.']},
 {k:'fjord',n:['Fjord','Fjord'],d:['Ein schmaler Meeresarm zwischen steilen Klippen. Hier sieht man das Nordlicht am besten.','A narrow arm of the sea between steep cliffs. The best place to watch the northern lights.']},
 {k:'eiche',n:['Eicheninsel','Oak island'],d:['Eine Insel voller uralter Eichen. Mittendrin steht die älteste Eiche der Küste. Die Fähre bringt dich vom Festland herüber.','An island full of ancient oaks, with the oldest oak on the coast in its midst. The ferry brings you over from the mainland.']},
 {k:'aue',n:['Wieseninsel','Meadow island'],d:['Flache, fruchtbare Insel mit einem stillen Altwasser. Guter Boden, wenig Wald.','A flat, fertile island with a quiet backwater. Good soil, little forest.']},
 {k:'weiher',n:['Schilfinsel','Reed island'],d:['Kleine Weiher und hohes Schilf. Im Winter ein Paradies für Eisläufer.','Small ponds and tall reeds. In winter a paradise for skaters.']},
 {k:'bucht',n:['Salzinsel','Salt island'],d:['Die äußerste Insel mit Sandstrand, Salzwiesen und Leuchtturm.','The outermost island with a sandy beach, salt meadows and a lighthouse.']}];
// 6.56 Festland mit Inseln (Finn): obere Reihe Festland, untere Reihe vier Inseln. Jeder Platz hat einen kleinen Hafen, Fähren verbinden sie.
const talCoastY=x=>Math.round(87+3*Math.sin(x*.028+.6)+1.6*Math.sin(x*.09+1));
// Inseln: jede etwas anders in Lage, Größe und Form; dazu ein paar Schären dazwischen
const TISL=[[46,53,37,31],[51,48,33,34],[47,52,39,30],[52,50,35,32]],TSKER=[[22,120,2.6],[118,108,2.2],[205,182,3],[300,186,2.4],[383,124,2.8],[96,180,2.2],[178,104,1.8],[374,104,2]];
const talHX=c=>c*TALP+60,TISLE_Y=105;
const TFERRY=[0,1,2,3].map(c=>[[talHX(c),talCoastY(talHX(c))+6],[talHX(c),TISLE_Y]]);
const talName=i=>TLx(...TALPL[i].n);
// Fluss: vom Wasserfall (Platz 1, Nordrand) im Westband nach Süden, dann im Südband nach Osten bis in die Bucht
const TRIV=[[106,8],[103,30],[108,56],[102,84],[105,98]];
let TRIVM=null;
function talRiv(){if(TRIVM)return TRIVM;const M=new Uint8Array(TALW*TALH),P=TRIV,cr=(a,b,c,d,t)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
 for(let k=0;k<P.length-1;k++){const p0=P[Math.max(0,k-1)],p1=P[k],p2=P[k+1],p3=P[Math.min(P.length-1,k+2)];for(let t=0;t<1;t+=.02){const x=cr(p0[0],p1[0],p2[0],p3[0],t),y=cr(p0[1],p1[1],p2[1],p3[1],t),r=1.05+k/P.length*.9;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++){if(i<0||j<0||i>=TALW||j>=TALH)continue;const d=Math.hypot(i+.5-x,j+.5-y);if(d<=r)M[i+j*TALW]=1;else if(d<=r+2.5&&!M[i+j*TALW])M[i+j*TALW]=2}}}
 TRIVM=M;return M}
// Weiche Übergänge: Wald-Dichte und Baumart nahe einer Grenze teils vom Nachbarplatz (zufällig gestreut, Band TALB Felder)
const TALDM=[1,.8,.85,1,1.35,.5,1,1],TALB=16;
function talBlend(x,y){const c=x/TALP|0,r=y/TALP|0,lx=x-c*TALP,ly=y-r*TALP,u=h2(TALSD+31,x,y),w=(d)=>d<TALB?.5*Math.pow(1-d/TALB,1.4):0;let p=r*TALC+c,acc=0;
 for(const[dc,dr,d]of[[-1,0,lx],[1,0,TALP-1-lx],[0,-1,ly],[0,1,TALP-1-ly]]){const C=c+dc,R=r+dr;if(C<0||R<0||C>=TALC||R>=TALR)continue;acc+=w(d+(vn(TALSD+33,x,y,5)-.5)*8);if(u<acc)return R*TALC+C}return p}
const talRivD=(x,y)=>{const v=talRiv()[x+y*TALW];return v===1?0:v===2?2:9};
function talTile(x,y){const sd=TALSD,c=x/TALP|0,r=y/TALP|0,pi=r*TALC+c,lx=x-c*TALP,ly=y-r*TALP,dC=Math.hypot(lx-48,ly-48),
 n1=vn(sd+1,x,y,9),n2=vn(sd+2,x,y,4),n3=vn(sd+3,x,y,6),n4=vn(sd+4,x,y,5);
 let tt=0,el=0,tr=0,spec=0;const bp=talBlend(x,y);let dm=TALDM[bp];
 const m=n1*.5+n2*.16;if(m>.62)el=1;
 // Gebirge im Norden und Westen
 if(r===0&&c<3){const g=13+n2*9-(c===2?6:0);if(y<g)el=y<g-7?3:2}
 if(c===0&&x<8+n2*7)el=Math.max(el,x<4+n2*4?3:2);
 // Meer im Osten
 const sea=TALW-(7+n2*6);if(x>sea)tt=4;
 if(pi===0){const d=((lx-26)/14)**2+((ly-32)/9.5)**2+(n2-.5)*.5;if(d<1){tt=1;el=0}else if(d<1.9&&ly<36){el=Math.max(el,d<1.35?1:2)}else if(d<1.6)el=0;if(d<1)spec=1}
 if(pi===1){if(ly>=9&&ly<16&&Math.abs(lx-10)>2)el=Math.max(el,ly<13?3:2);}
 if(pi===2){const q=Math.hypot(lx-76,ly-22);if(q<7+n2*2){el=q<4?1:el;if(h2(sd+12,x,y)<.42)tr=4}}
 if(pi===3){const fy=30+Math.sin(x*.13)*3+Math.sin(x*.05)*2;if(lx>36&&Math.abs(y-fy)<1.6+(lx-36)/26){tt=4;el=0}else if(lx>30&&Math.abs(y-fy)<5+(lx-36)/22)el=Math.max(el,Math.abs(y-fy)<3.5+(lx-36)/26?2:1)}
 if(pi===5){const q=Math.hypot(lx-30,ly-58);if(q>6.2&&q<8.4&&lx>27)tt=1;}
 if(pi===6){for(const[px,py,pr]of[[18,22,4.6],[76,16,5.2],[82,64,4],[14,70,3.4],[60,84,3]])if(Math.hypot(lx-px,ly-py)<pr+(n2-.5)*1.6){tt=1;el=0}}
 if(r===0&&y>talCoastY(x)+(n2-.5)*3){tt=4;el=0}
 if(r===1){const I=TISL[c],d=((lx-I[0])/I[2])**2+((ly-I[1])/I[3])**2+(vn(sd+5,x,y,7)-.5)*.7+(vn(sd+6,x,y,3)-.5)*.18;if(d>=1&&talIsleKeep(x,y)<0){tt=4;el=0;for(const[sx,sy,sr]of TSKER)if(Math.hypot(x-sx,y-sy)<sr+(n2-.5)){tt=0;el=1}}else el=Math.min(el,1)}
 if(!tt&&talRivD(x,y)===0){tt=1;el=Math.min(el,pi===1&&ly<14?3:0)}
 if(!tt&&dC<5+n2*3)return[0,0,0];
 if(!tt&&el<2){let den=clamp(n3*1.5-.05,0,.94)*dm;if(el)den*=.35;if(talRivD(x,y)<3)den*=.4;if(h2(sd+9,x,y)<den)tr=bp===2?(n4>.75?1:2):bp===4?(n4>.7?1:3):n4>.7?2:1;else if(!tr&&h2(sd+11,x,y)<.015)tr=4}
 if(tt)tr=0;return[tt,el,tr]}
// Bestehende Küstendörfer auf einem Inselplatz behalten ihr Land (Spielstände von vor 6.56)
let TISK=null;function talIsleKeep(x,y){if(!TISK){TISK=[];try{for(const o of(talGet().tv||[]))if(o.p>=TALC){const v=o.vid===(S&&S.vid)?{bounds:[GX0,GY0,GW,GH],tal:S.tal}:vLoad(o.vid);if(v&&v.bounds&&v.tal)TISK.push([v.bounds[0]+v.tal.ox,v.bounds[1]+v.tal.oy,v.bounds[2],v.bounds[3],v.tt||Array.from(TT)])}}catch(e){}}
 // 6.76: nur wo dort wirklich Land ist. Vorher galt nach dem Neuladen auch das Wasser im Dorfgebiet als Land: Meer ohne Meerfarbe und ohne Strand
 for(const[a,b,w,h,tt]of TISK)if(x>=a&&y>=b&&x<a+w&&y<b+h&&!+tt[x-a+(y-b)*w])return 1;return -1}
// 6.76 Meerestiefe = Abstand zum nächsten Land (gleichmäßig nach allen Seiten, 0 bis 7); vorher zählte nur eine Richtung
let TALSDM=null,TALSDG=null;
function talSeaF(){const G=talGrid();if(TALSDM&&TALSDG===G)return TALSDM;const M=new Float32Array(TALW*TALH);for(let i=0;i<M.length;i++)M[i]=G.T[i]===4?9:-1;
 const st=(x,y,a,b,c)=>{const X=x+a,Y=y+b;if(X<0||Y<0||X>=TALW||Y>=TALH)return 99;return Math.max(-1,M[X+Y*TALW])+c};
 for(let y=0;y<TALH;y++)for(let x=0;x<TALW;x++){const i=x+y*TALW;if(M[i]>=0)M[i]=Math.min(M[i],st(x,y,-1,0,1),st(x,y,0,-1,1),st(x,y,-1,-1,1.4),st(x,y,1,-1,1.4))}
 for(let y=TALH-1;y>=0;y--)for(let x=TALW-1;x>=0;x--){const i=x+y*TALW;if(M[i]>=0)M[i]=Math.min(M[i],st(x,y,1,0,1),st(x,y,0,1,1),st(x,y,1,1,1.4),st(x,y,-1,1,1.4))}
 for(let i=0;i<M.length;i++)if(M[i]>7)M[i]=7;TALSDG=G;TALSDM=M;return M}
const talSeaD=(X,Y)=>Math.max(0,talSeaF()[X+Y*TALW]);
// Meer im eigenen Küstendorf (dort TT 1): Tiefe je Feld, -1 = kein Meer
let TALOWNS=null,TALOWNK='';
function talSeaMap(){const F=talSeaF(),o=S.tal,k=[GX0,GY0,GW,GH,o.ox,o.oy].join();if(TALOWNS&&TALOWNK===k&&TALOWNS.F===F)return TALOWNS;const M=new Float32Array(NN).fill(-1);
 for(let i=0;i<NN;i++){const X=tX(i)+o.ox,Y=tY(i)+o.oy;if(X>=0&&Y>=0&&X<TALW&&Y<TALH)M[i]=F[X+Y*TALW]}M.F=F;TALOWNS=M;TALOWNK=k;return M}
const talOpenSea=i=>!!(S&&S.tal&&TT[i]&&talSeaMap()[i]>=0);
let TALG=null,TALG0=null;
function talGrid(){if(TALG)return TALG;const G0=talGrid0(),RM=talRoads(),T=new Uint8Array(G0.T),E=new Uint8Array(G0.E),R=new Uint8Array(G0.R);for(let i=0;i<RM.length;i++)if(RM[i]){R[i]=0;if(E[i]>=2)E[i]=0;else if(E[i]===1&&RM[i]===1)E[i]=0;
  // 6.46 Pass: neben der Landstraße keine Bäume und keine Felswand (Finn)
  const x=i%TALW,y=i/TALW|0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;const j=X+Y*TALW,d=Math.max(Math.abs(a),Math.abs(b));if(d<=1){R[j]=0;if(E[j]>=2||(E[j]===1&&!T[j]))E[j]=0}else if(E[j]>=3)E[j]=2}}TALG={T,E,R,RM};return TALG}
// 6.80 (Finn): mehr normale Bäume und ein paar Felsen auf leeren Flächen, in Grüppchen gestreut. Alles lässt sich roden wie sonst auch.
// Rund um die Platzmitte bleibt es licht, damit ein neues Dorf Bauland hat; auf der Wieseninsel stehen weniger.
function talMoreTree(x,y){const c=x/TALP|0,r=y/TALP|0,d=Math.hypot(x-c*TALP-48,y-r*TALP-48);if(d<9)return 0;const bp=talBlend(x,y),g=vn(TALSD+63,x,y,4),u=h2(TALSD+61,x,y),q=h2(TALSD+62,x,y);
 let p=g>.55?.6:g>.42?.3:.12;if(bp===5)p*=.55;if(d<16)p*=.45;if(u>=p)return u>.99?4:0;return bp===2?(q<.75?2:1):bp===4?(q<.7?3:1):vn(TALSD+64,x,y,9)>.5?(q<.75?2:1):(q<.8?1:2)}
function talGrid0(){if(TALG0)return TALG0;const n=TALW*TALH,T=new Uint8Array(n),E=new Uint8Array(n),R=new Uint8Array(n),X0=new Uint8Array(n);
 for(let y=0;y<TALH;y++)for(let x=0;x<TALW;x++){const g=talTile(x,y),i=x+y*TALW;T[i]=g[0];E[i]=g[1];R[i]=g[2];if(!g[0]&&g[1]<2&&!g[2]){R[i]=talMoreTree(x,y);X0[i]=R[i]?1:0}}
 // Sand an der Küste
 for(let y=0;y<TALH;y++)for(let x=0;x<TALW;x++){const i=x+y*TALW;if(T[i]||E[i]>1)continue;for(const[a,b]of NB){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<TALW&&Y<TALH&&T[X+Y*TALW]===4){T[i]=5;R[i]=0;X0[i]=0;break}}}
 TALG0={T,E,R,X:X0};return TALG0}
// ---------- Zustand (lokal, im Meta-Speicher aller Dörfer) ----------
// meta.tal = {p: vorgemerkter Platz, grp: {code,name,nb:[{p,owner,name,pop,seed}]}, tv: [{p,vid}] eigene Küstendörfer}
function talGet(){const m=metaGet(),t=m.tal||{};if(t.vid!=null&&!t.tv){delete t.vid}t.tv=(t.tv||[]).filter(o=>m.vs.some(v=>v.id===o.vid));return t}
function talSet(o){const m=metaGet();m.tal=o;metaSet(m);TALIMG=null;TALCACHE={}}
const talPop=()=>{try{const m=metaGet().vs.find(v=>v.id===0);return (S.vid||0)===0?pop():(m&&m.pop)||0}catch(e){return pop()}};
const talOK=()=>talPop()>=TALMIN;
const talMineAt=(t,p)=>(t.tv||[]).find(o=>o.p===p);
const talNbAt=(t,p)=>t.grp&&(t.grp.nb||[]).find(o=>o.p===p);
// Testgruppe: erfundene Nachbarn, damit man Beitreten und Nachbarschaft ausprobieren kann (Server folgt)
const TALTEST={code:'TEST',name:['Testgruppe Nordküste','Test group North Coast'],nb:[
 {p:0,owner:'Mara',name:'Seeblick',pop:46,seed:11},{p:3,owner:'Jonte',name:'Klippenhof',pop:23,seed:12},{p:4,owner:'Ilka',name:'Eichrode',pop:71,seed:13},
 {p:6,owner:'Ben',name:'Weihersgrund',pop:15,seed:14},{p:7,owner:'Fiete',name:'Leuchtenhaven',pop:38,seed:15}]};
function talJoin(code){code=String(code||'').trim().toUpperCase();if(code!=='TEST')return false;const t=talGet();
 t.grp={code:'TEST',name:TALTEST.name,nb:TALTEST.nb.filter(n=>!talMineAt(t,n.p)).map(n=>Object.assign({},n))};if(t.p!=null&&talNbAt(t,t.p))t.p=null;talSet(t);return true}
function talLeave(){const t=talGet();delete t.grp;talSet(t)}
// Erfundenes Nachbardorf: Wege als Kreuz, Häuser rundherum, Größe nach Einwohnern (deterministisch)
// 6.80 (Finn): Über den Fluss läuft die Landstraße schnurgerade (y 59 von x 101 bis 113), damit sie an beiden Brückenenden gerade andockt.
// Landstraßen: geschwungene Splines durchs Tal, jede führt knapp südlich an den Platzmitten (Gründungsorten) vorbei
const TROADS=[
 [[0,63],[28,59],[50,55],[78,66],[87,62],[94,59],[101,59],[113,59],[119,59],[128,53],[146,54],[172,45],[204,51],[238,55],[268,65],[302,58],[334,54],[364,60]],
 // Hafenwege: von der Landstraße zur Küste, mit Steg ins Wasser
 ...[0,1,2,3].map(c=>{const hx=talHX(c),cy=talCoastY(hx);return[[hx-6,60],[hx,68],[hx,cy-6],[hx,cy+6]]}),
 // Inselstraßen: vom Steg im Norden durch die Inselmitte
 ...[0,1,2,3].map(c=>{const hx=talHX(c),cx=c*TALP+48;return[[hx,TISLE_Y],[hx,TISLE_Y+8],[hx-3,128],[cx+2,138],[cx,146],[cx-4,156],[cx-10,164]]})];
let TRDM=null;
function talRoads(){if(TRDM)return TRDM;const M=new Uint8Array(TALW*TALH),cr=(a,b,c,d,t)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t),G=talGrid0(),L=[];
 for(const P of TROADS){const O=[];let px=null,py=null;for(let k=0;k<P.length-1;k++){const p0=P[Math.max(0,k-1)],p1=P[k],p2=P[k+1],p3=P[Math.min(P.length-1,k+2)];for(let t=0;t<=1;t+=.01){
  const X=Math.round(cr(p0[0],p1[0],p2[0],p3[0],t)),Y=Math.round(cr(p0[1],p1[1],p2[1],p3[1],t));if(X<0||Y<0||X>=TALW||Y>=TALH)continue;
  const put=(a,b)=>{const j=a+b*TALW;M[j]=G.T[j]===1||G.T[j]===4?2:1;if(O[O.length-1]!==j)O.push(j)};if(px!=null&&px!==X&&py!==Y)put(X,py);if(px!==X||py!==Y)put(X,Y);px=X;py=Y}}
  // 6.76 Lücken schließen: Hafenwege beginnen direkt an der Landstraße, die Landstraße endet erst am Strand
  if(P[0][0]>0&&P[0][1]<TISLE_Y-20){const x=P[0][0];let y=P[0][1]-1;while(y>40&&!M[x+y*TALW])y--;if(y>40)for(let k=P[0][1]-1;k>=y;k--){const j=x+k*TALW;if(!M[j])M[j]=G.T[j]?2:1;O.unshift(j)}}
  if(!L.length){let x=P[P.length-1][0]+1;const y=P[P.length-1][1];while(x<TALW&&G.T[x+y*TALW]!==4){const j=x+y*TALW;M[j]=G.T[j]===1?2:1;O.push(j);x++}}
  L.push(O)}
 TRLIST=L;TRDM=M;return M}
// 6.76 Steht ein Haus auf der Landstraße, führt sie außen herum: blk = belegt, ok = begehbar, own = nur innerhalb dieses Ausschnitts, put = Feld wird Straße
let TRLIST=[];
function talDetour(blk,ok,isRd,put,own){talRoads();const M=new Set();TRLIST.forEach((P,n)=>{const set=j=>{put(j);if(!n)M.add(j)};let a=-1,f=-1;
 for(let k=0;k<P.length;k++){if(own&&!own(P[k])){a=-1;continue}if(blk(P[k]))continue;if(f<0)f=k;if(!n)M.add(P[k]);if(a>=0&&k-a>1)talWayRound(P[a],q=>q===P[k],ok,isRd,set);a=k}
 // Steht das Haus genau auf der Abzweigung, sucht sich der Hafenweg den nächsten Punkt der Landstraße
 if(n&&f>0&&P.slice(0,f).every(j=>!own||own(j))&&M.size&&n<5)talWayRound(P[f],q=>M.has(q),ok,isRd,put)})}
function talWayRound(from,hit,ok,isRd,put){const D=new Map([[from,0]]),V=new Map(),Q=[[0,from]],x0=from%TALW,y0=from/TALW|0;let it=0,to=-1;
 while(Q.length&&it++<4000){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[d,j]=Q.splice(m,1)[0];if(j!==from&&hit(j)){to=j;break}if(d>D.get(j))continue;const x=j%TALW,y=j/TALW|0;
  for(const[a,b]of NB){const X=x+a,Y=y+b,q=X+Y*TALW;if(X<0||Y<0||X>=TALW||Y>=TALH||Math.abs(X-x0)>18||Math.abs(Y-y0)>18||!hit(q)&&!ok(q))continue;const n=d+(isRd(q)?1:1.4);if(!D.has(q)||n<D.get(q)){D.set(q,n);V.set(q,j);Q.push([n,q])}}}
 if(to<0)return;for(let j=V.get(to);j!==from;j=V.get(j))put(j)}
// Erfundenes Nachbardorf: Häuser entlang der Landstraße und an einer geschwungenen Seitengasse (deterministisch)
const TFH=['bauernhaus','kate','fachwerk','bauernhaus','kate'],TFW=['holzf','imker','toepfer','kraemer','schreiner','schmiede'];
function talFake(n){const R=rng(n.seed*7919),pc=n.p%TALC,pr=n.p/TALC|0,cx=pc*TALP+48,cy=pr*TALP+48,RM=talRoads(),G=talGrid0(),rd=[],bs=[],k=Math.max(3,Math.round(n.pop/3)),rr=8+Math.sqrt(n.pop)*1.5,used=new Set();
 const free=(x,y)=>{for(let j=-1;j<=2;j++)for(let i=-1;i<=2;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=TALW||Y>=TALH)return false;const q=X+Y*TALW;if(j>=0&&j<2&&i>=0&&i<2&&(RM[q]||G.T[q]||G.E[q]>1||used.has(q)))return false;if(used.has(q))return false}return true};
 const take=(x,y,k2)=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++)used.add(x+i+(y+j)*TALW);bs.push({x,y,w:2,h:2,k:k2,type:k2==='house'?TFH[R()*TFH.length|0]:TFW[R()*TFW.length|0],rot:R()*4|0,v:R()*5|0})};
 // Seitengasse: von der Straße in der Platzmitte nach Norden, leicht gebogen
 let sx=cx,sy=cy+6;for(let d=0;d<10;d++)if(RM[cx+(cy+d)*TALW]){sy=cy+d;break}
 const ln=6+(R()*5|0),bend=(R()-.5)*1.4;let gx=sx,gy=sy;for(let d=1;d<=ln;d++){gy=sy-d;gx=Math.round(sx+Math.sin(d*.45)*bend*3);rd.push([gx,gy]);if(d>1&&rd[d-2]&&rd[d-2][0]!==gx)rd.push([rd[d-2][0],gy])}
 const cand=[];for(let y=Math.floor(cy-rr);y<=cy+rr;y++)for(let x=Math.floor(cx-rr);x<=cx+rr;x++){if(x<1||y<1||x>=TALW-2||y>=TALH-2)continue;const q=x+y*TALW,lane=rd.some(r=>r[0]===x&&r[1]===y);if(!RM[q]&&!lane)continue;cand.push([Math.hypot(x-cx,y-cy)+R()*3,x,y])}
 cand.sort((a,b)=>a[0]-b[0]);for(const r of rd)used.add(r[0]+r[1]*TALW);
 for(const[,x,y]of cand){if(bs.length>=k)break;for(const[a,b]of[[1,-2],[-2,1],[1,1],[-2,-2],[1,-1],[-2,0]].sort(()=>R()-.5)){if(free(x+a,y+b)){take(x+a,y+b,R()<.78?'house':'work');break}}}
 return{rd,bs,cx,cy}}

// Eigenes Küstendorf aus dem Spielstand
function talOwn(o){let s=null;if(o.vid===(S.vid||0))s={bounds:[GX0,GY0,GW,GH],tt:TT,el:ELEV,tree:TREE,road:ROAD,b:S.b,tal:S.tal,vname:S.vname,p:S.p};else s=vLoad(o.vid);if(!s||!s.bounds||!s.tal)return null;
 const[a,b,w,h]=s.bounds,g=k=>typeof k==='string'?i=>+k[i]||0:i=>k[i]||0;return{gx:a,gy:b,w,h,tt:g(s.tt),el:g(s.el),tr:g(s.tree),rd:g(s.road),bs:s.b||[],name:s.vname,pop:(s.p||[]).length,ox:s.tal.ox,oy:s.tal.oy}}
// Zeichnen: Landkarte von oben, einmal in ein Bild, Auswahl darüber
let TALIMG=null,TALIK='',TALSEL=null;const TALS=3;
// Welt fürs Zeichnen (Übersicht und Nachbarland im Küstendorf): Gelände + Straßen + Nachbarn + eigene Küstendörfer (außer ex)
let TALWD=null,TALWK='',TALWC=new Map(),TALWF=null;// TALWC: je Sicht (Karte, Nachbarland) eine fertige Welt, TALWF: die des laufenden Bildes
function talWorld(ex){const t=talGet(),own=(t.tv||[]).filter(o=>o.vid!==ex).map(talOwn).filter(Boolean),nb=t.grp?t.grp.nb:[],key=JSON.stringify([ex,t.tv,nb.map(n=>[n.p,n.pop,(n.bl||[]).length,(n.rd||[]).length,n.at||0]),own.map(v=>[v.gx,v.gy,v.w,v.h,v.bs.length])]);if(!TALWD)TALWC.clear();{const c=TALWC.get(ex);if(c&&c.k===key){TALWK=key;return TALWD=c.w}}
 const G=talGrid(),T=new Uint8Array(G.T),E=new Uint8Array(G.E),R=new Uint8Array(G.R),RD=new Uint8Array(TALW*TALH),BL=[];for(let i=0;i<RD.length;i++)RD[i]=G.RM[i]?3:0;
 for(const v of own){for(let y=0;y<v.h;y++)for(let k=0;k<v.w;k++){const X=v.gx+k+v.ox,Y=v.gy+y+v.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;const i=k+y*v.w,j=X+Y*TALW;const tt=v.tt(i);T[j]=tt===4?4:tt?(G.T[j]===4?4:1):G.T[j]===5?5:0;E[j]=v.el(i);R[j]=v.tr(i);RD[j]=v.rd(i)}
  for(const b of v.bs){const d=BT[b.type];if(!d)continue;BL.push({x:v.ox+b.x,y:v.oy+b.y,w:b.rot&1?d.h:d.w,h:b.rot&1?d.w:d.h,k:d.kind,type:b.type,rot:b.rot||0,v:b.v||0})}}
 for(const n of nb){const f=talFake(n);for(const[X,Y]of f.rd){const j=X+Y*TALW;RD[j]=RD[j]||1;R[j]=0;E[j]=0}
  for(const b of f.bs){BL.push(b);for(let y=-1;y<=b.h;y++)for(let k=-1;k<=b.w;k++){const j=b.x+k+(b.y+y)*TALW,inn=y>=0&&y<b.h&&k>=0&&k<b.w;if(j<0||j>=R.length)continue;if(inn||h2(43,b.x+k,b.y+y)>.45)R[j]=0;if(inn)E[j]=0}}}
 // 6.76 Unter Häusern liegt keine Straße; ist die Landstraße dort unterbrochen, führt sie um das Haus herum
 {const B=new Uint8Array(TALW*TALH);for(const b of BL)for(let y=0;y<b.h;y++)for(let k=0;k<b.w;k++){const j=b.x+k+(b.y+y)*TALW;if(j>=0&&j<B.length){B[j]=1;RD[j]=0}}
  talDetour(j=>B[j]===1,j=>!B[j]&&T[j]!==1&&T[j]!==4&&E[j]<2,j=>RD[j]>0,j=>{RD[j]=3;R[j]=0;E[j]=0});var BB=B}
 TALWD={T,E,R,RD,BL,B:BB};TALWK=key;TALWC.set(ex,{k:key,w:TALWD});return TALWD}
// 6.49 Häuschen von oben: Satteldach in zwei Tönen, First, leichter Schatten (Karte, Minimap, große Karte)
const TALHC={house:['#d0574a','#a63d31'],work:['#a57b52','#7d5a3a'],meet:['#f0b445','#c48a22'],x:['#9fae8c','#788868']};
function talHouse(x,X,Y,w,h,k,z){const C=TALHC[k]||TALHC.x;if(w<2.5||h<2.5){x.fillStyle=C[1];x.fillRect(X,Y,Math.max(1.5,w),Math.max(1.5,h));return}
 const i=Math.max(.6,Math.min(w,h)*.12);X+=i;Y+=i;w-=2*i;h-=2*i;x.fillStyle='rgba(30,25,40,.28)';x.fillRect(X+i,Y+i,w,h);
 if(w>=h){x.fillStyle=C[0];x.fillRect(X,Y,w,h/2);x.fillStyle=C[1];x.fillRect(X,Y+h/2,w,h/2)}else{x.fillStyle=C[0];x.fillRect(X,Y,w/2,h);x.fillStyle=C[1];x.fillRect(X+w/2,Y,w/2,h)}
 if(z>=2){x.strokeStyle='rgba(43,34,56,.75)';x.lineWidth=Math.min(1.5,z*.25);x.strokeRect(X,Y,w,h);x.beginPath();if(w>=h){x.moveTo(X,Y+h/2);x.lineTo(X+w,Y+h/2)}else{x.moveTo(X+w/2,Y);x.lineTo(X+w/2,Y+h)}x.stroke();
  if(k==='house'&&z>=5){x.fillStyle='#6b4f45';const cw=Math.max(2,z*.45);x.fillRect(X+w*.7,Y+h*.18,cw,cw)}}}
let TALCACHE={};const TALSHI=8;
// 6.76 Wege auf der Karte als glatte Linien statt Kästchen: at(X,Y) = Stufe, negativ = Steg oder Brücke
function talMapRoads(x,s,at,x0,y0,w,h){const P=[new Path2D(),new Path2D(),new Path2D()];for(let Y=y0;Y<y0+h;Y++)for(let X=x0;X<x0+w;X++){const r=at(X,Y);if(!r)continue;const p=P[r<0?0:r>=2?2:1],cx=(X+.5)*s,cy=(Y+.5)*s,A=NB.filter(([a,b])=>at(X+a,Y+b));
  if(A.length===2&&A[0][0]*A[1][0]+A[0][1]*A[1][1]===0){p.moveTo(cx+A[0][0]*s/2,cy+A[0][1]*s/2);p.lineTo(cx+A[1][0]*s/2,cy+A[1][1]*s/2)}else{p.moveTo(cx,cy);p.lineTo(cx+.01,cy);for(const[a,b]of A){p.moveTo(cx,cy);p.lineTo(cx+a*s/2,cy+b*s/2)}}}
 x.save();x.lineCap='round';for(const[i,c,l]of[[1,'#8a6844',.75],[2,'#6f5238',1.25],[0,'#4f3423',1.25],[1,'#c39a68',.45],[2,'#c9a478',.8],[0,'#9a6b43',.8]]){x.strokeStyle=c;x.lineWidth=l*s;x.stroke(P[i])}x.restore()}
function talPaint(sc){const S0=sc||TALS,s=TALS,t=talGet(),W0=talWorld(-1),key=TALWK+LANG;if(S0===TALS){if(TALIMG&&TALIK===key)return TALIMG}else{const k=TALCACHE[S0];if(k&&k.k===key)return k.c}
 const c=document.createElement('canvas');c.width=TALW*S0;c.height=TALH*S0;const x=c.getContext('2d');x.scale(S0/s,S0/s);
 const T=W0.T,E=W0.E,R=W0.R,RD=W0.RD,BL=W0.BL;
 // Grund: Schnee, Wald etwas grüner, Hügel leicht schattiert, Gebirge grau
 const col=(i,X,Y)=>{const tt=T[i];if(tt===4){const d=Math.min(1,talSeaD(X,Y)/7);return`rgb(${Math.round(142-50*d)},${Math.round(184-44*d)},${Math.round(218-32*d)})`}if(tt===1)return h2(9,X,Y)>.5?'#9cc4e2':'#a6cce8';if(tt===5)return'#eadcae';const e=E[i],r=R[i],v=h2(9,X,Y)*.5+h2(4,X>>1,Y>>1)*.5;
  if(e>=3)return v>.5?'#f7f9fb':'#eef1f5';if(e===2)return v>.5?'#d3d8df':'#c8ced7';if(r&&r!==4)return r===2?(v>.5?'#e3e8d2':'#dde3c9'):r===3?(v>.5?'#c9d6b4':'#c2d0ac'):(v>.5?'#cddbc9':'#c6d5c2');if(e===1)return v>.5?'#ebe6d6':'#e6e0cf';return v>.5?'#f6f4ec':'#f1eee4'};
 for(let Y=0;Y<TALH;Y++)for(let X=0;X<TALW;X++){x.fillStyle=col(X+Y*TALW,X,Y);x.fillRect(X*s,Y*s,s,s)}
 // Ufer dunkler
 x.fillStyle='rgba(40,70,110,.4)';for(let Y=0;Y<TALH;Y++)for(let X=0;X<TALW;X++){const i=X+Y*TALW;if(T[i]!==1&&T[i]!==4)continue;for(const[a,b]of NB){const X2=X+a,Y2=Y+b;if(X2<0||Y2<0||X2>=TALW||Y2>=TALH)continue;const j=X2+Y2*TALW;if(T[j]!==1&&T[j]!==4){x.fillRect(X*s+(a>0?s-1:0),Y*s+(b>0?s-1:0),a?1:s,b?1:s)}}}
 // Wellen im Meer, Eisschollen auf Seen
 x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1.2;x.beginPath();for(let Y=3;Y<TALH;Y+=5)for(let X=((Y*7)%11);X<TALW-2;X+=11)if(T[X+Y*TALW]===4&&T[X+2+Y*TALW]===4){x.moveTo(X*s,Y*s);x.quadraticCurveTo(X*s+4,Y*s-3,X*s+8,Y*s)}x.stroke();
 // 6.76 Seen und Fluss: kurze Glanzstriche
 x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=1;x.beginPath();for(let Y=1;Y<TALH;Y+=2)for(let X=(Y%4?1:3);X<TALW-1;X+=4)if(T[X+Y*TALW]===1&&T[X+1+Y*TALW]===1&&h2(8,X,Y)>.4){const u=X*s+h2(6,X,Y)*7-3,w=Y*s+h2(7,X,Y)*3;x.moveTo(u,w);x.lineTo(u+2.5+h2(5,X,Y)*2,w)}x.stroke();
 // Symbole auf einem verwackelten Raster: Berge, Bäume, Hügel, Felsen
 const sym=[];for(let Y=0;Y<TALH;Y+=2)for(let X=(Y/2%2);X<TALW;X+=2){const jx=Math.min(TALW-1,X+(h2(21,X,Y)*2|0)),jy=Math.min(TALH-1,Y+(h2(22,X,Y)*2|0)),i=jx+jy*TALW;if(T[i])continue;const e=E[i],r=R[i];
  if(e>=2){if((X+Y)%4===0)sym.push([jy,()=>{const h=e>=3?13:9,cx=jx*s+1,cy=jy*s+4;x.fillStyle=e>=3?'#8790a1':'#a0a7b4';x.strokeStyle='rgba(43,34,56,.55)';x.lineWidth=1;x.beginPath();x.moveTo(cx-h*.85,cy);x.lineTo(cx,cy-h);x.lineTo(cx+h*.85,cy);x.closePath();x.fill();x.stroke();x.fillStyle='#fbfdff';x.beginPath();x.moveTo(cx-h*.34,cy-h*.6);x.lineTo(cx-h*.1,cy-h*.5);x.lineTo(cx,cy-h);x.lineTo(cx+h*.12,cy-h*.55);x.lineTo(cx+h*.34,cy-h*.6);x.lineTo(cx,cy-h);x.fill()}]);continue}
  if(r===4){sym.push([jy,()=>{x.fillStyle='#9b958e';x.strokeStyle='rgba(43,34,56,.5)';x.lineWidth=.8;x.beginPath();x.ellipse(jx*s+1.5,jy*s+1.5,2.6,1.8,0,0,6.283);x.fill();x.stroke()}]);continue}
  if(r===2){sym.push([jy,()=>{const cx=jx*s+1.5,cy=jy*s+2;x.fillStyle='#f4f4ee';x.fillRect(cx-.6,cy-2,1.2,4);x.fillStyle=h2(5,jx,jy)>.5?'#c3cf8e':'#b4c27e';x.beginPath();x.ellipse(cx,cy-3.4,2.4,3.2,0,0,6.283);x.fill()}]);continue}
  if(r===3){sym.push([jy,()=>{const cx=jx*s+1.5,cy=jy*s+2;x.fillStyle='#5b3c28';x.fillRect(cx-.7,cy-1,1.4,3);x.fillStyle=h2(5,jx,jy)>.5?'#4f7c3d':'#5c8a45';x.beginPath();x.arc(cx,cy-3,3.4,0,6.283);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(cx-.6,cy-5,2,1,0,0,6.283);x.fill()}]);continue}
  if(r===1){sym.push([jy,()=>{const cx=jx*s+1.5,cy=jy*s+2.5;x.fillStyle=h2(5,jx,jy)>.5?'#2d6550':'#3a7559';x.beginPath();x.moveTo(cx-3,cy+1);x.lineTo(cx,cy-7);x.lineTo(cx+3,cy+1);x.closePath();x.fill();x.fillStyle='#f8fbfd';x.beginPath();x.moveTo(cx-1.3,cy-3.6);x.lineTo(cx,cy-7);x.lineTo(cx+1.3,cy-3.6);x.fill()}]);continue}
  if(e===1&&(X+Y)%6===0)sym.push([jy,()=>{x.strokeStyle='rgba(120,100,70,.45)';x.lineWidth=1.2;x.beginPath();x.arc(jx*s+2,jy*s+4,5,Math.PI*1.15,Math.PI*1.85);x.stroke()}])}
 sym.sort((a,b)=>a[0]-b[0]);for(const q of sym)q[1]();
 // Wege und Häuser: eigene Küstendörfer und Nachbarn
 talMapRoads(x,s,(X,Y)=>X>=0&&Y>=0&&X<TALW&&Y<TALH?(T[X+Y*TALW]===1||T[X+Y*TALW]===4?-1:1)*RD[X+Y*TALW]:0,0,0,TALW,TALH);
 // 6.56 Fährlinien zwischen den Häfen
 x.save();x.setLineDash([5,5]);x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=2;for(const[[ax,ay],[bx,by]]of TFERRY){x.beginPath();x.moveTo((ax+.5)*s,(ay+.5)*s);x.lineTo((bx+.5)*s,(by+.5)*s);x.stroke()}x.restore();
 for(const[[ax,ay],[bx,by]]of TFERRY){const mx=(ax+bx+1)/2*s,my=(ay+by+1)/2*s;x.fillStyle='#8a5a36';x.beginPath();x.moveTo(mx-7,my);x.lineTo(mx+7,my);x.lineTo(mx+5,my+4);x.lineTo(mx-5,my+4);x.closePath();x.fill();x.strokeStyle='#2b2238';x.lineWidth=1;x.stroke();x.beginPath();x.moveTo(mx,my);x.lineTo(mx,my-9);x.stroke();x.fillStyle='#fff';x.beginPath();x.moveTo(mx+1,my-9);x.lineTo(mx+6,my-2);x.lineTo(mx+1,my-2);x.fill()}
 for(const b of BL)talHouse(x,b.x*s,b.y*s,b.w*s,b.h*s,b.k==='house'?'house':b.k==='work'?'work':'x',s);
 // 6.56: keine gestrichelten Platzgrenzen mehr (wirkte wie ein Raster)
 x.strokeStyle='#5a3424';x.lineWidth=3;x.strokeRect(1.5,1.5,TALW*s-3,TALH*s-3);
 if(S0===TALS){TALIMG=c;TALIK=key}else TALCACHE[S0]={c,k:key};return c}
function talDraw(){const cv=$('talCv');if(!cv)return;const img=talPaint(),t=talGet(),x=cv.getContext('2d'),s=TALS;cv.width=img.width;cv.height=img.height;x.drawImage(img,0,0);
 x.textAlign='center';x.textBaseline='middle';
 for(let i=0;i<TALC*TALR;i++){const pc=i%TALC,pr=i/TALC|0,X=pc*TALP*s,Y=pr*TALP*s,W=TALP*s,mine=talMineAt(t,i),nb=talNbAt(t,i),sel=TALSEL===i,pend=!mine&&t.p===i;
  if(sel||mine||pend){x.strokeStyle=sel?'#ffcf4a':'#2b2238';x.lineWidth=sel?6:3;x.setLineDash(pend&&!sel?[10,8]:[]);x.strokeRect(X+3,Y+3,W-6,W-6);x.setLineDash([])}
  const nm=talName(i);x.font='600 22px Fredoka, sans-serif';const tw=Math.max(x.measureText(nm).width,60)+22,lx=X+W/2,ly=Y+(pr?W-26:24);
  x.fillStyle=mine?'#ffcf4a':'rgba(255,250,240,.92)';x.strokeStyle='#2b2238';x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(lx-tw/2,ly-15,tw,30,9):x.rect(lx-tw/2,ly-15,tw,30);x.fill();x.stroke();x.fillStyle='#2b2238';x.fillText(nm,lx,ly+1);
  const sub=mine?(talOwn(mine)||{}).name||TLx('Dein Dorf','Your village'):nb?`${nb.name} · ${nb.owner}`:pend?TLx('vorgemerkt','reserved'):TLx('frei','free');
  x.font='600 18px Fredoka, sans-serif';const sw=x.measureText(sub).width+16,sy=Y+W/2+(pr?-30:30);x.fillStyle=mine?'rgba(255,207,74,.95)':nb?'rgba(255,250,240,.9)':'rgba(255,250,240,.6)';x.beginPath();x.roundRect?x.roundRect(lx-sw/2,sy-12,sw,24,8):x.rect(lx-sw/2,sy-12,sw,24);x.fill();x.fillStyle=nb||mine?'#2b2238':'rgba(43,34,56,.7)';x.fillText(sub,lx,sy+1)}}
function talInfoHtml(){const t=talGet(),ok=talOK(),i=TALSEL;
 if(i==null)return`<p>${ok?TLx('Tippe auf einen Platz, um mehr zu sehen.','Tap a plot to see more.'):TLx(`Ab ${TALMIN} Einwohnern im Hauptdorf kannst du einen Platz nehmen. Jetzt: ${talPop()}.`,`From ${TALMIN} inhabitants in your main village you can take a plot. Now: ${talPop()}.`)}</p>`;
 const P=TALPL[i],mine=talMineAt(t,i),nb=talNbAt(t,i);let h=`<div class="kasse" style="display:grid;grid-template-columns:minmax(110px,40%) minmax(0,1fr);gap:12px;align-items:start"><canvas id="talZ" width="${TALP*TALS}" height="${TALP*TALS}" style="width:100%;height:auto;border-radius:10px;border:2px solid #2b2238"></canvas><div><b>${esc(talName(i))}</b><p>${esc(TLx(...P.d))}${P.b?`<br><b>${esc(TLx(...P.b))}</b>`:''}</p>`;
 if(mine){const v=talOwn(mine);h+=`<p><b>${TLx('Dein Küstendorf','Your coastal village')}: ${esc(v?v.name:'')}</b>${v?` · ${v.pop} ${TLx('Einwohner','inhabitants')}`:''}</p>`+((S.vid||0)===mine.vid?`<p>${TLx('Du bist gerade dort.','You are there right now.')}</p>`:`<button class="btn" data-talgo="${mine.vid}">${TLx('Hinreisen','Travel there')}</button>`)}
 else if(nb)h+=`<p><b>${esc(nb.name)}</b> ${TLx('von','by')} ${esc(nb.owner)} · ${nb.pop} ${TLx('Einwohner','inhabitants')}</p><p class="lt">${(nb.real?TLx('Mitspieler aus deiner Gruppe.','A fellow player from your group.'):TLx('Nachbardorf aus der Testgruppe.','Neighbouring village from the test group.'))}</p>`;
 else if(!ok)h+=`<p>${TLx(`Ab ${TALMIN} Einwohnern im Hauptdorf. Jetzt: ${talPop()}.`,`From ${TALMIN} inhabitants in your main village. Now: ${talPop()}.`)}</p>`;
 else if(t.p===i)h+=`<p>${TLx('Vorgemerkt. Gründe hier ein neues Dorf. Gebaut wird mit Küstentalern aus der eigenen Kasse und einem kleineren Anteil Punkte von daheim. Das Gelände kommt von diesem Platz, Land erschließt du nur innerhalb des Platzes. Danach bleibt das Dorf fest hier.','Reserved. Found a new village here. You build with coast thalers from its own treasury plus a smaller share of points from home. The land comes from this plot, and you can only open up land inside it. After that the village stays here for good.')}</p><button class="btn" data-talfound="${i}">${TLx('Dorf hier gründen','Found a village here')}</button>`;
 else h+=`<button class="btn" data-talpick="${i}">${t.p!=null?TLx('Stattdessen vormerken','Reserve this instead'):TLx('Platz vormerken','Reserve plot')}</button>`;
 return h+'</div></div>'}
function talZoom(){const z=$('talZ');if(!z||TALSEL==null)return;const img=talPaint(),w=TALP*TALS,pc=TALSEL%TALC,pr=TALSEL/TALC|0;z.getContext('2d').drawImage(img,pc*w,pr*w,w,w,0,0,w,w)}
function talGrpHtml(){const t=talGet();if(t.grp)return`<div class="row" style="align-items:center"><span>${TLx('Gruppe','Group')}: <b>${esc(TLx(...t.grp.name))}</b> · ${t.grp.nb.length} ${TLx('Nachbarn','neighbours')}</span><button class="btn light mini" data-talleave>${TLx('Verlassen','Leave')}</button></div>`;
 return`<div class="row" style="align-items:center"><input id="talCode" placeholder="${TLx('Gruppen-Code','Group code')}" maxlength="12" style="font:inherit;font-size:15px;padding:7px 10px;border-radius:10px;border:2px solid #2b2238;width:9em;text-transform:uppercase"><button class="btn light mini" data-taljoin>${TLx('Beitreten','Join')}</button></div><p id="talE" class="lt" style="min-height:1em;margin:0"></p>`}
function talModal(){if(window.VISIT||window.TUT&&!window.TUTK)return;const t=talGet();if(TALSEL==null){const m=talMineAt(t,-1);TALSEL=S.tal?S.tal.p:t.p!=null?t.p:null}
 modal(`<h1>${TLx('Gemeinsame Karte','Shared map')}</h1><div class="row" style="margin-top:0"><button class="btn light" data-close>${TLx('Zurück ins Dorf','Back to the village')}</button><button class="btn light mini" data-lbboard>${TLx('Rangliste','Leaderboard')}</button></div>
 <p>${TLx('Die Nordküste hat 8 Plätze: vier am Festland an der Landstraße, vier auf Inseln. Jeder hat einen kleinen Hafen, Fähren verbinden sie. Jeder Platz hat ein Wahrzeichen und einen eigenen Vorteil. Auf deinem Platz baut nur dein Dorf.','The North Coast has 8 plots: four on the mainland along the country road, four on islands. Each has a small harbour, and ferries connect them. Every plot has a landmark and a perk of its own. Only your village builds on your plot.')}</p>
 <div id="talGrp">${talGrpHtml()}</div>
 <canvas id="talCv" style="width:100%;height:auto;aspect-ratio:${TALW}/${TALH};border-radius:12px;display:block;touch-action:manipulation;cursor:pointer"></canvas>
 <div id="talInfo">${talInfoHtml()}</div>
 <div class="tallist" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px;margin:8px 0">${TALPL.map((P,i)=>`<button class="btn light mini" data-talp="${i}"${talMineAt(t,i)?' style="background:#ffcf4a"':''}>${esc(talName(i))}</button>`).join('')}</div>
 <p class="lt">${TLx('Gruppen-Codes für echte Mitspieler kommen mit einem der nächsten Updates. Die Testgruppe zeigt, wie Nachbarn auf der Karte aussehen.','Group codes for real players are coming in one of the next updates. The test group shows what neighbours look like on the map.')}</p>`);
 requestAnimationFrame(()=>{talDraw();talZoom()})}
function talSelect(i){TALSEL=i;const e=$('talInfo');if(e)e.innerHTML=talInfoHtml();talDraw();talZoom()}
// Neues Küstendorf gründen: frischer Start (Kasse = Heimatdorf, 6.43), Gelände aus talTile, verschoben so dass START in der Platzmitte liegt
let TALNEW=null;
{const o=genTile;genTile=function(x,y){const t=(S&&S.tal)||TALNEW;if(t){const G=talGrid(),j=clamp(x+t.ox,0,TALW-1)+clamp(y+t.oy,0,TALH-1)*TALW,tt=G.T[j];return[tt===5?0:tt===4?1:tt,G.E[j],G.R[j]]}return o(x,y)}}
function talBounds(t){const pc=t.p%TALC,pr=t.p/TALC|0;return[pc*TALP-t.ox,pr*TALP-t.oy,(pc+1)*TALP-t.ox,(pr+1)*TALP-t.oy]}
function talRoom(k){if(!S||!S.tal)return 99;const[x0,y0,x1,y1]=talBounds(S.tal);return k==='nw'?GX0-x0:k==='ne'?GY0-y0:k==='se'?x1-(GX0+GW):k==='sw'?y1-(GY0+GH):0}
{const o=expandMap;expandMap=function(dir,n){if(S&&S.tal){n=Math.min(n,talRoom(dir));if(n<=0)return}return o(dir,n)}}
function talFound(i){const t=talGet();if(!talOK()||talMineAt(t,i)||talNbAt(t,i)||window.TUT&&!window.TUTK||window.VISIT)return null;
 try{save()}catch(e){}const m=metaGet(),nid=m.nid||1,used=new Set(m.vs.map(v=>v.name)),name=vnRandom(used),keepNid=S.nid,pc=i%TALC,pr=i/TALC|0;
 const tl={p:i,ox:pc*TALP+48-START[0],oy:pr*TALP+48-START[1]};{const RM=talRoads(),gx=pc*TALP+48;let best=99,ry=-1;for(let y=pr*TALP+20;y<pr*TALP+76;y++)if(RM[gx+y*TALW]&&Math.abs(y-(pr*TALP+48))<best){best=Math.abs(y-(pr*TALP+48));ry=y}if(ry>=0)tl.oy=ry-START[1]-5}m.nid=nid+1;m.vs.push({id:nid,name,pop:3,max:MAXPOP0});metaSet(m);talSet(Object.assign(t,{p:null,tv:[...(t.tv||[]),{p:i,vid:nid}]}));
 TALNEW=tl;try{newGame({nid:keepNid})}finally{TALNEW=null}S.tal=tl;S.talRd=4;S.vid=nid;S.vname=name;S.seaDir=null;S.seaOK=null;
 for(const b of S.b){const d=DB(b);for(let y=-1;y<=d.h;y++)for(let k=-1;k<=d.w;k++)if(inMap(b.x+k,b.y+y)){const j=ix(b.x+k,b.y+y);TREE[j]=0;if(y>=0&&k>=0&&y<d.h&&k<d.w){TT[j]=0;ELEV[j]=0;ROAD[j]=0;BRIDGE[j]=0}}}
 {const mk=new Uint8Array(NN);let any=0;for(let j=0;j<NN;j++)if(ROAD[j]>=2){mk[j]=1;any=1}const hb=S.b.find(b=>b.type==='bauernhaus'&&b.ent)||S.b.find(b=>b.ent);if(any&&hb)try{route(hb.ent,mk)}catch(e){}}
 A.clear();TRAF.length=0;DEER.length=0;CAREDAY=-1;rebuildNet();news(TLx(`${name} wird im ${talName(i)} gegründet. Bezahlt wird aus der Kasse deines Heimatdorfs.`,`${name} is founded in the ${talName(i)}. It is paid for from your home village’s treasury.`));save();metaTouch();TALIMG=null;TALCACHE={};try{centerCam()}catch(e){}updHud();return name}
function talGoto(vid){if(vid===(S.vid||0))return;if(switchVillage(vid)){try{centerCam()}catch(e){}updHud();$('modal').hidden=true}}
// Nicht so weit rauszoomen im Küstendorf: weniger zu zeichnen, auch wenn später Nachbarn mitgezeichnet werden
const TALZMIN=.62;const zMin=()=>S&&S.tal?TALZMIN:.42;
{const o=render;render=function(t){if(S&&S.tal&&zoom<TALZMIN)zoom=TALZMIN;return o(t)}}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);
 const cv=G('#talCv');if(cv){const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*TALW,Y=(e.clientY-r.top)/r.height*TALH;if(X>=0&&Y>=0&&X<TALW&&Y<TALH)talSelect((Y/TALP|0)*TALC+(X/TALP|0));return}
 const p=G('[data-talp]');if(p){talSelect(+p.dataset.talp);return}
 const k=G('[data-talpick]');if(k){const i=+k.dataset.talpick;if(!talOK())return;const t=talGet();t.p=i;talSet(t);toast(TLx(`${talName(i)} ist vorgemerkt.`,`${talName(i)} is reserved.`));talSelect(i);return}
 const f=G('[data-talfound]');if(f){const i=+f.dataset.talfound;cfAsk(TLx(`Im <b>${esc(talName(i))}</b> ein neues Dorf gründen? Es beginnt mit 3 Leuten, hat eine eigene Kasse mit Küstentalern und bleibt fest auf diesem Platz.`,`Found a new village in the <b>${esc(talName(i))}</b>? It starts with 3 people, has its own treasury of coast thalers and stays on this plot for good.`),()=>{const n=talFound(i);if(n){$('modal').hidden=true;toast(TLx(`Willkommen in ${n}!`,`Welcome to ${n}!`))}});return}
 const go=G('[data-talgo]');if(go){talGoto(+go.dataset.talgo);return}
 if(G('[data-taljoin]')){const c=$('talCode');if(talJoin(c&&c.value))talModal();else{const E=$('talE');if(E)E.textContent=TLx('Diesen Code gibt es nicht. Zum Ausprobieren: TEST','That code does not exist. To try it out: TEST')}return}
 if(G('[data-talleave]')){cfAsk(TLx('Die Gruppe verlassen? Deine Küstendörfer bleiben.','Leave the group? Your coastal villages stay.'),()=>{talLeave();talModal()});return}
 if(G('[data-talopen]')){talModal();return}});
// Knopf in der Rangliste
{const o=lbBoard;lbBoard=function(){const r=o.apply(this,arguments);try{if(!window.VISIT){const c=$('mC'),h=c&&c.querySelector('h1');if(h&&!c.querySelector('[data-talopen]')){const t=talGet(),d=document.createElement('div');d.className='row';d.innerHTML=`<button class="btn" data-talopen>${TLx('Gemeinsame Karte','Shared map')}</button><span>${t.tv.length?esc(TLx('Küstendörfer: ','Coastal villages: ')+t.tv.map(o=>talName(o.p)).join(', ')):talOK()?TLx('Such dir einen Platz aus.','Pick your plot.'):TLx(`Ab ${TALMIN} Einwohnern`,`From ${TALMIN} inhabitants`)}</span>`;h.after(d)}}}catch(e){}return r}}
// ---------- 6.43: Landstraßen im Küstendorf, Nachbarland am Rand ----------
// Straßen aus talRoads() in das Küstendorf übernehmen (Stufe 2 = Kies, bleibt auch ohne Anschluss erhalten), auf Wasser als Brücke
function talStamp(){const t=S&&(S.tal||TALNEW);if(!t)return 0;const RM=talRoads();let n=0;
 for(let i=0;i<NN;i++){const X=tX(i)+t.ox,Y=tY(i)+t.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;const r=RM[X+Y*TALW];if(!r||OCC[i]||PLZ[i])continue;if(ROAD[i]===3)continue;if(ROAD[i]&&ROAD[i]!==2)continue;
  ROAD[i]=3;TREE[i]=0;ELEV[i]=0;if(TT[i])BRIDGE[i]=talGrid().T[X+Y*TALW]===4?1:3;n++;for(const[a,b]of NB){const x=tX(i)+a,y=tY(i)+b;if(inMap(x,y)){const j=ix(x,y);if(!OCC[j])TREE[j]=0}}}
 const L=q=>{const x=q%TALW-t.ox,y=(q/TALW|0)-t.oy;return inMap(x,y)?ix(x,y):-1};
 talDetour(q=>{const i=L(q);return !!OCC[i]&&!PLZ[i]},q=>{const i=L(q);return i>=0&&passable(tX(i),tY(i))&&!TT[i]},q=>ROAD[L(q)]>0,q=>{const i=L(q);if(ROAD[i]===3||PLZ[i])return;ROAD[i]=3;TREE[i]=0;n++},q=>L(q)>=0);return n}
{const o=fillTiles;fillTiles=function(){const r=o.apply(this,arguments);try{if(S&&(S.tal||TALNEW))talStamp()}catch(e){}return r}}
{const o=expandMap;expandMap=function(dir,n){const r=o(dir,n);try{if(S&&S.tal&&talStamp())rebuildNet()}catch(e){}TALWD=null;return r}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{if(S&&S.tal&&(S.talRd||0)<4)talUp680()}catch(e){}return r}}
// 6.80 Bestehende Küstendörfer einmal nachziehen: alter Straßenbogen an der Flussbrücke weg, neue gerade Straße hin,
// und die zusätzlichen Bäume auf Feldern, auf denen nie einer stand (Gerodetes bleibt frei), mit Abstand zu Häusern und Wegen.
const TRDOLD=[[55,57],[60,59],[62,60],[64,61],[65,62],[66,62],[68,63],[70,64],[72,65],[73,65],[75,66],[84,66],[85,66],[86,65],[86,66],[87,65],[88,65],[89,65],[90,64],[90,65],[91,64],[92,64],[93,63],[93,64],[94,63],[95,63],[96,62],[96,63],[97,62],[98,62],[99,61],[99,62],[100,61],[101,61],[102,60],[102,61],[103,60],[104,60],[105,60],[106,60],[109,58],[110,58],[111,58],[112,57],[112,58],[113,57],[114,57],[115,56],[115,57],[116,56],[117,56],[118,55],[118,56],[119,55],[120,55],[121,55],[122,54],[122,55],[123,54],[124,54],[125,53],[136,53]];
function talUp680(){const o=S.tal;for(const[X,Y]of TRDOLD){const x=X-o.ox,y=Y-o.oy;if(!inMap(x,y))continue;const i=ix(x,y);if(ROAD[i]===3&&!OCC[i]&&!PLZ[i]){ROAD[i]=0;BRIDGE[i]=0}}
 talStamp();const G=talGrid(),X0=talGrid0().X,near=(x,y,d,f)=>{for(let b=-d;b<=d;b++)for(let a=-d;a<=d;a++)if(inMap(x+a,y+b)&&f(ix(x+a,y+b)))return true;return false};
 for(let i=0;i<NN;i++){const x=tX(i),y=tY(i),X=x+o.ox,Y=y+o.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;const j=X+Y*TALW;if(!X0[j]||!G.R[j]||TREE[i]||ROAD[i]||TT[i]||ELEV[i]>1||yardAt(i)||near(x,y,2,k=>OCC[k]||PLZ[k])||near(x,y,1,k=>ROAD[k]||yardAt(k)))continue;TREE[i]=G.R[j]}
 S.talRd=4;rebuildNet()}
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
 for(let q=0;q<GPL.length;q++){c.fillStyle=GPL[q];c.fill(GB[q])}
 for(const k of[0,1]){c.fillStyle=ice?(k?'#bfe0f2':'#c9e6f5'):k?'#4f82b4':'#5a8cbd';c.fill(WA[k])}// 6.55: Meer wie im Heimatdorf, zur Tiefe hin dunkler
 for(let k=0;k<ND;k++){c.fillStyle=talSeaCol(k/(ND-1),SN);c.fill(SEB[k])}c.fillStyle=SNOWV>.5?'#eef0ec':'#e6d4a4';c.fill(SA);
 if(!lo){c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.3;c.stroke(WV);c.strokeStyle=ice?'rgba(255,255,255,.6)':'rgba(255,255,255,.35)';c.stroke(LV);c.strokeStyle=`rgba(255,255,255,${(.55+.3*Math.sin(t*2)).toFixed(2)})`;c.lineWidth=2;c.stroke(FO);if(rim){c.fillStyle=`rgba(232,243,251,${clamp((SNOWV-.05)/.6,0,1).toFixed(2)})`;c.fill(IC)}}
 c.lineCap='round';c.lineJoin='round';let sty=false;if(typeof roadStyled==='function'&&typeof ROADSTYLE!=='undefined'&&ROADSTYLE)try{roadStyled(c,RDP,!lo,lo);sty=true}catch(e){c.setLineDash&&c.setLineDash([])}
 if(!sty)for(const L of[1,2,3]){c.strokeStyle=RC[L][0];c.lineWidth=RW[L]+4;c.stroke(RDP[L]);c.strokeStyle=RC[L][1];c.lineWidth=RW[L];c.stroke(RDP[L])}
 {const done=new Set();for(const[x,y,r]of BR){if(done.has(x+','+y))continue;const q=talBrAx(x,y)||(talIsBr(x+1,y)||talIsBr(x-1,y)?1:2),R=talBrFull({t:[0],ax:q===1?1:0,sx:x,sy:y,lv:r>=3?3:2});let own=false;for(let k=0;k<R.t.length;k++){const X=R.sx+R.ax*k,Y=R.sy+R.ay*k;done.add(X+','+Y);if(inOwn(X,Y))own=true}if(!own)try{drawBridge(c,R,lo)}catch(e){}}}c.lineCap='butt';c.lineJoin='miter';
 try{talPiers(c,PIER,SN)}catch(e){}}
