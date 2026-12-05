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
 if(pop()+1>vMax())return'<p>Leer. Das Dorf ist voll, es kann niemand mehr zuziehen.</p>';
 return`<p>Leer. Wer soll einziehen?${nb?' Es kommen Freunde oder Verwandte der Familie aus der anderen Wohnung.':''}</p><div class="row" style="margin:0"><button class="btn" data-ord="${h.id},${i},single">Single suchen</button>${cap>=3?`<button class="btn" data-ord="${h.id},${i},fam">Familie suchen (${cap>=4?'3 bis 4':'3'} Leute)</button>`:''}</div><p class="lt">${nb?'Für die zweite Wohnung dauert es zwei bis acht Wochen.':'Nach einem Tag bis zwei Wochen meldet sich jemand.'} Manchmal wollen die Leute Hilfe beim Umzug, das kostet dann Punkte.</p>`}
const decIn=b=>b.dec?'':(b.under||0)>0?` · verfällt in ${Math.max(1,DECAY[0]-b.under)} ${DECAY[0]-b.under===1?'Tag':'Tagen'}`:'';
function vacancyHtml(){let h='<p>Leere Wohnungen bleiben leer, bis du jemanden suchst. Gewerbe ohne genug Leute stehen still. Was vier Wochen leer steht, beginnt zu verfallen: Dann kannst du es abreißen oder renovieren.</p><h3>Leere Wohnungen</h3>';let n=0;
 for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved)continue;aptCaps(b).forEach((cap,i)=>{if(aptMem(b,i).length)return;n++;
  h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(DB(b).n)}${aptCaps(b).length>1?(i?' · Wohnung oben':' · Wohnung unten'):''}</b><span>${cap} Plätze${b.dec?' · '+DECN[b.dec]:dwellers(b).length?'':decIn(b)}</span></div><button class="btn light mini" data-goto="${b.id}">Zum Haus</button></div>`+(b.dec&&i>0?'':orderHtml(b,i))})}
 if(!n)h+='<p>Keine. Alle Wohnungen sind bewohnt.</p>';
 const ws=S.b.filter(b=>DB(b).kind==='work'&&built(b)&&workers(b).length<slotsOf(b)).sort((a,c)=>(workers(a).length>=DB(a).min)-(workers(c).length>=DB(c).min));
 h+='<h3>Gewerbe mit freien Stellen</h3>';if(!ws.length)h+='<p>Keine. Überall sind alle Stellen besetzt.</p>';
 for(const b of ws){const n2=workers(b).length,mn=DB(b).min;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto${n2<mn?';background:#ffe9e2':''}"><div><b>${esc(DB(b).n)}</b><span>${n2} von ${slotsOf(b)} Stellen besetzt${b.dec?` · geschlossen, ${DECN[b.dec]}`:n2<mn?` · steht still, braucht mindestens ${mn}${decIn(b)}`:''}</span></div><button class="btn light mini" data-goto="${b.id}">Hinsehen</button></div>`}
 return h}

// ---------- Kinder unter 10 sind nie allein ----------
function kidAwayNow(k,g,home){const h=g%24,dow=Math.floor(g/24)%7;{const W=instWin(k,g);if(W&&h>=W.s&&h<W.e+.35)return true}if(h>=8.5&&h<16.5){const dh=needsCare(k,dow)&&dutyHome(k,dow);if(dh&&dh!==home)return true}return false}
function busyNow(q,g){const h=g%24,dow=Math.floor(g/24)%7;return worksOn(q,dow,CARE)&&h>=7&&h<17.6}
function famOuting(home,ai,g,ad){const h=g%24,day=Math.floor(g/24);if(h<17.6||h>=20.3||!ad.length||hsh(home.id*5+ai,day*7)>.13)return null;if(S.dinner&&S.dinner.some(d=>d.day===day&&d.h===home.id))return null;
 const fr=[...new Set(ad.flatMap(q=>q.friends||[]))].map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&q.home&&q.home!==home.id);if(!fr.length)return null;const f=fr[(hsh(home.id,day)*fr.length)|0],fh=byId(f.home);if(!fh||!fh.ent||!built(fh))return null;return{key:'v'+fh.id,tile:fh.ent,hide:true}}
function famGuard(p,g,home,homeT){if(!home||DB(home).kind!=='house'||isTeen(p))return null;const h=g%24,day=Math.floor(g/24),ai=p.apt||0,m=aptMem(home,ai);
 const kids=m.filter(q=>q.kid&&ageFr(q,g)<10);if(!kids.length)return null;if(p.kid&&(ageFr(p,g)>=10||kidAwayNow(p,g,home)))return null;if(kids.every(k=>kidAwayNow(k,g,home)))return null;
 const ad=m.filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&!busyNow(q,g));if(!ad.length)return null;
 const out=famOuting(home,ai,g,ad);if(out)return out;
 if(ad.length===1){if(!p.kid)return null;const t=targetOf(ad[0],g);if(!t||t.key===homeT.key||(t.key||'').startsWith('y'))return null;return t.hide?{key:t.key,tile:t.tile,hide:true}:{key:t.key,tile:t.tile,anim:'play',roam:t.roam||null}}
 if(p.kid)return null;const kp=ad[(hsh(day*13+Math.floor(h/2),home.id*7+ai)*ad.length)|0];if(p===kp)return adultYard(p,g,home)||homeT;return null}

// ---------- Was machen die Leute zu Hause? Text und Platz im Zimmer passen zusammen ----------
function homeAct(p,g){const h=g%24,a=A.get(p.id),k=a&&a.key||'';const home=byId(p.home);
 if(k.startsWith('v')){const b=byId(+k.slice(1)),dn=dinnerOf(p,g);if(dn&&dn.guest&&h>=18&&h<20.2)return{a:'eat',t:dinnerTxt(p,g)};const host=b&&S.p.find(q=>q.home===b.id&&!q.kid);return{a:p.kid?'play':'sit',t:p.kid?`spielt bei ${host?'Familie '+host.sur:'Freunden'}`:`ist zu Besuch bei ${host?host.first+' '+host.sur:'Freunden'}`}}
 if(h>=21.5||h<6.5)return{a:'sleep',t:'schläft'};
 const dt=dinnerTxt(p,g);if(dt){const dn=dinnerOf(p,g);return{a:h>=18?'eat':dn&&dn.d.host===p.id?'cook':p.kid?'play':'help',t:dt}}
 if(CARE&&CARE.has(p.id))return{a:'care',t:'passt auf die Kinder auf'};
 if(h>=17.5&&h<19)return{a:'eat',t:'isst zu Abend'};
 if(h>=16.5&&h<17.5){if(p.kid)return{a:'play',t:'spielt zu Hause'};const hm=hhOf(p).filter(q=>!q.kid&&A.get(q.id)&&A.get(q.id).key===k).sort((x,y)=>x.id-y.id);return hm[0]===p?{a:'cook',t:'kocht das Abendessen'}:{a:'help',t:'hilft in der Küche'}}
 if(h>=19&&h<21.5)return p.kid?{a:'play',t:'spielt auf dem Teppich'}:{a:'sit',t:'sitzt in der Stube'};
 if(p.kid)return{a:'play',t:'spielt zu Hause'};return{a:'stand',t:'ist zu Hause'}}
function roomPlaces(b,hr,it,shown,g){const pos=b[IK()[1]]||{},P=sl=>pos[sl]||DEFPOS[sl],TZ=tszOf(b),SX=[1,1.45,1.9][TZ],tp=P('tisch'),cx=tp[0]+.05,cy=tp[1]+.1,hx=.75*SX,hy=.62;
 const seats=[];if(it.tisch){const n=1+TZ;for(let i=0;i<n;i++){const x=cx-hx+2*hx*(i+.5)/n;seats.push([x,cy-hy-.42,'sit'],[x,cy+hy+.42,'sit'])}seats.push([cx-hx-.45,cy,'sit'],[cx+hx+.45,cy,'sit'])}
 const sofa=[];if(it.sitz){const sp=P('sitz');sofa.push([sp[0]+.45,sp[1]+.45,'sit'],[sp[0]+.45,sp[1]+1.25,'sit'])}for(const k of Object.keys(it))if(k.startsWith('sitz#')){const q=pos[k];if(q)sofa.push([q[0]+.45,q[1]+.55,'sit'])}if(it.ofen){const op=P('ofen');sofa.push([op[0]+1,op[1]+.9,'sit'])}
 const hp=herdHere(b)?P('herd'):null,cook=hp?[[hp[0]+.1,hp[1]+.95,'chat'],[hp[0]+.75,hp[1]+1.1,'chat']]:it.ofen?[[P('ofen')[0]+.9,P('ofen')[1]+.6,'chat']]:[];
 const rug=[[tp[0]+.5,tp[1]+1.7,'play'],[tp[0]+1.5,tp[1]+1.55,'play'],[tp[0]+1,tp[1]+2.2,'play'],[tp[0]-.3,tp[1]+2,'play']];
 const stand=[[3.3,1.5,null],[4.5,2.4,null],[1.7,4.6,null],[3.6,4.9,null],[5,4,null],[2.4,1.6,null]];
 const L={eat:[...seats],sit:[...sofa,...seats],cook:[...cook],help:[...cook.slice(1),...seats],play:[...rug],care:[...rug.map(r=>[r[0]+.5,r[1]-.2,'chat'])],stand:[...stand]};
 const out=new Map(),used=new Set();const take=(list,fb)=>{for(const s of list){const kk=s[0].toFixed(2)+','+s[1].toFixed(2);if(!used.has(kk)){used.add(kk);return s}}return fb?take(fb):null};
 for(const p of[...shown].sort((x,y)=>x.id-y.id)){const ac=homeAct(p,g).a;const s=take(L[ac]||L.stand,L.stand)||[2.5+out.size*.4,3.5,null];out.set(p.id,s)}return out}

// ---------- Wetter: Regen und Schneesturm treiben die Leute nach drinnen ----------
let BWB=-1,BWV=false;
function badWx(g){const blk=Math.floor(g/3);if(blk===BWB)return BWV;BWB=blk;const w=weather(g);BWV=w.rain>.3||w.storm>.3;return BWV}

// ---------- Gartenzaun: umfasst nur den eigenen Garten, weicht anderen Häusern und ihren Gärten aus ----------
const FENCEP=30;const FCACHE=new Map();
const rectDist=(b,x,y)=>{const d=DB(b),dx=Math.max(b.x-x,0,x-(b.x+d.w-1)),dy=Math.max(b.y-y,0,y-(b.y+d.h-1));return Math.hypot(dx,dy)};
function fenceTiles(h){const k=h.id+':'+S.b.length+':'+netVer+':'+S.b.reduce((s,b)=>s+(b.yard?b.yard.length:0),0);const c=FCACHE.get(h.id);if(c&&c.k===k)return c.v;
 const d=DB(h),R=2,hs=S.b.filter(b=>DB(b).kind==='house'&&b!==h),own=new Set((h.yard||[]).map(y=>ix(y.x,y.y))),set=new Set();
 const inFoot=(x,y)=>x>=h.x&&x<h.x+d.w&&y>=h.y&&y<h.y+d.h;
 const ok=(x,y)=>{if(!inMap(x,y)||inFoot(x,y))return false;const i=ix(x,y);if(own.has(i))return true;if(OCC[i]||ROAD[i]||TT[i]||ELEV[i]||PLZ[i]||TREE[i])return false;const ya=yardAt(i);if(ya&&ya.h!==h)return false;
  const md=rectDist(h,x,y);for(const b of hs){const od=rectDist(b,x,y);if(od<md||od===md&&b.id<h.id)return false;for(const y2 of b.yard||[])if(Math.abs(y2.x-x)+Math.abs(y2.y-y)<=1)return false}return md<=R};
 // vom Haus aus zusammenhängend
 const q=[];for(let x=h.x-1;x<=h.x+d.w;x++)for(let y=h.y-1;y<=h.y+d.h;y++)if(!inFoot(x,y)&&ok(x,y)){const i=ix(x,y);if(!set.has(i)){set.add(i);q.push([x,y])}}
 while(q.length){const[x,y]=q.shift();for(const[a,b2]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b2,i=inMap(nx,ny)?ix(nx,ny):-1;if(i<0||set.has(i)||!ok(nx,ny))continue;set.add(i);q.push([nx,ny])}}
 // Kanten zwischen Garten und draußen; ein Tor zur Straße bleibt offen
 const inR=(x,y)=>inFoot(x,y)||inMap(x,y)&&set.has(ix(x,y)),edges=[];
 for(const i of set){const x=tX(i),y=tY(i);if(!inR(x,y-1))edges.push([x,y,x+1,y]);if(!inR(x,y+1))edges.push([x,y+1,x+1,y+1]);if(!inR(x-1,y))edges.push([x,y,x,y+1]);if(!inR(x+1,y))edges.push([x+1,y,x+1,y+1])}
 let gate=-1;if(h.ent){let bd=1e9;edges.forEach((e,j)=>{const mx=(e[0]+e[2])/2,my=(e[1]+e[3])/2,dd=Math.hypot(mx-(h.ent[0]+.5),my-(h.ent[1]+.5));if(dd<bd){bd=dd;gate=j}})}
 const v={tiles:set,edges:edges.filter((e,j)=>j!==gate)};FCACHE.set(h.id,{k,v});return v}
function fenceObs(ob,vis){for(const h of S.b){const pv=YPL&&YPL.fence&&YPL.h===h.id;if(!(h.fence||pv)||DB(h).kind!=='house'||!built(h))continue;if(!vis(h.x+1,h.y+1,140))continue;const F=fenceTiles(h),SN=SNO();
  for(const e of F.edges){const a=W2(e[0],e[1]),b=W2(e[2],e[3]),key=Math.max(e[0]+e[1],e[2]+e[3])-.6;ob.push([key,()=>{if(pv){ctx.save();ctx.globalAlpha=.65}
   const post=p=>{ln(ctx,p,[p[0],p[1]-11],OUT,LW*2.4);ln(ctx,p,[p[0],p[1]-11],'#f2ead8',LW*1.2);if(SN){ctx.fillStyle='#fbfdff';ctx.fillRect(p[0]-2,p[1]-13,4,2)}};
   post(a);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];post(m);for(const z of[4,8]){ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],OUT,LW*1.8);ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],'#f2ead8',LW*.8)}if(pv)ctx.restore()}])}}}

// ---------- Kindergarten und Schule: so lange wie der Arbeitstag der Eltern, Bringen und Abholen ----------
const workStart=p=>7.3+hsh(p.id,3)*.6,workEnd=p=>17+hsh(p.id,3)*.5;
function instOf(k){if(CKG.has(k.id))return S.b.find(b=>b.type==='kindergarten'&&built(b)&&b.ent);if(CSC.has(k.id))return S.b.find(b=>b.type==='schule'&&built(b)&&b.ent);return null}
function instWin(k,g){const dow=Math.floor(g/24)%7;if(dow>=5||!k.kid||ageFr(k,g)>=10)return null;const inst=instOf(k);if(!inst)return null;const home=byId(k.home);if(!home)return null;
 const ad=aptMem(home,k.apt||0).filter(q=>!q.kid&&!isTeen(q)&&!q.sick);if(!ad.length)return{inst,s:7.8,e:16.5,bring:null,pick:null};
 const wk=ad.filter(q=>worksOn(q,dow,CARE));if(wk.length){const br=[...wk].sort((a,b)=>workStart(a)-workStart(b))[0],pk=[...wk].sort((a,b)=>workEnd(a)-workEnd(b))[0];return{inst,s:workStart(br)-.4,e:workEnd(pk),bring:br,pick:pk}}
 const fr=ad[0];return{inst,s:7.8,e:13,bring:fr,pick:fr}}
// Kind: 0 = unterwegs mit dem Elternteil hin, 1 = drin, 2 = wartet auf Abholung
function kidInst(p,g){const W=instWin(p,g);if(!W)return null;const h=g%24,i=W.inst;
 if(h>=W.s&&h<W.s+.4)return W.bring?{key:'br'+i.id,tile:i.ent,anim:null}:{key:(i.type==='schule'?'s':'kg'+i.id),tile:i.ent,hide:true};
 if(h>=W.s+.4&&h<W.e)return{key:i.type==='schule'?'s':'kg'+i.id,tile:i.ent,hide:true};
 if(h>=W.e&&h<W.e+.35)return W.pick?{key:'ab'+i.id,tile:i.ent,anim:'chat'}:null;return null}
// Elternteil: bringt morgens vor der Arbeit, holt nach der Arbeit ab
function parentInst(p,g){if(p.kid||isTeen(p))return null;const home=byId(p.home);if(!home)return null;const h=g%24;
 for(const k of aptMem(home,p.apt||0)){if(!k.kid)continue;const W=instWin(k,g);if(!W)continue;if(W.bring===p&&h>=W.s&&h<W.s+.4)return{key:'br'+W.inst.id,tile:W.inst.ent,anim:'chat'};if(W.pick===p&&h>=W.e&&h<W.e+.35)return{key:'ab'+W.inst.id,tile:W.inst.ent,anim:'chat'}}return null}
