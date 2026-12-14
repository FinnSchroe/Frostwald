// Umstellung: Wände, Teppich usw. in Gewerben gehen mit vollem Preis zurück; die festen Plätze aus 5.89 werden zu freien Positionen
{const o=fixState;fixState=function(){const r=o.apply(this,arguments);try{let back=0;for(const b of S.b){if(DB(b).kind!=='work')continue;
  if(b.items)for(const[sl]of WSLOTS){const id=b.items[sl];if(id&&ITEM[id])back+=itemPrice(ITEM[id]);delete b.items[sl]}
  if(b.wi){b.wf=b.wf||{};for(const[sl,id]of Object.entries(b.wi)){const x=gItem(id);if(!x)continue;const sp=gSpot(b,sl);b.wf[id]=sl==='WR'?[sp[0],0]:sl==='WL'?[0,sp[0]]:[sp[0],sp[1]]}delete b.wi}}
  if(back>0){S.pts+=back;news(LANG==='en'?`Workshops now only have furnishing made for them. Walls, rugs and the like were removed and refunded in full: +${back} points.`:`Gewerbe haben jetzt nur noch eigene, passende Einrichtung. Wände, Teppiche und Ähnliches wurden entfernt und voll erstattet: +${back} Punkte.`)}}catch(e){console.error(e)}return r}}

// ===== Fokusbewohner (5.89, überarbeitet 5.90) =====
// Freiwillig: Ein paar Leute in den Fokus nehmen und für sie kleine Entscheidungen treffen.
// Plätze: 1 (bis 10 Einwohner), 2 (ab 10), 3 (ab 20), 4 (ab 30), 5 (ab 100). Ein Platz lässt sich nur einmal pro Vierteljahr (13 Spielwochen) neu besetzen.
// Höchstens 5 offene Fragen. Offen bleibt eine Frage 4 Spielwochen (etwa 2 echte Tage), Geschenke bis zum Tag vor dem Geburtstag.
// Besorgungen: Die Person geht zum nächstgelegenen passenden Laden, sobald er offen hat (S.fok.err). Ausflüge gehen an echte Orte (S.fok.out).
// Achtung: S.simGh ist immer gesetzt (die bis dahin simulierte Spielzeit), nicht null.
const FWD=d=>(LANG==='en'?['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']:['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'])[d];
const gen=n=>/[sxzß]$/.test(n)?n+'’':n+'s',femB=b=>/(ei|e|praxis|zeitung|station)$/.test(DB(b).n),zuB=b=>(femB(b)?'zur ':'zum ')+DB(b).n,ausB=b=>(femB(b)?'aus der ':'aus dem ')+DB(b).n;
function fokRoll(){const F=fokS(),D=fokDay(),n=Math.max(1,F.sl.length);if(F.evD!==D){F.evD=D;F.evN=0}if(F.evN>=1)return false;if(rnd()<.55/n){F.evN++;return true}return false}
const FOKQ=13,FOKMAX=5,FOKAUTO=28*24;
// 6.00 (Finn): einer von Anfang an, der zweite ab 25, der dritte ab 50 Einwohnern; mehr gibt es nicht
const fokSlots=()=>{const n=pop();return n>=50?3:n>=25?2:1};
const fokS=()=>{S.fok=S.fok||{sl:[],q:[],log:[],err:[],gifts:[],out:[],nid:1};const F=S.fok;F.out=F.out||[];F.sl=F.sl.filter(x=>S.p.some(p=>p.id===x.pid));return F};
const isFok=p=>!!(S.fok&&S.fok.sl.some(x=>x.pid===p.id));
const fokGh=()=>S.simGh!=null?S.simGh:gNow();
const fokDay=()=>Math.floor(fokGh()/24);
const fokP=id=>S.p.find(q=>q.id===id);
const fokEN=()=>LANG==='en';
const fokFam=p=>S.p.filter(q=>q!==p&&(q.fam===p.fam||q.home===p.home&&(q.apt||0)===(p.apt||0)));
const fokHH=p=>S.p.filter(q=>q.home===p.home&&(q.apt||0)===(p.apt||0));
const fokCost=v=>Math.max(1,Math.round(v*priceI()));
// Nächstgelegener Laden dieser Art (vom Zuhause aus)
function fokShop(t,p){const L=S.b.filter(b=>b.type===t&&built(b)&&!b.dec&&b.ent);if(!L.length)return null;const h=p&&byId(p.home);if(!h)return L[0];return L.slice().sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0]}
// Öffnungszeit eines Ladens an einem Tag: von wann bis wann jemand drin arbeitet
function fokHrs(b,day){const dow=day%7,st=careStay2(dow);let s0=99,e0=-1;for(const w of workers(b)){if(w.sick||!worksOn(w,dow,st))continue;const H=jobHrs(w);s0=Math.min(s0,H[0]);e0=Math.max(e0,H[1])}return e0>s0?[s0,e0]:null}
// Nächster Tag, an dem der Laden offen hat und die Person Zeit hat (ab Stunde h0 am Tag d0)
function fokSlot(p,b,d0,h0){for(let d=d0;d<d0+10;d++){const oh=fokHrs(b,d);if(!oh)continue;const dow=d%7,wk=jobDay(p,dow)&&!p.retired;let s=wk?Math.max(jobHrs(p)[1]+.3,oh[0]+.2):Math.max(oh[0]+.4,9.4+hsh(p.id,d)*.8);if(d===d0)s=Math.max(s,h0+.3);if(s<oh[1]-.45)return{day:d,s}}return null}
// ---- Geschenke: Name, Laden, Preis, für wen (k Kind, t Jugend, a Erwachsene, o Ältere). Ohne Laden: selbst gemacht. ----
const GIFTS=[['Holzpferdchen','kraemer',6,'k'],['Kreisel','kraemer',3,'k'],['Steckenpferd','kraemer',5,'k'],['Vogelhäuschen','kraemer',6,'kto'],['Holzschachtel mit Schnitzerei','kraemer',7,'tao'],['Schlitten','kraemer',10,'kt'],
 ['Puppe mit Stoffkleid','kraemer',7,'k'],['Wollschal','kraemer',6,'tao'],['Gestrickte Handschuhe','kraemer',5,'ktao'],['Bestickte Tischdecke','kraemer',9,'ao'],['Strickwolle in vielen Farben','kraemer',4,'ao'],
 ['Murmeln im Säckchen','kraemer',2,'k'],['Bilderbuch','kraemer',5,'k'],['Zuckerstangen','kraemer',2,'kt'],['Mundharmonika','kraemer',5,'kta'],['Kartenspiel','kraemer',3,'tao'],['Duftseife','kraemer',3,'tao'],['Haarband','kraemer',2,'kt'],['Pfeifentabak','kraemer',4,'ao'],
 ['Lebkuchenherz','baecker',2,'ktao'],['Geburtstagstorte','baecker',8,'ktao'],['Hefezopf','baecker',3,'ao'],['Butterkekse','baecker',2,'ko'],['Apfelstrudel','baecker',4,'ao'],
 ['Glas Waldhonig','kraemer',4,'ao'],['Bienenwachskerze','kraemer',3,'tao'],['Blumenvase','kraemer',5,'ao'],['Tasse mit Namen','kraemer',4,'tao'],['Spardose aus Ton','kraemer',3,'kt'],
 ['Taschenmesser','kraemer',6,'ta'],['Kerzenleuchter aus Eisen','kraemer',7,'ao'],['Notizbuch','kraemer',3,'ta'],['Briefpapier','kraemer',3,'tao'],['Federkiel und Tinte','kraemer',4,'ta'],
 ['Jahresabo der Dorfzeitung','zeitung',6,'ao'],['Kräutertee','apotheke',3,'ao'],['Kölnisch Wasser','apotheke',6,'ta'],['Räucheraal','raeucherei',5,'ao'],['Krug Dunkelbier','kraemer',4,'ao'],
 ['Selbst gemaltes Bild','',0,'kao'],['Selbst gebackener Kuchen','',0,'ktao'],['Brief mit Glückwünschen','',0,'tao'],['Selbst geschnitzter Löffel','',0,'ao']];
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
const FREEK=/^(h\d|m\d|y\d|st\d|play|pl\d|v\d|wk|x$|sh|sw|hc|kl|fo\d|fw\d|fm\d|ou)/;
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
