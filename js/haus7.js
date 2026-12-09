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
// Freunde in der Personenkarte (Reiter Fokus)
function fokFriendsHtml(p){const e=fokFS(p),EN=fokEN(),L=p.friends.map(fokP).filter(Boolean).sort((a,b)=>(e.m[b.id]||0)-(e.m[a.id]||0));if(!L.length)return`<h3>${EN?'Friends':'Freunde'}</h3><p>${EN?'No friends yet.':'Noch keine Freunde.'}</p>`;
 return`<h3>${EN?'Friends':'Freunde'}</h3>`+L.map(q=>{const v=e.m[q.id]||0;return`<div class="ppl" style="margin:0 0 4px"><button data-pcard="${q.id}" style="grid-template-columns:auto minmax(0,1fr) 70px"><div class="av" style="background:${q.look.c}">${esc(q.first[0])}</div><div><b>${esc(pName(q))}</b><span>${'♥'.repeat(fsTier(v))}${'♡'.repeat(3-fsTier(v))} ${esc(fsName(v,q))}</span></div><div class="bar"><i style="width:${v}%;background:#c4442e"></i></div></button></div>`}).join('')}
{const o=fokPersonHtml;fokPersonHtml=function(p){const h=o(p);if(!isFok(p))return h;const i=h.indexOf(`<h3>${fokEN()?'History':'Verlauf'}</h3>`);const fh=fokFriendsHtml(p);return i>=0?h.slice(0,i)+fh+h.slice(i):h+fh}}
// ===== 5.91 (Finn): Familie: mit dem Kind spielen, zu zweit mit dem Partner =====
// Kinder bis 6 brauchen Aufsicht: Gehen alle Erwachsenen des Haushalts weg, kommen sie mit. Ab 7 können sie allein zu Hause bleiben.
function fokCare(pids){const set=new Set(pids);for(const id of pids){const q=fokP(id);if(!q)continue;const hh=fokHH(q);const ad=hh.filter(x=>!x.kid&&!isTeen(x));if(ad.length&&ad.every(x=>set.has(x.id)))for(const k of hh)if(k.kid&&ageOf(k)<=6)set.add(k.id)}return[...set]}
// Wer zur Ausflugszeit arbeitet, ist nicht zu Hause; Kinder im Kindergarten oder in der Schule bleiben dort
function fokCareAt(pids,g){const set=new Set(pids);for(const id of pids){const q=fokP(id);if(!q)continue;const home=byId(q.home),hh=fokHH(q),ad=hh.filter(x=>!x.kid&&!isTeen(x)&&!x.sick);if(!ad.length||!ad.every(x=>set.has(x.id)||busyNow(x,g)))continue;
 for(const k of hh)if(k.kid&&ageOf(k)<=6&&!(home&&kidAwayNow(k,g,home)))set.add(k.id)}return[...set]}
{const o=fokOuting;fokOuting=function(pids,loc,act,mode){const d=o(pids,loc,act,mode),F=fokS(),O=F.out[F.out.length-1];if(O)try{O.pids=fokCareAt(O.pids,O.day*24+O.s)}catch(e){O.pids=fokCare(O.pids)}return d}}
// See oder Weiher in der Nähe: Ufer zum Spazieren, Weg als Ziel
function fokLake(p){const h=byId(p.home);if(!h||!h.ent)return null;const hx=h.ent[0],hy=h.ent[1];let f=null,fd=1e9;for(let y=Math.max(0,hy-25);y<Math.min(N,hy+26);y++)for(let x=Math.max(0,hx-25);x<Math.min(N,hx+26);x++){if(!passable(x,y)||TREE[ix(x,y)])continue;let w=0;for(const[a,c]of NB)if(inMap(x+a,y+c)&&TT[ix(x+a,y+c)]&&TT[ix(x+a,y+c)]!==2)w++;if(!w)continue;const d=Math.hypot(x-hx,y-hy);if(d<fd){fd=d;f=[x,y]}}
 if(!f)return null;let t=null,td=1e9;for(let y=f[1]-7;y<=f[1]+7;y++)for(let x=f[0]-7;x<=f[0]+7;x++){if(!inMap(x,y)||!ROAD[ix(x,y)]||!ROOTM||!ROOTM[ix(x,y)])continue;const d=Math.hypot(x-f[0],y-f[1]);if(d<td){td=d;t=[x,y]}}if(!t)return null;
 const roam=[];for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){const x=f[0]+a,y=f[1]+c;if(!inMap(x,y)||!passable(x,y)||TREE[ix(x,y)])continue;if(NB.some(([a2,c2])=>inMap(x+a2,y+c2)&&TT[ix(x+a2,y+c2)]))roam.push([x+.5,y+.5])}return{tile:t,roam:roam.length?roam:[[f[0]+.5,f[1]+.5]]}}
function fokYard(p){const h=byId(p.home);if(!h||!h.ent)return null;const roam=[];for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){const x=h.ent[0]+a,y=h.ent[1]+c;if(inMap(x,y)&&passable(x,y)&&!TREE[ix(x,y)]&&!OCC[ix(x,y)])roam.push([x+.5,y+.5])}return roam.length>2?{tile:h.ent,roam}:null}
const FAMA={spielplatz:['Auf dem Spielplatz spielen','Play at the playground'],stube:['Im Wohnzimmer spielen','Play in the living room'],garten:['Draußen vor dem Haus spielen','Play outside the house'],see:['An den See gehen','Go to the lake'],
 spazier:['Spaziergang zu zweit','A walk together'],wald:['Waldspaziergang zu zweit','A walk in the woods together'],gasthaus:['Zu zweit ins Gasthaus','Out to the inn, just the two'],abend:['Gemütlicher Abend zu Hause','A cosy evening at home'],nein:['Gerade keine Zeit','No time right now']};
function famLoc(k,p){if(k==='spielplatz'){const b=fokShop('spielplatz',p);return b?{b:b.id}:null}if(k==='see')return fokLake(p);if(k==='garten')return fokYard(p);if(k==='wald')return fokForest(p);if(k==='spazier')return fokWalk(p);if(k==='gasthaus'){const b=fokShop('gasthaus',p)||fokShop('hafenschenke',p);return b?{b:b.id,hide:true}:null}return'home'}
{const o=fokGen;fokGen=function(){o();const F=fokS(),D=fokDay();
 for(const x of F.sl){if(F.q.length>=FOKMAX)return;const p=fokP(x.pid);if(!p||p.kid||(x.nf||0)>D||F.out.some(O=>O.pids.includes(p.id)))continue;
  const kids=fokHH(p).filter(q=>q.kid&&ageOf(q)>=2&&q.fam===p.fam&&!q.sick),pt=p.partner&&fokP(p.partner);
  if(kids.length&&fokRoll()){x.nf=D+3;const c=kids[(rnd()*kids.length)|0],opts=['spielplatz','stube','garten','see'].filter(k=>famLoc(k,p)).map(k=>({k:'fam:'+k}));opts.push({k:'fam:nein'});fokAdd({t:'kid',pid:p.id,rid:c.id,opts});continue}
  if(pt&&!pt.sick&&fokRoll()){x.nf=D+3;const opts=['spazier','wald','see','gasthaus','abend'].filter(k=>famLoc(k,p)).map(k=>({k:'fam:'+k}));opts.push({k:'fam:nein'});fokAdd({t:'partner',pid:p.id,rid:pt.id,opts})}}}}
Object.assign(FOKDEF,{kid:'fam:nein',partner:'fam:nein'});
{const o=fokQText;fokQText=function(d){const p=fokP(d.pid),r=d.rid&&fokP(d.rid),EN=fokEN();if(d.t==='kid'&&p&&r)return EN?`${r.first} (${ageOf(r)}) wants to play with ${p.first}.`:`${r.first} (${ageOf(r)}) möchte mit ${p.first} spielen.`;
 if(d.t==='partner'&&p&&r)return EN?`${p.first} and ${r.first} could do something together again.`:`${p.first} und ${r.first} könnten mal wieder etwas zu zweit unternehmen.`;return o(d)}}
{const o=fokOptHtml;fokOptHtml=function(d,i){if(d.t!=='kid'&&d.t!=='partner')return o(d,i);const k=d.opts[i].k.slice(4),A=FAMA[k],EN=fokEN(),p=fokP(d.pid);const sm=d.t==='partner'&&k!=='abend'&&k!=='nein'&&fokHH(p).some(q=>q.kid&&ageOf(q)<=6)&&fokHH(p).filter(q=>!q.kid&&!isTeen(q)).length<=2;
 const c=k==='gasthaus'?fokCost(5):0;return`<button class="btn light" data-fokc="${d.id}:${i}"${window.VISIT||c&&S.pts<c?' disabled':''}><b>${EN?A[1]:A[0]}</b>${c||sm?`<br><small>${[c?c+(EN?' points':' Punkte'):'',sm?(EN?'the little ones come along':'die Kleinen kommen mit'):''].filter(Boolean).join(' · ')}</small>`:''}</button>`}}
{const o=fokChoose;fokChoose=function(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d||d.t!=='kid'&&d.t!=='partner')return o(id,i,auto);const p=fokP(d.pid),r=fokP(d.rid),EN=fokEN();if(!p||!r){F.q=F.q.filter(x=>x!==d);return}
 const k=d.opts[i].k.slice(4),c=k==='gasthaus'?fokCost(5):0;if(c&&!auto&&!pay(c))return;F.q=F.q.filter(x=>x!==d);const act={t:d.t,k,pid:p.id,rid:r.id,auto};
 if(k==='nein'||k==='stube'||k==='abend'){fokRun(act);return}const loc=famLoc(k,p);if(!loc||loc==='home'){fokRun(act);return}
 const dd=fokOuting([p.id,r.id],loc,act,k==='gasthaus'?true:d.t==='kid'?'kid':'free'),O=F.out[F.out.length-1],A=FAMA[k];fokLog(EN?`${p.first} and ${r.first}: ${A[1].toLowerCase()} (${fokWhen()}).`:`${p.first} und ${r.first}: ${A[0]} (${fokWhen()}).`,p.id)}}
{const o=fokRun;fokRun=function(a){if(a.t!=='kid'&&a.t!=='partner')return o(a);const p=fokP(a.pid),r=fokP(a.rid),EN=fokEN();if(!p||!r)return;const A=FAMA[a.k],sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'';
 if(a.k==='nein'){if(a.t==='kid')r.sat=clamp(r.sat-1,0,100);fokLog((EN?`${p.first} had no time for ${r.first} this time.`:`${p.first} hatte diesmal keine Zeit für ${r.first}.`)+sfx,p.id);return}
 const v=a.t==='kid'?(a.k==='stube'?4:6):(a.k==='abend'?4:6);r.sat=clamp(r.sat+v,0,100);p.sat=clamp(p.sat+(a.t==='kid'?4:v),0,100);
 fokLog(EN?`${A[1]}: ${p.first} and ${r.first} had a lovely time (+${v}).`:`${A[0]}: ${p.first} und ${r.first} hatten eine schöne Zeit (+${v}).`,p.id)}}
