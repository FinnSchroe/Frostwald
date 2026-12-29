// ---------- Gäste kommen und gehen durch die Tür (6.89, Finn) ----------
// Wer in einer Gaststube, einem Zimmer oder als Kundschaft in einem Betrieb zu sehen ist, behält seinen Platz, solange er da ist.
// Neue kommen zur Tür herein und gehen zu ihrem Platz, wer fertig ist, steht auf und geht hinaus. Nur beim Öffnen des Raums sitzen alle schon.
// GSTW: je Gebäude und Raum die Leute, die gerade zu sehen sind. st: ein = auf dem Weg zum Platz, da = am Platz, aus = auf dem Weg hinaus.
const GSTW=new Map(),GORT=new Map(),GSPEED=1.5;
// Wegstation: nur an Tagen, an denen dort jemand arbeitet, von 7 bis 20 Uhr. Fährherberge: solange jemand dort angestellt ist; wer schon ein Zimmer hat, bleibt auch ohne Personal.
function gastOffen(b){if(!b||!built(b)||b.dec)return false;if(b.type==='talherberge')return workers(b).length>0;if(b.type!=='wegstation')return true;
 const g=gNow(),h=g%24,d=Math.floor(g/24)%7;if(h<7||h>=20)return false;const st=careStay(d);return workers(b).some(p=>worksOn(p,d,st))}
const gastSpur=(b,k)=>GSTW.get(b.id+'|'+k);
const gastIn=(b,k,id,t)=>{const Z=gastSpur(b,k);return!!(Z&&Math.abs(t-Z.t)<.5&&Z.m.has(id))};
const gastTuer=()=>RDOORS.length?[Math.max(.35,Math.min(RX-.35,(RDOORS[0][0]+RDOORS[0][2])/2)),Math.max(.35,(RDOORS[0][1]+RDOORS[0][3])/2)]:[.4,RY-.85];
// L = wer gerade da ist: {id,p,von}. o: k = Zusatz zum Raumschlüssel, ord = Reihenfolge der Plätze, busy = schon besetzte Plätze, nach(id) = Punkt beim Hinausgehen,
// pass = Leute, die nur durchlaufen {id,p,von,nach}, still(z) = am Platz nicht zeichnen (liegt im Bett)
function gastWalk(c,R,u,b,t,add,L,seats,o){o=o||{};const key=b.id+'|'+RV+(o.k||'');let Z=GSTW.get(key);const neu=!Z||t<Z.t||t-Z.t>2;
 if(neu){if(GSTW.size>40)GSTW.clear();Z={m:new Map()};GSTW.set(key,Z)}Z.t=t;
 const obs=RFOBS.get(b.id+'|'+RV)||[],tuer=gastTuer(),da=new Set(L.map(e=>e.id)),res=new Set(o.busy||[]),busy=new Set(res);
 const ort=z=>z.st==='da'?z.q:polyAt(z.P,(t-z.t0)*GSPEED),los=(z,von,nach,st)=>{z.P=roomRoute([von[0],von[1]],[nach[0],nach[1]],obs);z.L=polyLen(z.P);z.t0=t;z.st=st};
 for(const z of Z.m.values())if(z.st!=='aus'&&z.s>=0&&!res.has(z.s))busy.add(z.s);
 const frei=()=>(o.ord||seats.map((_,i)=>i)).find(i=>i<seats.length&&!busy.has(i));
 for(const e of L){let z=Z.m.get(e.id);if(z&&z.st!=='aus'&&seats[z.s]&&!res.has(z.s)){z.p=e.p;const q=seats[z.s];if(q[0]!==z.q[0]||q[1]!==z.q[1]){const a=ort(z);z.q=q;los(z,a,q,'ein')}continue}
  const i=frei();if(i==null){if(z&&z.st!=='aus')los(z,ort(z),tuer,'aus');continue}busy.add(i);const a=z?ort(z):null;z=z||{id:e.id};z.p=e.p;z.s=i;z.q=seats[i];Z.m.set(e.id,z);if(neu)z.st='da';else los(z,a||e.von||tuer,z.q,'ein')}
 for(const e of o.pass||[])if(!Z.m.has(e.id)){const z={id:e.id,p:e.p,s:-1};los(z,e.von,e.nach,'aus');Z.m.set(e.id,z)}
 for(const[id,z]of Z.m){if(!da.has(id)&&z.st!=='aus')los(z,ort(z),o.nach&&o.nach(id)||tuer,'aus');
  if(z.st!=='da'&&(t-z.t0)*GSPEED>=z.L){if(z.st==='aus'){Z.m.delete(id);continue}z.st='da'}
  if(z.st==='da'&&o.still&&o.still(z))continue;
  const s=ort(z),mv=z.st!=='da',an=mv?null:z.q[2],q=R(s[0],s[1],0),p=z.p;RHIT.push({p,x:q[0],y:q[1]-u});add(s[0]+s[1]+(mv?0:z.q[3]||0),()=>person(c,p,q[0],q[1],u/13,an,t,mv,t*9,true))}
 return Z}
// Wo hält sich ein Gast mit Zimmer auf (stube, room, bed, out)? Merkt sich den letzten Ort, damit er aus der richtigen Tür kommt
function gastOrt(b,id,wh,t){const k=b.id+'|'+id;let o=GORT.get(k);if(!o||t<o.t||t-o.t>2){if(GORT.size>80)GORT.clear();o={wh,pr:null,pass:0};GORT.set(k,o)}o.t=t;
 if(o.wh!==wh){o.pr=o.wh;o.wh=wh;o.pass=wh!=='stube'&&o.pr!=='stube'&&(wh==='out'||o.pr==='out')?1:0}return o}
const gastZi=wh=>wh==='room'||wh==='bed';
// Gaststube eines Hauses mit Zimmern. G = Gäste {id,p,wh,rv = Zimmer, zt = Zimmertür in der Stube}, X = Durchreisende ohne Zimmer {id,p}
function gastStube(c,R,u,b,t,add,G,X,seats,o){const L=[],pass=[],tuer=gastTuer(),M=new Map();
 for(const e of G){const q=gastOrt(b,e.id,e.wh,t),noch=gastIn(b,e.rv,e.id,t);M.set(e.id,e);
  if(e.wh==='stube'){if(gastZi(q.pr)&&noch)continue;L.push({id:e.id,p:e.p,von:gastZi(q.pr)?e.zt:tuer})}
  else if(q.pass){if(gastZi(q.pr)&&noch)continue;q.pass=0;pass.push({id:e.id,p:e.p,von:gastZi(q.pr)?e.zt:tuer,nach:gastZi(q.pr)?tuer:e.zt})}}
 L.push(...X);return gastWalk(c,R,u,b,t,add,L,seats,Object.assign({pass,nach:id=>{const e=M.get(id);return e&&gastZi(e.wh)?e.zt:tuer}},o))}
// Zimmer: Gast sitzt auf dem Stuhl oder liegt im Bett. Gibt zurück, ob er schon liegt
function gastZimmer(c,R,u,b,t,add,e,tuer,stuhl,bett){const L=[];if(e){const q=gastOrt(b,e.id,e.wh,t);if(gastZi(e.wh)&&!q.pass&&!gastIn(b,'one',e.id,t))L.push({id:e.id,p:e.p,von:tuer})}
 const bed=!!(e&&e.wh==='bed'),Z=gastWalk(c,R,u,b,t,add,L,[bed?bett:stuhl],{nach:()=>tuer,still:()=>bed}),z=e&&Z.m.get(e.id);return!!(bed&&z&&z.st==='da')}
// Anreise zur Fährherberge: Wer eincheckt, kommt auf der Karte die Straße entlang (auf der Insel vom Steg) und sitzt erst dann in der Stube
const GARR=new Map(),gastKey=g=>g.b+'_'+g.bed+'_'+g.out;
const gastUnterwegs=g=>{const v=GARR.get(gastKey(g));if(!v)return false;if(TRAF.includes(v)&&v.gz)return true;GARR.delete(gastKey(g));return false};
function gastTraf(g){const p=talGFig(g),i=S.tal.p;return Object.assign(reiNew('fuss',0),{lv:null,p:Object.assign(p,{first:g.nm,sur:herbSur(g)}),from:g.from,why:hsh(g.out+3,g.bed),org:'w',reg:i<TALC?-1:i-TALC,col:i%TALC,w:0})}
function gastAnreise(g){const b=byId(g.b);if(!TRAF.length||!b||!b.ent)return;const d=reiDoors(S.tal.p).find(q=>q.b===b.id);if(!d)return;const isl=S.tal.p>=TALC,P=reiCoastWay(isl?reiPier(S.tal.p%TALC,true):TRLIST[0][0],d.j);if(!P||P.length<6)return;
 const v=gastTraf(g),j=P[Math.max(0,P.length-45)],q=reiXY(j);v.j=j;v.x=q[0];v.y=q[1];v.gz=1;v.plan=[{t:'w',j:d.j},{t:'gz'}];reiNext(v);if(v.st!=='go')return;v.in=1;v.al=0;TRAF.push(v);GARR.set(gastKey(g),v)}
// Abreise: Wer auscheckt, zieht auf der Karte weiter
function gastAbreise(g){const b=byId(g.b);if(!TRAF.length||!b||!b.ent)return;const d=reiDoors(S.tal.p).find(q=>q.b===b.id);if(!d)return;const v=gastTraf(g),q=reiXY(d.j);v.j=d.j;v.x=q[0];v.y=q[1];v.ex=1;v.al=0;v.plan=[{t:'out',sea:hsh(g.out,g.bed)<.5}];reiNext(v);if(v.st==='go')TRAF.push(v)}
{const o=gastHour;gastHour=function(H){const live=S&&S.tal&&H===Math.floor(gNow())&&!window.NOSAVE,A=live?(S.gast||[]).slice():null;o(H);if(!live)return;try{const N=S.gast||[];for(const g of N)if(!A.includes(g))gastAnreise(g);for(const g of A)if(!N.includes(g)&&byId(g.b))gastAbreise(g)}catch(e){fwErr(e,'gast')}}}
{const o=talGWhere;talGWhere=function(g,hr){return gastUnterwegs(g)?'out':o(g,hr)}}
// Hinweis im Betrieb: heute geschlossen
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&S.tal&&b.type==='wegstation'&&built(b)&&roomTab==='a'&&!gastOffen(b)){const h=gNow()%24,nt=h<7||h>=20,B=$('rB'),tb=B.querySelector('.tabs'),d=document.createElement('div');d.className='card';d.id='gzu';d.style.cssText='padding:8px 12px;margin:8px 0';
  d.innerHTML=`<p style="margin:0">${nt?TLx('Nachts geschlossen. Reisende kehren von 7 bis 20 Uhr ein, wenn an dem Tag jemand arbeitet.','Closed at night. Travellers stop by from 7 am to 8 pm if someone works that day.'):TLx('Heute geschlossen: Es arbeitet niemand, darum kehren auch keine Reisenden ein.','Closed today: nobody is working, so no travellers stop by.')}</p>`;tb?tb.after(d):B.prepend(d)}}catch(e){}return r}}
