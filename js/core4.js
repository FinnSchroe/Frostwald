// Lieferketten: Rohstofflager der Gewerbe, Rücklage, Einkauf am Markttag
const invCap=(b,k)=>Math.round(INPUT[b.type][k]*14*(1+.5*upLvl(b,'lager')));
const inpF=b=>1-.15*spz(b,'inp');
function inputAvail(b){const I=INPUT[b.type];if(!I)return 1;if(!b.inv)b.inv={};let a=1;for(const k in I)a=Math.min(a,(b.inv[k]||0)/(I[k]*inpF(b)));return clamp(a,0,1)}
function consume(b){const I=INPUT[b.type],wh=b.wh||0;b.wh=0;if(!I||!wh)return;b.inv=b.inv||{};const fr=Math.min(1,wh/(9*BT[b.type].slots));for(const k in I)b.inv[k]=Math.max(0,(b.inv[k]||0)-I[k]*fr*inpF(b))}
const fundTarget=b=>{const I=INPUT[b.type];if(!I)return 0;let s=0;for(const k in I)s+=invCap(b,k)*RES[k].v*1.25;return Math.round(s)};
function marketBuy(){let local=0,trade=0,miss=0;const want={};
 for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;b.inv=b.inv||{};b.fund=b.fund||0;
  for(const k in I){let def=Math.max(0,invCap(b,k)-(b.inv[k]||0));if(def<.5)continue;want[k]=(want[k]||0)+def;
   const loc=Math.min(def,S.res[k]||0,b.fund/RES[k].v);if(loc>0){b.inv[k]=(b.inv[k]||0)+loc;S.res[k]-=loc;const p=loc*RES[k].v;b.fund-=p;S.pts+=p;local+=p;def-=loc}
   const tr=Math.min(def,b.fund/(RES[k].v*TRADER));if(tr>0){b.inv[k]=(b.inv[k]||0)+tr;const p=tr*RES[k].v*TRADER;b.fund-=p;trade+=p;def-=tr}
   if(def>.5)miss+=def}}
 return{local:Math.round(local),trade:Math.round(trade),miss:Math.round(miss),want}}
function supplyInfo(){const need={};let fund=0,low=0;for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;fund+=b.fund||0;if(inputAvail(b)<1)low++;for(const k in I)need[k]=(need[k]||0)+Math.max(0,invCap(b,k)-((b.inv||{})[k]||0))}return{need,fund:Math.round(fund),low}}

function fixApts(){for(const h of S.b){if(BT[h.type].kind!=='house')continue;const dw=dwellers(h);if(dw.every(p=>p.apt!=null))continue;const cs=aptCaps(h),cnt=cs.map(()=>0),fams={};
 for(const p of dw)(fams[p.fam]=fams[p.fam]||[]).push(p);for(const g of Object.values(fams)){let i=cs.findIndex((c,k)=>cnt[k]+g.length<=c);if(i<0)i=0;for(const p of g){p.apt=i;cnt[i]++}}}
 for(const p of S.p){if(p.apt==null)p.apt=0;if(p.kid&&ageOf(p)>=16)p.kid=false}}

// Treffpunkte heben jeden Tag die Laune, je nach Jahreszeit unterschiedlich stark
function meetBonus(){let s=0;for(const b of S.b){const d=BT[b.type];if(d.kind!=='meet'||d.ground||!built(b))continue;s+=.05*(d.sea||[1,1,1,1])[SEA]}return Math.min(.3,s)}

function fmtP(v){v=Math.round((+v||0)*10)/10;return(LANG==='en'?v.toFixed(1):v.toFixed(1).replace('.',','))}
