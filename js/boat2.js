function stegHtml(b){const P=bplan(dayNow()),a=P.free.get(b.id)||[],used=a.filter(Boolean).length,n=berthsOf(b),lev=b.lev||0;
 const lab=t=>{if(!t)return'frei';const f=byId(+t.slice(1).split('_')[0]),k=t[0];return k==='B'?'Kutter':k==='R'?'Leihboot':'Ruderboot'+(f?'':'')};
 let h=`<div class="kasse"><b>Liegeplätze: ${used} von ${n} belegt</b><p>${a.map((t,i)=>`${i+1}: ${lab(t)}`).join(' · ')}</p></div><p>Boote liegen immer am nächsten Steg mit freiem Platz. Ein Kutter braucht zwei Plätze hintereinander. Ruderboote der Fischerei liegen nur hier, wenn ihr Fischer gerade fährt.</p>`;
 if(lev<STEGMAX)h+=`<div class="row"><button class="btn" data-stegx>Steg verlängern (+2 Plätze) · ${stegXPrice(b)}</button></div>`;else h+='<p>Länger geht dieser Steg nicht. Baue einfach einen weiteren.</p>';return h}
function rentHtmlB(b){const n=b.rb||0,u=rentUsable(b),cap=4;let h=`<div class="kasse"><b>Leihboote: ${n} · am Steg: ${u}</b><p>Ohne Boot und freien Liegeplatz kommt niemand. Mit zwei Booten ist der Verleih voll in Betrieb. Wenn nichts zugefroren ist, rudern die Leute aufs Meer oder den Fluss hinauf.</p></div>`;
 if(!stegsAll().length)h+='<p style="color:var(--acc)">Es gibt noch keinen Steg.</p>';else if(u<n)h+='<p style="color:var(--acc)">Am Steg fehlen Liegeplätze. Verlängere den Steg oder baue einen weiteren.</p>';
 h+='<div class="row">';if(n<cap)h+=`<button class="btn" data-rboat${smallBuilder()?'':' disabled'}>Leihboot kaufen · ${rboatPrice()}</button>`;if(n)h+=`<button class="btn light" data-rboatsell>Ein Boot verkaufen · +${Math.round(rboatPrice()*.3)}</button>`;h+='</div>';if(!smallBuilder())h+='<p>Boote baut der Bootsbauer.</p>';return h}
{const o=meetInfo;meetInfo=function(b){return(b.type==='bootsverleih'?rentHtmlB(b):'')+o(b)}}
{const o=meetBonus;meetBonus=function(){let s=0;for(const b of S.b){const d=DB(b);if(d.kind!=='meet'||d.ground||!built(b))continue;s+=.05*meetW(b)}return Math.min(.3,s)}}
// Klicks
function boatClick(G){let x;const b=byId(roomB);
 if(G('[data-shed]')){if(b&&b.type==='fischerei')shedStart(b);return true}
 if(G('[data-bigboat]')){if(!b||!bigOK()||(b.big||0)>=1)return true;if(!pay(bigPrice()))return true;bbIncome(bigPrice());b.big=(b.big||0)+1;BPLAN.key='';toast('Der Kutter ist fertig und liegt am Steg.');news(`Der Bootsbauer hat einen Kutter für die ${DB(b).n} gebaut.`);save();rerender();return true}
 if(G('[data-shedsell]')){if(!b)return true;const sh=shedsOf(b);if(!sh.length)return true;const y=sh[sh.length-1];b.yard.splice(b.yard.indexOf(y),1);S.pts+=Math.round(shedPrice()*.3);BPLAN.key='';toast('Verschlag und Boot verkauft.');updHud();save();rerender();return true}
 if(G('[data-stegx]')){if(!b||b.type!=='steg'||(b.lev||0)>=STEGMAX)return true;if(!pay(stegXPrice(b)))return true;b.lev=(b.lev||0)+1;BPLAN.key='';toast('Der Steg ist länger: zwei Liegeplätze mehr.');save();rerender();return true}
 if(G('[data-rboat]')){if(!b||b.type!=='bootsverleih'||(b.rb||0)>=4)return true;if(!pay(rboatPrice()))return true;bbIncome(rboatPrice());b.rb=(b.rb||0)+1;BPLAN.key='';toast('Neues Leihboot am Steg.');save();rerender();return true}
 if(G('[data-rboatsell]')){if(!b||!(b.rb>0))return true;b.rb--;S.pts+=Math.round(rboatPrice()*.3);BPLAN.key='';toast('Leihboot verkauft.');updHud();save();rerender();return true}
 return false}
for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);boatClick(G)});
{const o=bldPanel;bldPanel=function(){o();const b=byId(roomB);if(b&&b.type==='steg'&&panel==='bld'){const el=document.createElement('div');el.innerHTML=stegHtml(b);$('pB').insertBefore(el,$('pB').children[1]||null)}}}

// ---------- Vor jedem Kauf und Verkauf kurz nachfragen ----------
const CF_BUY='[data-anim],[data-pet],[data-wup],[data-clup],[data-dec],[data-train],[data-split="1"],[data-wlbump],[data-offer="1"],[data-ordpay],[data-exp],[data-reopen],[data-bigboat],[data-stegx],[data-rboat],#rbuyOK,[data-hdbuy]';
const CF_SELL='[data-arem],[data-irem],[data-petrem],[data-yrem],[data-shedsell],[data-rboatsell],[data-hsrem]';
let CFOK=false,CFT=null;
function cfAsk(txt,fn){let o=$('cfm');if(!o){o=document.createElement('div');o.id='cfm';o.innerHTML='<div class="pan" style="max-width:min(380px,90vw);padding:14px 16px"><p id="cfT" style="margin:0 0 12px"></p><div class="row" style="margin:0;justify-content:flex-end"><button class="btn light" id="cfN">Abbrechen</button><button class="btn" id="cfY">Ja</button></div></div>';
  o.style.cssText='position:fixed;inset:0;z-index:2500;display:flex;align-items:center;justify-content:center;background:rgba(20,16,32,.45)';document.body.appendChild(o);
  $('cfN').onclick=()=>{o.hidden=true;o.style.display='none';CFT=null};$('cfY').onclick=()=>{o.hidden=true;o.style.display='none';const f=CFT;CFT=null;if(f)f()}}
 $('cfT').innerHTML=txt;CFT=fn;o.hidden=false;o.style.display='flex'}
function cfLabel(el,sell){const row=el.closest('.opt,.slot,.kasse,.it,div');let nm='';if(el.id==='rbuyOK'){nm=$('mT')&&$('rbuy')?($('rbuy').querySelector('b')||{}).textContent||'':''}
 const b=row&&row.querySelector&&row.querySelector('b');nm=nm||(b?b.textContent:'');const bt=el.textContent.trim();return`${sell?'Wirklich verkaufen':'Wirklich kaufen'}?<br><b>${esc(nm||bt)}</b>${nm&&bt?` · ${esc(bt)}`:''}`}
addEventListener('click',e=>{if(CFOK)return;const t=e.target;if(!t.closest||t.closest('#cfm'))return;const el=t.closest(CF_BUY+','+CF_SELL);if(!el||el.disabled)return;
 if(el.id==='rbuyOK'&&typeof RREM!=='undefined'&&RREM){}
 const sell=el.matches(CF_SELL)||el.id==='rbuyOK'&&typeof RREM!=='undefined'&&!!RREM;e.stopImmediatePropagation();e.preventDefault();
 const attrs=[...el.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}${a.value?`="${CSS.escape(a.value)}"`:''}]`).join(''),sel=el.id?'#'+el.id:attrs;
 cfAsk(cfLabel(el,sell),()=>{const e2=(sel&&document.querySelector(sel))||el;CFOK=true;try{e2.click()}finally{CFOK=false}})},true);

// Offene Ansichten einmal pro Spieltag auffrischen (Wartezeiten, Kassen, Verfall)
let LDAY=-1;setInterval(()=>{const d=Math.floor(gNow()/24);if(d===LDAY)return;const first=LDAY<0;LDAY=d;if(first||window.TUT)return;
 try{if(!$('room').hidden&&roomB&&typeof RD0!=='undefined'&&!RD0&&!RPREV&&!UPREV&&!RREM)renderRoomSide();if(panel&&panel!=='bauen'&&!mode)renderPanel()}catch(e){}},4000);
