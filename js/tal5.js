// ===== 6.73 (Finn): Wegstation und Fährherberge innen ausgebaut =====
// Hinten die Gaststube mit Rückwand und Fenster, vorn die Nebenräume (halbhohe Zwischenwände, gezeichnet wie beim Gasthaus als Grundriss).
// room.js fragt hier nach: talRoomDim (Größe), talPlan (Lage), talSub (Nebenräume) und talStube (Gaststube).
const TALROOMS={talherberge:[['one','Gaststube',12,6.5],['tz0','Zimmer 1',3,4],['tz1','Zimmer 2',3,4],['tz2','Zimmer 3',3,4],['tz3','Zimmer 4',3,4]],wegstation:[['one','Gaststube',10.5,6],['tk','Küche',5,4],['ts','Pferdestall',5.5,4]]};
const TALRN={Gaststube:'Tavern room','Zimmer 1':'Room 1','Zimmer 2':'Room 2','Zimmer 3':'Room 3','Zimmer 4':'Room 4','Küche':'Kitchen',Pferdestall:'Stable'};
const talRoomDim=(b,k)=>{const r=b&&TALROOMS[b.type],q=r&&r.find(x=>x[0]===k);return q?[q[2],q[3]]:null};
{const o=roomsOf0;roomsOf0=b=>b&&TALROOMS[b.type]?TALROOMS[b.type].map(([k,l])=>[k,TLx(l,TALRN[l])]):o(b)}
function talPlan(b,fl){const D=TALROOMS[b.type],W=D[0][2],Y=D[0][3],L=k=>(fl.find(r=>r[0]===k)||[k,k])[1],items=[{k:'one',l:L('one'),x:0,y:0,w:W,d:Y,door:true,edgeR:true,ri:0}];let x=0;
 for(const[k,,w,d]of D.slice(1)){items.push({k,l:L(k),x,y:Y,w,d,door:false,edgeR:false,ri:1,gx:w/2,noDL:true});x+=w}return{X:W,Y:Y+D[1][3],items}}
Object.assign(WST,{talherberge:[[.6,1.9,'work'],[4.1,1.0,'work'],[6.0,3.1,'serve']],wegstation:[[1.2,.95,'work'],[5.5,2.9,'serve'],[8.0,3.45,'serve']]});
CUST.wegstation=[[1.0,2.6],[1.9,2.65]];
// Gäste als Figuren (nur Anzeige). Herberge: die echten Übernachtungsgäste. Nachts im Bett, morgens und abends in der Gaststube, sonst im Zimmer oder unterwegs.
const talFig=(id,f,c,r)=>({id,sex:f?'f':'m',kid:false,look:{c,h:f?'#c9b48a':'#2b2238',r,hs:Math.abs(id)%3}});
const talGFig=g=>talFig(-7000-(g.bed||0)-(g.b||0)*7,g.f,g.c,g.h);
function talGWhere(g,hr){if(hr>=21.5||hr<6.8)return'bed';if(hr<9||hr>=18)return'stube';return hsh(g.bed*7+Math.floor(hr/2)+(g.b||0),Math.floor(gNow()/24))<.45?'room':'out'}
// Wegstation: Durchreisende rasten mittags und abends, solange jemand arbeitet. Je Doppelstunde andere Leute.
function talRast(b){const g=gNow(),hr=g%24,d=Math.floor(g/24);if(hr<9||hr>=20||b.dec||!built(b)||!workers(b).length)return[];const s=d*12+Math.floor(hr/2),busy=hr>=11&&hr<14||hr>=17,n=Math.min(6,Math.round((busy?2.6:.8)*(talNearRoad(b)?1:.4)+hsh(b.id,s)*2.4)),o=[];
 for(let i=0;i<n;i++){const q=k=>hsh(s*3+i*17+k,b.id+k);o.push(talFig(-8000-(s%40)*8-i,q(1)<.45,GLOOK[q(2)*GLOOK.length|0],GHAIR[q(3)*GHAIR.length|0]))}return o}
// Gaststube beider Häuser. H = Helfer aus workRoom (room.js)
function talStube(c,R,u,b,t,add,L,H){const{B,brl,lampR,fpR,table}=H,hb=b.type==='talherberge',hr=gNow()%24;
 const bench=(x0,x1,y)=>add((x0+x1)/2+y+.12,()=>{for(const x of[x0+.12,x1-.12])B(x-.05,y-.1,x+.05,y+.1,0,.4,null,'#7a4b2e','#5a3424');B(x0,y-.14,x1,y+.14,.4,.47,'#a87a4e','#8a5a36','#6a4126')});
 const plate=(x,y,z,k)=>{const q=R(x,y,z);el(c,q[0],q[1],u*.15,u*.07,'#f6f2ea');if(k%3===0){el(c,q[0],q[1]-u*.02,u*.1,u*.035,'#a8bccc',false);pf(c,[[q[0]+u*.08,q[1]-u*.02],[q[0]+u*.14,q[1]-u*.05],[q[0]+u*.14,q[1]+u*.01]],'#a8bccc',false)}else if(k%3===1)el(c,q[0],q[1]-u*.03,u*.08,u*.045,'#c98f4a',false);else el(c,q[0],q[1]-u*.02,u*.09,u*.035,'#b5473a',false)};
 const mug=(x,y,z)=>{const q=R(x,y,z);cyl(c,q[0],q[1],u*.06,u*.14,'#c98f2b','#fbf6e6')},candle=(x,y,z)=>{const q=R(x,y,z);cyl(c,q[0],q[1],u*.035,u*.16,'#fbf3dc','#e8dcc0');el(c,q[0],q[1]-u*.21,u*.035,u*.06,'#ffd27a',false);L.push([q[0],q[1]-u*.2,55,.7])};
 const trunk=(x0,y0,x1,y1,z,h,col)=>{B(x0,y0,x1,y1,z,z+h,mix(col,'#ffffff',.18),col,mix(col,'#000000',.25));for(const f of[.25,.75]){const x=x0+(x1-x0)*f;ln(c,R(x,y1,z),R(x,y1,z+h),'#c9a84a',LW*1.3);ln(c,R(x,y1,z+h),R(x,y0,z+h),'#c9a84a',LW*1.1)}};
 // Kamin an der Rückwand: gemauert, mit Sims, Feuer und Holzkorb
 const hearth=x=>{add(x+.75+.6,()=>{fpR(x,.02,x+1.5,.6,0,3.2);const st='#b6a99a',s2='#958877',s3='#786b5c';B(x,.02,x+1.5,.6,0,1.45,st,s2,s3);B(x+.22,.02,x+1.28,.42,1.45,3.2,st,s2,s3);B(x-.12,-.02,x+1.62,.74,1.42,1.54,'#a87a4e','#8a5a36','#6a4126');
   for(const[a,z]of[[.05,.2],[.05,.62],[.05,1.04],[1.26,.2],[1.26,.62],[1.26,1.04],[.35,2],[.8,2.5]])pf(c,[R(x+a,z>1.5?.425:.605,z),R(x+a+.2,z>1.5?.425:.605,z),R(x+a+.2,z>1.5?.425:.605,z+.22),R(x+a,z>1.5?.425:.605,z+.22)],'rgba(60,45,30,.16)',false);
   const F=(a,z)=>R(x+a,.61,z);pf(c,[F(.32,.08),F(1.18,.08),F(1.18,.75),F(1.0,1.0),F(.5,1.0),F(.32,.75)],'#2b2230');for(const[a,h]of[[.55,.42],[.75,.62],[.95,.4]]){const w=h+Math.sin(t*7+a*9)*.06;pf(c,[F(a-.13,.16),F(a+.13,.16),F(a+Math.sin(t*4+a)*.03,.16+w)],'#ff8a2e',false);pf(c,[F(a-.06,.16),F(a+.06,.16),F(a,.16+w*.6)],'#ffd56a',false)}ln(c,F(.42,.14),F(1.08,.2),'#6a4126',LW*3);ln(c,F(.42,.2),F(1.08,.14),'#7a4b2e',LW*3);const f=F(.75,.4);L.push([f[0],f[1],150,1,'#ff9a50']);
   for(const[a,k]of[[.2,0],[.75,1],[1.3,2]]){const q=R(x+a,.4,1.54);if(k===1){pf(c,[[q[0]-u*.12,q[1]],[q[0]+u*.12,q[1]],[q[0]+u*.12,q[1]-u*.3],[q[0]-u*.12,q[1]-u*.3]],'#8a5a36');el(c,q[0],q[1]-u*.18,u*.07,u*.08,'#fbf6e6')}else cyl(c,q[0],q[1],u*.05,u*.2,'#c9a54a','#fbf3dc')}});
  brl(x+1.95,.45,.24,.42,'#c9a46a');add(x+1.95+.47,()=>{for(const[a,z]of[[-.1,.5],[.08,.5],[0,.6]]){const q=R(x+1.95+a,.45,z);el(c,q[0],q[1],u*.1,u*.06,'#e0b57c')}})};
 const clock=x=>add(x+.6,()=>{fpR(x,.05,x+.5,.45,0,2.3);B(x,.05,x+.5,.45,0,2.0,'#7a4b2e','#6a4126','#4a2a1a');B(x-.05,.02,x+.55,.5,2.0,2.12,'#9a6a40','#7a4b2e','#5a3424');const q=R(x+.25,.455,1.62);el(c,q[0],q[1],u*.15,u*.17,'#fbf6e6');const m=hr*Math.PI*2,h=hr/12*Math.PI*2;ln(c,q,[q[0]+Math.sin(m)*u*.11,q[1]-Math.cos(m)*u*.12],OUT,LW);ln(c,q,[q[0]+Math.sin(h)*u*.07,q[1]-Math.cos(h)*u*.08],OUT,LW*1.4);const pd=R(x+.25+Math.sin(t*2.4)*.07,.455,.6);ln(c,R(x+.25,.455,1.25),pd,'#c9a54a',LW);el(c,pd[0],pd[1],u*.06,u*.06,'#e8c86a')});
 // Tisch samt Geschirr in einem Stück, damit Gäste davor und dahinter die Teller nie verdecken
 const seats=[];const tafel=(x0,x1,y,w)=>{const Y=y+w,n=Math.max(2,Math.round((x1-x0)/.85));bench(x0+.1,x1-.1,y-.38);bench(x0+.1,x1-.1,Y+.38);
  add((x0+x1)/2+Y,()=>{for(const[a,d]of[[x0+.06,Y-.06],[x1-.06,Y-.06],[x1-.06,y+.06]])ln(c,R(a,d,0),R(a,d,.75),OUT,LW*1.8);B(x0,y,x1,Y,.75,.87,'#9a6a40','#9a6a40','#74502f');for(let k=0;k<n;k++){const x=x0+(k+.5)*(x1-x0)/n;plate(x,y+.2,.88,k);plate(x,Y-.18,.88,k+1);mug(x+.24,y+.26,.88);mug(x-.24,Y-.24,.88)}candle((x0+x1)/2,y+w/2,.88)});
  for(let k=0;k<n;k++){const x=x0+(k+.5)*(x1-x0)/n;seats.push([x,y-.34,'sit'],[x,Y+.44,'sitb'])}};
 if(hb){
  add(.05,()=>pf(c,[R(6.2,1.7,.01),R(10.3,1.7,.01),R(10.3,4.55,.01),R(6.2,4.55,.01)],'rgba(150,52,52,.8)'));add(.06,()=>pf(c,[R(6.4,1.9,.01),R(10.1,1.9,.01),R(10.1,4.35,.01),R(6.4,4.35,.01)],'rgba(214,170,96,.35)'));
  // Empfang: Schlüsselbrett mit vier Haken (belegte Zimmer ohne Schlüssel), Tresen mit Gästebuch und Glocke
  add(.1,()=>{const used=new Set(gastAt(b).map(g=>g.bed));pf(c,[R(.02,1.1,1.4),R(.02,2.5,1.4),R(.02,2.5,2.3),R(.02,1.1,2.3)],'#7a4b2e');pf(c,[R(.03,1.18,1.48),R(.03,2.42,1.48),R(.03,2.42,2.22),R(.03,1.18,2.22)],'#a87a4e',false);for(let k=0;k<4;k++){const q=R(.04,1.33+k*.31,2.05);el(c,q[0],q[1],u*.03,u*.03,'#3a3040',false);if(!used.has(k)){ln(c,q,[q[0],q[1]+u*.26],'#e8c86a',LW*1.8);el(c,q[0],q[1]+u*.05,u*.05,u*.05,'#e8c86a');ln(c,[q[0],q[1]+u*.24],[q[0]+u*.07,q[1]+u*.24],'#e8c86a',LW*1.6)}}});
  for(let y0=.9;y0<3.0;y0+=.7)add(1.4+y0+.35,()=>{B(1.15,y0,1.65,y0+.7,0,1.0,'#a87a4e','#8a5a36','#6a4126');B(1.08,y0-.04,1.72,y0+.74,1.0,1.08,'#c9a46a','#a87a4e','#8a5a36');if(y0<1)return;if(y0<2){pf(c,[R(1.18,y0+.12,1.09),R(1.62,y0+.12,1.09),R(1.62,y0+.58,1.09),R(1.18,y0+.58,1.09)],'#fbf6e6');ln(c,R(1.4,y0+.12,1.095),R(1.4,y0+.58,1.095),'#a89878',LW)}else{const q=R(1.4,y0+.35,1.08);c.beginPath();c.arc(q[0],q[1],u*.11,Math.PI,0);c.closePath();c.fillStyle='#e8c86a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();el(c,q[0],q[1]-u*.13,u*.03,u*.03,'#c9a54a')}});
  // Frühstücksbuffet unter der Rückwand
  add(4.15+.55,()=>{B(3.3,.08,5.0,.55,0,.9,'#8a5a36','#7a4b2e','#5a3424');B(3.24,.04,5.06,.6,.9,.98,'#f2ead6','#e0d4b8','#c9bb9a');for(const x of[3.72,4.14,4.56]){ln(c,R(x,.555,.08),R(x,.555,.84),'rgba(30,15,8,.4)',LW)}const q=R(3.6,.32,.98);el(c,q[0],q[1]-u*.05,u*.2,u*.12,'#c98f4a');for(const d of[-.08,.02,.12])ln(c,[q[0]+d*u-u*.03,q[1]-u*.12],[q[0]+d*u+u*.03,q[1]-u*.04],'#8a5a30',LW);const k=R(4.15,.32,.98);cyl(c,k[0],k[1],u*.12,u*.3,'#5a8cbd','#fbfdff');plate(4.45,.32,.98,0);const j=R(4.8,.32,.98);cyl(c,j[0],j[1],u*.08,u*.2,'#e8dcc0','#b5473a')});
  add(.02,()=>{const f=(x0,x1,z0,z1,k)=>{pf(c,[R(x0,.02,z0),R(x1,.02,z0),R(x1,.02,z1),R(x0,.02,z1)],'#8a5a36');pf(c,[R(x0+.08,.03,z0+.08),R(x1-.08,.03,z0+.08),R(x1-.08,.03,z1-.08),R(x0+.08,.03,z1-.08)],k?'#cfe2ee':'#8fb6dd',false);const m=R((x0+x1)/2,.04,(z0+z1)/2-.05);if(k){pf(c,[[m[0]-u*.03,m[1]+u*.2],[m[0]+u*.05,m[1]+u*.22],[m[0]+u*.03,m[1]-u*.2],[m[0]-u*.01,m[1]-u*.21]],'#c4463a');}else{pf(c,[[m[0]-u*.24,m[1]-u*.02],[m[0]+u*.24,m[1]+u*.18],[m[0]+u*.14,m[1]+u*.24],[m[0]-u*.16,m[1]+u*.1]],'#7a4b2e');pf(c,[[m[0],m[1]+u*.06],[m[0],m[1]-u*.3],[m[0]+u*.2,m[1]+u*.12]],'#fbf6e6')}};f(3.5,4.7,1.5,2.4,0);f(6.15,6.75,1.45,2.35,1)});
  clock(5.4);hearth(7.4);
  // Regal mit Buddelschiff und Büchern, darunter Lesesessel
  add(.3,()=>{for(const z of[1.35,2.05]){B(9.95,.02,11.7,.3,z,z+.07,'#a87a4e','#8a5a36','#6a4126')}const cs=['#b5473a','#3f6fb5','#3e7a52','#c98f2b','#8a5a9a'];for(let k=0;k<9;k++){const h=.3+(k*7%4)*.04;B(10.05+k*.1,.06,10.13+k*.1,.24,1.42,1.42+h,cs[k%5],cs[k%5],mix(cs[k%5],'#000000',.25))}const q=R(11.3,.2,1.56);el(c,q[0],q[1],u*.26,u*.13,'rgba(200,228,240,.85)');pf(c,[[q[0]-u*.14,q[1]+u*.02],[q[0]+u*.12,q[1]+u*.05],[q[0]+u*.06,q[1]+u*.09],[q[0]-u*.1,q[1]+u*.07]],'#7a4b2e',false);pf(c,[[q[0],q[1]+u*.02],[q[0],q[1]-u*.1],[q[0]+u*.09,q[1]+u*.02]],'#fbfdff',false);for(const x of[10.4,11.0,11.5]){const p=R(x,.18,2.12);cyl(c,p[0],p[1],u*.08,u*.18,['#c98f2b','#3e6a3a','#b5473a'][Math.round(x*2)%3],'#f6f0dc')}});
  for(const[y,col]of[[1.3,'#4a7a8a'],[2.85,'#a8604a']])add(11.2+y+.1,()=>{fpR(10.75,y-.38,11.6,y+.38,0,1.25);const d=mix(col,'#000000',.2),l=mix(col,'#ffffff',.18);B(11.4,y-.38,11.62,y+.38,0,1.2,l,col,d);B(10.8,y-.38,11.4,y-.22,0,.68,l,col,d);B(10.8,y-.22,11.4,y+.22,0,.46,l,col,d);B(10.8,y+.22,11.4,y+.38,0,.68,l,col,d)});
  add(11.15+2.08,()=>{const q=R(11.15,2.08,.6);ln(c,R(11.15,2.08,0),q,OUT,LW*2.4);el(c,q[0],q[1],u*.26,u*.13,'#9a6a40');cyl(c,q[0],q[1],u*.06,u*.14,'#fbfdff','#8a5a36')});
  tafel(6.7,9.8,2.75,.8);lampR(6.95);
  // Gepäck neben dem Aufgang zu den Zimmern
  add(11+5.3,()=>{trunk(10.6,4.75,11.6,5.3,0,.5,'#7a4b2e');trunk(10.75,4.82,11.45,5.22,.5,.34,'#5a6a3a')});
  add(2.6+5.0,()=>{const q=R(2.6,4.95,0);cyl(c,q[0],q[1],u*.2,u*.32,'#a8603a','#5a3a26');for(const[dx,h]of[[-.2,.8],[0,1.0],[.2,.78],[-.1,.6],[.12,.6]]){ln(c,[q[0]+dx*u*.3,q[1]-u*.32],[q[0]+dx*u,q[1]-u*h],'#3e7a42',LW*2);el(c,q[0]+dx*u,q[1]-u*h,u*.12,u*.15,'#5f9f56')}});
  const gs=gastAt(b).filter(g=>talGWhere(g,hr)==='stube');gs.slice(0,seats.length).forEach((g,i)=>{const s=seats[(i*3)%seats.length],p=talGFig(g),q=R(s[0],s[1],0);add(s[0]+s[1],()=>person(c,p,q[0],q[1],u/13,s[2],t,false,0,true))})
 }else{
  // Theke mit Zapfhahn, dahinter Flaschenregal; Fahrplan und Wegekarte an der Rückwand
  add(.25,()=>{for(const z of[1.35,1.9]){B(.02,.3,.3,2.2,z,z+.06,'#a87a4e','#8a5a36','#6a4126');for(let k=0;k<7;k++){const q=R(.18,.45+k*.25,z+.06),col=['#3e6a3a','#8a2a26','#c98f2b','#5a7a9a'][(k+(z>1.5?1:0))%4];pf(c,[[q[0]-u*.05,q[1]],[q[0]+u*.05,q[1]],[q[0]+u*.05,q[1]-u*.2],[q[0]+u*.02,q[1]-u*.32],[q[0]-u*.02,q[1]-u*.32],[q[0]-u*.05,q[1]-u*.2]],col)}}});
  add(1.4+2.0,()=>{B(.6,1.45,2.5,2.0,0,1.0,'#a87a4e','#8a5a36','#6a4126');B(.54,1.39,2.56,2.06,1.0,1.08,'#c9a46a','#a87a4e','#8a5a36');for(const x of[1.07,1.55,2.03])ln(c,R(x,2.005,.1),R(x,2.005,.92),'rgba(30,15,8,.35)',LW);const q=R(1.0,1.7,1.08);cyl(c,q[0],q[1],u*.17,u*.36,'#9a6a40','#7a4b2e');ln(c,[q[0]+u*.15,q[1]-u*.1],[q[0]+u*.26,q[1]-u*.06],'#c9a54a',LW*2);for(const x of[1.5,1.75,2.0])mug(x,1.78,1.08);const b0=R(2.32,1.7,1.08);el(c,b0[0],b0[1],u*.08,u*.05,'#c9a84a')});
  brl(.42,.62,.28,.62);
  add(.02,()=>{pf(c,[R(3.5,.02,1.15),R(5.3,.02,1.15),R(5.3,.02,2.35),R(3.5,.02,2.35)],'#8a5a36');pf(c,[R(3.58,.03,1.23),R(5.22,.03,1.23),R(5.22,.03,2.27),R(3.58,.03,2.27)],'#e8dcb8',false);pf(c,[R(3.58,.035,1.23),R(5.22,.035,1.23),R(5.22,.035,1.42),R(4.4,.035,1.55),R(3.58,.035,1.4)],'#9cc3de',false);c.strokeStyle='#8a5a36';c.lineWidth=LW*1.5;c.beginPath();[[3.7,1.75],[4.0,1.62],[4.3,1.9],[4.7,1.7],[5.1,1.95]].forEach(([x,z],i)=>{const q=R(x,.04,z);i?c.lineTo(...q):c.moveTo(...q)});c.stroke();for(const[x,z]of[[3.7,1.75],[4.3,1.9],[5.1,1.95]])el(c,...R(x,.04,z),u*.05,u*.05,'#d9473e',false);
   pf(c,[R(5.7,.02,1.2),R(7.1,.02,1.2),R(7.1,.02,2.3),R(5.7,.02,2.3)],'#5a3424');pf(c,[R(5.77,.03,1.27),R(7.03,.03,1.27),R(7.03,.03,2.23),R(5.77,.03,2.23)],'#36443c',false);for(let k=0;k<4;k++){const z=2.05-k*.2;ln(c,R(5.9,.04,z),R(6.2,.04,z),'rgba(250,250,235,.85)',LW*1.2);ln(c,R(6.35,.04,z),R(6.6+(k*3%4)*.1,.04,z),'rgba(250,250,235,.6)',LW*1.1)}});
  hearth(7.9);
  add(.1,()=>{ln(c,R(.02,3.0,1.75),R(.02,4.3,1.75),'#6a4126',LW*2.4);const n=Math.min(3,talRast(b).length);for(let k=0;k<3;k++){const y=3.2+k*.42,q=R(.04,y,1.72);el(c,q[0],q[1],u*.04,u*.04,'#3a3040',false);if(k>=n)continue;const col=['#5a6a8a','#8a4a3a','#5a7a4a'][k];pf(c,[q,R(.04,y-.17,1.6),R(.04,y-.22,.85),R(.04,y+.22,.85),R(.04,y+.17,1.6)],col);ln(c,q,R(.04,y,.88),'rgba(30,20,40,.35)',LW*.8)}});
  tafel(6.0,8.3,2.15,.75);tafel(8.0,9.9,4.3,.7);
  add(3.6+3.3,()=>{const q=R(3.6,3.3,.78);ln(c,R(3.6,3.3,0),q,OUT,LW*2.6);el(c,q[0],q[1],u*.5,u*.25,'#a06a40');mug(3.45,3.2,.8);mug(3.8,3.35,.8);const k=R(3.55,3.5,.8);pf(c,[[k[0]-u*.05,k[1]-u*.05],[k[0]+u*.07,k[1]-u*.05],[k[0]+u*.07,k[1]+u*.04],[k[0]-u*.05,k[1]+u*.04]],'#fbf6e6')});
  for(const[x,y]of[[2.95,3.3],[4.25,3.3]]){add(x+y,()=>{for(const[a,d]of[[-.13,.13],[.13,.13],[.13,-.13]])ln(c,R(x+a,y+d,0),R(x+a,y+d,.42),OUT,LW*1.5);B(x-.17,y-.17,x+.17,y+.17,.42,.48,'#8a5a36','#7a4b2e','#5a3424')});seats.push([x,y+.03,'sit'])}
  add(5.7+5.2,()=>{trunk(5.2,4.75,6.1,5.2,0,.48,'#7a4b2e');trunk(5.35,4.8,5.95,5.15,.48,.3,'#5a6a3a')});
  const rs=talRast(b);rs.forEach((p,i)=>{const o=[4,13,0,5,8,14,1,9][i],s=seats[o%seats.length],q=R(s[0],s[1],0);add(s[0]+s[1],()=>person(c,p,q[0],q[1],u/13,s[2],t,false,0,true))});
  lampR(3.3)}}
// Nebenräume
function talSub(c,R,u,b,t,add,L,k,hr){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),fp=(x0,y0,x1,y1,z0,z1)=>{R(x0,y0,z0);R(x1,y1,z1)};
 if(k[0]==='t'&&k[1]==='z'){const n=+k[2],g=gastAt(b).find(q=>q.bed===n),wh=g?talGWhere(g,hr):'',col=['#3f6fb5','#3e7a52','#b5473a','#8a5a9a'][n],P=g&&talGFig(g);
  add(.05,()=>{const m=R(1.95,2.35,.01);el(c,m[0],m[1],u*.95,u*.47,mix(col,'#ffffff',.25));el(c,m[0],m[1],u*.7,u*.34,mix(col,'#ffffff',.55),false)});
  add(.55+3.0,()=>{B(.12,1.0,.95,3.0,0,.36,'#a87a4e','#8a5a36','#6a4126');B(.12,1.0,.95,1.1,.36,.95,'#9a6a40','#8a5a36','#6a4126');B(.12,2.92,.95,3.0,.36,.6,'#9a6a40','#8a5a36','#6a4126');B(.17,1.1,.9,2.92,.36,.5,'#f6f2ea','#e2dccf','#cdc5b5');const w=R(.53,1.36,.56);el(c,w[0],w[1],u*.24,u*.12,'#fbfdff');
   if(wh==='bed'){const h=R(.53,1.42,.64);el(c,h[0],h[1],u*.17,u*.16,'#f2c9a5');c.beginPath();c.ellipse(h[0],h[1]-u*.05,u*.18,u*.11,0,Math.PI,0);c.fillStyle=g.h;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}B(.17,1.68,.9,2.9,.5,wh==='bed'?.68:.58,col,mix(col,'#000000',.1),mix(col,'#000000',.28));for(const y of[2.0,2.4])ln(c,R(.17,y,wh==='bed'?.685:.585),R(.9,y,wh==='bed'?.685:.585),mix(col,'#ffffff',.5),LW*1.4);
   if(wh==='bed'){const h=R(.53,1.42,.9),f=(t*.35+n*.3)%1;c.save();c.font=`600 ${u*.32}px Fredoka`;c.fillStyle='#ffffff';c.globalAlpha=1-f;c.fillText('z',h[0]+u*.2+f*u*.25,h[1]-u*.1-f*u*.5);c.restore()}});
  // Waschtisch mit Schüssel und Spiegel, gegenüber Stuhl und Koffer
  add(2.55+.8,()=>{B(2.2,.2,2.85,.75,0,.78,'#a87a4e','#8a5a36','#6a4126');const q=R(2.52,.48,.78);el(c,q[0],q[1]-u*.05,u*.2,u*.09,'#fbfdff');el(c,q[0],q[1]-u*.05,u*.14,u*.055,'#bcd6e8',false);const j=R(2.75,.32,.78);cyl(c,j[0],j[1],u*.06,u*.2,'#fbfdff','#dfe6ee')});
  add(.5+.6,()=>{B(.15,.35,.6,.8,0,.5,'#9a6a40','#7a4b2e','#5a3424');const q=R(.38,.58,.5);cyl(c,q[0],q[1],u*.04,u*.15,'#fbf3dc','#e8dcc0');if(g&&wh!=='bed'||hr>=18&&hr<22){el(c,q[0],q[1]-u*.2,u*.035,u*.06,'#ffd27a',false);L.push([q[0],q[1]-u*.2,45,.7])}});
  add(2.4+2.1,()=>{for(const[a,d]of[[2.15,2.25],[2.55,2.25],[2.55,1.9]])ln(c,R(a,d,0),R(a,d,.42),OUT,LW*1.5);B(2.12,1.87,2.58,2.28,.42,.48,'#a87a4e','#8a5a36','#6a4126')});
  if(g){add(2.3+3.45,()=>{B(1.95,3.05,2.7,3.4,0,.46,g.c,mix(g.c,'#000000',.1),mix(g.c,'#000000',.3));for(const x of[2.12,2.53])ln(c,R(x,3.4,0),R(x,3.4,.46),'#c9a84a',LW*1.3);const q=R(2.33,3.4,.5);c.strokeStyle=OUT;c.lineWidth=LW*1.2;c.beginPath();c.arc(q[0],q[1],u*.09,Math.PI,0);c.stroke()});
   if(wh==='room'){const q=R(2.35,2.12,0);add(2.35+2.32,()=>person(c,P,q[0],q[1],u/13,'sit',t,false,0,true))}}
  else add(1e5,()=>{const q=R(1.6,2.6,0);c.font=`600 ${Math.max(9,u*.26)}px Fredoka,sans-serif`;c.fillStyle='rgba(255,255,255,.85)';c.textAlign='center';c.fillText(TLx('Frei','Free'),q[0],q[1]);c.textAlign='left'});return}
 if(k==='tk'){// Küche: gemauerter Herd mit Töpfen, Arbeitstisch, Vorräte
  add(.6+2.5,()=>{B(.12,.9,.95,2.7,0,.9,'#5a5560','#a89a8a','#8a7c6c');B(.08,.86,1.0,2.74,.9,.97,'#4a4652','#3a3640','#2b2834');for(const y of[1.3,2.2]){pf(c,[R(.955,y-.22,.3),R(.955,y+.22,.3),R(.955,y+.22,.66),R(.955,y-.22,.66)],'#2b2230');const f=.6+.3*Math.sin(t*6+y);pf(c,[R(.96,y-.14,.33),R(.96,y+.14,.33),R(.96,y+Math.sin(t*4)*.04,.6)],`rgba(255,${130+50*f|0},50,.95)`,false)}
   for(const[y,r,col]of[[1.3,.2,'#c8743c'],[2.15,.24,'#5a6068']]){const q=R(.54,y,.97);cyl(c,q[0],q[1],u*r,u*.26,col,'#e8c890');for(let j=0;j<3;j++){const f=(t*.45+j/3+y)%1;el(c,q[0]+Math.sin(t+j*2)*u*.06,q[1]-u*(.4+f*.7),u*(.07+f*.09),u*(.06+f*.07),`rgba(250,250,252,${(.5*(1-f)).toFixed(2)})`,false)}}});
  {const q=R(.96,1.8,.45);L.push([q[0],q[1],90,.9,'#ff9a50'])}
  add(.1,()=>{ln(c,R(.02,.9,2.1),R(.02,2.8,2.1),'#3a3640',LW*2.2);[[1.1,.17,'#c8743c'],[1.55,.14,'#8a8f9a'],[1.98,.18,'#c8743c'],[2.45,.13,'#8a8f9a']].forEach(([y,r,col])=>{const q=R(.05,y,2.1);ln(c,q,[q[0],q[1]+u*.25],OUT,LW*1.6);el(c,q[0],q[1]+u*(.25+r),u*r*.8,u*r,col)})});
  add(3.0+2.9,()=>{for(const[a,d]of[[2.1,2.85],[3.75,2.85],[3.75,2.1]])B(a-.05,d-.05,a+.05,d+.05,0,.8,null,'#7a4b2e','#5a3424');B(2.0,2.0,3.85,2.95,.8,.9,'#c9a46a','#a87a4e','#8a5a36');const q=R(2.35,2.35,.9);el(c,q[0],q[1]-u*.05,u*.2,u*.12,'#c98f4a');const w=R(2.95,2.6,.9);pf(c,[R(2.7,2.4,.91),R(3.2,2.4,.91),R(3.2,2.8,.91),R(2.7,2.8,.91)],'#e2c088');el(c,w[0]-u*.06,w[1]-u*.03,u*.13,u*.05,'#a8bccc');for(const[x,y,cl]of[[3.45,2.3,'#e8862e'],[3.6,2.45,'#e8862e'],[3.5,2.65,'#5f9f46'],[3.68,2.7,'#b5473a']]){const p=R(x,y,.9);el(c,p[0],p[1]-u*.05,u*.08,u*.07,cl)}});
  add(4.4+.65,()=>{B(3.6,.12,4.85,.5,0,1.7,'#9a6a40','#7a4b2e','#5a3424');for(const z of[.15,.68,1.2]){pf(c,[R(3.68,.505,z),R(4.77,.505,z),R(4.77,.505,z+.42),R(3.68,.505,z+.42)],'#4a2f20',false);for(let j=0;j<4;j++){const q=R(3.83+j*.27,.51,z+.02);pf(c,[[q[0]-u*.08,q[1]],[q[0]+u*.08,q[1]],[q[0]+u*.08,q[1]-u*.24],[q[0]-u*.08,q[1]-u*.24]],['#e8dcc0','#b5473a','#c98f2b','#6a8f52'][(j+Math.round(z*4))%4])}}});
  for(const[x,y]of[[.45,3.45],[.95,3.55]])add(x+y,()=>{fp(x-.22,y-.2,x+.22,y+.2,0,.6);const q=R(x,y,0);c.beginPath();c.moveTo(q[0]-u*.25,q[1]);c.quadraticCurveTo(q[0]-u*.3,q[1]-u*.42,q[0]-u*.08,q[1]-u*.55);c.lineTo(q[0]+u*.08,q[1]-u*.55);c.quadraticCurveTo(q[0]+u*.3,q[1]-u*.42,q[0]+u*.25,q[1]);c.closePath();c.fillStyle='#d8c49a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()});
  return}
 // Pferdestall: Boxen mit Stroh, Heuraufe, Tränke. So viele Pferde wie Durchreisende (abends bleiben zwei über Nacht)
 add(.01,()=>pf(c,[R(.05,.05,.01),R(5.45,.05,.01),R(5.45,3.95,.01),R(.05,3.95,.01)],'#d9bd78',false));
 add(.02,()=>{for(let i=0;i<70;i++){const q=R(.2+hsh(i,2)*5.1,.2+hsh(i,5)*3.6,.012),a=hsh(i,8)*3;ln(c,q,[q[0]+Math.cos(a)*u*.16,q[1]+Math.sin(a)*u*.07],i%2?'#b8944a':'#f0d898',LW*.9)}});
 const n=Math.max(hr<8||hr>=20?2:0,Math.min(3,talRast(b).length)),xs=[.95,2.75,4.55];
 for(const x of[1.8,3.65])add(x+2.6,()=>{B(x-.05,.95,x+.05,2.6,.55,.65,'#a87a4e','#8a5a36','#6a4126');B(x-.05,.95,x+.05,2.6,.95,1.05,'#a87a4e','#8a5a36','#6a4126');for(const y of[1.0,2.55])B(x-.08,y-.08,x+.08,y+.08,0,1.2,'#a87a4e','#8a5a36','#6a4126')});
 xs.forEach((x,i)=>{if(i<n)add(x+1.95,()=>{fp(x-.5,1.5,x+.5,2.0,0,1.4);const q=R(x,1.75,0);animal(c,'pferd',q[0],q[1],u/19,t,i*3+b.id,RMIR?-1:1,false)});});
 add(4.7+.55,()=>{B(3.75,.15,5.3,.5,0,.5,'#8a6a4a','#7a5a3c','#5a4030');pf(c,[R(3.82,.2,.51),R(5.23,.2,.51),R(5.23,.45,.51),R(3.82,.45,.51)],'#7ab0d6',false)});
 add(.95+.6,()=>{B(.25,.15,1.65,.55,0,.45,'#8a5a36','#7a4b2e','#5a3424');const q=R(.95,.35,.5);for(const d of[-.45,-.15,.18,.45])el(c,q[0]+d*u,q[1]+d*u*.5-u*.03,u*.22,u*.16,'#e3c066')});
 add(4.75+3.3,()=>{B(4.3,2.95,5.2,3.45,0,.5,'#e8cc7a','#d2b05c','#b08f42');for(const x of[4.55,4.95])ln(c,R(x,3.455,0),R(x,3.455,.5),'#8a5a30',LW*1.2)});
 add(.6+3.4,()=>{const q=R(.55,3.35,0);cyl(c,q[0],q[1],u*.2,u*.3,'#9a9fac','#7ab0d6');c.strokeStyle=OUT;c.lineWidth=LW*1.2;c.beginPath();c.arc(q[0],q[1]-u*.3,u*.2,Math.PI,0);c.stroke()});
 add(1.35+3.5,()=>{const q=R(1.35,3.45,0);ln(c,q,[q[0]+u*.12,q[1]-u*1.3],OUT,LW*2.6);ln(c,q,[q[0]+u*.12,q[1]-u*1.3],'#a87a4e',LW*1.3);for(const d of[-.1,0,.1])ln(c,[q[0]+u*(.12+d),q[1]-u*1.3],[q[0]+u*(.13+d),q[1]-u*1.62],'#8a8f9a',LW*1.4)})}

// ===== 6.73 (Finn): Kran, Fisch- und Eisgebäude nur direkt am Wasser =====
Object.assign(BT.hafenkran,{need:'coast'});Object.assign(BT.fischmarkt,{need:'coast'});Object.assign(BT.stockfischgestell,{need:'coast'});Object.assign(BT.forellenteich,{need:'water'});Object.assign(BT.eiskeller,{need:'water'});
{const o=needTxt;needTxt=function(d){const r=o(d);return S&&S.tal&&d.need==='coast'?r+' · '+TLx('direkt am Meer','right by the sea'):r}}
// Kran und Fischmarkt setzt das Kontor selbst: Ältere, die zu weit weg stehen, rücken beim Laden kostenlos ans Meer. Selbst gebaute Häuser bleiben, wo sie sind.
function talShore(){if(!S||!S.tal||window.VISIT||window.TUT)return 0;const a=hafAnchor();let n=0;if(!a)return 0;for(const b of S.b){if(b.type!=='hafenkran'&&b.type!=='fischmarkt'||!needOK(b.type,b.x,b.y,b.rot||0))continue;const was=built(b),dn=b.done,du=b.dur,sp=hafSpot(b.type,a,16);if(!sp)continue;moveB(b,sp[0],sp[1],sp[2]);if(was){b.done=now();b.dur=1}else{b.done=dn;b.dur=du}n++;
  news(TLx(`${BT[b.type].n} steht jetzt direkt am Meer.`,`The ${hafN(b.type).toLowerCase()} now stands right by the sea.`))}if(n){TALIMG=null;TALWD=null}return n}
// Auf der Karte der Nordküste liegt das Meer im Dorf als normales Wasser. Ob ein Wasserfeld Meer ist, weiß nur die große Karte.
const talIsSea=(x,y)=>{if(!inMap(x,y)||!TT[ix(x,y)])return false;const X=x+S.tal.ox,Y=y+S.tal.oy;return X>=0&&Y>=0&&X<TALW&&Y<TALH&&talGrid().T[X+Y*TALW]===4};
const talNearSea=(x,y,w,h)=>{for(let j=0;j<h;j++)if(talIsSea(x-1,y+j)||talIsSea(x+w,y+j))return true;for(let i=0;i<w;i++)if(talIsSea(x+i,y-1)||talIsSea(x+i,y+h))return true;return false};
{const o=needOK;needOK=function(type,x,y,rot){if(S&&S.tal&&BT[type]&&BT[type].need==='coast'){const d=DT(type,rot||0);return talNearSea(x,y,d.w,d.h)?'':'Muss direkt am Meer stehen.'}return o.apply(this,arguments)}}

// ===== 6.73 Einmal aufräumen beim Laden =====
// Die erste Wegstation entsteht aus dem Hof der Gründung und behielt dessen zwei Kühe.
function talNoCows(){if(!S||!S.tal)return 0;let n=0;for(const b of S.b)if(b.type==='wegstation'&&b.animals){n+=b.animals.length;delete b.animals}return n}
function talTidy(){try{if(window.VISIT)return;const a=talNoCows(),s=talShore();if(a||s)save()}catch(e){console.error(e)}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);talTidy();return r}}
talTidy();// der erste Spielstand ist schon geladen, bevor tal.js läuft

// ===== 6.74 (Finn): Die Testkarte ist weg =====
// Intern bleibt der Schlüssel 'TEST' als „ohne Gruppe“ (keine erfundenen Nachbarn, kein Brett). Ein schon gegründetes Küstendorf bleibt (meta.tal.ov).
// Neu gründen geht nur in einer echten Gruppe. Tests schalten das mit window.TALDEV=1 frei.
TALTEST.nb.length=0;TALTEST.name=['Ohne Gruppe','No group'];
function gFirst(T){for(const k in T.G)if(k!=='TEST'&&k!=='__solo'&&T.G[k].grp&&T.G[k].grp.real&&!T.G[k].grp.gone)return k;return'TEST'}
{const o=talStore;talStore=function(){const r=o();const T=r[1];if(T.cur==='TEST'){const k=gFirst(T);if(k!=='TEST'){T.cur=k;r[0].tal=T;metaSet(r[0])}}
 if(!r[0].noTest){const m=r[0];m.noTest=1;const X=T.G.TEST;if(X&&X.grp)X.grp.nb=[];const B=m.brett;if(B&&B.mine)for(const q of B.mine)if(!q.done&&!q.back){q.back=1;try{brettGive(q.vid,q.give[0],q.give[1])}catch(e){}}m.tal=T;metaSet(m)}return r}}
{const o=talFound;talFound=function(i){if(talCode()==='TEST'&&!window.TALDEV){toast(TLx('Gründe zuerst eine Gruppe oder tritt mit einem Code bei. Dein Küstendorf gründest du dann dort.','First start a group or join with a code. You found your coastal village there.'));return null}return o(i)}}
{const o=talInfoHtml;talInfoHtml=function(){let h=o();if(talCode()==='TEST'&&!window.TALDEV&&!talOvRaw()){h=h.replace(/<button class="btn"[^>]*data-tal(found|pick)="\d+"[^>]*>[\s\S]*?<\/button>/g,'');if(TALSEL!=null)h=h.replace('</div></div>',`<p class="lt">${TLx('Gründen geht, sobald du in einer Gruppe bist.','You can found a village once you are in a group.')}</p></div></div>`)}return h}}
{const o=brettModal;brettModal=function(){if(!talReal()){modal(`<h1>${TLx('Aushangbrett','Notice board')}</h1><p>${TLx('Das Aushangbrett teilst du mit deiner Gruppe. Tritt einer Gruppe bei oder gründe eine, dann hängen hier die Zettel deiner Mitspieler. Beim Händler kannst du immer verkaufen.','You share the notice board with your group. Join or start a group, then your fellow players’ notes hang here. You can always sell to the trader.')}</p><div class="row"><button class="btn light" data-sello>${TLx('Händler','Trader')}</button><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`);return}return o()}}
