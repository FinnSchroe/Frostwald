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

// ===== 6.31 (Finn): Fokusbewohner wieder entfernt =====
// Der Code bleibt im Spiel, wird aber nicht mehr angeboten: kein Reiter „Fokus“ unter Leute und auf der Personenkarte, keine Fragen,
// keine geplanten Ausflüge und Besorgungen. Beim ersten Durchlauf und täglich werden Plätze, offene Fragen und Pläne geleert.
// Die Freundschaftsstärken (S.fok.fp) und der Verlauf bleiben gespeichert. Tutorial „Fokusbewohner“ ist aus dem Menü genommen (tut.js).
const FOKOFF=true;let FOKCLR=0;
function fokClear(){if(!S||!S.fok)return;const F=S.fok;F.sl=[];F.q=[];F.out=[];F.err=[];F.gifts=[];if(typeof FWHO!=='undefined')for(const k in FWHO)delete FWHO[k]}
{const o=fokAdd;fokAdd=function(d){if(FOKOFF)return false;return o(d)}}
{const o=fokTake;fokTake=function(p){if(FOKOFF)return;return o(p)}}
{const o=fokDaily;fokDaily=function(){if(FOKOFF){try{fokClear()}catch(e){}return}return o()}}
{const o=updAgents;updAgents=function(dt,g){if(FOKOFF&&!FOKCLR&&S&&S.fok){FOKCLR=1;try{fokClear()}catch(e){}}return o(dt,g)}}

// ===== 6.33 (Finn): Koppeln erweitern, einem Hof zuweisen, mit Tor; Tiere werden morgens hin- und abends zurückgetrieben =====
// Felder der Koppel: die 3×2 Grundfläche plus k.ext (wie beim Dorfplatz, darum belegt occupy() sie mit). Das Tor ist eine Zaunkante,
// gespeichert relativ zur Koppel in k.kg = [x0,y0,x1,y1], damit es beim Versetzen mitwandert. Ohne k.kg wählt das Spiel die Kante zum Hof hin.
const KMAX=40,kExtCost=k=>Math.round((8+(k.ext||[]).length)*priceI());
const KSC=new Map();
function kSet(k){const key=k.x+','+k.y+':'+(k.ext||[]).map(e=>e.join('.')).join(';');const c=KSC.get(k.id);if(c&&c.k===key)return c.s;const s=new Set(bTiles(k).filter(([x,y])=>inMap(x,y)).map(([x,y])=>ix(x,y)));KSC.set(k.id,{k:key,s});return s}
function kEdgesAll(k){const s=kSet(k),inS=(x,y)=>inMap(x,y)&&s.has(ix(x,y)),E=[];
 for(const i of s){const x=tX(i),y=tY(i);if(!inS(x,y-1))E.push([x,y,x+1,y,x,y-1,x,y]);if(!inS(x,y+1))E.push([x,y+1,x+1,y+1,x,y+1,x,y]);if(!inS(x-1,y))E.push([x,y,x,y+1,x-1,y,x,y]);if(!inS(x+1,y))E.push([x+1,y,x+1,y+1,x+1,y,x,y])}
 return E}// [x0,y0,x1,y1, außen x,y, innen x,y]
const kOutOK=(x,y)=>{if(!inMap(x,y))return false;const i=ix(x,y);return!ELEV[i]&&!TREE[i]&&(!TT[i]||BRIDGE[i])&&(!OCC[i]||PLZ[i])};
// 6.34 (Finn): mehrere Tore je Koppel (k.kgs, relativ). Alte Spielstände mit k.kg werden übernommen.
const kRel=(k,e)=>[e[0]-k.x,e[1]-k.y,e[2]-k.x,e[3]-k.y];
function kGates(k){const E=kEdgesAll(k);if(!E.length)return[];if(k.kg&&!k.kgs){k.kgs=[k.kg];delete k.kg}const L=(k.kgs||[]).map(r=>E.find(e=>e[0]-k.x===r[0]&&e[1]-k.y===r[1]&&e[2]-k.x===r[2]&&e[3]-k.y===r[3])).filter(Boolean);return L.length?L:[kGateAuto(k,E)].filter(Boolean)}
// Tor für den Trieb: das zum Hof nächste
function kGate(k){const G=kGates(k);if(G.length<2)return G[0]||null;const f=kFarm(k)||pastureOwner(k)[0];if(!f||!f.ent)return G[0];let b=G[0],bd=1e9;for(const e of G){const d=Math.hypot(e[4]+.5-f.ent[0]-.5,e[5]+.5-f.ent[1]-.5);if(d<bd){bd=d;b=e}}return b}
function kGateAuto(k,E){
 const f=kFarm(k)||pastureOwner(k)[0],t=f&&f.ent?[f.ent[0]+.5,f.ent[1]+.5]:[k.x+1.5,k.y+3];let best=null,bd=1e9;
 for(const e of E){const d=Math.hypot((e[0]+e[2])/2-t[0],(e[1]+e[3])/2-t[1])+(kOutOK(e[4],e[5])?0:50);if(d<bd){bd=d;best=e}}return best}
const kIsGate=(k,e)=>kGates(k).some(g=>kSame(g,e));
const kGateIn=e=>[e[6]+.5,e[7]+.5],kGateOut=e=>[e[4]+.5,e[5]+.5];
const kSame=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3];
function kCanAdd(k,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const s=kSet(k),i=ix(x,y);if(s.has(i))return'Gehört schon zur Koppel.';if(s.size>=KMAX)return`Größer als ${KMAX} Felder geht nicht.`;
 if(!NB.some(([a,b])=>inMap(x+a,y+b)&&s.has(ix(x+a,y+b))))return'Nur direkt an der Koppel.';if(OCC[i])return'Hier steht etwas.';if(ROAD[i]||PLZ[i])return'Nicht über den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Erst den Baum fällen.';
 const ya=typeof yardAt==='function'&&yardAt(i);if(ya)return'Das gehört zu einem Garten.';for(const o of S.b)if(o.fence&&(DB(o).kind==='house'||isCare(o))&&fenceTiles(o).tiles.has(i))return'Das gehört zu einem Garten.';return''}
function kCanDel(k,x,y){const j=(k.ext||[]).findIndex(e=>e[0]===x&&e[1]===y);if(j<0)return-1;const s=new Set(kSet(k));s.delete(ix(x,y));const st=[...s][0],seen=new Set([st]),q=[st];
 while(q.length){const c=q.pop();for(const[a,b]of NB){const nx=tX(c)+a,ny=tY(c)+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(s.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}return seen.size===s.size?j:-2}
const kCap=k=>Math.min(24,Math.max(8,Math.round(kSet(k).size*1.4)));
// ---------- Bearbeiten: Felder dazu/weg, Tor versetzen ----------
let KXP=null;
function kxStart(k,m){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='kext';roomB=k.id;KXP={b:k.id,m:m||'f'};focusB(k,1.5);kxBar()}
function kxBar(){const k=KXP&&byId(KXP.b);if(!k)return;$('mX').textContent='Fertig';const G=KXP.m==='g',n=kSet(k).size,ng=kGates(k).length;
 showBar(`<span class="ltools"><button class="btn ${G?'light':''}" data-kxm="f">Felder</button><button class="btn ${G?'':'light'}" data-kxm="g">Tor</button></span><b>Koppel</b> · ${n} Felder · ${ng} ${ng===1?'Tor':'Tore'} · Platz für ${4+Math.floor((k.ext||[]).length/2)} Tiere<span class="lt">${G?'Zaunstück antippen: Tor dazu oder weg. Eine Koppel kann mehrere Tore haben, eins muss bleiben.':`Gelbes Feld antippen: dazukaufen für ${kExtCost(k)} Punkte. Rotes Feld antippen: wieder abgeben (ohne Erstattung).`}</span>`,false,null);$('mOK').hidden=true}
function kxTap(sx,sy){const k=KXP&&byId(KXP.b);if(!k)return;
 if(KXP.m==='g'){const[fx,fy]=w2tf(...s2w(sx,sy));let best=null,bd=.6;for(const e of kEdgesAll(k)){const px=clamp(fx,Math.min(e[0],e[2]),Math.max(e[0],e[2])),py=clamp(fy,Math.min(e[1],e[3]),Math.max(e[1],e[3])),d=Math.hypot(fx-px,fy-py);if(d<bd){bd=d;best=e}}
  if(!best){toast('Tippe direkt auf ein Zaunstück.');return}const G=kGates(k);if(G.some(g=>kSame(g,best))){if(G.length<2){toast('Ein Tor muss bleiben, sonst kommt niemand hinein.');return}k.kgs=G.filter(g=>!kSame(g,best)).map(g=>kRel(k,g))}else{if(!kOutOK(best[4],best[5])){toast('Vor dem Tor muss Platz sein, sonst kommt niemand hinein.');return}k.kgs=[...G.map(g=>kRel(k,g)),kRel(k,best)]}FBKK='';KFB=null;save();kxBar();return}
 const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;const j=kCanDel(k,x,y);
 if(j===-2){toast('Dann wäre die Koppel zweigeteilt.');return}
 if(j>=0){occupy(k,false);k.ext.splice(j,1);occupy(k,true);rebuildNet();KFB=null;save();kxBar();return}
 const e=kCanAdd(k,x,y);if(e){toast(e);return}if(!pay(kExtCost(k)))return;occupy(k,false);k.ext=k.ext||[];k.ext.push([x,y]);occupy(k,true);rebuildNet();KFB=null;const c=W2(x+.5,y+.5);puff(c[0],c[1],8);updHud();save();kxBar()}
{const o=tap;tap=function(sx,sy){if(mode==='kext'){kxTap(sx,sy);return}return o(sx,sy)}}
{const o=endMode;endMode=function(){if(mode==='kext'){const k=KXP&&byId(KXP.b);KXP=null;mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(k)openRoom(k);return}return o()}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-kxm]');if(x&&KXP){KXP.m=x.dataset.kxm;kxBar();return}});
for(const id of['pB','rB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);const k=byId(roomB);if(!k||k.type!=='koppel')return;let x;
 if(G('[data-kext]')){kxStart(k,'f');return}if(G('[data-kgate]')){kxStart(k,'g');return}
 if(x=G('[data-kfarm]')){const id=+x.dataset.kfarm;k.farm=id||null;KSC.delete(k.id);save();toast(id?`Die Koppel gehört jetzt zu: ${DB(byId(id)).n}${byId(id).fname?' von '+byId(id).fname:''}.`:'Die Koppel gehört jetzt allen Höfen in der Nähe.');renderPanel();return}});
// Panel der Koppel: wem sie gehört, auswählen, erweitern, Tor
const kFarmCand=k=>S.b.filter(b=>animTypes(b.type).length&&built(b)&&b.ent&&Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2))<=20);
{const o=koppelHtml;koppelHtml=function(k){const f=kFarm(k),cand=kFarmCand(k),n=kSet(k).size;let h=o(k);
 h+=`<h3>Wem gehört die Koppel?</h3><p>Ohne Zuweisung grasen hier die Tiere aller Höfe und Schäfereien bis 7 Felder entfernt. Weist du sie einem Hof zu, gehört sie nur ihm, auch wenn er weiter weg liegt (bis 20 Felder). Der Bauer treibt die Tiere morgens hin und abends zurück.</p><div class="row" style="flex-wrap:wrap;gap:6px">`;
 h+=`<button class="btn ${f?'light':''} mini" data-kfarm="0">Automatisch</button>`+cand.map(b=>`<button class="btn ${f===b?'':'light'} mini" data-kfarm="${b.id}">${esc(DB(b).n)}${b.fname?' '+esc(b.fname):''} · ${Math.round(Math.hypot(k.x+1.5-(b.x+DB(b).w/2),k.y+1-(b.y+DB(b).h/2)))} Felder</button>`).join('')+'</div>';
 if(!cand.length)h+='<p>In 20 Feldern Umkreis gibt es keinen Hof mit Tieren.</p>';
 h+=`<h3>Größe und Tor</h3><div class="kasse"><b>${n} Felder · Platz für ${4+Math.floor((k.ext||[]).length/2)} Tiere</b><p>Jedes zweite zugekaufte Feld gibt dem Hof Platz für ein Tier mehr. Ein Feld kostet gerade ${kExtCost(k)} Punkte, jedes weitere etwas mehr. Durch das Tor treibt der Bauer die Tiere hinein und hinaus.</p><div class="row"><button class="btn" data-kext${n>=KMAX?' disabled':''}>Koppel erweitern</button><button class="btn light" data-kgate>Tor versetzen</button></div></div>`;return h}}
// ---------- Zeichnen: Gras, Zaun je Kante, Tor, Tiere über alle Felder ----------
const KGATE=new Map();// Tor offen bis (performance.now) je Koppel
const kGK=(k,e)=>k.id+':'+e.slice(0,4).join(','),kOpen=(k,ms,e)=>{const key=kGK(k,e||kGate(k)||[0,0,0,0]);KGATE.set(key,Math.max(KGATE.get(key)||0,performance.now()+(ms||1500)))};
const KANG=new Map();
const Pw=(a,b,z)=>{const w=W2(a,b);return[w[0],w[1]-(z||0)]};
function kGateDraw(k,e,t){const now=performance.now(),gk=kGK(k,e),open=(KGATE.get(gk)||0)>now;let a=KANG.get(gk)||0;a+=((open?1:0)-a)*.12;if(Math.abs(a)<.01)a=0;KANG.set(gk,a);
 const h0=[e[0],e[1]],h1=[e[2],e[3]],inx=e[6]-e[4],iny=e[7]-e[5],L=.92,ang=a*1.45,dx=(h1[0]-h0[0]),dy=(h1[1]-h0[1]),ex=h0[0]+(dx*Math.cos(ang)+inx*Math.sin(ang))*L,ey=h0[1]+(dy*Math.cos(ang)+iny*Math.sin(ang))*L;
 for(const p of[h0,h1]){const q=Pw(p[0],p[1]);ln(ctx,q,[q[0],q[1]-12],OUT,LW*2.8);ln(ctx,q,[q[0],q[1]-12],'#6a4126',LW*1.5)}
 const A0=Pw(h0[0],h0[1]),B0=Pw(ex,ey);for(const z of[3,6.5,10]){ln(ctx,[A0[0],A0[1]-z],[B0[0],B0[1]-z],OUT,LW*2);ln(ctx,[A0[0],A0[1]-z],[B0[0],B0[1]-z],'#b8875a',LW*1.1)}
 ln(ctx,[A0[0],A0[1]-3],[B0[0],B0[1]-10],'#a8784e',LW*1.1);ln(ctx,[B0[0],B0[1]],[B0[0],B0[1]-10],OUT,LW*2);ln(ctx,[B0[0],B0[1]],[B0[0],B0[1]-10],'#b8875a',LW*1.1)}
// Tiere wandern von Feld zu Feld (nur zu Nachbarfeldern, so bleiben sie auch in verwinkelten Koppeln drinnen)
const KWK=new Map();
function kWalk(k,seed,t){const s=kSet(k),arr=[...s],T=6.5,o=hsh(seed,1)*T,i=Math.floor((t+o)/T),f=(t+o)/T-i,key=k.id+':'+seed;let w=KWK.get(key);
 if(!w||!s.has(w.a)||!s.has(w.b)||i<w.i||i>w.i+20){const st=arr[Math.floor(hsh(seed,i)*arr.length)];w={i,a:st,b:st}}
 while(w.i<i){w.i++;w.a=w.b;const x=tX(w.a),y=tY(w.a),nb=[[0,0],...NB].map(([a,b])=>[x+a,y+b]).filter(([u,v])=>inMap(u,v)&&s.has(ix(u,v)));const q=nb[Math.floor(hsh(seed*3+w.i,7)*nb.length)];w.b=ix(q[0],q[1])}
 KWK.set(key,w);const pt=(c,j)=>[tX(c)+.3+hsh(seed+j,3)*.4,tY(c)+.3+hsh(seed,j*5+1)*.4],A=pt(w.a,i-1),B=pt(w.b,i);
 let x=B[0],y=B[1],mv=false;if(f<.45){const e=f/.45,sm=e*e*(3-2*e);x=A[0]+(B[0]-A[0])*sm;y=A[1]+(B[1]-A[1])*sm;mv=true}const sx=((B[0]-A[0])-(B[1]-A[1]))*MIRV;return[x,y,sx>=0?1:-1,mv]}
function kAnimals(k){const farm=S.b.find(f=>(f.animals||[]).length&&pastures(f).includes(k));if(!farm)return{farm:null,list:[]};const ps=pastures(farm),pi=ps.indexOf(k),day=onPasture(farm);
 const sel=farm.animals.map((a,j)=>[a,j]).filter(([a,j])=>(day||animPlace(farm,j)==='koppel')&&!(typeof inHerd==='function'&&inHerd(farm,j)));
 return{farm,list:sel.filter((x,n)=>n%ps.length===pi).slice(0,kCap(k)).filter(([a,j])=>!kDriving(farm,j))}}
{const o=drawKoppel;drawKoppel=function(c,b,cx,cy,t){if(!b||!built(b))return o(c,b,cx,cy,t)}}// gezeichnet wird in kObs
function kObs(ob,t,vis){const zz=animAsleep(),SN=SNO();for(const k of S.b){if(k.type!=='koppel'||!built(k))continue;if(!vis(k.x+1.5,k.y+1,12+(k.ext||[]).length))continue;const s=kSet(k),E=kEdgesAll(k),g=kGate(k),GS=kGates(k);
  let mn=1e9;for(const i of s)mn=Math.min(mn,tX(i)+tY(i));
  if(!SN)ob.push([mn-1.2,()=>{ctx.beginPath();for(const i of s){const x=tX(i),y=tY(i),a=Pw(x,y),b=Pw(x+1,y),c2=Pw(x+1,y+1),d=Pw(x,y+1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c2[0],c2[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()}ctx.fillStyle='rgba(120,170,80,.25)';ctx.fill()}]);
  for(const e of E){const m=(e[0]+e[2])/2+(e[1]+e[3])/2;if(GS.some(x=>kSame(x,e))){ob.push([m-1,()=>kGateDraw(k,e,t)]);continue}ob.push([m-1,()=>fence(ctx,Pw,[[e[0],e[1]],[e[2],e[3]]])])}
  const{farm,list}=kAnimals(k),D=farm&&DRV.get(farm.id),gi=g?kGateIn(g):[k.x+1.5,k.y+1];
  list.forEach(([a,j],n)=>{let w=zz?[tX([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(k.id,n)*.4,tY([...s][Math.floor(hsh(n,k.id)*s.size)])+.3+hsh(n,3)*.4,hsh(n,3)<.5?1:-1,false]:kWalk(k,k.id*31+j*7,t*.9);
   // gerade angekommen: vom Tor aus auf die Weide verteilen
   const ar=D&&D.arr&&D.arr[k.id];if(ar&&!zz){const f=(t-ar)/5;if(f<1){const e2=f*f*(3-2*f);w=[gi[0]+(w[0]-gi[0])*e2,gi[1]+(w[1]-gi[1])*e2,w[2],true]}}
   ob.push([w[0]+w[1]-1,()=>{const p=W2(w[0],w[1]);animal(ctx,a.t,p[0],p[1],.9,zz?0:t,j+k.id,w[2],w[3])}])})}}
// ---------- Austrieb und Heimtrieb ----------
// Morgens ab 7 Uhr holt der Bauer die Tiere am Hof ab und führt sie zum Tor, abends ab 18:30 holt er sie am Tor ab und bringt sie zurück.
// Geht der Bauer nicht mit (krank, keiner da), laufen die Tiere den Weg allein. Nach 1,3 Spielstunden ist der Trieb in jedem Fall vorbei.
const DRV=new Map();
const farmerOf=b=>S.p.find(p=>p.job===b.id&&!p.sick&&!p.retired&&!p.kid);
const kDriving=(farm,j)=>{const D=DRV.get(farm.id);return!!(D&&D.on&&D.gs.some(G=>!G.done&&G.ks.has(j)))};
function driveGroups(F,ph){const ps=pastures(F);if(!ps.length||!F.ent)return[];const out=[];
 // gleiche Aufteilung auf die Koppeln wie beim Zeichnen (kAnimals), getrieben werden nur Tiere, die nachts im Stall stehen
 const base=F.animals.map((a,j)=>[a,j]).filter(([a,j])=>!(typeof inHerd==='function'&&inHerd(F,j)));
 ps.forEach((k,pi)=>{const g=kGate(k);if(!g)return;const sel=base.filter((x,n)=>n%ps.length===pi).slice(0,kCap(k)).filter(([a,j])=>animPlace(F,j)!=='koppel');if(!sel.length)return;
  const go=kGateOut(g),path=roamPath(F.ent,[g[4],g[5]],4000);if(!path)return;const P=[[F.ent[0]+.5,F.ent[1]+.5],...path.map(([x,y])=>[x+.5,y+.5])];
  out.push({k,ks:new Set(sel.map(x=>x[1])),an:sel,P:ph==='out'?P:[kGateIn(g),...P.slice().reverse()],gi:kGateIn(g),go,done:false,sh:null,t0:null,lead:pi===0,met:ph==='out'})});
 out.sort((a,b)=>b.an.length-a.an.length);out.forEach((G,i)=>G.lead=i===0);return out}
function pathAt(P,d){for(let i=1;i<P.length;i++){const s=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=s){const f=s?d/s:1;return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f,false]}d-=s}return[...P[P.length-1],true]}
function driveNow(F,g){if(SEA===0||!built(F)||F.dec||!(F.animals||[]).length||!F.ent)return null;const h=g%24;if(F.type==='schaefer'&&typeof herdNow==='function'&&herdNow(F,g))return null;
 if(h>=7&&h<8.3)return'out';if(h>=18.5&&h<19.8)return'in';return null}
let DRVT=0;
function driveUpd(t){const dt=clamp(t-DRVT,0,.25);DRVT=t;const g=gNow(),day=Math.floor(g/24);
 for(const F of S.b){if(!(F.animals||[]).length||!animTypes(F.type).length)continue;const ph=driveNow(F,g);let D=DRV.get(F.id);
  if(!ph){if(D&&D.on){D.on=false;D.gs=[]}continue}
  if(!D){D={on:false,gs:[],arr:{},key:''};DRV.set(F.id,D)}const key=ph+day;
  if(D.key!==key){D.key=key;D.on=true;D.ph=ph;D.gs=driveGroups(F,ph);D.ts=t;for(const G of D.gs)G.met=false}
  if(!D.on)continue;const fm=farmerOf(F),a=fm&&A.get(fm.id);
  for(const G of D.gs){if(G.done)continue;let anc,lead=false;
   const ag=G.lead&&a&&!a.hide&&typeof a.key==='string'&&a.key.slice(0,2)==='kd'&&a.key.endsWith('_'+F.id)?a:null;
   // Erst abholen: morgens warten die Tiere vor dem Hof, abends innen am Tor, bis der Bauer da ist (ohne Bauer gehen sie nach 25 s allein los)
   if(!G.met){const pick=ph==='out'?G.P[0]:G.go;anc=ph==='out'?G.P[0]:G.gi;
    if(ag&&Math.hypot(ag.x-pick[0],ag.y-pick[1])<1.4||!(G.lead&&fm)||!ag&&t-D.ts>25){G.met=true;G.t0=t}if(ph==='in'&&G.met)kOpen(G.k,2500)}
   if(anc==null){if(ag){anc=[ag.x,ag.y];lead=true}else{if(G.t0==null)G.t0=t;const q=pathAt(G.P,Math.max(0,t-G.t0)*1.1);anc=[q[0],q[1]];if(q[2])G.end=true}}
   if(!G.sh){const s0=G.an.map(([x,j],n)=>{if(ph==='in'){const w=kWalk(G.k,G.k.id*31+j*7,t*.9);return{x:w[0],y:w[1],f:1,mv:false}}return{x:G.P[0][0]+(hsh(n,F.id)-.5)*.6,y:G.P[0][1]+(hsh(F.id,n)-.5)*.6,f:1,mv:false}});G.sh=s0}
   // Ankunft
   const tgt=ph==='out'?G.go:G.P[G.P.length-1],dEnd=Math.hypot(anc[0]-tgt[0],anc[1]-tgt[1]);
   if(ph==='out'&&dEnd<2.2)kOpen(G.k);
   if(dEnd<1.1&&(lead||G.end)||G.end&&ph==='in'){G.done=true;if(ph==='out'){D.arr[G.k.id]=t;kOpen(G.k,3500)}continue}
   const mvx=anc[0]-(G.lx==null?anc[0]:G.lx),mvy=anc[1]-(G.ly==null?anc[1]:G.ly),ml=Math.hypot(mvx,mvy);if(ml>.002){const k2=Math.min(1,ml*3);G.dx=(G.dx||0)+(mvx/ml-(G.dx||0))*k2*.5;G.dy=(G.dy||0)+(mvy/ml-(G.dy||0))*k2*.5;const n=Math.hypot(G.dx,G.dy)||1;G.dx/=n;G.dy/=n}G.lx=anc[0];G.ly=anc[1];
   // Laufen: die Tiere in Zweierreihen hinter dem Bauern. Warten: lose Gruppe um den Sammelpunkt
   const walk=G.met&&(G.dx!=null);G.sh.forEach((s,i)=>{let gx,gy;if(walk){const row=Math.floor(i/2)+1,side=(i%2?1:-1)*(.32+hsh(i,F.id)*.1);gx=anc[0]-G.dx*(.75*row)-G.dy*side;gy=anc[1]-G.dy*(.75*row)+G.dx*side}else{const ang=hsh(i,F.id*3)*6.283,rr=.35+hsh(F.id,i*5)*.55;gx=anc[0]+Math.cos(ang)*rr;gy=anc[1]+Math.sin(ang)*rr*.8}
    const dx=gx-s.x,dy=gy-s.y,d=Math.hypot(dx,dy);if(d>12){s.x=gx;s.y=gy;s.mv=false;return}if(d>.12){const st=Math.min(d,1.25*dt*(1+d*.4));s.x+=dx/d*st;s.y+=dy/d*st;s.mv=true;const sx=(dx-dy)*MIRV;if(Math.abs(sx)>.02)s.f=sx>0?1:-1}else s.mv=false})}
  if(D.gs.every(G=>G.done))D.on=false}}
// Der Bauer geht mit: morgens vom Hof zum Tor, abends zum Tor und mit den Tieren zurück
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(p.kid||p.job==null)return r;const F=byId(p.job);if(!F||!(F.animals||[]).length)return r;const D=DRV.get(F.id);if(!D||!D.on||farmerOf(F)!==p)return r;
 const k=r&&typeof r.key==='string'?r.key:'';if(k!==''&&!/^(w\d|h\d|m\d|y\d|v\d|kd)/.test(k))return r;const G=D.gs.find(x=>x.lead&&!x.done);if(!G)return r;
 if(D.ph==='out')return{key:'kdo_'+F.id,tile:F.ent,roam:[G.go]};
 return G.met?{key:'kdi_'+F.id,tile:F.ent,roam:[G.P[G.P.length-1]]}:{key:'kdw_'+F.id,tile:F.ent,roam:[G.go]}}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{driveUpd(t);kObs(ob,t,vis);
  for(const[fid,D]of DRV){if(!D.on)continue;const F=byId(fid);if(!F)continue;for(const G of D.gs){if(G.done||!G.sh)continue;G.sh.forEach((s,i)=>{const A0=G.an[i];if(!A0||!vis(s.x,s.y,20))return;const c=W2(s.x,s.y);ob.push([s.x+s.y-.6,()=>animal(ctx,A0[0].t,c[0],c[1],.9,t,A0[1]+F.id,s.f*MIRV,s.mv)])})}}
  if(mode==='kext'&&KXP){const k=byId(KXP.b);if(k){const s=kSet(k),ext=new Set((k.ext||[]).map(([x,y])=>ix(x,y)));ob.push([-1e9,()=>{const R=7;for(let y=k.y-R;y<k.y+2+R;y++)for(let x=k.x-R;x<k.x+3+R;x++){if(!inMap(x,y))continue;const i=ix(x,y),own=s.has(i),add=!own&&KXP.m==='f'&&!kCanAdd(k,x,y),del=own&&ext.has(i)&&KXP.m==='f';if(!own&&!add)continue;
    const a=W2(x,y),b=W2(x+1,y),c=W2(x+1,y+1),d=W2(x,y+1);pf(ctx,[a,b,c,d],del?'rgba(230,90,80,.42)':own?'rgba(120,220,120,.45)':`rgba(255,207,74,${.45+.2*Math.sin(t*5)})`,false)}
    if(KXP.m==='g'){const GS=kGates(k);for(const e of kEdgesAll(k)){const A0=W2(e[0],e[1]),B0=W2(e[2],e[3]),on=GS.some(x=>kSame(x,e));ctx.lineCap='round';ln(ctx,A0,B0,on?'rgba(255,207,74,.95)':'rgba(255,255,255,.55)',LW*(on?5:3))}}}])}}
 }catch(e){if(typeof fwErr==='function')fwErr(e,'koppel')}}}
// Koppel versetzen: zugekaufte Felder wandern mit. Felder, die am neuen Ort belegt, Weg, Wasser oder steil wären, oder nicht mehr an der Koppel hängen, fallen weg.
{const o=moveB;moveB=function(b,x,y,rot){if(b.type!=='koppel'||!(b.ext||[]).length)return o(b,x,y,rot);const dx=x-b.x,dy=y-b.y,d=DB(b);
 const base=new Set();for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)base.add(ix(x+i,y+j));
 let keep=b.ext.map(([ex,ey])=>[ex+dx,ey+dy]).filter(([ex,ey])=>{if(!inMap(ex,ey))return false;const k=ix(ex,ey);return!base.has(k)&&(!OCC[k]||OCC[k]===b.id)&&!ROAD[k]&&!PLZ[k]&&!TT[k]&&!ELEV[k]});
 const all=new Set([...base,...keep.map(([ex,ey])=>ix(ex,ey))]),seen=new Set(base),q=[...base];while(q.length){const c=q.pop();for(const[a,e]of NB){const nx=tX(c)+a,ny=tY(c)+e;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(all.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}
 keep=keep.filter(([ex,ey])=>seen.has(ix(ex,ey)));occupy(b,false);b.ext=keep.map(([ex,ey])=>[ex-dx,ey-dy]);occupy(b,true);const r=o(b,x,y,rot);KSC.delete(b.id);return r}}

// 6.34 (Finn): Koppelzäune sperren Fußgänger, nur durch die Tore. roamPath fragt fenceBlock(); dort kommen die Zaunkanten der Koppeln dazu.
let FBKK='',KFB=null,KFB0=null;const KGP=new Map();
let KFBT=-2;{const o=fenceBlock;fenceBlock=function(){const G=o();if(KFB&&KFBT===FBT&&G===KFB0)return KFB;KFBT=FBT;KFB0=G;const ks=S.b.filter(b=>b.type==='koppel'&&built(b));const key=FBK+'#'+netVer+'#'+ks.map(k=>k.id+'@'+k.x+','+k.y+'/'+(k.ext||[]).length+'/'+JSON.stringify(k.kgs||k.kg||0)).join(';');if(key===FBKK&&KFB)return KFB;FBKK=key;
 KFB=new Set(G);KGP.clear();for(const k of ks){const GS=kGates(k);for(const e of kEdgesAll(k)){if(!inMap(e[4],e[5]))continue;const a=ix(e[4],e[5]),b=ix(e[6],e[7]),p=Math.min(a,b)+'|'+Math.max(a,b);if(GS.some(g=>kSame(g,e)))KGP.set(p,[k,e]);else KFB.add(p)}}return KFB}}
{const o=gateTouch;gateTouch=function(ax,ay,bx,by){o(ax,ay,bx,by);if(!KGP.size||ax===bx&&ay===by)return;const t=(x0,y0,x1,y1)=>{const q=gKey(x0,y0,x1,y1),g=q&&KGP.get(q);if(g)kOpen(g[0],1100,g[1])};if(ax===bx||ay===by)t(ax,ay,bx,by);else{t(ax,ay,bx,ay);t(bx,ay,bx,by);t(ax,ay,ax,by);t(ax,by,bx,by)}}}

// ===== 6.34 (Finn): Dorfplatz gut erweitern =====
// Drei Werkzeuge: einzelne Felder antippen, eine Fläche aufziehen (zwei Ecken antippen, Vorschau, dann pflastern) und Felder wieder abgeben.
// Auch Wege und Fahrstraßen lassen sich zupflastern; der Platz zählt dann selbst als Fahrstraße (core.js RLV, rebuildNet nimmt PLZ schon als jede Stufe).
const plazaYard=k=>{if(typeof yardAt==='function'&&yardAt(k))return true;for(const o of S.b)if(o.fence&&(DB(o).kind==='house'||isCare(o))&&fenceTiles(o).tiles.has(k))return true;return false};
let PLX=null;const PLXMAX=200;
function plxArea(b,a,c){const x0=Math.min(a[0],c[0]),x1=Math.max(a[0],c[0]),y0=Math.min(a[1],c[1]),y1=Math.max(a[1],c[1]),cand=new Set(),bad=[];
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!inMap(x,y))continue;const k=ix(x,y);if(OCC[k]===b.id)continue;if(OCC[k]||TREE[k]||TT[k]||ELEV[k]||plazaYard(k)){bad.push(k);continue}cand.add(k)}
 // nur, was über die Fläche am Platz hängt
 const own=[...bTiles(b)].filter(([x,y])=>inMap(x,y)).map(([x,y])=>ix(x,y)),seen=new Set(),q=[];for(const k of own)for(const[a2,b2]of NB){const nx=tX(k)+a2,ny=tY(k)+b2;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(cand.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}
 while(q.length){const k=q.shift();for(const[a2,b2]of NB){const nx=tX(k)+a2,ny=tY(k)+b2;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(cand.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}
 const sel=[...seen].slice(0,PLXMAX),off=[...cand].filter(k=>!seen.has(k)).concat(bad);let cost=0;const n0=(b.ext||[]).length;sel.forEach((k,i)=>cost+=plazaExtCost(b,n0+i));return{sel,off,cost,cut:seen.size>PLXMAX}}
function plxBar(){const b=byId(roomB);if(!b||!PLX)return;$('mX').textContent=PLX.sel?'Abbrechen':'Fertig';const M=PLX.m,tb=(k,l)=>`<button class="btn ${M===k?'':'light'}" data-plxm="${k}">${l}</button>`;
 const head=`<span class="ltools">${tb('f','Feld')}${tb('a','Fläche')}${tb('d','Abgeben')}</span><b>Dorfplatz</b> · ${9+(b.ext||[]).length} Felder · Platz für ${plazaCap()} Leute`;
 if(M==='a'&&PLX.sel){const A=PLX.sel;showBar(head+`<span class="lt">${A.sel.length} ${A.sel.length===1?'Feld':'Felder'} pflastern für ${A.cost} Punkte.${A.off.length?' Rote Felder bleiben draußen (Haus, Baum, Wasser, Garten oder nicht am Platz).':''}${A.cut?` Höchstens ${PLXMAX} Felder auf einmal.`:''}</span>`,false,A.sel.length?'Pflastern':null);if(!A.sel.length)$('mOK').hidden=true;return}
 showBar(head+`<span class="lt">${M==='f'?`Gelbes Feld antippen: ${plazaExtCost(b)} Punkte. Wege und Straßen dürfen mit drunter, sie werden Teil des Platzes.`:M==='a'?(PLX.a?'Jetzt die gegenüberliegende Ecke antippen.':'Erste Ecke der Fläche antippen.'):'Feld am Rand des Platzes antippen: Es wird wieder ein Weg. Keine Erstattung.'}</span>`,false,null);$('mOK').hidden=true}
function plxTap(sx,sy){const b=byId(roomB);if(!b||!PLX)return;const[x,y]=w2t(...s2w(sx,sy));if(!inMap(x,y))return;
 if(PLX.m==='f'){if(plazaCanAdd(b,x,y)){if(!pay(plazaExtCost(b)))return;occupy(b,false);b.ext.push([x,y]);occupy(b,true);rebuildNet();const c=W2(x+.5,y+.5);puff(c[0],c[1],8);updHud();save();plxBar()}else toast('Nur freie Felder direkt am Platz (Wege gehen auch).');return}
 if(PLX.m==='a'){if(!PLX.a||PLX.sel){PLX.a=[x,y];PLX.sel=null;plxBar();return}PLX.sel=plxArea(b,PLX.a,[x,y]);PLX.c=[x,y];plxBar();return}
 const j=(b.ext||[]).findIndex(e=>e[0]===x&&e[1]===y);if(j<0){toast(OCC[ix(x,y)]===b.id?'Die Mitte des Platzes bleibt.':'Das gehört nicht zum Platz.');return}
 const rest=new Set(bTiles(b).filter(([u,v])=>!(u===x&&v===y)).map(([u,v])=>ix(u,v))),st=[...rest][0],seen=new Set([st]),q=[st];while(q.length){const c=q.pop();for(const[a2,b2]of NB){const nx=tX(c)+a2,ny=tY(c)+b2;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(rest.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}}}
 if(seen.size!==rest.size){toast('Dann wäre der Platz zweigeteilt.');return}occupy(b,false);b.ext.splice(j,1);occupy(b,true);const k=ix(x,y);ROAD[k]=1;rebuildNet();save();plxBar()}
