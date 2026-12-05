function rebuildB(b){const c=rebuildCost(b);if(!pay(c))return false;const dur=(DB(b).kind==='house'?20000:30000)*(.4+.6*b.burn);b.burn=0;b.done=now()+dur;b.dur=dur;b.ann=0;
 const back=S.p.filter(p=>p.shel&&p.shel.from===b.id);for(const p of back){p.home=b.id;p.apt=p.shel.apt||0;p.shel=null}if(back.length)news(`${back[0].sur} ${back.length>1?'ziehen':'zieht'} zurück in ${DB(b).n}, sobald es fertig ist.`);
 ensureBeds();rebuildNet();save();return true}
// Bürgermeister und Gemeinderat ziehen nie weg, sie warten auf den Wiederaufbau
{const o=shelterWeek;shelterWeek=function(W){for(const p of S.p)if(p.shel&&p.shel.from&&(S.mayor===p.id||(S.council||[]).includes(p.id)||S.p.some(q=>q.shel&&q.shel.from===p.shel.from&&q.fam===p.fam&&(S.mayor===q.id||(S.council||[]).includes(q.id)))))p.shel.until=Math.max(p.shel.until,W+1);
 for(const p of S.p)if(p.shel&&p.shel.from&&p.shel.host===p.shel.from){const h=S.b.find(x=>DB(x).kind==='house'&&built(x)&&x.id!==p.shel.from&&S.p.some(q=>q.home===x.id&&q!==p));if(h){p.home=h.id;p.shel.host=h.id}}return o(W)}}
// Arbeiter abgebrannter Gewerbe räumen tagsüber auf und warten auf den Wiederaufbau
{const o=targetOf;targetOf=function(p,g){const F=S.fire;if(F&&F.on&&!p.kid){const fb=fwB();if(fb&&(fb.mem||[]).includes(p.id)){const b=byId(F.b[0]);if(b&&b.ent){const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'ff'+b.id,tile:b.ent,anim:'fork',roam:[[c[0]-1.4,c[1]+1.6],[c[0]+1.6,c[1]+1.2],[c[0]+.3,c[1]+2],[c[0]-1.8,c[1]-.4]]}}}}
 const r=o(p,g);const h=g%24,dow=Math.floor(g/24)%7;
 if(p.job&&!p.kid){const b=byId(p.job);if(b&&b.burn&&b.ent&&worksOn(p,dow,CARE)&&h>=8&&h<15){const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'fr'+b.id,tile:b.ent,anim:'chop',roam:[[c[0]-1.2,c[1]+1.4],[c[0]+1.4,c[1]+1]]}}}
 const fb=fwB();if(fb&&fb.ent&&(dow===1||dow===3)&&h>=17.6&&h<18.6&&(fb.mem||[]).includes(p.id)&&!p.sick&&!badWx(g)){const c=[fb.x+DB(fb).w/2,fb.y+DB(fb).h/2];return{key:'fp'+fb.id,tile:fb.ent,anim:'chat',roam:[[c[0]+1.6,c[1]+.4],[c[0]+1.6,c[1]-.5],[c[0]+.4,c[1]+1.6],[c[0]-.5,c[1]+1.6]]}}
 return r}}
// Flammen beim Brand, Ruß und verkohlte Balken danach
function fireDraw(c,b,cx,cy,t){const d=DB(b),P=isoP(cx,cy),F=S.fire,on=F&&F.on&&F.b.includes(b.id);
 if(b.burn){c.save();c.globalAlpha=.22;c.fillStyle='#1a1418';const hw=d.w/2-.1,hh=d.h/2-.1;c.beginPath();for(const[a,bb,z]of[[-hw,hh,0],[hw,hh,0],[hw,-hh,0],[hw,-hh,22],[hw,hh,22],[-hw,hh,22]]){const p=P(a,bb,z);c.lineTo(p[0],p[1])}c.closePath();c.fill();c.restore();
  for(let k=0;k<4;k++){const a=P(-d.w/2+.3+k*(d.w-.6)/3,d.h/2-.2,10+hsh(b.id,k)*14),e=P(-d.w/2+.5+k*(d.w-.6)/3,-d.h/2+.3,4+hsh(k,b.id)*10);ln(c,a,e,'#2a2024',LW*2.4)}
  if(Math.random()<.04){const p=P(hsh(b.id,9)-.5,0,20);parts.push({x:p[0],y:p[1],vx:3,vy:-8,l:0,ml:4,r:4,k:0})}}
 if(on){const n=4+d.w*2;for(let k=0;k<n;k++){const a=(k+.5)/n,x=-d.w/2+a*d.w,yy=(hsh(k,3)-.5)*d.h*.6,p=P(x,yy,18+hsh(k,7)*14),fl=10+6*Math.sin(t*9+k*1.7)+hsh(k,5)*8;
   c.fillStyle='rgba(255,120,40,.85)';c.beginPath();c.moveTo(p[0]-6,p[1]);c.quadraticCurveTo(p[0]-4,p[1]-fl*.6,p[0]+Math.sin(t*7+k)*2,p[1]-fl);c.quadraticCurveTo(p[0]+4,p[1]-fl*.6,p[0]+6,p[1]);c.fill();
   c.fillStyle='rgba(255,220,90,.9)';c.beginPath();c.moveTo(p[0]-3,p[1]);c.quadraticCurveTo(p[0]-2,p[1]-fl*.4,p[0],p[1]-fl*.6);c.quadraticCurveTo(p[0]+2,p[1]-fl*.4,p[0]+3,p[1]);c.fill()}
  if(Math.random()<.35){const p=P((Math.random()-.5)*d.w,0,34);parts.push({x:p[0],y:p[1],vx:4+Math.random()*4,vy:-18,l:0,ml:3,r:6,k:0})}}}
setInterval(()=>{if(S&&S.fire)fireRun()},1500);
// Bedienung: Wiederaufbau im Gebäude-Fenster, Feuerwehr verwalten
function burnHtml(b){const c=rebuildCost(b),ws=workers(b).length,res=S.p.filter(p=>p.shel&&p.shel.from===b.id);
 return`<div class="kasse" style="background:#ffe1dc"><b>${b.burn>=.6?'Ausgebrannt':'Brandschaden'}</b><p>${b.burn>=.6?'Nur die Mauern stehen noch.':'Dach und Innenräume sind verkohlt.'} Bis zum Wiederaufbau ist hier nichts in Betrieb.${ws?` ${ws} ${ws===1?'Person bleibt':'Leute bleiben'} angestellt, räumt tagsüber auf und wartet.`:''}${res.length?` ${res.length} Bewohner kommen woanders unter und ziehen nach dem Wiederaufbau zurück.`:''}</p><div class="row" style="margin:0"><button class="btn" data-rebuild${S.pts<c?' disabled':''}>Wieder aufbauen · ${c}</button></div></div>`}
{const o=bldPanel;bldPanel=function(){const b=byId(roomB);if(b&&b.burn){$('pT').textContent=DB(b).n;$('pB').innerHTML=burnHtml(b)+`<p>${esc(DB(b).d)}</p><div class="row"><button class="btn light" data-del>Abreißen · ${demoCost(b)}</button></div>`;return}return o()}}
function fwHtml(b){const ms=fwMem(b),lv=b.fwl||0,nx=FW_LV[lv+1],eff=Math.round(fwEff()*100);
 let h=`<div class="kasse"><b>Freiwillige Feuerwehr · ${ms.length} von ${FW_MAX}</b><p>Die Mitglieder haben ganz normal ihre Arbeit und üben dienstags und donnerstags nach Feierabend eine Stunde. Wer allein kleine Kinder hat, kann nicht mitmachen.</p>`;
 h+=`<p><b>Schlagkraft: ${eff} %</b> · Ausrüstung: ${FW_LV[lv].n}. Mit voller Schlagkraft wird fast die Hälfte der Brände gelöscht, bevor etwas passiert, sonst bleibt im Mittel 60 % weniger Schaden. Ab 6 Mitgliedern ist die Mannschaft vollständig.</p>`;
 h+=nx?`<button class="btn light" data-fwup${S.pts<Math.round(nx.p*priceI())?' disabled':''}>Neue Ausrüstung: ${nx.n} · ${Math.round(nx.p*priceI())}</button>`:'<p>Beste Ausrüstung.</p>';h+='</div><h3>Mitglieder</h3>';
 for(const p of ms)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${esc(jobName(p))}</span></div><button class="btn light" data-fwrem="${p.id}">Austreten</button></div>`;
 if(!ms.length)h+='<p>Noch niemand dabei.</p>';
 if(ms.length<FW_MAX){h+='<h3>Wer mitmachen kann</h3>';const cand=adults().filter(p=>!(b.mem||[]).includes(p.id)).map(p=>({p,w:fwWhyNot(p)})).sort((a,c)=>(!!a.w-!!c.w));
  for(const{p,w}of cand.slice(0,24))h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${w?esc(w):esc(jobName(p))}</span></div>${w?'':`<button class="btn light" data-fwadd="${p.id}">Aufnehmen</button>`}</div>`}
 return h}
for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);const b=byId(roomB);if(!b)return;let x;
 if(G('[data-rebuild]')){if(b.burn&&rebuildB(b)){toast(`${DB(b).n} wird wieder aufgebaut.`);const c=bCenter(b);puff(c[0],c[1]-10,16);closePanel()}return}
 if(x=G('[data-fwadd]')){b.mem=b.mem||[];if(b.mem.length<FW_MAX)b.mem.push(+x.dataset.fwadd);save();rerender();return}
 if(x=G('[data-fwrem]')){b.mem=(b.mem||[]).filter(id=>id!==+x.dataset.fwrem);save();rerender();return}
 if(G('[data-fwup]')){const nx=FW_LV[(b.fwl||0)+1];if(nx&&pay(Math.round(nx.p*priceI()))){b.fwl=(b.fwl||0)+1;toast(`Die Feuerwehr hat jetzt: ${nx.n}.`);save();rerender()}return}});
