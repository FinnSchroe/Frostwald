// Honig ernten: ein Block, die Zeilen eingerückt, damit build.py ihn nicht in zwei Dateien teilt
{
 // ===== 6.03 (Finn): Honig ernten in der Imkerei =====
 // Räuchern, nur verdeckelte Waben langsam ziehen, Bienen sanft abfegen, in der Schleuder im Grünen drehen. Höchstens 90 Sekunden.
 // Lohn: geschleuderter Honig je reifer Wabe, nicht geschleuderte Waben zu 40 %, jeder Stich kostet 10 %.
 const OUT='#2b2238',TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ML=(de,en)=>typeof mgL==='function'?mgL(de,en):de;
 const STEPS_EN=['Hold your finger on the hive: the smoker smokes and the bees calm down. Let go as soon as the pointer is in the green. Too much smoke annoys them.','Only pull the pale, capped combs out, slowly. Dark brood combs and shiny, still wet honey stay in.','Brush the bees off the comb gently with your finger. If the smoke thins, hold your finger on the smoker at the bottom left.','In the extractor, turn your finger in a circle. Stay in the green until all the jars are full. Too fast, and a comb breaks.'];
 const STEPS=['Halte den Finger auf den Bienenkasten: Der Smoker raucht, die Bienen werden ruhig. Lass los, sobald der Zeiger im Grünen ist. Zu viel Rauch ärgert sie.',
 'Zieh nur die hellen, verdeckelten Waben langsam nach oben heraus. Dunkle Brutwaben und glänzender, noch nasser Honig bleiben drin.',
 'Feg die Bienen mit dem Finger sanft von der Wabe. Wird der Rauch dünn, halte den Finger auf den Smoker unten links.',
 'In der Schleuder drehst du mit dem Finger im Kreis. Bleib im grünen Bereich, bis alle Gläser voll sind. Zu schnell, und eine Wabe bricht.'];
 let rs=1;const rnd=()=>{rs=(rs*16807)%2147483647;return(rs-1)/2147483646};
 const el=(c,x,y,rx,ry,f,o=true,lw=2)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(o){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
 const rr=(c,x,y,w,h,r,f,lw=2.2)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
 const ln=(c,a,b,col,w)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()};
 const KCOL={cap:'#f4e7b8',wet:'#e3a12c',brood:'#9a6634'};
 const IMKERG={
 new(R){rs=1+Math.floor(Math.random()*1e6);R.time=0;R.ph='smoke';R.hi=0;R.anger=0;R.stings=0;R.flash=0;R.calm=0;R.lid=0;R.coll=0;R.ext=0;R.broken=0;R.om=0;R.ang=0;R.parts=[];R.bees=[];R.msg='';R.mt=0;R.drag=null;R.big=null;R.fly=null;R.smoking=false;R.fin=0;
  R.hives=[0,1,2].map(k=>{const n=6,ks=[];const cap=k===1?3:2;for(let i=0;i<n;i++)ks.push(i<cap?'cap':rnd()<.5?'brood':'wet');for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]]}return{fr:ks.map(k=>({k,out:false,off:0}))}});
  R.capTotal=R.hives.reduce((s,h)=>s+h.fr.filter(f=>f.k==='cap').length,0);
  for(let i=0;i<14;i++)R.bees.push({a:rnd()*TAU,r:.3+rnd()*.7,s:.6+rnd()*.8,p:rnd()*TAU})},
 lay(R,W,H){const P=H>W*1.05,S=Math.min(W,H);
  // Quer wie die Vorlage; hochkant alles untereinander (6.01, Finn: die anderen Minispiele gehen auch hochkant)
  if(!P){const hx=W*.34,hy=H*.6,bw=Math.min(W*.36,H*.75),bh=bw*.5,bb=Math.min(W*.5,H);return{P,S,W,H,hx,hy,bw,bh,box:[hx-bw/2,hy-bh/2,bw,bh],sm:[W*.09,H*.8],kist:[W*.8,H*.78,W*.15,H*.17],big:[W*.55,H*.55,bb,bb*.6],sp:[W*.3,H*.54,Math.min(H*.25,W*.17)],bg:[W*.62,W*.11,H*.33,W*.07],mB:[W*.03,H*.05,W*.22,S*.045],mR:[W*.3,H*.05,W*.22,S*.045],hy0:H*.11,ga:[W*.72,H*.42,Math.min(W*.11,H*.17)],jar:[W*.72,H*.84,W*.4,Math.min(W*.055,H*.13)],jl:H*.93}}
  const hx=W*.46,hy=H*.56,bw=Math.min(W*.7,H*.42),bh=bw*.5,bb=Math.min(W*.92,H*.7);return{P,S,W,H,hx,hy,bw,bh,box:[hx-bw/2,hy-bh/2,bw,bh],sm:[W*.17,H*.86],kist:[W*.76,H*.86,W*.32,H*.085],big:[W*.5,H*.5,bb,bb*.6],sp:[W*.5,H*.42,Math.min(W*.27,H*.19)],bg:[W*.28,W*.22,H*.3,W*.13],mB:[W*.04,H*.045,W*.42,S*.06],mR:[W*.54,H*.045,W*.42,S*.06],hy0:H*.085,ga:[W*.5,H*.73,Math.min(W*.18,H*.1)],jar:[W*.5,H*.93,W*.86,Math.min(W*.11,H*.07)],jl:H*.985}},
 hiveFrames(R,L){const[x,y,w,h]=L.box,n=6,fw=w*.115,gap=(w-n*fw)/(n+1),FH=h*.95;return R.hives[R.hi].fr.map((f,i)=>({f,i,x:x+gap+(fw+gap)*i,y:y-h*.12,w:fw,FH}))},
 say(R,t){if(!R.onEnd&&typeof mgHint==='function'){if(R.msg!==t||!(R.hint>0)){R.msg=t;mgHint(t,2.2)}else R.hint=Math.max(R.hint,1.2);return}if(R.msg!==t){R.msg=t;R.mt=2.2}else R.mt=Math.max(R.mt,1.2)},
 puff(R,x,y,n,col){for(let i=0;i<n;i++)R.parts.push({x,y,vx:(rnd()-.3)*30,vy:-20-rnd()*30,r:4+rnd()*6,t:0,life:1.2+rnd(),col:col||'rgba(230,230,235,.75)'})},
 frame(R,c,dt,t0,W0,H0){if(W0){R.cw=W0;R.ch=H0}const W=R.cw,H=R.ch,L=this.lay(R,W,H);if(!R.fin)R.time+=dt;R.mt=Math.max(0,(R.mt||0)-dt);R.flash=Math.max(0,R.flash-dt);
  // Zeit abgelaufen
  if(!R.fin&&R.time>=90){this.finish(R,ML('Die Zeit ist um','Time is up'));}
  // Rauch: Finger auf dem Kasten (geschlossen) oder auf dem Smoker
  if(R.smoking&&(R.ph==='smoke'||R.ph==='open'||R.ph==='brush')){R.calm=Math.min(1.6,R.calm+dt*.75);if(Math.random()<dt*14)this.puff(R,L.sm[0]+L.S*.07,L.sm[1]-L.S*.1,1);if(R.calm>1.3){R.anger+=dt*.45;this.say(R,ML('Zu viel Rauch, die Bienen werden unruhig!','Too much smoke, the bees are getting restless!'))}}
  else if(R.ph==='open'||R.ph==='brush'){R.calm=Math.max(0,R.calm-dt*.045)}
  if((R.ph==='open'||R.ph==='brush')&&R.calm<.45){R.anger+=dt*.12;this.say(R,ML('Der Rauch wird dünn: Finger auf den Smoker unten links!','The smoke is thinning: finger on the smoker at the bottom left!'))}
  else if(R.calm>=.6&&R.calm<=1.3)R.anger=Math.max(0,R.anger-dt*.03);
  if(R.anger>=1&&!R.fin){R.stings++;R.anger=.5;R.flash=.6;this.say(R,ML('Autsch! Ein Stich.','Ouch! A sting.'))}
  // Deckel auf und zu
  if(R.ph==='lift'){R.lid=Math.min(1,R.lid+dt*2.5);if(R.lid>=1)R.ph='open'}
  if(R.ph==='close'){R.lid=Math.max(0,R.lid-dt*2.5);if(R.lid<=0){R.hi++;R.calm=0;if(R.hi>=R.hives.length){R.ph='spin';this.say(R,ML('Jetzt in die Schleuder: mit dem Finger im Kreis drehen.','Now into the extractor: turn your finger in a circle.'))}else{R.ph='smoke';this.say(R,ML('Der nächste Kasten. Erst räuchern.','The next hive. Smoke it first.'))}}}
  // Waben, die zurückrutschen
  if(R.hi<R.hives.length)for(const f of R.hives[R.hi].fr)if(!f.out&&(!R.drag||R.hives[R.hi].fr[R.drag.i]!==f))f.off=Math.max(0,f.off-dt*L.S*.9);
  // Abfegen fertig: Wabe fliegt in die Kiste
  if(R.fly){R.fly.t+=dt*2.2;if(R.fly.t>=1){R.fly=null;R.coll++;const h=R.hives[R.hi];if(h.fr.every(f=>f.k!=='cap'||f.out)){R.ph='close';this.say(R,ML('Alle reifen Waben aus diesem Kasten sind draußen.','All the ripe combs from this hive are out.'))}else R.ph='open'}}
  // Schleuder
  if(R.ph==='spin'){if(!R.spinDrag)R.om*=Math.exp(-dt*1.1);R.ang+=R.om*dt;const n=R.coll,need=n-R.broken,w=Math.abs(R.om);
   const rate=w>=5&&w<=9?.14:w>=2.5&&w<=11?.06:0;R.ext=Math.min(need,R.ext+rate*Math.max(1,n)*dt*(n?1:0));
   if(w>11){R.over=(R.over||0)+dt;if(R.over>.5&&R.broken<n*.35){R.broken+=.5;R.over=0;this.say(R,ML('Zu schnell! Eine Wabe ist gebrochen.','Too fast! A comb broke.'))}}else R.over=0;
   if(n===0&&!R.fin)this.finish(R,ML('Keine Waben geerntet','No combs harvested'));else if(R.ext>=need-1e-6&&!R.fin&&n>0)this.finish(R,R.stings||R.broken?ML('Ernte geschafft','Harvest done'):ML('Volle Ernte!','Full harvest!'))}
  // Teilchen
  for(const p of R.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*6}R.parts=R.parts.filter(p=>p.t<p.life);
  this.draw(R,c,L,dt)},
 finish(R,title){if(R.fin)return;R.fin=1;const n=R.coll,cap=R.capTotal,left=Math.max(0,n-R.broken-R.ext);
  const val=R.ext+.4*left,f=clamp(val/cap*(1-.1*R.stings),0,1);if(f<.95&&title===ML('Volle Ernte!','Full harvest!'))title=ML('Ernte geschafft','Harvest done');
  const det=ML(`${n} von ${cap} reifen Waben${R.stings?` · ${R.stings} ${R.stings===1?'Stich':'Stiche'}`:' · kein Stich'}`,`${n} of ${cap} ripe combs${R.stings?` · ${R.stings} ${R.stings===1?'sting':'stings'}`:' · no stings'}`);if(R.onEnd)R.onEnd(title,f,det);else mgEnd(title,f,det)},
 hud(R){const s=Math.max(0,90-Math.floor(R.time)),tm=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;return ML(`Waben ${R.coll}/${R.capTotal} · Stiche ${R.stings} · ${tm}`,`Combs ${R.coll}/${R.capTotal} · Stings ${R.stings} · ${tm}`)},
 inBox(L,x,y,pad=0){const[a,b,w,h]=L.box;return x>a-pad&&x<a+w+pad&&y>b-h*.5-pad&&y<b+h+pad},
 down(R,x,y){if(R.fin)return false;const L=this.lay(R,R.cw,R.ch);
  if(Math.hypot(x-L.sm[0],y-L.sm[1])<L.S*.13&&R.ph!=='spin'){R.smoking=true;return true}
  if(R.ph==='smoke'&&this.inBox(L,x,y,L.S*.05)){R.smoking=true;return true}
  if(R.ph==='open'){for(const q of this.hiveFrames(R,L)){if(q.f.out)continue;if(x>q.x-6&&x<q.x+q.w+6&&y>q.y-q.f.off-L.S*.1&&y<q.y+L.bh*.4){R.drag={i:q.i,y0:y+q.f.off,ly:y,lt:performance.now()};return true}}}
  if(R.ph==='brush'&&R.big){R.br={x,y,t:performance.now()};return true}
  if(R.ph==='spin'){const[cx,cy]=L.sp;R.spinDrag={a:Math.atan2(y-cy,x-cx),t:performance.now()};return true}
  return false},
 move(R,x,y){const L=this.lay(R,R.cw,R.ch),now=performance.now();
  if(R.drag&&R.ph==='open'){const h=R.hives[R.hi],f=h.fr[R.drag.i],FH=L.bh*.95,off=clamp(R.drag.y0-y,0,FH*1.05),dtm=Math.max(8,now-R.drag.lt)/1000,v=(off-f.off)/dtm;R.drag.lt=now;f.off=off;
   if(v>L.S*2.2){R.anger+=.03;this.say(R,ML('Langsamer ziehen, sonst werden die Bienen wild!','Pull more slowly, or the bees go wild!'));for(let i=0;i<2;i++)R.parts.push({x:x,y:y,vx:(rnd()-.5)*120,vy:-60-rnd()*60,r:2.5,t:0,life:.6,col:'bee'})}
   if(off>=FH*.9){if(f.k!=='cap'){R.anger+=.22;R.drag=null;this.say(R,f.k==='brood'?ML('Das ist eine Brutwabe! Zurück damit.','That is a brood comb! Put it back.'):ML('Der Honig ist noch nicht verdeckelt und zu nass. Zurück damit.','The honey is not capped yet and too wet. Put it back.'))}
    else{f.out=true;R.drag=null;R.ph='brush';const B=[];for(let i=0;i<14;i++)B.push({u:.1+rnd()*.8,v:.12+rnd()*.76,p:rnd()*TAU,gone:0});R.big={k:f.k,bees:B};this.say(R,ML('Feg die Bienen sanft herunter.','Brush the bees off gently.'))}}}
  if(R.br&&R.ph==='brush'&&R.big){const[bx,by,bw,bh]=L.big,dtm=Math.max(8,now-R.br.t)/1000,d=Math.hypot(x-R.br.x,y-R.br.y),v=d/dtm,rad=L.S*.075,vr=v/L.S;
   // Jeder Wisch stört ein wenig, schnelle Wische deutlich, und ohne genug Rauch doppelt
   if(d>2){const k=(R.calm<.6?2:1)*(vr>1.6?Math.min(.025,(vr-1.6)*.01):0)+d/L.S*.008;R.anger+=k;if(vr>2.6)this.say(R,ML('Sanfter fegen, die Bienen werden wütend!','Brush more gently, the bees are getting angry!'))}
   for(const b of R.big.bees){if(b.gone)continue;const px=bx-bw/2+b.u*bw,py=by-bh/2+b.v*bh;const t=clamp(((px-R.br.x)*(x-R.br.x)+(py-R.br.y)*(y-R.br.y))/Math.max(1,d*d),0,1),qx=R.br.x+(x-R.br.x)*t,qy=R.br.y+(y-R.br.y)*t;
    if(Math.hypot(px-qx,py-qy)<rad&&d>2){b.gone=1;R.anger+=.008*(vr>1.6?2:1);R.parts.push({x:px,y:py,vx:(x-R.br.x)/dtm*.15+(rnd()-.5)*40,vy:-40-rnd()*60,r:2.5,t:0,life:.9,col:'bee'})}}
   R.br={x,y,t:now};if(R.big.bees.every(b=>b.gone)&&!R.fly){R.fly={t:0};R.big=null;R.br=null}}
  if(R.spinDrag&&R.ph==='spin'){const[cx,cy]=L.sp,a=Math.atan2(y-cy,x-cx);let da=a-R.spinDrag.a;if(da>Math.PI)da-=TAU;if(da<-Math.PI)da+=TAU;const dtm=Math.max(8,now-R.spinDrag.t)/1000;const om=da/dtm;R.om=R.om*.7+om*.3;R.spinDrag={a,t:now}}},
 up(R,x,y){const L=this.lay(R,R.cw,R.ch);if(R.smoking){R.smoking=false;if(R.ph==='smoke'){if(R.calm>=.75){R.ph='lift';this.say(R,ML('Deckel ab. Zieh die hellen, verdeckelten Waben heraus.','Lid off. Pull out the pale, capped combs.'))}else this.say(R,ML('Noch etwas mehr Rauch, bis der Zeiger im Grünen ist.','A bit more smoke, until the pointer is in the green.'))}}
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
   for(const b of R.big.bees){if(b.gone)continue;b.u=clamp(b.u+Math.sin(t*2+b.p)*.0015,.05,.95);b.v=clamp(b.v+Math.cos(t*1.7+b.p)*.0015,.06,.94);this.bee(c,bx-bw2/2+b.u*bw2,by-bh2/2+b.v*bh2,L.S*.016,t*30+b.p)}
   }
  }
  // Teilchen: Rauch und Bienen
  for(const p of R.parts){if(p.col==='bee'){this.bee(c,p.x,p.y,S*.012,t*30+p.x)}else{c.globalAlpha=Math.max(0,1-p.t/p.life);el(c,p.x,p.y,p.r,p.r*.85,p.col,false);c.globalAlpha=1}}
  // Anzeige oben: Bienenlaune und Rauch
  {const[x,y,w,h]=L.mB;c.fillStyle='#fff8ea';c.font=`600 ${Math.round(S*.04)}px Fredoka,sans-serif`;c.textAlign='left';c.fillText(ML('Bienen','Bees'),x,y-4);rr(c,x,y,w,h,h/2,'#fff8ea');const a=clamp(R.anger,0,1);rr(c,x,y,Math.max(h,w*a),h,h/2,a<.4?'#7ab85a':a<.75?'#f2b33d':'#d9473e',0);rr(c,x,y,w,h,h/2,null);
   if(R.ph!=='spin'){const x2=L.mR[0];c.fillStyle='#fff8ea';c.fillText(ML('Rauch','Smoke'),x2,y-4);rr(c,x2,y,w,h,h/2,'#fff8ea');c.fillStyle='rgba(122,184,90,.55)';c.fillRect(x2+w*(.75/1.6),y+2,w*(.55/1.6),h-4);rr(c,x2,y,Math.max(h,w*R.calm/1.6),h,h/2,'rgba(164,173,187,.9)',0);rr(c,x2,y,w,h,h/2,null)}}
  if(R.flash>0){c.fillStyle=`rgba(217,71,62,${R.flash*.5})`;c.fillRect(0,0,W,H)}
  if(R.mt>0&&R.msg){c.globalAlpha=Math.min(1,R.mt*2);const fs=Math.round(S*.042);c.font=`500 ${fs}px Fredoka,sans-serif`;const tw=Math.min(W*.94,c.measureText(R.msg).width+28);rr(c,W/2-tw/2,L.hy0,tw,fs*1.8,12,'#fff8ea');c.fillStyle=OUT;c.textAlign='center';c.fillText(R.msg,W/2,L.hy0+fs*1.22,W*.9);c.globalAlpha=1}},
 bee(c,x,y,s,ph){el(c,x-s*.3,y-s*.9,s*.7,s*.45,'rgba(255,255,255,.85)',false);el(c,x+s*.4,y-s*.9,s*.7,s*.45,'rgba(255,255,255,.85)',false);el(c,x,y,s*1.3,s*.85,'#f2b33d',true,1);ln(c,[x-s*.2,y-s*.8],[x-s*.2,y+s*.8],OUT,s*.35);ln(c,[x+s*.5,y-s*.7],[x+s*.5,y+s*.7],OUT,s*.35)},
 comb(c,x,y,w,h,k){rr(c,x,y,w,h,3,KCOL[k],0);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const r=Math.max(3,w/9);c.strokeStyle=k==='cap'?'rgba(180,140,60,.45)':k==='wet'?'rgba(140,80,10,.5)':'rgba(60,30,10,.45)';c.lineWidth=1;
  for(let j=0;j*r*1.5<h+r;j++)for(let i=0;i*r*1.73<w+r;i++){const cx=x+i*r*1.73+(j%2)*r*.87,cy=y+j*r*1.5;c.beginPath();for(let q=0;q<6;q++){const a=q*Math.PI/3+Math.PI/6;c.lineTo(cx+Math.cos(a)*r*.95,cy+Math.sin(a)*r*.95)}c.closePath();c.stroke();if(k==='wet'&&(i+j)%3===0)el(c,cx-r*.2,cy-r*.25,r*.25,r*.15,'rgba(255,240,190,.7)',false);if(k==='brood'&&(i*7+j)%4===0)el(c,cx,cy,r*.45,r*.45,'#e8d3a8',false)}c.restore()},
 drawHive(R,c,L){const{W,H,hx,hy,bw,bh}=L,[x,y,w,h]=L.box,t=R.time;
  // Ständer und Schatten
  const S=L.S;el(c,hx,y+h+S*.05,w*.6,S*.03,'rgba(40,60,30,.3)',false);ln(c,[x+w*.12,y+h],[x+w*.1,y+h+S*.06],'#6a4126',6);ln(c,[x+w*.88,y+h],[x+w*.9,y+h+S*.06],'#6a4126',6);
  // Waben hinter der Vorderwand
  if(R.lid>0){for(const q of this.hiveFrames(R,L)){if(q.f.out)continue;const top=q.y-q.f.off;c.save();c.beginPath();c.rect(q.x-8,0,q.w+16,y+h*.08);c.clip();rr(c,q.x,top,q.w,q.FH,2,'#c99a6a',1.6);this.comb(c,q.x+3,top+5,q.w-6,q.FH-8,q.f.k);rr(c,q.x-6,top-4,q.w+12,7,2,'#a8784e',1.6);c.restore();
    if(R.drag&&R.drag.i===q.i)el(c,q.x+q.w/2,top-10,q.w*.6,4,'rgba(255,255,255,.35)',false)}}
  rr(c,x,y,w,h,6,'#e8c070');for(let k=1;k<4;k++)ln(c,[x+4,y+h*k/4],[x+w-4,y+h*k/4],'rgba(120,80,30,.25)',1.5);rr(c,x+w*.38,y+h*.78,w*.24,h*.08,3,'#3a2a22',1.6);rr(c,x+w*.33,y+h*.86,w*.34,h*.06,2,'#a8784e',1.4);
  // Deckel
  const e=R.lid*R.lid*(3-2*R.lid),lx=hx+(x+w+h*.16-hx)*e,ly=(y-h*.12)+(y+h*.38-(y-h*.12))*e-Math.sin(e*Math.PI)*h*.5;c.save();c.translate(lx,ly);c.rotate(e*Math.PI/2);rr(c,-w*.56,-h*.12,w*1.12,h*.24,5,'#a8443a');ln(c,[-w*.5,-h*.02],[w*.5,-h*.02],'rgba(255,255,255,.2)',2);c.restore();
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
  const w=Math.abs(R.om),flow=R.ext<need&&w>=2.5&&w<=11;rr(c,cx-r*.12,cy+r*.95,r*.24,r*.14,3,'#a4adbb');if(flow)ln(c,[cx,cy+r*1.1],[cx,cy+r*1.32],'#e3a12c',4+(w>=5&&w<=9?3:0));rr(c,cx-r*.2,cy+r*1.28,r*.4,r*.22,4,'#a4adbb',1.6);
  const[jc,jy,jmw,jmax]=L.jar,J=Math.max(1,n),jw=Math.min(jmax,jmw/J/1.15),jx0=jc-((J-1)*jw*1.15)/2;for(let i=0;i<J;i++){const x=jx0+i*jw*1.15,y=jy,fill=clamp(R.ext-i,0,1),bad=i>=need-1e-6;
   rr(c,x-jw/2,y-jw*1.2,jw,jw*1.2,5,bad?'rgba(160,160,170,.4)':'rgba(255,255,255,.55)');if(fill>0){c.fillStyle='#e3a12c';c.fillRect(x-jw/2+3,y-3-jw*1.1*fill,jw-6,jw*1.1*fill)}rr(c,x-jw*.55,y-jw*1.32,jw*1.1,jw*.16,3,'#a8443a',1.6)}
  c.fillStyle=OUT;c.font=`500 ${Math.round(L.S*.04)}px Fredoka,sans-serif`;c.textAlign='center';c.fillText(ML('Honig in Gläsern','Honey in jars'),jc,L.jl);
  // Drehzahl
  const[gx,gy,gr]=L.ga;c.beginPath();c.arc(gx,gy,gr,Math.PI,0);c.lineWidth=gr*.22;c.strokeStyle='#fff8ea';c.stroke();
  const A=v=>Math.PI+clamp(v/14,0,1)*Math.PI;for(const[a,b,col]of[[2.5,5,'#f2b33d'],[5,9,'#7ab85a'],[9,11,'#f2b33d'],[11,14,'#d9473e']]){c.beginPath();c.arc(gx,gy,gr,A(a),A(b));c.strokeStyle=col;c.stroke()}
  c.beginPath();c.arc(gx,gy,gr+gr*.11,Math.PI,0);c.lineWidth=2;c.strokeStyle=OUT;c.stroke();const pa=A(w);ln(c,[gx,gy],[gx+Math.cos(pa)*gr*.95,gy+Math.sin(pa)*gr*.95],OUT,4);el(c,gx,gy,6,6,'#a8443a');
  c.fillStyle=OUT;c.fillText(ML('Drehzahl','Speed'),gx,gy+L.S*.06)}
 };
 MINIG.imker={n:['Honig ernten','Harvesting honey'],g:IMKERG,steps:[STEPS,STEPS_EN],how:['Räuchern, nur die hellen, verdeckelten Waben langsam ziehen, die Bienen sanft abfegen und den Honig im grünen Bereich ausschleudern. Höchstens 90 Sekunden.','Smoke the hive, pull only the pale capped combs slowly, brush the bees off gently and spin the honey out in the green. At most 90 seconds.']};
}
