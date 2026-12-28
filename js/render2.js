// ===== 6.16 (Finn): Boden mit feinem Gras, wenn man nah dran ist; Wege in vier Gestaltungen =====
// Muster werden einmal je Zoomstufe als kleine Kachel gezeichnet und dann nur noch als Füllmuster benutzt (kostet kaum Leistung).
const PATC=new Map();
function patOf(key,P,draw,iso){const sc=Math.min(4,Math.max(1,Math.round(zoom*DPR*2)/2)),k=key+'|'+sc+'|'+MIRV;let e=PATC.get(k);if(!e){if(PATC.size>40)cvFree(PATC);const cv=document.createElement('canvas'),n=Math.ceil(P*sc);cv.width=n;cv.height=iso?n:Math.ceil(P*sc/2);const g=cv.getContext('2d');if(!g)return'#a09888';g.scale(sc,sc);draw(g,P);const pt=ctx.createPattern(cv,'repeat');
 if(iso)pt.setTransform(new DOMMatrix([HW*2*MIRV/(P*sc)*.5,HH*2/(P*sc)*.5,-HW*2*MIRV/(P*sc)*.5,HH*2/(P*sc)*.5,0,0]));else pt.setTransform(new DOMMatrix([1/sc,0,0,1/sc,0,0]));e=pt;PATC.set(k,e)}return e}
const srnd=(a,b)=>{let h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h)};
function groundDetail(ctx,GB){const al=clamp((zoom-1.25)/.6,0,1);if(al<=0)return;const key='g'+SEA+(SNOWV>.5?'s':'');
 const pt=patOf(key,96,(g,P)=>{const H=P/2;if(SNOWV>.5){for(let k=0;k<40;k++){const x=srnd(k,1)*P,y=srnd(k,2)*H;g.fillStyle=k%3?'rgba(255,255,255,.55)':'rgba(170,195,225,.35)';g.beginPath();g.ellipse(x,y,1.6+srnd(k,3)*2.4,.7+srnd(k,4),0,0,6.283);g.fill()}return}
  const dark=SEA===3?'rgba(110,80,40,.35)':'rgba(40,80,30,.3)',lite=SEA===3?'rgba(230,190,110,.35)':'rgba(200,235,150,.32)';g.lineCap='round';
  for(let k=0;k<70;k++){const x=srnd(k,5)*P,y=srnd(k,6)*H,h2=1.6+srnd(k,7)*2.2,b=(srnd(k,8)-.5)*1.6;g.strokeStyle=k%2?dark:lite;g.lineWidth=.7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+b*.3,y-h2*.6,x+b,y-h2);g.stroke()}
  for(let k=0;k<10;k++){const x=srnd(k,9)*P,y=srnd(k,10)*H;g.fillStyle=SEA===3?'rgba(190,110,50,.45)':k%3?'rgba(120,100,80,.25)':'rgba(255,255,255,.35)';g.beginPath();g.ellipse(x,y,1.1,.6,0,0,6.283);g.fill()}},false);
 ctx.save();ctx.globalAlpha=al;ctx.fillStyle=pt;for(const p of GB)ctx.fill(p);ctx.restore()}
// Wege: 1 Trampelpfad, 2 Weg, 3 Straße. ROADSTYLE 1–4 sind die vier Vorschläge, 0 der alte Stand.
function cobblePat(c1,c2,gap,n){return patOf('cob'+c1+c2+n,64,(g,P)=>{g.fillStyle=gap;g.fillRect(0,0,P,P);const s=P/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=j%2?s/2:0,x=i*s+o,y=j*s,r=s*.42;for(const dx of[0,-P]){g.fillStyle=srnd(i,j)>.5?c1:c2;g.beginPath();g.ellipse(x+s/2+dx,y+s/2,r,r*.9,0,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x+s/2-r*.25+dx,y+s/2-r*.25,r*.45,r*.35,0,0,6.283);g.fill()}}},true)}
function walkPat(){return patOf('walk',32,(g,P)=>{g.fillStyle='#aaa397';g.fillRect(0,0,P,P);const n=4,q=P/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){g.fillStyle=['#dcd6ca','#d2ccbf','#e2dcd0','#cfc8bb'][(i*3+j*5+i*j)%4];g.fillRect(i*q+.7,j*q+.7,q-1.4,q-1.4);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(i*q+.7,j*q+.7,q-1.4,1)}},true)}
function flagPat(){return patOf('flag',64,(g,P)=>{g.fillStyle='#b9b0a2';g.fillRect(0,0,P,P);const R=[[0,0,.55,.45],[.55,0,.45,.6],[0,.45,.35,.55],[.35,.45,.2,.3],[.55,.6,.45,.4],[.35,.75,.2,.25]];R.forEach((q,k)=>{g.fillStyle=['#e2d9cb','#d8cfc0','#ddd4c6','#cfc6b8'][k%4];g.fillRect(q[0]*P+1.2,q[1]*P+1.2,q[2]*P-2.4,q[3]*P-2.4)})},true)}
function brickPat(){return patOf('brick',64,(g,P)=>{g.fillStyle='#8a5a42';g.fillRect(0,0,P,P);const s=P/4;for(let j=0;j<4;j++)for(let i=0;i<4;i++){const col=['#b0603e','#a4583a','#bb6c48','#9e5236'][(i+j*3)%4];g.fillStyle=col;if((i+j)%2)g.fillRect(i*s+1,j*s+1,s-2,s*2-2>s?s-2:s-2);else g.fillRect(i*s+1,j*s+1,s-2,s-2);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(i*s+1,j*s+1,s-2,2)}},true)}
function gravelPat(base,dots){return patOf('grav'+base,48,(g,P)=>{g.fillStyle=base;g.fillRect(0,0,P,P/2);for(let k=0;k<60;k++){g.fillStyle=dots[k%dots.length];g.beginPath();g.ellipse(srnd(k,21)*P,srnd(k,22)*P/2,.8+srnd(k,23)*1.3,.5+srnd(k,24)*.8,0,0,6.283);g.fill()}},false)}
// 6.17 (Finn): weicher Übergang Weg → Wiese: leichter Schatten, Grasbüschel unter der Kante, ausgefranster Rand
function clumpPat(){const sn=SNOWV>.5,g0=sn?'#eef3fa':GRASS[SEA][0];return patOf('clmp'+SEA+(sn?'s':''),48,(g,P)=>{const H=P/2,dk=sn?'#d2dde9':mix(g0,'#24401c',.3),lt=sn?'#ffffff':mix(g0,'#f4ffd8',.12);
  for(let k=0;k<22;k++){const x=srnd(k,31)*P,y=srnd(k,32)*H,r=1.6+srnd(k,33)*2.4;for(const dx of[0,-P,P])for(const dy of[0,-H,H]){g.fillStyle=dk;g.beginPath();g.ellipse(x+dx,y+dy,r*1.3,r*.8,0,0,6.283);g.fill();g.fillStyle=lt;g.beginPath();g.ellipse(x+dx-r*.3,y+dy-r*.3,r*.6,r*.4,0,0,6.283);g.fill()}}
  if(!sn){g.strokeStyle=dk;g.lineWidth=.7;g.lineCap='round';for(let k=0;k<22;k++){const x=srnd(k,34)*P,y=srnd(k,35)*H,h2=1.5+srnd(k,36)*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(srnd(k,37)-.5)*1.4,y-h2);g.stroke()}}},false)}
const RAGD=[6,3,2,5,4,4,1.5,6,3,2];
function roadStyled(ctx,RP,det,lo){const S2=(L,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke(RP[L])},W=RW,st=ROADSTYLE;
 const halo=(L,w)=>{S2(L,'rgba(70,60,35,.07)',w+10);S2(L,'rgba(70,60,35,.09)',w+4)},soft=(L,w)=>{halo(L,w);if(!lo)S2(L,clumpPat(),w+5)},
  // Kante: Grasbüschel wachsen etwas über den Rand, die Mitte bleibt frei und der Rand ausgefranst
  edge=(L,body,w)=>{if(lo)return;S2(L,clumpPat(),w+3);S2(L,body,w-4.5);ctx.setLineDash(RAGD);S2(L,body,w-1);ctx.setLineDash([])};
 if(st===5){// Vorschlag Stufen: 1 Trampelpfad (Erde), 2 Schotterweg mit Fahrspuren, 3 Pflasterstraße mit Bürgersteig (6.18). Feine Details nur nah (det), sonst wenige Striche.
  const GV=det?gravelPat('#c8bead',['#ada392','#e0d9cb','#9c9282','#d4c4a6']):'#c8bead',hl=(L,w)=>S2(L,'rgba(70,60,35,.1)',w+6);
  hl(1,W[1]);hl(2,W[2]);hl(3,28.6);if(det)S2(3,clumpPat(),31);
  S2(1,'#c4a87c',W[1]);if(det){edge(1,'#c4a87c',W[1]);S2(1,'rgba(232,214,180,.55)',W[1]*.36)}
  S2(2,GV,W[2]);if(det){edge(2,GV,W[2]);S2(2,'rgba(125,105,78,.26)',W[2]*.62);S2(2,GV,W[2]*.36)}
  // 6.18 (Finn): Bürgersteig und breiter Bordstein, alles innerhalb der Kachel (Kante 14,3 px von der Mitte)
  S2(3,'#8a847a',28.6);S2(3,det?walkPat():'#d6d0c4',27.6);S2(3,'#ece8e0',19.8);if(det)S2(3,'#b0aa9f',17.2);S2(3,'#4a4642',16.4);S2(3,lo?'#9c978e':cobblePat('#a8a49c','#928e86','#5e5a54',8),15.8);return}
 for(let L=1;L<=3;L++)soft(L,W[L]+(L===3?6:3));
 if(st===1){// Erdwege mit Fahrspuren, Kopfsteinpflaster
  S2(1,'rgba(90,70,45,.3)',W[1]+3);S2(1,'#c9b28a',W[1]);
  S2(2,'#8a6a46',W[2]+4);S2(2,'#b8956a',W[2]);if(!lo){S2(2,'#a07c54',W[2]*.62);S2(2,SNOWV>.5?'#e6ecf2':'rgba(110,145,70,.75)',W[2]*.18)}
  S2(3,'#5e564c',W[3]+5);S2(3,lo?'#8f8478':cobblePat('#9a8f82','#8a7f72','#5e564c',5),W[3])}
 else if(st===2){// Grauer Schotter, Granitpflaster mit Bordstein
  S2(1,'rgba(80,80,80,.25)',W[1]+3);S2(1,lo?'#cdc4b4':gravelPat('#cdc4b4',['#b4ab9c','#e2dccf','#a39a8b']),W[1]);
  S2(2,'#8f8a80',W[2]+4);S2(2,lo?'#bdb6aa':gravelPat('#bdb6aa',['#a39c90','#d6d0c4','#8f887c']),W[2]);
  S2(3,'#4a4640',W[3]+7);S2(3,'#d8d4cc',W[3]+3);S2(3,lo?'#9a968e':cobblePat('#a5a29c','#8f8c86','#5a5752',6),W[3])}
 else if(st===3){// Bilderbuch: helle Sandwege mit weichem Rand, große Steinplatten
  S2(1,'rgba(255,255,255,.4)',W[1]+4);S2(1,'#ecdcb9',W[1]);
  S2(2,'rgba(255,255,255,.45)',W[2]+5);S2(2,'#e3cc9e',W[2]);if(det){ctx.setLineDash([2,9]);S2(2,'rgba(170,140,95,.55)',3);ctx.setLineDash([])}
  S2(3,'rgba(255,255,255,.5)',W[3]+6);S2(3,'#a59c8e',W[3]+1.5);S2(3,lo?'#d8d0c4':flagPat(),W[3]-1)}
 else if(st===4){// Rustikal: Erdpfad, Kies mit Steinkante, Ziegelstraße mit Bordstein
  S2(1,'rgba(90,70,45,.3)',W[1]+3);S2(1,'#b89a70',W[1]);
  S2(2,'#7d756a',W[2]+5);S2(2,'#a39a8c',W[2]+2);S2(2,lo?'#c2b49a':gravelPat('#c2b49a',['#a89a80','#d8ccb2','#8f826c']),W[2]-1);
  S2(3,'#6a645c',W[3]+7);S2(3,'#a8a298',W[3]+3);S2(3,lo?'#b0603e':brickPat(),W[3])}}

// ===== 6.40 (Finn: Wald fehlte nach der Rückkehr ins Spiel, grüne Fläche beim Reinzoomen) =====
// iOS gibt den Speicher von Zwischen-Leinwänden (Baum-Bilder SPR, Muster PATC, Wege-Bild ROADC) frei, wenn die App im Hintergrund war
// oder der Grafikspeicher knapp wird. Die Leinwände sind dann leer: Bäume und Wege fehlen, nur der Boden bleibt. gfxFlush wirft alle
// Zwischenbilder weg, sie werden beim nächsten Bild neu gezeichnet. Ausgelöst beim Zurückkommen (visibilitychange, pageshow),
// bei Größenänderung und wenn die Prüf-Leinwand GFXP ihren Inhalt verloren hat (gfxCheck, alle 2 s).
const RSTAT={ob:0,n:0};let GFXP=null,GFXT=0,GFXN=0,GFXBAD=0,SPRPX=0;
function gfxFlush(why){GFXN++;try{cvFree(SPR);SPRPX=0;PATC.clear();ROADK='';if(ROADC){ROADC.width=ROADC.height=0;ROADC=null}AOC=null;GPK=''}catch(e){}GFXP=null}
function gfxProbe(){const c=document.createElement('canvas');c.width=c.height=2;const g=c.getContext('2d');if(!g)return null;g.fillStyle='#ff0000';g.fillRect(0,0,2,2);return{c,g}}
function gfxCheck(){const n=performance.now();if(n-GFXT<2000)return;GFXT=n;try{if(!GFXP){GFXP=gfxProbe();return}const d=GFXP.g.getImageData(0,0,1,1).data;if(d[3]<200||d[0]<200)gfxFlush('probe');else if(SPR.size&&!SPRBAD){let k=Math.floor(Math.random()*SPR.size),c=null;for(const v of SPR.values())if(k--<=0){c=v;break}if(c&&c.width&&!sprMark(c))sprLost('alt')}}catch(e){GFXP=null}}
addEventListener('visibilitychange',()=>{if(!document.hidden)gfxFlush('vis')});addEventListener('pageshow',()=>gfxFlush('show'));addEventListener('resize',()=>{ROADK=''});
// Fehler in mehreren Bildern hintereinander: Grafik-Notmodus (Bäume direkt zeichnen, Wege einfach, kein feines Gras), einmal mit Hinweis
function gfxSafe(){if(GFXBAD)return;GFXBAD=1;SPRBAD=1;ROADOFF=1;GDOFF=1;gfxFlush('safe');try{localStorage.setItem('fw_gfxsafe',String(Date.now()))}catch(e){}}
// 6.24: Fehler beim Zeichnen merken (für die Fehlersuche auf dem Handy): letzter Fehler in localStorage fw_err, einmal pro Sitzung ein Hinweis
let FWERRN=0,FWERRM='';function fwErr(e,where){FWERRN++;const m0=(where||'')+(e&&e.message);if(m0===FWERRM&&FWERRN%120!==1)return;FWERRM=m0;try{const m=(where||'')+': '+(e&&e.message||e)+' | '+((e&&e.stack||'').split('\n').slice(0,3).join(' / '))+' | z'+zoom.toFixed(2)+' dpr'+DPR+' v'+FWVER;localStorage.setItem('fw_err',m.slice(0,600));localStorage.setItem('fw_errn',String((+localStorage.getItem('fw_errn')||0)+1));if(FWERRN===1&&typeof toast==='function')toast(LANG==='en'?'Drawing error caught. Details: Menu → Settings.':'Zeichenfehler abgefangen. Details: Menü → Einstellungen.')}catch(_){}}
