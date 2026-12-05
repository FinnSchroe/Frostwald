addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);

let moveSel=null;
const bedCost=bd=>Math.round(BEDL[Math.min(3,bd.lvl+1)][1]*(bd.o.length>1?1.5:1)*priceI());
function bedUp(i){const b=byId(roomB),bd=b.beds[i];if(!bd||bd.lvl>=3)return;if(S.pts<bedCost(bd)){toast(`Dafür fehlen noch ${Math.ceil(bedCost(bd)-S.pts)} Punkte.`);return}cancelPreview();const n=BEDL[bd.lvl+1][0];UPREV={b:b.id,k:'bed',bd,v:bd.lvl+1,p:bedCost(bd),n};$('rbuyT').innerHTML=`<b>${esc(n)}</b><br><span>Vorschau im Bild · ${UPREV.p} Punkte</span>`;$('rbuyOK').textContent='Kaufen';$('rbuy').hidden=false;rerender()}
function bedMarry(i){const b=byId(roomB),bd=b.beds[i];const p=S.p.find(q=>q.id===bd.o[0]),o=p&&b.beds.find(x=>x!==bd&&x.o.includes(p.partner));if(!o){toast('Der Partner wohnt nicht hier.');return}if(!pay(20))return;bd.o=[...bd.o,...o.o];bd.lvl=Math.max(bd.lvl,o.lvl);b.beds=b.beds.filter(x=>x!==o);toast('Ehebett gebaut. Beide schlafen jetzt zufriedener.');rerender();save()}
function bedCard(i){const b=byId(roomB),bd=b.beds[i];if(!bd)return;roomTab='b';const own=bd.o.map(id=>S.p.find(p=>p.id===id)).filter(Boolean);
 cardP=null;$('pc').hidden=false;$('pcA').textContent='';$('pcA').style.background='#8a5a36';$('pcT').textContent=BEDL[bd.lvl][0]+(bd.o.length>1?' (Ehebett)':'');
 let h=`<p>Hier schläft ${own.map(p=>esc(p.first)).join(' und ')}. Ein besseres Bett schenkt jede Nacht etwas Zufriedenheit${bd.o.length>1?', das Ehebett noch ein wenig mehr':''}.</p><div class="row">`;
 if(bd.lvl<3)h+=`<button class="btn" data-bedup="${i}">${BEDL[bd.lvl+1][0]} · ${bedCost(bd)}</button>`;
 const p=own[0];if(bd.o.length===1&&p&&p.partner&&b.beds.some(x=>x!==bd&&x.o.includes(p.partner)))h+=`<button class="btn light" data-bedmar="${i}">Zum Ehebett zusammenstellen · 20</button>`;
 $('pcB').innerHTML=h+'</div>'}

// Gemeinde, Markt, Möbel ziehen
const offName=p=>S.mayor===p.id?(p.sex==='f'?'Bürgermeisterin':'Bürgermeister'):(S.council||[]).includes(p.id)?'Gemeinderat':'';
function govHtml(){const n=pop(),cm=councilMax(),ad=adults().filter(p=>!p.kid);let h=`<p>Ab 20 Einwohnern wählt das Dorf eine Bürgermeisterin oder einen Bürgermeister, ab 50 kommen 4 Leute in den Gemeinderat, ab 100 sind es 9. Du bestimmst, wer. Der Berufszweig eines Amtsträgers arbeitet im ganzen Dorf etwas besser (Bürgermeister +8 %, jedes Ratsmitglied +3 %, zusammen höchstens +20 %). Die Ämter kosten aber Zeit: Wer eines hat, arbeitet selbst etwas weniger (Bürgermeister −15 %, Rat −8 %).</p>`;
 if(n<20)return h+`<div class="kasse"><b>Noch ${20-n} Einwohner bis zur ersten Wahl.</b></div>`;
 const m=S.p.find(p=>p.id===S.mayor),opt=(sel,ex)=>`<option value="">${sel}</option>`+ad.filter(p=>!ex.includes(p.id)).map(p=>`<option value="${p.id}">${esc(pName(p))} · ${esc(jobName(p))}</option>`).join('');
 h+=`<h3>${m&&m.sex==='f'?'Bürgermeisterin':'Bürgermeister'}</h3>`;
 if(m)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(m))}</b><span>${esc(jobName(m))}${m.job?` · stärkt ${esc(DB(byId(m.job)).n)} um 8 %`:' · ohne Beruf kein Bonus'}</span></div><button class="btn light" data-mrem>Abberufen</button></div>`;
 h+=`<div class="row"><select data-gov="m" aria-label="Bürgermeister wählen">${opt(m?'Jemand anderes wählen …':'Jemanden wählen …',[S.mayor])}</select></div>`;
 h+=`<h3>Gemeinderat (${S.council.length} von ${cm})</h3>`;if(!cm)return h+`<p>Ab 50 Einwohnern gibt es einen Gemeinderat.</p>`;
 for(const id of S.council){const p=S.p.find(q=>q.id===id);if(!p)continue;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${esc(jobName(p))}</span></div><button class="btn light" data-crem="${p.id}">Entlassen</button></div>`}
 if(S.council.length<cm)h+=`<div class="row"><select data-gov="c" aria-label="Ratsmitglied wählen">${opt('Jemanden in den Rat holen …',[S.mayor,...S.council])}</select></div>`;
 return h}
function marketHtml(){const st=mktStock(),cool=mktCool(),fee=mktFee(),n=mktStalls(),si=supplyInfo();
 let h=`<h3>Markttag</h3><p>Auf dem Markt füllen die Gewerbe ihre Rohstofflager auf, etwa Mehl für die Bäckerei oder Papier für die Zeitung. Was das Dorf selbst herstellt und zurückhält, kaufen sie hier billig, den Rest teurer bei fremden Händlern. Ohne Markttag werden die Lager nach einigen Wochen leer, dann arbeiten die Betriebe nur noch mit halber Kraft. Betriebe können außerdem bis zu 30 % ihrer Ware zum Verkauf zurücklegen, die bringt hier 40 % mehr. Höchstens ein Markttag pro echtem Tag.</p>`;
 const nk=Object.keys(si.need).filter(k=>si.need[k]>=1);
 h+=`<div class="kasse"><b>${si.low?`${si.low} ${si.low===1?'Betrieb hat':'Betriebe haben'} fast leere Lager`:'Die Lager der Betriebe sind gut gefüllt'}</b><p>${nk.length?'Gebraucht wird: '+nk.map(k=>`${Math.ceil(si.need[k])} ${RES[k].n} (im Dorf ${Math.floor(S.res[k]||0)})`).join(', ')+`. Rücklagen der Betriebe: ${si.fund} Punkte.`:'Gerade braucht niemand etwas.'}</p>
  <p>${n} ${n===1?'Stand':'Stände'} mit Ware für ${Math.floor(st)} Punkte, Verkauf bringt ${Math.round(st*1.4)}. Standgeld: ${fee}.${cool>0?` Nächster Markttag in ${dur(realMin(cool))}.`:''}</p><button class="btn" data-mkt${cool>0||S.pts<fee||festActive()?' disabled':''}>Markttag abhalten</button></div>`;
 return h}
const MOVABLE=['herd','ofen','sitz','sitz2','tisch','musik','schrank','spiel'];const MULTI=['sitz','tisch','schrank','musik','spiel'];let GTAB='rat',KGPICK=null;
const IKU=b=>{const k=RVIEW==='oben'&&b&&roomsOf(b)&&roomsOf(b).some(r=>r[0]==='oben')?['items2','pos2']:['items','pos'];if(b){b[k[0]]=b[k[0]]||{};b[k[1]]=b[k[1]]||{}}return k};
const bIt=b=>b[IKU(b)[0]],bPos=b=>b[IKU(b)[1]];
function previewItem(b,x,key){cancelPreview();key=key||x.slot;const P=bPos(b);RPREV={b:b.id,sl:key,id:x.id,pk:IKU(b)[1],ik:IKU(b)[0],old:P[key]?[...P[key]]:null};if(key.includes('#')&&!P[key])P[key]=autoPos(b,key);const mv=MOVABLE.includes(x.slot)||x.id==='licht_M';
 $('rbuyT').innerHTML=`<b>${esc(x.n)}</b><br><span>${mv?'Im Bild verschieben, dann':'Vorschau,'} ${itemPrice(x)} Punkte</span>`;$('rbuyOK').textContent='Kaufen';$('rbuy').hidden=false}
function cancelPreview(){if(UPREV||RREM){UPREV=null;RREM=null;$('rbuy').hidden=true;$('rbuyOK').textContent='Kaufen'}if(!RPREV)return;const b=byId(RPREV.b),P=b&&b[RPREV.pk];if(P){if(RPREV.old)P[RPREV.sl]=RPREV.old;else delete P[RPREV.sl]}RPREV=null;$('rbuy').hidden=true}
$('rbuyX').onclick=()=>{if(RREM){RREM=null;$('rbuy').hidden=true;return}if(UPREV){UPREV=null;$('rbuy').hidden=true;rerender();return}cancelPreview();rerender()};
$('rbuyOK').onclick=()=>{if(RREM){doRemove();return}if(UPREV){buyUp();return}if(!RPREV)return;const b=byId(RPREV.b),x=ITEM[RPREV.id];if(!b){cancelPreview();return}if(!pay(itemPrice(x)))return;(b[RPREV.ik]=b[RPREV.ik]||{})[RPREV.sl]=x.id;RPREV=null;$('rbuy').hidden=true;toast(`${x.n} steht jetzt im Haus.`);rerender();save()};
let RDRAG=null,RD0=null,rcDragged=false;
const upPrice=v=>Math.round(v*priceI());
function extraKey(b,sl){const I=bIt(b);let n=2;while(I[sl+'#'+n])n++;return sl+'#'+n}
function autoPos(b,key){const P=bPos(b),I=bIt(b),occ=[];for(const k of Object.keys(I)){const bs=k.split('#')[0];if(!DEFPOS[bs])continue;occ.push(P[k]||DEFPOS[bs])}occ.push(DEFPOS.herd);for(const bd of b.beds||[])if(bd.p)occ.push([bd.p[0]+.5,bd.p[1]+.9]);
 const mx=(b.type==='kate'||b.type==='bauernhaus'||RVIEW==='oben')?5.2:6.3;let best=[1.5,2.5],bv=-1;for(let x=.7;x<=mx;x+=.35)for(let y=.6;y<=5.6;y+=.35){const d=Math.min(...occ.map(o=>Math.hypot(o[0]-x,o[1]-y)));if(d>bv){bv=d;best=[x,y]}}return best}
function askRemove(k){const b=byId(roomB);if(!b)return;if(k==='herd'){toast('Die Kochnische gehört zum Haus. Ausbauen kannst du sie oben in der Liste unter Küche.');return}const id=bIt(b)[k];if(!id)return;const v=Math.round(itemPrice(ITEM[id])*.25);RREM={b:b.id,k};$('rbuyT').innerHTML=`<b>${esc(ITEM[id].n)} entfernen?</b><br><span>Du bekommst ${v} Punkte zurück.</span>`;$('rbuyOK').textContent='Entfernen';$('rbuy').hidden=false}
function doRemove(){const b=byId(RREM.b),k=RREM.k;RREM=null;$('rbuy').hidden=true;$('rbuyOK').textContent='Kaufen';if(!b)return;const id=bIt(b)[k];if(!id)return;const v=Math.round(itemPrice(ITEM[id])*.25);delete bIt(b)[k];delete bPos(b)[k];S.pts+=v;toast(`${ITEM[id].n} weggegeben: +${v}`);updHud();rerender();save()}
function buyUp(){const U=UPREV,b=byId(U.b);if(!b||!pay(U.p))return;if(U.k==='bed')U.bd.lvl=U.v;else b[U.k]=U.v;UPREV=null;$('rbuy').hidden=true;toast(`${U.n}: fertig.`);updHud();rerender();save()}
function kitchenHtml(b){const ai=IKU(b)[0]==='items2'?1:0,kh=true,kv=kueOf(b,ai),tv=tszOf(b,ai);let h='';
 if(kh){h+=`<div class="slot"><b>Küche: ${esc(KUE[kv][0])}</b><p class="lt">${esc(KUE[kv][2])} Ab 16 Uhr wird hier gekocht.</p>${kv<3?`<div class="ch3">${KUE.slice(kv+1).map((k,i)=>{const v=kv+1+i,lk=k[3]&&!hasBuilt(k[3]);return`<button data-kue="${v}"${lk?' style="opacity:.5"':''}><b>${esc(k[0])}</b><span>${esc(k[2])}</span><span>${lk?'braucht '+esc(BT[k[3]].n):upPrice(k[1])+' Punkte'}</span></button>`}).join('')}</div>`:''}</div>`}
 h+=`<div class="slot"><b>Tischgröße: ${esc(TSZ[tv][0])} (${TSZ[tv][2]} Plätze)</b><p class="lt">An einem größeren Tisch haben große Familien Platz, und öfter kommt Besuch zum Abendessen.</p>${tv<2?`<div class="ch3">${TSZ.slice(tv+1).map((k,i)=>{const v=tv+1+i,lk=k[3]&&!hasBuilt(k[3]);return`<button data-tsz="${v}"${lk?' style="opacity:.5"':''}><b>${esc(k[0])}</b><span>${k[2]} Plätze</span><span>${lk?'braucht '+esc(BT[k[3]].n):upPrice(k[1])+' Punkte'}</span></button>`}).join('')}</div>`:''}</div>`;return h}
const rcv=$('rc');
const flo=(x,y)=>{const{u,ox,oy,mir}=FLOORM,a=(x-ox)/u,c2=(y-oy)*2/u,p=(a+c2)/2,q=(c2-a)/2;return mir?[q,p]:[p,q]};
rcv.addEventListener('pointerdown',e=>{const b=byId(roomB);if(!b||DB(b).kind!=='house'||!FLOORM)return;const r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;{const pa=panelAt(x,y);if(pa&&pa.k!==RVIEW)return}
 if(roomTab==='b'&&!RPREV){let bb=null,d3=1e9;for(const h of BHIT){const d=Math.hypot(h.x-x,h.y-y);if(d<d3){d3=d;bb=h}}if(bb&&d3<Math.max(40,FLOORM.u*1.2)){const f=flo(x,y);RD0={bed:bb.bd,x,y,dx:f[0]-bb.x0,dy:f[1]-bb.y0};try{rcv.setPointerCapture(e.pointerId)}catch(_){}}return}
 if(roomTab!=='e'&&!RPREV)return;
 let bs=null,bd=1e9;for(const h of IHIT){if(RPREV&&h.sl!==RPREV.sl&&roomTab!=='e')continue;const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;bs=h}}
 if(bs&&bd<Math.max(36,FLOORM.u*1.1)){RD0={sl:bs.sl,x,y,ox:bs.x-x,oy:bs.y-y};try{rcv.setPointerCapture(e.pointerId)}catch(_){}}});
rcv.addEventListener('pointermove',e=>{if(!RD0)return;const b=byId(roomB),r=rcv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!RDRAG&&Math.hypot(x-RD0.x,y-RD0.y)<8)return;RDRAG={sl:RD0.sl};
 if(RD0.bed){const f=flo(x,y);RD0.bed.p=[f[0]-RD0.dx,f[1]-RD0.dy];return}
 const{u}=FLOORM,zc=WALLZ[RD0.sl]||.5,sx=x+RD0.ox,sy=y+RD0.oy+u*zc,ff=flo(sx,sy);if(WALLZ[RD0.sl]){const wx=clamp(ff[0],0,RX),wy=clamp(ff[1],0,RY);bPos(b)[RD0.sl]=wx<wy?[0,clamp(wy,.5,RY-.6)]:[clamp(wx,.5,RX-.6),0];return}const fx=clamp(ff[0],.4,FURNMAX),fy=clamp(ff[1],.4,RY-.4);bPos(b)[RD0.sl]=[fx,fy]});
function rcUp(){if(!RDRAG&&RD0&&RD0.sl&&!RPREV&&!UPREV&&roomTab==='e')askRemove(RD0.sl);if(RDRAG){rcDragged=true;if(!RPREV)save()}if(RDRAG&&RD0&&RD0.bed){const bd=RD0.bed;bd.p=[clamp(bd.p[0],.1,RX-1),clamp(bd.p[1],.1,RY-1.95)]}RDRAG=null;RD0=null}
rcv.addEventListener('pointerup',rcUp);rcv.addEventListener('pointercancel',rcUp);

// Spätspiel-Oberfläche
function bookHtml(){const B=S.book;let h='<h3>Haushaltsbuch</h3>';if(!B)return h+'<p>Nach dem ersten Feierabend steht hier, was der Tag gebracht und gekostet hat.</p>';
 h+=`<div class="kasse"><b>Gestern: ${Math.round(B.net)} Punkte übrig von ${Math.round(B.gross)} erarbeiteten</b><p>Essen und Alltag der Arbeitenden: −${Math.round(B.food)} · Essen für Kinder, Alte und Leute ohne Arbeit: −${fmt(B.dep)} · Instandhaltung der Gebäude: −${fmt(B.maint)}${B.owe>=1?` · noch offen: ${Math.round(B.owe)}`:''}</p>
  <p>Die Kosten werden abends vom Tageslohn abgezogen, bevor er in die Kassen kommt. Unter null kann das Dorf nicht fallen. Schöne Häuser, gute Möbel und Ausstattung kosten mehr Instandhaltung.</p>
  <p><b>Kreisabgabe:</b> Erspartes über ${taxFree()} Punkten verliert jede Woche 12 % an den Landkreis.${B.tax?` Letzte Woche: −${B.tax}.`:''} Geld will also ausgegeben werden.</p></div>`;return h}
function villageHtml(){const vs=villages(),cost=expedCost(),fd=freeDirs(),ok=canExped();
 let h=`<h3>Neue Dörfer</h3>`;
 if(!isMain())h+=`<p>Expeditionen brechen immer vom Ursprungsdorf auf. Dafür braucht es dort mindestens ${EXP_MAIN} Einwohner, und jedes Nachbardorf, auch dieses hier, braucht mindestens ${EXP_NB}.</p>`;
 else{const sm=nbSmall();h+=`<p>Hat das Dorf mindestens ${EXP_MAIN} Einwohner (jetzt ${pop()}) und jedes Nachbardorf mindestens ${EXP_NB}, kannst du eine Expedition ausrüsten: Bis zu 5 Leute ziehen in eine Himmelsrichtung los und gründen ein neues Dorf mit höchstens ${MAXPOPN} Einwohnern. Jedes Dorf hat seine eigene Kasse, Geld wandert nicht mit. Expedition: ${cost} Punkte.</p>`;
  if(fd.length)h+=`<div class="row">${fd.map(d=>`<button class="btn light" data-exped="${d}"${!ok||S.pts<cost?' disabled':''}>${DIRN[d]}</button>`).join('')}</div>`;else h+='<p>In alle Richtungen gibt es schon Nachbardörfer.</p>';
  if(pop()<EXP_MAIN)h+=`<p>Noch ${EXP_MAIN-pop()} Einwohner bis zur nächsten Expedition.</p>`;
  if(sm.length)h+=`<p>Noch zu klein: ${sm.map(v=>`${esc(v.name)} (${v.pop||0} von ${EXP_NB})`).join(', ')}.</p>`}
 if(vs.length>1){h+='<h3>Dörfer der Region</h3>';for(const v of vs){const me=v.id===(S.vid||0);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(v.name)}${v.id===0?' (Ursprungsdorf)':''}</b><span>${me?pop():v.pop||0} von ${v.max||MAXPOPN} Einwohnern</span></div>${me?'<span class="pr">hier bist du</span>':`<button class="btn light" data-vgo="${v.id}">Hinwandern</button>`}</div>`}
  h+='<p>Am Kartenrand stehen Wegweiser zu den Nachbardörfern. Antippen bringt dich hinüber.</p>'}
 return h}
function groundHtml(b){const D=DISC.find(x=>x.id===DB(b).ground),tr=(b.tr||[]).map(id=>S.p.find(p=>p.id===id)).filter(Boolean);
 let h=`<div class="kasse"><b>Trainingsgruppe ${D.n} (${tr.length} von 6)</b><p>Wer hier übt, kommt an Werktagen abends von 17:30 bis 19:30 Uhr und wird langsam besser, aber nur bis an sein Talent heran. Das Alter zählt mit: Am besten ist man zwischen ${D.peak[0]} und ${D.peak[1]} Jahren. Üben macht auch ein wenig zufriedener.</p></div>`;
 for(const p of tr)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}, ${ageOf(p)}</b><span>Jetzt ${abil(p,D.id)} · Talent ${talCap(p,D.id)} (${talWord(p.tal[D.id])}) · Training ${Math.round((p.sk[D.id]||0)*100)} %</span></div><button class="btn light" data-trrem="${p.id}">Raus</button></div>`;
 if(tr.length<6){const cand=S.p.filter(p=>ageOf(p)>=8&&!tr.includes(p)).sort((a,c2)=>c2.tal[D.id]-a.tal[D.id]);h+=`<div class="row"><select data-tradd="${b.id}" aria-label="In die Trainingsgruppe"><option value="">Jemanden zum Training holen …</option>${cand.map(p=>`<option value="${p.id}">${esc(pName(p))}, ${ageOf(p)} · jetzt ${abil(p,D.id)}, Talent ${talCap(p,D.id)}${groundOf(p)?' · übt woanders':''}</option>`).join('')}</select></div>`}
 return h}
function compHtml(){const cool=compCool(),fee=compFee();let h=`<h3>Wettkämpfe</h3><p>Vier Disziplinen. Die acht Besten des Dorfs treten an, aber auch die Tagesform zählt: Nicht immer gewinnt die oder der Stärkste. Jeder Mensch hat eigene Talente, das Alter spielt mit, und auf den Trainingsplätzen (Bauen → Treffpunkte) werden die Leute besser. Startgeld ${fee} Punkte.${cool>0?` Nächster Wettkampf in ${dur(realMin(cool))}.`:''}</p>`;
 for(const D of discs()){const best=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,3);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${D.n}</b><span>Favoriten: ${best.map(p=>`${esc(p.first)} ${abil(p,D.id)}`).join(', ')||'niemand'}</span></div><button class="btn" data-comp="${D.id}"${cool>0||S.pts<fee||festActive()?' disabled':''}>Austragen</button></div>`}
 if(!multi())return h+'<p>Gibt es später mehrere Dörfer, treten sie hier auch gegeneinander an.</p>';
 const t=teamOf(S);h+=`<h3>Region: ${villages().length} Dörfer</h3><p>Beim Dorfwettkampf schickt jedes Dorf eine Person pro Disziplin. Das stärkere Team hat bessere Chancen, aber Glück gehört dazu. Das Siegerdorf bekommt ${cupPrize()} Punkte in seine eigene Kasse. Die Teams der anderen Dörfer stellst du dort auf.</p>`;
 for(const D of discs()){const opts=S.p.filter(p=>ageOf(p)>=8).sort((a,b)=>abil(b,D.id)-abil(a,D.id)).slice(0,25);h+=`<div class="row" style="align-items:center"><b style="min-width:9em">${D.n}</b><select data-team="${D.id}" aria-label="Team ${D.n}"><option value="">Automatisch: ${t[D.id]?esc(t[D.id].first)+' '+abil(t[D.id],D.id):'niemand'}</option>${opts.map(p=>`<option value="${p.id}"${S.team[D.id]===p.id?' selected':''}>${esc(pName(p))} · ${abil(p,D.id)}</option>`).join('')}</select></div>`}
 const cc=cupCool();h+=`<div class="kasse"><b>Dorfwettkampf</b><p>Höchstens einmal pro echtem Tag.${cc>0?` Wieder möglich in ${dur(realMin(cc))}.`:''}</p><button class="btn" data-cup${cc>0||festActive()?' disabled':''}>Dorfwettkampf austragen</button></div>`;
 const rc=regCool(),rf=regFee();if((S.vid||0)===0)h+=`<div class="kasse"><b>Regionalfest</b><p>Einmal im Monat lädt das Ursprungsdorf alle Dörfer ein. Alle werden zufriedener und bekommen vollen Festschwung. Kosten: ${rf} Punkte.${rc>0?` Wieder möglich in ${dur(realMin(rc))}.`:''}</p><button class="btn" data-reg${rc>0||S.pts<rf||festActive()?' disabled':''}>Regionalfest feiern</button></div>`;
 else h+=`<p>Das Regionalfest richtet ${esc(villages().find(v=>v.id===0).name)} aus, einmal im Monat.</p>`;return h}
function lateClick(G){
 const cp=G('[data-comp]');if(cp){const r=holdComp(cp.dataset.comp);if(!r){toast('Gerade nicht möglich.');return true}modal(`<h1>${r.D.n}</h1>${r.top.slice(0,6).map((o,i)=>`<p>${i<3?['1.','2.','3.'][i]:(i+1)+'.'} <b>${esc(pName(o.p))}</b>, ${ageOf(o.p)} Jahre · ${o.s} Punkte</p>`).join('')}<p>Das ganze Dorf hat zugeschaut: alle +3 Zufriedenheit.</p><div class="row"><button class="btn" data-close>Weiter</button></div>`);rerender();updHud();save();return true}
 if(G('[data-reg]')){if(!holdRegional())toast('Gerade nicht möglich.');rerender();updHud();save();return true}
 if(G('[data-cup]')){const r=holdCup();if(!r){toast('Gerade nicht möglich.');return true}
  modal(`<h1>Dorfwettkampf</h1>${r.disc.map(x=>`<p><b>${x.D.n}:</b> ${x.rows.map(o=>`${esc(o.name)} (${o.p?esc(o.p.first):'—'}, ${o.s})`).join(' · ')}</p>`).join('')}<h3>Wertung</h3>${r.rank.map((o,i)=>`<p>${i+1}. <b>${esc(o.name)}</b> · ${o.pts} Punkte</p>`).join('')}<p><b>${esc(r.win.name)}</b> gewinnt ${r.prize} Punkte Preisgeld für die eigene Kasse.</p><div class="row"><button class="btn" data-close>Weiter</button></div>`);rerender();updHud();save();return true}
 const tr=G('[data-trrem]');if(tr){const b=byId(roomB);b.tr=(b.tr||[]).filter(id=>id!==+tr.dataset.trrem);rerender();save();return true}
 const ex=G('[data-exped]');if(ex){expedModal(ex.dataset.exped);return true}
 const vg=G('[data-vgo]');if(vg){goVillage(+vg.dataset.vgo);return true}
 return false}
