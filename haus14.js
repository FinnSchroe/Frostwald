function chairP(add,chair,x,y,bk){add(x+y+(bk==='s'||bk==='e'?.22:-.22),()=>chair(x,y,bk))}
// Seitenleiste im Rathaus: wer hier arbeitet, Sitzungen, Empfang
{const o=renderRoomSide;renderRoomSide=function(){const b=byId(roomB);if(!b||b.type!=='rathaus')return o();const EN=LANG==='en',m=S.p.find(p=>p.id===S.mayor),R=b,E=S.recv&&!S.recv.done&&S.recv.b===b.id?S.recv:null;$('rT').textContent=EN?'Town hall':'Rathaus';
 let h=`<p>${EN?'The pride of the village: the mayor’s office, the council chamber and a ballroom for receptions. Tap a room in the picture to look closer.':'Der Stolz des Dorfs: Amtszimmer, Ratssaal und ein Ballsaal für Empfänge. Tippe im Bild auf einen Raum, um ihn größer zu sehen.'}</p>`;
 h+=`<div class="kasse"><b>${m?(EN?`${esc(m.first)} works here full time as mayor`:`${esc(m.first)} arbeitet hier ganztags als ${m.sex==='f'?'Bürgermeisterin':'Bürgermeister'}`):(EN?'There is no mayor yet':'Noch gibt es keine Bürgermeisterin und keinen Bürgermeister')}</b><p>${m?(EN?'Monday to Friday in the mayor’s office. In return all workshops get +4 %.':'Montag bis Freitag im Amtszimmer. Dafür bekommen alle Betriebe +4 %.'):(EN?'Choose one under People → Community; that person then moves to the town hall and gives up the old job.':'Wähle jemanden unter Leute → Gemeinde. Die Person wechselt dann ins Rathaus und gibt ihre alte Arbeit auf.')}</p></div>`;
 if(m)h+=personRow(m);
 h+=`<h3>${EN?'Council':'Gemeinderat'}</h3><p>${typeof sessNextTxt==='function'?sessNextTxt(EN):''}</p>`;
 const G=E?E.guests.map(id=>S.p.find(p=>p.id===id)).filter(Boolean):recvGuests(),c=recvCost(),cool=recvCool();
 h+=`<h3>${EN?'Reception in the ballroom':'Empfang im Ballsaal'}</h3><p>${EN?`The doctor and the priest always come. Others rotate from the upper circles (council, business owners, pharmacy, teachers), plus a few quite different people for a mix. Everyone brings their partner. At most ${RECCAP} guests. In the evening from 7 pm there is a speech, music and dancing.`:`Arzt und Pfarrer sind immer dabei. Dazu kommen wechselnd Leute aus den gehobenen Kreisen, also Gemeinderat, Geschäftsleute, Apotheke und Lehrkräfte, und ein paar ganz andere zur Mischung. Wer kommt, bringt den Partner mit. Höchstens ${RECCAP} Gäste. Abends ab 19 Uhr gibt es eine Rede, Musik und Tanz.`}</p>
  <p>${EN?'What it brings: guests +10 satisfaction and a little festive spirit, everyone else +1, a few new friendships among the guests.':'Was es bringt: Gäste +10 Zufriedenheit und etwas Festschwung, alle anderen +1, ein paar neue Freundschaften unter den Gästen.'}</p>`;
 h+=`<div class="kasse"><b>${E?(EN?`Planned: ${E.day===Math.floor(gNow()/24)?'today':E.day===Math.floor(gNow()/24)+1?'tomorrow':'the day after tomorrow'} at 7 pm with ${G.length} guests`:`Geplant: ${E.day===Math.floor(gNow()/24)?'heute':E.day===Math.floor(gNow()/24)+1?'morgen':'übermorgen'} um 19 Uhr mit ${G.length} Gästen`):(EN?`Would be invited (${G.length})`:`Eingeladen würden (${G.length})`)}</b><p>${G.map(p=>esc(p.first+' '+p.sur)).join(', ')||'—'}</p></div>`;
 h+=E?'':`<button class="btn" data-recv${!m||cool>0||S.pts<c?' disabled':''}>${EN?`Hold a reception · ${c} points`:`Empfang ausrichten · ${c} Punkte`}</button>${cool>0?`<p class="lt">${EN?`Next reception in ${dur(realMin(cool))}.`:`Nächster Empfang in ${dur(realMin(cool))}.`}</p>`:''}`;
 $('rB').innerHTML=h}}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-recv]');if(x&&!x.disabled){e.stopPropagation();holdRecv();try{renderRoomSide()}catch(er){}}},true);
// ===== 6.15 (Finn): Fischer verteilen sich auch ohne Eis am Ufer =====
// Jeder Fischer bekommt vormittags und nachmittags einen eigenen Platz am Wasser, möglichst weit von den anderen (auch von anderen Fischerhütten), bis zu 6 Felder von der Hütte entfernt.
const FSPC=new Map();
function fishSpots(b,g){const day=Math.floor(g/24),half=(g%24)<12.5?0:1,k=day+':'+half+':'+netVer+':'+S.p.length,c0=FSPC.get(b.id);if(c0&&c0.k===k)return c0.v;
 const PS=typeof plotSet==='function'?plotSet():null,c=[];for(const i of ringTiles(b,6)){if(TREE[i]||ROAD[i]||PS&&PS.has(i)&&PS.get(i)!==b.id)continue;const X=tX(i),Y=tY(i);for(const[a,d]of NB){const x=X+a,y=Y+d;if(inMap(x,y)&&WET(ix(x,y))){c.push([X+.5+a*.4,Y+.5+d*.4]);break}}}
 const ws=workers(b).filter(p=>worksOn(p,day%7,CARE)).sort((a,q)=>a.id-q.id);let v=[];
 // 6.23 (Finn): nur Uferplätze, die man vom Betrieb aus auch zu Fuß erreicht (sonst blieb der Fischer an der Tür stehen und angelte im Trockenen)
 const st=b.ent||[b.x,b.y],RC=new Map(),reach=o=>{const k=Math.floor(o[0])+','+Math.floor(o[1]);if(!RC.has(k)){const pp=roamPath(st,[Math.floor(o[0]),Math.floor(o[1])],3000);RC.set(k,!!(pp&&pp.length)||Math.floor(o[0])===st[0]&&Math.floor(o[1])===st[1])}return RC.get(k)};
 const tk=S.b.filter(x=>x.type==='fischer'&&x.id<b.id&&built(x)).flatMap(x=>fishSpots(x,g)),cr=c.filter(reach),cf=cr.filter(o=>tk.every(q=>Math.hypot(q[0]-o[0],q[1]-o[1])>=1.6)),C=cf.length?cf:cr;
 if(C.length&&ws.length){v=[C[(hsh(b.id*3+half,day)*C.length)|0]];while(v.length<Math.min(C.length,ws.length)){let best=null,bd=-1;for(const o of C){if(v.includes(o))continue;const d=Math.min(...v.map(q=>Math.hypot(q[0]-o[0],q[1]-o[1])));if(d>bd){bd=d;best=o}}if(!best)break;v.push(best)}}
 FSPC.set(b.id,{k,v,ids:ws.map(p=>p.id)});return v}
{const o=targetOf;targetOf=function(p,g){const t=o(p,g);try{if(SEA!==0&&t&&t.anim==='fish'&&typeof t.key==='string'&&/^w\d+$/.test(t.key)){const b=byId(+t.key.slice(1));if(b){const v=fishSpots(b,g),ids=FSPC.get(b.id).ids,i=ids.indexOf(p.id);if(v.length&&i>=0)return Object.assign({},t,{roam:[v[i%v.length]],exact:1});if(!v.length)return Object.assign({},t,{hide:true,anim:null,roam:null})}}}catch(e){}return t}}
// 6.19 (Finn): nachts nach dem Klo direkt zurück ins Bett, mit passendem Text
{const o=doingOf;doingOf=function(p){const r=o.apply(this,arguments);try{const a=A.get(p.id),h=gNow()%24;if(a&&!a.hide&&p.home&&a.key==='h'+p.home&&h<5&&a.path&&a.path.length&&(r==='ist auf dem Heimweg'||r==='schläft'))return'tapst schlaftrunken zurück ins Bett'}catch(e){}return r}}
// 6.21 (Finn): Wer irgendwo verweilt, steht nicht mit anderen auf demselben Feld. Wer zuerst da war, bleibt;
// die anderen rücken auf ein freies Nachbarfeld (erst gerade, dann schräg) und gehen dort hin. Geht das nicht, verteilen sie sich innerhalb des Feldes.
// Ausnahmen: feste Plätze (exact), Arbeits-/Sitz-/Tanzhaltungen, Verkäufer am Stand, Schlittschuh.
const SPRD_OK=new Set([undefined,null,'chat','play']),SPRD_NB=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],SPRD_IN=[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3],[.24,.24],[-.24,-.24],[.24,-.24],[-.24,.24]];
let SPRDT=0;
function sprdLand(k){return ELEV[k]===0&&!TT[k]&&!OCC[k]&&!TREE[k]&&!yardAt(k)}
function spreadAgents(dt){SPRDT+=dt;const occ=new Map(),el=[];
 for(const p of S.p){const a=A.get(p.id);if(!a||a.hide)continue;
  if(a.path.length||a.rp){a.sp=null;a.st0=null;continue}
  if(a.st0==null)a.st0=SPRDT;
  const t=a.sp?a.sp[2]:ix(Math.floor(a.x),Math.floor(a.y)),gl=a.goal||{};
  if(gl.exact||a.skate||!SPRD_OK.has(a.anim)||/^(ms|kl)/.test(a.key||'')){occ.set(t,(occ.get(t)||0)+1);continue}
  el.push([a,t,p.id,gl])}
 el.sort((x,y)=>x[0].st0-y[0].st0||x[2]-y[2]);
 for(const[a,t,,gl]of el){
  if(!occ.has(t)){occ.set(t,1);if(a.sp&&a.sp[3]!=null&&a.sp[2]===t){}continue}
  const cx=tX(t),cy=tY(t),inB=OCC[t]&&!PLZ[t]?OCC[t]:0;let best=-1;
  for(const[dx,dy]of SPRD_NB){const x=cx+dx,y=cy+dy;if(!inMap(x,y))continue;const k=ix(x,y);if(occ.has(k))continue;
   if(inB?OCC[k]===inB:gl.yard?sprdLand(k)&&!(yardAt(k)):(walkable(k)||sprdLand(k))){best=k;break}}
  if(best>=0){occ.set(best,1);a.sp=[tX(best)+.5+a.o*.6,tY(best)+.5-a.o*.6,best]}
  else{const n=occ.get(t)||1;occ.set(t,n+1);const o=SPRD_IN[n%SPRD_IN.length];a.sp=[cx+.5+o[0],cy+.5+o[1],t,n]}}
 for(const[a]of el){if(!a.sp)continue;const dx=a.sp[0]-a.x,dy=a.sp[1]-a.y,d=Math.hypot(dx,dy),st=1*dt;
  if(d<.02)continue;if(d<=st||d>2.5){a.x=a.sp[0];a.y=a.sp[1];a.tx=Math.floor(a.x);a.ty=Math.floor(a.y)}else{a.x+=dx/d*st;a.y+=dy/d*st;a.mv=true;a.ph+=dt*10}}}
{const o=updAgents;updAgents=function(dt,g){o.apply(this,arguments);try{spreadAgents(dt)}catch(e){}}}

// ===== 6.26 (Finn): Klo ins Haus verlegen =====
// Für Kate und Bauernhaus: teuer gekauft, danach fällt das Klohäuschen weg. Man tippt im Haus an eine Wand, dort entsteht eine abgetrennte Klo-Ecke
// (b.wc={s:'B'|'L',a}: an der Rückwand ab x=a bzw. an der linken Wand ab y=a, 1,3 breit und 1,2 tief). Möbel und Betten bleiben draußen.
const WCW=1.3,WCD=1.2,wcPrice=()=>Math.round(260*priceI());let WCPL=null;
function wcRect(b){const w=b&&b.wc;if(!w)return null;return w.s==='B'?[w.a,0,w.a+WCW,WCD]:[0,w.a,WCD,w.a+WCW]}
function wcBad(b,s,a){const EN=LANG==='en',r=s==='B'?[a,0,a+WCW,WCD]:[0,a,WCD,a+WCW],ov=(a0,a1,b0,b1)=>a0<b1&&b0<a1;
 if(s==='B'&&(ov(r[0],r[2],1.3,3.2)))return EN?'The window is there.':'Dort ist das Fenster.';
 if(s==='B'&&ov(r[0],r[2],4.6,5.75))return EN?'The clothes rack hangs there.':'Dort hängt die Kleiderleiste.';
 if(s==='L'&&ov(r[1],r[3],RY-1.45,RY))return EN?'That is in front of the door.':'Das wäre vor der Tür.';
 if(s==='L'&&ov(r[1],r[3],3.6,4.55))return EN?'The shelf hangs there.':'Dort hängt das Wandbrett.';
 const it=roomItems(b),pos=b[IK()[1]]||{};for(const sl in FURNR){if(!it[sl])continue;const p=pos[sl]||DEFPOS[sl],o=ORG[sl],rr=FURNR[sl]*.8;if([[p[0]+(o?.35:0),p[1]+(o?.3:0)],[p[0],p[1]]].some(([cx,cy])=>Math.hypot(cx-clamp(cx,r[0],r[2]),cy-clamp(cy,r[1],r[3]))<rr))return EN?'Furniture is in the way. Move it first.':'Da steht ein Möbelstück. Verschieb es erst.'}
 for(const q of BHIT){if(!q.bd)continue;if(ov(r[0],r[2],q.x0,q.x0+q.wdt)&&ov(r[1],r[3],q.y0,q.y0+1.85))return EN?'A bed is in the way. Move it first (Beds tab).':'Da steht ein Bett. Verschieb es erst (Reiter Betten).'}
 return''}
function wcPush(b,x,y,m){const r=wcRect(b);if(!r||RV!==(b.wc.rv||'one'))return[x,y];m=m||.5;if(x>r[2]+m||y>r[3]+m||x<r[0]-m||y<r[1]-m)return[x,y];
 const c=[[r[2]+m,y],[x,r[3]+m],[r[0]-m,y],[x,r[1]-m]].filter(p=>p[0]>.3&&p[1]>.3&&p[0]<RX-.3&&p[1]<RY-.3);c.sort((p,q)=>Math.hypot(p[0]-x,p[1]-y)-Math.hypot(q[0]-x,q[1]-y));return c[0]||[x,y]}
function wcDraw(c,R,u,b,t,add,L){const r=wcRect(b),s=b.wc.s,[x0,y0,x1,y1]=r,B=(a0,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a0,b0,a1,b1,z0,z1,tp,l,rr),HZ=1.05,WD='#a87a4e',WL='#8a5a36',WR='#6a4126';
 add(.04,()=>{pf(c,[R(x0,y0,.005),R(x1,y0,.005),R(x1,y1,.005),R(x0,y1,.005)],'#e8eef2');for(let i=1;i<6;i++){ln(c,R(x0+(x1-x0)*i/6,y0,.01),R(x0+(x1-x0)*i/6,y1,.01),'rgba(90,110,130,.25)',LW*.5);ln(c,R(x0,y0+(y1-y0)*i/6,.01),R(x1,y0+(y1-y0)*i/6,.01),'rgba(90,110,130,.25)',LW*.5)}});
 // Klo an der Wand: Sockel aus Porzellan, Holzsitz, hoch oben der Spülkasten mit Kette
 const cx=s==='B'?(x0+x1)/2:.38,cy=s==='B'?.38:(y0+y1)/2;
 add(cx+cy,()=>{const tz0=1.75,tz1=2.1;if(s==='B'){B(cx-.28,.02,cx+.28,.2,tz0,tz1,'#5a3424','#7a4b2e','#5a3424');ln(c,R(cx+.18,.12,tz0),R(cx+.18,.3,.45),'#9aa0ad',LW*1.4);ln(c,R(cx-.2,.2,tz0),R(cx-.2,.2,1.25+.03*Math.sin(t*2)),'#6a6672',LW*.7);el(c,...R(cx-.2,.2,1.22),u*.05,u*.07,'#e8eef2')}
   else{B(.02,cy-.28,.2,cy+.28,tz0,tz1,'#5a3424','#7a4b2e','#5a3424');ln(c,R(.12,cy+.18,tz0),R(.3,cy+.18,.45),'#9aa0ad',LW*1.4);ln(c,R(.2,cy-.2,tz0),R(.2,cy-.2,1.25+.03*Math.sin(t*2)),'#6a6672',LW*.7);el(c,...R(.2,cy-.2,1.22),u*.05,u*.07,'#e8eef2')}
  B(cx-.18,cy-.18,cx+.18,cy+.18,0,.38,'#f4f6f8','#e4e8ee','#c8cfd8');const top=R(cx,cy,.42);el(c,top[0],top[1],u*.27,u*.14,'#a87a4e');el(c,top[0],top[1],u*.15,u*.07,'#3a3040',false);
  // Papierrolle an der Wand
  const pr=s==='B'?R(x1-.22,.05,.8):R(.05,y1-.22,.8);cyl(c,pr[0],pr[1],u*.07,u*.1,'#fbfdff','#e8eef2')});
 // Trennwände aus Brettern, niedrig wie im Grundriss, vorn mit offener Tür
 const wall=(a,bq,cq,dq,key,door)=>add(key,()=>{const seg=(p0,p1)=>{B(p0[0],p0[1],p1[0],p1[1],0,HZ,'#c49a6a',WL,WR);const n=Math.max(1,Math.round(Math.hypot(p1[0]-p0[0],p1[1]-p0[1])/.18));for(let i=1;i<n;i++){const f=i/n,x=lerp2(p0[0],p1[0],f),y=lerp2(p0[1],p1[1],f);ln(c,R(x,y,.02),R(x,y,HZ-.02),'rgba(50,25,10,.25)',LW*.5)}};
   if(!door)seg([a,bq],[cq,dq]);else{const dx=cq-a,dy=dq-bq,l=Math.hypot(dx,dy),m=.35/l;seg([a,bq],[a+dx*(.5-m),bq+dy*(.5-m)]);seg([a+dx*(.5+m),bq+dy*(.5+m)],[cq,dq]);
    // offene Tür, nach außen geklappt
    const hx=a+dx*(.5+m),hy=bq+dy*(.5+m),ox=s==='B'?.45:.6,oy=s==='B'?.6:.45;pf(c,[R(hx,hy,.05),R(hx+(s==='B'?.25:.55),hy+(s==='B'?.55:.25),.05),R(hx+(s==='B'?.25:.55),hy+(s==='B'?.55:.25),HZ+.15),R(hx,hy,HZ+.15)],'#b08050');
    const kn=R(hx+(s==='B'?.2:.45),hy+(s==='B'?.45:.2),.55);el(c,kn[0],kn[1],u*.04,u*.04,'#e8b84a',false);
    const hh=R(hx+(s==='B'?.13:.3),hy+(s==='B'?.3:.13),.95);c.fillStyle='#7a2a22';c.beginPath();c.moveTo(hh[0],hh[1]+u*.05);c.bezierCurveTo(hh[0]-u*.09,hh[1]-u*.03,hh[0]-u*.03,hh[1]-u*.1,hh[0],hh[1]-u*.04);c.bezierCurveTo(hh[0]+u*.03,hh[1]-u*.1,hh[0]+u*.09,hh[1]-u*.03,hh[0],hh[1]+u*.05);c.fill()}});
 const T=.07;if(s==='B'){if(x0>.05)wall(x0-T,0,x0,y1,x0+y1/2-.2,false);wall(x1,0,x1+T,y1,x1+y1/2+.3,false);wall(x0,y1,x1+T,y1+T,x0+x1/2+y1+.2,true)}
 else{if(y0>.05)wall(0,y0-T,x1,y0,y0+x1/2-.2,false);wall(0,y1,x1,y1+T,y1+x1/2+.3,false);wall(x1,y0,x1+T,y1+T,x1+(y0+y1)/2+.2,true)}}
const lerp2=(a,b,f)=>a+(b-a)*f;
// Hinweis beim Setzen
function wcHint(c,w,u){c.save();c.font=`600 ${Math.max(14,u*.32)}px Fredoka,sans-serif`;c.textAlign='center';const tx=LANG==='en'?'Tap a wall: that is where the toilet corner goes.':'Tippe an eine Wand: dort kommt die Klo-Ecke hin.',tw=c.measureText(tx).width;c.fillStyle='rgba(255,250,240,.95)';c.strokeStyle=OUT;c.lineWidth=2.5;const ty=84;c.beginPath();c.roundRect(w/2-tw/2-14,ty,tw+28,u*.6+12,12);c.fill();c.stroke();c.fillStyle=OUT;c.fillText(tx,w/2,ty+u*.42+4);c.restore()}
// Kauf im Garten-Menü (Abort) und Verschieben im Haus
document.addEventListener('click',e=>{const x=e.target.closest('[data-kloin],[data-wcmv]');if(!x||window.VISIT)return;e.stopPropagation();const b=byId(roomB||(YPL&&YPL.h)),EN=LANG==='en';if(!b||DB(b).kind!=='house')return;
 const go=()=>{try{if(mode==='yard'||YPL)quitMode()}catch(_){}WCPL=b.id;openRoom(b);toast(EN?'Tap a wall in the house for the toilet corner.':'Tippe im Haus an eine Wand für die Klo-Ecke.')};
 if(x.hasAttribute('data-wcmv')){go();return}
 const p=wcPrice();cfAsk(EN?`Move the toilet into the house for <b>${p}</b> points? The privy in the garden will be removed.`:`Klo ins Haus verlegen für <b>${p}</b> Punkte?<br>Das Klohäuschen im Garten wird abgebaut.`,()=>{if(!pay(p))return;b.kloIn=1;b.noKlo=1;b.yard=(b.yard||[]).filter(y=>y.t!=='klohaus');YVER='';b.wc=null;save();go()})},true);
// Antippen im Haus setzt die Ecke
rcv.addEventListener('click',e=>{if(WCPL||performance.now()-WCT<600){e.stopImmediatePropagation();e.preventDefault()}},{capture:true});let WCT=0;
rcv.addEventListener('pointerdown',e=>{if(!WCPL||WCPL!==roomB||!FLOORM)return;WCT=performance.now();const b=byId(roomB);if(!b)return;e.stopImmediatePropagation();e.preventDefault();const r=rcv.getBoundingClientRect(),f=flo(e.clientX-r.left,e.clientY-r.top),EN=LANG==='en';
 if(f[0]<-.5||f[1]<-.5||f[0]>RX+.5||f[1]>RY+.5)return;const s=f[1]<=f[0]?'B':'L',a=s==='B'?clamp(f[0]-WCW/2,0,RX-WCW-.2):clamp(f[1]-WCW/2,0,RY-WCW-.2);
 const bad=wcBad(b,s,Math.round(a*10)/10);if(bad){toast(bad);return}b.wc={s,a:Math.round(a*10)/10,rv:RV};WCPL=null;save();toast(EN?'Toilet corner built.':'Die Klo-Ecke ist eingebaut.');try{renderRoomSide()}catch(_){}},{capture:true});
// Neue Möbel nicht in die Klo-Ecke stellen
{const o=autoPos;autoPos=function(b,key){const p=o.apply(this,arguments);try{if(p&&b.wc)return wcPush(b,p[0],p[1],.6)}catch(e){}return p}}
{const o=drawRooms;drawRooms=function(c,w,h,b,t,mode){const r=o.apply(this,arguments);try{if(WCPL&&b&&WCPL===b.id&&FLOORM)wcHint(c,w,FLOORM.u)}catch(e){}return r}}
// ===== 6.27 (Finn): Info-i im Baumenü: was ein Gebäude macht und bringt =====
{const st=document.createElement('style');st.textContent=`.opt{position:relative}.opt .ib{position:absolute;top:6px;right:6px;width:28px;height:28px;border-radius:50%;border:2.5px solid var(--ink);background:#fff3c4;color:var(--ink);font:700 16px/23px Fredoka,sans-serif;text-align:center;font-style:italic;cursor:pointer;display:block}
.opt .ib:active{transform:translateY(1px)}.opt div b{padding-right:30px}
.binfo h1{margin:0 0 2px}.binfo .sub{margin:0 0 12px;color:var(--mute);font-size:14px}.binfo h3{margin:14px 0 6px;font-size:16px}
.binfo ul{margin:0;padding:0;list-style:none}.binfo li{position:relative;padding:6px 10px 6px 34px;margin:0 0 6px;border:2px solid var(--ink);border-radius:12px;background:#fff;font-size:14px;line-height:1.35}
.binfo li i{position:absolute;left:8px;top:6px;font-style:normal;width:20px;text-align:center}
.binfo .cost{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.binfo .cost span{border:2px solid var(--ink);border-radius:20px;padding:3px 10px;background:#fff3c4;font-weight:600;font-size:14px}`;document.head.appendChild(st)}
function bInfoHtml(k){const d=BT[k],EN=LANG==='en',T=s=>EN?tr(s):s,kindL={work:EN?'Business':'Gewerbe',meet:EN?'Meeting place':'Treffpunkt',deco:EN?'Other':'Sonstiges'}[d.kind]||'';
 const sent=String(EN?tr(d.d):d.d).split(/(?<=[.!?])\s+/).filter(s=>s.trim());
 const ic=s=>/^(Muss|Braucht|Nur mit|Must|Needs|Only with)/i.test(s)?'!':/Einnahmen|income|Punkte|points|Kasse|verdien|earn/i.test(s)?'＋':/krank|\bill|gesund|health|Arzt|Geburt/i.test(s)?'✚':/Kinder|child/i.test(s)?'☺':/\bWinter|\bEis\b|\bice\b|Schnee|snow/i.test(s)?'❄':/Fluss|river|Meer|\bsea\b|\bSee\b|lake|Boot|boat/i.test(s)?'⛵':/Fest|feier|party|Tanz|dance|Freund|friend|zufrieden|happy|Laune|mood/i.test(s)?'♥':'•';
 const brings=[];if(d.kind==='work'){if(d.rate>=1)brings.push(['＋',EN?`Earns about ${Math.round(d.rate*9)} points per worker and working day.`:`Verdient etwa ${Math.round(d.rate*9)} Punkte pro Kopf und Arbeitstag.`]);else brings.push(['★',EN?'Earns little or nothing itself: it pays off through what it does (see above).':'Verdient selbst wenig oder nichts: Es lohnt sich durch seine Wirkung (siehe oben).']);
  brings.push(['☺',EN?`Staff: ${d.min} to ${d.slots} (${T(d.job[0])})${d.qual?', needs training':''}.`:`Belegschaft: ${d.min} bis ${d.slots} (${d.job[0]}/in)${d.qual?', braucht Ausbildung':''}.`])}
 else if(d.kind==='meet')brings.push(['☺',EN?'People meet here in their free time. That lifts their mood and makes friendships.':'Hier treffen sich die Leute in ihrer Freizeit. Das hebt die Laune, und es entstehen Freundschaften.']);
 const nd=needTxt(d).replace(/^ · /,'');if(nd)brings.push(['!',EN?`Location: ${tr(nd)}.`:`Standort: ${nd}.`]);
 if((d.req||[]).length)brings.push(['⚒',EN?`Needs in the village: ${d.req.map(r=>tr(BT[r].n)).join(', ')}.`:`Braucht im Dorf: ${d.req.map(r=>BT[r].n).join(', ')}.`]);
 if(d.u)brings.push(['⌂',EN?`From ${d.u} inhabitants.`:`Ab ${d.u} Einwohnern.`]);
 const c=costOf(k),rc=resCost(k);
 return`<div class="binfo"><h1>${esc(EN?tr(d.n):d.n)}</h1><p class="sub">${kindL} · ${d.w}×${d.h} ${EN?'tiles':'Felder'}</p>
 <h3>${EN?'What it does':'Was es macht'}</h3><ul>${sent.map(s=>`<li><i>${ic(s)}</i>${esc(s)}</li>`).join('')}</ul>
 <h3>${EN?'What you get':'Was es bringt'}</h3><ul>${brings.map(([i,s])=>`<li><i>${i}</i>${esc(s)}</li>`).join('')}</ul>
 <h3>${EN?'Cost':'Kosten'}</h3><div class="cost"><span>${c} ${EN?'points':'Punkte'}</span>${rc?Object.entries(rc).map(([r,n])=>`<span>${n} ${esc(EN?tr(RES[r].n):RES[r].n)}</span>`).join(''):''}</div>
 <div class="row" style="margin-top:14px"><button class="btn" data-close>${EN?'OK':'Alles klar'}</button></div></div>`}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-info]');if(!x)return;e.stopPropagation();e.preventDefault();const k=x.dataset.info;if(BT[k])modal(bInfoHtml(k))},true);
