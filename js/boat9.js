setInterval(()=>{try{if(S&&S.yrevNew&&!window.TUT&&!window.VISIT&&!document.hidden&&$('modal').hidden&&$('room').hidden&&!mode){S.yrevNew=0;modal(yrevHtml(0)+`<div class="row"><button class="btn" data-close>${LANG==='en'?'To the village':'Ins Dorf'}</button></div>`)}}catch(e){}},3000);
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-yrev]');if(!t)return;const i=+t.dataset.yrev,inM=t.closest('#mC');if(inM)modal(yrevHtml(i)+`<div class="row"><button class="btn" data-close>${LANG==='en'?'To the village':'Ins Dorf'}</button></div>`);else{const box=t.closest('.paper');if(box)box.outerHTML=yrevHtml(i)}},true);

// ===================== Schnee auf den Wegen: macht langsam, wer frei hat, schaufelt =====================
// S.rs = wie viel Schnee auf den Wegen liegt (0 bis 1), S.clr = schon frei geschaufelte Wegfelder. Geschaufelt wird ab der eigenen Haustür nach außen,
// von Erwachsenen, die gerade nicht arbeiten und keine Kinder betreuen müssen. Neuer Schneefall deckt alles wieder zu.
let RSG=null,CLRS=null,CLRSS=null,SHPR=new Map(),SHASG=new Map(),RDC={v:-1,m:new Map()};
function clrSet(){if(CLRSS!==S){CLRSS=S;CLRS=new Set(S.clr||[])}return CLRS}
function clrAdd(i){const c=clrSet();if(c.has(i))return;c.add(i);(S.clr=S.clr||[]).push(i)}
function clrReset(){S.clr=[];CLRS=new Set();CLRSS=S;SHASG.clear();SHPR.clear()}
function snowSpd(a){const x=Math.floor(a.x),y=Math.floor(a.y);if(!inMap(x,y))return 1;const i=ix(x,y);return ROAD[i]&&!clrSet().has(i)?1-.4*S.rs:1}
// Wegfelder nach Weglänge ab der Haustür sortiert
function roadOrder(h){if(RDC.v!==netVer)RDC={v:netVer,m:new Map()};if(RDC.m.has(h.id))return RDC.m.get(h.id);const out=[],seen=new Set(),q=[];
 const e=h.ent||[h.x,h.y];for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]]){const x=e[0]+a,y=e[1]+b;if(inMap(x,y)&&ROAD[ix(x,y)]&&!seen.has(ix(x,y))){seen.add(ix(x,y));q.push(ix(x,y))}}
 if(!q.length){const s=[...ROADS].sort((a,b)=>Math.hypot(tX(a)-e[0],tY(a)-e[1])-Math.hypot(tX(b)-e[0],tY(b)-e[1]))[0];if(s!=null){seen.add(s);q.push(s)}}
 while(q.length){const i=q.shift();out.push(i);const x=tX(i),y=tY(i);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const j=ix(nx,ny);if(ROAD[j]&&!seen.has(j)){seen.add(j);q.push(j)}}}
 RDC.m.set(h.id,out);return out}
// Wer darf schaufeln? Erwachsen, gesund, gerade keine Arbeit, keine Betreuungspflicht, nicht im Rat
function canShovel(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(p.kid||isTeen(p)||p.sick||p.retired||ageOf(p)>=70)return false;
 if(worksOn(p,dow,CARE)){const[a,b]=jobHrs(p);if(h>=a-.5&&h<b+.3)return false}
 if(CARE&&CARE.has(p.id))return false;if(typeof dutyOn==='function'&&dutyOn(p,dow))return false;try{const C=careCalcC(dow);if(C.car.has(p.id)||C.sic.has(p.id))return false}catch(e){}
 const home=byId(p.home);if(!home)return false;const hh=aptMem(home,p.apt||0),kids=hh.filter(q=>q.kid&&ageFr(q,g)<10&&(A.get(q.id)||{}).key==='h'+home.id);
 if(kids.length){const ad=hh.filter(q=>!q.kid&&!isTeen(q)&&!q.sick&&(A.get(q.id)||{}).key!==undefined).sort((a,b)=>a.id-b.id);if(!ad.length||rotPick(ad,gNow(),p.home)===p)return false}return true}
let SHVC=null;function shovelers(g){const k=Math.floor(g*6);if(SHVC&&SHVC.k===k)return SHVC.v;const v=shovelers0(g);SHVC={k,v};return v}
function shovelers0(g){const h=g%24;if(!(S.rs>.08)||h<8||h>=16||weather(g).snow>.5)return[];return S.p.filter(p=>canShovel(p,g))}
function shovelTile(p){const home=byId(p.home);if(!home)return null;const c=clrSet(),cur=SHASG.get(p.id);if(cur!=null&&!c.has(cur))return cur;
 const taken=new Set(SHASG.values());for(const i of roadOrder(home))if(!c.has(i)&&!taken.has(i)){SHASG.set(p.id,i);SHPR.set(p.id,0);return i}SHASG.delete(p.id);return null}
function snowTick(g){if(RSG==null||g<RSG||g-RSG>48){RSG=g;return}const dh=g-RSG;if(dh<.02)return;RSG=g;S.rs=S.rs||0;const r0=S.rs;
 if(SNOWV>.5){const w=weather(g);if(w.snow>.3){S.rs=Math.min(1,S.rs+w.snow*.15*dh);if(S.rs>.15&&(S.clr||[]).length)clrReset()}else S.rs=Math.max(0,S.rs-.01*dh);
  for(const p of shovelers(g)){const i=SHASG.get(p.id),a=A.get(p.id);if(i==null||!a||a.key!=='sn'+i||a.path.length||a.hide)continue;const v=(SHPR.get(p.id)||0)+dh;if(v>=.12){clrAdd(i);SHASG.delete(p.id);SHPR.delete(p.id)}else SHPR.set(p.id,v)}
  if(S.rs>.08&&ROADS.length&&clrSet().size>=ROADS.length)S.rs=0;else{const sv=shovelers(g);if(sv.length&&clrSet().size&&sv.every(p=>shovelTile(p)==null))S.rs=0}}else S.rs=Math.max(0,S.rs-.2*dh);
 if(S.rs<=.08&&(S.clr||[]).length)clrReset();
 if(r0<.4&&S.rs>=.4&&!S.rsN){S.rsN=1;news(LANG==='en'?'Lots of snow on the paths: everyone moves more slowly. Whoever is free grabs a shovel.':'Viel Schnee auf den Wegen: Alle kommen langsamer voran. Wer gerade frei hat, greift zur Schaufel.')}
 if(S.rsN&&S.rs<=.08){S.rsN=0;news(LANG==='en'?'The paths have been shovelled clear again.':'Die Wege sind wieder frei geschaufelt.')}}
{const o=updAgents;updAgents=function(dt,g){try{snowTick(g)}catch(e){}return o.apply(this,arguments)}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(S.rs>.08&&!p.kid&&r&&typeof r.key==='string'&&/^(h|y|cy|x|sn)\d*/.test(r.key)&&!r.key.startsWith('hc')){const sv=shovelers(g);if(sv.includes(p)){const i=shovelTile(p);if(i!=null)return{key:'sn'+i,tile:[tX(i),tY(i)],anim:'shovel'}}else SHASG.delete(p.id)}}catch(e){}return r}}
{const o=doingOf;doingOf=function(p){const a=A.get(p.id);if(a&&typeof a.key==='string'&&a.key.startsWith('sn')){if(a.path&&a.path.length>1)return'geht Schnee schaufeln';const h=byId(p.home),i=+a.key.slice(2);return h&&h.ent&&Math.hypot(tX(i)-h.ent[0],tY(i)-h.ent[1])<2.5?'schaufelt den Schnee vor der Haustür':'schaufelt Schnee'}return o.apply(this,arguments)}}

// ===================== Dorfbote: Bilder zu den Artikeln =====================
// Gebäude-Artikel bekommen ein Bild des Gebäudes (in Sepia), andere eine kleine Strichzeichnung.
const PIC={
 pram:'<path d="M12 22h30a12 12 0 0 1-12 12H22a10 10 0 0 1-10-12z" fill="#e8dcc0"/><path d="M12 22a15 15 0 0 1 15-15v15" fill="#cdbb94"/><path d="M42 22l6-8h5"/><circle cx="20" cy="40" r="4"/><circle cx="36" cy="40" r="4"/><path d="M16 27h24M18 30h20" opacity=".5"/>',
 rings:'<circle cx="25" cy="27" r="10" fill="none" stroke-width="3"/><circle cx="38" cy="27" r="10" fill="none" stroke-width="3"/><path d="M22 6l-4 6h8zM42 6l-4 6h8z" fill="#cdbb94"/><path d="M31 3v6"/>',
 fire:'<path d="M32 42c-10 0-15-7-13-15 2-6 7-8 6-16 6 4 9 9 8 15 2-2 3-5 3-8 5 5 8 11 6 16-2 5-5 8-10 8z" fill="#e8c08a"/><path d="M32 42c-4 0-6-3-5-6 1-3 3-4 3-8 3 3 5 6 5 9 0 3-1 5-3 5z" fill="#c96a3a"/><path d="M10 44h44"/>',
 cross:'<path d="M32 6v34M24 15h16" stroke-width="3"/><path d="M14 40c4-10 10-14 18-14s14 4 18 14" fill="none"/><path d="M16 36l-4-2M20 31l-4-3M44 31l4-3M48 36l4-2"/>',
 stall:'<path d="M10 18h44l-4-10H14z" fill="#e8dcc0"/><path d="M14 18v24M50 18v24M10 30h44" /><path d="M18 8l-2 10M26 8l-2 10M34 8v10M42 8l2 10" /><circle cx="22" cy="26" r="3" fill="#cdbb94"/><circle cx="30" cy="26" r="3" fill="#cdbb94"/><rect x="38" y="23" width="8" height="5" fill="#cdbb94"/>',
 walker:'<circle cx="28" cy="11" r="4" fill="#e8dcc0"/><path d="M21 8h14l-3-4h-8z" fill="#3b2f2a"/><path d="M28 15v14l-6 13M28 29l6 13M28 19l-7 6M28 19l9 4"/><path d="M40 4l-3 40" stroke-width="2"/><rect x="14" y="18" width="7" height="9" rx="2" fill="#cdbb94"/>',
 tree:'<path d="M32 4l-12 14h6L16 30h8L12 42h40L40 30h8L38 18h6z" fill="#cdbb94"/><path d="M32 42v4"/><path d="M32 1l1.5 3h3l-2.5 2 1 3-3-2-3 2 1-3-2.5-2h3z" fill="#e8c25a"/><circle cx="26" cy="24" r="1.5"/><circle cx="38" cy="33" r="1.5"/><circle cx="30" cy="36" r="1.5"/>',
 flags:'<path d="M8 10q24 14 48 0"/><path d="M14 13l3 8 4-6zM24 16l3 8 3-7zM34 16l3 7 3-8zM44 13l4 6 3-8z" fill="#cdbb94"/><path d="M32 22v22M26 44h12"/><path d="M28 28h8M28 34h8" opacity=".5"/>',
 cup:'<path d="M22 8h20v8a10 10 0 0 1-20 0z" fill="#e8c25a"/><path d="M22 11h-5a5 5 0 0 0 5 9M42 11h5a5 5 0 0 1-5 9"/><path d="M32 26v8M24 40h16v-6H24z" fill="#cdbb94"/><path d="M12 30c2 6 6 10 12 12M52 30c-2 6-6 10-12 12" opacity=".6"/>',
 cart:'<rect x="12" y="18" width="30" height="14" fill="#e8dcc0"/><rect x="16" y="10" width="10" height="8" fill="#cdbb94"/><rect x="28" y="12" width="9" height="6" fill="#cdbb94"/><circle cx="20" cy="38" r="5"/><circle cx="36" cy="38" r="5"/><path d="M42 22l12-6"/>',
 cake:'<rect x="16" y="24" width="32" height="14" rx="2" fill="#e8dcc0"/><path d="M16 29q4 3 8 0t8 0 8 0 8 0"/><path d="M24 24v-7M32 24v-8M40 24v-7"/><path d="M24 15q1-2 0-4M32 14q1-2 0-4M40 15q1-2 0-4" stroke="#c96a3a"/><path d="M12 40h40"/>',
 clash:'<path d="M8 10h22v12H18l-5 5v-5H8z" fill="#e8dcc0"/><path d="M34 20h22v12h-5v5l-5-5H34z" fill="#cdbb94"/><path d="M19 13v4M19 19v1M45 23v4M45 29v1" stroke-width="2.4"/>',
 cal:'<rect x="14" y="10" width="36" height="32" rx="2" fill="#e8dcc0"/><path d="M14 18h36M22 6v8M42 6v8"/><path d="M20 24h4M28 24h4M36 24h4M20 30h4M28 30h4M36 30h4M20 36h4M28 36h4" opacity=".6"/><circle cx="38" cy="36" r="4" fill="none" stroke="#c96a3a"/>',
 quill:'<path d="M46 4C30 10 22 22 18 38l4-1c3-12 10-22 24-33z" fill="#e8dcc0"/><path d="M18 38l-4 6"/><rect x="34" y="34" width="14" height="10" rx="2" fill="#cdbb94"/><path d="M38 34v-3h6v3"/>'};
const PICRX=[[/Nachwuchs|Freudige Nachricht|Geburt/,'pram'],[/Hochzeit/,'rings'],[/Feuer|Brand/,'fire'],[/Nachruf|Traurige/,'cross'],[/Markttag/,'stall'],[/Besuch im Gasthaus|Kaufmann|Wanderer/,'walker'],[/Weihnacht/,'tree'],[/begeistert|Regionalfest|Fest/,'flags'],[/siegt|gewinnt/,'cup'],[/Umzug|neues Zuhause/,'cart'],[/Geburtstag/,'cake'],[/Skandal|erschüttert|Streit/,'clash'],[/Jahresrückblick|Year in review/,'cal']];
const picSvg=(k,w)=>`<svg class="ppic" viewBox="0 0 64 48" width="${w||64}" height="${Math.round((w||64)*.75)}" fill="none" stroke="#3b2f2a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${PIC[k]||PIC.quill}</svg>`;
function artPic(a,lead){const bt=/^(Neu im Dorf|Neu gegründet): (.+)$/.exec(a.h);if(bt){const k=Object.keys(BT).find(t=>BT[t].n===bt[2]);if(k)return`<canvas class="ppic pbld" width="152" height="128" data-pk="${k}" style="width:${lead?120:76}px;height:${lead?101:64}px"></canvas>`}
 if(a.pl&&a.pl.length&&a._i!=null&&!/Jahresrückblick|Year in review|Markttag/.test(a.h))return`<div class="pavs">${a.pl.slice(0,2).map((q,k)=>pavHtml('p:'+a._i,k,lead)).join('')}</div>`;
 let k='quill';for(const[r,v]of PICRX)if(r.test(a.h)){k=v;break}return picSvg(k,lead?96:60)}
function paperPaint(root){try{pavPaint(root)}catch(e){}for(const cv of (root||document).querySelectorAll('canvas[data-pk]')){const k=cv.dataset.pk,c=cv.getContext('2d'),d=BT[k];if(!d)continue;const o=LW;LW=1.8;try{const s2=d.w===3||d.h===3?.75:1;c.setTransform(s2,0,0,s2,0,0);drawBldg(c,k,1,76/s2,(d.kind==='deco'?96:104)/s2,0,null,0,true,null,'L',0)}catch(e){}LW=o}}

// ===================== Bilder der Leute in Neuigkeiten und Dorfbote =====================
// Wer in einer Meldung namentlich vorkommt, wird mit seinem Aussehen gespeichert (auch nach dem Tod noch zeichenbar).
function namesIn(s){const out=[];if(!S||!S.p)return out;for(const p of S.p){if(out.length>=2)break;if(s.includes(p.first+' '+p.sur))out.push(p)}
 if(out.length<2){const cnt={};for(const p of S.p)cnt[p.first]=(cnt[p.first]||0)+1;for(const p of S.p){if(out.length>=2)break;if(out.includes(p)||cnt[p.first]>1||p.first.length<3)continue;const i=s.indexOf(p.first);if(i<0)continue;const a=s[i-1],b=s[i+p.first.length];if((!a||!/[A-Za-zÄÖÜäöüß]/.test(a))&&(!b||!/[A-Za-zÄÖÜäöüß]/.test(b)))out.push(p)}}
 return out.map(p=>({id:p.id,first:p.first,sur:p.sur,sex:p.sex,kid:!!p.kid,born:p.born,look:p.look}))}
{const o=news;news=function(s){o(s);try{if(!window.TUT&&S.news[0]&&S.news[0].s===s){const pl=namesIn(s);if(pl.length)S.news[0].pl=pl}}catch(e){}}}
{const o=press;press=function(h,t){const n0=(S.paper||[]).length,top=S.paper&&S.paper[0];o(h,t);try{if(!window.TUT&&S.paper&&S.paper[0]&&S.paper[0]!==top){const pl=namesIn(h+' '+(t||''));if(pl.length)S.paper[0].pl=pl}}catch(e){}}}
const pavHtml=(src,k,big)=>`<canvas class="pav${big?' big':''}" width="${big?96:72}" height="${big?96:72}" data-pav="${src}:${k}"></canvas>`;
function pavPaint(root){for(const cv of(root||document).querySelectorAll('canvas[data-pav]')){const[w,i,k]=cv.dataset.pav.split(':'),L=w==='n'?S.news:S.paper,e=L&&L[+i],pp=e&&e.pl&&e.pl[+k];if(!pp)continue;
 const c=cv.getContext('2d'),W=cv.width;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,W);c.fillStyle=w==='n'?'#e9eef6':'#efe5cc';c.beginPath();c.arc(W/2,W/2,W/2,0,6.283);c.fill();c.save();c.beginPath();c.arc(W/2,W/2,W/2-1,0,6.283);c.clip();
 const s=W/(pp.kid?16:20),o=LW;try{LW=1.4;person(c,pp,W/2,W*(pp.kid?1.62:1.72),s,null,0,false,0,true)}catch(e){}LW=o;c.restore()}}

// ---------- Eisloch: Im Winter hacken Fischer am Fluss oder Weiher morgens erst ein Loch ins Eis. Über Nacht friert es wieder zu. ----------
const ICEW=i=>TT[i]===1||TT[i]===3,IHC=new Map();
// Jeder Fischer hackt sein eigenes Eisloch (möglichst weit auseinander) und hält die Angelschnur genau hinein.
function iceHoles(b,g){if(SEA!==0||!b||b.type!=='fischer'||!built(b))return[];const day=Math.floor(g/24),k=day+':'+netVer+':'+S.p.length,c0=IHC.get(b.id);if(c0&&c0.k===k)return c0.v;let v=[];
 const c=[];for(const s of workSpots(b)){const X=Math.floor(s[0]),Y=Math.floor(s[1]);for(const[a,d]of NB){const x=X+a,y=Y+d;if(inMap(x,y)&&ICEW(ix(x,y)))c.push({spot:[X+.5+a*.28,Y+.5+d*.28],hole:[x+.5-a*.18,y+.5-d*.18]})}}
 const dow=day%7,ws=workers(b).filter(p=>worksOn(p,dow,CARE)).sort((a,q)=>a.id-q.id);
 // Eislöcher anderer Fischerhütten am selben Ufer nicht mitbenutzen (mindestens anderthalb Felder Abstand)
 {const tk=S.b.filter(x=>x.type==='fischer'&&x.id<b.id&&built(x)).flatMap(x=>iceHoles(x,g)).map(o=>o.hole),far=o=>tk.every(q=>Math.hypot(q[0]-o.hole[0],q[1]-o.hole[1])>=1.6),cf=c.filter(far);if(cf.length)c.splice(0,c.length,...cf)}
 if(c.length&&ws.length){const n=Math.min(c.length,ws.length),first=c[(hsh(b.id,day)*c.length)|0];v=[first];
  while(v.length<n){let best=null,bd=-1;for(const o of c){if(v.includes(o))continue;const d=Math.min(...v.map(q=>Math.hypot(q.hole[0]-o.hole[0],q.hole[1]-o.hole[1])));if(d>bd){bd=d;best=o}}if(!best)break;v.push(best)}
  v=v.map((o,i)=>{const mine=ws.filter((p,j)=>j===i);const h0=Math.min(...mine.map(p=>jobHrs(p)[0]));return Object.assign({},o,{h0:h0+.35,h1:h0+1.15,ids:mine.map(p=>p.id)})});
  // Wer übrig bleibt (mehr als zwei je Loch, weil das Ufer zu kurz ist), geht zum Loch mit den wenigsten Leuten
  for(const p of ws)if(!v.some(o=>o.ids.includes(p.id))){const o=v.slice().sort((a,q)=>a.ids.length-q.ids.length)[0];o.ids.push(p.id)}}
 IHC.set(b.id,{k,v});return v}
function iceHole(b,g,p){const v=iceHoles(b,g);if(!v.length)return null;return p&&v.find(o=>o.ids.includes(p.id))||v[0]}
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&t.anim==='fish'&&(!t.roam||!t.roam.length))return Object.assign({},t,{hide:true,anim:null,roam:null});if(t&&t.anim==='fish'&&SEA===0&&typeof t.key==='string'&&/^w\d+$/.test(t.key)){const H=iceHole(byId(+t.key.slice(1)),g,p);if(H){const k2=H.ids.indexOf(p.id),f0=[H.hole[0]-.234,H.hole[1]+.359],okT=q=>{const X=Math.floor(q[0]),Y=Math.floor(q[1]);if(!inMap(X,Y))return false;const i=ix(X,Y);return!TREE[i]&&!OCC[i]&&!ELEV[i]&&TT[i]!==4},sp=k2>0?[f0[0]+.45*k2,f0[1]+.2*k2]:okT(f0)?f0:H.spot,r=[sp];
  return(g%24)<H.h1?Object.assign({},t,{key:t.key+'c',anim:'chop',roam:r,exact:1}):Object.assign({},t,{roam:r,exact:1})}}}catch(e){}return t}}
function iceObs(ob,t,vis){if(SEA!==0)return;const g=gNow(),h=g%24;for(const b of S.b){if(b.type!=='fischer')continue;for(const H of iceHoles(b,g)){if(h<H.h0)continue;
 const[x,y]=H.hole;if(vis&&!vis(x,y,40))continue;const pr=clamp((h-H.h0)/(H.h1-H.h0),0,1),fr=h>=21?clamp((h-21)/3,0,1):0,w=W2(x,y);
 ob.push([x+y-1.6,()=>{ctx.save();ctx.translate(w[0],w[1]);
  // Risse im Eis, dann das offene Loch mit Eisbrocken am Rand
  ctx.strokeStyle='rgba(120,150,180,.8)';ctx.lineWidth=1;for(let k=0;k<6;k++){const a=k*1.05+hsh(b.id,k)*.5,l=(5+hsh(k,b.id)*7)*Math.min(1,.4+pr);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*l*1.6,Math.sin(a)*l*.8);ctx.stroke()}
  const r=7*pr;if(r>.5){ctx.fillStyle=fr?`rgba(${Math.round(28+150*fr)},${Math.round(52+140*fr)},${Math.round(80+130*fr)},1)`:'#1f3a55';ctx.beginPath();ctx.ellipse(0,0,r*1.5,r*.75,0,0,6.283);ctx.fill();
   ctx.strokeStyle='rgba(235,245,252,.9)';ctx.lineWidth=1.2;ctx.stroke();if(!fr&&pr>=1){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(0,0,r*.9*(.6+.4*Math.sin(t*1.5)),r*.45,0,0,6.283);ctx.stroke()}
   ctx.fillStyle='#eef6fb';for(let k=0;k<5;k++){const a=k*1.26+hsh(b.id,k+9),d=r*1.5+2;ctx.beginPath();ctx.ellipse(Math.cos(a)*d,Math.sin(a)*d*.5,2.2,1.2,a,0,6.283);ctx.fill()}}
  ctx.restore()}])}}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{iceObs(ob,t,vis)}catch(e){}}}

// ---------- Dorfplatz: Winterschmuck und eine Belegung ohne Überlappung ----------
// Winterschmuck (s:'w') steht nur im Winter. Christbaum, Schneemann und Eisskulptur (per) gelten für einen Winter und werden im Frühling abgebaut, der Glühweinstand wird eingelagert.
// Jahreszeiten-Schmuck: s = Jahreszeit (0 Winter … 3 Herbst, alt 'w' = Winter). per = gilt eine Saison und wird danach abgebaut, sonst eingelagert.
const decS=d=>d.s==='w'?0:d.s,nextY=s=>yearOf(curW())+(SEA<=s?0:1),winterIdx=()=>nextY(0);
function decorOn(id){if(!(S.decV>=1))decorMig();const d=DECOR.find(x=>x.id===id);if(!d||!S.decor.includes(id))return false;if(d.s==null)return true;if(SEA!==decS(d))return false;return!d.per||(S.decY||{})[id]===yearOf(curW())}
function decorOwned(id){if(!(S.decV>=1))decorMig();const d=DECOR.find(x=>x.id===id);if(!d||!S.decor.includes(id))return false;return!d.per||(S.decY||{})[id]>=nextY(decS(d))}
function decorMig(){if(S.decV>=1)return;S.decY=S.decY||{};for(const id of S.decor||[]){const d=DECOR.find(x=>x.id===id);if(d&&d.per)S.decY[id]=winterIdx()}S.decV=1}
function decorSeason(){if(!S.decor)return;const gone=[];S.decor=S.decor.filter(id=>{const d=DECOR.find(x=>x.id===id);if(d&&d.per&&SEA!==decS(d)&&((S.decY||{})[id]??-1)<nextY(decS(d))){gone.push(d);return false}return true});
 if(gone.length)news(LANG==='en'?`The season is over: decorations on the village square have been taken down (${gone.map(d=>tr(d.n)).join(', ')}). Next year you can put up new ones.`:`Die Saison ist vorbei: Schmuck auf dem Dorfplatz ist abgebaut (${gone.map(d=>d.n).join(', ')}). Im nächsten Jahr kannst du neuen aufstellen.`)}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{decorMig();decorSeason()}catch(e){console.error(e)}return r}}
