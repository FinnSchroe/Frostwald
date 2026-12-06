// Kindergarten und Schule (unter 10) gehen werktags bis 16:30, ältere Schulkinder bis 14 Uhr
const instEnd=p=>ageFr(p)<10?16.5:14;
// Die Kindergruppe läuft, solange die Eltern der betreuten Kinder arbeiten: ab kurz vor dem ersten Arbeitsbeginn bis kurz nach dem letzten Feierabend
let GWK='',GWV=new Map();
// Jedes Kind ist in der Gruppe, solange seine eigenen Eltern arbeiten; die Aufsicht so lange, wie noch ein Kind da ist
function grpWins(dow){const C=careCalcC(dow),k=CCK+':'+dow;if(k===GWK)return GWV;GWK=k;GWV=new Map();
 for(const[kid,c]of C.by){if(c.how!=='gruppe'||!c.p)continue;const k2=S.p.find(q=>q.id===kid);if(!k2)continue;const hm=byId(k2.home);let s=99,e=-1;
  if(hm)for(const q of aptMem(hm,k2.apt||0)){if(q.kid||q.id===c.p.id||!worksOn(q,dow,C.st))continue;const[a,b]=jobHrs(q);s=Math.min(s,a-.35);e=Math.max(e,b+.35)}
  const w=e<0?[8,16.5]:[clamp(s,5.5,9),clamp(e,13,19.5)];GWV.set('k'+kid,w);const cw=GWV.get('c'+c.p.id);GWV.set('c'+c.p.id,cw?[Math.min(cw[0],w[0]),Math.max(cw[1],w[1])]:w.slice())}
 return GWV}
function grpWin(cid,dow){return grpWins(dow).get('c'+cid)||[8,16.5]}
function grpKidT(p,g,home){const h=g%24,dow=Math.floor(g/24)%7,a=ageFr(p,g);if(!p.kid||a>=10||p.sick||!needsCare(p,dow))return null;const W=kidGrpWin(p,dow);if(!W||h<W[0]||h>=W[1])return null;const dh=dutyHome(p,dow);if(!dh||!dh.ent||dh===home)return null;
 const cid=careCalcC(dow).by.get(p.id).p.id,dark=h<SUNT[SEA][0]-.3||h>=SUNT[SEA][1]+.2;if(a<3||badWx(g)||dark)return{key:'v'+dh.id,tile:dh.ent,hide:true,host:[cid]};return{key:'play'+dh.id,tile:dh.ent,anim:'play',roam:yardSpots(dh,true),host:[cid]}}
function kidGrpWin(p,dow){const c=careCalcC(dow).by.get(p.id);return c&&c.how==='gruppe'&&c.p&&!c.p.sick?grpWins(dow).get('k'+p.id)||null:null}
function kidTarget(p,g,home){const h=g%24,dow=Math.floor(g/24)%7,a=ageFr(p,g),bad=badWx(g);
 if(a<10){const ki=kidInst(p,g);if(ki)return ki}else if(dow<5&&h>=8&&h<14&&CSC.has(p.id)&&!holOffDow(dow)){const s=byId(CAREB.get(p.id));if(s&&s.ent)return{key:'s',tile:s.ent,hide:true}}
 {const gt=grpKidT(p,g,home);if(gt)return gt}
 if(a<3||bad)return null;const pl=S.b.find(b=>b.type==='spielplatz'&&built(b)&&staffed(b));
 if(pl&&a>=3&&a<10&&plDay(p,g)){const ad=plAdult(p,g);if(ad)return{key:'pl'+pl.id,tile:pl.ent,anim:'play',roam:workSpots(pl)}}
 if(h>=8.5&&h<16.5){if(pl&&a>=10&&h>=14&&hsh(p.id,Math.floor(g/24))<.45)return{key:'pl'+pl.id,tile:pl.ent,anim:'play',roam:workSpots(pl)};
  if(home&&home.ent&&(a>=10||kidSeen(p,g,home)))return{key:'play'+home.id,tile:home.ent,anim:'play',roam:yardSpots(home,true)}}
 return null}
// Kleine Kinder spielen nur draußen, wenn ein Erwachsener vom Haushalt auch draußen ist oder die Aufsicht der Gruppe hier ist
// Spielplatz am Wochenende: kleinere Kinder gehen mit einem Elternteil hin, das an dem Tag frei hat
function plDay(p,g){const d=Math.floor(g/24),dow=d%7,h=g%24;if(dow<5||badWx(g))return false;if(!(h>=10&&h<11.8||h>=14.5&&h<16.8))return false;return hsh(p.fam||p.id,d*3+(h<12?1:2))<.4}
function plAdult(p,g){const home=byId(p.home);if(!home)return null;const dow=Math.floor(g/24)%7;return aptMem(home,p.apt||0).find(q=>!q.kid&&!isTeen(q)&&!q.sick&&!worksOn(q,dow,CARE)&&!dutyOn(q,dow))||null}
{const o=targetOf;targetOf=function(p,g){const hh=g%24;if(!p.kid&&Math.floor(g/24)%7>=5&&(hh>=10&&hh<11.8||hh>=14.5&&hh<16.8)&&!isTeen(p)){const home=byId(p.home),pl=home&&S.b.find(b=>b.type==='spielplatz'&&built(b)&&staffed(b));if(pl&&pl.ent){for(const k of aptMem(home,p.apt||0))if(k.kid&&ageFr(k,g)>=3&&ageFr(k,g)<10&&plDay(k,g)&&plAdult(k,g)===p)return{key:'pl'+pl.id,tile:pl.ent,anim:'chat',roam:workSpots(pl)}}}return o(p,g)}}
function kidSeen(p,g,home){const ai=p.apt||0;for(const q of aptMem(home,ai)){if(q.kid||isTeen(q))continue;const a=A.get(q.id);if(a&&!a.hide&&a.key&&(a.key.startsWith('y')||a.key.startsWith('cy')||a.key==='play'+home.id))return true}
 const dow=Math.floor(g/24)%7;return grpHosts(dow).has(home.id)}
// Aufsichtsperson der Kindergruppe ist tagsüber mit den Kindern draußen am Haus
function carerTarget(p,g,home){const h=g%24,dow=Math.floor(g/24)%7;if(p.kid||h<5.5||h>=19.5||!home||!home.ent)return null;
 const C=careCalcC(dow),isCarer=C.car.has(p.id),sickStay=C.sic.has(p.id);
 if(sickStay)return{key:'h'+home.id,tile:home.ent,hide:true};
 if(isCarer){const W=grpWin(p.id,dow);if(h>=W[0]&&h<W[1]){const dark=h<SUNT[SEA][0]-.3||h>=SUNT[SEA][1]+.2;return badWx(g)||dark?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'cy'+home.id,tile:home.ent,anim:'chat',roam:yardSpots(home,true)}}}
 if(h<8.5||h>=16.5)return null;
 if(dutyOn(p,dow))return{key:'h'+home.id,tile:home.ent,hide:true};
 if(CARE&&CARE.has(p.id))return{key:'h'+home.id,tile:home.ent,hide:true};return null}
function eduWeek(){for(const p of S.p){const a=ageFr(p);if(a>=18||a<2.5)continue;if(CSC.has(p.id))p.edw=(p.edw||0)+1;else if(CKG.has(p.id))p.edw=(p.edw||0)+.5}}
function comeOfAge(p){const e=p.edw||0;p.ql=e>=450?3:e>=250?2:e>=80?1:0;news(`${pName(p)} ist volljährig. ${['Ohne Schulbildung','Mit etwas Schulbildung','Mit solider Schulbildung','Mit sehr guter Bildung'][p.ql]} geht es ins Arbeitsleben.`)}
const qualOf=p=>{if(p.ql==null){if(p.kid||ageOf(p)<18)return 0;p.ql=Math.floor(hsh(p.id||1,43)*2.6)}return p.ql};
const QW=['keine','einfache','solide','sehr gute'];
const aptOf=(p,t)=>{let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))%997;return clamp(.2+.6*hsh(p.id||1,h)+(t===p.fav?.25:0),0,1)};
const jobFit=(p,b)=>.82+.22*aptOf(p,b.type)+.06*qualOf(p);
const dots3=v=>v>=.75?'●●●':v>=.5?'●●○':v>=.25?'●○○':'○○○';
// Kindergruppen aufräumen, alte Gruppen (Familien-Rotation) übernehmen
function kgFix(){S.kgroups=S.kgroups||[];for(const gr of S.kgroups){if(!gr.duty){gr.duty=[0,1,2,3,4,5,6].map(d=>{const f=gr.fams[((gr.rota||[])[d]||0)%Math.max(1,gr.fams.length)],ad=parentsOf(f);const fr=ad.filter(p=>!jobDay(p,d));return(fr[0]||null)&&fr[0].id});delete gr.rota}}kgBump()}
function groupWeek(){let ch=false;for(const gr of S.kgroups||[]){const n0=gr.fams.length;gr.fams=gr.fams.filter(f=>youngKids(f).length);if(gr.fams.length!==n0){ch=true;if(gr.fams.length)news('Eine Familie verlässt die Kindergruppe: Ihre Kinder sind jetzt groß genug.')}
  const hs=helpersOf(gr).map(x=>x.p.id);gr.duty=(gr.duty||[]).map(id=>id&&hs.includes(id)?id:null);
  if(gr.fams.length<2)continue;
  const ad=helpersOf(gr).map(x=>x.p);if(ad.length<2)continue;const a=ad[(rnd()*ad.length)|0],b=ad[(rnd()*ad.length)|0];if(a===b||a.partner===b.id)continue;
  if(rnd()<.18*frShy(a)&&befriend(a,b)){news(`${a.first} und ${b.first} sind über die Kindergruppe Freunde geworden.`)}
  else if(rnd()<.05&&typeof startFight==='function')startFight(a,b,1,'die Kindergruppe')}
 const n1=(S.kgroups||[]).length;S.kgroups=(S.kgroups||[]).filter(g=>g.fams.length>=1);if(S.kgroups.length!==n1)news('Eine Kindergruppe hat sich aufgelöst: Die Kinder sind groß geworden.');kgBump()}
function startFight(a,b,str,why){if(fighting(a)||fighting(b))return;const W=curW();S.fights=S.fights||[];S.fights.push({a:a.id,b:b.id,str,ctx:'freunde',why,job:null,until:W+1+(rnd()*2|0)});a.sat=clamp(a.sat-5,0,100);b.sat=clamp(b.sat-5,0,100);news(`${a.first} und ${b.first} streiten über ${why}.`)}

// ===================== Garten am Haus (Außen einrichten) und Abort =====================
const YARD={feuerstelle:{n:'Feuerstelle',p:20,d:'Abends sitzt die Familie am Feuer.',kid:0},teich:{n:'Gartenteich',p:45,d:'Ein kleiner Teich mit Seerosen.',kid:0},
 gemuesebeet:{n:'Gemüsebeet',p:18,d:'Kohl, Bohnen und Salat für die Küche.',kid:0},sauna:{n:'Sauna',p:90,d:'Eine kleine Holzsauna, im Winter beliebt.',kid:0},
 schaukel:{n:'Schaukel',p:25,d:'Zwischen zwei Pfosten, für die Kinder.',kid:1},sandkasten:{n:'Sandkasten',p:15,d:'Mit Eimer und Schaufel.',kid:1},
 wippe:{n:'Wippe',p:20,d:'Für zwei Kinder.',kid:1},baumhaus:{n:'Baumhaus',p:60,d:'In einer alten Linde, mit Strickleiter.',kid:1},
 rutsche:{n:'Rutsche',p:35,d:'Holzrutsche mit Leiter.',kid:1,care:1},kletter:{n:'Klettergerüst',p:40,d:'Aus Rundhölzern, zum Klettern und Hangeln.',kid:1,care:1},reck:{n:'Turnreck',p:22,d:'Eine Eisenstange zwischen zwei Pfosten, zum Turnen.',kid:1,care:1},bank:{n:'Gartenbank',p:12,d:'Zum Ausruhen und Zuschauen.',kid:0},
 hochsitz:{n:'Hochsitz',p:0,d:'Hochsitz der Jägerei am Waldrand.',kid:0,hide:1}};
const yPrice=k=>Math.round(YARD[k].p*priceI());
let YSET=new Map(),YVER='';
function yardIdx(){const v=S.b.map(b=>b.yard?b.id+':'+b.yard.length:'').join();if(v===YVER)return YSET;YVER=v;YSET=new Map();for(const h of S.b)for(const y of h.yard||[])YSET.set(ix(y.x,y.y),{h,y});return YSET}
const yardAt=i=>yardIdx().get(i);
function yardOK(h,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const d=DB(h);if(isCare(h)){const i=ix(x,y);if(!fenceTiles(h).tiles.has(i))return'Nur innerhalb des Hofzauns.';if(TREE[i])return'Hier steht ein Baum. Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';return''}if(x<h.x-2||y<h.y-2||x>=h.x+d.w+2||y>=h.y+d.h+2)return'Nur direkt am Haus (bis 2 Felder entfernt).';
 const i=ix(x,y);if(OCC[i])return'Hier steht ein Gebäude.';if(ROAD[i])return'Nicht auf den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Hier steht ein Baum. Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';return''}
function yardSuggest(h){const d=DB(h),F=h.fence&&typeof fenceTiles==='function'?fenceTiles(h).tiles:null,e=h.ent;let best=null,bs=1e9;
 for(let y=h.y-4;y<h.y+d.h+4;y++)for(let x=h.x-4;x<h.x+d.w+4;x++){if(!inMap(x,y)||yardOK(h,x,y))continue;const i=ix(x,y);let s=rectDist(h,x,y)*2+(F&&!F.has(i)?6:0)+(e&&Math.abs(e[0]-x)+Math.abs(e[1]-y)<=1?4:0)+hsh(x*5+1,y*3+2);if(s<bs){bs=s;best=[x,y]}}return best}
function yardSpots(h,kid){const s=[];for(const y of h.yard||[])if(!YARD[y.t].hide&&!!YARD[y.t].kid===!!kid){s.push([y.x+.5,y.y+.65]);if(kid)s.push([y.x+.5,y.y+.65],[y.x+.5,y.y+.65])}if(kid||!s.length)for(const q of homeSpots(h))s.push(q);return s}
function yardBonus(h){return Math.min(.12,.03*(h.yard||[]).filter(y=>!YARD[y.t].hide).length)+[0,.05,.12][h.klo||0]}
const KLO=[{n:'Plumpsklo',d:'Ein Holzhäuschen mit Herz in der Tür.',p:0},{n:'Abort mit Kalkgrube',d:'Gemauerte Grube, sauberer und riecht weniger. Etwas seltener krank.',p:35},{n:'Wasserklosett',d:'Mit Spülkasten und Rohr. Deutlich seltener krank.',p:110,req:'schmiede'}];
function adultYard(p,g,home){const h=g%24;if(!home||!home.yard||!home.yard.length||h<18||h>=21||p.kid||badWx(g))return null;const ys=home.yard.filter(y=>!YARD[y.t].kid&&(y.t!=='sauna'||SEA===0||SEA===3)&&(y.t==='sauna'||SEA!==0));
 if(!ys.length||hsh(p.id,Math.floor(g/24)+5)>.45)return null;return{key:'y'+home.id,tile:home.ent,anim:'chat',roam:ys.map(y=>[y.x+.5,y.y+.75])}}
// Kinder, deren Eltern gerade zu Besuch sind, spielen im Garten der Gastgeber
function visitKid(p,g){if(p.kid&&ageFr(p,g)>=6&&ageFr(p,g)<12&&!badWx(g)){
  // nachmittags zu Kindern befreundeter Familien mit Spielsachen
  const h=g%24,day=Math.floor(g/24);if(h>=14&&h<16.5&&hsh(p.id,day*3)<.3){const par=S.p.find(q=>!q.kid&&q.home===p.home);if(par)for(const fid of par.friends||[]){const f=S.p.find(q=>q.id===fid),b=f&&byId(f.home);if(b&&b.ent&&b.id!==p.home&&(b.yard||[]).some(y=>YARD[y.t].kid)&&S.p.some(q=>q.kid&&q.home===b.id))return{key:'vk'+b.id,tile:b.ent,anim:'play',roam:b.yard.filter(y=>YARD[y.t].kid).map(y=>[y.x+.5,y.y+.65]),host:S.p.filter(q=>q.kid&&q.home===b.id).map(q=>q.id)}}}}
 return null}

// ===================== Meer und Hafen =====================
const SEAN={sw:[0,1],se:[1,0],nw:[-1,0],ne:[0,-1]};
function seaV(x,y){const d=S.seaDir;if(!d)return -99;const ph=S.ph||0,w=(a)=>Math.sin(a*.23+ph)*1.2+vn((S.seed||1)+12,a,a*.5,6)*2.4;
 return d==='sw'?y-(N-7)-w(x):d==='se'?x-(N-7)-w(y):d==='nw'?6-x-w(y):6-y-w(x)}
let SEAB=null,SEAK='';
function seaBand(){const k=GX0+','+GY0+','+GW+','+GH+','+S.seaDir;if(SEAB&&SEAK===k)return SEAB;SEAK=k;SEAB=new Float32Array(NN);for(let i=0;i<NN;i++)SEAB[i]=seaV(tX(i),tY(i));return SEAB}
const isBeach=i=>{const v=seaBand()[i];return v<0&&v>=-1.8&&!TT[i]};
function pickSeaDir(){if(S.seaDir!==undefined)return;const nb=S.nb||{};S.seaDir=['sw','se','nw','ne'].find(d=>nb[d]==null)||null}
function seaify(){if(!S.seaDir||S.seaOK===S.seaDir)return;S.seaOK=S.seaDir;SEAB=null;const sb=seaBand();
 for(let i=0;i<NN;i++){const v=sb[i];if(v>=0){if(OCC[i]||ROAD[i]||PLZ[i])continue;TT[i]=4;ELEV[i]=0;TREE[i]=0;BRIDGE[i]=0}else if(v>=-1.8){if(!OCC[i]){ELEV[i]=0;if(TREE[i]&&TREE[i]!==4)TREE[i]=0}}}}
const nearSea=(x,y,w,h)=>{for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)if(inMap(x+i,y+j)&&TT[ix(x+i,y+j)]===4)return true;return false};
// Boote: fahren morgens hinaus, fischen draußen und kommen am Nachmittag zurück
function boatsOf(b){const g=S.simGh!=null?gNow():gNow(),h=g%24,dow=Math.floor(g/24)%7,ws=workers(b).filter(p=>worksOn(p,dow,CARE)).length;
 const nb=Math.min(3,Math.ceil(ws/2),1+S.b.filter(x=>x.type==='bootsbauer'&&built(x)).length);const st=S.b.filter(x=>x.type==='steg'&&built(x)).sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y))[0];
 const n=SEAN[S.seaDir]||[0,1],base=st?[st.x+.5+n[0]*1.6,st.y+.5+n[1]*1.6]:[b.x+1.5+n[0]*2.5,b.y+1+n[1]*2.5],o=[];const tot=Math.max(nb,1+S.b.filter(x=>x.type==='bootsbauer'&&built(x)).length,1);
 for(let k=0;k<tot;k++){const side=[-n[1],n[0]],dock=[base[0]+side[0]*(k-.5)*.9,base[1]+side[1]*(k-.5)*.9];let p=dock,mv=0,out=k<nb&&h>=7.3&&h<17.4;
  if(out){let dist=4+k*1.4,far;for(;dist>1.5;dist-=.5){far=[dock[0]+n[0]*dist+side[0]*Math.sin(k*2.1)*2.5,dock[1]+n[1]*dist+side[1]*Math.sin(k*2.1)*2.5];const fx=Math.floor(far[0]),fy=Math.floor(far[1]);if(inMap(fx-1,fy-1)&&inMap(fx+1,fy+1)&&TT[ix(fx,fy)]===4)break}
   if(h<9){const f=clamp((h-7.3)/1.7,0,1);p=lerp(dock,far,f);mv=1}else if(h>=16){const f=clamp((h-16)/1.4,0,1);p=lerp(far,dock,f);mv=1}else{const a=g*.4+k*2;p=[far[0]+Math.cos(a)*.4,far[1]+Math.sin(a)*.4]}}
  o.push({x:p[0],y:p[1],out,mv,k})}return o}
function drawBoat(c,x,y,t,k,out){const bob=Math.sin(t*2+k)*1.2;c.save();c.translate(x,y+bob);el(c,0,4,16,4,'rgba(255,255,255,.35)',false);
 c.beginPath();c.moveTo(-15,-2);c.lineTo(15,-2);c.lineTo(10,5);c.lineTo(-10,5);c.closePath();c.fillStyle='#8a5236';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[-14,0],[14,0],'#d9b26a',LW*.8);
 ln(c,[0,-2],[0,-26],OUT,LW*1.4);c.beginPath();c.moveTo(1,-25);c.lineTo(13,-5);c.lineTo(1,-5);c.closePath();c.fillStyle=k%2?'#efe6d0':'#d9b8a0';c.fill();c.strokeStyle=OUT;c.stroke();
 if(out){el(c,-6,-6,2.6,2.6,'#f2c9a5');el(c,-6,-8.5,3,1.4,'#e0c27a');el(c,-9,-5,2.4,2.4,'#f2c9a5')}c.restore()}
function drawSteg(c,b,cx,cy,t){const P=isoP(cx,cy),n=SEAN[S.seaDir]||[0,1],lo=[-.4,-.4],hi=[.4,.4];if(n[0]>0)hi[0]+=1.9;if(n[0]<0)lo[0]-=1.9;if(n[1]>0)hi[1]+=1.9;if(n[1]<0)lo[1]-=1.9;
 const pts=[[lo[0],lo[1]],[hi[0],lo[1]],[hi[0],hi[1]],[lo[0],hi[1]]];for(const[a,bb]of[[lo[0]+.08,lo[1]+.08],[hi[0]-.08,lo[1]+.08],[hi[0]-.08,hi[1]-.08],[lo[0]+.08,hi[1]-.08]]){const q=P(a,bb,4);ln(c,[q[0],q[1]+9],q,OUT,LW*2.4);ln(c,[q[0],q[1]+9],q,'#6a4126',LW*1.2)}
 pf(c,pts.map(([a,bb])=>P(a,bb,4)),SNO()?'#eef3fa':'#a8784e');const along=n[0]?0:1;for(let k=1;k<14;k++){const f=k/14;if(along){const y=lo[1]+(hi[1]-lo[1])*f;ln(c,P(lo[0],y,4),P(hi[0],y,4),'rgba(70,40,20,.35)',LW*.6)}else{const x=lo[0]+(hi[0]-lo[0])*f;ln(c,P(x,lo[1],4),P(x,hi[1],4),'rgba(70,40,20,.35)',LW*.6)}}
 const e=P(lo[0]+(hi[0]-lo[0])*(n[0]>0?.85:n[0]<0?.15:.5),lo[1]+(hi[1]-lo[1])*(n[1]>0?.85:n[1]<0?.15:.5),4);cyl(c,e[0],e[1],3,5,'#7a4b2e','#5a3424')}
function drawLighthouse(c,cx,cy,t,lit,L){const P=isoP(cx,cy),b=P(0,0,0);el(c,b[0],b[1],14,7,'#9aa0ad');for(let k=0;k<5;k++){const r0=11-k*1.2,r1=11-(k+1)*1.2;pf(c,[[b[0]-r0,b[1]-k*14],[b[0]+r0,b[1]-k*14],[b[0]+r1,b[1]-(k+1)*14],[b[0]-r1,b[1]-(k+1)*14]],k%2?'#f6f2ea':'#c4442e')}
 const tp=[b[0],b[1]-70];pf(c,[[tp[0]-7,tp[1]],[tp[0]+7,tp[1]],[tp[0]+7,tp[1]-10],[tp[0]-7,tp[1]-10]],'#ffe9a0');pf(c,[[tp[0]-9,tp[1]-10],[tp[0]+9,tp[1]-10],[tp[0],tp[1]-20]],'#2b2238');
 if(lit>.05){const a=t*1.4,dx=Math.cos(a)*140,dy=Math.sin(a)*40;c.save();c.globalAlpha=.25*lit;c.fillStyle='#fff3c0';c.beginPath();c.moveTo(tp[0],tp[1]-5);c.lineTo(tp[0]+dx-dy*.3,tp[1]-5+dy-18);c.lineTo(tp[0]+dx+dy*.3,tp[1]-5+dy+18);c.closePath();c.fill();c.restore();if(L)L.push([tp[0],tp[1]-5,60,lit,'#fff0b0'])}}

// ---------- Zeichnen: Gartendinge und Abort ----------
function drawYard(c,t0,x,y,t,lit,L){const SN=SNO(),P=isoP(x,y);if(t0==='hochsitz'){drawHochsitz(c,x,y,t);return}
 if(t0==='feuerstelle'){el(c,x,y,9,4,'#8a8494');for(let k=0;k<6;k++){const a=k/6*6.283;el(c,x+Math.cos(a)*8,y+Math.sin(a)*3.5,2.4,1.6,'#9aa0ad')}const ev=(gNow()%24)>=17.5;if(ev&&!SN){const f=Math.sin(t*9)*1.5;c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(x-5,y);c.quadraticCurveTo(x,y-14-f,x+5,y);c.fill();c.fillStyle='#ffd56a';c.beginPath();c.moveTo(x-2.5,y);c.quadraticCurveTo(x,y-8-f,x+2.5,y);c.fill();if(L)L.push([x,y-5,70,.9,'#ffa050'])}else{ln(c,[x-4,y],[x+4,y-1],'#5a3424',LW*1.6)}}
 else if(t0==='teich'){c.beginPath();c.ellipse(x,y,15,6,0,0,6.283);c.fillStyle=SN?'#d6ecf8':'#5a8cbd';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();if(!SN){el(c,x-5,y-1,3,1.3,'#5f9a46',false);el(c,x+4,y+1,2.4,1.1,'#5f9a46',false);el(c,x+4,y,1,1,'#f6f2f2',false)}}
 else if(t0==='gemuesebeet'){pf(c,[P(-.4,-.4,0),P(.4,-.4,0),P(.4,.4,0),P(-.4,.4,0)],SN?'#eef3fa':'#8a5a36');if(!SN&&SEA!==0)for(let i=0;i<3;i++)for(let j=0;j<3;j++){const q=P(-.25+i*.25,-.25+j*.25,0);el(c,q[0],q[1]-2,3,2.4,SEA===3?'#8cc0a8':'#6aa84a',false)}}
 else if(t0==='sauna'){box(c,P,-.4,-.35,.4,.35,0,16,null,'#8a5a38','#7a4b2e');pf(c,[P(-.45,-.4,16),P(.45,-.4,16),P(.45,.4,13),P(-.45,.4,13)],SN?'#f4f8fd':'#5a3a24');const ch=P(.2,-.2,18);ln(c,ch,[ch[0],ch[1]-8],OUT,LW*2.4);if((gNow()%24)>=17&&(SEA===0||SEA===3))for(let k=0;k<3;k++){const ph=(t*.4+k/3)%1;c.fillStyle=`rgba(255,255,255,${.5*(1-ph)})`;c.beginPath();c.arc(ch[0]+Math.sin(t+k)*3,ch[1]-10-ph*20,3+ph*4,0,6.283);c.fill()}}
 else if(t0==='schaukel'){const a=P(-.35,0,0),b=P(.35,0,0);for(const q of[a,b]){ln(c,q,[q[0],q[1]-22],OUT,LW*2.2);ln(c,q,[q[0],q[1]-22],'#7a4b2e',LW)}ln(c,[a[0],a[1]-22],[b[0],b[1]-22],'#7a4b2e',LW*1.6);const m=lerp(a,b,.5),sw=Math.sin(t*2.2)*4;ln(c,[m[0],m[1]-22],[m[0]+sw,m[1]-7],OUT,LW*.6);pf(c,[[m[0]+sw-4,m[1]-7],[m[0]+sw+4,m[1]-7],[m[0]+sw+4,m[1]-5],[m[0]+sw-4,m[1]-5]],'#c4442e')}
 else if(t0==='sandkasten'){pf(c,[P(-.4,-.4,0),P(.4,-.4,0),P(.4,.4,0),P(-.4,.4,0)],SN?'#f4f8fd':'#ecd9a0');box(c,P,-.42,.33,.42,.42,0,3,'#a8784e','#8a5a38','#7a4b2e');box(c,P,.33,-.42,.42,.42,0,3,'#a8784e','#8a5a38','#7a4b2e');if(!SN)el(c,x+3,y-1,2,2,'#d9473e')}
 else if(t0==='wippe'){const tl=Math.sin(t*1.6)*4,a=P(-.4,0,0),b=P(.4,0,0);pf(c,[[x-3,y],[x+3,y],[x,y-6]],'#7a4b2e');ln(c,[a[0],a[1]-6-tl],[b[0],b[1]-6+tl],OUT,LW*2.4);ln(c,[a[0],a[1]-6-tl],[b[0],b[1]-6+tl],'#2f6f8f',LW*1.3)}
 else if(t0==='baumhaus'){ln(c,[x,y],[x,y-30],OUT,LW*4);ln(c,[x,y],[x,y-30],'#6a4126',LW*2.4);const cols=SN?['#eef3fa','#dfe8f3']:SEA===3?['#d9792a','#c4442e']:['#4f8f3a','#5f9f46'];el(c,x,y-44,17,12,cols[0]);el(c,x-9,y-38,10,8,cols[1]);el(c,x+10,y-38,10,8,cols[1]);
  box(c,isoP(x,y-24),-.28,-.22,.28,.22,0,9,'#a8784e','#8a5a38','#7a4b2e');pf(c,[...[[-.32,-.26],[.32,-.26],[.32,.26],[-.32,.26]].map(([a,b])=>isoP(x,y-24)(a,b,9))],null);ln(c,[x+8,y-24],[x+8,y-2],'#c9a46a',LW*.7);ln(c,[x+11,y-24],[x+11,y-2],'#c9a46a',LW*.7)}}
 // Spielgeräte für Kindergarten und Schule
{const o=drawYard;drawYard=function(c,t0,x,y,t,lit,L,ex){if(!['rutsche','kletter','reck','bank'].includes(t0))return o(c,t0,x,y,t,lit,L,ex);const SN=SNO(),P=isoP(x,y),W='#a8784e',Wd='#7a4b2e',post=(q,h,col)=>{ln(c,q,[q[0],q[1]-h],OUT,LW*2.4);ln(c,q,[q[0],q[1]-h],col||W,LW*1.2)};
 if(t0==='rutsche'){const top=P(-.25,-.2,0),bot=P(.42,.3,0);post(P(-.38,-.32,0),20);post(P(-.12,-.32,0),20);post(P(-.38,-.08,0),20);post(P(-.12,-.08,0),20);
  box(c,P,-.4,-.34,-.1,-.06,18,20,SN?'#f4f8fd':'#c9a46a','#8a5a38','#7a4b2e');for(let k=0;k<4;k++){const q=P(-.42,-.2,4+k*4);ln(c,[q[0]-3,q[1]],[q[0]+3,q[1]],Wd,LW*.9)}
  pf(c,[P(-.1,-.3,19),P(-.1,-.1,19),P(.45,.4,1),P(.45,.2,1)],SN?'#e8eef6':'#c4442e');ln(c,P(-.1,-.3,21),P(.45,.2,3),OUT,LW*1.3);ln(c,P(-.1,-.1,21),P(.45,.4,3),OUT,LW*1.3)}
 else if(t0==='kletter'){const pts=[[-.35,-.35],[.35,-.35],[.35,.35],[-.35,.35]];for(const[a,b]of pts)post(P(a,b,0),22);for(const z of[7,14,21]){for(let k=0;k<4;k++){const[a,b]=pts[k],[a2,b2]=pts[(k+1)%4];ln(c,P(a,b,z),P(a2,b2,z),OUT,LW*1.8);ln(c,P(a,b,z),P(a2,b2,z),SN&&z===21?'#f4f8fd':'#c9a46a',LW*.9)}}
  for(let k=1;k<4;k++){ln(c,P(-.35+k*.175,-.35,21),P(-.35+k*.175,.35,21),'#c9a46a',LW*.9)}}
 else if(t0==='reck'){const a=P(-.38,0,0),b=P(.38,0,0);post(a,16,'#5a5662');post(b,16,'#5a5662');ln(c,[a[0],a[1]-15],[b[0],b[1]-15],OUT,LW*1.8);ln(c,[a[0],a[1]-15],[b[0],b[1]-15],'#c9ccd6',LW*.9);
  for(const q of[a,b])for(const s of[-1,1])ln(c,[q[0],q[1]-6],[q[0]+s*5,q[1]+2],'#5a5662',LW*.8)}
 else{box(c,P,-.38,-.1,.38,.1,4,5.5,SN?'#f4f8fd':'#a8784e','#8a5a38','#7a4b2e');box(c,P,-.38,.06,.38,.12,5.5,11,null,'#a8784e','#8a5a38');for(const a of[-.32,.32]){ln(c,P(a,0,0),P(a,0,4),OUT,LW*1.6)}}}}
