// Übers Wasser: vom Anleger bis zum Kartenrand (beim Steg aufs Meer, beim Flusshafen den Fluss hinab)
function waterRoute(dock,pt){const k='W'+dock.id+':'+GX0+','+GY0+','+GW+','+GH;if(WRC.has(k))return WRC.get(k);let s=null;for(let r=0;r<=2&&s==null;r++)for(let j=-r;j<=r&&s==null;j++)for(let i=-r;i<=r;i++){const x=Math.floor(pt[0])+i,y=Math.floor(pt[1])+j;if(inMap(x,y)&&WET(ix(x,y))){s=ix(x,y);break}}
 if(s==null){WRC.set(k,null);return null}const prev=new Map([[s,-1]]),q=[s];let best=null,bs=-1;
 for(let i=0;i<q.length&&prev.size<7000;i++){const c=q[i];if(edgeD(tX(c),tY(c))===0){const sc=TT[c]===4?2:1;if(sc>bs){bs=sc;best=c;if(sc===2)break}}const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev.has(n)||!WET(n))continue;prev.set(n,c);q.push(n)}}
 if(best==null){WRC.set(k,null);return null}const p=[];for(let c=best;c!==-1;c=prev.get(c))p.push([tX(c)+.5,tY(c)+.5]);const ex=tX(best),ey=tY(best),dx=ex===GX0?-1:ex===GX0+GW-1?1:0,dy=dx?0:ey===GY0?-1:1;for(let m=1;m<=4;m++)p.unshift([ex+.5+dx*m,ey+.5+dy*m]);p.push(pt);WRC.set(k,p);return p}
function dockPt(w){const d=byId(w.dock);if(!d)return null;if(w.via==='steg')return berthPos(d,guestBerthK(d));const gs=gshedOf(d);return gs?[gs.x+.5,gs.y+.5]:hbCenter(d)}
function tilesPath(a,b){const p=bfs([Math.floor(a[0]),Math.floor(a[1])],[Math.floor(b[0]),Math.floor(b[1])]);return[a,...p.map(q=>[q[0]+.5,q[1]+.5])]}
// Ausflüge tagsüber: zum Dorfplatz, zur Kirche, zu einem Laden oder ans Wasser; Kaufleute stehen am Dorfplatz
function wandSights(w,inn){const out=[],pz=plazaB();if(pz)out.push(plazaSpot(pz,w.id+50,3));for(const b of S.b){if(!built(b)||!b.ent||b===inn)continue;if(b.type==='kirche'||hbSells(b)||b.type==='steg'||b.type==='leuchtturm'||b.type==='friedhof')out.push(b.ent)}return out}
function wandDayPath(w,inn,day,k){const key='D'+w.id+':'+day+':'+k+':'+netVer;if(WRC.has(key))return WRC.get(key);const pz=plazaB();let tgt;
 if(w.m&&pz)tgt=plazaSpot(pz,w.id+9,day);else{const sl=wandSights(w,inn);if(!sl.length){WRC.set(key,null);return null}tgt=sl[Math.floor(hsh(w.id*7+k,day)*sl.length)]}
 const p=tilesPath([inn.ent[0]+.5,inn.ent[1]+.5],[tgt[0]+.5,tgt[1]+.5]);WRC.set(key,p);return p}
// Wo ist der Gast gerade? null = nicht zu sehen (im Gasthaus oder weg)
function wandPos(w,g){const inn=byId(w.inn);if(!inn||!inn.ent||g<w.a0||g>=w.d1)return null;const ie=[inn.ent[0]+.5,inn.ent[1]+.5];
 const travel=(t0,t1,back)=>{const f=(g-t0)/(t1-t0);if(w.via==='land'){const p=landRoute(inn);if(!p)return null;return{pos:alongPath(p,back?1-f:f),mv:1}}
  const dp=dockPt(w),dk=byId(w.dock);if(!dp||!dk)return null;let wr;if(w.via==='hafen'){const hp=hbPath(dk);wr=hp?[...hp].reverse().concat([dp]):null}else wr=waterRoute(dk,dp);const half=.55;
  if(!back){if(f<half)return wr?{pos:alongPath(wr,f/half),boat:1}:null;return{pos:alongPath(tilesPath(dp,ie),(f-half)/(1-half)),mv:1}}
  if(f<1-half)return{pos:alongPath(tilesPath(dp,ie),1-f/(1-half)),mv:1};return wr?{pos:alongPath(wr,1-(f-(1-half))/half),boat:1}:null};
 if(g<w.arr)return travel(w.a0,w.arr,false);if(g>=w.dep)return travel(w.dep,w.d1,true);
 const day=Math.floor(g/24),h=g%24;if(badWx(g)||day===Math.floor(w.arr/24))return null;
 const win=w.m?[[9,16.5]]:[[9.5,12],[14,17]];for(let k=0;k<win.length;k++){const[a,b]=win[k];if(h<a||h>=b)continue;if(hsh(w.id*3+k,day)<.15)return null;const p=wandDayPath(w,inn,day,k);if(!p)return null;const L=pathLen(p),tw=Math.min((b-a)*.3,L/1.6/3+.15),f=h<a+tw?(h-a)/tw:h>=b-tw?1-(h-(b-tw))/tw:1;
  if(f>=1){const j=hsh(w.id,day*5+Math.floor(h*2));const e=p[p.length-1];return{pos:[e[0]+(j-.5)*.5,e[1]+(hsh(day,w.id)-.5)*.5],mv:0,stand:1}}return{pos:alongPath(p,f),mv:1}}
 return null}
// Gastboot am Anleger, solange der Gast da ist (beim Steg sichtbar, beim Flusshafen im Gästeschuppen)
function wandObs(ob,t,vis){const g=gNow();for(const w of S.wand||[]){const r=wandPos(w,g);
  if(w.via==='steg'&&g>=w.arr-.7&&g<w.dep+.7&&(!r||!r.boat)){const st=byId(w.dock);if(st){const bp=berthPos(st,guestBerthK(st));if(!vis||vis(bp[0],bp[1],60)){const c=W2(...bp);ob.push([bp[0]+bp[1],()=>drawRentBoat(ctx,c[0],c[1],t,w.id,0)])}}}
  if(!r)continue;const[x,y]=r.pos;if(vis&&!vis(x,y,40))continue;const c=W2(x,y),P=w.p;P.wtxt=wandTxt(w,r.txt||(g>=w.dep?TLx('auf dem Heimweg','on the way home'):g<w.arr?TLx('auf dem Weg ins Gasthaus','on the way to the inn'):TLx('schaut sich im Dorf um','is out exploring the village')));
  if(r.boat){ob.push([x+y,()=>w.via==='hafen'?drawRiverBoat(ctx,c[0],c[1],t,w.id,1):drawRentBoat(ctx,c[0],c[1],t,w.id,1)]);continue}
  ob.push([x+y-1,()=>{if(w.m&&r.stand){pf(ctx,[[c[0]+8,c[1]-2],[c[0]+20,c[1]+4],[c[0]+14,c[1]+7],[c[0]+2,c[1]+1]],'#a8784e');ctx.fillStyle='#e8c25a';ctx.fillRect(c[0]+7,c[1]-4,4,3);ctx.fillStyle='#c4442e';ctx.fillRect(c[0]+12,c[1]-2,4,3)}
   person(ctx,P,c[0],c[1],1,r.stand?'chat':null,t,!!r.mv,w.id,true);if(!w.m)ln(ctx,[c[0]-6,c[1]-20],[c[0]-8,c[1]+1],'#7a4b2e',LW*1.3);else{ctx.fillStyle='#8a6440';ctx.fillRect(c[0]-9,c[1]-19,5,8)}const s=w2s(c[0],c[1]);PHIT.push({p:P,x:s[0],y:s[1]})}])}
 // Gästeanleger am Steg markieren
 for(const st of stegsAll()){const bp=berthPos(st,guestBerthK(st)),n=stegN(),q=[bp[0]-n[0]*.35,bp[1]-n[1]*.35];if(vis&&!vis(q[0],q[1],60))continue;const c=W2(...q);ob.push([q[0]+q[1]+.1,()=>{ln(ctx,c,[c[0],c[1]-20],OUT,LW*2.2);ln(ctx,c,[c[0],c[1]-20],'#8a5236',LW);pf(ctx,[[c[0],c[1]-20],[c[0]+9,c[1]-17],[c[0],c[1]-14]],'#2f6f8f')}])}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{wandObs(ob,t,vis)}catch(e){}}}
// Lichtkammern im Gasthaus: Gäste zählen bei der Ansicht mit
function wandHtml(b){if(b.type!=='gasthaus')return'';const g=gNow(),ws=(S.wand||[]).filter(w=>w.inn===b.id&&g<w.dep&&g>=w.a0-24),R=wandRates();
 let h=`<div class="kasse"><b>Gästekammern: ${ws.filter(w=>wandIn(w,g)).length} von ${WROOMS} belegt</b><p>Ab und zu machen Wanderer für ein paar Tage Rast, manchmal sind es Kaufleute. Gäste bringen dem Gasthaus mehr Geld. Solange ein Kaufmann da ist, verkaufen die Gewerbe 15 % mehr, und ein Markttag bringt 70 % statt 40 % mehr. ${!R?'Gäste kommen erst, wenn jemand im Gasthaus bedient.':`Gäste kommen ${R.hafen?'oft: zu Fuß, übers Meer und mit dem Boot den Fluss herauf':R.steg?'gelegentlich: zu Fuß und mit dem Boot am Gästeanleger des Stegs':'selten, zu Fuß. Ein Steg am Meer oder ein Flusshafen mit Gästeschuppen bringt mehr'}.`}</p>`;
 for(const w of ws)h+=`<div class="lt"><b>${esc(w.p.first)} ${esc(w.p.sur)}</b> · ${w.m?'Kaufmann':'Wanderer'} aus ${esc(w.from)} · <span data-notr>${esc(wandInfo(w))}</span> · ${wandIn(w,g)?`${LANG==='en'?'stays about':'bleibt noch etwa'} ${Math.max(1,Math.round((w.dep-g)/24))} ${Math.round((w.dep-g)/24)<=1?'Tag':'Tage'}`:'ist unterwegs hierher'}</div>`;return h+'</div>'}

// ---------- Personal der Freizeitplätze arbeitet sichtbar draußen ----------
// Biergarten: bedienen zwischen den Tischen; Bootsverleih: an den Liegeplätzen helfen; Spielplatz: aufpassen; Eisweiher, Rodelhang, Hackplatz, Eisstockbahn, Rennbahn: Platz pflegen
const STAFFOUT={biergarten:'serve',bootsverleih:'chat',spielplatz:'chat',eislauf:'fork',rodelhang:'fork',hackplatz:'fork',stockbahn:'fork',rennbahn:'fork'};
function staffSpots(b){if(b.type==='bootsverleih'){const st=stegsAll().sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y))[0];if(st){const n=stegN();return[0,1,2,3].map(k=>{const p=berthPos(st,k);return[p[0]-n[0]*.45,p[1]-n[1]*.45]})}}return workSpots(b)}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||typeof r.key!=='string'||r.key[0]!=='w'||!p.job)return r;const b=byId(p.job);if(!b||r.key!=='w'+b.id)return r;const an=STAFFOUT[b.type];if(!an||!b.ent)return r;
 if(badWx(g)||harshWx(g))return r;if(b.type==='bootsverleih'&&iced())return r;const sp=staffSpots(b);if(!sp||!sp.length)return r;return{key:r.key,tile:b.ent,anim:b.type==='eislauf'&&SEA!==0?'chat':an,roam:sp}}}

// ===================== Feiertage im Dorf: Wege und Bilder =====================
// Maibaum mit Tanz, Johannisfeuer, Laternenumzug, Ostereiersuche, Neujahrsraketen, Erntedankfest, Weihnachten zu Hause
const PZOFF={mai:[-1.05,1.05],fire:[0,1.15]};
let pzPt=(pz,k)=>[pz.x+1.5+PZOFF[k][0],pz.y+1.5+PZOFF[k][1]];
const ringAround=(c,r,n)=>[...Array(n)].map((_,i)=>{const a=i/n*6.283;return[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r*.9]});
function holNow(g){const h=g%24,cur=holG(g),nxt=holG(g+24);if(nxt&&nxt.id==='ny'&&h>=23.7)return{hol:nxt,h:h-24};return cur?{hol:cur,h}:null}
// Laternenumzug: vom Dorfplatz über die Wege hinaus und zurück
const LZC={k:''};
function lanternRoute(pz){const k=pz.id+':'+netVer;if(LZC.k===k)return LZC.p;const s=ix(pz.x+1,pz.y+3<GY0+GH?pz.y+3:pz.y-1);let st=null;for(const t of bTiles(pz)){for(const[a,b]of NB){const x=t[0]+a,y=t[1]+b;if(inMap(x,y)&&ROAD[ix(x,y)]&&!PLZ[ix(x,y)]){st=ix(x,y);break}}if(st!=null)break}
 let p=null;if(st!=null){const prev=new Map([[st,-1]]),q=[st];let far=st;for(let i=0;i<q.length&&q.length<900;i++){const c=q[i];far=c;if(i>140)break;const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev.has(n)||!ROAD[n])continue;prev.set(n,c);q.push(n)}}
  const out=[];for(let c=far;c!==-1;c=prev.get(c))out.push([tX(c)+.5,tY(c)+.5]);out.reverse();const cut=out.slice(0,Math.min(out.length,16));p=[[pz.x+1.5,pz.y+1.5],...cut,...cut.slice(0,-1).reverse(),[pz.x+1.5,pz.y+1.5]]}
 LZC.k=k;LZC.p=p;return p}
function lanternWalkers(g){const pz=plazaB();if(!pz)return[];const day=Math.floor(g/24);return S.p.filter(p=>{if(p.sick)return false;if(p.kid){const a=ageFr(p,g);return a>=3&&a<12}return!isTeen(p)&&S.p.some(k=>k.kid&&k.home===p.home&&ageFr(k,g)>=3&&ageFr(k,g)<12)&&hsh(p.id,day)<.5}).sort((a,b)=>(a.kid?0:1)-(b.kid?0:1)||a.id-b.id)}
function holAct(p,g){const H=holNow(g);if(!H)return null;const{hol,h}=H,day=Math.floor(g/24),home=byId(p.home),pz=plazaB(),bad=badWx(g)||harshWx(g),dow=day%7;if(p.sick||!home||!home.ent)return null;
 const free=!worksOn(p,dow,CARE)||p.kid,kidA=p.kid?ageFr(p,g):99;
 if(hol.id==='ny'&&h>=-.3&&h<.6&&!bad&&(!p.kid||kidA>=6))return{key:'ny'+home.id,tile:home.ent,anim:'chat',roam:homeSpots(home)};
 if(hol.id==='os'&&h>=10&&h<12.4&&!bad&&free){if(p.kid&&kidA>=3&&kidA<12)return{key:'eg'+home.id,tile:home.ent,anim:'play',roam:eggSpots(home,day)};if(!p.kid&&S.p.some(k=>k.kid&&k.home===home.id&&ageFr(k,g)<12))return{key:'eh'+home.id,tile:home.ent,anim:'chat',roam:homeSpots(home)}}
 if(hol.id==='ma'&&pz&&h>=14&&h<18&&!bad&&free&&kidA>=6&&hsh(p.id,day)<.6){const c=pzPt(pz,'mai'),rg=ringAround(c,.75,10),q=rg[p.id%10];return{key:'mb'+pz.id,tile:[Math.floor(q[0]),Math.floor(q[1])],anim:'dance',roam:rg}}
 if(hol.id==='jo'&&pz&&h>=20.5&&h<23.2&&!bad&&kidA>=8&&(p.kid?hsh(p.id,day)<.3:ageOf(p)<50&&hsh(p.id,day)<.6)){const c=pzPt(pz,'fire');return{key:'jf'+pz.id,tile:plazaSpot(pz,p.id,day),anim:hsh(p.id,7)<.4?'dance':'chat',roam:ringAround(c,.9,9)}}
 if(hol.id==='mt'&&pz&&h>=16.9&&h<18.35&&!bad&&lanternWalkers(g).includes(p)){const sp=plazaSpot(pz,p.id,day);return h<17.2||h>=18.2?{key:'mz'+pz.id,tile:sp,anim:'chat'}:{key:'mz'+pz.id,tile:sp,hide:true}}
 if(hol.id==='ed'&&pz&&h>=14&&h<17.5&&!bad&&free&&hsh(p.id,day)<.55)return{key:'ef'+pz.id,tile:plazaSpot(pz,p.id,day),anim:'chat'};
 if(hol.id==='xe'&&(h>=13&&h<17||h>=18.5&&h<21.5)&&free)return{key:'h'+home.id,tile:home.ent,hide:true};
 if(hol.id==='x1'&&h>=10&&h<14.5&&free)return{key:'h'+home.id,tile:home.ent,hide:true};
 return null}
{const o=targetOf;targetOf=function(p,g){const r=holAct(p,g);if(r)return r;return o(p,g)}}
// Ostereier: bunte Eier im Garten, die nach und nach gefunden werden
function eggSpots(home,day){const sp=homeSpots(home);return sp.length?sp:[[home.ent[0]+.5,home.ent[1]+.5]]}
// ---------- Zeichnen ----------
function holObs(ob,t,L,vis){const g=gNow(),day=Math.floor(g/24),h=g%24,hol=holG(g),pz=plazaB(),doy=doyOf(g),[mo,md]=mdOf(doy);
 // Maibaum: den ganzen Mai auf dem Dorfplatz
 if(pz&&mo===4&&!(md===1&&h<9)){const c=pzPt(pz,'mai');if(!vis||vis(c[0],c[1],120)){const w=W2(...c);ob.push([c[0]+c[1],()=>{const top=[w[0],w[1]-96];ln(ctx,w,top,OUT,LW*3.6);ln(ctx,w,top,'#f2ead8',LW*2);for(let k=0;k<6;k++){const y=w[1]-12-k*13;ln(ctx,[w[0]-2.6,y],[w[0]+2.6,y-6],k%2?'#2f6f8f':'#f2ead8',LW*1.4)}
   el(ctx,top[0],top[1]+14,13,4.5,'#3e7a52');for(let k=0;k<5;k++){const a=k/5*6.283+t*.6;ln(ctx,[top[0],top[1]+14],[top[0]+Math.cos(a)*16,top[1]+24+Math.sin(a)*5+Math.sin(t*2+k)*2],['#c4442e','#2f6f8f','#e8c25a','#3e7a52','#f2ead8'][k],LW*1.2)}
   pf(ctx,[[top[0]-3,top[1]-12],[top[0]+3,top[1]-12],[top[0],top[1]-2]],'#3e7a52')}])}}
 // Johannisfeuer
 if(pz&&hol&&hol.id==='jo'&&h>=20.2&&h<23.6&&!badWx(g)){const c=pzPt(pz,'fire');if(!vis||vis(c[0],c[1],80)){const w=W2(...c);ob.push([c[0]+c[1],()=>{for(let k=0;k<5;k++)ln(ctx,[w[0]-12+k*6,w[1]+4],[w[0]+12-k*6,w[1]-6],'#6a4126',LW*2.2);
   for(let k=0;k<7;k++){const fl=18+10*Math.sin(t*8+k*1.9)+hsh(k,3)*12,x=w[0]-12+k*4;ctx.fillStyle='rgba(255,120,40,.88)';ctx.beginPath();ctx.moveTo(x-5,w[1]);ctx.quadraticCurveTo(x-3,w[1]-fl*.6,x+Math.sin(t*6+k)*2,w[1]-fl);ctx.quadraticCurveTo(x+3,w[1]-fl*.6,x+5,w[1]);ctx.fill();ctx.fillStyle='rgba(255,224,110,.9)';ctx.beginPath();ctx.moveTo(x-2.5,w[1]);ctx.quadraticCurveTo(x-1.5,w[1]-fl*.35,x,w[1]-fl*.55);ctx.quadraticCurveTo(x+1.5,w[1]-fl*.35,x+2.5,w[1]);ctx.fill()}
   if(Math.random()<.3)parts.push({x:w[0]+(Math.random()-.5)*14,y:w[1]-24,vx:(Math.random()-.5)*4,vy:-14,l:0,ml:2.5,r:3,k:0})}]);L.push([w[0],w[1]-14,190,1,'#ff9040'])}}
 // Ostereier im Garten, werden bis Mittag gefunden
 if(hol&&hol.id==='os'&&h>=8&&h<12.4){for(const b of S.b){if(DB(b).kind!=='house'||!built(b)||!S.p.some(k=>k.kid&&k.home===b.id))continue;const sp=homeSpots(b);for(let k=0;k<Math.min(6,sp.length*2);k++){if((h-10)/2.4>hsh(b.id*9+k,day))continue;const q=sp[k%sp.length],x=q[0]+(hsh(b.id,k)-.5)*.7,y=q[1]+(hsh(k,b.id)-.5)*.7;if(vis&&!vis(x,y,20))continue;const w=W2(x,y);ob.push([x+y-.3,()=>{el(ctx,w[0],w[1]-2,2.4,3.1,['#c4442e','#2f6f8f','#e8c25a','#3e7a52','#b05a9a'][(b.id+k)%5]);el(ctx,w[0]-.5,w[1]-3,.8,.8,'#fbf6e6',false)}])}}}
 // Erntedank: Körbe und Kürbisse am Dorfplatz und an der Kirche
 if(hol&&hol.id==='ed'){const pts=[];if(pz)pts.push([pz.x+.4,pz.y+2.6],[pz.x+2.6,pz.y+.4]);const ch=S.b.find(b=>b.type==='kirche'&&built(b)&&b.ent);if(ch)pts.push([ch.ent[0]+.2,ch.ent[1]+.3],[ch.ent[0]+.8,ch.ent[1]+.5]);for(const[x,y]of pts){if(vis&&!vis(x,y,30))continue;const w=W2(x,y);ob.push([x+y,()=>{pf(ctx,[[w[0]-7,w[1]-6],[w[0]+7,w[1]-6],[w[0]+5,w[1]+2],[w[0]-5,w[1]+2]],'#a8784e');el(ctx,w[0]-3,w[1]-8,3,2.6,'#c4442e');el(ctx,w[0]+2,w[1]-8,3,2.6,'#e8c25a');el(ctx,w[0]+10,w[1]+1,4.5,3.4,'#e08a2e')}])}}
 // Laternenumzug
 if(hol&&hol.id==='mt'&&pz&&h>=17.2&&h<18.2){const R=lanternRoute(pz);if(R){const ws=lanternWalkers(g),f0=(h-17.2)/1;ws.forEach((p,i)=>{const a=A.get(p.id);if(!a||!a.hide||a.key!=='mz'+pz.id)return;const f=f0-i*.018;if(f<0||f>1)return;const pos=alongPath(R,f),x=pos[0]+(hsh(p.id,3)-.5)*.35,y=pos[1]+(hsh(p.id,4)-.5)*.35;if(vis&&!vis(x,y,30))return;const w=W2(x,y);
   ob.push([x+y-1,()=>{person(ctx,p,w[0],w[1],1,null,t,true,i,true);const lx=w[0]+(p.kid?7:9),ly=w[1]-(p.kid?24:30);ln(ctx,[w[0]+4,w[1]-14],[lx,ly],'#6a4126',LW*1.2);ln(ctx,[lx,ly],[lx,ly+4],OUT,LW*.8);el(ctx,lx,ly+8,3.6,4.2,['#ff9a3c','#ffd24a','#ff6a5a','#7ac0ff'][p.id%4]);const s=w2s(w[0],w[1]);PHIT.push({p,x:s[0],y:s[1]})}]);L.push([w[0]+8,w[1]-18,24,.45,'#ffb050'])})}}}
// Geburtstag: Wimpelkette über dem Eingang des Festhauses
function bdObs(ob,t,vis){for(const P of partyOf(gNow())){const b=byId(P.h);if(!b||!b.ent)continue;const d=DB(b),[ex,ey]=b.ent;if(vis&&!vis(ex+.5,ey+.5,80))continue;
  let p1,p2;if(ey===b.y+d.h){p1=[ex,ey];p2=[ex+1,ey]}else if(ey===b.y-1){p1=[ex,ey+1];p2=[ex+1,ey+1]}else if(ex===b.x+d.w){p1=[ex,ey];p2=[ex,ey+1]}else{p1=[ex+1,ey];p2=[ex+1,ey+1]}
  const a=W2(...p1),z=W2(...p2);ob.push([b.x+b.y+d.w+d.h+.5,()=>{const A0=[a[0],a[1]-34],Z0=[z[0],z[1]-34];ctx.strokeStyle='#6a4126';ctx.lineWidth=LW*.8;ctx.beginPath();ctx.moveTo(...A0);ctx.quadraticCurveTo((A0[0]+Z0[0])/2,(A0[1]+Z0[1])/2+7,...Z0);ctx.stroke();
   for(let k=1;k<8;k++){const u=k/8,x=(1-u)*(1-u)*A0[0]+2*u*(1-u)*(A0[0]+Z0[0])/2+u*u*Z0[0],y=(1-u)*(1-u)*A0[1]+2*u*(1-u)*((A0[1]+Z0[1])/2+7)+u*u*Z0[1];pf(ctx,[[x-2.6,y],[x+2.6,y],[x,y+5.5+Math.sin(t*3+k)*.6]],['#c4442e','#e8c25a','#2f6f8f','#3e7a52'][k%4])}}])}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{holObs(ob,t,L,vis)}catch(e){}}}
// Feuerwerk: Raketen steigen im Dorf auf (Neujahr vor den Häusern, beim Lichterfest und manchmal bei anderen Festen vom Dorfplatz), platzen am Himmel und erhellen kurz alles
let FWK=[],FWT=0;
function fwNow(g){const h=g%24;if(badWx(g))return null;const HN=holNow(g);
 if(HN&&HN.hol.id==='ny'&&HN.h>=-.3&&HN.h<.75)return{rate:HN.h>-.02&&HN.h<.2?3.2:1.1,src:'houses'};
 const F=S.fest;if(!F||g>=F.until)return null;const dark=h<SUNT[SEA][0]-.3||h>=SUNT[SEA][1]+.2;if(!dark)return null;
 if(F.id==='lichterfest')return{rate:1.4,src:'plaza'};
 // Bei Jahrmarkt, Tanzabend und Regionalfest gibt es manchmal zum Schluss ein kleines Feuerwerk
 if(['markt','tanzabend','regional','cup'].includes(F.id)&&F.until-g<1.4&&hsh(Math.floor(F.until*10),17)<.4)return{rate:.8,src:'plaza'};return null}
function fwSrc(kind){if(kind==='plaza'){const pz=plazaB();if(pz){const d=DB(pz);return[pz.x+d.w/2+(Math.random()-.5)*d.w*.6,pz.y+d.h/2+(Math.random()-.5)*d.h*.6]}}
 const hs=S.b.filter(b=>DB(b).kind==='house'&&b.ent&&built(b));if(!hs.length)return null;const b=hs[Math.random()*hs.length|0];return[b.ent[0]+.5+(Math.random()-.5)*.8,b.ent[1]+.5+(Math.random()-.5)*.8]}
function newYearSky(t){const g=gNow(),on=fwNow(g),dt=Math.min(.1,Math.max(0,t-(FWT||t)));FWT=t;
 if(on&&FWK.length<14&&Math.random()<on.rate*dt){const s=fwSrc(on.src);if(s){const w=W2(s[0],s[1]),cols=[['#ff6a5a','#ffd0c8'],['#ffd24a','#fff2b0'],['#7ac0ff','#d8eeff'],['#9aff8a','#e2ffd8'],['#ff9ae0','#ffe0f6'],['#ffffff','#fff6d0']];
  const sy=w2s(w[0],w[1])[1],hh=Math.max(70,Math.min(170+Math.random()*110,(sy-H*(.1+.22*Math.random()))/Math.max(.3,zoom)));FWK.push({wx:w[0],wy:w[1],h:hh,dx:(Math.random()-.5)*60,t0:t,up:1.1+Math.random()*.5,c:cols[Math.random()*cols.length|0],kind:Math.random()<.25?1:0,p:null})}}
 if(!FWK.length)return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';let flash=0;
 FWK=FWK.filter(f=>{const a=t-f.t0;if(a<f.up){const u=a/f.up,e=1-(1-u)*(1-u),bx=f.wx+f.dx*e,by=f.wy-f.h*e,s=w2s(bx,by),s0=w2s(f.wx+f.dx*Math.max(0,e-.12),f.wy-f.h*Math.max(0,e-.12));
   ctx.globalAlpha=.9;ctx.strokeStyle='#ffd9a0';ctx.lineWidth=1.6*Math.max(.6,zoom);ctx.beginPath();ctx.moveTo(s0[0],s0[1]);ctx.lineTo(s[0],s[1]);ctx.stroke();ctx.fillStyle='#fff3c8';ctx.beginPath();ctx.arc(s[0],s[1],1.8*Math.max(.6,zoom),0,6.283);ctx.fill();return true}
  const b=a-f.up;if(b>2.2)return false;if(!f.p){const n=f.kind?40:30;f.p=[];for(let k=0;k<n;k++){const an=k/n*6.283+Math.random()*.2,v=(f.kind?62:85)*(.7+Math.random()*.4);f.p.push([Math.cos(an)*v,Math.sin(an)*v*.8])}f.bx=f.wx+f.dx;f.by=f.wy-f.h}
  if(b<.25)flash=Math.max(flash,(1-b/.25)*.12);const al=Math.max(0,1-b/2.2),r=2.4*Math.max(.6,zoom);
  for(const[vx,vy]of f.p){const x=f.bx+vx*b*(1-b*.18),y=f.by+vy*b*(1-b*.18)+26*b*b,s=w2s(x,y),tl=w2s(x-vx*.06,y-vy*.06-2*b);ctx.globalAlpha=al*.5;ctx.strokeStyle=f.c[0];ctx.lineWidth=r*.8;ctx.beginPath();ctx.moveTo(tl[0],tl[1]);ctx.lineTo(s[0],s[1]);ctx.stroke();
   ctx.globalAlpha=al*(f.kind&&Math.sin(t*30+vx)>0?.4:1);ctx.fillStyle=b<.3?f.c[1]:f.c[0];ctx.beginPath();ctx.arc(s[0],s[1],r,0,6.283);ctx.fill()}return true});
 if(flash>0){ctx.globalAlpha=flash;ctx.fillStyle='#fff0d8';ctx.fillRect(0,0,W,H)}ctx.restore()}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id),k=a&&typeof a.key==='string'?a.key:'';
 if(/^ny\d/.test(k))return'feiert Neujahr vor dem Haus';if(/^eg\d/.test(k))return'sucht Ostereier im Garten';if(/^eh\d/.test(k))return'schaut bei der Ostereiersuche zu';if(/^mb\d/.test(k))return'tanzt um den Maibaum';if(/^jf\d/.test(k))return'feiert am Johannisfeuer';if(/^mz\d/.test(k))return'geht mit der Laterne durchs Dorf';if(/^ef\d/.test(k))return'feiert Erntedank auf dem Dorfplatz';return o(p)}}

// ---------- Besuch nur, wenn jemand zu Hause ist ----------
// Besuch nur, wenn die besuchte Person gerade zu Hause ist (bei der Kindergruppe: die Aufsichtsperson)
function atHouse(q,b){const a=A.get(q.id);if(!a||q.sick&&q.home!==b.id)return false;const k=typeof a.key==='string'?a.key:'';if(/^(v|kv|vk)\d/.test(k))return false;const t=a.goal&&a.goal.tile;if(t&&b.ent&&t[0]===b.ent[0]&&t[1]===b.ent[1])return true;const m=/^[a-z]+(\d+)/.exec(k);return!!m&&+m[1]===b.id}
function hostHome(b,p,ids){if(ids&&ids.length){for(const id of ids){const q=S.p.find(x=>x.id===id);if(q&&q!==p&&q.home===b.id&&atHouse(q,b))return true}return false}
 for(const q of S.p){if(q.home!==b.id||q===p)continue;if(atHouse(q,b))return true}return false}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||typeof r.key!=='string')return r;const m=/^(?:v|kv|vk|play)(\d+)$/.exec(r.key);if(!m)return r;const b=byId(+m[1]);if(!b||DB(b).kind!=='house'||b.id===p.home)return r;if(hostHome(b,p,r.host))return r;const home=byId(p.home);return home&&home.ent&&built(home)?{key:'h'+home.id,tile:home.ent,hide:true}:{key:'x',tile:ROADS.length?[tX(ROADS[p.id%ROADS.length]),tY(ROADS[p.id%ROADS.length])]:START,anim:'chat'}}}

// ---------- Geldgeschenk, wenn das Dorf festsitzt ----------
// Festsitzen heißt: die Kasse reicht nicht für das billigste Gewerbe, und bei den Einnahmen der letzten Tage käme sie auch in vier Spielwochen nicht dahin.
// Nach 10 solchen Spieltagen in Folge gibt es ein Geschenk für ein Gewerbe (ab 100 Einwohnern für zwei), höchstens alle 28 Spielwochen (etwa 14 echte Tage).
function stuckCheap(){let best=null;for(const k in BT){const d=BT[k];if(d.kind!=='work'||reqMsg(k)||resMissing(k).length)continue;const c=costOf(k);if(best==null||c<best)best=c}return best}
function stuckDay(day){if(window.TUT||window.VISIT)return;if(!S.p.some(p=>!p.kid&&!isTeen(p)&&!p.retired)){S.stk=0;return}const cheap=stuckCheap();if(cheap==null){S.stk=0;return}
 const L=(S.hist||[]).slice(-7),net=L.length?L.reduce((s,x)=>s+(x.m||0),0)/L.length:(S.book&&S.book.net||0),need=cheap-S.pts;
 S.stk=need>0&&net*28<need?(S.stk||0)+1:0;
 if(S.stk>=10&&day-(S.giftD==null?-9999:S.giftD)>=196){const amt=Math.ceil(((pop()>100?2:1)*cheap-S.pts)/10)*10;S.pts+=amt;S.giftD=day;S.giftN=(S.giftN||0)+1;S.giftMsg={amt,days:S.stk};S.stk=0;
  news(LANG==='en'?`A benefactor from town gives the village ${amt} points because it was stuck. Best put them into businesses.`:`Ein Gönner aus der Stadt schenkt dem Dorf ${amt} Punkte, weil es festsaß. Am besten in Gewerbe stecken.`)}}
// 5.80 (Finn): Geldgeschenk abgeschaltet. Mit den Minispielen kommt jedes Dorf selbst wieder heraus. stuckDay wird nicht mehr aufgerufen.
function giftModal(){const g=S.giftMsg;if(!g)return;S.giftMsg=null;const EN=LANG==='en',jl=S.p.filter(p=>!p.kid&&!isTeen(p)&&!p.retired&&!p.job).length;
 modal(EN?`<h1>A gift for your village</h1><p><b>Your village is stuck.</b> For ${g.days} days it has earned almost nothing: the costs eat up nearly all the wages, and the treasury does not even cover the cheapest business. On its own it would never get out of this.</p><p>A benefactor from town gives you <b>${g.amt} points</b>.</p><p><b>Please invest them in businesses</b> so that money comes in again. Only work brings wages. Empty houses and people without a job only cost money.${jl?` Right now ${jl} ${jl===1?'person has':'people have'} no job.`:''}</p><div class="row"><button class="btn" data-giftbau>Build a business</button><button class="btn light" data-close>Later</button></div>`
  :`<h1>Ein Geldgeschenk für dein Dorf</h1><p><b>Dein Dorf steckt fest.</b> Seit ${g.days} Tagen verdient es fast nichts: Die Kosten fressen den Lohn fast ganz auf, und die Kasse reicht nicht einmal für das billigste Gewerbe. Von allein käme es da nicht mehr heraus.</p><p>Ein Gönner aus der Stadt schenkt dir <b>${g.amt} Punkte</b>.</p><p><b>Bitte investiere sie in Gewerbe</b>, damit wieder Geld hereinkommt. Nur Arbeit bringt Lohn. Leere Häuser und Leute ohne Arbeit kosten nur.${jl?` Gerade ${jl===1?'hat 1 Person':`haben ${jl} Leute`} keine Arbeit.`:''}</p><div class="row"><button class="btn" data-giftbau>Gewerbe bauen</button><button class="btn light" data-close>Später</button></div>`)}
setInterval(()=>{try{if(S&&S.giftMsg&&!window.TUT&&!window.VISIT&&!document.hidden&&$('modal').hidden)giftModal()}catch(e){}},2500);
$('mC').addEventListener('click',e=>{if(e.target.closest('[data-giftbau]')){$('modal').hidden=true;setTimeout(()=>{bauTab=bauWorkTab();openPanel('bauen')},0)}});

// ---------- Jedes Haus hat von Anfang an einen einfachen Tisch (Bauerntisch, verschiebbar) ----------
// Steht dort schon etwas, sucht der Tisch eine freie Stelle; der Teppich darf darunter liegen. Wegnehmen bringt kein Geld, er war ja geschenkt.
const TDEF='tisch_'+STYK[0];
function tischSpot(b,ik){const P=b[ik==='items2'?'pos2':'pos']||{},I=b[ik]||{},obs=[];
 for(const k of Object.keys(I)){const bs=k.split('#')[0];if(!FURNR[bs]||bs==='tisch')continue;const p=P[k]||DEFPOS[bs],o=ORG[bs];if(p)obs.push([p[0]+(o?.35:0),p[1]+(o?.3:0),FURNR[bs]])}
 obs.push([DEFPOS.herd[0]+.35,DEFPOS.herd[1]+.3,FURNR.herd]);
 const clr=q=>Math.min(...obs.map(([x,y,r])=>Math.hypot(q[0]+.35-x,q[1]+.3-y)-r-FURNR.tisch*.8));
 if(clr(DEFPOS.tisch)>=0)return null;const mx=b.type==='kate'||b.type==='bauernhaus'||ik==='items2'?4.2:5.2;let best=null,bv=-1e9;
 for(let x=.6;x<=mx;x+=.25)for(let y=1.2;y<=4.6;y+=.25){if(x<1.5&&y>3.4)continue;const v=Math.min(clr([x,y]),1)-Math.hypot(x-DEFPOS.tisch[0],y-DEFPOS.tisch[1])*.05;if(v>bv){bv=v;best=[Math.round(x*100)/100,Math.round(y*100)/100]}}return best}
function giveTisch(b){if(!b||DB(b).kind!=='house')return;const n=aptCaps(b).length;for(let ai=0;ai<n;ai++){const ik=ai?'items2':'items',pk=ai?'pos2':'pos';b[ik]=b[ik]||{};if(b[ik].tisch)continue;const p=tischSpot(b,ik);b[ik].tisch=TDEF;if(p){b[pk]=b[pk]||{};b[pk].tisch=p}b.tdef=b.tdef||{};b.tdef[ik]=1}}
function tischMig(){if(!S||S.tischV)return;S.tischV=1;for(const b of S.b)giveTisch(b)}
{const o=placeB;placeB=function(){const b=o.apply(this,arguments);try{giveTisch(b)}catch(e){}return b}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{tischMig()}catch(e){}return r}}
try{tischMig()}catch(e){}
const tischRefund=(b,ik,k,id,v)=>k==='tisch'&&id===TDEF&&b.tdef&&b.tdef[ik]?0:v;

// ---------- Kranke bleiben im Bett, Kinder gehen zu ihrer Schlafenszeit heim ----------
{const o=targetOf;targetOf=function(p,g){const home=byId(p.home),hm=home&&home.ent&&built(home);if(hm&&p.sick)return{key:'h'+home.id,tile:home.ent,hide:true};const r=o(p,g);
 if(hm&&p.kid&&r&&r.key!=='h'+home.id&&!holG(g)&&sleepSt(p,g)==='sleep'&&!(typeof grpKidT==='function'&&grpKidT(p,g,home)))return{key:'h'+home.id,tile:home.ent,hide:true};return r}}

// ---------- Entschädigung für bestehende Dörfer: leichterer Start kam erst mit 5.55 ----------
// Erstattet wird nur, was das Dorf für schon Gekauftes zu viel bezahlt hat: Bauten, Einrichtung, Garten, Abort, Betten, Tiere, Ausbaustufen
// (Kaufzeitpunkt unbekannt: Einwohnerzahl in Bau-Reihenfolge linear bis heute angenommen, Einrichtung zählt wie ihr Gebäude).
function pacComp(){const bs=S.b.filter(b=>BT[b.type]&&b.type!=='laterne').sort((a,c)=>a.id-c.id),n=bs.length,P=pop();let sum=0,hc=0;const tc={};
 bs.forEach((b,i)=>{const d=BT[b.type],pp=Math.max(3,P*(i+1)/Math.max(1,n));let base;if(d.kind==='house'){base=(d.cost+(b.type==='kate'?20:30)*Math.max(0,hc-1))*(1+pp/24);hc++}else if(d.kind==='work'){base=d.cost*(1+.25*(tc[b.type]||0))*(1+pp/12);tc[b.type]=(tc[b.type]||0)+1}else base=d.cost*(1+pp/12);sum+=base*(1-earlyF(pp));
  let ex=0;for(const ik of['items','items2'])for(const[k,id]of Object.entries(b[ik]||{})){const x=ITEM[id];if(x&&!(k==='tisch'&&b.tdef&&b.tdef[ik]&&id===TDEF))ex+=x.p}
  for(const y of b.yard||[])ex+=(YARD[y.t]||{p:0}).p;for(let l=1;l<=(b.klo||0);l++)ex+=(KLO[l]||{p:0}).p;for(const bd of b.beds||[])for(let l=1;l<=(bd.lvl||0);l++)ex+=BEDL[l][1]*(bd.o.length>1?1.5:1);for(const a of b.animals||[])ex+=(ANIM[a.t]||{p:0}).p;
  for(const k of Object.keys(b.up||{}))for(let l=0;l<upLvl(b,k);l++)ex+=Math.max(20,d.cost*.12)*(l+1)*(k==='spez'?1.6:1);sum+=ex*(1+pp/60)*(1-earlyF(pp))});
 return Math.round(Math.min(3000,sum)/10)*10}
function pacMig(){if(!S||S.pacV>=5||window.TUT||window.VISIT)return;
 // 5.55 hatte kurz eine großzügigere Formel; wer die schon bekommen hat, wird auf die neue umgerechnet
 if(S.pacV&&S.pacGot==null){S.pacV=5;return}const v=pacComp(),old=S.pacV?S.pacGot||0:0;S.pacV=5;S.pts=Math.max(0,S.pts+v-old);S.pacGot=v;
 if(!old)news(LANG==='en'?`🎉 Refund for the cheaper start: ${v} points for ${S.vname}.`:`🎉 Erstattung für den günstigeren Start: ${v} Punkte für ${S.vname}.`);try{save()}catch(e){}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{pacMig()}catch(e){}return r}}
try{pacMig()}catch(e){}

// ---------- Kontor: mit Buchhalter sammelst du alle Kassen auf einmal ein (über die Münze am Kontor). Nichts passiert von allein. ----------
function kontorB(){return S.b.find(b=>b.type==='kontor'&&built(b)&&!b.dec)||null}
function kontorOK(){const k=kontorB();return k&&workers(k).length?k:null}
// 6.86: Kassen auf Schiffen, die gerade unterwegs sind, bleiben zu (shipLock in schiffe.js)
const pendOpen=b=>typeof shipLock==='function'&&S.tal&&shipLock(b)?0:b.pend||0,pendAll=()=>S.b.reduce((s,b)=>s+pendOpen(b),0);
function collectAll(sx,sy){const amt=Math.round(pendAll()*10)/10;if(amt<.1){toast(LANG==='en'?'All tills are empty.':'Alle Kassen sind leer.');return}for(const b of S.b)if(pendOpen(b))b.pend=0;S.pts+=amt;S.kgot=(S.kgot||0)+amt;
 const r=$('hPts').getBoundingClientRect();for(let i=0;i<Math.min(14,4+amt/10|0);i++)parts.push({k:1,x:sx+(rnd()-.5)*36,y:sy+(rnd()-.5)*24,tx:r.left+6,ty:r.top+r.height/2,l:-i*.05,ml:.9});
 toast(LANG==='en'?`+${amt} points collected from all businesses`:`+${amt} Punkte aus allen Betrieben eingesammelt`);updHud();save()}
function kontorTxt(){const k=kontorB();if(!k)return'';const EN=LANG==='en';
 if(!workers(k).length)return EN?'The counting house has no bookkeeper yet. Until someone works there, collect in each business.':'Im Kontor arbeitet noch niemand. Bis dahin sammelst du in jedem Betrieb einzeln ein.';
 return EN?'Tap the coin above the counting house to collect all tills at once. You can still collect in a single business; the counting house then simply has less to collect.':'Tippe auf die Münze über dem Kontor, dann sammelst du alle Kassen auf einmal ein. Einzelne Betriebe kannst du weiter selbst einsammeln, das Kontor holt dann nur, was noch übrig ist.'}

// ---------- Während du weg warst: die wichtigsten Ereignisse, nach Bedeutung sortiert ----------
function awaySnap(){return{pb:S.b.reduce((s,b)=>s+(b.pend||0),0),nb:S.news.length?S.news[0].g:-1e9,kg:S.kgot||0,pop:S.p.length,pts:S.pts,ms:(S.ms||[]).length}}
const AWP=[[/Feuer im|ausgebrannt|Brand/,0],[/mit \d+ Jahren ge|beerdigt/,0],[/haben (einen Sohn|eine Tochter|Zwillinge)|erwarten ein Kind/,0],[/Gönner|Erstattung|Meilenstein|benefactor|Refund|Milestone/,0],[/gewinnt/,1],[/zieht ins Dorf|Neue Nachbarn|das Dorf verlassen|zieht ins /,1],[/Ab jetzt kannst du bauen/,1],[/hat geschlossen|beginnt zu verfallen|erfroren|verdorben/,1],[/Gemeinderat|Vorschlag|Council meeting|council/,1],[/erkrankt|nach der Geburt/,2],[/Ruhestand|volljährig|Ausbildung|gründet|Wanderer|Kaufmann|Markttag/,2]];
const AWSKIP=/Geburtstag|angefreundet|befreundet|verwandt|vertragen|wieder gesund|streiten|Freunde geworden|ist jetzt in der Kindergruppe/;
function awayHtml(A0,elp){const EN=LANG==='en',gain=S.b.reduce((s,b)=>s+(b.pend||0),0)-A0.pb,kg=(S.kgot||0)-A0.kg,full=S.b.filter(b=>{if(DB(b).kind!=='work'||!built(b)||!(b.pend>0))return false;const c=cap(b);return c>0&&b.pend>=c-.5}),nw=S.news.filter(n=>n.g>A0.nb);
 const pr=s=>{for(const[r,v]of AWP)if(r.test(s))return v;return 3},seen=new Set(),top=[];
 for(const n of nw){if(AWSKIP.test(n.s))continue;const k=n.s.replace(/\d+/g,'#');if(seen.has(k))continue;seen.add(k);top.push(n)}
 top.sort((a,b)=>pr(a.s)-pr(b.s)||b.g-a.g);const L=top.slice(0,8),gs=nw.filter(n=>/wieder gesund/.test(n.s)).length,fr=nw.filter(n=>/angefreundet|Freunde geworden/.test(n.s)).length,dp=S.p.length-A0.pop;
 let h=`<h1>${EN?'Welcome back':'Willkommen zurück'}</h1><p>${EN?`<b>${fmt(elp/24)} game days</b> have passed since your last visit.`:`Seit deinem letzten Besuch sind <b>${fmt(elp/24)} Spieltage</b> vergangen.`}</p><p>`;
 if(gain>=1)h+=(EN?`<b>${Math.floor(gain)} points</b> are waiting in the tills of the businesses.`:`<b>${Math.floor(gain)} Punkte</b> liegen in den Kassen der Betriebe bereit.`);
 if(gain<1)h+=EN?'Hardly any work was done in the meantime.':'In der Zwischenzeit wurde kaum gearbeitet.';if(full.length){const nm=full.slice(0,3).map(b=>EN?tr(DB(b).n):DB(b).n).join(', ');h+=EN?(full.length===1?` The till at ${nm} is full.`:` Tills are full: ${nm}${full.length>3?' …':''}.`):(full.length===1?` Die Kasse von ${nm} ist voll.`:` Volle Kassen: ${nm}${full.length>3?' …':''}.`)}
 if(dp)h+=EN?` The village now has ${S.p.length} inhabitants (${dp>0?'+':''}${dp}).`:` Das Dorf hat jetzt ${S.p.length} Einwohner (${dp>0?'+':''}${dp}).`;h+='</p>';
 if(L.length||gs||fr)h+=`<p><b>${EN?'What happened':'Was passiert ist'}:</b></p>`+L.map(n=>`<div class="news">${esc(n.s)}</div>`).join('')+(gs>1?`<div class="news">${EN?`${gs} people are healthy again.`:`${gs} Leute sind wieder gesund.`}</div>`:'')+(fr>1?`<div class="news">${EN?`${fr} new friendships.`:`${fr} neue Freundschaften.`}</div>`:'');
 if(typeof msNext==='function'){const m=msNext();if(m)h+=`<p class="lt">${EN?'Next milestone':'Nächster Meilenstein'}: ${esc(EN?m.en:m.de)}</p>`}
 return h+`<div class="row"><button class="btn" data-close>${EN?'To the village':'Ins Dorf'}</button></div>`}
// Auch wenn die App nur im Hintergrund lag: beim Zurückkommen nach mehr als 8 Spielstunden
{let HID=null;addEventListener('visibilitychange',()=>{try{if(document.hidden){HID={g:gNow(),A:awaySnap()};return}if(!HID)return;const H=HID;HID=null;const g0=gNow();if(g0-H.g<8||window.TUT||window.VISIT||mode)return;advance(g0);if($('modal').hidden&&$('room').hidden)modal(awayHtml(H.A,g0-H.g))}catch(e){}})}

// ===================== Jahresstatistik (für den Jahresrückblick und Meilensteine) =====================
function ystat(){const y=yearOf(curW());if(!S.yst||S.yst.y!==y)S.yst={y,births:0,deaths:0,newc:0,left:0,wins:[],fires:0,built:{},pop0:S.p.length,best:0,fest:0,wed:0};return S.yst}
{const o=news;news=function(s){o(s);try{const Y=ystat();if(/haben (einen Sohn|eine Tochter|Zwillinge)/.test(s)){Y.births++;S.born=1}else if(/mit \d+ Jahren ge/.test(s))Y.deaths++;else if(/zieht ins Dorf|Neue Nachbarn/.test(s))Y.newc++;else if(/das Dorf verlassen/.test(s))Y.left++;else if(/Feuer im/.test(s))Y.fires++;else if(/sind jetzt ein Paar|heiraten|Hochzeit/.test(s))Y.wed++;
 const w=/^([^:]{2,40}): (.{2,40}) gewinnt/.exec(s);if(w&&Y.wins.length<6)Y.wins.push(w[2]+' ('+w[1]+')')}catch(e){}}}
{const o=placeB;placeB=function(t){const b=o.apply(this,arguments);try{if(b&&!window.TUT){const Y=ystat();Y.built[t]=(Y.built[t]||0)+1}}catch(e){}return b}}

// ===================== Meilensteine: anfangs lenkend, später grob bis ins Endspiel =====================
const workTypes=()=>new Set(S.b.filter(b=>DB(b).kind==='work'&&DB(b).rate>0&&built(b)).map(b=>b.type)).size;
const nHouses=()=>S.b.filter(b=>DB(b).kind==='house'&&built(b)).length;
// 5.88 (Finn): Reihenfolge nach typischem Spielverlauf (Freischaltung u, Zeit). Ein Jahr = etwa 26 echte Tage, zweites Dorf erst ab 275 Einwohnern.
const MS=[
 ['holzf',8,'Baue eine Holzfällerhütte','Build a woodcutter\'s hut',()=>hasBuilt('holzf')],
 ['kate',8,'Baue eine zweite Wohnung, zum Beispiel eine Kate','Build a second home, for example a cottage',()=>nHouses()>=2],
 ['platz',8,'Lege den Dorfplatz an','Lay out the village square',()=>hasBuilt('dorfplatz')],
 ['pop8',10,'8 Einwohner','8 inhabitants',()=>pop()>=8],
 ['gew3',10,'3 verschiedene Gewerbe','3 different businesses',()=>workTypes()>=3],
 ['gast',12,'Baue ein Gasthaus','Build an inn',()=>hasBuilt('gasthaus')],
 ['bruecke',12,'Baue eine Brücke','Build a bridge',()=>{for(const i of ROADS)if(BRIDGE[i])return true;return false}],
 ['pop15',15,'15 Einwohner','15 inhabitants',()=>pop()>=15],
 ['fest',15,'Feiert ein Fest auf dem Dorfplatz','Hold a festival on the square',()=>S.lastFest>-999||Object.keys(S.sf||{}).length>0],
 ['gew5',20,'5 verschiedene Gewerbe','5 different businesses',()=>workTypes()>=5],
 ['kiga',20,'Kindergarten oder Schule','A kindergarten or a school',()=>hasBuilt('kindergarten')||hasBuilt('schule')],
 ['markt',20,'Halte einen Markttag ab','Hold a market day',()=>S.lastMkt>-999],
 ['pop30',25,'30 Einwohner','30 inhabitants',()=>pop()>=30],
 ['kontor',20,'Baue ein Kontor','Build a counting house',()=>hasBuilt('kontor')],
 ['eis',20,'Lege eine Eisbahn an','Build an ice rink',()=>hasBuilt('eislauf')],
 ['gew8',30,'8 verschiedene Gewerbe','8 different businesses',()=>workTypes()>=8],
 ['wett',25,'Veranstalte einen Wettkampf','Hold a competition',()=>S.lastComp>-999],
 ['feuer',25,'Gründe eine Feuerwehr','Set up a fire brigade',()=>hasBuilt('feuerwehr')],
 ['arzt',30,'Ein Arzt für das Dorf','A doctor for the village',()=>hasBuilt('arzt')],
 ['pop50',35,'50 Einwohner','50 inhabitants',()=>pop()>=50],
 ['tanz',40,'Baue einen Tanzsaal','Build a dance hall',()=>hasBuilt('tanzsaal')],
 ['gut',40,'Baue ein Gutshaus','Build a manor house',()=>hasBuilt('gutshaus')],
 ['gew12',40,'12 verschiedene Gewerbe','12 different businesses',()=>workTypes()>=12],
 ['pop100',50,'100 Einwohner','100 inhabitants',()=>pop()>=100],
 // 6.29 (Finn): Ein Kind braucht Zeit: Paar im selben Haushalt, dann 40 Wochen Schwangerschaft (etwa 20 echte Tage). Darum erst hier.
 ['kind',45,'Das erste Kind kommt im Dorf zur Welt','The first child is born in the village',()=>!!S.born],
 ['pfarr',50,'Ein Pfarrer kommt ins Dorf (Pfarrhaus)','A priest comes to the village (rectory)',()=>hasBuilt('pfarrhaus')],
 ['rennbahn',55,'Baue eine Rennbahn','Build a racecourse',()=>hasBuilt('rennbahn')],
 ['post',60,'Das Dorf bekommt eine Post','The village gets a post office',()=>hasBuilt('post')],
 ['zeitung',50,'Das Dorf bekommt eine Zeitung','The village gets a newspaper',()=>hasBuilt('zeitung')],
 ['jahr',40,'Ein ganzes Jahr im Dorf','A whole year in the village',()=>S.week0!=null&&yearOf(curW())>yearOf(S.week0)],
 ['gew16',60,'16 verschiedene Gewerbe','16 different businesses',()=>workTypes()>=16],
 ['pop150',60,'150 Einwohner','150 inhabitants',()=>pop()>=150],
 ['kirche',70,'Baue die Kirche','Build the church',()=>hasBuilt('kirche')],
 ['pop200',80,'200 Einwohner','200 inhabitants',()=>pop()>=200],
 ['gew20',100,'20 verschiedene Gewerbe','20 different businesses',()=>workTypes()>=20],
 ['pop250',100,'250 Einwohner','250 inhabitants',()=>pop()>=250],
 ['dorf2',50,'Gründe ein zweites Dorf','Found a second village',()=>msHomeVs()>=2],
 ['jahr3',60,'Drei Jahre im Dorf','Three years in the village',()=>S.week0!=null&&yearOf(curW())-yearOf(S.week0)>=3],
 ['gew25',120,'25 verschiedene Gewerbe','25 different businesses',()=>workTypes()>=25],
 ['pop300',120,'300 Einwohner','300 inhabitants',()=>pop()>=300],
 ['dorf3',80,'Gründe ein drittes Dorf','Found a third village',()=>msHomeVs()>=3],
 ['jahr5',100,'Fünf Jahre im Dorf','Five years in the village',()=>S.week0!=null&&yearOf(curW())-yearOf(S.week0)>=5]].map(([id,b,de,en,ok])=>({id,b,de,en,ok}));
// 6.29 (Finn): Belohnung wächst mit den Preisen im Dorf. (1+E/12) ist der Preisfaktor der Gewerbe, (1+E/60) der Faktor für Möbel und Kleinkram.
// Beides zusammen hält Schritt mit den Häusern, die mit jeder Kate teurer werden: bei 30 Einwohnern etwa ein Viertel, bei 300 etwa vier Fünftel einer neuen Kate.
const msF=n=>(1+n/12)*(1+n/60),msRew=m=>Math.round(m.b*msF(pop()));
// Angezeigt wird bei Einwohner-Zielen der Wert, den es beim Erreichen gibt (vorher zeigte die Liste den heutigen Wert, „300 Einwohner“ wirkte dadurch winzig)
const msShow=m=>{const t=/^pop(\d+)$/.exec(m.id);return Math.round(m.b*msF(Math.max(pop(),t?+t[1]:0)))};
function msNext(){const d=new Set(S.ms||[]);return msList().find(m=>!d.has(m.id))||null}
// 6.80 (Finn): Das Küstendorf zählt nicht als zweites oder drittes Dorf, es läuft außer Konkurrenz. Dort stehen diese beiden Ziele auch nicht in der Liste.
const MSCV=new Map();
function msHomeVs(){try{return metaGet().vs.filter(v=>{if(v.id===(S.vid||0))return !S.tal;if(!MSCV.has(v.id)){const s=vLoad(v.id);if(!s)return true;MSCV.set(v.id,!s.tal)}return MSCV.get(v.id)}).length}catch(e){return 1}}
const msList=()=>S.tal?MS.filter(m=>!/^dorf\d/.test(m.id)):MS;
// Schon angerechnet, aber nur wegen des Küstendorfs: Was noch nicht abgeholt ist, verfällt und das Ziel ist wieder offen. Abgeholtes bleibt und zählt als erledigt.
function msFix680(){if(S.msCo)return;S.msCo=1;const n=msHomeVs();for(const[id,k]of[['dorf2',2],['dorf3',3]])if((S.tal||n<k)&&(S.msP||{})[id]!=null){delete S.msP[id];S.ms=(S.ms||[]).filter(q=>q!==id)}}
const MS2=['bruecke','markt','kontor','eis','wett','feuer','arzt','tanz','gut','pfarr','rennbahn','post','jahr3','dorf3','pop250','gew25','jahr5'];
function msCheck(quiet){if(!S||window.TUT||window.VISIT)return;const sat=m=>{try{return m.ok()}catch(e){return false}};
 if(!S.msV){S.msV=2;S.ms=msList().filter(sat).map(m=>m.id);return}
 if(S.msV<2){S.msV=2;S.ms=S.ms||[];for(const m of msList())if(MS2.includes(m.id)&&!S.ms.includes(m.id)&&sat(m))S.ms.push(m.id)}
 msFix680();mktFix680();const d=new Set(S.ms=S.ms||[]);for(const m of msList()){if(d.has(m.id))continue;let ok=false;try{ok=m.ok()}catch(e){}if(!ok)continue;const r=msRew(m);S.ms.push(m.id);d.add(m.id);(S.msP=S.msP||{})[m.id]=r;try{ystat().ms=(ystat().ms||0)+1}catch(e){}
  news(LANG==='en'?`Milestone reached: ${m.en}. The reward (${r} points) is waiting under People → Community → Milestones.`:`Meilenstein erreicht: ${m.de}. Die Belohnung (${r} Punkte) liegt unter Leute → Gemeinde → Meilensteine bereit.`);if(!quiet){const EN=LANG==='en';toast(EN?`Milestone: ${m.en}! Collect ${r} points under People → Community → Milestones.`:`Meilenstein: ${m.de}! Hol dir ${r} Punkte ab unter Leute → Gemeinde → Meilensteine.`)}}}
function msOpen(){return Object.keys(S.msP||{}).length}
function msClaim(id,sx,sy){const r=(S.msP||{})[id];if(r==null)return;delete S.msP[id];S.pts+=r;const h=$('hPts').getBoundingClientRect();if(sx!=null)for(let i=0;i<6;i++)parts.push({k:1,x:sx+(rnd()-.5)*30,y:sy+(rnd()-.5)*20,tx:h.left+6,ty:h.top+h.height/2,l:-i*.06,ml:.9});toast(LANG==='en'?`+${r} points`:`+${r} Punkte`);updHud();save()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-msc]');if(!t)return;const r=t.getBoundingClientRect();msClaim(t.dataset.msc,r.left+r.width/2,r.top);rerender()},true);
{const o=daily;daily=function(day){o(day);try{msCheck(S.simGh!=null&&Math.abs(S.simGh-gNow())>2)}catch(e){}}}
setInterval(()=>{try{if(S&&!document.hidden)msCheck(false)}catch(e){}},4000);
function msHtml(){const EN=LANG==='en',d=new Set(S.ms||[]),nx=msNext();let h=`<p>${EN?'Milestones show what is worth doing next. The reward grows with the village, about as fast as building prices.':'Meilensteine zeigen, was sich als Nächstes lohnt. Die Belohnung wächst mit dem Dorf, ungefähr so schnell wie die Baupreise.'}</p>`;
 const PP=S.msP||{},open=msList().filter(m=>PP[m.id]!=null),rest=msList().filter(m=>PP[m.id]==null);
 for(const m of[...open,...rest]){const done=d.has(m.id),pend=PP[m.id]!=null,isN=nx&&m.id===nx.id;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto;${done&&!pend?'opacity:.55;':''}${isN?'background:#fff2c4;':''}${pend?'background:#dff0d6;':''}"><div><b>${done?'✓ ':''}${esc(EN?m.en:m.de)}</b>${pend?`<span>${EN?'Reached! Collect your reward.':'Erreicht! Hol dir die Belohnung ab.'}</span>`:isN?`<span>${EN?'Next milestone':'Nächster Meilenstein'}</span>`:''}</div>${pend?`<button class="btn mini" data-msc="${m.id}">${EN?'Collect':'Abholen'} +${PP[m.id]}</button>`:`<div class="lt">${done?(EN?'done':'erreicht'):(/^pop/.test(m.id)?'':(EN?'now ':'jetzt '))+'+'+msShow(m)}</div>`}</div>`}return h}

// ===================== Vorschlag des Gemeinderats, einmal pro Woche =====================
const kidsU=(a0,a1)=>S.p.filter(p=>{const a=ageFr(p);return p.kid&&a>=a0&&a<a1}).length;
const jobless=()=>S.p.filter(p=>!p.kid&&!isTeen(p)&&!p.retired&&!p.job&&!p.sick).length;
const canB=t=>BT[t]&&!reqMsg(t)&&!(unique(t)&&S.b.some(b=>b.type===t));
const PROPS=[
 {id:'spiel',ok:()=>kidsU(3,12)>=4&&!typeCount('spielplatz')&&canB('spielplatz'),b:'spielplatz',de:()=>'Die Kinder brauchen einen Spielplatz. Auf der Straße zu spielen ist gefährlich.',en:()=>'The children need a playground. Playing in the street is dangerous.',done:()=>hasBuilt('spielplatz')},
 {id:'kiga',ok:()=>kidsU(0,6)>=4&&!typeCount('kindergarten')&&canB('kindergarten'),b:'kindergarten',de:()=>'Ein Kindergarten würde viele Eltern entlasten.',en:()=>'A kindergarten would take a lot off parents\' shoulders.',done:()=>hasBuilt('kindergarten')},
 {id:'schule',ok:()=>kidsU(6,14)>=3&&!typeCount('schule')&&canB('schule'),b:'schule',de:()=>'Die Kinder sollten lesen und rechnen lernen. Das Dorf braucht eine Schule.',en:()=>'The children should learn to read and count. The village needs a school.',done:()=>hasBuilt('schule')},
 {id:'gast',ok:()=>pop()>=8&&!typeCount('gasthaus')&&canB('gasthaus'),b:'gasthaus',de:()=>'Abends fehlt ein Ort zum Zusammensitzen. Ein Gasthaus wäre schön.',en:()=>'There is nowhere to sit together in the evening. An inn would be nice.',done:()=>hasBuilt('gasthaus')},
 {id:'arzt',ok:()=>pop()>=45&&!typeCount('arzt')&&canB('arzt'),b:'arzt',de:()=>'Bei so vielen Leuten braucht das Dorf einen Arzt.',en:()=>'With so many people, the village needs a doctor.',done:()=>hasBuilt('arzt')},
 {id:'feuer',ok:()=>pop()>=30&&!typeCount('feuerwehr')&&canB('feuerwehr'),b:'feuerwehr',de:()=>'Ein Brand wäre gefährlich. Eine Feuerwehr gibt Sicherheit.',en:()=>'A fire would be dangerous. A fire brigade would make everyone safer.',done:()=>hasBuilt('feuerwehr')},
 {id:'arbeit',ok:()=>jobless()>=3,de:()=>`${jobless()} Leute suchen Arbeit. Ein neues Gewerbe würde ihnen helfen.`,en:()=>`${jobless()} people are looking for work. A new business would help them.`,done:()=>jobless()<=1,tab:'work'},
 {id:'klo',ok:()=>!!kloHouse(),h:()=>kloHouse(),de:P=>{const h=byId(P.h);return`Bei Familie ${h?famName((aptMem(h,0)[0]||{}).fam):''} reicht das Plumpsklo nicht mehr. Ein Abort mit Kalkgrube hält gesünder.`},en:P=>{const h=byId(P.h);return`The ${h?famName((aptMem(h,0)[0]||{}).fam):''} family's outhouse is no longer enough. A privy with a lime pit keeps people healthier.`},done:P=>{const h=byId(P.h);return!h||(h.klo||0)>=1}},
 {id:'ofen',ok:()=>SEA===0&&!!coldHouse(),h:()=>coldHouse(),de:P=>{const h=byId(P.h);return`Familie ${h?famName((aptMem(h,0)[0]||{}).fam):''} friert. Ein Ofen in der Stube würde helfen.`},en:P=>{const h=byId(P.h);return`The ${h?famName((aptMem(h,0)[0]||{}).fam):''} family is cold. A stove in the living room would help.`},done:P=>{const h=byId(P.h);return!h||!!(h.items&&h.items.ofen)}}];
