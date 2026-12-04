// ---------- Konstanten & Kataloge (um 1900) ----------
const N=56,HW=32,HH=16; // N = Startgröße der Karte
const DAYMS=86400000,GHMS=DAYMS/336; // 1 echter Tag = 2 Spielwochen
const OUT='#2b2238';
const WD=['Mo','Di','Mi','Do','Fr','Sa','So'];
const STY={G:{n:'Bäuerlich',c:'#b8652e'},B:{n:'Biedermeier',c:'#c08a1e'},M:{n:'Bürgerlich',c:'#2f7f8f'},H:{n:'Gründerzeit',c:'#7a2f3a'},E:{n:'Jugendstil',c:'#6e7f3a'}};
const STYK=['G','B','M','H','E'];
const SEASONS=['Winter','Frühling','Sommer','Herbst'];
const LVL=['','Trampelpfad','Reitweg','Fahrstraße'];
const LVLD=['','Schmaler Fußpfad durch den Schnee.','Breiter Weg, auf dem auch Reiter unterwegs sind.','Gepflasterte Straße für Kutschen und Fuhrwerke.'];

// kind: house | work | meet | deco ; w×h = Grundfläche in Feldern
const BT={
 kate:{n:'Kate',kind:'house',w:2,h:2,cap:3,cost:50,u:0,d:'Kleine Holzkate. Eine Familie zieht ein.'},
 bauernhaus:{n:'Bauernhaus',kind:'house',w:2,h:2,cap:4,cost:100,u:99,start:1,d:'Das alte Bauernhaus, mit dem alles anfing.'},
 fachwerk:{req:['schreiner'],n:'Fachwerkhaus',kind:'house',w:2,h:2,cap:5,cost:140,u:10,d:'Stattliches Fachwerkhaus mit zwei Stockwerken.'},
 gutshaus:{req:['steinbruch', 'fachwerk'],n:'Gutshaus',kind:'house',w:3,h:3,cap:7,cost:420,u:25,d:'Herrschaftliches Gutshaus aus Stein.'},
 hof:{n:'Bauernhof',kind:'work',w:3,h:2,job:['Bauer','Bäuerin'],slots:3,min:1,rate:2.2,cost:120,u:0,out:'fork',d:'Stall und Scheune. Kühe melken, Heu schleppen.'},
 holzf:{n:'Holzfällerhütte',kind:'work',w:2,h:2,job:['Holzfäller','Holzfällerin'],slots:2,min:1,rate:2.2,cost:60,u:0,need:'forest',out:'chop',d:'Fällt Bäume im Wald ringsum. Braucht viel Wald in der Nähe.'},
 fischer:{n:'Fischerhütte',kind:'work',w:2,h:2,job:['Fischer','Fischerin'],slots:2,min:1,rate:2.4,cost:80,u:3,need:'water',out:'fish',d:'Eisfischen am Fluss oder Weiher. Muss am Wasser stehen.'},
 imker:{n:'Imkerei',kind:'work',w:2,h:2,job:['Imker','Imkerin'],slots:1,min:1,rate:2.5,cost:70,u:4,d:'Bienenkörbe unter Stroh. Honig und Wachs.'},
 muehle:{n:'Wassermühle',qual:1,kind:'work',w:2,h:2,job:['Müller','Müllerin'],slots:2,min:1,rate:3.0,cost:170,u:5,need:'water',d:'Das Mühlrad mahlt Korn. Muss am Wasser stehen.'},
 baecker:{req:['muehle'],n:'Bäckerei',kind:'work',w:2,h:2,job:['Bäcker','Bäckerin'],slots:2,min:1,rate:2.8,cost:140,u:6,syn:'muehle',d:'Brot und Brezeln. Mit einer Mühle im Dorf läuft es besser.'},
 koehler:{req:['holzf'],n:'Köhlerei',kind:'work',w:2,h:2,job:['Köhler','Köhlerin'],slots:2,min:1,rate:2.4,cost:100,u:6,need:'forest',out:'chop',d:'Holzkohle aus dem rauchenden Meiler. Braucht Wald.'},
 schaefer:{n:'Schäferei',kind:'work',w:3,h:2,job:['Schäfer','Schäferin'],slots:2,min:1,rate:2.4,cost:130,u:6,out:'fork',d:'Schafe im Pferch, Wolle für das Dorf.'},
 abriss:{req:['saege'],n:'Bautrupp',kind:'work',w:2,h:2,job:['Maurer','Maurerin'],slots:3,min:2,rate:1.6,cost:150,u:8,d:'Solange er arbeitet, kostet Abreißen und Rückbau nur die Hälfte.'},
 schmiede:{req:['koehler'],n:'Schmiede',qual:1,kind:'work',w:2,h:2,job:['Schmied','Schmiedin'],slots:2,min:1,rate:3.0,cost:160,u:8,road:2,syn:'koehler',d:'Hufeisen und Werkzeug. Braucht einen Reitweg, mit Köhlerei besser.'},
 saege:{req:['holzf'],n:'Sägemühle',kind:'work',w:3,h:2,job:['Säger','Sägerin'],slots:4,min:2,rate:3.0,cost:220,u:9,need:'forest',syn:'holzf',d:'Sägt Bretter. Braucht Wald, mit Holzfällern besser.'},
 schreiner:{req:['saege'],n:'Schreinerei',kind:'work',w:2,h:2,job:['Schreiner','Schreinerin'],slots:2,min:1,rate:2.9,cost:160,u:10,syn:'saege',d:'Möbel und Fässer. Mit einer Sägemühle läuft es besser.'},
 toepfer:{n:'Töpferei',kind:'work',w:2,h:2,job:['Töpfer','Töpferin'],slots:2,min:1,rate:2.7,cost:150,u:10,d:'Krüge und Kacheln aus dem Brennofen.'},
 kraemer:{n:'Kramladen',kind:'work',w:2,h:2,job:['Krämer','Krämerin'],slots:2,min:1,rate:3.0,cost:200,u:12,d:'Kaffee, Salz und Petroleum. Je mehr Gewerbe im Dorf, desto besser.'},
 steinbruch:{req:['schmiede'],n:'Steinbruch',kind:'work',w:2,h:2,job:['Steinhauer','Steinhauerin'],slots:4,min:2,rate:3.2,cost:220,u:12,need:'mount',out:'chop',d:'Bricht Stein am Berg. Muss nah am Berg stehen.'},
 brauerei:{req:['muehle'],n:'Brauerei',qual:1,kind:'work',w:3,h:2,job:['Brauer','Brauerin'],slots:4,min:2,rate:3.5,cost:300,u:15,road:2,syn:'muehle',d:'Dunkles Winterbier. Braucht einen Reitweg, mit Mühle besser.'},
 weberei:{req:['schaefer'],n:'Weberei',kind:'work',w:3,h:2,job:['Weber','Weberin'],slots:4,min:2,rate:3.3,cost:300,u:15,syn:'schaefer',d:'Webstühle für Tuch. Mit einer Schäferei besser.'},
 schule:{n:'Dorfschule',kind:'work',w:3,h:2,job:['Lehrer','Lehrerin'],slots:2,min:1,rate:3.4,cost:320,u:10,d:'Kinder ab 2 werden hier betreut und unterrichtet. Nachmittags bildet sie Erwachsene aus.'},
 arzt:{req:['schule'],n:'Arztpraxis',kind:'work',w:2,h:2,job:['Arzt','Ärztin'],slots:1,min:1,rate:2.4,cost:260,u:12,qual:2,d:'Kranke werden schneller gesund, Geburten sind sicherer. Nur mit ausgebildetem Arzt.'},
 apotheke:{req:['arzt'],n:'Apotheke',qual:1,kind:'work',w:2,h:2,job:['Apotheker','Apothekerin'],slots:2,min:1,rate:3.8,cost:340,u:18,d:'Salben und Tinkturen aus Kräutern.'},
 post:{req:['kraemer'],n:'Poststation',qual:1,kind:'work',w:3,h:2,job:['Postillion','Posthalterin'],slots:3,min:2,rate:4.2,cost:520,u:22,road:3,d:'Postkutschen halten hier. Braucht eine Fahrstraße.'},
 dorfplatz:{n:'Dorfplatz',kind:'meet',w:3,h:3,cost:60,u:3,plaza:1,f:.2,c:.03,d:'Mit Brunnen. Hier feiert das Dorf seine Feste.'},
 gasthaus:{n:'Gasthaus',kind:'meet',w:3,h:2,cost:140,u:5,f:.3,c:.04,d:'Abends trifft man sich hier. Es entstehen Freundschaften.'},
 eislauf:{req:['dorfplatz'],n:'Eisweiher',kind:'meet',w:3,h:3,cost:180,u:10,f:.32,c:.07,d:'Schlittschuhlaufen bei Laternenlicht. Gut für Freundschaften und Paare.'},
 tanzsaal:{req:['gasthaus'],n:'Tanzsaal',kind:'meet',w:3,h:2,cost:300,u:14,f:.3,c:.13,d:'Musik und Tanz am Abend. Hier finden sich Paare.'},
 kirche:{req:['dorfplatz'],n:'Dorfkirche',kind:'meet',w:3,h:3,cost:2000,u:18,f:.25,c:.16,d:'Glockengeläut, Hochzeiten und Gemeinschaft.'},
 papiermuehle:{req:['saege'],n:'Papiermühle',kind:'work',w:2,h:2,job:['Papiermacher','Papiermacherin'],slots:2,min:1,rate:2.6,cost:220,u:16,need:'water',d:'Schöpft Papier aus Holzbrei. Muss am Wasser stehen.'},
 zeitung:{req:['kraemer','schule'],n:'Dorfzeitung',kind:'work',w:2,h:2,job:['Redakteur','Redakteurin'],slots:2,min:1,rate:2.6,cost:260,u:20,d:'Druckerpresse und Redaktion. Berichtet über Feste, Wettkämpfe, Neubauten und Klatsch im Dorf.'},
 hackplatz:{req:['holzf'],n:'Hackplatz',kind:'meet',ground:'holz',w:3,h:2,cost:150,u:12,f:.12,c:.02,d:'Hackklötze und Holzstapel. Hier üben die Leute für den Holzhack-Wettkampf.'},
 rodelhang:{n:'Rodelhang',kind:'meet',ground:'lauf',w:3,h:3,cost:170,u:15,f:.15,c:.03,d:'Ein kleiner Hang mit Schlitten. Hier üben die Leute für das Schlittenrennen.'},
 stockbahn:{req:['eislauf'],n:'Eisstockbahn',kind:'meet',ground:'eis',w:3,h:2,cost:200,u:20,f:.15,c:.03,d:'Eine glatte Bahn für Eisstockschießen. Hier wird für den Wettkampf geübt.'},
 liederhalle:{req:['gasthaus'],n:'Liederhalle',kind:'meet',ground:'sang',w:3,h:2,cost:240,u:25,f:.18,c:.05,d:'Der Gesangverein probt hier für den Sängerwettstreit.'},
 koppel:{req:['hof'],n:'Koppel',kind:'deco',w:3,h:2,cost:30,u:0,d:'Weide mit Zaun. Tiere vom Hof oder der Schäferei grasen hier, wenn sie nah genug ist.'},
 laterne:{n:'Laterne',kind:'deco',w:1,h:1,cost:8,u:0,d:'Petroleumlaterne für die langen Nächte.'}
};
const BUILDABLE=['kate','fachwerk','gutshaus','hof','holzf','fischer','imker','muehle','baecker','koehler','schaefer','abriss','schmiede','saege','schreiner','toepfer','kraemer','steinbruch','arzt','brauerei','weberei','schule','apotheke','post','papiermuehle','zeitung','dorfplatz','gasthaus','eislauf','tanzsaal','kirche','hackplatz','rodelhang','stockbahn','liederhalle','koppel','laterne'];
const WORKS=Object.keys(BT).filter(k=>BT[k].kind==='work');
for(const k of WORKS)BT[k].rate/=2;
const QUALS=WORKS.filter(k=>BT[k].qual);
// Jahreszeiten-Faktoren [Winter, Frühling, Sommer, Herbst]
const SEAMUL={hof:[.7,1,1.2,1.4],fischer:[.7,1.1,1.2,1],imker:[.2,1.4,1.5,.8],holzf:[1.2,1,.9,1],koehler:[1.2,1,.9,1],muehle:[.6,1,1,1.4],brauerei:[.9,1,1.3,1.1],schaefer:[.9,1.3,1,1],baecker:[1.1,1,1,1],kraemer:[1.1,1,1,1.1],steinbruch:[.7,1,1.1,1],saege:[1.1,1,.9,1]};
const SUNT=[[8,16.5],[6.3,19.2],[5,21.3],[7,18]];
const WUP=[['werkzeug','Bessere Werkzeuge'],['lager','Lager & Regale'],['licht','Lampen & Fenster']];
const ANIM={kuh:{n:'Kuh',p:40,at:['hof'],good:'Milch',unit:'Kannen',per:2,price:.25,life:[10,14],names:['Liese','Berta','Rosi','Erna','Mira','Flecki','Paula','Hanne']},
 huhn:{n:'Hühnerschar',p:12,at:['hof'],good:'Eier',unit:'',per:6,price:.03,life:[3,5]},
 ziege:{n:'Ziege',p:20,at:['hof','schaefer'],good:'Ziegenmilch',unit:'Kannen',per:1,price:.3,life:[8,12],names:['Zilli','Meckie','Heidi','Lotti']},
 schaf:{n:'Schaf',p:20,at:['schaefer'],good:'Wolle',unit:'Bund',per:.2,price:1.5,life:[6,9],names:['Wolke','Flocke','Bella','Lämmchen']},
 pferd:{n:'Pferd',p:70,at:['hof','post'],good:null,boost:.05,life:[18,25],names:['Max','Fuchs','Hansi','Brauner','Liesl']}};
const BEDL=[['Strohsack',0],['Holzbett',15],['Federbett',35],['Himmelbett',70]];

const SLOTS=[['tapete','Tapete'],['boden','Teppich'],['vorhang','Vorhänge'],['sitz','Sitzecke'],['tisch','Tisch'],['licht','Licht'],['ofen','Ofen'],['musik','Musik'],['schrank','Schrank'],['wand','Wandschmuck']];
const INAMES={tapete:['Blümchentapete','Streifentapete','Holzvertäfelung','Damasttapete','Rankentapete'],boden:['Flickenteppich','Läufer','Webteppich','Perserteppich','Blumenteppich'],
 vorhang:['Karogardinen','Spitzengardinen','Leinenvorhänge','Samtvorhänge','Seidenvorhänge'],sitz:['Ofenbank','Biedermeier-Sofa','Ohrensessel','Knopfpolster-Sofa','Chaiselongue'],
 tisch:['Bauerntisch','Kirschholztisch','Ausziehtisch','Marmortisch','Teetisch mit Intarsien'],licht:['Kerzenleuchter','Öllampe','Petroleum-Stehlampe','Kristalllüster','Glasperlenlampe'],
 ofen:['Kachelofen','Kanonenofen','Gusseisenofen','Marmorkamin','Majolika-Ofen'],musik:['Zither','Spieluhr','Grammophon','Klavier','Harfe'],
 schrank:['Bauernschrank','Kommode','Bücherregal','Vitrine','Sekretär'],wand:['Kuckucksuhr','Scherenschnitte','Pendeluhr','Ölgemälde','Kunstdruck']};
const IPRICE={tapete:15,boden:12,vorhang:10,sitz:24,tisch:18,licht:12,ofen:28,musik:30,schrank:26,wand:12};
const ITEMS={};for(const[sl]of SLOTS)ITEMS[sl]=STYK.map((s,k)=>({id:sl+'_'+s,n:INAMES[sl][k],s,p:Math.round(IPRICE[sl]*(1+k*.22))}));
const ITEM={};for(const k in ITEMS)for(const it of ITEMS[k]){it.slot=k;ITEM[it.id]=it}
const DECOR=[
 {id:'tanne',n:'Christbaum mit Kerzen',p:50,b:3,u:0},
 {id:'schneemann',n:'Schneemann-Familie',p:20,b:1,u:0},
 {id:'lichter',n:'Lampions über dem Platz',p:35,b:2,u:4},
 {id:'laternen',n:'Laternen rundherum',p:40,b:2,u:5},
 {id:'bude',n:'Glühweinstand',p:60,b:3,u:6},
 {id:'pavillon',n:'Musikpavillon mit Blaskapelle',p:120,b:4,u:10},
 {id:'eisfigur',n:'Eisskulptur',p:90,b:3,u:12},
 {id:'karussell',n:'Drehorgel-Karussell',p:200,b:5,u:15}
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
const M_NAMES=['Johann','Friedrich','Wilhelm','Heinrich','Karl','August','Hermann','Georg','Ludwig','Franz','Otto','Ernst','Gustav','Paul','Albert','Emil','Josef','Konrad','Anton','Christian'];
const F_NAMES=['Anna','Maria','Bertha','Martha','Emma','Frieda','Elisabeth','Margarethe','Wilhelmine','Luise','Auguste','Clara','Johanna','Ida','Helene','Dorothea','Mathilde','Rosa','Theresa','Agnes'];
const KM_NAMES=['Fritz','Hans','Max','Kurt','Willi','Walter','Erich','Richard'];
const KF_NAMES=['Else','Gretel','Lene','Käthe','Minna','Hedwig','Lotte','Trude'];
const SURN=['Brandt','Hofmann','Krüger','Lehmann','Wagner','Becker','Schulz','Meier','Vogel','Fuchs','Hartmann','Lange','Winter','Kaiser','Busch','Albers','Seidel','Engel','Roth','Haas','Köhler','Brenner','Wendt','Sauer'];
const COATS=['#b8433a','#3f6596','#c98f2b','#3e7a52','#7a5296','#a85f34','#2f4364','#9a4a6d','#3d8494','#6e5038'];
const HATS=['#5a4636','#2b2238','#7a3434','#3f5a7a','#b8433a','#efe6d0','#c98f2b'];
const HAIR=['#3a2a1f','#6b4a2e','#c99a4a','#2b2238','#9a5a32','#d8c08a'];

// Wettkämpfe: Altersgipfel [ab, bis]
const DISC=[{id:'holz',n:'Holzhacken',g:'hackplatz',peak:[24,42],an:'chop'},{id:'lauf',n:'Schlittenrennen',g:'rodelhang',peak:[15,28],an:'play'},
 {id:'eis',n:'Eisstockschießen',g:'stockbahn',peak:[30,58],an:'chat'},{id:'sang',n:'Sängerwettstreit',g:'liederhalle',peak:[20,52],an:'chat'}];
const DISCK=DISC.map(d=>d.id);
const VNAMES=['Tannenbrück','Birkenau','Eichenried','Schneeberg','Kiefernhain','Hirschgrund','Moosbach','Erlenhof','Fichtenau','Lärchenfeld'];
const DIRN={nw:'Nordwesten',ne:'Nordosten',sw:'Südwesten',se:'Südosten'},OPP={nw:'se',se:'nw',ne:'sw',sw:'ne'};
const MAXPOP0=250,MAXPOPN=150;

// Rohstoffe: Wert pro Einheit in Punkten, Herkunft
const RES={holz:{n:'Holz',src:'holzf',v:1,c:'#a8784e'},bretter:{n:'Bretter',src:'saege',v:1.5,c:'#d9b27a'},stein:{n:'Stein',src:'steinbruch',v:1.5,c:'#9aa0ad'},ziegel:{n:'Ziegel',src:'toepfer',v:2,c:'#c4583a'},eisen:{n:'Eisen',src:'schmiede',v:3,c:'#5a6170'},
 kohle:{n:'Kohle',src:'koehler',v:1.2,c:'#3a3640'},mehl:{n:'Mehl',src:'muehle',v:1,c:'#c9b28a'},wolle:{n:'Wolle',src:'schaefer',v:1.2,c:'#9a8a9a'},honig:{n:'Honig',src:'imker',v:1.5,c:'#d9a32b'},papier:{n:'Papier',src:'papiermuehle',v:1.5,c:'#8fa0b0'}};
const RESK=Object.keys(RES);
const RCOST={fachwerk:{holz:10,bretter:15},gutshaus:{stein:40,bretter:25,ziegel:20},muehle:{holz:15},baecker:{holz:10},koehler:{holz:10},schaefer:{holz:15},abriss:{bretter:10},
 schmiede:{holz:20},saege:{holz:20},schreiner:{holz:15,bretter:10},toepfer:{holz:15},kraemer:{bretter:20},steinbruch:{holz:20,bretter:10},brauerei:{bretter:25,stein:20},
 weberei:{bretter:30},schule:{holz:10,bretter:20},arzt:{bretter:15,stein:10},apotheke:{stein:20,ziegel:10},post:{stein:40,bretter:30,eisen:10},zeitung:{bretter:20,eisen:10},papiermuehle:{holz:15,bretter:10},
 eislauf:{holz:15},tanzsaal:{bretter:30},kirche:{stein:80,bretter:30,ziegel:20},hackplatz:{holz:20},rodelhang:{holz:10},stockbahn:{bretter:20},liederhalle:{bretter:25,ziegel:10}};

// Was Gewerbe für ihre Arbeit brauchen: Einheiten pro voll besetztem Arbeitstag
const INPUT={baecker:{mehl:2},brauerei:{mehl:3,holz:2},schreiner:{bretter:1.5},saege:{holz:4},koehler:{holz:2},schmiede:{kohle:2},weberei:{wolle:4},toepfer:{holz:2},zeitung:{papier:1.5},papiermuehle:{holz:2},apotheke:{honig:2},kraemer:{mehl:1,honig:1},schule:{papier:1}};
const TRADER=1.6;
