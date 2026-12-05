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
 $('hPts').textContent=fmtP(S.pts);$('hPop').textContent=pop();$('hSat').textContent=Math.round(avg)+' %';
 $('hMouth').setAttribute('d',avg>=60?'M8 14.5q4 3.5 8 0':avg>=40?'M8 15.5h8':'M8 16.5q4-3.5 8 0');
 $('hTime').textContent=gLabel(g);{const hol=holiOf(doyOf(g));$('hWeek').textContent=LANG==='en'?`${multi()?S.vname+' · ':''}${dateOf(g)}${hol?' · '+tr(hol.n):''} · ${tr(SEASONS[SEA])} · ${tr(stage())} around 1900`:`${multi()?S.vname+' · ':''}${dateOf(g)}${hol?' · '+hol.n:''} · ${SEASONS[SEA]} · ${stage()} um 1900`}
 const nt=daylight(g%24)<.5;if(nt!==icoN){icoN=nt;$('hIco').innerHTML=nt?MOON:SUN}}
// Panels
function railOn(n){for(const b of document.querySelectorAll('.rb'))b.classList.toggle('on',b.dataset.p===n)}
function openPanel(n){closeCard();$('modal').hidden=true;if(!$('room').hidden){cancelPreview();$('room').hidden=true;roomViews()}panel=n;railOn(n);$('panel').hidden=false;renderPanel();$('pB').scrollTop=0}
function closePanel(){if(panel==='garten'&&mode==='yard'){panel=null;quitMode()}panel=null;document.body.classList.remove('gpan');selSeg=null;segPart=false;$('panel').hidden=true;railOn(mode==='roden'?'roden':null)}
$('pX').onclick=()=>{if(panel==='garten'&&mode==='yard'){if(YPL){YPL.at=null;YPL.klo=null}endMode();return}closePanel()};
for(const b of document.querySelectorAll('.rb'))b.onclick=()=>{const p=b.dataset.p;if(p==='hilfe'){intro();return}if(p==='roden'){mode==='roden'?endMode():startRoden();return}endMode();if(panel===p){closePanel();return}openPanel(p)};
function renderPanel(){document.body.classList.toggle('gpan',panel==='garten');if(panel==='bauen')buildPanel();else if(panel==='leute')leutePanel();else if(panel==='feste')festPanel();else if(panel==='weg')wegPanel();else if(panel==='bld')bldPanel();else if(panel==='garten')gardenPanel()}

function needTxt(d){const a=[];if(d.need==='water')a.push('am Wasser');if(d.need==='mount')a.push('nah am Berg');if(d.need==='forest')a.push('im Wald');if(d.road)a.push(`braucht ${LVL[d.road]}`);if(d.need==='pferd')a.push('braucht ein Pferd im Dorf');return a.length?' · '+a.join(', '):''}
function kindTxt(k){const d=BT[k];if(d.kind==='house')return`Wohnhaus für ${d.cap} · ${d.w}×${d.h} Felder`;if(d.kind==='work')return`${d.job[0]}/in · ${d.min} bis ${d.slots} Leute · ca. ${Math.round(d.rate*9)} Punkte pro Kopf und Tag${needTxt(d)}`;if(d.kind==='deco')return d.d;return`${d.w}×${d.h} Felder · ${d.d}`}
function buildPanel(){$('pT').textContent='Bauen';const tabs=[['house','Wohnen'],['work','Gewerbe'],['meet','Treffpunkte'],['misc','Sonstiges']];
 let h=`<div class="tabs">${tabs.map(([k,l])=>`<button data-btab="${k}" class="${bauTab===k?'on':''}">${l}</button>`).join('')}</div>`+resHtml();
 if(bauTab==='misc'){h+=`<button class="opt" data-bridge><canvas width="152" height="128" data-k="bruecke"></canvas><div><b>Brücke</b><span>Führt Wege über Fluss, Weiher, Flussarm oder Bach. Tippe danach aufs Wasser. 12 Punkte pro Feld.</span><span class="pr">ab 24 Punkte</span></div></button>`}
 const list=BUILDABLE.filter(k=>bauTab==='misc'?BT[k].kind==='deco':BT[k].kind===bauTab).map((k,i)=>[k,i]).sort((a,c)=>(BT[a[0]].u||0)-(BT[c[0]].u||0)||a[1]-c[1]).map(a=>a[0]);let lastU=-1;
 for(const k of list){const d=BT[k];if((d.u||0)>pop()&&d.u!==lastU){lastU=d.u;h+=`<h3 class="bu">Ab ${d.u} Einwohnern</h3>`}const lk=reqMsg(k),ex=unique(k)&&S.b.some(b=>b.type===k),c=costOf(k),rc=resCost(k),no=S.pts<c||resMissing(k).length>0;
  h+=`<button class="opt${lk||ex?' lock':''}${no?' no':''}" data-k="${k}"><canvas width="152" height="128" data-k="${k}"></canvas><div><b>${d.n}</b><span>${esc(kindTxt(k))}${d.qual?' · braucht Ausbildung':''}</span><span class="pr">${ex?'gibt es schon':lk?esc(lk):`${c} Punkte${rc?' + '+Object.entries(rc).map(([r,n])=>`${n} ${RES[r].n}`).join(' + '):''}`}</span></div></button>`}
 if(bauTab==='misc'){const c=expCost();h+=`<h3>Land erschließen</h3><p>Die Karte ist ${GW}×${GH} Felder groß. Jede Erschließung macht 12 Reihen in eine Richtung sichtbar und bebaubar. Kosten: ${c} Punkte.</p><div class="row">${[['nw','Nordwesten'],['ne','Nordosten'],['sw','Südwesten'],['se','Südosten']].filter(([k])=>k!==S.seaDir).map(([k,l])=>`<button class="btn light" data-exp="${k}"${S.pts<c?' disabled':''}>${l}</button>`).join('')}</div>`+villageHtml()}
 if(bauTab==='house')h+='<p>Neue Häuser ziehst du auf eine freie Stelle. Bäume musst du vorher roden. Ein Pfad zum Dorf entsteht von selbst.</p>';
 if(bauTab==='work')h+='<p>Jedes Gewerbe braucht eine Mindestzahl an Leuten. Mit weniger steht es still, nach vier Wochen schließt es und beginnt zu verfallen. Manche Gewerbe brauchen andere Gewerbe im Dorf, bevor du sie bauen kannst.</p>';
 $('pB').innerHTML=h;
 for(const cv2 of $('pB').querySelectorAll('canvas')){const k=cv2.dataset.k,c=cv2.getContext('2d'),d=BT[k];const o=LW;LW=1.8;
  if(k==='bruecke'){c.setTransform(1.2,0,0,1.2,0,0);const P=isoP(62,64);pf(c,[P(-1,-.6,0),P(1,-.6,0),P(1,.6,0),P(-1,.6,0)],'#5a8cbd');pf(c,[P(-1,-.25,5),P(1,-.25,5),P(1,.25,5),P(-1,.25,5)],'#a8784e')}
  else{const s2=d.w===3||d.h===3?.75:1;c.setTransform(s2,0,0,s2,0,0);drawBldg(c,k,1,76/s2,(d.kind==='deco'?96:104)/s2,0,null,0,true,null,'L',0)}LW=o}}
$('pB').addEventListener('click',e=>{const bt=e.target.closest('[data-btab]');if(bt){bauTab=bt.dataset.btab;buildPanel();return}
 if(e.target.closest('[data-bridge]')){closePanel();mode='bridge';showBar('Tippe auf das Wasser, wo die Brücke hin soll.',false,null);return}
 const o=e.target.closest('.opt[data-k]');if(o&&panel==='bauen'){const k=o.dataset.k,d=BT[k];
  {const lk=reqMsg(k);if(lk){toast(`${d.n}: ${lk}.`);return}}if(unique(k)&&S.b.some(b=>b.type===k)){toast(`${d.n} gibt es schon im Dorf.`);return}
  if(S.pts<costOf(k)){toast(`Dafür fehlen noch ${fmtP(costOf(k)-S.pts)} Punkte.`);return}{const mr=resMissing(k);if(mr.length){toast('Dafür fehlen noch '+mr.map(([r,n])=>`${n} ${RES[r].n}`).join(', ')+'.');return}}startPlace(k,null);return}
 sideClick(e,'p')});
$('pB').addEventListener('change',e=>sideChange(e));

// Platzieren, Roden, Brücke
function showBar(txt,ok,btn){$('mT').innerHTML=txt;$('mR').hidden=mode!=='place';$('mT').className=ok===false?'':ok?'':'bad';$('mOK').hidden=!btn;if(btn)$('mOK').textContent=btn;$('mbar').classList.add('on')}
function endMode(){const wasPlaza=mode==='plaza',wasYard=mode==='yard'&&YPL;if(wasYard){if(YPL.at||YPL.klo!=null||YPL.fence){YPL.at=null;YPL.klo=null;YPL.fence=false;gardenBar();return}const h=byId(YPL.h);YPL=null;mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';closePanel();if(h){openRoom(h);roomTab=GBACK||'a';renderRoomSide()}return}
 if(mode==='hdprev'&&HDPV){const b=byId(HDPV.b),bk=HDPV.back;HDPV=null;mode=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(b){openRoom(b);roomTab=bk;renderRoomSide()}return}
 if(mode==='hsitz'&&HSP){if(HSP.at){HSP.at=null;hsBar();return}const b=byId(HSP.b);HSP=null;mode=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(b){openRoom(b);roomTab='wk';renderRoomSide()}return}mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';railOn(panel);if(wasPlaza)openPanel('feste')}
$('mX').onclick=endMode;
function startPlace(type,mv){closePanel();roomB=null;$('room').hidden=true;mode='place';const rot=mv?mv.rot||0:0,d=DT(type,rot);
 let x,y;if(mv){x=mv.x;y=mv.y}else{const t=w2t(cam.x,cam.y);x=t[0]-Math.floor(d.w/2);y=t[1]-Math.floor(d.h/2)}
 ghost={type,rot,x:clamp(x,0,N-d.w),y:clamp(y,0,N-d.h),mv,v:mv?mv.v:rnd()*5|0};evalGhost()}
function rotGhost(){if(!ghost)return;const d0=DB(ghost);ghost.rot=((ghost.rot||0)+1)%4;const d=DB(ghost);const cx=ghost.x+d0.w/2,cy=ghost.y+d0.h/2;ghost.x=clamp(Math.round(cx-d.w/2),GX0,GX0+GW-d.w);ghost.y=clamp(Math.round(cy-d.h/2),GY0,GY0+GH-d.h);evalGhost()}
function evalGhost(){const g=ghost,d=DB(g),self=g.mv?g.mv.id:0;const msg=canPlace(g.type,g.x,g.y,self,g.rot),cost=g.mv?demoCost(g.mv):costOf(g.type);
 g.ok=!msg;g.path=null;g.ent=null;const en=entOf(g.type,g.x,g.y,self,g.rot);g.side=en?en.side:null;if(en){g.ent=en.e;g.face=en.face}
 if(g.ok&&en&&ROOTM){const keep=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){const k=ix(g.x+i,g.y+j);keep.push([k,OCC[k]]);OCC[k]=-1}let p=route(g.ent,ROOTM,true);if(!p){const q=route(g.ent,ROOTM,true,true);if(q&&bridgeRunsOK(q))p=q}for(const[k,v]of keep)OCC[k]=v;g.path=p;
  if(!p)g.warn='Kein Weg ins Dorf möglich, auch nicht mit einer neuen Brücke (höchstens 6 Felder Wasser).'}
 const nm=(g.mv?`${d.n} versetzen`:d.n)+(g.type==='koppel'||g.type==='feld'?' · '+attachTxt(g):''),pc=pathCost(g.path);g.pc=pc;
 if(g.ok)showBar(`<b>${nm}</b> · ${g.path?(pc.n?`Neuer Pfad: ${pc.n} ${pc.n===1?'Feld':'Felder'}${pc.t?`, ${pc.t} ${pc.t===1?'Baum':'Bäume'} fällen`:''}${pc.r?`, ${pc.r} ${pc.r===1?'Fels':'Felsen'} weg`:''}${pc.b?`, neue Brücke über ${pc.b} ${pc.b===1?'Feld':'Felder'}`:''} (${pc.c} Punkte).`:'Liegt schon am Weg.'):'Ohne Weg ins Dorf!'} ${g.side?`Eingang: ${{L:'vorne links',R:'vorne rechts',T:'hinten rechts',K:'hinten links'}[g.side]}.`:''} Zum Verschieben ziehen.`,true,`Hier bauen · ${cost+pc.c}`);
 else showBar(`<b>${nm}:</b> ${esc(msg)} Zum Verschieben ziehen.`,null,null)}
$('mR').onclick=()=>{if(mode==='place')rotGhost()};
$('mOK').onclick=()=>{if(mode!=='place'||!ghost||!ghost.ok)return;const g=ghost;
 const pcc=(g.pc&&g.pc.c)||0;
 if(g.mv){if(!pay(demoCost(g.mv)+pcc))return;if(g.pc&&g.pc.b&&g.path){for(const i of g.path){if(TT[i]&&!BRIDGE[i])BRIDGE[i]=1;if(!ROAD[i]&&!PLZ[i]){ROAD[i]=1;TREE[i]=0}}}moveB(g.mv,g.x,g.y,g.rot);toast(`${DB(g).n} wird versetzt.`)}
 else{if(reqMsg(g.type))return;{const mr=resMissing(g.type);if(mr.length){toast('Dafür fehlen noch '+mr.map(([r,n])=>`${n} ${RES[r].n}`).join(', ')+'.');return}}if(S.pts<costOf(g.type)+pcc){toast(`Dafür fehlen noch ${Math.ceil(costOf(g.type)+pcc-S.pts)} Punkte.`);return}payRes(g.type);pay(costOf(g.type)+pcc);if(g.pc&&g.pc.b&&g.path){for(const i of g.path){if(TT[i]&&!BRIDGE[i])BRIDGE[i]=1;if(!ROAD[i]&&!PLZ[i]){ROAD[i]=1;TREE[i]=0}}}placeB(g.type,g.x,g.y,g.rot);toast(`${DB(g).n} wird gebaut …${g.pc&&g.pc.b?' Die Brücke gleich mit.':''}`)}
 const c=W2(g.x+DB(g).w/2,g.y+DB(g).h/2);puff(c[0],c[1]-10,14);endMode();save()};
let LTOOL='roden';
const LCOST={roden:1,pflanzen:3,bach:15,fluss:30,fuellen:10};
const lPrice=k=>k==='roden'?1:Math.round(LCOST[k]*priceI());
const LTXT={roden:'Bäume oder Felsen antippen. Baum 1, Fels 3 Punkte.',pflanzen:'Freie Wiese antippen. Wald hilft Holzfällern.',bach:'Freies Feld neben Wasser oder Bach antippen. Wege dürfen drüber.',fluss:'Bach am Wasser antippen. Am Flussarm gehen Fischer, Mühle und Co.',fuellen:'Selbst gegrabenes Wasser antippen.'};
function startRoden(){closePanel();mode='roden';railOn('roden');landBar();$('mOK').hidden=true;$('mX').textContent='Fertig'}
function landBar(){const T=[['roden','Roden'],['pflanzen','Pflanzen'],['bach','Bach'],['fluss','Flussarm'],['fuellen','Zuschütten']];
 showBar(`<span class="ltools">${T.map(([k,l])=>`<button class="btn ${LTOOL===k?'':'light'}" data-ltool="${k}">${l}${k==='roden'?'':' · '+lPrice(k)}</button>`).join('')}</span><span class="lt">${LTXT[LTOOL]}</span>`,false,null);$('mOK').hidden=true}
$('mT').addEventListener('click',e=>{const b=e.target.closest('[data-ltool]');if(b){LTOOL=b.dataset.ltool;landBar()}});
function landAt(sx,sy){if(LTOOL==='roden'){rodeAt(sx,sy);return}const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;const i=ix(x,y),c=lPrice(LTOOL),p=W2(x+.5,y+.5);
 const nbw=f=>NB.some(([a,b])=>inMap(x+a,y+b)&&f(ix(x+a,y+b))),free=()=>!TT[i]&&!ELEV[i]&&!OCC[i]&&!ROAD[i]&&!PLZ[i];
 const fail=m=>{toast(m);return};
 if(LTOOL==='pflanzen'){if(TREE[i])return fail('Hier steht schon ein Baum.');if(!free())return fail('Nur auf freier Wiese.');if(!pay(c))return;TREE[i]=hsh(x*3,y*7)>.65?2:1}
 else if(LTOOL==='bach'){if(TREE[i])return fail('Erst roden.');if(!free())return fail('Nur auf freier Wiese, nicht auf Wegen.');if(!nbw(k=>TT[k]>0))return fail('Ein Bach muss an Wasser oder einen anderen Bach grenzen.');if(!pay(c))return;TT[i]=2;S.dug=S.dug||[];S.dug.push(i)}
 else if(LTOOL==='fluss'){if(TT[i]!==2)return fail('Tippe auf einen Bach.');if(ROAD[i])return fail('Über diesen Bach führt ein Weg. Erst den Weg verlegen.');if(!nbw(WET))return fail('Der Flussarm muss an Fluss, Weiher oder einen anderen Flussarm grenzen.');if(!pay(c))return;TT[i]=3}
 else if(LTOOL==='fuellen'){if(!TT[i])return fail('Hier ist kein Wasser.');if(!(S.dug||[]).includes(i))return fail('Nur selbst gegrabene Bäche und Flussarme lassen sich zuschütten.');if(OCC[i])return fail('Hier steht etwas.');if(!pay(c))return;TT[i]=0;BRIDGE[i]=0;S.dug=S.dug.filter(k=>k!==i)}
 puff(p[0],p[1]-6,8);rebuildNet();updHud();save()}
function rodeAt(sx,sy){const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;const i=ix(x,y);if(!TREE[i])return;const c=TREE[i]===4?3:1;if(S.pts<c){toast('Keine Punkte mehr zum Roden.');return}
 S.pts-=c;TREE[i]=0;const p=W2(x+.5,y+.5);puff(p[0],p[1]-14,8);updHud()}
function bridgeTap(sx,sy){const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y)||!TT[ix(x,y)]){toast('Tippe direkt aufs Wasser.');return}if(BRIDGE[ix(x,y)]){toast('Hier ist schon eine Brücke.');return}
 const br=bridgeAt(x,y);if(!br){toast('Hier geht keine Brücke: auf beiden Seiten braucht es freies Ufer, höchstens 6 Felder Wasser.');return}
 const cost=12*br.t.length;if(!pay(cost))return;for(const i of br.t){BRIDGE[i]=1;ROAD[i]=Math.max(1,ROAD[i])}
 for(const i of[br.t[0],br.t[br.t.length-1]]){}rebuildNet();const r=rootTile();const m=comp(r);
 for(const i of[br.t[0],br.t[br.t.length-1]]){if(!m[i]){route([i%N,i/N|0],m)}}rebuildNet();
 const c=W2(x+.5,y+.5);puff(c[0],c[1],16);toast(`Brücke gebaut (${cost} Punkte).`);endMode();save()}

// Wege
let segPart=false,segTap=null;
function wegPanel(){if(!selSeg||!selSeg.length){closePanel();return}const L=ROAD[selSeg[0]],n=selSeg.length,br=selSeg.some(i=>BRIDGE[i]);$('pT').textContent=LVL[L]+(br?' mit Brücke':'');
 let h=`<p>${LVLD[L]} ${segPart?`<b>Teilstück:</b> ${n} ${n===1?'Feld':'Felder'} gewählt. Tippe weitere Felder dieses Wegs an, um sie hinzuzufügen oder wegzunehmen.`:`Dieser Abschnitt ist ${n} ${n===1?'Feld':'Felder'} lang.`}</p><div class="row"><button class="btn light" data-segpart>${segPart?'Ganzen Abschnitt wählen':'Nur einzelne Felder wählen'}</button></div><p>Reitwege bringen angeschlossenen Gewerben +10 %, Fahrstraßen +20 %. Schmiede und Brauerei brauchen einen Reitweg, die Poststation eine Fahrstraße. Auf Fahrstraßen kann man nicht bauen.</p><div class="row">`;
 if(L<3){const c=upCost(L)*n;h+=`<button class="btn" data-up>Zu ${LVL[L+1]} ausbauen · ${c}</button>`}
 if(L>1){const c=downCost(L)*n;h+=`<button class="btn light" data-down>Zurückbauen · ${c}</button>`}
 h+='</div>';if(L>1&&abrissOn())h+='<p>Der Bautrupp macht Rückbau günstiger.</p>';$('pB').innerHTML=h}
function segOp(up){const L=ROAD[selSeg[0]],n=selSeg.length,c=up?upCost(L)*n:downCost(L)*n;if(!pay(c))return;for(const i of selSeg)ROAD[i]=up?L+1:L-1;rebuildNet();if(!segPart)selSeg=segment(selSeg[0]);toast(up?`Ausgebaut zu: ${LVL[L+1]}`:`Zurückgebaut zu: ${LVL[L-1]}`);wegPanel();save()}

// Gebäude-Aktionen (für Dorfplatz, Laterne & im Innenraum)
function bldActions(b){const d=DB(b),dc=demoCost(b);let h='<h3>Gebäude</h3><div class="row">';
 if(b.dec){const rc=reopenCost(b);h+=`<button class="btn" data-reopen>${b.dec===3?'Wieder aufbauen':d.kind==='house'?'Renovieren':'Wieder eröffnen'} · ${rc}</button>`}
 h+=`<button class="btn light" data-move>Versetzen · ${dc}</button><button class="btn ${delArm===b.id?'red':'light'}" data-del>${delArm===b.id?'Wirklich abreißen?':'Abreißen · '+dc}</button></div>`;
 if(abrissOn())h+='<p>Der Bautrupp macht Abriss und Versetzen günstiger.</p>';return h}
function bldPanel(){const b=byId(roomB);if(!b){closePanel();return}$('pT').textContent=DB(b).n;$('pB').innerHTML=`<p>${esc(DB(b).d)}</p>`+(b.type==='feld'?fieldHtml(b):b.type==='koppel'?koppelHtml(b):b.type==='unterstand'?shelterHtml(b):b.type==='friedhof'?graveHtml(b):'')+(DB(b).open?meetInfo(b)+`<p>${SEA===0?'Gerade ist Winter: Die Tische sind eingeschneit, nur wenige kommen vorbei.':SEA===2?'Hochsommer: Abends ist hier das halbe Dorf.':'Bei mildem Wetter sitzen die Leute abends gern draußen.'} Hier entstehen Freundschaften${DB(b).c>.05?' und manchmal Paare':''}.</p>`:'')+(DB(b).ground?groundHtml(b):'')+bldActions(b)}
function bldAct(e){const b=byId(roomB);if(!b)return false;
 if(e.target.closest('[data-del]')){if(delArm!==b.id){delArm=b.id;rerender();return true}if(!pay(demoCost(b)))return true;delArm=null;demolish(b);const c=bCenter(b);puff(c[0],c[1]-10,20);toast(`${DB(b).n} abgerissen.`);roomB=null;$('room').hidden=true;closePanel();save();return true}
 if(e.target.closest('[data-move]')){if(S.pts<demoCost(b)){toast('Dafür fehlen Punkte.');return true}startPlace(b.type,b);return true}
 {const xr=e.target.closest('[data-reopen]');if(xr&&xr.dataset.reopen)return false}
 if(e.target.closest('[data-reopen]')){const d=DB(b);if(d.kind==='work'&&workers(b).length<d.min){toast(`Erst mindestens ${d.min} Leute einstellen.`);return true}if(!pay(reopenCost(b)))return true;b.dec=0;b.under=0;b.closed=0;toast(d.kind==='house'?`${d.n} ist renoviert.`:`${d.n} ist wieder offen.`);news(d.kind==='house'?`${d.n} wurde renoviert und kann wieder bezogen werden.`:`${d.n} hat wieder geöffnet.`);rerender();save();return true}
 return false}
