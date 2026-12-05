const FWVER='5.14 · 5. Dezember';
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
 bauernhaus:{n:'Bauernhaus',kind:'house',w:2,h:2,cap:4,cost:90,u:0,d:'Gemütliches Bauernhaus für eine Familie bis 4 Personen.'},
 fachwerk:{req:['schreiner'],n:'Fachwerkhaus',kind:'house',w:2,h:2,cap:8,cost:180,u:25,d:'Stattliches Fachwerkhaus mit zwei Wohnungen für je 4 Personen.'},
 gutshaus:{req:['steinbruch', 'fachwerk'],n:'Gutshaus',kind:'house',w:3,h:3,cap:9,cost:420,u:70,d:'Herrschaftliches Gutshaus aus Stein für 9 Personen. Lässt sich in zwei Wohnungen teilen.'},
 ackerhof:{req:['hof'],n:'Ackerhof',kind:'work',w:3,h:2,job:['Ackerbauer','Ackerbäuerin'],slots:4,min:1,rate:2.14,cost:140,u:15,out:'fork',d:'Bestellt die Felder ringsum und lagert die Ernte im Kornspeicher. Solange der Speicher gefüllt ist, kostet das Essen im Dorf weniger.'},
 feld:{req:['ackerhof'],n:'Feld',kind:'deco',w:3,h:3,cost:25,u:0,d:'Ein Acker beim Ackerhof. Wähle, was angebaut wird. Die Leute vom Ackerhof pflügen, säen und ernten.'},
 hof:{n:'Bauernhof',kind:'work',w:3,h:2,job:['Bauer','Bäuerin'],slots:3,min:1,rate:1.96,cost:120,u:0,out:'fork',d:'Stall und Scheune. Kühe melken, Heu schleppen.'},
 holzf:{n:'Holzfällerhütte',kind:'work',w:2,h:2,job:['Holzfäller','Holzfällerin'],slots:2,min:1,rate:2.16,cost:60,u:0,need:'forest',out:'chop',d:'Fällt Bäume im Wald ringsum. Braucht viel Wald in der Nähe.'},
 fischer:{n:'Fischerhütte',kind:'work',w:2,h:2,job:['Fischer','Fischerin'],slots:2,min:1,rate:2.16,cost:80,u:3,need:'water',out:'fish',d:'Eisfischen am Fluss oder Weiher. Muss am Wasser stehen.'},
 imker:{n:'Imkerei',kind:'work',w:2,h:2,job:['Imker','Imkerin'],slots:1,min:1,rate:2.16,cost:70,u:5,d:'Bienenkörbe unter Stroh. Honig und Wachs.'},
 muehle:{n:'Wassermühle',qual:1,kind:'work',w:2,h:2,job:['Müller','Müllerin'],slots:2,min:1,rate:2.36,cost:170,u:8,need:'water',d:'Das Mühlrad mahlt Korn. Muss am Wasser stehen.'},
 baecker:{req:['muehle'],n:'Bäckerei',kind:'work',w:2,h:2,job:['Bäcker','Bäckerin'],slots:2,min:1,rate:2.56,cost:140,u:15,syn:'muehle',d:'Brot und Brezeln. Mit einer Mühle im Dorf läuft es besser.'},
 koehler:{req:['holzf'],n:'Köhlerei',kind:'work',w:2,h:2,job:['Köhler','Köhlerin'],slots:2,min:1,rate:2.28,cost:100,u:10,need:'forest',out:'chop',d:'Holzkohle aus dem rauchenden Meiler. Braucht Wald.'},
 schaefer:{n:'Schäferei',kind:'work',w:3,h:2,job:['Schäfer','Schäferin'],slots:2,min:1,rate:2.16,cost:130,u:12,out:'fork',d:'Schafe im Pferch, Wolle für das Dorf.'},
 abriss:{req:['saege'],n:'Bautrupp',kind:'work',w:2,h:2,job:['Maurer','Maurerin'],slots:3,min:2,rate:2.24,cost:150,u:35,d:'Solange er arbeitet, kostet Abreißen und Rückbau nur die Hälfte.'},
 schmiede:{req:['koehler'],n:'Schmiede',qual:1,kind:'work',w:2,h:2,job:['Schmied','Schmiedin'],slots:2,min:1,rate:2.76,cost:160,u:25,road:2,syn:'koehler',d:'Hufeisen und Werkzeug. Braucht einen Reitweg, mit Köhlerei besser.'},
 saege:{req:['holzf'],n:'Sägemühle',kind:'work',w:3,h:2,job:['Säger','Sägerin'],slots:4,min:2,rate:2.56,cost:220,u:18,need:'forest',syn:'holzf',d:'Sägt Bretter. Braucht Wald, mit Holzfällern besser.'},
 schreiner:{req:['saege'],n:'Schreinerei',kind:'work',w:2,h:2,job:['Schreiner','Schreinerin'],slots:2,min:1,rate:2.56,cost:160,u:28,syn:'saege',d:'Möbel und Fässer. Mit einer Sägemühle läuft es besser.'},
 toepfer:{n:'Töpferei',kind:'work',w:2,h:2,job:['Töpfer','Töpferin'],slots:2,min:1,rate:2.56,cost:150,u:22,d:'Krüge und Kacheln aus dem Brennofen.'},
 kraemer:{n:'Kramladen',kind:'work',w:2,h:2,job:['Krämer','Krämerin'],slots:2,min:1,rate:2.56,cost:200,u:30,d:'Kaffee, Salz und Petroleum. Je mehr Gewerbe im Dorf, desto besser.'},
 steinbruch:{req:['schmiede'],n:'Steinbruch',kind:'work',w:2,h:2,job:['Steinhauer','Steinhauerin'],slots:4,min:2,rate:2.44,cost:220,u:40,need:'mount',out:'chop',d:'Bricht Stein am Berg. Muss nah am Berg stehen.'},
 brauerei:{req:['muehle'],n:'Brauerei',qual:1,kind:'work',w:3,h:2,job:['Brauer','Brauerin'],slots:4,min:2,rate:3.08,cost:300,u:55,road:2,syn:'muehle',d:'Dunkles Winterbier. Braucht einen Reitweg, mit Mühle besser.'},
 weberei:{req:['schaefer'],n:'Weberei',kind:'work',w:3,h:2,job:['Weber','Weberin'],slots:4,min:2,rate:2.88,cost:300,u:50,syn:'schaefer',d:'Webstühle für Tuch. Mit einer Schäferei besser.'},
 schule:{n:'Dorfschule',kind:'work',w:3,h:2,job:['Lehrer','Lehrerin'],slots:3,min:1,rate:0,cost:320,u:20,d:'Kinder von 6 bis 18 lernen hier vormittags (12 Plätze je Lehrkraft). Bringt kein Geld, aber die Eltern können arbeiten und die Kinder werden später besser in ihrem Beruf. Nachmittags bildet sie Erwachsene aus.'},
 kindergarten:{n:'Kindergarten',kind:'work',w:2,h:2,job:['Kindergärtner','Kindergärtnerin'],slots:3,min:1,rate:0,cost:160,u:10,d:'Betreut Kinder von 2½ bis 6 Jahren an Werktagen vormittags (8 Plätze je Betreuungskraft). Bringt kein Geld, aber die Eltern können arbeiten.'},
 pfarrhaus:{n:'Pfarrhaus',kind:'work',w:2,h:2,job:['Pfarrer','Gemeindeschwester'],slots:2,min:1,rate:.6,cost:220,u:100,d:'Seelsorge, Gottesdienst und ein offenes Haus. Gläubige Leute sind zufriedener, sonntags kommen sie hierher.'},
 spielplatz:{req:['schreiner'],n:'Spielplatz',kind:'meet',open:1,w:2,h:2,cost:70,u:30,f:.12,c:0,sea:[.4,1,1.3,1],d:'Schaukel, Wippe und Sandkasten für alle Kinder des Dorfes. Nachmittags spielen hier die Kinder.'},
 steg:{req:['fischer'],n:'Bootssteg',kind:'deco',w:1,h:1,cost:40,u:30,need:'coast',d:'Holzsteg ins Meer mit zwei Liegeplätzen für Boote. Antippen, um ihn zu verlängern.'},
 fischerei:{req:['bootsbauer'],n:'Fischerei',kind:'work',w:3,h:2,job:['Fischer','Fischerin'],slots:5,min:2,rate:2.44,cost:260,u:40,need:'coast',d:'Große Fischerei am Meer. Jeder Fischer braucht ein Boot und am Steg einen Liegeplatz. Morgens fahren sie hinaus, am Nachmittag kommen sie zurück.'},
 raeucherei:{req:['fischerei'],need:'nearsea',n:'Räucherei',kind:'work',w:2,h:2,job:['Räucherer','Räucherin'],slots:2,min:1,rate:2.88,cost:150,u:50,d:'Räuchert den Fang über Buchenholz. Duftet bis ins Dorf.'},
 bootsbauer:{req:['steg','saege'],n:'Bootsbauer',kind:'work',w:3,h:2,job:['Bootsbauer','Bootsbauerin'],slots:3,min:1,rate:2.56,cost:240,u:35,need:'coast',d:'Baut Ruderboote für Fischerei und Bootsverleih, ab 120 Einwohnern auch Kutter. Ein Teil vom Bootspreis landet in seiner Kasse.'},
 leuchtturm:{req:['fischerei'],n:'Leuchtturm',kind:'deco',w:1,h:1,cost:300,u:150,need:'coast',d:'Weist nachts den Booten den Weg. Das ganze Dorf ist stolz darauf (etwas mehr Laune).'},
 bootsverleih:{req:['steg','bootsbauer'],n:'Bootsverleih',kind:'meet',w:2,h:2,cost:150,u:45,f:.25,c:.06,sea:[0,1,1.4,.8],need:'coast',d:'Ruderboote für Ausflüge aufs Meer und, wenn nichts zugefroren ist, den Fluss hinauf. Braucht eigene Boote und freie Liegeplätze am Steg.'},
 hafenschenke:{req:['fischerei'],n:'Hafenschenke',kind:'meet',w:2,h:2,cost:180,u:50,f:.3,c:.05,sea:[1.1,1,1.3,1],need:'coast',d:'Fischer, Seemannsgarn und ein Krug Bier mit Blick aufs Meer.'},
 arzt:{req:['schule'],n:'Arztpraxis',kind:'work',w:2,h:2,job:['Arzt','Ärztin'],slots:1,min:1,rate:2.84,cost:260,u:45,qual:2,d:'Kranke werden schneller gesund, Geburten sind sicherer. Nur mit ausgebildetem Arzt.'},
 apotheke:{req:['arzt'],n:'Apotheke',qual:1,kind:'work',w:2,h:2,job:['Apotheker','Apothekerin'],slots:2,min:1,rate:3.08,cost:340,u:85,d:'Salben und Tinkturen aus Kräutern.'},
 post:{req:['kraemer'],n:'Poststation',qual:1,kind:'work',w:3,h:2,job:['Postillion','Posthalterin'],slots:3,min:2,rate:3.3,cost:520,u:110,road:3,d:'Postkutschen halten hier. Braucht eine Fahrstraße.'},
 dorfplatz:{n:'Dorfplatz',kind:'meet',w:3,h:3,cost:60,u:0,plaza:1,f:.2,c:.03,sea:[.8,1,1.2,1],d:'Mit Brunnen. Hier feiert das Dorf seine Feste.'},
 gasthaus:{n:'Gasthaus',kind:'meet',w:3,h:2,cost:140,u:6,f:.3,c:.04,sea:[1.3,1,.7,1.1],d:'Abends trifft man sich hier. Es entstehen Freundschaften.'},
 eislauf:{req:['dorfplatz'],n:'Eisweiher',kind:'meet',w:3,h:3,cost:180,u:25,f:.32,c:.07,sea:[1.3,.5,1.3,.5],d:'Im Winter Schlittschuhlaufen bei Laternenlicht, im Sommer ein Badeweiher. Gut für Freundschaften und Paare.'},
 biergarten:{req:['gasthaus'],n:'Biergarten',kind:'meet',open:1,w:3,h:2,cost:160,u:35,f:.3,c:.06,sea:[.12,1,1.6,.8],d:'Lange Tische unter Kastanien. Im Sommer der beliebteste Treffpunkt, im Winter ist hier kaum etwas los.'},
 tanzsaal:{req:['gasthaus'],n:'Tanzsaal',kind:'meet',w:3,h:2,cost:300,u:60,f:.3,c:.13,sea:[1.2,1,.8,1.1],d:'Musik und Tanz am Abend. Hier finden sich Paare.'},
 rennbahn:{n:'Pferderennbahn',kind:'meet',need:'pferd',ground:'reit',w:4,h:3,cost:280,u:100,f:.2,c:.04,sea:[.5,1,1.2,1],d:'Ein ovaler Sandplatz mit Holzzaun. Hier üben Reiterinnen und Reiter mit den Pferden des Dorfes für das Pferderennen. Braucht mindestens ein Pferd im Dorf.'},
 jaeger:{n:'Jägerei',kind:'work',w:2,h:2,job:['Jäger','Jägerin'],slots:2,min:1,rate:2.16,cost:110,u:12,need:'forest',out:'chat',d:'Jagt Rehe und Wildschweine im Wald. Mit Hochsitzen in der Nähe wird die Jagd ergiebiger.'},
 kirche:{req:['dorfplatz'],n:'Dorfkirche',kind:'meet',w:3,h:3,cost:700,u:180,f:.25,c:.16,d:'Glockengeläut, Hochzeiten und Gemeinschaft.'},
 papiermuehle:{req:['saege'],n:'Papiermühle',kind:'work',w:2,h:2,job:['Papiermacher','Papiermacherin'],slots:2,min:1,rate:2.88,cost:220,u:60,need:'water',d:'Schöpft Papier aus Holzbrei. Muss am Wasser stehen.'},
 zeitung:{req:['kraemer','schule'],n:'Dorfzeitung',kind:'work',w:2,h:2,job:['Redakteur','Redakteurin'],slots:2,min:1,rate:3.22,cost:260,u:130,d:'Druckerpresse und Redaktion. Berichtet über Feste, Wettkämpfe, Neubauten und Klatsch im Dorf.'},
 hackplatz:{req:['holzf'],n:'Hackplatz',kind:'meet',ground:'holz',w:3,h:2,cost:150,u:20,f:.12,c:.02,d:'Hackklötze und Holzstapel. Hier üben die Leute für den Holzhack-Wettkampf.'},
 rodelhang:{n:'Rodelhang',kind:'meet',ground:'lauf',w:3,h:3,cost:170,u:40,f:.15,c:.03,d:'Ein kleiner Hang mit Schlitten. Hier üben die Leute für das Schlittenrennen. Ohne Schnee wird mit Holzwagen den Hang hinunter geübt.'},
 stockbahn:{req:['eislauf'],n:'Eisstockbahn',kind:'meet',ground:'eis',w:3,h:2,cost:200,u:75,f:.15,c:.03,d:'Eine glatte Bahn für Eisstockschießen. Hier wird für den Wettkampf geübt. Im Sommer gleiten die Stöcke auf Holzbohlen.'},
 liederhalle:{req:['gasthaus'],n:'Liederhalle',kind:'meet',ground:'sang',w:3,h:2,cost:240,u:120,f:.18,c:.05,d:'Der Gesangverein probt hier für den Sängerwettstreit.'},
 unterstand:{req:['koppel'],n:'Unterstand',kind:'deco',w:2,h:2,cost:45,u:8,need:'koppel',d:'Überdachter Offenstall direkt an der Koppel. Hier überwintern bis zu 4 Tiere, die im Stall keinen Platz haben.'},
 friedhof:{n:'Friedhof',kind:'deco',need:'glaube',w:3,h:3,cost:90,u:100,d:'Mit Mauer, Kapelle und Gräbern. Wer stirbt, wird hier beerdigt. Die Angehörigen besuchen das Grab, das tröstet: Die Trauer drückt weniger auf die Laune.'},
 koppel:{req:['hof'],n:'Koppel',kind:'deco',w:3,h:2,cost:30,u:0,d:'Weide mit Zaun. Tiere vom Hof oder der Schäferei grasen hier, wenn sie nah genug ist.'},
 laterne:{n:'Laterne',kind:'deco',w:1,h:1,cost:8,u:0,d:'Petroleumlaterne für die langen Nächte.'}
};
const BUILDABLE=['friedhof','jaeger','rennbahn','kindergarten','pfarrhaus','spielplatz','steg','fischerei','raeucherei','bootsbauer','leuchtturm','bootsverleih','hafenschenke','ackerhof','feld','biergarten','kate','bauernhaus','fachwerk','gutshaus','hof','holzf','fischer','imker','muehle','baecker','koehler','schaefer','abriss','schmiede','saege','schreiner','toepfer','kraemer','steinbruch','arzt','brauerei','weberei','schule','apotheke','post','papiermuehle','zeitung','dorfplatz','gasthaus','eislauf','tanzsaal','kirche','hackplatz','rodelhang','stockbahn','liederhalle','koppel','unterstand','laterne'];
const WORKS=Object.keys(BT).filter(k=>BT[k].kind==='work');
for(const k of WORKS)BT[k].rate/=2;
const QUALS=WORKS.filter(k=>BT[k].qual);
// Jahreszeiten-Faktoren [Winter, Frühling, Sommer, Herbst]
const SEAMUL={jaeger:[1.1,.8,.9,1.3],hof:[.7,1,1.2,1.4],fischer:[.7,1.1,1.2,1],imker:[.2,1.4,1.5,.8],holzf:[1.2,1,.9,1],koehler:[1.2,1,.9,1],muehle:[.6,1,1,1.4],brauerei:[.9,1,1.3,1.1],schaefer:[.9,1.3,1,1],baecker:[1.1,1,1,1],kraemer:[1.1,1,1,1.1],steinbruch:[.7,1,1.1,1],saege:[1.1,1,.9,1]};
const SUNT=[[8,16.5],[6.3,19.2],[5,21.3],[7,18]];
const WUP=[['werkzeug','Bessere Werkzeuge'],['lager','Lager & Regale'],['licht','Lampen & Fenster']];
// Ausbau je Gewerbe: drei Ausstattungen (+2 % je Stufe) und ein besonderer Ausbau mit eigener Wirkung
const UPE={stall:'2 Stallplätze mehr je Stufe',ernte:'15 % mehr Ernte je Stufe',out:'+3 % Leistung je Stufe',inp:'braucht 15 % weniger Rohstoffe je Stufe',anim:'Platz für 2 Tiere mehr je Stufe',res:'15 % mehr Rohstoff fürs Dorflager je Stufe',fest:'jedes Fest +1 Zufriedenheit je Stufe',mkt:'30 % mehr Platz für Marktware je Stufe',edu:'Ausbildung 1 Woche kürzer und 1 Platz mehr je Stufe',heal:'Kranke werden 10 % schneller gesund je Stufe',dorf:'alle im Dorf etwas zufriedener je Stufe',kid:'Kinder im Kindergarten sind zufriedener je Stufe',hs:'ein Hochsitz mehr je Stufe, den du selbst im Wald aufstellst (+6 % Leistung je Hochsitz)'};
const UPN={jaeger:['Neue Büchsen','Wildkammer','Laternen','Hochsitz','hs'],kindergarten:['Bauklötze und Bilderbücher','Garderobe','Fenster','Garten mit Sandkasten','kid'],pfarrhaus:['Neue Gesangbücher','Archiv','Fenster','Glockenstuhl','dorf'],fischerei:['Neue Netze','Fischkeller','Laternen am Kai','Zweiter Kutter','out'],raeucherei:['Räucherhaken','Kühlkeller','Fenster','Großer Räucherofen','inp'],bootsbauer:['Neue Werkzeuge','Holzlager','Laternen','Helling','out'],ackerhof:['Neue Sensen und Pflüge','Größerer Kornspeicher','Laternen','Zugpferd-Gespann','ernte'],hof:['Neue Forken und Melkschemel','Größere Scheune','Stalllaternen','Anbau am Stall','stall'],
 holzf:['Geschärfte Äxte','Holzlagerplatz','Laternen','Zweimannsäge','res'],fischer:['Neue Netze','Räucherkammer','Laternen am Steg','Fischerboot','out'],
 imker:['Neue Rauchgeräte','Honigkammer','Fenster','Mehr Bienenstöcke','out'],muehle:['Neue Mahlsteine','Mehlspeicher','Fenster','Größeres Wasserrad','out'],
 baecker:['Bessere Backbleche','Vorratskammer','Ladenfenster','Festgebäck-Ofen','fest'],koehler:['Bessere Schaufeln','Kohlenschuppen','Laternen','Großer Meiler','res'],
 schaefer:['Neue Scheren','Wollspeicher','Stalllaternen','Größerer Pferch','stall'],abriss:['Brechstangen','Materiallager','Laternen','Flaschenzug','out'],
 schmiede:['Schwerer Amboss','Eisenregal','Rauchabzug und Fenster','Großer Blasebalg','inp'],saege:['Neue Sägeblätter','Bretterstapelplatz','Fenster','Wasserradantrieb','inp'],
 schreiner:['Neue Hobelbank','Holzlager','Fenster','Drechselbank','out'],toepfer:['Neue Töpferscheibe','Trockenregale','Fenster','Größerer Brennofen','inp'],
 kraemer:['Waage und Kasse','Vorratskeller','Schaufenster','Lieferwagen','mkt'],steinbruch:['Bessere Meißel','Steinlager','Grubenlampen','Hebekran','res'],
 brauerei:['Neue Kupferkessel','Fasskeller','Fenster','Eigenes Festbier','fest'],weberei:['Bessere Webstühle','Garnlager','Fenster','Spinnrad','inp'],
 schule:['Neue Schiefertafeln','Bücherschrank','Fenster','Lehrerzimmer','edu'],arzt:['Bessere Instrumente','Arzneischrank','Fenster','Krankenzimmer','heal'],
 apotheke:['Waagen und Mörser','Kräuterschrank','Schaufenster','Labor','heal'],post:['Postsäcke und Stempel','Paketlager','Fenster','Zweite Kutsche','dorf'],
 papiermuehle:['Neue Schöpfsiebe','Papierlager','Fenster','Holländer-Mahlwerk','inp'],zeitung:['Neue Lettern','Papierlager','Fenster','Schnellpresse','dorf']};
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
 vorhang:['Karogardinen','Spitzengardinen','Leinenvorhänge','Samtvorhänge','Seidenvorhänge'],sitz:['Ofenbank','Biedermeier-Sofa','Ohrensessel','Knopfpolster-Sofa','Chaiselongue'],
 tisch:['Bauerntisch','Kirschholztisch','Ausziehtisch','Marmortisch','Teetisch mit Intarsien'],licht:['Kerzenleuchter','Öllampe','Petroleum-Stehlampe','Kristalllüster','Glasperlenlampe'],
 ofen:['Kachelofen','Kanonenofen','Gusseisenofen','Marmorkamin','Majolika-Ofen'],musik:['Zither','Spieluhr','Grammophon','Klavier','Harfe'],
 schrank:['Bauernschrank','Kommode','Bücherregal','Vitrine','Sekretär'],wand:['Kuckucksuhr','Scherenschnitte','Pendeluhr','Ölgemälde','Kunstdruck'],
 sitz2:['Lehnstuhl','Biedermeier-Sessel','Ohrensessel','Knopfpolster-Sessel','Récamiere'],glaube:['Holzkreuz','Herrgottswinkel','Heiligenbild','Hausaltar','Ikone mit Öllampe'],spiel:['Holzpferd','Puppenstube','Holzeisenbahn','Schaukelpferd','Kaufmannsladen']};
