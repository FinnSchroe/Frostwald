function rerender(){if(panel)renderPanel();if(roomB&&!$('room').hidden)renderRoomSide();if(cardP)renderCard()}

// Personen
function personRow(p){const open=openP===p.id;const jb=p.kid?jobName(p)+(ageFr(p)<10?' · betreut von '+careTxt(p,Math.floor(gNow()/24)%7,true):''):p.job?`${jobName(p)} · ${nDays(p)} ${nDays(p)===1?'Tag':'Tage'}`:jobName(p);
 return`<div class="ppl"><button data-tog="${p.id}"><div class="av" style="background:${p.look.c}">${esc(p.first[0])}</div><div><b>${esc(p.first)} ${esc(p.sur)}, ${ageOf(p)}${p.sick?' · krank':''}</b><span>${esc(jb)}</span></div><div class="bar" title="Zufriedenheit"><i style="width:${p.sat}%;background:${satCol(p.sat)}"></i></div></button>${open?(panel==='leute'?`<div class="row" style="margin:4px 0 0"><button class="btn light" data-show="${p.id}">Im Dorf zeigen</button></div>`:'')+detail(p):''}</div>`}
let DTAB='job',LSORT='haus',JOBPICK=null;
function detail(p){const tp=tolParts(p),t=tol(p),nm=id=>{const q=S.p.find(x=>x.id===id);return q?esc(q.first):''},fam=S.p.filter(q=>q!==p&&q.fam===p.fam),pc=v=>`+${fmt(v)}`;
 const tabs=p.kid?[['sat','Laune'],['comp','Wettkampf'],['soc','Soziales']]:[['job','Beruf'],['sat','Laune'],['comp','Wettkampf'],['soc','Soziales']];
 let tb=tabs.some(x=>x[0]===DTAB)?DTAB:tabs[0][0];let h=`<div class="det"><div class="tabs dtabs">${tabs.map(([k,l])=>`<button data-dtab="${k}" class="${tb===k?'on':''}">${l}</button>`).join('')}</div>`;
 if(p.sick)h+=`<p style="color:var(--acc)">${['','Leicht','Ernsthaft','Schwer'][p.sick.sev]} krank, noch etwa ${Math.max(1,Math.ceil((p.sick.until-gNow())/24))} Tage. ${arztOn()?'Der Arzt kümmert sich.':'Ein Arzt würde helfen.'}</p>`;
 h+='<ul>';
 if(tb==='job'){h+=`<li><em>${Math.round(eff(p)*100)}%</em><span>arbeitet mit ${Math.round(eff(p)*100)} % Kraft</span></li>`;
  {const jb=p.job&&byId(p.job),top=Object.keys(BT).filter(k=>BT[k].kind==='work'&&BT[k].job&&BT[k].rate>0).sort((a,c)=>aptOf(p,c)-aptOf(p,a)).slice(0,3);h+=`<li><em>${'★'.repeat(qualOf(p))||'·'}</em><span>Bildung: ${QW[qualOf(p)]} (bringt ${qualOf(p)*6} % mehr Leistung)</span></li>`;if(jb)h+=`<li><em>${dots3(aptOf(p,jb.type))}</em><span>Eignung für ${esc(DB(jb).n)}: ${Math.round((jobFit(p,jb)-1)*100)>=0?'+':''}${Math.round((jobFit(p,jb)-1)*100)} % Leistung</span></li>`;h+=`<li><em>·</em><span>Am besten geeignet für: ${top.map(k=>esc(BT[k].n)).join(', ')}</span></li>`}
  h+=`<li><em>${tp.job?'✓':'·'}</em><span>Traumberuf: ${esc(favName(p))}${reqMsg(p.fav)?` (${esc(reqMsg(p.fav))})`:''}</span></li>`;
  h+=`<li><em>${tp.edu?'✓':'·'}</em><span>Ausbildung: ${p.edu?esc(eduName(p.edu)):'keine'}${p.train?` · lernt gerade ${esc(eduName(p.train.k))} (noch ${Math.max(1,p.train.until-curW())} Wochen)`:''}</span></li>`;
  if(offName(p))h+=`<li><em>★</em><span>${offName(p)}: stärkt den eigenen Berufszweig im Dorf, arbeitet selbst aber etwas weniger (${Math.round((1-offMul(p))*100)} %).</span></li>`;
  const wk=p.job?7*(t-nDays(p)):7*t;h+=`<li><em>${fmt(t)}</em><span>Arbeitstage, die ${p.sex==='f'?'sie':'er'} gut verträgt · Laune ${!p.job?'steigt (keine Arbeit)':wk>.5?'steigt':wk<-.5?'sinkt':'bleibt stabil'}</span></li></ul>`;
  if(!p.retired){const ws=S.b.filter(b=>DB(b).kind==='work'&&built(b));
   {const jb=p.job&&byId(p.job);h+=`<div class="jobsel"><button class="btn ${JOBPICK===p.id?'':'light'}" data-jobpick="${p.id}">${jb?'Arbeitet in: <b>'+esc(DB(jb).n)+'</b>':'Arbeitsstelle wählen'} ${JOBPICK===p.id?'▲':'▼'}</button></div>`;
    if(JOBPICK===p.id){const ws=S.b.filter(b=>DB(b).kind==='work'&&built(b)).sort((a,c)=>((c.type===p.fav)-(a.type===p.fav))||(DB(a).n<DB(c).n?-1:1));
     h+='<div class="jobl">'+(p.job?`<button class="jobc" data-setjob="${p.id},0"><b>Keine Arbeit</b><span>Freie Zeit, die Laune steigt</span></button>`:'')+ws.map(b=>{const d=DB(b),n=workers(b).length,full=n>=slotsOf(b)&&p.job!==b.id,nq=d.qual===2&&p.edu!==b.type,cur=p.job===b.id,fav=b.type===p.fav;
      return`<button class="jobc${cur?' cur':''}${fav?' fav':''}" data-setjob="${p.id},${b.id}"${full||nq?' disabled':''}><b>${fav?'★ ':''}${esc(d.n)}</b><span>Eignung ${dots3(aptOf(p,b.type))} · ${n} von ${slotsOf(b)} Stellen${cur?' · arbeitet hier':full?' · voll':nq?' · Ausbildung nötig':d.qual&&p.edu===b.type?' · gelernt':d.qual?' · ohne Ausbildung schwächer':''}${fav?' · Traumberuf':''}</span></button>`}).join('')+'</div>'}}
   if(mschutz(p))h+=`<p style="color:var(--acc)">${p.preg?'Mutterschutz vor der Geburt':'Mutterschutz nach der Geburt'}: arbeitet ${p.preg?`etwa ${Math.max(1,p.preg.due-curW())} Wochen bis zur Geburt`:`noch etwa ${Math.max(1,p.ms-curW())} Wochen`} nicht.</p>`;
   if(isTeen(p))h+=`<p>Mit ${ageOf(p)} geht ${p.sex==='f'?'sie':'er'} unter der Woche zur Schule und darf nur am Wochenende aushelfen. Mit 18 ist ${p.sex==='f'?'sie':'er'} volljährig.</p>`;
   if(p.job){const dd=dutyDays(p);h+=`<div class="row wdays">${WD.map((d,k)=>dd.includes(k)?`<button data-wd="${p.id},${k}" class="care" aria-disabled="true" title="Kinderbetreuung">${d}<small>Kinder</small></button>`:`<button data-wd="${p.id},${k}" class="${p.wd[k]?'on':''}" aria-pressed="${!!p.wd[k]}">${d}</button>`).join('')}</div><p>${nDays(p)} Arbeitstage pro Woche${dd.length?`, davon ${dd.length} mit den Kindern der Kindergruppe (zählen als Arbeitstag)`:''}. Antippen schaltet einen Tag um.</p>`;
    const lo=[0,1,2,3,4,5,6].filter(k=>careCalcC(k).prob.some(x=>x.p===p));if(lo.length)h+=`<p style="color:var(--acc)"><b>Aufsichtsproblem:</b> Am ${lo.map(k=>WD[k]).join(', ')} arbeiten alle Erwachsenen im Haus. Das Los hat entschieden: ${esc(p.first)} bleibt bei den Kindern und kann nicht arbeiten. Abhilfe: Arbeitstage anders verteilen oder eine Kindergruppe (Leute → Kinder).</p>`}}
  else h+='<p>Im Ruhestand.</p>'}
 else if(tb==='sat'){h+=`<li><em>${Math.round(p.sat)}</em><span>Zufriedenheit ${p.sat>=65?'gut':p.sat>=40?'mittel':'schlecht'}</span></li>`;
  if(p.kid){const a=ageOf(p);h+=`<li><em>${a}</em><span>Jahre alt · ${a<careAge()?'braucht ständig jemanden aus der Familie zu Hause':a<16?`darf in ${16-a} ${16-a===1?'Jahr':'Jahren'} ein wenig arbeiten, mit 18 ist ${p.sex==='f'?'sie':'er'} volljährig`:''}</span></li>`}
  else{h+=`<li><em>3</em><span>Drei Arbeitstage verträgt jede und jeder. Ein gutes Leben bringt bis zu +2 (jetzt ${pc(tp.com)}), Feste bis zu +1 (jetzt ${pc(tp.fest)}).</span></li>`;
   h+=`<li><em>${tp.int>=.6?'✓':tp.int?'½':'·'}</em><span>Mag Einrichtung <span class="tag" style="background:${STY[p.style].c}">${STY[p.style].n}</span> · ${tp.n} passende Stücke zu Hause (${pc(tp.int)})</span></li>`;
   h+=`<li><em>${tp.soc>=.4?'✓':tp.soc?'½':'·'}</em><span>Wichtig: ${p.social==='Familie'?(tp.soc?'Familie, und sie ist da':'Familie, lebt aber allein'):`Freunde, hat ${p.friends.length}`} (${pc(tp.soc)})</span></li>`;
   h+=`<li><em>${tp.job?'✓':'·'}</em><span>Traumberuf (${pc(tp.job)}) · Ausbildung passt (${pc(tp.edu)})</span></li>`;
   const bd=bedOf(p);if(bd)h+=`<li><em>${bd.lvl}</em><span>Schläft auf: ${BEDL[bd.lvl][0]}${bd.o.length>1?' (Ehebett)':''} (${pc(tp.bed)})</span></li>`;
   h+=`<li><em>${tp.fest>=.5?'✓':tp.fest?'½':'·'}</em><span>Festschwung ${pc(tp.fest)}${tp.fest?`, verfliegt in etwa ${Math.ceil(tp.fest*28/7)} Wochen`:' · ein Fest bringt ihn zurück'}</span></li>`;
   h+=`<li><em>${Math.round((p.spend||.17)*100)}%</em><span>${p.spend>=.2?'Lebt freigiebig':p.spend<=.13?'Lebt sparsam':'Lebt bescheiden'}: so viel vom Lohn geht für Essen und Alltag drauf.</span></li>`}
  h+='</ul>'}
 else if(tb==='comp'){h+='</ul>';if(ageOf(p)<8)h+='<p>Noch zu jung für Wettkämpfe.</p>';else{h+=`<table class="skt"><tr><th></th><th>jetzt</th><th>Talent</th><th>Training</th></tr>${discs().map(D=>`<tr><td>${D.n}</td><td><b>${abil(p,D.id)}</b></td><td>${talCap(p,D.id)}</td><td>${Math.round(((p.sk||{})[D.id]||0)*100)} %</td></tr>`).join('')}</table>`;
   h+=`<p>${p.wins?`${p.wins} ${p.wins===1?'Sieg':'Siege'}. `:''}${groundOf(p)?`Übt am ${esc(DB(groundOf(p)).n)}.`:'Übt gerade nirgends.'}</p>`}}
 else{const rel=[];if(p.partner)rel.push(['Partner',nm(p.partner)]);const fk=fam.filter(q=>q.id!==p.partner);if(fk.length)rel.push(['Familie',fk.map(q=>esc(q.first)).join(', ')]);
  const rl=relsOf(p);if(rl.length)rel.push(['Verwandte',rl.map(r=>`${esc(r.p.first)} (${r.t})`).join(', ')]);rel.push(['Freunde',p.friends.map(nm).filter(Boolean).join(', ')||'noch keine']);
  h+=rel.map(([k,v])=>`<li><em>·</em><span><b>${k}:</b> ${v}</span></li>`).join('')+`<li><em>·</em><span>Wichtig ist ${p.sex==='f'?'ihr':'ihm'}: ${p.social==='Familie'?'Familie':'Freunde'}</span></li>`+socExtra(p)+'</ul>'+wishHtml(p)}
 return h+'</div>'}
function sideClick(e,where){if(bldAct(e))return;const G=sel=>e.target.closest(sel);
 const dt=G('[data-dtab]');if(dt){DTAB=dt.dataset.dtab;rerender();return}
 const tg=G('[data-tog]');if(tg){const id=+tg.dataset.tog;openP=openP===id?null:id;rerender();return}
 const wd=G('[data-wd]');if(wd){const[id,k]=wd.dataset.wd.split(',').map(Number),p=S.p.find(q=>q.id===id);if(dutyOn(p,k)){toast(`Am ${WD[k]} passt ${p.first} auf die Kinder der Kindergruppe auf. Ändern unter Leute → Kinder.`);return}kgBump();if(isTeen(p)){if(k<5){toast('Unter der Woche ist Schule. Aushelfen geht nur am Wochenende.');return}p.wd[k]=p.wd[k]?0:1}else p.wd[k]=p.wd[k]?0:1;save();rerender();return}
 const hi=G('[data-hire]');if(hi){const p=S.p.find(q=>q.id===+hi.dataset.hire),b=byId(roomB);if(workers(b).length>=slotsOf(b)){toast('Alle Stellen sind besetzt.');return}if(DB(b).qual===2&&p.edu!==b.type){toast('Dafür braucht es eine Ausbildung.');return}p.job=b.id;p.wd=isTeen(p)?[0,0,0,0,0,1,0]:[1,1,1,0,0,0,0];setFounder(b,p);openP=p.id;save();rerender();toast(isTeen(p)?`${p.first} hilft hier samstags aus.`:`${p.first} arbeitet jetzt hier, Mo bis Mi.`);return}
 const tb=G('[data-tab]');if(tb){if(where!=='p'&&tb.dataset.tab==='g'){const hb=byId(roomB);if(hb&&DB(hb).kind==='house'){openGarden(hb);return}}if(where==='p')leuteTab=tb.dataset.tab;else{roomTab=tb.dataset.tab;cancelPreview();const rb=byId(roomB);if(rb&&ROOMS[rb.type]&&RVIEW!=='oben'){if(roomTab==='b')RVIEW='kammer';else if(roomTab==='e')RVIEW='stube';roomViews()}}rerender();return}
 const fe=G('[data-fest]');if(fe){startFest(festById(fe.dataset.fest));rerender();updHud();save();return}
 const de=G('[data-dec]');if(de){const d=DECOR.find(x=>x.id===de.dataset.dec);if(!pay(decorPrice(d)))return;S.decor.push(d.id);toast(`${d.n} steht jetzt auf dem Dorfplatz.`);rerender();save();return}
 const it=G('[data-item]');if(it){const b=byId(roomB),x=ITEM[it.dataset.item],am=ADDSL===x.slot;if(bIt(b)[x.slot]===x.id&&!am)return;const lk=itemLock(x);if(lk){toast(`${x.n}: ${lk}.`);return}
  if(S.pts<itemPrice(x)){toast(`Dafür fehlen noch ${Math.ceil(itemPrice(x)-S.pts)} Punkte.`);return}if(am){ADDSL=null;previewItem(b,x,extraKey(b,x.slot));rerender()}else previewItem(b,x);return}
 if(G('[data-col]')){const r=$('rc').getBoundingClientRect();collect(byId(roomB),r.left+r.width/2,r.top+r.height/2);rerender();return}
 if(G('[data-segpart]')){segPart=!segPart;selSeg=segPart?[segTap!=null&&selSeg.includes(segTap)?segTap:selSeg[0]]:segment(selSeg[0]);wegPanel();return}
 if(G('[data-up]')){segOp(true);return}if(G('[data-down]')){segOp(false);return}
 const go=G('[data-goto]');if(go){const b=byId(+go.dataset.goto);if(b&&built(b)){closeCard();openRoom(b)}return}
 const ex=G('[data-exp]');if(ex){const c=expCost();if(!pay(c))return;expandMap(ex.dataset.exp,12);S.exp=(S.exp||0)+1;DEER.length=0;toast('Neues Land erschlossen.');save();rerender();return}
 const wu=G('[data-wup]');if(wu){const b=byId(roomB),k=wu.dataset.wup;if(upLvl(b,k)>=3)return;if(!pay(upCostOf(b,k)))return;b.up=b.up||{};b.up[k]=upLvl(b,k)+1;toast(`${upName(b.type,k)}: Stufe ${b.up[k]}.`);rerender();save();return}
 const an=G('[data-anim]');if(an){const b=byId(roomB),a=an.dataset.anim;b.animals=b.animals||[];if(b.animals.length>=animCap(b)){toast('Kein Platz mehr. Eine Koppel in der Nähe oder ein größerer Stall schafft Platz.');return}if(b.animals.length>=winterCap(b))toast('Achtung: Im Winter hat dieses Tier keinen Platz unter Dach. Baue einen Unterstand an die Koppel.');if(!pay(animPrice(a)))return;const o=animObj(a);b.animals.push(o);toast(`${ANIM[a].n}${o.n?' '+o.n:''} ist eingezogen.`);rerender();save();return}
 const ar=G('[data-arem]');if(ar){const b=byId(roomB),a=(b.animals||[]).find(x=>x.id===+ar.dataset.arem);if(!a)return;const v=Math.round(animPrice(a.t)/3);b.animals=b.animals.filter(x=>x!==a);S.pts+=v;toast(`${ANIM[a.t].n}${a.n?' '+a.n:''} an einen Nachbarhof verkauft: +${v}`);updHud();rerender();save();return}
 const kp=G('[data-keep]');if(kp){const b=byId(roomB);b.keep=+kp.dataset.keep;rerender();save();return}
 const rv=G('[data-resv]');if(rv){const b=byId(roomB);b.resv=+rv.dataset.resv;rerender();save();return}
 if(G('[data-mkt]')){const r=holdMarket();if(!r)toast(mktCool()>0?'Der nächste Markttag ist noch nicht möglich.':S.pts<mktFee()?'Für das Standgeld fehlen noch Punkte.':festActive()?'Gerade läuft ein Fest.':'Es gibt noch nicht genug Ware für den Markt.');rerender();updHud();save();return}
 if(lateClick(G))return;if(lifeClick(G))return;
 const gm=G('[data-crem]');if(gm){S.council=S.council.filter(id=>id!==+gm.dataset.crem);rerender();save();return}
 if(G('[data-mrem]')){S.mayor=null;rerender();save();return}
 const tr=G('[data-train]');if(tr){const b=byId(roomB),[pid,k]=tr.dataset.train.split(','),p=S.p.find(q=>q.id===+pid);if(!p)return;const capT=workers(b).length*3+spz(b,'edu'),cur=S.p.filter(q=>q.train).length,wk=6-spz(b,'edu');if(cur>=capT){toast('Die Schule hat keinen Platz mehr.');return}if(!pay(40))return;p.train={k,until:curW()+wk};toast(`${p.first} beginnt die Ausbildung (${wk} Wochen).`);news(`${p.first} lernt jetzt ${eduName(k)}.`);rerender();save();return}
 const bu=G('[data-bedup]');if(bu){bedUp(+bu.dataset.bedup);return}const bm=G('[data-bedmar]');if(bm){bedMarry(+bm.dataset.bedmar);return}
 if(G('[data-mvreset]')){const b=byId(roomB);b[IKU(b)[1]]={};for(const k of Object.keys(bIt(b)))if(k.includes('#'))bPos(b)[k]=autoPos(b,k);for(const bd of b.beds||[])delete bd.p;rerender();save();return}
 if(G('[data-irem]')){const b=byId(roomB),sl=G('[data-irem]').dataset.irem,id=bIt(b)[sl];if(!id)return;const v=Math.round(itemPrice(ITEM[id])*.25);delete bIt(b)[sl];delete bPos(b)[sl];S.pts+=v;toast(`${ITEM[id].n} weggegeben: +${v}`);updHud();rerender();save();return}
 if(G('[data-plaza]')){const b=plazaB();if(!b)return;roomB=b.id;closePanel();mode='plaza';showBar(`<b>Dorfplatz vergrößern:</b> Tippe gelbe Felder an. ${plazaExtCost(b)} Punkte pro Feld.`,false,null);$('mOK').hidden=true;$('mX').textContent='Fertig';return}}
function sideChange(e){const gs=e.target.closest('[data-gov]');if(gs){const v=+gs.value;if(!v)return;if(gs.dataset.gov==='m'){S.mayor=v;S.council=S.council.filter(id=>id!==v);const p=S.p.find(q=>q.id===v);news(`${pName(p)} ist jetzt ${p.sex==='f'?'Bürgermeisterin':'Bürgermeister'}.`);toast(`${pName(p)} führt jetzt das Dorf.`)}
  else if(S.council.length<councilMax()&&v!==S.mayor){S.council.push(v);const p=S.p.find(q=>q.id===v);news(`${pName(p)} sitzt jetzt im Gemeinderat.`)}rerender();save();return}
 if(lateChange(e))return;
 const s=e.target.closest('[data-job]');if(!s)return;const p=S.p.find(q=>q.id===+s.dataset.job),v=s.value?+s.value:null;
 if(v){const b=byId(v);if(workers(b).length>=slotsOf(b)&&p.job!==v){toast('Dort ist kein Platz mehr frei.');return}}p.job=v;if(v&&!p.days)p.days=4;if(v&&isTeen(p))p.wd=[0,0,0,0,0,1,0];if(v)setFounder(byId(v),p);save();rerender()}
function openCard(p){if(p.from){toast(`${p.first} ${p.sur} · ${tr('Gast aus')} ${p.from}`);return}cardP=p.id;$('pc').hidden=false;renderCard()}
function closeCard(){cardP=null;$('pc').hidden=true}
$('pcX').onclick=closeCard;
function renderCard(){const p=S.p.find(q=>q.id===cardP);if(!p){closeCard();return}$('pcA').textContent=p.first[0];$('pcA').style.background=p.look.c;$('pcT').textContent=`${pName(p)}, ${ageOf(p)}`;
 const prev=openP;openP=p.id;let h=`<p>${esc(jobName(p))}${p.job?` · ${nDays(p)} ${nDays(p)===1?'Tag':'Tage'}/Woche`:''}${offName(p)?' · '+offName(p):''}</p><p class="doing"><b>Gerade:</b> <span id="pcDo">${esc(doingOf(p))}</span></p>`+detail(p);openP=prev;
 h+='<div class="row">';if(p.home)h+=`<button class="btn light" data-goto="${p.home}">Zuhause ansehen</button>`;if(p.job)h+=`<button class="btn light" data-goto="${p.job}">Arbeitsplatz ansehen</button>`;h+='</div>';$('pcB').innerHTML=h}
$('pcB').addEventListener('click',e=>{sideClick(e,'c');if(e.target.closest('[data-bedup],[data-bedmar]'))$('pc').hidden=true});$('pcB').addEventListener('change',sideChange);

function leutePanel(){$('pT').textContent='Leute';const ad=adults(),jl=ad.filter(p=>!p.job).length;
 let h=`<div class="tabs"><button data-tab="b" class="${leuteTab==='b'?'on':''}">Bewohner</button><button data-tab="g" class="${leuteTab==='g'?'on':''}">Gemeinde</button>${operating('zeitung')?`<button data-tab="z" class="${leuteTab==='z'?'on':''}">Zeitung</button>`:''}<button data-tab="k" class="${leuteTab==='k'?'on':''}">${LANG==='en'?'Children':'Kinder'}</button><button data-tab="w" class="${leuteTab==='w'?'on':''}">Warteliste</button><button data-tab="n" class="${leuteTab==='n'?'on':''}">Neuigkeiten</button></div>`;
 if(leuteTab==='z'){$('pB').innerHTML=h+paperHtml();return}
 if(leuteTab==='w'){$('pB').innerHTML=h+wlHtml();return}
 if(leuteTab==='k'){$('pB').innerHTML=h+kidsHtml();return}
 if(leuteTab==='g'){const nv=S.b.filter(b=>DB(b).kind==='house'&&built(b)&&b.moved).reduce((n,b)=>n+aptCaps(b).filter((c,i)=>!aptMem(b,i).length).length,0);$('pB').innerHTML=h+`<div class="row sortr"><button class="btn ${GTAB==='rat'?'':'light'} mini" data-gtab="rat">Rat und Bücher</button><button class="btn ${GTAB==='leer'?'':'light'} mini" data-gtab="leer">Leerstand${nv?' ('+nv+')':''}</button></div>`+(GTAB==='leer'?vacancyHtml():bookHtml()+govHtml());return}
 if(leuteTab==='n')h+=S.news.map(n=>`<div class="news">${esc(n.s)}<small>${gLabel(n.g)} · ${dateOf(n.g)}</small></div>`).join('')||'<p>Noch nichts passiert.</p>';
 else{h+=`${pop()>=vMax()?`<div class="kasse"><b>Das Dorf ist voll: ${pop()} von ${vMax()} Einwohnern.</b><p>Es zieht niemand mehr zu.${canExped()?' Unter Bauen → Sonstiges können bis zu 5 Leute ein neues Dorf gründen.':''}</p></div>`:''}<p>${pop()} von höchstens ${vMax()} Leuten, ${ad.length} Erwachsene${jl?`, ${jl} ohne Arbeit`:''}. Tippe auf jemanden für Details, Arbeitsstelle und Arbeitstage. Leute auf der Karte kannst du auch direkt antippen.</p>`;
  h+=`<div class="row sortr"><b>Sortieren:</b>${[['haus','nach Haus'],['laune','nach Laune'],['traum','nach Traumberuf']].map(([k,l])=>`<button class="btn ${LSORT===k?'':'light'}" data-lsort="${k}">${l}</button>`).join('')}</div>`;
  if(LSORT==='laune')h+='<p>Unzufriedene zuerst.</p>'+[...S.p].sort((a,c)=>a.sat-c.sat).map(personRow).join('');
  else if(LSORT==='traum'){const ad2=adults().filter(p=>!p.retired),grp={};for(const p of ad2)(grp[p.fav]=grp[p.fav]||[]).push(p);h+='<p>✓ heißt: arbeitet schon im Traumberuf.</p>';for(const[k,ps]of Object.entries(grp).sort((a,c)=>c[1].length-a[1].length)){const ok=ps.filter(p=>{const b=p.job&&byId(p.job);return b&&b.type===k}).length;h+=`<h3>${esc(favName(ps[0]))} · ${ok} von ${ps.length} ✓${reqMsg(k)?` · ${esc(reqMsg(k))}`:''}</h3>`+ps.map(personRow).join('')}}
  else{for(const b of S.b.filter(b=>DB(b).kind==='house'&&built(b))){const d=dwellers(b);if(!d.length)continue;h+=`<h3>${esc(DB(b).n)} · ${esc([...new Set(d.map(p=>p.sur))].join(' & '))}</h3>`+d.map(personRow).join('')}
  const hl=S.p.filter(p=>!p.home);if(hl.length)h+='<h3>Ohne Zuhause</h3>'+hl.map(personRow).join('')}}
 $('pB').innerHTML=h}
