// Klo: Kate und Bauernhaus brauchen das Klohäuschen. Landvilla, Fachwerkhaus und Gutshaus haben ein Klo im Haus; neu gebaut stehen sie ohne Häuschen da (b.noKlo),
// ein Gäste-Plumpsklo lässt sich kaufen und wieder abbauen. Wer ausbaut oder ein älteres Haus hat, behält sein Häuschen, darf es aber abbauen.
const INDOOR=new Set(['villa','fachwerk','gutshaus']);
const kloIndoor=h=>!!(h&&INDOOR.has(h.type));
const kloName=(h,lv)=>kloIndoor(h)?(LANG==='en'?'Guest ':'Gäste-')+KLO[lv].n:KLO[lv].n;
const kloPrice=()=>Math.round(25*priceI());
{const o=kloEnsure;kloEnsure=function(h,tree){if(h&&h.noKlo&&kloIndoor(h))return;return o(h,tree)}}
{const o=placeB;placeB=function(type,...a){const b=o(type,...a);try{if(INDOOR.has(type)&&!ghostMovesKlo){b.noKlo=1;if(b.yard){b.yard=b.yard.filter(y=>y.t!=='klohaus');YVER=''}}}catch(e){}return b}}
let ghostMovesKlo=false;
{const o=kloGhostMsg;kloGhostMsg=function(g){if(INDOOR.has(g.type)&&(!g.mv||!kloOf(g.mv)))return'';return o(g)}}
// Ausbau zur Landvilla oder zum Gutshaus: Häuschen bleibt, kein noKlo
function kloNoneHtml(b){const EN=LANG==='en',p=kloPrice();return`<h3>${EN?'Privy':'Abort'}</h3><div class="opt" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${EN?'Indoor toilet':'Klo im Haus'}</b><span>${EN?`The ${tr(DB(b).n)} has its toilet inside. A guest privy in the garden is optional.`:`${DB(b).n} hat das Klo im Haus. Ein Gäste-Plumpsklo im Garten ist freiwillig.`}</span></div><button class="btn light" data-klobuild${S.pts<p?' disabled':''}>${EN?'Guest privy':'Gäste-Plumpsklo'} · ${p}</button></div>`}
document.addEventListener('click',e=>{const x=e.target.closest('[data-klobuild],[data-klorem]');if(!x||window.VISIT)return;e.stopPropagation();const b=byId(roomB),EN=LANG==='en';if(!b||!kloIndoor(b))return;
 if(x.hasAttribute('data-klobuild')){const p=kloPrice();cfAsk(EN?`Build a guest privy for <b>${p}</b> points?`:`Wirklich kaufen?<br><b>Gäste-Plumpsklo</b> · ${p} Punkte`,()=>{const sp=kloSpot(b)||kloSpot(b,true);if(!sp){toast(EN?'No room next to the house.':'Am Haus ist kein Platz dafür.');return}if(!pay(p))return;delete b.noKlo;b.klo=0;const i=ix(sp[0],sp[1]);TREE[i]=0;b.yard=b.yard||[];b.yard.push({t:'klohaus',x:sp[0],y:sp[1]});YVER='';save();rerender()});return}
 cfAsk(EN?'Remove the guest privy? The toilet in the house stays.':'Gäste-Klohäuschen wirklich abbauen? Das Klo im Haus bleibt.',()=>{b.yard=(b.yard||[]).filter(y=>y.t!=='klohaus');YVER='';b.noKlo=1;b.klo=0;save();rerender()})},true);

// ===== 5.89 (Finn): Eigene Einrichtung für jedes Gewerbe =====
// Jedes Gewerbe hat 4 Plätze (Wand rechts, Wand links, zwei Bodenplätze) mit je 2–3 passenden Stücken zur Wahl: 10 Stücke je Gewerbe.
// Pro Platz steht immer nur ein Stück (entweder-oder). Jedes Stück +1 % Leistung; zusammen mit Wänden, Teppich usw. höchstens +4 %.
const GSL=[['WR','Wand rechts','Right wall'],['WL','Wand links','Left wall'],['F1','Ecke vorn','Front corner'],['F2','Seite','Side']];
const GSLP={WR:36,WL:28,F1:32,F2:24};
const GCAT_RAW={
ackerhof:'Erntekranz=kranz:aehre|Bild vom Kornfeld=bild:land|Wandkalender=kalender;Wanduhr=uhr|Zunftschild mit Ähre=zunft:aehre;Kartoffelkorb=korb:kartoffel|Saatkiste=kiste:korn|Milchkanne=kanne;Holzschemel=hocker|Topfgeranie=blume:rot',
hof:'Glückshufeisen=hufeisen|Bild von der Weide=bild:tier|Stallkalender=kalender;Wanduhr=uhr|Kuhglocke an der Wand=glocke;Milchkanne=kanne|Heukorb=korb:heu|Melkschemel=hocker;Futtereimer=eimer:holz|Strohballen=ballen',
schaefer:'Bild mit Schafherde=bild:tier|Zunftschild mit Schaf=zunft:schaf|Wandkalender=kalender;Wanduhr=uhr|Leithammel-Glocke=glocke;Wollkorb=korb:wolle|Wollsack=sack:wolle|Scherschemel=hocker;Wassereimer=eimer:holz|Strohballen=ballen',
holzf:'Zunftschild mit Axt=zunft:axt|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Hirschgeweih=geweih;Holzkorb mit Scheiten=korb:holz|Holzschemel=hocker|Werkzeugkiste=kiste:werkzeug;Eiserner Ofen=ofen|Tannengrün im Krug=blume:tanne',
fischer:'Zunftschild mit Fisch=zunft:fisch|Bild vom See=bild:see|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Fischkorb=korb:fisch|Wassereimer=eimer:holz|Kiste mit Netz=kiste:netz;Holzschemel=hocker|Kleiderständer mit Öljacke=staender',
imker:'Zunftschild mit Biene=zunft:biene|Bild mit Blumenwiese=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Honiggläsern=regal:honig;Honigkorb=korb:honig|Topfblumen für die Bienen=blume:gelb|Holzschemel=hocker;Kiste mit Wachs=kiste:wachs|Gießkanne=giess',
muehle:'Zunftschild mit Mühlrad=zunft:rad|Bild vom Mühlbach=bild:see|Wandkalender=kalender;Wanduhr=uhr|Mehlsieb an der Wand=sieb;Mehlsack=sack:mehl|Kornkorb=korb:korn|Holzschemel=hocker;Mehlkiste=kiste:mehl|Besen=besen',
baecker:'Zunftschild mit Brot=zunft:brot|Bild vom Kornfeld=bild:land|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Gewürzdosen=regal:dosen;Brotkorb=korb:brot|Mehlsack=sack:mehl|Holzschemel=hocker;Besen=besen|Topfgeranie=blume:rot',
koehler:'Zunftschild mit Tanne=zunft:tanne|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Hirschgeweih=geweih;Kohlenkorb=korb:kohle|Kohlensack=sack:kohle|Holzschemel=hocker;Wassereimer=eimer:holz|Besen=besen',
abriss:'Bauplan an der Wand=karte:plan|Zunftschild mit Hammer=zunft:hammer|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Werkzeugkiste=kiste:werkzeug|Kalkeimer=eimer:kalk|Holzschemel=hocker;Ziegelstapel=stapel:ziegel|Besen=besen',
schmiede:'Zunftschild mit Hufeisen=zunft:hufeisen|Bild vom Dorf=bild:dorf|Wandkalender=kalender;Wanduhr=uhr|Glückshufeisen=hufeisen;Kohlenkorb=korb:kohle|Löscheimer=eimer:holz|Wasserfass=fass;Holzschemel=hocker|Werkzeugkiste=kiste:werkzeug',
saege:'Zunftschild mit Sägeblatt=zunft:saege|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Holzkorb mit Scheiten=korb:holz|Werkzeugkiste=kiste:werkzeug|Holzschemel=hocker;Besen=besen|Sack mit Sägemehl=sack:spaene',
schreiner:'Zunftschild mit Hammer=zunft:hammer|Bild vom Wald=bild:wald|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Werkzeugkiste=kiste:werkzeug|Holzkorb mit Scheiten=korb:holz|Holzschemel=hocker;Besen=besen|Topfpflanze=pflanze',
toepfer:'Zunftschild mit Krug=zunft:krug|Bild mit Blumen=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Zierteller an der Wand=teller;Kiste mit Ton=kiste:ton|Wassereimer=eimer:holz|Holzschemel=hocker;Blumen im Tonkrug=blume:rot|Besen=besen',
kontor:'Landkarte=karte:land|Bild mit Segelboot=bild:boot|Wandkalender=kalender;Wanduhr=uhr|Gerahmte Urkunde=urkunde;Globus=globus|Aktenkiste=kiste:papier|Gummibaum=pflanze;Schirmständer=schirm|Geldtruhe=truhe',
kraemer:'Zunftschild mit Waage=zunft:waage|Bild vom Dorf=bild:dorf|Wandkalender=kalender;Wanduhr=uhr|Wandspiegel=spiegel;Apfelkorb=korb:apfel|Kartoffelsack=sack:kartoffel|Eierkorb=korb:eier;Besen=besen|Topfgeranie=blume:rot',
steinbruch:'Zunftschild mit Hammer=zunft:hammer|Bild von den Bergen=bild:berg|Wandkalender=kalender;Wanduhr=uhr|Werkzeugbrett=brett;Werkzeugkiste=kiste:werkzeug|Wassereimer=eimer:holz|Holzschemel=hocker;Wasserfass=fass|Besen=besen',
brauerei:'Zunftschild mit Krug=zunft:krug|Bild von den Feldern=bild:land|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Krügen=regal:kruege;Hopfensack=sack:hopfen|Korb mit Gerste=korb:korn|Holzschemel=hocker;Kleines Fass=fass|Besen=besen',
weberei:'Zunftschild mit Weberschiffchen=zunft:schiffchen|Bild mit Blumen=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Garnbord an der Wand=regal:garn;Wollkorb=korb:wolle|Garnkorb=korb:garn|Holzschemel=hocker;Stoffballen=stapel:stoff|Topfpflanze=pflanze',
pfarrhaus:'Bild von der Kirche=bild:kirche|Kranz an der Wand=kranz:gruen|Wandkalender=kalender;Wanduhr=uhr|Gerahmter Bibelspruch=urkunde;Gummibaum=pflanze|Lilien im Topf=blume:weiss|Holzschemel=hocker;Schirmständer=schirm|Truhe=truhe',
fischerei:'Zunftschild mit Fisch=zunft:fisch|Bild mit Fischerboot=bild:boot|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Fischkorb=korb:fisch|Fass mit Salzheringen=fass|Wassereimer=eimer:holz;Holzschemel=hocker|Kleiderständer mit Öljacke=staender',
raeucherei:'Zunftschild mit Fisch=zunft:fisch|Bild vom See=bild:see|Wandkalender=kalender;Wanduhr=uhr|Wacholderkranz=kranz:gruen;Korb mit Buchenspänen=korb:spaene|Salzfass=fass|Holzschemel=hocker;Wassereimer=eimer:holz|Besen=besen',
bootsbauer:'Bild vom Segelboot=bild:boot|Bootsplan an der Wand=karte:plan|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Werkzeugkiste=kiste:werkzeug|Teerfass=fass:teer|Holzschemel=hocker;Taurolle=rolle|Besen=besen',
flusshafen:'Flusskarte=karte:land|Bild vom Fluss=bild:see|Rettungsring=ring;Wanduhr=uhr|Anker an der Wand=anker;Frachtkiste=kiste:zu|Taurolle=rolle|Wasserfass=fass;Holzschemel=hocker|Besen=besen',
arzt:'Bild von den Bergen=bild:berg|Sehtafel=sehtafel|Wandkalender=kalender;Wanduhr=uhr|Gerahmtes Diplom=urkunde;Gummibaum=pflanze|Schirmständer=schirm|Wartebank=bank;Wäschekorb=korb:waesche|Holzschemel=hocker',
apotheke:'Zunftschild mit Mörser=zunft:moerser|Bild mit Heilkräutern=bild:blume|Wandkalender=kalender;Wanduhr=uhr|Wandbord mit Kräutertöpfen=regal:kraeuter;Kräuterkorb=korb:kraeuter|Gummibaum=pflanze|Holzschemel=hocker;Schirmständer=schirm|Arzneitruhe=truhe',
post:'Schild mit Posthorn=zunft:posthorn|Landkarte=karte:land|Wandkalender=kalender;Wanduhr=uhr|Bild vom Dorf=bild:dorf;Korb mit Briefen=korb:briefe|Postsack=sack:post|Holzschemel=hocker;Schirmständer=schirm|Topfpflanze=pflanze',
jaeger:'Bild vom Wald=bild:wald|Schild mit Jagdhorn=zunft:posthorn|Wandkalender=kalender;Wanduhr=uhr|Rehgeweih=geweih;Munitionskiste=kiste:zu|Holzkorb mit Scheiten=korb:holz|Holzschemel=hocker;Hundenapf=napf|Eiserner Ofen=ofen',
papiermuehle:'Zunftschild mit Feder=zunft:feder|Bild vom Mühlbach=bild:see|Wandkalender=kalender;Wanduhr=uhr|Gerahmte Meisterurkunde=urkunde;Papierstapel=stapel:papier|Lumpenkorb=korb:lumpen|Holzschemel=hocker;Besen=besen|Wassereimer=eimer:holz',
zeitung:'Gerahmte erste Ausgabe=zeitung|Landkarte=karte:land|Wandkalender=kalender;Wanduhr=uhr|Bild vom Dorf=bild:dorf;Papierstapel=stapel:papier|Korb mit Zeitungen=korb:zeitung|Holzschemel=hocker;Schirmständer=schirm|Gummibaum=pflanze'};
const GCAT={};for(const[t,s]of Object.entries(GCAT_RAW))GCAT[t]=s.split(';').map((g,si)=>g.split('|').map((e,k)=>{const[n,pp]=e.split('='),[pr,par]=pp.split(':');return{id:t+'.'+si+'.'+k,sl:GSL[si][0],n,pr,par:par||'',k}}));
const gItem=id=>{if(!id)return null;const[t,si,k]=id.split('.');return GCAT[t]&&GCAT[t][+si]&&GCAT[t][+si][+k]||null};
const gPrice=x=>Math.round(GSLP[x.sl]*(1+.25*x.k)*priceI());
const gIsWall=x=>x.sl==='WR'||x.sl==='WL';
// Vorschläge, wo ein neues Stück zuerst steht (danach frei verschiebbar). Wand: [x,0] rechte Wand, [0,y] linke Wand.
const GSPOT0={WR:[4.0,2.7],WL:[1.25,2.75],F1:[5.45,4.45],F2:[5.5,3.15]};
const GSPOT={imker:{WR:[.8,2.0]},kraemer:{WR:[.8,2.0]},apotheke:{WR:[.8,2.0]},zeitung:{WR:[.8,2.0]},toepfer:{WR:[.8,2.0]},raeucherei:{WR:[.75,2.8],F2:[5.5,4.0],F1:[4.4,4.55]},jaeger:{WR:[.8,2.0],WL:[2.9,1.95]},
 pfarrhaus:{WR:[5.0,2.75],F1:[5.45,1.6],F2:[5.5,2.5]},post:{WR:[4.6,2.7]},kontor:{WR:[4.6,2.7]},holzf:{F2:[5.4,1.7]},arzt:{F1:[5.5,3.4],F2:[2.6,4.65]}};
const gSpot=(b,sl)=>(GSPOT[b.type]&&GSPOT[b.type][sl])||GSPOT0[sl];
const GZ={zunft:2.45,uhr:2.6,kalender:2.15,bild:2.2,kranz:2.25,glocke:2.35,hufeisen:2.35,geweih:2.3,ring:2.2,anker:2.25,regal:2.05,sieb:2.2,brett:2.05,teller:2.25,spiegel:2.15,urkunde:2.2,karte:2.2,sehtafel:2.05,zeitung:2.2};
const gZ=x=>GZ[x.pr]||2.2;
let GPREV=null,GHIT=[],GDRAG=null;
const gOwn=b=>b.wf||{};
function gCount(b){return Object.keys(gOwn(b)).filter(id=>gItem(id)).length}
function gAuto(b,x){const W=gOwn(b),occ=Object.entries(W).filter(([id])=>{const y=gItem(id);return y&&gIsWall(y)===gIsWall(x)}).map(e=>e[1]);
 const C=gIsWall(x)?[[gSpot(b,'WR')[0],0],[0,gSpot(b,'WL')[0]],[4.9,0],[0,1.9],[.8,0],[0,.7],[5.4,0],[3.6,0]]:[gSpot(b,'F1'),gSpot(b,'F2'),[4.4,4.6],[2.6,4.65],[5.4,1.7],[1.4,4.7],[3.4,4.7]];
 for(const c of C)if(!occ.some(o=>Math.hypot(o[0]-c[0],o[1]-c[1])<.8))return[...c];return[...C[0]]}
function gWall(c,R,u,side,pos,z,fn){const o=side==='R'?R(pos,.02,z):R(.02,pos,z),a=side==='R'?R(pos+1,.02,z):R(.02,pos-1,z),v=side==='R'?R(pos,.02,z+1):R(.02,pos,z+1);
 c.save();c.translate(o[0],o[1]);c.transform(a[0]-o[0],a[1]-o[1],o[0]-v[0],o[1]-v[1],0,0);const lw=LW/Math.hypot(a[0]-o[0],a[1]-o[1]);c.lineJoin='round';c.lineCap='round';fn(c,lw);c.restore()}
const gR=(c,x,y,w,h,f,lw)=>{c.beginPath();c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
const gE=(c,x,y,rx,ry,f,lw,st)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=st||OUT;c.lineWidth=lw;c.stroke()}};
const gL=(c,pts,col,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=lw;c.stroke()};
const gP=(c,pts,f,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=OUT;c.lineWidth=lw;c.stroke()}};
function gEmblem(c,k,lw,s){c.save();c.scale(s,s);const L1=lw/s;switch(k){
 case'aehre':gL(c,[[0,.3],[0,-.3]],'#a8784e',L1*1.4);for(let i=0;i<4;i++){gE(c,-.07,-.22+i*.12,.06,.035,'#e0b040',L1*.6);gE(c,.07,-.16+i*.12,.06,.035,'#e0b040',L1*.6)}break;
 case'schaf':gE(c,0,0,.25,.16,'#f6f0e6',L1);gE(c,.24,-.05,.08,.07,'#3a3640',L1*.6);gL(c,[[-.12,.15],[-.12,.27]],OUT,L1);gL(c,[[.1,.15],[.1,.27]],OUT,L1);break;
 case'axt':gL(c,[[-.2,.25],[.18,-.2]],'#a8784e',L1*2);gP(c,[[.06,-.28],[.28,-.1],[.2,-.02],[.06,-.14]],'#9aa0ad',L1);break;
 case'fisch':gE(c,-.04,0,.22,.1,'#9aa8b8',L1);gP(c,[[.16,0],[.3,-.1],[.3,.1]],'#9aa8b8',L1);gE(c,-.16,-.02,.02,.02,OUT);break;
 case'biene':gE(c,0,0,.2,.13,'#e3a32b',L1);for(const x of[-.06,.06])gL(c,[[x,-.12],[x,.12]],'#3a3040',L1*1.4);gE(c,-.04,-.16,.1,.06,'rgba(230,240,255,.9)',L1*.6);gE(c,.08,-.16,.1,.06,'rgba(230,240,255,.9)',L1*.6);break;
 case'rad':gE(c,0,0,.25,.25,null,L1*1.6);for(let i=0;i<6;i++){const a=i*Math.PI/3;gL(c,[[0,0],[Math.cos(a)*.25,Math.sin(a)*.25]],OUT,L1)}break;
 case'saege':gE(c,0,0,.22,.22,'#c9ccd6',L1);for(let i=0;i<12;i++){const a=i*Math.PI/6;gP(c,[[Math.cos(a)*.22,Math.sin(a)*.22],[Math.cos(a+.2)*.3,Math.sin(a+.2)*.3],[Math.cos(a+.45)*.22,Math.sin(a+.45)*.22]],'#c9ccd6',L1*.5)}gE(c,0,0,.05,.05,'#5a5662');break;
 case'brot':gE(c,0,0,.26,.14,'#c98a4a',L1);for(const x of[-.1,0,.1])gL(c,[[x-.04,-.08],[x+.04,.06]],'#8a5a2a',L1);break;
 case'tanne':gP(c,[[0,-.3],[.22,.18],[-.22,.18]],'#3e6a3a',L1);gR(c,-.04,.18,.08,.1,'#7a4b2e',L1);break;
 case'hammer':gL(c,[[-.18,.26],[.12,-.12]],'#a8784e',L1*2);gP(c,[[.02,-.26],[.28,-.02],[.2,.06],[-.06,-.18]],'#5a5662',L1);break;
 case'krug':gP(c,[[-.14,-.2],[.12,-.2],[.15,.22],[-.17,.22]],'#c9a84a',L1);gL(c,[[.13,-.12],[.26,-.08],[.24,.1],[.14,.12]],OUT,L1*1.4);gE(c,-.01,-.2,.13,.04,'#fbfdff',L1*.6);break;
 case'hufeisen':c.beginPath();c.arc(0,0,.2,Math.PI*.15,Math.PI*.85,true);c.strokeStyle='#5a5662';c.lineWidth=L1*2.2;c.stroke();break;
 case'waage':gL(c,[[0,-.25],[0,.2]],OUT,L1*1.4);gL(c,[[-.25,-.18],[.25,-.18]],OUT,L1*1.4);gE(c,-.22,.0,.1,.04,'#c98f2b',L1*.6);gE(c,.22,.0,.1,.04,'#c98f2b',L1*.6);gL(c,[[-.25,-.18],[-.22,0]],OUT,L1*.6);gL(c,[[.25,-.18],[.22,0]],OUT,L1*.6);gR(c,-.1,.2,.2,.05,'#5a5662',L1*.6);break;
 case'schiffchen':gP(c,[[-.3,0],[-.1,-.08],[.1,-.08],[.3,0],[.1,.08],[-.1,.08]],'#a8784e',L1);gE(c,0,0,.07,.03,'#b8433a',L1*.6);break;
 case'posthorn':c.beginPath();c.arc(-.02,0,.16,0,Math.PI*2);c.strokeStyle='#e0b040';c.lineWidth=L1*1.6;c.stroke();gP(c,[[.14,-.02],[.3,-.12],[.3,.08]],'#e0b040',L1);break;
 case'moerser':gP(c,[[-.2,-.05],[.2,-.05],[.12,.2],[-.12,.2]],'#e8e0d0',L1);gL(c,[[.02,-.02],[.18,-.28]],'#a8784e',L1*2);break;
 case'feder':gP(c,[[-.2,.25],[.05,-.05],[.22,-.28],[.12,0]],'#f6f0e6',L1);gL(c,[[-.2,.25],[.15,-.15]],OUT,L1*.6);break}
 c.restore()}
function gPicture(c,k,lw){const W=.36,H=.27;gR(c,-W-.06,-H-.06,2*W+.12,2*H+.12,'#8a5a36',lw);
 const sky=k==='see'||k==='boot'?'#b8d4ee':'#cfe0f2';gR(c,-W,-H,2*W,2*H,sky,lw*.6);c.save();c.beginPath();c.rect(-W,-H,2*W,2*H);c.clip();
 if(k==='land'){gP(c,[[-W,.05],[0,-.05],[W,.08],[W,H],[-W,H]],'#e0c060');for(let i=0;i<6;i++)gL(c,[[-W+i*.14,H],[-W+.1+i*.14,.04]],'rgba(150,110,40,.5)',lw*.6);gE(c,.22,-.15,.06,.06,'#ffd56a')}
 else if(k==='see'||k==='boot'){gP(c,[[-W,-.05],[-.1,-.16],[.12,-.06],[W,-.12],[W,.02],[-W,.02]],'#8fb08a');gR(c,-W,.02,2*W,H,'#4a7ab0');if(k==='boot'){gP(c,[[-.16,.08],[.16,.08],[.1,.16],[-.1,.16]],'#7a4b2e',lw*.6);gL(c,[[0,.08],[0,-.18]],OUT,lw*.6);gP(c,[[.01,-.18],[.14,.04],[.01,.04]],'#f6f0e6',lw*.5)}}
 else if(k==='wald'){gR(c,-W,.08,2*W,H,'#e8eef6');for(let i=0;i<5;i++){const x=-W+.08+i*.16,h=.2+(i%2)*.08;gP(c,[[x,.12-h],[x+.08,.12],[x-.08,.12]],'#3e6a3a')}}
 else if(k==='blume'){gR(c,-W,.0,2*W,H,'#7aa85a');for(let i=0;i<9;i++)gE(c,-W+.06+i*.08,.05+(i%3)*.06,.03,.03,['#e05a6a','#f0d040','#fbfdff','#a070c0'][i%4])}
 else if(k==='berg'){gP(c,[[-W,.15],[-.15,-.15],[0,.02],[.18,-.2],[W,.1],[W,H],[-W,H]],'#8a90a0');gP(c,[[-.2,-.1],[-.15,-.15],[-.1,-.1]],'#fbfdff');gP(c,[[.13,-.14],[.18,-.2],[.23,-.14]],'#fbfdff');gR(c,-W,.12,2*W,H,'#8fb08a')}
 else if(k==='tier'){gR(c,-W,.02,2*W,H,'#8fb08a');for(const[x,y]of[[-.15,.1],[.05,.14],[.2,.08]]){gE(c,x,y,.08,.05,'#f6f0e6',lw*.5);gE(c,x+.08,y-.02,.03,.03,'#3a3640')}}
 else if(k==='kirche'){gR(c,-W,.08,2*W,H,'#e8eef6');gR(c,-.12,-.05,.24,.15,'#f2ead8',lw*.5);gP(c,[[-.15,-.05],[0,-.14],[.15,-.05]],'#8a3a2e',lw*.5);gR(c,.1,-.2,.07,.27,'#f2ead8',lw*.5);gP(c,[[.09,-.2],[.135,-.3],[.18,-.2]],'#8a3a2e',lw*.5)}
 else if(k==='dorf'){gR(c,-W,.08,2*W,H,'#e8eef6');for(const[x,col]of[[-.22,'#b8433a'],[0,'#c9a46a'],[.2,'#8a3a2e']]){gR(c,x-.08,-.02,.16,.12,'#f2ead8',lw*.4);gP(c,[[x-.1,-.02],[x,-.1],[x+.1,-.02]],col,lw*.4)}}
 c.restore()}
function gDrawWall(c,R,u,b,x,side,pos,z){gWall(c,R,u,side,pos,z,(c,lw)=>{const p=x.pr,q=x.par;
 if(p==='bild')gPicture(c,q,lw);
 else if(p==='zunft'){gL(c,[[-.25,-.42],[-.25,-.3]],OUT,lw);gL(c,[[.25,-.42],[.25,-.3]],OUT,lw);gP(c,[[-.32,-.3],[.32,-.3],[.32,.15],[0,.36],[-.32,.15]],'#f2ead8',lw);gP(c,[[-.27,-.25],[.27,-.25],[.27,.12],[0,.3],[-.27,.12]],null,lw*.5);gEmblem(c,q,lw,.85)}
 else if(p==='kalender'){gR(c,-.2,-.3,.4,.55,'#fbfdff',lw);gR(c,-.2,-.3,.4,.12,'#b8433a',lw*.6);for(let r=0;r<4;r++)for(let k=0;k<5;k++)gR(c,-.16+k*.065,-.12+r*.08,.04,.05,'#c9ccd6')}
 else if(p==='uhr'){gE(c,0,0,.24,.24,'#8a5a36',lw);gE(c,0,0,.19,.19,'#fbfdff',lw*.6);for(let i=0;i<12;i++){const a=i*Math.PI/6;gL(c,[[Math.cos(a)*.15,Math.sin(a)*.15],[Math.cos(a)*.17,Math.sin(a)*.17]],OUT,lw*.5)}const hr=gNow()%12,mn=(gNow()%1)*60;const ha=hr/12*6.283-Math.PI/2,ma=mn/60*6.283-Math.PI/2;gL(c,[[0,0],[Math.cos(ha)*.09,Math.sin(ha)*.09]],OUT,lw*1.2);gL(c,[[0,0],[Math.cos(ma)*.14,Math.sin(ma)*.14]],OUT,lw*.8)}
 else if(p==='kranz'){c.beginPath();c.arc(0,0,.2,0,6.283);c.strokeStyle=OUT;c.lineWidth=lw*3.6;c.stroke();c.strokeStyle=q==='aehre'?'#d8b048':'#3e6a3a';c.lineWidth=lw*2.4;c.stroke();for(let i=0;i<10;i++){const a=i*.628;gE(c,Math.cos(a)*.2,Math.sin(a)*.2,.03,.03,q==='aehre'?'#b8843a':'#5a8a4a')}gP(c,[[0,.18],[-.1,.32],[-.03,.3],[0,.2],[.03,.3],[.1,.32]],'#b8433a',lw*.6)}
 else if(p==='glocke'){gL(c,[[0,-.35],[0,-.22]],OUT,lw*1.2);gP(c,[[-.1,-.22],[.1,-.22],[.16,.08],[-.16,.08]],'#c9a84a',lw);gE(c,0,.1,.04,.04,'#5a5662',lw*.5)}
 else if(p==='hufeisen'){c.beginPath();c.arc(0,0,.18,Math.PI*.15,Math.PI*.85,true);c.strokeStyle=OUT;c.lineWidth=lw*3;c.stroke();c.strokeStyle='#8a8e9a';c.lineWidth=lw*1.9;c.stroke()}
 else if(p==='geweih'){gP(c,[[-.14,0],[.14,0],[.11,.24],[-.11,.24]],'#7a4b2e',lw);c.strokeStyle='#e8dcc0';c.lineWidth=lw*1.8;for(const s of[-1,1]){c.beginPath();c.moveTo(s*.06,0);c.quadraticCurveTo(s*.3,-.15,s*.26,-.45);c.moveTo(s*.2,-.15);c.lineTo(s*.35,-.2);c.moveTo(s*.25,-.32);c.lineTo(s*.37,-.38);c.stroke()}}
 else if(p==='ring'){c.beginPath();c.arc(0,0,.2,0,6.283);c.strokeStyle=OUT;c.lineWidth=lw*4;c.stroke();for(let i=0;i<8;i++){c.beginPath();c.arc(0,0,.2,i*.785,(i+1)*.785);c.strokeStyle=i%2?'#fbfdff':'#c4442e';c.lineWidth=lw*2.8;c.stroke()}}
 else if(p==='anker'){c.strokeStyle=OUT;c.lineWidth=lw*2.2;const d=()=>{c.beginPath();c.moveTo(0,-.3);c.lineTo(0,.25);c.moveTo(-.14,-.18);c.lineTo(.14,-.18);c.moveTo(-.22,.08);c.quadraticCurveTo(-.18,.3,0,.27);c.quadraticCurveTo(.18,.3,.22,.08);c.stroke()};d();c.strokeStyle='#5a5662';c.lineWidth=lw*1.3;d();gE(c,0,-.34,.05,.05,null,lw*1.4)}
 else if(p==='regal'){gR(c,-.42,.12,.84,.06,'#8a5a36',lw);gL(c,[[-.35,.18],[-.35,.3]],OUT,lw);gL(c,[[.35,.18],[.35,.3]],OUT,lw);const col={honig:['#e3a32b'],dosen:['#b8433a','#3f6596','#c98f2b'],kruege:['#c9a84a','#8a8e9a'],garn:['#b8433a','#3f6596','#c98f2b','#3e7a52'],kraeuter:['#e8e0d0']}[q]||['#c98f2b'];
  for(let i=0;i<5;i++){const x0=-.32+i*.16,cl=col[i%col.length];if(q==='garn')gE(c,x0,.04,.06,.08,cl,lw*.6);else if(q==='kraeuter'){gR(c,x0-.05,-.02,.1,.14,cl,lw*.6);gE(c,x0,-.06,.06,.05,'#5a8a3a',lw*.4)}else{gR(c,x0-.05,-.06,.1,.18,cl,lw*.6);gR(c,x0-.05,-.08,.1,.03,q==='honig'?'#f2ead8':'#5a5662',lw*.4)}}}
 else if(p==='sieb'){gE(c,0,0,.24,.24,'#c9a46a',lw);gE(c,0,0,.19,.19,'#e8e0d0',lw*.6);for(let i=-3;i<=3;i++){gL(c,[[i*.05,-.18],[i*.05,.18]],'rgba(80,60,40,.4)',lw*.4);gL(c,[[-.18,i*.05],[.18,i*.05]],'rgba(80,60,40,.4)',lw*.4)}}
 else if(p==='brett'){gR(c,-.4,-.25,.8,.5,'#a8784e',lw);for(let i=0;i<4;i++){const x0=-.28+i*.19;gL(c,[[x0,-.18],[x0,.12]],'#7a4b2e',lw*1.6);[()=>gR(c,x0-.06,.08,.12,.07,'#5a5662',lw*.5),()=>gP(c,[[x0,.06],[x0+.07,.14],[x0-.07,.14]],'#9aa0ad',lw*.5),()=>gE(c,x0,.12,.05,.05,'#5a5662',lw*.5),()=>gR(c,x0-.02,.05,.04,.12,'#9aa0ad',lw*.5)][i]()}}
 else if(p==='teller'){for(let i=0;i<3;i++){const x0=-.3+i*.3;gE(c,x0,0,.13,.13,'#fbfdff',lw);gE(c,x0,0,.08,.08,null,lw*.4);gE(c,x0,0,.04,.04,['#3f6596','#b8433a','#3e7a52'][i])}}
 else if(p==='spiegel'){gE(c,0,0,.2,.28,'#c9a84a',lw);gE(c,0,0,.16,.24,'#d6e6f2',lw*.5);gL(c,[[-.06,-.12],[.04,-.18]],'rgba(255,255,255,.9)',lw*1.4)}
 else if(p==='urkunde'){gR(c,-.26,-.32,.52,.64,'#5a3424',lw);gR(c,-.21,-.27,.42,.54,'#f6f0dc',lw*.5);for(let i=0;i<5;i++)gL(c,[[-.15,-.16+i*.07],[.15,-.16+i*.07]],'#8a8494',lw*.6);gE(c,.1,.17,.05,.05,'#b8433a',lw*.5)}
 else if(p==='karte'){gR(c,-.42,-.3,.84,.6,q==='plan'?'#dfe8f4':'#efe2c0',lw);if(q==='plan'){for(let i=-3;i<=3;i++)gL(c,[[i*.12,-.28],[i*.12,.28]],'rgba(60,90,150,.25)',lw*.4);gR(c,-.25,-.15,.3,.25,null,lw*.6);gL(c,[[-.25,-.15],[-.1,-.25],[.05,-.15]],OUT,lw*.6);gP(c,[[-.2,.18],[.2,.18],[.3,.06],[-.3,.06]],null,lw*.5)}else{gL(c,[[-.42,-.05],[-.2,.02],[0,-.1],[.2,.05],[.42,0]],'#4a7ab0',lw*2);gP(c,[[-.3,-.25],[-.1,-.2],[-.15,-.1],[-.35,-.15]],'#9ab07a',lw*.4);gP(c,[[.1,.1],[.3,.12],[.28,.25],[.05,.22]],'#9ab07a',lw*.4);gE(c,.2,-.15,.03,.03,'#b8433a')}}
 else if(p==='sehtafel'){gR(c,-.2,-.38,.4,.76,'#fbfdff',lw);[.1,.08,.06,.045,.035,.025].forEach((s,i)=>{const y=-.28+i*.11;for(let k=0;k<i+1;k++){const x0=-(i*s*1.4)/2+k*s*1.4;gR(c,x0-s/2,y,s,s,OUT)}})}
 else if(p==='zeitung'){gR(c,-.28,-.36,.56,.72,'#5a3424',lw);gR(c,-.23,-.31,.46,.62,'#f6f0e6',lw*.5);gR(c,-.18,-.26,.36,.07,'#2b2238');gR(c,-.18,-.14,.16,.14,'#c9ccd6');for(let i=0;i<7;i++)gL(c,[[.02,-.13+i*.03],[.18,-.13+i*.03]],'#8a8494',lw*.5);for(let i=0;i<5;i++)gL(c,[[-.18,.06+i*.04],[.18,.06+i*.04]],'#8a8494',lw*.5)}
})}
