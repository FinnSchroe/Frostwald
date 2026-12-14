// ---- Rathaus innen ----
const RHMUS=[{id:-71,sex:'m',look:{c:'#2f3f5f',h:'#2b2238',r:'#3a2a1f',hs:1}},{id:-72,sex:'f',look:{c:'#6a2a3a',h:'#5a3a26',r:'#5a3a26',hs:1}},{id:-73,sex:'m',look:{c:'#2b2238',h:'#2b2238',r:'#8a6a44',hs:0}}];
function rhRoom(c,R,u,b,t,add,L,RV,hr,g){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),PT=PLANO&&PLANO.partB,EN=LANG==='en',GO='#d9a848',WD='#7a4b2e',WD2='#5a3424';
 const legs4=(x0,y0,x1,y1,h,col)=>{for(const[a,bb]of[[x0+.06,y1-.06],[x1-.06,y1-.06],[x1-.06,y0+.06]])ln(c,R(a,bb,0),R(a,bb,h),col||WD2,LW*1.8)};
 const chair=(x,y,back,col)=>{const cl=col||'#8a2f3a';legs4(x-.17,y-.17,x+.17,y+.17,.45,WD2);B(x-.2,y-.2,x+.2,y+.2,.45,.55,cl,mix(cl,'#000000',.1),mix(cl,'#000000',.25));if(back==='n')B(x-.2,y-.22,x+.2,y-.14,.55,1.2,WD,WD,WD2);else if(back==='s')B(x-.2,y+.14,x+.2,y+.22,.55,1.2,WD,WD,WD2);else if(back==='S'){B(x-.34,y-.22,x+.34,y+.22,.45,.55,cl,mix(cl,'#000000',.1),mix(cl,'#000000',.25));B(x-.34,y+.15,x+.34,y+.25,.55,.98,WD,WD,WD2)}else if(back==='E'){B(x-.22,y-.34,x+.22,y+.34,.45,.55,cl,mix(cl,'#000000',.1),mix(cl,'#000000',.25));B(x+.15,y-.34,x+.25,y+.34,.55,.98,WD,WD,WD2)}else if(back==='w')B(x-.22,y-.2,x-.14,y+.2,.55,1.2,WD,WD,WD2);else if(back==='e')B(x+.14,y-.2,x+.22,y+.2,.55,1.2,WD,WD,WD2)};
 const pers=(p,x,y,an,mv,dk)=>{const q=R(x,y,0);RHIT.push({p,x:q[0],y:q[1]-u});add(dk!=null?dk:x+y,()=>person(c,p,q[0],q[1],u/13,an,t,!!mv,t*9,true))};
 const lustre=(x,y,z)=>{const q=R(x,y,z);add(.3,()=>{ln(c,R(x,y,RZ),q,OUT,LW);el(c,q[0],q[1],u*.34,u*.1,GO);for(let k=0;k<6;k++){const a=k/6*6.283,p2=[q[0]+Math.cos(a)*u*.3,q[1]+Math.sin(a)*u*.09-u*.05];ln(c,p2,[p2[0],p2[1]-u*.1],'#fbf6ea',LW*1.2);el(c,p2[0],p2[1]-u*.13,u*.03,u*.05,'#ffd27a',false)}});L.push([q[0],q[1],110,1])};
 const frame=(x0,x1,z0,z1,fill,wall)=>{add(0,()=>{const q=wall==='w'?[R(0,x0,z0),R(0,x1,z0),R(0,x1,z1),R(0,x0,z1)]:[R(x0,0,z0),R(x1,0,z0),R(x1,0,z1),R(x0,0,z1)];pf(c,q,GO);const m=.06,q2=wall==='w'?[R(0,x0+m,z0+m),R(0,x1-m,z0+m),R(0,x1-m,z1-m),R(0,x0+m,z1-m)]:[R(x0+m,0,z0+m),R(x1-m,0,z0+m),R(x1-m,0,z1-m),R(x0+m,0,z1-m)];fill(q2)})};
 const land=q=>{pf(c,q,'#9ec3d8');pf(c,[q[0],q[1],[q[1][0],q[1][1]-(q[1][1]-q[2][1])*.45],[q[0][0],q[0][1]-(q[0][1]-q[3][1])*.35]],'#6a9a5a',false)};
 if(RV==='buero'){// Amtszimmer: Schreibtisch, Sessel, Bücherwand, Aktenschrank, Dorfkarte, Fahne
  add(.4,()=>{pf(c,[R(1.0,1.0,.01),R(3.8,1.0,.01),R(3.8,3.4,.01),R(1.0,3.4,.01)],'#8a2f3a');pf(c,[R(1.15,1.15,.012),R(3.65,1.15,.012),R(3.65,3.25,.012),R(1.15,3.25,.012)],'#a8423e');ln(c,R(1.2,1.2,.013),R(3.6,1.2,.013),GO,LW*.8);ln(c,R(1.2,3.2,.013),R(3.6,3.2,.013),GO,LW*.8)});
  if(!PT){frame(.35,1.35,1.2,1.95,q=>{pf(c,q,'#efe2bc');const cx=(q[0][0]+q[2][0])/2,cy=(q[0][1]+q[2][1])/2;el(c,cx-u*.12,cy,u*.18,u*.1,'#8fb86a',false);el(c,cx+u*.2,cy+u*.03,u*.1,u*.06,'#7aa6c9',false);ln(c,[cx-u*.35,cy+u*.08],[cx+u*.35,cy-u*.05],'#a8784e',LW*.8)});
   add(0,()=>{const q=R(3.75,0,1.9);el(c,q[0],q[1],u*.17,u*.17,'#fbfdff');const hh=(g%12)/12*6.283;ln(c,q,[q[0]+Math.sin(hh)*u*.09,q[1]-Math.cos(hh)*u*.09],OUT,LW);ln(c,q,[q[0]+Math.sin((g%1)*6.283)*u*.13,q[1]-Math.cos((g%1)*6.283)*u*.13],OUT,LW*.7)})}
  add(.2+1.8,()=>{B(.08,.3,.48,2.1,0,2.15,mix(WD,'#ffffff',.14),WD,WD2);for(let s2=0;s2<4;s2++){const z=.2+s2*.5;B(.1,.32,.46,2.08,z,z+.04,WD,WD,WD2);for(let k=0;k<9;k++){const y=.38+k*.19,cl=['#8a2f3a','#2f4f6f','#3e6a52','#c9a24a','#5a3a5a'][(k+s2)%5];pf(c,[R(.46,y,z+.04),R(.46,y+.15,z+.04),R(.46,y+.15,z+.4),R(.46,y,z+.4)],cl)}}});
  add(3.75+.6,()=>{B(3.6,.2,4.3,.68,0,1.45,'#8a5a38',WD,WD2);for(const z of[.25,.6,.95,1.3]){const q=R(3.95,.68,z);el(c,q[0],q[1],u*.05,u*.03,GO,false)}});
  add(.6+3.5,()=>{const p0=R(.6,3.5,0),p1=R(.6,3.5,2.0);ln(c,p0,p1,OUT,LW*1.8);ln(c,p0,p1,'#e8e2d4',LW*.8);el(c,p1[0],p1[1],u*.04,u*.04,GO);const w=Math.sin(t*1.4)*u*.03;pf(c,[[p1[0],p1[1]+u*.05],[p1[0]+u*.42,p1[1]+u*.1+w],[p1[0]+u*.42,p1[1]+u*.42+w],[p1[0],p1[1]+u*.37]],'#c4442e');pf(c,[[p1[0],p1[1]+u*.18],[p1[0]+u*.42,p1[1]+u*.23+w],[p1[0]+u*.42,p1[1]+u*.29+w],[p1[0],p1[1]+u*.24]],'#fbfdff',false)});
  add(4.0+3.5,()=>{const q=R(4.0,3.5,0);cyl(c,q[0],q[1],u*.16,u*.3,'#b0623a','#8a4a2a');el(c,q[0],q[1]-u*.55,u*.26,u*.22,'#4f8a4a');el(c,q[0]-u*.1,q[1]-u*.7,u*.14,u*.12,'#5f9f56')});
  // Sessel hinter dem Schreibtisch, davor zwei Besucherstühle
  add(2.4+.85-.05,()=>{legs4(2.12,.58,2.68,1.1,.45,WD2);B(2.12,.58,2.68,1.1,.42,.56,'#7a2a34','#6a2430','#541c26');B(2.12,.5,2.68,.62,.56,1.45,'#7a2a34','#6a2430','#541c26');el(c,...R(2.4,.56,1.45),u*.2,u*.06,'#7a2a34')});
  add(1.6+2.0+.4,()=>{legs4(1.6,1.3,3.2,2.0,.76,WD2);B(1.55,1.25,3.25,2.05,.76,.86,'#8a5a38',WD,WD2);B(1.6,1.95,3.2,2.0,.4,.76,null,WD,WD2);const pa=R(2.1,1.55,.87);pf(c,[R(1.9,1.45,.87),R(2.3,1.45,.87),R(2.3,1.75,.87),R(1.9,1.75,.87)],'#fbf8ef');const ik=R(2.7,1.45,.87);cyl(c,ik[0],ik[1],u*.05,u*.08,'#2b2238','#3a3a4a');ln(c,ik,[ik[0]+u*.06,ik[1]-u*.2],'#f6f0dc',LW*.8);
   const lp=R(3.0,1.4,.87);ln(c,lp,[lp[0],lp[1]-u*.32],GO,LW*1.2);pf(c,[[lp[0]-u*.14,lp[1]-u*.3],[lp[0]+u*.14,lp[1]-u*.3],[lp[0]+u*.1,lp[1]-u*.4],[lp[0]-u*.1,lp[1]-u*.4]],'#3e7a52');if(hr>16||hr<8)L.push([lp[0],lp[1]-u*.3,55,.9])});
  chairP(add,chair,1.95,2.6,'s');chairP(add,chair,2.85,2.6,'s');
  const m=S.p.find(p=>p.id===S.mayor),ma=m&&A.get(m.id);if(m&&ma&&ma.hide&&!(ma.path&&ma.path.length)&&ma.key==='w'+b.id){const ST=[[2.4,.84,'sit'],[2.4,.84,'sit'],[.85,1.2,'work'],[2.4,.84,'sit'],[3.4,1.05,'work'],[2.4,.84,'sit']];ST.D=9;const w=stationWalk(0,t,ST,m.id);pers(m,w[0],w[1],w[2]?null:w[3],w[2],!w[2]&&w[3]==='sit'?2.4+.84:null)}
  return}
 if(RV==='rat'){// Ratssaal: lange Tafel mit grünem Tuch, Wappen, Bilder, Kronleuchter
  if(!PT){add(0,()=>{const bot=R(3.75,0,1.15);c.beginPath();c.moveTo(...R(3.4,0,2.05));c.lineTo(...R(4.1,0,2.05));c.lineTo(...R(4.1,0,1.6));c.quadraticCurveTo(...R(4.05,0,1.25),...bot);c.quadraticCurveTo(...R(3.45,0,1.25),...R(3.4,0,1.6));c.closePath();c.fillStyle='#2f4f8f';c.fill();c.strokeStyle=GO;c.lineWidth=LW*1.6;c.stroke();
    const m2=R(3.75,0,1.65);pf(c,[[m2[0]-u*.12,m2[1]-u*.15],[m2[0]+u*.12,m2[1]-u*.15],[m2[0]+u*.12,m2[1]+u*.08],[m2[0],m2[1]+u*.18],[m2[0]-u*.12,m2[1]+u*.08]],'#c4442e');el(c,m2[0],m2[1]-u*.32,u*.09,u*.06,GO)});
   frame(.25,1.3,1.25,2.0,land);frame(4.45,5.6,1.25,2.0,land)}
  lustre(3,2,2.5);
  add(2,()=>{legs4(1.2,1.5,4.8,2.5,.74,WD2);B(1.15,1.45,4.85,2.55,.74,.84,'#3e6a52','#2f5a44','#244a38');for(let k=0;k<5;k++){const q=R(1.6+k*.75,2.15,.85);pf(c,[R(1.5+k*.75,1.95,.85),R(1.75+k*.75,1.95,.85),R(1.75+k*.75,2.25,.85),R(1.5+k*.75,2.25,.85)],'#fbf8ef')}const ca=R(3,1.75,.85);cyl(c,ca[0],ca[1],u*.06,u*.22,'#d8eef6','#eef8fc')});
  const back=[1.6,2.35,3.1,3.85,4.5].map(x=>[x,1.12,'sit','n']),front=[1.6,2.35,3.1,3.85,4.5].map(x=>[x,2.9,'sitb','s']),seats=[[.82,2.0,'sit','w'],...back,...front,[5.18,2.0,'sitbx','e']];
  const SK=(i,bk,pp)=>(bk==='s'||bk==='e'?3:1)+i*.01+(pp?(bk==='s'||bk==='e'?0:.005):(bk==='s'||bk==='e'?.005:0));
  const M=S.p.filter(p=>{const a=A.get(p.id);return a&&a.hide&&!(a.path&&a.path.length)&&a.key==='rat'+b.id}).sort((a,b2)=>(a.id===S.mayor?-1:0)-(b2.id===S.mayor?-1:0)||a.id-b2.id);
  seats.forEach(([x,y,,bk],i)=>add(SK(i,bk,0),()=>chair(x,y,bk)));
  M.slice(0,seats.length).forEach((p,i)=>{const s2=seats[i];pers(p,s2[0],s2[1],s2[2],false,SK(i,s2[3],1))});
  if(!M.length)add(1e5,()=>{const q=R(3,3.75,0);c.font=`500 ${Math.max(10,u*.22)}px Fredoka`;c.fillStyle='rgba(255,255,255,.75)';c.textAlign='center';c.fillText(EN?'The council meets here':'Hier tagt der Gemeinderat',q[0],q[1]);c.textAlign='left'});
  return}
 // Ballsaal: Kronleuchter, Fenster mit Samtvorhängen, Bühne für die Kapelle, Büfett, Rednerpult
 if(!PT)add(0,()=>{for(const x of[1.6,4.4,6.4,8.6]){pf(c,[R(x,0,.5),R(x+.9,0,.5),R(x+.9,0,2.3),R(x,0,2.3)],'#9ec3d8');ln(c,R(x+.45,0,.5),R(x+.45,0,2.3),'#fbfdff',LW);pf(c,[R(x-.25,0,.1),R(x+.05,0,.1),R(x+.05,0,2.5),R(x-.25,0,2.5)],'#8a2f3a');pf(c,[R(x+.85,0,.1),R(x+1.15,0,.1),R(x+1.15,0,2.5),R(x+.85,0,2.5)],'#8a2f3a');pf(c,[R(x-.3,0,2.4),R(x+1.2,0,2.4),R(x+1.2,0,2.6),R(x-.3,0,2.6)],GO)}});
 // Vertäfelung aus dunklem Holz mit Goldleiste, Girlanden mit roten Schleifen, roter Läufer von der Tür
 add(0,()=>{const pan=(Q,a0,a1)=>{for(let a=a0;a+.75<=a1;a+=.9){pf(c,[Q(a,.08),Q(a+.8,.08),Q(a+.8,.88),Q(a,.88)],'#7a4b2e');pf(c,[Q(a+.1,.18),Q(a+.7,.18),Q(a+.7,.78),Q(a+.1,.78)],'#8a5a38');ln(c,Q(a+.1,.78),Q(a+.7,.78),'rgba(255,230,170,.35)',LW*.7)}ln(c,Q(a0,.92),Q(a1,.92),GO,LW*2.2);ln(c,Q(a0,.02),Q(a1,.02),'#4a2a1e',LW*2);
   for(let a=a0;a+1.3<=a1+.01;a+=1.3){const p0=Q(a,2.75),p1=Q(a+1.3,2.75),m=Q(a+.65,2.35);c.strokeStyle='#3e7a52';c.lineWidth=LW*3.2;c.beginPath();c.moveTo(...p0);c.quadraticCurveTo(m[0],m[1]+(m[1]-p0[1])*.6,...p1);c.stroke();c.strokeStyle='#5f9f56';c.lineWidth=LW*1.4;c.stroke();el(c,p0[0],p0[1],u*.07,u*.07,'#c4442e');pf(c,[[p0[0],p0[1]],[p0[0]-u*.08,p0[1]+u*.2],[p0[0]+u*.02,p0[1]+u*.14]],'#c4442e')}};
  pan((a,z)=>R(0,a,z),.1,6.6);if(!PT)pan((a,z)=>R(a,0,z),.1,RX-.1)});
 add(.35,()=>{pf(c,[R(0,6.85,.01),R(3.2,6.85,.01),R(3.2,7.45,.01),R(0,7.45,.01)],'#8a2f3a');ln(c,R(0,6.9,.012),R(3.15,6.9,.012),GO,LW);ln(c,R(0,7.4,.012),R(3.15,7.4,.012),GO,LW)});
 lustre(2.8,3.6,2.6);lustre(5.25,4.2,2.6);lustre(7.7,3.6,2.6);
 add(9.4+1.1+.4,()=>{B(8.2,.25,10.3,2.0,0,.3,'#8a5a38',WD,WD2);for(let k=0;k<3;k++){const q=R(8.7+k*.6,.8,.3);cyl(c,q[0],q[1],u*.06,u*.22,'#e8dcc0','#f6f0dc')}});
 add(2,()=>{legs4(.5,2.2,1.2,5.8,.78,WD2);B(.45,2.15,1.25,5.85,.78,.86,'#fbf8ef','#ece4d2','#d6ccb6');for(let k=0;k<6;k++){const q=R(.85,2.5+k*.58,.87);el(c,q[0],q[1],u*.15,u*.07,'#fbfdff');el(c,q[0],q[1]-u*.02,u*.09,u*.04,['#c98a4a','#d9733a','#8fb86a','#e8b84a','#c4442e','#a8784e'][k],false)}const pb=R(.85,4.0,.87);cyl(c,pb[0],pb[1],u*.18,u*.14,'#c9ccd6','#d97a8a')});
 const E=recvNow(g),guests=S.p.filter(p=>{const a=A.get(p.id);return a&&a.hide&&!(a.path&&a.path.length)&&a.key==='rz'+b.id});
 if(E||guests.length){// Kapelle spielt
  RHMUS.forEach((p,i)=>{const q=R(8.7+i*.6,1.1,.3);add(8.7+i*.6+1.1+.5,()=>person(c,p,q[0],q[1],u/13,'work',t,false,0,true))})}
 const lec=[7.3,2.6];add(lec[0]+lec[1]+.1,()=>{B(lec[0]-.2,lec[1]-.15,lec[0]+.2,lec[1]+.15,0,1.0,'#8a5a38',WD,WD2);B(lec[0]-.26,lec[1]-.2,lec[0]+.26,lec[1]+.2,1.0,1.08,'#8a5a38',WD,WD2)});
 if(!guests.length){add(1e5,()=>{const q=R(5.25,5.6,0);c.font=`500 ${Math.max(10,u*.24)}px Fredoka`;c.fillStyle='rgba(255,255,255,.8)';c.textAlign='center';c.fillText(EN?'Receptions are held here':'Hier finden die Empfänge statt',q[0],q[1]);c.textAlign='left'});return}
 const h0=E?(g%24)-RECW[0]:1,speech=h0<.35,may=guests.find(p=>p.id===S.mayor),rest=guests.filter(p=>p!==may);
 if(may)pers(may,speech?lec[0]:5.25+Math.cos(t*.2)*2.2,speech?lec[1]-.35:4.3+Math.sin(t*.2)*1.4,speech?'chat':null,!speech);
 const prs=[],used=new Set();for(const p of rest){if(used.has(p.id))continue;const q=rest.find(x=>x.id===p.partner&&!used.has(x.id));if(q){prs.push(p,q);used.add(p.id);used.add(q.id)}}
 const sing=rest.filter(p=>!used.has(p.id));for(let k=0;k+1<sing.length&&prs.length<8;k+=2){if((Math.floor(t/40)+k)%3===0)continue;prs.push(sing[k],sing[k+1]);used.add(sing[k].id);used.add(sing[k+1].id)}
 const nd=speech?0:Math.min(prs.length,Math.floor(t/45)%3===2?4:8),dancers=prs.slice(0,nd),others=rest.filter(p=>!dancers.includes(p));
 for(let i=0;i+1<dancers.length;i+=2){const a0=t*.22+i/Math.max(1,dancers.length)*6.283,cx=5.25+Math.cos(a0)*1.75,cy=4.3+Math.sin(a0)*1.2,th=Math.sin(t*.8+i)*.6,ox=.25*(Math.cos(th)*.707+Math.sin(th)*.707),oy=.25*(-Math.cos(th)*.707+Math.sin(th)*.707);
  const A2=[cx+ox,cy+oy],B2=[cx-ox,cy-oy],aL=R(A2[0],A2[1],0)[0]<R(B2[0],B2[1],0)[0];pers(dancers[i],A2[0],A2[1],aL?'pairL':'pairR',false);pers(dancers[i+1],B2[0],B2[1],aL?'pairR':'pairL',false)}
 const spots=speech?[...Array(24)].map((_,k)=>[3.2+(k%6)*.75,3.3+Math.floor(k/6)*.75]):[[1.6,2.5],[1.7,3.2],[1.6,4.0],[1.75,4.8],[1.6,5.6],[2.6,6.6],[3.4,6.9],[4.3,6.7],[6.2,6.8],[7.1,6.9],[8.0,6.6],[8.9,6.2],[9.4,5.3],[9.5,4.4],[9.3,3.5],[2.9,1.3],[3.7,1.2],[4.6,1.4],[5.6,1.3],[6.5,1.4],[2.4,6.0],[8.6,5.8],[3.0,2.0],[6.9,2.0]];
 others.slice(0,spots.length).forEach((p,i)=>{const s2=spots[i];pers(p,s2[0],s2[1],'chat',false)})}
function chairP(add,chair,x,y,bk){add(x+y+(bk==='s'||bk==='e'?.22:-.22),()=>chair(x,y,bk))}
// Seitenleiste im Rathaus: wer hier arbeitet, Sitzungen, Empfang
{const o=renderRoomSide;renderRoomSide=function(){const b=byId(roomB);if(!b||b.type!=='rathaus')return o();const EN=LANG==='en',m=S.p.find(p=>p.id===S.mayor),R=b,E=S.recv&&!S.recv.done&&S.recv.b===b.id?S.recv:null;$('rT').textContent=EN?'Town hall':'Rathaus';
 let h=`<p>${EN?'The pride of the village: the mayor’s office, the council chamber and a ballroom for receptions. Tap a room in the picture to look closer.':'Der Stolz des Dorfs: Amtszimmer, Ratssaal und ein Ballsaal für Empfänge. Tippe im Bild auf einen Raum, um ihn größer zu sehen.'}</p>`;
 h+=`<div class="kasse"><b>${m?(EN?`${esc(m.first)} works here full time as mayor`:`${esc(m.first)} arbeitet hier ganztags als ${m.sex==='f'?'Bürgermeisterin':'Bürgermeister'}`):(EN?'There is no mayor yet':'Noch gibt es keine Bürgermeisterin und keinen Bürgermeister')}</b><p>${m?(EN?'Monday to Friday in the mayor’s office. In return all workshops get +4 %.':'Montag bis Freitag im Amtszimmer. Dafür bekommen alle Betriebe +4 %.'):(EN?'Choose one under People → Community; that person then moves to the town hall and gives up the old job.':'Wähle jemanden unter Leute → Gemeinde. Die Person wechselt dann ins Rathaus und gibt ihre alte Arbeit auf.')}</p></div>`;
 if(m)h+=personRow(m);
 h+=`<h3>${EN?'Council':'Gemeinderat'}</h3><p>${typeof sessNextTxt==='function'?sessNextTxt(EN):''}</p>`;
 const G=E?E.guests.map(id=>S.p.find(p=>p.id===id)).filter(Boolean):recvGuests(),c=recvCost(),cool=recvCool();
 h+=`<h3>${EN?'Reception in the ballroom':'Empfang im Ballsaal'}</h3><p>${EN?`The doctor and the priest always come. Others rotate from the upper circles (council, business owners, pharmacy, teachers), plus a few quite different people for a mix. Everyone brings their partner. At most ${RECCAP} guests. In the evening from 7 pm there is a speech, music and dancing.`:`Arzt und Pfarrer sind immer dabei. Dazu kommen wechselnd Leute aus den gehobenen Kreisen, also Gemeinderat, Geschäftsleute, Apotheke und Lehrkräfte, und ein paar ganz andere zur Mischung. Wer kommt, bringt den Partner mit. Höchstens ${RECCAP} Gäste. Abends ab 19 Uhr gibt es eine Rede, Musik und Tanz.`}</p>
  <p>${EN?'What it brings: guests +10 satisfaction and a little festive spirit, everyone else +1, a few new friendships among the guests.':'Was es bringt: Gäste +10 Zufriedenheit und etwas Festschwung, alle anderen +1, ein paar neue Freundschaften unter den Gästen.'}</p>`;
 h+=`<div class="kasse"><b>${E?(EN?`Planned: ${E.day===Math.floor(gNow()/24)?'today':E.day===Math.floor(gNow()/24)+1?'tomorrow':'the day after tomorrow'} at 7 pm with ${G.length} guests`:`Geplant: ${E.day===Math.floor(gNow()/24)?'heute':E.day===Math.floor(gNow()/24)+1?'morgen':'übermorgen'} um 19 Uhr mit ${G.length} Gästen`):(EN?`Would be invited (${G.length})`:`Eingeladen würden (${G.length})`)}</b><p>${G.map(p=>esc(p.first+' '+p.sur)).join(', ')||'—'}</p></div>`;
 h+=E?'':`<button class="btn" data-recv${!m||cool>0||S.pts<c?' disabled':''}>${EN?`Hold a reception · ${c} points`:`Empfang ausrichten · ${c} Punkte`}</button>${cool>0?`<p class="lt">${EN?`Next reception in ${dur(realMin(cool))}.`:`Nächster Empfang in ${dur(realMin(cool))}.`}</p>`:''}`;
 $('rB').innerHTML=h}}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-recv]');if(x&&!x.disabled){e.stopPropagation();holdRecv();try{renderRoomSide()}catch(er){}}},true);
// ===== 6.15 (Finn): Fischer verteilen sich auch ohne Eis am Ufer =====
// Jeder Fischer bekommt vormittags und nachmittags einen eigenen Platz am Wasser, möglichst weit von den anderen (auch von anderen Fischerhütten), bis zu 6 Felder von der Hütte entfernt.
const FSPC=new Map();
function fishSpots(b,g){const day=Math.floor(g/24),half=(g%24)<12.5?0:1,k=day+':'+half+':'+netVer+':'+S.p.length,c0=FSPC.get(b.id);if(c0&&c0.k===k)return c0.v;
 const PS=typeof plotSet==='function'?plotSet():null,c=[];for(const i of ringTiles(b,6)){if(TREE[i]||ROAD[i]||PS&&PS.has(i)&&PS.get(i)!==b.id)continue;const X=tX(i),Y=tY(i);for(const[a,d]of NB){const x=X+a,y=Y+d;if(inMap(x,y)&&WET(ix(x,y))){c.push([X+.5+a*.4,Y+.5+d*.4]);break}}}
 const ws=workers(b).filter(p=>worksOn(p,day%7,CARE)).sort((a,q)=>a.id-q.id);let v=[];
 // 6.23 (Finn): nur Uferplätze, die man vom Betrieb aus auch zu Fuß erreicht (sonst blieb der Fischer an der Tür stehen und angelte im Trockenen)
 const st=b.ent||[b.x,b.y],RC=new Map(),reach=o=>{const k=Math.floor(o[0])+','+Math.floor(o[1]);if(!RC.has(k)){const pp=roamPath(st,[Math.floor(o[0]),Math.floor(o[1])],3000);RC.set(k,!!(pp&&pp.length)||Math.floor(o[0])===st[0]&&Math.floor(o[1])===st[1])}return RC.get(k)};
 const tk=S.b.filter(x=>x.type==='fischer'&&x.id<b.id&&built(x)).flatMap(x=>fishSpots(x,g)),cr=c.filter(reach),cf=cr.filter(o=>tk.every(q=>Math.hypot(q[0]-o[0],q[1]-o[1])>=1.6)),C=cf.length?cf:cr;
 if(C.length&&ws.length){v=[C[(hsh(b.id*3+half,day)*C.length)|0]];while(v.length<Math.min(C.length,ws.length)){let best=null,bd=-1;for(const o of C){if(v.includes(o))continue;const d=Math.min(...v.map(q=>Math.hypot(q[0]-o[0],q[1]-o[1])));if(d>bd){bd=d;best=o}}if(!best)break;v.push(best)}}
 FSPC.set(b.id,{k,v,ids:ws.map(p=>p.id)});return v}
{const o=targetOf;targetOf=function(p,g){const t=o(p,g);try{if(SEA!==0&&t&&t.anim==='fish'&&typeof t.key==='string'&&/^w\d+$/.test(t.key)){const b=byId(+t.key.slice(1));if(b){const v=fishSpots(b,g),ids=FSPC.get(b.id).ids,i=ids.indexOf(p.id);if(v.length&&i>=0)return Object.assign({},t,{roam:[v[i%v.length]],exact:1});if(!v.length)return Object.assign({},t,{hide:true,anim:null,roam:null})}}}catch(e){}return t}}
// 6.19 (Finn): nachts nach dem Klo direkt zurück ins Bett, mit passendem Text
{const o=doingOf;doingOf=function(p){const r=o.apply(this,arguments);try{const a=A.get(p.id),h=gNow()%24;if(a&&!a.hide&&p.home&&a.key==='h'+p.home&&h<5&&a.path&&a.path.length&&(r==='ist auf dem Heimweg'||r==='schläft'))return'tapst schlaftrunken zurück ins Bett'}catch(e){}return r}}
// 6.21 (Finn): Wer irgendwo verweilt, steht nicht mit anderen auf demselben Feld. Wer zuerst da war, bleibt;
// die anderen rücken auf ein freies Nachbarfeld (erst gerade, dann schräg) und gehen dort hin. Geht das nicht, verteilen sie sich innerhalb des Feldes.
// Ausnahmen: feste Plätze (exact), Arbeits-/Sitz-/Tanzhaltungen, Verkäufer am Stand, Schlittschuh.
const SPRD_OK=new Set([undefined,null,'chat','play']),SPRD_NB=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],SPRD_IN=[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3],[.24,.24],[-.24,-.24],[.24,-.24],[-.24,.24]];
let SPRDT=0;
function sprdLand(k){return ELEV[k]===0&&!TT[k]&&!OCC[k]&&!TREE[k]&&!yardAt(k)}
function spreadAgents(dt){SPRDT+=dt;const occ=new Map(),el=[];
 for(const p of S.p){const a=A.get(p.id);if(!a||a.hide)continue;
  if(a.path.length||a.rp){a.sp=null;a.st0=null;continue}
  if(a.st0==null)a.st0=SPRDT;
  const t=a.sp?a.sp[2]:ix(Math.floor(a.x),Math.floor(a.y)),gl=a.goal||{};
  if(gl.exact||a.skate||!SPRD_OK.has(a.anim)||/^(ms|kl)/.test(a.key||'')){occ.set(t,(occ.get(t)||0)+1);continue}
  el.push([a,t,p.id,gl])}
 el.sort((x,y)=>x[0].st0-y[0].st0||x[2]-y[2]);
 for(const[a,t,,gl]of el){
  if(!occ.has(t)){occ.set(t,1);if(a.sp&&a.sp[3]!=null&&a.sp[2]===t){}continue}
  const cx=tX(t),cy=tY(t),inB=OCC[t]&&!PLZ[t]?OCC[t]:0;let best=-1;
  for(const[dx,dy]of SPRD_NB){const x=cx+dx,y=cy+dy;if(!inMap(x,y))continue;const k=ix(x,y);if(occ.has(k))continue;
   if(inB?OCC[k]===inB:gl.yard?sprdLand(k)&&!(yardAt(k)):(walkable(k)||sprdLand(k))){best=k;break}}
  if(best>=0){occ.set(best,1);a.sp=[tX(best)+.5+a.o*.6,tY(best)+.5-a.o*.6,best]}
  else{const n=occ.get(t)||1;occ.set(t,n+1);const o=SPRD_IN[n%SPRD_IN.length];a.sp=[cx+.5+o[0],cy+.5+o[1],t,n]}}
 for(const[a]of el){if(!a.sp)continue;const dx=a.sp[0]-a.x,dy=a.sp[1]-a.y,d=Math.hypot(dx,dy),st=1*dt;
  if(d<.02)continue;if(d<=st||d>2.5){a.x=a.sp[0];a.y=a.sp[1];a.tx=Math.floor(a.x);a.ty=Math.floor(a.y)}else{a.x+=dx/d*st;a.y+=dy/d*st;a.mv=true;a.ph+=dt*10}}}
{const o=updAgents;updAgents=function(dt,g){o.apply(this,arguments);try{spreadAgents(dt)}catch(e){}}}

// ===== 6.26 (Finn): Klo ins Haus verlegen =====
// Für Kate und Bauernhaus: teuer gekauft, danach fällt das Klohäuschen weg. Man tippt im Haus an eine Wand, dort entsteht eine abgetrennte Klo-Ecke
// (b.wc={s:'B'|'L',a}: an der Rückwand ab x=a bzw. an der linken Wand ab y=a, 1,3 breit und 1,2 tief). Möbel und Betten bleiben draußen.
const WCW=1.3,WCD=1.2,wcPrice=()=>Math.round(260*priceI());let WCPL=null;
function wcRect(b){const w=b&&b.wc;if(!w)return null;return w.s==='B'?[w.a,0,w.a+WCW,WCD]:[0,w.a,WCD,w.a+WCW]}
function wcBad(b,s,a){const EN=LANG==='en',r=s==='B'?[a,0,a+WCW,WCD]:[0,a,WCD,a+WCW],ov=(a0,a1,b0,b1)=>a0<b1&&b0<a1;
 if(s==='B'&&(ov(r[0],r[2],1.3,3.2)))return EN?'The window is there.':'Dort ist das Fenster.';
 if(s==='B'&&ov(r[0],r[2],4.6,5.75))return EN?'The clothes rack hangs there.':'Dort hängt die Kleiderleiste.';
 if(s==='L'&&ov(r[1],r[3],RY-1.45,RY))return EN?'That is in front of the door.':'Das wäre vor der Tür.';
 if(s==='L'&&ov(r[1],r[3],3.6,4.55))return EN?'The shelf hangs there.':'Dort hängt das Wandbrett.';
 const it=roomItems(b),pos=b[IK()[1]]||{};for(const sl in FURNR){if(!it[sl])continue;const p=pos[sl]||DEFPOS[sl],o=ORG[sl],rr=FURNR[sl]*.8;if([[p[0]+(o?.35:0),p[1]+(o?.3:0)],[p[0],p[1]]].some(([cx,cy])=>Math.hypot(cx-clamp(cx,r[0],r[2]),cy-clamp(cy,r[1],r[3]))<rr))return EN?'Furniture is in the way. Move it first.':'Da steht ein Möbelstück. Verschieb es erst.'}
 for(const q of BHIT){if(!q.bd)continue;if(ov(r[0],r[2],q.x0,q.x0+q.wdt)&&ov(r[1],r[3],q.y0,q.y0+1.85))return EN?'A bed is in the way. Move it first (Beds tab).':'Da steht ein Bett. Verschieb es erst (Reiter Betten).'}
 return''}
function wcPush(b,x,y,m){const r=wcRect(b);if(!r||RV!==(b.wc.rv||'one'))return[x,y];m=m||.5;if(x>r[2]+m||y>r[3]+m||x<r[0]-m||y<r[1]-m)return[x,y];
 const c=[[r[2]+m,y],[x,r[3]+m],[r[0]-m,y],[x,r[1]-m]].filter(p=>p[0]>.3&&p[1]>.3&&p[0]<RX-.3&&p[1]<RY-.3);c.sort((p,q)=>Math.hypot(p[0]-x,p[1]-y)-Math.hypot(q[0]-x,q[1]-y));return c[0]||[x,y]}
function wcDraw(c,R,u,b,t,add,L){const r=wcRect(b),s=b.wc.s,[x0,y0,x1,y1]=r,B=(a0,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a0,b0,a1,b1,z0,z1,tp,l,rr),HZ=1.05,WD='#a87a4e',WL='#8a5a36',WR='#6a4126';
 add(.04,()=>{pf(c,[R(x0,y0,.005),R(x1,y0,.005),R(x1,y1,.005),R(x0,y1,.005)],'#e8eef2');for(let i=1;i<6;i++){ln(c,R(x0+(x1-x0)*i/6,y0,.01),R(x0+(x1-x0)*i/6,y1,.01),'rgba(90,110,130,.25)',LW*.5);ln(c,R(x0,y0+(y1-y0)*i/6,.01),R(x1,y0+(y1-y0)*i/6,.01),'rgba(90,110,130,.25)',LW*.5)}});
 // Klo an der Wand: Sockel aus Porzellan, Holzsitz, hoch oben der Spülkasten mit Kette
 const cx=s==='B'?(x0+x1)/2:.38,cy=s==='B'?.38:(y0+y1)/2;
 add(cx+cy,()=>{const tz0=1.75,tz1=2.1;if(s==='B'){B(cx-.28,.02,cx+.28,.2,tz0,tz1,'#5a3424','#7a4b2e','#5a3424');ln(c,R(cx+.18,.12,tz0),R(cx+.18,.3,.45),'#9aa0ad',LW*1.4);ln(c,R(cx-.2,.2,tz0),R(cx-.2,.2,1.25+.03*Math.sin(t*2)),'#6a6672',LW*.7);el(c,...R(cx-.2,.2,1.22),u*.05,u*.07,'#e8eef2')}
   else{B(.02,cy-.28,.2,cy+.28,tz0,tz1,'#5a3424','#7a4b2e','#5a3424');ln(c,R(.12,cy+.18,tz0),R(.3,cy+.18,.45),'#9aa0ad',LW*1.4);ln(c,R(.2,cy-.2,tz0),R(.2,cy-.2,1.25+.03*Math.sin(t*2)),'#6a6672',LW*.7);el(c,...R(.2,cy-.2,1.22),u*.05,u*.07,'#e8eef2')}
  B(cx-.18,cy-.18,cx+.18,cy+.18,0,.38,'#f4f6f8','#e4e8ee','#c8cfd8');const top=R(cx,cy,.42);el(c,top[0],top[1],u*.27,u*.14,'#a87a4e');el(c,top[0],top[1],u*.15,u*.07,'#3a3040',false);
  // Papierrolle an der Wand
  const pr=s==='B'?R(x1-.22,.05,.8):R(.05,y1-.22,.8);cyl(c,pr[0],pr[1],u*.07,u*.1,'#fbfdff','#e8eef2')});
 // Trennwände aus Brettern, niedrig wie im Grundriss, vorn mit offener Tür
 const wall=(a,bq,cq,dq,key,door)=>add(key,()=>{const seg=(p0,p1)=>{B(p0[0],p0[1],p1[0],p1[1],0,HZ,'#c49a6a',WL,WR);const n=Math.max(1,Math.round(Math.hypot(p1[0]-p0[0],p1[1]-p0[1])/.18));for(let i=1;i<n;i++){const f=i/n,x=lerp2(p0[0],p1[0],f),y=lerp2(p0[1],p1[1],f);ln(c,R(x,y,.02),R(x,y,HZ-.02),'rgba(50,25,10,.25)',LW*.5)}};
   if(!door)seg([a,bq],[cq,dq]);else{const dx=cq-a,dy=dq-bq,l=Math.hypot(dx,dy),m=.35/l;seg([a,bq],[a+dx*(.5-m),bq+dy*(.5-m)]);seg([a+dx*(.5+m),bq+dy*(.5+m)],[cq,dq]);
    // offene Tür, nach außen geklappt
    const hx=a+dx*(.5+m),hy=bq+dy*(.5+m),ox=s==='B'?.45:.6,oy=s==='B'?.6:.45;pf(c,[R(hx,hy,.05),R(hx+(s==='B'?.25:.55),hy+(s==='B'?.55:.25),.05),R(hx+(s==='B'?.25:.55),hy+(s==='B'?.55:.25),HZ+.15),R(hx,hy,HZ+.15)],'#b08050');
    const kn=R(hx+(s==='B'?.2:.45),hy+(s==='B'?.45:.2),.55);el(c,kn[0],kn[1],u*.04,u*.04,'#e8b84a',false);
    const hh=R(hx+(s==='B'?.13:.3),hy+(s==='B'?.3:.13),.95);c.fillStyle='#7a2a22';c.beginPath();c.moveTo(hh[0],hh[1]+u*.05);c.bezierCurveTo(hh[0]-u*.09,hh[1]-u*.03,hh[0]-u*.03,hh[1]-u*.1,hh[0],hh[1]-u*.04);c.bezierCurveTo(hh[0]+u*.03,hh[1]-u*.1,hh[0]+u*.09,hh[1]-u*.03,hh[0],hh[1]+u*.05);c.fill()}});
 const T=.07;if(s==='B'){if(x0>.05)wall(x0-T,0,x0,y1,x0+y1/2-.2,false);wall(x1,0,x1+T,y1,x1+y1/2+.3,false);wall(x0,y1,x1+T,y1+T,x0+x1/2+y1+.2,true)}
 else{if(y0>.05)wall(0,y0-T,x1,y0,y0+x1/2-.2,false);wall(0,y1,x1,y1+T,y1+x1/2+.3,false);wall(x1,y0,x1+T,y1+T,x1+(y0+y1)/2+.2,true)}}
const lerp2=(a,b,f)=>a+(b-a)*f;
// Hinweis beim Setzen
function wcHint(c,w,u){c.save();c.font=`600 ${Math.max(14,u*.32)}px Fredoka,sans-serif`;c.textAlign='center';const tx=LANG==='en'?'Tap a wall: that is where the toilet corner goes.':'Tippe an eine Wand: dort kommt die Klo-Ecke hin.',tw=c.measureText(tx).width;c.fillStyle='rgba(255,250,240,.95)';c.strokeStyle=OUT;c.lineWidth=2.5;const ty=84;c.beginPath();c.roundRect(w/2-tw/2-14,ty,tw+28,u*.6+12,12);c.fill();c.stroke();c.fillStyle=OUT;c.fillText(tx,w/2,ty+u*.42+4);c.restore()}
// Kauf im Garten-Menü (Abort) und Verschieben im Haus
document.addEventListener('click',e=>{const x=e.target.closest('[data-kloin],[data-wcmv]');if(!x||window.VISIT)return;e.stopPropagation();const b=byId(roomB||(YPL&&YPL.h)),EN=LANG==='en';if(!b||DB(b).kind!=='house')return;
 const go=()=>{try{if(mode==='yard'||YPL)quitMode()}catch(_){}WCPL=b.id;openRoom(b);toast(EN?'Tap a wall in the house for the toilet corner.':'Tippe im Haus an eine Wand für die Klo-Ecke.')};
 if(x.hasAttribute('data-wcmv')){go();return}
 const p=wcPrice();cfAsk(EN?`Move the toilet into the house for <b>${p}</b> points? The privy in the garden will be removed.`:`Klo ins Haus verlegen für <b>${p}</b> Punkte?<br>Das Klohäuschen im Garten wird abgebaut.`,()=>{if(!pay(p))return;b.kloIn=1;b.noKlo=1;b.yard=(b.yard||[]).filter(y=>y.t!=='klohaus');YVER='';b.wc=null;save();go()})},true);
// Antippen im Haus setzt die Ecke
rcv.addEventListener('click',e=>{if(WCPL||performance.now()-WCT<600){e.stopImmediatePropagation();e.preventDefault()}},{capture:true});let WCT=0;
rcv.addEventListener('pointerdown',e=>{if(!WCPL||WCPL!==roomB||!FLOORM)return;WCT=performance.now();const b=byId(roomB);if(!b)return;e.stopImmediatePropagation();e.preventDefault();const r=rcv.getBoundingClientRect(),f=flo(e.clientX-r.left,e.clientY-r.top),EN=LANG==='en';
 if(f[0]<-.5||f[1]<-.5||f[0]>RX+.5||f[1]>RY+.5)return;const s=f[1]<=f[0]?'B':'L',a=s==='B'?clamp(f[0]-WCW/2,0,RX-WCW-.2):clamp(f[1]-WCW/2,0,RY-WCW-.2);
 const bad=wcBad(b,s,Math.round(a*10)/10);if(bad){toast(bad);return}b.wc={s,a:Math.round(a*10)/10,rv:RV};WCPL=null;save();toast(EN?'Toilet corner built.':'Die Klo-Ecke ist eingebaut.');try{renderRoomSide()}catch(_){}},{capture:true});
// Neue Möbel nicht in die Klo-Ecke stellen
{const o=autoPos;autoPos=function(b,key){const p=o.apply(this,arguments);try{if(p&&b.wc)return wcPush(b,p[0],p[1],.6)}catch(e){}return p}}
{const o=drawRooms;drawRooms=function(c,w,h,b,t,mode){const r=o.apply(this,arguments);try{if(WCPL&&b&&WCPL===b.id&&FLOORM)wcHint(c,w,FLOORM.u)}catch(e){}return r}}
// ===== 6.27 (Finn): Info-i im Baumenü: was ein Gebäude macht und bringt =====
{const st=document.createElement('style');st.textContent=`.opt{position:relative}.opt .ib{position:absolute;top:6px;right:6px;width:28px;height:28px;border-radius:50%;border:2.5px solid var(--ink);background:#fff3c4;color:var(--ink);font:700 16px/23px Fredoka,sans-serif;text-align:center;font-style:italic;cursor:pointer;display:block}
.opt .ib:active{transform:translateY(1px)}.opt div b{padding-right:30px}
.binfo h1{margin:0 0 2px}.binfo .sub{margin:0 0 12px;color:var(--mute);font-size:14px}.binfo h3{margin:14px 0 6px;font-size:16px}
.binfo ul{margin:0;padding:0;list-style:none}.binfo li{position:relative;padding:6px 10px 6px 34px;margin:0 0 6px;border:2px solid var(--ink);border-radius:12px;background:#fff;font-size:14px;line-height:1.35}
.binfo li i{position:absolute;left:8px;top:6px;font-style:normal;width:20px;text-align:center}
.binfo .cost{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.binfo .cost span{border:2px solid var(--ink);border-radius:20px;padding:3px 10px;background:#fff3c4;font-weight:600;font-size:14px}`;document.head.appendChild(st)}
function bInfoHtml(k){const d=BT[k],EN=LANG==='en',T=s=>EN?tr(s):s,kindL={work:EN?'Business':'Gewerbe',meet:EN?'Meeting place':'Treffpunkt',deco:EN?'Other':'Sonstiges'}[d.kind]||'';
 const sent=String(EN?tr(d.d):d.d).split(/(?<=[.!?])\s+/).filter(s=>s.trim());
 const ic=s=>/^(Muss|Braucht|Nur mit|Must|Needs|Only with)/i.test(s)?'!':/Einnahmen|income|Punkte|points|Kasse|verdien|earn/i.test(s)?'＋':/krank|\bill|gesund|health|Arzt|Geburt/i.test(s)?'✚':/Kinder|child/i.test(s)?'☺':/\bWinter|\bEis\b|\bice\b|Schnee|snow/i.test(s)?'❄':/Fluss|river|Meer|\bsea\b|\bSee\b|lake|Boot|boat/i.test(s)?'⛵':/Fest|feier|party|Tanz|dance|Freund|friend|zufrieden|happy|Laune|mood/i.test(s)?'♥':'•';
 const brings=[];if(d.kind==='work'){if(d.rate>=1)brings.push(['＋',EN?`Earns about ${Math.round(d.rate*9)} points per worker and working day.`:`Verdient etwa ${Math.round(d.rate*9)} Punkte pro Kopf und Arbeitstag.`]);else brings.push(['★',EN?'Earns little or nothing itself: it pays off through what it does (see above).':'Verdient selbst wenig oder nichts: Es lohnt sich durch seine Wirkung (siehe oben).']);
  brings.push(['☺',EN?`Staff: ${d.min} to ${d.slots} (${T(d.job[0])})${d.qual?', needs training':''}.`:`Belegschaft: ${d.min} bis ${d.slots} (${d.job[0]}/in)${d.qual?', braucht Ausbildung':''}.`])}
 else if(d.kind==='meet')brings.push(['☺',EN?'People meet here in their free time. That lifts their mood and makes friendships.':'Hier treffen sich die Leute in ihrer Freizeit. Das hebt die Laune, und es entstehen Freundschaften.']);
 const nd=needTxt(d).replace(/^ · /,'');if(nd)brings.push(['!',EN?`Location: ${tr(nd)}.`:`Standort: ${nd}.`]);
 if((d.req||[]).length)brings.push(['⚒',EN?`Needs in the village: ${d.req.map(r=>tr(BT[r].n)).join(', ')}.`:`Braucht im Dorf: ${d.req.map(r=>BT[r].n).join(', ')}.`]);
 if(d.u)brings.push(['⌂',EN?`From ${d.u} inhabitants.`:`Ab ${d.u} Einwohnern.`]);
 const c=costOf(k),rc=resCost(k);
 return`<div class="binfo"><h1>${esc(EN?tr(d.n):d.n)}</h1><p class="sub">${kindL} · ${d.w}×${d.h} ${EN?'tiles':'Felder'}</p>
 <h3>${EN?'What it does':'Was es macht'}</h3><ul>${sent.map(s=>`<li><i>${ic(s)}</i>${esc(s)}</li>`).join('')}</ul>
 <h3>${EN?'What you get':'Was es bringt'}</h3><ul>${brings.map(([i,s])=>`<li><i>${i}</i>${esc(s)}</li>`).join('')}</ul>
 <h3>${EN?'Cost':'Kosten'}</h3><div class="cost"><span>${c} ${EN?'points':'Punkte'}</span>${rc?Object.entries(rc).map(([r,n])=>`<span>${n} ${esc(EN?tr(RES[r].n):RES[r].n)}</span>`).join(''):''}</div>
 <div class="row" style="margin-top:14px"><button class="btn" data-close>${EN?'OK':'Alles klar'}</button></div></div>`}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-info]');if(!x)return;e.stopPropagation();e.preventDefault();const k=x.dataset.info;if(BT[k])modal(bInfoHtml(k))},true);

// ===== 6.31 (Finn): Fokusbewohner wieder entfernt =====
// Der Code bleibt im Spiel, wird aber nicht mehr angeboten: kein Reiter „Fokus“ unter Leute und auf der Personenkarte, keine Fragen,
// keine geplanten Ausflüge und Besorgungen. Beim ersten Durchlauf und täglich werden Plätze, offene Fragen und Pläne geleert.
// Die Freundschaftsstärken (S.fok.fp) und der Verlauf bleiben gespeichert. Tutorial „Fokusbewohner“ ist aus dem Menü genommen (tut.js).
const FOKOFF=true;let FOKCLR=0;
function fokClear(){if(!S||!S.fok)return;const F=S.fok;F.sl=[];F.q=[];F.out=[];F.err=[];F.gifts=[];if(typeof FWHO!=='undefined')for(const k in FWHO)delete FWHO[k]}
{const o=fokAdd;fokAdd=function(d){if(FOKOFF)return false;return o(d)}}
{const o=fokTake;fokTake=function(p){if(FOKOFF)return;return o(p)}}
{const o=fokDaily;fokDaily=function(){if(FOKOFF){try{fokClear()}catch(e){}return}return o()}}
{const o=updAgents;updAgents=function(dt,g){if(FOKOFF&&!FOKCLR&&S&&S.fok){FOKCLR=1;try{fokClear()}catch(e){}}return o(dt,g)}}

// ===== 6.33 (Finn): Koppeln erweitern, einem Hof zuweisen, mit Tor; Tiere werden morgens hin- und abends zurückgetrieben =====
// Felder der Koppel: die 3×2 Grundfläche plus k.ext (wie beim Dorfplatz, darum belegt occupy() sie mit). Das Tor ist eine Zaunkante,
// gespeichert relativ zur Koppel in k.kg = [x0,y0,x1,y1], damit es beim Versetzen mitwandert. Ohne k.kg wählt das Spiel die Kante zum Hof hin.
const KMAX=40,kExtCost=k=>Math.round((8+(k.ext||[]).length)*priceI());
const KSC=new Map();
function kSet(k){const key=k.x+','+k.y+':'+(k.ext||[]).map(e=>e.join('.')).join(';');const c=KSC.get(k.id);if(c&&c.k===key)return c.s;const s=new Set(bTiles(k).filter(([x,y])=>inMap(x,y)).map(([x,y])=>ix(x,y)));KSC.set(k.id,{k:key,s});return s}
function kEdgesAll(k){const s=kSet(k),inS=(x,y)=>inMap(x,y)&&s.has(ix(x,y)),E=[];
 for(const i of s){const x=tX(i),y=tY(i);if(!inS(x,y-1))E.push([x,y,x+1,y,x,y-1,x,y]);if(!inS(x,y+1))E.push([x,y+1,x+1,y+1,x,y+1,x,y]);if(!inS(x-1,y))E.push([x,y,x,y+1,x-1,y,x,y]);if(!inS(x+1,y))E.push([x+1,y,x+1,y+1,x+1,y,x,y])}
 return E}// [x0,y0,x1,y1, außen x,y, innen x,y]
const kOutOK=(x,y)=>{if(!inMap(x,y))return false;const i=ix(x,y);return!ELEV[i]&&!TREE[i]&&(!TT[i]||BRIDGE[i])&&(!OCC[i]||PLZ[i])};
// 6.34 (Finn): mehrere Tore je Koppel (k.kgs, relativ). Alte Spielstände mit k.kg werden übernommen.
const kRel=(k,e)=>[e[0]-k.x,e[1]-k.y,e[2]-k.x,e[3]-k.y];
function kGates(k){const E=kEdgesAll(k);if(!E.length)return[];if(k.kg&&!k.kgs){k.kgs=[k.kg];delete k.kg}const L=(k.kgs||[]).map(r=>E.find(e=>e[0]-k.x===r[0]&&e[1]-k.y===r[1]&&e[2]-k.x===r[2]&&e[3]-k.y===r[3])).filter(Boolean);return L.length?L:[kGateAuto(k,E)].filter(Boolean)}
// Tor für den Trieb: das zum Hof nächste
function kGate(k){const G=kGates(k);if(G.length<2)return G[0]||null;const f=kFarm(k)||pastureOwner(k)[0];if(!f||!f.ent)return G[0];let b=G[0],bd=1e9;for(const e of G){const d=Math.hypot(e[4]+.5-f.ent[0]-.5,e[5]+.5-f.ent[1]-.5);if(d<bd){bd=d;b=e}}return b}
function kGateAuto(k,E){
 const f=kFarm(k)||pastureOwner(k)[0],t=f&&f.ent?[f.ent[0]+.5,f.ent[1]+.5]:[k.x+1.5,k.y+3];let best=null,bd=1e9;
 for(const e of E){const d=Math.hypot((e[0]+e[2])/2-t[0],(e[1]+e[3])/2-t[1])+(kOutOK(e[4],e[5])?0:50);if(d<bd){bd=d;best=e}}return best}
const kIsGate=(k,e)=>kGates(k).some(g=>kSame(g,e));
const kGateIn=e=>[e[6]+.5,e[7]+.5],kGateOut=e=>[e[4]+.5,e[5]+.5];
const kSame=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3];
function kCanAdd(k,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const s=kSet(k),i=ix(x,y);if(s.has(i))return'Gehört schon zur Koppel.';if(s.size>=KMAX)return`Größer als ${KMAX} Felder geht nicht.`;
 if(!NB.some(([a,b])=>inMap(x+a,y+b)&&s.has(ix(x+a,y+b))))return'Nur direkt an der Koppel.';if(OCC[i])return'Hier steht etwas.';if(ROAD[i]||PLZ[i])return'Nicht über den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Erst den Baum fällen.';
 const ya=typeof yardAt==='function'&&yardAt(i);if(ya)return'Das gehört zu einem Garten.';for(const o of S.b)if(o.fence&&(DB(o).kind==='house'||isCare(o))&&fenceTiles(o).tiles.has(i))return'Das gehört zu einem Garten.';return''}
function kCanDel(k,x,y){const j=(k.ext||[]).findIndex(e=>e[0]===x&&e[1]===y);if(j<0)return-1;const s=new Set(kSet(k));s.delete(ix(x,y));const st=[...s][0],seen=new Set([st]),q=[st];
 while(q.length){const c=q.pop();for(const[a,b]of NB){const nx=tX(c)+a,ny=tY(c)+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(s.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}return seen.size===s.size?j:-2}
const kCap=k=>Math.min(24,Math.max(8,Math.round(kSet(k).size*1.4)));
// ---------- Bearbeiten: Felder dazu/weg, Tor versetzen ----------
let KXP=null;
function kxStart(k,m){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='kext';roomB=k.id;KXP={b:k.id,m:m||'f'};focusB(k,1.5);kxBar()}
function kxBar(){const k=KXP&&byId(KXP.b);if(!k)return;$('mX').textContent='Fertig';const G=KXP.m==='g',n=kSet(k).size,ng=kGates(k).length;
 showBar(`<span class="ltools"><button class="btn ${G?'light':''}" data-kxm="f">Felder</button><button class="btn ${G?'':'light'}" data-kxm="g">Tor</button></span><b>Koppel</b> · ${n} Felder · ${ng} ${ng===1?'Tor':'Tore'} · Platz für ${4+Math.floor((k.ext||[]).length/2)} Tiere<span class="lt">${G?'Zaunstück antippen: Tor dazu oder weg. Eine Koppel kann mehrere Tore haben, eins muss bleiben.':`Gelbes Feld antippen: dazukaufen für ${kExtCost(k)} Punkte. Rotes Feld antippen: wieder abgeben (ohne Erstattung).`}</span>`,false,null);$('mOK').hidden=true}
function kxTap(sx,sy){const k=KXP&&byId(KXP.b);if(!k)return;
 if(KXP.m==='g'){const[fx,fy]=w2tf(...s2w(sx,sy));let best=null,bd=.6;for(const e of kEdgesAll(k)){const px=clamp(fx,Math.min(e[0],e[2]),Math.max(e[0],e[2])),py=clamp(fy,Math.min(e[1],e[3]),Math.max(e[1],e[3])),d=Math.hypot(fx-px,fy-py);if(d<bd){bd=d;best=e}}
  if(!best){toast('Tippe direkt auf ein Zaunstück.');return}const G=kGates(k);if(G.some(g=>kSame(g,best))){if(G.length<2){toast('Ein Tor muss bleiben, sonst kommt niemand hinein.');return}k.kgs=G.filter(g=>!kSame(g,best)).map(g=>kRel(k,g))}else{if(!kOutOK(best[4],best[5])){toast('Vor dem Tor muss Platz sein, sonst kommt niemand hinein.');return}k.kgs=[...G.map(g=>kRel(k,g)),kRel(k,best)]}FBKK='';KFB=null;save();kxBar();return}
 const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;const j=kCanDel(k,x,y);
 if(j===-2){toast('Dann wäre die Koppel zweigeteilt.');return}
 if(j>=0){occupy(k,false);k.ext.splice(j,1);occupy(k,true);rebuildNet();KFB=null;save();kxBar();return}
 const e=kCanAdd(k,x,y);if(e){toast(e);return}if(!pay(kExtCost(k)))return;occupy(k,false);k.ext=k.ext||[];k.ext.push([x,y]);occupy(k,true);rebuildNet();KFB=null;const c=W2(x+.5,y+.5);puff(c[0],c[1],8);updHud();save();kxBar()}
{const o=tap;tap=function(sx,sy){if(mode==='kext'){kxTap(sx,sy);return}return o(sx,sy)}}
{const o=endMode;endMode=function(){if(mode==='kext'){const k=KXP&&byId(KXP.b);KXP=null;mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(k)openRoom(k);return}return o()}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-kxm]');if(x&&KXP){KXP.m=x.dataset.kxm;kxBar();return}});
for(const id of['pB','rB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);const k=byId(roomB);if(!k||k.type!=='koppel')return;let x;
 if(G('[data-kext]')){kxStart(k,'f');return}if(G('[data-kgate]')){kxStart(k,'g');return}
 if(x=G('[data-kfarm]')){const id=+x.dataset.kfarm;k.farm=id||null;KSC.delete(k.id);save();toast(id?`Die Koppel gehört jetzt zu: ${DB(byId(id)).n}${byId(id).fname?' von '+byId(id).fname:''}.`:'Die Koppel gehört jetzt allen Höfen in der Nähe.');renderPanel();return}});
// Panel der Koppel: wem sie gehört, auswählen, erweitern, Tor
const kFarmCand=k=>S.b.filter(b=>animTypes(b.type).length&&built(b)&&b.ent&&Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2))<=20);
{const o=koppelHtml;koppelHtml=function(k){const f=kFarm(k),cand=kFarmCand(k),n=kSet(k).size;let h=o(k);
 h+=`<h3>Wem gehört die Koppel?</h3><p>Ohne Zuweisung grasen hier die Tiere aller Höfe und Schäfereien bis 7 Felder entfernt. Weist du sie einem Hof zu, gehört sie nur ihm, auch wenn er weiter weg liegt (bis 20 Felder). Der Bauer treibt die Tiere morgens hin und abends zurück.</p><div class="row" style="flex-wrap:wrap;gap:6px">`;
 h+=`<button class="btn ${f?'light':''} mini" data-kfarm="0">Automatisch</button>`+cand.map(b=>`<button class="btn ${f===b?'':'light'} mini" data-kfarm="${b.id}">${esc(DB(b).n)}${b.fname?' '+esc(b.fname):''} · ${Math.round(Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2)))} Felder</button>`).join('')+'</div>';
 if(!cand.length)h+='<p>In 20 Feldern Umkreis gibt es keinen Hof mit Tieren.</p>';
 h+=`<h3>Größe und Tor</h3><div class="kasse"><b>${n} Felder · Platz für ${4+Math.floor((k.ext||[]).length/2)} Tiere</b><p>Jedes zweite zugekaufte Feld gibt dem Hof Platz für ein Tier mehr. Ein Feld kostet gerade ${kExtCost(k)} Punkte, jedes weitere etwas mehr. Durch das Tor treibt der Bauer die Tiere hinein und hinaus.</p><div class="row"><button class="btn" data-kext${n>=KMAX?' disabled':''}>Koppel erweitern</button><button class="btn light" data-kgate>Tor versetzen</button></div></div>`;return h}}
// ---------- Zeichnen: Gras, Zaun je Kante, Tor, Tiere über alle Felder ----------
const KGATE=new Map();// Tor offen bis (performance.now) je Koppel
const kGK=(k,e)=>k.id+':'+e.slice(0,4).join(','),kOpen=(k,ms,e)=>{const key=kGK(k,e||kGate(k)||[0,0,0,0]);KGATE.set(key,Math.max(KGATE.get(key)||0,performance.now()+(ms||1500)))};
const KANG=new Map();
const Pw=(a,b,z)=>{const w=W2(a,b);return[w[0],w[1]-(z||0)]};
function kGateDraw(k,e,t){const now=performance.now(),gk=kGK(k,e),open=(KGATE.get(gk)||0)>now;let a=KANG.get(gk)||0;a+=((open?1:0)-a)*.12;if(Math.abs(a)<.01)a=0;KANG.set(gk,a);
 const h0=[e[0],e[1]],h1=[e[2],e[3]],inx=e[6]-e[4],iny=e[7]-e[5],L=.92,ang=a*1.45,dx=(h1[0]-h0[0]),dy=(h1[1]-h0[1]),ex=h0[0]+(dx*Math.cos(ang)+inx*Math.sin(ang))*L,ey=h0[1]+(dy*Math.cos(ang)+iny*Math.sin(ang))*L;
 for(const p of[h0,h1]){const q=Pw(p[0],p[1]);ln(ctx,q,[q[0],q[1]-12],OUT,LW*2.8);ln(ctx,q,[q[0],q[1]-12],'#6a4126',LW*1.5)}
 const A0=Pw(h0[0],h0[1]),B0=Pw(ex,ey);for(const z of[3,6.5,10]){ln(ctx,[A0[0],A0[1]-z],[B0[0],B0[1]-z],OUT,LW*2);ln(ctx,[A0[0],A0[1]-z],[B0[0],B0[1]-z],'#b8875a',LW*1.1)}
 ln(ctx,[A0[0],A0[1]-3],[B0[0],B0[1]-10],'#a8784e',LW*1.1);ln(ctx,[B0[0],B0[1]],[B0[0],B0[1]-10],OUT,LW*2);ln(ctx,[B0[0],B0[1]],[B0[0],B0[1]-10],'#b8875a',LW*1.1)}
// Tiere wandern von Feld zu Feld (nur zu Nachbarfeldern, so bleiben sie auch in verwinkelten Koppeln drinnen)
const KWK=new Map();
function kWalk(k,seed,t){const s=kSet(k),arr=[...s],T=6.5,o=hsh(seed,1)*T,i=Math.floor((t+o)/T),f=(t+o)/T-i,key=k.id+':'+seed;let w=KWK.get(key);
 if(!w||!s.has(w.a)||!s.has(w.b)||i<w.i||i>w.i+20){const st=arr[Math.floor(hsh(seed,i)*arr.length)];w={i,a:st,b:st}}
 while(w.i<i){w.i++;w.a=w.b;const x=tX(w.a),y=tY(w.a),nb=[[0,0],...NB].map(([a,b])=>[x+a,y+b]).filter(([u,v])=>inMap(u,v)&&s.has(ix(u,v)));const q=nb[Math.floor(hsh(seed*3+w.i,7)*nb.length)];w.b=ix(q[0],q[1])}
 KWK.set(key,w);const pt=(c,j)=>[tX(c)+.3+hsh(seed+j,3)*.4,tY(c)+.3+hsh(seed,j*5+1)*.4],A=pt(w.a,i-1),B=pt(w.b,i);
 let x=B[0],y=B[1],mv=false,ph=0;if(f<.45){const e=f/.45,sm=e*e*(3-2*e);x=A[0]+(B[0]-A[0])*sm;y=A[1]+(B[1]-A[1])*sm;mv=true;const a=W2(A[0],A[1]),b=W2(B[0],B[1]);ph=Math.hypot(b[0]-a[0],b[1]-a[1])*sm+i*7}const sx=((B[0]-A[0])-(B[1]-A[1]))*MIRV;return[x,y,sx>=0?1:-1,mv&&Math.hypot(B[0]-A[0],B[1]-A[1])>.05,ph]}
function kAnimals(k){const farm=S.b.find(f=>(f.animals||[]).length&&pastures(f).includes(k));if(!farm)return{farm:null,list:[]};const ps=pastures(farm),pi=ps.indexOf(k),day=onPasture(farm);
 const sel=farm.animals.map((a,j)=>[a,j]).filter(([a,j])=>(day||animPlace(farm,j)==='koppel')&&!(typeof inHerd==='function'&&inHerd(farm,j)));
 return{farm,list:sel.filter((x,n)=>n%ps.length===pi).slice(0,kCap(k)).filter(([a,j])=>!kDriving(farm,j))}}
{const o=drawKoppel;drawKoppel=function(c,b,cx,cy,t){if(!b||!built(b))return o(c,b,cx,cy,t)}}// gezeichnet wird in kObs
function kObs(ob,t,vis){const zz=animAsleep(),SN=SNO();for(const k of S.b){if(k.type!=='koppel'||!built(k))continue;if(!vis(k.x+1.5,k.y+1,12+(k.ext||[]).length))continue;const s=kSet(k),E=kEdgesAll(k),g=kGate(k),GS=kGates(k);
  let mn=1e9;for(const i of s)mn=Math.min(mn,tX(i)+tY(i));
  if(!SN)ob.push([mn-1.2,()=>{ctx.beginPath();for(const i of s){const x=tX(i),y=tY(i),a=Pw(x,y),b=Pw(x+1,y),c2=Pw(x+1,y+1),d=Pw(x,y+1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c2[0],c2[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()}ctx.fillStyle='rgba(120,170,80,.25)';ctx.fill()}]);
  // 6.39 (Finn): Zaunstück neben einem Gebäude: vor dem Zaun stehende Gebäude immer danach, dahinter stehende immer davor zeichnen.
  // Ein breites Gebäude hat nur eine Tiefe (seine Mitte); ohne diese Klammer lag der Zaun an seiner Rückseite teils über der Wand.
  const kKey=e=>{let m=(e[0]+e[2])/2+(e[1]+e[3])/2-1;const front=e[6]+e[7]<e[4]+e[5],dx=e[1]===e[3]?1:0,dy=dx?0:1;
   for(const o of[0,-1,1]){const x=e[4]+dx*o,y=e[5]+dy*o;if(!inMap(x,y))continue;const id=OCC[ix(x,y)];if(!id||id===k.id)continue;const b=byId(id);if(!b||b.type==='koppel'||PLZ[ix(x,y)])continue;const bk=bKey(b);if(front)m=Math.min(m,bk-.05);else m=Math.max(m,bk+.05)}return m};
  // Jede Zaunkante in vier Stücke mit eigener Tiefe, Pfosten nur an den Feldecken. So liegt der Zaun weder über Leuten, die knapp davor stehen, noch über Tieren dahinter.
  const kCl=(e,v)=>{const front=e[6]+e[7]<e[4]+e[5],dx=e[1]===e[3]?1:0,dy=dx?0:1;for(const o of[0,-1,1]){const x=e[4]+dx*o,y=e[5]+dy*o;if(!inMap(x,y))continue;const id=OCC[ix(x,y)];if(!id||id===k.id)continue;const b=byId(id);if(!b||b.type==='koppel'||PLZ[ix(x,y)])continue;const bk=bKey(b);v=front?Math.min(v,bk-.05):Math.max(v,bk+.05)}return v};
  const posts=new Map();
  for(const e of E){if(GS.some(x=>kSame(x,e))){ob.push([kKey(e),()=>kGateDraw(k,e,t)]);continue}
   for(let q=0;q<4;q++){const a=[e[0]+(e[2]-e[0])*q/4,e[1]+(e[3]-e[1])*q/4],b2=[e[0]+(e[2]-e[0])*(q+1)/4,e[1]+(e[3]-e[1])*(q+1)/4];
    ob.push([kCl(e,(a[0]+b2[0])/2+(a[1]+b2[1])/2-1),()=>{const p=Pw(a[0],a[1]),r=Pw(b2[0],b2[1]);for(const z of[7,3.5])ln(ctx,[p[0],p[1]-z],[r[0],r[1]-z],'#8a5236',LW*1.3)}])}
   for(const c0 of[[e[0],e[1]],[e[2],e[3]]]){const kk=c0[0]+','+c0[1];if(!posts.has(kk))posts.set(kk,[c0,[]]);posts.get(kk)[1].push(e)}}
  for(const[c0,es]of posts.values()){let v=c0[0]+c0[1]-1;for(const e of es)v=kCl(e,v);ob.push([v+.01,()=>{const p=Pw(c0[0],c0[1]);ln(ctx,p,[p[0],p[1]-10],OUT,LW*2.4);ln(ctx,p,[p[0],p[1]-10],'#8a5236',LW*1.1);ctx.fillStyle='#fbfdff';ctx.fillRect(p[0]-1.6,p[1]-12,3.2,2.2)}])}
  const{farm,list}=kAnimals(k),D=farm&&DRV.get(farm.id),gi=g?kGateIn(g):[k.x+1.5,k.y+1];
  list.forEach(([a,j],n)=>{let w=zz?[tX([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(k.id,n)*.4,tY([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(n,3)*.4,hsh(n,3)<.5?1:-1,false]:kWalk(k,k.id*31+j*7,t*.9);
   // gerade angekommen: vom Tor aus auf die Weide verteilen
   const ar=D&&D.arr&&D.arr[k.id];if(ar&&!zz){const f=(t-ar)/5;if(f<1){const e2=f*f*(3-2*f),a0=W2(gi[0],gi[1]),a1=W2(w[0],w[1]);w=[gi[0]+(w[0]-gi[0])*e2,gi[1]+(w[1]-gi[1])*e2,w[2],true,Math.hypot(a1[0]-a0[0],a1[1]-a0[1])*e2]}}
   ob.push([w[0]+w[1]-1,()=>{const p=W2(w[0],w[1]);animal(ctx,a.t,p[0],p[1],.9,zz?0:w[3]&&w[4]!=null?w[4]*.075:t,j+k.id,w[2],w[3])}])})}}
