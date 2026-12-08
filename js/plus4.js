function careGroups(b){return careSplit(b)}
// Pausen im Hof (an Werktagen, nicht bei Regen oder Sturm)
const PLAYW={kindergarten:[[10,11],[14.5,15.5]],schule:[[10,10.35],[12.2,12.7]]};
function inPlay(b,g){const h=g%24,dow=Math.floor(g/24)%7;if(dow>=5||!b||!b.ent||!isCare(b)||badWx(g))return false;{const w=weather(g);if(w.rain>.03||w.storm>.1)return false}return PLAYW[b.type].some(([a,e])=>h>=a&&h<e)}
{const o=kidTarget;kidTarget=function(p,g,home){const r=o(p,g,home);if(r&&r.hide&&(r.key==='s'||String(r.key).startsWith('kg'))){const b=byId(CAREB.get(p.id));if(b&&inPlay(b,g)&&(b.pt||b.ft))return{key:'hp'+b.id,tile:b.ent,anim:'play',roam:hofSpots(b)}}return r}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(r&&r.hide&&(r.key==='s'||String(r.key).startsWith('kg'))&&CAREB.has(p.id)){const b=byId(CAREB.get(p.id));if(b&&inPlay(b,g)&&(b.pt||b.ft))return{key:'hp'+b.id,tile:b.ent,anim:'play',roam:hofSpots(b)}}
 if(r&&r.hide&&typeof r.key==='string'&&r.key[0]==='w'){const b=byId(+r.key.slice(1));if(isCare(b)&&inPlay(b,g)&&(b.pt||b.ft)&&S.p.some(k=>CAREB.get(k.id)===b.id))return{key:'hp'+b.id,tile:b.ent,anim:'chat',roam:hofSpots(b)}}return r}}
// Versetzen: Hof neu suchen, Spielgeräte außerhalb fallen weg
{const o=moveB;moveB=function(b,x,y,rot){o(b,x,y,rot);if(isCare(b)){b.pt=hofCalc(b.type,b.x,b.y,b.rot,b.ent,b.id);b.yard=(b.yard||[]).filter(q=>b.pt.includes(ix(q.x,q.y)));b.fg=null;hofSet(b)}}}
// Alte Spielstände: Hof nachrüsten, überzählige Räume und Stellen zurücknehmen
function careFix(){for(const b of S.b){if(!isCare(b))continue;if((b.cl||0)>CLMAX){let r=0;for(let c=CLMAX+1;c<=b.cl;c++)r+=Math.round((b.type==='schule'?180:120)*c*priceI());S.pts+=r;b.cl=CLMAX;news(`${DB(b).n}: Es gibt jetzt höchstens zwei Gruppenräume. ${r} Punkte für die übrigen Ausbauten kamen zurück.`)}
  const ws=workers(b).sort((a,c)=>a.id-c.id);for(const p of ws.slice(careRooms(b))){p.job=null;news(`${pName(p)} hat im ${DB(b).n} keine eigene Gruppe mehr und sucht eine neue Arbeit.`)}
  if(!b.pt&&b.ent){b.pt=hofCalc(b.type,b.x,b.y,b.rot,b.ent,b.id);hofSet(b)}}}
// Neubau: Hof gleich mit anlegen, so wie in der Vorschau gezeigt
{const o=placeB;placeB=function(type,x,y,rot){const b=o(type,x,y,rot);if(isCare(b)&&b.ent){const g=typeof ghost!=='undefined'?ghost:null;b.pt=g&&g.hof&&g.type===type&&g.x===x&&g.y===y&&!g.mv?[...g.hof]:hofCalc(type,x,y,b.rot,b.ent,b.id);hofSet(b)}return b}}
// Vorschau beim Bauen: Hof muss groß genug sein
function hofGhost(g){if(!g||!isCare(g)||!g.ok||!g.ent){if(g)g.hof=null;return}const self=g.mv?g.mv.id:0;g.hof=hofCalc(g.type,g.x,g.y,g.rot,g.ent,self,new Set(g.path||[]));const N=HOFN[g.type];
 if(g.hof.length>=N){const t=$('mT');if(t&&!t.dataset.hof){t.insertAdjacentHTML('beforeend',` ${tr('Mit eingezäuntem Hof')} (${N} ${tr('Felder')}).`)}}
 if(g.hof.length<N){g.ok=false;showBar(`<b>${DB(g).n}:</b> ${tr('Zu wenig Platz für den Hof')}: ${g.hof.length} von ${N} Feldern frei. Zum Verschieben ziehen.`,null,null)}}
function drawHofGhost(){const g=ghost;if(!g||!g.hof||!g.hof.length)return;const set=new Set(g.hof),N=HOFN[g.type],ok=set.size>=N;
 for(const i of set){const x=tX(i),y=tY(i);pf(ctx,[W2(x,y),W2(x+1,y),W2(x+1,y+1),W2(x,y+1)],ok?'rgba(140,230,110,.5)':'rgba(230,120,90,.45)',false)}
 if(ok){const F=fenceEdges({type:g.type,x:g.x,y:g.y,rot:g.rot,ent:g.ent},set,null);ctx.save();ctx.globalAlpha=.8;for(const e of F.edges){const a=W2(e[0],e[1]),b=W2(e[2],e[3]);ln(ctx,a,[a[0],a[1]-11],OUT,LW*2.4);ln(ctx,a,[a[0],a[1]-11],'#f2ead8',LW*1.1);for(const z of[4,8]){ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],OUT,LW*2);ln(ctx,[a[0],a[1]-z],[b[0],b[1]-z],'#f2ead8',LW*1)}}ctx.restore()}}
// Übersicht im Gebäude
function careHtml(b){careSets(0);const kg=b.type==='kindergarten',per=CAREPER[b.type],rm=careRooms(b),G=careGroups(b),n=S.p.filter(p=>CAREB.get(p.id)===b.id).length,GN=kg?'Gruppe':'Klasse',KR=kg?'Betreuungskraft':'Lehrkraft',HOF=kg?'Spielhof':'Schulhof';
 const wait=S.p.filter(p=>{const a=ageFr(p);return(kg?a<CAREMAX:a>=CAREMAX&&a<18)&&!CKG.has(p.id)&&!CSC.has(p.id)}).length;
 let h=`<div class="kasse"><b>${n} ${n===1?'Kind':'Kinder'} in ${G.length===2?'zwei':'einer'} ${G.length===2?(kg?'Gruppen':'Klassen'):GN}</b><p>Jeder Raum hat eine ${KR} für bis zu ${per} Kinder. Sind es weniger, teilen sie sich gleichmäßig auf die Räume auf.</p>`;
 if(!G.length)h+=`<p style="color:var(--acc)">Noch keine ${KR} angestellt, darum bleiben die Kinder zu Hause.</p>`;
 G.forEach((g,i)=>{h+=`<p><b>${GN} ${i+1}</b> · ${esc(pName(g.t))}${g.sick?(LANG==='en'?' (sick, closed: the parents look after the children)':' (krank, geschlossen: die Eltern passen auf)'):''}: ${g.kids.length} von ${per} Kindern${g.kids.length?(()=>{const a=Math.floor(Math.min(...g.kids.map(k=>ageFr(k)))),e=Math.floor(Math.max(...g.kids.map(k=>ageFr(k))));return a===e?` (${a} Jahre)`:` (${a} bis ${e} Jahre)`})():''}</p>`});
 if(G.length<rm)h+=`<p>${LANG==='en'?`Room ${G.length+1} stays dark: another ${KR==='Lehrkraft'?'teacher':'carer'} is needed to open a ${kg?'second group':'second class'}.`:`Raum ${G.length+1} bleibt dunkel: Für eine zweite ${GN} braucht es eine weitere ${KR}.`}</p>`;
 h+=`<p>${LANG==='en'?'Carers and teachers work Monday to Friday. Their own children come along. If one is sick, the group stays closed and the parents look after the children.':'Betreuungs- und Lehrkräfte arbeiten fest Montag bis Freitag. Eigene Kinder kommen mit. Ist eine Kraft krank, bleibt ihre Gruppe zu, und die Eltern passen auf.'}</p>`;
 if(wait)h+=`<p>${wait} ${wait===1?'Kind wartet':'Kinder warten'} auf einen Platz.</p>`;
 h+=`<p><b>Tagesablauf:</b> ${kg?'Ab 8 Uhr Spielen und Basteln, um 10 Uhr in den Hof, um 12 Uhr Mittagessen aus der eigenen Küche, danach Ruhe, um halb drei wieder raus.':'Unterricht ab 8 Uhr, um 10 Uhr große Pause im Hof, um 12 Uhr Mittagessen aus der eigenen Küche, danach kurz raus. Nachmittags lernen hier Erwachsene einen Beruf.'}</p>`;
 h+=`<p><b>${HOF}:</b> ${hofTiles(b).length} Felder, eingezäunt. Für zwei volle ${kg?'Gruppen':'Klassen'} braucht es mindestens ${HOFN[b.type]}.</p><div class="row" style="margin:0">`;
 h+=rm<2&&!kg?`<button class="btn light" data-clup${S.pts<clCost(b)?' disabled':''}>Zweiter ${kg?'Gruppenraum':'Klassenraum'}: +${per} Plätze, eine Stelle mehr · ${clCost(b)}</button>`:'';
 return h+`<button class="btn light" data-hof>${HOF} einrichten</button></div></div>`}
function hofHtml(b){const kg=b.type==='kindergarten',ys=b.yard||[];let h=`<p>Der ${kg?'Spielhof':'Schulhof'} ist eingezäunt. In den Pausen spielen die Kinder hier, die ${kg?'Betreuungskräfte':'Lehrkräfte'} passen auf. Spielgeräte machen die Pausen schöner.</p>`;
 h+=`<h3>Hofzaun</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${hofTiles(b).length} Felder</b><span>Mindestens ${HOFN[b.type]} Felder, damit zwei volle ${kg?'Gruppen':'Klassen'} Platz haben. Felder und Tore kannst du anpassen.</span></div><button class="btn light" data-fedit>Anpassen</button></div>`;
 if(ys.length){h+='<h3>Im Hof</h3>';ys.forEach((y,i)=>{if(YARD[y.t].hide)return;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${YARD[y.t].n}</b><span>${esc(YARD[y.t].d)}</span></div><button class="btn light" data-yrem="${i}">Abbauen</button></div>`})}
 h+='<h3>Spielgeräte</h3><p class="lt">Wähle etwas aus. Es erscheint als Vorschau im Hof, ein anderes Feld antippen verschiebt es. Bezahlt wird beim Bestätigen.</p>';
 for(const k of['sandkasten','schaukel','wippe','rutsche','kletter','reck','bank']){const y=YARD[k],on=YPL&&YPL.t===k;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto${on?';background:#ffe9a8':''}"><div><b>${y.n}</b><span>${esc(y.d)}</span></div><button class="btn ${on?'':'light'}" data-ybuy="${k}"${S.pts<yPrice(k)&&!on?' disabled':''}>${on?'Gewählt':'Wählen · '+yPrice(k)}</button></div>`}return h}
// ===================== Winter: Schlittschuhlaufen auf Fluss und Weiher =====================
// Die Eisbahn bleibt der Treffpunkt; vereinzelt laufen Leute in der freien Zeit draußen auf dem Eis
let ICEK='',ICEA=[];
function iceAreas(){const k=netVer+':'+S.b.length+':'+GW+':'+GH;if(k===ICEK)return ICEA;ICEK=k;ICEA=[];const seen=new Set(),hs=S.b.filter(b=>DB(b).kind==='house');if(!hs.length)return ICEA;
 const cx=hs.reduce((s,b)=>s+b.x,0)/hs.length,cy=hs.reduce((s,b)=>s+b.y,0)/hs.length;
 for(let y=GY0;y<GY0+GH;y++)for(let x=GX0;x<GX0+GW;x++){const i=ix(x,y);if(!TT[i]||TT[i]===4||TT[i]===2||BRIDGE[i]||seen.has(i)||Math.hypot(x-cx,y-cy)>22)continue;
  let land=null;for(const[a,b]of NB){const nx=x+a,ny=y+b;if(inMap(nx,ny)){const n=ix(nx,ny);if(!TT[n]&&!OCC[n]&&!TREE[n]&&!ELEV[n]){land=[nx,ny];break}}}if(!land)continue;
  const sp=[];for(let j=-2;j<=2;j++)for(let q=-2;q<=2;q++){const X=x+q,Y=y+j;if(inMap(X,Y)){const n=ix(X,Y);if(TT[n]&&TT[n]!==4&&TT[n]!==2&&!BRIDGE[n]){sp.push([X+.5,Y+.5]);seen.add(n)}}}
  if(sp.length>=5)ICEA.push({land,sp,d:Math.hypot(x-cx,y-cy)})}ICEA.sort((a,b)=>a.d-b.d);ICEA=ICEA.slice(0,6);return ICEA}
// Wie viele passen gleichzeitig hinein: Treffpunkte haben Plätze, Besucher kommen und gehen; wer zu früh kommt, wartet kurz vor der Tür
const MEETCAP={spielplatz:10,bootsverleih:8,hafenschenke:16,gasthaus:22,eislauf:20,biergarten:16,tanzsaal:30,rennbahn:14,kirche:40,pfarrhaus:15,hackplatz:10,rodelhang:16,stockbahn:10,liederhalle:26};
const meetCap=b=>b.type==='dorfplatz'?plazaCap():(MEETCAP[b.type]||DB(b).w*DB(b).h*3)*(1+.5*((b.up&&Object.keys(b.up).length)||0)/4);
const qSpots=b=>{const e=b.ent||[b.x,b.y],o=[];for(let k=0;k<8;k++){const a=k/8*6.283+.4,r=.9+(k%3)*.35;o.push([e[0]+.5+Math.cos(a)*r,e[1]+.5+Math.sin(a)*r*.7])}return o};
// Belegungsplan: Zeitfenster in Viertelstunden, je Gast ein Besuch von 1 bis 1¾ Stunden
function slotPlan(ps,cap,t0,t1,dmin,dmax,seed){const B=Math.round((t1-t0)*4),occ=new Array(B).fill(0),wq=new Array(B).fill(0),wcap=Math.max(2,Math.ceil(cap*.2)),plan=new Map();
 ps=ps.slice().sort((a,c)=>hsh(a.id,seed)-hsh(c.id,seed));
 for(const p of ps){const pref=Math.floor(hsh(p.id,seed+11)*(B*.55)),du=Math.round((dmin+hsh(p.id,seed+13)*(dmax-dmin))*4);let got=-1;
  for(let st=pref;st+du<=B;st++){let ok=true;for(let k=st;k<st+du;k++)if(occ[k]>=cap){ok=false;break}if(ok){got=st;break}}if(got<0)continue;for(let k=got;k<got+du;k++)occ[k]++;
  let ws=null;if(got>pref){const w0=Math.max(pref,got-2);let ok=true;for(let k=w0;k<got;k++)if(wq[k]>=wcap){ok=false;break}if(ok){for(let k=w0;k<got;k++)wq[k]++;ws=t0+w0/4}}
  plan.set(p.id,{s:t0+got/4,e:t0+(got+du)/4,ws})}return plan}
let MPL={k:''};
function meetPlan(day,o){const k=day+':'+S.p.length+':'+S.b.length;if(MPL.k===k)return MPL;const want=new Map(),gg=day*24+18.2;
 for(const p of S.p){let r;try{r=o(p,gg)}catch(e){continue}if(r&&typeof r.key==='string'&&/^m\d/.test(r.key)){const id=+r.key.slice(1);if(!want.has(id))want.set(id,[]);want.get(id).push(p)}}
 const plans=new Map();for(const[id,ps]of want){const b=byId(id);if(!b)continue;plans.set(id,slotPlan(ps,Math.max(1,Math.round(meetCap(b))),17.5,23,1,1.75,day*3+7))}MPL={k,plans};return MPL}
// Winter: Eisbahn mit Wechsel am Nachmittag, dazu vereinzelt draußen auf dem Eis (je Stelle höchstens 6)
let SKD={k:''};
function skaters(day,we){const k=day+':'+we+':'+S.p.length+':'+S.b.length;if(SKD.k===k)return SKD;const rink=S.b.filter(b=>b.type==='eislauf'&&built(b)&&b.ent&&staffed(b)),A=iceAreas();
 const pool=S.p.filter(p=>!p.sick&&ageOf(p)>=5&&ageOf(p)<65),rk=new Map(),wild=new Map();const t0=we?13:16.6,t1=we?17:18.6;
 const wr=pool.filter(p=>rink.length&&hsh(p.id*3+1,day)<(we?.22:.1));rink.forEach((m,i)=>{const ps=wr.filter((p,j)=>j%rink.length===i),pl=slotPlan(ps,Math.round(meetCap(m)),t0,t1,.75,1.25,day*5+i);for(const[id,v]of pl)rk.set(id,Object.assign({m},v))});
 const used=new Map();for(const p of pool){if(rk.has(p.id)||!A.length||hsh(p.id*7+5,day)>=(we?.07:.03))continue;const ai=Math.floor(hsh(day,p.fam||1)*A.length);const n=used.get(ai)||0;if(n>=6)continue;used.set(ai,n+1);wild.set(p.id,A[ai])}
 SKD={k,rk,wild,t0,t1};return SKD}
// Feste: Wer auf dem Dorfplatz keinen Platz findet, feiert in der Nähe: im Sommer auf Wegen und in Gärten, sonst drinnen
let FOV={k:''};
function festOverflow(day){const pz=plazaB();const k=day+':'+S.p.length+':'+S.b.length+':'+(pz?(pz.ext||[]).length:0);if(FOV.k===k)return FOV;const cap=plazaCap(),ps=S.p.filter(p=>ageOf(p)>=2).sort((a,c)=>hsh(a.id,day*7+3)-hsh(c.id,day*7+3));
 const on=new Set(ps.slice(0,cap).map(p=>p.id)),out=new Map();const rest=ps.slice(cap);if(!rest.length||!pz){FOV={k,on,out};return FOV}
 const c=[pz.x+1.5,pz.y+1.5],near=ROADS.filter(i=>!PLZ[i]&&Math.hypot(tX(i)+.5-c[0],tY(i)+.5-c[1])<8).sort((a,b2)=>Math.hypot(tX(a)-c[0],tY(a)-c[1])-Math.hypot(tX(b2)-c[0],tY(b2)-c[1])).slice(0,24).map(i=>[tX(i)+.5,tY(i)+.5]);
 const gardens=S.b.filter(h=>DB(h).kind==='house'&&built(h)&&h.ent&&Math.hypot(h.x-c[0],h.y-c[1])<12&&(h.yard||[]).length).slice(0,6);
 const halls=S.b.filter(b=>['gasthaus','tanzsaal','liederhalle','hafenschenke'].includes(b.type)&&built(b)&&b.ent),hcap=halls.map(b=>Math.round(meetCap(b)));
 let gi=0;for(const p of rest){const o={};if(near.length){if(gardens.length&&hsh(p.id,day+5)<.3){const h=gardens[gi++%gardens.length];o.o={key:'fg'+h.id,tile:h.ent,anim:'dance',roam:yardSpots(h,false)}}else{const sp=near[Math.floor(hsh(p.id,day+9)*near.length)];o.o={key:'fr'+Math.floor(sp[0])+'_'+Math.floor(sp[1]),tile:[Math.floor(sp[0]),Math.floor(sp[1])],anim:'dance',roam:near.slice(0,12)}}}
  const j=hcap.findIndex(v=>v>0);if(j>=0){hcap[j]--;o.i={key:'m'+halls[j].id,tile:halls[j].ent,hide:true}}out.set(p.id,o)}
 FOV={k,on,out};return FOV}
// Hausfeste: ab und zu feiert jemand mit Freunden, nach einem Dorffest gibt es Nachfeiern in Wohnungen von Alleinstehenden
const HPDM=new Map();
function houseParties(day){const k=day+':'+S.p.length+':'+S.b.length,c0=HPDM.get(day);if(c0&&c0.k===k)return c0;if(HPDM.size>6)HPDM.clear();let HPD;const dow=day%7,we=dow>=4,fest=!!(S.fest&&Math.floor((S.fest.until-.01)/24)===day),list=[];
 const hosts=S.p.filter(p=>!p.kid&&!isTeen(p)&&ageOf(p)<60&&!p.sick&&byId(p.home)&&byId(p.home).ent&&(p.friends||[]).length>=2);
 for(const p of hosts){const single=aptMem(byId(p.home),p.apt||0).every(q=>q.id===p.id);
  const ch=fest&&single?.12:(we?.02:.006)*(single?2:1);if(hsh(p.id*13+day,77)<ch)list.push({h:p.home,host:p.id,after:!!(fest&&single),guests:new Set([...(p.friends||[]),...((S.p.find(x=>x.id===p.partner)||{}).friends||[])].filter(id=>{const q=S.p.find(x=>x.id===id);return q&&!q.kid&&q.id!==p.partner}).slice(0,10))})}
 HPD={k,list:list.slice(0,4)};HPDM.set(day,HPD);return HPD}
function partyAt(p,g){const h=g%24,day=Math.floor(g/24);const L=[];const add=(d,hh)=>{for(const P of houseParties(d).list){const t0=P.after?21.5:20,t1=P.after?25.5:23.5;if(hh>=t0&&hh<t1&&(P.host===p.id||P.guests.has(p.id)||p.home===P.h&&!p.kid))L.push(P)}};add(day,h);add(day-1,h+24);return L[0]||null}
// Freunde gehen abends oft zusammen aus: wer mag, geht dorthin, wo ein Freund an diesem Abend hingeht
const BUD=new Map();
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const h=g%24;if(h<17.5||p.kid||!p.friends||!p.friends.length||!r||typeof r.key!=='string'||!/^(m\d|h\d)/.test(r.key))return r;const day=Math.floor(g/24);
 let c=BUD.get(p.id);if(!c||c.day!==day){c={day,t:null};if(hsh(p.id*5+day,31)<.4){const f=S.p.find(q=>q.id===p.friends[(hsh(p.id,day+17)*p.friends.length)|0]);if(f&&!f.kid&&!f.sick){let rf=null;try{rf=o(f,day*24+18.2)}catch(e){}if(rf&&typeof rf.key==='string'&&/^m\d/.test(rf.key))c.t=rf}}BUD.set(p.id,c)}
 if(!c.t||c.t.key===r.key||p.sick)return r;const m=byId(+c.t.key.slice(1));if(!m||!built(m))return r;return DB(m).plaza?Object.assign({},c.t,{tile:plazaSpot(m,p.id,1)}):c.t}}
{const o=targetOf;targetOf=function(p,g){let r=o(p,g);const h=g%24,day=Math.floor(g/24),dow=day%7;
 // Dorffest: nur so viele auf den Platz, wie hinpassen
 if(r&&typeof r.key==='string'&&r.key.startsWith('fest')){const F=festOverflow(day);if(!F.on.has(p.id)){const x=F.out.get(p.id)||{},sum=SEA===2&&!badWx(g);if(sum&&x.o)return x.o;if(x.i)return x.i;const home=byId(p.home);if(home)return{key:'h'+home.id,tile:home.ent||[home.x,home.y],hide:true}}return r}
 const freeK=k=>!k||typeof k==='string'&&/^(m\d|play|y\d|h\d|st)/.test(k);
 // Hausfest: manche Gäste stehen draußen, so sieht man es auch von außen
 if(!p.kid&&freeK(r&&r.key)&&!(r&&r.key&&String(r.key).startsWith('h')&&h>=0&&h<7&&!(h<1.7))){const P=partyAt(p,g);if(P){const hb=byId(P.h);if(hb&&hb.ent){const out=SEA!==0&&!badWx(g)&&hsh(p.id,day+21)<.45;return out?{key:'pt'+hb.id,tile:hb.ent,anim:hsh(p.id,3)<.5?'dance':'chat',roam:homeSpots(hb)}:{key:p.home===hb.id?'h'+hb.id:'v'+hb.id,tile:hb.ent,hide:true}}}}
 if(r&&typeof r.key==='string'&&/^m\d/.test(r.key)&&h>=17.5){const id=+r.key.slice(1),pl=meetPlan(day,o).plans.get(id),e=pl&&pl.get(p.id),b=byId(id);
  if(e&&h>=e.s&&h<e.e)return r;if(e&&e.ws!=null&&h>=e.ws&&h<e.s&&b&&b.ent)return{key:'mw'+id,tile:b.ent,anim:'chat',roam:qSpots(b)};const home=byId(p.home);if(home)return{key:'h'+home.id,tile:home.ent||[home.x,home.y],hide:true}}
 if(SEA!==0||p.sick||badWx(g))return r;const a=ageOf(p);if(a<5||a>=65)return r;
 if(!freeK(r&&r.key)||r&&r.skate)return r;const we=dow>=5,K=skaters(day,we);if(h<K.t0||h>=K.t1)return r;
 const sk=K.rk.get(p.id);if(sk){if(h>=sk.s&&h<sk.e)return{key:'m'+sk.m.id,tile:sk.m.ent,skate:sk.m};if(sk.ws!=null&&h>=sk.ws&&h<sk.s)return{key:'mw'+sk.m.id,tile:sk.m.ent,anim:'chat',roam:qSpots(sk.m)}}
 const ar=K.wild.get(p.id);if(ar&&h<K.t0+2.2)return{key:'ice'+ar.land.join('_'),tile:ar.land,anim:'skate',roam:ar.sp};
 return r}}
// Kirche: sonntags mehrere Gottesdienste, wenn eine Messe voll ist; Familien bleiben zusammen, vor der Tür warten nur wenige
let CHP={k:''};const SVC=[[9,10.25],[10.75,12],[17.5,18.75]];
function churchPlan(day,o){const k=day+':'+S.p.length+':'+S.b.length;if(CHP.k===k)return CHP;const c=churchOf(),go=[];if(c)for(const p of S.p){let r=null;try{r=o(p,day*24+10)}catch(e){}if(r)go.push(p)}
 const cap=c?Math.round(meetCap(c)):0,fams=new Map();for(const p of go){const f=p.fam||p.id;if(!fams.has(f))fams.set(f,[]);fams.get(f).push(p)}
 const occ=SVC.map(()=>0),as=new Map(),wq=SVC.map(()=>0),wcap=Math.max(3,Math.ceil(cap*.25));const fl=[...fams.values()].sort((a,b2)=>hsh(a[0].fam||a[0].id,day)-hsh(b2[0].fam||b2[0].id,day));
 for(const f of fl){const si=occ.findIndex((v,i)=>v+f.length<=cap&&(i<2||occ[0]+occ[1]>=cap*1.6));if(si<0)continue;occ[si]+=f.length;for(const p of f){const w=wq[si]<wcap&&hsh(p.id,day+2)<.5;if(w)wq[si]++;as.set(p.id,{si,w})}}
 CHP={k,as,occ,c};return CHP}
{const o=churchGoer;churchGoer=function(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(dow!==6||h>=16.9&&o(p,g))return o(p,g);const day=Math.floor(g/24),P=churchPlan(day,o),a=P.as.get(p.id);if(!a||!P.c)return null;
 const[t0,t1]=SVC[a.si];if(h>=t0&&h<t1)return{key:'k'+P.c.id,tile:P.c.ent,hide:true};if(a.w&&h>=t0-.35&&h<t0)return{key:'kw'+P.c.id,tile:P.c.ent,anim:'chat',roam:qSpots(P.c)};return null}}
