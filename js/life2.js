const fighting=p=>(S.fights||[]).some(f=>f.a===p.id||f.b===p.id);
function fights(){S.fights=S.fights||[];const W=curW();
 for(const f of[...S.fights]){const a=S.p.find(p=>p.id===f.a),b=S.p.find(p=>p.id===f.b);if(!a||!b||W>=f.until){S.fights=S.fights.filter(x=>x!==f);if(a&&b){a.sat=clamp(a.sat+3,0,100);b.sat=clamp(b.sat+3,0,100);news(`${a.first} und ${b.first} haben sich wieder vertragen.`)}continue}
  a.sat=clamp(a.sat-.3*f.str,0,100);b.sat=clamp(b.sat-.3*f.str,0,100)}
 if(rnd()>pop()*.00045)return;const ad=S.p.filter(p=>!p.kid&&ageOf(p)>=16&&!fighting(p));if(ad.length<2)return;
 const r=rnd();let ctx,a,b,job=null;
 if(r<.35){const bs=S.b.filter(x=>workers(x).filter(p=>!fighting(p)).length>=2);if(bs.length){const x=pick(bs),ws=workers(x).filter(p=>!fighting(p));a=pick(ws);b=pick(ws.filter(p=>p!==a));ctx='kollegen';job=x.id}}
 else if(r<.6){a=pick(ad);const ha=byId(a.home);if(ha){const nb=ad.filter(q=>q!==a&&!(q.home===a.home&&(q.apt||0)===(a.apt||0))&&byId(q.home)&&Math.abs(byId(q.home).x-ha.x)+Math.abs(byId(q.home).y-ha.y)<=6);if(nb.length){b=pick(nb);ctx='nachbarn'}}}
 else if(r<.8){a=pick(ad);const fm=hhOf(a).filter(q=>q!==a&&!q.kid&&!fighting(q));if(fm.length){b=pick(fm);ctx='familie'}}
 else{a=pick(ad);const fr=a.friends.map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&!fighting(q));if(fr.length){b=pick(fr);ctx='freunde'}}
 if(!ctx||!a||!b)return;const r2=rnd(),str=r2<.7?1:r2<.95?2:3,why=pick(FIGHT[ctx].w);
 S.fights.push({a:a.id,b:b.id,str,ctx,why,job,until:W+[0,1+(rnd()*2|0),2+(rnd()*3|0),4+(rnd()*3|0)][str]});
 const hit=[0,5,10,18][str];a.sat=clamp(a.sat-hit,0,100);b.sat=clamp(b.sat-hit,0,100);let net='';
 if(str===3){const side=p=>[...hhOf(p),...p.friends.map(id=>S.p.find(q=>q.id===id))].filter(q=>q&&q!==a&&q!==b);const inv=[...new Set([...side(a),...side(b)])];for(const q of inv)q.sat=clamp(q.sat-4,0,100);
  if(a.friends.includes(b.id)){a.friends=a.friends.filter(id=>id!==b.id);b.friends=b.friends.filter(id=>id!==a.id)}net=` Familie und Freunde haben Partei ergriffen, das halbe Dorf redet mit.`}
 const lvl=['','Kleiner Streit','Heftiger Streit','Großer Krach'][str];news(`${lvl}: ${a.first} und ${b.first} streiten über ${why}.${net}`);
 press(`${FIGHT[ctx].h}${str===3?' erschüttert das Dorf':''}`,`${pName(a)} und ${pName(b)} liegen sich in den Haaren. Der Grund: ${why}.${net} Man hofft auf baldige Versöhnung.`)}
const fightMul=b=>{let m=1;for(const f of S.fights||[])if(f.ctx==='kollegen'&&f.job===b.id)m*=1-.06*f.str;return m};

// Platzangebot macht Familien zufriedener
function spaceBonus(p){const h=byId(p.home);if(!h)return 0;const cap=aptCaps(h)[p.apt||0]||DB(h).cap,n=aptMem(h,p.apt||0).length||1,r=cap/n;return r>=2?.4:r>=1.5?.25:r>=1.2?.1:0}

// Zeitweise Attraktionen auf dem Dorfplatz
const TEMPEV=[{id:'eisbahn',n:'Eisbahn auf dem Dorfplatz',s:[0],p:60,h:3,an:'dance',d:'Der Platz wird geflutet und friert zu. Zwei Wochen Schlittschuhlaufen bei Laternenlicht.'},
 {id:'zirkus',n:'Wanderzirkus',s:[1,2],p:80,h:4,an:'chat',d:'Ein bunter Zirkus schlägt sein Zelt auf: Gaukler, Pferde und ein Tanzbär.'},
 {id:'kegeln',n:'Kegelbahn im Freien',s:[1,2,3],p:40,h:3,an:'play',d:'Eine Holzbahn mit Kegeln am Rand des Platzes. Für Jung und Alt.'},
 {id:'kasperle',n:'Kasperletheater',s:[0,1,2,3],p:30,h:2,an:'chat',d:'Ein reisender Puppenspieler bringt die Kinder zum Lachen.'}];
const tempPrice=e=>Math.round(e.p+e.h*pop());
const tempActive=()=>S.temp&&gNow()<S.temp.until?TEMPEV.find(e=>e.id===S.temp.id):null;
function startTemp(id){const e=TEMPEV.find(x=>x.id===id);if(!e||!plazaB()||tempActive()||!e.s.includes(SEA)||S.pts<tempPrice(e))return false;S.pts-=tempPrice(e);S.temp={id,until:gNow()+336};news(`${e.n} für zwei Wochen.`);press(e.n,e.d);toast(`${e.n} öffnet!`);return true}
function tempDay(){const e=tempActive();if(!e)return;for(const p of S.p)p.sat=clamp(p.sat+.5,0,100);for(let k=0;k<2;k++)tryFriend(.4,'auf dem Dorfplatz')}

// Was macht jemand gerade?
function doingOf(p){const a=A.get(p.id),g=gNow(),h=g%24;if(!a)return'';const k=a.key||'';if(k.startsWith('br')||k.startsWith('ab')){const b=byId(+k.slice(2)),kg=b&&b.type==='kindergarten',br=k.startsWith('br');return p.kid?(br?(kg?'wird in den Kindergarten gebracht':'wird zur Schule gebracht'):'wird abgeholt'):(br?(kg?'bringt die Kinder in den Kindergarten':'bringt die Kinder zur Schule'):(kg?'holt die Kinder vom Kindergarten ab':'holt die Kinder von der Schule ab'))}if(k.startsWith('gv'))return a.path&&a.path.length>1?'geht zum Friedhof':`besucht das Grab von ${p.mourn?p.mourn.n:'Angehörigen'}`;if(k.startsWith('cy'))return p.kid?(a.path&&a.path.length>1?'ist auf dem Heimweg':'spielt in der Kindergruppe'):a.path&&a.path.length>1?'geht nach Hause zu den Kindern':'passt auf die Kinder der Kindergruppe auf';{const dt=!p.sick&&!(a.path&&a.path.length>1)&&(k.startsWith('v')||k.startsWith('h'))&&dinnerTxt(p,g);if(dt)return dt}if(mschutz(p)&&k.startsWith('h')&&h>=7&&h<17)return p.preg?'ist im Mutterschutz und schont sich':'ist im Mutterschutz beim Baby';if(a.path&&a.path.length>1)return k.startsWith('w')?'ist auf dem Weg zur Arbeit':k.startsWith('h')?'ist auf dem Heimweg':'ist unterwegs';const B=id=>{const b=byId(+id);return b?DB(b).n:''};
 if(p.sick)return'liegt krank im Bett';if(k.startsWith('fest'))return'feiert auf dem Dorfplatz';if(k.startsWith('kg'))return'ist im Kindergarten';if(k.startsWith('play')){const c=careCalcC(Math.floor(g/24)%7).by.get(p.id);return c&&c.how==='gruppe'||+k.slice(4)&&+k.slice(4)!==p.home?'spielt in der Kindergruppe':'spielt draußen'}if(k.startsWith('pl'))return'spielt auf dem Spielplatz';if(k.startsWith('vk'))return'spielt bei Freunden im Garten';if(k.startsWith('k'))return'ist in der Kirche';if(k.startsWith('y'))return'sitzt draußen im Garten';
 {const P=(typeof partyOf==='function'?partyOf(gNow()):[]).find(P=>k==='v'+P.h||k==='h'+P.h&&P.ps.includes(p.id));if(P){const hs=P.ps.map(id=>S.p.find(q=>q.id===id)).filter(Boolean);if(hs.length){const nm=hs.map(q=>q.first).join(' und ');return P.ps.includes(p.id)?(hs.length>1?`feiert Geburtstag zusammen mit ${hs.filter(q=>q!==p).map(q=>q.first).join(' und ')}`:'feiert Geburtstag'):LANG==='en'?`is at ${nm}'s birthday party`:`feiert Geburtstag bei ${nm}`}}}if(k.startsWith('w'))return`arbeitet: ${B(k.slice(1))}`;if(k==='s')return p.kid?'ist in der Schule':'lernt in der Schule';
 if(k.startsWith('tp'))return'vergnügt sich auf dem Dorfplatz';if(k.startsWith('t'))return`trainiert: ${B(k.slice(1))}`;if(k.startsWith('v')){const b=byId(+k.slice(1)),hs=(a.goal&&a.goal.host||[]).map(id=>S.p.find(q=>q.id===id)).filter(Boolean);if(p.kid&&typeof kidGrpWin==='function'&&kidGrpWin(p,Math.floor(g/24)%7)&&hs.length===1&&hs[0].home===(b&&b.id))return`ist in der Kindergruppe bei ${hs[0].first}`;const o=hs.length?hs.map(q=>q.first).join(' und '):(b&&S.p.find(q=>q.home===b.id&&!q.kid)||{}).first;return`besucht ${o||'Freunde'}`}
 if(k.startsWith('m')){const b=byId(+k.slice(1));if(b&&b.type==='eislauf'&&!a.path.length&&a.skate)return SNO()?'läuft Schlittschuh':'badet im Weiher';if(b&&b.type==='biergarten')return'sitzt im Biergarten';return`trifft Leute: ${B(k.slice(1))}`}if(k.startsWith('tp'))return'vergnügt sich auf dem Dorfplatz';if(k==='play')return'spielt draußen';if(k.startsWith('st'))return'ist im Dorf unterwegs';
 if(k.startsWith('h'))return homeAct(p,g).t;
 return'ist unterwegs'}

// ---------- Ackerbau: Felder, Kornspeicher, günstigeres Essen ----------
const fieldsOf=h=>S.b.filter(f=>f.type==='feld'&&built(f)&&farmOf(f)===h);
function farmOf(f){let best=null,bd=9;for(const b of S.b){if(b.type!=='ackerhof'||!built(b))continue;const d=Math.hypot(b.x+1.5-(f.x+1.5),b.y+1-(f.y+1.5));if(d<bd){bd=d;best=b}}return best}
const foodCap=()=>S.b.filter(b=>b.type==='ackerhof'&&built(b)).reduce((s,b)=>s+120+120*upLvl(b,'lager'),0);
const FOODF=()=>(S.food||0)>=1?.65:1;
function fState(f){if(!f.fs)f.fs={st:0,crop:'kartoffel',prog:0,gw:0};return f.fs}
function fieldCan(f){const s=fState(f),C=CROPS[s.crop];if(SNO()||SEA===0&&s.st!==2)return false;if(s.st===0)return true;if(s.st===1)return C.sow.includes(SEA);return s.st===3}
function fieldWork(b,hrs){if(hrs<=0)return;const fs=fieldsOf(b).filter(fieldCan);let left=hrs*(1+.03*upLvl(b,'werkzeug'));
 for(const f of fs){if(left<=0)break;const s=fState(f),need=FSTEP[s.st][1];const use=Math.min(left,need-s.prog);s.prog+=use;left-=use;if(s.prog<need-1e-6)continue;s.prog=0;
  if(s.st===0)s.st=1;else if(s.st===1){s.st=2;s.gw=0;s.sown=curW()}else if(s.st===3)harvest(b,f)}}
function harvest(b,f){const s=fState(f),C=CROPS[s.crop],late=curW()-(s.ripe||curW());let y=C.y*(1+.15*spz(b,'ernte'))*(late>5?.5:1);s.st=0;s.gw=0;s.prog=0;
 const cap=foodCap(),room=Math.max(0,cap-(S.food||0)),inn=Math.min(y,room);S.food=(S.food||0)+inn;const sold=y-inn;if(sold>0)b.pend=(b.pend||0)+sold*.6;
 news(`Ernte auf dem Feld: ${Math.round(y)} Zentner ${C.n}${sold>0?`, davon ${Math.round(sold)} verkauft, weil der Speicher voll ist`:''}.`)}
function fieldWeek(W){for(const f of S.b){if(f.type!=='feld'||!built(f))continue;const s=fState(f),C=CROPS[s.crop];
  if(s.st===2&&SEA!==0){s.gw++;if(s.gw>=C.grow){s.st=3;s.ripe=W;s.prog=0}}
  else if(s.st===2&&SEA===0&&s.crop!=='roggen'){s.st=0;s.gw=0;news(`${C.n} auf einem Feld sind im Frost erfroren.`)}
  else if(s.st===3&&W-(s.ripe||W)>9){s.st=0;s.gw=0;news(`${C.n} auf einem Feld sind verdorben, niemand hat geerntet.`)}}
 if(S.food>0)S.food=Math.max(0,S.food-pop()*.03*7)}

// ---------- Wo sich Leute am Ziel bewegen ----------
const SPOTC=new Map();
function ringTiles(b,r){const d=DB(b),o=[];for(let y=b.y-r;y<b.y+d.h+r;y++)for(let x=b.x-r;x<b.x+d.w+r;x++){if(!inMap(x,y))continue;const i=ix(x,y);if(OCC[i]||ELEV[i]||WET(i)||TREE[i]===4)continue;o.push(i)}return o}
function workSpots(b){const key=b.id+':'+netVer+':'+S.b.length+':'+(b.yard||[]).length;const c=SPOTC.get(b.id);if(c&&c.k===key)return c.s;let s=[];
 if(b.type==='ackerhof')for(const f of fieldsOf(b))for(let j=0;j<3;j++)for(let i=0;i<3;i++)s.push([f.x+i+.5,f.y+j+.5]);
 if(animTypes(b.type).length)for(const k of pastures(b)){s.push([k.x+.6,k.y+2.2],[k.x+2.4,k.y+2.2],[k.x+3.2,k.y+1],[k.x+1.5,k.y+2.3])}
 if(b.type==='jaeger'){for(const y of b.yard||[])if(y.t==='hochsitz')for(const[a,c2]of[[0,1],[1,0],[0,-1],[-1,0]])s.push([y.x+a+.5,y.y+c2+.5])}
 if(b.type==='holzf'||b.type==='jaeger'){for(const i of ringTiles(b,4))if(NB.some(([a,c2])=>inMap(tX(i)+a,tY(i)+c2)&&TREE[ix(tX(i)+a,tY(i)+c2)]&&TREE[ix(tX(i)+a,tY(i)+c2)]!==4)&&!TREE[i])s.push([tX(i)+.5,tY(i)+.5])}
 if(b.type==='fischer'){for(const i of ringTiles(b,3))if(NB.some(([a,c2])=>inMap(tX(i)+a,tY(i)+c2)&&WET(ix(tX(i)+a,tY(i)+c2)))&&!TREE[i])s.push([tX(i)+.5,tY(i)+.5])}
 if(s.length<3&&b.type!=='fischer')for(const i of ringTiles(b,1))if(!TREE[i]&&!ROAD[i]||s.length<2)s.push([tX(i)+.5,tY(i)+.5]);
 const open=new Set(S.b.filter(x=>x.type==='feld'||x.type==='koppel').map(x=>x.id));s=s.filter(([x,y])=>{const X=Math.floor(x),Y=Math.floor(y);if(!inMap(X,Y))return false;const i=ix(X,Y);return ELEV[i]===0&&!WET(i)&&!TREE[i]&&(!OCC[i]||open.has(OCC[i]))});
 s=s.slice(0,40);SPOTC.set(b.id,{k:key,s});return s}
function homeSpots(h){const key=netVer+':'+S.b.length+':'+(h.yard||[]).length+':'+(typeof yardIdx==='function'?yardIdx().size:0),c=SPOTC.get('h'+h.id);if(c&&c.k===key)return c.s;const s=ringTiles(h,1).filter(i=>!TREE[i]&&!ROAD[i]&&!(typeof yardAt==='function'&&yardAt(i))).map(i=>[tX(i)+.5,tY(i)+.5]).slice(0,16);SPOTC.set('h'+h.id,{k:key,s});return s}

// ---------- Kinderwunsch: Alter mit etwas Spielraum ----------
const fertile=p=>{const a=ageOf(p),hi=p.sex==='f'?38+((hsh(p.id,21)*7)|0):55+((hsh(p.id,21)*10)|0),lo=18+((hsh(p.id,22)*3)|0);return a>=lo&&a<=hi};
const pastureOwner=k=>S.b.filter(b=>animTypes(b.type).length&&built(b)&&pastures(b).includes(k));

// Freie Wege abseits der Straßen: nie durch Gebäude, Wasser oder Berge (Felder, Koppeln und Plätze sind begehbar)
function roamPath(s,t,maxN,ny){if(!inMap(...s))return null;maxN=maxN||900;const open=new Set();for(const b of S.b)if(b.type==='feld'||b.type==='koppel'||b.type==='friedhof'||DB(b).open)open.add(b.id);
 const si=ix(...s),ti=t&&inMap(...t)?ix(...t):-1,YA=!ny&&typeof yardIdx==='function',YM=YA?yardIdx():null;
 // 5.98: Gartendinge (Klohäuschen, Sauna, Beet, Schaukel …) umgehen; nur das Ziel selbst darf eins sein
 const ok=i=>ELEV[i]===0&&!TREE[i]&&(!TT[i]||BRIDGE[i]||SEA===0&&TT[i]!==4)&&(!OCC[i]||PLZ[i]||open.has(OCC[i]))&&(!YA||i===ti||!YM.has(i));const FB=typeof fenceBlock==='function'?fenceBlock():null;if(t&&(ti<0||!ok(ti)))return null;
 // 6.00: Ins Klohäuschen nur von vorn hinein und nur nach vorn hinaus, also nie hindurch
 const KD=typeof yardIdx==='function'?yardIdx():null,kf=e=>{const f=KLOFRONT[(e.y.r||0)&3],X=e.y.x+f[0],Y=e.y.y+f[1];return inMap(X,Y)?ix(X,Y):-1},kfo=e=>{const i=kf(e);return i>=0&&ok(i)},kd=(c,n)=>{if(!KD||!KD.size)return true;const A0=KD.get(c),B0=KD.get(n);if(A0&&A0.y.t==='klohaus'&&n!==kf(A0)&&kfo(A0))return false;if(B0&&B0.y.t==='klohaus'&&c!==kf(B0)&&kfo(B0))return false;return true};
 const prev=new Map([[si,si]]),q=[si];let end=-1;for(let k=0;k<q.length&&k<maxN;k++){const c=q[k];if(t?c===ti:(c!==si&&walkable(c))){end=c;break}const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!prev.has(n)&&ok(n)&&kd(c,n)&&!(FB&&FB.size&&FB.has(Math.min(c,n)+'|'+Math.max(c,n)))){prev.set(n,c);q.push(n)}}}
 if(end<0){if(YA&&!(t&&si===ti))return roamPath(s,t,maxN,1);return t&&si===ti?[]:null}const p=[];for(let c=end;c!==si;c=prev.get(c))p.push([tX(c),tY(c)]);return p.reverse()}

// ---------- Tiere im Winter: Stall, Unterstände an der Koppel ----------
const touches=(a,b)=>a.x<=b.x+DB(b).w&&b.x<=a.x+DB(a).w&&a.y<=b.y+DB(b).h&&b.y<=a.y+DB(a).h;
const sheltersOf=b=>{const ps=pastures(b);return S.b.filter(u=>u.type==='unterstand'&&built(u)&&ps.some(k=>touches(u,k)))};
const winterCap=b=>stallCap(b)+4*sheltersOf(b).length;
// Wo steht Tier Nummer k? 'stall', ['shelter',Unterstand] oder 'koppel' (im Winter: friert)
function animPlace(b,k){const sc=stallCap(b);if(k<sc)return'stall';if(SEA!==0)return'koppel';const j=Math.floor((k-sc)/4),sh=sheltersOf(b);return j<sh.length?['shelter',sh[j]]:'koppel'}
function winterAnimals(W){const yw=yWeek(W);for(const b of S.b){const an=b.animals||[];if(!an.length||!animTypes(b.type).length)continue;const ex=an.length-winterCap(b);
 if(yw===47&&ex>0)news(`${DB(b).n}: Für den Winter fehlen ${ex} Plätze. Baue einen Unterstand an die Koppel oder baue den Stall aus.`);
 if(SEA!==0||ex<=0){b.cold=0;continue}b.cold=(b.cold||0)+1;
 if(b.cold===1)news(`${DB(b).n}: ${ex} ${ex===1?'Tier steht':'Tiere stehen'} ohne Dach in der Kälte. Nach vier Wochen überleben sie das nicht.`);
 if(b.cold>=4){const lost=an.slice(-ex);b.animals=an.slice(0,an.length-ex);b.cold=0;news(`${DB(b).n}: ${lost.map(a=>ANIM[a.t].n+(a.n?' '+a.n:'')).join(', ')} ${lost.length===1?'hat':'haben'} den Winter draußen nicht überlebt.`);press('Traurige Nachricht vom Hof',`Im harten Winter sind auf dem Hof ${lost.length} Tiere erfroren. Es fehlte ein Unterstand.`)}}}

// Neues Paar: Wer zieht zu wem? Alleinerziehende nehmen ihre Kinder mit.
const agesOK=(a,b)=>{const x=ageOf(a),y=ageOf(b);return Math.abs(x-y)<=Math.max(4,Math.min(x,y)*.22)};
function coupleMove(a,b){const ha=byId(a.home),hb=byId(b.home);if(!ha||!hb||ha===hb&&(a.apt||0)===(b.apt||0)){ensureBeds();return}
 const grp=p=>{const hh=hhOf(p),ad=hh.filter(q=>!q.kid&&!isTeen(q));return ad.length===1?hh:[p]};const ga=grp(a),gb=grp(b);
 const fits=(g,h,ai)=>aptLoad(h,ai)+g.length+g.filter(q=>q.preg).length<=(aptCaps(h)[ai]||0);
 const opts=[[ga,hb,b.apt||0,a,b],[gb,ha,a.apt||0,b,a]].sort((x,y)=>x[0].length-y[0].length);
 for(const[g,h,ai,mv,to]of opts)if(fits(g,h,ai)){for(const q of g){q.home=h.id;q.apt=ai;q.wantOwn=0}S.wl=(S.wl||[]).filter(e=>!g.some(q=>q.id===e.pid));
  news(LANG==='en'?(g.length>1?`${mv.first} moves in with ${to.first}, together with ${g.filter(q=>q!==mv).map(q=>q.first).join(' and ')}.`:`${mv.first} moves in with ${to.first}.`):g.length>1?`${mv.first} zieht mit ${g.filter(q=>q!==mv).map(q=>q.first).join(' und ')} zu ${to.first}.`:`${mv.first} zieht zu ${to.first}.`);ensureBeds();return}
 news(`${a.first} und ${b.first} würden gern zusammenziehen, aber es ist nirgends genug Platz. Setz eine der Familien im Haus auf die Warteliste für ein größeres Zuhause.`);ensureBeds()}

// Nach einem Abriss: passende leere Wohnung, sonst eine Woche bei Freunden oder Verwandten unterschlüpfen, dann Wegzug
function rehouse(g,from){const need=g.length+g.filter(p=>p.preg).length;let s=null;for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved||b.dec||b.burn||b===from)continue;aptCaps(b).forEach((c,i)=>{if(!s&&!aptMem(b,i).length&&c>=need&&!(b.ord&&b.ord[i]))s={h:b,i}})}
 if(s){for(const p of g){p.home=s.h.id;p.apt=s.i;p.shel=null}news(`${g[0].sur}: neues Zuhause im ${DB(s.h).n}.`);ensureBeds();return true}
 const ad=g.filter(p=>!p.kid);const hosts=S.b.filter(b=>DB(b).kind==='house'&&built(b)&&b!==from&&S.p.some(q=>q.home===b.id&&!g.includes(q)&&(ad.some(a=>(a.friends||[]).includes(q.id)||kin(a,q)))));const host=hosts[0]||S.b.find(b=>DB(b).kind==='house'&&built(b)&&b!==from&&S.p.some(q=>q.home===b.id));
 if(!host){S.p=S.p.filter(p=>!g.includes(p));for(const p of g)A.delete(p.id);news(`${g[0].sur} ${g.length>1?'haben':'hat'} das Dorf verlassen. Es gab keinen Platz mehr.`);return false}
 const hp=S.p.find(q=>q.home===host.id);const W=curW();for(const p of g){p.home=host.id;p.apt=hp?hp.apt||0:0;p.shel={until:W+4,host:host.id}}
 news(`${g.length>1?'Familie '+g[0].sur:pName(g[0])} kommt vorübergehend bei ${hp?pName(hp):'Nachbarn'} unter. Ohne freie Wohnung ${g.length>1?'ziehen sie':'zieht '+(g[0].sex==='f'?'sie':'er')} in einer Woche weg (Leute → Gemeinde → Leerstand).`);toast('Abriss: Die Bewohner kommen eine Woche bei anderen unter.');ensureBeds();return true}
function shelterWeek(W){const gs=new Map();for(const p of S.p)if(p.shel){const k=p.fam+':'+p.shel.host;if(!gs.has(k))gs.set(k,[]);gs.get(k).push(p)}
 for(const g of gs.values()){const need=g.length;let s=null;for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved)continue;aptCaps(b).forEach((c,i)=>{if(!s&&!aptMem(b,i).length&&c>=need)s={h:b,i}})}
  if(s){for(const p of g){p.home=s.h.id;p.apt=s.i;p.shel=null}news(`${g[0].sur} ${g.length>1?'haben':'hat'} wieder ein eigenes Zuhause: ${DB(s.h).n}.`);ensureBeds();continue}
  if(W>=g[0].shel.until){S.p=S.p.filter(p=>!g.includes(p));for(const p of g){A.delete(p.id);for(const q of S.p){q.friends=q.friends.filter(id=>id!==p.id);if(q.partner===p.id)q.partner=null}}news(`${g.length>1?'Familie '+g[0].sur+' hat':pName(g[0])+' hat'} keine Wohnung gefunden und das Dorf verlassen.`)}}ensureBeds()}
