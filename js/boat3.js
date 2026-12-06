// Wiederaufbau: Bauzeit wie ein halber Neubau, danach ziehen die Bewohner zurück
function rebuildB(b){const c=rebuildCost(b);if(!pay(c))return false;const dur=(DB(b).kind==='house'?20000:30000)*(.4+.6*b.burn);b.burn=0;b.done=now()+dur;b.dur=dur;b.ann=0;
 const back=S.p.filter(p=>p.shel&&p.shel.from===b.id);for(const p of back){p.home=b.id;p.apt=p.shel.apt||0;p.shel=null}if(back.length)news(`${back[0].sur} ${back.length>1?'ziehen':'zieht'} zurück in ${DB(b).n}, sobald es fertig ist.`);
 ensureBeds();rebuildNet();save();return true}
// Bürgermeister und Gemeinderat ziehen nie weg, sie warten auf den Wiederaufbau
{const o=shelterWeek;shelterWeek=function(W){for(const p of S.p)if(p.shel&&p.shel.from&&(S.mayor===p.id||(S.council||[]).includes(p.id)||S.p.some(q=>q.shel&&q.shel.from===p.shel.from&&q.fam===p.fam&&(S.mayor===q.id||(S.council||[]).includes(q.id)))))p.shel.until=Math.max(p.shel.until,W+1);
 for(const p of S.p)if(p.shel&&p.shel.from&&p.shel.host===p.shel.from){const h=S.b.find(x=>DB(x).kind==='house'&&built(x)&&x.id!==p.shel.from&&S.p.some(q=>q.home===x.id&&q!==p));if(h){p.home=h.id;p.shel.host=h.id}}return o(W)}}
// Arbeiter abgebrannter Gewerbe räumen tagsüber auf und warten auf den Wiederaufbau
{const o=targetOf;targetOf=function(p,g){const F=S.fire;if(F&&F.on&&!p.kid){const fb=fwB();if(fb&&(fb.mem||[]).includes(p.id)){const b=byId(F.b[0]);if(b&&b.ent){const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'ff'+b.id,tile:b.ent,anim:'fork',roam:[[c[0]-1.4,c[1]+1.6],[c[0]+1.6,c[1]+1.2],[c[0]+.3,c[1]+2],[c[0]-1.8,c[1]-.4]]}}}}
 const r=o(p,g);const h=g%24,dow=Math.floor(g/24)%7;
 if(p.job&&!p.kid){const b=byId(p.job);if(b&&b.burn&&b.ent&&worksOn(p,dow,CARE)&&h>=8&&h<15){const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'fr'+b.id,tile:b.ent,anim:'chop',roam:[[c[0]-1.2,c[1]+1.4],[c[0]+1.4,c[1]+1]]}}}
 const fb=fwB();if(fb&&fb.ent&&(dow===1||dow===3)&&h>=17.6&&h<18.6&&(fb.mem||[]).includes(p.id)&&!p.sick&&!badWx(g)){const c=[fb.x+DB(fb).w/2,fb.y+DB(fb).h/2];return{key:'fp'+fb.id,tile:fb.ent,anim:'chat',roam:[[c[0]+1.6,c[1]+.4],[c[0]+1.6,c[1]-.5],[c[0]+.4,c[1]+1.6],[c[0]-.5,c[1]+1.6]]}}
 return r}}
// Flammen beim Brand, Ruß und verkohlte Balken danach
function fireDraw(c,b,cx,cy,t){const d=DB(b),P=isoP(cx,cy),F=S.fire,on=F&&F.on&&F.b.includes(b.id);
 if(b.burn){c.save();c.globalAlpha=.22;c.fillStyle='#1a1418';const hw=d.w/2-.1,hh=d.h/2-.1;c.beginPath();for(const[a,bb,z]of[[-hw,hh,0],[hw,hh,0],[hw,-hh,0],[hw,-hh,22],[hw,hh,22],[-hw,hh,22]]){const p=P(a,bb,z);c.lineTo(p[0],p[1])}c.closePath();c.fill();c.restore();
  for(let k=0;k<4;k++){const a=P(-d.w/2+.3+k*(d.w-.6)/3,d.h/2-.2,10+hsh(b.id,k)*14),e=P(-d.w/2+.5+k*(d.w-.6)/3,-d.h/2+.3,4+hsh(k,b.id)*10);ln(c,a,e,'#2a2024',LW*2.4)}
  if(Math.random()<.04){const p=P(hsh(b.id,9)-.5,0,20);parts.push({x:p[0],y:p[1],vx:3,vy:-8,l:0,ml:4,r:4,k:0})}}
 if(on){const n=4+d.w*2;for(let k=0;k<n;k++){const a=(k+.5)/n,x=-d.w/2+a*d.w,yy=(hsh(k,3)-.5)*d.h*.6,p=P(x,yy,18+hsh(k,7)*14),fl=10+6*Math.sin(t*9+k*1.7)+hsh(k,5)*8;
   c.fillStyle='rgba(255,120,40,.85)';c.beginPath();c.moveTo(p[0]-6,p[1]);c.quadraticCurveTo(p[0]-4,p[1]-fl*.6,p[0]+Math.sin(t*7+k)*2,p[1]-fl);c.quadraticCurveTo(p[0]+4,p[1]-fl*.6,p[0]+6,p[1]);c.fill();
   c.fillStyle='rgba(255,220,90,.9)';c.beginPath();c.moveTo(p[0]-3,p[1]);c.quadraticCurveTo(p[0]-2,p[1]-fl*.4,p[0],p[1]-fl*.6);c.quadraticCurveTo(p[0]+2,p[1]-fl*.4,p[0]+3,p[1]);c.fill()}
  if(Math.random()<.35){const p=P((Math.random()-.5)*d.w,0,34);parts.push({x:p[0],y:p[1],vx:4+Math.random()*4,vy:-18,l:0,ml:3,r:6,k:0})}}}
setInterval(()=>{if(S&&S.fire)fireRun()},1500);
// Bedienung: Wiederaufbau im Gebäude-Fenster, Feuerwehr verwalten
function burnHtml(b){const c=rebuildCost(b),ws=workers(b).length,res=S.p.filter(p=>p.shel&&p.shel.from===b.id);
 return`<div class="kasse" style="background:#ffe1dc"><b>${b.burn>=.6?'Ausgebrannt':'Brandschaden'}</b><p>${b.burn>=.6?'Nur die Mauern stehen noch.':'Dach und Innenräume sind verkohlt.'} Bis zum Wiederaufbau ist hier nichts in Betrieb.${ws?` ${ws} ${ws===1?'Person bleibt':'Leute bleiben'} angestellt, räumt tagsüber auf und wartet.`:''}${res.length?` ${res.length} Bewohner kommen woanders unter und ziehen nach dem Wiederaufbau zurück.`:''}</p><div class="row" style="margin:0"><button class="btn" data-rebuild${S.pts<c?' disabled':''}>Wieder aufbauen · ${c}</button></div></div>`}
{const o=bldPanel;bldPanel=function(){const b=byId(roomB);if(b&&b.burn){$('pT').textContent=DB(b).n;$('pB').innerHTML=burnHtml(b)+`<p>${esc(DB(b).d)}</p><div class="row"><button class="btn light" data-del>Abreißen · ${demoCost(b)}</button></div>`;return}return o()}}
function fwHtml(b){const ms=fwMem(b),lv=b.fwl||0,nx=FW_LV[lv+1],eff=Math.round(fwEff()*100);
 let h=`<div class="kasse"><b>Freiwillige Feuerwehr · ${ms.length} von ${FW_MAX}</b><p>Die Mitglieder haben ganz normal ihre Arbeit und üben dienstags und donnerstags nach Feierabend eine Stunde. Wer allein kleine Kinder hat, kann nicht mitmachen.</p>`;
 h+=`<p><b>Schlagkraft: ${eff} %</b> · Ausrüstung: ${FW_LV[lv].n}. Mit voller Schlagkraft wird fast die Hälfte der Brände gelöscht, bevor etwas passiert, sonst bleibt im Mittel 60 % weniger Schaden. Ab 6 Mitgliedern ist die Mannschaft vollständig.</p>`;
 h+=nx?`<button class="btn light" data-fwup${S.pts<Math.round(nx.p*priceI())?' disabled':''}>Neue Ausrüstung: ${nx.n} · ${Math.round(nx.p*priceI())}</button>`:'<p>Beste Ausrüstung.</p>';h+='</div><h3>Mitglieder</h3>';
 for(const p of ms)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${esc(jobName(p))}</span></div><button class="btn light" data-fwrem="${p.id}">Austreten</button></div>`;
 if(!ms.length)h+='<p>Noch niemand dabei.</p>';
 if(ms.length<FW_MAX){h+='<h3>Wer mitmachen kann</h3>';const cand=adults().filter(p=>!(b.mem||[]).includes(p.id)).map(p=>({p,w:fwWhyNot(p)})).sort((a,c)=>(!!a.w-!!c.w));
  for(const{p,w}of cand.slice(0,24))h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${w?esc(w):esc(jobName(p))}</span></div>${w?'':`<button class="btn light" data-fwadd="${p.id}">Aufnehmen</button>`}</div>`}
 return h}
for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);const b=byId(roomB);if(!b)return;let x;
 if(G('[data-rebuild]')){if(b.burn&&rebuildB(b)){toast(`${DB(b).n} wird wieder aufgebaut.`);const c=bCenter(b);puff(c[0],c[1]-10,16);closePanel()}return}
 if(x=G('[data-fwadd]')){b.mem=b.mem||[];if(b.mem.length<FW_MAX)b.mem.push(+x.dataset.fwadd);save();rerender();return}
 if(x=G('[data-fwrem]')){b.mem=(b.mem||[]).filter(id=>id!==+x.dataset.fwrem);save();rerender();return}
 if(G('[data-fwup]')){const nx=FW_LV[(b.fwl||0)+1];if(nx&&pay(Math.round(nx.p*priceI()))){b.fwl=(b.fwl||0)+1;toast(`Die Feuerwehr hat jetzt: ${nx.n}.`);save();rerender()}return}});

// ===================== Freundschaften: Nachbarn, Kollegen, Schul- und Kindergartenkinder, Vereine =====================
const FRMAX=p=>ageOf(p)<16?5:8;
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
 for(const p of S.p){p.friends=p.friends||[];if(ageOf(p)<4||p.friends.length>=FRMAX(p))continue;const pr=.1/(1+p.friends.length*.7);if(rnd()>=pr)continue;
  const cs=frCand(p,C);if(!cs.length)continue;const tot=cs.reduce((s,c)=>s+c[1],0);let r=rnd()*tot,pick2=cs[0];for(const c of cs){r-=c[1];if(r<=0){pick2=c;break}}
  const[q,,why]=pick2;q.friends=q.friends||[];if(befriend(p,q)){nn++;if(!silent&&nn<=2&&rnd()<.25)news(`${p.first} und ${q.first} haben sich ${FRWHY[why]} angefreundet.`)}}
 return nn}
function frSeed(){if(!S||S.frV)return;S.frV=1;for(let k=0;k<28;k++)frForm(true)}
// Kinder bringen beim Zuzug kein unmögliches Alter mit: Eltern sind bei der Geburt mindestens 19
function kidAgeFix(list){const W=curW();for(const k of list){if(!k.kid)continue;const par=S.p.filter(q=>!q.kid&&q.fam===k.fam&&q.home===k.home&&!q.rel&&q.id!==k.id&&ageOf(q)>=18);if(!par.length)continue;
  const yb=Math.max(...par.map(q=>q.born)),need=yb+19*52;if(k.born<need)k.born=Math.min(W,need+((hsh(k.id,5)*40)|0))}}
{const o=family3;family3=function(h,i,o2){const out=o(h,i,o2);try{kidAgeFix(out)}catch(e){}return out}}
function kidAgeMig(){if(!S||S.kaV)return;S.kaV=1;kidAgeFix(S.p.filter(p=>p.kid))}
{const o=daily;daily=function(day){o(day);try{if(!S.frV)frSeed();if(!S.kaV)kidAgeMig();if(S.simGh==null||day%2===0)frForm(S.simGh!=null)}catch(e){}}}
try{frSeed();kidAgeMig()}catch(e){}

// Gemeinsam unterwegs: Spaziergänge unter Freunden, Kinder besuchen Freunde zum Spielen
let FRP={k:''};
function frPlan(day){const k=day+':'+S.p.length+':'+netVer;if(FRP.k===k)return FRP;const dow=day%7,we=dow>=5,walk=new Map(),kv=new Map(),used=new Set();
 for(const p of S.p){if(used.has(p.id)||ageOf(p)<14||p.sick||!(p.friends||[]).length)continue;if(hsh(p.id*3+day,41)>=(we?.09:.05))continue;
  const f=S.p.find(q=>q.id===p.friends[(hsh(p.id,day+43)*p.friends.length)|0]);if(!f||used.has(f.id)||f.sick||ageOf(f)<14)continue;const hm=byId(p.home);if(!hm)continue;
  const R=ROADS.filter(i=>Math.hypot(tX(i)-hm.x,tY(i)-hm.y)<10);if(R.length<4)continue;const c=[hm.x,hm.y],pts=[];const n=5;for(let j=0;j<n;j++){const want=j/n*6.283+hsh(p.id,day)*6.283;let best=null,bd=1e9;for(const i of R){const an=Math.atan2(tY(i)-c[1],tX(i)-c[0]),d=Math.abs(Math.atan2(Math.sin(an-want),Math.cos(an-want)))*3-Math.hypot(tX(i)-c[0],tY(i)-c[1])*.15;if(d<bd){bd=d;best=i}}if(best!=null&&!pts.includes(best))pts.push(best)}
  if(pts.length<3)continue;const t0=we?(SEA===0?13.5:14)+hsh(p.id,day+44)*1.5:(SEA===0?16.2:17.7),t1=t0+(we?1.75:1.25);const w={a:p.id,b:f.id,t0,t1,r:pts.map(i=>[tX(i),tY(i)])};walk.set(p.id,w);walk.set(f.id,w);used.add(p.id);used.add(f.id)}
 for(const p of S.p){if(!p.kid||ageOf(p)<5||ageOf(p)>13||kv.has(p.id)||!(p.friends||[]).length)continue;if(hsh(p.id*7+day,47)>=(we?.3:.2))continue;
  const f=S.p.find(q=>q.id===p.friends[(hsh(p.id,day+48)*p.friends.length)|0]);if(!f||!f.kid||kv.has(f.id)||f.home===p.home)continue;const fh=byId(f.home);if(!fh||!fh.ent||!built(fh))continue;
  const t0=we?10+hsh(p.id,day)*4:14.6,t1=t0+(we?2.2:2.4);kv.set(p.id,{h:fh.id,t0,t1,host:false});kv.set(f.id,{h:fh.id,t0,t1,host:true})}
 FRP={k,walk,kv};return FRP}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const h=g%24;const k=r&&typeof r.key==='string'?r.key:'';const day=Math.floor(g/24);
 if(!/^(h\d|m\d|y\d|play|vk|v\d)/.test(k)||p.sick)return r;let P;try{P=frPlan(day)}catch(e){return r}
 const w=P.walk.get(p.id);if(w&&h>=w.t0&&h<w.t1&&!badWx(g)){const i=Math.floor((h-w.t0)*4)%w.r.length,t=w.r[i];return{key:'wk'+w.a+'_'+i,tile:t,anim:'chat'}}
 const v=P.kv.get(p.id);if(v&&h>=v.t0&&h<v.t1&&/^(h\d|play|vk|y\d)/.test(k)){const fh=byId(v.h);if(fh&&fh.ent){if(!badWx(g)&&!(SEA===0&&h>16.3)){const sp=yardSpots(fh,true);return{key:'kv'+fh.id,tile:fh.ent,anim:'play',roam:sp.length?sp:homeSpots(fh)}}return v.host?r:{key:'v'+fh.id,tile:fh.ent,hide:true}}}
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
function herdDay(b,day){if(SEA===0||!herdAn(b).length||!b.ent||!built(b)||b.dec)return null;if(hsh(b.id*7,day)>=.4||badWx(day*24+11))return null;const sp=herdSpots(b);if(sp.length<2)return null;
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
