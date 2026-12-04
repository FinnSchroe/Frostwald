// Zusätzliche Details
function houseDecor(c,R,u,b,t,add,L){const v=b.v||0;
 add(.3,()=>{const p=R(2.25,.12,1.22);cyl(c,p[0],p[1],u*.13,u*.18,'#c4583a','#8a3a2a');for(let k=0;k<5;k++){const a=k/5*6.28;el(c,p[0]+Math.cos(a)*u*.12,p[1]-u*.28+Math.sin(a)*u*.06,u*.07,u*.05,SEA===0?'#e85a6a':'#5aa05a',false)}});
 add(1.6,()=>{const p=R(1.45,.45,0);c.fillStyle='#8a5a36';c.beginPath();c.ellipse(p[0],p[1],u*.3,u*.15,0,0,Math.PI);c.lineTo(p[0]-u*.3,p[1]-u*.25);c.ellipse(p[0],p[1]-u*.25,u*.3,u*.15,0,Math.PI,0,true);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke();for(let k=0;k<3;k++){const q=[p[0]-u*.15+k*u*.15,p[1]-u*.3];ln(c,[q[0]-u*.1,q[1]],[q[0]+u*.1,q[1]-u*.08],'#7a4b2e',LW*2.4)}});
 add(.2,()=>{ln(c,R(4.75,0,2.1),R(5.6,0,2.1),'#6a4126',LW*2);for(let k=0;k<3;k++){const q=R(4.9+k*.28,0,2.05);ln(c,q,[q[0],q[1]+u*.1],'#3a3040',LW);if(k!==1){pf(c,[[q[0]-u*.1,q[1]+u*.1],[q[0]+u*.1,q[1]+u*.15],[q[0]+u*.12,q[1]+u*.75],[q[0]-u*.12,q[1]+u*.7]],['#3f6596','#7a4b2e','#b8433a'][(v+k)%3])}}});
 add(0,()=>{const q=[R(0,3.7,2.4),R(0,4.45,2.4),R(0,4.45,2.46),R(0,3.7,2.46)];pf(c,q,'#6a4126');for(let k=0;k<4;k++){const p=R(0,3.8+k*.18,2.46);cyl(c,p[0],p[1],u*.06,u*.16,['#f2ead6','#3e7a52','#c98f2b','#8fb6dd'][k],'#fbfdff')}});
 if(v%2===0)add(4.2+4.4,()=>{const p=R(4.2,4.4,0),s=u/30;c.save();c.translate(p[0],p[1]);c.scale(s,s);el(c,0,-4,11,5,'#7a7480');el(c,9,-7,4.5,4,'#7a7480');pf(c,[[6,-10],[8,-15],[10,-10]],'#7a7480');pf(c,[[10,-10],[12,-15],[13,-9]],'#7a7480');ln(c,[-11,-4],[-15,-1],'#7a7480',3);c.restore()})}
function bedroomDecor(c,R,u,b,t,add,L){
 add(0,()=>{const p=R(0,3.3,2.2);pf(c,[R(0,3.0,1.8),R(0,3.6,1.8),R(0,3.6,2.6),R(0,3.0,2.6)],'#c98f2b');pf(c,[R(0,3.08,1.88),R(0,3.52,1.88),R(0,3.52,2.52),R(0,3.08,2.52)],'#8fb6dd')});
 add(5.6+5.6,()=>{const B=(a,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a,b0,a1,b1,z0,z1,tp,l,rr);B(5.4,5.3,6.5,6.1,0,.9,'#8a5a36','#7a4b2e','#6a4126');B(5.35,5.25,6.55,6.15,.9,.98,'#f2ead6','#e6dcc2','#cfc2a2');const p=R(5.9,5.7,.98);el(c,p[0],p[1],u*.3,u*.12,'#fbfdff');cyl(c,p[0]+u*.35,p[1]-u*.05,u*.08,u*.3,'#fbfdff','#e8ecf2')});
}
function kitchen(c,R,u,b,t,n,add,L){const B=(a,b0,a1,b1,z0,z1,tp,l,rr)=>box(c,R,a,b0,a1,b1,z0,z1,tp,l,rr);
 add(1,()=>{B(.15,.15,2.2,1.2,0,1.0,'#9a94a0','#a6a0ac','#8a8490');B(.25,.2,2.1,1.1,1.0,1.1,'#3a3640','#4a4652','#2e2a34');const f=R(1.15,1.2,.45);c.fillStyle='#2b2238';c.fillRect(f[0]-u*.35,f[1]-u*.35,u*.7,u*.35);c.fillStyle='#ff8a2e';c.beginPath();c.moveTo(f[0]-u*.25,f[1]-u*.02);c.quadraticCurveTo(f[0],f[1]-u*(.4+.06*Math.sin(t*9)),f[0]+u*.25,f[1]-u*.02);c.fill();L.push([f[0],f[1]-u*.15,90,1,'#ffa050']);
  const k=R(.8,.65,1.1);cyl(c,k[0],k[1],u*.2,u*.25,'#3a3640','#5a5662');ln(c,[k[0]+u*.2,k[1]-u*.15],[k[0]+u*.35,k[1]-u*.3],OUT,LW);const s=R(1.6,.65,1.1);cyl(c,s[0],s[1],u*.18,u*.2,'#b87333','#d08a4a');
  for(let i=0;i<3;i++){const q=R(.15,1.3+i*.06,1.6+i*.02);}ln(c,R(.6,.15,3.1),R(.6,.15,2.0),OUT,LW)});
 add(0,()=>{const q=[R(0,1.6,2.0),R(0,3.6,2.0),R(0,3.6,2.06),R(0,1.6,2.06)];pf(c,q,'#6a4126');for(let k=0;k<6;k++){const p=R(0,1.75+k*.32,2.06);if(k%2)cyl(c,p[0],p[1],u*.1,u*.14,'#f2ead6','#3e7a52');else el(c,p[0],p[1]-u*.12,u*.12,u*.12,'#fbfdff')}
  for(let k=0;k<4;k++){const p=R(0,1.8+k*.5,2.9);ln(c,p,[p[0],p[1]+u*.35],'#6a4126',LW);el(c,p[0],p[1]+u*.42,u*.07,u*.12,['#5aa05a','#c98f2b','#8a3a2a','#5aa05a'][k],false)}});
 add(5.6,()=>{for(const[a,b0]of[[2.4,3.7],[3.9,2.9]])ln(c,R(a,b0,0),R(a,b0,.75),OUT,LW*1.8);B(2.3,2.8,4.1,3.8,.75,.87,'#c9a46a','#b08050','#8a6038');const p=R(3.2,3.3,.87);el(c,p[0],p[1],u*.3,u*.14,'#d9b27a');el(c,p[0]+u*.45,p[1]+u*.1,u*.15,u*.07,'#fbfdff')});
 add(4.6,()=>{const p=R(4.6,.5,0);cyl(c,p[0],p[1],u*.3,u*.7,'#9a6a40','#7a4b2e');const q=R(5.2,1.2,0);cyl(c,q[0],q[1],u*.2,u*.35,'#9aa0ad','#5a8cbd')})}
