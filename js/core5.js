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
