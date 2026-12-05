// ---------- Garten: springt nach draußen, Vorschau vor dem Kauf ----------

function focusB(b,z){const c=bCenter(b),pw=$('panel').hidden?0:$('panel').getBoundingClientRect().width;zoom=Math.max(zoom,z||1.6);cam.x=c[0]+pw/2/zoom*.9;cam.y=c[1]-10;clampCam()}
function openGarden(b){cancelPreview();GBACK=roomTab==='g'?'a':roomTab;roomB=b.id;$('room').hidden=true;roomViews();closeCard();mode='yard';ghost=null;YPL={h:b.id,t:null,at:null,klo:null};
 panel='garten';railOn(null);$('panel').hidden=false;renderPanel();$('pB').scrollTop=0;focusB(b,1.7);gardenBar()}
function gardenPanel(){const b=byId(roomB);if(!b||!YPL){closePanel();return}$('pT').textContent=`Garten · ${BT[b.type].n}`;$('pB').innerHTML=gardenHtml(b)+`<div class="row"><button class="btn light" data-gback>← Zurück ins Haus</button></div>`}
function gardenBar(){if(!YPL)return;const b=byId(YPL.h);$('mX').textContent=YPL.at||YPL.klo!=null||YPL.fence?'Abbrechen':'Zurück ins Haus';
 if(YPL.fence){showBar(`<b>Gartenzaun</b> · Vorschau am Haus. ${Math.round(FENCEP*priceI())} Punkte`,false,'Kaufen');return}
 if(YPL.klo!=null){const k=KLO[YPL.klo];showBar(`<b>${esc(k.n)}</b> · Vorschau am Haus. ${Math.round(k.p*priceI())} Punkte`,false,'Kaufen');return}
 if(YPL.t&&YPL.at){showBar(`<b>${esc(YARD[YPL.t].n)}</b> hier aufstellen? ${yPrice(YPL.t)} Punkte`,false,'Kaufen');return}
 if(YPL.t){showBar(`<b>${esc(YARD[YPL.t].n)}</b> · ${yPrice(YPL.t)} Punkte. Tippe ein grünes Feld direkt am Haus an.`,false,null);$('mOK').hidden=true;return}
 showBar(`<b>Garten</b> · Wähle rechts aus, was ans Haus soll.`,false,null);$('mOK').hidden=true}
function gardenBuy(){const h=byId(YPL.h);if(!h)return;if(YPL.fence){if(!pay(Math.round(FENCEP*priceI())))return;h.fence=true;YPL.fence=false;toast('Der Gartenzaun steht.')}
 else if(YPL.klo!=null){const n=YPL.klo,k=KLO[n];if(!pay(Math.round(k.p*priceI())))return;h.klo=n;YPL.klo=null;toast(`${k.n} eingebaut.`)}
 else if(YPL.t&&YPL.at){const[x,y]=YPL.at;if(yardOK(h,x,y)){toast(yardOK(h,x,y));return}if(!pay(yPrice(YPL.t)))return;h.yard=h.yard||[];h.yard.push({t:YPL.t,x,y});const c=W2(x+.5,y+.5);puff(c[0],c[1]-6,8);toast(`${YARD[YPL.t].n} steht.`);YPL.at=null}
 updHud();save();gardenBar();renderPanel()}
// Deko: erst anschauen, dann kaufen
function hdPreview(b,it){const back=roomTab;cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='hdprev';HDPV={b:b.id,id:it.id,back};focusB(b,1.9);
 showBar(`<b>${esc(it.n)}</b> · Vorschau${it.s!==SEA?` (hängt dann im ${SEASONS[it.s]})`:''}. ${hdPrice(it)} Punkte`,false,'Kaufen');$('mX').textContent='Abbrechen'}
function hdBuy(){const b=byId(HDPV.b),it=HDECO.find(d=>d.id===HDPV.id);if(!b||!it)return;if(!pay(hdPrice(it)))return;b.hd=[...(b.hd||[]),it.id];toast(`${it.n}: kommt jetzt jedes Jahr im ${SEASONS[it.s]}.`);updHud();save();endMode()}
// Hochsitze der Jägerei
function hsStart(b){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='hsitz';HSP={b:b.id,at:null};focusB(b,1.2);hsBar()}
function hsBar(){$('mX').textContent=HSP&&HSP.at?'Abbrechen':'Fertig';if(HSP&&HSP.at){showBar('<b>Hochsitz</b> hier aufstellen?',false,'Aufstellen');return}showBar('<b>Hochsitz:</b> Tippe ein grünes Feld am Waldrand an (bis 9 Felder von der Jägerei).',false,null);$('mOK').hidden=true}
function hsTap(sx,sy){if(!HSP)return;const b=byId(HSP.b),[x,y]=w2t(...s2w(sx,sy)),e=hsOK(b,x,y);if(e){toast(e);return}HSP.at=[x,y];hsBar()}
function hsPlace(){const b=byId(HSP.b);if(!b||!HSP.at)return;const[x,y]=HSP.at;b.yard=b.yard||[];b.yard.push({t:'hochsitz',x,y});const c=W2(x+.5,y+.5);puff(c[0],c[1]-20,10);HSP.at=null;toast('Der Hochsitz steht.');save();
 if(b.yard.filter(q=>q.t==='hochsitz').length>=spz(b,'hs')){endMode()}else hsBar()}
function hsHtml(b){if(b.type!=='jaeger')return'';const n=(b.yard||[]).filter(y=>y.t==='hochsitz').length,m=spz(b,'hs');
 return`<div class="kasse"><b>Hochsitze: ${n} von ${m} aufgestellt</b><p>Jede Ausbaustufe „Hochsitz“ (unter Ausbau) erlaubt einen Hochsitz mehr. Du stellst ihn selbst an den Waldrand, höchstens 9 Felder von der Jägerei. Jeder bringt +6 % Leistung, die Jäger sitzen dort an.</p><div class="row" style="margin:0">${n<m?'<button class="btn" data-hsitz>Hochsitz aufstellen</button>':''}${n?'<button class="btn light" data-hsrem>Letzten abbauen</button>':''}</div></div>`}
{const ok0=$('mOK').onclick;$('mOK').onclick=e=>{if(mode==='yard'&&YPL){gardenBuy();return}if(mode==='hdprev'&&HDPV){hdBuy();return}if(mode==='hsitz'&&HSP){hsPlace();return}return ok0(e)}}

// Garten, Deko-Vorschau oder Hochsitz verlassen, ohne irgendwohin zurückzuspringen
function quitMode(){YPL=null;HDPV=null;HSP=null;mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';document.body.classList.remove('gpan');if(panel==='garten'){panel=null;$('panel').hidden=true}}
