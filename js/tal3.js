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
function talMig(){talKPsync();if(S&&S.tal&&!S.tal2){S.pts=TALSTART;S.tal2=1;delete S.talB}}
// costOf im Küstendorf: Küstentaler = normaler Preis; der Heimat-Anteil kommt über talHomeCost dazu
{const o=reqMsg;reqMsg=function(t){const m=o(t);if(m||!(S&&S.tal))return m;const n=talHomeCost(t),h=talHomePts();return h<n?TLx(`daheim fehlen noch ${Math.ceil(n-h)} Punkte`,`your home village still needs ${Math.ceil(n-h)} points`):''}}
// 6.85 (Finn): Der Anfänger-Rabatt fällt an der Küste kleiner aus (15 % statt 40 %, beide laufen bis 30 Einwohner aus). Nur Küstentaler, der Heimat-Anteil bleibt.
const TALEF=n=>n>=30?1:.85+.15*Math.max(0,n-4)/26;
{const o=costOf;costOf=function(t){const c=o.apply(this,arguments);if(!(S&&S.tal))return c;const n=pop();return Math.round(c/EF0(n)*TALEF(n))}}
// 6.98 (Finn): Blockhütte → Kapitänshaus ausbauen, wie daheim Preisunterschied + 25 %, in Küstentalern und daheim. Leute und Möbel bleiben (doUpgrade, haus.js).
UPG.talhuette='talkapitaen';const talUpg=b=>!!(b&&S.tal&&b.type==='talhuette');
{const o=upgInfo;upgInfo=function(b){if(!talUpg(b))return o(b);const to=UPG[b.type],r={to,why:'',res:{},miss:[],c:0,hc:0,fit:upgFit(b)};
 r.c=Math.round(Math.max(0,costOf(to)-costOf(b.type))*1.25);r.hc=Math.max(1,Math.round(Math.max(0,talHomeCost(to)-talHomeCost(b.type))*1.25));const h=talHomePts();
 if(!built(b)||b.burn)r.why=TLx('Erst wenn das Haus fertig ist.','Only when the house is finished.');else if(b.dec)r.why=TLx('Erst das Haus ausbessern.','Repair the house first.');else if(pop()<BT[to].u)r.why=TLx(`Ab ${BT[to].u} Einwohnern im Küstendorf.`,`From ${BT[to].u} inhabitants in the coastal village.`);else if(h<r.hc)r.why=TLx(`Daheim fehlen noch ${Math.ceil(r.hc-h)} Punkte.`,`Your home village still needs ${Math.ceil(r.hc-h)} points.`);return r}}
{const o=doUpgrade;doUpgrade=function(b){if(!talUpg(b))return o(b);const u=upgInfo(b);if(!u||u.why||!o(b))return false;talHomePay(u.hc);return true}}// erst ausbauen, dann daheim zahlen: doUpgrade prüft den Preis noch einmal
{const o=hausBox;hausBox=function(b){if(!talUpg(b))return o(b);if(window.VISIT)return'';const u=upgInfo(b);return`<h3>${TLx('Haus','House')}</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${TLx('Ausbauen: Kapitänshaus','Extend: captain’s house')}</b><span>${TLx('Platz für 5 statt 3, mit Stube und Kammer.','Room for 5 instead of 3, with parlour and bedroom.')} ${u.why?`<b style="color:var(--acc)">${esc(u.why)}</b>`:TLx(`${u.c} Küstentaler + ${u.hc} Punkte daheim.`,`${u.c} coast thalers + ${u.hc} home points.`)}</span></div><button class="btn mini" data-tupg${u.why||S.pts<u.c?' disabled':''}>${u.why?'—':u.c}</button></div>`}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-tupg]');if(!x||window.VISIT)return;const b=byId(roomB);if(!talUpg(b))return;e.stopPropagation();const u=upgInfo(b);if(!u||u.why)return;
 cfAsk(TLx(`Blockhütte zum <b>Kapitänshaus</b> ausbauen? Kostet <b>${u.c}</b> Küstentaler und <b>${u.hc}</b> Punkte daheim. Die Bewohner und Möbel bleiben.`,`Extend the log cabin into a <b>captain’s house</b>? Costs <b>${u.c}</b> coast thalers and <b>${u.hc}</b> home points. Residents and furniture stay.`),()=>{if(doUpgrade(b)){toast(TLx('Der Ausbau hat begonnen.','Construction has started.'));rerender()}})},true);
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
const TOAK=[48,TALP+64],TFALL=[104,21.5];// Mitte des Regenbogens: im Tal vor der Schlucht, damit er den Wasserfall einrahmt und nicht im Fels steckt
{const o=TALOB;TALOB=function(ob,vis,det,SN,t){o(ob,vis,det,SN,t);try{const o2=S.tal,inOwn=(x,y)=>x>=GX0&&y>=GY0&&x<GX0+GW&&y<GY0+GH;
 {const x=TOAK[0]-o2.ox,y=TOAK[1]-o2.oy;if(!inOwn(x,y)&&vis(x,y,200)){const c=W2(x+.5,y+.5);ob.push([x+y,()=>drawOak(ctx,c[0],c[1],2.3,.5,det)])}}
 // 6.89 (Finn): großer Bogen über dem Fluss vor der Schlucht, nur bei Tag. Die Füße laufen im Dunst aus, Bäume und Häuser davor verdecken ihn.
 {const x=TFALL[0]-o2.ox,y=TFALL[1]-o2.oy,h=gNow()%24,day=clamp(Math.min((h-6.5)/1.5,(19-h)/1.5),0,1);if(day>0&&vis(x,y,420)){const c=W2(x+.5,y+.5);ob.push([x+y+1,()=>{const R=200,w=7,C=['224,72,62','240,160,48','246,224,90','92,184,92','74,144,217','122,90,208'];ctx.save();ctx.globalAlpha=day*(.5+.08*Math.sin(t*.4));ctx.lineCap='butt';ctx.lineWidth=w+.6;
  C.forEach((k,i)=>{const r=R-i*w,g=ctx.createLinearGradient(0,c[1]-R,0,c[1]);g.addColorStop(0,`rgba(${k},1)`);g.addColorStop(.55,`rgba(${k},.85)`);g.addColorStop(1,`rgba(${k},0)`);ctx.strokeStyle=g;ctx.beginPath();ctx.ellipse(c[0],c[1],r,r*.92,0,Math.PI,Math.PI*2);ctx.stroke()});ctx.restore()}])}}}catch(e){}}}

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
// Ausbau nur über das Kontor: Fischmarkt, Lagerhaus, Hafenkran, Schiffswerft. Jedes Stück kostet Küstentaler + Punkte daheim und macht das Kontor einträglicher.
Object.assign(BT,{
 hafenkontor:{n:'Hafenkontor',kind:'work',w:3,h:2,job:['Hafenmeister','Hafenmeisterin'],slots:2,min:1,rate:2.0,cost:0,u:0,tal:1,hafen:1,d:'Das Herz deines kleinen Hafens: Hier legen die Fähren an, hier wird jede Fracht aufgeschrieben. Über das Kontor baust du den Hafen aus.'},
 fischmarkt:{n:'Fischmarkt',kind:'work',w:2,h:2,job:['Fischhändler','Fischhändlerin'],slots:2,min:1,rate:1.9,cost:90,u:0,tal:1,hafen:1,d:'Offener Stand am Steg. Was die Boote frühmorgens bringen, ist mittags verkauft.'},
 lagerhaus:{n:'Lagerhaus',kind:'work',w:3,h:2,job:['Lagerarbeiter','Lagerarbeiterin'],slots:2,min:1,rate:1.6,cost:140,u:0,tal:1,hafen:1,d:'Hoher Speicher mit Lastbalken unter dem Giebel. Mehr Platz für Fracht: Das Hafenkontor verdient mehr.'},
 hafenkran:{n:'Hafenkran',kind:'deco',w:1,h:1,cost:120,u:0,tal:1,hafen:1,d:'Hölzerner Tretradkran am Steg. Schwere Fracht geht schneller von Bord: Kontor und Lagerhaus verdienen mehr.'},
 bootswerft:{n:'Schiffswerft',kind:'work',w:3,h:2,job:['Bootsbauer','Bootsbauerin'],slots:3,min:1,rate:2.6,cost:200,u:0,tal:1,hafen:1,d:'Offener Schuppen mit Helling. Hier baut der Bootsbauer Fischerboote, Fähren und ab 25 Einwohnern auch deinen Dampfer.'}});
const HAFST=[['fischmarkt',0],['lagerhaus',8],['hafenkran',12],['bootswerft',16]];// [Gebäude, ab Einwohnern]
Object.assign(TALINT,{hafenkontor:'kontor',fischmarkt:'fischer',lagerhaus:'flusshafen',bootswerft:'bootsbauer'});
for(const k of['hafenkontor','fischmarkt','lagerhaus','bootswerft']){const a=TALINT[k];if(typeof WST!=='undefined'&&WST[a]&&!WST[k])WST[k]=WST[a];if(typeof CUST!=='undefined'&&CUST[a]&&!CUST[k])CUST[k]=CUST[a]}
const HAFNM={hafenkontor:'Harbour office',fischmarkt:'Fish market',lagerhaus:'Warehouse',hafenkran:'Harbour crane',bootswerft:'Shipyard'};
const hafN=k=>LANG==='en'?HAFNM[k]:BT[k].n;
// Steg dieses Küstendorfs in Dorf-Koordinaten (landseitiges Ende)
function hafAnchor(){if(!S.tal)return null;const c=S.tal.p%TALC,r=S.tal.p/TALC|0,hx=talHX(c);if(r)talRoads();return r?[hx-S.tal.ox,TPLAND[c]-S.tal.oy]:[hx-S.tal.ox,talCoastY(hx)-2-S.tal.oy]}
function hafTileOK(x,y){if(!inMap(x,y))return false;const k=ix(x,y);return!ELEV[k]&&!TT[k]&&!OCC[k]&&!ROAD[k]&&!BRIDGE[k]&&!(typeof yardAt==='function'&&yardAt(k))}
function hafSpot(type,near,maxR){near=[Math.round(near[0]),Math.round(near[1])];const best=[];for(let y=near[1]-maxR;y<=near[1]+maxR;y++)for(let x=near[0]-maxR;x<=near[0]+maxR;x++)for(let rot=0;rot<4;rot++){const d=DT(type,rot);let ok=true;
  for(let j=-1;j<=d.h&&ok;j++)for(let i=-1;i<=d.w;i++){const inn=j>=0&&i>=0&&j<d.h&&i<d.w;if(inn&&!hafTileOK(x+i,y+j)){ok=false;break}if(!inn&&inMap(x+i,y+j)&&OCC[ix(x+i,y+j)]){ok=false;break}}
  if(!ok||needOK(type,x,y,rot))continue;best.push([Math.hypot(x+d.w/2-near[0],y+d.h/2-near[1])+rot*.01,x,y,rot])}
 best.sort((a,b)=>a[0]-b[0]);
 for(const[,x,y,rot]of best.slice(0,60)){const d=DT(type,rot),keep=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){const k=ix(x+i,y+j);keep.push([k,TREE[k]]);TREE[k]=0}
  if(!canPlace(type,x,y,null,rot))return[x,y,rot];for(const[k,t]of keep)TREE[k]=t}return null}
function hafKontor(){return S.b.find(b=>b.type==='hafenkontor')}
function hafInit(){if(!S||!S.tal||window.VISIT||window.TUT&&!window.TUTK||hafKontor())return;const a0=hafAnchor();if(!a0)return;const r=S.tal.p/TALC|0;
 if(!inMap(a0[0],a0[1]+(r?-5:3))){try{expandMap(r?'ne':'sw',12)}catch(e){}}const a=hafAnchor();if(!inMap(a[0],a[1]))return;
 const sp=hafSpot('hafenkontor',[a[0]+2,a[1]+(r?2:-3)],9);if(!sp)return;const b=placeB('hafenkontor',sp[0],sp[1],sp[2]);b.done=now();b.dur=1;S.hafen={st:0};rebuildNet();TALIMG=null;TALWD=null}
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
// 6.91 (Finn): Hafengebäude setzt man selbst. Kontor und Bauliste führen auf die große Karte, bezahlt wird erst mit „Hier bauen“ (mOK in ui.js), Abbrechen kostet nichts.
// Fischmarkt, Kran und Werft stehen direkt am Meer (need:'coast'), das Lagerhaus höchstens HAFSEA Felder davon, alle höchstens HAFD Felder vom Kontor. Stehende Gebäude bleiben, die Regeln gelten erst beim Versetzen.
const HAFD=20,HAFSEA=5,HAFPL=t=>!!S&&!!S.tal&&HAFST.some(q=>q[0]===t);
function hafMid(){const k=hafKontor();if(k){const d=DB(k);return[k.x+d.w/2,k.y+d.h/2]}return hafAnchor()}
function hafSeaIn(x,y,w,h,n){for(let j=-n;j<h+n;j++)for(let i=-n;i<w+n;i++)if(talIsSea(x+i,y+j))return true;return false}
function hafRule(type,x,y,rot){const d=DT(type,rot||0),m=hafMid();
 if(m&&Math.hypot(x+d.w/2-m[0],y+d.h/2-m[1])>HAFD)return TLx(`Zu weit weg, höchstens ${HAFD} Felder vom Hafenkontor.`,`Too far away, at most ${HAFD} tiles from the harbour office.`);
 if(!BT[type].need&&!hafSeaIn(x,y,d.w,d.h,HAFSEA))return TLx(`Zu weit vom Meer, höchstens ${HAFSEA} Felder.`,`Too far from the sea, at most ${HAFSEA} tiles.`);return''}
// Bäume und Felsen auf dem Bauplatz räumt der Hafen beim Bauen selbst weg (occupy)
{const o=canPlace;canPlace=function(type,x,y,self,rot){if(!HAFPL(type))return o.apply(this,arguments);const d=DT(type,rot||0),sv=[];for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)if(inMap(x+i,y+j)){const k=ix(x+i,y+j);if(TREE[k]){sv.push([k,TREE[k]]);TREE[k]=0}}
 try{return o.apply(this,arguments)||hafRule(type,x,y,rot)}finally{for(const[k,t]of sv)TREE[k]=t}}}
// Vorschlag für den Anfang: nächster freier Platz, ohne etwas zu verändern
function hafFirst(k){const T=TREE.slice(),kb=hafKontor(),d0=kb&&DB(kb),near=BT[k].need||!kb?hafAnchor():[kb.x+d0.w/2,kb.y+d0.h/2];let sp=near&&hafSpot(k,near,16);TREE.set(T);
 if(!sp&&near){let b=1e9;for(let y=GY0;y<GY0+GH;y++)for(let x=GX0;x<GX0+GW;x++){const q=Math.hypot(x-near[0],y-near[1]);if(q>=b||q>HAFD+6)continue;for(let t=0;t<4;t++)if(!canPlace(k,x,y,null,t)){b=q;sp=[x,y,t];break}}}return sp||null}
// Felder, auf denen das Gebäude stehen kann, für die grüne Fläche beim Setzen
let HAFOKT=null;
function hafTint(type,self){const F=new Set();for(let y=GY0;y<GY0+GH;y++)for(let x=GX0;x<GX0+GW;x++)for(let t=0;t<4;t++){if(hafRule(type,x,y,t)||canPlace(type,x,y,self,t))continue;const d=DT(type,t);for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)F.add(ix(x+i,y+j))}HAFOKT={type,F:[...F]}}
{const o=startPlace;startPlace=function(type,mv){const r=o.apply(this,arguments);if(!HAFPL(type)||mode!=='place'||!ghost||ghost.type!==type)return r;hafTint(type,mv?mv.id:null);
 if(!mv){const sp=hafFirst(type);if(sp){ghost.x=sp[0];ghost.y=sp[1];ghost.rot=sp[2]}else toast(TLx('Am Hafen ist kein Platz mehr frei. Räume etwas weg oder erschließe Land.','There is no free space left at the harbour. Clear something away or open up land.'))}
 const d=DB(ghost),c=W2(ghost.x+d.w/2,ghost.y+d.h/2);cam.x=c[0];cam.y=c[1];zoom=clamp(zoom,.8,1.4);clampCam();evalGhost();return r}}
{const o=evalGhost;evalGhost=function(){const r=o.apply(this,arguments),g=ghost;if(g&&g.ok&&!g.mv&&mode==='place'&&HAFPL(g.type)){const e=document.createElement('span');e.innerHTML=` ${TLx('Preis','Price')}: ${talPriceTxt(g.type,costOf(g.type))}${typeof TALMAT!=='undefined'&&TALMAT[g.type]?', '+matTxt(g.type):''}.`;$('mT').appendChild(e)}return r}}
{const o=placeB;placeB=function(type){const b=o.apply(this,arguments);if(HAFPL(type)&&mode==='place'&&!window.TUT){news(TLx(`Am Hafen von ${S.vname} wird gebaut: ${hafN(type)}.`,`Building has started at the harbour of ${S.vname}: ${hafN(type).toLowerCase()}.`));TALIMG=null;TALWD=null}return b}}
function hafBuild(k){const nx=HAFST.find(([q])=>!S.b.some(b=>b.type===q));if(!hafKontor()||!nx||nx[0]!==k||pop()<nx[1])return;const c=costOf(k),hc=talHomeCost(k),m=resMissing(k);
 if(m.length){toast(TLx(`Dafür fehlen noch: ${m.map(([r,n])=>n+' '+rn(r)).join(', ')}.`,`Still missing: ${m.map(([r,n])=>n+' '+rn(r)).join(', ')}.`));return}
 if(S.pts<c){toast(TLx(`Dafür fehlen noch ${Math.ceil(c-S.pts)} Küstentaler.`,`You still need ${Math.ceil(c-S.pts)} coast thalers.`));return}
 if(talHomePts()<hc){toast(TLx(`Daheim fehlen noch ${Math.ceil(hc-talHomePts())} Punkte.`,`Your home village still needs ${Math.ceil(hc-talHomePts())} points.`));return}
 startPlace(k,null)}
// 6.91 Beim Setzen eines Hafengebäudes: grüne Felder, auf denen es stehen kann, und der größte Abstand zum Kontor
{const o=TALOB;TALOB=function(){if(mode==='place'&&ghost&&HAFPL(ghost.type)&&HAFOKT&&HAFOKT.type===ghost.type){const g=ghost,d=DB(g),m=hafMid();for(const k of HAFOKT.F){const x=tX(k),y=tY(k);if(x>=g.x&&y>=g.y&&x<g.x+d.w&&y<g.y+d.h)continue;pf(ctx,[W2(x,y),W2(x+1,y),W2(x+1,y+1),W2(x,y+1)],'rgba(90,210,130,.3)',false)}
  if(m){const c=W2(m[0],m[1]);ctx.save();ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(255,207,74,.9)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(c[0],c[1],HAFD*HW*Math.SQRT2,HAFD*HH*Math.SQRT2,0,0,6.283);ctx.stroke();ctx.restore()}}return o.apply(this,arguments)}}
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
