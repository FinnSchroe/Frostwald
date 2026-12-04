function drawBeds(c,R,u,b,t,add,sleepers){const out=[];let x=BEDX,row=0;
 for(const bd of b.beds||[]){const wdt=bd.o.length>1?1.75:.95;if(x+wdt>RX-.05){x=BEDX;row++}if(row>2)break;const y0=[.15,2.25,4.35][row],x0=x,x1=x+wdt,y1=y0+1.85;x+=wdt+.2;
  const sl=sleepers.filter(p=>bd.o.includes(p.id));sl.forEach(p=>out.push(p.id));const own=bd.o.map(id=>S.p.find(p=>p.id===id)).filter(Boolean);
  const hp=R((x0+x1)/2,y1-.3,.6);BHIT.push({bd,x:hp[0],y:hp[1],sleep:sl.length>0});
  add(x1+y1-.5,()=>{const B=(a0,b0,a1,b1,z0,z1,tp,l,r)=>box(c,R,a0,b0,a1,b1,z0,z1,tp,l,r),L=bd.lvl,wood=['#c9a46a','#9a6a40','#7a4b2e','#5a3424'][L];
   if(L===0){B(x0,y0,x1,y1,0,.18,'#e3c98a','#d9bc78','#c4a660');for(let k=1;k<6;k++)ln(c,R(x0,y0+k*.3,.18),R(x1,y0+k*.3,.18),'rgba(120,90,30,.35)',LW*.5)}
   else{B(x0,y0,x1,y1,0,.45,null,wood,mix(wood,'#000000',.25));B(x0+.05,y0+.05,x1-.05,y1-.05,.45,.62,'#f6f2ea','#eee8dc','#d8d0c0');B(x0,y0-.08,x1,y0+.06,0,L>=2?1.25:.95,wood,wood,mix(wood,'#000000',.25))}
   const z=L?.62:.18;for(const[k,p]of own.entries()){const px=x0+(wdt/own.length)*(k+.5);el(c,...R(px,y0+.35,z+.08),u*.22,u*.1,'#fbfdff')}
   for(const[k,p]of own.entries()){const px0=x0+(wdt/own.length)*k+.05,px1=px0+wdt/own.length-.1,col=p?p.look.c:'#8fb6dd',asleep=sl.includes(p);
    if(asleep){const hd=R(px0+(px1-px0)/2,y0+.38,z+.18);el(c,hd[0],hd[1],u*.13,u*.12,'#f2c9a5');c.beginPath();c.ellipse(hd[0],hd[1]-u*.05,u*.14,u*.08,0,Math.PI,0);c.fillStyle=p.kid?p.look.h:p.look.r;c.fill()}
    B(px0,y0+(asleep?.55:.7),px1,y1-.08,z,z+(L>=2?.2:.1),L>=2?mix(col,'#ffffff',.55):col,mix(col,'#ffffff',L>=2?.45:0),mix(col,'#000000',.2))}
   if(L===3){for(const[a,b2]of[[x0,y1],[x1,y1],[x1,y0],[x0,y0]])ln(c,R(a,b2,0),R(a,b2,2.3),wood,LW*2.2);pf(c,[R(x0,y0,2.3),R(x1,y0,2.3),R(x1,y1,2.3),R(x0,y1,2.3)],'#8a2f4a');pf(c,[R(x0,y1,2.3),R(x1,y1,2.3),R(x1,y1,1.9),R(x0,y1,1.9)],'#9a3f5a')}
   if(own.length&&!sl.length){c.font=`500 ${u*.26}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.85)';const lp=R((x0+x1)/2,y1+.15,0);c.fillText(own.map(p=>p.first).join(' & '),lp[0],lp[1]+u*.3);c.textAlign='left'}})}
 return out}
function workRoom(c,R,u,b,t,n,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);workExtras(c,R,u,b,t,add,L);
 const lamp=(x,y)=>{const p=R(x,y,RZ-.6);ln(c,R(x,y,RZ),p,OUT,LW);pf(c,[[p[0]-u*.14,p[1]],[p[0]+u*.14,p[1]],[p[0]+u*.1,p[1]+u*.3],[p[0]-u*.1,p[1]+u*.3]],'#ffe7a0');pf(c,[[p[0]-u*.2,p[1]],[p[0],p[1]-u*.15],[p[0]+u*.2,p[1]]],'#3a3040');L.push([p[0],p[1]+u*.15,80,.9])};
 const barrelR=(x,y)=>add(x+y,()=>{const p=R(x,y,0);cyl(c,p[0],p[1],u*.28,u*.65,'#9a6a40','#7a4b2e');ln(c,[p[0]-u*.28,p[1]-u*.2],[p[0]+u*.28,p[1]-u*.2],OUT,LW*.6);ln(c,[p[0]-u*.28,p[1]-u*.45],[p[0]+u*.28,p[1]-u*.45],OUT,LW*.6)});
 const sackR=(x,y,col)=>add(x+y,()=>{const p=R(x,y,0);c.beginPath();c.moveTo(p[0]-u*.3,p[1]);c.quadraticCurveTo(p[0]-u*.38,p[1]-u*.5,p[0]-u*.1,p[1]-u*.65);c.lineTo(p[0]+u*.1,p[1]-u*.65);c.quadraticCurveTo(p[0]+u*.38,p[1]-u*.5,p[0]+u*.3,p[1]);c.closePath();c.fillStyle=col||'#d8c49a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()});
 const shelf=(x0,x1,items)=>add(x0,()=>{B(x0,.1,x1,.55,0,2.5,null,'#8a5a36','#6a4126');for(let z=.5;z<2.5;z+=.65){pf(c,[R(x0,.55,z),R(x1,.55,z),R(x1,.55,z+.06),R(x0,.55,z+.06)],'#5a3424');const k=Math.floor((x1-x0)/.32);for(let i=0;i<k;i++){const q=R(x0+.18+i*.32,.42,z+.06);items(q,i,z)}}});
 const table=(x0,y0,x1,y1,h,col,top)=>add(x1+y1,()=>{for(const[a,bb]of[[x0+.06,y1-.06],[x1-.06,y1-.06],[x1-.06,y0+.06]])ln(c,R(a,bb,0),R(a,bb,h),OUT,LW*1.8);B(x0,y0,x1,y1,h,h+.12,top||col,col,mix(col,'#000000',.25))});
 const jar=(q,col)=>{pf(c,[[q[0]-u*.09,q[1]],[q[0]+u*.09,q[1]],[q[0]+u*.09,q[1]-u*.28],[q[0]-u*.09,q[1]-u*.28]],col);el(c,q[0],q[1]-u*.3,u*.07,u*.03,'#fbfdff',false)};
 const fireAt=(x,y,z,r)=>{const f=R(x,y,z);c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(f[0]-u*r,f[1]);c.quadraticCurveTo(f[0],f[1]-u*(r*2.4+.1*Math.sin(t*9)),f[0]+u*r,f[1]);c.fill();c.fillStyle='#ffd56a';c.beginPath();c.moveTo(f[0]-u*r*.5,f[1]);c.quadraticCurveTo(f[0],f[1]-u*r*1.2,f[0]+u*r*.5,f[1]);c.fill();L.push([f[0],f[1]-u*.2,110,1,'#ff9a50'])};
 switch(b.type){
 case'hof':add(1,()=>{for(let i=0;i<3;i++)B(.2+i*.9,.2,1+i*.9,1,0,.8,'#e8c86a','#e3c066','#c9a44a');B(.6,.3,1.4,.9,.8,1.6,'#e8c86a','#e3c066','#c9a44a')});add(6,()=>{cyl(c,...R(5.3,3.6,0),u*.2,u*.5,'#c9ccd6','#9aa0ad');cyl(c,...R(5.6,3.2,0),u*.2,u*.5,'#c9ccd6','#9aa0ad')});lamp(3,2.5);break;
 case'schaefer':add(1,()=>{B(.2,.2,1.8,1,0,.8,'#e8c86a','#e3c066','#c9a44a')});for(const[x,y]of[[2.6,1.6],[3.8,1.4],[4.6,2.6],[3.2,2.8]])add(x+y,()=>{const p=R(x,y,0);c.save();c.translate(p[0],p[1]);c.scale(u/14,u/14);sheep(c,0,0,t,x);c.restore()});lamp(3,2.5);break;
 case'holzf':case'koehler':add(1.5,()=>{for(let i=0;i<4;i++)B(.2,.3+i*.05,2,1,i*.12,i*.12+.12,'#e0b57c','#d0a06a','#b08050')});for(const[x,y]of[[4.6,1.2],[5.2,1.8]])b.type==='koehler'?sackR(x,y,'#3a3238'):barrelR(x,y);
  add(0,()=>{for(let k=0;k<3;k++){const a=R(3.2+k*.5,0,2.2);ln(c,a,[a[0],a[1]+u*.9],'#7a4b2e',LW*2);pf(c,[[a[0]-u*.12,a[1]+u*.8],[a[0]+u*.12,a[1]+u*.7],[a[0]+u*.12,a[1]+u*1],[a[0]-u*.12,a[1]+u*1.05]],'#9aa0ad')}});lamp(3,2.5);break;
 case'fischer':add(0,()=>{const a=R(1,0,2.6),b2=R(5,0,2.6);c.strokeStyle='rgba(60,60,80,.6)';c.lineWidth=1;for(let k=0;k<8;k++){const p=lerp(a,b2,k/8),q=lerp(a,b2,(k+1)/8);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+u*.8,q[0],q[1]);c.stroke()}});
  table(2.2,2.4,4,3.3,.85,'#9a6a40');add(6.4,()=>{for(let k=0;k<4;k++){const q=R(2.6+k*.4,2.8,1);el(c,q[0],q[1]-u*.05,u*.2,u*.07,'#b7c8da')}});barrelR(5.2,1.2);barrelR(5.5,1.8);lamp(3,2.8);break;
 case'imker':shelf(.6,3.2,(q,i)=>{if(i%2)jar(q,'#e3a32b');else{c.save();c.translate(q[0],q[1]);c.scale(u/24,u/24);skep(c,0,0);c.restore()}});table(3.4,2.4,5,3.3,.85,'#9a6a40');add(6.6,()=>{for(let k=0;k<4;k++)jar(R(3.7+k*.35,2.85,.97),'#e3a32b')});lamp(3,2.5);break;
 case'muehle':add(3,()=>{const p=R(2.8,1.8,0);cyl(c,p[0],p[1],u*.9,u*.5,'#9a94a0','#8a8490');cyl(c,p[0],p[1]-u*.5,u*.8,u*.35,'#b6b0bc','#a6a0ac');const q=R(2.8,1.8,.85);c.save();c.translate(q[0],q[1]);c.rotate(t*.8);ln(c,[-u*.6,0],[u*.6,0],'#5a3424',LW*2);c.restore()});
  for(const[x,y]of[[4.6,1],[5.1,1.6],[4.8,2.3],[1,3.6]])sackR(x,y);lamp(3,2.5);break;
 case'baecker':add(1,()=>{B(.15,.15,1.6,1.4,0,2.2,null,'#b45a42','#8a3f2e');pf(c,[R(.15,.15,2.2),R(1.6,.15,2.2),R(1.6,1.4,2.2),R(.15,1.4,2.2)],'#9a4a36');pf(c,[R(1.6,.4,.5),R(1.6,1.1,.5),R(1.6,1.1,1.2),R(1.6,.4,1.2)],'#ff9a3a');L.push([...R(1.6,.75,.85),90,1,'#ffa050'])});
  add(5.5,()=>{B(2.4,3.2,5.6,3.8,0,1.1,'#f6f0e6','#c08a5a','#a06a40');for(let i=0;i<7;i++){const p=R(2.7+i*.42,3.5,1.18);el(c,p[0],p[1],u*.17,u*.09,i%2?'#d89a4a':'#c07a32')}});
  shelf(3.5,5.6,(q,i)=>el(c,q[0],q[1]-u*.08,u*.12,u*.08,'#d89a4a'));break;
 case'schmiede':add(1.2,()=>{B(.15,.15,1.5,1.3,0,1,'#2b2238','#8a4a3a','#6a3428');fireAt(.8,.7,1,.35);B(.4,.4,1.2,1.1,1.8,RZ,null,'#7a4a3a','#5a3428')});
  add(4.4,()=>{const p=R(3,2.4,0);box(c,R,2.75,2.2,3.25,2.6,0,.55,'#5a5662','#4a4652','#3a3642');pf(c,[R(2.5,2.25,.55),R(3.5,2.25,.55),R(3.6,2.55,.75),R(2.6,2.55,.75)],'#5a5662');B(2.6,2.25,3.5,2.55,.55,.75,'#6a6672','#5a5662','#4a4652')});
  add(0,()=>{for(let k=0;k<5;k++){const a=R(3.4+k*.4,0,2.3);ln(c,a,[a[0],a[1]+u*.7],OUT,LW*1.4);c.strokeStyle='#5a5662';c.lineWidth=LW*1.6;c.beginPath();c.arc(a[0],a[1]+u*.85,u*.12,0,Math.PI*1.3);c.stroke()}});barrelR(5.3,3.6);break;
 case'saege':add(3.5,()=>{B(1.5,1.6,4.5,2.4,0,.9,'#c08a5a','#a06a40','#7a4b2e');const d=R(3,2.4,1.2);el(c,d[0],d[1],u*.5,u*.5,'#c9ccd6');c.save();c.translate(d[0],d[1]);c.rotate(t*8);for(let i=0;i<12;i++){c.rotate(.52);c.fillStyle=OUT;c.fillRect(u*.45,-1,u*.08,2)}c.restore();
  B(1.6,1.75,4.4,2.25,.9,1.25,null,'#8a5a38','#6a4126');el(c,...R(4.4,2,1.07),u*.12,u*.18,'#e0b57c')});add(1.5,()=>{for(let i=0;i<4;i++)B(.2,.3+i*.05,2,1,i*.12,i*.12+.12,'#e0b57c','#d0a06a','#b08050')});lamp(3,2);break;
 case'schreiner':table(1.6,1.8,4.2,2.6,.9,'#b08050','#d6b08a');add(5,()=>{B(4.6,3.2,5.2,3.8,0,.6,'#c49a6a','#a07a4e','#7a5a3a');B(4.6,3.2,4.7,3.8,.6,1.4,'#c49a6a','#a07a4e','#7a5a3a')});barrelR(1,4);barrelR(1.6,4.4);
  add(0,()=>{for(let k=0;k<6;k++){const a=R(1+k*.5,0,2.3);ln(c,a,[a[0],a[1]+u*.6],'#7a4b2e',LW*1.6)}});lamp(3,2.2);break;
 case'toepfer':add(1.4,()=>{const p=R(1,1,0);c.beginPath();c.ellipse(p[0],p[1],u*.9,u*.45,0,0,Math.PI);c.quadraticCurveTo(p[0]+u*.9,p[1]-u*1.8,p[0],p[1]-u*1.9);c.quadraticCurveTo(p[0]-u*.9,p[1]-u*1.8,p[0]-u*.9,p[1]);c.fillStyle='#b45a42';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,p[0]+u*.3,p[1]-u*.4,u*.22,u*.22,'#ff9a3a',false);L.push([p[0]+u*.3,p[1]-u*.4,80,1,'#ff9a50'])});
  add(5,()=>{const p=R(3.2,2.4,0);cyl(c,p[0],p[1],u*.35,u*.55,'#8a5a38','#7a4b2e');const q=R(3.2,2.4,.6);cyl(c,q[0],q[1],u*.12,u*(.25+.03*Math.sin(t*4)),'#b45a42','#9a4a36')});
  shelf(3.6,5.6,(q,i)=>{c.fillStyle=['#b45a42','#d9a848','#8a5a38','#3f6596'][i%4];c.beginPath();c.ellipse(q[0],q[1]-u*.14,u*.1,u*.15,0,0,6.283);c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.6;c.stroke()});break;
 case'kraemer':case'apotheke':shelf(.3,5.8,(q,i)=>b.type==='apotheke'?jar(q,['#fbfdff','#3e7a52','#c98f2b','#8fb6dd'][i%4]):pf(c,[[q[0]-u*.12,q[1]],[q[0]+u*.12,q[1]],[q[0]+u*.12,q[1]-u*.3],[q[0]-u*.12,q[1]-u*.3]],['#b8433a','#c98f2b','#3f6596','#e8dcc0','#3e7a52'][i%5]));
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
 case'post':add(5.5,()=>{B(1.2,3.1,5,3.7,0,1.2,'#f6f0e6','#2f4364','#22355a');for(let i=0;i<8;i++)ln(c,R(1.3+i*.47,3.4,1.2),R(1.3+i*.47,3.4,2.2),'#c9ccd6',LW)});
  add(1.5,()=>{B(.12,.12,.6,4,0,2.4,null,'#c08a5a','#a06a40');for(let y=.3;y<4;y+=.4)for(let z=.3;z<2.4;z+=.4)pf(c,[R(.6,y,z),R(.6,y+.3,z),R(.6,y+.3,z+.25),R(.6,y,z+.25)],hsh(y,z)<.5?'#fbfdff':'#e8dcc0')});
  add(4,()=>{B(3.6,.6,4.4,1.2,0,.5,'#c08a5a','#b07a4e','#8a5a38');B(4.6,.8,5.2,1.3,0,.4,'#c08a5a','#b07a4e','#8a5a38')});lamp(3,2.5);break;
 case'gasthaus':add(1.6,()=>{B(.15,.3,1.2,3.6,0,1.2,'#8a5a36','#7a4b2e','#5a3424');for(let i=0;i<4;i++){const p=R(.7,1.2+i*.6,1.2);cyl(c,p[0],p[1],u*.09,u*.22,'#ffd56a','#fbfdff')}});
  add(0,()=>{const p=R(3.5,0,2.4);el(c,p[0],p[1],u*.22,u*.26,'#8a5a36');for(const s of[-1,1]){ln(c,[p[0]+s*u*.1,p[1]-u*.2],[p[0]+s*u*.45,p[1]-u*.7],'#e8dcc0',LW*1.8);ln(c,[p[0]+s*u*.3,p[1]-u*.45],[p[0]+s*u*.15,p[1]-u*.7],'#e8dcc0',LW*1.4)}});
  for(const[x,y]of[[3,2.4],[4.6,3.6]])add(x+y,()=>{el(c,...R(x,y,.9),u*.5,u*.25,'#a06a40');ln(c,R(x,y,0),R(x,y,.85),OUT,LW*2.4);const m=R(x,y,.95);cyl(c,m[0]-u*.15,m[1],u*.08,u*.2,'#ffd56a','#fbfdff')});lamp(3,2.4);break;
 case'tanzsaal':add(1.5,()=>{B(.1,.1,2.6,1.5,0,.5,'#8a2f4a','#7a2a42','#5a1f30');const d=R(.9,.8,.5);c.fillStyle='#8a5236';c.beginPath();c.ellipse(d[0],d[1]-u*.6,u*.22,u*.5,0,0,6.283);c.fill();c.strokeStyle=OUT;c.stroke();ln(c,[d[0],d[1]-u*1.1],[d[0],d[1]-u*1.6],OUT,LW*1.4);
  const dr=R(1.9,.8,.5);cyl(c,dr[0],dr[1],u*.25,u*.3,'#fbfdff','#e8dcc0');const nt=R(1.4,.8,1.8+((t*.6)%1)*.8);c.font=`${u*.35}px serif`;c.fillStyle=`rgba(255,200,230,${1-(t*.6)%1})`;c.fillText('♫',nt[0],nt[1])});
  for(let i=0;i<3;i++){const p=R(1.5+i*1.4,2.5,RZ-.1);L.push([p[0],p[1]+u*1.5,100,.6+.3*Math.sin(t*2+i),'#ffd080'])}lamp(2,2.5);lamp(4.5,2.5);break;
 case'kirche':add(1,()=>{B(2.4,.3,3.6,.9,0,.9,'#f6f0e6','#e8dcc0','#cbbd9c');for(const a of[2.6,3.4]){const p=R(a,.6,.9);ln(c,p,[p[0],p[1]-u*.35],'#f6f0dc',LW*2);el(c,p[0],p[1]-u*.42,u*.04,u*.07,'#ffd56a',false);L.push([p[0],p[1]-u*.4,60,1])}
   const cr=R(3,0,2.4);ln(c,cr,[cr[0],cr[1]+u*.8],'#c98f2b',LW*2.4);ln(c,[cr[0]-u*.25,cr[1]+u*.25],[cr[0]+u*.25,cr[1]+u*.25],'#c98f2b',LW*2.4)});
  for(let r=0;r<3;r++)for(const x0 of[1,3.6]){const y=1.9+r*.9;add(x0+y+1,()=>{B(x0,y,x0+1.6,y+.4,.4,.55,'#8a5a36','#7a4b2e','#5a3424');B(x0,y+.3,x0+1.6,y+.45,.4,1.1,'#8a5a36','#7a4b2e','#5a3424')})}break;
 case'eislauf':add(0,()=>{for(let i=0;i<6;i++){const a=R(.4+i*1,0,2.4);el(c,a[0],a[1],u*.09,u*.13,'#ffe08a',false);L.push([a[0],a[1],50,.8])}});break;
 }}

function cow(c,R,u,x,y,t){const p=R(x,y,0);c.save();c.translate(p[0],p[1]);const s=u/30;c.scale(s,s);
 for(const lx of[-12,-6,8,14])ln(c,[lx,-12],[lx,0],OUT,4);pf(c,[[-18,-26],[18,-26],[20,-12],[-18,-12]],'#fbfdff');el(c,-6,-20,5,4,'#2b2238',false);el(c,8,-17,4,3,'#2b2238',false);
 const hb=Math.sin(t*1.5)*1.5;pf(c,[[18,-30+hb],[28,-28+hb],[28,-18+hb],[18,-18+hb]],'#fbfdff');el(c,26,-19+hb,4,3,'#f2b8c0');el(c,21,-26+hb,1,1,OUT,false);ln(c,[19,-30+hb],[17,-34+hb],'#e8dcc0',2);c.restore()}

function workExtras(c,R,u,b,t,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);const w=upLvl(b,'werkzeug'),lg=upLvl(b,'lager'),li=upLvl(b,'licht');
 if(w)add(0,()=>{pf(c,[R(0,.4,1.2),R(0,.4+w*.7,1.2),R(0,.4+w*.7,2.4),R(0,.4,2.4)],'#8a5a36');for(let k=0;k<w*3;k++){const a=R(0,.55+k*.22,2.3);ln(c,a,[a[0],a[1]+u*.6],'#7a4b2e',LW*1.6);el(c,a[0],a[1]+u*.65,u*.08,u*.05,'#9aa0ad',false)}});
 for(let k=0;k<lg;k++)add(.8+4.3+k*.1,()=>{B(.3+k*.05,4.1,.95+k*.05,4.7,k*.55,k*.55+.55,'#c9a46a','#b08050','#8a6038');ln(c,R(.3+k*.05,4.7,k*.55),R(.95+k*.05,4.7,k*.55+.55),'rgba(0,0,0,.25)',LW*.6)});
 for(let k=0;k<li;k++){const x=1.2+k*1.6,p=R(x,1.2,RZ-.7);add(9,()=>{ln(c,R(x,1.2,RZ),p,OUT,LW);pf(c,[[p[0]-u*.12,p[1]],[p[0]+u*.12,p[1]],[p[0]+u*.08,p[1]+u*.25],[p[0]-u*.08,p[1]+u*.25]],'#ffe7a0')});L.push([p[0],p[1]+u*.12,70,.8])}
 const an=b.animals||[],out=onPasture(b);if(out&&an.length){add(20,()=>{c.font=`500 ${Math.max(12,u*.3)}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.75)';const p=R(3.4,3.9,0);c.fillText(tr('Die Tiere grasen draußen auf der Koppel'),p[0],p[1]);c.textAlign='left'})}
 else an.slice(0,8).forEach((a,k)=>{const x=1.5+(k%4)*1.15,y=k<4?2.6:3.7;add(x+y,()=>{const p=R(x,y,0);if(a.t==='kuh'){cow(c,R,u,x,y,t+k)}else animal(c,a.t,p[0],p[1],u/26,t,k);if(a.n){c.font=`500 ${Math.max(10,u*.22)}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.8)';c.fillText(a.n,p[0],p[1]+u*.35);c.textAlign='left'}})})}
