const andList=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
// ---------- Oberfläche, Eingabe, Spielschleife ----------
const $=id=>document.getElementById(id);
let panel=null,roomB=null,roomTab='a',openP=null,leuteTab='b',toastT=0,cardP=null,delArm=null,bauTab='house';
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3200+Math.max(0,s.length-60)*45)}
const fmt=n=>String(Math.round(n*10)/10).replace('.',',');
const fmtS=n=>{const a=Math.abs(n),s=a>=10?String(Math.round(n)):a>=1?(Math.round(n*10)/10).toFixed(1):(Math.round(n*100)/100).toFixed(2);return LANG==='en'?s:s.replace('.',',')};
const satCol=s=>s>=65?'#3e9a86':s>=40?'#e3a32b':'#e0483e';
const realMin=gh=>Math.ceil(gh*GHMS/60000);
const dur=m=>m>=60?`${Math.floor(m/60)} Std ${m%60} Min`:`${m} Min`;
function gLabel(g){const h=g%24,d=Math.floor(g/24)%7;return`${WD[d]} ${String(Math.floor(h)).padStart(2,'0')}:${String(Math.floor(h%1*60)).padStart(2,'0')}`}
const weekOf=g=>Math.floor(g/168)-S.week0+1;
function pay(n){if(S.pts<n){toast(`Dafür fehlen noch ${Math.ceil(n-S.pts)} Punkte.`);return false}S.pts-=n;updHud();return true}

// HUD
const SUN='<circle cx="12" cy="12" r="5.5" fill="#ffcf4a" stroke="#2b2238" stroke-width="1.8"/><g stroke="#2b2238" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M5 19l1.7-1.7M17.3 6.7 19 5"/></g>';
const MOON='<path d="M15.5 3.5A8.5 8.5 0 1 0 20.5 16 7 7 0 0 1 15.5 3.5z" fill="#c9d6f2" stroke="#2b2238" stroke-width="1.8"/>';
let icoN=null;
function updHud(){const g=gNow(),avg=S.p.reduce((s,p)=>s+p.sat,0)/Math.max(1,S.p.length),yw=yWeek(weekAbs(g)),left=13-yw%13;
 $('hPts').textContent=fmtP(S.pts);$('hPop').textContent=pop();$('hSat').textContent=Math.round(avg)+' %';
 $('hMouth').setAttribute('d',avg>=60?'M8 14.5q4 3.5 8 0':avg>=40?'M8 15.5h8':'M8 16.5q4-3.5 8 0');
 $('hTime').textContent=gLabel(g);{const hol=holiOf(doyOf(g));$('hWeek').textContent=`${S.vname} · ${LANG==='en'?tr(dateOf(g)):dateOf(g)}`}
 const nt=daylight(g%24)<.5;if(nt!==icoN){icoN=nt;$('hIco').innerHTML=nt?MOON:SUN}}
// Panels
function railOn(n){for(const b of document.querySelectorAll('.rb'))b.classList.toggle('on',b.dataset.p===n)}
function openPanel(n){closeCard();$('modal').hidden=true;if(!$('room').hidden){cancelPreview();$('room').hidden=true;roomViews()}panel=n;railOn(n);$('panel').hidden=false;renderPanel();$('pB').scrollTop=0}
function closePanel(){document.body.classList.remove('gmap');if(panel==='garten'&&mode==='yard'){panel=null;quitMode()}panel=null;document.body.classList.remove('gpan');selSeg=null;segPart=false;$('panel').hidden=true;railOn(mode==='roden'?'roden':null)}
$('pX').onclick=()=>{if(panel==='garten'&&mode==='yard'){if(YPL){YPL.at=null;YPL.klo=null}endMode();return}closePanel()};
for(const b of document.querySelectorAll('.rb'))b.onclick=()=>{const p=b.dataset.p;if(p==='hilfe'){intro();return}if(p==='rang'){if(!window.VISIT)endMode();if(panel)closePanel();mpOpen();return}if(p==='roden'){mode==='roden'?endMode():startRoden();return}endMode();if(panel===p){closePanel();return}openPanel(p)};
function renderPanel(){document.body.classList.toggle('gpan',panel==='garten');if(panel==='bauen')buildPanel();else if(panel==='leute')leutePanel();else if(panel==='feste')festPanel();else if(panel==='weg')wegPanel();else if(panel==='bld')bldPanel();else if(panel==='garten')gardenPanel()}

function needTxt(d){const a=[];if(d.need==='water')a.push('an Fluss oder See');if(d.need==='flow')a.push('am Fluss oder Bach');if(d.need==='river')a.push('am Fluss');if(d.need==='mount')a.push('nah am Berg');if(d.need==='forest')a.push('im Wald');if(d.road)a.push(`braucht ${LVL[d.road]}`);if(d.need==='pferd')a.push('braucht ein Pferd im Dorf');return a.length?' · '+a.join(', '):''}
function kindTxt(k){const d=BT[k];if(d.kind==='house')return`Wohnhaus für ${d.cap} · ${d.w}×${d.h} Felder`;if(d.kind==='work'&&LANG==='en')return`${tr(d.job[0])} · ${d.min===d.slots?(d.min===1?'1 person':d.min+' people'):d.min+' to '+d.slots+' people'} · ${d.rate>=1?`approx. ${Math.round(d.rate*9)} points per head and day`:'own effect, see ⓘ'} · ${d.w}×${d.h} tiles${needTxt(d)}`;if(d.kind==='work')return`${d.job[0]}/in · ${d.min===d.slots?(d.min===1?'1 Person':d.min+' Leute'):d.min+' bis '+d.slots+' Leute'} · ${d.rate>=1?`ca. ${Math.round(d.rate*9)} Punkte pro Kopf und Tag`:'eigene Wirkung, siehe ⓘ'} · ${d.w}×${d.h} Felder${needTxt(d)}`;if(d.kind==='deco')return d.d;return`${d.w}×${d.h} Felder · ${d.d}`}
const bauList=()=>S.tal&&typeof talBauList==='function'?talBauList():BUILDABLE;
// Reiter mit dem günstigsten Gewerbe, das gerade baubar ist (für „Gewerbe bauen“ ohne festes Gebäude)
function bauWorkTab(){let best=null,bc=1/0;for(const k of bauList()){if(BT[k].kind!=='work'||!(BT[k].rate>0)||reqMsg(k)||unique(k)&&S.b.some(b=>b.type===k))continue;const c=costOf(k)+(resMissing(k).length?1e6:0);if(c<bc){bc=c;best=k}}return best?bcat(best):'craft'}
// 6.93 (Finn): wie viele davon in diesem Dorf stehen; was noch im Bau ist, zählt getrennt. Ausgebaute Häuser zählen als das, was sie jetzt sind
function bauCnt(k){let n=0,w=0;for(const b of S.b)if(b.type===k){if(now()>=b.done)n++;else w++}return[n,w]}
function bauCntHtml(k){const[n,w]=bauCnt(k),EN=LANG==='en';return n||w?`<span class="bcn">${[n?`${n} ${EN?'built':'gebaut'}`:'',w?`${w} ${EN?'under way':'im Bau'}`:''].filter(Boolean).join(' · ')}</span>`:''}
function buildPanel(){$('pT').textContent='Bauen';const all=bauList(),tabs=BCATS.filter(([k])=>k==='land'||all.some(t=>bcat(t)===k));if(!tabs.some(([k])=>k===bauTab))bauTab='house';
 let h=`<div class="tabs btabs">${tabs.map(([k,l])=>`<button data-btab="${k}" class="${bauTab===k?'on':''}">${l}</button>`).join('')}</div>`+resHtml();
 if(bauTab==='land'){h+=`<button class="opt" data-bridge><canvas width="152" height="128" data-k="bruecke"></canvas><div><b>Brücke</b><span>Führt Wege über Fluss, Weiher, Flussarm oder Bach. Tippe danach aufs Wasser. 12 Punkte pro Feld.</span><span class="pr">ab 24 Punkte</span></div></button>`}
 const list=all.filter(k=>bcat(k)===bauTab).map((k,i)=>[k,i]).sort((a,c)=>(BT[a[0]].u||0)-(BT[c[0]].u||0)||a[1]-c[1]).map(a=>a[0]);let lastU=-1;
 for(const s in BSUB){const i=list.indexOf(s);if(i>=0&&list.includes(BSUB[s])){list.splice(i,1);list.splice(list.indexOf(BSUB[s])+1,0,s)}}
 for(const k of list){const d=BT[k],sub=BSUB[k]&&list.includes(BSUB[k])?(BSUB[BSUB[k]]?2:1):0;if(!sub&&(d.u||0)>pop()&&d.u!==lastU){lastU=d.u;h+=`<h3 class="bu">Ab ${d.u} Einwohnern</h3>`}const lk=reqMsg(k),ex=unique(k)&&S.b.some(b=>b.type===k),c=costOf(k),rc=resCost(k),no=S.pts<c||resMissing(k).length>0;
  h+=`<button class="opt${sub?' sub s'+sub:''}${lk||ex?' lock':''}${no?' no':''}" data-k="${k}"><canvas width="152" height="128" data-k="${k}"></canvas><div><b>${d.n}</b>${d.kind!=='house'&&d.d?`<span class="ib" data-info="${k}" role="button" aria-label="Info">i</span>`:''}<span>${esc(kindTxt(k))}${d.qual?' · braucht Ausbildung':''}</span><span class="pr">${ex?'gibt es schon':lk?esc(lk):`${S.tal&&typeof talPriceTxt==='function'?talPriceTxt(k,c):c+' Punkte'}${rc?' + '+Object.entries(rc).map(([r,n])=>`${n} ${RES[r].n}`).join(' + '):''}`}</span>${bauCntHtml(k)}</div></button>`}
 if(bauTab==='land'){const c=expCost();h+=`<h3>Land erschließen</h3><p>Die Karte ist ${GW}×${GH} Felder groß. Jede Erschließung macht 12 Reihen in eine Richtung sichtbar und bebaubar. Kosten: ${c} Punkte.</p><div class="row">${[['nw','Nordwesten'],['ne','Nordosten'],['sw','Südwesten'],['se','Südosten']].filter(([k])=>k!==S.seaDir&&(typeof talRoom!=='function'||talRoom(k)>0)).map(([k,l])=>`<button class="btn light" data-exp="${k}"${S.pts<c?' disabled':''}>${l}</button>`).join('')}</div>`+villageHtml()}
 if(bauTab==='house')h+='<p>Neue Häuser ziehst du auf eine freie Stelle. Bäume musst du vorher roden. Ein Pfad zum Dorf entsteht von selbst.</p>';
 if(bauTab==='farm'||bauTab==='hof'||bauTab==='craft')h+='<p>Jedes Gewerbe braucht eine Mindestzahl an Leuten. Mit weniger steht es still, nach vier Wochen schließt es und beginnt zu verfallen. Manche Gewerbe brauchen andere Gewerbe im Dorf, bevor du sie bauen kannst.</p>';
 $('pB').innerHTML=h;
 for(const cv2 of $('pB').querySelectorAll('canvas')){const k=cv2.dataset.k,c=cv2.getContext('2d'),d=BT[k];const o=LW;LW=1.8;
  if(k==='bruecke'){c.setTransform(1,0,0,1,0,0);const P=isoP(76,74);
   // 6.00: Bach zwischen verschneiten Ufern, darüber eine Holzbrücke mit Bogen und Geländer
   pf(c,[P(-1.5,-1.1,0),P(-.55,-1.1,0),P(-.55,1.1,0),P(-1.5,1.1,0)],'#eef2f8');pf(c,[P(.55,-1.1,0),P(1.5,-1.1,0),P(1.5,1.1,0),P(.55,1.1,0)],'#eef2f8');
   pf(c,[P(-.55,-1.1,0),P(.55,-1.1,0),P(.55,1.1,0),P(-.55,1.1,0)],'#6a9ccf');for(const v of[-.6,0,.55]){const a=P(-.3,v,0),b=P(.25,v+.12,0);ln(c,a,b,'rgba(255,255,255,.55)',1.2)}
   const z=u=>7*Math.sin(Math.PI*u),Q=(u,v,dz)=>P(-1.2+2.4*u,v,z(u)+(dz||0)),K=12;
   const side=[];for(let i=0;i<=K;i++)side.push(Q(i/K,.3));for(let i=K;i>=0;i--)side.push(Q(i/K,.3,-4));pf(c,side,'#7a4b2e');
   const top=[];for(let i=0;i<=K;i++)top.push(Q(i/K,-.3));for(let i=K;i>=0;i--)top.push(Q(i/K,.3));pf(c,top,'#b07a4e');
   for(let i=1;i<K;i+=2)ln(c,Q(i/K,-.3),Q(i/K,.3),'rgba(60,30,15,.35)',.8);
   for(const v of[-.3,.3]){for(let i=0;i<=K;i+=3){const q=Q(i/K,v);ln(c,q,[q[0],q[1]-8],OUT,2.6);ln(c,q,[q[0],q[1]-8],'#8a5a36',1.3)}const r=[];for(let i=0;i<=K;i++){const q=Q(i/K,v);r.push([q[0],q[1]-8])}c.beginPath();r.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=OUT;c.lineWidth=2.8;c.stroke();c.strokeStyle='#a8784e';c.lineWidth=1.4;c.stroke()}}
  else{const s2=d.w===3||d.h===3?.75:1;c.setTransform(s2,0,0,s2,0,0);drawBldg(c,k,1,76/s2,(d.kind==='deco'?96:104)/s2,0,null,0,true,null,'L',0)}LW=o}}
$('pB').addEventListener('click',e=>{const bt=e.target.closest('[data-btab]');if(bt){bauTab=bt.dataset.btab;buildPanel();return}
 if(e.target.closest('[data-bridge]')){closePanel();mode='bridge';BRP=null;showBar('Tippe auf das Wasser, wo die Brücke hin soll.',false,null);return}
 const o=e.target.closest('.opt[data-k]');if(o&&panel==='bauen'){const k=o.dataset.k,d=BT[k];
  {const lk=reqMsg(k);if(lk){toast(`${d.n}: ${lk}.`);return}}if(unique(k)&&S.b.some(b=>b.type===k)){toast(`${d.n} gibt es schon im Dorf.`);return}
  if(S.pts<costOf(k)){toast(`Dafür fehlen noch ${fmtP(costOf(k)-S.pts)} Punkte.`);return}{const mr=resMissing(k);if(mr.length){toast('Dafür fehlen noch '+mr.map(([r,n])=>`${n} ${RES[r].n}`).join(', ')+'.');return}}if(d.hafen){hafBuild(k);return}startPlace(k,null);return}
 sideClick(e,'p')});
$('pB').addEventListener('change',e=>sideChange(e));

// Platzieren, Roden, Brücke
function showBar(txt,ok,btn){$('mT').innerHTML=txt;$('mR').hidden=mode!=='place';$('mT').className=ok===false?'':ok?'':'bad';$('mOK').hidden=!btn;if(btn)$('mOK').textContent=btn;$('mbar').classList.add('on')}
function endMode(){WEGPLAN=null;BRP=null;const wasPlaza=mode==='plaza',wasYard=mode==='yard'&&YPL;if(wasYard){if(YPL.t||YPL.at||YPL.klo!=null||YPL.fence||YPL.kmv){YPL.kmv=false;YPL.t=null;YPL.at=null;YPL.klo=null;YPL.fence=false;YPL.fedit=false;YPL.ft=null;YPL.fg=null;YPL.fm='f';gardenBar();renderPanel();return}const h=byId(YPL.h);YPL=null;mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';closePanel();if(h){openRoom(h);roomTab=GBACK||'a';renderRoomSide()}return}
 if(mode==='hdprev'&&HDPV){const b=byId(HDPV.b),bk=HDPV.back;HDPV=null;mode=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(b){openRoom(b);roomTab=bk;renderRoomSide()}return}
 if(mode==='hsitz'&&HSP){if(HSP.at){HSP.at=null;hsBar();return}const b=byId(HSP.b);HSP=null;mode=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(b){openRoom(b);roomTab='wk';renderRoomSide()}return}mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';railOn(panel);if(wasPlaza)openPanel('feste')}
$('mX').onclick=()=>endMode();/* 6.73: erst beim Klick nachschlagen, sonst greifen die Erweiterungen aus boat.js und haus.js (zurück ins Haus) nicht */
function startPlace(type,mv){if(!mv&&!window.TUT&&!window.PLOK&&BT[type]&&(BT[type].kind==='work'||BT[type].staff)){const fr=S.p.filter(p=>!p.kid&&!isTeen(p)&&!p.job&&!p.retired&&!p.sick).length,mn=BT[type].min||1;if(fr<mn){cfAsk(`${tr('Gerade hat niemand im Dorf Zeit für ein neues Gewerbe.')} ${tr('Ohne Leute verdient es nichts, kostet aber Unterhalt und verfällt nach vier Wochen. Baue besser zuerst Häuser, damit Leute zuziehen.')}<br><b>${tr('Trotzdem bauen?')}</b>`,()=>{window.PLOK=1;try{startPlace(type,mv)}finally{window.PLOK=0}});return}}closePanel();roomB=null;$('room').hidden=true;mode='place';const rot=mv?mv.rot||0:0,d=DT(type,rot);
 let x,y;if(mv){x=mv.x;y=mv.y}else{const t=w2t(cam.x,cam.y);x=t[0]-Math.floor(d.w/2);y=t[1]-Math.floor(d.h/2)}
 ghost={type,rot,x:clamp(x,0,N-d.w),y:clamp(y,0,N-d.h),mv,v:mv?mv.v:rnd()*5|0};evalGhost()}
function rotGhost(){if(!ghost)return;const d0=DB(ghost);ghost.rot=((ghost.rot||0)+1)%4;const d=DB(ghost);const cx=ghost.x+d0.w/2,cy=ghost.y+d0.h/2;ghost.x=clamp(Math.round(cx-d.w/2),GX0,GX0+GW-d.w);ghost.y=clamp(Math.round(cy-d.h/2),GY0,GY0+GH-d.h);evalGhost()}
// Abgeschnittenes Wegstück auf kürzestem Weg wieder anbinden: möglichst wenige neue Felder, vorhandene Wege kosten nichts
function reconnect(ent,m){const s0=ix(ent[0],ent[1]),dist=new Map(),prev=new Map(),H=[];const push=(d,i)=>{H.push([d,i]);H.sort((a,b)=>a[0]-b[0])};
 const comp=[s0],seen=new Set([s0]);for(let i=0;i<comp.length;i++){const c=comp[i];for(const[a,b]of NB){const nx=tX(c)+a,ny=tY(c)+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!seen.has(n)&&walkable(n)&&!m[n]&&!brSide(c,n)){seen.add(n);comp.push(n)}}}
 for(const c of comp){dist.set(c,0);prev.set(c,-1);push(0,c)}let end=-1,it=0;
 while(H.length&&it++<6000){const[d,c]=H.shift();if(d>dist.get(c))continue;if(m[c]){end=c;break}const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!passable(nx,ny))continue;const n=ix(nx,ny);if(brSide(c,n))continue;const w=m[n]||ROAD[n]||PLZ[n]?.01:TREE[n]?14:10;if(d+w<(dist.has(n)?dist.get(n):1e9)){dist.set(n,d+w);prev.set(n,c);push(d+w,n)}}}
 if(end<0)return null;const p=[];for(let c=end;c!==-1;c=prev.get(c))p.push(c);return p}
// Baut man auf einen Pfad und schneidet damit Gebäude ab, wird ein Ersatzpfad geplant. Neuer Pfad und abgerissener Pfad kosten wie sonst auch.
function reroutePlan(g){const d=DB(g),foot=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)if(inMap(g.x+i,g.y+j))foot.push(ix(g.x+i,g.y+j));if(!foot.some(k=>ROAD[k]&&!PLZ[k]))return null;
 const r=rootTile();if(!r)return null;const sv=[];const setR=(i,v)=>{sv.push([i,ROAD[i],OCC[i]]);ROAD[i]=v};
 try{for(const k of foot){setR(k,0);OCC[k]=-1}for(const i of g.path||[])if(!ROAD[i]&&!PLZ[i])setR(i,1);
  let m=comp(r);const add=[],lines=[],self=g.mv?g.mv.id:-1;for(const b of S.b){if(!b.ent||b.id===self||!inMap(...b.ent))continue;const e=ix(b.ent[0],b.ent[1]);if(m[e]||foot.includes(e))continue;
   const p=reconnect(b.ent,m);if(!p)continue;const nw=[];for(const i of p){if(!ROAD[i]&&!PLZ[i]&&!add.includes(i)){add.push(i);nw.push(i)}m[i]=1}if(nw.length){const a=p.findIndex(i=>nw.includes(i)),z=p.length-1-[...p].reverse().findIndex(i=>nw.includes(i));lines.push(p.slice(Math.max(0,a-1),z+2))}}
  for(const i of add)setR(i,1);const m2=comp(r),ents=new Set(S.b.filter(b=>b.ent&&inMap(...b.ent)).map(b=>ix(b.ent[0],b.ent[1])));
  const rm=foot.filter(k=>sv.find(x=>x[0]===k)[1]>0);for(let i=0;i<NN;i++)if(ROAD[i]===1&&!BRIDGE[i]&&!m2[i]&&!ents.has(i)&&!foot.includes(i)&&!(g.path||[]).includes(i))rm.push(i);
  const tr2=add.filter(i=>TREE[i]).length,c=add.length*lPrice('weg')+tr2*lPrice('roden')+rm.length*lPrice('wegab');return{add,rm,tr:tr2,c,lines}}
 finally{for(let k=sv.length-1;k>=0;k--){const[i,rv,ov]=sv[k];ROAD[i]=rv;OCC[i]=ov}}}
function evalGhost(){const g=ghost,d=DB(g),self=g.mv?g.mv.id:0;const msg=canPlace(g.type,g.x,g.y,self,g.rot),cost=g.mv?demoCost(g.mv):costOf(g.type);
 g.ok=!msg;g.path=null;g.ent=null;const en=entOf(g.type,g.x,g.y,self,g.rot);g.side=en?en.side:null;if(en){g.ent=en.e;g.face=en.face}
 if(g.ok&&en&&ROOTM){const keep=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){const k=ix(g.x+i,g.y+j);keep.push([k,OCC[k]]);OCC[k]=-1}let p=route(g.ent,ROOTM,true);if(!p){const q=route(g.ent,ROOTM,true,true);if(q&&bridgeRunsOK(q))p=q}for(const[k,v]of keep)OCC[k]=v;g.path=p;
  if(!p)g.warn='Kein Weg ins Dorf möglich, auch nicht mit einer neuen Brücke (höchstens 6 Felder Wasser).'}
 if(isCare(g)){hofGhost(g);if(!g.ok)return}
 const nm=(g.mv?`${d.n} versetzen`:d.n)+(g.type==='koppel'||g.type==='feld'?' · '+attachTxt(g):''),pc0=pathCost(g.path);g.rr=g.ok&&d.kind!=='deco'?reroutePlan(g):g.ok&&d.kind==='deco'?reroutePlan(g):null;const pc=Object.assign({},pc0,{c:pc0.c+(g.rr?g.rr.c:0)});g.pc=pc;
 if(g.ok)showBar(`<b>${nm}</b> · ${!g.path&&d.kind==='deco'?'':g.path?(pc.n?`Neuer Pfad: ${pc.n} ${pc.n===1?'Feld':'Felder'}${pc.t?(LANG==='en'?`, fell ${pc.t} ${pc.t===1?'tree':'trees'}`:`, ${pc.t} ${pc.t===1?'Baum':'Bäume'} fällen`):''}${pc.r?(LANG==='en'?`, remove ${pc.r} ${pc.r===1?'rock':'rocks'}`:`, ${pc.r} ${pc.r===1?'Fels':'Felsen'} weg`):''}${pc.b?(LANG==='en'?`, new bridge over ${pc.b} ${pc.b===1?'tile':'tiles'}`:`, neue Brücke über ${pc.b} ${pc.b===1?'Feld':'Felder'}`):''} (${pc.c} Punkte).`:'Liegt schon am Weg.'):'Ohne Weg ins Dorf!'} ${g.side?`Eingang: ${{L:'vorne links',R:'vorne rechts',T:'hinten rechts',K:'hinten links'}[g.side]}.`:''} ${g.rr&&(g.rr.add.length||g.rr.rm.length)?(LANG==='en'?`<b>Path will be rerouted</b> (${g.rr.rm.length} removed, ${g.rr.add.length} new, dashed): ${g.rr.c} points. `:`<b>Pfad wird umgelegt</b> (${g.rr.rm.length} weg, ${g.rr.add.length} neu gestrichelt): ${g.rr.c} Punkte. `):''}${(g.type==='muehle'||g.type==='papiermuehle')&&millSite(g.type,g.x,g.y,d.w,d.h)==='bach'?(LANG==='en'?'<b>Only a stream here: 15 % less output.</b> ':'<b>Nur ein Bach: 15 % weniger Leistung.</b> '):''}Zum Verschieben ziehen.`,true,`Hier bauen · ${cost+pc.c}`);
 else showBar(`<b>${nm}:</b> ${esc(msg)} Zum Verschieben ziehen.`,null,null)}
$('mR').onclick=()=>{if(mode==='place')rotGhost()};
$('mOK').onclick=()=>{if(mode!=='place'||!ghost||!ghost.ok)return;const g=ghost;
 const pcc=(g.pc&&g.pc.c)||0;
 const applyRR=()=>{if(g.rr)for(const i of g.rr.add){if(!ROAD[i]&&!PLZ[i]){ROAD[i]=1;TREE[i]=0}}};
 if(g.mv){if(!pay(demoCost(g.mv)+pcc))return;applyRR();if(g.pc&&g.pc.b&&g.path){for(const i of g.path){if(TT[i]&&!BRIDGE[i])BRIDGE[i]=1;if(!ROAD[i]&&!PLZ[i]){ROAD[i]=1;TREE[i]=0}}}moveB(g.mv,g.x,g.y,g.rot);toast(`${DB(g).n} wird versetzt.`)}
 else{{const lk=reqMsg(g.type);if(lk){toast(lk.charAt(0).toUpperCase()+lk.slice(1)+'.');return}}{const mr=resMissing(g.type);if(mr.length){toast('Dafür fehlen noch '+mr.map(([r,n])=>`${n} ${RES[r].n}`).join(', ')+'.');return}}if(S.pts<costOf(g.type)+pcc){toast(`Dafür fehlen noch ${Math.ceil(costOf(g.type)+pcc-S.pts)} Punkte.`);return}if(S.tal&&typeof talHomePay==='function'&&!talHomePay(talHomeCost(g.type)))return;payRes(g.type);pay(costOf(g.type)+pcc);applyRR();if(g.pc&&g.pc.b&&g.path){for(const i of g.path){if(TT[i]&&!BRIDGE[i])BRIDGE[i]=1;if(!ROAD[i]&&!PLZ[i]){ROAD[i]=1;TREE[i]=0}}}placeB(g.type,g.x,g.y,g.rot);toast(`${DB(g).n} wird gebaut …${g.pc&&g.pc.b?' Die Brücke gleich mit.':''}`)}
 const c=W2(g.x+DB(g).w/2,g.y+DB(g).h/2);puff(c[0],c[1]-10,14);endMode();save()};
let LTOOL='roden';
let LTREE=0;const TREEK=[[0,'Gemischt','Mixed'],[1,'Tanne','Fir'],[2,'Birke','Birch'],[3,'Eiche','Oak']];
const LCOST={roden:1,pflanzen:3,weg:2,wegab:1,bach:15,fluss:30,fuellen:10};
const lPrice=k=>k==='roden'?1:Math.round(LCOST[k]*priceI());
const LTXT={roden:'Bäume, Felsen oder Hügel antippen. Baum 1, Fels 3, Hügel 5 Punkte.',pflanzen:'Baumart wählen, dann freie Wiese antippen. Wald hilft Holzfällern.',bach:'Freies Feld neben Wasser oder Bach antippen. Wege brauchen darüber eine Brücke.',fluss:'Bach antippen. Ein Flussarm muss über Flussarme am Fluss oder Meer hängen. Dann gehen Mühle und Flusshafen.',fuellen:'Selbst gegrabenes Wasser antippen.',weg:'Feld antippen: neben dem Weg wird es sofort gebaut, weiter weg wird ein Weg dorthin geplant.',wegab:'Wegfeld antippen. Jedes Haus bleibt am Weg.'};
function startRoden(){closePanel();mode='roden';railOn('roden');landBar();$('mOK').hidden=true;$('mX').textContent='Fertig'}
function landBar(){const T=[['roden','Roden'],['pflanzen','Pflanzen'],['weg','Weg'],['wegab','Weg weg'],['bach','Bach'],['fluss','Flussarm'],['fuellen','Zuschütten']];
 if(LTOOL==='weg'&&WEGPLAN){showBar(wegPlanBar(),false,null);$('mOK').hidden=true;return}
 showBar(`<span class="ltools">${T.map(([k,l])=>`<button class="btn ${LTOOL===k?'':'light'}" data-ltool="${k}">${l}${k==='roden'?'':' · '+lPrice(k)}</button>`).join('')}</span>${LTOOL==='pflanzen'?`<span class="ltools">${TREEK.map(([v,de,en])=>`<button class="btn mini ${LTREE===v?'':'light'}" data-ltree="${v}">${LANG==='en'?en:de}</button>`).join('')}</span>`:''}${LTOOL==='weg'&&WEGPLAN?wegPlanBar():`<span class="lt">${LTXT[LTOOL]}</span>`}`,false,null);$('mOK').hidden=true}
$('mT').addEventListener('click',e=>{const b=e.target.closest('[data-ltool]');if(b){LTOOL=b.dataset.ltool;WEGPLAN=null;landBar()}if(e.target.closest('[data-wegok]')){wegPlanOK();return}if(e.target.closest('[data-wegx]')){WEGPLAN=null;landBar();return}const tb=e.target.closest('[data-ltree]');if(tb){LTREE=+tb.dataset.ltree;landBar()}const f=e.target.closest('[data-fm]');if(f&&YPL&&YPL.fence){YPL.fm=f.dataset.fm;gardenBar()}});
function landAt(sx,sy){if(LTOOL==='roden'){rodeAt(sx,sy);return}const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;const i=ix(x,y),c=lPrice(LTOOL),p=W2(x+.5,y+.5);
 const nbw=f=>NB.some(([a,b])=>inMap(x+a,y+b)&&f(ix(x+a,y+b))),free=()=>!TT[i]&&!ELEV[i]&&!OCC[i]&&!ROAD[i]&&!PLZ[i];
 const fail=m=>{toast(m);return};
 if(LTOOL==='weg'){if(ROAD[i]||PLZ[i])return fail('Hier ist schon ein Weg.');if(TREE[i])return fail('Erst roden.');if(OCC[i])return fail('Hier steht ein Gebäude.');if(TT[i])return fail('Übers Wasser führt eine Brücke.');if(ELEV[i])return fail('Zu steil.');if(yardAt(i))return fail('Hier steht etwas im Garten.');
  if(!nbw(k=>walkable(k)&&ROOTM[k])||TREE[i]){wegPlan(x,y);return}WEGPLAN=null;if(!pay(c))return;ROAD[i]=1;landBar()}
 else if(LTOOL==='wegab'){if(!ROAD[i]||PLZ[i])return fail('Hier ist kein Weg.');if(BRIDGE[i]||TT[i])return fail('Auf der Brücke geht das nicht.');if(S.tal&&talFixRd(i))return fail(TALFIXT);if(ROAD[i]>=3)return fail('Erst die Fahrstraße zum Weg zurückbauen.');
  const eb=S.b.find(b=>b.ent&&b.ent[0]===x&&b.ent[1]===y);if(eb)return fail(`Das ist der Eingang von ${DB(eb).n}.`);
  const r=rootTile(),m0=comp(r),o=ROAD[i];ROAD[i]=0;const m1=comp(r),cut=S.b.find(b=>b.ent&&inMap(...b.ent)&&m0[ix(...b.ent)]&&!m1[ix(...b.ent)]);
  if(cut){ROAD[i]=o;return fail(`Dann wäre ${DB(cut).n} vom Weg abgeschnitten.`)}ROAD[i]=o;if(!pay(c))return;ROAD[i]=0}
 else if(LTOOL==='pflanzen'){if(TREE[i])return fail('Hier steht schon ein Baum.');if(!free())return fail('Nur auf freier Wiese.');if(!pay(c))return;TREE[i]=LTREE||(()=>{const r=hsh(x*3,y*7);return r>.75?3:r>.5?2:1})()}
 else if(LTOOL==='bach'){if(TREE[i])return fail('Erst roden.');if(!free())return fail('Nur auf freier Wiese, nicht auf Wegen.');if(!nbw(k=>TT[k]>0))return fail('Ein Bach muss an Wasser oder einen anderen Bach grenzen.');if(!pay(c))return;TT[i]=2;S.dug=S.dug||[];S.dug.push(i);S.dugV=(S.dugV||0)+1}
 else if(LTOOL==='fluss'){if(TT[i]!==2)return fail('Tippe auf einen Bach.');if(ROAD[i])return fail('Über diesen Bach führt ein Weg. Erst den Weg verlegen.');const F=flowNet();if(!nbw(k=>F[k]))return fail('Ein Flussarm muss an den Fluss, ans Meer oder an einen Flussarm grenzen, der mit ihnen verbunden ist. Ein See oder Weiher reicht nicht.');if(!pay(c))return;TT[i]=3;S.dugV=(S.dugV||0)+1}
 else if(LTOOL==='fuellen'){if(!TT[i])return fail('Hier ist kein Wasser.');if(!(S.dug||[]).includes(i))return fail('Nur selbst gegrabene Bäche und Flussarme lassen sich zuschütten.');if(OCC[i])return fail('Hier steht etwas.');
  {const o=TT[i];TT[i]=0;S.dugV=(S.dugV||0)+1;const lo=dugLoose();TT[i]=o;S.dugV++;if(lo>=0)return fail(TT[lo]===3?'Dann hinge ein Flussarm nicht mehr am Fluss oder Meer. Erst das Ende zuschütten.':'Dann hinge ein Bach an keinem Wasser mehr. Erst das Ende zuschütten.')}
  if(!pay(c))return;TT[i]=0;BRIDGE[i]=0;S.dug=S.dug.filter(k=>k!==i);S.dugV=(S.dugV||0)+1}
 puff(p[0],p[1]-6,8);rebuildNet();updHud();save()}
// 5.88: Weg ziehen. Ein Feld weiter weg antippen: der kürzeste Weg vom Wegenetz dorthin erscheint gestrichelt. Gebaut wird erst nach Bestätigen.
let WEGPLAN=null;
function wegPlan(x,y){const i=ix(x,y);if(TREE[i]===4){toast(tr('Erst den Felsen wegräumen.'));return}
 const p=ROOTM?route([x,y],ROOTM,true):null;if(!p||p.length<2){toast(tr('Dorthin lässt sich kein Weg legen: Wasser, Berg, Gebäude oder Garten sind im Weg.'));return}
 const nw=p.filter(k=>!ROAD[k]&&!PLZ[k]),t=nw.filter(k=>TREE[k]&&TREE[k]!==4).length,r=nw.filter(k=>TREE[k]===4).length;
 WEGPLAN={p,to:i,n:nw.length,t,r,c:nw.length*lPrice('weg')+t*lPrice('roden')+r*3};landBar()}
function wegPlanBar(){const w=WEGPLAN,EN=LANG==='en';return`<span class="lt"><b>${EN?'New path':'Neuer Weg'}: ${w.n} ${EN?(w.n===1?'tile':'tiles'):(w.n===1?'Feld':'Felder')}</b>${w.t?(EN?`, fell ${w.t} ${w.t===1?'tree':'trees'}`:`, ${w.t} ${w.t===1?'Baum':'Bäume'} fällen`):''}${w.r?(EN?`, remove ${w.r} ${w.r===1?'rock':'rocks'}`:`, ${w.r} ${w.r===1?'Fels':'Felsen'} weg`):''} · ${w.c} ${EN?'points':'Punkte'}. ${EN?'Tap another tile to change the goal.':'Anderes Feld antippen ändert das Ziel.'}</span><span class="ltools"><button class="btn" data-wegok${S.pts<w.c?' disabled':''}>${EN?'Build path':'Weg bauen'}</button><button class="btn light" data-wegx>${EN?'Cancel':'Abbrechen'}</button></span>`}
function wegPlanOK(){const w=WEGPLAN;if(!w)return;if(!pay(w.c))return;for(const k of w.p){if(!ROAD[k]&&!PLZ[k]){ROAD[k]=1;TREE[k]=0}}const q=W2(tX(w.to)+.5,tY(w.to)+.5);puff(q[0],q[1]-6,10);WEGPLAN=null;rebuildNet();updHud();save();landBar();toast(tr('Weg gebaut.'))}
// 6.89 (Finn): Auch die großen runden Kuppen am Fuß der Berge (ELEV 1, im Winter sehen sie wie Felsbrocken aus) lassen sich abtragen. Liegt ein Stein darauf, kommt erst der weg. Berge (ab ELEV 2) bleiben.
const HILLC=5;
// Eine Kuppe ragt über ihr Feld hinaus: es zählt die vorderste, die man an der getippten Stelle sieht. Ein Stein auf einer Kuppe geht vor
function hillAt(wx,wy,x,y){let r=-1,d=-1,st=-1;for(let b=0;b<=2;b++)for(let a=0;a<=2;a++){const X=x+a,Y=y+b;if(!inMap(X,Y))continue;const i=ix(X,Y);if(ELEV[i]!==1||OCC[i])continue;const c=W2(X+.5,Y+.5),v=TV[i],rr=HW*(1.05+v*.2),hh=16+v*12,dy=wy-c[1];if(TREE[i]===4){const z=.7+v*.24;if(((wx-c[0]+6)/(14*z))**2+((wy-c[1]-2+6*z)/(10*z))**2<=1)st=i}if(X+Y>d&&((wx-c[0])/rr)**2+(dy/(dy<0?hh:rr*.17))**2<=1){r=i;d=X+Y}}return st>=0?st:r}
function rodeAt(sx,sy){const w=s2w(sx,sy);let[x,y]=w2t(...w);
 if(!inMap(x,y)){if(S.tal){const G=talGrid(),X=x+S.tal.ox,Y=y+S.tal.oy,j=X+Y*TALW;if(X>=0&&Y>=0&&X<TALW&&Y<TALH&&(G.E[j]||G.R[j]))toast(LANG==='en'?'This is outside your land.':'Das liegt außerhalb deines Landes.')}return}
 let i=ix(x,y);if(ELEV[i]||!TREE[i]){const h=hillAt(w[0],w[1],x,y);if(h>=0){i=h;x=tX(i);y=tY(i)}}
 if(ELEV[i]>1){toast(LANG==='en'?'Mountains stay where they are.':'Berge bleiben stehen.');return}
 if(ELEV[i]===1&&TREE[i]!==4){if(OCC[i])return;if(S.pts<HILLC){toast('Keine Punkte mehr zum Roden.');return}S.pts-=HILLC;ELEV[i]=0;TREE[i]=0;const p=W2(x+.5,y+.5);puff(p[0],p[1]-10,14);rebuildNet();updHud();save();return}
 if(!TREE[i])return;const c=TREE[i]===4?3:1;if(S.pts<c){toast('Keine Punkte mehr zum Roden.');return}
 S.pts-=c;TREE[i]=0;const p=W2(x+.5,y+.5);puff(p[0],p[1]-14,8);updHud()}
// 6.00 (Finn): Wie bei allem anderen erst eine Vorschau, dann bestätigen
let BRP=null;
function bridgeTap(sx,sy){const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y)||!TT[ix(x,y)]){toast('Tippe direkt aufs Wasser.');return}if(BRIDGE[ix(x,y)]){toast('Hier ist schon eine Brücke.');return}
 const br=bridgeAt(x,y);if(!br&&S.tal&&talOpenSea(ix(x,y))){toast(TLx('Hier ist offenes Meer. Die Stege für Fähre und Dampfer lassen sich nicht verlängern.','This is open sea. The jetties for the ferry and steamers cannot be extended.'));return}if(!br){toast('Hier geht keine Brücke: auf beiden Seiten braucht es freies Ufer, höchstens 6 Felder Wasser.');return}
 const cost=12*br.t.length;BRP={x,y,t:br.t,cost};const EN=LANG==='en';showBar(EN?`<b>Bridge</b> here · ${br.t.length} ${br.t.length===1?'tile':'tiles'} · ${cost} points. Tap other water to move it.`:`<b>Brücke</b> hier · ${br.t.length} ${br.t.length===1?'Feld':'Felder'} · ${cost} Punkte. Anderes Wasser antippen zum Verschieben.`,true,(EN?'Build · ':'Bauen · ')+cost)}
function bridgeBuild(){const P=BRP;if(!P)return;const{x,y}=P,br=bridgeAt(x,y);if(!br){toast('Hier geht keine Brücke mehr.');return}
 const cost=12*br.t.length;if(!pay(cost))return;BRP=null;for(const i of br.t){BRIDGE[i]=1;ROAD[i]=Math.max(1,ROAD[i])}
 for(const i of[br.t[0],br.t[br.t.length-1]]){}rebuildNet();const r=rootTile();const m=comp(r);
 for(const i of[br.t[0],br.t[br.t.length-1]]){if(!m[i]){route([tX(i),tY(i)],m)}}rebuildNet();
 const c=W2(x+.5,y+.5);puff(c[0],c[1],16);toast(`Brücke gebaut (${cost} Punkte).`);endMode();save()}

// Wege
let segPart=false,segTap=null;
const TALFIXT='Diese Straße gehört zur Nordküste und bleibt, wie sie ist.';
function wegPanel(){if(!selSeg||!selSeg.length){closePanel();return}const L=ROAD[selSeg[0]],n=selSeg.length,br=selSeg.some(i=>BRIDGE[i]);$('pT').textContent=LVL[L]+(br?' mit Brücke':'');
 let h=`<p>${LVLD[L]} ${segPart?`<b>Teilstück:</b> ${n} ${n===1?'Feld':'Felder'} gewählt. Tippe weitere Felder dieses Wegs an, um sie hinzuzufügen oder wegzunehmen.`:`Dieser Abschnitt ist ${n} ${n===1?'Feld':'Felder'} lang.`}</p><div class="row"><button class="btn light" data-segpart>${segPart?'Ganzen Abschnitt wählen':'Nur einzelne Felder wählen'}</button></div><p>Reitwege bringen angeschlossenen Gewerben +10 %, Fahrstraßen +20 %. Schmiede und Brauerei brauchen einen Reitweg, die Poststation eine Fahrstraße. Auf Fahrstraßen kann man nicht bauen.</p><div class="row">`;
 if(L<(S.tal?2:3)){const c=upCost(L)*n,bl=selSeg.filter(i=>BRIDGE[i]&&BRIDGE[i]<L+1).length;h+=`<button class="btn" data-up${bl?' disabled':''}>${LANG==='en'?`Upgrade to ${LVL[L+1]}`:`Zu ${LVL[L+1]} ausbauen`} · ${c}</button>`}
 if(S.tal&&talFixRd(selSeg[0]))h+=`<p>${TALFIXT}</p>`;else if(L>1){const c=downCost(L)*n;h+=`<button class="btn light" data-down>Zurückbauen · ${c}</button>`}
 h+='</div>';if(L>1&&abrissOn())h+='<p>Der Bautrupp macht Rückbau günstiger.</p>';
 if(br){const r=bridgeRun(selSeg.find(i=>BRIDGE[i])),b=BLV[r.lv],nx=BLV[r.lv+1];h+=`<h3>Brücke</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${b.n}</b> · ${r.t.length} ${r.t.length===1?'Feld':'Felder'}<span>${esc(b.d)}${nx?` Nächste Stufe: ${nx.n}.`:''}</span></div>${nx?`<button class="btn light" data-brup>Ausbauen · ${brUpCost(r)}</button>`:''}</div>`;
  if(L<3&&r.lv<L+1)h+=`<p class="lt">Für einen ${LVL[L+1]} muss erst die Brücke ausgebaut werden.</p>`}
 $('pB').innerHTML=h}
const brUpCost=r=>Math.round(BLV[r.lv+1].p*r.t.length*priceI());
function brUp(){const i=selSeg&&selSeg.find(j=>BRIDGE[j]);if(i==null)return;const r=bridgeRun(i);if(r.lv>=3)return;if(!pay(brUpCost(r)))return;for(const j of r.t)BRIDGE[j]=r.lv+1;const c=W2(tX(r.t[0])+.5,tY(r.t[0])+.5);puff(c[0],c[1]-6,12);toast(`Ausgebaut zur ${BLV[r.lv+1].n}.`);updHud();wegPanel();save()}
function segOp(up){if(!selSeg||!selSeg.length)return;if(!up&&S.tal&&selSeg.some(talFixRd)){toast(TALFIXT);return}const L=ROAD[selSeg[0]],n=selSeg.length,c=up?upCost(L)*n:downCost(L)*n;if(up&&selSeg.some(i=>BRIDGE[i]&&BRIDGE[i]<L+1)){toast('Erst die Brücke ausbauen.');return}if(!pay(c))return;for(const i of selSeg)ROAD[i]=up?L+1:L-1;rebuildNet();if(!segPart)selSeg=segment(selSeg[0]);toast(up?`Ausgebaut zu: ${LVL[L+1]}`:`Zurückgebaut zu: ${LVL[L-1]}`);wegPanel();save()}

// Gebäude-Aktionen (für Dorfplatz, Laterne & im Innenraum)
function bldActions(b){const d=DB(b),dc=demoCost(b);let h='<h3>Gebäude</h3><div class="row">';
 if(b.dec){const rc=reopenCost(b);h+=`<button class="btn" data-reopen>${b.dec===3?'Wieder aufbauen':d.kind==='house'?'Renovieren':'Wieder eröffnen'} · ${rc}</button>`}
 h+=`<button class="btn light" data-move>Versetzen · ${dc}</button><button class="btn ${delArm===b.id?'red':'light'}" data-del>${delArm===b.id?'Wirklich abreißen?':'Abreißen · '+dc}</button></div>`;
 if(abrissOn())h+='<p>Der Bautrupp macht Abriss und Versetzen günstiger.</p>';return h}
function bldPanel(){const b=byId(roomB);if(!b){closePanel();return}$('pT').textContent=DB(b).n;$('pB').innerHTML=`<p>${esc(DB(b).d)}</p>`+(b.type==='feld'?fieldHtml(b):b.type==='koppel'?koppelHtml(b):b.type==='friedhof'?graveHtml(b):'')+(DB(b).open?meetInfo(b)+`<p>${SEA===0?'Gerade ist Winter: Die Tische sind eingeschneit, nur wenige kommen vorbei.':SEA===2?'Hochsommer: Abends ist hier das halbe Dorf.':'Bei mildem Wetter sitzen die Leute abends gern draußen.'} Hier entstehen Freundschaften${DB(b).c>.05?' und manchmal Paare':''}.</p>`:'')+(DB(b).ground?groundHtml(b):'')+bldActions(b)}
function bldAct(e){const b=byId(roomB);if(!b)return false;
 if(e.target.closest('[data-del]')){if(delArm!==b.id){delArm=b.id;rerender();return true}if(!pay(demoCost(b)))return true;delArm=null;demolish(b);const c=bCenter(b);puff(c[0],c[1]-10,20);toast(`${DB(b).n} abgerissen.`);roomB=null;$('room').hidden=true;closePanel();save();return true}
 if(e.target.closest('[data-move]')){if(S.pts<demoCost(b)){toast('Dafür fehlen Punkte.');return true}startPlace(b.type,b);return true}
 {const xr=e.target.closest('[data-reopen]');if(xr&&xr.dataset.reopen)return false}
 if(e.target.closest('[data-reopen]')){const d=DB(b);if(d.kind==='work'&&workers(b).length<d.min){toast(`Erst mindestens ${d.min} Leute einstellen.`);return true}if(!pay(reopenCost(b)))return true;b.dec=0;b.under=0;b.closed=0;toast(d.kind==='house'?`${d.n} ist renoviert.`:`${d.n} ist wieder offen.`);news(d.kind==='house'?`${d.n} wurde renoviert und kann wieder bezogen werden.`:`${d.n} hat wieder geöffnet.`);rerender();save();return true}
 return false}
// 7.07: Bricht ein Teil ab, werden die anderen trotzdem erneuert (sonst wirkt z. B. die Personenkarte tot)
function rerender(){const go=(f,w)=>{try{f()}catch(e){console.error(e);if(typeof fwErr==='function')fwErr(e,w)}};if(panel)go(renderPanel,'panel');if(roomB&&!$('room').hidden)go(renderRoomSide,'raum');if(cardP)go(renderCard,'karte')}
// 7.07: Fehler nach einem Tipp merken (Menü zeigt den letzten), statt still nichts zu tun
addEventListener('error',e=>{if(!e.message)return;try{const x=e.error;localStorage.setItem('fw_err',('Tipp: '+e.message+' | '+(x&&x.stack||'').split('\n').slice(0,3).join(' / ')+' v'+FWVER).slice(0,600));localStorage.setItem('fw_errn',String((+localStorage.getItem('fw_errn')||0)+1))}catch(_){}});
// 7.07 (Finn, Spieler mit iPhone): In Personenkarte und Seitenfenster kam auf einem iPhone kein Tipp an. Bleibt nach einem kurzen Fingertipp auf einen Knopf der Klick aus,
// holt das Spiel ihn nach. Nicht bei Wischen, langem Druck oder wenn der Tipp nur das Rollen anhält. Ein verspäteter echter Klick zählt dann nicht doppelt.
{let T=null,CL=-1e9,FX=-1e9,SC=-1e9;const IN='#pc,#panel',btn=t=>{const b=t&&t.closest&&t.closest('button,summary');return b&&!b.disabled&&b.closest(IN)?b:null},key=b=>b.id+JSON.stringify(b.dataset),P={capture:true,passive:true};
 addEventListener('scroll',()=>{SC=performance.now()},P);
 addEventListener('pointerdown',e=>{T=null;const n=performance.now();if(e.pointerType==='mouse'||!e.isPrimary||n-SC<150)return;const b=btn(e.target);if(b)T={b,k:key(b),x:e.clientX,y:e.clientY,t:n}},P);
 addEventListener('pointercancel',()=>{T=null},P);
 addEventListener('pointerup',e=>{const q=T,n=performance.now();T=null;if(!q||n-q.t>600||Math.hypot(e.clientX-q.x,e.clientY-q.y)>12)return;
  setTimeout(()=>{if(CL>=n||SC>q.t)return;const z=q.b.isConnected?q.b:btn(document.elementFromPoint(q.x,q.y));if(!z||!btn(z)||key(z)!==q.k)return;FX=performance.now();try{localStorage.setItem('fw_tapfix',String((+localStorage.getItem('fw_tapfix')||0)+1))}catch(_){}z.click()},450)},P);
 addEventListener('click',e=>{if(!e.isTrusted)return;CL=performance.now();if(CL-FX<700&&e.target.closest&&e.target.closest(IN)){e.stopImmediatePropagation();e.preventDefault()}},true)}

// Personen
// Laune und Geld: wie die Zufriedenheit die Arbeit beeinflusst und wo sie in zwei Wochen steht
function satMoneyHtml(p){const s2=satIn2W(p),e=x=>Math.round((x>=50?1+(x-50)/250:.35+.65*x/50)*100),jb=p.job&&byId(p.job),net=x=>dayPts(p,x)*(1-(p.spend||.17)*FOODF());
 let h=`<li><em>${Math.round(s2)}</em><span>Zufriedenheit in zwei Wochen, wenn alles so weiterläuft (jetzt ${Math.round(p.sat)})</span></li>`;
 if(jb&&DB(jb).rate&&built(jb)){const r1=x=>Math.round(x*10)/10,mx=net(100),now=net(p.sat),fut=net(s2),d=r1(fut)-r1(now);
  h+=`<li><em>${e(p.sat)}%</em><span>Arbeitskraft durch die Laune: bei 50 Zufriedenheit 100 %, bei voller Zufriedenheit ${e(100)} %</span></li>`;
  h+=`<li><em>${fmt(mx)}</em><span>Punkte pro Arbeitstag höchstens, bei voller Zufriedenheit (Beruf, Eignung, Bildung und Ausbau wie jetzt, nach Essen)</span></li>`;
  h+=`<li><em>${fmt(now)}</em><span>Punkte pro Arbeitstag jetzt, bei Zufriedenheit ${Math.round(p.sat)}</span></li>`;
  h+=`<li><em>${fmt(fut)}</em><span>Punkte pro Arbeitstag in zwei Wochen, bei Zufriedenheit ${Math.round(s2)} (${d>=.05?'+':d<=-.05?'−':'±'}${fmt(Math.abs(d))})</span></li>`}
 else if(!p.retired)h+=`<li><em>·</em><span>${LANG==='en'?`Without a job ${p.sex==='f'?'she':'he'} earns nothing. With a job ${p.sex==='f'?'she':'he'} would now work at ${e(p.sat)} % strength.`:`Ohne Arbeitsstelle verdient ${p.sex==='f'?'sie':'er'} nichts. Mit einer Stelle würde ${p.sex==='f'?'sie':'er'} jetzt mit ${e(p.sat)} % Kraft arbeiten.`}</span></li>`;return h}
let PRDO=0; // 5.83 (Finn): in jeder Personenliste (Leute, Haus-Bewohner, Arbeiter) steht, was die Person gerade macht (live über data-pdo)
function personRow(p){const open=openP===p.id,L=loadOf(p);let jb=p.kid?jobName(p)+(ageFr(p)<CAREMAX?' · betreut von '+careTxt(p,Math.floor(gNow()/24)%7,true):''):p.job?`${jobName(p)} · ${nDays(p)} ${nDays(p)===1?'Tag':'Tage'}`:jobName(p)+(L?` · ${L} ${L===1?'Tag':'Tage'} Kindergruppe`:'');
 if(LSORT==='frei'&&panel==='leute'&&!p.kid&&!p.retired){const f=freeOf(p);jb=`${f>=.05?'frei +'+fmt(f):f<=-.05?'zu viel '+fmt(-f):'genau ausgelastet'} · ${jb}`}
 if(LSORT==='edu'&&panel==='leute'&&p.train){const EN=LANG==='en',w=Math.max(1,p.train.until-curW());jb=`${EN?`learning ${tr(BT[p.train.k].job[0])}, ${w} ${w===1?'week':'weeks'} left`:`lernt ${eduName(p.train.k)}, noch ${w} ${w===1?'Woche':'Wochen'}`} · ${jb}`}
 if(LSORT==='ansehen'&&panel==='leute'&&!p.kid)jb=`${LANG==='en'?'Standing':'Ansehen'} ${statusOf(p)} · ${jb}`;
 if(LSORT==='wett'&&panel==='leute'){const D=DISC.find(d=>d.id===WDISC)||DISC[0],a=abil(p,D.id),t=talCap(p,D.id),EN=LANG==='en';jb=WMODE==='tal'?(EN?`Talent ${t} · now ${a}`:`Talent ${t} · jetzt ${a}`):(EN?`Now ${a} · talent ${t}`:`Jetzt ${a} · Talent ${t}`)}
 return`<div class="ppl"><button data-tog="${p.id}"><div class="av" style="background:${p.look.c}">${esc(p.first[0])}</div><div><b>${esc(p.first)} ${esc(p.sur)}, ${ageOf(p)}${p.sick?' · krank':''}</b><span>${esc(jb)}</span><span class="pdo" data-pdo="${p.id}">${esc(tr(doingOf(p)||''))}</span></div><div class="bar" title="Zufriedenheit"><i style="width:${p.sat}%;background:${satCol(p.sat)}"></i></div></button>${open?`<div class="row" style="margin:4px 0 0"><button class="btn light" data-gotop="${p.id}">📍 ${LANG==='en'?'Show on the map':'Auf der Karte zeigen'}</button>${typeof homeBtn==='function'?homeBtn(p):''}</div>`+detail(p):''}</div>`}
let DTAB='job',LSORT='haus',JOBPICK=null,LDIR=1,WDISC='holz',WMODE='now',WPICK=false;const OPENG=new Set();
const loadOf=p=>{if(p.job)return nDays(p);const dd=typeof dutyDays==='function'&&S.kgroups&&S.kgroups.length?dutyDays(p):[],ic=typeof icDays==='function'?icDays(p).filter(d=>!dd.includes(d)):[];return dd.length+Math.max(0,ic.length-(icDays(p).length?1:0))};
const freeOf=p=>tol(p)-loadOf(p);
function detail(p){const tp=tolParts(p),t=tol(p),nm=id=>{const q=S.p.find(x=>x.id===id);return q?esc(q.first):''},fam=S.p.filter(q=>q!==p&&q.fam===p.fam),pc=v=>`+${fmt(v)}`;
 const tabs=p.kid?[['sat','Laune'],['comp','Wettkampf'],['soc','Soziales']]:[['job','Beruf'],['sat','Laune'],['comp','Wettkampf'],['soc','Soziales']];
 let tb=tabs.some(x=>x[0]===DTAB)?DTAB:tabs[0][0];let h=`<div class="det"><div class="tabs dtabs">${tabs.map(([k,l])=>`<button data-dtab="${k}" class="${tb===k?'on':''}">${l}</button>`).join('')}</div>`;
 if(p.sick)h+=`<p style="color:var(--acc)">${['','Leicht','Ernsthaft','Schwer'][p.sick.sev]} krank, noch etwa ${Math.max(1,Math.ceil((p.sick.until-gNow())/24))} Tage. ${arztOn()?'Der Arzt kümmert sich.':'Ein Arzt würde helfen.'}</p>`;
 h+='<ul>';
 if(tb==='job'){
  {const jb=p.job&&byId(p.job),top=Object.keys(BT).filter(k=>BT[k].kind==='work'&&BT[k].job&&BT[k].rate>0).sort((a,c)=>aptOf(p,c)-aptOf(p,a)).slice(0,3);h+=`<li><em>${'★'.repeat(qualOf(p))||'·'}</em><span>Bildung: ${QW[qualOf(p)]} (bringt ${qualOf(p)*6} % mehr Leistung)</span></li>`;if(jb)h+=`<li><em>${dots3(aptOf(p,jb.type))}</em><span>Eignung für ${esc(DB(jb).n)}: ${Math.round((jobFit(p,jb)-1)*100)>=0?'+':''}${Math.round((jobFit(p,jb)-1)*100)} % Leistung</span></li>`;h+=`<li><em>·</em><span>Am besten geeignet für: ${top.map(k=>esc(BT[k].n)).join(', ')}</span></li>`}
  h+=`<li><em>${tp.job?'✓':'·'}</em><span>Traumberuf: ${esc(favName(p))}${reqMsg(p.fav)?` (${esc(reqMsg(p.fav))})`:''}</span></li>`;
  h+=`<li><em>${tp.edu?'✓':'·'}</em><span>Ausbildung: ${p.edu?esc(eduName(p.edu)):'keine'}${p.train?` · lernt gerade ${esc(eduName(p.train.k))} (noch ${Math.max(1,p.train.until-curW())} Wochen)`:''}</span></li>`;
  if(offName(p))h+=`<li><em>★</em><span>${offName(p)}: stärkt den eigenen Berufszweig im Dorf, arbeitet selbst aber etwas weniger (${Math.round((1-offMul(p))*100)} %).</span></li>`;
  const LD=loadOf(p),wk=7*(t-LD);h+=`<li><em>${fmt(t)}</em><span>Arbeitstage, die ${p.sex==='f'?'sie':'er'} gut verträgt · ${LD?(LANG==='en'?`${p.job?'works':'looks after children on'} ${LD} ${LD===1?'day':'days'} · `:`${p.job?'arbeitet an':'betreut Kinder an'} ${LD} ${LD===1?'Tag':'Tagen'} · `):''}Laune ${!LD?'steigt (keine Arbeit)':wk>.5?'steigt':wk<-.5?'sinkt':'bleibt stabil'}</span></li></ul>`;
  if(!p.retired){const ws=S.b.filter(b=>(DB(b).kind==='work'||DB(b).staff)&&built(b));
   {const jb=p.job&&byId(p.job);h+=`<div class="jobsel"><button class="btn ${JOBPICK===p.id?'':'light'}" data-jobpick="${p.id}">${jb?'Arbeitet in: <b>'+esc(DB(jb).n)+'</b>':'Arbeitsstelle wählen'} ${JOBPICK===p.id?'▲':'▼'}</button></div>`;
    if(JOBPICK===p.id){const ws=S.b.filter(b=>(DB(b).kind==='work'||DB(b).staff)&&built(b)).sort((a,c)=>((c.type===p.fav)-(a.type===p.fav))||(DB(a).n<DB(c).n?-1:1));
     h+='<div class="jobl">'+(p.job?`<button class="jobc" data-setjob="${p.id},0"><b>Keine Arbeit</b><span>Freie Zeit, die Laune steigt</span></button>`:'')+ws.map(b=>{const d=DB(b),n=workers(b).length,full=n>=slotsOf(b)&&p.job!==b.id,nq=d.qual===2&&p.edu!==b.type,cur=p.job===b.id,fav=b.type===p.fav;
      return`<button class="jobc${cur?' cur':''}${fav?' fav':''}" data-setjob="${p.id},${b.id}"${full||nq?' disabled':''}><b>${fav?'★ ':''}${esc(d.n)}</b><span>Eignung ${dots3(aptOf(p,b.type))} · ${n} von ${slotsOf(b)} Stellen${cur?' · arbeitet hier':full?' · voll':nq?' · Ausbildung nötig':d.qual&&p.edu===b.type?' · gelernt':d.qual?' · ohne Ausbildung schwächer':''}${fav?' · Traumberuf':''}</span></button>`}).join('')+'</div>'}}
   if(mschutz(p))h+=`<p style="color:var(--acc)">${LANG==='en'?`${p.preg?'Maternity leave before the birth':'Maternity leave after the birth'}: not working ${p.preg?`for about ${Math.max(1,p.preg.due-curW())} weeks until the birth`:`for about ${Math.max(1,p.ms-curW())} more weeks`}.`:`${p.preg?'Mutterschutz vor der Geburt':'Mutterschutz nach der Geburt'}: arbeitet ${p.preg?`etwa ${Math.max(1,p.preg.due-curW())} Wochen bis zur Geburt`:`noch etwa ${Math.max(1,p.ms-curW())} Wochen`} nicht.`}</p>`;
   if(isTeen(p))h+=`<p>Mit ${ageOf(p)} geht ${p.sex==='f'?'sie':'er'} unter der Woche zur Schule und darf nur am Wochenende aushelfen. Mit 18 ist ${p.sex==='f'?'sie':'er'} volljährig.</p>`;
   if(p.job){const dd=dutyDays(p),ic=icDays(p);h+=`<div class="row wdays">${wdBtns(p)}</div>${wdNote(p)}${wdLegend()}<p>${LANG==='en'?`${nDays(p)} working days a week${dd.length?`, ${dd.length} of them with the childcare group's children (they count as working days)`:''}${ic.length?`. On ${ic.length} ${ic.length===1?'day':'days'} ${p.sex==='f'?'she stays with her':'he stays with his'} own children according to the care plan (♥ one of these days does not count as a working day)`:''}. Tap to switch a day.`:`${nDays(p)} Arbeitstage pro Woche${dd.length?`, davon ${dd.length} mit den Kindern der Kindergruppe (zählen als Arbeitstag)`:''}${ic.length?`. An ${ic.length} ${ic.length===1?'Tag':'Tagen'} bleibt ${p.sex==='f'?'sie':'er'} laut Betreuungsplan bei den eigenen Kindern (♥ ein Tag davon zählt nicht als Arbeitstag)`:''}. Antippen schaltet einen Tag um.`}</p>`;
    const PR=[0,1,2,3,4,5,6].map(k=>careCalcC(k).prob.filter(x=>x.p===p&&!x.tmp)),lo=[0,1,2,3,4,5,6].filter(k=>PR[k].some(x=>!(x.sick||x.ill||x.vert))),ls=[0,1,2,3,4,5,6].filter(k=>PR[k].some(x=>x.sick||x.ill||x.vert));if(ls.length){const x=PR[ls[0]].find(x=>x.sick||x.ill||x.vert),EN=LANG==='en',dd=ls.map(k=>WD[k]).join(', '),n=esc(p.first),many=aptMem(x.h,x.ai).filter(a=>!a.kid&&!isTeen(a)&&!a.sick).length>1,kn=x.kids.map(k=>esc(k.first)).join(EN?' and ':' und ');
     h+=`<p style="color:#3d5a8a"><b>${EN?'Due to illness':'Wegen Krankheit'}:</b> `+(EN?`On ${dd} ${x.sick?`${n} stays with the sick child (${kn}) and misses work.${many?' It was drawn by lot between the parents.':''}`:x.ill?`${n} stands in for ${esc(x.ill.first)}, who is sick, and misses work.`:`${n} stands in for ${esc(x.vert.first)} in the child group and misses work.`} This sorts itself out.`:`Am ${dd} ${x.sick?`bleibt ${n} beim kranken Kind (${kn}) und fehlt bei der Arbeit.${many?' Das Los hat zwischen den Eltern entschieden.':''}`:x.ill?`vertritt ${n} ${esc(x.ill.first)}, ${x.ill.sex==='f'?'die':'der'} krank ist, und fehlt bei der Arbeit.`:`springt ${n} in der Kindergruppe für ${esc(x.vert.first)} ein und fehlt bei der Arbeit.`} Das regelt sich von selbst.`)+`</p>`}if(lo.length)h+=`<p style="color:var(--acc)">${LANG==='en'?`<b>Care problem:</b> On ${lo.map(k=>tr(WD[k])).join(', ')} all adults in the house work. It was drawn by lot: ${esc(p.first)} stays with the children and cannot work. Remedy: spread the working days differently or join a childcare group (People → Children).`:`<b>Aufsichtsproblem:</b> Am ${lo.map(k=>WD[k]).join(', ')} arbeiten alle Erwachsenen im Haus. Das Los hat entschieden: ${esc(p.first)} bleibt bei den Kindern und kann nicht arbeiten. Abhilfe: Arbeitstage anders verteilen oder eine Kindergruppe (Leute → Kinder).`}</p>`}
   else if(!isTeen(p)){const dd=dutyDays(p),ic=icDays(p);h+=`<div class="row wdays">${wdBtns(p)}</div>${wdNote(p)}${wdLegend()}<p>${LANG==='en'?(dd.length||ic.length?`${dd.length?`${dd.length} ${dd.length===1?'day':'days'} with the children of the childcare group. `:''}${ic.length?`${ic.length} ${ic.length===1?'day':'days'} with their own children according to the care plan (♥ one of them does not count). `:''}This counts as work, even without a job.`:'No job. '+(p.sex==='f'?'She':'He')+' can still take days in a childcare group (People → Children).'):dd.length||ic.length?`${dd.length?`${dd.length} ${dd.length===1?'Tag':'Tage'} mit den Kindern der Kindergruppe. `:''}${ic.length?`${ic.length} ${ic.length===1?'Tag':'Tage'} laut Betreuungsplan bei den eigenen Kindern (♥ ein Tag davon zählt nicht). `:''}Das zählt als Arbeit, auch ohne Arbeitsstelle.`:'Ohne Arbeitsstelle. Für eine Kindergruppe kann '+(p.sex==='f'?'sie':'er')+' trotzdem Tage übernehmen (Leute → Kinder).'}</p>`}}
  else h+='<p>Im Ruhestand.</p>'}
 else if(tb==='sat'){h+=`<li><em>${Math.round(p.sat)}</em><span>Zufriedenheit ${p.sat>=65?'gut':p.sat>=40?'mittel':'schlecht'}</span></li>`;
  if(p.kid){const a=ageOf(p);h+=`<li><em>${a}</em><span>${LANG==='en'?`years old · ${a<CAREMAX?'needs someone to look after them: kindergarten, childcare group or family':a<16?`may work a little in ${16-a} ${16-a===1?'year':'years'}, comes of age at 18`:''}`:`Jahre alt · ${a<CAREMAX?'braucht jemanden, der aufpasst: Kindergarten, Kindergruppe oder Familie':a<16?`darf in ${16-a} ${16-a===1?'Jahr':'Jahren'} ein wenig arbeiten, mit 18 ist ${p.sex==='f'?'sie':'er'} volljährig`:''}`}${typeof cpHtml==='function'&&a<18?cpHtml(p):''}</span></li>`}
  else{h+=`<li><em>3</em><span>Drei Arbeitstage verträgt jede und jeder. Ein gutes Leben bringt bis zu +2 (jetzt ${pc(tp.com)}), Feste bis zu +1 (jetzt ${pc(tp.fest)}).</span></li>`;
   h+=`<li><em>${tp.int>=.6?'✓':tp.int?'½':'·'}</em><span>Mag Einrichtung <span class="tag" style="background:${STY[pStil(p)].c}">${STY[pStil(p)].n}</span> · ${tp.n} passende Stücke zu Hause (${pc(tp.int)})</span></li>`;
   h+=`<li><em>${tp.soc>=.4?'✓':tp.soc?'½':'·'}</em><span>Wichtig: ${p.social==='Familie'?(tp.soc?'Familie, und sie ist da':'Familie, lebt aber allein'):`Freunde, hat ${p.friends.length}`} (${pc(tp.soc)})</span></li>`;
   h+=`<li><em>${tp.job?'✓':'·'}</em><span>Traumberuf (${pc(tp.job)}) · Ausbildung passt (${pc(tp.edu)})</span></li>`;
   const bd=bedOf(p);if(bd)h+=`<li><em>${bd.lvl}</em><span>Schläft auf: ${BEDL[bd.lvl][0]}${bd.o.length>1?' (Ehebett)':''} (${pc(tp.bed)})</span></li>`;
   h+=`<li><em>${tp.fest>=.5?'✓':tp.fest?'½':'·'}</em><span>Festschwung ${pc(tp.fest)}${tp.fest?`, verfliegt in etwa ${Math.ceil(tp.fest*28/7)} Wochen`:' · ein Fest bringt ihn zurück'}</span></li>`;
   h+=`<li><em>${Math.round((p.spend||.17)*100)}%</em><span>${p.spend>=.2?'Lebt freigiebig':p.spend<=.13?'Lebt sparsam':'Lebt bescheiden'}: so viel vom Lohn geht für Essen und Alltag drauf.</span></li>`;h+=satMoneyHtml(p)}
  h+='</ul>'}
 else if(tb==='comp'){h+='</ul>';if(ageOf(p)<8)h+='<p>Noch zu jung für Wettkämpfe.</p>';else{h+=`<table class="skt"><tr><th></th><th>jetzt</th><th>Talent</th><th>Training</th></tr>${discs().map(D=>`<tr><td>${D.n}</td><td><b>${abil(p,D.id)}</b></td><td>${talCap(p,D.id)}</td><td>${Math.round(((p.sk||{})[D.id]||0)*100)} %</td></tr>`).join('')}</table>`;
   h+=`<p>${p.wins?`${p.wins} ${p.wins===1?'Sieg':'Siege'}. `:''}${groundOf(p)?`Übt am ${esc(DB(groundOf(p)).n)}.`:'Übt gerade nirgends.'}</p>`}}
 else{const rel=[];if(p.partner)rel.push(['Partner',nm(p.partner)]);const fk=fam.filter(q=>q.id!==p.partner);if(fk.length)rel.push(['Familie',fk.map(q=>esc(q.first)).join(', ')]);
  const rl=relsOf(p);if(rl.length)rel.push(['Verwandte',rl.map(r=>`${esc(r.p.first)} (${r.t})`).join(', ')]);rel.push(['Freunde',`${p.friends.map(nm).filter(Boolean).join(', ')||'noch keine'} <span class="lt">(${p.friends.length} von höchstens ${frCap(p)}${frShy(p)<.5?', tut sich schwer mit neuen Freunden':frCap(p)>=6?', sehr gesellig':''}${p.friends.length>=frCap(p)?', hat keinen Platz für neue Freunde':''})</span>`]);
  h+=rel.map(([k,v])=>`<li><em>·</em><span><b>${k}:</b> ${v}</span></li>`).join('')+`<li><em>·</em><span>Wichtig ist ${p.sex==='f'?'ihr':'ihm'}: ${p.social==='Familie'?'Familie':'Freunde'}</span></li>`+socExtra(p)+'</ul>'+wishHtml(p)}
 return h+'</div>'}
