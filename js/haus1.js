// ===== 5.83 Häuser: Hausstile, Ausbaustufen, Landvilla-Innenräume, Wanderschaft (Finn) =====
// Hausstile (Finn, 5.83): fünf Bauarten je Haustyp, nach den fünf Stilen der Einrichtung (STY: G Bäuerlich, B Biedermeier, M Bürgerlich, H Gründerzeit, E Jugendstil).
// Keine Ortsnamen (Finn: könnten Klischees bedienen), die Namen beschreiben Stil und Bauweise. Leichte Formunterschiede: Dachneigung, Gaube (B), zweiter Schornstein (M),
// Gesims, Fensterverdachungen und Firstgitter (H), Zwerchgiebel und Bögen (E). b.hs fehlt bei alten Häusern: dann wird genau wie früher gezeichnet (Stil HSNAT).
// Gezeichnet wird über einen Wrapper um specOf (world.js), der Farben, Wandmuster, Dachhöhe und Zierrat setzt (s.mid1 vor dem Dach, s.post danach); welches Haus
// gerade gezeichnet wird, steht in HSNOW (render.js).
const HSNAT={kate:'G',bauernhaus:'G',villa:'G',fachwerk:'G',gutshaus:'H'};
const HSN={kate:{G:'Holzkate',B:'Putzkate',M:'Ziegelkate',H:'Steinkate',E:'Künstlerkate'},
 bauernhaus:{G:'Bauernhaus',B:'Biedermeier-Haus',M:'Backsteinhaus',H:'Gründerzeithaus',E:'Jugendstilhaus'},
 villa:{G:'Landvilla',B:'Biedermeier-Villa',M:'Backsteinvilla',H:'Gründerzeitvilla',E:'Jugendstilvilla'},
 fachwerk:{G:'Fachwerkhaus',B:'Biedermeier-Doppelhaus',M:'Bürgerhaus',H:'Stadthaus',E:'Jugendstil-Doppelhaus'},
 gutshaus:{G:'Landgut',B:'Biedermeier-Gutshaus',M:'Herrenhaus',H:'Gutshaus',E:'Jugendstil-Landsitz'}};
const isHouseT=t=>!!HSN[t];
const hsOf=b=>b&&b.hs||HSNAT[b.type]||'G',hvOf=b=>0;
const hsNameT=(t,s)=>(HSN[t]||{})[s]||BT[t].n;
const hsName=b=>b.type==='dampfer'?damName(b):HSN[b.type]?hsNameT(b.type,hsOf(b),hvOf(b)):DB(b).n;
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
 s.mid1=(QL,QR)=>{const c=HSC;if(!c)return;const[x0,y0,x1,y1]=s.f,h=s.h;for(const[Q,ws,a,b,d]of[[QL,s.wl2||[],x0,x1,s.dl],[QR,s.wr2||[],y0,y1,s.dr]])hsDeco(c,Q,ws,a,b,h,P,st,NODOOR?null:d)}}
let HSC=null;
function hsDeco(c,Q,ws,a,b,h,P,st,d){const SN=SNO(),T=P.tr;
 if(st==='M'&&P.pat==='brick')for(let z=3;z<h-1;z+=6){const o=(z/6|0)%2?.06:0;for(let u=a+.1+o;u<b-.02;u+=.12){const q=Q(u,u,z,z+3);ln(c,q[0],q[3],'rgba(70,20,10,.22)',LW*.45)}}
 if(P.lis){pf(c,Q(a,a+.07,0,h),T);pf(c,Q(b-.07,b,0,h),T);pf(c,Q(a,b,h-2.4,h),T)}
 // 7.06 (Finn): Das Gurtband läuft ums Haus, hört aber am Türrahmen auf (d = Tür dieser Wand). Liegt es auf Höhe der Laterne, endet es erst hinter ihr.
 if(P.ges){const z=h*.47,g=d&&z<d[2]+2?[d[0]-.03,d[1]+(z+1.8>d[2]+2?.16:.03)]:null;for(const[p,q]of g?[[a,g[0]],[g[1],b]]:[[a,b]])if(q-p>.01)pf(c,Q(p,q,z,z+1.8),T);pf(c,Q(a,b,h-2.2,h),T)}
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
function hausBox(b){if(!HSN[b.type])return'';const EN=LANG==='en',st=hsOf(b),u=upgInfo(b);let h=`<h3>${EN?'House':'Haus'}</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(hsName(b))}</b><span>${tr(STY[st].n)} · ${aptCaps(b).reduce((s,v)=>s+v,0)} ${EN?'places':'Plätze'}</span></div><button class="btn light mini" data-hsty>${EN?'Change style':'Stil ändern'}</button></div>`;
 if(u){const tn=hsNameT(u.to,st);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${EN?'Extend':'Ausbauen'}: ${esc(tn)}</b><span>${u.to==='bauernhaus'?(EN?'Room for 4 instead of 3.':'Platz für 4 statt 3.'):u.to==='villa'?(EN?'Room for 5, parlour, bedroom and a veranda.':'Platz für 5, Stube, Kammer und eine Veranda.'):(EN?'Room for 9 (or two flats for 5 and 4), library and guest room. Needs 3 × 3 fields.':'Platz für 9 (oder zwei Wohnungen für 5 und 4), Bibliothek und Gästezimmer. Braucht 3 × 3 Felder.')}${u.why?` <b style="color:var(--acc)">${esc(u.why)}</b>`:u.miss.length?` <b style="color:var(--acc)">${EN?'Missing':'Es fehlen'}: ${u.miss.map(([r,n])=>`${n} ${tr(RES[r].n)}`).join(', ')}</b>`:Object.keys(u.res).length?` ${EN?'Materials':'Rohstoffe'}: ${Object.entries(u.res).map(([r,n])=>`${n} ${tr(RES[r].n)}`).join(', ')}.`:''}${!u.why&&u.fit&&(u.fit.t||u.fit.r||u.fit.rr)?` ${EN?'Includes clearing and paths.':'Inklusive Roden und Wegen.'}`:''}</span></div><button class="btn mini" data-hupg${u.why||u.miss.length||S.pts<(u.c||0)?' disabled':''}>${u.why?'—':fmtP(u.c)}</button></div>`}return h}
{const o=bldActions;bldActions=function(b){let h='';try{if(DB(b).kind==='house')h=hausBox(b)}catch(e){console.error(e)}return h+o(b)}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-hsty],[data-hupg]');if(!x)return;const b=byId(roomB);if(!b)return;e.stopPropagation();const EN=LANG==='en';
 if(x.hasAttribute('data-hsty')){hsPick(b.type,b);return}
 const u=upgInfo(b);if(!u||u.why)return;const tn=hsNameT(u.to,hsOf(b));
 cfAsk(EN?`Extend the ${esc(tr(hsName(b)))} into a <b>${esc(tr(tn))}</b>? Costs <b>${fmtP(u.c)}</b> points${Object.keys(u.res).length?' and '+Object.entries(u.res).map(([r,n])=>`${n} ${tr(RES[r].n)}`).join(', '):''}. Residents stay.`:`${esc(hsName(b))} zum <b>${esc(tn)}</b> ausbauen? Kostet <b>${fmtP(u.c)}</b> Punkte${Object.keys(u.res).length?' und '+Object.entries(u.res).map(([r,n])=>`${n} ${RES[r].n}`).join(', '):''}. Die Bewohner bleiben.`,()=>{if(doUpgrade(b)){toast(EN?'Construction has started.':'Der Ausbau hat begonnen.');rerender()}})},true);

// ----- Wanderschaft (Finn): Leute wegschicken, sie ziehen in einen anderen Ort und machen im Dorf Platz -----
// Erwachsene dürfen allein gehen, außer sie sind die letzten Erwachsenen bei Kindern im Haushalt; Kinder nur mit dem ganzen Haushalt.
function wanderSets(p){const hh=hhOf(p).filter(q=>!q.from),ad=hh.filter(q=>!q.kid&&!isTeen(q)),kids=hh.filter(q=>q.kid||isTeen(q)),EN=LANG==='en';
 const alone=!p.kid&&!isTeen(p)?(kids.length&&ad.length<=1?null:[p]):null;return{alone,all:hh,why:alone?'':p.kid||isTeen(p)?(EN?'Children only leave with their household.':'Kinder gehen nur mit ihrem Haushalt.'):(EN?'The children cannot stay behind alone.':'Die Kinder können nicht allein zurückbleiben.')}}
function wanderHtml(p){if(window.VISIT||window.TUT||!p||!p.home||p.wtxt||p.from)return'';const w=wanderSets(p),EN=LANG==='en',full=popRes()>=vMax();
 return`<h3>${EN?'Send on their travels':'Wanderschaft'}</h3><p class="lt">${EN?`Whoever goes on their travels moves to another place for good and makes room in the village (${pop()} of ${vMax()} inhabitants).`:`Wer auf Wanderschaft geht, zieht für immer in einen anderen Ort und macht im Dorf Platz (${pop()} von ${vMax()} Einwohnern).`}${full?(EN?' The village is full: new babies are only possible once there is room again.':' Das Dorf ist voll: Nachwuchs geht erst wieder, wenn Platz frei wird.'):''}</p><div class="row">${w.alone?`<button class="btn light" data-wander="1,${p.id}">${EN?`${esc(p.first)} alone`:`${esc(p.first)} allein`}</button>`:''}${w.all.length>1||!w.alone?`<button class="btn light" data-wander="2,${p.id}">${EN?`Whole household (${w.all.length})`:`Ganzer Haushalt (${w.all.length})`}</button>`:''}</div>${w.why?`<p class="lt">${w.why}</p>`:''}`}
function sendWander(ids){const ps=ids.map(id=>S.p.find(q=>q.id===id)).filter(Boolean),EN=LANG==='en';if(!ps.length)return;const names=ps.map(q=>q.first);
 for(const q of ps)removePerson(q,null);try{kgPrune();kgBump();careSync()}catch(e){}
 const t=ps.length===1?(EN?`${pName(ps[0])} sets off on the road and moves to another village.`:`${pName(ps[0])} geht auf Wanderschaft und zieht in einen anderen Ort.`):(EN?`${names.join(', ')} set off on the road and move to another village.`:`${names.join(', ')} gehen auf Wanderschaft und ziehen in einen anderen Ort.`);news(t);toast(t);save()}
{const o=renderCard;renderCard=function(...a){const r=o.apply(this,a);try{const p=S.p.find(q=>q.id===cardP);if(p)$('pcB').insertAdjacentHTML('beforeend',wanderHtml(p))}catch(e){console.error(e)}return r}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-wander]');if(!x||window.VISIT)return;e.stopPropagation();const[m,id]=x.dataset.wander.split(',').map(Number),p=S.p.find(q=>q.id===id);if(!p)return;const w=wanderSets(p),g=m===1&&w.alone?w.alone:w.all,EN=LANG==='en';
 cfAsk(EN?`Really send <b>${g.map(q=>esc(q.first)).join(', ')}</b> on their travels? They move away for good.`:`<b>${g.map(q=>esc(q.first)).join(', ')}</b> wirklich auf Wanderschaft schicken? ${g.length>1?'Sie ziehen':(p.sex==='f'?'Sie zieht':'Er zieht')} für immer weg.`,()=>{closeCard();sendWander(g.map(q=>q.id));rerender()})},true);

// ===== 5.83 Haustiere (Finn): Hund neu gezeichnet (Linien relativ zu LW, sieht bei jedem Zoom gleich aus), Hunde mit Tätigkeit:
// schlafen nachts drinnen, begleiten ihren Menschen (Arbeit mit Hund, Spaziergang, Besuch), toben um ihn herum, wenn er steht, und toben mit anderen Hunden.
// Katzen gehen auf Mäusejagd (Sprung). Bäckerei und Kramladen können eine Ladenkatze halten: +5 % Umsatz.
function drawDog(c,x,y,f,mv,t,col,sc,o){o=o||{};c.save();c.translate(x,y-(o.hop||0));const k=sc||1;c.scale(f*k,k);const lw=LW/k,dk=mix(col,'#000000',.32),lt=mix(col,'#ffffff',.45);
 el(c,0,1+(o.hop||0)/k,7,2.2,'rgba(50,60,100,.22)',false);c.lineCap='round';
 const S=(pts,w,cl)=>{c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.strokeStyle=OUT;c.lineWidth=w+lw*1.6;c.stroke();c.strokeStyle=cl;c.lineWidth=w;c.stroke()};
 if(o.sleep){c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.ellipse(0,-3.2,6.8,3.4,0,0,7);c.fill();c.stroke();S([[-6,-2],[-3,.6],[3,.8]],2.2,col);
  c.beginPath();c.ellipse(4.6,-3.4,3.2,2.6,0,0,7);c.fillStyle=col;c.fill();c.stroke();c.beginPath();c.ellipse(6.8,-2.8,1.8,1.3,0,0,7);c.fillStyle=lt;c.fill();c.stroke();el(c,8.4,-3,.6,.5,OUT,false);
  c.beginPath();c.ellipse(3.4,-3.6,1.2,2.2,.5,0,7);c.fillStyle=dk;c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.beginPath();c.moveTo(4.6,-4);c.lineTo(5.8,-3.8);c.stroke();c.restore();return}
 const r=mv?Math.sin(o.ph!=null?o.ph:t*14):0,wag=Math.sin(t*(mv?16:9))*2.2;
 for(const[lx,ph]of[[-4.2,r],[-2.2,-r],[3,-r],[5,r]]){S([[lx,-5],[lx+ph*1.6,-.6]],1.6,lx>0?col:dk);el(c,lx+ph*1.6+.6,-.3,1.1,.7,dk,false)}
 S([[-6,-7.5],[-8.5,-10.5+wag*.3],[-8.8+wag*.4,-13.2]],1.7,col);
 c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.ellipse(0,-6.6,6.6,3.5,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(3.6,-5.6,2.4,2,0,0,7);c.fillStyle=lt;c.fill();
 c.strokeStyle='#c8402e';c.lineWidth=1.3;c.beginPath();c.moveTo(4.4,-9.3);c.lineTo(5.9,-7.3);c.stroke();
 c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.ellipse(6.8,-10.4,3.3,2.9,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(9.6,-9.4,2.1,1.5,0,0,7);c.fillStyle=lt;c.fill();c.stroke();
 el(c,11.5,-9.7,.8,.65,OUT,false);el(c,7.9,-11.2,.55,.6,OUT,false);c.beginPath();c.ellipse(5.4,-10.2,1.25,2.5,.35,0,7);c.fillStyle=dk;c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.stroke();
 if(o.bark){c.strokeStyle='rgba(43,34,56,.7)';c.lineWidth=lw*.8;for(const k2 of[1,2]){c.beginPath();c.arc(12,-10,2+k2*1.6,-.6,.5);c.stroke()}}c.restore()}
{const o=drawCat;drawCat=function(c,x,y,f,mv,t,col,sc,op){op=op||{};if(!op.hop)return o(c,x,y,f,mv,t,col,sc);c.save();c.translate(0,-op.hop);o(c,x,y,f,mv,t,col,sc);c.restore()}}
// Ziel je Haustier; liefert auch die Tätigkeit (act) für die Anzeige
function petTarget(h,x){const g=gNow(),hr=g%24,o=S.p.find(q=>q.id===x.o),a=o&&A.get(o.id),EN=LANG==='en',on=o?esc(o.first):'';
 if(hr<6.5||hr>=21.5)return{in:1,sleep:1,act:EN?'is asleep':'schläft'};
 if(x.t==='katze'){if(SNO()&&hr>=17||hsh(x.id,Math.floor(g/6))<.35)return{in:1,act:EN?'is dozing indoors':'döst drinnen'};const sp=homeSpots(h);if(!sp.length)return{in:1,act:EN?'is dozing indoors':'döst drinnen'};return{spots:sp,hunt:1,act:EN?'is hunting mice':'geht auf Mäusejagd'}}
 if(a&&!a.hide){const key=a.key||'',jb=o.job&&byId(o.job),dogJob=jb&&DOGJOB.includes(jb.type),work=key.startsWith('w');
  if(!work||dogJob){const mv=a.path&&a.path.length>1,home=key==='h'+h.id||key.startsWith('play')||key.startsWith('y')||key.startsWith('cy');
   return{follow:a,romp:!mv,act:work?(EN?`goes to work with ${on}`:`begleitet ${on} zur Arbeit`):mv?(key.startsWith('st')||key.startsWith('o')?(EN?`is out for a walk with ${on}`:`ist mit ${on} spazieren`):(EN?`walks along with ${on}`:`läuft mit ${on} mit`)):home?(EN?`is playing outside with ${on}`:`spielt mit ${on} draußen`):(EN?`is romping around ${on}`:`tobt um ${on} herum`)}}}
 if(a&&a.hide&&o.job&&(a.key||'')==='w'+o.job){const jb=byId(o.job);if(jb&&DOGJOB.includes(jb.type)&&jb.ent)return{at:[jb.ent[0]+.5,jb.ent[1]+.5],r:.7,act:EN?`is at work with ${on}`:`ist mit ${on} bei der Arbeit`}}
 if(a&&a.hide){const m=/^(rat|kj|sh|w|m|v|k)(\d+)$/.exec(a.key||''),b=m&&byId(+m[2]);if(b&&b.ent&&b.id!==h.id&&Math.hypot(b.x-h.x,b.y-h.y)<14)return{at:[b.ent[0]+.5,b.ent[1]+.5],r:.4,act:EN?`waits outside for ${on}`:`wartet vor der Tür auf ${on}`}}
 const sp=homeSpots(h);if(!sp.length)return{in:1,act:EN?'is indoors':'ist drinnen'};return{spots:sp,act:EN?'is roaming around the house':'streunt ums Haus'}}
const petDoing=x=>{const s=PA.get(x.id);if(s&&s.act)return s.act;try{const h=petHome(x);return h?petTarget(h,x).act:''}catch(e){return''}};
function petsUpd(t){const dt=clamp(t-PAT,0,.25);PAT=t;const out=[];
 for(const x of S.pets||[]){const h=petHome(x);if(!h||!built(h))continue;let s=PA.get(x.id);const T=petTarget(h,x);
  if(!s){const st=h.ent||[h.x,h.y];s={x:st[0]+.5,y:st[1]+.5,tr:[],g:null,w:0,mv:false,f:1,in:0};PA.set(x.id,s)}
  s.in=T.in?1:0;s.act=T.act;s.sleep=!!T.sleep;s.hop=0;s.bark=0;if(T.in){const e=h.ent;if(e){s.x=e[0]+.5;s.y=e[1]+.5}s.g=null;s.mv=false;continue}
  s.T=T;out.push([x,s,h])}
 // Hunde, die gerade nicht hinter ihrem Menschen herlaufen, toben mit einem anderen Hund in der Nähe
 const free=out.filter(([x,s])=>x.t==='hund'&&(!s.T.follow||s.T.romp));const pair=new Map();
 for(const[x,s]of free){if(pair.has(x.id))continue;let best=null,bd=3;for(const[y,q]of free){if(y.id===x.id||pair.has(y.id))continue;const d=Math.hypot(q.x-s.x,q.y-s.y);if(d<bd){bd=d;best=[y,q]}}if(best){pair.set(x.id,[best[0],best[1],0]);pair.set(best[0].id,[x,s,1])}}
 // 6.00 (Finn): ruhiger, nicht durch Häuser, Gartendinge, Bäume oder Wasser; Beine laufen nach zurückgelegtem Weg, Blickrichtung wechselt nicht hektisch
 const pOK=(X,Y)=>{if(!inMap(X,Y))return false;const i=ix(X,Y);return!ELEV[i]&&!TREE[i]&&!(TT[i]&&!BRIDGE[i])&&!(OCC[i]&&!PLZ[i])&&!(typeof yardAt==='function'&&yardAt(i))};
 const pOKp=q=>pOK(Math.floor(q[0]),Math.floor(q[1]));
 for(const[x,s,h]of out){const T=s.T;let gx,gy,sp=x.t==='hund'?1.5:1.1,free=false;const pr=pair.get(x.id),EN=LANG==='en',win=Math.floor(t/18+x.id*.29),rompOn=hsh(x.id,win)<.38;
  if(pr&&rompOn){const[y,q,side]=pr,cx=(q.x+s.x)/2,cy=(q.y+s.y)/2,an=t*1.9+(side?Math.PI:0)+((x.id<y.id?x.id:y.id)%7),rr=.45+.12*Math.sin(t*1.3);
   const ax=T.follow?T.follow.x:cx,ay=T.follow?T.follow.y:cy;gx=(ax+cx)/2+Math.cos(an)*rr;gy=(ay+cy)/2+Math.sin(an)*rr;sp=2.3;s.hop=Math.abs(Math.sin(t*6+x.id))*2.2;s.act=EN?`is romping with ${y.n}`:`tobt mit ${y.n}`;s.tr=[];s.g=null}
  else if(T.follow&&T.romp&&rompOn){const a=T.follow,an=t*1.5+x.id,rr=.6+.2*Math.sin(t*1.1+x.id);gx=a.x+Math.cos(an)*rr;gy=a.y+Math.sin(an)*rr*.8;sp=2;s.hop=Math.abs(Math.sin(t*5+x.id))*1.8;s.bark=Math.sin(t*1.1+x.id)>.94;s.tr=[]}
  else if(T.follow&&!T.romp){const a=T.follow,L=s.tr[s.tr.length-1];if(!L||Math.hypot(a.x-L[0],a.y-L[1])>.3)s.tr.push([a.x,a.y]);while(s.tr.length>24)s.tr.shift();
   // auf der Spur des Menschen, zwei, drei Schritte dahinter; hängt der Hund zurück, holt er auf
   if(s.tr.length>=3){const q=s.tr[0];gx=q[0];gy=q[1];if(Math.hypot(gx-s.x,gy-s.y)<.12){s.tr.shift();const q2=s.tr[0];gx=q2[0];gy=q2[1]}sp=s.tr.length>7?2.6:1.55}else{gx=s.x;gy=s.y}s.g=null;free=true}
  else{s.tr=[];const near=T.follow?[[T.follow.x,T.follow.y]]:null,pk=()=>{for(let k=0;k<6;k++){const q=T.at?[T.at[0]+(rnd()-.5)*T.r*2,T.at[1]+(rnd()-.5)*T.r*2]:near?[near[0][0]+(rnd()-.5)*2,near[0][1]+(rnd()-.5)*2]:(()=>{const q0=T.spots[(rnd()*T.spots.length)|0];return[q0[0]+(rnd()-.5)*.5,q0[1]+(rnd()-.5)*.5]})();if(pOKp(q))return q}return[s.x,s.y]};
   const md=T.at?'a':near?'n':'s';if(!s.g||s.mode!==md){s.g=pk();s.mode=md;s.w=Math.max(s.w||0,2)}s.pk=pk;gx=s.g[0];gy=s.g[1];sp=x.t==='hund'?1:.9;
   if(T.hunt&&!s.mv){const ph=(t*.7+x.id*.37)%4;if(ph<.5){s.hop=Math.sin(ph/.5*Math.PI)*4;s.act=LANG==='en'?'pounces on a mouse':'springt auf eine Maus'}}}
  const dx=gx-s.x,dy=gy-s.y,d=Math.hypot(dx,dy);if(d>12){s.x=gx;s.y=gy;s.mv=false;s.tr=[];continue}
  let moved=false;
  if(d>.06){const st=Math.min(d,sp*dt),nx=s.x+dx/d*st,ny=s.y+dy/d*st;const X0=Math.floor(s.x),Y0=Math.floor(s.y),X1=Math.floor(nx),Y1=Math.floor(ny);
   const blk=(X0!==X1||Y0!==Y1)&&(fCross(X0,Y0,X1,Y1)||!free&&!pOK(X1,Y1)&&pOK(X0,Y0));
   if(blk){if(!T.follow||!free){s.g=s.pk?s.pk():null;s.w=.8}}
   else{if(T.follow&&(X0!==X1||Y0!==Y1))gateTouch(X0,Y0,X1,Y1);s.x=nx;s.y=ny;moved=true;s.ph=(s.ph||0)+st*9;const sx=(dx-dy)*MIRV;s.ft=(s.ft||0)-dt;if(Math.abs(sx)>.35*Math.hypot(dx,dy)&&s.ft<=0){const nf=sx>0?1:-1;if(nf!==s.f){s.f=nf;s.ft=.35}}}}
  else if(!T.follow||T.romp){s.w-=dt;if(s.w<=0){s.w=5+rnd()*10;if(s.pk&&rnd()<.4)s.g=s.pk()}}
  s.mvT=moved?.15:Math.max(0,(s.mvT||0)-dt);s.mv=s.mvT>0}}
// Ladenkatzen streifen tagsüber vor Bäckerei und Kramladen herum und springen ab und zu auf eine Maus
{const o0=plusObs;plusObs=function(ob,t,L,n,vis){o0(ob,t,L,n,vis);try{const hr=gNow()%24;if(hr<7||hr>=20)return;for(const b of S.b){if(!b.cat||!b.ent||!built(b)||!SHOPCAT.includes(b.type))continue;const w=wanderPos(b.id*11,t*.35,b.ent[0]-.3,b.ent[0]+1.3,b.ent[1]-.3,b.ent[1]+1.3);if(!vis(w[0],w[1],20))continue;
 const ph=(t*.6+b.id*.31)%5,hop=!w[3]&&ph<.45?Math.sin(ph/.45*Math.PI)*4:0,c=W2(w[0],w[1]);ob.push([w[0]+w[1]-1,()=>drawCat(ctx,c[0],c[1],w[2]*MIRV,w[3],t,b.cat.col,1,{hop})])}}catch(e){}}}
// im Zimmer: nachts schläft der Hund zusammengerollt, sonst laufen Haustiere langsam umher
function petsRoom(c,R,u,b,t,add){const want=RV==='oben'?1:0;let k=0;for(const x of petsOf(b,want)){const T=petTarget(b,x);if(!T.in)continue;const sc=u/14;
 if(T.sleep&&x.t==='hund'){const sx=Math.min(RX-1,1.6+k*1.3),sy=Math.min(RY-.6,RY*.45),q=R(sx,sy,0);k++;add(sx+sy,()=>{drawDog(c,q[0],q[1],RMIR?-1:1,false,t,x.col,sc,{sleep:1});c.font=`600 ${u*.3}px Fredoka`;c.fillStyle='rgba(255,255,255,.8)';const f=(t*.4+x.id*.1)%1;c.globalAlpha=1-f;c.fillText('z',q[0]+u*.4+f*u*.3,q[1]-u*.6-f*u*.6);c.globalAlpha=1});continue}
 const w=wanderPos(x.id*7,t*.6,1.2,RX-1.3,2.2,RY-.7),q=R(w[0],w[1],0);add(w[0]+w[1],()=>{if(x.t==='hund')drawDog(c,q[0],q[1],(RMIR?-w[2]:w[2]),w[3],t,x.col,sc);else drawCat(c,q[0],q[1],(RMIR?-w[2]:w[2]),w[3],t,x.col,sc)})}}
// Ladenkatze für Bäckerei und Kramladen
const SHOPCAT=['baecker','kraemer'],shopCatPrice=()=>Math.round(PETS.katze.p*priceI()*1.5);
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m||!b.cat||!SHOPCAT.includes(b.type))return r;r.m*=1.05;r.f.push(LANG==='en'?`Shop cat ${b.cat.n} catches mice: +5 %`:`Ladenkatze ${b.cat.n} fängt Mäuse: +5 %`);return r}}
{const o=renderRoomSide;renderRoomSide=function(){o();try{const b=byId(roomB);if(!b||$('room').hidden||!SHOPCAT.includes(b.type)||!built(b)||window.VISIT)return;const EN=LANG==='en',c=b.cat;
 $('rB').insertAdjacentHTML('beforeend',`<h3>${EN?'Shop cat':'Ladenkatze'}</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${c?'🐈 '+esc(c.n):(EN?'No cat yet':'Noch keine Katze')}</b><span>${c?(EN?`Hunts mice in the storeroom, so less goes to waste: +5 % takings. ${esc(c.n)} ${tr(petDoingShop(b))}.`:`Jagt Mäuse im Lager, so verdirbt weniger: +5 % Umsatz. ${esc(c.n)} ${petDoingShop(b)}.`):(EN?'A cat keeps the mice away from flour and goods: +5 % takings.':'Eine Katze hält die Mäuse von Mehl und Waren fern: +5 % Umsatz.')}</span></div>${c?'':`<button class="btn mini" data-shopcat${S.pts<shopCatPrice()?' disabled':''}>${EN?'Get one':'Anschaffen'} · ${shopCatPrice()}</button>`}</div>`)}catch(e){console.error(e)}}}
const petDoingShop=b=>{const hr=gNow()%24;return hr<6.5||hr>=21.5?'schläft im Lager':Math.floor(gNow()*2+b.id)%3===0?'liegt auf der Fensterbank':'geht im Lager auf Mäusejagd'};
document.addEventListener('click',e=>{const x=e.target.closest('[data-shopcat]');if(!x||window.VISIT)return;e.stopPropagation();const b=byId(roomB);if(!b||b.cat)return;const p=shopCatPrice(),EN=LANG==='en';
 cfAsk(EN?`Get a shop cat for <b>${fmtP(p)}</b> points?`:`Wirklich kaufen?<br><b>Ladenkatze</b> · ${fmtP(p)} Punkte`,()=>{if(!pay(p))return;b.cat={n:petName('katze'),col:pick(['#3a3640','#e8a84a','#f2ead8','#8a8494'])};news(EN?`${tr(DB(b).n)} now has a shop cat: ${b.cat.n}.`:`${DB(b).n} hat jetzt eine Ladenkatze: ${b.cat.n}.`);save();rerender()})},true);

// ----- Gewerbe einrichten (5.84, Finn): Wände, Teppich, Vorhänge, Wandschmuck, Licht aus der Möbelliste; je Stück +1 % Leistung, zusammen höchstens +4 % -----
// Licht nur Stehlampe (M) und Lüster (H): die übrigen Lampen stehen auf dem Esstisch, den es im Gewerbe nicht gibt.
const WSLOTS=[['tapete','Wände'],['boden','Teppich'],['vorhang','Vorhänge'],['wand','Wandschmuck'],['licht','Licht']],WMAX=4;
// 5.90: Gewerbe haben nur noch eigene Stücke (Wände, Teppich usw. aus den Wohnhäusern gab es dort bis 5.89)
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);try{if(!r.m||DB(b).kind!=='work')return r;const n=gCount(b);if(n){const k=Math.min(WMAX,n);r.m*=1+.01*k;r.f.push(LANG==='en'?`Furnishing (${n} ${n===1?'piece':'pieces'}): +${k} %${n>k?' (most there is)':''}`:`Einrichtung (${n} ${n===1?'Stück':'Stücke'}): +${k} %${n>k?' (mehr geht nicht)':''}`)}}catch(e){}return r}}

// ===== 5.88 (Finn) =====
// Türen: Wer in ein Gebäude geht, läuft bis an die gezeichnete Tür (core.js nimmt doorAt für den letzten Wegpunkt), statt schon in der Feldmitte davor zu verschwinden.
let DOORM=null,DOORK='';
function doorAt(w){const k=netVer+':'+S.b.length;if(k!==DOORK){DOORK=k;DOORM=new Map();for(const b of S.b){if(!b.ent||!built(b))continue;let d=null;try{d=doorPt(b)}catch(e){}if(!d)continue;const cx=b.ent[0]+.5,cy=b.ent[1]+.5,dx=cx-d[0],dy=cy-d[1],l=Math.hypot(dx,dy);if(l>1.3)continue;DOORM.set(b.ent[0]+','+b.ent[1],l>.01?[d[0]+dx/l*.08,d[1]+dy/l*.08]:d)}}
 return DOORM.get(w[0]+','+w[1])||null}
// Klo: Kate und Bauernhaus brauchen das Klohäuschen. Landvilla, Fachwerkhaus und Gutshaus haben ein Klo im Haus; neu gebaut stehen sie ohne Häuschen da (b.noKlo),
// ein Gäste-Plumpsklo lässt sich kaufen und wieder abbauen. Wer ausbaut oder ein älteres Haus hat, behält sein Häuschen, darf es aber abbauen.
const INDOOR=new Set(['villa','fachwerk','gutshaus','talkapitaen']);
const kloIndoor=h=>!!(h&&(INDOOR.has(h.type)||h.kloIn));
const kloName=(h,lv)=>kloIndoor(h)?(LANG==='en'?'Guest ':'Gäste-')+KLO[lv].n:KLO[lv].n;
const kloPrice=()=>Math.round(25*priceI());
{const o=kloEnsure;kloEnsure=function(h,tree){if(h&&h.noKlo&&kloIndoor(h))return;return o(h,tree)}}
{const o=placeB;placeB=function(type,...a){const b=o(type,...a);try{if(INDOOR.has(type)&&!ghostMovesKlo){b.noKlo=1;if(b.yard){b.yard=b.yard.filter(y=>y.t!=='klohaus');YVER=''}}}catch(e){}return b}}
let ghostMovesKlo=false;
{const o=kloGhostMsg;kloGhostMsg=function(g){if(INDOOR.has(g.type)&&(!g.mv||!kloOf(g.mv)))return'';return o(g)}}
// Ausbau zur Landvilla oder zum Gutshaus: Häuschen bleibt, kein noKlo
function kloNoneHtml(b){const EN=LANG==='en',p=kloPrice();return`<h3>${EN?'Privy':'Abort'}</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${EN?'Indoor toilet':'Klo im Haus'}</b><span>${b.kloIn&&!b.wc?(EN?'Not placed yet: tap “Place toilet corner”. ':'Noch nicht gesetzt: tippe auf „Klo-Ecke setzen“. '):''}${EN?`The ${tr(DB(b).n)} has its toilet inside. A guest privy in the garden is optional.`:`${DB(b).n} hat das Klo im Haus. Ein Gäste-Plumpsklo im Garten ist freiwillig.`}</span></div><div class="row" style="margin:0;flex-direction:column;gap:4px"><button class="btn light" data-klobuild${S.pts<p?' disabled':''}>${EN?'Guest privy':'Gäste-Plumpsklo'} · ${p}</button>${b.kloIn?`<button class="btn light" data-wcmv>${b.wc?(EN?'Move toilet corner':'Klo-Ecke verschieben'):(EN?'Place toilet corner':'Klo-Ecke setzen')}</button>`:''}</div></div>`}
document.addEventListener('click',e=>{const x=e.target.closest('[data-klobuild],[data-klorem]');if(!x||window.VISIT)return;e.stopPropagation();const b=byId(roomB),EN=LANG==='en';if(!b||!kloIndoor(b))return;
 if(x.hasAttribute('data-klobuild')){const p=kloPrice();cfAsk(EN?`Build a guest privy for <b>${p}</b> points?`:`Wirklich kaufen?<br><b>Gäste-Plumpsklo</b> · ${p} Punkte`,()=>{const sp=kloSpot(b)||kloSpot(b,true);if(!sp){toast(EN?'No room next to the house.':'Am Haus ist kein Platz dafür.');return}if(!pay(p))return;delete b.noKlo;b.klo=0;const i=ix(sp[0],sp[1]);TREE[i]=0;b.yard=b.yard||[];b.yard.push({t:'klohaus',x:sp[0],y:sp[1]});YVER='';save();rerender()});return}
 cfAsk(EN?'Remove the guest privy? The toilet in the house stays.':'Gäste-Klohäuschen wirklich abbauen? Das Klo im Haus bleibt.',()=>{b.yard=(b.yard||[]).filter(y=>y.t!=='klohaus');YVER='';b.noKlo=1;b.klo=0;save();rerender()})},true);

// ===== 5.89 (Finn): Eigene Einrichtung für jedes Gewerbe =====
// Jedes Gewerbe hat 4 Plätze (Wand rechts, Wand links, zwei Bodenplätze) mit je 2–3 passenden Stücken zur Wahl: 10 Stücke je Gewerbe.
// Pro Platz steht immer nur ein Stück (entweder-oder). Jedes Stück +1 % Leistung; zusammen mit Wänden, Teppich usw. höchstens +4 %.
const GSL=[['WR','Wand rechts','Right wall'],['WL','Wand links','Left wall'],['F1','Ecke vorn','Front corner'],['F2','Seite','Side']];
const GSLP={WR:36,WL:28,F1:32,F2:24};
const GCAT_RAW={
ackerhof:'Erntekranz=kranz:aehre|Bild vom Kornfeld=bild:land|Wandkalender=kalender;Wanduhr=uhr|Zunftschild mit Ähre=zunft:aehre;Kartoffelkorb=korb:kartoffel|Saatkiste=kiste:korn|Milchkanne=kanne;Holzschemel=hocker|Topfgeranie=blume:rot',
hof:'Glückshufeisen=hufeisen|Bild von der Weide=bild:tier|Stallkalender=kalender;Wanduhr=uhr|Kuhglocke an der Wand=glocke;Milchkanne=kanne|Heukorb=korb:heu|Melkschemel=hocker;Futtereimer=eimer:holz|Strohballen=ballen',
schaefer:'Bild mit Schafherde=bild:tier|Zunftschild mit Schaf=zunft:schaf|Wandkalender=kalender;Wanduhr=uhr|Leithammel-Glocke=glocke;Wollkorb=korb:wolle|Wollsack=sack:wolle|Scherschemel=hocker;Wassereimer=eimer:holz|Strohballen=ballen',
holzf:'Zunftschild mit Axt=zunft:axt|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Hirschgeweih=geweih;Holzkorb mit Scheiten=korb:holz|Holzschemel=hocker|Werkzeugkiste=kiste:werkzeug;Eiserner Ofen=ofen|Tannengrün im Krug=blume:tanne',
fischer:'Zunftschild mit Fisch=zunft:fisch|Bild vom See=bild:see|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Fischkorb=korb:fisch|Wassereimer=eimer:holz|Kiste mit Netz=kiste:netz;Holzschemel=hocker|Kleiderständer mit Öljacke=staender',
imker:'Zunftschild mit Biene=zunft:biene|Bild mit Blumenwiese=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Honiggläsern=regal:honig;Honigkorb=korb:honig|Topfblumen für die Bienen=blume:gelb|Holzschemel=hocker;Kiste mit Wachs=kiste:wachs|Gießkanne=giess',
muehle:'Zunftschild mit Mühlrad=zunft:rad|Bild vom Mühlbach=bild:see|Wandkalender=kalender;Wanduhr=uhr|Mehlsieb an der Wand=sieb;Mehlsack=sack:mehl|Kornkorb=korb:korn|Holzschemel=hocker;Mehlkiste=kiste:mehl|Besen=besen',
baecker:'Zunftschild mit Brot=zunft:brot|Bild vom Kornfeld=bild:land|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Gewürzdosen=regal:dosen;Brotkorb=korb:brot|Mehlsack=sack:mehl|Holzschemel=hocker;Besen=besen|Topfgeranie=blume:rot',
koehler:'Zunftschild mit Tanne=zunft:tanne|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Hirschgeweih=geweih;Kohlenkorb=korb:kohle|Kohlensack=sack:kohle|Holzschemel=hocker;Wassereimer=eimer:holz|Besen=besen',
abriss:'Bauplan an der Wand=karte:plan|Zunftschild mit Hammer=zunft:hammer|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Werkzeugkiste=kiste:werkzeug|Kalkeimer=eimer:kalk|Holzschemel=hocker;Ziegelstapel=stapel:ziegel|Besen=besen',
schmiede:'Zunftschild mit Hufeisen=zunft:hufeisen|Bild vom Dorf=bild:dorf|Wandkalender=kalender;Wanduhr=uhr|Glückshufeisen=hufeisen;Kohlenkorb=korb:kohle|Löscheimer=eimer:holz|Wasserfass=fass;Holzschemel=hocker|Werkzeugkiste=kiste:werkzeug',
saege:'Zunftschild mit Sägeblatt=zunft:saege|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Holzkorb mit Scheiten=korb:holz|Werkzeugkiste=kiste:werkzeug|Holzschemel=hocker;Besen=besen|Sack mit Sägemehl=sack:spaene',
schreiner:'Zunftschild mit Hammer=zunft:hammer|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Werkzeugkiste=kiste:werkzeug|Holzkorb mit Scheiten=korb:holz|Holzschemel=hocker;Besen=besen|Topfpflanze=pflanze',
toepfer:'Zunftschild mit Krug=zunft:krug|Bild mit Blumen=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Zierteller an der Wand=teller;Kiste mit Ton=kiste:ton|Wassereimer=eimer:holz|Holzschemel=hocker;Blumen im Tonkrug=blume:rot|Besen=besen',
kontor:'Landkarte=karte:land|Bild mit Segelboot=bild:boot|Wandkalender=kalender;Wanduhr=uhr|Gerahmte Urkunde=urkunde;Globus=globus|Aktenkiste=kiste:papier|Gummibaum=pflanze;Schirmständer=schirm|Geldtruhe=truhe',
kraemer:'Zunftschild mit Waage=zunft:waage|Bild vom Dorf=bild:dorf|Wandkalender=kalender;Wanduhr=uhr|Wandspiegel=spiegel;Apfelkorb=korb:apfel|Kartoffelsack=sack:kartoffel|Eierkorb=korb:eier;Besen=besen|Topfgeranie=blume:rot',
steinbruch:'Zunftschild mit Hammer=zunft:hammer|Bild von den Bergen=bild:berg|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Werkzeugkiste=kiste:werkzeug|Wassereimer=eimer:holz|Holzschemel=hocker;Wasserfass=fass|Besen=besen',
brauerei:'Zunftschild mit Krug=zunft:krug|Bild von den Feldern=bild:land|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Krügen=regal:kruege;Hopfensack=sack:hopfen|Korb mit Gerste=korb:korn|Holzschemel=hocker;Kleines Fass=fass|Besen=besen',
weberei:'Zunftschild mit Weberschiffchen=zunft:schiffchen|Bild mit Blumen=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Garnbord an der Wand=regal:garn;Wollkorb=korb:wolle|Garnkorb=korb:garn|Holzschemel=hocker;Stoffballen=stapel:stoff|Topfpflanze=pflanze',
pfarrhaus:'Bild von der Kirche=bild:kirche|Kranz an der Wand=kranz:gruen|Wandkalender=kalender;Wanduhr=uhr|Gerahmter Bibelspruch=urkunde;Gummibaum=pflanze|Lilien im Topf=blume:weiss|Holzschemel=hocker;Schirmständer=schirm|Truhe=truhe',
fischerei:'Zunftschild mit Fisch=zunft:fisch|Bild mit Fischerboot=bild:boot|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Fischkorb=korb:fisch|Fass mit Salzheringen=fass|Wassereimer=eimer:holz;Holzschemel=hocker|Kleiderständer mit Öljacke=staender',
raeucherei:'Zunftschild mit Fisch=zunft:fisch|Bild vom See=bild:see|Wandkalender=kalender;Wanduhr=uhr|Wacholderkranz=kranz:gruen;Korb mit Buchenspänen=korb:spaene|Salzfass=fass|Holzschemel=hocker;Wassereimer=eimer:holz|Besen=besen',
bootsbauer:'Bild vom Segelboot=bild:boot|Bootsplan an der Wand=karte:plan|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Werkzeugkiste=kiste:werkzeug|Teerfass=fass:teer|Holzschemel=hocker;Taurolle=rolle|Besen=besen',
flusshafen:'Flusskarte=karte:land|Bild vom Fluss=bild:see|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Frachtkiste=kiste:zu|Taurolle=rolle|Wasserfass=fass;Holzschemel=hocker|Besen=besen',
arzt:'Bild von den Bergen=bild:berg|Sehtafel=sehtafel|Wandkalender=kalender;Wanduhr=uhr|Gerahmtes Diplom=urkunde;Gummibaum=pflanze|Schirmständer=schirm|Wartebank=bank;Wäschekorb=korb:waesche|Holzschemel=hocker',
apotheke:'Zunftschild mit Mörser=zunft:moerser|Bild mit Heilkräutern=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Kräutertöpfen=regal:kraeuter;Kräuterkorb=korb:kraeuter|Gummibaum=pflanze|Holzschemel=hocker;Schirmständer=schirm|Arzneitruhe=truhe',
post:'Schild mit Posthorn=zunft:posthorn|Landkarte=karte:land|Wandkalender=kalender;Wanduhr=uhr|Bild vom Dorf=bild:dorf;Korb mit Briefen=korb:briefe|Postsack=sack:post|Holzschemel=hocker;Schirmständer=schirm|Topfpflanze=pflanze',
jaeger:'Bild vom Wald=bild:wald|Schild mit Jagdhorn=zunft:posthorn|Wandkalender=kalender;Wanduhr=uhr|Rehgeweih=geweih;Munitionskiste=kiste:zu|Holzkorb mit Scheiten=korb:holz|Holzschemel=hocker;Hundenapf=napf|Eiserner Ofen=ofen',
papiermuehle:'Zunftschild mit Feder=zunft:feder|Bild vom Mühlbach=bild:see|Wandkalender=kalender;Wanduhr=uhr|Gerahmte Meisterurkunde=urkunde;Papierstapel=stapel:papier|Lumpenkorb=korb:lumpen|Holzschemel=hocker;Besen=besen|Wassereimer=eimer:holz',
zeitung:'Gerahmte erste Ausgabe=zeitung|Landkarte=karte:land|Wandkalender=kalender;Wanduhr=uhr|Bild vom Dorf=bild:dorf;Papierstapel=stapel:papier|Korb mit Zeitungen=korb:zeitung|Holzschemel=hocker;Schirmständer=schirm|Gummibaum=pflanze'};
