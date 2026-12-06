// ---------- Spätspiel: Talente, Wettkämpfe, mehrere Dörfer ----------
function mkTal(){const t={};for(const k of DISCK)t[k]=Math.round((.15+.85*Math.pow(rnd(),1.3))*100)/100;return t}
const vMax=()=>S.max||MAXPOP0;
const taxFree=()=>{const n=pop();return Math.round(2000+40*n+.4*n*n)};
function ageF(k,a){const D=DISC.find(x=>x.id===k),[p0,p1]=D.peak;if(a<6)return .05;if(a<p0)return .12+.88*Math.pow((a-6)/(p0-6),1.2);if(a<=p1)return 1;return Math.max(.08,1-.9*Math.pow((a-p1)/(88-p1),1.3))}
function abil(p,k){const t=(p.tal||{})[k]||.3,s=(p.sk||{})[k]||0;return Math.round(100*ageF(k,ageOf(p))*t*(.55+.45*s))}
const talCap=(p,k)=>Math.round(100*((p.tal||{})[k]||.3));
const talWord=v=>v>=.8?'großes Talent':v>=.6?'begabt':v>=.4?'durchschnittlich':'wenig Talent';
function trainDay(){for(const b of S.b){const g=DB(b).ground;if(!g||!built(b)||!b.tr)continue;b.tr=b.tr.filter(id=>S.p.some(p=>p.id===id));
 for(const id of b.tr){const p=S.p.find(q=>q.id===id);if(p.sick)continue;p.sk[g]=Math.min(1,(p.sk[g]||0)+.012*(1-(p.sk[g]||0)));p.sat=clamp(p.sat+.25,0,100)}}}
const groundOf=p=>S.b.find(b=>b.tr&&b.tr.includes(p.id));

// Wettkampf im Dorf
const compFee=()=>Math.round(20+3*pop());const COMP_COOL=168;
const compCool=()=>Math.max(0,(S.lastComp??-999)+COMP_COOL-gNow());
function holdComp(k){if(!plazaB()||compCool()>0||festActive()||S.pts<compFee())return null;const ps=S.p.filter(p=>!p.sick&&ageOf(p)>=8);if(ps.length<3)return null;
 S.pts-=compFee();const top=ps.map(p=>({p,a:abil(p,k)})).sort((a,b)=>b.a-a.a).slice(0,8).map(o=>({p:o.p,a:o.a,s:Math.round(o.a*(.78+.44*rnd()))})).sort((a,b)=>b.s-a.s);
 const g=gNow();S.lastComp=g;S.fest={id:'wettkampf',until:g+3};
 top.forEach((o,i)=>{o.p.sat=clamp(o.p.sat+(i===0?12:i===1?8:i===2?5:2),0,100);if(i===0)o.p.wins=(o.p.wins||0)+1});for(const p of S.p){p.sat=clamp(p.sat+3,0,100);p.fb=Math.max(p.fb||0,.2)}
 for(let k2=0;k2<3;k2++)tryFriend(.5,'beim Wettkampf');const D=DISC.find(x=>x.id===k);press(`${D.n}: ${pName(top[0].p)} siegt`,`Beim Wettkampf auf dem Dorfplatz gewann ${pName(top[0].p)} vor ${top[1]?pName(top[1].p):'der Konkurrenz'}.`);news(`${D.n}: ${pName(top[0].p)} gewinnt${top[1]?' vor '+top[1].p.first:''}${top[2]?' und '+top[2].p.first:''}.`);return{D,top}}

// Mehrere Dörfer
const MKEY=KEY+'_meta';
const vKey=id=>id?KEY+'_v'+id:KEY;
function metaGet(){try{const m=JSON.parse(localStorage.getItem(MKEY));if(m&&m.vs)return m}catch(e){}return{vs:[{id:0,name:'Frostwald',pop:0,max:MAXPOP0}],cur:0,nid:1,lastReg:-9999,lastCup:-9999}}
function metaSet(m){if(window.VISIT)return;try{localStorage.setItem(MKEY,JSON.stringify(m))}catch(e){}}
function metaTouch(){const m=metaGet(),id=S.vid||0;let v=m.vs.find(x=>x.id===id);if(!v){v={id};m.vs.push(v)}v.name=S.vname;v.pop=S.p.length;v.max=vMax();m.cur=id;metaSet(m)}
const villages=()=>metaGet().vs;
const multi=()=>villages().length>=2;
function vLoad(id){try{return JSON.parse(localStorage.getItem(vKey(id)))}catch(e){return null}}
function vStore(o){try{localStorage.setItem(vKey(o.vid||0),JSON.stringify(o))}catch(e){}}
const vData=id=>id===(S.vid||0)?S:vLoad(id);
const totalPop=()=>villages().reduce((s,v)=>s+(v.id===(S.vid||0)?S.p.length:(v.pop||0)),0);
const expedCost=()=>Math.round(80*pop());
const freeDirs=()=>['nw','ne','sw','se'].filter(d=>S.nb[d]==null&&d!==S.seaDir);
const EXP_MAIN=275,EXP_NB=180;
const isMain=()=>(S.vid||0)===0;
const expMin=()=>EXP_MAIN;
const nbSmall=()=>villages().filter(v=>v.id!==0&&(v.pop||0)<EXP_NB);
const canExped=()=>!!window.TUTX||isMain()&&pop()>=EXP_MAIN&&!nbSmall().length;
function foundVillage(dir,ids){if(window.TUT||!canExped()||!freeDirs().includes(dir)||!ids.length||ids.length>5||S.pts<expedCost())return null;S.pts-=expedCost();
 const m=metaGet(),nid=m.nid||1,used=new Set(m.vs.map(v=>v.name)),name=VNAMES.find(n=>!used.has(n))||('Neudorf '+nid),old=S.vid||0;
 const set=ids.map(id=>S.p.find(p=>p.id===id)).filter(Boolean),copies=set.map(p=>JSON.parse(JSON.stringify(p)));
 for(const p of set)removePerson(p,null);news(`${set.map(p=>p.first).join(', ')} ${set.length>1?'brechen':'bricht'} nach ${DIRN[dir]} auf und ${set.length>1?'gründen':'gründet'} ${name}.`);S.nb[dir]=nid;
 m.nid=nid+1;m.vs.push({id:nid,name,pop:copies.length,max:MAXPOPN});metaSet(m);save();
 const keepNid=S.nid;newGame({settlers:copies,nid:keepNid,vid:nid,name,from:old,dir});save();return name}
function settle(hof,hs,o){S.vid=o.vid;S.vname=o.name;S.max=MAXPOPN;S.nb={[OPP[o.dir]]:o.from};let kate=null;
 for(const[x,y]of[[26,23],[16,27],[26,27],[22,21],[17,21],[27,20]]){for(let j=0;j<2;j++)for(let i=0;i<2;i++)if(inMap(x+i,y+j))TREE[ix(x+i,y+j)]=0;if(!canPlace('kate',x,y,0)){kate=placeB('kate',x,y);kate.done=0;kate.moved=true;break}}
 const ids=new Set(o.settlers.map(p=>p.id));const ad=[];
 for(const p of o.settlers){p.job=null;p.home=null;if(p.partner&&!ids.has(p.partner))p.partner=null;p.friends=(p.friends||[]).filter(id=>ids.has(id));p.rel=null;p.arr=1;p.native=false;S.p.push(p)}
 const houses=[hs,kate].filter(Boolean),room=h=>DB(h).cap-dwellers(h).length;
 for(const p of S.p){if(p.home)continue;const h=houses.find(x=>room(x)>=(p.partner&&!S.p.find(q=>q.id===p.partner).home?2:1))||houses.find(x=>room(x)>0);if(!h)continue;p.home=h.id;p.apt=0;const q=p.partner&&S.p.find(z=>z.id===p.partner);if(q&&!q.home&&room(h)>0){q.home=h.id;q.apt=0}}
 for(const p of S.p.filter(p=>!p.kid&&!p.retired).slice(0,3)){p.job=hof.id;p.wd=[1,1,1,0,0,0,0]}
 S.cows0=1;hof.animals=[animObj('kuh',3),animObj('kuh',2)];ensureBeds();news(`${S.p.map(p=>p.first).join(', ')} ${S.p.length>1?'gründen':'gründet'} ${o.name}. Alles beginnt von vorn: eigene Kasse, eigene Häuser.`)}
function switchVillage(id){if(id===(S.vid||0))return false;save();const s=vLoad(id);if(!s||!s.tt)return false;S=s;restore();A.clear();TRAF.length=0;DEER.length=0;CAREDAY=-1;metaTouch();return true}

// Regionalfest (nur im Ursprungsdorf) und Dorfwettkampf
const REG_COOL=672,CUP_COOL=336;
const regCool=()=>Math.max(0,(metaGet().lastReg??-9999)+REG_COOL-gNow());
const cupCool=()=>Math.max(0,(metaGet().lastCup??-9999)+CUP_COOL-gNow());
const regFee=()=>Math.round(100+8*totalPop());
const cupPrize=()=>Math.round(25*totalPop());
function vNews(o,s){(o.news=o.news||[]).unshift({g:gNow(),s});if(o.news.length>60)o.news.length=60}
function holdRegional(){if(!multi()||(S.vid||0)!==0||!plazaB()||regCool()>0||festActive()||S.pts<regFee())return false;S.pts-=regFee();const g=gNow(),m=metaGet();m.lastReg=g;metaSet(m);
 for(const v of villages()){const o=vData(v.id);if(!o)continue;for(const p of o.p){p.sat=clamp(p.sat+16,0,100);p.fb=1}vNews(o,`Regionalfest in ${S.vname}: Alle aus ${villages().length} Dörfern feiern zusammen. +16 Zufriedenheit und voller Festschwung.`);if(o!==S)vStore(o)}
 const gs=[];for(const v of villages()){if(v.id===(S.vid||0))continue;const o=vData(v.id);if(!o)continue;for(const p of o.p.filter(q=>!q.sick).sort(()=>rnd()-.5).slice(0,Math.ceil(16/(villages().length-1))))gs.push({id:-1-gs.length,first:p.first,sur:p.sur,sex:p.sex,kid:p.kid,look:p.look,from:o.vname})}
 S.guests=gs.slice(0,16);S.fest={id:'regional',until:g+5};for(let k=0;k<6;k++)tryFriend(.6,'auf dem Regionalfest');toast('Das Regionalfest beginnt! Gäste aus allen Dörfern sind da.');press('Regionalfest',`Gäste aus ${villages().length-1} Nachbardörfern feierten in ${S.vname} mit.`);return true}
function teamOf(o){const t={},used=new Set(),ok=q=>q&&!q.sick&&ageOf(q)>=8;
 for(const k of discs().map(D=>D.id)){const p=o.team&&o.team[k]?o.p.find(q=>q.id===o.team[k]):null;if(ok(p)&&!used.has(p.id)){t[k]=p;used.add(p.id)}}
 for(const k of discs().map(D=>D.id)){if(t[k])continue;const p=o.p.filter(q=>ok(q)&&!used.has(q.id)).sort((a,b)=>abil(b,k)-abil(a,k))[0];t[k]=p||null;if(p)used.add(p.id)}return t}
function holdCup(){if(!multi()||!plazaB()||cupCool()>0||festActive())return null;const vs=villages().map(v=>({v,o:vData(v.id)})).filter(x=>x.o&&x.o.p);const score={};for(const x of vs)score[x.v.id]=0;
 const disc=discs().map(D=>{const rows=vs.map(x=>{const p=teamOf(x.o)[D.id];return{vid:x.v.id,name:x.o.vname,p,s:p?Math.round(abil(p,D.id)*(.75+.5*rnd())):0}}).sort((a,b)=>b.s-a.s);
  rows.forEach((r,i)=>score[r.vid]+=rows.length-i+(i===0?1:0));return{D,rows}});
 const rank=vs.map(x=>({vid:x.v.id,name:x.o.vname,pts:score[x.v.id]})).sort((a,b)=>b.pts-a.pts),win=rank[0],prize=cupPrize();
 for(const x of vs){const o=x.o,won=x.v.id===win.vid,pl=rank.findIndex(r=>r.vid===x.v.id)+1;if(won)o.pts+=prize;for(const p of o.p)p.sat=clamp(p.sat+(won?8:2),0,100);
  const t=teamOf(o);for(const k of discs().map(D=>D.id))if(t[k]){t[k].sat=clamp(t[k].sat+(won?10:4),0,100);if(won)t[k].wins=(t[k].wins||0)+1}
  vNews(o,won?`${o.vname} gewinnt den Dorfwettkampf und ${prize} Punkte Preisgeld!`:`Dorfwettkampf: ${o.vname} wird ${pl}. Es gewinnt ${win.name}.`);if(o!==S)vStore(o)}
 press(win.vid===(S.vid||0)?`${S.vname} gewinnt den Dorfwettkampf!`:`Dorfwettkampf: Sieg für ${win.name}`,`Gewertet wurden Holzhacken, Schlittenrennen, Eisstockschießen und Gesang. Preisgeld: ${prize} Punkte.`);const m=metaGet();m.lastCup=gNow();metaSet(m);S.fest={id:'cup',until:gNow()+4};return{disc,rank,prize,win}}

// Spielzeit (über alle Dörfer, solange die App offen und sichtbar ist)
setInterval(()=>{if(document.hidden||window.NOSAVE)return;const m=metaGet();m.play=(m.play||0)+10;if(!m.start)m.start=Date.now();metaSet(m)},10000);
function playInfo(){const m=metaGet();const h=(m.play||0)/3600;let st=m.start||Date.now();
 try{const s0=vLoad(0)||S;if(s0&&s0.week0!=null){const t=s0.week0*168*GHMS+new Date().getTimezoneOffset()*60000;if(t>0&&t<st)st=t}}catch(e){}return{h,st}}
