function plxBuy(){const b=byId(roomB);if(!b||!PLX||!PLX.sel)return;const A=plxArea(b,PLX.a,PLX.c||PLX.a);if(!A.sel.length)return;if(!pay(A.cost))return;occupy(b,false);b.ext=b.ext||[];for(const k of A.sel)b.ext.push([tX(k),tY(k)]);occupy(b,true);rebuildNet();
 for(const k of A.sel.filter((x,i)=>i%4===0)){const c=W2(tX(k)+.5,tY(k)+.5);puff(c[0],c[1],5)}toast(`${A.sel.length} Felder gepflastert.`);PLX.a=null;PLX.sel=null;updHud();save();plxBar()}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('[data-plxm]');if(x&&PLX){PLX.m=x.dataset.plxm;PLX.a=null;PLX.sel=null;plxBar()}});
{const ok0=$('mOK').onclick;$('mOK').onclick=e=>{if(mode==='plaza'&&PLX&&PLX.sel){plxBuy();return}return ok0(e)}}
{const o=endMode;endMode=function(){if(mode==='plaza'&&PLX&&(PLX.a||PLX.sel)){PLX.a=null;PLX.sel=null;plxBar();return}if(mode==='plaza')PLX=null;return o()}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);if(mode!=='plaza'||!PLX)return;const b=byId(roomB);if(!b)return;
 ob.push([-1e9,()=>{const q=(k,col)=>{const x=tX(k),y=tY(k);pf(ctx,[W2(x,y),W2(x+1,y),W2(x+1,y+1),W2(x,y+1)],col,false)};
  if(PLX.m==='a'&&PLX.sel){for(const k of PLX.sel.sel)q(k,`rgba(255,207,74,${.5+.15*Math.sin(t*5)})`);for(const k of PLX.sel.off)q(k,'rgba(230,90,80,.4)')}
  else if(PLX.m==='a'&&PLX.a){q(ix(PLX.a[0],PLX.a[1]),'rgba(255,207,74,.8)')}
  if(PLX.m==='d')for(const[x,y]of b.ext||[])if(inMap(x,y))q(ix(x,y),'rgba(230,90,80,.35)')}])}}

// ===== 6.35 (Finn): Auf dem Dorfplatz um alles herum, was dort steht =====
// Brunnen, Maibaum, Johannisfeuer, Schmuck, Karussell, Buden usw. (plazaLayout.occ) sind für Fußgänger und Fuhrwerke gesperrt.
// Marktstände sperren nur die Fuhrwerke: Fußgänger quetschen sich zwischen den Ständen durch. Ist der Markt voll, kommt kein Fuhrwerk mehr über den Platz.
let PZBK='',PZBV={ped:new Set(),cart:new Set()};
function plzBlock(){const pz=plazaB();if(!pz)return PZBV;let Lo;try{Lo=plazaLayout(pz)}catch(e){return PZBV}const k=PLC.k+'#'+netVer;if(k===PZBK)return PZBV;PZBK=k;
 const cx=pz.x+1.5,cy=pz.y+1.5,st=new Set();for(const[id,q]of Lo.pos)if(id.startsWith('st'))st.add(Math.floor(cx+q[0])+','+Math.floor(cy+q[1]));
 const ped=new Set(),cart=new Set();for(const kk of Lo.occ){const[x,y]=kk.split(',').map(Number);if(!inMap(x,y))continue;const i=ix(x,y);cart.add(i);if(!st.has(kk))ped.add(i)}PZBV={ped,cart};return PZBV}
const mktNSt=()=>{const pz=plazaB();if(!pz)return 0;try{let n=0;for(const id of plazaLayout(pz).pos.keys())if(id.startsWith('st'))n++;return n}catch(e){return 0}};
// Stände ohne Händler aus dem Dorf: dort verkauft jemand von auswärts
const TRDC=['#7a4b2e','#3e5a7a','#6a7a3e','#8a3a3a','#5a4a6a','#b07a3a'];
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{if(!(S.fest&&S.fest.id==='markttag'&&festActive()))return;const h=gNow()%24;if(h<7||h>=22)return;const sel=S.fest.sel||[],N=mktNSt();
  for(let i=sel.length;i<N;i++){const q=mktStallPos(i);if(!q||!vis(q[0],q[1],10))continue;const x=q[0],y=q[1]-.34,c=W2(x,y),f=hsh(i,77)<.5;
   ob.push([x+y-1,()=>person(ctx,{look:{c:TRDC[i%TRDC.length],h:f?'#c9b48a':'#2b2238',r:['#3a2a1f','#8a5a36','#c9a46a'][i%3],hs:i%3},sex:f?'f':'m',kid:false,id:9000+i},c[0],c[1],1,'work',t,false,0,false)])}}catch(e){}}}

// ===== 6.36 (Finn): Bürgermeister- und Ratswahl mit eigener Auswahlliste im Spiel-Stil statt Android-Auswahl, mit Namenssuche =====
let GOVDD=null;
function govPick(kind,label,cand){const op=GOVDD===kind,L=cand.slice().sort((a,b)=>pName(a)<pName(b)?-1:1);
 let h=`<div class="row"><button class="btn light" data-govdd="${kind}" style="flex:1;display:flex;justify-content:space-between;align-items:center"><span>${label}</span><span>${op?'▴':'▾'}</span></button></div>`;
 if(!op)return h;
 h+=`<div class="dd"><div class="ddh">${kind==='m'?'Wer soll das Dorf führen?':'Wer kommt in den Gemeinderat?'}</div><div style="padding:6px 8px;border-top:1px solid #eee3cf"><input id="govQ" type="search" autocomplete="off" placeholder="Namen suchen" style="width:100%;box-sizing:border-box;font:inherit;padding:7px 10px;border:2px solid #2b2238;border-radius:12px"></div><div style="max-height:320px;overflow:auto">`;
 h+=L.map(p=>`<button data-govsel="${kind}:${p.id}" data-n="${esc(pName(p).toLowerCase())}"><b>${esc(pName(p))}</b><span>${ageOf(p)} Jahre · ${esc(jobName(p))}</span></button>`).join('')+(L.length?'':'<p style="padding:8px 10px">Niemand verfügbar.</p>')+'</div></div>';return h}
for(const id of['pB','pcB'])$(id).addEventListener('click',e=>{const x=e.target.closest('[data-govdd]');if(x){GOVDD=GOVDD===x.dataset.govdd?null:x.dataset.govdd;rerender();setTimeout(()=>{const q=$('govQ');if(q){q.closest('.dd').scrollIntoView({block:'nearest',behavior:'smooth'});if(matchMedia('(pointer:fine)').matches)q.focus()}},30);return}
 const y=e.target.closest('[data-govsel]');if(y){const[k,v]=y.dataset.govsel.split(':');GOVDD=null;sideChange({target:{closest:s=>s==='[data-gov]'?{value:v,dataset:{gov:k}}:null}})}},true);
document.addEventListener('input',e=>{if(e.target.id!=='govQ')return;const q=e.target.value.trim().toLowerCase();const box=e.target.closest('.dd');if(!box)return;for(const b of box.querySelectorAll('[data-govsel]'))b.style.display=!q||b.dataset.n.includes(q)?'':'none'});
