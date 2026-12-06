const ERRS=[['baecker','b'],['kraemer','k'],['apotheke','m'],['post','p'],['raeucherei','f']];
let ERP={k:''};
function errPlan(day){const k=day+':'+S.p.length+':'+S.b.length+':'+netVer;if(ERP.k===k)return ERP;const dow=day%7,sat=dow===5,sun=dow===6,map=new Map();
 // Ein Laden hat nur offen, solange jemand drin arbeitet
 const cst=careStay(dow),OH=new Map(),hrs=b=>{if(OH.has(b.id))return OH.get(b.id);let s0=99,e0=-1;for(const w of workers(b)){if(w.sick||!worksOn(w,dow,cst))continue;const H=jobHrs(w);s0=Math.min(s0,H[0]);e0=Math.max(e0,H[1])}let v=e0>s0?[s0,e0]:null;
  // Kurz zu, wenn die einzige Person im Laden ein Kind bringt oder abholt
  if(v){const ws=workers(b).filter(w=>!w.sick&&worksOn(w,dow,cst)),aw=new Map(ws.map(w=>[w,awayOf(w,day)])),at=(w,t)=>{const H=jobHrs(w);return t>=H[0]&&t<H[1]&&!aw.get(w).some(x=>t>=x[0]&&t<x[1])};
   v=[...v];v.cl=[];for(const w of ws)for(const x of aw.get(w)){const m=(x[0]+x[1])/2;if(!ws.some(o=>at(o,m)))v.cl.push(x)}}
  OH.set(b.id,v);return v};
 const open=t=>S.b.filter(b=>b.type===t&&built(b)&&!b.dec&&b.ent&&hrs(b));const SH={};for(const[t]of ERRS)SH[t]=open(t);
 const near=(t,h)=>{const L=SH[t];if(!L.length)return null;let best=L[0],bd=1e9;for(const b of L){const d=Math.hypot(b.x-h.x,b.y-h.y);if(d<bd){bd=d;best=b}}return best};
 const want=new Map();const add=(b,win0,p,kind)=>{const oh=hrs(b);if(!oh)return;let win=[Math.max(win0[0],oh[0]+.1),Math.min(win0[1],oh[1]-.3)];
  for(const c of oh.cl||[]){if(c[1]<=win[0]||c[0]>=win[1])continue;const a=[win[0],c[0]],z=[c[1],win[1]];win=a[1]-a[0]>=z[1]-z[0]?a:z}
  if(win[1]-win[0]<.4)return;const key=b.id+':'+win[0];if(!want.has(key))want.set(key,{b,win,ps:[],kind:new Map()});const w=want.get(key);w.ps.push(p);w.kind.set(p.id,kind)};
 const EVE=[17.25,19],MORN=[6.4,7.7],SATM=[8.5,12.5],DAY=[9.5,16.5];
 for(const h of S.b){if(DB(h).kind!=='house'||!built(h)||!h.ent)continue;for(let ai=0;ai<aptCaps(h).length;ai++){const m=aptMem(h,ai);if(!m.length)continue;const ad=m.filter(p=>!p.kid&&!p.sick),fr=ad.filter(p=>!jobDay(p,dow)||p.retired),kids=m.filter(p=>p.kid&&!p.sick&&ageOf(p)>=8&&ageOf(p)<=13);
  if(!ad.length)continue;const r=x=>hsh(h.id*7+ai*131+day,x),who=(free,salt)=>{const L=free&&fr.length?fr:ad;return L[(r(salt)*L.length)|0]};
  if(!sun){const b=near('baecker',h);if(b&&r(1)<.65){if(sat&&kids.length&&r(2)<.35)add(b,SATM,kids[(r(3)*kids.length)|0],'b');else add(b,sat?SATM:MORN,who(false,4),'b')}}
  if(!sun){const b=near('kraemer',h);if(b&&r(5)<(sat?.55:.28))add(b,sat?SATM:(fr.length&&r(6)<.5?DAY:EVE),who(!sat,7),'k')}
  if(!sun){const b=near('apotheke',h);if(b&&r(8)<(m.some(p=>p.sick)?.6:.02))add(b,fr.length?DAY:EVE,who(true,9),'m')}
  if(!sun){const b=near('post',h);if(b&&r(10)<.05)add(b,fr.length?DAY:EVE,who(true,11),'p')}
  if(!sun){const b=near('raeucherei',h);if(b&&r(12)<(sat?.12:.04))add(b,sat?SATM:EVE,who(false,13),'f')}}}
 for(const w of want.values()){const pl=slotPlan(w.ps,3,w.win[0],w.win[1],.17,.3,day*11+w.b.id);for(const[id,v]of pl)if(!map.has(id))map.set(id,Object.assign({b:w.b,kind:w.kind.get(id)},v))}
 ERP={k,map};return ERP}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const k=r&&typeof r.key==='string'?r.key:'';if(!/^(h\d|y\d)/.test(k))return r;const day=Math.floor(g/24),h=g%24;let P;try{P=errPlan(day)}catch(e){return r}
 const e=P.map.get(p.id);if(!e||h<(e.ws!=null?e.ws:e.s)||h>=e.e+.35)return r;const b=e.b;
 if(h>=e.s&&h<e.e)return{key:'sh'+b.id,tile:b.ent,hide:true};if(e.ws!=null&&h<e.s)return{key:'sw'+b.id,tile:b.ent,anim:'chat',roam:qSpots(b)};
 if(h<e.e+.35&&k.startsWith('h'))return Object.assign({},r,{key:'hc'+k.slice(1)+'_'+e.kind});return r}}
// Was man nach Hause trägt: Brot, Korb, Päckchen, Arzneifläschchen, Fisch
function carryItem(c,x,y,kd,kid){const s=kid?.95:1.3;c.save();c.translate(x+7*s,y-11*s);c.scale(s,s);c.lineWidth=1.4;c.strokeStyle='#2b2238';
 if(kd==='b'){c.fillStyle='#c98a4a';c.beginPath();c.ellipse(0,0,5,2.6,-.3,0,6.283);c.fill();c.stroke();c.strokeStyle='#8a5a2a';for(const d of[-2,0,2]){c.beginPath();c.moveTo(d-1,-1.6);c.lineTo(d+1,1.2);c.stroke()}}
 else if(kd==='k'||kd==='f'){c.fillStyle='#b07a4e';c.beginPath();c.moveTo(-5,-2);c.lineTo(5,-2);c.lineTo(4,4);c.lineTo(-4,4);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(0,-2,4,Math.PI,0);c.stroke();if(kd==='f'){c.fillStyle='#9aa7b4';c.beginPath();c.ellipse(1,-3,3.2,1.3,.2,0,6.283);c.fill();c.stroke()}else{c.fillStyle='#e8d3a0';c.fillRect(-3.5,-3.6,3,2);c.fillStyle='#7fae5a';c.fillRect(.5,-3.8,2.6,2.2)}}
 else if(kd==='p'){c.fillStyle='#d8b27a';c.fillRect(-4,-3,8,6);c.strokeRect(-4,-3,8,6);c.beginPath();c.moveTo(0,-3);c.lineTo(0,3);c.moveTo(-4,0);c.lineTo(4,0);c.stroke()}
 else{c.fillStyle='#fff';c.fillRect(-3,-3,6,6);c.strokeRect(-3,-3,6,6);c.fillStyle='#d9473e';c.fillRect(-.7,-2,1.4,4);c.fillRect(-2,-.7,4,1.4)}
 c.restore()}

// „Gerade:“ in der Personenkarte für die neueren Wege
{const o=doingOf;doingOf=function(p){const a=A.get(p.id),k=a&&typeof a.key==='string'?a.key:'',nb=n=>{const b=byId(+n);return b?DB(b).n:''};
 if(/^sh\d/.test(k))return`kauft ein: ${nb(k.slice(2))}`;if(/^sw\d/.test(k))return`wartet vor dem Laden: ${nb(k.slice(2))}`;if(/^hc\d/.test(k))return'bringt die Einkäufe nach Hause';
 if(/^wk\d/.test(k))return'geht mit Freunden spazieren';if(/^kv\d/.test(k))return'spielt bei Freunden';if(/^pt\d/.test(k))return'feiert bei Freunden';
 if(/^f[rg]\d/.test(k))return'feiert beim Dorffest mit';if(/^mw\d/.test(k))return`wartet auf Einlass: ${nb(k.slice(2))}`;if(/^kw\d/.test(k))return'wartet auf den Gottesdienst';
 if(/^kj\d/.test(k))return`ist mit im Betrieb (${nb(k.slice(2))}), bis Kindergarten oder Schule aufmacht oder die Arbeit vorbei ist`;if(/^h[wn]\d/.test(k))return'hütet die Herde im Wald';if(/^hr\d/.test(k))return'bringt die Herde zurück';return o(p)}}

// ---------- Unwetter: Schneesturm und Starkregen treiben alle ins Haus ----------
let HWB=-1,HWV=false;
function harshWx(g){const blk=Math.floor(g/3);if(blk===HWB)return HWV;HWB=blk;const w=weather(blk*3+1.5);HWV=w.storm>.3||w.rain>.9;return HWV}
function harshKind(g){const w=weather(Math.floor(g/3)*3+1.5);return w.storm>.3?'Schneesturm':'Starkregen'}
const OUTW=new Set(['ackerhof','holzf','fischer','koehler','schaefer','steinbruch','jaeger','abriss','imker','fischerei','flusshafen']);
const OPENM=b=>{const d=DB(b);return d.open||d.plaza||['eislauf','biergarten','rennbahn','bootsverleih'].includes(b.type)};
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||r.hide||!harshWx(g)||S.fire&&S.fire.on)return r;const k=typeof r.key==='string'?r.key:'';
 if(/^h[wnr]\d/.test(k))return r;
 const job=p.job!=null?byId(p.job):null;if(job&&(job.type==='fischerei'||job.type==='flusshafen')&&k!=='w'+job.id)return r;
 const m=/^[wmtv](\d+)$/.exec(k);if(m){const b=byId(+m[1]);if(b&&b.ent&&built(b)&&!(DB(b).kind==='meet'&&OPENM(b)))return{key:k,tile:b.ent,hide:true}}
 const home=byId(p.home);if(home&&home.ent&&built(home))return{key:'h'+home.id,tile:home.ent,hide:true};return r}}
// Gasthaus und andere Freizeitgebäude mit Ausschank verdienen Geld, solange jemand bedient
{const o=earn;earn=function(dow,dt,st){const r=o(dow,dt,st);try{const dg=S.dg||(S.dg={gross:0,food:0}),P=pop();for(const b of S.b){const d=DB(b);if(!d.staff||!d.rate||!built(b))continue;
 const f=(d.sea||[1,1,1,1])[SEA]*Math.min(1.3,.35+P/55)*(b.type==='bootsverleih'?Math.min(1,meetW(b)):1)*(1+.5*guestsAt(b));let w=0;
 for(const p of workers(b))if(!p.sick&&worksOn(p,dow,st)){const v=d.rate*eff(p)*jobFit(p,b)*f*dt,fd=v*(p.spend||.17)*FOODF();w+=v-fd;dg.gross+=v;dg.food+=fd;b.dg=b.dg||{g:0,f:0};b.dg.g+=v;b.dg.f+=fd}b.wip=(b.wip||0)+w}}catch(e){}return r}}
// Arbeit im Freien geht im Unwetter langsamer
let WXG=null;
{const o=earn;earn=function(dow,dt,st){WXG=S.simGh;try{return o(dow,dt,st)}finally{WXG=null}}}
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m||!OUTW.has(b.type))return r;const g=WXG!=null?WXG:dow==null?gNow():null;if(g==null)return r;const h=g%24;
 if(h>=7&&h<18&&harshWx(g)){r.m*=.75;r.f.push(`${harshKind(g)}: Arbeit im Freien ruht, −25 %`)}return r}}
// Hinweis, wenn ein Unwetter aufzieht
{let last=-1;setInterval(()=>{try{if(!S||window.VISIT||document.hidden)return;const g=gNow(),blk=Math.floor(g/3);if(!harshWx(g)){last=-1;return}if(last===blk-1||last===blk){last=blk;return}last=blk;
 toast(`${harshKind(g)}! Alle gehen ins Haus. Arbeit im Freien läuft langsamer.`)}catch(e){}},2500)}

// Kindergruppen: Familien ohne Bedarf treten von selbst aus
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{kgPrune()}catch(e){}return r}}

// Bestehende Freizeitgebäude: vier Wochen Schonfrist, um Personal zu finden
function staffMig(){if(!S||S.stfV)return;S.stfV=1;const W=curW();for(const b of S.b)if(DB(b).staff&&built(b))b.sg=W+4}
try{staffMig()}catch(e){}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{staffMig()}catch(e){}return r}}

// ===================== Wanderer und Kaufleute =====================
// Kommen erst, wenn ein Gasthaus mit Personal steht. Jedes Gasthaus hat zwei Gästekammern.
// Wenige über Land, mehr mit Steg am Meer (Gästeanleger), noch mehr mit Flusshafen samt Gästeschuppen (nicht im Winter).
const gshedPrice=()=>Math.round(120*priceI());
const gshedOf=b=>(b.yard||[]).find(y=>y.t==='gshed');
const WROOMS=2;
const innsAll=()=>S.b.filter(b=>b.type==='gasthaus'&&built(b)&&b.ent&&!b.dec&&staffed(b));
const wandIn=(w,g)=>g>=w.arr&&g<w.dep;
function guestsAt(b){const g=S.simGh!=null?S.simGh:gNow();return(S.wand||[]).filter(w=>w.inn===b.id&&wandIn(w,g)).length}
const merchantHere=g=>(S.wand||[]).some(w=>w.m&&wandIn(w,g));
const guestBerthK=st=>2*((st.lev||0)+1);
function wandRates(){const inns=innsAll();if(!inns.length)return null;const st=stegsAll().filter(x=>x.ent||true),hb=S.b.filter(b=>b.type==='flusshafen'&&built(b)&&gshedOf(b));
 return{land:inns.some(b=>landRoute(b))?.07:0,steg:st.length?.07:0,hafen:hb.length&&!iced()?.1:0,st,hb}}
function wandSpawn(day){if(window.TUT)return;S.wand=(S.wand||[]).filter(w=>w.d1>day*24-48);const R=wandRates();if(!R)return;const inns=innsAll(),g0=(day+1)*24;
 const used=b=>S.wand.filter(w=>w.inn===b.id&&w.dep>g0+8).length,inn=inns.find(b=>used(b)<WROOMS);if(!inn)return;
 const tot=R.land+R.steg+R.hafen;if(rnd()>=tot)return;let r=rnd()*tot,via='land';if((r-=R.land)>0){via=(r-=R.steg)<=0?'steg':'hafen'}
 const boat=via!=='land',m=rnd()<(boat?.4:.2),sex=rnd()<(m?.75:.6)?'m':'f',id=(S.wandN=(S.wandN||0)+1);
 const arr=g0+10+rnd()*5,stay=2+Math.floor(rnd()*3),dep=Math.floor(arr/24+stay)*24+9+rnd()*2;
 const dock=via==='steg'?R.st[Math.floor(rnd()*R.st.length)].id:via==='hafen'?R.hb[0].id:null;
 S.wand.push({id,via,dock,inn:inn.id,m,arr,dep,a0:arr-(boat?1.6:.9),d1:dep+(boat?1.6:.9),p:{id:-5000-id,first:pick(sex==='m'?M_NAMES:F_NAMES),sur:pick(SURN),sex,kid:false,look:{c:pick(COATS),h:pick(HATS),r:pick(HAIR),hs:rnd()*3|0}},from:vnRandom(),ann:0})}
// Ankunft melden: Neuigkeiten und Titelseite des Dorfboten
function wandAnnounce(g){for(const w of S.wand||[]){if(w.ann||g<w.arr)continue;w.ann=1;const nm=`${w.p.first} ${w.p.sur} (${w.from})`,how=w.via==='land'?'zu Fuß angereist':w.via==='steg'?'mit dem Boot übers Meer gekommen':'mit dem Boot den Fluss heraufgekommen',nd=Math.max(1,Math.round((w.dep-w.arr)/24));
 if(w.m){news(`Kaufmann zu Gast: ${nm}, ${how}. Bleibt etwa ${nd} Tage. Solange verkaufen die Gewerbe mehr, und ein Markttag lohnt sich besonders.`);press('Kaufmann zu Gast',`${nm}, ${how}, sucht gute Ware. Wer jetzt einen Markttag abhält, macht ein besonders gutes Geschäft.`);const a=(S.paper||[])[0];if(a&&a.h==='Kaufmann zu Gast')a.top=w.dep}
 else{news(`Wanderer zu Gast: ${nm}, ${how}. Bleibt etwa ${nd} Tage im Gasthaus.`);press('Besuch im Gasthaus',`${nm}, ${how}, macht einige Tage Rast im Dorf.`)}
 if(!window.NOSAVE&&Math.abs(gNow()-g)<3)toast(w.m?`Ein Kaufmann ist angekommen: ${w.p.first} ${w.p.sur}.`:`Ein Wanderer ist angekommen: ${w.p.first} ${w.p.sur}.`)}}
{const o=daily;daily=function(...a){const r=o.apply(this,a);try{wandSpawn(a[0]);wandAnnounce((a[0]+1)*24)}catch(e){}return r}}
setInterval(()=>{try{if(S&&!window.VISIT)wandAnnounce(gNow())}catch(e){}},5000);
// Kaufleute: Gewerbe, die verkaufen, machen mehr
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m||!hbSells(b))return r;const g=WXG!=null?WXG:S.simGh!=null&&dow!=null?S.simGh:gNow();if(merchantHere(g)){r.m*=1.15;r.f.push('Kaufmann zu Gast: +15 %')}return r}}
// ---------- Wege der Gäste ----------
const WRC=new Map();
const edgeD=(x,y)=>Math.min(x-GX0,y-GY0,GX0+GW-1-x,GY0+GH-1-y);
// Über Land: vom Gasthaus zum Kartenrand, nur über Land (Wasser nur über Brücken, keine Felswände, keine Gebäude).
// Wege sind am billigsten, Gelände geht auch (der Wanderer kommt aus dem Wald). Fehlt die Brücke, kommt er von einer anderen Seite.
function landRoute(inn){const k='L'+inn.id+':'+netVer+':'+GX0+','+GY0+','+GW+','+GH;if(WRC.has(k))return WRC.get(k);if(WRC.size>80)WRC.clear();const s=ix(inn.ent[0],inn.ent[1]);
 const dist=new Map([[s,0]]),prev=new Map([[s,-1]]),H=[[0,s]];let end=null,it=0;
 while(H.length&&it++<20000){let bi=0;for(let q=1;q<H.length;q++)if(H[q][0]<H[bi][0])bi=q;const[d,c]=H[bi];H[bi]=H[H.length-1];H.pop();if(d>dist.get(c))continue;const x=tX(c),y=tY(c);if(edgeD(x,y)===0){end=c;break}
  for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(!walkable(n)&&!passable(nx,ny))continue;const w=walkable(n)?1:TREE[n]?5:3;if(d+w<(dist.has(n)?dist.get(n):1e9)){dist.set(n,d+w);prev.set(n,c);H.push([d+w,n])}}}
 if(end==null){WRC.set(k,null);return null}const p=[];for(let c=end;c!==-1;c=prev.get(c))p.push([tX(c)+.5,tY(c)+.5]);
 const ex=tX(end),ey=tY(end),dx=ex===GX0?-1:ex===GX0+GW-1?1:0,dy=dx?0:ey===GY0?-1:1;p.unshift([ex+.5+dx*1.5,ey+.5+dy*1.5]);WRC.set(k,p);return p}
// Übers Wasser: vom Anleger bis zum Kartenrand (beim Steg aufs Meer, beim Flusshafen den Fluss hinab)
function waterRoute(dock,pt){const k='W'+dock.id+':'+GX0+','+GY0+','+GW+','+GH;if(WRC.has(k))return WRC.get(k);let s=null;for(let r=0;r<=2&&s==null;r++)for(let j=-r;j<=r&&s==null;j++)for(let i=-r;i<=r;i++){const x=Math.floor(pt[0])+i,y=Math.floor(pt[1])+j;if(inMap(x,y)&&WET(ix(x,y))){s=ix(x,y);break}}
 if(s==null){WRC.set(k,null);return null}const prev=new Map([[s,-1]]),q=[s];let best=null,bs=-1;
 for(let i=0;i<q.length&&prev.size<7000;i++){const c=q[i];if(edgeD(tX(c),tY(c))===0){const sc=TT[c]===4?2:1;if(sc>bs){bs=sc;best=c;if(sc===2)break}}const x=tX(c),y=tY(c);for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev.has(n)||!WET(n))continue;prev.set(n,c);q.push(n)}}
 if(best==null){WRC.set(k,null);return null}const p=[];for(let c=best;c!==-1;c=prev.get(c))p.push([tX(c)+.5,tY(c)+.5]);const ex=tX(best),ey=tY(best),dx=ex===GX0?-1:ex===GX0+GW-1?1:0,dy=dx?0:ey===GY0?-1:1;for(let m=1;m<=4;m++)p.unshift([ex+.5+dx*m,ey+.5+dy*m]);p.push(pt);WRC.set(k,p);return p}
function dockPt(w){const d=byId(w.dock);if(!d)return null;if(w.via==='steg')return berthPos(d,guestBerthK(d));const gs=gshedOf(d);return gs?[gs.x+.5,gs.y+.5]:hbCenter(d)}
function tilesPath(a,b){const p=bfs([Math.floor(a[0]),Math.floor(a[1])],[Math.floor(b[0]),Math.floor(b[1])]);return[a,...p.map(q=>[q[0]+.5,q[1]+.5])]}
// Ausflüge tagsüber: zum Dorfplatz, zur Kirche, zu einem Laden oder ans Wasser; Kaufleute stehen am Dorfplatz
function wandSights(w,inn){const out=[],pz=plazaB();if(pz)out.push(plazaSpot(pz,w.id+50,3));for(const b of S.b){if(!built(b)||!b.ent||b===inn)continue;if(b.type==='kirche'||hbSells(b)||b.type==='steg'||b.type==='leuchtturm'||b.type==='friedhof')out.push(b.ent)}return out}
function wandDayPath(w,inn,day,k){const key='D'+w.id+':'+day+':'+k+':'+netVer;if(WRC.has(key))return WRC.get(key);const pz=plazaB();let tgt;
 if(w.m&&pz)tgt=plazaSpot(pz,w.id+9,day);else{const sl=wandSights(w,inn);if(!sl.length){WRC.set(key,null);return null}tgt=sl[Math.floor(hsh(w.id*7+k,day)*sl.length)]}
 const p=tilesPath([inn.ent[0]+.5,inn.ent[1]+.5],[tgt[0]+.5,tgt[1]+.5]);WRC.set(key,p);return p}
// Wo ist der Gast gerade? null = nicht zu sehen (im Gasthaus oder weg)
function wandPos(w,g){const inn=byId(w.inn);if(!inn||!inn.ent||g<w.a0||g>=w.d1)return null;const ie=[inn.ent[0]+.5,inn.ent[1]+.5];
 const travel=(t0,t1,back)=>{const f=(g-t0)/(t1-t0);if(w.via==='land'){const p=landRoute(inn);if(!p)return null;return{pos:alongPath(p,back?1-f:f),mv:1}}
  const dp=dockPt(w),dk=byId(w.dock);if(!dp||!dk)return null;let wr;if(w.via==='hafen'){const hp=hbPath(dk);wr=hp?[...hp].reverse().concat([dp]):null}else wr=waterRoute(dk,dp);const half=.55;
  if(!back){if(f<half)return wr?{pos:alongPath(wr,f/half),boat:1}:null;return{pos:alongPath(tilesPath(dp,ie),(f-half)/(1-half)),mv:1}}
  if(f<1-half)return{pos:alongPath(tilesPath(dp,ie),1-f/(1-half)),mv:1};return wr?{pos:alongPath(wr,1-(f-(1-half))/half),boat:1}:null};
 if(g<w.arr)return travel(w.a0,w.arr,false);if(g>=w.dep)return travel(w.dep,w.d1,true);
 const day=Math.floor(g/24),h=g%24;if(badWx(g)||day===Math.floor(w.arr/24))return null;
 const win=w.m?[[9,16.5]]:[[9.5,12],[14,17]];for(let k=0;k<win.length;k++){const[a,b]=win[k];if(h<a||h>=b)continue;if(hsh(w.id*3+k,day)<.15)return null;const p=wandDayPath(w,inn,day,k);if(!p)return null;const L=pathLen(p),tw=Math.min((b-a)*.3,L/1.6/3+.15),f=h<a+tw?(h-a)/tw:h>=b-tw?1-(h-(b-tw))/tw:1;
  if(f>=1){const j=hsh(w.id,day*5+Math.floor(h*2));const e=p[p.length-1];return{pos:[e[0]+(j-.5)*.5,e[1]+(hsh(day,w.id)-.5)*.5],mv:0,stand:1}}return{pos:alongPath(p,f),mv:1}}
 return null}
// Gastboot am Anleger, solange der Gast da ist (beim Steg sichtbar, beim Flusshafen im Gästeschuppen)
function wandObs(ob,t,vis){const g=gNow();for(const w of S.wand||[]){const r=wandPos(w,g);
  if(w.via==='steg'&&g>=w.arr-.7&&g<w.dep+.7&&(!r||!r.boat)){const st=byId(w.dock);if(st){const bp=berthPos(st,guestBerthK(st));if(!vis||vis(bp[0],bp[1],60)){const c=W2(...bp);ob.push([bp[0]+bp[1],()=>drawRentBoat(ctx,c[0],c[1],t,w.id,0)])}}}
  if(!r)continue;const[x,y]=r.pos;if(vis&&!vis(x,y,40))continue;const c=W2(x,y),P=w.p;P.wtxt=w.m?`${P.first} ${P.sur} · ${tr('Kaufmann aus')} ${w.from}`:`${P.first} ${P.sur} · ${tr('auf Wanderschaft, aus')} ${w.from}`;
  if(r.boat){ob.push([x+y,()=>w.via==='hafen'?drawRiverBoat(ctx,c[0],c[1],t,w.id,1):drawRentBoat(ctx,c[0],c[1],t,w.id,1)]);continue}
  ob.push([x+y-1,()=>{if(w.m&&r.stand){pf(ctx,[[c[0]+8,c[1]-2],[c[0]+20,c[1]+4],[c[0]+14,c[1]+7],[c[0]+2,c[1]+1]],'#a8784e');ctx.fillStyle='#e8c25a';ctx.fillRect(c[0]+7,c[1]-4,4,3);ctx.fillStyle='#c4442e';ctx.fillRect(c[0]+12,c[1]-2,4,3)}
   person(ctx,P,c[0],c[1],1,r.stand?'chat':null,t,!!r.mv,w.id,true);if(!w.m)ln(ctx,[c[0]-6,c[1]-20],[c[0]-8,c[1]+1],'#7a4b2e',LW*1.3);else{ctx.fillStyle='#8a6440';ctx.fillRect(c[0]-9,c[1]-19,5,8)}const s=w2s(c[0],c[1]);PHIT.push({p:P,x:s[0],y:s[1]})}])}
 // Gästeanleger am Steg markieren
 for(const st of stegsAll()){const bp=berthPos(st,guestBerthK(st)),n=stegN(),q=[bp[0]-n[0]*.35,bp[1]-n[1]*.35];if(vis&&!vis(q[0],q[1],60))continue;const c=W2(...q);ob.push([q[0]+q[1]+.1,()=>{ln(ctx,c,[c[0],c[1]-20],OUT,LW*2.2);ln(ctx,c,[c[0],c[1]-20],'#8a5236',LW);pf(ctx,[[c[0],c[1]-20],[c[0]+9,c[1]-17],[c[0],c[1]-14]],'#2f6f8f')}])}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{wandObs(ob,t,vis)}catch(e){}}}
