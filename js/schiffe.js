// ---------- Fähren und Dampfer als Berufe (6.86, Finn) ----------
// Fähre: Jedes Küstendorf hat ein Boot am eigenen Steg (Gebäude 'faehre', setzt sich selbst, kostet nichts). Je zwei Dörfer teilen sich eine Route (Festland c, Insel c + 4).
// Sie fährt nur an Tagen, an denen dort jemand arbeitet, von FH0 bis FH1 Uhr. Danach liegt sie am Heimatplatz, und nur dann lässt sich die Kasse am Boot leeren.
// Dampfer: Gebäude 'dampfer', Wohnhaus für 3, braucht eine besetzte Schiffswerft und 25 Einwohner. Die Familie an Bord fährt ihn: eine Woche Fahrt, eine Woche Pause.
// Der Lohn sammelt sich unterwegs in b.fk (Bordkasse) und kommt am Ende der Fahrwoche in b.pend. Welche Woche ein Dampfer fährt, steht in b.dw (0/1) und verteilt sich von selbst (damSide, damBalance).
// Mitspieler: gInfo schickt fs (Fährtage als Bits, Montag = 1) und da (Dampfer) mit, gSync legt sie an die Nachbarn. Kein eigenes SQL nötig, alte Versionen überlesen die Felder.
const FH0=7,FH1=21,DAMRATE=5;
Object.assign(BT,{
 faehre:{n:'Fähre',kind:'work',w:1,h:1,job:['Fährmann','Fährfrau'],slots:2,min:1,rate:2.2,cost:0,u:0,tal:1,boot:1,d:'Das Boot am eigenen Steg. Es fährt nur an Tagen, an denen hier jemand arbeitet, und bringt Reisende zwischen Festland und Insel hin und her. Spät abends liegt es wieder am Steg, dann holst du die Einnahmen am Boot ab.'},
 dampfer:{n:'Dampfer',kind:'house',w:1,h:1,cap:3,job:['Dampferfahrer','Dampferfahrerin'],slots:3,min:1,rate:DAMRATE,cost:500,u:25,one:1,tal:1,boot:1,need:'dampf',d:'Schiff und Zuhause in einem: Eine Familie wohnt an Bord und fährt die Küste entlang. Auf eine Woche Fahrt folgt eine Woche Pause am Liegeplatz, dann holst du die Einnahmen ab.'}});
BCAT.dampfer='house';BCAT.faehre='craft';
TALSTUFEN.push([25,['dampfer']]);
TALMAT.dampfer={eichenholz:6,flachs:4,birkensaft:2};
JOBH.faehre=[-.6,4];
INDOOR.add('dampfer');
WST.faehre=[[2.6,2,'work']];
const ferB=()=>S.b.find(b=>b.type==='faehre'),damB0=()=>S.b.find(b=>b.type==='dampfer');

// ----- Nachbarn -----
let SHNB=[],SHT0=0;
function shipNbs(){SHNB=[];try{const g=talGet().grp;for(const n of g&&g.nb||[])SHNB[n.p]=n}catch(e){}return SHNB}
{const o=gInfo;gInfo=function(){const r=o.apply(this,arguments);try{const I=JSON.parse(r),d=damB0();I.fs=ferMask();if(d&&built(d)&&!d.dec)I.da={w:d.dw||0,t:d.dt||0,x:d.x+S.tal.ox,y:d.y+S.tal.oy,r:damCrew(d).length?1:0};return JSON.stringify(I)}catch(e){return r}}}
// Ändert sich etwas an den Schiffen, geht die nächste Meldung an die Gruppe sofort raus statt erst nach zehn Minuten
let SHSIG='';function shipSig(){const d=damB0(),s=ferMask()+'|'+(d?d.id+','+(d.dw||0)+','+damCrew(d).length+','+built(d):'');if(SHSIG&&s!==SHSIG)for(const k in GME)GME[k]=0;SHSIG=s}

// ----- Fähre: wer arbeitet wann -----
const ferCrew=dow=>{const b=ferB();if(!b||!built(b)||b.dec||b.cut)return[];const st=careStay(dow);return workers(b).filter(p=>worksOn(p,dow,st))};
let FMK=[-1e9,0,null];
function ferMask(){const n=performance.now();if(FMK[2]===S&&n-FMK[0]<900)return FMK[1];let m=0;for(let d=0;d<7;d++)if(ferCrew(d).length)m|=1<<d;FMK=[n,m,S];return m}
// Fährtage des Dorfs p. Mitspieler mit älterer Version melden nichts: ihr Boot liegt am Steg. Die erfundenen Nachbarn im Tutorial fahren.
const ferDays=p=>{if(p===S.tal.p)return ferMask();const n=SHNB[p];return!n?0:n.fs!=null?n.fs:n.real&&!window.TUT?0:127};
function ferDuty(p){const g=gNow(),h=g%24;return h>=FH0&&h<FH1&&!!(ferDays(p)>>(Math.floor(g/24)%7)&1)}
const ferAny=c=>!!(ferDays(c)|ferDays(c+TALC));
function ferTxt(p){const g=gNow(),h=g%24,dow=Math.floor(g/24)%7,m=ferDays(p),T=TLx;if(!m)return p===S.tal.p?T('Liegt leer am Steg. Sie fährt erst, wenn hier jemand arbeitet.','Moored empty. It only sails once someone works here.'):T('Liegt leer am Steg. In diesem Dorf arbeitet niemand auf der Fähre.','Moored empty. Nobody in this village works on the ferry.');
 if(m>>dow&1&&h<FH0)return T(`Liegt am Steg, fährt ab ${FH0} Uhr`,`Moored, sails from ${FH0} am`);if(m>>dow&1&&h<FH1)return T('Legt gleich ab','About to leave');for(let k=1;k<8;k++)if(m>>((dow+k)%7)&1)return k===1?T(`Feierabend. Morgen ab ${FH0} Uhr geht es weiter.`,`Done for the day. Sails again tomorrow from ${FH0} am.`):T(`Feierabend. Nächste Fahrt am ${WD[(dow+k)%7]}.`,`Done for now. Next trip on ${tr(WD[(dow+k)%7])}.`);return''}
// Steht das eigene Boot gerade fest am Heimatplatz? Solange es fährt, bleibt die Kasse an Bord.
const ferHere=()=>{const F=FAEH.find(F=>F.p===S.tal.p);return F?F.st==='rest':!ferDuty(S.tal.p)};

// ----- Dampfer -----
const damAd=p=>!p.kid&&!p.retired&&!isTeen(p),damCrew=b=>dwellers(b).filter(damAd);
const damWeek=(w,g)=>(Math.floor((g==null?gNow():g)/168)+(w||0))%2===0;
const damRuns=(b,g)=>!!(b&&built(b)&&!b.dec&&!b.burn&&damCrew(b).length&&damWeek(b.dw,g));
const damName=b=>`${tr('Dampfer')} „${DAMN[S.tal?S.tal.p:0]}“`;
// Liegeplatz zum Landfeld X,Y der ganzen Karte: Mitte des Rumpfs auf offener See davor, weg von Steg, Fähren und Fahrrinne. null = hier geht es nicht
const DMC=new Map();let DMK=null;
function damMoor(X,Y,alt){const RM=talRoads(),G=talGrid();if(DMK!==G){DMK=G;DMC.clear()}const key=X+','+Y+(alt?'a':'');if(DMC.has(key))return DMC.get(key);const c=X/TALP|0,isl=Y>=TALP,dir=isl?-1:1,sea=(x,y)=>{x=Math.floor(x);y=Math.floor(y);const j=x+y*TALW;return x>=0&&y>=0&&x<TALW&&y<TALH&&G.T[j]===4&&!RM[j]};let r=null;
 const no=[ferHome(c+(isl?TALC:0)),[talHX(c)+.5,ferY(c)[isl?1:0]],isl?damI(c):damB(c)];
 if(sea(X,Y+dir))for(let o=2;o<=4.01&&!r;o+=.25){const m=[X+.5,Y+.5+dir*o];let ok=Math.abs(m[1]-REISH)>4.2&&(alt||no.every(q=>Math.hypot(q[0]-m[0],q[1]-m[1])>3.6));for(let k=-1.7;ok&&k<=1.71;k+=.34)for(const n of[-.35,.35])if(!sea(m[0]+k+n,m[1]-k+n))ok=false;if(ok)r=m}
 DMC.set(key,r);return r}
{const o=needOK;needOK=function(type,x,y,rot){if(!BT[type]||BT[type].need!=='dampf')return o.apply(this,arguments);return S.tal&&damMoor(x+S.tal.ox,y+S.tal.oy)?'':TLx('Der Dampfer braucht hier tiefes, freies Meer direkt vor dem Ufer, mit Abstand zum Steg.','The steamer needs deep, open sea right off the shore here, clear of the jetty.')}}
{const o=needTxt;needTxt=function(d){return d.need==='dampf'?TLx('direkt am Meer, neben dem Steg','right by the sea, beside the jetty'):o(d)}}
{const o=reqMsg;reqMsg=function(t){if(t!=='dampfer'||!S.tal||pop()<BT.dampfer.u)return o(t);const w=S.b.find(b=>b.type==='bootswerft'&&built(b)&&!b.dec);if(!w)return TLx('braucht eine Schiffswerft am Wasser','needs a shipyard by the water');if(!workers(w).length)return TLx('in der Schiffswerft muss ein Bootsbauer arbeiten','a boatbuilder must work at the shipyard');return o(t)}}
// Vorschau gleich an einen passenden Platz setzen, der Spieler kann sie weiterziehen
{const o=startPlace;startPlace=function(type,mv){const r=o.apply(this,arguments);if(type==='dampfer'&&!mv&&S.tal&&ghost){const a=hafAnchor(),sp=a&&hafSpot('dampfer',a,24);if(sp){ghost.x=sp[0];ghost.y=sp[1];ghost.rot=sp[2];const c=W2(sp[0]+.5,sp[1]+.5);cam.x=c[0];cam.y=c[1];clampCam();evalGhost()}}return r}}
// Fahrwoche: Ein neuer Dampfer nimmt die Woche, in der weniger fahren. So wechseln sich zwei ab, und bei acht fahren immer vier.
function damOthers(){const m=new Map();try{const T=talStore()[1],me=S.tal.p;for(const k in T.G){const g=T.G[k].grp;for(const n of g&&g.nb||[])if(n.da&&n.p!==me)m.set(n.owner+'|'+n.name+'|'+n.p,n.da)}}catch(e){}return[...m.values()]}
function damSide(){let d=0;for(const a of damOthers())d+=a.w?1:-1;return d<0?1:0}
// Einmal je Woche: Ist die eigene Seite um zwei oder mehr voller, wechselt dort der jüngste Dampfer
function damBalance(){const b=damB0();if(!b||b.dw==null)return;const L=damOthers(),same=L.filter(a=>!!a.w===!!b.dw);if(same.length+1-(L.length-same.length)>=2&&same.every(a=>(a.t||0)<(b.dt||0)))b.dw=b.dw?0:1}
{const o=placeB;placeB=function(type){const b=o.apply(this,arguments);if(type==='dampfer'&&S.tal){b.dw=damSide();b.dt=Date.now();b.fk=0}return b}}
// Wer an Bord wohnt, fährt den Dampfer. Wer auszieht, ist wieder frei für andere Arbeit.
function damJobs(g){if(!S.tal)return;const b=damB0();for(const p of S.p){const on=b&&p.home===b.id&&built(b);if(on&&!p.kid&&!p.retired){if(p.job!==b.id)p.job=b.id;const wd=isTeen(p)?[0,0,0,0,0,damWeek(b.dw,g)?1:0,0]:damWeek(b.dw,g)?[1,1,1,1,1,0,0]:[0,0,0,0,0,0,0];if(p.wd.join()!==wd.join())p.wd=wd}
  else if(p.job!=null&&BT.dampfer&&!on){const j=byId(p.job);if(j&&j.type==='dampfer'){p.job=null;p.wd=[1,1,1,0,0,0,0]}}}}
{const o=earn;earn=function(dow,dt,st){const r=o.apply(this,arguments);try{const b=S.tal&&damB0(),g=S.simGh!=null?S.simGh:gNow();if(b&&dow<5&&damRuns(b,g)){const dg=S.dg||(S.dg={gross:0,food:0});for(const p of damCrew(b)){if(p.sick||mschutz(p))continue;const v=DAMRATE*eff(p)*dt,fd=v*(p.spend||.17)*FOODF();b.fk=(b.fk||0)+v-fd;dg.gross+=v;dg.food+=fd}}}catch(e){fwErr(e,'dampfer')}return r}}
function damPay(b){const v=Math.round((b.fk||0)*10)/10;b.fk=0;if(v<.1)return;b.pend=(b.pend||0)+v;news(TLx(`${damName(b)} ist nach einer Woche Fahrt zurück und hat ${fmtP(v)} Küstentaler an Bord.`,`${damName(b)} is back from a week at sea with ${fmtP(v)} coast thalers on board.`))}
{const o=daily;daily=function(day){const r=o.apply(this,arguments);try{if(S.tal){const f=ferB();if(f){f.under=0;f.dec=0;f.closed=0}const b=damB0(),g=(day+1)*24+.01;if(b){if(day%7===6)damBalance();if(b.fk>0&&!damRuns(b,g))damPay(b)}damJobs(g)}}catch(e){fwErr(e,'schiffe')}return r}}
// In der Fahrwoche ist die Familie an Bord, Besuch und Wege an Land gibt es dann nicht
{const o=targetOf;targetOf=function(p,g){const b=S.tal?damB0():null;if(b&&b.ent&&p.home===b.id&&damRuns(b,g))return{key:'h'+b.id,tile:b.ent,hide:true};const r=o.apply(this,arguments);
 if(b&&r&&typeof r.key==='string'&&p.home!==b.id){const m=/^(?:v|kv|vk|play|hp|y)(\d+)$/.exec(r.key);if(m&&+m[1]===b.id&&damRuns(b,g)){const h=byId(p.home);if(h&&h.ent)return{key:'h'+h.id,tile:h.ent,hide:true}}}return r}}
const damTxt=D=>{const me=D.p===S.tal.p,b=me?damB0():null;if(me&&b&&!damCrew(b).length)return TLx('Liegt am Liegeplatz. Er fährt, sobald eine Familie an Bord wohnt.','At its mooring. It sails once a family lives on board.');if(!me&&!D.r)return TLx('Liegt am Liegeplatz, niemand wohnt an Bord','At its mooring, nobody lives on board');return TLx('Pausenwoche: liegt am Liegeplatz','Rest week: at its mooring')};

// ----- Abgleich zwischen Dorf, Nachbarn und Schiffen auf der Karte (alle zwei Sekunden) -----
function shipSync(){shipNbs();const me=S.tal.p,mk=n=>Array.from({length:n},()=>reiPers()),dow=Math.floor(gNow()/24)%7;if(!window.VISIT){damJobs();shipSig()}
 for(let p=0;p<8;p++){const own=p===me,nb=SHNB[p],F0=FAEH.find(F=>F.p===p),want=own?!!ferB():!!nb;
  if(!want){if(F0){for(const v of TRAF.filter(v=>v.sh===F0))reiGone(v);FAEH.splice(FAEH.indexOf(F0),1);if(HLOCK[F0.c]===FLK[F0.c]&&!FAEH.some(F=>F.c===F0.c&&F.st==='sail'))HLOCK[F0.c]=null}}
  else{const h=ferHome(p),F=F0||{p,c:p%TALC,hs:p<TALC?0:1,side:p<TALC?0:1,st:'rest',tm:Math.random()*8,x:h[0],y:h[1],ab:[],crew:[],fx:1};if(!F0)FAEH.push(F);F.duty=ferDuty(p);if(own)F.crew=F.duty||F.st!=='rest'?(L=>L.length?L:F.crew)(ferCrew(dow)):[];
   // Feierabend auch bei den Nachbarn: Liegt das Boot nach der letzten Fahrt am Steg, ist niemand an Bord. Am nächsten Tag fährt dieselbe Person
   else if(!ferDays(p)||!F.duty&&F.st==='rest')F.crew=[];else if(!F.crew.length)F.crew=F.mate||(F.mate=mk(1))}
  const b=own?damB0():null,a=own?(b&&built(b)&&!b.dec?{w:b.dw,x:b.x+S.tal.ox,y:b.y+S.tal.oy,r:damCrew(b).length}:null):nb&&nb.da,D0=DAMP.find(D=>D.p===p);
  if(!a){if(D0){damHome(D0);DAMP.splice(DAMP.indexOf(D0),1)}}
  else{const D=D0||{p,k:p,dir:1,s:0,st:'moor',isl:[],tm:0,x:-99,y:REISH,ab:[],crew:[],fx:1,mv:0};if(!D0)DAMP.push(D);D.r=a.r;D.run=!!(a.r&&damWeek(a.w));D.moor=damMoor(a.x,a.y)||damMoor(a.x,a.y,1);if(own){D.b=b.id;D.crew=dwellers(b).sort((q,r)=>q.kid-r.kid||q.id-r.id)}else if(!a.r)D.crew=[];else if(!D.crew.length)D.crew=mk(3)}}}

// ----- Kasse: am Boot, und nur wenn es da ist -----
// Text, warum gerade nichts abzuholen ist, sonst ''
function shipLock(b){if(!b||!S.tal)return'';if(b.type==='faehre'&&!ferHere())return TLx(`Die Fähre ist noch unterwegs. Die Einnahmen holst du ab ${FH1} Uhr am Boot ab.`,`The ferry is still out. Collect the takings at the boat from ${FH1-12} pm.`);
 if(b.type==='dampfer'&&damRuns(b))return TLx('Der Dampfer ist diese Woche unterwegs. Die Einnahmen gibt es, wenn er wieder am Liegeplatz ist.','The steamer is out this week. You get the takings once it is back at its mooring.');return''}
{const o=collect;collect=function(b){const m=shipLock(b);if(m){toast(m);return}return o.apply(this,arguments)}}
// Bildpunkt über dem Boot für Münze und Hinweis
// Mitte des eigenen Boots im Dorf (Felder) und seine Fläche auf dem Bildschirm, fürs Tutorial
function shipMid(b){const F=b&&b.type==='faehre'&&S.tal&&FAEH.find(F=>F.p===S.tal.p);return F?{type:'faehre',x:F.x-S.tal.ox,y:F.y-S.tal.oy}:null}
function shipRect(b){const q=shipMid(b);if(!q)return null;const c=w2s(...W2(q.x,q.y)),z=zoom;return{x:c[0]-66*z,y:c[1]-96*z,w:132*z,h:108*z}}
function shipTop(b){if(b.type!=='faehre'||!S.tal)return null;const F=FAEH.find(F=>F.p===S.tal.p);if(!F)return null;const c=W2(F.x-S.tal.ox,F.y-S.tal.oy);return w2s(c[0],c[1]-94)}
{const o=reiObs;reiObs=function(ob,t,L,n,vis){o.apply(this,arguments);if(!S.tal)return;const b=damB0(),D=b&&DAMP.find(D=>D.p===S.tal.p);
 if(D&&D.st==='moor'&&D.moor&&!mode){const c=W2(D.x-S.tal.ox,D.y-S.tal.oy),q=w2s(c[0],c[1]-92);if((b.pend||0)>=1)BUBBLES.push({k:'coin',x:q[0],y:q[1],b,full:false});else if(!dwellers(b).length)BUBBLES.push({k:'warn',x:q[0],y:q[1],b,txt:tr('niemand an Bord')})}
 // Vorschau beim Bauen: das Schiff an seinem Liegeplatz
 if(ghost&&ghost.type==='dampfer'){const m=damMoor(ghost.x+S.tal.ox,ghost.y+S.tal.oy);if(m){const x=m[0]-S.tal.ox,y=m[1]-S.tal.oy,c=W2(x,y);ob.push([x+y+.6,()=>{ctx.save();ctx.globalAlpha=.65;reiSteamDraw(ctx,c[0],c[1],t,{k:S.tal.p,fx:1,mv:0,ab:[]},0,null);ctx.restore()}])}}}}
// Knöpfe im Fenster des eigenen Schiffs
function shipOwnHtml(s){const b=byId(s.b);if(!b)return'';const fer=b.type==='faehre',m=shipLock(b),v=b.pend||0;
 return`<div class="kasse" style="margin:6px 0">${v>=.1&&!m?`<div class="row" style="margin:0"><button class="btn" data-shcol="${b.id}">${TLx(`${fmtP(v)} Küstentaler abholen`,`Collect ${fmtP(v)} coast thalers`)}</button></div>`:`<p style="margin:0">${m||TLx('Die Kasse ist leer.','The till is empty.')}</p>`}<div class="row" style="margin:6px 0 0"><button class="btn light" data-shgo="${b.id}">${fer?TLx('Fährleute und Kasse','Crew and till'):TLx('In die Wohnung','To the living quarters')}</button></div></div>`}
$('mC').addEventListener('click',e=>{const g=e.target.closest('[data-shgo]'),c=e.target.closest('[data-shcol]');if(g){const b=byId(+g.dataset.shgo);if(!b)return;$('modal').hidden=true;openRoom(b);if(b.type==='faehre'&&!workers(b).length){roomTab='wp';renderRoomSide()}}if(c){const b=byId(+c.dataset.shcol);if(b){$('modal').hidden=true;collect(b,innerWidth/2,innerHeight/2)}}});

// ----- Das Fährhäuschen am Steg setzt sich selbst, auch in bestehenden Dörfern -----
function ferInit(){if(!S||!S.tal||window.VISIT||window.TUT&&!window.TUTK||ferB())return false;const a=hafAnchor();if(!a)return false;const c=S.tal.p%TALC,isl=S.tal.p>=TALC,near=[a[0]-1,a[1]+(isl?0:1)];let best=null;
 for(let r=1;r<=30&&!best;r++)for(let y=near[1]-r;y<=near[1]+r;y++)for(let x=near[0]-r;x<=near[0]+r;x++){if(Math.max(Math.abs(x-near[0]),Math.abs(y-near[1]))!==r&&r>1||!hafTileOK(x,y))continue;const k=ix(x,y),t=TREE[k];TREE[k]=0;const bad=canPlace('faehre',x,y,null,0);TREE[k]=t;if(bad)continue;const d=Math.hypot(x-near[0],y-near[1]);if(!best||d<best[0])best=[d,x,y]}
 if(!best)return false;TREE[ix(best[1],best[2])]=0;const b=placeB('faehre',best[1],best[2],0);b.done=now();b.dur=1;b.ann=1;rebuildNet();TALIMG=null;TALWD=null;return true}
{const o=talFound;talFound=function(){const n=o.apply(this,arguments);if(n)try{if(ferInit())save()}catch(e){fwErr(e,'faehre')}return n}}
function ferOld(){if(!ferInit())return;news(TLx('Fähren fahren jetzt nur noch, wenn jemand auf ihnen arbeitet. Tippe auf die Fähre an deinem Steg und stelle Fährleute ein.','Ferries now only sail when someone works on them. Tap the ferry at your jetty and hire a crew.'));save()}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{ferOld()}catch(e){fwErr(e,'faehre')}return r}}
try{ferOld()}catch(e){fwErr(e,'faehre')}// der erste Spielstand ist schon geladen

// ----- Räume und Bedienung -----
{const o=bldActions;bldActions=function(b){if(b.type==='faehre')return'';if(b.type==='dampfer'&&damRuns(b))return`<p class="lt">${TLx('Versetzen und abreißen geht nur in der Pausenwoche.','You can only move or scrap it in the rest week.')}</p>`;return o.apply(this,arguments)}}
{const o=renderRoomSide;renderRoomSide=function(){const b0=byId(roomB);if(b0&&b0.type==='dampfer'&&(roomTab==='g'||roomTab==='d'))roomTab='a';const r=o.apply(this,arguments);try{const b=byId(roomB);if(!b||!S.tal||b.type!=='faehre'&&b.type!=='dampfer')return r;const B=$('rB'),tb=B.querySelector('.tabs');
 if(b.type==='dampfer')for(const k of['g','d']){const e=tb&&tb.querySelector(`[data-tab="${k}"]`);if(e)e.remove()}
 if(roomTab!=='a'&&!(b.type==='faehre'&&roomTab==='wk'))return r;const d=document.createElement('div');d.className='kasse';let h='';
 if(b.type==='faehre'){const m=ferMask(),o2=(S.tal.p+TALC)%8,L=WD.map((w,i)=>`<span class="hafst${m>>i&1?' on':''}">${esc(tr(w))}</span>`).join('');
  h=`<b>${esc(ferTxt(S.tal.p))}</b><div class="hafrow" style="margin:6px 0">${L}</div><p>${TLx(`Grün: An diesen Tagen fährt sie von ${FH0} bis ${FH1} Uhr nach ${esc(reiPlace(o2))}. Das sind die Arbeitstage deiner Fährleute. Zwei Leute können sich die Woche teilen. An Tagen ohne Fähre verdienen Betriebe mit Besuchern weniger: auf dem Festland ${Math.round(100-FERCUT.fest*100)} %, auf der Insel ${Math.round(100-FERCUT.insel*100)} %.`,`Green: on these days it sails from ${FH0} am to ${FH1-12} pm to ${esc(reiPlace(o2))}. These are your crew’s workdays. Two people can share the week. On days without a ferry, businesses with visitors earn less: ${Math.round(100-FERCUT.fest*100)}% on the mainland, ${Math.round(100-FERCUT.insel*100)}% on the island.`)}</p><p>${SHNB[o2]?(ferDays(o2)?TLx(`Auf dieser Route fährt auch die Fähre von ${esc(reiPlace(o2))}.`,`The ferry of ${esc(reiPlace(o2))} sails this route too.`):TLx(`Die Fähre von ${esc(reiPlace(o2))} liegt noch leer am Steg.`,`The ferry of ${esc(reiPlace(o2))} is still moored empty.`)):TLx('Drüben hat noch niemand ein Dorf, deine Fähre ist die einzige auf der Route.','Nobody has a village on the other side yet, so yours is the only ferry on this route.')}${ferAny(S.tal.p%TALC)?'':' '+TLx('<b>Solange keine der beiden fährt, kommen keine Wanderer auf die Insel.</b>','<b>As long as neither sails, no travellers reach the island.</b>')}</p>`}
 else{const run=damRuns(b),n=damCrew(b).length,v=b.pend||0,wk=Math.ceil((168-gNow()%168)/24),dd=TLx(wk===1?'einen Tag':wk+' Tage',wk===1?'one day':wk+' days');
  h=`<b>${!n?TLx('Noch wohnt niemand an Bord','Nobody lives on board yet'):run?TLx(`Fahrwoche: noch ${dd} unterwegs`,`Sailing week: out for ${dd} more`):TLx(`Pausenwoche: legt in ${wk===1?'einem Tag':wk+' Tagen'} wieder ab`,`Rest week: sails again in ${dd}`)}</b><p>${!n?TLx('Suche unten eine Familie. Sie wohnt auf dem Schiff und fährt es auch.','Look for a family below. They live on the ship and sail it too.'):TLx('Die ganze Familie fährt mit. Eine Woche Fahrt, eine Woche Pause: Die Dampfer der Küste teilen sich die Wochen von selbst auf.','The whole family sails. One week out, one week of rest: the steamers of the coast split the weeks by themselves.')}</p>`+(run?`<p>${TLx(`Bordkasse: <b>${fmtP(b.fk||0)}</b> Küstentaler${v>=.1?`, dazu ${fmtP(v)} von der letzten Fahrt`:''}. Abholen kannst du nach der Fahrwoche.`,`Ship’s till: <b>${fmtP(b.fk||0)}</b> coast thalers${v>=.1?`, plus ${fmtP(v)} from the last trip`:''}. You can collect after the sailing week.`)}</p>`:n||v?`<div class="row" style="margin:0"><button class="btn" data-mcol="${b.id}"${v>=.1?'':' disabled'}>${v>=.1?TLx(`${fmtP(v)} Küstentaler abholen`,`Collect ${fmtP(v)} coast thalers`):TLx('Kasse ist leer','The till is empty')}</button></div>`:'')}
 d.innerHTML=h;tb?tb.after(d):B.prepend(d)}catch(e){fwErr(e,'schiffe')}return r}}
// Beruf und Arbeitstage gehören auf dem Dampfer zum Schiff
document.addEventListener('click',e=>{if(!S||!S.tal||!e.target.closest)return;const x=e.target.closest('[data-setjob],[data-wd],[data-jobpick],[data-hire]');if(!x)return;const id=parseInt(x.dataset.setjob||x.dataset.wd||x.dataset.jobpick||x.dataset.hire),p=S.p.find(q=>q.id===id),b=p&&damB0();if(!b||p.home!==b.id||p.kid)return;e.stopPropagation();e.preventDefault();toast(TLx(`${p.first} wohnt auf dem Dampfer und fährt ihn. Für eine andere Arbeit muss die Familie erst umziehen.`,`${p.first} lives on the steamer and sails it. For another job the family has to move first.`))},true);
// Innen: Die Fähre zeigt das Boot selbst, der Dampfer eine Wohnung mit Bullaugen (room.js)
{const o=drawRooms;drawRooms=function(c,w,h,b,t){if(b.type!=='faehre'||!S.tal)return o.apply(this,arguments);const s=shipsNow().find(s=>s.key==='F'+S.tal.p);RPANELS=null;RHIT=[];IHIT=[];BHIT=[];FLOORM=null;if(!s)return;const l=LW,m=MIRV;LW=1.3;MIRV=1;try{shipScene(c,w,h,s,t)}finally{LW=l;MIRV=m}}}

// ----- Inseln ohne Fähre: keine Reisenden, also auch kaum Kundschaft für Wegstation und Fährherberge -----
// 6.87 (Finn): An Tagen ohne Fähre auf der Route verdienen Betriebe mit Besuchern weniger, auf dem Festland etwas und auf der Insel etwas mehr
const FERCUT={fest:.8,insel:.7},FERVIS=['wegstation','talherberge','tauschstand','fischmarkt'];
function ferMul(dow){if(!S.tal)return 1;const c=S.tal.p%TALC,d=dow==null?Math.floor(gNow()/24)%7:dow;return(ferDays(c)|ferDays(c+TALC))>>d&1?1:S.tal.p>=TALC?FERCUT.insel:FERCUT.fest}
const islCut=()=>!!(S.tal&&S.tal.p>=TALC&&ferMul()<1);
{const o=prodInfo;prodInfo=function(b,dow){const r=o.apply(this,arguments);if(r&&r.m&&b&&S.tal&&FERVIS.includes(b.type)){const k=ferMul(dow);if(k<1){r.m*=k;const p=Math.round((1-k)*100);r.f.push(TLx(`heute keine Fähre: −${p} %`,`no ferry today: −${p}%`))}}return r}}

// ----- Aussehen an Land: Fährhäuschen mit Glocke, Anleger des Dampfers -----
{const o=drawBldg;drawBldg=function(c,type,v,cx,cy,lit,L,t){if(type!=='faehre'&&type!=='dampfer')return o.apply(this,arguments);const P=isoP(cx,cy),SN=SNO();
 if(type==='dampfer'){if(c!==ctx){c.save();c.translate(cx,cy-6);c.scale(.62,.62);const m=MIRV;MIRV=1;try{reiSteamDraw(c,0,0,t||0,{k:S&&S.tal?S.tal.p:0,fx:1,mv:0,ab:[]},0,null)}finally{MIRV=m}c.restore();return}
  pf(c,[P(-.45,-.45,0),P(.45,-.45,0),P(.45,.45,0),P(-.45,.45,0)],SN?'#eef2f8':'#a98a62');for(let k=-.3;k<.4;k+=.3)ln(c,P(-.45,k,0),P(.45,k,0),'rgba(60,34,16,.4)',LW*.7);
  for(const x of[-.36,.36]){const q=P(x,.36,0);cyl(c,q[0],q[1],3,9,'#6a4a30','#8a6038')}box(c,P,-.3,-.35,.05,0,0,9,'#c99a66','#a87a4e','#8a6038');box(c,P,-.25,-.3,0,-.05,9,16,'#b98a5a','#98704a','#7a5636');const q=P(.2,-.2,0);el(c,q[0],q[1]-2,6,3,'#d8c08a');el(c,q[0],q[1]-2,2.6,1.3,'#8a7048',false);
  const m0=P(.36,-.36,0),m1=P(.36,-.36,40);ln(c,m0,m1,OUT,LW*2);ln(c,m0,m1,'#a8784e',LW);pf(c,[m1,[m1[0]+11,m1[1]+3+Math.sin((t||0)*3)],[m1[0],m1[1]+8]],'#c4442e');return}
 box(c,P,-.32,-.32,.3,.3,0,20,SN?'#f6f9fe':'#7a5636','#c9a46a','#a5814e');for(const k of[-.12,.1])ln(c,P(-.32,k+.02,0),P(-.32,k+.02,20),'rgba(60,34,16,.3)',LW*.6);
 pf(c,[P(-.1,.3,0),P(.14,.3,0),P(.14,.3,14),P(-.1,.3,14)],'#6a4126');pf(c,[P(.3,-.14,8),P(.3,.12,8),P(.3,.12,15),P(.3,-.14,15)],lit?'#ffd98a':'#a9cbe0');
 const R=SN?'#f6f9fe':'#3e5a7a',R2=SN?'#dde6f2':'#2e4560';pf(c,[P(-.42,.42,19),P(.42,.42,19),P(0,0,36)],R);pf(c,[P(.42,.42,19),P(.42,-.42,19),P(0,0,36)],R2);
 const a=P(.44,.44,0),b=P(.44,.44,26);ln(c,a,b,OUT,LW*2);ln(c,a,b,'#8a6038',LW);ln(c,b,[b[0]+7,b[1]],OUT,LW*1.4);el(c,b[0]+7,b[1]+4,3,3.4,'#e8b84a');
 if(L&&lit)L.push([cx,cy-12,30,.6,'#ffc060'])}}
