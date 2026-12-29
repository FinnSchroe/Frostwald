function cow(c,R,u,x,y,t){const p=R(x,y,0);c.save();c.translate(p[0],p[1]);const s=u/30;c.scale(s,s);
 for(const lx of[-12,-6,8,14])ln(c,[lx,-12],[lx,0],OUT,4);pf(c,[[-18,-26],[18,-26],[20,-12],[-18,-12]],'#fbfdff');el(c,-6,-20,5,4,'#2b2238',false);el(c,8,-17,4,3,'#2b2238',false);
 const hb=Math.sin(t*1.5)*1.5;pf(c,[[18,-30+hb],[28,-28+hb],[28,-18+hb],[18,-18+hb]],'#fbfdff');el(c,26,-19+hb,4,3,'#f2b8c0');el(c,21,-26+hb,1,1,OUT,false);ln(c,[19,-30+hb],[17,-34+hb],'#e8dcc0',2);c.restore()}

function workExtras(c,R,u,b,t,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);const w=upLvl(b,'werkzeug'),lg=upLvl(b,'lager'),li=upLvl(b,'licht');
 if(w&&b.type==='baecker')add(0,()=>{// 6.25: in der Backstube hängt das Werkzeug an der Rückwand links vom Fenster (links steht der Ofen)
  pf(c,[R(.2,0,1.25),R(1.35,0,1.25),R(1.35,0,2.3),R(.2,0,2.3)],'#8a5a36');for(let k=0;k<Math.min(5,w*2);k++){const a=R(.35+k*.23,0,2.2);ln(c,a,[a[0],a[1]+u*.55],'#7a4b2e',LW*1.6);k%2?el(c,a[0],a[1]+u*.6,u*.09,u*.06,'#c99a62',false):pf(c,[[a[0]-u*.08,a[1]+u*.5],[a[0]+u*.08,a[1]+u*.5],[a[0]+u*.06,a[1]+u*.75],[a[0]-u*.06,a[1]+u*.75]],'#d6b08a')}});
 else if(w)add(0,()=>{pf(c,[R(0,.4,1.2),R(0,.4+w*.7,1.2),R(0,.4+w*.7,2.4),R(0,.4,2.4)],'#8a5a36');for(let k=0;k<w*3;k++){const a=R(0,.55+k*.22,2.3);ln(c,a,[a[0],a[1]+u*.6],'#7a4b2e',LW*1.6);el(c,a[0],a[1]+u*.65,u*.08,u*.05,'#9aa0ad',false)}});
 for(let k=0;k<lg;k++)add(RX-.9+.6+k*.1,()=>{const x0=RX-1.05+k*.04;B(x0,.15,x0+.75,.75,k*.55,k*.55+.55,'#c9a46a','#b08050','#8a6038');ln(c,R(x0,.75,k*.55),R(x0+.75,.75,k*.55+.55),'rgba(0,0,0,.25)',LW*.6)});
 for(let k=0;k<li;k++){const x=1.2+k*1.6,p=R(x,1.2,RZ-.7);add(9,()=>{ln(c,R(x,1.2,RZ),p,OUT,LW);pf(c,[[p[0]-u*.12,p[1]],[p[0]+u*.12,p[1]],[p[0]+u*.08,p[1]+u*.25],[p[0]-u*.08,p[1]+u*.25]],'#ffe7a0')});L.push([p[0],p[1]+u*.12,70,.8])}
 const an=b.animals||[],sl=animIn(b).slice(0,20);if(an.length&&!sl.length&&onPasture(b)){add(20,()=>{c.font=`500 ${Math.max(12,u*.3)}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.75)';const p=R(3.4,3.9,0);c.fillText(tr('Die Tiere grasen draußen auf der Koppel'),p[0],p[1]);c.textAlign='left'})}
 else{const zz=animAsleep();sl.forEach((a,k)=>{const[x0,y0,bx]=animSlot(b,sl,k),wr=bx?.06:.3,w=zz?[x0,y0,1,false]:wanderPos(b.id*17+k*5,t*.8,x0-wr,x0+wr,y0-wr,y0+wr),x=w[0],y=w[1];add(x+y+(bx?(b.type==='schaefer'?.55:1):0),()=>{if(bx){R(x-.45,y-.2,0);R(x+.45,y+.2,1)}const p=R(x,y,0);animal(c,a.t,p[0],p[1],a.t==='kuh'?u/21:u/26,zz?0:t,k,(RMIR?-w[2]:w[2]),w[3]);// 6.89 (Finn): Kuh drinnen wie draußen (vorher eine eckige eigene Kuh)
if(a.n){c.font=`500 ${Math.max(10,u*.22)}px Fredoka,sans-serif`;c.textAlign='center';c.fillStyle='rgba(43,34,56,.8)';c.fillText(a.n,p[0],p[1]+u*.35);c.textAlign='left'}})})}}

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
function kitchen(c,R,u,b,t,n,add,L,kg){const B=(a,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a,b0,a1,b1,z0,z1,tp,l,rr);
 if(kg){// 6.83 (Finn): Kindergarten-Küche: eiserner Herd auf Füßen mit Ofenrohr, Backofentür und Feuerloch, Anrichte mit Tellerreihe und Lätzchen (vorher eine graue Kiste mit oranger Glut)
  
  const fire=(gNow()%24)>=8&&(gNow()%24)<13.5,fl=.6+.25*Math.sin(t*9);
  add(1,()=>{for(const[a2,b2]of[[.32,1.08],[2.0,1.08],[2.0,.3]])ln(c,R(a2,b2,0),R(a2,b2,.18),OUT,LW*2);B(.25,.22,2.08,1.12,.18,.92,'#3a3640','#4a4652','#2e2a34');B(.22,.19,2.11,1.15,.92,1.0,'#5a5662','#4a4652','#3a3640');ln(c,R(.25,1.16,.86),R(2.08,1.16,.86),'#c9ccd6',LW*1.2);
   pf(c,[R(.4,1.125,.3),R(1.05,1.125,.3),R(1.05,1.125,.75),R(.4,1.125,.75)],'#2e2a34');el(c,...R(.95,1.13,.53),u*.035,u*.035,'#e8c86a',false);pf(c,[R(1.3,1.125,.42),R(1.85,1.125,.42),R(1.85,1.125,.72),R(1.3,1.125,.72)],'#1e1a24');
   if(fire){const q=R(1.57,1.13,.55);c.fillStyle=`rgba(255,${140+fl*80|0},50,.95)`;c.beginPath();c.ellipse(q[0],q[1],u*.18,u*.08,0,0,6.283);c.fill();L.push([q[0],q[1],70,.8+fl*.2,'#ffa050'])}
   for(const[x,y]of[[.75,.65],[1.55,.65]]){const q=R(x,y,1.0);c.strokeStyle='#8a8494';c.lineWidth=LW;c.beginPath();c.ellipse(q[0],q[1],u*.24,u*.12,0,0,6.283);c.stroke()}
   const k=R(.75,.65,1.0);cyl(c,k[0],k[1],u*.24,u*.3,'#8a8f9a','#a6aab4');ln(c,[k[0]-u*.24,k[1]-u*.24],[k[0]-u*.36,k[1]-u*.18],OUT,LW*1.4);ln(c,[k[0]+u*.24,k[1]-u*.24],[k[0]+u*.36,k[1]-u*.18],OUT,LW*1.4);
   if(fire)for(let i=0;i<3;i++){const f=(t*.5+i/3)%1;c.globalAlpha=.5*(1-f);el(c,k[0]+Math.sin(t+i)*u*.08,k[1]-u*(.4+f*.8),u*(.08+f*.12),u*(.06+f*.08),'#ffffff',false);c.globalAlpha=1}
   
   const a=R(1.85,.35,1.0),e=R(1.85,.35,RZ);ln(c,a,e,OUT,u*.2);ln(c,a,e,'#4a4652',u*.14)});
  {const AX=[3.3,4.4,2.4].find(x=>!doorHit(x,.05,x+1.4,.7))??3.3,dx=AX-3.3,R0=R;add(4.7+dx+.6,()=>{const R=(x,y,z)=>R0(x+dx,y,z),B=(a,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a,b0,a1,b1,z0,z1,tp,l,rr);R(3.3,.12,0);R(4.7,.6,1.35);B(3.3,.12,4.7,.6,0,.85,'#a8784e','#8a5a38','#7a4b2e');B(3.27,.09,4.73,.63,.85,.92,'#c99a66','#a87a4e','#8a5a38');for(const x of[3.65,4.35])pf(c,[R(x-.25,.605,.15),R(x+.25,.605,.15),R(x+.25,.605,.7),R(x-.25,.605,.7)],'#9a6a40');
   for(let k=0;k<5;k++){const q=R(3.5+k*.25,.3,.92);el(c,q[0],q[1]-u*.18,u*.1,u*.18,['#fbfdff','#e8f0f8'][k%2]);el(c,q[0],q[1]-u*.18,u*.055,u*.1,'#d8e2ec',false)}ln(c,R(3.35,.42,1.05),R(4.65,.42,1.05),'#8a5a38',LW*1.4);
   for(let k=0;k<3;k++){const x=3.55+k*.45,cl=['#e8b84a','#9ec3d8','#d9473e'][k];el(c,...R(x,.62,.86),u*.02,u*.02,'#3a3040',false);pf(c,[R(x-.1,.625,.83),R(x+.1,.625,.83),R(x+.11,.625,.55),R(x,.625,.48),R(x-.11,.625,.55)],cl)}})}}
 else add(1,()=>{B(.15,.15,2.2,1.2,0,1.0,'#9a94a0','#a6a0ac','#8a8490');B(.25,.2,2.1,1.1,1.0,1.1,'#3a3640','#4a4652','#2e2a34');const f=R(1.15,1.2,.45);c.fillStyle='#2b2238';c.fillRect(f[0]-u*.35,f[1]-u*.35,u*.7,u*.35);c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(f[0]-u*.25,f[1]-u*.02);c.quadraticCurveTo(f[0],f[1]-u*(.4+.06*Math.sin(t*9)),f[0]+u*.25,f[1]-u*.02);c.fill();L.push([f[0],f[1]-u*.15,90,1,'#ffa050']);
  const k=R(.8,.65,1.1);cyl(c,k[0],k[1],u*.2,u*.25,'#3a3640','#5a5662');ln(c,[k[0]+u*.2,k[1]-u*.15],[k[0]+u*.35,k[1]-u*.3],OUT,LW);const s=R(1.6,.65,1.1);cyl(c,s[0],s[1],u*.18,u*.2,'#b87333','#d08a4a');
  for(let i=0;i<3;i++){const q=R(.15,1.3+i*.06,1.6+i*.02);}ln(c,R(.6,.15,3.1),R(.6,.15,2.0),OUT,LW)});
 if(!(PLANO&&PLANO.part))add(0,()=>{const q=[R(0,1.6,2.0),R(0,3.6,2.0),R(0,3.6,2.06),R(0,1.6,2.06)];// 6.83: an einer halbhohen Trennwand schwebte das Regalpf(c,q,'#6a4126');for(let k=0;k<6;k++){const p=R(0,1.75+k*.32,2.06);if(k%2)cyl(c,p[0],p[1],u*.1,u*.14,'#f2ead6','#3e7a52');else el(c,p[0],p[1]-u*.12,u*.12,u*.12,'#fbfdff')}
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

// Mehrere Zimmer gleichzeitig: jedes Zimmer bekommt ein eigenes Feld, das aktive ist gelb umrandet
let RPANELS=null,PLANO=null;
// Mehrere Räume eines Stockwerks: nebeneinander wie im Grundriss, Zwischenwände halbhoch; Stockwerk über die Knöpfe am Rand
const roomDim=(b,k)=>talRoomDim(b,k)?talRoomDim(b,k):b&&b.type==='rathaus'?({buero:[4.5,4],rat:[6,4],ball:[10.5,8]}[k]||[10.5,8]):b&&b.type==='gasthaus'?(k==='one'?[10.5,8]:[5.25,4]):b&&b.type==='villa'&&(k==='stube'||k==='kammer'||k==='veranda')?{stube:[8,6.6],kammer:[7,6.6],veranda:[15,2.8]}[k]:k==='garderobe'?[3,7]:k==='flur'?[3,6]:k==='treppe'||k==='treppe2'?[3.4,6]:k==='biblio'||k==='gast'?[6,6]:k==='g1'||k==='g2'?[9,7]:isCare(b)&&k==='kueche'?[6,7]:k==='stube'?[7,6]:k==='kammer'?[7,6.6]:k==='kueche'?[6,5]:k==='oben'||k==='one'?[9,6.4]:[6,5];
const PSEUDO=new Set(['flur','treppe','treppe2','biblio','gast','garderobe','veranda']);
// Was in einem Stockwerk nebeneinander liegt: Fachwerk mit Treppenhaus je Etage, geteiltes Gutshaus mit Flur zwischen den Wohnungen, ungeteiltes mit Bibliothek und Gästezimmer
function planOf(b,rs,k){if(b.type==='fachwerk')return k==='oben'?[['treppe2','Treppenhaus'],...rs.filter(r=>r[0]==='oben')]:[['treppe','Treppenhaus'],...rs.filter(r=>r[0]!=='oben')];
 if(b.type==='gutshaus'){const w1=rs.filter(r=>r[0]!=='oben');return b.split?[...w1,['flur','Flur'],...rs.filter(r=>r[0]==='oben')]:[...w1,['biblio','Bibliothek'],['gast','Gästezimmer']]}
 if(isCare(b)&&rs.length>2)return[...rs,['garderobe','Garderobe']];
 return k==='oben'?rs.filter(r=>r[0]==='oben'):rs.filter(r=>r[0]!=='oben')}
let RLABR=null,RTXT=null; // Texte im Grundriss erst nach allen Räumen zeichnen, sonst decken die Wände des Nachbarraums sie ab
function drawRooms(c,w,h,b,t,mode){const rs=(DB(b).kind==='house'||isCare(b)||b.type==='gasthaus'||b.type==='rathaus'||TALROOMS[b.type])&&typeof roomsOf==='function'&&roomsOf(b);PLANO=null;
 if(!rs||rs.length<2){RPANELS=null;drawRoom(c,w,h,b,t,mode);return}
 if(!rs.some(r=>r[0]===RVIEW))RVIEW=rs[0][0];const act=RVIEW,fl=planOf(b,rs,act);RACT=act;
 if(fl.length<2){RPANELS=null;drawRoom(c,w,h,b,t,mode);return}
 // Ab drei Räumen zwei Reihen; die kürzere Reihe wird am letzten Raum verlängert
 const L=planLayout(b,fl),X=L.X,Y=L.Y,zf=RZM;
 const wq=w-58,u0=Math.min(wq/(X+Y+.6),h/((X+Y)/2+RZ+1.4)),u=u0*zf,oy0=RZ*u0+(h-((X+Y)/2+RZ)*u0)/2+u0*.1;
 const ox=wq/2+(RMIR?(X-Y):(Y-X))*u/2+(zf>1?RPAN[0]:0),oy=h/2+(oy0+(X+Y)*u0/4-RZ*u0/2-h/2)*zf-(X+Y)*u/4+RZ*u/2+(zf>1?RPAN[1]:0)+u0*.25;
 const RH=[],keep={},Ls=[],labs=[];RPANELS=[];let nn=0;RTXT=[];
 L.items.forEach((it,j)=>{const k=it.k,l=it.l;PLANO={u,u0,ox,oy,xoff:it.x,yoff:it.y,RX:it.w,RY:it.d,part:it.x>0,partB:it.y>0,gx:it.gx,gxs:it.gxs,noDL:it.noDL,door:it.door,edgeR:it.edgeR,first:j===0,L:[]};RVIEW=k;drawRoom(c,w,h,b,t,mode);nn=PLANO.n||0;Ls.push(...PLANO.L);
  const P=(x,y,z)=>{const xx=x+it.x,yy=y+it.y,a=RMIR?[yy,xx]:[xx,yy];return[ox+(a[0]-a[1])*u,oy+(a[0]+a[1])*u/2-(z||0)*u]};
  const poly=[P(0,0),P(it.w,0),P(it.w,it.d),P(0,it.d)],xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);
  if(!PSEUDO.has(k)&&!isCare(b))RPANELS.push({k,poly,x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)});
  RH.push(...RHIT);if(k===act){keep.I=IHIT;keep.B=BHIT;keep.F=FLOORM;keep.g=[RX,RY,BEDX,FURNMAX,RV]}
  labs.push({k,l,p:it.y>0?P(it.w/2,it.d*.12,1.1):P(it.w/2,0,RZ+.45),poly})});
 PLANO=null;
 c.fillStyle=`rgba(20,20,60,${.42*nn})`;c.fillRect(0,0,w,h);
 if(nn>.05||Ls.length){c.globalCompositeOperation='lighter';for(const[x,y,r,s2,col]of Ls){const cc=col?hex(col):[255,180,100];const gr=c.createRadialGradient(x,y,0,x,y,r*u/30);gr.addColorStop(0,`rgba(${cc},${.35*s2})`);gr.addColorStop(1,`rgba(${cc},0)`);c.fillStyle=gr;c.fillRect(x-r*u/30,y-r*u/30,r*u/15,r*u/15)}c.globalCompositeOperation='source-over'}
 // 5.83 (Finn: Auswahl im Grundriss wirkte hässlich und im Kindergarten sinnlos): Räume sind nur in Wohnhäusern beim Einrichten oder bei den Betten anwählbar.
 // Dann bekommt der gewählte Raum eine feine Kante und ein gelbes Schild, sonst tragen alle Räume nur kleine, dezente Namensschilder.
 const T0=RTXT;RTXT=null;
 RLABR=[];const SEL=DB(b).kind==='house'&&typeof roomTab!=='undefined'&&(roomTab==='e'||roomTab==='b');
 for(const L0 of labs){const on=SEL&&L0.k===act;if(on){c.save();c.strokeStyle='rgba(255,207,74,.9)';c.lineWidth=2;c.lineJoin='round';c.setLineDash([7,5]);c.beginPath();L0.poly.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.stroke();c.restore()}
  c.font='600 11px Fredoka,sans-serif';const tx=tr(L0.l),tw=c.measureText(tx).width+12,lx=L0.p[0]-tw/2,ly=L0.p[1]-10;RLABR.push([lx,ly,tw,17]);c.fillStyle=on?'#ffcf4a':'rgba(36,28,52,.62)';c.beginPath();c.roundRect?c.roundRect(lx,ly,tw,17,6):c.rect(lx,ly,tw,17);c.fill();c.fillStyle=on?'#2b2238':'rgba(255,253,245,.92)';c.textAlign='left';c.fillText(tx,lx+6,ly+12.5)}
 for(const f of T0)if(f.pri)f();for(const f of T0)if(!f.pri)f();RLABR=null;
 RVIEW=act;RHIT=RH;IHIT=keep.I||[];BHIT=keep.B||[];FLOORM=keep.F||null;if(keep.g)[RX,RY,BEDX,FURNMAX,RV]=keep.g}
function planLayout(b,fl){const dm=fl.map(([k])=>roomDim(b,k)),n=fl.length,ent=fl.findIndex(r=>r[0]==='flur'||r[0]==='treppe'||r[0]==='treppe2');
 // 6.04 (Finn): Gasthaus mit Gaststube vorn und den beiden Gästekammern dahinter
 if(b.type==='rathaus'){const L=k=>(fl.find(r=>r[0]===k)||[k,k])[1];return{X:10.5,Y:12,items:[{k:'buero',l:L('buero'),x:0,y:0,w:4.5,d:4,door:false,edgeR:false,ri:0},{k:'rat',l:L('rat'),x:4.5,y:0,w:6,d:4,door:false,edgeR:true,ri:0},{k:'ball',l:L('ball'),x:0,y:4,w:10.5,d:8,door:true,edgeR:false,ri:1,gx:4.5}]}}
 if(TALROOMS[b.type])return talPlan(b,fl);
 if(b.type==='gasthaus'){const L=k=>(fl.find(r=>r[0]===k)||[k,k])[1],items=[{k:'gk1',l:L('gk1'),x:0,y:0,w:5.25,d:4,door:false,edgeR:false,ri:0},{k:'gk2',l:L('gk2'),x:5.25,y:0,w:5.25,d:4,door:false,edgeR:true,ri:0,noDL:true},{k:'one',l:L('one'),x:0,y:4,w:10.5,d:8,door:true,edgeR:false,ri:1,gx:5.25,gxs:[2.9,8.1]}];return{X:10.5,Y:12,items}}
 const gi=fl.map(r=>r[0]),care=isCare(b)&&gi.includes('g1')&&gi.includes('g2')&&gi.includes('garderobe');
 if(care){const bi=[gi.indexOf('g1'),gi.indexOf('g2')],fi=[gi.indexOf('garderobe'),gi.indexOf('kueche')],X=dm[bi[0]][0]+dm[bi[1]][0],D=[7,7],items=[];let x=0;
  bi.forEach((j,q)=>{items.push({k:fl[j][0],l:fl[j][1],x,y:0,w:dm[j][0],d:D[0],door:false,edgeR:q===1,ri:0});x+=dm[j][0]});x=0;const kw=dm[fi[1]][0];
  items.push({k:'garderobe',l:fl[fi[0]][1],x:0,y:D[0],w:X-kw,d:D[1],door:true,edgeR:false,ri:1});items.push({k:'kueche',l:fl[fi[1]][1],x:X-kw,y:D[0],w:kw,d:D[1],door:false,edgeR:false,ri:1});
  for(const it of items){if(!it.ri)continue;const bk=items.find(o=>!o.ri&&o.x<=it.x+.5&&o.x+o.w>it.x+.5);if(bk){const a=Math.max(it.x,bk.x),e=Math.min(it.x+it.w,bk.x+bk.w);it.gx=(a+e)/2-it.x}}return{X,Y:D[0]+D[1],items}}
 if(n<3){let x=0;const items=fl.map(([k,l],j)=>{const o={k,l,x,y:0,w:dm[j][0],d:Math.max(...dm.map(d=>d[1])),door:j===0,edgeR:j===n-1};x+=dm[j][0];return o});return{X:x,Y:items[0].d,items}}
 // beste Aufteilung: Breiten möglichst gleich, Küche/Flur/Gäste lieber vorn
 let best=null;const pref=k=>['kueche','flur','gast','treppe','treppe2'].includes(k)?1:0;
 for(let m=1;m<(1<<n)-1;m++){const back=[],front=[];for(let j=0;j<n;j++)(m>>j&1?back:front).push(j);if(Math.abs(back.length-front.length)>1)continue;
  const W1=back.reduce((s2,j)=>s2+dm[j][0],0),W2=front.reduce((s2,j)=>s2+dm[j][0],0);let c=Math.abs(W1-W2)-front.reduce((s2,j)=>s2+pref(fl[j][0])*1.5,0);if(ent>=0&&!back.includes(ent)&&front[0]!==ent)c+=30;if(ent>=0&&back.includes(ent)&&back[0]!==ent)c+=30;
  if(!best||c<best.c-1e-9)best={c,back,front}}
 const rows=[best.back,best.front],X=Math.max(...rows.map(r=>r.reduce((s2,j)=>s2+dm[j][0],0))),D=rows.map(r=>Math.max(...r.map(j=>dm[j][1]))),items=[];
 const dj=ent>=0?ent:best.back[0];
 rows.forEach((r,ri)=>{let x=0;const tot=r.reduce((s2,j)=>s2+dm[j][0],0);r.forEach((j,q)=>{const w=dm[j][0]+(q===r.length-1?X-tot:0);items.push({k:fl[j][0],l:fl[j][1],x,y:ri?D[0]:0,w,d:D[ri],door:j===dj,edgeR:ri===0&&q===r.length-1,ri});x+=w})});
 // Tür nach hinten: mitten in die Überlappung mit dem ersten Raum der hinteren Reihe
 for(const it of items){if(!it.ri)continue;const bk=items.find(o=>!o.ri&&o.x<=it.x+.5&&o.x+o.w>it.x+.5);if(bk){const a=Math.max(it.x,bk.x),e=Math.min(it.x+it.w,bk.x+bk.w);it.gx=(a+e)/2-it.x}}
 return{X,Y:D[0]+D[1],items}}
const pip=(x,y,P)=>{let inn=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inn=!inn}return inn};
const panelAt=(x,y)=>RPANELS&&RPANELS.find(p=>p.poly?pip(x,y,p.poly):x>=p.x&&x<p.x+p.w&&y>=p.y&&y<p.y+p.h);

// ---------- Kindergarten und Schule: Gruppenräume und Küche ----------
let CARESH=-1;
// 6.95: Schrift auf einer Wand: a,b = Bildpunkte der Grundlinie (Weltpunkte per R), immer von links nach rechts lesbar, passt in die Breite
function wTxt(c,a,b,txt,col,px,wt){if(b[0]<a[0])[a,b]=[b,a];const dx=b[0]-a[0];if(dx<2)return;c.save();c.translate((a[0]+b[0])/2,(a[1]+b[1])/2);c.transform(1,(b[1]-a[1])/dx,0,1,0,0);c.font=`${wt||400} ${px}px Fredoka,sans-serif`;c.fillStyle=col;c.textAlign='center';c.fillText(txt,0,0,dx*.94);c.restore()}
function careRoom(c,R,u,b,t,n,add,L,hr){const fpR=(x0,y0,x1,y1,z0,z1)=>{R(x0,y0,z0);R(x1,y1,z1)},B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),kg=b.type==='kindergarten',dow=Math.floor(gNow()/24)%7,meal=dow<5&&hr>=12&&hr<12.75,SN=SNO();
 const lamp=(x,y)=>{const p=R(x,y,RZ-.6);ln(c,R(x,y,RZ),p,OUT,LW);pf(c,[[p[0]-u*.14,p[1]],[p[0]+u*.14,p[1]],[p[0]+u*.1,p[1]+u*.3],[p[0]-u*.1,p[1]+u*.3]],'#ffe7a0');L.push([p[0],p[1]+u*.15,90,.9])};
 if(RV==='kueche'){kitchen(c,R,u,b,t,n,add,L,kg);const cook=dow<5&&hr>=10.5&&hr<12.3;
  if(kg){const G0=careGroups(b)[0],ta=G0&&G0.t&&A.get(G0.t.id);if(ta&&ta.hide&&!ta.path.length&&ta.key==='w'+b.id&&kgTeacher(hr,dow,performance.now()/1000,0).kit){const T=performance.now()/1000,x=1.75+Math.sin(T*.4)*.5,y=1.55,q=R(x,y,0);RHIT.push({p:G0.t,x:q[0],y:q[1]-u});add(x+y,()=>person(c,G0.t,q[0],q[1],u/13,'serve',t,false,0,true))}}
  add(2.6,()=>{const p=R(1.6,.7,kg?1.0:1.1);cyl(c,p[0],p[1],u*(kg?.3:.34),u*.42,'#5a5662','#7a7682');el(c,p[0],p[1]-u*.42,u*.34,u*.14,'#3a3640');if(cook)for(let k=0;k<3;k++){const f=(t*.5+k/3)%1;c.globalAlpha=.5*(1-f);el(c,p[0]+Math.sin(t+k)*u*.1,p[1]-u*(.5+f*.9),u*(.1+f*.15),u*(.08+f*.1),'#ffffff',false);c.globalAlpha=1}});
  for(const[x,y]of[[3.6,1.9],[4.6,1.9]])add(x+y,()=>{for(const[a,bb]of[[x-.55,y+.35],[x+.45,y+.35],[x+.45,y-.35]])ln(c,R(a,bb,0),R(a,bb,1),OUT,LW*1.8);B(x-.6,y-.4,x+.5,y+.4,1,1.1,'#c99a66','#a87a4e','#8a5a38')});
  add(6,()=>{for(let k=0;k<6;k++){const p=R(3.4+k*.06,1.8,1.12+k*.07);el(c,p[0],p[1],u*.2,u*.08,'#fbfdff')}for(let k=0;k<5;k++){const p=R(4.4+(k%3)*.25,1.7+(k>2?.3:0),1.1);el(c,p[0],p[1],u*.1,u*.05,'#e8dcc0')}});
  lamp(3,2.5);return 0}
 const gi=RV==='g2'?1:0,G=careGroups(b)[gi],per=CAREPER[b.type],hereP=p=>{const a=A.get(p.id);return!!(a&&a.hide&&!a.path.length&&(a.key===(kg?'kg'+b.id:'s')||a.key==='kj'+b.id))};
 // Wand: Bilder bzw. Tafel, Regal, Garderobe (Raum 9 × 7)
 const WB=!(PLANO&&PLANO.partB);
 if(kg){if(WB)add(0,()=>{for(let k=0;k<5;k++){const x=3.3+k*1.1,// 6.95 (Finn: nichts vor dem Fenster): Kinderbilder erst rechts vom Fenster (x 1.5 bis 3.0)
  W=(dx,dz)=>R(x+dx,.01,1.4+dz),S=(a,b2,col,w)=>ln(c,W(...a),W(...b2),col,LW*(w||1.3));pf(c,[R(x,0,1.4),R(x+.8,0,1.4),R(x+.8,0,2.1),R(x,0,2.1)],'#fbfdff');el(c,...R(x+.4,.01,2.1),u*.035,u*.035,'#d9473e',false);// 6.83: echte Kindermalereien statt eines Farbpunkts
  const g=(k+(b.id||0))%5;S([.06,.08],[.74,.1],'#5f9f46',1.6);
  if(g===0){pf(c,[W(.2,.1),W(.55,.1),W(.55,.36),W(.2,.36)],'#e8945a',false);pf(c,[W(.15,.36),W(.6,.36),W(.38,.56)],'#d9473e',false);pf(c,[W(.33,.1),W(.42,.1),W(.42,.24),W(.33,.24)],'#7a4b2e',false);el(c,...W(.66,.58),u*.06,u*.06,'#e8b84a',false)}
  else if(g===1){const q=W(.4,.42);el(c,q[0],q[1],u*.13,u*.13,'#e8b84a',false);for(let i=0;i<8;i++){const a2=i*.785;S([.4+Math.cos(a2)*.14,.42+Math.sin(a2)*.14],[.4+Math.cos(a2)*.24,.42+Math.sin(a2)*.24],'#e8b84a',1.1)}}
  else if(g===2){S([.4,.1],[.4,.3],'#7a4b2e',3);const q=W(.4,.42);el(c,q[0],q[1],u*.2,u*.16,'#3e8a3a',false);for(const[dx,dz]of[[.33,.45],[.47,.38],[.42,.5]])el(c,...W(dx,dz),u*.03,u*.03,'#d9473e',false)}
  else if(g===3){const h=W(.4,.5);el(c,h[0],h[1],u*.07,u*.07,'#f2c9a5',false);c.strokeStyle='#2b2238';c.lineWidth=LW*.8;c.beginPath();c.arc(h[0],h[1],u*.07,0,6.283);c.stroke();S([.4,.43],[.4,.24],'#2b2238',1.1);S([.26,.38],[.54,.38],'#2b2238',1.1);S([.4,.24],[.3,.1],'#2b2238',1.1);S([.4,.24],[.5,.1],'#2b2238',1.1);S([.58,.46],[.62,.6],'#d9473e',1)}
  else{for(const[dx,col]of[[.25,'#d9473e'],[.55,'#8a5ab0']]){S([dx,.1],[dx,.36],'#3e8a3a',1.2);const q=W(dx,.42);for(let i=0;i<5;i++){const a2=i*1.257;el(c,q[0]+Math.cos(a2)*u*.06,q[1]+Math.sin(a2)*u*.06,u*.045,u*.045,col,false)}el(c,q[0],q[1],u*.03,u*.03,'#e8b84a',false)}}}});
  add(.6,()=>{B(.1,.4,.55,2.6,0,1.3,'#a8784e','#8a5a38','#7a4b2e');for(let k=0;k<6;k++){const p=R(.55,.6+k*.34,1.32);pf(c,[[p[0]-u*.1,p[1]],[p[0]+u*.1,p[1]],[p[0]+u*.1,p[1]-u*.16],[p[0]-u*.1,p[1]-u*.16]],['#d9473e','#e8b84a','#3f6596','#5f9f46','#c98f2b','#8a5ab0'][k])}});
  add(1,()=>{pf(c,[R(2.4,4.3,.01),R(6.8,4.3,.01),R(6.8,6.5,.01),R(2.4,6.5,.01)],'#b8504a');pf(c,[R(2.6,4.5,.02),R(6.6,4.5,.02),R(6.6,6.3,.02),R(2.6,6.3,.02)],'#d9a64a')});
  if(gi===0){// 6.83: Schaukelpferd und ein Haufen Bauklötze am Teppichrand
   add(7.5+6.3,()=>{const x=7.5,y=6.3,rk=Math.sin(t*1.3)*.04;fpR(x-.45,y-.15,x+.45,y+.15,0,.95);const P=(dx,z)=>R(x+dx,y,z+dx*rk);c.strokeStyle=OUT;c.lineWidth=LW*3.2;c.beginPath();for(let i=0;i<=12;i++){const dx=-.45+i*.075,q=P(dx,.05+dx*dx*.5);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();c.strokeStyle='#a8784e';c.lineWidth=LW*1.8;c.stroke();
    for(const dx of[-.25,.25])ln(c,P(dx,.08+dx*dx*.5),P(dx*.7,.45),'#8a5a36',LW*2);pf(c,[P(-.3,.45),P(.25,.45),P(.3,.68),P(-.28,.66)],'#fbf3e4');pf(c,[P(.18,.62),P(.32,.6),P(.48,.92),P(.38,.98),P(.22,.82)],'#fbf3e4');pf(c,[P(.4,.9),P(.58,.86),P(.6,.8),P(.42,.78)],'#fbf3e4');el(c,...P(.44,.9),u*.025,u*.025,'#2b2238',false);
    ln(c,P(.24,.66),P(.36,.96),'#7a4b2e',LW*2.4);ln(c,P(-.3,.6),P(-.48,.4),'#7a4b2e',LW*2.4);pf(c,[P(-.1,.68),P(.08,.68),P(.08,.62),P(-.1,.62)],'#d9473e')});
   add(2.95+6.65,()=>{fpR(2.6,6.4,3.3,6.85,0,.3);const cl=['#d9473e','#3f6596','#e8b84a','#5f9f46'];for(const[x,y,z,k]of[[2.7,6.5,0,0],[2.95,6.48,0,1],[3.2,6.55,0,2],[2.82,6.72,0,3],[3.08,6.75,0,0],[2.85,6.55,.14,2],[3.1,6.6,.14,3]])box(c,R,x-.1,y-.1,x+.1,y+.1,z,z+.14,cl[k],mix(cl[k],'#000000',.15),mix(cl[k],'#000000',.3))})}
  else{// 6.83: Puppenecke mit Puppenbett und eine Kiste mit Bilderbüchern
   add(8.75+3.75,()=>{fpR(7.95,3.2,8.75,3.75,0,.55);B(7.95,3.2,8.75,3.75,.12,.3,'#c98fb0','#b07a9a','#8a5a78');for(const[x0,x1]of[[7.95,8.03],[8.67,8.75]])B(x0,3.2,x1,3.75,0,x0<8?.55:.42,'#e8c9d8','#c98fb0','#b07a9a');pf(c,[R(8.03,3.25,.31),R(8.67,3.25,.31),R(8.67,3.7,.31),R(8.03,3.7,.31)],'#fbfdff');pf(c,[R(8.25,3.25,.33),R(8.67,3.25,.33),R(8.67,3.7,.33),R(8.25,3.7,.33)],'#e8b84a');ln(c,R(8.25,3.3,.34),R(8.25,3.65,.34),'#c98f2b',LW*.7);const h=R(8.13,3.47,.38);el(c,h[0],h[1],u*.08,u*.08,'#f2c9a5');c.beginPath();c.ellipse(h[0],h[1]-u*.03,u*.085,u*.05,0,Math.PI,0);c.fillStyle='#c98f2b';c.fill()});
   add(4.6+6.85,()=>{fpR(4.0,6.5,4.6,6.85,0,.55);B(4.0,6.5,4.6,6.85,0,.38,'#a8784e','#8a5a38','#7a4b2e');const cl=['#8a2a26','#2f4a6a','#3e6a3a','#c98f2b','#5a3a5a','#d9473e'];for(let k=0;k<6;k++){const q=R(4.08+k*.085,6.6,.38);pf(c,[[q[0],q[1]],[q[0]+u*.07,q[1]+u*.035],[q[0]+u*.07,q[1]-u*.2],[q[0],q[1]-u*.24]],cl[k])}})}
  add(12.6,()=>{const left=5-Math.ceil(kgMatN(hr)/2);for(let k=0;k<left;k++){B(8.35,4+k*.5,8.85,4.4+k*.5,0,.12,'#e8dcc0','#c9bca0','#a89c80')}})}
 else{if(WB)add(0,()=>{// 6.95: Tafel rechts vom Fenster statt davor, Schrift in der Wandebene
  pf(c,[R(3.3,0,1),R(8.5,0,1),R(8.5,0,2.5),R(3.3,0,2.5)],'#7a4b2e');pf(c,[R(3.4,.01,1.1),R(8.4,.01,1.1),R(8.4,.01,2.4),R(3.4,.01,2.4)],'#2f4a3a',false);wTxt(c,R(3.6,.02,1.85),R(8.2,.02,1.85),gi?'Diktat: Der Winter ist kalt.':'A B C   2 + 3 = 5','#fbfdff',u*.3,400)});
  add(1.9,()=>{B(7.3,.5,8.4,1.2,0,.9,'#8a5a38','#7a4b2e','#6a4126');const p=R(7.85,.85,.9);pf(c,[[p[0]-u*.15,p[1]],[p[0]+u*.15,p[1]],[p[0]+u*.15,p[1]-u*.05],[p[0]-u*.15,p[1]-u*.05]],'#fbfdff')});
  add(14,()=>{const p=R(8.5,6,0);ln(c,p,[p[0],p[1]-u*.8],OUT,LW*1.6);el(c,p[0],p[1]-u*1.05,u*.25,u*.25,'#3f6596')})}
 // Tisch für die ganze Gruppe: Kindergarten ein langer niedriger Tisch, Schule zwei lange Pultreihen
 // Tiefe: Wer vor einem Tisch sitzt, wird nach dem Tisch gezeichnet (seats[i][3]), wer dahinter sitzt, davor. Vorher lag der ganze Tisch auf einem Wert und überdeckte die vordere Reihe.
 const seats=[];
 if(kg){const x0=1.6,x1=7.6,y0=2,y1=3.1,h=.55;const TK=x1+y1;for(let k=0;k<5;k++){const x=x0+.6+k*1.2;seats.push([x,y0-.38,0,x+y0-.38+.05]);seats.push([x,y1+.42,1,TK+.1+x*.001])}
  add(x1+y1,()=>{for(const[a,bb]of[[x0+.1,y1-.1],[x1-.1,y1-.1],[x1-.1,y0+.1]])ln(c,R(a,bb,0),R(a,bb,h),OUT,LW*1.8);B(x0,y0,x1,y1,h,h+.1,'#c99a66','#a87a4e','#8a5a38');
   if(meal)for(const s of seats){const p=R(s[0],s[2]?y1-.25:y0+.25,h+.1);el(c,p[0],p[1],u*.14,u*.07,'#fbfdff');el(c,p[0],p[1],u*.09,u*.04,'#e0b060',false)}});
  for(const s of seats)add(s[2]?TK+.05+s[0]*.001:s[0]+s[1]-.1,()=>{const y=s[1]+(s[2]?.05:-.05);B(s[0]-.15,y-.15,s[0]+.15,y+.15,.3,.36,'#b07a4e','#a06a40','#7a4b2e')})}
 else{for(const[r,y0]of[[0,2.3],[1,4.3]]){const x0=1,x1=7.6,y1=y0+.5,h=.7;for(let k=0;k<7;k++)seats.push([x0+.47+k*.94,y1+.35,1,x1+y1+.5+k*.001]);
  add(x1+y1,()=>{for(const[a,bb]of[[x0+.1,y1-.05],[x1-.1,y1-.05],[x1-.1,y0+.05]])ln(c,R(a,bb,0),R(a,bb,h),OUT,LW*1.8);B(x0,y0,x1,y1,h,h+.1,'#b07a4e','#a06a40','#7a4b2e');
   for(let k=0;k<7;k++){const p=R(x0+.47+k*.94,y0+.25,h+.1);if(meal){el(c,p[0],p[1],u*.13,u*.06,'#fbfdff');el(c,p[0],p[1],u*.08,u*.035,'#e0b060',false)}else pf(c,[[p[0]-u*.12,p[1]],[p[0]+u*.12,p[1]],[p[0]+u*.12,p[1]-u*.04],[p[0]-u*.12,p[1]-u*.04]],'#2f3a44')}});
  add(x1+y1+.4,()=>B(x0,y1+.25,x1,y1+.5,.42,.5,'#a06a40','#8a5a38','#6a4126'))}}
 lamp(3,2.7);lamp(6,2.7);lamp(3,5);lamp(6,5);
 // Wer ist da: Kinder der Gruppe, am Nachmittag in der Schule die Erwachsenen in Ausbildung, dazu die Kraft
 let ppl=G?G.kids.filter(hereP):[];if(!kg&&gi===0&&hr>=13)ppl=ppl.concat(S.p.filter(p=>!p.kid&&p.train&&hereP(p)&&A.get(p.id).key==='s'));
 // 6.01: Die Kraft war nie zu sehen, weil hereP nur Kinder-Schlüssel kennt; sie hat den Arbeitsschlüssel 'w'
 const tch=G&&G.t&&(()=>{const a=A.get(G.t.id);return a&&a.hide&&!a.path.length&&a.key==='w'+b.id})()?G.t:null;let cnt=0;
 if(kg)cnt=kgRoomDraw(c,R,u,b,t,add,hr,dow,seats,ppl,tch,gi,{x0:1.6,x1:7.6,y0:2,y1:3.1,h:.55});
 else{ppl.slice(0,seats.length).forEach((p,i)=>{const s=seats[i],q=R(s[0],s[1],0);RHIT.push({p,x:q[0],y:q[1]-u});add(s[3],()=>person(c,p,q[0],q[1],u/13*(p.kid?.85:1),'sitb',t,false,0,true));cnt++});
  // Lehrkraft: an der Tafel, dann durch die Reihen
  if(tch){const T=performance.now()/1000+gi*9,w=schoolTeacher(T),x=w.x,y=w.y,mv=w.mv;
   const q=R(x,y,0);RHIT.push({p:tch,x:q[0],y:q[1]-u});add(x+y,()=>person(c,tch,q[0],q[1],u/13,mv?null:'chat',t,mv,T*9,true));cnt++}}
 // Raum ohne eigene Kraft oder mit kranker Kraft: dunkel, mit Hinweis (Finn, 5.80)
 if(!G||G.sick){const EN=LANG==='en',t1=!G&&gi===0?(kg?(EN?'No carer yet':'Noch keine Betreuungskraft'):(EN?'No teacher yet':'Noch keine Lehrkraft')):!G?(kg?(EN?'Room for a second group':'Raum für eine zweite Gruppe'):(EN?'Room for a second class':'Raum für eine zweite Klasse')):(EN?`Closed: ${G.t.first} is sick`:`Geschlossen: ${G.t.first} ist krank`),t2=!G&&gi===0?(EN?'The children stay at home':'Die Kinder bleiben zu Hause'):!G?(kg?(EN?'Hire another carer to open it':'Mit einer weiteren Betreuungskraft öffnet er'):(EN?'Hire another teacher to open it':'Mit einer weiteren Lehrkraft öffnet er')):(EN?'The children stay with their parents':'Die Kinder bleiben bei ihren Eltern');
  add(1e6,()=>{c.save();c.fillStyle='rgba(16,12,32,.7)';pf(c,[R(0,0,0),R(RX,0,0),R(RX,RY,0),R(0,RY,0)],'rgba(16,12,32,.7)',false);const WZ2=PLANO?(PLANO.partB?.55:RZ):RZ,LZ2=PLANO?(PLANO.part?.55:RZ):RZ;pf(c,[R(0,0,0),R(RX,0,0),R(RX,0,WZ2),R(0,0,WZ2)],'rgba(16,12,32,.7)',false);pf(c,[R(0,0,0),R(0,RY,0),R(0,RY,LZ2),R(0,0,LZ2)],'rgba(16,12,32,.7)',false);
   const p=R(RX*.5,RY*.36,0),PC=[p,R(RX*.5,RY*.62,0),R(RX*.5,RY*.18,0),R(RX*.5,RY*.8,0)],tx=()=>{const f1=`600 ${Math.max(11,u*.3)}px Fredoka`,f2=`500 ${Math.max(10,u*.25)}px Fredoka`,lh=Math.max(14,u*.38);c.font=f1;let tw=c.measureText(t1).width;if(t2){c.font=f2;tw=Math.max(tw,c.measureText(t2).width)}
    c.fillStyle='rgba(24,18,38,.78)';c.beginPath();const bh=lh*(t2?2.1:1.25),bw=tw+20,tf=c.getTransform(),CW=c.canvas.width/(tf.a||1)-58;let bx=p[0]-tw/2-10,by=p[1]-lh*.95;
    // 6.53: Kasten weicht den Raumschildern aus und bleibt im Bild
    const ov=(X,Y)=>(RLABR||[]).reduce((a,r)=>a+Math.max(0,Math.min(X+bw,r[0]+r[2]+3)-Math.max(X,r[0]-3))*Math.max(0,Math.min(Y+bh,r[1]+r[3]+4)-Math.max(Y,r[1]-4)),0);let best=1e9;for(const q of PC){const X=Math.max(4,Math.min(q[0]-tw/2-10,CW-bw)),Y=q[1]-lh*.95,o=ov(X,Y);if(o<best-1){best=o;bx=X;by=Y}if(!o)break}bx=Math.max(4,Math.min(bx,CW-bw));
    if(RLABR)RLABR.push([bx,by,bw,bh]);const cx=bx+bw/2,ty=by+lh*.95;c.roundRect?c.roundRect(bx,by,bw,bh,8):c.rect(bx,by,bw,bh);c.fill();c.font=f1;c.fillStyle='rgba(255,255,255,.95)';c.textAlign='center';c.fillText(t1,cx,ty);if(t2){c.font=`500 ${Math.max(10,u*.28)}px Fredoka`;c.fillStyle='rgba(255,255,255,.75)';c.fillText(t2,cx,ty+lh)}c.textAlign='left'};
   c.restore();if(RTXT)RTXT.push(tx);else tx()});
  L.length=0;return 1}
 return cnt}
// ---------- Flur, Treppenhaus, Bibliothek, Gästezimmer (fest eingerichtet) ----------
function pseudoRoom(c,R,u,b,t,n,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);
 const lamp=(x,y)=>{const p=R(x,y,RZ-.6);ln(c,R(x,y,RZ),p,OUT,LW);pf(c,[[p[0]-u*.14,p[1]],[p[0]+u*.14,p[1]],[p[0]+u*.1,p[1]+u*.3],[p[0]-u*.1,p[1]+u*.3]],'#ffe7a0');L.push([p[0],p[1]+u*.15,80,.9])};
 const door=(x)=>add(0,()=>{pf(c,[R(x-.45,0,0),R(x+.45,0,0),R(x+.45,0,2.1),R(x-.45,0,2.1)],'#7a4630');pf(c,[R(x-.35,0,.2),R(x+.35,0,.2),R(x+.35,0,1.95),R(x-.35,0,1.95)],'#8a5236');el(c,...R(x+.25,0,1.05),u*.05,u*.05,'#e8b84a',false)});
 if(RV==='flur'){if(!(PLANO&&PLANO.partB))door(1.5);add(1,()=>pf(c,[R(.9,.4,.01),R(2.1,.4,.01),R(2.1,RY-.3,.01),R(.9,RY-.3,.01)],'#9a3e3a'));
  add(.5,()=>{ln(c,R(2.6,0,1.9),R(2.6,0,1.6),OUT,LW*1.4);for(let k=0;k<3;k++){const p=R(2.2+k*.3,0,1.75);el(c,p[0],p[1]+u*.15,u*.09,u*.22,['#3f6596','#7a4b2e','#5a6a4a'][k])}});
  add(4,()=>{B(2.3,3,2.9,3.6,0,.75,'#a8784e','#8a5a38','#7a4b2e');const p=R(2.6,3.3,.75);cyl(c,p[0],p[1],u*.08,u*.25,'#5f9f46','#4f8f3a')});lamp(1.5,2.8);return}
 if(RV==='treppe'){// 6.40: hat die Rückwand eine Tür, steigt die Treppe weiter vorn (vorher stand sie davor)
  // 6.81: Treppe ganz vorn, wenn dort keine Tür ist; sonst wie bisher hinten oder in der Mitte
  const sy=!doorHit(.3,RY-1.35,3.18,RY-.15)&&PLANO&&PLANO.partB?RY-1.35:doorHit(.3,.15,3.18,1.35)?2.05:.15,sy1=sy+1.2;for(let i=0;i<6;i++){const x0=.3+i*.48,z=.3*(i+1);add(x0+sy+.05,()=>B(x0,sy,x0+.48,sy1,0,z,'#b07a4e','#a06a40','#7a4b2e'))}
  add(4.8+sy,()=>{const a=R(.3,sy1,1),e=R(3.18,sy1,2.8);ln(c,a,e,OUT,LW*2);ln(c,a,e,'#6a4126',LW);for(let i=0;i<=6;i+=2){const x=.3+i*.48,p=R(x,sy1,.3*i),q=R(x,sy1,.3*i+.9);ln(c,p,q,'#6a4126',LW*.9)}});
  add(4,()=>{const by=sy>RY-2?sy-.55:sy>1?3.75:3.2,bx=sy>RY-2?1.4:1;B(bx,by,bx+1.4,by+.3,0,.45,'#a8784e','#8a5a38','#7a4b2e')});lamp(sy>RY-2?2.4:1.7,sy>RY-2?2.9:2.6);return}
 if(RV==='treppe2'){const oy=RY-1.45,o1=oy+1.3;// 6.81: Öffnung vorn über der verlegten Treppe, Geländer lässt oben am Treppenende Platz
  add(1,()=>{pf(c,[R(.3,oy,.01),R(3.2,oy,.01),R(3.2,o1,.01),R(.3,o1,.01)],'#2a2030');for(let i=0;i<5;i++){const x=.45+i*.55;pf(c,[R(x,oy+.1,.02),R(x+.3,oy+.1,.02),R(x+.3,o1-.1,.02),R(x,o1-.1,.02)],'#5a3a24')}});
  add(oy+3,()=>{for(const[x0,y0,x1,y1]of[[.3,oy,2.55,oy]]){ln(c,R(x0,y0,.9),R(x1,y1,.9),OUT,LW*2);ln(c,R(x0,y0,.9),R(x1,y1,.9),'#8a5a38',LW);for(let x=x0;x<=x1;x+=.7)ln(c,R(x,y0,0),R(x,y0,.9),'#8a5a38',LW*.8)}});lamp(1.7,3);return}
 if(RV==='garderobe'){add(2,()=>{for(let k=0;k<Math.floor((RX-1)/1.6);k++){const x=.8+k*1.6;B(x,RY-1.4,x+1.2,RY-1.05,0,.45,'#a8784e','#8a5a38','#7a4b2e');B(x,RY-1.12,x+1.2,RY-1.05,.45,1.9,mix('#a8784e','#ffffff',.14),'#a8784e','#8a5a38');for(let j=0;j<4;j++){const cl=['#d9473e','#3f6596','#e8b84a','#5f9f46'][(j+k)%4],X=x+.15+j*.3,Y=RY-1.11,P=(dx,z)=>R(X+dx,Y,z);// 6.83: kleine Jacken mit Kapuze, Mützen oben, Gummistiefel unter der Bank (vorher bunte Ovale)
   el(c,...P(0,1.68),u*.025,u*.025,'#3a3040',false);pf(c,[P(-.08,1.64),P(.08,1.64),P(.12,1.5),P(.11,1.12),P(-.11,1.12),P(-.12,1.5)],cl);pf(c,[P(-.06,1.68),P(.06,1.68),P(.07,1.58),P(-.07,1.58)],mix(cl,'#000000',.2));ln(c,P(0,1.58),P(0,1.12),'rgba(0,0,0,.3)',LW*.6);
   const m=P(0,1.88);c.beginPath();c.ellipse(m[0],m[1],u*.09,u*.06,0,Math.PI,0);c.fillStyle=['#3f6596','#d9473e','#5f9f46','#e8b84a'][(j+k)%4];c.fill();c.strokeStyle=OUT;c.lineWidth=LW*.8;c.stroke();el(c,m[0],m[1]-u*.07,u*.03,u*.03,'#fbfdff',false)}
  for(let j=0;j<4;j++){const X=x+.2+j*.27,cl=['#3f6596','#d9473e','#e8b84a','#5f9f46'][(j+k*3)%4];for(const dx of[0,.09]){const q=R(X+dx,RY-1.0,0);pf(c,[[q[0]-u*.035,q[1]],[q[0]+u*.06,q[1]+u*.02],[q[0]+u*.06,q[1]-u*.04],[q[0]+u*.035,q[1]-u*.04],[q[0]+u*.035,q[1]-u*.22],[q[0]-u*.035,q[1]-u*.24]],cl)}}}});
  add(1,()=>pf(c,[R(.6,.6,.01),R(RX-.6,.6,.01),R(RX-.6,2,.01),R(.6,2,.01)],'#9a3e3a'));lamp(RX/2,RY/2);
  // 5.88 (Finn): Eltern bringen die Kinder bis in die Garderobe und holen sie dort ab
  if(b.type==='kindergarten'){const ks=['br'+b.id,'ab'+b.id],ps=S.p.filter(p=>{const a=A.get(p.id);return a&&a.hide&&!a.path.length&&ks.includes(a.key)}).sort((x,y)=>(x.fam||0)-(y.fam||0)||(x.kid?1:0)-(y.kid?1:0));
   ps.slice(0,10).forEach((p,j)=>{const col=j%5,row=j/5|0,x=.9+col*(RX-1.8)/4,y=2.8+row*1.6+(p.kid?.45:0),xx=x+(p.kid?.45:0),q=R(xx,y,0);RHIT.push({p,x:q[0],y:q[1]-u});add(xx+y+2,()=>person(c,p,q[0],q[1],u/13,'chat',t,false,0,true))})}
  return}
 if(RV==='biblio'){const BXS=[];for(let x=.4;x+1.4<=RX-.2&&BXS.length<3;x+=.2){if(!doorHit(x,.1,x+1.4,.5)&&!BXS.some(a=>x<a+1.6)){BXS.push(x)}}BXS.forEach((x0,k)=>{add(x0,()=>{B(x0,.1,x0+1.4,.5,0,2.6,mix('#7a4b2e','#ffffff',.14),'#7a4b2e','#5a3424');for(let z=.3;z<2.5;z+=.55)for(let j=0;j<8;j++){const q=R(x0+.1+j*.16,.5,z);pf(c,[[q[0],q[1]],[q[0]+u*.1,q[1]+u*.05],[q[0]+u*.1,q[1]-u*.38],[q[0],q[1]-u*.43]],['#8a2a26','#2f4a6a','#3e6a3a','#c98f2b','#5a3a5a'][(j+k*3)%5])}})});
  add(6.5,()=>{B(2,3,3.6,3.8,.75,.85,'#7a4b2e','#6a4126','#5a3424');for(const[a,bb]of[[2.1,3.7],[3.5,3.7],[3.5,3.1]])ln(c,R(a,bb,0),R(a,bb,.75),OUT,LW*1.6);const p=R(2.4,3.3,.85);pf(c,[[p[0]-u*.2,p[1]],[p[0]+u*.2,p[1]],[p[0]+u*.2,p[1]-u*.04],[p[0]-u*.2,p[1]-u*.04]],'#fbfdff');const lp=R(3.3,3.3,.85);ln(c,lp,[lp[0],lp[1]-u*.5],OUT,LW);el(c,lp[0],lp[1]-u*.55,u*.15,u*.1,'#4f8f3a');if(n>.1)L.push([lp[0],lp[1]-u*.5,60,.8])});
  add(8.5,()=>{B(4.4,4.2,5.2,5,0,.5,'#8a2a26','#7a2420','#5a1a18');B(4.4,4.8,5.2,5,.5,1.2,mix('#8a2a26','#ffffff',.14),'#8a2a26','#6a1e1c')});
  add(9,()=>{const p=R(1,5,0);ln(c,p,[p[0],p[1]-u*.8],OUT,LW*1.6);el(c,p[0],p[1]-u*1.05,u*.25,u*.25,'#c98f2b')});lamp(3,3);return}
 if(RV==='gast'){const gq=[[2,2.6],[RY-2.4,2.3],[.1,2.3]].find(([y,l])=>!doorHit(.4,y,2.4,y+l))||[2,2.6],G=y=>gq[0]+(y-2)*gq[1]/2.6;add(5,()=>{B(.4,G(2),2.4,G(4.6),.35,.55,'#fbfdff','#e8e0d0','#cfc6b6');B(.4,G(2),.6,G(4.6),0,1.3,mix('#8a5a38','#ffffff',.14),'#8a5a38','#6a4126');pf(c,[R(.7,G(2.2),.56),R(1.4,G(2.2),.56),R(1.4,G(4.4),.56),R(.7,G(4.4),.56)],'#fbfdff');pf(c,[R(1.5,G(2.1),.58),R(2.3,G(2.1),.58),R(2.3,G(4.5),.58),R(1.5,G(4.5),.58)],'#c98f5a')});
  add(3,()=>B(3.6,.1,5.2,.7,0,2.2,mix('#8a5a38','#ffffff',.14),'#8a5a38','#6a4126'));add(6,()=>{B(4.4,3.6,5.2,4.2,0,.85,'#e8e0d0','#a8784e','#8a5a38');const p=R(4.8,3.9,.85);el(c,p[0],p[1],u*.2,u*.1,'#fbfdff');cyl(c,p[0]+u*.3,p[1]-u*.05,u*.07,u*.25,'#fbfdff','#e8e0d0')});lamp(3,3);return}}
function fwRoom(c,R,u,b,t,n,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),lv=b.fwl||0;
 // Helme an einem Brett rechts neben dem Fenster (vorher hingen sie vor dem Fenster)
 add(0,()=>{pf(c,[R(3.25,.02,1.95),R(RX-.3,.02,1.95),R(RX-.3,.02,2.1),R(3.25,.02,2.1)],'#7a4b2e');for(let k=0;k<4;k++){const p=R(3.5+k*.6,0,1.95);ln(c,p,[p[0],p[1]+u*.1],OUT,LW);el(c,p[0],p[1]+u*.22,u*.2,u*.14,'#2b2238');el(c,p[0],p[1]+u*.18,u*.17,u*.1,'#c9a84a')}});
 add(.8,()=>{for(let k=0;k<5;k++){const p=R(.2,1.2+k*.5,0);cyl(c,p[0],p[1],u*.14,u*.32,'#c4442e','#d85a44')}});
 add(5,()=>{B(2.4,2.2,4.6,3.6,.45,1,'#c4442e','#a8342e','#8a2a26');for(const[x,y]of[[2.6,3.7],[4.4,3.7]]){const p=R(x,y,.4);el(c,p[0],p[1],u*.38,u*.38,'#7a4b2e');el(c,p[0],p[1],u*.1,u*.1,'#3a3640')}
  if(lv>=1){const p=R(3.5,2.9,1);cyl(c,p[0],p[1],u*.22,u*.6,'#b87333','#d08a4a');ln(c,[p[0],p[1]-u*.6],[p[0]+u*.5,p[1]-u*.9],OUT,LW*1.4)}
  if(lv>=2){const p=R(2.8,2.9,1);el(c,p[0],p[1]-u*.15,u*.3,u*.3,'#5a5662');el(c,p[0],p[1]-u*.15,u*.15,u*.15,'#3a3640')}});
 const wa=R(0,2.2,2.35),we=R(.42,2.2,2.35),p=R(.42,2.2,2.05);add(.3,()=>{ln(c,wa,we,OUT,LW*1.6);ln(c,we,p,OUT,LW);pf(c,[[p[0]-u*.14,p[1]],[p[0]+u*.14,p[1]],[p[0]+u*.1,p[1]+u*.3],[p[0]-u*.1,p[1]+u*.3]],'#ffe7a0');pf(c,[[p[0]-u*.2,p[1]],[p[0],p[1]-u*.15],[p[0]+u*.2,p[1]]],'#3a3040')});L.push([p[0],p[1]+u*.15,80,.9])}
// Freie Stelle im Raum für Dinge, die von selbst auftauchen (Weihnachtsbaum, Geschenke): nicht auf Möbeln, Betten oder vor der Tür (Teppich ist erlaubt)
const FURNR={tisch:1.5,sitz:1.0,sitz2:1.0,herd:1.0,ofen:.9,schrank:1.1,musik:1.0,licht:.6,spiel:.9};
function roomFreeSpot(b,w,h){const it=roomItems(b),pos=b[IK()[1]]||{},obs=[];for(const sl in FURNR){if(!it[sl])continue;const p=pos[sl]||defPos(sl,it),o=ORG[sl];obs.push([p[0]+(o?.35:0),p[1]+(o?.3:0),FURNR[sl]])}
 let best=null,bs=-1e9;const xmax=Math.min(FURNMAX,BEDX<90?BEDX-.4:FURNMAX)-w;
 for(let y=.35;y<=RY-h-.3;y+=.25)for(let x=.4;x<=xmax;x+=.25){if(x<1.3&&y+h>RY-2.4)continue;const cx=x+w/2,cy=y+h/2;let md=1e9;for(const[ox,oy,r]of obs){const d=Math.hypot(cx-ox,cy-oy)-r-Math.max(w,h)*.38;if(d<md)md=d}if(md<0)continue;const sc=Math.min(md,1.2)-y*.35-x*.05;if(sc>bs){bs=sc;best=[x,y]}}return best}
// Weihnachtsbaum mit Kerzen (24. Dezember bis 6. Januar), Geschenke ab der Bescherung, Geburtstagskuchen
{const o=houseDecor;houseDecor=function(c,R,u,b,t,add,L){o(c,R,u,b,t,add,L);try{const g=gNow(),[mo,md]=mdOf(doyOf(g)),h=g%24;
 if(mo===11&&md>=24||mo===0&&md<=6){const sp=roomFreeSpot(b,1.1,1.3)||roomFreeSpot(b,.8,.9);if(!sp)return;const tx=sp[0]+.55,ty=sp[1]+.45,p=R(tx,ty,0);add(tx+ty+.01,()=>{drawTreeR(c,p,u/26);for(let k=0;k<7;k++){const q=[p[0]+(hsh(k,3)-.5)*u*.55,p[1]-u*(.35+hsh(k,4)*1.1)];el(c,q[0],q[1],u*.035,u*.06,'#ffe27a',false)}});if(L)L.push([p[0],p[1]-u*.8,u*1.2,.9,'#ffd070'])
  if(mo===11&&(md>24||md===24&&h>=18.4))for(let k=0;k<4;k++){const x=tx-.5+k*.3,y=ty+.75+(k%2)*.28,col=['#c4442e','#2f6f8f','#e8c25a','#3e7a52'][k];add(x+y,()=>{const a=R(x-.13,y-.13,0),b2=R(x+.13,y-.13,0),c2=R(x+.13,y+.13,0),d=R(x-.13,y+.13,0),hh=u*.2;pf(c,[[a[0],a[1]-hh],[b2[0],b2[1]-hh],[c2[0],c2[1]-hh],[d[0],d[1]-hh]],col);pf(c,[d,c2,[c2[0],c2[1]-hh],[d[0],d[1]-hh]],mix(col,'#000000',.22));pf(c,[c2,b2,[b2[0],b2[1]-hh],[c2[0],c2[1]-hh]],mix(col,'#000000',.1));ln(c,[(d[0]+c2[0])/2,(d[1]+c2[1])/2],[(d[0]+c2[0])/2,(d[1]+c2[1])/2-hh],'#fbf6e6',LW*.8)})}}
 const P=(typeof partyOf==='function'?partyOf(g):[]).find(P=>P.h===b.id),kidBd=S.p.some(q=>q.kid&&q.home===b.id&&bdOf(q)===doyOf(g));
 if((P&&h>=17.5&&h<21.5||kidBd&&h>=15&&h<17)&&roomItems(b).tisch){const tp=(b[IK()[1]]||{}).tisch||DEFPOS.tisch,x=tp[0]+.6,y=tp[1]+.45,q=R(x,y,.8);add(x+y+.4,()=>{cyl(c,q[0],q[1],u*.2,u*.13,'#f6e2c0','#fbf6e6');for(let k=0;k<4;k++){const cx=q[0]-u*.12+k*u*.08;ln(c,[cx,q[1]-u*.13],[cx,q[1]-u*.23],'#ff9ad0',LW);el(c,cx,q[1]-u*.26,u*.02,u*.035,'#ffd24a',false)}})}}catch(e){}}}
