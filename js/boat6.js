// Lichtkammern im Gasthaus: Gäste zählen bei der Ansicht mit
function wandHtml(b){if(b.type!=='gasthaus')return'';const g=gNow(),ws=(S.wand||[]).filter(w=>w.inn===b.id&&g<w.dep&&g>=w.a0-24),R=wandRates();
 let h=`<div class="kasse"><b>Gästekammern: ${ws.filter(w=>wandIn(w,g)).length} von ${WROOMS} belegt</b><p>Ab und zu machen Wanderer für ein paar Tage Rast, manchmal sind es Kaufleute. Gäste bringen dem Gasthaus mehr Geld. Solange ein Kaufmann da ist, verkaufen die Gewerbe 15 % mehr, und ein Markttag bringt 70 % statt 40 % mehr. ${!R?'Gäste kommen erst, wenn jemand im Gasthaus bedient.':`Gäste kommen ${R.hafen?'oft: zu Fuß, übers Meer und mit dem Boot den Fluss herauf':R.steg?'gelegentlich: zu Fuß und mit dem Boot am Gästeanleger des Stegs':'selten, zu Fuß. Ein Steg am Meer oder ein Flusshafen mit Gästeschuppen bringt mehr'}.`}</p>`;
 for(const w of ws)h+=`<div class="lt"><b>${esc(w.p.first)} ${esc(w.p.sur)}</b> · ${w.m?'Kaufmann':'Wanderer'} aus ${esc(w.from)} · ${wandIn(w,g)?`bleibt noch etwa ${Math.max(1,Math.round((w.dep-g)/24))} ${Math.round((w.dep-g)/24)<=1?'Tag':'Tage'}`:'ist unterwegs hierher'}</div>`;return h+'</div>'}

// ---------- Personal der Freizeitplätze arbeitet sichtbar draußen ----------
// Biergarten: bedienen zwischen den Tischen; Bootsverleih: an den Liegeplätzen helfen; Spielplatz: aufpassen; Eisweiher, Rodelhang, Hackplatz, Eisstockbahn, Rennbahn: Platz pflegen
const STAFFOUT={biergarten:'serve',bootsverleih:'chat',spielplatz:'chat',eislauf:'fork',rodelhang:'fork',hackplatz:'fork',stockbahn:'fork',rennbahn:'fork'};
function staffSpots(b){if(b.type==='bootsverleih'){const st=stegsAll().sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y))[0];if(st){const n=stegN();return[0,1,2,3].map(k=>{const p=berthPos(st,k);return[p[0]-n[0]*.45,p[1]-n[1]*.45]})}}return workSpots(b)}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||typeof r.key!=='string'||r.key[0]!=='w'||!p.job)return r;const b=byId(p.job);if(!b||r.key!=='w'+b.id)return r;const an=STAFFOUT[b.type];if(!an||!b.ent)return r;
 if(badWx(g)||harshWx(g))return r;if(b.type==='bootsverleih'&&iced())return r;const sp=staffSpots(b);if(!sp||!sp.length)return r;return{key:r.key,tile:b.ent,anim:b.type==='eislauf'&&SEA!==0?'chat':an,roam:sp}}}

// ===================== Feiertage im Dorf: Wege und Bilder =====================
// Maibaum mit Tanz, Johannisfeuer, Laternenumzug, Ostereiersuche, Neujahrsraketen, Erntedankfest, Weihnachten zu Hause
const PZOFF={mai:[-1.05,1.05],fire:[0,1.15]};
const pzPt=(pz,k)=>[pz.x+1.5+PZOFF[k][0],pz.y+1.5+PZOFF[k][1]];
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
// Neujahr: Raketen am Himmel (im Bildschirm, über allem)
let FWK=[];
function newYearSky(t){const g=gNow(),HN=holNow(g);if(!HN||HN.hol.id!=='ny'||HN.h<-.05||HN.h>=.45||badWx(g))return;if(Math.random()<.09)FWK.push({x:W*(.1+.8*Math.random()),y:H*(.12+.3*Math.random()),t0:t,c:['#ff6a5a','#ffd24a','#7ac0ff','#9aff8a','#ff9ae0'][Math.random()*5|0]});
 FWK=FWK.filter(f=>t-f.t0<1.6);ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';for(const f of FWK){const a=(t-f.t0)/1.6,r=8+a*46;ctx.globalAlpha=Math.max(0,1-a);for(let k=0;k<14;k++){const an=k/14*6.283;ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(f.x+Math.cos(an)*r,f.y+Math.sin(an)*r+a*a*14,2.2,0,6.283);ctx.fill()}}ctx.restore()}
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
{const o=daily;daily=function(day){o(day);try{stuckDay(day)}catch(e){}}}
function giftModal(){const g=S.giftMsg;if(!g)return;S.giftMsg=null;const EN=LANG==='en',jl=S.p.filter(p=>!p.kid&&!isTeen(p)&&!p.retired&&!p.job).length;
 modal(EN?`<h1>A gift for your village</h1><p><b>Your village is stuck.</b> For ${g.days} days it has earned almost nothing: the costs eat up nearly all the wages, and the treasury does not even cover the cheapest business. On its own it would never get out of this.</p><p>A benefactor from town gives you <b>${g.amt} points</b>.</p><p><b>Please invest them in businesses</b> so that money comes in again. Only work brings wages. Empty houses and people without a job only cost money.${jl?` Right now ${jl} ${jl===1?'person has':'people have'} no job.`:''}</p><div class="row"><button class="btn" data-giftbau>Build a business</button><button class="btn light" data-close>Later</button></div>`
  :`<h1>Ein Geldgeschenk für dein Dorf</h1><p><b>Dein Dorf steckt fest.</b> Seit ${g.days} Tagen verdient es fast nichts: Die Kosten fressen den Lohn fast ganz auf, und die Kasse reicht nicht einmal für das billigste Gewerbe. Von allein käme es da nicht mehr heraus.</p><p>Ein Gönner aus der Stadt schenkt dir <b>${g.amt} Punkte</b>.</p><p><b>Bitte investiere sie in Gewerbe</b>, damit wieder Geld hereinkommt. Nur Arbeit bringt Lohn. Leere Häuser und Leute ohne Arbeit kosten nur.${jl?` Gerade ${jl===1?'hat 1 Person':`haben ${jl} Leute`} keine Arbeit.`:''}</p><div class="row"><button class="btn" data-giftbau>Gewerbe bauen</button><button class="btn light" data-close>Später</button></div>`)}
setInterval(()=>{try{if(S&&S.giftMsg&&!window.TUT&&!window.VISIT&&!document.hidden&&$('modal').hidden)giftModal()}catch(e){}},2500);
$('mC').addEventListener('click',e=>{if(e.target.closest('[data-giftbau]')){$('modal').hidden=true;setTimeout(()=>{bauTab='work';openPanel('bauen')},0)}});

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
