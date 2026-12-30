// Pferde, die gerade beim Betrieb sind (am Pfosten oder auf Fahrt): [Platz, Pferd]
function rentHere(b,g){const r=[];for(const e of rentPlan(g).H.entries()){if(e[1].b!==b)continue;const a=(e[1].f.animals||[]).find(x=>x.id===e[0]),s=a&&rentState(a,g);if(s&&s.w==='da'&&s.b===b)r.push([s.k,a])}return r}
function rentAt(b,g){return!!(b.rent&&b.ent&&built(b)&&rentHere(b,g).length)}
function rentTie(b,k){const d=DB(b),cx=b.x+d.w/2,cy=b.y+d.h/2,ex=b.ent[0]+.5,ey=b.ent[1]+.5;let dx=ex-cx,dy=ey-cy;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const px=-dy,py=dx,s=k?-1:1;return[ex+px*.42*s-dx*.05,ey+py*.42*s-dy*.05]}
function rentOnTrip(p){const a=A.get(p.id);if(!a||typeof a.key!=='string'||a.key[0]!=='w')return null;const b=byId(+a.key.slice(1));if(!b||!b.rent)return null;const g=gNow();for(let k=0;k<b.rent;k++){const r=rentTrip(b,g,k);if(r&&r.p===p)return r}return null}
function rentObs(ob,t,vis){const g=gNow();for(const b of new Set([...rentPlan(g).H.values()].map(e=>e.b))){for(const[k,hz]of rentHere(b,g)){const r=rentTrip(b,g,k);
  if(r){const[x,y]=r.pos;if(!vis(x,y,40))continue;const c=W2(x,y),P=r.p,fx=r.dir===0?1:-1;ob.push([x+y+.05,()=>{horse(ctx,c[0],c[1],r.dir,r.mv?t:0,'#8a5a36',true,false,null,hz.id);if(r.ph===1){ctx.fillStyle='#e8dcc0';ctx.strokeStyle=OUT;ctx.lineWidth=LW;ctx.beginPath();ctx.ellipse(c[0]-fx*MIRV*44,c[1]-2,5,6,0,0,7);ctx.fill();ctx.stroke()}}]);
   let vx=r.v[0],vy=r.v[1];const vl=Math.hypot(vx,vy)||1;vx/=vl;vy/=vl;let ox=-vy,oy=vx;if(ox+oy<0){ox=-ox;oy=-oy}if(ox+oy<.2){ox=.7;oy=.7}const pc=W2(x+ox*.36,y+oy*.36);ob.push([x+y+.6,()=>{person(ctx,P,pc[0],pc[1],1,r.ph===1?'carry':null,t,r.mv,P.id,true);const s2=w2s(pc[0],pc[1]);PHIT.push({p:P,x:s2[0],y:s2[1]})}]);continue}
  const tp=rentTie(b,k);if(!vis(tp[0],tp[1],30))continue;const c=W2(tp[0],tp[1]),dir=k?2:0;ob.push([tp[0]+tp[1],()=>{const fx=(dir===0?1:-1)*MIRV;ln(ctx,[c[0]+fx*24,c[1]+2],[c[0]+fx*24,c[1]-16],OUT,LW*2.4);ln(ctx,[c[0]+fx*24,c[1]+2],[c[0]+fx*24,c[1]-16],'#8a5236',LW*1.2);
   horse(ctx,c[0],c[1],dir,0,'#8a5a36',false,false,null,hz.id);ctx.strokeStyle='#5a3424';ctx.lineWidth=LW*.8;ctx.beginPath();ctx.moveTo(c[0]+fx*24,c[1]-12);ctx.quadraticCurveTo(c[0]+fx*22,c[1]-8,c[0]+fx*18.5,c[1]-18.5);ctx.stroke()}])}}}
const RDF={schmiede:1,hafenschenke:1,muehle:1,koehler:1,schreiner:1,baecker:1};
{const o=doingOf;doingOf=function(p){try{const r=rentOnTrip(p);if(r){const n=DB(r.dest).n,EN=LANG==='en',fem=RDF[r.dest.type]||/(ei|ung|e)$/.test(n);return r.ph===0?(EN?`drives the horse cart to the ${tr(n)}`:`fährt mit dem Pferdewagen ${fem?'zur':'zum'} ${n}`):r.ph===1?(EN?`unloads goods at the ${tr(n)}`:`lädt ${fem?'bei der':'beim'} ${n} ab`):(EN?'drives the horse cart back':'fährt mit dem Pferdewagen zurück')}}catch(e){}return o(p)}}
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
// 6.85/6.89: an der Küste ebenso die Reisenden, die hier Halt machen. ci = Plätze, die schon Kundschaft aus dem Dorf hat
function wandShopDraw(c,R,u,b,t,add,ci){if(b.type==='wegstation'||b.type==='talherberge')return;const g=gNow(),L=[],C=(CUST[b.type]||[[2.2,4.2],[3.2,4.3],[4.2,4.2]]).map(q=>[q[0],q[1],'chat']);
 for(const w of S.wand||[]){const s=wandState(w,g);if(!s||s.in!=='shop'||s.b!==b)continue;w.p.wtxt=wandTxt(w);L.push({id:w.id,p:w.p})}
 for(const v of reiInside(b))L.push({id:v.p.id,p:reiTap(v)});gastWalk(c,R,u,b,t,add,L,C,{k:'k',busy:[...Array(Math.min(C.length,ci)).keys()]})}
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
// 6.54: Stallplatz eines Tiers (sl = Tiere im Stall in Zeichenreihenfolge). Bauernhof: Kuh, Pferd, Ziege stehen in den drei Boxen an der Krippe, der Rest frei im Stall.
function animSlot(b,sl,k){if(b.type==='hof'&&sl[k]&&sl[k].t!=='huhn'){let j=0;for(let i=0;i<k;i++)if(sl[i]&&sl[i].t!=='huhn')j++;if(j<3)return[3.75+j*1.25,1.5,1]}if(b.type==='schaefer'&&k<6)return[3.55+(k>>1)*1.2+(k%2?0:.5),k%2?1.0:.5,1];/* 6.89 (Finn: ein Schaf stand immer auf dem Zaun): das zweite Schaf einer Bucht stand mit x+.45 auf der Trennwand; jetzt hinten rechts und vorn links in der Bucht */return[1.3+(k%5)*1.25,2.6+Math.floor(k/5)*1.5,0]}
function wstOf(b){const B=WST[b.type];if(!FARMT.includes(b.type))return B;const an=b.animals||[];if(!an.length)return B;const st=[],sl=animIn(b);sl.forEach((a,k)=>{if(st.length>=4)return;const[x0,y0,bx]=animSlot(b,sl,k);st.push(bx?[x0+.15,y0+.65,ANIMWK[a.t]||'work']:[x0+.5,y0-.45,ANIMWK[a.t]||'work'])});
 if(!st.length)return B;const r=[B[0],...st,B[1]].filter(Boolean);r.D=8;return r}
function farmDoing(p,b){const ST=wstOf(b);if(!ST||ST===WST[b.type])return null;return true}
{const o=doingOf;doingOf=function(p){try{const a=A.get(p.id);if(a&&a.hide&&typeof a.key==='string'&&a.key[0]==='w'&&!(a.path&&a.path.length)){const b=byId(+a.key.slice(1));if(b&&FARMT.includes(b.type)){const an=animIn(b),EN=LANG==='en',ts=new Set(an.map(x=>x.t));
 if(an.length){const L=[];if(ts.has('kuh'))L.push(EN?'milks the cows':'melkt die Kühe');if(ts.has('huhn'))L.push(EN?'feeds the chickens':'füttert die Hühner');if(ts.has('pferd'))L.push(EN?'grooms the horses':'striegelt die Pferde');if(ts.has('schaf'))L.push(EN?'looks after the sheep':'versorgt die Schafe');if(!L.length)L.push(EN?'looks after the animals in the barn':'versorgt die Tiere im Stall');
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
// BT.rathaus steht seit 6.97 in data.js: Gebäudetypen des Heimatdorfs müssen vor load() (ui.js) da sein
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
