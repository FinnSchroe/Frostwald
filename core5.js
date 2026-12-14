function inputAvail(b){const I=INPUT[b.type];if(!I)return 1;if(!b.inv)b.inv={};let a=1;for(const k in I)a=Math.min(a,(b.inv[k]||0)/(I[k]*inpF(b)));return clamp(a,0,1)}
function consume(b){const I=INPUT[b.type],wh=b.wh||0;b.wh=0;if(!I||!wh)return;b.inv=b.inv||{};const fr=Math.min(1,wh/(9*DB(b).slots));for(const k in I)b.inv[k]=Math.max(0,(b.inv[k]||0)-I[k]*fr*inpF(b))}
const fundTarget=b=>{const I=INPUT[b.type];if(!I)return 0;let s=0;for(const k in I)s+=invCap(b,k)*RES[k].v*1.25;return Math.round(s)};
// 6.07: dry=true rechnet nur (für die Schätzung im Marktpanel); save = was die Betriebe gegenüber dem direkten Händlerkauf sparen
function marketBuy(dry){let local=0,trade=0,miss=0,save=0;const want={},res={};
 for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;const inv=dry?{...(b.inv||{})}:(b.inv=b.inv||{});let fund=b.fund||0;
  for(const k in I){let def=Math.max(0,invCap(b,k)-(inv[k]||0));if(def<.5)continue;want[k]=(want[k]||0)+def;const have=(res[k]??(S.res[k]||0));
   const loc=Math.min(def,have,fund/RES[k].v);if(loc>0){inv[k]=(inv[k]||0)+loc;res[k]=have-loc;if(!dry)S.res[k]-=loc;const p=loc*RES[k].v;fund-=p;if(!dry)S.pts+=p;local+=p;save+=loc*RES[k].v*(TRADER_DIRECT-1);def-=loc}
   const tr=Math.min(def,fund/(RES[k].v*TRADER));if(tr>0){inv[k]=(inv[k]||0)+tr;const p=tr*RES[k].v*TRADER;fund-=p;trade+=p;save+=tr*RES[k].v*(TRADER_DIRECT-TRADER);def-=tr}
   if(def>.5)miss+=def}if(!dry)b.fund=fund}
 return{local:Math.round(local),trade:Math.round(trade),miss:Math.round(miss),save:Math.round(save),want}}
// Ohne Markt: Betriebe mit fast leerem Lager bestellen bei fremden Händlern, deutlich teurer (das Geld geht aus dem Dorf)
function traderRestock(){let spent=0,n=0;for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec||inputAvail(b)>=.35)continue;b.inv=b.inv||{};b.fund=b.fund||0;let any=0;
 for(const k in I){const def=Math.max(0,invCap(b,k)-(b.inv[k]||0));const q=Math.min(def,b.fund/(RES[k].v*TRADER_DIRECT));if(q>=.5){b.inv[k]=(b.inv[k]||0)+q;const p=q*RES[k].v*TRADER_DIRECT;b.fund-=p;spent+=p;any=1}}if(any){n++;b.trd=(b.trd||0)+1}}
 if(n)news(`${n} ${n===1?'Betrieb hat':'Betriebe haben'} Rohstoffe direkt bei fremden Händlern bestellt, für ${Math.round(spent)} Punkte. Auf dem Markt wäre es günstiger gewesen.`);return{spent:Math.round(spent),n}}
function supplyInfo(){const need={};let fund=0,low=0;for(const b of S.b){const I=INPUT[b.type];if(!I||!built(b)||b.dec)continue;fund+=b.fund||0;if(inputAvail(b)<1)low++;for(const k in I)need[k]=(need[k]||0)+Math.max(0,invCap(b,k)-((b.inv||{})[k]||0))}return{need,fund:Math.round(fund),low}}

function fixApts(){for(const h of S.b){if(DB(h).kind!=='house')continue;const dw=dwellers(h);if(dw.every(p=>p.apt!=null))continue;const cs=aptCaps(h),cnt=cs.map(()=>0),fams={};
 for(const p of dw)(fams[p.fam]=fams[p.fam]||[]).push(p);for(const g of Object.values(fams)){let i=cs.findIndex((c,k)=>cnt[k]+g.length<=c);if(i<0)i=0;for(const p of g){p.apt=i;cnt[i]++}}}
 for(const p of S.p){if(p.apt==null)p.apt=0;if(p.kid&&ageOf(p)>=16)p.kid=false}}

// Treffpunkte heben jeden Tag die Laune, je nach Jahreszeit unterschiedlich stark
function meetBonus(){let s=0;for(const b of S.b){const d=DB(b);if(d.kind!=='meet'||d.ground||!built(b)||!staffed(b))continue;s+=.05*(d.sea||[1,1,1,1])[SEA]}return Math.min(.3,s)}

function fmtP(v){v=Math.round((+v||0)*10)/10;return(LANG==='en'?v.toFixed(1):v.toFixed(1).replace('.',','))}
