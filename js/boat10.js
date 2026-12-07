function decorMig(){if(S.decV>=1)return;S.decY=S.decY||{};for(const id of S.decor||[]){const d=DECOR.find(x=>x.id===id);if(d&&d.per)S.decY[id]=winterIdx()}S.decV=1}
function decorSeason(){if(!S.decor)return;const gone=[];S.decor=S.decor.filter(id=>{const d=DECOR.find(x=>x.id===id);if(d&&d.per&&SEA!==decS(d)&&((S.decY||{})[id]??-1)<nextY(decS(d))){gone.push(d);return false}return true});
 if(gone.length)news(LANG==='en'?`The season is over: decorations on the village square have been taken down (${gone.map(d=>tr(d.n)).join(', ')}). Next year you can put up new ones.`:`Die Saison ist vorbei: Schmuck auf dem Dorfplatz ist abgebaut (${gone.map(d=>d.n).join(', ')}). Im nächsten Jahr kannst du neuen aufstellen.`)}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{decorMig();decorSeason()}catch(e){console.error(e)}return r}}
// Belegung: Mitte = Brunnen. Jedes Ding bekommt ein eigenes Feld. Große Dinge (Karussell, Pavillon, Zirkuszelt) halten die Nachbarfelder frei.
// Umriss des Platzes: ist er (mit Erweiterungen) ein volles Rechteck, hängen Lampions und Laternen an dessen Rand, sonst am Grundplatz
function plazaBox(pz){const T=bTiles(pz);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of T){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1)}
 const set=new Set(T.map(([x,y])=>x+','+y));let full=true;for(let y=y0;y<y1&&full;y++)for(let x=x0;x<x1;x++)if(!set.has(x+','+y)){full=false;break}
 return full&&(x1-x0>3||y1-y0>3)?{x0,y0,x1,y1,big:1}:{x0:pz.x,y0:pz.y,x1:pz.x+3,y1:pz.y+3}}
function plazaPosts(pz){const B=plazaBox(pz),mx=(B.x0+B.x1)/2,my=(B.y0+B.y1)/2;return[[mx,B.y0+.05],[B.x1-.05,my],[mx,B.y1-.05],[B.x0+.05,my]]}
const PLK=[[-1,-1],[1,-1],[1,1],[-1,1]],PLE=[[0,-1],[1,0],[0,1],[-1,0]];const PLC={k:'',v:null};
function plazaLayout(pz){const g=gNow(),day=Math.floor(g/24),te=typeof tempActive==='function'&&tempActive(),fa=festActive(),hol=typeof holG==='function'&&holG(g),[mo]=mdOf(doyOf(g)),vis=S.decor.filter(decorOn);
 const k=[pz.id,pz.x,pz.y,(pz.ext||[]).length,vis.join(','),te?te.id:'',fa?S.fest.id+(S.fest.n||0):'',mo===4?'mai':'',hol&&hol.id==='jo'?'jo':''].join('|');if(PLC.k===k)return PLC.v;
 const cx=pz.x+1.5,cy=pz.y+1.5,key=(o)=>Math.floor(cx+o[0])+','+Math.floor(cy+o[1]),occ=new Set([key([0,0])]),obj=new Set(),half=new Set(),bigs=new Set(),pos=new Map();
 const ext=(pz.ext||[]).map(([x,y])=>[x+.5-cx,y+.5-cy]),nb=(o,L)=>L.map(([a,b])=>key([o[0]+a,o[1]+b]));
 // Jedes Ding hält rundum ein Feld Abstand zu allen anderen. Nur Marktstände dürfen nebeneinander stehen.
 const solid=new Set(),take=(id,list,_big,stall)=>{for(const o of list){const kk=key(o);if(occ.has(kk)||half.has(kk))continue;
   if(nb(o,[...PLE,...PLK]).some(n=>solid.has(n)||!stall&&obj.has(n)))continue;
   occ.add(kk);obj.add(kk);if(!stall)solid.add(kk);pos.set(id,o);return o}return null};
 if(te&&te.id==='eisbahn')for(const o of plazaBox(pz).big?[...PLE,...PLK]:PLE)occ.add(key(o));
 // Laternenpfähle stehen auf der Kante zwischen Randfeld und Erweiterung: das Feld dahinter bleibt frei
 if(vis.includes('laternen'))for(const[a,b]of plazaPosts(pz))half.add(Math.floor(a)+','+Math.floor(b));
 if(te&&te.id==='kegeln'){const side=[[-1,-1],[-1,0],[-1,1]].every(o=>!occ.has(key(o)))?-1:1;for(const y of[-1,0,1]){const kk=key([side,y]);occ.add(kk);obj.add(kk);solid.add(kk)}pos.set('temp',[side,0])}
 if(mo===4)take('mai',[[-1,1],...PLK,...PLE,...ext]);
 if(hol&&hol.id==='jo')take('fire',[[0,1],...PLE,...ext]);
 const ord=['karussell','pavillon','bude','tanne','erntekrone','schirm','eisfigur','kuerbis','blumen','schneemann'].filter(id=>vis.includes(id));
 // Außen zuerst: so passen auf einen vergrößerten Platz mehr Dinge mit Abstand. Der Christbaum steht möglichst hinten.
 const ch=o=>Math.max(Math.abs(o[0]),Math.abs(o[1])),ALL=[...PLK,...PLE,...ext],outer=back=>ALL.slice().sort((a,b)=>ch(b)-ch(a)||(back?(a[0]+a[1])-(b[0]+b[1]):(b[0]-b[1])-(a[0]-a[1])));
 if(te&&te.id==='zirkus')take('temp',outer(false));
 if(te&&te.id==='kasperle')take('temp',outer(false));
 if(vis.includes('tanne'))take('d:tanne',outer(true));
 for(const id of ord)if(id!=='tanne')take('d:'+id,outer(false));
 if(fa&&S.fest.id==='markttag'){const n=Math.max(2,Math.min(8,S.fest.n||3));for(let i=0;i<n;i++)take('st'+i,[...PLE,...ext,...PLK],0,1)}
 const hidden=ord.filter(id=>!pos.has('d:'+id));PLC.k=k;PLC.v={pos,occ,hidden};return PLC.v}
// PZOFF-Punkte (Maibaum, Johannisfeuer) folgen der Belegung
{const o=pzPt;pzPt=function(pz,k){try{const q=plazaLayout(pz).pos.get(k);if(q)return[pz.x+1.5+q[0],pz.y+1.5+q[1]]}catch(e){}return o(pz,k)}}
// Marktstand: Tisch mit Waren unter einer gestreiften Plane
function marketStall(c,x,y,k,lit,L){const P=isoP(x,y),cols=[['#b8433a','#f3e9d6'],['#2f6f8f','#f3e9d6'],['#3e7a52','#f3e9d6'],['#c08a1e','#f3e9d6']][k%4];
 box(c,P,-.24,-.16,.24,.16,0,10,'#c99a66','#a8784e','#8a5a38');
 const goods=[['#d9733a','#e8b84a','#c4442e'],['#8a5a38','#c9a46a','#e8dcc0'],['#6a9a4a','#a8c45a','#d9473e'],['#e8dcc0','#b0a090','#7a6a5a']][(k*7)%4];for(let i=0;i<4;i++){const q=P(-.15+i*.1,-.03+(i%2)*.07,10);el(c,q[0],q[1]-2,3,2.1,goods[i%3])}
 for(const[a,b]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]]){const p=P(a,b,0);ln(c,p,[p[0],p[1]-24],OUT,LW*1.4);ln(c,p,[p[0],p[1]-24],'#8a5a38',LW*.7)}
 for(let i=0;i<4;i++){const u0=i/4,u1=(i+1)/4,A=P(-.28+.56*u0,-.22,24),B=P(-.28+.56*u1,-.22,24),C2=P(-.28+.56*u1,.22,20),D2=P(-.28+.56*u0,.22,20);pf(c,[A,B,C2,D2],cols[i%2])}
 if(L&&lit>.05){const q=P(0,0,18);L.push([q[0],q[1],30,lit*.6,'#ffcf6a'])}}

// ---------- Dorfplatz-Eingänge: pro Seite (Richtung) nur ein Weg, der als Eingang an den Platz anschließt ----------
// Gemerkt in pz.pe[k] (k = Richtung vom Platz zum Weg, Index in NB). Fällt der Weg weg, rückt der nächste Weg an dieser Seite nach.
const PENT={v:-1,s:new Set()};
function plazaEnts(){if(PENT.v===netVer)return PENT.s;PENT.v=netVer;const out=new Set(),pz=plazaB();if(!pz){PENT.s=out;return out}
 pz.pe=pz.pe||{};const T=bTiles(pz),P=new Set(T.map(([x,y])=>ix(x,y))),mx=T.reduce((s,t)=>s+t[0],0)/T.length,my=T.reduce((s,t)=>s+t[1],0)/T.length;
 for(let k=0;k<4;k++){const[a,b]=NB[k],cand=[];for(const[x,y]of T){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const r=ix(nx,ny);if(ROAD[r]&&!PLZ[r]&&!P.has(r))cand.push(r)}
  let e=pz.pe[k];if(!cand.includes(e)){e=cand.sort((p,q)=>(ROOTM&&ROOTM[q]?1:0)-(ROOTM&&ROOTM[p]?1:0)||Math.hypot(tX(p)-mx,tY(p)-my)-Math.hypot(tX(q)-mx,tY(q)-my))[0];if(e!=null)pz.pe[k]=e;else delete pz.pe[k]}
  if(e!=null)out.add(e*4+k)}
 PENT.s=out;return out}

// ---------- Einmalig: Eingangsfeld vor die gezeichnete Tür legen, fehlende Wegstücke kostenlos bauen ----------
function doorMig(){if(!S||S.doorV>=1)return;let n=0;for(const b of S.b){const d=DB(b);if(!b.ent||d.plaza||d.kind==='deco'||(b.face!=='L'&&b.face!=='R'))continue;const en=entOf(b.type,b.x,b.y,b.id,b.rot);if(!en)continue;if(en.e[0]!==b.ent[0]||en.e[1]!==b.ent[1]||en.face!==b.face){b.ent=en.e;b.face=en.face;n++}}
 S.doorV=1;if(n){rebuildNet();try{save()}catch(e){}}return n}
// 5.64: Gedrehte Häuser (Drehung 2 und 3) haben ihren Eingang wieder hinten. 5.63 hatte sie versehentlich nach vorne gelegt. Fehlende Wegstücke baut das Dorf kostenlos.
function doorMig2(){if(!S||S.doorV>=2)return;doorMig();let n=0;const r=rootTile(),M=r?comp(r):null;
 for(const b of S.b){const d=DB(b);if((b.rot||0)<2||!b.ent||d.plaza||d.kind==='deco')continue;const en=entOf(b.type,b.x,b.y,b.id,b.rot);if(!en||en.face!=='B')continue;
  if(en.e[0]!==b.ent[0]||en.e[1]!==b.ent[1]){b.ent=en.e;b.face=en.face;n++;if(M)try{const p=route(en.e,M,false);if(p)for(const i of p)M[i]=1}catch(e){}}}
 S.doorV=2;if(n){rebuildNet();try{save()}catch(e){}}return n}
{const o=initAdvance;initAdvance=function(...a){try{doorMig2()}catch(e){console.error(e)}return o.apply(this,a)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{doorMig2()}catch(e){}return r}}

// ---------- Klohäuschen: Plumpsklo und Abort stehen draußen am Haus, die Leute gehen wirklich hin ----------
// Immer draußen (Finn): Stufe 0 Plumpsklo (Bretter), 1 Abort mit Kalkgrube (gekalkt), 2 Torfstreuklosett (gemauert, Ziegeldach). Das erste Häuschen stellt das Spiel beim Hausbau hin, verschieben geht im Garten.
// r = Drehung (Tür vorne links, vorne rechts, hinten rechts, hinten links). Hinten sieht man die Rückwand mit Lüftungsloch.
function drawKloHut(c,P,x,y,lv,r){r=r||0;withRot(r,r>=2,()=>{const A=.19,Hh=17,SN=SNO(),wl=lv===2?'#c4583a':lv?'#ece6da':'#a8784e',wr=lv===2?'#9a4430':lv?'#ccc4b4':'#835a38';el(c,x+3,y+1.5,9,3.6,'rgba(70,95,150,.18)',false);
 box(c,P,-A,-A,A,A,0,Hh,null,wl,wr);if(!lv)for(let k=1;k<3;k++){const u=-A+k*A*2/3;ln(c,P(u,A,0),P(u,A,Hh),'rgba(40,20,10,.3)',LW*.5);ln(c,P(A,u,0),P(A,u,Hh),'rgba(40,20,10,.3)',LW*.5)}
 if(lv===2)for(let z=2.5;z<Hh;z+=3){ln(c,P(-A,A,z),P(A,A,z),'rgba(60,10,0,.25)',LW*.45);ln(c,P(A,-A,z),P(A,A,z),'rgba(60,10,0,.25)',LW*.45)}
 // Pultdach, hinten höher
 const rc=lv===2?'#59607a':lv?'#9a4a3a':'#6b5040',o=A+.05;pf(c,[P(-o,-o,Hh+4),P(o,-o,Hh+4),P(o,o,Hh),P(-o,o,Hh)],SN?'#f6f9fe':rc);pf(c,[P(-o,o,Hh),P(o,o,Hh),P(o,o,Hh-1.2),P(-o,o,Hh-1.2)],'#4a3426');pf(c,[P(A,-A,Hh),P(A,-A,Hh+3.6),P(A,A,Hh)],wr);
 if(BACK){const h0=P(0,A+.005,Hh-4);c.fillStyle='#2b2238';c.beginPath();c.moveTo(h0[0],h0[1]+1.6);c.bezierCurveTo(h0[0]-2.4,h0[1]-.3,h0[0]-1.2,h0[1]-2.1,h0[0],h0[1]-.8);c.bezierCurveTo(h0[0]+1.2,h0[1]-2.1,h0[0]+2.4,h0[1]-.3,h0[0],h0[1]+1.6);c.fill()}
 else{const d=[P(-.11,A+.005,0),P(.11,A+.005,0),P(.11,A+.005,13.5),P(-.11,A+.005,13.5)];pf(c,d,lv?'#7a5a3a':'#6a4126');const m=lerp(d[3],d[2],.5),hy=m[1]+3;c.fillStyle='#2b2238';c.beginPath();c.moveTo(m[0],hy+1.7);c.bezierCurveTo(m[0]-2.4,hy-.3,m[0]-1.2,hy-2.1,m[0],hy-.8);c.bezierCurveTo(m[0]+1.2,hy-2.1,m[0]+2.4,hy-.3,m[0],hy+1.7);c.fill();
  const k=lerp(d[0],d[2],.55);el(c,k[0]+2.2,k[1],.7,.7,'#e8b84a',false)}
 if(lv===2){const v=P(.1,-.1,Hh+3.2);ln(c,v,[v[0],v[1]-7],OUT,LW*2);ln(c,v,[v[0],v[1]-7],'#8a8494',LW*.9)}})}
// Wo die Leute stehen, wenn sie hineingehen: vor der Tür, je nach Drehung
const KLODOOR=[[.45,.9],[.9,.45],[.55,.1],[.1,.55]];
const kloDoorPt=k=>{const q=KLODOOR[(k.r||0)&3];return[k.x+q[0],k.y+q[1]]};
// Platz fürs Häuschen: ein Feld bis zwei Felder vom Haus, lieber direkt daneben und hinten, weg von Tür, Weg und Garten.
// o: {x,y,w,h,ent,self,block:Set (geplante Wegfelder),tree:true = Bäume zählen als frei (nur einmalig für bestehende Häuser)}
function kloFind(o){let best=null,bs=1e9;const e=o.ent,inH=(x,y)=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h;
 for(let y=o.y-2;y<o.y+o.h+2;y++)for(let x=o.x-2;x<o.x+o.w+2;x++){if(inH(x,y)||!inMap(x,y))continue;const i=ix(x,y);
  if(OCC[i]&&OCC[i]!==o.self||ROAD[i]||PLZ[i]||TT[i]||ELEV[i]||o.block&&o.block.has(i))continue;if(TREE[i]&&(!o.tree||TREE[i]===4))continue;
  const ya=yardAt(i);if(ya&&!(ya.h.id===o.self&&ya.y.t==='klohaus'))continue;if(e&&Math.abs(e[0]-x)+Math.abs(e[1]-y)<=1)continue;
  const dx=Math.max(o.x-x,0,x-(o.x+o.w-1)),dy=Math.max(o.y-y,0,y-(o.y+o.h-1)),far=Math.max(dx,dy)>1?5:0;
  const back=(y<o.y||x<o.x)?0:3,corner=dx&&dy?2:0,road=NB.some(([a,b])=>inMap(x+a,y+b)&&ROAD[ix(x+a,y+b)])?4:0,tr=TREE[i]?8:0;
  const sc=far+back+corner+road+tr+(e?-(Math.abs(e[0]-x)+Math.abs(e[1]-y))*.3:0)+hsh(x*3+1,y*7+(o.self||0))*.5;if(sc<bs){bs=sc;best=[x,y]}}return best}
function kloSpot(h,tree){const d=DB(h);return kloFind({x:h.x,y:h.y,w:d.w,h:d.h,ent:h.ent,self:h.id,tree})}
function kloOf(h){return(h.yard||[]).find(y=>y.t==='klohaus')||null}
let KLOFELL=0;
function kloEnsure(h,tree){const d=DB(h);if(d.kind!=='house'||!h.ent)return;h.yard=h.yard||[];let k=kloOf(h);
 if(k&&rectDist(h,k.x,k.y)>3){h.yard.splice(h.yard.indexOf(k),1);YVER='';k=null}
 if(!k){const sp=kloSpot(h)||(tree?kloSpot(h,true):null);if(sp){const i=ix(sp[0],sp[1]);if(TREE[i]){TREE[i]=0;KLOFELL++}h.yard.push({t:'klohaus',x:sp[0],y:sp[1]});YVER=''}}}
// Einmalregel (Finn): Bestehende Häuser ohne freien Platz bekommen kostenlos einen Baum gefällt. Danach nie mehr automatisch.
function kloAll(){if(!S)return;const mig=(S.kloV||0)<1;KLOFELL=0;for(const h of S.b)try{kloEnsure(h,mig)}catch(e){}if(mig){S.kloV=1;if(KLOFELL)news(KLOFELL===1?'Für ein Klohäuschen wurde ein Baum am Haus gefällt.':LANG==='en'?`${KLOFELL} trees next to houses were felled to make room for privy huts.`:`Für ${KLOFELL} Klohäuschen wurde je ein Baum am Haus gefällt.`)}}
{const o=placeB;placeB=function(...a){const b=o.apply(this,a);try{kloEnsure(b)}catch(e){}return b}}
{const o=moveB;moveB=function(b,...a){const r=o.call(this,b,...a);try{kloEnsure(b)}catch(e){}return r}}
{const o=initAdvance;initAdvance=function(...a){try{kloAll()}catch(e){console.error(e)}return o.apply(this,a)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{kloAll()}catch(e){}return r}}
// Wer zu Hause ist und aufs Klo muss, geht hinaus zum Häuschen und ist kurz darin verschwunden
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&t.hide&&p.home&&t.key==='h'+p.home&&kloAt(p,g)){const h=byId(p.home),k=h&&(h.klo||0)<2&&kloOf(h);if(k&&h.ent)return{key:'kl'+h.id,tile:h.ent,roam:[kloDoorPt(k)],klo:1}}}catch(e){}return t}}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);if(a&&typeof a.key==='string'&&a.key.startsWith('kl')){const h=byId(+a.key.slice(2)),lv=h&&h.klo||0,inn=kloIn(a),n=(gNow()%24)<5;return inn?['ist auf dem Plumpsklo','ist auf dem Abort','ist auf dem Torfklosett'][lv]||'ist auf dem Klo':n?'stolpert schlaftrunken zum Klo':'geht zum Klohäuschen'}return o(p)}}
function kloIn(a){const r=a&&a.goal&&a.goal.roam&&a.goal.roam[0];return!!(r&&a.key&&String(a.key).startsWith('kl')&&!a.path.length&&Math.hypot(a.x-r[0],a.y-r[1])<.45)}

// Klohäuschen im Garten verschieben (kostenlos): Feld am Haus, mit Zaun nur im Garten, nicht vor die Haustür
function kloMoveOK(h,x,y){const k=kloOf(h);if(!k)return'Kein Klohäuschen da.';if(k.x===x&&k.y===y)return'Da steht es schon.';const e=yardOK(h,x,y);if(e)return e;if(h.ent&&Math.abs(h.ent[0]-x)+Math.abs(h.ent[1]-y)<=1)return LANG==='en'?'Not right in front of the front door.':'Nicht direkt vor die Haustür.';
 if(h.fence&&typeof fenceTiles==='function'&&!fenceTiles(h).tiles.has(ix(x,y)))return LANG==='en'?'Only inside the garden fence.':'Nur innerhalb des Gartenzauns.';return''}
{const o=yardTap;yardTap=function(sx,sy){if(YPL&&YPL.kmv){const h=byId(YPL.h);if(!h)return;const[x,y]=w2t(...s2w(sx,sy)),k=kloOf(h),e=k&&k.x===x&&k.y===y?'':kloMoveOK(h,x,y);if(e){toast(e);return}YPL.at=[x,y];gardenBar();return}return o(sx,sy)}}
{const o=gardenBar;gardenBar=function(){if(YPL&&YPL.kmv){const b=byId(YPL.h);document.body.classList.add('gmap');$('mX').textContent='Abbrechen';const EN=LANG==='en';
  const k=b&&kloOf(b),same=k&&YPL.at&&k.x===YPL.at[0]&&k.y===YPL.at[1]&&(k.r||0)===(YPL.kr||0),rb=`<button class="btn light" data-krot>${EN?'⟳ Turn':'⟳ Drehen'}</button> `;
  if(YPL.at){showBar(rb+(EN?'<b>Privy hut</b> · Tap another tile to move it, ⟳ turns the door. Free.':'<b>Klohäuschen</b> · Anderes Feld antippen zum Verschieben, ⟳ dreht die Tür. Kostet nichts.'),false,EN?'Done':'Übernehmen');if(same)$('mOK').hidden=true}
  else{showBar(EN?'<b>Privy hut</b> · Tap a free tile next to the house.':'<b>Klohäuschen</b> · Tippe ein freies Feld am Haus an.',false,null);$('mOK').hidden=true}return}return o()}}
{const o=gardenBuy;gardenBuy=function(){if(YPL&&YPL.kmv){const h=byId(YPL.h),k=h&&kloOf(h);if(h&&k&&YPL.at){const[x,y]=YPL.at,e=k.x===x&&k.y===y?'':kloMoveOK(h,x,y);if(e){toast(e);return}k.x=x;k.y=y;k.r=YPL.kr||0;k.man=1;YVER='';TREE[ix(x,y)]=0;const c=W2(x+.5,y+.5);puff(c[0],c[1]-6,8);toast(LANG==='en'?'The privy hut has moved.':'Das Klohäuschen steht jetzt hier.')}
  YPL.kmv=false;YPL.t=null;YPL.at=null;save();gardenBar();renderPanel();return}return o()}}

// Neue Häuser nur, wenn am Haus Platz fürs Klohäuschen ist (Bäume zählen nicht als frei: erst roden)
function kloGhostMsg(g){const d=DB(g);if(d.kind!=='house'||!g.ent)return'';const self=g.mv?g.mv.id:0,block=new Set([...(g.path||[]),...(g.rr&&g.rr.add||[])]);const o={x:g.x,y:g.y,w:d.w,h:d.h,ent:g.ent,self,block};
 if(kloFind(o))return'';const EN=LANG==='en';return kloFind(Object.assign({},o,{tree:true}))?(EN?'No room for the privy hut next to the house. Clear a tree next to it first.':'Kein Platz fürs Klohäuschen am Haus. Erst einen Baum direkt daneben roden.'):(EN?'No room for the privy hut next to the house: everything around is taken.':'Kein Platz fürs Klohäuschen am Haus: rundherum ist alles belegt.')}
{const o=evalGhost;evalGhost=function(){o();const g=ghost;if(!g||!g.ok)return;let m='';try{m=kloGhostMsg(g)}catch(e){}if(m){g.ok=false;const d=DB(g);showBar(`<b>${g.mv?`${d.n} versetzen`:d.n}:</b> ${esc(m)} Zum Verschieben ziehen.`,null,null)}}}

$('mT').addEventListener('click',e=>{if(e.target.closest('[data-krot]')&&YPL&&YPL.kmv){YPL.kr=((YPL.kr||0)+1)%4;if(!YPL.at){const k=kloOf(byId(YPL.h));if(k)YPL.at=[k.x,k.y]}gardenBar()}});

// ---------- Zur Person springen (Knopf in der Personenkarte) ----------
// Sichtbar: Kamera hin, Pfeil über dem Kopf, kurz mitlaufen. Drinnen: zum Gebäude mit Hinweis. Auf dem Klo oder außerhalb der Karte: nur ein Hinweis.
let MARKP=null;
function gotoPerson(p,keepCard){const a=A.get(p.id),EN=LANG==='en',dg=tr(doingOf(p)||'');
 if(!a){toast(EN?`${p.first} is not out in the village right now.`:`${p.first} ist gerade nicht im Dorf zu sehen.`);return false}
 if(typeof kloIn==='function'&&kloIn(a)){toast(EN?`${p.first} is on the privy right now. Back in a moment.`:`${p.first} sitzt gerade auf dem Klo. Gleich wieder da.`);return false}
 const ax=a.hide&&a.goal&&a.goal.tile?a.goal.tile[0]+.5:a.x,ay=a.hide&&a.goal&&a.goal.tile?a.goal.tile[1]+.5:a.y;
 if(!inMap(Math.floor(ax),Math.floor(ay))){toast(EN?`${p.first} is outside the village right now${dg?': '+dg:''}.`:`${p.first} ist gerade außerhalb des Dorfes${dg?': '+dg:''}.`);return false}
 if(!keepCard)closeCard();if(roomB!=null&&!keepCard){cancelPreview();roomB=null;$('room').hidden=true;roomViews()}closePanel();$('modal').hidden=true;
 const c=W2(ax,ay);cam.x=c[0];cam.y=c[1]-14;zoom=Math.max(zoom,2);clampCam();MARKP={id:p.id,until:performance.now()+6000,hide:!!a.hide};
 if(a.hide)toast(`${p.first} ${dg||(EN?'is inside':'ist drinnen')}.`);return true}
{const o=showPerson;showPerson=function(p){const a=A.get(p.id);if(a&&typeof kloIn==='function'&&kloIn(a))toast(LANG==='en'?`${p.first} is on the privy right now.`:`${p.first} sitzt gerade auf dem Klo.`);o(p);const b=A.get(p.id);if(b&&!b.hide)MARKP={id:p.id,until:performance.now()+6000}}}
{const o=renderCard;renderCard=function(){o();try{const p=S.p.find(q=>q.id===cardP);if(!p)return;const B=$('pcB');if(!B||B.querySelector('[data-gotop]'))return;const d=document.createElement('div');d.className='row';d.style.margin='0 0 8px';d.innerHTML=`<button class="btn light" data-gotop="${p.id}">📍 ${LANG==='en'?'Show on the map':'Auf der Karte zeigen'}</button>`;B.prepend(d)}catch(e){}}}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-gotop]');if(!x)return;const p=S.p.find(q=>q.id===+x.dataset.gotop);if(p)gotoPerson(p)});
