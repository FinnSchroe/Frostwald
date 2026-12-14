function habPlan(){const F=fokS(),EN=fokEN();for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid||p.sick)continue;const H=habOf(p),L=HABS.map(h=>h[0]).filter(k=>H[k]&&habOK(p,k));if(!L.length||F.out.some(O=>O.pids.includes(p.id))||rnd()>.65)continue;
  const k=L[(rnd()*L.length)|0];let pids=[p.id],loc=null,mode='free',act={t:'habit',k,pid:p.id};
  if(k==='kind'){const ks=fokHH(p).filter(q=>q.kid&&ageOf(q)>=2&&q.fam===p.fam&&!q.sick);if(!ks.length)continue;pids=[p.id,...ks.map(q=>q.id)];loc=fokYard(p)||(fokShop('spielplatz',p)?{b:fokShop('spielplatz',p).id}:null);mode='kid'}
  else if(k==='spazier')loc=rnd()<.5&&fokForest(p)||fokWalk(p);
  else if(k==='freunde'){const fr=p.friends.map(fokP).filter(q=>q&&!q.sick&&q.home);if(!fr.length)continue;fr.sort((a,b)=>fsOf(p,b)-fsOf(p,a));const q=fr[Math.min(fr.length-1,(rnd()*Math.min(3,fr.length))|0)],hb=byId(q.home);if(!hb)continue;loc={home:hb.id,host:[q.id]};act.rid=q.id;mode=true}
  else if(k==='partner'){const q=fokP(p.partner);if(!q||q.sick)continue;pids=[p.id,q.id];loc=rnd()<.5&&fokLake(p)||fokWalk(p);act.rid=q.id}
  if(!loc)continue;fokOuting(pids,loc,act,mode)}}
{const o=fokRun;fokRun=function(a){if(a.t!=='habit')return o(a);const p=fokP(a.pid);if(!p)return;const r=a.rid&&fokP(a.rid);p.sat=clamp(p.sat+3,0,100);if(r){r.sat=clamp(r.sat+3,0,100);if(a.k==='freunde')fokBump(p,r,6)}
 if(a.k==='kind')for(const q of fokHH(p))if(q.kid)q.sat=clamp(q.sat+3,0,100);
 const F=fokS(),EN=fokEN(),T={kind:EN?'played with the children':'hat mit den Kindern gespielt',spazier:EN?'went for a walk':'war spazieren',freunde:EN?`visited ${r?r.first:'friends'}`:`hat ${r?r.first:'Freunde'} besucht`,partner:EN?`spent time with ${r?r.first:'the partner'}`:`hat Zeit mit ${r?r.first:'dem Partner'} verbracht`}[a.k];
 F.log.unshift({g:fokGh(),s:`${p.first} ${T}.`,pid:p.id,o:r?[r.id]:[],q:1});if(F.log.length>60)F.log.length=60}}
{const o=fokDaily;fokDaily=function(){o();try{if(S.fok)habPlan()}catch(e){console.error(e)}}}
{const o=fokPersonHtml;fokPersonHtml=function(p){const h=o(p);if(!isFok(p))return h;const i=h.indexOf(`<h3>${fokEN()?'Friends':'Freunde'}</h3>`);const hb=habHtml(p);return i>=0?h.slice(0,i)+hb+h.slice(i):h+hb}}
// ===== 5.97 (Finn): Direkt etwas unternehmen, ohne Frage =====
// Mit wem (allein, Partner, Kind, Freund) und was. Haben alle gerade frei, geht es sofort los: Die Person holt ihre Begleitung ab und sie gehen zusammen hin.
// Sonst beim nächsten Zeitpunkt, an dem alle frei sind (heute oder morgen). Jede Unternehmung bringt etwas Zufriedenheit, mit Freunden auch Freundschaft. Höchstens 3 am Tag je Person.
habPlan=function(){};habHtml=function(){return''};
const FACT=[['spazier','Spaziergang','A walk','apf'],['wald','Waldspaziergang','A walk in the woods','apfk'],['see','An den See','To the lake','apfk'],['karten','Karten spielen (zu Hause)','Play cards (at home)','pf'],['abend','Gemütlicher Abend zu Hause','A cosy evening at home','p'],
 ['besuch','Besuchen','Visit','f'],['gasthaus','Ins Gasthaus','To the inn','pf'],['biergarten','In den Biergarten','To the beer garden','pf'],['tanz','Tanzen gehen','Go dancing','pf'],
 ['draussen','Draußen spielen','Play outside','k'],['drinnen','Drinnen spielen','Play indoors','k'],['spielplatz','Auf den Spielplatz','To the playground','k']];
const FWHO={};
function factLoc(k,p,q){const ho=byId(p.home);switch(k){case'spazier':return fokWalk(p);case'wald':return fokForest(p);case'see':return fokLake(p);case'draussen':return fokYard(p);
 case'karten':case'abend':case'drinnen':return ho?{home:ho.id,host:[p.id]}:null;case'besuch':{const hb=q&&byId(q.home);return hb?{home:hb.id,host:[q.id]}:null}
 case'gasthaus':{const b=fokShop('gasthaus',p)||fokShop('hafenschenke',p);return b?{b:b.id,hide:true}:null}case'biergarten':{if(SEA===0||SEA===3)return null;const b=fokShop('biergarten',p);return b?{b:b.id}:null}
 case'tanz':{const b=fokShop('tanzsaal',p);return b?{b:b.id,hide:true}:null}case'spielplatz':{const b=fokShop('spielplatz',p);return b?{b:b.id}:null}}return null}
function fokWhoList(p){const EN=fokEN(),L=[['a',EN?'Alone':'Allein']];const pt=p.partner&&fokP(p.partner);if(pt)L.push(['p'+pt.id,(EN?'Partner: ':'Partner: ')+pt.first]);
 for(const k of fokHH(p).filter(q=>q.kid&&ageOf(q)>=2&&q.fam===p.fam))L.push(['k'+k.id,(EN?'Child: ':'Kind: ')+k.first+' ('+ageOf(k)+')']);
 for(const q of p.friends.map(fokP).filter(Boolean).sort((a,b)=>fsOf(p,b)-fsOf(p,a)))L.push(['f'+q.id,(EN?'Friend: ':'Freund: ')+q.first+' · '+fsName(fsOf(p,q),q)]);return L}
const factN=p=>{const F=fokS(),D=fokDay();F.actN=F.actN||{};return F.actN[p.id+':'+D]||0};
function actHtml(p){if(window.VISIT||p.kid)return'';const EN=fokEN(),W=fokWhoList(p);let w=FWHO[p.id];if(!W.some(x=>x[0]===w))w=FWHO[p.id]=W.length>1?W[1][0]:'a';const t=w[0],q=t==='a'?null:fokP(+w.slice(1));
 const busy=fokS().out.find(O=>O.pids.includes(p.id)),n=factN(p),A=FACT.filter(a=>a[3].includes(t==='a'?'a':t)&&factLoc(a[0],p,q));
 let h=`<p class="lt" style="margin:8px 0 2px">${EN?'Do something now':'Jetzt etwas unternehmen'}${n>=3?(EN?' (enough for today)':' (für heute genug)'):''}:</p><div class="row" style="flex-wrap:wrap;margin-top:2px;align-items:center"><button class="btn light" data-fokdd="w${p.id}" style="min-width:170px;display:flex;justify-content:space-between;align-items:center;gap:10px"><span>${esc((W.find(x=>x[0]===w)||W[0])[1])}</span><span>${FOKDD==='w'+p.id?'▴':'▾'}</span></button></div>`+
  (FOKDD==='w'+p.id?`<div class="dd"><div class="ddh">${EN?'With whom?':'Mit wem?'}</div>${W.map(([v,l])=>`<button data-fokwhov="${p.id}:${v}" class="${v===w?'on':''}"><b>${esc(l)}</b></button>`).join('')}</div>`:'');
 if(busy)return h+`<p class="lt">${EN?'Already has something planned:':'Hat schon etwas vor:'} ${esc(fokPlanHtml(p.id).replace(/<[^>]+>/g,'').replace(/^[^:]*:\s*/,''))}</p>`;
 return h+`<div class="row" style="flex-wrap:wrap;margin-top:4px">${A.map(a=>`<button class="btn light mini" data-fokact="${p.id}:${a[0]}"${n>=3?' disabled':''}>${EN?a[2]:a[1]}</button>`).join('')||`<span class="lt">${EN?'Nothing possible right now.':'Gerade nichts möglich.'}</span>`}</div>`}
function fokActDo(p,k){const F=fokS(),EN=fokEN(),w=FWHO[p.id]||'a',t=w[0],q=t==='a'?null:fokP(+w.slice(1));if(factN(p)>=3)return;const loc=factLoc(k,p,q);if(!loc){toast(EN?'That is not possible here.':'Das geht hier gerade nicht.');return}
 const pids=[p.id,...(q?[q.id]:[])],len=['abend','karten','gasthaus','tanz'].includes(k)?2:1.6,g=fokGh();
 // sofort, wenn alle frei sind, sonst der nächste gemeinsame freie Zeitpunkt in den nächsten 36 Stunden
 let st=null;for(let dt=0;dt<=36;dt+=.5){if(fokFreeNow(pids,g+dt,len)){st=g+dt;break}}
 if(st==null){toast(EN?`${q?q.first+' and '+p.first+' have':p.first+' has'} no free time together in the next day and a half.`:`${q?p.first+' und '+q.first+' haben':p.first+' hat'} in den nächsten anderthalb Tagen keine gemeinsame freie Zeit.`);return}
 const s0=st===g?(g%24)+.02:st%24,day=Math.floor(st/24),A=FACT.find(a=>a[0]===k);F.out.push({pids:fokCareAt(pids,day*24+s0),loc,act:{t:'act',k,pid:p.id,rid:q?q.id:null,with:q&&t==='f'?q.id:null},day,s:s0,e:Math.min(23,s0+len)});
 F.actN=F.actN||{};F.actN[p.id+':'+fokDay()]=factN(p)+1;
 const when=st===g?(EN?'right now':'jetzt gleich'):fokWhen();toast(EN?`${p.first}${q?' and '+q.first:''}: ${A[2].toLowerCase()} (${when}).`:`${p.first}${q?' und '+q.first:''}: ${A[1]} (${when}).`);save();rerender()}
document.addEventListener('click',e=>{const t=e.target.closest('[data-fokact]');if(!t||window.VISIT)return;e.stopPropagation();const[id,k]=t.dataset.fokact.split(':'),p=fokP(+id);if(p)fokActDo(p,k)},true);
{const o=fokRun;fokRun=function(a){if(a.t!=='act')return o(a);const p=fokP(a.pid);if(!p)return;const q=a.rid&&fokP(a.rid),A=FACT.find(x=>x[0]===a.k),EN=fokEN(),v=['gasthaus','tanz','biergarten'].includes(a.k)?5:4;
 p.sat=clamp(p.sat+v,0,100);if(q){q.sat=clamp(q.sat+v+(q.kid?1:0),0,100);if(p.friends.includes(q.id))fokBump(p,q,8)}
 const F=fokS();F.log.unshift({g:fokGh(),s:`${A?(EN?A[2]:A[1]):''}: ${p.first}${q?(EN?' and ':' und ')+q.first:''} (+${v}).`,pid:p.id,o:q?[q.id]:[],q:1});if(F.log.length>60)F.log.length=60}}
// Im Fokus-Kasten und im Reiter auf der Karte anzeigen
{const o=fokPersonHtml;fokPersonHtml=function(p){const h=o(p);if(!isFok(p))return h;const i=h.indexOf(`<h3>${fokEN()?'Friends':'Freunde'}</h3>`),ah=actHtml(p);return i>=0?h.slice(0,i)+ah+h.slice(i):h+ah}}
// ===== 5.99 (Finn): Erst treffen, dann zusammen los =====
// Geht es zu mehreren aus dem Haus (Spaziergang, Wald, See, Spielplatz, Gasthaus …), holt die Person ihre Begleitung zuerst dort ab, wo diese gerade ist,
// etwa an der Haustür oder vor dem Haus des Freundes. Erst wenn alle beisammen sind, gehen sie gemeinsam los. Kommt nach gut einer Stunde niemand, geht es trotzdem los.
function fokMeetLoc(O){const lead=O.act&&O.act.pid&&O.pids.includes(O.act.pid)?O.act.pid:O.pids[0],tid=O.act&&O.act.rid&&O.pids.includes(O.act.rid)?O.act.rid:O.pids.find(id=>id!==lead);
 const a=tid!=null&&A.get(tid);if(!a||!a.goal||!a.goal.tile)return null;const t=a.goal.tile,c=[t[0]+.5,t[1]+.5];let pt=c;
 if(!a.hide&&!a.path.length&&Math.hypot(a.x-c[0],a.y-c[1])<4){const X=Math.floor(a.x),Y=Math.floor(a.y);if(inMap(X,Y)&&!(typeof yardAt==='function'&&yardAt(ix(X,Y)))&&!OCC[ix(X,Y)])pt=[a.x,a.y]}
 return{tile:[t[0],t[1]],pt,lead,tid}}
const fokMeetOK=(O,M)=>O.pids.every(id=>{const q=fokP(id);if(!q||q.sick)return true;const a=A.get(id);return a&&!a.hide&&!a.path.length&&Math.hypot(a.x-M.pt[0],a.y-M.pt[1])<1.7});
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(!S.fok||!S.fok.out.length||!r||typeof r.key!=='string'||!/^f[ow]\d/.test(r.key))return r;const day=Math.floor(g/24),h=g%24;
 const O=S.fok.out.find(O=>O.day===day&&h>=O.s&&h<O.e&&O.pids.includes(p.id));if(!O||O.met||O.pids.length<2||!O.loc||!(O.loc.b||O.loc.tile))return r;
 if(h>=O.s+1.2){O.met=1;return r}if(Math.abs(g-fokGh())>.05||!A.size)return r;
 if(!O.mt){O.mt=fokMeetLoc(O);if(!O.mt){O.met=1;return r}}const M=O.mt;
 if(fokMeetOK(O,M)){O.met=1;O.e=Math.min(21.4,O.e+Math.max(0,h-O.s));return r}
 const k=O.pids.indexOf(p.id),wait=p.id===M.tid;let off=wait?[0,0]:[Math.cos(k*2.1)*.5,Math.sin(k*2.1)*.35];{const X=Math.floor(M.pt[0]+off[0]),Y=Math.floor(M.pt[1]+off[1]),i=inMap(X,Y)?ix(X,Y):-1;if(i<0||OCC[i]&&!PLZ[i]||TREE[i]||TT[i]&&!BRIDGE[i]||ELEV[i]||typeof yardAt==='function'&&yardAt(i))off=[0,0]}
 return{key:'fm'+Math.round(O.s*100)+'_'+M.tile[0]+'_'+M.tile[1],tile:M.tile,anim:'chat',roam:[[M.pt[0]+off[0],M.pt[1]+off[1]]],exact:1,meet:1}}catch(e){}return r}}
// Unterwegs beieinander bleiben (Finn): Die Begleitung geht neben der Person her, nicht auf demselben Fleck. Fällt jemand zurück, wartet die Person kurz.
function fokGroups(g){const day=Math.floor(g/24),h=g%24,G=[];if(!S.fok||!S.fok.out.length)return G;for(const O of S.fok.out){if(O.day!==day||h<O.s||h>=O.e||O.pids.length<2||!O.loc||!(O.loc.b||O.loc.tile))continue;if(!O.met&&h<O.s+1.2)continue;
  const lead=O.act&&O.act.pid&&O.pids.includes(O.act.pid)?O.act.pid:O.pids[0];G.push([lead,O.pids.filter(id=>id!==lead)])}return G}
const fokTileOK=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y);if(!inMap(X,Y))return false;const i=ix(X,Y);return!(OCC[i]&&!PLZ[i])&&!TREE[i]&&!(TT[i]&&!BRIDGE[i])&&!ELEV[i]&&!(typeof yardAt==='function'&&yardAt(i))};
const FOKGO=new Set();
{const o=updAgents;updAgents=function(dt,g){const G=fokGroups(g),keep=[];{const ids=new Set(G.flatMap(x=>x[1]));for(const a of[...FOKGO])if(![...ids].some(id=>A.get(id)===a)){if(a.o0!=null){a.o=a.o0;a.o0=null}FOKGO.delete(a)}}for(const[l]of G){const L=A.get(l);if(L)keep.push([L,L.x,L.y])}o(dt,g);
 try{for(const[l,fs]of G){const L=A.get(l);if(!L||L.hide)continue;const pv=keep.find(k=>k[0]===L);let far=false;
   const mx=pv?L.x-pv[1]:0,my=pv?L.y-pv[2]:0,mv=Math.hypot(mx,my);if(mv>1e-4){L.fdx=mx/mv;L.fdy=my/mv}const dx=L.fdx||1,dy=L.fdy||0;
   fs.forEach((id,k)=>{const a=A.get(id);if(!a||a.hide||a.key!==L.key)return;const d=Math.hypot(a.x-L.x,a.y-L.y);if(d>1.5)far=true;
    // Auf dem Weg: eine eigene Spur neben der Person statt genau dahinter
    if(a.o0==null)a.o0=a.o;a.o=clamp((L.o||0)+(k%2?-.6:.6)*(1+Math.floor(k/2)*.5),-.9,.9);FOKGO.add(a);if(a.path.length)return;
    // seitlich neben der Person, ein Stück dahinter; abwechselnd links und rechts
    const sd=k%2?-1:1,r=.42+.18*Math.floor(k/2);let tx=L.x-dy*sd*r-dx*.15,ty=L.y+dx*sd*r-dy*.15;if(!fokTileOK(tx,ty)){tx=L.x-dx*.45;ty=L.y-dy*.45;if(!fokTileOK(tx,ty)){tx=L.x;ty=L.y}}
    const dd=Math.hypot(tx-a.x,ty-a.y);a.rt=Math.max(a.rt||0,.4);
    if(d>2.6){if(!a.rp||!a.fpT||performance.now()-a.fpT>700){a.fpT=performance.now();const pp=roamPath([Math.floor(a.x),Math.floor(a.y)],[Math.floor(L.x),Math.floor(L.y)]);if(pp)a.rp=[...pp.map(q=>[q[0]+.5,q[1]+.5]),[tx,ty]]}}
    else if(dd>.25)a.rp=[[tx,ty]];else if(a.rp&&a.rp.length===1)a.rp=null;
    if(!a.rp&&L.anim)a.anim=L.anim});
   // Fällt jemand zurück, bleibt die Person stehen, bis alle wieder da sind
   if(far&&pv&&!L.path.length){L.x=pv[1];L.y=pv[2];L.mv=false}}}catch(e){}}
// 6.00 (Finn): Kinder, die mit einem Erwachsenen aus dem Haushalt unterwegs sind, bleiben in seiner Nähe (etwas Abstand ist in Ordnung)
{const o=updAgents;updAgents=function(dt,g){o(dt,g);try{const now=performance.now();for(const p of S.p){if(!p.kid||ageOf(p)>=12)continue;const a=A.get(p.id);if(!a||a.hide||a.path.length||!a.key||/^(h|play|y|pl|hp|kg|s$|eg)/.test(String(a.key)))continue;
  let G=null,bd=1e9;for(const q of S.p){if(q.kid||q.home!==p.home)continue;const b=A.get(q.id);if(!b||b.hide||b.key!==a.key)continue;const d=Math.hypot(b.x-a.x,b.y-a.y);if(d<bd){bd=d;G=b}}if(!G)continue;
  const fin=a.rp&&a.rp.length?a.rp[a.rp.length-1]:[a.x,a.y];if(Math.hypot(fin[0]-G.x,fin[1]-G.y)<=1.6)continue;if(a.kpT&&now-a.kpT<600)continue;a.kpT=now;
  let tx=G.x+(hsh(p.id,Math.floor(now/4000))-.5)*1.4,ty=G.y+(hsh(p.id+7,Math.floor(now/4000))-.5)*1.4;if(!fokTileOK(tx,ty)){tx=G.x;ty=G.y}
  if(bd>2.4){const pp=roamPath([Math.floor(a.x),Math.floor(a.y)],[Math.floor(tx),Math.floor(ty)]);a.rp=pp?[...pp.map(q=>[q[0]+.5,q[1]+.5]),[tx,ty]]:[[tx,ty]]}else a.rp=[[tx,ty]];a.anim=null}}catch(e){}}}}
// ===== 6.01 (Finn): Leben im Kindergarten =====
// Die Kinder teilen sich auf (malen, Bauklötze, Ringelreihen, Puppen, Ball rollen), essen mittags am Tisch und schlafen danach auf Matten aus dem Schrank.
// Die Kindergärtnerin ist sichtbar unterwegs: kocht (in der Küche), deckt den Tisch, liest vor, räumt auf, legt die Matten aus und wacht über den Schlaf.
const KGW=[[1.15,4.2,'chat',8,['liest den Kindern vor','reads to the children']],[3.6,4.4,'chat',6,['schaut beim Bauen zu','watches the block building']],[.85,1.4,'serve',5,['räumt das Regal auf','tidies the shelf']],[5.9,4.3,'chat',6,['spielt Ringelreihen mit','joins the ring game']],[8.6,4.7,'chat',5,['hilft beim Puppenspiel','helps with the dolls']],[4.6,1.0,'serve',5,['räumt den Tisch auf','clears the table']]];
const KGMAT=[...Array(10)].map((_,k)=>[2.75+(k%5)*.95,4.8+Math.floor(k/5)*1.15]),KGMS=.016;
function kgPhase(hr,dow){if(dow>=5)return'play';if(hr>=12&&hr<12.75)return'meal';if(hr>=12.75&&hr<14.25)return'nap';if(hr>=11.8&&hr<12)return'set';if(hr>=10.6&&hr<11.8)return'cook';return'play'}
function kgMatN(hr){return hr<12.75||hr>=14.25?0:Math.min(10,Math.floor((hr-12.75)/KGMS)+1)}
function kgTeacher(hr,dow,T,gi){const ph=kgPhase(hr,dow),EN=LANG==='en',L=(d,e)=>EN?e:d,walk=T*9;
 if(ph==='cook')return gi?{x:4.0,y:1.05,an:'serve',txt:L('räumt den Tisch auf','clears the table')}:{kit:true,txt:L('kocht das Mittagessen','cooks lunch')};
 if(ph==='set'){const f=(T/7)%2,u=f<1?f:2-f;return{x:2+u*5,y:1.0,an:null,mv:true,ph:walk,txt:L('deckt den Tisch','sets the table')}}
 if(ph==='meal')return{x:1.15,y:2.55,an:'sit',txt:L('isst mit den Kindern','eats with the children')};
 if(ph==='nap'){const q=(hr-12.75)/KGMS;if(q<10){const m=KGMAT[Math.min(9,Math.floor(q))],f=q%1,src=[8.0,5.2],u=f<.5?f*2:2-f*2;return{x:src[0]+(m[0]-src[0])*u,y:src[1]+(m[1]-src[1])*u,an:null,mv:true,ph:walk,txt:L('legt die Matten aus','lays out the mats')}}
  if(hr>=14.1)return{x:7.9,y:4.9+Math.sin(T*.8)*.6,an:null,mv:true,ph:walk,txt:L('räumt die Matten weg','puts the mats away')};
  return{x:1.25,y:3.95,an:'sit',txt:L('wacht über den Mittagsschlaf','watches over the nap')}}
 {const w=roundWalk(KGW.map(k=>[k[0],k[1],k[3]]),KGOBS,T+gi*17,.9),k=KGW[w.i];if(!w.mv)return{x:w.x,y:w.y,an:k[2],txt:L(...k[4])};return{x:w.x,y:w.y,an:null,mv:true,ph:walk,txt:L('passt auf die Kinder auf','looks after the children')}}
 return{x:1.3,y:3.9,an:'chat',txt:L('passt auf die Kinder auf','looks after the children')}}
const KGACTS=[['draw',6],['blocks',4],['ring',6],['dolls',3],['roll',2]],KGTXT={draw:['malt im Kindergarten am Tisch','is drawing at the table at kindergarten'],blocks:['baut im Kindergarten mit Bauklötzen','builds with blocks at kindergarten'],ring:['spielt im Kindergarten Ringelreihen','plays ring-a-roses at kindergarten'],dolls:['spielt im Kindergarten mit Puppen','plays with dolls at kindergarten'],roll:['rollt im Kindergarten einen Ball hin und her','rolls a ball back and forth at kindergarten']};
function kgAssign(kids,hr){const blk=Math.floor(hr*1.5),cnt={},out=new Map(),cap=n=>KGACTS.find(x=>x[0]===n)[1];
 for(const p of[...kids].sort((a,b)=>a.id-b.id)){const ord=KGACTS.map((a,k)=>[a[0],hsh(p.id*13+blk,k+1)]).sort((x,y)=>x[1]-y[1]);for(const[n]of ord)if((cnt[n]||0)<cap(n)){cnt[n]=(cnt[n]||0)+1;out.set(p.id,n);break}}
 // Ringelreihen erst ab drei Kindern, Ball rollen genau zu zweit
 const fix=(n,min)=>{if(!cnt[n]||cnt[n]>=min)return;for(const[id,v]of[...out])if(v===n){const alt=['blocks','draw','dolls'].find(a=>(cnt[a]||0)<cap(a))||'draw';out.set(id,alt);cnt[alt]=(cnt[alt]||0)+1;cnt[n]--}};fix('ring',3);fix('roll',2);return out}
function kgKidsHere(b,G){return G?G.kids.filter(p=>{const a=A.get(p.id);return a&&a.hide&&!a.path.length&&a.key==='kg'+b.id}):[]}
function kgGroupOf(b,p){return careGroups(b).find(G=>G&&G.kids.includes(p))}
{const o=doingOf;doingOf=function(p){const r=o(p);try{const a=A.get(p.id);if(!a)return r;const k=String(a.key||''),g=gNow(),hr=g%24,dow=Math.floor(g/24)%7,EN=LANG==='en';
 if(k.startsWith('kg')){const b=byId(+k.slice(2));if(!b||b.type!=='kindergarten')return r;const ph=kgPhase(hr,dow),G=kgGroupOf(b,p),ks=kgKidsHere(b,G).sort((x,y)=>x.id-y.id);
  if(ph==='meal')return EN?'is having lunch at kindergarten':'isst im Kindergarten zu Mittag';
  if(ph==='nap'){const i=Math.max(0,ks.indexOf(p));return i<kgMatN(hr)?(EN?'is napping at kindergarten':'hält im Kindergarten Mittagsschlaf'):(EN?'waits for a mat at kindergarten':'wartet im Kindergarten auf eine Matte')}
  const m=kgAssign(ks,hr).get(p.id);return m?KGTXT[m][EN?1:0]:r}
 if(k[0]==='w'&&a.hide){const b=byId(+k.slice(1));if(b&&b.type==='kindergarten'){const gi=careGroups(b).findIndex(G=>G&&G.t===p);if(gi>=0)return kgTeacher(hr,dow,performance.now()/1000,gi).txt}}}catch(e){}return r}}
