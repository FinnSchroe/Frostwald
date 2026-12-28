const talSeaCol=(dp,SN)=>{const C=SN?[[176,198,214],[150,176,200]]:[[98,160,200],[52,98,150]];return`rgb(${C[0].map((a,i)=>Math.round(a+(C[1][i]-a)*dp)).join(',')})`};
// 6.56 Holzsteg am Hafen: schmaler Plankensteg auf Pfählen. 6.76: schließt lückenlos an (auch um Ecken, an den Strand und über die Dorfgrenze)
const talIsPier=(x,y)=>{const X=x+S.tal.ox,Y=y+S.tal.oy;if(X<0||Y<0||X>=TALW||Y>=TALH)return false;const j=X+Y*TALW;if(inMap(x,y)){const i=ix(x,y);return !!ROAD[i]&&talOpenSea(i)&&talRoads()[j]===2}const W=TALWF||talWorld(S.vid||0);return W.T[j]===4&&W.RD[j]>0};
const talIsRd=(x,y)=>inMap(x,y)?ROAD[ix(x,y)]>0:talRdOut(x,y);
function talPiers(c,P,SN){const L=-5,z=(q,d=0)=>[q[0],q[1]+L+d],w=.24,top=SN?'#d9d2c6':'#b08458';P=P.slice().sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
 for(const[x,y]of P){const S4=NB.map(([a,b])=>talIsPier(x+a,y+b)?.5:talIsRd(x+a,y+b)?.8:0),e=k=>S4[NB.findIndex(q=>q[0]===k[0]&&q[1]===k[1])];
  const R=[],xl=e([-1,0]),xr=e([1,0]),yu=e([0,-1]),yd=e([0,1]);if(yu||yd||!(xl||xr))R.push([.5-w,.5-(yu||w),.5+w,.5+(yd||w),0]);if(xl||xr)R.push([.5-(xl||w),.5-w,.5+(xr||w),.5+w,1]);
  for(const[x0,y0,x1,y1]of R)for(const q of[[x0+.04,y0+.1],[x1-.04,y0+.1],[x0+.04,y1-.1],[x1-.04,y1-.1]]){const p=W2(x+q[0],y+q[1]);ln(c,z(p),[p[0],p[1]+6],'#4a3020',LW*2)}
  for(const[x0,y0,x1,y1,h]of R){const a=W2(x+x0,y+y0),b=W2(x+x1,y+y0),d=W2(x+x1,y+y1),f=W2(x+x0,y+y1);
   pf(c,[z(f),z(d),z(d,3),z(f,3)],'#6a4a30',false);pf(c,[z(b),z(d),z(d,3),z(b,3)],'#5a3a24',false);pf(c,[z(a),z(b),z(d),z(f)],top,false);
   const n=Math.max(2,Math.round((h?x1-x0:y1-y0)*4));for(let i=0;i<n;i++){const u=i/n,q=h?W2(x+x0+(x1-x0)*u,y+y0):W2(x+x0,y+y0+(y1-y0)*u),r=h?W2(x+x0+(x1-x0)*u,y+y1):W2(x+x1,y+y0+(y1-y0)*u);ln(c,z(q),z(r),'rgba(60,35,20,.45)',LW*.6)}
   for(const[p,q]of h?[[a,b],[f,d]]:[[a,f],[b,d]])ln(c,z(p),z(q),OUT,LW*.8)}
  if((yu>0)+(yd>0)+(xl>0)+(xr>0)<2){const m=yu?[.5,.9]:yd?[.5,.1]:xl?[.9,.5]:[.1,.5],q=W2(x+m[0],y+m[1]);cyl(c,q[0]+6,q[1]+L,2.2,7,'#5a3a24','#7a5232')}}}
// Fähren und Küstendampfer: reise.js
function TALOB(ob,vis,det,SN,t){if(!TALVV)return;const[vx0,vx1,vy0,vy1]=TALVV,v=talView(vx0,vx1,vy0,vy1),Wd=talWorld(S.vid||0),o=S.tal,inOwn=(x,y)=>x>=GX0&&y>=GY0&&x<GX0+GW&&y<GY0+GH;
 for(let y=v.y0;y<v.y1;y++)for(let x=v.x0;x<v.x1;x++){if(inOwn(x,y))continue;const j=(x+o.ox)+(y+o.oy)*TALW;if(Wd.T[j]===1||Wd.T[j]===4)continue;const e=Wd.E[j],tr=Wd.R[j];
  if(e){if(!vis(x+.5,y+.5,120))continue;const c=W2(x+.5,y+.5),tv=h2(S.seed+5,x,y);ob.push([x+y,()=>drawMount(ctx,c[0],c[1],e,tv,det)]);continue}
  if(!tr||!vis(x+.5,y+.5,40))continue;const c=W2(x+.5,y+.5),vv=h2(S.seed+5,x,y),vq=Math.round(vv*7)/7;
  if(tr===4)ob.push([x+y,()=>drawRock(ctx,c[0],c[1],vv)]);else ob.push([x+y,tr===2?()=>sprDraw('b'+vq+SN+SEA+det,56,84,26,72,c,g=>drawBirch(g,0,0,.9+vq*.3,vq,det)):tr===3?()=>sprDraw('o'+vq+SN+SEA+det,72,84,34,72,c,g=>drawOak(g,0,0,.85+vq*.25,vq,det)):()=>sprDraw('t'+vq+SN+det,68,82,32,66,c,g=>drawTree(g,0,0,.9+vq*.35,vq,det))])}
 for(const b of Wd.BL){const x=b.x-o.ox,y=b.y-o.oy;if(inOwn(x,y)||!BT[b.type])continue;if(!vis(x+b.w/2,y+b.h/2,160))continue;const c=W2(x+b.w/2,y+b.h/2);
  ob.push([x+y+(b.w+b.h-2)/2,()=>{try{drawBldg(ctx,b.type,b.v||0,c[0],c[1],0,null,t,det,null,null,0,b.rot||0)}catch(e){}}])}}

// ---------- 6.76 (Finn): Bewuchs für die leeren Flächen ----------
// 6.43 Abgespecktes Küstendorf: weniger Gebäude, Ausbau nur eine Stufe, Wege bis Reitweg
const TALBAU=['kate','bauernhaus','fachwerk','hof','ackerhof','feld','holzf','fischer','imker','muehle','baecker','schaefer','saege','toepfer','kraemer','schreiner','spielplatz','dorfplatz','gasthaus','biergarten','steg','unterstand','koppel','laterne'];
function upMx(){return S.tal?1:3}

// 6.43 Reisen zwischen den Dörfern: kurze Reise-Blende und Dorf-Schnellwahl oben im HUD
function talIsTv(id){return(talGet().tv||[]).some(t=>t.vid===id)}
function fwTravelFx(name,tal,go){let o=$('trv');if(!o){o=document.createElement('div');o.id='trv';document.body.appendChild(o);
  const st=document.createElement('style');st.textContent=`#trv{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;pointer-events:none;opacity:0;transition:opacity .38s ease;background:radial-gradient(ellipse at 50% 60%,#3c5a7a 0%,#1d2a40 70%,#121a2a 100%);color:#fff;font:600 22px Fredoka,sans-serif}
#trv.on{opacity:1;pointer-events:auto}#trv .tw{position:relative;width:min(320px,70vw);height:70px;overflow:hidden}#trv .tw i{position:absolute;bottom:14px;left:0;right:0;height:3px;background:repeating-linear-gradient(90deg,#e9eef5 0 18px,transparent 18px 30px);animation:trvR .5s linear infinite}
#trv .tw b{position:absolute;bottom:16px;left:50%;margin-left:-26px;width:52px;height:40px;animation:trvB .45s ease-in-out infinite alternate}#trv small{font-size:15px;opacity:.75;font-weight:500}
#trv .sn{position:absolute;inset:0;background-image:radial-gradient(#fff 1.2px,transparent 1.6px),radial-gradient(#fff 1px,transparent 1.4px);background-size:42px 42px,27px 27px;background-position:0 0,13px 9px;opacity:.35;animation:trvS 2.4s linear infinite}
@keyframes trvR{to{background-position:-30px 0}}@keyframes trvB{to{transform:translateY(-3px) rotate(-2deg)}}@keyframes trvS{to{background-position:-42px 84px,-14px 63px}}
.chip.vil{pointer-events:auto;cursor:pointer;max-width:42vw}.chip.vil span{overflow:hidden;text-overflow:ellipsis}`;document.head.appendChild(st)}
 const sled='<svg viewBox="0 0 52 40"><path d="M6 30h38q6 0 6-6" fill="none" stroke="#2b2238" stroke-width="3" stroke-linecap="round"/><path d="M6 30h38q6 0 6-6" fill="none" stroke="#c9d4e2" stroke-width="1.4" stroke-linecap="round"/><rect x="10" y="16" width="30" height="10" rx="2" fill="#b0603a" stroke="#2b2238" stroke-width="2"/><rect x="14" y="8" width="16" height="9" rx="2" fill="'+(tal?'#3f8f6a':'#d9473e')+'" stroke="#2b2238" stroke-width="2"/><path d="M14 26v4M36 26v4" stroke="#2b2238" stroke-width="2"/></svg>';
 o.innerHTML=`<div class="sn"></div><div>${TLx('Unterwegs nach','Travelling to')} ${esc(name)}</div><small>${tal?TLx('Küstendorf','Coastal village'):TLx('Heimatdorf','Home village')}</small><div class="tw"><i></i><b>${sled}</b></div>`;
 o.classList.add('on');setTimeout(()=>{try{go()}catch(e){fwErr(e,'trv')}setTimeout(()=>o.classList.remove('on'),520)},400)}
{const o=goVillage;goVillage=function(id){if(id===(S.vid||0))return;const v=villages().find(x=>x.id===id);if(!v){o(id);return}fwTravelFx(v.name,talIsTv(id),()=>o(id))}}
{const o=talGoto;talGoto=function(vid){if(vid===(S.vid||0))return;const v=villages().find(x=>x.id===vid);fwTravelFx(v?v.name:'',true,()=>{o(vid);try{afterSwitch()}catch(e){}})}}
function vilHud(){const h=$('hud');if(!h)return;let c=$('hVil');const vs=villages();if(vs.length<2){if(c)c.hidden=true;return}
 if(!c){c=document.createElement('div');c.id='hVil';c.className='chip pan vil';c.onclick=vilPick;h.appendChild(c)}c.hidden=false;const t=!!S.tal,k=S.vname+'|'+t;if(c.dataset.k===k)return;c.dataset.k=k;
 c.innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 11l8-6 8 6v9H4z" fill="${t?'#3f8f6a':'#d9473e'}" stroke="#2b2238" stroke-width="1.8" stroke-linejoin="round"/><rect x="10" y="14" width="4" height="6" fill="#ffe7a8" stroke="#2b2238" stroke-width="1.4"/><path d="M17 3l3 3-3 3" fill="none" stroke="#2b2238" stroke-width="1.8" stroke-linecap="round"/></svg><span>${esc(S.vname)}</span>`;c.title=TLx('Dorf wechseln','Switch village')}
// 6.80 (Finn): An der Küste gibt es keinen Dorfplatz, also weder Feste noch Markttag: Der Knopf „Feste“ führte dort ins Leere
{const o=updHud;updHud=function(){const r=o.apply(this,arguments);const f=document.querySelector('.rb[data-p="feste"]');if(f){const d=S.tal&&!plazaB()?'none':'';if(f.style.display!==d)f.style.display=d}return r}}
function vilPick(){const cur=S.vid||0,vs=villages();let h=`<h1>${TLx('Wohin reisen?','Where to?')}</h1><p>${TLx('Jedes Dorf läuft weiter, während du woanders bist.','Every village keeps running while you are away.')}</p>`;
 for(const v of vs){const me=v.id===cur,tv=talIsTv(v.id);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto${tv?';background:#eef6f0':''}"><div><b>${esc(v.name)}</b><span>${v.id===0?TLx('Heimatdorf','Home village'):tv?TLx('Küstendorf','Coastal village'):TLx('Dorf der Region','Region village')} · ${v.pop||0} ${TLx('Einwohner','inhabitants')}</span></div>${me?`<span class="lt">${TLx('Du bist hier','You are here')}</span>`:`<button class="btn" data-trvgo="${v.id}">${TLx('Hinreisen','Travel')}</button>`}</div>`}
 h+=`<div class="row"><button class="btn light" data-close>${TLx('Bleiben','Stay')}</button></div>`;modal(h)}
$('mC').addEventListener('click',e=>{const b=e.target.closest('[data-trvgo]');if(b){$('modal').hidden=true;goVillage(+b.dataset.trvgo)}});
{const o=updHud;updHud=function(){o.apply(this,arguments);try{vilHud()}catch(e){}}}

// 6.43 Gemeinsame Kasse (Finn): Küstendörfer haben keinen eigenen Geldtopf. Im Küstendorf gilt der Kassenstand des Heimatdorfs;
// jede Änderung (Ausgaben, Einnahmen) wird beim Speichern ins Heimatdorf gebucht. S.talB = Stand beim letzten Abgleich.
function talBankIn(){if(!S||!S.tal)return;const h=vLoad(0);if(!h)return;S.pts=+h.pts||0;S.talB=S.pts}
function talBankOut(){if(!S||!S.tal||S.talB==null||window.VISIT)return;const d=S.pts-S.talB;if(Math.abs(d)<1e-9)return;const h=vLoad(0);if(!h)return;h.pts=Math.round(((+h.pts||0)+d)*10)/10;vStore(h);S.talB=S.pts}
{const o=save;save=function(){try{talBankOut()}catch(e){}return o.apply(this,arguments)}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{talBankIn()}catch(e){}return r}}
{const o=talFound;talFound=function(i){const n=o(i);if(n){talBankIn();try{save();updHud()}catch(e){}}return n}}

// ===== 6.45 Eigene Küsten-Häuser (Finn): Küstendörfer bauen mit eigenen Gebäuden, am Anfang nur wenige =====
Object.assign(BT,{
 talhuette:{n:'Blockhütte',kind:'house',w:2,h:2,cap:3,cost:60,u:0,tal:1,d:'Dunkles Blockhaus mit steilem Schindeldach und Laterne an der Tür. Hier wohnen die Leute an der Küste.'},
 wegstation:{n:'Wegstation',kind:'work',w:3,h:2,job:['Stationswirt','Stationswirtin'],slots:2,min:1,rate:2.4,cost:110,u:0,tal:1,d:'Rasthaus an der Landstraße. Reisende und Leute aus den Nachbardörfern kehren ein. Steht sie direkt an der Landstraße, verdient sie viel mehr.'},
 holzlager:{n:'Holzlager',kind:'work',w:2,h:2,job:['Holzknecht','Holzmagd'],slots:2,min:1,rate:2.2,cost:70,u:0,need:'forest',out:'chop',tal:1,d:'Offener Schuppen mit Holzstapeln. Die Leute schlagen Holz im Wald ringsum und lagern es hier. Braucht Wald in der Nähe.'},
 tauschstand:{n:'Tauschstand',kind:'work',w:2,h:2,job:['Händler','Händlerin'],slots:1,min:1,rate:1.7,cost:80,u:0,tal:1,d:'Marktstand mit Brett für Aushänge. Hier wird getauscht und gehandelt. Mehr Nachbarn in der Gruppe bringen mehr Kundschaft.'}});
if(typeof WST!=='undefined'){WST.holzlager=WST.holzf;if(WST.gasthaus)WST.wegstation=WST.gasthaus}
if(typeof CUST!=='undefined'){if(CUST.kraemer)CUST.tauschstand=CUST.kraemer;if(CUST.gasthaus)CUST.wegstation=CUST.gasthaus}
// Was das Küstendorf bauen kann: anfangs nur die eigenen Häuser, mit mehr Einwohnern kommt mehr dazu
// 6.57 (Finn): an der Küste nur eigene Küsten-Gebäude, keine Gebäude aus dem Heimatdorf. Schon gebaute bleiben stehen.
const TALSTUFEN=[[0,['talhuette','holzlager','wegstation','tauschstand','kindergarten']],[12,[]]];
function talBauList(){const out=[],n=pop();for(const[u,ks]of TALSTUFEN)if(n>=u)for(const k of ks)if(BT[k])out.push(k);return out}
function talBauNext(){const n=pop();const x=TALSTUFEN.find(([u])=>u>n);return x?x[0]:0}
function talBauMin(k){for(const[u,ks]of TALSTUFEN)if(ks.includes(k))return u;return 999}
// Wegstation: an der Landstraße viel Kundschaft, abseits kaum; Nachbardörfer bringen etwas dazu. Tauschstand: je Nachbar mehr.
function talNearRoad(b){if(!S.tal)return false;const RM=talRoads(),d=DB(b);for(let y=b.y-2;y<b.y+d.h+2;y++)for(let x=b.x-2;x<b.x+d.w+2;x++){const X=x+S.tal.ox,Y=y+S.tal.oy;if(X>=0&&Y>=0&&X<TALW&&Y<TALH&&RM[X+Y*TALW])return true}return false}
function talNbN(){const g=talGet().grp;return g&&g.nb?g.nb.length:0}
{const o=prodInfo;prodInfo=function(b){const r=o.apply(this,arguments);if(!r||!r.m||!b)return r;
 if(b.type==='wegstation'){if(talNearRoad(b)){r.m*=1.3;r.f.push(TLx('an der Landstraße: +30 %','on the country road: +30 %'))}else{r.m*=.4;r.f.push(TLx('abseits der Landstraße: nur 40 %','away from the country road: only 40 %'))}}
 if(b.type==='wegstation'||b.type==='tauschstand'){const n=talNbN();if(n){const k=b.type==='tauschstand'?.08:.04;r.m*=1+n*k;r.f.push(TLx(`${n} Nachbardörfer: +${Math.round(n*k*100)} %`,`${n} neighbouring villages: +${Math.round(n*k*100)} %`))}}
 return r}}
// Aussehen
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){const dl=face!=='R',SN=SNO();
 if(type==='talhuette')return{f:[-.62,-.55,.62,.55],h:22,wl:'#6a4a36',wr:'#4f3626',pat:'log',pl:3,rh:38,rc:'#41505f',sh:'#2e3a46',cur:'#f2dca0',
  wl2:dl?[[-.48,-.24,8,16,1],[.24,.46,8,16,1]]:[[-.4,-.14,8,16,1],[.16,.4,8,16,1]],dl:dl?[-.1,.12,18,'#3a2a20']:null,wr2:dl?[[-.14,.12,8,16]]:[],dr:dl?null:[-.1,.12,18,'#3a2a20'],ch:[-.3,.3],
  post:(QL,QR,c,P)=>{const p=dl?P(.2,.72,0):P(.72,.2,0);lantern(c,p[0],p[1],lit,L);box(c,P,dl?-.5:.66,dl?.62:-.45,dl?-.12:.8,dl?.76:.05,0,6,SN?'#fbfdff':'#8a6a4a','#6a4a30','#4f3626')}};
 if(type==='wegstation')return{f:[-1.3,-.72,1.3,.72],h:28,wl:'#b98a5a',wr:'#946a42',pat:'plank',pl:4,rh:30,rc:'#8a3a2e',sh:'#6a2a22',cur:'#f5e2b0',
  wl2:dl?[[-1.1,-.85,9,18,1],[-.55,-.3,9,18,1],[.35,.6,9,18,1],[.85,1.1,9,18,1]]:[[-.5,-.2,9,18,1],[.2,.5,9,18,1]],dl:dl?[-.14,.14,20,'#5a2e1e']:null,wr2:dl?[[-.3,0,9,18]]:[[-1,-.7,9,18],[.7,1,9,18]],dr:dl?null:[-.14,.14,20,'#5a2e1e'],ch:[.8,-.3],
  post:(QL,QR,c,P)=>{// Schild am Arm, Anbindebalken und Tränke
   const a=dl?P(.45,.8,0):P(1.42,.3,0),a2=[a[0],a[1]-30];ln(c,a,a2,OUT,LW*2.4);ln(c,a,a2,'#5a3424',LW);ln(c,a2,[a2[0]+12,a2[1]-2],'#5a3424',LW*1.2);pf(c,[[a2[0]+4,a2[1]+2],[a2[0]+16,a2[1]],[a2[0]+16,a2[1]+9],[a2[0]+4,a2[1]+11]],'#e8c86a');el(c,a2[0]+10,a2[1]+5.5,2.2,2.2,'#8a3a2e',false);
   const r0=dl?P(-1.1,.85,0):P(1.45,-.6,0),r1=dl?P(-.5,.85,0):P(1.45,-.05,0);for(const q of[r0,r1]){ln(c,q,[q[0],q[1]-9],OUT,LW*2.2);ln(c,q,[q[0],q[1]-9],'#6a4a30',LW)}ln(c,[r0[0],r0[1]-8],[r1[0],r1[1]-8],'#6a4a30',LW*1.4);
   box(c,P,dl?.8:1.38,dl?.78:.45,dl?1.2:1.52,dl?.9:.75,0,5,SN?'#e8f2fb':'#6aa6d6','#7a5232','#5b3a26')}};
 if(type==='holzlager')return{f:[-.7,-.35,.7,.6],h:16,wl:'#7a5232',wr:'#5b3a26',pat:'plank',pl:3,rh:14,rc:'#5a4a3a',sh:'#433628',wl2:[],dl:dl?[-.5,.5,14,'#3a2a20']:null,wr2:[],dr:dl?null:[-.25,.25,14,'#3a2a20'],
  post:(QL,QR,c,P)=>{logs(c,P,.75,-.35,1.0,.55,3);const s=P(-.6,.85,0);cyl(c,s[0],s[1],3.6,5,'#8a5a36',SN?'#f6f9fe':'#c79a64');ln(c,[s[0]+.5,s[1]-6],[s[0]-3.5,s[1]-13],'#7a4b2e',LW*1.3)}};
 if(type==='tauschstand')return{f:[-.55,-.45,.45,.35],h:12,wl:'#c9a26a',wr:'#a8824e',pat:'plank',pl:2,rh:10,rc:'#c0463a',sh:'#9a3a30',wl2:[],dl:null,wr2:[],dr:null,
  post:(QL,QR,c,P)=>{// Kisten mit Ware und ein Brett für Aushänge (später: schwarzes Brett)
   box(c,P,.55,-.4,.8,-.15,0,6,'#d9a85a','#a8744a','#7a5232');box(c,P,.55,-.05,.8,.2,0,6,'#7aa05a','#a8744a','#7a5232');box(c,P,-.3,.45,0,.7,0,6,'#e07a4a','#a8744a','#7a5232');
   const b0=P(.75,.55,0),b1=P(.75,.85,0);for(const q of[b0,b1]){ln(c,q,[q[0],q[1]-24],OUT,LW*2.2);ln(c,q,[q[0],q[1]-24],'#5a3424',LW)}
   pf(c,[[b0[0],b0[1]-24],[b1[0],b1[1]-24],[b1[0],b1[1]-11],[b0[0],b0[1]-11]],'#3a3040');pf(c,[[b0[0]+2,b0[1]-21],[b0[0]+7,b0[1]-19],[b0[0]+7,b0[1]-14],[b0[0]+2,b0[1]-16]],'#f5ecd0');pf(c,[[b0[0]+9,b0[1]-17],[b1[0]-2,b1[1]-20],[b1[0]-2,b1[1]-15],[b0[0]+9,b0[1]-12]],'#f5ecd0')}};
 return o.apply(this,arguments)}}

// 6.46 Preise im Küstendorf wachsen mit dem Heimatdorf (Finn): Anker ist der Preis einer Kate daheim.
// Daheim wird er beim Speichern im Spielstand vermerkt (S.kateP), im Küstendorf beim Abgleich der Kasse übernommen (S.talKP).
function talKF(){return S&&S.tal&&S.talKP?Math.max(1,S.talKP/BT.kate.cost):1}
{const o=save;save=function(){try{if(S&&!S.tal&&!(S.vid||0)){S.kateP=costOf('kate');S.homeP=pop()}}catch(e){}return o.apply(this,arguments)}}
{const o=talBankIn;talBankIn=function(){o();try{if(S&&S.tal){const h=vLoad(0);if(h&&h.kateP)S.talKP=h.kateP}}catch(e){}}}
const TALCO0=costOf;// 6.50: im Küstendorf zahlt man den Grundpreis in Küstentalern, den geankerten Preis daheim (talHomeCost)

// 6.46 Minimap im Küstendorf (Finn): unten links die ganze Küste klein, mit deinem Dorf live und dem Bildausschnitt. Antippen springt hin.
// Daneben ein deutlicher Knopf „Nach Hause“.
let TMM=null,TMMT=0;
function talMiniEl(){if(TMM)return TMM;const w=document.createElement('div');w.id='tmmW';w.innerHTML='<canvas id="tmm"></canvas><button class="btn" id="tmmH"></button>';document.body.appendChild(w);
 const st=document.createElement('style');st.textContent=`#tmmW{position:fixed;left:calc(var(--sl) + 92px);bottom:calc(var(--sb) + 8px);z-index:6;display:flex;align-items:flex-end;gap:8px;pointer-events:none}
#tmmW[hidden]{display:none}#tmm{width:196px;height:98px;border:2.5px solid var(--ink);border-radius:10px;box-shadow:3px 3px 0 var(--ink);background:#dfe8f0;pointer-events:auto;touch-action:none}
#tmmH{pointer-events:auto;min-height:40px;padding:0 12px;font-size:15px}#tmmH[hidden]{display:none!important}
@media (orientation:portrait){#tmmW{left:8px;bottom:calc(var(--sb) + 96px)}#tmm{width:176px;height:88px}}`;document.head.appendChild(st);
 const cv=w.querySelector('#tmm');const go=e=>{const r=cv.getBoundingClientRect(),gx=(e.clientX-r.left)/r.width*TALW,gy=(e.clientY-r.top)/r.height*TALH,o=S.tal;if(!o)return;const p=W2(gx-o.ox,gy-o.oy);cam.x=p[0];cam.y=p[1];try{clampCam()}catch(er){}talMiniDraw(true)};
 let dn=false;cv.addEventListener('pointerdown',e=>{dn=true;e.preventDefault();e.stopPropagation();go(e)});cv.addEventListener('pointermove',e=>{if(dn){e.preventDefault();go(e)}});addEventListener('pointerup',()=>dn=false);
 w.querySelector('#tmmH').onclick=e=>{e.stopPropagation();goVillage(0)};TMM=w;return w}
function talMiniDraw(force){const t=S&&S.tal;if(!t||window.TUT||window.VISIT){if(TMM)TMM.hidden=true;return}const w=talMiniEl();w.hidden=false;
 const hb=w.querySelector('#tmmH'),hn=(villages().find(v=>v.id===0)||{}).name||'';const lbl='⌂ '+TLx('Nach Hause','Home');if(hb.textContent!==lbl){hb.textContent=lbl;hb.title=hn}
 const now=performance.now();if(!force&&now-TMMT<350)return;TMMT=now;
 const cv=w.querySelector('#tmm'),r=cv.getBoundingClientRect();if(!r.width)return;const dp=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*dp),H=Math.round(r.height*dp);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const c=cv.getContext('2d'),sx=W/TALW,sy=H/TALH;let img=null;try{img=talPaint()}catch(e){}if(img){c.imageSmoothingEnabled=true;c.drawImage(img,0,0,W,H)}else{c.fillStyle='#dfe8f0';c.fillRect(0,0,W,H)}
 // eigener Platz hervorheben
 const pc=t.p%TALC,pr=t.p/TALC|0;c.strokeStyle='#ffcf4a';c.lineWidth=2*dp;c.strokeRect(pc*TALP*sx,pr*TALP*sy,TALP*sx,TALP*sy);
 // dein Dorf live: Wege und Gebäude
 c.fillStyle='rgba(120,90,60,.9)';for(let i=0;i<NN;i++){if(!ROAD[i])continue;const X=tX(i)+t.ox,Y=tY(i)+t.oy;c.fillRect(X*sx,Y*sy,Math.max(1,sx),Math.max(1,sy))}
 for(const b of S.b){const d=DB(b);if(!d)continue;const k=d.kind;talHouse(c,(b.x+t.ox)*sx,(b.y+t.oy)*sy,d.w*sx,d.h*sy,k==='house'||k==='work'||k==='meet'?k:'x',sx)}
 // Bildausschnitt als Raute
 const Wc=innerWidth,Hc=innerHeight,cs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const q=w2t(cam.x+a*Wc/2/zoom,cam.y+b*Hc/2/zoom);return[(q[0]+t.ox)*sx,(q[1]+t.oy)*sy]});
 c.beginPath();cs.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='rgba(255,255,255,.18)';c.fill();c.strokeStyle='#fff';c.lineWidth=1.6*dp;c.stroke();c.strokeStyle='#2b2238';c.lineWidth=.8*dp;c.stroke()}
{const o=render;render=function(){const r=o.apply(this,arguments);try{talMiniDraw()}catch(e){}return r}}

// 6.46 Nordlicht: Im Fjord-Platz leuchtet es fast jede Nacht (auch im Küstendorf selbst zu sehen)
{const o=weather;weather=function(g){const w=o(g);try{if(S&&S.tal&&TALPL[S.tal.p]&&TALPL[S.tal.p].k==='fjord'){const e=.85*aurEnv(Math.floor((g-12)/24),g);if(e>(w.aur||0))return Object.assign({},w,{aur:e})}}catch(e){}return w}}

// 6.47: Der Spielstand wird schon vor tal.js geladen. Darum hier einmal nachholen, was die restore-Wrapper sonst tun (Landstraße hochstufen, Kasse abgleichen).
try{if(typeof S!=='undefined'&&S&&S.tal){if((S.talRd||0)<4)talUp680();talBankIn();try{updHud()}catch(e){}}}catch(e){}

// 6.47 Große Karte (Finn): Minimap auf Vollbild, mit Zoomen (Zwei-Finger/Mausrad) und Verschieben. Kurz antippen springt dorthin.
let TBIG=null;
function talBigOpen(){const o=S.tal;if(!o)return;let w=$('tbig');if(!w){w=document.createElement('div');w.id='tbig';w.innerHTML='<canvas></canvas><div class="tbh pan"></div><button class="x" aria-label="Schließen">×</button><div class="tbz"><button class="btn light">+</button><button class="btn light">−</button></div>';document.body.appendChild(w);
  const st=document.createElement('style');st.textContent=`#tbig{position:fixed;inset:0;z-index:40;background:#1d2a40;touch-action:none}#tbig[hidden]{display:none}#tbig canvas{position:absolute;inset:0;width:100%;height:100%}
#tbig .x{position:absolute;top:calc(var(--st) + 10px);right:calc(var(--sr) + 10px)}#tbig .tbh{position:absolute;top:calc(var(--st) + 10px);left:calc(var(--sl) + 10px);padding:8px 14px;font-weight:600;font-size:15px;max-width:60vw}
#tbig .tbz{position:absolute;right:calc(var(--sr) + 10px);bottom:calc(var(--sb) + 14px);display:flex;flex-direction:column;gap:8px}#tbig .tbz .btn{width:48px;min-height:48px;font-size:24px;padding:0}`;document.head.appendChild(st);
  const cv=w.querySelector('canvas'),P=new Map();let mv=0,last=null;
  const zoomAt=(f,cx,cy)=>{const B=TBIG,nz=clamp(B.z*f,B.zmin,B.zmin*12);B.x=cx-(cx-B.x)*nz/B.z;B.y=cy-(cy-B.y)*nz/B.z;B.z=nz;talBigDraw()};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);mv=0;last=null});
  cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId),B=TBIG;if(P.size===1){B.x+=e.clientX-p[0];B.y+=e.clientY-p[1];mv+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1])}
   else if(P.size===2){const q=[...P.values()],d0=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);P.set(e.pointerId,[e.clientX,e.clientY]);const r=[...P.values()],d1=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);mv+=99;if(d0>0)zoomAt(d1/d0,(r[0][0]+r[1][0])/2,(r[0][1]+r[1][1])/2);return}
   P.set(e.pointerId,[e.clientX,e.clientY]);talBigDraw()});
  const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(!P.size&&mv<8){const B=TBIG,gx=(e.clientX-B.x)/(B.z),gy=(e.clientY-B.y)/(B.z);if(gx>=0&&gy>=0&&gx<TALW&&gy<TALH){const p=W2(gx-S.tal.ox,gy-S.tal.oy);cam.x=p[0];cam.y=p[1];try{clampCam()}catch(er){}w.hidden=true}}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>P.delete(e.pointerId));
  cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY)},{passive:false});
  w.querySelector('.x').onclick=()=>{w.hidden=true};const zb=w.querySelectorAll('.tbz .btn');zb[0].onclick=()=>zoomAt(1.4,innerWidth/2,innerHeight/2);zb[1].onclick=()=>zoomAt(1/1.4,innerWidth/2,innerHeight/2)}
 w.hidden=false;const zmin=Math.min(innerWidth/TALW,innerHeight/TALH)*.96;
 // Start: ganzes Tal, leicht auf den eigenen Platz gezoomt
 const z=zmin*1.6,pc=o.p%TALC,pr=o.p/TALC|0,cx=(pc+.5)*TALP,cy=(pr+.5)*TALP;TBIG={z,zmin,x:innerWidth/2-cx*z,y:innerHeight/2-cy*z};
 w.querySelector('.tbh').textContent=TLx('Die Nordküste · ziehen, zoomen, antippen zum Hinspringen','The North Coast · drag, zoom, tap to jump there');talBigDraw()}
function talBigDraw(){const w=$('tbig');if(!w||w.hidden||!TBIG)return;const cv=w.querySelector('canvas'),dp=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;if(cv.width!==Math.round(W*dp)){cv.width=Math.round(W*dp);cv.height=Math.round(H*dp)}
 const c=cv.getContext('2d'),B=TBIG,o=S.tal;c.setTransform(dp,0,0,dp,0,0);c.fillStyle='#1d2a40';c.fillRect(0,0,W,H);c.imageSmoothingEnabled=true;let img=null;try{img=talPaint(B.z*dp>3.5?TALSHI:TALS)}catch(e){}
 if(img)c.drawImage(img,B.x,B.y,TALW*B.z,TALH*B.z);
 const T=(X,Y)=>[B.x+X*B.z,B.y+Y*B.z];
 // Platzgrenzen, eigener Platz gelb
 c.strokeStyle='rgba(43,34,56,.16)';c.lineWidth=1;c.setLineDash([3,6]);for(let i=1;i<TALC;i++){const a=T(i*TALP,0),b=T(i*TALP,TALH);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}{const a=T(0,TALP),b=T(TALW,TALP);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.setLineDash([]);
 {const pc=o.p%TALC,pr=o.p/TALC|0,a=T(pc*TALP,pr*TALP);c.strokeStyle='#ffcf4a';c.lineWidth=3;c.strokeRect(a[0],a[1],TALP*B.z,TALP*B.z)}
 // dein Dorf live
 c.save();c.translate(...T(o.ox,o.oy));talMapRoads(c,B.z,(X,Y)=>inMap(X,Y)?(TT[ix(X,Y)]?-1:1)*ROAD[ix(X,Y)]:0,GX0,GY0,GW,GH);c.restore();
 for(const b of S.b){const d=DB(b);if(!d)continue;const k=d.kind,p=T(b.x+o.ox,b.y+o.oy);talHouse(c,p[0],p[1],d.w*B.z,d.h*B.z,k==='house'||k==='work'||k==='meet'?k:'x',B.z)}
 // Bildausschnitt
 const cs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const q=w2t(cam.x+a*innerWidth/2/zoom,cam.y+b*innerHeight/2/zoom);return T(q[0]+o.ox,q[1]+o.oy)});c.beginPath();cs.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='rgba(255,255,255,.2)';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();
 // Namen: Plätze, Nachbarn, eigene Dörfer
 const t=talGet(),lab=(X,Y,s1,s2,col)=>{const p=T(X,Y);c.font='600 14px Fredoka,sans-serif';c.textAlign='center';const w1=Math.max(c.measureText(s1).width,s2?c.measureText(s2).width*.85:0)+16;c.fillStyle='rgba(255,253,245,.92)';c.strokeStyle='#2b2238';c.lineWidth=2;c.beginPath();c.roundRect?c.roundRect(p[0]-w1/2,p[1]-14,w1,s2?36:24,10):c.rect(p[0]-w1/2,p[1]-14,w1,s2?36:24);c.fill();c.stroke();c.fillStyle=col||'#2b2238';c.fillText(s1,p[0],p[1]+3);if(s2){c.font='500 12px Fredoka,sans-serif';c.fillStyle='#6a5f78';c.fillText(s2,p[0],p[1]+17)}};
 for(const n of(t.grp&&t.grp.nb)||[]){const pc=n.p%TALC,pr=n.p/TALC|0;lab((pc+.5)*TALP,(pr+.5)*TALP-14,n.name,`${n.owner} · ${n.pop} ${TLx('Einw.','pop.')}`)}
 for(const v of t.tv||[]){const pc=v.p%TALC,pr=v.p/TALC|0,vv=villages().find(q=>q.id===v.vid);if(vv)lab((pc+.5)*TALP,(pr+.5)*TALP-14,vv.name,TLx('dein Küstendorf','your coastal village'),'#8a5a00')}
 for(let p=0;p<TALPL.length;p++){const pc=p%TALC,pr=p/TALC|0;if(B.z>=B.zmin*1.3){const P0=T(pc*TALP+6,pr*TALP+6);c.font='600 12px Fredoka,sans-serif';c.textAlign='left';c.fillStyle='rgba(43,34,56,.75)';c.fillText(talName(p),P0[0],P0[1]+10)}}}
{const o=talMiniEl;talMiniEl=function(){const had=!!TMM,w=o();if(!had){const b=document.createElement('button');b.className='btn light';b.id='tmmBig';b.textContent='⤢';b.title=TLx('Große Karte','Big map');b.style.cssText='position:absolute;left:4px;top:4px;min-height:30px;width:34px;padding:0;font-size:18px;pointer-events:auto';w.style.position='fixed';w.appendChild(b);b.onclick=e=>{e.stopPropagation();talBigOpen()}}return w}}

// 6.47 Wanderschaft (Finn): Leute ziehen zwischen Heimatdorf und Küstendorf um. Partner und Kinder des Haushalts gehen mit.
// Unterwegs 2 Spielwochen, im Meta-Speicher m.wand=[{to,from,arr,ps:[Personen]}]. Nur wenn im Zieldorf genug freie Betten sind.
const WANDH=2*168;
function wandGroup(p){const g=[p];const q=p.partner&&S.p.find(z=>z.id===p.partner);if(q&&q.home===p.home)g.push(q);for(const k of S.p)if((k.kid||isTeen(k))&&k.home&&k.home===p.home&&(k.apt||0)===(p.apt||0)&&!g.includes(k))g.push(k);return g}
function wandFree(vid){const m=metaGet(),inc=(m.wand||[]).filter(w=>w.to===vid).reduce((s,w)=>s+w.ps.length,0);const s=vid===(S.vid||0)?S:vLoad(vid);if(!s||!s.b)return 0;
 let cap=0;for(const b of s.b){const d=BT[b.type];if(d&&d.kind==='house'&&!b.burn&&(b.done||0)<=now())cap+=d.cap||0}const housed=(s.p||[]).filter(p=>p.home).length;return Math.max(0,cap-housed-inc)}
function wandTargets(){const cur=S.vid||0,t=talGet(),ids=[0,...(t.tv||[]).map(o=>o.vid)];return ids.filter(id=>id!==cur&&villages().some(v=>v.id===id))}
function wandSend(p,to){const g=wandGroup(p);if(wandFree(to)<g.length)return false;const m=metaGet(),copies=g.map(q=>JSON.parse(JSON.stringify(q)));
 for(const q of g)removePerson(q,null);const from=S.vid||0;m.wand=[...(m.wand||[]),{to,from,arr:gNow()+WANDH,ps:copies}];metaSet(m);
 const dn=(villages().find(v=>v.id===to)||{}).name||'';news(TLx(`${g.map(q=>q.first).join(', ')} ${g.length>1?'gehen':'geht'} auf Wanderschaft nach ${dn}. In zwei Wochen ${g.length>1?'kommen sie':'kommt '+(p.sex==='f'?'sie':'er')} dort an.`,`${g.map(q=>q.first).join(', ')} set${g.length>1?'':'s'} off on a journey to ${dn}. ${g.length>1?'They':'They'} will arrive in two weeks.`));
 save();metaTouch();return true}
function wandArrive(){const m=metaGet();if(!m.wand||!m.wand.length)return;const cur=S.vid||0,g=gNow(),here=m.wand.filter(w=>w.to===cur&&g>=w.arr);if(!here.length)return;
 m.wand=m.wand.filter(w=>!here.includes(w));metaSet(m);
 for(const w of here){const ids=new Set(w.ps.map(p=>p.id)),map=new Map();for(const p of w.ps){let nid=p.id;if(S.p.some(q=>q.id===nid)){nid=S.nid++}map.set(p.id,nid)}
  for(const p of w.ps){p.id=map.get(p.id);p.job=null;p.home=null;p.apt=0;if(p.partner!=null)p.partner=ids.has(p.partner)?map.get(p.partner):null;p.friends=(p.friends||[]).filter(id=>ids.has(id)).map(id=>map.get(id));p.rel=null;p.arr=1;S.p.push(p);if(S.nid<=p.id)S.nid=p.id+1}
  const houses=S.b.filter(b=>DB(b).kind==='house'&&built(b)),room=h=>DB(h).cap-dwellers(h).length;const ad=w.ps.filter(p=>!p.kid&&!isTeen(p)),need=w.ps.length;
  const h=houses.find(x=>room(x)>=need)||houses.find(x=>room(x)>0);for(const p of w.ps){const hh=(h&&room(h)>0)?h:houses.find(x=>room(x)>0);if(hh){p.home=hh.id;p.apt=0}}
  try{ensureBeds()}catch(e){}const fn=(villages().find(v=>v.id===w.from)||{}).name||'';news(TLx(`${w.ps.map(p=>p.first).join(', ')} ${w.ps.length>1?'sind':'ist'} von der Wanderschaft aus ${fn} angekommen und ${w.ps.length>1?'wohnen':'wohnt'} jetzt hier.`,`${w.ps.map(p=>p.first).join(', ')} arrived from ${fn} after the journey and now live${w.ps.length>1?'':'s'} here.`));
  try{toast(TLx(`Willkommen: ${w.ps.map(p=>p.first).join(', ')} aus ${fn}!`,`Welcome: ${w.ps.map(p=>p.first).join(', ')} from ${fn}!`))}catch(e){}}
 save();metaTouch()}
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&!window.TUT&&!window.VISIT)wandArrive()}catch(e){}},3000);
{const o=renderCard;renderCard=function(){o.apply(this,arguments);try{const p=S.p.find(q=>q.id===cardP);if(!p||p.kid||isTeen(p)||window.TUT||window.VISIT)return;const ts=wandTargets();if(!ts.length)return;const g=wandGroup(p);
 let h=`<h3>${TLx('Wanderschaft in dein anderes Dorf','Journey to your other village')}</h3><p class="lt">${TLx(`Zwei Wochen unterwegs, dann wohnt ${g.length>1?'die Familie':esc(p.first)} im anderen Dorf.`,`Two weeks on the road, then ${g.length>1?'the family lives':esc(p.first)+' lives'} in the other village.`)}${g.length>1?' '+TLx('Mit dabei: ','Going along: ')+esc(g.slice(1).map(q=>q.first).join(', '))+'.':''}</p><div class="row" style="flex-wrap:wrap">`;
 for(const id of ts){const v=villages().find(x=>x.id===id),fr=wandFree(id),ok=fr>=g.length;h+=`<button class="btn light" data-wand="${p.id},${id}"${ok?'':' disabled'}>${TLx('Nach','To')} ${esc(v.name)}${ok?'':` · ${TLx('kein Platz','no room')} (${fr})`}</button>`}
 h+='</div>';$('pcB').insertAdjacentHTML('beforeend',h)}catch(e){fwErr&&fwErr(e,'wand')}}}
$('pcB').addEventListener('click',e=>{const b=e.target.closest('[data-wand]');if(!b)return;const[pid,to]=b.dataset.wand.split(',').map(Number),p=S.p.find(q=>q.id===pid);if(!p)return;const g=wandGroup(p),v=villages().find(x=>x.id===to);
 cfAsk(TLx(`${esc(g.map(q=>q.first).join(', '))} auf Wanderschaft nach <b>${esc(v.name)}</b> schicken? ${g.length>1?'Sie sind':'Er oder sie ist'} zwei Wochen unterwegs und wohnt danach dort.`,`Send ${esc(g.map(q=>q.first).join(', '))} on a journey to <b>${esc(v.name)}</b>? Two weeks on the road, then they live there.`),()=>{if(wandSend(p,to)){closeCard();toast(TLx('Gute Reise!','Safe travels!'))}else toast(TLx('Dort ist gerade kein Platz.','There is no room there right now.'))})});

// ===== 6.48 Platz-Spezialitäten, Saatgut und Jungtiere (Finn): neue Rohstoffe mit eigenen Gebäuden im Küstendorf =====
// Jede Spezialität gibt es nur auf ihrem Platz. Innen leihen sich die Gebäude die Einrichtung eines ähnlichen Betriebs (TALINT, room.js).
const TALSPEZ={see:['seeeis','eiskeller'],fall:['forelle','forellenteich'],birke:['birkensaft','birkenzapferei'],fjord:['stockfisch','stockfischgestell'],eiche:['eichenholz','eichenhauer'],aue:['flachs','flachsroeste'],weiher:['reet','reetschneider'],bucht:['salz','salzsiederei']};
Object.assign(RES,{seeeis:{n:'Seeeis',src:'eiskeller',v:2.2,c:'#8fc3e0',tal:1},forelle:{n:'Bergforelle',src:'forellenteich',v:2.4,c:'#c98a6a',tal:1},birkensaft:{n:'Birkensaft',src:'birkenzapferei',v:2.2,c:'#d8cf9a',tal:1},stockfisch:{n:'Stockfisch',src:'stockfischgestell',v:2.6,c:'#b9a27a',tal:1},
 eichenholz:{n:'Eichenholz',src:'eichenhauer',v:2.4,c:'#8a5a36',tal:1},flachs:{n:'Flachs',src:'flachsroeste',v:2.2,c:'#c9b06a',tal:1},reet:{n:'Reet',src:'reetschneider',v:2,c:'#b8a35a',tal:1},salz:{n:'Meersalz',src:'salzsiederei',v:2.6,c:'#dfe3e8',tal:1},
 saat:{n:'Saatgut',src:'saatspeicher',v:1.8,c:'#9aa85a',tal:1},jungtier:{n:'Jungtiere',src:'aufzucht',v:2.8,c:'#d9a07a',tal:1}});
for(const k of['seeeis','forelle','birkensaft','stockfisch','eichenholz','flachs','reet','salz','saat','jungtier'])if(!RESK.includes(k))RESK.push(k);
const TJOB=(m,f)=>[m,f];
Object.assign(BT,{
 eiskeller:{n:'Eiskeller',kind:'work',w:2,h:2,job:TJOB('Eisschneider','Eisschneiderin'),slots:2,min:1,rate:2.3,cost:120,u:0,tal:1,spez:'see',d:'Sägt klares Eis aus dem Bergsee und lagert es im kühlen Erdkeller. Seeeis gibt es nur am Bergsee.'},
 forellenteich:{n:'Forellenzucht',kind:'work',w:3,h:2,job:TJOB('Fischzüchter','Fischzüchterin'),slots:2,min:1,rate:2.4,cost:120,u:0,tal:1,spez:'fall',d:'Teiche unter dem Wasserfall, in denen Bergforellen im kalten Wasser wachsen. Gibt es nur am Wasserfall.'},
 birkenzapferei:{n:'Birkenzapferei',kind:'work',w:2,h:2,job:TJOB('Zapfer','Zapferin'),slots:2,min:1,rate:2.2,cost:110,u:0,tal:1,spez:'birke',d:'Zapft süßen Birkensaft aus den Birken des Hains und kocht ihn ein. Gibt es nur im Birkenhain.'},
 stockfischgestell:{n:'Stockfischtrocknerei',kind:'work',w:3,h:2,job:TJOB('Fischer','Fischerin'),slots:2,min:1,rate:2.5,cost:130,u:0,tal:1,spez:'fjord',d:'Auf hohen Holzgestellen trocknet Fjordfisch im kalten Wind zu Stockfisch. Gibt es nur am Fjord.'},
 eichenhauer:{n:'Eichenhauerei',kind:'work',w:3,h:2,job:TJOB('Eichenhauer','Eichenhauerin'),slots:2,min:1,rate:2.4,cost:120,u:0,need:'forest',out:'chop',tal:1,spez:'eiche',d:'Schlägt hartes Eichenholz im Urwald, langsam und mit Bedacht. Gibt es nur im Eichenurwald.'},
 flachsroeste:{n:'Flachsröste',kind:'work',w:3,h:2,job:TJOB('Flachsbauer','Flachsbäuerin'),slots:2,min:1,rate:2.2,cost:110,u:0,tal:1,spez:'aue',d:'Baut Flachs auf den Auwiesen an und röstet ihn am Altarm. Gibt es nur in der Flussaue.'},
 reetschneider:{n:'Reetschneiderei',kind:'work',w:2,h:2,job:TJOB('Reetschneider','Reetschneiderin'),slots:2,min:1,rate:2.1,cost:100,u:0,tal:1,spez:'weiher',d:'Schneidet Reet an den zugefrorenen Weihern und bindet es zu Bündeln für Dächer. Gibt es nur im Weiherland.'},
 salzsiederei:{n:'Salzsiederei',kind:'work',w:3,h:2,job:TJOB('Salzsieder','Salzsiederin'),slots:2,min:1,rate:2.5,cost:130,u:0,tal:1,spez:'bucht',d:'Kocht Meerwasser in großen Pfannen ein, bis Salz übrig bleibt. Gibt es nur an der Hafenbucht.'},
 saatspeicher:{n:'Saatspeicher',kind:'work',w:2,h:2,job:TJOB('Saatmeister','Saatmeisterin'),slots:1,min:1,rate:1.9,cost:90,u:0,tal:1,d:'Trocknet, sortiert und lagert Saatgut für die Felder. Begehrt bei allen, die Äcker anlegen.'},
 aufzucht:{n:'Aufzuchtstall',kind:'work',w:3,h:2,job:TJOB('Züchter','Züchterin'),slots:2,min:1,rate:2.2,cost:120,u:0,tal:1,d:'Zieht Kälber, Lämmer und Fohlen groß. Jungtiere sind wertvoll für jedes Dorf mit Hof oder Koppel.'}});
const TALINT={wegstation:'gasthaus',holzlager:'holzf',tauschstand:'kraemer',eiskeller:'fischer',forellenteich:'fischer',birkenzapferei:'imker',stockfischgestell:'raeucherei',eichenhauer:'saege',flachsroeste:'weberei',reetschneider:'schreiner',salzsiederei:'brauerei',saatspeicher:'muehle',aufzucht:'hof'};
for(const[k,a]of Object.entries(TALINT)){if(typeof WST!=='undefined'&&WST[a]&&!WST[k])WST[k]=WST[a];if(typeof CUST!=='undefined'&&CUST[a]&&!CUST[k])CUST[k]=CUST[a]}
TALSTUFEN[0][1].push('eiskeller','forellenteich','birkenzapferei','stockfischgestell','eichenhauer','flachsroeste','reetschneider','salzsiederei');TALSTUFEN[1][1].push('saatspeicher','aufzucht');
{const o=talBauList;talBauList=function(){const k=S.tal&&TALPL[S.tal.p]?TALPL[S.tal.p].k:null;return o().filter(t=>!BT[t].spez||BT[t].spez===k)}}
// Aussehen: gemeinsamer Bauplan, je Gebäude eigene Farben und ein typisches Stück vor der Tür
function tspec(dl,o,post){const w=o.w||[-.62,-.55,.62,.55];return{f:w,h:o.h||22,wl:o.wl,wr:o.wr,pat:o.pat||'plank',pl:3,rh:o.rh||26,rc:o.rc,sh:o.sh||o.rc,cur:'#f2dca0',
 wl2:dl?[[w[0]+.15,w[0]+.4,8,16,1],[w[2]-.4,w[2]-.15,8,16,1]]:[[-.4,-.14,8,16,1]],dl:dl?[-.12,.12,18,'#4a3020']:null,wr2:dl?[[-.14,.12,8,16]]:[[w[1]+.15,w[1]+.4,8,16]],dr:dl?null:[-.12,.12,18,'#4a3020'],ch:o.ch,post}}
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){const dl=face!=='R',SN=SNO(),W3=[-1.25,-.62,1.25,.62];
 const stick=(P,x,y,h,col)=>{const a=P(x,y,0),b=P(x,y,h);ln(c,a,b,OUT,LW*2.2);ln(c,a,b,col||'#6a4a30',LW)};
 switch(type){
 case'saatspeicher':return tspec(dl,{wl:'#c99a66',wr:'#a87a4e',rc:'#6a5a3a',rh:28,h:24},(QL,QR,c,P)=>{for(const[x,y]of[[.78,-.3],[.78,.1],[.92,.42]]){const q=P(x,y,0);el(c,q[0],q[1]-6,6,7,'#d8c08a',false);c.strokeStyle=OUT;c.lineWidth=LW*.8;c.beginPath();c.ellipse(q[0],q[1]-6,6,7,0,0,6.283);c.stroke();ln(c,[q[0]-3,q[1]-12],[q[0]+3,q[1]-12],'#8a6a4a',LW)}});
 case'aufzucht':return tspec(dl,{w:[-1.25,-.62,.2,.62],wl:'#b8433a',wr:'#963630',rc:'#5a4030',ch:null},(QL,QR,c,P)=>{for(const[x,y]of[[.4,-.55],[1.2,-.55],[1.2,.55],[.4,.55]])stick(P,x,y,9);for(const z of[4,8]){for(const[a,b]of[[[.4,-.55],[1.2,-.55]],[[1.2,-.55],[1.2,.55]],[[1.2,.55],[.4,.55]]])ln(c,P(a[0],a[1],z),P(b[0],b[1],z),'#6a4a30',LW)}const q=P(.8,0,0);el(c,q[0],q[1]-5,6,4,'#e8d8c0',false);el(c,q[0]+5,q[1]-8,2.6,2.4,'#e8d8c0',false)});
 }return o.apply(this,arguments)}}

// 6.49 Zur Küste leichter finden (Finn): eigener Abschnitt „Die Nordküste“ ganz oben im Menü und im Heimatdorf ein Knopf „Zur Küste“ unten links.
function talMenuHtml(){const t=talGet(),cur=S.vid||0,vs=villages(),nm=id=>(vs.find(v=>v.id===id)||{}).name||'';let b='';
 if(S.tal)b+=`<button class="btn" data-trvgo="0">⌂ ${TLx('Nach Hause','Home')}: ${esc(nm(0))}</button>`;
 for(const o of t.tv||[])if(o.vid!==cur&&nm(o.vid))b+=`<button class="btn" data-trvgo="${o.vid}">⚓ ${TLx('Zur Küste','To the coast')}: ${esc(nm(o.vid))}</button>`;
 b+=`<button class="btn ${b?'light':''}" data-talopen>${TLx('Gemeinsame Karte','Shared map')}</button>`;
 const hint=(t.tv||[]).length?'':talOK()?TLx('Such dir auf der gemeinsamen Karte einen Platz aus und gründe dort ein Küstendorf.','Pick a plot on the shared map and found a coastal village there.'):TLx(`Die Nordküste öffnet sich ab ${TALMIN} Einwohnern.`,`The North Coast opens up from ${TALMIN} inhabitants.`);
 return`<h3>${TLx('Die Nordküste','The North Coast')}</h3><div class="row" style="flex-wrap:wrap">${b}</div>${hint?`<p style="margin-top:4px">${hint}</p>`:''}`}
{const o=intro;intro=function(){const r=o.apply(this,arguments);try{if(!window.VISIT&&(!window.TUT||window.TUTK)){const c=$('mC'),f=c&&c.querySelector('.row');if(f&&!c.querySelector('.talmenu')){const d=document.createElement('div');d.className='talmenu';d.innerHTML=talMenuHtml();f.after(d)}}}catch(e){}return r}}
let TVGO=null;
// 6.76 (Finn): „Zur Küste“ geht ohne Rückfrage dorthin, wo man zuletzt war (sonst ins Online-Dorf). Die zuletzt gezeigte Karte merkt sich meta.tal.cur.
function talToCoast(){const m=metaGet(),t=m.tal||{},id=[m.talLV,t.ov&&t.ov.vid,...(talGet().tv||[]).map(o=>o.vid)].find(q=>q&&villages().some(v=>v.id===q));if(id)goVillage(id)}
function talMarkLast(){if(!S||!S.tal||window.VISIT||window.TUT)return;const m=metaGet(),v=S.vid||0;if(m.talLV!==v){m.talLV=v;metaSet(m)}}
{const o=updHud;updHud=function(){o.apply(this,arguments);try{talMarkLast()}catch(e){}}}
function talGoBtn(){const t=talGet(),tv=(t.tv||[]).filter(o=>villages().some(v=>v.id===o.vid)),show=!S.tal&&tv.length&&!window.TUT&&!window.VISIT&&!(typeof panel!=='undefined'&&panel);
 if(!show){if(TVGO)TVGO.hidden=true;return}
 if(!TVGO){TVGO=document.createElement('button');TVGO.id='tvGo';TVGO.className='btn pan';document.body.appendChild(TVGO);const st=document.createElement('style');
  st.textContent=`#tvGo{position:fixed;left:calc(var(--sl) + 92px);bottom:calc(var(--sb) + 8px);z-index:6;background:#3f8f6a;color:#fff;font-weight:600;box-shadow:0 3px 0 #2b2238}#tvGo[hidden]{display:none}@media (orientation:portrait){#tvGo{left:8px;bottom:calc(var(--sb) + 96px)}}`;document.head.appendChild(st);
  TVGO.onclick=e=>{e.stopPropagation();talToCoast()}}
 TVGO.hidden=false;const lbl='⚓ '+TLx('Zur Küste','To the coast');if(TVGO.textContent!==lbl)TVGO.textContent=lbl}
{const o=updHud;updHud=function(){o.apply(this,arguments);try{talGoBtn()}catch(e){}}}

// ---------- 6.50 (Finn) ----------
// Innenleben: eigene Räume statt geliehener (room.js). Die Arbeitsplätze bleiben aus TALINT kopiert, nur das Zeichnen nimmt den eigenen Fall.
const TALWALL={saatspeicher:'hof',aufzucht:'hof',forellenteich:'fischer',eiskeller:'fischer',birkenzapferei:'imker',reetschneider:'schreiner',talherberge:'gasthaus'};
for(const k of['saatspeicher','aufzucht','forellenteich','eiskeller','birkenzapferei','reetschneider'])delete TALINT[k];
Object.assign(WST,{saatspeicher:[[4.3,3.7,'work'],[1.7,2.7,'work']],aufzucht:[[2.0,1.15,'fork'],[4.3,2.0,'work']],forellenteich:[[2.8,2.1,'work'],[3.05,3.45,'work']],eiskeller:[[3.3,2.3,'work'],[1.7,3.4,'work']],birkenzapferei:[[2.5,2.9,'work'],[4.1,2.9,'work']],reetschneider:[[4.3,3.8,'work'],[2.9,1.7,'work']],talherberge:[[1.1,3.6,'work'],[3.9,2.5,'work'],[2.9,3.9,'chat']]});
// Die Wegstation hat den Gastraum der Gasthäuser, also auch dessen Größe (vorher standen Tische außerhalb des Raums)
HALLS.add('wegstation');
// Hotel an der Küste: Fährherberge. Reisende auf der Landstraße übernachten hier; je näher an der Landstraße und je mehr Nachbarn, desto voller.
BT.talherberge={n:'Fährherberge',kind:'work',w:3,h:2,job:['Herbergswirt','Herbergswirtin'],slots:3,min:1,rate:3.2,cost:150,u:0,tal:1,d:'Gasthof mit vier Gästezimmern an der Landstraße. Reisende übernachten hier und zahlen gut. Du kannst mehrere bauen.'};
TALSTUFEN[1][1].push('talherberge');
{const o=prodInfo;prodInfo=function(b){const r=o.apply(this,arguments);if(!r||!r.m||!b||b.type!=='talherberge')return r;
 if(talNearRoad(b)){r.m*=1.3;r.f.push(TLx('an der Landstraße: +30 %','on the country road: +30 %'))}else{r.m*=.4;r.f.push(TLx('abseits der Landstraße: nur 40 %','away from the country road: only 40 %'))}
 const n=talNbN();if(n){r.m*=1+n*.05;r.f.push(TLx(`${n} Nachbardörfer: +${n*5} %`,`${n} neighbouring villages: +${n*5} %`))}return r}}
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){if(type!=='talherberge')return o.apply(this,arguments);const s=o.call(this,c,'wegstation',v,face,t,lit,L);if(!s)return s;
 const up=a=>a.map(w=>[w[0],w[1],w[2]+15,w[3]+15,1]);return Object.assign({},s,{h:42,wl:'#d8c6a6',wr:'#b6a282',pat:'plank',rc:'#3e5a7a',sh:'#2e4560',wl2:[...s.wl2,...up(s.wl2)],wr2:[...(s.wr2||[]),...up(s.wr2||[])]})}}
// Zwei Währungen (Finn): Im Küstendorf gilt eine eigene Kasse, die Küstentaler. Das Küstendorf verdient sie selbst, sie gehen nie ins Heimatdorf.
// Jedes neue Gebäude kostet zusätzlich Geld aus dem Heimatdorf (an der Kate daheim geankert). Alles andere (Wege, Einrichtung, Roden) nur Küstentaler.
const TALSTART=250;
talBankIn=function(){};talBankOut=function(){};
function talHomePts(){const h=vLoad(0);return h?+h.pts||0:0}
function talKPsync(){if(S&&S.tal){const h=vLoad(0);if(h&&h.kateP)S.talKP=h.kateP;if(h)S.talHP=h.homeP!=null?h.homeP:(h.p||[]).length}}
// 6.77 (Finn): Der Heimat-Anteil richtet sich nur nach dem Heimatdorf (nicht mehr Küstenpreis × Kate-Faktor, das ergab z. B. 18.000 statt 1.500).
// Er ist TALHS (30 %) dessen, was ein Gebäude mit demselben Grundpreis daheim beim jetzigen Stand kostet: Häuser wie eine Kate daheim, alles andere wie ein Gewerbe daheim (ohne Aufschlag für Mehrfache).
const TALHS=.3;
function talHomeEq(t){const d=BT[t];if(!d)return 0;if(d.kind==='house'&&S.talKP)return S.talKP*d.cost/BT.kate.cost;const hp=S.talHP||0;return d.cost*(1+hp/12)*EF0(hp)}
function talHomeCost(t){return Math.max(1,Math.round(talHomeEq(t)*TALHS))}
function talHomePay(n){const h=vLoad(0);if(!h||(+h.pts||0)<n)return false;h.pts=Math.round(((+h.pts||0)-n)*10)/10;vStore(h);THP=null;return true}
