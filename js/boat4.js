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
  try{kgPrune()}catch(e){}kgBump();const msg=[v==='0'?(EN?`${p.first} stays with the family.`:`${p.first} bleibt bei der Familie.`):got?(EN?`${p.first} has a place.`:`${p.first} hat einen Platz.`):(EN?`No place free for ${p.first} at the moment.`:`Für ${p.first} ist gerade kein Platz frei.`)];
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
