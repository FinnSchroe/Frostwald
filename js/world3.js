function person(c,p,x,y,s,anim,t,mv,ph,det){const L0=LW;LW=L0/Math.max(.2,s*(p.kid?.74:1));try{return person0(c,p,x,y,s,anim,t,mv,ph,det)}finally{LW=L0}}
function person0(c,p,x,y,s,anim,t,mv,ph,det){const kid=p.kid,f=p.sex==='f',L=p.look,k=kid?.74:1,warm=COLDV<.15+hsh(p.id||1,3)*.7,CC=warm?(L.cs||(L.cs=mix(L.c,'#fff4dc',.38))):L.c;c.save();c.translate(x,y);c.scale(s*k,s*k);
 if(anim==='swim'){const lw0=LW;el(c,0,0,9,3.4,'rgba(255,255,255,.35)',false);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=lw0*.8;c.beginPath();c.ellipse(0,0,7+Math.sin(t*3+(p.id||0))*1.5,2.6,0,0,6.283);c.stroke();el(c,0,-4,5,5,'#f2c9a5');c.strokeStyle=OUT;c.lineWidth=lw0;c.beginPath();c.arc(0,-4,5,0,6.283);c.stroke();c.beginPath();c.arc(0,-5,5.2,Math.PI,0);c.fillStyle=f?L.r||L.h:L.h==='#efe6d0'?'#7a5a3a':L.h;c.fill();c.stroke();const sw2=Math.sin(t*4+(p.id||0));ln(c,[-5,-1],[-9,-3+sw2*2],OUT,lw0*2.2);ln(c,[5,-1],[9,-3-sw2*2],OUT,lw0*2.2);ln(c,[-5,-1],[-9,-3+sw2*2],'#f2c9a5',lw0*1.1);ln(c,[5,-1],[9,-3-sw2*2],'#f2c9a5',lw0*1.1);c.restore();return}
 const PM=anim==='play'?playMode(p,t):null,PT=t+(p.id||0)*1.37;
 const SIT=anim==='sit'||anim==='pew'||anim==='cards'||PM&&PSIT.has(PM);if(SIT)c.translate(0,5);
 if(PM==='swing'){const w=Math.sin(PT*2.2);c.translate(w*5,-Math.abs(w)*2.5)}if(PM==='seesaw')c.translate(0,-(Math.sin(PT*1.8)+1)*3.5);if(PM==='climb')c.translate(0,-7+Math.sin(PT*1.2));if(PM==='spin'&&Math.cos(PT*3)<0)c.scale(-1,1);
 const lw=LW*1.15;if(anim!=='ride')el(c,0,0,6.5,2.5,'rgba(50,60,100,.25)',false);
 let bob=0,sw=0;if(mv){sw=Math.sin(ph);bob=Math.abs(Math.cos(ph))*1.2}
 if(anim==='dance'){bob=Math.abs(Math.sin(t*6+p.id))*3;sw=Math.sin(t*6+p.id)*.8}if(anim==='play'){bob=PM==='hop'?Math.max(0,Math.sin(t*4+p.id))*4:PM==='stick'?Math.max(0,Math.sin(PT*6))*3:PM==='ball'||PM==='hoop'?Math.abs(Math.sin(PT*3))*.8:0;if(PM==='stick'||PM==='hoop'||PM==='horse')sw=Math.sin(PT*6)*.6}if(anim==='skate'){sw=Math.sin(t*3+p.id)*.6}
 c.translate(0,-bob);c.lineCap='round';c.lineJoin='round';
 const leg=(a,b,col)=>{c.strokeStyle=OUT;c.lineWidth=4.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=col;c.lineWidth=2.4;c.stroke()};
 if(anim==='ride'){leg([-2,-8],[-5,-4],'#3a3a4a');leg([2,-8],[5,-4],'#3a3a4a')}
 // 5.99: Sitzen mit angewinkelten Beinen: Knie nach vorn, Unterschenkel nach unten
 else if(SIT){const lc=f&&!kid?'#5a4a5a':'#3a3a4a';if(!f||kid){leg([-2,-8],[-2.6,-6],lc);leg([2,-8],[2.6,-6],lc)}leg([-2.6,-6],[-2.8,-3],lc);leg([2.6,-6],[2.8,-3],lc);el(c,-3,-2.8,2.3,1.4,'#3a2a22');el(c,3,-2.8,2.3,1.4,'#3a2a22')}
 else if(!f||kid){leg([-2,-8],[-2+sw*2.4,-.8],'#3a3a4a');leg([2,-8],[2-sw*2.4,-.8],'#3a3a4a');el(c,-2+sw*2.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*2.4,-.6,2.4,1.5,'#3a2a22')}
 else{el(c,-2+sw*1.4,-.6,2.4,1.5,'#3a2a22');el(c,2-sw*1.4,-.6,2.4,1.5,'#3a2a22')}
 c.beginPath();if(f&&!kid&&SIT){c.moveTo(-7,-5.6);c.quadraticCurveTo(-5,-12,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-12,7,-5.6);c.quadraticCurveTo(0,-3.8,-7,-5.6)}
 else if(f&&!kid){c.moveTo(-7.5+sw*.6,-1.2);c.quadraticCurveTo(-5,-12,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-12,7.5+sw*.6,-1.2);c.quadraticCurveTo(0,.6,-7.5+sw*.6,-1.2)}
 else if(f){c.moveTo(-6.5,-6.5);c.quadraticCurveTo(-5,-15,-4.5,-18);c.quadraticCurveTo(0,-20.5,4.5,-18);c.quadraticCurveTo(5,-15,6.5,-6.5);c.quadraticCurveTo(0,-4.8,-6.5,-6.5)}
 else{c.moveTo(-5.5,-6);c.lineTo(-5,-18);c.quadraticCurveTo(0,-20.5,5,-18);c.lineTo(5.5,-6);c.quadraticCurveTo(0,-5,-5.5,-6)}
 c.closePath();c.fillStyle=CC;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();
 if(f&&!kid){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(-3.2,-15);c.lineTo(3.2,-15);c.lineTo(4.4,SIT?-6:-4);c.lineTo(-4.4,SIT?-6:-4);c.closePath();c.fill()}
 c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(-4.5,-17);c.quadraticCurveTo(-4,-12,-5,-7);c.lineTo(-3,-7);c.quadraticCurveTo(-2.4,-12,-2.6,-18);c.fill();
 if(det&&!f){el(c,0,-14,.7,.7,OUT,false);el(c,0,-10.5,.7,.7,OUT,false)}
 if(!warm){c.fillStyle=L.h==='#efe6d0'?'#b8433a':L.h;c.beginPath();c.ellipse(0,-18.6,5,1.8,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.stroke()}
 const arm=(a,b)=>{c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle=CC;c.lineWidth=2.3;c.stroke();el(c,b[0],b[1],1.5,1.5,'#f2c9a5',false)};
 if(anim==='chop'){const a=-1.9+Math.sin(t*8)*1.2,e=[4+Math.cos(a)*8,-16+Math.sin(a)*8];arm([4,-16],e);arm([-4,-16],[-2,-11]);c.strokeStyle='#7a4b2e';c.lineWidth=1.6;c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7);c.stroke();el(c,e[0]+Math.cos(a)*7,e[1]+Math.sin(a)*7,2.4,1.8,'#a4adbb')}
 else if(anim==='shovel'){const s=Math.sin(t*4),d=s*2;arm([4,-16],[7,-9+d]);arm([-4,-16],[2,-13+d]);ln(c,[-1,-18+d],[10,0+d*.4],'#7a4b2e',1.4);pf(c,[[8,-1+d*.4],[14,1+d*.4],[13,4+d*.4],[7,2+d*.4]],'#9aa0ad');if(s>.5){el(c,14,-5-s*5,1.8,1.3,'#f6f9fe',false);el(c,16,-8-s*4,1.2,1,'#f6f9fe',false)}}
 else if(anim==='fork'){const d=Math.sin(t*3)*1.5;arm([4,-16],[6,-10+d]);arm([-4,-16],[1,-13+d]);ln(c,[-3,-22+d],[10,-2+d],'#7a4b2e',1.4);ln(c,[-3,-22+d],[-5,-26+d],'#9aa0ad',1);ln(c,[-3,-22+d],[-2,-26.5+d],'#9aa0ad',1)}
 else if(anim==='fish'){arm([4,-16],[7,-12]);arm([-4,-16],[3,-12]);ln(c,[6,-12],[18,-26],'#7a4b2e',1.2);c.strokeStyle='rgba(30,30,50,.6)';c.lineWidth=.6;c.beginPath();c.moveTo(18,-26);c.lineTo(19,-2+Math.sin(t*2));c.stroke()}
 else if(anim==='dance'){const a=Math.sin(t*6+p.id);arm([4,-16],[8,-24+a*3]);arm([-4,-16],[-8,-23-a*3])}
 else if(anim==='play')playDraw(c,PM,PT,arm,p)
 else if(anim==='skate'){arm([4,-16],[10,-15]);arm([-4,-16],[-10,-14])}
 else if(anim==='ride'){arm([4,-16],[8,-12]);arm([-4,-16],[3,-11])}
 else if(anim==='serve'){arm([4,-16],[8,-21]);arm([-4,-16],[-6,-11]);pf(c,[[5,-21.5],[11.5,-21.5],[12,-20.5],[4.5,-20.5]],'#b08a5a');cyl(c,6.8,-22,1.5,3.2,'#e8c25a','#fbf6e6');cyl(c,9.8,-22,1.5,3.2,'#e8c25a','#fbf6e6')}
 else if(anim==='cards'){const a=Math.sin(t*.9+(p.id||0)*2),pl=Math.max(0,Math.sin(t*.7+(p.id||0)*1.7)-.75)*8;arm([4,-16],[6,-13-pl]);arm([-4,-16],[-3,-13]);
  c.save();c.translate(4.5,-14-pl*.5);c.rotate(-.25+a*.05);for(let i=0;i<4;i++){c.save();c.rotate((i-1.5)*.22);c.fillStyle='#fbf6e6';c.strokeStyle=OUT;c.lineWidth=LW*.55;c.beginPath();c.rect(-1.1,-4.2,2.2,3.4);c.fill();c.stroke();c.fillStyle=i%2?'#c4442e':'#2a2a3a';c.fillRect(-.45,-3.6,.9,.9);c.restore()}c.restore()}
 else if(anim==='sit'||anim==='pew'){const a=Math.sin(t*1.5+(p.id||0));arm([4,-16],[7,-12+a*.6]);arm([-4,-16],[-6,-12]);if(anim==='sit'&&hsh(p.id||1,8)<.6){cyl(c,7.6,-11+a*.6,1.8,4,'#e8c25a','#fbf6e6')}}
 else if(anim==='chat'){const a=Math.sin(t*2+(p.id||0))*.5;arm([4,-16],[6,-11+a]);arm([-4,-16],[-6,-9.5])}
 else{arm([4,-16],[5.5+sw*.6,-9.5-sw]);arm([-4,-16],[-5.5-sw*.6,-9.5+sw])}
 el(c,0,-24,5.4,5.4,'#f2c9a5');
 if(det){el(c,-1.9,-24.3,.75,.95,OUT,false);el(c,1.9,-24.3,.75,.95,OUT,false);el(c,-3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);el(c,3.2,-22.5,1.1,.7,'rgba(230,110,110,.55)',false);
  c.strokeStyle=OUT;c.lineWidth=.6;c.beginPath();c.arc(0,-22.2,1.3,.3,2.8);c.stroke();if(!f&&!kid&&(p.id||0)%3===0){c.lineWidth=1;c.beginPath();c.moveTo(-2.6,-21.2);c.quadraticCurveTo(0,-22.6,2.6,-21.2);c.stroke()}}
 if(kid){c.beginPath();c.arc(0,-25,5.6,Math.PI,0);c.closePath();const kh=warm?(f?L.r||'#7a5a3a':'#8a6a44'):L.h;c.fillStyle=kh;c.fill();c.strokeStyle=OUT;c.lineWidth=lw;c.stroke();if(!warm){el(c,0,-31.5,2.2,2.2,'#fbfdff');pf(c,[[-5.8,-25.5],[5.8,-25.5],[5.8,-24],[-5.8,-24]],'#fbfdff',false)}else if(f){el(c,-5.6,-23,1.6,2.4,kh)}}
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
function cart(c,x,y){box(c,isoP(x,y),-.22,-.15,.22,.15,4,10,'#8a5a38','#9a6a40','#7a4b2e');for(const a of[-.15,.15]){const p=isoP(x,y)(a,.17,4);el(c,p[0],p[1],4,4,'#5a3424')}ln(c,isoP(x,y)(.22,0,7),isoP(x,y)(.55,0,3),'#7a4b2e',LW*1.4)}
function snowman(c,x,y,s){el(c,x+3,y+1,9*s,3*s,'rgba(70,95,150,.2)',false);el(c,x,y-6*s,7*s,6.5*s,'#fbfdff');el(c,x,y-16*s,5*s,4.8*s,'#fbfdff');el(c,x,y-23.5*s,3.6*s,3.6*s,'#fbfdff');
 pf(c,[[x,y-23.5*s],[x+5*s,y-22.8*s],[x,y-22.5*s]],'#ff8a2e',false);el(c,x-1.2*s,y-24.5*s,.6*s,.6*s,OUT,false);el(c,x+1.2*s,y-24.5*s,.6*s,.6*s,OUT,false);
 pf(c,[[x-3*s,y-26.5*s],[x+3*s,y-26.5*s],[x+2.4*s,y-31*s],[x-2.4*s,y-31*s]],'#2b2238');ln(c,[x-3.2*s,y-19.5*s],[x+3.2*s,y-19*s],'#b8433a',2*s)}
function decorDraw(c,id,x,y,lit,L,t,det){const P=isoP(x,y);
 if(id==='blumen'){for(const[dx,dy,k]of[[-9,-2,0],[9,3,1]]){const X=x+dx,Y=y+dy;pf(c,[[X-8,Y-12],[X+8,Y-12],[X+6,Y],[X-6,Y]],'#a86a48');ln(c,[X-8,Y-8],[X+8,Y-8],'#8a5238',1.2);
   for(let i=0;i<7;i++){const a=i/7*6.283,r=3+hsh(i,k)*3,fx=X+Math.cos(a)*r,fy=Y-15+Math.sin(a)*r*.5-hsh(k,i)*4;el(c,fx,fy+3,2.4,1.6,'#4f8a3e',false);el(c,fx,fy,2.2,2.2,['#e8483a','#f2c84a','#f6f2ea','#c45ab0'][(i+k)%4],false)}}return}
 if(id==='schirm'){box(c,P,-.28,-.08,.28,.08,6,8,'#b8865a','#8a5a38','#7a4a2e');for(const a of[-.22,.22])ln(c,P(a,0,0),P(a,0,6),OUT,LW*1.2);box(c,P,-.28,-.12,.28,-.08,8,16,'#b8865a','#9a6a42','#7a4a2e');
   const p=P(.05,.15,0);ln(c,p,[p[0],p[1]-40],OUT,LW*1.6);const top=[p[0],p[1]-40];for(let k=0;k<8;k++){const a0=k/8*6.283+t*0,a1=(k+1)/8*6.283;pf(c,[top,[top[0]+Math.cos(a0)*24,top[1]+8+Math.sin(a0)*8],[top[0]+Math.cos(a1)*24,top[1]+8+Math.sin(a1)*8]],k%2?'#f6f2ea':'#d9473e',false)}
   c.strokeStyle=OUT;c.lineWidth=LW;c.beginPath();c.ellipse(top[0],top[1]+8,24,8,0,0,6.283);c.stroke();return}
 if(id==='erntekrone'){const b=[x,y];el(c,x,y,6,2.5,'rgba(70,60,40,.25)',false);ln(c,b,[x,y-70],OUT,LW*2.6);ln(c,b,[x,y-70],'#c9a46a',LW*1.4);const cy2=y-62;
   el(c,x,cy2+6,15,5,null);c.strokeStyle='#d9b04a';c.lineWidth=4;c.beginPath();c.ellipse(x,cy2+6,15,5,0,0,6.283);c.stroke();for(let k=0;k<4;k++){const a=k/4*6.283,px=x+Math.cos(a)*15,py=cy2+6+Math.sin(a)*5;c.strokeStyle='#c99a3a';c.lineWidth=3;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo((px+x)/2,cy2-14,x,cy2-12);c.stroke()}
   for(let k=0;k<6;k++){const a=k/6*6.283+.3,px=x+Math.cos(a)*15,py=cy2+6+Math.sin(a)*5;ln(c,[px,py],[px+Math.sin(t*2+k)*2,py+16+(k%3)*3],['#d9473e','#2f6f8f','#e8c25a','#3e7a52'][k%4],2)}
   el(c,x,cy2-13,3,3,'#d9473e');return}
 if(id==='kuerbis'){box(c,P,-.3,-.18,.22,.18,0,11,'#e8cf7a','#d9b85a','#c4a04a');for(let k=0;k<5;k++){const q=P(-.24+k*.1,0,11);ln(c,[q[0],q[1]-2],[q[0]+3,q[1]+1],'#b8963e',1)}
   for(const[a,b2,r]of[[.32,.12,7],[.18,.3,5.5],[-.1,.32,6],[.05,0,4.5]]){const q=P(a,b2,b2===0?11:0);el(c,q[0],q[1]-r*.8,r*1.25,r,'#e2702a');for(const dx of[-r*.45,r*.45])ln(c,[q[0]+dx,q[1]-r*1.6],[q[0]+dx,q[1]],'rgba(150,60,20,.6)',1);ln(c,[q[0],q[1]-r*1.75],[q[0]+1.5,q[1]-r*2.2],'#4f6a2e',2)}return}
 if(id==='tanne'){drawTree(c,x,y,2.1,.9,det);for(let i=0;i<22;i++){const row=i%3,a=hsh(i,4),yy=y-12-row*22-a*14,w=(36-row*10)*(1-a*.55)*(hsh(i,7)<.5?-1:1)*.85,tw=.55+.45*Math.sin(t*2.5+i*2.1);
   ln(c,[x+w,yy],[x+w,yy-4],'#f6f0dc',1.6);el(c,x+w,yy-5.5,1,1.6,lit>.05?'#ffd56a':'#e8c86a',false);if(L&&lit>.05&&i%2)L.push([x+w,yy-5,20,lit*tw,'#ffd070'])}
  const st=[x,y-80];c.fillStyle='#ffd24a';c.beginPath();for(let k=0;k<10;k++){const r=k%2?2.4:5.5,an=k*Math.PI/5-Math.PI/2;c.lineTo(st[0]+Math.cos(an)*r,st[1]+Math.sin(an)*r)}c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.8;c.stroke()}
 else if(id==='schneemann'){snowman(c,x,y,1);snowman(c,x+14,y+5,.7)}
 else if(id==='bude'){box(c,P,-.35,-.3,.35,.3,0,20,null,'#b07a4e','#8a5a38');pf(c,[P(-.42,0,32),P(.42,0,32),P(.42,.42,20),P(-.42,.42,20)],'#b8433a');for(let i=0;i<4;i++){const a=i/4,b=(i+.5)/4;pf(c,[lerp(P(-.42,0,32),P(.42,0,32),a),lerp(P(-.42,0,32),P(.42,0,32),b),lerp(P(-.42,.42,20),P(.42,.42,20),b),lerp(P(-.42,.42,20),P(.42,.42,20),a)],'#fbfdff',false)}
  pf(c,[P(-.42,0,32),P(.42,0,32),P(.42,-.42,20),P(-.42,-.42,20)],'#f6f9fe');const q=P(0,.33,14);el(c,q[0]-4,q[1],1.6,2,'#e8e0c6',false);if(L&&lit>.05)L.push([q[0],q[1]-4,50,lit])}
 else if(id==='pavillon'){el(c,x,y,30,15,'#c9b896');el(c,x,y-3,30,15,'#e8dcc0');for(const fr of[0,1])for(let k=0;k<6;k++){const a=k/6*6.283,px=x+Math.cos(a)*24,py=y-3+Math.sin(a)*12;if((Math.sin(a)>=0)===!!fr){ln(c,[px,py],[px,py-26],OUT,LW*2.4);ln(c,[px,py],[px,py-26],'#fbfdff',LW)}}
  c.beginPath();c.ellipse(x,y-29,30,13,0,0,Math.PI);c.lineTo(x,y-52);c.closePath();c.fillStyle='#3e7a52';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();c.beginPath();c.moveTo(x-24,y-33);c.quadraticCurveTo(x-10,y-50,x,y-52);c.quadraticCurveTo(x+10,y-50,x+24,y-33);c.quadraticCurveTo(x,y-42,x-24,y-33);c.fillStyle='#f6f9fe';c.fill();c.stroke();
  c.strokeStyle='#e8b84a';c.lineWidth=2;c.beginPath();c.arc(x-6,y-12,4,0,5);c.stroke();ln(c,[x+6,y-8],[x+6,y-18],'#e8b84a',2)}
 else if(id==='eisfigur'){box(c,P,-.15,-.15,.15,.15,0,6,'#e6f4fc','#cfe8f6','#b5d8ee');c.globalAlpha=.85;c.beginPath();c.moveTo(x-8,y-8);c.quadraticCurveTo(x-12,y-20,x-4,y-22);c.quadraticCurveTo(x+2,y-34,x+6,y-26);c.quadraticCurveTo(x+3,y-22,x+2,y-18);c.quadraticCurveTo(x+12,y-16,x+8,y-8);c.closePath();c.fillStyle='#c4e6f8';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();c.globalAlpha=1}
 else if(id==='karussell'){el(c,x,y,26,13,'#c9b896');for(let k=0;k<5;k++){const a=t*.8+k/5*6.283,hx=x+Math.cos(a)*17,hy=y-6+Math.sin(a)*8.5,bob=Math.sin(t*3+k)*2;ln(c,[hx,hy-6+bob],[hx,y-30],OUT,LW*.8);el(c,hx,hy-4+bob,5,3,['#fbfdff','#c98f2b','#b8433a','#3f6596','#3e7a52'][k])}
  ln(c,[x,y],[x,y-32],OUT,LW*2.2);c.beginPath();c.ellipse(x,y-32,28,12,0,0,Math.PI);c.lineTo(x,y-50);c.closePath();c.fillStyle='#b8433a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
  c.fillStyle='#f6f9fe';c.beginPath();c.moveTo(x-20,y-38);c.quadraticCurveTo(x,y-56,x+20,y-38);c.quadraticCurveTo(x,y-44,x-20,y-38);c.fill();if(L&&lit>.05)L.push([x,y-30,60,lit])}}

function animal(c,ty,x,y,s,t,k,face,mv){c.save();c.translate(x,y);c.scale(s,s);const b=Math.sin(t*1.5+k)*.6,f=face!=null?face:(hsh(k,3)<.5?1:-1)*MIRV;c.scale(f,1);el(c,0,1,10,3,'rgba(50,60,100,.2)',false);
 if(ty==='schaf'){if(mv)c.translate(0,-Math.abs(Math.sin(t*9))*1.2);sheep(c,0,0,t,k);c.restore();return}
 if(ty==='huhn'){for(let i=0;i<3;i++){const hx=(i-1)*7,hy=(i%2)*3,pk=Math.max(0,Math.sin(t*4+i+k))*2;el(c,hx,hy-4,3.4,2.8,i%2?'#c98f5a':'#fbfdff');el(c,hx+3,hy-7+pk,1.8,1.8,i%2?'#c98f5a':'#fbfdff');el(c,hx+3.4,hy-8.6+pk,.9,.8,'#d9473e',false)}c.restore();return}
 const col={kuh:'#fbfdff',schwein:'#f2b8b0',ziege:'#c9b49a',pferd:'#8a5a36'}[ty],big=ty==='kuh'||ty==='pferd'?1:ty==='schwein'?.8:.7;c.scale(big,big);
 for(const lx of[-7,-3,5,8])ln(c,[lx,-8],[lx+(mv?Math.sin(t*9+lx)*2.4:0),0],OUT,2.6);c.beginPath();c.ellipse(0,-11+b*.3,11,6.5,0,0,6.283);c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
 if(ty==='kuh'){el(c,-3,-12,3.4,2.6,'#2b2238',false);el(c,5,-10,2.4,2,'#2b2238',false)}
 const hx=11,hy=-15+b;if(ty==='pferd'){pf(c,[[7,-14],[12,-23],[16,-22],[13,-12]],col);el(c,15.5,-22,3.6,2.4,col);ln(c,[9,-22],[6,-14],'#2b2238',2)}
 else{el(c,hx,hy,ty==='schwein'?5:4.4,ty==='schwein'?4.4:3.6,col);if(ty==='schwein')el(c,hx+4.4,hy+.5,1.8,1.6,'#e89a92');if(ty==='kuh'){el(c,hx+3,hy+1.6,2.4,1.6,'#f2b8c0',false);ln(c,[hx-1,hy-3],[hx-3,hy-6],'#e8dcc0',1.4)}if(ty==='ziege'){ln(c,[hx-1,hy-3],[hx-4,hy-7],'#5a4636',1.4);ln(c,[hx+2,hy+3],[hx+2,hy+6],'#e8dcc0',1.2)}el(c,hx+1,hy-1,.7,.7,OUT,false)}
 c.restore()}
function drawKoppel(c,b,cx,cy,t){const P=isoP(cx,cy),pts=[[-1.45,-.95],[1.45,-.95],[1.45,.95],[-1.45,.95],[-1.45,-.95]];
 if(!SNO())pf(c,[P(-1.45,-.95,0),P(1.45,-.95,0),P(1.45,.95,0),P(-1.45,.95,0)],'rgba(120,170,80,.25)',false);
 const farm=b&&S.b.find(f=>(f.animals||[]).length&&pastures(f).includes(b)),h=gNow()%24;
 const an=[];if(farm){const ps=pastures(farm),pi=ps.indexOf(b),day=onPasture(farm),sel=farm.animals.map((a,k)=>[a,k]).filter(([a,k])=>(day||animPlace(farm,k)==='koppel')&&!(typeof inHerd==='function'&&inHerd(farm,k))).map(([a])=>a);const zz=animAsleep();sel.filter((a,k)=>k%ps.length===pi).slice(0,8).forEach((a,k)=>{const w=zz?[-1+hsh(k,b.id)*2,-.6+hsh(b.id,k)*1.2,(hsh(k,3)<.5?1:-1),false]:wanderPos(b.id*31+k*7,t*.9,-1.15,1.15,-.7,.7),fx=w[0],fy=w[1];an.push([fx+fy,()=>{const p=P(fx,fy,0);animal(c,a.t,p[0],p[1],.9,zz?0:t,k+b.id,w[2]*MIRV,w[3])}])})}
 const back=[[0,1],[1,2]],front=[[2,3],[3,4]];const seg=(i)=>fence(c,P,[pts[i],[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2],pts[i+1]]);
 seg(0);seg(1);an.sort((a,b2)=>a[0]-b2[0]).forEach(a=>a[1]());seg(2);seg(3)}
