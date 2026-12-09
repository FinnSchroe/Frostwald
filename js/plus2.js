function wanderPos(seed,t,x0,x1,y0,y1){const T=7,o=hsh(seed,1)*T,i=Math.floor((t+o)/T),f=((t+o)/T)-i;const pt=k=>[x0+hsh(seed,k*3+2)*(x1-x0),y0+hsh(seed+5,k*3+1)*(y1-y0)];const a=pt(i),b=pt(i+1);
 let x,y,mv=false;if(f<.45){const e=f/.45,s=e*e*(3-2*e);x=a[0]+(b[0]-a[0])*s;y=a[1]+(b[1]-a[1])*s;mv=true}else{x=b[0];y=b[1]}const sx=(b[0]-a[0])-(b[1]-a[1]);return[x,y,sx>=0?1:-1,mv]}
const animAsleep=()=>{const h=gNow()%24;return h<5.5||h>=21.5};

// ---------- Zeichnen in der Dorfansicht: Hochsitze, Mietpferde, Haustiere, Vorschauen ----------
function plusObs(ob,t,L,n,vis){petsUpd(t);fenceObs(ob,vis);
 for(const b of S.b){const cart=rentCart(b);if(cart&&vis(cart.x,cart.y,30)){const c=W2(cart.x+.4,cart.y+.3);ob.push([cart.x+cart.y,()=>horse(ctx,c[0],c[1],1,0,'#8a5a36',true)])}
}
 for(const x of S.pets||[]){const s=PA.get(x.id);if(!s||s.in||!vis(s.x,s.y,20))continue;const c=W2(s.x,s.y);ob.push([s.x+s.y-1,()=>x.t==='hund'?drawDog(ctx,c[0],c[1],s.f,s.mv,t,x.col,1,{hop:s.hop,bark:s.bark}):drawCat(ctx,c[0],c[1],s.f,s.mv,t,x.col,1,{hop:s.hop})])}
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
 if(ad.length===1){if(!p.kid){if(kids.some(k=>k.sick)&&ad[0]===p)return homeT;return null}const t=targetOf(ad[0],g);if(!t||t.key===homeT.key||(t.key||'').startsWith('y'))return null;return t.hide?{key:t.key,tile:t.tile,hide:true,host:t.host}:{key:t.key,tile:t.tile,anim:'play',roam:t.roam||null,host:t.host}}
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
 if(h<5){if(hsh(p.id*5+3,d)<.3){const s=.6+hsh(p.id*5+4,d)*3.8;if(h>=s&&h<s+.22)return{a:'klo',t:'stolpert schlaftrunken aufs Klo'}}return null}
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
 if(hm>=19||h<5)return p.kid?{a:'play',t:'spielt auf dem Teppich'}:{a:'sit',t:'sitzt in der Stube'};
 if(p.kid)return{a:'play',t:'spielt zu Hause'};return{a:'stand',t:'ist zu Hause'}}
function roomPlaces(b,hr,it,shown,g){const pos=b[IK()[1]]||{},P=sl=>pos[sl]||DEFPOS[sl],TZ=tszOf(b),SX=[1,1.45,1.9][TZ],tp=P('tisch'),cx=tp[0]+.05,cy=tp[1]+.1,hx=.75*SX,hy=.62;
 const seats=[];if(it.tisch){const n=1+TZ;for(let i=0;i<n;i++){const x=cx-hx+2*hx*(i+.5)/n;seats.push([x,cy-hy-.42,'sit'],[x,cy+hy+.42,'sit'])}seats.push([cx-hx-.45,cy,'sit'],[cx+hx+.45,cy,'sit'])}
 const sofa=[];if(it.sitz){const sp=P('sitz');sofa.push([sp[0]+.45,sp[1]+.45,'sit'],[sp[0]+.45,sp[1]+1.25,'sit'])}for(const k of Object.keys(it))if(k.startsWith('sitz#')){const q=pos[k];if(q)sofa.push([q[0]+.45,q[1]+.55,'sit'])}if(it.ofen){const op=P('ofen');sofa.push([op[0]+1,op[1]+.9,'sit'])}
 const hp=herdHere(b)?P('herd'):null,cook=hp?[[hp[0]+.1,hp[1]+.95,'chat'],[hp[0]+.75,hp[1]+1.1,'chat']]:it.ofen?[[P('ofen')[0]+.9,P('ofen')[1]+.6,'chat']]:[];
 const spl=it.spiel?P('spiel'):null,rug=[...(spl?[[spl[0]+.2,spl[1]-.55,'play'],[spl[0]+.95,spl[1]-.35,'play']]:[]),[tp[0]+.5,tp[1]+1.7,'play'],[tp[0]+1.5,tp[1]+1.55,'play'],[tp[0]+1,tp[1]+2.2,'play'],[tp[0]-.3,tp[1]+2,'play']];
 const stand=[[3.3,1.5,null],[4.5,2.4,null],[1.7,4.6,null],[3.6,4.9,null],[5,4,null],[2.4,1.6,null]];
 const bx=typeof BEDX!=='undefined'&&BEDX<90?Math.max(2.4,BEDX-.55):4.4,L={eat:[...seats],sit:[...sofa,...seats],cook:[...cook],help:[...cook.slice(1),...seats],play:[...rug],care:[...rug.map(r=>[r[0]+.5,r[1]-.2,'chat'])],stand:[...stand],klo:[[1.05,4.75,null],[1.5,5.05,null],[1.9,5.2,null]],tobed:[[bx,1.7,null],[bx,2.6,null],[bx,3.5,null],[bx,4.4,null],[bx-.5,2.1,null],[bx-.5,3,null]]};
 const out=new Map(),used=new Set();const take=(list,fb)=>{for(const s of list){const kk=s[0].toFixed(2)+','+s[1].toFixed(2);if(!used.has(kk)){used.add(kk);return s}}return fb?take(fb):null};
 for(const p of[...shown].sort((x,y)=>x.id-y.id)){const ac=homeAct(p,g).a;const s=take(L[ac]||L.stand,L.stand)||[2.5+out.size*.4,3.5,null];out.set(p.id,s)}
 // Abends Karten am Tisch: mit Besuch öfter, sonst manchmal mit Partner oder Familie
 if(hr>=19&&hr<21.7&&it.tisch){const sk=new Set(seats.map(q=>q[0].toFixed(2)+','+q[1].toFixed(2))),at=shown.filter(p=>!p.kid&&!isTeen(p)&&(()=>{const q=out.get(p.id);return q&&sk.has(q[0].toFixed(2)+','+q[1].toFixed(2))})());
  const guest=shown.some(p=>p.home!==b.id),d=Math.floor((g==null?gNow():g)/24);if(at.length>=2&&hsh(b.id*7+3,d)<(guest?.6:.3))for(const p of at){const q=out.get(p.id);out.set(p.id,[q[0],q[1],'cards'])}}
 return out}
