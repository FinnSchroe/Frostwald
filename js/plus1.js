// ===================== Ergänzungen: Pferde, Haustiere, Jagd, Abendbesuch, Tiere in Bewegung =====================

// ---------- Aufräumen beim Laden ----------
function plusFix(){for(const b of S.b){for(const[ik,pk]of[['items','pos'],['items2','pos2']]){const I=b[ik];if(!I)continue;
  if(I.sitz2){const st=(I.sitz2.split('_')[1])||'G';let n=2;while(I['sitz#'+n])n++;I['sitz#'+n]='sitz_'+st;if(b[pk]&&b[pk].sitz2){b[pk]['sitz#'+n]=b[pk].sitz2;delete b[pk].sitz2}delete I.sitz2}
  for(const k of Object.keys(I))if(!ITEM[I[k]])delete I[k]}
 if(b.rent&&!RENTOK.includes(b.type))b.rent=0}
 for(const p of S.p)if(p.rel&&typeof p.rel!=='object')p.rel=null;
 S.pets=S.pets||[];for(const h of S.b){if(!h.pets)continue;for(const x of h.pets){const L=PETS[x.t].life;S.pets.push({id:x.id,t:x.t,n:x.n,o:x.o,col:x.col,born:curW()-52*(1+(rnd()*3|0)),life:Math.round((L[0]+rnd()*(L[1]-L[0]))*52)})}delete h.pets}}

// ---------- Zufriedenheit zu Hause: Küche, Haustiere ----------
function homeBonus(p,h){if(!h||DB(h).kind!=='house')return 0;const ai=p.apt||0,kv=(ai?h.kue2:h.kue)||(h.type==='gutshaus'&&!ai?1:0);let s=[0,.05,.1,.16][kv]||0;
 if(h.type==='gutshaus'&&!h.split)s+=.04;const pets=petsOf(h,ai).length;if(p.kid&&typeof CKG!=='undefined'&&CKG.has(p.id))s+=.05*spzSum('kid');s+=Math.min(2,pets)*(p.kid?.08:.05);return s}

// ---------- Besuch zum Abendessen ----------
function dinnerDay(day){S.dinner=(S.dinner||[]).filter(d=>d.day>=day);if(S.dinner.some(d=>d.day===day))return;
 for(const h of S.b){if(DB(h).kind!=='house'||!built(h)||!h.ent)continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai);if(!m.length)continue;const it=(ai?h.items2:h.items)||{};if(!it.tisch)continue;
  const tz=(ai?h.tsz2:h.tsz)||0;if(rnd()>.06+.05*tz)continue;const seats=TSZ[tz][2],host=m.find(p=>!p.kid&&!p.sick);if(!host)continue;
  const fr=(host.friends||[]).map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&q.home&&!(q.home===h.id&&(q.apt||0)===ai)&&!q.sick&&!S.dinner.some(d=>d.day===day&&(d.g.includes(q.id)||d.host===q.id)));
  const fam=S.p.filter(q=>!q.kid&&q.home&&!(q.home===h.id&&(q.apt||0)===ai)&&kin(q,host)&&!q.sick);const pool=fr.length?fr:fam;if(!pool.length)continue;const f=pick(pool);
  let g=hhOf(f).filter(q=>!q.sick);const room=seats-m.length;if(room<1)continue;if(g.length>room)g=[f,...g.filter(q=>q!==f&&!q.kid)].slice(0,room);
  S.dinner.push({day,h:h.id,ai,host:host.id,g:g.map(q=>q.id)})}}}
function dinnerOf(p,g){const D=S.dinner;if(!D||!D.length)return null;const day=Math.floor(g/24);for(const d of D){if(d.day!==day)continue;if(d.g.includes(p.id))return{d,guest:1};if(p.home===d.h&&(p.apt||0)===d.ai)return{d,guest:0}}return null}
function dinnerGuest(p,g){const h=g%24;if(h<16.3||h>=20.2)return null;const x=dinnerOf(p,g);if(!x)return null;const b=byId(x.d.h);if(!b||!b.ent)return null;
 if(x.guest)return h>=18?{key:'v'+b.id,tile:b.ent,hide:true,host:[x.d.host]}:null;if(p.job&&h<17)return null;return{key:'h'+b.id,tile:b.ent,hide:true}}
function dinnerTxt(p,g){const x=dinnerOf(p,g),h=g%24;if(!x||h<16.3||h>=20.2)return null;const d=x.d,host=S.p.find(q=>q.id===d.host),gs=d.g.map(id=>S.p.find(q=>q.id===id)).filter(Boolean);
 if(x.guest)return h>=18?`ist zum Abendessen bei ${host?host.first+' '+host.sur:'Freunden'}`:null;
 const gn=gs.length?(gs[0].sur!==p.sur?'Familie '+gs[0].sur:gs.map(q=>q.first).join(' und ')):'Gäste';
 if(h<18)return p.id===d.host?`kocht für Besuch (${gn} kommt um 18 Uhr)`:p.kid?'wartet auf den Besuch':'deckt den Tisch für den Besuch';return`isst mit ${gn} zu Abend`}

// ---------- Pferde: Rennbahn, Pferderennen, Verleih an Gewerbe ----------
const RENTOK=['holzf','koehler','saege','steinbruch','brauerei','muehle','kraemer','abriss','schreiner','ackerhof'];
const discOn=D=>D.id!=='reit'||S.b.some(b=>b.type==='rennbahn'&&built(b));
const discs=()=>DISC.filter(discOn);
const farmHorses=f=>(f.animals||[]).filter(a=>a.t==='pferd').length;
const horseFarms=()=>S.b.filter(b=>b.type==='hof'&&built(b)&&farmHorses(b));
const horseCount=()=>S.b.reduce((s,b)=>s+farmHorses(b),0);
const rentTotal=()=>S.b.reduce((s,b)=>s+(b.rent||0),0);
const horsesFree=()=>horseFarms().reduce((s,f)=>s+farmHorses(f),0)-rentTotal();
// Welche Höfe geben wie viele Pferde ab? Der Reihe nach, bis alle Mieten verteilt sind.
function rentAlloc(){let need=rentTotal();const m=new Map();for(const f of horseFarms()){const n=Math.min(need,farmHorses(f));if(n>0){m.set(f.id,n);need-=n}}return m}
const rentedFrom=f=>rentAlloc().get(f.id)||0;
const RENTFEE=.8,RENTBOOST=.07;
function rentDay(){let over=rentTotal()-horseFarms().reduce((s,f)=>s+farmHorses(f),0);
 if(over>0)for(const b of S.b){if(over<=0)break;if(b.rent){const k=Math.min(b.rent,over);b.rent-=k;over-=k;news(`${DB(b).n}: ${k===1?'Ein geliehenes Pferd fehlt':k+' geliehene Pferde fehlen'} jetzt, es gibt nicht mehr genug Pferde auf den Höfen.`)}}
 const al=rentAlloc(),tot=rentTotal();if(!tot)return;let fee=0;
 for(const b of S.b){if(!b.rent||!built(b))continue;const f=b.rent*RENTFEE;b.pend=Math.max(0,(b.pend||0)-f);fee+=f}
 for(const[fid,n]of al){const f=byId(fid);if(f)f.pend=(f.pend||0)+fee*n/tot}}
// zusätzlicher Leistungsfaktor: geliehene Pferde, Hochsitze
function extraMul(b){const o={m:1,t:[]};if(b.rent){o.m*=1+RENTBOOST*b.rent;o.t.push(`Pferde vom Hof: +${Math.round(RENTBOOST*b.rent*100)} %`)}
 if(b.type==='jaeger'){const n=Math.min((b.yard||[]).filter(y=>y.t==='hochsitz').length,spz(b,'hs'));if(n){o.m*=1+.06*n;o.t.push(`Hochsitze: +${n*6} %`)}}return o}
function rentHtml(b){if(!RENTOK.includes(b.type))return'';const tot=horseCount(),fr=horsesFree(),n=b.rent||0;
 return`<div class="kasse"><b>Pferde vom Bauernhof: ${n} geliehen</b><p>Ein Zugpferd zieht Fuhrwerk und Lasten: +${Math.round(RENTBOOST*100)} % Leistung je Pferd, höchstens 2. Miete: ${fmtP(RENTFEE)} Punkte pro Pferd und Tag, sie geht in die Kasse des Hofs. Es gibt nur so viele Pferde, wie auf den Höfen stehen: ${tot} im Dorf, ${fr} gerade frei.</p><div class="row" style="margin:0"><button class="btn light" data-rent="-1"${n?'':' disabled'}>Eins zurückgeben</button><button class="btn" data-rent="1"${n>=2||fr<1?' disabled':''}>Pferd leihen</button></div>${!tot?'<p>Noch hat kein Hof ein Pferd. Pferde kaufst du am Bauernhof unter Tiere.</p>':''}</div>`}
function rentCart(b){if(!b.rent||!b.ent||!built(b))return null;const h=gNow()%24,dow=Math.floor(gNow()/24)%7;if(h<7||h>=17.5||!workers(b).some(p=>worksOn(p,dow,CARE)))return null;return{x:b.ent[0]+.5,y:b.ent[1]+.5}}

// Rennbahn: ovale Bahn, Reiterinnen und Reiter drehen beim Training Runden
function drawTrack(c,b,cx,cy,t){const P=isoP(cx,cy),SN=SNO();pf(c,[P(-1.95,-1.45,0),P(1.95,-1.45,0),P(1.95,1.45,0),P(-1.95,1.45,0)],SN?GRASS[0][0]:GRASS[SEA][0],false);
 const ring=(rx,ry,z)=>{const o=[];for(let k=0;k<40;k++){const a=k/40*6.283;o.push(P(Math.cos(a)*rx,Math.sin(a)*ry,z||0))}return o};
 pf(c,ring(1.85,1.35),SN?'#efe6da':'#d9b27a');pf(c,ring(1.05,.6),SN?'#f4f8fd':'#8fbf6a');
 const inner=ring(1.05,.6);c.strokeStyle='#fbfdff';c.lineWidth=LW*1.4;c.beginPath();inner.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.stroke();
 const fp=P(0,-1.1,0);ln(c,fp,[fp[0],fp[1]-26],OUT,LW*2);pf(c,[[fp[0],fp[1]-26],[fp[0]+14*MIRV,fp[1]-22],[fp[0],fp[1]-18]],'#d9473e');
 const posts=k=>{const a=k/28*6.283;return P(Math.cos(a)*1.9,Math.sin(a)*1.4,0)};const back=[],front=[];for(let k=0;k<28;k++){const a=k/28*6.283,f=Math.cos(a)*1.9+Math.sin(a)*1.4;(f<0?back:front).push(k)}
 const fence=ks=>{for(const k of ks){const q=posts(k),r=posts(k+1);ln(c,q,[q[0],q[1]-9],OUT,LW*1.8);ln(c,q,[q[0],q[1]-9],'#fbfdff',LW*.8);if(ks.includes((k+1)%28)){ln(c,[q[0],q[1]-7],[r[0],r[1]-7],'#fbfdff',LW*.9)}}};fence(back);
 if(b){const fe=festActive&&festActive()&&S.fest&&S.fest.id==='wettkampf',here=(b.tr||[]).map(id=>S.p.find(p=>p.id===id)).filter(p=>{const a=p&&A.get(p.id);return a&&a.hide&&a.key==='t'+b.id&&!a.path.length});
  const n=Math.min(4,fe?4:here.length,Math.max(1,horseCount())),cols=['#8a5a36','#5a3a24','#c9a46a','#3a2a22'];const rs=[];
  for(let k=0;k<n;k++){const a=t*(.45+k*.05)+k*1.6,wx=Math.cos(a)*1.45,wy=Math.sin(a)*.97,q=P(wx,wy,0),q2=P(Math.cos(a+.05)*1.45,Math.sin(a+.05)*.97,0),sx=q2[0]-q[0],sy=q2[1]-q[1],dir=sx>0?(sy>0?1:0):(sy>0?2:3);rs.push([wy+wx,q,dir,k])}
  rs.sort((x,y)=>x[0]-y[0]);for(const[,q,dir,k]of rs){horse(c,q[0],q[1],dir,t*1.6,cols[k%4],false);const r=here[k],sd=(dir===0||dir===1?-2:2)*MIRV;el(c,q[0]+sd,q[1]-24,4,5,r?r.look.c:'#b8433a');el(c,q[0]+sd,q[1]-31,3,3,'#f2c9a5');el(c,q[0]+sd,q[1]-33,3.4,1.6,r?r.look.h:'#2b2238')}}
 fence(front)}

// ---------- Jäger: Hochsitze im Wald ----------
function hsOK(b,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';if(Math.hypot(x+.5-(b.x+1),y+.5-(b.y+1))>9)return'Zu weit von der Jägerei (höchstens 9 Felder).';const i=ix(x,y);
 if(OCC[i])return'Hier steht ein Gebäude.';if(ROAD[i])return'Nicht auf den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Mitten im Baum geht nicht, daneben schon.';if(yardAt(i))return'Hier steht schon etwas.';
 let n=0;for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)if(inMap(x+k,y+j)){const v=TREE[ix(x+k,y+j)];if(v&&v!==4)n++}return n>=4?'':'Ein Hochsitz gehört an den Waldrand (mindestens 4 Bäume rundherum).'}
function drawHochsitz(c,x,y,t){const P=isoP(x,y),SN=SNO(),wood='#8a5a36',dk='#6a4126';for(const[a,b2]of[[-.28,-.22],[.28,-.22],[.28,.22],[-.28,.22]]){const q=P(a,b2,0);ln(c,q,[q[0],q[1]-34],OUT,LW*2.4);ln(c,q,[q[0],q[1]-34],wood,LW*1.2)}
 const cr=(a,b2,a2,b3)=>{ln(c,P(a,b2,6),P(a2,b3,30),dk,LW*.9)};cr(-.28,.22,.28,.22);cr(.28,.22,-.28,.22);
 box(c,P,-.32,-.26,.32,.26,32,34,'#a8784e',wood,dk);box(c,P,-.3,-.24,.3,.24,34,46,null,'#9a6a40','#7a4b2e');pf(c,[P(-.38,-.3,46),P(.38,-.3,46),P(.38,.3,50),P(-.38,.3,50)],SN?'#f4f8fd':'#5a4a3a');
 const w=P(0,.24,42);pf(c,[[w[0]-5,w[1]-2],[w[0]+5,w[1]-4],[w[0]+5,w[1]+1],[w[0]-5,w[1]+3]],'#2b2238');
 const l0=P(.1,.55,0),l1=P(.1,.25,32);ln(c,l0,l1,dk,LW*1.2);const l2=P(-.15,.55,0),l3=P(-.15,.25,32);ln(c,l2,l3,dk,LW*1.2);for(let k=1;k<6;k++){const a=lerp(l0,l1,k/6),b2=lerp(l2,l3,k/6);ln(c,a,b2,dk,LW*.8)}}

// ---------- Haustiere: gehören zu einem Menschen, ziehen mit um, werden alt ----------
const PETS={hund:{n:'Hund',p:30,life:[10,15],names:['Bello','Hasso','Rex','Waldi','Struppi','Lumpi','Treff','Senta','Asta','Bruno']},katze:{n:'Katze',p:15,life:[12,18],names:['Minka','Mohrle','Peterle','Mieze','Schnurri','Tiger','Grauchen','Flocke']}};
const DOGJOB=['hof','schaefer','jaeger','holzf','koehler','ackerhof','post','fischer'];
const petPrice=k=>Math.round(PETS[k].p*priceI());
const petOwner=x=>S.p.find(q=>q.id===x.o);
const petHome=x=>{const o=petOwner(x);return o?byId(o.home):null};
const petAge=x=>Math.max(0,Math.floor((curW()-x.born)/52));
function petsOf(h,ai){return(S.pets||[]).filter(x=>{const o=petOwner(x);return o&&o.home===h.id&&(o.apt||0)===ai})}
function petName(k){const used=new Set((S.pets||[]).map(x=>x.n));const f=PETS[k].names.filter(n=>!used.has(n));return pick(f.length?f:PETS[k].names)}
function buyPet(h,ai,k){const m=aptMem(h,ai).filter(p=>!p.kid);if(!m.length)return false;const own=k==='hund'?(m.find(p=>p.job&&DOGJOB.includes((byId(p.job)||{}).type))||m[0]):m[(rnd()*m.length)|0];
 S.pets=S.pets||[];const L=PETS[k].life,pet={id:S.nid++,t:k,n:petName(k),o:own.id,born:curW()-(10+rnd()*40|0),life:Math.round((L[0]+rnd()*(L[1]-L[0]))*52),col:k==='hund'?pick(['#8a5a36','#3a2a22','#c9a46a','#f2ead8']):pick(['#3a3640','#e8a84a','#f2ead8','#8a8494'])};S.pets.push(pet);return pet}
function petWeek(){const W=curW();for(const x of[...(S.pets||[])]){const o=petOwner(x);
  if(!o){S.pets=S.pets.filter(y=>y!==x);continue}
  if(W-x.born>=x.life){S.pets=S.pets.filter(y=>y!==x);PA.delete(x.id);for(const q of hhOf(o))q.sat=clamp(q.sat-4,0,100);news(`${x.n}, ${x.t==='hund'?'der Hund':'die Katze'} von ${pName(o)}, ist mit ${petAge(x)} Jahren gestorben.`)}}}
function petRows(h,ai){const ps=petsOf(h,ai),m=aptMem(h,ai);if(!m.some(p=>!p.kid))return'';let s='';
 for(const x of ps){const o=petOwner(x);s+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${x.t==='hund'?'🐕':'🐈'} ${esc(x.n)}, ${petAge(x)} ${petAge(x)===1?'Jahr':'Jahre'}</b><span>${PETS[x.t].n} · gehört ${o?esc(o.first):'?'} · wird etwa ${Math.round(x.life/52)} Jahre alt</span></div><button class="btn light mini" data-petrem="${x.id}">Verkaufen · +${Math.round(petPrice(x.t)*.5)}</button></div>`}
 if(ps.length<2)s+=`<div class="row sortr"><b>Haustier kaufen:</b>${Object.keys(PETS).map(k=>`<button class="btn light mini" data-pet="${ai},${k}"${S.pets&&S.pts<petPrice(k)?' disabled':''}>${PETS[k].n} · ${petPrice(k)}</button>`).join('')}</div><p class="lt">Haustiere machen alle im Haushalt zufriedener, Kinder besonders. Hunde begleiten ihren Menschen zur Arbeit auf Hof, Schäferei, Jagd, Wald und Post.</p>`;return s}
const petsHtml=petRows;
// Bewegung draußen: folgen dem Besitzer (Hund zur Arbeit) oder streunen ums Haus
const PA=new Map();let PAT=0;
function petTarget(h,x){const g=gNow(),hr=g%24,o=S.p.find(q=>q.id===x.o),a=o&&A.get(o.id);
 if(hr<6.5||hr>=21.5||SNO()&&x.t==='katze'&&hr>=17||x.t==='katze'&&hsh(x.id,Math.floor(g/6))<.35)return{in:1};
 if(x.t==='hund'&&a&&!a.hide){const jb=o.job&&byId(o.job),key=a.key||'',home=key==='h'+h.id||key.startsWith('play')||key.startsWith('y')||key.startsWith('cy');
  const ok=home||key.startsWith('w')&&jb&&DOGJOB.includes(jb.type)||Math.hypot(a.x-(h.x+1),a.y-(h.y+1))<7;if(ok)return{follow:a}}
 if(x.t==='hund'&&a&&a.hide&&o.job&&(a.key||'')==='w'+o.job){const jb=byId(o.job);if(jb&&DOGJOB.includes(jb.type)&&jb.ent)return{at:[jb.ent[0]+.5,jb.ent[1]+.5],r:.7}}
 const sp=homeSpots(h);if(!sp.length)return{in:1};return{spots:sp}}
function petsUpd(t){const dt=clamp(t-PAT,0,.25);PAT=t;for(const x of S.pets||[]){const h=petHome(x);if(!h||!built(h))continue;{let s=PA.get(x.id);const T=petTarget(h,x);
  if(!s){const st=h.ent||[h.x,h.y];s={x:st[0]+.5,y:st[1]+.5,tr:[],g:null,w:0,mv:false,f:1,in:0};PA.set(x.id,s)}
  s.in=T.in?1:0;if(T.in){const e=h.ent;if(e){s.x=e[0]+.5;s.y=e[1]+.5}s.g=null;s.mv=false;continue}
  let gx,gy,sp=x.t==='hund'?2.2:1.4;
  if(T.follow){const a=T.follow;s.tr.push([a.x,a.y]);if(s.tr.length>14)s.tr.shift();const q=s.tr[0];gx=q[0]+.25;gy=q[1]+.2;sp=Math.max(2.4,Math.hypot(gx-s.x,gy-s.y)*1.5);s.g=null}
  else{s.tr=[];const pk=()=>{if(T.at)return[T.at[0]+(rnd()-.5)*T.r*2,T.at[1]+(rnd()-.5)*T.r*2];const q=T.spots[(rnd()*T.spots.length)|0];return[q[0]+(rnd()-.5)*.5,q[1]+(rnd()-.5)*.5]};
   if(!s.g||s.mode!==(T.at?'a':'s')){s.g=pk();s.mode=T.at?'a':'s'}s.pk=pk;gx=s.g[0];gy=s.g[1]}
  const dx=gx-s.x,dy=gy-s.y,d=Math.hypot(dx,dy);if(d>12){s.x=gx;s.y=gy;s.mv=false;continue}
  if(d>.06){const st=Math.min(d,sp*dt),nx=s.x+dx/d*st,ny=s.y+dy/d*st;const X0=Math.floor(s.x),Y0=Math.floor(s.y),X1=Math.floor(nx),Y1=Math.floor(ny);if(fCross(X0,Y0,X1,Y1)){if(T.follow){s.mv=false;continue}s.g=s.pk?s.pk():null;s.mv=false;s.w=1;continue}if(T.follow&&(X0!==X1||Y0!==Y1))gateTouch(X0,Y0,X1,Y1);s.x=nx;s.y=ny;s.mv=true;const sx=(dx-dy)*MIRV;if(Math.abs(sx)>.02)s.f=sx>0?1:-1}else{s.mv=false;if(!T.follow){s.w-=dt;if(s.w<=0){s.w=2+rnd()*6;if(s.pk&&rnd()<.6)s.g=s.pk()}}}}}}
function drawDog(c,x,y,f,mv,t,col,sc){c.save();c.translate(x,y);c.scale(f*(sc||1),sc||1);el(c,0,1,7,2.2,'rgba(50,60,100,.22)',false);const r=mv?Math.sin(t*14):0;
 for(const[lx,o]of[[-4,r],[-2,-r],[3,-r],[5,r]])ln(c,[lx,-5],[lx+o*1.5,0],OUT,1.8);el(c,0,-6.5,6.5,3.4,col);c.beginPath();c.moveTo(-6,-7);c.quadraticCurveTo(-10,-12+(mv?Math.sin(t*20)*2:0),-9,-13);c.strokeStyle=col;c.lineWidth=2;c.stroke();
 el(c,6.5,-10,3.4,3,col);el(c,9.5,-9.4,1.8,1.4,mix(col,'#000000',.3));el(c,5.2,-12.6,1.4,2.2,mix(col,'#000000',.35));el(c,7.4,-10.6,.6,.6,OUT,false);c.restore()}
function drawCat(c,x,y,f,mv,t,col,sc){c.save();c.translate(x,y);c.scale(f*(sc||1),sc||1);el(c,0,1,5.5,1.8,'rgba(50,60,100,.22)',false);const r=mv?Math.sin(t*12):0;
 for(const[lx,o]of[[-3,r],[-1.5,-r],[2,-r],[3.5,r]])ln(c,[lx,-4],[lx+o,0],OUT,1.4);el(c,0,-5,5,2.6,col);c.beginPath();c.moveTo(-4.5,-5.5);c.quadraticCurveTo(-9,-7,-7,-12+Math.sin(t*2)*1.5);c.strokeStyle=col;c.lineWidth=1.8;c.stroke();
 el(c,4.8,-8,2.8,2.5,col);pf(c,[[3.2,-9.6],[3.8,-12.4],[5,-10]],col);pf(c,[[5.2,-10],[6.4,-12.2],[6.8,-9.4]],col);el(c,5.8,-8.3,.5,.5,'#3e7a52',false);c.restore()}
// im Zimmer: Haustiere, die gerade drinnen sind, laufen langsam umher
function petsRoom(c,R,u,b,t,add){const want=RV==='oben'?1:0;for(const x of petsOf(b,want).concat(aptCaps(b).length>1?[]:[])){if(!petTarget(b,x).in)continue;
  const w=wanderPos(x.id*7,t*.6,1.2,RX-1.3,2.2,RY-.7),q=R(w[0],w[1],0);add(w[0]+w[1],()=>{const sc=u/14;if(x.t==='hund')drawDog(c,q[0],q[1],(RMIR?-w[2]:w[2]),w[3],t,x.col,sc);else drawCat(c,q[0],q[1],(RMIR?-w[2]:w[2]),w[3],t,x.col,sc)})}}

// ---------- Tiere bewegen sich (Koppel, Stall) ----------
// Weg von Ziel zu Ziel: 45 % der Zeit laufen, sonst stehen und grasen. Liefert [x, y, Blickrichtung, läuft]
function wanderPos(seed,t,x0,x1,y0,y1){const T=7,o=hsh(seed,1)*T,i=Math.floor((t+o)/T),f=((t+o)/T)-i;const pt=k=>[x0+hsh(seed,k*3+2)*(x1-x0),y0+hsh(seed+5,k*3+1)*(y1-y0)];const a=pt(i),b=pt(i+1);
 let x,y,mv=false;if(f<.45){const e=f/.45,s=e*e*(3-2*e);x=a[0]+(b[0]-a[0])*s;y=a[1]+(b[1]-a[1])*s;mv=true}else{x=b[0];y=b[1]}const sx=(b[0]-a[0])-(b[1]-a[1]);return[x,y,sx>=0?1:-1,mv]}
const animAsleep=()=>{const h=gNow()%24;return h<5.5||h>=21.5};

// ---------- Zeichnen in der Dorfansicht: Hochsitze, Mietpferde, Haustiere, Vorschauen ----------
function plusObs(ob,t,L,n,vis){petsUpd(t);fenceObs(ob,vis);
 for(const b of S.b){const cart=rentCart(b);if(cart&&vis(cart.x,cart.y,30)){const c=W2(cart.x+.4,cart.y+.3);ob.push([cart.x+cart.y,()=>horse(ctx,c[0],c[1],1,0,'#8a5a36',true)])}
}
 for(const x of S.pets||[]){const s=PA.get(x.id);if(!s||s.in||!vis(s.x,s.y,20))continue;const c=W2(s.x,s.y);ob.push([s.x+s.y-1,()=>x.t==='hund'?drawDog(ctx,c[0],c[1],s.f,s.mv,t,x.col):drawCat(ctx,c[0],c[1],s.f,s.mv,t,x.col)])}
 if(mode==='yard'&&YPL&&YPL.t&&YPL.at){const[x,y]=YPL.at,c=W2(x+.5,y+.5);ob.push([x+y,()=>{ctx.save();ctx.globalAlpha=.55+.25*Math.sin(t*4);drawYard(ctx,YPL.t,c[0],c[1],t,0,null);ctx.restore()}])}
 if(mode==='hsitz'&&HSP){const b=byId(HSP.b);if(b){ob.push([-1e9,()=>{for(let y=b.y-9;y<b.y+11;y++)for(let x=b.x-9;x<b.x+11;x++){if(!inMap(x,y)||hsOK(b,x,y))continue;const s=W2(x,y);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(s[0]+HW*MIRV,s[1]+HH);ctx.lineTo(s[0],s[1]+2*HH);ctx.lineTo(s[0]-HW*MIRV,s[1]+HH);ctx.closePath();ctx.fillStyle='rgba(120,220,120,.35)';ctx.fill()}}]);
  if(HSP.at){const[x,y]=HSP.at,c=W2(x+.5,y+.5);ob.push([x+y,()=>{ctx.save();ctx.globalAlpha=.6+.25*Math.sin(t*4);drawHochsitz(ctx,c[0],c[1],t);ctx.restore()}])}}}}
