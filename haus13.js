// Die Bürgermeisterin oder der Bürgermeister arbeitet ab dem Rathaus ganztags dort (Montag bis Freitag); andere werden dort nicht eingestellt
function rhSync(){const R=rhB();for(const p of S.p)if(p.job!=null&&R&&p.job===R.id&&p.id!==S.mayor){p.job=null;news(LANG==='en'?`${p.first} no longer works at the town hall.`:`${p.first} arbeitet nicht mehr im Rathaus.`)}
 if(!R||!S.mayor)return;const m=S.p.find(p=>p.id===S.mayor);if(!m||m.kid||m.job===R.id)return;const old=m.job!=null&&byId(m.job);m.job=R.id;m.wd=[1,1,1,1,1,0,0];m.retired=false;
 news(LANG==='en'?`${m.first} now works full time as mayor in the town hall${old?` and leaves the job at the ${tr(DB(old).n)}`:''}.`:`${m.first} arbeitet jetzt ganztags als ${m.sex==='f'?'Bürgermeisterin':'Bürgermeister'} im Rathaus${old?` und gibt dafür die Arbeit ${inArt(old)} auf`:''}.`)}
setInterval(()=>{try{if(S&&!window.VISIT)rhSync()}catch(e){}},2500);
{const o=daily;daily=function(day){const r=o(day);try{rhSync();recvDaily(day)}catch(e){}return r}}
// Mit Rathaus kümmert sich jemand ganztags ums Dorf: alle Betriebe +4 %
{const o=govBonus;govBonus=function(b){const r=o(b);try{const R=rhB();if(R&&S.mayor&&workers(R).length){const v=Math.min(.24,(r.v||0)+.04);return{v,t:[r.t,'Rathaus'].filter(Boolean).join(' & ')}}}catch(e){}return r}}
// Gemeinderat tagt im Ratssaal
{const o=sessLoc;sessLoc=function(){const R=rhB();if(R&&R.ent)return R;return o()}}
{const o=sessWhere;sessWhere=function(L,EN){if(L&&L.type==='rathaus')return EN?'in the council chamber of the town hall':'im Ratssaal des Rathauses';return o(L,EN)}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(sessNow(g)){const L=sessLoc();if(L&&L.type==='rathaus'&&L.ent&&sessMembers().includes(p))return{key:'rat'+L.id,tile:L.ent,hide:true}}
 const E=recvNow(g);if(E&&!p.sick&&E.guests.includes(p.id)){const R=byId(E.b);if(R&&R.ent)return{key:'rz'+R.id,tile:R.ent,hide:true}}}catch(e){}return r}}
// ---- Empfang im Ballsaal: für Geld, abends 19 bis 22:30 Uhr, höchstens 24 Gäste: Rat, Geschäftsleute, Arzt, Pfarrer, Lehrkräfte und ein paar andere ----
const RECCAP=24,RECW=[19,22.5];
const recvCost=()=>Math.round((100+5*pop())*earlyF(pop()));
const recvCool=()=>Math.max(0,(S.lastRecv||-999)+7*24-gNow());
function recvNow(g){const E=S.recv;if(!E)return null;const d=Math.floor(g/24),h=g%24;return E.day===d&&h>=RECW[0]&&h<RECW[1]?E:null}
function recvGuests(){const P=id=>S.p.find(q=>q.id===id),ok=p=>p&&!p.kid&&!isTeen(p)&&!p.sick,out=[],N=S.recvN||0,last=new Set(S.recvLast||[]);
 const addC=p=>{if(!ok(p)||out.includes(p))return true;const pt=p.partner&&P(p.partner),two=ok(pt)&&!out.includes(pt);if(out.length+(two?2:1)>RECCAP)return false;out.push(p);if(two)out.push(pt);return true};
 // fester kleiner Kreis: Bürgermeister, Arzt, Pfarrer (jeweils mit Partner)
 addC(P(S.mayor));const role=t=>S.b.filter(b=>b.type===t&&built(b)).flatMap(b=>workers(b));for(const t of['arzt','kirche','pfarrhaus'])role(t).slice(0,1).forEach(addC);
 // gehobene Kreise, wechselnd: Gemeinderat, Geschäftsgründer, Apotheke, Lehrkräfte, Villen-Bewohner; wer letztes Mal da war, kommt seltener dran
 const hi=new Set();for(const id of S.council||[])hi.add(P(id));for(const t of['apotheke','schule','kindergarten','zeitung','kontor'])role(t).forEach(q=>hi.add(q));
 for(const b of S.b)if(DB(b).kind==='work'&&built(b)&&b.founder){const f=P(b.founder)||workers(b).find(q=>q.fam===b.ffam);if(f)hi.add(f)}for(const b of S.b)if(b.type==='villa'&&built(b))S.p.filter(q=>q.home===b.id).forEach(q=>hi.add(q));
 const sc=p=>hsh(p.id,N*7+11)+(last.has(p.id)?.55:0);const hl=[...hi].filter(p=>ok(p)&&!out.includes(p)).sort((a,b2)=>sc(a)-sc(b2));
 for(const p of hl){if(out.length>=RECCAP-5)break;addC(p)}
 // ein paar ganz andere Leute zur Mischung
 const rest=S.p.filter(q=>ok(q)&&!out.includes(q)&&!hi.has(q)).sort((a,b2)=>sc(a)-sc(b2));for(const p of rest){if(out.length>=RECCAP-1)break;addC(p)}
 return out}
function holdRecv(){const R=rhB(),EN=LANG==='en';if(!R||!S.mayor)return toast(EN?'The town hall needs a mayor.':'Das Rathaus braucht eine Bürgermeisterin oder einen Bürgermeister.');if(S.recv&&S.recv.day>=Math.floor(gNow()/24))return toast(EN?'A reception is already planned.':'Ein Empfang ist schon geplant.');if(recvCool()>0)return toast(EN?'The next reception is not possible yet.':'Der nächste Empfang ist noch nicht möglich.');
 const c=recvCost();if(!pay(c))return;const g=gNow(),h=g%24;let day=Math.floor(g/24)+(h<RECW[0]-.5?0:1);if(typeof sessDay==='function'&&sessDay(day))day++;const G=recvGuests();S.recvN=(S.recvN||0)+1;S.recvLast=G.map(p=>p.id);S.recv={b:R.id,day,guests:G.map(p=>p.id)};S.lastRecv=day*24+RECW[0];
 const m=S.p.find(p=>p.id===S.mayor);news(EN?`${m?m.first:'The mayor'} invites ${G.length} guests to a reception in the town hall ballroom (${day===Math.floor(g/24)?'today':day===Math.floor(g/24)+1?'tomorrow':'the day after tomorrow'} at 7 pm).`:`${m?m.first:'Das Rathaus'} lädt ${G.length} Gäste zum Empfang in den Ballsaal des Rathauses (${day===Math.floor(g/24)?'heute':day===Math.floor(g/24)+1?'morgen':'übermorgen'} um 19 Uhr).`);toast(EN?'Reception planned':'Empfang geplant');save();rerender()}
function recvDone(){const E=S.recv;if(!E||E.done)return;E.done=1;const G=E.guests.map(id=>S.p.find(p=>p.id===id)).filter(p=>p&&!p.sick);if(!G.length)return;
 for(const p of G){p.sat=clamp(p.sat+(p.id===S.mayor?6:10),0,100);p.fb=Math.max(p.fb||0,.3)}for(const p of S.p)if(!G.includes(p)&&!p.kid)p.sat=clamp(p.sat+1,0,100);
 let nf=0;for(let k=0;k<12&&nf<4;k++){const a=G[(rnd()*G.length)|0],b2=G[(rnd()*G.length)|0];if(a!==b2&&befriend(a,b2))nf++}
 news(LANG==='en'?`Reception at the town hall: ${G.length} guests danced and talked in the ballroom. Guests +10 satisfaction, everyone else +1${nf?`, ${nf} new ${nf===1?'friendship':'friendships'}`:''}.`:`Empfang im Rathaus: ${G.length} Gäste haben im Ballsaal getanzt und geredet. Gäste +10 Zufriedenheit, alle anderen +1${nf?`, ${nf} neue ${nf===1?'Freundschaft':'Freundschaften'}`:''}.`)}
function recvDaily(day){const E=S.recv;if(E&&!E.done&&E.day<day)recvDone()}
setInterval(()=>{try{const E=S&&S.recv;if(E&&!E.done){const g=gNow();if(Math.floor(g/24)>E.day||Math.floor(g/24)===E.day&&g%24>=RECW[1])recvDone()}}catch(e){}},4000);
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id),k=a&&typeof a.key==='string'?a.key:'',EN=LANG==='en',mv=a&&a.path&&a.path.length>1;
 if(k.startsWith('rz'))return mv?(EN?'is on the way to the reception at the town hall':'geht zum Empfang ins Rathaus'):p.id===S.mayor?(EN?'hosts the reception in the ballroom':'richtet den Empfang im Ballsaal aus'):(EN?'is a guest at the reception in the town hall':'ist Gast beim Empfang im Rathaus');
 const R=rhB();if(R&&k==='w'+R.id&&p.id===S.mayor&&!mv)return EN?'works in the mayor’s office at the town hall':'arbeitet im Amtszimmer des Rathauses';
 if(R&&k==='rat'+R.id&&!mv)return p.id===S.mayor?(EN?'chairs the council meeting in the council chamber':'leitet die Gemeinderatssitzung im Ratssaal'):(EN?'sits in the council meeting in the council chamber':'sitzt in der Gemeinderatssitzung im Ratssaal')}catch(e){}return o(p)}}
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
