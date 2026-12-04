function animal(c,ty,x,y,s,t,k){c.save();c.translate(x,y);c.scale(s,s);const b=Math.sin(t*1.5+k)*.6,f=hsh(k,3)<.5?1:-1;c.scale(f,1);el(c,0,1,10,3,'rgba(50,60,100,.2)',false);
 if(ty==='schaf'){c.scale(f,1);sheep(c,0,0,t,k);c.restore();return}
 if(ty==='huhn'){for(let i=0;i<3;i++){const hx=(i-1)*7,hy=(i%2)*3,pk=Math.max(0,Math.sin(t*4+i+k))*2;el(c,hx,hy-4,3.4,2.8,i%2?'#c98f5a':'#fbfdff');el(c,hx+3,hy-7+pk,1.8,1.8,i%2?'#c98f5a':'#fbfdff');el(c,hx+3.4,hy-8.6+pk,.9,.8,'#d9473e',false)}c.restore();return}
 const col={kuh:'#fbfdff',schwein:'#f2b8b0',ziege:'#c9b49a',pferd:'#8a5a36'}[ty],big=ty==='kuh'||ty==='pferd'?1:ty==='schwein'?.8:.7;c.scale(big,big);
 for(const lx of[-7,-3,5,8])ln(c,[lx,-8],[lx,0],OUT,2.6);c.beginPath();c.ellipse(0,-11+b*.3,11,6.5,0,0,6.283);c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke();
 if(ty==='kuh'){el(c,-3,-12,3.4,2.6,'#2b2238',false);el(c,5,-10,2.4,2,'#2b2238',false)}
 const hx=11,hy=-15+b;if(ty==='pferd'){pf(c,[[7,-14],[12,-23],[16,-22],[13,-12]],col);el(c,15.5,-22,3.6,2.4,col);ln(c,[9,-22],[6,-14],'#2b2238',2)}
 else{el(c,hx,hy,ty==='schwein'?5:4.4,ty==='schwein'?4.4:3.6,col);if(ty==='schwein')el(c,hx+4.4,hy+.5,1.8,1.6,'#e89a92');if(ty==='kuh'){el(c,hx+3,hy+1.6,2.4,1.6,'#f2b8c0',false);ln(c,[hx-1,hy-3],[hx-3,hy-6],'#e8dcc0',1.4)}if(ty==='ziege'){ln(c,[hx-1,hy-3],[hx-4,hy-7],'#5a4636',1.4);ln(c,[hx+2,hy+3],[hx+2,hy+6],'#e8dcc0',1.2)}el(c,hx+1,hy-1,.7,.7,OUT,false)}
 c.restore()}
function drawKoppel(c,b,cx,cy,t){const P=isoP(cx,cy),pts=[[-1.45,-.95],[1.45,-.95],[1.45,.95],[-1.45,.95],[-1.45,-.95]];
 if(!SNO())pf(c,[P(-1.45,-.95,0),P(1.45,-.95,0),P(1.45,.95,0),P(-1.45,.95,0)],'rgba(120,170,80,.25)',false);
 const farm=b&&S.b.find(f=>(f.animals||[]).length&&pastures(f).includes(b)),h=gNow()%24;
 const an=[];if(farm&&onPasture(farm)){const ps=pastures(farm),pi=ps.indexOf(b);farm.animals.filter((a,k)=>k%ps.length===pi).slice(0,8).forEach((a,k)=>{const fx=-1+hsh(k,b.id)*2+Math.sin(t*.15+k)*.25,fy=-.6+hsh(b.id,k)*1.2+Math.cos(t*.12+k)*.15;an.push([fx+fy,()=>{const p=P(fx,fy,0);animal(c,a.t,p[0],p[1],.9,t,k+b.id)}])})}
 const back=[[0,1],[1,2]],front=[[2,3],[3,4]];const seg=(i)=>fence(c,P,[pts[i],[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2],pts[i+1]]);
 seg(0);seg(1);an.sort((a,b2)=>a[0]-b2[0]).forEach(a=>a[1]());seg(2);seg(3)}

function drawHack(c,P,t){const SN=SNO();pf(c,[P(-1.45,-.95,0),P(1.45,-.95,0),P(1.45,.95,0),P(-1.45,.95,0)],SN?'#e2d8c8':'#b8986a',false);
 for(let i=0;i<14;i++){const p=P(-1.2+hsh(i,5)*2.4,-.8+hsh(i,6)*1.6,0);c.fillStyle='#d9b27a';c.fillRect(p[0],p[1],3,1.4)}
 logs(c,P,-1.25,-.92,-.15,-.35,3);
 for(const[x,y,k]of[[.25,.15,0],[1,-.35,1],[.75,.6,2]]){const p=P(x,y,0);cyl(c,p[0],p[1],7.5,8,'#8a5a38','#e0b57c');if(k===0){ln(c,[p[0]+2,p[1]-9],[p[0]+9,p[1]-22],'#7a4b2e',LW*1.8);pf(c,[[p[0],p[1]-11],[p[0]+5,p[1]-8],[p[0]+5,p[1]-13]],'#9aa0ad')}}
 fence(c,P,[[-1.45,.95],[0,.95],[1.45,.95]]);fence(c,P,[[1.45,-.95],[1.45,0],[1.45,.95]])}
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
