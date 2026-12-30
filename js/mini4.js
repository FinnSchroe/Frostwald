// ===== Bäume fällen (Holzfällerhütte, 7.00): Richtung wählen, Kerbe schlagen, im passenden Wind umstoßen =====
(()=>{
 // Stellschrauben: gap = halbe Lücke in Grad, base/amp = Wind im Mittel und Schwankung (0 bis 1), K = Grad Abweichung bei vollem Wind
 const TUNE={K:26,FAN:60,NEED:[11,7],SLOP:.04,LV:[{gap:13,base:.28,amp:.15},{gap:10,base:.48,amp:.3},{gap:8.5,base:.58,amp:.38}]};
 const RAD=Math.PI/180,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=e=>e<.5?2*e*e:1-(2-2*e)**2/2,HW=.12,STUMP=.07;
 const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
 const fr=(a,b)=>a+Math.random()*(b-a);
 let V=null; // Blick: Fuß des Baums (ox,oy), Baumlänge L in Pixeln, F Bodentiefe, Z Höhe
 function view(W,H){const q=W>H;V=q?{W,H,q,L:Math.min(H*.76,W*.4),F:.6,Z:.53,ox:W*.5,oy:H*.47}:{W,H,q,L:Math.min((W/2-10)/.8,H*.33),F:1,Z:1,ox:W/2,oy:H*.45};V.hz=V.oy-V.L*(q?.2:.26);
  V.btn=q?{x:W-168,y:H-66,w:154,h:52}:{x:W/2-95,y:H-72,w:190,h:56}}
 const G=(a,d)=>[V.ox+Math.sin(a*RAD)*d*V.L,V.oy+Math.cos(a*RAD)*d*V.L*V.F]; // Bodenpunkt bei Winkel a (0 = nach vorn), Abstand d
 const inBtn=(x,y)=>{const b=V.btn;return x>b.x-8&&x<b.x+b.w+8&&y>b.y-8&&y<b.y+b.h+8};
 // Lichtung: eine Lücke, links und rechts davon Dinge, die heil bleiben sollen
 function level(k){const v=TUNE.LV[k],mid=fr(-22,22),dir=Math.random()<.5?-1:1,O=[],kinds=['fir','pile','fir','hive'];let n=k+Math.floor(fr(0,4));
  for(const s of[-1,1]){let a=v.gap,first=1;while(a<75){const d=first?fr(.55,.72):fr(.5,.95),half=Math.asin((HW+.07)/d)/RAD,at=mid+s*(a+(first?half:9));if(Math.abs(at)>72)break;O.push({a:at,d,t:kinds[n++%4],s:fr(.9,1.12),hit:0,ht:0});a+=first?half+15:19;first=0}}
  return{k,v,mid,dir,O,ph1:fr(0,6),ph2:fr(0,6)}}
 const wind=(q,t)=>clamp(q.v.base+q.v.amp*(.65*Math.sin(t*1.25+q.ph1)+.35*Math.sin(t*2.3+q.ph2)),.02,1);
 // Wertung eines Baums aus dem Fehler in Grad (0 = Mitte der Lücke)
 function score(err,gap){const e=Math.abs(err);return e<=gap*.35?1:e<=gap?1-.25*(e-gap*.35)/(gap*.65):Math.max(.15,.62-.47*(e-gap)/9)}
 function hits(q,a){const r=[];for(const o of q.O){const da=(o.a-a)*RAD,p=Math.abs(Math.sin(da)*o.d),l=Math.cos(da)*o.d;if(l>0&&l<1.03&&p<HW+.07)r.push(o)}return r}
 const pay=S=>Math.min(1,.1+.9*Math.min(1,S.reduce((a,b)=>a+b,0)/3));

 // ---- Zeichnen ----
 function scene(c,t){const{W,H,hz,L}=V,n=mgNight(),wx=weather(gNow()),sn=SNO(),bad=wx.snow>.05||wx.rain>.05,g0=GRASS[SEA][0],g1=GRASS[SEA][1],dk=(a,k=.62)=>mix(a,'#101a30',n*k),eve=n>.25&&n<.75;
  const sky=c.createLinearGradient(0,0,0,hz);sky.addColorStop(0,eve?'#5a5f98':mix(bad?'#9aa9bd':'#8fb6e0','#08102a',n));sky.addColorStop(1,eve?'#f0a878':mix(bad?'#d3dae3':'#e6eef7','#1b2b52',n));c.fillStyle=sky;c.fillRect(0,0,W,hz+4);
  if(n>.6&&!bad){c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=.4+.6*hsh(i,3);c.fillRect(hsh(i,1)*W,hsh(i,2)*hz*.7,1.7,1.7)}c.globalAlpha=1}
  if(wx.aur*n>.05){c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.strokeStyle=`rgba(80,255,170,${.26*wx.aur*n})`;c.lineWidth=L*.09;c.beginPath();for(let i=0;i<=30;i++)c.lineTo(W*i/30,hz*(.2+k*.12)+Math.sin(i*.5+t*.4+k)*L*.05);c.stroke()}c.globalCompositeOperation='source-over'}
  c.fillStyle=dk(sn?'#b9c9dc':'#8fb0a8');c.beginPath();c.moveTo(0,hz+4);for(let i=0;i<=24;i++)c.lineTo(W*i/24,hz-L*(.3+Math.sin(i*.7+1)*.07+Math.sin(i*1.9)*.03));c.lineTo(W,hz+4);c.fill();
  const N=Math.ceil(W/(L*.1));for(let i=0;i<N;i++){const h=L*(.3+hsh(i,42)*.16);mgFir(c,(i+.5)/N*W+(hsh(i,41)-.5)*L*.06,hz+2,h,h*.5,dk(sn?'#6f8f98':'#5a8a72'),dk(sn?'#628490':'#4f7c66'),sn,dk('#4f6a60'))}
  const g=c.createLinearGradient(0,hz-2,0,H);g.addColorStop(0,dk(g1));g.addColorStop(.35,dk(g0));g.addColorStop(1,dk(mix(g1,'#5a6a50',sn?.06:.2)));c.fillStyle=g;c.fillRect(0,hz-2,W,H-hz+2);
  const oL=LW;LW=Math.max(1.2,L/150);const M=Math.ceil(W/(L*.24));for(let i=0;i<M;i++){const x=(i+.5)/M*W+(hsh(i,43)-.5)*L*.12;if(Math.abs(x-V.ox)<L*.2)continue;drawTree(c,x,hz+L*(.03+hsh(i,46)*.05),L/60*(.52+hsh(i,44)*.2)*.8,hsh(i,45),false)}LW=oL;
  c.lineCap='round';if(sn){for(let i=0;i<18;i++){const x=hsh(i,51)*W,y=hz+L*.12+hsh(i,52)*(H-hz),r=L*(.08+hsh(i,53)*.12);c.fillStyle=dk('#cfdcec');c.globalAlpha=.55;c.beginPath();c.ellipse(x,y,r,r*.14,0,0,7);c.fill()}c.globalAlpha=1}
  else{c.strokeStyle=dk(SEA===3?'#8f7c3c':'#5f934a');c.lineWidth=1.6;for(let i=0;i<46;i++){const x=hsh(i,51)*W,y=hz+L*.1+hsh(i,52)*(H-hz),l=L*(.02+hsh(i,53)*.02);c.beginPath();for(let k=-1;k<=1;k++){c.moveTo(x+k*l*.35,y);c.lineTo(x+k*l*.8,y-l)}c.stroke()}
   if(SEA===3||SEA===1)for(let i=0;i<30;i++){c.fillStyle=dk(SEA===1?(i%2?'#fff6f0':'#f2c84a'):(i%2?'#d9792a':'#c9a22a'));c.beginPath();c.arc(hsh(i,61)*W,hz+L*.12+hsh(i,62)*(H-hz),L*.009+1,0,7);c.fill()}}}
 function shadow(c,x,y,rx,ry){c.fillStyle='rgba(40,50,90,.2)';c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
 // Dinge rund um die Lücke; ht läuft nach einem Treffer von 0 bis 1
 function thing(c,o,t){const p=G(o.a,o.d),u=V.L*.24*o.s*(V.q?.82:1),h=o.ht,sn=SNO();c.save();c.translate(p[0],p[1]);c.lineJoin='round';
  if(o.t==='fir'){shadow(c,u*.12,u*.03,u*.36,u*.12);if(h){c.rotate(o.hit*h*1.15);c.scale(1,1-.15*h)}drawTree(c,0,0,u/48,.8,false)}
  else if(o.t==='pile'){shadow(c,0,u*.04,u*.5,u*.14);const R=u*.15,P=[[-1,0],[0,0],[1,0],[-.5,1],[.5,1],[0,2]];P.forEach(([x,y],i)=>{const kx=h*o.hit*(i+1)*R*.5*(i%2?1:.4),ky=y*(1-h);el(c,x*R*2+kx,-R-ky*R*1.72,R,R,'#d9ab6e');c.strokeStyle='#a87440';c.lineWidth=1.3;c.beginPath();c.arc(x*R*2+kx,-R-ky*R*1.72,R*.5,0,7);c.stroke()});if(sn&&h<.3)el(c,0,-R*5.35,R*.8,R*.3,'#f6f9fe')}
  else if(sn){// im Winter ein Schneemann statt des Bienenkorbs
   shadow(c,0,u*.03,u*.3,u*.1);el(c,0,-u*.2,u*.26,u*.23,'#f8fbff');el(c,o.hit*h*u*.35,-u*.52*(1-h*.72),u*.18,u*.17,'#f8fbff');if(h<.5){c.fillStyle=OUT;c.beginPath();c.arc(-u*.06,-u*.56,u*.022,0,7);c.arc(u*.06,-u*.56,u*.022,0,7);c.fill();pf(c,[[0,-u*.53],[u*.14,-u*.5],[0,-u*.48]],'#f08a3a')}
   c.save();c.translate(o.hit*h*u*.7,-u*.67*(1-h));c.rotate(h*o.hit);c.fillStyle='#4a3f5e';c.strokeStyle=OUT;c.beginPath();c.rect(-u*.11,-u*.17,u*.22,u*.17);c.rect(-u*.18,-u*.02,u*.36,u*.04);c.fill();c.stroke();c.restore()}
  else{shadow(c,0,u*.03,u*.34,u*.11);ln(c,[-u*.2,0],[-u*.2,-u*.16],OUT,u*.07);ln(c,[u*.2,0],[u*.2,-u*.16],OUT,u*.07);c.fillStyle='#a06a40';c.strokeStyle=OUT;c.beginPath();c.rect(-u*.3,-u*.2,u*.6,u*.08);c.fill();c.stroke();
   c.save();c.translate(0,-u*.2);if(h){c.translate(o.hit*h*u*.34,h*u*.18);c.rotate(o.hit*h*1.5)}c.beginPath();c.moveTo(-u*.24,0);c.bezierCurveTo(-u*.28,-u*.3,-u*.14,-u*.46,0,-u*.46);c.bezierCurveTo(u*.14,-u*.46,u*.28,-u*.3,u*.24,0);c.closePath();c.fillStyle='#e8bf62';c.fill();c.stroke();c.strokeStyle='#b8862f';c.lineWidth=1.6;for(let i=1;i<4;i++){c.beginPath();c.moveTo(-u*(.25-i*.02),-u*.1*i);c.quadraticCurveTo(0,-u*(.1*i-.04),u*(.25-i*.02),-u*.1*i);c.stroke()}c.fillStyle=OUT;c.beginPath();c.arc(0,-u*.08,u*.05,0,7);c.fill();c.restore();
   if(h){for(let i=0;i<9;i++){const a=t*(3+i%3)+i*1.7;el(c,o.hit*u*.3+Math.cos(a)*u*(.3+i*.03),-u*.5+Math.sin(a*1.3)*u*.25,2.6,2,'#f6c93a',true)}}}
  c.restore()}
 // Der Baum als Achse von B nach T, damit er in jede Richtung fallen kann
 function bigTree(c,B,T,w,th){const dx=T[0]-B[0],dy=T[1]-B[1],l=Math.max(1,Math.hypot(dx,dy)),sn=SNO(),cw=V.L*.17;c.save();c.translate(B[0],B[1]);c.rotate(Math.atan2(dy,dx)+Math.PI/2);c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=2.2;
  c.beginPath();c.moveTo(-w/2,0);c.lineTo(-w*.35,-l*.5);c.lineTo(w*.35,-l*.5);c.lineTo(w/2,0);c.closePath();c.fillStyle='#7a4e30';c.fill();c.stroke();c.fillStyle='rgba(30,15,6,.25)';c.fillRect(0,-l*.4,w*.42,l*.4);
  if(th>1){c.fillStyle='#efd3a0';c.beginPath();c.ellipse(0,0,w/2,w*.22,0,0,7);c.fill();c.stroke()}
  const gl=sn?'#3a7a5c':'#4a8a5c',gd=sn?'#245a45':'#2e6644';
  for(let i=0;i<5;i++){const b=-l*(.17+i*.155),h=l*(.31-i*.02),ww=cw*(1-i*.165),tp=b-h,bo=Math.min(V.L*.035,l*.05);
   const P=()=>{c.beginPath();c.moveTo(0,tp);c.quadraticCurveTo(-ww*.42,b-h*.42,-ww,b);c.quadraticCurveTo(0,b+bo*1.6,ww,b);c.quadraticCurveTo(ww*.42,b-h*.42,0,tp);c.closePath()};P();c.fillStyle=gl;c.fill();
   c.beginPath();c.moveTo(0,tp);c.quadraticCurveTo(ww*.1,b-h*.4,-ww*.08,b+bo*.8);c.quadraticCurveTo(ww*.5,b+bo*.7,ww,b);c.quadraticCurveTo(ww*.42,b-h*.42,0,tp);c.fillStyle=gd;c.fill();P();c.stroke();
   if(sn&&l>V.L*.3){c.beginPath();c.moveTo(0,tp-1);c.quadraticCurveTo(-ww*.3,tp+h*.27,-ww*.44,tp+h*.5);c.quadraticCurveTo(-ww*.24,tp+h*.38,-ww*.06,tp+h*.54);c.quadraticCurveTo(ww*.14,tp+h*.4,ww*.3,tp+h*.52);c.quadraticCurveTo(ww*.38,tp+h*.32,0,tp-1);c.fillStyle='#f6f9fe';c.fill();c.lineWidth=1.6;c.stroke();c.lineWidth=2.2}}
  c.restore()}
 function lane(c,a,col,al,dash){const e=HW*V.L,n=[Math.cos(a*RAD)*e,-Math.sin(a*RAD)*e*V.F],A=G(a,.1),B=G(a,1),q=(p,s)=>[p[0]+n[0]*s,p[1]+n[1]*s];c.save();c.beginPath();c.moveTo(...q(A,.5));c.lineTo(...q(B,1));c.lineTo(...q(B,-1));c.lineTo(...q(A,-.5));c.closePath();c.globalAlpha=al;c.fillStyle=col;c.fill();c.globalAlpha=1;c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=4.5;if(dash)c.setLineDash([10,7]);c.stroke();c.strokeStyle='#fff';c.lineWidth=2.4;c.stroke();c.setLineDash([]);
  const m=G(a,.86),d=G(a,.98),v=[d[0]-m[0],d[1]-m[1]],k=.8,ar=[[m[0]+v[1]*k,m[1]-v[0]*k],d,[m[0]-v[1]*k,m[1]+v[0]*k]];c.lineCap='round';for(const[w,cl]of[[9,OUT],[5,'#ffcf4a']]){c.strokeStyle=cl;c.lineWidth=w;c.beginPath();ar.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}c.restore()}
 // Holzfäller auf der Gegenseite der Fallrichtung: eine zufällig geloste Person des Betriebs
 function man(c,R,x,y,h,f,push,t){const crew=workers(R.b),p=crew[R.pi]||crew[0]||S.p.find(q=>!q.kid);if(!p)return;shadow(c,x,y,h*.24,h*.08);c.save();c.translate(x,y);c.scale(f,1);if(push)c.rotate(.12);try{person(c,p,0,0,h/28,push?'work':'',t,false,0,true)}catch(e){}c.restore()}
 function text(c,s,x,y,px,col,al='center'){c.font=`600 ${px}px Fredoka,sans-serif`;c.textAlign=al;c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=px*.28;c.strokeText(s,x,y);c.fillStyle=col||'#fff';c.fillText(s,x,y);c.textAlign='left'}
 function button(c,s,pulse){const b=V.btn;c.save();if(pulse){c.globalAlpha=.35+.25*Math.sin(pulse*5);rr(c,b.x-6,b.y-6,b.w+12,b.h+12,18);c.fillStyle='#fff3b8';c.fill();c.globalAlpha=1}rr(c,b.x+3,b.y+3,b.w,b.h,13);c.fillStyle=OUT;c.fill();rr(c,b.x,b.y,b.w,b.h,13);c.fillStyle='#ffcf4a';c.fill();c.strokeStyle=OUT;c.lineWidth=2.5;c.stroke();c.fillStyle=OUT;c.font='600 18px Fredoka,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,b.x+b.w/2,b.y+b.h/2+1);c.restore()}
 // Windanzeige: Fahne hebt sich mit dem Wind, darunter die Stärke als Balken
 function windBox(c,q,w,t){const x=V.W-104,y=V.q?10:68,W=92,H=94;c.save();rr(c,x,y,W,H,14);c.fillStyle='#fff8ec';c.fill();c.strokeStyle=OUT;c.lineWidth=2.5;c.stroke();c.fillStyle=OUT;c.font='600 14px Fredoka,sans-serif';c.textAlign=q.dir>0?'right':'left';c.fillText(mgL('Wind','Wind'),q.dir>0?x+W-10:x+10,y+18);
  c.translate(q.dir>0?x+16:x+W-16,y+22);c.scale(q.dir,1);c.lineCap='round';c.strokeStyle=OUT;c.lineWidth=3.5;c.beginPath();c.moveTo(0,0);c.lineTo(0,46);c.stroke();const a=(1-Math.min(1,w*1.25))*1.25,N=6,P=i=>[Math.cos(a)*i*9+1,8+Math.sin(a)*i*9+Math.sin(t*(5+w*7)-i*1.1)*i*.8],r=i=>8-i*.75;c.beginPath();for(let i=0;i<=N;i++){const p=P(i);c.lineTo(p[0]+Math.sin(a)*r(i),p[1]-Math.cos(a)*r(i))}for(let i=N;i>=0;i--){const p=P(i);c.lineTo(p[0]-Math.sin(a)*r(i),p[1]+Math.cos(a)*r(i))}c.closePath();c.fillStyle='#d9473e';c.fill();c.lineWidth=2;c.stroke();c.restore();
  rr(c,x+10,y+H-18,W-20,10,5);c.fillStyle='#e6dccb';c.fill();const l=(W-20)*clamp(w,.06,1);rr(c,q.dir>0?x+10:x+W-10-l,y+H-18,l,10,5);c.fillStyle=w<.35?'#5fae5a':w<.65?'#f0b030':'#d9473e';c.fill();rr(c,x+10,y+H-18,W-20,10,5);c.strokeStyle=OUT;c.lineWidth=2;c.stroke()}
 function drift(c,R,w,q){const wx=weather(gNow()),rn=wx.rain>.05,sn=wx.snow>.05,n=sn?70:rn?70:16;for(let i=0;i<n;i++){const sp=.6+hsh(i,7)*.7,x=((hsh(i,3)*1.2+R.wx*sp)%1.2+1.2)%1.2*V.W-V.W*.1,y=((hsh(i,4)+R.tw*(rn?1.1:sn?.13:.05)*sp)%1)*V.H;
   if(rn){c.strokeStyle='rgba(235,245,255,.75)';c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.lineTo(x+q.dir*w*7,y+9);c.stroke()}else if(sn||SNO()){c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,y,1.3+hsh(i,8)*1.3,0,7);c.fill()}
   else{c.save();c.translate(x,y);c.rotate(R.tw*2*sp+i);c.fillStyle=[0,'#fbe3ea','#7aa84a','#d9792a'][SEA];c.beginPath();c.ellipse(0,0,4.5,2.2,0,0,7);c.fill();c.restore()}}}
 // Nahaufnahme am Stamm
 const cu=()=>{const w=Math.min(V.W*.44,V.H*.5,190);return{w,x:V.q?V.W*.46:V.W/2,y:V.H*(V.q?.55:.5),up:-.3*w,lo:.12*w,tol:.155*w}};
 const side=R=>(R.aim>=0?1:-1)*(R.st?-1:1),want=(R,K)=>(R.st?-.1*K.w:R.tgt?K.lo:K.up)+R.jit*K.w;
 function close(c,R,t){const{W,H}=V,K=cu(),q=R.q,s=side(R),sn=SNO(),n=mgNight(),dk=a=>mix(a,'#101a30',n*.5),w=K.w,E=K.x+s*w/2,full=[.62,.24][R.st],D=clamp(R.cut/TUNE.NEED[R.st],0,1)*w*full;
  const hz=K.y-w*.05;const bg=c.createLinearGradient(0,0,0,hz);bg.addColorStop(0,dk(sn?'#5f8290':'#4f7f64'));bg.addColorStop(1,dk(sn?'#b4c8d6':'#a5c39a'));c.fillStyle=bg;c.fillRect(0,0,W,H);
  // Wald dahinter: Stämme in zwei Ebenen, oben hängende Zweige
  for(let r=0;r<2;r++)for(let i=0;i<9;i++){const x=(i+.2+hsh(i,71+r)*.6)/9*W,tw=w*(.09+r*.07+hsh(i,73+r)*.04);c.fillStyle=dk(r?(sn?'#5c6f78':'#5f6f52'):(sn?'#8499a5':'#7f9a78'));c.fillRect(x-tw/2,0,tw,hz+w*(.18+r*.1))}
  for(let i=-1;i<8;i++){const x=(i+.5)/7*W,ww=W*.12,y=H*(.13+hsh(i+3,75)*.1);pf(c,[[x-ww,-5],[x+ww,-5],[x+ww*.75,y*.7],[x+ww*.3,y*.8],[x,y],[x-ww*.35,y*.8],[x-ww*.8,y*.66]],dk(sn?'#3f6f66':'#3d7050'),false);if(sn)pf(c,[[x-ww*.8,y*.6],[x,y*.86],[x+ww*.75,y*.62],[x+ww*.4,y*.62],[x,y*.72],[x-ww*.4,y*.6]],dk('#eef4fa'),false)}
  const gr=c.createLinearGradient(0,hz,0,H);gr.addColorStop(0,dk(GRASS[SEA][1]));gr.addColorStop(1,dk(GRASS[SEA][0]));c.fillStyle=gr;c.fillRect(0,hz+w*.2,W,H);
  const by=Math.min(H-14,K.y+w*(V.q?.62:.95));shadow(c,K.x,by,w*.95,w*.16);
  c.save();if(R.jolt>0)c.translate(-s*R.jolt*22*Math.sin(R.jolt*60),0);
  const body=()=>{c.beginPath();c.moveTo(K.x-w*.46,-10);c.lineTo(K.x-w*.5,K.y+w*.25);c.quadraticCurveTo(K.x-w*.54,by-w*.12,K.x-w*.82,by);c.quadraticCurveTo(K.x-w*.4,by-w*.04,K.x-w*.22,by+w*.07);c.quadraticCurveTo(K.x,by-w*.06,K.x+w*.26,by+w*.07);c.quadraticCurveTo(K.x+w*.45,by-w*.04,K.x+w*.82,by);c.quadraticCurveTo(K.x+w*.54,by-w*.12,K.x+w*.5,K.y+w*.25);c.lineTo(K.x+w*.46,-10);c.closePath()};
  body();const g=c.createLinearGradient(K.x-w/2,0,K.x+w/2,0);g.addColorStop(0,'#a06c44');g.addColorStop(.4,'#8a5a36');g.addColorStop(1,'#5a3822');c.fillStyle=g;c.fill();c.save();body();c.clip();c.lineCap='round';for(let i=0;i<34;i++){const x=K.x+(hsh(i,61)-.5)*w*.95,y=hsh(i,62)*by,l=w*(.12+hsh(i,63)*.25);c.strokeStyle=i%4?'rgba(45,22,10,.45)':'rgba(255,225,180,.22)';c.lineWidth=w*.022;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.03,y+l/2,x,y+l);c.stroke()}
  if(sn){c.fillStyle='#f4f8fd';c.beginPath();c.ellipse(K.x,by+w*.1,w,w*.13,0,0,7);c.fill()}c.restore();body();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();
  for(const m of R.marks){const e=K.x+m.s*w/2;c.strokeStyle=OUT;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(e+m.s*2,m.y);c.lineTo(e-m.s*w*.13,m.y+5);c.stroke();c.strokeStyle='#e8c48a';c.lineWidth=3;c.stroke()}
  const cutAt=(s,D,up,lo)=>{if(D<=1)return;const E=K.x+s*w/2,y0=K.y+up-4,y1=K.y+lo+4,ed=E+s*6;pf(c,[[ed,y0-4],[E-s*D,y1-6],[E-s*D,y1],[ed,y1+2]],sn?dk('#8fb0b8'):dk('#5f937a'),false); // durchsichtig zum Wald, helle Schnittflächen
   pf(c,[[E,y0-2],[E-s*D,y1-5],[E-s*D*.86,y1-5],[E,y0+w*.1]],'#efd3a0');pf(c,[[E,y1],[E-s*D,y1-3],[E-s*D*.8,y1-w*.07],[E,y1-w*.08]],'#dcb47a')};
  if(R.st){cutAt(-s,w*.62,K.up,K.lo);cutAt(s,D,-.19*w,-.02*w)}else cutAt(s,D,K.up*(.55+.45*D/(w*.62)),K.lo);
  c.restore();
  // Ziel: gelber Pfeil zeigt auf die nächste Schlagstelle
  if(R.ph==='chop'&&R.cut<TUNE.NEED[R.st]&&R.sw<=0){const ty=K.y+want(R,K),bx=E+s*(16+Math.abs(Math.sin(t*4))*9);c.save();c.globalAlpha=.42;rr(c,Math.min(E,E-s*w*.34),ty-K.tol*.8,w*.34,K.tol*1.6,9);c.fillStyle='#ffe27a';c.fill();c.globalAlpha=1;pf(c,[[bx,ty],[bx+s*26,ty-18],[bx+s*26,ty-7],[bx+s*50,ty-7],[bx+s*50,ty+7],[bx+s*26,ty+7],[bx+s*26,ty+18]],'#ffcf4a');c.restore()}
  // Axt
  const A=R.axe,e=A.t<.07?A.t/.07:A.t<.2?1:Math.max(0,1-(A.t-.2)/.18),rx=E+s*w*.62,ry=K.y+w*.42,hx=A.x+(0),px=rx+(hx-rx)*e,py=ry+(A.y-ry)*e;
  c.save();c.translate(px,py);c.scale(s,1);c.rotate((1-e)*.75-.12+(A.t<.07?-.5*Math.sin(e*3.1):0));const z=w*.0085;c.scale(z,z);c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=3.2;
  c.beginPath();c.moveTo(12,-6);c.quadraticCurveTo(26,40,20,118);c.lineTo(32,120);c.quadraticCurveTo(40,40,26,-8);c.closePath();c.fillStyle='#c08a50';c.fill();c.stroke();c.beginPath();c.moveTo(-14,-22);c.quadraticCurveTo(-20,2,-12,26);c.quadraticCurveTo(4,14,32,12);c.lineTo(34,-12);c.quadraticCurveTo(6,-12,-14,-22);c.closePath();c.fillStyle='#b8443a';c.fill();c.stroke();c.beginPath();c.moveTo(-14,-22);c.quadraticCurveTo(-20,2,-12,26);c.quadraticCurveTo(-3,18,0,14);c.quadraticCurveTo(-5,0,-1,-15);c.closePath();c.fillStyle='#e6edf3';c.fill();c.stroke();c.restore();
  for(const p of R.spl){c.save();c.translate(p.x,p.y);c.rotate(p.r);c.globalAlpha=Math.min(1,p.l*2);c.fillStyle=p.c;c.strokeStyle=OUT;c.lineWidth=1.3;c.beginPath();c.rect(-p.z,-p.z*.45,p.z*2,p.z*.9);c.fill();c.stroke();c.restore()}c.globalAlpha=1;
  const bw=Math.min(210,W*.5),bx=V.q?W*.76-bw/2+20:W/2-bw/2,yy=V.q?H*.42:H-58;text(c,R.st?mgL('2. Fällschnitt','2. Back cut'):mgL('1. Kerbe','1. Notch'),bx+bw/2,yy-9,16);rr(c,bx,yy,bw,18,9);c.fillStyle='#fff8ec';c.fill();if(R.cut>0){rr(c,bx,yy,Math.max(18,bw*Math.min(1,R.cut/TUNE.NEED[R.st])),18,9);c.fillStyle='#ffcf4a';c.fill()}rr(c,bx,yy,bw,18,9);c.strokeStyle=OUT;c.lineWidth=2.5;c.stroke()}

 // ---- Ablauf ----
 function begin(R,k){R.k=k;R.q=level(k);Object.assign(R,{ph:'aim',aim:0,cut:0,tgt:0,st:0,jit:0,sw:0,slop:0,marks:[],spl:[],puff:[],th:0,om:0,fall:null,verd:null,ptr:null,zoom:0,jolt:0,shake:0,hold:0,axe:{x:0,y:0,t:9},wait:0})}
 function strike(R,x,y,pw){const K=cu(),s=side(R),E=K.x+s*K.w/2,off=Math.abs(y-K.y-want(R,K))/K.tol,need=TUNE.NEED[R.st];if(R.axe.t<.13||R.sw>0)return;const ok=off<=1.1,top=off<.4,D=Math.min(1,R.cut/need)*K.w*[.62,.24][R.st];
  R.axe={x:E-s*(ok?D*(R.tgt||R.st?.8:.45):2),y,t:0};R.jolt=.16;for(let i=0;i<(top?14:ok?7:3);i++)R.spl.push({x:E-s*D*.4,y,vx:s*fr(60,260)*pw,vy:-fr(40,260),r:fr(0,6),vr:fr(-12,12),z:fr(4,9),l:fr(.6,1.1),c:ok?['#f0d6a4','#dcb27a','#e8c48a'][i%3]:'#7a4e30'});
  if(!ok){R.slop++;R.marks.push({y,s});mgHint(mgL('Daneben! Ziel auf den gelben Pfeil.','Missed! Aim for the yellow arrow.'),1.4);return}
  // Mittig getroffen geht tiefer; die nächste Stelle liegt jedes Mal etwas anders
  R.cut+=pw*(top?1.2:.8);R.tgt^=1;R.jit=fr(-.08,.08);if(R.cut<need)return;R.cut=need;
  if(!R.st){R.sw=.6;mgHint(mgL('Kerbe sitzt! Jetzt der Fällschnitt auf der anderen Seite.','Notch done! Now the back cut on the other side.'),2)}else{R.ph='crack';R.wait=.55}}
 function push(R){const q=R.q,w=wind(q,R.tw),a=R.aim+q.dir*w*TUNE.K;R.fall=a;R.ph='fall';R.om=.25;if(R.hint>0)R.hint=.01}
 function land(R){const q=R.q,err=R.fall-q.mid,H=hits(q,R.fall),s=Math.max(.15,score(err,q.v.gap)-Math.min(.2,R.slop*TUNE.SLOP));for(const o of H)o.hit=o.a>=R.fall?1:-1;R.S.push(s);R.shake=.4;R.ph='down';R.hold=0;
  for(let i=0;i<46;i++){const p=G(R.fall+fr(-7,7),fr(.15,1.05));R.puff.push({x:p[0],y:p[1],vx:fr(-60,60),vy:-fr(20,120),z:fr(3,V.L*.035),l:fr(.5,1.2)})}
  R.verd={s,big:H.length?(H.length>1||s<.5?mgL('Rums, mitten rein!','Crash, right into it!'):mgL('Etwas gestreift','Brushed something')):s>=.97?mgL('Genau in die Lücke!','Right in the gap!'):mgL('In der Lücke','In the gap')}}
 function finish(R){const n=R.S.filter((s,i)=>!R.H[i]).length,f=pay(R.S);mgEnd(f>=.95?mgL('Meisterlich gefällt','Masterful felling'):f>=.75?mgL('Saubere Arbeit','Clean work'):f>=.5?mgL('Ordentlich','Decent'):mgL('Der Wald hat gelitten','The woods took a beating'),f,mgL(`${n} von 3 Bäumen in der Lücke`,`${n} of 3 trees in the gap`))}
 const FAELLG={low:1,hintTop:()=>10,
  new(R){R.S=[];R.H=[];R.pi=R.b?Math.floor(Math.random()*Math.max(1,workers(R.b).length)):0;R.tw=fr(0,20);R.wx=0;R.fade=0;begin(R,0)},
  hud(R){return mgL(`Baum ${R.k+1}/3`,`Tree ${R.k+1}/3`)},
  frame(R,c,dt,t,W,H){R.cw=W;R.ch=H;view(W,H);R.tw+=dt;const q=R.q,w=wind(q,R.tw);R.wx+=q.dir*w*dt*.35;R.axe.t+=dt;if(R.jolt>0)R.jolt-=dt;if(R.shake>0)R.shake-=dt;if(R.sw>0&&(R.sw-=dt)<=0){R.st=1;R.cut=0;R.jit=0;R.axe.t=9;R.ptr=null}
   for(const p of R.spl){p.l-=dt;p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt}R.spl=R.spl.filter(p=>p.l>0);for(const p of R.puff){p.l-=dt;p.vy+=90*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}R.puff=R.puff.filter(p=>p.l>0);for(const o of q.O)if(o.hit)o.ht=Math.min(1,o.ht+dt*3.5);
   if(R.ph==='crack'&&(R.wait-=dt)<=0){R.ph='push';mgHint(R.k===0?mgL('Die Bahn wandert mit dem Wind. Stoß um, wenn sie in der Lücke liegt.','The lane drifts with the wind. Push when it lies in the gap.'):mgL('Warte auf den passenden Wind, dann umstoßen.','Wait for the right wind, then push.'),4)}
   if(R.ph==='fall'){R.om+=dt*(.5+R.th*3.4);R.th+=R.om*dt;if(R.th>=Math.PI/2){R.th=Math.PI/2;land(R);R.H.push(q.O.some(o=>o.hit))}}
   if(R.ph==='down'){R.hold+=dt;if(R.hold>2.1&&!R.done){if(R.k<2){R.fade=1;R.ph='next'}else{R.ph='end';finish(R)}}}
   if(R.ph==='next'){R.hold+=dt;if(R.hold>2.45){begin(R,R.k+1);mgHint(R.k===1?mgL('Mehr Wind! Jetzt zeigt die Bahn nur noch deine Kerbe.','More wind! Now the lane only shows your notch.'):mgL('Letzter Baum, kräftige Böen.','Last tree, strong gusts.'),3)}}
   else if(R.fade>0)R.fade=Math.max(0,R.fade-dt*3);
   const zt=R.ph==='chop'||R.ph==='crack'?1:0;R.zoom+=clamp(zt-R.zoom,-dt*3.2,dt*3.2);const z=ease(R.zoom);
   c.save();c.beginPath();c.rect(0,0,W,H);c.clip();
   if(z<1){c.save();if(z>0){c.translate(V.ox,V.oy);c.scale(1+z*2,1+z*2);c.translate(-V.ox,-V.oy)}if(R.shake>0)c.translate(fr(-1,1)*R.shake*16,fr(-1,1)*R.shake*12);scene(c,t);this.ground(R,c,t,w);c.restore();
    drift(c,R,w,q);const n=mgNight();if(n>.02){c.fillStyle=`rgba(12,10,32,${.22*n})`;c.fillRect(0,0,W,H)}
    if(z<.02){if(!R.done&&R.ph!=='down'&&R.ph!=='next')windBox(c,q,w,t);if(R.ph==='aim')button(c,mgL('Kerbe schlagen','Cut the notch'),R.aimed?t:0);if(R.ph==='push')button(c,mgL('Umstoßen!','Push it!'),t);
     if(R.verd&&(R.ph==='down'||R.ph==='next')&&R.hold>.15){const e=Math.min(1,(R.hold-.15)*5),y=V.q?32:H*.17;text(c,R.verd.big,W/2,y,(V.q?23:25)*(.6+.4*e));text(c,Math.round(R.verd.s*100)+' %',W/2,y+36,30*(.6+.4*e),R.verd.s>=.8?'#8df0a0':R.verd.s>=.5?'#ffd76a':'#ff9a8a')}}}
   if(z>0){c.save();c.globalAlpha=z;close(c,R,t);c.restore()}
   const fd=R.ph==='next'?clamp((R.hold-2.1)/.3,0,1):R.fade;if(fd>0){c.fillStyle=`rgba(36,29,51,${fd})`;c.fillRect(0,0,W,H)}c.restore()},
  ground(R,c,t,w){const q=R.q,L=V.L,tw=L*.075,down=R.th>=Math.PI/2,S=[V.ox,V.oy-L*STUMP*V.Z];
   const dir=R.fall==null?0:R.fall,lean=R.th?0:q.dir*w*.05+Math.sin(R.tw*3)*.004*w;
   if(R.ph==='aim')lane(c,R.aim,'#fff3b8',.5,true);
   if(R.ph==='push'||(R.ph==='crack'))lane(c,R.k===0?R.aim+q.dir*w*TUNE.K:R.aim,R.k===0?'#ffcf4a':'#fff3b8',.5,true);
   shadow(c,V.ox,V.oy+2,tw*1.6,tw*.6);
   const items=q.O.slice().sort((a,b)=>Math.cos(a.a*RAD)*a.d-Math.cos(b.a*RAD)*b.d);
   // Stumpf
   c.lineJoin='round';c.fillStyle='#6a4228';c.strokeStyle=OUT;c.lineWidth=2.2;c.beginPath();c.moveTo(V.ox-tw*.5,S[1]);c.lineTo(V.ox-tw*.72,V.oy+2);c.quadraticCurveTo(V.ox,V.oy+tw*.35,V.ox+tw*.72,V.oy+2);c.lineTo(V.ox+tw*.5,S[1]);c.closePath();c.fill();c.stroke();if(R.th>.15){hzRings(c,S[0],S[1],tw*.5,tw*.2);c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.ellipse(S[0],S[1],tw*.5,tw*.2,0,0,7);c.stroke()}
   const th=R.th,a=dir*RAD,X=Math.sin(th)*Math.sin(a)*L,Y=Math.sin(th)*Math.cos(a)*L*V.F,Zz=Math.cos(th)*L*V.Z,sl=Math.sin(th)*L*STUMP*V.Z,B=[S[0]+Math.sin(a)*th*tw*.4,S[1]+sl*.8+Math.cos(a)*th*tw*.3],T=[B[0]+X+lean*L,B[1]+Y-Zz];
   const f=R.aim>=0?1:-1,mt=-(R.fall==null?f:R.fall>=0?1:-1),mx=V.ox+(R.mx=R.mx==null||R.ph==='aim'?-f:R.mx+clamp(mt-R.mx,-.09,.09))*L*.17,draw=()=>bigTree(c,B,T,tw,th);
   if(th>.2){const p=G(dir,.55);c.save();c.globalAlpha=Math.min(1,th);c.translate(p[0],p[1]+4);c.rotate(Math.atan2(Math.cos(a)*V.F,Math.sin(a)));shadow(c,0,0,L*.5*Math.hypot(Math.sin(a),Math.cos(a)*V.F),L*.12*(V.q?.7:1));c.restore()}
   if(th<.9)draw();man(c,R,mx,V.oy-L*.01,L*.24,R.mx<0?1:-1,R.ph==='push'||(R.ph==='fall'&&th<.5),t);for(const o of items)if(!o.hit)thing(c,o,t);
   for(const o of items)if(o.hit)thing(c,o,t);if(th>=.9)draw();
   for(const p of R.puff){c.globalAlpha=Math.min(.85,p.l*1.4);c.fillStyle=SNO()?'#ffffff':SEA===3?'#e0b060':'#cfe0a8';c.beginPath();c.arc(p.x,p.y,p.z,0,7);c.fill()}c.globalAlpha=1},
  down(R,x,y){if(R.ph==='aim'){if(R.zoom>.1)return false;if(inBtn(x,y)){R.ph='chop';R.ptr=null;mgTip('bf_chop',mgL('Wisch oder tipp mit der Axt auf die gelbe Stelle.','Swipe or tap the axe onto the yellow spot.'),3);return true}R.ptr='aim';this.aimTo(R,x,y);return true}
   if(R.ph==='chop'&&R.zoom>.6){const K=cu(),s=side(R),E=K.x+s*K.w/2,out=(x-E)*s;R.ptr={x,y,t:performance.now(),in:out<=26};if(out<=26&&out>-K.w*1.1)strike(R,x,y,1);return true}
   if(R.ph==='push'&&R.zoom<.1){push(R);return true}return false},
  aimTo(R,x,y){const dy=(y-V.oy)/V.F,dx=x-V.ox;if(Math.hypot(dx,dy)<14)return;R.aim=clamp(Math.atan2(dx,Math.max(dy,.01))/RAD,-TUNE.FAN,TUNE.FAN);R.aimed=1},
  move(R,x,y){const p=R.ptr;if(!p)return;if(p==='aim'){this.aimTo(R,x,y);return}if(R.ph!=='chop')return;const K=cu(),s=side(R),E=K.x+s*K.w/2,out=(x-E)*s,now=performance.now(),dt=Math.max(.008,(now-p.t)/1000),v=Math.abs(x-p.x)/dt;
   if(!p.in&&out<=0){p.in=true;const k=clamp((E-p.x)/((x-p.x)||1),0,1);strike(R,E,p.y+(y-p.y)*k,clamp(.9+v/2200,1,1.6))}else if(out>12)p.in=false;p.x=x;p.y=y;p.t=now},
  up(R){R.ptr=null}};
 MINIG.holzf={seen:'faellen',n:['Bäume fällen','Felling trees'],g:FAELLG,steps:[['Such die freie Lücke und zieh die helle Bahn hinein. Dorthin fällt der Baum.','Der Wind drückt den Baum zur Seite. Ziel deshalb etwas gegen den Wind.','Schlag mit der Axt auf den gelben Pfeil: erst die Kerbe, dann den Fällschnitt auf der anderen Seite. Mittig getroffen geht es schneller, daneben kostet Punkte.','Schau auf die Windfahne und tipp im passenden Moment auf „Umstoßen“. Drei Bäume, jedes Mal mehr Wind.'],
  ['Find the free gap and drag the bright lane into it. That is where the tree will fall.','The wind pushes the tree sideways, so aim a little into the wind.','Swing the axe at the yellow arrow: first the notch, then the back cut on the other side. Centred hits cut deeper, misses cost points.','Watch the wind flag and tap “Push it” at the right moment. Three trees, more wind each time.']],
  how:['Zieh die Bahn in die Lücke, schlag die Kerbe und stoß den Baum bei passendem Wind um.','Drag the lane into the gap, cut the notch and push the tree over when the wind is right.']};
 FAELLG._t={TUNE,level,wind,score,pay,hits,cu,target:R=>{const K=cu(),s=side(R);return[K.x+s*K.w/2,K.y+want(R,K),s,K.tol]},view:()=>V,G};
})();

// ===== Meiler hüten (Köhlerei): Rauch lesen, Luftlöcher stechen, Erde darüberwischen, Flammen löschen =====
(()=>{
 // Stellschrauben: up/dn = Hitze je Sekunde mit Loch/ohne Loch, LO/HI = guter Bereich, NEED = Sekunden im guten Bereich je Reihe
 const TUNE={up:.12,up2:.23,dn:.088,LO:.4,HI:.66,NEED:[10,20,21],TIME:85,gust:.09,crack:[4.5,7.5],water:3,next:[.45,.45]};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fr=(a,b)=>a+Math.random()*(b-a),TAU=6.2832;
 const ZD=[[0,-1,1,.64,1],[1,-1,-.36,.32,.64],[1,-.36,.36,.32,.64],[1,.36,1,.32,.64],[2,-1,-.36,0,.32],[2,-.36,.36,0,.32],[2,.36,1,0,.32]];
 // ---- Regeln (ohne Zeichnen, auch für den Testspieler) ----
 function fresh(R){R.Z=ZD.map(([r,u0,u1,v0,v1],i)=>({i,r,u0,u1,v0,v1,on:0,h:.3,g:0,b:0,done:0,fire:0,H:[],cov:0,k:fr(.85,1.2),em:0,wet:0,pop:0}));
  R.left=TUNE.TIME;R.age=0;R.gust={dir:Math.random()<.5?-1:1,t:-fr(9,12),len:0,w:0};R.ck=fr(...TUNE.crack);R.ev=[];light(R.Z[0],.46)}
 function light(z,h){z.on=1;z.h=h}
 const lit=z=>z.on&&!z.done,state=z=>z.fire?'fire':z.done&&!z.H.length&&z.h<=TUNE.HI?'done':!z.on?'off':z.h<TUNE.LO&&!z.done?'cold':z.h>TUNE.HI?'hot':'good';
 const windward=(R,z)=>z.r&&(R.gust.dir>0?z.u1<0:z.u0>0);
 function step(R,dt){const T=TUNE,G=R.gust;R.left-=dt;R.age+=dt;G.t+=dt;
  // Böen: kündigen sich an der Fahne an, heizen dann die Windseite auf
  if(G.t>=0&&!G.len)G.len=fr(4,5.5);const full=G.t>0&&G.t<G.len?1:G.t>-1.6&&G.t<=0?.45:.1;G.w+=clamp(full-G.w,-dt*1.2,dt*1.2);if(G.len&&G.t>G.len+1){G.t=-fr(7,10);G.len=0;G.dir=Math.random()<.6?-G.dir:G.dir}
  for(const z of R.Z){if(z.cov>0)z.cov-=dt;if(z.wet>0)z.wet-=dt;if(z.pop>0)z.pop-=dt;if(!z.on)continue;
   if(z.fire){z.b+=dt*.09;if(z.done||z.g+z.b>1)z.g=Math.max(0,z.g-dt*.09);for(const o of R.Z)if(o!==z&&lit(o)&&Math.abs(o.r-z.r)<2&&Math.abs((o.u0+o.u1-z.u0-z.u1)/2)<.8)o.h=Math.min(.95,o.h+dt*.03);continue}
   const n=z.H.length;let v=(n?(n>1?T.up2:T.up):-T.dn)*z.k;if(windward(R,z)&&G.w>.6)v+=T.gust*(n?1.3:1);if(z.cov>0)v-=.09;
   z.h=clamp(z.h+v*dt,.06,1);
   if(z.done){if(!n)z.h=Math.max(.3,Math.min(z.h,.9));if(z.h>T.HI&&n)z.g=Math.max(0,z.g-dt*.03)}
   else{const s=dt/T.NEED[z.r];if(z.h>T.HI){z.g+=s*.2;z.b+=s*.85}else if(z.h>=T.LO)z.g+=s;if(z.g+z.b>=1){z.g=clamp(z.g,0,1);z.done=1;z.pop=1.4;z.h=Math.min(z.h,.55);R.ev.push(['done',z])}}
   if(z.h>=1){z.fire=T.water;R.ev.push(['fire',z])}}
  // Die Glut wandert von oben nach unten
  const m=r=>{const a=R.Z.filter(z=>z.r===r);return a.reduce((s,z)=>s+Math.min(1,z.g+z.b),0)/a.length};
  for(const r of[1,2])if(!R.Z.find(z=>z.r===r).on&&m(r-1)>=(r===1?T.next[0]:T.next[1])){R.Z.filter(z=>z.r===r).forEach((z,i)=>light(z,.2+.09*((i*2+Math.floor(R.age))%3)));R.ev.push(['row',r])}
  // Beim Zusammensacken reißt ab und zu die Decke auf
  if((R.ck-=dt)<=0){R.ck=fr(...T.crack);const a=R.Z.filter(z=>z.on&&!z.fire&&z.H.length<1&&z.h>.42);if(a.length&&R.age>14){const z=a[Math.floor(Math.random()*a.length)];z.H.push({u:fr(z.u0*.7+z.u1*.3,z.u0*.3+z.u1*.7),v:fr(z.v0+.1,Math.min(.84,z.v1-.1)),crack:1,a:0,r:fr(-.5,.5)});R.ev.push(['crack',z])}}
  return R.left<=0||R.Z.every(z=>z.done&&!z.fire&&!z.H.length)}
 function stab(R,z,u,v){if(z.fire)return splash(R,z);if(!z.on)return'off';if(z.H.length>1)return'full';z.H.push({u,v,a:0});z.cov=0;return'hole'}
 function splash(R,z){z.wet=.6;if(--z.fire<=0){z.fire=0;z.H=[];z.h=.3;return'out'}return'splash'}
 function cover(R,z,test){const n=z.H.length;z.H=test?z.H.filter(h=>!test(h)):[];if(z.H.length<n)z.cov=Math.max(z.cov,.6);return n-z.H.length}
 const mean=R=>R.Z.reduce((s,z)=>s+z.g,0)/R.Z.length,pay=R=>Math.min(1,.06+.94*Math.min(1,mean(R)/.93)**1.15);

 // ---- Blick ----
 let V=null;
 function view(W,H,sink){const q=W>H,Rh=q?Math.min(H*.64,W*.32):Math.min(W*.55,H*.32),Rw=q?Rh*1.28:Math.min(W*.465,Rh*1.15);V={W,H,q,Rh:Rh*(1-.13*sink),Rw,L:q?H*.62:Math.min(H*.3,W*.62),cx:q?W*.52:W/2,by:q?H*.86:H*.63};V.hz=V.by-Rh*(q?.6:.62)}
 const hw=v=>(1-clamp(v,0,1)**2)**.6,BU=.1;
 const P=(u,v)=>[V.cx+u*hw(v)*V.Rw,V.by-v*V.Rh+BU*V.Rh*(1-u*u)*hw(v)];
 function inv(x,y){let v=(V.by-y)/V.Rh,u=0;for(let i=0;i<9;i++){const w=Math.max(.12,hw(v));u=(x-V.cx)/(w*V.Rw);v=(V.by-y)/V.Rh+BU*Math.max(0,1-u*u)*w}return[u,v]}
 function zoneAt(R,x,y){const[u,v]=inv(x,y);if(Math.abs(u)>1.12||v<-.07||v>1.12)return null;const uu=clamp(u,-.97,.97),vv=clamp(v,.03,.9);return{z:R.Z.find(z=>uu>=z.u0&&uu<=z.u1&&vv>=z.v0&&vv<=z.v1),u:uu,v:vv}}
 const mid=z=>P((z.u0+z.u1)/2*(z.r?.92:1),z.r?(z.v0+z.v1)/2:.76);

 // ---- Kulisse ----
 function scene(c,t){const{W,H,hz,L}=V,n=mgNight(),wx=weather(gNow()),sn=SNO(),bad=wx.snow>.05||wx.rain>.05,g0=GRASS[SEA][0],g1=GRASS[SEA][1],dk=(a,k=.62)=>mix(a,'#101a30',n*k),eve=n>.25&&n<.75;
  const sky=c.createLinearGradient(0,0,0,hz);sky.addColorStop(0,eve?'#5a5f98':mix(bad?'#8f9eb3':'#7fa8d6','#08102a',n));sky.addColorStop(1,eve?'#f0a878':mix(bad?'#c5cfdb':'#d6e4f0','#1b2b52',n));c.fillStyle=sky;c.fillRect(0,0,W,hz+4);
  if(n>.6&&!bad){c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=.4+.6*hsh(i,3);c.fillRect(hsh(i,1)*W,hsh(i,2)*hz*.7,1.7,1.7)}c.globalAlpha=1}
  if(wx.aur*n>.05){c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.strokeStyle=`rgba(80,255,170,${.26*wx.aur*n})`;c.lineWidth=L*.09;c.beginPath();for(let i=0;i<=30;i++)c.lineTo(W*i/30,hz*(.2+k*.12)+Math.sin(i*.5+t*.4+k)*L*.05);c.stroke()}c.globalCompositeOperation='source-over'}
  c.fillStyle=dk(sn?'#9fb3c9':'#86a8a0');c.beginPath();c.moveTo(0,hz+4);for(let i=0;i<=24;i++)c.lineTo(W*i/24,hz-L*(.5+Math.sin(i*.7+1)*.1+Math.sin(i*1.9)*.04));c.lineTo(W,hz+4);c.fill();
  const N=Math.ceil(W/(L*.12));for(let i=0;i<N;i++){const h=L*(.5+hsh(i,42)*.28);mgFir(c,(i+.5)/N*W+(hsh(i,41)-.5)*L*.06,hz+2,h,h*.48,dk(sn?'#6f8f98':'#5a8a72'),dk(sn?'#628490':'#4f7c66'),sn,dk('#4f6a60'))}
  const g=c.createLinearGradient(0,hz-2,0,H);g.addColorStop(0,dk(g1));g.addColorStop(.35,dk(g0));g.addColorStop(1,dk(mix(g1,'#5a6a50',sn?.06:.2)));c.fillStyle=g;c.fillRect(0,hz-2,W,H-hz+2);
  const oL=LW;LW=Math.max(1.4,L/130);for(const[x,s]of V.q?[[.05,1.5],[.13,1.15],[.86,1.2],[.95,1.6]]:[[.03,1.45],[.15,1.05],[.86,1.1],[.98,1.5]])drawTree(c,x*W,hz+L*.06*s,L/60*s*(V.q?.8:.72),.8,false);LW=oL;
  if(sn){c.fillStyle=dk('#cfdcec');c.globalAlpha=.55;for(let i=0;i<14;i++){const r=L*(.08+hsh(i,53)*.12);c.beginPath();c.ellipse(hsh(i,51)*W,hz+L*.2+hsh(i,52)*(H-hz),r,r*.14,0,0,7);c.fill()}c.globalAlpha=1}
  else{c.lineCap='round';c.strokeStyle=dk(SEA===3?'#8f7c3c':'#5f934a');c.lineWidth=1.6;for(let i=0;i<40;i++){const x=hsh(i,51)*W,y=hz+L*.15+hsh(i,52)*(H-hz),l=L*(.02+hsh(i,53)*.02);c.beginPath();for(let k=-1;k<=1;k++){c.moveTo(x+k*l*.35,y);c.lineTo(x+k*l*.8,y-l)}c.stroke()}
   if(SEA!==2)for(let i=0;i<24;i++){c.fillStyle=dk(SEA===1?(i%2?'#fff6f0':'#f2c84a'):(i%2?'#d9792a':'#c9a22a'));c.beginPath();c.arc(hsh(i,61)*W,hz+L*.15+hsh(i,62)*(H-hz),L*.009+1,0,7);c.fill()}}
  // festgetretener, rußiger Platz um den Meiler
  c.fillStyle=dk(sn?'#a9a5ab':'#8a7257',.5);c.beginPath();c.ellipse(V.cx,V.by+V.Rh*.05,V.Rw*1.24,V.Rh*.26,0,0,7);c.fill();c.fillStyle='rgba(43,34,56,.22)';c.beginPath();c.ellipse(V.cx,V.by+V.Rh*.05,V.Rw*1.09,V.Rh*.17,0,0,7);c.fill()}
 function shadow(c,x,y,rx,ry){c.fillStyle='rgba(40,40,80,.22)';c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
 // Köhlerhütte aus Stangen, Holzstapel, Wasserfass
 function hut(c,x,y,s){const sn=SNO();shadow(c,x,y,s*.62,s*.12);c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=2.2;for(const k of[-.1,.02,.12])ln(c,[x+k*s,y-s*1.12],[x-k*s*.6,y-s*.8],OUT,s*.05);pf(c,[[x-s*.55,y],[x-s*.05,y-s],[x+s*.05,y-s],[x+s*.55,y]],'#7c6244');c.strokeStyle='rgba(43,24,16,.5)';c.lineWidth=1.8;for(let i=-3;i<4;i++){c.beginPath();c.moveTo(x+i*s*.15,y);c.lineTo(x+i*s*.013,y-s*.97);c.stroke()}
  if(sn)pf(c,[[x-s*.36,y-s*.38],[x-s*.05,y-s*1.02],[x+s*.05,y-s*1.02],[x+s*.36,y-s*.38],[x+s*.16,y-s*.46],[x,y-s*.37],[x-s*.18,y-s*.47]],'#f6f9fe');pf(c,[[x-s*.15,y],[x,y-s*.46],[x+s*.17,y]],'#33263a')}
 function logs(c,x,y,r,n){shadow(c,x,y,r*n*1.05,r*.6);for(let j=0;j<n;j++)for(let i=0;i<n-j;i++){const X=x+(i-(n-j-1)/2)*r*2,Y=y-r-j*r*1.74;el(c,X,Y,r,r,'#dcb074');c.strokeStyle='#a87440';c.lineWidth=1.3;c.beginPath();c.arc(X,Y,r*.52,0,7);c.stroke()}if(SNO())el(c,x,y-r*(1.95+(n-1)*1.74),r*.8,r*.3,'#f6f9fe')}
 function barrel(c,x,y,s,t){shadow(c,x,y,s*.62,s*.18);c.beginPath();c.moveTo(x-s*.42,y-s);c.quadraticCurveTo(x-s*.58,y-s*.5,x-s*.42,y);c.quadraticCurveTo(x,y+s*.16,x+s*.42,y);c.quadraticCurveTo(x+s*.58,y-s*.5,x+s*.42,y-s);c.closePath();c.fillStyle='#9a6a42';c.fill();c.strokeStyle=OUT;c.lineWidth=2.2;c.stroke();c.strokeStyle='#5f5a68';c.lineWidth=s*.08;for(const k of[.78,.24]){c.beginPath();c.moveTo(x-s*.49,y-s*k);c.quadraticCurveTo(x,y-s*k+s*.15,x+s*.49,y-s*k);c.stroke()}el(c,x,y-s,s*.42,s*.14,'#6fb4dc');c.strokeStyle='#d8f0fb';c.lineWidth=1.5;c.beginPath();c.ellipse(x-s*.05,y-s,s*.2,s*.05,0,Math.sin(t)*.3,2.4);c.stroke()}
 // Köhler mit Schlapphut, je nach Arbeit mit Stange, Schaufel oder Eimer
 function man(c,x,y,h,f,tool,a){const u=h/10,sw=Math.sin(Math.min(1,a)*Math.PI);c.save();c.translate(x,y);shadow(c,0,0,u*2.5,u*.8);c.scale(f,1);c.lineWidth=2.2;c.strokeStyle=OUT;c.lineJoin='round';c.lineCap='round';c.rotate(sw*.1);
  for(const s of[-1,1]){c.beginPath();c.rect(s*u*.85-u*.65,-u*3,u*1.3,u*3);c.fillStyle='#4a3f4a';c.fill();c.stroke()}
  c.beginPath();c.moveTo(-u*1.4,-u*6.6);c.lineTo(u*1.4,-u*6.6);c.lineTo(u*1.9,-u*2.4);c.lineTo(-u*1.9,-u*2.4);c.closePath();c.fillStyle='#6d7f8e';c.fill();c.stroke();pf(c,[[-u*1,-u*5.6],[u*1.1,-u*5.6],[u*1.45,-u*2],[-u*1.3,-u*2]],'#5a4638');
  const lo=[u*(1.5+sw*.9),-u*(4.2+sw*.7)],hi=[u*(2.4+sw*1.3),-u*(5+sw*.8)];
  if(tool==='water'){const X=hi[0]+u*.3,Y=hi[1]+u*.4;c.save();c.translate(X,Y);c.rotate(sw*1.3);pf(c,[[-u*.9,-u*.7],[u*.9,-u*.7],[u*.7,u*1.1],[-u*.7,u*1.1]],'#a8784e');el(c,0,-u*.7,u*.9,u*.28,'#6fb4dc');c.restore()}
  else{const dx=hi[0]-lo[0],dy=hi[1]-lo[1],e=[hi[0]+dx*3.4,hi[1]+dy*3.4],b=[lo[0]-dx*2,lo[1]-dy*2];ln(c,b,e,OUT,u*.75);ln(c,b,e,'#c08a50',u*.4);if(tool==='shovel'){c.save();c.translate(...e);c.rotate(Math.atan2(dy,dx));pf(c,[[-u*.2,-u*.8],[u*1.5,-u*.7],[u*2,0],[u*1.5,u*.7],[-u*.2,u*.8]],'#aeb8c4');c.restore()}}
  for(const[A,B]of[[[-u*.9,-u*5.9],lo],[[u*1,-u*5.9],hi]]){ln(c,A,B,OUT,u*1.5);ln(c,A,B,'#61727f',u*1);c.lineWidth=2.2;const o=LW;LW=2;el(c,B[0],B[1],u*.55,u*.55,'#d8a684');LW=o}
  const o=LW;LW=2.2;el(c,0,-u*7.8,u*1.5,u*1.6,'#e3b48f');c.fillStyle='rgba(60,45,60,.3)';c.beginPath();c.ellipse(u*.8,-u*7.1,u*.5,u*.3,.4,0,7);c.fill();c.beginPath();c.moveTo(-u*1.5,-u*7.5);c.quadraticCurveTo(-u*1.4,-u*5.4,u*.3,-u*5.5);c.quadraticCurveTo(u*1.6,-u*5.8,u*1.5,-u*7.2);c.quadraticCurveTo(0,-u*6.6,-u*1.5,-u*7.5);c.fillStyle='#8b8790';c.fill();c.strokeStyle=OUT;c.stroke();
  c.beginPath();c.moveTo(-u*1.3,-u*8.6);c.quadraticCurveTo(-u*1.2,-u*10.6,0,-u*10.3);c.quadraticCurveTo(u*1.3,-u*10.6,u*1.3,-u*8.6);c.closePath();c.fillStyle='#4b3d34';c.fill();c.stroke();el(c,0,-u*8.6,u*2.4,u*.5,'#5a4a3e');LW=o;c.fillStyle=OUT;c.beginPath();c.arc(u*.35,-u*7.7,u*.2,0,7);c.arc(u*1.05,-u*7.7,u*.2,0,7);c.fill();c.restore()}

 // ---- Meiler ----
 function zpath(c,z,p=0){const n=10;c.beginPath();for(let i=0;i<=n;i++)c.lineTo(...P(z.u0-p+(z.u1-z.u0+2*p)*i/n,z.v0-p));for(let i=0;i<=n;i++)c.lineTo(...P(z.u1+p,z.v0-p+(z.v1-z.v0+2*p)*i/n));for(let i=n;i>=0;i--)c.lineTo(...P(z.u0-p+(z.u1-z.u0+2*p)*i/n,z.v1+p));for(let i=n;i>=0;i--)c.lineTo(...P(z.u0-p,z.v0-p+(z.v1-z.v0+2*p)*i/n));c.closePath()}
 function dome(c){c.beginPath();for(let i=0;i<=24;i++)c.lineTo(...P(-1,i/24));for(let i=24;i>=0;i--)c.lineTo(...P(1,i/24));for(let i=0;i<=20;i++)c.lineTo(...P(1-i/10,0));c.closePath()}
 function kiln(c,R,t){const n=mgNight(),dk=a=>mix(a,'#141428',n*.42),sn=SNO(),u=V.Rh;
  // Scheite, die unten herausschauen
  for(let i=0;i<=16;i++){const a=-1+i/8,p=P(a*.99,0);el(c,p[0],p[1]+u*.012,u*.045,u*.04,dk('#c99a62'))}
  dome(c);c.fillStyle=dk('#7a5638');c.fill();c.save();dome(c);c.clip();
  for(const z of R.Z){z.sh=(z.sh||0)+clamp((z.done?1:0)-(z.sh||0),-.02,.02);z.ls=(z.ls||0)+clamp((z.on?1:0)-(z.ls||0),-.03,.03);zpath(c,z,.012);c.fillStyle=dk(mix(mix(sn?'#8d9a8a':SEA===3?'#8f8648':'#7d9250','#8a6040',z.ls),'#4e444c',z.sh));c.fill()}
  // Grassoden (noch kalt) und Erdklumpen
  for(let i=0;i<150;i++){const U=(hsh(i,11)*2-1)*.98,W=hsh(i,12)*.97,z=R.Z.find(z=>U>=z.u0&&U<=z.u1&&W>=z.v0&&W<=z.v1);if(!z)continue;const p=P(U,W),s=u*(.018+hsh(i,13)*.022);if(z.ls<.5){c.strokeStyle=dk(sn?'#dfe8f0':SEA===3?'#6f6a30':'#567036');c.lineWidth=2;c.lineCap='round';c.beginPath();for(let k=-1;k<2;k++){c.moveTo(p[0]+k*s*.5,p[1]);c.lineTo(p[0]+k*s,p[1]-s*1.5)}c.stroke()}else{c.fillStyle=i%2?`rgba(35,18,20,${.2})`:`rgba(255,220,175,${.17-.08*z.sh})`;c.beginPath();c.ellipse(p[0],p[1],s*1.3,s*.75,0,0,7);c.fill()}}
  // Fugen zwischen den Stellen
  c.strokeStyle='rgba(38,20,22,.33)';c.lineWidth=Math.max(2,u*.014);c.setLineDash([u*.05,u*.035]);for(const v of[.32,.64]){c.beginPath();for(let i=0;i<=20;i++)c.lineTo(...P(-1+i/10,v));c.stroke()}for(const a of[-.36,.36]){c.beginPath();for(let i=0;i<=10;i++)c.lineTo(...P(a,.64*i/10));c.stroke()}c.setLineDash([]);
  // Glut unter der Erde als Warnung, feuchte Stelle nach dem Löschen
  for(const z of R.Z){if(!z.on)continue;const p=mid(z),r=u*.2,k=z.fire?1:clamp((z.h-.76)/.22,0,1);if(k>0){const g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],r*1.5);g.addColorStop(0,`rgba(255,120,30,${.75*k*(.8+.2*Math.sin(t*9+z.i))})`);g.addColorStop(1,'rgba(255,90,20,0)');zpath(c,z);c.fillStyle=g;c.fill();c.strokeStyle=`rgba(255,205,90,${k})`;c.lineWidth=u*.014;c.lineCap='round';c.beginPath();for(let i=0;i<4;i++){const a=i*1.57+z.i,l=r*(.35+.4*k);c.moveTo(p[0]+Math.cos(a)*r*.12,p[1]+Math.sin(a)*r*.1);c.lineTo(p[0]+Math.cos(a+.3)*l*.6,p[1]+Math.sin(a+.3)*l*.45);c.lineTo(p[0]+Math.cos(a-.1)*l,p[1]+Math.sin(a-.1)*l*.7)}c.stroke()}
   if(z.cov>0){c.fillStyle=`rgba(74,48,32,${Math.min(.5,z.cov*.4)})`;zpath(c,z,-.02);c.fill()}if(z.wet>0){c.fillStyle=`rgba(90,170,220,${z.wet*.6})`;zpath(c,z);c.fill()}}
  // Licht von links
  const g=c.createLinearGradient(V.cx-V.Rw,0,V.cx+V.Rw,0);g.addColorStop(0,'rgba(255,235,200,.13)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,30,.34)');c.fillStyle=g;c.fillRect(V.cx-V.Rw*1.1,V.by-u*1.1,V.Rw*2.2,u*1.4);c.restore();
  dome(c);c.strokeStyle=OUT;c.lineWidth=Math.max(2.6,u*.018);c.lineJoin='round';c.stroke();
  // Quandelschacht oben
  const q=P(0,.985);el(c,q[0],q[1],u*.09,u*.032,'#2b2028');c.fillStyle=`rgba(255,130,40,${.35+.15*Math.sin(t*3)})`;c.beginPath();c.ellipse(q[0],q[1]+1,u*.055,u*.016,0,0,7);c.fill();
  for(const z of R.Z)for(const h of z.H){h.a=Math.min(1,(h.a||0)+.12);const p=P(h.u,h.v),r=u*.042*h.a,hot=z.h>TUNE.HI;if(h.crack){c.save();c.translate(...p);c.rotate(h.r);const L=u*.12*h.a;const K=()=>{c.beginPath();c.moveTo(-L,-L*.1);c.lineTo(-L*.4,-L*.3);c.lineTo(0,-L*.08);c.lineTo(L*.5,-L*.3);c.lineTo(L,0);c.lineTo(L*.4,L*.2);c.lineTo(0,L*.32);c.lineTo(-L*.5,L*.12);c.closePath()};K();c.fillStyle='#ff9a3c';c.fill();c.strokeStyle=OUT;c.lineWidth=3;c.stroke();c.restore()}
   else{el(c,p[0],p[1]+r*.25,r*1.5,r*1.1,dk('#a87a52'));el(c,p[0],p[1],r,r*.8,hot?'#ff8a30':'#2a1c22')}}
  for(const z of R.Z)if(z.fire)flame(c,z,t)}
 function flame(c,z,t){const p=mid(z),k=.55+.18*z.fire,s=V.Rh*.36*k;for(let i=-1;i<2;i++)for(const[f,col]of[[1,'#e8502a'],[.66,'#ff9a2e'],[.36,'#ffe07a']]){const x=p[0]+i*s*.36,h=s*f*(i?.72:1.05)*(1+.14*Math.sin(t*13+i*2+z.i)),w=s*.27*f,b=p[1]+s*.2;c.beginPath();c.moveTo(x-w,b);c.quadraticCurveTo(x-w*1.2,b-h*.5,x+Math.sin(t*9+i)*w*.5,b-h);c.quadraticCurveTo(x+w*1.3,b-h*.45,x+w,b);c.quadraticCurveTo(x,b+w*.5,x-w,b);c.closePath();c.fillStyle=col;c.fill();if(f===1){c.strokeStyle=OUT;c.lineWidth=2.4;c.stroke()}}}
 // Rauch: weiß = dicke Wolken, blau = dünne schnelle Fahnen, gut = kaum etwas
 function emit(R,dt){const u=V.Rh;for(const z of R.Z){const st=state(z);if(st==='off'||st==='done')continue;const rate={cold:6.5,hot:0,good:2.2,fire:9}[st];z.em+=dt*rate;while(z.em>1){z.em--;const h=z.H.length&&Math.random()<.8?z.H[Math.floor(Math.random()*z.H.length)]:null,m=mid(z),p=h?P(h.u,h.v):[m[0]+fr(-.13,.13)*u,m[1]+fr(-.05,.07)*u];
    const o={cold:{r:.05,gr:.065,vy:.32,l:1.25,k:0},hot:{r:.017,gr:.018,vy:.75,l:.95,k:1},good:{r:.017,gr:.03,vy:.3,l:.9,k:2},fire:{r:.035,gr:.07,vy:.6,l:1,k:3}}[st];if(R.P.length<190)R.P.push({x:p[0],y:p[1],r:o.r*u*fr(.8,1.25),gr:o.gr*u,vy:-o.vy*u*fr(.85,1.15),l:o.l,L:o.l,k:o.k,s:fr(0,6)})}}}
 // Blauer Rauch (7.05, Finn: sah aus wie blaue Flammen): schmale Säule aus runden Schwaden, unten eng, oben breit und durchsichtig, zieht mit dem Wind
 function wisps(c,R,dt,t){const u=V.Rh,N=11;for(const z of R.Z){z.bl=clamp((z.bl||0)+(state(z)==='hot'?dt*3:-dt*2.5),0,1);if(z.bl<=0)continue;const m=mid(z),S=z.H.length?z.H.map(h=>P(h.u,h.v)):[m];
   for(const s of S){const Q=[];for(let i=0;i<N;i++){const e=(t*.42+i/N)%1,k=hsh(i,z.i+31)-.5;Q.push([s[0]+(Math.sin(e*7-t*1.6+z.i)*.035+k*.11)*u*e+R.gust.dir*R.gust.w*u*.3*e*e,s[1]-u*(.02+.52*e),u*(.022+.066*e**.8)*(.85+.4*hsh(i,z.i+37)),z.bl*Math.min(1,e*9)*Math.min(1,(1-e)*1.9),e])}Q.sort((a,b)=>b[4]-a[4]);
    for(const q of Q){c.globalAlpha=q[3]*.85;c.fillStyle='#475c84';c.beginPath();c.arc(q[0],q[1],q[2]+1.5,0,7);c.fill()}
    for(const q of Q){c.globalAlpha=q[3]*.9;c.fillStyle=mix('#6488c4','#b4c4de',q[4]);c.beginPath();c.arc(q[0],q[1],q[2],0,7);c.fill();if(q[4]>.25){c.globalAlpha=q[3]*.3;c.fillStyle='#dfe8f5';c.beginPath();c.arc(q[0]-q[2]*.2,q[1]-q[2]*.25,q[2]*.6,0,7);c.fill()}}}}c.globalAlpha=1}
 function smoke(c,R,dt,t){const w=R.gust.dir*R.gust.w*V.Rh*.42;for(const p of R.P){p.l-=dt;p.r+=p.gr*dt;p.y+=p.vy*dt;p.x+=(w*(1-p.l/p.L)+Math.sin(t*(p.k===1?9:3)+p.s)*V.Rh*(p.k===1?.09:.05))*dt}R.P=R.P.filter(p=>p.l>0);
  const S=[['#ffffff','#7d86a0'],['#2f74e6','#173a86'],['#b8afa8',null],['#4a4048',null]];for(const pass of[0,1])for(const p of R.P){const s=S[p.k],a=Math.min(1,p.l/p.L*2)*(p.k===2?.55:p.k===3?.6:.95);if(!pass&&!s[1])continue;c.globalAlpha=a;c.fillStyle=pass?s[0]:s[1];c.beginPath();c.arc(p.x,p.y,p.r+(pass?0:p.k?1.2:1.8),0,7);c.fill()}c.globalAlpha=1}
 // Ergebnis: Decke ab, darunter Kohle, Asche und unverkohltes Holz
 function heap(c,R,e){const n=mgNight(),dk=a=>mix(a,'#141428',n*.3),u=V.Rh;V.Rh=u*(1-.2*e);c.save();dome(c);c.fillStyle='#2a242e';c.fill();c.strokeStyle=OUT;c.lineWidth=3;c.stroke();c.lineJoin='round';
  for(let i=0;i<230;i++){const v=.99-Math.floor(i/16)/14.5,U=((i%16)+.5+(hsh(i,21)-.5)*.7)/8-1;if(v<0)break;const z=R.Z.find(z=>U>=z.u0&&U<=z.u1&&v>=z.v0&&v<=z.v1);if(!z)continue;const p=P(U*.96,v),x=hsh(i,22),s=u*(.05+hsh(i,23)*.022)*(.6+.4*hw(v)),b=Math.min(1-z.g,z.b);c.save();c.translate(...p);c.rotate(hsh(i,24)*3);
   if(x<z.g){pf(c,[[-s,-s*.5],[-s*.1,-s*.8],[s,-s*.4],[s*.8,s*.55],[-s*.6,s*.7]],dk(i%3?'#3d3742':'#4b4452'));c.strokeStyle='rgba(190,190,220,.55)';c.lineWidth=1.5;c.beginPath();c.moveTo(-s*.6,-s*.3);c.lineTo(s*.3,-s*.45);c.stroke()}
   else if(x<z.g+b)el(c,0,0,s*1.05,s*.7,dk(i%2?'#d5d0cf':'#b9b3b4'));else{pf(c,[[-s*1.3,-s*.4],[s*1.3,-s*.4],[s*1.3,s*.4],[-s*1.3,s*.4]],dk('#a87245'));el(c,s*1.3,0,s*.2,s*.4,dk('#e3bd85'))}c.restore()}
  c.restore();V.Rh=u}
 function sacks(c,R,e){const n=Math.round(mean(R)*7),s=V.q?V.Rh*.22:V.W*.095;for(let i=0;i<n;i++){const k=clamp(e*n*1.2-i,0,1);if(k<=0)continue;const y=V.by+V.Rh*(V.q?.12:.36)+(i%2)*s*(V.q?.18:.5),x=V.cx+(V.q?0:V.W*.03)+(i-(n-1)/2)*s*(V.q?1.25:.95);c.save();c.translate(x,y);c.scale(k,k);shadow(c,0,0,s*.55,s*.14);c.beginPath();c.moveTo(-s*.18,-s*.95);c.quadraticCurveTo(-s*.62,-s*.6,-s*.45,0);c.quadraticCurveTo(0,s*.12,s*.45,0);c.quadraticCurveTo(s*.62,-s*.6,s*.18,-s*.95);c.closePath();c.fillStyle='#b99a6c';c.fill();c.strokeStyle=OUT;c.lineWidth=2.2;c.stroke();pf(c,[[-s*.24,-s*1.2],[s*.24,-s*1.2],[s*.15,-s*.92],[-s*.15,-s*.92]],'#b99a6c');ln(c,[-s*.18,-s*.93],[s*.18,-s*.93],'#7a4a2c',3);el(c,0,-s*.42,s*.17,s*.13,'#2b2430',false);c.restore()}}
 function text(c,s,x,y,px,col){c.font=`600 ${px}px Fredoka,sans-serif`;c.textAlign='center';c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=px*.28;c.strokeText(s,x,y);c.fillStyle=col||'#fff';c.fillText(s,x,y);c.textAlign='left'}
 const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
 function windBox(c,G,t){const w=G.w,d=G.dir,x=V.W-94,y=V.q?10:76,W=84,H=78;c.save();rr(c,x,y,W,H,14);c.fillStyle=w>.6?'#ffe2a0':'#fff8ec';c.fill();c.strokeStyle=OUT;c.lineWidth=2.5;c.stroke();c.fillStyle=OUT;c.font='600 14px Fredoka,sans-serif';c.textAlign='center';c.fillText(w>.6?mgL('Böe!','Gust!'):mgL('Wind','Wind'),x+W/2,y+18);
  c.translate(d>0?x+17:x+W-17,y+25);c.scale(d,1);c.lineCap='round';c.lineWidth=3.5;c.beginPath();c.moveTo(0,0);c.lineTo(0,43);c.stroke();const a=(1-Math.min(1,w*1.15))*1.25,N=6,Q=i=>[Math.cos(a)*i*8.5+1,8+Math.sin(a)*i*6.5+Math.sin(t*(5+w*7)-i*1.1)*i*.7],r=i=>8-i*.75;c.beginPath();for(let i=0;i<=N;i++){const p=Q(i);c.lineTo(p[0]+Math.sin(a)*r(i),p[1]-Math.cos(a)*r(i))}for(let i=N;i>=0;i--){const p=Q(i);c.lineTo(p[0]-Math.sin(a)*r(i),p[1]+Math.cos(a)*r(i))}c.closePath();c.fillStyle='#d9473e';c.fill();c.lineWidth=2;c.stroke();c.restore();
  if(w>.35){c.save();c.lineCap='round';for(let i=0;i<5;i++){const k=(t*.55+hsh(i,81))%1,X=V.cx+d*(k*2.6-1.6)*V.Rw,Y=V.by-V.Rh*(.12+i*.19);c.globalAlpha=Math.sin(k*Math.PI)*w*.8;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(X-d*V.Rw*.22,Y);c.quadraticCurveTo(X,Y-9,X+d*V.Rw*.18,Y);c.stroke()}c.restore()}}
 function drift(c,R){const wx=weather(gNow()),rn=wx.rain>.05,sn=wx.snow>.05,w=R.gust.dir*R.gust.w,n=sn?60:rn?60:10;for(let i=0;i<n;i++){const sp=.6+hsh(i,7)*.7,x=((hsh(i,3)*1.2+R.wx*sp)%1.2+1.2)%1.2*V.W-V.W*.1,y=((hsh(i,4)+R.tw*(rn?1.1:sn?.13:.05)*sp)%1)*V.H;
   if(rn){c.strokeStyle='rgba(235,245,255,.7)';c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.lineTo(x+w*7,y+9);c.stroke()}else if(sn){c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,y,1.3+hsh(i,8)*1.3,0,7);c.fill()}
   else if(SEA===3||SEA===1){c.save();c.translate(x,y);c.rotate(R.tw*2*sp+i);c.fillStyle=SEA===1?'#fbe3ea':'#d9792a';c.beginPath();c.ellipse(0,0,4.5,2.2,0,0,7);c.fill();c.restore()}}}
 // Werkzeug an der Stelle, wo der Finger ist
 function tools(c,R,dt){const u=V.Rh;for(const a of R.fx){a.t+=dt;const k=a.t/a.d;if(a.k==='pole'){const e=k<.35?k/.35:1-(k-.35)/.65,s=a.x<V.cx?-1:1,d=u*(.34-.34*e),x=a.x+s*d*.75,y=a.y+d*.65;c.globalAlpha=Math.min(1,(1-k)*3);ln(c,[x,y],[x+s*u*.62,y+u*.54],OUT,u*.055);ln(c,[x,y],[x+s*u*.62,y+u*.54],'#c08a50',u*.032);c.globalAlpha=1}
    else if(a.k==='water'){for(let i=0;i<12;i++){const g=hsh(i,a.s)*6.28,r=u*(.05+.24*k)*(.5+hsh(i,a.s+1)*.6);el(c,a.x+Math.cos(g)*r,a.y+Math.sin(g)*r*.7+u*.2*k*k,u*.026*(1-k)+1,u*.034*(1-k)+1,'#7cc4ea')}}
    else if(a.k==='dirt'){c.globalAlpha=1-k;for(let i=0;i<4;i++)el(c,a.x+(hsh(i,a.s)-.5)*u*.17,a.y+(hsh(i,a.s+2)-.5)*u*.1+u*.05*k,u*.026,u*.02,i%2?'#6b4630':'#8a6040',false);c.globalAlpha=1}
    else text(c,a.s,a.x,a.y-u*.16*k,V.q?17:19,a.c)}R.fx=R.fx.filter(a=>a.t<a.d);
  const p=R.ptr;if(p&&p.wipe){const a=Math.atan2(p.dy||0,p.dx||1);c.save();c.translate(p.x,p.y);c.rotate(a+.5);const s=u*.12;ln(c,[-s*.8,0],[-s*4.6,0],OUT,s*.42);ln(c,[-s*.8,0],[-s*4.6,0],'#c08a50',s*.24);pf(c,[[-s*.9,-s*.75],[s*.6,-s*.68],[s,0],[s*.6,s*.68],[-s*.9,s*.75]],'#aeb8c4');const k=clamp(p.load/(V.Rw*1.35),0,1);if(k>.03)el(c,0,0,s*.72*k**.5,s*.52*k**.5,'#7a5236');c.restore()}}
 const say=(R,x,y,s,c)=>R.fx.push({k:'txt',x,y,s,c,t:0,d:1.1});

 function finish(R){const f=pay(R),n=R.Z.filter(z=>z.g>=.8).length;mgEnd(f>=.95?mgL('Kohle wie vom Meister','Master-grade charcoal'):f>=.75?mgL('Gute Kohle','Good charcoal'):f>=.5?mgL('Brauchbare Kohle','Usable charcoal'):mgL('Viel Asche, wenig Kohle','Mostly ash, little charcoal'),f,mgL(`${n} von 7 Stellen gut verkohlt`,`${n} of 7 spots charred well`))}
 const MEILER={low:1,hintTop:()=>10,
  new(R){fresh(R);Object.assign(R,{ph:'go',P:[],fx:[],ptr:null,tw:fr(0,20),wx:0,sink:0,hold:0,tool:'pole',act:9});view(300,500,0)},
  hud(R){const s=Math.max(0,Math.ceil(R.left));return mgL('Kohle ','Charcoal ')+Math.round(mean(R)*100)+' % · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},
  frame(R,c,dt,t,W,H){const run=$('mgI').hidden;R.tw+=dt;R.wx+=R.gust.dir*R.gust.w*dt*.3;R.act+=dt;const dn=R.Z.filter(z=>z.done).length/7;R.sink+=clamp(dn-R.sink,-dt*.3,dt*.3);view(W,H,R.sink);
   if(R.ph==='go'&&dt>0&&run){if(step(R,dt)){R.ph='open';R.hold=0;R.ptr=null;R.fx=[];mgHint(R.left<=0?mgL('Der Morgen ist da. Der Meiler wird geöffnet.','Morning has come. The kiln is opened.'):mgL('Alles gar! Der Meiler wird geöffnet.','All done! The kiln is opened.'),2.4)}
    for(const[k,z]of R.ev){if(k==='done'){const p=mid(z);say(R,p[0],p[1],z.g>.8?mgL('Gar!','Done!'):mgL('Verbrannt','Burnt'),z.g>.8?'#a8f0a0':'#ffb09a')}else if(k==='fire'){mgTip('mh_f',mgL('Flammen! Tipp schnell dreimal darauf.','Flames! Tap them three times, quickly.'),3)}else if(k==='crack')mgTip('mh_c',mgL('Die Decke ist gerissen. Wisch Erde über den Riss.','The cover has cracked. Wipe earth over it.'),3);else if(k==='row')mgTip('mh_r'+z,z===1?mgL('Die Glut wandert nach unten.','The embers move down.'):mgL('Die Glut ist unten. Achte auf die Böen.','The embers reach the bottom. Watch the gusts.'),2.6)}R.ev.length=0;
    if(R.Z.some(z=>state(z)==='cold'))mgTip('mh_a',mgL('Weißer Rauch: antippen, das gibt Luft.','White smoke: tap it to let in air.'),4);
    if(R.Z.some(z=>state(z)==='hot'))mgTip('mh_b',mgL('Blauer Rauch: zu heiß! Wisch Erde über das Loch.','Blue smoke: too hot! Wipe earth over the hole.'),4)}
   c.save();c.beginPath();c.rect(0,0,W,H);c.clip();scene(c,t);const L=V.L,q=V.q;
   hut(c,q?W*.17:W*.2,V.hz+L*(q?.3:.2),L*(q?.42:.36));logs(c,q?W*.86:W*.84,V.hz+L*(q?.42:.2),L*.055,4);
   if(R.ph==='go'){kiln(c,R,t);emit(R,dt);smoke(c,R,dt,t);wisps(c,R,dt,t)}else{R.hold+=dt;const e=clamp(R.hold/.9,0,1);heap(c,R,e);if(e<1){c.save();c.globalAlpha=1-e;c.translate(0,V.Rh*.25*e*e);kiln(c,R,t);c.restore()}smoke(c,R,dt,t);sacks(c,R,clamp((R.hold-.8)/1.1,0,1));if(R.hold>2.5&&!R.done)finish(R)}
   barrel(c,q?V.cx+V.Rw*1.3:W*.87,q?H*.93:Math.min(H-24,V.by+V.Rh*.16+L*.5),L*(q?.2:.2),t);man(c,q?V.cx-V.Rw*1.36:W*.14,q?H*.95:Math.min(H-14,V.by+V.Rh*.16+L*.56),L*(q?.5:.5),1,R.tool,R.act/.4);
   drift(c,R);const n=mgNight();if(n>.02){c.fillStyle=`rgba(12,10,32,${.16*n})`;c.fillRect(0,0,W,H)}if(R.ph==='go')windBox(c,R.gust,t);tools(c,R,dt);c.restore()},
  down(R,x,y){if(R.ph!=='go')return false;const a=zoneAt(R,x,y);if(a&&a.z&&a.z.fire){this.water(R,a.z,x,y);return true}R.ptr={x,y,x0:x,y0:y,wipe:0,load:V.Rw*1.35,sw:{}};return true},
  water(R,z,x,y){const r=stab(R,z);R.tool='water';R.act=0;R.fx.push({k:'water',x,y,t:0,d:.45,s:Math.floor(fr(1,90))});if(r==='out')say(R,...mid(z),mgL('Gelöscht!','Put out!'),'#a8e0ff')},
  move(R,x,y){const p=R.ptr;if(!p||R.ph!=='go')return;if(!p.wipe){if(Math.hypot(x-p.x0,y-p.y0)<16)return;p.wipe=1;R.tool='shovel'}
   const dx=x-p.x,dy=y-p.y,l=Math.hypot(dx,dy);if(l<1)return;const n=Math.ceil(l/8);R.act=.2;for(let i=1;i<=n&&p.load>0;i++){const X=p.x+dx*i/n,Y=p.y+dy*i/n,a=zoneAt(R,X,Y);if(!a||!a.z)continue;p.load-=l/n;const near=h=>{const q=P(h.u,h.v);return Math.hypot(q[0]-X,q[1]-Y)<Math.max(26,V.Rh*(h.crack?.19:.17))};for(const z of R.Z)if(!z.fire)cover(R,z,near);
    p.sw[a.z.i]=(p.sw[a.z.i]||0)+l/n;if(p.sw[a.z.i]>V.Rh*.22&&a.z.on&&!a.z.fire){a.z.cov=1.4;p.sw[a.z.i]=-99}if(R.fx.length<40&&Math.random()<.5)R.fx.push({k:'dirt',x:X,y:Y,t:0,d:.5,s:Math.floor(fr(1,99))})}
   p.dx=p.dx?p.dx*.6+dx*.4:dx;p.dy=p.dy?p.dy*.6+dy*.4:dy;p.x=x;p.y=y},
  up(R){const p=R.ptr;R.ptr=null;if(!p||p.wipe||R.ph!=='go')return;const a=zoneAt(R,p.x0,p.y0);if(!a||!a.z)return;if(a.z.fire){this.water(R,a.z,p.x0,p.y0);return}const r=stab(R,a.z,a.u,a.v);R.tool='pole';R.act=0;if(r==='off'){say(R,p.x0,p.y0-14,mgL('Noch keine Glut','No embers yet'));return}if(r==='full'){say(R,p.x0,p.y0-14,mgL('Genug Löcher','Enough holes'));return}R.fx.push({k:'pole',x:p.x0,y:p.y0,t:0,d:.4});if(a.z.done)say(R,p.x0,p.y0-14,mgL('Die Kohle ist schon gar!','This coal is already done!'),'#ffb09a')}};
 MINIG.koehler={n:['Meiler hüten','Tending the kiln'],g:MEILER,steps:[['Weißer Rauch: Dem Holz fehlt Luft. Tipp auf die Stelle und stich ein Loch.','Blauer Rauch: Es wird zu heiß. Wisch Erde über das Loch.','Kaum Rauch: Genau richtig, hier wird Holz zu Kohle.','Flammen: schnell dreimal darauf tippen, das löscht.','Die Glut wandert von oben nach unten. Böen heizen die Seite auf, von der sie kommen.'],
  ['White smoke: the wood lacks air. Tap the spot to poke a hole.','Blue smoke: it is getting too hot. Wipe earth over the hole.','Hardly any smoke: just right, wood is turning into charcoal.','Flames: tap them three times, quickly, to put them out.','The embers move from top to bottom. Gusts heat up the side they come from.']],
  how:['Weißer Rauch: Loch stechen. Blauer Rauch: Erde darüberwischen. Flammen: löschen.','White smoke: poke a hole. Blue smoke: wipe earth over it. Flames: put them out.']};
 MEILER._t={TUNE,fresh,step,stab,splash,cover,state,mean,pay,windward,mid,P,view:()=>V};
})();
