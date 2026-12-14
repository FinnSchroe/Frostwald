function kgRoomDraw(c,R,u,b,t,add,hr,dow,seats,ppl,tch,gi,Tb){const ph=kgPhase(hr,dow),T=performance.now()/1000,TAU=6.2832;let cnt=0;
 const put=(p,x,y,an,mv,pph,hint,dz)=>{const q=R(x,y,0);RHIT.push({p,x:q[0],y:q[1]-u});add(dz!=null?dz:x+y,()=>{PLAYHINT.v=hint||null;try{person(c,p,q[0],q[1],u/13*(p.kid?.85:1),an,t,!!mv,pph||0,true)}finally{PLAYHINT.v=null}});cnt++};
 const kids=[...ppl].sort((a,b2)=>a.id-b2.id);
 if(ph==='meal')kids.slice(0,seats.length).forEach((p,i)=>{const s=seats[i];put(p,s[0],s[1],s[2]?'sitb':'sit',0,0,null,s[3])});
 else if(ph==='nap'){const mn=kgMatN(hr);
  for(let k=0;k<mn;k++){const m=KGMAT[k];add(1.05+k*.001,()=>pf(c,[R(m[0]-.4,m[1]-.27,.03),R(m[0]+.4,m[1]-.27,.03),R(m[0]+.4,m[1]+.27,.03),R(m[0]-.4,m[1]+.27,.03)],['#9ec3d8','#b8d4a0','#e8c9a8'][k%3]))}
  kids.forEach((p,i)=>{if(i<mn&&i<KGMAT.length){const m=KGMAT[i],hq=R(m[0]-.24,m[1],.12);RHIT.push({p,x:hq[0],y:hq[1]-u*.2});cnt++;
    add(1.1+i*.001,()=>{box(c,R,m[0]-.12,m[1]-.2,m[0]+.36,m[1]+.2,.03,.13,mix(p.look.c,'#ffffff',.35),mix(p.look.c,'#ffffff',.2),mix(p.look.c,'#000000',.15));const hd=R(m[0]-.24,m[1],.16);el(c,hd[0],hd[1],u*.12,u*.11,'#f2c9a5');c.beginPath();c.ellipse(hd[0],hd[1]-u*.04,u*.13,u*.07,0,Math.PI,0);c.fillStyle=p.look.h;c.fill();
     c.font=`600 ${u*.28}px Fredoka`;c.fillStyle='rgba(255,255,255,.85)';const f=(t*.35+i*.23)%1;c.globalAlpha=1-f;c.fillText('z',hd[0]+u*.2+f*u*.3,hd[1]-u*.3-f*u*.6);c.globalAlpha=1})}
   else{const s=seats[i%seats.length];put(p,s[0],s[1],s[2]?'sitb':'sit',0,0,null,s[3])}})}
 else{const as=kgAssign(kids,hr),grp={};for(const p of kids){const n=as.get(p.id)||'draw';(grp[n]=grp[n]||[]).push(p)}
  (grp.draw||[]).forEach((p,j)=>{const s=seats[j%seats.length];put(p,s[0],s[1],s[2]?'sitb':'sit',0,0,null,s[3]);const py=s[2]?Tb.y1-.28:Tb.y0+.28,col=['#d9473e','#3f6596','#5f9f46','#e8b84a'][(p.id+j)%4];
   add(Tb.x1+Tb.y1+.01,()=>{pf(c,[R(s[0]-.2,py-.13,Tb.h+.11),R(s[0]+.2,py-.13,Tb.h+.11),R(s[0]+.2,py+.13,Tb.h+.11),R(s[0]-.2,py+.13,Tb.h+.11)],'#fbfdff');const a0=R(s[0]-.1,py,Tb.h+.12),a1=R(s[0]+.08+Math.sin(T*3+j)*.05,py+Math.cos(T*2.3+j)*.06,Tb.h+.12);ln(c,a0,a1,col,LW*1.2)})});
  const bl=grp.blocks||[];if(bl.length){const cx=3.6,cy=5.4,n=1+Math.floor((T%27)/3);add(cx+cy,()=>{for(let k=0;k<n;k++){const z=k*.12,dx=(k%2)*.04;{const cl=['#d9473e','#3f6596','#e8b84a','#5f9f46'][k%4];box(c,R,cx-.1+dx,cy-.1,cx+.1+dx,cy+.1,z,z+.12,cl,mix(cl,'#000000',.15),mix(cl,'#000000',.3))}}});bl.forEach((p,j)=>{const a=j*TAU/bl.length+.6;put(p,cx+Math.cos(a)*.62,cy+Math.sin(a)*.52,'play',0,0,'kg:blocks')})}
  const rg=grp.ring||[];rg.forEach((p,j)=>{const a=T*.45+j*TAU/rg.length;put(p,5.9+Math.cos(a)*.8,5.35+Math.sin(a)*.65,'play',1,T*7+j,'kg:ring')});
  (grp.dolls||[]).forEach((p,j)=>put(p,[7.5,8.3,7.95][j%3],[4.3,4.05,4.85][j%3],'play',0,0,'toy:B'));
  const rl=grp.roll||[];if(rl.length===2){const A0=[1.15,5.0],A1=[1.85,6.4];put(rl[0],A0[0],A0[1],'play',0,0,'kg:roll');put(rl[1],A1[0],A1[1],'play',0,0,'kg:roll');const f=(T/1.8)%2,w=f<1?f:2-f,bx=A0[0]+.15+(A1[0]-A0[0]-.3)*w,by=A0[1]+.25+(A1[1]-A0[1]-.5)*w;add(bx+by,()=>{const q=R(bx,by,.1);el(c,q[0],q[1],u*.1,u*.1,'#d9473e')})}}
 if(tch){const tp=kgTeacher(hr,dow,T,gi);if(!tp.kit)put(tch,tp.x,tp.y,tp.an,tp.mv,tp.ph)}
 return cnt}
// Wer in einer Werkstatt arbeitet, wechselt zwischen zwei Arbeitsplätzen hin und her, statt nur auf der Stelle zu stehen
function workerWalk(i,t,spots,id){if(!spots||spots.length<2)return null;const a=spots[i%spots.length],b=spots[(i+1+id%3)%spots.length];if(a===b)return null;const P=16+(id%5)*2,f=((t+id*3.7)%P)/P;
 if(f<.42)return[a[0],a[1],false];if(f<.5){const u=(f-.42)/.08;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,true]}if(f<.92)return[b[0],b[1],false];const u=(f-.92)/.08;return[b[0]+(a[0]-b[0])*u,b[1]+(a[1]-b[1])*u,true]}
// ===== 6.04: Grundstücke =====
// Welche Felder zu einem Garten oder Hof gehören (Hausgarten, Hof von Kindergarten und Schule, Gartendinge); andere Betriebe arbeiten dort nicht
let PLOTC={k:'',s:new Map()};
function plotSet(){const k=netVer+':'+S.b.length+':'+(typeof YVER!=='undefined'?YVER:'');if(PLOTC.k===k)return PLOTC.s;const s=new Map();
 for(const o of S.b){try{const d=DB(o);if(d.kind==='house'&&o.ent){for(const i of fenceTiles(o).tiles)s.set(i,o.id)}else if(isCare(o)){for(const i of hofTiles(o))s.set(i,o.id)}for(const y of o.yard||[])if(inMap(y.x,y.y))s.set(ix(y.x,y.y),o.id)}catch(e){}}PLOTC={k,s};return s}
// ===== 6.04 (Finn): Gasthaus innen =====
// Gäste holen sich ab und zu an der Theke etwas zu trinken; die Wirtin geht hinter der Theke dorthin; in den beiden Gästekammern sieht man die Wanderer.
const INNP=38,INNSLOT=[1.8,3.0];
function innBar(p,t,seat){if(hsh(p.id,3)>.6)return null;const f=((t+hsh(p.id,7)*INNP)%INNP)/INNP,sl=[2.05,INNSLOT[p.id%2]];
 const P=typeof roomRoute==='function'?roomRoute([seat[0],seat[1]],sl,INNOBS):[seat,sl],L=polyLen(P);
 if(f<.1){const q=polyAt(P,L*f/.1);return[q[0],q[1],true]}if(f<.22)return[sl[0],sl[1],false];if(f<.32){const q=polyAt(P,L*(1-(f-.22)/.1));return[q[0],q[1],true]}return null}
const INNOBS=GT.map(([x,y])=>[x-.45,y-.36,x+.45,y+.5]);
const INNK=new Map();
function innKeeper(b,t,guests){let ty=null;for(const p of guests){if(hsh(p.id,3)>.6)continue;const f=((t+hsh(p.id,7)*INNP)%INNP)/INNP;if(f>=.06&&f<.24){ty=INNSLOT[p.id%2];break}}
 if(ty==null)ty=2.4+Math.sin(t*.13)*1.3;const st=INNK.get(b.id)||{y:ty,t};const dt=Math.min(.2,Math.max(0,t-st.t)),d=ty-st.y,stp=Math.min(Math.abs(d),dt*.9);st.y+=Math.sign(d)*stp;st.t=t;INNK.set(b.id,st);return[.78,st.y,stp>1e-4]}
function innGuests(b,g){return(S.wand||[]).filter(w=>w.inn===b.id&&g>=w.arr&&g<w.dep).sort((a,c)=>a.id-c.id)}
function innStube(b,g){return innGuests(b,g).filter(w=>{const s=wandState(w,g);return s&&s.in==='inn'&&s.where==='stube'})}
// In der Gaststube sitzen Wanderer beim Frühstück, mittags, bei schlechtem Wetter und abends
function innEvening(c,R,u,b,t,add,hr,SEATS,used){if(!SEATS)return;const ws=innStube(b,gNow());ws.forEach((w,k)=>{const s2=SEATS[(used+k)%20];if(!s2)return;const q=R(s2[0],s2[1],0);RHIT.push({p:w.p,x:q[0],y:q[1]-u});add(s2[0]+s2[1],()=>person(c,w.p,q[0],q[1],u/13,'sit',t,false,0,true))})}
// Gästekammer: Bett, Waschtisch mit Krug, Stuhl, Kleiderhaken
function innRoom(c,R,u,b,t,add,L,k,hr){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),w=innGuests(b,gNow())[k]||null,ws=w&&wandState(w,gNow()),wh=ws&&ws.in==='inn'?ws.where:'out',sleep=w&&wh==='bed',away=w&&wh!=='room'&&wh!=='bed',P=w&&w.p;
 add(.5,()=>pf(c,[R(1.7,1.5,.01),R(3.7,1.5,.01),R(3.7,3.2,.01),R(1.7,3.2,.01)],'#9a3e3a'));
 // Kleiderhaken an der Rückwand, mit Mantel wenn jemand da ist
 if(!(PLANO&&PLANO.partB))add(0,()=>{ln(c,R(3.7,0,1.75),R(4.6,0,1.75),'#6a4126',LW*1.6);for(let j=0;j<3;j++){const q=R(3.85+j*.3,0,1.75);el(c,q[0],q[1]+u*.04,u*.04,u*.04,'#3a3640',false)}if(w&&!away){const q=R(3.85,0,1.65);el(c,q[0],q[1]+u*.25,u*.12,u*.28,P.look.c)}});
 // Bett an der linken Wand, Kopfende hinten
 add(1.2,()=>{B(.2,.3,1.25,2.4,0,.38,'#a87a4e','#8a5a36','#6a4126');B(.2,.3,1.25,.4,.38,.95,'#8a5a36','#8a5a36','#6a4126');B(.28,.4,1.18,2.35,.38,.5,'#f4ecd8','#e2d6bc','#c9bca0');const pw=R(.72,.68,.55);el(c,pw[0],pw[1],u*.26,u*.12,'#fbfdff');
  if(sleep){const hd=R(.72,.74,.64);el(c,hd[0],hd[1],u*.19,u*.17,'#f2c9a5');c.beginPath();c.ellipse(hd[0],hd[1]-u*.06,u*.2,u*.11,0,Math.PI,0);c.fillStyle=P.look.r||P.look.h||'#5a3424';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();B(.3,1.0,1.16,2.3,.5,.64,mix(P.look.c,'#ffffff',.4),mix(P.look.c,'#ffffff',.25),mix(P.look.c,'#000000',.1));
   c.font=`600 ${u*.34}px Fredoka`;c.fillStyle='rgba(255,255,255,.9)';const f=(t*.35)%1;c.globalAlpha=1-f;c.fillText('z',hd[0]+u*.25+f*u*.3,hd[1]-u*.35-f*u*.6);c.globalAlpha=1}
  else B(.3,1.0,1.16,2.3,.5,.6,'#b8433a','#a83a32','#8a2a26')});
 // Waschtisch mit Schüssel und Krug
 add(4.2,()=>{for(const[a,bb]of[[3.6,.85],[4.5,.85],[4.5,.4]])ln(c,R(a,bb,0),R(a,bb,.8),OUT,LW*1.6);B(3.5,.35,4.6,.9,.8,.88,'#a87a4e','#8a5a36','#6a4126');const bw=R(3.85,.6,.88);el(c,bw[0],bw[1],u*.22,u*.09,'#fbfdff');const j=R(4.3,.6,.88);cyl(c,j[0],j[1],u*.08,u*.22,'#fbfdff','#e2e8f0')});
 // Tischchen mit Kerze, davor ein Hocker
 const tx=3.1,ty=1.75,cx=3.1,cy=2.35;add(tx+ty,()=>{for(const[a,bb]of[[tx-.3,ty+.25],[tx+.3,ty+.25],[tx+.3,ty-.25]])ln(c,R(a,bb,0),R(a,bb,.72),OUT,LW*1.6);B(tx-.35,ty-.3,tx+.35,ty+.3,.72,.8,'#a87a4e','#8a5a36','#6a4126');const q=R(tx+.12,ty-.08,.8);cyl(c,q[0],q[1],u*.05,u*.16,'#fbf3dc','#e8dcc0');el(c,q[0],q[1]-u*.22,u*.04,u*.06,'#ffd27a',false);if(w){const bk=R(tx-.12,ty+.05,.8);pf(c,[R(tx-.28,ty-.05,.81),R(tx+.02,ty-.05,.81),R(tx+.02,ty+.17,.81),R(tx-.28,ty+.17,.81)],'#6a4a8a')}});
 L.push([...R(tx+.12,ty-.08,1.05),45,.6]);
 add(cx+cy,()=>{B(cx-.18,cy-.18,cx+.18,cy+.18,.4,.47,'#8a5a36','#7a4b2e','#5a3424');for(const[a,bb]of[[cx-.15,cy+.15],[cx+.15,cy+.15],[cx+.15,cy-.15]])ln(c,R(a,bb,0),R(a,bb,.4),OUT,LW*1.4)});
 // Reisesack am Fußende
 if(w)add(1.6+2.6,()=>{const q=R(1.55,2.55,0);c.beginPath();c.moveTo(q[0]-u*.22,q[1]);c.quadraticCurveTo(q[0]-u*.28,q[1]-u*.4,q[0]-u*.06,q[1]-u*.5);c.lineTo(q[0]+u*.06,q[1]-u*.5);c.quadraticCurveTo(q[0]+u*.28,q[1]-u*.4,q[0]+u*.22,q[1]);c.closePath();c.fillStyle=w.m?'#8a6440':'#7a8a5a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()});
 if(w&&!sleep&&!away){const q=R(cx,cy+.02,0);RHIT.push({p:P,x:q[0],y:q[1]-u});add(cx+cy+.01,()=>person(c,P,q[0],q[1],u/13,'sit',t,false,0,true))}
 if(!w)add(1e5,()=>{const q=R(2.6,2.4,0);c.font=`500 ${Math.max(10,u*.24)}px Fredoka`;c.fillStyle='rgba(255,255,255,.75)';c.textAlign='center';c.fillText(LANG==='en'?'Free':'Frei',q[0],q[1]);c.textAlign='left'})}
// ===== 6.04 (Finn): In den Werkstätten arbeiten die Leute an ihren Geräten =====
// Je Gewerbe Arbeitsplätze vor den Möbeln aus room.js workRoom, mit passender Bewegung; die Leute wechseln nach einer Weile den Platz. Kundschaft steht vor der Theke.
const WST={arzt:[[4.2,2.6,'work'],[.9,1.05,'work'],[1.6,4.65,'chat']],papiermuehle:[[1.4,2.6,'fork'],[3,2.6,'fork'],[4.5,2.45,'work']],zeitung:[[2.5,2.75,'work'],[3.85,1.75,'work'],[1.5,4.75,'work']],
 hof:[[1.3,1.8,'fork'],[2.8,1.9,'fork'],[7,1.7,'work']],schaefer:[[1,1.45,'work'],[3.4,2.2,'fork']],holzf:[[2.55,2.55,'chop'],[4.45,3.35,'chop'],[1.3,1.65,'work']],koehler:[[1.2,1.8,'shovel'],[4.2,2.1,'work'],[2.7,2.4,'shovel']],
 fischer:[[3.1,3.75,'work'],[4.9,2.4,'work']],imker:[[4.2,3.75,'work'],[4.6,.95,'work'],[2.1,2.1,'chat']],muehle:[[2.8,2.9,'shovel'],[4.1,1.95,'carry'],[2.2,2.75,'work'],[1.55,3.35,'carry']],
 baecker:[[2.2,2.35,'peelL',4.6],[3.15,2.0,'work',5.0],[4.4,2.9,'work',5.4]],schmiede:[[1.95,.85,'work'],[3,2.95,'chop'],[3.65,2.4,'chop']],saege:[[3,2.85,'work'],[4.9,2,'work'],[.9,2.9,'work']],
 ackerhof:[[1.3,1.1,'fork'],[4.7,4.05,'work'],[2.7,4.25,'fork']],kontor:[[1.6,3.35,'work'],[4.4,3.35,'work'],[1.05,1.5,'work']],pfarrhaus:[[2.1,3.0,'work'],[1.05,1.5,'work'],[5,4.4,'chat']],
 fischerei:[[1.3,2.85,'work'],[4.5,2.5,'work'],[2,1.25,'work']],flusshafen:[[1.3,2.85,'work'],[4.5,1.4,'work'],[2.3,1.2,'work',3.5]],raeucherei:[[4.5,1.85,'work'],[4.3,3.85,'chop'],[.9,1.6,'work']],
 bootsbauer:[[2,3.95,'chop',8.5],[3.8,3.95,'chop',8.5],[3,1.75,'work']],jaeger:[[4,3.75,'work'],[.55,1.6,'work']],schreiner:[[2.4,3.05,'chop'],[3.5,3.05,'work'],[4.9,4.25,'work']],
 toepfer:[[3.2,2.95,'work'],[1.95,1.6,'work'],[4.6,.95,'work']],kraemer:[[2.6,2.55,'work',5.5],[3.9,2.55,'work',5.5],[4.6,.95,'work']],apotheke:[[2.6,2.55,'work',5.5],[3.9,2.55,'work',5.5],[4.6,.95,'work']],
 steinbruch:[[1.4,1.85,'chop'],[4.5,3.3,'chop'],[3,3.7,'work']],abriss:[[1.4,1.85,'chop'],[4.5,3.3,'chop'],[3,3.7,'work']],brauerei:[[1.8,2.95,'shovel'],[3.1,1.6,'work'],[4.9,2.65,'work']],
 weberei:[[2.15,3.1,'work'],[4.35,3.1,'work'],[1.8,4.4,'work']],post:[[2.4,2.6,'work'],[3.8,2.6,'work'],[1.05,1.5,'work']]};
const CUST={kraemer:[[2.4,4.25],[3.4,4.3],[4.3,4.2]],apotheke:[[2.4,4.25],[3.4,4.3],[4.3,4.2]],baecker:[[3.4,4.35],[4.3,4.4],[5.1,4.3]],post:[[2,4.2],[3,4.25],[4,4.2]]};
function stationWalk(i,t,ST,id){const n=ST.length;if(!n)return null;if(n===1)return[ST[0][0],ST[0][1],false,ST[0][2]];const D=ST.D||10,seg=[];let tot=0;for(let k=0;k<n;k++){const a=ST[k],b=ST[(k+1)%n],tr=Math.hypot(b[0]-a[0],b[1]-a[1])/.8;seg.push([a,b,tot,tr]);tot+=D+tr}
 const off=seg[i%n][2],q=(t+off+(Math.floor(i/n))*D*.5)%tot;for(const[a,b,t0,tr]of seg){if(q<t0+D)return[a[0],a[1],false,a[2],a[3]];if(q<t0+D+tr){const u=(q-t0-D)/tr;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,true,b[2]==='carry'?'carry':null,a[3]!=null&&b[3]!=null?Math.min(a[3],b[3]):null]}}return[ST[0][0],ST[0][1],false,ST[0][2]]}
// ===== 6.04 (Finn): Kinder im Kindergarten- oder Schulhof =====
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);try{const k=a&&typeof a.key==='string'?a.key:'';if(k.startsWith('hp')){const b=byId(+k.slice(2)),kg=b&&b.type==='kindergarten',EN=LANG==='en',mv=a.path&&a.path.length>1;
  if(p.kid)return mv?(EN?(kg?'is going out into the kindergarten yard':'is going out into the school yard'):(kg?'geht raus in den Kindergartenhof':'geht raus auf den Schulhof')):(EN?(kg?'is playing in the kindergarten yard':'is playing in the school yard at break'):(kg?'spielt draußen im Kindergartenhof':'spielt in der Pause auf dem Schulhof'));
  return EN?(kg?'is watching the children in the kindergarten yard':'is on break duty in the school yard'):(kg?'passt draußen im Kindergartenhof auf die Kinder auf':'hat Pausenaufsicht auf dem Schulhof')}}catch(e){}return o(p)}}
// ===== 6.04 (Finn): Geliehene Pferde stehen angebunden am Gewerbe oder fahren mit zur Kundschaft =====
// Zweimal am Tag fährt jemand vom Gewerbe mit Pferd und Wagen zu den Abnehmern (Mühle → Bäcker, Krämer usw.), lädt ab und kommt zurück.
// Sonst steht das Pferd während der Arbeitszeit am Pfosten neben dem Eingang. Abends und an freien Tagen ist es auf dem Hof, deshalb behält der Hof die Hälfte seines Pferde-Vorteils.
const RENTDEST={muehle:['baecker','kraemer'],holzf:['saege','koehler','schreiner'],koehler:['schmiede','kraemer'],saege:['schreiner','bootsbauer','kraemer'],steinbruch:['schmiede','kraemer'],brauerei:['gasthaus','hafenschenke','biergarten'],kraemer:['muehle','baecker','hof'],abriss:['saege','kraemer'],schreiner:['kraemer'],ackerhof:['muehle','kraemer']};
const RTW=[[9.5,11],[14,15.5]],RPC=new Map();
function rentDests(b){const r=[];for(const ty of RENTDEST[b.type]||[]){let best=null,bd=1e9;for(const o of S.b)if(o.type===ty&&o!==b&&o.ent&&built(o)){const d=Math.hypot(o.x-b.x,o.y-b.y);if(d<bd){bd=d;best=o}}if(best)r.push(best)}return r}
function rentPath(b,o){const k=b.id+':'+o.id+':'+netVer;if(RPC.has(k))return RPC.get(k);let p=null;try{p=tilesPath([b.ent[0]+.5,b.ent[1]+.5],[o.ent[0]+.5,o.ent[1]+.5]);const e=p[p.length-1];if(p.length<3||Math.hypot(e[0]-o.ent[0]-.5,e[1]-o.ent[1]-.5)>.6)p=null}catch(e){p=null}if(RPC.size>200)RPC.clear();RPC.set(k,p);return p}
function rentWorkers(b,g){const dow=Math.floor(g/24)%7;return workers(b).filter(p=>{if(!worksOn(p,dow,CARE))return false;const a=A.get(p.id);return a&&a.key==='w'+b.id&&a.hide&&!(a.path&&a.path.length)}).sort((x,y)=>x.id-y.id)}
function rentTrip(b,g,k){if(!b.rent||k>=b.rent||!b.ent||!built(b))return null;const h=g%24,day=Math.floor(g/24);
 for(let w=0;w<RTW.length;w++){const a=RTW[w][0]+k*.75,e=RTW[w][1]+k*.75;if(h<a||h>=e)continue;const ds=rentDests(b);if(!ds.length)return null;const o=ds[(day+w+k)%ds.length],P=rentPath(b,o);if(!P)return null;
  const ws=rentWorkers(b,g);if(!ws.length)return null;const pr=ws[(day+w+k)%ws.length];const f=(h-a)/(e-a);let q,ph,mv=true;
  if(f<.4)q=alongPath(P,f/.4),ph=0;else if(f<.6){q=P[P.length-1];ph=1;mv=false}else q=alongPath(P,1-(f-.6)/.4),ph=2;
  const q2=ph===1?(f<.5?P[P.length-2]:P[P.length-1]):ph===0?alongPath(P,Math.min(1,f/.4+.02)):alongPath(P,Math.max(0,1-(f-.6)/.4-.02));const sx=(q2[0]-q[0])-(q2[1]-q[1]);
  return{pos:q,v:[q2[0]-q[0],q2[1]-q[1]],mv,ph,dest:o,p:pr,dir:ph===1?(f<.5?1:2):(sx>=0?0:2)}}return null}
function rentAt(b,g){const h=g%24;return b.rent&&b.ent&&built(b)&&h>=7&&h<17.5&&rentWorkers(b,g).length>0||b.rent&&b.ent&&built(b)&&h>=7&&h<17.5&&workers(b).some(p=>worksOn(p,Math.floor(g/24)%7,CARE))}
function rentTie(b,k){const d=DB(b),cx=b.x+d.w/2,cy=b.y+d.h/2,ex=b.ent[0]+.5,ey=b.ent[1]+.5;let dx=ex-cx,dy=ey-cy;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const px=-dy,py=dx,s=k?-1:1;return[ex+px*.42*s-dx*.05,ey+py*.42*s-dy*.05]}
function rentOnTrip(p){const a=A.get(p.id);if(!a||typeof a.key!=='string'||a.key[0]!=='w')return null;const b=byId(+a.key.slice(1));if(!b||!b.rent)return null;const g=gNow();for(let k=0;k<b.rent;k++){const r=rentTrip(b,g,k);if(r&&r.p===p)return r}return null}
function rentObs(ob,t,vis){const g=gNow();for(const b of S.b){if(!b.rent||!rentAt(b,g))continue;for(let k=0;k<Math.min(2,b.rent);k++){const r=rentTrip(b,g,k);
  if(r){const[x,y]=r.pos;if(!vis(x,y,40))continue;const c=W2(x,y),P=r.p,fx=r.dir===0||r.dir===1?1:-1;ob.push([x+y+.05,()=>{horse(ctx,c[0],c[1],r.dir,r.mv?t:0,'#8a5a36',true);if(r.ph===1){ctx.fillStyle='#e8dcc0';ctx.strokeStyle=OUT;ctx.lineWidth=LW;ctx.beginPath();ctx.ellipse(c[0]-fx*MIRV*44,c[1]-2,5,6,0,0,7);ctx.fill();ctx.stroke()}}]);
   let vx=r.v[0],vy=r.v[1];const vl=Math.hypot(vx,vy)||1;vx/=vl;vy/=vl;let ox=-vy,oy=vx;if(ox+oy<0){ox=-ox;oy=-oy}if(ox+oy<.2){ox=.7;oy=.7}const pc=W2(x+ox*.36,y+oy*.36);ob.push([x+y+.6,()=>{person(ctx,P,pc[0],pc[1],1,r.ph===1?'carry':null,t,r.mv,P.id,true);const s2=w2s(pc[0],pc[1]);PHIT.push({p:P,x:s2[0],y:s2[1]})}]);continue}
  const tp=rentTie(b,k);if(!vis(tp[0],tp[1],30))continue;const c=W2(tp[0],tp[1]),dir=k?2:1;ob.push([tp[0]+tp[1],()=>{const fx=(dir===1?1:-1)*MIRV;ln(ctx,[c[0]+fx*24,c[1]+2],[c[0]+fx*24,c[1]-16],OUT,LW*2.4);ln(ctx,[c[0]+fx*24,c[1]+2],[c[0]+fx*24,c[1]-16],'#8a5236',LW*1.2);
   horse(ctx,c[0],c[1],dir,0,'#8a5a36',false);ctx.strokeStyle='#5a3424';ctx.lineWidth=LW*.8;ctx.beginPath();ctx.moveTo(c[0]+fx*24,c[1]-12);ctx.quadraticCurveTo(c[0]+fx*22,c[1]-8,c[0]+fx*18.5,c[1]-18.5);ctx.stroke()}])}}}
const RDF={schmiede:1,hafenschenke:1,saege:1,muehle:1,koehler:1,schreiner:1,baecker:1};
{const o=doingOf;doingOf=function(p){try{const r=rentOnTrip(p);if(r){const n=DB(r.dest).n,EN=LANG==='en',fem=RDF[r.dest.type]||/(ei|ung|e)$/.test(n);return r.ph===0?(EN?`drives the horse cart to the ${tr(n)}`:`fährt mit dem Pferdewagen ${fem?'zur':'zum'} ${n}`):r.ph===1?(EN?`unloads goods at the ${tr(n)}`:`lädt ${fem?'bei der':'beim'} ${n} ab`):(EN?'drives the horse cart back':'fährt mit dem Pferdewagen zurück')}}catch(e){}return o(p)}}
