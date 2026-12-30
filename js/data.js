const FWVER='7.11 · 30. Dezember';
// ---------- Konstanten & Kataloge (um 1900) ----------
// Betreuung: Kinder bis einschließlich 6 brauchen immer jemanden (Kindergarten 0–6, Kindergruppe), ab 7 Schule und allein unterwegs
const CAREMAX=7;
const N=56,HW=32,HH=16; // N = Startgröße der Karte
const DAYMS=86400000,GHMS=DAYMS/336; // 1 echter Tag = 2 Spielwochen
const OUT='#2b2238';
const WD=['Mo','Di','Mi','Do','Fr','Sa','So'];
const STY={G:{n:'Bäuerlich',c:'#b8652e'},B:{n:'Biedermeier',c:'#c08a1e'},M:{n:'Bürgerlich',c:'#2f7f8f'},H:{n:'Gründerzeit',c:'#7a2f3a'},E:{n:'Jugendstil',c:'#6e7f3a'}};
const STYK=['G','B','M','H','E'];
const SEASONS=['Winter','Frühling','Sommer','Herbst'];
const LVL=['','Trampelpfad','Reitweg','Fahrstraße'];
const BLV=[null,{n:'Holzsteg',d:'Schmale Planken auf Pfählen, nur für Fußgänger.',p:0},{n:'Holzbrücke',d:'Mit Geländer und leichtem Bogen, breit genug für Reiter.',p:10},{n:'Steinbrücke',d:'Gemauerter Bogen mit Brüstung, trägt auch Kutschen.',p:28}];
const LVLD=['','Schmaler Fußpfad durch den Schnee.','Breiter Weg, auf dem auch Reiter unterwegs sind.','Gepflasterte Straße für Kutschen und Fuhrwerke.'];

// kind: house | work | meet | deco ; w×h = Grundfläche in Feldern
const BT={
 kate:{n:'Kate',kind:'house',w:2,h:2,cap:3,cost:50,u:0,d:'Kleine Holzkate für eine Familie oder eine Person allein.'},
 bauernhaus:{n:'Bauernhaus',kind:'house',w:2,h:2,cap:4,cost:90,u:0,d:'Gemütliches Bauernhaus für eine Familie bis 4 Personen.'},
 villa:{req:['saege'],n:'Landvilla',kind:'house',w:2,h:2,cap:5,cost:140,u:15,d:'Großzügiges Landhaus mit Veranda, Stube und Schlafkammer für eine Familie bis 5 Personen.'},
 fachwerk:{req:['schreiner'],n:'Fachwerkhaus',kind:'house',w:2,h:2,cap:8,cost:180,u:25,d:'Stattliches Fachwerkhaus mit zwei Wohnungen für je 4 Personen.'},
 gutshaus:{req:['steinbruch', 'fachwerk'],n:'Gutshaus',kind:'house',w:3,h:3,cap:9,cost:420,u:70,d:'Herrschaftliches Gutshaus aus Stein für 9 Personen. Lässt sich in zwei Wohnungen teilen.'},
 ackerhof:{req:['hof'],n:'Ackerhof',kind:'work',w:3,h:2,job:['Ackerbauer','Ackerbäuerin'],slots:4,min:1,rate:2.14,cost:140,u:15,out:'fork',d:'Bestellt die Felder ringsum und lagert die Ernte im Kornspeicher. Solange der Speicher gefüllt ist, kostet das Essen im Dorf weniger.'},
 feld:{req:['ackerhof'],n:'Feld',kind:'deco',w:3,h:3,cost:25,u:0,d:'Ein Acker für einen Ackerhof in der Nähe, höchstens 3 je Hof. Wähle, was angebaut wird. Die Leute vom Ackerhof pflügen, säen und ernten.'},
 hof:{n:'Bauernhof',kind:'work',w:3,h:2,job:['Bauer','Bäuerin'],slots:3,min:1,rate:1.96,cost:120,u:0,out:'fork',d:'Stall und Scheune. Kühe melken, Heu schleppen.'},
 holzf:{n:'Holzfällerhütte',kind:'work',w:2,h:2,job:['Holzfäller','Holzfällerin'],slots:2,min:1,rate:2.16,cost:60,u:0,need:'forest',out:'chop',d:'Fällt Bäume im Wald ringsum. Braucht viel Wald in der Nähe.'},
 fischer:{n:'Fischerhütte',kind:'work',w:2,h:2,job:['Fischer','Fischerin'],slots:2,min:1,rate:2.16,cost:80,u:3,need:'water',out:'fish',d:'Fischt am Fluss oder See. Im Winter hacken die Fischer morgens erst ein Loch ins Eis, über Nacht friert es wieder zu. Muss an Fluss oder See stehen, nicht am Meer (dort steht die Fischerei).'},
 imker:{n:'Imkerei',kind:'work',w:2,h:2,job:['Imker','Imkerin'],slots:1,min:1,rate:2.16,cost:70,u:5,d:'Bienenkörbe unter Stroh. Honig und Wachs.'},
 muehle:{n:'Wassermühle',qual:1,kind:'work',w:2,h:2,job:['Müller','Müllerin'],slots:2,min:1,rate:2.36,cost:170,u:8,need:'flow',d:'Das Mühlrad mahlt Korn. Muss am Fluss oder an einem Flussarm stehen, am Bach geht es mit 15 % weniger Leistung.'},
 baecker:{req:['muehle'],n:'Bäckerei',kind:'work',w:2,h:2,job:['Bäcker','Bäckerin'],slots:2,min:1,rate:2.56,cost:140,u:15,syn:'muehle',d:'Brot und Brezeln. Mit einer Mühle im Dorf läuft es besser.'},
 koehler:{req:['holzf'],n:'Köhlerei',kind:'work',w:2,h:2,job:['Köhler','Köhlerin'],slots:2,min:1,rate:2.28,cost:100,u:10,need:'forest',out:'chop',d:'Holzkohle aus dem rauchenden Meiler. Braucht Wald.'},
 schaefer:{n:'Schäferei',kind:'work',w:3,h:2,job:['Schäfer','Schäferin'],slots:2,min:1,rate:2.16,cost:130,u:12,out:'fork',d:'Schafe im Pferch, Wolle für das Dorf.'},
 abriss:{req:['saege'],n:'Bautrupp',kind:'work',w:2,h:2,job:['Maurer','Maurerin'],slots:3,min:2,rate:2.24,cost:150,u:35,d:'Solange hier jemand arbeitet, kostet Abreißen nur die Hälfte.'},
 schmiede:{req:['koehler'],n:'Schmiede',qual:1,kind:'work',w:2,h:2,job:['Schmied','Schmiedin'],slots:2,min:1,rate:2.76,cost:160,u:25,road:2,syn:'koehler',d:'Hufeisen und Werkzeug. Braucht einen Reitweg, mit Köhlerei besser.'},
 saege:{req:['holzf'],n:'Sägewerk',kind:'work',w:3,h:2,job:['Säger','Sägerin'],slots:4,min:2,rate:2.56,cost:220,u:18,need:'forest',syn:'holzf',d:'Sägt Bretter. Braucht Wald, mit Holzfällern besser.'},
 schreiner:{req:['saege'],n:'Schreinerei',kind:'work',w:2,h:2,job:['Schreiner','Schreinerin'],slots:2,min:1,rate:2.56,cost:160,u:28,syn:'saege',d:'Möbel und Fässer. Mit einem Sägewerk läuft es besser.'},
 toepfer:{n:'Töpferei',kind:'work',w:2,h:2,job:['Töpfer','Töpferin'],slots:2,min:1,rate:2.56,cost:150,u:22,d:'Krüge und Kacheln aus dem Brennofen.'},
 kontor:{n:'Kontor',kind:'work',w:2,h:2,job:['Buchhalter','Buchhalterin'],slots:1,min:1,rate:1.3,cost:240,u:25,one:1,d:'Mit Buchhalter sammelst du hier alle Kassen auf einmal ein. Bringt selbst etwas Geld.'},
 kraemer:{n:'Kramladen',kind:'work',w:2,h:2,job:['Krämer','Krämerin'],slots:2,min:1,rate:2.56,cost:200,u:30,d:'Kaffee, Salz und Petroleum. Je mehr Gewerbe im Dorf, desto besser.'},
 steinbruch:{req:['schmiede'],n:'Steinbruch',kind:'work',w:2,h:2,job:['Steinhauer','Steinhauerin'],slots:4,min:2,rate:2.44,cost:220,u:40,need:'mount',out:'chop',d:'Bricht Stein am Berg. Muss nah am Berg stehen.'},
 brauerei:{req:['muehle'],n:'Brauerei',qual:1,kind:'work',w:3,h:2,job:['Brauer','Brauerin'],slots:4,min:2,rate:3.08,cost:300,u:55,road:2,syn:'muehle',d:'Dunkles Winterbier. Braucht einen Reitweg, mit Mühle besser.'},
 weberei:{req:['schaefer'],n:'Weberei',kind:'work',w:3,h:2,job:['Weber','Weberin'],slots:4,min:2,rate:2.88,cost:300,u:50,syn:'schaefer',d:'Webstühle für Tuch. Mit einer Schäferei besser.'},
 schule:{n:'Dorfschule',kind:'work',w:3,h:2,job:['Lehrer','Lehrerin'],slots:1,min:1,rate:0,cost:320,u:20,d:'Vormittags lernen Kinder von 7 bis 18, nachmittags Erwachsene einen Beruf. Eine Klasse mit bis zu 14 Kindern je Lehrkraft, dazu Küche und eingezäunter Schulhof. Bringt kein Geld, aber die Eltern können arbeiten.'},
 kindergarten:{n:'Kindergarten',kind:'work',w:2,h:2,job:['Kindergärtner','Kindergärtnerin'],slots:1,min:1,rate:0,cost:160,u:10,d:'Betreut an Werktagen Kinder von 0 bis 6 Jahren, damit die Eltern arbeiten können. Eine Gruppe mit bis zu 10 Kindern je Betreuungskraft, dazu Küche und eingezäunter Spielhof. Bringt kein Geld.'},
 pfarrhaus:{n:'Pfarrhaus',kind:'work',w:2,h:2,job:['Küster','Gemeindehelferin'],slots:2,min:1,rate:.6,cost:220,u:100,d:'Seelsorge, Gottesdienst und ein offenes Haus. Gläubige Leute sind zufriedener, sonntags kommen sie hierher.'},
 spielplatz:{req:['schreiner'],n:'Spielplatz',kind:'meet',job:['Spielplatzwart','Spielplatzwartin'],slots:1,staff:1,open:1,w:2,h:2,cost:70,u:30,f:.12,c:0,sea:[.4,1,1.3,1],d:'Schaukel, Wippe und Sandkasten für alle Kinder des Dorfes. Nachmittags spielen hier die Kinder.'},
 steg:{req:['fischer'],n:'Bootssteg',kind:'deco',w:1,h:1,cost:40,u:30,need:'coast',d:'Holzsteg ins Meer mit zwei Liegeplätzen für Boote. Antippen, um ihn zu verlängern.'},
 fischerei:{req:['bootsbauer'],n:'Fischerei',kind:'work',w:3,h:2,job:['Fischer','Fischerin'],slots:5,min:2,rate:2.44,cost:260,u:40,need:'coast',d:'Große Fischerei am Meer. Jeder Fischer braucht ein Boot und einen Liegeplatz am Steg.'},
 raeucherei:{req:['fischerei'],need:'nearsea',n:'Räucherei',kind:'work',w:2,h:2,job:['Räucherer','Räucherin'],slots:2,min:1,rate:2.88,cost:150,u:50,d:'Räuchert den Fang über Buchenholz. Duftet bis ins Dorf.'},
 bootsbauer:{req:['steg','saege'],n:'Bootsbauer',kind:'work',w:3,h:2,job:['Bootsbauer','Bootsbauerin'],slots:3,min:1,rate:2.56,cost:240,u:35,need:'coast',d:'Baut Ruderboote für Fischerei und Bootsverleih, ab 120 Einwohnern auch Kutter. Ein Teil jedes Bootspreises kommt in seine Kasse.'},
 leuchtturm:{req:['fischerei'],n:'Leuchtturm',kind:'deco',w:1,h:1,cost:300,u:150,need:'coast',d:'Weist nachts den Booten den Weg. Das ganze Dorf ist stolz darauf (etwas mehr Laune).'},
 feuerwehr:{req:['schmiede'],n:'Feuerwehrhaus',kind:'work',w:2,h:2,job:['Feuerwehrmann','Feuerwehrfrau'],slots:0,min:0,rate:0,cost:240,u:30,d:'Freiwillige Feuerwehr. Wer mitmacht, übt zweimal die Woche nach Feierabend und rückt bei einem Brand aus. Manchmal löschen sie das Feuer, bevor etwas passiert, sonst bleibt deutlich weniger Schaden.'},
 flusshafen:{req:['saege','kraemer'],n:'Flusshafen',kind:'work',w:3,h:2,job:['Flussschiffer','Flussschifferin'],slots:3,min:1,rate:0,cost:280,u:30,need:'river',d:'Muss am Fluss oder an einem Flussarm stehen. Schiffer fahren Waren den Fluss hinunter zum Meer und verkaufen sie dort. Das hebt die Einnahmen der Gewerbe bis 10 Felder im Umkreis, um bis zu 20 %. Jeder Schiffer braucht ein Boot. Im Winter ist der Fluss zugefroren.'},
 bootsverleih:{req:['steg','bootsbauer'],n:'Bootsverleih',kind:'meet',job:['Bootsverleiher','Bootsverleiherin'],slots:1,staff:1,rate:.2,w:2,h:2,cost:150,u:45,f:.25,c:.06,sea:[0,1,1.4,.8],need:'coast',d:'Ruderboote für Ausflüge aufs Meer und den Fluss hinauf. Braucht eigene Boote und Liegeplätze am Steg.'},
 hafenschenke:{req:['fischerei'],n:'Hafenschenke',kind:'meet',job:['Schankwirt','Schankwirtin'],slots:2,staff:1,rate:.5,w:2,h:2,cost:180,u:50,f:.3,c:.05,sea:[1.1,1,1.3,1],need:'coast',d:'Fischer, Seemannsgarn und ein Krug Bier mit Blick aufs Meer.'},
 arzt:{req:['schule'],n:'Arztpraxis',kind:'work',w:2,h:2,job:['Arzt','Ärztin'],slots:1,min:1,rate:2.84,cost:260,u:45,qual:2,d:'Kranke werden schneller gesund, Geburten sind sicherer. Nur mit ausgebildetem Arzt.'},
 apotheke:{req:['arzt'],n:'Apotheke',qual:1,kind:'work',w:2,h:2,job:['Apotheker','Apothekerin'],slots:2,min:1,rate:3.08,cost:340,u:85,d:'Salben und Tinkturen aus Kräutern.'},
 post:{req:['kraemer'],n:'Poststation',qual:1,kind:'work',w:3,h:2,job:['Postillion','Posthalterin'],slots:3,min:2,rate:3.3,cost:520,u:110,road:3,d:'Postkutschen halten hier. Braucht eine Fahrstraße.'},
 dorfplatz:{n:'Dorfplatz',kind:'meet',w:3,h:3,cost:60,u:0,plaza:1,f:.2,c:.03,sea:[.8,1,1.2,1],d:'Mit Brunnen. Hier feiert das Dorf seine Feste.'},
 gasthaus:{n:'Gasthaus',kind:'meet',job:['Wirt','Wirtin'],slots:2,staff:1,rate:.55,w:3,h:2,cost:140,u:6,f:.3,c:.04,sea:[1.3,1,.7,1.1],d:'Abends trifft man sich hier. Es entstehen Freundschaften.'},
 eislauf:{req:['dorfplatz'],n:'Eisweiher',kind:'meet',job:['Weiherwart','Weiherwartin'],slots:1,staff:1,w:3,h:3,cost:180,u:25,f:.32,c:.07,sea:[1.3,.5,1.3,.5],d:'Im Winter Schlittschuhlaufen bei Laternenlicht, im Sommer ein Badeweiher. Gut für Freundschaften und Paare.'},
 biergarten:{req:['gasthaus'],n:'Biergarten',kind:'meet',job:['Kellner','Kellnerin'],slots:2,staff:1,rate:.4,open:1,w:3,h:2,cost:160,u:35,f:.3,c:.06,sea:[.12,1,1.6,.8],d:'Lange Tische unter Kastanien. Im Sommer der beliebteste Treffpunkt, im Winter ist hier kaum etwas los.'},
 tanzsaal:{req:['gasthaus'],n:'Tanzsaal',kind:'meet',job:['Saaldiener','Saaldienerin'],slots:1,staff:1,rate:.2,w:3,h:2,cost:300,u:60,f:.3,c:.13,sea:[1.2,1,.8,1.1],d:'Musik und Tanz am Abend. Hier finden sich Paare.'},
 rennbahn:{n:'Pferderennbahn',kind:'meet',job:['Stallmeister','Stallmeisterin'],slots:1,staff:1,need:'pferd',ground:'reit',w:4,h:3,cost:280,u:100,f:.2,c:.04,sea:[.5,1,1.2,1],d:'Ovale Sandbahn mit Holzzaun. Hier trainieren Reiter für das Pferderennen. Braucht ein Pferd im Dorf.'},
 jaeger:{n:'Jägerei',kind:'work',w:2,h:2,job:['Jäger','Jägerin'],slots:2,min:1,rate:2.16,cost:110,u:12,need:'forest',out:'chat',d:'Jagt Rehe und Wildschweine im Wald. Mit Hochsitzen in der Nähe wird die Jagd ergiebiger.'},
 kirche:{req:['dorfplatz'],n:'Dorfkirche',kind:'meet',job:['Pfarrer','Pfarrerin'],slots:1,staff:1,w:3,h:3,cost:700,u:180,f:.25,c:.16,d:'Glockengeläut, Hochzeiten und Gemeinschaft.'},
 papiermuehle:{req:['saege'],n:'Papiermühle',kind:'work',w:2,h:2,job:['Papiermacher','Papiermacherin'],slots:2,min:1,rate:2.88,cost:220,u:60,need:'flow',d:'Schöpft Papier aus Holzbrei, das Wasserrad treibt die Stampfen. Muss am Fluss oder an einem Flussarm stehen, am Bach geht es mit 15 % weniger Leistung.'},
 zeitung:{req:['kraemer','schule'],n:'Dorfzeitung',kind:'work',w:2,h:2,job:['Redakteur','Redakteurin'],slots:2,min:1,rate:3.22,cost:260,u:130,d:'Druckerpresse und Redaktion. Berichtet über Feste, Wettkämpfe, Neubauten und Klatsch im Dorf.'},
 hackplatz:{req:['holzf'],n:'Hackplatz',kind:'meet',job:['Platzwart','Platzwartin'],slots:1,staff:1,ground:'holz',w:3,h:2,cost:150,u:20,f:.12,c:.02,d:'Hackklötze und Holzstapel. Hier üben die Leute für den Holzhack-Wettkampf.'},
 rodelhang:{n:'Rodelhang',kind:'meet',job:['Hangwart','Hangwartin'],slots:1,staff:1,ground:'lauf',w:3,h:3,cost:170,u:40,f:.15,c:.03,d:'Ein kleiner Hang mit Schlitten. Hier üben die Leute für das Schlittenrennen. Ohne Schnee wird mit Holzwagen den Hang hinunter geübt.'},
 stockbahn:{req:['eislauf'],n:'Eisstockbahn',kind:'meet',job:['Bahnwart','Bahnwartin'],slots:1,staff:1,ground:'eis',w:3,h:2,cost:200,u:75,f:.15,c:.03,d:'Eine glatte Bahn für Eisstockschießen. Hier wird für den Wettkampf geübt. Im Sommer gleiten die Stöcke auf Holzbohlen.'},
 liederhalle:{req:['gasthaus'],n:'Liederhalle',kind:'meet',job:['Chorleiter','Chorleiterin'],slots:1,staff:1,ground:'sang',w:3,h:2,cost:240,u:120,f:.18,c:.05,d:'Der Gesangverein probt hier für den Sängerwettstreit.'},
 // Seit 7.09 kein eigenes Gebäude mehr, sondern Dachfelder der Koppel (k.rf, life.js). Der Eintrag bleibt, damit alte Spielstände laden (shMig) und ältere Spiele auf der gemeinsamen Karte erscheinen; Kosten für zwei Dachfelder.
 unterstand:{req:['koppel'],n:'Unterstand',kind:'deco',w:2,h:2,cost:45,u:8,need:'koppel',d:'Überdachter Offenstall direkt an der Koppel. Hier überwintern bis zu 4 Tiere, die im Stall keinen Platz haben.'},
 friedhof:{n:'Friedhof',kind:'deco',need:'glaube',w:3,h:3,cost:90,u:100,d:'Mit Mauer, Kapelle und Gräbern. Wer stirbt, wird hier beerdigt. Grabbesuche trösten die Angehörigen.'},
 koppel:{req:['hof'],n:'Koppel',kind:'deco',w:3,h:2,cost:30,u:0,d:'Weide mit Zaun. Tiere vom Hof oder der Schäferei grasen hier, wenn sie nah genug ist. Bis zur Hälfte lässt sie sich überdachen, denn im Winter erfrieren Tiere ohne Dach.'},
 laterne:{n:'Laterne',kind:'deco',w:1,h:1,cost:8,u:0,d:'Petroleumlaterne für die langen Nächte.'}
};
const BUILDABLE=['friedhof','jaeger','rennbahn','kindergarten','pfarrhaus','spielplatz','steg','fischerei','raeucherei','bootsbauer','leuchtturm','bootsverleih','hafenschenke','ackerhof','feld','biergarten','kate','bauernhaus','villa','fachwerk','gutshaus','hof','holzf','fischer','imker','muehle','baecker','koehler','schaefer','abriss','schmiede','saege','schreiner','toepfer','kontor','kraemer','steinbruch','arzt','brauerei','weberei','schule','apotheke','post','papiermuehle','flusshafen','feuerwehr','zeitung','dorfplatz','gasthaus','eislauf','tanzsaal','kirche','hackplatz','rodelhang','stockbahn','liederhalle','koppel','laterne'];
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
 schmiede:['Schwerer Amboss','Eisenregal','Rauchabzug und Fenster','Großer Blasebalg','inp'],saege:['Neue Sägeblätter','Bretterstapelplatz','Fenster','Stärkere Dampfmaschine','inp'],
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
 vorhang:['Karogardinen','Spitzengardinen','Leinenvorhänge','Samtvorhänge','Seidenvorhänge'],sitz:['Bauernbank','Biedermeier-Sofa','Ohrenkanapee','Knopfpolster-Sofa','Jugendstil-Sofa'],
 tisch:['Bauerntisch','Kirschholztisch','Runder Esstisch','Marmortisch','Teetisch mit Intarsien'],licht:['Kerzenleuchter','Öllampe','Petroleum-Stehlampe','Kristalllüster','Glasperlenlampe'],
 ofen:['Kachelofen','Kanonenofen','Gusseisenofen','Marmorkamin','Majolika-Ofen'],musik:['Zither','Spieluhr','Grammophon','Klavier','Harfe'],
 schrank:['Bauernschrank','Kommode','Bücherregal','Vitrine','Sekretär'],wand:['Kuckucksuhr','Scherenschnitte','Pendeluhr','Ölgemälde','Kunstdruck'],
 sitz2:['Lehnstuhl','Biedermeier-Sessel','Ohrensessel','Knopfpolster-Sessel','Jugendstil-Sessel'],glaube:['Holzkreuz','Herrgottswinkel','Heiligenbild','Hausaltar','Ikone mit Öllampe'],spiel:['Holzpferd','Puppenstube','Holzeisenbahn','Schaukelpferd','Kaufmannsladen']};
const IPRICE={tapete:15,boden:12,vorhang:10,sitz:24,tisch:18,licht:12,ofen:28,musik:30,schrank:26,wand:12,sitz2:22,glaube:12,spiel:16};
// 5.82 (Finn): je Stil drei Ausführungen jedes Stücks. v 0 = das alte Stück (Id unverändert), v 1/2 = Id mit 2/3 dahinter, andere Farben (room.js vpOf)
const VADJ={G:['Tiroler','Friesländer'],B:['Wiener','Dresdner'],M:['Hamburger','Münchner'],H:['Berliner','Pariser'],E:['Darmstädter','Brüsseler']};
// 6.57 (Finn): Ausführung 2 und 3 unterscheiden sich nicht nur in der Farbe, sondern haben je ein eigenes Teil (room.js vfx). Der Name sagt, welches.
// VFX[slot] = [Ausführung 2, Ausführung 3], je [Standard, {Stil: abweichender Zusatz}]
const VFX={tapete:[['mit Bordüre'],['mit Holzsockel',{M:'mit Bilderleiste'}]],boden:[['mit Fransen',{M:'mit breitem Rand'}],['mit Sternmuster']],vorhang:[['mit Raffhaltern'],['mit Querbehang',{H:'mit Quasten'}]],
 sitz:[['mit Kissen'],['mit Wolldecke']],sitz2:[['mit Kissen'],['mit Wolldecke']],tisch:[['mit Tischdecke',{G:'mit Tischläufer'}],['mit Blumenvase']],licht:[['mit Wandleuchter'],['mit Windlicht']],
 ofen:[['mit Holzkorb'],['mit Ofenbank',{H:'mit Kaminbank'}]],musik:[['mit Notenständer',{B:'mit Tanzpaar',M:'mit Plattenständer',H:'mit Noten'}],['mit Hocker',{B:'mit Glashaube',M:'mit Plattenkiste',H:'mit Klavierbank'}]],
 schrank:[['mit Krügen',{M:'mit Leiter'}],['mit Zierkrone',{B:'mit Spiegel',E:'mit Aufsatzuhr'}]],wand:[['mit Wandbord'],['mit Trockenstrauß']],glaube:[['mit Rosenkranz'],['mit Palmzweig']],spiel:[['mit Bauklötzen'],['mit Spielkiste']]};
const vfxName=(sl,s,v)=>{const f=VFX[sl]&&VFX[sl][v-1];return f?(f[1]&&f[1][s])||f[0]:String(v+1)};
const ITEMS={};for(const[sl]of SLOTS)ITEMS[sl]=STYK.flatMap((s,k)=>[0,1,2].map(v=>({id:sl+'_'+s+(v?v+1:''),n:v?INAMES[sl][k]+' '+vfxName(sl,s,v):INAMES[sl][k],s,v,p:Math.round(IPRICE[sl]*(1+k*.22))})));
const ITEM={};for(const k in ITEMS)for(const it of ITEMS[k]){it.slot=k;ITEM[it.id]=it}
// 6.96 (Finn): Das Küstendorf hat eigene Einrichtungsstile (Zeichnung in kstil.js), die fünf Stile oben gibt es dort nicht: F Fischerstube, seit 7.01 auch K Kapitänszimmer und D Kachelstube (Zeichnung in kstil2.js).
// Neuer Stil: Schlüssel in KSTYK, Name in STY, Stücke in KIT, Zeichnung in kstil.js. Id wie daheim (sitz_F, sitz_F2, sitz_F3). Keine Tapete: Blockhütte und Dampfer haben eigene Wände.
const KSTYK=['F','K','D'];STY.F={n:'Fischerstube',c:'#3f7390'};STY.K={n:'Kapitänszimmer',c:'#8a4630'};STY.D={n:'Kachelstube',c:'#3464a8'};
// Wer daheim welchen Stil mag, mag an der Küste diesen (auch für den kostenlosen Tausch alter Stücke, kstMig)
const KMAG={G:'F',B:'D',M:'K',H:'K',E:'D'};
const KIT={F:{boden:['Tauteppich','mit Schlaufenrand','mit Ankerbild'],vorhang:['Segeltuchvorhänge','mit Tauhaltern','mit Fischernetz'],sitz:['Bootsbank','mit Kissen','mit Wolldecke'],tisch:['Fasstisch','mit Segeltuchläufer','mit Muschelschale'],licht:['Sturmlaterne','mit Wandlaterne','mit Glaskugeln'],
 ofen:['Bullerofen','mit Holzkorb','mit Ofenbank'],musik:['Akkordeon','mit Notenständer','mit Hocker'],schrank:['Bootsregal','mit Fischkiste','mit Aalreuse'],wand:['Fischernetz','mit Rettungsring','mit Rudern'],glaube:['Votivschiff','mit Kerzen','mit Anker'],spiel:['Spielzeugkutter','mit Holzfischen','mit Muscheleimer']},
 K:{boden:['Kompassteppich','mit Goldfransen','mit Taubordüre'],vorhang:['Kajütvorhänge','mit Goldkordeln','mit Signalflaggen'],sitz:['Kapitänssofa','mit Kissen','mit Wolldecke'],tisch:['Kartentisch','mit Sextant','mit Kerzenleuchter'],licht:['Kajütlampe','mit Wandlampe','mit Steuerradkranz'],
  ofen:['Kajütofen','mit Holzkorb','mit Ofenbank'],musik:['Kajütklavier','mit Noten','mit Klavierbank'],schrank:['Kapitänsschrank','mit Globus','mit Fernrohr'],wand:['Steuerrad','mit Barometer','mit Seekarte'],glaube:['Bibelbord','mit Kerzen','mit Schiffsglocke'],spiel:['Spielzeugdampfer','mit Zinnmatrosen','mit Schatzkiste']},
 D:{boden:['Rautenteppich','mit Fransen','mit Blütenrand'],vorhang:['Klöppelgardinen','mit Schleifen','mit Volant'],sitz:['Blumenbank','mit Kissen','mit Wolldecke'],tisch:['Teetisch','mit Häkeldecke','mit Tulpenvase'],licht:['Porzellanlampe','mit Wandlampe','mit Porzellanvögeln'],
  ofen:['Fliesenofen','mit Holzkorb','mit Ofenbank'],musik:['Harmonium','mit Noten','mit Hocker'],schrank:['Tellerschrank','mit Krügen','mit Milchkanne'],wand:['Fliesenbild','mit Wandtellern','mit Löffelbrett'],glaube:['Kreuzfliesen','mit Kerzen','mit Blumenvase'],spiel:['Puppenwiege','mit Puppe','mit Bauklötzen']}};
const KITEMS={};KSTYK.forEach((s,k)=>{for(const sl in KIT[s])(KITEMS[sl]=KITEMS[sl]||[]).push(...[0,1,2].map(v=>{const N=KIT[s][sl],x={id:sl+'_'+s+(v?v+1:''),n:v?N[0]+' '+N[v]:N[0],s,v,p:Math.round(IPRICE[sl]*(1+k*.22)),slot:sl,kue:1};ITEM[x.id]=x;return x}))});
// Was gibt es im gerade offenen Dorf? Bewohner behalten ihren Geschmack von daheim, an der Küste zählt dafür der Küstenstil.
const isKst=()=>typeof S!=='undefined'&&!!S&&!!S.tal,stykHier=()=>isKst()?KSTYK:STYK,itemsHier=sl=>isKst()?KITEMS[sl]||[]:ITEMS[sl],pStil=p=>isKst()?KMAG[p.style]||KSTYK[0]:p.style;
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
// 6.71 (Finn): Reiter im Baumenü. Nur Anzeige; die Spiellogik hängt weiter an BT[..].kind. Neue Gebäude hier eintragen, sonst entscheidet kind.
const BCATS=[['house','Wohnen','Housing'],['farm','Rohstoffe','Raw materials'],['hof','Hof & Jagd','Farm & hunting'],['civic','Gemeinde','Community'],['craft','Handwerk & Handel','Crafts & trade'],['fun','Freizeit','Leisure'],['land','Land & Wege','Land & paths']];
const BCAT={};
for(const[c,ks]of Object.entries({
 // 6.87 (Finn): Rohstoffe = genau die Gewerbe, deren Ware in der Lagerliste steht (RES[..].src, geprüft in s236)
 farm:'holzf saege steinbruch toepfer schmiede koehler muehle schaefer imker papiermuehle eiskeller forellenteich birkenzapferei stockfischgestell eichenhauer flachsroeste reetschneider salzsiederei saatspeicher aufzucht',
 hof:'hof koppel ackerhof feld jaeger fischer fischerei kfischerei',
 craft:'baecker schreiner kontor kraemer raeucherei bootsbauer weberei brauerei post zeitung abriss flusshafen holzlager wegstation tauschstand hafenkontor fischmarkt lagerhaus bootswerft',
 civic:'kindergarten schule spielplatz feuerwehr arzt apotheke pfarrhaus friedhof kirche rathaus',
 fun:'dorfplatz gasthaus hackplatz eislauf biergarten rodelhang bootsverleih hafenschenke tanzsaal stockbahn rennbahn liederhalle talherberge',
 land:'laterne steg leuchtturm hafenkran'}))for(const k of ks.split(' '))BCAT[k]=c;
// Gehört direkt zu einem Betrieb und steht im Baumenü eingerückt darunter (6.87, Finn)
const BSUB={koppel:'hof',feld:'ackerhof'};
const bcat=k=>BCAT[k]||({house:'house',work:'craft',meet:'fun'}[BT[k]&&BT[k].kind]||'land');
// Rathaus (6.10), hier statt in haus.js, damit ein Dorf mit Rathaus beim Neuladen erkannt wird (6.97)
BT.rathaus={req:['dorfplatz'],n:'Rathaus',kind:'meet',job:['Bürgermeister','Bürgermeisterin'],slots:1,staff:1,w:3,h:3,cost:1400,u:250,f:.1,c:.04,sea:[0,0,0,0],one:true,d:'Prächtiges Rathaus mit Uhrturm: Amtszimmer, Ratssaal und Ballsaal für Empfänge.'};
Object.defineProperty(BT.rathaus,'u',{get:()=>typeof isMain==='function'&&!isMain()?180:250,configurable:true});
