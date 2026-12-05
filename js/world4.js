function drawPlay(c,P,t){const SN=SNO();pf(c,[P(-.95,-.95,0),P(.95,-.95,0),P(.95,.95,0),P(-.95,.95,0)],SN?'#e8edf5':'#c9b48a',false);
 const sb=[P(.1,.1,0),P(.8,.1,0),P(.8,.8,0),P(.1,.8,0)];pf(c,sb,SN?'#f4f8fd':'#ecd9a0');box(c,P,.05,.05,.85,.12,0,3,'#a8784e','#8a5a38','#7a4b2e');
 const a=P(-.8,-.7,0),b=P(-.8,.1,0);for(const q of[a,b]){ln(c,q,[q[0],q[1]-24],OUT,LW*2.4);ln(c,q,[q[0],q[1]-24],'#7a4b2e',LW*1.2)}ln(c,[a[0],a[1]-24],[b[0],b[1]-24],'#7a4b2e',LW*1.6);
 const sw=Math.sin(t*2)*4,m=lerp(a,b,.5);ln(c,[m[0],m[1]-24],[m[0]+sw,m[1]-8],OUT,LW*.7);box(c,isoP(m[0]+sw,m[1]-8),-.08,-.06,.08,.06,0,1.5,'#c4442e','#a8342e','#8a2a26');
 const w0=P(.3,-.6,0),w1=P(.8,-.25,0),tl=Math.sin(t*1.5)*4;ln(c,[w0[0],w0[1]-6-tl],[w1[0],w1[1]-6+tl],OUT,LW*2.4);ln(c,[w0[0],w0[1]-6-tl],[w1[0],w1[1]-6+tl],'#2f6f8f',LW*1.4);const wm=lerp(w0,w1,.5);pf(c,[[wm[0]-3,wm[1]],[wm[0]+3,wm[1]],[wm[0],wm[1]-6]],'#7a4b2e')}
