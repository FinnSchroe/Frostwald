function hsDraw(cv2){const b=byId(HSV.b),y=b&&(b.yard||[]).find(q=>q.t==='hochsitz'&&q.x===HSV.x&&q.y===HSV.y);if(!y){$('modal').hidden=true;HSV=null;return}
 const dpr=Math.min(2,window.devicePixelRatio||1),Wd=cv2.clientWidth||360,Hd=Wd*.75;if(cv2.width!==Math.round(Wd*dpr)){cv2.width=Math.round(Wd*dpr);cv2.height=Math.round(Hd*dpr)}
 const c=cv2.getContext('2d'),k=Wd/360,t=performance.now()/1000,g=gNow(),hr=((g%24)+24)%24,SN=SNO(),en=LANG==='en';c.setTransform(dpr*k,0,0,dpr*k,0,0);const L0=LW;LW=1.6;
 const day=hr>=7&&hr<17.5,dusk=!day&&(hr>=17.5&&hr<19||hr>=6&&hr<7),night=!day&&!dusk;
 // Blick nach draußen: Himmel, Hügel, Waldrand, Lichtung
 const ox=34,oy=34,ow=292,oh=118;c.save();c.beginPath();c.rect(ox,oy,ow,oh);c.clip();
 const sk=c.createLinearGradient(0,oy,0,oy+oh);if(day){sk.addColorStop(0,SN?'#b9cde0':'#8fbbe6');sk.addColorStop(1,SN?'#e6eef5':'#d6ebf5')}else if(dusk){sk.addColorStop(0,'#3a3a6a');sk.addColorStop(1,'#f0a868')}else{sk.addColorStop(0,'#0b1030');sk.addColorStop(1,'#1e2a52')}c.fillStyle=sk;c.fillRect(ox,oy,ow,oh);
 if(night){c.fillStyle='rgba(255,255,240,.85)';for(let i=0;i<26;i++){const sx=ox+((i*97)%ow),sy=oy+((i*53)%60)+4,tw=.5+.5*Math.sin(t*2+i);c.globalAlpha=.4+.6*tw;c.fillRect(sx,sy,1.6,1.6)}c.globalAlpha=1;el(c,ox+ow-50,oy+24,9,9,'#f4f0d8',false)}
 c.fillStyle=SN?'#dfe8f0':night?'#24304a':'#9ab08a';c.beginPath();c.moveTo(ox,oy+78);for(let x=0;x<=ow;x+=12)c.lineTo(ox+x,oy+70-14*Math.sin(x/70)-6*Math.sin(x/23));c.lineTo(ox+ow,oy+oh);c.lineTo(ox,oy+oh);c.fill();
 const fir=(x,b0,h,col)=>{c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=1;for(let j=0;j<3;j++){const w2=h*(.42-j*.1),yb=b0-j*h*.28;c.beginPath();c.moveTo(x-w2,yb);c.lineTo(x,yb-h*.45);c.lineTo(x+w2,yb);c.closePath();c.fill();c.stroke();if(SN){c.fillStyle='#f4f8fd';c.beginPath();c.moveTo(x-w2*.45,yb-h*.25);c.lineTo(x,yb-h*.45);c.lineTo(x+w2*.45,yb-h*.25);c.closePath();c.fill();c.fillStyle=col}}};
 const fc=night?'#1c3a32':'#2f6a4a',fc2=night?'#163028':'#25583c';for(let i=0;i<9;i++)fir(ox+10+i*36+(i%2)*8,oy+92+(i%3)*3,44+(i*7)%14,i%2?fc2:fc);
 c.fillStyle=SN?'#f2f6fa':night?'#2a3a2a':'#8fb46a';c.fillRect(ox,oy+98,ow,oh-98);
 // ab und zu zieht ein Reh über die Lichtung
 {const cyc=(t%40)/40;if(cyc<.55&&!night){const dx=ox-30+cyc/.55*(ow+60),dy=oy+104,st=Math.sin(t*8)*2;c.fillStyle='#9a6a40';c.strokeStyle=OUT;c.lineWidth=1;c.beginPath();c.ellipse(dx,dy,11,5,0,0,6.283);c.fill();c.stroke();for(const lx of[-7,-3,4,8])ln(c,[dx+lx,dy+3],[dx+lx+(lx<0?st:-st)*.5,dy+12],OUT,1.4);c.beginPath();c.moveTo(dx+8,dy-2);c.lineTo(dx+13,dy-10);c.lineTo(dx+17,dy-9);c.lineTo(dx+12,dy);c.closePath();c.fill();c.stroke();el(c,dx-11,dy-2,2.2,2,'#f4ead6',false)}}
 if(night||dusk){c.fillStyle=night?'rgba(10,14,40,.25)':'rgba(60,30,60,.12)';c.fillRect(ox,oy,ow,oh)}c.restore();
 // Kanzel von innen: Bretterwände, Fensterrahmen, Sims, Boden, Bank
 c.fillStyle='#8a5a36';c.beginPath();c.rect(0,0,360,270);c.rect(ox,oy,ow,oh);c.fill('evenodd');c.strokeStyle='rgba(40,22,12,.35)';c.lineWidth=1;for(let yy=8;yy<270;yy+=13){c.beginPath();c.moveTo(0,yy);c.lineTo(ox,yy);c.moveTo(ox+ow,yy);c.lineTo(360,yy);if(yy<oy||yy>oy+oh){c.moveTo(ox,yy);c.lineTo(ox+ow,yy)}c.stroke()}
 c.strokeStyle=OUT;c.lineWidth=2.5;c.strokeRect(ox,oy,ow,oh);c.fillStyle='#6a4126';c.fillRect(ox-6,oy-8,ow+12,8);c.strokeRect(ox-6,oy-8,ow+12,8);c.fillStyle='#a8784e';c.fillRect(ox-10,oy+oh,ow+20,12);c.strokeRect(ox-10,oy+oh,ow+20,12);
 c.fillStyle='#7a4b2e';c.fillRect(0,214,360,56);c.strokeStyle='rgba(40,22,12,.4)';for(let xx=0;xx<360;xx+=40){c.beginPath();c.moveTo(xx,214);c.lineTo(xx-20,270);c.stroke()}
 // Fernglas auf dem Sims, Thermoskanne, Gewehr an der Wand rechts
 {c.fillStyle='#3a3640';c.strokeStyle=OUT;c.lineWidth=1.2;for(const d of[0,9]){c.beginPath();c.roundRect?c.roundRect(250+d,oy+oh-9,7,10,2):c.rect(250+d,oy+oh-9,7,10);c.fill();c.stroke()}ln(c,[256,oy+oh-5],[260,oy+oh-5],'#3a3640',2);cyl(c,92,oy+oh+1,5,16,'#3f6596','#c9ccd6')}
 ln(c,[338,96],[322,212],OUT,5);ln(c,[338,96],[322,212],'#4a4652',3);ln(c,[326,180],[320,214],'#7a4b2e',6);
 if(!day){const lx=22,ly=110;ln(c,[lx,96],[lx,104],OUT,1.5);pf(c,[[lx-6,104],[lx+6,104],[lx+4,118],[lx-4,118]],'#ffe7a0');const gl=c.createRadialGradient(lx,111,2,lx,111,90);gl.addColorStop(0,'rgba(255,210,120,.35)');gl.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=gl;c.fillRect(0,20,200,250)}
 const who=hsWho(b,y);who.slice(0,2).forEach((p,i)=>person(c,p,who.length>1?(130+i*100):180,212,3,'sit',t,false,i,true));// sitzt hinter der Banklehne, die Beine verdeckt die Bank
 c.fillStyle='#a8784e';c.strokeStyle=OUT;c.lineWidth=2;c.fillRect(60,192,240,18);c.strokeRect(60,192,240,18);ln(c,[60,198],[300,198],'rgba(40,22,12,.35)',1);for(const lx of[72,288]){c.fillStyle='#8a5a36';c.fillRect(lx-4,210,8,20);c.strokeRect(lx-4,210,8,20)}
 if(!who.length){c.fillStyle='#5a3a24';c.beginPath();c.moveTo(120,196);c.quadraticCurveTo(118,170,134,168);c.lineTo(150,168);c.quadraticCurveTo(166,170,164,196);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=1.5;c.stroke()}
 LW=L0;
 const T=$('hsvT');if(T){const nm=who.map(p=>esc(pName(p))),txt=who.length?(en?`${nm.join(' and ')} ${who.length>1?'are':'is'} sitting up here and watching the forest edge.`:`${nm.join(' und ')} ${who.length>1?'sitzen':'sitzt'} oben und beobachtet den Waldrand.`.replace('sitzen oben und beobachtet','sitzen oben und beobachten')):(en?'Nobody is up here right now. When the hunters work at this hide, you can see them here.':'Gerade sitzt niemand oben. Arbeiten die Jäger an diesem Hochsitz, siehst du sie hier.');if(T.dataset.t!==txt){T.dataset.t=txt;T.innerHTML=txt}}}
