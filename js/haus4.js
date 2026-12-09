const GKORB={kartoffel:['#c9a46a'],heu:['#d8c070'],wolle:['#f6f0e6'],holz:['#a0703e','#8a5a36'],fisch:['#9aa8b8'],honig:['#e3a32b'],korn:['#e0b040'],brot:['#c98a4a'],kohle:['#2b2238'],apfel:['#c8402e','#d86a3a'],eier:['#f6f0dc'],garn:['#b8433a','#3f6596','#c98f2b','#3e7a52'],kraeuter:['#5a8a3a','#7aa85a'],briefe:['#fbfdff','#e8dcc0'],zeitung:['#f2ead8'],waesche:['#fbfdff'],lumpen:['#b8433a','#3f6596','#e8dcc0','#8a8494'],spaene:['#e0b57c']};
function gDrawFloor(c,R,u,b,x,X,Y,L){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),p=x.pr,q=x.par,P=R(X,Y,0);
 if(p==='korb'){const cl=GKORB[q]||['#c9a46a'];cyl(c,P[0],P[1],u*.32,u*.3,'#b08050','#8a6038');for(let i=0;i<7;i++){const a=i*.9,rr=i?u*.15:0;el(c,P[0]+Math.cos(a)*rr,P[1]-u*.34+Math.sin(a)*rr*.5,u*.09,u*.06,cl[i%cl.length],true)}c.strokeStyle='#8a6038';c.lineWidth=LW*1.4;c.beginPath();c.ellipse(P[0],P[1]-u*.32,u*.32,u*.45,0,Math.PI,0);c.stroke()}
 else if(p==='kiste'){B(X-.32,Y-.26,X+.32,Y+.26,0,.48,q==='zu'?'#c9a46a':'#8a6038','#b08050','#9a6a40');ln(c,R(X-.32,Y+.26,.24),R(X+.32,Y+.26,.24),'rgba(0,0,0,.25)',LW*.6);if(q!=='zu'){const col={korn:'#e0b040',werkzeug:'#8a8e9a',netz:'#6a6a7a',wachs:'#f2d47a',mehl:'#f6f0e6',ton:'#b45a42',papier:'#fbfdff'}[q]||'#c9a46a';const t=R(X,Y,.48);el(c,t[0],t[1],u*.3,u*.14,col,false);if(q==='werkzeug'){ln(c,R(X-.2,Y,.5),R(X+.15,Y-.1,.62),'#a8784e',LW*1.6);ln(c,R(X-.1,Y+.1,.5),R(X+.2,Y,.6),'#5a5662',LW*1.6)}}else{ln(c,R(X-.32,Y+.26,0),R(X+.32,Y+.26,.48),'rgba(0,0,0,.25)',LW*.6)}}
 else if(p==='sack'){const col={mehl:'#f2ead8',wolle:'#f6f0e6',kohle:'#4a4652',kartoffel:'#c9b083',hopfen:'#9ab07a',post:'#6a7a9a',spaene:'#e0c89a'}[q]||'#d8c49a';c.fillStyle=col;c.beginPath();c.moveTo(P[0]-u*.28,P[1]);c.quadraticCurveTo(P[0]-u*.36,P[1]-u*.5,P[0]-u*.12,P[1]-u*.72);c.lineTo(P[0]+u*.12,P[1]-u*.72);c.quadraticCurveTo(P[0]+u*.36,P[1]-u*.5,P[0]+u*.28,P[1]);c.quadraticCurveTo(P[0],P[1]+u*.12,P[0]-u*.28,P[1]);c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[P[0]-u*.12,P[1]-u*.66],[P[0]+u*.12,P[1]-u*.66],OUT,LW);if(q==='post'){el(c,P[0],P[1]-u*.3,u*.08,u*.06,'#e0b040')}}
 else if(p==='hocker'){B(X-.22,Y-.22,X+.22,Y+.22,.48,.56,'#b07a4e','#9a6a40','#7a4b2e');for(const[a,b2]of[[-.17,.17],[.17,.17],[.17,-.17]])ln(c,R(X+a,Y+b2,0),R(X+a,Y+b2,.48),OUT,LW*1.8)}
 else if(p==='kanne'){cyl(c,P[0],P[1],u*.2,u*.55,'#c9ccd6','#e8ecf2');const t=[P[0],P[1]-u*.55];cyl(c,t[0],t[1],u*.11,u*.15,'#b6bac6','#8a8e9a')}
 else if(p==='eimer'){cyl(c,P[0],P[1],u*.2,u*.32,q==='kalk'?'#c9ccd6':'#a8784e',q==='kalk'?'#fbfdff':'#6a9ad0');c.strokeStyle=OUT;c.lineWidth=LW;c.beginPath();c.ellipse(P[0],P[1]-u*.32,u*.2,u*.32,0,Math.PI,0);c.stroke()}
 else if(p==='ballen'){B(X-.4,Y-.25,X+.4,Y+.25,0,.45,'#e0c860','#d8b848','#b89838');for(const z of[.15,.3])ln(c,R(X-.4,Y+.25,z),R(X+.4,Y+.25,z),'rgba(120,90,20,.5)',LW*.6)}
 else if(p==='ofen'){cyl(c,P[0],P[1],u*.28,u*.75,'#3a3640','#4a4652');const f=[P[0]-u*.05,P[1]-u*.25];el(c,f[0],f[1],u*.1,u*.08,'#ff9a3a',false);L.push([f[0],f[1],50,.7,'#ff9a50']);ln(c,[P[0],P[1]-u*.75],R(X,Y,RZ),OUT,LW*3.2);ln(c,[P[0],P[1]-u*.75],R(X,Y,RZ),'#4a4652',LW*2)}
 else if(p==='blume'){cyl(c,P[0],P[1],u*.17,u*.28,q==='tanne'?'#b45a42':'#c87a4a','#6a4126');const top=[P[0],P[1]-u*.3];if(q==='tanne'){for(let i=0;i<5;i++){const a=-1.2+i*.6;ln(c,top,[top[0]+Math.sin(a)*u*.35,top[1]-Math.cos(a)*u*.4],'#3e6a3a',LW*2.4)}}else{for(let i=0;i<5;i++){const a=-1+i*.5,e=[top[0]+Math.sin(a)*u*.25,top[1]-Math.cos(a)*u*.35];ln(c,top,e,'#4a7a3a',LW*1.2);el(c,e[0],e[1],u*.07,u*.07,{rot:'#d8404a',gelb:'#f0c830',weiss:'#fbfdff'}[q]||'#d8404a')}}}
 else if(p==='pflanze'){cyl(c,P[0],P[1],u*.2,u*.32,'#c87a4a','#6a4126');const top=[P[0],P[1]-u*.32];ln(c,top,[top[0],top[1]-u*.6],'#5a4a2a',LW*1.4);for(let i=0;i<6;i++){const a=-1.3+i*.52;el(c,top[0]+Math.sin(a)*u*.22,top[1]-u*.4-Math.cos(a)*u*.25,u*.14,u*.08,'#3e7a3a')}}
 else if(p==='staender'||p==='schirm'){if(p==='schirm'){cyl(c,P[0],P[1],u*.16,u*.5,'#5a5662','#3a3640');for(const[a,col]of[[-.06,'#2b2238'],[.07,'#7a2420']])ln(c,[P[0]+a*u,P[1]-u*.45],[P[0]+a*u*1.6,P[1]-u*1.05],col,LW*2.2);el(c,P[0]+.11*u,P[1]-u*1.08,u*.05,u*.05,'#a8784e')}else{ln(c,P,[P[0],P[1]-u*1.7],OUT,LW*2.4);ln(c,P,[P[0],P[1]-u*1.7],'#7a4b2e',LW*1.4);for(const s of[-1,1])ln(c,P,[P[0]+s*u*.22,P[1]+u*.08],'#7a4b2e',LW*1.6);c.fillStyle='#e0b040';c.beginPath();c.moveTo(P[0]-u*.05,P[1]-u*1.6);c.lineTo(P[0]+u*.25,P[1]-u*1.45);c.lineTo(P[0]+u*.22,P[1]-u*.8);c.lineTo(P[0]-u*.12,P[1]-u*.85);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}}
 else if(p==='fass'){cyl(c,P[0],P[1],u*.3,u*.62,q==='teer'?'#4a4652':'#9a6a40',q==='teer'?'#2b2238':'#8a5a36');for(const z of[.16,.46])c.strokeStyle=OUT,c.lineWidth=LW*.8,c.beginPath(),c.ellipse(P[0],P[1]-u*z,u*.3,u*.15,0,0,Math.PI),c.stroke()}
 else if(p==='besen'){ln(c,[P[0]+u*.05,P[1]-u*.1],[P[0]+u*.3,P[1]-u*1.5],OUT,LW*2.2);ln(c,[P[0]+u*.05,P[1]-u*.1],[P[0]+u*.3,P[1]-u*1.5],'#a8784e',LW*1.3);c.fillStyle='#d8b060';c.beginPath();c.moveTo(P[0]-u*.14,P[1]);c.lineTo(P[0]+u*.2,P[1]);c.lineTo(P[0]+u*.1,P[1]-u*.32);c.lineTo(P[0]-u*.02,P[1]-u*.32);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}
 else if(p==='giess'){cyl(c,P[0],P[1],u*.16,u*.3,'#7a9a6a','#5a7a4a');ln(c,[P[0]+u*.14,P[1]-u*.12],[P[0]+u*.42,P[1]-u*.36],OUT,LW*2);ln(c,[P[0]+u*.14,P[1]-u*.12],[P[0]+u*.42,P[1]-u*.36],'#7a9a6a',LW*1.2);el(c,P[0]+u*.44,P[1]-u*.38,u*.06,u*.04,'#5a7a4a')}
 else if(p==='globus'){ln(c,P,[P[0],P[1]-u*.7],OUT,LW*2);el(c,P[0],P[1],u*.18,u*.08,'#7a4b2e');el(c,P[0],P[1]-u*.95,u*.27,u*.27,'#6a9ad0');el(c,P[0]-u*.06,P[1]-u*1.0,u*.1,u*.13,'#9ab07a',false);el(c,P[0]+u*.12,P[1]-u*.86,u*.06,u*.05,'#9ab07a',false);c.strokeStyle='#c9a84a';c.lineWidth=LW*1.2;c.beginPath();c.arc(P[0],P[1]-u*.95,u*.32,Math.PI*.6,Math.PI*1.9);c.stroke()}
 else if(p==='truhe'){B(X-.4,Y-.25,X+.4,Y+.25,0,.42,'#8a5a36','#7a4b2e','#5a3424');B(X-.42,Y-.27,X+.42,Y+.27,.42,.56,'#9a6a40','#8a5a36','#6a4126');for(const xx of[-.25,.25])ln(c,R(X+xx,Y+.27,0),R(X+xx,Y+.27,.56),'#c9a84a',LW*1.4);const k=R(X,Y+.27,.36);el(c,k[0],k[1],u*.05,u*.05,'#c9a84a')}
 else if(p==='bank'){B(X-.18,Y-.55,X+.18,Y+.55,.4,.48,'#a8784e','#8a5a36','#6a4126');B(X-.2,Y-.55,X-.12,Y+.55,.48,.95,'#a8784e','#8a5a36','#6a4126');for(const yy of[-.48,.48])ln(c,R(X+.12,Y+yy,0),R(X+.12,Y+yy,.4),OUT,LW*1.8)}
 else if(p==='stapel'){const col={ziegel:['#b8533a','#a8443a','#8a3a2e'],papier:['#fbfdff','#f2ead8','#d8d0c0'],stoff:['#b8433a','#3f6596','#c98f2b']}[q];for(let i=0;i<4;i++){const z=i*(q==='papier'?.08:.15),cl=q==='stoff'?[col[i%3],mix(col[i%3],'#000000',.15),mix(col[i%3],'#000000',.3)]:col;B(X-.35+i*.02,Y-.25,X+.35+i*.02,Y+.25,z,z+(q==='papier'?.07:.14),cl[0],cl[1],cl[2])}}
 else if(p==='rolle'){for(let i=0;i<3;i++){const t=R(X,Y,.06+i*.1);c.strokeStyle=OUT;c.lineWidth=LW*3.2;c.beginPath();c.ellipse(t[0],t[1],u*(.32-i*.04),u*(.16-i*.02),0,0,6.283);c.stroke();c.strokeStyle='#c9a46a';c.lineWidth=LW*2;c.stroke()}}
 else if(p==='napf'){el(c,P[0],P[1],u*.2,u*.09,'#b8433a');el(c,P[0],P[1]-u*.04,u*.15,u*.06,'#7a5a3a',false)}}
function gDraw(c,R,u,b,t,add,L){GHIT=[];if(!GCAT[b.type])return;const W=Object.assign({},gOwn(b));if(GPREV&&GPREV.b===b.id)W[GPREV.id]=GPREV.pos;
 for(const[id,pos]of Object.entries(W)){const x=gItem(id);if(!x||!pos)continue;const act=GPREV&&GPREV.b===b.id&&GPREV.id===id||GDRAG&&GDRAG.id===id;
  if(gIsWall(x)){const side=pos[0]===0?'L':'R',along=side==='L'?pos[1]:pos[0],z=gZ(x),hp=side==='L'?R(.02,along,z):R(along,.02,z);GHIT.push({id,x:hp[0],y:hp[1],w:1});
   add(.25,()=>{if(act){c.save();c.globalAlpha=.3;el(c,hp[0],hp[1],u*.55,u*.55,'#ffffff',false);c.restore()}gDrawWall(c,R,u,b,x,side,along,z)})}
  else{const hp=R(pos[0],pos[1],.4);GHIT.push({id,x:hp[0],y:hp[1]});add(pos[0]+pos[1],()=>{if(act){const fp=R(pos[0],pos[1],0);c.save();c.globalAlpha=.35;el(c,fp[0],fp[1],u*.55,u*.28,'#ffffff',false);c.restore()}gDrawFloor(c,R,u,b,x,pos[0],pos[1],L)})}}}
{const o=workExtras;workExtras=function(c,R,u,b,t,add,L){o(c,R,u,b,t,add,L);try{gDraw(c,R,u,b,t,add,L)}catch(e){console.error(e)}}}
function workFurnHtml(b){const C=GCAT[b.type];if(!C)return'';const EN=LANG==='en',W=gOwn(b),n=gCount(b);
 let h=`<p>${EN?`Pieces made for the ${tr(DB(b).n)}. Each one +1 % output, at most +4 % in all (${n} in place). Tap one for a preview and drag it where you like; pieces you own can be moved with your finger any time while this tab is open.`:`Stücke, die ${zuB(b)} passen. Jedes Stück +1 % Leistung, zusammen höchstens +4 % (${n} ${n===1?'steht':'stehen'} hier). Antippen zeigt eine Vorschau, die du im Bild hinschieben kannst, wo du willst. Gekaufte Stücke kannst du jederzeit mit dem Finger verschieben, solange dieser Reiter offen ist.`}</p><div class="ch3">`;
 for(const g of C)for(const x of g){const on=!!W[x.id],pv=GPREV&&GPREV.id===x.id;h+=`<button data-gitem="${x.id}" class="${on||pv?'own':''}"><b>${esc(tr(x.n))}</b><span>${gIsWall(x)?(EN?'for the wall':'für die Wand'):(EN?'for the floor':'für den Boden')}</span><span>${on?(EN?'in place':'steht hier'):pv?(EN?'preview':'Vorschau'):gPrice(x)+(EN?' points':' Punkte')}</span></button>`}
 h+='</div>';const own=Object.keys(W).map(gItem).filter(Boolean);if(own.length)h+=`<div class="row" style="flex-wrap:wrap">${own.map(x=>`<button class="btn light mini" data-grem="${x.id}">${esc(tr(x.n))} ${EN?'remove':'entfernen'} · +${Math.round(gPrice(x)*.25)}</button>`).join('')}</div>`;return h}
function gCancel(){if(!GPREV)return false;GPREV=null;$('rbuy').hidden=true;return true}
{const o=cancelPreview;cancelPreview=function(){gCancel();return o()}}
{const ok=$('rbuyOK').onclick,x=$('rbuyX').onclick;
 $('rbuyOK').onclick=()=>{if(!GPREV)return ok();const b=byId(GPREV.b),it=gItem(GPREV.id);if(!b||!it){gCancel();rerender();return}if(!pay(gPrice(it)))return;b.wf=b.wf||{};b.wf[it.id]=GPREV.pos;GPREV=null;$('rbuy').hidden=true;toast(LANG==='en'?`${tr(it.n)} is now in the ${tr(DB(b).n)}.`:`${it.n} steht jetzt im Gewerbe.`);rerender();save()};
 $('rbuyX').onclick=()=>{if(gCancel()){rerender();return}x()}}
document.addEventListener('click',e=>{const g=e.target.closest('[data-gitem],[data-grem]');if(!g||window.VISIT)return;e.stopPropagation();const b=byId(roomB);if(!b)return;const EN=LANG==='en';
 if(g.dataset.gitem){const it=gItem(g.dataset.gitem);if(!it||gOwn(b)[it.id])return;if(S.pts<gPrice(it)){toast(EN?`You need ${Math.ceil(gPrice(it)-S.pts)} more points.`:`Dafür fehlen noch ${Math.ceil(gPrice(it)-S.pts)} Punkte.`);return}
  cancelPreview();GPREV={b:b.id,id:it.id,pos:gAuto(b,it)};$('rbuyT').innerHTML=`<b>${esc(tr(it.n))}</b><br><span>${EN?'Drag it in the picture, then':'Im Bild verschieben, dann'} ${gPrice(it)} ${EN?'points':'Punkte'}</span>`;$('rbuyOK').textContent=EN?'Buy':'Kaufen';$('rbuy').hidden=false;rerender();return}
 const id=g.dataset.grem,it=gItem(id);if(!it||!gOwn(b)[id])return;const v=Math.round(gPrice(it)*.25);cfAsk(EN?`Remove <b>${tr(it.n)}</b>? You get ${v} points back.`:`<b>${it.n}</b> wirklich entfernen? Du bekommst ${v} Punkte zurück.`,()=>{delete b.wf[id];S.pts+=v;updHud();save();rerender()})},true);
// Verschieben im Bild (Gewerbe, Reiter Einrichten oder Vorschau)
{const rc=$('rc');
 rc.addEventListener('pointerdown',e=>{const b=byId(roomB);if(!b||DB(b).kind!=='work'||!FLOORM||window.VISIT)return;if(!(GPREV&&GPREV.b===b.id)&&roomTab!=='wi')return;const r=rc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  let best=null,bd=1e9;for(const h of GHIT){if(GPREV&&GPREV.b===b.id&&h.id!==GPREV.id)continue;const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;best=h}}
  if(!best||bd>Math.max(40,FLOORM.u*1.2))return;GDRAG={id:best.id,x,y,ox:best.x-x,oy:best.y-y,m:false};e.stopImmediatePropagation();try{rc.setPointerCapture(e.pointerId)}catch(_){}},true);
 rc.addEventListener('pointermove',e=>{if(!GDRAG)return;const b=byId(roomB);if(!b)return;const r=rc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(!GDRAG.m&&Math.hypot(x-GDRAG.x,y-GDRAG.y)<8)return;GDRAG.m=true;e.stopImmediatePropagation();
  const it=gItem(GDRAG.id);if(!it)return;const{u}=FLOORM;let pos;
  if(gIsWall(it)){const ff=flo(x+GDRAG.ox,y+GDRAG.oy+u*gZ(it)),wx=clamp(ff[0],0,RX),wy=clamp(ff[1],0,RY);pos=wx<wy?[0,clamp(wy,.45,RY-.5)]:[clamp(wx,.45,RX-.5),0]}
  else{const ff=flo(x+GDRAG.ox,y+GDRAG.oy+u*.4);pos=[clamp(ff[0],.4,RX-.4),clamp(ff[1],.4,RY-.4)]}
  if(GPREV&&GPREV.id===GDRAG.id)GPREV.pos=pos;else if(b.wf&&b.wf[GDRAG.id])b.wf[GDRAG.id]=pos},true);
 const up=e=>{if(!GDRAG)return;if(GDRAG.m){rcDragged=true;if(!(GPREV&&GPREV.id===GDRAG.id))save()}GDRAG=null;e.stopImmediatePropagation()};rc.addEventListener('pointerup',up,true);rc.addEventListener('pointercancel',up,true)}
// Umstellung: Wände, Teppich usw. in Gewerben gehen mit vollem Preis zurück; die festen Plätze aus 5.89 werden zu freien Positionen
{const o=fixState;fixState=function(){const r=o.apply(this,arguments);try{let back=0;for(const b of S.b){if(DB(b).kind!=='work')continue;
  if(b.items)for(const[sl]of WSLOTS){const id=b.items[sl];if(id&&ITEM[id])back+=itemPrice(ITEM[id]);delete b.items[sl]}
  if(b.wi){b.wf=b.wf||{};for(const[sl,id]of Object.entries(b.wi)){const x=gItem(id);if(!x)continue;const sp=gSpot(b,sl);b.wf[id]=sl==='WR'?[sp[0],0]:sl==='WL'?[0,sp[0]]:[sp[0],sp[1]]}delete b.wi}}
  if(back>0){S.pts+=back;news(LANG==='en'?`Workshops now only have furnishing made for them. Walls, rugs and the like were removed and refunded in full: +${back} points.`:`Gewerbe haben jetzt nur noch eigene, passende Einrichtung. Wände, Teppiche und Ähnliches wurden entfernt und voll erstattet: +${back} Punkte.`)}}catch(e){console.error(e)}return r}}

// ===== Fokusbewohner (5.89, überarbeitet 5.90) =====
// Freiwillig: Ein paar Leute in den Fokus nehmen und für sie kleine Entscheidungen treffen.
// Plätze: 1 (bis 10 Einwohner), 2 (ab 10), 3 (ab 20), 4 (ab 30), 5 (ab 100). Ein Platz lässt sich nur einmal pro Vierteljahr (13 Spielwochen) neu besetzen.
// Höchstens 5 offene Fragen. Offen bleibt eine Frage 4 Spielwochen (etwa 2 echte Tage), Geschenke bis zum Tag vor dem Geburtstag.
// Besorgungen: Die Person geht zum nächstgelegenen passenden Laden, sobald er offen hat (S.fok.err). Ausflüge gehen an echte Orte (S.fok.out).
// Achtung: S.simGh ist immer gesetzt (die bis dahin simulierte Spielzeit), nicht null.
const FWD=d=>(LANG==='en'?['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']:['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'])[d];
const gen=n=>/[sxzß]$/.test(n)?n+'’':n+'s',femB=b=>/(ei|e|praxis|zeitung|station)$/.test(DB(b).n),zuB=b=>(femB(b)?'zur ':'zum ')+DB(b).n,ausB=b=>(femB(b)?'aus der ':'aus dem ')+DB(b).n;
function fokRoll(){const F=fokS(),D=fokDay(),n=Math.max(1,F.sl.length);if(F.evD!==D){F.evD=D;F.evN=0}if(F.evN>=1)return false;if(rnd()<.55/n){F.evN++;return true}return false}
const FOKQ=13,FOKMAX=5,FOKAUTO=28*24;
const fokSlots=()=>{const n=pop();return n>=100?5:n>=30?4:n>=20?3:n>=10?2:1};
const fokS=()=>{S.fok=S.fok||{sl:[],q:[],log:[],err:[],gifts:[],out:[],nid:1};const F=S.fok;F.out=F.out||[];F.sl=F.sl.filter(x=>S.p.some(p=>p.id===x.pid));return F};
const isFok=p=>!!(S.fok&&S.fok.sl.some(x=>x.pid===p.id));
const fokGh=()=>S.simGh!=null?S.simGh:gNow();
const fokDay=()=>Math.floor(fokGh()/24);
const fokP=id=>S.p.find(q=>q.id===id);
const fokEN=()=>LANG==='en';
const fokFam=p=>S.p.filter(q=>q!==p&&(q.fam===p.fam||q.home===p.home&&(q.apt||0)===(p.apt||0)));
const fokHH=p=>S.p.filter(q=>q.home===p.home&&(q.apt||0)===(p.apt||0));
const fokCost=v=>Math.max(1,Math.round(v*priceI()));
// Nächstgelegener Laden dieser Art (vom Zuhause aus)
function fokShop(t,p){const L=S.b.filter(b=>b.type===t&&built(b)&&!b.dec&&b.ent);if(!L.length)return null;const h=p&&byId(p.home);if(!h)return L[0];return L.slice().sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0]}
// Öffnungszeit eines Ladens an einem Tag: von wann bis wann jemand drin arbeitet
function fokHrs(b,day){const dow=day%7,st=careStay2(dow);let s0=99,e0=-1;for(const w of workers(b)){if(w.sick||!worksOn(w,dow,st))continue;const H=jobHrs(w);s0=Math.min(s0,H[0]);e0=Math.max(e0,H[1])}return e0>s0?[s0,e0]:null}
// Nächster Tag, an dem der Laden offen hat und die Person Zeit hat (ab Stunde h0 am Tag d0)
function fokSlot(p,b,d0,h0){for(let d=d0;d<d0+10;d++){const oh=fokHrs(b,d);if(!oh)continue;const dow=d%7,wk=jobDay(p,dow)&&!p.retired;let s=wk?Math.max(jobHrs(p)[1]+.3,oh[0]+.2):Math.max(oh[0]+.4,9.4+hsh(p.id,d)*.8);if(d===d0)s=Math.max(s,h0+.3);if(s<oh[1]-.45)return{day:d,s}}return null}
// ---- Geschenke: Name, Laden, Preis, für wen (k Kind, t Jugend, a Erwachsene, o Ältere). Ohne Laden: selbst gemacht. ----
const GIFTS=[['Holzpferdchen','kraemer',6,'k'],['Kreisel','kraemer',3,'k'],['Steckenpferd','kraemer',5,'k'],['Vogelhäuschen','kraemer',6,'kto'],['Holzschachtel mit Schnitzerei','kraemer',7,'tao'],['Schlitten','kraemer',10,'kt'],
 ['Puppe mit Stoffkleid','kraemer',7,'k'],['Wollschal','kraemer',6,'tao'],['Gestrickte Handschuhe','kraemer',5,'ktao'],['Bestickte Tischdecke','kraemer',9,'ao'],['Strickwolle in vielen Farben','kraemer',4,'ao'],
 ['Murmeln im Säckchen','kraemer',2,'k'],['Bilderbuch','kraemer',5,'k'],['Zuckerstangen','kraemer',2,'kt'],['Mundharmonika','kraemer',5,'kta'],['Kartenspiel','kraemer',3,'tao'],['Duftseife','kraemer',3,'tao'],['Haarband','kraemer',2,'kt'],['Pfeifentabak','kraemer',4,'ao'],
 ['Lebkuchenherz','baecker',2,'ktao'],['Geburtstagstorte','baecker',8,'ktao'],['Hefezopf','baecker',3,'ao'],['Butterkekse','baecker',2,'ko'],['Apfelstrudel','baecker',4,'ao'],
 ['Glas Waldhonig','kraemer',4,'ao'],['Bienenwachskerze','kraemer',3,'tao'],['Blumenvase','kraemer',5,'ao'],['Tasse mit Namen','kraemer',4,'tao'],['Spardose aus Ton','kraemer',3,'kt'],
 ['Taschenmesser','kraemer',6,'ta'],['Kerzenleuchter aus Eisen','kraemer',7,'ao'],['Notizbuch','kraemer',3,'ta'],['Briefpapier','kraemer',3,'tao'],['Federkiel und Tinte','kraemer',4,'ta'],
 ['Jahresabo der Dorfzeitung','zeitung',6,'ao'],['Kräutertee','apotheke',3,'ao'],['Kölnisch Wasser','apotheke',6,'ta'],['Räucheraal','raeucherei',5,'ao'],['Krug Dunkelbier','kraemer',4,'ao'],
 ['Selbst gemaltes Bild','',0,'kao'],['Selbst gebackener Kuchen','',0,'ktao'],['Brief mit Glückwünschen','',0,'tao'],['Selbst geschnitzter Löffel','',0,'ao']];
