// Nebenräume
function talSub(c,R,u,b,t,add,L,k,hr){const B=(x0,y0,x1,y1,z0,z1,tp,l,r)=>box(c,R,x0,y0,x1,y1,z0,z1,tp,l,r),fp=(x0,y0,x1,y1,z0,z1)=>{R(x0,y0,z0);R(x1,y1,z1)};
 if(k[0]==='t'&&k[1]==='z'){const n=+k[2],g=gastAt(b).find(q=>q.bed===n),w0=g?talGWhere(g,hr):'',col=['#3f6fb5','#3e7a52','#b5473a','#8a5a9a'][n],P=g&&talGFig(g);if(g)P.wtxt=herbTxt(g,w0);
  const liegt=gastZimmer(c,R,u,b,t,add,g&&{id:gastKey(g),p:P,wh:w0},[1.5,.35],[2.35,2.12,'sit',.2],[1.25,2.3,null]),wh=w0==='bed'&&!liegt?'':w0;
  if(liegt){const q=R(.53,1.9,.64);RHIT.push({p:P,x:q[0],y:q[1]})}
  add(.05,()=>{const m=R(1.95,2.35,.01);el(c,m[0],m[1],u*.95,u*.47,mix(col,'#ffffff',.25));el(c,m[0],m[1],u*.7,u*.34,mix(col,'#ffffff',.55),false)});
  add(.55+3.0,()=>{B(.12,1.0,.95,3.0,0,.36,'#a87a4e','#8a5a36','#6a4126');B(.12,1.0,.95,1.1,.36,.95,'#9a6a40','#8a5a36','#6a4126');B(.12,2.92,.95,3.0,.36,.6,'#9a6a40','#8a5a36','#6a4126');B(.17,1.1,.9,2.92,.36,.5,'#f6f2ea','#e2dccf','#cdc5b5');const w=R(.53,1.36,.56);el(c,w[0],w[1],u*.24,u*.12,'#fbfdff');
   if(wh==='bed'){const h=R(.53,1.42,.64);el(c,h[0],h[1],u*.17,u*.16,'#f2c9a5');c.beginPath();c.ellipse(h[0],h[1]-u*.05,u*.18,u*.11,0,Math.PI,0);c.fillStyle=g.h;c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()}B(.17,1.68,.9,2.9,.5,wh==='bed'?.68:.58,col,mix(col,'#000000',.1),mix(col,'#000000',.28));for(const y of[2.0,2.4])ln(c,R(.17,y,wh==='bed'?.685:.585),R(.9,y,wh==='bed'?.685:.585),mix(col,'#ffffff',.5),LW*1.4);
   if(wh==='bed'){const h=R(.53,1.42,.9),f=(t*.35+n*.3)%1;c.save();c.font=`600 ${u*.32}px Fredoka`;c.fillStyle='#ffffff';c.globalAlpha=1-f;c.fillText('z',h[0]+u*.2+f*u*.25,h[1]-u*.1-f*u*.5);c.restore()}});
  // Waschtisch mit Schüssel und Spiegel, gegenüber Stuhl und Koffer
  add(2.55+.8,()=>{B(2.2,.2,2.85,.75,0,.78,'#a87a4e','#8a5a36','#6a4126');const q=R(2.52,.48,.78);el(c,q[0],q[1]-u*.05,u*.2,u*.09,'#fbfdff');el(c,q[0],q[1]-u*.05,u*.14,u*.055,'#bcd6e8',false);const j=R(2.75,.32,.78);cyl(c,j[0],j[1],u*.06,u*.2,'#fbfdff','#dfe6ee')});
  add(.5+.6,()=>{B(.15,.35,.6,.8,0,.5,'#9a6a40','#7a4b2e','#5a3424');const q=R(.38,.58,.5);cyl(c,q[0],q[1],u*.04,u*.15,'#fbf3dc','#e8dcc0');if(g&&wh!=='bed'||hr>=18&&hr<22){el(c,q[0],q[1]-u*.2,u*.035,u*.06,'#ffd27a',false);L.push([q[0],q[1]-u*.2,45,.7])}});
  add(2.4+2.1,()=>{for(const[a,d]of[[2.15,2.25],[2.55,2.25],[2.55,1.9]])ln(c,R(a,d,0),R(a,d,.42),OUT,LW*1.5);B(2.12,1.87,2.58,2.28,.42,.48,'#a87a4e','#8a5a36','#6a4126')});
  if(g){add(2.3+3.45,()=>{B(1.95,3.05,2.7,3.4,0,.46,g.c,mix(g.c,'#000000',.1),mix(g.c,'#000000',.3));for(const x of[2.12,2.53])ln(c,R(x,3.4,0),R(x,3.4,.46),'#c9a84a',LW*1.3);const q=R(2.33,3.4,.5);c.strokeStyle=OUT;c.lineWidth=LW*1.2;c.beginPath();c.arc(q[0],q[1],u*.09,Math.PI,0);c.stroke()});}
  else add(1e5,()=>{const q=R(1.6,2.6,0);c.font=`600 ${Math.max(9,u*.26)}px Fredoka,sans-serif`;c.fillStyle='rgba(255,255,255,.85)';c.textAlign='center';c.fillText(TLx('Frei','Free'),q[0],q[1]);c.textAlign='left'});return}
 if(k==='tk'){// Küche: gemauerter Herd mit Töpfen, Arbeitstisch, Vorräte
  add(.6+2.5,()=>{B(.12,.9,.95,2.7,0,.9,'#5a5560','#a89a8a','#8a7c6c');B(.08,.86,1.0,2.74,.9,.97,'#4a4652','#3a3640','#2b2834');for(const y of[1.3,2.2]){pf(c,[R(.955,y-.22,.3),R(.955,y+.22,.3),R(.955,y+.22,.66),R(.955,y-.22,.66)],'#2b2230');const f=.6+.3*Math.sin(t*6+y);pf(c,[R(.96,y-.14,.33),R(.96,y+.14,.33),R(.96,y+Math.sin(t*4)*.04,.6)],`rgba(255,${130+50*f|0},50,.95)`,false)}
   for(const[y,r,col]of[[1.3,.2,'#c8743c'],[2.15,.24,'#5a6068']]){const q=R(.54,y,.97);cyl(c,q[0],q[1],u*r,u*.26,col,'#e8c890');for(let j=0;j<3;j++){const f=(t*.45+j/3+y)%1;el(c,q[0]+Math.sin(t+j*2)*u*.06,q[1]-u*(.4+f*.7),u*(.07+f*.09),u*(.06+f*.07),`rgba(250,250,252,${(.5*(1-f)).toFixed(2)})`,false)}}});
  {const q=R(.96,1.8,.45);L.push([q[0],q[1],90,.9,'#ff9a50'])}
  add(.1,()=>{ln(c,R(.02,.9,2.1),R(.02,2.8,2.1),'#3a3640',LW*2.2);[[1.1,.17,'#c8743c'],[1.55,.14,'#8a8f9a'],[1.98,.18,'#c8743c'],[2.45,.13,'#8a8f9a']].forEach(([y,r,col])=>{const q=R(.05,y,2.1);ln(c,q,[q[0],q[1]+u*.25],OUT,LW*1.6);el(c,q[0],q[1]+u*(.25+r),u*r*.8,u*r,col)})});
  add(3.0+2.9,()=>{for(const[a,d]of[[2.1,2.85],[3.75,2.85],[3.75,2.1]])B(a-.05,d-.05,a+.05,d+.05,0,.8,null,'#7a4b2e','#5a3424');B(2.0,2.0,3.85,2.95,.8,.9,'#c9a46a','#a87a4e','#8a5a36');const q=R(2.35,2.35,.9);el(c,q[0],q[1]-u*.05,u*.2,u*.12,'#c98f4a');const w=R(2.95,2.6,.9);pf(c,[R(2.7,2.4,.91),R(3.2,2.4,.91),R(3.2,2.8,.91),R(2.7,2.8,.91)],'#e2c088');el(c,w[0]-u*.06,w[1]-u*.03,u*.13,u*.05,'#a8bccc');for(const[x,y,cl]of[[3.45,2.3,'#e8862e'],[3.6,2.45,'#e8862e'],[3.5,2.65,'#5f9f46'],[3.68,2.7,'#b5473a']]){const p=R(x,y,.9);el(c,p[0],p[1]-u*.05,u*.08,u*.07,cl)}});
  add(4.4+.65,()=>{B(3.6,.12,4.85,.5,0,1.7,'#9a6a40','#7a4b2e','#5a3424');for(const z of[.15,.68,1.2]){pf(c,[R(3.68,.505,z),R(4.77,.505,z),R(4.77,.505,z+.42),R(3.68,.505,z+.42)],'#4a2f20',false);for(let j=0;j<4;j++){const q=R(3.83+j*.27,.51,z+.02);pf(c,[[q[0]-u*.08,q[1]],[q[0]+u*.08,q[1]],[q[0]+u*.08,q[1]-u*.24],[q[0]-u*.08,q[1]-u*.24]],['#e8dcc0','#b5473a','#c98f2b','#6a8f52'][(j+Math.round(z*4))%4])}}});
  for(const[x,y]of[[.45,3.45],[.95,3.55]])add(x+y,()=>{fp(x-.22,y-.2,x+.22,y+.2,0,.6);const q=R(x,y,0);c.beginPath();c.moveTo(q[0]-u*.25,q[1]);c.quadraticCurveTo(q[0]-u*.3,q[1]-u*.42,q[0]-u*.08,q[1]-u*.55);c.lineTo(q[0]+u*.08,q[1]-u*.55);c.quadraticCurveTo(q[0]+u*.3,q[1]-u*.42,q[0]+u*.25,q[1]);c.closePath();c.fillStyle='#d8c49a';c.fill();c.strokeStyle=OUT;c.lineWidth=LW;c.stroke()});
  return}
 // Pferdestall: Boxen mit Stroh, Heuraufe, Tränke. Eins gehört der Station, dazu die Pferde der Reiter und Fuhrleute, die gerade drinnen sitzen (6.89)
 add(.01,()=>pf(c,[R(.05,.05,.01),R(5.45,.05,.01),R(5.45,3.95,.01),R(.05,3.95,.01)],'#d9bd78',false));
 add(.02,()=>{for(let i=0;i<70;i++){const q=R(.2+hsh(i,2)*5.1,.2+hsh(i,5)*3.6,.012),a=hsh(i,8)*3;ln(c,q,[q[0]+Math.cos(a)*u*.16,q[1]+Math.sin(a)*u*.07],i%2?'#b8944a':'#f0d898',LW*.9)}});
 const n=Math.min(3,1+(window.VISIT&&VISIT.nb?talRast(b).length>>1:reiInside(b).filter(v=>v.kind!=='fuss').length)),xs=[.95,2.75,4.55];
 for(const x of[1.8,3.65])add(x+2.6,()=>{B(x-.05,.95,x+.05,2.6,.55,.65,'#a87a4e','#8a5a36','#6a4126');B(x-.05,.95,x+.05,2.6,.95,1.05,'#a87a4e','#8a5a36','#6a4126');for(const y of[1.0,2.55])B(x-.08,y-.08,x+.08,y+.08,0,1.2,'#a87a4e','#8a5a36','#6a4126')});
 xs.forEach((x,i)=>{if(i<n)add(x+1.95,()=>{fp(x-.5,1.5,x+.5,2.0,0,1.4);const q=R(x,1.75,0);animal(c,'pferd',q[0],q[1],u/19,t,i*3+b.id,RMIR?-1:1,false)});});
 add(4.7+.55,()=>{B(3.75,.15,5.3,.5,0,.5,'#8a6a4a','#7a5a3c','#5a4030');pf(c,[R(3.82,.2,.51),R(5.23,.2,.51),R(5.23,.45,.51),R(3.82,.45,.51)],'#7ab0d6',false)});
 add(.95+.6,()=>{B(.25,.15,1.65,.55,0,.45,'#8a5a36','#7a4b2e','#5a3424');const q=R(.95,.35,.5);for(const d of[-.45,-.15,.18,.45])el(c,q[0]+d*u,q[1]+d*u*.5-u*.03,u*.22,u*.16,'#e3c066')});
 add(4.75+3.3,()=>{B(4.3,2.95,5.2,3.45,0,.5,'#e8cc7a','#d2b05c','#b08f42');for(const x of[4.55,4.95])ln(c,R(x,3.455,0),R(x,3.455,.5),'#8a5a30',LW*1.2)});
 add(.6+3.4,()=>{const q=R(.55,3.35,0);cyl(c,q[0],q[1],u*.2,u*.3,'#9a9fac','#7ab0d6');c.strokeStyle=OUT;c.lineWidth=LW*1.2;c.beginPath();c.arc(q[0],q[1]-u*.3,u*.2,Math.PI,0);c.stroke()});
 add(1.35+3.5,()=>{const q=R(1.35,3.45,0);ln(c,q,[q[0]+u*.12,q[1]-u*1.3],OUT,LW*2.6);ln(c,q,[q[0]+u*.12,q[1]-u*1.3],'#a87a4e',LW*1.3);for(const d of[-.1,0,.1])ln(c,[q[0]+u*(.12+d),q[1]-u*1.3],[q[0]+u*(.13+d),q[1]-u*1.62],'#8a8f9a',LW*1.4)})}

// ===== 6.73 (Finn): Kran, Fisch- und Eisgebäude nur direkt am Wasser =====
Object.assign(BT.bootswerft,{need:'coast'});Object.assign(BT.hafenkran,{need:'coast'});Object.assign(BT.fischmarkt,{need:'coast'});Object.assign(BT.stockfischgestell,{need:'coast'});Object.assign(BT.forellenteich,{need:'water'});Object.assign(BT.eiskeller,{need:'water'});
{const o=needTxt;needTxt=function(d){const r=o(d);return S&&S.tal&&d.need==='coast'?r+' · '+TLx('direkt am Meer','right by the sea'):r}}
// Bis 6.90 setzte das Kontor Kran und Fischmarkt selbst: Ältere, die zu weit weg stehen, rücken beim Laden kostenlos ans Meer. Selbst gebaute Häuser bleiben, wo sie sind.
function talShore(){if(!S||!S.tal||window.VISIT||window.TUT)return 0;const a=hafAnchor();let n=0;if(!a)return 0;for(const b of S.b){if(b.type!=='hafenkran'&&b.type!=='fischmarkt'&&b.type!=='bootswerft'||!needOK(b.type,b.x,b.y,b.rot||0))continue;const was=built(b),dn=b.done,du=b.dur,sp=hafSpot(b.type,a,16);if(!sp)continue;moveB(b,sp[0],sp[1],sp[2]);if(was){b.done=now();b.dur=1}else{b.done=dn;b.dur=du}n++;
  news(TLx(`${BT[b.type].n} steht jetzt direkt am Meer.`,`The ${hafN(b.type).toLowerCase()} now stands right by the sea.`))}if(n){TALIMG=null;TALWD=null}return n}
// Auf der Karte der Nordküste liegt das Meer im Dorf als normales Wasser. Ob ein Wasserfeld Meer ist, weiß nur die große Karte.
const talIsSea=(x,y)=>{if(!inMap(x,y)||!TT[ix(x,y)])return false;const X=x+S.tal.ox,Y=y+S.tal.oy;return X>=0&&Y>=0&&X<TALW&&Y<TALH&&talGrid().T[X+Y*TALW]===4};
const talNearSea=(x,y,w,h)=>{for(let j=0;j<h;j++)if(talIsSea(x-1,y+j)||talIsSea(x+w,y+j))return true;for(let i=0;i<w;i++)if(talIsSea(x+i,y-1)||talIsSea(x+i,y+h))return true;return false};
{const o=needOK;needOK=function(type,x,y,rot){if(S&&S.tal&&BT[type]&&BT[type].need==='coast'){const d=DT(type,rot||0);return talNearSea(x,y,d.w,d.h)?'':'Muss direkt am Meer stehen.'}return o.apply(this,arguments)}}

// ===== 6.73 Einmal aufräumen beim Laden =====
// Die erste Wegstation entsteht aus dem Hof der Gründung und behielt dessen zwei Kühe.
function talNoCows(){if(!S||!S.tal)return 0;let n=0;for(const b of S.b)if(b.type==='wegstation'&&b.animals){n+=b.animals.length;delete b.animals}return n}
function talTidy(){try{if(window.VISIT)return;const a=talNoCows(),s=talShore();if(a||s)save()}catch(e){console.error(e)}}
{const o=restore;restore=function(){const r=o.apply(this,arguments);talTidy();return r}}
talTidy();// der erste Spielstand ist schon geladen, bevor tal.js läuft

// ===== 6.74 (Finn): Die Testkarte ist weg =====
// Intern bleibt der Schlüssel 'TEST' als „ohne Gruppe“ (keine erfundenen Nachbarn, kein Brett). Ein schon gegründetes Küstendorf bleibt (meta.tal.ov).
// Neu gründen geht nur in einer echten Gruppe. Tests schalten das mit window.TALDEV=1 frei.
TALTEST.nb.length=0;TALTEST.name=['Ohne Gruppe','No group'];
function gFirst(T){for(const k in T.G)if(k!=='TEST'&&k!=='__solo'&&T.G[k].grp&&T.G[k].grp.real&&!T.G[k].grp.gone)return k;return'TEST'}
{const o=talStore;talStore=function(){const r=o();const T=r[1];if(T.cur==='TEST'){const k=gFirst(T);if(k!=='TEST'){T.cur=k;r[0].tal=T;metaSet(r[0])}}
 if(!r[0].noTest){const m=r[0];m.noTest=1;const X=T.G.TEST;if(X&&X.grp)X.grp.nb=[];const B=m.brett;if(B&&B.mine)for(const q of B.mine)if(!q.done&&!q.back){q.back=1;try{brettGive(q.vid,q.give[0],q.give[1])}catch(e){}}m.tal=T;metaSet(m)}return r}}
{const o=talFound;talFound=function(i){if(talCode()==='TEST'&&!window.TALDEV){toast(TLx('Gründe zuerst eine Gruppe oder tritt mit einem Code bei. Dein Küstendorf gründest du dann dort.','First start a group or join with a code. You found your coastal village there.'));return null}return o(i)}}
{const o=talInfoHtml;talInfoHtml=function(){let h=o();if(talCode()==='TEST'&&!window.TALDEV&&!talOvRaw()){h=h.replace(/<button class="btn"[^>]*data-tal(found|pick)="\d+"[^>]*>[\s\S]*?<\/button>/g,'');if(TALSEL!=null)h=h.replace('</div></div>',`<p class="lt">${TLx('Gründen geht, sobald du in einer Gruppe bist.','You can found a village once you are in a group.')}</p></div></div>`)}return h}}
{const o=brettModal;brettModal=function(){if(!talReal()){modal(`<h1>${TLx('Aushangbrett','Notice board')}</h1><p>${TLx('Das Aushangbrett teilst du mit deiner Gruppe. Tritt einer Gruppe bei oder gründe eine, dann hängen hier die Zettel deiner Mitspieler. Beim Händler kannst du immer verkaufen.','You share the notice board with your group. Join or start a group, then your fellow players’ notes hang here. You can always sell to the trader.')}</p><div class="row"><button class="btn light" data-sello>${TLx('Händler','Trader')}</button><button class="btn light" data-close>${TLx('Fertig','Done')}</button></div>`);return}return o()}}
