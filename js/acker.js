// ===== 6.51 (Finn): Felder gehören fest zu einem Ackerhof =====
// Höchstens ACMAX Felder je Ackerhof, mindestens eins bleibt immer zugewiesen. Ein neuer Ackerhof bringt ein Gratis-Feld mit (h.ffree),
// das gleich nach dem Bau in der Nähe platziert wird. Ohne Feld geht niemand vom Ackerhof zur Arbeit. Mehr Felder = mehr Umsatz (ACMUL).
// Zuordnung: f.farm = Id des Ackerhofs (Migration acMig: alte Felder nach Abstand, jeder bestehende Ackerhof mit Platz bekommt ein Gratis-Feld).
// 6.89 (Finn): höchstens 3 statt 4 Felder je Hof. Wer schon 4 hatte, behält sie samt Umsatz (ACALT, acMx), neue gibt es nur bis ACMAX.
const ACMAX=3,ACALT=4,ACR=9,ACMUL=[0,.8,1,1.15,1.3];
let ACPL=null,ACNEW=null,ACV=0;
const isAc=b=>!!b&&b.type==='ackerhof';
const acEN=()=>LANG==='en';
const acT=(de,en)=>acEN()?en:de;
const hCtr=h=>{const d=DB(h);return[h.x+d.w/2,h.y+d.h/2]};
const fDist=(h,x,y)=>{const c=hCtr(h);return Math.hypot(c[0]-x,c[1]-y)};
const acName=h=>{const L=S.b.filter(isAc),k=L.indexOf(h);return`${tr(DB(h).n)}${L.length>1&&k>=0?' '+(k+1):''}${h.fname?(acEN()?' of ':' von ')+h.fname:''}`};
farmOf=function(f){const h=f&&f.farm&&byId(f.farm);return isAc(h)?h:null};
// alle Felder des Hofs, auch die noch im Bau
const fieldCount=h=>S.b.reduce((n,f)=>n+(f.type==='feld'&&f.farm===h.id?1:0),0);
const acMx=h=>Math.max(ACMAX,fieldCount(h));
// fertige Felder je Hof, höchstens einmal pro Sekunde neu gezählt
const ACC={k:'',m:new Map()};
function acN(h){const k=S.b.length+'|'+ACV+'|'+Math.floor(now()/1000);if(ACC.k!==k){ACC.k=k;ACC.m=new Map();for(const f of S.b)if(f.type==='feld'&&f.farm&&built(f))ACC.m.set(f.farm,(ACC.m.get(f.farm)||0)+1)}return ACC.m.get(h.id)||0}
const acpl=()=>ACPL&&mode==='place'&&ghost&&ghost.type==='feld'&&!ghost.mv?ACPL:null;
// Welcher Ackerhof bekommt ein neues Feld an dieser Stelle? Zuerst Höfe mit Gratis-Feld, dann der nächste mit Platz.
function fTarget(cx,cy){const A=acpl();if(A){const h=byId(A.hof);return isAc(h)?h:null}
 return S.b.filter(h=>isAc(h)&&fieldCount(h)<ACMAX&&fDist(h,cx,cy)<ACR).sort((a,b)=>(b.ffree?1:0)-(a.ffree?1:0)||fDist(a,cx,cy)-fDist(b,cx,cy))[0]||null}

function acMig(){if(!S||S.acV>=1)return;const hs=S.b.filter(isAc),fs=S.b.filter(b=>b.type==='feld'),pairs=[],cnt=new Map();
 for(const f of fs){f.farm=null;for(const h of hs){const d=fDist(h,f.x+1.5,f.y+1.5);if(d<ACR)pairs.push([d,f,h])}}pairs.sort((a,b)=>a[0]-b[0]);
 for(const[,f,h]of pairs){if(f.farm)continue;const n=cnt.get(h.id)||0;if(n>=ACALT)continue;f.farm=h.id;cnt.set(h.id,n+1)}
 for(const h of hs)if((cnt.get(h.id)||0)<ACMAX)h.ffree=1;S.acV=1;ACV++}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{acMig()}catch(e){console.error(e)}return r}}
{const o=newGame;newGame=function(){const r=o.apply(this,arguments);try{if(S)S.acV=1}catch(e){}return r}}

// ---------- Bauen ----------
{const o=canPlace;canPlace=function(type,x,y,self,rot){const r=o.apply(this,arguments);if(r||type!=='feld')return r;const cx=x+1.5,cy=y+1.5;
 if(self){const f=byId(self),h=f&&farmOf(f);return h&&fDist(h,cx,cy)>=ACR?acT('Zu weit weg von seinem Ackerhof (höchstens 8 Felder).','Too far from its arable farm (at most 8 tiles).'):''}
 const A=acpl();if(A){const h=byId(A.hof);if(!isAc(h))return acT('Der Ackerhof ist nicht mehr da.','The arable farm is gone.');if(fieldCount(h)>=ACMAX)return acT('Dieser Ackerhof hat schon 3 Felder.','This arable farm already has 3 fields.');
  return fDist(h,cx,cy)>=ACR?acT('Das Feld muss nah am Ackerhof liegen (höchstens 8 Felder).','The field must be close to the arable farm (at most 8 tiles).'):''}
 if(!S.b.some(h=>isAc(h)&&fDist(h,cx,cy)<ACR))return acT('Kein Ackerhof in der Nähe (höchstens 8 Felder).','No arable farm nearby (at most 8 tiles).');
 return fTarget(cx,cy)?'':acT('Die Ackerhöfe hier haben schon je 3 Felder. Baue einen weiteren Ackerhof.','The arable farms here already have 3 fields each. Build another arable farm.')}}
{const o=costOf;costOf=function(t){const A=t==='feld'&&acpl();if(A&&A.free)return 0;return o.apply(this,arguments)}}
{const o=reqMsg;reqMsg=function(t){if(t==='feld'&&acpl())return'';return o.apply(this,arguments)}}
{const o=attachTxt;attachTxt=function(g){if(g.type!=='feld')return o(g);const A=acpl(),h=A?byId(A.hof):g.mv?farmOf(g.mv):fTarget(g.x+1.5,g.y+1.5);
 if(!h)return acT('kein Ackerhof mit Platz in der Nähe','no arable farm with room nearby');const n=fieldCount(h)+(g.mv?0:1);
 return`${acT('für','for')} ${acName(h)} (${acT('Feld','field')} ${n} ${acT('von','of')} ${Math.max(n,ACMAX)})${A&&A.free?acT(' · kostenlos',' · free'):''}`}}
// Bau-Liste: Feld antippen, während ein Ackerhof noch ein Gratis-Feld hat → dieses zuerst
{const o=startPlace;startPlace=function(type,mv){if(type!=='feld'||mv){ACPL=null;return o.apply(this,arguments)}
 if(ACPL&&ACPL.st)ACPL=null;if(!ACPL){const h=S.b.filter(h=>isAc(h)&&h.ffree&&fieldCount(h)<ACMAX).sort((a,b)=>fDist(a,...w2t(cam.x,cam.y))-fDist(b,...w2t(cam.x,cam.y)))[0];if(h)ACPL={hof:h.id,free:1}}
 if(ACPL)ACPL.st=1;const r=o.apply(this,arguments);if(ACPL&&mode==='place'&&ghost&&ghost.type==='feld')try{acGhostNear()}catch(e){console.error(e)}return r}}
function acGhostNear(){const h=byId(ACPL.hof);if(!h)return;const c=hCtr(h);let best=null,bd=1e9;
 for(let y=Math.floor(c[1]-ACR);y<=c[1]+ACR;y++)for(let x=Math.floor(c[0]-ACR);x<=c[0]+ACR;x++){const d=Math.hypot(x+1.5-c[0],y+1.5-c[1]);const s=d+((x+1.5-c[0])+(y+1.5-c[1])<0?.6:0);if(d>=ACR||s>=bd)continue;if(canPlace('feld',x,y,0,0))continue;let rd=0;for(let j=0;j<3;j++)for(let i=0;i<3;i++)if(ROAD[ix(x+i,y+j)])rd++;const s2=s+rd*3;if(s2>=bd)continue;best=[x,y];bd=s2}
 if(!best)return;ghost.x=best[0];ghost.y=best[1];evalGhost();const w=W2(best[0]+1.5,best[1]+1.5);cam.x=w[0];cam.y=w[1];if(typeof clampCam==='function')clampCam()}
function acPlaceField(id){const h=byId(id);if(!isAc(h))return;if(fieldCount(h)>=ACMAX){toast(acT('Dieser Ackerhof hat schon 3 Felder.','This arable farm already has 3 fields.'));return}
 const free=!!h.ffree;if(!free){const c=costOf('feld');if(S.pts<c){toast(acT(`Dafür fehlen noch ${fmtP(c-S.pts)} Punkte.`,`You still need ${fmtP(c-S.pts)} points.`));return}}
 ACPL={hof:id,free};startPlace('feld',null);if(free)toast(acT('Platziere das Gratis-Feld für den Ackerhof. Erst dann geht die Arbeit los.','Place the free field for the arable farm. Work starts once it is there.'))}
{const o=placeB;placeB=function(type,x,y,rot){const b=o.apply(this,arguments);try{
 if(type==='ackerhof'){b.ffree=1;if(mode==='place'&&!window.TUT)ACNEW=b.id}
 if(type==='feld'){const A=acpl(),h=A?byId(A.hof):fTarget(x+1.5,y+1.5);b.farm=h?h.id:null;if(A){A.done=1;if(A.free&&h)h.ffree=0}ACV++}}catch(e){console.error(e)}return b}}
$('mOK').addEventListener('click',()=>{if(ACNEW==null)return;const id=ACNEW;ACNEW=null;setTimeout(()=>{if(!mode)acPlaceField(id)},420)});
$('mX').addEventListener('click',()=>{if(ACPL&&ACPL.st&&!ACPL.done&&ACPL.free&&mode!=='place')toast(acT('Das Gratis-Feld wartet beim Ackerhof. Ohne Feld wird dort nicht gearbeitet.','The free field is waiting at the arable farm. Without a field nobody works there.'));if(mode!=='place')ACPL=null});
{const o=demolish;demolish=function(b){const r=o.apply(this,arguments);if(b&&(b.type==='feld'||isAc(b)))ACV++;return r}}

// ---------- Arbeit und Umsatz ----------
{const o=holOff;holOff=function(p,dow){if(o.apply(this,arguments))return true;if(!p||!p.job||!S)return false;const b=byId(p.job);return!!(b&&b.type==='ackerhof'&&built(b)&&acN(b)===0)}}
{const o=prodInfo;prodInfo=function(b){const r=o.apply(this,arguments);if(!r||!b||b.type!=='ackerhof')return r;const n=acN(b);
 if(!n){r.m=0;r.f.push(acT('Kein Feld: Ohne Feld geht niemand zur Arbeit','No field: nobody goes to work without one'));return r}if(!r.m)return r;
 const k=ACMUL[Math.min(n,ACALT)];r.m*=k;r.f.push(acT(`${n} ${n===1?'Feld':'Felder'}: `,`${n} ${n===1?'field':'fields'}: `)+(k===1?acT('normal','normal'):`${k>1?'+':'−'}${Math.round(Math.abs(k-1)*100)} %`));return r}}
// Wer auf dem Ackerhof arbeitet, geht auf ein bestimmtes Feld und tut dort, was gerade dran ist
const ACSP=new Map();
function acSpots(f){const k=f.id+':'+f.x+','+f.y;let s=ACSP.get(f.id);if(s&&s.k===k)return s.s;const o=[];for(let j=0;j<3;j++)for(let i=0;i<3;i++)o.push([f.x+.3+i*.95+(j%2)*.2,f.y+.35+j*.95]);ACSP.set(f.id,{k,s:o});return o}
function acAnim(f,can){const s=fState(f);if(!can)return'hoe';return s.st===0?'plow':s.st===1?'sow':s.crop==='roggen'?'scythe':'dig'}
{const o=targetOf;targetOf=function(p,g){const r=o.apply(this,arguments);try{if(r&&r.key&&r.key[0]==='w'&&r.roam&&!p.kid){const b=byId(+r.key.slice(1));if(isAc(b)){const fs=fieldsOf(b);if(fs.length){const wk=fs.filter(fieldCan),L=wk.length?wk:fs,f=L[p.id%L.length];r.roam=acSpots(f);r.anim=acAnim(f,wk.length>0)}}}}catch(e){}return r}}

// ---------- Fenster ----------
function acFarmBox(b){const n=fieldCount(b),done=acN(b),cost=costOf('feld');let h=`<div class="kasse"><b>${acT('Felder','Fields')}: ${n} ${acT('von','of')} ${acMx(b)}</b>`;
 if(!done)h+=`<p style="color:var(--acc)">${n?acT('Das Feld wird noch angelegt.','The field is still being laid out.'):acT('Noch kein Feld. Ohne Feld geht niemand vom Ackerhof zur Arbeit.','No field yet. Without a field nobody from the farm goes to work.')}</p>`;
 h+=`<p>${acT(`Mehr Felder, mehr Umsatz: 1 Feld −20 %, 2 Felder normal, 3 Felder +15 %.${n>ACMAX?' Dieser Hof hat noch 4 Felder von früher: +30 %.':''} Die Leute vom Hof pflügen, säen und ernten.`,`More fields, more income: 1 field −20 %, 2 fields normal, 3 fields +15 %.${n>ACMAX?' This farm still has 4 fields from before: +30 %.':''} The farm workers plough, sow and harvest.`)}</p>`;
 if(n<ACMAX)h+=`<button class="btn${b.ffree?'':' light'}" data-acfield="${b.id}">${b.ffree?acT('Gratis-Feld platzieren','Place free field'):acT('Feld bauen','Build field')+' · '+cost}</button>`;
 return h+'</div>'}
{const o=farmHtml;farmHtml=function(b){return o(b).replace(/<h3>Felder \((\d+)\)<\/h3>/,(m,n)=>`<h3>${acT('Felder','Fields')} (${n} ${acT('von','of')} ${acMx(b)})</h3>`).replace(/<p>Noch keine Felder\.[^<]*<\/p>/,`<p>${acT('Noch kein Feld. Unter Übersicht lässt sich eins platzieren.','No field yet. You can place one under Overview.')}</p>`)}}
function acCand(f){const cur=farmOf(f);return S.b.filter(h=>isAc(h)&&h!==cur&&fieldCount(h)<ACMAX&&fDist(h,f.x+1.5,f.y+1.5)<=20).sort((a,b)=>fDist(a,f.x+1.5,f.y+1.5)-fDist(b,f.x+1.5,f.y+1.5))}
{const o=fieldHtml;fieldHtml=function(f){let h=o(f).replace(/^<p[^>]*>[\s\S]*?<\/p>/,'');const cur=farmOf(f),cand=acCand(f),last=cur&&fieldCount(cur)<=1;
 let top=cur?`<div class="kasse"><b>${acT('Gehört zu','Belongs to')}: ${esc(acName(cur))}</b><p>${acT('Felder dieses Hofs','Fields of this farm')}: ${fieldCount(cur)} ${acT('von','of')} ${acMx(cur)}.</p><button class="btn light mini" data-goto="${cur.id}">${acT('Zum Ackerhof','To the farm')}</button></div>`
  :`<p style="color:var(--acc)">${acT('Gehört zu keinem Ackerhof. So bestellt niemand das Feld. Weise es unten einem Ackerhof zu.','Belongs to no arable farm, so nobody works it. Assign it to a farm below.')}</p>`;
 if(cand.length||cur){top+=`<h3>${acT('Anderem Ackerhof zuweisen','Assign to another farm')}</h3>`;
  if(last)top+=`<p>${acT('Jeder Ackerhof behält mindestens ein Feld. Baue für diesen Hof erst ein weiteres Feld, dann lässt sich dieses umhängen.','Every arable farm keeps at least one field. Build another field for this farm first, then this one can be moved over.')}</p>`;
  top+=cand.length?'<div class="row">'+cand.map(b=>`<button class="btn light mini" data-ffarm="${b.id}"${last?' disabled':''}>${esc(acName(b))} · ${fieldCount(b)}/${ACMAX} · ${Math.round(fDist(b,f.x+1.5,f.y+1.5))} ${acT('Felder weg','tiles away')}</button>`).join('')+'</div>':`<p>${acT('Kein anderer Ackerhof mit Platz in der Nähe (bis 20 Felder).','No other arable farm with room nearby (up to 20 tiles).')}</p>`}
 return top+h}}
{const o=bldActions;bldActions=function(b){let h=o(b);if(b&&b.type==='feld'){const cur=farmOf(b);if(cur&&fieldCount(cur)<=1)h=h.replace(/<button class="btn [a-z]*" data-del>[\s\S]*?<\/button>/,`<button class="btn light" disabled>${acT('Letztes Feld','Last field')}</button>`)+`<p>${acT('Das letzte Feld eines Ackerhofs lässt sich nicht abreißen, nur versetzen.','The last field of an arable farm cannot be demolished, only moved.')}</p>`}return h}}
for(const id of['pB','rB'])$(id).addEventListener('click',e=>{let x=e.target.closest('[data-acfield]');if(x){e.stopPropagation();acPlaceField(+x.dataset.acfield);return}
 x=e.target.closest('[data-ffarm]');if(x){const f=byId(roomB);if(!f||f.type!=='feld')return;const cur=farmOf(f),h=byId(+x.dataset.ffarm);if(!isAc(h)||fieldCount(h)>=ACMAX)return;if(cur&&fieldCount(cur)<=1){toast(acT('Jeder Ackerhof behält mindestens ein Feld.','Every arable farm keeps at least one field.'));return}
  f.farm=h.id;ACV++;save();toast(acT(`Das Feld gehört jetzt zu: ${acName(h)}.`,`The field now belongs to: ${acName(h)}.`));if(typeof renderPanel==='function')renderPanel();else rerender()}},true);
if(typeof S!=='undefined'&&S)try{acMig()}catch(e){console.error(e)}

// ---------- Aussehen der Felder (6.51, Finn: „mach's gut aussehend“) ----------
// Feldrain aus Gras, Erde mit Furchen (Kamm hell, Tal dunkel), Pflanzen je Frucht gebündelt in wenigen Pfaden gezeichnet, Vogelscheuche auf manchen Feldern.
drawField=function(c,b,cx,cy,t){const P=isoP(cx,cy),s=b?fState(b):{st:2,crop:'kartoffel',gw:9},C=CROPS[s.crop],SN=SNO(),sw=SNOWV>.5,A=1.47,B=1.3,lo=zoom<.75,id=b?b.id:7;
 const g0=sw?'#e9eff7':(typeof gpal==='function'?gpal()[2]:GRASS[SEA][0]),rain=sw?'#dde6f0':mix(g0,'#3e6a2a',.18);
 const oct=(r,k)=>[P(-r+k,-r,0),P(r-k,-r,0),P(r,-r+k,0),P(r,r-k,0),P(r-k,r,0),P(-r+k,r,0),P(-r,r-k,0),P(-r,-r+k,0)];
 pf(c,oct(A,.22),rain,false);
 if(!lo&&!sw){c.fillStyle=mix(g0,'#24401c',.28);c.beginPath();for(let k=0;k<26;k++){const u=k/26*4,e=u%1,sd=Math.floor(u),q=[[-A+.07+e*2*(A-.07),-A+.07],[A-.07,-A+.07+e*2*(A-.07)],[A-.07-e*2*(A-.07),A-.07],[-A+.07,A-.07-e*2*(A-.07)]][sd],p=P(q[0],q[1],0);c.moveTo(p[0]+2.6,p[1]);c.ellipse(p[0],p[1],2.6,1.2,0,0,6.283)}c.fill()}
 const soil=s.st===0?(sw?'#e2e9f2':SEA===3?'#b09060':'#a88a5c'):(sw?'#d9e2ec':'#8a5a36'),dark=sw?'rgba(150,172,200,.55)':s.st===0?'rgba(90,64,36,.35)':'rgba(60,34,16,.55)',lite=sw?'rgba(255,255,255,.85)':s.st===0?'rgba(214,190,140,.45)':'rgba(196,146,100,.6)';
 pf(c,oct(B,.18),soil,false);
 // Furchen längs der x-Achse
 const R=[];for(let k=-1.12;k<=1.13;k+=.32)R.push(k);
 if(s.st>0||sw){c.lineCap='round';for(const[col,dy,w]of[[dark,.07,LW*1.5],[lite,-.04,LW*1.1]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(const k of R){const a=P(-B+.12,k+dy,0),z=P(B-.12,k+dy,0);c.moveTo(a[0],a[1]);c.lineTo(z[0],z[1])}c.stroke()}}
 else if(!lo){c.fillStyle=SEA===3?'rgba(200,170,90,.6)':'rgba(110,150,70,.6)';c.beginPath();for(let k=0;k<22;k++){const p=P(-1.15+hsh(k,id+7)*2.3,-1.15+hsh(id+7,k)*2.3,0);c.moveTo(p[0]+3,p[1]);c.ellipse(p[0],p[1],3,1.3,0,0,6.283)}c.fill();
  c.strokeStyle='rgba(150,120,70,.55)';c.lineWidth=LW*.7;c.beginPath();for(let k=0;k<30;k++){const p=P(-1.2+hsh(k,id+3)*2.4,-1.2+hsh(id+3,k)*2.4,0);c.moveTo(p[0],p[1]);c.lineTo(p[0]+.6,p[1]-2.4)}c.stroke()}
 // Pflanzen
 if(s.st>=2&&!(sw&&s.st!==2)){const f=s.st===3?1:Math.min(1,(s.gw+.5)/C.grow),ripe=s.st===3,col=sw?'#eef3fa':ripe?C.ripe:C.leaf,dk=sw?'#c9d6e6':mix(col,'#1e3a14',.35),hi=sw?'#ffffff':mix(col,'#ffffff',.3);
  const pts=[];for(const k of R)for(let j=-1.14;j<=1.15;j+=lo?.38:.25)pts.push([j+((Math.round(k*10)&1)?.06:0),k]);
  const blob=(cl,rx,ry,dy,sc)=>{c.fillStyle=cl;c.beginPath();for(const[x,y]of pts){const p=P(x,y,0),w=sc?sc(x,y):1;c.moveTo(p[0]+rx*w,p[1]-dy*w);c.ellipse(p[0],p[1]-dy*w,rx*w,ry*w,0,0,6.283)}c.fill()};
  const v=(x,y)=>.85+hsh(Math.round(x*40),Math.round(y*40)+id)*.3;
  if(f<.18&&!sw){blob(C.leaf,1.2,.9,.6)}
  else if(s.crop==='roggen'){const h=3+f*13;c.lineCap='round';c.strokeStyle=sw?'#eef3fa':dk;c.lineWidth=LW*1.4;c.beginPath();for(const[x,y]of pts){const p=P(x,y,0),wv=Math.sin(t*1.6+x*2+y*3)*(1+f);for(const o of lo?[0]:[-2.2,0,2.2]){const hh=h*v(x+o,y)*(o?.86:1);c.moveTo(p[0]+o,p[1]+(o?.6:0));c.lineTo(p[0]+o*1.25+wv,p[1]-hh)}}c.stroke();
   c.strokeStyle=col;c.lineWidth=LW;c.stroke();if(f>.55&&!sw){c.fillStyle=ripe?mix(C.ripe,'#a0701c',.2):hi;c.beginPath();for(const[x,y]of pts){const p=P(x,y,0),wv=Math.sin(t*1.6+x*2+y*3)*(1+f);for(const o of lo?[0]:[-2.2,0,2.2]){const q=[p[0]+o*1.25+wv,p[1]-h*v(x+o,y)*(o?.86:1)];c.moveTo(q[0]+1.3,q[1]-1);c.ellipse(q[0],q[1]-1,1.2,2.5,.2,0,6.283)}}c.fill()}}
  else if(s.crop==='kohl'){const r=1.2+f*3.6;blob(dk,r*1.15,r*.85,r*.45,v);blob(col,r,r*.72,r*.62,v);if(f>.45)blob(hi,r*.42,r*.3,r*.75,v)}
  else if(s.crop==='rueben'){const r=1+f*3;if(ripe||f>.7)blob(sw?'#eef3fa':'#a84a5e',r*.6,r*.42,0,v);c.fillStyle=dk;c.beginPath();for(const[x,y]of pts){const p=P(x,y,0),w=v(x,y);for(const a of[-1,0,1]){const q=[p[0]+a*r*.8*w,p[1]-r*.9*w];c.moveTo(q[0]+r*.55*w,q[1]);c.ellipse(q[0],q[1],r*.55*w,r*.32*w,a*.6,0,6.283)}}c.fill();blob(col,r*.45,r*.3,r*1.15,v)}
  else{const r=1+f*3.6;blob(dk,r*1.2,r*.8,r*.5,v);blob(col,r*.95,r*.66,r*.78,v);if(!sw&&!ripe&&f>.65){c.fillStyle='#f6f2f2';c.beginPath();for(const[x,y]of pts){if(hsh(Math.round(x*30),Math.round(y*30)+id)<.55)continue;const p=P(x,y,0);c.moveTo(p[0]+1.2,p[1]-r*1.2);c.ellipse(p[0],p[1]-r*1.2,1.2,1,0,0,6.283)}c.fill()}}}
 // Rand der Erde
 c.strokeStyle=sw?'rgba(140,160,190,.5)':'rgba(70,46,24,.5)';c.lineWidth=LW;c.beginPath();const ob=oct(B,.18);ob.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();
 // Feldsteine und Vogelscheuche
 if(b&&hsh(id,91)>.4)scarecrow(c,P(-.15+hsh(id,3)*.3,-.95,0),t,sw,id)};
function scarecrow(c,p,t,sw,id){const x=p[0],y=p[1],w=Math.sin(t*1.3+id)*1.2;el(c,x+3,y+1,6,2,'rgba(40,40,60,.18)',false);
 ln(c,[x,y],[x,y-30],OUT,LW*2.6);ln(c,[x,y],[x,y-30],'#7a4b2e',LW*1.3);ln(c,[x-11,y-22+w*.3],[x+11,y-22-w*.3],OUT,LW*2.4);ln(c,[x-11,y-22+w*.3],[x+11,y-22-w*.3],'#7a4b2e',LW*1.1);
 pf(c,[[x-7,y-24],[x+7,y-24],[x+8+w,y-11],[x-8+w,y-11]],['#6a7fa8','#a84a3a','#5f8a4a'][id%3]);ln(c,[x-8+w,y-11],[x-10+w,y-8],'#e2c25a',LW);ln(c,[x+8+w,y-11],[x+10+w,y-8],'#e2c25a',LW);
 for(const a of[-1,1]){ln(c,[x+a*11,y-22-a*w*.3],[x+a*13,y-19-a*w*.3],'#e2c25a',LW*1.1)}
 el(c,x,y-29,4.2,4.4,'#e8d8a8');el(c,x,y-32.5,8,2.2,sw?'#f4f8fd':'#c9a046');pf(c,[[x-4,y-32.5],[x+4,y-32.5],[x+3,y-38],[x-3,y-38]],sw?'#f4f8fd':'#c9a046');
 el(c,x-1.4,y-29.5,.7,.7,OUT,false);el(c,x+1.4,y-29.5,.7,.7,OUT,false)}
