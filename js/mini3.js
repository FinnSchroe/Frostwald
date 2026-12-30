// Honig ernten: ein Block, die Zeilen eingerückt, damit build.py ihn nicht in zwei Dateien teilt
{
 // ===== 6.03 (Finn): Honig ernten in der Imkerei =====
 // Räuchern, nur verdeckelte Waben langsam ziehen, Bienen sanft abfegen, in der Schleuder im Grünen drehen. Höchstens 90 Sekunden.
 // Lohn: geschleuderter Honig je reifer Wabe, nicht geschleuderte Waben zu 40 %, jeder Stich kostet 10 %.
 const OUT='#2b2238',TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ML=(de,en)=>typeof mgL==='function'?mgL(de,en):de;
 const STEPS_EN=['Hold your finger on the hive: the smoker smokes and the bees calm down. Let go as soon as the pointer is in the green. Too much smoke annoys them.','Only pull the pale combs that are capped all the way down, slowly. Dark brood combs, shiny wet honey and half-capped combs stay in.','Brush the bees off the comb gently with your finger. The smoke fades quickly: keep it in the green with the smoker at the bottom left.','In the extractor, turn your finger in a circle. Full combs want it slow, the emptier they get, the faster: the green zone moves along. Too fast, and a comb breaks.'];
 const STEPS=['Halte den Finger auf den Bienenkasten: Der Smoker raucht, die Bienen werden ruhig. Lass los, sobald der Zeiger im Grünen ist. Zu viel Rauch ärgert sie.',
 'Zieh nur die hellen Waben, die bis unten verdeckelt sind, langsam heraus. Dunkle Brutwaben, glänzender nasser Honig und halb verdeckelte Waben bleiben drin.',
 'Feg die Bienen mit dem Finger sanft von der Wabe. Der Rauch verfliegt schnell: halte ihn mit dem Smoker unten links im Grünen.',
 'In der Schleuder drehst du mit dem Finger im Kreis. Volle Waben wollen es langsam, je leerer, desto schneller: der grüne Bereich wandert mit. Zu schnell, und eine Wabe bricht.'];
 let rs=1;const rnd=()=>{rs=(rs*16807)%2147483647;return(rs-1)/2147483646};
 const el=(c,x,y,rx,ry,f,o=true,lw=2)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(o){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
 const rr=(c,x,y,w,h,r,f,lw=2.2)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
 const ln=(c,a,b,col,w)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()};
 const KCOL={cap:'#f4e7b8',wet:'#e3a12c',brood:'#9a6634',half:'#f4e7b8'};
 // 7.08 (Finn: 6.62 zu schwer): wieder etwas leichter: 80 s, Rauch grün .75–1,25 und verfliegt langsamer, Ziehen erst ab 2,05 S/s zu schnell, 15 Bienen, Schleuder-Grün breiter, bremst weniger. Halb verdeckelte Waben bleiben.
 // 6.62 (Finn: schwieriger): 70 statt 90 Sekunden, schmalerer Rauchbereich, Rauch verfliegt schneller (je Kasten mehr),
 // halb verdeckelte Waben (oben hell, unten glänzend) sehen fast reif aus, Bienen krabbeln schneller und fliegen bei hastigem Fegen zurück,
 // Schleuder: grüner Bereich wandert von langsam nach schnell, sie bremst stärker. Stiche kosten weiter 10 %, die Runde bringt aber mindestens 10 % des Geernteten.
 const TMAX=80,CLO=.75,CHI=1.25;
 const IMKERG={
 new(R){rs=1+Math.floor(Math.random()*1e6);R.time=0;R.ph='smoke';R.hi=0;R.anger=0;R.stings=0;R.flash=0;R.calm=0;R.lid=0;R.coll=0;R.ext=0;R.broken=0;R.om=0;R.ang=0;R.parts=[];R.bees=[];R.msg='';R.mt=0;R.drag=null;R.big=null;R.fly=null;R.smoking=false;R.fin=0;
  R.hives=[0,1,2].map(k=>{const n=6,ks=[];const cap=k===1?3:2;for(let i=0;i<n;i++)ks.push(i<cap?'cap':i===cap||rnd()<.25?'half':rnd()<.5?'brood':'wet');for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]]}return{fr:ks.map(k=>({k,out:false,off:0}))}});
  R.capTotal=R.hives.reduce((s,h)=>s+h.fr.filter(f=>f.k==='cap').length,0);
  for(let i=0;i<14;i++)R.bees.push({a:rnd()*TAU,r:.3+rnd()*.7,s:.6+rnd()*.8,p:rnd()*TAU})},
 lay(R,W,H){const P=H>W*1.05,S=Math.min(W,H);
  // Quer wie die Vorlage; hochkant alles untereinander (6.01, Finn: die anderen Minispiele gehen auch hochkant)
  if(!P){const hx=W*.34,hy=H*.6,bw=Math.min(W*.36,H*.75),bh=bw*.5,bb=Math.min(W*.5,H);return{P,S,W,H,hx,hy,bw,bh,box:[hx-bw/2,hy-bh/2,bw,bh],sm:[W*.09,H*.8],kist:[W*.8,H*.78,W*.15,H*.17],big:[W*.55,H*.55,bb,bb*.6],sp:[W*.3,H*.54,Math.min(H*.25,W*.17)],bg:[W*.62,W*.11,H*.33,W*.07],mB:[W*.03,H*.05,W*.22,S*.045],mR:[W*.3,H*.05,W*.22,S*.045],hy0:H*.11,ga:[W*.72,H*.42,Math.min(W*.11,H*.17)],jar:[W*.72,H*.84,W*.4,Math.min(W*.055,H*.13)],jl:H*.93}}
  const hx=W*.46,hy=H*.56,bw=Math.min(W*.7,H*.42),bh=bw*.5,bb=Math.min(W*.92,H*.7);return{P,S,W,H,hx,hy,bw,bh,box:[hx-bw/2,hy-bh/2,bw,bh],sm:[W*.17,H*.86],kist:[W*.76,H*.86,W*.32,H*.085],big:[W*.5,H*.5,bb,bb*.6],sp:[W*.5,H*.42,Math.min(W*.27,H*.19)],bg:[W*.28,W*.22,H*.3,W*.13],mB:[W*.04,H*.045,W*.42,S*.06],mR:[W*.54,H*.045,W*.42,S*.06],hy0:H*.085,ga:[W*.5,H*.73,Math.min(W*.18,H*.1)],jar:[W*.5,H*.93,W*.86,Math.min(W*.11,H*.07)],jl:H*.985}},
 hiveFrames(R,L){const[x,y,w,h]=L.box,n=6,fw=w*.115,gap=(w-n*fw)/(n+1),FH=h*.95;return R.hives[R.hi].fr.map((f,i)=>({f,i,x:x+gap+(fw+gap)*i,y:y-h*.12,w:fw,FH}))},
 // Hinweis unter die Anzeigen „Bienen“ und „Rauch“, sonst verdeckt er den grünen Bereich
 hintTop(R){const L=this.lay(R,R.cw,R.ch);return Math.round(L.mB[1]+L.mB[3]+10)},
 say(R,t){if(!R.onEnd&&typeof mgHint==='function'){if(R.msg!==t||!(R.hint>0)){R.msg=t;mgHint(t,2.2)}else R.hint=Math.max(R.hint,1.2);return}if(R.msg!==t){R.msg=t;R.mt=2.2}else R.mt=Math.max(R.mt,1.2)},
 puff(R,x,y,n,col){for(let i=0;i<n;i++)R.parts.push({x,y,vx:(rnd()-.3)*30,vy:-20-rnd()*30,r:4+rnd()*6,t:0,life:1.2+rnd(),col:col||'rgba(230,230,235,.75)'})},
 frame(R,c,dt,t0,W0,H0){if(W0){R.cw=W0;R.ch=H0}const W=R.cw,H=R.ch,L=this.lay(R,W,H);if(!R.fin)R.time+=dt;R.mt=Math.max(0,(R.mt||0)-dt);R.flash=Math.max(0,R.flash-dt);
  // Zeit abgelaufen
  if(!R.fin&&R.time>=TMAX){this.finish(R,ML('Die Zeit ist um','Time is up'));}
  // Rauch: Finger auf dem Kasten (geschlossen) oder auf dem Smoker
  if(R.smoking&&(R.ph==='smoke'||R.ph==='open'||R.ph==='brush')){R.calm=Math.min(1.6,R.calm+dt*.9);if(Math.random()<dt*14)this.puff(R,L.sm[0]+L.S*.07,L.sm[1]-L.S*.1,1);if(R.calm>CHI){R.anger+=dt*.5;this.say(R,ML('Zu viel Rauch, die Bienen werden unruhig!','Too much smoke, the bees are getting restless!'))}}
  else if(R.ph==='open'||R.ph==='brush'){R.calm=Math.max(0,R.calm-dt*.055*(1+.15*R.hi))}
  if((R.ph==='open'||R.ph==='brush')&&R.calm<.5){R.anger+=dt*.14;this.say(R,ML('Der Rauch wird dünn: Finger auf den Smoker unten links!','The smoke is thinning: finger on the smoker at the bottom left!'))}
  else if(R.calm>=.6&&R.calm<=CHI)R.anger=Math.max(0,R.anger-dt*.03);
  if(R.anger>=1&&!R.fin){R.stings++;R.anger=.5;R.flash=.6;this.say(R,ML('Autsch! Ein Stich.','Ouch! A sting.'))}
  // Deckel auf und zu
  if(R.ph==='lift'){R.lid=Math.min(1,R.lid+dt*2.5);if(R.lid>=1)R.ph='open'}
  if(R.ph==='close'){R.lid=Math.max(0,R.lid-dt*2.5);if(R.lid<=0){R.hi++;R.calm=0;if(R.hi>=R.hives.length){R.ph='spin';this.say(R,ML('Jetzt in die Schleuder: mit dem Finger im Kreis drehen.','Now into the extractor: turn your finger in a circle.'))}else{R.ph='smoke';this.say(R,ML('Der nächste Kasten. Erst räuchern.','The next hive. Smoke it first.'))}}}
  // Waben, die zurückrutschen
  if(R.hi<R.hives.length)for(const f of R.hives[R.hi].fr)if(!f.out&&(!R.drag||R.hives[R.hi].fr[R.drag.i]!==f))f.off=Math.max(0,f.off-dt*L.S*.9);
  // Abfegen fertig: Wabe fliegt in die Kiste
  if(R.fly){R.fly.t+=dt*2.2;if(R.fly.t>=1){R.fly=null;R.coll++;const h=R.hives[R.hi];if(h.fr.every(f=>f.k!=='cap'||f.out)){R.ph='close';this.say(R,ML('Alle reifen Waben aus diesem Kasten sind draußen.','All the ripe combs from this hive are out.'))}else R.ph='open'}}
  // Schleuder
  if(R.ph==='spin'){if(!R.spinDrag)R.om*=Math.exp(-dt*1.35);R.ang+=R.om*dt;const n=R.coll,need=n-R.broken,w=Math.abs(R.om),[g0,g1,y0,y1]=this.band(R);
   const rate=w>=g0&&w<=g1?.14:w>=y0&&w<=y1?.04:0;R.ext=Math.min(need,R.ext+rate*Math.max(1,n)*dt*(n?1:0));
   if(w>y1){R.over=(R.over||0)+dt;if(R.over>.5&&R.broken<n*.35){R.broken+=.5;R.over=0;this.say(R,ML('Zu schnell! Eine Wabe ist gebrochen.','Too fast! A comb broke.'))}}else R.over=0;
   if(n===0&&!R.fin)this.finish(R,ML('Keine Waben geerntet','No combs harvested'));else if(R.ext>=need-1e-6&&!R.fin&&n>0)this.finish(R,R.stings||R.broken?ML('Ernte geschafft','Harvest done'):ML('Volle Ernte!','Full harvest!'))}
  // Teilchen
  for(const p of R.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*6}R.parts=R.parts.filter(p=>p.t<p.life);
  this.draw(R,c,L,dt)},
 // Grüner Bereich der Schleuder: volle, schwere Waben langsam, je leerer, desto schneller
 band(R){const need=Math.max(1e-6,R.coll-R.broken),p=clamp(R.ext/need,0,1),m=4.5+3.5*p;return[m-1.7,m+1.7,m-3.3,m+2.9]},
 spinTarget(R){const b=this.band(R);return(b[0]+b[1])/2},
 finish(R,title){if(R.fin)return;R.fin=1;const n=R.coll,cap=R.capTotal,left=Math.max(0,n-R.broken-R.ext);
  const val=R.ext+.35*left,f=clamp(val/cap*Math.max(.1,1-.1*R.stings),0,1);if(f<.95&&title===ML('Volle Ernte!','Full harvest!'))title=ML('Ernte geschafft','Harvest done');
  const det=ML(`${n} von ${cap} reifen Waben${R.stings?` · ${R.stings} ${R.stings===1?'Stich':'Stiche'}`:' · kein Stich'}`,`${n} of ${cap} ripe combs${R.stings?` · ${R.stings} ${R.stings===1?'sting':'stings'}`:' · no stings'}`);if(R.onEnd)R.onEnd(title,f,det);else mgEnd(title,f,det)},
 hud(R){const s=Math.max(0,TMAX-Math.floor(R.time)),tm=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;return ML(`Waben ${R.coll}/${R.capTotal} · Stiche ${R.stings} · ${tm}`,`Combs ${R.coll}/${R.capTotal} · Stings ${R.stings} · ${tm}`)},
 inBox(L,x,y,pad=0){const[a,b,w,h]=L.box;return x>a-pad&&x<a+w+pad&&y>b-h*.5-pad&&y<b+h+pad},
 down(R,x,y){if(R.fin)return false;const L=this.lay(R,R.cw,R.ch);
  if(Math.hypot(x-L.sm[0],y-L.sm[1])<L.S*.13&&R.ph!=='spin'){R.smoking=true;return true}
  if(R.ph==='smoke'&&this.inBox(L,x,y,L.S*.05)){R.smoking=true;return true}
  if(R.ph==='open'){for(const q of this.hiveFrames(R,L)){if(q.f.out)continue;if(x>q.x-6&&x<q.x+q.w+6&&y>q.y-q.f.off-L.S*.1&&y<q.y+L.bh*.4){R.drag={i:q.i,y0:y+q.f.off,ly:y,lt:performance.now()};return true}}}
  if(R.ph==='brush'&&R.big){R.br={x,y,t:performance.now()};return true}
  if(R.ph==='spin'){const[cx,cy]=L.sp;R.spinDrag={a:Math.atan2(y-cy,x-cx),t:performance.now()};return true}
  return false},
 move(R,x,y){const L=this.lay(R,R.cw,R.ch),now=performance.now();
  if(R.drag&&R.ph==='open'){const h=R.hives[R.hi],f=h.fr[R.drag.i],FH=L.bh*.95,off=clamp(R.drag.y0-y,0,FH*1.05),dtm=Math.max(8,now-R.drag.lt)/1000,v=(off-f.off)/dtm,dof=off-f.off;R.drag.lt=now;f.off=off;
   // zu schnelles Ziehen kostet nach Strecke, nicht je Bild (sonst hängt es an der Bildrate)
   if(v>L.S*2.05){R.anger+=dof/L.S*.2;this.say(R,ML('Langsamer ziehen, sonst werden die Bienen wild!','Pull more slowly, or the bees go wild!'));for(let i=0;i<2;i++)R.parts.push({x:x,y:y,vx:(rnd()-.5)*120,vy:-60-rnd()*60,r:2.5,t:0,life:.6,col:'bee'})}
   if(off>=FH*.9){if(f.k!=='cap'){R.anger+=.24;R.drag=null;this.say(R,f.k==='brood'?ML('Das ist eine Brutwabe! Zurück damit.','That is a brood comb! Put it back.'):f.k==='half'?ML('Nur halb verdeckelt, unten noch nass. Zurück damit.','Only half capped, still wet below. Put it back.'):ML('Der Honig ist noch nicht verdeckelt und zu nass. Zurück damit.','The honey is not capped yet and too wet. Put it back.'))}
    else{f.out=true;R.drag=null;R.ph='brush';const B=[];for(let i=0;i<15;i++)B.push({u:.1+rnd()*.8,v:.12+rnd()*.76,p:rnd()*TAU,gone:0});R.big={k:f.k,bees:B};this.say(R,ML('Feg die Bienen sanft herunter.','Brush the bees off gently.'))}}}
  if(R.br&&R.ph==='brush'&&R.big){const[bx,by,bw,bh]=L.big,dtm=Math.max(8,now-R.br.t)/1000,d=Math.hypot(x-R.br.x,y-R.br.y),v=d/dtm,rad=L.S*.075,vr=v/L.S;
   // Jeder Wisch stört ein wenig, schnelle Wische deutlich, und ohne genug Rauch doppelt
   if(d>2){const k=(R.calm<.6?2:1)*(vr>1.6?Math.min(.025,(vr-1.6)*.01):0)+d/L.S*.008;R.anger+=k;if(vr>2.6)this.say(R,ML('Sanfter fegen, die Bienen werden wütend!','Brush more gently, the bees are getting angry!'))}
   for(const b of R.big.bees){if(b.gone)continue;const px=bx-bw/2+b.u*bw,py=by-bh/2+b.v*bh;const t=clamp(((px-R.br.x)*(x-R.br.x)+(py-R.br.y)*(y-R.br.y))/Math.max(1,d*d),0,1),qx=R.br.x+(x-R.br.x)*t,qy=R.br.y+(y-R.br.y)*t;
    if(Math.hypot(px-qx,py-qy)<rad&&d>2){b.gone=1;R.anger+=.008*(vr>1.6?2:1);R.parts.push({x:px,y:py,vx:(x-R.br.x)/dtm*.15+(rnd()-.5)*40,vy:-40-rnd()*60,r:2.5,t:0,life:.9,col:'bee'})}}
   if(vr>3&&d>2&&rnd()<.12){const g=R.big.bees.filter(b=>b.gone);if(g.length){const b=g[Math.floor(rnd()*g.length)];b.gone=0;b.u=.1+rnd()*.8;b.v=.12+rnd()*.76}}
   R.br={x,y,t:now};if(R.big.bees.every(b=>b.gone)&&!R.fly){R.fly={t:0};R.big=null;R.br=null}}
  if(R.spinDrag&&R.ph==='spin'){const[cx,cy]=L.sp,a=Math.atan2(y-cy,x-cx);let da=a-R.spinDrag.a;if(da>Math.PI)da-=TAU;if(da<-Math.PI)da+=TAU;const dtm=Math.max(8,now-R.spinDrag.t)/1000;const om=da/dtm;R.om=R.om*.7+om*.3;R.spinDrag={a,t:now}}},
 up(R,x,y){const L=this.lay(R,R.cw,R.ch);if(R.smoking){R.smoking=false;if(R.ph==='smoke'){if(R.calm>CHI){R.anger+=.15}if(R.calm>=CLO){R.ph='lift';this.say(R,ML('Deckel ab. Zieh die hellen, verdeckelten Waben heraus.','Lid off. Pull out the pale, capped combs.'))}else this.say(R,ML('Noch etwas mehr Rauch, bis der Zeiger im Grünen ist.','A bit more smoke, until the pointer is in the green.'))}}
  if(R.drag){const f=R.hives[R.hi].fr[R.drag.i];R.drag=null}R.br=null;R.spinDrag=null},
 // ===== Zeichnen =====
 draw(R,c,L,dt){const{W,H}=L,t=R.time;
  const sky=c.createLinearGradient(0,0,0,H*.55);sky.addColorStop(0,'#9fd0ef');sky.addColorStop(1,'#d7eef7');c.fillStyle=sky;c.fillRect(0,0,W,H);
  c.fillStyle='#8cc26a';c.beginPath();c.moveTo(0,H*.42);c.bezierCurveTo(W*.3,H*.36,W*.6,H*.46,W,H*.38);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  c.fillStyle='#6fa851';c.beginPath();c.moveTo(0,H*.62);c.bezierCurveTo(W*.35,H*.56,W*.7,H*.66,W,H*.58);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  const S=L.S;for(let i=0;i<26;i++){const x=(i*97.3%W),y=H*.48+((i*53)%100)/100*H*.48;el(c,x,y,3,3,['#f6f9fe','#f2b33d','#d9708f','#b494d8'][i%4],false)}
  // Hintergrund: Zaun und die anderen Kästen
  for(let i=0;i<9;i++){const x=W*.03+i*W*.12;ln(c,[x,H*.46],[x,H*.36],'#8a5a36',5)}ln(c,[0,H*.39],[W,H*.39],'#a8784e',4);
  if(R.ph!=='spin')R.hives.forEach((h,k)=>{const j=k>R.hi?k-1:k,x=L.bg[0]+j*L.bg[1],y=L.bg[2],w=L.bg[3];if(R.ph!=='spin'&&k===R.hi)return;rr(c,x-w/2,y-w*.35,w,w*.7,4,k<R.hi||R.ph==='spin'?'#e2cfa0':'#e8c070',1.6);rr(c,x-w*.58,y-w*.5,w*1.16,w*.18,3,'#a8443a',1.6);if(k<R.hi||R.ph==='spin'){el(c,x,y,w*.16,w*.16,'#8cc26a',true,1.4);ln(c,[x-w*.07,y],[x-w*.01,y+w*.06],OUT,1.6);ln(c,[x-w*.01,y+w*.06],[x+w*.08,y-w*.07],OUT,1.6)}});
  if(R.ph==='spin')this.drawSpin(R,c,L);else this.drawHive(R,c,L);
  // Kiste für die Waben
  if(R.ph!=='spin'){const[kx,ky,kw,kh]=L.kist;rr(c,kx-kw/2,ky-kh/2,kw,kh,6,'#b07a4e');for(let i=0;i<R.coll;i++){const x=kx-kw/2+kw*.1+i*(kw*.8/Math.max(1,R.capTotal));rr(c,x,ky-kh/2-S*.05,kw*.8/Math.max(1,R.capTotal)-2,S*.06,2,KCOL.cap,1.4)}
   rr(c,kx-kw/2,ky-kh*.1,kw,kh*.6,4,'#8a5a36');c.fillStyle='#fff8ea';c.font=`600 ${Math.round(S*.045)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(`${R.coll}/${R.capTotal}`,kx,ky+kh*.32)}
  // Smoker
  if(R.ph!=='spin'){const[sx,sy]=L.sm,s=S*.11;el(c,sx,sy+s*.55,s*.55,s*.14,'rgba(40,60,30,.25)',false);rr(c,sx-s*.35,sy-s*.4,s*.7,s*.9,6,'#a4adbb');c.beginPath();c.moveTo(sx-s*.3,sy-s*.4);c.lineTo(sx+s*.1,sy-s*.75);c.lineTo(sx+s*.45,sy-s*.7);c.lineTo(sx+s*.3,sy-s*.4);c.closePath();c.fillStyle='#8a94a4';c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();
   const sq=R.smoking?Math.sin(t*18)*.08:0;rr(c,sx-s*.85,sy-s*.25+s*sq,s*.42,s*.7,5,'#a8443a');if(R.smoking)el(c,sx,sy-s*.95,s*.5,s*.5,'rgba(242,179,61,.25)',false);
   c.fillStyle='#fff8ea';c.font=`500 ${Math.round(S*.036)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText('Smoker',sx,sy+s*.85)}
  {const{W,H}=L,t=R.time;
  // Große Wabe beim Abfegen
  if(R.big){const[bx,by,bw2,bh2]=L.big;c.fillStyle='rgba(36,29,51,.35)';c.fillRect(0,0,W,H);rr(c,bx-bw2/2-8,by-bh2/2-8,bw2+16,bh2+16,6,'#c99a6a');this.comb(c,bx-bw2/2,by-bh2/2,bw2,bh2,R.big.k);rr(c,bx-bw2/2-16,by-bh2/2-14,bw2+32,10,3,'#a8784e',1.6);
   for(const b of R.big.bees){if(b.gone)continue;b.u=clamp(b.u+Math.sin(t*2.4+b.p)*.0025,.05,.95);b.v=clamp(b.v+Math.cos(t*2+b.p)*.0025,.06,.94);this.bee(c,bx-bw2/2+b.u*bw2,by-bh2/2+b.v*bh2,L.S*.016,t*30+b.p)}
   }
  }
  // Teilchen: Rauch und Bienen
  for(const p of R.parts){if(p.col==='bee'){this.bee(c,p.x,p.y,S*.012,t*30+p.x)}else{c.globalAlpha=Math.max(0,1-p.t/p.life);el(c,p.x,p.y,p.r,p.r*.85,p.col,false);c.globalAlpha=1}}
  // Anzeige oben: Bienenlaune und Rauch
  {const[x,y,w,h]=L.mB;c.fillStyle='#fff8ea';c.font=`600 ${Math.round(S*.04)}px Fredoka,sans-serif`;c.textAlign='left';c.fillText(ML('Bienen','Bees'),x,y-4);rr(c,x,y,w,h,h/2,'#fff8ea');const a=clamp(R.anger,0,1);rr(c,x,y,Math.max(h,w*a),h,h/2,a<.4?'#7ab85a':a<.75?'#f2b33d':'#d9473e',0);rr(c,x,y,w,h,h/2,null);
   if(R.ph!=='spin'){const x2=L.mR[0];c.fillStyle='#fff8ea';c.fillText(ML('Rauch','Smoke'),x2,y-4);rr(c,x2,y,w,h,h/2,'#fff8ea');c.fillStyle='rgba(122,184,90,.55)';c.fillRect(x2+w*(CLO/1.6),y+2,w*((CHI-CLO)/1.6),h-4);rr(c,x2,y,Math.max(h,w*R.calm/1.6),h,h/2,'rgba(164,173,187,.9)',0);rr(c,x2,y,w,h,h/2,null)}}
  if(R.flash>0){c.fillStyle=`rgba(217,71,62,${R.flash*.5})`;c.fillRect(0,0,W,H)}
  if(R.mt>0&&R.msg){c.globalAlpha=Math.min(1,R.mt*2);const fs=Math.round(S*.042);c.font=`500 ${fs}px Fredoka,sans-serif`;const tw=Math.min(W*.94,c.measureText(R.msg).width+28);rr(c,W/2-tw/2,L.hy0,tw,fs*1.8,12,'#fff8ea');c.fillStyle=OUT;c.textAlign='center';c.fillText(R.msg,W/2,L.hy0+fs*1.22,W*.9);c.globalAlpha=1}},
 bee(c,x,y,s,ph){el(c,x-s*.3,y-s*.9,s*.7,s*.45,'rgba(255,255,255,.85)',false);el(c,x+s*.4,y-s*.9,s*.7,s*.45,'rgba(255,255,255,.85)',false);el(c,x,y,s*1.3,s*.85,'#f2b33d',true,1);ln(c,[x-s*.2,y-s*.8],[x-s*.2,y+s*.8],OUT,s*.35);ln(c,[x+s*.5,y-s*.7],[x+s*.5,y+s*.7],OUT,s*.35)},
 // halb verdeckelt: oben hell wie reif, das untere gute Drittel glänzt noch nass (Grenze leicht schräg)
 comb(c,x,y,w,h,k){if(k==='half'){this.comb(c,x,y,w,h,'cap');c.save();c.beginPath();c.moveTo(x,y+h*.6);c.lineTo(x+w,y+h*.68);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.clip();this.comb(c,x,y,w,h,'wet');c.restore();return}rr(c,x,y,w,h,3,KCOL[k],0);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const r=Math.max(3,w/9);c.strokeStyle=k==='cap'?'rgba(180,140,60,.45)':k==='wet'?'rgba(140,80,10,.5)':'rgba(60,30,10,.45)';c.lineWidth=1;
  for(let j=0;j*r*1.5<h+r;j++)for(let i=0;i*r*1.73<w+r;i++){const cx=x+i*r*1.73+(j%2)*r*.87,cy=y+j*r*1.5;c.beginPath();for(let q=0;q<6;q++){const a=q*Math.PI/3+Math.PI/6;c.lineTo(cx+Math.cos(a)*r*.95,cy+Math.sin(a)*r*.95)}c.closePath();c.stroke();if(k==='wet'&&(i+j)%3===0)el(c,cx-r*.2,cy-r*.25,r*.25,r*.15,'rgba(255,240,190,.7)',false);if(k==='brood'&&(i*7+j)%4===0)el(c,cx,cy,r*.45,r*.45,'#e8d3a8',false)}c.restore()},
 drawHive(R,c,L){const{W,H,hx,hy,bw,bh}=L,[x,y,w,h]=L.box,t=R.time;
  // Ständer und Schatten
  const S=L.S;el(c,hx,y+h+S*.05,w*.6,S*.03,'rgba(40,60,30,.3)',false);ln(c,[x+w*.12,y+h],[x+w*.1,y+h+S*.06],'#6a4126',6);ln(c,[x+w*.88,y+h],[x+w*.9,y+h+S*.06],'#6a4126',6);
  // Waben hinter der Vorderwand
  if(R.lid>0){for(const q of this.hiveFrames(R,L)){if(q.f.out)continue;const top=q.y-q.f.off;c.save();c.beginPath();c.rect(q.x-8,0,q.w+16,y+h*.08);c.clip();rr(c,q.x,top,q.w,q.FH,2,'#c99a6a',1.6);this.comb(c,q.x+3,top+5,q.w-6,q.FH-8,q.f.k);rr(c,q.x-6,top-4,q.w+12,7,2,'#a8784e',1.6);c.restore();
    if(R.drag&&R.drag.i===q.i)el(c,q.x+q.w/2,top-10,q.w*.6,4,'rgba(255,255,255,.35)',false)}}
  rr(c,x,y,w,h,6,'#e8c070');for(let k=1;k<4;k++)ln(c,[x+4,y+h*k/4],[x+w-4,y+h*k/4],'rgba(120,80,30,.25)',1.5);rr(c,x+w*.38,y+h*.78,w*.24,h*.08,3,'#3a2a22',1.6);rr(c,x+w*.33,y+h*.86,w*.34,h*.06,2,'#a8784e',1.4);
  // Deckel
  // 6.53: Deckel lehnt schräg am Kasten (unten auf dem Boden), statt senkrecht durchs Bild zu ragen
  const e=R.lid*R.lid*(3-2*R.lid),LL=w*1.12,yg=y+h*1.1,vt=Math.min(LL*.94,yg-y),dd0=Math.sqrt(LL*LL-vt*vt),mx=(R.cw||1e4)-8-(x+w+h*.1),dd=dd0>mx?Math.max(mx,LL*.22):dd0,vt2=dd===dd0?vt:Math.sqrt(LL*LL-dd*dd),fx=x+w+h*.1+dd/2,fy=yg-vt2/2,fa=Math.atan2(vt2,dd),lx=hx+(fx-hx)*e,ly=(y-h*.12)+(fy-(y-h*.12))*e-Math.sin(e*Math.PI)*h*.5;c.save();c.translate(lx,ly);c.rotate(e*fa);rr(c,-w*.56,-h*.12,w*1.12,h*.24,5,'#a8443a');ln(c,[-w*.5,-h*.02],[w*.5,-h*.02],'rgba(255,255,255,.2)',2);c.restore();
  // Bienen am Flugloch, mehr bei wenig Rauch oder viel Ärger
  const nB=Math.round(4+10*(clamp(1-R.calm,0,1)*.6+R.anger*.8));for(let i=0;i<Math.min(nB,R.bees.length);i++){const b=R.bees[i],a=b.a+t*b.s*(1+R.anger),rx=w*(.25+b.r*.3),ry=h*(.35+b.r*.35);this.bee(c,hx+Math.cos(a)*rx,y+h*.8+Math.sin(a*1.3+b.p)*ry-h*.3,S*.011,t*30+i)}
  // Rauchanzeige beim Räuchern
  if(R.ph==='smoke'){c.fillStyle=OUT;c.font=`500 ${Math.round(S*.04)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(R.smoking?ML('Räuchern …','Smoking …'):ML('Finger auf den Kasten halten','Hold your finger on the hive'),hx,y+h+S*.13)}
  if(R.fly){const[bx,by]=L.big,[kx,ky]=L.kist,e=R.fly.t*R.fly.t*(3-2*R.fly.t),px=bx+(kx-bx)*e,py=by+(ky-S*.1-by)*e-Math.sin(e*Math.PI)*S*.15,s=1-e*.75,bw2=L.big[2]*s,bh2=L.big[3]*s;rr(c,px-bw2/2,py-bh2/2,bw2,bh2,4,KCOL.cap,1.6)}},
 drawSpin(R,c,L){const{W,H}=L,[cx,cy,r]=L.sp,n=R.coll,need=Math.max(.001,n-R.broken);
  el(c,cx,cy+r*1.15,r*1.1,r*.18,'rgba(40,60,30,.3)',false);
  // Trommel
  const g=c.createLinearGradient(cx-r,0,cx+r,0);g.addColorStop(0,'#8a94a4');g.addColorStop(.45,'#e4e9f0');g.addColorStop(1,'#7a8494');rr(c,cx-r,cy-r*.75,r*2,r*1.75,r*.25,g);
  el(c,cx,cy-r*.75,r,r*.28,'#cfd6e0',true,2.2);c.save();c.beginPath();c.ellipse(cx,cy-r*.75,r*.9,r*.24,0,0,TAU);c.clip();
  for(let k=0;k<4;k++){const a=R.ang+k*Math.PI/2,px=Math.cos(a)*r*.55,py=Math.sin(a)*r*.15;rr(c,cx+px-r*.12,cy-r*.75+py-r*.2,r*.24,r*.3,2,k<n?KCOL.cap:'#c99a6a',1.2)}c.restore();
  // Kurbel
  const ka=R.ang;ln(c,[cx,cy-r*.75],[cx,cy-r*1.15],OUT,6);ln(c,[cx,cy-r*1.15],[cx+Math.cos(ka)*r*.45,cy-r*1.15+Math.sin(ka)*r*.12],'#6a4126',6);el(c,cx+Math.cos(ka)*r*.45,cy-r*1.2+Math.sin(ka)*r*.12,r*.07,r*.1,'#a8443a');
  // Kreisführung für den Finger
  c.setLineDash([6,8]);c.beginPath();c.ellipse(cx,cy,r*1.25,r*1.25,0,0,TAU);c.strokeStyle='rgba(43,34,56,.35)';c.lineWidth=3;c.stroke();c.setLineDash([]);
  // Hahn, Honigstrahl, Gläser
  const w=Math.abs(R.om),[g0,g1,y0,y1]=this.band(R),flow=R.ext<need&&w>=y0&&w<=y1;rr(c,cx-r*.12,cy+r*.95,r*.24,r*.14,3,'#a4adbb');if(flow)ln(c,[cx,cy+r*1.1],[cx,cy+r*1.32],'#e3a12c',4+(w>=g0&&w<=g1?3:0));rr(c,cx-r*.2,cy+r*1.28,r*.4,r*.22,4,'#a4adbb',1.6);
  const[jc,jy,jmw,jmax]=L.jar,J=Math.max(1,n),jw=Math.min(jmax,jmw/J/1.15),jx0=jc-((J-1)*jw*1.15)/2;for(let i=0;i<J;i++){const x=jx0+i*jw*1.15,y=jy,fill=clamp(R.ext-i,0,1),bad=i>=need-1e-6;
   rr(c,x-jw/2,y-jw*1.2,jw,jw*1.2,5,bad?'rgba(160,160,170,.4)':'rgba(255,255,255,.55)');if(fill>0){c.fillStyle='#e3a12c';c.fillRect(x-jw/2+3,y-3-jw*1.1*fill,jw-6,jw*1.1*fill)}rr(c,x-jw*.55,y-jw*1.32,jw*1.1,jw*.16,3,'#a8443a',1.6)}
  c.fillStyle=OUT;c.font=`500 ${Math.round(L.S*.04)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(ML('Honig in Gläsern','Honey in jars'),jc,L.jl);
  // Drehzahl
  const[gx,gy,gr]=L.ga;c.beginPath();c.arc(gx,gy,gr,Math.PI,0);c.lineWidth=gr*.22;c.strokeStyle='#fff8ea';c.stroke();
  const A=v=>Math.PI+clamp(v/14,0,1)*Math.PI;for(const[a,b,col]of[[y0,g0,'#f2b33d'],[g0,g1,'#7ab85a'],[g1,y1,'#f2b33d'],[y1,14,'#d9473e']]){c.beginPath();c.arc(gx,gy,gr,A(a),A(b));c.strokeStyle=col;c.stroke()}
  c.beginPath();c.arc(gx,gy,gr+gr*.11,Math.PI,0);c.lineWidth=2;c.strokeStyle=OUT;c.stroke();const pa=A(w);ln(c,[gx,gy],[gx+Math.cos(pa)*gr*.95,gy+Math.sin(pa)*gr*.95],OUT,4);el(c,gx,gy,6,6,'#a8443a');
  c.fillStyle=OUT;c.fillText(ML('Drehzahl','Speed'),gx,gy+L.S*.06)}
 };
 MINIG.imker={n:['Honig ernten','Harvesting honey'],g:IMKERG,steps:[STEPS,STEPS_EN],how:['Räuchern, nur die ganz verdeckelten Waben langsam ziehen, die Bienen sanft abfegen und den Honig im grünen Bereich ausschleudern. Höchstens 80 Sekunden.','Smoke the hive, pull only the fully capped combs slowly, brush the bees off gently and spin the honey out in the green. At most 80 seconds.']};
}
(()=>{// IIFE: Funktionsdeklarationen in einem Block würden sonst global gehoben (pick, draw … gibt es schon)
 // ===== 6.28 (Finn): Brot backen in der Bäckerei (aus dem Entwurf „Frostwald – Brot backen“, Version 3) =====
 // Teig antippen legt ihn auf den Schieber. Den Schieber selbst in den Ofen führen (zwei Reihen mit je drei Plätzen) und loslassen.
 // Einschieben nach hinten nur, wenn vorn in derselben Spalte frei ist. Herausholen hinten auch schräg vorbei: vorn dieselbe oder eine Nachbarspalte frei.
 // 75 Sekunden ab der ersten Berührung. Leistung = Punkte / 45. Gezeichnet in festen Maßen (hochkant 360×590, quer 700×470 mit dem Backtisch rechts).
 const OUT='#2b2238',ML=(de,en)=>mgL(de,en),lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const TY={brezel:{n:['Brezel','Pretzel'],T:6,pts:2},laib:{n:['Laib','Loaf'],T:9,pts:3},zopf:{n:['Zopf','Plait'],T:11.5,pts:4}};
 const ROWY=[214,276],ROWS=[.74,1],COLX=[[128,180,232],[102,180,258]],SL=[];for(let r=0;r<2;r++)for(let k=0;k<3;k++)SL.push({r,k,x:COLX[r][k],y:ROWY[r],s:ROWS[r]});
 const WOOD={x:38,y:372,w:66,h:52},MOUTH=305,REST={x:180,y:448},ROUND=75,TARGET=45;
 const TBP=[{x:84,y:532},{x:180,y:536},{x:276,y:532}],TBL=[{x:446,y:412},{x:540,y:416},{x:634,y:412}];
 let c=null,Q=null,LY=null;
 const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]},mixC=(a,b,t)=>{const A=hex(a),B=hex(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')})`};
 const crust=p=>p<1?mixC('#f4e2bc','#d9963e',Math.max(0,p)):p<1.25?mixC('#d9963e','#8a4f22',(p-1)/.25):mixC('#8a4f22','#2e2420',Math.min(1,(p-1.25)/.2));
 const rr=(x,y,w,h,r,f,s=3)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=OUT;c.lineWidth=s;c.stroke()}};
 const el=(x,y,rx,ry,f,s=3)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,6.283);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=OUT;c.lineWidth=s;c.stroke()}};
 function bread(type,x,y,p,sc){c.save();c.translate(x,y);c.scale(sc,sc);const col=crust(p);
  if(type==='laib'){el(0,0,30,17,col);c.strokeStyle=p>1.3?'#1e1818':'rgba(120,70,30,.6)';c.lineWidth=2.5;for(const o of[-10,0,10]){c.beginPath();c.moveTo(o-6,-8);c.lineTo(o+5,5);c.stroke()}el(-9,-8,8,3,'rgba(255,255,255,.25)',0)}
  else if(type==='brezel'){c.lineCap='round';c.lineJoin='round';const P=()=>{c.beginPath();c.moveTo(-6,12);c.bezierCurveTo(-34,8,-30,-22,-8,-16);c.bezierCurveTo(4,-12,6,4,12,10);c.moveTo(6,12);c.bezierCurveTo(34,8,30,-22,8,-16);c.bezierCurveTo(-4,-12,-6,4,-12,10)};c.strokeStyle=OUT;c.lineWidth=13;P();c.stroke();c.strokeStyle=col;c.lineWidth=8;P();c.stroke();if(p>.6&&p<1.3){c.fillStyle='#fff';for(const[a,b]of[[-18,-6],[16,-4],[-4,6],[22,4],[-22,2]])c.fillRect(a,b,2,2)}}
  else{for(const[o,r]of[[-20,11],[-7,13],[7,13],[20,11]])el(o,0,r,12,col);c.strokeStyle='rgba(120,70,30,.5)';c.lineWidth=2;for(const o of[-13,0,13]){c.beginPath();c.moveTo(o,-9);c.lineTo(o,9);c.stroke()}}
  c.restore()}
 function brick(x0,y0,x1,y1){c.fillStyle='#b8664a';c.fillRect(x0,y0,x1-x0,y1-y0);c.strokeStyle='rgba(70,25,15,.35)';c.lineWidth=1.5;let k=0;for(let y=y0;y<y1;y+=16,k++){c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();for(let x=x0+(k%2?16:0);x<x1;x+=32){c.beginPath();c.moveTo(x,y);c.lineTo(x,Math.min(y1,y+16));c.stroke()}}}
 function ring(x,y,p,r){c.lineWidth=5;c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(x,y,r,0,6.283);c.stroke();const a0=-Math.PI/2,ang=v=>a0+Math.min(1,v/1.3)*6.283;
  c.strokeStyle='#6fcf6a';c.beginPath();c.arc(x,y,r,ang(.9),ang(1.12));c.stroke();c.strokeStyle=p<.9?'#ffe7a0':p<1.12?'#4fd65a':p<1.3?'#ff9a3a':'#e04a3a';c.lineWidth=3.5;c.beginPath();c.arc(x,y,r,a0,ang(p));c.stroke()}
 const depthS=y=>y>=ROWY[1]?1:y<=ROWY[0]?ROWS[0]:lerp(ROWS[0],1,(y-ROWY[0])/(ROWY[1]-ROWY[0]));
 function handle(){const x=Q.px,y=Q.py,s=y<MOUTH?depthS(y):1;c.strokeStyle=OUT;c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(x,y+14*s);c.lineTo(lerp(x,180,.4),(LY.H-LY.oy)/LY.k+30);c.stroke();c.strokeStyle='#c49a6a';c.lineWidth=6;c.stroke()}
 function peel(inOven){const x=Q.px,y=Q.py,s=y<MOUTH?depthS(y):1;if(!inOven)handle();
  c.save();c.translate(x,y);c.scale(s,s);rr(-36,-12,72,26,10,'#d6b08a');c.strokeStyle='rgba(120,80,40,.4)';c.lineWidth=1.5;for(const o of[-18,0,18]){c.beginPath();c.moveTo(o,-9);c.lineTo(o,11);c.stroke()}c.restore();
  if(Q.peel)bread(Q.peel.type,x,y-4*s,Q.peel.p||0,.85*s)}
 const say=(m,d)=>mgHint(m,d||2.2);
 // Quer: oben (Himmel über dem Schornstein) 52 Einheiten abschneiden, damit Ofen und Tisch größer werden
 function lay(W,H){const land=W>H*1.05,VW=land?700:360,y0=land?52:0,VH=land?478:590,k=Math.min(W/VW,H/(VH-y0));return LY={land,VW,VH,k,ox:(W-VW*k)/2,oy:(H-(VH-y0)*k)/2-y0*k,TB:land?TBL:TBP,W,H}}
 const colOf=(x,r)=>{let k=0,d=1e9;COLX[r].forEach((cx,i)=>{const e=Math.abs(cx-x);if(e<d){d=e;k=i}});return k};
 function slotAt(x,y){if(y>=MOUTH-4)return-1;const r=y<(ROWY[0]+ROWY[1])/2?0:1,k=colOf(x,r),P=SL[r*3+k];return Math.abs(P.x-x)<34*P.s&&Math.abs(P.y-y)<24?r*3+k:-1}
 function backOK(x){const fr=k=>k>=0&&k<3&&!Q.slots[3+k];if(Q.peel&&Q.peel.from==null)return fr(colOf(x,1));const k=colOf(x,0);return fr(k)||fr(k-1)||fr(k+1)}
 function movePeel(x,y){if(y<MOUTH){x=clamp(x,lerp(92,62,(y-190)/(MOUTH-190)),lerp(268,298,(y-190)/(MOUTH-190)));
   if(y<ROWY[1]-14&&!backOK(x)){y=ROWY[1]-14;if(!Q.blockT){Q.blockT=1;say(Q.peel?ML('Vorn ist belegt. Erst vorn leeren, dann hinten nachlegen.','The front is taken. Empty the front first, then load the back.'):ML('Vorn ist alles voll, hinten kommst du nicht heran.','The front row is full, you can’t reach the back.'),1.8)}}else Q.blockT=0;y=Math.max(ROWY[0]-6,y)}
  Q.px=x;Q.py=y}
 function release(){Q.drag=null;
  if(Q.py<MOUTH){const i=slotAt(Q.px,Q.py);if(Q.peel&&Q.peel.from==null){if(i>=0&&!Q.slots[i]){Q.slots[i]={type:Q.peel.type,p:0};Q.peel=null;Q.tut=0}else if(i>=0)say(ML('Dieser Platz ist belegt.','That spot is taken.'))}else if(!Q.peel&&i>=0&&Q.slots[i]){Q.peel=Q.slots[i];Q.peel.from=i;Q.slots[i]=null}}
  Q.ret={x0:Q.px,y0:Q.py,t:0}}
 function pick(){const r=Math.random(),late=Q.t/ROUND;return r<.4-late*.1?'brezel':r<.78?'laib':'zopf'}
 function score(s){const p=s.p,b=TY[s.type].pts;let v=0,lab,col;
  if(p<.75){lab=ML('roh','raw');col='#f4e2bc'}else if(p<.9){v=b/2;lab=ML('etwas hell','a bit pale');col='#ffe7a0'}else if(p<1.12){v=b;lab=ML('perfekt!','perfect!');col='#6fdc6a'}else if(p<1.3){v=b/2;lab=ML('etwas dunkel','a bit dark');col='#ffb347'}else{lab=ML('verbrannt','burnt');col='#e04a3a'}
  Q.pts=Math.round((Q.pts+v)*10)/10;if(v===b)Q.st.pf++;else if(v>0)Q.st.ok++;else Q.st.bad++;Q.pops.push({s:v?`${lab} +${String(v).replace('.',LANG==='en'?'.':',')}`:lab,x:REST.x,y:REST.y-40,t:0,col})}
 function finish(R){if(Q.fin)return;Q.fin=1;const f=Math.min(1,Q.pts/TARGET),P=fmtP?String(Q.pts).replace('.',LANG==='en'?'.':','):Q.pts;
  const title=f>=.85?ML('Meisterlich gebacken!','Masterfully baked!'):f>=.55?ML('Gut gebacken','Well baked'):f>=.25?ML('Feierabend','Closing time'):ML('Da ging viel daneben','Lots went wrong');
  mgEnd(title,f,ML(`${P} Punkte · ${Q.st.pf}× perfekt · ${Q.st.ok}× fast · ${Q.st.bad}× roh oder verbrannt`,`${P} points · ${Q.st.pf}× perfect · ${Q.st.ok}× nearly · ${Q.st.bad}× raw or burnt`))}
 function step(R,dt){Q.t+=dt;Q.heat=Math.max(.15,Q.heat-dt*.024);Q.woodCd=Math.max(0,Q.woodCd-dt);
  const sp=Q.heat<.45?.55:Q.heat<1?1:1.55;for(const s of Q.slots)if(s)s.p+=dt/TY[s.type].T*sp;if(Q.peel&&Q.peel.from!=null&&Q.py<MOUTH)Q.peel.p+=dt/TY[Q.peel.type].T*sp;
  Q.spawn-=dt;if(Q.spawn<=0){const i=Q.table.indexOf(null);if(i>=0)Q.table[i]={type:pick()};Q.spawn=lerp(4.6,2.4,Math.min(1,Q.t/ROUND))}
  if(Q.ret){Q.ret.t+=dt/.28;const k=Math.min(1,Q.ret.t);Q.px=lerp(Q.ret.x0,REST.x,k);Q.py=lerp(Q.ret.y0,REST.y,k);if(k>=1){Q.ret=null;if(Q.peel&&Q.peel.from!=null){score(Q.peel);Q.peel=null}}}
  if(Q.t>=ROUND)finish(R)}
 function draw(T){const L=LY,vx0=-L.ox/L.k,vx1=(L.W-L.ox)/L.k;
  c.fillStyle='#f4e6c4';c.fillRect(vx0,-L.oy/L.k,vx1-vx0,L.H/L.k+10);c.fillStyle='#e2cfa2';c.fillRect(vx0,-L.oy/L.k,vx1-vx0,40+L.oy/L.k);
  brick(18,64,342,420);c.strokeStyle=OUT;c.lineWidth=4;c.strokeRect(18,64,324,356);brick(130,-L.oy/L.k,230,64);c.strokeRect(130,-L.oy/L.k-4,100,68+L.oy/L.k);
  const arch=()=>{c.beginPath();c.moveTo(48,MOUTH);c.lineTo(48,190);c.quadraticCurveTo(48,118,180,112);c.quadraticCurveTo(312,118,312,190);c.lineTo(312,MOUTH);c.closePath()};
  arch();c.fillStyle='#24161a';c.fill();c.save();arch();c.clip();const h=Q.heat,gl=Math.min(1,h);
  c.fillStyle='#3a2420';c.beginPath();c.moveTo(48,MOUTH);c.lineTo(88,190);c.lineTo(272,190);c.lineTo(312,MOUTH);c.closePath();c.fill();
  c.strokeStyle='rgba(255,170,90,.12)';c.lineWidth=1.5;for(let i=1;i<6;i++){const y=lerp(190,MOUTH,i/6);c.beginPath();c.moveTo(lerp(88,48,i/6),y);c.lineTo(lerp(272,312,i/6),y);c.stroke()}
  const g=c.createRadialGradient(180,185,10,180,220,190);g.addColorStop(0,`rgba(255,150,60,${.25+.5*gl})`);g.addColorStop(1,'rgba(255,90,30,0)');c.fillStyle=g;c.fillRect(48,110,264,200);
  for(let i=0;i<8;i++){const fx=96+i*24,fh=(18+18*gl)*(.7+.3*Math.sin(T*7+i*1.7));c.fillStyle=i%2?'#ff8a2e':'#ffb347';c.beginPath();c.moveTo(fx-11,190);c.quadraticCurveTo(fx,190-fh*1.6,fx+11,190);c.fill()}
  const D=[];Q.slots.forEach((sl,i)=>{const P=SL[i];D.push([P.y,()=>{if(!sl){el(P.x,P.y+12*P.s,22*P.s,5*P.s,'rgba(255,200,120,.12)',0);return}bread(sl.type,P.x,P.y,sl.p,P.s);
   if(sl.p>1.3)for(let k=0;k<3;k++){const sy=(T*30+k*20)%60;el(P.x+Math.sin(T*2+k)*8,P.y-20-sy,8+sy*.2,6+sy*.15,`rgba(90,90,100,${.5-sy/130})`,0)}ring(P.x,P.y-34*P.s,sl.p,16*P.s)}])});
  if(Q.py<MOUTH)D.push([Q.py+(Q.peel?8:-8),()=>peel(true)]);D.sort((a,b)=>a[0]-b[0]);for(const d of D)d[1]();
  c.restore();arch();c.lineWidth=5;c.strokeStyle=OUT;c.stroke();c.fillStyle='#5a3424';c.fillRect(44,MOUTH-4,272,10);c.strokeStyle=OUT;c.lineWidth=3;c.strokeRect(44,MOUTH-4,272,10);
  if(Q.py<MOUTH)handle();
  rr(322,140,14,150,7,'#2b2238',3);const hh=Math.min(1.2,h)/1.2*144;c.fillStyle=h<.45?'#8fb6dd':h<1?'#ffb347':'#e04a3a';c.beginPath();c.roundRect?c.roundRect(325,287-hh,8,hh,4):c.rect(325,287-hh,8,hh);c.fill();
  c.strokeStyle='#6fcf6a';c.lineWidth=2;for(const v of[.45,1]){const yy=287-v/1.2*144;c.beginPath();c.moveTo(318,yy);c.lineTo(340,yy);c.stroke()}
  rr(WOOD.x-4,WOOD.y+WOOD.h-10,WOOD.w+8,14,4,'#6a4126');for(let i=0;i<5;i++){const lx=WOOD.x+8+(i%3)*24+(i>2?12:0),ly=WOOD.y+WOOD.h-20-(i>2?18:0);el(lx,ly,12,10,'#b08050');el(lx,ly,6,5,'#d6b08a',2)}
  c.font='600 13px Fredoka,system-ui,sans-serif';c.fillStyle='#fff8e8';c.textAlign='center';c.fillText(Q.woodCd>0?'…':ML('Holz','Wood'),WOOD.x+WOOD.w/2,WOOD.y-4);
  if(L.land){const yb=(L.H-L.oy)/L.k;c.fillStyle='#b08050';c.fillRect(384,382,306,yb-382);c.strokeStyle=OUT;c.lineWidth=3;c.strokeRect(384,382,306,yb-376);rr(380,356,314,30,8,'#ead7b0');c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(537,370,110,6,0,0,6.283);c.fill();
   c.font='600 15px Fredoka,system-ui,sans-serif';c.fillStyle=OUT;c.fillText(ML('Backtisch: Teig antippen','Baking table: tap the dough'),537,340)}
  else{const yb=(L.H-L.oy)/L.k;c.fillStyle='#b08050';c.fillRect(14,512,332,yb-512);c.strokeStyle=OUT;c.lineWidth=3;c.strokeRect(14,512,332,yb-506);rr(10,486,340,30,8,'#ead7b0');c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(180,500,120,7,0,0,6.283);c.fill()}
  Q.table.forEach((d,i)=>{const P=L.TB[i];if(d){bread(d.type,P.x,P.y-34,0,1);c.font='500 13px Fredoka,system-ui,sans-serif';c.fillStyle='#fff8e8';c.textAlign='center';c.fillText(ML(...TY[d.type].n),P.x,P.y+18)}});
  if(Q.py>=MOUTH)peel(false);
  if(Q.tut&&Q.peel&&!Q.drag){const a=.5+.5*Math.sin(T*5);c.globalAlpha=a;c.strokeStyle='#fffaf0';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(300,420);c.lineTo(300,330);c.moveTo(286,346);c.lineTo(300,330);c.lineTo(314,346);c.stroke();c.globalAlpha=1}
  for(const p of Q.pops){c.globalAlpha=Math.max(0,1-p.t/1.2);c.font='700 18px Fredoka,system-ui,sans-serif';c.textAlign='center';c.fillStyle=p.col;c.strokeStyle=OUT;c.lineWidth=4;c.strokeText(p.s,p.x,p.y-p.t*40);c.fillText(p.s,p.x,p.y-p.t*40);c.globalAlpha=1}}
 const V=(x,y)=>[(x-LY.ox)/LY.k,(y-LY.oy)/LY.k];
 const BACKG={
  new(R){R.q=Q={t:0,heat:.75,woodCd:0,slots:SL.map(()=>null),table:[{type:'laib'},{type:'brezel'},null],peel:null,px:REST.x,py:REST.y,drag:null,ret:null,spawn:2,pts:0,st:{pf:0,ok:0,bad:0},pops:[],tut:1,fin:0}},
  frame(R,cc,dt,T,W,H){c=cc;Q=R.q;R.cw=W;R.ch=H;const L=lay(W,H);if(R.counted&&!R.done&&!Q.fin)step(R,dt);for(const p of Q.pops)p.t+=dt;Q.pops=Q.pops.filter(p=>p.t<1.2);
   c.save();c.translate(L.ox,L.oy);c.scale(L.k,L.k);try{draw(T)}finally{c.restore()}},
  hud(R){const q=R.q;return ML(`Punkte ${String(q.pts).replace('.',LANG==='en'?'.':',')} · ${Math.ceil(Math.max(0,ROUND-q.t))} s`,`Points ${q.pts} · ${Math.ceil(Math.max(0,ROUND-q.t))} s`)},
  down(R,x,y){Q=R.q;if(Q.fin||!LY)return false;[x,y]=V(x,y);
   if(x>WOOD.x-8&&x<WOOD.x+WOOD.w+8&&y>WOOD.y-18&&y<WOOD.y+WOOD.h+8){if(Q.woodCd>0)return true;Q.heat=Math.min(1.25,Q.heat+.24);Q.woodCd=.7;if(Q.heat>1)say(ML('Sehr heiß! Jetzt backt alles schnell.','Very hot! Everything bakes fast now.'));return true}
   if(Q.ret)return false;
   for(let i=0;i<3;i++){const P=LY.TB[i];if(Math.abs(x-P.x)<48&&y>P.y-64&&y<P.y+30&&Q.table[i]){if(Q.peel){say(ML('Der Schieber ist schon belegt.','The peel is already loaded.'));return true}Q.peel=Q.table[i];Q.table[i]=null;if(Q.tut)say(ML('Jetzt den Schieber nach oben in den Ofen schieben.','Now push the peel up into the oven.'),3);return true}}
   if(Math.hypot(x-Q.px,y-Q.py)<60||(y>Q.py&&Math.abs(x-lerp(Q.px,180,.4))<50&&x<360)){Q.drag={ox:Q.px-x,oy:Q.py-y};return true}return false},
  move(R,x,y){Q=R.q;if(!Q.drag||Q.fin)return;[x,y]=V(x,y);movePeel(x+Q.drag.ox,clamp(y+Q.drag.oy,150,REST.y+20))},
  up(R){Q=R.q;if(Q.drag&&!Q.fin)release()}
 };
 MINIG.baecker={n:['Brot backen','Baking bread'],g:BACKG,
  steps:[['Tipp einen Teig auf dem Backtisch an. Er liegt dann auf dem Brotschieber.','Schieb den Schieber mit dem Finger in den Ofen, links, mittig oder rechts und vorn oder hinten. Loslassen setzt den Teig ab.','Nach hinten kommst du mit Teig nur, wenn vorn in derselben Spalte frei ist. Zum Herausholen reicht es, wenn vorn daneben frei ist: dann kommst du schräg vorbei.','Ist der Ring über dem Brot grün, mit leerem Schieber darunterfahren und loslassen. Der Schieber holt es heraus.','Holz antippen hält das Feuer warm. Zu kalt backt langsam, zu heiß verbrennt leicht. Eine Runde dauert 75 Sekunden.'],
   ['Tap a dough on the baking table. It then lies on the peel.','Push the peel into the oven with your finger, left, middle or right and front or back. Let go to set the dough down.','With dough you only get to the back if the front of that column is free. To take bread out, a free spot next to it in front is enough: you reach past at an angle.','When the ring above a bread is green, slide the empty peel under it and let go. The peel pulls it out.','Tap the wood to keep the fire hot. Too cold bakes slowly, too hot burns easily. A round lasts 75 seconds.']],
  how:['Teig auf den Schieber, Schieber in den Ofen, im grünen Bereich wieder herausholen und das Feuer warm halten. 75 Sekunden.','Dough onto the peel, peel into the oven, take it out in the green and keep the fire hot. 75 seconds.']};
})();
(()=>{
 // ===== 6.95 (Finn): Gefäße drehen in der Töpferei (aus dem Entwurf „Frostwald: Gefäße drehen“, danach leichter und großzügiger) =====
 // Maße: 1 Einheit U = größte Gefäßhöhe. Ein Gefäß ist ein Profil aus N Radien von unten (0) nach oben (N-1) und einer Höhe h.
 const OUT='#2b2238',ML=(de,en)=>mgL(de,en),lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const N=48,ROUND=90,H0=.3,HMAX=1.06,RMIN=.065,RMAX=.5;
 const TUNE={vl:1.1,gain:.8,calm:.4,brush:.055,dry:20,mul:[1,1.1,1.2],fit0:.04,fit:.115,snap:.02,fall:.25};
 const SHAPES={
  becher:{n:['Becher','Mug'],lv:0,h:.6,handle:[.25,.8],p:[[0,.2],[.12,.225],[.5,.235],[1,.27]]},
  schale:{n:['Schale','Bowl'],lv:0,h:.42,p:[[0,.17],[.14,.2],[.55,.36],[1,.45]]},
  topf:{n:['Blumentopf','Flower pot'],lv:0,h:.6,p:[[0,.2],[.4,.25],[.74,.29],[.82,.345],[1,.355]]},
  krug:{n:['Krug','Jug'],lv:1,h:.82,handle:[.42,.9],p:[[0,.2],[.15,.28],[.42,.34],[.72,.22],[.86,.2],[1,.25]]},
  honig:{n:['Honigtopf','Honey pot'],lv:1,h:.68,p:[[0,.22],[.2,.33],[.55,.37],[.84,.25],[.92,.25],[1,.295]]},
  vase:{n:['Vase','Vase'],lv:2,h:.95,p:[[0,.17],[.12,.2],[.42,.35],[.7,.2],[.84,.135],[1,.24]]},
  flasche:{n:['Flasche','Bottle'],lv:2,h:.98,p:[[0,.23],[.1,.28],[.35,.31],[.56,.22],[.72,.115],[.9,.105],[1,.145]]},
  amphore:{n:['Bauchvase','Belly vase'],lv:2,h:.93,p:[[0,.15],[.1,.16],[.46,.32],[.64,.35],[.82,.16],[.92,.145],[1,.21]]}};
 // Glatte Kurve durch die Stützpunkte (kubisch, ohne Überschwingen)
 const curve=P=>{const n=P.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));m[0]=d[0];m[n-1]=d[n-2];
  for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return f=>{f=clamp(f,0,1);let i=0;while(i<n-2&&f>P[i+1][0])i++;const w=P[i+1][0]-P[i][0],t=(f-P[i][0])/w,t2=t*t,t3=t2*t;return P[i][1]*(2*t3-3*t2+1)+m[i]*w*(t3-2*t2+t)+P[i+1][1]*(3*t2-2*t3)+m[i+1]*w*(t3-t2)}};
 for(const k in SHAPES)SHAPES[k].f=curve(SHAPES[k].p);
 const at=(r,f)=>{const x=clamp(f,0,1)*(N-1),i=Math.min(N-2,Math.floor(x));return lerp(r[i],r[i+1],x-i)};
 const pick=lv=>{const k=Object.keys(SHAPES).filter(s=>SHAPES[s].lv===lv);return k[Math.floor(Math.random()*k.length)]};
 const lump=()=>Array.from({length:N},(_,i)=>{const f=i/(N-1);return .335-.03*f-.09*Math.pow(f,5)});
 const GLAZE=['#3f7fa8','#4f9a86','#c9803a'];
 let c=null,Q=null,L=null;

 // ---- Regeln ----
 function fresh(){const s=SHAPES[Q.list[Q.i]];Q.s=s;Q.h=H0;Q.r=lump();Q.wob=0;Q.moist=1;Q.st='work';Q.k=0;Q.touched=0;Q.drag=null;Q.v=0}
 // Abweichung der Wand vom Ziel, bezogen auf die mittlere Weite. Fehlende oder zu viele Höhe zählt mit.
 function fitOf(h,r,s){const top=Math.max(h,s.h),K=90;let e=0,m=0;for(let i=0;i<K;i++){const y=(i+.5)/K*top,a=y<=h?at(r,y/h):0,b=y<=s.h?s.f(y/s.h):0;e+=Math.abs(a-b);m+=b}return e/m}
 function quality(){const e=fitOf(Q.h,Q.r,Q.s);return Math.exp(-Math.max(0,e-TUNE.fit0)/TUNE.fit)*(1-.35*Q.wob)}
 function done(){if(Q.st!=='work'||!Q.touched)return;const q=quality();Q.drag=null;Q.pots.push({h:Q.h,r:Q.r.slice(),s:Q.s,q,g:GLAZE[Q.i%3]});Q.st='cut';Q.k=0;pop(Math.round(q*100)+' %',q>=.8?'#7be08a':q>=.5?'#ffe08a':'#ffb48a')}
 function fall(){Q.drag=null;Q.st='fall';Q.k=0;Q.pots.push(null);Q.fr=Q.r.slice();Q.fh=Q.h;pop(ML('Zusammengesackt!','Collapsed!'),'#ff9a8a')}
 const pop=(s,col)=>Q.pops.push({s,col,t:0});
 function next(){Q.i++;if(Q.i>=3||Q.t>=ROUND){Q.i=Math.min(2,Q.i);Q.st='fire';Q.k=0}else fresh()}
 function push(dt){const D=Q.drag,mv=Math.hypot((D.x-D.lx)*1.7,D.y-D.ly)/dt;D.lx=D.x;D.ly=D.y;Q.v+=(mv-Q.v)*Math.min(1,dt*12);
  const dry=Q.moist<.25,rate=1-Math.exp(-dt*(dry?4:11));
  if(D.pull){let nh=clamp(D.y-D.oy,.2,HMAX);if(Math.abs(nh-Q.s.h)<TUNE.snap)nh=Q.s.h;const h=lerp(Q.h,nh,rate),z=Math.sqrt(Q.h/h);for(let i=0;i<N;i++)Q.r[i]=clamp(Q.r[i]*z,RMIN,RMAX);Q.h=h;D.at=h}
  else{const y=clamp(D.y,0,Q.h),cur=at(Q.r,y/Q.h),goal=Q.s.f(Math.min(1,y/Q.s.h));let want=clamp(D.x-D.ox,RMIN,RMAX);if(Math.abs(want-goal)<TUNE.snap)want=lerp(want,goal,.7);const d=(want-cur)*rate;D.at=y; // nahe an der Schablone hilft das Spiel mit
  
   for(let i=0;i<N;i++){const u=(i/(N-1)*Q.h-y)/TUNE.brush,w=Math.exp(-u*u*.5);if(w<.01)continue;Q.r[i]=clamp(Q.r[i]+d*w,RMIN,RMAX);
    if(Q.wob>.35)Q.r[i]=clamp(Q.r[i]+w*Math.sin(Q.rot*1.7)*(Q.wob-.35)*.3*dt,RMIN,RMAX)}
   for(let i=1;i<N-1;i++){const u=Math.abs(i/(N-1)*Q.h-y);if(u<.12)Q.r[i]+=((Q.r[i-1]+Q.r[i+1])/2-Q.r[i])*Math.min(.5,dt*5)}}
  Q.touched=1;Q.moist=Math.max(0,Q.moist-dt/TUNE.dry);
  const over=Math.max(0,Q.v/TUNE.vl-1),m=TUNE.mul[Q.i];Q.wob+=dt*m*((dry?1.7:1)*TUNE.gain*Math.min(3,over)+(dry?.22:0));
  if(!over&&!dry)Q.wob-=dt*TUNE.calm*.6;
  if(over>.25&&Q.wob>.3)mgTip('tz',ML('Langsamer! Sonst eiert das Gefäß.','Slower! Or the pot starts to wobble.'),2.2);
  if(dry)mgTip('tw',ML('Der Ton ist trocken. Tipp auf die Wasserschüssel.','The clay is dry. Tap the water bowl.'),2.6)}
 function step(R,dt){Q.rot+=dt*8.5;if(Q.dip>0)Q.dip-=dt;
  if(Q.st!=='fire'){Q.t+=dt;if(Q.t>=ROUND&&Q.st==='work'){if(Q.touched)done();else next()}}
  if(Q.st==='work'){if(Q.drag&&dt>0)push(dt);else{Q.v=0;Q.wob-=dt*TUNE.calm;Q.moist=Math.max(0,Q.moist-dt/(TUNE.dry*4))}Q.wob=Math.max(0,Q.wob);if(Q.wob>=1){Q.wob=1;fall()}}
  else if(Q.st==='cut'){Q.k+=dt/1;if(Q.k>=1)next()}
  else if(Q.st==='fall'){Q.k+=dt/1.3;const z=Math.min(1,Q.k*1.6),e=z*z;Q.h=lerp(Q.fh,.16,e);Q.wob=1-z;for(let i=0;i<N;i++){const f=i/(N-1);Q.r[i]=lerp(Q.fr[i],.38-.2*f*f+.02*Math.sin(f*17),e)}if(Q.k>=1)next()}
  else{Q.k+=dt/2.4;if(Q.k>=1&&!Q.fin)finish()}}
 function finish(){Q.fin=1;const ok=Q.pots.filter(Boolean),fl=Q.pots.filter(p=>p===null).length,s=(ok.reduce((a,p)=>a+p.q,0)+fl*TUNE.fall)/3,f=clamp(.1+s,0,1); // voller Lohn ab 90 % im Schnitt, ein zusammengesacktes Gefäß zählt noch ein Viertel

  mgEnd(f>=.85?ML('Meisterstücke!','Masterpieces!'):f>=.6?ML('Schön gedreht','Nicely thrown'):f>=.3?ML('Brauchbar','Usable'):ML('Eher Scherben','Mostly shards'),f,
   ok.map(p=>ML(...p.s.n)+' '+Math.round(p.q*100)+' %').concat(fl?[ML(fl+'× zusammengesackt',fl+'× collapsed')]:[]).join(' · ')||ML('Kein Gefäß fertig','No pot finished'))}

 // ---- Zeichnen ----
 const rr=(x,y,w,h,r,f,s=3)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=OUT;c.lineWidth=s;c.stroke()}};
 const el=(x,y,rx,ry,f,s=3)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,6.2832);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=OUT;c.lineWidth=s;c.stroke()}};
 const font=(p,w=600)=>{c.font=`${w} ${p}px Fredoka,system-ui,sans-serif`};
 const TI=.2; // Blick leicht von oben: Höhe zu Breite der Ringe
 // Gefäß zeichnen. o: {rot, wob, wet, fired, glaze, q, handle}
 function pot(cx,by,U,h,r,o){const M=30,lw=o.lw||3,off=f=>(o.wob||0)*.085*U*Math.pow(f,1.5)*Math.sin(o.rot||0),X=f=>cx+off(f),Y=f=>by-f*h*U,RR=f=>at(r,f)*U,R0=RR(0),R1=RR(1);
  const C=o.fired?{b:'#c4714a',l:'#dc8f66',d:'#9c5236',i:'#6d3524'}:{b:mix('#c08a68','#a8694a',o.wet),l:mix('#d8a887','#c98a68',o.wet),d:mix('#9d6d50','#824a34',o.wet),i:'#5f3426'};
  if(o.handle){const[a,b]=o.handle,xa=X(a)+RR(a)-4*U/230,xb=X(b)+RR(b)-4*U/230,o1=.2*U;for(const[w,col]of[[.075*U+lw*2,OUT],[.075*U,o.fired&&o.glaze?o.glaze:C.b]]){c.strokeStyle=col;c.lineWidth=w;c.lineCap='butt';c.beginPath();c.moveTo(xb,Y(b));c.bezierCurveTo(xb+o1,Y(b)-.02*U,xa+o1,Y(a),xa,Y(a));c.stroke()}}
  const body=()=>{c.beginPath();c.moveTo(X(1)-R1,Y(1));for(let i=M;i>=0;i--)c.lineTo(X(i/M)-RR(i/M),Y(i/M));c.ellipse(cx,by,R0,R0*TI,0,Math.PI,0,true);for(let i=0;i<=M;i++)c.lineTo(X(i/M)+RR(i/M),Y(i/M));c.ellipse(X(1),Y(1),R1,R1*TI,0,0,Math.PI,true);c.closePath()};
  body();c.fillStyle=C.b;c.fill();c.save();body();c.clip();
  if(o.glaze){c.fillStyle=o.glaze;c.beginPath();c.moveTo(cx-U,by-h*U-U*.3);c.lineTo(cx+U,by-h*U-U*.3);const e0=.34;for(let k=24;k>=0;k--){const a=k/24;c.lineTo(cx+(a*2-1)*.55*U,Y(e0)+Math.sin(k*1.9)*.022*U+Math.sin(a*Math.PI)*.05*U)}c.closePath();c.fill()}
  const band=(a,b,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=M;i++)c.lineTo(X(i/M)+a*RR(i/M),Y(i/M)+RR(i/M)*TI*Math.sqrt(1-a*a));for(let i=M;i>=0;i--)c.lineTo(X(i/M)+b*RR(i/M),Y(i/M)+RR(i/M)*TI*Math.sqrt(Math.max(0,1-b*b)));c.lineTo(cx+b*R0,by+R0);c.lineTo(cx+a*R0,by+R0);c.closePath();c.fill()};
  if(o.glaze){band(.42,1.02,'rgba(30,20,50,.22)');band(-.76,-.56,'rgba(255,255,255,.35)')}else{band(.42,1.02,C.d);band(-.8,-.5,C.l)}
  if(o.fired&&o.q>=.8){c.fillStyle='#fff3da';for(let k=-3;k<=3;k++){const a=k/3.6,f=.56;c.beginPath();c.arc(X(f)+Math.sin(a*1.45)*RR(f),Y(f)+Math.cos(a*1.45)*RR(f)*TI,.021*U,0,7);c.fill()}}
  // Drehrillen und mitlaufende Spuren
  if(!o.fired){c.lineCap='round';for(let j=1;j<11;j++){const f=j/11,R=RR(f);c.strokeStyle='rgba(70,30,20,.16)';c.lineWidth=1.6;c.beginPath();c.ellipse(X(f),Y(f),R,R*TI,0,0,Math.PI);c.stroke();
   const a=((o.rot||0)+j*2.3)%6.2832;if(a<Math.PI){c.strokeStyle='rgba(255,226,200,.5)';c.lineWidth=2.4;c.beginPath();c.ellipse(X(f),Y(f),R,R*TI,0,Math.max(0,Math.PI-a-.3),Math.min(Math.PI,Math.PI-a+.3));c.stroke()}}
   if(o.wet>.5){c.fillStyle=`rgba(255,255,255,${(o.wet-.5)*.5})`;band(-.68,-.6,c.fillStyle)}}
  c.restore();body();c.strokeStyle=OUT;c.lineWidth=lw;c.lineJoin='round';c.stroke();
  el(X(1),Y(1),R1,R1*TI,o.glaze||C.l,lw);const ri=Math.max(.6*R1,R1-.035*U);el(X(1),Y(1)+R1*TI*.06,ri,ri*TI,C.i,lw*.6)}
 function lay(W,H){const land=W>H*1.05,VW=land?720:360,VH=land?330:590,k=Math.min(W/VW,H/VH);L={land,W,H,k,ox:(W-VW*k)/2,oy:(H-VH*k)/2};
  Object.assign(L,land?{U:212,cx:350,by:262,win:[46,30,132,104],sh:[508,132,190],bowl:[136,268],btn:[566,232,132,54],ga:[480,60,196],fl:236}:{U:226,cx:176,by:446,win:[22,34,112,104],sh:[160,146,184],bowl:[72,536],btn:[212,508,130,54],ga:[326,222,204],fl:404});
  L.x0=-L.ox/k;L.x1=(W-L.ox)/k;L.y0=-L.oy/k;L.y1=(H-L.oy)/k;return L}
 // Fenster aus dem gemeinsamen Rahmen (Jahreszeit, Tageszeit, Wetter), 50 Punkte je Meter
 function win(T){const[x,y,w,h]=L.win,o=MGV,m=50;MGV={W:L.x1,H:L.y1,s:m,ox:0,fy:L.fl};rr(x-4,y-4,w+8,h+8,2,'#f7f1e6');try{mgWindow(c,x/m,(L.fl-y-h)/m,(x+w)/m,(L.fl-y)/m,T,mgNight(),weather(gNow()))}finally{MGV=o}rr(x-9,y+h+4,w+18,8,2,'#f7f1e6',2.5)}
 function room(T){const w=L.x1-L.x0;c.fillStyle='#e9d3ae';c.fillRect(L.x0,L.y0,w,L.y1-L.y0);
  // Fachwerk: Balken und Pfosten
  c.fillStyle='rgba(160,110,60,.13)';for(let i=0;i<26;i++)c.fillRect(L.x0+hsh(i,5)*w,L.y0+hsh(i,6)*(L.fl-L.y0),16,2.5);
  const beam=(x,y,a,b)=>{c.fillStyle='#7a4b2e';c.fillRect(x,y,a,b);c.fillStyle='rgba(255,220,170,.14)';c.fillRect(x,y,a>b?a:3,a>b?3:b)};
  beam(L.x0,L.y0,w,14+Math.max(0,-L.y0*.4));beam(L.x0,L.fl-14,w,14);const px=L.land?[8,218,L.x1-20]:[2,144,346];for(const x of px)beam(x,L.y0,12,L.fl-L.y0);
  // Boden
  c.fillStyle='#a9744a';c.fillRect(L.x0,L.fl,w,L.y1-L.fl);c.strokeStyle='rgba(60,30,15,.35)';c.lineWidth=2;for(let i=-9;i<=9;i++){c.beginPath();c.moveTo(L.cx+i*60,L.fl);c.lineTo(L.cx+i*150,L.fl+260);c.stroke()}c.fillStyle='#5a3424';c.fillRect(L.x0,L.fl-2,w,4);
  win(T);
  // Regal für die fertigen Stücke, beim Brennen glüht es
  const[sx,sy,sw]=L.sh,g=Q.st==='fire'?Math.sin(Math.min(1,Q.k*1.15)*Math.PI):0;
  if(g>0){const G=c.createRadialGradient(sx+sw/2,sy-30,8,sx+sw/2,sy-30,sw*.72);G.addColorStop(0,`rgba(255,140,40,${.85*g})`);G.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=G;c.fillRect(sx-sw,sy-30-sw,sw*3,sw*2)}
  rr(sx+16,sy+8,9,18,2,'#6a4126');rr(sx+sw-25,sy+8,9,18,2,'#6a4126');rr(sx,sy,sw,11,3,'#b98352');
  for(let i=0;i<3;i++){const p=Q.pots[i],x=slotX(i);if(p&&!(Q.st==='cut'&&i===Q.pots.length-1))shelfPot(p,x,sy-3,SU);else if(p===null)shards(x,sy-3);else if(!p){c.setLineDash([4,4]);c.strokeStyle='rgba(90,50,25,.4)';c.lineWidth=2;const s=SHAPES[Q.list[i]];outline(x,sy-3,SU,s,-1);outline(x,sy-3,SU,s,1);c.setLineDash([])}}}
 const SU=68,slotX=i=>L.sh[0]+L.sh[2]*(i+.5)/3;
 function shelfPot(p,x,y,U){const k=Q.st==='fire'?Q.k:0,f=k>.55;pot(x,y,U,p.h,p.r,{wet:.2,fired:f,glaze:f?p.g:null,q:p.q,handle:p.s.handle,lw:2,rot:4});
  if(k>.05&&k<.75){c.globalAlpha=.55*Math.sin(clamp((k-.05)/.7,0,1)*Math.PI);el(x,y-p.h*U/2,.36*U,p.h*U*.62,'#ffb04a',0);c.globalAlpha=1}}
 function shards(x,y){for(const[a,b,s]of[[-16,0,1],[2,-1,1.25],[16,0,.8]]){c.fillStyle='#b27a5a';c.beginPath();c.moveTo(x+a-9*s,y);c.lineTo(x+a-5*s,y-9*s+b);c.lineTo(x+a+4*s,y-6*s);c.lineTo(x+a+9*s,y);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke()}}
 function outline(x,y,U,s,d){c.beginPath();for(let i=0;i<=30;i++){const f=i/30;c.lineTo(x+d*s.f(f)*U,y-f*s.h*U)}c.stroke()}
 function wheel(){const{cx,by,U}=L,y=by+5,R=.56*U;
  // Gestell und Schwungrad
  const yb=Math.min(L.y1+20,by+(L.land?92:104));rr(cx-11,y,22,yb-y,3,'#7a4b2e');el(cx,yb-14,R*.92,R*.2,'#8a5a38');el(cx,yb-20,R*.92,R*.2,'#a9744a');
  for(let i=0;i<3;i++){const a=Q.rot+i*2.094;c.strokeStyle='rgba(60,30,15,.45)';c.lineWidth=4;c.beginPath();c.moveTo(cx,yb-20);c.lineTo(cx+Math.cos(a)*R*.85,yb-20+Math.sin(a)*R*.18);c.stroke()}
  rr(cx-11,y+8,22,yb-y-34,3,'#7a4b2e');
  c.beginPath();c.ellipse(cx,y+9,R,R*TI,0,0,Math.PI);c.ellipse(cx,y,R,R*TI,0,Math.PI,0,true);c.closePath();c.fillStyle='#6d5a58';c.fill();c.strokeStyle=OUT;c.lineWidth=3;c.stroke();
  el(cx,y,R,R*TI,'#a89690');el(cx,y,R*.78,R*.78*TI,null,0);c.strokeStyle='rgba(50,35,50,.25)';c.lineWidth=2;c.stroke();
  c.lineCap='round';for(let i=0;i<4;i++){const a=Q.rot+i*1.571;c.strokeStyle=i?'rgba(255,255,255,.35)':'rgba(255,255,255,.8)';c.lineWidth=3;c.beginPath();c.ellipse(cx,y,R*.9,R*.9*TI,0,a,a+.35);c.stroke()}
  el(cx,y-3,.37*U,.37*U*TI,'rgba(120,65,40,.35)',0)}
 // Holzschablone links: ihre ausgesägte Kante ist die Zielform
 function board(){const{cx,by,U}=L,s=Q.s,x0=cx-RMAX*U-20,top=by-s.h*U-16,path=()=>{c.beginPath();c.moveTo(x0,by+2);c.lineTo(cx-s.f(0)*U-2,by+2);for(let i=0;i<=40;i++)c.lineTo(cx-s.f(i/40)*U-2,by-i/40*s.h*U);c.lineTo(cx-s.f(1)*U-2,top);c.lineTo(x0+8,top);c.quadraticCurveTo(x0,top,x0,top+8);c.closePath()};
  path();c.fillStyle='#dcb27c';c.fill();c.save();c.clip();c.strokeStyle='rgba(130,80,35,.28)';c.lineWidth=2;for(let i=0;i<9;i++){c.beginPath();c.moveTo(x0+6+i*13,by+4);c.bezierCurveTo(x0+2+i*13,by-U*.3,x0+14+i*13,by-U*.6,x0+7+i*13,by-U*1.1);c.stroke()}c.restore();path();c.strokeStyle=OUT;c.lineWidth=3;c.lineJoin='round';c.stroke()}
 function guide(){const{cx,by,U}=L,s=Q.s;c.save();c.setLineDash([7,6]);c.lineCap='round';for(const[w,col]of[[5,'rgba(43,34,56,.55)'],[2.6,'#fffaf0']]){c.strokeStyle=col;c.lineWidth=w;outline(cx,by,U,s,1);outline(cx,by,U,s,-1);const y=by-s.h*U;c.beginPath();c.moveTo(cx-s.f(1)*U,y);c.lineTo(cx+s.f(1)*U,y);c.stroke()}c.restore()}
 function bowl(T){const[x,y]=L.bowl,low=Q.moist<.35&&Q.st==='work',p=low?.5+.5*Math.sin(T*7):0;if(low){c.globalAlpha=.35+.5*p;el(x,y-4,62,34,'#fff6c8',0);c.globalAlpha=1}
  c.beginPath();c.moveTo(x-46,y-10);c.quadraticCurveTo(x-40,y+26,x-18,y+28);c.lineTo(x+18,y+28);c.quadraticCurveTo(x+40,y+26,x+46,y-10);c.closePath();c.fillStyle='#4f86a8';c.fill();c.strokeStyle=OUT;c.lineWidth=3;c.stroke();el(x,y-10,46,13,'#3c6c8a');el(x,y-8,38,9,'#a9dcf0',0);
  if(Q.dip>0){const k=1-Q.dip/.5;for(let i=0;i<6;i++){const a=-Math.PI*(.15+.7*i/5);el(x+Math.cos(a)*40*k,y-10+Math.sin(a)*46*k+50*k*k,4*(1-k)+1,5*(1-k)+1,'#a9dcf0',1.5)}}
  // Feuchte des Tons als Leiste auf der Schüssel
  rr(x-29,y+7,58,11,5,'#24435a',2);const m=Q.moist;if(m>.03){c.fillStyle=m<.25?'#ff9a6a':'#bfeaff';c.beginPath();c.roundRect?c.roundRect(x-27,y+9,54*m,7,3.5):c.rect(x-27,y+9,54*m,7);c.fill()}
  font(13);c.textAlign='center';c.textBaseline='alphabetic';label(ML('Wasser','Water'),x,y-30)}
 const label=(s,x,y,col='#fffaf0')=>{c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=4;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)};
 function button(){const[x,y,w,h]=L.btn,on=Q.st==='work'&&Q.touched;c.globalAlpha=on?1:.55;rr(x+3,y+3,w,h,13,OUT,0);rr(x,y,w,h,13,'#ffcf4a');font(18);c.textAlign='center';c.textBaseline='middle';c.fillStyle=OUT;c.fillText(ML('Fertig','Done'),x+w/2,y+h/2+1);c.textBaseline='alphabetic';c.globalAlpha=1}
 function gauge(){const[x,y,h]=L.ga,w=Q.wob,H=h-10;rr(x,y,16,h,8,'#fff3da');c.save();c.beginPath();c.roundRect?c.roundRect(x+2,y+2,12,h-4,6):c.rect(x+2,y+2,12,h-4);c.clip();c.fillStyle='rgba(224,72,62,.3)';c.fillRect(x,y,16,h*.35);c.fillStyle=w<.35?'#6fbf6a':w<.65?'#f2b33d':'#e0483e';c.fillRect(x,y+h-4-H*w,16,H*w+4);c.restore();font(13);c.textAlign='center';label(ML('Eiern','Wobble'),x+8-(L.land?0:4),y-9)}
 function sponge(){const D=Q.drag;if(!D)return;const{cx,by,U}=L;let x,y;if(D.pull){y=by-Q.h*U;for(const d of[-1,1]){x=cx+d*Q.r[N-1]*U;el(x,y,11,9,'#f4d06a',2.5)}return}y=by-(D.at||0)*U;x=cx+D.side*(at(Q.r,(D.at||0)/Q.h)*U+8);el(x,y,10,13,Q.moist<.25?'#e6dcb8':'#f4d06a',2.5);c.fillStyle='rgba(140,90,20,.4)';for(const[a,b]of[[-3,-5],[3,0],[-2,5]]){c.beginPath();c.arc(x+a,y+b,1.6,0,7);c.fill()}}
 function arrowUp(T){const{cx,by,U}=L,y=by-Q.h*U-20-6*Math.sin(T*4);c.lineCap='round';c.lineJoin='round';for(const[w,col]of[[11,OUT],[5.5,'#ffcf4a']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(cx,y);c.lineTo(cx,y-38);c.moveTo(cx-13,y-25);c.lineTo(cx,y-38);c.lineTo(cx+13,y-25);c.stroke()}}
 function draw(T){room(T);wheel();const work=Q.st==='work'||Q.st==='fall';if(work)board();
  if(work)pot(L.cx,L.by,L.U,Q.h,Q.r,{rot:Q.rot,wob:Q.wob*Q.wob*1.2,wet:Q.moist});
  if(Q.st==='work'){guide();sponge();if(!Q.touched)arrowUp(T)}
  // Dämmerung vor Schrift und Anzeigen
  const n=mgNight();if(n>.02){c.fillStyle=`rgba(12,10,32,${.4*n})`;c.fillRect(L.x0,L.y0,L.x1-L.x0,L.y1-L.y0);c.globalCompositeOperation='lighter';const G=c.createRadialGradient(L.cx,L.by-L.U*.7,10,L.cx,L.by-L.U*.5,L.U*1.35);G.addColorStop(0,`rgba(255,190,100,${.42*n})`);G.addColorStop(1,'rgba(255,190,100,0)');c.fillStyle=G;c.fillRect(L.x0,L.y0,L.x1-L.x0,L.y1-L.y0);c.globalCompositeOperation='source-over'}
  if(Q.st==='cut'){const p=Q.pots[Q.pots.length-1],i=Q.pots.length-1,k=clamp((Q.k-.3)/.7,0,1),e=k*k*(3-2*k),U=lerp(L.U,SU,e);
   if(Q.k<.3){c.strokeStyle='#fffaf0';c.lineWidth=2.5;const a=Q.k/.3;c.beginPath();c.moveTo(L.cx-.5*L.U,L.by+4);c.lineTo(L.cx-.5*L.U+a*L.U,L.by+4);c.stroke()}
   pot(lerp(L.cx,slotX(i),e),lerp(L.by,L.sh[1]-3,e)-Math.sin(e*Math.PI)*24,U,p.h,p.r,{wet:lerp(Q.moist,.2,e),rot:Q.rot*(1-e)+4*e,handle:k>.4?p.s.handle:null,lw:lerp(3,2,e)})}
  if(Q.st!=='fire'){bowl(T);button();gauge();font(17);c.textAlign='center';const y=L.land?L.by-L.U*1.06-14:L.y0<-20?186:188;if(Q.st==='work')label(ML(...Q.s.n),L.land?286:66,L.land?26:y)}
  else if(!Q.fin){font(20);c.textAlign='center';label(ML('Ab in den Brennofen …','Into the kiln …'),L.cx,L.by-L.U*.3)}
  for(const p of Q.pops){c.globalAlpha=clamp((1.7-p.t)*2,0,1);font(30,700);c.textAlign='center';c.lineWidth=6;c.strokeStyle=OUT;c.strokeText(p.s,L.cx,L.by-L.U*.62-p.t*28);c.fillStyle=p.col;c.fillText(p.s,L.cx,L.by-L.U*.62-p.t*28);c.globalAlpha=1}}
 // Bildschirm in Gefäß-Einheiten: x = Abstand zur Achse (immer positiv), y = Höhe über der Scheibe
 const V=(x,y)=>[(x-L.ox)/L.k,(y-L.oy)/L.k];
 const TOEPFERG={low:1,TUNE,SHAPES,step(R,dt){Q=R.q;step(R,dt)},fitOf,
  new(R){R.q=Q={t:0,i:0,list:[pick(0),pick(1),pick(2)],pots:[],pops:[],rot:0,dip:0,fin:0};fresh()},
  frame(R,cc,dt,T,W,H){c=cc;Q=R.q;R.cw=W;R.ch=H;lay(W,H);if(R.counted&&!R.done){if(!R.bot)step(R,dt)}else Q.rot+=dt*(Q.fin?0:5);for(const p of Q.pops)p.t+=dt;Q.pops=Q.pops.filter(p=>p.t<1.7);
   c.save();c.translate(L.ox,L.oy);c.scale(L.k,L.k);try{draw(T)}finally{c.restore()}},
  hud(R){const q=R.q;return ML(`Gefäß ${q.i+1}/3`,`Pot ${q.i+1}/3`)+` · ${Math.ceil(Math.max(0,ROUND-q.t))} s`},
  hintTop(){return L&&!L.land?L.oy+L.k*4:8},
  down(R,x,y){Q=R.q;if(!L||Q.fin||Q.st!=='work')return false;[x,y]=V(x,y);
   const[bx,bY]=L.bowl;if(Math.abs(x-bx)<62&&y>bY-46&&y<bY+42){Q.moist=1;Q.dip=.5;return true}
   const[a,b,w,h]=L.btn;if(x>a-6&&x<a+w+6&&y>b-6&&y<b+h+8){if(!Q.touched){mgHint(ML('Erst den Ton formen.','Shape the clay first.'),1.8);return false}done();return true}
   const u=(x-L.cx)/L.U,v=(L.by-y)/L.U;if(Math.abs(u)>.78||v<-.12||v>Q.h+.3)return false;
   const pull=v>Q.h-.09&&Math.abs(u)<Q.r[N-1]*.85,d=Math.abs(u);Q.drag={pull,side:u<0?-1:1,x:d,y:v,lx:d,ly:v,oy:v-Q.h,ox:d-at(Q.r,clamp(v/Q.h,0,1)),at:clamp(v,0,Q.h)};return true},
  move(R,x,y){Q=R.q;const D=Q.drag;if(!D)return;[x,y]=V(x,y);D.x=D.side*(x-L.cx)/L.U;D.y=(L.by-y)/L.U},
  up(R){R.q.drag=null}};
 MINIG.toepfer={n:['Gefäße drehen','Throwing pots'],g:TOEPFERG,
  steps:[['Du hast 90 Sekunden für drei Gefäße. Zieh den Ton oben bis zur gestrichelten Linie hoch.','Streich dann seitlich an der Wand entlang, bis sie zur Holzschablone passt: nach außen weiter, nach innen enger.','Bei zu schnellen Fingern eiert das Gefäß. Ist die Leiste voll, sackt es zusammen. Loslassen beruhigt es.','Trockener Ton klemmt. Die Wasserschüssel antippen hilft.','Passt die Form, tipp auf „Fertig“.'],
   ['You have 90 seconds for three pots. Pull the clay up at the top to the dashed line.','Then stroke along the side until it matches the wooden template: outwards wider, inwards narrower.','Keep calm: fast fingers make the pot wobble. If the bar fills up, it collapses. Letting go calms it.','Clay dries. Tap the water bowl before it sticks.','When the shape fits, tap “Done”.']],
  how:['Ton hochziehen, ruhig in die Form der Schablone streichen, feucht halten. Drei Gefäße in 90 Sekunden.','Pull the clay up, stroke it calmly into the template’s shape, keep it wet. Three pots in 90 seconds.']};
})();
