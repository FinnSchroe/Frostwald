// ===== 5.83 Häuser: Hausstile, Ausbaustufen, Landvilla-Innenräume, Wanderschaft (Finn) =====
// Hausstile (Finn, 5.83): fünf Bauarten je Haustyp, nach den fünf Stilen der Einrichtung (STY: G Bäuerlich, B Biedermeier, M Bürgerlich, H Gründerzeit, E Jugendstil).
// Keine Ortsnamen (Finn: könnten Klischees bedienen), die Namen beschreiben Stil und Bauweise. Leichte Formunterschiede: Dachneigung, Gaube (B), zweiter Schornstein (M),
// Gesims, Fensterverdachungen und Firstgitter (H), Zwerchgiebel und Bögen (E). b.hs fehlt bei alten Häusern: dann wird genau wie früher gezeichnet (Stil HSNAT).
// Gezeichnet wird über einen Wrapper um specOf (world.js), der Farben, Wandmuster, Dachhöhe und Zierrat setzt (s.mid1 vor dem Dach, s.post danach); welches Haus
// gerade gezeichnet wird, steht in HSNOW (render.js).
const HSNAT={kate:'G',bauernhaus:'G',villa:'G',fachwerk:'G',gutshaus:'H'};
const HSN={kate:{G:'Holzkate',B:'Biedermeier-Kate',M:'Ziegelkate',H:'Steinkate',E:'Künstlerkate'},
 bauernhaus:{G:'Bauernhaus',B:'Biedermeier-Haus',M:'Backsteinhaus',H:'Gründerzeithaus',E:'Jugendstilhaus'},
 villa:{G:'Landvilla',B:'Biedermeier-Villa',M:'Backsteinvilla',H:'Gründerzeitvilla',E:'Jugendstilvilla'},
 fachwerk:{G:'Fachwerkhaus',B:'Biedermeier-Doppelhaus',M:'Bürgerhaus',H:'Stadthaus',E:'Jugendstil-Doppelhaus'},
 gutshaus:{G:'Landgut',B:'Biedermeier-Gutshaus',M:'Herrenhaus',H:'Gutshaus',E:'Jugendstil-Landsitz'}};
const isHouseT=t=>!!HSN[t];
const hsOf=b=>b&&b.hs||HSNAT[b.type]||'G',hvOf=b=>0;
const hsNameT=(t,s)=>(HSN[t]||{})[s]||BT[t].n;
const hsName=b=>HSN[b.type]?hsNameT(b.type,hsOf(b),hvOf(b)):DB(b).n;
// Farben, Wandmuster und Form je Stil: Wand links/rechts, Dach, Läden, Vorhänge, Zierfarbe (tr), Akzent (ac), Veranda (vw), Dachhöhe (rk)
const HSPAL={
 G:{wl:'#f1e4c8',wr:'#d3c09c',pat:'fach',rc:'#9a4a3a',sh:'#3e7a4f',cur:'#b8433a',tr:'#f7f1e6',ac:'#d9473e',vw:'#a8784e',log:['#a8784e','#835a38'],rk:1},
 B:{wl:'#f0cc6a',wr:'#d4ad4c',pat:'',rc:'#9a4a3a',sh:'#3e6a4a',cur:'#f6f2ea',tr:'#fbf8f0',ac:'#3e6a4a',vw:'#fbf8f0',lis:1,rk:.82,gaube:1},
 M:{wl:'#b8574a',wr:'#984436',pat:'brick',rc:'#4a4652',sh:'#2f5a4a',cur:'#e8e0d0',tr:'#efe8da',ac:'#2f6f8f',vw:'#e8e2d6',sto:1,rk:1.12,ch2:1},
 H:{wl:'#e2dccf',wr:'#c4bcad',pat:'stone',rc:'#3f4458',sh:'#3f5a7a',cur:'#8a2f3a',tr:'#fbf8f0',ac:'#2b2b36',vw:'#d8d0c0',ges:1,rk:.78,first:1},
 E:{wl:'#d8e4c8',wr:'#b8c8a6',pat:'',rc:'#b8603a',sh:'#6e7f3a',cur:'#e8c86a',tr:'#f6f2e2',ac:'#c98f2b',vw:'#6e7f3a',bog:1,rk:1.2,zwerch:1}};
function hsApply(s,type,st){const P=HSPAL[st];if(type==='kate'&&st==='G'){s.wl=P.log[0];s.wr=P.log[1];s.pat='log'}else{s.wl=P.wl;s.wr=P.wr;s.pat=st==='G'&&P.pat==='fach'&&type==='kate'?'log':P.pat}
 s.rc=P.rc;s.sh=P.sh;s.cur=P.cur;s.vw=P.vw;if(P.ges)s.pl=Math.max(s.pl||0,8);s.rh=Math.round((s.rh||30)*P.rk);s.hsP=P;s.hsS=st;
 const po=s.post;s.post=(QL,QR,c,Pp)=>{try{hsRoof(c,Pp,s,P)}catch(e){}if(po)po(QL,QR,c,Pp)};
 s.mid1=(QL,QR)=>{const c=HSC;if(!c)return;const[x0,y0,x1,y1]=s.f,h=s.h;for(const[Q,ws,a,b]of[[QL,s.wl2||[],x0,x1],[QR,s.wr2||[],y0,y1]])hsDeco(c,Q,ws,a,b,h,P,st)}}
let HSC=null;
function hsDeco(c,Q,ws,a,b,h,P,st){const SN=SNO(),T=P.tr;
 if(st==='M'&&P.pat==='brick')for(let z=3;z<h-1;z+=6){const o=(z/6|0)%2?.06:0;for(let u=a+.1+o;u<b-.02;u+=.12){const q=Q(u,u,z,z+3);ln(c,q[0],q[3],'rgba(70,20,10,.22)',LW*.45)}}
 if(P.lis){pf(c,Q(a,a+.07,0,h),T);pf(c,Q(b-.07,b,0,h),T);pf(c,Q(a,b,h-2.4,h),T)}
 if(P.ges){pf(c,Q(a,b,h*.47,h*.47+1.8),T);pf(c,Q(a,b,h-2.2,h),T)}
 if(P.bog){c.strokeStyle=P.ac;c.lineWidth=LW*1.1;c.beginPath();for(let u=a+.04;u<=b-.04;u+=.02){const q=Q(u,u,h-3.2+Math.sin((u-a)*22)*.9,0)[0];u===a+.04?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1])}c.stroke()}
 if(P.balk&&ws.some(w=>w[2]>=20)){const z=ws.filter(w=>w[2]>=20).reduce((m,w)=>Math.min(m,w[2]),99)-1.5;pf(c,Q(a+.08,b-.08,z-4,z),'#6a4126');for(let u=a+.12;u<b-.1;u+=.07){const q=Q(u,u,z-4,z);ln(c,q[0],q[3],'#4a2c18',LW*.7)}if(!SN)for(let u=a+.12;u<b-.1;u+=.1){const q=Q(u,u,z+.8,0)[0];el(c,q[0],q[1],1.4,1.1,'#d9473e',false)}}
 for(const w of ws){const[u0,u1,z0,z1]=w,m=(u0+u1)/2,hw=(u1-u0)/2+.04,low=z0<20;
  if(st==='G'&&low&&!P.reet){pf(c,Q(u0-.03,u1+.03,z0-3.2,z0-1.2),SN?'#fbfdff':'#7a4b2e');if(!SN)for(let k=0;k<4;k++){const q=Q(u0+(u1-u0)*(k+.5)/4,0,z0-.6,0)[0];el(c,q[0],q[1],1.3,1.1,k%2?P.ac:'#e8c86a',false)}}
  if(P.reet&&low){const q0=Q(m,m,z0,z1),mm=[(q0[0][0]+q0[3][0])/2,(q0[0][1]+q0[3][1])/2];ln(c,q0[0],q0[3],'#f7f1e6',LW*1.4)}
  if(st==='B'){pf(c,Q(u0-.05,u1+.05,z1+1.5,z1+3),T);pf(c,Q(u0-.05,u1+.05,z0-2.8,z0-1.5),T)}
  if(st==='M'){pf(c,Q(u0-.05,u1+.05,z1+1.5,z1+3.4),T);pf(c,Q(u0-.04,u1+.04,z0-2.8,z0-1.5),T)}
  if(st==='H'){const L0=Q(u0-.07,u1+.07,z1+1.8,z1+1.8),ap=Q(m,m,z1+5.2,z1+5.2)[0];pf(c,[L0[0],L0[1],ap],T);pf(c,Q(u0-.04,u1+.04,z0-2.6,z0-1.5),T)}
  if(P.git&&!low){const q=Q(u0-.02,u1+.02,z0-1,z0+3.5);ln(c,q[3],q[2],P.ac,LW*1.2);ln(c,q[0],q[1],P.ac,LW*1.2);for(let k=0;k<=5;k++){const r=Q(u0+(u1-u0)*k/5,0,z0-1,z0+3.5);ln(c,r[0],[r[0][0],r[0][1]-4.5],P.ac,LW*.7)}}
  if(st==='E'){c.beginPath();for(let k=0;k<=10;k++){const an=Math.PI*k/10,q=Q(m-Math.cos(an)*hw,0,z1+1.5+Math.sin(an)*hw*14,0)[0];k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.closePath();c.fillStyle=P.ac;c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.8;c.stroke();const q=Q(m,m,z1+2.6,0)[0];el(c,q[0],q[1],1.3,1.3,'#f6e6a8',false)}}}
// Dachaufbauten nach dem Dach: Gaube (B), zweiter Schornstein (M), Firstgitter (H), Zwerchgiebel über der Tür (E)
function hsRoof(c,P,s,Pal){if((s.ridge||'x')!=='x'||s.flat)return;const[x0,y0,x1,y1]=s.f,h=s.h,rh=s.rh,o=.12,bm=(y0+y1)/2,SN=SNO(),xc=s.dl?(s.dl[0]+s.dl[1])/2:(x0+x1)/2;
 const slope=q=>[y1+o-q*(y1+o-bm),h-3+q*(rh+3)];
 if(Pal.gaube){const n=x1-x0>1.8?2:1;for(let k=0;k<n;k++){const xm=n===1?(x0+x1)/2:x0+(x1-x0)*(k===0?.3:.7),[yd,zd]=slope(.42),w=.17;pf(c,[P(xm-w,yd,zd-1),P(xm+w,yd,zd-1),P(xm+w,yd,zd+7),P(xm-w,yd,zd+7)],s.wl);
   pf(c,[P(xm-w*.55,yd,zd+.5),P(xm+w*.55,yd,zd+.5),P(xm+w*.55,yd,zd+5.5),P(xm-w*.55,yd,zd+5.5)],'#8fb6dd');ln(c,P(xm,yd,zd+.5),P(xm,yd,zd+5.5),'#f7f1e6',LW);
   pf(c,[P(xm-w-.04,yd+.02,zd+7),P(xm+w+.04,yd+.02,zd+7),P(xm,yd+.02,zd+11)],SN?'#f6f9fe':s.rc)}}
 if(Pal.ch2&&s.ch){const a=x0+x1-s.ch[0]-.14;chimney(c,P,a,bm-.07,h+rh-3,h+rh+7,null)}
 if(Pal.first){const z=h+rh;ln(c,P(x0+.08,bm,z+3.5),P(x1-.08,bm,z+3.5),OUT,LW*1.2);for(let x=x0+.08;x<=x1-.06;x+=.14)ln(c,P(x,bm,z),P(x,bm,z+3.5),OUT,LW*.8);for(const x of[x0+.08,x1-.08]){const q=P(x,bm,z+4.5);el(c,q[0],q[1],1.4,1.4,OUT,false)}}
 if(Pal.zwerch&&!BACK){const w=Math.min(.42,(x1-x0)*.24),yy=y1+.02,za=h+rh*.6,g=[P(xc-w,yy,h-2),P(xc+w,yy,h-2),P(xc+w,yy,h),P(xc,yy,za),P(xc-w,yy,h)];pf(c,g,mix(s.wl,'#000000',.08));
  const r=P(xc,yy,h+rh*.32);c.beginPath();c.ellipse(r[0],r[1],2.6,3,0,0,7);c.fillStyle='#8fb6dd';c.fill();c.strokeStyle='#f7f1e6';c.lineWidth=LW*1.4;c.stroke();
  for(const sg of[-1,1]){const a=P(xc+sg*(w+.06),yy+.06,h-2.5),e=P(xc,yy+.06,za+1.2);ln(c,a,e,OUT,LW*4.2);ln(c,a,e,s.rc,LW*2.6);if(SN)ln(c,[a[0],a[1]-1.2],[e[0],e[1]-1.2],'#f6f9fe',LW*1.2)}
  c.strokeStyle=Pal.ac;c.lineWidth=LW;c.beginPath();const q0=P(xc-w*.6,yy,h+.5),q1=P(xc,yy,h+rh*.55),q2=P(xc+w*.6,yy,h+.5);c.moveTo(...q0);c.quadraticCurveTo(q1[0],q1[1],q2[0],q2[1]);c.stroke()}}
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){const s=o(c,type,v,face,t,lit,L);try{const H=HSNOW;if(s&&H&&H.hs&&HSN[type]&&HSPAL[H.hs]&&H.hs!==HSNAT[type]){HSC=c;hsApply(s,type,H.hs)}}catch(e){}return s}}

// ----- Landvilla innen: Stube und Kammer nebeneinander, davor über die ganze Breite die Veranda (Durchgang aus der Stube) -----
ROOMS.villa=[['stube','Stube'],['kammer','Kammer'],['veranda','Veranda']];
{const o=planLayout;planLayout=function(b,fl){if(b.type!=='villa'||fl.length!==3)return o(b,fl);const st=roomDim(b,'stube'),ka=roomDim(b,'kammer'),X=st[0]+ka[0],D0=Math.max(st[1],ka[1]),D1=roomDim(b,'veranda')[1];
 const lab=k=>(fl.find(r=>r[0]===k)||[k,k])[1];
 return{X,Y:D0+D1,items:[{k:'stube',l:lab('stube'),x:0,y:0,w:st[0],d:D0,door:false,edgeR:false,ri:0},{k:'kammer',l:lab('kammer'),x:st[0],y:0,w:ka[0],d:D0,door:false,edgeR:true,ri:0},
  {k:'veranda',l:lab('veranda'),x:0,y:D0,w:X,d:D1,door:false,edgeR:false,ri:1,gx:st[0]*.55}]}}}
{const o=pseudoRoom;pseudoRoom=function(c,R,u,b,t,n,add,L){if(RV!=='veranda')return o.apply(this,arguments);const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),SN=SNO();
 const P=HSNOW0(b),w=P.vw,wd=mix(w,'#000000',.25),wl=mix(w,'#ffffff',.15);
 // Geländer links, vorn (mit Treppe) und rechts
 const rail=(pts,gap)=>{for(let i=0;i<pts.length-1;i++){const[a,e]=[pts[i],pts[i+1]];add(Math.max(a[0]+a[1],e[0]+e[1])+.2,()=>{const N=Math.max(2,Math.round(Math.hypot(e[0]-a[0],e[1]-a[1])/.35));for(let k=0;k<=N;k++){const x=a[0]+(e[0]-a[0])*k/N,y=a[1]+(e[1]-a[1])*k/N;if(gap&&x>gap[0]&&x<gap[1])continue;ln(c,R(x,y,0),R(x,y,.9),wd,LW*1.3)}
   const segs=gap?[[a[0],gap[0]],[gap[1],e[0]]]:[[a[0],e[0]]];for(const[s0,s1]of segs){const ya=a[1]+(e[1]-a[1])*((s0-a[0])/((e[0]-a[0])||1)),yb=a[1]+(e[1]-a[1])*((s1-a[0])/((e[0]-a[0])||1));const p0=gap?[s0,a[1]]:a,p1=gap?[s1,e[1]]:e;ln(c,R(p0[0],p0[1],.95),R(p1[0],p1[1],.95),OUT,LW*2.6);ln(c,R(p0[0],p0[1],.95),R(p1[0],p1[1],.95),SN?'#fbfdff':wl,LW*1.4)}})}};
 rail([[.08,.1],[.08,RY-.08]]);rail([[.08,RY-.08],[RX-.08,RY-.08]],[RX*.62,RX*.62+1.3]);rail([[RX-.08,.1],[RX-.08,RY-.08]]);
 for(const x of[.08,RX*.62,RX*.62+1.3,RX-.08])add(x+RY,()=>B(x-.08,RY-.16,x+.08,RY,0,1.15,SN?'#fbfdff':wl,w,wd));
 add(RX*.62+RY+.6,()=>{for(let k=0;k<2;k++)B(RX*.62+.05,RY+k*.35,RX*.62+1.25,RY+.35+k*.35,0,-.15-k*.15+.15,SN?'#eef3fa':wl,w,wd)});
 // Schaukelstuhl, Tischchen mit Limonade, Bank, Blumenkübel
 add(3,()=>{const x=2.6,y=.7,sw=Math.sin(t*1.4)*.04;for(const yy of[y+.05,y+.55]){c.strokeStyle=OUT;c.lineWidth=LW*1.6;c.beginPath();const a=R(x-.25,yy,.12+sw),m=R(x+.3,yy,0),e=R(x+.85,yy,.12-sw);c.moveTo(...a);c.quadraticCurveTo(m[0],m[1]+u*.08,e[0],e[1]);c.stroke()}
  B(x,y,x+.6,y+.6,.42,.5,'#8a5a36','#7a4b2e','#5a3424');B(x-.02,y,x+.08,y+.6,.5,1.35,'#8a5a36','#7a4b2e','#5a3424');for(const yy of[y+.02,y+.52])ln(c,R(x+.1,yy,.15),R(x+.1,yy,.45),'#5a3424',LW*1.2);B(x+.08,y+.05,x+.55,y+.55,.5,.58,'#c84a3a','#b8433a','#9a3a30')});
 add(4.6,()=>{const p=R(4,1.2,0),q=R(4,1.2,.62);ln(c,p,q,OUT,LW*2.4);el(c,q[0],q[1],u*.32,u*.16,'#a8784e');if(!SN){cyl(c,q[0]-u*.1,q[1]-u*.02,u*.06,u*.18,'rgba(250,240,160,.85)','#f8f0b0');cyl(c,q[0]+u*.12,q[1]+u*.02,u*.06,u*.18,'rgba(250,240,160,.85)','#f8f0b0')}});
 add(9,()=>{B(8.2,.25,10.4,.65,.4,.5,wl,w,wd);B(8.2,.15,10.4,.25,.5,1.2,wl,w,wd);for(const x of[8.3,10.3])ln(c,R(x,.6,0),R(x,.6,.4),wd,LW*1.4)});
 for(const[x,y]of[[1,.6],[13.6,.7],[6.4,.5]])add(x+y+.3,()=>{const p=R(x,y,0);cyl(c,p[0],p[1],u*.22,u*.35,'#a8603a','#7a4b2e');if(SN){el(c,p[0],p[1]-u*.38,u*.2,u*.1,'#fbfdff',false)}else{el(c,p[0],p[1]-u*.55,u*.28,u*.24,'#4f8f3a');for(let k=0;k<3;k++)el(c,p[0]+(k-1)*u*.13,p[1]-u*(.62+(k%2)*.1),u*.06,u*.06,['#d9473e','#e8c86a','#d98ab0'][k],false)}});
 if(n>.3)add(.2,()=>{const p=R(RX*.55*.55+.9,.02,1.9);el(c,p[0],p[1],u*.1,u*.14,'#ffe7a0');L.push([p[0],p[1],70,.9])})}}
const HSNOW0=b=>b.hs&&HSPAL[b.hs]?HSPAL[b.hs]:HSPAL.G;

// ----- Stil wählen: beim Bauen (Knopf „Stil“ in der Bauleiste, kostenlos) und für bestehende Häuser (Umbau, teuer) -----
const hsCost=(b,st)=>st===hsOf(b)?0:Math.round(costOf(b.type)*.7);
function hsPaint(root){for(const cv of root.querySelectorAll('canvas[data-hst]')){const[t,st]=cv.dataset.hst.split(','),c=cv.getContext('2d'),d=BT[t],o=LW;LW=1.8;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);
 const s2=(d.w===3||d.h===3?.75:1)*cv.width/152;c.setTransform(s2,0,0,s2,0,0);HSNOW={hs:st,v:1};try{drawBldg(c,t,1,76/(s2*152/cv.width),104/(s2*152/cv.width),0,null,0,true,null,'L',0)}catch(e){}HSNOW=null;LW=o}}
let HSPK=null; // {t, b (bestehendes Haus) oder null (Bau), sel:[st,v]}
function hsPick(t,b){HSPK={t,b:b?b.id:null,sel:b?hsOf(b):(ghost&&ghost.hs||HSNAT[t])};hsModal()}
function hsModal(){const K=HSPK;if(!K)return;const b=K.b!=null?byId(K.b):null,EN=LANG==='en';let h=`<h1>${EN?'Choose a style':'Stil wählen'}</h1><p class="lt">${b?(EN?'Rebuilding in another style is expensive: 70 % of a new house of this kind. Residents and furniture stay.':'Ein Umbau in einen anderen Stil ist teuer: 70 % eines neuen Hauses dieser Art. Bewohner und Einrichtung bleiben.'):(EN?'The style costs nothing extra when building.':'Beim Bauen kostet der Stil nichts extra.')}</p><div class="hsg">`;
 for(const st of STYK){const on=K.sel===st,cur=b&&hsOf(b)===st,c=b?hsCost(b,st):0;
  h+=`<button class="hsc${on?' on':''}" data-hsel="${st}"><canvas width="152" height="128" data-hst="${K.t},${st}"></canvas><b>${esc(hsNameT(K.t,st))}</b><span>${tr(STY[st].n)}${cur?(EN?' · current':' · jetzt'):b?' · '+fmtP(c)+(EN?' points':' Punkte'):''}</span></button>`}
 h+=`</div><div class="row"><button class="btn light" data-close>${EN?'Close':'Schließen'}</button></div>`;modal(h);hsPaint($('mC'))}
document.addEventListener('click',e=>{const x=e.target.closest('[data-hsel]');if(!x||!HSPK)return;e.stopPropagation();const st=x.dataset.hsel,K=HSPK,b=K.b!=null?byId(K.b):null,EN=LANG==='en';
 if(!b){if(ghost&&ghost.type===K.t){ghost.hs=st;evalGhost()}HSPK=null;$('modal').hidden=true;return}
 if(hsOf(b)===st)return;const c=hsCost(b,st),nm=hsNameT(b.type,st);
 cfAsk(EN?`Rebuild the ${esc(tr(hsName(b)))} as a <b>${esc(tr(nm))}</b>? Costs <b>${fmtP(c)}</b> points. Residents and furniture stay.`:`${esc(hsName(b))} zu <b>${esc(nm)}</b> umbauen? Kostet <b>${fmtP(c)}</b> Punkte. Bewohner und Einrichtung bleiben.`,()=>{if(!pay(c))return;const o=hsName(b);b.hs=st;delete b.hv;b.done=now()+8000;b.dur=8000;
  news(EN?`The ${tr(o)} is being rebuilt as a ${tr(nm)}.`:`${o} wird zu ${nm} umgebaut.`);HSPK=null;$('modal').hidden=true;save();rerender()})},true);
// Bauleiste: Knopf „Stil“ für Wohnhäuser
{const o=evalGhost;evalGhost=function(...a){const g=ghost;if(g&&isHouseT(g.type)&&!g.mv&&!g.hs){g.hs=HSNAT[g.type]}const r=o.apply(this,a);try{let bt=$('mHS');if(!bt){bt=document.createElement('button');bt.id='mHS';bt.className='btn light';bt.onclick=()=>{if(ghost)hsPick(ghost.type,null)};$('mbar').insertBefore(bt,$('mOK'))}
  const on=mode==='place'&&g&&isHouseT(g.type)&&!g.mv;bt.hidden=!on;if(on)bt.textContent=(LANG==='en'?'Style: ':'Stil: ')+tr(hsNameT(g.type,g.hs))}catch(e){}return r}}
{const o=$('mOK').onclick;$('mOK').onclick=function(...a){const g=ghost,n0=S.nid;const r=o.apply(this,a);try{if(g&&isHouseT(g.type)&&!g.mv){const b=S.b.find(x=>x.id>=n0&&x.type===g.type&&x.x===g.x&&x.y===g.y);if(b){b.hs=g.hs||HSNAT[g.type];save()}}}catch(e){}return r}}
{const o=endMode;endMode=function(...a){const r=o.apply(this,a);const bt=$('mHS');if(bt)bt.hidden=true;return r}}

// ----- Ausbaustufen: Kate → Bauernhaus → Landvilla, Fachwerkhaus → Gutshaus -----
const UPG={kate:'bauernhaus',bauernhaus:'villa',fachwerk:'gutshaus'};
function upgRes(b){const to=UPG[b.type],a=resCost(to)||{},f=resCost(b.type)||{},o={};for(const k in a){const v=a[k]-(f[k]||0);if(v>0)o[k]=v}return o}
const upgResMiss=b=>{const r=upgRes(b);return Object.keys(r).filter(k=>(S.res[k]||0)<r[k]).map(k=>[k,r[k]-Math.floor(S.res[k]||0)])};
// Platz fürs größere Gutshaus: eines der vier 3×3-Felder, die das alte 2×2-Haus enthalten. Bäume werden gefällt, Wege umgelegt (beides kostet wie sonst).
function upgFit(b){const to=UPG[b.type],dt=DT(to,b.rot||0),od=DB(b);if(dt.w===od.w&&dt.h===od.h)return{x:b.x,y:b.y,c:0,t:0,r:0,rr:null,tiles:[]};
 const inOld=(x,y)=>x>=b.x&&x<b.x+od.w&&y>=b.y&&y<b.y+od.h;let best=null;
 for(let oy=od.h-dt.h;oy<=0;oy++)for(let ox=od.w-dt.w;ox<=0;ox++){const nx=b.x+ox,ny=b.y+oy;let ok=true,t=0,r=0,rd=0;const tiles=[];
  for(let j=0;j<dt.h&&ok;j++)for(let i=0;i<dt.w;i++){const x=nx+i,y=ny+j;if(inOld(x,y))continue;if(!inMap(x,y)){ok=false;break}const k=ix(x,y);
   if(ELEV[k]||TT[k]||PLZ[k]||(OCC[k]&&OCC[k]!==b.id)||ROAD[k]>=3){ok=false;break}const ya=yardAt(k);if(ya&&ya.h.id!==b.id){ok=false;break}
   if(S.b.some(o=>o.id!==b.id&&o.ent&&o.ent[0]===x&&o.ent[1]===y)){ok=false;break}if(TREE[k]===4)r++;else if(TREE[k])t++;if(ROAD[k])rd++;tiles.push(k)}
  if(!ok)continue;const en=entOf(to,nx,ny,b.id,b.rot||0);if(!en)continue;let rr=null;if(rd){rr=reroutePlan({type:to,x:nx,y:ny,rot:b.rot||0,mv:b,path:null});if(!rr)continue}
  const c=t*lPrice('roden')+r*3+(rr?rr.c:0),sc=c+(b.ent?Math.abs(en.e[0]-b.ent[0])+Math.abs(en.e[1]-b.ent[1]):0)+rd*2;if(!best||sc<best.sc)best={x:nx,y:ny,c,t,r,rr,tiles,sc}}
 return best}
function upgInfo(b){const to=UPG[b.type],EN=LANG==='en';if(!to)return null;const o={to,why:''};if(!built(b)||b.burn){o.why=EN?'Only when the house is finished.':'Erst wenn das Haus fertig ist.';return o}if(b.dec){o.why=EN?'Repair the house first.':'Erst das Haus ausbessern.';return o}
 const rq=reqMsg(to);if(rq){o.why=`${tr(BT[to].n)}: ${tr(rq)}.`;return o}o.fit=upgFit(b);if(!o.fit){o.why=EN?'Not enough room around the house for the bigger manor house (3 × 3 fields: no other buildings, water or roads).':'Rund ums Haus ist kein Platz für das größere Gutshaus (3 × 3 Felder ohne andere Gebäude, Wasser oder Fahrstraßen).';return o}
 o.c=Math.min(Math.round(Math.max(0,costOf(to)-costOf(b.type))*1.25),costOf(to))+o.fit.c;/* 5.83 (Finn): Preisunterschied + 25 %, aber nie mehr als ein Neubau */o.res=upgRes(b);o.miss=upgResMiss(b);return o}
function doUpgrade(b){const u=upgInfo(b);if(!u||u.why||u.miss.length||!pay(u.c))return false;for(const k in u.res)S.res[k]-=u.res[k];const F=u.fit,old=hsName(b),from=b.type,EN=LANG==='en';
 for(const k of F.tiles)TREE[k]=0;if(F.rr)for(const i of F.rr.add){if(!ROAD[i]&&!PLZ[i]){ROAD[i]=1;TREE[i]=0}}
 occupy(b,false);const moved=[];if(b.yard){const ts=new Set(F.tiles);b.yard=b.yard.filter(y=>{if(ts.has(ix(y.x,y.y))){if(y.t!=='klohaus')moved.push(y);return false}return true});YVER=''}
 b.type=u.to;b.x=F.x;b.y=F.y;for(const k of F.tiles)if(ROAD[k]&&!PLZ[k])ROAD[k]=0;const en=entOf(b.type,b.x,b.y,b.id,b.rot||0);if(en){b.ent=en.e;b.face=en.face}occupy(b,true);
 b.pos={};b.pos2={};for(const bd of b.beds||[])delete bd.p;
 if(b.type==='gutshaus'){b.split=aptMem(b,1).length>0;if(!b.split&&b.ord)delete b.ord[1]}
 b.done=now()+12000;b.dur=12000;try{kloEnsure(b)}catch(e){}
 for(const y of moved){const sp=yardSuggest(b);if(sp){y.x=sp[0];y.y=sp[1];b.yard.push(y);YVER=''}else if(YARD[y.t]){S.pts+=yPrice(y.t)}}
 rebuildNet();ensureBeds();const nw=hsName(b);news(EN?`The ${tr(old)} is being extended into a ${tr(nw)}.`:`${old} wird zum ${nw} ausgebaut.`);save();return true}
