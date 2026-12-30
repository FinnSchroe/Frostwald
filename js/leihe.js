// ===== 7.04 (Finn): Ein verliehenes Pferd ist immer nur an einem Ort =====
// Jede Leihe gehört zu einem bestimmten Pferd: a.rb = Betrieb, a.rg = Spielzeit der Leihe (nur wichtig am selben Tag), a.rx = [Betrieb, Zeit, Platz] nach dem Zurückgeben.
// Tagesplan je Hof (rentPlan): ab LHA bringt jemand die Pferde nacheinander zu den Betrieben, die heute arbeiten, ab LHE werden sie wieder abgeholt.
// Alles folgt aus der Spielzeit, gespeichert werden nur a.rb, a.rg und a.rx. Koppel, Trieb, Stall (core.js animOn, animIn, pastPlan) und Pfosten (haus.js rentObs) fragen rentState.
// An Leihtagen bleibt das Pferd bis zum Abholen im Stall und hat dort Vorrang (animPlace), sonst stünde es erst auf der Koppel.
const LHA=8.4,LHE=16.6,LHV=.95;// Beginn Hinbringen und Abholen (Uhr), Tempo in Feldern je Sekunde
let LHK='',LHS=null,LHM=new Map(),LHQ=null,LHQK='';const LHD=new Map(),LHW=new Map();
const isPf=a=>a.t==='pferd';
function rentKey(){let k='';for(const b of S.b){if(b.rent)k+=b.id+':'+b.rent+(built(b)?'':'-')+';';else if(b.type==='hof'&&b.animals){k+='h'+b.id+(built(b)?':':'-:');for(const a of b.animals)if(isPf(a))k+=a.id+'/'+(a.rb||0)+'/'+(a.rg||0)+'/'+(a.rx?a.rx[1]:0)+','}}return k}
// Betrieb → [{f: Hof, a: Pferd}], Reihenfolge = Platz am Pfosten
function rentMap(){const k0=rentKey();if(k0===LHK&&LHS===S)return LHM;const old=LHS===S?LHQ:null;LHS=S;
 const hs=[];for(const f of S.b)if(f.type==='hof'&&built(f))(f.animals||[]).forEach((a,j)=>{if(isPf(a))hs.push({f,a,j})});
 const M=new Map();for(const o of hs){const a=o.a;if(!a.rb)continue;const b=byId(a.rb),L=M.get(a.rb)||[];if(b&&b.rent>L.length&&built(b)){L.push({f:o.f,a});M.set(a.rb,L);continue}
  // zurückgegeben: steht es gerade beim Betrieb, wird es jetzt abgeholt
  const st=old&&b&&b.ent&&built(b)?rentStateIn(old,a,gNow()):null;if(st&&st.w==='da')a.rx=[b.id,gNow(),st.k];delete a.rb;delete a.rg}
 for(const b of S.b){if(!b.rent||!built(b))continue;const L=M.get(b.id)||[];while(L.length<b.rent){let best=null,bd=1e9;for(const o of hs){if(o.a.rb||o.a.rx)continue;const d=Math.hypot(o.f.x-b.x,o.f.y-b.y)+(o.j<stallCap(o.f)?0:1e4);if(d<bd){bd=d;best=o}}
   if(!best)break;best.a.rb=b.id;L.push({f:best.f,a:best.a})}if(L.length)M.set(b.id,L)}
 LHM=M;LHK=rentKey();return M}
// Arbeitet der Betrieb heute? Gilt dann den ganzen Tag. Liefert die Spielzeit, ab der es gilt, sonst -1
function rentDayOn(b,day){const k=b.id+':'+day,v=LHD.get(k);if(v>=0)return v;if(LHD.size>400)LHD.clear();const ok=workers(b).some(p=>worksOn(p,day%7,CARE)),g=gNow(),r=ok?(v===-1?g:0):-1;if(g>=day*24+LHA-.2)LHD.set(k,r);return r}
let LHF=null;// während ein Bild gezeichnet wird, gilt ein Plan für alle Abfragen
// Weg vom Hof zum Betrieb: über die Wege, notfalls quer über die Wiese. Ohne jeden Weg wechselt das Pferd den Ort sofort (Weglänge 0)
function lhPath(f,b){const p=rentPath(f,b);if(p)return p;const q=roamPath(f.ent,b.ent,4000);return q&&q.length?[f.ent,...q].map(([x,y])=>[x+.5,y+.5]):null}
function rentPlan(g){if(LHF&&LHF.S===S)return LHF;const M=rentMap(),day=Math.floor(g/24),T0=day*24,on=new Map();let k=LHK+'|'+day+'|'+netVer;for(const bid of M.keys()){const v=rentDayOn(byId(bid),day);on.set(bid,v);k+='|'+v}
 if(LHQ&&LHQK===k&&LHQ.S===S)return LHQ;
 const Q={S,H:new Map(),J:[]},byF=new Map(),add=(f,j)=>{if(!byF.has(f.id))byF.set(f.id,[]);byF.get(f.id).push(j)};
 for(const[bid,L]of M){const b=byId(bid),v=on.get(bid);if(v<0||!b.ent)continue;L.forEach(({f,a},i)=>{if(!f.ent)return;const des=Math.max(T0+LHA,v,a.rg>=T0?a.rg:0),J=byF.get(f.id)||[];let j=J.find(x=>x.b===b&&x.des===des);if(!j)add(f,j={t:'o',f,b,des,hs:[]});j.hs.push({a,k:i})})}
 for(const f of S.b)if(f.type==='hof'&&f.ent)for(const a of f.animals||[])if(a.rx&&a.rx[1]>=T0-3){const b=byId(a.rx[0]);if(b&&b.ent)add(f,{t:'x',f,b,des:a.rx[1],hs:[{a,k:a.rx[2]}]})}
 const put=(j,t)=>{j.P=lhPath(j.f,j.b);j.L=j.P?polyLen(j.P):0;j.ex=2;j.leg=j.P?(j.L+j.ex)/LHV*1000/GHMS:0;j.s=Math.max(j.des,t);j.e=j.s+2*j.leg;j.id=j.t+j.f.id+'>'+j.b.id+'@'+j.s.toFixed(3)};
 for(const J of byF.values()){let t=0;const back=[];J.sort((p,q)=>p.des-q.des);
  for(const j of J){put(j,t);if(j.t==='o'&&j.e>T0+LHE-.6)continue;t=j.e;Q.J.push(j);for(const h of j.hs)Q.H.set(h.a.id,{f:j.f,b:j.b,k:h.k,out:j.t==='o'?j:null,back:j.t==='x'?j:null});
   if(j.t==='o'){let r=back.find(x=>x.b===j.b);if(!r)back.push(r={t:'b',f:j.f,b:j.b,des:T0+LHE,hs:[]});r.hs.push(...j.hs)}}
  for(const r of back){put(r,t);t=r.e;Q.J.push(r);for(const h of r.hs)Q.H.get(h.a.id).back=r}}
 LHQ=Q;LHQK=k;return Q}
// Wer führt: 'f' jemand vom Hof (geht mit Pferd hin und allein zurück, abends umgekehrt), 'b' jemand vom Betrieb. Ist niemand da, läuft das Pferd den Weg allein.
const rentWho=j=>{const w=LHW.get(j.id);return w?w.w:'f'};
const rentLeg=(j,out)=>j.s+((rentWho(j)==='b')===out?j.leg:0);// Beginn des Wegs mit Pferd
function rentStateIn(Q,a,g){const e=Q.H.get(a.id);if(!e)return null;const o=e.out,r=e.back;
 if(o){const s=rentLeg(o,true);if(g<s)return null;if(g<s+o.leg)return{w:'geht',j:o,out:true,u:(g-s)/o.leg,b:e.b,k:e.k}}
 const s=rentLeg(r,false);if(g<s)return{w:'da',b:e.b,k:e.k};if(g<s+r.leg)return{w:'geht',j:r,out:false,u:(g-s)/r.leg,b:e.b,k:e.k};return null}
// null = das Pferd ist auf seinem Hof, sonst unterwegs ('geht') oder beim Betrieb ('da')
function rentState(a,g){if(!isPf(a)||a.id==null)return null;if(g==null)g=gNow();return rentStateIn(rentPlan(g),a,g)||rentStateIn(trackPlan(g),a,g)}
const rentOut=(f,j)=>{const a=f.animals&&f.animals[j];return!!(a&&isPf(a)&&rentState(a))};
const rentToday=a=>isPf(a)&&rentPlan(gNow()).H.has(a.id);
const rentHorse=(b,k)=>{const L=rentMap().get(b.id);return L&&L[k]?L[k].a:null};
// Ist Pferd k des Betriebs in dieser ganzen Zeit dort (für Fahrten zur Kundschaft)?
function rentFree(b,k,g0,g1){const a=rentHorse(b,k),e=a&&rentPlan(g0).H.get(a.id);return!!(e&&e.out&&e.out.e<=g0&&e.back&&g1<=e.back.s)}
// ---------- Rennbahn (7.05): Auch die Pferde dort sind nur an einem Ort ----------
// Abends wird trainiert (17.3 bis 19.8, core.js targetOf). Vorher holt der Stallmeister so viele Pferde, wie Leute üben (höchstens 4), von der Koppel oder aus dem Stall, danach bringt er sie zurück.
// Eigener Plan nach dem Leihplan: Pferde, die heute nicht verliehen sind, zuerst, sonst kommen verliehene nach dem Abholen mit. Auswahl gilt den ganzen Abend.
const LTA=16.95,LTE=19.86,LTI=[[-.55,-.25],[.35,-.3],[-.25,.25],[.6,.25]],LTD=new Map(),LT0={J:[],H:new Map()};// LTI: Warteplätze in der Mitte der Bahn
let LTC=null,LTF=null,LTN=0;
function trackPick(b,day,Q){const T0=day*24;if(day%7>5||!b.ent||!built(b)||!staffed(b)||S.fest&&S.fest.id!=='markttag'&&S.fest.until>T0+17.3)return[];const w=weather(T0+17.4);if(w.rain>.3||w.storm>.3)return[];
 // Nur so viele, wie heute wirklich zum Üben kommen (Feiertag, Kinder daheim, lange Arbeit)
 const komm=p=>p&&!p.sick&&[17.5,18.3,19.2].some(h=>(LHT0(p,T0+h)||{}).key==='t'+b.id),n=Math.min(4,(b.tr||[]).filter(id=>komm(S.p.find(p=>p.id===id))).length);if(!n)return[];LTN=n;const L=[];
 for(const f of S.b)if(f.ent&&built(f)&&f.animals)for(const a of f.animals)if(isPf(a)&&a.id!=null)L.push([Q.H.has(a.id)?1:0,Math.hypot(f.x-b.x,f.y-b.y),a.id]);
 return L.sort((x,y)=>x[0]-y[0]||x[1]-y[1]).map(x=>x[2])}
function koppelPath(k,b,f){const g=kGate(k);if(!g)return null;const c=L=>L.map(([x,y])=>[x+.5,y+.5]),go=[g[4],g[5]];let p=roamPath(b.ent,go,4000);if(p)return[...c([b.ent,...p])].reverse();
 p=roamPath(f.ent,go,4000);const q=lhPath(f,b);return p&&q?[...c([f.ent,...p]).reverse(),...q.slice(1)]:null}
function trackPlan(g){if(LTF)return LTF;const h=g%24;if(h<LTA-.5||h>=21||!S||S.tal)return LT0;const bs=S.b.filter(b=>b.type==='rennbahn');if(!bs.length)return LT0;const day=Math.floor(g/24),T0=day*24,Q=rentPlan(g),used=new Set(),sel=[];
 for(const b of bs){const k=b.id+':'+day;let r=LTD.get(k);if(!r||r.S!==S||!r.ids.length){const ids=trackPick(b,day,Q).filter(i=>!bs.some(o=>o!==b&&((LTD.get(o.id+':'+day)||{}).ids||[]).includes(i))).slice(0,LTN);if(LTD.size>60)LTD.clear();r={S,ids,g0:r&&r.S===S&&ids.length?gNow():0};LTD.set(k,r)}sel.push([b,r])}
 const key=day+'|'+netVer+'|'+SEA+'|'+sel.map(([b,r])=>b.id+':'+r.ids+':'+r.g0+':'+b.x+','+b.y).join(';');if(LTC&&LTC.Q===Q&&LTC.key===key)return LTC;
 const R={Q,key,J:[],H:new Map()},PM=pastPlan();
 const put=(j,t)=>{const kp=j.kop&&byId(j.kop);j.P=kp?koppelPath(kp,j.b,j.f):lhPath(j.f,j.b);j.L=j.P?polyLen(j.P):0;j.ex=3.75+.75*(j.hs.length-1)+(kp?4:0);j.leg=j.P?(j.L+j.ex)/LHV*1000/GHMS:0;j.s=Math.max(j.des,t);j.e=j.s+2*j.leg;j.id=j.t+'r'+j.f.id+':'+(j.kop||0)+'>'+j.b.id+'@'+j.s.toFixed(3)};
 for(const[b,r]of sel){const G=[],back=[];r.ids.forEach((id,i)=>{let f=null,j=-1;for(const o of S.b)if(o.animals&&o.ent&&built(o)&&(j=o.animals.findIndex(a=>a.id===id&&isPf(a)))>=0){f=o;break}if(!f)return;
   const a=f.animals[j],o=PM.get(f.id),lh=Q.H.get(id),nk=o&&o.n.get(j)||0,kop=nk||!lh&&o&&onPasture(f,T0+17)&&o.d.get(j)||0,des=Math.max(T0+LTA,r.g0,lh&&lh.back?lh.back.e:0);
   let q=G.find(x=>x.f===f&&x.kop===kop&&x.des===des);if(!q)G.push(q={t:'o',tr:1,f,b,kop,des,hs:[]});q.hs.push({a,k:i,nk})});
  let t=0;G.sort((x,y)=>x.des-y.des);for(const q of G){put(q,t);if(q.e>T0+19.4)continue;t=q.e;R.J.push(q);for(const x of q.hs){const e={f:q.f,b,k:x.k,out:q,back:null};R.H.set(x.a.id,e);let v=back.find(y=>y.f===q.f&&y.kop===x.nk);if(!v)back.push(v={t:'b',tr:1,f:q.f,b,kop:x.nk,des:T0+LTE,hs:[]});v.hs.push(x);e.back=v}}
  for(const v of back){put(v,t);t=v.e;R.J.push(v)}}
 LTC=R;return R}
// Pferde, die gerade auf der Bahn sind: [Platz, Pferd]
function trackHere(b,g){const r=[];for(const[id,e]of trackPlan(g).H){if(e.b!==b)continue;const a=e.f.animals.find(x=>x.id===id),s=a&&rentState(a,g);if(s&&s.w==='da'&&s.b===b)r.push([e.k,a])}return r}
const trackMid=b=>[b.x+DB(b).w/2,b.y+DB(b).h/2];
// Stallplätze: verliehene Pferde zuerst
{const o=animPlace;animPlace=function(b,k){const an=b.animals;if(b.type!=='hof'||!an||!an.some(a=>a.rb))return o(b,k);let r=0;const me=!!(an[k]&&an[k].rb);an.forEach((a,j)=>{if(j===k)return;const x=!!a.rb;if(x===me?j<k:x)r++});return o(b,r)}}

// ---------- Wer führt das Pferd? ----------
// Kurz vor dem Weg wird jemand ausgesucht, der gerade dort arbeitet, und bleibt bis zum Ende dabei (keine Pause, kein Klogang).
const leadIn=(j,g)=>g>=j.s-(j.tr?.4:.3)&&g<j.e;
let LHJ=[],LHJS=null;// Wege von heute (Leihe und Rennbahn), je Bild neu
let LHT0=targetOf;
function leadUpd(g){const Q=rentPlan(g);for(const f of S.b)if(f.type==='hof')for(const a of f.animals||[])if(a.rx&&(g>a.rx[1]+3||!Q.H.has(a.id)||Q.H.get(a.id).back&&g>=Q.H.get(a.id).back.e))delete a.rx;
 LHJ=[...Q.J,...trackPlan(g).J];LHJS=S;if(LHW.size>200)LHW.clear();const busy=new Set();for(const j of LHJ){const w=LHW.get(j.id);if(w&&!j.tr&&leadIn(j,g))busy.add(w.p)}// Wege zur Rennbahn laufen nacheinander, die macht dieselbe Person
 const dow=Math.floor(g/24)%7,find=b=>{const L=workers(b).filter(p=>!busy.has(p.id)&&worksOn(p,dow,CARE)&&(LHT0(p,g)||{}).key==='w'+b.id);const fm=farmerOf(b);return L.find(p=>p!==fm)||L[0]};
 for(const j of LHJ){if(!leadIn(j,g)||LHW.has(j.id)||!j.P)continue;let p=null,w='f';if(j.tr&&g<j.s&&(p=find(j.b)))w='b';if(!p)p=j.tr&&g<j.s-.05?null:find(j.f);if(!p&&!j.tr&&g<j.s){if(g<j.s-.05)continue;p=find(j.b);w='b'}if(p){LHW.set(j.id,{w,p:p.id,h:w==='f'?j.f.id:j.b.id});if(!j.tr)busy.add(p.id)}}}
// Führt diese Person gerade (oder gleich) ein Pferd?
function rentJob(p,g){if(LHJS!==S||p.job==null)return null;for(const j of LHJ){if(!leadIn(j,g))continue;const w=LHW.get(j.id);if(w&&w.p===p.id&&w.h===p.job)return j}return null}
function rentLead(p){const g=gNow(),j=rentJob(p,g);if(!j||g<j.s||!j.P)return null;const a=A.get(p.id);if(!a||!a.hide||a.key!=='w'+p.job||a.path&&a.path.length)return null;
 const u=(g-j.s)/j.leg,hin=u<1,v=hin?u:u-1,f=rentWho(j)==='f',fwd=hin===f,mit=(j.t==='o')===fwd,D=clamp(Math.max(0,v)*(j.L+j.ex)-(mit&&j.kop&&j.t==='o'?4:0),0,j.L);return{j,f,hin,fwd,D,mv:D>0&&D<j.L,mit}}
{const o=targetOf;LHT0=o;targetOf=function(p,g){if(p.job!=null&&!p.sick&&Math.abs(g-gNow())<.02){try{const j=rentJob(p,g);if(j){const b=byId(p.job);if(b&&b.ent){if(j.tr&&g<j.s-.06&&p.job===j.b.id){const r=o(p,g);return r&&r.key==='w'+b.id?r:{key:'w'+b.id,tile:b.ent,anim:'fork'}}return{key:'w'+b.id,tile:b.ent,hide:true}}}}catch(e){}}return o(p,g)}}
{const o=doingOf;doingOf=function(p){try{const r=rentLead(p);if(r){const n=DB(r.j.b).n,m=r.j.hs.length>1,zu=(RDF[r.j.b.type]||/(ei|ung|e)$/.test(n)?'zur ':'zum ')+n,E=tr(n),pf=m?'die Pferde':'das Pferd',ph=m?'the horses':'the horse';
  if(r.j.t==='o')return r.mit?TLx(`bringt ${pf} ${zu}`,`takes ${ph} to the ${E}`):r.f?TLx('geht zurück zum Hof','walks back to the farm'):r.j.kop?TLx(`holt ${pf} von der Koppel`,`fetches ${ph} from the paddock`):TLx(`holt ${pf} vom Hof`,`fetches ${ph} from the farm`);
  return r.mit?TLx(`bringt ${pf} zurück auf den Hof`,`takes ${ph} back to the farm`):r.f?TLx(`geht ${zu} und holt ${pf} ab`,`walks to the ${E} to collect ${ph}`):TLx('geht zurück zur Arbeit','walks back to work')}}catch(e){}return o(p)}}

// ---------- Zeichnen ----------
RDF.rennbahn=1;
const LHO=new Map();// Wo ein Pferd auf der Koppel stand, als es geholt wurde
const leadPt=(P,L,D,fwd)=>pathAt(P,fwd?D:L-D);
function leadObs(ob,t,vis){const g=gNow();leadUpd(g);if(LHO.size>80)LHO.clear();
 for(const j of LHJ){if(!j.P||g<j.s||g>=j.e)continue;const w=LHW.get(j.id),p=w&&S.p.find(q=>q.id===w.p),r=p&&rentLead(p);let hand=null;
  if(r){const q=leadPt(j.P,j.L,r.D,r.fwd);if(vis(q[0],q[1],40)){const c=W2(q[0],q[1]);hand=c;ob.push([q[0]+q[1]-.1,()=>{person(ctx,p,c[0],c[1],1,null,t,r.mv,p.id,true);const s=w2s(c[0],c[1]);PHIT.push({p,x:s[0],y:s[1]})}])}}
  j.hs.forEach(({a,k},i)=>{const st=rentState(a,g);if(!st||st.w!=='geht'||st.j!==j)return;const mid=j.tr&&trackMid(j.b),tie=j.tr?[mid[0]+LTI[k][0],mid[1]+LTI[k][1]]:rentTie(j.b,k),kp=j.kop&&byId(j.kop),x=st.u*(j.L+j.ex),of=.8+.75*i;let P=st.out?[...j.P,tie]:[tie,...j.P.slice().reverse()],pre=0;
   if(kp){const gt=kGate(kp),gi=gt?kGateIn(gt):[kp.x+1.5,kp.y+1],w=()=>{const v=kWalk(kp,kSeed(kp,j.f.animals.indexOf(a),j.f),t*.9);return[v[0],v[1]]};
    if(st.out){const ky=j.id+':'+a.id;if(!LHO.has(ky))LHO.set(ky,w());P=[LHO.get(ky),gi,...P];pre=Math.hypot(P[0][0]-gi[0],P[0][1]-gi[1])+Math.hypot(gi[0]-j.P[0][0],gi[1]-j.P[0][1]);if(x<4+of)kOpen(kp,1200)}else{P=[...P,gi,w()];if(x>j.L-1)kOpen(kp,1200)}}
   const LP=polyLen(P),D=clamp(st.out&&kp?x<4+of?pre*x/(4+of):pre+x-4-of:x-of,0,LP),q=pathAt(P,D),n=pathAt(P,Math.min(LP,D+.15)),q0=D>LP-.16?pathAt(P,Math.max(0,LP-.3)):q;
   if(!vis(q[0],q[1],40))return;const mv=D>0&&D<LP,c=W2(q[0],q[1]),sx=((n[0]-q0[0])-(n[1]-q0[1]))*MIRV,fx=sx>=0?1:-1;
   let zk=q[0]+q[1]-.12;if(j.tr&&Math.abs(q[0]-mid[0])<2.2&&Math.abs(q[1]-mid[1])<1.7)zk=Math.max(zk,bKey(j.b)+.01);
   ob.push([zk,()=>{animal(ctx,'pferd',c[0],c[1],1.087,mv?t:0,a.id,fx,mv);if(hand&&Math.hypot(hand[0]-c[0],hand[1]-c[1])<110){ctx.strokeStyle='#5a3424';ctx.lineWidth=LW*.8;ctx.beginPath();ctx.moveTo(c[0]+fx*17,c[1]-19);ctx.quadraticCurveTo((c[0]+fx*17+hand[0])/2,(c[1]+hand[1])/2-10,hand[0],hand[1]-13);ctx.stroke()}}])})}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){try{leadObs(ob,t,vis);const g=gNow();LHF=rentPlan(g);LTF=trackPlan(g)}catch(e){if(typeof fwErr==='function')fwErr(e,'leihe')}try{o(ob,t,L,n,vis)}finally{LHF=null;LTF=null}}}

// ---------- Fenster ----------
// Zeile am Pferd im Fenster des Hofs
function rentNote(a){if(!isPf(a))return'';{const s=rentState(a);if(s&&s.b.type==='rennbahn')return`<span class="pr">${s.w==='da'?TLx('Ist gerade auf der Rennbahn','Is at the racetrack right now'):s.out?TLx('Ist auf dem Weg zur Rennbahn','Is on the way to the racetrack'):TLx('Kommt gerade von der Rennbahn zurück','Is on the way back from the racetrack')}</span>`}if(!a.rb&&!a.rx)return'';rentMap();const b=byId(a.rb||a.rx&&a.rx[0]);if(!b)return'';const n=tr(DB(b).n),st=rentState(a),w=st?st.w==='da'?TLx('steht gerade dort','is there right now'):st.out?TLx('wird gerade hingebracht','is being taken there'):TLx('wird gerade zurückgebracht','is being brought back'):TLx('ist gerade auf dem Hof','is on the farm right now');
 return`<span class="pr">${a.rb?TLx('Verliehen','On loan'):TLx('Zurückgegeben','Returned')}: ${esc(n)}, ${w}</span>`}
// Knopf im Fenster des Betriebs
function rentClick(b,d){rentPlan(gNow());b.rent=clamp((b.rent||0)+d,0,2);const g=gNow();rentMap();
 if(d<0)return TLx('Das Pferd geht zurück auf den Hof.','The horse goes back to the farm.');
 const L=LHM.get(b.id)||[],h=L[L.length-1];if(!h)return TLx('Ein Pferd vom Hof zieht jetzt hier mit.','A farm horse now helps out here.');
 h.a.rg=g;const e=rentPlan(g).H.get(h.a.id);return e?g<e.out.s-.2?TLx('Das Pferd wird am Morgen vom Hof gebracht.','The horse will be brought over in the morning.'):TLx('Das Pferd wird jetzt vom Hof gebracht.','The horse is being brought over from the farm.'):TLx('Das Pferd kommt am nächsten Arbeitstag.','The horse will come on the next working day.')}
