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
function iceHole(b,g){if(SEA!==0||!b||b.type!=='fischer'||!built(b))return null;const day=Math.floor(g/24),k=day+':'+netVer+':'+S.p.length,c0=IHC.get(b.id);if(c0&&c0.k===k)return c0.v;let v=null;
 const c=[];for(const s of workSpots(b)){const X=Math.floor(s[0]),Y=Math.floor(s[1]);for(const[a,d]of NB){const x=X+a,y=Y+d;if(inMap(x,y)&&ICEW(ix(x,y)))c.push({spot:[X+.5+a*.28,Y+.5+d*.28],hole:[x+.5-a*.18,y+.5-d*.18]})}}
 if(c.length){const o=c[(hsh(b.id,day)*c.length)|0],dow=day%7;let h0=null;for(const p of workers(b))if(worksOn(p,dow,CARE)){const j=jobHrs(p)[0];if(h0==null||j<h0)h0=j}
  if(h0!=null){o.h0=h0+.35;o.h1=h0+1.15;v=o}}
 IHC.set(b.id,{k,v});return v}
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&t.anim==='fish'&&SEA===0&&typeof t.key==='string'&&/^w\d+$/.test(t.key)){const H=iceHole(byId(+t.key.slice(1)),g);if(H){const r=[H.spot];
  return(g%24)<H.h1?Object.assign({},t,{key:t.key+'c',anim:'chop',roam:r}):Object.assign({},t,{roam:r})}}}catch(e){}return t}}
function iceObs(ob,t,vis){if(SEA!==0)return;const g=gNow(),h=g%24;for(const b of S.b){if(b.type!=='fischer')continue;const H=iceHole(b,g);if(!H||h<H.h0)continue;
 const[x,y]=H.hole;if(vis&&!vis(x,y,40))continue;const pr=clamp((h-H.h0)/(H.h1-H.h0),0,1),fr=h>=21?clamp((h-21)/3,0,1):0,w=W2(x,y);
 ob.push([x+y-1.6,()=>{ctx.save();ctx.translate(w[0],w[1]);
  // Risse im Eis, dann das offene Loch mit Eisbrocken am Rand
  ctx.strokeStyle='rgba(120,150,180,.8)';ctx.lineWidth=1;for(let k=0;k<6;k++){const a=k*1.05+hsh(b.id,k)*.5,l=(5+hsh(k,b.id)*7)*Math.min(1,.4+pr);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*l*1.6,Math.sin(a)*l*.8);ctx.stroke()}
  const r=7*pr;if(r>.5){ctx.fillStyle=fr?`rgba(${Math.round(28+150*fr)},${Math.round(52+140*fr)},${Math.round(80+130*fr)},1)`:'#1f3a55';ctx.beginPath();ctx.ellipse(0,0,r*1.5,r*.75,0,0,6.283);ctx.fill();
   ctx.strokeStyle='rgba(235,245,252,.9)';ctx.lineWidth=1.2;ctx.stroke();if(!fr&&pr>=1){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(0,0,r*.9*(.6+.4*Math.sin(t*1.5)),r*.45,0,0,6.283);ctx.stroke()}
   ctx.fillStyle='#eef6fb';for(let k=0;k<5;k++){const a=k*1.26+hsh(b.id,k+9),d=r*1.5+2;ctx.beginPath();ctx.ellipse(Math.cos(a)*d,Math.sin(a)*d*.5,2.2,1.2,a,0,6.283);ctx.fill()}}
  ctx.restore()}])}}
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
// Belegung: Mitte = Brunnen. Jedes Ding bekommt ein eigenes Feld. Große Dinge (Karussell, Pavillon, Zirkuszelt) halten die Nachbarfelder frei.
// Umriss des Platzes: ist er (mit Erweiterungen) ein volles Rechteck, hängen Lampions und Laternen an dessen Rand, sonst am Grundplatz
function plazaBox(pz){const T=bTiles(pz);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of T){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1)}
 const set=new Set(T.map(([x,y])=>x+','+y));let full=true;for(let y=y0;y<y1&&full;y++)for(let x=x0;x<x1;x++)if(!set.has(x+','+y)){full=false;break}
 return full&&(x1-x0>3||y1-y0>3)?{x0,y0,x1,y1,big:1}:{x0:pz.x,y0:pz.y,x1:pz.x+3,y1:pz.y+3}}
function plazaPosts(pz){const B=plazaBox(pz),mx=(B.x0+B.x1)/2,my=(B.y0+B.y1)/2;return[[mx,B.y0+.05],[B.x1-.05,my],[mx,B.y1-.05],[B.x0+.05,my]]}
const PLK=[[-1,-1],[1,-1],[1,1],[-1,1]],PLE=[[0,-1],[1,0],[0,1],[-1,0]];const PLC={k:'',v:null};
function plazaLayout(pz){const g=gNow(),day=Math.floor(g/24),te=typeof tempActive==='function'&&tempActive(),fa=festActive(),hol=typeof holG==='function'&&holG(g),[mo]=mdOf(doyOf(g)),vis=S.decor.filter(decorOn);
 const k=[pz.id,pz.x,pz.y,(pz.ext||[]).length,vis.join(','),te?te.id:'',fa?S.fest.id+(S.fest.n||0):'',mo===4?'mai':'',hol&&hol.id==='jo'?'jo':''].join('|');if(PLC.k===k)return PLC.v;
 const cx=pz.x+1.5,cy=pz.y+1.5,key=(o)=>Math.floor(cx+o[0])+','+Math.floor(cy+o[1]),occ=new Set([key([0,0])]),obj=new Set(),half=new Set(),bigs=new Set(),pos=new Map();
 const ext=(pz.ext||[]).map(([x,y])=>[x+.5-cx,y+.5-cy]),nb=(o,L)=>L.map(([a,b])=>key([o[0]+a,o[1]+b]));
 // Jedes Ding hält rundum ein Feld Abstand zu allen anderen. Nur Marktstände dürfen nebeneinander stehen.
 const solid=new Set(),take=(id,list,_big,stall)=>{for(const o of list){const kk=key(o);if(occ.has(kk)||half.has(kk))continue;
   if(nb(o,[...PLE,...PLK]).some(n=>solid.has(n)||!stall&&obj.has(n)))continue;
   occ.add(kk);obj.add(kk);if(!stall)solid.add(kk);pos.set(id,o);return o}return null};
 if(te&&te.id==='eisbahn')for(const o of plazaBox(pz).big?[...PLE,...PLK]:PLE)occ.add(key(o));
 // Laternenpfähle stehen auf der Kante zwischen Randfeld und Erweiterung: das Feld dahinter bleibt frei
 if(vis.includes('laternen'))for(const[a,b]of plazaPosts(pz))half.add(Math.floor(a)+','+Math.floor(b));
 if(te&&te.id==='kegeln'){const side=[[-1,-1],[-1,0],[-1,1]].every(o=>!occ.has(key(o)))?-1:1;for(const y of[-1,0,1]){const kk=key([side,y]);occ.add(kk);obj.add(kk);solid.add(kk)}pos.set('temp',[side,0])}
 if(mo===4)take('mai',[[-1,1],...PLK,...PLE,...ext]);
 if(hol&&hol.id==='jo')take('fire',[[0,1],...PLE,...ext]);
 const ord=['karussell','pavillon','bude','tanne','erntekrone','schirm','eisfigur','kuerbis','blumen','schneemann'].filter(id=>vis.includes(id));
 // Außen zuerst: so passen auf einen vergrößerten Platz mehr Dinge mit Abstand. Der Christbaum steht möglichst hinten.
 const ch=o=>Math.max(Math.abs(o[0]),Math.abs(o[1])),ALL=[...PLK,...PLE,...ext],outer=back=>ALL.slice().sort((a,b)=>ch(b)-ch(a)||(back?(a[0]+a[1])-(b[0]+b[1]):(b[0]-b[1])-(a[0]-a[1])));
 if(te&&te.id==='zirkus')take('temp',outer(false));
 if(te&&te.id==='kasperle')take('temp',outer(false));
 if(vis.includes('tanne'))take('d:tanne',outer(true));
 for(const id of ord)if(id!=='tanne')take('d:'+id,outer(false));
 if(fa&&S.fest.id==='markttag'){const n=Math.max(2,Math.min(8,S.fest.n||3));for(let i=0;i<n;i++)take('st'+i,[...PLE,...ext,...PLK],0,1)}
 const hidden=ord.filter(id=>!pos.has('d:'+id));PLC.k=k;PLC.v={pos,occ,hidden};return PLC.v}
// PZOFF-Punkte (Maibaum, Johannisfeuer) folgen der Belegung
{const o=pzPt;pzPt=function(pz,k){try{const q=plazaLayout(pz).pos.get(k);if(q)return[pz.x+1.5+q[0],pz.y+1.5+q[1]]}catch(e){}return o(pz,k)}}
// Marktstand: Tisch mit Waren unter einer gestreiften Plane
function marketStall(c,x,y,k,lit,L){const P=isoP(x,y),cols=[['#b8433a','#f3e9d6'],['#2f6f8f','#f3e9d6'],['#3e7a52','#f3e9d6'],['#c08a1e','#f3e9d6']][k%4];
 box(c,P,-.24,-.16,.24,.16,0,10,'#c99a66','#a8784e','#8a5a38');
 const goods=[['#d9733a','#e8b84a','#c4442e'],['#8a5a38','#c9a46a','#e8dcc0'],['#6a9a4a','#a8c45a','#d9473e'],['#e8dcc0','#b0a090','#7a6a5a']][(k*7)%4];for(let i=0;i<4;i++){const q=P(-.15+i*.1,-.03+(i%2)*.07,10);el(c,q[0],q[1]-2,3,2.1,goods[i%3])}
 for(const[a,b]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]]){const p=P(a,b,0);ln(c,p,[p[0],p[1]-24],OUT,LW*1.4);ln(c,p,[p[0],p[1]-24],'#8a5a38',LW*.7)}
 for(let i=0;i<4;i++){const u0=i/4,u1=(i+1)/4,A=P(-.28+.56*u0,-.22,24),B=P(-.28+.56*u1,-.22,24),C2=P(-.28+.56*u1,.22,20),D2=P(-.28+.56*u0,.22,20);pf(c,[A,B,C2,D2],cols[i%2])}
 if(L&&lit>.05){const q=P(0,0,18);L.push([q[0],q[1],30,lit*.6,'#ffcf6a'])}}

// ---------- Dorfplatz-Eingänge: pro Seite (Richtung) nur ein Weg, der als Eingang an den Platz anschließt ----------
// Gemerkt in pz.pe[k] (k = Richtung vom Platz zum Weg, Index in NB). Fällt der Weg weg, rückt der nächste Weg an dieser Seite nach.
const PENT={v:-1,s:new Set()};
function plazaEnts(){if(PENT.v===netVer)return PENT.s;PENT.v=netVer;const out=new Set(),pz=plazaB();if(!pz){PENT.s=out;return out}
 pz.pe=pz.pe||{};const T=bTiles(pz),P=new Set(T.map(([x,y])=>ix(x,y))),mx=T.reduce((s,t)=>s+t[0],0)/T.length,my=T.reduce((s,t)=>s+t[1],0)/T.length;
 for(let k=0;k<4;k++){const[a,b]=NB[k],cand=[];for(const[x,y]of T){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const r=ix(nx,ny);if(ROAD[r]&&!PLZ[r]&&!P.has(r))cand.push(r)}
  let e=pz.pe[k];if(!cand.includes(e)){e=cand.sort((p,q)=>(ROOTM&&ROOTM[q]?1:0)-(ROOTM&&ROOTM[p]?1:0)||Math.hypot(tX(p)-mx,tY(p)-my)-Math.hypot(tX(q)-mx,tY(q)-my))[0];if(e!=null)pz.pe[k]=e;else delete pz.pe[k]}
  if(e!=null)out.add(e*4+k)}
 PENT.s=out;return out}

// ---------- Einmalig: Eingangsfeld vor die gezeichnete Tür legen, fehlende Wegstücke kostenlos bauen ----------
function doorMig(){if(!S||S.doorV>=1)return;let n=0;for(const b of S.b){const d=DB(b);if(!b.ent||d.plaza||d.kind==='deco'||(b.face!=='L'&&b.face!=='R'))continue;const en=entOf(b.type,b.x,b.y,b.id,b.rot);if(!en)continue;if(en.e[0]!==b.ent[0]||en.e[1]!==b.ent[1]||en.face!==b.face){b.ent=en.e;b.face=en.face;n++}}
 S.doorV=1;if(n){rebuildNet();try{save()}catch(e){}}return n}
{const o=initAdvance;initAdvance=function(...a){try{doorMig()}catch(e){console.error(e)}return o.apply(this,a)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{doorMig()}catch(e){}return r}}
