function hausBox(b){if(!HSN[b.type])return'';const EN=LANG==='en',st=hsOf(b),u=upgInfo(b);let h=`<h3>${EN?'House':'Haus'}</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(hsName(b))}</b><span>${tr(STY[st].n)} · ${aptCaps(b).reduce((s,v)=>s+v,0)} ${EN?'places':'Plätze'}</span></div><button class="btn light mini" data-hsty>${EN?'Change style':'Stil ändern'}</button></div>`;
 if(u){const tn=hsNameT(u.to,st);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${EN?'Extend':'Ausbauen'}: ${esc(tn)}</b><span>${u.to==='bauernhaus'?(EN?'Room for 4 instead of 3.':'Platz für 4 statt 3.'):u.to==='villa'?(EN?'Room for 5, parlour, bedroom and a veranda.':'Platz für 5, Stube, Kammer und eine Veranda.'):(EN?'Room for 9 (or two flats for 5 and 4), library and guest room. Needs 3 × 3 fields.':'Platz für 9 (oder zwei Wohnungen für 5 und 4), Bibliothek und Gästezimmer. Braucht 3 × 3 Felder.')}${u.why?` <b style="color:var(--acc)">${esc(u.why)}</b>`:u.miss.length?` <b style="color:var(--acc)">${EN?'Missing':'Es fehlen'}: ${u.miss.map(([r,n])=>`${n} ${tr(RES[r].n)}`).join(', ')}</b>`:Object.keys(u.res).length?` ${EN?'Materials':'Rohstoffe'}: ${Object.entries(u.res).map(([r,n])=>`${n} ${tr(RES[r].n)}`).join(', ')}.`:''}${!u.why&&u.fit&&(u.fit.t||u.fit.r||u.fit.rr)?` ${EN?'Includes clearing and paths.':'Inklusive Roden und Wegen.'}`:''}</span></div><button class="btn mini" data-hupg${u.why||u.miss.length||S.pts<(u.c||0)?' disabled':''}>${u.why?'—':fmtP(u.c)}</button></div>`}return h}
{const o=bldActions;bldActions=function(b){let h='';try{if(DB(b).kind==='house')h=hausBox(b)}catch(e){console.error(e)}return h+o(b)}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-hsty],[data-hupg]');if(!x)return;const b=byId(roomB);if(!b)return;e.stopPropagation();const EN=LANG==='en';
 if(x.hasAttribute('data-hsty')){hsPick(b.type,b);return}
 const u=upgInfo(b);if(!u||u.why)return;const tn=hsNameT(u.to,hsOf(b));
 cfAsk(EN?`Extend the ${esc(tr(hsName(b)))} into a <b>${esc(tr(tn))}</b>? Costs <b>${fmtP(u.c)}</b> points${Object.keys(u.res).length?' and '+Object.entries(u.res).map(([r,n])=>`${n} ${tr(RES[r].n)}`).join(', '):''}. Residents stay.`:`${esc(hsName(b))} zum <b>${esc(tn)}</b> ausbauen? Kostet <b>${fmtP(u.c)}</b> Punkte${Object.keys(u.res).length?' und '+Object.entries(u.res).map(([r,n])=>`${n} ${RES[r].n}`).join(', '):''}. Die Bewohner bleiben.`,()=>{if(doUpgrade(b)){toast(EN?'Construction has started.':'Der Ausbau hat begonnen.');rerender()}})},true);

// ----- Wanderschaft (Finn): Leute wegschicken, sie ziehen in einen anderen Ort und machen im Dorf Platz -----
// Erwachsene dürfen allein gehen, außer sie sind die letzten Erwachsenen bei Kindern im Haushalt; Kinder nur mit dem ganzen Haushalt.
function wanderSets(p){const hh=hhOf(p).filter(q=>!q.from),ad=hh.filter(q=>!q.kid&&!isTeen(q)),kids=hh.filter(q=>q.kid||isTeen(q)),EN=LANG==='en';
 const alone=!p.kid&&!isTeen(p)?(kids.length&&ad.length<=1?null:[p]):null;return{alone,all:hh,why:alone?'':p.kid||isTeen(p)?(EN?'Children only leave with their household.':'Kinder gehen nur mit ihrem Haushalt.'):(EN?'The children cannot stay behind alone.':'Die Kinder können nicht allein zurückbleiben.')}}
function wanderHtml(p){if(window.VISIT||window.TUT||!p||!p.home||p.wtxt||p.from)return'';const w=wanderSets(p),EN=LANG==='en',full=popRes()>=vMax();
 return`<h3>${EN?'Send on their travels':'Wanderschaft'}</h3><p class="lt">${EN?`Whoever goes on their travels moves to another place for good and makes room in the village (${pop()} of ${vMax()} inhabitants).`:`Wer auf Wanderschaft geht, zieht für immer in einen anderen Ort und macht im Dorf Platz (${pop()} von ${vMax()} Einwohnern).`}${full?(EN?' The village is full: new babies are only possible once there is room again.':' Das Dorf ist voll: Nachwuchs geht erst wieder, wenn Platz frei wird.'):''}</p><div class="row">${w.alone?`<button class="btn light" data-wander="1,${p.id}">${EN?`${esc(p.first)} alone`:`${esc(p.first)} allein`}</button>`:''}${w.all.length>1||!w.alone?`<button class="btn light" data-wander="2,${p.id}">${EN?`Whole household (${w.all.length})`:`Ganzer Haushalt (${w.all.length})`}</button>`:''}</div>${w.why?`<p class="lt">${w.why}</p>`:''}`}
function sendWander(ids){const ps=ids.map(id=>S.p.find(q=>q.id===id)).filter(Boolean),EN=LANG==='en';if(!ps.length)return;const names=ps.map(q=>q.first);
 for(const q of ps)removePerson(q,null);try{kgPrune();kgBump();careSync()}catch(e){}
 const t=ps.length===1?(EN?`${pName(ps[0])} sets off on the road and moves to another village.`:`${pName(ps[0])} geht auf Wanderschaft und zieht in einen anderen Ort.`):(EN?`${names.join(', ')} set off on the road and move to another village.`:`${names.join(', ')} gehen auf Wanderschaft und ziehen in einen anderen Ort.`);news(t);toast(t);save()}
{const o=renderCard;renderCard=function(...a){const r=o.apply(this,a);try{const p=S.p.find(q=>q.id===cardP);if(p)$('pcB').insertAdjacentHTML('beforeend',wanderHtml(p))}catch(e){console.error(e)}return r}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-wander]');if(!x||window.VISIT)return;e.stopPropagation();const[m,id]=x.dataset.wander.split(',').map(Number),p=S.p.find(q=>q.id===id);if(!p)return;const w=wanderSets(p),g=m===1&&w.alone?w.alone:w.all,EN=LANG==='en';
 cfAsk(EN?`Really send <b>${g.map(q=>esc(q.first)).join(', ')}</b> on their travels? They move away for good.`:`<b>${g.map(q=>esc(q.first)).join(', ')}</b> wirklich auf Wanderschaft schicken? ${g.length>1?'Sie ziehen':(p.sex==='f'?'Sie zieht':'Er zieht')} für immer weg.`,()=>{closeCard();sendWander(g.map(q=>q.id));rerender()})},true);

// ===== 5.83 Haustiere (Finn): Hund neu gezeichnet (Linien relativ zu LW, sieht bei jedem Zoom gleich aus), Hunde mit Tätigkeit:
// schlafen nachts drinnen, begleiten ihren Menschen (Arbeit mit Hund, Spaziergang, Besuch), toben um ihn herum, wenn er steht, und toben mit anderen Hunden.
// Katzen gehen auf Mäusejagd (Sprung). Bäckerei und Kramladen können eine Ladenkatze halten: +5 % Umsatz.
function drawDog(c,x,y,f,mv,t,col,sc,o){o=o||{};c.save();c.translate(x,y-(o.hop||0));const k=sc||1;c.scale(f*k,k);const lw=LW/k,dk=mix(col,'#000000',.32),lt=mix(col,'#ffffff',.45);
 el(c,0,1+(o.hop||0)/k,7,2.2,'rgba(50,60,100,.22)',false);c.lineCap='round';
 const S=(pts,w,cl)=>{c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.strokeStyle=OUT;c.lineWidth=w+lw*1.6;c.stroke();c.strokeStyle=cl;c.lineWidth=w;c.stroke()};
 if(o.sleep){c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.ellipse(0,-3.2,6.8,3.4,0,0,7);c.fill();c.stroke();S([[-6,-2],[-3,.6],[3,.8]],2.2,col);
  c.beginPath();c.ellipse(4.6,-3.4,3.2,2.6,0,0,7);c.fillStyle=col;c.fill();c.stroke();c.beginPath();c.ellipse(6.8,-2.8,1.8,1.3,0,0,7);c.fillStyle=lt;c.fill();c.stroke();el(c,8.4,-3,.6,.5,OUT,false);
  c.beginPath();c.ellipse(3.4,-3.6,1.2,2.2,.5,0,7);c.fillStyle=dk;c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.beginPath();c.moveTo(4.6,-4);c.lineTo(5.8,-3.8);c.stroke();c.restore();return}
 const r=mv?Math.sin(t*14):0,wag=Math.sin(t*(mv?16:9))*2.2;
 for(const[lx,ph]of[[-4.2,r],[-2.2,-r],[3,-r],[5,r]]){S([[lx,-5],[lx+ph*1.6,-.6]],1.6,lx>0?col:dk);el(c,lx+ph*1.6+.6,-.3,1.1,.7,dk,false)}
 S([[-6,-7.5],[-8.5,-10.5+wag*.3],[-8.8+wag*.4,-13.2]],1.7,col);
 c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.ellipse(0,-6.6,6.6,3.5,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(3.6,-5.6,2.4,2,0,0,7);c.fillStyle=lt;c.fill();
 c.strokeStyle='#c8402e';c.lineWidth=1.3;c.beginPath();c.moveTo(4.4,-9.3);c.lineTo(5.9,-7.3);c.stroke();
 c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=lw;c.beginPath();c.ellipse(6.8,-10.4,3.3,2.9,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(9.6,-9.4,2.1,1.5,0,0,7);c.fillStyle=lt;c.fill();c.stroke();
 el(c,11.5,-9.7,.8,.65,OUT,false);el(c,7.9,-11.2,.55,.6,OUT,false);c.beginPath();c.ellipse(5.4,-10.2,1.25,2.5,.35,0,7);c.fillStyle=dk;c.fill();c.strokeStyle=OUT;c.lineWidth=lw*.8;c.stroke();
 if(o.bark){c.strokeStyle='rgba(43,34,56,.7)';c.lineWidth=lw*.8;for(const k2 of[1,2]){c.beginPath();c.arc(12,-10,2+k2*1.6,-.6,.5);c.stroke()}}c.restore()}
{const o=drawCat;drawCat=function(c,x,y,f,mv,t,col,sc,op){op=op||{};if(!op.hop)return o(c,x,y,f,mv,t,col,sc);c.save();c.translate(0,-op.hop);o(c,x,y,f,mv,t,col,sc);c.restore()}}
// Ziel je Haustier; liefert auch die Tätigkeit (act) für die Anzeige
function petTarget(h,x){const g=gNow(),hr=g%24,o=S.p.find(q=>q.id===x.o),a=o&&A.get(o.id),EN=LANG==='en',on=o?esc(o.first):'';
 if(hr<6.5||hr>=21.5)return{in:1,sleep:1,act:EN?'is asleep':'schläft'};
 if(x.t==='katze'){if(SNO()&&hr>=17||hsh(x.id,Math.floor(g/6))<.35)return{in:1,act:EN?'is dozing indoors':'döst drinnen'};const sp=homeSpots(h);if(!sp.length)return{in:1,act:EN?'is dozing indoors':'döst drinnen'};return{spots:sp,hunt:1,act:EN?'is hunting mice':'geht auf Mäusejagd'}}
 if(a&&!a.hide){const key=a.key||'',jb=o.job&&byId(o.job),dogJob=jb&&DOGJOB.includes(jb.type),work=key.startsWith('w');
  if(!work||dogJob){const mv=a.path&&a.path.length>1,home=key==='h'+h.id||key.startsWith('play')||key.startsWith('y')||key.startsWith('cy');
   return{follow:a,romp:!mv,act:work?(EN?`goes to work with ${on}`:`begleitet ${on} zur Arbeit`):mv?(key.startsWith('st')||key.startsWith('o')?(EN?`is out for a walk with ${on}`:`ist mit ${on} spazieren`):(EN?`walks along with ${on}`:`läuft mit ${on} mit`)):home?(EN?`is playing outside with ${on}`:`spielt mit ${on} draußen`):(EN?`is romping around ${on}`:`tobt um ${on} herum`)}}}
 if(a&&a.hide&&o.job&&(a.key||'')==='w'+o.job){const jb=byId(o.job);if(jb&&DOGJOB.includes(jb.type)&&jb.ent)return{at:[jb.ent[0]+.5,jb.ent[1]+.5],r:.7,act:EN?`is at work with ${on}`:`ist mit ${on} bei der Arbeit`}}
 if(a&&a.hide){const m=/^(rat|kj|sh|w|m|v|k)(\d+)$/.exec(a.key||''),b=m&&byId(+m[2]);if(b&&b.ent&&b.id!==h.id&&Math.hypot(b.x-h.x,b.y-h.y)<14)return{at:[b.ent[0]+.5,b.ent[1]+.5],r:.4,act:EN?`waits outside for ${on}`:`wartet vor der Tür auf ${on}`}}
 const sp=homeSpots(h);if(!sp.length)return{in:1,act:EN?'is indoors':'ist drinnen'};return{spots:sp,act:EN?'is roaming around the house':'streunt ums Haus'}}
const petDoing=x=>{const s=PA.get(x.id);if(s&&s.act)return s.act;try{const h=petHome(x);return h?petTarget(h,x).act:''}catch(e){return''}};
function petsUpd(t){const dt=clamp(t-PAT,0,.25);PAT=t;const out=[];
 for(const x of S.pets||[]){const h=petHome(x);if(!h||!built(h))continue;let s=PA.get(x.id);const T=petTarget(h,x);
  if(!s){const st=h.ent||[h.x,h.y];s={x:st[0]+.5,y:st[1]+.5,tr:[],g:null,w:0,mv:false,f:1,in:0};PA.set(x.id,s)}
  s.in=T.in?1:0;s.act=T.act;s.sleep=!!T.sleep;s.hop=0;s.bark=0;if(T.in){const e=h.ent;if(e){s.x=e[0]+.5;s.y=e[1]+.5}s.g=null;s.mv=false;continue}
  s.T=T;out.push([x,s,h])}
 // Hunde, die gerade nicht hinter ihrem Menschen herlaufen, toben mit einem anderen Hund in der Nähe
 const free=out.filter(([x,s])=>x.t==='hund'&&(!s.T.follow||s.T.romp));const pair=new Map();
 for(const[x,s]of free){if(pair.has(x.id))continue;let best=null,bd=3;for(const[y,q]of free){if(y.id===x.id||pair.has(y.id))continue;const d=Math.hypot(q.x-s.x,q.y-s.y);if(d<bd){bd=d;best=[y,q]}}if(best){pair.set(x.id,[best[0],best[1],0]);pair.set(best[0].id,[x,s,1])}}
 for(const[x,s,h]of out){const T=s.T;let gx,gy,sp=x.t==='hund'?2.2:1.4;const pr=pair.get(x.id),EN=LANG==='en';
  if(pr){const[y,q,side]=pr,cx=side?(q.x+s.x)/2:(s.x+q.x)/2,cy=(q.y+s.y)/2,an=t*2.6+(side?Math.PI:0)+((x.id<y.id?x.id:y.id)%7),rr=.55+.2*Math.sin(t*1.7);
   const ax=T.follow?T.follow.x:cx,ay=T.follow?T.follow.y:cy;gx=(ax+cx)/2+Math.cos(an)*rr;gy=(ay+cy)/2+Math.sin(an)*rr;sp=3.4;s.hop=Math.abs(Math.sin(t*7+x.id))*3;s.act=EN?`is romping with ${y.n}`:`tobt mit ${y.n}`;s.tr=[];s.g=null}
  else if(T.follow&&T.romp){const a=T.follow,an=t*(1.8+(x.id%3)*.3)+x.id,rr=.75+.35*Math.sin(t*1.3+x.id);gx=a.x+Math.cos(an)*rr;gy=a.y+Math.sin(an)*rr*.8;sp=3;s.hop=Math.abs(Math.sin(t*6+x.id))*2.5;s.bark=Math.sin(t*1.1+x.id)>.92;s.tr=[]}
  else if(T.follow){const a=T.follow;s.tr.push([a.x,a.y]);if(s.tr.length>14)s.tr.shift();const q=s.tr[0];gx=q[0]+.25;gy=q[1]+.2;sp=Math.max(2.4,Math.hypot(gx-s.x,gy-s.y)*1.5);s.g=null}
  else{s.tr=[];const pk=()=>{if(T.at)return[T.at[0]+(rnd()-.5)*T.r*2,T.at[1]+(rnd()-.5)*T.r*2];const q=T.spots[(rnd()*T.spots.length)|0];return[q[0]+(rnd()-.5)*.5,q[1]+(rnd()-.5)*.5]};
   if(!s.g||s.mode!==(T.at?'a':'s')){s.g=pk();s.mode=T.at?'a':'s'}s.pk=pk;gx=s.g[0];gy=s.g[1];
   if(T.hunt&&!s.mv){const ph=(t*.7+x.id*.37)%4;if(ph<.5){s.hop=Math.sin(ph/.5*Math.PI)*4;s.act=LANG==='en'?'pounces on a mouse':'springt auf eine Maus'}}}
  const dx=gx-s.x,dy=gy-s.y,d=Math.hypot(dx,dy);if(d>12){s.x=gx;s.y=gy;s.mv=false;continue}
  if(d>.06){const st=Math.min(d,sp*dt),nx=s.x+dx/d*st,ny=s.y+dy/d*st;const X0=Math.floor(s.x),Y0=Math.floor(s.y),X1=Math.floor(nx),Y1=Math.floor(ny);if(fCross(X0,Y0,X1,Y1)){if(T.follow){s.mv=false;continue}s.g=s.pk?s.pk():null;s.mv=false;s.w=1;continue}if(T.follow&&(X0!==X1||Y0!==Y1))gateTouch(X0,Y0,X1,Y1);s.x=nx;s.y=ny;s.mv=true;const sx=(dx-dy)*MIRV;if(Math.abs(sx)>.02)s.f=sx>0?1:-1}
  else{s.mv=false;if(!T.follow&&!pr){s.w-=dt;if(s.w<=0){s.w=2+rnd()*6;if(s.pk&&rnd()<.6)s.g=s.pk()}}}}}
// Ladenkatzen streifen tagsüber vor Bäckerei und Kramladen herum und springen ab und zu auf eine Maus
{const o0=plusObs;plusObs=function(ob,t,L,n,vis){o0(ob,t,L,n,vis);try{const hr=gNow()%24;if(hr<7||hr>=20)return;for(const b of S.b){if(!b.cat||!b.ent||!built(b)||!SHOPCAT.includes(b.type))continue;const w=wanderPos(b.id*11,t*.35,b.ent[0]-.3,b.ent[0]+1.3,b.ent[1]-.3,b.ent[1]+1.3);if(!vis(w[0],w[1],20))continue;
 const ph=(t*.6+b.id*.31)%5,hop=!w[3]&&ph<.45?Math.sin(ph/.45*Math.PI)*4:0,c=W2(w[0],w[1]);ob.push([w[0]+w[1]-1,()=>drawCat(ctx,c[0],c[1],w[2]*MIRV,w[3],t,b.cat.col,1,{hop})])}}catch(e){}}}
// im Zimmer: nachts schläft der Hund zusammengerollt, sonst laufen Haustiere langsam umher
function petsRoom(c,R,u,b,t,add){const want=RV==='oben'?1:0;let k=0;for(const x of petsOf(b,want)){const T=petTarget(b,x);if(!T.in)continue;const sc=u/14;
 if(T.sleep&&x.t==='hund'){const sx=Math.min(RX-1,1.6+k*1.3),sy=Math.min(RY-.6,RY*.45),q=R(sx,sy,0);k++;add(sx+sy,()=>{drawDog(c,q[0],q[1],RMIR?-1:1,false,t,x.col,sc,{sleep:1});c.font=`600 ${u*.3}px Fredoka`;c.fillStyle='rgba(255,255,255,.8)';const f=(t*.4+x.id*.1)%1;c.globalAlpha=1-f;c.fillText('z',q[0]+u*.4+f*u*.3,q[1]-u*.6-f*u*.6);c.globalAlpha=1});continue}
 const w=wanderPos(x.id*7,t*.6,1.2,RX-1.3,2.2,RY-.7),q=R(w[0],w[1],0);add(w[0]+w[1],()=>{if(x.t==='hund')drawDog(c,q[0],q[1],(RMIR?-w[2]:w[2]),w[3],t,x.col,sc);else drawCat(c,q[0],q[1],(RMIR?-w[2]:w[2]),w[3],t,x.col,sc)})}}
// Ladenkatze für Bäckerei und Kramladen
const SHOPCAT=['baecker','kraemer'],shopCatPrice=()=>Math.round(PETS.katze.p*priceI()*1.5);
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m||!b.cat||!SHOPCAT.includes(b.type))return r;r.m*=1.05;r.f.push(LANG==='en'?`Shop cat ${b.cat.n} catches mice: +5 %`:`Ladenkatze ${b.cat.n} fängt Mäuse: +5 %`);return r}}
{const o=renderRoomSide;renderRoomSide=function(){o();try{const b=byId(roomB);if(!b||$('room').hidden||!SHOPCAT.includes(b.type)||!built(b)||window.VISIT)return;const EN=LANG==='en',c=b.cat;
 $('rB').insertAdjacentHTML('beforeend',`<h3>${EN?'Shop cat':'Ladenkatze'}</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${c?'🐈 '+esc(c.n):(EN?'No cat yet':'Noch keine Katze')}</b><span>${c?(EN?`Hunts mice in the storeroom, so less goes to waste: +5 % takings. ${esc(c.n)} ${tr(petDoingShop(b))}.`:`Jagt Mäuse im Lager, so verdirbt weniger: +5 % Umsatz. ${esc(c.n)} ${petDoingShop(b)}.`):(EN?'A cat keeps the mice away from flour and goods: +5 % takings.':'Eine Katze hält die Mäuse von Mehl und Waren fern: +5 % Umsatz.')}</span></div>${c?'':`<button class="btn mini" data-shopcat${S.pts<shopCatPrice()?' disabled':''}>${EN?'Get one':'Anschaffen'} · ${shopCatPrice()}</button>`}</div>`)}catch(e){console.error(e)}}}
const petDoingShop=b=>{const hr=gNow()%24;return hr<6.5||hr>=21.5?'schläft im Lager':Math.floor(gNow()*2+b.id)%3===0?'liegt auf der Fensterbank':'geht im Lager auf Mäusejagd'};
document.addEventListener('click',e=>{const x=e.target.closest('[data-shopcat]');if(!x||window.VISIT)return;e.stopPropagation();const b=byId(roomB);if(!b||b.cat)return;const p=shopCatPrice(),EN=LANG==='en';
 cfAsk(EN?`Get a shop cat for <b>${fmtP(p)}</b> points?`:`Wirklich kaufen?<br><b>Ladenkatze</b> · ${fmtP(p)} Punkte`,()=>{if(!pay(p))return;b.cat={n:petName('katze'),col:pick(['#3a3640','#e8a84a','#f2ead8','#8a8494'])};news(EN?`${tr(DB(b).n)} now has a shop cat: ${b.cat.n}.`:`${DB(b).n} hat jetzt eine Ladenkatze: ${b.cat.n}.`);save();rerender()})},true);

// ----- Gewerbe einrichten (5.84, Finn): Wände, Teppich, Vorhänge, Wandschmuck, Licht aus der Möbelliste; je Stück +1 % Leistung, zusammen höchstens +4 % -----
// Licht nur Stehlampe (M) und Lüster (H): die übrigen Lampen stehen auf dem Esstisch, den es im Gewerbe nicht gibt.
const WSLOTS=[['tapete','Wände'],['boden','Teppich'],['vorhang','Vorhänge'],['wand','Wandschmuck'],['licht','Licht']],WMAX=4;
// 5.90: Gewerbe haben nur noch eigene Stücke (Wände, Teppich usw. aus den Wohnhäusern gab es dort bis 5.89)
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);try{if(!r.m||DB(b).kind!=='work')return r;const n=gCount(b);if(n){const k=Math.min(WMAX,n);r.m*=1+.01*k;r.f.push(LANG==='en'?`Furnishing (${n} ${n===1?'piece':'pieces'}): +${k} %${n>k?' (most there is)':''}`:`Einrichtung (${n} ${n===1?'Stück':'Stücke'}): +${k} %${n>k?' (mehr geht nicht)':''}`)}}catch(e){}return r}}

// ===== 5.88 (Finn) =====
// Türen: Wer in ein Gebäude geht, läuft bis an die gezeichnete Tür (core.js nimmt doorAt für den letzten Wegpunkt), statt schon in der Feldmitte davor zu verschwinden.
let DOORM=null,DOORK='';
function doorAt(w){const k=netVer+':'+S.b.length;if(k!==DOORK){DOORK=k;DOORM=new Map();for(const b of S.b){if(!b.ent||!built(b))continue;let d=null;try{d=doorPt(b)}catch(e){}if(!d)continue;const cx=b.ent[0]+.5,cy=b.ent[1]+.5,dx=cx-d[0],dy=cy-d[1],l=Math.hypot(dx,dy);if(l>1.3)continue;DOORM.set(b.ent[0]+','+b.ent[1],l>.01?[d[0]+dx/l*.08,d[1]+dy/l*.08]:d)}}
 return DOORM.get(w[0]+','+w[1])||null}
