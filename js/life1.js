// ---------- Leben im Dorf: Wohnungen, Familien, Schwangerschaft, Streit, Ansehen ----------
const APTS={kate:[3],bauernhaus:[4],fachwerk:[4,4],gutshaus:[9]};
const aptCaps=h=>h.type==='gutshaus'&&h.split?[5,4]:(APTS[h.type]||[DB(h).cap]);
const aptMem=(h,i)=>S.p.filter(p=>p.home===h.id&&(p.apt||0)===i);
const aptLoad=(h,i)=>{const m=aptMem(h,i);return m.length+m.filter(q=>q.preg||q.wish&&!q.preg).length};
const hhOf=p=>S.p.filter(q=>q.home===p.home&&(q.apt||0)===(p.apt||0));
const pregCount=()=>S.p.filter(p=>p.preg).length;
const isTeen=p=>!p.kid&&ageOf(p)<18;
const mschutz=p=>{const W=curW();return!!(p.preg&&W>=p.preg.due-6||p.ms&&W<p.ms)};
const roomFull=()=>pop()+pregCount()>=vMax();

// Neue Leute: meist eine Familie mit 3 Personen, manchmal ein Ehepaar mit Bruder oder Schwester, in einer Kate auch Alleinstehende
function family3(h,i,o){o=o||{};const sur=o.sur||freeSur(),fam=S.nid++,out=[],r=o.kind!=null?o.kind:rnd();
 const P=q=>{const p=mkP(Object.assign({sur,fam,home:h.id},q));p.apt=i;p.arr=1;if(o.clans)p.clans=[...new Set([...(o.clans),fam])].slice(-6);S.p.push(p);out.push(p);return p};
 const kidAge=pa=>Math.max(0,Math.min(14,(rnd()*Math.max(1,pa-19))|0));
 if(o.single){const a=P({age:19+(rnd()*24|0)});if(rnd()<.2)a.edu=pick(QUALS);ensureBeds();return out}
 if(o.famOnly){const cap=o.cap||4,r2=rnd();if(cap>=4&&r2<.45){const a=P({age:24+(rnd()*14|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*8-4|0),21,45)});a.partner=b.id;b.partner=a.id;const m=Math.min(ageOf(a),ageOf(b));P({kid:true,age:kidAge(m)});P({kid:true,age:kidAge(m)})}
  else if(r2<.85){const a=P({age:22+(rnd()*16|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*8-4|0),20,45)});a.partner=b.id;b.partner=a.id;P({kid:true,age:kidAge(Math.min(ageOf(a),ageOf(b)))})}
  else{const a=P({age:26+(rnd()*14|0)});P({kid:true,age:kidAge(ageOf(a))});P({kid:true,age:kidAge(ageOf(a))})}
  for(const p of out){if(!p.kid&&rnd()<.2)p.edu=pick(QUALS);if(p.kid&&ageOf(p)>=16)p.kid=false}ensureBeds();return out}
 if(r<.52){const a=P({age:22+(rnd()*16|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*8-4|0),20,45)});a.partner=b.id;b.partner=a.id;P({kid:true,age:kidAge(Math.min(ageOf(a),ageOf(b)))})}
 else if(r<.64){const a=P({age:27+(rnd()*13|0)});P({kid:true,age:kidAge(ageOf(a))});P({kid:true,age:kidAge(ageOf(a))})}
 else if(r<.82){const a=P({age:22+(rnd()*14|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*6-3|0),20,42)});a.partner=b.id;b.partner=a.id;const c=P({age:clamp(ageOf(a)+(rnd()*10-5|0),18,40)});c.rel={id:a.id,k:'bruder'};c.wantOwn=1}
 else{const a=P({age:48+(rnd()*14|0)}),b=P({sex:a.sex==='m'?'f':'m',age:clamp(ageOf(a)+(rnd()*6-3|0),45,70)});a.partner=b.id;b.partner=a.id;const c=P({age:clamp(Math.min(ageOf(a),ageOf(b))-(22+rnd()*8|0),18,40)});if(rnd()<.5)c.wantOwn=1}
 for(const p of out){if(!p.kid&&rnd()<.2)p.edu=pick(QUALS);if(p.kid&&ageOf(p)>=16)p.kid=false}
 if(!out.some(p=>!p.kid&&ageOf(p)>=18)){const e=out[0];e.kid=false;e.born=curW()-30*52}ensureBeds();return out}
// Neue Familie mit kleinen Kindern: Hinweis auf Kindergruppen
function kidNote(f){const ks=f.filter(p=>p.kid&&ageFr(p)<10);if(!ks.length)return;const op=(S.kgroups||[]).filter(g=>g.fams.length<3).length;
 news(`Familie ${f[0].sur} hat ${ks.length===1?'ein kleines Kind':'kleine Kinder'} (${ks.map(k=>k.first).join(', ')}). ${op?`In ${op===1?'einer Kindergruppe ist':op+' Kindergruppen sind'} noch Platz.`:'Eine Kindergruppe hilft beim Aufpassen.'} (Leute → Kinder)`)}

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
  news(`${mv.map(q=>q.first).join(' und ')} ${mv.length>1?'ziehen':'zieht'} in ${h.type==='kate'?'eine eigene Kate':'die freie Wohnung im '+DB(h).n}.`);return true}
 for(const e of[...S.wl].filter(e=>!e.pid).sort((a,b)=>wlScore(b)-wlScore(a))){if(i>0&&(h.want||[])[i]==='single')break;const m0=S.p.find(p=>p.fam===e.fam&&!p.kid);if(!m0){S.wl=S.wl.filter(x=>x!==e);continue}
  const oh=byId(m0.home),oi=m0.apt||0;if(!oh||oh===h&&oi===i)continue;const oc=aptCaps(oh)[oi]||0,mv=hhOf(m0);
  if(mv.length+mv.filter(q=>q.preg).length>cap||e.dir==='up'&&cap<=oc||e.dir==='down'&&cap>=oc)continue;
  for(const p of mv){p.home=h.id;p.apt=i}S.wl=S.wl.filter(x=>x!==e);ensureBeds();
  news(`Familie ${m0.sur} zieht in ${e.dir==='up'?'ein größeres':'ein kleineres'} Zuhause (${DB(h).n}).`);press(`Umzug: Familie ${m0.sur}`,`Familie ${m0.sur} hat ${e.dir==='up'?'endlich mehr Platz':'sich verkleinert'}. Die alte Wohnung wird frei.`);return true}
 return false}
function wlAuto(){S.wl=S.wl||[];const W=curW();
 for(const p of S.p){if(p.kid||isTeen(p)||p.partner||ageOf(p)<19||ageOf(p)>50||S.wl.some(e=>e.pid===p.id))continue;const hh=hhOf(p),cpl=hh.some(q=>q!==p&&q.partner&&hh.some(r=>r.id===q.partner));if(!cpl)continue;
  if(!p.wantOwn&&!(p.native&&ageOf(p)<36&&rnd()<.03))continue;S.wl.push({pid:p.id,fam:p.fam,dir:'own',since:W});p.wantOwn=1;news(`${pName(p)} möchte ein eigenes Zuhause und steht jetzt auf der Warteliste (Kate oder Wohnung für Alleinstehende).`)}
 S.wl=S.wl.filter(e=>!e.pid||S.p.some(q=>q.id===e.pid&&!q.kid&&hhOf(q).some(r=>r!==q&&r.partner&&r.id!==q.partner)));for(const h of S.b){if(DB(h).kind!=='house'||!built(h))continue;aptCaps(h).forEach((cap,i)=>{const m=aptMem(h,i),ad=m.filter(p=>!p.kid);if(!ad.length)return;const fam=ad[0].fam;if(S.wl.some(e=>e.fam===fam&&!e.pid))return;
  if(m.length>=cap&&m.some(p=>p.kid))S.wl.push({fam,dir:'up',since:W});else if(cap>=5&&m.length<=Math.floor(cap/3)&&ad.every(p=>ageOf(p)>=55))S.wl.push({fam,dir:'down',since:W})})}}
const wlBumpCost=()=>Math.round(60*priceI());

// Aufträge für leere Wohnungen: Single oder Familie suchen. Nach ein paar Wochen kommt jemand, manchmal nur mit Umzugshilfe.
const ordSize=(h,i,k)=>k==='single'?1:Math.min(4,aptCaps(h)[i]||3);
const avgSatV=()=>S.p.length?S.p.reduce((s,p)=>s+(p.sat||0),0)/S.p.length:60;
const ordMul=()=>clamp(1.6-.012*avgSatV(),.6,1.5);
const QUICKN=3;
// Die ersten selbst gebauten Häuser: 1. sofort, 2. binnen 3 Tagen, 3. binnen einer Woche; danach normal
const QUICKD=[0,3,7];
function orderStart(h,i,k){h.ord=h.ord||{};const q=S.quick||0;if(q<QUICKN&&pop()+pregCount()+ordSize(h,i,k)<=vMax()){S.quick=q+1;if(!QUICKD[q]){orderArrive(h,i,k);return}
  const g=gNow(),d=QUICKD[q]*24*(.3+.7*rnd())*Math.min(1,ordMul());h.ord[i]={k,at:g+d,until:Math.floor((g+d)/168),q:1};news(`Für ${DB(h).n} wird ${k==='single'?'eine alleinstehende Person':'eine Familie'} gesucht. Die Anzeige hängt im Kreisblatt.`);return}
 const g=gNow(),d=(i>0?(14+rnd()*42):(1+rnd()*13))*24*ordMul();h.ord[i]={k,at:g+d,until:Math.floor((g+d)/168)};news(`Für ${DB(h).n}${aptCaps(h).length>1?(i?' (oben)':' (unten)'):''} wird ${k==='single'?'eine alleinstehende Person':'eine Familie'} gesucht. Die Anzeige hängt im Kreisblatt.`)}
function orderTick(W){const GG=S.simGh!=null?S.simGh:gNow();for(const h of S.b){if(!h.ord)continue;for(const k of Object.keys(h.ord)){const i=+k,o=h.ord[k];if(aptMem(h,i).length||!built(h)||h.dec){delete h.ord[k];continue}
  if(o.offer){if(W>=o.offer.until){delete h.ord[k];news(`Das Umzugsangebot für ${DB(h).n} ist verfallen.`)}continue}
  if(o.at!=null?GG<o.at:W<o.until)continue;if(pop()+pregCount()+ordSize(h,i,o.k)>vMax()){o.at=GG+7*24;o.until=W+1;continue}const r=o.q?0:rnd();
  if(r<.6){delete h.ord[k];orderArrive(h,i,o.k)}
  else if(r<.9){o.offer={price:Math.round((o.k==='single'?25+rnd()*35:50+rnd()*90)*priceI()),until:W+4};news(`${o.k==='single'?'Jemand':'Eine Familie'} würde in ${DB(h).n} ziehen, wenn das Dorf beim Umzug hilft (${o.offer.price} Punkte).`);toast('Ein Umzugsangebot wartet (Leute → Gemeinde → Leerstand).')}
  else{o.at=GG+(7+rnd()*14)*24;o.until=Math.floor(o.at/168);news(`Für ${DB(h).n} hat sich noch niemand gemeldet. Die Anzeige läuft weiter.`)}}}}
function orderArrive(h,i,k){const src=aptCaps(h).length>1?aptMem(h,1-i).filter(p=>!p.kid)[0]:null,sg=k==='single',relv=src&&rnd()<.5;const f=family3(h,i,{clans:relv?src.clans:null,single:sg,famOnly:!sg,cap:aptCaps(h)[i]});
 if(relv){const kk=pick(['cousin','cousin','neffe','onkel']);f.filter(p=>!p.kid)[0].rel={id:src.id,k:kk};news(`${f[0].first} ${f[0].sur} ist mit ${pName(src)} verwandt.`)}
 else if(src){const ad=aptMem(h,1-i).filter(p=>!p.kid);for(const a of f.filter(p=>!p.kid))for(const b of ad){if(!a.friends.includes(b.id))a.friends.push(b.id);if(!b.friends.includes(a.id))b.friends.push(a.id)}news(`${f[0].first} ${f[0].sur} ist mit Familie ${src.sur} befreundet.`)}
 if(sg){news(`${pName(f[0])} zieht ins ${DB(h).n}.`);toast(`Neu im Dorf: ${pName(f[0])}`)}else{news(`Neue Nachbarn: Familie ${f[0].sur} zieht ins ${DB(h).n} (${f.length} Personen).`);toast(`Neue Nachbarn: Familie ${f[0].sur}`);kidNote(f)}}
// alte Spielstände: Briefe/Angebote der 2. Wohnung übernehmen
function ordFix(){if(S.quick==null)S.quick=Math.min(QUICKN,Math.max(0,S.b.filter(b=>DB(b).kind==='house'&&dwellers(b).length).length-1));for(const h of S.b){if(h.rec){h.ord=h.ord||{};h.ord[h.rec.i]={k:(h.want||[])[h.rec.i]==='single'?'single':'fam',until:h.rec.until};h.rec=null}
 if(h.offer){h.ord=h.ord||{};h.ord[h.offer.i]={k:(h.want||[])[h.offer.i]==='single'?'single':'fam',until:0,offer:{price:h.offer.price,until:h.offer.until}};h.offer=null}}}

// WG: Befreundete Alleinstehende ziehen manchmal zusammen und wieder auseinander, wenn jemand einen Partner hat
function wgWeek(){const W=curW();
 for(const p of S.p){if(!p.wg)continue;const m=S.p.find(q=>q.id===p.wg);if(!m||m.home!==p.home||(m.apt||0)!==(p.apt||0)){p.wg=null;continue}
  if(p.partner===m.id){p.wg=null;m.wg=null;news(`Aus der WG ist mehr geworden: ${p.first} und ${m.first} sind jetzt ein Paar.`);continue}
  const pt=p.partner&&S.p.find(q=>q.id===p.partner);if(pt&&pt.home===p.home&&(pt.apt||0)===(p.apt||0)&&!m.partner){m.wg=null;p.wg=null;m.wantOwn=1;S.wl=S.wl||[];if(!S.wl.some(e=>e.pid===m.id))S.wl.push({pid:m.id,fam:m.fam,dir:'own',since:W});news(`Die WG löst sich auf: ${p.first} lebt jetzt mit ${pt.first} zusammen, ${m.first} sucht ein eigenes Zuhause.`)}}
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
  const kids=S.p.filter(q=>q.fam===m.fam&&q.kid).length;if(rnd()<(m.wish?.25:.03/(1+kids*.6))){m.preg={due:W+40,since:W};m.wish=false;news(`${m.first} und ${f.first} erwarten ein Kind.`);press('Freudige Nachricht',`${pName(m)} und ${pName(f)} erwarten Nachwuchs.`);if(roomFull())return}}}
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
 const h=byId(p.home);if(h)s+={kate:0,bauernhaus:4,fachwerk:7,gutshaus:12}[h.type]||0;return Math.round(Math.min(100,s))}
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
