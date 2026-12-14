let MPL={k:''};
function meetPlan(day,o){const k=day+':'+S.p.length+':'+S.b.length;if(MPL.k===k)return MPL;const want=new Map(),gg=day*24+18.2;
 for(const p of S.p){let r;try{r=o(p,gg)}catch(e){continue}if(r&&typeof r.key==='string'&&/^m\d/.test(r.key)){const id=+r.key.slice(1);if(!want.has(id))want.set(id,[]);want.get(id).push(p)}}
 const plans=new Map();for(const[id,ps]of want){const b=byId(id);if(!b)continue;plans.set(id,slotPlan(ps,Math.max(1,Math.round(meetCap(b))),17.5,23,1,1.75,day*3+7))}MPL={k,plans};return MPL}
// Winter: Eisbahn mit Wechsel am Nachmittag, dazu vereinzelt draußen auf dem Eis (je Stelle höchstens 6)
let SKD={k:''};
function skaters(day,we){const k=day+':'+we+':'+S.p.length+':'+S.b.length;if(SKD.k===k)return SKD;const rink=S.b.filter(b=>b.type==='eislauf'&&built(b)&&b.ent&&staffed(b)),A=iceAreas();
 const pool=S.p.filter(p=>!p.sick&&ageOf(p)>=5&&ageOf(p)<65),rk=new Map(),wild=new Map();const t0=we?13:16.6,t1=we?17:18.6;
 const wr=pool.filter(p=>rink.length&&hsh(p.id*3+1,day)<(we?.22:.1));rink.forEach((m,i)=>{const ps=wr.filter((p,j)=>j%rink.length===i),pl=slotPlan(ps,Math.round(meetCap(m)),t0,t1,.75,1.25,day*5+i);for(const[id,v]of pl)rk.set(id,Object.assign({m},v))});
 const used=new Map();for(const p of pool){if(rk.has(p.id)||!A.length||hsh(p.id*7+5,day)>=(we?.07:.03))continue;const ai=Math.floor(hsh(day,p.fam||1)*A.length);const n=used.get(ai)||0;if(n>=6)continue;used.set(ai,n+1);wild.set(p.id,A[ai])}
 SKD={k,rk,wild,t0,t1};return SKD}
// Feste: Wer auf dem Dorfplatz keinen Platz findet, feiert in der Nähe: im Sommer auf Wegen und in Gärten, sonst drinnen
let FOV={k:''};
function festOverflow(day){const pz=plazaB();const k=day+':'+S.p.length+':'+S.b.length+':'+(pz?(pz.ext||[]).length:0);if(FOV.k===k)return FOV;const cap=plazaCap(),ps=S.p.filter(p=>ageOf(p)>=2).sort((a,c)=>hsh(a.id,day*7+3)-hsh(c.id,day*7+3));
 const on=new Set(ps.slice(0,cap).map(p=>p.id)),out=new Map();const rest=ps.slice(cap);if(!rest.length||!pz){FOV={k,on,out};return FOV}
 const c=[pz.x+1.5,pz.y+1.5],near=ROADS.filter(i=>!PLZ[i]&&Math.hypot(tX(i)+.5-c[0],tY(i)+.5-c[1])<8).sort((a,b2)=>Math.hypot(tX(a)-c[0],tY(a)-c[1])-Math.hypot(tX(b2)-c[0],tY(b2)-c[1])).slice(0,24).map(i=>[tX(i)+.5,tY(i)+.5]);
 const gardens=S.b.filter(h=>DB(h).kind==='house'&&built(h)&&h.ent&&Math.hypot(h.x-c[0],h.y-c[1])<12&&(h.yard||[]).length).slice(0,6);
 const halls=S.b.filter(b=>['gasthaus','tanzsaal','liederhalle','hafenschenke'].includes(b.type)&&built(b)&&b.ent),hcap=halls.map(b=>Math.round(meetCap(b)));
 let gi=0;for(const p of rest){const o={};if(near.length){if(gardens.length&&hsh(p.id,day+5)<.3){const h=gardens[gi++%gardens.length];o.o={key:'fg'+h.id,tile:h.ent,anim:'dance',roam:yardSpots(h,false)}}else{const sp=near[Math.floor(hsh(p.id,day+9)*near.length)];o.o={key:'fr'+Math.floor(sp[0])+'_'+Math.floor(sp[1]),tile:[Math.floor(sp[0]),Math.floor(sp[1])],anim:'dance',roam:near.slice(0,12)}}}
  const j=hcap.findIndex(v=>v>0);if(j>=0){hcap[j]--;o.i={key:'m'+halls[j].id,tile:halls[j].ent,hide:true}}out.set(p.id,o)}
 FOV={k,on,out};return FOV}
// Hausfeste: ab und zu feiert jemand mit Freunden, nach einem Dorffest gibt es Nachfeiern in Wohnungen von Alleinstehenden
const HPDM=new Map();
function houseParties(day){const k=day+':'+S.p.length+':'+S.b.length,c0=HPDM.get(day);if(c0&&c0.k===k)return c0;if(HPDM.size>6)HPDM.clear();let HPD;const dow=day%7,we=dow>=4,fest=!!(S.fest&&Math.floor((S.fest.until-.01)/24)===day),list=[];
 const hosts=S.p.filter(p=>!p.kid&&!isTeen(p)&&ageOf(p)<60&&!p.sick&&byId(p.home)&&byId(p.home).ent&&(p.friends||[]).length>=2);
 for(const p of hosts){const single=aptMem(byId(p.home),p.apt||0).every(q=>q.id===p.id);
  const ch=fest&&single?.12:(we?.02:.006)*(single?2:1);if(hsh(p.id*13+day,77)<ch)list.push({h:p.home,host:p.id,after:!!(fest&&single),guests:new Set([...(p.friends||[]),...((S.p.find(x=>x.id===p.partner)||{}).friends||[])].filter(id=>{const q=S.p.find(x=>x.id===id);return q&&!q.kid&&q.id!==p.partner}).slice(0,10))})}
 HPD={k,list:list.slice(0,4)};HPDM.set(day,HPD);return HPD}
function partyAt(p,g){const h=g%24,day=Math.floor(g/24);const L=[];const add=(d,hh)=>{for(const P of houseParties(d).list){const t0=P.after?21.5:20,t1=P.after?25.5:23.5;if(hh>=t0&&hh<t1&&(P.host===p.id||P.guests.has(p.id)||p.home===P.h&&!p.kid))L.push(P)}};add(day,h);add(day-1,h+24);return L[0]||null}
// Freunde gehen abends oft zusammen aus: wer mag, geht dorthin, wo ein Freund an diesem Abend hingeht
const BUD=new Map();
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const h=g%24;if(h<17.5||p.kid||!p.friends||!p.friends.length||!r||typeof r.key!=='string'||!/^(m\d|h\d)/.test(r.key))return r;const day=Math.floor(g/24);
 let c=BUD.get(p.id);if(!c||c.day!==day){c={day,t:null};if(hsh(p.id*5+day,31)<.4){const f=S.p.find(q=>q.id===p.friends[(hsh(p.id,day+17)*p.friends.length)|0]);if(f&&!f.kid&&!f.sick){let rf=null;try{rf=o(f,day*24+18.2)}catch(e){}if(rf&&typeof rf.key==='string'&&/^m\d/.test(rf.key))c.t=rf}}BUD.set(p.id,c)}
 if(!c.t||c.t.key===r.key||p.sick)return r;const m=byId(+c.t.key.slice(1));if(!m||!built(m))return r;return DB(m).plaza?Object.assign({},c.t,{tile:plazaSpot(m,p.id,1)}):c.t}}
{const o=targetOf;targetOf=function(p,g){let r=o(p,g);const h=g%24,day=Math.floor(g/24),dow=day%7;
 // Dorffest: nur so viele auf den Platz, wie hinpassen
 if(r&&typeof r.key==='string'&&r.key.startsWith('fest')){const F=festOverflow(day);if(!F.on.has(p.id)){const x=F.out.get(p.id)||{},sum=SEA===2&&!badWx(g);if(sum&&x.o)return x.o;if(x.i)return x.i;const home=byId(p.home);if(home)return{key:'h'+home.id,tile:home.ent||[home.x,home.y],hide:true}}return r}
 const freeK=k=>!k||typeof k==='string'&&/^(m\d|play|y\d|h\d|st)/.test(k);
 // Hausfest: manche Gäste stehen draußen, so sieht man es auch von außen
 if(!p.kid&&freeK(r&&r.key)&&!(r&&r.key&&String(r.key).startsWith('h')&&h>=0&&h<7&&!(h<1.7))){const P=partyAt(p,g);if(P){const hb=byId(P.h);if(hb&&hb.ent){const out=SEA!==0&&!badWx(g)&&hsh(p.id,day+21)<.45;return out?{key:'pt'+hb.id,tile:hb.ent,anim:hsh(p.id,3)<.5?'dance':'chat',roam:homeSpots(hb)}:{key:p.home===hb.id?'h'+hb.id:'v'+hb.id,tile:hb.ent,hide:true}}}}
 if(r&&typeof r.key==='string'&&/^m\d/.test(r.key)&&h>=17.5){const id=+r.key.slice(1),pl=meetPlan(day,o).plans.get(id),e=pl&&pl.get(p.id),b=byId(id);
  if(e&&h>=e.s&&h<e.e)return r;if(e&&e.ws!=null&&h>=e.ws&&h<e.s&&b&&b.ent)return{key:'mw'+id,tile:b.ent,anim:'chat',roam:qSpots(b)};const home=byId(p.home);if(home)return{key:'h'+home.id,tile:home.ent||[home.x,home.y],hide:true}}
 if(SEA!==0||p.sick||badWx(g))return r;const a=ageOf(p);if(a<5||a>=65)return r;
 if(!freeK(r&&r.key)||r&&r.skate)return r;const we=dow>=5,K=skaters(day,we);if(h<K.t0||h>=K.t1)return r;
 const sk=K.rk.get(p.id);if(sk){if(h>=sk.s&&h<sk.e)return{key:'m'+sk.m.id,tile:sk.m.ent,skate:sk.m};if(sk.ws!=null&&h>=sk.ws&&h<sk.s)return{key:'mw'+sk.m.id,tile:sk.m.ent,anim:'chat',roam:qSpots(sk.m)}}
 const ar=K.wild.get(p.id);if(ar&&h<K.t0+2.2)return{key:'ice'+ar.land.join('_'),tile:ar.land,anim:'skate',roam:ar.sp};
 return r}}
// Kirche: sonntags mehrere Gottesdienste, wenn eine Messe voll ist; Familien bleiben zusammen, vor der Tür warten nur wenige
let CHP={k:''};const SVC=[[9,10.25],[10.75,12],[17.5,18.75]];
function churchPlan(day,o){const k=day+':'+S.p.length+':'+S.b.length;if(CHP.k===k)return CHP;const c=churchOf(),go=[];if(c)for(const p of S.p){let r=null;try{r=o(p,day*24+10)}catch(e){}if(r)go.push(p)}
 const cap=c?Math.round(meetCap(c)):0,fams=new Map();for(const p of go){const f=p.fam||p.id;if(!fams.has(f))fams.set(f,[]);fams.get(f).push(p)}
 const occ=SVC.map(()=>0),as=new Map(),wq=SVC.map(()=>0),wcap=Math.max(3,Math.ceil(cap*.25));const fl=[...fams.values()].sort((a,b2)=>hsh(a[0].fam||a[0].id,day)-hsh(b2[0].fam||b2[0].id,day));
 for(const f of fl){const si=occ.findIndex((v,i)=>v+f.length<=cap&&(i<2||occ[0]+occ[1]>=cap*1.6));if(si<0)continue;occ[si]+=f.length;for(const p of f){const w=wq[si]<wcap&&hsh(p.id,day+2)<.5;if(w)wq[si]++;as.set(p.id,{si,w})}}
 CHP={k,as,occ,c};return CHP}
{const o=churchGoer;churchGoer=function(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(dow!==6||h>=16.9&&o(p,g))return o(p,g);const day=Math.floor(g/24),P=churchPlan(day,o),a=P.as.get(p.id);if(!a||!P.c)return null;
 const[t0,t1]=SVC[a.si];if(h>=t0&&h<t1)return{key:'k'+P.c.id,tile:P.c.ent,hide:true};if(a.w&&h>=t0-.35&&h<t0)return{key:'kw'+P.c.id,tile:P.c.ent,anim:'chat',roam:qSpots(P.c)};return null}}
