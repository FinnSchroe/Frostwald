function talMig(){talKPsync();if(S&&S.tal&&!S.tal2){S.pts=TALSTART;S.tal2=1;delete S.talB}}
// costOf im Küstendorf: Küstentaler = normaler Preis; der Heimat-Anteil kommt über talHomeCost dazu
{const o=reqMsg;reqMsg=function(t){const m=o(t);if(m||!(S&&S.tal))return m;const n=talHomeCost(t),h=talHomePts();return h<n?TLx(`daheim fehlen noch ${Math.ceil(n-h)} Punkte`,`your home village still needs ${Math.ceil(n-h)} points`):''}}
function talPriceTxt(k,c){return TLx(`${Math.round(c)} Küstentaler + ${talHomeCost(k)} Punkte daheim`,`${Math.round(c)} coast thalers + ${talHomeCost(k)} home points`)}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{talMig()}catch(e){}return r}}
{const o=talFound;talFound=function(i){const n=o(i);if(n&&S.tal){talKPsync();S.pts=TALSTART;S.tal2=1;delete S.talB;try{save();updHud()}catch(e){}}return n}}
try{talMig()}catch(e){}
// HUD: Küstentaler in Silber, daneben die Kasse des Heimatdorfs
let THP=null,THT=0;
function talHudCoins(){const c=$('hPts'),chip=c&&c.closest('.chip');if(!chip)return;chip.classList.toggle('talm',!!S.tal);chip.title=S.tal?TLx('Küstentaler (Kasse dieses Küstendorfs)','Coast thalers (this coastal village’s treasury)'):TLx('Punkte','Points');
 let h=$('hHome');if(!S.tal){if(h)h.hidden=true;return}
 if(!h){h=document.createElement('div');h.id='hHome';h.className='chip pan';h.title=TLx('Punkte im Heimatdorf','Points in your home village');h.innerHTML='<svg viewBox="0 0 24 24"><circle cx="11.5" cy="12.5" r="9" fill="#ffcf4a" stroke="#2b2238" stroke-width="2"/><path d="M7 13l4.5-4 4.5 4v4H7z" fill="#d9473e" stroke="#2b2238" stroke-width="1.4" stroke-linejoin="round"/></svg><span></span>';chip.after(h);
  const st=document.createElement('style');st.textContent='.chip.talm svg{filter:grayscale(1) brightness(1.12) contrast(1.1)}';document.head.appendChild(st)}
 h.hidden=false;const nw=performance.now();if(THP==null||nw-THT>2000){THP=talHomePts();THT=nw}h.querySelector('span').textContent=fmtP(THP)}
{const o=updHud;updHud=function(){o.apply(this,arguments);try{talHudCoins()}catch(e){}}}

// Spezialitäten heimschicken (Finn): gedeckelt pro Woche, und zwar über ALLE Küstendörfer zusammen
const TALSENDW=30;
const talSendable=()=>RESK.filter(k=>RES[k].tal);
function talSendLeft(){const m=metaGet(),w=Math.floor(gNow()/168),q=m.tsend;return Math.max(0,TALSENDW-(q&&q.w===w?q.n:0))}
function talSend(k,n){if(!S.tal||!RES[k]||!RES[k].tal)return 0;n=Math.min(n|0,talSendLeft(),Math.floor(S.res[k]||0));if(n<1)return 0;const h=vLoad(0);if(!h)return 0;
 h.res=h.res||{};h.res[k]=(h.res[k]||0)+n;vStore(h);S.res[k]-=n;const m=metaGet(),w=Math.floor(gNow()/168);m.tsend={w,n:(m.tsend&&m.tsend.w===w?m.tsend.n:0)+n};metaSet(m);save();metaTouch();return n}
function talSendModal(){const left=talSendLeft(),ks=talSendable().filter(k=>(S.res[k]||0)>=1);let h=`<h1>${TLx('Waren heimschicken','Send goods home')}</h1><p>${TLx(`Diese Woche gehen noch <b>${left} von ${TALSENDW}</b> Stück auf den Weg. Das gilt für alle deine Küstendörfer zusammen. Geld bleibt an der Küste.`,`This week <b>${left} of ${TALSENDW}</b> items can still go. This counts for all your coastal villages together. Money stays on the coast.`)}</p>`;
 if(!ks.length)h+=`<p>${TLx('Im Lager liegt noch nichts, was ins Heimatdorf gehen könnte: Spezialitäten, Saatgut und Jungtiere.','Nothing in store can go home yet: specialities, seed and young animals.')}</p>`;
 for(const k of ks){const a=Math.floor(S.res[k]),m5=Math.min(5,a,left),mx=Math.min(a,left);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>${esc(RES[k].n)}</b><span>${a} ${TLx('im Lager','in store')}</span></div><button class="btn light" data-tsend="${k},5"${m5<1?' disabled':''}>${m5>0?m5:5}</button><button class="btn" data-tsend="${k},${mx}"${mx<1?' disabled':''}>${TLx('Alle','All')} (${mx})</button></div>`}
 h+=`<div class="row"><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`;modal(h)}
$('mC').addEventListener('click',e=>{const b=e.target.closest('[data-tsend]');if(b){const[k,n]=b.dataset.tsend.split(',');const got=talSend(k,+n);if(got)toast(TLx(`${got} ${RES[k].n} sind unterwegs ins Heimatdorf.`,`${got} ${RES[k].n} are on their way home.`));talSendModal();return}if(e.target.closest('[data-tsendo]')){talSendModal()}});
// 6.64 (Finn): kein Heimschicken mehr, stattdessen Verkauf (siehe unten)

// ---------- 6.56 Besonderheiten der acht Plätze (Finn) ----------
// Jeder Platz: Spezialität (schon da), ein Wahrzeichen, ein kleiner Vorteil im Küstendorf auf diesem Platz.
const TALB8={see:['Besonderheit: Bootshaus am See. Der Eiskeller liefert 25 % mehr.','Special: a boathouse on the lake. The ice cellar yields 25 % more.'],
 fall:['Besonderheit: Regenbogen und Wasserrad am Wasserfall. Das Holzlager arbeitet 25 % schneller.','Special: a rainbow and a water wheel at the waterfall. The timber store works 25 % faster.'],
 birke:['Besonderheit: alter Steinbruch. Gebäude brauchen hier 30 % weniger Stein.','Special: an old quarry. Buildings need 30 % less stone here.'],
 fjord:['Besonderheit: Nordlicht fast jede Nacht. Die Leute sind etwas zufriedener.','Special: northern lights almost every night. People are a little happier.'],
 eiche:['Besonderheit: die älteste Eiche der Küste. Die Eichenhauerei liefert 25 % mehr.','Special: the oldest oak on the coast. The oak cutter yields 25 % more.'],
 aue:['Besonderheit: der fruchtbarste Boden. Saatspeicher und Aufzuchtstall liefern 30 % mehr.','Special: the most fertile soil. The seed store and the rearing barn yield 30 % more.'],
 weiher:['Besonderheit: Eislaufen auf den Weihern. Im Winter sind die Leute zufriedener.','Special: skating on the ponds. In winter people are happier.'],
 bucht:['Besonderheit: Leuchtturm und Robbenbank. Die Fährherberge hat 25 % mehr Gäste.','Special: a lighthouse and a seal bank. The ferry inn gets 25 % more guests.']};
for(const P of TALPL)if(TALB8[P.k])P.b=TALB8[P.k];
const talK=()=>S&&S.tal&&TALPL[S.tal.p]?TALPL[S.tal.p].k:null;
{const o=prodInfo;prodInfo=function(b){const r=o.apply(this,arguments);if(!r||!r.m||!b)return r;const k=talK();if(!k)return r;
 const B=(f,de,en)=>{r.m*=f;r.f.push(TLx(de,en))};
 if(k==='see'&&b.type==='eiskeller')B(1.25,'Bootshaus am See: +25 %','Boathouse on the lake: +25 %');
 if(k==='fall'&&b.type==='holzlager')B(1.25,'Wasserrad am Wasserfall: +25 %','Water wheel at the waterfall: +25 %');
 if(k==='eiche'&&b.type==='eichenhauer')B(1.25,'älteste Eiche: +25 %','oldest oak: +25 %');
 if(k==='aue'&&(b.type==='saatspeicher'||b.type==='aufzucht'))B(1.3,'fruchtbarer Boden: +30 %','fertile soil: +30 %');
 if(k==='bucht'&&b.type==='talherberge')B(1.25,'Leuchtturm und Robben: +25 %','lighthouse and seals: +25 %');return r}}
{const o=resCost;resCost=function(t){const r=o(t);if(r&&r.stein&&talK()==='birke')r.stein=Math.max(1,Math.ceil(r.stein*.7));return r}}
{const o=satDelta;satDelta=function(p){let d=o.apply(this,arguments);const k=talK();if(!k)return d;
 if(k==='fjord')d+=.12;if(k==='weiher'&&SEA===0)d+=.2;return d}}
// Wahrzeichen: als Nachbarland sichtbar (nicht im eigenen Dorfgebiet), auf der Karte als Häuschen
const TLAND=[{p:0,type:'bootsverleih',x:41,y:27},{p:2,type:'steinbruch',x:2*TALP+70,y:24},{p:7,type:'leuchtturm',x:3*TALP+80,y:TALP+70}];
// kleine Häfen: an jedem Steg ein Hafenhaus (Festland und Insel)
for(let c=0;c<TALC;c++){const hx=talHX(c);TLAND.push({type:'fischer',x:hx+3,y:talCoastY(hx)-3},{type:'fischer',x:hx+3,y:TISLE_Y+12})}
{const o=talWorld;talWorld=function(ex){const W=o(ex);if(W.__lm)return W;W.__lm=1;const G=talGrid();
 for(const L of TLAND){const d=BT[L.type];if(!d)continue;let best=null,bd=1e9;for(let yy=L.y-12;yy<=L.y+12;yy++)for(let xx=L.x-12;xx<=L.x+12;xx++){let ok=true,sea=false;for(let j=0;j<d.h&&ok;j++)for(let i=0;i<d.w;i++){const X=xx+i,Y=yy+j;if(X<1||Y<1||X>=TALW-1||Y>=TALH-1){ok=false;break}const q=X+Y*TALW;if(G.T[q]===1||G.T[q]===4||G.E[q]>1||W.RD[q]){ok=false;break}}
   if(!ok)continue;if(L.type==='leuchtturm'){for(const[a,b]of NB)if(G.T[xx+a+(yy+b)*TALW]===4)sea=true;if(!sea)continue}const dd=Math.hypot(xx-L.x,yy-L.y);if(dd<bd){bd=dd;best=[xx,yy]}}if(!best)continue;const[x,y]=best;
  W.BL.push({x,y,w:d.w,h:d.h,k:'x',type:L.type,rot:0,v:0});for(let j=-1;j<=d.h;j++)for(let i=-1;i<=d.w;i++){const q=x+i+(y+j)*TALW;if(q>=0&&q<W.R.length){W.R[q]=0;if(j>=0&&i>=0&&j<d.h&&i<d.w){W.E[q]=0;W.B[q]=1}}}}
 // älteste Eiche: Bäume rundherum frei, wird extra gezeichnet
 {const X=48,Y=TALP+64;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const q=X+i+(Y+j)*TALW;if(q>=0&&q<W.R.length)W.R[q]=0}}
 return W}}
const TOAK=[48,TALP+64],TFALL=[106,10];
{const o=TALOB;TALOB=function(ob,vis,det,SN,t){o(ob,vis,det,SN,t);try{const o2=S.tal,inOwn=(x,y)=>x>=GX0&&y>=GY0&&x<GX0+GW&&y<GY0+GH;
 {const x=TOAK[0]-o2.ox,y=TOAK[1]-o2.oy;if(!inOwn(x,y)&&vis(x,y,200)){const c=W2(x+.5,y+.5);ob.push([x+y,()=>drawOak(ctx,c[0],c[1],2.3,.5,det)])}}
 {const x=TFALL[0]-o2.ox,y=TFALL[1]-o2.oy;if(vis(x,y,260)){const c=W2(x+.5,y+.5),a=.35+.15*Math.sin(t*.4);ob.push([x+y+40,()=>{ctx.save();ctx.globalAlpha=a;ctx.lineWidth=5;['#e0483e','#f0a030','#f6e05a','#5cb85c','#4a90d9','#7a5ad0'].forEach((col,i)=>{ctx.strokeStyle=col;ctx.beginPath();ctx.arc(c[0],c[1]+30,110-i*5,Math.PI*1.08,Math.PI*1.92);ctx.stroke()});ctx.restore()}])}}}catch(e){}}}

// 6.56 (Finn): „Zur Küste“ / „Nach Hause“ oben in der Leiste direkt neben dem Dorfschild, im Stil der Leiste (ersetzt die Knöpfe unten links)
function talTopBtn(){const h=$('hud'),v=$('hVil');let b=$('hTrv');const t=talGet(),tv=(t.tv||[]).filter(o=>villages().some(x=>x.id===o.vid));
 const show=v&&!v.hidden&&(!window.TUT||window.TUTK)&&!window.VISIT&&(S.tal||tv.length);if(!show){if(b)b.hidden=true;return}
 if(!b){b=document.createElement('div');b.id='hTrv';b.className='chip pan vil';b.style.cursor='pointer';b.onclick=e=>{e.stopPropagation();if(S.tal){goVillage(0);return}talToCoast()}}
 if(b.previousElementSibling!==v)v.after(b);b.hidden=false;const k=(S.tal?'h':'t')+LANG;if(b.dataset.k!==k){b.dataset.k=k;
  b.innerHTML=S.tal?`<svg viewBox="0 0 24 24"><path d="M4 11l8-6 8 6v9H4z" fill="#d9473e" stroke="#2b2238" stroke-width="1.8" stroke-linejoin="round"/><rect x="10" y="14" width="4" height="6" fill="#ffe7a8" stroke="#2b2238" stroke-width="1.4"/></svg><span>${TLx('Nach Hause','Home')}</span>`
  :`<svg viewBox="0 0 24 24"><path d="M2 19l6-10 4 6 3-4 7 8z" fill="#8790a1" stroke="#2b2238" stroke-width="1.8" stroke-linejoin="round"/><path d="M2 21h20" stroke="#5a8cbd" stroke-width="2.4"/></svg><span>${TLx('Zur Küste','To the coast')}</span>`}
 if(TVGO)TVGO.hidden=true;const hb=$('tmmH');if(hb)hb.hidden=true}
{const o=updHud;updHud=function(){o.apply(this,arguments);try{talTopBtn()}catch(e){}}}
{const o=talGoBtn;talGoBtn=function(){o();if($('hTrv')&&!$('hTrv').hidden&&TVGO)TVGO.hidden=true}}
{const o=talMiniDraw;talMiniDraw=function(f){o(f);const hb=$('tmmH');if(hb&&$('hTrv')&&!$('hTrv').hidden)hb.hidden=true}}
// 6.56 Fehler behoben: Dorfschild und Reiseknopf waren erst nach der ersten Reise antippbar (Stil kam erst mit der Reise-Blende)
{const st=document.createElement('style');st.textContent='.chip[hidden]{display:none!important}.chip.vil{pointer-events:auto;cursor:pointer;max-width:42vw}.chip.vil span{overflow:hidden;text-overflow:ellipsis}';document.head.appendChild(st)}

// ===== 6.57 (Finn): Hafen als Ensemble. Jedes Küstendorf hat am eigenen Steg ein Hafenkontor; darüber wird der Hafen Stück für Stück ausgebaut. =====
// Beim Gründen (und einmal für bestehende Küstendörfer) wird das Land bis zum Steg frei erschlossen und das Kontor gesetzt.
// Ausbau nur über das Kontor: Fischmarkt, Lagerhaus, Hafenkran, Bootswerft. Jedes Stück kostet Küstentaler + Punkte daheim und macht das Kontor einträglicher.
Object.assign(BT,{
 hafenkontor:{n:'Hafenkontor',kind:'work',w:3,h:2,job:['Hafenmeister','Hafenmeisterin'],slots:2,min:1,rate:2.0,cost:0,u:0,tal:1,hafen:1,d:'Das Herz deines kleinen Hafens: Hier legen die Fähren an, hier wird jede Fracht aufgeschrieben. Über das Kontor baust du den Hafen aus.'},
 fischmarkt:{n:'Fischmarkt',kind:'work',w:2,h:2,job:['Fischhändler','Fischhändlerin'],slots:2,min:1,rate:1.9,cost:90,u:0,tal:1,hafen:1,d:'Offener Stand am Steg. Was die Boote frühmorgens bringen, ist mittags verkauft.'},
 lagerhaus:{n:'Lagerhaus',kind:'work',w:3,h:2,job:['Lagerarbeiter','Lagerarbeiterin'],slots:2,min:1,rate:1.6,cost:140,u:0,tal:1,hafen:1,d:'Hoher Speicher mit Lastbalken unter dem Giebel. Mehr Platz für Fracht: Das Hafenkontor verdient mehr.'},
 hafenkran:{n:'Hafenkran',kind:'deco',w:1,h:1,cost:120,u:0,tal:1,hafen:1,d:'Hölzerner Tretradkran am Steg. Schwere Fracht geht schneller von Bord: Kontor und Lagerhaus verdienen mehr.'},
 bootswerft:{n:'Bootswerft',kind:'work',w:3,h:2,job:['Bootsbauer','Bootsbauerin'],slots:3,min:1,rate:2.6,cost:200,u:0,tal:1,hafen:1,d:'Offener Schuppen mit Helling. Hier entstehen Fischerboote und Fähren für die ganze Küste.'}});
const HAFST=[['fischmarkt',0],['lagerhaus',8],['hafenkran',12],['bootswerft',16]];// [Gebäude, ab Einwohnern]
Object.assign(TALINT,{hafenkontor:'kontor',fischmarkt:'fischer',lagerhaus:'flusshafen',bootswerft:'bootsbauer'});
for(const k of['hafenkontor','fischmarkt','lagerhaus','bootswerft']){const a=TALINT[k];if(typeof WST!=='undefined'&&WST[a]&&!WST[k])WST[k]=WST[a];if(typeof CUST!=='undefined'&&CUST[a]&&!CUST[k])CUST[k]=CUST[a]}
const HAFNM={hafenkontor:'Harbour office',fischmarkt:'Fish market',lagerhaus:'Warehouse',hafenkran:'Harbour crane',bootswerft:'Boatyard'};
const hafN=k=>LANG==='en'?HAFNM[k]:BT[k].n;
// Steg dieses Küstendorfs in Dorf-Koordinaten (landseitiges Ende)
function hafAnchor(){if(!S.tal)return null;const c=S.tal.p%TALC,r=S.tal.p/TALC|0,hx=talHX(c);return r?[hx-S.tal.ox,TISLE_Y+2-S.tal.oy]:[hx-S.tal.ox,talCoastY(hx)-2-S.tal.oy]}
function hafTileOK(x,y){if(!inMap(x,y))return false;const k=ix(x,y);return!ELEV[k]&&!TT[k]&&!OCC[k]&&!ROAD[k]&&!BRIDGE[k]&&!(typeof yardAt==='function'&&yardAt(k))}
function hafSpot(type,near,maxR){near=[Math.round(near[0]),Math.round(near[1])];const best=[];for(let y=near[1]-maxR;y<=near[1]+maxR;y++)for(let x=near[0]-maxR;x<=near[0]+maxR;x++)for(let rot=0;rot<4;rot++){const d=DT(type,rot);let ok=true;
  for(let j=-1;j<=d.h&&ok;j++)for(let i=-1;i<=d.w;i++){const inn=j>=0&&i>=0&&j<d.h&&i<d.w;if(inn&&!hafTileOK(x+i,y+j)){ok=false;break}if(!inn&&inMap(x+i,y+j)&&OCC[ix(x+i,y+j)]){ok=false;break}}
  if(!ok||needOK(type,x,y,rot))continue;best.push([Math.hypot(x+d.w/2-near[0],y+d.h/2-near[1])+rot*.01,x,y,rot])}
 best.sort((a,b)=>a[0]-b[0]);
 for(const[,x,y,rot]of best.slice(0,60)){const d=DT(type,rot),keep=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){const k=ix(x+i,y+j);keep.push([k,TREE[k]]);TREE[k]=0}
  if(!canPlace(type,x,y,null,rot))return[x,y,rot];for(const[k,t]of keep)TREE[k]=t}return null}
function hafKontor(){return S.b.find(b=>b.type==='hafenkontor')}
function hafInit(){if(!S||!S.tal||window.VISIT||window.TUT&&!window.TUTK||hafKontor())return;const a0=hafAnchor();if(!a0)return;const r=S.tal.p/TALC|0;
 if(!inMap(a0[0],a0[1]+(r?-3:3))){try{expandMap(r?'ne':'sw',12)}catch(e){}}const a=hafAnchor();if(!inMap(a[0],a[1]))return;
 const sp=hafSpot('hafenkontor',[a[0]+2,a[1]+(r?3:-3)],9);if(!sp)return;const b=placeB('hafenkontor',sp[0],sp[1],sp[2]);b.done=now();b.dur=1;S.hafen={st:0};rebuildNet();TALIMG=null;TALWD=null}
{const o=talFound;talFound=function(i){const n=o(i);if(n){try{hafInit();save()}catch(e){}}return n}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{if(S&&S.tal&&!hafKontor()){hafInit();if(hafKontor())save()}}catch(e){}return r}}
function hafLevel(){return S.b.filter(b=>DB(b).hafen&&b.type!=='hafenkontor').length}
function hafHas(t){return S.b.some(b=>b.type===t&&built(b))}
// Ertrag: jedes fertige Ausbaustück hebt das Kontor; Kran hilft auch dem Lagerhaus
{const o=prodInfo;prodInfo=function(b){const r=o.apply(this,arguments);if(!r||!r.m||!b||!S.tal)return r;
 if(b.type==='hafenkontor'){const n=S.b.filter(x=>DB(x).hafen&&x.type!=='hafenkontor'&&built(x)).length;if(n){r.m*=1+n*.2;r.f.push(TLx(`Hafen ausgebaut (${n}/4): +${n*20} %`,`harbour expanded (${n}/4): +${n*20} %`))}
  const nb=talNbN();if(nb){r.m*=1+nb*.04;r.f.push(TLx(`Fähren zu ${nb} Nachbarn: +${nb*4} %`,`ferries to ${nb} neighbours: +${nb*4} %`))}}
 if((b.type==='lagerhaus'||b.type==='hafenkontor')&&hafHas('hafenkran')){r.m*=1.15;r.f.push(TLx('Hafenkran: +15 %','harbour crane: +15 %'))}
 if(b.type==='lagerhaus'&&hafHas('hafenkontor'))r.f.push(TLx('lagert für das Kontor','stores for the office'));return r}}
// Kontor ist das Herz: nicht abreißen
{const o=bldAct;bldAct=function(e){const b=byId(roomB);if(b&&b.type==='hafenkontor'&&e.target.closest('[data-del]')){toast(TLx('Das Hafenkontor gehört fest zum Hafen.','The harbour office belongs to the harbour for good.'));return true}return o.apply(this,arguments)}}
function hafHtml(){const lv=HAFST.filter(([k])=>S.b.some(b=>b.type===k)).length,nx=HAFST.find(([k])=>!S.b.some(b=>b.type===k)),n=pop();
 let h=`<h3>${TLx('Hafen ausbauen','Expand the harbour')} · ${lv}/${HAFST.length}</h3><div class="hafrow">`;
 for(const[k,u]of HAFST){const has=S.b.some(b=>b.type===k),cur=nx&&nx[0]===k;h+=`<span class="hafst${has?' on':cur?' cur':''}">${has?'✓ ':''}${esc(hafN(k))}</span>`}h+='</div>';
 if(!nx)return h+`<p>${TLx('Dein Hafen ist fertig ausgebaut.','Your harbour is fully expanded.')}</p>`;
 const[k,u]=nx,c=costOf(k),hc=talHomeCost(k);
 if(n<u)return h+`<p>${TLx(`Als Nächstes: <b>${esc(hafN(k))}</b>, ab ${u} Einwohnern.`,`Next: <b>${esc(hafN(k))}</b>, from ${u} inhabitants.`)}</p>`;
 return h+`<p>${esc(typeof tr==='function'?tr(BT[k].d):BT[k].d)}</p><button class="btn" data-hafbau="${k}">${TLx(`${esc(hafN(k))} bauen`,`Build ${esc(hafN(k))}`)}: ${talPriceTxt(k,c)}</button>`}
{const o=bldPanel;bldPanel=function(){const r=o.apply(this,arguments);const b=byId(roomB);if(b&&b.type==='hafenkontor'&&S.tal){const d=document.createElement('div');d.className='hafbox';d.innerHTML=hafHtml();$('pB').appendChild(d)}return r}}
{const st=document.createElement('style');st.textContent='.hafrow{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.hafst{padding:2px 7px;border-radius:9px;background:#e8e2d6;color:#7a6a5a;font-size:13px}.hafst.on{background:#3f8f6a;color:#fff}.hafst.cur{background:#ffcf4a;color:#2b2238}';document.head.appendChild(st)}
function hafBuild(k){const kb=hafKontor(),nx=HAFST.find(([q])=>!S.b.some(b=>b.type===q));if(!kb||!nx||nx[0]!==k)return;if(pop()<nx[1])return;const c=costOf(k),hc=talHomeCost(k);
 if(S.pts<c){toast(TLx(`Dafür fehlen noch ${Math.ceil(c-S.pts)} Küstentaler.`,`You still need ${Math.ceil(c-S.pts)} coast thalers.`));return}
 if(talHomePts()<hc){toast(TLx(`Daheim fehlen noch ${Math.ceil(hc-talHomePts())} Punkte.`,`Your home village still needs ${Math.ceil(hc-talHomePts())} points.`));return}
 const a=hafAnchor(),d0=DB(kb),near=BT[k].need?a:[kb.x+d0.w/2,kb.y+d0.h/2];const sp=hafSpot(k,near,BT[k].need?16:10);
 if(!sp){toast(TLx('Am Hafen ist kein Platz mehr frei. Räume etwas weg oder erschließe Land.','There is no free space left at the harbour. Clear something away or open up land.'));return}
 cfAsk(TLx(`<b>${esc(hafN(k))}</b> am Hafen bauen für ${talPriceTxt(k,c)}?`,`Build the <b>${esc(hafN(k))}</b> at the harbour for ${talPriceTxt(k,c)}?`),()=>{
  if(S.pts<c||!talHomePay(hc))return;pay(c);const[x,y,rot]=sp;for(let j=0;j<DT(k,rot).h;j++)for(let i=0;i<DT(k,rot).w;i++)TREE[ix(x+i,y+j)]=0;const b=placeB(k,x,y,rot);
  const cc=bCenter(b);puff(cc[0],cc[1]-6,14);news(TLx(`Am Hafen von ${S.vname} wird gebaut: ${hafN(k)}.`,`Building has started at the harbour of ${S.vname}: ${hafN(k).toLowerCase()}.`));TALIMG=null;TALWD=null;updHud();save();rerender()})}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-hafbau]');if(x){e.stopPropagation();hafBuild(x.dataset.hafbau)}},true);
// Aussehen
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){const dl=face!=='R',SN=SNO();
 const stick=(P,x,y,h,col)=>{const a=P(x,y,0),b=P(x,y,h);ln(c,a,b,OUT,LW*2.2);ln(c,a,b,col||'#6a4a30',LW)};
 switch(type){
 case'hafenkontor':return tspec(dl,{w:[-1.25,-.62,1.25,.62],wl:'#c9c2b6',wr:'#a8a094',pat:'stone',h:24,rh:28,rc:'#3e5a7a',sh:'#2e4560',ch:[-.7,-.3]},(QL,QR,c,P)=>{
   stick(P,1.05,-.45,34,'#8a6a4a');const tp=P(1.05,-.45,34);pf(c,[tp,[tp[0]+12,tp[1]+3],[tp[0],tp[1]+7]],'#d9473e');
   const bl=P(-1.0,.75,0);ln(c,bl,[bl[0],bl[1]-14],OUT,LW*1.6);el(c,bl[0],bl[1]-16,3.2,3.2,'#c9a84a');
   for(const[x,y]of[[1.0,.4],[.75,.55]]){const q=P(x,y,0);cyl(c,q[0],q[1],4,7,'#8a5a36','#a87a4e')}const r=P(.55,.75,0);el(c,r[0],r[1]-2,5,2.2,'#c9b083')});
 case'fischmarkt':return tspec(dl,{w:[-.62,-.55,.1,.55],wl:'#e8eef2',wr:'#c6d0d8',rc:'#3e6a8a',rh:22,h:18},(QL,QR,c,P)=>{
   for(const[x,y]of[[.25,-.5],[.85,-.5],[.85,.5],[.25,.5]])stick(P,x,y,16);
   for(let k=0;k<4;k++){const x0=.25+k*.15;pf(c,[P(x0,-.55,18),P(x0+.15,-.55,18),P(x0+.15,.55,18),P(x0,.55,18)],k%2?'#f4f4ee':'#c9473e')}
   box(c,P,.3,-.4,.8,.4,0,7,'#b08050','#9a6a40','#7a4b2e');if(!SN)for(let k=0;k<4;k++){const q=P(.4+k*.12,-.2+(k%2)*.3,7);el(c,q[0],q[1],3.4,1.3,'#9aa8b8')}});
 case'lagerhaus':return tspec(dl,{w:[-1.25,-.62,1.25,.62],wl:'#8a3a2e',wr:'#6a2a22',pat:'plank',h:36,rh:30,rc:'#4a4a52',sh:'#3a3a42'},(QL,QR,c,P)=>{
   const g=P(dl?0:1.25,dl?.62:0,44),e2=dl?P(0,1.05,44):P(1.6,0,44);ln(c,g,e2,OUT,LW*2.4);ln(c,g,e2,'#6a4a30',LW*1.2);const sw=Math.sin(t*1.3)*1.5;ln(c,e2,[e2[0]+sw,e2[1]+18],'#4a3a2a',LW*.7);
   box(c,P,dl?-.15:1.45,dl?1.0:-.15,dl?.15:1.75,dl?1.3:.15,0,0,null,null,null);const cr=[e2[0]+sw,e2[1]+18];pf(c,[[cr[0]-4,cr[1]],[cr[0]+4,cr[1]],[cr[0]+4,cr[1]+6],[cr[0]-4,cr[1]+6]],'#c9a46a');
   for(const[x,y]of[[-1.0,.8],[-.75,.9]]){const q=P(x,y,0);el(c,q[0],q[1]-4,4.5,5.5,'#d8c08a')}});
 case'bootswerft':return tspec(dl,{w:[-1.25,-.62,0,.62],wl:'#a87a4e',wr:'#86603a',rc:'#5a4a3a',ch:null,h:22,rh:24},(QL,QR,c,P)=>{
   for(const[x,y]of[[.25,-.4],[.25,.4],[1.1,-.4],[1.1,.4]])box(c,P,x-.06,y-.06,x+.06,y+.06,0,4,'#6a4a30','#5a3a26','#4a2a1a');
   const H=[];for(let k=0;k<=10;k++){const f=k/10;H.push([.15+f*1.05,Math.sin(f*Math.PI)*.34])}
   pf(c,[...H.map(([x,w])=>P(x,-w,12)),...H.slice().reverse().map(([x])=>P(x,0,4))],'#8a5a36');pf(c,[...H.map(([x,w])=>P(x,w,12)),...H.slice().reverse().map(([x])=>P(x,0,4))],'#b08050');
   for(let k=2;k<10;k+=2){const[x,w]=H[k];ln(c,P(x,0,4),P(x,w,12),'#6a4126',LW)}});
 }return o.apply(this,arguments)}}
// Hafenkran: Tretrad, Mast, Ausleger zum Wasser, schwingende Kiste
{const o=drawBldg;drawBldg=function(c,type,v,cx,cy,lit,L,t){if(type!=='hafenkran')return o.apply(this,arguments);const P0=isoP(cx,cy),SN=SNO();
 // 6.73: Der Ausleger zeigt immer aufs Meer: am Festland nach Süden, auf den Inseln nach Norden
 const sea=S&&S.tal&&(w2t(cx,cy)[1]+S.tal.oy)<TALP,P=sea?(x,y,z)=>P0(y,x,z):P0;
 box(c,P0,-.42,-.42,.42,.42,0,6,SN?'#f6f9fe':'#9a94a0','#7a747f','#5a5460');
 const w=P(-.2,.25,20);c.fillStyle='#a87a4e';c.strokeStyle=OUT;c.lineWidth=LW;c.beginPath();c.ellipse(w[0],w[1],7,14,0,0,6.283);c.fill();c.stroke();for(let k=0;k<6;k++){const a=k/6*Math.PI+t*.6;ln(c,w,[w[0]+Math.cos(a)*6,w[1]+Math.sin(a)*13],'#6a4a30',LW*.7)}
 const m0=P(.1,-.1,6),m1=P(.1,-.1,54);ln(c,m0,m1,OUT,LW*3.2);ln(c,m0,m1,'#7a5232',LW*1.8);
 const j=P(1.35,-1.1,48);ln(c,P(.1,-.1,50),j,OUT,LW*2.6);ln(c,P(.1,-.1,50),j,'#8a6a4a',LW*1.4);ln(c,P(.1,-.1,30),P(.55,-.5,47),'#6a4a30',LW*1.4);
 const sw=Math.sin(t*1.1)*2.5,cr=[j[0]+sw,j[1]+24];ln(c,j,cr,'#3a3030',LW*.7);pf(c,[[cr[0]-5,cr[1]],[cr[0]+5,cr[1]],[cr[0]+5,cr[1]+7],[cr[0]-5,cr[1]+7]],'#c9a46a');ln(c,[cr[0]-5,cr[1]+3.5],[cr[0]+5,cr[1]+3.5],'#8a6038',LW*.6);
 if(SN)el(c,m1[0],m1[1]+1,3,1.4,'#fbfdff')}}
// Hafenstücke tauchen in der Bauliste nicht auf (nur über das Kontor)
{const o=talBauList;talBauList=function(){return o().filter(k=>!BT[k].hafen)}}
// Im Raum des Kontors (Übersicht) steht der Hafenausbau ganz oben
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&b.type==='hafenkontor'&&S.tal&&roomTab==='a'){const B=$('rB'),tb=B.querySelector('.tabs'),d=document.createElement('div');d.className='card hafbox';d.style.cssText='padding:8px 12px;margin:8px 0';d.innerHTML=hafHtml();tb?tb.after(d):B.prepend(d)}}catch(e){}return r}}
{const o=hafBuild;hafBuild=function(k){const r=o(k);try{if(roomB&&!$('room').hidden)renderRoomSide()}catch(e){}return r}}
// 6.61 (Finn: Innenansichten der Küstengebäude): eigene Räume (room.js), Arbeitsplätze an den neuen Möbeln
for(const k of['hafenkontor','fischmarkt','lagerhaus','bootswerft','wegstation','holzlager','tauschstand','stockfischgestell','eichenhauer','flachsroeste','salzsiederei'])delete TALINT[k];
Object.assign(TALWALL,{hafenkontor:'kontor',fischmarkt:'fischer',lagerhaus:'holzf',bootswerft:'schreiner',wegstation:'gasthaus',holzlager:'holzf',tauschstand:'kraemer',stockfischgestell:'fischer',eichenhauer:'saege',flachsroeste:'weberei',salzsiederei:'abriss'});
HALLS.delete('wegstation');
Object.assign(WST,{hafenkontor:[[2.6,1.95,'work'],[4.75,2.4,'work'],[.65,1.8,'work']],fischmarkt:[[2.8,1.6,'work'],[4.4,1.6,'work'],[1.0,1.05,'work']],
 lagerhaus:[[1.6,1.1,'sack'],[3.4,3.05,'work'],[2.3,3.6,'sack']],bootswerft:[[1.9,3.4,'chop'],[3.7,3.4,'chop'],[5.4,3.9,'work']],
 wegstation:[[1.2,1.0,'work'],[5.0,2.9,'work']],holzlager:[[1.75,3.05,'chop'],[3.9,3.1,'work'],[2.6,.95,'sack']],
 tauschstand:[[2.6,1.8,'work'],[4.0,1.8,'work'],[2.6,.75,'work']],stockfischgestell:[[1.8,1.95,'work'],[3.8,1.95,'work'],[2.0,3.4,'work']],
 eichenhauer:[[2.4,3.25,'chop'],[3.8,1.95,'chop'],[1.8,1.0,'work']],flachsroeste:[[2.0,2.55,'work'],[4.6,2.2,'work'],[2.8,3.15,'chop']],
 salzsiederei:[[2.4,3.0,'shovel'],[3.8,3.0,'shovel'],[4.8,2.0,'work']]});
Object.assign(CUST,{fischmarkt:[[2.6,3.3],[3.6,3.35],[4.5,3.3]],tauschstand:[[2.5,3.4],[3.5,3.45],[4.4,3.4]],wegstation:[[1.0,2.5],[1.8,2.55]]});

// ===== 6.63 (Finn): Gäste in der Fährherberge und das Aushangbrett zum Tauschen =====
// Fährherberge: Reisende checken abends ein (18 bis 21 Uhr), bleiben 1 bis 3 Nächte in einem der drei Betten und zahlen jeden Morgen GPREIS Küstentaler.
// Ohne Personal kommt niemand. An der Landstraße, mit Nachbarn und an der Hafenbucht kommen mehr. Verpasste Stunden (Spiel zu) werden beim Laden nachgeholt, höchstens 14 Tage.
const GPREIS=8,GBEDS=4;
const GLOOK=['#3f6fb5','#3e7a52','#b5473a','#8a5a9a','#c98f2b','#5a6a7a'],GHAIR=['#6a4a30','#2b2238','#c9a46a','#a8503a','#8a8a8a'];
function gastAt(b){return(S.gast||[]).filter(g=>g.b===b.id)}
function gastHour(H){if(!S.tal)return;S.gast=(S.gast||[]).filter(g=>S.b.some(b=>b.id===g.b));const h=((H%24)+24)%24;
 if(h===7){let sum=0;for(const g of S.gast){let p=Math.round(GPREIS*(talK()==='bucht'?1.25:1));const fk=(S.res.forelle||0)>=(S.res.stockfisch||0)?'forelle':'stockfisch';if((S.res[fk]||0)>=1){S.res[fk]-=1;p=Math.round(p*1.5);g.fish=(g.fish||0)+1}S.pts+=p;sum+=p;g.n2=(g.n2||0)+1}S.gast=S.gast.filter(g=>g.out>H+3);if(sum){const w=Math.floor(H/168);if(S.gastW!==w){S.gastW=w;S.gastSum=0}S.gastSum=(S.gastSum||0)+sum}}
 if(h>=18&&h<=21)for(const b of S.b){if(b.type!=='talherberge'||!built(b)||b.dec||!workers(b).length)continue;const used=gastAt(b).map(g=>g.bed);if(used.length>=GBEDS)continue;
  const p=.3*(talNearRoad(b)?1:.4)*(1+talNbN()*.05)*(talK()==='bucht'?1.25:1);if(Math.random()>p)continue;let bed=0;while(used.includes(bed))bed++;
  const f=Math.random()<.5,nm=(f?F_NAMES:M_NAMES)[Math.random()*(f?F_NAMES:M_NAMES).length|0],nights=1+(Math.random()*3|0);
  S.gast.push({b:b.id,bed,nm,f,c:GLOOK[Math.random()*GLOOK.length|0],h:GHAIR[Math.random()*GHAIR.length|0],out:H-h+24*nights+9,from:['Bergen','Lübeck','Ribe','Visby','Aalborg','Kiel'][Math.random()*6|0]})}}
function gastCatch(){if(!S||!S.tal)return;const H=Math.floor(gNow());if(S.gastH==null){S.gastH=H;return}if(H<=S.gastH)return;const from=Math.max(S.gastH+1,H-14*24);for(let x=from;x<=H;x++)gastHour(x);S.gastH=H}
{const o=updTraffic;updTraffic=function(dt){o(dt);try{gastCatch()}catch(e){}}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{gastCatch()}catch(e){}return r}}
function gastHtml(b){const gs=gastAt(b),w=workers(b).length,p=Math.round(GPREIS*(talK()==='bucht'?1.25:1)),wk=Math.floor(gNow()/168);
 let h=`<h3>${TLx('Gäste','Guests')} · ${gs.length}/${GBEDS} ${TLx('Zimmer belegt','rooms taken')}</h3>`;
 if(!w)h+=`<p>${TLx('Ohne Personal nimmt die Herberge keine Gäste auf.','Without staff the inn takes no guests.')}</p>`;
 if(gs.length)h+='<p>'+gs.map(g=>{const n=Math.max(1,Math.round((g.out-gNow())/24));return`<b>${esc(g.nm)}</b> ${TLx('aus','from')} ${esc(g.from)} · ${TLx(`noch ${n} ${n===1?'Nacht':'Nächte'}`,`${n} more ${n===1?'night':'nights'}`)}`}).join('<br>')+'</p>';
 else if(w)h+=`<p>${TLx('Gerade keine Gäste. Reisende kommen abends zwischen 18 und 21 Uhr.','No guests right now. Travellers arrive in the evening between 6 and 9 pm.')}</p>`;
 h+=`<p>${TLx(`Jeder Gast zahlt morgens <b>${p} Küstentaler</b> pro Nacht. Diese Woche eingenommen: <b>${S.gastW===wk?S.gastSum||0:0}</b>.`,`Every guest pays <b>${p} coast thalers</b> per night in the morning. Taken this week: <b>${S.gastW===wk?S.gastSum||0:0}</b>.`)}</p>`;return h}
{const o=renderRoomSide;renderRoomSide=function(){const r=o.apply(this,arguments);try{const b=byId(roomB);if(b&&S.tal&&roomTab==='a'&&(b.type==='talherberge'||b.type==='tauschstand')){const B=$('rB'),tb=B.querySelector('.tabs'),d=document.createElement('div');d.className='card';d.style.cssText='padding:8px 12px;margin:8px 0';
  d.innerHTML=b.type==='talherberge'?gastHtml(b):`<h3>${TLx('Aushangbrett','Notice board')}</h3><p>${TLx('Hier hängen die Tauschangebote aller Dörfer deiner Gruppe.','The trade offers of every village in your group hang here.')}</p><button class="btn" data-brett>${TLx('Zum Aushangbrett','Open the notice board')}</button>`;tb?tb.after(d):B.prepend(d)}}catch(e){}return r}}

// Aushangbrett (Finn): Tauschangebote der Gruppe. Nicht live: Die Liste ist der Stand vom letzten Hinschauen.
// Annehmen fragt sofort beim Brett nach. Hat inzwischen jemand anders zugegriffen, gibt es „schon angenommen“ und niemand bekommt doppelt.
// Testgruppe: Die erfundenen Nachbarn hängen jede Woche je ein Angebot mit ihrer Spezialität aus und greifen auch selbst zu.
// Später mit Server: annehmen = ein Aufruf „setze by=ich, wenn by noch leer“; nur wer ihn gewinnt, bekommt die Ware.
const BRETTMAX=3,BGOODS=['seeeis','forelle','birkensaft','stockfisch','eichenholz','flachs','reet','salz','saat','jungtier'];
const rn=k=>typeof tr==='function'?tr(RES[k].n):RES[k].n;
function brettGet(){const m=metaGet(),g=talGet().grp,w=Math.floor(gNow()/168);let B=m.brett||{w:-1,offers:[],mine:[],seen:0},ch=!m.brett;
 if(g&&B.w!==w){B.w=w;B.offers=(g.nb||[]).map((n,i)=>{const P=TALPL[n.p],give=P&&TALSPEZ[P.k]?TALSPEZ[P.k][0]:'saat',pool=BGOODS.filter(k=>k!==give);return{id:w*10+i,who:n.owner,vil:n.name,give:[give,3+(Math.random()*5|0)],want:[pool[Math.random()*pool.length|0],2+(Math.random()*4|0)],takeAt:Math.random()<.45?gNow()+6+Math.random()*60:1e12,by:null}});B.seen=gNow();ch=true}
 if(ch){m.brett=B;metaSet(m)}return B}
function brettSet(B){const m=metaGet();m.brett=B;metaSet(m)}
function brettGive(vid,k,n){if(vid===(S.vid||0)){S.res[k]=(S.res[k]||0)+n;return}const v=vLoad(vid);if(!v)return;v.res=v.res||{};v.res[k]=(v.res[k]||0)+n;vStore(v)}
function brettTick(){const B=brettGet(),g=talGet().grp,now=gNow(),nbG=new Set((g&&g.nb||[]).map(n=>TALPL[n.p]&&TALSPEZ[TALPL[n.p].k]?TALSPEZ[TALPL[n.p].k][0]:null));let ch=false;
 for(const o of B.mine){if(o.done||o.back)continue;if(o.acceptAt==null)o.acceptAt=nbG.has(o.want[0])?o.t0+12+Math.random()*48:1e12;if(now>=o.acceptAt){const nb=(g.nb||[]).find(n=>TALPL[n.p]&&TALSPEZ[TALPL[n.p].k]&&TALSPEZ[TALPL[n.p].k][0]===o.want[0]);o.done=nb?nb.owner:'?';brettGive(o.vid,o.want[0],o.want[1]);news(TLx(`${o.done} hat dein Angebot am Aushangbrett angenommen: ${o.want[1]} ${rn(o.want[0])} sind angekommen.`,`${o.done} took your offer on the notice board: ${o.want[1]} ${rn(o.want[0])} have arrived.`));ch=true}}
 if(ch){brettSet(B);save()}return B}
function brettModal(){const B=brettTick(),now=gNow(),hasStand=S.tal&&S.b.some(b=>b.type==='tauschstand'&&built(b));
 const vis=B.offers.filter(o=>!o.by&&!(o.takeAt<=B.seen)),open=B.mine.filter(o=>!o.done&&!o.back);
 let h=`<h1>${TLx('Aushangbrett','Notice board')}</h1><p>${TLx('Biete gegen Suche: Tauschangebote aller Dörfer deiner Gruppe. Die Zettel zeigen den Stand von','Offer for want: trade offers from every village in your group. The notes show the state of')} ${TLx('vorhin','earlier')} · <button class="btn light" data-brettre>${TLx('Neu anschauen','Look again')}</button></p>`;
 if(!hasStand)h+=`<p><b>${TLx('Zum Annehmen und Aushängen braucht dieses Küstendorf einen Tauschstand.','To accept or post offers, this coastal village needs a trading stall.')}</b></p>`;
 h+=`<h3>${TLx('Angebote der Nachbarn','Neighbours’ offers')}</h3>`;if(!vis.length)h+=`<p>${TLx('Gerade hängt nichts Neues.','Nothing new is up right now.')}</p>`;
 for(const o of vis){const have=Math.floor(S.res[o.want[0]]||0);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${o.give[1]} ${esc(rn(o.give[0]))}</b> ${TLx('gegen','for')} <b>${o.want[1]} ${esc(rn(o.want[0]))}</b><span>${esc(o.who)} · ${esc(o.vil)} · ${TLx(`du hast ${have}`,`you have ${have}`)}</span></div><button class="btn" data-brettok="${o.id}"${!hasStand||have<o.want[1]?' disabled':''}>${TLx('Annehmen','Accept')}</button></div>`}
 h+=`<h3>${TLx('Deine Aushänge','Your notes')} · ${open.length}/${BRETTMAX}</h3>`;
 for(const o of open)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${o.give[1]} ${esc(rn(o.give[0]))}</b> ${TLx('gegen','for')} <b>${o.want[1]} ${esc(rn(o.want[0]))}</b><span>${esc((villages().find(v=>v.id===o.vid)||{}).name||'')} · ${TLx('wartet auf jemanden','waiting for someone')}</span></div><button class="btn light" data-brettback="${o.id}">${TLx('Abnehmen','Take down')}</button></div>`;
 const mine=BGOODS.filter(k=>(S.res[k]||0)>=1);
 if(hasStand&&open.length<BRETTMAX&&mine.length){const op=ks=>ks.map(k=>`<option value="${k}">${esc(rn(k))}</option>`).join('');
  h+=`<div class="opt" style="grid-template-columns:1fr"><div><b>${TLx('Neuer Aushang','New note')}</b><span>${TLx('Was du anbietest, kommt sofort aus dem Lager und liegt beim Brett, bis jemand annimmt oder du den Zettel abnimmst.','What you offer leaves your store at once and waits at the board until someone accepts or you take the note down.')}</span></div>
   <div class="row" style="flex-wrap:wrap;gap:6px;align-items:center">${TLx('Biete','Offer')} <input id="bgN" type="number" min="1" max="20" value="3" style="width:52px"> <select id="bgK">${op(mine)}</select> ${TLx('gegen','for')} <input id="bwN" type="number" min="1" max="20" value="3" style="width:52px"> <select id="bwK">${op(BGOODS)}</select> <button class="btn" data-brettpost>${TLx('Aushängen','Post')}</button></div></div>`}
 else if(hasStand&&!mine.length)h+=`<p>${TLx('Zum Aushängen fehlt dir noch Ware: Spezialitäten, Saatgut oder Jungtiere.','You have no goods to offer yet: specialities, seed or young animals.')}</p>`;
 h+=`<div class="row"><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`;modal(h)}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);
 if(G('[data-brettre]')){const B=brettGet();B.seen=gNow();for(const o of B.offers)if(!o.by&&o.takeAt<=B.seen){const g=talGet().grp,ot=(g&&g.nb||[]).filter(n=>n.owner!==o.who);o.by=ot.length?ot[Math.random()*ot.length|0].owner:'?'}brettSet(B);brettModal();return}
 const ok=G('[data-brettok]');if(ok){const B=brettGet(),o=B.offers.find(x=>x.id===+ok.dataset.brettok);if(!o)return;
  if(o.by||o.takeAt<=gNow()){if(!o.by){const g=talGet().grp,ot=(g&&g.nb||[]).filter(n=>n.owner!==o.who);o.by=ot.length?ot[Math.random()*ot.length|0].owner:'?'}brettSet(B);toast(TLx(`Geht nicht mehr: ${o.by} hat das Angebot schon angenommen.`,`Too late: ${o.by} has already accepted this offer.`));brettModal();return}
  if((S.res[o.want[0]]||0)<o.want[1])return;
  cfAsk(TLx(`<b>${o.want[1]} ${esc(rn(o.want[0]))}</b> gegen <b>${o.give[1]} ${esc(rn(o.give[0]))}</b> von ${esc(o.who)} tauschen?`,`Trade <b>${o.want[1]} ${esc(rn(o.want[0]))}</b> for <b>${o.give[1]} ${esc(rn(o.give[0]))}</b> from ${esc(o.who)}?`),()=>{
   const B2=brettGet(),o2=B2.offers.find(x=>x.id===o.id);if(!o2||o2.by||o2.takeAt<=gNow()){toast(TLx('Geht nicht mehr: Jemand war schneller.','Too late: someone was quicker.'));brettModal();return}
   if((S.res[o2.want[0]]||0)<o2.want[1])return;o2.by=LANG==='en'?'you':'dir';S.res[o2.want[0]]-=o2.want[1];S.res[o2.give[0]]=(S.res[o2.give[0]]||0)+o2.give[1];brettSet(B2);save();metaTouch();
   toast(TLx(`Getauscht: ${o2.give[1]} ${rn(o2.give[0])} sind im Lager.`,`Traded: ${o2.give[1]} ${rn(o2.give[0])} are in your store.`));brettModal()});return}
 const bk=G('[data-brettback]');if(bk){const B=brettGet(),o=B.mine.find(x=>x.id===+bk.dataset.brettback);if(!o||o.done||o.back)return;o.back=1;brettGive(o.vid,o.give[0],o.give[1]);brettSet(B);save();toast(TLx('Zettel abgenommen, die Ware ist zurück im Lager.','Note taken down, the goods are back in store.'));brettModal();return}
 if(G('[data-brettpost]')){const gk=$('bgK').value,wk=$('bwK').value,gn=Math.max(1,Math.min(20,$('bgN').value|0)),wn=Math.max(1,Math.min(20,$('bwN').value|0));if(gk===wk){toast(TLx('Biete und Suche müssen verschieden sein.','Offer and want must differ.'));return}
  if((S.res[gk]||0)<gn){toast(TLx(`Du hast nur ${Math.floor(S.res[gk]||0)} ${rn(gk)}.`,`You only have ${Math.floor(S.res[gk]||0)} ${rn(gk)}.`));return}
  const B=brettGet();if(B.mine.filter(o=>!o.done&&!o.back).length>=BRETTMAX)return;S.res[gk]-=gn;B.mine.push({id:Date.now(),vid:S.vid||0,give:[gk,gn],want:[wk,wn],t0:gNow()});brettSet(B);save();metaTouch();toast(TLx('Dein Zettel hängt am Brett.','Your note is up on the board.'));brettModal();return}
 if(G('[data-brett]')){brettModal();return}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#rB [data-brett]')){e.stopPropagation();brettModal()}else if(e.target.closest&&e.target.closest('#rB [data-sello],#pB [data-sello]')){e.stopPropagation();sellModal()}},true);
{const o=talMenuHtml;talMenuHtml=function(){let h=o();if(S.tal)h=h.replace('</div>',`<button class="btn light" data-brett>${TLx('Aushangbrett','Notice board')}</button></div>`);return h}}
{const o=updTraffic;let T0=0;updTraffic=function(dt){o(dt);const n=performance.now();if(S&&S.tal&&n-T0>5000){T0=n;try{brettTick()}catch(e){}}}}

// ===== 6.64 (Finn): neu starten an der Küste, Spezialitäten verkaufen, echte Gruppen mit Code und Leiter, mehrere Gruppen =====
// Speicher: meta.tal = {cur, G:{[code]:{grp,tv,p}}}. TEST = Testkarte mit erfundenen Nachbarn (nur auf diesem Gerät).
// Echte Gruppen laufen über Supabase (SQL in SUPABASE.md, Funktionen fw_g_* und fw_o_*), Zugang = eigene Id + Geheimnis wie bei der Rangliste.
function talStore(){const m=metaGet();let T=m.tal||{},ch=false;
 if(!T.G){const code=T.grp&&T.grp.code||'TEST';T={cur:code,G:{[code]:{grp:T.grp,tv:T.tv||[],p:T.p}}};ch=true}
 if(!T.G.TEST){T.G.TEST={tv:[]};ch=true}const X=T.G.TEST;if(!X.grp){X.grp={code:'TEST',name:TALTEST.name,nb:TALTEST.nb.filter(n=>!(X.tv||[]).some(o=>o.p===n.p)).map(n=>Object.assign({},n))};ch=true}
 if(!T.cur||!T.G[T.cur]){T.cur='TEST';ch=true}if(ch){m.tal=T;metaSet(m)}return[m,T]}
function talCode(T){T=T||talStore()[1];if(S&&S.tal){for(const k in T.G)if((T.G[k].tv||[]).some(o=>o.vid===(S.vid||0)))return k}return T.cur}
talGet=function(){const[m,T]=talStore(),c=talCode(T),t=T.G[c];t.tv=(t.tv||[]).filter(o=>m.vs.some(v=>v.id===o.vid));return t};
talSet=function(o){const[m,T]=talStore();T.G[talCode(T)]=o;m.tal=T;metaSet(m);TALIMG=null;TALCACHE={};TALWD=null;TISK=null};
function talTvAll(){const[m,T]=talStore(),out=[];for(const k in T.G)for(const o of(T.G[k].tv||[]))if(m.vs.some(v=>v.id===o.vid))out.push(Object.assign({g:k},o));return out}
talIsTv=function(id){return talTvAll().some(t=>t.vid===id)};
wandTargets=function(){const cur=S.vid||0,ids=[0,...talTvAll().map(o=>o.vid)];return ids.filter(id=>id!==cur&&villages().some(v=>v.id===id))};
talJoin=function(code){code=String(code||'').trim().toUpperCase();const[m,T]=talStore();if(!T.G[code])return false;T.cur=code;m.tal=T;metaSet(m);TALIMG=null;TALWD=null;TISK=null;return true};
talLeave=function(){};
const talReal=()=>{const g=talGet().grp;return!!(g&&g.real)};

// Einmal neu starten (Finn, 19.12.): alle bisherigen Küstendörfer weg, sie hatten noch Gebäude aus dem Heimatdorf
function talResetOnce(){const m=metaGet();if(m.talRS)return;const ids=new Set();
 for(const v of m.vs)if(v.id!==0){const s=v.id===(S.vid||0)?S:vLoad(v.id);if(s&&s.tal)ids.add(v.id)}
 if(ids.has(S.vid||0)){try{switchVillage(0)}catch(e){}}if(ids.has(S.vid||0))return;
 const m2=metaGet();m2.vs=m2.vs.filter(v=>!ids.has(v.id));for(const id of ids){try{localStorage.removeItem(vKey(id))}catch(e){}}
 m2.wand=(m2.wand||[]).filter(w=>!ids.has(w.from)).map(w=>ids.has(w.to)?Object.assign(w,{to:0}):w);delete m2.tal;delete m2.brett;delete m2.tsend;m2.talRS=1;metaSet(m2);
 TALIMG=null;TALWD=null;TISK=null;if(ids.size){try{news(TLx('Die Nordküste startet neu: Die alten Küstendörfer sind abgebaut. Such dir einen Platz und gründe frisch.','The North Coast starts afresh: the old coastal villages are gone. Pick a plot and found a new one.'))}catch(e){}try{save();updHud()}catch(e){}}}
try{if(S&&!window.VISIT)talResetOnce()}catch(e){}
{const o=restore;restore=function(){const r=o.apply(this,arguments);try{if(!window.VISIT)setTimeout(()=>{try{talResetOnce()}catch(e){}},0)}catch(e){}return r}}

// ---------- 6.65 (Finn): feste Preise je Spieler, wachsen mit dem Spielstand ----------
// Jeder Preis = Küstentaler (fest) + Punkte daheim (× Fortschritt PF, an der Kate daheim geankert).
// Mitspieler sind in beide Richtungen günstiger als der Händler: Verkauf an Spieler bringt mehr, Kauf bei Spielern kostet weniger.
// Wer weit ist, bekommt beim Verkauf viele Punkte; wer am Anfang steht, kauft für wenig. Punkte daheim aus Verkäufen: gedeckelt pro Woche über alle Gruppen.
function PF(){const h=(S.vid||0)===0?S:vLoad(0),kp=h&&h.kateP;return kp?Math.max(1,kp/BT.kate.cost):S&&S.talKP?Math.max(1,S.talKP/BT.kate.cost):1}
const PR={pcSell:[4,1.2],plSell:[6,1.8],plBuy:[7,2],pcBuy:[10,3]};
function price(k,kind,n){const v=RES[k].v,[a,b]=PR[kind];n=n||1;return{kt:Math.round(a*v)*n,hp:Math.round(b*v*PF()*10)/10*n}}
const prTxt=p=>`${p.kt} ${TLx('Taler','thalers')} + ${fmtP(Math.round(p.hp*10)/10)} ${TLx('Pkt. daheim','home pts')}`;
function sellCap(){return Math.round(BT.kate.cost*PF())}
function sellLeft(){const m=metaGet(),w=Math.floor(gNow()/168),q=m.hsell;return Math.max(0,Math.round((sellCap()-(q&&q.w===w?q.n:0))*10)/10)}
function homeAdd(n){if((S.vid||0)===0){S.pts=Math.round((S.pts+n)*10)/10}else{const h=vLoad(0);if(!h)return;h.pts=Math.round(((+h.pts||0)+n)*10)/10;vStore(h)}THP=null}
function homeEarn(n){const got=Math.min(n,sellLeft());if(got<=0)return 0;homeAdd(got);const m=metaGet(),w=Math.floor(gNow()/168);m.hsell={w,n:Math.round(((m.hsell&&m.hsell.w===w?m.hsell.n:0)+got)*10)/10};metaSet(m);return got}
function sellNow(k,n){if(!S.tal||!RES[k]||!RES[k].tal)return null;n=Math.min(n|0,Math.floor(S.res[k]||0));if(n<1)return null;const p=price(k,'pcSell',n);S.res[k]-=n;S.pts+=p.kt;const hp=homeEarn(p.hp);save();metaTouch();updHud();return{kt:p.kt,hp}}
function buyNow(k,n){if(!S.tal||!RES[k])return null;const p=price(k,'pcBuy',n);if(S.pts<p.kt||talHomePts()<p.hp)return null;if(!talHomePay(p.hp))return null;S.pts-=p.kt;S.res[k]=(S.res[k]||0)+n;save();metaTouch();updHud();return p}
{const st=document.createElement('style');st.textContent='@media (max-width:480px){#mC .opt:has(>[data-sell]),#mC .opt:has(>[data-buy]),#mC .opt:has(>[data-rbok]){grid-template-columns:minmax(0,1fr)!important}}';document.head.appendChild(st)}// 6.79: schmale Handys: Preis unter die Ware statt in eine zerquetschte Spalte
function sellModal(){const ks=BGOODS.filter(k=>(S.res[k]||0)>=1),stand=S.b.some(b=>b.type==='tauschstand'&&built(b)),left=sellLeft();
 let h=`<h1>${TLx('Handel am Tauschstand','Trading at the stall')}</h1><p>${TLx(`Feste Preise, passend zu deinem Spielstand. Beim <b>Händler</b> geht es immer, bei <b>Mitspielern</b> am Aushangbrett ist es in beide Richtungen günstiger. Punkte daheim aus Verkäufen gibt es diese Woche noch <b>${fmtP(left)} von ${fmtP(sellCap())}</b>, für alle Gruppen zusammen.`,`Fixed prices that match your progress. The <b>trader</b> always buys and sells; with <b>fellow players</b> at the notice board it is cheaper both ways. Home points from sales left this week: <b>${fmtP(left)} of ${fmtP(sellCap())}</b>, for all groups together.`)}</p>`;
 if(!stand)h+=`<p><b>${TLx('Handeln geht am Tauschstand. Bau zuerst einen.','Trading happens at the trading stall. Build one first.')}</b></p>`;
 else{h+=`<h3>${TLx('An den Händler verkaufen','Sell to the trader')}</h3>`;if(!ks.length)h+=`<p>${TLx('Im Lager liegt nichts zum Verkaufen.','Nothing to sell in store.')}</p>`;
  for(const k of ks){const a=Math.floor(S.res[k]),n=Math.min(5,a);h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(rn(k))}</b><span>${a} ${TLx('im Lager','in store')} · ${TLx('Mitspieler zahlen','players pay')} ${prTxt(price(k,'plSell',n))}</span></div><button class="btn" data-sell="${k},${n}">${n} → ${prTxt(price(k,'pcSell',n))}</button></div>`}
  h+=`<h3>${TLx('Beim Händler kaufen','Buy from the trader')}</h3>`;for(const k of BGOODS){const p=price(k,'pcBuy',5),can=S.pts>=p.kt&&talHomePts()>=p.hp;h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(rn(k))}</b><span>${TLx('bei Mitspielern','from players')} ${prTxt(price(k,'plBuy',5))}</span></div><button class="btn light" data-buy="${k},5"${can?'':' disabled'}>5 ${TLx('für','for')} ${prTxt(p)}</button></div>`}}
 h+=`<div class="row"><button class="btn light" data-brett>${TLx('Zum Aushangbrett','Notice board')}</button><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`;modal(h)}
