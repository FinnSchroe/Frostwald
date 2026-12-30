// ===== Herde treiben (Schäferei): den Hütehund lenken und alle Schafe durchs Gatter bringen, bevor das Wetter umschlägt =====
(()=>{
 // Stellschrauben. Längen in Feldern (1 Feld ist etwa eine Schaflänge), Zeiten in Sekunden, Tempo in Feldern je Sekunde
 const TUNE={N:14,T:40,LATE:15,WET:.5, // Schafe, trockene Zeit, Nachfrist im Unwetter, Wert eines nassen Schafs
  SEE:2.95,NEAR:1.38,LIE:1.7,          // ab hier weichen sie aus, ab hier erschrecken sie, Ausweichen beim liegenden Hund
  DOG:4.8,WALK:1.15,RUN:3.8,PANIC:2.1,HERD:.4,PULL:.8,GATE:2.3,STRAY:.75,GRAZE:.42,ALIGN:.8,
  FEAR:.025,FMAX:.3}; // Abzug je erschrecktem Schaf (das erste ist frei) und höchstens
 const L=13,B=8.5,GB=B/2,GW=1.2; // Wiese: a = 0 (unten/links) bis L (Zaun), b = quer; Gatter in der Mitte
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fr=(a,b)=>a+Math.random()*(b-a),TAU=6.2832;
 const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};

 // ---- Regeln (ohne Zeichnen, damit der Testspieler dieselben benutzt) ----
 function level(){const O=[],S=[],free=(a,b,r)=>O.every(o=>Math.hypot(o.a-a,o.b-b)>o.r+r);
  // Teich, Felsen, Busch: nie direkt vor dem Gatter und nie so nah am Rand, dass Schafe dahinter festsitzen
  O.push({t:'pond',a:fr(5,7.6),b:fr(2.7,B-2.7),r:fr(.95,1.2)});
  for(const t of['rock','bush','rock'])for(let k=0;k<40;k++){const r=t==='bush'?.55:fr(.4,.55),a=fr(3,L-3.4),b=fr(1.9,B-1.9);if(free(a,b,r+1.5)){O.push({t,a,b,r,s:Math.random()});break}}
  // Drei kleine Gruppen, dazu das schwarze Schaf abseits
  const C=[[fr(2.4,3.6),fr(1.7,2.6)],[fr(2.4,3.6),fr(B-2.6,B-1.7)],[fr(5,8),Math.random()<.5?fr(1.3,2):fr(B-2,B-1.3)]];
  for(let i=0;i<TUNE.N;i++){const bl=i===TUNE.N-1,g=C[i%3];let a,b,k=0;do{a=bl?fr(4,8.5):g[0]+fr(-.5,.5)-k*.02;b=bl?fr(1.4,B-1.4):g[1]+fr(-.9,.9);a=clamp(a,1.7,L-2.5);b=clamp(b,1.1,B-1.1)}while(++k<60&&(!free(a,b,.55)||S.some(s=>Math.hypot(s.a-a,s.b-b)<.8)));
   S.push({a,b,va:0,vb:0,lamb:i===3||i===7,black:bl,p:0,pa:0,pb:0,f:0,in:0,ph:fr(0,9),wa:0,wb:0,wt:fr(0,3),face:Math.random()<.5?1:-1,vw:0,mv:0})}
  return{O,S}}
 function init(R){const q=level();Object.assign(R,{O:q.O,S:q.S,tm:0,dog:{a:1,b:GB,va:0,vb:0,lie:1,face:1,vw:0,mv:0},tgt:null,ptr:0,dry:0,wet:0,lead:0,scare:0,ev:[],going:false,over:0,close:0,flash:0,nf:2,drops:0})}
 const left=R=>R.S.filter(s=>!s.in).length;
 const pay=R=>(.1+.9*(R.dry+TUNE.WET*R.wet)/TUNE.N)*(1-Math.min(TUNE.FMAX,Math.max(0,R.scare-1)*TUNE.FEAR));
 function out(o,x,pad){const d=Math.hypot(x.a-o.a,x.b-o.b)||.01,m=o.r+pad;if(d<m){x.a=o.a+(x.a-o.a)/d*m;x.b=o.b+(x.b-o.b)/d*m}}
 function step(R,dt){const D=R.dog,S=R.S;if(R.going&&!R.over)R.tm+=dt;
  // Hund: läuft zum Ziel, legt sich hin, sobald du loslässt
  {let va=0,vb=0;if(R.tgt){const da=R.tgt[0]-D.a,db=R.tgt[1]-D.b,d=Math.hypot(da,db),v=Math.min(TUNE.DOG,d*7);if(d>.05){va=da/d*v;vb=db/d*v;
    // Teich, Fels und Busch umrundet er von selbst
    for(const o of R.O){const x=D.a-o.a,y=D.b-o.b,e=Math.hypot(x,y)||.01,m=o.r+.55,q=va*x+vb*y;if(e<m&&q<0&&Math.hypot(R.tgt[0]-o.a,R.tgt[1]-o.b)>o.r+.3){const s=(va*-y+vb*x)>=0?1:-1;va=-y/e*s*v;vb=x/e*s*v}}}}
   const k=Math.min(1,dt*12);D.va+=(va-D.va)*k;D.vb+=(vb-D.vb)*k;D.a+=D.va*dt;D.b+=D.vb*dt;for(const o of R.O)out(o,D,o.t==='pond'?.1:.25);D.a=clamp(D.a,.25,L-.45);D.b=clamp(D.b,.25,B-.25);D.lie=clamp(D.lie+(R.tgt?-dt*6:dt*2.5),0,1);D.mv=Math.hypot(D.va,D.vb)}
  const lie=D.lie>.9,see=lie?TUNE.LIE:TUNE.SEE,near=lie?.6:TUNE.NEAR;if(R.lead>0)R.lead-=dt;
  for(const s of S){s.ph+=dt;
   if(s.in){const da=s.ga-s.a,db=s.gb-s.b,d=Math.hypot(da,db),v=Math.min(1.9,d*3);s.va=d>.06?da/d*v:0;s.vb=d>.06?db/d*v:0;s.a+=s.va*dt;s.b+=s.vb*dt;s.mv=Math.hypot(s.va,s.vb);s.p=0;continue}
   const da=s.a-D.a,db=s.b-D.b,d=Math.hypot(da,db)||.01,f=clamp((see-d)/(see-near),0,1);s.f=f;
   if(d<near&&s.p<=0){fright(R,s,1);R.scare++;R.ev.push('scare')}
   let va=0,vb=0,cap=TUNE.WALK*(s.lamb?.95:1);
   if(s.p>0){s.p-=dt;va=s.pa*TUNE.RUN;vb=s.pb*TUNE.RUN;cap=TUNE.RUN}
   else{let ca=0,cb=0,n=0,ma=0,mb=0,m=0;for(const o of S)if(o!==s&&!o.in){const x=o.a-s.a,y=o.b-s.b,e=Math.hypot(x,y)||.01;if(e<4.2){ca+=x;cb+=y;n++}if(e<2){ma+=o.va;mb+=o.vb;m++}if(e<.95){const w=(.95-e)*5;va-=x/e*w;vb-=y/e*w}}
    if(f>0){const w=.7+2.4*f;va+=da/d*w;vb+=db/d*w}
    if(n){const x=ca/n,y=cb/n,e=Math.hypot(x,y),w=(f>0?TUNE.HERD:e>1.5?.3:0)*(s.black?.35:1);if(e>.4){va+=x/e*w;vb+=y/e*w}}
    if(m){const w=TUNE.ALIGN*(s.black?.4:1);va+=ma/m*w;vb+=mb/m*w} // was die Nachbarn tun, macht das Schaf mit
    // Vor dem offenen Gatter wollen sie hinein, und wer vorangeht, zieht die anderen mit
    const ga=L+.5-s.a,gb=GB-s.b,g=Math.hypot(ga,gb),pull=(f>0&&g<TUNE.GATE?TUNE.PULL:0)+(R.lead>0&&g<2.6?1:0);if(pull){va+=ga/g*pull;vb+=gb/g*pull}
    if(f<=0&&!pull){s.wt-=dt;if(s.wt<=0){s.wt=fr(1.5,4);const w=fr(0,TAU),v=Math.random()<.45?0:(s.black?TUNE.STRAY:TUNE.GRAZE);s.wa=Math.cos(w)*v-.08;s.wb=Math.sin(w)*v}va+=s.wa;vb+=s.wb}}
   for(const o of R.O){const x=s.a-o.a,y=s.b-o.b,e=Math.hypot(x,y)||.01,m=o.r+.85;if(e<m){const w=(m-e)*3.2,sg=(va*-y+vb*x)>=0?1:-1;va+=x/e*w-y/e*sg*w*.7;vb+=y/e*w+x/e*sg*w*.7}}
   if(s.a<1.9)va+=(1.9-s.a)*4;if(s.b<1.2)vb+=(1.2-s.b)*4;if(s.b>B-1.2)vb-=(s.b-B+1.2)*4;
   const v=Math.hypot(va,vb);if(v>cap){va*=cap/v;vb*=cap/v}const k=Math.min(1,dt*(s.p>0?9:5));s.va+=(va-s.va)*k;s.vb+=(vb-s.vb)*k;s.a+=s.va*dt;s.b+=s.vb*dt;s.mv=Math.hypot(s.va,s.vb);
   for(const o of R.O)out(o,s,.4);s.a=Math.max(1.35,s.a);s.b=clamp(s.b,.75,B-.75);
   if(s.a>L-.45){if(Math.abs(s.b-GB)<GW-.1)s.b=clamp(s.b,GB-GW+.35,GB+GW-.35);else s.a=L-.45}
   if(s.a>L+.1&&!R.over){s.in=1;s.p=0;const n=R.dry+R.wet,W=R.tm>TUNE.T;W?R.wet++:R.dry++;s.wetIn=W;const c=n%7,row=n/7|0,pd=R.depth||3;s.ga=L+.75+(row+.5+(c%2)*.25)*(pd-1.1)/2;s.gb=GB+(c-3)*1.1+(row?.25:-.25);R.lead=1.6;R.ev.push(W?'wet':'in')}}
  if(!R.over&&(left(R)===0||R.tm>=TUNE.T+TUNE.LATE))R.over=.001;if(R.over)R.over+=dt}
 function fright(R,s,own){const D=R.dog,w=Math.atan2(s.b-D.b,s.a-D.a)+(Math.random()<.5?-1:1)*fr(.5,1.9);s.p=TUNE.PANIC*fr(.8,1.15);s.pa=Math.cos(w);s.pb=Math.sin(w);
  if(own)for(const o of R.S)if(o!==s&&!o.in&&o.p<=0&&Math.hypot(o.a-s.a,o.b-s.b)<1.35&&Math.random()<.65)fright(R,o,0)}

 // ---- Blick: hochkant liegt das Gatter oben, quer rechts ----
 let V=null;
 function view(W,H){const q=W>H,sky=q?Math.min(50,H*.15):Math.min(92,H*.115);let u,ox,oy;
  if(q){u=Math.min((H-sky-6)/B,W/(L+3.6));ox=Math.max(6,(W-u*(L+4.6))*.45);oy=sky+(H-sky-B*u)*.6}
  else{u=Math.min((W-4)/B,(H-sky)/(L+2.7));ox=(W-B*u)/2;oy=H-4}
  V={W,H,q,sky,u,ox,oy};V.depth=q?(W-ox)/u-L:(oy-L*u-sky)/u;return V}
 const P=(a,b)=>V.q?[V.ox+a*V.u,V.oy+b*V.u]:[V.ox+b*V.u,V.oy-a*V.u];
 const inv=(x,y)=>V.q?[(x-V.ox)/V.u,(y-V.oy)/V.u]:[(V.oy-y)/V.u,(x-V.ox)/V.u];
 const vel=o=>V.q?[o.va,o.vb]:[o.vb,-o.va];
 // Blickrichtung mit Trägheit, damit nichts flackert: vw 0 = seitlich, 1 = von hinten, 2 = von vorn
 function look(o){const[x,y]=vel(o),v=Math.hypot(x,y);if(v<.35){if(o.vw===1&&v<.1)o.vw=0;return}if(Math.abs(x)>.25)o.face=x>0?1:-1;const k=o.vw?1.15:1.7;o.vw=Math.abs(y)>Math.abs(x)*k?(y<0?1:2):0}

 // ---- Figuren ----
 const shade=(c,rx,ry)=>{c.fillStyle='rgba(40,50,90,.2)';c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.fill()};
 function wool(c,cx,cy,rx,ry,col,lo,n=9){const pt=i=>{const w=i/n*TAU;return[cx+Math.cos(w)*rx*.74,cy+Math.sin(w)*ry*.7]},r=Math.min(rx,ry)*.48;c.fillStyle=OUT;for(let i=0;i<n;i++){const p=pt(i);c.beginPath();c.arc(p[0],p[1],r+1.1,0,TAU);c.fill()}
  c.fillStyle=lo;for(let i=0;i<n;i++){const p=pt(i);c.beginPath();c.arc(p[0],p[1],r,0,TAU);c.fill()}c.fillStyle=col;c.beginPath();c.ellipse(cx,cy-ry*.12,rx*.82,ry*.78,0,0,TAU);c.fill();for(let i=n/2|0;i<n;i++){const p=pt(i);c.beginPath();c.arc(p[0],p[1],r*.94,0,TAU);c.fill()}
  c.strokeStyle='rgba(70,60,100,.28)';c.lineWidth=.9;c.lineCap='round';for(const[x,y]of[[-.35,-.1],[.2,-.3],[.05,.25]]){c.beginPath();c.arc(cx+x*rx,cy+y*ry,ry*.2,.3,2.7);c.stroke()}}
 function sheep(c,s,t){const p=P(s.a,s.b),k=V.u*(s.lamb?.037:.053),mv=s.mv>.3,run=Math.sin(s.ph*(s.p>0?22:12)),hop=mv?Math.abs(run)*(s.p>0?3:1.2):0;c.save();c.translate(p[0],p[1]);c.scale(k*(s.vw?1:s.face),k);shade(c,9.5,3);c.translate(0,-hop);
  const col=s.black?'#6b6478':'#fdfbf4',lo=s.black?'#4f485c':'#dcdfe8',fc=s.black?'#2f2938':'#4a4152',leg=(x,d)=>{c.strokeStyle=OUT;c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.moveTo(x,-6);c.lineTo(x+(mv?run*d*2:0),hop-.3);c.stroke()};
  const gz=!mv&&!s.vw?clamp(Math.sin(s.ph*.55+s.wt*.02)*3,0,1):0,ear=(x,y,d)=>{c.save();c.translate(x,y);c.rotate(d);el(c,0,0,2.4,1.1,fc);c.restore()};LW=1.1;
  if(s.vw===0){leg(-5.5,1);leg(-3,-1);leg(3.2,1);leg(5.6,-1);wool(c,-.3,-10.5,9.2,6.8,col,lo);const hx=9+gz*1.2,hy=-13+gz*8.5;c.save();c.translate(hx,hy);c.rotate(.35+gz*.5);el(c,0,0,3.7,2.9,fc);c.restore();ear(hx-2.6,hy-1.4,.5);el(c,hx+.8,hy-.9,1,1,'#fff',false);el(c,hx+1.1,hy-.8,.55,.6,OUT,false);wool(c,hx-2.3,hy-2.9,2.6,1.9,col,lo,5)}
  else if(s.vw===1){leg(-4,1);leg(4,-1);ear(-4.6,-15.5,.3);ear(4.6,-15.5,-.3);wool(c,0,-15.5,3.4,2.7,col,lo,6);wool(c,0,-9.8,7.4,6.9,col,lo);const tx=Math.sin(s.ph*9)*(mv?.9:0);el(c,tx,-6.6,1.9,2.4,'rgba(70,60,100,.35)',false);el(c,tx,-7.1,1.6,2.1,col,false)}
  else{leg(-4,1);leg(4,-1);wool(c,0,-10.4,7.4,6.9,col,lo);ear(-4.4,-12,-.35);ear(4.4,-12,.35);el(c,0,-9.8,3.2,4,fc);el(c,-1.3,-11,.95,1,'#fff',false);el(c,1.3,-11,.95,1,'#fff',false);el(c,-1.2,-10.8,.5,.6,OUT,false);el(c,1.2,-10.8,.5,.6,OUT,false);wool(c,0,-14.3,3,2,col,lo,5)}
  c.restore();if(s.p>0)text(c,'!',p[0],p[1]-V.u*1.12,V.u*.5,'#ffcf4a')}
 function dog(c,D,t){const p=P(D.a,D.b),k=V.u*.052,mv=D.mv>.5,r=mv?Math.sin(t*20):0,w=Math.sin(t*(mv?16:7))*2,C='#3b2f3a',Wt='#fbf6ec',T='#c98a4e';c.save();c.translate(p[0],p[1]);c.scale(k*(D.vw?1:D.face),k);shade(c,9,2.8);LW=1.1;c.lineCap='round';c.lineJoin='round';
  const st=(pts,wd,cl)=>{for(const[a,b]of[[OUT,wd+2],[cl,wd]]){c.strokeStyle=a;c.lineWidth=b;c.beginPath();c.moveTo(...pts[0]);pts.length>2?c.quadraticCurveTo(...pts[1],...pts[2]):c.lineTo(...pts[1]);c.stroke()}};
  if(D.lie>.5&&!mv){st([[-7,-2.6],[-12,-2],[-13,-4-w*.4]],2,C);el(c,-.5,-3.6,8.2,3.7,C);st([[4,-1],[10,-.6]],1.9,Wt);el(c,4.6,-4,3,3.2,Wt);el(c,7,-8,3.5,3.1,C);el(c,10,-7,2.1,1.5,Wt);el(c,11.9,-7.4,.8,.7,OUT,false);pf(c,[[4.6,-9.6],[4.2,-13.2],[7.2,-11]],T);el(c,8,-8.7,.7,.8,'#fff',false);el(c,8.2,-8.6,.45,.5,OUT,false);c.restore();return}
  c.translate(0,mv?-Math.abs(r)*1.4:0);
  if(D.vw===0){st([[-5.5,-6],[-6+r*3.5,0]],1.7,C);st([[-3.6,-6],[-3.4-r*3.5,0]],1.7,Wt);st([[-7,-9],[-12,-10],[-13.5,-13-w]],2.2,C);el(c,-13.4,-13-w,1.1,1.2,Wt,false);st([[4,-6],[4-r*3.5,0]],1.7,C);st([[5.6,-6],[6+r*3.5,0]],1.7,Wt);el(c,-.4,-8.4,7.8,3.8,C);el(c,5.6,-9,2.8,3.4,Wt);el(c,8.6,-13.4,3.5,3,C);el(c,11.6,-12.4,2.2,1.5,Wt);el(c,13.5,-12.9,.8,.7,OUT,false);pf(c,[[6.2,-15],[5.6,-18.8],[8.8,-16.3]],T);el(c,9.6,-14,.7,.8,'#fff',false);el(c,9.8,-13.9,.45,.5,OUT,false)}
  else{const bk=D.vw===1;st([[-2.8,-5],[-3,-r*1.8]],1.8,Wt);st([[2.8,-5],[3,r*1.8]],1.8,Wt);el(c,0,-8,4.6,5,C);if(!bk)el(c,0,-7,2.7,3.6,Wt);el(c,0,-14,3.9,3.4,C);pf(c,[[-3.6,-15.4],[-4.4,-19],[-1,-17]],T);pf(c,[[3.6,-15.4],[4.4,-19],[1,-17]],T);
   if(bk)st([[0,-8],[w,-10],[w*1.4,-13.5]],2.2,C);else{el(c,0,-12.4,1.9,2,Wt);el(c,0,-13,.9,.7,OUT,false);for(const x of[-1.8,1.8]){el(c,x,-14.8,.8,.8,'#fff',false);el(c,x,-14.7,.45,.5,OUT,false)}}}
  c.restore()}
 function text(c,s,x,y,px,col,al='center'){c.font=`600 ${px}px Fredoka,sans-serif`;c.textAlign=al;c.lineJoin='round';c.strokeStyle=OUT;c.lineWidth=px*.28;c.strokeText(s,x,y);c.fillStyle=col||'#fff';c.fillText(s,x,y);c.textAlign='left'}
 // Schäfer mit Schlapphut, Lodenmantel und Hirtenstab
 function hirt(c,x,y,h,f,wave,t){const u=h/10;c.save();c.translate(x,y);c.scale(f,1);shade(c,u*2.4,u*.8);LW=1.8;c.lineJoin='round';c.lineCap='round';for(const s of[-1,1])pf(c,[[s*u*.8-u*.6,-u*2.4],[s*u*.8+u*.6,-u*2.4],[s*u*.8+u*.7,0],[s*u*.8-u*.6,0]],'#4a3a34');
  c.strokeStyle=OUT;const cr=()=>{c.beginPath();c.moveTo(u*2.7,0);c.lineTo(u*2.7,-u*8.6);c.arc(u*3.5,-u*8.6,u*.8,Math.PI,Math.PI*2.2)};cr();c.lineWidth=u*.85;c.stroke();cr();c.strokeStyle='#b8804a';c.lineWidth=u*.42;c.stroke();
  pf(c,[[-u*1.3,-u*6.6],[u*1.3,-u*6.6],[u*2.1,-u*1.8],[-u*2.1,-u*1.8]],'#5d7a56');ln(c,[0,-u*6.2],[0,-u*1.9],'rgba(30,40,30,.5)',u*.22);
  const arm=(a,b)=>{ln(c,a,b,OUT,u*1.45);ln(c,a,b,'#4e6a49',u*.95);LW=1.6;el(c,b[0],b[1],u*.55,u*.55,'#f0c39a')};arm([u*1.1,-u*5.7],[u*2.6,-u*4.6]);const w=wave?Math.sin(t*9)*.6:0;arm([-u*1.1,-u*5.7],wave?[-u*(3.1+w*.5),-u*(8.2+w*.4)]:[-u*1.9,-u*3.5]);
  LW=1.8;el(c,0,-u*7.7,u*1.45,u*1.5,'#f0c39a');c.beginPath();c.moveTo(-u*1.35,-u*7.4);c.quadraticCurveTo(-u*1,-u*5.6,u*.2,-u*5.8);c.quadraticCurveTo(u*1.3,-u*5.8,u*1.35,-u*7.4);c.quadraticCurveTo(0,-u*6.7,-u*1.35,-u*7.4);c.fillStyle='#d9d4cc';c.fill();c.strokeStyle=OUT;c.lineWidth=1.6;c.stroke();
  el(c,0,-u*8.5,u*2.5,u*.6,'#7a5a3c');c.beginPath();c.moveTo(-u*1.4,-u*8.6);c.quadraticCurveTo(-u*1.2,-u*10.4,0,-u*10.2);c.quadraticCurveTo(u*1.2,-u*10.4,u*1.4,-u*8.6);c.closePath();c.fillStyle='#8a6844';c.fill();c.stroke();el(c,-u*.5,-u*7.7,u*.2,u*.2,OUT,false);el(c,u*.5,-u*7.7,u*.2,u*.2,OUT,false);c.restore()}

 // ---- Wiese ----
 const FH=.62; // Zaunhöhe in Feldern
 function dk(a){return mix(a,'#101a30',mgNight()*.6)}
 function scene(c,R,t){const{W,H,sky:hz,u}=V,n=mgNight(),wx=weather(gNow()),sn=SNO(),K=R.st,eve=n>.25&&n<.75,g0=GRASS[SEA][0],g1=GRASS[SEA][1],bad=wx.rain>.05||wx.snow>.05;
  const g=c.createLinearGradient(0,0,0,hz);const s0=eve?'#5a5f98':mix(bad?'#9aa9bd':'#7fb0e4','#08102a',n),s1=eve?'#f0a878':mix(bad?'#d3dae3':'#e2eff9','#1b2b52',n);g.addColorStop(0,mix(s0,'#39415c',K*.75));g.addColorStop(1,mix(s1,'#8b93a8',K*.7));c.fillStyle=g;c.fillRect(0,0,W,hz+4);
  if(n>.6&&!bad){c.fillStyle='#fff';for(let i=0;i<34;i++){c.globalAlpha=(.4+.6*hsh(i,3))*(1-K);c.fillRect(hsh(i,1)*W,hsh(i,2)*hz*.7,1.7,1.7)}c.globalAlpha=1}
  if(wx.aur*n>.05){c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.strokeStyle=`rgba(80,255,170,${.26*wx.aur*n*(1-K)})`;c.lineWidth=hz*.2;c.beginPath();for(let i=0;i<=30;i++)c.lineTo(W*i/30,hz*(.2+k*.15)+Math.sin(i*.5+t*.4+k)*hz*.08);c.stroke()}c.globalCompositeOperation='source-over'}
  // Wolkenfront zieht von links über den Himmel
  if(K>.01){const x0=-W*.35+K*W*1.45;for(let r=0;r<2;r++)for(let i=0;i<14;i++){const x=x0-(i+r*.5)*W*.1+Math.sin(t*.5+i)*3,rad=hz*(.34+hsh(i,91+r)*.22);c.fillStyle=dk(r?'#5c6480':'#474e69');c.beginPath();c.arc(x,hz*(r?.3:.12)+hsh(i,95)*hz*.16,rad,0,TAU);c.fill()}}
  c.fillStyle=dk(sn?'#b9c9dc':'#8fb0a8');c.beginPath();c.moveTo(0,hz+4);for(let i=0;i<=24;i++)c.lineTo(W*i/24,hz-hz*(.34+Math.sin(i*.7+1)*.1+Math.sin(i*1.9)*.05));c.lineTo(W,hz+4);c.fill();
  const N=Math.ceil(W/(hz*.24));for(let i=0;i<N;i++){const h=hz*(.36+hsh(i,42)*.22);mgFir(c,(i+.5)/N*W+(hsh(i,41)-.5)*8,hz+2,h,h*.52,dk(sn?'#6f8f98':'#5a8a72'),dk(sn?'#628490':'#4f7c66'),sn,dk('#4f6a60'))}
  const gr=c.createLinearGradient(0,hz,0,H);gr.addColorStop(0,dk(g1));gr.addColorStop(.3,dk(g0));gr.addColorStop(1,dk(mix(g1,'#5a6a50',sn?.05:.16)));c.fillStyle=gr;c.fillRect(0,hz-1,W,H-hz+1);
  // Pferch hinter dem Zaun: eingestreutes Stroh
  c.fillStyle=dk(sn?'#ecd9a8':'#d8bf82');const f=P(L,0);c.globalAlpha=.75;V.q?c.fillRect(f[0],hz-1,W-f[0],H-hz+1):c.fillRect(0,hz-1,W,f[1]-hz+1);c.globalAlpha=1;c.strokeStyle=dk('#b08d45');c.lineWidth=1.4;for(let i=0;i<70;i++){const x=V.q?f[0]+hsh(i,31)*(W-f[0]):hsh(i,31)*W,y=V.q?hz+hsh(i,32)*(H-hz):hz+hsh(i,32)*(f[1]-hz);c.beginPath();c.moveTo(x,y);c.lineTo(x+6*(hsh(i,33)-.5)*2,y-2.5);c.stroke()}
  // Trampelpfad zum Gatter
  c.fillStyle=dk(sn?'#d5dce7':mix(g1,'#a8854e',.38));c.globalAlpha=.7;{const E=[[0,-1.05],[-1.2,-.95],[-2.6,-.55],[-4.2,-.12],[-4.2,.12],[-2.6,.4],[-1.2,.85],[0,1.05]].map(([a,b])=>P(L+a,GB+b));c.beginPath();c.moveTo(...E[0]);for(let i=1;i<8;i++){const m=[(E[i-1][0]+E[i][0])/2,(E[i-1][1]+E[i][1])/2];c.quadraticCurveTo(...E[i-1],...m)}c.lineTo(...E[7]);c.closePath();c.fill()}c.globalAlpha=1;
  c.lineCap='round';const inP=(x,y)=>V.q?x>f[0]-6:y<f[1]+10;
  if(sn){for(let i=0;i<20;i++){const x=hsh(i,51)*W,y=hz+u+hsh(i,52)*(H-hz-u),r=u*(.5+hsh(i,53)*.8);if(inP(x,y-u))continue;c.fillStyle=dk('#cfdcec');c.globalAlpha=.5;c.beginPath();c.ellipse(x,y,r,r*.16,0,0,TAU);c.fill()}c.globalAlpha=1}
  else{c.strokeStyle=dk(SEA===3?'#97843f':'#69a052');c.lineWidth=1.6;for(let i=0;i<80;i++){const x=hsh(i,51)*W,y=hz+hsh(i,52)*(H-hz),l=u*(.12+hsh(i,53)*.12);if(inP(x,y))continue;c.beginPath();for(let k=-1;k<=1;k++){c.moveTo(x+k*l*.35,y);c.lineTo(x+k*l*.8,y-l)}c.stroke()}
   for(let i=0;i<34;i++){const x=hsh(i,61)*W,y=hz+hsh(i,62)*(H-hz);if(inP(x,y))continue;c.fillStyle=dk(SEA===3?(i%2?'#d9792a':'#c9a22a'):(i%3?'#fff6f0':i%2?'#f2c84a':'#d98ac0'));c.beginPath();c.arc(x,y,u*.05+.6,0,TAU);c.fill()}}
  for(const o of R.O)if(o.t==='pond'){const p=P(o.a,o.b),r=o.r*u;c.fillStyle=dk(sn?'#d3dfec':mix(g1,'#6b5a3a',.45));c.beginPath();c.ellipse(p[0],p[1],r*1.1,r*1.02,0,0,TAU);c.fill();c.fillStyle=dk(sn?'#c3e2f2':'#6fb2d6');c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.ellipse(p[0],p[1]+r*.03,r*.98,r*.9,0,0,TAU);c.fill();c.stroke();c.strokeStyle=sn?'rgba(255,255,255,.9)':'rgba(255,255,255,.65)';c.lineWidth=2;
   if(sn){c.beginPath();c.moveTo(p[0]-r*.5,p[1]-r*.2);c.lineTo(p[0]-r*.1,p[1]+r*.05);c.lineTo(p[0]+r*.1,p[1]-r*.3);c.moveTo(p[0]-r*.1,p[1]+r*.05);c.lineTo(p[0]+r*.2,p[1]+r*.5);c.stroke()}
   else{for(let i=0;i<3;i++){const x=p[0]+(i-1)*r*.45,y=p[1]+(i%2?-.3:.25)*r;c.beginPath();c.moveTo(x-r*.18+Math.sin(t+i)*2,y);c.quadraticCurveTo(x,y-3,x+r*.18+Math.sin(t+i)*2,y);c.stroke()}for(let i=0;i<4;i++){const x=p[0]-r*(.92-i*.13),y=p[1]+r*(.2+i*.17);ln(c,[x,y],[x+Math.sin(t*1.3+i)*1.5,y-u*(.45+i%2*.15)],dk('#4f7a3e'),2.4);ln(c,[x+Math.sin(t*1.3+i)*1.5,y-u*(.45+i%2*.15)],[x+Math.sin(t*1.3+i)*1.5,y-u*(.28+i%2*.15)],dk('#7a4e2c'),4)}}}}
 function thing(c,o){const p=P(o.a,o.b),r=o.r*V.u*1.15,sn=SNO();c.save();c.translate(p[0],p[1]);c.lineJoin='round';LW=2;c.save();c.translate(r*.1,r*.15);shade(c,r*1.15,r*.45);c.restore();
  if(o.t==='rock'){pf(c,[[-r,r*.2],[-r*.85,-r*.6],[-r*.25,-r*1.15],[r*.5,-r*.95],[r,-r*.25],[r*.9,r*.25],[0,r*.4]],dk('#9a9fae'));pf(c,[[-r*.85,-r*.6],[-r*.25,-r*1.15],[r*.5,-r*.95],[r*.05,-r*.5]],dk(sn?'#f4f8fd':'#bcc1cd'),false);if(!sn)el(c,-r*.5,r*.02,r*.28,r*.16,dk('#7f9f5a'),false)}
  else{const cl=['#4a7a6c','#6fae58','#4f9250','#b0782e'][SEA],m=[[-.6,-.35,.5],[.6,-.35,.5],[-.3,-.85,.52],[.35,-.9,.5],[0,-.4,.6]];for(const[x,y,q]of m)el(c,x*r,y*r,q*r+1.6,q*r+1.6,OUT,false);for(const[x,y,q]of m)el(c,x*r,y*r,q*r,q*r,dk(cl),false);for(const[x,y,q]of m)el(c,x*r-q*r*.2,y*r-q*r*.3,q*r*.55,q*r*.45,dk(sn?'#f4f8fd':mix(cl,'#ffffff',.2)),false);if(!sn)for(let i=0;i<7;i++)el(c,(hsh(i,o.s*9)-.5)*r*1.7,-r*(.1+hsh(i,o.s*5)*1),r*.1,r*.1,SEA===1?'#fff':'#d9473e',false)}
  c.restore()}
 const post=(c,p,h,w)=>{c.fillStyle=dk('#8a5a38');c.strokeStyle=OUT;c.lineWidth=1.8;rr(c,p[0]-w/2,p[1]-h,w,h+2,2);c.fill();c.stroke();if(SNO())el(c,p[0],p[1]-h,w*.62,w*.35,'#f6f9fe',false)};
 function rails(c,p,q,h){for(const k of[.38,.8]){const a=[p[0],p[1]-h*k],b=[q[0],q[1]-h*k];ln(c,a,b,OUT,V.u*.13+3);ln(c,a,b,dk('#a8713f'),V.u*.13)}}
 // Zaun in Stücken, damit Schafe davor und dahinter stehen können
 function fence(R,ob){const h=V.u*FH,w=V.u*.17,lo=V.q?(V.sky-V.oy)/V.u:-V.ox/V.u-.2,hi=V.q?(V.H-V.oy)/V.u:(V.W-V.ox)/V.u+.2,seg=(b0,b1)=>{const n=Math.max(1,Math.round(Math.abs(b1-b0)/1.05));for(let i=0;i<n;i++){const p=P(L,b0+(b1-b0)*i/n),q=P(L,b0+(b1-b0)*(i+1)/n);ob.push([Math.min(p[1],q[1])+1,c=>{rails(c,p,q,h);post(c,q,h*1.1,w);post(c,p,h*1.1,w)}])}};
  seg(GB-GW,lo);seg(GB+GW,hi);
  // Zwei Gatterflügel: offen in den Pferch geklappt, am Ende zu
  const e=R.close;for(const s of[-1,1]){const A=[L,GB+s*GW],w2=(1-e)*1.35,T=[L+Math.sin(w2)*GW,GB+s*(GW-Math.cos(w2)*GW)],p=P(...A),q=P(...T);ob.push([Math.min(p[1],q[1])+1.5,c=>{rails(c,p,q,h*.95);ln(c,[p[0],p[1]-h*.3],[q[0],q[1]-h*.76],OUT,V.u*.1+2.5);ln(c,[p[0],p[1]-h*.3],[q[0],q[1]-h*.76],dk('#c08a50'),V.u*.1);post(c,q,h*.95,w*.7);post(c,p,h*1.5,w*1.5)}])}}
 function barn(c){const u=V.u,sn=SNO(),w=u*(V.q?3.3:3.5),h=Math.min(V.sky*(V.q?.8:.62),u*1.25),x=V.q?V.W-w*.62:V.W*.5,y=V.sky+u*.18;c.save();c.translate(x,y);LW=2;c.lineJoin='round';
  pf(c,[[-w/2,0],[w/2,0],[w/2,-h*.45],[-w/2,-h*.45]],dk('#a8573f'));c.strokeStyle='rgba(50,20,10,.3)';c.lineWidth=1.2;for(let i=1;i<14;i++){c.beginPath();c.moveTo(-w/2+w*i/14,-1);c.lineTo(-w/2+w*i/14,-h*.45);c.stroke()}
  pf(c,[[-w*.56,-h*.42],[w*.56,-h*.42],[w*.44,-h],[-w*.44,-h]],dk(sn?'#f1f5fb':'#6d5548'));if(!sn){c.strokeStyle='rgba(30,15,20,.3)';for(let i=1;i<4;i++){c.beginPath();c.moveTo(-w*(.56-.03*i),-h*(.42+i*.145));c.lineTo(w*(.56-.03*i),-h*(.42+i*.145));c.stroke()}}
  pf(c,[[-w*.1,0],[w*.1,0],[w*.1,-h*.36],[-w*.1,-h*.36]],dk('#4a2e24'));for(const s of[-1,1]){pf(c,[[s*w*.28-w*.05,-h*.13],[s*w*.28+w*.05,-h*.13],[s*w*.28+w*.05,-h*.33],[s*w*.28-w*.05,-h*.33]],mgNight()>.3||V.K>.5?'#ffd27a':dk('#cfe4f0'))}c.restore()}
 function rainfall(c,R,t){const wx=weather(gNow()),k=Math.max(R.rain,wx.rain>.05||wx.snow>.05?.35:0);if(k<.02)return;const{W,H}=V,sn=SNO(),n=Math.round((sn?150:170)*k),wd=.12+R.rain*.35;c.lineCap='round';
  for(let i=0;i<n;i++){const sp=.7+hsh(i,7)*.6,yy=(hsh(i,4)+R.tw*(sn?.28:1.5)*sp)%1,x=((hsh(i,3)*1.4+(sn?R.tw*wd*sp*.7+Math.sin(R.tw+i)*.01:yy*wd))%1.4)*W-W*.2,y=yy*H;if(sn){c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,y,1.4+hsh(i,8)*1.8,0,TAU);c.fill()}else{c.strokeStyle='rgba(225,238,255,.7)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+wd*12,y+13);c.stroke()}}
  if(!sn&&R.rain>.3)for(let i=0;i<22;i++){const e=(R.tw*2.2+hsh(i,5))%1,j=Math.floor(R.tw*2.2+hsh(i,5));c.strokeStyle=`rgba(235,245,255,${.6*(1-e)})`;c.lineWidth=1.2;c.beginPath();c.ellipse(hsh(i,j%97)*W,V.sky+hsh(j%89,i+3)*(H-V.sky),2+e*7,1+e*3,0,0,TAU);c.stroke()}}
 // Wetteruhr: Sonne wandert zur Wolke
 function clock(c,R){const w=V.q?188:Math.min(230,V.W-24),x=V.q?10:V.W/2-w/2,y=8,h=34,k=clamp(R.tm/TUNE.T,0,1),late=R.tm>TUNE.T,x0=x+17,x1=x+w-20,cy=y+h/2;c.save();rr(c,x,y,w,h,17);c.fillStyle='#fff8ec';c.fill();c.strokeStyle=OUT;c.lineWidth=2.5;c.stroke();
  const tl=late?1-clamp((R.tm-TUNE.T)/TUNE.LATE,0,1):1-k,bx=x0+14,bw=x1-20-bx;rr(c,bx,cy-5,bw,10,5);c.fillStyle='#e6dccb';c.fill();if(tl>.01){rr(c,bx,cy-5,Math.max(10,bw*tl),10,5);c.fillStyle=late?'#5b8fd0':k<.6?'#ffcf4a':k<.85?'#f0a030':'#d9473e';c.fill()}rr(c,bx,cy-5,bw,10,5);c.lineWidth=2;c.stroke();
  LW=1.6;const n=mgNight()>.7;if(!n)for(let i=0;i<8;i++){const a=i/8*TAU;ln(c,[x0+Math.cos(a)*7,cy+Math.sin(a)*7],[x0+Math.cos(a)*10,cy+Math.sin(a)*10],'#e0a020',2)}el(c,x0,cy,5.5,5.5,n?'#f3ecc8':'#ffcf4a');
  const m=[[-6,1,4.6],[6,1,4.6],[0,-3,6]];for(const[a,b,r]of m)el(c,x1+a,cy+b-1,r+1.6,r+1.6,OUT,false);for(const[a,b,r]of m)el(c,x1+a,cy+b-1,r,r,'#7c86a4',false);for(let i=-1;i<2;i++)SNO()?el(c,x1+i*5,cy+9,1.4,1.4,'#8fb0d8',false):ln(c,[x1+i*5,cy+7],[x1+i*5-1.5,cy+11],'#5b8fd0',2);c.restore()}

 function finish(R){const n=R.dry+R.wet,f=pay(R),all=n===TUNE.N;let d=all?(R.wet?mgL(`Alle ${n} Schafe im Pferch, ${R.wet} davon nass geworden`,`All ${n} sheep in the fold, ${R.wet} of them got wet`):mgL(`Alle ${n} Schafe trocken im Pferch`,`All ${n} sheep dry in the fold`)):mgL(`${n} von ${TUNE.N} Schafen im Pferch${R.wet?`, ${R.wet} davon nass`:''}. Den Rest holt der Schäfer.`,`${n} of ${TUNE.N} sheep in the fold${R.wet?`, ${R.wet} of them wet`:''}. The shepherd fetches the rest.`);
  if(R.scare>1)d+=mgL(` · ${R.scare}-mal erschreckt`,` · ${R.scare} frights`);
  mgEnd(f>=.99?mgL('Meisterlich gehütet','Masterful herding'):f>=.75?mgL('Gute Hütearbeit','Good herding'):n>=TUNE.N/2?mgL('Ordentlich','Decent'):mgL('Die Herde ist noch draußen','The flock is still out'),f,d)}
 const HERDG={low:1,hintTop:()=>50,
  new(R){init(R);R.tw=fr(0,20);R.st=0;R.rain=0;R.pop=[];R.ended=0;R.nearT=0},
  hud(R){return mgL(`Schafe ${R.dry+R.wet}/${TUNE.N}`,`Sheep ${R.dry+R.wet}/${TUNE.N}`)},
  frame(R,c,dt,t,W,H){R.cw=W;R.ch=H;view(W,H);if($('mgI')&&!$('mgI').hidden)dt=0; // Erklärung offen: Zeit steht
   R.depth=Math.min(V.depth,V.q?4.4:3.6);R.tw+=dt;step(R,dt);const wx=weather(gNow()),night=mgNight();
   R.st=V.K=clamp((R.tm-TUNE.T*.35)/(TUNE.T*.65),0,1);R.rain+=clamp((R.tm>TUNE.T?1:0)-R.rain,-dt,dt*1.2);if(R.over>.25)R.close=Math.min(1,R.close+dt*2.2);
   for(const e of R.ev){if(e==='scare')mgTip('hh_scare',mgL('Zu nah! Halte Abstand, sonst laufen sie auseinander.','Too close! Keep your distance or they scatter.'),2.6);else{const p=P(L,GB);R.pop.push({x:p[0]+fr(-30,30),y:p[1]-V.u*.6,l:1,w:e==='wet'})}}R.ev.length=0;
   if(R.tm>TUNE.T&&!R.said){R.said=1;R.flash=SNO()?0:.5;mgHint(SNO()?mgL('Der Schneesturm ist da! Nasse Schafe zählen nur noch halb.','The snowstorm is here! Wet sheep only count half.'):mgL('Das Gewitter ist da! Nasse Schafe zählen nur noch halb.','The storm is here! Wet sheep only count half.'),3)}
   else if(R.tm>TUNE.T*.75&&!R.warn){R.warn=1;mgHint(mgL('Das Wetter schlägt gleich um!','The weather is about to turn!'),2)}
   if(R.flash>0)R.flash-=dt;if(R.rain>.9&&!SNO()&&!R.over&&(R.nf-=dt)<0){R.flash=.35;R.nf=fr(3.5,6)}
   c.save();c.beginPath();c.rect(0,0,W,H);c.clip();scene(c,R,t);barn(c);
   // Wolkenschatten wandert über die Wiese
   if(R.st>0){const x=W*(R.st*1.7-.4),g=c.createLinearGradient(x-W*.05,0,x+W*.35,0);g.addColorStop(0,`rgba(36,42,78,${.16+.16*R.st})`);g.addColorStop(1,'rgba(36,42,78,0)');c.fillStyle=g;c.fillRect(0,V.sky,W,H)}
   const D=R.dog,dp=P(D.a,D.b);look(D);
   if(!R.over){// Schreckkreis um den Hund, rot sobald ein Schaf fast drin ist
    let m=9;for(const s of R.S)if(!s.in)m=Math.min(m,Math.hypot(s.a-D.a,s.b-D.b));const hot=m<TUNE.NEAR+.5&&R.tgt,r=TUNE.NEAR*V.u;if(D.lie<.9){c.fillStyle=SNO()?'rgba(80,120,200,.13)':'rgba(255,255,255,.15)';c.beginPath();c.arc(dp[0],dp[1]-V.u*.15,TUNE.SEE*V.u,0,TAU);c.fill();c.setLineDash([7,6]);c.lineDashOffset=-t*8;c.strokeStyle=hot?'#ff5a4a':SNO()?'rgba(60,84,150,.75)':'rgba(255,255,255,.8)';c.lineWidth=hot?3.5:2.2;c.beginPath();c.arc(dp[0],dp[1]-V.u*.15,r,0,TAU);c.stroke();c.setLineDash([]);if(hot){c.fillStyle='rgba(255,80,60,.14)';c.fill()}}
    if(R.tgt){const q=P(R.tgt[0],R.tgt[1]);if(Math.hypot(q[0]-dp[0],q[1]-dp[1])>V.u*.7){c.strokeStyle=OUT;c.lineWidth=5;c.beginPath();c.arc(q[0],q[1],V.u*.2,0,TAU);c.stroke();c.strokeStyle='#ffcf4a';c.lineWidth=2.6;c.stroke()}}}
   const ob=[];fence(R,ob);for(const o of R.O)if(o.t!=='pond')ob.push([P(o.a,o.b)[1]+o.r*V.u*.3,c=>thing(c,o)]);for(const s of R.S){look(s);ob.push([P(s.a,s.b)[1],c=>sheep(c,s,t)])}ob.push([dp[1],c=>dog(c,D,t)]);
   const hp=V.q?P(L-.35,GB-GW-.75):P(L-.12,GB+GW+.8);ob.push([hp[1]+3,c=>hirt(c,hp[0],hp[1]+3,V.u*1.75,V.q?1:-1,!R.over||R.dry+R.wet===TUNE.N,t)]);
   ob.sort((a,b)=>a[0]-b[0]);const oL=LW;for(const o of ob){LW=2;o[1](c)}LW=oL;
   rainfall(c,R,t);const dn=.24*night+.1*R.rain;if(dn>.01){c.fillStyle=`rgba(12,10,32,${dn})`;c.fillRect(0,0,W,H)}
   if(night>.2||R.st>.75){const lp=P(L,GB-GW),y=lp[1]-V.u*FH*1.75,a=Math.max(night,(R.st-.75)*3);c.globalCompositeOperation='lighter';const g=c.createRadialGradient(lp[0],y,2,lp[0],y,V.u*4);g.addColorStop(0,`rgba(255,195,100,${.55*a})`);g.addColorStop(1,'rgba(255,195,100,0)');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'}
   {const lp=P(L,GB-GW),y=lp[1]-V.u*FH*1.5;c.strokeStyle=OUT;c.lineWidth=1.8;rr(c,lp[0]-V.u*.11,y-V.u*.3,V.u*.22,V.u*.3,3);c.fillStyle=night>.2||R.st>.75?'#ffd27a':'#e8dcc0';c.fill();c.stroke()}
   if(R.flash>0){c.fillStyle=`rgba(240,245,255,${Math.min(.55,R.flash*1.5)*(Math.sin(R.flash*50)>-.3?1:.3)})`;c.fillRect(0,0,W,H)}
   for(const p of R.pop){p.l-=dt*1.1;p.y-=dt*34;c.globalAlpha=clamp(p.l*2,0,1);text(c,p.w?'+½':'+1',p.x,p.y,V.u*.62,p.w?'#9fd0ff':'#8df0a0')}c.globalAlpha=1;R.pop=R.pop.filter(p=>p.l>0);
   if(!R.done)clock(c,R);c.restore();
   if(R.over>1.5&&!R.ended){R.ended=1;finish(R)}},
  // Der Hund läuft etwas oberhalb des Fingers, damit man ihn sieht; am unteren Rand genau darunter
  aim(R,x,y){const p=inv(x,y-34*clamp((V.H-y-30)/110,0,1));R.tgt=[clamp(p[0],.25,L-.45),clamp(p[1],.25,B-.25)]},
  down(R,x,y){if(R.over||!V)return false;if(!R.going)mgHint(mgL('Lauf außen herum hinter die Schafe.','Circle round behind the sheep.'),2.6);R.going=true;R.ptr=1;this.aim(R,x,y);return true},
  move(R,x,y){if(R.ptr&&!R.over)this.aim(R,x,y)},
  up(R){if(R.ptr){R.ptr=0;R.tgt=null;if(!R.over&&R.tm>1)mgTip('hh_lie',mgL('Der Hund liegt. Die Schafe beruhigen sich.','The dog lies down. The sheep settle.'),2)}}};
 MINIG.schaefer={n:['Herde treiben','Herding sheep'],g:HERDG,steps:[['Zieh den Finger übers Bild, der Hütehund läuft mit. Lässt du los, legt er sich hin und die Schafe beruhigen sich.','Im großen Kreis weichen die Schafe aus. Treib sie von hinten zum offenen Gatter.','Halte Abstand: Im gestrichelten Kreis erschrecken sie, laufen auseinander und es kostet Punkte.',`Alle ${TUNE.N} Schafe müssen hinein, bevor das Wetter umschlägt. Nasse zählen nur halb.`],
  ['Drag your finger across the picture and the sheepdog follows. Let go and it lies down, so the sheep settle.','Sheep inside the large circle move away from the dog. Get behind them and drive them to the open gate.','Keep your distance. A sheep inside the dashed circle takes fright, the flock scatters and it costs points.',`Bring all ${TUNE.N} sheep in before the weather turns. After that, wet sheep only count half.`]],
  how:['Treib die Schafe mit dem Hund durchs Gatter, bevor das Wetter umschlägt. Nicht zu nah heran.','Drive the sheep through the gate with the dog before the weather turns. Do not get too close.']};
 HERDG._t={TUNE,L,B,GB,init,step,pay,left,P:(a,b)=>P(a,b),view:()=>V};
})();
