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
const RRC=new Map();
function roomRoute(a,b,rects){const key=a.join()+'|'+b.join()+'|'+rects.map(r=>r.join()).join(';');if(RRC.has(key))return RRC.get(key);const R2=rects.filter(r=>!inRect(a,r)&&!inRect(b,r)),vis=(p,q)=>!R2.some(r=>segHitsRect(p,q,r));let res;
 if(vis(a,b))res=[a,b];else{const N=[a,b];for(const r of R2)for(const c of[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]])if(!R2.some(o=>inRect(c,o)))N.push(c);const D=N.map(()=>1e9),P=N.map(()=>-1),done=N.map(()=>false);D[0]=0;
  for(;;){let i=-1;for(let k=0;k<N.length;k++)if(!done[k]&&(i<0||D[k]<D[i]))i=k;if(i<0||D[i]>=1e9||i===1)break;done[i]=true;for(let k=0;k<N.length;k++)if(!done[k]&&vis(N[i],N[k])){const d=D[i]+Math.hypot(N[k][0]-N[i][0],N[k][1]-N[i][1]);if(d<D[k]){D[k]=d;P[k]=i}}}
  if(D[1]>=1e9)res=[a,b];else{res=[];for(let i=1;i>=0;i=P[i])res.unshift(N[i]);}}
 if(RRC.size>300)RRC.clear();RRC.set(key,res);return res}
const polyLen=P=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L};
function polyAt(P,d){for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=l||i===P.length-1){const u=l?Math.min(1,d/l):1;return[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]}d-=l}return P[P.length-1]}
// Rundgang mit Verweilen an Wegpunkten [x,y,dauer,...], Wege um die Hindernisse; liefert {x,y,mv,i}
function roundWalk(WP,rects,T,sp){const seg=[];let tot=0;for(let i=0;i<WP.length;i++){const a=WP[i],b=WP[(i+1)%WP.length],P=roomRoute([a[0],a[1]],[b[0],b[1]],rects),tr=polyLen(P)/sp;seg.push({a,P,t0:tot,dw:a[2],tr});tot+=a[2]+tr}
 const q=((T%tot)+tot)%tot;for(let i=0;i<seg.length;i++){const o=seg[i];if(q<o.t0+o.dw)return{x:o.a[0],y:o.a[1],mv:false,i};if(q<o.t0+o.dw+o.tr){const p=polyAt(o.P,(q-o.t0-o.dw)*sp);return{x:p[0],y:p[1],mv:true,i}}}return{x:WP[0][0],y:WP[0][1],mv:false,i:0}}
// Kindergarten: langer Tisch mit Hockern vorn und hinten, Bauecke, Ringelreihen-Kreis
const KGOBS=[[1.38,1.25,7.82,3.9],[2.85,4.75,4.35,6.05],[4.95,4.6,6.85,6.1]];
// Schule: zwei Pultreihen mit Bänken davor
const SCOBS=[[.8,2.1,7.8,3.5],[.8,4.1,7.8,5.5]];
function schoolTeacher(T){return roundWalk([[5.2,1.3,8],[1.6,3.8,4],[4.4,3.8,4],[6.9,5.8,4],[3.2,5.8,4]],SCOBS,T,.8)}
// ===== 6.09 (Finn): Wer krank ist, bleibt zu Hause =====
// Keine Unternehmungen, Treffen, Ausflüge oder Besorgungen mehr. Ausnahmen: Kinder, die bei Nachbarn betreut werden (v…), und der eigene Gang zu Apotheke oder Arzt (Fokusfrage).
function sickMedErr(p,g){try{const e=errPlan(Math.floor(g/24)).map.get(p.id);return e&&e.kind==='ms'?e:null}catch(er){return null}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(!p.sick||!r)return r;const k=typeof r.key==='string'?r.key:'';if(/^h\d/.test(k)||k==='x')return r;if(/^v\d/.test(k)&&r.hide)return r;if(/^s[hw]\d/.test(k)&&sickMedErr(p,g))return r;
 const home=byId(p.home);if(home&&home.ent&&built(home))return{key:'h'+home.id,tile:home.ent,hide:true}}catch(e){}return r}}
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id);if(p.sick&&a&&typeof a.key==='string'&&/^s[hw]\d/.test(a.key)){const b=byId(+a.key.slice(2)),EN=LANG==='en',n=b?DB(b).n:'';return a.key[1]==='h'?(EN?`is ill and getting help at the ${tr(n)}`:`ist krank und holt sich Hilfe ${b&&inArt(b).startsWith('in der')?'in der':'im'} ${n}`):(EN?`is ill and walking to the ${tr(n)}`:`geht krank zum Gewerbe ${n}`.replace('zum Gewerbe ',(RDF[b&&b.type]||/(ei|ung|e)$/.test(n))?'zur ':'zum '))}}catch(e){}return o(p)}}
// Fokusperson krank: Sozialfragen ruhen, dafür eine Frage, was sie gegen die Krankheit tut (zwei zufällige Möglichkeiten plus Ausruhen)
const FSOC=new Set(['friend','love','treat','help','trip','fight','side','gossip','leisure']);
Object.assign(FOKO,{apo_s:['Selbst zur Apotheke gehen und Arznei holen','Go to the pharmacy for medicine',4,'shop:apotheke'],arzt_s:['Zum Arzt gehen','See the doctor',6,'shop:arzt'],holen:['Arznei aus der Apotheke holen lassen','Have medicine fetched from the pharmacy',5,'shop:apotheke'],
 suppe:['Die Familie um Hühnersuppe bitten','Ask the family for chicken soup',0,null],wickel:['Kräutertee und Wadenwickel','Herbal tea and cold compresses',0,null],brief:['Im Bett Briefe an Freunde schreiben','Write letters to friends from bed',0,null],schlaf:['Viel schlafen und ausruhen','Sleep and rest a lot',0,null]});
FOKDEF.selfsick='schlaf';
const SSF={apo_s:.35,arzt_s:.45,holen:.3,suppe:.15,wickel:.12,brief:.05,schlaf:.1},SSSAT={apo_s:2,arzt_s:3,holen:3,suppe:4,wickel:2,brief:4,schlaf:1};
const sickHelper=p=>fokHH(p).filter(q=>q!==p&&!q.kid&&!isTeen(q)&&!q.sick).sort((a,b)=>a.id-b.id)[0]||null;
function selfSickOpts(p){const ok=k=>{if(k==='suppe'||k==='holen')if(!sickHelper(p))return false;const I=fokOptInfo(k,p);return I&&I.ok};const pool=['apo_s','arzt_s','holen','suppe','wickel','brief'].filter(ok);
 const D=fokDay(),pk=pool.sort((a,b)=>hsh(p.id*31+a.length*7+a.charCodeAt(0),D)-hsh(p.id*31+b.length*7+b.charCodeAt(0),D)).slice(0,2);return[...pk,'schlaf'].map(k=>({k}))}
{const o=fokAdd;fokAdd=function(d){try{const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t))return false}catch(e){}return o(d)}}
{const o=fokGen;fokGen=function(){try{const F=fokS(),D=fokDay(),g=fokGh();for(const x of F.sl){const p=fokP(x.pid);if(!p||p.kid||!p.sick||F.q.length>=FOKMAX)continue;if(p.sick.until-g<10||F.q.some(d=>d.t==='selfsick'&&d.pid===p.id)||(p.fokSelf||-9)>=D-1)continue;
  if(fokAdd({t:'selfsick',pid:p.id,opts:selfSickOpts(p),dl:Math.min(p.sick.until,g+36)}))p.fokSelf=D}}catch(e){console.error(e)}return o()}}
{const o=fokQText;fokQText=function(d){if(d.t!=='selfsick')return o(d);const p=fokP(d.pid),EN=fokEN();if(!p)return'';return EN?`${p.first} is ill in bed. What helps?`:`${p.first} liegt krank im Bett. Was hilft?`}}
{const o=fokDaily;fokDaily=function(){try{const F=fokS(),g=fokGh();for(const d of F.q){const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t))d.dl=Math.max(d.dl,g+24.5)}}catch(e){}return o()}}
{const o=fokQHtml;fokQHtml=function(d){const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t)){const EN=fokEN();return`<div class="kasse"><b>${esc(p.first)}: ${esc(fokQText(d))}</b><p class="lt">${EN?`Waits until ${esc(p.first)} is well again.`:`Wartet, bis ${esc(p.first)} wieder gesund ist.`}</p></div>`}return o(d)}}
{const o=fokChoose;fokChoose=function(id,i,auto){const F=fokS(),d=F.q.find(x=>x.id===id);if(!d)return o(id,i,auto);const p=fokP(d.pid);if(p&&p.sick&&FSOC.has(d.t))return;if(d.t!=='selfsick')return o(id,i,auto);const EN=fokEN();if(!p){F.q=F.q.filter(x=>x!==d);return}
 const k=d.opts[i].k,I=fokOptInfo(k,p);if(!I||!I.ok&&!auto)return;if(I.c&&!auto&&!pay(I.c))return;F.q=F.q.filter(x=>x!==d);const act={t:'selfsick',k,pid:p.id,auto};
 if(I.mode==='shop'&&I.b){const who=k==='holen'?sickHelper(p):p;if(who){const e=fokErr(who,I.b,who===p?'ms':'m',act);fokLog(k==='holen'?(EN?`${who.first} ${fokErrTxt(e)} for ${p.first}.`:`${who.first} ${fokErrTxt(e)}, für ${p.first}.`):(EN?`${p.first} ${fokErrTxt(e)}.`:`${p.first} ${fokErrTxt(e)}.`),p.id);return}}
 fokRun(act)}}
{const o=fokRun;fokRun=function(a){if(a.t!=='selfsick')return o(a);const p=fokP(a.pid),EN=fokEN(),sfx=a.auto?(EN?' (decided by itself)':' (von selbst entschieden)'):'';if(!p)return;
 if(!p.sick){fokLog(EN?`${p.first} was already well again.`:`${p.first} war schon wieder gesund.`,p.id);return}const f=SSF[a.k]||.1,rest=p.sick.until-fokGh();p.sick.until-=Math.max(0,rest*f);fokUp(p,SSSAT[a.k]||1);
 if(a.k==='suppe'){const h=sickHelper(p);if(h)fokUp(h,1)}if(a.k==='brief')for(const id of p.friends.slice(0,3)){const q=fokP(id);if(q)fokBump(p,q,2)}
 const T={apo_s:['Die Arznei hilft, ${n} wird schneller gesund.','The medicine helps, ${n} recovers faster.'],arzt_s:['Der Arzt hat ${n} gut versorgt, ${n} wird schneller gesund.','The doctor looked after ${n} well, ${n} recovers faster.'],holen:['Mit der Arznei wird ${n} schneller gesund.','With the medicine ${n} recovers faster.'],
  suppe:['Die Hühnersuppe tut ${n} gut.','The chicken soup does ${n} good.'],wickel:['Tee und Wickel helfen ${n} ein wenig.','Tea and compresses help ${n} a little.'],brief:['${n} hat Briefe geschrieben und freut sich auf Antworten.','${n} wrote letters and looks forward to replies.'],schlaf:['${n} schläft viel und erholt sich.','${n} sleeps a lot and recovers.']}[a.k]||['${n} ruht sich aus.','${n} rests.'];
 fokLog((EN?T[1]:T[0]).split('${n}').join(p.first)+sfx,p.id)}}
// Direkte Fokus-Aktionen gehen nicht, solange die Person krank ist
{const o=fokActDo;fokActDo=function(p,k){if(p&&p.sick){toast(fokEN()?`${p.first} is ill and stays in bed.`:`${p.first} ist krank und bleibt im Bett.`);return}return o(p,k)}}
// ===== 6.09 (Finn): Lager-Übersicht auf dem Dorfplatz =====
// Dorflager mit Symbolen und Wert, je Betrieb die Rohstoffe (Füllstand), Rücklage und was für den Markt zurückliegt, mit dem Wert auf dem Markt
function resIco(k,sz){const c=(RES[k]||{}).c||'#888',d=mix(c,'#000000',.3),S2=sz||18;let g='';
 switch(k){case'holz':g=`<rect x="2" y="6" width="14" height="7" rx="3.5" fill="${c}" stroke="${d}"/><ellipse cx="14" cy="9.5" rx="2.2" ry="3.2" fill="#e8c890" stroke="${d}"/>`;break;
  case'bretter':g=`<rect x="2" y="4" width="14" height="3" fill="${c}" stroke="${d}"/><rect x="2" y="8" width="14" height="3" fill="${c}" stroke="${d}"/><rect x="2" y="12" width="14" height="3" fill="${c}" stroke="${d}"/>`;break;
  case'stein':g=`<path d="M3 14 L5 7 L10 4 L15 8 L15 14 Z" fill="${c}" stroke="${d}"/>`;break;
  case'ziegel':g=`<rect x="2" y="5" width="7" height="4" fill="${c}" stroke="${d}"/><rect x="9" y="5" width="7" height="4" fill="${c}" stroke="${d}"/><rect x="5" y="9" width="8" height="4" fill="${c}" stroke="${d}"/>`;break;
  case'eisen':g=`<path d="M2 12 L5 7 L16 7 L13 12 Z" fill="${c}" stroke="${d}"/><path d="M5 7 L7 5 L16 5 L16 7" fill="#7a8190" stroke="${d}"/>`;break;
  case'kohle':g=`<circle cx="6" cy="11" r="3.5" fill="${c}"/><circle cx="12" cy="11" r="3.2" fill="${c}"/><circle cx="9" cy="7" r="3" fill="#55505a"/>`;break;
  case'mehl':g=`<path d="M4 15 Q3 8 6 5 L12 5 Q15 8 14 15 Z" fill="#efe6d2" stroke="${d}"/><path d="M6 5 L9 3 L12 5" fill="none" stroke="${d}"/>`;break;
  case'wolle':g=`<circle cx="9" cy="9.5" r="5.5" fill="#efe9dc" stroke="${d}"/><path d="M5 8 Q9 6 13 9 M5 11 Q9 9 13 12" fill="none" stroke="${d}"/>`;break;
  case'honig':g=`<rect x="5" y="6" width="8" height="9" rx="2" fill="${c}" stroke="${d}"/><rect x="5" y="4" width="8" height="2.5" fill="#f3e9d6" stroke="${d}"/>`;break;
  case'papier':g=`<path d="M5 3 L12 3 L14 5 L14 15 L5 15 Z" fill="#f6f2e6" stroke="${d}"/><path d="M7 7 H12 M7 10 H12 M7 13 H11" stroke="${c}"/>`;break;
  default:g=`<circle cx="9" cy="9" r="5" fill="${c}" stroke="${d}"/>`}
 return`<svg width="${S2}" height="${S2}" viewBox="0 0 18 18" style="vertical-align:-4px">${g}</svg>`}
const STALLICO=`<svg width="18" height="18" viewBox="0 0 18 18" style="vertical-align:-4px"><path d="M2 7 L4 3 L14 3 L16 7 Z" fill="#b8433a" stroke="#7a2a24"/><path d="M5 3 L5 7 M9 3 L9 7 M13 3 L13 7" stroke="#f3e9d6" stroke-width="1.6"/><rect x="3" y="9" width="12" height="5" fill="#c99a66" stroke="#8a5a38"/><path d="M3 7 V16 M15 7 V16" stroke="#8a5a38"/></svg>`;
function lagerHtml(){const EN=LANG==='en',mul=mktMul(),fmt1=v=>fmt(Math.round(v*10)/10);let h=`<h3>${EN?'Village store':'Dorflager'}</h3>`;
 const ks=Object.keys(RES).filter(k=>(S.res[k]||0)>=.5);let tot=0;
 h+=ks.length?`<div class="kasse"><div style="display:flex;flex-wrap:wrap;gap:.35em .9em">${ks.map(k=>{const n=S.res[k]||0,v=n*RES[k].v;tot+=v;return`<span style="white-space:nowrap">${resIco(k)} <b>${Math.floor(n)}</b> ${EN?tr(RES[k].n):RES[k].n} <span style="opacity:.65;font-size:.9em">(${Math.round(v)} P)</span></span>`}).join('')}</div><p class="lt">${EN?`Worth about ${Math.round(tot)} points. On market day the workshops buy from here first.`:`Zusammen etwa ${Math.round(tot)} Punkte wert. Am Markttag kaufen die Betriebe zuerst hier.`}</p></div>`:`<p>${EN?'The village store is empty right now.':'Das Dorflager ist gerade leer.'}</p>`;
 const bs=S.b.filter(b=>built(b)&&!b.dec&&DB(b).kind==='work'&&(INPUT[b.type]||(b.mkt||0)>=.5||(b.resv||0)>0)).sort((a,b)=>DB(a).n.localeCompare(DB(b).n));
 const mkT=bs.reduce((s2,b)=>s2+(b.mkt||0),0);
 h+=`<h3>${EN?'Workshop stores':'Lager der Betriebe'}</h3><p class="lt">${EN?`${STALLICO} = set aside for the market. On market day these goods sell for ${Math.round((mul-1)*100)} % more.`:`${STALLICO} = für den Markt zurückgelegt. Am Markttag bringt diese Ware ${Math.round((mul-1)*100)} % mehr.`}</p>`;
 if(!bs.length)h+=`<p>${EN?'No workshop needs raw materials or sets goods aside yet.':'Noch braucht kein Betrieb Rohstoffe oder legt Ware zurück.'}</p>`;
 for(const b of bs){const I=INPUT[b.type]||{},inv=b.inv||{},rows=Object.keys(I).map(k=>{const cap=invCap(b,k),n=inv[k]||0,f=cap>0?Math.min(1,n/cap):0,col=f<.25?'#d9473e':f<.6?'#e8b84a':'#5f9f46';
   return`<div style="display:flex;align-items:center;gap:.45em;margin:.15em 0">${resIco(k)}<span style="min-width:5.2em">${EN?tr(RES[k].n):RES[k].n}</span><span style="flex:1;height:.55em;border-radius:.3em;background:rgba(0,0,0,.12);overflow:hidden"><span style="display:block;height:100%;width:${Math.round(f*100)}%;background:${col}"></span></span><span class="lt" style="min-width:4.2em;text-align:right">${fmt1(n)} / ${fmt1(cap)}</span></div>`}).join('');
  const mk=b.mkt||0,mc=typeof mktCap==='function'?mktCap(b):0,low=Object.keys(I).length&&inputAvail(b)<.35;
  h+=`<div class="kasse"><b>${esc(EN?tr(DB(b).n):DB(b).n)}</b>${low?` <span style="color:#d9473e">· ${EN?'store nearly empty':'Lager fast leer'}</span>`:''}${rows}
   <p class="lt" style="margin-top:.3em">${mk>=.5||(b.resv||0)>0?`${STALLICO} ${EN?`for the market: <b>${Math.floor(mk)}</b>${mc?` of ${Math.round(mc)}`:''} → on market day about <b>${Math.round(mk*mul)}</b> points`:`für den Markt: <b>${Math.floor(mk)}</b>${mc?` von ${Math.round(mc)}`:''} → am Markttag etwa <b>${Math.round(mk*mul)}</b> Punkte`}`:(EN?'Sets nothing aside for the market.':'Legt nichts für den Markt zurück.')}${Object.keys(I).length?` · ${EN?'savings for supplies':'Rücklage für Nachschub'} ${Math.round(b.fund||0)} P`:''}</p></div>`}
 if(mkT>=.5)h+=`<div class="kasse"><b>${STALLICO} ${EN?`All set-aside goods: ${Math.floor(mkT)} → about ${Math.round(mkT*mul)} points on market day`:`Alle zurückgelegte Ware: ${Math.floor(mkT)} → am Markttag etwa ${Math.round(mkT*mul)} Punkte`}</b><p class="lt">${EN?'Only workshops with someone to stand at the stall sell (at most 8 stalls). The estimated profit is in the Market tab.':'Verkaufen können nur Betriebe, bei denen jemand am Stand stehen kann (höchstens 8 Stände). Den geschätzten Gewinn siehst du im Tab Markt.'}</p></div>`;
 return h}
// ===== 6.10 (Finn): Rathaus =====
// Ab 250 Einwohnern im Hauptdorf, ab 180 in einem Nachbardorf. Drinnen: Amtszimmer (hier arbeitet die Bürgermeisterin oder der Bürgermeister ab dann ganztags), Ratssaal (Gemeinderatssitzungen) und Ballsaal (Empfänge).
// Als Treffpunkt ohne Freizeitbesuch (sea 0): abends kommt niemand einfach so vorbei, nur zur Sitzung oder zum Empfang.
BT.rathaus={req:['dorfplatz'],n:'Rathaus',kind:'meet',job:['Bürgermeister','Bürgermeisterin'],slots:1,staff:1,w:3,h:3,cost:1400,u:250,f:.1,c:.04,sea:[0,0,0,0],one:true,d:'Prächtiges Rathaus mit Uhrturm: Amtszimmer, Ratssaal und Ballsaal für Empfänge.'};
Object.defineProperty(BT.rathaus,'u',{get:()=>typeof isMain==='function'&&!isMain()?180:250,configurable:true});
RCOST.rathaus={stein:120,ziegel:60,bretter:40,eisen:10};
BUILDABLE.push('rathaus');
const rhB=()=>S.b.find(b=>b.type==='rathaus'&&built(b)&&!b.dec)||null;
// Aussehen: zweigeschossig, Sockel aus Stein, Säulenvorbau mit Balkon, Giebel mit Uhr, Uhrturm mit grüner Kupferhaube, Fahnen
{const o=specOf;specOf=function(c,type,v,face,t,lit,L){if(type!=='rathaus')return o(c,type,v,face,t,lit,L);
 const W='#f3ecd8',W2='#d8ccb0',ST='#cfc6b4',ST2='#b4aa96',GR='#5f9f8f',GR2='#4a8273',GO='#d9a848';
 return{f:[-1.2,-1.1,1.2,1.05],h:58,wl:W,wr:W2,pat:'stone',pl:9,rh:24,rc:'#3f5070',sh:null,cur:'#c9a24a',
  wl2:[[-1.08,-.86,11,24],[-.72,-.5,11,24],[.5,.72,11,24],[.86,1.08,11,24],[-1.08,-.86,32,44,1],[-.72,-.5,32,44,1],[-.12,.12,33,45,1],[.5,.72,32,44,1],[.86,1.08,32,44,1]],
  dl:[-.17,.17,26,'#4a2a1e'],wr2:[[-.88,-.62,11,24],[-.13,.13,11,24],[.62,.88,11,24],[-.88,-.62,32,44,1],[-.13,.13,32,44,1],[.62,.88,32,44,1]],
  post:(QL,QR,c,P)=>{const f=[-1.2,-1.1,1.2,1.05],y1=f[3],x1=f[2];
   // Gesims und Ecksteine
   ln(c,P(f[0],y1,28),P(x1,y1,28),'#fbf6ea',LW*2.2);ln(c,P(x1,f[1],28),P(x1,y1,28),'#efe6d0',LW*2.2);
   for(let z=9;z<52;z+=7){pf(c,[P(x1-.12,y1,z),P(x1,y1,z),P(x1,y1,z+4),P(x1-.12,y1,z+4)],ST2);pf(c,[P(f[0],y1,z),P(f[0]+.12,y1,z),P(f[0]+.12,y1,z+4),P(f[0],y1,z+4)],ST2)}
   // Uhrturm mitten auf dem Dach
   box(c,P,-.3,-.32,.3,.28,58,94,W,W,W2);ln(c,P(-.3,.28,76),P(.3,.28,76),'#fbf6ea',LW*1.4);
   for(const[a,bq]of[[-.18,-.04],[.04,.18]]){const q=[P(a,.28,80),P(bq,.28,80),P(bq,.28,88),P(a,.28,88)];pf(c,q,'#2b3a4a')}
   const ck=P(0,.28,68);el(c,ck[0],ck[1],6.4,6.4,'#fbfdff');el(c,ck[0],ck[1],6.4,6.4,'rgba(0,0,0,0)');const hh=(gNow()%12)/12*6.283,mm=(gNow()%1)*6.283;ln(c,ck,[ck[0]+Math.sin(hh)*3.2,ck[1]-Math.cos(hh)*3.2],OUT,LW*1.2);ln(c,ck,[ck[0]+Math.sin(mm)*4.8,ck[1]-Math.cos(mm)*4.8],OUT,LW*.8);
   pf(c,[P(-.36,.34,94),P(.36,.34,94),P(.36,.34,97),P(-.36,.34,97)],'#efe6d0');pf(c,[P(.36,-.38,94),P(.36,.34,94),P(.36,.34,97),P(.36,-.38,97)],'#d8ccb0');
   pf(c,[P(-.32,.3,97),P(.32,.3,97),P(.14,.12,110),P(-.14,.12,110)],GR);pf(c,[P(.32,-.34,97),P(.32,.3,97),P(.14,.12,110),P(.14,-.16,110)],GR2);
   pf(c,[P(-.14,.12,110),P(.14,.12,110),P(0,-.02,120)],GR);pf(c,[P(.14,-.16,110),P(.14,.12,110),P(0,-.02,120)],GR2);
   const tp=P(0,-.02,120);ln(c,tp,[tp[0],tp[1]-12],OUT,LW*1.4);el(c,tp[0],tp[1]-12,2.2,2.2,GO);const fw=Math.sin(t*2.2)*1.5;pf(c,[[tp[0],tp[1]-22],[tp[0]+9,tp[1]-20+fw],[tp[0],tp[1]-16]],'#c4442e');ln(c,[tp[0],tp[1]-12],[tp[0],tp[1]-23],OUT,LW*.9);
   if(L&&lit>.05)L.push([ck[0],ck[1],60,lit*.8]);
   // Giebel über dem Eingang mit Rundfenster
   pf(c,[P(-.5,y1+.14,55),P(.5,y1+.14,55),P(0,y1+.14,69)],W);ln(c,P(-.5,y1+.14,55),P(0,y1+.14,69),'#fbf6ea',LW*1.4);ln(c,P(.5,y1+.14,55),P(0,y1+.14,69),'#fbf6ea',LW*1.4);ln(c,P(-.5,y1+.14,55),P(.5,y1+.14,55),'#fbf6ea',LW*1.4);const ro=P(0,y1+.14,60.5);el(c,ro[0],ro[1],3.4,3.4,lit>.05?'#ffe7a0':'#8fb6dd');
   // Treppe, Säulen, Balkon mit Geländer
   box(c,P,-.55,y1,.55,y1+.42,0,2.4,ST,ST,ST2);box(c,P,-.48,y1,.48,y1+.3,2.4,4.6,ST,ST,ST2);
   for(const x of[-.44,-.22,.22,.44]){const a=P(x,y1+.3,4.6),bq=P(x,y1+.3,27);ln(c,a,bq,OUT,LW*4.4);ln(c,a,bq,'#fbf6ea',LW*3);el(c,bq[0],bq[1],3.4,1.4,'#efe6d0')}
   box(c,P,-.54,y1,.54,y1+.38,27,30,'#efe6d0',W,W2);for(let k=0;k<=8;k++){const x=-.52+k*.13,a=P(x,y1+.36,30),bq=P(x,y1+.36,34.5);ln(c,a,bq,'#fbf6ea',LW*1.3)}ln(c,P(-.54,y1+.37,34.5),P(.54,y1+.37,34.5),'#efe6d0',LW*1.8);
   // Fahnenmasten links und rechts vom Aufgang
   for(const[x,cl]of[[-.78,'#c4442e'],[.78,'#2f6f8f']]){const a=P(x,y1+.38,0),bq=P(x,y1+.38,46);ln(c,a,bq,OUT,LW*1.6);ln(c,a,bq,'#e8e2d4',LW*.8);const w=Math.sin(t*2+x*3)*1.6;pf(c,[[bq[0],bq[1]+1],[bq[0]+12,bq[1]+2+w],[bq[0]+12,bq[1]+9+w],[bq[0],bq[1]+8]],cl);pf(c,[[bq[0],bq[1]+4],[bq[0]+12,bq[1]+5+w],[bq[0]+12,bq[1]+6.5+w],[bq[0],bq[1]+5.5]],'#fbfdff',false)}
   // Laternen am Eingang
   for(const x of[-.3,.3]){const q=P(x,y1+.02,22);el(c,q[0],q[1],2.4,3,lit>.05?'#ffe7a0':'#e8e0c6');if(L&&lit>.05)L.push([q[0],q[1],60,lit])}
   sign(c,P,f,'L',[-.36,.36],47,'Rathaus','#2f3f5f','#f3e9c6')}}}}
// Die Bürgermeisterin oder der Bürgermeister arbeitet ab dem Rathaus ganztags dort (Montag bis Freitag); andere werden dort nicht eingestellt
function rhSync(){const R=rhB();for(const p of S.p)if(p.job!=null&&R&&p.job===R.id&&p.id!==S.mayor){p.job=null;news(LANG==='en'?`${p.first} no longer works at the town hall.`:`${p.first} arbeitet nicht mehr im Rathaus.`)}
 if(!R||!S.mayor)return;const m=S.p.find(p=>p.id===S.mayor);if(!m||m.kid||m.job===R.id)return;const old=m.job!=null&&byId(m.job);m.job=R.id;m.wd=[1,1,1,1,1,0,0];m.retired=false;
 news(LANG==='en'?`${m.first} now works full time as mayor in the town hall${old?` and leaves the job at the ${tr(DB(old).n)}`:''}.`:`${m.first} arbeitet jetzt ganztags als ${m.sex==='f'?'Bürgermeisterin':'Bürgermeister'} im Rathaus${old?` und gibt dafür die Arbeit ${inArt(old)} auf`:''}.`)}
setInterval(()=>{try{if(S&&!window.VISIT)rhSync()}catch(e){}},2500);
{const o=daily;daily=function(day){const r=o(day);try{rhSync();recvDaily(day)}catch(e){}return r}}
// Mit Rathaus kümmert sich jemand ganztags ums Dorf: alle Betriebe +4 %
{const o=govBonus;govBonus=function(b){const r=o(b);try{const R=rhB();if(R&&S.mayor&&workers(R).length){const v=Math.min(.24,(r.v||0)+.04);return{v,t:[r.t,'Rathaus'].filter(Boolean).join(' & ')}}}catch(e){}return r}}
// Gemeinderat tagt im Ratssaal
{const o=sessLoc;sessLoc=function(){const R=rhB();if(R&&R.ent)return R;return o()}}
{const o=sessWhere;sessWhere=function(L,EN){if(L&&L.type==='rathaus')return EN?'in the council chamber of the town hall':'im Ratssaal des Rathauses';return o(L,EN)}}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);try{if(sessNow(g)){const L=sessLoc();if(L&&L.type==='rathaus'&&L.ent&&sessMembers().includes(p))return{key:'rat'+L.id,tile:L.ent,hide:true}}
 const E=recvNow(g);if(E&&!p.sick&&E.guests.includes(p.id)){const R=byId(E.b);if(R&&R.ent)return{key:'rz'+R.id,tile:R.ent,hide:true}}}catch(e){}return r}}
// ---- Empfang im Ballsaal: für Geld, abends 19 bis 22:30 Uhr, höchstens 24 Gäste: Rat, Geschäftsleute, Arzt, Pfarrer, Lehrkräfte und ein paar andere ----
const RECCAP=24,RECW=[19,22.5];
const recvCost=()=>Math.round((100+5*pop())*earlyF(pop()));
const recvCool=()=>Math.max(0,(S.lastRecv||-999)+7*24-gNow());
function recvNow(g){const E=S.recv;if(!E)return null;const d=Math.floor(g/24),h=g%24;return E.day===d&&h>=RECW[0]&&h<RECW[1]?E:null}
function recvGuests(){const P=id=>S.p.find(q=>q.id===id),ok=p=>p&&!p.kid&&!isTeen(p)&&!p.sick,out=[],N=S.recvN||0,last=new Set(S.recvLast||[]);
 const addC=p=>{if(!ok(p)||out.includes(p))return true;const pt=p.partner&&P(p.partner),two=ok(pt)&&!out.includes(pt);if(out.length+(two?2:1)>RECCAP)return false;out.push(p);if(two)out.push(pt);return true};
 // fester kleiner Kreis: Bürgermeister, Arzt, Pfarrer (jeweils mit Partner)
 addC(P(S.mayor));const role=t=>S.b.filter(b=>b.type===t&&built(b)).flatMap(b=>workers(b));for(const t of['arzt','kirche','pfarrhaus'])role(t).slice(0,1).forEach(addC);
 // gehobene Kreise, wechselnd: Gemeinderat, Geschäftsgründer, Apotheke, Lehrkräfte, Villen-Bewohner; wer letztes Mal da war, kommt seltener dran
 const hi=new Set();for(const id of S.council||[])hi.add(P(id));for(const t of['apotheke','schule','kindergarten','zeitung','kontor'])role(t).forEach(q=>hi.add(q));
 for(const b of S.b)if(DB(b).kind==='work'&&built(b)&&b.founder){const f=P(b.founder)||workers(b).find(q=>q.fam===b.ffam);if(f)hi.add(f)}for(const b of S.b)if(b.type==='villa'&&built(b))S.p.filter(q=>q.home===b.id).forEach(q=>hi.add(q));
 const sc=p=>hsh(p.id,N*7+11)+(last.has(p.id)?.55:0);const hl=[...hi].filter(p=>ok(p)&&!out.includes(p)).sort((a,b2)=>sc(a)-sc(b2));
 for(const p of hl){if(out.length>=RECCAP-5)break;addC(p)}
 // ein paar ganz andere Leute zur Mischung
 const rest=S.p.filter(q=>ok(q)&&!out.includes(q)&&!hi.has(q)).sort((a,b2)=>sc(a)-sc(b2));for(const p of rest){if(out.length>=RECCAP-1)break;addC(p)}
 return out}
function holdRecv(){const R=rhB(),EN=LANG==='en';if(!R||!S.mayor)return toast(EN?'The town hall needs a mayor.':'Das Rathaus braucht eine Bürgermeisterin oder einen Bürgermeister.');if(S.recv&&S.recv.day>=Math.floor(gNow()/24))return toast(EN?'A reception is already planned.':'Ein Empfang ist schon geplant.');if(recvCool()>0)return toast(EN?'The next reception is not possible yet.':'Der nächste Empfang ist noch nicht möglich.');
 const c=recvCost();if(!pay(c))return;const g=gNow(),h=g%24;let day=Math.floor(g/24)+(h<RECW[0]-.5?0:1);if(typeof sessDay==='function'&&sessDay(day))day++;const G=recvGuests();S.recvN=(S.recvN||0)+1;S.recvLast=G.map(p=>p.id);S.recv={b:R.id,day,guests:G.map(p=>p.id)};S.lastRecv=day*24+RECW[0];
 const m=S.p.find(p=>p.id===S.mayor);news(EN?`${m?m.first:'The mayor'} invites ${G.length} guests to a reception in the town hall ballroom (${day===Math.floor(g/24)?'today':day===Math.floor(g/24)+1?'tomorrow':'the day after tomorrow'} at 7 pm).`:`${m?m.first:'Das Rathaus'} lädt ${G.length} Gäste zum Empfang in den Ballsaal des Rathauses (${day===Math.floor(g/24)?'heute':day===Math.floor(g/24)+1?'morgen':'übermorgen'} um 19 Uhr).`);toast(EN?'Reception planned':'Empfang geplant');save();rerender()}
function recvDone(){const E=S.recv;if(!E||E.done)return;E.done=1;const G=E.guests.map(id=>S.p.find(p=>p.id===id)).filter(p=>p&&!p.sick);if(!G.length)return;
 for(const p of G){p.sat=clamp(p.sat+(p.id===S.mayor?6:10),0,100);p.fb=Math.max(p.fb||0,.3)}for(const p of S.p)if(!G.includes(p)&&!p.kid)p.sat=clamp(p.sat+1,0,100);
 let nf=0;for(let k=0;k<12&&nf<4;k++){const a=G[(rnd()*G.length)|0],b2=G[(rnd()*G.length)|0];if(a!==b2&&befriend(a,b2))nf++}
 news(LANG==='en'?`Reception at the town hall: ${G.length} guests danced and talked in the ballroom. Guests +10 satisfaction, everyone else +1${nf?`, ${nf} new ${nf===1?'friendship':'friendships'}`:''}.`:`Empfang im Rathaus: ${G.length} Gäste haben im Ballsaal getanzt und geredet. Gäste +10 Zufriedenheit, alle anderen +1${nf?`, ${nf} neue ${nf===1?'Freundschaft':'Freundschaften'}`:''}.`)}
function recvDaily(day){const E=S.recv;if(E&&!E.done&&E.day<day)recvDone()}
setInterval(()=>{try{const E=S&&S.recv;if(E&&!E.done){const g=gNow();if(Math.floor(g/24)>E.day||Math.floor(g/24)===E.day&&g%24>=RECW[1])recvDone()}}catch(e){}},4000);
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id),k=a&&typeof a.key==='string'?a.key:'',EN=LANG==='en',mv=a&&a.path&&a.path.length>1;
 if(k.startsWith('rz'))return mv?(EN?'is on the way to the reception at the town hall':'geht zum Empfang ins Rathaus'):p.id===S.mayor?(EN?'hosts the reception in the ballroom':'richtet den Empfang im Ballsaal aus'):(EN?'is a guest at the reception in the town hall':'ist Gast beim Empfang im Rathaus');
 const R=rhB();if(R&&k==='w'+R.id&&p.id===S.mayor&&!mv)return EN?'works in the mayor’s office at the town hall':'arbeitet im Amtszimmer des Rathauses';
 if(R&&k==='rat'+R.id&&!mv)return p.id===S.mayor?(EN?'chairs the council meeting in the council chamber':'leitet die Gemeinderatssitzung im Ratssaal'):(EN?'sits in the council meeting in the council chamber':'sitzt in der Gemeinderatssitzung im Ratssaal')}catch(e){}return o(p)}}
// ---- Rathaus innen ----
const RHMUS=[{id:-71,sex:'m',look:{c:'#2f3f5f',h:'#2b2238',r:'#3a2a1f',hs:1}},{id:-72,sex:'f',look:{c:'#6a2a3a',h:'#5a3a26',r:'#5a3a26',hs:1}},{id:-73,sex:'m',look:{c:'#2b2238',h:'#2b2238',r:'#8a6a44',hs:0}}];
function rhRoom(c,R,u,b,t,add,L,RV,hr,g){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),PT=PLANO&&PLANO.partB,EN=LANG==='en',GO='#d9a848',WD='#7a4b2e',WD2='#5a3424';
 const legs4=(x0,y0,x1,y1,h,col)=>{for(const[a,bb]of[[x0+.06,y1-.06],[x1-.06,y1-.06],[x1-.06,y0+.06]])ln(c,R(a,bb,0),R(a,bb,h),col||WD2,LW*1.8)};
 const chair=(x,y,back,col)=>{const cl=col||'#8a2f3a';legs4(x-.17,y-.17,x+.17,y+.17,.45,WD2);B(x-.2,y-.2,x+.2,y+.2,.45,.55,cl,mix(cl,'#000000',.1),mix(cl,'#000000',.25));if(back==='n')B(x-.2,y-.22,x+.2,y-.14,.55,1.2,WD,WD,WD2);else if(back==='s')B(x-.2,y+.14,x+.2,y+.22,.55,1.2,WD,WD,WD2);else if(back==='S'){B(x-.34,y-.22,x+.34,y+.22,.45,.55,cl,mix(cl,'#000000',.1),mix(cl,'#000000',.25));B(x-.34,y+.15,x+.34,y+.25,.55,.98,WD,WD,WD2)}else if(back==='E'){B(x-.22,y-.34,x+.22,y+.34,.45,.55,cl,mix(cl,'#000000',.1),mix(cl,'#000000',.25));B(x+.15,y-.34,x+.25,y+.34,.55,.98,WD,WD,WD2)}else if(back==='w')B(x-.22,y-.2,x-.14,y+.2,.55,1.2,WD,WD,WD2);else if(back==='e')B(x+.14,y-.2,x+.22,y+.2,.55,1.2,WD,WD,WD2)};
 const pers=(p,x,y,an,mv,dk)=>{const q=R(x,y,0);RHIT.push({p,x:q[0],y:q[1]-u});add(dk!=null?dk:x+y,()=>person(c,p,q[0],q[1],u/13,an,t,!!mv,t*9,true))};
 const lustre=(x,y,z)=>{const q=R(x,y,z);add(.3,()=>{ln(c,R(x,y,RZ),q,OUT,LW);el(c,q[0],q[1],u*.34,u*.1,GO);for(let k=0;k<6;k++){const a=k/6*6.283,p2=[q[0]+Math.cos(a)*u*.3,q[1]+Math.sin(a)*u*.09-u*.05];ln(c,p2,[p2[0],p2[1]-u*.1],'#fbf6ea',LW*1.2);el(c,p2[0],p2[1]-u*.13,u*.03,u*.05,'#ffd27a',false)}});L.push([q[0],q[1],110,1])};
 const frame=(x0,x1,z0,z1,fill,wall)=>{add(0,()=>{const q=wall==='w'?[R(0,x0,z0),R(0,x1,z0),R(0,x1,z1),R(0,x0,z1)]:[R(x0,0,z0),R(x1,0,z0),R(x1,0,z1),R(x0,0,z1)];pf(c,q,GO);const m=.06,q2=wall==='w'?[R(0,x0+m,z0+m),R(0,x1-m,z0+m),R(0,x1-m,z1-m),R(0,x0+m,z1-m)]:[R(x0+m,0,z0+m),R(x1-m,0,z0+m),R(x1-m,0,z1-m),R(x0+m,0,z1-m)];fill(q2)})};
 const land=q=>{pf(c,q,'#9ec3d8');pf(c,[q[0],q[1],[q[1][0],q[1][1]-(q[1][1]-q[2][1])*.45],[q[0][0],q[0][1]-(q[0][1]-q[3][1])*.35]],'#6a9a5a',false)};
 if(RV==='buero'){// Amtszimmer: Schreibtisch, Sessel, Bücherwand, Aktenschrank, Dorfkarte, Fahne
  add(.4,()=>{pf(c,[R(1.0,1.0,.01),R(3.8,1.0,.01),R(3.8,3.4,.01),R(1.0,3.4,.01)],'#8a2f3a');pf(c,[R(1.15,1.15,.012),R(3.65,1.15,.012),R(3.65,3.25,.012),R(1.15,3.25,.012)],'#a8423e');ln(c,R(1.2,1.2,.013),R(3.6,1.2,.013),GO,LW*.8);ln(c,R(1.2,3.2,.013),R(3.6,3.2,.013),GO,LW*.8)});
  if(!PT){frame(.35,1.35,1.2,1.95,q=>{pf(c,q,'#efe2bc');const cx=(q[0][0]+q[2][0])/2,cy=(q[0][1]+q[2][1])/2;el(c,cx-u*.12,cy,u*.18,u*.1,'#8fb86a',false);el(c,cx+u*.2,cy+u*.03,u*.1,u*.06,'#7aa6c9',false);ln(c,[cx-u*.35,cy+u*.08],[cx+u*.35,cy-u*.05],'#a8784e',LW*.8)});
   add(0,()=>{const q=R(3.75,0,1.9);el(c,q[0],q[1],u*.17,u*.17,'#fbfdff');const hh=(g%12)/12*6.283;ln(c,q,[q[0]+Math.sin(hh)*u*.09,q[1]-Math.cos(hh)*u*.09],OUT,LW);ln(c,q,[q[0]+Math.sin((g%1)*6.283)*u*.13,q[1]-Math.cos((g%1)*6.283)*u*.13],OUT,LW*.7)})}
  add(.2+1.8,()=>{B(.08,.3,.48,2.1,0,2.15,mix(WD,'#ffffff',.14),WD,WD2);for(let s2=0;s2<4;s2++){const z=.2+s2*.5;B(.1,.32,.46,2.08,z,z+.04,WD,WD,WD2);for(let k=0;k<9;k++){const y=.38+k*.19,cl=['#8a2f3a','#2f4f6f','#3e6a52','#c9a24a','#5a3a5a'][(k+s2)%5];pf(c,[R(.46,y,z+.04),R(.46,y+.15,z+.04),R(.46,y+.15,z+.4),R(.46,y,z+.4)],cl)}}});
  add(3.75+.6,()=>{B(3.6,.2,4.3,.68,0,1.45,'#8a5a38',WD,WD2);for(const z of[.25,.6,.95,1.3]){const q=R(3.95,.68,z);el(c,q[0],q[1],u*.05,u*.03,GO,false)}});
  add(.6+3.5,()=>{const p0=R(.6,3.5,0),p1=R(.6,3.5,2.0);ln(c,p0,p1,OUT,LW*1.8);ln(c,p0,p1,'#e8e2d4',LW*.8);el(c,p1[0],p1[1],u*.04,u*.04,GO);const w=Math.sin(t*1.4)*u*.03;pf(c,[[p1[0],p1[1]+u*.05],[p1[0]+u*.42,p1[1]+u*.1+w],[p1[0]+u*.42,p1[1]+u*.42+w],[p1[0],p1[1]+u*.37]],'#c4442e');pf(c,[[p1[0],p1[1]+u*.18],[p1[0]+u*.42,p1[1]+u*.23+w],[p1[0]+u*.42,p1[1]+u*.29+w],[p1[0],p1[1]+u*.24]],'#fbfdff',false)});
  add(4.0+3.5,()=>{const q=R(4.0,3.5,0);cyl(c,q[0],q[1],u*.16,u*.3,'#b0623a','#8a4a2a');el(c,q[0],q[1]-u*.55,u*.26,u*.22,'#4f8a4a');el(c,q[0]-u*.1,q[1]-u*.7,u*.14,u*.12,'#5f9f56')});
  // Sessel hinter dem Schreibtisch, davor zwei Besucherstühle
  add(2.4+.85-.05,()=>{legs4(2.12,.58,2.68,1.1,.45,WD2);B(2.12,.58,2.68,1.1,.42,.56,'#7a2a34','#6a2430','#541c26');B(2.12,.5,2.68,.62,.56,1.45,'#7a2a34','#6a2430','#541c26');el(c,...R(2.4,.56,1.45),u*.2,u*.06,'#7a2a34')});
  add(1.6+2.0+.4,()=>{legs4(1.6,1.3,3.2,2.0,.76,WD2);B(1.55,1.25,3.25,2.05,.76,.86,'#8a5a38',WD,WD2);B(1.6,1.95,3.2,2.0,.4,.76,null,WD,WD2);const pa=R(2.1,1.55,.87);pf(c,[R(1.9,1.45,.87),R(2.3,1.45,.87),R(2.3,1.75,.87),R(1.9,1.75,.87)],'#fbf8ef');const ik=R(2.7,1.45,.87);cyl(c,ik[0],ik[1],u*.05,u*.08,'#2b2238','#3a3a4a');ln(c,ik,[ik[0]+u*.06,ik[1]-u*.2],'#f6f0dc',LW*.8);
   const lp=R(3.0,1.4,.87);ln(c,lp,[lp[0],lp[1]-u*.32],GO,LW*1.2);pf(c,[[lp[0]-u*.14,lp[1]-u*.3],[lp[0]+u*.14,lp[1]-u*.3],[lp[0]+u*.1,lp[1]-u*.4],[lp[0]-u*.1,lp[1]-u*.4]],'#3e7a52');if(hr>16||hr<8)L.push([lp[0],lp[1]-u*.3,55,.9])});
  chairP(add,chair,1.95,2.6,'s');chairP(add,chair,2.85,2.6,'s');
  const m=S.p.find(p=>p.id===S.mayor),ma=m&&A.get(m.id);if(m&&ma&&ma.hide&&!(ma.path&&ma.path.length)&&ma.key==='w'+b.id){const ST=[[2.4,.84,'sit'],[2.4,.84,'sit'],[.85,1.2,'work'],[2.4,.84,'sit'],[3.4,1.05,'work'],[2.4,.84,'sit']];ST.D=9;const w=stationWalk(0,t,ST,m.id);pers(m,w[0],w[1],w[2]?null:w[3],w[2],!w[2]&&w[3]==='sit'?2.4+.84:null)}
  return}
 if(RV==='rat'){// Ratssaal: lange Tafel mit grünem Tuch, Wappen, Bilder, Kronleuchter
  if(!PT){add(0,()=>{const bot=R(3.75,0,1.15);c.beginPath();c.moveTo(...R(3.4,0,2.05));c.lineTo(...R(4.1,0,2.05));c.lineTo(...R(4.1,0,1.6));c.quadraticCurveTo(...R(4.05,0,1.25),...bot);c.quadraticCurveTo(...R(3.45,0,1.25),...R(3.4,0,1.6));c.closePath();c.fillStyle='#2f4f8f';c.fill();c.strokeStyle=GO;c.lineWidth=LW*1.6;c.stroke();
    const m2=R(3.75,0,1.65);pf(c,[[m2[0]-u*.12,m2[1]-u*.15],[m2[0]+u*.12,m2[1]-u*.15],[m2[0]+u*.12,m2[1]+u*.08],[m2[0],m2[1]+u*.18],[m2[0]-u*.12,m2[1]+u*.08]],'#c4442e');el(c,m2[0],m2[1]-u*.32,u*.09,u*.06,GO)});
   frame(.25,1.3,1.25,2.0,land);frame(4.45,5.6,1.25,2.0,land)}
  lustre(3,2,2.5);
  add(2,()=>{legs4(1.2,1.5,4.8,2.5,.74,WD2);B(1.15,1.45,4.85,2.55,.74,.84,'#3e6a52','#2f5a44','#244a38');for(let k=0;k<5;k++){const q=R(1.6+k*.75,2.15,.85);pf(c,[R(1.5+k*.75,1.95,.85),R(1.75+k*.75,1.95,.85),R(1.75+k*.75,2.25,.85),R(1.5+k*.75,2.25,.85)],'#fbf8ef')}const ca=R(3,1.75,.85);cyl(c,ca[0],ca[1],u*.06,u*.22,'#d8eef6','#eef8fc')});
  const back=[1.6,2.35,3.1,3.85,4.5].map(x=>[x,1.12,'sit','n']),front=[1.6,2.35,3.1,3.85,4.5].map(x=>[x,2.9,'sitb','s']),seats=[[.82,2.0,'sit','w'],...back,...front,[5.18,2.0,'sitbx','e']];
  const SK=(i,bk,pp)=>(bk==='s'||bk==='e'?3:1)+i*.01+(pp?(bk==='s'||bk==='e'?0:.005):(bk==='s'||bk==='e'?.005:0));
  const M=S.p.filter(p=>{const a=A.get(p.id);return a&&a.hide&&!(a.path&&a.path.length)&&a.key==='rat'+b.id}).sort((a,b2)=>(a.id===S.mayor?-1:0)-(b2.id===S.mayor?-1:0)||a.id-b2.id);
  seats.forEach(([x,y,,bk],i)=>add(SK(i,bk,0),()=>chair(x,y,bk)));
  M.slice(0,seats.length).forEach((p,i)=>{const s2=seats[i];pers(p,s2[0],s2[1],s2[2],false,SK(i,s2[3],1))});
  if(!M.length)add(1e5,()=>{const q=R(3,3.75,0);c.font=`500 ${Math.max(10,u*.22)}px Fredoka`;c.fillStyle='rgba(255,255,255,.75)';c.textAlign='center';c.fillText(EN?'The council meets here':'Hier tagt der Gemeinderat',q[0],q[1]);c.textAlign='left'});
  return}
 // Ballsaal: Kronleuchter, Fenster mit Samtvorhängen, Bühne für die Kapelle, Büfett, Rednerpult
 if(!PT)add(0,()=>{for(const x of[1.6,4.4,6.4,8.6]){pf(c,[R(x,0,.5),R(x+.9,0,.5),R(x+.9,0,2.3),R(x,0,2.3)],'#9ec3d8');ln(c,R(x+.45,0,.5),R(x+.45,0,2.3),'#fbfdff',LW);pf(c,[R(x-.25,0,.1),R(x+.05,0,.1),R(x+.05,0,2.5),R(x-.25,0,2.5)],'#8a2f3a');pf(c,[R(x+.85,0,.1),R(x+1.15,0,.1),R(x+1.15,0,2.5),R(x+.85,0,2.5)],'#8a2f3a');pf(c,[R(x-.3,0,2.4),R(x+1.2,0,2.4),R(x+1.2,0,2.6),R(x-.3,0,2.6)],GO)}});
 // Vertäfelung aus dunklem Holz mit Goldleiste, Girlanden mit roten Schleifen, roter Läufer von der Tür
 add(0,()=>{const pan=(Q,a0,a1)=>{for(let a=a0;a+.75<=a1;a+=.9){pf(c,[Q(a,.08),Q(a+.8,.08),Q(a+.8,.88),Q(a,.88)],'#7a4b2e');pf(c,[Q(a+.1,.18),Q(a+.7,.18),Q(a+.7,.78),Q(a+.1,.78)],'#8a5a38');ln(c,Q(a+.1,.78),Q(a+.7,.78),'rgba(255,230,170,.35)',LW*.7)}ln(c,Q(a0,.92),Q(a1,.92),GO,LW*2.2);ln(c,Q(a0,.02),Q(a1,.02),'#4a2a1e',LW*2);
   for(let a=a0;a+1.3<=a1+.01;a+=1.3){const p0=Q(a,2.75),p1=Q(a+1.3,2.75),m=Q(a+.65,2.35);c.strokeStyle='#3e7a52';c.lineWidth=LW*3.2;c.beginPath();c.moveTo(...p0);c.quadraticCurveTo(m[0],m[1]+(m[1]-p0[1])*.6,...p1);c.stroke();c.strokeStyle='#5f9f56';c.lineWidth=LW*1.4;c.stroke();el(c,p0[0],p0[1],u*.07,u*.07,'#c4442e');pf(c,[[p0[0],p0[1]],[p0[0]-u*.08,p0[1]+u*.2],[p0[0]+u*.02,p0[1]+u*.14]],'#c4442e')}};
  pan((a,z)=>R(0,a,z),.1,6.6);if(!PT)pan((a,z)=>R(a,0,z),.1,RX-.1)});
 add(.35,()=>{pf(c,[R(0,6.85,.01),R(3.2,6.85,.01),R(3.2,7.45,.01),R(0,7.45,.01)],'#8a2f3a');ln(c,R(0,6.9,.012),R(3.15,6.9,.012),GO,LW);ln(c,R(0,7.4,.012),R(3.15,7.4,.012),GO,LW)});
 lustre(2.8,3.6,2.6);lustre(5.25,4.2,2.6);lustre(7.7,3.6,2.6);
 add(9.4+1.1+.4,()=>{B(8.2,.25,10.3,2.0,0,.3,'#8a5a38',WD,WD2);for(let k=0;k<3;k++){const q=R(8.7+k*.6,.8,.3);cyl(c,q[0],q[1],u*.06,u*.22,'#e8dcc0','#f6f0dc')}});
 add(2,()=>{legs4(.5,2.2,1.2,5.8,.78,WD2);B(.45,2.15,1.25,5.85,.78,.86,'#fbf8ef','#ece4d2','#d6ccb6');for(let k=0;k<6;k++){const q=R(.85,2.5+k*.58,.87);el(c,q[0],q[1],u*.15,u*.07,'#fbfdff');el(c,q[0],q[1]-u*.02,u*.09,u*.04,['#c98a4a','#d9733a','#8fb86a','#e8b84a','#c4442e','#a8784e'][k],false)}const pb=R(.85,4.0,.87);cyl(c,pb[0],pb[1],u*.18,u*.14,'#c9ccd6','#d97a8a')});
 const E=recvNow(g),guests=S.p.filter(p=>{const a=A.get(p.id);return a&&a.hide&&!(a.path&&a.path.length)&&a.key==='rz'+b.id});
 if(E||guests.length){// Kapelle spielt
  RHMUS.forEach((p,i)=>{const q=R(8.7+i*.6,1.1,.3);add(8.7+i*.6+1.1+.5,()=>person(c,p,q[0],q[1],u/13,'work',t,false,0,true))})}
 const lec=[7.3,2.6];add(lec[0]+lec[1]+.1,()=>{B(lec[0]-.2,lec[1]-.15,lec[0]+.2,lec[1]+.15,0,1.0,'#8a5a38',WD,WD2);B(lec[0]-.26,lec[1]-.2,lec[0]+.26,lec[1]+.2,1.0,1.08,'#8a5a38',WD,WD2)});
 if(!guests.length){add(1e5,()=>{const q=R(5.25,5.6,0);c.font=`500 ${Math.max(10,u*.24)}px Fredoka`;c.fillStyle='rgba(255,255,255,.8)';c.textAlign='center';c.fillText(EN?'Receptions are held here':'Hier finden die Empfänge statt',q[0],q[1]);c.textAlign='left'});return}
 const h0=E?(g%24)-RECW[0]:1,speech=h0<.35,may=guests.find(p=>p.id===S.mayor),rest=guests.filter(p=>p!==may);
 if(may)pers(may,speech?lec[0]:5.25+Math.cos(t*.2)*2.2,speech?lec[1]-.35:4.3+Math.sin(t*.2)*1.4,speech?'chat':null,!speech);
 const prs=[],used=new Set();for(const p of rest){if(used.has(p.id))continue;const q=rest.find(x=>x.id===p.partner&&!used.has(x.id));if(q){prs.push(p,q);used.add(p.id);used.add(q.id)}}
 const sing=rest.filter(p=>!used.has(p.id));for(let k=0;k+1<sing.length&&prs.length<8;k+=2){if((Math.floor(t/40)+k)%3===0)continue;prs.push(sing[k],sing[k+1]);used.add(sing[k].id);used.add(sing[k+1].id)}
 const nd=speech?0:Math.min(prs.length,Math.floor(t/45)%3===2?4:8),dancers=prs.slice(0,nd),others=rest.filter(p=>!dancers.includes(p));
 for(let i=0;i+1<dancers.length;i+=2){const a0=t*.22+i/Math.max(1,dancers.length)*6.283,cx=5.25+Math.cos(a0)*1.75,cy=4.3+Math.sin(a0)*1.2,th=Math.sin(t*.8+i)*.6,ox=.25*(Math.cos(th)*.707+Math.sin(th)*.707),oy=.25*(-Math.cos(th)*.707+Math.sin(th)*.707);
  const A2=[cx+ox,cy+oy],B2=[cx-ox,cy-oy],aL=R(A2[0],A2[1],0)[0]<R(B2[0],B2[1],0)[0];pers(dancers[i],A2[0],A2[1],aL?'pairL':'pairR',false);pers(dancers[i+1],B2[0],B2[1],aL?'pairR':'pairL',false)}
 const spots=speech?[...Array(24)].map((_,k)=>[3.2+(k%6)*.75,3.3+Math.floor(k/6)*.75]):[[1.6,2.5],[1.7,3.2],[1.6,4.0],[1.75,4.8],[1.6,5.6],[2.6,6.6],[3.4,6.9],[4.3,6.7],[6.2,6.8],[7.1,6.9],[8.0,6.6],[8.9,6.2],[9.4,5.3],[9.5,4.4],[9.3,3.5],[2.9,1.3],[3.7,1.2],[4.6,1.4],[5.6,1.3],[6.5,1.4],[2.4,6.0],[8.6,5.8],[3.0,2.0],[6.9,2.0]];
 others.slice(0,spots.length).forEach((p,i)=>{const s2=spots[i];pers(p,s2[0],s2[1],'chat',false)})}
