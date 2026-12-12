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
 const PS=typeof plotSet==='function'?plotSet():null,c=[];for(const i of ringTiles(b,6)){if(TREE[i]||ROAD[i]||PS&&PS.has(i)&&PS.get(i)!==b.id)continue;const X=tX(i),Y=tY(i);for(const[a,d]of NB){const x=X+a,y=Y+d;if(inMap(x,y)&&WET(ix(x,y))){c.push([X+.5+a*.3,Y+.5+d*.3]);break}}}
 const ws=workers(b).filter(p=>worksOn(p,day%7,CARE)).sort((a,q)=>a.id-q.id);let v=[];
 const tk=S.b.filter(x=>x.type==='fischer'&&x.id<b.id&&built(x)).flatMap(x=>fishSpots(x,g)),cf=c.filter(o=>tk.every(q=>Math.hypot(q[0]-o[0],q[1]-o[1])>=1.6)),C=cf.length?cf:c;
 if(C.length&&ws.length){v=[C[(hsh(b.id*3+half,day)*C.length)|0]];while(v.length<Math.min(C.length,ws.length)){let best=null,bd=-1;for(const o of C){if(v.includes(o))continue;const d=Math.min(...v.map(q=>Math.hypot(q[0]-o[0],q[1]-o[1])));if(d>bd){bd=d;best=o}}if(!best)break;v.push(best)}}
 FSPC.set(b.id,{k,v,ids:ws.map(p=>p.id)});return v}
{const o=targetOf;targetOf=function(p,g){const t=o(p,g);try{if(SEA!==0&&t&&t.anim==='fish'&&typeof t.key==='string'&&/^w\d+$/.test(t.key)){const b=byId(+t.key.slice(1));if(b){const v=fishSpots(b,g),ids=FSPC.get(b.id).ids,i=ids.indexOf(p.id);if(v.length&&i>=0)return Object.assign({},t,{roam:[v[i%v.length]],exact:1})}}}catch(e){}return t}}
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
