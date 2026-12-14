// Ein Teil des Bootspreises geht an den Bootsbauer im Dorf
function bbIncome(p){const bb=S.b.filter(x=>x.type==='bootsbauer'&&built(x)&&!x.dec)[0];if(bb){bb.pend=Math.min(cap(bb),(bb.pend||0)+p*.4)}}

// ---------- Ansichten ----------
function fishBoatHtml(b){const P=bplan(dayNow()),o=P.fish[b.id]||{small:[],big:[],seats:0,crew:0},sh=shedsOf(b),big=b.big||0,d=DB(b),st=stegsAll(),tot=st.reduce((s,x)=>s+berthsOf(x),0);
 let h=`<p>Jeder Fischer braucht einen Platz im Boot. Ruderboote stehen in einem <b>Bootsverschlag</b> bei der Fischerei. Morgens fahren die Fischer vom Steg hinaus. Im Winter nur aufs Meer, denn der Fluss ist zugefroren, und der Fang ist kleiner.</p>`;
 h+=`<div class="kasse"><b>Heute: ${o.seats} von ${o.crew} Fischern haben ein Boot</b><p>${sh.length} ${sh.length===1?'Ruderboot':'Ruderboote'}${big?` · ${big} ${big===1?'Kutter':'Kutter'} (je ${BIGCREW} Leute, liegt fest am Steg)`:''} · Liegeplätze an allen Stegen: ${tot}.${iced()?' Gerade ist Winter: nur aufs Meer, weniger Fang.':''}</p></div>`;
 const noB=o.small.filter(x=>!x.berth&&x.pid===null).length;if(!st.length)h+='<p style="color:var(--acc)">Es gibt noch keinen Steg. Ohne Steg können die Boote nirgends ablegen.</p>';
 else if(!iced()&&o.seats<o.crew&&o.crew<=sh.length+big*BIGCREW)h+='<p style="color:var(--acc)">Am Steg ist kein Platz mehr frei. Verlängere den Steg oder baue einen weiteren.</p>';
 h+='<div class="row" style="margin:6px 0">';if(sh.length+big*BIGCREW<d.slots)h+=`<button class="btn" data-shed${smallBuilder()?'':' disabled'}>Bootsverschlag mit Boot · ${shedPrice()}</button>`;
 if(big<1)h+=`<button class="btn light" data-bigboat${bigOK()?'':' disabled'}>Kutter bestellen · ${bigPrice()}</button>`;h+='</div>';
 if(!smallBuilder())h+='<p>Boote baut der Bootsbauer. Er braucht mindestens eine Person.</p>';
 if(big<1)h+=`<p>Ein <b>Kutter</b> fasst ${BIGCREW} Fischer und belegt zwei Liegeplätze. ${bigOK()?'Der Bootsbauer kann ihn bauen.':`Geht ab ${BIGPOP} Einwohnern, wenn beim Bootsbauer mindestens zwei Leute arbeiten.`}</p>`;
 if(sh.length)h+=`<div class="row" style="margin:6px 0"><button class="btn light" data-shedsell>Letzten Verschlag verkaufen · +${Math.round(shedPrice()*.3)}</button></div>`;
 return h}
function stegHtml(b){const P=bplan(dayNow()),a=P.free.get(b.id)||[],used=a.filter(Boolean).length,n=berthsOf(b),lev=b.lev||0;
 const lab=t=>{if(!t)return'frei';const f=byId(+t.slice(1).split('_')[0]),k=t[0];return k==='B'?'Kutter':k==='R'?'Leihboot':'Ruderboot'+(f?'':'')};
 let h=`<div class="kasse"><b>Liegeplätze: ${used} von ${n} belegt</b><p>${a.map((t,i)=>`${i+1}: ${lab(t)}`).join(' · ')}</p></div><p>Boote legen am nächsten Steg mit freiem Platz an. Ein Kutter braucht zwei Plätze hintereinander.</p>`;
 if(lev<STEGMAX)h+=`<div class="row"><button class="btn" data-stegx>Steg verlängern (+2 Plätze) · ${stegXPrice(b)}</button></div>`;else h+='<p>Länger geht dieser Steg nicht. Baue einfach einen weiteren.</p>';return h}
function rentHtmlB(b){const n=b.rb||0,u=rentUsable(b),cap=4;let h=`<div class="kasse"><b>Leihboote: ${n} · am Steg: ${u}</b><p>Ohne Boot mit Liegeplatz kommt niemand, mit zwei Booten läuft der Verleih voll. Im Winter ist geschlossen.</p></div>`;
 if(!stegsAll().length)h+='<p style="color:var(--acc)">Es gibt noch keinen Steg.</p>';else if(u<n)h+='<p style="color:var(--acc)">Am Steg fehlen Liegeplätze. Verlängere den Steg oder baue einen weiteren.</p>';
 h+='<div class="row">';if(n<cap)h+=`<button class="btn" data-rboat${smallBuilder()?'':' disabled'}>Leihboot kaufen · ${rboatPrice()}</button>`;if(n)h+=`<button class="btn light" data-rboatsell>Ein Boot verkaufen · +${Math.round(rboatPrice()*.3)}</button>`;h+='</div>';if(!smallBuilder())h+='<p>Boote baut der Bootsbauer.</p>';return h}
{const o=meetInfo;meetInfo=function(b){return(b.type==='bootsverleih'?rentHtmlB(b):'')+o(b)}}
{const o=meetBonus;meetBonus=function(){let s=0;for(const b of S.b){const d=DB(b);if(d.kind!=='meet'||d.ground||!built(b))continue;s+=.05*meetW(b)}return Math.min(.3,s)}}
// Klicks
function boatClick(G){let x;const b=byId(roomB);if(x=G('[data-gshed]')){const hb=byId(+x.dataset.gshed);if(hb){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='shed';SHP={b:hb.id,at:null,g:1};focusB(hb,1.3);shedBar()}return true}
 if(G('[data-shed]')){if(b&&(b.type==='fischerei'||b.type==='flusshafen'))shedStart(b);return true}
 if(G('[data-bigboat]')){if(!b||!bigOK()||(b.big||0)>=1)return true;if(!pay(bigPrice()))return true;bbIncome(bigPrice());b.big=(b.big||0)+1;BPLAN.key='';toast('Der Kutter ist fertig und liegt am Steg.');news(`Der Bootsbauer hat einen Kutter für die ${DB(b).n} gebaut.`);save();rerender();return true}
 if(G('[data-shedsell]')){if(!b)return true;const sh=shedsOf(b);if(!sh.length)return true;const y=sh[sh.length-1];b.yard.splice(b.yard.indexOf(y),1);S.pts+=Math.round(shedPrice()*.3);BPLAN.key='';toast('Verschlag und Boot verkauft.');updHud();save();rerender();return true}
 if(G('[data-stegx]')){if(!b||b.type!=='steg'||(b.lev||0)>=STEGMAX)return true;if(!pay(stegXPrice(b)))return true;b.lev=(b.lev||0)+1;BPLAN.key='';toast('Der Steg ist länger: zwei Liegeplätze mehr.');save();rerender();return true}
 if(G('[data-rboat]')){if(!b||b.type!=='bootsverleih'||(b.rb||0)>=4)return true;if(!pay(rboatPrice()))return true;bbIncome(rboatPrice());b.rb=(b.rb||0)+1;BPLAN.key='';toast('Neues Leihboot am Steg.');save();rerender();return true}
 if(G('[data-rboatsell]')){if(!b||!(b.rb>0))return true;b.rb--;S.pts+=Math.round(rboatPrice()*.3);BPLAN.key='';toast('Leihboot verkauft.');updHud();save();rerender();return true}
 return false}
for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);boatClick(G)});
{const o=bldPanel;bldPanel=function(){o();const b=byId(roomB);if(b&&b.type==='steg'&&panel==='bld'){const el=document.createElement('div');el.innerHTML=stegHtml(b);$('pB').insertBefore(el,$('pB').children[1]||null)}}}

// ---------- Vor jedem Kauf und Verkauf kurz nachfragen ----------
const CF_BUY='[data-anim],[data-pet],[data-wup],[data-clup],[data-dec],[data-train],[data-split="1"],[data-wlbump],[data-offer="1"],[data-ordpay],[data-exp],[data-reopen],[data-bigboat],[data-stegx],[data-rboat],[data-brup],[data-up],[data-rebuild],[data-fwup],[data-dogbuy],[data-jwadd],#rbuyOK';
const CF_SELL='[data-arem],[data-irem],[data-petrem],[data-yrem],[data-shedsell],[data-rboatsell],[data-hsrem],[data-fencerem],[data-dogsell]';
let CFOK=false,CFT=null;
function cfAsk(txt,fn){let o=$('cfm');if(!o){o=document.createElement('div');o.id='cfm';o.innerHTML='<div class="pan" style="max-width:min(380px,90vw);padding:14px 16px"><p id="cfT" style="margin:0 0 12px"></p><div class="row" style="margin:0;justify-content:flex-end"><button class="btn light" id="cfN">Abbrechen</button><button class="btn" id="cfY">Ja</button></div></div>';
  o.style.cssText='position:fixed;inset:0;z-index:2500;display:flex;align-items:center;justify-content:center;background:rgba(20,16,32,.45)';document.body.appendChild(o);
  $('cfN').onclick=()=>{o.hidden=true;o.style.display='none';CFT=null};$('cfY').onclick=()=>{o.hidden=true;o.style.display='none';const f=CFT;CFT=null;if(f)f()}}
 $('cfT').innerHTML=txt;CFT=fn;o.hidden=false;o.style.display='flex'}
function cfLabel(el,sell){const row=el.closest('.opt,.slot,.kasse,.it,div');let nm='';if(el.id==='rbuyOK'){nm=$('mT')&&$('rbuy')?($('rbuy').querySelector('b')||{}).textContent||'':''}
 const b=row&&row.querySelector&&row.querySelector('b');nm=nm||(b?b.textContent:'');const bt=el.textContent.trim();return`${sell?'Wirklich verkaufen':'Wirklich kaufen'}?<br><b>${esc(nm||bt)}</b>${nm&&bt?` · ${esc(bt)}`:''}`}
addEventListener('click',e=>{if(CFOK||window.VISIT)return;const t=e.target;if(!t.closest||t.closest('#cfm'))return;
 const ok=t.closest('#mOK');if(ok&&(mode==='hdprev'&&HDPV||mode==='yard'&&YPL&&!YPL.kmv&&(YPL.fence&&!YPL.fedit||YPL.klo!=null||YPL.t&&YPL.at))){e.stopImmediatePropagation();e.preventDefault();cfAsk(`Wirklich kaufen?<br><b>${esc($('mT').textContent)}</b>`,()=>{CFOK=true;try{$('mOK').click()}finally{CFOK=false}});return}
 const el=t.closest(CF_BUY+','+CF_SELL);if(!el||el.disabled)return;
 if(el.id==='rbuyOK'&&typeof RREM!=='undefined'&&RREM){}
 const sell=el.matches(CF_SELL)||el.id==='rbuyOK'&&typeof RREM!=='undefined'&&!!RREM;e.stopImmediatePropagation();e.preventDefault();
 const attrs=[...el.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}${a.value?`="${CSS.escape(a.value)}"`:''}]`).join(''),sel=el.id?'#'+el.id:attrs;
 cfAsk(cfLabel(el,sell),()=>{const e2=(sel&&document.querySelector(sel))||el;CFOK=true;try{e2.click()}finally{CFOK=false}})},true);

// Offene Ansichten einmal pro Spieltag auffrischen (Wartezeiten, Kassen, Verfall)
let LDAY=-1;setInterval(()=>{const d=Math.floor(gNow()/24);if(d===LDAY)return;const first=LDAY<0;LDAY=d;if(first||window.TUT)return;
 try{if(!$('room').hidden&&roomB&&typeof RD0!=='undefined'&&!RD0&&!RPREV&&!UPREV&&!RREM)renderRoomSide();if(panel&&panel!=='bauen'&&!mode)renderPanel()}catch(e){}},4000);

// ===================== Flusshafen: Schiffer fahren flussab zum Meer, heben die Gewerbe im Umkreis =====================
const HB_R=10,HB_PER=.07,HB_MAX=.2,HB_RF=[.5,.7,.85,1];
const HB_NO=new Set(['schule','kindergarten','pfarrhaus','arzt','post','abriss','zeitung','bootsbauer','flusshafen']);
const hbSells=b=>{const d=DB(b);return d.kind==='work'&&d.rate>0&&!HB_NO.has(b.type)};
const hbCenter=b=>[b.x+DB(b).w/2,b.y+DB(b).h/2];
// Schiffer heute: wer arbeitet und ein Boot im Verschlag hat
function hbCrew(b,dow){const sh=shedsOf(b);if(!sh.length||b.dec||!built(b))return[];const cs=careStay(dow);return workers(b).filter(p=>worksOn(p,dow,cs)).sort((a,c)=>a.id-c.id).slice(0,sh.length)}
function hbBoost(b,dow){if(iced()||!hbSells(b))return null;let best=null;const c=hbCenter(b);
 for(const h of S.b){if(h.type!=='flusshafen'||!built(h)||h.dec)continue;const hc=hbCenter(h);if(Math.hypot(hc[0]-c[0],hc[1]-c[1])>HB_R)continue;const k=hbCrew(h,dow).length;if(!k)continue;
  const v=Math.min(HB_MAX,HB_PER*k*(HB_RF[h.rl||0]+HB_RF[b.rl||0])/2);if(!best||v>best.v)best={v,k,h}}return best}
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m)return r;const bo=hbBoost(b,dow==null?dayNow()%7:dow);if(bo&&bo.v>0){r.m*=1+bo.v;r.f.push(`Flusshafen (${bo.k} ${bo.k===1?'Boot':'Boote'}): +${Math.round(bo.v*100)} %`)}return r}}
// Weg flussab: über Fluss und Meer bis zum Kartenrand, Meer bevorzugt, dann ein Stück darüber hinaus
const HBP=new Map();
function hbPath(b){const k=b.id+':'+b.x+','+b.y+':'+GX0+','+GY0+','+GW+','+GH;if(HBP.has(k))return HBP.get(k);const d=DB(b);let s=null;
 for(let j=-1;j<=d.h&&s==null;j++)for(let i=-1;i<=d.w;i++){const x=b.x+i,y=b.y+j;if(inMap(x,y)&&(TT[ix(x,y)]===1||TT[ix(x,y)]===3)){s=ix(x,y);break}}
 if(s==null){HBP.set(k,null);return null}const prev=new Map([[s,-1]]),q=[s];let best=null,bs=-1;
 const edge=i=>{const x=tX(i),y=tY(i);return x===GX0||y===GY0||x===GX0+GW-1||y===GY0+GH-1};
 while(q.length&&prev.size<6000){const c=q.shift();if(edge(c)){const sc=TT[c]===4?2:1;if(sc>bs){bs=sc;best=c;if(sc===2)break}}const x=tX(c),y=tY(c);for(const[a,bb]of NB){const nx=x+a,ny=y+bb;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev.has(n)||!WET(n))continue;prev.set(n,c);q.push(n)}}
 if(best==null){HBP.set(k,null);return null}const p=[];for(let c=best;c!==-1;c=prev.get(c))p.push([tX(c)+.5,tY(c)+.5]);p.reverse();
 const e=p[p.length-1],ex=tX(best),ey=tY(best),dx=ex===GX0?-1:ex===GX0+GW-1?1:0,dy=dx?0:ey===GY0?-1:1;for(let m=1;m<=4;m++)p.push([e[0]+dx*m,e[1]+dy*m]);HBP.set(k,p);return p}
const pathLen=p=>{let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L};
// Fahrplan: ab 8:30 flussab, draußen auf dem Meer verkaufen, gegen Nachmittag zurück
function hbTimes(b){const p=hbPath(b);if(!p)return null;const du=clamp(pathLen(p)/9,.6,2.4);return{p,a:8.3,b:8.3+du,c:15.4-du,d:15.4}}
function harborBoats(b){const sh=shedsOf(b),g=gNow(),h0=g%24,day=Math.floor(g/24),dow=day%7,crew=iced()?[]:hbCrew(b,dow),T=hbTimes(b),res=[];const wp=T?T.p[0]:null;
 for(let i=0;i<sh.length;i++){const s=sh[i],shp=[s.x+.5,s.y+.5],who=crew[i],h=h0-i*.12;if(!who||!T||badWx(g)&&h<8.3){res.push({i,pos:shp,shed:1});continue}let pos=shp,shed=0,carry=0,out=0,gone=0;
  if(h<7.95){pos=shp;shed=1}else if(h<8.3){pos=lerp(shp,wp,(h-7.95)/.35);carry=1}
  else if(h<T.b){pos=alongPath(T.p,(h-T.a)/(T.b-T.a));out=1}else if(h<T.c){gone=1;pos=T.p[T.p.length-1]}
  else if(h<T.d){pos=alongPath(T.p,1-(h-T.c)/(T.d-T.c));out=1}else if(h<T.d+.4){pos=lerp(wp,shp,(h-T.d)/.4);carry=1}else{pos=shp;shed=1}
  res.push({i,pos,shed,carry,out,gone,pid:who.id})}return res}
function drawRiverBoat(c,x,y,t,k,crew){const bob=Math.sin(t*2+k)*1.1;c.save();c.translate(x,y+bob);el(c,0,4,17,4,'rgba(255,255,255,.35)',false);hull(c,0,0,'#7a5a3a','#c9a46a');
 box(c,isoP(4,-4),-.12,-.12,.12,.12,0,6,'#c9a46a','#a8784e','#8a5a38');box(c,isoP(-2,-3),-.1,-.1,.1,.1,0,5,'#d8c49a','#b8a47a','#98845a');if(crew)heads(c,[-9],-5,'#3a3640');c.restore()}
{const o=boatObs;boatObs=function(ob,t,vis){o(ob,t,vis);for(const b of S.b){if(b.type!=='flusshafen'||!built(b))continue;for(const bo of harborBoats(b)){if(bo.shed||bo.gone)continue;if(vis&&!vis(bo.pos[0],bo.pos[1],60))continue;const wc=W2(...bo.pos);ob.push([bo.pos[0]+bo.pos[1]+(bo.carry?.3:0),()=>drawRiverBoat(ctx,wc[0],wc[1]-(bo.carry?6:0),t,bo.i,bo.out?1:0)])}}}}
// Schiffer: morgens zum Verschlag, während der Fahrt unterwegs (im Boot gezeichnet), danach normal im Hafen
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||!p.job||r.key!=='w'+p.job)return r;const b=byId(p.job);if(!b||b.type!=='flusshafen')return r;
 const hb=harborBoats(b).find(q=>q.pid===p.id);if(!hb)return r;const h=g%24,T=hbTimes(b),s=shedsOf(b)[hb.i];if(!T||!s)return r;
 if(h<7.95)return{key:'hh'+b.id+'_'+hb.i,tile:[s.x,s.y]};if(h<T.d+.4)return{key:'hs'+b.id,tile:b.ent,hide:true};return r}}
function harborHtml(b){const dow=dayNow()%7,crew=hbCrew(b,dow),c=hbCenter(b),sh=shedsOf(b),T=hbTimes(b);
 const near=S.b.filter(x=>x!==b&&built(x)&&hbSells(x)&&Math.hypot(hbCenter(x)[0]-c[0],hbCenter(x)[1]-c[1])<=HB_R);
 let h=`<div class="kasse"><b>${iced()?'Der Fluss ist zugefroren':crew.length?`Heute fahren ${crew.length} ${crew.length===1?'Boot':'Boote'}`:'Heute fährt kein Boot'}</b>`;
 h+=`<p>Die Schiffer bringen Waren der Gewerbe bis ${HB_R} Felder im Umkreis flussab zum Meer. Jedes fahrende Boot bringt dort ${Math.round(HB_PER*100)} % mehr, mit guten Wegen voll, mit Trampelpfaden nur halb. Höchstens +${Math.round(HB_MAX*100)} %. Selbst verdient der Hafen nichts.</p>`;
 h+=`<p><b>Weg zum Hafen:</b> ${LVL[b.rl||0]||'keiner'}. ${(b.rl||0)<3?'Ein besserer Weg erhöht den Zuschlag.':'Bestens angebunden.'}</p>`;
 if(!T)h+=`<p style="color:var(--acc)">Vom Hafen führt kein Wasserweg zum Kartenrand.</p>`;else h+=`<p><b>Fahrplan:</b> ab halb neun flussab, zurück gegen ${Math.floor(T.d)}:${String(Math.round(T.d%1*60)).padStart(2,'0')} Uhr. Bei Sturm bleiben die Boote liegen.</p>`;
 h+=`<p><b>Boote:</b> ${sh.length} von ${slotsOf(b)}. ${sh.length<workers(b).length?'Nicht alle Schiffer haben ein Boot.':''}</p>`;
 h+=gshedOf(b)?'<p><b>Gästeschuppen:</b> steht. Außer im Winter kommen Gäste auch mit dem Boot den Fluss herauf.</p>':`<p><b>Gästeschuppen:</b> Mit einem Schuppen für fremde Boote kommen öfter Gäste, außer im Winter. <button class="btn light mini" data-gshed="${b.id}">Bauen · ${gshedPrice()}</button></p>`;
 if(near.length){h+='<h3>Gewerbe im Umkreis</h3>';for(const x of near){const bo=hbBoost(x,dow);h+=`<div class="lt">${esc(DB(x).n)} · ${LVL[x.rl||0]||'ohne Weg'} · ${bo&&bo.h===b?'+'+Math.round(bo.v*100)+' %':bo?'über einen anderen Hafen':'gerade kein Zuschlag'}</div>`}}else h+='<p>Im Umkreis gibt es noch keine Gewerbe, die verkaufen.</p>';
 return h+'</div>'}
function harborBoatHtml(b){const sh=shedsOf(b);let h=`<p>Jeder Schiffer braucht ein Boot. Es steht in einem Bootsverschlag am Hafen. Einen Steg braucht der Flusshafen nicht.</p><h3>Bootsverschläge (${sh.length} von ${slotsOf(b)})</h3>`;
 h+=`<div class="row" style="margin:0">${sh.length<slotsOf(b)?`<button class="btn" data-shed>Verschlag mit Boot aufstellen · ${shedPrice()}</button>`:''}${sh.length?`<button class="btn light" data-shedsell>Einen verkaufen</button>`:''}</div>`;return h}

// ===================== Brände und freiwillige Feuerwehr =====================
const FW_LV=[{n:'Eimerkette',m:.45,p:0},{n:'Handdruckspritze',m:.65,p:120},{n:'Schlauchwagen',m:.85,p:220},{n:'Pferdespritze',m:1,p:360}],FW_MAX=10;
const FIRE_RISK=new Set(['schmiede','baecker','brauerei','koehler','raeucherei','toepfer','apotheke','gasthaus','saege']);
const fwB=()=>S.b.find(b=>b.type==='feuerwehr'&&built(b));
const fwMem=b=>b?(b.mem||[]).map(id=>S.p.find(p=>p.id===id)).filter(p=>p&&!p.kid&&!p.sick):[];
function fwEff(){const b=fwB();if(!b)return 0;return Math.min(1,fwMem(b).length/6)*FW_LV[b.fwl||0].m}
// Wer darf mitmachen? Erwachsene bis 60, keine Alleinerziehenden mit Kindern bis 6
function fwWhyNot(p){if(p.kid||isTeen(p))return'zu jung';if(ageOf(p)>=60||p.retired)return'zu alt';const h=byId(p.home);if(h){const hh=aptMem(h,p.apt||0),kids=hh.filter(k=>k.kid&&ageFr(k)<CAREMAX&&(k.fth===p.id||k.mth===p.id||kin(p,k))),partner=p.partner&&hh.some(q=>q.id===p.partner);if(kids.length&&!partner)return'allein mit kleinen Kindern';}return''}
const canBurn=b=>{const d=DB(b);return built(b)&&!b.dec&&(d.kind==='house'||d.kind==='work'&&b.type!=='feuerwehr'||d.kind==='meet'&&!d.plaza&&!d.open&&!d.ground)&&!['koppel','feld','friedhof','rennbahn','unterstand','steg'].includes(b.type)};
const rebuildCost=b=>Math.round(costOf(b.type)*(.2+.6*(b.burn||0)));
// Täglich: sehr selten bricht irgendwo Feuer aus (höchstens ein Brand alle 30 Tage)
function fireDay(day){fireRun(day*24);if(window.TUT||S.fire||pop()<15)return;if(day-(S.lastFire||-999)<30)return;const bs=S.b.filter(canBurn);if(bs.length<6)return;
 for(const b of bs){const p=(1/9000)*(SEA===0?1.6:1)*(FIRE_RISK.has(b.type)?2:1);if(rnd()>=p)continue;fireStart(b,day);break}}
