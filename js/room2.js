function drawBeds(c,R,u,b,t,add,sleepers){const out=[];let x=BEDX,row=0;const multi=typeof aptCaps==='function'&&aptCaps(b).length>1,want=RV==='oben'?1:0;
 for(const bd of b.beds||[]){if(multi){const o=S.p.find(p=>p.id===bd.o[0]);if(o&&(o.apt||0)!==want)continue}const wdt=bd.o.length>1?1.75:.95;let y0,x0;if(bd.p){x0=clamp(bd.p[0],Math.min(BEDX,.35),RX-wdt-.05);y0=clamp(bd.p[1],.1,RY-1.95)}else{if(x+wdt>RX-.05){x=BEDX;row++}if(row>2)break;y0=[.15,2.25,4.35][row];x0=x;x+=wdt+.2}const x1=x0+wdt,y1=y0+1.85;
  const sl=sleepers.filter(p=>bd.o.includes(p.id));sl.forEach(p=>out.push(p.id));const own=bd.o.map(id=>S.p.find(p=>p.id===id)).filter(Boolean);
  const hp=R((x0+x1)/2,y1-.3,.6);BHIT.push({bd,x:hp[0],y:hp[1],sleep:sl.length>0,wdt,x0,y0});
  add(x1+y1-.5,()=>{const B=(a0,b0,a1,b1,z0,z1,tp,l,r)=>box(c,R,a0,b0,a1,b1,z0,z1,tp,l,r),L=UPREV&&UPREV.bd===bd?UPREV.v:bd.lvl,wood=['#c9a46a','#9a6a40','#7a4b2e','#5a3424'][L];
   if(L===0){B(x0,y0,x1,y1,0,.18,'#e3c98a','#d9bc78','#c4a660');for(let k=1;k<6;k++)ln(c,R(x0,y0+k*.3,.18),R(x1,y0+k*.3,.18),'rgba(120,90,30,.35)',LW*.5)}
   else{B(x0,y0,x1,y1,0,.45,null,wood,mix(wood,'#000000',.25));B(x0,y0,x1,y0+.12,0,L>=2?1.25:.95,wood,wood,mix(wood,'#000000',.25));B(x0+.05,y0+.12,x1-.05,y1-.05,.45,.62,'#f6f2ea','#eee8dc','#d8d0c0')}
   const z=L?.62:.18;for(const[k,p]of own.entries()){const px=x0+(wdt/own.length)*(k+.5);el(c,...R(px,y0+(L?.42:.35),z+.08),u*.22,u*.1,'#fbfdff')}
   for(const[k,p]of own.entries()){const px0=x0+(wdt/own.length)*k+.05,px1=px0+wdt/own.length-.1,col=p?p.look.c:'#8fb6dd',asleep=sl.includes(p);
    if(asleep){const hd=R(px0+(px1-px0)/2,y0+.38,z+.18);el(c,hd[0],hd[1],u*.13,u*.12,'#f2c9a5');c.beginPath();c.ellipse(hd[0],hd[1]-u*.05,u*.14,u*.08,0,Math.PI,0);c.fillStyle=p.kid?p.look.h:p.look.r;c.fill();if(p.sick){c.fillStyle='#f6f8fb';c.strokeStyle='#9aa6b8';c.lineWidth=LW*.5;c.beginPath();c.ellipse(hd[0],hd[1]-u*.07,u*.12,u*.045,-.15,0,Math.PI*2);c.fill();c.stroke()}}
    B(px0,y0+(asleep?.55:.7),px1,y1-.08,z,z+(L>=2?.2:.1),L>=2?mix(col,'#ffffff',.55):col,mix(col,'#ffffff',L>=2?.45:0),mix(col,'#000000',.2))}
   if(L===3){for(const[a,b2]of[[x0,y1],[x1,y1],[x1,y0],[x0,y0]])ln(c,R(a,b2,0),R(a,b2,2.3),wood,LW*2.2);pf(c,[R(x0,y0,2.3),R(x1,y0,2.3),R(x1,y1,2.3),R(x0,y1,2.3)],'#8a2f4a');pf(c,[R(x0,y1,2.3),R(x1,y1,2.3),R(x1,y1,1.9),R(x0,y1,1.9)],'#9a3f5a')}
   if(own.length&&!sl.length){c.font=`500 ${u*.26}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.85)';const lp=R((x0+x1)/2,y1+.15,0);c.fillText(own.map(p=>p.first).join(' & '),lp[0],lp[1]+u*.3);c.textAlign='left'}})}
 return out}
// Strohballen wie im Minispiel (Halme, zwei Schnüre), aber im Stil des Spiels: flache, gedeckte Flächen mit Umriss (pf); sichtbar: Deckel, Seite y1, Seite x1
function isoBale(c,P,u,x0,y0,x1,y1,z0,z1,sd){const rnd=k=>{const v=Math.sin(sd*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
 const fl=[P(x0,y1,z0),P(x1,y1,z0),P(x1,y1,z1),P(x0,y1,z1)],fr=[P(x1,y1,z0),P(x1,y0,z0),P(x1,y0,z1),P(x1,y1,z1)],tp=[P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)];
 const face=(pts,col,dir,k0)=>{pf(c,pts,col,false);c.save();c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.clip();c.lineWidth=Math.max(1,u*.03);c.lineCap='round';
  for(let k=0;k<16;k++){const a=rnd(k+k0),b=rnd(k+k0+40),A=[pts[0][0]+(pts[1][0]-pts[0][0])*a+(pts[3][0]-pts[0][0])*b,pts[0][1]+(pts[1][1]-pts[0][1])*a+(pts[3][1]-pts[0][1])*b];c.strokeStyle=rnd(k+k0+80)>.65?'rgba(255,240,190,.28)':'rgba(110,75,25,.32)';c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(A[0]+dir[0]*u*.13,A[1]+dir[1]*u*.13);c.stroke()}c.restore()};
 if(z0<.01){c.fillStyle='rgba(0,0,0,.16)';const s0=P(x0,y1+.05,0),s1=P(x1+.05,y1+.05,0),s2=P(x1+.05,y0,0);c.beginPath();c.moveTo(s0[0],s0[1]);c.lineTo(s1[0],s1[1]);c.lineTo(s2[0],s2[1]);c.closePath();c.fill()}
 face(fl,'#cfae62',[1,.25],0);face(fr,'#b08c48',[-.6,.3],20);face(tp,'#dcc27e',[1,.5],10);
 c.strokeStyle='#6e4a26';c.lineWidth=Math.max(1.2,u*.05);c.lineCap='round';for(const f of[.26,.74]){const x=x0+(x1-x0)*f,a=P(x,y0,z1),b=P(x,y1,z1),g=P(x,y1,z0);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(g[0],g[1]);c.stroke()}
 for(const q of[fl,fr,tp])pf(c,q,null)}
function workRoom(c,R,u,b,t,n,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);workExtras(c,R,u,b,t,add,L);
 // 5.88 (Finn: Licht hängt komisch): Laterne an einem Wandhalter an der linken Wand, nicht frei unter der unsichtbaren Decke
 const lamp=(x,y)=>{const wy=Math.max(.8,Math.min(RY-2.4,y)),a=R(0,wy,2.35),e=R(.42,wy,2.35),p=R(.42,wy,2.05);add(.3,()=>{ln(c,a,e,OUT,LW*1.6);ln(c,e,p,OUT,LW);pf(c,[[p[0]-u*.14,p[1]],[p[0]+u*.14,p[1]],[p[0]+u*.1,p[1]+u*.3],[p[0]-u*.1,p[1]+u*.3]],'#ffe7a0');pf(c,[[p[0]-u*.2,p[1]],[p[0],p[1]-u*.15],[p[0]+u*.2,p[1]]],'#3a3040')});L.push([p[0],p[1]+u*.15,80,.9])};
 const barrelR=(x,y)=>add(x+y,()=>{const p=R(x,y,0);cyl(c,p[0],p[1],u*.28,u*.65,'#9a6a40','#7a4b2e');ln(c,[p[0]-u*.28,p[1]-u*.2],[p[0]+u*.28,p[1]-u*.2],OUT,LW*.6);ln(c,[p[0]-u*.28,p[1]-u*.45],[p[0]+u*.28,p[1]-u*.45],OUT,LW*.6)});
 const sackR=(x,y,col)=>add(x+y,()=>{const p=R(x,y,0);c.beginPath();c.moveTo(p[0]-u*.3,p[1]);c.quadraticCurveTo(p[0]-u*.38,p[1]-u*.5,p[0]-u*.1,p[1]-u*.65);c.lineTo(p[0]+u*.1,p[1]-u*.65);c.quadraticCurveTo(p[0]+u*.38,p[1]-u*.5,p[0]+u*.3,p[1]);c.closePath();c.fillStyle=col||'#d8c49a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()});
 const lampR=x=>{const a=R(x,0,2.35),e=R(x,.42,2.35),p=R(x,.42,2.05);add(x-.1,()=>{ln(c,a,e,OUT,LW*1.6);ln(c,e,p,OUT,LW);pf(c,[[p[0]-u*.14,p[1]],[p[0]+u*.14,p[1]],[p[0]+u*.1,p[1]+u*.3],[p[0]-u*.1,p[1]+u*.3]],'#ffe7a0');pf(c,[[p[0]-u*.2,p[1]],[p[0],p[1]-u*.15],[p[0]+u*.2,p[1]]],'#3a3040')});L.push([p[0],p[1]+u*.15,80,.9])};
 const shelf=(x0,x1,items)=>add(x0,()=>{B(x0,.1,x1,.55,0,2.5,mix('#8a5a36','#ffffff',.14),'#8a5a36','#6a4126');for(let z=.5;z<2.5;z+=.65){pf(c,[R(x0,.55,z),R(x1,.55,z),R(x1,.55,z+.06),R(x0,.55,z+.06)],'#5a3424');const k=Math.floor((x1-x0)/.32);for(let i=0;i<k;i++){const q=R(x0+.18+i*.32,.42,z+.06);items(q,i,z)}}});
 const table=(x0,y0,x1,y1,h,col,top)=>add((x0+x1)/2+y1,()=>{for(const[a,bb]of[[x0+.06,y1-.06],[x1-.06,y1-.06],[x1-.06,y0+.06]])ln(c,R(a,bb,0),R(a,bb,h),OUT,LW*1.8);B(x0,y0,x1,y1,h,h+.12,top||col,col,mix(col,'#000000',.25))});
 const jar=(q,col)=>{pf(c,[[q[0]-u*.09,q[1]],[q[0]+u*.09,q[1]],[q[0]+u*.09,q[1]-u*.28],[q[0]-u*.09,q[1]-u*.28]],col);el(c,q[0],q[1]-u*.3,u*.07,u*.03,'#fbfdff',false)};
 const fireAt=(x,y,z,r)=>{const f=R(x,y,z);c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(f[0]-u*r,f[1]);c.quadraticCurveTo(f[0],f[1]-u*(r*2.4+.1*Math.sin(t*9)),f[0]+u*r,f[1]);c.fill();c.fillStyle='#ffd56a';c.beginPath();c.moveTo(f[0]-u*r*.5,f[1]);c.quadraticCurveTo(f[0],f[1]-u*r*1.2,f[0]+u*r*.5,f[1]);c.fill();L.push([f[0],f[1]-u*.2,110,1,'#ff9a50'])};
 switch(b.type){
 case'arzt':add(1,()=>{B(.2,.1,1.6,.6,0,2.3,mix('#f4f6f4','#ffffff',.14),'#f4f6f4','#d6dedc');for(let z=.6;z<2.2;z+=.5){pf(c,[R(.2,.6,z),R(1.6,.6,z),R(1.6,.6,z+.05),R(.2,.6,z+.05)],'#9aa0ad');for(let i=0;i<4;i++){const q=R(.4+i*.32,.5,z+.05);jar(q,['#8fb6dd','#c4583a','#3e7a52','#e8c86a'][(i+z*3|0)%4])}}});table(3.2,1.2,5.2,2.1,.75,'#e8ecea','#fbfdff');add(4.6,()=>{B(3.3,1.3,5.1,2.0,.87,1.0,'#fbfdff','#eef2f0','#d6dedc');el(c,...R(3.6,1.6,1.1),u*.22,u*.1,'#fbfdff')});table(1,3.3,2.2,4.2,.8,'#8a5a36');add(5.5,()=>{const p=R(1.6,3.75,.95);el(c,p[0],p[1],u*.25,u*.12,'#2b2238');ln(c,p,[p[0]+u*.3,p[1]-u*.3],'#9aa0ad',LW*1.4)});add(6,()=>{const p=R(5,4.2,0);ln(c,p,[p[0],p[1]-u*1.2],OUT,LW*2);el(c,p[0],p[1]-u*1.25,u*.25,u*.08,'#c98f2b')});lamp(3,2.5);break;
 case'papiermuehle':add(2,()=>{for(const[x,y]of[[1.4,1.6],[3,1.6]]){const p=R(x,y,0);cyl(c,p[0],p[1],u*.6,u*.8,'#9a6a40','#7a4b2e');el(c,p[0],p[1]-u*.8,u*.52,u*.22,'#cfe3ea',false)}});add(4,()=>{ln(c,R(.2,3.6,2.2),R(5.6,3.6,2.2),OUT,LW);for(let i=0;i<7;i++){const q=R(.6+i*.7,3.6,2.2);pf(c,[q,[q[0]+u*.25,q[1]+u*.12],[q[0]+u*.25,q[1]+u*.7],[q[0],q[1]+u*.58]],'#fbfdff')}});table(3.8,1.1,5.2,2,.8,'#8a5a36');add(5.2,()=>{for(let i=0;i<5;i++)B(4,1.3,5,1.8,.92+i*.05,.96+i*.05,'#fbfdff','#f2ead8','#d8d0c0')});lamp(3,2.5);break;
 case'zeitung':add(2,()=>{B(1.6,1.2,3.4,2.3,0,1.1,'#3a3640','#4a4652','#2e2a34');B(1.9,1.4,3.1,2.1,1.1,1.6,'#5a5662','#4a4652','#2e2a34');const w=R(3.4,1.75,.9);c.save();c.translate(w[0],w[1]);c.rotate(t*.8);el(c,0,0,u*.4,u*.4,null);ln(c,[-u*.4,0],[u*.4,0],OUT,LW);ln(c,[0,-u*.4],[0,u*.4],OUT,LW);c.restore()});for(let i=0;i<4;i++)add(4.4+i*.1,()=>{B(4.2,3.4+i*.02,5.2,4.1,i*.12,i*.12+.11,'#fbfdff','#f2ead8','#d8d0c0')});shelf(3.5,5.85,(q,i)=>pf(c,[[q[0]-u*.12,q[1]],[q[0]+u*.12,q[1]],[q[0]+u*.12,q[1]-u*.2],[q[0]-u*.12,q[1]-u*.2]],'#6a4126'));table(.8,3.4,2.2,4.3,.85,'#8a5a36');add(5.2,()=>{for(let i=0;i<3;i++){const p=R(1.1+i*.4,3.8,.98);pf(c,[[p[0]-u*.15,p[1]],[p[0]+u*.15,p[1]-u*.08],[p[0]+u*.2,p[1]+u*.06],[p[0]-u*.1,p[1]+u*.14]],'#fbfdff')}});lamp(3,2.5);break;
 case'hof':add(1,()=>{const W=1.05,D=.62,H=.56;for(const[i,z]of[[0,0],[1,0],[2,0],[.5,1],[1.5,1],[1,2]])isoBale(c,R,u,.2+i*W,.25,.2+i*W+W-.04,.25+D,z*H,z*H+H,i*7+z*3+1);const f=R(1.6,1.35,0);c.strokeStyle='rgba(160,110,40,.55)';c.lineWidth=1.2;for(let k=0;k<14;k++){const a=k*2.399,r=u*(.25+.6*((k*.37)%1));const x=f[0]+Math.cos(a)*r*1.6,y=f[1]+Math.sin(a)*r*.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+u*.18*Math.cos(a*3),y+u*.07*Math.sin(a*3));c.stroke()}});add(8,()=>{cyl(c,...R(RX-.5,.6,0),u*.2,u*.5,'#c9ccd6','#9aa0ad');cyl(c,...R(RX-.5,1.2,0),u*.2,u*.5,'#c9ccd6','#9aa0ad')});lamp(3,2.5);break;
 case'schaefer':add(1,()=>{B(.2,.2,1.8,1,0,.8,'#e8c86a','#e3c066','#c9a44a')});if(!(b.animals||[]).length)for(const[x,y]of[[2.6,1.6],[3.8,1.4],[4.6,2.6],[3.2,2.8]])add(x+y,()=>{const p=R(x,y,0);c.save();c.translate(p[0],p[1]);c.scale(u/14,u/14);sheep(c,0,0,t,x);c.restore()});lamp(3,2.5);break;
 case'holzf':{// 6.27 (Finn): Holzfällerhütte: Stammholz-Stapel, zwei Hackklötze mit Scheiten, Fässer, Äxte an der Wand
  add(1.5,()=>{for(let r=0;r<3;r++)for(let i=0;i<4-r;i++){const y=.45+i*.22+r*.11,z=.13+r*.21;B(.2,y-.1,2,y+.1,z-.12,z+.08,'#9a6a40','#a87a4e','#7a4b2e');const e=R(2,y,z-.02);el(c,e[0],e[1],u*.11,u*.1,'#e0b57c');el(c,e[0],e[1],u*.05,u*.045,'#c49a6a',false)}});
  for(const[x,y]of[[2.6,2.95],[4.5,3.75]])add(x+y+.05,()=>{const p=R(x,y,0);cyl(c,p[0],p[1],u*.26,u*.32,'#a87a4e','#d6b08a');const q=R(x,y,.34);ln(c,[q[0]-u*.12,q[1]-u*.02],[q[0]+u*.14,q[1]-u*.08],'#e0b57c',LW*3);for(const[a,b2]of[[.32,.18],[-.3,.22],[.12,-.3]]){const s2=R(x+a,y+b2,0);pf(c,[[s2[0]-u*.12,s2[1]],[s2[0]+u*.1,s2[1]-u*.04],[s2[0]+u*.1,s2[1]-u*.12],[s2[0]-u*.12,s2[1]-u*.08]],'#d6b08a')}});
  for(const[x,y]of[[4.6,1.2],[5.2,1.8]])barrelR(x,y);
  add(0,()=>{for(let k=0;k<3;k++){const a=R(3.2+k*.5,0,2.2);ln(c,a,[a[0],a[1]+u*.9],'#7a4b2e',LW*2);pf(c,[[a[0]-u*.12,a[1]+u*.8],[a[0]+u*.12,a[1]+u*.7],[a[0]+u*.12,a[1]+u*1],[a[0]-u*.12,a[1]+u*1.05]],'#9aa0ad')}});lamp(3,2.5);break}
 case'koehler':add(1.5,()=>{for(let i=0;i<4;i++)B(.2,.3+i*.05,2,1,i*.12,i*.12+.12,'#e0b57c','#d0a06a','#b08050')});for(const[x,y]of[[4.6,1.2],[5.2,1.8]])b.type==='koehler'?sackR(x,y,'#3a3238'):barrelR(x,y);
  add(0,()=>{for(let k=0;k<3;k++){const a=R(3.2+k*.5,0,2.2);ln(c,a,[a[0],a[1]+u*.9],'#7a4b2e',LW*2);pf(c,[[a[0]-u*.12,a[1]+u*.8],[a[0]+u*.12,a[1]+u*.7],[a[0]+u*.12,a[1]+u*1],[a[0]-u*.12,a[1]+u*1.05]],'#9aa0ad')}});lamp(3,2.5);break;
 case'fischer':add(0,()=>{const a=R(1,0,2.6),b2=R(5,0,2.6);c.strokeStyle='rgba(60,60,80,.6)';c.lineWidth=1;for(let k=0;k<8;k++){const p=lerp(a,b2,k/8),q=lerp(a,b2,(k+1)/8);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+u*.8,q[0],q[1]);c.stroke()}});
  table(2.2,2.4,4,3.3,.85,'#9a6a40');add(6.4,()=>{for(let k=0;k<4;k++){const q=R(2.6+k*.4,2.8,1);el(c,q[0],q[1]-u*.05,u*.2,u*.07,'#b7c8da')}});barrelR(5.2,1.2);barrelR(5.5,1.8);lamp(3,2.8);break;
 case'imker':shelf(3.5,5.85,(q,i)=>{if(i%2)jar(q,'#e3a32b');else{c.save();c.translate(q[0],q[1]);c.scale(u/24,u/24);skep(c,0,0);c.restore()}});table(3.4,2.4,5,3.3,.85,'#9a6a40');add(6.6,()=>{for(let k=0;k<4;k++)jar(R(3.7+k*.35,2.85,.97),'#e3a32b')});lamp(3,2.5);break;
 case'muehle':add(3,()=>{const p=R(2.8,1.8,0);cyl(c,p[0],p[1],u*.9,u*.5,'#9a94a0','#8a8490');cyl(c,p[0],p[1]-u*.5,u*.8,u*.35,'#b6b0bc','#a6a0ac');const q=R(2.8,1.8,.85);c.save();c.translate(q[0],q[1]);c.rotate(t*.8);ln(c,[-u*.6,0],[u*.6,0],'#5a3424',LW*2);c.restore()});
  for(const[x,y]of[[4.6,1],[5.1,1.6],[4.8,2.3],[1,3.6]])sackR(x,y);lamp(3,2.5);break;
 case'baecker':{// 6.25 (Finn): Backstube neu: gemauerter Backofen an der linken Wand mit Feuer und Holz, Teigtisch vor dem Fenster, Brotregal, Verkaufstheke vorn
  const brk=(f,a0,a1,z0,z1,o)=>{for(let z=z0+.2;z<z1-.02;z+=.2)ln(c,f(a0,z),f(a1,z),'rgba(70,25,15,.35)',LW*.5);let k=0;for(let z=z0;z<z1-.05;z+=.2,k++)for(let a=a0+(k%2?.18:.36);a<a1-.05;a+=.36)ln(c,f(a,z),f(a,Math.min(z1,z+.2)),'rgba(70,25,15,.3)',LW*.5)};
  const OX=1.65,OY0=1.3,OY1=3.4;
  add(3,()=>{// Sockel mit Holzfach
   B(.12,OY0,OX,OY1,0,.85,'#a85a40','#b8664a','#9a4c36');brk((y,z)=>R(OX,y,z),OY0,OY1,0,.85);brk((x,z)=>R(x,OY1,z),.12,OX,0,.85);
   pf(c,[R(OX,OY0+.3,.1),R(OX,OY1-.3,.1),R(OX,OY1-.3,.68),R(OX,OY0+.3,.68)],'#3a2420');
   for(let i=0;i<6;i++){const q=R(OX,OY0+.55+(i%3)*.5+(i>2?.25:0),.24+(i>2?.26:0));el(c,q[0],q[1],u*.14,u*.12,'#b08050');el(c,q[0],q[1],u*.07,u*.06,'#d6b08a',false)}
   // Ofenkörper
   B(.12,OY0+.12,OX-.12,OY1-.12,.85,1.75,'#b05a40','#c06a4c','#a05038');brk((y,z)=>R(OX-.12,y,z),OY0+.12,OY1-.12,.85,1.75);brk((x,z)=>R(x,OY1-.12,z),.12,OX-.12,.85,1.75);
   // gewölbtes Dach in Stufen
   B(.18,OY0+.25,OX-.25,OY1-.25,1.75,1.95,'#a85238','#b85e44','#984a34');B(.24,OY0+.45,OX-.42,OY1-.45,1.95,2.08,'#a04c34','#b05a40','#904430');
   // Ofenloch mit Glut
   const ym=(OY0+OY1)/2,X=OX-.12,mo=[];for(let k=0;k<=10;k++){const a=Math.PI*k/10;mo.push(R(X,ym+Math.cos(a)*.42,1.0+Math.sin(a)*.5))}
   pf(c,[R(X,ym+.42,.98),...mo,R(X,ym-.42,.98)],'#2a1614');const fl=.5+.5*Math.sin(t*7)*Math.sin(t*3.1);
   const g=R(X,ym,1.06);el(c,g[0],g[1],u*.36,u*.12,`rgba(255,${120+fl*60|0},40,.95)`,false);el(c,g[0],g[1]-u*.05,u*.2,u*.07,'#ffd56a',false);
   for(let k=0;k<3;k++){const q=R(X,ym-.2+k*.2,1.12);c.fillStyle=k===1?'#ffd56a':'#ff8a2e';c.beginPath();c.moveTo(q[0]-u*.07,q[1]);c.quadraticCurveTo(q[0],q[1]-u*(.22+.08*Math.sin(t*9+k)),q[0]+u*.07,q[1]);c.fill()}
   ln(c,R(X+.02,ym-.5,.95),R(X+.02,ym+.5,.95),'#5a3424',LW*2);L.push([...R(X,ym,1.15),120,1,'#ff9a50']);
   // Schornstein bis zur Decke
   B(.3,ym-.32,.9,ym+.32,2.08,RZ,null,'#b05a40','#984a34');brk((y,z)=>R(.9,y,z),ym-.32,ym+.32,2.08,RZ)});
  // Teigtisch vor dem Fenster
  add(3.4,()=>{for(const[a,bb]of[[2.46,1.49],[3.84,1.49],[3.84,.91]])ln(c,R(a,bb,0),R(a,bb,.85),OUT,LW*1.8);B(2.4,.85,3.9,1.55,.85,.97,'#ead7b0','#b08050','#8a6038');
   pf(c,[R(2.65,1.0,.975),R(3.3,.95,.975),R(3.45,1.42,.975),R(2.75,1.45,.975)],'rgba(255,255,255,.75)');
   for(const[x,y]of[[2.9,1.2],[3.15,1.3],[3.0,1.05]]){const q=R(x,y,.98);el(c,q[0],q[1]-u*.05,u*.16,u*.1,'#f4e2bc')}
   const r0=R(3.4,1.05,1.02),r1=R(3.75,1.38,1.02);ln(c,r0,r1,OUT,LW*4.2);ln(c,r0,r1,'#d6b08a',LW*2.8);
   const bw=R(2.62,1.0,.97);cyl(c,bw[0],bw[1],u*.18,u*.14,'#c98f5a','#a06a40');el(c,bw[0],bw[1]-u*.14,u*.13,u*.05,'#f4e2bc',false)});
  // Brotregal mit Laiben und Brezeln
  shelf(3.9,4.95,(q,i,z)=>{if((i+Math.round(z*3))%3===1){c.strokeStyle='#a0602a';c.lineWidth=LW*1.6;c.beginPath();c.arc(q[0]-u*.05,q[1]-u*.1,u*.07,0,6.283);c.arc(q[0]+u*.06,q[1]-u*.1,u*.07,0,6.283);c.stroke()}else el(c,q[0],q[1]-u*.08,u*.12,u*.08,i%2?'#d89a4a':'#c07a32')});
  // Verkaufstheke vorn
  add(5.5,()=>{B(3,3.35,5.5,3.95,0,1.1,'#f6f0e6','#c08a5a','#a06a40');ln(c,R(3,3.95,.55),R(5.5,3.95,.55),'rgba(0,0,0,.18)',LW*.6);
   for(let i=0;i<6;i++){const p=R(3.25+i*.4,3.62,1.16);if(i%3===2){c.strokeStyle='#a0602a';c.lineWidth=LW*1.8;c.beginPath();c.arc(p[0]-u*.06,p[1]-u*.04,u*.08,0,6.283);c.arc(p[0]+u*.07,p[1]-u*.04,u*.08,0,6.283);c.stroke()}else el(c,p[0],p[1],u*.17,u*.09,i%2?'#d89a4a':'#c07a32')}
   const k=R(5.15,3.6,1.1);c.fillStyle='#b08050';c.beginPath();c.ellipse(k[0],k[1],u*.22,u*.1,0,0,Math.PI);c.lineTo(k[0]-u*.22,k[1]-u*.15);c.ellipse(k[0],k[1]-u*.15,u*.22,u*.1,0,Math.PI,0,true);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()});
  sackR(.5,.55,'#efe6d2');sackR(1.0,.4,'#efe6d2');lamp(0,1.05);break}
 case'schmiede':add(1.2,()=>{B(.15,.15,1.5,1.3,0,1,'#2b2238','#8a4a3a','#6a3428');fireAt(.8,.7,1,.35);B(.4,.4,1.2,1.1,1.8,RZ,null,'#7a4a3a','#5a3428')});
  add(4.4,()=>{const p=R(3,2.4,0);box(c,R,2.75,2.2,3.25,2.6,0,.55,'#5a5662','#4a4652','#3a3642');pf(c,[R(2.5,2.25,.55),R(3.5,2.25,.55),R(3.6,2.55,.75),R(2.6,2.55,.75)],'#5a5662');B(2.6,2.25,3.5,2.55,.55,.75,'#6a6672','#5a5662','#4a4652')});
  add(0,()=>{for(let k=0;k<5;k++){const a=R(3.4+k*.4,0,2.3);ln(c,a,[a[0],a[1]+u*.7],OUT,LW*1.4);c.strokeStyle='#5a5662';c.lineWidth=LW*1.6;c.beginPath();c.arc(a[0],a[1]+u*.85,u*.12,0,Math.PI*1.3);c.stroke()}});barrelR(5.3,3.6);break;
 case'saege':add(3.5,()=>{B(1.5,1.6,4.5,2.4,0,.9,'#c08a5a','#a06a40','#7a4b2e');const d=R(3,2.4,1.2);el(c,d[0],d[1],u*.5,u*.5,'#c9ccd6');c.save();c.translate(d[0],d[1]);c.rotate(t*8);for(let i=0;i<12;i++){c.rotate(.52);c.fillStyle=OUT;c.fillRect(u*.45,-1,u*.08,2)}c.restore();
  B(1.6,1.75,4.4,2.25,.9,1.25,mix('#8a5a38','#ffffff',.14),'#8a5a38','#6a4126');el(c,...R(4.4,2,1.07),u*.12,u*.18,'#e0b57c')});add(1.5,()=>{for(let i=0;i<4;i++)B(.2,.3+i*.05,2,1,i*.12,i*.12+.12,'#e0b57c','#d0a06a','#b08050')});lamp(3,2);break;
 // 5.88: Diese Gewerbe waren innen leer
 case'ackerhof':add(1.2,()=>{for(let i=0;i<3;i++){const x=.5+i*.55;B(x,.25,x+.5,.7,0,.8,'#d8c49a','#c9b083','#a8916a')}});sackR(3.6,.7,'#d8c49a');sackR(4.2,.8,'#c9b083');sackR(3.9,1.3,'#d8c49a');
  add(4.5,()=>{const X0=2,X1=3.4,Y0=2.9,Y1=3.8,z=.12;for(const y of[Y0,Y0+.3,Y0+.6,Y1])ln(c,R(X0,y,z),R(X1,y,z),'#8a5a36',LW*2.2);for(const x of[X0,X0+.7,X1])ln(c,R(x,Y0,z),R(x,Y1,z),'#7a4b2e',LW*2.2);for(const y of[Y0+.15,Y0+.45,Y0+.75])for(let x=X0+.2;x<X1;x+=.3){const q=R(x,y,z);ln(c,q,[q[0],q[1]+u*.12],'#5a5662',LW*1.2)}ln(c,R(X0,Y0+.45,z),R(X0-.5,Y0+.45,z),OUT,LW);});
  add(.4,()=>{const a=R(0,3.0,0),e=R(0,3.3,2.0);ln(c,a,e,'#8a5a36',LW*1.8);for(let k=-1;k<=1;k++)ln(c,e,[e[0]+k*u*.12,e[1]-u*.35],'#9aa0ad',LW*1.2)});table(4,2.6,5.4,3.6,.85,'#9a6a40');lamp(1,2);break;
 case'kontor':for(const x of[.8,3.6])table(x,2,x+1.6,2.9,.85,'#7a4b2e');add(4.6,()=>{for(const x of[1.1,3.9]){B(x,2.2,x+.6,2.65,.97,1.12,'#3f5a7a','#2f4a6a','#22355a');const q=R(x+1,2.4,.97);pf(c,[[q[0]-u*.2,q[1]],[q[0]+u*.2,q[1]-u*.08],[q[0]+u*.25,q[1]+u*.05],[q[0]-u*.15,q[1]+u*.13]],'#fbfdff');const ink=R(x+1.35,2.7,.97);cyl(c,ink[0],ink[1],u*.05,u*.1,'#2b2238','#3a3040')}});
  add(1.2,()=>{B(.12,.3,.6,2.7,0,2.3,mix('#8a5a36','#ffffff',.14),'#8a5a36','#6a4126');for(let z=.3;z<2.2;z+=.45)for(let y=.4;y<2.6;y+=.28)pf(c,[R(.6,y,z),R(.6,y+.22,z),R(.6,y+.22,z+.35),R(.6,y,z+.35)],['#3f6596','#8a2a26','#3e6a3a','#c98f2b'][Math.floor(y*7+z*3)%4])});
  add(4.4,()=>{B(4.6,.2,5.6,.9,0,1.1,'#5a5662','#4a4652','#3a3640');const q=R(5.1,.9,.55);el(c,q[0],q[1],u*.14,u*.14,'#c9a84a')});lampR(3.9);break;
 case'pfarrhaus':table(2.6,2.4,4.4,3.3,.85,'#6a4126');add(5.6,()=>{for(let i=0;i<3;i++)B(2.8+i*.05,2.6,3.5+i*.05,3.1,.97+i*.1,1.07+i*.1,['#8a2a26','#2f4a6a','#3e6a3a'][i],'#5a3424','#4a2a1a');const cd=R(4.1,2.7,.97);cyl(c,cd[0],cd[1],u*.05,u*.3,'#f6f0dc','#f6f0dc');el(c,cd[0],cd[1]-u*.36,u*.04,u*.07,'#ffd56a',false);L.push([cd[0],cd[1]-u*.36,50,.7])});
  add(1.2,()=>{B(.12,.3,.6,2.8,0,2.4,mix('#7a4b2e','#ffffff',.14),'#7a4b2e','#5a3424');for(let z=.35;z<2.3;z+=.5)for(let y=.4;y<2.7;y+=.2)pf(c,[R(.6,y,z),R(.6,y+.15,z),R(.6,y+.15,z+.38),R(.6,y,z+.38)],['#8a2a26','#2f4a6a','#3e6a3a','#c98f2b','#5a3a5a'][Math.floor(y*11+z*5)%5])});
  add(0,()=>{const m=R(4.4,0,2.0);c.strokeStyle='#7a4b2e';c.lineWidth=LW*2.6;c.beginPath();c.moveTo(m[0],m[1]-u*.55);c.lineTo(m[0],m[1]+u*.45);c.moveTo(m[0]-u*.25,m[1]-u*.25);c.lineTo(m[0]+u*.25,m[1]-u*.25);c.stroke()});
  add(4.4,()=>{B(4.6,3.6,5.4,4.3,.4,.55,'#8a2a26','#7a2420','#5a1a16');B(4.6,4.2,5.4,4.35,.55,1.4,'#8a2a26','#7a2420','#5a1a16');for(const[a2,b2]of[[4.66,4.24],[5.34,4.24],[5.34,3.66]])ln(c,R(a2,b2,0),R(a2,b2,.4),OUT,LW*1.8)});lampR(3.55);break;
 case'fischerei':case'flusshafen':{const fh=b.type==='fischerei';
  add(1.3,()=>{for(const x of[.4,1.1,3.5,4.2,4.9]){if(!fh&&x<1.5)continue;B(x,.25,x+.6,.8,0,.45,'#b08050','#9a6a40','#7a4b2e');if(fh)for(let k=0;k<3;k++){const q=R(x+.15+k*.15,.5,.45);el(c,q[0],q[1],u*.13,u*.05,'#9aa8b8')}}});
  if(fh){add(3,()=>{for(const x of[3.4,5.6])ln(c,R(x,1.6,0),R(x,1.6,1.9),'#6a4126',LW*2);ln(c,R(3.4,1.6,1.9),R(5.6,1.6,1.9),'#6a4126',LW*1.6);c.strokeStyle='rgba(60,60,70,.55)';c.lineWidth=LW*.6;for(let k=0;k<12;k++){const a=R(3.45+k*.18,1.6,1.85),e=R(3.45+k*.18+.05,1.6,.7+Math.sin(k*.9)*.15);c.beginPath();c.moveTo(...a);c.lineTo(...e);c.stroke()}for(let z=.8;z<1.8;z+=.22){c.beginPath();const a=R(3.45,1.6,z),e=R(5.55,1.6,z+.05);c.moveTo(...a);c.lineTo(...e);c.stroke()}});
   add(.5,()=>{for(const y of[3.0,3.2])ln(c,R(.1,y,0),R(.15,y-.3,2.2),'#a8784e',LW*1.8);const q=R(.15,2.8,2.2);pf(c,[[q[0],q[1]],[q[0]+u*.18,q[1]-u*.05],[q[0]+u*.15,q[1]+u*.4],[q[0]-u*.03,q[1]+u*.45]],'#a8784e')});barrelR(1.2,4.2)}
  else{sackR(1.5,3.4);sackR(2.1,3.6,'#c9b083');sackR(1.8,4.1);barrelR(4.3,3.6);barrelR(4.9,3.9);add(3.8,()=>{for(let i=0;i<2;i++)B(2.8,1.6+i*.05,3.6,2.4,i*.6,i*.6+.6,'#c9a46a','#b08050','#8a6038')});table(.6,1.6,2,2.4,.85,'#7a4b2e')}
  lamp(1,2);break}
 case'raeucherei':add(4.6,()=>{B(3.5,.2,5.5,1.4,0,2.1,'#a8503a','#b45a42','#8a3e2e');for(let z=.3;z<2;z+=.3)ln(c,R(3.5,1.4,z),R(5.5,1.4,z),'rgba(60,20,10,.35)',LW*.5);pf(c,[R(4,1.4,.2),R(5,1.4,.2),R(5,1.4,1.0),R(4,1.4,1.0)],'#2b2238');const g=R(4.5,1.4,.4);el(c,g[0],g[1],u*.3,u*.12,'#ff8a3a',false);L.push([g[0],g[1],70,.9,'#ff9a50'])});
  add(.7,()=>{ln(c,R(.4,.4,2.1),R(.4,2.7,2.1),'#6a4126',LW*1.8);for(let k=0;k<8;k++){const p=R(.4,.55+k*.28,2.1);ln(c,p,[p[0],p[1]+u*.25],OUT,LW*.6);c.fillStyle='#c98f4a';c.beginPath();c.ellipse(p[0],p[1]+u*.55,u*.08,u*.3,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.8;c.stroke()}});
  add(1,()=>{for(let i=0;i<3;i++)B(.25,3.2+i*.04,1.6,3.8,i*.13,i*.13+.13,'#c9a46a','#b08050','#8a6038')});table(3.4,2.6,5.2,3.4,.85,'#8a5a36');add(6.2,()=>{for(let k=0;k<4;k++){const q=R(3.7+k*.4,3,.97);el(c,q[0],q[1],u*.15,u*.06,'#c98f4a')}});lampR(1);break;
 case'bootsbauer':add(8,()=>{const hull=[];for(let k=0;k<=12;k++){const f=k/12;hull.push([1.2+f*3.6,Math.sin(f*Math.PI)*.7,.55+.25*Math.pow(Math.abs(f-.5)*2,3)])}const Y=2.8,P=(x,dy,z)=>R(x,Y+dy,z);
   pf(c,[...hull.map(([x,w,z])=>P(x,-w,z+.6)),...hull.slice().reverse().map(([x,w,z])=>P(x,0,z))],'#8a5a36');pf(c,[...hull.map(([x,w,z])=>P(x,w,z+.6)),...hull.slice().reverse().map(([x,w,z])=>P(x,0,z))],'#b08050');
   for(let k=2;k<12;k+=2){const[x,w,z]=hull[k];ln(c,P(x,0,z),P(x,w,z+.6),'#6a4126',LW*1.2)}for(const sg of[-1,1]){c.strokeStyle=OUT;c.lineWidth=LW*1.4;c.beginPath();hull.forEach(([x,w,z],i)=>{const q=P(x,sg*w,z+.6);i?c.lineTo(...q):c.moveTo(...q)});c.stroke()}
   ln(c,P(1.2,0,.8),P(1.05,0,1.55),'#6a4126',LW*2.4);ln(c,P(4.8,0,.8),P(4.95,0,1.55),'#6a4126',LW*2.4)});
  for(const x of[1.6,4.3])add(x+3,()=>{B(x,2.5,x+.25,3.1,0,.55,'#8a5a36','#7a4b2e','#5a3424')});add(1,()=>{for(let i=0;i<5;i++)B(.25,.3+i*.03,3,.75,i*.1,i*.1+.1,'#d6b08a','#c49a6a','#a07a4e')});
  add(.4,()=>{for(let k=0;k<3;k++)ln(c,R(.12,3.4+k*.3,.05),R(.12,3.2+k*.3,2.2),'#a8784e',LW*2)});lamp(1,1.5);break;
 case'jaeger':add(.6,()=>{pf(c,[R(0,.6,1.3),R(0,2.6,1.3),R(0,2.6,1.45),R(0,.6,1.45)],'#6a4126');for(let k=0;k<3;k++){const y=.9+k*.6,a=R(.05,y,1.45),e=R(.05,y-.15,2.6);ln(c,a,e,'#3a3640',LW*2.2);ln(c,R(.05,y,1.45),R(.05,y-.05,1.8),'#7a4b2e',LW*3)}});
  add(0,()=>{const m=R(4.9,0,2.0);pf(c,[[m[0]-u*.22,m[1]],[m[0]+u*.22,m[1]],[m[0]+u*.18,m[1]+u*.35],[m[0]-u*.18,m[1]+u*.35]],'#7a4b2e');c.strokeStyle='#e8dcc0';c.lineWidth=LW*1.6;for(const sg of[-1,1]){c.beginPath();c.moveTo(m[0]+sg*u*.1,m[1]);c.quadraticCurveTo(m[0]+sg*u*.5,m[1]-u*.3,m[0]+sg*u*.45,m[1]-u*.8);c.moveTo(m[0]+sg*u*.32,m[1]-u*.35);c.lineTo(m[0]+sg*u*.55,m[1]-u*.45);c.stroke()}});
  table(3.2,2.4,4.8,3.3,.85,'#8a5a36');add(5.8,()=>{const q=R(3.8,2.8,.97);el(c,q[0],q[1],u*.4,u*.18,'#a8784e');el(c,q[0]+u*.2,q[1]-u*.04,u*.12,u*.08,'#8a5a36')});
  add(3,()=>{const q=R(1.8,3.8,.01);c.fillStyle='#9a7a5a';c.beginPath();c.ellipse(q[0],q[1],u*.9,u*.45,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,q[0]+u*.75,q[1]-u*.12,u*.2,u*.14,'#8a6a4a')});lampR(3.65);break;
 case'schreiner':table(1.6,1.8,4.2,2.6,.9,'#b08050','#d6b08a');add(5,()=>{B(4.6,3.2,5.2,3.8,0,.6,'#c49a6a','#a07a4e','#7a5a3a');B(4.6,3.2,4.7,3.8,.6,1.4,'#c49a6a','#a07a4e','#7a5a3a')});barrelR(1,4);barrelR(1.6,4.4);
  add(0,()=>{ln(c,R(3.4,.02,2.35),R(5.6,.02,2.35),'#6a4126',LW*2);for(let k=0;k<6;k++){const a=R(3.55+k*.38,0,2.3);ln(c,a,[a[0],a[1]+u*.6],'#7a4b2e',LW*1.6)}});lamp(3,2.2);break;
 case'toepfer':add(1.4,()=>{const p=R(1,1,0);c.beginPath();c.ellipse(p[0],p[1],u*.9,u*.45,0,0,Math.PI);c.quadraticCurveTo(p[0]+u*.9,p[1]-u*1.8,p[0],p[1]-u*1.9);c.quadraticCurveTo(p[0]-u*.9,p[1]-u*1.8,p[0]-u*.9,p[1]);c.fillStyle='#b45a42';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,p[0]+u*.3,p[1]-u*.4,u*.22,u*.22,'#ff9a3a',false);L.push([p[0]+u*.3,p[1]-u*.4,80,1,'#ff9a50'])});
  add(5,()=>{const p=R(3.2,2.4,0);cyl(c,p[0],p[1],u*.35,u*.55,'#8a5a38','#7a4b2e');const q=R(3.2,2.4,.6);cyl(c,q[0],q[1],u*.12,u*(.25+.03*Math.sin(t*4)),'#b45a42','#9a4a36')});
  shelf(3.6,5.6,(q,i)=>{c.fillStyle=['#b45a42','#d9a848','#8a5a38','#3f6596'][i%4];c.beginPath();c.ellipse(q[0],q[1]-u*.14,u*.1,u*.15,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.6;c.stroke()});break;
 case'kraemer':case'apotheke':shelf(3.45,5.85,(q,i)=>b.type==='apotheke'?jar(q,['#fbfdff','#3e7a52','#c98f2b','#8fb6dd'][i%4]):pf(c,[[q[0]-u*.12,q[1]],[q[0]+u*.12,q[1]],[q[0]+u*.12,q[1]-u*.3],[q[0]-u*.12,q[1]-u*.3]],['#b8433a','#c98f2b','#3f6596','#e8dcc0','#3e7a52'][i%5]));
  add(5.6,()=>{B(1.5,3,4.8,3.7,0,1.1,'#f6f0e6','#b07a4e','#8a5a38');const sc=R(2.2,3.35,1.12);ln(c,sc,[sc[0],sc[1]-u*.4],OUT,LW*1.4);ln(c,[sc[0]-u*.35,sc[1]-u*.4],[sc[0]+u*.35,sc[1]-u*.4],OUT,LW*1.4);el(c,sc[0]-u*.35,sc[1]-u*.3,u*.15,u*.06,'#c98f2b');el(c,sc[0]+u*.35,sc[1]-u*.3,u*.15,u*.06,'#c98f2b')});
  if(b.type==='kraemer'){barrelR(5.3,1.6);sackR(5.5,2.4)}lamp(3,2.5);break;
 case'steinbruch':case'abriss':for(const[x,y,z]of[[1,1,0],[1.8,1,0],[1.4,1,.5],[4.5,1.5,0],[4.6,2.3,0]])add(x+y+z,()=>B(x-.35,y-.3,x+.35,y+.3,z*1.1,z*1.1+.55,'#d6d2dc','#b6b2bc','#8f8b98'));
  add(4,()=>{const w=R(3,3,0);pf(c,[[w[0]-u*.5,w[1]-u*.4],[w[0]+u*.5,w[1]-u*.2],[w[0]+u*.45,w[1]-u*.65],[w[0]-u*.55,w[1]-u*.8]],'#7a8090');el(c,w[0]-u*.6,w[1]-u*.25,u*.18,u*.18,'#5b3a26')});lamp(3,2.5);break;
 case'brauerei':add(2.5,()=>{const p=R(1.8,1.6,0);cyl(c,p[0],p[1],u*1,u*1.6,'#c87a3a','#a85a2a');const q=R(1.8,1.6,1.6);c.beginPath();c.ellipse(q[0],q[1]-u*.2,u*.9,u*.6,0,Math.PI,0);c.fillStyle='#d88a4a';c.fill();c.strokeStyle=OUT;c.stroke();ln(c,[q[0],q[1]-u*.8],R(1.8,1.6,RZ),OUT,LW*3);fireAt(1.8,2.6,.1,.25)});
  for(const[x,y]of[[4.2,.9],[4.9,.9],[5.6,.9],[4.6,1.6],[5.3,1.6]])barrelR(x,y);lamp(3.4,2.8);break;
 case'weberei':for(const[x,y]of[[1.4,1.4],[3.6,1.4]])add(x+y+1,()=>{B(x,y,x+1.5,y+1,0,.12,'#9a6a40','#8a5a36','#6a4126');for(const[a,bb]of[[x,y+1],[x+1.5,y+1],[x+1.5,y]])ln(c,R(a,bb,0),R(a,bb,1.6),OUT,LW*2.2);ln(c,R(x,y+1,1.6),R(x+1.5,y+1,1.6),'#8a5a36',LW*2);
   for(let k=0;k<8;k++)ln(c,R(x+.1+k*.17,y+1,.2),R(x+.1+k*.17,y+.2,1.5),k%2?'#b8433a':'#3f6596',LW*.6)});
  for(const[x,col]of[[1.2,'#b8433a'],[1.8,'#3f6596'],[2.4,'#c98f2b']])add(x+4,()=>{const p=R(x,4,0);cyl(c,p[0],p[1],u*.2,u*.3,col,mix(col,'#ffffff',.3))});lamp(3,2.5);break;
 case'schule':add(0,()=>{pf(c,[R(1,0,1),R(5,0,1),R(5,0,2.6),R(1,0,2.6)],'#2f4a3a');c.font=`${u*.3}px Fredoka`;c.fillStyle='#fbfdff';const p=R(1.4,0,2.1);c.save();c.translate(p[0],p[1]);c.transform(1,.5,0,1,0,0);c.fillText('A B C  1 + 1 = 2',0,0);c.restore()});
  for(let r=0;r<2;r++)for(let k=0;k<3;k++){const x=1.4+k*1.4,y=2.4+r*1.2;add(x+y,()=>{B(x,y,x+.9,y+.5,.65,.75,'#b07a4e','#a06a40','#7a4b2e');for(const[a,b2]of[[x+.05,y+.45],[x+.85,y+.45]])ln(c,R(a,b2,0),R(a,b2,.65),OUT,LW*1.4)})}
  add(6.5,()=>{const p=R(5.4,1,0);ln(c,p,[p[0],p[1]-u*.8],OUT,LW*1.6);el(c,p[0],p[1]-u*1.05,u*.25,u*.25,'#3f6596');c.fillStyle='#3e7a52';c.beginPath();c.ellipse(p[0]-u*.05,p[1]-u*1.08,u*.1,u*.14,.4,0,6.283);c.fill()});lamp(3,2.5);break;
 case'post':add(5.5,()=>{B(1.2,3.1,5,3.7,0,1.2,'#f6f0e6','#2f4364','#22355a');for(let i=0;i<9;i++)ln(c,R(1.3+i*.45,3.4,1.2),R(1.3+i*.45,3.4,2.0),'#c9ccd6',LW);ln(c,R(1.25,3.4,2.0),R(4.95,3.4,2.0),'#8a8e9a',LW*1.6)});
  add(1.5,()=>{B(.12,.12,.6,2.9,0,2.4,mix('#c08a5a','#ffffff',.14),'#c08a5a','#a06a40');for(let y=.3;y<2.8;y+=.4)for(let z=.3;z<2.4;z+=.4)pf(c,[R(.6,y,z),R(.6,y+.3,z),R(.6,y+.3,z+.25),R(.6,y,z+.25)],hsh(y,z)<.5?'#fbfdff':'#e8dcc0')});
  add(4,()=>{B(3.6,.6,4.4,1.2,0,.5,'#c08a5a','#b07a4e','#8a5a38');B(4.6,.8,5.2,1.3,0,.4,'#c08a5a','#b07a4e','#8a5a38')});lampR(3.9);break;
 case'gasthaus':{const WBk=!(PLANO&&PLANO.partB);
  // 6.04 (Finn): Die Theke ist kein Block mehr. Vorn Thekenwand mit Platte, dahinter Platz für die Wirtin, an der Wand Regal mit Flaschen und Fässern
  add(.4,()=>{B(.1,.45,.42,4.3,0,1.9,mix('#7a4b2e','#ffffff',.14),'#7a4b2e','#5a3424');for(let z=.5;z<1.9;z+=.45){pf(c,[R(.42,.45,z),R(.42,4.3,z),R(.42,4.3,z+.05),R(.42,.45,z+.05)],'#5a3424');for(let k=0;k<9;k++){const q=R(.34,.65+k*.4,z+.05);if(z<.6){cyl(c,q[0],q[1],u*.13,u*.24,'#9a6a40','#7a4b2e')}else pf(c,[[q[0]-u*.05,q[1]],[q[0]+u*.05,q[1]],[q[0]+u*.05,q[1]-u*.26],[q[0]-u*.05,q[1]-u*.26]],['#3e6a3a','#8a2a26','#c98f2b'][(k+Math.round(z*3))%3])}}});
  for(let y0=.5;y0<4.1;y0+=.6){const y1=Math.min(4.1,y0+.6);add(1.55+y0+.3,()=>{B(1.22,y0,1.52,y1,0,1.05,'#8a5a36','#7a4b2e','#5a3424');B(1.12,y0-.05,1.62,y1+.05,1.05,1.13,'#a87a4e','#8a5a36','#6a4126');
   for(let y=y0+.15;y<y1;y+=.6){const q=R(1.37,y+.15,1.13);cyl(c,q[0],q[1],u*.07,u*.17,(y*7|0)%2?'#ffd56a':'#c98f2b','#fbfdff')}if(y0<1&&y1>1){const tp=R(1.3,1.0,1.13);ln(c,tp,[tp[0],tp[1]-u*.45],OUT,LW*2.2);ln(c,tp,[tp[0],tp[1]-u*.45],'#c9a54a',LW*1.2);el(c,tp[0]+u*.06,tp[1]-u*.45,u*.07,u*.05,'#c9a54a')}})}
  // Barhocker vor der Theke
  for(const y of[1.2,2.4,3.6])add(1.95+y-.05,()=>{const q=R(1.95,y,.62);ln(c,R(1.95,y,0),q,OUT,LW*2);ln(c,R(1.95,y,0),q,'#6a4126',LW);el(c,q[0],q[1],u*.17,u*.08,'#8a5a36')});
  if(WBk)add(.3,()=>{B(1.8,.1,3.3,.25,1.4,2.6,mix('#7a4b2e','#ffffff',.14),'#7a4b2e','#5a3424');for(let z=1.6;z<2.5;z+=.45)for(let k=0;k<5;k++){const q=R(1.95+k*.28,.25,z);pf(c,[[q[0]-u*.05,q[1]],[q[0]+u*.05,q[1]],[q[0]+u*.05,q[1]-u*.26],[q[0]-u*.05,q[1]-u*.26]],['#3e6a3a','#8a2a26','#c98f2b'][(k+Math.round(z*3))%3])}});
  if(WBk)add(0,()=>{const p=R(4.5,0,2.4);el(c,p[0],p[1],u*.22,u*.26,'#8a5a36');for(const s2 of[-1,1]){ln(c,[p[0]+s2*u*.1,p[1]-u*.2],[p[0]+s2*u*.45,p[1]-u*.7],'#e8dcc0',LW*1.8);ln(c,[p[0]+s2*u*.3,p[1]-u*.45],[p[0]+s2*u*.15,p[1]-u*.7],'#e8dcc0',LW*1.4)}});
  // 6.32 (Finn): Ofen stand vor der Tür zur zweiten Gästekammer (Tür bei x 8,1), jetzt in der Ecke rechts hinten
  add(10.6,()=>{B(9.45,.3,10.35,1.2,0,1.3,'#9a94a0','#a6a0ac','#8a8490');const f=R(9.9,1.2,.5);c.fillStyle='#ff8a2e';c.beginPath();c.ellipse(f[0],f[1],u*.15,u*.1,0,0,6.283);c.fill();L.push([f[0],f[1],70,.9,'#ffa050'])});
  for(const[x,y]of GT)add(x+y,()=>{for(const[dx,dy]of[[-.62,0],[.62,0],[0,-.56],[0,.56]]){const q=[x+dx,y+dy];B(q[0]-.13,q[1]-.13,q[0]+.13,q[1]+.13,.4,.46,'#8a5a36','#7a4b2e','#5a3424')}el(c,...R(x,y,.85),u*.55,u*.28,'#a06a40');ln(c,R(x,y,0),R(x,y,.82),OUT,LW*2.4);const m=R(x,y,.92);cyl(c,m[0]-u*.15,m[1],u*.08,u*.2,'#ffd56a','#fbfdff');cyl(c,m[0]+u*.15,m[1]+u*.05,u*.08,u*.2,'#c98f2b','#fbfdff')});
  lamp(5.3,5.3);add(1.55+2.6+.3,()=>{const q=R(1.37,2.7,1.13);pf(c,[[q[0]-u*.1,q[1]],[q[0]+u*.1,q[1]],[q[0]+u*.07,q[1]-u*.28],[q[0]-u*.07,q[1]-u*.28]],'#ffe7a0');pf(c,[[q[0]-u*.13,q[1]-u*.28],[q[0],q[1]-u*.4],[q[0]+u*.13,q[1]-u*.28]],'#3a3040');L.push([q[0],q[1]-u*.15,80,.9])});break}
 case'tanzsaal':add(1.5,()=>{B(.1,.1,2.6,1.5,0,.5,'#8a2f4a','#7a2a42','#5a1f30');const d=R(.9,.8,.5);c.fillStyle='#8a5236';c.beginPath();c.ellipse(d[0],d[1]-u*.6,u*.22,u*.5,0,0,6.283);c.fill();c.strokeStyle=OUT;c.stroke();ln(c,[d[0],d[1]-u*1.1],[d[0],d[1]-u*1.6],OUT,LW*1.4);
  const dr=R(1.9,.8,.5);cyl(c,dr[0],dr[1],u*.25,u*.3,'#fbfdff','#e8dcc0');const nt=R(1.4,.8,1.8+((t*.6)%1)*.8);c.font=`${u*.35}px serif`;c.fillStyle=`rgba(255,200,230,${1-(t*.6)%1})`;c.fillText('♫',nt[0],nt[1])});
  for(let i=0;i<3;i++){const p=R(1.5+i*1.4,2.5,RZ-.1);L.push([p[0],p[1]+u*1.5,100,.6+.3*Math.sin(t*2+i),'#ffd080'])}lamp(2,2.5);lamp(4.5,2.5);break;
 case'kirche':add(1,()=>{B(4.9,.3,6.1,.9,0,.9,'#f6f0e6','#e8dcc0','#cbbd9c');for(const a of[5.1,5.9]){const p=R(a,.6,.9);ln(c,p,[p[0],p[1]-u*.35],'#f6f0dc',LW*2);el(c,p[0],p[1]-u*.42,u*.04,u*.07,'#ffd56a',false);L.push([p[0],p[1]-u*.4,60,1])}
   const cr=R(5.5,0,2.4);ln(c,cr,[cr[0],cr[1]+u*.8],'#c98f2b',LW*2.4);ln(c,[cr[0]-u*.25,cr[1]+u*.25],[cr[0]+u*.25,cr[1]+u*.25],'#c98f2b',LW*2.4)});
  for(let r=0;r<6;r++)for(const x0 of[.7,6.5]){const y=2.1+r*1.2;add(x0+y+1,()=>{B(x0,y,x0+3.8,y+.4,.4,.55,'#8a5a36','#7a4b2e','#5a3424');B(x0,y+.3,x0+3.8,y+.45,.4,1.1,'#8a5a36','#7a4b2e','#5a3424')})}break;
 case'eislauf':add(0,()=>{for(let i=0;i<6;i++){const a=R(.4+i*1,0,2.4);el(c,a[0],a[1],u*.09,u*.13,'#ffe08a',false);L.push([a[0],a[1],50,.8])}});break;
 }}

function cow(c,R,u,x,y,t){const p=R(x,y,0);c.save();c.translate(p[0],p[1]);const s=u/30;c.scale(s,s);
 for(const lx of[-12,-6,8,14])ln(c,[lx,-12],[lx,0],OUT,4);pf(c,[[-18,-26],[18,-26],[20,-12],[-18,-12]],'#fbfdff');el(c,-6,-20,5,4,'#2b2238',false);el(c,8,-17,4,3,'#2b2238',false);
 const hb=Math.sin(t*1.5)*1.5;pf(c,[[18,-30+hb],[28,-28+hb],[28,-18+hb],[18,-18+hb]],'#fbfdff');el(c,26,-19+hb,4,3,'#f2b8c0');el(c,21,-26+hb,1,1,OUT,false);ln(c,[19,-30+hb],[17,-34+hb],'#e8dcc0',2);c.restore()}

function workExtras(c,R,u,b,t,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);const w=upLvl(b,'werkzeug'),lg=upLvl(b,'lager'),li=upLvl(b,'licht');
 if(w&&b.type==='baecker')add(0,()=>{// 6.25: in der Backstube hängt das Werkzeug an der Rückwand links vom Fenster (links steht der Ofen)
  pf(c,[R(.2,0,1.25),R(1.35,0,1.25),R(1.35,0,2.3),R(.2,0,2.3)],'#8a5a36');for(let k=0;k<Math.min(5,w*2);k++){const a=R(.35+k*.23,0,2.2);ln(c,a,[a[0],a[1]+u*.55],'#7a4b2e',LW*1.6);k%2?el(c,a[0],a[1]+u*.6,u*.09,u*.06,'#c99a62',false):pf(c,[[a[0]-u*.08,a[1]+u*.5],[a[0]+u*.08,a[1]+u*.5],[a[0]+u*.06,a[1]+u*.75],[a[0]-u*.06,a[1]+u*.75]],'#d6b08a')}});
 else if(w)add(0,()=>{pf(c,[R(0,.4,1.2),R(0,.4+w*.7,1.2),R(0,.4+w*.7,2.4),R(0,.4,2.4)],'#8a5a36');for(let k=0;k<w*3;k++){const a=R(0,.55+k*.22,2.3);ln(c,a,[a[0],a[1]+u*.6],'#7a4b2e',LW*1.6);el(c,a[0],a[1]+u*.65,u*.08,u*.05,'#9aa0ad',false)}});
 for(let k=0;k<lg;k++)add(RX-.9+.6+k*.1,()=>{const x0=RX-1.05+k*.04;B(x0,.15,x0+.75,.75,k*.55,k*.55+.55,'#c9a46a','#b08050','#8a6038');ln(c,R(x0,.75,k*.55),R(x0+.75,.75,k*.55+.55),'rgba(0,0,0,.25)',LW*.6)});
 for(let k=0;k<li;k++){const x=1.2+k*1.6,p=R(x,1.2,RZ-.7);add(9,()=>{ln(c,R(x,1.2,RZ),p,OUT,LW);pf(c,[[p[0]-u*.12,p[1]],[p[0]+u*.12,p[1]],[p[0]+u*.08,p[1]+u*.25],[p[0]-u*.08,p[1]+u*.25]],'#ffe7a0')});L.push([p[0],p[1]+u*.12,70,.8])}
 const an=b.animals||[],out=onPasture(b);if(out&&an.length){add(20,()=>{c.font=`500 ${Math.max(12,u*.3)}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.75)';const p=R(3.4,3.9,0);c.fillText(tr('Die Tiere grasen draußen auf der Koppel'),p[0],p[1]);c.textAlign='left'})}
 else{const zz=animAsleep();an.filter((a,k)=>animPlace(b,k)==='stall'&&!(typeof inHerd==='function'&&inHerd(b,k))).slice(0,10).forEach((a,k)=>{const x0=1.3+(k%5)*1.25,y0=2.6+Math.floor(k/5)*1.5,w=zz?[x0,y0,1,false]:wanderPos(b.id*17+k*5,t*.8,x0-.3,x0+.3,y0-.3,y0+.3),x=w[0],y=w[1];add(x+y,()=>{const p=R(x,y,0);if(a.t==='kuh'){cow(c,R,u,x,y,zz?0:t+k)}else animal(c,a.t,p[0],p[1],u/26,zz?0:t,k,(RMIR?-w[2]:w[2]),w[3]);if(a.n){c.font=`500 ${Math.max(10,u*.22)}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.8)';c.fillText(a.n,p[0],p[1]+u*.35);c.textAlign='left'}})})}}

// Zusätzliche Details
function houseDecor(c,R,u,b,t,add,L){const v=b.v||0;
 add(.3,()=>{const p=R(2.25,.12,1.22);cyl(c,p[0],p[1],u*.13,u*.18,'#c4583a','#8a3a2a');for(let k=0;k<5;k++){const a=k/5*6.28;el(c,p[0]+Math.cos(a)*u*.12,p[1]-u*.28+Math.sin(a)*u*.06,u*.07,u*.05,SEA===0?'#e85a6a':'#5aa05a',false)}});
 add(1.6,()=>{const p=R(1.45,.45,0);c.fillStyle='#8a5a36';c.beginPath();c.ellipse(p[0],p[1],u*.3,u*.15,0,0,Math.PI);c.lineTo(p[0]-u*.3,p[1]-u*.25);c.ellipse(p[0],p[1]-u*.25,u*.3,u*.15,0,Math.PI,0,true);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();for(let k=0;k<3;k++){const q=[p[0]-u*.15+k*u*.15,p[1]-u*.3];ln(c,[q[0]-u*.1,q[1]],[q[0]+u*.1,q[1]-u*.08],'#7a4b2e',LW*2.4)}});
 add(.2,()=>{ln(c,R(4.75,0,2.1),R(5.6,0,2.1),'#6a4126',LW*2);for(let k=0;k<3;k++){const q=R(4.9+k*.28,0,2.05);ln(c,q,[q[0],q[1]+u*.1],'#3a3040',LW);if(k!==1){pf(c,[[q[0]-u*.1,q[1]+u*.1],[q[0]+u*.1,q[1]+u*.15],[q[0]+u*.12,q[1]+u*.75],[q[0]-u*.12,q[1]+u*.7]],['#3f6596','#7a4b2e','#b8433a'][(v+k)%3])}}});
 add(0,()=>{const q=[R(0,3.7,2.4),R(0,4.45,2.4),R(0,4.45,2.46),R(0,3.7,2.46)];pf(c,q,'#6a4126');for(let k=0;k<4;k++){const p=R(0,3.8+k*.18,2.46);cyl(c,p[0],p[1],u*.06,u*.16,['#f2ead6','#3e7a52','#c98f2b','#8fb6dd'][k],'#fbfdff')}});
}
function bedroomDecor(c,R,u,b,t,add,L){
 add(0,()=>{const p=R(0,3.3,2.2);pf(c,[R(0,3.0,1.8),R(0,3.6,1.8),R(0,3.6,2.6),R(0,3.0,2.6)],'#c98f2b');pf(c,[R(0,3.08,1.88),R(0,3.52,1.88),R(0,3.52,2.52),R(0,3.08,2.52)],'#8fb6dd')});
 add(5.6+5.6,()=>{const B=(a,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a,b0,a1,b1,z0,z1,tp,l,rr);B(5.4,5.3,6.5,6.1,0,.9,'#8a5a36','#7a4b2e','#6a4126');B(5.35,5.25,6.55,6.15,.9,.98,'#f2ead6','#e6dcc2','#cfc2a2');const p=R(5.9,5.7,.98);el(c,p[0],p[1],u*.3,u*.12,'#fbfdff');cyl(c,p[0]+u*.35,p[1]-u*.05,u*.08,u*.3,'#fbfdff','#e8ecf2')});
}
function kitchen(c,R,u,b,t,n,add,L){const B=(a,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a,b0,a1,b1,z0,z1,tp,l,rr);
 add(1,()=>{B(.15,.15,2.2,1.2,0,1.0,'#9a94a0','#a6a0ac','#8a8490');B(.25,.2,2.1,1.1,1.0,1.1,'#3a3640','#4a4652','#2e2a34');const f=R(1.15,1.2,.45);c.fillStyle='#2b2238';c.fillRect(f[0]-u*.35,f[1]-u*.35,u*.7,u*.35);c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(f[0]-u*.25,f[1]-u*.02);c.quadraticCurveTo(f[0],f[1]-u*(.4+.06*Math.sin(t*9)),f[0]+u*.25,f[1]-u*.02);c.fill();L.push([f[0],f[1]-u*.15,90,1,'#ffa050']);
  const k=R(.8,.65,1.1);cyl(c,k[0],k[1],u*.2,u*.25,'#3a3640','#5a5662');ln(c,[k[0]+u*.2,k[1]-u*.15],[k[0]+u*.35,k[1]-u*.3],OUT,LW);const s=R(1.6,.65,1.1);cyl(c,s[0],s[1],u*.18,u*.2,'#b87333','#d08a4a');
  for(let i=0;i<3;i++){const q=R(.15,1.3+i*.06,1.6+i*.02);}ln(c,R(.6,.15,3.1),R(.6,.15,2.0),OUT,LW)});
 add(0,()=>{const q=[R(0,1.6,2.0),R(0,3.6,2.0),R(0,3.6,2.06),R(0,1.6,2.06)];pf(c,q,'#6a4126');for(let k=0;k<6;k++){const p=R(0,1.75+k*.32,2.06);if(k%2)cyl(c,p[0],p[1],u*.1,u*.14,'#f2ead6','#3e7a52');else el(c,p[0],p[1]-u*.12,u*.12,u*.12,'#fbfdff')}
  for(let k=0;k<4;k++){const p=R(0,1.8+k*.5,2.9);ln(c,p,[p[0],p[1]+u*.35],'#6a4126',LW);el(c,p[0],p[1]+u*.42,u*.07,u*.12,['#5aa05a','#c98f2b','#8a3a2a','#5aa05a'][k],false)}});
 add(5.6,()=>{for(const[a,b0]of[[2.4,3.7],[3.9,2.9]])ln(c,R(a,b0,0),R(a,b0,.75),OUT,LW*1.8);B(2.3,2.8,4.1,3.8,.75,.87,'#c9a46a','#b08050','#8a6038');const p=R(3.2,3.3,.87);el(c,p[0],p[1],u*.3,u*.14,'#d9b27a');el(c,p[0]+u*.45,p[1]+u*.1,u*.15,u*.07,'#fbfdff')});
 add(4.6,()=>{const p=R(4.6,.5,0);cyl(c,p[0],p[1],u*.3,u*.7,'#9a6a40','#7a4b2e');const q=R(5.2,1.2,0);cyl(c,q[0],q[1],u*.2,u*.35,'#9aa0ad','#5a8cbd')})}

// Wer nutzt welches Möbelstück? Kochen am Ofen, Essen am Tisch, abends im Sessel
let FURNSP=null;
// Gasthaus: an manchen Tischen wird abends Karten gespielt (mindestens zwei am Tisch)
function cardsAt(b,i,n,g){const ti=Math.floor(i/4),hr=(g==null?gNow():g)%24;if(ti>4||hr<15||n<ti*4+2)return false;return hsh(b.id*13+ti,Math.floor((g==null?gNow():g)/24))<(ti===0?.75:.4)}
function furnSpots(b,hr,it){const pos=b[IK()[1]]||{},P=sl=>pos[sl]||DEFPOS[sl],o=[];
 const tp=P('tisch'),op=P('ofen'),sp=P('sitz'),hp=herdHere(b)?P('herd'):null,TZ=tszOf(b),SX=[1,1.45,1.9][TZ],cx=tp[0]+.05,cy=tp[1]+.1,hx=.75*SX,hy=.62;
 if(hr>=16.3&&hr<17.6){if(hp)o.push([hp[0]+.1,hp[1]+.9,'chat']);else if(it.ofen)o.push([op[0]+.9,op[1]+.6,'chat'])}
 if(hr>=17.5&&hr<19.6&&it.tisch){const n=1+TZ;for(let i=0;i<n;i++){const x=cx-hx+2*hx*(i+.5)/n;o.push([x,cy-hy-.42,null],[x,cy+hy+.42,null])}o.push([cx-hx-.45,cy,null],[cx+hx+.45,cy,null])}
 else{if(it.sitz)o.push([sp[0]+.5,sp[1]+.5,null],[sp[0]+.5,sp[1]+1.3,null]);for(const k of Object.keys(it))if(k.startsWith('sitz#')){const q=pos[k];if(q)o.push([q[0]+.5,q[1]+.6,null])}if(it.ofen)o.push([op[0]+1,op[1]+.9,null]);o.push([tp[0]+.6,tp[1]+1.6,'play'],[tp[0]+1.6,tp[1]+1.5,'play'])}
 return o.length?o:null}
// Küche (Kochnische bis große Küche) und Tischgröße, je Wohnung
let UPREV=null;
const KUE=[['Kochnische',0,'Ein gemauerter Herd mit Kessel. Gehört zu jedem Haus.'],['Sparherd',30,'Eiserner Herd mit Backofen. Kochen geht schneller, die Familie ist etwas zufriedener.',null],['Küchenherd mit Wasserschiff',70,'Gekachelter Herd mit Kupferkessel für warmes Wasser.','schmiede'],['Große Küche',140,'Großer Herd, Kupfertöpfe an der Wand, Platz für Festessen.','schreiner']];
const TSZ=[['Kleiner Tisch',0,4],['Großer Tisch',30,6],['Lange Tafel',60,8,'schreiner']];
const herdHere=b=>DB(b).kind==='house'&&RV!=='kueche'&&RV!=='kammer'&&!(b.type==='gutshaus'&&RV!=='oben');
const aptKey=(b,k)=>IK()[0]==='items2'?k+'2':k;
function kueOf(b,ai){const k=ai==null?aptKey(b,'kue'):(ai?'kue2':'kue');if(UPREV&&UPREV.b===b.id&&UPREV.k===k)return UPREV.v;return b[k]||0}
function tszOf(b,ai){const k=ai==null?aptKey(b,'tsz'):(ai?'tsz2':'tsz');if(UPREV&&UPREV.b===b.id&&UPREV.k===k)return UPREV.v;return b[k]||0}
function drawHerd(c,Rs,B,u,t,L,lv,n,legs){const hr=gNow()%24,fire=hr>=5.5&&hr<8||hr>=16&&hr<19.5||SEA===0,fl=.6+.25*Math.sin(t*9)+.15*Math.sin(t*13);
 const glow=(x,y,z,w,h)=>{const a=Rs(x-w,y,z),b2=Rs(x+w,y,z),c2=Rs(x+w,y,z+h),d=Rs(x-w,y,z+h);pf(c,[a,b2,c2,d],'#2b2238');if(fire){const q=Rs(x,y+.005,z+h*.45);c.fillStyle=`rgba(255,${140+fl*80|0},50,.95)`;c.beginPath();c.ellipse(q[0],q[1],u*w*.8,u*h*.32,0,0,6.283);c.fill();L.push([q[0],q[1],55,.7+fl*.2,'#ffa050'])}};
 const pipe=(x,y,z)=>{ln(c,Rs(x,y,z),Rs(x,y,RZ),OUT,LW*3.2);ln(c,Rs(x,y,z),Rs(x,y,RZ),'#4a4652',LW*1.8)};
 const pot=(x,y,z,col,r)=>{const p=Rs(x,y,z);cyl(c,p[0],p[1],u*(r||.18),u*.22,col||'#3a3640',mix(col||'#3a3640','#ffffff',.2));if(fire){for(let i=0;i<2;i++){const ph=(t*.5+i/2)%1;c.fillStyle=`rgba(255,255,255,${.45*(1-ph)})`;c.beginPath();c.arc(p[0]+Math.sin(t*2+i)*u*.05,p[1]-u*(.3+ph*.5),u*(.05+ph*.06),0,6.283);c.fill()}}};
 const shelf=(x0,x1,z,items)=>{B(x0,.02,x1,.24,z,z+.06,'#8a5a36','#7a4b2e','#6a4126');items.forEach((col,i)=>{const p=Rs(x0+.15+i*(x1-x0-.3)/Math.max(1,items.length-1),.13,z+.06);if(i%2)cyl(c,p[0],p[1],u*.07,u*.18,'#f2ead6',col);else el(c,p[0],p[1]-u*.08,u*.09,u*.09,col)})};
 if(lv===0){B(1.98,.12,2.92,.78,0,.52,'#b06448','#a05a40','#7a3c2a');for(const z of[.17,.34])ln(c,Rs(1.98,.78,z),Rs(2.92,.78,z),'rgba(60,25,15,.4)',LW*.5);for(const x of[2.3,2.62])ln(c,Rs(x,.78,0),Rs(x,.78,.52),'rgba(60,25,15,.3)',LW*.5);
  glow(2.45,.785,.08,.2,.3);B(1.95,.1,2.95,.8,.52,.58,'#8a8494','#7a7484','#5a5662');pot(2.45,.42,.58,'#2b2238',.2);ln(c,Rs(2.2,.2,.58),Rs(2.45,.42,1.15),'#2b2238',LW);ln(c,Rs(2.7,.2,.58),Rs(2.45,.42,1.15),'#2b2238',LW);
  shelf(2.0,2.9,1.45,['#c98f5a','#3e7a52','#fbfdff']);const lp=Rs(2.85,.03,1.3);ln(c,lp,[lp[0],lp[1]+u*.35],'#9aa0ad',LW*.8);el(c,lp[0],lp[1]+u*.38,u*.06,u*.04,'#9aa0ad',false);return}
 if(lv===1){legs(Rs,1.98,.14,2.92,.78,.14,'#2b2238');B(1.98,.14,2.92,.78,.14,.86,'#3a3640','#4a4652','#2e2a34');ln(c,Rs(1.98,.8,.84),Rs(2.92,.8,.84),'#c9ccd6',LW*1.1);
  pf(c,[Rs(2.05,.785,.25),Rs(2.5,.785,.25),Rs(2.5,.785,.62),Rs(2.05,.785,.62)],'#2e2a34');el(c,...Rs(2.42,.79,.45),u*.03,u*.03,'#e8c86a',false);glow(2.72,.785,.3,.13,.22);
  for(const x of[2.2,2.68]){const q=Rs(x,.45,.865);c.strokeStyle='#8a8494';c.lineWidth=LW;c.beginPath();c.ellipse(q[0],q[1],u*.17,u*.085,0,0,6.283);c.stroke()}pot(2.2,.45,.86,'#5a5662',.16);pipe(2.8,.25,.86);shelf(2.0,2.9,1.55,['#c98f5a','#3e7a52','#d9473e','#fbfdff']);return}
 B(1.86,.1,3.08,.84,0,.9,'#f2ead6','#e6dcc2','#cfc2a2');for(let z=.2;z<.9;z+=.22)ln(c,Rs(1.86,.84,z),Rs(3.08,.84,z),'rgba(47,111,143,.45)',LW*.6);for(let x=2.06;x<3.08;x+=.2)ln(c,Rs(x,.84,0),Rs(x,.84,.9),'rgba(47,111,143,.35)',LW*.5);
 B(1.84,.08,3.1,.86,.9,.98,'#3a3640','#4a4652','#2e2a34');ln(c,Rs(1.84,.93,.82),Rs(3.1,.93,.82),'#e8c86a',LW*1.4);glow(2.2,.845,.2,.16,.32);pf(c,[Rs(2.45,.845,.22),Rs(2.9,.845,.22),Rs(2.9,.845,.66),Rs(2.45,.845,.66)],'#4a4652');
 B(2.82,.16,3.06,.74,.98,1.22,'#b87333','#d08a4a','#a0602a');pot(2.15,.45,.98,'#b87333',.16);pot(2.5,.5,.98,'#3a3640',.14);pipe(2.0,.22,.98);
 if(lv>=3){for(let i=0;i<4;i++){const p=Rs(2.1+i*.26,.03,2.15);ln(c,p,[p[0],p[1]+u*.22],'#6a4126',LW*.8);c.beginPath();c.ellipse(p[0],p[1]+u*.36,u*.1,u*.1,0,0,6.283);c.fillStyle=i%2?'#c87a3a':'#b87333';c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.7;c.stroke()}
  ln(c,Rs(1.95,.03,2.15),Rs(3.05,.03,2.15),'#6a4126',LW*1.4);shelf(1.95,3.05,1.5,['#fbfdff','#2f6f8f','#fbfdff','#2f6f8f','#fbfdff'])}else shelf(2.0,2.9,1.55,['#c98f5a','#3e7a52','#fbfdff'])}
