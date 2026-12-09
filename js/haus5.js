const GCARD=GIFTS.findIndex(G=>G[0]==='Brief mit Glückwünschen');
const gCat=p=>p.kid?'k':isTeen(p)?'t':ageOf(p)>=60?'o':'a';
const giftLike=(r,gi)=>{const G=GIFTS[gi],fit=G[3].includes(gCat(r)),t=hsh(r.id*97+gi,7);return clamp((fit?2:0)+(t>.66?1:t<.3?-1:0),0,3)};
const LIKEDE=['konnte damit wenig anfangen','hat sich höflich bedankt','hat sich sehr gefreut','war ganz begeistert'],LIKEEN=['did not care much for it','said a polite thank you','was very pleased','was absolutely delighted'];
let FOKREL=[];
function fokLog(s,pid){const F=fokS();F.log.unshift({g:fokGh(),s,pid,o:FOKREL.filter(x=>x&&x!==pid)});if(F.log.length>60)F.log.length=60;news('★ '+s)}
function fokAdd(d){const F=fokS();if(F.q.length>=FOKMAX)return false;d.id=F.nid++;d.g0=fokGh();if(!d.dl)d.dl=d.g0+FOKAUTO;F.q.push(d);if(gNow()-fokGh()<3)toast(fokEN()?`Focus: ${fokP(d.pid).first} has a question (People → Focus).`:`Fokus: ${fokP(d.pid).first} hat eine Frage (Leute → Fokus).`);return true}
const daysTo=(r,D)=>{const doy=doyOf(D*24+1);return(bdOf(r)-doy+364)%364};
// Besorgung anlegen: act wird ausgeführt, wenn die Person im Laden war
function fokErr(p,b,kind,act){const F=fokS(),g=fokGh(),e={pid:p.id,b:b.id,kind,act,g0:g};const sl=fokSlot(p,b,Math.floor(g/24),g%24);if(sl){e.day=sl.day;e.s=sl.s}F.err.push(e);return e}
{const o=errPlan;errPlan=function(day){const P=o(day);try{if(S.fok&&S.fok.err.length)for(const e of S.fok.err){if(e.day!==day)continue;const b=byId(e.b);if(b&&b.ent)P.map.set(e.pid,{b,kind:e.kind,s:e.s,e:e.s+.35})}}catch(er){}return P}}
const fokErrTxt=e=>{const b=byId(e.b),EN=fokEN();if(!b)return'';const d=e.day,D=fokDay();return EN?`goes to the ${tr(DB(b).n)} ${d==null?'as soon as it opens':d===D?'today':d===D+1?'tomorrow':'on '+FWD(d%7)}`:`geht ${d==null?zuB(b)+', sobald offen ist':(d===D?'heute':d===D+1?'morgen':'am '+FWD(d%7))+' '+zuB(b)}`};
// ---- Ausflüge: echte Orte ----
function fokForest(p){const h=byId(p.home);if(!h||!h.ent)return null;const hx=h.ent[0],hy=h.ent[1];let f=null,fd=1e9;
 for(let y=Math.max(0,hy-22);y<Math.min(N,hy+23);y++)for(let x=Math.max(0,hx-22);x<Math.min(N,hx+23);x++){const i=ix(x,y);if(TREE[i]||!passable(x,y))continue;let tr2=0;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)if(inMap(x+a,y+c)&&TREE[ix(x+a,y+c)]&&TREE[ix(x+a,y+c)]!==4)tr2++;if(tr2<5)continue;const d=Math.hypot(x-hx,y-hy);if(d>=6&&d<fd){fd=d;f=[x,y]}}
 if(!f)return null;let t=null,td=1e9;for(let y=f[1]-6;y<=f[1]+6;y++)for(let x=f[0]-6;x<=f[0]+6;x++){if(!inMap(x,y)||!ROAD[ix(x,y)]||!ROOTM||!ROOTM[ix(x,y)])continue;const d=Math.hypot(x-f[0],y-f[1]);if(d<td){td=d;t=[x,y]}}if(!t)return null;
 // 5.91: richtig durch den Wald: vom Waldrand aus ein Stück hinein, immer dorthin, wo der Wald dichter wird (zwischen den Bäumen hindurch)
 const dens=(x,y)=>{let n=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if(inMap(x+a,y+c)&&TREE[ix(x+a,y+c)]&&TREE[ix(x+a,y+c)]!==4)n++;return n};
 const steps=14+Math.floor(rnd()*24),roam=[[f[0]+.5,f[1]+.5]],seen=new Set([ix(f[0],f[1])]);let cx=f[0],cy=f[1];for(let k=0;k<steps;k++){let best=null,bv=-1;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const x=cx+a,y=cy+c;if(!inMap(x,y)||seen.has(ix(x,y))||!passable(x,y)||TREE[ix(x,y)]===4)continue;const v=Math.min(dens(x,y),6)+rnd()*2.2;if(v>bv){bv=v;best=[x,y]}}if(!best)break;seen.add(ix(best[0],best[1]));cx=best[0];cy=best[1];
  const tt=TREE[ix(cx,cy)];roam.push([cx+.5+(tt?(hsh(cx,cy)<.5?-.32:.32):0),cy+.5+(tt?.3:0)])}
 return{tile:t,roam:[...roam,...roam.slice(1,-1).reverse()],wald:1,seq:1}}
const TRIPS=[['wald','Waldspaziergang','Walk in the woods',0,null,'any'],['gasthaus','Zusammen im Gasthaus essen','Eat together at the inn',6,'gasthaus','any'],['hafenschenke','Fischbrötchen in der Hafenschenke','Fish rolls at the harbour tavern',5,'hafenschenke','any'],
 ['biergarten','Nachmittag im Biergarten','Afternoon in the beer garden',4,'biergarten','warm'],['bootsverleih','Bootsfahrt auf dem Fluss','Boat trip on the river',4,'bootsverleih','warm'],['rodelhang','Rodeln am Rodelhang','Sledging on the hill',0,'rodelhang','winter'],
 ['eislauf','Schlittschuhlaufen am Eisweiher','Skating on the pond',0,'eislauf','winter'],['spielplatz','Zum Spielplatz','To the playground',0,'spielplatz','kids'],['dorfplatz','Bummel über den Dorfplatz','Stroll across the village square',0,'dorfplatz','any'],['kirche','Sonntagsmesse und Spaziergang','Sunday mass and a walk',0,'kirche','any']];
function fokTripOpts(p){const kids=fokHH(p).some(q=>q.kid),out=[];for(const T of TRIPS){if(T[5]==='warm'&&(SEA===0||SEA===3)||T[5]==='winter'&&SEA!==0||T[5]==='kids'&&!kids)continue;if(T[0]==='wald'){if(fokForest(p))out.push({k:'trip:wald'});continue}const b=fokShop(T[4],p);if(b)out.push({k:'trip:'+T[0]})}
 const pk=out.sort((a,b)=>hsh(p.id+a.k.length,fokDay())-hsh(p.id+b.k.length,fokDay())).slice(0,3);return[...pk,{k:'daheim'}]}
// Ausflug am nächsten Samstag oder Sonntag am Nachmittag
// mode: true = Abend am nächsten Tag, false = Wochenende nachmittags, 'free' = nächster Tag: abends nach der Arbeit oder nachmittags, wenn alle frei haben
// 5.92: Haben alle gerade frei (nicht bei der Arbeit, im Kindergarten, in der Schule, nicht schlafend) und reicht die Zeit, geht es sofort los
const FREEK=/^(h\d|m\d|y\d|st\d|play|pl\d|v\d|wk|x$|sh|sw|hc|kl|fo\d|fw\d|ou)/;
function fokFreeNow(pids,g,len){const h=g%24;if(h<8||h+len>21.2)return false;for(const id of pids){const q=fokP(id);if(!q||q.sick)return false;for(let t=0;t<=len;t+=.5){let r=null;try{r=targetOf(q,g+t)}catch(e){return false}const k=r&&typeof r.key==='string'?r.key:'';if(!FREEK.test(k))return false}}return true}
const whenO=O=>{const EN=fokEN(),g=fokGh(),D=Math.floor(g/24),h=g%24,part=O.s>=17.5?(EN?'evening':'Abend'):O.s<12?(EN?'morning':'Vormittag'):(EN?'afternoon':'Nachmittag');if(O.day===D&&h>=O.s&&h<O.e)return EN?'right now':'gerade jetzt';if(O.day===D)return EN?`this ${part}`:`heute ${part}`;if(O.day===D+1)return EN?`tomorrow ${part}`:`morgen ${part}`;return EN?`${FWD(O.day%7)} ${part}`:`${FWD(O.day%7)}${part.toLowerCase()}`};
const fokWhen=()=>{const F=fokS(),O=F.out[F.out.length-1],EN=fokEN();if(!O)return'';const g=fokGh(),D=Math.floor(g/24),pm=O.s>=17,am=O.s<12;if(am&&O.day!==D||am&&O.s-g%24>=.6){const dn=O.day===D?(EN?'this':'heute'):O.day===D+1?(EN?'tomorrow':'morgen'):FWD(O.day%7);return EN?`${dn} morning`:O.day>D+1?`${dn}vormittag`:`${dn} Vormittag`}if(O.day===D&&O.s-g%24<.6)return EN?'right now':'jetzt gleich';if(O.day===D)return EN?(pm?'this evening':'this afternoon'):(pm?'heute Abend':'heute Nachmittag');if(O.day===D+1)return EN?(pm?'tomorrow evening':'tomorrow afternoon'):(pm?'morgen Abend':'morgen Nachmittag');return EN?`${FWD(O.day%7)} ${pm?'evening':'afternoon'}`:`${FWD(O.day%7)}${pm?'abend':'nachmittag'}`};
function fokOuting(pids,loc,act,mode){const F=fokS(),D=fokDay();let d=D+1,s,e;const g=fokGh(),h=g%24,len=loc&&loc.wald?2.6+hsh(D,pids[0])*1.4:2.2;
 if((mode!==true||h>=17)&&(mode!==false||D%7>=5)&&fokFreeNow(pids,g,Math.min(len,2.2))){F.out.push({pids,loc,act,day:D,s:h+.04,e:Math.min(21.2,h+.04+len)});return D}if(mode==='kid'){s=16.6;e=18.4}else if(mode==='free'){const wk=pids.some(id=>{const q=fokP(id);return q&&jobDay(q,d%7)&&!q.retired});[s,e]=wk?[17.9,19.9]:[14.2,16.6]}else if(mode){s=18.4;e=20.6}else{while(d%7<5)d++;s=14;e=16.6}F.out.push({pids,loc,act,day:d,s,e});return d}
{const o=targetOf;targetOf=function(p,g){try{if(S.fok&&S.fok.out.length){const day=Math.floor(g/24),h=g%24;for(const O of S.fok.out){if(O.day!==day||h<O.s||h>=O.e||!O.pids.includes(p.id)||p.sick)continue;const L=O.loc;
   if(L.b){const b=byId(L.b);if(b&&b.ent){if(L.hide)return{key:'fo'+b.id,tile:b.ent,hide:true};const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'fo'+b.id,tile:b.ent,anim:'chat',roam:[[c[0]-1,c[1]+1.4],[c[0]+1.2,c[1]+1.1],[c[0]+.2,c[1]+1.8],[c[0]+1.6,c[1]-.2]]}}}
   else if(L.home){const hb=byId(L.home);if(hb&&hb.ent)return p.home===hb.id?{key:'h'+hb.id,tile:hb.ent,hide:true}:{key:'v'+hb.id,tile:hb.ent,hide:true,host:L.host||[]}}
   else if(L.tile)return{key:'fw'+L.tile[0]+'_'+L.tile[1],tile:L.tile,anim:'chat',roam:L.roam,seq:!!L.seq,stroll:!!L.seq}}}}catch(e){}return o(p,g)}}
// ---- Fragen erzeugen ----
function fokGen(){const F=fokS(),D=fokDay(),EN=fokEN();
 for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid)continue;if(F.q.length>=FOKMAX)return;
  for(const r of[...fokFam(p),...p.friends.map(fokP).filter(Boolean)]){const dt=daysTo(r,D);if(dt<3||dt>9)continue;const bd=D+dt;if(F.q.some(d=>d.t==='gift'&&d.pid===p.id&&d.rid===r.id)||F.gifts.some(g=>g.pid===p.id&&g.rid===r.id&&g.day===bd))continue;
   const av=GIFTS.map((g,i)=>i).filter(i=>!GIFTS[i][1]||fokShop(GIFTS[i][1],p)),sh=av.slice().sort((a,b)=>hsh(a*13+D,r.id)-hsh(b*13+D,r.id)),pick5=[];for(const i of sh){if(pick5.length>=5)break;if(GIFTS[i][1]||pick5.filter(k=>!GIFTS[k][1]).length<1)pick5.push(i)}
   if(fokAdd({t:'gift',pid:p.id,rid:r.id,bd,opts:pick5.map(i=>({gi:i})),dl:(bd-1)*24+12}))continue}
  const sk=fokFam(p).find(q=>q.sick&&q.sick.until-fokGh()>24&&!F.q.some(d=>d.t==='sick'&&d.rid===q.id)&&!(q.fokMed>=D-3));
  if(sk&&!p.sick){fokAdd({t:'sick',pid:p.id,rid:sk.id,opts:[{k:'apo'},{k:'arzt'},{k:'tee'}]});continue}
  if((x.next||0)>D||!fokRoll())continue;x.next=D+2;
  const ty=[];if(p.friends.length<frCap(p))ty.push('friend');const sg=!p.partner&&ageOf(p)>=18&&ageOf(p)<60?p.friends.map(fokP).filter(q=>q&&!q.kid&&!q.partner&&ageOf(q)>=18&&!kin(p,q)&&agesOK(p,q)):[];if(sg.length)ty.push('love','love');
  if(p.sat<62)ty.push('treat');ty.push('help');if(fokHH(p).length>1&&!F.q.some(d=>d.t==='trip'&&d.pid===p.id)&&!F.out.some(O=>O.pids.includes(p.id)))ty.push('trip','trip');
  const t=ty[(rnd()*ty.length)|0];
  if(t==='friend'){const ok=S.p.filter(q=>q!==p&&!q.kid&&q.fam!==p.fam&&!p.friends.includes(q.id)&&q.friends.length<frCap(q)&&Math.abs(ageOf(q)-ageOf(p))<=15);if(!ok.length)continue;const q=ok.find(q=>q.job&&q.job===p.job)||ok[(rnd()*ok.length)|0];
   fokAdd({t,pid:p.id,rid:q.id,where:q.job&&q.job===p.job?(EN?'at work':'bei der Arbeit'):pick(EN?['at the well','after church','at the market','on the way home']:['am Brunnen','nach der Kirche','auf dem Markt','auf dem Heimweg']),opts:[{k:'kaffee'},{k:'spazier'},{k:'nein'}]})}
  else if(t==='love'){const q=sg[(rnd()*sg.length)|0];fokAdd({t,pid:p.id,rid:q.id,opts:[{k:'tanz'},{k:'blumen'},{k:'abend'},{k:'warten'}]})}
  else if(t==='treat')fokAdd({t,pid:p.id,opts:[{k:'kuchen'},{k:'kram'},{k:'gast'},{k:'ruhe'}]});
  else if(t==='help'){const hm=byId(p.home);if(!hm)continue;const nb=S.b.filter(b=>DB(b).kind==='house'&&built(b)&&b.id!==p.home).sort((a,b)=>Math.hypot(a.x-hm.x,a.y-hm.y)-Math.hypot(b.x-hm.x,b.y-hm.y)).slice(0,3).flatMap(b=>S.p.filter(q=>q.home===b.id&&!q.kid));if(!nb.length)continue;const q=nb.find(q=>ageOf(q)>=60||q.sick)||nb[0];
   fokAdd({t,pid:p.id,rid:q.id,opts:[{k:'holz'},{k:'kuchenbring'},{k:'keine'}]})}
  else if(t==='trip'){const o=fokTripOpts(p);if(o.length>1)fokAdd({t,pid:p.id,opts:o})}}}
// ---- Möglichkeiten: Text DE, Text EN, Preis, Ort ('shop:typ' = Besorgung, 'out:typ' = Ausflug abends) ----
const FOKO={kaffee:['Zum Kaffee einladen','Invite for coffee',3,null],spazier:['Beim Spaziergang ansprechen','Chat on a walk',0,null],nein:['Lieber nicht','Better not',0,null],
 tanz:['Zum Tanzen einladen','Ask to a dance',3,'out:tanzsaal|gasthaus'],blumen:['Blumen beim Krämer holen und schenken','Buy flowers at the shop and give them',4,'shop:kraemer'],abend:['Abendspaziergang vorschlagen','Suggest an evening walk',0,null],warten:['Noch abwarten','Wait a little',0,null],
 kuchen:['Kuchen beim Bäcker holen','Get cake at the bakery',3,'shop:baecker'],kram:['Etwas Schönes beim Krämer kaufen','Buy something nice at the shop',4,'shop:kraemer'],gast:['Abend im Gasthaus','Evening at the inn',4,'out:gasthaus|hafenschenke'],ruhe:['Früh schlafen gehen','Go to bed early',0,null],
 apo:['Arznei aus der Apotheke holen','Fetch medicine from the pharmacy',4,'shop:apotheke'],arzt:['In der Arztpraxis fragen','Ask at the doctor’s',5,'shop:arzt'],tee:['Tee und Bettruhe','Tea and bed rest',0,null],
 holz:['Beim Holzhacken helfen','Help chop wood',0,null],kuchenbring:['Kuchen beim Bäcker holen und vorbeibringen','Get a cake at the bakery and bring it over',3,'shop:baecker'],keine:['Keine Zeit','No time',0,null],daheim:['Zu Hause bleiben','Stay at home',0,null]};
const FOKDEF={friend:'nein',love:'warten',treat:'ruhe',sick:'tee',help:'keine',trip:'daheim'};
function fokOptInfo(k,p){if(k.startsWith('trip:')){const T=TRIPS.find(T=>T[0]===k.slice(5));if(!T)return null;const b=T[4]?fokShop(T[4],p):null;return{de:T[1],en:T[2],c:T[3]?fokCost(T[3]):0,trip:T,b,ok:T[0]==='wald'?!!fokForest(p):!!b}}
 const F=FOKO[k];if(!F)return null;let b=null,ok=true,mode=null;if(F[3]){const[m,ts]=F[3].split(':');mode=m;b=null;for(const t of ts.split('|')){b=fokShop(t,p);if(b)break}ok=!!b}return{de:F[0],en:F[1],c:F[2]?fokCost(F[2]):0,b,ok,mode}}
function fokQText(d){const p=fokP(d.pid),r=d.rid?fokP(d.rid):null,EN=fokEN();if(!p||d.rid&&!r)return'';const pr=x=>EN?(x.sex==='f'?'her':'him'):(x.sex==='f'?'ihr':'ihm');
 switch(d.t){case'gift':{const dt=d.bd-fokDay(),rel=p.friends.includes(r.id)&&!fokFam(p).includes(r)?(EN?'friend':(r.sex==='f'?'Freundin':'Freund')):'';return EN?`${r.first}${rel?' ('+p.first+"'s "+rel+')':''} turns ${ageOf(r)+1} in ${dt} ${dt===1?'day':'days'}. What does ${p.first} give?`:`${r.first}${rel?' ('+(p.sex==='f'?'ihre':'seine')+' '+rel+')':''} wird in ${dt} ${dt===1?'Tag':'Tagen'} ${ageOf(r)+1}. Was schenkt ${p.first}?`}
  case'sick':return EN?`${r.first} is ill. How does ${p.first} help?`:`${r.first} ist krank. Wie hilft ${p.first}?`;
  case'friend':return EN?`${p.first} got on well with ${pName(r)} ${d.where}. Try to become friends?`:`${p.first} hat sich ${d.where} gut mit ${pName(r)} unterhalten. Freundschaft versuchen?`;
  case'love':return EN?`${p.first} has grown very fond of ${r.first}. Should ${p.sex==='f'?'she':'he'} tell ${pr(r)}?`:`${p.first} mag ${r.first} sehr. Soll ${p.sex==='f'?'sie':'er'} es ${pr(r)} sagen?`;
  case'treat':return EN?`${p.first} had a tiring week. Something nice?`:`${p.first} hatte eine anstrengende Woche. Etwas Gutes tun?`;
  case'help':return EN?`Neighbour ${pName(r)} could use a hand. Help out?`:`${r.sex==='f'?'Nachbarin':'Nachbar'} ${pName(r)} könnte Hilfe gebrauchen. Helfen?`;
  case'trip':return EN?`The weekend is coming. Where does ${p.first} go with the family?`:`Das Wochenende kommt. Wohin geht ${p.first} mit der Familie?`}return''}
function fokOptHtml(d,i){const o=d.opts[i],EN=fokEN(),V=!!window.VISIT,p=fokP(d.pid);
 if(d.t==='gift'){const G=GIFTS[o.gi],sh=G[1]?fokShop(G[1],p):null,c=fokCost(G[2]);const r=fokP(d.rid),kn=r&&r.gLike&&r.gLike[o.gi]!=null?r.gLike[o.gi]:null;
  return`<button class="btn light" data-fokc="${d.id}:${i}"${V||G[1]&&(S.pts<c||!sh)?' disabled':''}><b>${esc(tr(G[0]))}</b><br><small>${G[1]?(sh?(EN?`from the ${tr(DB(sh).n)}`:ausB(sh))+' · '+c+(EN?' pts':' Pkt.'):(EN?'no shop for this':'kein Laden dafür')):(EN?'home-made':'selbst gemacht')}${kn!=null?' · '+(EN?'last time: ':'letztes Mal: ')+(EN?LIKEEN:LIKEDE)[kn].split(' ').slice(-2).join(' '):''}</small></button>`}
 const I=fokOptInfo(o.k,p);if(!I)return'';return`<button class="btn light" data-fokc="${d.id}:${i}"${V||!I.ok||I.c&&S.pts<I.c?' disabled':''}><b>${EN?I.en:I.de}</b>${!I.ok||I.c||I.b?`<br><small>${!I.ok?(EN?'not in the village yet':'gibt es im Dorf noch nicht'):[I.b?(EN?tr(DB(I.b).n):DB(I.b).n):'',I.c?I.c+(EN?' points':' Punkte'):''].filter(Boolean).join(' · ')}</small>`:''}</button>`}
// ---- Wirkungen ----
const fokUp=(x,v)=>{x.sat=clamp(x.sat+v,0,100)};
function fokRun(a){const p=fokP(a.pid),r=a.rid?fokP(a.rid):null,EN=fokEN(),sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'';if(!p||a.rid&&!r)return;const k=a.k;
 if(a.t==='giftbuy'){const G=fokS().gifts.find(x=>x.id===a.gid);if(G){G.bought=1;fokLog(EN?`${p.first} bought ${tr(GIFTS[G.gi][0])} for ${r.first}.`:`${p.first} hat für ${r.first} gekauft: ${GIFTS[G.gi][0]}.`,p.id)}return}
 if(a.t==='friend'){if(k==='nein'){fokLog((EN?`${p.first} leaves it be with ${r.first}.`:`${p.first} lässt es mit ${r.first} bleiben.`)+sfx,p.id);return}
  const ch=(k==='kaffee'?.75:.5)*(r.sat>=50?1:.8);if(rnd()<ch&&befriend(p,r)){fokUp(p,4);fokUp(r,3);fokLog(EN?`${p.first} and ${r.first} are friends now.`:`${p.first} und ${r.first} sind jetzt befreundet.`,p.id)}else{fokUp(p,-2);fokLog(EN?`${r.first} was friendly but had little time. Maybe another day.`:`${r.first} war nett, hatte aber wenig Zeit. Vielleicht ein andermal.`,p.id)}return}
 if(a.t==='love'){if(k==='warten'){fokLog((EN?`${p.first} waits a little longer.`:`${p.first} wartet noch ab.`)+sfx,p.id);return}
  if(r.partner||p.partner){fokLog(EN?`Too late: ${r.first} is already spoken for.`:`Zu spät: ${r.first} ist schon vergeben.`,p.id);return}
  const ch=k==='tanz'?.65:k==='blumen'?.6:.45;if(rnd()<ch){p.partner=r.id;r.partner=p.id;fokUp(p,8);fokUp(r,8);fokLog(EN?`${p.first} and ${r.first} are a couple now!`:`${p.first} und ${r.first} sind jetzt ein Paar!`,p.id);try{coupleMove(p,r)}catch(e){}}
  else{fokUp(p,-6);fokLog(EN?`${r.first} likes ${p.first}, but only as a friend.`:`${r.first} mag ${p.first}, aber nur als ${p.sex==='f'?'Freundin':'Freund'}.`,p.id)}return}
 if(a.t==='treat'){const v={kuchen:8,kram:7,gast:9,ruhe:3}[k];fokUp(p,v);fokLog((EN?`${p.first} feels better (+${v} satisfaction).`:`${p.first} geht es besser (+${v} Zufriedenheit).`)+sfx,p.id);return}
 if(a.t==='sick'){if(!r.sick){fokLog(EN?`${r.first} was already well again.`:`${r.first} war schon wieder gesund.`,p.id);return}const f={apo:.4,arzt:.5,tee:.1}[k],rest=r.sick.until-fokGh();r.sick.until-=Math.max(0,rest*f);r.fokMed=fokDay();fokUp(r,k==='tee'?1:3);fokUp(p,1);
  fokLog((EN?`${r.first} recovers faster thanks to ${p.first}.`:`${r.first} wird dank ${p.first} schneller gesund.`)+sfx,p.id);return}
 if(a.t==='help'){if(k==='keine'){fokLog((EN?`${p.first} had no time for ${r.first}.`:`${p.first} hatte keine Zeit für ${r.first}.`)+sfx,p.id);return}fokUp(r,k==='holz'?4:6);fokUp(p,1);const fr=rnd()<(k==='holz'?.5:.75)&&befriend(p,r);
  fokLog(EN?`${r.first} was glad of the help.${fr?` ${p.first} and ${r.first} are friends now.`:''}`:`${r.first} hat sich über die Hilfe gefreut.${fr?` ${p.first} und ${r.first} sind jetzt befreundet.`:''}`,p.id);return}
 if(a.t==='trip'){if(k==='daheim'){fokLog((EN?`${p.first} stays at home with the family.`:`${p.first} bleibt mit der Familie zu Hause.`)+sfx,p.id);return}const T=TRIPS.find(T=>'trip:'+T[0]===k);const fam=fokHH(p).filter(q=>!q.sick),v=T&&T[3]?6:4;for(const q of fam)fokUp(q,v);
  fokLog(EN?`${T?T[2]:'Outing'}: ${p.first}'s family had a lovely time (+${v}).`:`${T?T[1]:'Ausflug'}: ${gen(p.first)} Familie hatte einen schönen Tag (+${v}).`,p.id);return}}
