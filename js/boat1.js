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
const meetW=b=>{const d=DB(b),w=(d.sea||[1,1,1,1])[SEA];if(b.type!=='bootsverleih')return w;return iced()?0:w*Math.min(1,rentUsable(b)/2)};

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
{const o=drawYard;drawYard=function(c,t0,x,y,t,lit,L,ref){if(t0!=='shed')return o(c,t0,x,y,t,lit,L);let inside=true;if(ref&&ref.b){const fb=fishBoats(ref.b).find(q=>q.k==='small'&&shedsOf(ref.b)[q.i]===ref.y);inside=!fb||!!fb.shed;if(ref.b.type==='flusshafen'){const hb=harborBoats(ref.b).find(q=>shedsOf(ref.b)[q.i]===ref.y);inside=!hb||!!hb.shed}}drawShed(c,x,y,t,inside)}}
YARD.shed={n:'Bootsverschlag',p:0,d:'Bootsverschlag der Fischerei.',kid:0,hide:1};

// ---------- Bootsverschlag aufstellen ----------
let SHP=null;
function shedOK(b,x,y){if(!inMap(x,y))return'Außerhalb der Karte.';const d=DB(b);if(x<b.x-4||y<b.y-4||x>=b.x+d.w+4||y>=b.y+d.h+4)return b.type==='flusshafen'?'Nur in der Nähe des Flusshafens (bis 4 Felder).':'Nur in der Nähe der Fischerei (bis 4 Felder).';const i=ix(x,y);
 if(OCC[i])return'Hier steht ein Gebäude.';if(ROAD[i]||PLZ[i])return'Nicht auf den Weg.';if(TT[i])return'Nicht ins Wasser.';if(ELEV[i])return'Zu steil.';if(TREE[i])return'Erst roden.';if(yardAt(i))return'Hier steht schon etwas.';
 for(const o of S.b)if(o.ent&&o.ent[0]===x&&o.ent[1]===y)return'Hier ist ein Eingang.';return''}
function shedStart(b){cancelPreview();$('room').hidden=true;roomViews();closePanel();mode='shed';SHP={b:b.id,at:null};focusB(b,1.3);shedBar()}
function shedBar(){$('mX').textContent=SHP&&SHP.at?'Zurück':'Fertig';if(SHP&&SHP.at){showBar(`<b>Bootsverschlag mit Ruderboot</b> hier aufstellen? ${shedPrice()} Punkte.`,true,'Kaufen · '+shedPrice());return}showBar(byId(SHP.b)&&byId(SHP.b).type==='flusshafen'?'<b>Bootsverschlag:</b> Tippe ein grünes Feld nahe dem Flusshafen an. Im Verschlag steht gleich ein Boot.':'<b>Bootsverschlag:</b> Tippe ein grünes Feld nahe der Fischerei an. Im Verschlag steht gleich ein Ruderboot.',false,null);$('mOK').hidden=true}
function shedTap(sx,sy){if(!SHP)return;const b=byId(SHP.b),[x,y]=w2t(...s2w(sx,sy)),e=shedOK(b,x,y);if(e){toast(e);return}SHP.at=[x,y];shedBar()}
function shedBuy(){const b=byId(SHP.b);if(!b||!SHP.at)return;cfAsk(`Bootsverschlag mit Ruderboot für ${shedPrice()} Punkte kaufen?`,()=>{if(!SHP||!SHP.at)return;const[x,y]=SHP.at;if(shedOK(b,x,y)){toast(shedOK(b,x,y));return}if(!pay(shedPrice()))return;bbIncome(shedPrice());b.yard=b.yard||[];b.yard.push({t:'shed',x,y});
 const c=W2(x+.5,y+.5);puff(c[0],c[1]-14,10);SHP.at=null;toast('Der Bootsverschlag steht, das Boot liegt bereit.');BPLAN.key='';save();if(shedsOf(b).length>=DB(b).slots)shedEnd();else shedBar()})}
function shedEnd(){const b=SHP&&byId(SHP.b);SHP=null;mode=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';if(b){openRoom(b);roomTab='wb';renderRoomSide()}}
{const o=quitMode;quitMode=function(){SHP=null;return o()}}
{const o=endMode;endMode=function(){if(mode==='shed'){if(SHP&&SHP.at){SHP.at=null;shedBar();return}shedEnd();return}return o()}}
{const o=tap;tap=function(sx,sy){if(mode==='shed'){shedTap(sx,sy);return}return o(sx,sy)}}
{const ok0=$('mOK').onclick;$('mOK').onclick=e=>{if(mode==='shed'&&SHP){shedBuy();return}return ok0(e)}}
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
