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
 let h=`<div class="icg"><div class="kgd">${WD.map((d,k)=>{const C=careCalcC(k),cs=ks.map(x=>C.by.get(x.id)).filter(Boolean),ind=cs.filter(c=>c.how==='plan'||c.how==='eltern'||c.how==='los'||c.how==='nachbarn');
  if(!ind.length){const c=cs[0],t=!c?'—':c.how==='kg'?'KiGa':c.how==='sc'?'Schule':c.how==='gruppe'?'Gruppe':'—';return`<button class="kgday" disabled><b>${d}</b><span>${t}</span></button>`}
  const c=ind[0],nm=c.p?esc(c.p.first):'Nachbarn';return`<button class="kgday${pl.m[k]?' on':''}${ICPICK&&ICPICK[0]===f&&ICPICK[1]===k?' sel':''}" data-icday="${f},${k}"><b>${d}</b><span>${nm}${c.how==='plan'&&!c.man||c.how==='los'?' !':''}</span><i>▾</i></button>`}).join('')}</div>`;
 if(ICPICK&&ICPICK[0]===f){const d=ICPICK[1],cur=pl.m[d];h+=`<div class="dd"><div class="ddh">Wer bleibt am ${WD[d]} bei ${ks.map(k=>esc(k.first)).join(', ')}?</div><button class="${!cur?'on':''}" data-icset="${f},${d},0"><b>Automatisch</b><span>wer frei hat, sonst nach Plan</span></button>${pa.map(p=>{const w=jobDay(p,d);return`<button class="${cur===p.id?'on':''}" data-icset="${f},${d},${p.id}"${p.sick?' disabled':''}><b>${esc(p.first)} ${esc(p.sur)}</b><span>${p.sick?'krank':w?'arbeitet sonst an diesem Tag, der Arbeitstag fällt weg':'hat an diesem Tag frei'}</span></button>`}).join('')}</div>`}
 return h+'</div>'}
const icRe=()=>{try{if(cardP)renderCard();if(panel)renderPanel()}catch(e){}};
for(const id of['pB','pcB'])$(id).addEventListener('click',e=>{let x;
 if(x=e.target.closest('[data-icopen]')){const k=S.p.find(q=>q.id===+x.dataset.icopen);if(k)openCard(k);return}
 if(x=e.target.closest('[data-icday]')){const[f,d]=x.dataset.icday.split(',').map(Number);ICPICK=ICPICK&&ICPICK[0]===f&&ICPICK[1]===d?null:[f,d];icRe();return}
 if(x=e.target.closest('[data-icset]')){const[f,d,id]=x.dataset.icset.split(',').map(Number);const pl=icPlan(f);pl.m[d]=id||0;if(id)pl.a[d]=0;const p=id&&S.p.find(q=>q.id===id);if(p&&p.job&&p.wd[d]){p.wd[d]=0;toast(`${p.first} arbeitet am ${WD[d]} jetzt nicht, sondern passt auf die Kinder auf.`)}ICPICK=null;kgBump();save();icRe();return}});
