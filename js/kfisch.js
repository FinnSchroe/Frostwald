// ---------- Küstenfischerei mit eigenem Steg (6.88, Finn) ----------
// Gebäude 'kfischerei': steht direkt am Meer und bringt einen eigenen Steg mit. Er hat zwei Liegeplätze mit Booten und lässt sich KFMAX-mal verlängern (b.lev), je Stufe zwei Plätze mehr.
// Wer keinen Platz im Boot hat, fängt nichts. Mit den Stegen für Fähre und Dampfer hat er nichts zu tun, die sind nicht ausbaubar.
// b.kj = [Feld x, Feld y, Richtung x, Richtung y] des ersten Stegfelds auf der ganzen Karte. Festgelegt beim Bauen und Versetzen, damit spätere Häuser den Steg nicht drehen.
// Mitspieler: gInfo schickt kf mit (Lage und Stufe je Steg), so sieht man ihn auch bei den Nachbarn. Ältere Versionen überlesen das Feld.
const KFMAX=2,KFCELLS=5,kfBerths=b=>2+2*(b.lev||0),kfLen=lev=>2.1+.9*lev,kfPrice=b=>Math.round(120*(1+(b.lev||0))*priceI());
Object.assign(BT,{kfischerei:{n:'Küstenfischerei',kind:'work',w:3,h:2,job:['Küstenfischer','Küstenfischerin'],slots:6,min:1,rate:2.5,cost:170,u:10,tal:1,need:'kfsteg',d:'Fischerhaus mit eigenem Steg. Am Anfang liegen dort zwei Boote, für mehr Fischer verlängerst du den Steg zweimal. Braucht offenes Meer vor der Tür, mit Abstand zum Steg der Fähre.'}});
TALSTUFEN.push([10,['kfischerei']]);
WST.kfischerei=WST.fischerei;if(typeof CUST!=='undefined'&&CUST.fischerei)CUST.kfischerei=CUST.fischerei;
if(typeof MKTG!=='undefined')MKTG.kfischerei=MKTG.fischerei;
TALWALL.kfischerei='fischer';

// ----- Platz für den Steg -----
// KFSP: Meer, das für Stege und Liegeplätze tabu ist: Fahrrinne der Dampfer, Fährlinien, Anlegestellen
let KFSP=null,KFG=null;const KFC=new Map();
function kfBlock(){const G=talGrid();if(KFG===G&&KFSP)return KFSP;talRoads();KFG=G;KFC.clear();const M=KFSP=new Uint8Array(TALW*TALH);
 const mark=(x,y,r)=>{for(let b=Math.floor(y-r);b<=y+r;b++)for(let a=Math.floor(x-r);a<=x+r;a++)if(a>=0&&b>=0&&a<TALW&&b<TALH&&Math.hypot(a+.5-x,b+.5-y)<=r)M[a+b*TALW]=1};
 for(const d of[-1,1])for(const isl of[null,[0,1,2,3]])for(const p of damWay(d,isl).P)mark(p[0],p[1],2.6);
 for(let c=0;c<TALC;c++){const f=ferY(c);for(let y=f[0]-4;y<=f[1]+4;y+=.5)mark(talHX(c)+.5,y,4);for(const q of[ferHome(c),ferHome(c+TALC),damB(c),damI(c)])mark(q[0],q[1],3.4)}
 return M}
const kfSea=(x,y)=>{const j=x+y*TALW;return x>=0&&y>=0&&x<TALW&&y<TALH&&talGrid().T[j]===4&&!talRoads()[j]};
// Alle möglichen Stege eines Hauses (Felder der ganzen Karte), die vordere Seite zuerst, damit der Steg nicht hinter dem Haus verschwindet
function kfSpots(X,Y,w,h){const B=kfBlock(),key=X+','+Y+','+w+','+h;if(KFC.has(key))return KFC.get(key);const out=[];
 for(const[dx,dy,n]of[[0,1,w],[1,0,h],[0,-1,w],[-1,0,h]])for(const k of Array.from({length:n},(_,i)=>i).sort((a,b)=>Math.abs(a-(n-1)/2)-Math.abs(b-(n-1)/2))){
  const x=dx?(dx>0?X+w:X-1):X+k,y=dy?(dy>0?Y+h:Y-1):Y+k;let ok=true;
  for(let s=0;s<KFCELLS&&ok;s++)for(const t of s?[-1,0,1]:[0]){const a=x+dx*s+dy*t,b=y+dy*s+dx*t;if(!kfSea(a,b)||B[a+b*TALW]){ok=false;break}}
  if(ok&&kfOut([x,y,dx,dy]).length>5)out.push([x,y,dx,dy])}
 KFC.set(key,out);return out}
// Fanggründe: offene See, die vom Stegende aus ohne Kreuzen der Fahrrinne zu erreichen ist. prev führt zurück zum Steg
function kfSearch(j){const B=kfBlock(),s=j[0]+j[2]*(KFCELLS-1)+(j[1]+j[3]*(KFCELLS-1))*TALW,prev=new Map([[s,-1]]),dist=new Map([[s,0]]),q=[s],out=[];
 for(let k=0;k<q.length;k++){const c=q[k],d=dist.get(c);if(d>=5)out.push(c);if(d>=13)continue;const x=c%TALW,y=c/TALW|0;for(const[a,b]of NB){const n=x+a+(y+b)*TALW;if(prev.has(n)||!kfSea(x+a,y+b)||B[n]||(x+a-j[0])*j[2]+(y+b-j[1])*j[3]<KFCELLS-1)continue;prev.set(n,c);dist.set(n,d+1);q.push(n)}}
 return{out,prev,dist}}
const kfOut=j=>kfSearch(j).out;
const kfCells=j=>Array.from({length:KFCELLS},(_,s)=>[j[0]+j[2]*s+.5,j[1]+j[3]*s+.5]);
// Abstand zu den anderen eigenen Stegen und zum Liegeplatz des eigenen Dampfers
function kfFree(j,self){const C=kfCells(j),near=(P,r)=>C.some(a=>P.some(p=>Math.hypot(a[0]-p[0],a[1]-p[1])<r));
 for(const b of S.b){if(b.id===self)continue;if(b.type==='kfischerei'&&b.kj&&near(kfCells(b.kj),3))return false;if(b.type==='dampfer'){const X=b.x+S.tal.ox,Y=b.y+S.tal.oy,m=damMoor(X,Y)||damMoor(X,Y,1);if(m&&near([[m[0]-1.2,m[1]+1.2],m,[m[0]+1.2,m[1]-1.2]],2.4))return false}}
 return true}
function kfPick(x,y,rot,self){const d=DT('kfischerei',rot||0);return kfSpots(x+S.tal.ox,y+S.tal.oy,d.w,d.h).find(j=>kfFree(j,self))||null}
// Steg eines stehenden Hauses. Passt der gemerkte nicht mehr zum Haus, wird er neu bestimmt.
function kfJet(b){const d=DT(b.type,b.rot||0),X=b.x+S.tal.ox,Y=b.y+S.tal.oy,j=b.kj;
 if(j){const x=j[0]-j[2],y=j[1]-j[3];if(x>=X&&y>=Y&&x<X+d.w&&y<Y+d.h&&(j[0]<X||j[1]<Y||j[0]>=X+d.w||j[1]>=Y+d.h))return j}
 const n=kfPick(b.x,b.y,b.rot,b.id);if(n)b.kj=n;return n}
{const o=needOK;needOK=function(type,x,y,rot){const nd=BT[type]&&BT[type].need;
 if(nd==='kfsteg'){if(!S.tal)return TLx('Nur an der Küste.','Only on the coast.');const g=ghost&&ghost.mv!=null&&ghost.type===type?(ghost.mv.id||ghost.mv):null;return kfPick(x,y,rot,g)?'':TLx('Der eigene Steg braucht offenes Meer direkt am Haus, mit Abstand zu Fähre und Dampfern.','Its own jetty needs open sea right by the house, clear of the ferry and steamers.')}
 const r=o.apply(this,arguments);if(r||nd!=='dampf'||!S.tal)return r;const m=damMoor(x+S.tal.ox,y+S.tal.oy);
 return m&&S.b.some(b=>b.type==='kfischerei'&&b.kj&&kfCells(b.kj).some(c=>[-1.2,0,1.2].some(k=>Math.hypot(c[0]-m[0]-k,c[1]-m[1]+k)<2.4)))?TLx('Hier ist der Steg der Küstenfischerei im Weg.','The jetty of the coastal fishery is in the way here.'):r}}
{const o=needTxt;needTxt=function(d){return d.need==='kfsteg'?TLx('direkt am Meer, neben dem Fährsteg ist zu eng','right by the sea, not beside the ferry jetty'):o(d)}}
{const o=placeB;placeB=function(type){const b=o.apply(this,arguments);if(type==='kfischerei'&&S.tal)kfJet(b);return b}}
{const o=moveB;moveB=function(b){const r=o.apply(this,arguments);if(b.type==='kfischerei'&&S.tal){b.kj=null;kfJet(b)}return r}}
// Vorschau gleich an einen passenden Platz am Meer setzen
{const o=startPlace;startPlace=function(type,mv){const r=o.apply(this,arguments);if(type==='kfischerei'&&!mv&&S.tal&&ghost){const a=hafAnchor(),sp=a&&hafSpot(type,a,30);if(sp){ghost.x=sp[0];ghost.y=sp[1];ghost.rot=sp[2];const d=DT(type,sp[2]),c=W2(sp[0]+d.w/2,sp[1]+d.h/2);cam.x=c[0];cam.y=c[1];clampCam();evalGhost()}}return r}}

// ----- Boote und Leute -----
const kfOpen=b=>built(b)&&!b.dec&&!b.burn;
function kfCrew(b,day){if(!kfOpen(b))return[];const dow=((day%7)+7)%7,st=careStay(dow);return workers(b).filter(p=>worksOn(p,dow,st)).sort((a,c)=>a.id-c.id).slice(0,kfBerths(b))}
// Liegeplatz k auf der ganzen Karte, paarweise links und rechts vom Steg
const kfBerth=(j,k)=>{const a=1.45+(k>>1)*.9,s=(k%2?1:-1)*.68;return[j[0]+.5-j[2]*.5+j[2]*a+j[3]*s,j[1]+.5-j[3]*.5+j[3]*a+j[2]*s]};
const KFW=new Map();
function kfPath(j,k,seed){kfBlock();const key=j.join()+'|'+k+'|'+seed;if(KFW.has(key))return KFW.get(key);if(KFW.size>120)KFW.clear();const{out,prev}=kfSearch(j);let r=null;
 if(out.length){const h=kfBerth(j,k),p=[];let c=out[Math.floor(hsh(seed,k+3)*out.length)%out.length];for(;c!==-1;c=prev.get(c))p.push([c%TALW+.5,(c/TALW|0)+.5]);p.reverse();
  // vom Platz erst gerade hinaus bis neben das Stegende
  const s=k%2?.68:-.68,e=KFCELLS-1;p[0]=[j[0]+.5+j[2]*e+j[3]*s,j[1]+.5+j[3]*e+j[2]*s];p.unshift(h);r=p}
 KFW.set(key,r);return r}
const KF0=8.3,KF1=15.6;
function kfBoats(b){const j=kfJet(b);if(!j)return[];const g=gNow(),h=g%24,day=Math.floor(g/24),C=kfOpen(b)?kfCrew(b,day):[],out=[];
 for(let k=0;k<kfBerths(b);k++){const home=kfBerth(j,k),p=C[k];let pos=home,o=0;if(p&&!p.sick&&h>=KF0&&h<KF1){const seed=b.id*17+k*5+day*3,w=kfPath(j,k,seed);if(w){const m=9.6+k*.05,n=14.3+k*.06;o=1;
    if(h<m)pos=alongPath(w,(h-KF0)/(m-KF0));else if(h>=n)pos=alongPath(w,1-(h-n)/(KF1-n));else{const e=w[w.length-1],q=g*.35+seed;pos=[e[0]+Math.sin(q-seed)*.2,e[1]+Math.sin((q-seed)*1.3)*.15]}}}
  out.push({k,pos:[pos[0]-S.tal.ox,pos[1]-S.tal.oy],out:o,pid:o?p.id:null})}
 return out}
{const o=targetOf;targetOf=function(p,g){const r=o.apply(this,arguments);if(!r||!p.job||!S.tal||r.key!=='w'+p.job)return r;const b=byId(p.job);if(!b||b.type!=='kfischerei')return r;const h=g%24;if(h<KF0||h>=KF1||p.sick||!kfCrew(b,Math.floor(g/24)).includes(p)||!kfJet(b))return r;return{key:'kf'+b.id,tile:b.ent,hide:true}}}
{const o=prodInfo;prodInfo=function(b){const r=o.apply(this,arguments);if(!r||!r.m||!b||b.type!=='kfischerei')return r;const n=r.n||0,s=kfBerths(b);
 if(n>s){r.m*=s/n;r.f.push(TLx(`Boote für ${s} von ${n} Fischern: ×${Math.round(s/n*100)} %`,`boats for ${s} of ${n} fishers: ×${Math.round(s/n*100)} %`))}
 if(iced()){r.m*=.75;r.f.push(TLx('Winter: kalt und stürmisch, weniger Fang: ×75 %','winter: cold and stormy, smaller catch: ×75 %'))}return r}}
{const o=gInfo;gInfo=function(){const r=o.apply(this,arguments);try{const L=S.b.filter(b=>b.type==='kfischerei'&&b.kj).map(b=>[...b.kj,b.lev||0]);if(!L.length)return r;const I=JSON.parse(r);I.kf=L;return JSON.stringify(I)}catch(e){return r}}}

// ----- Zeichnen: Steg in Stücken von einem Feld, damit Boote davor und dahinter richtig liegen -----
function kfSteg(c,x,y,dx,dy,a,b,end){const L=-5,w=.27,SN=SNO(),top=SN?'#d9d2c6':'#b98f60',P=(u,v)=>W2(x+.5-dx*.5+dx*u+dy*v,y+.5-dy*.5+dy*u+dx*v),z=(q,d=0)=>[q[0],q[1]+L+d];
 const q=[P(a,-w),P(b,-w),P(b,w),P(a,w)],m=q.reduce((s,p)=>s+p[1],0)/4;
 for(const[u,v]of[[a+.12,-w],[a+.12,w],...(end?[[b-.08,-w],[b-.08,w]]:[])]){const p=P(u,v);ln(c,z(p),[p[0],p[1]+6],'#4a3020',LW*2)}
 for(let k=0;k<4;k++){const e=q[k],f=q[(k+1)%4];if((e[1]+f[1])/2>m)pf(c,[z(e),z(f),z(f,3),z(e,3)],k%2?'#5a3a24':'#6a4a30',false)}
 pf(c,q.map(p=>z(p)),top,false);for(let u=a+.25;u<b;u+=.25)ln(c,z(P(u,-w)),z(P(u,w)),'rgba(60,35,20,.45)',LW*.6);
 ln(c,z(q[0]),z(q[1]),OUT,LW*.8);ln(c,z(q[3]),z(q[2]),OUT,LW*.8);if(end){ln(c,z(q[1]),z(q[2]),OUT,LW*.8);const p=z(P(b-.12,w-.06));cyl(c,p[0],p[1],2.2,7,'#5a3a24','#7a5232')}}
function kfDraw(ob,t,vis,j,lev,boats){const x=j[0]-S.tal.ox,y=j[1]-S.tal.oy,[,,dx,dy]=j,Lg=kfLen(lev);if(!vis(x+.5+dx*2,y+.5+dy*2,160))return;
 for(let a=0;a<Lg-.01;a++){const b=Math.min(Lg,a+1),u=(a+b)/2-.5;ob.push([x+y+1+(dx+dy)*u-.05,()=>kfSteg(ctx,x,y,dx,dy,a,b,b===Lg)])}
 for(const B of boats){const c=W2(...B.pos);if(vis(B.pos[0],B.pos[1],60))ob.push([B.pos[0]+B.pos[1],()=>drawFishBoat(ctx,c[0],c[1],t,B.k,B.out,B.out)])}}
{const o=reiObs;reiObs=function(ob,t,L,n,vis){o.apply(this,arguments);if(!S.tal)return;
 for(const b of S.b)if(b.type==='kfischerei'&&(built(b)||b.lev)){const j=kfJet(b);if(j)kfDraw(ob,t,vis,j,b.lev||0,kfBoats(b))}
 for(const N0 of SHNB){if(!N0||!Array.isArray(N0.kf))continue;for(const q of N0.kf.slice(0,4)){if(!Array.isArray(q)||q.length<5||!q.every(Number.isInteger)||Math.abs(q[2])+Math.abs(q[3])!==1)continue;const lev=clamp(q[4],0,KFMAX);kfDraw(ob,t,vis,q,lev,Array.from({length:2+2*lev},(_,k)=>{const p=kfBerth(q,k);return{k,out:0,pos:[p[0]-S.tal.ox,p[1]-S.tal.oy]}}))}}
 if(ghost&&ghost.type==='kfischerei'&&ghost.ok!==false){const j=kfPick(ghost.x,ghost.y,ghost.rot,ghost.mv?ghost.mv.id||ghost.mv:null);if(j)ob.push([1e6,()=>{ctx.save();ctx.globalAlpha=.7;kfSteg(ctx,j[0]-S.tal.ox,j[1]-S.tal.oy,j[2],j[3],0,kfLen(0),true);ctx.restore()}])}}}
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){if(type!=='kfischerei')return o.apply(this,arguments);const s=o.call(this,c,'fischerei',v,face,t,lit,L);return s&&Object.assign({},s,{wl:'#c9b48e',wr:'#a48c66',rc:'#3f6f6a',sh:'#2f5652'})}}

// ----- Boote antippen -----
{const o=shipsNow;shipsNow=function(){const L=o.apply(this,arguments);if(S.tal)for(const b of S.b){if(b.type!=='kfischerei'||!built(b))continue;for(const B of kfBoats(b)){const p=B.pid!=null&&S.p.find(q=>q.id===B.pid);
  L.push({key:'Q'+b.id+'_'+B.k,k:'fisch',pos:B.pos,w:18,h:28,mv:!!B.out,title:TLx('Fischerboot','Fishing boat'),sub:B.out?TLx('Draußen beim Fischen','Out fishing'):TLx('Liegt am Steg der Küstenfischerei','Moored at the jetty of the coastal fishery'),crew:p?[{p,r:TLx('von der Küstenfischerei','from the coastal fishery'),v:1}]:[],pass:[]})}}return L}}

// ----- Bedienung -----
function kfHtml(b){const n=kfBerths(b),w=workers(b).length,lev=b.lev||0,full=lev>=KFMAX;
 return`<b>${TLx(`Eigener Steg: ${n} Liegeplätze mit Booten`,`Own jetty: ${n} berths with boats`)}</b><p>${TLx(`Hier arbeiten ${w} von höchstens ${BT.kfischerei.slots} Fischern. Jeder braucht ein Boot.`,`${w} of up to ${BT.kfischerei.slots} fishers work here. Each needs a boat.`)}${w>n?` <span style="color:var(--acc)">${TLx('Es fehlen Boote: Verlängere den Steg.','There are not enough boats: extend the jetty.')}</span>`:''}</p>${full?`<p>${TLx('Länger geht dieser Steg nicht.','This jetty cannot get any longer.')}</p>`:`<button class="btn" data-kfx="${b.id}">${TLx('Steg verlängern (+2 Boote)','Extend jetty (+2 boats)')} · ${kfPrice(b)}</button>`}`}
{const o=bldPanel;bldPanel=function(){const r=o.apply(this,arguments);const b=byId(roomB);if(b&&b.type==='kfischerei'&&S.tal&&built(b)){const d=document.createElement('div');d.className='kasse';d.innerHTML=kfHtml(b);$('pB').appendChild(d)}return r}}
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&b.type==='kfischerei'&&S.tal&&(roomTab==='a'||roomTab==='wk')){const B=$('rB'),tb=B.querySelector('.tabs'),d=document.createElement('div');d.className='kasse';d.innerHTML=kfHtml(b);tb?tb.after(d):B.prepend(d)}}catch(e){fwErr(e,'kfisch')}return r}}
function kfExtend(b){if(!b||b.type!=='kfischerei'||window.VISIT||!built(b)||(b.lev||0)>=KFMAX)return;const c=kfPrice(b);
 if(S.pts<c){toast(TLx(`Dafür fehlen noch ${Math.ceil(c-S.pts)} Küstentaler.`,`You still need ${Math.ceil(c-S.pts)} coast thalers.`));return}
 cfAsk(TLx(`Steg für ${c} Küstentaler verlängern? Zwei Boote sind dabei.`,`Extend the jetty for ${c} coast thalers? Two boats are included.`),()=>{if((b.lev||0)>=KFMAX||!pay(c))return;b.lev=(b.lev||0)+1;const j=kfJet(b);if(j){const p=W2(j[0]+j[2]*2-S.tal.ox+.5,j[1]+j[3]*2-S.tal.oy+.5);puff(p[0],p[1],10)}
  toast(TLx('Der Steg ist länger: zwei Boote mehr.','The jetty is longer: two more boats.'));updHud();save();rerender()})}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-kfx]');if(x){e.stopPropagation();kfExtend(byId(+x.dataset.kfx))}},true);
