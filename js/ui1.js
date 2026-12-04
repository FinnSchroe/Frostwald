// ---------- Oberfläche, Eingabe, Spielschleife ----------
const $=id=>document.getElementById(id);
let panel=null,roomB=null,roomTab='a',openP=null,leuteTab='b',toastT=0,cardP=null,delArm=null,bauTab='house';
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3200)}
const fmt=n=>String(Math.round(n*10)/10).replace('.',',');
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
 $('hPts').textContent=Math.floor(S.pts);$('hPop').textContent=pop();$('hSat').textContent=Math.round(avg)+' %';
 $('hMouth').setAttribute('d',avg>=60?'M8 14.5q4 3.5 8 0':avg>=40?'M8 15.5h8':'M8 16.5q4-3.5 8 0');
 $('hTime').textContent=gLabel(g);$('hWeek').textContent=LANG==='en'?`${multi()?S.vname+' · ':''}Week ${weekOf(g)} · ${tr(SEASONS[SEA])}, ${left} ${left===1?'week':'weeks'} left · ${tr(stage())} around 1900`:`${multi()?S.vname+' · ':''}Woche ${weekOf(g)} · ${SEASONS[SEA]}, noch ${left} ${left===1?'Woche':'Wochen'} · ${stage()} um 1900`;
 const nt=daylight(g%24)<.5;if(nt!==icoN){icoN=nt;$('hIco').innerHTML=nt?MOON:SUN}}
// Panels
function railOn(n){for(const b of document.querySelectorAll('.rb'))b.classList.toggle('on',b.dataset.p===n)}
function openPanel(n){panel=n;railOn(n);$('panel').hidden=false;renderPanel();$('pB').scrollTop=0}
function closePanel(){panel=null;selSeg=null;$('panel').hidden=true;railOn(mode==='roden'?'roden':null)}
$('pX').onclick=closePanel;
for(const b of document.querySelectorAll('.rb'))b.onclick=()=>{const p=b.dataset.p;if(p==='hilfe'){intro();return}if(p==='roden'){mode==='roden'?endMode():startRoden();return}endMode();if(panel===p){closePanel();return}openPanel(p)};
function renderPanel(){if(panel==='bauen')buildPanel();else if(panel==='leute')leutePanel();else if(panel==='feste')festPanel();else if(panel==='weg')wegPanel();else if(panel==='bld')bldPanel()}

function needTxt(d){const a=[];if(d.need==='water')a.push('am Wasser');if(d.need==='mount')a.push('nah am Berg');if(d.need==='forest')a.push('im Wald');if(d.road)a.push(`braucht ${LVL[d.road]}`);return a.length?' · '+a.join(', '):''}
function kindTxt(k){const d=BT[k];if(d.kind==='house')return`Wohnhaus für ${d.cap} · ${d.w}×${d.h} Felder`;if(d.kind==='work')return`${d.job[0]}/in · ${d.min} bis ${d.slots} Leute · ca. ${Math.round(d.rate*9)} Punkte pro Kopf und Tag${needTxt(d)}`;if(d.kind==='deco')return d.d;return`${d.w}×${d.h} Felder · ${d.d}`}
function buildPanel(){$('pT').textContent='Bauen';const tabs=[['house','Wohnen'],['work','Gewerbe'],['meet','Treffpunkte'],['misc','Sonstiges']];
 let h=`<div class="tabs">${tabs.map(([k,l])=>`<button data-btab="${k}" class="${bauTab===k?'on':''}">${l}</button>`).join('')}</div>`+resHtml();
 if(bauTab==='misc'){h+=`<button class="opt" data-bridge><canvas width="152" height="128" data-k="bruecke"></canvas><div><b>Brücke</b><span>Führt Wege über Fluss oder Weiher. Tippe danach aufs Wasser. 12 Punkte pro Feld.</span><span class="pr">ab 24 Punkte</span></div></button>`}
 const list=BUILDABLE.filter(k=>bauTab==='misc'?BT[k].kind==='deco':BT[k].kind===bauTab);
 for(const k of list){const d=BT[k],lk=reqMsg(k),ex=unique(k)&&S.b.some(b=>b.type===k),c=costOf(k),rc=resCost(k),no=S.pts<c||resMissing(k).length>0;
  h+=`<button class="opt${lk||ex?' lock':''}${no?' no':''}" data-k="${k}"><canvas width="152" height="128" data-k="${k}"></canvas><div><b>${d.n}</b><span>${esc(kindTxt(k))}${d.qual?' · braucht Ausbildung':''}</span><span class="pr">${ex?'gibt es schon':lk?esc(lk):`${c} Punkte${rc?' + '+Object.entries(rc).map(([r,n])=>`${n} ${RES[r].n}`).join(' + '):''}`}</span></div></button>`}
 if(bauTab==='misc'){const c=expCost();h+=`<h3>Land erschließen</h3><p>Die Karte ist ${GW}×${GH} Felder groß. Jede Erschließung macht 12 Reihen in eine Richtung sichtbar und bebaubar. Kosten: ${c} Punkte.</p><div class="row">${[['nw','Nordwesten'],['ne','Nordosten'],['sw','Südwesten'],['se','Südosten']].map(([k,l])=>`<button class="btn light" data-exp="${k}"${S.pts<c?' disabled':''}>${l}</button>`).join('')}</div>`+villageHtml()}
 if(bauTab==='house')h+='<p>Neue Häuser ziehst du auf eine freie Stelle. Bäume musst du vorher roden. Ein Pfad zum Dorf entsteht von selbst.</p>';
 if(bauTab==='work')h+='<p>Jedes Gewerbe braucht eine Mindestzahl an Leuten. Mit weniger steht es still, nach etwa sechs Wochen muss es schließen. Manche Gewerbe brauchen andere Gewerbe im Dorf, bevor du sie bauen kannst.</p>';
 $('pB').innerHTML=h;
 for(const cv2 of $('pB').querySelectorAll('canvas')){const k=cv2.dataset.k,c=cv2.getContext('2d'),d=BT[k];const o=LW;LW=1.8;
  if(k==='bruecke'){c.setTransform(1.2,0,0,1.2,0,0);const P=isoP(62,64);pf(c,[P(-1,-.6,0),P(1,-.6,0),P(1,.6,0),P(-1,.6,0)],'#5a8cbd');pf(c,[P(-1,-.25,5),P(1,-.25,5),P(1,.25,5),P(-1,.25,5)],'#a8784e')}
  else{const s2=d.w===3||d.h===3?.75:1;c.setTransform(s2,0,0,s2,0,0);drawBldg(c,k,1,76/s2,(d.kind==='deco'?96:104)/s2,0,null,0,true,null,'L',0)}LW=o}}
$('pB').addEventListener('click',e=>{const bt=e.target.closest('[data-btab]');if(bt){bauTab=bt.dataset.btab;buildPanel();return}
 if(e.target.closest('[data-bridge]')){closePanel();mode='bridge';showBar('Tippe auf das Wasser, wo die Brücke hin soll.',false,null);return}
 const o=e.target.closest('.opt[data-k]');if(o&&panel==='bauen'){const k=o.dataset.k,d=BT[k];
  {const lk=reqMsg(k);if(lk){toast(`${d.n}: ${lk}.`);return}}if(unique(k)&&S.b.some(b=>b.type===k)){toast(`${d.n} gibt es schon im Dorf.`);return}
  if(S.pts<costOf(k)){toast(`Dafür fehlen noch ${costOf(k)-Math.floor(S.pts)} Punkte.`);return}{const mr=resMissing(k);if(mr.length){toast('Dafür fehlen noch '+mr.map(([r,n])=>`${n} ${RES[r].n}`).join(', ')+'.');return}}startPlace(k,null);return}
 sideClick(e,'p')});
$('pB').addEventListener('change',e=>sideChange(e));

// Platzieren, Roden, Brücke
function showBar(txt,ok,btn){$('mT').innerHTML=txt;$('mT').className=ok===false?'':ok?'':'bad';$('mOK').hidden=!btn;if(btn)$('mOK').textContent=btn;$('mbar').classList.add('on')}
function endMode(){const wasPlaza=mode==='plaza';mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';railOn(panel);if(wasPlaza)openPanel('feste')}
$('mX').onclick=endMode;
function startPlace(type,mv){closePanel();roomB=null;$('room').hidden=true;mode='place';const d=BT[type];
 let x,y;if(mv){x=mv.x;y=mv.y}else{const t=w2t(cam.x,cam.y);x=t[0]-Math.floor(d.w/2);y=t[1]-Math.floor(d.h/2)}
 ghost={type,x:clamp(x,0,N-d.w),y:clamp(y,0,N-d.h),mv,v:mv?mv.v:rnd()*5|0};evalGhost()}
function evalGhost(){const g=ghost,d=BT[g.type],self=g.mv?g.mv.id:0;const msg=canPlace(g.type,g.x,g.y,self),cost=g.mv?demoCost(g.mv):costOf(g.type);
 g.ok=!msg;g.path=null;g.ent=null;const en=entOf(g.type,g.x,g.y,self);if(en){g.ent=en.e;g.face=en.face}
 if(g.ok&&en&&ROOTM){const keep=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){const k=ix(g.x+i,g.y+j);keep.push([k,OCC[k]]);OCC[k]=-1}const p=route(g.ent,ROOTM,true);for(const[k,v]of keep)OCC[k]=v;g.path=p;
  if(!p)g.warn='Kein Weg ins Dorf möglich. Vielleicht fehlt eine Brücke.'}
 const nm=g.mv?`${d.n} versetzen`:d.n;
 if(g.ok)showBar(`<b>${nm}</b> · ${g.path?'Pfad wird angelegt.':'Ohne Weg ins Dorf!'} Zum Verschieben ziehen.`,true,`Hier bauen · ${cost}`);
 else showBar(`<b>${nm}:</b> ${esc(msg)} Zum Verschieben ziehen.`,null,null)}
$('mOK').onclick=()=>{if(mode!=='place'||!ghost||!ghost.ok)return;const g=ghost;
 if(g.mv){if(!pay(demoCost(g.mv)))return;moveB(g.mv,g.x,g.y);toast(`${BT[g.type].n} wird versetzt.`)}
 else{if(reqMsg(g.type))return;{const mr=resMissing(g.type);if(mr.length){toast('Dafür fehlen noch '+mr.map(([r,n])=>`${n} ${RES[r].n}`).join(', ')+'.');return}}if(S.pts<costOf(g.type)){toast(`Dafür fehlen noch ${Math.ceil(costOf(g.type)-S.pts)} Punkte.`);return}payRes(g.type);pay(costOf(g.type));placeB(g.type,g.x,g.y);toast(`${BT[g.type].n} wird gebaut …`)}
 const c=W2(g.x+BT[g.type].w/2,g.y+BT[g.type].h/2);puff(c[0],c[1]-10,14);endMode();save()};
function startRoden(){closePanel();mode='roden';railOn('roden');showBar('<b>Roden:</b> Tippe einzelne Bäume oder Felsen an. Baum 1 Punkt, Fels 3 Punkte. Ziehen bewegt die Karte.',false,null);$('mOK').hidden=true}
function rodeAt(sx,sy){const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;const i=ix(x,y);if(!TREE[i])return;const c=TREE[i]===4?3:1;if(S.pts<c){toast('Keine Punkte mehr zum Roden.');return}
 S.pts-=c;TREE[i]=0;const p=W2(x+.5,y+.5);puff(p[0],p[1]-14,8);updHud()}
function bridgeTap(sx,sy){const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y)||!TT[ix(x,y)]){toast('Tippe direkt aufs Wasser.');return}if(BRIDGE[ix(x,y)]){toast('Hier ist schon eine Brücke.');return}
 const br=bridgeAt(x,y);if(!br){toast('Hier geht keine Brücke: auf beiden Seiten braucht es freies Ufer, höchstens 6 Felder Wasser.');return}
 const cost=12*br.t.length;if(!pay(cost))return;for(const i of br.t){BRIDGE[i]=1;ROAD[i]=Math.max(1,ROAD[i])}
 for(const i of[br.t[0],br.t[br.t.length-1]]){}rebuildNet();const r=rootTile();const m=comp(r);
 for(const i of[br.t[0],br.t[br.t.length-1]]){if(!m[i]){route([i%N,i/N|0],m)}}rebuildNet();
 const c=W2(x+.5,y+.5);puff(c[0],c[1],16);toast(`Brücke gebaut (${cost} Punkte).`);endMode();save()}

// Wege
function wegPanel(){if(!selSeg||!selSeg.length){closePanel();return}const L=ROAD[selSeg[0]],n=selSeg.length,br=selSeg.some(i=>BRIDGE[i]);$('pT').textContent=LVL[L]+(br?' mit Brücke':'');
 let h=`<p>${LVLD[L]} Dieser Abschnitt ist ${n} ${n===1?'Feld':'Felder'} lang.</p><p>Reitwege bringen angeschlossenen Gewerben +10 %, Fahrstraßen +20 %. Schmiede und Brauerei brauchen einen Reitweg, die Poststation eine Fahrstraße. Auf Fahrstraßen kann man nicht bauen.</p><div class="row">`;
 if(L<3){const c=upCost(L)*n;h+=`<button class="btn" data-up>Zu ${LVL[L+1]} ausbauen · ${c}</button>`}
 if(L>1){const c=downCost(L)*n;h+=`<button class="btn light" data-down>Zurückbauen · ${c}</button>`}
 h+='</div>';if(L>1&&abrissOn())h+='<p>Der Bautrupp macht Rückbau günstiger.</p>';$('pB').innerHTML=h}
function segOp(up){const L=ROAD[selSeg[0]],n=selSeg.length,c=up?upCost(L)*n:downCost(L)*n;if(!pay(c))return;for(const i of selSeg)ROAD[i]=up?L+1:L-1;rebuildNet();selSeg=segment(selSeg[0]);toast(up?`Ausgebaut zu: ${LVL[L+1]}`:`Zurückgebaut zu: ${LVL[L-1]}`);wegPanel();save()}

// Gebäude-Aktionen (für Dorfplatz, Laterne & im Innenraum)
function bldActions(b){const d=BT[b.type],dc=demoCost(b);let h='<h3>Gebäude</h3><div class="row">';
 if(b.dec){const rc=reopenCost(b);h+=`<button class="btn" data-reopen>${b.dec===3?'Wieder aufbauen':'Wieder eröffnen'} · ${rc}</button>`}
 h+=`<button class="btn light" data-move>Versetzen · ${dc}</button><button class="btn ${delArm===b.id?'red':'light'}" data-del>${delArm===b.id?'Wirklich abreißen?':'Abreißen · '+dc}</button></div>`;
 if(abrissOn())h+='<p>Der Bautrupp macht Abriss und Versetzen günstiger.</p>';return h}
function bldPanel(){const b=byId(roomB);if(!b){closePanel();return}$('pT').textContent=BT[b.type].n;$('pB').innerHTML=`<p>${esc(BT[b.type].d)}</p>`+(BT[b.type].ground?groundHtml(b):'')+bldActions(b)}
function bldAct(e){const b=byId(roomB);if(!b)return false;
 if(e.target.closest('[data-del]')){if(delArm!==b.id){delArm=b.id;rerender();return true}if(!pay(demoCost(b)))return true;delArm=null;demolish(b);const c=bCenter(b);puff(c[0],c[1]-10,20);toast(`${BT[b.type].n} abgerissen.`);roomB=null;$('room').hidden=true;closePanel();save();return true}
 if(e.target.closest('[data-move]')){if(S.pts<demoCost(b)){toast('Dafür fehlen Punkte.');return true}startPlace(b.type,b);return true}
 if(e.target.closest('[data-reopen]')){const d=BT[b.type];if(workers(b).length<d.min){toast(`Erst mindestens ${d.min} Leute einstellen.`);return true}if(!pay(reopenCost(b)))return true;b.dec=0;b.under=0;b.closed=0;toast(`${d.n} ist wieder offen.`);news(`${d.n} hat wieder geöffnet.`);rerender();save();return true}
 return false}
function rerender(){if(panel)renderPanel();if(roomB&&!$('room').hidden)renderRoomSide();if(cardP)renderCard()}

// Personen
function personRow(p){const open=openP===p.id;const jb=p.kid?jobName(p):p.job?`${jobName(p)} · ${nDays(p)} ${nDays(p)===1?'Tag':'Tage'}`:jobName(p);
 return`<div class="ppl"><button data-tog="${p.id}"><div class="av" style="background:${p.look.c}">${esc(p.first[0])}</div><div><b>${esc(p.first)} ${esc(p.sur)}, ${ageOf(p)}${p.sick?' · krank':''}</b><span>${esc(jb)}</span></div><div class="bar" title="Zufriedenheit"><i style="width:${p.sat}%;background:${satCol(p.sat)}"></i></div></button>${open?detail(p):''}</div>`}
let DTAB='job';
function detail(p){const tp=tolParts(p),t=tol(p),nm=id=>{const q=S.p.find(x=>x.id===id);return q?esc(q.first):''},fam=S.p.filter(q=>q!==p&&q.fam===p.fam),pc=v=>`+${fmt(v)}`;
 const tabs=p.kid?[['sat','Laune'],['comp','Wettkampf'],['soc','Soziales']]:[['job','Beruf'],['sat','Laune'],['comp','Wettkampf'],['soc','Soziales']];
 let tb=tabs.some(x=>x[0]===DTAB)?DTAB:tabs[0][0];let h=`<div class="det"><div class="tabs dtabs">${tabs.map(([k,l])=>`<button data-dtab="${k}" class="${tb===k?'on':''}">${l}</button>`).join('')}</div>`;
 if(p.sick)h+=`<p style="color:var(--acc)">${['','Leicht','Ernsthaft','Schwer'][p.sick.sev]} krank, noch etwa ${Math.max(1,Math.ceil((p.sick.until-gNow())/24))} Tage. ${arztOn()?'Der Arzt kümmert sich.':'Ein Arzt würde helfen.'}</p>`;
 h+='<ul>';
 if(tb==='job'){h+=`<li><em>${Math.round(eff(p)*100)}%</em><span>arbeitet mit ${Math.round(eff(p)*100)} % Kraft</span></li>`;
  h+=`<li><em>${tp.job?'✓':'·'}</em><span>Traumberuf: ${esc(favName(p))}${reqMsg(p.fav)?` (${esc(reqMsg(p.fav))})`:''}</span></li>`;
  h+=`<li><em>${tp.edu?'✓':'·'}</em><span>Ausbildung: ${p.edu?esc(eduName(p.edu)):'keine'}${p.train?` · lernt gerade ${esc(eduName(p.train.k))} (noch ${Math.max(1,p.train.until-curW())} Wochen)`:''}</span></li>`;
  if(offName(p))h+=`<li><em>★</em><span>${offName(p)}: stärkt den eigenen Berufszweig im Dorf, arbeitet selbst aber etwas weniger (${Math.round((1-offMul(p))*100)} %).</span></li>`;
  const wk=p.job?7*(t-nDays(p)):7*t;h+=`<li><em>${fmt(t)}</em><span>Arbeitstage, die ${p.sex==='f'?'sie':'er'} gut verträgt · Laune ${!p.job?'steigt (keine Arbeit)':wk>.5?'steigt':wk<-.5?'sinkt':'bleibt stabil'}</span></li></ul>`;
  if(!p.retired){const ws=S.b.filter(b=>BT[b.type].kind==='work'&&built(b));
   h+=`<div class="row"><select data-job="${p.id}" aria-label="Arbeitsstelle"><option value="">keine Arbeit</option>${ws.map(b=>{const full=workers(b).length>=BT[b.type].slots&&p.job!==b.id,nq=BT[b.type].qual===2&&p.edu!==b.type;return`<option value="${b.id}"${p.job===b.id?' selected':''}${full||nq?' disabled':''}>${esc(BT[b.type].n)}${b.type===p.fav?' ★':''}${full?' (voll)':nq?' (Ausbildung nötig)':''}</option>`}).join('')}</select></div>`;
   if(p.job){h+=`<div class="row wdays">${WD.map((d,k)=>`<button data-wd="${p.id},${k}" class="${p.wd[k]?'on':''}" aria-pressed="${!!p.wd[k]}">${d}</button>`).join('')}</div><p>${nDays(p)} Arbeitstage pro Woche. Antippen schaltet einen Tag um.</p>`;
    const st=[0,1,2,3,4,5,6].filter(k=>careStay(k).has(p.id));if(st.length)h+=`<p style="color:var(--acc)">Bleibt am ${st.map(k=>WD[k]).join(', ')} zu Hause, weil sonst niemand bei den Kleinen ist. Verteilt die Tage in der Familie anders, damit alle arbeiten können.</p>`}}
  else h+='<p>Im Ruhestand.</p>'}
 else if(tb==='sat'){h+=`<li><em>${Math.round(p.sat)}</em><span>Zufriedenheit ${p.sat>=65?'gut':p.sat>=40?'mittel':'schlecht'}</span></li>`;
  if(p.kid){const a=ageOf(p);h+=`<li><em>${a}</em><span>Jahre alt · ${a<careAge()?'braucht ständig jemanden aus der Familie zu Hause':a<15?`wird in ${15-a} ${15-a===1?'Jahr':'Jahren'} erwachsen`:''}</span></li>`}
  else{h+=`<li><em>3</em><span>Drei Arbeitstage verträgt jede und jeder. Ein gutes Leben bringt bis zu +2 (jetzt ${pc(tp.com)}), Feste bis zu +1 (jetzt ${pc(tp.fest)}).</span></li>`;
   h+=`<li><em>${tp.int>=.6?'✓':tp.int?'½':'·'}</em><span>Mag Einrichtung <span class="tag" style="background:${STY[p.style].c}">${STY[p.style].n}</span> · ${tp.n} passende Stücke zu Hause (${pc(tp.int)})</span></li>`;
   h+=`<li><em>${tp.soc>=.4?'✓':tp.soc?'½':'·'}</em><span>Wichtig: ${p.social==='Familie'?(tp.soc?'Familie, und sie ist da':'Familie, lebt aber allein'):`Freunde, hat ${p.friends.length}`} (${pc(tp.soc)})</span></li>`;
   h+=`<li><em>${tp.job?'✓':'·'}</em><span>Traumberuf (${pc(tp.job)}) · Ausbildung passt (${pc(tp.edu)})</span></li>`;
   const bd=bedOf(p);if(bd)h+=`<li><em>${bd.lvl}</em><span>Schläft auf: ${BEDL[bd.lvl][0]}${bd.o.length>1?' (Ehebett)':''} (${pc(tp.bed)})</span></li>`;
   h+=`<li><em>${tp.fest>=.5?'✓':tp.fest?'½':'·'}</em><span>Festschwung ${pc(tp.fest)}${tp.fest?`, verfliegt in etwa ${Math.ceil(tp.fest*28/7)} Wochen`:' · ein Fest bringt ihn zurück'}</span></li>`;
   h+=`<li><em>${Math.round((p.spend||.17)*100)}%</em><span>${p.spend>=.2?'Lebt freigiebig':p.spend<=.13?'Lebt sparsam':'Lebt bescheiden'}: so viel vom Lohn geht für Essen und Alltag drauf.</span></li>`}
  h+='</ul>'}
 else if(tb==='comp'){h+='</ul>';if(ageOf(p)<8)h+='<p>Noch zu jung für Wettkämpfe.</p>';else{h+=`<table class="skt"><tr><th></th><th>jetzt</th><th>Talent</th><th>Training</th></tr>${DISC.map(D=>`<tr><td>${D.n}</td><td><b>${abil(p,D.id)}</b></td><td>${talCap(p,D.id)}</td><td>${Math.round(((p.sk||{})[D.id]||0)*100)} %</td></tr>`).join('')}</table>`;
   h+=`<p>${p.wins?`${p.wins} ${p.wins===1?'Sieg':'Siege'}. `:''}${groundOf(p)?`Übt am ${esc(BT[groundOf(p).type].n)}.`:'Übt gerade nirgends.'}</p>`}}
 else{const rel=[];if(p.partner)rel.push(['Partner',nm(p.partner)]);const fk=fam.filter(q=>q.id!==p.partner);if(fk.length)rel.push(['Familie',fk.map(q=>esc(q.first)).join(', ')]);
  const rl=relsOf(p);if(rl.length)rel.push(['Verwandte',rl.map(r=>`${esc(r.p.first)} (${r.t})`).join(', ')]);rel.push(['Freunde',p.friends.map(nm).filter(Boolean).join(', ')||'noch keine']);
  h+=rel.map(([k,v])=>`<li><em>·</em><span><b>${k}:</b> ${v}</span></li>`).join('')+`<li><em>·</em><span>Wichtig ist ${p.sex==='f'?'ihr':'ihm'}: ${p.social==='Familie'?'Familie':'Freunde'}</span></li></ul>`}
 return h+'</div>'}
