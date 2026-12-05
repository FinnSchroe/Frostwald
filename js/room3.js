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
const herdHere=b=>BT[b.type].kind==='house'&&RV!=='kueche'&&RV!=='kammer'&&!(b.type==='gutshaus'&&RV!=='oben');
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

// Mehrere Zimmer gleichzeitig: jedes Zimmer bekommt ein eigenes Feld, das aktive ist gelb umrandet
let RPANELS=null;
function drawRooms(c,w,h,b,t,mode){const rs=BT[b.type].kind==='house'&&typeof roomsOf==='function'&&roomsOf(b);
 if(!rs||rs.length<2){RPANELS=null;drawRoom(c,w,h,b,t,mode);return}
 if(!rs.some(r=>r[0]===RVIEW))RVIEW=rs[0][0];const act=RVIEW,n=rs.length;RACT=act;
 const lay=n===2?[[0,0,1,.5],[0,.5,1,.5]]:n===3?[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]];
 const RH=[],keep={};RPANELS=[];c.clearRect(0,0,w,h);
 rs.forEach(([k,l],j)=>{const L0=lay[j]||lay[0],px=L0[0]*w,py=L0[1]*h,pw=L0[2]*w,ph=L0[3]*h;RVIEW=k;RPANELS.push({k,x:px,y:py,w:pw,h:ph});
  c.save();c.beginPath();c.rect(px,py,pw,ph);c.clip();c.translate(px,py);drawRoom(c,pw,ph,b,t,mode);
  c.font='600 12px Fredoka,sans-serif';const tw=c.measureText(tr(l)).width+14;const lx=pw-tw-6;c.fillStyle=k===act?'#ffcf4a':'rgba(255,253,245,.9)';c.beginPath();c.roundRect?c.roundRect(lx,6,tw,20,8):c.rect(lx,6,tw,20);c.fill();c.fillStyle='#2b2238';c.fillText(tr(l),lx+7,20);
  c.strokeStyle=k===act?'#ffcf4a':'rgba(255,255,255,.25)';c.lineWidth=k===act?3:1;c.strokeRect(1.5,1.5,pw-3,ph-3);c.restore();
  for(const q of RHIT)RH.push(Object.assign({},q,{x:q.x+px,y:q.y+py}));
  if(k===act){keep.I=IHIT.map(q=>Object.assign({},q,{x:q.x+px,y:q.y+py}));keep.B=BHIT.map(q=>Object.assign({},q,{x:q.x+px,y:q.y+py}));keep.F=FLOORM&&{u:FLOORM.u,ox:FLOORM.ox+px,oy:FLOORM.oy+py};keep.g=[RX,RY,BEDX,FURNMAX,RV]}});
 RVIEW=act;RHIT=RH;IHIT=keep.I||[];BHIT=keep.B||[];FLOORM=keep.F||null;if(keep.g)[RX,RY,BEDX,FURNMAX,RV]=keep.g}
const panelAt=(x,y)=>RPANELS&&RPANELS.find(p=>x>=p.x&&x<p.x+p.w&&y>=p.y&&y<p.y+p.h);
