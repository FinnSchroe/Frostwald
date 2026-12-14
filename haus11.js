// ===== 6.05 (Finn): Wanderer sind tagsüber im Dorf unterwegs =====
// Vormittags und nachmittags je ein Ausflug mit ein bis zwei Stationen: über den Markt bummeln, in einen Laden gehen (dann sieht man sie dort als Kundschaft), Kirche, Steg usw. anschauen.
// Im Gasthaus: Frühstück und Mittag in der Gaststube, abends auch, nachts im Bett, sonst in der Kammer. Bei schlechtem Wetter eher in der Gaststube.
const WSHOPS=['kraemer','apotheke','baecker','post','toepfer','imker','weberei','raeucherei','schreiner','fischer'],WSIGHTT=['kirche','steg','leuchtturm','friedhof','muehle','schmiede','hafenschenke'];
const WOUT=[[9.2,12],[13.6,17.4]],WPLC=new Map();
function wandPlan(w,inn,day,k){const key=w.id+':'+day+':'+k+':'+netVer+':'+S.b.length;if(WPLC.has(key))return WPLC.get(key);let res=null;try{
 const pz=plazaB(),shops=S.b.filter(b=>WSHOPS.includes(b.type)&&built(b)&&b.ent&&workers(b).length>0),sights=S.b.filter(b=>WSIGHTT.includes(b.type)&&built(b)&&b.ent&&b!==inn),H=x=>hsh(w.id*17+k*5+x,day);
 const st=[];if(pz&&H(1)<.65)st.push({pt:plazaSpot(pz,w.id+k*13,day),kind:'markt'});else if(sights.length){const b=sights[Math.floor(H(2)*sights.length)];st.push({pt:b.ent,kind:'sight',b})}else if(pz)st.push({pt:plazaSpot(pz,w.id+k*13,day),kind:'markt'});
 if(shops.length&&H(3)<.8){const b=shops[Math.floor(H(4)*shops.length)];st.push({pt:b.ent,kind:'shop',b})}else if(sights.length){const b=sights[Math.floor(H(5)*sights.length)];if(!st.some(x=>x.b===b))st.push({pt:b.ent,kind:'sight',b})}
 if(H(6)<.5)st.reverse();{const extra=[...shops.filter(b=>!st.some(x=>x.b===b)).map(b=>({pt:b.ent,kind:'shop',b})),...sights.filter(b=>!st.some(x=>x.b===b)).map(b=>({pt:b.ent,kind:'sight',b}))];if(extra.length&&H(7)<.7)st.push(extra[Math.floor(H(8)*extra.length)])}if(!st.length){WPLC.set(key,null);return null}
 const C=q=>[q[0]+.5,q[1]+.5],ie=C(inn.ent),mk=n=>{const pts=[ie,...st.slice(0,n).map(x=>C(x.pt)),ie],legs=[];for(let i=0;i<pts.length-1;i++){const p=tilesPath(pts[i],pts[i+1]);if(!p||p.length<2)return null;legs.push(p)}return legs};
 let n=st.length,legs=mk(n);if(!legs&&n>1){n=1;legs=mk(1)}if(legs){const T=legs.map(p=>pathLen(p)/(1.2*GHMS/1000)+.01);res={st:st.slice(0,n),legs,T}}}catch(e){res=null}if(WPLC.size>400)WPLC.clear();WPLC.set(key,res);return res}
function wandWhere(w,g,bad){const h=g%24,day=Math.floor(g/24);if(h<7.5||h>=21.5)return'bed';if(h<8.8||(h>=12&&h<13.4)||h>=18)return'stube';if(bad)return hsh(w.id,day*24+Math.floor(h))<.7?'stube':'room';return'room'}
const WPOS0=wandPos;
function wandState(w,g){if(w.m||g<w.arr||g>=w.dep){const r=WPOS0(w,g);if(r)return r;return wandIn(w,g)?{in:'inn',where:wandWhere(w,g,badWx(g))}:null}
 const inn=byId(w.inn);if(!inn||!inn.ent)return null;const day=Math.floor(g/24),h=g%24,bad=badWx(g),EN=LANG==='en';
 if(!bad)for(let k=0;k<WOUT.length;k++){let[a,b]=WOUT[k];if(Math.floor(w.arr/24)===day)a=Math.max(a,w.arr%24+.6);if(Math.floor(w.dep/24)===day&&w.dep%24<b+.3)continue;if(b-a<1.2||h<a||h>=b)continue;if(hsh(w.id*3+k,day)<.1)break;
  const P=wandPlan(w,inn,day,k);if(!P)break;const nS=P.st.length,sumT=P.T.reduce((x,y)=>x+y,0),dw=(b-a-sumT)/nS;if(dw<.25)break;let r=h-a;
  for(let i=0;i<=nS;i++){if(r<P.T[i]){const back=i===nS;return{pos:alongPath(P.legs[i],r/P.T[i]),mv:1,txt:back?(EN?'is walking back to the inn':'geht zurück zum Gasthaus'):(EN?'is out exploring the village':'schaut sich im Dorf um')}}r-=P.T[i];if(i===nS)break;
   const S2=P.st[i];if(r<dw){const j=hsh(w.id,day*5+i),j2=hsh(day,w.id+i);
    if(S2.kind==='markt'){const pz=plazaB();if(pz){const sg=.3,ix0=Math.floor(r/sg),fr=(r-ix0*sg)/sg,sp=n=>{if(n<0)return[S2.pt[0]+.5,S2.pt[1]+.5];const q=plazaSpot(pz,w.id+n*7+i*31,day);return[q[0]+.5+(hsh(w.id+n,day)-.5)*.5,q[1]+.5+(hsh(day+n,w.id)-.5)*.5]},p0=sp(ix0-1),p1=sp(ix0);
     if(fr<.12){const u=fr/.12;return{pos:[p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u],mv:1,txt:EN?'is strolling across the market':'bummelt über den Markt'}}return{pos:p1,mv:0,stand:1,txt:S.fest&&S.fest.id==='markttag'&&festActive()?(EN?'is shopping at the market stalls':'kauft an den Marktständen ein'):(EN?'is strolling across the market':'bummelt über den Markt')}}}
    if(S2.kind==='shop'&&r<Math.min(.7,dw*.6))return{in:'shop',b:S2.b};
    const sg=.3,ix0=Math.floor(r/sg),fr=(r-ix0*sg)/sg,sp=n=>{const ox=(hsh(w.id+n*3,day+i)-.5)*2.2,oy=(hsh(day+n*5,w.id+i)-.5)*2.2,x=S2.pt[0]+.5+ox,y=S2.pt[1]+.5+oy;return n>=0&&inMap(Math.floor(x),Math.floor(y))&&walkable(ix(Math.floor(x),Math.floor(y)))?[x,y]:[S2.pt[0]+.5+(j-.5)*.5,S2.pt[1]+.5+(j2-.5)*.5]},p0=sp(ix0-1),p1=sp(ix0),u=fr<.12?fr/.12:1;
    const e=[p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u],nm=S2.b?DB(S2.b).n:'';return{pos:e,mv:u<1?1:0,stand:u<1?0:1,txt:S2.kind==='markt'?(EN?'is strolling across the market':'bummelt über den Markt'):S2.kind==='shop'?(EN?`looks at the window of the ${tr(nm)}`:`schaut sich die Auslage ${(RDF[S2.b.type]||/(ei|ung|e)$/.test(nm))?'der':'vom'} ${nm} an`):(EN?`is looking around at the ${tr(nm)}`:`schaut sich ${(RDF[S2.b.type]||/(ei|ung|e)$/.test(nm))?'bei der':'beim'} ${nm} um`)}}r-=dw}}
 return{in:'inn',where:wandWhere(w,g,bad)}}
wandPos=function(w,g){const s=wandState(w,g);return s&&s.pos?s:null};
// Wanderer im Laden: stehen als Kundschaft vor der Theke
function wandShopDraw(c,R,u,b,t,add,ci){const g=gNow();for(const w of S.wand||[]){const s=wandState(w,g);if(!s||s.in!=='shop'||s.b!==b)continue;const C=CUST[b.type]||[[2.2,4.2],[3.2,4.3],[4.2,4.2]],q0=C[ci++%C.length],q=R(q0[0],q0[1],0);RHIT.push({p:w.p,x:q[0],y:q[1]-u});add(q0[0]+q0[1],()=>person(c,w.p,q[0],q[1],u/13,'chat',t,false,0,true))}}
// ===== 6.05 (Finn): Kinder, die mit zur Arbeit der Eltern kommen =====
// Statt „ist unterwegs“ oder „ist in der Kirche“: wird abgeholt, begleitet Mama/Papa, wartet im Betrieb auf den Feierabend.
function kidAdult(p,jid){const hm=byId(p.home);if(!hm)return null;const ad=aptMem(hm,p.apt||0).filter(q=>!q.kid&&!isTeen(q));return ad.find(q=>q.job===jid)||ad.find(q=>{const a=A.get(q.id);return a&&a.key==='w'+jid})||null}
const inArt=b=>{const n=DB(b).n;return(RDF[b.type]||/(ei|ung|e)$/.test(n)?'in der ':'im ')+n};
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id);if(!p.kid&&!isTeen(p)&&a&&typeof a.key==='string'&&a.key[0]==='w'&&a.path&&a.path.length>1&&!a.hide){const hm=byId(p.home),kk=hm&&aptMem(hm,p.apt||0).filter(x=>{if(!x.kid)return false;const b2=A.get(x.id);return b2&&!b2.hide&&b2.key==='kj'+a.key.slice(1)&&Math.hypot(b2.x-a.x,b2.y-a.y)<3});if(kk&&kk.length)return LANG==='en'?`walks to work with ${kk.map(x=>x.first).join(' and ')}`:`geht mit ${kk.map(x=>x.first).join(' und ')} zur Arbeit`}
 if(p.kid&&a&&typeof a.key==='string'){const k=a.key,EN=LANG==='en',mv=a.path&&a.path.length>1,g=gNow(),h=g%24;
 if(k.startsWith('kj')){const jb=byId(+k.slice(2));if(jb){const q=kidAdult(p,jb.id),nm=q?q.first:(EN?'a parent':'Mama oder Papa'),W=typeof instWin==='function'?instWin(p,g):null;
  if(mv){const qa=q&&A.get(q.id),tog=qa&&!qa.hide&&Math.hypot(qa.x-a.x,qa.y-a.y)<3;return EN?(tog?`walks to work with ${nm}`:`is on the way to ${nm} at work`):(tog?`begleitet ${nm} zur Arbeit`:`ist auf dem Weg zu ${nm} in den Betrieb`)}
  const am=W&&W.early&&h<W.s;if(!W)return EN?`is with ${nm} at work (${tr(DB(jb).n)})`:`ist mit ${nm} bei der Arbeit, ${inArt(jb)}`;
  return am?(EN?`waits with ${nm} at work until the ${W.inst.type==='schule'?'school':'kindergarten'} opens`:`wartet bei ${nm} ${inArt(jb)}, bis ${W.inst.type==='schule'?'die Schule':'der Kindergarten'} aufmacht`):(EN?`waits at work until ${nm} is finished`:`wartet ${inArt(jb)}, bis ${nm} Feierabend hat`)}}
 if(k.startsWith('ab')||k.startsWith('br')){const W=typeof instWin==='function'?instWin(p,g):null,q=W&&(k.startsWith('ab')?W.pick:W.bring);if(q){const i=byId(+k.slice(2)),kg=i&&i.type==='kindergarten';return k.startsWith('ab')?(EN?`is being picked up by ${q.first}`:`wird von ${q.first} abgeholt`):(EN?`is being taken to ${kg?'kindergarten':'school'} by ${q.first}`:`wird von ${q.first} ${kg?'in den Kindergarten':'zur Schule'} gebracht`)}}
 if(mv&&k==='h'+p.home){const hm=byId(p.home),q=hm&&aptMem(hm,p.apt||0).find(x=>{if(x.kid||isTeen(x))return false;const b2=A.get(x.id);return b2&&!b2.hide&&b2.key===k&&Math.hypot(b2.x-a.x,b2.y-a.y)<3});if(q)return EN?`walks home with ${q.first}`:`geht mit ${q.first} nach Hause`}}}catch(e){}return o(p)}}
// Kind und Elternteil auf dem Weg zur Arbeit: Das Kind übernimmt den Weg des Elternteils und läuft direkt daneben
{const o=updAgents;updAgents=function(dt,g){o(dt,g);try{const day=Math.floor(g/24);for(const p of S.p){if(!p.kid)continue;const a=A.get(p.id);if(!a||a.hide||!a.path.length||typeof a.key!=='string'||!a.key.startsWith('kj')||a.jn===day+':'+a.key)continue;const wk='w'+a.key.slice(2),hm=byId(p.home);if(!hm)continue;
 const q=aptMem(hm,p.apt||0).map(x=>!x.kid&&A.get(x.id)).find(b=>b&&b.key===wk&&!b.hide&&b.path.length&&Math.hypot(b.x-a.x,b.y-a.y)<5);if(!q)continue;const d=Math.hypot(q.x-a.x,q.y-a.y);if(d<1.2){a.path=q.path.map(w=>[w[0],w[1]]);a.x=q.x+.12;a.y=q.y+.12;a.tx=q.tx;a.ty=q.ty}else{const pre=bfs([a.tx,a.ty],[q.tx,q.ty]);a.path=pre.concat(q.path.map(w=>[w[0],w[1]]))}a.jn=day+':'+a.key;a.jq=q}
 // aufholen: läuft das Kind hinterher, geht es kurz etwas schneller
 for(const p of S.p){if(!p.kid)continue;const a=A.get(p.id);if(!a||!a.jq||a.hide||!a.path.length||typeof a.key!=='string'||!a.key.startsWith('kj')){if(a&&a.jq&&(a.hide||!a.path.length))a.jq=null;continue}const q=a.jq;if(q.hide||!q.path.length||a.path.length<=q.path.length)continue;const w=a.path[0],gx=w[0]+.5,gy=w[1]+.5,dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy),st=.7*dt;if(d>st){a.x+=dx/d*st;a.y+=dy/d*st}}}catch(e){}}}
// ===== 6.06 (Finn): Markttag ist kein Fest =====
// Je Betrieb mit zurückgelegter Ware ein Stand, dahinter steht jemand aus dem Betrieb und verkauft. Wer gerade Zeit hat (nicht bei der Arbeit, nicht in Kindergarten oder Schule), geht einkaufen: ein paar Stände nacheinander, dann wieder heim.
function mktStallPos(i){const pz=plazaB();if(!pz||typeof plazaLayout!=='function')return null;const q=plazaLayout(pz).pos.get('st'+i);return q?[pz.x+1.5+q[0],pz.y+1.5+q[1]]:null}
function mktSeller(b){return workers(b).filter(p=>!p.sick&&!p.kid).sort((x,y)=>x.id-y.id)[0]||null}
const MKTBUSY=k=>/^(w|kg|sc|hp|kj|ab|br|t\d|fz|wk)/.test(k);
{const o=targetOf;targetOf=function(p,g){const base=o(p,g);try{if(S.fest&&S.fest.id==='markttag'&&festActive()&&!p.sick){const sel=S.fest.sel||[],h=g%24;if(h<7||h>=22)return base;
 for(let i=0;i<sel.length;i++){const b=byId(sel[i]);if(b&&mktSeller(b)===p){const q=mktStallPos(i);if(q){const x=q[0],y=q[1]-.34;return{key:'ms'+i,tile:[Math.floor(x),Math.floor(y)],roam:[[x,y]],exact:true,anim:'work'}}}}
 if(p.kid&&ageOf(p)<12||!sel.length)return base;const k=String(base.key||'');if(MKTBUSY(k))return base;
 const st=S.fest.until-4,u=S.fest.until|0;if(hsh(p.id,u)>.5)return base;const t0=st+.15+hsh(p.id,u+7)*2.9,t1=t0+.55+hsh(p.id,u+9)*.35;if(g<t0||g>=t1)return base;
 const n=Math.max(sel.length,mktNSt()),j=(Math.floor((g-t0)/.18)+p.id)%n,q=mktStallPos(j);if(!q)return base;const x=q[0]+(hsh(p.id,j)-.5)*.34,y=q[1]+.38+hsh(j,p.id)*.12;return{key:'mk'+j,tile:[Math.floor(x),Math.floor(y)],roam:[[x,y]],exact:true,anim:'chat'}}}catch(e){}return base}}
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id),k=a&&typeof a.key==='string'?a.key:'';if(S.fest&&S.fest.id==='markttag'&&(k.startsWith('ms')||k.startsWith('mk'))){const b=byId((S.fest.sel||[])[+k.slice(2)]),n=b?DB(b).n:'',EN=LANG==='en',mv=a.path&&a.path.length>1;
 if(k.startsWith('ms'))return mv?(EN?'is walking to the market stall':'geht zum Marktstand'):(EN?`sells goods from the ${tr(n)} at the market`:`verkauft auf dem Markt Ware ${(RDF[b&&b.type]||/(ei|ung|e)$/.test(n))?'der':'vom'} ${n}`);
 return mv?(EN?'is going shopping at the market':'geht auf dem Markt einkaufen'):(EN?`is shopping at the ${tr(n)} stall`:`kauft am Stand ${(RDF[b&&b.type]||/(ei|ung|e)$/.test(n))?'der':'vom'} ${n} ein`)}}catch(e){}return o(p)}}
// Stände zeigen die Ware des Betriebs
const MKTG={baecker:['loaf','#c98a4a','#e0a860'],muehle:['sack','#efe6d2','#e0d4b8'],imker:['jar','#e8a81e','#f2c14a'],fischer:['fish','#9aa8b4','#b8c4cc'],fischerei:['fish','#9aa8b4','#b8c4cc'],raeucherei:['fish','#b07a3a','#c99050'],
 toepfer:['pot','#b0623a','#c98058'],weberei:['roll','#5a7ab0','#b8433a'],schreiner:['box','#a8784e','#c99a66'],saege:['box','#c99a66','#a8784e'],bootsbauer:['box','#a8784e','#8a5a38'],hof:['egg','#f6efe0','#d9733a'],ackerhof:['egg','#d9733a','#e8b84a'],
 schaefer:['roll','#efe9dc','#d8cfbc'],kraemer:['jar','#c4442e','#6a9a4a'],apotheke:['jar','#7a9ac4','#f3e9d6'],brauerei:['barrel','#8a5a38','#a8784e'],jaeger:['sack','#8a6a4a','#a07a50'],koehler:['sack','#3a3640','#55505a'],schmiede:['box','#8a8f98','#6a6f78'],papiermuehle:['roll','#f6f2e6','#e2dccb']};
{const o=marketStall;marketStall=function(c,x,y,k,lit,L){const b=S.fest&&S.fest.sel?byId(S.fest.sel[k]):null,G=b&&MKTG[b.type];if(!G)return o(c,x,y,k,lit,L);const P=isoP(x,y),cols=[['#b8433a','#f3e9d6'],['#2f6f8f','#f3e9d6'],['#3e7a52','#f3e9d6'],['#c08a1e','#f3e9d6']][k%4];
 box(c,P,-.24,-.16,.24,.16,0,10,'#c99a66','#a8784e','#8a5a38');
 for(let i=0;i<4;i++){const q=P(-.16+i*.105,-.02+(i%2)*.07,10),col=G[1+(i%2)];c.strokeStyle=OUT;c.lineWidth=LW*.6;c.fillStyle=col;
  if(G[0]==='loaf'){c.beginPath();c.ellipse(q[0],q[1]-2,3.6,2.2,0,0,7);c.fill();c.stroke();ln(c,[q[0]-1.5,q[1]-3],[q[0]+1.5,q[1]-1.8],'#8a5a30',.6)}
  else if(G[0]==='sack'){c.beginPath();c.moveTo(q[0]-2.6,q[1]);c.quadraticCurveTo(q[0]-3,q[1]-4.6,q[0],q[1]-5.2);c.quadraticCurveTo(q[0]+3,q[1]-4.6,q[0]+2.6,q[1]);c.closePath();c.fill();c.stroke()}
  else if(G[0]==='jar'||G[0]==='pot'||G[0]==='barrel'){c.beginPath();c.rect(q[0]-2,q[1]-4.8,4,4.8);c.fill();c.stroke();c.fillStyle=G[0]==='jar'?'#f3e9d6':G[0]==='pot'?mix(col,'#000000',.2):'#5a3424';c.fillRect(q[0]-2,q[1]-5.6,4,1.2)}
  else if(G[0]==='fish'){c.beginPath();c.ellipse(q[0],q[1]-1.6,3.8,1.5,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(q[0]+3.4,q[1]-1.6);c.lineTo(q[0]+5,q[1]-3);c.lineTo(q[0]+5,q[1]-.2);c.closePath();c.fill()}
  else if(G[0]==='roll'){c.beginPath();c.ellipse(q[0],q[1]-2.2,3.4,2.4,0,0,7);c.fill();c.stroke();el(c,q[0]+2.4,q[1]-2.2,.9,1.6,mix(col,'#000000',.15),false)}
  else if(G[0]==='egg'){for(let e=0;e<2;e++){c.beginPath();c.ellipse(q[0]-1.2+e*2.4,q[1]-1.8,1.3,1.7,0,0,7);c.fill();c.stroke()}}
  else{c.beginPath();c.rect(q[0]-2.4,q[1]-3.4,4.8,3.4);c.fill();c.stroke()}}
 for(const[a,bb]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]]){const p=P(a,bb,0);ln(c,p,[p[0],p[1]-24],OUT,LW*1.4);ln(c,p,[p[0],p[1]-24],'#8a5a38',LW*.7)}
 for(let i=0;i<4;i++){const u0=i/4,u1=(i+1)/4,A2=P(-.28+.56*u0,-.22,24),B2=P(-.28+.56*u1,-.22,24),C2=P(-.28+.56*u1,.22,20),D2=P(-.28+.56*u0,.22,20);pf(c,[A2,B2,C2,D2],cols[i%2])}
 if(L&&lit>.05){const q=P(0,0,18);L.push([q[0],q[1],30,lit*.6,'#ffcf6a'])}}}
WST.muehle.D=6;
// ===== 6.07 (Finn): Bauernhof – mehr drinnen, bei den Tieren =====
// Auf Hof, Ackerhof und Schäferei sind die Leute nicht mehr die ganze Arbeitszeit draußen: im Winter meist drinnen, sonst je nachdem, ob Tiere draußen sind.
// Drinnen arbeiten sie im Heu und bei den Tieren im Stall: Kühe melken, Hühner füttern, Pferde striegeln, Schafe versorgen.
const FARMT=['hof','ackerhof','schaefer'];
function farmInside(p,b,g){const h=g%24,sl=Math.floor(g/.75),an=(b.animals||[]).length,out=an&&onPasture(b,g);let pin=SEA===0?.85:out?.35:b.type==='ackerhof'&&!an?.3:.6;if(h<7.5||h>=17)pin=Math.min(.9,pin+.2);return hsh(p.id*7+b.id,sl)<pin}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(r&&r.roam&&typeof r.key==='string'&&r.key[0]==='w'){const b=byId(+r.key.slice(1));if(b&&FARMT.includes(b.type)&&farmInside(p,b,g))return{key:r.key,tile:b.ent,hide:true}}}catch(e){}return r}}
const ANIMWK={kuh:'milk',huhn:'work',pferd:'work',schaf:'work',ziege:'milk',schwein:'work'};
function wstOf(b){const B=WST[b.type];if(!FARMT.includes(b.type))return B;const an=b.animals||[];if(!an.length||onPasture(b))return B;const st=[];an.forEach((a,k)=>{if(st.length>=4||animPlace(b,k)!=='stall')return;const x0=1.3+(k%5)*1.25,y0=2.6+Math.floor(k/5)*1.5;st.push([x0+.5,y0-.45,ANIMWK[a.t]||'work'])});
 if(!st.length)return B;const r=[B[0],...st,B[1]].filter(Boolean);r.D=8;return r}
function farmDoing(p,b){const ST=wstOf(b);if(!ST||ST===WST[b.type])return null;return true}
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id);if(a&&a.hide&&typeof a.key==='string'&&a.key[0]==='w'&&!(a.path&&a.path.length)){const b=byId(+a.key.slice(1));if(b&&FARMT.includes(b.type)){const an=(b.animals||[]).filter((x,k)=>animPlace(b,k)==='stall'),EN=LANG==='en',ts=new Set(an.map(x=>x.t));
 if(an.length&&!onPasture(b)){const L=[];if(ts.has('kuh'))L.push(EN?'milks the cows':'melkt die Kühe');if(ts.has('huhn'))L.push(EN?'feeds the chickens':'füttert die Hühner');if(ts.has('pferd'))L.push(EN?'grooms the horses':'striegelt die Pferde');if(ts.has('schaf'))L.push(EN?'looks after the sheep':'versorgt die Schafe');if(!L.length)L.push(EN?'looks after the animals in the barn':'versorgt die Tiere im Stall');
  return L[(Math.floor(gNow()/.75)+p.id)%L.length]+(EN?' in the barn':' im Stall')}
 return b.type==='ackerhof'?(EN?'works in the barn, sorting seed and mending tools':'arbeitet in der Scheune, sortiert Saatgut und flickt Geräte'):(EN?'forks hay and mucks out in the barn':'gabelt Heu und mistet im Stall aus')}}}catch(e){}return o(p)}}
// ===== 6.09 (Finn): In Räumen um Tische und Bänke herumgehen statt hindurch =====
// Hindernisse als Rechtecke [x0,y0,x1,y1] (schon mit Abstand). Weg über die Ecken der Rechtecke, kürzester sichtbarer Weg (kleiner Dijkstra).
function segHitsRect(a,b,r){const e=1e-3,x0=r[0]+e,y0=r[1]+e,x1=r[2]-e,y1=r[3]-e;let t0=0,t1=1;const dx=b[0]-a[0],dy=b[1]-a[1];for(const[pp,q]of[[-dx,a[0]-x0],[dx,x1-a[0]],[-dy,a[1]-y0],[dy,y1-a[1]]]){if(Math.abs(pp)<1e-9){if(q<0)return false}else{const r2=q/pp;if(pp<0){if(r2>t1)return false;if(r2>t0)t0=r2}else{if(r2<t0)return false;if(r2<t1)t1=r2}}}return t0<t1}
const inRect=(p,r)=>p[0]>r[0]&&p[0]<r[2]&&p[1]>r[1]&&p[1]<r[3];
