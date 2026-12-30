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
 if(det&&w[4]){pf(c,Q(u0,u1,z0-6,z0-2.5),'#8a5236');const sn=SNO();c.fillStyle=sn?'#fbfdff':SEA===3?'#7a7a3a':'#4f8a46';const q=Q(u0,u1,z0-3,z0-2.5);c.beginPath();c.moveTo(q[3][0],q[3][1]);c.quadraticCurveTo((q[3][0]+q[2][0])/2,q[3][1]-4,q[2][0],q[2][1]);c.fill();
  if(!sn&&SEA!==0){const fc=SEA===3?['#c8742e','#d9a03a','#b8502e']:['#e0505a','#f4f0f4','#e86a9a'];for(let k=0;k<3;k++){const m=lerp(q[3],q[2],.22+k*.28);el(c,m[0],m[1]-1.6,1.3,1,fc[k],false)}}}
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
 if(s.raw&&dec<3){s.raw(c,P,det);if(dec){const m=P((x0+x1)/2,(y0+y1)/2,h);pf(c,[[m[0]-16,m[1]+4],[m[0]+15,m[1]-3],[m[0]+16,m[1]+3],[m[0]-15,m[1]+10]],'#c9a47a')}return}
 if(s.pre)s.pre(c,P,dec);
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
// Weidezaun (6.84, Finn): niedriger und leichter als der Lattenzaun an Gärten und Kindergarten, für Koppel und Schäferei.
// Kurze runde Pfosten, zwei dünne, leicht durchhängende Stangen aus hellem Holz. Ein Teilstück t0..t1 der Strecke a-b schließt nahtlos an das nächste an.
const TZH=7.8,TZR=[5.9,2.8],TZW='#c09a6c',TZP='#a07a50';
function tzPost(c,p,SN,h){h=h||TZH;c.lineCap='round';ln(c,p,[p[0],p[1]-h],OUT,LW*2.4);ln(c,p,[p[0],p[1]-h],TZP,LW*1.35);if(SN)el(c,p[0],p[1]-h-.5,1.3,.8,'#fbfdff',false)}
function tzRail(c,a,b,t0,t1,SN){const n=Math.max(1,Math.round((t1-t0)*4)),q=(t,z)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-z+Math.sin(t*Math.PI)*.8],run=(z,col,w)=>{c.beginPath();for(let i=0;i<=n;i++){const p=q(t0+(t1-t0)*i/n,z);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 c.lineCap='butt';for(const z of TZR){run(z,OUT,LW*1.75);run(z,TZW,LW*1)}if(SN)run(TZR[0]+.7,'#fbfdff',LW*.45)}
function railFence(c,P,pts){const SN=SNO(),Q=pts.map(p=>P(p[0],p[1],0));for(let k=1;k<Q.length;k++)tzRail(c,Q[k-1],Q[k],0,1,SN);for(const p of Q)tzPost(c,p,SN)}
// Zaun an Gewerben (Finn): derselbe Lattenzaun wie am Garten (fenceRun, fPost in plus.js). mid = Mitte der eingezäunten Fläche, draw = Inhalt:
// Zaunstücke dahinter (von innen gesehen, mit Querlatten) kommen vor dem Inhalt, die vorderen danach.
function fence(c,P,pts,mid,draw,tier){const SN=SNO(),m=mid||[0,0],Q=pts.map(p=>P(p[0],p[1],0)),sum=p=>p[0]+p[1],E=[];
 for(let k=1;k<pts.length;k++){const s=(sum(pts[k-1])+sum(pts[k]))/2;E.push([s,k,s<sum(m)])}E.sort((a,b)=>a[0]-b[0]);
 const run=ins=>{const it=[];for(const[s,k,i]of E){if(i!==ins)continue;const n=Math.max(2,Math.round(Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1])*6)),e=.36/n;it.push([s,tier?()=>{const m=Math.max(1,Math.round(n/6));for(let i=0;i<m;i++){const at=t=>[Q[k-1][0]+(Q[k][0]-Q[k-1][0])*t,Q[k-1][1]+(Q[k][1]-Q[k-1][1])*t];tzRail(c,at(i/m),at((i+1)/m),0,1,SN);if(i)tzPost(c,at(i/m),SN)}}:()=>fenceRun(Q[k-1],Q[k],e,1-e,n,9.4,SN,ins,k*31+7,null,c)])}
  pts.forEach((p,k)=>{const f=E.some(e=>!e[2]&&(e[1]===k||e[1]===k+1));if(f!==ins)it.push([sum(p)+.02,()=>tier?tzPost(c,Q[k],SN,TZH+.6):fPost(Q[k],11.5,SN,0,c)])});it.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]())};
 run(true);if(draw)draw();run(false)}
function skep(c,x,y,sn){// 6.57: Schneehaube nur bei Schnee und nie drinnen (sn=false)
 c.beginPath();c.moveTo(x-6,y);c.quadraticCurveTo(x-6,y-11,x,y-12);c.quadraticCurveTo(x+6,y-11,x+6,y);c.closePath();c.fillStyle='#d9a848';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 for(const k of[3,6,9])ln(c,[x-5.6+k*.12,y-k],[x+5.6-k*.12,y-k],'rgba(90,50,10,.5)',LW*.6);el(c,x,y-2,1.4,1.2,'#2b2238',false);if(sn===undefined?(typeof SNO==='function'&&SNO()):sn){c.beginPath();c.moveTo(x-4,y-9);c.quadraticCurveTo(x,y-15,x+4,y-9);c.fillStyle='#fbfdff';c.fill()}}
// 6.56: Pferch der Schäferei: Heuraufe, Trog, Wollsäcke, Hirtenstab und vier Schafe, nach Tiefe sortiert (vorher lag die Heurolle über einem Schaf)
function schPen(c,P,t){const it=[];const at=(a,b2,f)=>it.push([P(a,b2,0)[1],f]);
 at(1.2,-.58,()=>{const k=[P(1.05,-.7,0),P(1.35,-.7,0),P(1.35,-.46,0),P(1.05,-.46,0)],up=(v,h)=>[v[0],v[1]-h],fs=[[0,1],[1,2],[2,3],[3,0]].sort((A,B)=>(k[A[0]][1]+k[A[1]][1])-(k[B[0]][1]+k[B[1]][1]));
  for(const[a,b2]of fs){const A=k[a],B=k[b2];pf(c,[A,B,up(B,7),up(A,7)],'rgba(138,90,54,.35)',false);for(let i=0;i<=4;i++){const q=[A[0]+(B[0]-A[0])*i/4,A[1]+(B[1]-A[1])*i/4];ln(c,q,up(q,7.5),'#6a4126',LW*1.1)}ln(c,up(A,7.5),up(B,7.5),'#7a4b2e',LW*1.3)}
  const tp=k.map(v=>up(v,7.5)),m=[(tp[0][0]+tp[2][0])/2,(tp[0][1]+tp[2][1])/2];c.beginPath();c.moveTo(...tp[0]);c.quadraticCurveTo(m[0],m[1]-6,tp[1][0],tp[1][1]);c.lineTo(...tp[2]);c.lineTo(...tp[3]);c.closePath();c.fillStyle=SNO()?'#eef3f8':'#d9b858';c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.8;c.stroke();if(!SNO()){c.strokeStyle='rgba(150,110,40,.6)';c.lineWidth=.7;for(let i=0;i<6;i++){c.beginPath();c.moveTo(m[0]-4+i*1.6,m[1]-1);c.lineTo(m[0]-4.6+i*1.6,m[1]-3.4);c.stroke()}}});
 at(.4,.5,()=>{const q=[P(.2,.42,0),P(.6,.42,0),P(.6,.58,0),P(.2,.58,0)],up=v=>[v[0],v[1]-3];pf(c,[q[0],q[1],up(q[1]),up(q[0])].map((v,i)=>v),'#8a5a36');pf(c,[q[1],q[2],up(q[2]),up(q[1])],'#6a4126');pf(c,q.map(up),SNO()?'#dcedf7':'#6f9fc6')});
 for(const[a,b2,cl]of[[.24,-.6,'#e8dcc0'],[.24,-.38,'#dccfae']])at(a,b2,()=>{const q=P(a,b2,0);c.beginPath();c.moveTo(q[0]-3.2,q[1]);c.quadraticCurveTo(q[0]-4,q[1]-5,q[0]-1.4,q[1]-7);c.lineTo(q[0]+1.4,q[1]-7);c.quadraticCurveTo(q[0]+4,q[1]-5,q[0]+3.2,q[1]);c.closePath();c.fillStyle=cl;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[q[0]-1.5,q[1]-6.5],[q[0]+1.5,q[1]-6.5],'#8a6a40',LW*.8)});
 at(.13,.62,()=>{const q=P(.13,.62,0);ln(c,q,[q[0]+1,q[1]-17],'#8a5a36',LW*1.3);c.strokeStyle='#8a5a36';c.lineWidth=LW*1.3;c.beginPath();c.arc(q[0]+2.4,q[1]-17,1.6,Math.PI,0);c.stroke()});
 [[.5,-.42,1],[1.0,-.2,-1],[.62,.15,1],[1.1,.38,-1]].forEach(([a,b2,f],k)=>at(a,b2,()=>{const q=P(a,b2,0);c.save();c.translate(q[0],q[1]);c.scale(f*.8,.8);sheep(c,0,0,t,k+2);c.restore()}));
 it.sort((A,B)=>A[0]-B[0]);for(const e of it)e[1]()}
// 6.56 (Finn: Schafe hässlich): wolliger Körper aus Wollbögen (nur Außenumriss), dunkles Gesicht mit Ohren und Auge, vier Beine, leicht verschiedene Wolle, ab und zu ein schwarzes Schaf, grast zeitweise mit gesenktem Kopf. Linienstärke in eigenen Einheiten (vorher el() mit LW: im Raum riesige schwarze Ringe).
function sheep(c,x,y,t,k){const rn=n=>{const v=Math.sin(((k||0)+1)*12.9898+n*78.233)*43758.5453;return v-Math.floor(v)},b=Math.sin(t*2+(k||0))*.4,blk=rn(1)<.1,wool=blk?'#4e4450':['#f4f0e6','#eee6d4','#f8f5ee','#e8dfca'][Math.floor(rn(2)*4)],fc=blk?'#262028':'#3a3040',gz=Math.sin(t*.6+(k||0)*1.7)>.25;
 const lw0=c.lineWidth,lj=c.lineJoin;c.lineJoin='round';c.lineCap='round';c.fillStyle='rgba(60,80,130,.2)';c.beginPath();c.ellipse(x,y+.6,7,2,0,0,6.2832);c.fill();
 c.strokeStyle=OUT;c.lineWidth=1.5;for(const[lx,d]of[[-3.6,1],[2.4,1],[-1.9,0],[4.2,0]]){c.globalAlpha=d?1:.8;c.beginPath();c.moveTo(x+lx,y-3.5);c.lineTo(x+lx,y-.2);c.stroke()}c.globalAlpha=1;
 const C=[[-4.2,-6.2,2.7],[-2,-8.3,2.8],[1,-8.6,2.9],[3.6,-7,2.7],[-3,-4.4,2.4],[0,-4.2,2.6],[3,-4.6,2.4],[-.4,-6.4,3.4]];
 c.lineWidth=2.2;c.beginPath();for(const[a,d,r]of C){c.moveTo(x+a+r,y+d+b);c.arc(x+a,y+d+b,r,0,6.2832)}c.stroke();c.fillStyle=wool;c.fill();
 c.strokeStyle=blk?'rgba(255,255,255,.14)':'rgba(120,100,70,.28)';c.lineWidth=.7;for(let i=0;i<5;i++){const a=-3.5+i*1.7,d=-7+(i%2)*2.4;c.beginPath();c.arc(x+a,y+d+b,1.1,3.4,6.0);c.stroke()}
 const hx=x+6.1,hy=gz?y-3.2:y-8.2+b,ro=gz?.9:.35;c.save();c.translate(hx,hy);c.rotate(ro);c.fillStyle=fc;c.strokeStyle=OUT;c.lineWidth=1;c.beginPath();c.ellipse(-2.4,-.6,1.1,.6,-.5,0,6.2832);c.fill();c.stroke();c.beginPath();c.ellipse(0,0,2.5,1.8,0,0,6.2832);c.fill();c.stroke();
 c.fillStyle=wool;c.beginPath();c.arc(-1.4,-1.5,1.3,0,6.2832);c.fill();c.fillStyle='#fbfdff';c.beginPath();c.arc(.4,-.5,.5,0,6.2832);c.fill();c.fillStyle=OUT;c.beginPath();c.arc(.5,-.45,.25,0,6.2832);c.fill();c.restore();
 c.lineWidth=lw0;c.lineJoin=lj||'miter';c.lineCap='butt'}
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
const doorU=(type,rot,face)=>{const r=doorInfo(type,rot,face);return r?r.u:null};
function doorPt(b){const d=DT(b.type,b.rot||0),r=doorInfo(b.type,b.rot||0,b.face);if(!r)return null;const cx=b.x+d.w/2,cy=b.y+d.h/2;return b.face==='L'?[cx+r.u,cy+r.fr]:[cx+r.fr,cy+r.u]}
function specOf(c,type,v,face,t,lit,L){const hv=HV[v%HV.length],dl=face!=='R';const d=BT[type],hw=d.w/2-.15,hd=d.h/2-.15;
 const F=[-hw,-hd,hw,hd];
 switch(type){
 case'bauernhaus':return{f:[-.85,-.6,.75,.6],h:38,wl:'#f1e4c8',wr:'#d3c09c',pat:'fach',pl:6,rh:32,rc:'#9a4a3a',sh:'#3e7a4f',cur:'#b8433a',wl2:[[-.68,-.42,12,25,1],[.3,.56,12,25,1]],dl:[-.15,.12,24],wr2:[[-.35,-.1,12,25,1],[.15,.4,12,25,1]],ch:[.25,-.35],
  post:(QL,QR,c,P)=>{box(c,P,.78,-.55,.98,-.05,0,12,'#fbfdff','#a0734a','#7a5232');box(c,P,-.62,.72,-.2,.8,4,6,'#fbfdff','#8a5236','#6a3a26')}};
 case'kate':return{f:[-.65,-.55,.65,.55],h:24,wl:'#a8784e',wr:'#835a38',pat:'log',pl:3,rh:30,rc:'#6b5040',sh:'#5a3424',cur:'#e8d9b8',
  wl2:dl?[[-.5,-.26,8,18,1],[.25,.48,8,18,1]]:[[-.4,-.12,8,18,1],[.15,.42,8,18,1]],dl:dl?[-.08,.12,18]:null,wr2:dl?[[-.15,.12,8,18]]:[],dr:dl?null:[-.1,.1,18],ch:[.25,-.35],
  post:(QL,QR,c,P)=>{// 6.04: Liegt die Tür auf der Schmalseite, kommen Holzstapel und Hackklotz an die Längsseite, nicht vor die Tür
   if(dl)box(c,P,.68,-.5,.86,.1,0,10,'#fbfdff','#a0734a','#7a5232');else box(c,P,-.55,.58,.05,.76,0,10,'#fbfdff','#a0734a','#7a5232');// Hackklotz mit Axt neben dem Holzstapel (früher schwebte hier ein loser Stiel vor der Hausecke)
   const s=dl?P(.8,.34,0):P(.38,.8,0);cyl(c,s[0],s[1],3.6,5,'#8a5a36',SNO()?'#f6f9fe':'#c79a64');ln(c,[s[0]+.5,s[1]-6],[s[0]-3.5,s[1]-13],'#7a4b2e',LW*1.3);pf(c,[[s[0]-1,s[1]-6.5],[s[0]+3,s[1]-7.5],[s[0]+3,s[1]-4.8],[s[0]-.5,s[1]-4.6]],'#9aa2b0')}};
 case'villa':{// 5.83 Landvilla: breiter als das Bauernhaus, zwei volle Geschosse, vorn eine überdachte Veranda mit Geländer (Farben über sp.vw/sp.rc, Hausstile ändern sie)
  const sp={f:[-.85,-.75,.85,.28],h:42,wl:'#f1e4c8',wr:'#d3c09c',pat:'fach',pl:6,rh:34,rc:'#9a4a3a',sh:'#3e7a4f',cur:'#b8433a',vw:'#a8784e',
   wl2:[[-.66,-.42,8,19,1],[.38,.62,8,19,1],[-.66,-.42,27,37,1],[-.12,.12,27,37,1],[.38,.62,27,37,1]],dl:[-.12,.12,20],wr2:[[-.58,-.34,8,19,1],[-.06,.18,8,19,1],[-.58,-.34,27,37,1],[-.06,.18,27,37,1]],ch:[.45,-.55]};
  // 7.11 (Finn): Von hinten steht das Haus nach vorn gerückt auf dem Grundstück, die Veranda liegt dahinter (sp.pre, vor dem Hauskörper gezeichnet) und schaut seitlich heraus.
  // Vorher blieb der Körper beim Drehen am hinteren Rand, da war für die Veranda kein Platz. Mitgedreht wird auch EAVE (hdecoDraw).
  if(BACK){const dy=.47;sp.f=[-.85,-.28,.85,.75];sp.wr2=sp.wr2.map(q=>[q[0]+dy,q[1]+dy,...q.slice(2)]);sp.ch=[.45,-.55+dy]}
  const X=.84,Y1=.82,Y0=.28,xs=[-X+.04,-.3,.3,X-.04],G=BACK?-1:1;// G spiegelt vorn/hinten, bx sortiert die Kanten für box()
  const bx=(c,P,a,y,b,z,...q)=>box(c,P,a,Math.min(G*y,G*z),b,Math.max(G*y,G*z),...q);
  const rail=(c,P,a,b,w,wd)=>{ln(c,P(...a,10),P(...b,10),OUT,LW*1.8);ln(c,P(...a,10),P(...b,10),w,LW);const n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.09);for(let k=1;k<n;k++){const x=a[0]+(b[0]-a[0])*k/n,y=a[1]+(b[1]-a[1])*k/n;ln(c,P(x,y,3.2),P(x,y,10),wd,LW*.8)}};
  const ver=(c,P)=>{const SN=SNO(),w=sp.vw,wd=mix(w,'#000000',.25),top=SN?'#eef3fa':mix(w,'#ffffff',.2),ry=G*(Y1-.035);
   const posts=()=>{for(const x of xs)bx(c,P,x-.035,Y1-.07,x+.035,Y1,3.2,22.5,null,w,wd);for(const k of[0,2])rail(c,P,[xs[k]+.04,ry],[xs[k+1]-.04,ry],w,wd)};
   const side=x=>rail(c,P,[x,G*(Y0+.02)],[x,G*(Y1-.09)],w,wd);
   bx(c,P,-X,Y0,X,Y1,0,3.2,top,w,wd);for(let k=1;k<6;k++){const x=-X+2*X*k/6;ln(c,P(x,G*Y0,3.2),P(x,G*Y1,3.2),'rgba(60,35,20,.25)',LW*.5)}
   side(xs[0]);if(BACK)posts();
   // Bank links neben der Tür, Blumenkübel rechts: von hinten gesehen vertauscht
   const ba=BACK?.38:-.7;if(BACK){bx(c,P,ba,Y0+.12,ba+.32,Y0+.26,3.2,6.5,mix(w,'#000000',.1),w,wd);bx(c,P,ba,Y0+.06,ba+.32,Y0+.12,3.2,11,w,w,wd)}
   else{box(c,P,ba,Y0+.06,ba+.32,Y0+.12,3.2,11,null,w,wd);box(c,P,ba,Y0+.12,ba+.32,Y0+.26,3.2,6.5,mix(w,'#000000',.1),w,wd);
    if(!SN){const p=P(.62,Y0+.18,3.2);cyl(c,p[0],p[1],3,4,'#a8603a','#5f9f46');el(c,p[0]-1,p[1]-6,2,1.6,'#d9473e',false);el(c,p[0]+1.5,p[1]-5.5,1.6,1.4,'#e8c86a',false)}}
   side(xs[3]);if(!BACK){posts();box(c,P,-.16,Y1,.16,Y1+.1,0,1.6,top,w,wd)}
   const rc=SN?'#e8eef8':sp.rc,rd=SN?'#c9d6e8':mix(sp.rc,'#000000',.25),ya=G*Y0,yb=G*(Y1+.06);pf(c,[P(-.86,ya,27),P(.86,ya,27),P(.86,yb,22.5),P(-.86,yb,22.5)],rc);
   if(!BACK)pf(c,[P(-.86,yb,22.5),P(.86,yb,22.5),P(.86,yb,20.8),P(-.86,yb,20.8)],w);pf(c,[P(.86,ya,27),P(.86,yb,22.5),P(.86,yb,20.8),P(.86,ya,25.3)],rd)};
  if(BACK)sp.pre=(c,P,dec)=>{if(!(dec>=3))ver(c,P)};else sp.post=(QL,QR,c,P)=>ver(c,P);
  return sp}
 case'fachwerk':return{f:[-.72,-.62,.72,.62],h:44,wl:hv[0],wr:hv[1],pat:'fach',pl:5,rh:30,rc:'#9a4a3a',sh:hv[2],cur:'#f7f1e6',
  wl2:[[-.56,-.34,8,18,1],[.4,.6,8,18,1],[-.56,-.34,28,38,1],[-.1,.12,28,38,1],[.3,.52,28,38,1]],dl:[.06,.28,19],wr2:[[-.45,-.22,8,18,1],[.15,.38,8,18,1],[-.45,-.22,28,38,1],[.15,.38,28,38,1]],ch:[.2,-.38]};
 case'gutshaus':return{f:[-1.25,-1.15,1.25,1.15],h:48,wl:'#ece6da',wr:'#ccc4b4',pat:'stone',pl:7,rh:34,rc:'#59607a',sh:'#3f5a7a',cur:'#d8c08a',
  wl2:[[-1.05,-.8,10,22],[-.55,-.3,10,22],[.3,.55,10,22],[.8,1.05,10,22],[-1.05,-.8,30,42],[-.55,-.3,30,42],[-.12,.12,30,42],[.3,.55,30,42],[.8,1.05,30,42]],dl:[-.15,.15,24],wr2:[[-.9,-.6,10,22],[-.15,.15,10,22],[.6,.9,10,22],[-.9,-.6,30,42],[-.15,.15,30,42],[.6,.9,30,42]],ch:[.7,-.6],
  post:(QL,QR,c,P)=>{if(BACK)return;pf(c,[P(-.3,1.15,26),P(.3,1.15,26),P(.35,1.45,23),P(-.35,1.45,23)],'#fbfdff');for(const a of[-.3,.3])ln(c,P(a,1.42,0),P(a,1.42,24),OUT,LW*2.4)}};
 case'ackerhof':return{f:[-1.3,-.75,.7,.6],h:30,wl:'#d9b26a',wr:'#b8904e',pat:'vplank',pl:4,rh:32,rc:'#7a5a3a',ridge:'x',wr2:[[-.4,-.15,12,22],[.15,.4,12,22]],
  mid0:(QL)=>{const g=QL(-.55,.25,0,25);pf(c,g,'#8a5a36');pf(c,QL(-1.1,-.8,12,20),'#5a3a24')},
  post:(QL,QR,c,P)=>{cyl(c,...P(1.15,-.25,0),11,40,'#c9a46a','#9a6a3a');for(let k=1;k<4;k++)ln(c,P(1.15,-.25,k*10),[P(1.15,-.25,k*10)[0]+11,P(1.15,-.25,k*10)[1]],'rgba(0,0,0,.2)',LW*.6);const r=P(1.15,-.25,40);pf(c,[[r[0]-12,r[1]],[r[0],r[1]-12],[r[0]+12,r[1]]],'#7a5a3a');
   for(const[x,y]of[[1,.85],[1.25,.75],[.75,.95]]){const p=P(x,y,0);el(c,p[0],p[1]-4,4.5,5,'#e8d6a8')}fence(c,P,[[-1.45,.95],[-.35,.95]])}};
 case'hof':return{f:[-1.3,-.75,1.25,.6],h:32,wl:'#b8433a',wr:'#8f302b',pat:'vplank',pl:4,rh:36,rc:'#6b4a3a',ridge:'x',wr2:[[-.4,-.15,14,24],[.15,.4,14,24]],
  mid0:(QL)=>{const g=QL(-.5,.3,0,27);pf(c,g,'#7a2a26');ln(c,g[0],g[2],'#fbfdff',LW*1.6);ln(c,g[1],g[3],'#fbfdff',LW*1.6);pf(c,g,null);const q=QL(-1.1,-.75,12,22);pf(c,q,'#5a2420')},
  post:(QL,QR,c,P)=>{hay(c,...P(-1.05,.92,0));hay(c,...P(-.75,1,0));fence(c,P,[[1.45,-.7],[1.45,.95],[.5,.95]],null,()=>{cart(c,...P(1.1,-.45,0));cyl(c,...P(.75,.8,0),3,7,'#c9ccd6','#9aa0ad')})}};
 case'jaeger':return{f:[-.75,-.65,.25,.45],h:24,wl:'#7a6a4e',wr:'#5e5038',pat:'log',pl:3,rh:22,rc:'#3e5a3a',wl2:[[-.55,-.3,8,16]],dl:[-.15,.05,17],ch:[-.4,-.4],
  post:(QL,QR,c,P)=>{const g=P(-.25,.45,27);for(const s2 of[-1,1]){ln(c,[g[0],g[1]],[g[0]+s2*7,g[1]-7],'#e8dcc0',LW*1.2);ln(c,[g[0]+s2*4,g[1]-4],[g[0]+s2*7,g[1]-2],'#e8dcc0',LW);ln(c,[g[0]+s2*6,g[1]-6],[g[0]+s2*5,g[1]-10],'#e8dcc0',LW)}el(c,g[0],g[1]+1,2.4,2,'#6a4126');
   const r0=P(.45,-.3,0),r1=P(.45,.35,0);ln(c,r0,[r0[0],r0[1]-16],OUT,LW*1.6);ln(c,r1,[r1[0],r1[1]-16],OUT,LW*1.6);ln(c,[r0[0],r0[1]-15],[r1[0],r1[1]-15],'#6a4126',LW*1.2);pf(c,[[r0[0]+2,r0[1]-14],[r1[0]-2,r1[1]-14],[r1[0]-3,r1[1]-4],[r0[0]+1,r0[1]-5]],'#a8744a')}};
 case'holzf':return{f:[-.75,-.65,.25,.45],h:24,wl:'#a8784e',wr:'#835a38',pat:'log',pl:3,rh:22,rc:'#6b5040',wl2:[[-.55,-.3,8,16]],dl:[-.15,.05,17],ch:[-.4,-.4],
  post:(QL,QR,c,P)=>{logs(c,P,.4,-.6,.85,.2,3);box(c,P,.35,.5,.5,.65,0,5,'#e0b57c','#7a4b2e','#5b3a26');const h0=P(.42,.57,5);ln(c,h0,[h0[0]+5,h0[1]-7],'#5b3a26',LW*1.4);c.fillStyle='#9aa0ad';c.fillRect(h0[0]+3,h0[1]-9,4,3)}};
 case'fischer':return{f:[-.75,-.65,.2,.35],h:22,wl:'#6d8aa8',wr:'#526e8c',pat:'plank',pl:3,rh:20,rc:'#6b5040',wl2:[[-.55,-.3,7,15]],dl:[-.15,.05,16,'#2e3f57'],
  post:(QL,QR,c,P)=>{const a=P(.45,-.6,0),a2=P(.45,-.6,18),b=P(.45,.5,0),b2=P(.45,.5,18);ln(c,a,a2,OUT,LW*2);ln(c,b,b2,OUT,LW*2);ln(c,a2,b2,'#5b3a26',LW*1.2);
   c.strokeStyle='rgba(60,60,80,.6)';c.lineWidth=.6;for(let k=0;k<6;k++){const p=lerp(a2,b2,k/6),q=lerp(a2,b2,(k+1)/6);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+8,q[0],q[1]);c.stroke()}
   const bt=P(.1,.75,0);c.beginPath();c.moveTo(bt[0]-14,bt[1]-6);c.quadraticCurveTo(bt[0],bt[1]+4,bt[0]+14,bt[1]+1);c.lineTo(bt[0]+12,bt[1]-4);c.quadraticCurveTo(bt[0],bt[1],bt[0]-14,bt[1]-6);c.fillStyle='#7a4b2e';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,bt[0],bt[1]-3,10,2,SNO()?'#fbfdff':'#4e3020',false)}};
 case'imker':return{f:[-.7,-.65,.1,.15],h:20,wl:'#c9a46a',wr:'#a8844a',pat:'plank',pl:3,rh:18,rc:'#6b5040',wl2:[[-.5,-.3,7,14]],dl:[-.15,.02,15],
  post:(QL,QR,c,P)=>{box(c,P,.2,-.6,.75,.55,6,8,'#fbfdff','#8a5a38','#6a4126');for(const[a,b]of[[.3,-.45],[.55,-.45],[.3,0],[.55,0],[.3,.42],[.55,.42]]){const p=P(a,b,8);skep(c,p[0],p[1])}}};
 case'papiermuehle':return{f:[-.75,-.65,.45,.6],h:38,wl:'#eef0e6',wr:'#cfd4c4',pat:'plank',pl:6,rh:28,rc:'#4a6a7a',ridge:'y',cur:'#fbfdff',wl2:[[-.55,-.3,24,34]],dl:[-.05,.25,20],wr2:[[-.45,-.2,10,20],[.1,.35,24,34]],ch:[-.3,-.4],
  post:(QL,QR,c,P)=>{for(let i=0;i<3;i++){const q=P(-.6+i*.25,.75,22);c.fillStyle='#fbfdff';c.fillRect(q[0]-3,q[1],6,8)}hangSign(c,P(-.4,.6,30),'Papier','#4a6a7a')}};
 case'muehle':return{f:[-.75,-.65,.45,.6],h:40,wl:'#e6e0d2',wr:'#c4bca8',pat:'stone',pl:6,rh:28,rc:'#8a4a3a',ridge:'y',cur:'#e8d9b8',wl2:[[-.55,-.3,24,34]],dl:[-.05,.25,20],wr2:[[-.45,-.2,10,20],[.1,.35,24,34]],ch:[-.3,-.4],
  post:null};
 case'baecker':return{f:[-.72,-.6,.72,.6],h:38,wl:'#f2e2b4',wr:'#d3bf8c',pat:'fach',pl:4,rh:28,rc:'#9a4a3a',cur:'#b8433a',sh:'#7a4a2e',wl2:[[-.58,-.1,5,18],[-.55,-.3,26,34,1],[.25,.5,26,34,1]],dl:[.1,.32,19],wr2:[[-.35,-.1,26,34,1],[.15,.4,26,34,1]],ch:[.3,-.3],
  post:(QL,QR,c,P)=>{sign(c,P,[-.72,-.6,.72,.6],'L',[-.6,.05],20,'Bäckerei','#7a3a22','#ffe7a0');const p=P(.5,.6,30);ln(c,p,[p[0]+8,p[1]+4],OUT,LW*1.4);c.strokeStyle='#c98f2b';c.lineWidth=LW*1.6;c.beginPath();c.arc(p[0]+8,p[1]+10,3.4,0,6.283);c.stroke()}};
 case'koehler':return{f:[-.7,-.65,-.05,.05],h:20,wl:'#7a6450',wr:'#5e4a3a',pat:'plank',pl:3,rh:16,rc:'#4a4040',wl2:[[-.55,-.35,7,13]],dl:[-.28,-.12,14],
  post:(QL,QR,c,P)=>{const m=P(.35,.25,0);c.beginPath();c.ellipse(m[0],m[1],22,16,0,Math.PI,0);c.closePath();c.fillStyle='#3a3238';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
   c.beginPath();c.ellipse(m[0],m[1]-9,13,6,0,Math.PI,0);c.closePath();c.fillStyle=SNO()?'#f6f9fe':'#6a5a48';c.fill();if(c._smk)c._smk([m[0],m[1]-16]);
   el(c,m[0]+10,m[1]-4,2,1.4,'#ff8a3a',false);if(lit>.05&&L)L.push([m[0]+10,m[1]-4,40,lit,'#ff8040'])}};
 case'schaefer':return{f:[-1.3,-.7,-.1,.55],h:26,wl:'#a8784e',wr:'#835a38',pat:'vplank',pl:3,rh:24,rc:'#6b5040',ridge:'y',wl2:[[-1.1,-.85,8,16]],dl:[-.6,-.25,20],
  post:(QL,QR,c,P)=>{fence(c,P,[[.1,-.75],[1.4,-.75],[1.4,.75],[.1,.75]],[.75,0],()=>schPen(c,P,t),true)}};
 case'abriss':return{f:[-.75,-.65,.15,.25],h:22,wl:'#9a8a78',wr:'#7a6a5a',pat:'plank',pl:3,rh:16,rc:'#5a5060',wl2:[[-.55,-.3,7,15]],dl:[-.12,.05,16],
  post:(QL,QR,c,P)=>{for(let k=0;k<6;k++){const p=P(.4+hsh(k,2)*.4,-.5+hsh(2,k)*.9,0);el(c,p[0],p[1]-2,4+hsh(k,3)*3,2.6,k%2?'#b45a42':'#9a94a0')}const w=P(.3,.55,0);pf(c,[[w[0]-6,w[1]-6],[w[0]+6,w[1]-3],[w[0]+5,w[1]-9],[w[0]-7,w[1]-11]],'#7a8090');el(c,w[0]-8,w[1]-3,2.4,2.4,'#5b3a26');ln(c,[w[0]+5,w[1]-6],[w[0]+12,w[1]-9],'#5b3a26',LW*1.4)}};
 case'schmiede':return{f:[-.72,-.62,.62,.6],h:30,wl:'#b0a89a',wr:'#8c8476',pat:'stone',pl:4,rh:24,rc:'#5a4a4a',wr2:[[-.35,-.1,10,20]],ch:[.15,-.35],
  mid0:(QL)=>{const o=QL(-.55,.15,0,22);pf(c,o,'#2b2238');const g=lerp(o[0],o[2],.5);el(c,g[0],g[1]+4,7,4,'#ff8a3a',false);if(L)L.push([g[0],g[1],60,Math.max(lit,.5),'#ff8040'])},
  post:(QL,QR,c,P)=>{const a=P(.45,.85,0);box(c,P,.3,.72,.6,.9,0,6,'#4a4652','#5a5662','#3a3642');pf(c,[P(.25,.75,6),P(.68,.75,6),P(.68,.88,8),P(.25,.88,8)],'#5a5662');hangSign(c,P(.62,.2,28),'Schmied','#5a3424')}};
 case'saege':return{f:[-1.25,-.7,.3,.6],h:28,wl:'#a8784e',wr:'#835a38',pat:'plank',pl:3,rh:18,rc:'#6b5040',
  mid0:(QL)=>{const o=QL(-1.05,.05,0,22);pf(c,o,'#3a2a22');const m=lerp(o[0],o[2],.5);el(c,m[0],m[1],7,7,'#c9ccd6');c.save();c.translate(m[0],m[1]);c.rotate(t*6);for(let k=0;k<10;k++){c.rotate(.628);c.fillStyle=OUT;c.fillRect(6,-1,2,2)}c.restore()},
  post:(QL,QR,c,P)=>{logs(c,P,.55,-.6,1.3,.2,3);for(let k=0;k<4;k++)box(c,P,.5,.4,1.3,.7,k*1.6,k*1.6+1.6,k===3?'#fbfdff':'#e0b57c','#d0a06a','#b08050')}};
 case'schreiner':return{f:[-.72,-.62,.72,.6],h:30,wl:'#c49a6a',wr:'#a07a4e',pat:'plank',pl:3,rh:26,rc:'#7a4a3a',cur:'#e8d9b8',wl2:[[-.58,-.32,8,20,1],[.3,.55,8,20,1]],dl:[-.15,.12,20],wr2:[[-.35,-.1,8,20]],ch:[.25,-.35],
  post:(QL,QR,c,P)=>{barrel(c,...P(.95,.3,0));barrel(c,...P(.95,-.1,0));const ch=P(-.4,.9,0);box(c,P,-.5,.82,-.3,.98,0,7,'#c49a6a','#a07a4e','#7a5a3a');ln(c,P(-.5,.82,7),P(-.5,.82,14),OUT,LW*1.6);hangSign(c,P(.72,.4,28),'Schreiner')}};
 case'toepfer':return{f:[-.72,-.62,.3,.5],h:26,wl:'#d9b48a',wr:'#b8946a',pat:'plank',pl:3,rh:22,rc:'#9a4a3a',wl2:[[-.55,-.3,8,18,1]],dl:[-.1,.12,18],
  post:(QL,QR,c,P)=>{const k=P(.65,-.2,0);c.beginPath();c.ellipse(k[0],k[1],13,6,0,0,Math.PI);c.quadraticCurveTo(k[0]-13,k[1]-24,k[0],k[1]-26);c.quadraticCurveTo(k[0]+13,k[1]-24,k[0]+13,k[1]);c.closePath();c.fillStyle='#b45a42';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
   c.beginPath();c.moveTo(k[0]-9,k[1]-17);c.quadraticCurveTo(k[0],k[1]-30,k[0]+9,k[1]-17);c.quadraticCurveTo(k[0],k[1]-22,k[0]-9,k[1]-17);c.fillStyle=SNO()?'#f6f9fe':'#d27c60';c.fill();el(c,k[0]+3,k[1]-3,3,3,lit>.05?'#ffb04a':'#3a2a22',false);if(c._smk)c._smk([k[0],k[1]-27]);
   for(let i=0;i<3;i++){const p=P(.45+i*.15,.75,0);cyl(c,p[0],p[1],2.6,6,['#b45a42','#d9a848','#8a5a38'][i],'#3a2a22')}}};
 case'kontor':return{f:[-.7,-.6,.7,.6],h:32,wl:'#e4d6c0',wr:'#c4b49c',pat:'stone',pl:4,rh:22,rc:'#4a4e66',wl2:[[-.58,-.32,8,22],[.3,.55,8,22]],dl:[-.12,.12,20],wr2:[[-.35,-.1,10,24,1],[.15,.4,10,24,1]],
  post:(QL,QR,c,P)=>{sign(c,P,[-.7,-.6,.7,.6],'L',[-.62,.05],20,'Kontor','#2f3a5a','#f2d27a');box(c,P,.78,-.2,1,.05,0,8,'#5a5662','#4a4652','#3a3642');const k=P(.89,-.07,8);el(c,k[0],k[1],1.6,1.6,'#e8c25a',false)}};
 case'kraemer':return{f:[-.72,-.55,.72,.6],h:34,wl:'#d8e2c8',wr:'#b6c2a6',pat:'plank',pl:4,rh:26,rc:'#7a4a3a',cur:'#c98f2b',wl2:[[-.6,-.08,5,18],[.25,.5,24,31]],dl:[.12,.34,19],wr2:[[-.3,-.05,24,31,1],[.15,.4,24,31,1]],
  post:(QL,QR,c,P)=>{sign(c,P,[-.72,-.55,.72,.6],'L',[-.62,.05],20,'Kramladen','#3e5a3a','#fbfdff');box(c,P,-.5,.66,-.3,.82,0,5,'#b8433a','#a0734a','#7a5232');barrel(c,...P(-.05,.82,0))}};
 case'steinbruch':return{f:[-.7,-.65,-.1,-.05],h:20,wl:'#9a8a78',wr:'#7a6a5a',pat:'plank',pl:3,rh:16,rc:'#5a5060',wl2:[[-.55,-.35,7,14]],dl:[-.3,-.15,14],
  post:(QL,QR,c,P)=>{box(c,P,.1,-.6,.45,-.25,0,7,'#d6d2dc','#b6b2bc','#8f8b98');box(c,P,.45,.1,.8,.45,0,7,'#d6d2dc','#b6b2bc','#8f8b98');box(c,P,.5,.15,.75,.4,7,13,'#f6f9fe','#b6b2bc','#8f8b98');
   const a=P(.2,.6,0),b=P(.2,.6,40);ln(c,a,b,OUT,LW*2.4);ln(c,a,b,'#8a5236',LW);ln(c,b,P(.7,.2,34),OUT,LW*2);ln(c,b,P(.7,.2,34),'#8a5236',LW);const r=P(.7,.2,34);ln(c,r,[r[0],r[1]+16],OUT,LW*.6);box(c,P,.62,.12,.78,.28,2,7,'#d6d2dc','#b6b2bc','#8f8b98')}};
 case'brauerei':return{f:[-1.3,-.7,1.25,.6],h:40,wl:'#c46a4e',wr:'#9a4e38',pat:'brick',pl:6,rh:26,rc:'#5a4a4a',cur:'#e8d9b8',wl2:[[-1.1,-.85,10,22],[-.6,-.35,10,22],[.35,.6,10,22],[.85,1.1,10,22],[-1.1,-.85,28,36],[-.6,-.35,28,36],[.35,.6,28,36],[.85,1.1,28,36]],dl:[-.15,.15,24],wr2:[[-.4,-.15,14,30],[.15,.4,14,30]],
  post:(QL,QR,c,P)=>{box(c,P,-.95,-.6,-.75,-.4,40,92,'#2b2238','#b45a42','#8a3f2e');if(c._smk)c._smk(P(-.85,-.5,95));sign(c,P,[-1.3,-.7,1.25,.6],'L',[-.4,.4],30,'Brauerei','#5a3424','#ffe7a0');barrel(c,...P(1.1,.85,0));barrel(c,...P(1.3,.7,0));barrel(c,...P(1.2,.78,8))}};
 case'weberei':return{f:[-1.3,-.7,1.25,.6],h:36,wl:'#e2d6c0',wr:'#c2b49a',pat:'fach',pl:5,rh:30,rc:'#7a4a3a',cur:'#3f6596',wl2:[[-1.15,-.9,10,22],[-.75,-.5,10,22],[-.35,-.1,10,22],[.1,.35,10,22],[.5,.75,10,22]],dr:[-.15,.15,22],wr2:[[-.45,-.25,10,22],[.25,.45,10,22]],ch:[.6,-.4],
  post:(QL,QR,c,P)=>{const a=P(-.9,.9,0);for(let k=0;k<3;k++){const p=P(-1+k*.35,.95,0);ln(c,p,[p[0],p[1]-12],'#8a5236',LW*1.4)}ln(c,P(-1,.95,11),P(-.3,.95,11),'#8a5236',LW);for(let k=0;k<2;k++){const p=lerp(P(-1,.95,11),P(-.3,.95,11),.25+k*.45);pf(c,[[p[0]-5,p[1]],[p[0]+5,p[1]+2.5],[p[0]+5,p[1]+10],[p[0]-5,p[1]+7.5]],['#b8433a','#3f6596'][k])}}};
 case'schule':return{f:[-1.3,-.7,1.25,.6],h:36,wl:'#e8d6c0',wr:'#c6b296',pat:'plank',pl:6,rh:30,rc:'#8a4a3a',cur:'#fbfdff',wl2:[[-1.1,-.85,10,25],[-.6,-.35,10,25],[.35,.6,10,25],[.85,1.1,10,25]],dl:[-.12,.15,23],wr2:[[-.35,-.1,10,25]],
  post:(QL,QR,c,P)=>{const z=36+30;box(c,P,-.12,-.08,.12,.08,z-6,z+12,null,'#e8d6c0','#c6b296');const cl=P(0,.08,z+5);el(c,cl[0]-3,cl[1]-2,3.4,3.4,'#fbfdff');pf(c,[P(-.16,.12,z+12),P(.16,.12,z+12),P(0,0,z+24)],'#fbfdff');pf(c,[P(.16,-.12,z+12),P(.16,.12,z+12),P(0,0,z+24)],'#d3e0ef');sign(c,P,[-1.3,-.7,1.25,.6],'L',[-.35,.25],28,'Schule','#5a3424','#fbfdff')}};
 case'kindergarten':return{f:[-.72,-.6,.72,.6],h:30,wl:'#f6e3b4',wr:'#dcc690',pat:'plank',pl:4,rh:26,rc:'#c4442e',cur:'#fbfdff',sh:'#2f6f8f',wl2:[[-.58,-.1,6,18]],dl:[.12,.34,17],wr2:[[-.35,-.1,6,18],[.15,.4,6,18]],ch:[.3,-.3],post:(QL,QR,c,P)=>{for(const[a,b,col]of[[.85,-.4,'#d9473e'],[.85,0,'#ffcf4a'],[.85,.4,'#2f6f8f']]){const p=P(a,b,0);el(c,p[0],p[1]-2,3,2.5,col)}}};
 case'pfarrhaus':return{f:[-.72,-.6,.72,.6],h:36,wl:'#f2ece0',wr:'#d6cebe',pat:'plank',pl:5,rh:30,rc:'#59607a',cur:'#fbfdff',wl2:[[-.58,-.1,5,18],[-.55,-.3,22,31,1],[.25,.5,22,31,1]],dl:[.12,.34,19],wr2:[[-.35,-.1,22,31,1],[.15,.4,22,31,1]],ch:[.3,-.3],post:(QL,QR,c,P)=>{const p=P(.55,.62,30);ln(c,[p[0],p[1]+2],[p[0],p[1]-14],'#c98f2b',LW*1.6);ln(c,[p[0]-5,p[1]-8],[p[0]+5,p[1]-8],'#c98f2b',LW*1.6)}};
 case'fischerei':return{f:[-1.3,-.7,1.25,.6],h:28,wl:'#6d8aa8',wr:'#526e8c',pat:'plank',pl:4,rh:26,rc:'#4a3f3a',cur:'#e8e0c6',wl2:[[-1.1,-.85,8,20],[.35,.6,8,20]],dl:[-.12,.14,22,'#2e3f57'],wr2:[[-.3,-.05,8,20]],post:(QL,QR,c,P)=>{hangSign(c,P(-.25,.6,22),'Fisch','#2f6f8f');const a=P(1.05,-.5,0),a2=P(1.05,-.5,20),b=P(1.05,.5,0),b2=P(1.05,.5,20);ln(c,a,a2,OUT,LW*2);ln(c,b,b2,OUT,LW*2);ln(c,a2,b2,'#5b3a26',LW*1.2);c.strokeStyle='rgba(60,60,80,.6)';c.lineWidth=.6;for(let k=0;k<6;k++){const p=lerp(a2,b2,k/6),q=lerp(a2,b2,(k+1)/6);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+9,q[0],q[1]);c.stroke()}for(const[x,y]of[[-1.2,.85],[-.9,.85]]){const p=P(x,y,0);cyl(c,p[0],p[1],5,8,'#a8784e','#8a5a38')}}};
 case'raeucherei':return{f:[-.65,-.55,.65,.55],h:22,wl:'#5a4a44',wr:'#4a3c38',pat:'plank',pl:3,rh:26,rc:'#3a3236',cur:'#e8d9b8',wl2:[[-.4,-.1,6,14]],dl:[.1,.3,16],ch:[.2,-.2],post:(QL,QR,c,P)=>{for(let k=0;k<4;k++){const p=P(.75,-.45+k*.25,14);ln(c,p,[p[0],p[1]+8],OUT,LW*.6);el(c,p[0],p[1]+10,1.6,3.4,'#c98f2b')}}};
 case'bootsbauer':return{f:[-1.3,-.7,-.1,.6],h:26,wl:'#a8784e',wr:'#835a38',pat:'plank',pl:3,rh:24,rc:'#6b5040',cur:'#e8d9b8',wl2:[[-1.1,-.8,8,18]],dl:[-.75,-.45,16],post:(QL,QR,c,P)=>{for(const[x,y]of[[.35,-.35],[1,-.35],[.35,.35],[1,.35]]){const p=P(x,y,0);ln(c,p,[p[0],p[1]-8],OUT,LW*2)}const m=P(.68,0,9);c.beginPath();c.moveTo(m[0]-22,m[1]-2);c.lineTo(m[0]+22,m[1]-2);c.lineTo(m[0]+15,m[1]+7);c.lineTo(m[0]-15,m[1]+7);c.closePath();c.fillStyle='#c98f5a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();for(let k=-2;k<=2;k++)ln(c,[m[0]+k*7,m[1]-2],[m[0]+k*5,m[1]+7],'rgba(70,40,20,.4)',LW*.6)}};
 case'flusshafen':return{f:[-1.3,-.7,.05,.6],h:32,wl:'#c9b89a',wr:'#a8957a',pat:'stone',pl:4,rh:26,rc:'#5a4a5a',ridge:'y',cur:'#e8d9b8',wl2:[[-1.1,-.85,8,20]],dl:[-.75,-.35,20,'#4a3a2e'],wr2:[[-.4,-.1,10,22],[.1,.4,10,22]],post:(QL,QR,c,P)=>{
  hangSign(c,P(-.4,.6,26),'Hafen','#2f6f8f');box(c,P,.15,-.7,1.3,.65,0,4,'#a8784e','#8a5a38','#7a4b2e');for(let k=0;k<5;k++)ln(c,P(.15+k*.23,-.7,4.1),P(.15+k*.23,.65,4.1),'rgba(70,40,20,.35)',LW*.6);
  for(const[x,y]of[[.35,-.45],[.62,-.45]]){const p=P(x,y,4);box(c,P,x-.12,y-.12,x+.12,y+.12,4,11,'#c9a46a','#a8784e','#8a5a38');ln(c,P(x-.12,y,11),P(x+.12,y,11),'rgba(70,40,20,.5)',LW*.6)}
  for(const[x,y]of[[.4,.35],[.58,.42]]){const p=P(x,y,4);barrel(c,p[0],p[1])}
  const cb=P(1.05,-.35,4),ct=P(1.05,-.35,30),arm=P(1.45,-.35,28);ln(c,cb,ct,OUT,LW*3);ln(c,cb,ct,'#6a4126',LW*1.7);ln(c,P(1.05,-.35,26),arm,OUT,LW*2.4);ln(c,P(1.05,-.35,26),arm,'#6a4126',LW*1.2);ln(c,P(1.05,-.35,14),P(1.3,-.35,26),'#6a4126',LW);
  const sw=Math.sin(t*1.3)*1.5,hk=[arm[0]+sw,arm[1]+12];ln(c,arm,hk,'#3a3640',LW*.7);box(c,isoP(hk[0],hk[1]+8),-.1,-.1,.1,.1,0,7,'#c9a46a','#a8784e','#8a5a38')}};
 case'feuerwehr':return{f:[-.75,-.65,.2,.6],h:30,wl:'#c0584e',wr:'#9e4440',pat:'stone',pl:4,rh:22,rc:'#4a3f4a',cur:'#e8d9b8',wl2:[[-.6,-.4,18,26]],dl:[-.3,.15,22,'#6a2a22'],wr2:[[-.2,.1,12,22]],post:(QL,QR,c,P)=>{
  box(c,P,.3,-.65,.75,-.2,0,58,null,'#c0584e','#9e4440');pf(c,[P(.25,-.7,58),P(.8,-.7,58),P(.8,-.15,58),P(.25,-.15,58)],'#4a3f4a');const tp=P(.52,-.42,58);pf(c,[[tp[0]-16,tp[1]+2],[tp[0],tp[1]-16],[tp[0]+16,tp[1]+2]],'#5a4a5a');
  const bl=P(.52,-.2,46);el(c,bl[0],bl[1],3.2,3.6,'#d9a64a');ln(c,[bl[0],bl[1]-4],[bl[0],bl[1]-7],OUT,LW);for(const z of[14,30])pf(c,[P(.75,-.55,z),P(.75,-.3,z),P(.75,-.3,z+7),P(.75,-.55,z+7)],'#2b2238');
  hangSign(c,P(-.6,.6,24),'Feuerwehr','#c4442e');const h1=P(.5,.35,0);c.save();c.translate(h1[0],h1[1]);el(c,0,0,9,4,'#7a4b2e');el(c,0,-3,9,4,'#c4442e');el(c,0,-3,4,2,'#7a4b2e',false);c.restore()}};
 case'bootsverleih':return{f:[-.7,-.55,.7,.55],h:24,wl:'#eef0f2',wr:'#cdd5dc',pat:'plank',pl:4,rh:22,rc:'#2f6f8f',cur:'#c4442e',wl2:[[-.5,-.1,6,16]],dl:[.12,.36,16],wr2:[[-.2,.2,6,16]],post:(QL,QR,c,P)=>{hangSign(c,P(-.2,.55,20),'Boote','#c4442e');const p=P(.9,-.2,0);c.save();c.translate(p[0],p[1]-6);c.rotate(-.5);c.scale(.6,.6);hull(c,0,0,'#f4efe2','#c4442e');c.restore();for(const[x,y]of[[.85,.5],[.95,.25]]){const q=P(x,y,0);ln(c,q,[q[0]+3,q[1]-16],'#8a5a36',LW)}}};
 case'hafenschenke':return{f:[-.72,-.6,.72,.6],h:32,wl:'#e8e0c6',wr:'#c8bea4',pat:'fach',pl:5,rh:28,rc:'#2f4f6f',cur:'#2f6f8f',sh:'#2f6f8f',wl2:[[-.58,-.1,6,18]],dl:[.12,.34,18],wr2:[[-.35,-.1,6,18],[.15,.4,6,18]],ch:[.3,-.3],post:(QL,QR,c,P)=>{hangSign(c,P(-.25,.6,24),'Anker','#2f6f8f');const p=P(.85,.85,0);ln(c,p,[p[0],p[1]-14],OUT,LW*1.6);el(c,p[0],p[1]-16,2.6,3,lit>.05?'#ffe7a0':'#e8e0c6');if(L&&lit>.05)L.push([p[0],p[1]-16,60,lit])}};
 case'arzt':return{f:[-.72,-.6,.72,.6],h:38,wl:'#f2f0ea',wr:'#d2cec4',pat:'plank',pl:5,rh:26,rc:'#5a6a7a',cur:'#fbfdff',sh:'#b8433a',wl2:[[-.58,-.1,5,18],[-.55,-.3,24,33,1],[.25,.5,24,33,1]],dl:[.12,.34,19],wr2:[[-.35,-.1,24,33,1],[.15,.4,24,33,1]],ch:[.3,-.3],post:(QL,QR,c,P)=>{hangSign(c,P(-.25,.6,28),'Arzt','#b8433a');const p=P(.55,.65,30);c.fillStyle='#fbfdff';c.fillRect(p[0]-6,p[1]-6,12,12);c.fillStyle='#d9473e';c.fillRect(p[0]-1.6,p[1]-4.5,3.2,9);c.fillRect(p[0]-4.5,p[1]-1.6,9,3.2)}};
 case'zeitung':return{f:[-.72,-.6,.72,.6],h:40,wl:'#efe6d0',wr:'#cfc6b6',pat:'fach',pl:5,rh:28,rc:'#3a3640',cur:'#f6f0dc',sh:'#3a3640',wl2:[[-.58,-.1,5,18],[-.55,-.3,26,35,1],[.25,.5,26,35,1]],dl:[.12,.34,19],wr2:[[-.35,-.1,26,35,1],[.15,.4,26,35,1]],ch:[.3,-.3],post:(QL,QR,c,P)=>{hangSign(c,P(-.25,.6,30),'Bote','#3a3640')}};
 case'apotheke':return{f:[-.72,-.6,.72,.6],h:40,wl:'#e8ecdc',wr:'#c6cab8',pat:'stone',pl:5,rh:26,rc:'#4a5a6a',cur:'#3e7a52',sh:'#3e7a52',wl2:[[-.58,-.1,5,18],[-.55,-.3,26,35,1],[.25,.5,26,35,1]],dl:[.12,.34,19],wr2:[[-.35,-.1,26,35,1],[.15,.4,26,35,1]],ch:[.3,-.3],
  post:(QL,QR,c,P)=>{sign(c,P,[-.72,-.6,.72,.6],'L',[-.62,.05],20,'Apotheke','#3e7a52','#fbfdff')}};
 case'post':return{f:[-1.3,-.7,1.25,.6],h:36,wl:'#ecd28a',wr:'#ccb066',pat:'plank',pl:5,rh:28,rc:'#6a4a3a',sh:'#2f4364',cur:'#fbfdff',wl2:[[-1.1,-.85,10,22,1],[-.55,-.3,10,22,1],[.35,.6,10,22,1],[.85,1.1,10,22,1]],dl:[-.1,.12,22],ch:[.7,-.4],
  post:(QL,QR,c,P)=>{sign(c,P,[-1.3,-.7,1.25,.6],'L',[-.4,.4],25,'Post','#2f4364','#ecd28a');const h=P(1.25,.0,26);c.strokeStyle='#c98f2b';c.lineWidth=LW*1.8;c.beginPath();c.arc(h[0],h[1],4,0,4.5);c.stroke()}};
 case'liederhalle':return{f:[-1.3,-.7,1.25,.6],h:38,wl:'#eef0e2',wr:'#cfd6bc',pat:'fach',pl:6,rh:30,rc:'#3e6a5a',sh:'#2e5246',cur:'#6aa0c9',wl2:[[-1.1,-.85,10,22,1],[-.6,-.35,10,22,1],[.35,.6,10,22,1],[.85,1.1,10,22,1]],dl:[-.12,.14,24],wr2:[[-.4,-.15,10,22,1],[.15,.4,10,22,1]],ch:[.7,-.4],
  post:(QL,QR,c,P)=>{hangSign(c,P(-.25,.6,30),'Lieder','#3e6a5a');const q=P(.9,.2,46);c.font='14px serif';c.fillStyle=OUT;c.fillText('♪',q[0],q[1]-Math.abs(Math.sin(t*2))*4)}};
 case'gasthaus':return{f:[-1.3,-.7,1.25,.6],h:40,wl:'#f3e8d2',wr:'#d4c4a6',pat:'fach',pl:6,rh:32,rc:'#9a463a',sh:'#7a2a26',cur:'#b8433a',wl2:[[-1.1,-.85,10,22,1],[-.6,-.35,10,22,1],[.35,.6,10,22,1],[.85,1.1,10,22,1]],dl:[-.12,.14,24],wr2:[[-.4,-.15,10,22,1],[.15,.4,10,22,1]],ch:[.7,-.4],
  post:(QL,QR,c,P)=>{hangSign(c,P(-.25,.6,30),'Gasthaus');box(c,P,.3,.75,.9,.85,3,5,'#fbfdff','#8a5236','#6a3a26');for(const u of[-1.1,1.1]){const l=P(u,.72,0);ln(c,l,[l[0],l[1]-14],OUT,LW*1.6);el(c,l[0],l[1]-16,2.6,3,lit>.05?'#ffe7a0':'#e8e0c6');if(L&&lit>.05)L.push([l[0],l[1]-16,70,lit])}}};
 case'tanzsaal':return{f:[-1.3,-.7,1.25,.6],h:42,wl:'#ead2c8',wr:'#c8aea4',pat:'plank',pl:5,rh:24,rc:'#59607a',cur:'#c98f2b',wl2:[[-1.1,-.8,8,32],[-.45,-.15,8,32],[.25,.55,8,32],[.85,1.1,8,32]],dr:[-.12,.16,24],wr2:[[-.4,-.15,8,30]],
  post:(QL,QR,c,P)=>{sign(c,P,[-1.3,-.7,1.25,.6],'L',[-.6,.6],34,'Tanzsaal','#5a2a4a','#ffd6ea')}};
 case'kirche':return{f:[-1.1,-1.2,1.2,1.0],h:44,wl:'#e8e2d8',wr:'#c8c0b2',pat:'stone',pl:8,rh:40,rc:'#5a5a6a',ridge:'y',cur:'#d8c08a',wl2:[[-.4,.4,48,62]],dl:[-.2,.2,28,'#5a3424'],wr2:[[-.9,-.6,12,36],[-.15,.15,12,36],[.55,.85,12,36]],
  post:(QL,QR,c,P)=>{box(c,P,-.45,.65,.45,1.25,0,74,null,'#e8e2d8','#c8c0b2');const cl=P(0,1.25,62);el(c,cl[0],cl[1],5,5,'#fbfdff');ln(c,cl,[cl[0],cl[1]-3.5],OUT,LW);ln(c,cl,[cl[0]+2.5,cl[1]],OUT,LW);
   pf(c,[P(-.5,1.3,74),P(.5,1.3,74),P(0,.95,112)],'#4a5a6a');pf(c,[P(.5,.6,74),P(.5,1.3,74),P(0,.95,112)],'#3a4a5a');c.fillStyle='#f6f9fe';pf(c,[P(-.3,1.3,80),P(.3,1.3,80),P(0,.95,104)],'#f6f9fe',false);
   const tp=P(0,.95,112);ln(c,tp,[tp[0],tp[1]-10],OUT,LW*1.6);ln(c,[tp[0]-3,tp[1]-7],[tp[0]+3,tp[1]-7],OUT,LW*1.6);
   const wl=QL(-.1,.1,48,58);pf(c,wl,lit>.05?mix('#41507a','#ffd57e',lit):'#8fb6dd');if(L&&lit>.05)L.push([(wl[0][0]+wl[2][0])/2,(wl[0][1]+wl[2][1])/2,60,lit])}};
 }return null}
