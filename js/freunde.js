// ===================== 6.75: Freunde und Namenssuche in der Rangliste (Server: fw_find, fw_f_state, fw_f_add, fw_f_del, SQL in SUPABASE.md) =====================
// Stand {id,at,list:[{id,name,pop,villages,vnames,has_save,updated_at,st:'ok'|'in'|'out'}]} liegt zusätzlich in localStorage fw_fr, damit die Freunde auch ohne Netz zu sehen sind
let LBTAB='alle',FRNA=false,FRNEXT=0,FRBUSY=false,LBQ='',LBQN=0,LBQT=0;
const frOn=()=>{const c=lbCfg();return!!(c&&c.joined&&c.id&&lbOn())};
function frGet(){const c=lbCfg();try{const f=JSON.parse(localStorage.getItem('fw_fr')||'null');if(f&&c&&c.joined&&f.id===c.id&&Array.isArray(f.list))return f}catch(e){}return{list:[]}}
const frOf=id=>frGet().list.find(f=>f.id===id);
function frPut(st){const c=lbCfg();if(!c||!st)return;try{localStorage.setItem('fw_fr',JSON.stringify({id:c.id,at:Date.now(),list:st.list||[]}))}catch(e){}frBadge()}
const frMissing=e=>/HTTP 404/.test(String(e&&e.message));
const frErr=e=>frMissing(e)?TLx('Freunde und Suche sind auf dem Server noch nicht eingerichtet.','Friends and search are not set up on the server yet.'):TLx('Gerade keine Verbindung. Später noch einmal versuchen.','No connection right now. Try again later.');
// Freunde vom Server holen. Neue Anfragen und angenommene Anfragen melden sich einmal kurz.
async function frSync(){if(!frOn()||FRBUSY)return null;FRBUSY=true;const c=lbCfg(),old=frGet();try{const st=await lbRpc('fw_f_state',{p_id:c.id,p_secret:c.secret});FRNA=false;if(!st)return null;
  const c2=lbCfg();if(!c2||!c2.joined||c2.id!==c.id)return null;frPut(st);
  if(old.at){const was=id=>old.list.find(f=>f.id===id);for(const f of st.list){const o=was(f.id);if(f.st==='in'&&!o)toast(TLx(`${f.name} möchte mit dir befreundet sein.`,`${f.name} wants to be your friend.`));else if(f.st==='ok'&&o&&o.st==='out')toast(TLx(`${f.name} hat deine Anfrage angenommen.`,`${f.name} accepted your request.`))}}
  return st}catch(e){if(frMissing(e))FRNA=true;throw e}finally{FRBUSY=false;FRNEXT=Date.now()+(FRNA?6*3600e3:5*60e3)}}
setInterval(()=>{try{if(window.NOSAVE||window.VISIT||window.TUT||document.hidden||navigator.onLine===false||Date.now()<FRNEXT||!frOn())return;frSync().catch(()=>{})}catch(e){}},20e3);
// Rote Zahl am Knopf „Online“: offene Anfragen an dich
function frBadge(){const b=document.querySelector('.rb[data-p="rang"]');if(!b)return;const n=window.TUT?0:frGet().list.filter(f=>f.st==='in').length;let d=b.querySelector('.frb');if(!n){if(d)d.remove();return}if(!d){d=document.createElement('i');d.className='frb';b.appendChild(d)}d.textContent=n}
// Der Server vergibt jeden Namen nur einmal. Heißt der Eintrag dort anders, gilt der Name vom Server und das Spiel sagt es einmal.
function lbAdopt(st,sent){const c=lbCfg();if(!c||!st||!st.me||c.name!==sent||st.me===sent)return;const same=s=>s.toLowerCase().replace(/\s+/g,'');if(same(st.me)!==same(sent))c.nmInfo=[sent,st.me];c.name=st.me;if(c.last&&c.last.startsWith(sent+'|'))c.last=st.me+c.last.slice(sent.length);lbSet(c)}
setInterval(()=>{try{const c=lbCfg();if(!c||!c.nmInfo||!c.joined||window.NOSAVE||window.VISIT||window.TUT||!$('modal').hidden||!$('room').hidden||mode)return;const[a,b]=c.nmInfo;delete c.nmInfo;lbSet(c);
 modal(`<div data-notr><h1>${TLx('Dein Name in der Rangliste','Your leaderboard name')}</h1><p>${TLx(`Jeden Namen gibt es jetzt nur noch einmal. <b>${esc(a)}</b> ist nicht frei, du heißt dort <b>${esc(b)}</b>. Dein Platz und deine Dörfer bleiben, wie sie sind.`,`Every name now exists only once. <b>${esc(a)}</b> is not available, so you are listed as <b>${esc(b)}</b>. Your rank and your villages stay as they are.`)}</p><div class="row"><button class="btn" data-close>${TLx('In Ordnung','All right')}</button><button class="btn light" data-lbedit>${TLx('Anderen Namen wählen','Choose another name')}</button></div></div>`)}catch(e){}},3000);
// Name vor dem Beitreten oder Umbenennen prüfen. null = in Ordnung (auch ohne Netz, dann entscheidet der Server beim Hochladen)
async function lbNameFree(n){if(!lbOn()||navigator.onLine===false)return null;const c=lbCfg()||{};try{const r=await lbRpc('fw_name_check',{p_id:c.id||null,p_name:n});if(r==='nein')return TLx('Bitte einen anderen Namen wählen.','Please choose another name.');
 if(String(r).startsWith('frei:'))return TLx(`„${n}“ ist schon vergeben. Frei ist zum Beispiel „${r.slice(5)}“.`,`“${n}” is already taken. “${r.slice(5)}” is free, for example.`)}catch(e){}return null}
// ---------- Anzeige ----------
function frBtn(id,name){const c=lbCfg()||{};if(!c.joined||FRNA||window.VISIT||id===c.id)return'';const f=frOf(id),D=`data-frn="${esc(name)}"`;
 if(!f)return`<button class="btn light mini" data-fradd="${id}" ${D}>${TLx('+ Freund','+ Friend')}</button>`;
 if(f.st==='in')return`<button class="btn mini" data-fradd="${id}" ${D}>${TLx('Annehmen','Accept')}</button>`;
 return`<span class="frt">${f.st==='ok'?TLx('Freund','Friend'):TLx('Angefragt','Requested')}</span>`}
function lbRowHtml(r,rank,frTab){const q=lbSplit(r),me=(lbCfg()||{}).id,f=frOf(r.id),EN=LANG==='en',D=`data-frn="${esc(r.name)}"`;let B='';
 if(frTab&&!window.VISIT){if(r.st==='in')B=`<button class="btn mini" data-fradd="${r.id}" ${D}>${TLx('Annehmen','Accept')}</button><button class="btn light mini" data-frdel="${r.id}" ${D}>${TLx('Ablehnen','Decline')}</button>`;
  else if(r.st==='out')B=`<button class="btn light mini" data-frdel="${r.id}" ${D}>${TLx('Zurückziehen','Withdraw')}</button>`}else if(!frTab)B=frBtn(r.id,r.name);
 const vis=r.has_save&&r.id!==me&&!(frTab&&r.st!=='ok')?`<button class="btn light mini" data-lbvisit="${r.id}" data-lbn="${esc(r.name)}">${TLx('Besuchen','Visit')}</button>`:'';
 if(frTab&&r.st==='ok'&&!window.VISIT)B=`<button class="btn light mini" data-frdel="${r.id}" data-frok="1" ${D}>${TLx('Entfernen','Remove')}</button>`;
 return`<div class="opt lbo${r.id===me?' me':f&&f.st==='ok'&&!frTab?' fr':''}" data-notr><div><b>${rank?rank+'. ':''}${esc(r.name)} · ${r.pop} ${TLx('Einwohner','inhabitants')}${q.coast?` <span class="lbon">(${q.on} online)</span>`:''}</b><span>${r.villages} ${r.villages===1?TLx('Dorf','village'):TLx('Dörfer','villages')}${q.home?': '+esc(q.home):''}${q.coast?` · ${TLx('Küstendorf','Coastal village')}: ${esc(q.coast)}`:''}</span><span style="font-size:12px;opacity:.7">${EN?'Last online':'Zuletzt online'}: ${lbDay(r.updated_at)}</span></div><div class="lbb">${vis}${B}</div></div>`}
const lbRank=id=>{const L=(lbCache()||{}).list||[],i=L.findIndex(r=>r.id===id);return i<0?0:i+1};
lbListHtml=L=>L.map((r,i)=>lbRowHtml(r,i+1)).join('');
function frHtml(){const c=lbCfg()||{};if(!c.joined)return`<p>${TLx('Freunde kannst du hinzufügen, sobald du bei der Rangliste mitmachst.','You can add friends once you join the leaderboard.')}</p>${window.VISIT?'':`<button class="btn" data-lbjoin>${TLx('Mitmachen','Join')}</button>`}`;
 if(FRNA)return`<p>${frErr({message:'HTTP 404'})}</p>`;const L=frGet().list,S1=k=>L.filter(f=>f.st===k),row=f=>lbRowHtml(f,f.st==='ok'?lbRank(f.id):0,true);let h='';
 const i=S1('in'),o=S1('out'),k=S1('ok');if(i.length)h+=`<h3>${TLx('Anfragen an dich','Requests for you')}</h3>`+i.map(row).join('');
 h+=k.length?(i.length||o.length?`<h3>${TLx('Deine Freunde','Your friends')}</h3>`:'')+k.map(row).join(''):`<p>${TLx('Noch keine Freunde. Such oben nach einem Namen oder tippe in der Rangliste auf „+ Freund“.','No friends yet. Search for a name above or tap “+ Friend” in the leaderboard.')}</p>`;
 if(o.length)h+=`<h3>${TLx('Deine Anfragen','Your requests')}</h3>`+o.map(row).join('');return h}
// Freunde-Reiter, Suchfeld und Liste sind getrennte Bereiche, damit beim Nachladen das Suchfeld stehen bleibt
function lbTabsHtml(){const n=frGet().list.filter(f=>f.st==='in').length,k=frGet().list.filter(f=>f.st==='ok').length;return`<button data-lbtab="alle" class="${LBTAB==='alle'?'on':''}">${TLx('Rangliste','Leaderboard')}</button><button data-lbtab="fr" class="${LBTAB==='fr'?'on':''}">${TLx('Freunde','Friends')}${k?' · '+k:''}${n?` <i class="frb in">${n}</i>`:''}</button>${mpMapOk()?`<button data-lbtab="karte" class="${LBTAB==='karte'?'on':''}">${TLx('Karte','Map')}</button>`:''}`}
function lbDraw(){if(!$('lbTabs'))return;$('lbTabs').innerHTML=lbTabsHtml();if(!$('lbAll'))return;const q=LBQ.length>1,fr=LBTAB==='fr';$('lbAll').hidden=q||fr;$('lbF').hidden=q||!fr;$('lbS').hidden=!q;if(!q&&fr)$('lbF').innerHTML=frHtml();const bc=lbCache();if(!fr&&bc)$('lbL').innerHTML=lbListHtml(bc.list);if(q&&LBSR)$('lbS').innerHTML=lbSrHtml()}
let LBSR=null;
const lbSrHtml=()=>LBSR.length?LBSR.map(r=>lbRowHtml(r,lbRank(r.id))).join(''):`<p>${TLx('Niemand mit diesem Namen gefunden.','Nobody found with that name.')}</p>`;
function lbSearch(v){LBQ=(v||'').trim();clearTimeout(LBQT);const n=++LBQN;LBSR=null;lbDraw();if(LBQ.length<2)return;$('lbS').innerHTML=`<p>${TLx('Sucht…','Searching…')}</p>`;
 LBQT=setTimeout(async()=>{let h;try{const r=await lbRpc('fw_find',{p_q:LBQ});if(n!==LBQN)return;LBSR=Array.isArray(r)?r:[];h=lbSrHtml()}catch(e){if(n!==LBQN)return;h=`<p>${frErr(e)}</p>`}const el=$('lbS');if(el)el.innerHTML=h},350)}
$('mC').addEventListener('input',e=>{if(e.target.id==='lbQ')lbSearch(e.target.value)});
$('mC').addEventListener('keydown',e=>{if(e.target.id==='lbQ'&&e.key==='Enter')e.target.blur()});
async function frDo(fn,id){const c=lbCfg();if(!c||!c.joined)return null;const r=await lbRpc(fn,{p_id:c.id,p_secret:c.secret,p_target:id});FRBUSY=false;try{await frSync()}catch(e){}lbDraw();return r}
$('mC').addEventListener('click',e=>{const G=s=>e.target.closest(s);let x;
 if(x=G('[data-lbtab]')){const nt=x.dataset.lbtab;if(nt==='karte'){if(LBTAB!=='karte'||!$('talCv'))talModal();return}if(!$('lbAll')){lbBoard(nt);return}LBTAB=nt;LBQ='';LBQN++;const i=$('lbQ');if(i)i.value='';lbDraw();if(LBTAB==='fr'&&frOn())frSync().then(lbDraw).catch(()=>lbDraw());return}
 if(window.VISIT)return;
 if(x=G('[data-fradd]')){const nm=x.dataset.frn;x.disabled=true;frDo('fw_f_add',x.dataset.fradd).then(r=>{toast(r==='freunde'?TLx(`${nm} und du seid jetzt Freunde.`,`You and ${nm} are now friends.`):r==='ok'?TLx(`Anfrage an ${nm} ist verschickt.`,`Request sent to ${nm}.`):r==='zuviele'?TLx('Mehr geht nicht: höchstens 100 Freunde und 20 offene Anfragen.','That is the limit: at most 100 friends and 20 open requests.'):r==='weg'?TLx(`${nm} ist nicht mehr in der Rangliste.`,`${nm} is no longer in the leaderboard.`):TLx('Das geht erst, wenn dein Dorf hochgeladen ist. Gleich noch einmal versuchen.','This works once your village is uploaded. Try again in a moment.'));if(r==='nein'){LBNEXT=0;lbSync(true)}}).catch(er=>{x.disabled=false;toast(frErr(er))});return}
 if(x=G('[data-frdel]')){const id=x.dataset.frdel,nm=x.dataset.frn,go=()=>frDo('fw_f_del',id).catch(er=>toast(frErr(er)));if(x.dataset.frok)cfAsk(TLx(`<b>${esc(nm)}</b> aus deinen Freunden entfernen?`,`Remove <b>${esc(nm)}</b> from your friends?`),go);else go();return}});
setTimeout(frBadge,500);
