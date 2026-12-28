// Aufgaben im Haushalt wechseln täglich reihum, unabhängig vom Geschlecht
const rotPick=(arr,g,salt)=>arr.length?arr[(Math.floor(g/24)+((salt||0)*7))%arr.length]:null;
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
 for(const h of S.b){if(DB(h).kind!=='house'||!built(h)||!h.ent)continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai);if(!m.length)continue;const it=(ai?h.items2:h.items)||{};
  // 5.99: Mit Tisch öfter (größerer Tisch noch öfter), ohne Tisch selten; wer keinen Platz hat, isst im Stehen
  const tz=(ai?h.tsz2:h.tsz)||0;if(rnd()>(it.tisch?.06+.05*tz:.025))continue;const seats=it.tisch?TSZ[tz][2]:0,ads=m.filter(p=>!p.kid&&!isTeen(p)&&!p.sick),host=ads.length?ads[(rnd()*ads.length)|0]:null;if(!host)continue;
  const fr=(host.friends||[]).map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&q.home&&!(q.home===h.id&&(q.apt||0)===ai)&&!q.sick&&!S.dinner.some(d=>d.day===day&&(d.g.includes(q.id)||d.host===q.id)));
  const fam=S.p.filter(q=>!q.kid&&q.home&&!(q.home===h.id&&(q.apt||0)===ai)&&kin(q,host)&&!q.sick);const pool=fr.length?fr:fam;if(!pool.length)continue;
  // Lieber einen Haushalt, der mit an den Tisch passt; sonst nur manchmal, dann stehen ein paar
  const hs=q=>hhOf(q).filter(x=>!x.sick).length,fit=pool.filter(q=>m.length+hs(q)<=seats);if(!fit.length&&rnd()>.4)continue;const f=pick(fit.length?fit:pool);
  let g=hhOf(f).filter(q=>!q.sick);if(m.length+g.length>12)g=[f,...g.filter(q=>q!==f&&!q.kid)].slice(0,Math.max(1,12-m.length));
  S.dinner.push({day,h:h.id,ai,host:host.id,g:g.map(q=>q.id)})}}}
function dinnerOf(p,g){const D=S.dinner;if(!D||!D.length)return null;const day=Math.floor(g/24);for(const d of D){if(d.day!==day)continue;if(d.g.includes(p.id))return{d,guest:1};if(p.home===d.h&&(p.apt||0)===d.ai)return{d,guest:0}}return null}
function dinnerGuest(p,g){const h=g%24;if(h<16.3||h>=20.2)return null;const x=dinnerOf(p,g);if(!x)return null;const b=byId(x.d.h);if(!b||!b.ent)return null;
 if(x.guest)return h>=18?{key:'v'+b.id,tile:b.ent,hide:true,host:[x.d.host]}:null;if(p.job&&h<17)return null;return{key:'h'+b.id,tile:b.ent,hide:true}}
function dinnerTxt(p,g){const x=dinnerOf(p,g),h=g%24;if(!x||h<16.3||h>=20.2)return null;const d=x.d,host=S.p.find(q=>q.id===d.host),gs=d.g.map(id=>S.p.find(q=>q.id===id)).filter(Boolean);
 if(x.guest)return h>=18?(LANG==='en'?`is having dinner at ${host?host.first+' '+host.sur+'\'s':'friends\''}`:`ist zum Abendessen bei ${host?host.first+' '+host.sur:'Freunden'}`):null;
 const gn=gs.length?(gs[0].sur!==p.sur?'Familie '+gs[0].sur:gs.map(q=>q.first).join(' und ')):'Gäste';
 if(h<18)return p.id===d.host?`kocht für Besuch (${gn} kommt um 18 Uhr)`:p.kid?'wartet auf den Besuch':'deckt den Tisch für den Besuch';return LANG==='en'?`is having dinner with ${gn}`:`isst mit ${gn} zu Abend`}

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
function extraMul(b){const o={m:1,t:[]};if(b.rent){o.m*=1+RENTBOOST*b.rent;o.t.push(LANG==='en'?`Horses from the farm: +${Math.round(RENTBOOST*b.rent*100)} %`:`Pferde vom Hof: +${Math.round(RENTBOOST*b.rent*100)} %`)}
 if((b.type==='muehle'||b.type==='papiermuehle')&&typeof millSite==='function'){const d=DB(b);if(millSite(b.type,b.x,b.y,d.w,d.h)==='bach'){o.m*=.85;o.t.push(LANG==='en'?'Only a stream drives the wheel: −15 %':'Nur ein Bach treibt das Rad: −15 %')}}
 if(b.type==='jaeger'){const n=Math.min((b.yard||[]).filter(y=>y.t==='hochsitz').length,spz(b,'hs'));if(n){o.m*=1+.06*n;o.t.push(`Hochsitze: +${n*6} %`)}}return o}
function rentHtml(b){if(!RENTOK.includes(b.type))return'';const tot=horseCount(),fr=horsesFree(),n=b.rent||0;
 return`<div class="kasse">${LANG==='en'?`<b>Horses from the farm: ${n} borrowed</b><p>A draught horse pulls carts and loads: +${Math.round(RENTBOOST*100)} % output per horse, at most 2. Rent: ${fmtP(RENTFEE)} points per horse and day, paid into the farm's till. During the day the horse stands tied up at the entrance or drives goods to customers. Evenings and days off it is back on the farm, so the farm keeps half of its horse bonus. There are only as many horses as stand on the farms: ${tot} in the village, ${fr} free right now.</p>`:`<b>Pferde vom Bauernhof: ${n} geliehen</b><p>Ein Zugpferd zieht Fuhrwerk und Lasten: +${Math.round(RENTBOOST*100)} % Leistung je Pferd, höchstens 2. Miete: ${fmtP(RENTFEE)} Punkte pro Pferd und Tag, sie geht in die Kasse des Hofs. Tagsüber steht das Pferd angebunden am Eingang oder fährt mit zur Kundschaft. Abends und an freien Tagen ist es auf dem Hof, deshalb behält der Hof die Hälfte seines Pferde-Vorteils. Es gibt nur so viele Pferde, wie auf den Höfen stehen: ${tot} im Dorf, ${fr} gerade frei.</p>`}<div class="row" style="margin:0"><button class="btn light" data-rent="-1"${n?'':' disabled'}>Eins zurückgeben</button><button class="btn" data-rent="1"${n>=2||fr<1?' disabled':''}>Pferd leihen</button></div>${!tot?'<p>Noch hat kein Hof ein Pferd. Pferde kaufst du am Bauernhof unter Tiere.</p>':''}</div>`}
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
  for(let k=0;k<n;k++){const a=t*(.45+k*.05)+k*1.6,wx=Math.cos(a)*1.45,wy=Math.sin(a)*.97,q=P(wx,wy,0),q2=P(Math.cos(a+.05)*1.45,Math.sin(a+.05)*.97,0),sx=q2[0]-q[0],sy=q2[1]-q[1],dir=sx*MIRV>0?0:2;rs.push([wy+wx,q,dir,k])}
  rs.sort((x,y)=>x[0]-y[0]);for(const[,q,dir,k]of rs){horse(c,q[0],q[1],dir,t*1.6,cols[k%4],false);const r=here[k],sd=(dir===0?-2:2)*MIRV;el(c,q[0]+sd,q[1]-24,4,5,r?r.look.c:'#b8433a');el(c,q[0]+sd,q[1]-31,3,3,'#f2c9a5');el(c,q[0]+sd,q[1]-33,3.4,1.6,r?r.look.h:'#2b2238')}}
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
 for(const x of ps){const o=petOwner(x);s+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${x.t==='hund'?'🐕':'🐈'} ${esc(x.n)}, ${petAge(x)} ${petAge(x)===1?'Jahr':'Jahre'}</b><span>${PETS[x.t].n} · gehört ${o?esc(o.first):'?'} · wird etwa ${Math.round(x.life/52)} Jahre alt</span><span class="pdo" data-petdo="${x.id}">${typeof petDoing==='function'?esc(petDoing(x)):''}</span></div><button class="btn light mini" data-petrem="${x.id}">Verkaufen · +${Math.round(petPrice(x.t)*.5)}</button></div>`}
 if(ps.length<2)s+=`<div class="row sortr"><b>${LANG==='en'?'Buy a pet:':'Haustier kaufen:'}</b>${Object.keys(PETS).map(k=>`<button class="btn light mini" data-pet="${ai},${k}"${S.pets&&S.pts<petPrice(k)?' disabled':''}>${PETS[k].n} · ${petPrice(k)}</button>`).join('')}</div><p class="lt">Haustiere machen alle im Haushalt zufriedener, Kinder besonders. Hunde begleiten ihren Menschen zur Arbeit auf Hof, Schäferei, Jagd, Wald und Post.</p>`;return s}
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
 if(typeof rentObs==='function')rentObs(ob,t,vis);else for(const b of S.b){const cart=rentCart(b);if(cart&&vis(cart.x,cart.y,30)){const c=W2(cart.x+.4,cart.y+.3);ob.push([cart.x+cart.y,()=>horse(ctx,c[0],c[1],0,0,'#8a5a36',true)])}
}
 for(const x of S.pets||[]){const s=PA.get(x.id);if(!s||s.in||!vis(s.x,s.y,20))continue;const c=W2(s.x,s.y);ob.push([s.x+s.y-1,()=>x.t==='hund'?drawDog(ctx,c[0],c[1],s.f,s.mv,t,x.col,1,{hop:s.hop,bark:s.bark,ph:s.ph}):drawCat(ctx,c[0],c[1],s.f,s.mv,t,x.col,1,{hop:s.hop})])}
 if(mode==='yard'&&YPL&&YPL.t&&YPL.at){const[x,y]=YPL.at,c=W2(x+.5,y+.5);ob.push([x+y,()=>{ctx.save();ctx.globalAlpha=.55+.25*Math.sin(t*4);drawYard(ctx,YPL.t,c[0],c[1],t,0,null);ctx.restore()}])}
 if(mode==='hsitz'&&HSP){const b=byId(HSP.b);if(b){ob.push([-1e9,()=>{for(let y=b.y-9;y<b.y+11;y++)for(let x=b.x-9;x<b.x+11;x++){if(!inMap(x,y)||hsOK(b,x,y))continue;const s=W2(x,y);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(s[0]+HW*MIRV,s[1]+HH);ctx.lineTo(s[0],s[1]+2*HH);ctx.lineTo(s[0]-HW*MIRV,s[1]+HH);ctx.closePath();ctx.fillStyle='rgba(120,220,120,.35)';ctx.fill()}}]);
  if(HSP.at){const[x,y]=HSP.at,c=W2(x+.5,y+.5);ob.push([x+y,()=>{ctx.save();ctx.globalAlpha=.6+.25*Math.sin(t*4);drawHochsitz(ctx,c[0],c[1],t);ctx.restore()}])}}}}
let HSP=null,HDPV=null,YPL=null,ADDSL=null,RREM=null,GBACK='a';

// ---------- Tod, Trauer, Friedhof ----------
const fhOf=()=>S.b.find(b=>b.type==='friedhof'&&built(b));
function mournDeath(p){const W=curW(),hh=hhOf(p);const near=S.p.filter(q=>q!==p&&(q.partner===p.id||hh.includes(q)||kin(q,p)&&(q.fam===p.fam||q.sur===p.sur)));
 for(const q of near){q.mourn={until:W+52,n:p.first,w:W};q.sat=clamp(q.sat-10,0,100)}
 for(const q of S.p)if(q!==p&&!near.includes(q)&&(q.friends||[]).includes(p.id))q.sat=clamp(q.sat-3,0,100);
 for(const x of S.pets||[])if(x.o===p.id){const o=hh.find(q=>q!==p&&!q.kid)||hh.find(q=>q!==p);if(o)x.o=o.id}
 const fh=fhOf();if(fh){S.graves=S.graves||[];S.graves.push({n:pName(p),a:ageOf(p),w:W,f:fh.id});setTimeout(()=>news(`${pName(p)} wurde auf dem Friedhof beerdigt.`),0)}}
function mournEff(p){const m=p.mourn;if(!m)return 0;const W=curW();if(W>=m.until){p.mourn=null;return 0}return-(W-m.w<8?.45:.18)*(fhOf()?.65:1)}
function graveSpots(fh){const o=[];for(let k=0;k<12;k++)o.push([fh.x+.75+(k%4)*.55,fh.y+1.25+Math.floor(k/4)*.55]);return o}
function graveVisit(p,g){if(!p.mourn||p.kid&&ageFr(p,g)<10||badWx(g))return null;const fh=fhOf();if(!fh)return null;const h=g%24,day=Math.floor(g/24),dow=day%7;
 const ok=dow===6&&h>=11.6&&h<12.8&&hsh(p.id,day)<.6||dow<6&&h>=15&&h<16.2&&hsh(p.id*3,day)<.12;if(!ok)return null;const sp=homeSpots(fh);if(!sp.length)return null;const t=sp[0];
 return{key:'gv'+fh.id,tile:[Math.floor(t[0]),Math.floor(t[1])],anim:'chat',roam:graveSpots(fh).slice(0,Math.max(2,Math.min(12,(S.graves||[]).filter(x=>x.f===fh.id).length)))}}
function drawFriedhof(c,b,cx,cy,t){const P=isoP(cx,cy),SN=SNO(),G=SN?'#f4f8fd':GRASS[SEA][0];pf(c,[P(-1.5,-1.5,0),P(1.5,-1.5,0),P(1.5,1.5,0),P(-1.5,1.5,0)],G);
 const wall=(a,b2,a2,b3)=>box(c,P,Math.min(a,a2),Math.min(b2,b3),Math.max(a,a2),Math.max(b2,b3),0,6,SN?'#fbfdff':'#c9c0b0','#b0a898','#9a9282');
 wall(-1.5,-1.5,1.5,-1.38);wall(-1.5,-1.5,-1.38,1.5);
 box(c,P,-1.35,-1.35,-.45,-.55,0,22,'#e6dcc2','#d8ccb0','#c4b698');pf(c,[P(-1.42,-1.42,22),P(-.38,-1.42,22),P(-.38,-.95,32),P(-1.42,-.95,32)],SN?'#f4f8fd':'#8a4a3a');pf(c,[P(-1.42,-.95,32),P(-.38,-.95,32),P(-.38,-.48,22),P(-1.42,-.48,22)],SN?'#e6eef8':'#a05a46');
 const cr=P(-.9,-.95,32);ln(c,cr,[cr[0],cr[1]-12],OUT,LW*1.6);ln(c,[cr[0]-4,cr[1]-8],[cr[0]+4,cr[1]-8],OUT,LW*1.6);const dr=P(-.9,-.55,0);pf(c,[[dr[0]-3,dr[1]],[dr[0]+3,dr[1]-1.5],[dr[0]+3,dr[1]-11],[dr[0]-3,dr[1]-9.5]],'#6a4126');
 for(const[x,y]of[[1.2,-1.2],[-1.2,1.15]]){const q=P(x,y,0);ln(c,q,[q[0],q[1]-6],'#5a3a24',LW*1.6);c.beginPath();c.moveTo(q[0],q[1]-34);c.lineTo(q[0]+7,q[1]-5);c.lineTo(q[0]-7,q[1]-5);c.closePath();c.fillStyle=SN?'#e6eef8':'#2f5a3a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}
 const gs=b?(S.graves||[]).filter(x=>x.f===b.id).slice(-12):[],W=curW();
 gs.forEach((gv,k)=>{const x=-.75+(k%4)*.55,y=-.25+Math.floor(k/4)*.55,q=P(x,y,0);pf(c,[P(x-.18,y-.1,0),P(x+.18,y-.1,0),P(x+.18,y+.3,0),P(x-.18,y+.3,0)],SN?'#eef2f8':'#6a8a4a');
  if(k%3===1){pf(c,[[q[0]-4,q[1]],[q[0]+4,q[1]-1],[q[0]+4,q[1]-11],[q[0],q[1]-14],[q[0]-4,q[1]-10]],'#a8a4b0')}else{ln(c,q,[q[0],q[1]-14],OUT,LW*2.2);ln(c,q,[q[0],q[1]-14],'#7a5a3a',LW*1.2);ln(c,[q[0]-4,q[1]-10],[q[0]+4,q[1]-10],'#7a5a3a',LW*1.4)}
  if(W-gv.w<10&&!SN){const f=P(x,y+.18,0);for(let i=0;i<3;i++)el(c,f[0]-3+i*3,f[1]-1,1.6,1.4,['#d9473e','#f2c94c','#fbfdff'][i],false)}});
 wall(-1.5,1.38,1.5,1.5);wall(1.38,-1.5,1.5,1.5);const gt=P(.2,1.5,0);ln(c,gt,[gt[0],gt[1]-10],'#2b2238',LW*1.4);ln(c,[gt[0]+8,gt[1]-4],[gt[0]+8,gt[1]-14],'#2b2238',LW*1.4)}
function graveHtml(b){const gs=(S.graves||[]).filter(x=>x.f===b.id).slice().reverse(),W=curW();if(!gs.length)return'<p>Noch ist hier niemand beerdigt.</p>';
 return'<h3>Hier ruhen</h3>'+gs.map(x=>`<div class="lt"><b>${esc(x.n)}</b>, ${x.a} Jahre · vor ${Math.max(0,W-x.w)} Wochen</div>`).join('')+'<p class="lt">Angehörige trauern ein Jahr lang. Mit dem Friedhof können sie das Grab besuchen, das drückt weniger auf die Laune.</p>'}

// ---------- Aufträge für leere Wohnungen (UI) ----------
function orderHtml(h,i){if(h.dec)return`<div class="kasse" style="background:#ffe1dc"><b>${DECN[h.dec]==='Ruine'?'Das Haus ist eine Ruine':'Das Haus verfällt'}</b><p>Es stand zu lange leer. Renoviere es (${reopenCost(h)} Punkte) oder reiß es ab. Erst danach kann jemand einziehen.</p><div class="row"><button class="btn" data-reopen="${h.id}">${h.dec===3?'Wieder aufbauen':'Renovieren'} · ${reopenCost(h)}</button></div></div>`;const o=h.ord&&h.ord[i],W=curW(),cap=aptCaps(h)[i],nb=i>0&&aptMem(h,1-i).some(p=>!p.kid);
 if(o&&o.offer)return`<div class="kasse"><b>${o.k==='single'?'Jemand würde kommen':'Eine Familie würde kommen'}</b><p>${o.k==='single'?'Eine alleinstehende Person':'Eine Familie'} zieht ein, wenn das Dorf beim Umzug hilft. Das Angebot gilt noch ${Math.max(1,o.offer.until-W)} ${o.offer.until-W>1?'Wochen':'Woche'}.</p><div class="row" style="margin:0"><button class="btn" data-ordpay="${h.id},${i}"${S.pts<o.offer.price?' disabled':''}>Umzug bezahlen · ${o.offer.price}</button><button class="btn light" data-ordno="${h.id},${i}">Ablehnen</button></div></div>`;
 if(o){const dd=o.at!=null?Math.max(1,Math.ceil((o.at-gNow())/24)):Math.max(1,o.until-W)*7;return`<div class="kasse"><b>Gesucht: ${o.k==='single'?'eine alleinstehende Person':'eine Familie'}</b><p>${nb?'Die Nachbarn fragen Freunde und Verwandte.':'Die Anzeige hängt im Kreisblatt.'} ${dd<=1&&o.at!=null&&o.at-gNow()<24?'Antwort kommt voraussichtlich heute oder morgen.':`Antwort in etwa ${dd<14?dd+(dd===1?' Tag':' Tagen'):Math.round(dd/7)+' Wochen'}.`}</p><div class="row" style="margin:0"><button class="btn light" data-ordstop="${h.id},${i}">Suche beenden</button></div></div>`}
 if(popRes()+1>vMax())return LANG==='en'?'<p>Empty. The village is full, nobody can move in. You can still build and extend houses, for example to give families more room.</p>':'<p>Leer. Das Dorf ist voll, es kann niemand mehr zuziehen. Bauen und Ausbauen geht weiter, zum Beispiel damit Familien mehr Platz haben.</p>';
 return`<p>Leer. Wer soll einziehen?${nb?' Es kommen Freunde oder Verwandte der Familie aus der anderen Wohnung.':''}</p><div class="row" style="margin:0"><button class="btn" data-ord="${h.id},${i},single">Single suchen</button>${cap>=3?`<button class="btn" data-ord="${h.id},${i},fam">Familie suchen (${cap>=4?'3 bis 4':'3'} Leute)</button>`:''}</div><p class="lt">${(S.quick||0)<QUICKN?['In deine ersten beiden selbst gebauten Häuser zieht sofort jemand ein.','Auch ins zweite selbst gebaute Haus zieht sofort jemand ein.','Fürs dritte Haus meldet sich spätestens nach 3 Tagen jemand.','Fürs vierte Haus meldet sich spätestens nach einer Woche jemand.'][S.quick||0]:`${nb?'Für die zweite Wohnung dauert es meist zwei bis acht Wochen.':'Meist meldet sich nach einem Tag bis zwei Wochen jemand.'} ${ordTxt()} Manchmal wollen die Leute Hilfe beim Umzug, das kostet Punkte.`}</p>`}
function ordTxt(){const m=ordMul(),a=Math.round(avgSatV());return m<.95?`Weil das Dorf zufrieden ist (${a} %), geht es schneller.`:m>1.05?`Weil das Dorf eher unzufrieden ist (${a} %), dauert es länger.`:`Die Zufriedenheit im Dorf (${a} %) entscheidet mit, wie schnell es geht.`}
const decIn=b=>b.dec?'':(b.under||0)>0?` · verfällt in ${Math.max(1,DECAY[0]-b.under)} ${DECAY[0]-b.under===1?'Tag':'Tagen'}`:'';
function vacancyHtml(){let h='<p>Leere Wohnungen bleiben leer, bis du jemanden suchst. Gewerbe ohne genug Leute stehen still. Was vier Wochen leer steht, verfällt: Dann abreißen oder renovieren.</p><h3>Leere Wohnungen</h3>';let n=0;
 for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved)continue;aptCaps(b).forEach((cap,i)=>{if(aptMem(b,i).length)return;n++;
  h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(DB(b).n)}${aptCaps(b).length>1?(i?' · Wohnung oben':' · Wohnung unten'):''}</b><span>${cap} Plätze${b.dec?' · '+DECN[b.dec]:dwellers(b).length?'':decIn(b)}</span></div><button class="btn light mini" data-goto="${b.id}">Zum Haus</button></div>`+(b.dec&&i>0?'':orderHtml(b,i))})}
 if(!n)h+='<p>Keine. Alle Wohnungen sind bewohnt.</p>';
 const ws=S.b.filter(b=>(DB(b).kind==='work'||DB(b).staff)&&built(b)&&workers(b).length<slotsOf(b)).sort((a,c)=>(workers(a).length>=(DB(a).min||1))-(workers(c).length>=(DB(c).min||1)));
 h+='<h3>Gewerbe mit freien Stellen</h3>';if(!ws.length)h+='<p>Keine. Überall sind alle Stellen besetzt.</p>';
 for(const b of ws){const n2=workers(b).length,mn=DB(b).min||(DB(b).staff?1:0);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto${n2<mn?';background:#ffe9e2':''}"><div><b>${esc(DB(b).n)}</b><span>${n2} von ${slotsOf(b)} Stellen besetzt${b.dec?` · geschlossen, ${DECN[b.dec]}`:n2<mn?` · steht still, braucht mindestens ${mn}${decIn(b)}`:''}</span></div><button class="btn light mini" data-goto="${b.id}">Hinsehen</button></div>`}
 return h}

// ---------- Kinder bis 6 sind nie allein ----------
function kidAwayNow(k,g,home){const h=g%24,dow=Math.floor(g/24)%7;{const W=instWin(k,g);if(W&&h>=W.s&&h<W.e+.35)return true}{const W=needsCare(k,dow)&&kidGrpWin(k,dow),dh=W&&h>=W[0]&&h<W[1]&&dutyHome(k,dow);if(dh&&dh!==home)return true}return false}
function busyNow(q,g){const h=g%24,dow=Math.floor(g/24)%7;return worksOn(q,dow,CARE)&&h>=7&&h<17.6}
function famOuting(home,ai,g,ad){const h=g%24,day=Math.floor(g/24);if(h<17.6||h>=20.3||!ad.length||hsh(home.id*5+ai,day*7)>.13)return null;if(S.dinner&&S.dinner.some(d=>d.day===day&&d.h===home.id))return null;
 const fr=[...new Set(ad.flatMap(q=>q.friends||[]))].map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&q.home&&q.home!==home.id);if(!fr.length)return null;const f=fr[(hsh(home.id,day)*fr.length)|0],fh=byId(f.home);if(!fh||!fh.ent||!built(fh))return null;return{key:'v'+fh.id,tile:fh.ent,hide:true,host:[f.id]}}
function famGuard(p,g,home,homeT){if(!home||DB(home).kind!=='house'||isTeen(p))return null;const h=g%24,day=Math.floor(g/24),ai=p.apt||0,m=aptMem(home,ai);
 const kids=m.filter(q=>q.kid&&ageFr(q,g)<CAREMAX);if(!kids.length)return null;if(p.kid&&(ageFr(p,g)>=CAREMAX||kidAwayNow(p,g,home)))return null;if(kids.every(k=>kidAwayNow(k,g,home)))return null;
 const ad=m.filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&!busyNow(q,g));if(!ad.length)return null;
 const out=famOuting(home,ai,g,ad);if(out)return out;
 if(ad.length===1){if(!p.kid){if(kids.some(k=>k.sick)&&ad[0]===p)return homeT;return null}const t=targetOf(ad[0],g);if(!t||t.key===homeT.key||/^(y|kl\d)/.test(t.key||''))return null;
  // 6.37 (Finn): Arbeitet der einzige Erwachsene gerade (z. B. abends im Gasthaus), kommen die Kinder mit, arbeiten aber nicht mit: eigener Schlüssel kj…
  {const wk=/^w(\d+)$/.exec(t.key||'');if(wk)return t.hide?{key:'kj'+wk[1],tile:t.tile,hide:true}:{key:'kz'+wk[1],tile:t.tile,anim:'play',roam:t.roam||null}}
  return t.hide?{key:t.key,tile:t.tile,hide:true,host:t.host}:{key:t.key,tile:t.tile,anim:'play',roam:t.roam||null,host:t.host}}
 if(p.kid)return null;const trn=q=>h>=17.3&&h<19.8&&day%7<6&&S.b.some(b=>b.tr&&b.tr.includes(q.id)&&built(b)&&staffed(b)),ad2=ad.some(q=>!trn(q))?ad.filter(q=>!trn(q)):ad,kp=ad2[(hsh(day*13+Math.floor(h/2),home.id*7+ai)*ad2.length)|0];if(p===kp)return adultYard(p,g,home)||homeT;return null}

// ---------- Schlafenszeit: jede Person hat ihre eigene; erst ins Bett gehen, dann schlafen ----------
function bedTime(p,ed){const a=ageFr(p,ed*24+20),j=hsh(p.id*7+1,ed);let b=a<4?19.2+j*.4:a<8?19.6+j*.5:a<12?20.2+j*.6:a<16?21+j*.6:21.4+j*.9;
 const hol=holG(ed*24+12),nx=holG((ed+1)*24+12);if(hol&&hol.id==='xe')b=Math.max(b,a<8?21:22);if(nx&&nx.id==='ny')b=24.5;
 if(!p.kid&&!isTeen(p)&&worksOn(p,ed%7,CARE)){const e=jobHrs(p)[1];if(e>b-.6)b=e+.6}return b}
function upOf(p,md){const dow=md%7;let u=6.2+hsh(p.id*7+2,md)*.6+(dow>=5?.6:0);if(!p.kid&&!isTeen(p)&&worksOn(p,dow,CARE))u=Math.min(u,jobHrs(p)[0]-.5);return u}
function sleepSt(p,g){const h=g%24,d=Math.floor(g/24);if(h<12){const b=bedTime(p,d-1);if(b>24){if(h<b-24.25)return null;if(h<b-24)return'tobed'}return h<upOf(p,d)?'sleep':null}
 const b=bedTime(p,d);if(b>24)return null;return h>=b?'sleep':h>=b-.25?'tobed':null}
// ---------- Aufs Klo: tagsüber ab und zu, nachts manchmal schlaftrunken ----------
function kloAt(p,g){if(ageFr(p,g)<3)return null;const h=g%24,d=Math.floor(g/24);
 if(h<5){if(hsh(p.id*5+3,d)<.3){const s=.6+hsh(p.id*5+4,d)*3.8;if(h>=s&&h<s+.14)return{a:'klo',t:'stolpert schlaftrunken aufs Klo'}}return null}
 const bk=Math.floor((h-6)/3);if(bk<0||h>=23)return null;if(hsh(p.id*11+bk,d)<.4){const s=6+bk*3+.2+hsh(p.id*13+bk,d)*2.5;if(h>=s&&h<s+.18){const hh=byId(p.home)||{},lv=hh.klo||0;if(typeof kloIndoor==='function'&&kloIndoor(hh)&&!kloOf(hh))return{a:'klo',t:'ist auf dem Klo'};return{a:'klo',t:['ist auf dem Plumpsklo','ist auf dem Abort','ist auf dem Torfklosett'][lv]||'ist auf dem Klo'}}}return null}

// ---------- Was machen die Leute zu Hause? Text und Platz im Zimmer passen zusammen ----------
function homeAct(p,g){const h=g%24,a=A.get(p.id),k=a&&a.key||'';const home=byId(p.home);
 if(k.startsWith('v')){const b=byId(+k.slice(1)),dn=dinnerOf(p,g);if(dn&&dn.guest&&h>=18&&h<20.2)return{a:'eat',t:dinnerTxt(p,g)};const hs=(a&&a.goal&&a.goal.host||[]).map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&b&&q.home===b.id),host=hs[0]||b&&S.p.find(q=>q.home===b.id&&!q.kid);if(p.kid&&hs.length===1&&!hs[0].kid&&typeof kidGrpWin==='function'&&kidGrpWin(p,Math.floor(g/24)%7))return{a:'play',t:`ist in der Kindergruppe bei ${hs[0].first}`};return{a:p.kid?'play':'sit',t:p.kid?`spielt bei ${host?(host.kid?host.first:'Familie '+host.sur):'Freunden'}`:`ist zu Besuch bei ${hs.length?hs.map(q=>q.first).join(' und '):host?host.first+' '+host.sur:'Freunden'}`}}
 {const kl=kloAt(p,g);if(kl)return kl}
 if(p.sick)return{a:'sick',t:'liegt krank im Bett'};
 {const ss=sleepSt(p,g);if(ss==='sleep')return{a:'sleep',t:'schläft'};if(ss==='tobed')return{a:'tobed',t:p.kid&&ageFr(p,g)<8?'wird ins Bett gebracht':'geht ins Bett'}}
 {const hol=holG(g),first=()=>{const hm=hhOf(p).filter(q=>!q.kid&&A.get(q.id)&&A.get(q.id).key===k).sort((x,y)=>x.id-y.id);return rotPick(hm,g,p.home)===p};
  if(hol&&hol.id==='xe'){if(h>=13&&h<17.2)return p.kid?{a:'play',t:'wartet aufs Christkind'}:first()?{a:'cook',t:'kocht das Weihnachtsessen'}:{a:'help',t:'hilft beim Weihnachtsessen'};
   if(h>=18.5&&h<19.6)return{a:p.kid?'play':'sit',t:'Bescherung unter dem Weihnachtsbaum'};if(h>=19.6&&h<21.5)return{a:'eat',t:'sitzt beim Festessen'}}
  if(hol&&hol.id==='x1'){if(h>=10&&h<12.5)return p.kid?{a:'play',t:'spielt mit den Geschenken'}:first()?{a:'cook',t:'brät die Weihnachtsgans'}:{a:'help',t:'deckt den Festtisch'};if(h>=12.5&&h<14.5)return{a:'eat',t:'isst Gänsebraten'}}}
 const dt=dinnerTxt(p,g);if(dt){const dn=dinnerOf(p,g);return{a:h>=18?'eat':dn&&dn.d.host===p.id?'cook':p.kid?'play':'help',t:dt}}
 if(CARE&&CARE.has(p.id)){const sk=hhOf(p).filter(q=>q.kid&&q.sick);if(sk.length)return{a:'help',t:`pflegt ${sk.map(q=>q.first).join(' und ')}`};return{a:'care',t:'passt auf die Kinder auf'}}
 const mo=(hsh((p.home||0)*7+(p.apt||0),3)-.5)*.8+(hsh((p.home||0)*13+(p.apt||0),Math.floor(g/24))-.5)*.7,hm=h-mo; // 5.88 (Finn): Essenszeiten je Haushalt leicht verschoben
 if(hm>=17.5&&hm<19)return{a:'eat',t:'isst zu Abend'};
 if(hm>=16.5&&hm<17.5){if(p.kid)return{a:'play',t:'spielt zu Hause'};const hm=hhOf(p).filter(q=>!q.kid&&A.get(q.id)&&A.get(q.id).key===k).sort((x,y)=>x.id-y.id);return rotPick(hm,g,p.home)===p?{a:'cook',t:'kocht das Abendessen'}:{a:'help',t:'hilft in der Küche'}}
 // 6.57 (Finn): Einrichtung wird benutzt: abends Musik, Gebet vor dem Schlafen, im Bücherregal lesen, tagsüber am Schrank
 {const IT=home&&home.id===p.home&&DB(home).kind==='house'?(p.apt===1?home.items2:home.items)||{}:{},day=Math.floor(g/24);if(!p.kid&&!isTeen(p)&&h>=5){const ist=sl=>IT[sl]&&ITEM[IT[sl]]&&ITEM[IT[sl]].s;
  if(hm>=19.1&&hm<20.3&&ist('musik')&&hsh((p.home||0)*5+(p.apt||0),day)<.65){const ms=ist('musik'),ad=hhOf(p).filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&A.get(q.id)&&A.get(q.id).key===k).sort((x,y)=>x.id-y.id),pl=rotPick(ad,g+72,p.home);
   if(pl===p){if(ms==='B'||ms==='M')return hm<19.5?{a:'musicw',t:ms==='B'?'zieht die Spieluhr auf':'legt eine Platte auf'}:{a:'sit',t:ms==='B'?'hört der Spieluhr zu':'hört Grammophon'};return{a:'music',t:{G:'spielt Zither',H:'spielt Klavier',E:'spielt Harfe'}[ms]}}
   if(pl)return{a:'sit',t:'hört Musik in der Stube'}}
  if(hm>=20.4&&hm<20.75&&ist('glaube'))return{a:'pray',t:'betet vor dem Schlafengehen'};
  if(hm>=19&&ist('schrank')==='M'&&hsh(p.id*3+1,day)<.5)return{a:'read',t:'liest ein Buch'};
  if(hm<16.5&&ist('schrank')&&hsh(p.id*11+Math.floor(h),day)<.2){const ss=ist('schrank');return{a:'shelf',t:{G:'räumt den Bauernschrank ein',B:'räumt die Kommode ein',M:'sucht ein Buch aus',H:'staubt die Vitrine ab',E:'schreibt einen Brief am Sekretär'}[ss]}}}}
 if(hm>=19||h<5)return p.kid?{a:'play',t:'spielt auf dem Teppich'}:{a:'sit',t:'sitzt in der Stube'};
 if(p.kid)return{a:'play',t:'spielt zu Hause'};return{a:'stand',t:'ist zu Hause'}}
// 5.99: Plätze genau auf den gezeichneten Stühlen (gleiche Rechnung wie room.js chairs), abwechselnd hinten und vorn, dann die Stirnseiten
function tableChairs(b,it){const pos=b[IK()[1]]||{},tp=pos.tisch||DEFPOS.tisch,dx=tp[0]-ORG.tisch[0],dy=tp[1]-ORG.tisch[1],s3=it.tisch&&ITEM[it.tisch]&&ITEM[it.tisch].s,TZ=tszOf(b),SX=[1,1.45,1.9][TZ];
 const E0=s3==='G'?[2.1,2.3,3.5,3.5]:s3==='H'?[2.15,2.35,3.45,3.45]:!s3?[2.35,2.45,3.35,3.45]:s3==='E'?[2.25,2.55,3.45,3.45]:[2.0,2.4,3.7,3.6],x0=2.85+(E0[0]-2.85)*SX,x1=2.85+(E0[2]-2.85)*SX,y0=E0[1],y1=E0[3],cy=(y0+y1)/2,n=1+TZ;
 const xs=[...Array(n)].map((_,i)=>x0+(x1-x0)*(i+.5)/n),o=[];for(const x of xs)o.push([x+dx,y0-.38+dy,'sit'],[x+dx,y1+.38+dy,'sitb']);o.push([x0-.38+dx,cy+dy,'sit'],[x1+.38+dx,cy+dy,'sitbx']);
 // Wer keinen Stuhl mehr hat, steht mit dem Teller nah am Tisch
 const st=[[x1+1.05,y0+.1],[x0-1.0,y1+.15],[(x0+x1)/2-.35,y1+1.15],[(x0+x1)/2+.45,y1+1.1],[x1+1.0,y1+.5],[x0-1.0,y0-.15],[(x0+x1)/2,y0-1.1],[x1+1.6,cy]].map(q=>[q[0]+dx,q[1]+dy,'chat']).filter(q=>q[0]>.45&&q[1]>.45&&q[0]<(typeof RX!=='undefined'?RX:7)-.4&&q[1]<(typeof RY!=='undefined'?RY:6)-.35);
 return{seats:o,stand:st}}
function roomPlaces(b,hr,it,shown,g){const pos=b[IK()[1]]||{},P=sl=>pos[sl]||DEFPOS[sl],tp=P('tisch');
 const TC=it.tisch?tableChairs(b,it):{seats:[],stand:[]},seats=TC.seats;
 const IS=sl=>it[sl]&&ITEM[it[sl]],RXm=(typeof RX!=='undefined'?RX:7)-.35,RYm=(typeof RY!=='undefined'?RY:6)-.3,cl=(q)=>[Math.max(.45,Math.min(RXm,q[0])),Math.max(.45,Math.min(RYm,q[1])),...q.slice(2)];
 const sofa=[];if(it.sitz){const sp=P('sitz');sofa.push([sp[0]+.45,sp[1]+.45,'sit'],[sp[0]+.45,sp[1]+1.25,'sit'])}for(const k of Object.keys(it))if(k.startsWith('sitz#')){const q=pos[k];if(q)sofa.push([q[0]+.45,q[1]+.55,'sit'])}
 // 6.57: am Ofen nur mit Ofenbank sitzen (vorher saßen sie in der Luft), sonst stehen und Hände wärmen
 if(it.ofen){const op=P('ofen'),O=IS('ofen'),dx=op[0]-ORG.ofen[0],dy=op[1]-ORG.ofen[1];if(O&&O.v===2){if(O.s==='H')sofa.push([1.19+dx,.75+dy,'sit'],[1.19+dx,1.3+dy,'sit']);else sofa.push([.45+dx,1.41+dy,'sit'],[1.0+dx,1.41+dy,'sit'])}else sofa.push([op[0]+1,op[1]+.9,'chat'])}
 const MU=IS('musik'),mp=P('musik'),mdx=mp[0]-ORG.musik[0],mdy=mp[1]-ORG.musik[1],music=MU?[cl(MU.s==='G'?[5.3+mdx,2.6+mdy,'music',MU.v===2?'':'stool']:MU.s==='H'?[6.25+mdx,1.7+mdy,'music',MU.v===2?'':'stool']:MU.s==='E'?[5.9+mdx,2.3+mdy,'music',MU.v===2?'':'stool']:[5.3+mdx,2.45+mdy,'work'])]:[];
 const SR=IS('schrank'),sr=P('schrank'),shelf=SR?[cl([3.85+sr[0]-ORG.schrank[0],1.25+sr[1]-ORG.schrank[1],'work'])]:[];
 const GL=IS('glaube'),pray=[];if(GL){const gp=pos.glaube,ws=!gp?(GL.s==='M'||GL.s==='E'?['B',1.2]:['L',GL.s==='B'?.35:GL.s==='G'?1.2:1.3]):gp[0]===0?['L',gp[1]]:['B',gp[0]];for(const o of[0,.55,-.55]){const a=ws[1]+.5+o;pray.push(cl(ws[0]==='L'?[1.25,a,'pray']:[a,1.25,'pray']))}}
 const hp=herdHere(b)?P('herd'):null,cook=hp?[[hp[0]+.1,hp[1]+.95,'chat'],[hp[0]+.75,hp[1]+1.1,'chat']]:it.ofen?[[P('ofen')[0]+.9,P('ofen')[1]+.6,'chat']]:[];
 const spl=it.spiel?P('spiel'):null,TS=it.spiel&&ITEM[it.spiel]&&ITEM[it.spiel].s,rug=[...(spl?[[spl[0]+.2,spl[1]-.55,'play','toy:'+(TS||'G')],[spl[0]+.95,spl[1]-.35,'play','toy:'+(TS||'G')]]:[]),[tp[0]+.5,tp[1]+1.7,'play'],[tp[0]+1.5,tp[1]+1.55,'play'],[tp[0]+1,tp[1]+2.2,'play'],[tp[0]-.3,tp[1]+2,'play']];
 const stand=[[3.3,1.5,null],[4.5,2.4,null],[1.7,4.6,null],[3.6,4.9,null],[5,4,null],[2.4,1.6,null]];
 const bx=typeof BEDX!=='undefined'&&BEDX<90?Math.max(2.4,BEDX-.55):4.4,L={music,musicw:music.map(q=>[q[0],q[1],'work']),read:[...sofa.filter(q=>q[2]==='sit'),...seats].map(q=>[q[0],q[1],'read']),pray,shelf,eat:[...seats,...TC.stand],sit:[...sofa,...seats],cook:[...cook],help:[...cook.slice(1),...seats],play:[...rug],care:[...rug.map(r=>[r[0]+.5,r[1]-.2,'chat'])],stand:[...stand],klo:[[1.05,4.75,null],[1.5,5.05,null],[1.9,5.2,null]],tobed:[[bx,1.7,null],[bx,2.6,null],[bx,3.5,null],[bx,4.4,null],[bx-.5,2.1,null],[bx-.5,3,null]]};
 const out=new Map(),used=new Set();const take=(list,fb)=>{for(const s of list){const kk=s[0].toFixed(2)+','+s[1].toFixed(2);if(!used.has(kk)){used.add(kk);return s}}return fb?take(fb):null};
 // Erst die Erwachsenen (Gäste zuerst), dann Jugendliche, dann Kinder: Wer keinen Stuhl bekommt, steht
 const rk=p=>(p.kid?(isTeen(p)?2:3):0)+(p.home===b.id?.5:0);for(const p of[...shown].sort((x,y)=>rk(x)-rk(y)||x.id-y.id)){const ac=homeAct(p,g).a;const s=take(L[ac]||L.stand,L.stand)||[2.5+out.size*.4,3.5,null];out.set(p.id,s)}
 // Abends Karten am Tisch: mit Besuch öfter, sonst manchmal mit Partner oder Familie
 if(hr>=19&&hr<21.7&&it.tisch){const sk=new Set(seats.map(q=>q[0].toFixed(2)+','+q[1].toFixed(2))),at=shown.filter(p=>!p.kid&&!isTeen(p)&&(()=>{const q=out.get(p.id);return q&&sk.has(q[0].toFixed(2)+','+q[1].toFixed(2))})());
  const guest=shown.some(p=>p.home!==b.id),d=Math.floor((g==null?gNow():g)/24);if(at.length>=2&&hsh(b.id*7+3,d)<(guest?.6:.3))for(const p of at){const q=out.get(p.id);out.set(p.id,[q[0],q[1],q[2]==='sitb'?'cardsb':q[2]==='sitbx'?'cardsbx':'cards'])}}
 return out}

// ---------- Wetter: Regen und Schneesturm treiben die Leute nach drinnen ----------
let BWB=-1,BWV=false;
function badWx(g){const blk=Math.floor(g/3);if(blk===BWB)return BWV;BWB=blk;const w=weather(g);BWV=w.rain>.3||w.storm>.3;return BWV}

// ---------- Gartenzaun: umfasst nur den eigenen Garten, weicht anderen Häusern und ihren Gärten aus ----------
const FENCEP=30;const FCACHE=new Map();
const rectDist=(b,x,y)=>{const d=DB(b),dx=Math.max(b.x-x,0,x-(b.x+d.w-1)),dy=Math.max(b.y-y,0,y-(b.y+d.h-1));return Math.hypot(dx,dy)};
function fenceTiles(h){const pv=typeof YPL!=='undefined'&&YPL&&YPL.fence&&YPL.h===h.id,ft=pv&&YPL.ft||h.ft,fg=pv?YPL.fg:h.fg;
 const set=ft?null:autoFenceSet(h),k=(ft?'c'+ft.join(','):'a'+[...set].join(','))+'|'+(fg||[]).join(';')+':'+netVer+':'+S.b.length+(h.ent||'');const c=FCACHE.get('c'+h.id);if(c&&c.k===k)return c.v;
 const dd=DB(h),inF=(x,y)=>x>=h.x&&x<h.x+dd.w&&y>=h.y&&y<h.y+dd.h,byDoor=i=>{if(!h.ent||DB(h).kind!=='house')return false;const x=tX(i),y=tY(i);return Math.abs(x-h.ent[0])+Math.abs(y-h.ent[1])===1&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>inF(x+a,y+b))};
 const base=set||new Set(ft.filter(i=>!OCC[i]&&!ROAD[i]&&!PLZ[i]&&!TT[i]&&!ELEV[i])),cut=new Set([...base].filter(i=>!byDoor(i)));
 const v=fenceEdges(h,fenceMain(h,cut.size?cut:base),fg);FCACHE.set('c'+h.id,{k,v});return v}
// Ein Garten pro Haus: nur das größte zusammenhängende, begehbare Stück bekommt einen Zaun
function fenceMain(h,set){if(set.size<2)return set;const seen=new Set(),comps=[];
 for(const i of set){if(seen.has(i))continue;const c=[i],q=[i];seen.add(i);while(q.length){const j=q.pop(),x=tX(j),y=tY(j);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(set.has(n)&&!seen.has(n)){seen.add(n);c.push(n);q.push(n)}}}comps.push(c)}
 if(comps.length<2)return set;const t=h.ent||[h.x,h.y],dist=c=>Math.min(...c.map(i=>Math.abs(tX(i)-t[0])+Math.abs(tY(i)-t[1])));
 comps.sort((a,b)=>b.length-a.length||dist(a)-dist(b));return new Set(comps[0])}
const ekey=e=>e.join(',');
function fenceEdges(h,set,fg){const d=DB(h),inFoot=(x,y)=>x>=h.x&&x<h.x+d.w&&y>=h.y&&y<h.y+d.h;
 const inR=(x,y)=>inFoot(x,y)||inMap(x,y)&&set.has(ix(x,y)),edges=[];
 for(const i of set){const x=tX(i),y=tY(i);if(!inR(x,y-1))edges.push([x,y,x+1,y]);if(!inR(x,y+1))edges.push([x,y+1,x+1,y+1]);if(!inR(x-1,y))edges.push([x,y,x,y+1]);if(!inR(x+1,y))edges.push([x+1,y,x+1,y+1])}
 const ks=new Set(edges.map(ekey));let gk=new Set((fg||[]).filter(k=>ks.has(k)));
 if(!gk.size&&edges.length){let g=0,bd=1e9;const t=h.ent||[h.x+d.w/2,h.y+d.h];edges.forEach((e,j)=>{const mx=(e[0]+e[2])/2,my=(e[1]+e[3])/2,dd=Math.hypot(mx-(t[0]+.5),my-(t[1]+.5));if(dd<bd){bd=dd;g=j}});gk=new Set([ekey(edges[g])])}
 const gates=edges.filter(e=>gk.has(ekey(e)));
 // Zaunenden am Haus bis an die Hauswand führen (das Haus steht etwas eingerückt auf seinen Feldern)
 const deg=new Map(),dk=(x,y)=>x+','+y;for(const e of edges){deg.set(dk(e[0],e[1]),(deg.get(dk(e[0],e[1]))||0)+1);deg.set(dk(e[2],e[3]),(deg.get(dk(e[2],e[3]))||0)+1)}
 const stubs=[],I=.3;for(const[k,n]of deg){if(n%2===0)continue;const[x,y]=k.split(',').map(Number);if(x<h.x||x>h.x+d.w||y<h.y||y>h.y+d.h)continue;if(x>h.x&&x<h.x+d.w&&y>h.y&&y<h.y+d.h)continue;
  stubs.push([x,y,clamp(x,h.x+I,h.x+d.w-I),clamp(y,h.y+I,h.y+d.h-I)])}
 return{tiles:set,edges:edges.filter(e=>!gk.has(ekey(e))),gates,gate:gates[0]||null,stubs}}
