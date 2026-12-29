// ---------- Innenansichten ----------
const GT=[[3.1,2.3],[6.8,2.3],[3.1,6.1],[6.8,6.1],[9.3,4.2]];
const HALLS=new Set(['gasthaus','tanzsaal','kirche','liederhalle','hafenschenke']);
let RX=6,RY=5,BEDX=5.65,FURNMAX=5.1,RV='one';const RZ=3.4;let RHIT=[],RPREV=null,ROCC=new Set(),CHNB=false;
// 5.82 (Finn): drei Ausführungen je Stil. Ausführung 2 und 3 färben die Zeichnung des Grundstücks um:
// Holz heller bzw. dunkler, kräftige Farben im Farbkreis gedreht, helle Stoffe leicht getönt; Umriss, Gold und Messing bleiben.
const VPAR={G:[{h:-125,w:.2,t:'#90b0d8'},{h:35,w:-.22,t:'#e0c890'}],B:[{h:150,w:.12,t:'#e0a8bc'},{h:-70,w:-.18,t:'#a8c8a0'}],M:[{h:-140,w:.18,t:'#a8b8d8'},{h:110,w:-.2,t:'#e0c8a0'}],
 H:[{h:-110,w:.22,t:'#a0b0d8'},{h:130,w:-.25,t:'#b0d0b0',s:.55}],E:[{h:-90,w:.16,t:'#d8a8c8'},{h:140,w:-.18,t:'#a8c0e0'}]};
const VTEX=new Set(['tapete','boden','vorhang','tisch','sitz','sitz2','spiel']);let VREC=null;const VCM=new Map();
function vpOf(id,sl){const x=ITEM[id];if(!x||!x.v)return null;const P=VPAR[x.s][x.v-1],tx=VTEX.has(sl||x.slot);const V=x.v;return{b:P.b,h:P.h,w:P.w,s:P.s||1,t:P.t,tf:tx?.4:.22,m:V===1?'#8a4a2a':'#1f5a66',g:V,k:x.s+x.v+(tx?'t':'')}}
function vcol(v,P){const key=P.k+v;let r=VCM.get(key);if(r!==undefined)return r;r=v;try{let R,G,B,a=null;const m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v),q=/^rgba?\(([^)]+)\)$/i.exec(v);
 if(m){let x=m[1];if(x.length===3)x=x.replace(/./g,'$&$&');R=parseInt(x.slice(0,2),16);G=parseInt(x.slice(2,4),16);B=parseInt(x.slice(4,6),16)}else if(q){const z=q[1].split(',').map(Number);[R,G,B]=z;if(z.length>3)a=z[3]}else{VCM.set(key,v);return v}
 const r0=R/255,g0=G/255,b0=B/255,mx=Math.max(r0,g0,b0),mn=Math.min(r0,g0,b0),l=(mx+mn)/2,d=mx-mn,sa=d?d/(1-Math.abs(2*l-1)):0;let h=0;if(d){h=mx===r0?((g0-b0)/d)%6:mx===g0?(b0-r0)/d+2:(r0-g0)/d+4;h*=60;if(h<0)h+=360}
 let H=h,S2=sa,L2=l;const wood=h>=8&&h<=46&&sa>=.14&&sa<=.72&&l>=.14&&l<=.64,gold=h>=36&&h<=56&&sa>.5&&l>.48;
 if(l<.15||v===OUT||(R>=240&&G>=110&&B<=120&&G<=235)){}/* 6.57: Feuer und Flammen behalten ihre Farbe. Kein //-Kommentar hier: der Rest der Zeile färbt um */else if(wood){L2=Math.max(.1,Math.min(.8,l*(1+P.w)));H=h+P.w*12}else if(P.b&&!(l>.86||sa<.26)){/* 7.01: Küstenstile K und D färben nur bestimmte Farbbereiche um [von, bis, Ziel], der Rest bleibt */const q=P.b.find(r=>h>=r[0]&&h<r[1]);if(q)H=(q[2]+360)%360}else if(gold){if(P.g===1){H=h-14;L2=l*.9}else{S2=.08;L2=Math.min(.86,l*1.08)}}else if((sa<.26&&l>.74)||l>.86){{const T=hex(P.t);const f=P.tf;R=R+(T[0]-R)*f;G=G+(T[1]-G)*f;B=B+(T[2]-B)*f;r=a!==null?`rgba(${R|0},${G|0},${B|0},${a})`:`rgb(${R|0},${G|0},${B|0})`;VCM.set(key,r);return r}}else if(sa<.26&&l<.5&&l>=.2){if(P.b){VCM.set(key,v);return v}const T=hex(P.m),f=.6;R=R+(T[0]-R)*f;G=G+(T[1]-G)*f;B=B+(T[2]-B)*f;r=a!==null?`rgba(${R|0},${G|0},${B|0},${a})`:`rgb(${R|0},${G|0},${B|0})`;VCM.set(key,r);return r}else if(sa>=.1){H=(h+P.h+360)%360;S2=Math.max(sa,.24)*P.s;if(H>=255&&H<=335)S2*=.6}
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
// 6.57 (Finn): Ausführungen 2 und 3 haben je ein eigenes Teil, nicht nur andere Farben (Namen in data.js VFX). Gezeichnet im Rahmen des Stücks (ORG-Koordinaten).
const vfxOf=id=>{const x=ITEM[id];return x&&x.v?x:null};
function vfxBasket(c,Rs,B,u,x0,y0,x1,y1){B(x0,y0,x1,y1,0,.3,'#c9a46a','#b08a50','#8a6a38');for(let k=1;k<4;k++){const x=x0+(x1-x0)*k/4;ln(c,Rs(x,y1,.03),Rs(x,y1,.28),'rgba(90,60,20,.45)',LW*.5)}
 for(const[i,o]of[[0,.25],[1,.5],[2,.75]]){const y=y0+(y1-y0)*o,z=.36+(i===1?.07:0),a=Rs(x0+.04,y,z),e=Rs(x1+.02,y,z);ln(c,a,e,OUT,u*.15);ln(c,a,e,'#8a5a36',u*.11);el(c,e[0],e[1],u*.06,u*.055,'#e0b880')}}
function vfxStool(c,Rs,B,u,x,y,z,col){col=col||'#a06a40';const d=mix(col,'#000000',.3);for(const[a,b2]of[[x-.13,y+.13],[x+.13,y+.13],[x+.13,y-.13]])ln(c,Rs(a,b2,0),Rs(a,b2,z),d,LW*1.6);B(x-.19,y-.19,x+.19,y+.19,z,z+.08,col,col,d)}
// 6.8x (Finn): Jugendstil-Möbel mit geschwungenen Linien und Blütenornamenten (vorher kantig). Maße und Plätze wie vorher, damit Sitzende, Laufwege und Zusatzteile passen.
// jb: Punkte einer geschwungenen Linie [Start, Griff, Ende, Griff, Ende …] in Möbelmaßen
const jb=(...p)=>{const o=[p[0]];for(let i=1;i+1<p.length;i+=2){const a=p[i-1],b=p[i],e=p[i+1];for(let k=1;k<=8;k++){const t=k/8,s=1-t;o.push(a.map((_,j)=>s*s*a[j]+2*s*t*b[j]+t*t*e[j]))}}return o};
const jgLn=(c,pts,col,w)=>{c.save();c.lineJoin=c.lineCap='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore()};
const jgHolz=(c,pts,col,w)=>{jgLn(c,pts,OUT,w+LW*1.7);jgLn(c,pts,col,w)};
// Blüte: fünf Blätter um eine goldene Mitte
function jgBl(c,p,r,col){for(let k=0;k<5;k++){const a=-Math.PI/2+k*1.2566;el(c,p[0]+Math.cos(a)*r*.62,p[1]+Math.sin(a)*r*.62,r*.5,r*.5,col,false)}el(c,p[0],p[1],r*.32,r*.32,'#e8c86a',false)}
const jgBlatt=(c,p,r,a)=>{c.save();c.translate(p[0],p[1]);c.rotate(a);el(c,0,0,r,r*.42,'#6e7f3a',false);c.restore()};
// Körper mit geschwungener Oberkante: Linie top (Punkte [h,z]) in zwei Ebenen, F vorn, K hinten
function jgKante(c,F,K,top,col){for(let i=1;i<top.length;i++){const q=[K(...top[i-1]),K(...top[i]),F(...top[i]),F(...top[i-1])];pf(c,q,col,false);jgLn(c,[q[0],q[3]],col,LW*.6)}jgLn(c,top.map(p=>K(...p)),OUT,LW);for(const p of[top[0],top[top.length-1]])ln(c,K(...p),F(...p),OUT,LW)}
function jgSchrank(c,Rs,B,u,C){const w=C.w,d=mix(w,'#000000',.25),h=mix(w,'#ffffff',.16),dk='#4a3424',F=(x,z)=>Rs(x,.65,z),S=(y,z)=>Rs(4.8,y,z),G=(x,z)=>Rs(x,.42,z),K=(x,z)=>Rs(x,.1,z);
 // Unterteil: Schürze und Füße in einem Schwung
 pf(c,[Rs(3.45,.12,.02),Rs(4.75,.12,.02),Rs(4.75,.12,.34),Rs(3.45,.12,.34)],dk,false);
 pf(c,[...jb([3.4,1],[3.4,.4],[3.34,0]),[3.5,0],...jb([3.5,0],[3.56,.3],[4.1,.3],[4.64,.3],[4.7,0]),...jb([4.86,0],[4.8,.4],[4.8,1])].map(p=>F(...p)),w);
 pf(c,[[.65,1],...jb([.65,.5],[.65,.3],[.7,0]),...jb([.6,0],[.55,.28],[.38,.28],[.2,.28],[.16,0]),[.1,0],[.1,1]].map(p=>S(...p)),d);
 // Schubladen mit Peitschenschlag-Linien
 for(const z of[.42,.7])jgLn(c,jb([3.46,z],[3.8,z+.07],[4.1,z],[4.4,z-.07],[4.74,z]).map(p=>F(...p)),OUT,LW*.6);for(const x of[3.72,4.48])for(const z of[.56,.85])jgLn(c,jb([x-.1,z+.03],[x,z-.07],[x+.1,z+.03]).map(p=>F(...p)),'#e8c86a',LW*1.1);
 // Schreibklappe mit eingelegter Ranke
 const P=(x,t)=>Rs(x,.65-.23*t,1+.34*t);pf(c,[P(3.4,0),P(4.8,0),P(4.8,1),P(3.4,1)],h);pf(c,[Rs(4.8,.65,1),Rs(4.8,.42,1.34),Rs(4.8,.1,1.34),Rs(4.8,.1,1)],d);
 jgLn(c,jb([3.55,.3],[3.8,1.1],[4.1,.5],[4.4,-.1],[4.65,.7]).map(p=>P(...p)),'#6e7f3a',LW*.9);jgBl(c,P(4.1,.5),u*.075,C.a);
 // Aufsatz: Schultern, dann ein Bogen nach oben
 const top=[[3.4,2.2],[3.66,2.2],...jb([3.66,2.2],[3.8,2.2],[3.86,2.4],[3.95,2.62],[4.1,2.62],[4.25,2.62],[4.34,2.4],[4.4,2.2],[4.54,2.2]),[4.8,2.2]];
 pf(c,[Rs(4.75,.42,1.34),Rs(4.75,.1,1.34),Rs(4.75,.1,2.2),Rs(4.75,.42,2.2)],d);jgKante(c,G,K,top,h);
 pf(c,[...jb([3.45,1.34],[3.5,1.8],[3.4,2.2]),...top,...jb([4.8,2.2],[4.7,1.8],[4.75,1.34])].map(p=>G(...p)),w);
 // Glastüren mit Blütenstängeln als Bleiverglasung
 for(const m of[0,1]){const X=x=>m?8.2-x:x,q=[[X(3.58),1.44],...jb([X(3.58),1.9],[X(3.62),2.08],[X(3.8),2.1],[X(3.98),2.12],[X(4.04),2.3]),[X(4.04),1.44]].map(p=>G(...p));pf(c,q,'rgba(190,225,225,.75)');
  jgLn(c,jb([X(3.98),1.46],[X(3.98),1.8],[X(3.78),1.88]).map(p=>G(...p)),'#6e7f3a',LW*1.1);jgBlatt(c,G(X(3.92),1.62),u*.07,m?.9:-.5);jgBl(c,G(X(3.77),1.9),u*.075,C.a)}
 jgBl(c,G(4.1,2.45),u*.085,C.a)}
function jgSofa(c,Rs,B,u,C){const f=C.f,d=mix(f,'#000000',.2),lt=mix(f,'#ffffff',.18),w=C.w,wd=mix(w,'#000000',.25),V=(y,z)=>Rs(.42,y,z),H=(y,z)=>Rs(.24,y,z);
 const fuss=(x,y,s)=>jgHolz(c,jb([x,y,.38],[x+.1*s,y,.2],[x+.02*s,y,.1],[x-.03*s,y,.02],[x+.09*s,y,0]).map(p=>Rs(...p)),w,LW*1.5);fuss(1.04,2.06,1);
 // Rückenlehne: ein Schwung aus zwei Schultern und einem hohen Bogen
 const top=jb([1.98,.98],[2.02,1.34],[2.32,1.32],[2.56,1.3],[2.66,1.5],[2.76,1.72],[2.95,1.72],[3.14,1.72],[3.24,1.5],[3.34,1.3],[3.58,1.32],[3.88,1.34],[3.92,.98]);
 jgKante(c,V,H,top,mix(w,'#ffffff',.15));pf(c,[Rs(.24,3.92,.4),Rs(.42,3.92,.4),Rs(.42,3.92,.98),Rs(.24,3.92,.98)],w);pf(c,[[1.98,.4],...top,[3.92,.4]].map(p=>V(...p)),w);
 const inn=top.map(([y,z])=>[2.95+(y-2.95)*.87,.5+(z-.5)*.86]);pf(c,[[2.95-.97*.87,.5],...inn,[2.95+.97*.87,.5]].map(p=>V(...p)),f);
 // Stickerei auf dem Polster, Schnitzblüte im Bogen
 for(const s of[-1,1]){jgLn(c,jb([2.95,.78],[2.95+.3*s,.8],[2.95+.34*s,1.08],[2.95+.38*s,1.24],[2.95+.58*s,1.06]).map(p=>V(...p)),'#6e7f3a',LW);jgBl(c,V(2.95+.6*s,1.05),u*.065,C.a);jgBlatt(c,V(2.95+.3*s,.94),u*.06,s>0?-1.1:.2)}jgLn(c,jb([2.95,.78],[2.99,1],[2.95,1.18]).map(p=>V(...p)),'#6e7f3a',LW);jgBl(c,V(2.95,1.24),u*.085,C.a);jgBl(c,V(2.95,1.6),u*.055,'#e8c86a');
 const arm=y=>{jgHolz(c,jb([.42,y,1.04],[.7,y,1.16],[.95,y,1.0],[1.2,y,.84],[1.08,y,.62],[1.02,y,.5],[1.08,y,.36]).map(p=>Rs(...p)),w,LW*2.4)};arm(2.04);
 // Sitz mit gewölbter Vorderkante
 const vk=jb([2,1.02],[2.95,1.2],[3.9,1.02]);pf(c,[Rs(.42,3.9,.62),Rs(.42,2,.62),...vk.map(([y,x])=>Rs(x,y,.62))],lt);pf(c,[Rs(.42,3.9,.4),Rs(1.02,3.9,.4),Rs(1.02,3.9,.62),Rs(.42,3.9,.62)],f);
 pf(c,[...vk.map(([y,x])=>Rs(x,y,.62)),...vk.slice().reverse().map(([y,x])=>Rs(x,y,.44))],d);pf(c,[...vk.map(([y,x])=>Rs(x,y,.44)),...jb([3.9,.3],[3.4,.44],[2.95,.36],[2.5,.44],[2,.3]).map(([y,z])=>Rs(1.02+.09*(1-((y-2.95)/.95)**2),y,z))],w);pf(c,[Rs(.42,3.9,.32),Rs(1.02,3.9,.3),Rs(1.02,3.9,.44),Rs(.42,3.9,.44)],w);
 jgBl(c,Rs(1.115,2.95,.4),u*.045,'#e8c86a');fuss(.34,3.86,-1);fuss(1.04,3.86,1);arm(3.88)}
// Majolika-Ofen: Blütenstängel über die Kacheln, geschwungener Giebel statt Kasten
function jgOfen(c,Rs,B,u,a,cl){const F=(x,z)=>Rs(x,1.055,z),S=(y,z)=>Rs(1.205,y,z);
 for(const[P,m]of[[F,.7],[S,.6]]){for(const s of[-1,1]){jgLn(c,jb([m,1.02],[m+.06*s,1.3],[m+.28*s,1.3],[m+.44*s,1.32],[m+.36*s,1.56]).map(p=>P(...p)),'#4f8a6a',LW*1.3);jgBl(c,P(m+.35*s,1.6),u*.085,a);jgBlatt(c,P(m+.2*s,1.22),u*.075,P===F?(s>0?.2:1.1):(s>0?-1.1:-.2))}
  jgLn(c,jb([m,1.02],[m-.04,1.4],[m,1.66]).map(p=>P(...p)),'#4f8a6a',LW*1.3);jgBl(c,P(m,1.72),u*.11,a)}}
function jgKrone(c,Rs,B,u,a,cl){const top=jb([.24,2.12],[.4,2.14],[.42,2.36],[.44,2.74],[.7,2.76],[.96,2.74],[.98,2.36],[1,2.14],[1.16,2.12]),F=(x,z)=>Rs(x,.74,z),K=(x,z)=>Rs(x,.5,z);
 jgKante(c,F,K,top,cl[2]);pf(c,top.map(p=>F(...p)),cl[0]);jgLn(c,top.map(([x,z])=>F(.7+(x-.7)*.8,2.18+(z-2.12)*.82)),'#4f8a6a',LW*.9);jgBl(c,F(.7,2.42),u*.13,a)}
// Tischfuß: drei geschwungene Beine aus einem Stamm
function jgFuss(c,Rs,w){const p=(dx,dy)=>jb([2.85+dx*.04,3+dy*.04,.85],[2.85+dx*.02,3+dy*.02,.3],[2.85+dx*.26,3+dy*.26,.2],[2.85+dx*.4,3+dy*.4,.14],[2.85+dx*.44,3+dy*.44,0]).map(q=>Rs(...q));for(const[x,y]of[[-.7,-.7],[1,-.35],[-.35,1],[.75,.75]])jgHolz(c,p(x,y),w,LW*1.8)}
// Stuhl: Lehne als hoher Bogen mit Mittelbrett und Blüte (ox/oy = Seite der Lehne)
function jgStuhl(c,Rs,B,u,x,y,ox,oy,w,a){const d=mix(w,'#000000',.25),P=ox?(h,z)=>Rs(x+ox*.18,y+h,z):(h,z)=>Rs(x+h,y+oy*.18,z);
 const sitz=()=>{for(const[p,q]of[[-1,1],[1,-1],[1,1]])jgHolz(c,jb([x+p*.15,y+q*.15,.46],[x+p*.23,y+q*.23,.28],[x+p*.15,y+q*.15,.14],[x+p*.13,y+q*.13,.05],[x+p*.2,y+q*.2,0]).map(r=>Rs(...r)),d,LW*.8);B(x-.2,y-.2,x+.2,y+.2,.45,.53,w,w,d)};
 const lehne=()=>{const r=jb([-.17,.53],[-.24,.85],[-.18,1.02],[-.1,1.24],[0,1.24],[.1,1.24],[.18,1.02],[.24,.85],[.17,.53]).map(p=>P(...p)),m=[...jb([-.07,.53],[-.02,.75],[-.08,1.18]),...jb([.08,1.18],[.02,.75],[.07,.53])].map(p=>P(...p));pf(c,m,w);jgHolz(c,r,w,LW*1.5);jgBl(c,P(0,1.1),u*.055,a)};
 if(ox<0||oy<0){lehne();sitz()}else{sitz();lehne()}}
// Bilderrahmen: Bogen oben, geschwungene Seiten. Q(a,z) = Punkt auf der Wand
function jgRahmen(c,Q,u){const r=k=>{const X=a=>2.8+(a-2.8)*k,Z=z=>2.46+(z-2.46)*k;return[...jb([X(2.32),Z(1.9)],[X(2.42),Z(2.3)],[X(2.32),Z(2.62)],[X(2.34),Z(2.9)],[X(2.56),Z(2.92)],[X(2.7),Z(2.94)],[X(2.8),Z(3.1)],[X(2.9),Z(2.94)],[X(3.04),Z(2.92)],[X(3.26),Z(2.9)],[X(3.28),Z(2.62)],[X(3.18),Z(2.3)],[X(3.28),Z(1.9)])].map(p=>Q(...p))};
 pf(c,r(1),'#6e7f3a');pf(c,r(.8),'#efe2c4')}
const VFXD={
 sitz(c,Rs,B,u,t,L,s,v){const Z={G:.7,B:.75,M:.7,H:.85,E:.62}[s],BK={B:.4,M:.42,H:.4,E:.42}[s],FR={G:.7,B:1.05,M:1.1,H:1.15,E:1.1}[s];
  if(v===1){const cs=[['#f2e2b0','#c0504a'],['#c0504a','#f2e2b0']],ys=s==='E'?[[2.25,2.7],[2.8,3.25]]:[[2.3,2.8],[3.05,3.55]];
   ys.forEach(([y0,y1],i)=>{const[f,d]=cs[i];if(!BK){B(.27,y0,.63,y1,Z,Z+.1,f,f,mix(f,'#000000',.2));el(c,...Rs(.45,(y0+y1)/2,Z+.1),u*.05,u*.03,d,false)}else{const dk=mix(f,'#000000',.2);B(BK+.02,y0,BK+.17,y1,Z,Z+.42,f,f,dk);el(c,...Rs(BK+.17,(y0+y1)/2,Z+.22),u*.06,u*.06,d,false)}})}
  else{const y0=2.55,y1=3.35,x0=FR-.45,col='#4f6f9a',st='#e8dcc0',zb=Math.max(.12,Z-.34);pf(c,[Rs(x0,y0,Z+.02),Rs(FR,y0,Z+.02),Rs(FR,y1,Z+.02),Rs(x0,y1,Z+.02)],col);pf(c,[Rs(FR+.01,y0,Z+.02),Rs(FR+.01,y1,Z+.02),Rs(FR+.01,y1,zb),Rs(FR+.01,y0,zb)],mix(col,'#000000',.15));
   for(const o of[.2,.5,.8]){const y=y0+(y1-y0)*o;ln(c,Rs(x0,y,Z+.025),Rs(FR,y,Z+.025),st,LW*.7);ln(c,Rs(FR+.012,y,Z+.02),Rs(FR+.012,y,zb),st,LW*.7)}for(let k=0;k<=8;k++){const y=y0+(y1-y0)*k/8,p=Rs(FR+.012,y,zb);ln(c,p,[p[0],p[1]+u*.08],st,LW*.5)}}},
 ofen(c,Rs,B,u,t,L,s,v){if(v===1){if(s==='H')vfxBasket(c,Rs,B,u,.8,1.95,1.2,2.3);else vfxBasket(c,Rs,B,u,.2,1.3,.6,1.65);return}
  const w='#b07a4e',d='#7a4b2e';if(s==='H'){for(const y of[.55,1.45])ln(c,Rs(1.2,y,0),Rs(1.2,y,.42),d,LW*2);B(1.0,.45,1.38,1.55,.42,.5,w,'#a06a40',d)}else{for(const x of[.22,1.2])ln(c,Rs(x,1.5,0),Rs(x,1.5,.42),d,LW*2);B(.1,1.22,1.32,1.6,.42,.5,w,'#a06a40',d)}},
 musik(c,Rs,B,u,t,L,s,v){const sheet=(pts)=>{pf(c,pts,'#fbf8ee');const a=lerp(pts[0],pts[3],.3),b2=lerp(pts[1],pts[2],.3),a2=lerp(pts[0],pts[3],.6),b3=lerp(pts[1],pts[2],.6);ln(c,a,b2,'rgba(43,34,56,.5)',LW*.5);ln(c,a2,b3,'rgba(43,34,56,.5)',LW*.5)};
  if(s==='B'){const p=Rs(5.3,1.7,1.25);if(v===1){for(const k of[0,1]){const a=t*1.6+k*Math.PI,x=p[0]+Math.cos(a)*u*.16,y=p[1]-u*.12+Math.sin(a)*u*.06;el(c,x,y,u*.05,u*.1,k?'#3f6596':'#d9473e');el(c,x,y-u*.13,u*.035,u*.035,'#f2c9a5')}}
   else{c.beginPath();c.ellipse(p[0],p[1]-u*.12,u*.3,u*.48,0,Math.PI,0);c.lineTo(p[0]+u*.3,p[1]);c.ellipse(p[0],p[1],u*.3,u*.12,0,0,Math.PI);c.closePath();c.fillStyle='rgba(200,230,255,.28)';c.fill();c.strokeStyle='rgba(43,34,56,.7)';c.lineWidth=LW*.8;c.stroke();ln(c,[p[0]-u*.15,p[1]-u*.45],[p[0]-u*.2,p[1]-u*.2],'rgba(255,255,255,.8)',LW)}return}
  if(s==='M'){if(v===1){B(5.8,1.4,6.1,1.95,0,.12,'#7a4b2e','#6a4126','#5a3424');for(let k=0;k<5;k++){const y=1.48+k*.1;pf(c,[Rs(5.85,y,.12),Rs(6.05,y,.12),Rs(6.05,y,.55),Rs(5.85,y,.55)],k%2?'#2b2238':'#3a3046');el(c,...Rs(5.95,y,.34),u*.03,u*.03,k%2?'#d9473e':'#e8c86a',false)}}
   else{B(5.0,2.2,5.6,2.6,0,.36,'#a8784e','#8a5a38','#6a4126');for(let k=0;k<4;k++){const x=5.1+k*.12;pf(c,[Rs(x,2.3,.36),Rs(x+.03,2.3,.36),Rs(x+.03,2.3,.52),Rs(x,2.3,.52)],'#2b2238')}}return}
  if(v===1){if(s==='G'){for(const x of[5.18,5.42])ln(c,Rs(x,1.32,.92),Rs(x,1.26,1.05),'#5a3424',LW*1.2);sheet([Rs(5.08,1.3,1.02),Rs(5.52,1.3,1.02),Rs(5.52,1.24,1.36),Rs(5.08,1.24,1.36)])}
   else if(s==='H'){sheet([Rs(5.55,1.42,1.0),Rs(5.55,1.74,1.0),Rs(5.49,1.74,1.42),Rs(5.49,1.42,1.42)]);sheet([Rs(5.55,1.78,1.0),Rs(5.55,2.1,1.0),Rs(5.49,2.1,1.42),Rs(5.49,1.78,1.42)])}
   else{const b0=Rs(5.95,1.5,0);for(const o of[-.12,.12])ln(c,b0,Rs(5.95+o,1.5+o,0),OUT,LW*1.2);ln(c,b0,Rs(5.95,1.5,1.1),'#4a4652',LW*1.6);sheet([Rs(5.98,1.28,1.08),Rs(5.98,1.72,1.08),Rs(5.92,1.72,1.45),Rs(5.92,1.28,1.45)])}return}
  if(s==='H'){const w='#3a2a2a';for(const y of[1.3,2.1])ln(c,Rs(6.4,y,0),Rs(6.4,y,.5),OUT,LW*2);B(6.05,1.2,6.45,2.2,.5,.6,'#4a3434','#4a3434','#2e2020');B(6.08,1.25,6.42,2.15,.6,.66,'#8a2f4a','#8a2f4a','#6a1f3a')}
  else if(s==='G')vfxStool(c,Rs,B,u,5.3,2.6,.45);else vfxStool(c,Rs,B,u,5.9,2.3,.45,'#b07a4e')},
 schrank(c,Rs,B,u,t,L,s,v){const T={G:2.3,B:1.05,M:2.4,H:2.4,E:2.2}[s];
  if(v===1){if(s==='M'){for(const x of[4.5,4.82]){ln(c,Rs(x,1.25,0),Rs(x,.68,2.35),OUT,LW*2.4);ln(c,Rs(x,1.25,0),Rs(x,.68,2.35),'#a06a40',LW*1.3)}for(let k=1;k<8;k++){const f=k/8;ln(c,Rs(4.5,1.25-.57*f,2.35*f),Rs(4.82,1.25-.57*f,2.35*f),'#a06a40',LW*1.2)}return}
   const z=s==='E'?2.2:T,P=x=>Rs(x,.36,z);if(s==='E'){for(const[x,h,k]of[[3.53,.24,'#c4583a'],[4.67,.3,'#f2ead6']]){const q=Rs(x,.28,z);cyl(c,q[0],q[1],u*.09,u*h,k,mix(k,'#000000',.15))}}else{const a=P(3.68);cyl(c,a[0],a[1],u*.1,u*.3,'#c4583a','#a84a30');ln(c,[a[0]+u*.1,a[1]-u*.24],[a[0]+u*.17,a[1]-u*.12],'#a84a30',LW*1.4);const b2=P(4.12);cyl(c,b2[0],b2[1],u*.09,u*.34,'#f2ead6','#e6dcc2');ln(c,[b2[0]-u*.09,b2[1]-u*.18],[b2[0]+u*.09,b2[1]-u*.18],'#3f6596',LW*1.4);const e=Rs(4.55,.2,z);el(c,e[0],e[1]-u*.2,u*.16,u*.2,'#f6f2ea');el(c,e[0],e[1]-u*.2,u*.09,u*.11,'#3f6596',false)}return}
  if(s==='B'){pf(c,[Rs(3.65,.03,1.3),Rs(4.55,.03,1.3),Rs(4.55,.03,2.45),Rs(3.65,.03,2.45)],'#c98f2b');pf(c,[Rs(3.73,.035,1.38),Rs(4.47,.035,1.38),Rs(4.47,.035,2.37),Rs(3.73,.035,2.37)],'#cfe0ee');ln(c,Rs(3.85,.04,1.6),Rs(4.05,.04,2.2),'rgba(255,255,255,.85)',LW*1.2);return}
  if(s==='E'){B(3.41,.16,3.65,.38,2.2,2.58,'#6a4126','#7a4b2e','#5a3424');el(c,...Rs(3.53,.38,2.4),u*.09,u*.09,'#fbf6e6');const m=Rs(3.53,.38,2.4);ln(c,m,[m[0],m[1]-u*.06],OUT,LW*.6);ln(c,m,[m[0]+u*.05,m[1]],OUT,LW*.6);return}
  const w=s==='G'?'#7a4b2e':s==='M'?'#5a3424':'#c98f2b';pf(c,[Rs(3.42,.66,T),Rs(4.78,.66,T),Rs(4.78,.66,T+.12),Rs(4.42,.66,T+.2),Rs(4.1,.66,T+.44),Rs(3.78,.66,T+.2),Rs(3.42,.66,T+.12)],w);el(c,...Rs(4.1,.67,T+.22),u*.07,u*.07,'#e8c86a')},
 spiel(c,Rs,B,u,t,L,s,v){if(v===1){const cs=['#d9473e','#3f6596','#e8c25a','#4f8f3a','#d9473e'];[[4.3,4.45,0],[4.52,4.5,0],[4.38,4.72,0],[4.62,4.78,0],[4.41,4.47,.15]].forEach(([x,y,z],i)=>B(x,y,x+.14,y+.14,z,z+.15,cs[i],cs[i],mix(cs[i],'#000000',.25)));return}
  B(2.55,4.35,3.0,4.8,0,.36,'#a06a40','#8a5a36','#6a4126');ln(c,Rs(2.55,4.8,.3),Rs(3.0,4.8,.3),'#5a4a40',LW*1.2);ln(c,Rs(3.0,4.35,.3),Rs(3.0,4.8,.3),'#5a4a40',LW*1.2);const q=Rs(2.72,4.55,.36);el(c,q[0],q[1]-u*.1,u*.11,u*.1,'#d9473e');ln(c,[q[0]-u*.11,q[1]-u*.1],[q[0]+u*.11,q[1]-u*.1],'#fbfdff',LW*.6)}};
VFXD.sitz2=VFXD.sitz;
// Tisch: Decke/Läufer bzw. Vase (Rs/B schon auf Tischgröße skaliert)
function vfxTisch(c,Rs,B,u,s,v,SX,E){const TT=s==='G'?1.1:s==='H'?.98:.85;
 if(v===2){const p=Rs(s==='G'||s==='H'?3.15:3.05,s==='G'||s==='H'?3.0:3.05,TT);cyl(c,p[0],p[1],u*.08,u*.22,'#3f6596','#2f4772');for(const[dx,dy,col]of[[-.1,-.42,'#d9473e'],[0,-.5,'#ffcf4a'],[.1,-.42,'#f6f0e6'],[.04,-.36,'#d9a0b8']]){ln(c,[p[0],p[1]-u*.22],[p[0]+dx*u,p[1]+dy*u],'#3e7a52',LW*.8);el(c,p[0]+dx*u,p[1]+dy*u,u*.06,u*.06,col)}return}
 const[x0,y0,x1,y1]=E;
 if(s==='G'){const a=2.78,b2=3.02,col='#3f6596';pf(c,[Rs(x0,a,TT+.005),Rs(x1,a,TT+.005),Rs(x1,b2,TT+.005),Rs(x0,b2,TT+.005)],col);pf(c,[Rs(x1+.01,a,TT+.005),Rs(x1+.01,b2,TT+.005),Rs(x1+.01,b2,TT-.32),Rs(x1+.01,a,TT-.32)],mix(col,'#000000',.15));for(const y of[a+.04,b2-.04])ln(c,Rs(x0,y,TT+.01),Rs(x1,y,TT+.01),'#f6f0e6',LW*.6);return}
 const cl='#f6f2ea',sh='#e2dcd0';
 if(s==='H'){const zb=TT-.4;pf(c,[Rs(x0-.03,y1+.03,TT),Rs(x1+.03,y1+.03,TT),Rs(x1+.03,y1+.03,zb),Rs(x0-.03,y1+.03,zb)],cl);pf(c,[Rs(x1+.03,y0-.03,TT),Rs(x1+.03,y1+.03,TT),Rs(x1+.03,y1+.03,zb),Rs(x1+.03,y0-.03,zb)],sh);
  for(let k=0;k<8;k++){const f=(k+.5)/8;el(c,...Rs(x0+(x1-x0)*f,y1+.03,zb),u*.07,u*.04,cl);el(c,...Rs(x1+.03,y0+(y1-y0)*f,zb),u*.07,u*.04,sh)}pf(c,[Rs(x0-.03,y0-.03,TT+.005),Rs(x1+.03,y0-.03,TT+.005),Rs(x1+.03,y1+.03,TT+.005),Rs(x0-.03,y1+.03,TT+.005)],cl);return}
 const rx=(s==='E'?.6:.85)*SX*1.12,ry=(s==='E'?.45:.6)*(1+(SX-1)*.35)*.82,p=Rs(2.85,3,TT),q=Rs(2.85,3,TT-.38),dy=q[1]-p[1];
 c.beginPath();c.ellipse(p[0],p[1],u*rx,u*ry,0,0,Math.PI);c.lineTo(p[0]-u*rx,p[1]+dy);c.ellipse(p[0],p[1]+dy,u*rx,u*ry,0,Math.PI,0,true);c.closePath();c.fillStyle=sh;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 for(let k=1;k<10;k++){const a=Math.PI*k/10;el(c,p[0]+Math.cos(a)*u*rx,p[1]+dy+Math.sin(a)*u*ry,u*.06,u*.04,cl)}el(c,p[0],p[1]-u*.02,u*rx,u*ry,cl)}
// Wandschmuck: Wandbord bzw. Trockenstrauß neben dem Stück. P(o,a,z): o = Abstand von der Wand, a = Lage an der Wand (Rahmen des Stücks)
function vfxWand(c,P,u,s,v){if(v===1){const[a0,a1,z]={G:[1.1,1.9,1.45],B:[2.3,3.2,1.95],M:[2.2,2.95,2.15],H:[2.4,3.3,1.85],E:[2.4,3.2,1.65]}[s];
  pf(c,[P(0,a0,z),P(0,a1,z),P(.26,a1,z),P(.26,a0,z)],'#b07a4e');pf(c,[P(.26,a0,z),P(.26,a1,z),P(.26,a1,z-.06),P(.26,a0,z-.06)],'#7a4b2e');for(const a of[a0+.12,a1-.12])ln(c,P(.02,a,z-.06),P(.02,a,z-.28),'#7a4b2e',LW*1.4);
  const j=P(.13,a0+.2,z);cyl(c,j[0],j[1],u*.07,u*.2,'#c4583a','#a84a30');const pl=P(.05,(a0+a1)/2+.05,z);el(c,pl[0],pl[1]-u*.18,u*.15,u*.17,'#f6f2ea');el(c,pl[0],pl[1]-u*.18,u*.08,u*.09,'#3f6596',false);const k=P(.13,a1-.2,z);cyl(c,k[0],k[1],u*.06,u*.16,'#f2ead6','#3e7a52');return}
 const[a,z]={G:[.85,2.75],B:[1.75,2.75],M:[2.2,2.75],H:[1.7,2.75],E:[2.0,2.75]}[s],top=P(0,a,z+.3),hd=P(.04,a,z);ln(c,top,hd,'#7a6a5a',LW*.6);for(const[dx,dy]of[[-.08,.05],[0,0],[.08,.05]])ln(c,hd,[hd[0]+dx*u*1.6,hd[1]+u*.45+dy*u],'#8a7a3a',LW*.9);
 for(const[dx,dy,col]of[[-.12,.5,'#c98f5a'],[-.02,.55,'#b85a6a'],[.08,.5,'#e8c86a'],[.14,.56,'#c98f5a'],[.02,.47,'#d9a0b8']])el(c,hd[0]+dx*u,hd[1]+dy*u,u*.06,u*.05,col);el(c,hd[0],hd[1]+u*.05,u*.07,u*.04,'#a8343a')}
// Glaube: Rosenkranz hängt unter dem Stück, Palmzweig steckt oben (A = Bildpunkt unten Mitte, T = oben links)
function vfxGlaube(c,u,v,A,T){if(v===1){for(let i=0;i<9;i++){const a=i/8*Math.PI;el(c,A[0]+Math.cos(a)*u*.16,A[1]+Math.sin(a)*u*.22,u*.03,u*.03,'#b8343a',false)}const b=[A[0],A[1]+u*.22];ln(c,b,[b[0],b[1]+u*.14],'#b8343a',LW);ln(c,[b[0]-u*.05,b[1]+u*.08],[b[0]+u*.05,b[1]+u*.08],'#b8343a',LW);return}
 ln(c,T,[T[0]+u*.12,T[1]+u*.2],'#5a7a3a',LW);for(const[dx,dy]of[[-.1,-.02],[-.16,-.08],[-.05,-.1],[.06,-.06],[.11,-.12],[0,-.18]])el(c,T[0]+dx*u,T[1]+dy*u,u*.06,u*.025,'#3e7a52',false)}
// Licht: Wandleuchter über der Sitzecke (linke Wand) bzw. Windlicht auf dem Fensterbrett
function vfxLicht(c,R,u,t,L,v){if(v===1){const a=Math.min(4.1,RY-1.95),w=R(0,a,1.95),e=R(.26,a,2.05);el(c,w[0],w[1],u*.06,u*.1,'#c98f2b');ln(c,w,e,'#c98f2b',LW*1.6);el(c,e[0],e[1],u*.1,u*.05,'#c98f2b');ln(c,e,[e[0],e[1]-u*.26],'#f6f0dc',LW*2.2);const f=[e[0],e[1]-u*.32];el(c,f[0],f[1],u*.04,u*.07,'#ffd56a',false);L.push([f[0],f[1],70,1]);return}
 const x0=2.1,x1=2.38,y0=.04,y1=.3,z0=1.2,z1=1.5;box(c,R,x0,y0,x1,y1,z0,z1,'#3a3640','rgba(255,230,160,.55)','rgba(255,220,150,.45)');const f=R((x0+x1)/2,(y0+y1)/2,z0+.1);el(c,f[0],f[1],u*.04,u*.07,'#ffd56a',false);pf(c,[R(x0-.02,y0-.02,z1),R(x1+.02,y0-.02,z1),R((x0+x1)/2,(y0+y1)/2,z1+.12)],'#3a3640');L.push([f[0],f[1],60,.9])}
// Tapete: Bordüre oben, Holzsockel unten, beim Getäfel Bilderleiste (im Wand-Rahmen wie wallPat)
function tapFx(c,u,ox,oy,side,s,v){c.save();const len=side==='L'?RY:RX;c.beginPath();c.transform(...((side==='L')!==RMIR?[-u,u/2,0,-u,ox,oy]:[u,u/2,0,-u,ox,oy]));c.rect(0,0,len,RZ);c.clip();
 const dk={G:'#b8433a',B:'#2f6f8f',M:'#6a4126',H:'#e8c86a',E:'#6e7f3a'}[s];
 if(v===1){c.fillStyle=dk;c.fillRect(0,RZ-.55,len,.28);c.fillStyle='rgba(255,255,255,.55)';for(let x=.15;x<len;x+=.3){c.beginPath();c.moveTo(x,RZ-.41);c.lineTo(x+.08,RZ-.5);c.lineTo(x+.16,RZ-.41);c.lineTo(x+.08,RZ-.32);c.closePath();c.fill()}}
 else if(s==='M'){c.fillStyle='#4a2a1a';c.fillRect(0,2.62,len,.07);for(let x=.7;x<len-.4;x+=1.7){c.strokeStyle='rgba(60,40,20,.7)';c.lineWidth=.02;c.beginPath();c.moveTo(x+.2,2.62);c.lineTo(x,2.3);c.moveTo(x+.2,2.62);c.lineTo(x+.4,2.3);c.stroke();c.fillStyle='#c98f2b';c.fillRect(x-.04,1.82,.48,.5);c.fillStyle='#e8dcc0';c.fillRect(x+.03,1.89,.34,.36);c.fillStyle='#6e8f5a';c.fillRect(x+.03,1.89,.34,.12)}}
 else{c.fillStyle='#9a6a40';c.fillRect(0,0,len,.95);c.fillStyle='rgba(60,30,10,.35)';for(let x=.25;x<len;x+=.6)c.fillRect(x,.12,.035,.7);c.fillStyle='#6a4126';c.fillRect(0,.93,len,.09)}
 c.restore()}
// Teppich: Fransen bzw. Sternmuster (Webteppich hat schon Fransen: dort ein breiter Rand)
function rugFx(c,s,v){const ell=s==='G'||s==='E',RB={B:[1,2.4,5,3.6],M:[1.6,2,4.4,4],H:[1.5,1.8,4.5,4.2]}[s],rx=s==='E'?1.7:1.6,ry=1.2;
 if(v===1){if(s==='M'){c.strokeStyle='#2f4a6a';c.lineWidth=.16;c.strokeRect(1.68,2.08,2.64,1.84);return}c.strokeStyle='#efe6d0';c.lineWidth=.035;c.beginPath();
  if(ell){for(let k=-6;k<=6;k++){const a=k*.13;for(const sg of[1,-1]){const x=3+sg*Math.cos(a)*rx,y=3+Math.sin(a)*ry;c.moveTo(x,y);c.lineTo(x+sg*Math.cos(a)*.2,y+Math.sin(a)*.14)}}}
  else for(let y=RB[1]+.05;y<RB[3];y+=.1){c.moveTo(RB[0],y);c.lineTo(RB[0]-.2,y);c.moveTo(RB[2],y);c.lineTo(RB[2]+.2,y)}c.stroke();return}
 c.fillStyle=s==='E'?'#a85f34':s==='G'?'#ffffff':'#f2e2a0';const star=(x,y,r)=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.4:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()};
 if(ell){for(let i=0;i<10;i++){const a=i/10*6.283;star(3+Math.cos(a)*rx*.72,3+Math.sin(a)*ry*.72,.13)}star(3,3,.18)}else{const[x0,y0,x1,y1]=RB;for(let x=x0+.35;x<x1-.2;x+=.6)for(let y=y0+.3;y<y1-.15;y+=.6)star(x,y,.11)}}
const WALLZ={glaube:1.7,wand:2.5};
const wallAt=(p,dl,db)=>!p?dl!=null?['L',dl]:['B',db]:p[0]===0?['L',p[1]]:['B',p[0]];
const ORG={herd:[2.45,.45],ofen:[.7,.6],sitz:[.7,2.9],sitz2:[.7,2.9],tisch:[2.8,2.9],musik:[5.3,1.7],schrank:[4.1,.4],licht:[1.55,1.45],spiel:[3.6,4.6]};
// 7.01: Klavier und Harmonium der Küstenstile sind breit und verdecken sonst das Spielzeug an seinem Standardplatz
const defPos=(sl,it)=>sl==='spiel'&&it&&it.musik&&/_[KD]/.test(it.musik)?[2.3,5.45]:DEFPOS[sl];
const DEFPOS={herd:[2.45,.45],ofen:[.7,.6],sitz:[.7,3.5],sitz2:[4.6,3.2],tisch:[2.6,3.5],musik:[4.55,5.4],schrank:[3.9,.4],licht:[1.7,1.7],spiel:[3.6,5.2]};
let IHIT=[],BHIT=[],FLOORM=null,RZM=1,RPAN=[0,0],RMIR=false,RACT=null;try{RMIR=localStorage.getItem('frostwald_rmir')==='1'}catch(e){}
// ===== 6.40 (Finn): Tiefe im Raum nach Grundfläche statt nur nach x+y =====
// Jedes Stück im Raum wird mit einem Schlüssel (meist x+y der vorderen Ecke) hinzugefügt. Lange oder hohe Stücke (Regale, Öfen, Theken)
// wurden damit vor Leuten gezeichnet, die eigentlich davor stehen. roomSort merkt sich beim Zeichnen, welche Fläche jedes Stück belegt
// (R-Aufrufe, Leute über ihren Fußpunkt) und sortiert im nächsten Bild danach: liegt A ganz hinter B (kleineres x oder y, ohne Überlappung),
// kommt A zuerst. Flache Stücke (Teppiche) vor allem, was auf ihnen steht. Sonst gilt der alte Schlüssel.
let RWALKON=true,RDOORS=[],ROBC=null,RINV=null,RUNIT=1,RSORTON=true,RDBG=null;const RFPC=new Map();
// Überdeckt die Fläche eine Tür dieses Raums? (RDOORS wird in drawRoom vor den Möbeln gesetzt)
function doorHit(x0,y0,x1,y1){return RDOORS.some(d=>Math.min(x1,d[2])-Math.max(x0,d[0])>.05&&Math.min(y1,d[3])-Math.max(y0,d[1])>.05)}
function roomFP(){return{z0:1e9,x0:1e9,y0:1e9,x1:-1e9,y1:-1e9,z1:-1e9,s0:1e9,s1:-1e9,t0:1e9,t1:-1e9,pp:0}}
function roomDep(A,B){if(!A||!B)return 0;const E=.02,ab=A.x1<=B.x0+E||A.y1<=B.y0+E,ba=B.x1<=A.x0+E||B.y1<=A.y0+E;
 if(ab&&!ba)return 1;if(ba&&!ab)return -1;if(!ab&&!ba){const fa=A.z1<=.03&&!A.pp,fb=B.z1<=.03&&!B.pp;if(fa&&!fb)return 1;if(fb&&!fa)return -1}return 0}
function roomTopo(ob,F){const n=ob.length,adj=Array.from({length:n},()=>[]),deg=new Int16Array(n);
 for(let a=0;a<n;a++){const A=F[a];if(!A)continue;for(let b=a+1;b<n;b++){const B=F[b];if(!B)continue;
  // nur Stücke, die sich auf dem Bildschirm überdecken können
  if(A.s1<B.s0||B.s1<A.s0||A.t1<B.t0||B.t1<A.t0)continue;const f=roomDep(A,B);if(f===1){adj[a].push(b);deg[b]++}else if(f===-1){adj[b].push(a);deg[a]++}}}
 const done=new Uint8Array(n),out=[],k=i=>ob[i][0];
 for(let s=0;s<n;s++){let best=-1;for(let i=0;i<n;i++)if(!done[i]&&deg[i]<=0&&(best<0||k(i)<k(best)))best=i;
  if(best<0)for(let i=0;i<n;i++)if(!done[i]&&(best<0||k(i)<k(best)))best=i;
  done[best]=1;out.push(best);for(const j of adj[best])deg[j]--}return out}
const RFOBS=new Map();let ROBST=[];
function roomSort(ob,sig,ok){const n=ob.length,F=RFPC.get(sig);let ord;
 // Kommt jemand dazu oder geht, verschieben sich hintere Nummern für ein Bild; Möbel stehen vorn in der Liste und bleiben gleich
 if(RSORTON&&F)ord=roomTopo(ob,F);else ord=[...Array(n).keys()].sort((a,b)=>ob[a][0]-ob[b][0]||a-b);
 const rec=new Array(n);for(const i of ord){const e=roomFP();ROBC=e;try{ob[i][1]()}catch(er){if(typeof fwErr==='function')fwErr(er,'room')}ROBC=null;rec[i]=e.x1>=e.x0?e:null}
 RFPC.set(sig,rec);if(RFPC.size>80)RFPC.delete(RFPC.keys().next().value);
 // Hindernisse für Laufwege im Raum (stationWalk, workerWalk): stehende Stücke bis 1 m über dem Boden, nicht der ganze Raum
 if(ok){const obs=[];for(let i=0;i<n;i++){const e=rec[i];if(!e||e.pp||e.z1<.3||e.z0>1||ob[i][0]>=1e5)continue;const w=e.x1-e.x0,h=e.y1-e.y0;if(w<.05||h<.05||w*h>RX*RY*.35)continue;obs.push([e.x0-.08,e.y0-.08,e.x1+.08,e.y1+.08].map(v=>Math.round(v*10)/10))}RFOBS.set(ok,obs);if(RFOBS.size>60)RFOBS.delete(RFOBS.keys().next().value)}
 if(RDBG)RDBG.push({sig,ord,rec,keys:ob.map(o=>o[0]),doors:RDOORS.slice(),RX,RY})}
function drawRoom(c,w,h,b,t,mode){vcx(c);
 RV=(DB(b).kind==='house'&&typeof ROOMS!=='undefined'&&ROOMS[b.type])||isCare(b)?RVIEW:b.type==='gasthaus'&&(RVIEW==='gk1'||RVIEW==='gk2')?RVIEW:b.type==='rathaus'?(['buero','rat','ball'].includes(RVIEW)?RVIEW:'ball'):talRoomDim(b,RVIEW)?RVIEW:'one';if(PLANO&&PLANO.ps)RV=PLANO.ps;if(isCare(b)&&!['g1','g2','kueche','garderobe'].includes(RV))RV='g1';
 const TD=talRoomDim(b,RV);if(TD){[RX,RY]=TD}else if((RV==='one'||RV==='oben')&&DB(b).kind==='house'){RX=9;RY=6.4;BEDX=5.65;FURNMAX=RX-.5}else if(RV==='stube'){RX=7;RY=6;BEDX=99;FURNMAX=RX-.5}else if(RV==='kammer'){RX=7;RY=6.6;BEDX=.35;FURNMAX=RX-.5}else if(RV==='kueche'){RX=6;RY=5}else if(RV==='g1'||RV==='g2'){RX=9;RY=7}else if(RV==='flur'){RX=3;RY=6}else if(RV==='treppe'||RV==='treppe2'){RX=3.4;RY=6}else if(RV==='biblio'||RV==='gast'){RX=6;RY=6}else if(RV==='garderobe'){RX=3;RY=7}else if(RV==='gk1'||RV==='gk2'){RX=5.25;RY=4}else if(b.type==='rathaus'){if(RV==='buero'){RX=4.5;RY=4}else if(RV==='rat'){RX=6;RY=4}else{RX=10.5;RY=8}}else if(HALLS.has(b.type)){RX=b.type==='kirche'?11:10.5;RY=b.type==='kirche'?9:8}else if(b.type==='hof'||b.type==='schaefer'){RX=8;RY=6}else{RX=6;RY=5}
 if(PLANO&&PLANO.RY)RY=PLANO.RY;if(PLANO&&PLANO.RX)RX=PLANO.RX;
 const g=gNow(),hr=g%24,n=1-daylight(hr),wx=weather(g),zf=(!RPANELS||RV===RACT)?RZM:1;let u0=Math.min(w/(RX+RY+.8),h/((RX+RY)/2+RZ+.9)),u=u0*zf;const oy0=RZ*u0+(h-((RX+RY)/2+RZ)*u0)/2+u0*.1;
 let ox=w/2+(RMIR?(RX-RY):(RY-RX))*u/2+(zf>1?RPAN[0]:0);let oy=h/2+(oy0+(RX+RY)*u0/4-RZ*u0/2-h/2)*zf-(RX+RY)*u/4+RZ*u/2+(zf>1?RPAN[1]:0);
 if(PLANO){const yo=PLANO.yoff||0;u=PLANO.u;u0=PLANO.u0;ox=PLANO.ox+(RMIR?-1:1)*(PLANO.xoff-yo)*u;oy=PLANO.oy+(PLANO.xoff+yo)*u/2}
 const R0=(x,y,z)=>[ox+(x-y)*u,oy+(x+y)*u/2-z*u],Rm=RMIR?(x,y,z)=>R0(y,x,z):R0;FLOORM={u,ox,oy,mir:RMIR};
 // 6.40: R merkt sich, welche Raumfläche das gerade gezeichnete Stück belegt (für die Tiefensortierung roomSort)
 const R=(x,y,z)=>{const q=Rm(x,y,z),e=ROBC;if(e){if(z<e.z0)e.z0=z;if(x<e.x0)e.x0=x;if(x>e.x1)e.x1=x;if(y<e.y0)e.y0=y;if(y>e.y1)e.y1=y;if(z>e.z1)e.z1=z;if(q[0]<e.s0)e.s0=q[0];if(q[0]>e.s1)e.s1=q[0];if(q[1]<e.t0)e.t0=q[1];if(q[1]>e.t1)e.t1=q[1]}return q};
 RINV=(sx,sy)=>{const a=(sx-ox)/u,b2=2*(sy-oy)/u,x=(a+b2)/2,y=(b2-a)/2;return RMIR?[y,x]:[x,y]};RUNIT=u;
 const oLW=LW;LW=Math.max(1.6,u/20);
 RHIT=[];IHIT=[];BHIT=[];ROCC.clear();if(!PLANO||PLANO.first){c.clearRect(0,0,w,h);const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#3a3150');bg.addColorStop(1,'#241d33');c.fillStyle=bg;c.fillRect(0,0,w,h)}
 const d=DB(b),k=d.kind,it=roomItems(b);
 const WOOD=['#a86a48','#8a5238'],wallCol={hof:WOOD,holzf:WOOD,koehler:WOOD,schaefer:WOOD,fischer:['#7a94b0','#62809c'],imker:WOOD,abriss:['#a89a88','#8a7c6a'],saege:WOOD,schreiner:WOOD,ackerhof:WOOD,baecker:['#f4e6c4','#e2cfa2'],kraemer:['#e4f0e6','#c9ddcc'],apotheke:['#e8f0e8','#cfdccf'],arzt:['#eef2f0','#d6dedc'],schmiede:['#8a8490','#6e6874'],muehle:['#e6e0d2','#cfc7b4'],toepfer:['#e8cfae','#d6b892'],talkapitaen:['#e6ecec','#cfdadd'],steinbruch:['#b6b2bc','#9a96a2'],brauerei:['#c47a5e','#a8624a'],weberei:['#efe4cc','#dccdae'],post:['#f2e4b0','#ddca8a'],schule:['#efe4cc','#dccdae'],gasthaus:['#e8d6b4','#d2bc94'],rathaus:['#f3e8cc','#e0d0aa'],tanzsaal:['#f0d8e6','#dcbcd0'],kirche:['#ece6dc','#d6cfc2']}[(typeof TALWALL!=='undefined'&&TALWALL[b.type])||(typeof TALINT!=='undefined'&&TALINT[b.type])||b.type];
 // 6.85 (Finn: Blockhütte soll innen auch Blockhütte sein): Rundholzwände statt Tapete, breite dunkle Dielen
 const LOG=b.type==='talhuette';const tap=!LOG&&it.tapete&&ITEM[it.tapete].s;let wl=wallCol?wallCol[1]:'#efe6d6',wr=wallCol?wallCol[0]:'#e2d8c6';const SHP=b.type==='dampfer';if(SHP){wl='#d8b98a';wr='#c9a877'}if(tap){wl=TAPC[tap][0];wr=TAPC[tap][1]}if(LOG){wl='#9a6a42';wr='#8a5c38'}
 const floor=RV==='veranda'?(SNO()?'#e4ebf4':'#b98a5e'):b.type==='eislauf'?(SNO()?'#bfe2f5':'#5a8cbd'):b.type==='hof'||b.type==='schaefer'?'#c9a46a':b.type==='schmiede'||b.type==='steinbruch'||b.type==='kirche'?'#a6a2ae':b.type==='tanzsaal'?'#f2ead8':LOG?'#a87a50':'#c99a66';
 pf(c,[R(0,0,0),R(RX,0,0),R(RX,RY,0),R(0,RY,0)],floor);
 c.save();c.beginPath();const fp=[R(0,0,0),R(RX,0,0),R(RX,RY,0),R(0,RY,0)];c.moveTo(...fp[0]);fp.forEach(p=>c.lineTo(...p));c.clip();c.transform(RMIR?-u:u,u/2,RMIR?u:-u,u/2,ox,oy);
 if(b.type==='tanzsaal'){for(let y=0;y<RY;y++)for(let x=0;x<RX;x++)if((x+y)%2){c.fillStyle='#2b2238';c.fillRect(x,y,1,1)}}
 else if(b.type==='rathaus'){if(RV==='ball'){for(let y=0;y<RY*2;y++)for(let x=0;x<RX*2;x++){c.fillStyle=(x+y)%2?'#b5824e':'#d3a46c';c.fillRect(x/2,y/2,.5,.5)}c.strokeStyle='rgba(90,55,25,.35)';c.lineWidth=.02;for(let y=0;y<RY*2;y++)for(let x=0;x<RX*2;x++){c.beginPath();if((x+y)%2){c.moveTo(x/2,y/2+.25);c.lineTo(x/2+.5,y/2+.25)}else{c.moveTo(x/2+.25,y/2);c.lineTo(x/2+.25,y/2+.5)}c.stroke()}}else{c.fillStyle='rgba(90,50,30,.25)';c.fillRect(0,0,RX,RY)}}
 else if(['baecker','kraemer','post','apotheke','arzt','kirche','brauerei'].includes(b.type)){for(let y=0;y<RY*2;y++)for(let x=0;x<RX*2;x++)if((x+y)%2){c.fillStyle='rgba(60,40,30,.18)';c.fillRect(x/2,y/2,.5,.5)}}
 else if(LOG){c.strokeStyle='rgba(60,32,14,.38)';c.lineWidth=.035;for(let y=.7;y<RY;y+=.7){c.beginPath();c.moveTo(0,y);c.lineTo(RX,y);c.stroke()}c.lineWidth=.02;for(let y=0;y<RY;y+=.7)for(let k=0;k<3;k++){const x=((y*7.3+k*3.1)%RX);c.beginPath();c.moveTo(x,y);c.lineTo(x,y+.7);c.stroke()}c.fillStyle='rgba(60,32,14,.3)';for(let k=0;k<9;k++){c.beginPath();c.ellipse((k*2.37)%RX,(k*1.73)%RY+.35,.07,.04,0,0,6.283);c.fill()}}
 else if(b.type!=='eislauf'){c.strokeStyle='rgba(70,40,20,.28)';c.lineWidth=.03;for(let y=.5;y<RY;y+=.5){c.beginPath();c.moveTo(0,y);c.lineTo(RX,y);c.stroke()}}
 if((k==='house'||k==='work')&&it.boden&&RV!=='kammer'&&RV!=='kueche'&&!PSEUDO.has(RV)){const PS=b[IK()[1]]||{},rc=rugC(PS);c.save();c.translate(rc[0]-3,rc[1]-3);vwith(vpOf(it.boden,'boden'),()=>{rug(c,ITEM[it.boden].s,t);const xv=vfxOf(it.boden);if(xv)rugFx(c,xv.s,xv.v)});c.restore();RUGH=[rc[0]+RUGO[0],rc[1]+RUGO[1]]}else RUGH=null

 c.restore();
 if(RUGH){const hp=R(RUGH[0],RUGH[1],.5);IHIT.push({sl:'boden',x:hp[0],y:hp[1]});if(RDRAG&&RDRAG.sl==='boden'){const fp=R(RUGH[0],RUGH[1],0);c.save();c.globalAlpha=.4;el(c,fp[0],fp[1],u*.5,u*.25,'#ffffff',false);c.restore()}}
 // Im Grundriss: Zwischenwände zu Nachbarräumen nur halbhoch mit Türöffnung, damit man in beide Räume sieht
 const PT=!!(PLANO&&PLANO.part),PB=!!(PLANO&&PLANO.partB),WZ=PT?.55:RZ,BZ=PB?.55:RZ;
 const DY0=RY/2-.55,DY1=RY/2+.55,GC=PB?(PLANO.gx!=null?PLANO.gx:RX/2):0,DX0=GC-.55,DX1=GC+.55;
 // 6.21 (Finn): mehrere Türen in der hinteren Zwischenwand (PLANO.gxs), linke Zwischenwand ohne Tür (PLANO.noDL)
 const GCS=PB?(PLANO.gxs||[GC]):[],SEGB=(()=>{const q=[];let a=0;for(const g of GCS){q.push([a,g-.55]);a=g+.55}q.push([a,RX]);return q})(),PTD=PT&&!PLANO.noDL;
 // 6.40: Türflächen dieses Raums (für die Prüfung, dass nichts vor einer Tür steht; Prüfskript s223)
 // 6.81 (Finn: Treppe stand vor der Tür): im Treppenhaus vorn sitzt die Haustür hinten an der linken Wand, die Treppe läuft ganz vorn
 RDOORS=[];const EDY=RV==='treppe'&&PB?.45:RY-1.35;if((PLANO?PLANO.door:!PT)&&RV!=='treppe2')RDOORS.push([0,EDY,.85,EDY+1]);if(PTD)RDOORS.push([0,DY0,.75,DY1]);if(PB)for(const g of GCS)RDOORS.push([g-.5,0,g+.5,.75]);
 const frame=(a0,a1,side)=>{const P2=side==='L'?(v,z)=>R(0,v,z):(v,z)=>R(v,0,z);const B2=side==='L'?(v0,v1,z0,z1,tp,l,r)=>box(c,R,-.14,v0,.06,v1,z0,z1,tp,l,r):(v0,v1,z0,z1,tp,l,r)=>box(c,R,v0,-.14,v1,.06,z0,z1,tp,l,r);
  pf(c,[P2(a0,.01),P2(a1,.01),side==='L'?R(.08,a1,.01):R(a1,.08,.01),side==='L'?R(.08,a0,.01):R(a0,.08,.01)],'#8a5a38');for(const v of[a0,a1])B2(v-.07,v+.07,0,2.15,'#8a5238','#8a5238','#6a3a24');B2(a0-.07,a1+.07,2.05,2.22,'#a86a48','#8a5238','#6a3a24')};
 VREC=k==='house'&&it.tapete?vpOf(it.tapete,'tapete'):null;const VER=RV==='veranda';if(VER){wl='#f1e4c8';wr='#e6d6b4'}
 if(VER){}else if(PT&&!PTD)pf(c,[R(0,0,0),R(0,RY,0),R(0,RY,WZ),R(0,0,WZ)],wl);else if(PT){pf(c,[R(0,0,0),R(0,DY0,0),R(0,DY0,WZ),R(0,0,WZ)],wl);pf(c,[R(0,DY1,0),R(0,RY,0),R(0,RY,WZ),R(0,DY1,WZ)],wl)}else pf(c,[R(0,0,0),R(0,RY,0),R(0,RY,WZ),R(0,0,WZ)],wl);
 if(PB){for(const[a,e]of SEGB)pf(c,[R(a,0,0),R(e,0,0),R(e,0,BZ),R(a,0,BZ)],wr)}else pf(c,[R(0,0,0),R(RX,0,0),R(RX,0,RZ),R(0,0,RZ)],wr);
 if(!VER&&(tap||b.type==='tanzsaal')){if(!PT)wallPat(c,u,ox,oy,'L',tap||'K');if(!PB)wallPat(c,u,ox,oy,'R',tap||'K')}{const xv=tap&&!VER?vfxOf(it.tapete):null;if(xv){if(!PT)tapFx(c,u,ox,oy,'L',tap,xv.v);if(!PB)tapFx(c,u,ox,oy,'R',tap,xv.v)}}VREC=null;
 if(LOG){const LH=.4,W=(side,z0,z1)=>{const lz=side==='L'?WZ:BZ;if(z0>=lz)return;z1=Math.min(z1,lz);const P=side==='L'?(v,z)=>R(0,v,z):(v,z)=>R(v,0,z),L2=side==='L'?RY:RX,f=(v0,v1)=>{pf(c,[P(v0,z0+.03),P(v1,z0+.03),P(v1,z0+.11),P(v0,z0+.11)],'rgba(30,16,8,.28)',false);if(z1-z0>.2)pf(c,[P(v0,z1-.12),P(v1,z1-.12),P(v1,z1-.06),P(v0,z1-.06)],'rgba(255,230,190,.16)',false);ln(c,P(v0,z1),P(v1,z1),'#c8ae84',LW*.9);ln(c,P(v0,z1-.02),P(v1,z1-.02),'rgba(40,20,8,.45)',LW*.6)};
   if(side==='L'&&PTD){f(0,DY0);f(DY1,L2)}else if(side==='B'&&PB){for(const[a2,e2]of SEGB)f(a2,e2)}else f(0,L2)};
  for(let z=0;z<RZ-.05;z+=LH){W('L',z,z+LH);W('B',z,z+LH)}
  // Eckverband: die Balkenköpfe der Querwand schauen abwechselnd in der Ecke heraus
  if(!PT&&!PB)for(let z=0,i=0;z<RZ-.1;z+=LH,i++){const q=i%2?R(.02,.16,z+LH/2):R(.16,.02,z+LH/2);el(c,q[0],q[1],u*.13,u*.12,'#b88a5c');el(c,q[0],q[1],u*.07,u*.065,'#a07246',false);el(c,q[0],q[1],u*.02,u*.02,'#7a5232',false)}}
 if(wallCol===WOOD||b.type==='gasthaus'){for(let z=.35;z<RZ;z+=.35){if(!PT)ln(c,R(0,0,z),R(0,RY,z),'rgba(50,25,10,.22)',LW*.6);if(!PB)ln(c,R(0,0,z),R(RX,0,z),'rgba(50,25,10,.22)',LW*.6)}}
 // 6.98: Kapitänshaus mit hell gestrichenen Bretterwänden und blauer Leiste
 if(b.type==='talkapitaen'&&!tap){for(let z=.38;z<RZ;z+=.38){if(z<WZ)ln(c,R(0,0,z),R(0,RY,z),'rgba(50,80,95,.2)',LW*.6);if(z<BZ)ln(c,R(0,0,z),R(RX,0,z),'rgba(50,80,95,.2)',LW*.6)}if(!PT)pf(c,[R(0,0,1.02),R(0,RY,1.02),R(0,RY,1.12),R(0,0,1.12)],'#4f7f99',false);if(!PB)pf(c,[R(0,0,1.02),R(RX,0,1.02),R(RX,0,1.12),R(0,0,1.12)],'#456f86',false)}
 if(!LOG)pf(c,[R(0,RY,0),R(0,0,0),R(RX,0,0),R(RX,0,.18),R(0,0,.18),R(0,RY,.18)],'#7a4b2e');
 // Wandkronen: halbhohe Wände bekommen eine schmale Abdeckung, volle Wände die dunkle Kante
 if(VER){}else if(PT&&!PTD){pf(c,[R(0,RY,WZ),R(0,0,WZ),R(-.14,0,WZ+.06),R(-.14,RY,WZ+.06)],'#7a4b2e');pf(c,[R(0,RY,0),R(0,RY,WZ),R(-.14,RY,WZ+.06),R(-.14,RY,-.03)],'#3a2f4c')}else if(PT){pf(c,[R(0,DY0,WZ),R(0,0,WZ),R(-.14,0,WZ+.06),R(-.14,DY0,WZ+.06)],'#7a4b2e');pf(c,[R(0,RY,WZ),R(0,DY1,WZ),R(-.14,DY1,WZ+.06),R(-.14,RY,WZ+.06)],'#7a4b2e');pf(c,[R(0,RY,0),R(0,RY,WZ),R(-.14,RY,WZ+.06),R(-.14,RY,-.03)],'#3a2f4c');frame(DY0,DY1,'L')}
 else{pf(c,[R(0,RY,RZ),R(0,0,RZ),R(-.25,-.25,RZ+.25),R(-.25,RY,RZ+.25)],'#5a4a6a');pf(c,[R(0,RY,0),R(0,RY,RZ),R(-.25,RY,RZ+.25),R(-.25,RY,-.05)],'#3a2f4c')}
 if(PB){for(const[a,e]of SEGB)pf(c,[R(a,0,BZ),R(e,0,BZ),R(e,-.14,BZ+.06),R(a,-.14,BZ+.06)],'#7a4b2e');for(const g of GCS)frame(g-.55,g+.55,'B')}
 else pf(c,[R(0,0,RZ),R(RX,0,RZ),R(RX,-.25,RZ+.25),R(PT?-.14:-.25,-.25,RZ+.25)],'#5a4a6a');
 if(!(PLANO&&!PLANO.edgeR))pf(c,[R(RX,0,0),R(RX,0,BZ),R(RX,-.25,BZ+.25),R(RX,-.25,-.05)],'#2e2540');
 // 6.86: Wohnung im Dampfer hat drei Bullaugen, in der Fahrwoche zieht draußen die Küste vorbei
 if(SHP){for(let z=.4;z<RZ&&!tap;z+=.4){ln(c,R(0,0,z),R(0,RY,z),'rgba(60,34,16,.22)',LW*.6);ln(c,R(0,0,z),R(RX,0,z),'rgba(60,34,16,.22)',LW*.6)}const mv=damRuns(b);for(const X of[1.6,3.1,7.2]){const ring=r=>Array.from({length:22},(_,k)=>R(X+Math.cos(k/11*Math.PI)*r,0,1.85+Math.sin(k/11*Math.PI)*r)),q=R(X,0,1.75);pf(c,ring(.52),'#c9a24a');const I=ring(.4);c.save();c.beginPath();I.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=mix('#bfe0f2','#1b2b52',n);c.fill();c.clip();const s=((X*2-(mv?t*.25:0))%4+4)%4;el(c,q[0]+(s-2)*u*.7,q[1]+2,u*.5,u*.2,mix('#6f9f6a','#1d3a3a',n),false);c.fillStyle=mix('#4f8cbc','#16264c',n);c.fillRect(q[0]-u,q[1]+Math.sin(t*1.1+X)*2,u*2,u);c.restore();pf(c,I,'rgba(255,255,255,.08)')}}
 else if(!PB&&RV!=='treppe'&&RV!=='treppe2'){const W0=1.5,W1=3.0,Z0=1.2,Z1=2.6;const sky=c.createLinearGradient(0,R(W0,0,Z1)[1],0,R(W0,0,Z0)[1]);sky.addColorStop(0,mix('#8fb6e0','#08102a',n));sky.addColorStop(1,mix('#e6eef7','#1b2b52',n));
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
 if((k==='house'||k==='work')&&it.vorhang)vwith(vpOf(it.vorhang,'vorhang'),()=>curtains(c,R,u,ITEM[it.vorhang].s,W0,W1,Z0,Z1,ITEM[it.vorhang].v));}
 if((PLANO?PLANO.door:!PT)&&RV!=='treppe2'){const D=EDY+.05;pf(c,[R(0,D,0),R(0,D+.9,0),R(0,D+.9,2.1),R(0,D,2.1)],'#8a5236');pf(c,[R(0,D+.15,.2),R(0,D+.75,.2),R(0,D+.75,.95),R(0,D+.15,.95)],'#7a4630');pf(c,[R(0,D+.15,1.15),R(0,D+.75,1.15),R(0,D+.75,1.9),R(0,D+.15,1.9)],'#7a4630');el(c,...R(0,D+.8,1.05),u*.06,u*.06,'#e8b84a',false)}
 const ob=[],L=[];const add=(k2,f)=>ob.push([k2,f]);
 const here=S.p.filter(p=>{const a=A.get(p.id);if(!a||a.path.length)return false;if(k==='house'){const multi=typeof aptCaps==='function'&&aptCaps(b).length>1;if(multi&&a.key==='h'+b.id&&p.home===b.id&&((p.apt||0)===1)!==(RV==='oben'))return false;return a.hide&&(a.key==='h'+b.id&&p.home===b.id||a.key==='v'+b.id)}return a.hide&&(a.key===(k==='work'?'w':'m')+b.id||a.key==='rat'+b.id||k==='meet'&&a.key==='w'+b.id||(k==='work'||k==='meet')&&a.key==='kj'+b.id||(b.type==='schule'&&a.key==='s')||(b.type==='kirche'&&a.key==='k'+b.id)||a.key==='sh'+b.id)||(b.type==='eislauf'&&a.key==='m'+b.id)});
 const asleep=hr<SUNT[SEA][0]-.5||hr>=22,inBed=k==='house'&&typeof homeAct==='function'?here.filter(p=>{if(p.home!==b.id)return false;const x=homeAct(p,g).a;return x==='sleep'||x==='sick'}):(asleep?here:[]),awake=here.filter(p=>!inBed.includes(p));let shown=here;
 if(PSEUDO.has(RV)){pseudoRoom(c,R,u,b,t,n,add,L);shown=[]}
 else if(b.type==='gasthaus'&&(RV==='gk1'||RV==='gk2')){innRoom(c,R,u,b,t,add,L,RV==='gk2'?1:0,hr);shown=[]}
 else if(TD&&RV!=='one'){talSub(c,R,u,b,t,add,L,RV,hr);shown=[]}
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
  // 6.40 (Finn: Leute liefen durch Möbel): Bedienung in Gasthaus und Hafenschenke geht von Tisch zu Tisch um die Tische herum statt auf einer Kurve quer durch
  if(srv&&(b.type==='gasthaus'||b.type==='hafenschenke')&&typeof roundWalk==='function'){const WP=GT.map(([gx,gy],i)=>[gx+(i%2?.9:-.9),gy+.9,4]);const w=roundWalk(j%2?WP.slice().reverse():WP,ROBST,t+j*9,.7);x=w.x;y=w.y;mv=w.mv;an=w.mv?null:'serve'}
  // 6.04: Im Gasthaus steht die erste Kraft hinter der Theke und geht dorthin, wo gerade ein Gast etwas holt
  if(b.type==='gasthaus'&&j===0&&typeof innKeeper==='function'){const k2=innKeeper(b,t,shown);x=k2[0];y=k2[1];mv=k2[2];an=mv?null:'serve'}
  const q=R(x,y,0),MV=mv,AN=an;RHIT.push({p,x:q[0],y:q[1]-u});add(x+y,()=>person(c,p,q[0],q[1],u/13,AN,t,MV,t*9,true))})}}
 // 6.37 (Finn): Kinder, die mit Vater oder Mutter zur Arbeit kommen (Schlüssel kj…), arbeiten in Gasthaus, Kirche, Tanzsaal usw. nicht mit:
 // Sie sitzen vorn rechts auf Hockern und spielen. In Werkstätten macht das schon der Zweig k==='work' weiter unten.
 if(k!=='work'&&k!=='house'){const KJ=shown.filter(p=>p.kid&&String((A.get(p.id)||{}).key||'').startsWith('kj'));if(KJ.length){shown=shown.filter(p=>!KJ.includes(p));KJ.slice(0,4).forEach((p,j)=>{const x=Math.max(.6,RX-.8-.6*j),y=RY-.75,q=R(x,y,0);
  add(x+y-.01,()=>box(c,R,x-.2,y-.2,x+.2,y+.2,0,.42,'#c08a5a','#a06a40','#7a4b2e'));RHIT.push({p,x:q[0],y:q[1]-u});add(x+y,()=>person(c,p,q[0],q[1],u/13,'sit',t,false,t*9,true))})}}
 ROBST=RFOBS.get(b.id+'|'+RV)||[];let wkI=0,custI=0,kjI=0;const SHN=k==="meet"?(b.type==="kirche"?48:30):14;const SEATS=b.type==='gasthaus'||b.type==='hafenschenke'?[...GT.flatMap(([x,y])=>[[x-.62,y+.12],[x+.62,y+.12],[x,y-.45],[x,y+.68]]),[1.95,1.2],[1.95,2.4],[1.95,3.6]]:b.type==='kirche'?[...Array(6)].flatMap((_,r)=>[0,1,2,3].flatMap(k=>[[1.15+k*.95,2.35+r*1.2],[6.95+k*.95,2.35+r*1.2]])):null;shown.slice(0,SHN).forEach((p,i)=>{let x,y,an=null;let ph=null,wmv=false,dk=null;const fq=fsp&&fsp.get(p.id)||(SEATS&&SEATS[i]?[SEATS[i][0],SEATS[i][1],b.type==='kirche'?'pew':(b.type==='gasthaus'||b.type==='hafenschenke')&&i<20?(b.type==='gasthaus'&&cardsAt(b,i,shown.length,g)?(i%4===3?'cardsb':'cards'):(i%4===3?'sitb':'sit')):'chat']:null);if(fq){x=fq[0];y=fq[1];an=fq[2]||null;if(/^(sitb|cardsb)/.test(an||''))ROCC.add(Math.round(x*10)+','+Math.round(y*10));if(an==='play'&&!p.kid)an='chat';if(an==='play')ph=fq[3]||'in';if(fq[3]==='stool'){const X=x,Y=y;add(X+Y-.02,()=>{const d='#7a4b2e';for(const[a,b2]of[[X-.13,Y+.13],[X+.13,Y+.13],[X+.13,Y-.13]])ln(c,R(a,b2,0),R(a,b2,.42),d,LW*1.6);box(c,R,X-.19,Y-.19,X+.19,Y+.19,.42,.5,'#a06a40','#a06a40',d)})}if(b.type==='gasthaus'&&i<20&&typeof innBar==='function'){const ib=innBar(p,t,[x,y]);if(ib){x=ib[0];y=ib[1];if(ib[2]){wmv=true;an=null}else an='chat'}}}else if(b.type==='eislauf'){const a=t*.5+i*1.3;x=3+Math.cos(a)*1.6;y=2.7+Math.sin(a)*1.3;an=SNO()?'skate':'chat'}else{const s=i<spots.length?spots[i]:[.9+((i-spots.length)%6)*.82,1.7+Math.floor((i-spots.length)/6)*.75+((i-spots.length)%2)*.2];x=Math.min(RX-.4,s[0]);y=Math.min(RY-.3,s[1]);
   an=b.type==='tanzsaal'?'dance':k==='work'&&DB(b).out?DB(b).out:'chat';if(k==='work'&&b.type!=='schule'){const ak=String((A.get(p.id)||{}).key||''),ST=typeof wstOf==='function'?wstOf(b):typeof WST!=='undefined'&&WST[b.type];
     if(ak.startsWith('kj')){x=Math.min(RX-.5,.8+.6*kjI);y=RY-.75;kjI++;an='sit';const X=x,Y=y;add(X+Y-.01,()=>box(c,R,X-.2,Y-.2,X+.2,Y+.2,0,.42,'#c08a5a','#a06a40','#7a4b2e'))}
     else if(ak.startsWith('sh')){const C=CUST[b.type]||[[2.2,4.2],[3.2,4.3],[4.2,4.2]],q=C[custI++%C.length];x=q[0];y=q[1];an='chat'}
     else if(ST){const w=stationWalk(wkI++,t,ST,p.id||i);x=w[0];y=w[1];dk=w[4]!=null?w[4]:null;if(w[2]){wmv=true;an=w[3]||null}else an=w[3];if(an==='milk'){an='sit';const X=x,Y=y;add(X+Y-.02,()=>{box(c,R,X-.13,Y-.13,X+.13,Y+.13,0,.32,'#a87a4e','#8a5a36','#6a4126')});add(X+Y+.05,()=>{const q=R(X+.28,Y-.12,0);cyl(c,q[0],q[1],u*.11,u*.2,'#c9ccd6','#9aa0ad');el(c,q[0],q[1]-u*.2,u*.08,u*.035,'#fbfdff',false)})}}
     else if(i<spots.length&&typeof workerWalk==='function'){const w=workerWalk(i,t,spots.slice(0,Math.max(2,Math.min(spots.length,shown.length+2))),p.id||i);if(w){x=Math.min(RX-.4,w[0]);y=Math.min(RY-.3,w[1]);if(w[2]){wmv=true;an=null}}}}}const FLP=an==='shovelL'||an==='peelL';if(FLP)an=an==='peelL'?'peel':'shovel';const q=R(x,y,0),WM=wmv;RHIT.push({p,x:q[0],y:q[1]-u});add(dk!=null?dk:x+y,()=>{PLAYHINT.v=ph;if(FLP){c.save();c.translate(q[0]*2,0);c.scale(-1,1)}try{person(c,p,q[0],q[1],u/13,an,t,WM,t*9,true)}finally{PLAYHINT.v=null;if(FLP)c.restore()}})});
 if(k==='work'&&typeof wandShopDraw==='function')wandShopDraw(c,R,u,b,t,add,custI);
 if(b.type==='gasthaus'&&RV==='one'&&typeof innEvening==='function')innEvening(c,R,u,b,t,add,hr,SEATS,Math.min(shown.length,SHN));
 if(k==='house'&&RV!=='kammer'&&RV!=='kueche'&&!PSEUDO.has(RV))petsRoom(c,R,u,b,t,add);
 roomSort(ob,b.id+'|'+RV+'|'+(PLANO?PLANO.ps||'p':''),b.id+'|'+RV);RINV=null;ROBST=[];
 if((k==='house'||k==='work')&&it.licht&&ITEM[it.licht]&&ITEM[it.licht].s==='H'&&!PSEUDO.has(RV)){const tp=b.pos&&b.pos.tisch||DEFPOS.tisch;vwith(vpOf(it.licht,'licht'),()=>chandelier(c,R,u,t,n,L,tp[0]+.2,tp[1]+.1))}
 else if(k==='house'&&it.licht&&ITEM[it.licht]&&KST[ITEM[it.licht].s]&&RV!=='kammer'&&RV!=='kueche'&&!PSEUDO.has(RV)){const tp=(b[IK()[1]]||{}).tisch||DEFPOS.tisch,x=ITEM[it.licht];vwith(vpOf(x.id,'licht'),()=>KST[x.s].lampe(c,R,u,t,n,L,tp[0]+.05,tp[1]+.1,x.v))}
 else if(!PSEUDO.has(RV)&&here.length&&n>.1&&!(k==='house'&&it.licht)){const lx=k==='house'?2.6:3,tp=R(lx,2.6,RZ),bp=R(lx,2.6,2.6);ln(c,tp,bp,OUT,LW);el(c,bp[0],bp[1]+u*.08,u*.09,u*.11,asleep&&k==='house'?'#c9c0a0':'#fff2b0');if(!(asleep&&k==='house'))L.push([bp[0],bp[1]+u*.1,110,1])}
 const outside=k==='work'&&DB(b).out&&hr>=7&&hr<17.5?workers(b).filter(p=>{const a=A.get(p.id);return a&&!a.hide&&a.key==='w'+b.id&&!a.path.length&&worksOn(p,Math.floor(g/24)%7,CARE)}).length:0;
 const lamps=L.length;if(PLANO){PLANO.L.push(...L);PLANO.n=n}else{c.fillStyle=`rgba(20,20,60,${.42*n})`;c.fillRect(0,0,w,h)}
 if(!PLANO&&(n>.05||lamps)){c.globalCompositeOperation='lighter';for(const[x,y,r,s,col]of L){const cc=col?hex(col):[255,180,100];const gr=c.createRadialGradient(x,y,0,x,y,r*u/30);gr.addColorStop(0,`rgba(${cc},${.35*s})`);gr.addColorStop(1,`rgba(${cc},0)`);c.fillStyle=gr;c.fillRect(x-r*u/30,y-r*u/30,r*u/15,r*u/15)}c.globalCompositeOperation='source-over'}
 if(asleep&&k==='house'&&here.length&&(RV==='one'||RV==='kammer'||RV==='oben')){c.font=`600 ${u*.4}px Fredoka`;c.fillStyle='rgba(255,255,255,.8)';for(const hb of BHIT){if(!hb.sleep)continue;const f=(t*.4+hb.x*.01)%1;c.globalAlpha=1-f;c.fillText('z',hb.x+u*.3+f*u*.4,hb.y-u*.6-f*u*.8);c.fillText('Z',hb.x+u*.55+f*u*.5,hb.y-u*.9-f*u);c.globalAlpha=1}}
 c.font=`500 ${Math.max(RPANELS?10:13,Math.min(16,u0*.36))}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(255,255,255,.8)';const MP=PLANO?R(RX/2,RY*.62,0):[w/2,h-12];
 // 6.53: im Grundriss erst nach allen Räumen zeichnen (sonst verdecken Wände den Text); Haus/Gewerbe-Hinweis unten mittig wie in Einzelräumen
 const FT=(s,x,y,bot)=>{if(PLANO&&bot){x=w/2;y=h-12}if(!RTXT){c.fillText(s,x,y);return}const f=c.font,fn=()=>{c.save();c.font=f;c.textAlign='center';c.fillStyle='rgba(255,255,255,.8)';const tw=c.measureText(s).width;c.fillText(s,x,y);c.restore();if(RLABR)RLABR.push([x-tw/2,y-12,tw,16])};fn.pri=1;RTXT.push(fn)};
 if(outside)FT(LANG==='en'?`${outside} working outside the building right now`:`${outside} ${outside===1?'arbeitet':'arbeiten'} gerade draußen vor dem Gebäude`,MP[0],MP[1],1);
 else if(isCare(b)&&CARESH>=0){if(!CARESH)FT(tr(RV==='kueche'?(hr>=10.5&&hr<12.3&&gNow()/24%7<5?'Das Mittagessen kocht':'Gerade wird nicht gekocht'):'Gerade niemand im Raum'),MP[0],MP[1]);CARESH=-1}
 else if(!(isCare(b)&&PLANO)&&!(TD&&RV!=='one')&&!(RV==='gk1'||RV==='gk2')&&b.type!=='rathaus'&&!(b.type==='gasthaus'&&typeof innStube==='function'&&innStube(b,g).length)&&!(k==='work'&&typeof wandState==='function'&&(S.wand||[]).some(w=>{const q=wandState(w,g);return q&&q.in==='shop'&&q.b===b}))&&(!PLANO||k!=='house'||RV===RACT)&&(!here.length||(k==='house'&&RV==='kammer'&&!asleep)))FT(tr(k==='house'?(here.length?'Gerade niemand im Zimmer':'Gerade niemand zu Hause'):k==='work'?'Gerade niemand bei der Arbeit':'Gerade ist hier niemand'),MP[0],MP[1],!here.length);
 c.textAlign='left';LW=oLW}
