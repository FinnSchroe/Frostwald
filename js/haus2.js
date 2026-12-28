const GCAT={};for(const[t,s]of Object.entries(GCAT_RAW))GCAT[t]=s.split(';').map((g,si)=>g.split('|').map((e,k)=>{const[n,pp]=e.split('='),[pr,par]=pp.split(':');return{id:t+'.'+si+'.'+k,sl:GSL[si][0],n,pr,par:par||'',k}}));
const gItem=id=>{if(!id)return null;const[t,si,k]=id.split('.');return GCAT[t]&&GCAT[t][+si]&&GCAT[t][+si][+k]||null};
const gPrice=x=>Math.round(GSLP[x.sl]*(1+.25*x.k)*priceI());
const gIsWall=x=>x.sl==='WR'||x.sl==='WL';
// Vorschläge, wo ein neues Stück zuerst steht (danach frei verschiebbar). Wand: [x,0] rechte Wand, [0,y] linke Wand.
const GSPOT0={WR:[4.0,2.7],WL:[1.25,2.75],F1:[5.45,4.45],F2:[5.5,3.15]};
const GSPOT={baecker:{WR:[5.45,2.35],WL:[.45,2.75],F1:[2.2,4.6],F2:[5.55,1.7]},imker:{WR:[5.0,2.0]},muehle:{WR:[.7,2.0]},kraemer:{WR:[.8,2.0]},apotheke:{WR:[.8,2.0]},zeitung:{WR:[.8,2.0]},toepfer:{WR:[.8,2.0]},raeucherei:{WR:[.75,2.8],F2:[5.5,4.0],F1:[4.4,4.55]},jaeger:{WR:[.8,2.0],WL:[2.9,1.95]},
 pfarrhaus:{WR:[5.0,2.75],F1:[5.45,1.6],F2:[5.5,2.5]},post:{WR:[4.6,2.7]},kontor:{WR:[4.6,2.7]},holzf:{WR:[.8,2.0],F2:[5.5,2.95]},hof:{WR:[7.35,2.0]},fischer:{WR:[5.45,2.0],F2:[5.5,2.95]},arzt:{F1:[5.5,3.4],F2:[2.6,4.65]}};
const gSpot=(b,sl)=>(GSPOT[b.type]&&GSPOT[b.type][sl])||GSPOT0[sl];
const GZ={zunft:2.45,uhr:2.6,kalender:2.15,bild:2.2,kranz:2.25,glocke:2.35,hufeisen:2.35,geweih:2.3,ring:2.2,anker:2.25,regal:2.05,sieb:2.2,brett:2.05,teller:2.25,spiegel:2.15,urkunde:2.2,karte:2.2,sehtafel:2.05,zeitung:2.2};
const gZ=x=>GZ[x.pr]||2.2;
let GPREV=null,GHIT=[],GDRAG=null;
const gOwn=b=>b.wf||{};
function gCount(b){return Object.keys(gOwn(b)).filter(id=>gItem(id)).length}
function gAuto(b,x){const W=gOwn(b),occ=Object.entries(W).filter(([id])=>{const y=gItem(id);return y&&gIsWall(y)===gIsWall(x)}).map(e=>e[1]);
 const C=b.type==='baecker'?(gIsWall(x)?[[gSpot(b,'WR')[0],0],[0,gSpot(b,'WL')[0]],[3.5,0]]:[gSpot(b,'F1'),gSpot(b,'F2'),[5.6,4.6],[5.6,3.0]]):gIsWall(x)?[[gSpot(b,'WR')[0],0],[0,gSpot(b,'WL')[0]],[4.9,0],[0,1.9],[.8,0],[0,.7],[5.4,0],[3.6,0]]:[gSpot(b,'F1'),gSpot(b,'F2'),[4.4,4.6],[2.6,4.65],[5.4,1.7],[1.4,4.7],[3.4,4.7]];
 for(const c of C)if(!occ.some(o=>Math.hypot(o[0]-c[0],o[1]-c[1])<.8))return[...c];return[...C[0]]}
function gWall(c,R,u,side,pos,z,fn){const o=side==='R'?R(pos,.02,z):R(.02,pos,z),a=side==='R'?R(pos+1,.02,z):R(.02,pos-1,z),v=side==='R'?R(pos,.02,z+1):R(.02,pos,z+1);
 c.save();c.translate(o[0],o[1]);c.transform(a[0]-o[0],a[1]-o[1],o[0]-v[0],o[1]-v[1],0,0);const lw=LW/Math.hypot(a[0]-o[0],a[1]-o[1]);c.lineJoin='round';c.lineCap='round';fn(c,lw);c.restore()}
const gR=(c,x,y,w,h,f,lw)=>{c.beginPath();c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
const gE=(c,x,y,rx,ry,f,lw,st)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=st||OUT;c.lineWidth=lw;c.stroke()}};
const gL=(c,pts,col,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=lw;c.stroke()};
const gP=(c,pts,f,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
function gEmblem(c,k,lw,s){c.save();c.scale(s,s);const L1=lw/s;switch(k){
 case'aehre':gL(c,[[0,.3],[0,-.3]],'#a8784e',L1*1.4);for(let i=0;i<4;i++){gE(c,-.07,-.22+i*.12,.06,.035,'#e0b040',L1*.6);gE(c,.07,-.16+i*.12,.06,.035,'#e0b040',L1*.6)}break;
 case'schaf':gE(c,0,0,.25,.16,'#f6f0e6',L1);gE(c,.24,-.05,.08,.07,'#3a3640',L1*.6);gL(c,[[-.12,.15],[-.12,.27]],OUT,L1);gL(c,[[.1,.15],[.1,.27]],OUT,L1);break;
 case'axt':gL(c,[[-.2,.25],[.18,-.2]],'#a8784e',L1*2);gP(c,[[.06,-.28],[.28,-.1],[.2,-.02],[.06,-.14]],'#9aa0ad',L1);break;
 case'fisch':gE(c,-.04,0,.22,.1,'#9aa8b8',L1);gP(c,[[.16,0],[.3,-.1],[.3,.1]],'#9aa8b8',L1);gE(c,-.16,-.02,.02,.02,OUT);break;
 case'biene':gE(c,0,0,.2,.13,'#e3a32b',L1);for(const x of[-.06,.06])gL(c,[[x,-.12],[x,.12]],'#3a3040',L1*1.4);gE(c,-.04,-.16,.1,.06,'rgba(230,240,255,.9)',L1*.6);gE(c,.08,-.16,.1,.06,'rgba(230,240,255,.9)',L1*.6);break;
 case'rad':gE(c,0,0,.25,.25,null,L1*1.6);for(let i=0;i<6;i++){const a=i*Math.PI/3;gL(c,[[0,0],[Math.cos(a)*.25,Math.sin(a)*.25]],OUT,L1)}break;
 case'saege':gE(c,0,0,.22,.22,'#c9ccd6',L1);for(let i=0;i<12;i++){const a=i*Math.PI/6;gP(c,[[Math.cos(a)*.22,Math.sin(a)*.22],[Math.cos(a+.2)*.3,Math.sin(a+.2)*.3],[Math.cos(a+.45)*.22,Math.sin(a+.45)*.22]],'#c9ccd6',L1*.5)}gE(c,0,0,.05,.05,'#5a5662');break;
 case'brot':gE(c,0,0,.26,.14,'#c98a4a',L1);for(const x of[-.1,0,.1])gL(c,[[x-.04,-.08],[x+.04,.06]],'#8a5a2a',L1);break;
 case'tanne':gP(c,[[0,-.3],[.22,.18],[-.22,.18]],'#3e6a3a',L1);gR(c,-.04,.18,.08,.1,'#7a4b2e',L1);break;
 case'hammer':gL(c,[[-.18,.26],[.12,-.12]],'#a8784e',L1*2);gP(c,[[.02,-.26],[.28,-.02],[.2,.06],[-.06,-.18]],'#5a5662',L1);break;
 case'krug':gP(c,[[-.14,-.2],[.12,-.2],[.15,.22],[-.17,.22]],'#c9a84a',L1);gL(c,[[.13,-.12],[.26,-.08],[.24,.1],[.14,.12]],OUT,L1*1.4);gE(c,-.01,-.2,.13,.04,'#fbfdff',L1*.6);break;
 case'hufeisen':c.beginPath();c.arc(0,0,.2,Math.PI*.15,Math.PI*.85,true);c.strokeStyle='#5a5662';c.lineWidth=L1*2.2;c.stroke();break;
 case'waage':gL(c,[[0,-.25],[0,.2]],OUT,L1*1.4);gL(c,[[-.25,-.18],[.25,-.18]],OUT,L1*1.4);gE(c,-.22,.0,.1,.04,'#c98f2b',L1*.6);gE(c,.22,.0,.1,.04,'#c98f2b',L1*.6);gL(c,[[-.25,-.18],[-.22,0]],OUT,L1*.6);gL(c,[[.25,-.18],[.22,0]],OUT,L1*.6);gR(c,-.1,.2,.2,.05,'#5a5662',L1*.6);break;
 case'schiffchen':gP(c,[[-.3,0],[-.1,-.08],[.1,-.08],[.3,0],[.1,.08],[-.1,.08]],'#a8784e',L1);gE(c,0,0,.07,.03,'#b8433a',L1*.6);break;
 case'posthorn':c.beginPath();c.arc(-.02,0,.16,0,Math.PI*2);c.strokeStyle='#e0b040';c.lineWidth=L1*1.6;c.stroke();gP(c,[[.14,-.02],[.3,-.12],[.3,.08]],'#e0b040',L1);break;
 case'moerser':gP(c,[[-.2,-.05],[.2,-.05],[.12,.2],[-.12,.2]],'#e8e0d0',L1);gL(c,[[.02,-.02],[.18,-.28]],'#a8784e',L1*2);break;
 case'feder':gP(c,[[-.2,.25],[.05,-.05],[.22,-.28],[.12,0]],'#f6f0e6',L1);gL(c,[[-.2,.25],[.15,-.15]],OUT,L1*.6);break}
 c.restore()}
function gPicture(c,k,lw){const W=.36,H=.27;gR(c,-W-.06,-H-.06,2*W+.12,2*H+.12,'#8a5a36',lw);
 const sky=k==='see'||k==='boot'?'#b8d4ee':'#cfe0f2';gR(c,-W,-H,2*W,2*H,sky,lw*.6);c.save();c.beginPath();c.rect(-W,-H,2*W,2*H);c.clip();
 if(k==='land'){gP(c,[[-W,.05],[0,-.05],[W,.08],[W,H],[-W,H]],'#e0c060');for(let i=0;i<6;i++)gL(c,[[-W+i*.14,H],[-W+.1+i*.14,.04]],'rgba(150,110,40,.5)',lw*.6);gE(c,.22,-.15,.06,.06,'#ffd56a')}
 else if(k==='see'||k==='boot'){gP(c,[[-W,-.05],[-.1,-.16],[.12,-.06],[W,-.12],[W,.02],[-W,.02]],'#8fb08a');gR(c,-W,.02,2*W,H,'#4a7ab0');if(k==='boot'){gP(c,[[-.16,.08],[.16,.08],[.1,.16],[-.1,.16]],'#7a4b2e',lw*.6);gL(c,[[0,.08],[0,-.18]],OUT,lw*.6);gP(c,[[.01,-.18],[.14,.04],[.01,.04]],'#f6f0e6',lw*.5)}}
 else if(k==='wald'){gR(c,-W,.08,2*W,H,'#e8eef6');for(let i=0;i<5;i++){const x=-W+.08+i*.16,h=.2+(i%2)*.08;gP(c,[[x,.12-h],[x+.08,.12],[x-.08,.12]],'#3e6a3a')}}
 else if(k==='blume'){gR(c,-W,.0,2*W,H,'#7aa85a');for(let i=0;i<9;i++)gE(c,-W+.06+i*.08,.05+(i%3)*.06,.03,.03,['#e05a6a','#f0d040','#fbfdff','#a070c0'][i%4])}
 else if(k==='berg'){gP(c,[[-W,.15],[-.15,-.15],[0,.02],[.18,-.2],[W,.1],[W,H],[-W,H]],'#8a90a0');gP(c,[[-.2,-.1],[-.15,-.15],[-.1,-.1]],'#fbfdff');gP(c,[[.13,-.14],[.18,-.2],[.23,-.14]],'#fbfdff');gR(c,-W,.12,2*W,H,'#8fb08a')}
 else if(k==='tier'){gR(c,-W,.02,2*W,H,'#8fb08a');for(const[x,y]of[[-.15,.1],[.05,.14],[.2,.08]]){gE(c,x,y,.08,.05,'#f6f0e6',lw*.5);gE(c,x+.08,y-.02,.03,.03,'#3a3640')}}
 else if(k==='kirche'){gR(c,-W,.08,2*W,H,'#e8eef6');gR(c,-.12,-.05,.24,.15,'#f2ead8',lw*.5);gP(c,[[-.15,-.05],[0,-.14],[.15,-.05]],'#8a3a2e',lw*.5);gR(c,.1,-.2,.07,.27,'#f2ead8',lw*.5);gP(c,[[.09,-.2],[.135,-.3],[.18,-.2]],'#8a3a2e',lw*.5)}
 else if(k==='dorf'){gR(c,-W,.08,2*W,H,'#e8eef6');for(const[x,col]of[[-.22,'#b8433a'],[0,'#c9a46a'],[.2,'#8a3a2e']]){gR(c,x-.08,-.02,.16,.12,'#f2ead8',lw*.4);gP(c,[[x-.1,-.02],[x,-.1],[x+.1,-.02]],col,lw*.4)}}
 c.restore()}
function gDrawWall(c,R,u,b,x,side,pos,z){gWall(c,R,u,side,pos,z,(c,lw)=>{const p=x.pr,q=x.par;
 if(p==='bild')gPicture(c,q,lw);
 else if(p==='zunft'){gL(c,[[-.25,-.42],[-.25,-.3]],OUT,lw);gL(c,[[.25,-.42],[.25,-.3]],OUT,lw);gP(c,[[-.32,-.3],[.32,-.3],[.32,.15],[0,.36],[-.32,.15]],'#f2ead8',lw);gP(c,[[-.27,-.25],[.27,-.25],[.27,.12],[0,.3],[-.27,.12]],null,lw*.5);gEmblem(c,q,lw,.85)}
 else if(p==='kalender'){gR(c,-.2,-.3,.4,.55,'#fbfdff',lw);gR(c,-.2,-.3,.4,.12,'#b8433a',lw*.6);for(let r=0;r<4;r++)for(let k=0;k<5;k++)gR(c,-.16+k*.065,-.12+r*.08,.04,.05,'#c9ccd6')}
 else if(p==='uhr'){gE(c,0,0,.24,.24,'#8a5a36',lw);gE(c,0,0,.19,.19,'#fbfdff',lw*.6);for(let i=0;i<12;i++){const a=i*Math.PI/6;gL(c,[[Math.cos(a)*.15,Math.sin(a)*.15],[Math.cos(a)*.17,Math.sin(a)*.17]],OUT,lw*.5)}const hr=gNow()%12,mn=(gNow()%1)*60;const ha=hr/12*6.283-Math.PI/2,ma=mn/60*6.283-Math.PI/2;gL(c,[[0,0],[Math.cos(ha)*.09,Math.sin(ha)*.09]],OUT,lw*1.2);gL(c,[[0,0],[Math.cos(ma)*.14,Math.sin(ma)*.14]],OUT,lw*.8)}
 else if(p==='kranz'){c.beginPath();c.arc(0,0,.2,0,6.283);c.strokeStyle=OUT;c.lineWidth=lw*3.6;c.stroke();c.strokeStyle=q==='aehre'?'#d8b048':'#3e6a3a';c.lineWidth=lw*2.4;c.stroke();for(let i=0;i<10;i++){const a=i*.628;gE(c,Math.cos(a)*.2,Math.sin(a)*.2,.03,.03,q==='aehre'?'#b8843a':'#5a8a4a')}gP(c,[[0,.18],[-.1,.32],[-.03,.3],[0,.2],[.03,.3],[.1,.32]],'#b8433a',lw*.6)}
 else if(p==='glocke'){gL(c,[[0,-.35],[0,-.22]],OUT,lw*1.2);gP(c,[[-.1,-.22],[.1,-.22],[.16,.08],[-.16,.08]],'#c9a84a',lw);gE(c,0,.1,.04,.04,'#5a5662',lw*.5)}
 else if(p==='hufeisen'){c.beginPath();c.arc(0,0,.18,Math.PI*.15,Math.PI*.85,true);c.strokeStyle=OUT;c.lineWidth=lw*3;c.stroke();c.strokeStyle='#8a8e9a';c.lineWidth=lw*1.9;c.stroke()}
 else if(p==='geweih'){gP(c,[[-.14,0],[.14,0],[.11,.24],[-.11,.24]],'#7a4b2e',lw);c.strokeStyle='#e8dcc0';c.lineWidth=lw*1.8;for(const s of[-1,1]){c.beginPath();c.moveTo(s*.06,0);c.quadraticCurveTo(s*.3,-.15,s*.26,-.45);c.moveTo(s*.2,-.15);c.lineTo(s*.35,-.2);c.moveTo(s*.25,-.32);c.lineTo(s*.37,-.38);c.stroke()}}
 else if(p==='ring'){c.beginPath();c.arc(0,0,.2,0,6.283);c.strokeStyle=OUT;c.lineWidth=lw*4;c.stroke();for(let i=0;i<8;i++){c.beginPath();c.arc(0,0,.2,i*.785,(i+1)*.785);c.strokeStyle=i%2?'#fbfdff':'#c4442e';c.lineWidth=lw*2.8;c.stroke()}}
 else if(p==='anker'){c.strokeStyle=OUT;c.lineWidth=lw*2.2;const d=()=>{c.beginPath();c.moveTo(0,-.3);c.lineTo(0,.25);c.moveTo(-.14,-.18);c.lineTo(.14,-.18);c.moveTo(-.22,.08);c.quadraticCurveTo(-.18,.3,0,.27);c.quadraticCurveTo(.18,.3,.22,.08);c.stroke()};d();c.strokeStyle='#5a5662';c.lineWidth=lw*1.3;d();gE(c,0,-.34,.05,.05,null,lw*1.4)}
 else if(p==='regal'){gR(c,-.42,.12,.84,.06,'#8a5a36',lw);gL(c,[[-.35,.18],[-.35,.3]],OUT,lw);gL(c,[[.35,.18],[.35,.3]],OUT,lw);const col={honig:['#e3a32b'],dosen:['#b8433a','#3f6596','#c98f2b'],kruege:['#c9a84a','#8a8e9a'],garn:['#b8433a','#3f6596','#c98f2b','#3e7a52'],kraeuter:['#e8e0d0']}[q]||['#c98f2b'];
  for(let i=0;i<5;i++){const x0=-.32+i*.16,cl=col[i%col.length];if(q==='garn')gE(c,x0,.04,.06,.08,cl,lw*.6);else if(q==='kraeuter'){gR(c,x0-.05,-.02,.1,.14,cl,lw*.6);gE(c,x0,-.06,.06,.05,'#5a8a3a',lw*.4)}else{gR(c,x0-.05,-.06,.1,.18,cl,lw*.6);gR(c,x0-.05,-.08,.1,.03,q==='honig'?'#f2ead8':'#5a5662',lw*.4)}}}
 else if(p==='sieb'){gE(c,0,0,.24,.24,'#c9a46a',lw);gE(c,0,0,.19,.19,'#e8e0d0',lw*.6);for(let i=-3;i<=3;i++){gL(c,[[i*.05,-.18],[i*.05,.18]],'rgba(80,60,40,.4)',lw*.4);gL(c,[[-.18,i*.05],[.18,i*.05]],'rgba(80,60,40,.4)',lw*.4)}}
 else if(p==='brett'){gR(c,-.4,-.25,.8,.5,'#a8784e',lw);for(let i=0;i<4;i++){const x0=-.28+i*.19;gL(c,[[x0,-.18],[x0,.12]],'#7a4b2e',lw*1.6);[()=>gR(c,x0-.06,.08,.12,.07,'#5a5662',lw*.5),()=>gP(c,[[x0,.06],[x0+.07,.14],[x0-.07,.14]],'#9aa0ad',lw*.5),()=>gE(c,x0,.12,.05,.05,'#5a5662',lw*.5),()=>gR(c,x0-.02,.05,.04,.12,'#9aa0ad',lw*.5)][i]()}}
 else if(p==='teller'){for(let i=0;i<3;i++){const x0=-.3+i*.3;gE(c,x0,0,.13,.13,'#fbfdff',lw);gE(c,x0,0,.08,.08,null,lw*.4);gE(c,x0,0,.04,.04,['#3f6596','#b8433a','#3e7a52'][i])}}
 else if(p==='spiegel'){gE(c,0,0,.2,.28,'#c9a84a',lw);gE(c,0,0,.16,.24,'#d6e6f2',lw*.5);gL(c,[[-.06,-.12],[.04,-.18]],'rgba(255,255,255,.9)',lw*1.4)}
 else if(p==='urkunde'){gR(c,-.26,-.32,.52,.64,'#5a3424',lw);gR(c,-.21,-.27,.42,.54,'#f6f0dc',lw*.5);for(let i=0;i<5;i++)gL(c,[[-.15,-.16+i*.07],[.15,-.16+i*.07]],'#8a8494',lw*.6);gE(c,.1,.17,.05,.05,'#b8433a',lw*.5)}
 else if(p==='karte'){gR(c,-.42,-.3,.84,.6,q==='plan'?'#dfe8f4':'#efe2c0',lw);if(q==='plan'){for(let i=-3;i<=3;i++)gL(c,[[i*.12,-.28],[i*.12,.28]],'rgba(60,90,150,.25)',lw*.4);gR(c,-.25,-.15,.3,.25,null,lw*.6);gL(c,[[-.25,-.15],[-.1,-.25],[.05,-.15]],OUT,lw*.6);gP(c,[[-.2,.18],[.2,.18],[.3,.06],[-.3,.06]],null,lw*.5)}else{gL(c,[[-.42,-.05],[-.2,.02],[0,-.1],[.2,.05],[.42,0]],'#4a7ab0',lw*2);gP(c,[[-.3,-.25],[-.1,-.2],[-.15,-.1],[-.35,-.15]],'#9ab07a',lw*.4);gP(c,[[.1,.1],[.3,.12],[.28,.25],[.05,.22]],'#9ab07a',lw*.4);gE(c,.2,-.15,.03,.03,'#b8433a')}}
 else if(p==='sehtafel'){gR(c,-.2,-.38,.4,.76,'#fbfdff',lw);[.1,.08,.06,.045,.035,.025].forEach((s,i)=>{const y=-.28+i*.11;for(let k=0;k<i+1;k++){const x0=-(i*s*1.4)/2+k*s*1.4;gR(c,x0-s/2,y,s,s,OUT)}})}
 else if(p==='zeitung'){gR(c,-.28,-.36,.56,.72,'#5a3424',lw);gR(c,-.23,-.31,.46,.62,'#f6f0e6',lw*.5);gR(c,-.18,-.26,.36,.07,'#2b2238');gR(c,-.18,-.14,.16,.14,'#c9ccd6');for(let i=0;i<7;i++)gL(c,[[.02,-.13+i*.03],[.18,-.13+i*.03]],'#8a8494',lw*.5);for(let i=0;i<5;i++)gL(c,[[-.18,.06+i*.04],[.18,.06+i*.04]],'#8a8494',lw*.5)}
})}
const GKORB={kartoffel:['#c9a46a'],heu:['#d8c070'],wolle:['#f6f0e6'],holz:['#a0703e','#8a5a36'],fisch:['#9aa8b8'],honig:['#e3a32b'],korn:['#e0b040'],brot:['#c98a4a'],kohle:['#2b2238'],apfel:['#c8402e','#d86a3a'],eier:['#f6f0dc'],garn:['#b8433a','#3f6596','#c98f2b','#3e7a52'],kraeuter:['#5a8a3a','#7aa85a'],briefe:['#fbfdff','#e8dcc0'],zeitung:['#f2ead8'],waesche:['#fbfdff'],lumpen:['#b8433a','#3f6596','#e8dcc0','#8a8494'],spaene:['#e0b57c']};
function gDrawFloor(c,R,u,b,x,X,Y,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),p=x.pr,q=x.par,P=R(X,Y,0);
 if(p==='korb'){const cl=GKORB[q]||['#c9a46a'];cyl(c,P[0],P[1],u*.32,u*.3,'#b08050','#8a6038');for(let i=0;i<7;i++){const a=i*.9,rr=i?u*.15:0;el(c,P[0]+Math.cos(a)*rr,P[1]-u*.34+Math.sin(a)*rr*.5,u*.09,u*.06,cl[i%cl.length],true)}c.strokeStyle='#8a6038';c.lineWidth=LW*1.4;c.beginPath();c.ellipse(P[0],P[1]-u*.32,u*.32,u*.45,0,Math.PI,0);c.stroke()}
 else if(p==='kiste'){B(X-.32,Y-.26,X+.32,Y+.26,0,.48,q==='zu'?'#c9a46a':'#8a6038','#b08050','#9a6a40');ln(c,R(X-.32,Y+.26,.24),R(X+.32,Y+.26,.24),'rgba(0,0,0,.25)',LW*.6);if(q!=='zu'){const col={korn:'#e0b040',werkzeug:'#8a8e9a',netz:'#6a6a7a',wachs:'#f2d47a',mehl:'#f6f0e6',ton:'#b45a42',papier:'#fbfdff'}[q]||'#c9a46a';const t=R(X,Y,.48);el(c,t[0],t[1],u*.3,u*.14,col,false);if(q==='werkzeug'){ln(c,R(X-.2,Y,.5),R(X+.15,Y-.1,.62),'#a8784e',LW*1.6);ln(c,R(X-.1,Y+.1,.5),R(X+.2,Y,.6),'#5a5662',LW*1.6)}}else{ln(c,R(X-.32,Y+.26,0),R(X+.32,Y+.26,.48),'rgba(0,0,0,.25)',LW*.6)}}
 else if(p==='sack'){const col={mehl:'#f2ead8',wolle:'#f6f0e6',kohle:'#4a4652',kartoffel:'#c9b083',hopfen:'#9ab07a',post:'#6a7a9a',spaene:'#e0c89a'}[q]||'#d8c49a';c.fillStyle=col;c.beginPath();c.moveTo(P[0]-u*.28,P[1]);c.quadraticCurveTo(P[0]-u*.36,P[1]-u*.5,P[0]-u*.12,P[1]-u*.72);c.lineTo(P[0]+u*.12,P[1]-u*.72);c.quadraticCurveTo(P[0]+u*.36,P[1]-u*.5,P[0]+u*.28,P[1]);c.quadraticCurveTo(P[0],P[1]+u*.12,P[0]-u*.28,P[1]);c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[P[0]-u*.12,P[1]-u*.66],[P[0]+u*.12,P[1]-u*.66],OUT,LW);if(q==='post'){el(c,P[0],P[1]-u*.3,u*.08,u*.06,'#e0b040')}}
 else if(p==='hocker'){B(X-.22,Y-.22,X+.22,Y+.22,.48,.56,'#b07a4e','#9a6a40','#7a4b2e');for(const[a,b2]of[[-.17,.17],[.17,.17],[.17,-.17]])ln(c,R(X+a,Y+b2,0),R(X+a,Y+b2,.48),OUT,LW*1.8)}
 else if(p==='kanne'){cyl(c,P[0],P[1],u*.2,u*.55,'#c9ccd6','#e8ecf2');const t=[P[0],P[1]-u*.55];cyl(c,t[0],t[1],u*.11,u*.15,'#b6bac6','#8a8e9a')}
 else if(p==='eimer'){cyl(c,P[0],P[1],u*.2,u*.32,q==='kalk'?'#c9ccd6':'#a8784e',q==='kalk'?'#fbfdff':'#6a9ad0');c.strokeStyle=OUT;c.lineWidth=LW;c.beginPath();c.ellipse(P[0],P[1]-u*.32,u*.2,u*.32,0,Math.PI,0);c.stroke()}
 else if(p==='ballen'){B(X-.4,Y-.25,X+.4,Y+.25,0,.45,'#e0c860','#d8b848','#b89838');for(const z of[.15,.3])ln(c,R(X-.4,Y+.25,z),R(X+.4,Y+.25,z),'rgba(120,90,20,.5)',LW*.6)}
 else if(p==='ofen'){cyl(c,P[0],P[1],u*.28,u*.75,'#3a3640','#4a4652');const f=[P[0]-u*.05,P[1]-u*.25];el(c,f[0],f[1],u*.1,u*.08,'#ff9a3a',false);L.push([f[0],f[1],50,.7,'#ff9a50']);ln(c,[P[0],P[1]-u*.75],R(X,Y,RZ),OUT,LW*3.2);ln(c,[P[0],P[1]-u*.75],R(X,Y,RZ),'#4a4652',LW*2)}
 else if(p==='blume'){cyl(c,P[0],P[1],u*.17,u*.28,q==='tanne'?'#b45a42':'#c87a4a','#6a4126');const top=[P[0],P[1]-u*.3];if(q==='tanne'){for(let i=0;i<5;i++){const a=-1.2+i*.6;ln(c,top,[top[0]+Math.sin(a)*u*.35,top[1]-Math.cos(a)*u*.4],'#3e6a3a',LW*2.4)}}else{for(let i=0;i<5;i++){const a=-1+i*.5,e=[top[0]+Math.sin(a)*u*.25,top[1]-Math.cos(a)*u*.35];ln(c,top,e,'#4a7a3a',LW*1.2);el(c,e[0],e[1],u*.07,u*.07,{rot:'#d8404a',gelb:'#f0c830',weiss:'#fbfdff'}[q]||'#d8404a')}}}
 else if(p==='pflanze'){cyl(c,P[0],P[1],u*.2,u*.32,'#c87a4a','#6a4126');const top=[P[0],P[1]-u*.32];ln(c,top,[top[0],top[1]-u*.6],'#5a4a2a',LW*1.4);for(let i=0;i<6;i++){const a=-1.3+i*.52;el(c,top[0]+Math.sin(a)*u*.22,top[1]-u*.4-Math.cos(a)*u*.25,u*.14,u*.08,'#3e7a3a')}}
 else if(p==='staender'||p==='schirm'){if(p==='schirm'){cyl(c,P[0],P[1],u*.16,u*.5,'#5a5662','#3a3640');for(const[a,col]of[[-.06,'#2b2238'],[.07,'#7a2420']])ln(c,[P[0]+a*u,P[1]-u*.45],[P[0]+a*u*1.6,P[1]-u*1.05],col,LW*2.2);el(c,P[0]+.11*u,P[1]-u*1.08,u*.05,u*.05,'#a8784e')}else{ln(c,P,[P[0],P[1]-u*1.7],OUT,LW*2.4);ln(c,P,[P[0],P[1]-u*1.7],'#7a4b2e',LW*1.4);for(const s of[-1,1])ln(c,P,[P[0]+s*u*.22,P[1]+u*.08],'#7a4b2e',LW*1.6);c.fillStyle='#e0b040';c.beginPath();c.moveTo(P[0]-u*.05,P[1]-u*1.6);c.lineTo(P[0]+u*.25,P[1]-u*1.45);c.lineTo(P[0]+u*.22,P[1]-u*.8);c.lineTo(P[0]-u*.12,P[1]-u*.85);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}}
 else if(p==='fass'){cyl(c,P[0],P[1],u*.3,u*.62,q==='teer'?'#4a4652':'#9a6a40',q==='teer'?'#2b2238':'#8a5a36');for(const z of[.16,.46])c.strokeStyle=OUT,c.lineWidth=LW*.8,c.beginPath(),c.ellipse(P[0],P[1]-u*z,u*.3,u*.15,0,0,Math.PI),c.stroke()}
 else if(p==='besen'){ln(c,[P[0]+u*.05,P[1]-u*.1],[P[0]+u*.3,P[1]-u*1.5],OUT,LW*2.2);ln(c,[P[0]+u*.05,P[1]-u*.1],[P[0]+u*.3,P[1]-u*1.5],'#a8784e',LW*1.3);c.fillStyle='#d8b060';c.beginPath();c.moveTo(P[0]-u*.14,P[1]);c.lineTo(P[0]+u*.2,P[1]);c.lineTo(P[0]+u*.1,P[1]-u*.32);c.lineTo(P[0]-u*.02,P[1]-u*.32);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}
 else if(p==='giess'){cyl(c,P[0],P[1],u*.16,u*.3,'#7a9a6a','#5a7a4a');ln(c,[P[0]+u*.14,P[1]-u*.12],[P[0]+u*.42,P[1]-u*.36],OUT,LW*2);ln(c,[P[0]+u*.14,P[1]-u*.12],[P[0]+u*.42,P[1]-u*.36],'#7a9a6a',LW*1.2);el(c,P[0]+u*.44,P[1]-u*.38,u*.06,u*.04,'#5a7a4a')}
 else if(p==='globus'){ln(c,P,[P[0],P[1]-u*.7],OUT,LW*2);el(c,P[0],P[1],u*.18,u*.08,'#7a4b2e');el(c,P[0],P[1]-u*.95,u*.27,u*.27,'#6a9ad0');el(c,P[0]-u*.06,P[1]-u*1.0,u*.1,u*.13,'#9ab07a',false);el(c,P[0]+u*.12,P[1]-u*.86,u*.06,u*.05,'#9ab07a',false);c.strokeStyle='#c9a84a';c.lineWidth=LW*1.2;c.beginPath();c.arc(P[0],P[1]-u*.95,u*.32,Math.PI*.6,Math.PI*1.9);c.stroke()}
 else if(p==='truhe'){B(X-.4,Y-.25,X+.4,Y+.25,0,.42,'#8a5a36','#7a4b2e','#5a3424');B(X-.42,Y-.27,X+.42,Y+.27,.42,.56,'#9a6a40','#8a5a36','#6a4126');for(const xx of[-.25,.25])ln(c,R(X+xx,Y+.27,0),R(X+xx,Y+.27,.56),'#c9a84a',LW*1.4);const k=R(X,Y+.27,.36);el(c,k[0],k[1],u*.05,u*.05,'#c9a84a')}
 else if(p==='bank'){B(X-.18,Y-.55,X+.18,Y+.55,.4,.48,'#a8784e','#8a5a36','#6a4126');B(X-.2,Y-.55,X-.12,Y+.55,.48,.95,'#a8784e','#8a5a36','#6a4126');for(const yy of[-.48,.48])ln(c,R(X+.12,Y+yy,0),R(X+.12,Y+yy,.4),OUT,LW*1.8)}
 else if(p==='stapel'){const col={ziegel:['#b8533a','#a8443a','#8a3a2e'],papier:['#fbfdff','#f2ead8','#d8d0c0'],stoff:['#b8433a','#3f6596','#c98f2b']}[q];for(let i=0;i<4;i++){const z=i*(q==='papier'?.08:.15),cl=q==='stoff'?[col[i%3],mix(col[i%3],'#000000',.15),mix(col[i%3],'#000000',.3)]:col;B(X-.35+i*.02,Y-.25,X+.35+i*.02,Y+.25,z,z+(q==='papier'?.07:.14),cl[0],cl[1],cl[2])}}
 else if(p==='rolle'){for(let i=0;i<3;i++){const t=R(X,Y,.06+i*.1);c.strokeStyle=OUT;c.lineWidth=LW*3.2;c.beginPath();c.ellipse(t[0],t[1],u*(.32-i*.04),u*(.16-i*.02),0,0,6.283);c.stroke();c.strokeStyle='#c9a46a';c.lineWidth=LW*2;c.stroke()}}
 else if(p==='napf'){el(c,P[0],P[1],u*.2,u*.09,'#b8433a');el(c,P[0],P[1]-u*.04,u*.15,u*.06,'#7a5a3a',false)}}
function gDraw(c,R,u,b,t,add,L){GHIT=[];if(!GCAT[b.type])return;const W=Object.assign({},gOwn(b));if(GPREV&&GPREV.b===b.id)W[GPREV.id]=GPREV.pos;
 for(const[id,pos]of Object.entries(W)){const x=gItem(id);if(!x||!pos)continue;const act=GPREV&&GPREV.b===b.id&&GPREV.id===id||GDRAG&&GDRAG.id===id;
  if(gIsWall(x)){const side=pos[0]===0?'L':'R',along=side==='L'?pos[1]:pos[0],z=gZ(x),hp=side==='L'?R(.02,along,z):R(along,.02,z);GHIT.push({id,x:hp[0],y:hp[1],w:1});
   add(.25,()=>{if(act){c.save();c.globalAlpha=.3;el(c,hp[0],hp[1],u*.55,u*.55,'#ffffff',false);c.restore()}gDrawWall(c,R,u,b,x,side,along,z)})}
  else{const hp=R(pos[0],pos[1],.4);GHIT.push({id,x:hp[0],y:hp[1]});add(pos[0]+pos[1],()=>{if(act){const fp=R(pos[0],pos[1],0);c.save();c.globalAlpha=.35;el(c,fp[0],fp[1],u*.55,u*.28,'#ffffff',false);c.restore()}gDrawFloor(c,R,u,b,x,pos[0],pos[1],L)})}}}
{const o=workExtras;workExtras=function(c,R,u,b,t,add,L){o(c,R,u,b,t,add,L);try{gDraw(c,R,u,b,t,add,L)}catch(e){console.error(e)}}}
function workFurnHtml(b){const C=GCAT[b.type];if(!C)return'';const EN=LANG==='en',W=gOwn(b),n=gCount(b);
 let h=`<p>${EN?`Pieces made for the ${tr(DB(b).n)}. Each one +1 % output, at most +4 % in all (${n} in place). Tap one for a preview and drag it where you like; pieces you own can be moved with your finger any time while this tab is open.`:`Stücke, die ${zuB(b)} passen. Jedes Stück +1 % Leistung, zusammen höchstens +4 % (${n} ${n===1?'steht':'stehen'} hier). Antippen zeigt eine Vorschau, die du im Bild hinschieben kannst, wo du willst. Gekaufte Stücke kannst du jederzeit mit dem Finger verschieben, solange dieser Reiter offen ist.`}</p><div class="ch3">`;
 for(const g of C)for(const x of g){const on=!!W[x.id],pv=GPREV&&GPREV.id===x.id;h+=`<button data-gitem="${x.id}" class="${on||pv?'own':''}"><b>${esc(tr(x.n))}</b><span>${gIsWall(x)?(EN?'for the wall':'für die Wand'):(EN?'for the floor':'für den Boden')}</span><span>${on?(EN?'in place':'steht hier'):pv?(EN?'preview':'Vorschau'):gPrice(x)+(EN?' points':' Punkte')}</span></button>`}
 h+='</div>';const own=Object.keys(W).map(gItem).filter(Boolean);if(own.length)h+=`<div class="row" style="flex-wrap:wrap">${own.map(x=>`<button class="btn light mini" data-grem="${x.id}">${esc(tr(x.n))} ${EN?'remove':'entfernen'} · +${Math.round(gPrice(x)*.25)}</button>`).join('')}</div>`;return h}
function gCancel(){if(!GPREV)return false;GPREV=null;$('rbuy').hidden=true;return true}
{const o=cancelPreview;cancelPreview=function(){gCancel();return o()}}
{const ok=$('rbuyOK').onclick,x=$('rbuyX').onclick;
 $('rbuyOK').onclick=()=>{if(!GPREV)return ok();const b=byId(GPREV.b),it=gItem(GPREV.id);if(!b||!it){gCancel();rerender();return}if(!pay(gPrice(it)))return;b.wf=b.wf||{};b.wf[it.id]=GPREV.pos;GPREV=null;$('rbuy').hidden=true;toast(LANG==='en'?`${tr(it.n)} is now in the ${tr(DB(b).n)}.`:`${it.n} steht jetzt im Gewerbe.`);rerender();save()};
 $('rbuyX').onclick=()=>{if(gCancel()){rerender();return}x()}}
document.addEventListener('click',e=>{const g=e.target.closest('[data-gitem],[data-grem]');if(!g||window.VISIT)return;e.stopPropagation();const b=byId(roomB);if(!b)return;const EN=LANG==='en';
 if(g.dataset.gitem){const it=gItem(g.dataset.gitem);if(!it||gOwn(b)[it.id])return;if(S.pts<gPrice(it)){toast(EN?`You need ${Math.ceil(gPrice(it)-S.pts)} more points.`:`Dafür fehlen noch ${Math.ceil(gPrice(it)-S.pts)} Punkte.`);return}
  cancelPreview();GPREV={b:b.id,id:it.id,pos:gAuto(b,it)};$('rbuyT').innerHTML=`<b>${esc(tr(it.n))}</b><br><span>${EN?'Drag it in the picture, then':'Im Bild verschieben, dann'} ${gPrice(it)} ${EN?'points':'Punkte'}</span>`;$('rbuyOK').textContent=EN?'Buy':'Kaufen';$('rbuy').hidden=false;rerender();return}
 const id=g.dataset.grem,it=gItem(id);if(!it||!gOwn(b)[id])return;const v=Math.round(gPrice(it)*.25);cfAsk(EN?`Remove <b>${tr(it.n)}</b>? You get ${v} points back.`:`<b>${it.n}</b> wirklich entfernen? Du bekommst ${v} Punkte zurück.`,()=>{delete b.wf[id];S.pts+=v;updHud();save();rerender()})},true);
// Verschieben im Bild (Gewerbe, Reiter Einrichten oder Vorschau)
{const rc=$('rc');
 rc.addEventListener('pointerdown',e=>{const b=byId(roomB);if(!b||DB(b).kind!=='work'||!FLOORM||window.VISIT)return;if(!(GPREV&&GPREV.b===b.id)&&roomTab!=='wi')return;const r=rc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  let best=null,bd=1e9;for(const h of GHIT){if(GPREV&&GPREV.b===b.id&&h.id!==GPREV.id)continue;const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;best=h}}
  if(!best||bd>Math.max(40,FLOORM.u*1.2))return;GDRAG={id:best.id,x,y,ox:best.x-x,oy:best.y-y,m:false};e.stopImmediatePropagation();try{rc.setPointerCapture(e.pointerId)}catch(_){}},true);
 rc.addEventListener('pointermove',e=>{if(!GDRAG)return;const b=byId(roomB);if(!b)return;const r=rc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!GDRAG.m&&Math.hypot(x-GDRAG.x,y-GDRAG.y)<8)return;GDRAG.m=true;e.stopImmediatePropagation();
  const it=gItem(GDRAG.id);if(!it)return;const{u}=FLOORM;let pos;
  if(gIsWall(it)){const ff=flo(x+GDRAG.ox,y+GDRAG.oy+u*gZ(it)),wx=clamp(ff[0],0,RX),wy=clamp(ff[1],0,RY);pos=wx<wy?[0,clamp(wy,.45,RY-.5)]:[clamp(wx,.45,RX-.5),0]}
  else{const ff=flo(x+GDRAG.ox,y+GDRAG.oy+u*.4);pos=[clamp(ff[0],.4,RX-.4),clamp(ff[1],.4,RY-.4)]}
  if(GPREV&&GPREV.id===GDRAG.id)GPREV.pos=pos;else if(b.wf&&b.wf[GDRAG.id])b.wf[GDRAG.id]=pos},true);
 const up=e=>{if(!GDRAG)return;if(GDRAG.m){rcDragged=true;if(!(GPREV&&GPREV.id===GDRAG.id))save()}GDRAG=null;e.stopImmediatePropagation()};rc.addEventListener('pointerup',up,true);rc.addEventListener('pointercancel',up,true)}
// Umstellung: Wände, Teppich usw. in Gewerben gehen mit vollem Preis zurück; die festen Plätze aus 5.89 werden zu freien Positionen
{const o=fixState;fixState=function(){const r=o.apply(this,arguments);try{let back=0;for(const b of S.b){if(DB(b).kind!=='work')continue;
  if(b.items)for(const[sl]of WSLOTS){const id=b.items[sl];if(id&&ITEM[id])back+=itemPrice(ITEM[id]);delete b.items[sl]}
  if(b.wi){b.wf=b.wf||{};for(const[sl,id]of Object.entries(b.wi)){const x=gItem(id);if(!x)continue;const sp=gSpot(b,sl);b.wf[id]=sl==='WR'?[sp[0],0]:sl==='WL'?[0,sp[0]]:[sp[0],sp[1]]}delete b.wi}}
  if(back>0){S.pts+=back;news(LANG==='en'?`Workshops now only have furnishing made for them. Walls, rugs and the like were removed and refunded in full: +${back} points.`:`Gewerbe haben jetzt nur noch eigene, passende Einrichtung. Wände, Teppiche und Ähnliches wurden entfernt und voll erstattet: +${back} Punkte.`)}}catch(e){console.error(e)}return r}}

// ===== Fokusbewohner (5.89, überarbeitet 5.90) =====
// Freiwillig: Ein paar Leute in den Fokus nehmen und für sie kleine Entscheidungen treffen.
// Plätze: 1 (bis 10 Einwohner), 2 (ab 10), 3 (ab 20), 4 (ab 30), 5 (ab 100). Ein Platz lässt sich nur einmal pro Vierteljahr (13 Spielwochen) neu besetzen.
// Höchstens 5 offene Fragen. Offen bleibt eine Frage 4 Spielwochen (etwa 2 echte Tage), Geschenke bis zum Tag vor dem Geburtstag.
// Besorgungen: Die Person geht zum nächstgelegenen passenden Laden, sobald er offen hat (S.fok.err). Ausflüge gehen an echte Orte (S.fok.out).
// Achtung: S.simGh ist immer gesetzt (die bis dahin simulierte Spielzeit), nicht null.
const FWD=d=>(LANG==='en'?['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']:['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'])[d];
const gen=n=>/[sxzß]$/.test(n)?n+'’':n+'s',femB=b=>/(ei|e|praxis|zeitung|station)$/.test(DB(b).n),zuB=b=>(femB(b)?'zur ':'zum ')+DB(b).n,ausB=b=>(femB(b)?'aus der ':'aus dem ')+DB(b).n;
function fokRoll(){const F=fokS(),D=fokDay(),n=Math.max(1,F.sl.length);if(F.evD!==D){F.evD=D;F.evN=0}if(F.evN>=1)return false;if(rnd()<.55/n){F.evN++;return true}return false}
const FOKQ=13,FOKMAX=5,FOKAUTO=28*24;
// 6.00 (Finn): einer von Anfang an, der zweite ab 25, der dritte ab 50 Einwohnern; mehr gibt es nicht
const fokSlots=()=>{const n=pop();return n>=50?3:n>=25?2:1};
const fokS=()=>{S.fok=S.fok||{sl:[],q:[],log:[],err:[],gifts:[],out:[],nid:1};const F=S.fok;F.out=F.out||[];F.sl=F.sl.filter(x=>S.p.some(p=>p.id===x.pid));return F};
const isFok=p=>!!(S.fok&&S.fok.sl.some(x=>x.pid===p.id));
const fokGh=()=>S.simGh!=null?S.simGh:gNow();
const fokDay=()=>Math.floor(fokGh()/24);
const fokP=id=>S.p.find(q=>q.id===id);
const fokEN=()=>LANG==='en';
const fokFam=p=>S.p.filter(q=>q!==p&&(q.fam===p.fam||q.home===p.home&&(q.apt||0)===(p.apt||0)));
const fokHH=p=>S.p.filter(q=>q.home===p.home&&(q.apt||0)===(p.apt||0));
const fokCost=v=>Math.max(1,Math.round(v*priceI()));
// Nächstgelegener Laden dieser Art (vom Zuhause aus)
function fokShop(t,p){const L=S.b.filter(b=>b.type===t&&built(b)&&!b.dec&&b.ent);if(!L.length)return null;const h=p&&byId(p.home);if(!h)return L[0];return L.slice().sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0]}
// Öffnungszeit eines Ladens an einem Tag: von wann bis wann jemand drin arbeitet
function fokHrs(b,day){const dow=day%7,st=careStay2(dow);let s0=99,e0=-1;for(const w of workers(b)){if(w.sick||!worksOn(w,dow,st))continue;const H=jobHrs(w);s0=Math.min(s0,H[0]);e0=Math.max(e0,H[1])}return e0>s0?[s0,e0]:null}
// Nächster Tag, an dem der Laden offen hat und die Person Zeit hat (ab Stunde h0 am Tag d0)
function fokSlot(p,b,d0,h0){for(let d=d0;d<d0+10;d++){const oh=fokHrs(b,d);if(!oh)continue;const dow=d%7,wk=jobDay(p,dow)&&!p.retired;let s=wk?Math.max(jobHrs(p)[1]+.3,oh[0]+.2):Math.max(oh[0]+.4,9.4+hsh(p.id,d)*.8);if(d===d0)s=Math.max(s,h0+.3);if(s<oh[1]-.45)return{day:d,s}}return null}
// ---- Geschenke: Name, Laden, Preis, für wen (k Kind, t Jugend, a Erwachsene, o Ältere). Ohne Laden: selbst gemacht. ----
const GIFTS=[['Holzpferdchen','kraemer',6,'k'],['Kreisel','kraemer',3,'k'],['Steckenpferd','kraemer',5,'k'],['Vogelhäuschen','kraemer',6,'kto'],['Holzschachtel mit Schnitzerei','kraemer',7,'tao'],['Schlitten','kraemer',10,'kt'],
 ['Puppe mit Stoffkleid','kraemer',7,'k'],['Wollschal','kraemer',6,'tao'],['Gestrickte Handschuhe','kraemer',5,'ktao'],['Bestickte Tischdecke','kraemer',9,'ao'],['Strickwolle in vielen Farben','kraemer',4,'ao'],
 ['Murmeln im Säckchen','kraemer',2,'k'],['Bilderbuch','kraemer',5,'k'],['Zuckerstangen','kraemer',2,'kt'],['Mundharmonika','kraemer',5,'kta'],['Kartenspiel','kraemer',3,'tao'],['Duftseife','kraemer',3,'tao'],['Haarband','kraemer',2,'kt'],['Pfeifentabak','kraemer',4,'ao'],
 ['Lebkuchenherz','baecker',2,'ktao'],['Geburtstagstorte','baecker',8,'ktao'],['Hefezopf','baecker',3,'ao'],['Butterkekse','baecker',2,'ko'],['Apfelstrudel','baecker',4,'ao'],
 ['Glas Waldhonig','kraemer',4,'ao'],['Bienenwachskerze','kraemer',3,'tao'],['Blumenvase','kraemer',5,'ao'],['Tasse mit Namen','kraemer',4,'tao'],['Spardose aus Ton','kraemer',3,'kt'],
 ['Taschenmesser','kraemer',6,'ta'],['Kerzenleuchter aus Eisen','kraemer',7,'ao'],['Notizbuch','kraemer',3,'ta'],['Briefpapier','kraemer',3,'tao'],['Federkiel und Tinte','kraemer',4,'ta'],
 ['Jahresabo der Dorfzeitung','zeitung',6,'ao'],['Kräutertee','apotheke',3,'ao'],['Kölnisch Wasser','apotheke',6,'ta'],['Räucheraal','raeucherei',5,'ao'],['Krug Dunkelbier','kraemer',4,'ao'],
 ['Selbst gemaltes Bild','',0,'kao'],['Selbst gebackener Kuchen','',0,'ktao'],['Brief mit Glückwünschen','',0,'tao'],['Selbst geschnitzter Löffel','',0,'ao']];
const GCARD=GIFTS.findIndex(G=>G[0]==='Brief mit Glückwünschen');
const gCat=p=>p.kid?'k':isTeen(p)?'t':ageOf(p)>=60?'o':'a';
const giftLike=(r,gi)=>{const G=GIFTS[gi],fit=G[3].includes(gCat(r)),t=hsh(r.id*97+gi,7);return clamp((fit?2:0)+(t>.66?1:t<.3?-1:0),0,3)};
const LIKEDE=['konnte damit wenig anfangen','hat sich höflich bedankt','hat sich sehr gefreut','war ganz begeistert'],LIKEEN=['did not care much for it','said a polite thank you','was very pleased','was absolutely delighted'];
let FOKREL=[];
function fokLog(s,pid){const F=fokS();F.log.unshift({g:fokGh(),s,pid,o:FOKREL.filter(x=>x&&x!==pid)});if(F.log.length>60)F.log.length=60;news('★ '+s)}
function fokAdd(d){const F=fokS();if(F.q.length>=FOKMAX)return false;d.id=F.nid++;d.g0=fokGh();if(!d.dl)d.dl=d.g0+FOKAUTO;F.q.push(d);if(gNow()-fokGh()<3)toast(fokEN()?`Focus: ${fokP(d.pid).first} has a question (People → Focus).`:`Fokus: ${fokP(d.pid).first} hat eine Frage (Leute → Fokus).`);return true}
const daysTo=(r,D)=>{const doy=doyOf(D*24+1);return(bdOf(r)-doy+364)%364};
// Besorgung anlegen: act wird ausgeführt, wenn die Person im Laden war
function fokErr(p,b,kind,act){const F=fokS(),g=fokGh(),e={pid:p.id,b:b.id,kind,act,g0:g};const sl=fokSlot(p,b,Math.floor(g/24),g%24);if(sl){e.day=sl.day;e.s=sl.s}F.err.push(e);return e}
{const o=errPlan;errPlan=function(day){const P=o(day);try{if(S.fok&&S.fok.err.length)for(const e of S.fok.err){if(e.day!==day)continue;const b=byId(e.b);if(b&&b.ent)P.map.set(e.pid,{b,kind:e.kind,s:e.s,e:e.s+.35})}}catch(er){}return P}}
const fokErrTxt=e=>{const b=byId(e.b),EN=fokEN();if(!b)return'';const d=e.day,D=fokDay();return EN?`goes to the ${tr(DB(b).n)} ${d==null?'as soon as it opens':d===D?'today':d===D+1?'tomorrow':'on '+FWD(d%7)}`:`geht ${d==null?zuB(b)+', sobald offen ist':(d===D?'heute':d===D+1?'morgen':'am '+FWD(d%7))+' '+zuB(b)}`};
// ---- Ausflüge: echte Orte ----
function fokForest(p){const h=byId(p.home);if(!h||!h.ent)return null;const hx=h.ent[0],hy=h.ent[1];let f=null,fd=1e9;
 for(let y=Math.max(0,hy-22);y<Math.min(N,hy+23);y++)for(let x=Math.max(0,hx-22);x<Math.min(N,hx+23);x++){const i=ix(x,y);if(TREE[i]||!passable(x,y))continue;let tr2=0;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)if(inMap(x+a,y+c)&&TREE[ix(x+a,y+c)]&&TREE[ix(x+a,y+c)]!==4)tr2++;if(tr2<5)continue;const d=Math.hypot(x-hx,y-hy);if(d>=6&&d<fd){fd=d;f=[x,y]}}
 if(!f)return null;let t=null,td=1e9;for(let y=f[1]-6;y<=f[1]+6;y++)for(let x=f[0]-6;x<=f[0]+6;x++){if(!inMap(x,y)||!ROAD[ix(x,y)]||!ROOTM||!ROOTM[ix(x,y)])continue;const d=Math.hypot(x-f[0],y-f[1]);if(d<td){td=d;t=[x,y]}}if(!t)return null;
 // 5.91: richtig durch den Wald: vom Waldrand aus ein Stück hinein, immer dorthin, wo der Wald dichter wird (zwischen den Bäumen hindurch)
 const dens=(x,y)=>{let n=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if(inMap(x+a,y+c)&&TREE[ix(x+a,y+c)]&&TREE[ix(x+a,y+c)]!==4)n++;return n};
 const steps=14+Math.floor(rnd()*24),roam=[[f[0]+.5,f[1]+.5]],seen=new Set([ix(f[0],f[1])]);let cx=f[0],cy=f[1];for(let k=0;k<steps;k++){let best=null,bv=-1;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const x=cx+a,y=cy+c;if(!inMap(x,y)||seen.has(ix(x,y))||!passable(x,y)||TREE[ix(x,y)]===4)continue;const v=Math.min(dens(x,y),6)+rnd()*2.2;if(v>bv){bv=v;best=[x,y]}}if(!best)break;seen.add(ix(best[0],best[1]));cx=best[0];cy=best[1];
  const tt=TREE[ix(cx,cy)];roam.push([cx+.5+(tt?(hsh(cx,cy)<.5?-.32:.32):0),cy+.5+(tt?.3:0)])}
 return{tile:t,roam:[...roam,...roam.slice(1,-1).reverse()],wald:1,seq:1}}
const TRIPS=[['wald','Waldspaziergang','Walk in the woods',0,null,'any'],['gasthaus','Zusammen im Gasthaus essen','Eat together at the inn',6,'gasthaus','any'],['hafenschenke','Fischbrötchen in der Hafenschenke','Fish rolls at the harbour tavern',5,'hafenschenke','any'],
 ['biergarten','Nachmittag im Biergarten','Afternoon in the beer garden',4,'biergarten','warm'],['bootsverleih','Bootsfahrt auf dem Fluss','Boat trip on the river',4,'bootsverleih','warm'],['rodelhang','Rodeln am Rodelhang','Sledging on the hill',0,'rodelhang','winter'],
 ['eislauf','Schlittschuhlaufen am Eisweiher','Skating on the pond',0,'eislauf','winter'],['spielplatz','Zum Spielplatz','To the playground',0,'spielplatz','kids'],['dorfplatz','Bummel über den Dorfplatz','Stroll across the village square',0,'dorfplatz','any'],['kirche','Sonntagsmesse und Spaziergang','Sunday mass and a walk',0,'kirche','any']];
function fokTripOpts(p){const kids=fokHH(p).some(q=>q.kid),out=[];for(const T of TRIPS){if(T[5]==='warm'&&(SEA===0||SEA===3)||T[5]==='winter'&&SEA!==0||T[5]==='kids'&&!kids)continue;if(T[0]==='wald'){if(fokForest(p))out.push({k:'trip:wald'});continue}const b=fokShop(T[4],p);if(b)out.push({k:'trip:'+T[0]})}
 const pk=out.sort((a,b)=>hsh(p.id+a.k.length,fokDay())-hsh(p.id+b.k.length,fokDay())).slice(0,3);return[...pk,{k:'daheim'}]}
// Ausflug am nächsten Samstag oder Sonntag am Nachmittag
// mode: true = Abend am nächsten Tag, false = Wochenende nachmittags, 'free' = nächster Tag: abends nach der Arbeit oder nachmittags, wenn alle frei haben
// 5.92: Haben alle gerade frei (nicht bei der Arbeit, im Kindergarten, in der Schule, nicht schlafend) und reicht die Zeit, geht es sofort los
const FREEK=/^(h\d|m\d|y\d|st\d|play|pl\d|v\d|wk|x$|sh|sw|hc|kl|fo\d|fw\d|fm\d|ou)/;
function fokFreeNow(pids,g,len){const h=g%24;if(h<8||h+len>21.2)return false;for(const id of pids){const q=fokP(id);if(!q||q.sick)return false;for(let t=0;t<=len;t+=.5){let r=null;try{r=targetOf(q,g+t)}catch(e){return false}const k=r&&typeof r.key==='string'?r.key:'';if(!FREEK.test(k))return false}}return true}
const whenO=O=>{const EN=fokEN(),g=fokGh(),D=Math.floor(g/24),h=g%24,part=O.s>=17.5?(EN?'evening':'Abend'):O.s<12?(EN?'morning':'Vormittag'):(EN?'afternoon':'Nachmittag');if(O.day===D&&h>=O.s&&h<O.e)return EN?'right now':'gerade jetzt';if(O.day===D)return EN?`this ${part}`:`heute ${part}`;if(O.day===D+1)return EN?`tomorrow ${part}`:`morgen ${part}`;return EN?`${FWD(O.day%7)} ${part}`:`${FWD(O.day%7)}${part.toLowerCase()}`};
const fokWhen=()=>{const F=fokS(),O=F.out[F.out.length-1],EN=fokEN();if(!O)return'';const g=fokGh(),D=Math.floor(g/24),pm=O.s>=17,am=O.s<12;if(am&&O.day!==D||am&&O.s-g%24>=.6){const dn=O.day===D?(EN?'this':'heute'):O.day===D+1?(EN?'tomorrow':'morgen'):FWD(O.day%7);return EN?`${dn} morning`:O.day>D+1?`${dn}vormittag`:`${dn} Vormittag`}if(O.day===D&&O.s-g%24<.6)return EN?'right now':'jetzt gleich';if(O.day===D)return EN?(pm?'this evening':'this afternoon'):(pm?'heute Abend':'heute Nachmittag');if(O.day===D+1)return EN?(pm?'tomorrow evening':'tomorrow afternoon'):(pm?'morgen Abend':'morgen Nachmittag');return EN?`${FWD(O.day%7)} ${pm?'evening':'afternoon'}`:`${FWD(O.day%7)}${pm?'abend':'nachmittag'}`};
function fokOuting(pids,loc,act,mode){const F=fokS(),D=fokDay();let d=D+1,s,e;const g=fokGh(),h=g%24,len=loc&&loc.wald?2.6+hsh(D,pids[0])*1.4:2.2;
 if((mode!==true||h>=17)&&(mode!==false||D%7>=5)&&fokFreeNow(pids,g,Math.min(len,2.2))){F.out.push({pids,loc,act,day:D,s:h+.04,e:Math.min(21.2,h+.04+len)});return D}if(mode==='kid'){s=16.6;e=18.4}else if(mode==='free'){const wk=pids.some(id=>{const q=fokP(id);return q&&jobDay(q,d%7)&&!q.retired});[s,e]=wk?[17.9,19.9]:[14.2,16.6]}else if(mode){s=18.4;e=20.6}else{while(d%7<5)d++;s=14;e=16.6}F.out.push({pids,loc,act,day:d,s,e});return d}
{const o=targetOf;targetOf=function(p,g){try{if(S.fok&&S.fok.out.length){const day=Math.floor(g/24),h=g%24;for(const O of S.fok.out){if(O.day!==day||h<O.s||h>=O.e||!O.pids.includes(p.id)||p.sick)continue;const L=O.loc;
   if(L.b){const b=byId(L.b);if(b&&b.ent){if(L.hide)return{key:'fo'+b.id,tile:b.ent,hide:true};const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'fo'+b.id,tile:b.ent,anim:'chat',roam:[[c[0]-1,c[1]+1.4],[c[0]+1.2,c[1]+1.1],[c[0]+.2,c[1]+1.8],[c[0]+1.6,c[1]-.2]]}}}
   else if(L.home){const hb=byId(L.home);if(hb&&hb.ent)return p.home===hb.id?{key:'h'+hb.id,tile:hb.ent,hide:true}:{key:'v'+hb.id,tile:hb.ent,hide:true,host:L.host||[]}}
   else if(L.tile)return{key:'fw'+L.tile[0]+'_'+L.tile[1],tile:L.tile,anim:'chat',roam:L.roam,seq:!!L.seq,stroll:!!L.seq}}}}catch(e){}return o(p,g)}}
// ---- Fragen erzeugen ----
function fokGen(){const F=fokS(),D=fokDay(),EN=fokEN();
 for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid)continue;if(F.q.length>=FOKMAX)return;
  for(const r of[...fokFam(p),...p.friends.map(fokP).filter(Boolean)]){const dt=daysTo(r,D);if(dt<3||dt>9)continue;const bd=D+dt;if(F.q.some(d=>d.t==='gift'&&d.pid===p.id&&d.rid===r.id)||F.gifts.some(g=>g.pid===p.id&&g.rid===r.id&&g.day===bd))continue;
   const av=GIFTS.map((g,i)=>i).filter(i=>!GIFTS[i][1]||fokShop(GIFTS[i][1],p)),sh=av.slice().sort((a,b)=>hsh(a*13+D,r.id)-hsh(b*13+D,r.id)),pick5=[];for(const i of sh){if(pick5.length>=5)break;if(GIFTS[i][1]||pick5.filter(k=>!GIFTS[k][1]).length<1)pick5.push(i)}
   if(fokAdd({t:'gift',pid:p.id,rid:r.id,bd,opts:pick5.map(i=>({gi:i})),dl:(bd-1)*24+12}))continue}
  const sk=fokFam(p).find(q=>q.sick&&q.sick.until-fokGh()>24&&!F.q.some(d=>d.t==='sick'&&d.rid===q.id)&&!(q.fokMed>=D-3));
  if(sk&&!p.sick){fokAdd({t:'sick',pid:p.id,rid:sk.id,opts:[{k:'apo'},{k:'arzt'},{k:'tee'}]});continue}
  if((x.next||0)>D||!fokRoll())continue;x.next=D+2;
  const ty=[];if(p.friends.length<frCap(p))ty.push('friend');const sg=!p.partner&&ageOf(p)>=18&&ageOf(p)<60?p.friends.map(fokP).filter(q=>q&&!q.kid&&!q.partner&&ageOf(q)>=18&&!kin(p,q)&&agesOK(p,q)):[];if(sg.length)ty.push('love','love');
  if(p.sat<62)ty.push('treat');ty.push('help');if(fokHH(p).length>1&&!F.q.some(d=>d.t==='trip'&&d.pid===p.id)&&!F.out.some(O=>O.pids.includes(p.id)))ty.push('trip','trip');
  const t=ty[(rnd()*ty.length)|0];
  if(t==='friend'){const ok=S.p.filter(q=>q!==p&&!q.kid&&q.fam!==p.fam&&!p.friends.includes(q.id)&&q.friends.length<frCap(q)&&Math.abs(ageOf(q)-ageOf(p))<=15);if(!ok.length)continue;const q=ok.find(q=>q.job&&q.job===p.job)||ok[(rnd()*ok.length)|0];
   fokAdd({t,pid:p.id,rid:q.id,where:q.job&&q.job===p.job?(EN?'at work':'bei der Arbeit'):pick(EN?['at the well','after church','at the market','on the way home']:['am Brunnen','nach der Kirche','auf dem Markt','auf dem Heimweg']),opts:[{k:'kaffee'},{k:'spazier'},{k:'nein'}]})}
  else if(t==='love'){const q=sg[(rnd()*sg.length)|0];fokAdd({t,pid:p.id,rid:q.id,opts:[{k:'tanz'},{k:'blumen'},{k:'abend'},{k:'warten'}]})}
  else if(t==='treat')fokAdd({t,pid:p.id,opts:[{k:'kuchen'},{k:'kram'},{k:'gast'},{k:'ruhe'}]});
  else if(t==='help'){const hm=byId(p.home);if(!hm)continue;const nb=S.b.filter(b=>DB(b).kind==='house'&&built(b)&&b.id!==p.home).sort((a,b)=>Math.hypot(a.x-hm.x,a.y-hm.y)-Math.hypot(b.x-hm.x,b.y-hm.y)).slice(0,3).flatMap(b=>S.p.filter(q=>q.home===b.id&&!q.kid));if(!nb.length)continue;const q=nb.find(q=>ageOf(q)>=60||q.sick)||nb[0];
   fokAdd({t,pid:p.id,rid:q.id,opts:[{k:'holz'},{k:'kuchenbring'},{k:'keine'}]})}
  else if(t==='trip'){const o=fokTripOpts(p);if(o.length>1)fokAdd({t,pid:p.id,opts:o})}}}
// ---- Möglichkeiten: Text DE, Text EN, Preis, Ort ('shop:typ' = Besorgung, 'out:typ' = Ausflug abends) ----
const FOKO={kaffee:['Zum Kaffee einladen','Invite for coffee',3,null],spazier:['Beim Spaziergang ansprechen','Chat on a walk',0,null],nein:['Lieber nicht','Better not',0,null],
 tanz:['Zum Tanzen einladen','Ask to a dance',3,'out:tanzsaal|gasthaus'],blumen:['Blumen beim Krämer holen und schenken','Buy flowers at the shop and give them',4,'shop:kraemer'],abend:['Abendspaziergang vorschlagen','Suggest an evening walk',0,null],warten:['Noch abwarten','Wait a little',0,null],
 kuchen:['Kuchen beim Bäcker holen','Get cake at the bakery',3,'shop:baecker'],kram:['Etwas Schönes beim Krämer kaufen','Buy something nice at the shop',4,'shop:kraemer'],gast:['Abend im Gasthaus','Evening at the inn',4,'out:gasthaus|hafenschenke'],ruhe:['Früh schlafen gehen','Go to bed early',0,null],
 apo:['Arznei aus der Apotheke holen','Fetch medicine from the pharmacy',4,'shop:apotheke'],arzt:['In der Arztpraxis fragen','Ask at the doctor’s',5,'shop:arzt'],tee:['Tee und Bettruhe','Tea and bed rest',0,null],
 holz:['Beim Holzhacken helfen','Help chop wood',0,null],kuchenbring:['Kuchen beim Bäcker holen und vorbeibringen','Get a cake at the bakery and bring it over',3,'shop:baecker'],keine:['Keine Zeit','No time',0,null],daheim:['Zu Hause bleiben','Stay at home',0,null]};
const FOKDEF={friend:'nein',love:'warten',treat:'ruhe',sick:'tee',help:'keine',trip:'daheim'};
function fokOptInfo(k,p){if(k.startsWith('trip:')){const T=TRIPS.find(T=>T[0]===k.slice(5));if(!T)return null;const b=T[4]?fokShop(T[4],p):null;return{de:T[1],en:T[2],c:T[3]?fokCost(T[3]):0,trip:T,b,ok:T[0]==='wald'?!!fokForest(p):!!b}}
 const F=FOKO[k];if(!F)return null;let b=null,ok=true,mode=null;if(F[3]){const[m,ts]=F[3].split(':');mode=m;b=null;for(const t of ts.split('|')){b=fokShop(t,p);if(b)break}ok=!!b}return{de:F[0],en:F[1],c:F[2]?fokCost(F[2]):0,b,ok,mode}}
function fokQText(d){const p=fokP(d.pid),r=d.rid?fokP(d.rid):null,EN=fokEN();if(!p||d.rid&&!r)return'';const pr=x=>EN?(x.sex==='f'?'her':'him'):(x.sex==='f'?'ihr':'ihm');
 switch(d.t){case'gift':{const dt=d.bd-fokDay(),rel=p.friends.includes(r.id)&&!fokFam(p).includes(r)?(EN?'friend':(r.sex==='f'?'Freundin':'Freund')):'';return EN?`${r.first}${rel?' ('+p.first+"'s "+rel+')':''} turns ${ageOf(r)+1} in ${dt} ${dt===1?'day':'days'}. What does ${p.first} give?`:`${r.first}${rel?' ('+(p.sex==='f'?'ihre':'seine')+' '+rel+')':''} wird in ${dt} ${dt===1?'Tag':'Tagen'} ${ageOf(r)+1}. Was schenkt ${p.first}?`}
  case'sick':return EN?`${r.first} is ill. How does ${p.first} help?`:`${r.first} ist krank. Wie hilft ${p.first}?`;
  case'friend':return EN?`${p.first} got on well with ${pName(r)} ${d.where}. Try to become friends?`:`${p.first} hat sich ${d.where} gut mit ${pName(r)} unterhalten. Freundschaft versuchen?`;
  case'love':return EN?`${p.first} has grown very fond of ${r.first}. Should ${p.sex==='f'?'she':'he'} tell ${pr(r)}?`:`${p.first} mag ${r.first} sehr. Soll ${p.sex==='f'?'sie':'er'} es ${pr(r)} sagen?`;
  case'treat':return EN?`${p.first} had a tiring week. Something nice?`:`${p.first} hatte eine anstrengende Woche. Etwas Gutes tun?`;
  case'help':return EN?`Neighbour ${pName(r)} could use a hand. Help out?`:`${r.sex==='f'?'Nachbarin':'Nachbar'} ${pName(r)} könnte Hilfe gebrauchen. Helfen?`;
  case'trip':return EN?`The weekend is coming. Where does ${p.first} go with the family?`:`Das Wochenende kommt. Wohin geht ${p.first} mit der Familie?`}return''}
