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

// 6.24: Fehler beim Zeichnen merken (für die Fehlersuche auf dem Handy): letzter Fehler in localStorage fw_err, einmal pro Sitzung ein Hinweis
let FWERRN=0,FWERRM='';function fwErr(e,where){FWERRN++;const m0=(where||'')+(e&&e.message);if(m0===FWERRM&&FWERRN%120!==1)return;FWERRM=m0;try{const m=(where||'')+': '+(e&&e.message||e)+' | '+((e&&e.stack||'').split('\n').slice(0,3).join(' / '))+' | z'+zoom.toFixed(2)+' dpr'+DPR+' v'+FWVER;localStorage.setItem('fw_err',m.slice(0,600));localStorage.setItem('fw_errn',String((+localStorage.getItem('fw_errn')||0)+1));if(FWERRN===1&&typeof toast==='function')toast(LANG==='en'?'Drawing error caught. Details: Menu → Settings.':'Zeichenfehler abgefangen. Details: Menü → Einstellungen.')}catch(_){}}
