let CHP={k:''};const SVC=[[9,10.25],[10.75,12],[17.5,18.75]];
function churchPlan(day,o){const k=day+':'+S.p.length+':'+S.b.length;if(CHP.k===k)return CHP;const c=churchOf(),go=[];if(c)for(const p of S.p){let r=null;try{r=o(p,day*24+10)}catch(e){}if(r)go.push(p)}
 const cap=c?Math.round(meetCap(c)):0,fams=new Map();for(const p of go){const f=p.fam||p.id;if(!fams.has(f))fams.set(f,[]);fams.get(f).push(p)}
 const occ=SVC.map(()=>0),as=new Map(),wq=SVC.map(()=>0),wcap=Math.max(3,Math.ceil(cap*.25));const fl=[...fams.values()].sort((a,b2)=>hsh(a[0].fam||a[0].id,day)-hsh(b2[0].fam||b2[0].id,day));
 for(const f of fl){const si=occ.findIndex((v,i)=>v+f.length<=cap&&(i<2||occ[0]+occ[1]>=cap*1.6));if(si<0)continue;occ[si]+=f.length;for(const p of f){const w=wq[si]<wcap&&hsh(p.id,day+2)<.5;if(w)wq[si]++;as.set(p.id,{si,w})}}
 CHP={k,as,occ,c};return CHP}
{const o=churchGoer;churchGoer=function(p,g){const h=g%24,dow=Math.floor(g/24)%7;if(dow!==6||h>=16.9&&o(p,g))return o(p,g);const day=Math.floor(g/24),P=churchPlan(day,o),a=P.as.get(p.id);if(!a||!P.c)return null;
 const[t0,t1]=SVC[a.si];if(h>=t0&&h<t1)return{key:'k'+P.c.id,tile:P.c.ent,hide:true};if(a.w&&h>=t0-.35&&h<t0)return{key:'kw'+P.c.id,tile:P.c.ent,anim:'chat',roam:qSpots(P.c)};return null}}
