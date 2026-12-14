function cartFront(c){// nahe Deichsel, Kummet und Geschirr über dem Pferd
 c.beginPath();c.moveTo(-19,-11);c.lineTo(9.5,-12.6);c.strokeStyle=OUT;c.lineWidth=2.4;c.stroke();c.strokeStyle='#7a5236';c.lineWidth=1.2;c.stroke();
 c.beginPath();c.moveTo(-6,-16.4);c.quadraticCurveTo(-5.4,-11.5,-5.8,-7.4);c.strokeStyle='#3a2418';c.lineWidth=1.2;c.stroke();
 c.save();c.translate(8.4,-15.6);c.rotate(-.55);c.beginPath();c.ellipse(0,0,2.4,4.6,0,0,6.283);c.strokeStyle=OUT;c.lineWidth=3.2;c.stroke();c.strokeStyle='#5a3424';c.lineWidth=2;c.stroke();c.beginPath();c.arc(0,-4.4,.9,0,6.283);c.fillStyle='#e8b84a';c.fill();c.restore()}
function horse(c,x,y,dir,t,col,cart,drv){const fl=(dir===0||dir===1?1:-1)*MIRV;c.save();c.translate(x,y);c.scale(fl,1);
 el(c,cart?-12:0,1,cart?28:14,4,'rgba(50,60,100,.25)',false);
 if(cart){cartSide(c,t,!!t);if(drv){c.restore();person(c,{look:{c:col,h:'#2b2238',r:'#3a2a1f',hs:1},sex:'m',kid:false,id:5},x+fl*-24,y-14,1,'ride',t,false,0,false);c.save();c.translate(x,y);c.scale(fl,1)}}
 horseBody(c,cart?0:hk(col)%5,t,!!t,0,!cart);
 if(cart){cartFront(c);if(drv){c.beginPath();c.moveTo(-20,-22);c.quadraticCurveTo(-4,-19,13.6,-21.6);c.strokeStyle='#3a2418';c.lineWidth=.7;c.stroke()}}
 if(!cart){c.restore();person(c,{look:{c:col,h:'#2b2238',r:'#3a2a1f',hs:1},sex:'m',kid:false,id:3},x+fl*1,y-12,1,'ride',t,false,0,false);return}
 c.restore()}
function deer(c,x,y,f,ph,mv,ty){c.save();c.translate(x,y);c.scale(f*MIRV,1);const r=mv?Math.sin(ph):0;
 if(ty==='fuchs'){el(c,0,1,7,2.2,'rgba(50,60,100,.2)',false);for(const[lx,o]of[[-3,r],[-1.5,-r],[3,-r],[4.5,r]])ln(c,[lx,-4],[lx+o,0],'#3a2a22',1.3);el(c,0,-5.5,6.5,2.8,'#d86a2a');el(c,0,-4.2,4,1.2,'#f2e6d2',false);
  c.beginPath();c.moveTo(-6,-6);c.quadraticCurveTo(-12,-6+Math.sin(ph*.5)*1.5,-14,-3);c.lineWidth=4;c.strokeStyle='#d86a2a';c.lineCap='round';c.stroke();el(c,-14,-3,1.8,1.6,'#fbfdff',false);
  el(c,7,-8,3.2,2.6,'#d86a2a');pf(c,[[5.5,-10],[6.2,-13.5],[7.6,-10.2]],'#d86a2a');pf(c,[[7.8,-10.2],[9,-13.2],[9.6,-9.6]],'#d86a2a');pf(c,[[9.5,-8.6],[12.5,-7.4],[9.6,-6.8]],'#f2e6d2');el(c,12.4,-7.4,.7,.6,'#2b2238',false);c.restore();return}
 const big=ty==='hirsch',body=big?'#8a5a34':'#b07c50';if(big)c.scale(1.35,1.35);el(c,0,1,9,3,'rgba(50,60,100,.2)',false);
 for(const[lx,o]of[[-4,r],[-2,-r],[4,-r],[6,r]])ln(c,[lx,-8],[lx+o,0],'#5a3a24',1.4);el(c,1,-10,7,4,body);el(c,-6,-11,1.6,1.4,'#fbfdff',false);
 c.beginPath();c.moveTo(6,-12);c.lineTo(9,-18);c.lineTo(12,-17);c.lineTo(9,-11);c.closePath();c.fillStyle=body;c.fill();c.strokeStyle=OUT;c.lineWidth=.8;c.stroke();el(c,11,-18,2.6,1.6,body);
 if(big){for(const s of[-1,1]){ln(c,[10,-19],[8+s*3,-28],'#e8dcc0',1.3);ln(c,[9+s*1.5,-23],[12+s*1.5,-25],'#e8dcc0',1);ln(c,[8.5+s*2.4,-26],[6+s*2.4,-29],'#e8dcc0',.9);ln(c,[8.8+s*2,-25],[11.5+s*2,-28.5],'#e8dcc0',.9)}}
 else{pf(c,[[9.4,-19.2],[8.6,-22],[10.4,-19.6]],body)}c.restore()}
// 6.00 (Finn): Kinder spielen nicht nur Hüpfen. Mit Spielgerät im Garten oder auf dem Spielplatz damit, mit Spielzeug zu Hause damit, sonst wechselnd anderes.
const PSIT=new Set(['sand','snow','top','train','dollk','swing','seesaw','blocks','roll']),PLAYHINT={v:null},PYMODE={schaukel:'swing',wippe:'seesaw',sandkasten:'sand',rutsche:'climb',kletter:'climb',reck:'climb'},PTOY={G:'horse',B:'dollk',M:'train',H:'stick',E:'shop'};
function playMode(p,t){const id=p.id||1,ch=(L,n)=>L[Math.floor(hsh(id*7+n,Math.floor(t/9+id*.37))*L.length)%L.length],H=PLAYHINT.v;
 if(H){if(H.startsWith('kg:'))return H.slice(3);if(H.startsWith('toy:')){const m=PTOY[H.slice(4)];if(m)return ch([m,m,m,'doll','top'],1)}return ch(['top','doll','hop','ball','dollk'],2)}
 const a=typeof A!=='undefined'&&A.get(p.id),ag=p.kid&&typeof ageOf==='function'?ageOf(p):7,snow=typeof SNO==='function'&&SNO()>.3;
 if(a){const X=Math.floor(a.x),Y=Math.floor(a.y);if(typeof yardAt==='function'&&inMap(X,Y)){const e=yardAt(ix(X,Y));const ty=e&&(e.y?e.y.t:e.t);if(ty&&PYMODE[ty])return PYMODE[ty]}
  const k=String(a.key||'');if(/^pl\d/.test(k))return['swing','seesaw','sand','climb','ball','hop','spin'][Math.floor(hsh(id,Math.floor(a.x*2)*31+Math.floor(a.y*2))*7)%7]}
 const L=['hop','ball','hoop','spin','top','stick'];if(snow)L.push('throw','snow','throw');if(ag<5)L.push('doll','doll');return ch(L,3)}
function playDraw(c,M,T,arm,p){const W='#fbfdff';
 if(M==='throw'){const f=(T%2.4)/2.4;if(f<.5){const b=f/.5;arm([4,-16],[8-b*6,-20-b*4]);el(c,8-b*6,-22-b*4,1.8,1.8,W)}else{const b=(f-.5)/.5;arm([4,-16],[9,-19]);el(c,9+b*26,-22-Math.sin(b*Math.PI)*9+b*6,1.8,1.8,W)}arm([-4,-16],[-7,-19]);return}
 if(M==='ball'){const by=-Math.abs(Math.sin(T*3.5))*11;arm([4,-16],[7,-10+by*.35]);arm([-4,-16],[-5,-10]);el(c,8,-1.4+by,2.4,2.4,'#c4442e');ln(c,[6,-1.4+by],[10,-1.4+by],W,.8);return}
 if(M==='hoop'){const r=Math.abs(Math.cos(T*2))*2.2+1.2;arm([4,-16],[7,-11]);arm([-4,-16],[-5,-10]);c.strokeStyle=OUT;c.lineWidth=2.2;c.beginPath();c.ellipse(11,-6,r,6,0,0,6.283);c.stroke();c.strokeStyle='#b07a4e';c.lineWidth=1.1;c.stroke();ln(c,[7,-11],[10.5,-7],'#7a4b2e',1);return}
 if(M==='spin'){const a=Math.sin(T*5)*1.5;arm([4,-16],[11,-17+a]);arm([-4,-16],[-11,-17-a]);return}
 if(M==='snow'){const g=1.8+(T%10)/10*2.4,d=Math.sin(T*3);arm([4,-16],[5,-6+d]);arm([-4,-16],[1,-6-d]);el(c,5,-3,g+.6,g,W);return}
 if(M==='top'){arm([4,-16],[6,-6]);arm([-4,-16],[-3,-9]);const w=Math.sin(T*9)*.5;c.save();c.translate(9,-1);c.rotate(w*.15);pf(c,[[-2.4,-3.5],[2.4,-3.5],[0,1.2]],['#c4442e','#3a6aa8','#e8c25a'][Math.floor(T*12)%3]);ln(c,[0,-3.5],[0,-5.5],'#7a4b2e',1);c.restore();return}
 if(M==='doll'||M==='dollk'){c.save();c.rotate(Math.sin(T*1.6)*.06);arm([4,-16],[2,-12]);arm([-4,-16],[-2,-12]);el(c,0,-11.6,2.2,3,'#c4442e');el(c,0,-15.4,1.6,1.6,'#f2c9a5');c.restore();return}
 if(M==='swing'){arm([4,-16],[4,-23]);arm([-4,-16],[-4,-23]);ln(c,[4,-23],[4,-38],'#7a6a5a',.8);ln(c,[-4,-23],[-4,-38],'#7a6a5a',.8);return}
 if(M==='seesaw'){arm([4,-16],[3,-11]);arm([-4,-16],[-3,-11]);return}
 if(M==='sand'){const d=Math.sin(T*3)*2;arm([4,-16],[7,-6+d]);arm([-4,-16],[-4,-9]);ln(c,[7,-6+d],[10,-2+d],'#7a4b2e',1);pf(c,[[9,-2.5+d],[12,-1.5+d],[11,.5+d],[8.5,-.5+d]],'#9aa0ad');cyl(c,-8,-1,2,3,'#c4442e','#e8d8b8');return}
 if(M==='climb'){arm([4,-16],[6,-34]);arm([-4,-16],[-6,-34]);ln(c,[-11,-34.5],[11,-34.5],OUT,2.4);ln(c,[-11,-34.5],[11,-34.5],'#9a7a5a',1.2);return}
 if(M==='train'){const o=Math.sin(T*1.2)*4;arm([4,-16],[6+o,-5]);arm([-4,-16],[-2,-9]);for(let k=0;k<2;k++){const x=8+o+k*4.6;pf(c,[[x-2,-3.8],[x+2,-3.8],[x+2,-.8],[x-2,-.8]],k?'#3a6aa8':'#c4442e');el(c,x-1.2,-.6,.9,.9,'#2b2238',false);el(c,x+1.2,-.6,.9,.9,'#2b2238',false)}ln(c,[8+o,-3.8],[8+o,-5.6],'#2b2238',1.2);return}
 if(M==='horse'){const o=Math.sin(T*1.4)*2.5;arm([4,-16],[7,-10]);arm([-4,-16],[-5,-10]);ln(c,[7,-10],[12+o,-6],'#7a6a5a',.6);el(c,13+o,-5,3,1.8,'#b07a4e');el(c,15.6+o,-7.4,1.4,1.2,'#b07a4e');pf(c,[[10+o,-2],[16+o,-2],[16+o,-1],[10+o,-1]],'#8a5a36');el(c,11+o,-.6,.9,.9,'#2b2238',false);el(c,15+o,-.6,.9,.9,'#2b2238',false);return}
 if(M==='stick'){arm([4,-16],[3,-15]);arm([-4,-16],[1,-12]);ln(c,[-4,0],[5,-21],'#7a4b2e',1.3);el(c,6.5,-22,2.6,1.7,'#b07a4e');el(c,8.4,-21.4,1.3,1,'#b07a4e');ln(c,[5.2,-23.4],[4.2,-21],'#5a3424',1);return}
 if(M==='shop'){const d=Math.max(0,Math.sin(T*2))*3;arm([4,-16],[7,-13-d]);el(c,7.6,-14.6-d,1.4,1.4,'#e8a84a');arm([-4,-16],[-6,-10]);ln(c,[-8.5,-12],[-3.5,-12],'#7a4b2e',1);pf(c,[[-8.5,-12],[-3.5,-12],[-4.2,-8.6],[-7.8,-8.6]],'#c9a06a');return}
 if(M==='blocks'){const d=Math.max(0,Math.sin(T*2.2))*4;arm([4,-16],[6,-6-d]);pf(c,[[4.6,-7.6-d],[7.4,-7.6-d],[7.4,-4.8-d],[4.6,-4.8-d]],['#d9473e','#3f6596','#e8b84a','#5f9f46'][Math.floor(T/2.85)%4]);arm([-4,-16],[-3,-8]);return}
 if(M==='ring'){arm([4,-16],[10,-12]);arm([-4,-16],[-10,-12]);return}
 if(M==='roll'){arm([4,-16],[5,-6]);arm([-4,-16],[-3,-6]);return}
 arm([4,-16],[7,-22]);arm([-4,-16],[-6,-10]);el(c,8,-24,1.8,1.8,W)}
let FISHW=null;
function person(c,p,x,y,s,anim,t,mv,ph,det){const L0=LW;LW=L0/Math.max(.2,s*(p.kid?.74:1));try{return person0(c,p,x,y,s,anim,t,mv,ph,det)}finally{LW=L0}}
// 6.27: Frisuren (Haarfarbe look.r). Frauen: Dutt, Zöpfe, Knoten mit Scheitel, offenes Haar. Männer: kurz, Seitenscheitel, Locken. Kinder ähnlich.
function hairDraw(c,p,kid,f,lw){const col=p.look.r||'#5a3a26',st=Math.floor(hsh((p.id||1)*5+1,23)*4),dk=mix(col,'#1a1420',.25);c.strokeStyle=OUT;c.lineWidth=lw;c.lineJoin='round';
 const cap=part=>{c.beginPath();c.moveTo(-5.9,-22.6);c.bezierCurveTo(-6.6,-31.2,6.6,-31.2,5.9,-22.6);if(part){c.quadraticCurveTo(4.6,-26.2,0,-27.2);c.quadraticCurveTo(-4.6,-26.2,-5.9,-22.6)}else{c.quadraticCurveTo(3.4,-27.4,-1.2,-26);c.quadraticCurveTo(-4.6,-25.2,-5.9,-22.6)}c.closePath();c.fillStyle=col;c.fill();c.stroke()};
 if(f){if(st===1||kid&&st===3){for(const s of[-1,1])for(let i=0;i<3;i++)el(c,s*(5.7+i*.25),-21.4+i*2.3,1.5,1.4,col);el(c,-6.3,-15.6,1,.8,'#b8433a',false);el(c,6.3,-15.6,1,.8,'#b8433a',false);cap(true)}
  else if(st===3){c.beginPath();c.moveTo(-6,-25);c.quadraticCurveTo(-7.4,-20,-6.4,-15.5);c.lineTo(-3.8,-16.5);c.lineTo(-4.4,-24);c.closePath();c.fillStyle=col;c.fill();c.stroke();c.beginPath();c.moveTo(6,-25);c.quadraticCurveTo(7.4,-20,6.4,-15.5);c.lineTo(3.8,-16.5);c.lineTo(4.4,-24);c.closePath();c.fill();c.stroke();cap(false)}
  else if(st===2){el(c,-5.4,-27.4,2.4,2.2,col);cap(true);ln(c,[0,-30],[0,-27.4],dk,.7)}
  else{el(c,0,-30.8,kid?2:2.7,kid?1.9:2.5,col);cap(false)}}
 else{if(st===2&&!kid){c.beginPath();for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;c.moveTo(Math.cos(a)*5.4+1.6,-25.4+Math.sin(a)*5.2);c.arc(Math.cos(a)*5.4,-25.4+Math.sin(a)*5.2,1.6,0,6.283)}c.fillStyle=col;c.fill();c.stroke();cap(false)}
  else{cap(st===1);if(st===1)ln(c,[-1.6,-30],[-1.2,-27],dk,.7)}}}
function person0(c,p,x,y,s,anim,t,mv,ph,det){// 6.09: sitb/cardsb = von hinten gesehen (am Tisch auf der vorderen Seite, in der Schulbank)
 const BACK=/^(sitb|cardsb)/.test(anim||'');let LDIR=1;if(BACK){LDIR=/x$/.test(anim)?-1:1;if(typeof RMIR!=='undefined'&&RMIR)LDIR=-LDIR;anim='sitback';det=false}
const kid=p.kid,f=p.sex==='f',L=p.look,k=kid?.74:1,warm=COLDV<.15+hsh(p.id||1,3)*.7,CC=warm?(L.cs||(L.cs=mix(L.c,'#fff4dc',.38))):L.c;c.save();c.translate(x,y);c.scale(s*k,s*k);
 if(anim==='swim'){const lw0=LW;el(c,0,0,9,3.4,'rgba(255,255,255,.35)',false);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=lw0*.8;c.beginPath();c.ellipse(0,0,7+Math.sin(t*3+(p.id||0))*1.5,2.6,0,0,6.283);c.stroke();el(c,0,-4,5,5,'#f2c9a5');c.strokeStyle=OUT;c.lineWidth=lw0;c.beginPath();c.arc(0,-4,5,0,6.283);c.stroke();c.beginPath();c.arc(0,-5,5.2,Math.PI,0);c.fillStyle=f?L.r||L.h:L.h==='#efe6d0'?'#7a5a3a':L.h;c.fill();c.stroke();const sw2=Math.sin(t*4+(p.id||0));ln(c,[-5,-1],[-9,-3+sw2*2],OUT,lw0*2.2);ln(c,[5,-1],[9,-3-sw2*2],OUT,lw0*2.2);ln(c,[-5,-1],[-9,-3+sw2*2],'#f2c9a5',lw0*1.1);ln(c,[5,-1],[9,-3-sw2*2],'#f2c9a5',lw0*1.1);c.restore();return}
 const PM=anim==='play'?playMode(p,t):null,PT=t+(p.id||0)*1.37;
 const SIT=anim==='sit'||anim==='pew'||anim==='cards'||anim==='sitback'||PM&&PSIT.has(PM);if(SIT)c.translate(0,anim==='pew'?5:anim==='sitback'?-1:1.5);
 if(PM==='swing'){const w=Math.sin(PT*2.2);c.translate(w*5,-Math.abs(w)*2.5)}if(PM==='seesaw')c.translate(0,-(Math.sin(PT*1.8)+1)*3.5);if(PM==='climb')c.translate(0,-7+Math.sin(PT*1.2));if(PM==='spin'&&Math.cos(PT*3)<0)c.scale(-1,1);
 const lw=LW*1.15;if(anim!=='ride')el(c,0,0,6.5,2.5,'rgba(50,60,100,.25)',false);
 let bob=0,sw=0;if(mv){sw=Math.sin(ph);bob=Math.abs(Math.cos(ph))*1.2}
 if(anim==='dance'){bob=Math.abs(Math.sin(t*6+p.id))*3;sw=Math.sin(t*6+p.id)*.8}if(anim==='pairL'||anim==='pairR'){const w=Math.sin(t*2.6);bob=Math.abs(w)*1.3;sw=w*.55;c.rotate((anim==='pairL'?1:-1)*.06*Math.sin(t*1.3))}if(anim==='play'){bob=PM==='hop'?Math.max(0,Math.sin(t*4+p.id))*4:PM==='stick'?Math.max(0,Math.sin(PT*6))*3:PM==='ball'||PM==='hoop'?Math.abs(Math.sin(PT*3))*.8:0;if(PM==='stick'||PM==='hoop'||PM==='horse')sw=Math.sin(PT*6)*.6}if(anim==='skate'){sw=Math.sin(t*3+p.id)*.6}
 c.translate(0,-bob);c.lineCap='round';c.lineJoin='round';
 const leg=(a,b,col)=>{c.strokeStyle=OUT;c.lineWidth=4.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=col;c.lineWidth=2.4;c.stroke()};
 if(anim==='ride'){leg([-2,-8],[-5,-4],'#3a3a4a');leg([2,-8],[5,-4],'#3a3a4a')}
 // 5.99: Sitzen mit angewinkelten Beinen: Knie nach vorn, Unterschenkel nach unten
 else if(anim==='sitback'){// von hinten: Oberschenkel gehen nach vorn unter den Tisch, die Unterschenkel hängen dort herab (der Knick)
  const lc=f&&!kid?'#5a4a5a':'#3a3a4a',d=LDIR;for(const o of[-1.4,1.4]){leg([o,-6.8],[d*4.6+o*.6,-9],lc);leg([d*4.6+o*.6,-9],[d*4.8+o*.6,-1.8],lc);el(c,d*5.5+o*.6,-1.3,2,1.1,'#3a2a22')}}
 else if(SIT&&anim==='pew'){const lc=f&&!kid?'#5a4a5a':'#3a3a4a';if(!f||kid){leg([-2,-8],[-2.6,-6],lc);leg([2,-8],[2.6,-6],lc)}leg([-2.6,-6],[-2.8,-3],lc);leg([2.6,-6],[2.8,-3],lc);el(c,-3,-2.8,2.3,1.4,'#3a2a22');el(c,3,-2.8,2.3,1.4,'#3a2a22')}
 else if(SIT){const lc=f&&!kid?'#5a4a5a':'#3a3a4a';if(!f||kid){leg([-2,-7.5],[-2.9,-4.8],lc);leg([2,-7.5],[2.9,-4.8],lc)}leg([-2.9,-4.8],[-3,-2.2],lc);leg([2.9,-4.8],[3,-2.2],lc);el(c,-3.1,-1.7,2.3,1.3,'#3a2a22');el(c,3.1,-1.7,2.3,1.3,'#3a2a22')}
 else if(!f||kid){leg([-2,-8],[-2+sw*2.4,-.8],'#3a3a4a');leg([2,-8],[2-sw*2.4,-.8],'#3a3a4a');el(c,-2+sw*2.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*2.4,-.6,2.4,1.5,'#3a2a22')}
 else{el(c,-2+sw*1.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*1.4,-.6,2.4,1.5,'#3a2a22')}
 c.beginPath();if(f&&!kid&&SIT){c.moveTo(-7,-5.6);c.quadraticCurveTo(-5,-12,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-12,7,-5.6);c.quadraticCurveTo(0,-3.8,-7,-5.6)}
 else if(f&&!kid){c.moveTo(-7.5+sw*.6,-1.2);c.quadraticCurveTo(-5,-12,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-12,7.5+sw*.6,-1.2);c.quadraticCurveTo(0,.6,-7.5+sw*.6,-1.2)}
 else if(f){c.moveTo(-6.5,-6.5);c.quadraticCurveTo(-5,-15,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-15,6.5,-6.5);c.quadraticCurveTo(0,-4.8,-6.5,-6.5)}
 else{c.moveTo(-5.5,-6);c.lineTo(-5,-18);c.quadraticCurveTo(0,-20.5,5,-18);c.lineTo(5.5,-6);c.quadraticCurveTo(0,-5,-5.5,-6)}
 c.closePath();c.fillStyle=CC;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();
 if(f&&!kid&&!BACK){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(-3.2,-15);c.lineTo(3.2,-15);c.lineTo(4.4,SIT?-6:-4);c.lineTo(-4.4,SIT?-6:-4);c.closePath();c.fill()}
 c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(-4.5,-17);c.quadraticCurveTo(-4,-12,-5,-7);c.lineTo(-3,-7);c.quadraticCurveTo(-2.4,-12,-2.6,-18);c.fill();
 if(det&&!f){el(c,0,-14,.7,.7,OUT,false);el(c,0,-10.5,.7,.7,OUT,false)}
 if(!warm){c.fillStyle=L.h==='#efe6d0'?'#b8433a':L.h;c.beginPath();c.ellipse(0,-18.6,5,1.8,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.stroke()}
 const arm=(a,b)=>{c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=CC;c.lineWidth=2.3;c.stroke();el(c,b[0],b[1],1.5,1.5,'#f2c9a5',false)};
 if(anim==='chop'){const a=-1.9+Math.sin(t*8)*1.2,e=[4+Math.cos(a)*8,-16+Math.sin(a)*8];arm([4,-16],e);arm([-4,-16],[-2,-11]);c.strokeStyle='#7a4b2e';c.lineWidth=1.6;c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7);c.stroke();el(c,e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7,2.4,1.8,'#a4adbb')}
 else if(anim==='peel'){// 6.25: Bäcker schiebt mit dem Brotschieber Laibe in den Ofen
  const s=Math.sin(t*1.6),d=s*3;arm([4,-16],[8+d,-12]);arm([-4,-16],[3+d,-13]);ln(c,[-2+d,-15],[16+d,-7],'#a07a4e',1.3);pf(c,[[14+d,-8.5],[22+d,-5.5],[21+d,-3],[13+d,-6]],'#c49a6a');if(s<.3)el(c,18+d,-7,2.6,1.3,'#c07a32')}
 else if(anim==='shovel'){const s=Math.sin(t*4),d=s*2;arm([4,-16],[7,-9+d]);arm([-4,-16],[2,-13+d]);ln(c,[-1,-18+d],[10,0+d*.4],'#7a4b2e',1.4);pf(c,[[8,-1+d*.4],[14,1+d*.4],[13,4+d*.4],[7,2+d*.4]],'#9aa0ad');if(s>.5){el(c,14,-5-s*5,1.8,1.3,'#f6f9fe',false);el(c,16,-8-s*4,1.2,1,'#f6f9fe',false)}}
 else if(anim==='fork'){const d=Math.sin(t*3)*1.5;arm([4,-16],[6,-10+d]);arm([-4,-16],[1,-13+d]);ln(c,[-3,-22+d],[10,-2+d],'#7a4b2e',1.4);ln(c,[-3,-22+d],[-5,-26+d],'#9aa0ad',1);ln(c,[-3,-22+d],[-2,-26.5+d],'#9aa0ad',1)}
 else if(anim==='fish'){// 6.23 (Finn): Angel zeigt zum Wasser, der Schwimmer liegt im Wasser (FISHW = Bildschirmversatz zum Wasser, aus render.js)
  const F=FISHW,d=F&&F[0]<0?-1:1,ex=F?F[0]:19,ey=F?F[1]+Math.sin(t*2)*.6:-2+Math.sin(t*2);arm([4*d,-16],[7*d,-12]);arm([-4*d,-16],[3*d,-12]);ln(c,[6*d,-12],[18*d,-26],'#7a4b2e',1.2);c.strokeStyle='rgba(30,30,50,.6)';c.lineWidth=.6;c.beginPath();c.moveTo(18*d,-26);c.quadraticCurveTo(ex+(18*d-ex)*.3,ey-6,ex,ey);c.stroke();
  if(F){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=.7;c.beginPath();c.ellipse(ex,ey+.6,3.2+Math.sin(t*1.5),1.3,0,0,6.283);c.stroke();c.fillStyle='#e04a3a';c.beginPath();c.arc(ex,ey,1.2,0,6.283);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex,ey-.7,.7,0,6.283);c.fill()}}
 else if(anim==='dance'){const a=Math.sin(t*6+p.id);arm([4,-16],[8,-24+a*3]);arm([-4,-16],[-8,-23-a*3])}
 else if(anim==='pairL'||anim==='pairR'){const d=anim==='pairL'?1:-1,a=Math.sin(t*2.6)*.6;arm([4*d,-16],[6.8*d,-16.5+a]);arm([-4*d,-16],[-2.2*d,-12.2]);if(f&&!kid){c.fillStyle=mix(L.c,'#ffffff',.25);c.beginPath();c.moveTo(-5,-4);c.quadraticCurveTo(0,-1.5+a,5,-4);c.lineTo(4,-8);c.lineTo(-4,-8);c.closePath();c.fill()}}
 else if(anim==='play')playDraw(c,PM,PT,arm,p)
 else if(anim==='skate'){arm([4,-16],[10,-15]);arm([-4,-16],[-10,-14])}
 else if(anim==='ride'){arm([4,-16],[8,-12]);arm([-4,-16],[3,-11])}
 else if(anim==='serve'){arm([4,-16],[8,-21]);arm([-4,-16],[-6,-11]);pf(c,[[5,-21.5],[11.5,-21.5],[12,-20.5],[4.5,-20.5]],'#b08a5a');cyl(c,6.8,-22,1.5,3.2,'#e8c25a','#fbf6e6');cyl(c,9.8,-22,1.5,3.2,'#e8c25a','#fbf6e6')}
 else if(anim==='cards'){const a=Math.sin(t*.9+(p.id||0)*2),pl=Math.max(0,Math.sin(t*.7+(p.id||0)*1.7)-.75)*8;arm([4,-16],[6,-13-pl]);arm([-4,-16],[-3,-13]);
  c.save();c.translate(4.5,-14-pl*.5);c.rotate(-.25+a*.05);for(let i=0;i<4;i++){c.save();c.rotate((i-1.5)*.22);c.fillStyle='#fbf6e6';c.strokeStyle=OUT;c.lineWidth=LW*.55;c.beginPath();c.rect(-1.1,-4.2,2.2,3.4);c.fill();c.stroke();c.fillStyle=i%2?'#c4442e':'#2a2a3a';c.fillRect(-.45,-3.6,.9,.9);c.restore()}c.restore()}
 else if(anim==='sit'||anim==='pew'){const a=Math.sin(t*1.5+(p.id||0));arm([4,-16],[7,-12+a*.6]);arm([-4,-16],[-6,-12]);if(anim==='sit'&&hsh(p.id||1,8)<.6){cyl(c,7.6,-11+a*.6,1.8,4,'#e8c25a','#fbf6e6')}}
 else if(anim==='work'){const a=Math.sin(t*3.2+(p.id||0)),b2=Math.sin(t*3.2+(p.id||0)+2);arm([4,-16],[7.5,-12.5+a*1.2]);arm([-4,-16],[-3.5,-12.5+b2*1.2])}
 else if(anim==='carry'){arm([4,-16],[5,-12]);arm([-4,-16],[-5,-12]);c.fillStyle='#e8dcc0';c.strokeStyle=OUT;c.lineWidth=LW*.7;c.beginPath();c.ellipse(0,-11.5,5,4,0,0,7);c.fill();c.stroke()}
 else if(anim==='sitback'){arm([4.4,-16],[6,-11.5]);arm([-4.4,-16],[-6,-11.5])}
 else if(anim==='chat'){const a=Math.sin(t*2+(p.id||0))*.5;arm([4,-16],[6,-11+a]);arm([-4,-16],[-6,-9.5])}
 else{arm([4,-16],[5.5+sw*.6,-9.5-sw]);arm([-4,-16],[-5.5-sw*.6,-9.5+sw])}
 el(c,0,-24,5.4,5.4,'#f2c9a5');
 if(BACK){const L2=p.look,hc=kid?L2.r:f?(L2.hs===0?(L2.h==='#2b2238'?'#b8433a':L2.h):L2.hs===2?'#efe6d0':L2.r):L2.r;el(c,0,-24.7,5.5,5.1,hc||'#5a3a26')}
 if(det){el(c,-1.9,-24.3,.75,.95,OUT,false);el(c,1.9,-24.3,.75,.95,OUT,false);el(c,-3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);el(c,3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);
  c.strokeStyle=OUT;c.lineWidth=.6;c.beginPath();c.arc(0,-22.2,1.3,.3,2.8);c.stroke();if(!f&&!kid&&(p.id||0)%3===0){c.lineWidth=1;c.beginPath();c.moveTo(-2.6,-21.2);c.quadraticCurveTo(0,-22.6,2.6,-21.2);c.stroke()}}
 if(kid&&warm&&!BACK)hairDraw(c,p,true,f,lw);
 else if(kid){c.beginPath();c.arc(0,-25,5.6,Math.PI,0);c.closePath();const kh=warm?(f?L.r||'#7a5a3a':'#8a6a44'):L.h;c.fillStyle=kh;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();if(!warm){el(c,0,-31.5,2.2,2.2,'#fbfdff');pf(c,[[-5.8,-25.5],[5.8,-25.5],[5.8,-24],[-5.8,-24]],'#fbfdff',false)}else if(f){el(c,-5.6,-23,1.6,2.4,kh)}}
 // 6.27 (Finn): Bei warmem Wetter tragen die meisten keine Kopfbedeckung mehr, sondern Haare in verschiedenen Frisuren. Nur manche behalten Mütze, Hut, Kopftuch oder Haube.
 else if(warm&&!BACK&&!(f?hsh((p.id||1)*7+3,17)<.2:(L.hs<2?hsh((p.id||1)*7+3,17)<.4:SEA===2&&hsh((p.id||1)*7+3,17)<.5)))hairDraw(c,p,false,f,lw);
 else if(!f){if(L.hs===0){c.beginPath();c.ellipse(0,-27.5,5.8,3.6,0,Math.PI,0);c.fillStyle=L.h;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();el(c,3.5,-27.2,3.6,1.3,L.h)}
  else if(L.hs===1){el(c,0,-27.6,7.6,2.2,L.h);c.beginPath();c.moveTo(-4.2,-28);c.lineTo(-3.6,-33);c.quadraticCurveTo(0,-34.5,3.6,-33);c.lineTo(4.2,-28);c.closePath();c.fillStyle=L.h;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();ln(c,[-4,-29.2],[4,-29.2],'#2b2238',1.2)}
  else if(warm){el(c,0,-27.4,8.4,2.4,'#e0c27a');c.beginPath();c.ellipse(0,-28.6,4.6,3.6,0,Math.PI,0);c.fillStyle='#e8cc84';c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();ln(c,[-4.4,-28.4],[4.4,-28.4],'#b8433a',1.1)}
  else{c.beginPath();c.moveTo(-5.8,-26);c.lineTo(-5.2,-33);c.quadraticCurveTo(0,-35,5.2,-33);c.lineTo(5.8,-26);c.closePath();c.fillStyle='#6b4a2e';c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();for(let k=-4;k<=4;k+=2)ln(c,[k,-27],[k*1.05,-33],'rgba(0,0,0,.2)',.6)}}
 else{if(L.hs===0){c.beginPath();c.moveTo(-6.2,-22);c.quadraticCurveTo(-6.8,-31,0,-31);c.quadraticCurveTo(6.8,-31,6.2,-22);c.quadraticCurveTo(4,-26,0,-26.6);c.quadraticCurveTo(-4,-26,-6.2,-22);c.fillStyle=L.h==='#2b2238'?'#b8433a':L.h;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();
   pf(c,[[-1,-21],[1,-21],[2,-17],[-2,-17]],L.h==='#2b2238'?'#b8433a':L.h)}
  else if(L.hs===1){c.beginPath();c.moveTo(-6,-20.5);c.quadraticCurveTo(-7.5,-30,0,-30);c.quadraticCurveTo(7.5,-30,6,-20.5);c.quadraticCurveTo(4.5,-26,0,-26.2);c.quadraticCurveTo(-4.5,-26,-6,-20.5);c.fillStyle=L.r;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();el(c,0,-31,3,2.6,L.r)}
  else{c.beginPath();c.moveTo(-7,-21);c.quadraticCurveTo(-8,-32,0,-32.5);c.quadraticCurveTo(8,-32,7,-21);c.quadraticCurveTo(4.6,-27,0,-27.5);c.quadraticCurveTo(-4.6,-27,-7,-21);c.fillStyle='#efe6d0';c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();ln(c,[-5,-21],[-3,-17],L.h,1.2);ln(c,[5,-21],[3,-17],L.h,1.2)}}
 if(anim==='skate'){ln(c,[-4,0],[0,0],'#c9ccd6',1);ln(c,[0,.4],[4,.4],'#c9ccd6',1)}
 c.restore()}
