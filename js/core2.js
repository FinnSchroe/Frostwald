const festBonus=f=>{const raw=f.b+spzSum('fest')+S.decor.reduce((s,id)=>s+(typeof decorOn!=='function'||decorOn(id)?DECOR.find(d=>d.id===id).b:0),0),c=plazaCap();return Math.round(raw*Math.min(1,c/Math.max(1,pop())))};
const yearOf=w=>Math.floor((w+S.yoff)/52);
function seasonFestOpen(f){const w=curW(),yw=yWeek(w);return SEASONS[f.s]&&Math.floor(yw/13)===f.s&&yw%13>=f.w[0]&&yw%13<=f.w[1]&&(S.sf[f.id]!==yearOf(w))}
function startFest(f){const seasonal=!!FESTS_S.includes(f),fp=festPrice(f);if(!plazaB()||plazaBusy()||S.pts<fp||(!seasonal&&(festCool()>0||pop()<f.u))||(seasonal&&!seasonFestOpen(f)))return;S.pts-=fp;const g=gNow();S.fest={id:f.id,until:g+4};
 if(seasonal)S.sf[f.id]=yearOf(curW());else S.lastFest=g;const bon=festBonus(f),sw=festSwing(f);for(const p of S.p){p.sat=clamp(p.sat+bon,0,100);p.fb=Math.max(p.fb||0,sw)}
 for(let k=0;k<(seasonal?6:4);k++)tryFriend(.6,'auf dem Fest');news(`${f.n} auf dem Dorfplatz: alle +${bon} Zufriedenheit, Festschwung für ${fmtD(sw)} Extratag.`);press(`${f.n} begeistert das Dorf`,`Auf dem Dorfplatz wurde gefeiert. Die Stimmung ist bestens.`);toast(`${f.n} beginnt! Zufriedenheit +${bon}`)}
const festSwing=f=>{const c=plazaCap();return Math.round((FESTS_S.includes(f)?1:(f.sw||.5))*Math.min(1,c/Math.max(1,pop()))*100)/100};
const fmtD=v=>String(Math.round(v*10)/10).replace('.',',');
const festById=id=>FESTS.find(f=>f.id===id)||FESTS_S.find(f=>f.id===id)||({markttag:{id,n:'Markttag'},wettkampf:{id,n:'Wettkampf'},regional:{id,n:'Regionalfest'},cup:{id,n:'Dorfwettkampf'}}[id]||null);

// Bauen, Abreißen, Versetzen
function placeB(type,x,y,rot){const d=DT(type,rot||0),b={id:S.nid++,type,x,y,rot:rot||0,v:rnd()*5|0,pend:0,items:{},beds:[],ext:[],done:now()+(d.kind==='deco'?1500:d.kind==='house'?20000:30000),moved:d.kind!=='house',dec:0,under:0};
 if(typeof resOf==='function'&&resOf(type))b.keep=.25;if(INPUT[type]){b.inv={};for(const k in INPUT[type])b.inv[k]=INPUT[type][k]*10}
 b.dur=b.done-now();const en=entOf(type,x,y,b.id,b.rot);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}S.b.push(b);rebuildNet();return b}
function moveB(b,x,y,rot){occupy(b,false);if(rot!=null)b.rot=rot;const dx=x-b.x,dy=y-b.y;b.x=x;b.y=y;b.ext=(b.ext||[]).map(([a,c])=>[a+dx,c+dy]).filter(([a,c])=>inMap(a,c)&&!OCC[ix(a,c)]&&!TT[ix(a,c)]&&!ELEV[ix(a,c)]);
 const en=entOf(b.type,x,y,b.id,b.rot);occupy(b,true);if(en){b.ent=en.e;b.face=en.face}b.done=now()+8000;b.dur=8000;rebuildNet()}
function demolish(b){occupy(b,false);S.b=S.b.filter(x=>x!==b);for(const p of S.p){if(p.job===b.id)p.job=null}
 const hl=S.p.filter(p=>p.home===b.id),groups=new Map();for(const p of hl){const k=p.apt||0;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p)}
 for(const g of groups.values())rehouse(g,b);
 for(const p of S.p){p.friends=p.friends.filter(id=>S.p.some(q=>q.id===id));if(p.partner&&!S.p.some(q=>q.id===p.partner))p.partner=null}ensureBeds();rebuildNet()}

// Speichern
const KEY='frostwald1900';
const enc=a=>Array.from(a).join('');
function save(){if(window.NOSAVE)return;try{S.bounds=[GX0,GY0,GW,GH];S.tt=enc(TT);S.el=enc(ELEV);S.tree=enc(TREE);S.road=enc(ROAD);S.bridge=enc(BRIDGE);localStorage.setItem(vKey(S.vid||0),JSON.stringify(S));metaTouch()}catch(e){console.error(e)}}
function restore(){[GX0,GY0,GW,GH]=S.bounds;alloc();for(let i=0;i<NN;i++){TT[i]=+S.tt[i]||0;ELEV[i]=+S.el[i]||0;TREE[i]=+S.tree[i]||0;ROAD[i]=+S.road[i]||0;BRIDGE[i]=+S.bridge[i]||0;TV[i]=h2(S.seed+5,tX(i),tY(i))}
 fixState();if(S.pond)POND=S.pond;OCC.fill(0);PLZ.fill(0);for(const b of S.b)occupy(b,true);ensureBeds();landFix667();rebuildNet();hofFixAll()}
function migrate3(s){S=s;const L=legacyGen(s.seed);S.ph=L.ph;S.pond=L.pond;POND=L.pond;S.bounds=[0,0,56,56];S.tt=enc(L.tt);S.el=enc(L.el);
 S.simGh*=2;S.lastFest*=2;if(S.fest)S.fest.until*=2;for(const n of S.news)n.g*=2;S.week0*=2;const W=weekAbs(S.simGh);S.yoff=(52-W%52+1)%52;S.sf={};S.exp=0;
 for(const p of S.p){p.born=W-p.age*52-(rnd()*51|0);delete p.age;const d=p.days==null?4:p.days;p.wd=[0,1,2,3,4,5,6].map(k=>k<d?1:0);delete p.days;p.edu=null;p.train=null;p.sick=null;if(p.style==='M'&&rnd()<.4)p.style='B'}
 for(const b of S.b){b.ext=b.ext||[];b.beds=[];const it={};for(const[k,v]of Object.entries(b.items||{})){const m={tap_g:'tapete_G',tap_m:'tapete_M',tap_e:'tapete_E',bod_g:'boden_G',bod_m:'boden_B',bod_e:'boden_H',sof_g:'sitz_M',sof_m:'sitz_B',sof_e:'sitz_E',tis_g:'tisch_G',tis_m:'tisch_M',tis_e:'tisch_H',lam_g:'licht_G',lam_m:'licht_M',lam_e:'licht_H',ofe_g:'ofen_G',ofe_m:'ofen_M',ofe_e:'ofen_H',med_g:'musik_G',med_m:'musik_M',med_e:'musik_H',dek_g:'wand_G',dek_m:'wand_M',dek_e:'wand_H'}[v];if(m)it[ITEM[m].slot]=m}b.items=it}
 S.v=4;restore()}
// 6.74 Sicherheitsnetz: Scheitert das Laden, obwohl Spielstände da sind, werden sie vor newGame() unter frostwald_rescue_<Zeit> gesichert (Heimat, Meta, alle Dörfer), statt sie stillschweigend zu überschreiben.
function fwRescue(){try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(KEY)&&!k.includes('rescue'))ks.push(k)}if(!ks.length)return;const o={};for(const k of ks)o[k]=localStorage.getItem(k);const olds=Object.keys(localStorage).filter(k=>k.startsWith('frostwald_rescue_')).sort();if(olds.length&&localStorage.getItem(olds[olds.length-1])===JSON.stringify(o))return;while(olds.length>1)localStorage.removeItem(olds.shift());const n='frostwald_rescue_'+Date.now();localStorage.setItem(n,JSON.stringify(o));console.warn('Spielstand gesichert unter',n)}catch(e){console.error(e)}}
function load(){try{const M=metaGet(),cv=M.vs.find(v=>v.id===M.cur)?M.cur:0;let s=JSON.parse(localStorage.getItem(vKey(cv))||localStorage.getItem(KEY));if(cv&&s&&s.b&&s.b.some(b=>!BT[b.type])){window.LOADV=cv;s=JSON.parse(localStorage.getItem(KEY))}if(s&&s.v===4&&s.tt){S=s;restore();try{sessionStorage.removeItem('fw_loadbad')}catch(e){}return'ok'}if(s&&s.v===3&&s.tree){migrate3(s);return'mig'}}catch(e){console.error(e)}fwLoadBad();return false}
// 6.97 (Finn: ein Dorf darf nie mehr überschrieben werden): Liegt ein Dorf im Browser, das sich nicht laden lässt (etwa weil ein Update nur halb ankam), speichert und sendet das Spiel nichts mehr.
// Erst einmal von selbst neu laden, danach ein eigenes Fenster (ohne die anderen Skripte, falls genau die fehlen).
function fwVilKeys(){const o=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k===KEY||/^_v\d+$/.test(k.slice(KEY.length))&&k.startsWith(KEY))&&(localStorage.getItem(k)||'').length>50)o.push(k)}}catch(e){}return o}
function fwLoadBad(){if(!fwVilKeys().length)return;window.LOADBAD=1;window.NOSAVE=true;let again=false;try{again=!sessionStorage.getItem('fw_loadbad');sessionStorage.setItem('fw_loadbad','1')}catch(e){}
 if(again){setTimeout(()=>location.reload(),1200);return}setTimeout(fwLoadBox,300);setInterval(()=>{const m=document.getElementById('modal');if(m&&m.hidden)fwLoadBox()},700)}
function fwLoadBox(){if(document.getElementById('fwbad')||!document.body)return;const en=typeof LANG!=='undefined'&&LANG==='en',T=(a,b)=>en?b:a,o=document.createElement('div');o.id='fwbad';o.setAttribute('data-notr','');
 o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(20,28,50,.82);display:flex;align-items:center;justify-content:center;padding:12px;overflow:auto';
 const srv=typeof lbHistModal==='function'&&(()=>{const c=lbCfg();return c&&c.id})(),B=(id,t,l)=>`<button class="btn${l?' light':''}" id="${id}">${t}</button>`;
 o.innerHTML=`<div class="card pan" style="max-width:min(460px,94vw);background:#fff8ea;color:#2b2238;padding:16px 18px;border-radius:16px"><h1 style="margin-top:0">${T('Dein Dorf lässt sich gerade nicht laden','Your village cannot be loaded right now')}</h1><p>${T('Es liegt noch auf diesem Gerät und wird nicht verändert. Meist kam ein Update nur unvollständig an. Prüf die Verbindung und lade neu.','It is still on this device and will not be changed. Usually an update only arrived in part. Check your connection and reload.')}</p><div class="row">${B('fwbR',T('Neu laden','Reload'))}${srv?B('fwbS',T('Vom Server holen','Get from server'),1):''}${typeof exportModal==='function'?B('fwbE',T('Exportieren','Export'),1):''}${B('fwbN',T('Neues Dorf anfangen','Start a new village'),1)}</div><p id="fwbQ" hidden><b>${T('Wirklich neu anfangen? Alle Dörfer auf diesem Gerät werden ersetzt.','Really start over? All villages on this device will be replaced.')}</b> ${B('fwbY',T('Ja, neu anfangen','Yes, start over'),1)}</p></div>`;
 document.body.appendChild(o);const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('fwbR',()=>location.reload());on('fwbS',()=>{o.remove();lbHistModal()});on('fwbE',()=>{o.remove();exportModal()});on('fwbN',()=>{document.getElementById('fwbQ').hidden=false});
 on('fwbY',()=>{try{for(const k of fwVilKeys())localStorage.removeItem(k);localStorage.removeItem(KEY+'_meta')}catch(e){}location.reload()})}
function newGame(o){o=o||{};const seed=rnd()*1e9|0;S={v:4,seed,rv2:1,mRk:1,mBrS:1,stfV:1,frcV:1,doorV:2,kloV:1,decV:1,pacV:5,tischV:1,msV:2,ph:(seed%1000)/159,pts:180,b:[],p:[],nid:o.nid||1,decor:[],fest:null,lastFest:-999,lastMkt:-999,lastComp:-999,news:[],simGh:null,sf:{},exp:0,mayor:null,council:[],res:{},paper:[],vid:0,vname:vnRandom(),max:MAXPOP0,nb:{},team:{},dg:{gross:0,food:0},kgroups:[],wl:[],fights:[],graves:[]};
 POND=[13+(seed%4),38+((seed>>3)%4)];S.pond=POND;GX0=0;GY0=0;GW=N;GH=N;alloc();for(let i=0;i<NN;i++)TV[i]=h2(seed+5,tX(i),tY(i));S.seaDir=o.dir?['sw','se','nw','ne'].find(d=>d!==OPP[o.dir]):'sw';S.seaOK=S.seaDir;fillTiles(0,0,N,N);
 const g=gNow();S.simGh=g;S.week0=weekAbs(g);S.yoff=(52-S.week0%52+1)%52;
 const hof=placeB('hof',19,24);hof.done=0;hof.pend=12;const hs=placeB('bauernhaus',23,26);hs.done=0;hs.moved=true;
 if(o.settlers){settle(hof,hs,o);return}
 const sur=pick(SURN),fam=S.nid++,ag=29+(rnd()*13|0);
 const a=mkP({sur,fam,sex:'m',age:ag,home:hs.id,fav:'hof',style:'G',social:'Familie'});S.p.push(a);
 const b=mkP({sur,fam,sex:'f',age:clamp(ag+(rnd()*8-5|0),24,45),home:hs.id,style:'B',social:'Freunde'});S.p.push(b);
 const c=mkP({sur,fam,kid:true,age:4+(rnd()*8|0),home:hs.id});S.p.push(c);
 a.partner=b.id;b.partner=a.id;a.job=hof.id;b.job=hof.id;hof.founder=a.id;hof.ffam=fam;hof.fname=a.first+' '+sur;a.wd=[1,1,1,0,0,0,0];b.wd=[1,1,1,0,0,0,0];
 S.cows0=1;hof.animals=[animObj('kuh',4),animObj('kuh',2)];ensureBeds();news(`Familie ${sur} bewirtschaftet einen kleinen Hof im verschneiten Wald.`)}

// ---------- Figuren & Tiere (nur Anzeige) ----------
const A=new Map();
// 6.35 (Finn): Auf dem Dorfplatz geht niemand durch Brunnen, Maibaum, Schmuck oder Buden (plzBlock in haus.js). Zwischen Marktständen quetschen sich Fußgänger durch.
function bfsR(s,t,nb){if(!inMap(...s)||!inMap(...t))return[t];const si=ix(s[0],s[1]),ti=ix(t[0],t[1]);if(si===ti)return[t];if(!walkable(si)||!walkable(ti))return[t];const PB=!nb&&typeof plzBlock==='function'?plzBlock().ped:null,prev=new Int32Array(NN).fill(-1),q=[si];prev[si]=si;
 for(let k=0;k<q.length;k++){const c=q[k];if(c===ti)break;const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev[n]<0&&walkable(n)&&!brSide(c,n)&&!(PB&&n!==ti&&PB.has(n))){prev[n]=c;q.push(n)}}}
 if(prev[ti]<0)return PB&&PB.size?bfsR(s,t,1):[t];const p=[];for(let c=ti;c!==prev[c];c=prev[c])p.push([tX(c),tY(c)]);return p.reverse()}
// 6.90 (Finn): Leute kürzen über freie Wiese ab, statt nur auf Wegen großen Bogen zu laufen. Der Weg bleibt erste Wahl: Ein Feld Wiese kostet
// so viel wie zwei Felder Weg, das Verlassen des Weges noch einmal zwei, ein fremdes Grundstück ohne Zaun vier. Eingezäunte Gärten sind tabu (nur eigener oder der des Ziels, durchs Tor).
// WEGF: 0 gesperrt, 1 Weg, 2 Wiese, 3 Grundstück ohne Zaun; WEGZ: Haus, dem der eingezäunte Garten gehört
let WEGF=null,WEGZ=null,WEGT=-1e9,WEGK='',WEGSIG=0,WEGVER=0;const WEGC=new Map();
function wegGrid(){const now=performance.now(),k=netVer+':'+S.b.length+':'+NN+':'+GX0+':'+GY0+':'+(S.vid||0);if(WEGF&&k===WEGK&&now-WEGT<1000)return;WEGT=now;
 const F=new Uint8Array(NN),Z=new Int32Array(NN),PB=typeof plzBlock==='function'?plzBlock().ped:null,PS=plotSet(),YM=yardIdx();
 for(const b of S.b)if(b.fence&&(DB(b).kind==='house'||isCare(b))&&built(b))for(const i of fenceTiles(b).tiles)Z[i]=b.id;
 let h=7;for(let i=0;i<NN;i++){F[i]=walkable(i)?PB&&PB.has(i)?0:1:ELEV[i]||TREE[i]||TT[i]||OCC[i]||YM.has(i)?0:PS.has(i)?3:2;h=(h*31+F[i]+Z[i]*5)|0}
 const FB=fenceBlock();h=(h*31+FB.size)|0;WEGF=F;WEGZ=Z;if(h!==WEGSIG||k!==WEGK){WEGSIG=h;WEGVER++;WEGC.clear()}WEGK=k}
// Gerade Linie nur über freie Felder ohne Zaun (mit etwas Abstand zu Ecken)
function wegLine(a,b){const x0=tX(a)+.5,y0=tY(a)+.5,dx=tX(b)+.5-x0,dy=tY(b)+.5-y0,n=Math.ceil(Math.hypot(dx,dy)/.2);for(let k=0;k<=n;k++)for(const[u,v]of[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]]){const x=Math.floor(x0+dx*k/n+u),y=Math.floor(y0+dy*k/n+v);if(!inMap(x,y))return false;const i=ix(x,y);if(!WEGF[i]||WEGZ[i]||BRIDGE[i])return false}return true}
function wegFrei(s,t){if(!inMap(...s)||!inMap(...t))return null;wegGrid();const si=ix(...s),ti=ix(...t),ck=si*NN+ti;if(WEGC.has(ck))return WEGC.get(ck);let res=null;
 if(WEGF[si]&&walkable(ti)){const dist=new Int32Array(NN).fill(1e9),prev=new Int32Array(NN).fill(-1),FB=fenceBlock(),zs=WEGZ[si],zt=WEGZ[ti],Q=[[si]];dist[si]=0;
  for(let d=0;d<Q.length;d++){const L=Q[d];if(!L)continue;Q[d]=null;let end=false;for(let j=0;j<L.length;j++){const c=L[j];if(dist[c]!==d)continue;if(c===ti){end=true;break}const x=tX(c),y=tY(c),fc=WEGF[c];
    for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny),f=WEGF[n]||(n===ti?1:0),z=WEGZ[n];if(!f||z&&z!==zs&&z!==zt||brSide(c,n))continue;
     const nd=d+(f===1?1:(f===2||z?2:4)+(fc===1?2:0));if(nd>=dist[n])continue;if(FB.size&&FB.has(Math.min(c,n)+'|'+Math.max(c,n)))continue;dist[n]=nd;prev[n]=c;(Q[nd]||(Q[nd]=[])).push(n)}}if(end)break}
  if(dist[ti]<1e9){const p=[];for(let c=ti;c>=0;c=prev[c])p.push(c);p.reverse();
   // Auf der Wiese schräg statt im Zickzack, höchstens vier Felder am Stück
   const o=[p[0]];for(let i=0;i<p.length-1;){let j=i+1;for(let m=Math.min(p.length-1,i+6);m>i+1;m--){let g=false;for(let q=i+1;q<m;q++)if(WEGF[p[q]]>1)g=true;if(g&&Math.hypot(tX(p[m])-tX(p[i]),tY(p[m])-tY(p[i]))<=4.3&&wegLine(p[i],p[m])){j=m;break}}o.push(p[j]);i=j}
   res=o.map(c=>[tX(c),tY(c)])}}
 if(WEGC.size>600)WEGC.clear();WEGC.set(ck,res);return res}
// Ziel abseits der Wege (zum Beispiel der Eisangelplatz): ohne Weg außen herum statt geradeaus durch Häuser
function bfs(s,t){const p=wegFrei(s,t);if(p)return p.map(q=>[q[0],q[1]]);if(inMap(...s)&&inMap(...t)&&!walkable(ix(...t))){const r=roamPath(s,t);if(r&&r.length)return r}return bfsR(s,t)}
// Weg einer Figur ab ihrem jetzigen Feld (auch mitten auf der Wiese); steht sie im Haus oder an der Tür, ab dem letzten Wegfeld
function agWay(a,t){const x=Math.floor(a.x),y=Math.floor(a.y);wegGrid();if(inMap(x,y)&&WEGF[ix(x,y)]){const p=bfs([x,y],t);if(p.length>1||x===t[0]&&y===t[1]){a.tx=x;a.ty=y;return p}}return bfs([a.tx,a.ty],t)}
const plazaSpot=(b,k1,k2)=>{let t=bTiles(b);if(DB(b).plaza&&typeof plazaLayout==='function'){const bl=plazaLayout(b).occ,t2=t.filter(([x,y])=>!bl.has(x+','+y));if(t2.length)t=t2;return t[(hsh(k1,k2)*t.length)|0]}if(DB(b).plaza){const cx=b.x+1.5,cy=b.y+1.5,bl=new Set([(b.x+1)+','+(b.y+1)]);const add=o=>bl.add(Math.floor(cx+o[0])+','+Math.floor(cy+o[1]));
 if(typeof DECO_OFF!=='undefined')for(const id of S.decor||[])if(DECO_OFF[id])add(DECO_OFF[id]);const te=typeof tempActive==='function'&&tempActive();if(te){if(te.id==='zirkus')add([-1.1,-1.1]);if(te.id==='kasperle')add([.95,-.95]);if(te.id==='kegeln'){add([-1.2,-.8]);add([-1.2,.2]);add([-1.2,1])}}
 const t2=t.filter(([x,y])=>!bl.has(x+','+y));if(t2.length)t=t2}return t[(hsh(k1,k2)*t.length)|0]};
let CARE=new Set(),CAREDAY=-1;
// Arbeitszeiten: Bäcker fangen früh an, Läden haben bis in den Abend offen
const JOBH={kindergarten:[-.9,0],baecker:[-1.5,-2.5],kraemer:[1,1.8],raeucherei:[1,1.8],gasthaus:[6,5.5],hafenschenke:[6,5.5],biergarten:[4,4],tanzsaal:[9,6],liederhalle:[9,2.5],bootsverleih:[2,1.5],rennbahn:[2,2.5],eislauf:[2,3],spielplatz:[1.5,0],hackplatz:[2,2.5],rodelhang:[2,2.5],stockbahn:[2,2.5]};
function jobHrs(p){const sl=hsh(p.id,3),b=p.job!=null?byId(p.job):null,o=b&&JOBH[b.type]||[0,0];return[7.3+sl*.6+o[0],17+sl*.5+o[1]]}
// 5.82 (Finn): ziellos draußen ('st') morgens selten, tagsüber und abends etwas seltener als vorher (war 28 % je 1,5-h-Block)
const stollP=(h,dow)=>h<9?(dow>=5?.07:.04):h<11?(dow>=5?.16:.11):h>=20?.2:.23;
function targetOf(p,g){const h=g%24,day=Math.floor(g/24),dow=day%7,sl=hsh(p.id,3),home=byId(p.home),a=ageOf(p),bad=badWx(g);
 const homeT=home&&home.ent&&built(home)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'x',tile:ROADS.length?[tX(ROADS[p.id%ROADS.length]),tY(ROADS[p.id%ROADS.length])]:START,anim:'chat'};
 if(p.sick)return homeT;const pz=plazaB();
 if(festActive()&&S.fest.id!=='markttag'&&pz&&h>7&&h<23.6){
  // 5.92: Fest oder Wettkampf: Babys kommen mit (stehen dabei). Ist ein kleines Kind krank, bleibt ein Erwachsener des Haushalts bei ihm zu Hause.
  if(!p.kid&&home&&DB(home).kind==='house'){const m=aptMem(home,p.apt||0),sk=m.some(q=>q.kid&&q.sick&&ageOf(q)<CAREMAX);if(sk){const who=S.fest.who||[],ad=m.filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&!who.includes(q.id)).sort((x,y)=>x.id-y.id);if(ad[0]===p)return homeT}}
  if(!p.kid&&typeof festSit==='function'&&festSit().sit.has(p.id))return homeT;
  const sp=plazaSpot(pz,p.id,S.fest.until);return{key:'fest'+sp,tile:sp,anim:a>=2?'dance':null}}
 {const ck=typeof careCalcC==='function'?(careCalcC(dow),CCK):day;if(CAREDAY!==ck){CAREDAY=ck;CARE=careStay2(dow)}}
 if(!p.kid){const pi=parentInst(p,g);if(pi)return pi}else if(ageFr(p,g)<CAREMAX){const ki=kidInst(p,g);if(ki)return ki}
 const [r0,s0]=SUNT[SEA];if(p.kid&&typeof grpKidT==='function'){const gt=grpKidT(p,g,home);if(gt)return gt}
 // Wer früh anfängt (Bäcker), geht auch im Dunkeln zur Arbeit
 const early=!p.kid&&h<12&&worksOn(p,dow,CARE)&&h>=jobHrs(p)[0];if(!early&&(h<r0-1.2+sl||h>=21.3+sl*1.5))return homeT;
 if(!p.kid&&worksOn(p,dow,CARE)&&h>=jobHrs(p)[0]&&h<jobHrs(p)[1]){const b=byId(p.job);if(b&&built(b)&&!b.dec&&b.ent){const o=DB(b).out;if(p.train&&h>=13&&h<16){const sc=S.b.find(x=>x.type==='schule'&&x.ent);if(sc)return{key:'s',tile:sc.ent,hide:true}}return{key:'w'+b.id,tile:b.ent,hide:!o,anim:o,roam:o?workSpots(b):null}}}
 {const cg=churchGoer(p,g);if(cg)return cg;const gv=graveVisit(p,g);if(gv)return gv;const pg=partyGuest(p,g);if(pg)return pg;const dg=dinnerGuest(p,g);if(dg)return dg}
 {const ct=carerTarget(p,g,home);if(ct)return ct}
 {const fg=famGuard(p,g,home,homeT);if(fg)return fg}
 if(p.kid){const vk=visitKid(p,g);if(vk)return vk;const kt=kidTarget(p,g,home);if(kt)return kt;return homeT}
 {const ay=adultYard(p,g,home);if(ay)return ay}
 if(h>=17.3&&h<19.8&&dow<6){const tg=S.b.find(b=>b.tr&&b.tr.includes(p.id)&&built(b)&&b.ent&&staffed(b));if(tg&&(!bad||tg.type==='liederhalle')){const D=DISC.find(x=>x.id===DB(tg).ground);return tg.type==='liederhalle'||tg.type==='rennbahn'?{key:'t'+tg.id,tile:tg.ent,hide:true}:{key:'t'+tg.id,tile:tg.ent,anim:D.an}}}
 if(!p.kid&&h>=10&&h<17.3&&(p.friends.length||p.aff)&&hsh(p.id*7,day*9+Math.floor(h/2))<(p.aff?.35:.22)){const fid=p.aff&&hsh(p.id,day)<.5?p.aff:p.friends[(hsh(p.id,day+Math.floor(h/2))*p.friends.length)|0],f=S.p.find(x=>x.id===fid),fh=f&&byId(f.home);
  if(fh&&fh.ent&&built(fh)&&fh.id!==p.home)return{key:'v'+fh.id,tile:fh.ent,hide:true,host:[f.id]}}
 {const te=!bad&&typeof tempActive==='function'&&tempActive();if(te&&pz&&h>=16&&h<21&&hsh(p.id,day+3)<.45){const sp=plazaSpot(pz,p.id+7,day);return{key:'tp'+te.id,tile:sp,anim:te.an}}}
 if(h>=17.5){const ms=S.b.filter(b=>DB(b).kind==='meet'&&built(b)&&!(bad&&(DB(b).open||DB(b).plaza||b.type==='eislauf'||b.type==='rennbahn'||b.type==='biergarten'||b.type==='bootsverleih'))&&meetW(b)>0);if(ms.length&&hsh(p.id,day)<.65){const wt=ms.map(b=>typeof meetW==='function'?meetW(b):(DB(b).sea||[1,1,1,1])[SEA]),tot=wt.reduce((s,v)=>s+v,0);let rr=hsh(day,p.id)*tot,m=ms[ms.length-1];for(let i=0;i<ms.length;i++){rr-=wt[i];if(rr<=0){m=ms[i];break}}
  if(DB(m).open)return{key:'m'+m.id,tile:m.ent,skate:m,anim:'chat'};
  if(DB(m).plaza)return{key:'m'+m.id,tile:plazaSpot(m,p.id,1),anim:'chat'};return m.type==='eislauf'?{key:'m'+m.id,tile:m.ent,skate:SEA===0||SEA===2?m:null,anim:SEA===0||SEA===2?null:'chat'}:{key:'m'+m.id,tile:m.ent,hide:true}}}
 const blk=Math.floor(h/1.5);if(!bad&&hsh(p.id,day*20+blk)<stollP(h,dow)&&ROADS.length){if(pz&&hsh(p.id,blk+day)<.6)return{key:'st'+blk,tile:plazaSpot(pz,blk,p.id),anim:'chat'};
  const r=ROADS[(hsh(p.id*3,blk+day)*ROADS.length)|0];return{key:'st'+blk,tile:[tX(r),tY(r)],anim:'chat'}}
 return homeT}
// 6.78 (Finn): Klogang ohne Halt. Vor der Haustür keine Pause (rt 0), zurück auf dem kurzen Weg (kb) statt über die Straßen; wer beim Laden gerade muss, sitzt schon im Häuschen
function updAgents(dt,g){wegGrid();for(const p of S.p){let a=A.get(p.id);const tg=targetOf(p,g);
 if(!a){const ar=p.arr&&ROADS.length;delete p.arr;const st=ar?[tX(ROADS[0]),tY(ROADS[0])]:tg.tile;a={x:st[0]+.5,y:st[1]+.5,tx:st[0],ty:st[1],path:[],key:ar?'':tg.key,hide:ar?false:!!tg.hide,anim:ar?null:tg.anim||null,skate:ar?null:tg.skate||null,ph:rnd()*6,o:(hsh(p.id,9)-.5)*.45,mv:false,goal:ar?null:tg,rt:rnd()*3};if(tg.klo&&!ar){const k=tg.roam[0];a.x=k[0];a.y=k[1];a.tx=Math.floor(k[0]);a.ty=Math.floor(k[1]);a.rt=1e9}A.set(p.id,a)}
 if(tg.key!==a.key||a.nv!==WEGVER&&a.path.length){a.key=tg.key;a.nv=WEGVER;{const cx=Math.floor(a.x),cy=Math.floor(a.y),kb=a.goal&&a.goal.klo&&inMap(cx,cy)?roamPath([cx,cy],tg.tile):null;if(kb){a.path=kb.length?kb:[tg.tile];a.tx=cx;a.ty=cy}else if(inMap(cx,cy)&&!walkable(ix(cx,cy))&&a.goal&&a.goal.roam&&!wegFrei([cx,cy],tg.tile)){const pre=roamPath([cx,cy],null);if(pre&&pre.length){const r0=pre[pre.length-1];a.path=[...pre,...bfs(r0,tg.tile)];a.tx=cx;a.ty=cy}else a.path=bfs([a.tx,a.ty],tg.tile)}else a.path=agWay(a,tg.tile)}a.goal=tg;a.hide=false;a.anim=null;a.skate=null;a.rp=null;a.rt=0}
 else if(tg.hide&&!a.hide&&a.goal&&!a.goal.hide&&!a.path.length){a.goal=tg;a.rp=null;a.anim=null;a.skate=null;a.path=agWay(a,tg.tile);if(!a.path.length)a.hide=true}
 else if(!tg.hide&&a.hide&&a.goal&&a.goal.hide&&!a.path.length){a.goal=tg;a.hide=false;a.anim=tg.anim||null;a.rt=rnd()*2}
 else if(a.goal&&tg.roam)a.goal.roam=tg.roam;
 a.mv=false;{const nw=a.path.length?a.path[0]:a.rp&&a.rp[0];if(nw){const cx=Math.floor(a.x),cy=Math.floor(a.y),nx=Math.floor(nw[0]),ny=Math.floor(nw[1]);if((cx!==nx||cy!==ny)&&Math.hypot(nw[0]-a.x,nw[1]-a.y)<1.3&&typeof gateTouch==='function')gateTouch(cx,cy,nx,ny)}}
 if(a.path.length){const w=a.path[0],dp=a.path.length===1&&a.goal&&a.goal.hide&&typeof doorAt==='function'?doorAt(w):null,gx=dp?dp[0]:w[0]+.5+a.o*.6,gy=dp?dp[1]:w[1]+.5-a.o*.6,dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy),st=1.3*dt*(S.rs>.05&&typeof snowSpd==='function'?snowSpd(a):1);a.mv=true;a.ph+=dt*10;
  if(d<=st||d>6){a.x=gx;a.y=gy;a.tx=w[0];a.ty=w[1];a.path.shift();if(!a.path.length&&a.goal){a.hide=!!a.goal.hide;a.anim=a.goal.anim||null;a.skate=a.goal.skate||null;a.rt=a.goal.klo?0:1+rnd()*4}}else{a.x+=dx/d*st;a.y+=dy/d*st}}
 else if(a.goal&&a.goal.roam&&a.goal.roam.length&&!a.hide&&!a.skate){if(!a.rp){a.rt=(a.rt||0)-dt;if(a.rt<=0){const r0=a.goal.seq?a.goal.roam[(a.ri=(a.ri==null?-1:a.ri)+1)%a.goal.roam.length]:a.goal.roam[(rnd()*a.goal.roam.length)|0],tt=a.goal.via||[Math.floor(r0[0]),Math.floor(r0[1])],pp=roamPath([Math.floor(a.x),Math.floor(a.y)],tt);
   if(pp){a.rp=pp.map(q=>[q[0]+.5+(rnd()-.5)*.3,q[1]+.5+(rnd()-.5)*.3]);a.rp.push(a.goal.exact?[r0[0],r0[1]]:[r0[0]+(rnd()-.5)*.4,r0[1]+(rnd()-.5)*.4]);a.anim=a.goal.anim==='skate'?'skate':null}else a.rt=3}}
  else{const w=a.rp[0],dx=w[0]-a.x,dy=w[1]-a.y,d=Math.hypot(dx,dy),st=1.1*dt;if(d<=st||d>3){a.x=w[0];a.y=w[1];a.tx=Math.floor(w[0]);a.ty=Math.floor(w[1]);a.rp.shift();if(!a.rp.length){a.rp=null;a.anim=a.goal.anim||null;a.rt=a.goal.klo?1e9:a.goal.stroll?1.5+rnd()*5:5+rnd()*12}}else{a.mv=true;a.ph+=dt*10;a.x+=dx/d*st;a.y+=dy/d*st}}}}
 for(const id of A.keys())if(!S.p.some(p=>p.id===id))A.delete(id)}
const TRAF=[];
// 6.34 (Finn): Der Dorfplatz zählt für Fuhrwerke wie eine Fahrstraße (Stufe 3), sie fahren auch über den Platz
const RLV=i=>PLZ[i]?3:ROAD[i];let PLZL=[],PLZV=-1;const plzTiles=()=>{if(PLZV!==netVer){PLZV=netVer;PLZL=[];const b=plazaB();if(b)for(const[x,y]of bTiles(b))if(inMap(x,y))PLZL.push(ix(x,y))}return PLZL};
// Reiter, Wagen und Fußreisende: reise.js (6.81), dort auch das Zeichnen
function updTraffic(dt){if(typeof reiTick==='function')reiTick(dt)}
const DEER=[];
function wildOK(x,y){if(!inMap(x,y))return false;const i=ix(x,y);if(TT[i]||ELEV[i]||OCC[i]||ROAD[i]||TREE[i])return false;let tr=0;for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){if(!inMap(x+k,y+j))continue;const q=ix(x+k,y+j);if(OCC[q]||ROAD[q]||PLZ[q])return false;if(Math.abs(j)<=2&&Math.abs(k)<=2&&TREE[q]&&TREE[q]!==4)tr++}return tr>=3}
const wildType=()=>{const r=rnd();return r<.12?'hirsch':r<.27?'fuchs':'reh'};
const freeT=(x,y)=>{if(!inMap(x,y))return false;const i=ix(x,y);return!TT[i]&&!ELEV[i]&&!OCC[i]&&!TREE[i]};
function spawnWild(){for(let t=0;t<80;t++){const x=GX0+(rnd()*GW|0),y=GY0+(rnd()*GH|0);if(wildOK(x,y)){DEER.push({x:x+.5,y:y+.5,tx:x+.5,ty:y+.5,w:rnd()*5,ph:0,t:wildType()});return}}}
const wBlk=(x,y)=>{if(!inMap(x,y))return true;const i=ix(x,y);return(OCC[i]&&!PLZ[i])||(TT[i]&&!BRIDGE[i])||ELEV[i]||TREE[i]===4||(typeof yardAt==='function'&&!!yardAt(i))};
// Zaunkanten: Schritt von Feld a nach b (auch schräg) geht nicht durch einen Gartenzaun
// geschlossene Tore zählen für Tiere wie Zaun
function fCross(ax,ay,bx,by){if(ax===bx&&ay===by||typeof fenceBlock!=='function')return false;const FB=fenceBlock();if(!FB.size&&!GATEB.size)return false;
 const e=(x0,y0,x1,y1)=>{if(!inMap(x0,y0)||!inMap(x1,y1))return false;const a=ix(x0,y0),b=ix(x1,y1),k=Math.min(a,b)+'|'+Math.max(a,b);return FB.has(k)||GATEB.has(k)&&!gateIsOpen(k)};
 if(ax===bx||ay===by)return e(ax,ay,bx,by);return(e(ax,ay,bx,ay)||e(bx,ay,bx,by))&&(e(ax,ay,ax,by)||e(ax,by,bx,by))}
const wLine=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0),n=Math.ceil(l/.3);let px=Math.floor(x0),py=Math.floor(y0);for(let k=1;k<=n;k++){const f=k/n,X=Math.floor(x0+(x1-x0)*f),Y=Math.floor(y0+(y1-y0)*f);if(wBlk(X,Y)||fCross(px,py,X,Y))return false;px=X;py=Y}return true};
function updDeer(dt){if(!DEER.length)for(let k=0;k<8;k++)spawnWild();
 for(let n=DEER.length-1;n>=0;n--){const d=DEER[n];if(!d.t)d.t='reh';if(!d.vis&&!wildOK(Math.floor(d.x),Math.floor(d.y))&&!wildOK(Math.floor(d.tx),Math.floor(d.ty))){DEER.splice(n,1);continue}if(d.w>0){d.w-=dt;continue}const dx=d.tx-d.x,dy=d.ty-d.y,l=Math.hypot(dx,dy);
  if(l<.05){d.w=3+rnd()*8;if(d.vis){d.vis--;if(!d.vis){d.home=null}}
   const visit=!d.vis&&rnd()<(d.t==='fuchs'?.05:.02),r=visit||!wildOK(Math.floor(d.x),Math.floor(d.y))?10:3;
   for(let t=0;t<14;t++){const x=Math.floor(d.x+(rnd()-.5)*2*r),y=Math.floor(d.y+(rnd()-.5)*2*r);if((visit||d.vis?freeT(x,y)&&!wildOK(x,y):wildOK(x,y))&&wLine(d.x,d.y,x+.5,y+.5)){d.tx=x+.5;d.ty=y+.5;if(visit)d.vis=2;break}}
}
  else{const sp=(d.t==='fuchs'?.9:.7)*(d.vis?1.3:1),st=Math.min(l,sp*dt),nx=d.x+dx/l*st,ny=d.y+dy/l*st;if(wBlk(Math.floor(nx),Math.floor(ny))&&!wBlk(Math.floor(d.x),Math.floor(d.y))||fCross(Math.floor(d.x),Math.floor(d.y),Math.floor(nx),Math.floor(ny))){d.tx=d.x;d.ty=d.y;continue}d.x=nx;d.y=ny;d.ph+=dt*(d.t==='fuchs'?12:9);d.f=dx-dy>0?1:-1}}
 if(DEER.length<6&&rnd()<dt*.05)spawnWild()}
// Freischaltungen, Ausstattung, Tiere
const hasBuilt=t=>S.b.some(b=>b.type===t&&built(b));
function reqMsg(t){const d=BT[t];if(pop()<d.u)return`ab ${d.u} Einwohnern`;const m=(d.req||[]).filter(r=>!hasBuilt(r));return m.length?'braucht '+m.map(r=>BT[r].n).join(' und '):''}
// Einrichtung kommt aus den Gewerben im Dorf: wer Möbel will, braucht eine Schreinerei, für Teppiche Schafe oder eine Weberei und so weiter
const ITEMREQ={B:['schreiner'],M:['kraemer'],H:['schreiner','kraemer'],E:['weberei','toepfer']};
const SLOTREQ={ofen:{B:'schmiede',M:'schmiede',H:'steinbruch',E:'toepfer'},boden:'schafe',vorhang:'weberei',musik:'schreiner',tapete:'papiermuehle',sitz:{M:'weberei',H:'weberei',E:'weberei'},sitz2:{G:'schreiner',M:'weberei',H:'weberei',E:'weberei'},spiel:'schreiner',schrank:'schreiner',licht:{G:'imker'}};
const hasSheep=()=>S.b.some(b=>(b.animals||[]).some(a=>a.t==='schaf'))||hasBuilt('weberei');
function itemLock(it){if(it.kue)return'';const sr=SLOTREQ[it.slot],s1=typeof sr==='object'?sr[it.s]:it.s==='G'?null:sr;const m=[...(it.s==='G'?[]:ITEMREQ[it.s]),s1].filter(Boolean).filter(r=>r==='schafe'?!hasSheep():!hasBuilt(r));return m.length?'braucht '+[...new Set(m)].map(r=>r==='schafe'?'Schafe im Dorf':BT[r].n).join(', '):''}
const upLvl=(b,k)=>(b.up&&b.up[k])||0;
const upCostOf=(b,k)=>Math.round(Math.max(20,DB(b).cost*.12)*(upLvl(b,k)+1)*priceI()*(k==='spez'?1.6:1));
const spz=(b,e)=>upEff(b.type)===e?upLvl(b,'spez'):0;
const spzSum=e=>S.b.reduce((s,b)=>s+(built(b)?spz(b,e):0),0);
const upMul=b=>1+.02*WUP.reduce((s,[k])=>s+upLvl(b,k),0)+.03*spz(b,'out');
const animTypes=t=>Object.keys(ANIM).filter(a=>ANIM[a].at.includes(t));
// 6.33 (Finn): Eine Koppel kann fest einem Hof zugewiesen werden (k.farm). Ohne Zuweisung gehört sie wie bisher allen Höfen bis 7 Felder entfernt.
const kFarm=k=>{const f=k.farm&&byId(k.farm);return f&&built(f)&&animTypes(f.type).length?f:null};
const pastures=b=>S.b.filter(k=>{if(k.type!=='koppel'||!built(k))return false;const f=kFarm(k);return f?f===b:Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2))<=7});
const stallCap=b=>4+2*spz(b,'stall');
// 6.33: Jede Koppel gibt Platz für 4 Tiere, jedes zweite zugekaufte Feld für eins mehr
const kRoom=k=>4+Math.floor((k.ext||[]).length/2);
const animCap=b=>stallCap(b)+pastures(b).reduce((s,k)=>s+kRoom(k),0);
// Weide-Plätze (Finn): Auf eine Koppel gehen nur so viele Tiere, wie laut Koppel-Fenster darauf passen (kRoom), der Rest bleibt im Stall.
// pastPlan verteilt für alle Höfe zugleich (mehrere Koppeln je Hof, mehrere Höfe je Koppel): erst die Tiere ohne Stallplatz (n, stehen Tag und Nacht draußen),
// dann reihum die übrigen (d, werden morgens hin- und abends zurückgetrieben). Zeichnen, Trieb, Stall und Fenster lesen alle hier.
let PPK='',PPM=new Map();
function pastPlan(){const fs=[],ks=[];for(const b of S.b){if(b.type==='koppel'){if(built(b))ks.push(b)}else if(b.animals&&b.animals.length&&built(b)&&animTypes(b.type).length)fs.push(b)}
 const key=SEA+'|'+fs.map(f=>[f.id,f.x,f.y,f.animals.length,stallCap(f),f.type==='hof'?f.animals.map((a,j)=>a.rb||rentToday(a)?j+(rentToday(a)?'h':'l'):'').join(''):''])+'|'+ks.map(k=>[k.id,k.x,k.y,kRoom(k),k.farm||0,kRoofs(k).length]);if(key===PPK)return PPM;PPK=key;
 const free=new Map(ks.map(k=>[k.id,kRoom(k)]));PPM=new Map();const L=fs.map(f=>({f,ps:pastures(f),n:new Map(),d:new Map(),q:[]}));
 const put=(o,m,j)=>{let b=null;for(const k of o.ps)if(free.get(k.id)>0&&(!b||free.get(k.id)>free.get(b.id)))b=k;if(!b)return false;free.set(b.id,free.get(b.id)-1);m.set(j,b.id);return true};
 for(const o of L){PPM.set(o.f.id,o);o.f.animals.forEach((a,j)=>{if(animPlace(o.f,j)!=='koppel'||!put(o,o.n,j))if(!rentToday(a))o.q.push(j)})}/* 7.04: heute verliehene Pferde gehen nicht auf die Weide */
 if(SEA!==0)for(let go=true;go;){go=false;for(const o of L)if(o.q.length&&put(o,o.d,o.q[0])){o.q.shift();go=true}}
 return PPM}
// Koppel, auf der Tier j von Hof f gerade steht (sonst 0); day=true/false erzwingt Tag oder Nacht
function animOn(f,j,day){if(rentOut(f,j))return 0;const o=pastPlan().get(f.id);return o?o.n.get(j)||(day==null?onPasture(f):day)&&o.d.get(j)||0:0}
// Tiere, die gerade im Gebäude stehen: nicht auf der Koppel, nicht unter ihrem Dach, nicht mit der Herde oder beim Trieb unterwegs
function animIn(f){const dr=typeof driveNow==='function'&&driveNow(f,gNow());return(f.animals||[]).filter((a,j)=>!rentOut(f,j)&&!animOn(f,j)&&!Array.isArray(animPlace(f,j))&&!(typeof inHerd==='function'&&inHerd(f,j))&&!(dr&&kDriving(f,j)))}
const animMul=b=>{const n=(b.animals||[]).filter(a=>a.t==='pferd').length-(b.type==='hof'&&typeof rentedFrom==='function'?rentedFrom(b)*.5:0);return 1+Math.min(.2,n*ANIM.pferd.boost)};
const onPasture=(b,g)=>{const h=(g==null?gNow():g)%24;return SEA!==0&&h>7&&h<18.5&&pastures(b).length>0};
function animObj(t,age){const A0=ANIM[t],W=curW(),ag=age!=null?age:A0.good?1:3,born=W-Math.round(ag*52),life=A0.life[0]+rnd()*(A0.life[1]-A0.life[0]);
 const used=new Set(S.b.flatMap(b=>(b.animals||[]).map(a=>a.n)));const nm=A0.names?A0.names.filter(n=>!used.has(n)):[];
 return{id:S.nid++,t,born,die:Math.max(W+20,born+Math.round(life*52)),n:A0.names?(nm.length?pick(nm):pick(A0.names)):'',e:0}}
const pastF=b=>SEA===0?.8:pastures(b).length?1.25:1;
function animDay(b){const an=b.animals||[],per={};let pts=0;const pf=pastF(b);for(const a of an){const A0=ANIM[a.t];if(!A0||!A0.good)continue;const v=A0.per*A0.price*pf;per[a.id]=v;pts+=v}return{pts,per,pf}}
function goodsOf(b){const m={},pf=pastF(b);for(const a of b.animals||[]){const A0=ANIM[a.t];if(!A0.good)continue;m[A0.good]=m[A0.good]||{n:0,u:A0.unit,pts:0};m[A0.good].n+=A0.per*pf;m[A0.good].pts+=A0.per*A0.price*pf}return m}
function fixState(){S.council=S.council||[];if(S.mayor===undefined)S.mayor=null;if(S.lastMkt==null)S.lastMkt=-999;
 for(const p of S.p){if(!p.clans)p.clans=[p.fam];if(p.native==null)p.native=false;if(!p.tal)p.tal=mkTal();if(!p.sk)p.sk={holz:0,lauf:0,eis:0,sang:0};if(p.spend==null)p.spend=Math.round((.1+rnd()*.15)*100)/100;if(p.wins==null)p.wins=0}
 S.res=S.res||{};if(S.unlU==null)S.unlU=pop();if(!S.mBr){for(let i=0;i<NN;i++)if(BRIDGE[i])BRIDGE[i]=Math.max(BRIDGE[i],Math.min(3,ROAD[i]||1));S.mBr=1}if(!S.mBach){for(let i=0;i<NN;i++)if(TT[i]===2&&ROAD[i])BRIDGE[i]=1;S.mBach=1}S.paper=S.paper||[];S.wl=S.wl||[];S.fights=S.fights||[];S.kgroups=S.kgroups||[];S.graves=S.graves||[];plusFix();ordFix();if(typeof careFix==='function')careFix();for(const p of S.p){if(typeof p.rel==='number'){p.fth=p.rel;p.rel=null}if(!isFinite(p.sat))p.sat=60;p.sk=p.sk||{};if(p.sk.reit==null)p.sk.reit=0;p.tal=p.tal||{};if(p.tal.reit==null)p.tal.reit=Math.round((.15+.85*Math.pow(hsh(p.id,47),1.3))*100)/100}kgFix();pickSeaDir();seaify();if(S.max===150)S.max=MAXPOPN;if(S.max===250)S.max=MAXPOP0;for(const p of S.p)if(isTeen(p)&&p.wd.slice(0,5).some(Boolean))p.wd=[0,0,0,0,0,1,0];fixApts();for(const b of S.b){if(DB(b).kind==='work'&&!b.founder){const w=workers(b)[0];if(w){b.founder=w.id;b.ffam=w.fam;b.fname=pName(w)}}}if(!S.inv0){S.inv0=1;for(const b of S.b)if(INPUT[b.type]&&!b.inv){b.inv={};for(const k in INPUT[b.type])b.inv[k]=INPUT[b.type][k]*10}}if(S.vid==null)S.vid=0;if(!S.vname)S.vname='Frostwald';if(!S.max)S.max=S.vid?MAXPOPN:MAXPOP0;S.nb=S.nb||{};S.team=S.team||{};if(S.lastComp==null)S.lastComp=-999;
 for(const b of S.b){if(!b.animals)continue;b.animals=b.animals.filter(a=>typeof a!=='string'||ANIM[a]).map(a=>typeof a==='string'?animObj(a):a)}
 const hof=S.b.find(b=>b.type==='hof');if(hof&&!S.cows0){S.cows0=1;hof.animals=hof.animals||[];if(!hof.animals.some(a=>a.t==='kuh'))hof.animals.unshift(animObj('kuh',4),animObj('kuh',2))}}

// Verwandtschaft
const kin=(a,b)=>(a.clans||[a.fam]).some(c=>(b.clans||[b.fam]).includes(c));
const REL={cousin:['Cousin','Cousine'],onkel:['Onkel','Tante'],neffe:['Neffe','Nichte'],bruder:['Bruder','Schwester']};
const RELB={cousin:'cousin',onkel:'neffe',neffe:'onkel',bruder:'bruder'};
function relative(h){const free=DB(h).cap-dwellers(h).length;if(free<1)return false;const pool=adults().filter(p=>ageOf(p)>=19);if(!pool.length)return false;
 const r=pick(pool),ra=ageOf(r),ks=['cousin','cousin','onkel','neffe'];if(!r.native)ks.push('bruder','bruder');let k=pick(ks);
 if(k==='onkel'&&ra>52)k='cousin';if(k==='neffe'&&ra<40)k='cousin';
 const age=clamp(k==='onkel'?ra+16+(rnd()*14|0):k==='neffe'?ra-18-(rnd()*12|0):k==='bruder'?ra+(rnd()*16-8|0):ra+(rnd()*20-10|0),19,72);
 const sex=rnd()<.5?'m':'f',sur=k==='bruder'||(k==='onkel'&&rnd()<.5)?(r.sur0||r.sur):freeSur(),fam=S.nid++;
 const p=mkP({sur,fam,home:h.id,sex,age,clans:[...(r.clans||[r.fam])],rel:{id:r.id,k}});if(rnd()<.25){p.edu=pick(QUALS);eduFav(p)}p.arr=1;S.p.push(p);ensureBeds();
 const lbl=REL[k][sex==='f'?1:0];news(`${pName(p)} zieht ins Dorf – ${sex==='f'?'die':'der'} ${lbl} von ${r.first}.`);toast(`${r.first} bekommt Besuch für immer: ${lbl} ${p.first}`);return true}
function relsOf(p){const out=[];if(p.rel){const r=S.p.find(q=>q.id===p.rel.id);if(r)out.push({p:r,t:REL[RELB[p.rel.k]][r.sex==='f'?1:0]})}
 for(const q of S.p)if(q.rel&&q.rel.id===p.id)out.push({p:q,t:REL[q.rel.k][q.sex==='f'?1:0]});return out}

// Gemeinde
const councilMax=()=>{const n=pop();return n>=100?9:n>=50?4:0};
const mayorOK=()=>pop()>=20;
function govTrim(){S.council=(S.council||[]).filter(id=>S.p.some(p=>p.id===id&&!p.kid)&&id!==S.mayor);if(S.council.length>councilMax())S.council.length=councilMax();
 if(S.mayor&&!S.p.some(p=>p.id===S.mayor))S.mayor=null}
function govBonus(b){if(!S.mayor&&!(S.council||[]).length)return{v:0};let v=0,t=[];const m=S.p.find(p=>p.id===S.mayor),mb=m&&m.job&&byId(m.job);
 if(m&&mayorOK()&&mb&&mb.type===b.type){v+=.08;t.push('Bürgermeister')}
 const cn=(S.council||[]).map(id=>S.p.find(p=>p.id===id)).filter(p=>p&&p.job&&byId(p.job)&&byId(p.job).type===b.type).length;if(cn){v+=.03*cn;t.push(cn>1?cn+' Ratsmitglieder':'Gemeinderat')}
 return{v:Math.min(.2,v),t:t.join(' & ')||''}}

// Markttag
const MKT_COOL=336;
const mktCool=()=>Math.max(0,S.lastMkt+MKT_COOL-gNow());
// 6.06: Verkaufen dürfen nur Betriebe, die Ware zurückgelegt haben und Leute haben, die am Stand stehen können (höchstens 8 Stände)
const mktSellers=()=>S.b.filter(b=>(b.mkt||0)>=1&&built(b)&&workers(b).some(p=>!p.sick)).sort((a,b)=>b.mkt-a.mkt||a.id-b.id).slice(0,8);
const mktStock=()=>mktSellers().reduce((s,b)=>s+(b.mkt||0),0);
const mktStalls=()=>mktSellers().length;
const mktMul=()=>1.4+(typeof merchantHere==='function'&&merchantHere(gNow())?.3:0);
function holdMarket(){const pz=plazaB(),sel=mktSellers(),st=mktStock(),fee=mktFee();if(!pz||mktCool()>0||plazaBusy()||!sel.length||S.pts<fee)return false;const n=sel.length,rev=Math.round(st*mktMul());
 for(const b of sel)b.mkt=0;S.pts+=rev-fee;const mb=marketBuy();const g=gNow();S.lastMkt=g;S.fest={id:'markttag',until:g+4,n,sel:sel.map(b=>b.id)};const bon=Math.min(12,3+n*1.5)|0;
 for(const p of S.p){p.sat=clamp(p.sat+bon,0,100);p.fb=Math.max(p.fb||0,.25)}for(let k=0;k<3;k++)tryFriend(.5,'auf dem Markt');
 press('Markttag auf dem Dorfplatz',`${n} Stände boten ihre Waren an und nahmen ${rev} Punkte ein.`);news(`Markttag: ${n} Stände verkaufen Waren für ${rev} Punkte (Kosten für den Markt ${fee}). Die Gewerbe kaufen Rohstoffe: ${mb.local} Punkte im Dorf, ${mb.trade} Punkte bei fremden Händlern.${mb.miss?` Es fehlte noch Ware für ${mb.miss} Einheiten.`:''} Alle +${bon} Zufriedenheit.`);{const net=rev-fee+mb.local;toast(`Markttag! ${net>=0?'+':''}${net} Punkte, Zufriedenheit +${bon}`)};return{rev,bon,mb,fee}}

// Affären (selten) und Drama (noch seltener)
function affairs(){for(const p of S.p){if(p.kid||!p.partner)continue;
  if(p.aff){const q=S.p.find(x=>x.id===p.aff);if(!q){p.aff=null;continue}if(p.id>q.id)continue;
   if(rnd()<.008){p.aff=null;q.aff=null;continue}
   if(rnd()<.003){drama(p,q);continue}continue}
  if(ageOf(p)>60||rnd()>.0012)continue;const fr=p.friends.map(id=>S.p.find(x=>x.id===id)).filter(q=>q&&!q.kid&&!q.aff&&q.id!==p.partner&&!kin(p,q)&&ageOf(q)<60);
  if(fr.length){const q=pick(fr);p.aff=q.id;q.aff=p.id}}}
// 19.12. (Finn): zu viele Alleinerziehende. Trennung nach aufgeflogener Affäre: mit Kindern im Haushalt 8 % (vorher 55 %), sonst 40 %
const dramaKids=(x,w)=>S.p.some(k=>k.kid&&k.home===w.home&&(k.apt||0)===(w.apt||0)&&(k.fam===w.fam||k.fam===x.fam));
function drama(p,q){p.aff=null;q.aff=null;const wp=S.p.find(x=>x.id===p.partner),wq=q.partner&&S.p.find(x=>x.id===q.partner);
 for(const w of[wp,wq])if(w){w.sat=clamp(w.sat-25,0,100);w.friends=w.friends.filter(id=>id!==p.id&&id!==q.id)}p.sat=clamp(p.sat-12,0,100);q.sat=clamp(q.sat-12,0,100);
 let s=`Skandal! Die Affäre von ${pName(p)} und ${pName(q)} ist aufgeflogen.`;const split=[];
 for(const[x,w]of[[p,wp],[q,wq]])if(w&&rnd()<(dramaKids(x,w)?.08:.4)){x.partner=null;w.partner=null;split.push(`${w.first} hat sich von ${x.first} getrennt`);const h=byId(x.home);if(h&&w.home===x.home){const nh=freeSlot(h,x.preg?2:1);if(nh){x.home=nh.h.id;x.apt=nh.i;split.push(`${x.first} zieht aus`)}}}
 if(split.length)s+=' '+split.join(', ')+'.';news(s);toast('Skandal im Dorf! Eine Affäre ist aufgeflogen.');press('Skandal im Dorf!',s);ensureBeds()}

// Lieferketten: Rohstofflager der Gewerbe, Rücklage, Einkauf am Markttag
const invCap=(b,k)=>Math.round(INPUT[b.type][k]*14*(1+.5*upLvl(b,'lager')));
const inpF=b=>1-.15*spz(b,'inp');
function inputAvail(b){const I=INPUT[b.type];if(!I)return 1;if(!b.inv)b.inv={};let a=1;for(const k in I)a=Math.min(a,(b.inv[k]||0)/(I[k]*inpF(b)));return clamp(a,0,1)}
function consume(b){const I=INPUT[b.type],wh=b.wh||0;b.wh=0;if(!I||!wh)return;b.inv=b.inv||{};const fr=Math.min(1,wh/(9*DB(b).slots));for(const k in I)b.inv[k]=Math.max(0,(b.inv[k]||0)-I[k]*fr*inpF(b))}
const fundTarget=b=>{const I=INPUT[b.type];if(!I)return 0;let s=0;for(const k in I)s+=invCap(b,k)*RES[k].v*1.25;return Math.round(s)};
// 6.07: dry=true rechnet nur (für die Schätzung im Marktpanel); save = was die Betriebe gegenüber dem direkten Händlerkauf sparen
function marketBuy(dry){let local=0,trade=0,miss=0,save=0;const want={},res={};
 for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;const inv=dry?{...(b.inv||{})}:(b.inv=b.inv||{});let fund=b.fund||0;
  for(const k in I){let def=Math.max(0,invCap(b,k)-(inv[k]||0));if(def<.5)continue;want[k]=(want[k]||0)+def;const have=(res[k]??(S.res[k]||0));
   const loc=Math.min(def,have,fund/RES[k].v);if(loc>0){inv[k]=(inv[k]||0)+loc;res[k]=have-loc;if(!dry)S.res[k]-=loc;const p=loc*RES[k].v;fund-=p;if(!dry)S.pts+=p;local+=p;save+=loc*RES[k].v*(TRADER_DIRECT-1);def-=loc}
   const tr=Math.min(def,fund/(RES[k].v*TRADER));if(tr>0){inv[k]=(inv[k]||0)+tr;const p=tr*RES[k].v*TRADER;fund-=p;trade+=p;save+=tr*RES[k].v*(TRADER_DIRECT-TRADER);def-=tr}
   if(def>.5)miss+=def}if(!dry)b.fund=fund}
 return{local:Math.round(local),trade:Math.round(trade),miss:Math.round(miss),save:Math.round(save),want}}
// Ohne Markt: Betriebe mit fast leerem Lager bestellen bei fremden Händlern, deutlich teurer (das Geld geht aus dem Dorf)
function traderRestock(){let spent=0,n=0;for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec||inputAvail(b)>=.35)continue;b.inv=b.inv||{};b.fund=b.fund||0;let any=0;
 for(const k in I){const def=Math.max(0,invCap(b,k)-(b.inv[k]||0));const q=Math.min(def,b.fund/(RES[k].v*TRADER_DIRECT));if(q>=.5){b.inv[k]=(b.inv[k]||0)+q;const p=q*RES[k].v*TRADER_DIRECT;b.fund-=p;spent+=p;any=1}}if(any){n++;b.trd=(b.trd||0)+1}}
 if(n)news(`${n} ${n===1?'Betrieb hat':'Betriebe haben'} Rohstoffe direkt bei fremden Händlern bestellt, für ${Math.round(spent)} Punkte. Auf dem Markt wäre es günstiger gewesen.`);return{spent:Math.round(spent),n}}
function supplyInfo(){const need={};let fund=0,low=0;for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;fund+=b.fund||0;if(inputAvail(b)<1)low++;for(const k in I)need[k]=(need[k]||0)+Math.max(0,invCap(b,k)-((b.inv||{})[k]||0))}return{need,fund:Math.round(fund),low}}

function fixApts(){for(const h of S.b){if(DB(h).kind!=='house')continue;const dw=dwellers(h);if(dw.every(p=>p.apt!=null))continue;const cs=aptCaps(h),cnt=cs.map(()=>0),fams={};
 for(const p of dw)(fams[p.fam]=fams[p.fam]||[]).push(p);for(const g of Object.values(fams)){let i=cs.findIndex((c,k)=>cnt[k]+g.length<=c);if(i<0)i=0;for(const p of g){p.apt=i;cnt[i]++}}}
 for(const p of S.p){if(p.apt==null)p.apt=0;if(p.kid&&ageOf(p)>=16)p.kid=false}}

// Treffpunkte heben jeden Tag die Laune, je nach Jahreszeit unterschiedlich stark
function meetBonus(){let s=0;for(const b of S.b){const d=DB(b);if(d.kind!=='meet'||d.ground||!built(b)||!staffed(b))continue;s+=.05*(d.sea||[1,1,1,1])[SEA]}return Math.min(.3,s)}

function fmtP(v){v=Math.round((+v||0)*10)/10;if(Math.abs(v)>=1e4)return Math.round(v).toLocaleString(LANG==='en'?'en-GB':'de-DE');return(LANG==='en'?v.toFixed(1):v.toFixed(1).replace('.',','))}

// 6.67 (Finn): bestehende Dörfer einmal korrigieren (vor rebuildNet, damit nichts als abgehängt gelöscht wird).
// Hügel-Felsen werden wegräumbare Felsen. Wege, die seitlich an eine Brücke stießen, bekommen einen Anschluss am nächsten Brückenende; der seitliche Stummel verschwindet.
function landFix667(){if(!S.mRk){for(let i=0;i<NN;i++)if(ELEV[i]===1&&!OCC[i])hillRock(i);S.mRk=1}
 if(S.mBrS)return;S.mBrS=1;
 const nbs=i=>{const o=[],x=tX(i),y=tY(i);for(const[a,b]of NB){if(!inMap(x+a,y+b))continue;const n=ix(x+a,y+b);if((ROAD[n]||PLZ[n])&&!brSide(i,n))o.push(n)}return o},
  sideOf=i=>{const x=tX(i),y=tY(i);for(const[a,b]of NB){if(!inMap(x+a,y+b))continue;const n=ix(x+a,y+b);if(BRIDGE[n]&&brSide(i,n))return n}return-1},
  grp=s=>{const m=new Uint8Array(NN),q=[s];m[s]=1;for(let k=0;k<q.length;k++)for(const n of nbs(q[k]))if(!m[n]){m[n]=1;q.push(n)}return m};
 const sides=[];for(let i=0;i<NN;i++)if((ROAD[i]||PLZ[i])&&!BRIDGE[i]&&!TT[i]&&sideOf(i)>=0)sides.push(i);
 for(const s0 of sides){const k=sideOf(s0);if(k<0)continue;const r=bridgeRun(k),L=r.t.length,e0=[r.sx-r.ax,r.sy-r.ay],e1=[tX(r.t[L-1])+r.ax,tY(r.t[L-1])+r.ay],x=tX(s0),y=tY(s0);
  const ends=[e0,e1].filter(e=>passable(e[0],e[1])||inMap(e[0],e[1])&&walkable(ix(e[0],e[1]))).sort((p,q)=>Math.abs(p[0]-x)+Math.abs(p[1]-y)-Math.abs(q[0]-x)-Math.abs(q[1]-y));
  const m=grp(s0);if(ends.some(e=>m[ix(e[0],e[1])]))continue;for(const e of ends){const j=ix(e[0],e[1]);if(route(e,m)){if(!ROAD[j]&&!PLZ[j])ROAD[j]=1;break}}}
 const ents=new Set(S.b.filter(b=>b.ent&&inMap(b.ent[0],b.ent[1])).map(b=>ix(b.ent[0],b.ent[1])));let q=sides.map(i=>[i,0]);
 while(q.length){const[i,d]=q.pop();if(d>2||ROAD[i]!==1||BRIDGE[i]||TT[i]||ents.has(i)||PLZ[i])continue;const nb=nbs(i);if(nb.length>1)continue;ROAD[i]=0;for(const k of nb)q.push([k,d+1])}}
