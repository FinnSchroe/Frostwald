// ---------- Gebäude der Mitspieler von innen ansehen (6.87, Finn) ----------
// Auf der gemeinsamen Karte ein Haus im Nachbarland antippen (nbTap, Aufruf in ui.js tap): derselbe Raum wie beim Dorfbesuch, nur zum Ansehen.
// Daten: der gesicherte Spielstand aus der Rangliste (fw_save, wie „Besuchen“), kein eigenes SQL. gInfo schickt dafür li mit, die öffentliche Ranglisten-Nummer (steht auch in fw_board),
// nie das Geheimnis. Fehlt li (ältere Version), wird der Spieler über seinen Namen gesucht; das Dorf muss dann in Platz und Name passen.
// Ohne gesicherten Stand oder ohne Netz zeigt der Raum das Gebäude, wie es frisch gebaut aussieht.
// Solange der Raum offen ist, ist S das fremde Dorf: NOSAVE und VISIT sind an, der Verkehr der Karte steht. Beim Schließen kommt das eigene Dorf ohne Neuladen zurück (nbLeave).
{const o=gInfo;gInfo=function(){const r=o.apply(this,arguments);try{const c=lbCfg();if(!r||!c||!c.joined||!c.id)return r;const I=JSON.parse(r);I.li=c.id;return JSON.stringify(I)}catch(e){return r}}}
// Laufende Server-Aufrufe der Gruppe (Kauf, Abholen) schreiben ins offene Dorf: erst fertig werden lassen, dann S tauschen
let GRP=0;{const o=gRpc;gRpc=async function(){GRP++;try{return await o.apply(this,arguments)}finally{GRP--}}}
{const o=gSync;gSync=async function(){return window.VISIT?null:o.apply(this,arguments)}}
{const o=vStore;vStore=function(){if(window.VISIT)return;return o.apply(this,arguments)}}
{const o=updTraffic;updTraffic=function(){if(window.VISIT&&window.VISIT.nb)return;return o.apply(this,arguments)}}

// Reiter und Knöpfe, die hier nichts tun können, gar nicht erst zeigen
{const st=document.createElement('style');st.textContent=['[data-tab="e"]','[data-tab="b"]','[data-tab="d"]','[data-tab="g"]','.btn'].map(x=>'body.nbv #rB '+x).join(',')+',body.nbv #pcB .btn{display:none!important}';document.head.appendChild(st)}
const NBC=new Map(),NBKEEP=10*60e3;let NBTOK=0,NBOWN=null;// NBC: je Mitspieler der zuletzt geladene Stand
const nbKey=n=>n.li||n.pl||n.owner+'|'+n.name;
// Gebäude eines Nachbarn unter dem Finger (dieselben Maße wie bei den eigenen in ui.js)
function nbHit(sx,sy){if(!S.tal)return null;const g=talGet().grp;let r=null,bk=-1e9;for(const n of g&&g.nb||[]){if(!n.real||!n.bl)continue;for(const q of n.bl){const d=BT[q[0]];if(!d||d.boot||d.plaza)continue;
  const w=q[3]&1?d.h:d.w,h=q[3]&1?d.w:d.h,x=q[1]-S.tal.ox,y=q[2]-S.tal.oy;if(x>=GX0&&y>=GY0&&x<GX0+GW&&y<GY0+GH)continue;const s=w2s(...W2(x+w/2,y+h/2)),hw=(w+h)/2*HW*zoom*.85,top=(d.kind==='deco'?40:50+22*Math.max(w,h))*zoom,k=x+y+(w+h-2)/2;
  if(Math.abs(sx-s[0])<hw&&sy>s[1]-top&&sy<s[1]+(w+h)/2*HH*zoom&&k>bk){bk=k;r=[n,q]}}}return r}
const nbNoIn=d=>d.kind==='deco'||d.ground||d.open||d.plaza;
function nbTap(sx,sy){if(mode||window.VISIT||window.TUT||window.NOSAVE||!S.tal)return false;const r=nbHit(sx,sy);if(!r)return false;const[n,q]=r,d=BT[q[0]];closeCard();
 if(nbNoIn(d)){toast(`${tr(d.n)} · ${n.name} ${TLx('von','by')} ${n.owner}`);return true}nbOpen(n,q);return true}
// Gesicherten Stand holen und das Küstendorf darin suchen. {s} = Dorf, {err:'none'} = nichts gesichert, {err:'net'} = kein Netz
async function nbLoad(n){const k=nbKey(n),c=NBC.get(k);if(c&&Date.now()-c.at<(c.r.s?NBKEEP:60e3))return c.r;let r={err:'none'};
 const pick=async(id,strict)=>{const t=await lbUnpack(await lbRpc('fw_save',{p_id:id})),vs=t?JSON.parse(t):null;let hit=null;for(const v of Array.isArray(vs)?vs:[]){let s;try{s=JSON.parse(v.s)}catch(e){continue}
   if(!s||s.v!==4||!s.tt||!s.tal||s.tal.p!==n.p)continue;if(s.vname===n.name)return v.s;if(!strict)hit=v.s}return hit};
 try{if(!lbOn())return r;let s=null;if(n.li)s=await pick(n.li,false);
  else{const nm=t=>String(t||'').toLowerCase().replace(/\s+/g,''),L=await lbRpc('fw_find',{p_q:n.owner});for(const x of(Array.isArray(L)?L:[]).filter(x=>x.has_save&&nm(x.name)===nm(n.owner)).slice(0,2))if(s=await pick(x.id,true))break}
  if(s)r={s}}catch(e){r={err:'net'}}
 if(r.err!=='net'){if(NBC.size>7)NBC.delete(NBC.keys().next().value);NBC.set(k,{at:Date.now(),r})}return r}
async function nbOpen(n,q){const tok=++NBTOK,own=S,ms=$('modal').hidden,T=setTimeout(()=>{if(tok===NBTOK)toast(TLx(`${n.name} wird geladen…`,`Loading ${n.name}…`))},450);let r;
 try{r=await nbLoad(n)}finally{clearTimeout(T)}
 for(let i=0;GRP>0&&i<200;i++)await new Promise(z=>setTimeout(z,50));
 // Inzwischen etwas anderes geöffnet, gebaut oder gereist: nicht dazwischenfunken
 if(tok!==NBTOK||GRP>0||S!==own||mode||panel||window.VISIT||window.NOSAVE||window.TUT||!$('room').hidden||$('modal').hidden!==ms)return;nbEnter(n,q,r)}
// Leeres Dorf mit genau diesem Gebäude, wenn es keinen gesicherten Stand gibt
function nbBare(n,q){const s=JSON.parse(JSON.stringify(S)),a=s.b.find(b=>b.type==='hafenkontor')||s.b[0];s.p=[];s.pets=[];s.news=[];s.wand=[];s.gast=[];
 s.b=[{id:s.nid++,type:q[0],x:a.x,y:a.y,rot:0,v:q[4]||0,pend:0,items:{},beds:[],ext:[],done:0,ann:1,moved:true,dec:0,under:0}];return s}
function nbEnter(n,q,r){save();const own=S;let s=null,b=null,why='';
 if(r.s){s=JSON.parse(r.s);b=(s.b||[]).find(b=>b.type===q[0]&&b.x+s.tal.ox===q[1]&&b.y+s.tal.oy===q[2]);if(!b||b.burn||b.done>now()){s=null;why='new'}}else why=r.err;
 if(!s){s=nbBare(n,q);b=s.b[0]}
 NBOWN={S:own,cam:[cam.x,cam.y,zoom],A:new Map(A),T:TRAF.splice(0),D:DEER.splice(0),at:gNow()};window.NOSAVE=true;window.VISIT={owner:n.owner,name:n.name,nb:1,why};document.body.classList.add('visit','nbv');$('toast').classList.remove('on');
 try{s.simGh=gNow();s.noWelcome=1;s.yoff=own.yoff;s.vid=987654;s.vname=n.name;for(const x of s.b)if(!(x.done>now()))x.ann=1;S=s;restore();A.clear();CAREDAY=-1;updSeason();const id=b.id;b=byId(id);if(!b)throw new Error('nb '+q[0]);openRoom(b);if($('room').hidden)nbLeave()}
 catch(e){fwErr(e,'nachbar');$('room').hidden=true;roomB=null;nbLeave();toast(TLx('Dieses Gebäude lässt sich gerade nicht ansehen.','This building cannot be viewed right now.'))}}
// Zurück ins eigene Dorf: läuft, sobald der Raum zugeht, noch vor dem nächsten Bild
function nbLeave(){const K=NBOWN;if(!K)return;NBOWN=null;roomB=null;$('modal').hidden=true;
 try{closeCard();closePanel();S=K.S;window.VISIT=null;window.NOSAVE=false;document.body.classList.remove('visit','nbv');restore();A.clear();if(gNow()-K.at<.5)for(const[k,v]of K.A)A.set(k,v);TRAF.length=0;TRAF.push(...K.T);DEER.length=0;DEER.push(...K.D);
  CAREDAY=-1;updSeason();[cam.x,cam.y,zoom]=K.cam;clampCam();updHud()}
 catch(e){console.error(e);window.NOSAVE=true;location.reload()}}// gespeichert wurde vor dem Ansehen
new MutationObserver(()=>{if(NBOWN&&$('room').hidden)nbLeave()}).observe($('room'),{attributes:true,attributeFilter:['hidden']});
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const V=window.VISIT;if(V&&V.nb&&roomB!=null){const B=$('rB');let p=$('nbInfo');if(!p||!B.contains(p)){p=document.createElement('div');p.id='nbInfo';p.className='kasse';p.dataset.notr='';B.prepend(p)}
  const o=esc(V.owner),W={none:TLx(`${o} hat noch kein Dorf gesichert. Darum ist hier niemand zu sehen, und der Raum sieht aus wie frisch gebaut.`,`${o} has not saved a village yet. So nobody is shown here, and the room looks newly built.`),net:TLx('Gerade keine Verbindung. Der Raum sieht aus wie frisch gebaut.','No connection right now. The room looks newly built.'),new:TLx('Dieses Gebäude ist im letzten gesicherten Stand noch nicht fertig. Der Raum sieht aus wie frisch gebaut.','This building is not finished in the last saved state yet. The room looks newly built.')};
  p.innerHTML=`<b>${TLx('Zu Besuch bei','Visiting')} ${o}</b> · ${esc(V.name)}<br><span class="lt">${W[V.why]||TLx('Hier kannst du dich nur umsehen.','You can only look around here.')}</span>`}}catch(e){fwErr(e,'nachbar')}return r}}
// Große Karte: vom Platz eines Mitspielers direkt zu seinem Dorf
{const o=talInfoHtml;talInfoHtml=function(){const h=o.apply(this,arguments);try{if(!S.tal||window.VISIT||window.TUT||TALSEL==null)return h;const n=talNbAt(talGet(),TALSEL);if(!n||!n.real||!(n.bl||[]).length)return h;
  return h.replace(/<\/div><\/div>$/,`<p>${TLx('Tippe dort ein Gebäude an, um hineinzusehen.','Tap a building there to look inside.')}</p><button class="btn" data-nbgo="${n.p}">${TLx('Dorf ansehen','View village')}</button></div></div>`)}catch(e){return h}}}
$('mC').addEventListener('click',e=>{const x=e.target.closest('[data-nbgo]');if(!x||!S.tal||window.VISIT)return;const n=talNbAt(talGet(),+x.dataset.nbgo);if(!n||!(n.bl||[]).length)return;let X=0,Y=0;for(const q of n.bl){X+=q[1];Y+=q[2]}
 $('modal').hidden=true;closePanel();const c=W2(X/n.bl.length-S.tal.ox+1,Y/n.bl.length-S.tal.oy+1);cam.x=c[0];cam.y=c[1];zoom=Math.max(zoom,.8);clampCam()});
