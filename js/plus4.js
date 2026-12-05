// Winter: Eisbahn mit begrenzten Plätzen, dazu vereinzelt draußen auf dem Eis (je Stelle höchstens 6)
let SKD={k:''};
function skaters(day,we){const k=day+':'+we+':'+S.p.length+':'+S.b.length;if(SKD.k===k)return SKD;const rink=S.b.filter(b=>b.type==='eislauf'&&built(b)&&b.ent),A=iceAreas();
 const pool=S.p.filter(p=>!p.sick&&ageOf(p)>=5&&ageOf(p)<65);const rk=new Map(),wild=new Map();
 const wr=pool.filter(p=>rink.length&&hsh(p.id*3+1,day)<(we?.18:.08)).sort((a,c)=>hsh(a.id*3+1,day)-hsh(c.id*3+1,day));let ri=0;
 for(const m of rink){const cap=Math.round(meetCap(m));for(let q=0;q<cap&&ri<wr.length;q++)rk.set(wr[ri++].id,m)}
 const used=new Map();for(const p of pool){if(rk.has(p.id)||!A.length||hsh(p.id*7+5,day)>=(we?.07:.03))continue;const ai=Math.floor(hsh(day,p.fam||1)*A.length);const n=used.get(ai)||0;if(n>=6)continue;used.set(ai,n+1);wild.set(p.id,A[ai])}
 SKD={k,rk,wild};return SKD}
{const o=targetOf;targetOf=function(p,g){const r=o(p,g);const h=g%24,day=Math.floor(g/24),dow=day%7;
 if(r&&typeof r.key==='string'&&/^m\d/.test(r.key)&&h>=17.5){const M=meetAdmit(day,o,g);if(!M.ok.has(p.id)){const home=byId(p.home);if(home)return{key:'h'+home.id,tile:home.ent||[home.x,home.y],hide:true}}}
 if(SEA!==0||p.sick||badWx(g))return r;const a=ageOf(p);if(a<5||a>=65)return r;
 const free=!r||typeof r.key==='string'&&/^(m\d|play|y\d|h\d)/.test(r.key)&&!(r.skate);if(!free)return r;const we=dow>=5,win=we?h>=13&&h<16.5:h>=16.6&&h<18.4;if(!win)return r;
 const K=skaters(day,we),m=K.rk.get(p.id);if(m)return{key:'m'+m.id,tile:m.ent,skate:m};const ar=K.wild.get(p.id);if(ar)return{key:'ice'+ar.land.join('_'),tile:ar.land,anim:'skate',roam:ar.sp};
 return r}}
