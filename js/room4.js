function workExtras(c,R,u,b,t,add,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r);const w=upLvl(b,'werkzeug'),lg=upLvl(b,'lager'),li=upLvl(b,'licht');
 if(w)add(0,()=>{pf(c,[R(0,.4,1.2),R(0,.4+w*.7,1.2),R(0,.4+w*.7,2.4),R(0,.4,2.4)],'#8a5a36');for(let k=0;k<w*3;k++){const a=R(0,.55+k*.22,2.3);ln(c,a,[a[0],a[1]+u*.6],'#7a4b2e',LW*1.6);el(c,a[0],a[1]+u*.65,u*.08,u*.05,'#9aa0ad',false)}});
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

// Mehrere Zimmer gleichzeitig: jedes Zimmer bekommt ein eigenes Feld, das aktive ist gelb umrandet
let RPANELS=null,PLANO=null;
// Mehrere Räume eines Stockwerks: nebeneinander wie im Grundriss, Zwischenwände halbhoch; Stockwerk über die Knöpfe am Rand
const roomDim=(b,k)=>k==='garderobe'?[3,7]:k==='flur'?[3,6]:k==='treppe'||k==='treppe2'?[3.4,6]:k==='biblio'||k==='gast'?[6,6]:k==='g1'||k==='g2'?[9,7]:isCare(b)&&k==='kueche'?[6,7]:k==='stube'?[7,6]:k==='kammer'?[7,6.6]:k==='kueche'?[6,5]:k==='oben'||k==='one'?[9,6.4]:[6,5];
const PSEUDO=new Set(['flur','treppe','treppe2','biblio','gast','garderobe']);
// Was in einem Stockwerk nebeneinander liegt: Fachwerk mit Treppenhaus je Etage, geteiltes Gutshaus mit Flur zwischen den Wohnungen, ungeteiltes mit Bibliothek und Gästezimmer
function planOf(b,rs,k){if(b.type==='fachwerk')return k==='oben'?[['treppe2','Treppenhaus'],...rs.filter(r=>r[0]==='oben')]:[['treppe','Treppenhaus'],...rs.filter(r=>r[0]!=='oben')];
 if(b.type==='gutshaus'){const w1=rs.filter(r=>r[0]!=='oben');return b.split?[...w1,['flur','Flur'],...rs.filter(r=>r[0]==='oben')]:[...w1,['biblio','Bibliothek'],['gast','Gästezimmer']]}
 if(isCare(b)&&rs.length>2)return[...rs,['garderobe','Garderobe']];
 return k==='oben'?rs.filter(r=>r[0]==='oben'):rs.filter(r=>r[0]!=='oben')}
function drawRooms(c,w,h,b,t,mode){const rs=(DB(b).kind==='house'||isCare(b))&&typeof roomsOf==='function'&&roomsOf(b);PLANO=null;
 if(!rs||rs.length<2){RPANELS=null;drawRoom(c,w,h,b,t,mode);return}
 if(!rs.some(r=>r[0]===RVIEW))RVIEW=rs[0][0];const act=RVIEW,fl=planOf(b,rs,act);RACT=act;
 if(fl.length<2){RPANELS=null;drawRoom(c,w,h,b,t,mode);return}
 // Ab drei Räumen zwei Reihen; die kürzere Reihe wird am letzten Raum verlängert
 const L=planLayout(b,fl),X=L.X,Y=L.Y,zf=RZM;
 const wq=w-58,u0=Math.min(wq/(X+Y+.6),h/((X+Y)/2+RZ+1.4)),u=u0*zf,oy0=RZ*u0+(h-((X+Y)/2+RZ)*u0)/2+u0*.1;
 const ox=wq/2+(RMIR?(X-Y):(Y-X))*u/2+(zf>1?RPAN[0]:0),oy=h/2+(oy0+(X+Y)*u0/4-RZ*u0/2-h/2)*zf-(X+Y)*u/4+RZ*u/2+(zf>1?RPAN[1]:0)+u0*.25;
 const RH=[],keep={},Ls=[],labs=[];RPANELS=[];let nn=0;
 L.items.forEach((it,j)=>{const k=it.k,l=it.l;PLANO={u,u0,ox,oy,xoff:it.x,yoff:it.y,RX:it.w,RY:it.d,part:it.x>0,partB:it.y>0,gx:it.gx,door:it.door,edgeR:it.edgeR,first:j===0,L:[]};RVIEW=k;drawRoom(c,w,h,b,t,mode);nn=PLANO.n||0;Ls.push(...PLANO.L);
  const P=(x,y,z)=>{const xx=x+it.x,yy=y+it.y,a=RMIR?[yy,xx]:[xx,yy];return[ox+(a[0]-a[1])*u,oy+(a[0]+a[1])*u/2-(z||0)*u]};
  const poly=[P(0,0),P(it.w,0),P(it.w,it.d),P(0,it.d)],xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);
  if(!PSEUDO.has(k))RPANELS.push({k,poly,x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)});
  RH.push(...RHIT);if(k===act){keep.I=IHIT;keep.B=BHIT;keep.F=FLOORM;keep.g=[RX,RY,BEDX,FURNMAX,RV]}
  labs.push({k,l,p:it.y>0?P(it.w/2,it.d*.12,1.1):P(it.w/2,0,RZ+.45),poly})});
 PLANO=null;
 c.fillStyle=`rgba(20,20,60,${.42*nn})`;c.fillRect(0,0,w,h);
 if(nn>.05||Ls.length){c.globalCompositeOperation='lighter';for(const[x,y,r,s2,col]of Ls){const cc=col?hex(col):[255,180,100];const gr=c.createRadialGradient(x,y,0,x,y,r*u/30);gr.addColorStop(0,`rgba(${cc},${.35*s2})`);gr.addColorStop(1,`rgba(${cc},0)`);c.fillStyle=gr;c.fillRect(x-r*u/30,y-r*u/30,r*u/15,r*u/15)}c.globalCompositeOperation='source-over'}
 for(const L0 of labs){if(L0.k===act){c.strokeStyle='#ffcf4a';c.lineWidth=3;c.beginPath();L0.poly.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.stroke()}
  c.font='600 12px Fredoka,sans-serif';const tx=tr(L0.l),tw=c.measureText(tx).width+14,lx=L0.p[0]-tw/2,ly=L0.p[1]-12;c.fillStyle=L0.k===act?'#ffcf4a':'rgba(255,253,245,.92)';c.beginPath();c.roundRect?c.roundRect(lx,ly,tw,20,8):c.rect(lx,ly,tw,20);c.fill();c.fillStyle='#2b2238';c.textAlign='left';c.fillText(tx,lx+7,ly+14)}
 RVIEW=act;RHIT=RH;IHIT=keep.I||[];BHIT=keep.B||[];FLOORM=keep.F||null;if(keep.g)[RX,RY,BEDX,FURNMAX,RV]=keep.g}
function planLayout(b,fl){const dm=fl.map(([k])=>roomDim(b,k)),n=fl.length,ent=fl.findIndex(r=>r[0]==='flur'||r[0]==='treppe'||r[0]==='treppe2');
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
function careRoom(c,R,u,b,t,n,add,L,hr){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),kg=b.type==='kindergarten',dow=Math.floor(gNow()/24)%7,meal=dow<5&&hr>=12&&hr<12.75,SN=SNO();
 const lamp=(x,y)=>{const p=R(x,y,RZ-.6);ln(c,R(x,y,RZ),p,OUT,LW);pf(c,[[p[0]-u*.14,p[1]],[p[0]+u*.14,p[1]],[p[0]+u*.1,p[1]+u*.3],[p[0]-u*.1,p[1]+u*.3]],'#ffe7a0');L.push([p[0],p[1]+u*.15,90,.9])};
 if(RV==='kueche'){kitchen(c,R,u,b,t,n,add,L);const cook=dow<5&&hr>=10.5&&hr<12.3;
  add(2.6,()=>{const p=R(1.6,.7,1.1);cyl(c,p[0],p[1],u*.34,u*.42,'#5a5662','#7a7682');el(c,p[0],p[1]-u*.42,u*.34,u*.14,'#3a3640');if(cook)for(let k=0;k<3;k++){const f=(t*.5+k/3)%1;c.globalAlpha=.5*(1-f);el(c,p[0]+Math.sin(t+k)*u*.1,p[1]-u*(.5+f*.9),u*(.1+f*.15),u*(.08+f*.1),'#ffffff',false);c.globalAlpha=1}});
  for(const[x,y]of[[3.6,1.9],[4.6,1.9]])add(x+y,()=>{for(const[a,bb]of[[x-.55,y+.35],[x+.45,y+.35],[x+.45,y-.35]])ln(c,R(a,bb,0),R(a,bb,1),OUT,LW*1.8);B(x-.6,y-.4,x+.5,y+.4,1,1.1,'#c99a66','#a87a4e','#8a5a38')});
  add(6,()=>{for(let k=0;k<6;k++){const p=R(3.4+k*.06,1.8,1.12+k*.07);el(c,p[0],p[1],u*.2,u*.08,'#fbfdff')}for(let k=0;k<5;k++){const p=R(4.4+(k%3)*.25,1.7+(k>2?.3:0),1.1);el(c,p[0],p[1],u*.1,u*.05,'#e8dcc0')}});
  lamp(3,2.5);return 0}
 const gi=RV==='g2'?1:0,G=careGroups(b)[gi],per=CAREPER[b.type],hereP=p=>{const a=A.get(p.id);return a&&a.hide&&!a.path.length};
 // Wand: Bilder bzw. Tafel, Regal, Garderobe (Raum 9 × 7)
 const WB=!(PLANO&&PLANO.partB);
 if(kg){if(WB)add(0,()=>{for(let k=0;k<5;k++){const x=1.4+k*1.45,col=['#e8b84a','#5f9f46','#d9473e','#3f6596','#c98f2b'][k];pf(c,[R(x,0,1.4),R(x+.8,0,1.4),R(x+.8,0,2.1),R(x,0,2.1)],'#fbfdff');el(c,...R(x+.4,0,1.75),u*.12,u*.12,col,false)}});
  add(.6,()=>{B(.1,.4,.55,2.6,0,1.3,'#a8784e','#8a5a38','#7a4b2e');for(let k=0;k<6;k++){const p=R(.55,.6+k*.34,1.32);pf(c,[[p[0]-u*.1,p[1]],[p[0]+u*.1,p[1]],[p[0]+u*.1,p[1]-u*.16],[p[0]-u*.1,p[1]-u*.16]],['#d9473e','#e8b84a','#3f6596','#5f9f46','#c98f2b','#8a5ab0'][k])}});
  add(1,()=>{pf(c,[R(2.4,4.3,.01),R(6.8,4.3,.01),R(6.8,6.5,.01),R(2.4,6.5,.01)],'#b8504a');pf(c,[R(2.6,4.5,.02),R(6.6,4.5,.02),R(6.6,6.3,.02),R(2.6,6.3,.02)],'#d9a64a')});
  add(8.5,()=>{for(let k=0;k<5;k++){const p=R(8.6,4.2+k*.5,0);B(8.35,4+k*.5,8.85,4.4+k*.5,0,.12,'#e8dcc0','#c9bca0','#a89c80')}})}
 else{if(WB)add(0,()=>{pf(c,[R(1.6,0,1),R(6.8,0,1),R(6.8,0,2.5),R(1.6,0,2.5)],'#2f4a3a');c.font=`${u*.3}px Fredoka`;c.fillStyle='#fbfdff';const p=R(2,0,2);c.save();c.translate(p[0],p[1]);c.transform(1,.5,0,1,0,0);c.fillText(gi?'Diktat: Der Winter ist kalt.':'A B C   2 + 3 = 5',0,0);c.restore()});
  add(1.9,()=>{B(7.3,.5,8.4,1.2,0,.9,'#8a5a38','#7a4b2e','#6a4126');const p=R(7.85,.85,.9);pf(c,[[p[0]-u*.15,p[1]],[p[0]+u*.15,p[1]],[p[0]+u*.15,p[1]-u*.05],[p[0]-u*.15,p[1]-u*.05]],'#fbfdff')});
  add(14,()=>{const p=R(8.5,6,0);ln(c,p,[p[0],p[1]-u*.8],OUT,LW*1.6);el(c,p[0],p[1]-u*1.05,u*.25,u*.25,'#3f6596')})}
 // Tisch für die ganze Gruppe: Kindergarten ein langer niedriger Tisch, Schule zwei lange Pultreihen
 const seats=[];
 if(kg){const x0=1.6,x1=7.6,y0=2,y1=3.1,h=.55;for(let k=0;k<5;k++){const x=x0+.6+k*1.2;seats.push([x,y0-.38,0]);seats.push([x,y1+.42,1])}
  add(x1+y1,()=>{for(const[a,bb]of[[x0+.1,y1-.1],[x1-.1,y1-.1],[x1-.1,y0+.1]])ln(c,R(a,bb,0),R(a,bb,h),OUT,LW*1.8);B(x0,y0,x1,y1,h,h+.1,'#c99a66','#a87a4e','#8a5a38');
   if(meal)for(const s of seats){const p=R(s[0],s[2]?y1-.25:y0+.25,h+.1);el(c,p[0],p[1],u*.14,u*.07,'#fbfdff');el(c,p[0],p[1],u*.09,u*.04,'#e0b060',false)}});
  for(const s of seats)add(s[0]+s[1]-.1,()=>{const y=s[1]+(s[2]?.05:-.05);B(s[0]-.15,y-.15,s[0]+.15,y+.15,.3,.36,'#b07a4e','#a06a40','#7a4b2e')})}
 else{for(const[r,y0]of[[0,2.3],[1,4.3]]){const x0=1,x1=7.6,y1=y0+.5,h=.7;for(let k=0;k<7;k++)seats.push([x0+.47+k*.94,y1+.35,1]);
  add(x1+y1,()=>{for(const[a,bb]of[[x0+.1,y1-.05],[x1-.1,y1-.05],[x1-.1,y0+.05]])ln(c,R(a,bb,0),R(a,bb,h),OUT,LW*1.8);B(x0,y0,x1,y1,h,h+.1,'#b07a4e','#a06a40','#7a4b2e');
   for(let k=0;k<7;k++){const p=R(x0+.47+k*.94,y0+.25,h+.1);if(meal){el(c,p[0],p[1],u*.13,u*.06,'#fbfdff');el(c,p[0],p[1],u*.08,u*.035,'#e0b060',false)}else pf(c,[[p[0]-u*.12,p[1]],[p[0]+u*.12,p[1]],[p[0]+u*.12,p[1]-u*.04],[p[0]-u*.12,p[1]-u*.04]],'#2f3a44')}});
  add(x1+y1+.4,()=>B(x0,y1+.25,x1,y1+.5,.42,.5,'#a06a40','#8a5a38','#6a4126'))}}
 lamp(3,2.7);lamp(6,2.7);lamp(3,5);lamp(6,5);
 // Wer ist da: Kinder der Gruppe, am Nachmittag in der Schule die Erwachsenen in Ausbildung, dazu die Kraft
 let ppl=G?G.kids.filter(hereP):[];if(!kg&&gi===0&&hr>=13)ppl=ppl.concat(S.p.filter(p=>!p.kid&&p.train&&hereP(p)&&A.get(p.id).key==='s'));
 const tch=G&&G.t&&hereP(G.t)&&A.get(G.t.id).key==='w'+b.id?G.t:null;let cnt=0;
 ppl.slice(0,seats.length).forEach((p,i)=>{const s=seats[i],q=R(s[0],s[1],0);RHIT.push({p,x:q[0],y:q[1]-u});add(s[0]+s[1]+.05,()=>person(c,p,q[0],q[1],u/13*(p.kid?.85:1),'sit',t,false,0,true));cnt++});
 if(tch){const tp=kg?[8.2,2.6]:[5.2,1.3],q=R(tp[0],tp[1],0);RHIT.push({p:tch,x:q[0],y:q[1]-u});add(tp[0]+tp[1],()=>person(c,tch,q[0],q[1],u/13,'chat',t,false,0,true));cnt++}
 if(!G){c.font=`500 ${Math.max(10,u*.3)}px Fredoka`;c.fillStyle='rgba(255,255,255,.7)';c.textAlign='center';const p=R(3.5,3,0);c.fillText(tr(kg?'Für diese Gruppe fehlt noch eine Betreuungskraft':'Für diese Klasse fehlt noch eine Lehrkraft'),p[0],p[1]);c.textAlign='left'}
 return cnt}
