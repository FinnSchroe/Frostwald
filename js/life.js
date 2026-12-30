// ---------- Leben im Dorf: Wohnungen, Familien, Schwangerschaft, Streit, Ansehen ----------
const APTS={kate:[3],bauernhaus:[4],villa:[5],fachwerk:[4,4],gutshaus:[9]};
const aptCaps=h=>h.type==='gutshaus'&&h.split?[5,4]:(APTS[h.type]||[DB(h).cap]);
const aptMem=(h,i)=>S.p.filter(p=>p.home===h.id&&(p.apt||0)===i);
const aptLoad=(h,i)=>{const m=aptMem(h,i);return m.length+m.filter(q=>q.preg||q.wish&&!q.preg).length};
const hhOf=p=>S.p.filter(q=>q.home===p.home&&(q.apt||0)===(p.apt||0));
const pregCount=()=>S.p.filter(p=>p.preg).length;
const isTeen=p=>!p.kid&&ageOf(p)<18;
const mschutz=p=>{const W=curW();return!!(p.preg&&W>=p.preg.due-6||p.ms&&W<p.ms)};
const roomFull=()=>pop()+pregCount()>=vMax();
// 5.83 (Finn): Kinderwünsche zählen mit. Ist das Dorf mit Schwangerschaften und Wünschen voll, ist der Kinderwunsch gesperrt, bis jemand wegzieht oder stirbt.
const wishN=()=>S.p.filter(p=>p.wish&&!p.preg).length,popRes=()=>pop()+pregCount()+wishN();

// Neue Leute: meist eine Familie mit 3 Personen, manchmal ein Ehepaar mit Bruder oder Schwester, in einer Kate auch Alleinstehende
function family3(h,i,o){o=o||{};const sur=o.sur||freeSur(),fam=S.nid++,out=[],r=o.kind!=null?o.kind:rnd();
 const P=q=>{const p=mkP(Object.assign({sur,fam,home:h.id},q));p.apt=i;p.arr=1;if(o.clans)p.clans=[...new Set([...(o.clans),fam])].slice(-6);S.p.push(p);out.push(p);return p};
 const kidAge=pa=>Math.max(0,Math.min(14,(rnd()*Math.max(1,pa-19))|0));
 if(o.single){const a=P({age:19+(rnd()*24|0)});if(rnd()<.2){a.edu=pick(QUALS);eduFav(a)}ensureBeds();return out}
 if(o.famOnly){const cap=o.cap||4,r2=rnd();// 6.36 (Finn): Alleinerziehende nur noch ab und zu, vorher 15 % und immer mit zwei Kindern. 19.12. (Finn): nochmals weniger, 3 % (kleine Wohnung 1 %)
  if(cap>=4&&r2<.5){const a=P({age:24+(rnd()*14|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*8-4|0),21,45)});a.partner=b.id;b.partner=a.id;const m=Math.min(ageOf(a),ageOf(b));P({kid:true,age:kidAge(m)});P({kid:true,age:kidAge(m)})}
  else if(r2<.97||cap<3&&r2<.99){const a=P({age:22+(rnd()*16|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*8-4|0),20,45)});a.partner=b.id;b.partner=a.id;P({kid:true,age:kidAge(Math.min(ageOf(a),ageOf(b)))})}
  else{const a=P({age:26+(rnd()*14|0)});P({kid:true,age:kidAge(ageOf(a))});if(cap>=3&&rnd()<.5)P({kid:true,age:kidAge(ageOf(a))})}
  for(const p of out){if(!p.kid&&rnd()<.2){p.edu=pick(QUALS);eduFav(p)}if(p.kid&&ageOf(p)>=16)p.kid=false}ensureBeds();return out}
 if(r<.58){const a=P({age:22+(rnd()*16|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*8-4|0),20,45)});a.partner=b.id;b.partner=a.id;P({kid:true,age:kidAge(Math.min(ageOf(a),ageOf(b)))})}
 else if(r<.64){const a=P({age:27+(rnd()*13|0)});P({kid:true,age:kidAge(ageOf(a))});if(rnd()<.5)P({kid:true,age:kidAge(ageOf(a))})}
 else if(r<.82){const a=P({age:22+(rnd()*14|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*6-3|0),20,42)});a.partner=b.id;b.partner=a.id;const c=P({age:clamp(ageOf(a)+(rnd()*10-5|0),18,40)});c.rel={id:a.id,k:'bruder'};c.wantOwn=1}
 else{const a=P({age:48+(rnd()*14|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*6-3|0),45,70)});a.partner=b.id;b.partner=a.id;const c=P({age:clamp(Math.min(ageOf(a),ageOf(b))-(22+rnd()*8|0),18,40)});if(rnd()<.5)c.wantOwn=1}
 for(const p of out){if(!p.kid&&rnd()<.2){p.edu=pick(QUALS);eduFav(p)}if(p.kid&&ageOf(p)>=16)p.kid=false}
 if(!out.some(p=>!p.kid&&ageOf(p)>=18)){const e=out[0];e.kid=false;e.born=curW()-30*52}ensureBeds();return out}
// Neue Familie mit kleinen Kindern: Hinweis auf Kindergruppen
function kidNote(f){const ks=f.filter(p=>p.kid&&ageFr(p)<CAREMAX);if(!ks.length)return;const op=(S.kgroups||[]).filter(g=>g.fams.length<3).length;
 news(LANG==='en'?`The ${f[0].sur} family has ${ks.length===1?'a small child':'small children'} (${ks.map(k=>k.first).join(', ')}). ${op?`${op===1?'One childcare group still has':op+' childcare groups still have'} room.`:'A childcare group helps with looking after them.'} (People → Children)`:`Familie ${f[0].sur} hat ${ks.length===1?'ein kleines Kind':'kleine Kinder'} (${ks.map(k=>k.first).join(', ')}). ${op?`In ${op===1?'einer Kindergruppe ist':op+' Kindergruppen sind'} noch Platz.`:'Eine Kindergruppe hilft beim Aufpassen.'} (Leute → Kinder)`)}

// Zuzug: Fremde kommen nur auf Auftrag (Single oder Familie suchen). Von selbst ziehen nur Leute von der Warteliste um.
function zuzug(avg){for(const h of S.b){if(DB(h).kind!=='house'||!built(h)||!h.moved||h.dec)continue;const cs=aptCaps(h);
 for(let i=0;i<cs.length;i++){if(aptMem(h,i).length||(h.ord&&h.ord[i]))continue;if(wlMove(h,i))return}}}

// Warteliste für größere oder kleinere Wohnungen
const wlScore=e=>famStatus(e.fam)+(curW()-e.since)*2+(e.bump||0);
const famStatus=fam=>Math.max(0,...S.p.filter(p=>p.fam===fam&&!p.kid).map(statusOf));
const singleOK=(h,i)=>h.type==='kate'||i>0&&(h.want||[])[i]==='single'||!!(h.ord&&h.ord[i]&&h.ord[i].k==='single');
function wlMove(h,i){if(!S.wl||!S.wl.length)return false;const cap=aptCaps(h)[i];
 for(const e of[...S.wl].filter(e=>e.pid).sort((a,b)=>wlScore(b)-wlScore(a))){const p=S.p.find(q=>q.id===e.pid);if(!p||p.kid){S.wl=S.wl.filter(x=>x!==e);continue}if(!singleOK(h,i))break;
  const pt=p.partner&&S.p.find(q=>q.id===p.partner&&q.home===p.home&&(q.apt||0)===(p.apt||0)),mv=pt?[p,pt]:[p];if(mv.length>cap)continue;for(const q of mv){q.home=h.id;q.apt=i;q.wantOwn=0}S.wl=S.wl.filter(x=>x!==e);ensureBeds();
  news(LANG==='en'?`${mv.map(q=>q.first).join(' and ')} ${mv.length>1?'move':'moves'} into ${h.type==='kate'?'a cottage of '+(mv.length>1?'their':mv[0].sex==='f'?'her':'his')+' own':'the free flat in the '+tr(DB(h).n)}.`:`${mv.map(q=>q.first).join(' und ')} ${mv.length>1?'ziehen':'zieht'} in ${h.type==='kate'?'eine eigene Kate':'die freie Wohnung im '+DB(h).n}.`);return true}
 for(const e of[...S.wl].filter(e=>!e.pid).sort((a,b)=>wlScore(b)-wlScore(a))){if(i>0&&(h.want||[])[i]==='single')break;const m0=S.p.find(p=>p.fam===e.fam&&!p.kid);if(!m0){S.wl=S.wl.filter(x=>x!==e);continue}
  const oh=byId(m0.home),oi=m0.apt||0;if(!oh||oh===h&&oi===i)continue;const oc=aptCaps(oh)[oi]||0,mv=hhOf(m0);
  if(mv.length+mv.filter(q=>q.preg).length>cap||e.dir==='up'&&cap<=oc||e.dir==='down'&&cap>=oc)continue;
  for(const p of mv){p.home=h.id;p.apt=i}S.wl=S.wl.filter(x=>x!==e);ensureBeds();
  news(LANG==='en'?`The ${m0.sur} family moves into a ${e.dir==='up'?'bigger':'smaller'} home (${tr(DB(h).n)}).`:`Familie ${m0.sur} zieht in ${e.dir==='up'?'ein größeres':'ein kleineres'} Zuhause (${DB(h).n}).`);press(LANG==='en'?`Moving house: the ${m0.sur} family`:`Umzug: Familie ${m0.sur}`,LANG==='en'?`The ${m0.sur} family ${e.dir==='up'?'finally has more room':'has moved somewhere smaller'}. Their old home is now free.`:`Familie ${m0.sur} hat ${e.dir==='up'?'endlich mehr Platz':'sich verkleinert'}. Die alte Wohnung wird frei.`);return true}
 return false}
function wlAuto(){S.wl=S.wl||[];const W=curW();
 for(const p of S.p){if(p.kid||isTeen(p)||p.partner||ageOf(p)<19||ageOf(p)>50||S.wl.some(e=>e.pid===p.id))continue;const hh=hhOf(p),cpl=hh.some(q=>q!==p&&q.partner&&hh.some(r=>r.id===q.partner));if(!cpl)continue;
  if(!p.wantOwn&&!(p.native&&ageOf(p)<36&&rnd()<.03))continue;S.wl.push({pid:p.id,fam:p.fam,dir:'own',since:W});p.wantOwn=1;news(`${pName(p)} möchte ein eigenes Zuhause und steht jetzt auf der Warteliste (Kate oder Wohnung für Alleinstehende).`)}
 S.wl=S.wl.filter(e=>!e.pid||S.p.some(q=>q.id===e.pid&&!q.kid&&hhOf(q).some(r=>r!==q&&r.partner&&r.id!==q.partner)));/* 5.88: Familien kommen nur noch von Hand auf die Warteliste (im Haus unter Bewohner). Von selbst melden sich nur erwachsene Kinder, die ausziehen wollen. */}
const wlBumpCost=()=>Math.round(60*priceI());

// Aufträge für leere Wohnungen: Single oder Familie suchen. Nach ein paar Wochen kommt jemand, manchmal nur mit Umzugshilfe.
const ordSize=(h,i,k)=>k==='single'?1:Math.min(4,aptCaps(h)[i]||3);
const avgSatV=()=>S.p.length?S.p.reduce((s,p)=>s+(p.sat||0),0)/S.p.length:60;
const ordMul=()=>clamp(1.6-.012*avgSatV(),.6,1.5);
const QUICKN=4;
// Die ersten selbst gebauten Häuser: 1. und 2. sofort, 3. binnen 3 Tagen, 4. binnen einer Woche; danach normal
const QUICKD=[0,0,3,7];
function orderStart(h,i,k){h.ord=h.ord||{};const q=S.quick||0;if(q<QUICKN&&pop()+pregCount()+ordSize(h,i,k)<=vMax()){S.quick=q+1;if(!QUICKD[q]){orderArrive(h,i,k);return}
  const g=gNow(),d=QUICKD[q]*24*(.3+.7*rnd())*Math.min(1,ordMul());h.ord[i]={k,at:g+d,until:Math.floor((g+d)/168),q:1};news(`Für ${DB(h).n} wird ${k==='single'?'eine alleinstehende Person':'eine Familie'} gesucht. Die Anzeige hängt im Kreisblatt.`);return}
 const g=gNow(),d=(i>0?(14+rnd()*42):(1+rnd()*13))*24*ordMul();h.ord[i]={k,at:g+d,until:Math.floor((g+d)/168)};news(`Für ${DB(h).n}${aptCaps(h).length>1?(i?' (oben)':' (unten)'):''} wird ${k==='single'?'eine alleinstehende Person':'eine Familie'} gesucht. Die Anzeige hängt im Kreisblatt.`)}
function orderTick(W){const GG=S.simGh!=null?S.simGh:gNow();for(const h of S.b){if(!h.ord)continue;for(const k of Object.keys(h.ord)){const i=+k,o=h.ord[k];if(aptMem(h,i).length||!built(h)||h.dec){delete h.ord[k];continue}
  if(o.offer){if(W>=o.offer.until){delete h.ord[k];news(LANG==='en'?`The moving offer for the ${tr(DB(h).n)} has expired.`:`Das Umzugsangebot für ${DB(h).n} ist verfallen.`)}continue}
  if(o.at!=null?GG<o.at:W<o.until)continue;if(pop()+pregCount()+ordSize(h,i,o.k)>vMax()){delete h.ord[k];news(LANG==='en'?`The search for the ${tr(DB(h).n)} has ended: the village is full.`:`Die Suche für ${DB(h).n} ist beendet: Das Dorf ist voll.`);continue}const r=o.q?0:rnd();
  if(r<.6){delete h.ord[k];orderArrive(h,i,o.k)}
  else if(r<.9){o.offer={price:Math.round((o.k==='single'?25+rnd()*35:50+rnd()*90)*priceI()),until:W+4};news(LANG==='en'?`${o.k==='single'?'Someone':'A family'} would move into the ${tr(DB(h).n)} if the village helps with the move (${o.offer.price} points).`:`${o.k==='single'?'Jemand':'Eine Familie'} würde in ${DB(h).n} ziehen, wenn das Dorf beim Umzug hilft (${o.offer.price} Punkte).`);toast(LANG==='en'?'A moving offer is waiting (People → Community → Vacancies).':'Ein Umzugsangebot wartet (Leute → Gemeinde → Leerstand).')}
  // Finn: Eine Suche läuft nie von selbst weiter. Meldet sich niemand, ist sie beendet, und du entscheidest, ob neu gesucht wird.
  else{delete h.ord[k];news(LANG==='en'?`Nobody answered the advert for the ${tr(DB(h).n)}. The search has ended; you can start a new one.`:`Auf die Anzeige für ${DB(h).n} hat sich niemand gemeldet. Die Suche ist beendet, du kannst neu suchen.`);toast(LANG==='en'?'A search for new residents has ended without success.':'Eine Suche nach neuen Bewohnern ist ohne Erfolg beendet.')}}}}
function orderArrive(h,i,k){const src=aptCaps(h).length>1?aptMem(h,1-i).filter(p=>!p.kid)[0]:null,sg=k==='single',relv=src&&rnd()<.5;const f=family3(h,i,{clans:relv?src.clans:null,single:sg,famOnly:!sg,cap:aptCaps(h)[i]});
 if(relv){const kk=pick(['cousin','cousin','neffe','onkel']);f.filter(p=>!p.kid)[0].rel={id:src.id,k:kk};news(`${f[0].first} ${f[0].sur} ist mit ${pName(src)} verwandt.`)}
 else if(src){const ad=aptMem(h,1-i).filter(p=>!p.kid);for(const a of f.filter(p=>!p.kid))for(const b of ad)befriend(a,b);news(`${f[0].first} ${f[0].sur} ist mit Familie ${src.sur} befreundet.`)}
 if(sg){news(LANG==='en'?`${pName(f[0])} moves into the ${tr(DB(h).n)}.`:`${pName(f[0])} zieht ins ${DB(h).n}.`);toast(LANG==='en'?`New in the village: ${pName(f[0])}`:`Neu im Dorf: ${pName(f[0])}`)}else{news(LANG==='en'?`New neighbours: the ${f[0].sur} family moves into the ${tr(DB(h).n)} (${f.length} people).`:`Neue Nachbarn: Familie ${f[0].sur} zieht ins ${DB(h).n} (${f.length} Personen).`);toast(LANG==='en'?`New neighbours: the ${f[0].sur} family`:`Neue Nachbarn: Familie ${f[0].sur}`);kidNote(f)}}
// alte Spielstände: Briefe/Angebote der 2. Wohnung übernehmen
function ordFix(){if(S.quick==null)S.quick=Math.min(QUICKN,Math.max(0,S.b.filter(b=>DB(b).kind==='house'&&dwellers(b).length).length-1));for(const h of S.b){if(h.rec){h.ord=h.ord||{};h.ord[h.rec.i]={k:(h.want||[])[h.rec.i]==='single'?'single':'fam',until:h.rec.until};h.rec=null}
 if(h.offer){h.ord=h.ord||{};h.ord[h.offer.i]={k:(h.want||[])[h.offer.i]==='single'?'single':'fam',until:0,offer:{price:h.offer.price,until:h.offer.until}};h.offer=null}}}

// WG: Befreundete Alleinstehende ziehen manchmal zusammen und wieder auseinander, wenn jemand einen Partner hat
function wgWeek(){const W=curW();
 for(const p of S.p){if(!p.wg)continue;const m=S.p.find(q=>q.id===p.wg);if(!m||m.home!==p.home||(m.apt||0)!==(p.apt||0)){p.wg=null;continue}
  if(p.partner===m.id){p.wg=null;m.wg=null;news(`Aus der WG ist mehr geworden: ${p.first} und ${m.first} sind jetzt ein Paar.`);continue}
  const pt=p.partner&&S.p.find(q=>q.id===p.partner);if(pt&&pt.home===p.home&&(pt.apt||0)===(p.apt||0)&&!m.partner){m.wg=null;p.wg=null;m.wantOwn=1;S.wl=S.wl||[];if(!S.wl.some(e=>e.pid===m.id))S.wl.push({pid:m.id,fam:m.fam,dir:'own',since:W});news(LANG==='en'?`The flatshare breaks up: ${p.first} now lives with ${pt.first}, ${m.first} is looking for a home of their own.`:`Die WG löst sich auf: ${p.first} lebt jetzt mit ${pt.first} zusammen, ${m.first} sucht ein eigenes Zuhause.`)}}
 const free=q=>q&&!q.kid&&!isTeen(q)&&!q.partner&&!q.wg&&ageOf(q)>=19&&ageOf(q)<=45&&!S.p.some(r=>r.kid&&r.home===q.home&&(r.apt||0)===(q.apt||0)&&hhOf(q).filter(x=>!x.kid).length===1);
 for(const a of S.p){if(!free(a)||rnd()>.012)continue;const ha=byId(a.home);if(!ha||hhOf(a).length!==1||(aptCaps(ha)[a.apt||0]||0)<2||ha.ord&&ha.ord[a.apt||0])continue;
  if(rnd()<.3&&pop()+pregCount()+1<=vMax()){const f=family3(ha,a.apt||0,{single:true}),b=f[0];b.friends.push(a.id);a.friends.push(b.id);a.wg=b.id;b.wg=a.id;news(`${b.first} ${b.sur}, ${b.sex==='f'?'eine alte Freundin':'ein alter Freund'} von ${a.first} aus einem anderen Dorf, zieht als WG mit ins ${DB(ha).n}.`);return}
  const fr=(a.friends||[]).map(id=>S.p.find(q=>q.id===id)).filter(q=>free(q)&&q.home!==a.home&&Math.abs(ageOf(q)-ageOf(a))<=12&&(hhOf(q).length===1||q.wantOwn));if(!fr.length)continue;const b=pick(fr);
  const oh=byId(b.home);b.home=ha.id;b.apt=a.apt||0;b.wantOwn=0;a.wg=b.id;b.wg=a.id;S.wl=(S.wl||[]).filter(e=>e.pid!==b.id&&e.pid!==a.id);ensureBeds();
  news(`${a.first} und ${b.first} ziehen als WG zusammen (${DB(ha).n}).${oh&&!S.p.some(q=>q.home===oh.id)?` ${DB(oh).n} steht jetzt leer.`:''}`);return}}

// Schwangerschaft & Geburt
function pregWeek(W){const ar=arztOn();
 for(const m of S.p){if(m.preg&&W>=m.preg.due)birth(m,W,ar)}
 if(roomFull())return;
 for(const m of S.p){if(m.sex!=='f'||m.kid||m.preg||!m.partner)continue;if(!fertile(m)){m.wish=false;continue}const f=S.p.find(q=>q.id===m.partner);if(!f||ageOf(f)<18||f.home!==m.home||(f.apt||0)!==(m.apt||0))continue;
  const h=byId(m.home);if(!h)continue;const cap=aptCaps(h)[m.apt||0]||0;if(aptLoad(h,m.apt||0)-(m.wish?1:0)>=cap)continue;if(m.ms&&W<m.ms+4)continue;
  if(!m.wish&&popRes()>=vMax())continue;const kids=S.p.filter(q=>q.fam===m.fam&&q.kid).length;if(rnd()<(m.wish?.25:.03/(1+kids*.6))){m.preg={due:W+40,since:W};m.wish=false;news(`${m.first} und ${f.first} erwarten ein Kind.`);press('Freudige Nachricht',`${pName(m)} und ${pName(f)} erwarten Nachwuchs.`);if(roomFull())return}}}
function birth(m,W,ar){const f=S.p.find(q=>q.id===m.partner)||S.p.find(q=>q.fam===m.fam&&!q.kid&&q!==m);m.preg=null;m.ms=W+8;const sex=rnd()<.5?'m':'f';
 const c=mkP({sur:m.sur,fam:m.fam,home:m.home,kid:true,sex,age:0,native:true,clans:[...new Set([...(m.clans||[m.fam]),...(f&&f.clans||[])])].slice(-6)});c.apt=m.apt||0;c.born=W;
 for(const k of DISCK)c.tal[k]=clamp(((m.tal?m.tal[k]:.5)+(f&&f.tal?f.tal[k]:.5))/2+(rnd()-.5)*.5,.08,1);S.p.push(c);
 news(`${m.first}${f?' und '+f.first:''} haben ${sex==='m'?'einen Sohn':'eine Tochter'} bekommen: ${c.first}.`);toast(`Ein Baby im Dorf: ${c.first} ${c.sur}`);press('Nachwuchs im Dorf',`${m.first}${f?' und '+f.first:''} ${m.sur} freuen sich über ${sex==='m'?'einen Sohn':'eine Tochter'}: ${c.first}.`);
 if(rnd()<(ar?.012:.05)){m.sick={sev:2,until:(W*7+7)*24+sickDays(m,2)*24};news(`${m.first} geht es nach der Geburt nicht gut. Sie braucht Ruhe.`)}
 if(rnd()<(ar?.0005:.004)){mournDeath(c);removePerson(c,`${c.first} hat die ersten Tage leider nicht überstanden.`)}ensureBeds();save()}

// Waisen werden aufgenommen
function fixOrphans(){for(const k of S.p){if(!(k.kid||isTeen(k)))continue;if(hhOf(k).some(q=>!q.kid&&ageOf(q)>=18))continue;
 const room=q=>{const h=byId(q.home);return h&&aptLoad(h,q.apt||0)+hhOf(k).filter(s=>s.kid||isTeen(s)).length<=(aptCaps(h)[q.apt||0]||0)};
 const ad=S.p.filter(q=>!q.kid&&ageOf(q)>=21&&ageOf(q)<70&&room(q));const nw=ad.find(q=>kin(k,q))||ad.find(q=>q.partner)||ad[0];if(!nw)continue;
 const sib=hhOf(k).filter(q=>q.kid||isTeen(q));for(const s of sib){s.home=nw.home;s.apt=nw.apt||0;s.fam=nw.fam}
 news(`${sib.map(s=>s.first).join(' und ')} ${sib.length>1?'leben':'lebt'} jetzt bei Familie ${nw.sur}.`);press('Ein neues Zuhause',`Familie ${nw.sur} hat ${sib.map(s=>s.first).join(' und ')} bei sich aufgenommen.`);ensureBeds()}}

// Ansehen
function statusOf(p){if(p.kid)return 0;let s=Math.min(15,p.friends.length*3);s+=Math.min(20,Math.max(0,...DISCK.map(k=>abil(p,k)))/5);s+=Math.min(15,(p.wins||0)*5);
 const b=p.job&&byId(p.job);if(b&&DB(b).qual)s+=8;if(S.b.some(x=>x.ffam===p.fam&&built(x)))s+=15;if(S.mayor===p.id)s+=20;else if((S.council||[]).includes(p.id))s+=10;
 const h=byId(p.home);if(h)s+={kate:0,bauernhaus:4,villa:6,fachwerk:7,gutshaus:12,talkapitaen:6}[h.type]||0;return Math.round(Math.min(100,s))}
function setFounder(b,p){if(b&&!b.founder&&DB(b).kind==='work'){b.founder=p.id;b.ffam=p.fam;b.fname=pName(p);news(`${pName(p)} gründet ${DB(b).n} und führt sie mit der Familie.`);press(`Neu gegründet: ${DB(b).n}`,`${pName(p)} führt den Betrieb. Die Familie ${p.sur} gewinnt an Ansehen.`)}}

// Streit: selten, legt sich immer wieder
const FIGHT={kollegen:{h:'Streit in der Werkstatt',w:['wer die schwere Arbeit machen muss','ein verliehenes Werkzeug, das kaputt zurückkam','zu lange Pausen','einen Fehler, den keiner gewesen sein will','den besten Platz am Fenster','den Lohn','wer morgens zuerst aufschließt','ein verschwundenes Butterbrot','ungleich verteiltes Lob vom Chef','ein Schimpfwort, das gefallen sein soll']},
 nachbarn:{h:'Nachbarschaftsstreit',w:['Hühner im Gemüsebeet','Schnee, der vor die falsche Tür geschaufelt wurde','einen Zaun, der angeblich zu weit steht','Lärm bis spät in die Nacht','einen Hund, der jede Nacht bellt','Rauch aus dem Ofenrohr','eine nie zurückgegebene Leiter','Äpfel vom Baum des anderen','Wäsche, die im Weg hing','den gemeinsamen Brunnen']},
 familie:{h:'Familienkrach',w:['das Erbe der Großeltern','die Erziehung der Kinder','den Abwasch','eine vergessene Geburtstagsfeier','die Ersparnisse','den Platz am Ofen','den Sonntagsbraten','alte Geschichten, die wieder aufgewärmt wurden','die Verwandtschaft','einen verlegten Familienring']},
 freunde:{h:'Zoff unter Freunden',w:['Spielschulden beim Kartenspiel','Gerede hinter dem Rücken','ein geplatztes Versprechen','verliehenes Geld','einen Wettkampf, bei dem geschummelt worden sein soll','einen Tanz beim Tanzabend','ein verpatztes Ständchen','eine Wette um ein Fass Bier','Ansichten, die im Gasthaus aufeinanderprallten','einen nicht erwiderten Gruß']}};
const fighting=p=>(S.fights||[]).some(f=>f.a===p.id||f.b===p.id);
function fights(){S.fights=S.fights||[];const W=curW();
 for(const f of[...S.fights]){const a=S.p.find(p=>p.id===f.a),b=S.p.find(p=>p.id===f.b);if(!a||!b||W>=f.until){S.fights=S.fights.filter(x=>x!==f);if(a&&b){a.sat=clamp(a.sat+3,0,100);b.sat=clamp(b.sat+3,0,100);news(`${a.first} und ${b.first} haben sich wieder vertragen.`)}continue}
  a.sat=clamp(a.sat-.3*f.str,0,100);b.sat=clamp(b.sat-.3*f.str,0,100)}
 if(rnd()>pop()*.00045)return;const ad=S.p.filter(p=>!p.kid&&ageOf(p)>=16&&!fighting(p));if(ad.length<2)return;
 const r=rnd();let ctx,a,b,job=null;
 if(r<.35){const bs=S.b.filter(x=>workers(x).filter(p=>!fighting(p)).length>=2);if(bs.length){const x=pick(bs),ws=workers(x).filter(p=>!fighting(p));a=pick(ws);b=pick(ws.filter(p=>p!==a));ctx='kollegen';job=x.id}}
 else if(r<.6){a=pick(ad);const ha=byId(a.home);if(ha){const nb=ad.filter(q=>q!==a&&!(q.home===a.home&&(q.apt||0)===(a.apt||0))&&byId(q.home)&&Math.abs(byId(q.home).x-ha.x)+Math.abs(byId(q.home).y-ha.y)<=6);if(nb.length){b=pick(nb);ctx='nachbarn'}}}
 else if(r<.8){a=pick(ad);const fm=hhOf(a).filter(q=>q!==a&&!q.kid&&!fighting(q));if(fm.length){b=pick(fm);ctx='familie'}}
 else{a=pick(ad);const fr=a.friends.map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&!fighting(q));if(fr.length){b=pick(fr);ctx='freunde'}}
 if(!ctx||!a||!b)return;const r2=rnd(),str=r2<.7?1:r2<.95?2:3,why=pick(FIGHT[ctx].w);
 S.fights.push({a:a.id,b:b.id,str,ctx,why,job,until:W+[0,1+(rnd()*2|0),2+(rnd()*3|0),4+(rnd()*3|0)][str]});
 const hit=[0,5,10,18][str];a.sat=clamp(a.sat-hit,0,100);b.sat=clamp(b.sat-hit,0,100);let net='';
 if(str===3){const side=p=>[...hhOf(p),...p.friends.map(id=>S.p.find(q=>q.id===id))].filter(q=>q&&q!==a&&q!==b);const inv=[...new Set([...side(a),...side(b)])];for(const q of inv)q.sat=clamp(q.sat-4,0,100);
  if(a.friends.includes(b.id)){a.friends=a.friends.filter(id=>id!==b.id);b.friends=b.friends.filter(id=>id!==a.id)}net=` Familie und Freunde haben Partei ergriffen, das halbe Dorf redet mit.`}
 const lvl=['','Kleiner Streit','Heftiger Streit','Großer Krach'][str];news(`${lvl}: ${a.first} und ${b.first} streiten über ${why}.${net}`);
 press(`${FIGHT[ctx].h}${str===3?' erschüttert das Dorf':''}`,`${pName(a)} und ${pName(b)} liegen sich in den Haaren. Der Grund: ${why}.${net} Man hofft auf baldige Versöhnung.`)}
const fightMul=b=>{let m=1;for(const f of S.fights||[])if(f.ctx==='kollegen'&&f.job===b.id)m*=1-.06*f.str;return m};

// Platzangebot macht Familien zufriedener
function spaceBonus(p){const h=byId(p.home);if(!h)return 0;const cap=aptCaps(h)[p.apt||0]||DB(h).cap,n=aptMem(h,p.apt||0).length||1,r=cap/n;return r>=2?.4:r>=1.5?.25:r>=1.2?.1:0}

// Zeitweise Attraktionen auf dem Dorfplatz
const TEMPEV=[{id:'eisbahn',n:'Eisbahn auf dem Dorfplatz',s:[0],p:60,h:3,an:'dance',d:'Der Platz wird geflutet und friert zu. Zwei Wochen Schlittschuhlaufen bei Laternenlicht.'},
 {id:'zirkus',n:'Wanderzirkus',s:[1,2],p:80,h:4,an:'chat',d:'Ein bunter Zirkus schlägt sein Zelt auf: Gaukler, Pferde und ein Tanzbär.'},
 {id:'kegeln',n:'Kegelbahn im Freien',s:[1,2,3],p:40,h:3,an:'play',d:'Eine Holzbahn mit Kegeln am Rand des Platzes. Für Jung und Alt.'},
 {id:'kasperle',n:'Kasperletheater',s:[0,1,2,3],p:30,h:2,an:'chat',d:'Ein reisender Puppenspieler bringt die Kinder zum Lachen.'}];
const tempPrice=e=>Math.round(e.p+e.h*pop());
const tempActive=()=>S.temp&&gNow()<S.temp.until?TEMPEV.find(e=>e.id===S.temp.id):null;
function startTemp(id){const e=TEMPEV.find(x=>x.id===id);if(!e||!plazaB()||tempActive()||!e.s.includes(SEA)||S.pts<tempPrice(e))return false;S.pts-=tempPrice(e);S.temp={id,until:gNow()+336};news(`${e.n} für zwei Wochen.`);press(e.n,e.d);toast(`${e.n} öffnet!`);return true}
function tempDay(){const e=tempActive();if(!e)return;for(const p of S.p)p.sat=clamp(p.sat+.5,0,100);for(let k=0;k<2;k++)tryFriend(.4,'auf dem Dorfplatz')}

// Was macht jemand gerade?
function doingOf(p){const a=A.get(p.id),g=gNow(),h=g%24;if(!a)return'';const k=a.key||'';if(k.startsWith('br')||k.startsWith('ab')){const b=byId(+k.slice(2)),kg=b&&b.type==='kindergarten',br=k.startsWith('br');return p.kid?(br?(kg?'wird in den Kindergarten gebracht':'wird zur Schule gebracht'):'wird abgeholt'):(br?(kg?'bringt die Kinder in den Kindergarten':'bringt die Kinder zur Schule'):(kg?'holt die Kinder vom Kindergarten ab':'holt die Kinder von der Schule ab'))}if(k.startsWith('gv'))return a.path&&a.path.length>1?'geht zum Friedhof':`besucht das Grab von ${p.mourn?p.mourn.n:'Angehörigen'}`;if(k.startsWith('cy'))return p.kid?(a.path&&a.path.length>1?'ist auf dem Heimweg':'spielt in der Kindergruppe'):a.path&&a.path.length>1?'geht nach Hause zu den Kindern':'passt auf die Kinder der Kindergruppe auf';{const dt=!p.sick&&!(a.path&&a.path.length>1)&&(k.startsWith('v')||k.startsWith('h'))&&dinnerTxt(p,g);if(dt)return dt}if(mschutz(p)&&k.startsWith('h')&&h>=7&&h<17)return p.preg?'ist im Mutterschutz und schont sich':'ist im Mutterschutz beim Baby';if(a.path&&a.path.length>1)return k.startsWith('w')?'ist auf dem Weg zur Arbeit':k.startsWith('h')?'ist auf dem Heimweg':'ist unterwegs';const B=id=>{const b=byId(+id);return b?DB(b).n:''};
 if(p.sick)return'liegt krank im Bett';if(k.startsWith('fest'))return'feiert auf dem Dorfplatz';if(k.startsWith('kg'))return'ist im Kindergarten';if(k.startsWith('play')){const c=careCalcC(Math.floor(g/24)%7).by.get(p.id);return c&&c.how==='gruppe'||+k.slice(4)&&+k.slice(4)!==p.home?'spielt in der Kindergruppe':'spielt draußen'}if(k.startsWith('pl'))return'spielt auf dem Spielplatz';if(k.startsWith('vk'))return'spielt bei Freunden im Garten';if(k.startsWith('k'))return'ist in der Kirche';if(k.startsWith('y'))return'sitzt draußen im Garten';
 {const P=(typeof partyOf==='function'?partyOf(gNow()):[]).find(P=>k==='v'+P.h||k==='h'+P.h&&P.ps.includes(p.id));if(P){const hs=P.ps.map(id=>S.p.find(q=>q.id===id)).filter(Boolean);if(hs.length){const nm=hs.map(q=>q.first).join(' und ');return P.ps.includes(p.id)?(hs.length>1?`feiert Geburtstag zusammen mit ${hs.filter(q=>q!==p).map(q=>q.first).join(' und ')}`:'feiert Geburtstag'):LANG==='en'?`is at ${nm}'s birthday party`:`feiert Geburtstag bei ${nm}`}}}if(k.startsWith('w'))return`arbeitet: ${B(k.slice(1))}`;if(k==='s')return p.kid?'ist in der Schule':'lernt in der Schule';
 if(k.startsWith('tp'))return'vergnügt sich auf dem Dorfplatz';if(k.startsWith('t'))return`trainiert: ${B(k.slice(1))}`;if(k.startsWith('v')){const b=byId(+k.slice(1)),hs=(a.goal&&a.goal.host||[]).map(id=>S.p.find(q=>q.id===id)).filter(Boolean);if(p.kid&&typeof kidGrpWin==='function'&&kidGrpWin(p,Math.floor(g/24)%7)&&hs.length===1&&hs[0].home===(b&&b.id))return`ist in der Kindergruppe bei ${hs[0].first}`;const o=hs.length?hs.map(q=>q.first).join(' und '):(b&&S.p.find(q=>q.home===b.id&&!q.kid)||{}).first;return`besucht ${o||'Freunde'}`}
 if(k.startsWith('m')){const b=byId(+k.slice(1));if(b&&b.type==='eislauf'&&!a.path.length&&a.skate)return SNO()?'läuft Schlittschuh':'badet im Weiher';if(b&&b.type==='biergarten')return'sitzt im Biergarten';return`trifft Leute: ${B(k.slice(1))}`}if(k.startsWith('tp'))return'vergnügt sich auf dem Dorfplatz';if(k==='play')return'spielt draußen';if(k.startsWith('st'))return'ist im Dorf unterwegs';
 if(k.startsWith('h'))return homeAct(p,g).t;
 return'ist unterwegs'}

// ---------- Ackerbau: Felder, Kornspeicher, günstigeres Essen ----------
const fieldsOf=h=>S.b.filter(f=>f.type==='feld'&&built(f)&&farmOf(f)===h);
function farmOf(f){let best=null,bd=9;for(const b of S.b){if(b.type!=='ackerhof'||!built(b))continue;const d=Math.hypot(b.x+1.5-(f.x+1.5),b.y+1-(f.y+1.5));if(d<bd){bd=d;best=b}}return best}
const foodCap=()=>S.b.filter(b=>b.type==='ackerhof'&&built(b)).reduce((s,b)=>s+120+120*upLvl(b,'lager'),0);
const FOODF=()=>(S.food||0)>=1?.65:1;
function fState(f){if(!f.fs)f.fs={st:0,crop:'kartoffel',prog:0,gw:0};return f.fs}
function fieldCan(f){const s=fState(f),C=CROPS[s.crop];if(SNO()||SEA===0&&s.st!==2)return false;if(s.st===0)return true;if(s.st===1)return C.sow.includes(SEA);return s.st===3}
function fieldWork(b,hrs){if(hrs<=0)return;const fs=fieldsOf(b).filter(fieldCan);let left=hrs*(1+.03*upLvl(b,'werkzeug'));
 for(const f of fs){if(left<=0)break;const s=fState(f),need=FSTEP[s.st][1];const use=Math.min(left,need-s.prog);s.prog+=use;left-=use;if(s.prog<need-1e-6)continue;s.prog=0;
  if(s.st===0)s.st=1;else if(s.st===1){s.st=2;s.gw=0;s.sown=curW()}else if(s.st===3)harvest(b,f)}}
function harvest(b,f){const s=fState(f),C=CROPS[s.crop],late=curW()-(s.ripe||curW());let y=C.y*(1+.15*spz(b,'ernte'))*(late>5?.5:1);s.st=0;s.gw=0;s.prog=0;
 const cap=foodCap(),room=Math.max(0,cap-(S.food||0)),inn=Math.min(y,room);S.food=(S.food||0)+inn;const sold=y-inn;if(sold>0)b.pend=(b.pend||0)+sold*.6;
 news(`Ernte auf dem Feld: ${Math.round(y)} Zentner ${C.n}${sold>0?`, davon ${Math.round(sold)} verkauft, weil der Speicher voll ist`:''}.`)}
function fieldWeek(W){for(const f of S.b){if(f.type!=='feld'||!built(f))continue;const s=fState(f),C=CROPS[s.crop];
  if(s.st===2&&SEA!==0){s.gw++;if(s.gw>=C.grow){s.st=3;s.ripe=W;s.prog=0}}
  else if(s.st===2&&SEA===0&&s.crop!=='roggen'){s.st=0;s.gw=0;news(`${C.n} auf einem Feld sind im Frost erfroren.`)}
  else if(s.st===3&&W-(s.ripe||W)>9){s.st=0;s.gw=0;news(`${C.n} auf einem Feld sind verdorben, niemand hat geerntet.`)}}
 if(S.food>0)S.food=Math.max(0,S.food-pop()*.03*7)}

// ---------- Wo sich Leute am Ziel bewegen ----------
const SPOTC=new Map();
function ringTiles(b,r){const d=DB(b),o=[];for(let y=b.y-r;y<b.y+d.h+r;y++)for(let x=b.x-r;x<b.x+d.w+r;x++){if(!inMap(x,y))continue;const i=ix(x,y);if(OCC[i]||ELEV[i]||WET(i)||TREE[i]===4)continue;o.push(i)}return o}
function workSpots(b){const key=b.id+':'+netVer+':'+S.b.length+':'+(b.yard||[]).length+':'+(typeof plotSet==='function'&&(b.type==='holzf'||b.type==='jaeger')?plotSet().size:0);const c=SPOTC.get(b.id);if(c&&c.k===key)return c.s;let s=[];
 if(b.type==='ackerhof')for(const f of fieldsOf(b))for(let j=0;j<3;j++)for(let i=0;i<3;i++)s.push([f.x+i+.5,f.y+j+.5]);
 if(animTypes(b.type).length)for(const k of pastures(b)){s.push([k.x+.6,k.y+2.2],[k.x+2.4,k.y+2.2],[k.x+3.2,k.y+1],[k.x+1.5,k.y+2.3])}
 if(b.type==='jaeger'){for(const y of b.yard||[])if(y.t==='hochsitz')for(const[a,c2]of[[0,1],[1,0],[0,-1],[-1,0]])s.push([y.x+a+.5,y.y+c2+.5])}
 // 6.04 (Finn): Holzfäller und Jäger bleiben von fremden Gärten und Höfen weg (Häuser, Kindergarten, Schule, Gartendinge)
 if(b.type==='holzf'||b.type==='jaeger'){const PS=typeof plotSet==='function'?plotSet():null,mine=i=>!PS||!PS.has(i)||PS.get(i)===b.id;for(const i of ringTiles(b,4))if(mine(i)&&NB.some(([a,c2])=>inMap(tX(i)+a,tY(i)+c2)&&TREE[ix(tX(i)+a,tY(i)+c2)]&&TREE[ix(tX(i)+a,tY(i)+c2)]!==4&&mine(ix(tX(i)+a,tY(i)+c2)))&&!TREE[i])s.push([tX(i)+.5,tY(i)+.5])}
 if(b.type==='fischer'){for(const i of ringTiles(b,3))if(NB.some(([a,c2])=>inMap(tX(i)+a,tY(i)+c2)&&WET(ix(tX(i)+a,tY(i)+c2)))&&!TREE[i])s.push([tX(i)+.5,tY(i)+.5])}
 if(s.length<3&&b.type!=='fischer')for(const i of ringTiles(b,1))if(!TREE[i]&&!ROAD[i]||s.length<2)s.push([tX(i)+.5,tY(i)+.5]);
 const open=new Set(S.b.filter(x=>x.type==='feld'||x.type==='koppel').map(x=>x.id));s=s.filter(([x,y])=>{const X=Math.floor(x),Y=Math.floor(y);if(!inMap(X,Y))return false;const i=ix(X,Y);return ELEV[i]===0&&!WET(i)&&!TREE[i]&&(!OCC[i]||open.has(OCC[i]))});
 s=s.slice(0,40);SPOTC.set(b.id,{k:key,s});return s}
function homeSpots(h){const key=netVer+':'+S.b.length+':'+(h.yard||[]).length+':'+(typeof yardIdx==='function'?yardIdx().size:0),c=SPOTC.get('h'+h.id);if(c&&c.k===key)return c.s;const s=ringTiles(h,1).filter(i=>!TREE[i]&&!ROAD[i]&&!(typeof yardAt==='function'&&yardAt(i))).map(i=>[tX(i)+.5,tY(i)+.5]).slice(0,16);SPOTC.set('h'+h.id,{k:key,s});return s}

// ---------- Kinderwunsch: Alter mit etwas Spielraum ----------
const fertile=p=>{const a=ageOf(p),hi=p.sex==='f'?38+((hsh(p.id,21)*7)|0):55+((hsh(p.id,21)*10)|0),lo=18+((hsh(p.id,22)*3)|0);return a>=lo&&a<=hi};
const pastureOwner=k=>S.b.filter(b=>animTypes(b.type).length&&built(b)&&pastures(b).includes(k));

// Freie Wege abseits der Straßen: nie durch Gebäude, Wasser oder Berge (Felder, Koppeln und Plätze sind begehbar)
function roamPath(s,t,maxN,ny){if(!inMap(...s))return null;maxN=maxN||900;const open=new Set();for(const b of S.b)if(b.type==='feld'||b.type==='koppel'||b.type==='friedhof'||DB(b).open)open.add(b.id);
 const si=ix(...s),ti=t&&inMap(...t)?ix(...t):-1,YA=!ny&&typeof yardIdx==='function',YM=YA?yardIdx():null;
 // 5.98: Gartendinge (Klohäuschen, Sauna, Beet, Schaukel …) umgehen; nur das Ziel selbst darf eins sein
 const PB=typeof plzBlock==='function'?plzBlock().ped:null,ok=i=>ELEV[i]===0&&!TREE[i]&&(!TT[i]||BRIDGE[i]||SEA===0&&TT[i]!==4&&!(S.tal&&talOpenSea(i)))&&(!OCC[i]||PLZ[i]&&(i===ti||!PB||!PB.has(i))||open.has(OCC[i]))&&(!YA||i===ti||!YM.has(i));const FB=typeof fenceBlock==='function'?fenceBlock():null;if(t&&(ti<0||!ok(ti)))return null;
 // 6.00: Ins Klohäuschen nur von vorn hinein und nur nach vorn hinaus, also nie hindurch
 const KD=typeof yardIdx==='function'?yardIdx():null,kf=e=>{const f=KLOFRONT[(e.y.r||0)&3],X=e.y.x+f[0],Y=e.y.y+f[1];return inMap(X,Y)?ix(X,Y):-1},kfo=e=>{const i=kf(e);return i>=0&&ok(i)},kd=(c,n)=>{if(!KD||!KD.size)return true;const A0=KD.get(c),B0=KD.get(n);if(A0&&A0.y.t==='klohaus'&&n!==kf(A0)&&kfo(A0))return false;if(B0&&B0.y.t==='klohaus'&&c!==kf(B0)&&kfo(B0))return false;return true};
 const prev=new Map([[si,si]]),q=[si];let end=-1;for(let k=0;k<q.length&&k<maxN;k++){const c=q[k];if(t?c===ti:(c!==si&&walkable(c))){end=c;break}const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!prev.has(n)&&ok(n)&&kd(c,n)&&!brSide(c,n)&&!(FB&&FB.size&&FB.has(Math.min(c,n)+'|'+Math.max(c,n)))){prev.set(n,c);q.push(n)}}}
 if(end<0){if(YA&&!(t&&si===ti))return roamPath(s,t,maxN,1);return t&&si===ti?[]:null}const p=[];for(let c=end;c!==si;c=prev.get(c))p.push([tX(c),tY(c)]);return p.reverse()}

// ---------- Tiere im Winter: Stall oder überdachte Felder der Koppel (7.09, Finn) ----------
// k.rf = überdachte Felder, relativ zur Koppel wie die Tore, höchstens die Hälfte aller Felder, je Feld 2 Tiere.
// k.rf immer neu zuweisen, nie hineinschreiben: kRoofs merkt sich das Ergebnis an der Liste.
const RFA=2,kRoofMax=k=>Math.floor(bTiles(k).length/2),KRC=new WeakMap();
function kRoofs(k){if(!k.rf||!k.rf.length)return[];const c=KRC.get(k),n=(k.ext||[]).length;if(c&&c.rf===k.rf&&c.x===k.x&&c.y===k.y&&c.n===n&&c.e===k.ext&&c.r===k.rot)return c.L;
 const T=new Set(bTiles(k).map(t=>t[0]+','+t[1])),L=k.rf.map(([x,y])=>[x+k.x,y+k.y]).filter(([x,y])=>T.has(x+','+y)).slice(0,kRoofMax(k));KRC.set(k,{rf:k.rf,x:k.x,y:k.y,n,e:k.ext,r:k.rot,L});return L}
// Dach auf so viele Felder bringen wie gewünscht und erlaubt; bestehende bleiben, neue schließen an. Liefert, wie viele fehlen.
function rfFit(k,want){const L=kRoofs(k).slice(0,want),m=Math.min(want,kRoofMax(k)),T=bTiles(k);while(L.length<m){const fr=T.filter(([x,y])=>!L.some(r=>r[0]===x&&r[1]===y)).sort((p,q)=>{const d=t=>L.length?Math.min(...L.map(r=>Math.abs(r[0]-t[0])+Math.abs(r[1]-t[1])*1.1)):0;return d(p)-d(q)||p[0]+p[1]-q[0]-q[1]||p[1]-q[1]});L.push(fr[0])}
 k.rf=L.map(([x,y])=>[x-k.x,y-k.y]);return want-L.length}
// Wer steht im Winter unter welchem Dach? Einmal für alle Höfe, damit sich zwei Höfe an einer Koppel keinen Platz doppelt anrechnen.
// Höfe mit weniger Koppeln zur Auswahl zuerst. s = [Koppel, Platz] je Tier ohne Stallplatz, free = noch freie Plätze.
let RPK='',RPM=new Map();
function roofPlan(){const ks=[],fs=[];for(const b of S.b){if(b.type==='koppel'){if(built(b)&&b.rf&&b.rf.length)ks.push(b)}else if(b.animals&&animTypes(b.type).length&&built(b))fs.push(b)}
 const key=ks.map(k=>[k.id,k.x,k.y,k.farm||0,kRoofs(k).length])+'|'+fs.map(f=>[f.id,f.x,f.y,f.animals.length,stallCap(f)]);if(key===RPK)return RPM;RPK=key;RPM=new Map();
 const use=new Map(ks.map(k=>[k.id,0])),cap=k=>kRoofs(k).length*RFA,L=fs.map(f=>({f,ps:ks.length?pastures(f).filter(k=>use.has(k.id)):[]})).sort((a,b)=>a.ps.length-b.ps.length);
 for(const o of L){const s=[];for(let n=o.f.animals.length-stallCap(o.f);n>0;n--){const k=o.ps.find(k=>use.get(k.id)<cap(k));if(!k)break;s.push([k,use.get(k.id)]);use.set(k.id,use.get(k.id)+1)}RPM.set(o.f.id,{s,ps:o.ps})}
 for(const o of RPM.values())o.free=o.ps.reduce((s,k)=>s+cap(k)-use.get(k.id),0);return RPM}
const roofCap=b=>{const o=roofPlan().get(b.id);return o?o.s.length+o.free:pastures(b).reduce((s,k)=>s+kRoofs(k).length*RFA,0)};
const winterCap=b=>stallCap(b)+roofCap(b);
// Wo steht Tier Nummer k? 'stall', ['shelter',Koppel,Platz] oder 'koppel' (im Winter: friert)
function animPlace(b,k){const sc=stallCap(b);if(k<sc)return'stall';if(SEA!==0)return'koppel';const o=roofPlan().get(b.id),s=o&&o.s[k-sc];return s?['shelter',s[0],s[1]]:'koppel'}
// Vier volle Winterwochen ohne Dach, dann erfrieren alle Tiere ohne Platz. b.cold zählt die angefangenen Wochen.
const COLDW=4;
function winterAnimals(W){const yw=yWeek(W),EN=LANG==='en';for(const b of S.b){const an=b.animals||[];if(!an.length||!animTypes(b.type).length)continue;const ex=an.length-winterCap(b),N=EN?tr(DB(b).n):DB(b).n;
 if(yw===43&&ex>0)news(EN?`${N}: ${ex} ${ex===1?'animal has':'animals have'} no roof for the winter. Roof part of the paddock or extend the stable, otherwise they freeze to death.`:`${N}: Für ${ex} ${ex===1?'Tier fehlt':'Tiere fehlt'} im Winter ein Dach. Überdache einen Teil der Koppel oder baue den Stall aus, sonst erfrieren sie.`);
 if(SEA!==0||ex<=0){b.cold=0;continue}b.cold=(b.cold||0)+1;
 if(b.cold===1)news(EN?`${N}: ${ex} ${ex===1?'animal stands':'animals stand'} in the cold without a roof. After four weeks they freeze to death.`:`${N}: ${ex} ${ex===1?'Tier steht':'Tiere stehen'} ohne Dach in der Kälte. Nach vier Wochen erfrieren sie.`);
 if(b.cold>COLDW){const lost=an.slice(-ex);b.animals=an.slice(0,an.length-ex);b.cold=0;news(`${DB(b).n}: ${lost.map(a=>ANIM[a.t].n+(a.n?' '+a.n:'')).join(', ')} ${lost.length===1?'hat':'haben'} den Winter draußen nicht überlebt.`);press('Traurige Nachricht vom Hof',EN?`${lost.length} ${lost.length===1?'animal':'animals'} froze to death on the farm in the harsh winter. There was no roof for them.`:`Im harten Winter ${lost.length===1?'ist auf dem Hof ein Tier':`sind auf dem Hof ${lost.length} Tiere`} erfroren. Es fehlte ein Dach.`)}}}
// Alte Unterstände (eigenes Gebäude bis 7.08) werden Teil der Koppel: Ihre vier Felder kommen dazu, zwei davon behalten das Dach (4 Tiere wie bisher).
// Steht einer nur an der Ecke oder ist die Koppel schon sehr groß, kommt das Dach auf vorhandene Felder. Was nirgends hinpasst, wird erstattet.
function shMig(){const us=S.b.filter(b=>b.type==='unterstand');if(!us.length)return;let back=0,n=0;
 for(const u of us){const ut=bTiles(u),ks=S.b.filter(k=>k.type==='koppel'),edge=k=>bTiles(k).some(([x,y])=>ut.some(([a,b])=>Math.abs(a-x)+Math.abs(b-y)===1)),near=k=>bTiles(k).some(([x,y])=>ut.some(([a,b])=>Math.abs(a-x)<=1&&Math.abs(b-y)<=1)),own=k=>pastureOwner(k).length?0:1;
  const E=ks.filter(k=>edge(k)&&bTiles(k).length+4<=40).sort((a,b)=>own(a)-own(b))[0],C=E||ks.filter(near).sort((a,b)=>own(a)-own(b))[0];occupy(u,false);S.b=S.b.filter(b=>b!==u);let miss=2;
  if(E){const rf=kRoofs(E).map(([x,y])=>[x-E.x,y-E.y]);E.ext=[...(E.ext||[]),...ut];E.rf=[...rf,[u.x-E.x,u.y-E.y],[u.x+1-E.x,u.y-E.y]];occupy(E,true);miss=0}
  else if(C)miss=rfFit(C,kRoofs(C).length+2);
  if(miss<2)n++;if(miss){back+=Math.round(BT.unterstand.cost*priceI()/2*miss);S.res.holz=(S.res.holz||0)+5*miss}}
 if(back)S.pts+=back;if(window.VISIT)return;const EN=LANG==='en';
 if(n)news(EN?'The shelter is now part of the paddock: its tiles belong to it and stay partly roofed.':'Der Unterstand gehört jetzt zur Koppel: Sein Platz ist mit eingezäunt und zum Teil überdacht.');
 if(back)news(EN?`A shelter had no room on a paddock and was refunded: +${back} points and wood.`:`Für einen Unterstand war auf keiner Koppel Platz. Erstattet: +${back} Punkte und Holz.`)}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{shMig()}catch(e){console.error(e)}return r}}

// Neues Paar: Wer zieht zu wem? Alleinerziehende nehmen ihre Kinder mit.
const agesOK=(a,b)=>{const x=ageOf(a),y=ageOf(b);return Math.abs(x-y)<=Math.max(4,Math.min(x,y)*.22)};
function coupleMove(a,b){const ha=byId(a.home),hb=byId(b.home);if(!ha||!hb||ha===hb&&(a.apt||0)===(b.apt||0)){ensureBeds();return}
 const grp=p=>{const hh=hhOf(p),ad=hh.filter(q=>!q.kid&&!isTeen(q));return ad.length===1?hh:[p]};const ga=grp(a),gb=grp(b);
 const fits=(g,h,ai)=>aptLoad(h,ai)+g.length+g.filter(q=>q.preg).length<=(aptCaps(h)[ai]||0);
 const opts=[[ga,hb,b.apt||0,a,b],[gb,ha,a.apt||0,b,a]].sort((x,y)=>x[0].length-y[0].length);
 for(const[g,h,ai,mv,to]of opts)if(fits(g,h,ai)){for(const q of g){q.home=h.id;q.apt=ai;q.wantOwn=0}S.wl=(S.wl||[]).filter(e=>!g.some(q=>q.id===e.pid));
  news(LANG==='en'?(g.length>1?`${mv.first} moves in with ${to.first}, together with ${g.filter(q=>q!==mv).map(q=>q.first).join(' and ')}.`:`${mv.first} moves in with ${to.first}.`):g.length>1?`${mv.first} zieht mit ${g.filter(q=>q!==mv).map(q=>q.first).join(' und ')} zu ${to.first}.`:`${mv.first} zieht zu ${to.first}.`);ensureBeds();return}
 news(`${a.first} und ${b.first} würden gern zusammenziehen, aber es ist nirgends genug Platz. Setz eine der Familien im Haus auf die Warteliste für ein größeres Zuhause.`);ensureBeds()}

// Nach einem Abriss: passende leere Wohnung, sonst eine Woche bei Freunden oder Verwandten unterschlüpfen, dann Wegzug
function rehouse(g,from){const need=g.length+g.filter(p=>p.preg).length;let s=null;for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved||b.dec||b.burn||b===from)continue;aptCaps(b).forEach((c,i)=>{if(!s&&!aptMem(b,i).length&&c>=need&&!(b.ord&&b.ord[i]))s={h:b,i}})}
 if(s){for(const p of g){p.home=s.h.id;p.apt=s.i;p.shel=null}news(`${g[0].sur}: neues Zuhause im ${DB(s.h).n}.`);ensureBeds();return true}
 const ad=g.filter(p=>!p.kid);const hosts=S.b.filter(b=>DB(b).kind==='house'&&built(b)&&b!==from&&S.p.some(q=>q.home===b.id&&!g.includes(q)&&(ad.some(a=>(a.friends||[]).includes(q.id)||kin(a,q)))));const host=hosts[0]||S.b.find(b=>DB(b).kind==='house'&&built(b)&&b!==from&&S.p.some(q=>q.home===b.id));
 if(!host){S.p=S.p.filter(p=>!g.includes(p));for(const p of g)A.delete(p.id);news(`${g[0].sur} ${g.length>1?'haben':'hat'} das Dorf verlassen. Es gab keinen Platz mehr.`);return false}
 const hp=S.p.find(q=>q.home===host.id);const W=curW();for(const p of g){p.home=host.id;p.apt=hp?hp.apt||0:0;p.shel={until:W+4,host:host.id}}
 news(`${g.length>1?'Familie '+g[0].sur:pName(g[0])} kommt vorübergehend bei ${hp?pName(hp):'Nachbarn'} unter. Ohne freie Wohnung ${g.length>1?'ziehen sie':'zieht '+(g[0].sex==='f'?'sie':'er')} in einer Woche weg (Leute → Gemeinde → Leerstand).`);toast('Abriss: Die Bewohner kommen eine Woche bei anderen unter.');ensureBeds();return true}
function shelterWeek(W){const gs=new Map();for(const p of S.p)if(p.shel){const k=p.fam+':'+p.shel.host;if(!gs.has(k))gs.set(k,[]);gs.get(k).push(p)}
 for(const g of gs.values()){const need=g.length;let s=null;for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!b.moved)continue;aptCaps(b).forEach((c,i)=>{if(!s&&!aptMem(b,i).length&&c>=need)s={h:b,i}})}
  if(s){for(const p of g){p.home=s.h.id;p.apt=s.i;p.shel=null}news(`${g[0].sur} ${g.length>1?'haben':'hat'} wieder ein eigenes Zuhause: ${DB(s.h).n}.`);ensureBeds();continue}
  if(W>=g[0].shel.until){S.p=S.p.filter(p=>!g.includes(p));for(const p of g){A.delete(p.id);for(const q of S.p){q.friends=q.friends.filter(id=>id!==p.id);if(q.partner===p.id)q.partner=null}}news(`${g.length>1?'Familie '+g[0].sur+' hat':pName(g[0])+' hat'} keine Wohnung gefunden und das Dorf verlassen.`)}}ensureBeds()}
