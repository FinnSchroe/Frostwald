for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);const b=byId(roomB);if(!b)return;let x;
 if(G('[data-rebuild]')){if(b.burn&&rebuildB(b)){toast(`${DB(b).n} wird wieder aufgebaut.`);const c=bCenter(b);puff(c[0],c[1]-10,16);closePanel()}return}
 if(x=G('[data-fwadd]')){b.mem=b.mem||[];if(b.mem.length<FW_MAX)b.mem.push(+x.dataset.fwadd);save();rerender();return}
 if(x=G('[data-fwrem]')){b.mem=(b.mem||[]).filter(id=>id!==+x.dataset.fwrem);save();rerender();return}
 if(G('[data-fwup]')){const nx=FW_LV[(b.fwl||0)+1];if(nx&&pay(Math.round(nx.p*priceI()))){b.fwl=(b.fwl||0)+1;toast(`Die Feuerwehr hat jetzt: ${nx.n}.`);save();rerender()}return}});

// ===================== Freundschaften: Nachbarn, Kollegen, Schul- und Kindergartenkinder, Vereine =====================
const FRMAX=p=>frCap(p);
function frCtx(){const hs=S.b.filter(b=>DB(b).kind==='house'&&built(b)),res=new Map(),near=new Map(),job=new Map(),care=new Map(),trm=new Map(),tr=new Map();
 for(const p of S.p){if(p.home!=null){if(!res.has(p.home))res.set(p.home,[]);res.get(p.home).push(p)}if(p.job!=null){if(!job.has(p.job))job.set(p.job,[]);job.get(p.job).push(p)}const cb=typeof CAREB!=='undefined'&&CAREB.get(p.id);if(cb!=null&&cb!==false){if(!care.has(cb))care.set(cb,[]);care.get(cb).push(p)}}
 for(const h of hs){const L=[];for(const h2 of hs)if(Math.hypot(h2.x-h.x,h2.y-h.y)<=7)for(const q of res.get(h2.id)||[])L.push(q);near.set(h.id,L)}
 for(const b of S.b)if(b.tr&&b.tr.length){const ms=b.tr.map(id=>S.p.find(q=>q.id===id)).filter(Boolean);trm.set(b.id,ms);for(const q of ms){if(!tr.has(q.id))tr.set(q.id,[]);tr.get(q.id).push(b.id)}}
 return{near,job,care,trm,tr,pool:S.p.filter(p=>ageOf(p)>=4)}}
function frCand(p,C){const a=ageOf(p),out=[];const add=(q,w,why)=>{if(!q||q===p||q.fam===p.fam||q.partner===p.id||p.friends.includes(q.id)||(q.friends||[]).length>=FRMAX(q))return;const b=ageOf(q);if(b<4)return;
  if(Math.min(a,b)<16?Math.abs(a-b)>3:Math.abs(a-b)>Math.max(8,Math.min(a,b)*.35))return;out.push([q,w,why])};
 for(const q of C.near.get(p.home)||[])add(q,3,'n');if(p.job!=null)for(const q of C.job.get(p.job)||[])add(q,3,'j');
 const cb=typeof CAREB!=='undefined'&&CAREB.get(p.id);if(cb!=null&&cb!==false)for(const q of C.care.get(cb)||[])add(q,5,'c');
 for(const t of C.tr.get(p.id)||[])for(const q of C.trm.get(t)||[])add(q,3,'v');
 for(let k=0;k<4;k++)add(C.pool[(rnd()*C.pool.length)|0],1,'d');return out}
const FRWHY={n:'als Nachbarn',j:'bei der Arbeit',c:'in der Gruppe',v:'im Verein',d:'im Dorf'};
function frSym(){const ids=new Map(S.p.map(p=>[p.id,p]));for(const p of S.p){p.friends=[...new Set((p.friends||[]).filter(id=>ids.has(id)&&id!==p.id))];for(const id of p.friends){const q=ids.get(id);q.friends=q.friends||[];if(!q.friends.includes(p.id))q.friends.push(p.id)}}}
function frForm(silent){frSym();const C=frCtx();let nn=0;
 for(const p of S.p){p.friends=p.friends||[];if(ageOf(p)<4||p.friends.length>=FRMAX(p))continue;const pr=.1*frShy(p)/(1+p.friends.length*.7);if(rnd()>=pr)continue;
  const cs=frCand(p,C);if(!cs.length)continue;const tot=cs.reduce((s,c)=>s+c[1],0);let r=rnd()*tot,pick2=cs[0];for(const c of cs){r-=c[1];if(r<=0){pick2=c;break}}
  const[q,,why]=pick2;q.friends=q.friends||[];if(befriend(p,q)){nn++;if(!silent&&nn<=2&&rnd()<.25)news(`${p.first} und ${q.first} haben sich ${FRWHY[why]} angefreundet.`)}}
 return nn}
function frSeed(){if(!S||S.frV)return;S.frV=1;for(let k=0;k<28;k++)frForm(true)}
// Ältere Spielstände: Freundschaften über Altersgrenzen hinweg einmalig lösen
function frAgeMig(){if(!S||S.frAV)return;S.frAV=1;const by=new Map(S.p.map(p=>[p.id,p]));for(const p of S.p){p.friends=p.friends.filter(id=>{const q=by.get(id);return q&&frAgeOK(p,q)})}}
// Ältere Spielstände: zu viele Freunde auf das persönliche Maximum kürzen (immer beidseitig)
function frTrim(){if(!S||S.frcV)return;S.frcV=1;frSym();const by=new Map(S.p.map(p=>[p.id,p]));for(const p of [...S.p].sort((a,b)=>hsh(a.id,93)-hsh(b.id,93))){let n=0;while(p.friends.length>frCap(p)&&n++<40){const fs=p.friends.map(id=>by.get(id)).filter(Boolean).sort((a,b)=>(b.friends.length-frCap(b))-(a.friends.length-frCap(a)));const q=fs[0];if(!q){p.friends=p.friends.slice(0,frCap(p));break}p.friends=p.friends.filter(id=>id!==q.id);q.friends=q.friends.filter(id=>id!==p.id)}}}
// Kinder bringen beim Zuzug kein unmögliches Alter mit: Eltern sind bei der Geburt mindestens 19
function kidAgeFix(list){const W=curW();for(const k of list){if(!k.kid)continue;const par=S.p.filter(q=>!q.kid&&q.fam===k.fam&&q.home===k.home&&!q.rel&&q.id!==k.id&&ageOf(q)>=18);if(!par.length)continue;
  const yb=Math.max(...par.map(q=>q.born)),need=yb+19*52;if(k.born<need)k.born=Math.min(W,need+((hsh(k.id,5)*40)|0))}}
{const o=family3;family3=function(h,i,o2){const out=o(h,i,o2);try{kidAgeFix(out)}catch(e){}return out}}
function kidAgeMig(){if(!S||S.kaV)return;S.kaV=1;kidAgeFix(S.p.filter(p=>p.kid))}
{const o=daily;daily=function(day){o(day);try{if(!S.frV)frSeed();if(!S.frAV)frAgeMig();if(!S.frcV)frTrim();if(!S.kaV)kidAgeMig();if(S.simGh==null||day%2===0)frForm(S.simGh!=null)}catch(e){}}}
try{frSeed();frAgeMig();frTrim();kidAgeMig()}catch(e){}

// Gemeinsam unterwegs: Spaziergänge unter Freunden, Kinder besuchen Freunde zum Spielen
let FRP={k:''};
function frPlan(day){const k=day+':'+S.p.length+':'+netVer;if(FRP.k===k)return FRP;const dow=day%7,we=dow>=5,walk=new Map(),kv=new Map(),used=new Set();
 for(const p of S.p){if(used.has(p.id)||ageOf(p)<14||p.sick||!(p.friends||[]).length)continue;if(hsh(p.id*3+day,41)>=(we?.09:.05))continue;
  const f=S.p.find(q=>q.id===p.friends[(hsh(p.id,day+43)*p.friends.length)|0]);if(!f||used.has(f.id)||f.sick||ageOf(f)<14)continue;const hm=byId(p.home);if(!hm)continue;
  const R=ROADS.filter(i=>Math.hypot(tX(i)-hm.x,tY(i)-hm.y)<10);if(R.length<4)continue;const c=[hm.x,hm.y],pts=[];const n=5;for(let j=0;j<n;j++){const want=j/n*6.283+hsh(p.id,day)*6.283;let best=null,bd=1e9;for(const i of R){const an=Math.atan2(tY(i)-c[1],tX(i)-c[0]),d=Math.abs(Math.atan2(Math.sin(an-want),Math.cos(an-want)))*3-Math.hypot(tX(i)-c[0],tY(i)-c[1])*.15;if(d<bd){bd=d;best=i}}if(best!=null&&!pts.includes(best))pts.push(best)}
  if(pts.length<3)continue;const t0=we?(SEA===0?13.5:14)+hsh(p.id,day+44)*1.5:(SEA===0?16.2:17.7),t1=t0+(we?1.75:1.25);const w={a:p.id,b:f.id,t0,t1,r:pts.map(i=>[tX(i),tY(i)])};walk.set(p.id,w);walk.set(f.id,w);used.add(p.id);used.add(f.id)}
 for(const p of S.p){if(!p.kid||ageOf(p)<5||ageOf(p)>13||kv.has(p.id)||!(p.friends||[]).length)continue;if(hsh(p.id*7+day,47)>=(we?.3:.2))continue;
  const f=S.p.find(q=>q.id===p.friends[(hsh(p.id,day+48)*p.friends.length)|0]);if(!f||!f.kid||kv.has(f.id)||f.home===p.home)continue;const fh=byId(f.home);if(!fh||!fh.ent||!built(fh))continue;
  const t0=we?10+hsh(p.id,day)*4:14.6,t1=t0+(we?2.2:2.4);kv.set(p.id,{h:fh.id,t0,t1,host:false,hid:f.id});kv.set(f.id,{h:fh.id,t0,t1,host:true})}
 FRP={k,walk,kv};return FRP}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const h=g%24;const k=r&&typeof r.key==='string'?r.key:'';const day=Math.floor(g/24);
 if(!/^(h\d|m\d|y\d|play|vk|v\d)/.test(k)||p.sick)return r;let P;try{P=frPlan(day)}catch(e){return r}
 const w=P.walk.get(p.id);if(w&&h>=w.t0&&h<w.t1&&!badWx(g)){const i=Math.floor((h-w.t0)*4)%w.r.length,t=w.r[i];return{key:'wk'+w.a+'_'+i,tile:t,anim:'chat'}}
 const v=P.kv.get(p.id);if(v&&h>=v.t0&&h<v.t1&&/^(h\d|play|vk|y\d)/.test(k)){const fh=byId(v.h);if(fh&&fh.ent){if(!badWx(g)&&!(SEA===0&&h>16.3)){const sp=yardSpots(fh,true);return{key:'kv'+fh.id,tile:fh.ent,anim:'play',roam:sp.length?sp:homeSpots(fh),host:v.host?null:[v.hid]}}return v.host?r:{key:'v'+fh.id,tile:fh.ent,hide:true,host:[v.hid]}}}
 return r}}

// ===================== Schäferei: Hüten im Wald, Hütehunde, Nächte draußen =====================
const DOGMAX=3,dogPrice=()=>Math.round(45*priceI());
const herdAn=b=>(b.animals||[]).map((a,k)=>[a,k]).filter(([a])=>a.t==='schaf'||a.t==='ziege').slice(0,12);
const shepOf=b=>S.p.find(p=>p.job===b.id&&!p.sick&&!p.retired);
const HSPC=new Map();
function herdSpots(b){const k=b.id+':'+netVer+':'+S.b.length+':'+SEA;const c=HSPC.get(b.id);if(c&&c.k===k)return c.s;const e=b.ent;if(!e){HSPC.set(b.id,{k,s:[]});return[]}
 const ok=i=>ELEV[i]===0&&!TREE[i]&&!TT[i]&&(!OCC[i]||S.b.some(x=>x.id===OCC[i]&&x.type==='koppel'));const si=ix(...e),seen=new Set([si]),q=[si],cand=[];
 for(let n=0;n<q.length&&n<1600;n++){const c=q[n],x=tX(c),y=tY(c);if(Math.hypot(x-e[0],y-e[1])>15)continue;let tr=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(inMap(x+dx,y+dy)&&TREE[ix(x+dx,y+dy)])tr++;if(tr>=3&&!ROAD[c]&&!OCC[c])cand.push([x,y,tr]);
  for(const[a,d]of NB){const nx=x+a,ny=y+d;if(!inMap(nx,ny))continue;const ni=ix(nx,ny);if(!seen.has(ni)&&(ok(ni)||ROAD[ni])){seen.add(ni);q.push(ni)}}}
 cand.sort((u,v)=>v[2]-u[2]||hsh(u[0],u[1])-hsh(v[0],v[1]));const s=[];for(const c of cand){if(s.every(o=>Math.hypot(o[0]-c[0],o[1]-c[1])>=3))s.push(c);if(s.length>=8)break}
 const out=s.map(c=>[c[0]+.5,c[1]+.5]);HSPC.set(b.id,{k,s:out});return out}
function herdDay(b,day){if(SEA===0||!herdAn(b).length||!b.ent||!built(b)||b.dec)return null;if(hsh(b.id*7,day)>=.7||badWx(day*24+11))return null;const sp=herdSpots(b);if(sp.length<2)return null;
 const night=(b.dogs||[]).length>=2&&(SEA===1||SEA===2)&&hsh(b.id*11,day)<.45&&!badWx(day*24+22);return{sp,night,ns:sp[(hsh(b.id,day+3)*sp.length)|0]}}
const pastSpot=b=>{const ps=pastures(b);const k=ps[0];return k?[k.x+1.5,k.y+1]:[b.ent[0]+.5,b.ent[1]+.5]};
// Wo ist die Herde gerade? mode: out (mit Schäfer unterwegs), settle (zum Nachtplatz), night (allein mit den Hunden), fetch (Schäfer holt sie), ret (zurück zur Koppel)
function herdNow(b,g){const h=g%24,day=Math.floor(g/24);const y=herdDay(b,day-1),d=herdDay(b,day);
 if(y&&y.night&&h<7.4)return{mode:'night',at:y.ns,D:y};if(y&&y.night&&h<8.3)return{mode:'fetchw',at:y.ns,D:y};if(y&&y.night&&h<9.2)return{mode:'ret',D:y};
 if(!d)return null;if(h>=9.3&&h<15.5)return{mode:'out',D:d};if(h>=15.5&&h<16.4)return d.night?{mode:'settle',at:d.ns,D:d}:{mode:'ret',D:d};if(d.night&&h>=16.4)return{mode:'night',at:d.ns,D:d};return null}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(p.kid||p.job==null)return r;const b=byId(p.job);if(!b||b.type!=='schaefer'||shepOf(b)!==p)return r;const k=r&&typeof r.key==='string'?r.key:'';
 if(!/^(w\d|h\d|m\d|y\d|v\d)/.test(k)&&k!=='')return r;const H=herdNow(b,g);if(!H)return r;
 if(H.mode==='out')return{key:'hw'+b.id,tile:b.ent,roam:H.D.sp};if(H.mode==='settle'||H.mode==='fetchw')return{key:'hn'+b.id,tile:b.ent,roam:[H.at]};if(H.mode==='ret')return{key:'hr'+b.id,tile:b.ent,roam:[pastSpot(b)]};return r}}
const HRV=new Map();let HRVT=0;
function inHerd(b,k){const v=HRV.get(b.id);return!!(v&&v.on&&v.ks.has(k))}
function herdUpd(t){const dt=clamp(t-HRVT,0,.25);HRVT=t;const g=gNow();for(const b of S.b){if(b.type!=='schaefer')continue;let v=HRV.get(b.id);if(!v){v={on:false,ks:new Set(),sh:[],dg:[],ax:0,ay:0};HRV.set(b.id,v)}
  const H=herdNow(b,g),an=herdAn(b),sp=shepOf(b),a=sp&&A.get(sp.id);let anc=null,lead=false;
  if(H){if(H.mode==='night'||H.mode==='fetchw'&&!(a&&!a.hide&&a.key==='hn'+b.id&&Math.hypot(a.x-H.at[0],a.y-H.at[1])<1.5))anc=H.at;
   else if(a&&!a.hide&&/^h[wnr]/.test(a.key||'')&&a.key.slice(2)===String(b.id)){anc=[a.x,a.y];lead=true;if(H.mode==='ret'&&!a.path.length&&!a.rp&&Math.hypot(a.x-pastSpot(b)[0],a.y-pastSpot(b)[1])<1.2)anc=null}
   else if(H.mode==='fetchw')anc=H.at}
  if(!anc||!an.length){v.on=false;v.ks=new Set();v.sh=[];continue}
  if(!v.on){v.on=true;v.sh=an.map((x,i)=>({x:anc[0]+(hsh(i,b.id)-.5)*1.5,y:anc[1]+(hsh(b.id,i)-.5)*1.5,f:1,mv:false}))}
  v.ks=new Set(an.map(x=>x[1]));while(v.sh.length<an.length)v.sh.push({x:anc[0],y:anc[1],f:1,mv:false});v.sh.length=an.length;v.ax=anc[0];v.ay=anc[1];v.lead=lead;v.night=H.mode==='night';
  const sl=v.night||H.mode==='fetchw';v.sh.forEach((s,i)=>{const ang=hsh(i,b.id*3)*6.283+(sl?t*.02:0),rr=.55+hsh(b.id,i*5)*(sl?1.1:1.3),gx=anc[0]+Math.cos(ang)*rr-(lead?.6:0),gy=anc[1]+Math.sin(ang)*rr*.8-(lead?.4:0);
   const dx=gx-s.x,dy=gy-s.y,d=Math.hypot(dx,dy);if(d>9){s.x=gx;s.y=gy;s.mv=false;return}if(d>.15){const st=Math.min(d,(lead?1.3:.35)*dt*(1+d*.3));s.x+=dx/d*st;s.y+=dy/d*st;s.mv=true;const sx=(dx-dy)*MIRV;if(Math.abs(sx)>.02)s.f=sx>0?1:-1}else s.mv=false})}}
// Hunde: draußen bei der Herde, sonst tagsüber am Hof
function dogPos(b,x,i,t,v){const g=gNow(),h=g%24;if(v&&v.on){const ang=t*(v.night?.12:.6)*(i%2?1:-1)+i*2.1,rr=v.night?1.9+.3*Math.sin(t*.3+i):1.7+.5*Math.sin(t*.7+i);return{x:v.ax+Math.cos(ang)*rr,y:v.ay+Math.sin(ang)*rr*.8,mv:!v.night||Math.sin(t*.2+i)>.6,f:Math.sin(ang)>0?1:-1}}
 if(h<6.5||h>=20||!b.ent)return null;const w=wanderPos(x.id*13,t*.7,-1.4,1.4,-1.2,1.2),c=pastSpot(b);return{x:c[0]+w[0]*.9,y:c[1]+w[1]*.7,mv:w[3],f:w[2]}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);herdUpd(t);for(const b of S.b){if(b.type!=='schaefer')continue;const v=HRV.get(b.id),an=herdAn(b);
  if(v&&v.on)v.sh.forEach((s,i)=>{if(!vis(s.x,s.y,20))return;const c=W2(s.x,s.y),A0=an[i];if(!A0)return;ob.push([s.x+s.y-.5,()=>animal(ctx,A0[0].t,c[0],c[1],.75,v.night?0:t,i+b.id,s.f*MIRV,s.mv)])});
  (b.dogs||[]).forEach((x,i)=>{const q=dogPos(b,x,i,t,v);if(!q||!vis(q.x,q.y,20))return;const c=W2(q.x,q.y);ob.push([q.x+q.y-.5,()=>drawDog(ctx,c[0],c[1],q.f*MIRV,q.mv,t,x.col)])})}}}
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(b.type!=='schaefer'||!r.m)return r;const n=(b.dogs||[]).length;if(n){r.m*=1+.05*n;r.f.push(`${n} ${n===1?'Hütehund':'Hütehunde'}: +${5*n} %`)}return r}}
function dogHtml(b){const ds=b.dogs||[],H=herdNow(b,gNow());let h=`<h3>Hütehunde (${ds.length} von ${DOGMAX})</h3><div class="kasse"><b>${H?H.mode==='night'?'Die Herde übernachtet im Wald, die Hunde passen auf.':H.mode==='out'||H.mode==='settle'||H.mode==='ret'||H.mode==='fetchw'?'Die Herde ist mit dem Schäfer unterwegs.':'Die Herde ist auf der Koppel.':'Die Herde ist auf der Koppel.'}</b><p>An manchen Tagen zieht der Schäfer mit Schafen und Ziegen durch die Wälder in der Nähe. Jeder Hund bringt +5 % Leistung. Ab zwei Hunden bleibt die Herde im Frühling und Sommer auch mal eine Nacht draußen: Die Hunde passen auf, am Morgen holt der Schäfer sie ab.</p></div>`;
 for(const x of ds)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>🐕 ${esc(x.n)}</b><span>Hütehund</span></div><button class="btn light mini" data-dogsell="${x.id}">Verkaufen · +${Math.round(dogPrice()/3)}</button></div>`;
 if(ds.length<DOGMAX)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Hütehund</b><span>+5 % Leistung${ds.length===1?' · mit dem zweiten Hund kann die Herde auch nachts draußen bleiben':''}</span></div><button class="btn" data-dogbuy${S.pts<dogPrice()?' disabled':''}>${dogPrice()}</button></div>`;return h}
{const o=renderRoomSide;renderRoomSide=function(){o();const b=byId(roomB);if(b&&b.type==='schaefer'&&roomTab==='wt'&&!$('room').hidden)$('rB').insertAdjacentHTML('beforeend',dogHtml(b))}}
for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);const b=byId(roomB);if(!b||b.type!=='schaefer')return;let x;
 if(G('[data-dogbuy]')){b.dogs=b.dogs||[];if(b.dogs.length<DOGMAX&&pay(dogPrice())){const used=new Set([...(S.pets||[]).map(q=>q.n),...S.b.flatMap(q=>(q.dogs||[]).map(d=>d.n))]),nm=['Hasso','Senta','Treff','Asta','Rex','Bello','Lux','Nero','Flocki','Wolf'].filter(n=>!used.has(n));b.dogs.push({id:S.nid++,n:pick(nm.length?nm:['Hasso']),col:pick(['#3a2a22','#8a5a36','#c9a46a','#2b2238'])});toast('Ein neuer Hütehund für die Schäferei.');save();rerender()}return}
 if(x=G('[data-dogsell]')){const id=+x.dataset.dogsell;if((b.dogs||[]).some(d=>d.id===id)){b.dogs=b.dogs.filter(d=>d.id!==id);S.pts+=Math.round(dogPrice()/3);updHud();save();rerender()}return}});

// ===================== Fachkräfte anwerben: Gesuchte Berufe kommen auf eine Warteliste, Zuzügler bringen sie oft mit =====================
const jwCost=n=>Math.round(55*priceI()*n*(1+.2*(n-1)));
const qualFree=t=>S.p.filter(p=>!p.kid&&!p.retired&&!p.job&&p.edu===t&&ageOf(p)>=18&&!p.sick);
const jwFor=b=>(S.jwl||[]).filter(e=>e.b===b.id).reduce((s,e)=>s+e.n,0);
function jwNeed(b){const q=workers(b).filter(p=>p.edu===b.type).length;return Math.max(0,slotsOf(b)-q-jwFor(b))}
function jwHtml(b){const d=DB(b);if(!d.qual)return'';const fr=qualFree(b.type),need=jwNeed(b),wl=jwFor(b),job=BT[b.type].job[0];
 let h=`<div class="kasse"><b>Fachkräfte: ${esc(job)}</b><p>${d.qual===2?'Hier arbeitet nur, wer die Ausbildung hat.':'Ohne Ausbildung arbeitet man hier nur mit halber Kraft.'} Ausbilden an der Schule dauert Wochen. Schneller geht es mit einer Anzeige: Der Beruf kommt auf die Warteliste, Zuzügler bringen ihn dann oft mit.</p>`;
 if(wl)h+=`<p><b>Gesucht: ${wl} ${wl===1?'Person':'Leute'}.</b> Reihenfolge unter Leute → Warteliste.</p>`;
 if(fr.length)h+=`<p>Im Dorf ${fr.length===1?'ist':'sind'} ${fr.length} ${fr.length===1?'Person':'Leute'} mit dieser Ausbildung ohne Arbeit: ${fr.slice(0,4).map(p=>esc(pName(p))).join(', ')}. Sie stehen unten zum Einstellen.</p>`;
 else if(need>0)h+=`<div class="row sortr"><b>Anwerben:</b>${[1,2,3,4,5].filter(n=>n<=need).map(n=>`<button class="btn light mini" data-jwadd="${n}"${S.pts<jwCost(n)?' disabled':''}>${n} ${n===1?'Person':'Leute'} · ${jwCost(n)}</button>`).join('')}</div>`;
 else if(!wl)h+='<p>Alle Stellen sind mit ausgebildeten Leuten besetzt.</p>';return h+'</div>'}
{const o=renderRoomSide;renderRoomSide=function(){o();const b=byId(roomB);if(!b||$('room').hidden||!DB(b).qual||roomTab!=='wp')return;const tb=$('rB').querySelector('.tabs');const h=jwHtml(b);if(tb)tb.insertAdjacentHTML('afterend',h);else $('rB').insertAdjacentHTML('afterbegin',h)}}
for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const x=e.target.closest('[data-jwadd]');if(!x)return;const b=byId(roomB);if(!b||!DB(b).qual)return;const n=Math.min(+x.dataset.jwadd,jwNeed(b));if(n<1)return;
 if(!pay(jwCost(n)))return;S.jwl=S.jwl||[];S.jwl.push({id:S.nid++,t:b.type,b:b.id,n,c:jwCost(n),at:curW()});toast(`Anzeige aufgegeben: ${n} ${n===1?'Person':'Leute'} gesucht.`);save();rerender()});
// Zuzug: Die erste erwachsene Person bringt mit hoher Wahrscheinlichkeit einen gesuchten Beruf mit, eher einen weiter oben auf der Liste
function jwArrive(out){const L=(S.jwl||[]).filter(e=>e.n>0);if(!L.length)return;const ad=out.filter(p=>!p.kid&&ageOf(p)>=19&&ageOf(p)<58);if(!ad.length)return;
 for(const p of ad.slice(0,2)){const L2=(S.jwl||[]).filter(e=>e.n>0);if(!L2.length)break;if(rnd()>=(p===ad[0]?.75:.25))continue;const w=L2.map((e,i)=>1/(1+i*.8)),tot=w.reduce((s,v)=>s+v,0);let r=rnd()*tot,e=L2[0];for(let i=0;i<L2.length;i++){r-=w[i];if(r<=0){e=L2[i];break}}
  p.edu=e.t;e.n--;e.c=Math.round((e.c||0)*e.n/(e.n+1));const b=byId(e.b);let txt=`${p.first} ${p.sur} ist ${BT[e.t].job[p.sex==='f'?1:0]}`;
  if(b&&built(b)&&workers(b).length<slotsOf(b)&&!isTeen(p)){p.job=b.id;p.wd=[1,1,1,0,0,0,0];txt+=` und fängt gleich in der ${DB(b).n} an.`}else txt+='. Die Stelle ist gerade besetzt.';news(txt);try{toast(txt)}catch(er){}}
 S.jwl=(S.jwl||[]).filter(e=>e.n>0)}
{const o=family3;family3=function(h,i,o2){const out=o(h,i,o2);try{if(!window.TUT)jwArrive(out)}catch(e){}return out}}
function jwListHtml(){const L=S.jwl||[];let h=`<h3>Gesuchte Fachkräfte</h3><p>Ausgeschriebene Berufe. Zuzügler bringen oft einen davon mit, eher einen weiter oben, aber nicht immer. Neue Anzeigen: im Gewerbe unter Leute.</p>`;
 if(!L.length)return h+'<p><b>Gerade wird niemand gesucht.</b></p>';
 L.forEach((e,i)=>{const b=byId(e.b);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${i+1}. ${esc(BT[e.t].job[0])}: ${e.n} ${e.n===1?'Person':'Leute'}</b><span>für ${b?esc(DB(b).n):'?'} · seit ${Math.max(0,curW()-e.at)} Wochen</span></div><div class="row" style="margin:0;gap:4px">${i?`<button class="btn light mini" data-jwup="${e.id}">▲</button>`:''}${i<L.length-1?`<button class="btn light mini" data-jwdn="${e.id}">▼</button>`:''}<button class="btn light mini" data-jwrm="${e.id}">Zurückziehen</button></div></div>`});return h}
{const o=wlHtml;wlHtml=function(){return o()+jwListHtml()}}
$('pB').addEventListener('click',e=>{const G=s=>e.target.closest(s);let x;const L=S.jwl||[];const idx=id=>L.findIndex(q=>q.id===id);
 if(x=G('[data-jwup]')){const i=idx(+x.dataset.jwup);if(i>0){[L[i-1],L[i]]=[L[i],L[i-1]];save();renderPanel()}return}
 if(x=G('[data-jwdn]')){const i=idx(+x.dataset.jwdn);if(i>=0&&i<L.length-1){[L[i+1],L[i]]=[L[i],L[i+1]];save();renderPanel()}return}
 if(x=G('[data-jwrm]')){const i=idx(+x.dataset.jwrm);if(i<0)return;const e2=L[i],back=Math.round((e2.c||0)/2);cfAsk(`Anzeige zurückziehen?<br><b>${esc(BT[e2.t].job[0])}</b> · ${back} Punkte zurück`,()=>{S.jwl=L.filter(q=>q!==e2);S.pts+=back;updHud();save();renderPanel()});return}});

// ===================== Betreuungsplan einzelner Familien (Leute → Kinder) =====================
let ICPICK=null;
function icGridHtml(f){const ks=youngKids(f);if(!ks.length)return'';const pa=parentsOf(f),pl=icPlan(f);
 let h=`<div class="icg"><div class="kgd">${WD.map((d,k)=>{const C=careCalcC(k),cs=ks.map(x=>C.by.get(x.id)).filter(Boolean),ind=cs.filter(c=>c.how==='plan'||c.how==='eltern'||c.how==='los'||c.how==='nachbarn'||c.how==='mit');
  if(!ind.length){const c=cs[0],t=!c?'—':c.how==='kg'?'KiGa':c.how==='sc'?'Schule':c.how==='gruppe'?'Gruppe':'—';return`<button class="kgday" disabled><b>${d}</b><span>${t}</span></button>`}
  const c=ind[0],EN=LANG==='en',nm=c.sub?esc(c.sub.first)+(EN?' (sick)':' (krank)'):c.p?esc(c.p.first):(EN?'Neighbours':'Nachbarn'),hm=c.how==='plan'&&c.man===1&&careDayKinds(c.p)[k]==='M';return`<button class="kgday${pl.m[k]?' on':''}${ICPICK&&ICPICK[0]===f&&ICPICK[1]===k?' sel':''}" data-icday="${f},${k}"><b>${d}</b><span>${nm}${c.sub?'':c.how==='mit'?(EN?' (work)':' (Arbeit)'):hm?' ♥':c.how==='plan'&&c.man===2?' ♥!':c.how==='plan'&&c.man!==1||c.how==='los'?' !':c.how==='eltern'&&c.auto?' auto':''}</span><i>▾</i></button>`}).join('')}</div>`;
 if(ICPICK&&ICPICK[0]===f){const d=ICPICK[1],cur=pl.m[d];h+=`<div class="dd"><div class="ddh">${LANG==='en'?`Who stays with ${ks.map(k=>esc(k.first)).join(', ')} on ${tr(WD[d])}?`:`Wer bleibt am ${WD[d]} bei ${ks.map(k=>esc(k.first)).join(', ')}?`}</div><button class="${!cur?'on':''}" data-icset="${f},${d},0"><b>${LANG==='en'?'Automatic':'Automatisch'}</b><span>${LANG==='en'?'whoever has the day off, otherwise drawn by lot':'wer frei hat, sonst per Los'}</span></button>${pa.map(p=>{const w=jobDay(p,d),EN=LANG==='en',cw=careWorker(p)&&d<5;return`<button class="${cur===p.id?'on':''}" data-icset="${f},${d},${p.id}"${cw?' disabled':''}><b>${esc(p.first)} ${esc(p.sur)}</b><span>${cw?(EN?'works Monday to Friday at the kindergarten or school':'arbeitet fest Montag bis Freitag in Kindergarten oder Schule'):p.sick?(EN?'sick right now: planned anyway, someone else steps in until then':'gerade krank: wird trotzdem eingeplant, bis dahin springt jemand ein'):w?'arbeitet sonst an diesem Tag, der Arbeitstag fällt weg':'hat an diesem Tag frei'}</span></button>`}).join('')}</div>`}
 return h+'</div>'}
// Kindergarten- und Schulplatz von Hand zuweisen: automatisch, ein bestimmtes Haus oder bei der Familie lassen
function cpHtml(p){const a=ageFr(p),kg=a<CAREMAX,ty=kg?'kindergarten':'schule',fk=kg?'cpk':'cps',bs=S.b.filter(b=>b.type===ty&&built(b));if(a>=18||!bs.length)return'';const EN=LANG==='en',cur=p[fk],nm=(b,i)=>(kg?(EN?'Kindergarten':'Kindergarten'):(EN?'School':'Schule'))+(bs.length>1?' '+(i+1):'');
 let h=`<br><small>${EN?'Place':'Platz'}:</small><span class="row" style="margin:4px 0 0;gap:4px;flex-wrap:wrap"><button class="btn mini ${cur==null?'':'light'}" data-cpset="${p.id},${fk},a">${EN?'Automatic':'Automatisch'}</button>`;
 bs.forEach((b,i)=>{h+=`<button class="btn mini ${cur===b.id?'':'light'}" data-cpset="${p.id},${fk},${b.id}">${nm(b,i)}</button>`});
 return h+`<button class="btn mini ${cur===0?'':'light'}" data-cpset="${p.id},${fk},0">${EN?(a<CAREMAX?'Family / group':'At home'):(a<CAREMAX?'Familie / Gruppe':'Zu Hause')}</button></span>`}
const icRe=()=>{try{if(cardP)renderCard();if(panel)renderPanel()}catch(e){}};
for(const id of['pB','pcB'])$(id).addEventListener('click',e=>{let x;
 if(x=e.target.closest('[data-cpset]')){const[id,fk,v]=x.dataset.cpset.split(','),p=S.p.find(q=>q.id===+id);if(p){const before=careSnap();if(v==='a')delete p[fk];else p[fk]=+v;careSets(0);const got=(fk==='cpk'?CKG:CSC).has(p.id),EN=LANG==='en';
  try{kgPrune()}catch(e){}kgBump();const msg=[v==='0'?(EN?`${p.first} stays with the family.`:`${p.first} bleibt bei der Familie.`):got?(EN?`${p.first} has a place.`:`${p.first} hat einen Platz.`):(()=>{// 6.36: Platz fest eingeplant, auch ohne Personal. Sobald jemand da ist, gilt der Plan
   const bb=v!=='a'&&byId(+v),noSt=bb&&!careStaff(bb).length;return noSt?(EN?`Planned: ${p.first} goes to the ${fk==='cpk'?'kindergarten':'school'} as soon as there is staff. Until then the family looks after ${p.sex==='f'?'her':'him'}.`:`Eingeplant: ${p.first} geht in ${fk==='cpk'?'den Kindergarten':'die Schule'}, sobald es dort Personal gibt. Bis dahin passt die Familie auf.`):(EN?`No place free for ${p.first} at the moment. The plan stays: ${p.first} goes as soon as a place is free.`:`Für ${p.first} ist gerade kein Platz frei. Der Plan bleibt: ${p.first} geht hin, sobald ein Platz frei wird.`)})()];
  try{msg.push(...careSync())}catch(e){}msg.push(...careDiff(before));toast(msg.join(' '));save();icRe()}return}
 if(x=e.target.closest('[data-icok]')){const f=+x.dataset.icok,pl=icPlan(f);let n=0;for(let d=0;d<7;d++){const C=careCalcC(d);for(const k of S.p){if(!k.kid||k.fam!==f)continue;const c=C.by.get(k.id);if(c&&c.p&&(c.how==='eltern'&&c.auto||c.how==='plan'&&c.man!==1)){pl.m[d]=c.p.id;pl.a[d]=0;pl.nw=(pl.nw||0)|(1<<d);n++;break}}}kgBump();toast(LANG==='en'?'Childcare accepted as set.':'Kinderbetreuung so übernommen.');save();icRe();return}
 if(x=e.target.closest('[data-icopen]')){const k=S.p.find(q=>q.id===+x.dataset.icopen);if(k)openCard(k);return}
 if(x=e.target.closest('[data-icday]')){const[f,d]=x.dataset.icday.split(',').map(Number);ICPICK=ICPICK&&ICPICK[0]===f&&ICPICK[1]===d?null:[f,d];icRe();return}
 if(x=e.target.closest('[data-icset]')){const[f,d,id]=x.dataset.icset.split(',').map(Number);const pl=icPlan(f);const old=pl.m[d],op=old&&old!==id&&S.p.find(q=>q.id===old);pl.m[d]=id||0;if(id)pl.a[d]=0;const p=id&&S.p.find(q=>q.id===id);if(op&&!((pl.nw||0)>>d&1)&&!((op.wdc||0)>>d&1)&&op.job&&!op.retired&&!op.wd[d]&&!dutyOn(op,d))op.wdc=(op.wdc||0)|(1<<d);pl.nw=(pl.nw||0)|(1<<d);const before=careSnap(),msg=[];if(p&&wdOff(p,d))msg.push(LANG==='en'?`${p.first} no longer works on ${tr(WD[d])} and looks after the children instead.`:`${p.first} arbeitet am ${WD[d]} jetzt nicht, sondern passt auf die Kinder auf.`);ICPICK=null;kgBump();msg.push(...careSync(),...careDiff(before));if(msg.length)toast(msg.join(' '));save();icRe();return}});

// ===================== Dorfchronik: Verlauf von Einwohnern, Tagesgeld und Zufriedenheit; Dorfname ändern (Tipp auf Datum oben) =====================
function histRec(day){S.hist=S.hist||[];const n=S.p.length,sat=n?S.p.reduce((s,p)=>s+(p.sat||0),0)/n:0,net=S.book&&S.book.net!=null?Math.round(S.book.net*10)/10:0;
 const L=S.hist;if(L.length&&L[L.length-1].d===day)L.pop();L.push({d:day,p:n,s:Math.round(sat*10)/10,m:net});if(L.length>730)L.splice(0,L.length-730)}
{const o=daily;daily=function(day){o(day);try{histRec(day)}catch(e){}}}
let CHR=30;
function chartSvg(L,key,col,unit,zero){const W=320,H=96,P=6;if(L.length<2)return`<div class="lt" style="padding:10px 0">${tr('Noch zu wenige Tage für einen Verlauf.')}</div>`;
 const vs=L.map(x=>x[key]);let lo=Math.min(...vs),hi=Math.max(...vs);if(zero){lo=Math.min(lo,0);hi=Math.max(hi,0)}if(hi-lo<1e-6){hi+=1;lo-=1}const pad=(hi-lo)*.08;lo-=pad;hi+=pad;
 const X=i=>P+i/(L.length-1)*(W-2*P),Y=v=>H-P-(v-lo)/(hi-lo)*(H-2*P);const pts=vs.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ');
 const z=zero&&lo<0&&hi>0?`<line x1="${P}" x2="${W-P}" y1="${Y(0)}" y2="${Y(0)}" stroke="#2b2238" stroke-opacity=".35" stroke-dasharray="3 3"/>`:'';
 const fmtv=v=>(Math.abs(v)>=100?Math.round(v):Math.round(v*10)/10).toLocaleString(LANG==='en'?'en-GB':'de-DE')+unit;
 return`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:84px;display:block;background:#fff;border:2px solid #2b2238;border-radius:12px">${z}<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(L.length-1)}" cy="${Y(vs[vs.length-1])}" r="3.5" fill="${col}"/></svg><div class="lt" style="display:flex;justify-content:space-between;margin:2px 2px 8px"><span>↓ ${fmtv(Math.min(...vs))} · ↑ ${fmtv(Math.max(...vs))}</span><b>${fmtv(vs[vs.length-1])}</b></div>`}
function vilSeasonTxt(){const g=gNow(),d=doyOf(g),left=91-d%91,hol=holiOf(d);const nx=SEASONS[(SEA+1)%4];return LANG==='en'?`${tr(dateOf(g))}${hol?' · '+tr(hol.n):''}. It is ${tr(SEASONS[SEA]).toLowerCase()}, ${left===1?'one day':left+' days'} until ${tr(nx).toLowerCase()}.`:`${dateOf(g)}${hol?' · '+hol.n:''}. Es ist ${SEASONS[SEA]}, noch ${left===1?'ein Tag':left+' Tage'} bis zum ${nx}.`}
function vilModal(){try{histRec(Math.floor(gNow()/24))}catch(e){}const A0=(S.hist||[]).map((x,i,a)=>{const w=a.slice(Math.max(0,i-6),i+1);return Object.assign({},x,{m7:Math.round(w.reduce((s,y)=>s+y.m,0)/w.length*10)/10})}),L=CHR?A0.slice(-CHR):A0;
 modal(`<h1>${esc(S.vname)}</h1><div class="row" style="margin-top:0">${window.VISIT?'':'<button class="btn light mini" data-vren>Umbenennen</button>'}<span class="lt">${stage()} um 1900 · ${pop()} Einwohner</span></div><p>${vilSeasonTxt()}</p>
 <div class="row sortr">${[[30,'30 Tage'],[365,'1 Jahr'],[0,'Alles']].map(([v,l])=>`<button class="btn ${CHR===v?'':'light'} mini" data-chr="${v}">${l}</button>`).join('')}</div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:4px 14px"><div><h3>Einwohner</h3>${chartSvg(L,'p','#3f6fb5','',false)}</div><div><h3>Geld pro Tag</h3>${chartSvg(L,'m7','#c98a12','',true)}</div><div><h3>Zufriedenheit im Schnitt</h3>${chartSvg(L,'s','#3e7a52',' %',false)}</div></div>
 <p class="lt">Geld pro Tag: was nach Feierabend übrig bleibt, nach Löhnen und Unterhalt, gemittelt über 7 Tage. Aufgezeichnet wird ab Version 5.37, ein Punkt pro Tag.</p><div class="row"><button class="btn" data-close>Zurück ins Dorf</button></div>`)}
{const ch=$('hTime').closest('.chip');if(ch){ch.style.cursor='pointer';ch.style.pointerEvents='auto';ch.setAttribute('role','button');ch.title='';ch.addEventListener('click',()=>{if(mode||!$('room').hidden)return;vilModal()})}}
$('mC').addEventListener('click',e=>{const x=e.target.closest('[data-chr]');if(x){CHR=+x.dataset.chr;vilModal();return}if(e.target.closest('#mC [data-vren]')&&!window.VISIT)vnRename()});

// ===================== Besorgungen: Bäcker, Krämer, Apotheke, Post, Räucherei =====================
// Pro Haushalt geht einer, verteilt über den Tag. Höchstens drei Kunden gleichzeitig im Laden, zwei, drei warten sonst vor der Tür.
// Nur sichtbar: Einnahmen und Laune ändern sich dadurch nicht.
const ERRS=[['baecker','b'],['kraemer','k'],['apotheke','m'],['post','p'],['raeucherei','f']];
let ERP={k:''};
function errPlan(day){const k=day+':'+S.p.length+':'+S.b.length+':'+netVer;if(ERP.k===k)return ERP;const dow=day%7,sat=dow===5,sun=dow===6,map=new Map();
 // Ein Laden hat nur offen, solange jemand drin arbeitet
 const cst=careStay(dow),OH=new Map(),hrs=b=>{if(OH.has(b.id))return OH.get(b.id);let s0=99,e0=-1;for(const w of workers(b)){if(w.sick||!worksOn(w,dow,cst))continue;const H=jobHrs(w);s0=Math.min(s0,H[0]);e0=Math.max(e0,H[1])}let v=e0>s0?[s0,e0]:null;
  // Kurz zu, wenn die einzige Person im Laden ein Kind bringt oder abholt
  if(v){const ws=workers(b).filter(w=>!w.sick&&worksOn(w,dow,cst)),aw=new Map(ws.map(w=>[w,awayOf(w,day)])),at=(w,t)=>{const H=jobHrs(w);return t>=H[0]&&t<H[1]&&!aw.get(w).some(x=>t>=x[0]&&t<x[1])};
   v=[...v];v.cl=[];for(const w of ws)for(const x of aw.get(w)){const m=(x[0]+x[1])/2;if(!ws.some(o=>at(o,m)))v.cl.push(x)}}
  OH.set(b.id,v);return v};
 const open=t=>S.b.filter(b=>b.type===t&&built(b)&&!b.dec&&b.ent&&hrs(b));const SH={};for(const[t]of ERRS)SH[t]=open(t);
 const near=(t,h)=>{const L=SH[t];if(!L.length)return null;let best=L[0],bd=1e9;for(const b of L){const d=Math.hypot(b.x-h.x,b.y-h.y);if(d<bd){bd=d;best=b}}return best};
 const want=new Map();const add=(b,win0,p,kind)=>{const oh=hrs(b);if(!oh)return;let win=[Math.max(win0[0],oh[0]+.1),Math.min(win0[1],oh[1]-.3)];
  for(const c of oh.cl||[]){if(c[1]<=win[0]||c[0]>=win[1])continue;const a=[win[0],c[0]],z=[c[1],win[1]];win=a[1]-a[0]>=z[1]-z[0]?a:z}
  if(win[1]-win[0]<.4)return;const key=b.id+':'+win[0];if(!want.has(key))want.set(key,{b,win,ps:[],kind:new Map()});const w=want.get(key);w.ps.push(p);w.kind.set(p.id,kind)};
 const EVE=[17.25,19],MORN=[6.4,7.7],SATM=[8.5,12.5],DAY=[9.5,16.5];
 for(const h of S.b){if(DB(h).kind!=='house'||!built(h)||!h.ent)continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai);if(!m.length)continue;const ad=m.filter(p=>!p.kid&&!p.sick),fr=ad.filter(p=>!jobDay(p,dow)||p.retired),kids=m.filter(p=>p.kid&&!p.sick&&ageOf(p)>=8&&ageOf(p)<=13);
  if(!ad.length)continue;const r=x=>hsh(h.id*7+ai*131+day,x),who=(free,salt)=>{const L=free&&fr.length?fr:ad;return L[(r(salt)*L.length)|0]};
  if(!sun){const b=near('baecker',h);if(b&&r(1)<.65){if(sat&&kids.length&&r(2)<.35)add(b,SATM,kids[(r(3)*kids.length)|0],'b');else add(b,sat?SATM:MORN,who(false,4),'b')}}
  if(!sun){const b=near('kraemer',h);if(b&&r(5)<(sat?.55:.28))add(b,sat?SATM:(fr.length&&r(6)<.5?DAY:EVE),who(!sat,7),'k')}
  if(!sun){const b=near('apotheke',h);if(b&&r(8)<(m.some(p=>p.sick)?.6:.02))add(b,fr.length?DAY:EVE,who(true,9),'m')}
  if(!sun){const b=near('post',h);if(b&&r(10)<.05)add(b,fr.length?DAY:EVE,who(true,11),'p')}
  if(!sun){const b=near('raeucherei',h);if(b&&r(12)<(sat?.12:.04))add(b,sat?SATM:EVE,who(false,13),'f')}}}
 for(const w of want.values()){const pl=slotPlan(w.ps,3,w.win[0],w.win[1],.17,.3,day*11+w.b.id);for(const[id,v]of pl)if(!map.has(id))map.set(id,Object.assign({b:w.b,kind:w.kind.get(id)},v))}
 ERP={k,map};return ERP}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const k=r&&typeof r.key==='string'?r.key:'';if(!/^(h\d|y\d)/.test(k))return r;const day=Math.floor(g/24),h=g%24;let P;try{P=errPlan(day)}catch(e){return r}
 const e=P.map.get(p.id);if(!e||h<(e.ws!=null?e.ws:e.s)||h>=e.e+.35)return r;const b=e.b;
 if(h>=e.s&&h<e.e)return{key:'sh'+b.id,tile:b.ent,hide:true};if(e.ws!=null&&h<e.s)return{key:'sw'+b.id,tile:b.ent,anim:'chat',roam:qSpots(b)};
 if(h<e.e+.35&&k.startsWith('h'))return Object.assign({},r,{key:'hc'+k.slice(1)+'_'+e.kind});return r}}
// Was man nach Hause trägt: Brot, Korb, Päckchen, Arzneifläschchen, Fisch
function carryItem(c,x,y,kd,kid){const s=kid?.95:1.3;c.save();c.translate(x+7*s,y-11*s);c.scale(s,s);c.lineWidth=1.4;c.strokeStyle='#2b2238';
 if(kd==='b'){c.fillStyle='#c98a4a';c.beginPath();c.ellipse(0,0,5,2.6,-.3,0,6.283);c.fill();c.stroke();c.strokeStyle='#8a5a2a';for(const d of[-2,0,2]){c.beginPath();c.moveTo(d-1,-1.6);c.lineTo(d+1,1.2);c.stroke()}}
 else if(kd==='k'||kd==='f'){c.fillStyle='#b07a4e';c.beginPath();c.moveTo(-5,-2);c.lineTo(5,-2);c.lineTo(4,4);c.lineTo(-4,4);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(0,-2,4,Math.PI,0);c.stroke();if(kd==='f'){c.fillStyle='#9aa7b4';c.beginPath();c.ellipse(1,-3,3.2,1.3,.2,0,6.283);c.fill();c.stroke()}else{c.fillStyle='#e8d3a0';c.fillRect(-3.5,-3.6,3,2);c.fillStyle='#7fae5a';c.fillRect(.5,-3.8,2.6,2.2)}}
 else if(kd==='p'){c.fillStyle='#d8b27a';c.fillRect(-4,-3,8,6);c.strokeRect(-4,-3,8,6);c.beginPath();c.moveTo(0,-3);c.lineTo(0,3);c.moveTo(-4,0);c.lineTo(4,0);c.stroke()}
 else{c.fillStyle='#fff';c.fillRect(-3,-3,6,6);c.strokeRect(-3,-3,6,6);c.fillStyle='#d9473e';c.fillRect(-.7,-2,1.4,4);c.fillRect(-2,-.7,4,1.4)}
 c.restore()}

// „Gerade:“ in der Personenkarte für die neueren Wege
{const o=doingOf;doingOf=function(p){const a=A.get(p.id),k=a&&typeof a.key==='string'?a.key:'',nb=n=>{const b=byId(+n);return b?DB(b).n:''};
 if(/^sh\d/.test(k))return`kauft ein: ${nb(k.slice(2))}`;if(/^sw\d/.test(k))return`wartet vor dem Laden: ${nb(k.slice(2))}`;if(/^hc\d/.test(k))return'bringt die Einkäufe nach Hause';
 if(/^wk\d/.test(k))return'geht mit Freunden spazieren';if(/^kv\d/.test(k))return'spielt bei Freunden';if(/^pt\d/.test(k))return'feiert bei Freunden';
 if(/^f[rg]\d/.test(k))return'feiert beim Dorffest mit';if(/^mw\d/.test(k))return`wartet auf Einlass: ${nb(k.slice(2))}`;if(/^kw\d/.test(k))return'wartet auf den Gottesdienst';
 if(/^kj\d/.test(k))return`ist mit im Betrieb (${nb(k.slice(2))}), bis Kindergarten oder Schule aufmacht oder die Arbeit vorbei ist`;if(/^h[wn]\d/.test(k))return'hütet die Herde im Wald';if(/^hr\d/.test(k))return'bringt die Herde zurück';return o(p)}}

// ---------- Unwetter: Schneesturm und Starkregen treiben alle ins Haus ----------
let HWB=-1,HWV=false;
function harshWx(g){const blk=Math.floor(g/3);if(blk===HWB)return HWV;HWB=blk;const w=weather(blk*3+1.5);HWV=w.storm>.3||w.rain>.9;return HWV}
function harshKind(g){const w=weather(Math.floor(g/3)*3+1.5);return w.storm>.3?'Schneesturm':'Starkregen'}
const OUTW=new Set(['ackerhof','holzf','fischer','koehler','schaefer','steinbruch','jaeger','abriss','imker','fischerei','flusshafen']);
const OPENM=b=>{const d=DB(b);return d.open||d.plaza||['eislauf','biergarten','rennbahn','bootsverleih'].includes(b.type)};
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||r.hide||!harshWx(g)||S.fire&&S.fire.on)return r;const k=typeof r.key==='string'?r.key:'';
 if(/^h[wnr]\d/.test(k))return r;
 const job=p.job!=null?byId(p.job):null;if(job&&(job.type==='fischerei'||job.type==='flusshafen')&&k!=='w'+job.id)return r;
 const m=/^[wmtv](\d+)$/.exec(k);if(m){const b=byId(+m[1]);if(b&&b.ent&&built(b)&&!(DB(b).kind==='meet'&&OPENM(b)))return{key:k,tile:b.ent,hide:true}}
 const home=byId(p.home);if(home&&home.ent&&built(home))return{key:'h'+home.id,tile:home.ent,hide:true};return r}}
// Gasthaus und andere Freizeitgebäude mit Ausschank verdienen Geld, solange jemand bedient
{const o=earn;earn=function(dow,dt,st){const r=o(dow,dt,st);try{const dg=S.dg||(S.dg={gross:0,food:0}),P=pop();for(const b of S.b){const d=DB(b);if(!d.staff||!d.rate||!built(b))continue;
 const f=(d.sea||[1,1,1,1])[SEA]*Math.min(1.3,.35+P/55)*(b.type==='bootsverleih'?Math.min(1,meetW(b)):1)*(1+.5*guestsAt(b));let w=0;
 for(const p of workers(b))if(!p.sick&&worksOn(p,dow,st)){const v=d.rate*eff(p)*jobFit(p,b)*f*dt,fd=v*(p.spend||.17)*FOODF();w+=v-fd;dg.gross+=v;dg.food+=fd;b.dg=b.dg||{g:0,f:0};b.dg.g+=v;b.dg.f+=fd}b.wip=(b.wip||0)+w}}catch(e){}return r}}
// Arbeit im Freien geht im Unwetter langsamer
let WXG=null;
{const o=earn;earn=function(dow,dt,st){WXG=S.simGh;try{return o(dow,dt,st)}finally{WXG=null}}}
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m||!OUTW.has(b.type))return r;const g=WXG!=null?WXG:dow==null?gNow():null;if(g==null)return r;const h=g%24;
 if(h>=7&&h<18&&harshWx(g)){r.m*=.75;r.f.push(`${harshKind(g)}: Arbeit im Freien ruht, −25 %`)}return r}}
// Hinweis, wenn ein Unwetter aufzieht
{let last=-1;setInterval(()=>{try{if(!S||window.VISIT||document.hidden)return;const g=gNow(),blk=Math.floor(g/3);if(!harshWx(g)){last=-1;return}if(last===blk-1||last===blk){last=blk;return}last=blk;
 toast(`${harshKind(g)}! Alle gehen ins Haus. Arbeit im Freien läuft langsamer.`)}catch(e){}},2500)}

// Kindergruppen: Familien ohne Bedarf treten von selbst aus
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{kgPrune()}catch(e){}try{careSync()}catch(e){console.error(e)}return r}}

// Bestehende Freizeitgebäude: vier Wochen Schonfrist, um Personal zu finden
function staffMig(){if(!S||S.stfV)return;S.stfV=1;const W=curW();for(const b of S.b)if(DB(b).staff&&built(b))b.sg=W+4}
try{staffMig()}catch(e){}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{staffMig()}catch(e){}return r}}

// ===================== Wanderer und Kaufleute =====================
// Kommen erst, wenn ein Gasthaus mit Personal steht. Jedes Gasthaus hat zwei Gästekammern.
// Wenige über Land, mehr mit Steg am Meer (Gästeanleger), noch mehr mit Flusshafen samt Gästeschuppen (nicht im Winter).
const gshedPrice=()=>Math.round(120*priceI());
const gshedOf=b=>(b.yard||[]).find(y=>y.t==='gshed');
const WROOMS=2;
const innsAll=()=>S.b.filter(b=>b.type==='gasthaus'&&built(b)&&b.ent&&!b.dec&&staffed(b));
const wandIn=(w,g)=>g>=w.arr&&g<w.dep;
function guestsAt(b){const g=S.simGh!=null?S.simGh:gNow();return(S.wand||[]).filter(w=>w.inn===b.id&&wandIn(w,g)).length}
const merchantHere=g=>(S.wand||[]).some(w=>w.m&&wandIn(w,g));
const guestBerthK=st=>2*((st.lev||0)+1);
function wandRates(){const inns=innsAll();if(!inns.length)return null;const st=stegsAll().filter(x=>x.ent||true),hb=S.b.filter(b=>b.type==='flusshafen'&&built(b)&&gshedOf(b));
 return{land:inns.some(b=>landRoute(b))?.07:0,steg:st.length?.07:0,hafen:hb.length&&!iced()?.1:0,st,hb}}
function wandSpawn(day){if(window.TUT)return;S.wand=(S.wand||[]).filter(w=>w.d1>day*24-48);const R=wandRates();if(!R)return;const inns=innsAll(),g0=(day+1)*24;
 const used=b=>S.wand.filter(w=>w.inn===b.id&&w.dep>g0+8).length,inn=inns.find(b=>used(b)<WROOMS);if(!inn)return;
 const tot=R.land+R.steg+R.hafen;if(rnd()>=tot)return;let r=rnd()*tot,via='land';if((r-=R.land)>0){via=(r-=R.steg)<=0?'steg':'hafen'}
 const boat=via!=='land',m=rnd()<(boat?.4:.2),sex=rnd()<(m?.75:.6)?'m':'f',id=(S.wandN=(S.wandN||0)+1);
 const arr=g0+10+rnd()*5,stay=2+Math.floor(rnd()*3),dep=Math.floor(arr/24+stay)*24+9+rnd()*2;
 const dock=via==='steg'?R.st[Math.floor(rnd()*R.st.length)].id:via==='hafen'?R.hb[0].id:null;
 S.wand.push({id,via,dock,inn:inn.id,m,arr,dep,a0:arr-(boat?1.6:.9),d1:dep+(boat?1.6:.9),p:{id:-5000-id,first:pick(sex==='m'?M_NAMES:F_NAMES),sur:pick(SURN),sex,kid:false,look:{c:pick(COATS),h:pick(HATS),r:pick(HAIR),hs:rnd()*3|0}},from:vnRandom(),ann:0})}
// Ankunft melden: Neuigkeiten und Titelseite des Dorfboten
function wandAnnounce(g){for(const w of S.wand||[]){if(w.ann||g<w.arr)continue;w.ann=1;const nm=`${w.p.first} ${w.p.sur} (${w.from})`,how=w.via==='land'?'zu Fuß angereist':w.via==='steg'?'mit dem Boot übers Meer gekommen':'mit dem Boot den Fluss heraufgekommen',nd=Math.max(1,Math.round((w.dep-w.arr)/24));
 if(w.m){news(`Kaufmann zu Gast: ${nm}, ${how}. Bleibt etwa ${nd} Tage. Solange verkaufen die Gewerbe mehr, und ein Markttag lohnt sich besonders.`);press('Kaufmann zu Gast',`${nm}, ${how}, sucht gute Ware. Wer jetzt einen Markttag abhält, macht ein besonders gutes Geschäft.`);const a=(S.paper||[])[0];if(a&&a.h==='Kaufmann zu Gast')a.top=w.dep}
 else{news(`Wanderer zu Gast: ${nm}, ${how}. Bleibt etwa ${nd} Tage im Gasthaus.`);press('Besuch im Gasthaus',`${nm}, ${how}, macht einige Tage Rast im Dorf.`)}
 if(!window.NOSAVE&&Math.abs(gNow()-g)<3)toast(w.m?`Ein Kaufmann ist angekommen: ${w.p.first} ${w.p.sur}.`:`Ein Wanderer ist angekommen: ${w.p.first} ${w.p.sur}.`)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{wandSpawn(a[0]);wandAnnounce((a[0]+1)*24)}catch(e){}return r}}
setInterval(()=>{try{if(S&&!window.VISIT)wandAnnounce(gNow())}catch(e){}},5000);
// Kaufleute: Gewerbe, die verkaufen, machen mehr
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m||!hbSells(b))return r;const g=WXG!=null?WXG:S.simGh!=null&&dow!=null?S.simGh:gNow();if(merchantHere(g)){r.m*=1.15;r.f.push('Kaufmann zu Gast: +15 %')}return r}}
// ---------- Wege der Gäste ----------
const WRC=new Map();
const edgeD=(x,y)=>Math.min(x-GX0,y-GY0,GX0+GW-1-x,GY0+GH-1-y);
// Über Land: vom Gasthaus zum Kartenrand, nur über Land (Wasser nur über Brücken, keine Felswände, keine Gebäude).
// Wege sind am billigsten, Gelände geht auch (der Wanderer kommt aus dem Wald). Fehlt die Brücke, kommt er von einer anderen Seite.
function landRoute(inn){const k='L'+inn.id+':'+netVer+':'+GX0+','+GY0+','+GW+','+GH;if(WRC.has(k))return WRC.get(k);if(WRC.size>80)WRC.clear();const s=ix(inn.ent[0],inn.ent[1]);
 const dist=new Map([[s,0]]),prev=new Map([[s,-1]]),H=[[0,s]];let end=null,it=0;
 while(H.length&&it++<20000){let bi=0;for(let q=1;q<H.length;q++)if(H[q][0]<H[bi][0])bi=q;const[d,c]=H[bi];H[bi]=H[H.length-1];H.pop();if(d>dist.get(c))continue;const x=tX(c),y=tY(c);if(edgeD(x,y)===0){end=c;break}
  for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!walkable(n)&&!passable(nx,ny)||brSide(c,n))continue;const w=walkable(n)?1:TREE[n]?5:3;if(d+w<(dist.has(n)?dist.get(n):1e9)){dist.set(n,d+w);prev.set(n,c);H.push([d+w,n])}}}
 if(end==null){WRC.set(k,null);return null}const p=[];for(let c=end;c!==-1;c=prev.get(c))p.push([tX(c)+.5,tY(c)+.5]);
 const ex=tX(end),ey=tY(end),dx=ex===GX0?-1:ex===GX0+GW-1?1:0,dy=dx?0:ey===GY0?-1:1;p.unshift([ex+.5+dx*1.5,ey+.5+dy*1.5]);WRC.set(k,p);return p}
