function spark(x,y,s,a){ctx.fillStyle=`rgba(255,255,240,${a})`;ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x,y,x+s,y);ctx.quadraticCurveTo(x,y,x,y+s);ctx.quadraticCurveTo(x,y,x-s,y);ctx.quadraticCurveTo(x,y,x,y-s);ctx.fill()}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function coin(x,y,r){ctx.fillStyle=OUT;ctx.beginPath();ctx.arc(x+1,y+1,r,0,6.283);ctx.fill();ctx.fillStyle='#ffcf4a';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.strokeStyle=OUT;ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#e6a21f';ctx.beginPath();ctx.arc(x,y,r*.55,0,6.283);ctx.fill()}
function updParts(dt){for(const q of parts){q.l+=dt;if(q.k===0||q.k===2){q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k===0)q.r+=dt*2.4;else q.vy+=60*dt}}parts=parts.filter(q=>q.l<q.ml)}
function puff(wx,wy,n){for(let i=0;i<n;i++)parts.push({k:2,x:wx+(Math.random()-.5)*20,y:wy+(Math.random()-.5)*10,vx:(Math.random()-.5)*50,vy:-30-Math.random()*30,l:0,ml:.7,r:1.8})}

// Bodenfarben: einmal pro Saisonstand berechnet, fließende Übergänge
let GPAL=null,GPK='';
function gpal(){if(!GBL)updSeason();const key=GBL[0].join()+GBL[1].join()+SNOWV.toFixed(3);if(key===GPK)return GPAL;GPK=key;GPAL=[];
 for(let q=0;q<8;q++){const l=q/7,g=GBL[0].map((v,i)=>v+(GBL[1][i]-v)*l),sn=[236-l*8,242-l*8,250-l*4],c=g.map((v,i)=>Math.round(v+(sn[i]-v)*SNOWV));GPAL.push(`rgb(${c.join(',')})`)}return GPAL}

// Sprite-Cache: Bäume werden einmal pro Zoomstufe gezeichnet und dann nur noch kopiert
const SPR=new Map();let SPRZ=0,SPRLW=0;
function sprDraw(key,w,h,ax,ay,at,fn){const sc=Math.max(.5,Math.round(zoom*DPR*4)/4);if(sc!==SPRZ||LW!==SPRLW||SPR.size>400){SPR.clear();SPRZ=sc;SPRLW=LW}
 let cv=SPR.get(key);if(!cv){cv=document.createElement('canvas');cv.width=Math.ceil(w*sc);cv.height=Math.ceil(h*sc);const g=cv.getContext('2d');g.scale(sc,sc);g.translate(ax,ay);fn(g);SPR.set(key,cv)}
 ctx.drawImage(cv,at[0]-ax,at[1]-ay,w,h)}
