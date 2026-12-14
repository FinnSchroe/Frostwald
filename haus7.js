function fokTake(p){const F=fokS(),EN=fokEN();if(!p||p.kid||isFok(p)||F.sl.length>=fokSlots())return;const go=()=>{F.sl.push({pid:p.id,since:curW()});toast(EN?`${p.first} is now a focus resident.`:`${p.first} ist jetzt Fokusbewohner${p.sex==='f'?'in':''}.`);try{fokGen()}catch(e){}save();rerender()};if(window.TUT){go();return}cfAsk(EN?`Put <b>${esc(p.first)}</b> into focus? The place can only be given to someone else again after ${FOKQ} weeks (a quarter).`:`<b>${esc(pName(p))}</b> in den Fokus nehmen? Der Platz lässt sich erst nach ${FOKQ} Wochen (einem Vierteljahr) neu vergeben.`,go)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokc],[data-fokadd],[data-fokrem],[data-fokpick],[data-pcard]');if(!t)return;if(t.dataset.pcard){e.stopPropagation();const p=fokP(+t.dataset.pcard);if(p){DTAB='fok';openCard(p)}return}if(window.VISIT)return;e.stopPropagation();const EN=fokEN(),F=fokS();
 if(t.dataset.fokc){const[id,i]=t.dataset.fokc.split(':').map(Number);fokChoose(id,i,false);save();rerender();updHud();return}
 if(t.dataset.fokadd){fokTake(fokP(+t.dataset.fokadd));return}
 if(t.hasAttribute('data-fokpick')){const C=S.p.filter(p=>!p.kid&&!isFok(p)),p=C.find(p=>p.id===FOKSELV);
  if(!p){toast(EN?'Pick a name from the list.':'Wähle einen Namen aus der Liste.');return}FOKSELV=0;FOKDD='';fokTake(p);return}
 if(t.dataset.fokrem){const id=+t.dataset.fokrem,x=F.sl.find(s=>s.pid===id);if(!x||x.since+FOKQ>curW())return;const pp=fokP(id);cfAsk(EN?`Really release <b>${esc(pp?pp.first:'')}</b> from focus? Open questions are dropped; friendships stay remembered.`:`<b>${esc(pp?pName(pp):'')}</b> wirklich aus dem Fokus abgeben? Offene Fragen fallen weg, die Freundschaften bleiben gespeichert.`,()=>{F.sl=F.sl.filter(s=>s!==x);F.q=F.q.filter(d=>d.pid!==id);save();rerender()});return}},true);
// ===== 5.91 (Finn): Freundschaftsstufen, Freizeit mit Freunden, Streit =====
// Freundschaftsstärke 0–100 nur für Fokusbewohner (paarweise in S.fok.fp, siehe fpKey); Stufen: Freund (unter 40), guter Freund (40–69), enger Freund (ab 70).
// Gemeinsames steigert sie, wer 3 Wochen nichts zusammen macht, verliert 1 (Fokus: 2) pro Woche. Bei 0 schläft die Freundschaft ein (nur im Fokus).
// Die Werte bleiben gespeichert, wenn jemand den Fokus verlässt, und sinken dann nur langsam weiter.
const LEIST={spazier:'Spaziergang durchs Dorf',wald:'Waldspaziergang',besuch:'Besuch',gasthaus:'Abend im Gasthaus',biergarten:'Biergarten',tanzsaal:'Tanzabend',hafenschenke:'Hafenschenke',liederhalle:'Gesangverein',bootsverleih:'Bootsfahrt',eislauf:'Schlittschuhlaufen',rodelhang:'Rodeln',stockbahn:'Eisstockschießen',hackplatz:'Holzhacken',rennbahn:'Pferderennen'};
const leisT=k=>{const L=FLEIS.find(L=>L[0]===k);return fokEN()?(L?L[2][0].toUpperCase()+L[2].slice(1):''):LEIST[k]||''};
const fsTier=v=>v>=70?3:v>=40?2:1;
const fsName=(v,q)=>{const t=fsTier(v),EN=fokEN(),f=q&&q.sex==='f';return EN?['','friend','good friend','close friend'][t]:['',f?'Freundin':'Freund',f?'gute Freundin':'guter Freund',f?'enge Freundin':'enger Freund'][t]};
// Stärke gehört dem Paar, nicht einer Seite: S.fok.fp['kleineId_großeId']={v,seen}. So stimmen die Werte bei zwei Fokusbewohnern immer überein.
const fpKey=(a,b)=>a<b?a+'_'+b:b+'_'+a;
function fpGet(p,q,mk){const F=fokS();F.fp=F.fp||{};const k=fpKey(p.id,q.id);let e=F.fp[k];if(!e&&mk&&p.friends.includes(q.id)){const lo=Math.min(p.id,q.id),hi=Math.max(p.id,q.id);e=F.fp[k]={v:Math.round(22+hsh(lo*31+hi,5)*30),seen:curW()}}return e||null}
function fokFS(p){const m={};for(const id of p.friends){const q=fokP(id);if(!q)continue;const e=fpGet(p,q,true);if(e)m[id]=e.v}return{m}}
function fokBump(p,q,dv){if(!p||!q||!p.friends.includes(q.id))return;if(!isFok(p)&&!isFok(q)&&!fpGet(p,q,false))return;const e=fpGet(p,q,true);if(!e)return;e.v=clamp(e.v+dv,0,100);if(dv>0)e.seen=curW()}
function fpSet(p,q,v){const e=fpGet(p,q,true);if(e){e.v=v;e.seen=curW()}}
const fsOf=(p,q)=>{const e=fpGet(p,q,p.friends.includes(q.id));return e?e.v:0};
function fokWeekly(){const F=fokS(),W=curW();if(F.wk===W)return;F.wk=W;F.fp=F.fp||{};delete F.fs;
 for(const x of F.sl){const p=fokP(x.pid);if(p)fokFS(p)}
 for(const[k,e]of Object.entries(F.fp)){const[a,b]=k.split('_').map(Number),A=fokP(a),B=fokP(b);if(!A||!B||!A.friends.includes(b)){delete F.fp[k];continue}if(W-(e.seen||W)<3)continue;const fk=isFok(A)||isFok(B);e.v-=fk?2:1;
  if(e.v<=0){if(fk){A.friends=A.friends.filter(x=>x!==b);B.friends=B.friends.filter(x=>x!==a);delete F.fp[k];const P=isFok(A)?A:B,Q=P===A?B:A;fokLog(fokEN()?`${P.first} and ${Q.first} have drifted apart.`:`Die Freundschaft zwischen ${P.first} und ${Q.first} ist eingeschlafen.`,P.id)}else e.v=1}}}
// Freizeit: Lust auf etwas, und mit wem? Am Anfang Spaziergänge und Besuche, später Gasthaus, Biergarten usw.
const FLEIS=[['spazier','einen Spaziergang durchs Dorf','a walk through the village',0,null,'any'],['wald','einen Waldspaziergang','a walk in the woods',0,null,'any'],['besuch','Besuch bei Freunden','visiting friends',0,null,'any'],
 ['gasthaus','einen Abend im Gasthaus','an evening at the inn',4,'gasthaus','any'],['biergarten','den Biergarten','the beer garden',4,'biergarten','warm'],['tanzsaal','Tanzen im Tanzsaal','dancing at the dance hall',3,'tanzsaal','any'],
 ['hafenschenke','die Hafenschenke','the harbour tavern',4,'hafenschenke','any'],['liederhalle','Singen im Gesangverein','singing at the choir',0,'liederhalle','any'],['bootsverleih','eine Bootsfahrt','a boat trip',4,'bootsverleih','warm'],
 ['eislauf','Schlittschuhlaufen','skating',0,'eislauf','winter'],['rodelhang','Rodeln','sledging',0,'rodelhang','winter'],['stockbahn','Eisstockschießen','curling',0,'stockbahn','winter'],['hackplatz','Holzhacken am Hackplatz','wood chopping at the chopping ground',0,'hackplatz','any'],['rennbahn','die Pferderennbahn','the race course',3,'rennbahn','any']];
function leisOpts(p){const out=[];for(const L of FLEIS){if(L[5]==='warm'&&(SEA===0||SEA===3)||L[5]==='winter'&&SEA!==0)continue;if(L[0]==='wald'){if(fokForest(p))out.push(L);continue}if(L[0]==='besuch'){if(p.friends.length)out.push(L);continue}if(L[0]==='spazier'){out.push(L);continue}if(fokShop(L[4],p))out.push(L)}return out}
function fokWalk(p){const h=byId(p.home);if(!h||!h.ent)return null;const R0=[];for(let i=0;i<NN;i++){if(!ROAD[i]||!ROOTM||!ROOTM[i])continue;const x=tX(i),y=tY(i),d=Math.hypot(x-h.ent[0],y-h.ent[1]);if(d<=10)R0.push([x,y,d])}if(R0.length<3)return null;R0.sort((a,b)=>hsh(a[0]*9+a[1],p.id+fokDay())-hsh(b[0]*9+b[1],p.id+fokDay()));const pts=R0.slice(0,8).sort((a,b)=>Math.atan2(a[1]-h.ent[1],a[0]-h.ent[0])-Math.atan2(b[1]-h.ent[1],b[0]-h.ent[0]));return{tile:[pts[0][0],pts[0][1]],roam:pts.map(q=>[q[0]+.5,q[1]+.5]),seq:1}}
{const o=fokGen;fokGen=function(){o();const F=fokS(),D=fokDay(),W=curW(),EN=fokEN();
 for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid)continue;fokFS(p);
  // Streit: die Fokusperson selbst
  for(const f of S.fights||[]){if(F.q.length>=FOKMAX)return;if(f.a!==p.id&&f.b!==p.id)continue;const q=fokP(f.a===p.id?f.b:f.a);if(!q||F.q.some(d=>d.t==='fight'&&d.pid===p.id&&d.rid===q.id)||(f.fokAsk||0)>W-2)continue;f.fokAsk=W;fokAdd({t:'fight',pid:p.id,rid:q.id,why:f.why,str:f.str,opts:[{k:'sorry'},{k:'talk'},{k:'hard'},{k:'wait'}]})}
  // Streit zwischen zwei Leuten, die der Fokusperson nahestehen
  const near=new Set([...p.friends,...fokFam(p).map(q=>q.id)]);
  for(const f of S.fights||[]){if(F.q.length>=FOKMAX)return;if(f.a===p.id||f.b===p.id||!near.has(f.a)||!near.has(f.b)||(f.fokSide||0)>W-2||F.q.some(d=>d.t==='side'&&d.fa===f.a&&d.fb===f.b))continue;f.fokSide=W;fokAdd({t:'side',pid:p.id,rid:f.a,fa:f.a,fb:f.b,why:f.why,opts:[{k:'pa'},{k:'pb'},{k:'mediate'},{k:'out'}]})}
  if(F.q.length>=FOKMAX)return;
  // Gerede: jemand hat über die Fokusperson gelästert
  if(rnd()<.2&&fokRoll()&&!fighting(p)){const c=S.p.filter(q=>q!==p&&!q.kid&&!fighting(q)&&q.fam!==p.fam&&(!p.friends.includes(q.id)||fsOf(p,q)<35));if(c.length){const q=c[(rnd()*c.length)|0];fokAdd({t:'gossip',pid:p.id,rid:q.id,opts:[{k:'confront'},{k:'ignore'}]});continue}}
  // Freizeit
  if((x.nl||0)>D||F.out.some(O=>O.pids.includes(p.id))||!fokRoll())continue;if(false||F.out.some(O=>O.pids.includes(p.id)))continue;x.nl=D+3;const L=leisOpts(p);if(!L.length)continue;const act=L[(rnd()*L.length)|0];
  const fr=p.friends.map(fokP).filter(q=>q&&!q.sick).sort((a,b)=>fsOf(p,b)-fsOf(p,a)),pick4=fr.slice(0,3);const rest=fr.slice(3);if(rest.length)pick4.push(rest[(rnd()*rest.length)|0]);
  const opts=pick4.map(q=>({k:'with:'+q.id}));if(act[0]!=='besuch')opts.push({k:'allein'});opts.push({k:'nein'});if(opts.length<2)continue;fokAdd({t:'leisure',pid:p.id,lk:act[0],opts})}}}
{const o=fokQText;fokQText=function(d){const p=fokP(d.pid),EN=fokEN();if(!p)return'';const r=d.rid?fokP(d.rid):null;
 if(d.t==='fight'){const lv=EN?['','A small quarrel','A heated argument','A big row'][d.str||1]:['','Kleiner Streit','Heftiger Streit','Großer Krach'][d.str||1];return EN?`${lv}: ${p.first} and ${r.first} are at odds over ${tr(d.why)}. What does ${p.first} do?`:`${lv}: ${p.first} und ${r.first} streiten über ${d.why}. Was tut ${p.first}?`}
 if(d.t==='side'){const a=fokP(d.fa),b=fokP(d.fb);if(!a||!b)return'';return EN?`${a.first} and ${b.first} are quarrelling over ${tr(d.why)}. Both want ${p.first} on their side.`:`${a.first} und ${b.first} streiten über ${d.why}. Beide wollen ${p.first} auf ihrer Seite.`}
 if(d.t==='gossip')return EN?`${p.first} heard that ${pName(r)} has been talking behind ${p.sex==='f'?'her':'his'} back.`:`${p.first} hat gehört, dass ${pName(r)} hinter ${p.sex==='f'?'ihrem':'seinem'} Rücken redet.`;
 if(d.t==='leisure'){const L=FLEIS.find(L=>L[0]===d.lk);return EN?`${p.first} fancies ${L[2]}. With whom?`:`${p.first} hat Lust auf ${L[1]}. Mit wem?`}
 return o(d)}}
const FOKO2={sorry:['Sich entschuldigen','Apologise',0],talk:['Aussprache bei einem Kaffee','Talk it out over coffee',2],hard:['Sich anlegen und hart bleiben','Stand firm and have it out',0],wait:['Abwarten','Wait and see',0],
 mediate:['Vermitteln','Mediate',0],out:['Sich raushalten','Stay out of it',0],confront:['Zur Rede stellen','Have it out',0],ignore:['Drüber stehen','Rise above it',0],allein:['Allein','Alone',0],nein:['Lieber nicht','Rather not',0]};
Object.assign(FOKDEF,{fight:'wait',side:'out',gossip:'ignore',leisure:'nein'});
{const o=fokOptHtml;fokOptHtml=function(d,i){if(!['fight','side','gossip','leisure'].includes(d.t))return o(d,i);const op=d.opts[i],EN=fokEN(),V=!!window.VISIT,p=fokP(d.pid);let lab='',sub='',c=0,dis=V;
 if(op.k.startsWith('with:')){const q=fokP(+op.k.slice(5));if(!q)return'';lab=(EN?'With ':'Mit ')+q.first;sub=fsName(fsOf(p,q),q)}
 else if(op.k==='pa'||op.k==='pb'){const q=fokP(op.k==='pa'?d.fa:d.fb);if(!q)return'';lab=(EN?'Side with ':'Zu ')+q.first+(EN?'':' halten');sub=p.friends.includes(q.id)?fsName(fsOf(p,q),q):(EN?'family':'Familie')}
 else{const F=FOKO2[op.k];lab=EN?F[1]:F[0];c=F[2]?fokCost(F[2]):0;if(c){sub=c+(EN?' points':' Punkte');if(S.pts<c)dis=true}}
 if(d.t==='leisure'&&op.k!=='nein'){const L=FLEIS.find(L=>L[0]===d.lk);if(L&&L[3]){c=fokCost(L[3]);sub=(sub?sub+' · ':'')+c+(EN?' points':' Punkte');if(S.pts<c)dis=true}}
 return`<button class="btn light" data-fokc="${d.id}:${i}"${dis?' disabled':''}><b>${esc(lab)}</b>${sub?`<br><small>${esc(sub)}</small>`:''}</button>`}}
{const o=fokChoose;fokChoose=function(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d||!['fight','side','gossip','leisure'].includes(d.t))return o(id,i,auto);const p=fokP(d.pid),EN=fokEN();if(!p){F.q=F.q.filter(x=>x!==d);return}
 const k=d.opts[i].k;let c=0;if(FOKO2[k]&&FOKO2[k][2])c=fokCost(FOKO2[k][2]);if(d.t==='leisure'&&k!=='nein'){const L=FLEIS.find(L=>L[0]===d.lk);if(L&&L[3])c=fokCost(L[3])}if(c&&!auto&&!pay(c))return;F.q=F.q.filter(x=>x!==d);
 const act=Object.assign({},d,{k,auto,t:d.t});delete act.opts;
 if(d.t==='leisure'&&k!=='nein'){const L=FLEIS.find(L=>L[0]===d.lk),q=k.startsWith('with:')?fokP(+k.slice(5)):null,pids=q?[p.id,q.id]:[p.id];let loc=null,mode='free';
  if(d.lk==='wald')loc=fokForest(p);else if(d.lk==='spazier')loc=fokWalk(p);else if(d.lk==='besuch'){const hb=q&&byId(q.home);loc=hb?{home:hb.id,host:[q.id]}:null}else{const b=fokShop(L[4],p);if(b){loc={b:b.id,hide:['gasthaus','hafenschenke','tanzsaal','liederhalle'].includes(L[0])};if(loc.hide)mode=true}}
  if(!loc){fokLog(EN?`${p.first} could not go after all.`:`${p.first} konnte doch nicht los.`,p.id);return}act.with=q?q.id:null;const dd=fokOuting(pids,loc,act,mode);const O=F.out[F.out.length-1];
  fokLog(d.lk==='besuch'&&q?(EN?`${p.first} will visit ${q.first} (${fokWhen()}).`:`${p.first} besucht ${q.first} (${fokWhen()}).`):(EN?`${p.first} plans ${L[2]}${q?' with '+q.first:''} (${fokWhen()}).`:`${p.first} plant ${L[1]}${q?' mit '+q.first:''} (${fokWhen()}).`),p.id);return}
 fokRun(act)}}
{const o=fokRun;fokRun=function(a){const p=fokP(a.pid),EN=fokEN(),W=curW();if(!p)return;const r=a.rid?fokP(a.rid):null,sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'',up=(x,v)=>{if(x)x.sat=clamp(x.sat+v,0,100)};
 const fight=(x,y)=>(S.fights||[]).find(f=>f.a===x.id&&f.b===y.id||f.a===y.id&&f.b===x.id),endF=f=>{if(f)f.until=W};
 if(a.t==='fight'){const f=r&&fight(p,r);if(!f){fokLog(EN?`${p.first} and ${r?r.first:''} had already made up.`:`${p.first} und ${r?r.first:''} hatten sich schon vertragen.`,p.id);return}
  if(a.k==='wait'){fokLog((EN?`${p.first} lets the quarrel with ${r.first} rest for now.`:`${p.first} lässt den Streit mit ${r.first} erst mal ruhen.`)+sfx,p.id);return}
  if(a.k==='sorry'){endF(f);up(p,-1);up(r,3);fokBump(p,r,5);fokLog(EN?`${p.first} apologised. ${r.first} accepted, and they are fine again.`:`${p.first} hat sich entschuldigt. ${r.first} nimmt es an, die beiden sind wieder gut miteinander.`,p.id);return}
  if(a.k==='talk'){if(rnd()<[0,.7,.5,.32][f.str]){endF(f);up(p,3);up(r,3);fokBump(p,r,8);fokLog(EN?`Over coffee ${p.first} and ${r.first} talked it all through and made up.`:`Bei einem Kaffee haben ${p.first} und ${r.first} alles ausgesprochen und sich versöhnt.`,p.id)}else{up(p,-2);fokLog(EN?`The talk with ${r.first} went nowhere. The quarrel goes on.`:`Die Aussprache mit ${r.first} hat nichts gebracht. Der Streit geht weiter.`,p.id)}return}
  if(a.k==='hard'){f.until=Math.max(f.until,W)+2;f.str=Math.min(3,f.str+1);up(p,2);up(r,-4);fokBump(p,r,-20);fokLog(EN?`${p.first} stands firm against ${r.first}. The quarrel gets louder.`:`${p.first} bleibt hart gegenüber ${r.first}. Der Streit wird lauter.`,p.id);return}}
 if(a.t==='side'){const A=fokP(a.fa),B=fokP(a.fb);if(!A||!B)return;const f=fight(A,B);if(!f){fokLog(EN?`${A.first} and ${B.first} had already made up.`:`${A.first} und ${B.first} hatten sich schon vertragen.`,p.id);return}
  if(a.k==='out'){fokLog((EN?`${p.first} stays out of the quarrel between ${A.first} and ${B.first}.`:`${p.first} hält sich aus dem Streit zwischen ${A.first} und ${B.first} heraus.`)+sfx,p.id);return}
  if(a.k==='mediate'){if(rnd()<.5){endF(f);fokBump(p,A,6);fokBump(p,B,6);up(A,3);up(B,3);up(p,3);fokLog(EN?`${p.first} brought ${A.first} and ${B.first} back together.`:`${p.first} hat zwischen ${A.first} und ${B.first} vermittelt. Die beiden vertragen sich wieder.`,p.id)}else{fokBump(p,A,-4);fokBump(p,B,-4);fokLog(EN?`${p.first} tried to mediate, but ${A.first} and ${B.first} would not listen.`:`${p.first} wollte vermitteln, aber ${A.first} und ${B.first} wollten nichts davon hören.`,p.id)}return}
  const fo=a.k==='pa'?A:B,ag=a.k==='pa'?B:A;fokBump(p,fo,10);fokBump(p,ag,-22);up(fo,3);up(ag,-3);fokLog(EN?`${p.first} sides with ${fo.first}. ${ag.first} is hurt.`:`${p.first} hält zu ${fo.first}. ${ag.first} ist gekränkt.`,p.id);return}
 if(a.t==='gossip'){if(!r)return;if(a.k==='ignore'){up(p,-1);fokLog((EN?`${p.first} rises above what ${r.first} said.`:`${p.first} steht über dem Gerede von ${r.first}.`)+sfx,p.id);return}
  if(rnd()<.4||fighting(p)||fighting(r)){up(p,2);fokLog(EN?`${r.first} was embarrassed and apologised to ${p.first}.`:`${r.first} war es peinlich, ${r.sex==='f'?'sie':'er'} hat sich bei ${p.first} entschuldigt.`,p.id);return}
  S.fights=S.fights||[];S.fights.push({a:p.id,b:r.id,str:1,ctx:'nachbarn',why:fokEN()?'talk behind someone’s back':'Gerede hinter dem Rücken',job:null,until:W+1+(rnd()*2|0)});up(p,-4);up(r,-4);fokBump(p,r,-15);fokLog(EN?`${p.first} confronted ${r.first}. Now they are quarrelling.`:`${p.first} hat ${r.first} zur Rede gestellt. Jetzt streiten die beiden.`,p.id);return}
 if(a.t==='leisure'){const L=FLEIS.find(L=>L[0]===a.lk),q=a.with?fokP(a.with):null;if(!L)return;if(a.k==='nein'){fokLog((EN?`${p.first} stays at home after all.`:`${p.first} bleibt doch lieber zu Hause.`)+sfx,p.id);return}const v=L[3]?6:4;up(p,v);
  if(q){up(q,v);const t0=p.friends.includes(q.id)?fsTier(fsOf(p,q)):0;fokBump(p,q,12);const t1=p.friends.includes(q.id)?fsTier(fsOf(p,q)):0,nt=t1>t0&&t0>0;fokLog(EN?`${leisT(a.lk)}: ${p.first} and ${q.first} had a lovely time (+${v}).${nt?` ${q.first} is now ${p.first}'s ${fsName(fsOf(p,q),q)}.`:''}`:`${leisT(a.lk)}: ${p.first} und ${q.first} hatten eine schöne Zeit (+${v}).${nt?` ${q.first} ist jetzt ${p.sex==='f'?'ihr':'sein'}${q.sex==='f'?'e':''} ${fsName(fsOf(p,q),q)}.`:''}`,p.id)}
  else fokLog(EN?`${leisT(a.lk)}: ${p.first} enjoyed it alone (+${v}).`:`${leisT(a.lk)}: ${p.first} hat es allein genossen (+${v}).`,p.id);return}
 o(a);
 // Gemeinsames stärkt die Freundschaft
 try{if(r&&a.t==='help'&&a.k!=='keine')fokBump(p,r,6);if(r&&a.t==='friend'&&p.friends.includes(r.id)){fpSet(p,r,35)}if(a.t==='trip'&&a.k!=='daheim')for(const q of fokHH(p))fokBump(p,q,3)}catch(e){}}}
{const o=fokDaily;fokDaily=function(){try{if(S.fok){fokWeekly();for(const x of S.fok.sl){const p=fokP(x.pid);if(p)fokFS(p)}}}catch(e){console.error(e)}
 // Geschenke an Freunde zählen für die Freundschaft (vorher merken, wer heute beschenkt wird)
 const F=S.fok,D=fokDay(),G=F?F.gifts.filter(x=>x.day<=D&&x.bought):[];o();try{for(const x of G){const p=fokP(x.pid),r=fokP(x.rid);if(p&&r&&r.gLike)fokBump(p,r,[0,2,6,10][r.gLike[x.gi]||0])}}catch(e){}}}
