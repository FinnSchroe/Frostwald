// Wo die Leute stehen, wenn sie hineingehen: vor der Tür, je nach Drehung
const KLODOOR=[[.5,.74],[.74,.5],[.5,.26],[.26,.5]],KLOFRONT=[[0,1],[1,0],[0,-1],[-1,0]]; // 5.88: Stehplatz direkt vor der Tür, Anlauf vom Feld vor der Tür
const kloDoorPt=k=>{const q=KLODOOR[(k.r||0)&3];return[k.x+q[0],k.y+q[1]]};
// Platz fürs Häuschen: ein Feld bis zwei Felder vom Haus, lieber direkt daneben und hinten, weg von Tür, Weg und Garten.
// o: {x,y,w,h,ent,self,block:Set (geplante Wegfelder),tree:true = Bäume zählen als frei (nur einmalig für bestehende Häuser)}
function kloFind(o){let best=null,bs=1e9;const e=o.ent,inH=(x,y)=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h;
 for(let y=o.y-2;y<o.y+o.h+2;y++)for(let x=o.x-2;x<o.x+o.w+2;x++){if(inH(x,y)||!inMap(x,y))continue;const i=ix(x,y);
  if(OCC[i]&&OCC[i]!==o.self||ROAD[i]||PLZ[i]||TT[i]||ELEV[i]||o.block&&o.block.has(i)||hofTaken(i,0,true))continue;if(TREE[i]&&(!o.tree||TREE[i]===4))continue;
  const ya=yardAt(i);if(ya&&!(ya.h.id===o.self&&ya.y.t==='klohaus'))continue;if(e&&Math.abs(e[0]-x)+Math.abs(e[1]-y)<=1)continue;
  const dx=Math.max(o.x-x,0,x-(o.x+o.w-1)),dy=Math.max(o.y-y,0,y-(o.y+o.h-1)),far=Math.max(dx,dy)>1?5:0;
  const back=(y<o.y||x<o.x)?0:3,corner=dx&&dy?2:0,road=NB.some(([a,b])=>inMap(x+a,y+b)&&ROAD[ix(x+a,y+b)])?4:0,tr=TREE[i]?8:0;
  const sc=far+back+corner+road+tr+(e?-(Math.abs(e[0]-x)+Math.abs(e[1]-y))*.3:0)+hsh(x*3+1,y*7+(o.self||0))*.5;if(sc<bs){bs=sc;best=[x,y]}}return best}
function kloSpot(h,tree){const d=DB(h);return kloFind({x:h.x,y:h.y,w:d.w,h:d.h,ent:h.ent,self:h.id,tree})}
function kloOf(h){return(h.yard||[]).find(y=>y.t==='klohaus')||null}
let KLOFELL=0;
function kloEnsure(h,tree){const d=DB(h);if(d.kind!=='house'||!h.ent)return;h.yard=h.yard||[];let k=kloOf(h);
 if(k&&(rectDist(h,k.x,k.y)>3||hofTaken(ix(k.x,k.y),0,true))){h.yard.splice(h.yard.indexOf(k),1);YVER='';k=null}
 if(!k){const sp=kloSpot(h)||(tree?kloSpot(h,true):null);if(sp){const i=ix(sp[0],sp[1]);if(TREE[i]){TREE[i]=0;KLOFELL++}h.yard.push({t:'klohaus',x:sp[0],y:sp[1]});YVER='';k=kloOf(h);if(k)k.nf=1}}
 // 6.00: Die Tür muss auf ein freies Feld zeigen (nicht aufs Haus); neue Häuschen schauen zur Haustür hin
 if(k){const fr=r=>{const f=KLOFRONT[r&3];return[k.x+f[0],k.y+f[1]]},free=q=>{if(!inMap(q[0],q[1]))return false;const i=ix(q[0],q[1]);return ELEV[i]===0&&!TREE[i]&&(!TT[i]||BRIDGE[i])&&(!OCC[i]||PLZ[i])&&!(typeof yardAt==='function'&&yardAt(i))};
  if(k.nf||!free(fr(k.r||0))){const rs=[0,1,2,3].filter(r=>free(fr(r))).sort((a,b)=>{const qa=fr(a),qb=fr(b);return Math.hypot(qa[0]-h.ent[0],qa[1]-h.ent[1])-Math.hypot(qb[0]-h.ent[0],qb[1]-h.ent[1])});if(rs.length)k.r=rs[0]}delete k.nf}}
// Einmalregel (Finn): Bestehende Häuser ohne freien Platz bekommen kostenlos einen Baum gefällt. Danach nie mehr automatisch.
function kloAll(){if(!S)return;const mig=(S.kloV||0)<1;KLOFELL=0;for(const h of S.b)try{kloEnsure(h,mig)}catch(e){}if(mig){S.kloV=1;if(KLOFELL)news(KLOFELL===1?'Für ein Klohäuschen wurde ein Baum am Haus gefällt.':LANG==='en'?`${KLOFELL} trees next to houses were felled to make room for privy huts.`:`Für ${KLOFELL} Klohäuschen wurde je ein Baum am Haus gefällt.`)}}
{const o=placeB;placeB=function(...a){const b=o.apply(this,a);try{kloEnsure(b)}catch(e){}return b}}
{const o=moveB;moveB=function(b,...a){const r=o.call(this,b,...a);try{kloEnsure(b)}catch(e){}return r}}
{const o=initAdvance;initAdvance=function(...a){try{kloAll()}catch(e){console.error(e)}return o.apply(this,a)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{kloAll()}catch(e){}return r}}
// 6.78: Weglänge von der Haustür zum Häuschen in Feldern. Ohne Weg oder viel zu weit bleibt man drinnen (Nachttopf), statt vor der Tür zu stehen
const KLOWC=new Map();
function kloWay(h,k,via){const n=performance.now(),q=netVer+':'+k.x+','+k.y+','+(k.r||0)+':'+h.ent,c=KLOWC.get(h.id);if(c&&c.q===q&&n-c.n<5000)return c.d;const p=roamPath(h.ent,via||[k.x,k.y]),d=p?p.length:1e9;KLOWC.set(h.id,{q,n,d});return d}
// Wer zu Hause ist und aufs Klo muss, geht hinaus zum Häuschen und ist kurz darin verschwunden
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&t.hide&&p.home&&t.key==='h'+p.home&&kloAt(p,g)){const h=byId(p.home),k=h&&(h.klo||0)<2&&kloOf(h);if(k&&h.ent&&!(typeof kloIndoor==='function'&&kloIndoor(h)&&hsh(p.id*3+1,Math.floor(g/3))>.3)){const f=KLOFRONT[(k.r||0)&3],fx=k.x+f[0],fy=k.y+f[1],vi=inMap(fx,fy)?ix(fx,fy):-1,via=vi>=0&&(walkable(vi)||ELEV[vi]===0&&!TREE[vi]&&(!TT[vi]||BRIDGE[vi])&&(!OCC[vi]||PLZ[vi])&&!(typeof yardAt==='function'&&yardAt(vi)))?[fx,fy]:null;if(kloWay(h,k,via)>20)return t;return{key:'kl'+h.id,tile:h.ent,roam:[kloDoorPt(k)],via,exact:true,klo:1}}}}catch(e){}return t}}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);if(a&&typeof a.key==='string'&&a.key.startsWith('kl')){const h=byId(+a.key.slice(2)),lv=h&&h.klo||0,inn=kloIn(a),n=(gNow()%24)<5;return inn?['ist auf dem Plumpsklo','ist auf dem Abort','ist auf dem Torfklosett'][lv]||'ist auf dem Klo':n?'stolpert schlaftrunken zum Klo':'geht zum Klohäuschen'}return o(p)}}
{const o=homeAct;homeAct=function(p,g){const r=o(p,g);try{const h=r&&r.a==='klo'&&byId(p.home),k=h&&(h.klo||0)<2&&h.ent&&kloOf(h),a=k&&A.get(p.id);if(a&&a.key==='h'+h.id&&!a.path.length&&!(typeof kloIndoor==='function'&&kloIndoor(h)))return{a:'klo',t:'benutzt den Nachttopf'}}catch(e){}return r}}
function kloIn(a){const r=a&&a.goal&&a.goal.roam&&a.goal.roam[0];return!!(r&&a.key&&String(a.key).startsWith('kl')&&!a.path.length&&!(a.rp&&a.rp.length)&&Math.hypot(a.x-r[0],a.y-r[1])<.12)}

// Klohäuschen im Garten verschieben (kostenlos): Feld am Haus, mit Zaun nur im Garten, nicht vor die Haustür
function kloMoveOK(h,x,y){const k=kloOf(h);if(!k)return'Kein Klohäuschen da.';if(k.x===x&&k.y===y)return'Da steht es schon.';if(inMap(x,y)&&hofTaken(ix(x,y),0,true))return LANG==='en'?'That belongs to the yard of the kindergarten or school.':'Das gehört zum Hof von Kindergarten oder Schule.';const e=yardOK(h,x,y);if(e)return e;if(h.ent&&Math.abs(h.ent[0]-x)+Math.abs(h.ent[1]-y)<=1)return LANG==='en'?'Not right in front of the front door.':'Nicht direkt vor die Haustür.';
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
 // 5.83 (Finn): Ist die Person drinnen, springt „Auf der Karte zeigen“ direkt in die Innenansicht des Gebäudes und zeigt mit dem Pfeil auf sie.
 if(a.hide&&gotoInside(p,a,dg))return true;
 if(!keepCard)closeCard();if(roomB!=null&&!keepCard){cancelPreview();roomB=null;$('room').hidden=true;roomViews()}closePanel();$('modal').hidden=true;
 const c=W2(ax,ay);cam.x=c[0];cam.y=c[1]-14;zoom=Math.max(zoom,2);clampCam();MARKP={id:p.id,until:performance.now()+6000,hide:!!a.hide};
 if(a.hide)toast(`${p.first} ${dg||(EN?'is inside':'ist drinnen')}.`);return true}
let RMARK=null;
function gotoInside(p,a,dg){const m=/^(rat|kj|kg|sh|h|w|m|v|k)(\d+)$/.exec(a.key||''),b=m&&byId(+m[2]),EN=LANG==='en';if(!b||!built(b)||b.dec)return false;const d=DB(b);if(d.plaza||d.kind==='deco'||d.ground||d.open)return false;
 closeCard();closePanel();$('modal').hidden=true;openRoom(b);if(roomB!==b.id)return false;
 if(d.kind==='house'&&typeof roomsOf==='function'){const rs=roomsOf(b),ks=rs?rs.map(r=>r[0]):[];if(ks.length){const act=typeof homeAct==='function'&&p.home===b.id?homeAct(p,gNow()).a:'',bed=act==='sleep'||act==='sick';
  RVIEW=(p.apt||0)===1&&p.home===b.id&&ks.includes('oben')?'oben':bed&&ks.includes('kammer')?'kammer':ks.includes('stube')?'stube':ks[0];if(typeof roomViews==='function')roomViews();renderRoomSide()}}
 RMARK={id:p.id,until:performance.now()+6000};toast(`${p.first}: ${dg||(EN?'inside':'drinnen')}`);return true}
{const o=drawRooms;drawRooms=function(c,w,h,b,t,mode){o.apply(this,arguments);try{if(!RMARK)return;if(performance.now()>RMARK.until){RMARK=null;return}let pt=null;const r=(RHIT||[]).find(x=>x.p&&x.p.id===RMARK.id);if(r)pt=[r.x,r.y-6];else{const q=(BHIT||[]).find(x=>x.bd&&x.bd.o.includes(RMARK.id));if(q)pt=[q.x,q.y-18]}if(!pt)return;
  const y=pt[1]-22-Math.abs(Math.sin(t*4))*6,x=pt[0];c.save();c.fillStyle='#ffcf3a';c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.moveTo(x,y+14);c.lineTo(x-8,y);c.lineTo(x-3,y);c.lineTo(x-3,y-9);c.lineTo(x+3,y-9);c.lineTo(x+3,y);c.lineTo(x+8,y);c.closePath();c.fill();c.stroke();c.restore()}catch(e){}}}
{const o=showPerson;showPerson=function(p){const a=A.get(p.id);if(a&&typeof kloIn==='function'&&kloIn(a))toast(LANG==='en'?`${p.first} is on the privy right now.`:`${p.first} sitzt gerade auf dem Klo.`);o(p);const b=A.get(p.id);if(b&&!b.hide)MARKP={id:p.id,until:performance.now()+6000}}}
{const o=renderCard;renderCard=function(){o();try{const p=S.p.find(q=>q.id===cardP);if(!p)return;const B=$('pcB');if(!B||B.querySelector('[data-gotop]'))return;const d=document.createElement('div');d.className='row';d.style.margin='0 0 8px';d.innerHTML=`<button class="btn light" data-gotop="${p.id}">📍 ${LANG==='en'?'Show on the map':'Auf der Karte zeigen'}</button>`+homeBtn(p);B.prepend(d)}catch(e){}}}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-gotop]');if(!x)return;const p=S.p.find(q=>q.id===+x.dataset.gotop);if(p)gotoPerson(p)});
// 19.12. (Finn): „Zum Haus“ neben „Auf der Karte zeigen“: öffnet das Wohnhaus der Person von innen, bei zwei Wohnungen gleich die eigene
function homeOf(p){const h=p&&p.home!=null&&byId(p.home);return h&&built(h)&&!h.dec&&DB(h).kind==='house'?h:null}
function homeBtn(p){return homeOf(p)?`<button class="btn light" data-gohome="${p.id}">🏠 ${LANG==='en'?'Go to home':'Zum Haus'}</button>`:''}
function gotoHome(p){const h=homeOf(p);if(!h)return false;closeCard();closePanel();$('modal').hidden=true;openRoom(h);if(roomB!==h.id)return false;
 if(typeof roomsOf==='function'){const ks=(roomsOf(h)||[]).map(r=>r[0]);if(ks.length){RVIEW=(p.apt||0)===1&&ks.includes('oben')?'oben':ks.includes('stube')?'stube':ks[0];if(typeof roomViews==='function')roomViews();renderRoomSide()}}
 RMARK={id:p.id,until:performance.now()+6000};return true}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-gohome]');if(!x)return;const p=S.p.find(q=>q.id===+x.dataset.gohome);if(p)gotoHome(p)});
// Pfeil über der gesuchten Person, die Kamera läuft ein paar Sekunden mit
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{if(!MARKP)return;if(performance.now()>MARKP.until){MARKP=null;return}const a=A.get(MARKP.id);if(!a||a.hide||typeof kloIn==='function'&&kloIn(a))return;
 const c=W2(a.x,a.y);if(performance.now()<MARKP.until-1500){cam.x+=(c[0]-cam.x)*.08;cam.y+=(c[1]-14-cam.y)*.08}
 ob.push([1e9,()=>{const y=c[1]-62-Math.abs(Math.sin(t*4))*6;ctx.save();ctx.fillStyle='#ffcf3a';ctx.strokeStyle=OUT;ctx.lineWidth=LW*1.2;ctx.beginPath();ctx.moveTo(c[0],y+14);ctx.lineTo(c[0]-8,y);ctx.lineTo(c[0]-3,y);ctx.lineTo(c[0]-3,y-9);ctx.lineTo(c[0]+3,y-9);ctx.lineTo(c[0]+3,y);ctx.lineTo(c[0]+8,y);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}])}catch(e){}}}
// Wer im Dorf unterwegs ist, spaziert über ein paar nahe Wege und bleibt nur ab und zu kurz stehen
const STROLLC=new Map();
function strollPts(p,r,day,blk){const k=p.id+':'+day+':'+blk+':'+netVer;const c=STROLLC.get(k);if(c)return c;if(STROLLC.size>400)STROLLC.clear();const x0=tX(r),y0=tY(r),near=[];
 for(const i of ROADS){const d=Math.abs(tX(i)-x0)+Math.abs(tY(i)-y0);if(d>=2&&d<=7&&!PLZ[i])near.push(i)}const out=[[x0+.5,y0+.5]];for(let j=0;j<5&&near.length;j++){const i=near.splice((hsh(p.id*7+j,day*31+blk)*near.length)|0,1)[0];out.push([tX(i)+.5,tY(i)+.5])}
 // Ab und zu ein Stück übers Gras neben dem Weg
 for(let j=0;j<2;j++){if(hsh(p.id*11+j,day*7+blk)>=.55)continue;const q=out[1+((hsh(p.id+j,blk+day)*(out.length-1))|0)]||out[0],X=Math.floor(q[0]),Y=Math.floor(q[1]);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1],[2,0],[0,2]]){const x=X+a,y=Y+b;if(!inMap(x,y))continue;const i=ix(x,y);if(!ROAD[i]&&!TREE[i]&&!OCC[i]&&!TT[i]&&!ELEV[i]&&!(typeof yardAt==='function'&&yardAt(i))){out.push([x+.3+hsh(i,3)*.4,y+.3+hsh(i,4)*.4]);break}}}
 STROLLC.set(k,out);return out}
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&typeof t.key==='string'&&/^st\d+$/.test(t.key)&&!t.roam&&t.tile&&!PLZ[ix(t.tile[0],t.tile[1])]){const day=Math.floor(g/24),r=ix(t.tile[0],t.tile[1]);return Object.assign({},t,{roam:strollPts(p,r,day,+t.key.slice(2)),anim:null,stroll:1})}}catch(e){}return t}}

// ---------- Gemeinsame Unternehmungen (Finn: nicht nur Besuche zu Hause) ----------
// Zwei Freunde verabreden sich: gemeinsam spazieren (auch mal übers Gras), zusammen in eine Freizeitstätte, zusammen über den Markt oder zum Laden.
// Selten geht es in den Wald, allein oder zu zweit. Beide müssen dann frei haben; sonst fällt es aus.
let OUTP={k:''};
function forestPts(c,seed){const pts=[];for(let r=3;r<16&&pts.length<6;r++)for(let k=0;k<24&&pts.length<6;k++){const an=k/24*6.283+seed*6.283,x=Math.round(c[0]+Math.cos(an)*r),y=Math.round(c[1]+Math.sin(an)*r);if(!inMap(x,y))continue;const i=ix(x,y);if(TREE[i]||OCC[i]||TT[i]||ELEV[i]||ROAD[i])continue;let n=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(inMap(x+a,y+b)&&TREE[ix(x+a,y+b)]&&TREE[ix(x+a,y+b)]!==4)n++;if(n>=4&&hsh(i,seed*97|0)<.5)pts.push([x+.5,y+.5])}return pts}
function outPlan(day){const k=day+':'+S.p.length+':'+netVer+':'+SEA;if(OUTP.k===k)return OUTP;const dow=day%7,we=dow>=5,m=new Map(),used=new Set();
 const meets=S.b.filter(b=>DB(b).kind==='meet'&&built(b)&&b.ent&&meetW(b)>0&&!DB(b).plaza),shops=S.b.filter(b=>['kraemer','baecker','metzger'].includes(b.type)&&built(b)&&b.ent&&staffed(b));
 for(const p of [...S.p].sort((a,b)=>hsh(a.id,day*3+1)-hsh(b.id,day*3+1))){if(used.has(p.id)||p.kid||isTeen(p)||p.sick||ageOf(p)<16)continue;
  const fr=(p.friends||[]).concat(p.partner&&hsh(p.id,day+5)<.4?[p.partner]:[]).map(id=>S.p.find(q=>q.id===id)).filter(q=>q&&!used.has(q.id)&&!q.kid&&!isTeen(q)&&!q.sick);
  const hm=byId(p.home);if(!hm||!hm.ent)continue;const r=hsh(p.id*5+day,61);
  // seltener Waldspaziergang (auch allein)
  if(r<(we?.035:.015)){const pts=forestPts(hm.ent,hsh(p.id,day+62));if(pts.length>=3){pts.unshift([hm.ent[0]+.5,hm.ent[1]+.5]);const f=fr.length&&hsh(p.id,day+63)<.5?fr[0]:null,t0=we?10+hsh(p.id,day+64)*5:(SEA===0?15.2:17.6),o={t:'wald',t0,t1:t0+(we?1.6:1.1),pts,ids:f?[p.id,f.id]:[p.id]};m.set(p.id,o);used.add(p.id);if(f){m.set(f.id,o);used.add(f.id)}continue}}
  if(!fr.length||r>=(we?.2:.11))continue;const f=fr[(hsh(p.id,day+65)*fr.length)|0],t0=we?10.2+hsh(p.id,day+66)*5.5:(SEA===0?15.6:17.6)+hsh(p.id,day+67)*.6,t1=t0+(we?1.75:1.2);let o=null;
  const pz0=plazaB(),opts=['walk',...(meets.length?['meet','meet']:[]),...(pz0&&S.fest&&S.fest.id==='markttag'?['markt','markt']:[]),...(shops.length?['laden']:[])],ch=opts[(hsh(p.id,day+68)*opts.length)|0];
  if(ch==='walk'){const R=ROADS.filter(i=>Math.hypot(tX(i)-hm.x,tY(i)-hm.y)<9&&!PLZ[i]);if(R.length>=4){const pts=[];for(let j=0;j<5;j++){const i=R[(hsh(p.id*13+j,day)*R.length)|0];pts.push([tX(i)+.5,tY(i)+.5])}
    for(let j=0;j<2;j++){const q=pts[j*2],X=Math.floor(q[0]),Y=Math.floor(q[1]);for(const[a,b]of NB){const x=X+a,y=Y+b;if(!inMap(x,y))continue;const i=ix(x,y);if(!ROAD[i]&&!TREE[i]&&!OCC[i]&&!TT[i]&&!ELEV[i]&&!(typeof yardAt==='function'&&yardAt(i))){pts.splice(j*2+1,0,[x+.5,y+.5]);break}}}pts.unshift([hm.ent[0]+.5,hm.ent[1]+.5]);o={t:'walk',t0,t1,pts}}}
  if(ch==='meet'){const b=meets[(hsh(p.id,day+69)*meets.length)|0];o={t:'meet',t0,t1,b:b.id}}
  else if(ch==='markt')o={t:'markt',t0,t1,b:pz0.id};else if(ch==='laden'){const b=shops[(hsh(p.id,day+70)*shops.length)|0];o={t:'laden',t0,t1:t0+.6,b:b.id}}
  if(!o)continue;o.ids=[p.id,f.id];m.set(p.id,o);m.set(f.id,o);used.add(p.id);used.add(f.id)}
 OUTP={k,m};return OUTP}
const LEIS=/^(h\d|m\d|y\d|st\d|play|v\d|wk)/;
const NRC=new Map();function nearRoadT(t){const k=Math.floor(t[0])+','+Math.floor(t[1])+':'+netVer;let r=NRC.get(k);if(r)return r;if(NRC.size>500)NRC.clear();let bd=1e9;r=[Math.floor(t[0]),Math.floor(t[1])];for(const i of ROADS){if(PLZ[i])continue;const d=Math.abs(tX(i)-t[0])+Math.abs(tY(i)-t[1]);if(d<bd){bd=d;r=[tX(i),tY(i)]}}NRC.set(k,r);return r}
function outTarget(p,g,o,base){const h=g%24,i=Math.floor((h-o.t0)*3),who=o.ids.filter(id=>id!==p.id),side=o.ids.indexOf(p.id)?.35:0;
 if(o.t==='wald'||o.t==='walk'){const t=o.pts[i%o.pts.length];return{key:'ou'+o.t+o.ids[0]+'_'+i,tile:nearRoadT(t),roam:[[t[0]+side,t[1]+side*.4]],exact:1,anim:'chat',out:o}}
 const b=byId(o.b);if(!b||!b.ent)return base;
 if(o.t==='meet'){const d=DB(b);if(d.open)return{key:'m'+b.id,tile:b.ent,skate:b,anim:'chat',out:o};if(b.type==='eislauf')return{key:'m'+b.id,tile:b.ent,skate:SEA===0||SEA===2?b:null,anim:SEA===0||SEA===2?null:'chat',out:o};return{key:'m'+b.id,tile:b.ent,hide:true,out:o}}
 if(o.t==='markt'){const sp=plazaSpot(b,o.ids[0],Math.floor(h/.5));return{key:'ou'+o.t+o.ids[0]+'_'+Math.floor(h/.5),tile:sp,anim:'chat',out:o}}
 return{key:'oul'+b.id,tile:b.ent,hide:true,out:o}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(!r||typeof r.key!=='string'||p.kid||p.sick||!LEIS.test(r.key))return r;const h=g%24,day=Math.floor(g/24);const P=outPlan(day),u=P.m.get(p.id);
  if(u&&h>=u.t0&&h<u.t1&&!(badWx(g)&&(u.t==='wald'||u.t==='walk'||u.t==='markt'))){
   // Alle müssen gerade frei haben, sonst fällt es aus
   for(const id of u.ids){if(id===p.id)continue;const q=S.p.find(x=>x.id===id);if(!q||q.sick)return r;const t=o(q,g);if(!t||typeof t.key!=='string'||!LEIS.test(t.key))return r}
   return outTarget(p,g,u,r)}}catch(e){}return r}}
// Wer Besuch hat, bleibt zu Hause, solange der Besuch da ist (und geht nicht selbst spazieren)
let HOSTS={t:0,s:new Set()};
function hostsNow(){const n=performance.now();if(n-HOSTS.t<700)return HOSTS.s;const s=new Set();for(const[id,a]of A){if(!a||typeof a.key!=='string'||!/^(v|kv)\d/.test(a.key))continue;for(const h of(a.goal&&a.goal.host)||[])s.add(h)}HOSTS={t:n,s};return s}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(r&&typeof r.key==='string'&&LEIS.test(r.key)&&!/^h\d/.test(r.key)&&hostsNow().has(p.id)){const hm=byId(p.home);if(hm&&hm.ent&&built(hm))return{key:'h'+hm.id,tile:hm.ent,hide:true}}}catch(e){}return r}}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);try{const u=a&&a.goal&&a.goal.out;if(u){const ot=u.ids.filter(id=>id!==p.id).map(id=>(S.p.find(q=>q.id===id)||{}).first).filter(Boolean),EN=LANG==='en',w=ot.length?(EN?' with '+ot.join(', '):' mit '+ot.join(', ')):'',b=u.b?byId(u.b):null,bn=b?tr(DB(b).n):'';
  if(u.t==='wald')return EN?`is walking in the forest${w}`:`geht${w} im Wald spazieren`;if(u.t==='walk')return EN?`is out for a walk${w}`:`geht${w} spazieren`;if(u.t==='markt')return EN?`is strolling across the market${w}`:`schlendert${w} über den Markt`;if(u.t==='laden')return EN?`is shopping${w}: ${bn}`:`kauft${w} ein: ${bn}`;if(u.t==='meet')return EN?`is${w} at the ${bn}`:`ist${w} hier: ${bn}`}}catch(e){}return o(p)}}
// ===================== 5.80 Kindergarten und Schule (Finn) =====================
// Kräfte in Kindergarten und Schule arbeiten fest Montag bis Freitag. Werktags keine Kindergruppen-Dienste und keine Betreuungstage für sie.
function careStaffFix(){const msg=[],EN=LANG==='en';let ch=0;for(const p of S.p){if(!careWorker(p))continue;if(!p.wd||p.wd.join('')!=='1111100'||p.wdc){p.wd=[1,1,1,1,1,0,0];p.wdc=0;ch=1}
  for(const gr of S.kgroups||[])for(let d=0;d<5;d++)if(gr.duty&&gr.duty[d]===p.id){gr.duty[d]=null;ch=1;msg.push(EN?`${p.first} works at the ${tr(DB(byId(p.job)).n)} and no longer has childcare group duty on ${tr(WD[d])}.`:`${p.first} arbeitet im ${DB(byId(p.job)).n} und hat am ${WD[d]} keinen Kindergruppen-Dienst mehr.`)}
  for(const f in S.ic||{}){const pl=S.ic[f];for(let d=0;d<5;d++){if(pl.m&&pl.m[d]===p.id){pl.m[d]=0;ch=1}if(pl.a&&pl.a[d]===p.id){pl.a[d]=0;ch=1}}}}
 if(ch)kgBump();return msg}
// Sofort statt erst am nächsten Tag: Bekommen Kinder einen Platz, tritt ihre Familie aus der Kindergruppe aus; frei gewordene Arbeitstage kommen zurück
let CTSIG='';
function careTick(){if(typeof S==='undefined'||!S||!S.p||!S.b)return;try{careSets(0);const sig=()=>[...CKG].join(',')+'|'+[...CSC].join(',')+'|'+S.p.filter(careWorker).map(p=>p.id+':'+(p.wd||[]).join('')).join(',')+'|'+(S.kgroups||[]).map(g=>g.fams.join('.')+'/'+(g.duty||[]).join('.')).join(';');
 if(sig()===CTSIG)return;const m=careStaffFix();kgPrune();kgBump();m.push(...careSync());for(const x of m)news(x);careSets(0);CTSIG=sig()}catch(e){console.error(e)}}
setInterval(careTick,1500);
// Einmalig: Kindergärten haben jetzt beide Räume von Anfang an; ein schon gekaufter zweiter Raum wird erstattet
function kgRoomMig(){if(!S||(S.kgRoomV||0)>=2)return;const v=S.kgRoomV||0;S.kgRoomV=2;for(const b of S.b)if((v<1&&b.type==='kindergarten'||b.type==='schule')&&(b.cl||0)>0){const r=Math.round((b.type==='schule'?200:140)*priceI());S.pts+=r;b.cl=0;{const sc=b.type==='schule';news(LANG==='en'?`${sc?'School: both classrooms':'Kindergarten: both group rooms'} are now there from the start. ${r} points for the second room came back.`:`${sc?'Schule: Beide Klassenräume':'Kindergarten: Beide Gruppenräume'} gibt es jetzt von Anfang an. ${r} Punkte für den zweiten Raum kamen zurück.`)}}}
{const o=initAdvance;initAdvance=function(...a){try{kgRoomMig()}catch(e){console.error(e)}return o.apply(this,a)}}
{const o=restore;restore=function(...a){const r=o.apply(this,a);try{kgRoomMig();CTSIG=''}catch(e){}return r}}
// Kinder, die mit einer Kraft aus Kindergarten oder Schule zur Arbeit kommen
{const o=kidTarget;kidTarget=function(p,g,home){try{const dow=Math.floor(g/24)%7,h=g%24;if(dow<5&&ageFr(p,g)<CAREMAX&&!p.sick){const c=careCalcC(dow).by.get(p.id);if(c&&c.how==='mit'&&c.p&&!c.p.sick){const jb=byId(c.p.job),[a,e]=jobHrs(c.p);if(jb&&jb.ent&&h>=a&&h<e)return{key:'kj'+jb.id,tile:jb.ent,hide:true}}}}catch(e){}return o(p,g,home)}}

// 5.83 (Finn): Beim Besuch in fremden Dörfern stehen keine Kauf-, Verkaufs-, Ausbau- oder Stilknöpfe (body.visit, CSS aus CF_BUY/CF_SELL)
{const st=document.createElement('style');st.textContent=(CF_BUY+','+CF_SELL+',[data-hupg],[data-hsty],[data-wander],[data-wish]').split(',').map(x=>'body.visit '+x).join(',')+'{display:none!important}';document.head.appendChild(st);
 setInterval(()=>{const v=!!window.VISIT;if(document.body.classList.contains('visit')!==v)document.body.classList.toggle('visit',v)},500)}

// ===== 6.73 (Finn): Reichweite des Flusshafens sichtbar =====
// Kreis (HB_R Felder um die Hafenmitte) auf der Karte: beim Bauen und Versetzen von Hafen oder Gewerbe und über „Reichweite zeigen“ im Hafen. Gemessen wird von Mitte zu Mitte, genau wie in hbBoost.
let HBSHOW=null;
const hbDist=(a,b)=>Math.hypot(hbCenter(a)[0]-hbCenter(b)[0],hbCenter(a)[1]-hbCenter(b)[1]);
const hbHarbors=()=>S.b.filter(b=>b.type==='flusshafen'&&built(b)&&!b.dec);
const hbTiles=d=>{const n=Math.max(1,Math.ceil(d-1e-9));return LANG==='en'?`${n} ${n===1?'tile':'tiles'}`:`${n} ${n===1?'Feld':'Felder'}`};
// Was gerade gezeigt wird: rings = Hafenmitten, mark = Gewerbe mit Häkchen (drin) oder Kreuz (draußen)
function hbView(){const g=mode==='place'?ghost:null,rel=b=>S.b.filter(x=>x!==(g&&g.mv)&&built(x)&&hbSells(x)).map(x=>({b:x,in:hbDist(x,b)<=HB_R})).filter(m=>m.in||hbDist(m.b,b)<=HB_R+6);
 if(g&&g.type==='flusshafen')return{rings:[g],mark:rel(g)};
 if(g&&hbSells(g)){const hs=hbHarbors();return hs.length?{rings:hs,mark:[]}:null}
 if(mode==='hbr'&&HBSHOW){const h=byId(HBSHOW);return h?{rings:[h],mark:rel(h)}:null}return null}
function hbDrawRing(t){const v=hbView();if(!v)return;for(const h of v.rings){const[cx,cy]=hbCenter(h),P=new Path2D();for(let i=0;i<=72;i++){const a=i/72*Math.PI*2,q=W2(cx+Math.cos(a)*HB_R,cy+Math.sin(a)*HB_R);i?P.lineTo(...q):P.moveTo(...q)}ctx.save();ctx.fillStyle='rgba(63,143,200,.16)';ctx.fill(P);ctx.lineWidth=5/Math.max(.7,zoom);ctx.strokeStyle='rgba(255,255,255,.85)';ctx.stroke(P);ctx.lineWidth=3/Math.max(.7,zoom);ctx.strokeStyle='#2f6fb0';ctx.setLineDash([12,8]);ctx.lineDashOffset=-t*8;ctx.stroke(P);ctx.restore()}
 for(const m of v.mark){const d=DB(m.b),x=m.b.x,y=m.b.y;pf(ctx,[W2(x,y),W2(x+d.w,y),W2(x+d.w,y+d.h),W2(x,y+d.h)],m.in?'rgba(63,160,90,.5)':'rgba(200,70,50,.32)',false)}}
function hbDrawMarks(){const v=hbView();if(!v)return;for(const m of v.mark){const d=DB(m.b),c=W2(...hbCenter(m.b)),s=w2s(c[0],c[1]-(d.w===3?62:54)),r=11;ctx.beginPath();ctx.arc(s[0],s[1],r,0,6.283);ctx.fillStyle=m.in?'#3f9a5a':'#c4482e';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.stroke();ctx.lineCap='round';ctx.beginPath();if(m.in){ctx.moveTo(s[0]-5,s[1]);ctx.lineTo(s[0]-1.5,s[1]+4);ctx.lineTo(s[0]+5,s[1]-4)}else{ctx.moveTo(s[0]-4,s[1]-4);ctx.lineTo(s[0]+4,s[1]+4);ctx.moveTo(s[0]+4,s[1]-4);ctx.lineTo(s[0]-4,s[1]+4)}ctx.stroke();ctx.lineCap='butt'}}
function hbShow(b){const EN=LANG==='en';cancelPreview();roomB=null;$('room').hidden=true;roomViews();closePanel();HBSHOW=b.id;mode='hbr';const c=bCenter(b);cam.x=c[0];cam.y=c[1];zoom=clamp(Math.min(W/(HB_R*2*HW*1.55),(H-70)/(HB_R*2*HH*1.75)),typeof zMin==='function'?zMin():.42,1.4);clampCam();
 const v=hbView(),n=v.mark.filter(m=>m.in).length;showBar(EN?`<b>River harbour range:</b> ${HB_R} tiles around. ${n} ${n===1?'business benefits':'businesses benefit'} (green tick).`:`<b>Reichweite des Flusshafens:</b> ${HB_R} Felder ringsum. ${n} Gewerbe ${n===1?'profitiert':'profitieren'} (grünes Häkchen).`,false,null);$('mOK').hidden=true;$('mX').textContent=EN?'Done':'Fertig'}
{const o=endMode;endMode=function(){if(mode==='hbr'){const b=byId(HBSHOW);HBSHOW=null;mode=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(b)openRoom(b);return}return o.apply(this,arguments)}}
// Beim Bauen und Versetzen steht in der Leiste, was der Platz bringt
{const o=evalGhost;evalGhost=function(){const r=o.apply(this,arguments);try{const g=ghost;if(!g||mode!=='place')return r;const EN=LANG==='en',v=hbView();if(!v)return r;let s='';
 if(g.type==='flusshafen'){const n=v.mark.filter(m=>m.in).length;s=EN?`${n} ${n===1?'business':'businesses'} in range (${HB_R} tiles).`:`${n} Gewerbe in Reichweite (${HB_R} Felder).`}
 else{const d=Math.min(...v.rings.map(h=>hbDist(g,h)));s=d<=HB_R?(EN?'In range of the river harbour.':'In Reichweite des Flusshafens.'):(EN?`${hbTiles(d-HB_R)} too far from the river harbour for its bonus.`:`${hbTiles(d-HB_R)} zu weit weg für den Bonus vom Flusshafen.`)}
 $('mT').insertAdjacentHTML('beforeend',` <b>${s}</b>`)}catch(e){console.error(e)}return r}}
// Gewerbe: Zeile, ob der Hafen reicht
function hbLine(b){if(!hbSells(b))return'';const hs=hbHarbors();if(!hs.length)return'';const h=hs.slice().sort((a,c)=>hbDist(b,a)-hbDist(b,c))[0],d=hbDist(b,h),EN=LANG==='en';if(d>HB_R)return'';// 6.80 (Finn): Wer keinen Hafen in Reichweite hat, bekommt keinen Hinweis
 return`<p class="hbl"><b style="color:#2f7a48">✓</b> <b>${EN?'River harbour':'Flusshafen'}:</b> ${EN?`${hbTiles(d)} away, within its range of ${HB_R}.`:`${hbTiles(d)} entfernt, in Reichweite (bis ${HB_R}).`} <button class="btn light mini" data-hbr="${h.id}">${EN?'Show range':'Reichweite zeigen'}</button></p>`}
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB),k=b&&(roomTab==='a'||roomTab==='wk')&&$('rB').querySelector('.kasse');if(k){const h=hbLine(b);if(h)k.insertAdjacentHTML('afterend',h)}}catch(e){console.error(e)}return r}}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-hbr]');if(!x)return;const b=byId(+x.dataset.hbr);if(b){e.stopPropagation();hbShow(b)}},true);
