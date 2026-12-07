// Pfeil über der gesuchten Person, die Kamera läuft ein paar Sekunden mit
{const o=plusObs;plusObs=function(ob,t,L,n,vis){o(ob,t,L,n,vis);try{if(!MARKP)return;if(performance.now()>MARKP.until){MARKP=null;return}const a=A.get(MARKP.id);if(!a||a.hide||typeof kloIn==='function'&&kloIn(a))return;
 const c=W2(a.x,a.y);if(performance.now()<MARKP.until-1500){cam.x+=(c[0]-cam.x)*.08;cam.y+=(c[1]-14-cam.y)*.08}
 ob.push([1e9,()=>{const y=c[1]-62-Math.abs(Math.sin(t*4))*6;ctx.save();ctx.fillStyle='#ffcf3a';ctx.strokeStyle=OUT;ctx.lineWidth=LW*1.2;ctx.beginPath();ctx.moveTo(c[0],y+14);ctx.lineTo(c[0]-8,y);ctx.lineTo(c[0]-3,y);ctx.lineTo(c[0]-3,y-9);ctx.lineTo(c[0]+3,y-9);ctx.lineTo(c[0]+3,y);ctx.lineTo(c[0]+8,y);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}])}catch(e){}}}
// Wer im Dorf unterwegs ist, spaziert über ein paar nahe Wege und bleibt nur ab und zu kurz stehen
const STROLLC=new Map();
function strollPts(p,r,day,blk){const k=p.id+':'+day+':'+blk+':'+netVer;const c=STROLLC.get(k);if(c)return c;if(STROLLC.size>400)STROLLC.clear();const x0=tX(r),y0=tY(r),near=[];
 for(const i of ROADS){const d=Math.abs(tX(i)-x0)+Math.abs(tY(i)-y0);if(d>=2&&d<=7&&!PLZ[i])near.push(i)}const out=[[x0+.5,y0+.5]];for(let j=0;j<5&&near.length;j++){const i=near.splice((hsh(p.id*7+j,day*31+blk)*near.length)|0,1)[0];out.push([tX(i)+.5,tY(i)+.5])}STROLLC.set(k,out);return out}
{const o=targetOf;targetOf=function(p,g){const t=o.apply(this,arguments);try{if(t&&typeof t.key==='string'&&/^st\d+$/.test(t.key)&&!t.roam&&t.tile&&!PLZ[ix(t.tile[0],t.tile[1])]){const day=Math.floor(g/24),r=ix(t.tile[0],t.tile[1]);return Object.assign({},t,{roam:strollPts(p,r,day,+t.key.slice(2)),anim:null,stroll:1})}}catch(e){}return t}}
