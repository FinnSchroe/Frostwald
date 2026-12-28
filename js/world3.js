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
 if(ty==='pferd'){c.scale(.92,.92);const gz=mv?0:Math.max(0,Math.min(1,(Math.sin(t*.23+k*1.7)-.1)*2.5));horseBody(c,k,t*.9,mv,gz,false);c.restore();return}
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
 const back=[[0,1],[1,2]],front=[[2,3],[3,4]];const seg=(i)=>railFence(c,P,[pts[i],[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2],pts[i+1]]);
 seg(0);seg(3);an.sort((a,b2)=>a[0]-b2[0]).forEach(a=>a[1]());seg(1);seg(2)}

function drawHack(c,P,t){const SN=SNO();pf(c,[P(-1.45,-.95,0),P(1.45,-.95,0),P(1.45,.95,0),P(-1.45,.95,0)],SN?'#e2d8c8':'#b8986a',false);
 for(let i=0;i<14;i++){const p=P(-1.2+hsh(i,5)*2.4,-.8+hsh(i,6)*1.6,0);c.fillStyle='#d9b27a';c.fillRect(p[0],p[1],3,1.4)}
 logs(c,P,-1.25,-.92,-.15,-.35,3);
 for(const[x,y,k]of[[.25,.15,0],[1,-.35,1],[.75,.6,2]]){const p=P(x,y,0);cyl(c,p[0],p[1],7.5,8,'#8a5a38','#e0b57c');if(k===0){ln(c,[p[0]+2,p[1]-9],[p[0]+9,p[1]-22],'#7a4b2e',LW*1.8);pf(c,[[p[0],p[1]-11],[p[0]+5,p[1]-8],[p[0]+5,p[1]-13]],'#9aa0ad')}}
 fence(c,P,[[-1.45,.95],[0,.95],[1.45,.95],[1.45,0],[1.45,-.95]])}
function drawRodel(c,P,t){const SN=SNO(),cols=SN?['#dfe8f3','#eef3fa','#f8fbff','#ffffff']:[mix(GRASS[SEA][0],'#000000',.12),GRASS[SEA][0],mix(GRASS[SEA][0],'#ffffff',.12),mix(GRASS[SEA][0],'#ffffff',.22)];
 for(let i=0;i<4;i++){const p=P(-.35*i/3,-.35*i/3,i*10);el(c,p[0],p[1],74-i*15,35-i*7,cols[i])}
 const a=P(-.4,-.4,36),b=P(1.1,1.1,0);c.strokeStyle=SN?'rgba(120,150,190,.6)':'rgba(90,70,40,.45)';c.lineWidth=LW*1.6;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(a[0]+40,a[1]+8,b[0],b[1]);c.stroke();
 const s=P(1,1.05,0);box(c,isoP(s[0],s[1]),-.18,-.08,.18,.08,0,3,'#b8433a','#c84a3a','#9a3a30');ln(c,[s[0]-8,s[1]+2],[s[0]+8,s[1]+6],'#5a3424',LW*1.2);
 const f=P(-.4,-.4,36);ln(c,f,[f[0],f[1]-18],OUT,LW*1.6);pf(c,[[f[0],f[1]-18],[f[0]+10,f[1]-15],[f[0],f[1]-12]],'#d9473e')}
function drawStock(c,P,t){const SN=SNO();pf(c,[P(-1.45,-.95,0),P(1.45,-.95,0),P(1.45,.95,0),P(-1.45,.95,0)],SN?GRASS[0][0]:GRASS[SEA][0],false);
 pf(c,[P(-1.35,-.45,0),P(1.35,-.45,0),P(1.35,.45,0),P(-1.35,.45,0)],SN?'#c6e6f6':'#b9b2a6');
 for(const y of[-.48,.48])box(c,P,-1.38,y-.03,1.38,y+.03,0,3,'#a8784e','#8a5a38','#7a4b2e');
 const ce=P(1.05,0,0);for(const[r,col]of[[18,'#d9473e'],[12,'#f6f2ea'],[6,'#2f6f8f']]){c.beginPath();c.ellipse(ce[0],ce[1],r,r*.5,0,0,6.283);c.fillStyle=col;c.fill()}
 for(const[x,y,col]of[[.6,.15,'#3e7a52'],[.9,-.2,'#c98f2b'],[-.9,.1,'#3e7a52']]){const p=P(x,y,0);cyl(c,p[0],p[1],4,3,'#5a4a3a',col);ln(c,[p[0],p[1]-3],[p[0]+2,p[1]-8],OUT,LW*1.4)}
 const lp=P(-1.2,-.7,0);ln(c,lp,[lp[0],lp[1]-22],OUT,LW*1.6);el(c,lp[0],lp[1]-24,3,3.5,'#ffe7a0')}

function drawBier(c,P,t,lit,L){const SN=SNO();pf(c,[P(-1.45,-.95,0),P(1.45,-.95,0),P(1.45,.95,0),P(-1.45,.95,0)],SN?'#e8edf5':'#d8c69a',false);
 for(let i=0;i<16;i++){const p=P(-1.3+hsh(i,7)*2.6,-.85+hsh(i,8)*1.7,0);c.fillStyle=SN?'#dfe6f0':'#c4b080';c.fillRect(p[0],p[1],2.4,1.2)}
 box(c,P,-1.4,-.92,-.75,-.4,0,22,'#9a463a','#a86a48','#8a5238');pf(c,[P(-1.45,-.97,22),P(-.7,-.97,22),P(-.7,-.35,22),P(-1.45,-.35,22)],'#7a2a26');
 const tab=(y)=>{box(c,P,-.45,y-.12,1.25,y+.12,6,8,SN?'#f4f8fd':'#b88a5a','#8a5a38','#7a4b2e');for(const d of[-.24,.24])box(c,P,-.45,y+d-.05,1.25,y+d+.05,3,4.5,SN?'#f4f8fd':'#a8784e','#7a4b2e','#6a3e26')};
 tab(-.45);tab(.4);
 for(const[x,y]of[[-1.1,.55],[1.2,-.7]]){const p=P(x,y,0);ln(c,p,[p[0],p[1]-34],OUT,LW*3.4);ln(c,p,[p[0],p[1]-34],'#6a4a2e',LW*1.8);
  const cols=SN?['#eef3fa','#dfe8f3']:SEA===3?['#d98a2e','#c46a22']:SEA===1?['#8cc060','#a8d27a']:['#4f8f3a','#5f9f46'];
  for(const[ox,oy,r]of[[-9,-40,13],[9,-42,13],[0,-52,15],[0,-38,12]])el(c,p[0]+ox,p[1]+oy,r,r*.8,cols[(ox>0)|0]);
  if(SEA===1&&!SN)for(let k=0;k<5;k++)el(c,p[0]-10+k*5,p[1]-44-(k%2)*6,1.6,2.6,'#fbf3f6',false)}
 if(!SN&&SEA!==0){const a=P(-1.2,.9,30),b=P(1.3,-.9,30);c.strokeStyle='rgba(43,34,56,.7)';c.lineWidth=LW*.7;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+12,b[0],b[1]);c.stroke();
  for(let i=1;i<8;i++){const u=i/8,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u+Math.sin(u*Math.PI)*12*.75*2*.5;el(c,x,y+2,1.8,2.2,lit>.05?'#ffe08a':'#f2e6c4',false);if(lit>.05&&L)L.push([x,y+2,22,lit*.8,'#ffcf6a'])}}}

function tempDraw(c,P,t,lit,L,id){
 if(id==='eisbahn'||id==='eisbahnG'){pf(c,[[1.2,.35],[.35,1.2],[-.35,1.2],[-1.2,.35],[-1.2,-.35],[-.35,-1.2],[.35,-1.2],[1.2,-.35]].map(([x,y])=>P(x,y,0)),'#cbe8f6');c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=LW;for(let i=0;i<6;i++){const a=P(-.9+hsh(i,3)*1.8,-.9+hsh(i,4)*1.8,0);c.beginPath();c.ellipse(a[0],a[1],14,4,.3,0,3);c.stroke()}
  if(id==='eisbahn'&&!(S.decor||[]).includes('laternen'))for(const[x,y]of[[0,-1.2],[1.2,0],[0,1.2],[-1.2,0]]){const q=P(x,y,0);lantern(c,q[0],q[1],lit,L)}}
 else if(id==='zirkus'){const b=P(-1.1,-1.1,0),r=30;for(let i=0;i<8;i++){const a0=Math.PI+i/8*Math.PI,a1=Math.PI+(i+1)/8*Math.PI;c.beginPath();c.moveTo(b[0],b[1]-52);c.lineTo(b[0]+Math.cos(a0)*r,b[1]-14+Math.sin(a0)*r*.15);c.lineTo(b[0]+Math.cos(a1)*r,b[1]-14+Math.sin(a1)*r*.15);c.closePath();c.fillStyle=i%2?'#d9473e':'#f6f2ea';c.fill()}
  c.beginPath();c.ellipse(b[0],b[1]-14,r,r*.3,0,0,Math.PI);c.lineTo(b[0]-r,b[1]-14);c.fillStyle='#d9473e';c.fill();pf(c,[[b[0]-r,b[1]-14],[b[0]+r,b[1]-14],[b[0]+r,b[1]+2],[b[0]-r,b[1]+2]],'#f0e2c8');pf(c,[[b[0]-6,b[1]+2],[b[0]+6,b[1]+2],[b[0]+3,b[1]-12],[b[0]-3,b[1]-12]],'#2b2238');
  c.strokeStyle=OUT;c.lineWidth=LW;c.beginPath();c.moveTo(b[0]-r,b[1]-14);c.lineTo(b[0],b[1]-52);c.lineTo(b[0]+r,b[1]-14);c.stroke();ln(c,[b[0],b[1]-52],[b[0],b[1]-64],OUT,LW*1.4);pf(c,[[b[0],b[1]-64],[b[0]+10,b[1]-61],[b[0],b[1]-58]],'#ffcf4a')}
 else if(id==='kegeln'){box(c,P,-1.38,-.95,-1.05,1.2,0,3,'#c99a66','#a8784e','#8a5a38');for(let i=0;i<5;i++){const q=P(-1.25+(i%2)*.1,-.85+i*.04,3);el(c,q[0],q[1]-4,1.8,4,'#fbfdff')}const bq=P(-1.2,.5+Math.sin(t)*.4,3);el(c,bq[0],bq[1]-3,3.4,3.4,'#3a2f4c')}
 else if(id==='kasperle'){const b=P(.95,-.95,0);pf(c,[[b[0]-16,b[1]],[b[0]+16,b[1]],[b[0]+16,b[1]-34],[b[0]-16,b[1]-34]],'#2f6f8f');pf(c,[[b[0]-12,b[1]-20],[b[0]+12,b[1]-20],[b[0]+12,b[1]-32],[b[0]-12,b[1]-32]],'#f6f2ea');
  pf(c,[[b[0]-18,b[1]-34],[b[0]+18,b[1]-34],[b[0]+14,b[1]-42],[b[0]-14,b[1]-42]],'#d9473e');const bob=Math.sin(t*5)*2;el(c,b[0]-4,b[1]-26+bob,3,3,'#f2c9a5');pf(c,[[b[0]-7,b[1]-28+bob],[b[0]-1,b[1]-28+bob],[b[0]-4,b[1]-35+bob]],'#d9473e');el(c,b[0]+5,b[1]-25-bob,3,3,'#f2c9a5')}}

function drawField(c,b,cx,cy,t){const P=isoP(cx,cy),s=b?fState(b):{st:2,crop:'kartoffel',gw:8},C=CROPS[s.crop],SN=SNO(),A=1.45;
 const soil=s.st===0?(SN?'#e8eef6':'#b89a6a'):(SN?'#dfe6ee':'#9a6a42');pf(c,[P(-A,-A,0),P(A,-A,0),P(A,A,0),P(-A,A,0)],soil,false);
 if(s.st===0&&!SN){for(let k=0;k<14;k++){const p=P(-1.3+hsh(k,7)*2.6,-1.3+hsh(7,k)*2.6,0);el(c,p[0],p[1],3,1.4,'rgba(110,150,70,.55)',false)}}
 for(let k=-1.25;k<=1.26;k+=.36){if(s.st===0)continue;const a=P(k,-1.35,0),b2=P(k,1.35,0);ln(c,a,b2,SN?'rgba(150,170,200,.45)':'rgba(70,40,20,.45)',LW*1.1)}
 if(s.st>=2&&!(SN&&s.st!==2)){const f=s.st===3?1:Math.min(1,(s.gw+.5)/C.grow),col=s.st===3?C.ripe:C.leaf;
  for(let k=-1.25;k<=1.26;k+=.36)for(let j=-1.2;j<=1.21;j+=.3){const p=P(k+.02,j,0);if(s.crop==='roggen'){const h=3+f*12;ln(c,p,[p[0]+Math.sin(t+k*3+j)*.8,p[1]-h],SN?'#eef3fa':col,LW*1.1)}
   else{const r=1+f*3.4;el(c,p[0],p[1]-r*.6,r*1.1,r*.8,SN?'#eef3fa':col,false);if(s.st===3&&s.crop==='kartoffel'&&hsh(k*9,j*7)>.6)el(c,p[0],p[1]-r*1.1,1,1,'#f6f2f2',false);if(s.st===3&&s.crop==='rueben')el(c,p[0],p[1]+.5,1.4,1.2,'#b85a6a',false)}}}
 pf(c,[P(-A,-A,0),P(A,-A,0),P(A,A,0),P(-A,A,0)],null)}

function drawShelter(c,b,cx,cy,t){const P=isoP(cx,cy),SN=SNO();pf(c,[P(-.95,-.95,0),P(.95,-.95,0),P(.95,.95,0),P(-.95,.95,0)],SN?'#e6dcc0':'#d9c27a',false);
 for(let k=0;k<10;k++){const p=P(-.8+hsh(k,3)*1.6,-.8+hsh(3,k)*1.6,0);ln(c,[p[0]-3,p[1]],[p[0]+3,p[1]-1],'#c4a44a',LW*.8)}
 box(c,P,-.95,-.95,.95,-.8,0,20,null,'#8a5a38','#7a4b2e');box(c,P,-.95,-.95,-.8,.95,0,20,null,'#9a6a42','#8a5a38');
 const an=[];if(b&&SEA===0){const f=S.b.find(x=>(x.animals||[]).length&&sheltersOf(x).includes(b));if(f)f.animals.forEach((a,k)=>{const pl=animPlace(f,k);if(pl[0]==='shelter'&&pl[1]===b)an.push(a)})}
 an.slice(0,4).forEach((a,k)=>{const p=P(-.55+(k%2)*.9,-.4+Math.floor(k/2)*.85,0);animal(c,a.t,p[0],p[1],.85,t*.4,k+b.id)});
 for(const[x,y]of[[.05,.05],[.05,-.9],[-.9,.05]]){const p=P(x,y,0);ln(c,p,[p[0],p[1]-24],OUT,LW*2.6);ln(c,p,[p[0],p[1]-24],'#7a4b2e',LW*1.2)}
 const rf=[P(-1.05,-1.05,34),P(.15,-1.05,26),P(.15,.15,24),P(-1.05,.15,32)];pf(c,rf,SN?'#f4f8fd':'#8a5236');if(!SN)for(let k=1;k<5;k++)ln(c,lerp(rf[0],rf[1],k/5),lerp(rf[3],rf[2],k/5),'rgba(0,0,0,.18)',LW*.6)}

// Jahreszeiten-Deko am Haus
const EAVEC={};function eaveOf(t){if(EAVE[t])return EAVE[t];if(t in EAVEC)return EAVEC[t];let e=null;try{const s=specOf(ctx,t,0,'L',0,0,null);if(s&&s.f)e=[s.f[0],s.f[1],s.f[2],s.f[3],s.h]}catch(_){}EAVEC[t]=e;return e}
function hdecoDraw(c,b,cx,cy,t,lit,L){if(b.rot&&!hdecoDraw.in){hdecoDraw.in=1;try{return withRot(b.rot&1,false,()=>hdecoDraw(c,b,cx,cy,t,lit,L))}finally{hdecoDraw.in=0}}const E=eaveOf(b.type);if(!E)return;const d=BT[b.type],P=isoP(cx,cy),hw=d.w/2,hh=d.h/2,[e0,e1,e2,e3,eh]=E,act0=HDECO.filter(x=>x.s===SEA&&(b.hd||[]).includes(x.id)||HDPV&&HDPV.b===b.id&&HDPV.id===x.id),bday=typeof partyOf==='function'&&partyOf(gNow()).some(P=>P.h===b.id),act=bday?act0.filter(x=>x.sl!==0):act0;
 // Geburtstag: bunte Wimpelkette an der Dachtraufe, statt der Traufen-Deko an diesem Tag (damit nichts übereinander hängt)
 if(bday){const skip=[];for(const x of act)if(x.sl===1){if(x.id==='rosen'){const r0=P(e0+.05,e3+.02,0)[0],r1=P(e0+.95,e3+.02,0)[0];skip.push([Math.min(r0,r1),Math.max(r0,r1)])}else{const wp=P((e0+e2)/2+.18,e3+.02,eh*.55)[0];skip.push([wp-9,wp+9])}}const pts=[P(e2+.03,e1,eh-2),P(e2+.03,e3+.03,eh-2),P(e0,e3+.03,eh-2)];for(const q of pts)el(c,q[0],q[1],1.3,1.3,'#3a2e28',false);
  for(let s=0;s<2;s++){const a=pts[s],z=pts[s+1],sag=5,m=[(a[0]+z[0])/2,(a[1]+z[1])/2+sag];c.strokeStyle='#6a4126';c.lineWidth=LW*.7;c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...z);c.stroke();
   for(let k=1;k<7;k++){const u=k/7,x=(1-u)*(1-u)*a[0]+2*u*(1-u)*m[0]+u*u*z[0],y=(1-u)*(1-u)*a[1]+2*u*(1-u)*m[1]+u*u*z[1];if(s===1&&skip.some(([x0,x1])=>x>x0&&x<x1))continue;pf(c,[[x-2.4,y],[x+2.4,y],[x,y+5+Math.sin(t*3+k+s*7)*.5]],['#c4442e','#e8c25a','#2f6f8f','#3e7a52'][(k+s*3)%4],false)}}}
 if(!act.length)return;
 const glow=(p,r,col)=>{if(lit>.05&&L)L.push([p[0],p[1],r,lit*.9,col||'#ffcf6a'])};
 for(const x of act){
  if(x.sl===0){const pts=[P(e2+.03,e1,eh-3),P(e2+.03,e3+.03,eh-3),P(e0,e3+.03,eh-3)];c.strokeStyle='rgba(43,34,56,.7)';c.lineWidth=LW*.6;c.beginPath();c.moveTo(...pts[0]);c.lineTo(...pts[1]);c.lineTo(...pts[2]);c.stroke();
   for(let s=0;s<2;s++)for(let k=1;k<8;k++){const q=lerp(pts[s],pts[s+1],k/8),j=k+s*8;
    if(x.id==='lichter'){const on=lit>.05,fl=on?.8+.2*Math.sin(t*7+j*1.7):0;ln(c,q,[q[0],q[1]+2],OUT,LW*.6);pf(c,[[q[0]-1.8,q[1]+2],[q[0]+1.8,q[1]+2],[q[0]+1.5,q[1]+6],[q[0]-1.5,q[1]+6]],on?`rgba(255,${200+fl*30|0},120,1)`:'#e8dcc0');ln(c,[q[0]-1.8,q[1]+2],[q[0]+1.8,q[1]+2],'#3a2e28',LW*.8);if(on){el(c,q[0],q[1]+4,.7,1.1,'#fff6c8',false);if(k%2)glow([q[0],q[1]+4],12*fl)}}
    else if(x.id==='laub')el(c,q[0],q[1]+2,2.4,1.6,['#d9792a','#c4442e','#e8a83a'][j%3],false);
    else{const col=x.id==='wimpel_s'?['#d9473e','#f6f2ea','#2f6f8f'][j%3]:['#e8a0c0','#a8d27a','#ffe08a','#8ad0ff'][j%4];if(x.id==='wimpel_s')pf(c,[[q[0]-2.5,q[1]],[q[0]+2.5,q[1]],[q[0],q[1]+6]],col,false);else ln(c,q,[q[0]+Math.sin(t*3+j),q[1]+7],col,LW*1.1)}}}
  else if(x.sl===1){const p=P((e0+e2)/2+.18,e3+.02,eh*.55);
   if(x.id==='rosen'){for(let k=0;k<3;k++){const a=P(e0+.15+k*.35,e3+.02,0),bq=P(e0+.15+k*.35,e3+.02,eh*.8);ln(c,a,bq,'#4f8f3a',LW*1.2);for(let z=.2;z<.8;z+=.15)el(c,...P(e0+.15+k*.35+.04,e3+.02,eh*z),2,2,'#d9473e',false)}}
   else{const col=x.id==='adventskranz'?'#2c6650':x.id==='erntekranz'?'#d9b858':'#8cc060';c.strokeStyle=OUT;c.lineWidth=LW*3.6;c.beginPath();c.ellipse(p[0],p[1],5,6,0,0,6.283);c.stroke();c.strokeStyle=col;c.lineWidth=LW*2.4;c.stroke();
    const dots=x.id==='adventskranz'?'#d9473e':x.id==='erntekranz'?'#c4442e':'#e8a0c0';for(let k=0;k<5;k++){const a=k/5*6.283;el(c,p[0]+Math.cos(a)*5,p[1]+Math.sin(a)*6,1.3,1.3,dots,false)}if(x.id==='adventskranz')pf(c,[[p[0]-3,p[1]+6],[p[0]+3,p[1]+6],[p[0]+1,p[1]+10],[p[0]-1,p[1]+10]],'#d9473e',false)}}
  else{const at=x.sl===2?[hw-.17,hh-.17]:x.sl===3?[hw-.13,-hh*.3]:[-hw*.3,hh-.13],p=P(at[0],at[1],0);
   if(x.id==='christbaum'){el(c,p[0]+3,p[1]+1,9,3,'rgba(70,95,150,.2)',false);for(let i=0;i<3;i++){const w=10-i*3,y0=p[1]-4-i*6;pf(c,[[p[0],y0-9],[p[0]-w,y0],[p[0]+w,y0]],'#2c6650')}for(let k=0;k<7;k++)el(c,p[0]-6+hsh(k,b.id)*12,p[1]-6-hsh(b.id,k)*14,1.4,1.4,['#d9473e','#ffcf4a','#8ad0ff'][k%3],false);pf(c,[[p[0],p[1]-26],[p[0]-2,p[1]-22],[p[0]+2,p[1]-22]],'#ffcf4a',false);glow([p[0],p[1]-14],26)}
   else if(x.id==='schneemann')snowman(c,p[0],p[1],.75);
   else if(x.id==='winterlaterne'||x.id==='martinslaterne'){if(x.id==='winterlaterne'){for(const o of[-5,5]){ln(c,[p[0]+o,p[1]],[p[0]+o,p[1]-10],OUT,LW*1.4);el(c,p[0]+o,p[1]-12,2.4,3,'#ffe08a');glow([p[0]+o,p[1]-12],18)}}
    else{ln(c,[p[0],p[1]],[p[0],p[1]-24],'#7a4b2e',LW*1.6);ln(c,[p[0],p[1]-24],[p[0]+12,p[1]-22],'#7a4b2e',LW);for(let k=0;k<3;k++){const q=[p[0]+3+k*4,p[1]-20+Math.sin(t*2+k)];ln(c,[q[0],q[1]-3],q,OUT,LW*.5);el(c,q[0],q[1]+2,2.2,2.6,['#ff8a3a','#ffcf4a','#d9473e'][k]);glow(q,14,'#ffa040')}}}
   else if(x.id==='osterstrauch'){el(c,p[0],p[1]-6,9,7,'#8cc060');for(let k=0;k<6;k++)el(c,p[0]-6+hsh(k,3)*12,p[1]-10+hsh(3,k)*8,1.4,1.9,['#e8a0c0','#8ad0ff','#ffe08a','#d9473e'][k%4],false)}
   else if(x.id==='vogelhaus'||x.id==='gartenbank'){if(x.id==='vogelhaus'){ln(c,p,[p[0],p[1]-14],OUT,LW*1.6);box(c,isoP(p[0],p[1]-14),-.12,-.12,.12,.12,0,6,'#c98f5a','#a8784e','#8a5a38');pf(c,[[p[0]-6,p[1]-20],[p[0],p[1]-26],[p[0]+6,p[1]-20]],'#9a463a')}
    else box(c,isoP(p[0],p[1]),-.25,-.07,.25,.07,3,5,'#a8784e','#8a5a38','#7a4b2e')}
   else if(x.id==='tulpen'||x.id==='sonnenblumen'){for(let k=0;k<5;k++){const q=[p[0]-8+k*4,p[1]-(k%2)*2];if(x.id==='tulpen'){ln(c,q,[q[0],q[1]-5],'#4f8f3a',LW);el(c,q[0],q[1]-6,1.6,2,k%2?'#d9473e':'#ffcf4a',false)}else{ln(c,q,[q[0],q[1]-16],'#4f8f3a',LW*1.2);el(c,q[0],q[1]-17,3,3,'#ffcf4a',false);el(c,q[0],q[1]-17,1.3,1.3,'#6a4126',false)}}}
   else if(x.id==='rosenbogen'){c.strokeStyle='#4f8f3a';c.lineWidth=LW*2;c.beginPath();c.moveTo(p[0]-8,p[1]);c.lineTo(p[0]-8,p[1]-14);c.quadraticCurveTo(p[0],p[1]-24,p[0]+8,p[1]-14);c.lineTo(p[0]+8,p[1]);c.stroke();for(let k=0;k<6;k++)el(c,p[0]-8+k*3.2,p[1]-14-Math.sin(k/5*Math.PI)*8,1.5,1.5,'#d9473e',false)}
   else if(x.id==='vogelscheuche'){ln(c,p,[p[0],p[1]-22],'#7a4b2e',LW*1.6);ln(c,[p[0]-8,p[1]-15],[p[0]+8,p[1]-15],'#7a4b2e',LW*1.4);pf(c,[[p[0]-5,p[1]-17],[p[0]+5,p[1]-17],[p[0]+4,p[1]-7],[p[0]-4,p[1]-7]],'#6aa0c9');el(c,p[0],p[1]-20,3,3,'#e8d6a8');el(c,p[0],p[1]-23,6,1.6,'#e0c27a')}
   else if(x.id==='kuerbisse'){for(const[o,r]of[[-5,4],[3,3.2],[0,2.6]])el(c,p[0]+o,p[1]-r*.6-(o===0?4:0),r*1.2,r,'#e8892a')}}}}

function drawPlay(c,P,t){const SN=SNO();pf(c,[P(-.95,-.95,0),P(.95,-.95,0),P(.95,.95,0),P(-.95,.95,0)],SN?'#e8edf5':'#c9b48a',false);
 const sb=[P(.1,.1,0),P(.8,.1,0),P(.8,.8,0),P(.1,.8,0)];pf(c,sb,SN?'#f4f8fd':'#ecd9a0');box(c,P,.05,.05,.85,.12,0,3,'#a8784e','#8a5a38','#7a4b2e');box(c,P,.05,.05,.12,.85,0,3,'#a8784e','#8a5a38','#7a4b2e');box(c,P,.05,.78,.85,.85,0,3,'#a8784e','#8a5a38','#7a4b2e');box(c,P,.78,.05,.85,.85,0,3,'#a8784e','#8a5a38','#7a4b2e');
 const a=P(-.8,-.7,0),b=P(-.8,.1,0);for(const q of[a,b]){ln(c,q,[q[0],q[1]-24],OUT,LW*2.4);ln(c,q,[q[0],q[1]-24],'#7a4b2e',LW*1.2)}ln(c,[a[0],a[1]-24],[b[0],b[1]-24],'#7a4b2e',LW*1.6);
 const sw=Math.sin(t*2)*4,m=lerp(a,b,.5);ln(c,[m[0],m[1]-24],[m[0]+sw,m[1]-8],OUT,LW*.7);box(c,isoP(m[0]+sw,m[1]-8),-.08,-.06,.08,.06,0,1.5,'#c4442e','#a8342e','#8a2a26');
 const w0=P(.3,-.6,0),w1=P(.8,-.25,0),tl=Math.sin(t*1.5)*4;ln(c,[w0[0],w0[1]-6-tl],[w1[0],w1[1]-6+tl],OUT,LW*2.4);ln(c,[w0[0],w0[1]-6-tl],[w1[0],w1[1]-6+tl],'#2f6f8f',LW*1.4);const wm=lerp(w0,w1,.5);pf(c,[[wm[0]-3,wm[1]],[wm[0]+3,wm[1]],[wm[0],wm[1]-6]],'#7a4b2e')}
