// ---------- Zeichnen: Welt (Comic-Stil um 1900) ----------
let LW=1.6;
const sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const hex=h=>h[0]!=='#'?h.match(/[\d.]+/g).slice(0,3).map(Number):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function mix(a,b,t){const A=hex(a),B=hex(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`}
function pf(c,p,fill,st=true){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}}
function ln(c,a,b,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
function el(c,x,y,rx,ry,fill,st=true){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,6.2832);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}}
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
let NODOOR=false,BACK=false,HSNOW=null;let MIRV=1;try{if(localStorage.getItem('frostwald_mir')==='1')MIRV=-1}catch(e){}
const isoP=(cx,cy)=>(a,b,z)=>[cx+(a-b)*HW*MIRV,cy+(a+b)*HH-z];
const daylight=h=>{const[r,s2]=SUNT[SEA];return sm(r-.6,r+.8,h)*(1-sm(s2-.8,s2+.6,h))};
const SNO=()=>SNOWV>.5;
const GRASS=[['#eef3fa','#e6edf6'],['#a8c98a','#9cbf7e'],['#93bf6c','#86b360'],['#c4b87a','#b8a96a']];
const W2=(fx,fy)=>[(fx-fy)*HW*MIRV,(fx+fy)*HH];
function box(c,P,x0,y0,x1,y1,z0,z1,top,l,r){pf(c,[P(x0,y1,z0),P(x1,y1,z0),P(x1,y1,z1),P(x0,y1,z1)],l);pf(c,[P(x1,y0,z0),P(x1,y1,z0),P(x1,y1,z1),P(x1,y0,z1)],r);if(top)pf(c,[P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],top)}
function cyl(c,x,y,r,h,col,top){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,r*.5,0,0,Math.PI);c.lineTo(x-r,y-h);c.ellipse(x,y-h,r,r*.5,0,Math.PI,0,true);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,x,y-h,r,r*.5,top||'#f4f8fd')}
function face(P,f,side){const[x0,y0,x1,y1]=f;return side==='L'?(u0,u1,z0,z1)=>[P(u0,y1,z0),P(u1,y1,z0),P(u1,y1,z1),P(u0,y1,z1)]:(u0,u1,z0,z1)=>[P(x1,u1,z0),P(x1,u0,z0),P(x1,u0,z1),P(x1,u1,z1)]}
function windowQ(c,Q,w,lit,L,det,sh,cur,dec){const[u0,u1,z0,z1]=w;
 if(sh&&dec<3){pf(c,Q(u0-.13,u0-.02,z0,z1),sh);pf(c,Q(u1+.02,u1+.13,z0,z1),sh)}
 pf(c,Q(u0-.03,u1+.03,z0-1.5,z1+1.5),dec?'#c9bba2':'#f7f1e6');const g=Q(u0,u1,z0,z1);
 if(dec){pf(c,g,'#3a3040',false);ln(c,g[0],g[2],'#8a6a48',LW*1.8);ln(c,g[1],g[3],'#8a6a48',LW*1.8);pf(c,g,null);return}
 pf(c,g,lit>.05?mix('#41507a','#ffd57e',lit):'#8fb6dd',false);
 if(lit<.3){c.fillStyle='rgba(255,255,255,.45)';c.beginPath();const a=lerp(g[0],g[3],.35),b=lerp(g[0],g[1],.4);c.moveTo(g[3][0],g[3][1]);c.lineTo(a[0],a[1]);c.lineTo(b[0],b[1]);const q=lerp(g[3],g[2],.4);c.lineTo(q[0],q[1]);c.fill()}
 if(det&&cur){c.fillStyle=cur;for(const[s,e,o]of[[3,2,0],[2,3,1]]){c.beginPath();c.moveTo(g[s][0],g[s][1]);const m=lerp(g[s],g[e],.32),n2=lerp(g[s],g[o],.75);c.lineTo(m[0],m[1]);c.lineTo(n2[0],n2[1]);c.fill()}}
 const mu=(u0+u1)/2,mz=(z0+z1)/2;ln(c,Q(mu,mu,z0,z1)[0],Q(mu,mu,z0,z1)[3],'#f7f1e6',LW);ln(c,Q(u0,u1,mz,mz)[0],Q(u0,u1,mz,mz)[1],'#f7f1e6',LW*.8);
 pf(c,g,null);pf(c,Q(u0-.05,u1+.05,z0-3,z0-1),'#fbfdff');
 if(det&&w[4]){pf(c,Q(u0,u1,z0-6,z0-2.5),'#8a5236');c.fillStyle='#fbfdff';const q=Q(u0,u1,z0-3,z0-2.5);c.beginPath();c.moveTo(q[3][0],q[3][1]);c.quadraticCurveTo((q[3][0]+q[2][0])/2,q[3][1]-4,q[2][0],q[2][1]);c.fill()}
 if(L&&lit>.05)L.push([(g[0][0]+g[2][0])/2,(g[0][1]+g[2][1])/2,46,lit*.8])}
// Rückseite: statt der Tür ein kleines Fenster, darunter eine Regentonne
function backQ(c,Q,d,lit,L,det,dec){const[u0,u1,h]=d,m=(u0+u1)/2,w=Math.max(.12,(u1-u0)*.42);windowQ(c,Q,[m-w,m+w,h*.42,h*.86],lit,L,det,null,null,dec);
 if(!dec){const g=Q(u1+.06,u1+.3,0,0),p=lerp(g[0],g[1],.5);cyl(c,p[0],p[1]+2,4.2,8,'#7a4b2e',SNO()?'#f6f9fe':'#4a6a8a');ln(c,[p[0]-4.2,p[1]-1],[p[0]+4.2,p[1]-1],'#3a2a20',LW*.8)}}
function doorQ(c,Q,d,lit,L,det,dec){if(NODOOR){if(BACK)backQ(c,Q,d,lit,L,det,dec);return}const[u0,u1,h,col]=d;pf(c,Q(u0-.03,u1+.03,0,h+2),'#f7f1e6');pf(c,Q(u0,u1,0,h),col||'#6a3a26');
 for(let k=1;k<3;k++){const a=Q(u0+(u1-u0)*k/3,u0+(u1-u0)*k/3,0,h);ln(c,a[0],a[3],'rgba(0,0,0,.2)',LW*.6)}
 if(dec){const q=Q(u0-.04,u1+.04,h*.4,h*.6);pf(c,q,'#c9a47a');return}
 const kn=lerp(Q(u0,u1,h*.45,h*.45)[0],Q(u0,u1,h*.45,h*.45)[1],.82);el(c,kn[0],kn[1],1.1,1.1,'#e8b84a',false);pf(c,Q(u0-.1,u1+.1,0,2.5),'#fbfdff');
 if(det){const l=Q(u1+.06,u1+.13,h+2,h+7);pf(c,l,lit>.05?'#ffe7a0':'#e8e0c6');if(L&&lit>.05)L.push([(l[0][0]+l[2][0])/2,(l[0][1]+l[2][1])/2,60,lit])}}
function roof(c,P,f,z,rh,ridge,col,mid,det,dec){const[x0,y0,x1,y1]=f,o=.12,sw=ridge==='y',SN=SNO(),bw=SN?'#fbfdff':'#6a4630';
 const Q=sw?(a,b,zz)=>P(b,a,zz):(a,b,zz)=>P(a,b,zz);const A0=sw?y0:x0,A1=sw?y1:x1,B0=sw?x0:y0,B1=sw?x1:y1,bm=(B0+B1)/2;
 if(dec>=2)col=mix(col,'#4a4050',.45);
 pf(c,[Q(A0-o,B0-o,z-3),Q(A1+o,B0-o,z-3),Q(A1+o,bm,z+rh),Q(A0-o,bm,z+rh)],dec>=2?'#8a8090':SN?'#d3e0ef':mix(col,'#000000',.3));
 pf(c,[Q(A1,B0,z),Q(A1,B1,z),Q(A1,bm,z+rh)],sw?(c._wl||'#ddd'):(c._wr||'#ccc'));
 if(det&&!dec){const g=[Q(A1,B0,z),Q(A1,B1,z),Q(A1,bm,z+rh)],m=[(g[0][0]+g[1][0]+g[2][0]*1.4)/3.4,(g[0][1]+g[1][1]+g[2][1]*1.4)/3.4];el(c,m[0],m[1],3,3.6,'#8fb6dd')}
 pf(c,[Q(A1+o,B0-o,z-3),Q(A1+o,bm,z+rh),Q(A1+o,bm,z+rh+3),Q(A1+o+.001,B0-o,z)],bw);
 if(mid)mid();
 const R0=Q(A0-o,bm,z+rh),R1=Q(A1+o,bm,z+rh),E1=Q(A1+o,B1+o,z-3),E0=Q(A0-o,B1+o,z-3);pf(c,[R0,R1,E1,E0],col);
 c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=LW*.8;for(const t of[.2,.4,.6,.8]){const a=lerp(R0,E0,t),b=lerp(R1,E1,t);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
 if(SN){const sn=dec>=2?.45:.78,s0=lerp(R0,E0,sn),s1=lerp(R1,E1,sn);c.beginPath();c.moveTo(R0[0],R0[1]-1.5);c.lineTo(R1[0],R1[1]-1.5);c.lineTo(s1[0],s1[1]);
 const n=7;for(let i=n;i>0;i--){const a=lerp(s0,s1,i/n),b=lerp(s0,s1,(i-1)/n),m=lerp(a,b,.5);c.quadraticCurveTo(m[0],m[1]+5.5,b[0],b[1])}c.closePath();c.fillStyle='#f6f9fe';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 c.fillStyle='rgba(160,190,225,.5)';c.beginPath();const t0=lerp(R0,s0,.55),t1=lerp(R1,s1,.55);c.moveTo(t0[0],t0[1]);c.lineTo(t1[0],t1[1]);c.lineTo(s1[0],s1[1]);c.lineTo(s0[0],s0[1]);c.fill()}
 if(dec>=2){for(const t of[.3,.65]){const a=lerp(lerp(R0,R1,t),lerp(E0,E1,t),.62),b=lerp(lerp(R0,R1,t+.12),lerp(E0,E1,t+.12),.8);pf(c,[a,[b[0],a[1]+2],b,[a[0]-2,b[1]-1]],'#2b2238',false)}}
 pf(c,[Q(A1+o,bm,z+rh),Q(A1+o,B1+o,z-3),Q(A1+o,B1+o,z),Q(A1+o,bm,z+rh+3)],bw);
 if(!dec&&SN){c.fillStyle='#d6eefb';c.strokeStyle=OUT;c.lineWidth=LW*.6;for(let i=0;i<9;i++){const t=(i+.5)/9,a=lerp(E0,E1,t),l=3+((i*7)%4)*1.4;c.beginPath();c.moveTo(a[0]-1.5,a[1]+.5);c.lineTo(a[0]+1.5,a[1]+.5);c.lineTo(a[0],a[1]+l);c.closePath();c.fill();if(det)c.stroke()}}}
function chimney(c,P,a,b,z0,z1,smoke){box(c,P,a,b,a+.14,b+.14,z0,z1,'#2b2238','#b45a42','#8a3f2e');pf(c,[P(a-.02,b-.02,z1),P(a+.16,b-.02,z1),P(a+.16,b+.16,z1),P(a-.02,b+.16,z1)],SNO()?'#fbfdff':'#3a3436');if(smoke)smoke(P(a+.07,b+.07,z1+3))}
// 6.27 (Finn): Schilder ohne Schrift, nur mit Zunftzeichen (Schrift ist keine Sprache für alle)
const SIGNICO={'Bäckerei':'brezel','Apotheke':'moerser','Brauerei':'krug','Kontor':'muenze','Kramladen':'waage','Post':'horn','Rathaus':'wappen','Schule':'tafel','Tanzsaal':'note','Lieder':'note','Anker':'anker','Hafen':'anker','Arzt':'kreuz','Boote':'boot','Bote':'brief','Feuerwehr':'flamme','Fisch':'fisch','Gasthaus':'krug','Papier':'blatt','Schmied':'hufeisen','Schreiner':'saege'};
function signIcon(c,k,col,s){c.save();c.scale(s,s);c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.fillStyle=col;c.lineWidth=.55;const P=()=>{c.beginPath()};
 switch(k){
 case'brezel':P();c.moveTo(-.5,1.2);c.bezierCurveTo(-3,1,-2.8,-2,-.8,-1.6);c.bezierCurveTo(.4,-1.2,.6,.4,1.2,1);c.moveTo(.5,1.2);c.bezierCurveTo(3,1,2.8,-2,.8,-1.6);c.bezierCurveTo(-.4,-1.2,-.6,.4,-1.2,1);c.lineWidth=.8;c.stroke();break;
 case'moerser':P();c.moveTo(-2,-.6);c.lineTo(2,-.6);c.quadraticCurveTo(1.8,1.8,0,1.8);c.quadraticCurveTo(-1.8,1.8,-2,-.6);c.fill();P();c.moveTo(.4,-.4);c.lineTo(1.8,-2.6);c.lineWidth=.7;c.stroke();break;
 case'krug':c.fillRect(-1.6,-1.8,2.6,3.6);P();c.arc(1.4,0,1,-1.3,1.3);c.lineWidth=.6;c.stroke();c.globalAlpha=.6;c.fillRect(-1.8,-2.4,3,.8);break;
 case'muenze':for(const[x,y]of[[-1,.6],[1,.6],[0,-.8]]){P();c.ellipse(x,y,1.2,.6,0,0,6.283);c.fill()}break;
 case'waage':P();c.moveTo(0,-2.2);c.lineTo(0,1.8);c.moveTo(-2.2,-1.4);c.lineTo(2.2,-1.4);c.moveTo(-1.2,1.8);c.lineTo(1.2,1.8);c.stroke();for(const x of[-1.8,1.8]){P();c.moveTo(x-1,.2);c.lineTo(x+1,.2);c.lineTo(x,-1.4);c.closePath();c.stroke()}break;
 case'horn':P();c.arc(0,0,1.6,.3,5.8);c.lineWidth=.6;c.stroke();P();c.moveTo(1.5,-.6);c.lineTo(2.6,-1.4);c.lineTo(2.6,.2);c.closePath();c.fill();break;
 case'wappen':P();c.moveTo(-1.8,-2);c.lineTo(1.8,-2);c.lineTo(1.8,0);c.quadraticCurveTo(1.6,1.8,0,2.4);c.quadraticCurveTo(-1.6,1.8,-1.8,0);c.closePath();c.fill();break;
 case'tafel':c.fillRect(-2.2,-1.6,4.4,3);c.globalAlpha=.35;c.fillStyle='#000';c.fillRect(-1.6,-1,3.2,1.8);break;
 case'note':P();c.ellipse(-.8,1.4,1,.7,-.4,0,6.283);c.fill();P();c.moveTo(.1,1.2);c.lineTo(.1,-2.2);c.quadraticCurveTo(1.4,-1.6,1.6,-.4);c.lineWidth=.6;c.stroke();break;
 case'anker':P();c.moveTo(0,-2.2);c.lineTo(0,2);c.moveTo(-1,-1.2);c.lineTo(1,-1.2);c.moveTo(-1.8,.6);c.quadraticCurveTo(-1.4,2.2,0,2);c.quadraticCurveTo(1.4,2.2,1.8,.6);c.stroke();P();c.arc(0,-2.2,.5,0,6.283);c.stroke();break;
 case'kreuz':c.fillRect(-.7,-2,1.4,4);c.fillRect(-2,-.7,4,1.4);break;
 case'boot':P();c.moveTo(-2.4,.4);c.lineTo(2.4,.4);c.lineTo(1.6,1.6);c.lineTo(-1.6,1.6);c.closePath();c.fill();P();c.moveTo(0,.4);c.lineTo(0,-2.2);c.lineTo(1.6,0);c.closePath();c.fill();break;
 case'brief':c.lineWidth=.5;c.strokeRect(-2,-1.3,4,2.6);P();c.moveTo(-2,-1.3);c.lineTo(0,.2);c.lineTo(2,-1.3);c.stroke();break;
 case'flamme':P();c.moveTo(0,-2.4);c.quadraticCurveTo(2,0,1.2,1.6);c.quadraticCurveTo(0,2.4,-1.2,1.6);c.quadraticCurveTo(-2,0,0,-2.4);c.fill();break;
 case'fisch':P();c.ellipse(-.3,0,1.8,1,0,0,6.283);c.fill();P();c.moveTo(1.2,0);c.lineTo(2.4,-1);c.lineTo(2.4,1);c.closePath();c.fill();break;
 case'blatt':c.fillRect(-1.5,-2,3,4);c.globalAlpha=.4;c.fillStyle='#000';for(let i=0;i<3;i++)c.fillRect(-1,-1.2+i*1,2,.3);break;
 case'hufeisen':P();c.arc(0,-.2,1.6,Math.PI*.15,Math.PI*.85,true);c.lineWidth=.9;c.stroke();break;
 case'saege':P();c.moveTo(-2.2,-.4);c.lineTo(2,-.4);c.lineTo(2,.6);for(let x=2;x>-2.2;x-=.6)c.lineTo(x-.3,1.1),c.lineTo(x-.6,.6);c.closePath();c.fill();c.fillRect(-3,-.9,1,1.6);break;
 default:P();c.arc(0,0,1.4,0,6.283);c.fill()}
 c.restore()}
function sign(c,P,f,side,u,z,txt,bg,fg){if(BACK)return;const Q=face(P,f,side),q=Q(u[0],u[1],z,z+7);pf(c,q,bg);c.save();const a=q[3],b=q[2];c.translate((a[0]+b[0])/2,(a[1]+b[1])/2+3.4);c.transform(1,(side==='L'?.5:-.5)*MIRV,0,1,0,0);
 signIcon(c,SIGNICO[txt],fg,1.05);c.restore()}
function hangSign(c,p,txt,col){if(BACK)return;ln(c,p,[p[0]-9,p[1]+4.5],OUT,LW*1.4);const q=[[p[0]-15,p[1]+5],[p[0]-3,p[1]+11],[p[0]-3,p[1]+19],[p[0]-15,p[1]+13]];pf(c,q,col||'#8a5236');
 c.save();c.translate(p[0]-9,p[1]+11.5);c.transform(1,.5,0,1,0,0);signIcon(c,SIGNICO[txt],'#ffe7a0',1);c.restore()}
function bodyB(c,P,s,lit,L,det,smoke,dec){const f=s.f,[x0,y0,x1,y1]=f;let h=s.h;c._wl=s.wl;c._wr=s.wr;if(dec)lit=0;
 pf(c,[P(x0,y0,0),P(x1+.45,y0,0),P(x1+.45,y1+.2,0),P(x0,y1+.2,0)],'rgba(70,95,150,.2)',false);
 if(s.pre)s.pre();
 if(dec>=3){const jag=(a,b,side)=>{const pts=[];for(let i=0;i<=6;i++){const t=i/6,zz=h*(.35+.25*hsh(i,a+b));pts.push(side==='L'?P(a+(b-a)*t,y1,zz):P(x1,a+(b-a)*t,zz))}return pts};
  pf(c,[P(x0,y1,0),P(x1,y1,0),...jag(x0,x1,'L').reverse()],mix(s.wl,'#6a6070',.35));pf(c,[P(x1,y0,0),P(x1,y1,0),...jag(y0,y1,'R').reverse()],mix(s.wr,'#5a5060',.35));
  for(let k=0;k<5;k++){const p=P(x0+(x1-x0)*hsh(k,1),y0+(y1-y0)*hsh(1,k),0);el(c,p[0],p[1]-2,5,3,'#9a94a0')}el(c,...P((x0+x1)/2,(y0+y1)/2,0),18,7,'#f6f9fe',false);return}
 pf(c,[P(x0,y1,0),P(x1,y1,0),P(x1,y1,h),P(x0,y1,h)],s.wl);pf(c,[P(x1,y0,0),P(x1,y1,0),P(x1,y1,h),P(x1,y0,h)],s.wr);
 if(s.pat==='plank')for(let z=5;z<h;z+=5){ln(c,P(x0,y1,z),P(x1,y1,z),'rgba(40,20,10,.22)',LW*.7);ln(c,P(x1,y0,z),P(x1,y1,z),'rgba(40,20,10,.22)',LW*.7)}
 if(s.pat==='log'){for(let z=4;z<h;z+=4.5){ln(c,P(x0,y1,z),P(x1,y1,z),'rgba(40,20,10,.35)',LW*1.1);ln(c,P(x1,y0,z),P(x1,y1,z),'rgba(40,20,10,.35)',LW*1.1)}if(det)for(let z=2;z<h;z+=4.5){const p=P(x1+.04,y1+.04,z);el(c,p[0],p[1],2,1.8,'#c99a6a')}}
 if(s.pat==='vplank'){for(let u=x0+.12;u<x1;u+=.12)ln(c,P(u,y1,0),P(u,y1,h),'rgba(40,10,10,.25)',LW*.7);for(let v=y0+.12;v<y1;v+=.12)ln(c,P(x1,v,0),P(x1,v,h),'rgba(40,10,10,.25)',LW*.7)}
 if(s.pat==='stone'&&det){for(let z=4;z<h;z+=5)for(let u=x0;u<x1;u+=.22){const q=P(u+((z/5|0)%2)*.11,y1,z);el(c,q[0],q[1],3.4,1.5,'rgba(0,0,0,.08)',false)}}
 if(s.pat==='brick'&&det){for(let z=3;z<h;z+=3)ln(c,P(x0,y1,z),P(x1,y1,z),'rgba(80,20,10,.25)',LW*.5)}
 if(s.pat==='fach'){const bc='#5a3424',w=LW*1.5,zm=h*.52;for(let k=0;k<=3;k++)ln(c,P(x0+(x1-x0)*k/3,y1,0),P(x0+(x1-x0)*k/3,y1,h),bc,w);for(const v of[y0,(y0+y1)/2,y1])ln(c,P(x1,v,0),P(x1,v,h),bc,w);
  ln(c,P(x0,y1,zm),P(x1,y1,zm),bc,w);ln(c,P(x1,y0,zm),P(x1,y1,zm),bc,w);ln(c,P(x0,y1,h-1),P(x1,y1,h-1),bc,w);ln(c,P(x1,y0,h-1),P(x1,y1,h-1),bc,w);
  if(det){ln(c,P(x0,y1,zm),P(x0+(x1-x0)/3,y1,h-1),bc,w*.8);ln(c,P(x1,y0,zm),P(x1,(y0+y1)/2,h-1),bc,w*.8)}}
 if(s.pl)box(c,P,x0,y0,x1,y1,0,s.pl,null,'#9a97a3','#76737f');
 if(SNO()){c.fillStyle='#fbfdff';c.beginPath();c.moveTo(...P(x0,y1,0));for(let i=0;i<=6;i++){const p=P(x0+(x1-x0)*i/6,y1,2.5+(i%2)*1.8);c.lineTo(p[0],p[1])}c.lineTo(...P(x1,y1,0));c.closePath();c.fill()}
 const QL=face(P,f,'L'),QR=face(P,f,'R');
 if(BACK&&!s.bk){s.bk=1;const sx=x0+x1,sy=y0+y1,fl=k=>w=>[k-w[1],k-w[0],...w.slice(2)];if(s.wl2)s.wl2=s.wl2.map(fl(sx));if(s.wr2)s.wr2=s.wr2.map(fl(sy));if(s.ch)s.ch=(s.ridge||'x')==='y'?[s.ch[0],sy-s.ch[1]-.14]:[sx-s.ch[0]-.14,s.ch[1]];if(s.mid0)s.mid0=null;if(s.dl)s.dl=fl(sx)(s.dl);if(s.dr)s.dr=fl(sy)(s.dr)}
 for(const w of s.wl2||[])windowQ(c,QL,w,lit,L,det,s.sh,s.cur,dec);for(const w of s.wr2||[])windowQ(c,QR,w,lit,L,det,s.sh,s.cur,dec);
 if(s.dl)doorQ(c,QL,s.dl,lit,L,det,dec);if(s.dr)doorQ(c,QR,s.dr,lit,L,det,dec);
 if(s.mid0)s.mid0(QL,QR);if(s.mid1)s.mid1(QL,QR);
 if(s.flat){pf(c,[P(x0,y0,h),P(x1,y0,h),P(x1,y1,h),P(x0,y1,h)],'#f6f9fe')}
 else roof(c,P,f,h,s.rh,s.ridge||'x',s.rc,s.ch&&!dec?()=>chimney(c,P,s.ch[0],s.ch[1],h+4,h+s.rh+8,smoke):null,det,dec);
 if(s.post)s.post(QL,QR);
 if(dec===1&&!NODOOR){const d=s.dl?QL(s.dl[0]-.1,s.dl[1]+.1,s.dl[2]*.5,s.dl[2]*.5+6):s.dr?QR(s.dr[0]-.1,s.dr[1]+.1,s.dr[2]*.5,s.dr[2]*.5+6):null;if(d){pf(c,d,'#f2e4c4')}}}
// Requisiten
function hay(c,x,y){cyl(c,x,y,5,7,'#e3c066',SNO()?'#f6f9fe':'#d9b858')}
function barrel(c,x,y){cyl(c,x,y,3.6,8,'#9a6a40','#7a4b2e');ln(c,[x-3.6,y-2.5],[x+3.6,y-2.5],OUT,LW*.6);ln(c,[x-3.6,y-5.5],[x+3.6,y-5.5],OUT,LW*.6);el(c,x,y-8,3.4,1.6,'#fbfdff',false)}
function sack(c,x,y){c.beginPath();c.moveTo(x-4,y);c.quadraticCurveTo(x-5,y-7,x-1.5,y-9);c.lineTo(x+1.5,y-9);c.quadraticCurveTo(x+5,y-7,x+4,y);c.closePath();c.fillStyle='#d8c49a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}
function logs(c,P,a0,b0,a1,b1,rows){for(let i=0;i<rows;i++)for(let j=0;j<rows-i;j++){const bb=b0+(j+.5+i*.5)*(b1-b0)/rows,z=2.8+i*5.2,p=P(a0,bb,z),q=P(a1,bb,z);
 c.fillStyle='#8a5a38';c.strokeStyle=OUT;c.lineWidth=LW;c.beginPath();c.moveTo(p[0],p[1]-2.8);c.lineTo(q[0],q[1]-2.8);c.lineTo(q[0],q[1]+2.8);c.lineTo(p[0],p[1]+2.8);c.fill();c.stroke();el(c,q[0],q[1],2.6,2.8,'#e0b57c')}
 pf(c,[P(a0,b0,rows*5.2+.5),P(a1,b0,rows*5.2+.5),P(a1,b1,3),P(a0,b1,3)],'rgba(246,249,254,.0)',false)}
function fence(c,P,pts){for(let k=0;k<pts.length;k++){const p=P(pts[k][0],pts[k][1],0);ln(c,p,[p[0],p[1]-10],OUT,LW*2.4);ln(c,p,[p[0],p[1]-10],'#8a5236',LW*1.1);c.fillStyle='#fbfdff';c.fillRect(p[0]-1.6,p[1]-12,3.2,2.2);
 if(k){const q=P(pts[k-1][0],pts[k-1][1],0);ln(c,[q[0],q[1]-7],[p[0],p[1]-7],'#8a5236',LW*1.3);ln(c,[q[0],q[1]-3.5],[p[0],p[1]-3.5],'#8a5236',LW*1.3)}}}
function skep(c,x,y){c.beginPath();c.moveTo(x-6,y);c.quadraticCurveTo(x-6,y-11,x,y-12);c.quadraticCurveTo(x+6,y-11,x+6,y);c.closePath();c.fillStyle='#d9a848';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 for(const k of[3,6,9])ln(c,[x-5.6+k*.12,y-k],[x+5.6-k*.12,y-k],'rgba(90,50,10,.5)',LW*.6);el(c,x,y-2,1.4,1.2,'#2b2238',false);c.beginPath();c.moveTo(x-4,y-9);c.quadraticCurveTo(x,y-15,x+4,y-9);c.fillStyle='#fbfdff';c.fill()}
function sheep(c,x,y,t,k){const b=Math.sin(t*2+k)*.6;el(c,x,y+1,6,2,'rgba(60,80,130,.2)',false);for(const lx of[-3,3])ln(c,[x+lx,y-3],[x+lx,y],OUT,1.6);el(c,x,y-6+b,6.5,4.5,'#f4f0e6');el(c,x+6,y-7+b,2.6,2.2,'#3a3040')}
// 6.00: Das Rad liegt in der Ebene seiner Hauswand: an einer Wand quer zu a (pl 'a') oder quer zu b (pl 'b'); die Schräge folgt der Ansicht (MIRV)
function millwheel(c,P,a,b,z,r,t,pl){const cpt=P(a,b,z),o=P(a,b,0),q=pl==='b'?P(a+1,b,0):P(a,b+1,0),k=(q[1]-o[1])/(q[0]-o[0]);c.save();c.translate(cpt[0],cpt[1]);c.transform(1,k,0,1,0,0);
 c.strokeStyle=OUT;c.lineWidth=LW*2.2;c.beginPath();c.arc(0,0,r,0,6.283);c.stroke();c.strokeStyle='#8a5a38';c.lineWidth=LW*1.2;c.stroke();
 for(let k=0;k<8;k++){const an=t*.8+k*.785;ln(c,[0,0],[Math.cos(an)*r,Math.sin(an)*r],'#6a4126',LW*1.2);pf(c,[[Math.cos(an)*r,Math.sin(an)*r],[Math.cos(an)*(r+3),Math.sin(an)*(r+3)],[Math.cos(an+.2)*(r+3),Math.sin(an+.2)*(r+3)],[Math.cos(an+.2)*r,Math.sin(an+.2)*r]],'#9a6a40')}
 el(c,0,0,2.2,2.2,'#5a3424');c.restore()}

const HV=[['#e8d9b8','#c8b690','#3e6a4a'],['#e9c4b8','#c9a094','#8a3a34'],['#e6d79a','#c6b674','#7a5a2a'],['#c9d6e6','#a6b4c8','#2f4a78'],['#ddd0e6','#b9abc4','#5a4a7a']];
// Lage der gezeichneten Haustür: Versatz entlang der Vorderseite (Welt-x für Seite L, Welt-y für Seite R) relativ zur Gebäudemitte
const DOORC=new Map();
// u: Versatz der Tür entlang der Wand, fr: Abstand der Wand von der Gebäudemitte (das Haus ist oft kleiner als sein Grundstück)
function doorInfo(type,rot,face){if(face!=='L'&&face!=='R')return null;const k=type+':'+(rot&1)+':'+face;if(DOORC.has(k))return DOORC.get(k);let r=null;
 try{const fc=rot&1?(face==='R'?'L':'R'):face,s=specOf(typeof ctx!=='undefined'?ctx:null,type,0,fc,0,0,null),d=s&&(fc==='L'?s.dl:s.dr);if(d){const f=s.f||[-.85,-.85,.85,.85];r={u:(d[0]+d[1])/2,fr:fc==='L'?f[3]:f[2]}}}catch(e){}DOORC.set(k,r);return r}
