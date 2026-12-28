// ---------- Boote: Fischerei, Bootsverschläge, Stege, Kutter und Bootsverleih ----------
const shedPrice=()=>Math.round(90*priceI()),bigPrice=()=>Math.round(700*priceI()),rboatPrice=()=>Math.round(80*priceI()),stegXPrice=b=>Math.round(45*(2+(b.lev||0))*priceI());
const STEGMAX=3,BIGPOP=120,BIGCREW=3;
const berthsOf=st=>2+2*(st.lev||0);
const iced=()=>SEA===0;
const stegsAll=()=>S.b.filter(b=>b.type==='steg'&&built(b));
const shedsOf=b=>(b.yard||[]).filter(y=>y.t==='shed');
const bigBuilder=()=>S.b.some(x=>x.type==='bootsbauer'&&built(x)&&!x.dec&&workers(x).length>=2);
const bigOK=()=>pop()>=BIGPOP&&bigBuilder();
const smallBuilder=()=>S.b.some(x=>x.type==='bootsbauer'&&built(x)&&!x.dec&&workers(x).length>=1);
const stegN=()=>SEAN[S.seaDir]||[0,1];
function berthPos(st,k,big){const n=stegN(),sd=[-n[1],n[0]],row=Math.floor(k/2),s=k%2?1:-1,a=.9+(row+(big?.5:0))*.9,o=big?.78:.66;return[st.x+.5+n[0]*a+sd[0]*o*s,st.y+.5+n[1]*a+sd[1]*o*s]}

// Tagesplan: wer fährt mit welchem Boot, welcher Liegeplatz, bleibt das Boot über Nacht am Steg
let BPLAN={key:''};
function bplan(day){const fs=S.b.filter(b=>b.type==='fischerei'&&built(b)&&!b.dec),rs=S.b.filter(b=>b.type==='bootsverleih'&&built(b)&&!b.dec),st=stegsAll();
 const key=day+'|'+SEA+'|'+fs.map(b=>b.id+':'+shedsOf(b).length+':'+(b.big||0)+':'+workers(b).map(p=>p.id+(p.sick?'s':'')).join('.')).join(',')+'|'+rs.map(b=>b.id+':'+(b.rb||0)).join(',')+'|'+st.map(s=>s.id+':'+(s.lev||0)+':'+s.x+','+s.y).join(',');
 if(BPLAN.key===key)return BPLAN;
 const free=new Map(st.map(s=>[s.id,new Array(berthsOf(s)).fill(null)])),near=b=>st.slice().sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y));
 const take1=(b,tag)=>{for(const s of near(b)){const a=free.get(s.id),k=a.indexOf(null);if(k>=0){a[k]=tag;return{st:s.id,k}}}return null};
 const take2=(b,tag)=>{for(const s of near(b)){const a=free.get(s.id);for(let k=0;k+2<a.length;k++)if(a[k]===null&&a[k+2]===null){a[k]=a[k+2]=tag;return{st:s.id,k,big:1}}}return null};
 const P={key,fish:{},rent:{},seat:{},free},ic=false;
 for(const b of fs){const o={big:[],small:[],seats:0,crew:0};for(let i=0;i<(b.big||0);i++)o.big.push({i,berth:take2(b,'B'+b.id+'_'+i),crew:[]});P.fish[b.id]=o}
 for(const b of rs){const o=[];for(let i=0;i<(b.rb||0);i++)o.push({i,berth:take1(b,'R'+b.id+'_'+i)});P.rent[b.id]=o}
 for(const b of fs){const o=P.fish[b.id],sh=shedsOf(b),bigCap=o.big.filter(x=>x.berth).length*BIGCREW;
  const crew=d=>{const dow=((d%7)+7)%7,cs=careStay(dow);return workers(b).filter(p=>worksOn(p,dow,cs)).sort((a,c)=>a.id-c.id)};
  const td=crew(day),smallUse=d=>Math.max(0,crew(d).length-bigCap);o.crew=td.length;
  let rest=td.slice();if(!ic)for(const bg of o.big)if(bg.berth){bg.crew=rest.splice(0,BIGCREW);for(const p of bg.crew)P.seat[p.id]={f:b.id,big:bg.i}}
  const uT=smallUse(day+1),uY=smallUse(day-1);
  for(let i=0;i<sh.length;i++){const p=ic?null:rest.shift()||null;let berth=null;if(p){berth=take1(b,'S'+b.id+'_'+i);if(berth)P.seat[p.id]={f:b.id,i}}
   o.small.push({i,shed:sh[i],pid:berth?p.id:null,berth,stay:!!berth&&i<uT,prev:!!berth&&i<uY})}
  o.seats=o.small.filter(x=>x.pid).length+o.big.reduce((s,x)=>s+x.crew.length,0)}
 BPLAN=P;return P}
const dayNow=()=>Math.floor(gNow()/24);

// Wasserwege: Boote fahren aufs Meer hinaus oder, wenn nichts zugefroren ist, den Fluss hinauf
const WPC=new Map();
function waterPath(sx,sy,seed){const rivOK=!iced(),k=sx+','+sy+','+seed+','+rivOK;if(WPC.has(k))return WPC.get(k);if(WPC.size>200)WPC.clear();
 let s=null;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const x=Math.floor(sx)+a,y=Math.floor(sy)+b;if(inMap(x,y)&&WET(ix(x,y))){s=ix(x,y);break}}
 if(s==null){WPC.set(k,null);return null}
 const prev=new Map([[s,-1]]),dist=new Map([[s,0]]),q=[s],riv=[],sea=[];
 while(q.length&&prev.size<2600){const c=q.shift(),d=dist.get(c),x=tX(c),y=tY(c);if(d>=4){if(TT[c]===4)sea.push(c);else riv.push(c)}if(d>34)continue;
  for(const[a,b]of NB){const nx=x+a,ny=y+b;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev.has(n)||!WET(n)||OCC[n])continue;prev.set(n,c);dist.set(n,d+1);q.push(n)}}
 const h=hsh(seed,7),rv=riv.filter(i=>dist.get(i)>=10);let tgt=null;
 if(rivOK&&rv.length&&h<.4)tgt=rv[Math.floor(hsh(seed,11)*rv.length)];
 else if(sea.length){const sb=seaBand(),cand=sea.filter(i=>dist.get(i)>=4&&dist.get(i)<=10);const pool=cand.length?cand:sea;pool.sort((a,c)=>sb[c]-sb[a]);tgt=pool[Math.floor(hsh(seed,13)*Math.min(pool.length,12))]}
 else if(rivOK&&riv.length)tgt=riv[Math.floor(hsh(seed,11)*riv.length)];
 if(tgt==null){WPC.set(k,null);return null}
 const p=[];for(let c=tgt;c!==-1;c=prev.get(c))p.push([tX(c)+.5,tY(c)+.5]);p.reverse();p.unshift([sx,sy]);WPC.set(k,p);return p}
function alongPath(p,f){if(!p||p.length<2)return p?p[0]:null;f=clamp(f,0,1);let L=0;const seg=[];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);seg.push(d);L+=d}
 let r=f*L;for(let i=0;i<seg.length;i++){if(r<=seg[i]){const u=seg[i]?r/seg[i]:0;return[p[i][0]+(p[i+1][0]-p[i][0])*u,p[i][1]+(p[i+1][1]-p[i][1])*u]}r-=seg[i]}return p[p.length-1]}
// Fahrt: hinaus (a bis b), draußen (b bis c), zurück (c bis d)
function tripPos(home,seed,h,a,b,c,d){if(h<a||h>=d)return null;const p=waterPath(home[0],home[1],seed);if(!p)return null;const end=p[p.length-1];
 if(h<b)return{pos:alongPath(p,(h-a)/(b-a)),mv:1};if(h>=c)return{pos:alongPath(p,1-(h-c)/(d-c)),mv:1};const w=gNow()*.35+seed;return{pos:[end[0]+Math.cos(w)*.35,end[1]+Math.sin(w*1.3)*.3],mv:0}}

// Wo ist welches Boot gerade?
function fishBoats(b){const day=dayNow(),P=bplan(day),o=P.fish[b.id];if(!o)return[];const g=gNow(),h=g%24,res=[];
 for(const bg of o.big){if(!bg.berth)continue;const st=byId(bg.berth.st);if(!st)continue;const home=berthPos(st,bg.berth.k,1);let pos=home,out=0;
  if(bg.crew.length){const tp=tripPos(home,b.id*31+bg.i*7+day*3,h,8.3,9.4,14.6,15.6);if(tp){pos=tp.pos;out=1}}res.push({k:'big',pos,out,crew:out?bg.crew.length:0,i:bg.i})}
 for(const sb of o.small){const sh=sb.shed,shp=[sh.x+.5,sh.y+.5];if(!sb.pid||!sb.berth){res.push({k:'small',pos:shp,shed:1,i:sb.i});continue}
  const st=byId(sb.berth.st),bp=st?berthPos(st,sb.berth.k):shp;let pos=bp,out=0,shed=0,carry=0;
  if(h<7.95){if(!sb.prev){pos=shp;shed=1}}else if(h<8.3){if(!sb.prev){pos=lerp(shp,bp,(h-7.95)/.35);carry=1}}
  else if(h<15.6){const tp=tripPos(bp,b.id*17+sb.i*5+day*3,h,8.3,9.3,14.6,15.6);if(tp){pos=tp.pos;out=1}}
  else if(h>=16.2&&!sb.stay){if(h<16.6){pos=lerp(bp,shp,(h-16.2)/.4);carry=1}else{pos=shp;shed=1}}
  res.push({k:'small',pos,out,shed,carry,i:sb.i,crew:out?1:0})}
 return res}
function rentBoats(b){const day=dayNow(),P=bplan(day),o=P.rent[b.id]||[],g=gNow(),h=g%24,dow=day%7,res=[];
 for(const rb of o){if(!rb.berth)continue;const st=byId(rb.berth.st);if(!st)continue;const home=berthPos(st,rb.berth.k);let pos=home,out=0;
  if(!iced()&&!badWx(g)){const sd=b.id*13+rb.i*29+day*7,we=dow>=5,go=hsh(sd,3)<(we?.85:.5)*((DB(b).sea||[1,1,1,1])[SEA]);
   if(go){const st0=we?10.5+hsh(sd,5)*5.5:17.3+hsh(sd,5)*.9,du=1.3+hsh(sd,9)*1.2,tp=tripPos(home,sd,h,st0,st0+du*.3,st0+du*.7,st0+du);if(tp){pos=tp.pos;out=1}}}
  res.push({k:'rent',pos,out,i:rb.i,crew:out?2:0})}return res}
const rentUsable=b=>{const o=bplan(dayNow()).rent[b.id]||[];return o.filter(x=>x.berth).length};

// Fischer: zum Boot, hinaus, zurück; das Boot bleibt am Steg oder kommt in den Verschlag
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||!p.job||r.key!=='w'+p.job)return r;const b=byId(p.job);if(!b||b.type!=='fischerei')return r;
 const day=Math.floor(g/24),P=bplan(day),se=P.seat[p.id];if(!se||se.f!==b.id)return r;const h=g%24,fo=P.fish[b.id];
 if(se.big!=null){const bg=fo.big.find(x=>x.i===se.big),st=bg&&bg.berth&&byId(bg.berth.st);if(!st)return r;const bp=berthPos(st,bg.berth.k,1),t=[Math.floor(bp[0]-stegN()[0]),Math.floor(bp[1]-stegN()[1])];
  if(h<8.3||h>=15.6&&h<16.2)return{key:'fb'+st.id,tile:st.ent||[st.x,st.y]};if(h<15.6)return{key:'fs'+st.id,tile:st.ent||[st.x,st.y],hide:true};return r}
 const sb=fo.small.find(x=>x.i===se.i);if(!sb||!sb.berth)return r;const st=byId(sb.berth.st);if(!st)return r;const sh=[sb.shed.x,sb.shed.y],stt=st.ent||[st.x,st.y];
 if(h<7.95)return{key:'fh'+b.id+'_'+sb.i,tile:sb.prev?stt:sh};if(h<8.3)return{key:'fb'+st.id,tile:stt};if(h<15.6)return{key:'fs'+st.id,tile:stt,hide:true};
 if(h<16.2)return{key:'fb'+st.id,tile:stt};if(h<16.6&&!sb.stay)return{key:'fh'+b.id+'_'+sb.i,tile:sh};return r}}

// Leistung: jeder Fischer braucht einen Platz im Boot, im Winter ist das Meer vereist
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(b.type!=='fischerei'||!r.m)return r;
 
 const P=bplan(dayNow()),fo=P.fish[b.id],seats=fo?fo.seats:0,n=r.n||0;if(n&&seats<n){const f=seats/n;r.m*=f;r.f.push(seats?`Boote für ${seats} von ${n} Fischern: ×${Math.round(f*100)} %`:'Keine Boote oder keine freien Liegeplätze: Die Fischerei steht still')}if(iced()&&r.m){r.m*=.75;r.f.push('Winter: kalt und stürmisch, weniger Fang: ×75 %')}return r}}

// Treffpunkt Bootsverleih zählt nur mit Booten
const meetW=b=>{const d=DB(b),w=(d.sea||[1,1,1,1])[SEA];if(!staffed(b))return 0;if(b.type!=='bootsverleih')return w;return iced()?0:w*Math.min(1,rentUsable(b)/2)};

// ---------- Zeichnen ----------
function drawShed(c,x,y,t,inside){const P=isoP(x,y),SN=SNO(),w='#8a6440',wd='#6e4e30';
 pf(c,[P(-.42,-.36,0),P(.42,-.36,0),P(.42,-.36,14),P(-.42,-.36,14)],wd);pf(c,[P(-.42,-.36,0),P(-.42,.36,0),P(-.42,.36,14),P(-.42,-.36,14)],w);
 if(inside){c.save();c.translate(...P(.05,.02,2));c.scale(.62,.62);hull(c,0,0,'#8a5236','#d9b26a');c.restore()}
 pf(c,[P(.42,-.36,0),P(.42,.36,0),P(.42,.36,14),P(.42,-.36,14)],'rgba(110,78,48,.25)');
 pf(c,[P(-.5,-.44,14),P(.5,-.44,14),P(.5,0,21),P(-.5,0,21)],SN?'#eef3fa':'#5b4636');pf(c,[P(-.5,0,21),P(.5,0,21),P(.5,.44,14),P(-.5,.44,14)],SN?'#dfe8f2':'#4a3a2e');
 for(const[a,b]of[[.42,-.36],[.42,.36],[-.42,.36]]){const q=P(a,b,0);ln(c,q,[q[0],q[1]-14],OUT,LW*1.4)}}
function hull(c,x,y,col,trim){c.beginPath();c.moveTo(x-15,y-2);c.lineTo(x+15,y-2);c.lineTo(x+10,y+5);c.lineTo(x-10,y+5);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[x-14,y],[x+14,y],trim,LW*.8)}
function heads(c,xs,y,hat){for(const x of xs){el(c,x,y,2.6,2.6,'#f2c9a5');if(hat)el(c,x,y-2.4,3.4,1.3,hat)}}
function drawFishBoat(c,x,y,t,k,crew,sail){const bob=Math.sin(t*2+k)*1.2;c.save();c.translate(x,y+bob);el(c,0,4,16,4,'rgba(255,255,255,.35)',false);hull(c,0,0,'#8a5236','#d9b26a');
 if(sail){ln(c,[0,-2],[0,-26],OUT,LW*1.4);c.beginPath();c.moveTo(1,-25);c.lineTo(13,-5);c.lineTo(1,-5);c.closePath();c.fillStyle=k%2?'#efe6d0':'#d9b8a0';c.fill();c.strokeStyle=OUT;c.stroke()}
 if(crew)heads(c,[-6],-5,'#e0c27a');c.restore()}
function drawKutter(c,x,y,t,k,crew){const bob=Math.sin(t*1.6+k)*1;c.save();c.translate(x,y+bob);el(c,0,6,28,6,'rgba(255,255,255,.35)',false);
 c.beginPath();c.moveTo(-28,-4);c.lineTo(28,-6);c.lineTo(20,8);c.lineTo(-22,8);c.closePath();c.fillStyle='#2f5f7f';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[-26,-1],[26,-3],'#e8e0c6',LW);
 pf(c,[[-14,-4],[2,-5],[2,-17],[-14,-16]],'#e8e0c6');pf(c,[[-16,-16],[4,-17],[2,-21],[-14,-20]],'#c4442e');el(c,-6,-11,2.6,2.6,'#9fc3dc');
 ln(c,[12,-5],[12,-34],OUT,LW*1.6);ln(c,[12,-30],[24,-10],OUT,LW*.8);c.beginPath();c.moveTo(13,-32);c.lineTo(23,-9);c.lineTo(13,-9);c.closePath();c.fillStyle='#c98f5a';c.fill();c.strokeStyle=OUT;c.stroke();
 if(crew)heads(c,[-20,6,18].slice(0,crew),-8,'#e0c27a');c.restore()}
function drawRentBoat(c,x,y,t,k,crew){const bob=Math.sin(t*2.2+k*1.7)*1.1,col=['#c4442e','#2f6f8f','#3e8a5a'][k%3];c.save();c.translate(x,y+bob);el(c,0,4,15,3.6,'rgba(255,255,255,.35)',false);hull(c,0,0,'#f4efe2',col);
 ln(c,[-12,3],[12,3],col,LW*1.2);if(crew){heads(c,[-5,5],-5,'#f2e6b0');const a=Math.sin(t*3+k)*4;ln(c,[-3,-1],[-18,2+a],'#8a5a36',LW);ln(c,[3,-1],[18,2-a],'#8a5a36',LW)}else{ln(c,[-10,-3],[8,-4],'#8a5a36',LW*.8)}c.restore()}
// Steg mit Verlängerungen
{const o=drawSteg;drawSteg=function(c,b,cx,cy,t){if(!b||!(b.lev>0))return o(c,b,cx,cy,t);const P=isoP(cx,cy),n=SEAN[S.seaDir]||[0,1],Lg=1.9+.9*b.lev,lo=[-.4,-.4],hi=[.4,.4];if(n[0]>0)hi[0]+=Lg;if(n[0]<0)lo[0]-=Lg;if(n[1]>0)hi[1]+=Lg;if(n[1]<0)lo[1]-=Lg;
 const pts=[[lo[0],lo[1]],[hi[0],lo[1]],[hi[0],hi[1]],[lo[0],hi[1]]],posts=[];const along=n[0]?0:1;for(let k=0;k<=b.lev+2;k++){const f=k/(b.lev+2);if(along){const y=lo[1]+(hi[1]-lo[1])*f;posts.push([lo[0]+.08,y],[hi[0]-.08,y])}else{const x=lo[0]+(hi[0]-lo[0])*f;posts.push([x,lo[1]+.08],[x,hi[1]-.08])}}
 for(const[a,bb]of posts){const q=P(a,bb,4);ln(c,[q[0],q[1]+9],q,OUT,LW*2.4);ln(c,[q[0],q[1]+9],q,'#6a4126',LW*1.2)}
 pf(c,pts.map(([a,bb])=>P(a,bb,4)),SNO()?'#eef3fa':'#a8784e');const nn=14+b.lev*6;for(let k=1;k<nn;k++){const f=k/nn;if(along){const y=lo[1]+(hi[1]-lo[1])*f;ln(c,P(lo[0],y,4),P(hi[0],y,4),'rgba(70,40,20,.35)',LW*.6)}else{const x=lo[0]+(hi[0]-lo[0])*f;ln(c,P(x,lo[1],4),P(x,hi[1],4),'rgba(70,40,20,.35)',LW*.6)}}
 for(let r=0;r<=b.lev;r++){const a=.9+r*.9,e=P(n[0]*a+(n[1]?.36:0),n[1]*a+(n[0]?.36:0),4);cyl(c,e[0],e[1],2.4,4,'#7a4b2e','#5a3424')}}}
function boatObs(ob,t,vis){for(const b of S.b){if(!built(b))continue;
  if(b.type==='fischerei'){for(const bo of fishBoats(b)){if(bo.shed)continue;const wc=W2(...bo.pos);if(vis&&!vis(bo.pos[0],bo.pos[1],60))continue;ob.push([bo.pos[0]+bo.pos[1]+(bo.carry?.3:0),()=>bo.k==='big'?drawKutter(ctx,wc[0],wc[1],t,bo.i,bo.crew):drawFishBoat(ctx,wc[0],wc[1]-(bo.carry?6:0),t,bo.i,bo.crew,bo.out)])}}
  else if(b.type==='bootsverleih'){for(const bo of rentBoats(b)){const wc=W2(...bo.pos);if(vis&&!vis(bo.pos[0],bo.pos[1],60))continue;ob.push([bo.pos[0]+bo.pos[1],()=>drawRentBoat(ctx,wc[0],wc[1],t,bo.i,bo.crew)])}}}
 if(mode==='shed'&&SHP){const b=byId(SHP.b);if(b){ob.push([-1e9,()=>{for(let y=b.y-5;y<b.y+8;y++)for(let x=b.x-5;x<b.x+8;x++){if(!inMap(x,y)||shedOK(b,x,y))continue;const s=W2(x,y);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(s[0]+HW*MIRV,s[1]+HH);ctx.lineTo(s[0],s[1]+2*HH);ctx.lineTo(s[0]-HW*MIRV,s[1]+HH);ctx.closePath();ctx.fillStyle='rgba(120,220,120,.28)';ctx.fill()}}]);
  if(SHP.at){const[x,y]=SHP.at,c=W2(x+.5,y+.5);ob.push([x+y,()=>{ctx.save();ctx.globalAlpha=.55+.25*Math.sin(t*4);drawShed(ctx,c[0],c[1],t,true);ctx.restore()}])}}}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);boatObs(ob,t,vis)}}
{const o=drawYard;drawYard=function(c,t0,x,y,t,lit,L,ref){if(t0!=='shed')return o(c,t0,x,y,t,lit,L,ref);let inside=true;if(ref&&ref.b){const fb=fishBoats(ref.b).find(q=>q.k==='small'&&shedsOf(ref.b)[q.i]===ref.y);inside=!fb||!!fb.shed;if(ref.b.type==='flusshafen'){const hb=harborBoats(ref.b).find(q=>shedsOf(ref.b)[q.i]===ref.y);inside=!hb||!!hb.shed}}drawShed(c,x,y,t,inside)}}
YARD.shed={n:'Bootsverschlag',p:0,d:'Bootsverschlag der Fischerei.',kid:0,hide:1};
YARD.gshed={n:'Gästeschuppen',p:0,d:'Hier lagern Gäste ihre Boote.',kid:0,hide:1};
{const o=drawYard;drawYard=function(c,t0,x,y,t,lit,L,ref){if(t0!=='gshed')return o(c,t0,x,y,t,lit,L,ref);drawShed(c,x,y,t,true);el(c,x+9,y-24,3.2,2.2,'#2f6f8f');ln(c,[x+6,y-16],[x+6,y-27],OUT,LW*1.4)}}

// ---------- Bootsverschlag aufstellen ----------
let SHP=null;
function shedOK(b,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const d=DB(b);if(x<b.x-4||y<b.y-4||x>=b.x+d.w+4||y>=b.y+d.h+4)return b.type==='flusshafen'?'Nur in der Nähe des Flusshafens (bis 4 Felder).':'Nur in der Nähe der Fischerei (bis 4 Felder).';const i=ix(x,y);
 if(OCC[i])return'Hier steht ein Gebäude.';if(ROAD[i]||PLZ[i])return'Nicht auf den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';
 for(const o of S.b)if(o.ent&&o.ent[0]===x&&o.ent[1]===y)return'Hier ist ein Eingang.';return''}
function shedStart(b){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='shed';SHP={b:b.id,at:null};focusB(b,1.3);shedBar()}
function shedBar(){$('mX').textContent=SHP&&SHP.at?'Zurück':'Fertig';if(SHP&&SHP.g){if(SHP.at){showBar(`<b>Gästeschuppen</b> hier aufstellen? ${gshedPrice()} Punkte.`,true,'Kaufen · '+gshedPrice());return}showBar('<b>Gästeschuppen:</b> Tippe ein grünes Feld nahe dem Flusshafen an. Hier lagern Gäste ihre Boote.',false,null);$('mOK').hidden=true;return}if(SHP&&SHP.at){showBar(`<b>Bootsverschlag mit Ruderboot</b> hier aufstellen? ${shedPrice()} Punkte.`,true,'Kaufen · '+shedPrice());return}showBar(byId(SHP.b)&&byId(SHP.b).type==='flusshafen'?'<b>Bootsverschlag:</b> Tippe ein grünes Feld nahe dem Flusshafen an. Im Verschlag steht gleich ein Boot.':'<b>Bootsverschlag:</b> Tippe ein grünes Feld nahe der Fischerei an. Im Verschlag steht gleich ein Ruderboot.',false,null);$('mOK').hidden=true}
function shedTap(sx,sy){if(!SHP)return;const b=byId(SHP.b),[x,y]=w2t(...s2w(sx,sy)),e=shedOK(b,x,y);if(e){toast(e);return}SHP.at=[x,y];shedBar()}
function shedBuy(){const b=byId(SHP.b);if(!b||!SHP.at)return;if(SHP.g){cfAsk(`Gästeschuppen für ${gshedPrice()} Punkte bauen?`,()=>{if(!SHP||!SHP.at)return;const[x,y]=SHP.at;if(shedOK(b,x,y)){toast(shedOK(b,x,y));return}if(!pay(gshedPrice()))return;b.yard=b.yard||[];b.yard.push({t:'gshed',x,y});const c=W2(x+.5,y+.5);puff(c[0],c[1]-14,10);toast('Der Gästeschuppen steht. Jetzt kommen auch Gäste mit dem Boot den Fluss herauf.');save();shedEnd()});return}cfAsk(`Bootsverschlag mit Ruderboot für ${shedPrice()} Punkte kaufen?`,()=>{if(!SHP||!SHP.at)return;const[x,y]=SHP.at;if(shedOK(b,x,y)){toast(shedOK(b,x,y));return}if(!pay(shedPrice()))return;bbIncome(shedPrice());b.yard=b.yard||[];b.yard.push({t:'shed',x,y});
 const c=W2(x+.5,y+.5);puff(c[0],c[1]-14,10);SHP.at=null;toast('Der Bootsverschlag steht, das Boot liegt bereit.');BPLAN.key='';save();if(shedsOf(b).length>=DB(b).slots)shedEnd();else shedBar()})}
function shedEnd(){const b=SHP&&byId(SHP.b);SHP=null;mode=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(b){openRoom(b);roomTab='wb';renderRoomSide()}}
{const o=quitMode;quitMode=function(){SHP=null;return o()}}
{const o=endMode;endMode=function(){if(mode==='shed'){if(SHP&&SHP.at){SHP.at=null;shedBar();return}shedEnd();return}return o()}}
{const o=tap;tap=function(sx,sy){if(mode==='shed'){shedTap(sx,sy);return}return o(sx,sy)}}
{const ok0=$('mOK').onclick;$('mOK').onclick=e=>{if(mode==='shed'&&SHP){shedBuy();return}return ok0(e)}}
{const ok0=$('mOK').onclick;$('mOK').onclick=e=>{if(mode==='bridge'){if(BRP)cfAsk((LANG==='en'?'Really build the bridge?':'Brücke wirklich bauen?')+`<br><b>${BRP.t.length} ${LANG==='en'?(BRP.t.length===1?'tile':'tiles'):(BRP.t.length===1?'Feld':'Felder')} · ${BRP.cost} ${LANG==='en'?'points':'Punkte'}</b>`,()=>bridgeBuild());return}return ok0(e)}}
// Ein Teil des Bootspreises geht an den Bootsbauer im Dorf
function bbIncome(p){const bb=S.b.filter(x=>x.type==='bootsbauer'&&built(x)&&!x.dec)[0];if(bb){bb.pend=Math.min(cap(bb),(bb.pend||0)+p*.4)}}

// ---------- Ansichten ----------
function fishBoatHtml(b){const P=bplan(dayNow()),o=P.fish[b.id]||{small:[],big:[],seats:0,crew:0},sh=shedsOf(b),big=b.big||0,d=DB(b),st=stegsAll(),tot=st.reduce((s,x)=>s+berthsOf(x),0);
 let h=`<p>Jeder Fischer braucht einen Platz im Boot. Ruderboote stehen in einem <b>Bootsverschlag</b> bei der Fischerei. Morgens fahren die Fischer vom Steg hinaus. Im Winter nur aufs Meer, denn der Fluss ist zugefroren, und der Fang ist kleiner.</p>`;
 h+=`<div class="kasse"><b>Heute: ${o.seats} von ${o.crew} Fischern haben ein Boot</b><p>${sh.length} ${sh.length===1?'Ruderboot':'Ruderboote'}${big?` · ${big} ${big===1?'Kutter':'Kutter'} (je ${BIGCREW} Leute, liegt fest am Steg)`:''} · Liegeplätze an allen Stegen: ${tot}.${iced()?' Gerade ist Winter: nur aufs Meer, weniger Fang.':''}</p></div>`;
 const noB=o.small.filter(x=>!x.berth&&x.pid===null).length;if(!st.length)h+='<p style="color:var(--acc)">Es gibt noch keinen Steg. Ohne Steg können die Boote nirgends ablegen.</p>';
 else if(!iced()&&o.seats<o.crew&&o.crew<=sh.length+big*BIGCREW)h+='<p style="color:var(--acc)">Am Steg ist kein Platz mehr frei. Verlängere den Steg oder baue einen weiteren.</p>';
 h+='<div class="row" style="margin:6px 0">';if(sh.length+big*BIGCREW<d.slots)h+=`<button class="btn" data-shed${smallBuilder()?'':' disabled'}>Bootsverschlag mit Boot · ${shedPrice()}</button>`;
 if(big<1)h+=`<button class="btn light" data-bigboat${bigOK()?'':' disabled'}>Kutter bestellen · ${bigPrice()}</button>`;h+='</div>';
 if(!smallBuilder())h+='<p>Boote baut der Bootsbauer. Er braucht mindestens eine Person.</p>';
 if(big<1)h+=`<p>Ein <b>Kutter</b> fasst ${BIGCREW} Fischer und belegt zwei Liegeplätze. ${bigOK()?'Der Bootsbauer kann ihn bauen.':`Geht ab ${BIGPOP} Einwohnern, wenn beim Bootsbauer mindestens zwei Leute arbeiten.`}</p>`;
 if(sh.length)h+=`<div class="row" style="margin:6px 0"><button class="btn light" data-shedsell>Letzten Verschlag verkaufen · +${Math.round(shedPrice()*.3)}</button></div>`;
 return h}
function stegHtml(b){const P=bplan(dayNow()),a=P.free.get(b.id)||[],used=a.filter(Boolean).length,n=berthsOf(b),lev=b.lev||0;
 const lab=t=>{if(!t)return'frei';const f=byId(+t.slice(1).split('_')[0]),k=t[0];return k==='B'?'Kutter':k==='R'?'Leihboot':'Ruderboot'+(f?'':'')};
 let h=`<div class="kasse"><b>Liegeplätze: ${used} von ${n} belegt</b><p>${a.map((t,i)=>`${i+1}: ${lab(t)}`).join(' · ')}</p></div><p>Boote legen am nächsten Steg mit freiem Platz an. Ein Kutter braucht zwei Plätze hintereinander.</p>`;
 if(lev<STEGMAX)h+=`<div class="row"><button class="btn" data-stegx>Steg verlängern (+2 Plätze) · ${stegXPrice(b)}</button></div>`;else h+='<p>Länger geht dieser Steg nicht. Baue einfach einen weiteren.</p>';return h}
function rentHtmlB(b){const n=b.rb||0,u=rentUsable(b),cap=4;let h=`<div class="kasse"><b>Leihboote: ${n} · am Steg: ${u}</b><p>Ohne Boot mit Liegeplatz kommt niemand, mit zwei Booten läuft der Verleih voll. Im Winter ist geschlossen.</p></div>`;
 if(!stegsAll().length)h+='<p style="color:var(--acc)">Es gibt noch keinen Steg.</p>';else if(u<n)h+='<p style="color:var(--acc)">Am Steg fehlen Liegeplätze. Verlängere den Steg oder baue einen weiteren.</p>';
 h+='<div class="row">';if(n<cap)h+=`<button class="btn" data-rboat${smallBuilder()?'':' disabled'}>Leihboot kaufen · ${rboatPrice()}</button>`;if(n)h+=`<button class="btn light" data-rboatsell>Ein Boot verkaufen · +${Math.round(rboatPrice()*.3)}</button>`;h+='</div>';if(!smallBuilder())h+='<p>Boote baut der Bootsbauer.</p>';return h}
{const o=meetInfo;meetInfo=function(b){return(b.type==='bootsverleih'?rentHtmlB(b):'')+o(b)}}
{const o=meetBonus;meetBonus=function(){let s=0;for(const b of S.b){const d=DB(b);if(d.kind!=='meet'||d.ground||!built(b))continue;s+=.05*meetW(b)}return Math.min(.3,s)}}
// Klicks
function boatClick(G){let x;const b=byId(roomB);if(x=G('[data-gshed]')){const hb=byId(+x.dataset.gshed);if(hb){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='shed';SHP={b:hb.id,at:null,g:1};focusB(hb,1.3);shedBar()}return true}
 if(G('[data-shed]')){if(b&&(b.type==='fischerei'||b.type==='flusshafen'))shedStart(b);return true}
 if(G('[data-bigboat]')){if(!b||!bigOK()||(b.big||0)>=1)return true;if(!pay(bigPrice()))return true;bbIncome(bigPrice());b.big=(b.big||0)+1;BPLAN.key='';toast('Der Kutter ist fertig und liegt am Steg.');news(`Der Bootsbauer hat einen Kutter für die ${DB(b).n} gebaut.`);save();rerender();return true}
 if(G('[data-shedsell]')){if(!b)return true;const sh=shedsOf(b);if(!sh.length)return true;const y=sh[sh.length-1];b.yard.splice(b.yard.indexOf(y),1);S.pts+=Math.round(shedPrice()*.3);BPLAN.key='';toast('Verschlag und Boot verkauft.');updHud();save();rerender();return true}
 if(G('[data-stegx]')){if(!b||b.type!=='steg'||(b.lev||0)>=STEGMAX)return true;if(!pay(stegXPrice(b)))return true;b.lev=(b.lev||0)+1;BPLAN.key='';toast('Der Steg ist länger: zwei Liegeplätze mehr.');save();rerender();return true}
 if(G('[data-rboat]')){if(!b||b.type!=='bootsverleih'||(b.rb||0)>=4)return true;if(!pay(rboatPrice()))return true;bbIncome(rboatPrice());b.rb=(b.rb||0)+1;BPLAN.key='';toast('Neues Leihboot am Steg.');save();rerender();return true}
 if(G('[data-rboatsell]')){if(!b||!(b.rb>0))return true;b.rb--;S.pts+=Math.round(rboatPrice()*.3);BPLAN.key='';toast('Leihboot verkauft.');updHud();save();rerender();return true}
 return false}
for(const id of['rB','pB'])$(id).addEventListener('click',e=>{const G=s=>e.target.closest(s);boatClick(G)});
{const o=bldPanel;bldPanel=function(){o();const b=byId(roomB);if(b&&b.type==='steg'&&panel==='bld'){const el=document.createElement('div');el.innerHTML=stegHtml(b);$('pB').insertBefore(el,$('pB').children[1]||null)}}}

// ---------- Vor jedem Kauf und Verkauf kurz nachfragen ----------
const CF_BUY='[data-anim],[data-pet],[data-wup],[data-clup],[data-dec],[data-train],[data-split="1"],[data-wlbump],[data-offer="1"],[data-ordpay],[data-exp],[data-reopen],[data-bigboat],[data-stegx],[data-rboat],[data-brup],[data-up],[data-rebuild],[data-fwup],[data-dogbuy],[data-jwadd],#rbuyOK';
const CF_SELL='[data-arem],[data-irem],[data-petrem],[data-yrem],[data-shedsell],[data-rboatsell],[data-hsrem],[data-fencerem],[data-dogsell]';
let CFOK=false,CFT=null;
// Text der Leiste ohne deren Knöpfe und Hinweise (sonst stand in der Rückfrage „GartenToreGartenzaun …“)
function cfBar(){const c=$('mT').cloneNode(true);for(const e of c.querySelectorAll('.ltools,.lt'))e.remove();return c.textContent.trim()||$('mT').textContent}
function cfAsk(txt,fn){let o=$('cfm');if(!o){o=document.createElement('div');o.id='cfm';o.innerHTML='<div class="pan" style="max-width:min(380px,90vw);padding:14px 16px"><p id="cfT" style="margin:0 0 12px"></p><div class="row" style="margin:0;justify-content:flex-end"><button class="btn light" id="cfN">Abbrechen</button><button class="btn" id="cfY">Ja</button></div></div>';
  o.style.cssText='position:fixed;inset:0;z-index:2500;display:flex;align-items:center;justify-content:center;background:rgba(20,16,32,.45)';document.body.appendChild(o);
  $('cfN').onclick=()=>{o.hidden=true;o.style.display='none';CFT=null};$('cfY').onclick=()=>{o.hidden=true;o.style.display='none';const f=CFT;CFT=null;if(f)f()}}
 $('cfT').innerHTML=txt;CFT=fn;o.hidden=false;o.style.display='flex'}
function cfLabel(el,sell){const row=el.closest('.opt,.slot,.kasse,.it,div');let nm='';if(el.id==='rbuyOK'){nm=$('mT')&&$('rbuy')?($('rbuy').querySelector('b')||{}).textContent||'':''}
 const b=row&&row.querySelector&&row.querySelector('b');nm=nm||(b?b.textContent:'');const bt=el.textContent.trim();return`${sell?'Wirklich verkaufen':'Wirklich kaufen'}?<br><b>${esc(nm||bt)}</b>${nm&&bt?` · ${esc(bt)}`:''}`}
addEventListener('click',e=>{if(CFOK||window.VISIT)return;const t=e.target;if(!t.closest||t.closest('#cfm'))return;
 const ok=t.closest('#mOK');if(ok&&(mode==='hdprev'&&HDPV||mode==='yard'&&YPL&&!YPL.kmv&&(YPL.fence&&!YPL.fedit||YPL.klo!=null||YPL.t&&YPL.at))){e.stopImmediatePropagation();e.preventDefault();cfAsk(`Wirklich kaufen?<br><b>${esc(cfBar())}</b>`,()=>{CFOK=true;try{$('mOK').click()}finally{CFOK=false}});return}
 const el=t.closest(CF_BUY+','+CF_SELL);if(!el||el.disabled)return;
 if(el.id==='rbuyOK'&&typeof RREM!=='undefined'&&RREM){}
 const sell=el.matches(CF_SELL)||el.id==='rbuyOK'&&typeof RREM!=='undefined'&&!!RREM;e.stopImmediatePropagation();e.preventDefault();
 const attrs=[...el.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}${a.value?`="${CSS.escape(a.value)}"`:''}]`).join(''),sel=el.id?'#'+el.id:attrs;
 cfAsk(cfLabel(el,sell),()=>{const e2=(sel&&document.querySelector(sel))||el;CFOK=true;try{e2.click()}finally{CFOK=false}})},true);

// Offene Ansichten einmal pro Spieltag auffrischen (Wartezeiten, Kassen, Verfall)
let LDAY=-1;setInterval(()=>{const d=Math.floor(gNow()/24);if(d===LDAY)return;const first=LDAY<0;LDAY=d;if(first||window.TUT)return;
 try{if(!$('room').hidden&&roomB&&typeof RD0!=='undefined'&&!RD0&&!RPREV&&!UPREV&&!RREM)renderRoomSide();if(panel&&panel!=='bauen'&&!mode)renderPanel()}catch(e){}},4000);

// ===================== Flusshafen: Schiffer fahren flussab zum Meer, heben die Gewerbe im Umkreis =====================
const HB_R=10,HB_PER=.07,HB_MAX=.2,HB_RF=[.5,.7,.85,1];
const HB_NO=new Set(['schule','kindergarten','pfarrhaus','arzt','post','abriss','zeitung','bootsbauer','flusshafen']);
const hbSells=b=>{const d=DB(b);return d.kind==='work'&&d.rate>0&&!HB_NO.has(b.type)};
const hbCenter=b=>[b.x+DB(b).w/2,b.y+DB(b).h/2];
// Schiffer heute: wer arbeitet und ein Boot im Verschlag hat
function hbCrew(b,dow){const sh=shedsOf(b);if(!sh.length||b.dec||!built(b))return[];const cs=careStay(dow);return workers(b).filter(p=>worksOn(p,dow,cs)).sort((a,c)=>a.id-c.id).slice(0,sh.length)}
function hbBoost(b,dow){if(iced()||!hbSells(b))return null;let best=null;const c=hbCenter(b);
 for(const h of S.b){if(h.type!=='flusshafen'||!built(h)||h.dec)continue;const hc=hbCenter(h);if(Math.hypot(hc[0]-c[0],hc[1]-c[1])>HB_R)continue;const k=hbCrew(h,dow).length;if(!k)continue;
  const v=Math.min(HB_MAX,HB_PER*k*(HB_RF[h.rl||0]+HB_RF[b.rl||0])/2);if(!best||v>best.v)best={v,k,h}}return best}
{const o=prodInfo;prodInfo=function(b,dow,st){const r=o(b,dow,st);if(!r.m)return r;const bo=hbBoost(b,dow==null?dayNow()%7:dow);if(bo&&bo.v>0){r.m*=1+bo.v;r.f.push(`Flusshafen (${bo.k} ${bo.k===1?'Boot':'Boote'}): +${Math.round(bo.v*100)} %`)}return r}}
// Weg flussab: über Fluss und Meer bis zum Kartenrand, Meer bevorzugt, dann ein Stück darüber hinaus
const HBP=new Map();
function hbPath(b){const k=b.id+':'+b.x+','+b.y+':'+GX0+','+GY0+','+GW+','+GH;if(HBP.has(k))return HBP.get(k);const d=DB(b);let s=null;
 for(let j=-1;j<=d.h&&s==null;j++)for(let i=-1;i<=d.w;i++){const x=b.x+i,y=b.y+j;if(inMap(x,y)&&(TT[ix(x,y)]===1||TT[ix(x,y)]===3)){s=ix(x,y);break}}
 if(s==null){HBP.set(k,null);return null}const prev=new Map([[s,-1]]),q=[s];let best=null,bs=-1;
 const edge=i=>{const x=tX(i),y=tY(i);return x===GX0||y===GY0||x===GX0+GW-1||y===GY0+GH-1};
 while(q.length&&prev.size<6000){const c=q.shift();if(edge(c)){const sc=TT[c]===4?2:1;if(sc>bs){bs=sc;best=c;if(sc===2)break}}const x=tX(c),y=tY(c);for(const[a,bb]of NB){const nx=x+a,ny=y+bb;if(!inMap(nx,ny))continue;const n=ix(nx,ny);if(prev.has(n)||!WET(n))continue;prev.set(n,c);q.push(n)}}
 if(best==null){HBP.set(k,null);return null}const p=[];for(let c=best;c!==-1;c=prev.get(c))p.push([tX(c)+.5,tY(c)+.5]);p.reverse();
 const e=p[p.length-1],ex=tX(best),ey=tY(best),dx=ex===GX0?-1:ex===GX0+GW-1?1:0,dy=dx?0:ey===GY0?-1:1;for(let m=1;m<=4;m++)p.push([e[0]+dx*m,e[1]+dy*m]);HBP.set(k,p);return p}
const pathLen=p=>{let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L};
// Fahrplan: ab 8:30 flussab, draußen auf dem Meer verkaufen, gegen Nachmittag zurück
function hbTimes(b){const p=hbPath(b);if(!p)return null;const du=clamp(pathLen(p)/9,.6,2.4);return{p,a:8.3,b:8.3+du,c:15.4-du,d:15.4}}
function harborBoats(b){const sh=shedsOf(b),g=gNow(),h0=g%24,day=Math.floor(g/24),dow=day%7,crew=iced()?[]:hbCrew(b,dow),T=hbTimes(b),res=[];const wp=T?T.p[0]:null;
 for(let i=0;i<sh.length;i++){const s=sh[i],shp=[s.x+.5,s.y+.5],who=crew[i],h=h0-i*.12;if(!who||!T||badWx(g)&&h<8.3){res.push({i,pos:shp,shed:1});continue}let pos=shp,shed=0,carry=0,out=0,gone=0;
  if(h<7.95){pos=shp;shed=1}else if(h<8.3){pos=lerp(shp,wp,(h-7.95)/.35);carry=1}
  else if(h<T.b){pos=alongPath(T.p,(h-T.a)/(T.b-T.a));out=1}else if(h<T.c){gone=1;pos=T.p[T.p.length-1]}
  else if(h<T.d){pos=alongPath(T.p,1-(h-T.c)/(T.d-T.c));out=1}else if(h<T.d+.4){pos=lerp(wp,shp,(h-T.d)/.4);carry=1}else{pos=shp;shed=1}
  res.push({i,pos,shed,carry,out,gone,pid:who.id})}return res}
function drawRiverBoat(c,x,y,t,k,crew){const bob=Math.sin(t*2+k)*1.1;c.save();c.translate(x,y+bob);el(c,0,4,17,4,'rgba(255,255,255,.35)',false);hull(c,0,0,'#7a5a3a','#c9a46a');
 box(c,isoP(4,-4),-.12,-.12,.12,.12,0,6,'#c9a46a','#a8784e','#8a5a38');box(c,isoP(-2,-3),-.1,-.1,.1,.1,0,5,'#d8c49a','#b8a47a','#98845a');if(crew)heads(c,[-9],-5,'#3a3640');c.restore()}
{const o=boatObs;boatObs=function(ob,t,vis){o(ob,t,vis);for(const b of S.b){if(b.type!=='flusshafen'||!built(b))continue;for(const bo of harborBoats(b)){if(bo.shed||bo.gone)continue;if(vis&&!vis(bo.pos[0],bo.pos[1],60))continue;const wc=W2(...bo.pos);ob.push([bo.pos[0]+bo.pos[1]+(bo.carry?.3:0),()=>drawRiverBoat(ctx,wc[0],wc[1]-(bo.carry?6:0),t,bo.i,bo.out?1:0)])}}}}
// Schiffer: morgens zum Verschlag, während der Fahrt unterwegs (im Boot gezeichnet), danach normal im Hafen
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);if(!r||!p.job||r.key!=='w'+p.job)return r;const b=byId(p.job);if(!b||b.type!=='flusshafen')return r;
 const hb=harborBoats(b).find(q=>q.pid===p.id);if(!hb)return r;const h=g%24,T=hbTimes(b),s=shedsOf(b)[hb.i];if(!T||!s)return r;
 if(h<7.95)return{key:'hh'+b.id+'_'+hb.i,tile:[s.x,s.y]};if(h<T.d+.4)return{key:'hs'+b.id,tile:b.ent,hide:true};return r}}
function harborHtml(b){const dow=dayNow()%7,crew=hbCrew(b,dow),c=hbCenter(b),sh=shedsOf(b),T=hbTimes(b);
 const near=S.b.filter(x=>x!==b&&built(x)&&hbSells(x)&&Math.hypot(hbCenter(x)[0]-c[0],hbCenter(x)[1]-c[1])<=HB_R);
 let h=`<div class="kasse"><b>${iced()?'Der Fluss ist zugefroren':crew.length?`Heute fahren ${crew.length} ${crew.length===1?'Boot':'Boote'}`:'Heute fährt kein Boot'}</b>`;
 h+=`<div style="margin:4px 0 8px"><button class="btn" data-hbr="${b.id}">${LANG==='en'?'Show range on the map':'Reichweite auf der Karte zeigen'}</button></div><p>Die Schiffer bringen Waren der Gewerbe bis ${HB_R} Felder im Umkreis flussab zum Meer. Jedes fahrende Boot bringt dort ${Math.round(HB_PER*100)} % mehr, mit guten Wegen voll, mit Trampelpfaden nur halb. Höchstens +${Math.round(HB_MAX*100)} %. Selbst verdient der Hafen nichts.</p>`;
 h+=`<p><b>Weg zum Hafen:</b> ${LVL[b.rl||0]||'keiner'}. ${(b.rl||0)<3?'Ein besserer Weg erhöht den Zuschlag.':'Bestens angebunden.'}</p>`;
 if(!T)h+=`<p style="color:var(--acc)">Vom Hafen führt kein Wasserweg zum Kartenrand.</p>`;else h+=`<p><b>Fahrplan:</b> ab halb neun flussab, zurück gegen ${Math.floor(T.d)}:${String(Math.round(T.d%1*60)).padStart(2,'0')} Uhr. Bei Sturm bleiben die Boote liegen.</p>`;
 h+=`<p><b>Boote:</b> ${sh.length} von ${slotsOf(b)}. ${sh.length<workers(b).length?'Nicht alle Schiffer haben ein Boot.':''}</p>`;
 h+=gshedOf(b)?'<p><b>Gästeschuppen:</b> steht. Außer im Winter kommen Gäste auch mit dem Boot den Fluss herauf.</p>':`<p><b>Gästeschuppen:</b> Mit einem Schuppen für fremde Boote kommen öfter Gäste, außer im Winter. <button class="btn light mini" data-gshed="${b.id}">Bauen · ${gshedPrice()}</button></p>`;
 if(near.length){h+='<h3>Gewerbe im Umkreis</h3>';for(const x of near.sort((p,q)=>hbDist(p,b)-hbDist(q,b))){const bo=hbBoost(x,dow);h+=`<div class="lt">✓ ${esc(DB(x).n)} · ${hbTiles(hbDist(x,b))} · ${LVL[x.rl||0]||'ohne Weg'} · ${bo&&bo.h===b?'+'+Math.round(bo.v*100)+' %':bo?'über einen anderen Hafen':'gerade kein Zuschlag'}</div>`}}else h+='<p>Im Umkreis gibt es noch keine Gewerbe, die verkaufen.</p>';
 return h+'</div>'}
function harborBoatHtml(b){const sh=shedsOf(b);let h=`<p>Jeder Schiffer braucht ein Boot. Es steht in einem Bootsverschlag am Hafen. Einen Steg braucht der Flusshafen nicht.</p><h3>Bootsverschläge (${sh.length} von ${slotsOf(b)})</h3>`;
 h+=`<div class="row" style="margin:0">${sh.length<slotsOf(b)?`<button class="btn" data-shed>Verschlag mit Boot aufstellen · ${shedPrice()}</button>`:''}${sh.length?`<button class="btn light" data-shedsell>Einen verkaufen</button>`:''}</div>`;return h}

// ===================== Brände und freiwillige Feuerwehr =====================
const FW_LV=[{n:'Eimerkette',m:.45,p:0},{n:'Handdruckspritze',m:.65,p:120},{n:'Schlauchwagen',m:.85,p:220},{n:'Pferdespritze',m:1,p:360}],FW_MAX=10;
const FIRE_RISK=new Set(['schmiede','baecker','brauerei','koehler','raeucherei','toepfer','apotheke','gasthaus','saege']);
const fwB=()=>S.b.find(b=>b.type==='feuerwehr'&&built(b));
const fwMem=b=>b?(b.mem||[]).map(id=>S.p.find(p=>p.id===id)).filter(p=>p&&!p.kid&&!p.sick):[];
function fwEff(){const b=fwB();if(!b)return 0;return Math.min(1,fwMem(b).length/6)*FW_LV[b.fwl||0].m}
// Wer darf mitmachen? Erwachsene bis 60, keine Alleinerziehenden mit Kindern bis 6
function fwWhyNot(p){if(p.kid||isTeen(p))return'zu jung';if(ageOf(p)>=60||p.retired)return'zu alt';const h=byId(p.home);if(h){const hh=aptMem(h,p.apt||0),kids=hh.filter(k=>k.kid&&ageFr(k)<CAREMAX&&(k.fth===p.id||k.mth===p.id||kin(p,k))),partner=p.partner&&hh.some(q=>q.id===p.partner);if(kids.length&&!partner)return'allein mit kleinen Kindern';}return''}
const canBurn=b=>{const d=DB(b);return built(b)&&!b.dec&&(d.kind==='house'||d.kind==='work'&&b.type!=='feuerwehr'||d.kind==='meet'&&!d.plaza&&!d.open&&!d.ground)&&!['koppel','feld','friedhof','rennbahn','unterstand','steg'].includes(b.type)};
const rebuildCost=b=>Math.round(costOf(b.type)*(.2+.6*(b.burn||0)));
// Täglich: sehr selten bricht irgendwo Feuer aus (höchstens ein Brand alle 30 Tage)
function fireDay(day){fireRun(day*24);if(window.TUT||S.fire||pop()<15)return;if(day-(S.lastFire||-999)<30)return;const bs=S.b.filter(canBurn);if(bs.length<6)return;
 for(const b of bs){const p=(1/9000)*(SEA===0?1.6:1)*(FIRE_RISK.has(b.type)?2:1);if(rnd()>=p)continue;fireStart(b,day);break}}
function fireStart(b,day){const g0=day*24+8+rnd()*13,eff=fwEff(),stop=rnd()<.45*eff,dmg=stop?0:clamp((.55+.45*rnd())*(1-.6*eff),.2,1);let sp=null;
 if(!stop&&rnd()<.3*(1-.7*eff)){const c=bCenter(b);let bd=1e9;for(const o of S.b){if(o===b||!canBurn(o))continue;const d=rectGap(b,o);if(d<=2){const oc=bCenter(o),dd=Math.hypot(oc[0]-c[0],oc[1]-c[1]);if(dd<bd){bd=dd;sp=o}}}}
 S.fire={b:sp?[b.id,sp.id]:[b.id],g0,g1:g0+(stop?1:2.5),stop,dmg,on:false,eff:Math.round(eff*100)};S.lastFire=day}
const rectGap=(a,o)=>{const da=DB(a),dob=DB(o);return Math.max(0,o.x-(a.x+da.w),a.x-(o.x+dob.w),o.y-(a.y+da.h),a.y-(o.y+dob.h))};
function fireRun(g){const F=S.fire;if(!F)return;g=g==null?gNow():g;const bs=F.b.map(byId).filter(Boolean);if(!bs.length){S.fire=null;return}
 if(!F.on&&g>=F.g0&&g<F.g1){F.on=true;const n=DB(bs[0]).n;news(`Feuer im ${n}!${fwB()?' Die Feuerwehr rückt aus.':''}`);if(!window.TUT&&S.simGh==null)toast(`Feuer im ${n}!`)}
 if(g<F.g1)return;S.fire=null;const n=DB(bs[0]).n;
 if(F.stop){news(`Die Feuerwehr hat den Brand im ${n} gelöscht, bevor Schaden entstand.`);press('Brand rechtzeitig gelöscht',`Im ${n} brach Feuer aus. Die freiwillige Feuerwehr war schnell zur Stelle und konnte Schlimmeres verhindern.`);return}
 bs.forEach((b,i)=>burnB(b,i?F.dmg*.7:F.dmg));
 news(`${n} ist ${F.dmg>=.6?'bis auf die Mauern ausgebrannt':'teilweise ausgebrannt'}${bs[1]?`, das Feuer griff auf ${DB(bs[1]).n} über`:''}.${fwB()?' Die Feuerwehr hat den Schaden begrenzt.':''} Wiederaufbau über das Gebäude.`);
 press('Großfeuer im Dorf',`Ein Brand hat ${n}${bs[1]?' und '+DB(bs[1]).n:''} schwer beschädigt. ${fwB()?'Die freiwillige Feuerwehr verhinderte Schlimmeres.':'Das Dorf hat noch keine Feuerwehr.'}`)}
function burnB(b,d){b.burn=Math.max(.2,Math.min(1,d));b.ann=1;const W=curW();
 if(DB(b).kind==='house'){const hl=S.p.filter(p=>p.home===b.id),gs=new Map();for(const p of hl){const k=p.apt||0;if(!gs.has(k))gs.set(k,[]);gs.get(k).push(p)}
  for(const[apt,g]of gs){const hosts=S.b.filter(h=>DB(h).kind==='house'&&built(h)&&h!==b&&S.p.some(q=>q.home===h.id&&!g.includes(q)));const host=hosts.find(h=>S.p.some(q=>q.home===h.id&&g.some(a=>!a.kid&&((a.friends||[]).includes(q.id)||kin(a,q)))))||hosts[0];
   if(!host){for(const p of g)p.shel={until:W+3,host:b.id,from:b.id,apt};continue}const hp=S.p.find(q=>q.home===host.id);
   for(const p of g){p.home=host.id;p.apt=hp?hp.apt||0:0;p.shel={until:W+3,host:host.id,from:b.id,apt}}
   news(LANG==='en'?`${g.length>1?'The '+g[0].sur+' family':pName(g[0])} ${g.length>1?'are':'is'} staying with ${hp?pName(hp):'neighbours'} after the fire. If the ${tr(DB(b).n)} is not rebuilt within three weeks and no free flat turns up, ${g.length>1?'they':(g[0].sex==='f'?'she':'he')} will move away.`:`${g.length>1?'Familie '+g[0].sur:pName(g[0])} kommt nach dem Brand bei ${hp?pName(hp):'Nachbarn'} unter. Wird ${DB(b).n} nicht in drei Wochen wieder aufgebaut und findet sich keine freie Wohnung, ${g.length>1?'ziehen sie':'zieht '+(g[0].sex==='f'?'sie':'er')} weg.`)}
  ensureBeds()}
 rebuildNet()}
// Wiederaufbau: Bauzeit wie ein halber Neubau, danach ziehen die Bewohner zurück
function rebuildB(b){const c=rebuildCost(b);if(!pay(c))return false;const dur=(DB(b).kind==='house'?20000:30000)*(.4+.6*b.burn);b.burn=0;b.done=now()+dur;b.dur=dur;b.ann=0;
 const back=S.p.filter(p=>p.shel&&p.shel.from===b.id);for(const p of back){p.home=b.id;p.apt=p.shel.apt||0;p.shel=null}if(back.length)news(`${back[0].sur} ${back.length>1?'ziehen':'zieht'} zurück in ${DB(b).n}, sobald es fertig ist.`);
 ensureBeds();rebuildNet();save();return true}
// Bürgermeister und Gemeinderat ziehen nie weg, sie warten auf den Wiederaufbau
{const o=shelterWeek;shelterWeek=function(W){for(const p of S.p)if(p.shel&&p.shel.from&&(S.mayor===p.id||(S.council||[]).includes(p.id)||S.p.some(q=>q.shel&&q.shel.from===p.shel.from&&q.fam===p.fam&&(S.mayor===q.id||(S.council||[]).includes(q.id)))))p.shel.until=Math.max(p.shel.until,W+1);
 for(const p of S.p)if(p.shel&&p.shel.from&&p.shel.host===p.shel.from){const h=S.b.find(x=>DB(x).kind==='house'&&built(x)&&x.id!==p.shel.from&&S.p.some(q=>q.home===x.id&&q!==p));if(h){p.home=h.id;p.shel.host=h.id}}return o(W)}}
// Arbeiter abgebrannter Gewerbe räumen tagsüber auf und warten auf den Wiederaufbau
{const o=targetOf;targetOf=function(p,g){const F=S.fire;if(F&&F.on&&!p.kid){const fb=fwB();if(fb&&(fb.mem||[]).includes(p.id)){const b=byId(F.b[0]);if(b&&b.ent){const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'ff'+b.id,tile:b.ent,anim:'fork',roam:[[c[0]-1.4,c[1]+1.6],[c[0]+1.6,c[1]+1.2],[c[0]+.3,c[1]+2],[c[0]-1.8,c[1]-.4]]}}}}
 const r=o(p,g);const h=g%24,dow=Math.floor(g/24)%7;
 if(p.job&&!p.kid){const b=byId(p.job);if(b&&b.burn&&b.ent&&worksOn(p,dow,CARE)&&h>=8&&h<15){const c=[b.x+DB(b).w/2,b.y+DB(b).h/2];return{key:'fr'+b.id,tile:b.ent,anim:'chop',roam:[[c[0]-1.2,c[1]+1.4],[c[0]+1.4,c[1]+1]]}}}
 const fb=fwB();if(fb&&fb.ent&&(dow===1||dow===3)&&h>=17.6&&h<18.6&&(fb.mem||[]).includes(p.id)&&!p.sick&&!badWx(g)){const c=[fb.x+DB(fb).w/2,fb.y+DB(fb).h/2];return{key:'fp'+fb.id,tile:fb.ent,anim:'chat',roam:[[c[0]+1.6,c[1]+.4],[c[0]+1.6,c[1]-.5],[c[0]+.4,c[1]+1.6],[c[0]-.5,c[1]+1.6]]}}
 return r}}
// Flammen beim Brand, Ruß und verkohlte Balken danach
function fireDraw(c,b,cx,cy,t){const d=DB(b),P=isoP(cx,cy),F=S.fire,on=F&&F.on&&F.b.includes(b.id);
 if(b.burn){c.save();c.globalAlpha=.22;c.fillStyle='#1a1418';const hw=d.w/2-.1,hh=d.h/2-.1;c.beginPath();for(const[a,bb,z]of[[-hw,hh,0],[hw,hh,0],[hw,-hh,0],[hw,-hh,22],[hw,hh,22],[-hw,hh,22]]){const p=P(a,bb,z);c.lineTo(p[0],p[1])}c.closePath();c.fill();c.restore();
  for(let k=0;k<4;k++){const a=P(-d.w/2+.3+k*(d.w-.6)/3,d.h/2-.2,10+hsh(b.id,k)*14),e=P(-d.w/2+.5+k*(d.w-.6)/3,-d.h/2+.3,4+hsh(k,b.id)*10);ln(c,a,e,'#2a2024',LW*2.4)}
  if(Math.random()<.04){const p=P(hsh(b.id,9)-.5,0,20);parts.push({x:p[0],y:p[1],vx:3,vy:-8,l:0,ml:4,r:4,k:0})}}
 if(on){const n=4+d.w*2;for(let k=0;k<n;k++){const a=(k+.5)/n,x=-d.w/2+a*d.w,yy=(hsh(k,3)-.5)*d.h*.6,p=P(x,yy,18+hsh(k,7)*14),fl=10+6*Math.sin(t*9+k*1.7)+hsh(k,5)*8;
   c.fillStyle='rgba(255,120,40,.85)';c.beginPath();c.moveTo(p[0]-6,p[1]);c.quadraticCurveTo(p[0]-4,p[1]-fl*.6,p[0]+Math.sin(t*7+k)*2,p[1]-fl);c.quadraticCurveTo(p[0]+4,p[1]-fl*.6,p[0]+6,p[1]);c.fill();
   c.fillStyle='rgba(255,220,90,.9)';c.beginPath();c.moveTo(p[0]-3,p[1]);c.quadraticCurveTo(p[0]-2,p[1]-fl*.4,p[0],p[1]-fl*.6);c.quadraticCurveTo(p[0]+2,p[1]-fl*.4,p[0]+3,p[1]);c.fill()}
  if(Math.random()<.35){const p=P((Math.random()-.5)*d.w,0,34);parts.push({x:p[0],y:p[1],vx:4+Math.random()*4,vy:-18,l:0,ml:3,r:6,k:0})}}}
setInterval(()=>{if(S&&S.fire)fireRun()},1500);
// Bedienung: Wiederaufbau im Gebäude-Fenster, Feuerwehr verwalten
function burnHtml(b){const c=rebuildCost(b),ws=workers(b).length,res=S.p.filter(p=>p.shel&&p.shel.from===b.id);
 return`<div class="kasse" style="background:#ffe1dc"><b>${b.burn>=.6?'Ausgebrannt':'Brandschaden'}</b><p>${b.burn>=.6?'Nur die Mauern stehen noch.':'Dach und Innenräume sind verkohlt.'} Bis zum Wiederaufbau ist hier nichts in Betrieb.${ws?(LANG==='en'?` ${ws} ${ws===1?'person stays employed, clears up during the day and waits.':'people stay employed, clear up during the day and wait.'}`:` ${ws} ${ws===1?'Person bleibt':'Leute bleiben'} angestellt, räumt tagsüber auf und wartet.`):''}${res.length?` ${res.length} Bewohner kommen woanders unter und ziehen nach dem Wiederaufbau zurück.`:''}</p><div class="row" style="margin:0"><button class="btn" data-rebuild${S.pts<c?' disabled':''}>Wieder aufbauen · ${c}</button></div></div>`}
{const o=bldPanel;bldPanel=function(){const b=byId(roomB);if(b&&b.burn){$('pT').textContent=DB(b).n;$('pB').innerHTML=burnHtml(b)+`<p>${esc(DB(b).d)}</p><div class="row"><button class="btn light" data-del>Abreißen · ${demoCost(b)}</button></div>`;return}return o()}}
function fwHtml(b){const ms=fwMem(b),lv=b.fwl||0,nx=FW_LV[lv+1],eff=Math.round(fwEff()*100);
 let h=`<div class="kasse"><b>Freiwillige Feuerwehr · ${ms.length} von ${FW_MAX}</b><p>Die Mitglieder haben ganz normal ihre Arbeit und üben dienstags und donnerstags nach Feierabend eine Stunde. Wer allein kleine Kinder hat, kann nicht mitmachen.</p>`;
 h+=`<p><b>Schlagkraft: ${eff} %</b> · Ausrüstung: ${FW_LV[lv].n}. Mit voller Schlagkraft wird fast die Hälfte der Brände gelöscht, bevor etwas passiert, sonst bleibt im Mittel 60 % weniger Schaden. Ab 6 Mitgliedern ist die Mannschaft vollständig.</p>`;
 h+=nx?`<button class="btn light" data-fwup${S.pts<Math.round(nx.p*priceI())?' disabled':''}>Neue Ausrüstung: ${nx.n} · ${Math.round(nx.p*priceI())}</button>`:'<p>Beste Ausrüstung.</p>';h+='</div><h3>Mitglieder</h3>';
 for(const p of ms)h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${esc(jobName(p))}</span></div><button class="btn light" data-fwrem="${p.id}">Austreten</button></div>`;
 if(!ms.length)h+='<p>Noch niemand dabei.</p>';
 if(ms.length<FW_MAX){h+='<h3>Wer mitmachen kann</h3>';const cand=adults().filter(p=>!(b.mem||[]).includes(p.id)).map(p=>({p,w:fwWhyNot(p)})).sort((a,c)=>(!!a.w-!!c.w));
  for(const{p,w}of cand.slice(0,24))h+=`<div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(pName(p))}</b><span>${w?esc(w):esc(jobName(p))}</span></div>${w?'':`<button class="btn light" data-fwadd="${p.id}">Aufnehmen</button>`}</div>`}
 return h}
