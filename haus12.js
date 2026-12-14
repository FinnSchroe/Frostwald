const RRC=new Map();
function roomRoute(a,b,rects){const key=a.join()+'|'+b.join()+'|'+rects.map(r=>r.join()).join(';');if(RRC.has(key))return RRC.get(key);const R2=rects.filter(r=>!inRect(a,r)&&!inRect(b,r)),vis=(p,q)=>!R2.some(r=>segHitsRect(p,q,r));let res;
 if(vis(a,b))res=[a,b];else{const N=[a,b];for(const r of R2)for(const c of[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]])if(!R2.some(o=>inRect(c,o)))N.push(c);const D=N.map(()=>1e9),P=N.map(()=>-1),done=N.map(()=>false);D[0]=0;
  for(;;){let i=-1;for(let k=0;k<N.length;k++)if(!done[k]&&(i<0||D[k]<D[i]))i=k;if(i<0||D[i]>=1e9||i===1)break;done[i]=true;for(let k=0;k<N.length;k++)if(!done[k]&&vis(N[i],N[k])){const d=D[i]+Math.hypot(N[k][0]-N[i][0],N[k][1]-N[i][1]);if(d<D[k]){D[k]=d;P[k]=i}}}
  if(D[1]>=1e9)res=[a,b];else{res=[];for(let i=1;i>=0;i=P[i])res.unshift(N[i]);}}
 if(RRC.size>300)RRC.clear();RRC.set(key,res);return res}
const polyLen=P=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L};
function polyAt(P,d){for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=l||i===P.length-1){const u=l?Math.min(1,d/l):1;return[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]}d-=l}return P[P.length-1]}
// Rundgang mit Verweilen an Wegpunkten [x,y,dauer,...], Wege um die Hindernisse; liefert {x,y,mv,i}
function roundWalk(WP,rects,T,sp){const seg=[];let tot=0;for(let i=0;i<WP.length;i++){const a=WP[i],b=WP[(i+1)%WP.length],P=roomRoute([a[0],a[1]],[b[0],b[1]],rects),tr=polyLen(P)/sp;seg.push({a,P,t0:tot,dw:a[2],tr});tot+=a[2]+tr}
 const q=((T%tot)+tot)%tot;for(let i=0;i<seg.length;i++){const o=seg[i];if(q<o.t0+o.dw)return{x:o.a[0],y:o.a[1],mv:false,i};if(q<o.t0+o.dw+o.tr){const p=polyAt(o.P,(q-o.t0-o.dw)*sp);return{x:p[0],y:p[1],mv:true,i}}}return{x:WP[0][0],y:WP[0][1],mv:false,i:0}}
// Kindergarten: langer Tisch mit Hockern vorn und hinten, Bauecke, Ringelreihen-Kreis
const KGOBS=[[1.38,1.25,7.82,3.9],[2.85,4.75,4.35,6.05],[4.95,4.6,6.85,6.1]];
// Schule: zwei Pultreihen mit Bänken davor
const SCOBS=[[.8,2.1,7.8,3.5],[.8,4.1,7.8,5.5]];
function schoolTeacher(T){return roundWalk([[5.2,1.3,8],[1.6,3.8,4],[4.4,3.8,4],[6.9,5.8,4],[3.2,5.8,4]],SCOBS,T,.8)}
// ===== 6.09 (Finn): Wer krank ist, bleibt zu Hause =====
// Keine Unternehmungen, Treffen, Ausflüge oder Besorgungen mehr. Ausnahmen: Kinder, die bei Nachbarn betreut werden (v…), und der eigene Gang zu Apotheke oder Arzt (Fokusfrage).
function sickMedErr(p,g){try{const e=errPlan(Math.floor(g/24)).map.get(p.id);return e&&e.kind==='ms'?e:null}catch(er){return null}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(!p.sick||!r)return r;const k=typeof r.key==='string'?r.key:'';if(/^h\d/.test(k)||k==='x')return r;if(/^v\d/.test(k)&&r.hide)return r;if(/^s[hw]\d/.test(k)&&sickMedErr(p,g))return r;
 const home=byId(p.home);if(home&&home.ent&&built(home))return{key:'h'+home.id,tile:home.ent,hide:true}}catch(e){}return r}}
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id);if(p.sick&&a&&typeof a.key==='string'&&/^s[hw]\d/.test(a.key)){const b=byId(+a.key.slice(2)),EN=LANG==='en',n=b?DB(b).n:'';return a.key[1]==='h'?(EN?`is ill and getting help at the ${tr(n)}`:`ist krank und holt sich Hilfe ${b&&inArt(b).startsWith('in der')?'in der':'im'} ${n}`):(EN?`is ill and walking to the ${tr(n)}`:`geht krank zum Gewerbe ${n}`.replace('zum Gewerbe ',(RDF[b&&b.type]||/(ei|ung|e)$/.test(n))?'zur ':'zum '))}}catch(e){}return o(p)}}
// Fokusperson krank: Sozialfragen ruhen, dafür eine Frage, was sie gegen die Krankheit tut (zwei zufällige Möglichkeiten plus Ausruhen)
const FSOC=new Set(['friend','love','treat','help','trip','fight','side','gossip','leisure']);
Object.assign(FOKO,{apo_s:['Selbst zur Apotheke gehen und Arznei holen','Go to the pharmacy for medicine',4,'shop:apotheke'],arzt_s:['Zum Arzt gehen','See the doctor',6,'shop:arzt'],holen:['Arznei aus der Apotheke holen lassen','Have medicine fetched from the pharmacy',5,'shop:apotheke'],
 suppe:['Die Familie um Hühnersuppe bitten','Ask the family for chicken soup',0,null],wickel:['Kräutertee und Wadenwickel','Herbal tea and cold compresses',0,null],brief:['Im Bett Briefe an Freunde schreiben','Write letters to friends from bed',0,null],schlaf:['Viel schlafen und ausruhen','Sleep and rest a lot',0,null]});
FOKDEF.selfsick='schlaf';
const SSF={apo_s:.35,arzt_s:.45,holen:.3,suppe:.15,wickel:.12,brief:.05,schlaf:.1},SSSAT={apo_s:2,arzt_s:3,holen:3,suppe:4,wickel:2,brief:4,schlaf:1};
const sickHelper=p=>fokHH(p).filter(q=>q!==p&&!q.kid&&!isTeen(q)&&!q.sick).sort((a,b)=>a.id-b.id)[0]||null;
function selfSickOpts(p){const ok=k=>{if(k==='suppe'||k==='holen')if(!sickHelper(p))return false;const I=fokOptInfo(k,p);return I&&I.ok};const pool=['apo_s','arzt_s','holen','suppe','wickel','brief'].filter(ok);
 const D=fokDay(),pk=pool.sort((a,b)=>hsh(p.id*31+a.length*7+a.charCodeAt(0),D)-hsh(p.id*31+b.length*7+b.charCodeAt(0),D)).slice(0,2);return[...pk,'schlaf'].map(k=>({k}))}
{const o=fokAdd;fokAdd=function(d){try{const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t))return false}catch(e){}return o(d)}}
{const o=fokGen;fokGen=function(){try{const F=fokS(),D=fokDay(),g=fokGh();for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid||!p.sick||F.q.length>=FOKMAX)continue;if(p.sick.until-g<10||F.q.some(d=>d.t==='selfsick'&&d.pid===p.id)||(p.fokSelf||-9)>=D-1)continue;
  if(fokAdd({t:'selfsick',pid:p.id,opts:selfSickOpts(p),dl:Math.min(p.sick.until,g+36)}))p.fokSelf=D}}catch(e){console.error(e)}return o()}}
{const o=fokQText;fokQText=function(d){if(d.t!=='selfsick')return o(d);const p=fokP(d.pid),EN=fokEN();if(!p)return'';return EN?`${p.first} is ill in bed. What helps?`:`${p.first} liegt krank im Bett. Was hilft?`}}
{const o=fokDaily;fokDaily=function(){try{const F=fokS(),g=fokGh();for(const d of F.q){const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t))d.dl=Math.max(d.dl,g+24.5)}}catch(e){}return o()}}
{const o=fokQHtml;fokQHtml=function(d){const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t)){const EN=fokEN();return`<div class="kasse"><b>${esc(p.first)}: ${esc(fokQText(d))}</b><p class="lt">${EN?`Waits until ${esc(p.first)} is well again.`:`Wartet, bis ${esc(p.first)} wieder gesund ist.`}</p></div>`}return o(d)}}
{const o=fokChoose;fokChoose=function(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d)return o(id,i,auto);const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t))return;if(d.t!=='selfsick')return o(id,i,auto);const EN=fokEN();if(!p){F.q=F.q.filter(x=>x!==d);return}
 const k=d.opts[i].k,I=fokOptInfo(k,p);if(!I||!I.ok&&!auto)return;if(I.c&&!auto&&!pay(I.c))return;F.q=F.q.filter(x=>x!==d);const act={t:'selfsick',k,pid:p.id,auto};
 if(I.mode==='shop'&&I.b){const who=k==='holen'?sickHelper(p):p;if(who){const e=fokErr(who,I.b,who===p?'ms':'m',act);fokLog(k==='holen'?(EN?`${who.first} ${fokErrTxt(e)} for ${p.first}.`:`${who.first} ${fokErrTxt(e)}, für ${p.first}.`):(EN?`${p.first} ${fokErrTxt(e)}.`:`${p.first} ${fokErrTxt(e)}.`),p.id);return}}
 fokRun(act)}}
{const o=fokRun;fokRun=function(a){if(a.t!=='selfsick')return o(a);const p=fokP(a.pid),EN=fokEN(),sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'';if(!p)return;
 if(!p.sick){fokLog(EN?`${p.first} was already well again.`:`${p.first} war schon wieder gesund.`,p.id);return}const f=SSF[a.k]||.1,rest=p.sick.until-fokGh();p.sick.until-=Math.max(0,rest*f);fokUp(p,SSSAT[a.k]||1);
 if(a.k==='suppe'){const h=sickHelper(p);if(h)fokUp(h,1)}if(a.k==='brief')for(const id of p.friends.slice(0,3)){const q=fokP(id);if(q)fokBump(p,q,2)}
 const T={apo_s:['Die Arznei hilft, ${n} wird schneller gesund.','The medicine helps, ${n} recovers faster.'],arzt_s:['Der Arzt hat ${n} gut versorgt, ${n} wird schneller gesund.','The doctor looked after ${n} well, ${n} recovers faster.'],holen:['Mit der Arznei wird ${n} schneller gesund.','With the medicine ${n} recovers faster.'],
  suppe:['Die Hühnersuppe tut ${n} gut.','The chicken soup does ${n} good.'],wickel:['Tee und Wickel helfen ${n} ein wenig.','Tea and compresses help ${n} a little.'],brief:['${n} hat Briefe geschrieben und freut sich auf Antworten.','${n} wrote letters and looks forward to replies.'],schlaf:['${n} schläft viel und erholt sich.','${n} sleeps a lot and recovers.']}[a.k]||['${n} ruht sich aus.','${n} rests.'];
 fokLog((EN?T[1]:T[0]).split('${n}').join(p.first)+sfx,p.id)}}
// Direkte Fokus-Aktionen gehen nicht, solange die Person krank ist
{const o=fokActDo;fokActDo=function(p,k){if(p&&p.sick){toast(fokEN()?`${p.first} is ill and stays in bed.`:`${p.first} ist krank und bleibt im Bett.`);return}return o(p,k)}}
// ===== 6.09 (Finn): Lager-Übersicht auf dem Dorfplatz =====
// Dorflager mit Symbolen und Wert, je Betrieb die Rohstoffe (Füllstand), Rücklage und was für den Markt zurückliegt, mit dem Wert auf dem Markt
function resIco(k,sz){const c=(RES[k]||{}).c||'#888',d=mix(c,'#000000',.3),S2=sz||18;let g='';
 switch(k){case'holz':g=`<rect x="2" y="6" width="14" height="7" rx="3.5" fill="${c}" stroke="${d}"/><ellipse cx="14" cy="9.5" rx="2.2" ry="3.2" fill="#e8c890" stroke="${d}"/>`;break;
  case'bretter':g=`<rect x="2" y="4" width="14" height="3" fill="${c}" stroke="${d}"/><rect x="2" y="8" width="14" height="3" fill="${c}" stroke="${d}"/><rect x="2" y="12" width="14" height="3" fill="${c}" stroke="${d}"/>`;break;
  case'stein':g=`<path d="M3 14 L5 7 L10 4 L15 8 L15 14 Z" fill="${c}" stroke="${d}"/>`;break;
  case'ziegel':g=`<rect x="2" y="5" width="7" height="4" fill="${c}" stroke="${d}"/><rect x="9" y="5" width="7" height="4" fill="${c}" stroke="${d}"/><rect x="5" y="9" width="8" height="4" fill="${c}" stroke="${d}"/>`;break;
  case'eisen':g=`<path d="M2 12 L5 7 L16 7 L13 12 Z" fill="${c}" stroke="${d}"/><path d="M5 7 L7 5 L16 5 L16 7" fill="#7a8190" stroke="${d}"/>`;break;
  case'kohle':g=`<circle cx="6" cy="11" r="3.5" fill="${c}"/><circle cx="12" cy="11" r="3.2" fill="${c}"/><circle cx="9" cy="7" r="3" fill="#55505a"/>`;break;
  case'mehl':g=`<path d="M4 15 Q3 8 6 5 L12 5 Q15 8 14 15 Z" fill="#efe6d2" stroke="${d}"/><path d="M6 5 L9 3 L12 5" fill="none" stroke="${d}"/>`;break;
  case'wolle':g=`<circle cx="9" cy="9.5" r="5.5" fill="#efe9dc" stroke="${d}"/><path d="M5 8 Q9 6 13 9 M5 11 Q9 9 13 12" fill="none" stroke="${d}"/>`;break;
  case'honig':g=`<rect x="5" y="6" width="8" height="9" rx="2" fill="${c}" stroke="${d}"/><rect x="5" y="4" width="8" height="2.5" fill="#f3e9d6" stroke="${d}"/>`;break;
  case'papier':g=`<path d="M5 3 L12 3 L14 5 L14 15 L5 15 Z" fill="#f6f2e6" stroke="${d}"/><path d="M7 7 H12 M7 10 H12 M7 13 H11" stroke="${c}"/>`;break;
  default:g=`<circle cx="9" cy="9" r="5" fill="${c}" stroke="${d}"/>`}
 return`<svg width="${S2}" height="${S2}" viewBox="0 0 18 18" style="vertical-align:-4px">${g}</svg>`}
const STALLICO=`<svg width="18" height="18" viewBox="0 0 18 18" style="vertical-align:-4px"><path d="M2 7 L4 3 L14 3 L16 7 Z" fill="#b8433a" stroke="#7a2a24"/><path d="M5 3 L5 7 M9 3 L9 7 M13 3 L13 7" stroke="#f3e9d6" stroke-width="1.6"/><rect x="3" y="9" width="12" height="5" fill="#c99a66" stroke="#8a5a38"/><path d="M3 7 V16 M15 7 V16" stroke="#8a5a38"/></svg>`;
function lagerHtml(){const EN=LANG==='en',mul=mktMul(),fmt1=v=>fmt(Math.round(v*10)/10);let h=`<h3>${EN?'Village store':'Dorflager'}</h3>`;
 const ks=Object.keys(RES).filter(k=>(S.res[k]||0)>=.5);let tot=0;
 h+=ks.length?`<div class="kasse"><div style="display:flex;flex-wrap:wrap;gap:.35em .9em">${ks.map(k=>{const n=S.res[k]||0,v=n*RES[k].v;tot+=v;return`<span style="white-space:nowrap">${resIco(k)} <b>${Math.floor(n)}</b> ${EN?tr(RES[k].n):RES[k].n} <span style="opacity:.65;font-size:.9em">(${Math.round(v)} P)</span></span>`}).join('')}</div><p class="lt">${EN?`Worth about ${Math.round(tot)} points. On market day the workshops buy from here first.`:`Zusammen etwa ${Math.round(tot)} Punkte wert. Am Markttag kaufen die Betriebe zuerst hier.`}</p></div>`:`<p>${EN?'The village store is empty right now.':'Das Dorflager ist gerade leer.'}</p>`;
 const bs=S.b.filter(b=>built(b)&&!b.dec&&DB(b).kind==='work'&&(INPUT[b.type]||(b.mkt||0)>=.5||(b.resv||0)>0)).sort((a,b)=>DB(a).n.localeCompare(DB(b).n));
 const mkT=bs.reduce((s2,b)=>s2+(b.mkt||0),0);
 h+=`<h3>${EN?'Workshop stores':'Lager der Betriebe'}</h3><p class="lt">${EN?`${STALLICO} = set aside for the market. On market day these goods sell for ${Math.round((mul-1)*100)} % more.`:`${STALLICO} = für den Markt zurückgelegt. Am Markttag bringt diese Ware ${Math.round((mul-1)*100)} % mehr.`}</p>`;
 if(!bs.length)h+=`<p>${EN?'No workshop needs raw materials or sets goods aside yet.':'Noch braucht kein Betrieb Rohstoffe oder legt Ware zurück.'}</p>`;
 for(const b of bs){const I=INPUT[b.type]||{},inv=b.inv||{},rows=Object.keys(I).map(k=>{const cap=invCap(b,k),n=inv[k]||0,f=cap>0?Math.min(1,n/cap):0,col=f<.25?'#d9473e':f<.6?'#e8b84a':'#5f9f46';
   return`<div style="display:flex;align-items:center;gap:.45em;margin:.15em 0">${resIco(k)}<span style="min-width:5.2em">${EN?tr(RES[k].n):RES[k].n}</span><span style="flex:1;height:.55em;border-radius:.3em;background:rgba(0,0,0,.12);overflow:hidden"><span style="display:block;height:100%;width:${Math.round(f*100)}%;background:${col}"></span></span><span class="lt" style="min-width:4.2em;text-align:right">${fmt1(n)} / ${fmt1(cap)}</span></div>`}).join('');
  const mk=b.mkt||0,mc=typeof mktCap==='function'?mktCap(b):0,low=Object.keys(I).length&&inputAvail(b)<.35;
  h+=`<div class="kasse"><b>${esc(EN?tr(DB(b).n):DB(b).n)}</b>${low?` <span style="color:#d9473e">· ${EN?'store nearly empty':'Lager fast leer'}</span>`:''}${rows}
   <p class="lt" style="margin-top:.3em">${mk>=.5||(b.resv||0)>0?`${STALLICO} ${EN?`for the market: <b>${Math.floor(mk)}</b>${mc?` of ${Math.round(mc)}`:''} → on market day about <b>${Math.round(mk*mul)}</b> points`:`für den Markt: <b>${Math.floor(mk)}</b>${mc?` von ${Math.round(mc)}`:''} → am Markttag etwa <b>${Math.round(mk*mul)}</b> Punkte`}`:(EN?'Sets nothing aside for the market.':'Legt nichts für den Markt zurück.')}${Object.keys(I).length?` · ${EN?'savings for supplies':'Rücklage für Nachschub'} ${Math.round(b.fund||0)} P`:''}</p></div>`}
 if(mkT>=.5)h+=`<div class="kasse"><b>${STALLICO} ${EN?`All set-aside goods: ${Math.floor(mkT)} → about ${Math.round(mkT*mul)} points on market day`:`Alle zurückgelegte Ware: ${Math.floor(mkT)} → am Markttag etwa ${Math.round(mkT*mul)} Punkte`}</b><p class="lt">${EN?'Only workshops with someone to stand at the stall sell (at most 8 stalls). The estimated profit is in the Market tab.':'Verkaufen können nur Betriebe, bei denen jemand am Stand stehen kann (höchstens 8 Stände). Den geschätzten Gewinn siehst du im Tab Markt.'}</p></div>`;
 return h}
// ===== 6.10 (Finn): Rathaus =====
// Ab 250 Einwohnern im Hauptdorf, ab 180 in einem Nachbardorf. Drinnen: Amtszimmer (hier arbeitet die Bürgermeisterin oder der Bürgermeister ab dann ganztags), Ratssaal (Gemeinderatssitzungen) und Ballsaal (Empfänge).
// Als Treffpunkt ohne Freizeitbesuch (sea 0): abends kommt niemand einfach so vorbei, nur zur Sitzung oder zum Empfang.
BT.rathaus={req:['dorfplatz'],n:'Rathaus',kind:'meet',job:['Bürgermeister','Bürgermeisterin'],slots:1,staff:1,w:3,h:3,cost:1400,u:250,f:.1,c:.04,sea:[0,0,0,0],one:true,d:'Prächtiges Rathaus mit Uhrturm: Amtszimmer, Ratssaal und Ballsaal für Empfänge.'};
Object.defineProperty(BT.rathaus,'u',{get:()=>typeof isMain==='function'&&!isMain()?180:250,configurable:true});
RCOST.rathaus={stein:120,ziegel:60,bretter:40,eisen:10};
BUILDABLE.push('rathaus');
const rhB=()=>S.b.find(b=>b.type==='rathaus'&&built(b)&&!b.dec)||null;
// Aussehen: zweigeschossig, Sockel aus Stein, Säulenvorbau mit Balkon, Giebel mit Uhr, Uhrturm mit grüner Kupferhaube, Fahnen
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){if(type!=='rathaus')return o(c,type,v,face,t,lit,L);
 const W='#f3ecd8',W2='#d8ccb0',ST='#cfc6b4',ST2='#b4aa96',GR='#5f9f8f',GR2='#4a8273',GO='#d9a848';
 return{f:[-1.2,-1.1,1.2,1.05],h:58,wl:W,wr:W2,pat:'stone',pl:9,rh:24,rc:'#3f5070',sh:null,cur:'#c9a24a',
  wl2:[[-1.08,-.86,11,24],[-.72,-.5,11,24],[.5,.72,11,24],[.86,1.08,11,24],[-1.08,-.86,32,44,1],[-.72,-.5,32,44,1],[-.12,.12,33,45,1],[.5,.72,32,44,1],[.86,1.08,32,44,1]],
  dl:[-.17,.17,26,'#4a2a1e'],wr2:[[-.88,-.62,11,24],[-.13,.13,11,24],[.62,.88,11,24],[-.88,-.62,32,44,1],[-.13,.13,32,44,1],[.62,.88,32,44,1]],
  post:(QL,QR,c,P)=>{const f=[-1.2,-1.1,1.2,1.05],y1=f[3],x1=f[2];
   // Gesims und Ecksteine
   ln(c,P(f[0],y1,28),P(x1,y1,28),'#fbf6ea',LW*2.2);ln(c,P(x1,f[1],28),P(x1,y1,28),'#efe6d0',LW*2.2);
   for(let z=9;z<52;z+=7){pf(c,[P(x1-.12,y1,z),P(x1,y1,z),P(x1,y1,z+4),P(x1-.12,y1,z+4)],ST2);pf(c,[P(f[0],y1,z),P(f[0]+.12,y1,z),P(f[0]+.12,y1,z+4),P(f[0],y1,z+4)],ST2)}
   // Uhrturm mitten auf dem Dach
   box(c,P,-.3,-.32,.3,.28,58,94,W,W,W2);ln(c,P(-.3,.28,76),P(.3,.28,76),'#fbf6ea',LW*1.4);
   for(const[a,bq]of[[-.18,-.04],[.04,.18]]){const q=[P(a,.28,80),P(bq,.28,80),P(bq,.28,88),P(a,.28,88)];pf(c,q,'#2b3a4a')}
   const ck=P(0,.28,68);el(c,ck[0],ck[1],6.4,6.4,'#fbfdff');el(c,ck[0],ck[1],6.4,6.4,'rgba(0,0,0,0)');const hh=(gNow()%12)/12*6.283,mm=(gNow()%1)*6.283;ln(c,ck,[ck[0]+Math.sin(hh)*3.2,ck[1]-Math.cos(hh)*3.2],OUT,LW*1.2);ln(c,ck,[ck[0]+Math.sin(mm)*4.8,ck[1]-Math.cos(mm)*4.8],OUT,LW*.8);
   pf(c,[P(-.36,.34,94),P(.36,.34,94),P(.36,.34,97),P(-.36,.34,97)],'#efe6d0');pf(c,[P(.36,-.38,94),P(.36,.34,94),P(.36,.34,97),P(.36,-.38,97)],'#d8ccb0');
   pf(c,[P(-.32,.3,97),P(.32,.3,97),P(.14,.12,110),P(-.14,.12,110)],GR);pf(c,[P(.32,-.34,97),P(.32,.3,97),P(.14,.12,110),P(.14,-.16,110)],GR2);
   pf(c,[P(-.14,.12,110),P(.14,.12,110),P(0,-.02,120)],GR);pf(c,[P(.14,-.16,110),P(.14,.12,110),P(0,-.02,120)],GR2);
   const tp=P(0,-.02,120);ln(c,tp,[tp[0],tp[1]-12],OUT,LW*1.4);el(c,tp[0],tp[1]-12,2.2,2.2,GO);const fw=Math.sin(t*2.2)*1.5;pf(c,[[tp[0],tp[1]-22],[tp[0]+9,tp[1]-20+fw],[tp[0],tp[1]-16]],'#c4442e');ln(c,[tp[0],tp[1]-12],[tp[0],tp[1]-23],OUT,LW*.9);
   if(L&&lit>.05)L.push([ck[0],ck[1],60,lit*.8]);
   // Giebel über dem Eingang mit Rundfenster
   pf(c,[P(-.5,y1+.14,55),P(.5,y1+.14,55),P(0,y1+.14,69)],W);ln(c,P(-.5,y1+.14,55),P(0,y1+.14,69),'#fbf6ea',LW*1.4);ln(c,P(.5,y1+.14,55),P(0,y1+.14,69),'#fbf6ea',LW*1.4);ln(c,P(-.5,y1+.14,55),P(.5,y1+.14,55),'#fbf6ea',LW*1.4);const ro=P(0,y1+.14,60.5);el(c,ro[0],ro[1],3.4,3.4,lit>.05?'#ffe7a0':'#8fb6dd');
   // Treppe, Säulen, Balkon mit Geländer
   box(c,P,-.55,y1,.55,y1+.42,0,2.4,ST,ST,ST2);box(c,P,-.48,y1,.48,y1+.3,2.4,4.6,ST,ST,ST2);
   for(const x of[-.44,-.22,.22,.44]){const a=P(x,y1+.3,4.6),bq=P(x,y1+.3,27);ln(c,a,bq,OUT,LW*4.4);ln(c,a,bq,'#fbf6ea',LW*3);el(c,bq[0],bq[1],3.4,1.4,'#efe6d0')}
   box(c,P,-.54,y1,.54,y1+.38,27,30,'#efe6d0',W,W2);for(let k=0;k<=8;k++){const x=-.52+k*.13,a=P(x,y1+.36,30),bq=P(x,y1+.36,34.5);ln(c,a,bq,'#fbf6ea',LW*1.3)}ln(c,P(-.54,y1+.37,34.5),P(.54,y1+.37,34.5),'#efe6d0',LW*1.8);
   // Fahnenmasten links und rechts vom Aufgang
   for(const[x,cl]of[[-.78,'#c4442e'],[.78,'#2f6f8f']]){const a=P(x,y1+.38,0),bq=P(x,y1+.38,46);ln(c,a,bq,OUT,LW*1.6);ln(c,a,bq,'#e8e2d4',LW*.8);const w=Math.sin(t*2+x*3)*1.6;pf(c,[[bq[0],bq[1]+1],[bq[0]+12,bq[1]+2+w],[bq[0]+12,bq[1]+9+w],[bq[0],bq[1]+8]],cl);pf(c,[[bq[0],bq[1]+4],[bq[0]+12,bq[1]+5+w],[bq[0]+12,bq[1]+6.5+w],[bq[0],bq[1]+5.5]],'#fbfdff',false)}
   // Laternen am Eingang
   for(const x of[-.3,.3]){const q=P(x,y1+.02,22);el(c,q[0],q[1],2.4,3,lit>.05?'#ffe7a0':'#e8e0c6');if(L&&lit>.05)L.push([q[0],q[1],60,lit])}
   sign(c,P,f,'L',[-.36,.36],47,'Rathaus','#2f3f5f','#f3e9c6')}}}}
