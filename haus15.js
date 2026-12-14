// ===== 6.31 (Finn): Fokusbewohner wieder entfernt =====
// Der Code bleibt im Spiel, wird aber nicht mehr angeboten: kein Reiter „Fokus“ unter Leute und auf der Personenkarte, keine Fragen,
// keine geplanten Ausflüge und Besorgungen. Beim ersten Durchlauf und täglich werden Plätze, offene Fragen und Pläne geleert.
// Die Freundschaftsstärken (S.fok.fp) und der Verlauf bleiben gespeichert. Tutorial „Fokusbewohner“ ist aus dem Menü genommen (tut.js).
const FOKOFF=true;let FOKCLR=0;
function fokClear(){if(!S||!S.fok)return;const F=S.fok;F.sl=[];F.q=[];F.out=[];F.err=[];F.gifts=[];if(typeof FWHO!=='undefined')for(const k in FWHO)delete FWHO[k]}
{const o=fokAdd;fokAdd=function(d){if(FOKOFF)return false;return o(d)}}
{const o=fokTake;fokTake=function(p){if(FOKOFF)return;return o(p)}}
{const o=fokDaily;fokDaily=function(){if(FOKOFF){try{fokClear()}catch(e){}return}return o()}}
{const o=updAgents;updAgents=function(dt,g){if(FOKOFF&&!FOKCLR&&S&&S.fok){FOKCLR=1;try{fokClear()}catch(e){}}return o(dt,g)}}

// ===== 6.33 (Finn): Koppeln erweitern, einem Hof zuweisen, mit Tor; Tiere werden morgens hin- und abends zurückgetrieben =====
// Felder der Koppel: die 3×2 Grundfläche plus k.ext (wie beim Dorfplatz, darum belegt occupy() sie mit). Das Tor ist eine Zaunkante,
// gespeichert relativ zur Koppel in k.kg = [x0,y0,x1,y1], damit es beim Versetzen mitwandert. Ohne k.kg wählt das Spiel die Kante zum Hof hin.
const KMAX=40,kExtCost=k=>Math.round((8+(k.ext||[]).length)*priceI());
const KSC=new Map();
function kSet(k){const key=k.x+','+k.y+':'+(k.ext||[]).map(e=>e.join('.')).join(';');const c=KSC.get(k.id);if(c&&c.k===key)return c.s;const s=new Set(bTiles(k).filter(([x,y])=>inMap(x,y)).map(([x,y])=>ix(x,y)));KSC.set(k.id,{k:key,s});return s}
function kEdgesAll(k){const s=kSet(k),inS=(x,y)=>inMap(x,y)&&s.has(ix(x,y)),E=[];
 for(const i of s){const x=tX(i),y=tY(i);if(!inS(x,y-1))E.push([x,y,x+1,y,x,y-1,x,y]);if(!inS(x,y+1))E.push([x,y+1,x+1,y+1,x,y+1,x,y]);if(!inS(x-1,y))E.push([x,y,x,y+1,x-1,y,x,y]);if(!inS(x+1,y))E.push([x+1,y,x+1,y+1,x+1,y,x,y])}
 return E}// [x0,y0,x1,y1, außen x,y, innen x,y]
const kOutOK=(x,y)=>{if(!inMap(x,y))return false;const i=ix(x,y);return!ELEV[i]&&!TREE[i]&&(!TT[i]||BRIDGE[i])&&(!OCC[i]||PLZ[i])};
// 6.34 (Finn): mehrere Tore je Koppel (k.kgs, relativ). Alte Spielstände mit k.kg werden übernommen.
const kRel=(k,e)=>[e[0]-k.x,e[1]-k.y,e[2]-k.x,e[3]-k.y];
function kGates(k){const E=kEdgesAll(k);if(!E.length)return[];if(k.kg&&!k.kgs){k.kgs=[k.kg];delete k.kg}const L=(k.kgs||[]).map(r=>E.find(e=>e[0]-k.x===r[0]&&e[1]-k.y===r[1]&&e[2]-k.x===r[2]&&e[3]-k.y===r[3])).filter(Boolean);return L.length?L:[kGateAuto(k,E)].filter(Boolean)}
// Tor für den Trieb: das zum Hof nächste
function kGate(k){const G=kGates(k);if(G.length<2)return G[0]||null;const f=kFarm(k)||pastureOwner(k)[0];if(!f||!f.ent)return G[0];let b=G[0],bd=1e9;for(const e of G){const d=Math.hypot(e[4]+.5-f.ent[0]-.5,e[5]+.5-f.ent[1]-.5);if(d<bd){bd=d;b=e}}return b}
function kGateAuto(k,E){
 const f=kFarm(k)||pastureOwner(k)[0],t=f&&f.ent?[f.ent[0]+.5,f.ent[1]+.5]:[k.x+1.5,k.y+3];let best=null,bd=1e9;
 for(const e of E){const d=Math.hypot((e[0]+e[2])/2-t[0],(e[1]+e[3])/2-t[1])+(kOutOK(e[4],e[5])?0:50);if(d<bd){bd=d;best=e}}return best}
const kIsGate=(k,e)=>kGates(k).some(g=>kSame(g,e));
const kGateIn=e=>[e[6]+.5,e[7]+.5],kGateOut=e=>[e[4]+.5,e[5]+.5];
const kSame=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3];
function kCanAdd(k,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const s=kSet(k),i=ix(x,y);if(s.has(i))return'Gehört schon zur Koppel.';if(s.size>=KMAX)return`Größer als ${KMAX} Felder geht nicht.`;
 if(!NB.some(([a,b])=>inMap(x+a,y+b)&&s.has(ix(x+a,y+b))))return'Nur direkt an der Koppel.';if(OCC[i])return'Hier steht etwas.';if(ROAD[i]||PLZ[i])return'Nicht über den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Erst den Baum fällen.';
 const ya=typeof yardAt==='function'&&yardAt(i);if(ya)return'Das gehört zu einem Garten.';for(const o of S.b)if(o.fence&&(DB(o).kind==='house'||isCare(o))&&fenceTiles(o).tiles.has(i))return'Das gehört zu einem Garten.';return''}
function kCanDel(k,x,y){const j=(k.ext||[]).findIndex(e=>e[0]===x&&e[1]===y);if(j<0)return-1;const s=new Set(kSet(k));s.delete(ix(x,y));const st=[...s][0],seen=new Set([st]),q=[st];
 while(q.length){const c=q.pop();for(const[a,b]of NB){const nx=tX(c)+a,ny=tY(c)+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(s.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}return seen.size===s.size?j:-2}
const kCap=k=>Math.min(24,Math.max(8,Math.round(kSet(k).size*1.4)));
// ---------- Bearbeiten: Felder dazu/weg, Tor versetzen ----------
let KXP=null;
function kxStart(k,m){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='kext';roomB=k.id;KXP={b:k.id,m:m||'f'};focusB(k,1.5);kxBar()}
function kxBar(){const k=KXP&&byId(KXP.b);if(!k)return;$('mX').textContent='Fertig';const G=KXP.m==='g',n=kSet(k).size,ng=kGates(k).length;
 showBar(`<span class="ltools"><button class="btn ${G?'light':''}" data-kxm="f">Felder</button><button class="btn ${G?'':'light'}" data-kxm="g">Tor</button></span><b>Koppel</b> · ${n} Felder · ${ng} ${ng===1?'Tor':'Tore'} · Platz für ${4+Math.floor((k.ext||[]).length/2)} Tiere<span class="lt">${G?'Zaunstück antippen: Tor dazu oder weg. Eine Koppel kann mehrere Tore haben, eins muss bleiben.':`Gelbes Feld antippen: dazukaufen für ${kExtCost(k)} Punkte. Rotes Feld antippen: wieder abgeben (ohne Erstattung).`}</span>`,false,null);$('mOK').hidden=true}
function kxTap(sx,sy){const k=KXP&&byId(KXP.b);if(!k)return;
 if(KXP.m==='g'){const[fx,fy]=w2tf(...s2w(sx,sy));let best=null,bd=.6;for(const e of kEdgesAll(k)){const px=clamp(fx,Math.min(e[0],e[2]),Math.max(e[0],e[2])),py=clamp(fy,Math.min(e[1],e[3]),Math.max(e[1],e[3])),d=Math.hypot(fx-px,fy-py);if(d<bd){bd=d;best=e}}
  if(!best){toast('Tippe direkt auf ein Zaunstück.');return}const G=kGates(k);if(G.some(g=>kSame(g,best))){if(G.length<2){toast('Ein Tor muss bleiben, sonst kommt niemand hinein.');return}k.kgs=G.filter(g=>!kSame(g,best)).map(g=>kRel(k,g))}else{if(!kOutOK(best[4],best[5])){toast('Vor dem Tor muss Platz sein, sonst kommt niemand hinein.');return}k.kgs=[...G.map(g=>kRel(k,g)),kRel(k,best)]}FBKK='';KFB=null;save();kxBar();return}
 const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;const j=kCanDel(k,x,y);
 if(j===-2){toast('Dann wäre die Koppel zweigeteilt.');return}
 if(j>=0){occupy(k,false);k.ext.splice(j,1);occupy(k,true);rebuildNet();KFB=null;save();kxBar();return}
 const e=kCanAdd(k,x,y);if(e){toast(e);return}if(!pay(kExtCost(k)))return;occupy(k,false);k.ext=k.ext||[];k.ext.push([x,y]);occupy(k,true);rebuildNet();KFB=null;const c=W2(x+.5,y+.5);puff(c[0],c[1],8);updHud();save();kxBar()}
{const o=tap;tap=function(sx,sy){if(mode==='kext'){kxTap(sx,sy);return}return o(sx,sy)}}
{const o=endMode;endMode=function(){if(mode==='kext'){const k=KXP&&byId(KXP.b);KXP=null;mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(k)openRoom(k);return}return o()}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-kxm]');if(x&&KXP){KXP.m=x.dataset.kxm;kxBar();return}});
for(const id of['pB','rB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);const k=byId(roomB);if(!k||k.type!=='koppel')return;let x;
 if(G('[data-kext]')){kxStart(k,'f');return}if(G('[data-kgate]')){kxStart(k,'g');return}
 if(x=G('[data-kfarm]')){const id=+x.dataset.kfarm;k.farm=id||null;KSC.delete(k.id);save();toast(id?`Die Koppel gehört jetzt zu: ${DB(byId(id)).n}${byId(id).fname?' von '+byId(id).fname:''}.`:'Die Koppel gehört jetzt allen Höfen in der Nähe.');renderPanel();return}});
// Panel der Koppel: wem sie gehört, auswählen, erweitern, Tor
const kFarmCand=k=>S.b.filter(b=>animTypes(b.type).length&&built(b)&&b.ent&&Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2))<=20);
{const o=koppelHtml;koppelHtml=function(k){const f=kFarm(k),cand=kFarmCand(k),n=kSet(k).size;let h=o(k);
 h+=`<h3>Wem gehört die Koppel?</h3><p>Ohne Zuweisung grasen hier die Tiere aller Höfe und Schäfereien bis 7 Felder entfernt. Weist du sie einem Hof zu, gehört sie nur ihm, auch wenn er weiter weg liegt (bis 20 Felder). Der Bauer treibt die Tiere morgens hin und abends zurück.</p><div class="row" style="flex-wrap:wrap;gap:6px">`;
 h+=`<button class="btn ${f?'light':''} mini" data-kfarm="0">Automatisch</button>`+cand.map(b=>`<button class="btn ${f===b?'':'light'} mini" data-kfarm="${b.id}">${esc(DB(b).n)}${b.fname?' '+esc(b.fname):''} · ${Math.round(Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2)))} Felder</button>`).join('')+'</div>';
 if(!cand.length)h+='<p>In 20 Feldern Umkreis gibt es keinen Hof mit Tieren.</p>';
 h+=`<h3>Größe und Tor</h3><div class="kasse"><b>${n} Felder · Platz für ${4+Math.floor((k.ext||[]).length/2)} Tiere</b><p>Jedes zweite zugekaufte Feld gibt dem Hof Platz für ein Tier mehr. Ein Feld kostet gerade ${kExtCost(k)} Punkte, jedes weitere etwas mehr. Durch das Tor treibt der Bauer die Tiere hinein und hinaus.</p><div class="row"><button class="btn" data-kext${n>=KMAX?' disabled':''}>Koppel erweitern</button><button class="btn light" data-kgate>Tor versetzen</button></div></div>`;return h}}
// ---------- Zeichnen: Gras, Zaun je Kante, Tor, Tiere über alle Felder ----------
const KGATE=new Map();// Tor offen bis (performance.now) je Koppel
const kGK=(k,e)=>k.id+':'+e.slice(0,4).join(','),kOpen=(k,ms,e)=>{const key=kGK(k,e||kGate(k)||[0,0,0,0]);KGATE.set(key,Math.max(KGATE.get(key)||0,performance.now()+(ms||1500)))};
const KANG=new Map();
const Pw=(a,b,z)=>{const w=W2(a,b);return[w[0],w[1]-(z||0)]};
function kGateDraw(k,e,t){const now=performance.now(),gk=kGK(k,e),open=(KGATE.get(gk)||0)>now;let a=KANG.get(gk)||0;a+=((open?1:0)-a)*.12;if(Math.abs(a)<.01)a=0;KANG.set(gk,a);
 const h0=[e[0],e[1]],h1=[e[2],e[3]],inx=e[6]-e[4],iny=e[7]-e[5],L=.92,ang=a*1.45,dx=(h1[0]-h0[0]),dy=(h1[1]-h0[1]),ex=h0[0]+(dx*Math.cos(ang)+inx*Math.sin(ang))*L,ey=h0[1]+(dy*Math.cos(ang)+iny*Math.sin(ang))*L;
 for(const p of[h0,h1]){const q=Pw(p[0],p[1]);ln(ctx,q,[q[0],q[1]-12],OUT,LW*2.8);ln(ctx,q,[q[0],q[1]-12],'#6a4126',LW*1.5)}
 const A0=Pw(h0[0],h0[1]),B0=Pw(ex,ey);for(const z of[3,6.5,10]){ln(ctx,[A0[0],A0[1]-z],[B0[0],B0[1]-z],OUT,LW*2);ln(ctx,[A0[0],A0[1]-z],[B0[0],B0[1]-z],'#b8875a',LW*1.1)}
 ln(ctx,[A0[0],A0[1]-3],[B0[0],B0[1]-10],'#a8784e',LW*1.1);ln(ctx,[B0[0],B0[1]],[B0[0],B0[1]-10],OUT,LW*2);ln(ctx,[B0[0],B0[1]],[B0[0],B0[1]-10],'#b8875a',LW*1.1)}
// Tiere wandern von Feld zu Feld (nur zu Nachbarfeldern, so bleiben sie auch in verwinkelten Koppeln drinnen)
const KWK=new Map();
function kWalk(k,seed,t){const s=kSet(k),arr=[...s],T=6.5,o=hsh(seed,1)*T,i=Math.floor((t+o)/T),f=(t+o)/T-i,key=k.id+':'+seed;let w=KWK.get(key);
 if(!w||!s.has(w.a)||!s.has(w.b)||i<w.i||i>w.i+20){const st=arr[Math.floor(hsh(seed,i)*arr.length)];w={i,a:st,b:st}}
 while(w.i<i){w.i++;w.a=w.b;const x=tX(w.a),y=tY(w.a),nb=[[0,0],...NB].map(([a,b])=>[x+a,y+b]).filter(([u,v])=>inMap(u,v)&&s.has(ix(u,v)));const q=nb[Math.floor(hsh(seed*3+w.i,7)*nb.length)];w.b=ix(q[0],q[1])}
 KWK.set(key,w);const pt=(c,j)=>[tX(c)+.3+hsh(seed+j,3)*.4,tY(c)+.3+hsh(seed,j*5+1)*.4],A=pt(w.a,i-1),B=pt(w.b,i);
 let x=B[0],y=B[1],mv=false;if(f<.45){const e=f/.45,sm=e*e*(3-2*e);x=A[0]+(B[0]-A[0])*sm;y=A[1]+(B[1]-A[1])*sm;mv=true}const sx=((B[0]-A[0])-(B[1]-A[1]))*MIRV;return[x,y,sx>=0?1:-1,mv]}
function kAnimals(k){const farm=S.b.find(f=>(f.animals||[]).length&&pastures(f).includes(k));if(!farm)return{farm:null,list:[]};const ps=pastures(farm),pi=ps.indexOf(k),day=onPasture(farm);
 const sel=farm.animals.map((a,j)=>[a,j]).filter(([a,j])=>(day||animPlace(farm,j)==='koppel')&&!(typeof inHerd==='function'&&inHerd(farm,j)));
 return{farm,list:sel.filter((x,n)=>n%ps.length===pi).slice(0,kCap(k)).filter(([a,j])=>!kDriving(farm,j))}}
{const o=drawKoppel;drawKoppel=function(c,b,cx,cy,t){if(!b||!built(b))return o(c,b,cx,cy,t)}}// gezeichnet wird in kObs
function kObs(ob,t,vis){const zz=animAsleep(),SN=SNO();for(const k of S.b){if(k.type!=='koppel'||!built(k))continue;if(!vis(k.x+1.5,k.y+1,12+(k.ext||[]).length))continue;const s=kSet(k),E=kEdgesAll(k),g=kGate(k),GS=kGates(k);
  let mn=1e9;for(const i of s)mn=Math.min(mn,tX(i)+tY(i));
  if(!SN)ob.push([mn-1.2,()=>{ctx.beginPath();for(const i of s){const x=tX(i),y=tY(i),a=Pw(x,y),b=Pw(x+1,y),c2=Pw(x+1,y+1),d=Pw(x,y+1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c2[0],c2[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()}ctx.fillStyle='rgba(120,170,80,.25)';ctx.fill()}]);
  for(const e of E){const m=(e[0]+e[2])/2+(e[1]+e[3])/2;if(GS.some(x=>kSame(x,e))){ob.push([m-1,()=>kGateDraw(k,e,t)]);continue}ob.push([m-1,()=>fence(ctx,Pw,[[e[0],e[1]],[e[2],e[3]]])])}
  const{farm,list}=kAnimals(k),D=farm&&DRV.get(farm.id),gi=g?kGateIn(g):[k.x+1.5,k.y+1];
  list.forEach(([a,j],n)=>{let w=zz?[tX([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(k.id,n)*.4,tY([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(n,3)*.4,hsh(n,3)<.5?1:-1,false]:kWalk(k,k.id*31+j*7,t*.9);
   // gerade angekommen: vom Tor aus auf die Weide verteilen
   const ar=D&&D.arr&&D.arr[k.id];if(ar&&!zz){const f=(t-ar)/5;if(f<1){const e2=f*f*(3-2*f);w=[gi[0]+(w[0]-gi[0])*e2,gi[1]+(w[1]-gi[1])*e2,w[2],true]}}
   ob.push([w[0]+w[1]-1,()=>{const p=W2(w[0],w[1]);animal(ctx,a.t,p[0],p[1],.9,zz?0:t,j+k.id,w[2],w[3])}])})}}
// ---------- Austrieb und Heimtrieb ----------
// Morgens ab 7 Uhr holt der Bauer die Tiere am Hof ab und führt sie zum Tor, abends ab 18:30 holt er sie am Tor ab und bringt sie zurück.
// Geht der Bauer nicht mit (krank, keiner da), laufen die Tiere den Weg allein. Nach 1,3 Spielstunden ist der Trieb in jedem Fall vorbei.
const DRV=new Map();
const farmerOf=b=>S.p.find(p=>p.job===b.id&&!p.sick&&!p.retired&&!p.kid);
const kDriving=(farm,j)=>{const D=DRV.get(farm.id);return!!(D&&D.on&&D.gs.some(G=>!G.done&&G.ks.has(j)))};
function driveGroups(F,ph){const ps=pastures(F);if(!ps.length||!F.ent)return[];const out=[];
 // gleiche Aufteilung auf die Koppeln wie beim Zeichnen (kAnimals), getrieben werden nur Tiere, die nachts im Stall stehen
 const base=F.animals.map((a,j)=>[a,j]).filter(([a,j])=>!(typeof inHerd==='function'&&inHerd(F,j)));
 ps.forEach((k,pi)=>{const g=kGate(k);if(!g)return;const sel=base.filter((x,n)=>n%ps.length===pi).slice(0,kCap(k)).filter(([a,j])=>animPlace(F,j)!=='koppel');if(!sel.length)return;
  const go=kGateOut(g),path=roamPath(F.ent,[g[4],g[5]],4000);if(!path)return;const P=[[F.ent[0]+.5,F.ent[1]+.5],...path.map(([x,y])=>[x+.5,y+.5])];
  out.push({k,ks:new Set(sel.map(x=>x[1])),an:sel,P:ph==='out'?P:[kGateIn(g),...P.slice().reverse()],gi:kGateIn(g),go,done:false,sh:null,t0:null,lead:pi===0,met:ph==='out'})});
 out.sort((a,b)=>b.an.length-a.an.length);out.forEach((G,i)=>G.lead=i===0);return out}
function pathAt(P,d){for(let i=1;i<P.length;i++){const s=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=s){const f=s?d/s:1;return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f,false]}d-=s}return[...P[P.length-1],true]}
function driveNow(F,g){if(SEA===0||!built(F)||F.dec||!(F.animals||[]).length||!F.ent)return null;const h=g%24;if(F.type==='schaefer'&&typeof herdNow==='function'&&herdNow(F,g))return null;
 if(h>=7&&h<8.3)return'out';if(h>=18.5&&h<19.8)return'in';return null}
let DRVT=0;
function driveUpd(t){const dt=clamp(t-DRVT,0,.25);DRVT=t;const g=gNow(),day=Math.floor(g/24);
 for(const F of S.b){if(!(F.animals||[]).length||!animTypes(F.type).length)continue;const ph=driveNow(F,g);let D=DRV.get(F.id);
  if(!ph){if(D&&D.on){D.on=false;D.gs=[]}continue}
  if(!D){D={on:false,gs:[],arr:{},key:''};DRV.set(F.id,D)}const key=ph+day;
  if(D.key!==key){D.key=key;D.on=true;D.ph=ph;D.gs=driveGroups(F,ph);D.ts=t;for(const G of D.gs)G.met=false}
  if(!D.on)continue;const fm=farmerOf(F),a=fm&&A.get(fm.id);
  for(const G of D.gs){if(G.done)continue;let anc,lead=false;
   const ag=G.lead&&a&&!a.hide&&typeof a.key==='string'&&a.key.slice(0,2)==='kd'&&a.key.endsWith('_'+F.id)?a:null;
   // Erst abholen: morgens warten die Tiere vor dem Hof, abends innen am Tor, bis der Bauer da ist (ohne Bauer gehen sie nach 25 s allein los)
   if(!G.met){const pick=ph==='out'?G.P[0]:G.go;anc=ph==='out'?G.P[0]:G.gi;
    if(ag&&Math.hypot(ag.x-pick[0],ag.y-pick[1])<1.4||!(G.lead&&fm)||!ag&&t-D.ts>25){G.met=true;G.t0=t}if(ph==='in'&&G.met)kOpen(G.k,2500)}
   if(anc==null){if(ag){anc=[ag.x,ag.y];lead=true}else{if(G.t0==null)G.t0=t;const q=pathAt(G.P,Math.max(0,t-G.t0)*1.1);anc=[q[0],q[1]];if(q[2])G.end=true}}
   if(!G.sh){const s0=G.an.map(([x,j],n)=>{if(ph==='in'){const w=kWalk(G.k,G.k.id*31+j*7,t*.9);return{x:w[0],y:w[1],f:1,mv:false}}return{x:G.P[0][0]+(hsh(n,F.id)-.5)*.6,y:G.P[0][1]+(hsh(F.id,n)-.5)*.6,f:1,mv:false}});G.sh=s0}
   // Ankunft
   const tgt=ph==='out'?G.go:G.P[G.P.length-1],dEnd=Math.hypot(anc[0]-tgt[0],anc[1]-tgt[1]);
   if(ph==='out'&&dEnd<2.2)kOpen(G.k);
   if(dEnd<1.1&&(lead||G.end)||G.end&&ph==='in'){G.done=true;if(ph==='out'){D.arr[G.k.id]=t;kOpen(G.k,3500)}continue}
   const mvx=anc[0]-(G.lx==null?anc[0]:G.lx),mvy=anc[1]-(G.ly==null?anc[1]:G.ly),ml=Math.hypot(mvx,mvy);if(ml>.002){const k2=Math.min(1,ml*3);G.dx=(G.dx||0)+(mvx/ml-(G.dx||0))*k2*.5;G.dy=(G.dy||0)+(mvy/ml-(G.dy||0))*k2*.5;const n=Math.hypot(G.dx,G.dy)||1;G.dx/=n;G.dy/=n}G.lx=anc[0];G.ly=anc[1];
   // Laufen: die Tiere in Zweierreihen hinter dem Bauern. Warten: lose Gruppe um den Sammelpunkt
   const walk=G.met&&(G.dx!=null);G.sh.forEach((s,i)=>{let gx,gy;if(walk){const row=Math.floor(i/2)+1,side=(i%2?1:-1)*(.32+hsh(i,F.id)*.1);gx=anc[0]-G.dx*(.75*row)-G.dy*side;gy=anc[1]-G.dy*(.75*row)+G.dx*side}else{const ang=hsh(i,F.id*3)*6.283,rr=.35+hsh(F.id,i*5)*.55;gx=anc[0]+Math.cos(ang)*rr;gy=anc[1]+Math.sin(ang)*rr*.8}
    const dx=gx-s.x,dy=gy-s.y,d=Math.hypot(dx,dy);if(d>12){s.x=gx;s.y=gy;s.mv=false;return}if(d>.12){const st=Math.min(d,1.25*dt*(1+d*.4));s.x+=dx/d*st;s.y+=dy/d*st;s.mv=true;const sx=(dx-dy)*MIRV;if(Math.abs(sx)>.02)s.f=sx>0?1:-1}else s.mv=false})}
  if(D.gs.every(G=>G.done))D.on=false}}
