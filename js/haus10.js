function kgGroupOf(b,p){return careGroups(b).find(G=>G&&G.kids.includes(p))}
{const o=doingOf;doingOf=function(p){const r=o(p);try{const a=A.get(p.id);if(!a)return r;const k=String(a.key||''),g=gNow(),hr=g%24,dow=Math.floor(g/24)%7,EN=LANG==='en';
 if(k.startsWith('kg')){const b=byId(+k.slice(2));if(!b||b.type!=='kindergarten')return r;const ph=kgPhase(hr,dow),G=kgGroupOf(b,p),ks=kgKidsHere(b,G).sort((x,y)=>x.id-y.id);
  if(ph==='meal')return EN?'is having lunch at kindergarten':'isst im Kindergarten zu Mittag';
  if(ph==='nap'){const i=Math.max(0,ks.indexOf(p));return i<kgMatN(hr)?(EN?'is napping at kindergarten':'hält im Kindergarten Mittagsschlaf'):(EN?'waits for a mat at kindergarten':'wartet im Kindergarten auf eine Matte')}
  const m=kgAssign(ks,hr).get(p.id);return m?KGTXT[m][EN?1:0]:r}
 if(k[0]==='w'&&a.hide){const b=byId(+k.slice(1));if(b&&b.type==='kindergarten'){const gi=careGroups(b).findIndex(G=>G&&G.t===p);if(gi>=0)return kgTeacher(hr,dow,performance.now()/1000,gi).txt}}}catch(e){}return r}}
function kgRoomDraw(c,R,u,b,t,add,hr,dow,seats,ppl,tch,gi,Tb){const ph=kgPhase(hr,dow),T=performance.now()/1000,TAU=6.2832;let cnt=0;
 const put=(p,x,y,an,mv,pph,hint,dz)=>{const q=R(x,y,0);RHIT.push({p,x:q[0],y:q[1]-u});add(dz!=null?dz:x+y,()=>{PLAYHINT.v=hint||null;try{person(c,p,q[0],q[1],u/13*(p.kid?.85:1),an,t,!!mv,pph||0,true)}finally{PLAYHINT.v=null}});cnt++};
 const kids=[...ppl].sort((a,b2)=>a.id-b2.id);
 if(ph==='meal')kids.slice(0,seats.length).forEach((p,i)=>{const s=seats[i];put(p,s[0],s[1],'sit',0,0,null,s[3])});
 else if(ph==='nap'){const mn=kgMatN(hr);
  for(let k=0;k<mn;k++){const m=KGMAT[k];add(1.05+k*.001,()=>pf(c,[R(m[0]-.4,m[1]-.27,.03),R(m[0]+.4,m[1]-.27,.03),R(m[0]+.4,m[1]+.27,.03),R(m[0]-.4,m[1]+.27,.03)],['#9ec3d8','#b8d4a0','#e8c9a8'][k%3]))}
  kids.forEach((p,i)=>{if(i<mn&&i<KGMAT.length){const m=KGMAT[i],hq=R(m[0]-.24,m[1],.12);RHIT.push({p,x:hq[0],y:hq[1]-u*.2});cnt++;
    add(1.1+i*.001,()=>{box(c,R,m[0]-.12,m[1]-.2,m[0]+.36,m[1]+.2,.03,.13,mix(p.look.c,'#ffffff',.35),mix(p.look.c,'#ffffff',.2),mix(p.look.c,'#000000',.15));const hd=R(m[0]-.24,m[1],.16);el(c,hd[0],hd[1],u*.12,u*.11,'#f2c9a5');c.beginPath();c.ellipse(hd[0],hd[1]-u*.04,u*.13,u*.07,0,Math.PI,0);c.fillStyle=p.look.h;c.fill();
     c.font=`600 ${u*.28}px Fredoka`;c.fillStyle='rgba(255,255,255,.85)';const f=(t*.35+i*.23)%1;c.globalAlpha=1-f;c.fillText('z',hd[0]+u*.2+f*u*.3,hd[1]-u*.3-f*u*.6);c.globalAlpha=1})}
   else{const s=seats[i%seats.length];put(p,s[0],s[1],'sit',0,0,null,s[3])}})}
 else{const as=kgAssign(kids,hr),grp={};for(const p of kids){const n=as.get(p.id)||'draw';(grp[n]=grp[n]||[]).push(p)}
  (grp.draw||[]).forEach((p,j)=>{const s=seats[j%seats.length];put(p,s[0],s[1],'sit',0,0,null,s[3]);const py=s[2]?Tb.y1-.28:Tb.y0+.28,col=['#d9473e','#3f6596','#5f9f46','#e8b84a'][(p.id+j)%4];
   add(Tb.x1+Tb.y1+.01,()=>{pf(c,[R(s[0]-.2,py-.13,Tb.h+.11),R(s[0]+.2,py-.13,Tb.h+.11),R(s[0]+.2,py+.13,Tb.h+.11),R(s[0]-.2,py+.13,Tb.h+.11)],'#fbfdff');const a0=R(s[0]-.1,py,Tb.h+.12),a1=R(s[0]+.08+Math.sin(T*3+j)*.05,py+Math.cos(T*2.3+j)*.06,Tb.h+.12);ln(c,a0,a1,col,LW*1.2)})});
  const bl=grp.blocks||[];if(bl.length){const cx=3.6,cy=5.4,n=1+Math.floor((T%27)/3);add(cx+cy,()=>{for(let k=0;k<n;k++){const z=k*.12,dx=(k%2)*.04;{const cl=['#d9473e','#3f6596','#e8b84a','#5f9f46'][k%4];box(c,R,cx-.1+dx,cy-.1,cx+.1+dx,cy+.1,z,z+.12,cl,mix(cl,'#000000',.15),mix(cl,'#000000',.3))}}});bl.forEach((p,j)=>{const a=j*TAU/bl.length+.6;put(p,cx+Math.cos(a)*.62,cy+Math.sin(a)*.52,'play',0,0,'kg:blocks')})}
  const rg=grp.ring||[];rg.forEach((p,j)=>{const a=T*.45+j*TAU/rg.length;put(p,5.9+Math.cos(a)*.8,5.35+Math.sin(a)*.65,'play',1,T*7+j,'kg:ring')});
  (grp.dolls||[]).forEach((p,j)=>put(p,[7.0,7.65,7.3][j%3],[3.7,3.95,4.5][j%3],'play',0,0,'toy:B'));
  const rl=grp.roll||[];if(rl.length===2){const A0=[1.15,5.0],A1=[1.85,6.4];put(rl[0],A0[0],A0[1],'play',0,0,'kg:roll');put(rl[1],A1[0],A1[1],'play',0,0,'kg:roll');const f=(T/1.8)%2,w=f<1?f:2-f,bx=A0[0]+.15+(A1[0]-A0[0]-.3)*w,by=A0[1]+.25+(A1[1]-A0[1]-.5)*w;add(bx+by,()=>{const q=R(bx,by,.1);el(c,q[0],q[1],u*.1,u*.1,'#d9473e')})}}
 if(tch){const tp=kgTeacher(hr,dow,T,gi);if(!tp.kit)put(tch,tp.x,tp.y,tp.an,tp.mv,tp.ph)}
 return cnt}
// Wer in einer Werkstatt arbeitet, wechselt zwischen zwei Arbeitsplätzen hin und her, statt nur auf der Stelle zu stehen
function workerWalk(i,t,spots,id){if(!spots||spots.length<2)return null;const a=spots[i%spots.length],b=spots[(i+1+id%3)%spots.length];if(a===b)return null;const P=16+(id%5)*2,f=((t+id*3.7)%P)/P;
 if(f<.42)return[a[0],a[1],false];if(f<.5){const u=(f-.42)/.08;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,true]}if(f<.92)return[b[0],b[1],false];const u=(f-.92)/.08;return[b[0]+(a[0]-b[0])*u,b[1]+(a[1]-b[1])*u,true]}
