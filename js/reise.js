// ---------- Reiseverkehr und Schiffe (6.81, Finn) ----------
// Nur an der Küste (Finn): Daheim gibt es keine Durchreisenden, Besucher kommen dort übers Gasthaus (Wanderer in boat.js).
// Reiter, Wagen und Fußreisende haben eine echte Reise: Sie kommen am Kartenrand oder mit dem Dampfer an, besuchen ein bis drei Orte und verlassen die Karte wieder.
// Dann kommt jemand Neues. An der Küste geht es zwischen Festland und Inseln nur mit der Fähre: anstellen, an Bord gehen, mitfahren, drüben weiterziehen.
// TRAF hält alle Reisenden, daheim ist es leer. x/y sind Kartenfelder der ganzen Nordküste (minus S.tal.ox/oy = Dorffelder).
// Ist TRAF leer (Dorfwechsel, lange Pause), baut reiTick den Verkehr neu auf und spielt ihn ein paar Minuten vor, damit niemand am Rand klumpt.
const REIV={fuss:1.1,reit:1.45,cart:1.2},REIW={fuss:.8,reit:1.6,cart:2.6},REIPX={fuss:13,reit:36,cart:62};
const REIFROM=['Bergen','Lübeck','Ribe','Visby','Aalborg','Kiel','Stralsund','Tondern','Rostock','Husum','Wismar','Flensburg'];
const REIWHY={fuss:[['besucht Verwandte','is visiting relatives'],['ist auf der Walz','is on the road learning a trade'],['sucht Arbeit','is looking for work'],['malt die Küste','is painting the coast'],['reist zu einer Hochzeit','is travelling to a wedding'],['sammelt alte Lieder','is collecting old songs']],
 reit:[['bringt Briefe','is carrying letters'],['will Vieh kaufen','wants to buy cattle'],['vermisst das Land','is surveying the land'],['reist in Geschäften','is travelling on business'],['ist auf dem Weg zu einem Kranken','is on the way to a patient']],
 cart:[['bringt Salz und Stoffe','is bringing salt and cloth'],['fährt Heringsfässer','is hauling barrels of herring'],['bringt Mehl und Saatgut','is bringing flour and seed'],['liefert Werkzeug','is delivering tools'],['zieht mit Hausrat um','is moving house']]};
const reiR=a=>a[Math.random()*a.length|0];
let REIN=0;
function reiPers(sex){sex=sex||(Math.random()<.62?'m':'f');REIN++;return{id:-20000-REIN,first:reiR(sex==='m'?M_NAMES:F_NAMES),sur:reiR(SURN),sex,kid:false,look:{c:reiR(COATS),h:reiR(HATS),r:reiR(HAIR),hs:Math.random()*3|0}}}
// Kürzeste Wege: cost(j,von) = Kosten des Felds, 0 = gesperrt. hit(j) = Ziel erreicht
function reiWay(w,h,from,hit,cost,max){const n=w*h,D=new Float64Array(n).fill(1e18),V=new Int32Array(n).fill(-1),Q=[[0,from]];D[from]=0;let it=0;
 const push=e=>{let i=Q.length;Q.push(e);while(i){const p=(i-1)>>1;if(Q[p][0]<=e[0])break;Q[i]=Q[p];i=p}Q[i]=e},pop=()=>{const r=Q[0],e=Q.pop();if(Q.length){let i=0;for(;;){let c=2*i+1;if(c>=Q.length)break;if(c+1<Q.length&&Q[c+1][0]<Q[c][0])c++;if(Q[c][0]>=e[0])break;Q[i]=Q[c];i=c}Q[i]=e}return r};
 while(Q.length&&it++<(max||9e4)){const[d,j]=pop();if(d>D[j])continue;if(hit&&hit(j)){const p=[];for(let c=j;c>=0;c=V[c])p.push(c);return p.reverse()}
  const x=j%w,y=j/w|0;for(const[a,b]of NB){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const q=X+Y*w,c=cost(q,j);if(!c)continue;const e=d+c;if(e<D[q]){D[q]=e;V[q]=j;push([e,q])}}}
 return hit?null:{D,V}}
const REIC=new Map();let REICK='';
function reiCache(k,fn){talWorld(S.vid||0);const key=netVer+'|'+TALWK+S.vid+'|'+GX0+','+GY0+','+GW;if(key!==REICK){REICK=key;REIC.clear()}if(REIC.has(k))return REIC.get(k);if(REIC.size>400)REIC.clear();const r=fn();REIC.set(k,r);return r}

// ----- Küste: Straßennetz der ganzen Karte -----
const reiOwn=j=>{const x=j%TALW-S.tal.ox,y=(j/TALW|0)-S.tal.oy;return inMap(x,y)?ix(x,y):-1};
const reiRd=(W,j)=>{const i=reiOwn(j);return i>=0?walkable(i):W.RD[j]>0};
const reiSide=(q,f)=>{const a=reiOwn(q),b=reiOwn(f);return a>=0&&b>=0&&!talOpenSea(a)&&!talOpenSea(b)&&brSide(b,a)};
const reiFree=(W,j)=>{const i=reiOwn(j);if(i>=0)return passable(tX(i),tY(i))&&!TREE[i];return!W.B[j]&&W.T[j]!==1&&W.T[j]!==4&&W.E[j]<2&&!W.R[j]};
function reiCoastWay(a,b){return reiCache(a+'>'+b,()=>{if(a===b)return[a];const W=talWorld(S.vid||0),hit=j=>j===b;return reiWay(TALW,TALH,a,hit,(q,f)=>reiRd(W,q)&&!reiSide(q,f)?1:0)||reiWay(TALW,TALH,a,hit,(q,f)=>reiSide(q,f)?0:reiRd(W,q)?1:reiFree(W,q)?5:0)})}
const reiPier=(c,isl)=>{talRoads();const q=TFERRY[c][isl?1:0];return q[0]+q[1]*TALW};
// Ziele auf einem Platz: Türen von Betrieben und Treffpunkten, die an einer Straße liegen. Ohne Dorf: auf den Inseln das Ende der Inselstraße (Ausflug)
function reiDoors(p){return reiCache('T'+p,()=>{const W=talWorld(S.vid||0),out=[],mine=S.tal.p===p;
 if(mine)for(const b of S.b){const d=DB(b);if(!d||!b.ent||!built(b)||b.dec||d.kind!=='work'&&d.kind!=='meet')continue;const j=b.ent[0]+S.tal.ox+(b.ent[1]+S.tal.oy)*TALW;out.push({j,inn:/^(wegstation|talherberge|tauschstand)$/.test(b.type)?1:0,b:b.id,w:/^(wegstation|talherberge)$/.test(b.type)?4:1})}
 else for(const b of W.BL){if((b.x/TALP|0)+(b.y/TALP|0)*TALC!==p)continue;let j=-1;for(let r=1;r<3&&j<0;r++)for(let y=-r;y<b.h+r&&j<0;y++)for(let x=-r;x<b.w+r;x++){const X=b.x+x,Y=b.y+y;if(X<0||Y<0||X>=TALW||Y>=TALH)continue;if(W.RD[X+Y*TALW]&&W.T[X+Y*TALW]!==4){j=X+Y*TALW;break}}if(j>=0)out.push({j,w:b.k==='house'?.4:1})}
 if(!out.length&&p>=TALC){const P=TRLIST[5+p-TALC];if(P)out.push({j:P[P.length-1],w:1,trip:1})}
 return out})}
const reiW=(a,f)=>{let s=0;for(const x of a)s+=f(x);let r=Math.random()*s;for(const x of a){r-=f(x);if(r<=0)return x}return a[a.length-1]};
function reiPlace(p){try{if(S.tal&&S.tal.p===p){const v=villages().find(v=>v.id===(S.vid||0));if(v&&v.name)return v.name}const t=talGet(),o=talMineAt(t,p);if(o){const v=villages().find(v=>v.id===o.vid);if(v)return v.name}const n=talNbAt(t,p);if(n)return n.name}catch(e){}return talName(p)}

// ----- Schiffe der Küste -----
// 6.86 (Finn): Schiffe gehören zu Dörfern. Jedes Küstendorf hat eine Fähre, sie fährt nur, wenn dort jemand arbeitet (ferDuty in schiffe.js). Dampfer baut man (BT.dampfer).
// FAEH: ein Eintrag je Dorf (p), hs = Heimatseite 0 Festland, 1 Insel. st rest = liegt am Heimatplatz neben dem Steg, dock = nimmt Leute auf, sail = quert.
// Der Heimatplatz liegt seitlich, am Stegkopf legt nur das Boot von drüben an. So stehen sich zwei Fähren und ein Dampfer nie im Weg.
// Dampfer: ziehen durch den Sund und halten an jedem Festlandhafen,
// manchmal auch an Inseln (D.isl = Spalten mit Inselhalt, je Fahrt neu gewürfelt), bringen Leute von Hafen zu Hafen und verlassen dann die Karte. Hafen h: 0 bis 3 Festland, 4 bis 7 Insel (wie TALPL).
const FERN=['Grete','Hanne','Stina','Wiebke','Antje','Elske','Frauke','Martje'],DAMN=['Nordstern','Seeadler','Möwe','Albatros','Polarlicht','Sturmvogel','Kormoran','Eisvogel'],REISH=99.2;
let FAEH=[],DAMP=[],HLOCK=[null,null,null,null];
// Belegt eine Fähre die Fahrrinne, steht FLK[c] in HLOCK, sonst der Dampfer selbst
const FLK=[{f:0},{f:1},{f:2},{f:3}];
// Anlegestellen richten sich nach den Stegenden (6.85)
const ferY=c=>{talRoads();return[TFERRY[c][0][1]+2.4,TFERRY[c][1][1]-1.4]};
const damB=c=>{talRoads();return[talHX(c)+2.9,TFERRY[c][0][1]-.7]};
// Insel (6.87, Finn: Platz für Dampfer und beide Fähren zugleich): östlich längs am Steg. Wo dort Strand ist, schräg vor dem Stegkopf
const DAMI=[[2.9,1],[3.9,-2.75]];let DAMIG=null,DAMIC=[];
const damI=c=>{talRoads();const G=talGrid();if(DAMIG!==G){DAMIG=G;DAMIC=[];DAMPC={}}if(DAMIC[c])return DAMIC[c];const[hx,hy]=TFERRY[c][1],sea=(x,y)=>G.T[Math.floor(x)+Math.floor(y)*TALW]===4;
 const ok=q=>{for(let k=-1.7;k<=1.71;k+=.34)for(const n of[-.35,.35])if(!sea(hx+q[0]+k+n,hy+q[1]-k+n))return false;return true},q=DAMI.find(ok)||DAMI[1];return DAMIC[c]=[hx+q[0],hy+q[1]]};
// Heimatplatz der Fähre von Dorf p: westlich neben dem Steg
const ferHome=p=>{talRoads();const c=p%TALC,q=TFERRY[c][p<TALC?0:1];return p<TALC?[talHX(c)-1.7,q[1]+.8]:[q[0]-1.3,q[1]+1.7]};
const ferBerth=(F,s)=>s===F.hs?ferHome(F.p):[talHX(F.c)+.5,ferY(F.c)[s]];
function damPath(dir,isl){const Y0=REISH-dir*1.2,P=[],C=dir<0?[3,2,1,0]:[0,1,2,3];P.push([dir<0?TALW+9:-9,Y0]);const st=[];
 const smooth=A=>{for(let k=0;k<3;k++){const B=[A[0]];for(let i=0;i<A.length-1;i++){const a=A[i],b=A[i+1];if(i)B.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]);if(i<A.length-2)B.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}B.push(A[A.length-1]);A=B}return A};
 let cur=[P[0]],all=[];const island=(c,cy)=>{if(!isl||!isl.includes(c))return;const h=talHX(c),b=damI(c),hy=TFERRY[c][1][1];all.push(...smooth([cur[0],[h+4,cy+9.6],[h+3.6,b[1]-6],b]));st.push([all.length-1,c+4]);cur=dir<0?[b,[h+3,hy-3.5],[h-2,hy-6],[h-8,Y0+1],[h-14,Y0]]:[b,[h+5,b[1]-3.5],[h+8,Y0+.5],[h+12,Y0]]};
 for(const c of C){const h=talHX(c),b=damB(c),cy=TFERRY[c][0][1]-6;if(dir<0){cur.push([h+16,Y0],[h+9,Y0-2],b);all.push(...smooth(cur));st.push([all.length-1,c]);cur=[b,[h+4.6,cy+10.4],[h-1,Y0],[h-9,Y0]];island(c,cy)}else{cur.push([h-10,Y0],[h-1,Y0],[h+3.4,cy+9.6],b);all.push(...smooth(cur));st.push([all.length-1,c]);cur=[b,[h+9,Y0-2],[h+16,Y0]];island(c,cy)}}
 cur.push([dir<0?-9:TALW+9,Y0]);all.push(...smooth(cur));const L=[0];for(let i=1;i<all.length;i++)L.push(L[i-1]+Math.hypot(all[i][0]-all[i-1][0],all[i][1]-all[i-1][1]));return{P:all,L,st:st.map(([i,c])=>[L[i],c])}}
let DAMPC={};
const damWay=(d,isl)=>{damI(0);const k=d+':'+(isl||'');return DAMPC[k]||(DAMPC[k]=damPath(d,isl))};
const damRun=()=>{const own=S.tal.p-4,a=[0,1,2,3].filter(c=>Math.random()<(c===own?.5:.25));while(a.length>2)a.splice(Math.random()*a.length|0,1);return a};
function reiAt(W,s){const L=W.L;let a=0,b=L.length-1;if(s<=0)return W.P[0];if(s>=L[b])return W.P[b];while(b-a>1){const m=(a+b)>>1;if(L[m]<=s)a=m;else b=m}const u=(s-L[a])/((L[b]-L[a])||1);return[W.P[a][0]+(W.P[b][0]-W.P[a][0])*u,W.P[a][1]+(W.P[b][1]-W.P[a][1])*u]}
function reiShipsInit(){HLOCK=[null,null,null,null];FAEH=[];DAMP=[];SHT0=0;shipSync()}
const ferLoad=F=>F.ab.reduce((s,v)=>s+REIPX[v.kind],0);
const ferBusy=F=>TRAF.some(v=>v.st==='board'&&v.sh===F),ferReady=F=>F.st==='dock'&&!(F.off&&F.off.length)&&F.tm>8&&!ferBusy(F),ferGo=F=>F.duty||F.side!==F.hs;
function ferSail(F){F.a=ferBerth(F,F.side);F.b=ferBerth(F,1-F.side);F.u=0;F.st='sail';HLOCK[F.c]=FLK[F.c]}
// Fährt von Seite s der Route c noch ein Boot ab?
const ferGoing=(c,s)=>FAEH.some(F=>F.c===c&&(F.duty||F.st!=='rest'&&(F.st==='sail'?1-F.side:F.side)===s&&s!==F.hs));
function reiFerry(F,dt){const c=F.c;F.tm+=dt;
 if(F.st==='sail'){const L=Math.abs(F.b[1]-F.a[1]),dn=F.u*L,v=Math.min(1.6,.1+(L-dn)*.35,.1+dn*.35);F.u=Math.min(1,F.u+v*dt/L);if(1-F.u<.002)F.u=1;
  // Gegenverkehr: Festlandboote halten sich westlich, Inselboote östlich
  F.x=F.a[0]+(F.b[0]-F.a[0])*F.u+Math.sin(F.u*Math.PI)*(F.hs?1.7:-1.7);F.y=F.a[1]+(F.b[1]-F.a[1])*F.u;F.fx=F.b[1]>F.a[1]?-1:1;
  if(F.u>=1){F.side=1-F.side;F.st='dock';F.tm=0;F.off=F.ab;F.ab=[];F.offT=.6}
  if(HLOCK[c]===FLK[c]&&!FAEH.some(G=>G.c===c&&G.st==='sail'&&!(G.b[1]>G.a[1]&&G.y>REISH+5)))HLOCK[c]=null;return}
 if(F.st==='rest'){if(!F.duty)return;F.st='dock';F.tm=0}
 if(F.off&&F.off.length){F.offT-=dt;if(F.offT<=0){const v=F.off.shift();F.offT=1.4;reiLand(v,F.x,F.y,reiPier(c,F.side))}F.tm=0;return}F.off=null;
 // Feierabend: am Heimatplatz festmachen, wer noch an Bord ist, steigt wieder aus
 if(!ferGo(F)){if(ferBusy(F))return;if(F.ab.length){F.off=F.ab;F.ab=[];F.offT=.6;return}F.st='rest';return}
 if(!ferBusy(F)&&F.tm<30){const v=TRAF.filter(v=>v.wt&&v.q&&v.q.k==='f'&&v.q.c===c&&v.q.s===F.side&&ferLoad(F)+REIPX[v.kind]<=100).sort((a,b)=>a.qn-b.qn)[0];if(v)reiBoard(v,F)}
 if(HLOCK[c]||!ferReady(F))return;const G=FAEH.find(G=>G!==F&&G.c===c&&G.st!=='rest');
 // Zwei Fähren tauschen die Seiten gleichzeitig. Liegen beide am selben Steg, fährt zuerst die, die dort nicht zu Hause ist
 if(G){if(G.st==='sail')return;if(G.side===F.side){if(F.side===F.hs)return}else if(ferGo(G)){if(!ferReady(G))return;ferSail(G)}}
 ferSail(F)}
// Dampferwoche zu Ende: Reisende gehen von Bord (die Karte bekommt neue), das Schiff liegt am eigenen Liegeplatz
function damHome(D){for(const v of TRAF.filter(v=>v.sh===D))reiGone(v);D.ab=[];D.off=null;D.st='moor';D.mv=0;D.lk=null;for(let c=0;c<4;c++)if(HLOCK[c]===D)HLOCK[c]=null}
const damAny=()=>DAMP.some(D=>D.run);
function reiShips(dt){SHT0-=dt;if(SHT0<=0){SHT0=2;shipSync()}for(const F of FAEH)reiFerry(F,dt);
 for(const D of DAMP){if(!D.run){if(D.st!=='moor')damHome(D);if(D.moor){D.x=D.moor[0];D.y=D.moor[1];D.fx=1}else D.x=-99;continue}
  if(D.st==='moor'){const k=DAMP.filter(o=>o.run&&o.st!=='moor').length;D.st='off';D.dir=k%2?1:-1;D.tm=(k>>1)*70+(k%2)*35;D.x=-99}
  D.tm-=dt;D.mv=0;if(D.st==='off'){if(D.tm>0||DAMP.some(o=>o!==D&&o.run&&o.st!=='off'&&o.st!=='moor'&&o.dir===D.dir&&o.s<34))continue;D.st='sail';D.s=0;D.nx=0;D.ab=[];D.isl=damRun();
    for(const v of TRAF)if(v.st==='off'&&v.org==='d'&&D.ab.length<7){const p=v.plan[0].p;v.st='sea';v.sh=D;v.dh=p>=TALC&&!D.isl.includes(p-TALC)?p-TALC:p;D.ab.push(v)}}
  const W=damWay(D.dir,D.isl),next=W.st[D.nx];
  if(D.st==='dock'){const c=next[1];if(D.off&&D.off.length){D.offT-=dt;if(D.offT<=0){const v=D.off.shift();D.offT=1.3;reiLand(v,D.x,D.y,reiPier(c%4,c>=4))}D.tm=Math.max(D.tm,3)}
   const busy=TRAF.some(v=>v.st==='board'&&v.sh===D);if(!busy&&!(D.off&&D.off.length)&&D.tm>.5&&D.ab.length<12){const v=TRAF.filter(v=>v.wt&&v.q&&v.q.k==='d'&&v.q.h===c&&damTo(D,v.q.to)).sort((a,b)=>a.qn-b.qn)[0];if(v)reiBoard(v,D)}
   // Wer gleich da ist, wird noch mitgenommen
   if(D.tm<=0&&!TRAF.some(v=>v.st==='board'&&v.sh===D||D.tm>-15&&D.ab.length<12&&v.st==='go'&&!v.wt&&v.q&&v.q.k==='d'&&v.q.h===c&&v.rem<8&&damTo(D,v.q.to))){D.st='sail';D.nx++;D.lk=c%4}}
  else{// Vor einem Hafen warten, solange die Fähre gerade quert
   let lim=1e9;if(next){const c=next[1]%4;if(HLOCK[c]!==D){if(D.s>next[0]-29){if(!HLOCK[c])HLOCK[c]=D;else lim=Math.max(0,next[0]-27-D.s)}}lim=Math.min(lim,next[0]-D.s)}
   // Abstand zum Dampfer davor halten: Wer an einer Insel war, ist auf gleicher Strecke weiter hinten
   for(const o of DAMP)if(o!==D&&o.run&&o.dir===D.dir&&(o.st==='sail'||o.st==='dock')){const g=(o.x-D.x)*D.dir;if(g>0||g===0&&o.k<D.k)lim=Math.min(lim,Math.max(0,g-13))}
   if(D.lk!=null&&!(next&&next[1]%4===D.lk)&&D.s>W.st[D.nx-1][0]+16){if(HLOCK[D.lk]===D)HLOCK[D.lk]=null;D.lk=null}
   const back=D.nx?D.s-W.st[D.nx-1][0]:1e9,v=Math.min(2.3,.25+lim*.35,.35+back*.35),st=Math.min(lim,v*dt);if(st>1e-4){D.s+=st;D.mv=1}
   if(next&&next[0]-D.s<.03){D.st='dock';D.tm=11;D.off=D.ab.filter(v=>v.dh===next[1]);D.ab=D.ab.filter(v=>v.dh!==next[1]);D.offT=.8}
   if(D.s>=W.L[W.L.length-1]-.05){for(const v of D.ab)reiGone(v);D.ab=[];D.st='off';D.tm=18;D.dir=-D.dir;D.x=-99}}
  if(D.st!=='off'){const p=reiAt(W,D.s);D.x=p[0];D.y=p[1];D.fx=D.dir}}}
// Hält der Dampfer auf dieser Fahrt noch am Hafen h? Ohne Ziel (von der Karte weg) passt jeder
const damTo=(D,h)=>h==null||damWay(D.dir,D.isl).st.some((s,i)=>i>D.nx&&s[1]===h);
// Nächste Fahrt von Hafen a nach b, die man nach walk Sekunden Fußweg noch erreicht und dann höchstens max Sekunden abwartet
function damNext(a,b,walk,max){let best=1e9;for(const D of DAMP){if(D.st==='off'||D.st==='moor')continue;const W=damWay(D.dir,D.isl),st=W.st,i=st.findIndex((s,k)=>k>=D.nx&&s[1]===a);if(i<0||b!=null&&!st.some((s,k)=>k>i&&s[1]===b))continue;
  const wait=(st[i][0]-D.s)/2+(i-D.nx)*14+(D.st==='dock'?Math.max(0,D.tm):0)-walk;if(wait>-4&&wait<max)best=Math.min(best,wait)}return best<1e9}
function reiBoard(v,sh){v.wt=0;if(sh.isl)v.dh=v.q.to==null?-1:v.q.to;v.q=null;v.st='board';v.sh=sh;v.u=0;v.a=[v.x,v.y];const dx=sh.x-v.x,dy=sh.y-v.y;v.fx=dx-dy>=0?1:-1;v.ud=Math.max(.9,Math.hypot(dx,dy)/1.6)}
function reiLand(v,x,y,j){v.st='land';v.sh=null;v.dh=-1;v.col=(j%TALW)/TALP|0;v.reg=(j/TALW|0)>REISH?v.col:-1;v.u=0;v.a=[x,y];v.b=[j%TALW+.5,(j/TALW|0)+.5];v.j=j;const dx=v.b[0]-x,dy=v.b[1]-y;v.fx=dx-dy>=0?1:-1;v.ud=Math.max(.9,Math.hypot(dx,dy)/1.6);v.x=x;v.y=y}

// ----- Reisepläne -----
function reiGone(v){const w=TRAF.indexOf(v);if(w<0)return;TRAF[w]=reiNew(v.lv,3+Math.random()*22)}
function reiNew(kind,wait){return{kind:kind||(Math.random()<.42?'reit':Math.random()<.5?'fuss':'cart'),lv:kind||null,p:reiPers(),from:reiR(REIFROM),why:Math.random(),st:'off',w:wait||0,x:-99,y:-99,al:1,ph:Math.random()*6,ox:0,oy:0,fx:1,id:++REIN}}
// Ein bis drei Orte, das eigene Dorf bevorzugt. Im Plan stehen Ziele (v = Ort p mit Halt s, out = Abreise), den Weg dorthin sucht reiLeg erst beim Losgehen:
// zu Fuß, mit der Fähre oder mit einem Dampfer, der bald kommt. v.reg = Festland -1 oder Insel 0 bis 3, v.col = Spalte
function reiPlanC(v){const pl=[];const late=gNow()%24>=FH1-1;for(let p=0;p<TALPL.length;p++){if(p>=TALC&&(late||!ferGoing(p-TALC,0))&&!damAny())continue;const d=reiDoors(p);if(d.length)pl.push({p,d,w:(p===S.tal.p?6:d[0].trip?.6:2)*(p>=TALC&&TRAF.filter(o=>o.wt&&o.q&&o.q.k==='f'&&o.q.c===p-TALC).length>3?.2:1)})}// Lange Schlange an der Fähre: lieber woanders hin
 v.org=v.org||(!damAny()||Math.random()<.55?'w':'d');v.reg=-1;v.col=0;v.plan=[];const n=1+(Math.random()*2.4|0);
 for(let k=0;k<n&&pl.length;k++){const q=reiW(pl,x=>x.w);pl.splice(pl.indexOf(q),1);const d=reiW(q.d,x=>x.w);v.plan.push({t:'v',p:q.p,j:d.j,s:{t:'s',d:(d.inn?16:9)+Math.random()*(d.trip?26:16),p:q.p,trip:d.trip,b:d.b}})}
 v.plan.push({t:'out',sea:Math.random()<(v.org==='w'?.75:.35)})}
const reiQueue=(c,s)=>TRAF.filter(o=>o.q&&o.q.c===c&&o.q.s===s&&(o.wt||o.rem<12)).length;
// Auf der Insel fährt nichts mehr: im Dorf übernachten und später weitersehen
function reiNight(v){v.st='stay';v.fd=1.2;v.tm=14+Math.random()*10;v.cur={t:'s',p:v.reg+TALC,n:1};v.nt=(v.nt||0)+1;v.mv=0;if(v.nt>8)v.plan=[{t:'x'}]}
// Das Schiff kommt nicht mehr (Feierabend, Dampferpause): vom jetzigen Feld aus neu planen
function reiStrand(v){const k=v.q.k;v.wt=0;v.q=null;v.ws=0;v.path=[];v.rem=0;v.j=Math.floor(v.x)+Math.floor(v.y)*TALW;v.in=0;v.al=1;const P=v.plan;if(P[0]&&(P[0].t==='f'||P[0].t==='d'))P.shift();if(!P.length)P.push({t:'out'});
 if(k==='f'&&v.reg<0&&P[0].t==='v')P.shift();reiNext(v)}
// Ein Stück Weg zum Ziel it: legt die Schritte vorn in den Plan. Wer dabei übersetzt oder Dampfer fährt, sucht nach dem Anlegen neu (it bleibt im Plan)
function reiLeg(v,it){const R=v.reg,C=v.col,P=v.plan,out=it.t==='out',tR=out?-1:it.p<TALC?-1:it.p-TALC,tC=out?C:it.p%TALC,h=R>=0?R+TALC:C,walk=()=>{const [x,y]=reiXY(v.j),q=reiXY(reiPier(C,R>=0));return(Math.abs(x-q[0])+Math.abs(y-q[1]))/REIV[v.kind]},
  pier=(c,s)=>({t:'w',j:reiPier(c,s),q:{k:'f',c,s}}),late=gNow()%24>=FH1-1,sail=to=>P.unshift({t:'w',j:reiPier(C,R>=0),q:{k:'d',c:C,s:R>=0?1:0,h,to}},{t:'d'},...(to==null?[]:[it])),free=!v.nod&&reiQueue(C,R>=0?1:0)<3;v.nod=0;
 if(out&&it.sea&&free&&damNext(h,null,walk(),150)){sail(null);return}
 if(!out&&(tC!==C||tR>=0&&tR!==R&&(late||!ferGoing(tR,0)))&&free){const w=walk(),tos=tR>=0?[tR+TALC,tC]:[tC];for(const to of tos)if(damNext(h,to,w,130)){sail(to);return}}
 if(R>=0&&tR!==R){if(ferGoing(R,1)){v.nt=0;P.unshift(pier(R,1),{t:'f'},it);return}
  if(free&&damAny())for(let to=0;to<TALC;to++)if(damNext(h,to,walk(),200)){sail(to);return}
  P.unshift(it);reiNight(v);return 1}
 // Zu lange Schlange an der Fähre: diesen Ort auslassen
 if(tR>=0&&tR!==R){if(late||!ferGoing(tR,0)||reiQueue(tR,0)>3)return;P.unshift(pier(tR,0),{t:'f'},it);return}
 if(out){P.unshift({t:'w',j:TRLIST[0][0],out:1},{t:'x'});return}
 P.unshift({t:'w',j:it.j},it.s)}
const reiXY=j=>[j%TALW+.5,(j/TALW|0)+.5];
function reiGo(v,s){const P=reiCoastWay(v.j,s.j);if(!P)return false;
 // Über die Feldkanten laufen: Ecken werden abgeschnitten, Treppenwege zur Geraden, und niemand dreht sich bei jedem Feld um
 v.js=P;const Z=P.map(reiXY),Q=Z.length<3?Z:[Z[0],...Z.slice(1).map((q,i)=>[(q[0]+Z[i][0])/2,(q[1]+Z[i][1])/2]),Z[Z.length-1]];if(v.first){Q.unshift([Q[0][0]-2,Q[0][1]]);v.first=0;v.in=1;v.x=Q[0][0];v.y=Q[0][1]}
 if(s.out){const e=Q[Q.length-1];Q.push([e[0]-2,e[1]])}
 // Mitten im Feld neu losgelaufen: nicht erst zurück zur Feldmitte
 if(Q.length>1&&Math.hypot(v.x-Q[1][0],v.y-Q[1][1])<Math.hypot(Q[0][0]-Q[1][0],Q[0][1]-Q[1][1])-.01)Q.shift();
 v.path=Q;v.k=0;v.rem=Math.hypot(Q[0][0]-v.x,Q[0][1]-v.y);for(let i=1;i<Q.length;i++)v.rem+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);v.gone=0;v.st='go';v.q=s.q||null;v.wt=0;v.qn=0;v.cur=s;v.nv=netVer;return true}
function reiNext(v){const s=v.plan.shift();v.hid=0;if(!s||s.t==='x'){reiGone(v);return}
 if(s.t==='v'||s.t==='out'){if(!reiLeg(v,s))reiNext(v);return}
 if(s.t==='w'){if(!reiGo(v,s)){// Ziel nicht erreichbar: nächster Ort oder, wenn nichts mehr geht, abreisen
   if(s.q||s.out){reiGone(v);return}while(v.plan.length&&v.plan[0].t!=='v'&&v.plan[0].t!=='out')v.plan.shift();reiNext(v)}return}
 if(s.t==='s'){v.reg=s.p<TALC?-1:s.p-TALC;v.col=s.p%TALC;v.st='stay';v.tm=s.d;v.cur=s;v.hid=v.kind==='fuss'&&!s.trip?1:0;return}
 v.st='off';v.w=1}
let REIQ=0;
function reiMove(v,dt){let lim=0;if(v.q){const c=v.q.c,pr=v.q.s;for(const o of TRAF)if(o!==v&&o.wt&&o.q&&o.q.c===c&&o.q.s===pr&&(!v.wt||o.qn<v.qn))lim+=REIW[o.kind];if(!v.wt&&v.rem<=lim+.02){v.wt=1;v.qn=++REIQ}}
 let d=Math.min(REIV[v.kind]*dt,v.rem-lim);v.mv=d>1e-4;if(!v.mv){if(!v.q&&v.rem<.01)reiArr(v);return}v.ph+=dt*10;v.gone+=d;
 while(d>1e-6&&v.k<v.path.length){const w=v.path[v.k],dx=w[0]-v.x,dy=w[1]-v.y,l=Math.hypot(dx,dy);if(l<1e-6){v.k++;continue}const st=Math.min(l,d);v.x+=dx/l*st;v.y+=dy/l*st;d-=st;v.rem-=st;if(Math.abs(dx-dy)>.15*l)v.fx=dx-dy>0?1:-1;const u=Math.min(1,dt*3),q=v.q&&v.rem<6?.1:.17;v.ox+=(-dy/l*q-v.ox)*u;v.oy+=(dx/l*q-v.oy)*u;if(l-st<1e-6)v.k++}
 if(v.rem<.01){if(!v.q)reiArr(v);else if(!v.wt){v.wt=1;v.qn=++REIQ}}
 v.al=v.in&&v.gone<2?v.gone/2:v.cur.out&&v.rem<2?Math.max(0,v.rem/2):1}
function reiArr(v){v.j=v.js[v.js.length-1];v.in=0;v.rem=0;reiNext(v)}
// Straße umgebaut: Wer jetzt durch ein Haus oder über Wasser müsste, sucht vom jetzigen Feld einen neuen Weg
function reiCheck(v){v.nv=netVer;if(v.st!=='go'||!v.js)return;const W=talWorld(S.vid||0);for(let i=Math.max(0,v.k-2);i<v.js.length;i++){const j=v.js[i];if(reiRd(W,j)||reiFree(W,j))continue;
  const X=Math.floor(v.x),Y=Math.floor(v.y);v.j=X+Y*TALW;v.in=0;v.al=1;const s=v.cur;if(!reiGo(v,s))reiGone(v);return}}
function reiStep(dt){reiShips(dt);
 for(let i=0;i<TRAF.length;i++){const v=TRAF[i];if(v.nv!==netVer)reiCheck(v);
  // Dampfer war voll oder schon weg und so bald kommt keiner: nicht am Steg festsitzen, sondern Fähre oder Fußweg nehmen
  v.wd=v.wt&&v.q&&v.q.k==='d'?(v.wd||0)+dt:0;if(v.wd>200&&!damNext(v.q.h,v.q.to,0,60)){v.j=Math.floor(v.x)+Math.floor(v.y)*TALW;v.q=null;v.wt=0;v.wd=0;v.nod=1;v.plan.shift();if(!v.plan.length)v.plan.push({t:'out'});reiNext(v);continue}
  if((v.st==='go')&&v.q&&(v.q.k==='f'?!ferGoing(v.q.c,v.q.s):!damAny()||(v.ws=v.wt?(v.ws||0)+dt:0)>300)){reiStrand(v);continue}
  if(v.st==='go')reiMove(v,dt);else if(v.st==='stay'){v.mv=0;v.tm-=dt;if(v.fd>0){v.fd-=dt;v.al=Math.max(0,v.fd/1.2);if(v.fd<=0){v.hid=1;v.al=1}}if(v.tm<=0)reiNext(v)}
  else if(v.st==='board'||v.st==='land'){v.mv=1;v.ph+=dt*10;v.u+=dt/v.ud;const b=v.st==='board'?[v.sh.x,v.sh.y]:v.b,u=Math.min(1,v.u);v.x=v.a[0]+(b[0]-v.a[0])*u;v.y=v.a[1]+(b[1]-v.a[1])*u;v.ox*=.9;v.oy*=.9;
   if(v.u>=1){if(v.st==='board'){v.sh.ab.push(v);v.st='sea';v.plan.shift()}else reiNext(v)}}
  else if(v.st==='sea'){v.mv=0;v.x=v.sh.x;v.y=v.sh.y}
  else if(v.st==='off'){if(v.w>0){v.w-=dt;continue}if(v.plan&&v.org==='d'&&!damAny()){v.org='w';v.plan=null}if(!v.plan){reiPlanC(v);v.first=v.org==='w'?1:0}if(v.org==='w'){v.j=TRLIST[0][0];reiNext(v)}}}}
const reiWant=()=>{const h=gNow()%24;return h>=22||h<5?12:30};
let REIK='';
function reiTick(dt){if(!S||!S.b)return;if(!S.tal){TRAF.length=0;REIK='';return}
 const k=(S.vid||0)+'|'+S.tal.p,want=reiWant();
 if(REIK!==k||!TRAF.length){REIK=k;TRAF.length=0;REIQ=0;talRoads();reiShipsInit();for(let i=0;i<want;i++)TRAF.push(reiNew(null,Math.random()*260));for(let q=0;q<1000;q++)reiStep(.45)}
 // Nachts sind weniger unterwegs: Wer die Karte verlassen hat, wird nicht ersetzt
 for(let i=TRAF.length-1;i>=0&&TRAF.length>want;i--)if(TRAF[i].st==='off'&&TRAF[i].w>0)TRAF.splice(i,1);
 while(TRAF.length<want)TRAF.push(reiNew(null,2+Math.random()*30));
 reiStep(dt)}

// ----- Wer ist das? -----
const reiWhy=v=>{const L=REIWHY[v.kind],w=L[Math.floor(v.why*L.length)];return TLx(w[0],w[1])};
function reiGoal(v){const s=[v.cur&&v.st==='go'?v.cur:null,...(v.plan||[])].filter(Boolean),q=s.find(q=>q.t==='s'||q.t==='v'||q.t==='x'||q.t==='out'||q.t==='d'&&!s.some(z=>z.t==='v'));
 if(!q)return v.sh?TLx('reist mit dem Dampfer weiter','is travelling on by steamer'):TLx('zieht weiter','is moving on');
 if(q.p!=null)return TLx(`will nach ${reiPlace(q.p)}`,`is heading for ${reiPlace(q.p)}`);
 return q.t==='d'?TLx('will mit dem Dampfer weiter','will travel on by steamer'):TLx('zieht weiter','is moving on')}
function reiState(v){if(v.st==='stay')return v.cur.n?TLx(`übernachtet in ${reiPlace(v.cur.p)}`,`is staying overnight in ${reiPlace(v.cur.p)}`):v.cur.trip?TLx('macht einen Ausflug','is on an outing'):TLx(`macht Halt in ${reiPlace(v.cur.p)}`,`has stopped in ${reiPlace(v.cur.p)}`);
 if(v.wt&&v.q&&v.q.k==='d')return v.q.to==null?TLx('wartet auf den Dampfer','is waiting for the steamer'):TLx(`wartet auf den Dampfer nach ${reiPlace(v.q.to)}`,`is waiting for the steamer to ${reiPlace(v.q.to)}`);
 if(v.wt)return TLx('wartet auf die Fähre','is waiting for the ferry');return reiGoal(v)}
const reiFull=v=>`${v.p.first} ${v.p.sur} ${TLx('aus','from')} ${v.from}`;

// ----- Gäste in Gebäuden (6.85, Finn): antippen zeigt wie auf der Karte, woher sie kommen, warum sie reisen und wohin es geht -----
// Reisende, die gerade wirklich in diesem Betrieb Halt machen (zu Fuß, von der Karte verschwunden)
const reiInside=b=>S.tal?TRAF.filter(v=>v.st==='stay'&&v.hid&&v.cur&&v.cur.b===b.id):[];
const reiTap=v=>{v.p.wtxt=`${reiFull(v)} · ${reiWhy(v)} · ${reiState(v)} · ${reiGoal(v).replace(/^will nach/,'will dann nach').replace(/^zieht weiter/,'zieht dann weiter').replace(/^is heading for/,'then on to').replace(/^is moving on/,'then moving on')}`;return v.p};
// Grund und Ziel aus festen Zahlen, damit sie für denselben Gast immer gleich bleiben (steht nicht im Spielstand)
const gastWhy=(a,b)=>{const L=REIWHY.fuss,w=L[Math.floor(hsh(a,b)*L.length)];return TLx(w[0],w[1])};
const gastTo=(a,b,from)=>{if(S.tal){const L=TALPL.map((_,p)=>p).filter(p=>p!==S.tal.p&&(p<TALC||reiDoors(p).some(d=>!d.trip)));return reiPlace(L[Math.floor(hsh(a,b)*L.length)])}const L=REIFROM.filter(x=>x!==from);return L[Math.floor(hsh(a,b)*L.length)]};
const gastStay=n=>TLx(`bleibt noch ${n} ${n===1?'Nacht':'Nächte'}`,`stays ${n} more ${n===1?'night':'nights'}`);
const GWO={bed:['schläft gerade','is asleep'],stube:['sitzt in der Gaststube','is in the tavern room'],room:['ist auf dem Zimmer','is in the room'],out:['ist gerade unterwegs','is out at the moment']};
// Fährherberge
const herbSur=g=>SURN[Math.floor(hsh(g.out,g.bed*5+(g.b||0))*SURN.length)],herbInfo=g=>`${gastWhy(g.out+3,g.bed)} · ${TLx('will dann nach','then on to')} ${gastTo(g.out,g.bed+9)}`;
function herbTxt(g,wh){const w=GWO[wh]||GWO.room;return`${g.nm} ${herbSur(g)} ${TLx('aus','from')} ${g.from} · ${TLx(w[0],w[1])} · ${herbInfo(g)} · ${gastStay(Math.max(1,Math.round((g.out-gNow())/24)))}`}
// Gasthaus daheim: Wanderer und Kaufleute
const wandInfo=w=>`${w.m?TLx('sucht gute Ware','is looking for good wares'):gastWhy(w.id,3).replace('malt die Küste','malt Dörfer').replace('is painting the coast','is painting villages')} · ${TLx('will dann nach','then on to')} ${gastTo(w.id,8,w.from)}`;
function wandTxt(w,txt){const g=gNow(),n=Math.max(1,Math.round((w.dep-g)/24)),s=txt||(()=>{const q=wandState(w,g);if(!q||q.in!=='inn')return q&&q.in==='shop'?TLx('kauft gerade ein','is shopping'):'';const z=GWO[q.where]||GWO.room;return TLx(z[0],z[1])})();
 return[`${w.p.first} ${w.p.sur} (${w.m?TLx('Kaufmann','merchant'):TLx('auf Wanderschaft','travelling')}) ${TLx('aus','from')} ${w.from}`,s,wandInfo(w),wandIn(w,g)?gastStay(n):''].filter(Boolean).join(' · ')}
// Reisende als Kundschaft in den übrigen Betrieben an der Küste
{const o=wandShopDraw;wandShopDraw=function(c,R,u,b,t,add,ci){o.apply(this,arguments);if(!S.tal||b.type==='wegstation'||b.type==='talherberge')return;const C=CUST[b.type]||[[2.2,4.2],[3.2,4.3],[4.2,4.2]];
 reiInside(b).slice(0,C.length).forEach((v,i)=>{const s=C[(ci+i)%C.length],q=R(s[0],s[1],0),p=reiTap(v);RHIT.push({p,x:q[0],y:q[1]-u});add(s[0]+s[1],()=>person(c,p,q[0],q[1],u/13,'chat',t,false,0,true))})}}

// ----- Zeichnen auf der Karte -----
function reiDraw(c,v,x,y,t){const a=v.al;if(a<=0)return;c.save();if(a<1)c.globalAlpha*=a;
 if(v.kind==='fuss'){person(c,v.p,x,y,1,null,t,v.mv,v.ph,true);const s=v.id%2?1:-1;if(v.id%3){pf(c,[[x+s*6,y-8],[x+s*12,y-8],[x+s*12,y-3],[x+s*6,y-3]],'#8a5a36');ln(c,[x+s*8,y-8],[x+s*10,y-8],'#3a2418',LW*1.4)}else{ln(c,[x-s*2,y-13],[x+s*9,y-27],'#7a4b2e',LW*1.3);el(c,x+s*10,y-26,3.6,3.2,'#c4442e')}}
 else horse(c,x,y,v.fx>0?0:2,v.mv?t:0,v.p.look.c,v.kind==='cart',true,v.p);c.restore()}
function reiFerryDraw(c,x,y,t,F,n,L){const bob=Math.sin(t*1.5+F.p)*1.1,f=F.fx*MIRV,mv=F.st==='sail';c.save();c.translate(x,y+bob);c.scale(f,1);el(c,-2,9,66,8,'rgba(255,255,255,.4)',false);
 if(mv)for(let i=0;i<4;i++){const u=(t*.7+i/4)%1;el(c,-60-u*34,8+Math.sin(i*2)*3,7*(1-u)+2,2.4*(1-u)+.6,`rgba(255,255,255,${(.5*(1-u)).toFixed(2)})`,false)}
 // hintere Bordwand mit Reling, Mast und Segel
 pf(c,[[-61,-10],[58,-12],[56,-4],[-58,-2]],'#7a5638');for(let q=-54;q<=50;q+=13)ln(c,[q,-10],[q,-19],OUT,LW*1.2);ln(c,[-57,-19],[52,-20.5],'#c9a46a',LW*1.5);
 ln(c,[26,-8],[26,-80],OUT,LW*2.6);ln(c,[26,-8],[26,-80],'#8a5a36',LW*1.1);
 if(mv){const w=Math.sin(t*1.3)*2;c.beginPath();c.moveTo(24,-78);c.quadraticCurveTo(-6+w,-62,-32+w,-34);c.quadraticCurveTo(-4,-29,24,-32);c.closePath();c.fillStyle='#efe6d0';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,[24,-32],[-34+w,-34],'#8a5a36',LW*1.4);ln(c,[27,-78],[58,-14],OUT,LW*.7)}
 else{ln(c,[24,-34],[-34,-36],'#8a5a36',LW*1.5);c.beginPath();c.moveTo(22,-36);c.quadraticCurveTo(-4,-43,-32,-38);c.lineTo(-32,-36);c.quadraticCurveTo(-4,-36,22,-34);c.closePath();c.fillStyle='#e4d9bf';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}
 pf(c,[[26.5,-80],[40,-77+Math.sin(t*4)*1.5],[26.5,-73]],'#c4442e');
 // Leute, Pferde, Wagen
 if(F.crew[0])person(c,F.crew[0],-51,-2,.92,mv?'work':null,t,false,0,true);ln(c,[-46,-15],[-64,2],'#6a4126',LW*2);
 let u=50;for(const v of[...F.ab,...(F.off||[])]){const w=REIPX[v.kind],px=v.kind==='cart'?u-19:u-w/2;u-=w;if(v.kind==='fuss')person(c,v.p,px,-1,.92,null,t,false,0,true);else{c.save();c.translate(px,-1);c.scale(.92,.92);const m=MIRV;MIRV=1;try{horse(c,0,0,0,0,v.p.look.c,v.kind==='cart',true,v.p)}finally{MIRV=m}c.restore()}}
 pf(c,[[-64,-6],[62,-8],[51,9],[-55,9]],'#6a4a30');ln(c,[-62,-3],[59,-5],'#c9a46a',LW*1.2);ln(c,[-58,3],[55,2],'rgba(30,18,10,.35)',LW*.8);pf(c,[[-64,-7],[-60,-7],[-52,9],[-55,9]],'#4e3422');
 el(c,51,-21,2.4,3,n>.1?'#ffd56a':'#e8dcc0');c.restore();if(n>.05&&L)L.push([x+f*51,y-21,46,n,'#ffc060'])}
function reiSteamDraw(c,x,y,t,D,n,L){const bob=Math.sin(t*1.1+D.k*2)*.9,f=D.fx*MIRV;c.save();c.translate(x,y+bob);c.scale(f,1);el(c,0,11,98,10,'rgba(255,255,255,.4)',false);
 if(D.mv)for(let i=0;i<7;i++){const u=(t*.55+i/7)%1;el(c,-86-u*62,10+Math.sin(i*2.3)*4,10*(1-u)+2,3*(1-u)+.6,`rgba(255,255,255,${(.55*(1-u)).toFixed(2)})`,false)}
 // Rauch zieht nach hinten
 const wd=D.mv?1:.25;for(let i=0;i<7;i++){const u=(t*.22+i/7)%1;el(c,-4-u*70*wd-u*u*14,-76-u*34+Math.sin(i*3+t)*2,4+u*11,3+u*8,`rgba(${n>.4?'150,150,165':'120,116,120'},${(.5*(1-u)).toFixed(2)})`,false)}
 for(const[m,h]of[[62,-72],[-66,-62]]){ln(c,[m,-14],[m,h],OUT,LW*2.4);ln(c,[m,-14],[m,h],'#a8784e',LW)}ln(c,[62,-70],[94,-20],OUT,LW*.6);ln(c,[62,-70],[8,-48],OUT,LW*.6);ln(c,[-66,-60],[-92,-15],OUT,LW*.6);pf(c,[[-93,-34],[-79,-33+Math.sin(t*4)*1.4],[-79,-25+Math.sin(t*4+.6)*1.4],[-93,-26]],'#c4442e');ln(c,[-93,-15],[-93,-35],OUT,LW*1.2);
 // Schornstein, Aufbau, Brücke
 pf(c,[[-12,-34],[2,-34],[1,-72],[-11,-72]],'#b8433a');pf(c,[[-11.3,-65],[1.3,-65],[1,-72],[-11,-72]],'#2b2632');pf(c,[[-11.6,-56],[1.5,-56],[1.4,-60],[-11.4,-60]],'#f4ead2',false);
 pf(c,[[-44,-12],[42,-14],[42,-36],[-44,-35]],'#f2ead8');pf(c,[[-47,-35],[45,-36],[45,-39],[-47,-38]],'#8a5a36');for(const q of[-38,-28,22,32])pf(c,[[q,-31],[q+6,-31],[q+6,-23],[q,-23]],n>.1?'#ffd98a':'#a9cbe0');
 pf(c,[[14,-39],[36,-39],[36,-53],[14,-53]],'#a8784e');pf(c,[[11,-53],[39,-53],[37,-56.5],[13,-56.5]],'#5a3a26');pf(c,[[24,-50],[34,-50],[34,-43],[24,-43]],n>.1?'#ffe7a0':'#bfe0f2');
 // Leute auf Deck (vorn und achtern), der Rest ist unter Deck
 const P=[...D.ab,...(D.off||[])].filter(v=>v.kind!=='cart').slice(0,8),X=[-52,-62,-74,-83,52,66,74,82];P.forEach((v,i)=>person(c,v.p,X[i],-7,.86,null,t,false,0,false));
 for(const q of[-86,-72,-58])ln(c,[q,-12],[q,-20],OUT,LW);ln(c,[-90,-20],[-46,-20],'#f2ead8',LW*1.3);ln(c,[46,-21],[88,-24],'#f2ead8',LW*1.3);for(const q of[52,68,84])ln(c,[q,-14],[q,-22],OUT,LW);
 // Rumpf
 c.beginPath();c.moveTo(-97,-14);c.lineTo(100,-19);c.quadraticCurveTo(90,-2,84,11);c.lineTo(-80,11);c.quadraticCurveTo(-94,2,-97,-14);c.closePath();c.fillStyle='#2f3442';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();
 pf(c,[[-87,5],[86.5,5],[84,11],[-80,11]],'#a63d31',false);ln(c,[-95,-11],[97,-15.5],'#f2ead8',LW*1.3);for(let q=-70;q<=70;q+=20)if(Math.abs(q)>28)el(c,q,-2,2.6,2.6,n>.1?'#ffd98a':'#a9cbe0');
 // Radkasten mit Schaufelrad
 const pr=D.mv?t*3:0;c.save();c.beginPath();c.rect(-34,-26,60,37);c.clip();el(c,-4,6,23,23,'#3a2a22');for(let i=0;i<8;i++){const a=pr+i*.785;ln(c,[-4,6],[-4+Math.cos(a)*22,6+Math.sin(a)*22],'#c4442e',LW*1.8)}c.restore();
 c.beginPath();c.arc(-4,6,25,Math.PI,0);c.lineTo(15,6);c.arc(-4,6,19,0,Math.PI,true);c.closePath();c.fillStyle='#f2ead8';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();for(let i=1;i<8;i++){const a=Math.PI+i*Math.PI/8;ln(c,[-4+Math.cos(a)*19.5,6+Math.sin(a)*19.5],[-4+Math.cos(a)*24.5,6+Math.sin(a)*24.5],'#c9a46a',LW*.9)}
 if(D.mv)for(let i=0;i<5;i++)el(c,-26+i*11+Math.sin(t*6+i)*2,11+Math.sin(t*8+i*2),5,2,'rgba(255,255,255,.75)',false);
 c.save();c.scale(f,1);c.font='700 8px Fredoka,sans-serif';c.textAlign='center';c.fillStyle='#f2ead8';c.fillText(DAMN[D.k],f*58,-3.5);c.textAlign='left';c.restore();
 c.restore();if(n>.05&&L){L.push([x+f*29,y-46,60,n,'#ffc870']);L.push([x-f*30,y-26,54,n*.8,'#ffc060'])}}
function reiObs(ob,t,L,n,vis){const o=S.tal;if(!o)return;const ox=o.ox,oy=o.oy;
 for(const v of TRAF){if(v.st==='off'||v.st==='sea'||v.hid)continue;let x=v.x-ox+v.ox,y=v.y-oy+v.oy;if(v.st==='stay'&&!v.cur.trip){x+=.22;y+=.22}if(!vis(x,y,60))continue;const c=W2(x,y);
  ob.push([x+y-.4,()=>{reiDraw(ctx,v,c[0],c[1],t);v.p.wtxt=`${reiFull(v)} · ${reiWhy(v)} · ${reiState(v)}`;const s=w2s(c[0],c[1]-(v.kind==='fuss'?0:10));PHIT.push({p:v.p,x:s[0],y:s[1]})}])}
 for(const F of FAEH){const x=F.x-ox,y=F.y-oy;if(!vis(x,y,130))continue;const c=W2(x,y);ob.push([x+y+.4,()=>reiFerryDraw(ctx,c[0],c[1],t,F,n,L)])}
 for(const D of DAMP){if(D.st==='off'||D.x<-90)continue;const x=D.x-ox,y=D.y-oy;if(!vis(x,y,190))continue;const c=W2(x,y);ob.push([x+y+.6,()=>reiSteamDraw(ctx,c[0],c[1],t,D,n,L)])}}
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{reiObs(ob,t,L,n,vis)}catch(e){fwErr(e,'reise')}}}

// ===== Schiffe antippen (6.81, Finn): Innenleben und wer gerade an Bord ist =====
// shipsNow() liefert alle Schiffe, die gerade auf der Karte zu sehen sind, mit den Leuten, die wirklich mitfahren. Gerechnet wird nur beim Tippen und solange das Fenster offen ist.
const RGUEST=new Map();
function reiGuests(k,n){if(!RGUEST.has(k)){if(RGUEST.size>40)RGUEST.clear();RGUEST.set(k,Array.from({length:n},()=>({p:reiPers(),from:reiR(REIFROM)})))}return RGUEST.get(k)}
function shipsNow(){const out=[],T=TLx;
 if(S.tal){const ox=S.tal.ox,oy=S.tal.oy;
  for(const F of FAEH){const mv=F.st==='sail',me=F.p===S.tal.p,b=me?ferB():null,at=F.side?4+F.c:F.c;out.push({key:'F'+F.p,k:'faehre',b:b&&b.id,pos:[F.x-ox,F.y-oy],w:64,h:80,mv,title:T(`Fähre „${FERN[F.p]}“`,`Ferry “${FERN[F.p]}”`)+(me?'':` · ${reiPlace(F.p)}`),
    sub:mv?T(`Unterwegs nach ${reiPlace(F.side?F.c:4+F.c)}`,`On the way to ${reiPlace(F.side?F.c:4+F.c)}`):F.st==='rest'?ferTxt(F.p):T(`Liegt am Steg von ${reiPlace(at)}`,`Moored at ${reiPlace(at)}`),crew:F.crew.map(p=>({p,r:p.sex==='f'?T('Fährfrau','ferrywoman'):T('Fährmann','ferryman'),v:me?1:0})),pass:[...F.ab,...(F.off||[])]})}
  for(const D of DAMP){if(D.st==='off'||D.x<-90)continue;const me=D.p===S.tal.p,hm=D.st==='moor',st=damWay(D.dir,D.isl).st,nx=st[D.nx],nm=nx&&T(`Hafen ${reiPlace(nx[1])}`,`${reiPlace(nx[1])} harbour`);
   out.push({key:'D'+D.k,k:'dampfer',pos:[D.x-ox,D.y-oy],w:98,h:76,mv:!!D.mv,b:me&&D.b,title:T(`Dampfer „${DAMN[D.k]}“`,`Steamer “${DAMN[D.k]}”`)+(me?'':` · ${reiPlace(D.p)}`),sub:hm?damTxt(D):D.st==='dock'?T(`Liegt im ${nm}`,`Moored at ${nm}`):nx?(D.mv?T(`Nächster Halt: ${nm}`,`Next stop: ${nm}`):T('Wartet, bis die Fähre vorbei ist','Waiting for the ferry to pass')):T('Verlässt den Sund und fährt aufs Meer','Leaving the sound for the open sea'),crew:D.crew.map((p,i)=>({p,r:p.kid?T('fährt mit','sails along'):(p.sex==='f'?[T('Kapitänin','captain'),T('Heizerin','stoker'),T('Matrosin','deckhand')]:[T('Kapitän','captain'),T('Heizer','stoker'),T('Matrose','deckhand')])[Math.min(i,2)],v:me?1:0})),pass:[...D.ab,...(D.off||[])]})}}
 const P=bplan(dayNow()),who=id=>S.p.find(p=>p.id===id);
 for(const b of S.b){if(!built(b))continue;
  if(b.type==='fischerei'){const f=P.fish[b.id];for(const bo of fishBoats(b)){if(bo.shed||bo.carry)continue;const big=bo.k==='big',rec=f&&(big?f.big:f.small).find(q=>q.i===bo.i),cr=!bo.out||!rec?[]:big?rec.crew:[who(rec.pid)].filter(Boolean);
    out.push({key:(big?'K':'S')+b.id+'_'+bo.i,k:big?'kutter':'fisch',pos:bo.pos,w:big?30:18,h:big?34:28,mv:!!bo.out,title:big?T('Fischkutter','Fishing cutter'):T('Fischerboot','Fishing boat'),sub:bo.out?T('Draußen beim Fischen','Out fishing'):T('Liegt am Steg','Moored at the jetty'),crew:cr.map(p=>({p,r:T('von der Fischerei','from the fishery'),v:1})),pass:[]})}}
  else if(b.type==='flusshafen'){for(const bo of harborBoats(b)){if(bo.shed||bo.gone||bo.carry)continue;const p=who(bo.pid);out.push({key:'H'+b.id+'_'+bo.i,k:'kahn',pos:bo.pos,w:19,h:16,mv:!!bo.out,title:T('Flusskahn','River barge'),sub:T('Bringt Waren der Gewerbe ans Meer','Takes goods from the workshops to the sea'),crew:p?[{p,r:T('vom Flusshafen','from the river port'),v:1}]:[],pass:[]})}}
  else if(b.type==='bootsverleih'){const at=S.p.filter(p=>{const a=A.get(p.id);return a&&a.key==='t'+b.id});for(const bo of rentBoats(b)){let c=[];if(bo.out){c=at.slice(bo.i*2,bo.i*2+2).map(p=>({p,r:T('macht eine Bootsfahrt','is out for a boat trip'),v:1}));if(!c.length)c=reiGuests(b.id+'_'+bo.i+'_'+dayNow(),2).map(g=>({p:g.p,r:T(`Ausflug, aus ${g.from}`,`on an outing, from ${g.from}`)}))}
    out.push({key:'R'+b.id+'_'+bo.i,k:'leih',pos:bo.pos,w:18,h:14,mv:!!bo.out,title:T('Leihboot','Rental boat'),sub:bo.out?T('Auf Ausflugsfahrt','Out on a trip'):T('Liegt am Steg','Moored at the jetty'),crew:c,pass:[],i:bo.i})}}}
 const g=gNow();for(const w of S.wand||[]){const r=wandPos(w,g),J=w.m?T('Kaufmann','merchant'):T('auf Wanderschaft','travelling');if(r&&r.boat)out.push({key:'W'+w.id,k:'gast',pos:r.pos,w:18,h:16,mv:true,title:T('Gästeboot','Visitor’s boat'),sub:g<w.arr?T('Unterwegs ins Dorf','On the way to the village'):T('Auf der Heimreise','On the way home'),crew:[{p:w.p,r:`${J} · ${T('aus','from')} ${w.from}`}],pass:[],i:w.id});
  else if(w.via==='steg'&&g>=w.arr-.7&&g<w.dep+.7){const st=byId(w.dock);if(st)out.push({key:'W'+w.id,k:'gast',pos:berthPos(st,guestBerthK(st)),w:18,h:14,mv:false,title:T('Gästeboot','Visitor’s boat'),sub:T(`Gehört ${w.p.first} ${w.p.sur}, zu Gast im Dorf`,`Belongs to ${w.p.first} ${w.p.sur}, a guest in the village`),crew:[],pass:[],i:w.id})}}
 return out}
function shipAt(sx,sy){let best=null,bd=1e9;for(const s of shipsNow()){const q=w2s(...W2(...s.pos)),dx=Math.abs(sx-q[0]),pad=s.w<40?8:4;if(dx>s.w*zoom+pad||sy>q[1]+12*zoom+pad||sy<q[1]-s.h*zoom-pad)continue;const d=dx/s.w+Math.abs(sy-(q[1]-s.h*zoom*.3))/s.h;if(d<bd){bd=d;best=s}}return best}
// 6.85: Auch im Gelände-Modus, solange der Tipp auf offenem Meer liegt (dort gibt es nichts zu roden)
const shipMode=(sx,sy)=>{if(!mode)return true;if(mode!=='roden'||!S.tal)return false;const[x,y]=w2t(...s2w(sx,sy));if(inMap(x,y))return talOpenSea(ix(x,y));const X=x+S.tal.ox,Y=y+S.tal.oy;return X>=0&&Y>=0&&X<TALW&&Y<TALH&&talGrid().T[X+Y*TALW]===4};
{const o=tap;tap=function(sx,sy){if(shipMode(sx,sy)&&!window.TUT&&!(panel==='weg'&&segPart&&selSeg)&&!BUBBLES.some(B=>B.k==='coin'&&Math.abs(sx-B.x)<B.w/2+8&&sy>B.y-22&&sy<B.y+18)&&!SIGNHIT.some(h=>Math.hypot(sx-h.x,sy-h.y)<h.r)&&!PHIT.some(h=>Math.abs(sx-h.x)<8*zoom+4&&sy<h.y+4&&sy>h.y-32*zoom)){let s=null;try{s=shipAt(sx,sy)}catch(e){fwErr(e,'schiff')}if(s){shipModal(s);return}}return o(sx,sy)}}
let SHK=null,SHD=null,SHT=0;
function shipModal(s){if(cardP)closeCard();SHK=s.key;SHD=s;SHT=0;modal(`<div data-notr><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px"><h1 style="font-size:24px;margin:0">${esc(s.title)}</h1><button class="btn" data-close style="flex:none">${TLx('Zur Karte','To the map')}</button></div><div class="shg"><div class="shc"><canvas id="shpC"></canvas></div><div class="shl"><p id="shpS" style="margin-top:0"></p><div id="shpL"></div></div></div></div>`);shipList()}
function shipRow(p,txt,v){const n=esc(p.first+' '+p.sur),i=`<i style="background:${p.look.c}"></i>`;return v?`<button class="sp" data-shp="${p.id}">${i}${n}<small>${esc(txt)}</small></button>`:`<div class="sp">${i}${n}<small>${esc(txt)}</small></div>`}
function shipList(){const s=SHD,el=$('shpL');if(!s||!el)return;$('shpS').innerHTML=`<b>${esc(s.sub)}</b>`;const K={reit:TLx('mit Pferd','with a horse'),cart:TLx('mit Pferd und Wagen','with horse and cart')};
 let h=s.b?shipOwnHtml(s):'';if(s.pass.length)h+=`<h3>${TLx('Reisende','Travellers')} · ${s.pass.length}</h3>`+s.pass.map(v=>shipRow(v.p,[TLx('aus','from')+' '+v.from,reiWhy(v),K[v.kind],reiGoal(v),s.k==='dampfer'&&v.dh>=0&&!(v.plan&&v.plan[0]&&v.plan[0].p===v.dh)?TLx(`steigt in ${reiPlace(v.dh)} aus`,`gets off at ${reiPlace(v.dh)}`):''].filter(Boolean).join(' · '))).join('');
 else if(s.mv&&(s.k==='faehre'||s.k==='dampfer'))h+=`<p>${TLx('Gerade fährt niemand mit.','Nobody is travelling right now.')}</p>`;
 if(s.crew.length)h+=(s.k==='gast'||s.k==='leih'?`<h3>${TLx('An Bord','On board')} · ${s.crew.length}</h3>`:`<h3>${TLx('Mannschaft','Crew')}</h3>`)+s.crew.map(c=>shipRow(c.p,c.r,c.v)).join('');else if(!s.pass.length&&!s.b)h+=`<p>${TLx('Gerade ist niemand an Bord.','Nobody is on board right now.')}</p>`;
 if(el._h!==h){el._h=h;el.innerHTML=h}}
$('mC').addEventListener('click',e=>{const b=e.target.closest('[data-shp]');if(!b)return;const p=S.p.find(q=>q.id===+b.dataset.shp);if(p){$('modal').hidden=true;openCard(p)}});
function shipTick(t){const cv=$('shpC');if(!cv||$('modal').hidden){SHK=null;return}if(!SHK)return;if(t-SHT>.5||t<SHT){SHT=t;const s=shipsNow().find(q=>q.key===SHK);if(s)SHD=s;else SHD=Object.assign({},SHD,{sub:SHK[0]==='D'?TLx('Ist hinaus aufs Meer gefahren','Has left for the open sea'):TLx('Ist nicht mehr unterwegs','Is no longer out'),crew:SHK[0]==='D'?SHD.crew:[],pass:[],mv:SHK[0]==='D'});shipList()}
 const r=cv.getBoundingClientRect(),w=Math.round(r.width*DPR),h=Math.round(r.height*DPR);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const c=cv.getContext('2d');c.setTransform(DPR,0,0,DPR,0,0);const l=LW,m=MIRV;LW=1.3;MIRV=1;try{shipScene(c,r.width,r.height,SHD,t)}catch(e){fwErr(e,'schiff')}finally{LW=l;MIRV=m}}
{const o=render;render=function(t){const r=o.apply(this,arguments);if(SHK)shipTick(t);return r}}

// ----- Innenansicht: Rumpf mit spitzem Bug nach rechts unten, hintere Wand hoch, vordere niedrig (Schnittbild) -----
// L, W = Länge und Breite in Feldern, wall = Höhe der hinteren Wand bis cab, danach nur Bordwand rail
const SHIPD={dampfer:{L:12.4,W:4.4,wall:1.9,cab:9.3,rail:.5,hull:'#2f3442',str:'#a63d31',fl:'#b98a5a'},faehre:{L:9.6,W:3.7,wall:0,cab:0,rail:.5,hull:'#6a4a30',str:'#c9a46a',fl:'#a8784e'},kutter:{L:8.6,W:3.2,wall:1.8,cab:3.9,rail:.5,hull:'#2f5f7f',str:'#e8e0c6',fl:'#a8784e'},
 kahn:{L:7.4,W:2.5,wall:0,cab:0,rail:.42,hull:'#7a5a3a',str:'#c9a46a',fl:'#96683f'},fisch:{L:5.2,W:2,wall:0,cab:0,rail:.42,hull:'#8a5236',str:'#d9b26a',fl:'#a06c42'},leih:{L:5.2,W:2,wall:0,cab:0,rail:.42,hull:'#f4efe2',str:'#c4442e',fl:'#c79a68'},gast:{L:5.2,W:2,wall:0,cab:0,rail:.42,hull:'#f4efe2',str:'#2f6f8f',fl:'#c79a68'}};
function shipScene(c,cw,ch,s,t){const D=SHIPD[s.k],{L,W}=D,small=L<6,top=D.wall?D.wall-.1:small?1.4:1.9,u=Math.min(cw/(L+W+.5),ch/((L+W)/2+top+.75)),n=typeof nightA==='function'?nightA():(()=>{const h=gNow()%24;return clamp(Math.max((h-17.5)/2,(7.5-h)/1.5),0,1)})(),bob=Math.sin(t*1.2)*u*.035,sc=u/21;
 const ox=cw/2-(L-W)*u/2,oy=(ch-((L+W)/2+top+.75)*u)/2+top*u+bob,R=(x,y,z)=>[ox+(x-y)*u,oy+(x+y)*u/2-(z||0)*u];
 // Wasser: Wellen ziehen nach achtern
 c.fillStyle=SEA===0?'#7ba3c0':'#4f8cbc';c.fillRect(0,0,cw,ch);c.lineCap='round';c.lineWidth=2;const dr=s.mv?t*26:t*3;for(let k=0;k<70;k++){const q=hsh(k,3)*(cw+120),w=hsh(k,5)*(ch+60),X=((q-dr*(1+hsh(k,8)*.3))%(cw+120)+cw+120)%(cw+120)-60,Y=((w-dr*.5)%(ch+60)+ch+60)%(ch+60)-30;c.strokeStyle=`rgba(255,255,255,${.12+hsh(k,9)*.2})`;c.beginPath();c.moveTo(X-9,Y);c.quadraticCurveTo(X,Y-4,X+9,Y);c.stroke()}
 const hw=x=>{const q=x/L;return W/2*(q<.1?.72+.28*Math.sqrt(q/.1):q>.66?Math.max(0,1-Math.pow((q-.66)/.34,2)):1)},N=26,X=i=>L*i/N,bk=i=>[X(i),W/2-hw(X(i))],fr=i=>[X(i),W/2+hw(X(i))],poly=a=>{c.beginPath();a.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
 // Schaum am Rumpf
 {const a=[];for(let i=0;i<=N;i++)a.push(R(bk(i)[0],bk(i)[1]-.12,-.62));for(let i=N;i>=0;i--)a.push(R(fr(i)[0]-.05,fr(i)[1]+.22,-.62));poly(a);c.fillStyle='rgba(255,255,255,.42)';c.fill();if(s.mv)for(let k=0;k<9;k++){const f=(t*.5+k/9)%1,p=R(-f*3,W/2+(hsh(k,2)-.5)*W*(.7+f*.6),-.6);el(c,p[0],p[1],u*(.18+f*.4),u*(.08+f*.15),`rgba(255,255,255,${(.5*(1-f)).toFixed(2)})`,false)}}
 // Boden mit Planken
 {const a=[];for(let i=0;i<=N;i++)a.push(R(...bk(i),0));for(let i=N;i>=0;i--)a.push(R(...fr(i),0));poly(a);c.fillStyle=D.fl;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();c.save();c.clip();for(let y=.3;y<W;y+=.36)ln(c,R(0,y,0),R(L,y,0),'rgba(60,34,16,.32)',1);for(let k=0;k<L*2;k++){const y=.3+(k*7%Math.ceil(W/.36))*.36,x=(k*1.37)%L;ln(c,R(x,y,0),R(x,y+.36,0),'rgba(60,34,16,.32)',1)}c.restore()}
 // hintere Bordwand und Wand der Räume
 const seg=(i,z0,z1,col)=>{const a=bk(i),b=bk(i+1);pf(c,[R(...a,z0),R(...b,z0),R(...b,z1),R(...a,z1)],col,false)},inn=mix(D.hull,'#c9a070',.55);
 {const a=bk(0),b=fr(0),z=D.wall||D.rail;pf(c,[R(...a,0),R(...b,0),R(...b,z),R(...a,z)],D.wall?'#d8c49c':inn);if(D.wall){pf(c,[R(...a,0),R(...b,0),R(...b,.55),R(...a,.55)],'#8a5f3c')}}
 for(let i=0;i<N;i++){const cab=X(i+1)<=D.cab+.01;if(cab){seg(i,0,D.wall,'#eadcb8');seg(i,0,.55,'#9a6b44');ln(c,R(...bk(i),.55),R(...bk(i),0),'rgba(60,34,16,.35)',1)}else seg(i,0,D.rail,inn)}
 const line=(f,z,a,b,w,col)=>{c.beginPath();for(let i=a;i<=b;i++){const p=R(...f(i),z);i===a?c.moveTo(...p):c.lineTo(...p)}c.strokeStyle=OUT;c.lineWidth=w+1.6;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 let ic=0;while(ic<N&&X(ic+1)<=D.cab+.01)ic++;if(ic){line(bk,D.wall,0,ic,3,'#7a5236');line(bk,.55,0,ic,1.4,'#7a5236');const e=bk(ic);ln(c,R(...e,0),R(...e,D.wall),OUT,LW*2.2)}line(bk,D.rail,ic,N,2.6,D.str);
 // Bullaugen: draußen zieht das Wasser vorbei
 if(D.wall)for(let x=.9;x<D.cab-.3;x+=1.25){const y=W/2-hw(x),pts=(r)=>Array.from({length:18},(_,k)=>R(x+Math.cos(k/9*Math.PI)*r,y,1.22+Math.sin(k/9*Math.PI)*r));pf(c,pts(.3),'#c9a24a');c.save();poly(pts(.22));c.fillStyle=n>.5?'#22305c':'#bfe0f2';c.fill();c.clip();const q=R(x,y,1.12);c.fillStyle=n>.5?'#1b2b52':'#4f8cbc';c.fillRect(q[0]-u*.4,q[1]+Math.sin(t*1.2+x)*2,u*.8,u*.6);const h=(((x*3-(s.mv?t*.5:0))%4)+4)%4;el(c,q[0]+(h-2)*u*.4,q[1]+1,u*.3,u*.1,n>.5?'#1d3a3a':'#6f9f6a',false);c.restore();poly(pts(.22));c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}
 // ---- Einrichtung ----
 const O=[],G=[],add=(x,y,fn)=>O.push([x+y,fn]),B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>add((x0+x1)/2,(y0+y1)/2,()=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l||mix(tp,'#2b2238',.18),r||mix(tp,'#2b2238',.34))),
  man=(p,x,y,an,mv,z)=>add(x,y+.02,()=>{const q=R(x,y,z||0);person(c,p,q[0],q[1],sc,an||null,t,!!mv,p.id,true)}),ho=(v,x,y,cart)=>add(x,y,()=>{const q=R(x,y,0);c.save();c.translate(q[0],q[1]);c.scale(sc*.92,sc*.92);const w=LW;LW=1.3;try{el(c,0,0,1,1,null,false);c.save();if(cart)cartSide(c,0,false);horseBody(c,cart?0:hk(v.p.look.c)%5,t*.0,false,0,!cart);if(cart)cartFront(c);c.restore()}finally{LW=w}c.restore()}),
  bar=(x,y,r,h,col)=>add(x,y,()=>{const q=R(x,y,0);cyl(c,q[0],q[1],r*u,h*u,col||'#8a5a36','#b98a5a');for(const f of[.25,.75]){c.beginPath();c.ellipse(q[0],q[1]-h*u*f,r*u,r*u*.5,0,0,Math.PI);c.strokeStyle='#4a4048';c.lineWidth=1.6;c.stroke()}}),
  sack=(x,y,col)=>add(x,y,()=>{const q=R(x,y,.18);el(c,q[0],q[1],u*.26,u*.21,col||'#e2d3b2');ln(c,[q[0]-u*.05,q[1]-u*.19],[q[0]+u*.07,q[1]-u*.24],'#8a7048',2)}),
  lamp=(x,y,z)=>{G.push(R(x,y,z));add(x,y+.3,()=>{const q=R(x,y,z);ln(c,[q[0],q[1]-u*.4],q,OUT,1.2);el(c,q[0],q[1],u*.09,u*.12,n>.1?'#ffd56a':'#f4ead2')})},
  rope=(x,y)=>add(x,y,()=>{const q=R(x,y,0);for(let k=0;k<3;k++){c.beginPath();c.ellipse(q[0],q[1]-k*2.2,u*(.26-k*.03),u*(.13-k*.015),0,0,6.283);c.strokeStyle=OUT;c.lineWidth=4;c.stroke();c.strokeStyle='#d8c08a';c.lineWidth=2.4;c.stroke()}}),
  mast=(x,sail)=>add(x,W/2,()=>{const a=R(x,W/2,0),b=[a[0],Math.max(6,a[1]-u*3.4)];ln(c,a,b,OUT,u*.17);ln(c,a,b,'#a8784e',u*.09);if(sail){const e=R(x-2.4,W/2,1.95),f=[a[0],a[1]-u*1.95];ln(c,f,e,OUT,u*.13);ln(c,f,e,'#8a5a36',u*.06);c.beginPath();c.moveTo(f[0],f[1]-2);c.quadraticCurveTo((f[0]+e[0])/2,(f[1]+e[1])/2-u*.42,e[0],e[1]-2);c.lineTo(e[0],e[1]+1);c.lineTo(f[0],f[1]+1);c.closePath();c.fillStyle='#efe6d0';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();for(const k of[.25,.5,.75])ln(c,[f[0]+(e[0]-f[0])*k,f[1]+(e[1]-f[1])*k-u*.24],[f[0]+(e[0]-f[0])*k,f[1]+(e[1]-f[1])*k+2],'#8a5a36',1.6)}}),
  oar=(x,y,sd)=>add(x,y+.3,()=>{const w=s.mv?Math.sin(t*2.2)*.35:0,a=R(x,y,.75),b=R(x-.5+w,y+sd*1.75,-.3);ln(c,a,b,OUT,4);ln(c,a,b,'#a8784e',2.2);el(c,b[0],b[1],u*.09,u*.13,'#a8784e')}),
  bench=x=>B(x-.17,W/2-hw(x)+.05,x+.17,W/2+hw(x)-.05,.28,.38,'#c99a66');
 const foot=s.pass.filter(v=>v.kind==='fuss'),rid=s.pass.filter(v=>v.kind==='reit'),car=s.pass.filter(v=>v.kind==='cart'),C=s.crew.map(q=>q.p);
 if(s.k==='dampfer'){
  // Maschinenraum: Kessel mit Feuer, Kohlen, Heizer
  B(.55,.75,1.75,1.85,0,1.15,'#4a4a58','#3a3a48','#2c2c38');add(1.8,1.35,()=>{const q=R(1.76,1.3,.5),f=.8+Math.sin(t*9)*.2;pf(c,[R(1.76,1.02,.25),R(1.76,1.6,.25),R(1.76,1.6,.75),R(1.76,1.02,.75)],'#2b2238');el(c,q[0],q[1]+2,u*.13*f,u*.17*f,'#ff9a3c',false);el(c,q[0],q[1]+4,u*.07,u*.1*f,'#ffe08a',false)});add(1.1,1.4,()=>{const q=R(1.05,1.3,1.15);cyl(c,q[0],q[1],u*.2,u*.95,'#b8433a','#2b2632');const g2=R(1.75,1.85,.95);el(c,g2[0]-u*.35,g2[1],u*.11,u*.11,'#f4ead2');ln(c,[g2[0]-u*.35,g2[1]],[g2[0]-u*.35+Math.cos(t)*u*.08,g2[1]-u*.06],'#b8433a',1.4)});
  add(.9,3.1,()=>{for(let k=0;k<14;k++){const q=R(.6+hsh(k,4)*.8,2.9+hsh(k,6)*.6,.05+hsh(k,7)*.25);el(c,q[0],q[1],u*.12,u*.09,k%3?'#2b2632':'#443f4e')}});if(C[1])man(C[1],2.1,2.35,s.mv?'shovel':null);G.push(R(1.9,1.4,.5));
  B(2.95,.35,3.03,W-.5,0,.62,'#9a6b44');B(6.05,.35,6.13,W-.5,0,.62,'#9a6b44');
  // Laderaum: Kisten und Fässer, davor die Tiere der Mitreisenden
  B(3.3,.35,4.0,1.0,0,.6,'#c99a66');B(3.4,.4,3.9,.9,.6,1.05,'#b98a5a');bar(4.4,.75,.27,.62);bar(5.0,.7,.27,.62,'#7a4b2e');B(5.35,.4,5.95,1,0,.5,'#d8b888');sack(3.5,1.5);
  const tier=[...car,...rid].slice(0,2);tier.forEach((v,i)=>ho(v,4.7+(v.kind==='cart'?.5:0),i?3.15:2.0,v.kind==='cart'));if(!tier.length){sack(4.4,2.5);sack(4.9,2.8,'#d8c49a');B(3.5,2.7,4.1,3.3,0,.5,'#c99a66')}
  // Salon: Bänke, Tische, Lampe
  for(let k=0;k<4;k++)B(6.35+k*.69,.18,7.04+k*.69,.62,0,.42,'#b8433a','#8a5a36','#7a4b2e');add(7.6,2.05,()=>{pf(c,[R(6.5,1.35,.01),R(9,1.35,.01),R(9,3.5,.01),R(6.5,3.5,.01)],'#7a3a4a');pf(c,[R(6.65,1.5,.01),R(8.85,1.5,.01),R(8.85,3.35,.01),R(6.65,3.35,.01)],'#c9a46a',false);pf(c,[R(6.75,1.6,.01),R(8.75,1.6,.01),R(8.75,3.25,.01),R(6.75,3.25,.01)],'#8a4454',false)});O[O.length-1][0]=-9;
  B(7.25,1.75,8.35,2.45,.52,.6,'#a8784e');B(7.4,1.95,7.52,2.25,0,.52,'#7a4b2e');B(8.1,1.95,8.22,2.25,0,.52,'#7a4b2e');add(7.9,2.35,()=>{for(const[x,y]of[[7.5,2],[8.05,2.2]]){const q=R(x,y,.6);cyl(c,q[0],q[1],u*.07,u*.12,'#f4f8fd','#8a5a36')}});lamp(7.8,1.4,1.75);
  const seat=[[6.7,.75,'sit'],[7.35,.75,'sit'],[8.0,.75,'sit'],[8.65,.75,'sit'],[6.75,2.2,'chat'],[8.8,2.3,'chat'],[7.2,3.3,'chat'],[8.1,3.35,'chat'],[6.6,3.3],[8.8,3.2],[9.6,2.6],[5.6,3.6]];[...foot,...rid,...car].forEach((v,i)=>{const q=seat[i%12];man(v.p,q[0],q[1],q[2])});
  // Steuerstand am Bug
  B(9.35,.45,9.43,W-.6,0,.62,'#9a6b44');add(10.6,2.2,()=>{const b=R(10.7,2.2,0),q=[b[0],b[1]-u*.95];ln(c,b,q,OUT,u*.16);ln(c,b,q,'#8a5a36',u*.08);const w=Math.sin(t*.7)*.5,r=u*.42;for(let k=0;k<8;k++){const a=w+k*.785;ln(c,q,[q[0]+Math.cos(a)*r*.72,q[1]+Math.sin(a)*r*1.18],'#7a4b2e',2.4)}c.beginPath();c.ellipse(q[0],q[1],r*.55,r*.9,0,0,6.283);c.strokeStyle=OUT;c.lineWidth=5;c.stroke();c.strokeStyle='#c99a66';c.lineWidth=2.8;c.stroke();el(c,q[0],q[1],u*.07,u*.07,'#e8b84a')});if(C[0])man(C[0],10.05,2.15,s.mv?'work':null);
  rope(10.3,3.15);if(C[2])man(C[2],9.75,1.2,s.mv||C[2].kid?null:'work');lamp(10.6,1.5,1.5);
 }else if(s.k==='faehre'){
  if(C[0])man(C[0],.75,W/2,s.mv?'work':null);if(C[1])man(C[1],7.6,2.6);add(.3,W/2+.3,()=>{const a=R(.8,W/2,.85),b=R(-.7,W/2+Math.sin(t*.8)*.15,-.35);ln(c,a,b,OUT,6);ln(c,a,b,'#8a5a36',3.4)});
  for(let k=0;k<6;k++)B(1.6+k*.8,.12,2.4+k*.8,.5,0,.38,'#c99a66');rope(1.5,3.0);bar(8.0,1.45,.25,.55);lamp(8.35,1.9,1.1);mast(7.1,1);add(1.9,.3,()=>{const q=R(2.4,.05,.72);c.beginPath();c.ellipse(q[0],q[1],u*.2,u*.24,0,0,6.283);c.strokeStyle=OUT;c.lineWidth=u*.15;c.stroke();c.strokeStyle='#f4ead2';c.lineWidth=u*.1;c.stroke();c.setLineDash([u*.18,u*.18]);c.strokeStyle='#c4442e';c.stroke();c.setLineDash([])});
  let k=0;const sp=[[2.1,.72,'sit'],[2.8,.72,'sit'],[3.5,.72,'sit'],[4.2,.72,'sit'],[4.9,.72,'sit'],[5.6,.72,'sit'],[6.2,2.9,'chat'],[2.2,2.9,'chat']];
  car.forEach((v,i)=>{ho(v,4.6,2.35,true);man(v.p,5.75,1.75)});rid.forEach((v,i)=>{const y=car.length?3.05:i%2?2.85:1.75,x=car.length?6.3:3.2+(i>>1)*2.4+(i%2)*.5;ho(v,x,y);man(v.p,x+1.2,y+.1)});for(const v of foot)man(v.p,...sp[k++%8]);
 }else if(s.k==='kutter'){
  // Kajüte: Koje, Ofen, Tisch; an Deck Netze, Fischkisten und Winde
  B(.5,.35,2.0,.95,0,.42,'#8a5a36');B(.55,.4,1.95,.9,.42,.55,'#c4706a');B(.58,.45,.95,.85,.55,.65,'#fbfdff');B(2.75,.3,3.3,.85,0,.7,'#3a3a48');add(3.05,.7,()=>{const q=R(3.0,.55,.7);cyl(c,q[0],q[1],u*.08,u*1.0,'#2b2632','#2b2632');const f=R(3.05,.86,.33);el(c,f[0],f[1],u*.1,u*.09,'#ff9a3c')});B(1.5,1.9,2.3,2.4,.45,.53,'#a8784e');B(1.8,2.08,1.95,2.2,0,.45,'#7a4b2e');add(1.95,2.35,()=>{const q=R(1.8,2.1,.53);cyl(c,q[0],q[1],u*.07,u*.12,'#f4f8fd','#8a5a36');const m2=R(2.1,2.2,.53);el(c,m2[0],m2[1],u*.16,u*.08,'#eef3fa')});lamp(1.9,1.3,1.6);
  B(3.95,.25,4.03,W-.3,0,.55,'#9a6b44');for(const[x,y]of[[4.6,.55],[5.4,.5]]){B(x-.32,y-.25,x+.32,y+.25,0,.36,'#c99a66');add(x+.02,y+.3,()=>{for(let k=0;k<4;k++){const q=R(x-.2+k*.13,y-.05+(k%2)*.1,.4);el(c,q[0],q[1],u*.12,u*.05,k%2?'#9fb4c4':'#c4d2dc')}})}
  add(5.2,2.35,()=>{const q=R(5.2,2.45,.12);el(c,q[0],q[1],u*.62,u*.3,'#5f8f86');c.strokeStyle='rgba(235,245,240,.7)';c.lineWidth=1;for(let k=-3;k<=3;k++){c.beginPath();c.ellipse(q[0],q[1],u*.09*Math.abs(k)+u*.05,u*.28,k*.12,0,6.283);c.stroke()}for(let k=0;k<4;k++)el(c,q[0]-u*.5+k*u*.33,q[1]+u*.2,u*.07,u*.06,'#c4442e')});mast(6.5);rope(7.0,1.9);bar(6.0,.65,.22,.45);
  const sp=s.mv?[[4.7,1.6,'work'],[6.1,1.9,'work'],[7.1,1.35,'work']]:[[4.7,1.6],[6.1,1.9],[7.1,1.35]];C.forEach((p,i)=>man(p,...sp[i%3]));
 }else if(s.k==='kahn'){B(2.2,.45,3.0,1.15,0,.6,'#c99a66');B(2.35,.55,2.85,1.05,.6,1.0,'#b98a5a');B(3.2,.5,3.85,1.1,0,.5,'#d8b888');bar(4.3,.75,.25,.58);bar(4.85,.8,.25,.58,'#7a4b2e');sack(2.4,1.75);sack(2.95,1.85,'#d8c49a');sack(3.5,1.75);sack(5.1,1.5);rope(5.9,1.25);
  if(C[0])man(C[0],.95,1.2,'work');add(.4,1.7,()=>{const a=R(1.15,1.35,.9),b=R(-.7,1.3+Math.sin(t)*.2,-.3);ln(c,a,b,OUT,5);ln(c,a,b,'#a8784e',2.8)});
 }else{bench(1.1);bench(2.4);bench(3.6);
  if(s.k==='fisch'){add(3.1,1.35,()=>{const q=R(3.0,1.1,.1);el(c,q[0],q[1],u*.4,u*.2,'#5f8f86');for(let k=0;k<3;k++)el(c,q[0]-u*.25+k*u*.25,q[1]+u*.12,u*.06,u*.05,'#c4442e')});B(1.55,.75,2.05,1.25,0,.3,'#c99a66');add(1.85,1.3,()=>{for(let k=0;k<3;k++){const q=R(1.68+k*.12,1.0,.34);el(c,q[0],q[1],u*.11,u*.05,'#b4c6d2')}});if(C[0])man(C[0],2.4,1.05,'sit',0,.3);
   if(s.mv)add(2.6,1.5,()=>{const a=R(2.75,1.2,1.0),b=R(4.5,.3,1.9),d=R(5.7,-.6,-.45);ln(c,a,b,'#7a4b2e',2.4);ln(c,b,d,'rgba(30,30,50,.6)',1);el(c,d[0],d[1]+Math.sin(t*2)*2,u*.07,u*.07,'#e04a3a')})}
  else{if(C.length){man(C[0],2.4,.98,'sit',0,.3);if(C[1])man(C[1],1.1,.98,'sit',0,.3);oar(2.5,.9,-.75);oar(2.5,1.1,.75)}else{add(2.4,1.2,()=>{for(const y of[.8,1.2])ln(c,R(.7,y,.42),R(4,y,.42),'#a8784e',3)})}
   if(s.k==='gast'){B(3.05,.7,3.45,1.15,0,.32,'#8a5a36');sack(1.7,1.1,'#a85f34')}else if(C.length)B(3.0,.75,3.35,1.15,0,.25,'#d8b888')}}
 O.sort((a,b)=>a[0]-b[0]);for(const o of O)o[1]();
 // vordere Bordwand außen
 {const col=i=>mix(D.hull,'#1a1626',clamp((i/N-.5)*.5,0,.25)),U=[];for(let i=0;i<=N;i++)U.push(R(...fr(i),D.rail));for(let i=N;i>=0;i--)U.push(R(fr(i)[0]-.12,fr(i)[1]-.12,-.58));poly(U);c.fillStyle=col(N/2);c.fill();for(let i=0;i<N;i++){const a=fr(i),b=fr(i+1);pf(c,[R(...a,D.rail),R(...b,D.rail),R(b[0]-.12,b[1]-.12,-.58),R(a[0]-.12,a[1]-.12,-.58)],null,false);c.fillStyle=c.strokeStyle=col(i);c.lineWidth=.7;c.fill();c.stroke();pf(c,[R(a[0]-.08,a[1]-.08,-.36),R(b[0]-.08,b[1]-.08,-.36),R(b[0]-.12,b[1]-.12,-.58),R(a[0]-.12,a[1]-.12,-.58)],small?'rgba(30,18,10,.25)':s.k==='dampfer'?'#a63d31':'rgba(30,18,10,.3)',false)}
  const e=[];for(let i=0;i<=N;i++)e.push(R(fr(i)[0]-.12,fr(i)[1]-.12,-.58));c.beginPath();e.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();ln(c,R(...fr(0),D.rail),R(fr(0)[0]-.12,fr(0)[1]-.12,-.58),OUT,LW);line(fr,D.rail,0,N,2.8,D.str);
  if(!small&&s.k!=='kahn')for(let i=5;i<N-6;i+=5){const p=R(fr(i)[0],fr(i)[1],.02);if(s.k==='dampfer'){el(c,p[0],p[1],u*.1,u*.12,n>.2?'#ffd98a':'#a9cbe0')}}
  const nm=s.k==='dampfer'?DAMN[+s.key.slice(1)]:s.k==='faehre'?FERN[+s.key.slice(1)]:'';if(nm){const p=R(...fr(9),.02);c.save();c.translate(p[0]+u*.55,p[1]+u*.36);c.transform(1,.5,0,1,0,0);c.font=`700 ${Math.round(u*.34)}px Fredoka,sans-serif`;c.textAlign='left';c.fillStyle='#f4ead2';c.fillText(nm,0,0);c.restore()}}
 if(n>.02){c.fillStyle=`rgba(14,22,62,${.42*n})`;c.fillRect(0,0,cw,ch);c.globalCompositeOperation='lighter';for(const q of G){const r=u*3,g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],r);g.addColorStop(0,`rgba(255,175,90,${.42*n})`);g.addColorStop(1,'rgba(255,175,90,0)');c.fillStyle=g;c.fillRect(q[0]-r,q[1]-r,2*r,2*r)}c.globalCompositeOperation='source-over'}}
