const upName=(t,k)=>{const u=UPN[t];if(!u)return(WUP.find(w=>w[0]===k)||[k,k])[1];return u[{werkzeug:0,lager:1,licht:2,spez:3}[k]]};
const upEff=t=>UPN[t]?UPN[t][4]:null;

const ANIM={kuh:{n:'Kuh',p:40,at:['hof'],good:'Milch',unit:'Kannen',per:2,price:.25,life:[10,14],names:['Liese','Berta','Rosi','Erna','Mira','Flecki','Paula','Hanne']},
 huhn:{n:'Hühnerschar',p:12,at:['hof'],good:'Eier',unit:'',per:6,price:.03,life:[3,5]},
 ziege:{n:'Ziege',p:20,at:['hof','schaefer'],good:'Ziegenmilch',unit:'Kannen',per:1,price:.3,life:[8,12],names:['Zilli','Meckie','Heidi','Lotti']},
 schaf:{n:'Schaf',p:20,at:['schaefer'],good:'Wolle',unit:'Bund',per:.2,price:1.5,life:[6,9],names:['Wolke','Flocke','Bella','Lämmchen']},
 pferd:{n:'Pferd',p:70,at:['hof','post'],good:null,boost:.05,life:[18,25],names:['Max','Fuchs','Hansi','Brauner','Liesl']}};
const BEDL=[['Strohsack',0],['Holzbett',15],['Federbett',35],['Himmelbett',70]];

const SLOTS=[['tapete','Tapete'],['boden','Teppich'],['vorhang','Vorhänge'],['sitz','Sitzecke'],['tisch','Tisch'],['licht','Licht'],['ofen','Ofen'],['musik','Musik'],['schrank','Schrank'],['wand','Wandschmuck'],['glaube','Glaube'],['spiel','Spielecke']];
const INAMES={tapete:['Blümchentapete','Streifentapete','Holzvertäfelung','Damasttapete','Rankentapete'],boden:['Flickenteppich','Läufer','Webteppich','Perserteppich','Blumenteppich'],
 vorhang:['Karogardinen','Spitzengardinen','Leinenvorhänge','Samtvorhänge','Seidenvorhänge'],sitz:['Bauernbank','Biedermeier-Sofa','Ohrenkanapee','Knopfpolster-Sofa','Chaiselongue'],
 tisch:['Bauerntisch','Kirschholztisch','Runder Esstisch','Marmortisch','Teetisch mit Intarsien'],licht:['Kerzenleuchter','Öllampe','Petroleum-Stehlampe','Kristalllüster','Glasperlenlampe'],
 ofen:['Kachelofen','Kanonenofen','Gusseisenofen','Marmorkamin','Majolika-Ofen'],musik:['Zither','Spieluhr','Grammophon','Klavier','Harfe'],
 schrank:['Bauernschrank','Kommode','Bücherregal','Vitrine','Sekretär'],wand:['Kuckucksuhr','Scherenschnitte','Pendeluhr','Ölgemälde','Kunstdruck'],
 sitz2:['Lehnstuhl','Biedermeier-Sessel','Ohrensessel','Knopfpolster-Sessel','Récamiere'],glaube:['Holzkreuz','Herrgottswinkel','Heiligenbild','Hausaltar','Ikone mit Öllampe'],spiel:['Holzpferd','Puppenstube','Holzeisenbahn','Schaukelpferd','Kaufmannsladen']};
const IPRICE={tapete:15,boden:12,vorhang:10,sitz:24,tisch:18,licht:12,ofen:28,musik:30,schrank:26,wand:12,sitz2:22,glaube:12,spiel:16};
// 5.82 (Finn): je Stil drei Ausführungen jedes Stücks. v 0 = das alte Stück (Id unverändert), v 1/2 = Id mit 2/3 dahinter, andere Farben (room.js vpOf)
const VADJ={G:['Tiroler','Friesländer'],B:['Wiener','Dresdner'],M:['Hamburger','Münchner'],H:['Berliner','Pariser'],E:['Darmstädter','Brüsseler']};
const ITEMS={};for(const[sl]of SLOTS)ITEMS[sl]=STYK.flatMap((s,k)=>[0,1,2].map(v=>({id:sl+'_'+s+(v?v+1:''),n:v?INAMES[sl][k]+' '+(v+1):INAMES[sl][k],s,v,p:Math.round(IPRICE[sl]*(1+k*.22))})));
const ITEM={};for(const k in ITEMS)for(const it of ITEMS[k]){it.slot=k;ITEM[it.id]=it}
const DECOR=[
 {id:'tanne',n:'Christbaum mit Kerzen',p:50,b:3,u:0,s:'w',per:1},
 {id:'schneemann',n:'Schneemann-Familie',p:20,b:1,u:0,s:'w',per:1},
 {id:'lichter',n:'Lampions über dem Platz',p:35,b:2,u:4},
 {id:'laternen',n:'Laternen rundherum',p:40,b:2,u:5},
 {id:'bude',n:'Glühweinstand',p:60,b:3,u:6,s:'w',big:1},
 {id:'pavillon',n:'Musikpavillon mit Blaskapelle',p:120,b:4,u:10,big:1},
 {id:'eisfigur',n:'Eisskulptur',p:90,b:3,u:12,s:'w',per:1},
 {id:'karussell',n:'Drehorgel-Karussell',p:200,b:5,u:15,big:1},
 {id:'osterbrunnen',n:'Osterbrunnen',p:30,b:2,u:0,s:1,per:1},
 {id:'blumen',n:'Blumenkübel',p:25,b:1,u:0,s:1},
 {id:'wimpel',n:'Wimpelketten über dem Platz',p:35,b:2,u:4,s:2},
 {id:'schirm',n:'Bank unter dem Sonnenschirm',p:40,b:2,u:6,s:2},
 {id:'erntekrone',n:'Erntekrone am Mast',p:45,b:3,u:5,s:3,per:1},
 {id:'kuerbis',n:'Strohballen mit Kürbissen',p:30,b:2,u:0,s:3,per:1}
];
const FESTS_S=[
 {id:'weihnacht',h:14,n:'Weihnachtsfest',s:0,w:[1,4],p:120,b:22,d:'Christbaum, Krippenspiel und Lebkuchen.'},
 {id:'fastnacht',h:10,n:'Fastnacht',s:0,w:[9,12],p:80,b:16,d:'Verkleidung, Krapfen und Umzug durchs Dorf.'},
 {id:'ostern',h:10,n:'Osterfest',s:1,w:[3,7],p:90,b:18,d:'Eiersuche, Osterfeuer und Festessen.'},
 {id:'maifest',h:12,n:'Maifest',s:1,w:[8,11],p:100,b:18,d:'Der Maibaum wird aufgestellt, alle tanzen.'},
 {id:'johannis',h:14,n:'Sommerfest mit Johannisfeuer',s:2,w:[2,6],p:110,b:20,d:'Ein großes Feuer in der kürzesten Nacht.'},
 {id:'erntedank',h:14,n:'Erntedankfest',s:3,w:[2,6],p:110,b:20,d:'Erntekrone, Kürbisse und ein Festumzug.'},
 {id:'martini',h:8,n:'Martinsumzug',s:3,w:[9,11],p:70,b:14,d:'Laternen, Martinsgans und Lieder.'}
];
const FESTS=[
 {id:'winterfest',sw:0.5,h:6,n:'Winterfest',p:40,b:10,u:4,d:'Punsch, Musik und Schneeballschlacht.'},
 {id:'tanzabend',sw:0.7,h:10,n:'Tanzabend',p:70,b:14,u:9,d:'Die Kapelle spielt, alle tanzen auf dem Platz.'},
 {id:'markt',sw:0.85,h:14,n:'Jahrmarkt',p:110,b:18,u:14,d:'Buden, Drehorgel, Lebkuchen und Bratäpfel für alle.'},
 {id:'lichterfest',sw:1,h:20,n:'Lichterfest',p:160,b:24,u:20,d:'Hunderte Kerzen, Fackeln und ein großes Feuerwerk.'}
];
const STAGES=[[0,'Weiler'],[8,'Dorf'],[18,'Marktflecken'],[32,'Kleinstadt']];
const M_NAMES=['Johann','Friedrich','Wilhelm','Heinrich','Karl','August','Hermann','Georg','Ludwig','Franz','Otto','Ernst','Gustav','Paul','Albert','Emil','Josef','Konrad','Anton','Christian','Hans','Fritz','Max','Kurt','Walter','Richard','Rudolf','Bernhard','Alfred','Oskar','Hugo','Theodor','Eduard','Robert','Julius','Arthur','Erich','Bruno','Gottfried','Martin','Peter','Jakob','Matthias','Alois','Ewald','Reinhold','Gerhard','Leopold','Moritz','Valentin','Kaspar','Clemens','Ferdinand','Erwin'];
const F_NAMES=['Anna','Maria','Bertha','Martha','Emma','Frieda','Elisabeth','Margarethe','Wilhelmine','Luise','Auguste','Clara','Johanna','Ida','Helene','Dorothea','Mathilde','Rosa','Theresa','Agnes','Käthe','Gertrud','Hedwig','Else','Erna','Paula','Lina','Minna','Sophie','Charlotte','Amalie','Franziska','Katharina','Magdalena','Elise','Lotte','Grete','Hildegard','Olga','Emilie','Caroline','Henriette','Babette','Rosalie','Juliane','Adele','Ottilie','Marie','Hanna','Amanda','Josephine','Ilse','Lisette'];
const KM_NAMES=['Fritz','Hans','Max','Kurt','Willi','Walter','Erich','Richard'];
const KF_NAMES=['Else','Gretel','Lene','Käthe','Minna','Hedwig','Lotte','Trude'];
const SURN=['Brandt','Hofmann','Krüger','Lehmann','Wagner','Becker','Schulz','Meier','Vogel','Fuchs','Hartmann','Lange','Winter','Kaiser','Busch','Albers','Seidel','Engel','Roth','Haas','Köhler','Brenner','Wendt','Sauer','Schmidt','Schneider','Zimmermann','Koch','Richter','Wolf','Neumann','Schwarz','Braun','Krause','Peters','Jung','Hahn','Keller','König','Berger','Scholz','Ziegler','Graf','Kühn','Pohl','Thiele','Franke','Kuhn','Pfeiffer','Barth','Kraus','Voigt','Ritter','Böhm','Ebert','Lindner','Riedel','Behrens','Möller','Heinze','Haase','Brückner','Gerlach','Nagel','Rose','Linke','Specht','Reuter','Löffler','Horn','Kolb','Seifert','Ott','Sander','Hesse','Hauser','Witt','Esser','Brunner','Kirchner','Rau','Martens'];
const COATS=['#b8433a','#3f6596','#c98f2b','#3e7a52','#7a5296','#a85f34','#2f4364','#9a4a6d','#3d8494','#6e5038'];
const HATS=['#5a4636','#2b2238','#7a3434','#3f5a7a','#b8433a','#efe6d0','#c98f2b'];
const HAIR=['#3a2a1f','#6b4a2e','#c99a4a','#2b2238','#9a5a32','#d8c08a'];

// Wettkämpfe: Altersgipfel [ab, bis]
const DISC=[{id:'holz',n:'Holzhacken',g:'hackplatz',peak:[24,42],an:'chop'},{id:'lauf',n:'Schlittenrennen',g:'rodelhang',peak:[15,28],an:'play'},
 {id:'eis',n:'Eisstockschießen',g:'stockbahn',peak:[30,58],an:'chat'},{id:'sang',n:'Sängerwettstreit',g:'liederhalle',peak:[20,52],an:'chat'},
 {id:'reit',n:'Pferderennen',g:'rennbahn',peak:[16,38],an:'chat'}];
const DISCK=DISC.map(d=>d.id);
// Dorfnamen: zufällig zusammengesetzt, jedes Dorf bekommt einen eigenen
const VN_PRE=['Tannen','Birken','Eichen','Fichten','Kiefern','Lärchen','Erlen','Linden','Eschen','Ahorn','Hasel','Weiden','Hirsch','Fuchs','Wolfs','Bären','Elch','Reh','Dachs','Biber','Eulen','Raben','Falken','Schnee','Frost','Reif','Eis','Winter','Nebel','Moos','Stein','Fels','Kalt','Silber','Sternen','Mond','Quell','Kranich','Holder','Wacholder'];
const VN_SUF=['tal','feld','hain','grund','bach','brück','heim','ried','berg','rode','brunn','hausen','winkel','hof','höhe','wiesen','see','eck','furt','dorf'];
// Ausgeschlossen: Namen, die an NS-Orte oder -Personen erinnern (Steinhof, Ravensbrück, Kaltenbrunner), dazu echte Städtenamen
const VN_BAD=new Set(['Frostwald','Eisfeld','Steinhof','Rabenbrück','Kaltbrunn','Wolfsheim']);
function vnRandom(used){used=used||new Set();for(let k=0;k<200;k++){const p=VN_PRE[Math.random()*VN_PRE.length|0],s=VN_SUF[Math.random()*VN_SUF.length|0];if(p.toLowerCase()===s||VN_BAD.has(p+s))continue;let n=p+s;const r=Math.random();if(r<.1)n='Ober'+n.toLowerCase();else if(r<.17)n='Unter'+n.toLowerCase();else if(r<.24)n='Alt'+n.toLowerCase();if(!VN_BAD.has(n)&&!used.has(n))return n}return'Neudorf '+(used.size+1)}
const DIRN={nw:'Nordwesten',ne:'Nordosten',sw:'Südwesten',se:'Südosten'},OPP={nw:'se',se:'nw',ne:'sw',sw:'ne'};
const MAXPOP0=300,MAXPOPN=200;

// Rohstoffe: Wert pro Einheit in Punkten, Herkunft
const RES={holz:{n:'Holz',src:'holzf',v:1,c:'#a8784e'},bretter:{n:'Bretter',src:'saege',v:1.5,c:'#d9b27a'},stein:{n:'Stein',src:'steinbruch',v:1.5,c:'#9aa0ad'},ziegel:{n:'Ziegel',src:'toepfer',v:2,c:'#c4583a'},eisen:{n:'Eisen',src:'schmiede',v:3,c:'#5a6170'},
 kohle:{n:'Kohle',src:'koehler',v:1.2,c:'#3a3640'},mehl:{n:'Mehl',src:'muehle',v:1,c:'#c9b28a'},wolle:{n:'Wolle',src:'schaefer',v:1.2,c:'#9a8a9a'},honig:{n:'Honig',src:'imker',v:1.5,c:'#d9a32b'},papier:{n:'Papier',src:'papiermuehle',v:1.5,c:'#8fa0b0'}};
const RESK=Object.keys(RES);
const RCOST={villa:{holz:10,bretter:10},kindergarten:{holz:15},pfarrhaus:{stein:20},fischerei:{holz:20,bretter:10},bootsbauer:{bretter:15},leuchtturm:{stein:40},hafenschenke:{holz:15},unterstand:{holz:10},ackerhof:{holz:15},fachwerk:{holz:10,bretter:15},gutshaus:{stein:40,bretter:25,ziegel:20},muehle:{holz:15},baecker:{holz:10},koehler:{holz:10},schaefer:{holz:15},abriss:{bretter:10},
 schmiede:{holz:20},saege:{holz:20},schreiner:{holz:15,bretter:10},toepfer:{holz:15},kraemer:{bretter:20},kontor:{bretter:15},steinbruch:{holz:20,bretter:10},brauerei:{bretter:25,stein:20},
 weberei:{bretter:30},schule:{holz:10,bretter:20},arzt:{bretter:15,stein:10},apotheke:{stein:20,ziegel:10},post:{stein:40,bretter:30,eisen:10},zeitung:{bretter:20,eisen:10},papiermuehle:{holz:15,bretter:10},
 eislauf:{holz:15},biergarten:{holz:15,bretter:10},tanzsaal:{bretter:30},kirche:{stein:80,bretter:30,ziegel:20},hackplatz:{holz:20},rodelhang:{holz:10},stockbahn:{bretter:20},liederhalle:{bretter:25,ziegel:10}};

// Was Gewerbe für ihre Arbeit brauchen: Einheiten pro voll besetztem Arbeitstag
const INPUT={raeucherei:{holz:1.5},bootsbauer:{bretter:2},baecker:{mehl:2},brauerei:{mehl:3,holz:2},schreiner:{bretter:1.5},saege:{holz:4},koehler:{holz:2},schmiede:{kohle:2},weberei:{wolle:4},toepfer:{holz:2},zeitung:{papier:1.5},papiermuehle:{holz:2},apotheke:{honig:2},kraemer:{mehl:1,honig:1},schule:{papier:1}};
const TRADER=1.6,TRADER_DIRECT=2.1;

// Feldfrüchte: Aussaat in welchen Jahreszeiten, Wachstumswochen (ohne Winter), Ertrag in Zentnern
const CROPS={kartoffel:{n:'Kartoffeln',sow:[1],grow:14,y:60,leaf:'#5f9a46',ripe:'#c9b36a',d:'Im Frühling legen, im Spätsommer ernten. Viel Ertrag.'},
 roggen:{n:'Roggen',sow:[3],grow:20,y:45,leaf:'#8cc060',ripe:'#e2c25a',d:'Im Herbst säen, überwintert, im Sommer ernten.'},
 kohl:{n:'Kohl',sow:[1,2],grow:11,y:40,leaf:'#6aa08c',ripe:'#8cc0a8',d:'Frühling oder Sommer pflanzen, wächst schnell.'},
 rueben:{n:'Rüben',sow:[1],grow:16,y:50,leaf:'#5f9a46',ripe:'#b85a6a',d:'Im Frühling säen, im Herbst ernten.'}};
const FSTEP=[['Brach',18,'pflügen'],['Gepflügt',9,'säen'],['Wächst',0,''],['Reif',27,'ernten']];
// Jahreszeiten-Deko für Häuser: einmal kaufen, taucht jedes Jahr in ihrer Jahreszeit wieder auf
const HDECO=[
 {id:'lichter',s:0,sl:0,n:'Laternenkette',p:30,d:'Kleine Kerzenlaternen unter dem Dach, abends leuchten sie.'},{id:'adventskranz',s:0,sl:1,n:'Türkranz mit Kerzen',p:15,d:'Tannengrün mit roter Schleife.'},{id:'christbaum',s:0,sl:2,n:'Weihnachtsbaum',p:35,d:'Ein geschmückter Baum vor dem Haus.'},{id:'schneemann',s:0,sl:3,n:'Schneemann',p:10,d:'Mit Karottennase und Hut.'},{id:'winterlaterne',s:0,sl:4,n:'Laternen im Schnee',p:20,d:'Kleine Laternen am Weg.'},
 {id:'wimpel_f',s:1,sl:0,n:'Bänderkette',p:20,d:'Bunte Bänder für den Frühling.'},{id:'maikranz',s:1,sl:1,n:'Blumenkranz',p:15,d:'Frische Blüten an der Wand.'},{id:'osterstrauch',s:1,sl:2,n:'Osterstrauch',p:25,d:'Ein Busch voller bemalter Eier.'},{id:'vogelhaus',s:1,sl:3,n:'Vogelhaus',p:15,d:'Für die ersten Meisen.'},{id:'tulpen',s:1,sl:4,n:'Tulpenbeet',p:20,d:'Rot und gelb vor dem Haus.'},
 {id:'wimpel_s',s:2,sl:0,n:'Wimpelkette',p:20,d:'Sommerfest-Wimpel unter dem Dach.'},{id:'rosen',s:2,sl:1,n:'Kletterrosen',p:25,d:'Rosen ranken an der Wand.'},{id:'rosenbogen',s:2,sl:2,n:'Gartenlaube',p:40,d:'Ein kleiner Bogen mit Bank.'},{id:'gartenbank',s:2,sl:3,n:'Gartenbank',p:20,d:'Für laue Abende.'},{id:'sonnenblumen',s:2,sl:4,n:'Sonnenblumen',p:15,d:'Größer als die Kinder.'},
 {id:'laub',s:3,sl:0,n:'Laubgirlande',p:20,d:'Bunte Blätter unter dem Dach.'},{id:'erntekranz',s:3,sl:1,n:'Erntekranz',p:15,d:'Ähren und Hagebutten an der Tür.'},{id:'vogelscheuche',s:3,sl:2,n:'Vogelscheuche',p:25,d:'Mit Strohhut und Flickenjacke.'},{id:'kuerbisse',s:3,sl:3,n:'Kürbisse',p:15,d:'Ein Haufen Kürbisse.'},{id:'martinslaterne',s:3,sl:4,n:'Martinslaternen',p:20,d:'Papierlaternen an einer Stange.'}];
const EAVE={villa:[-.85,-.75,.85,.3,42],kate:[-.65,-.55,.65,.55,24],bauernhaus:[-.85,-.6,.75,.6,38],fachwerk:[-.72,-.62,.72,.62,44],gutshaus:[-1.25,-1.15,1.25,1.15,48]};
