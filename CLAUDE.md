# Frostwald – Arbeitsstand für Claude

Lies diese Datei zuerst, wenn du an Frostwald weiterarbeitest.

## Was das ist
Frostwald ist ein isometrisches Dorf-Aufbauspiel fürs Handy (Dorf um 1900 im verschneiten Wald). Es ist eine PWA ohne Build-Werkzeuge: reines HTML, CSS und JavaScript, Canvas-Grafik, alles selbst gezeichnet. Ausgeliefert wird es über GitHub Pages (Repo FinnSchroe/Frostwald). Zusätzlich gibt es ein claude.ai-Artifact als Vorschau (Slug `19b1b3db-3797-4f5e-b479-243161f6eefd`).

## Mit Finn arbeiten
- Finn schreibt Deutsch. Antworte auf Deutsch, direkt und kritisch, ohne Lobhudelei.
- Das Spiel muss auf Deutsch und Englisch funktionieren (siehe i18n unten).
- Wichtige neue Funktionen kommen ins passende Tutorial (`dev/src/js/tut.js`), auf Deutsch und Englisch.
- Jeder Kauf und Verkauf im Spiel braucht eine Bestätigung (`cfAsk`).
- Texte im Spiel klingen wie ein Spiel, nicht wie Chat-Antworten an Finn. Kurz, sachlich, keine Ich-Form des Spiels.
- Zeig Screenshots von Änderungen (Playwright, siehe Tests).
- Finn lädt Updates selbst als ZIP ins Repo hoch. **Nicht selbst nach GitHub pushen**, außer er bittet ausdrücklich darum.
- Finn programmiert nicht selbst tief; erkläre Folgen von Änderungen in Spielbegriffen.
- **Auftrag:** Ergänze bei größeren Entscheidungen den Abschnitt „Stand und Verlauf“ unten in dieser Datei. So bleibt das Wissen im Repo und nicht in einem Chat, der irgendwann zu lang wird.
- **Update-Hinweis:** Jedes Release bekommt einen kurzen Eintrag in `UPNOTES` (`dev/src/js/lb.js`), auf Deutsch und Englisch, in Spielsprache. Beim ersten Start nach einem Update sieht jeder Spieler einmal alle Einträge seit seiner zuletzt gesehenen Version in einem Fenster (gemerkt in localStorage `fw_seenver`). Neue Spieler bekommen ihn nicht.

## Aufbau
- `dev/src/` ist der **Quellcode** (ungeteilt): `index.html` und `js/*.js`. Hier wird gearbeitet.
- Der Repo-Stamm (`index.html`, `js/`, `sw.js`) ist die **gebaute** Version. Sie entsteht mit `python3 dev/build.py <n>`, das große Dateien in Stücke teilt und den Service Worker mit Cache-Version `frostwald-v<n>` schreibt. Die Nummer bei jedem Release um 1 erhöhen (zuletzt: 43).
- Klassische Skripte in einem gemeinsamen globalen Scope. Ladereihenfolge: i18n, data, core, world, render, room, late, life, more, plus, ui, boat, lb, tut.
- Erweitern durch Einwickeln: `{const o=fn;fn=function(...){const r=o(...);...;return r}}`. So sind z. B. `targetOf`, `prodInfo`, `daily`, `doingOf`, `collect`, `earn` mehrfach umhüllt. Spätere Dateien wickeln außen. Achtung: keine doppelten globalen Namen (bricht die ganze Datei).
- Spielstand: `S` (in localStorage). Zeit: `gNow()` liefert Spielstunden; ein echter Tag = zwei Spielwochen.

### Wichtige Module
- `core.js`: Simulation (`advance`, `earn`, `flush`, `daily`), `targetOf` (wohin jede Person gerade geht), `prodInfo` (Produktivität mit Begründungen `f`), `jobHrs` (Arbeitszeiten je Beruf).
- `render.js`: Zeichnen, `weather(g)` (Schnee, Regen, Sturm, Polarlicht).
- `plus.js`: Treffpunkte (`slotPlan`), Feste, Hauspartys, Kirche, Gartenzaun (`fenceTiles`, `fenceMain`, `fenceEdges`, `fenceObs`), `badWx`.
- `more.js`: Kinderbetreuung (`careCalc`, Plan je Familie in `S.ic`).
- `boat.js`: Boote, Freundschaften, Schäfer und Hunde, Fachkräfte-Warteliste, Dorfstatistik (`vilModal`), Einkäufe (`errPlan`, Läden nur offen, solange jemand arbeitet), Unwetter (`harshWx`: bei Schneesturm und Starkregen gehen alle ins Haus, Arbeit im Freien −25 %).
- `lb.js`: Rangliste und Besuche über Supabase, Dorfnamen, Sichern und Wiederherstellen per Code.
- `tut.js`: Tutorials (Grundlagen und Themen-Tutorials).

### i18n
`I18N_RAW` in `i18n.js` hat Zeilen `deutsch|english`. Neue Einträge oben direkt nach ``const I18N_RAW=` `` einfügen. Übersetzt wird stückweise, längste Treffer zuerst. Keine kurzen, allgemeinen Bruchstücke eintragen (etwa „jetzt“), sonst werden andere Texte zerschossen.

### Supabase (Rangliste)
- URL und Publishable Key stehen in `lb.js` Zeile 3. Der Publishable Key darf öffentlich sein.
- Der Secret- bzw. service_role-Key und das Datenbank-Passwort gehören **nie** ins Spiel oder ins Repo.
- Tabelle `fw_players` mit RLS ohne Policies; Zugriff nur über die Funktionen `fw_submit`, `fw_leave`, `fw_board`, `fw_save` (SQL in `SUPABASE.md`).
- Das Geheimnis je Spieler liegt nur im localStorage (`fw_lb`).
- Das Spiel muss offline spielbar bleiben, auch wenn der Server dauerhaft weg ist.

## Tests
Voraussetzung: `pip install playwright --break-system-packages && python3 -m playwright install chromium`.
- `python3 dev/run.py dev/tests/s57.py` spielt das Grundlagen-Tutorial im Querformat durch. `s57_<id>.py` sind die Themen-Tutorials.
- `VW=390 VH=844 python3 dev/run.py dev/tests/s63.py` macht dasselbe im Hochformat (`s63_<id>.py`).
- `s95.py` misst die Leistung mit einem großen Dorf; `s116.py` Einkäufe; `s117.py` Gartenzaun; `s120.py`/`s122.py` Unwetter.
- Mit `BUILT=1` läuft der Test gegen die gebaute Version im Repo-Stamm.
- Tipps: Im Hochformat zuerst `#rot button` antippen. `tutReachCheck=()=>{}` setzen, damit kein Tutorial-Angebot dazwischenkommt; `localStorage fw_lbask` und `fw_pwinfo` setzen. Den Bestätigungsdialog mit `$('cfN').click()` schließen. Spielzeit vorspulen mit `OFF+=Stunden*GHMS`.
- Vor jedem Release: Grundlagen-Tutorial in beiden Ausrichtungen, betroffene Themen-Tutorials, `s95.py`, und `node --check` für jede Datei.

## Release-Ablauf
1. `FWVER` in `dev/src/js/data.js` hochzählen (Format `'5.44 · 6. Dezember'`).
2. `python3 dev/build.py <n+1>` im Repo-Stamm.
3. Tests (siehe oben) gegen `BUILT=1`.
4. Geänderte Dateien als ZIP an Finn schicken (Repo-Struktur beibehalten, inklusive `dev/`), dazu eine kurze deutsche Zusammenfassung mit Screenshots.
5. Optional das claude.ai-Artifact aktualisieren.

## Stand und Verlauf
Version 5.63 (7. Dezember 2026, Build-Cache v64).

5.63: Vom Los eingeteilte Arbeitstage sind immer Aufsichtsprobleme (kein ♥-Sonderfall mehr in den Listen). Dorfplatz-Eingänge: `plazaEnts()` merkt pro Richtung (NB-Index) einen Weg in `pz.pe`, nur der bekommt den Wegstummel in den Platz (render.js). Platz-Erweiterung räumt Wege darunter (`occupy`, `plazaCanAdd`). Tippen: Der Platz zählt nur über seine Felder (`PLZ`), Häuser davor gehen vor. Türen: `doorInfo/doorPt` (world.js) lesen die Türlage aus der Gebäudezeichnung (dl/dr, Wandabstand f); `entOf` nimmt zuerst das Feld vor der Tür, der Wegstummel endet an der Tür; `doorMig` (S.doorV) passt alte Stände einmal kostenlos an. Jahreszeiten-Schmuck: DECOR `s` = Jahreszeit 0–3 ('w' = 0), `per` = eine Saison; `decS/nextY/decorOn/decorOwned/decorSeason`.

5.62 Kinderbetreuung: Für jede Familie und jeden Tag steht ein Betreuer fest. Reihenfolge in `careCalc`: krank, Kindergruppe, von Hand (`pl.m`), sonst vom Spiel (`pl.a` mit Art `pl.k`: 'f' = Elternteil hat frei → how 'eltern' auto, Liste „Voreingestellt“; 'c' = alle arbeiten, Los → wdOff, erster Plantag der Woche ♥ (man 2, Liste „Voreingestellt“), sonst Aufsichtsproblem). „Übernehmen“ (`data-icok`) macht aus allen automatischen Tagen der Familie Handeinträge. Elternkarte: `wdBtns`/`careDayKinds`, ein Tipp wechselt Arbeit → frei → Kinder (an Gruppen-/Kita-/Schultagen nur Arbeit ↔ frei, Gruppendienst nur über die Gruppe). Jede Änderung an Betreuung oder Gruppe vergleicht `careSnap()` vorher mit `careDiff()` nachher und meldet automatische Folgen als Hinweis.

5.61: Betreuung: `p.wdc` (Bitmaske) merkt Arbeitstage, die nur wegen Kindergruppe oder Betreuungsplan ausfallen (`wdOff`). `careSync()` (täglich und nach jeder Änderung an Gruppe/Plan) gibt sie zurück, sobald sie niemand mehr braucht. In `careCalc` gilt `jobDayC` (zählt wdc-Tage als Arbeitstage), damit die Rechnung stabil bleibt. Vom Spiel eingeteilte Plantage: Der erste Tag pro Woche und Person (frühester Wochentag) ist `man=2`, landet in `auto` statt `prob` und erscheint unter „Vom Spiel eingeteilt“. Fischer (Fluss/Weiher) hacken im Winter morgens ein Eisloch (`iceHole`, `iceObs`, Ziel-Key `w<id>c` mit anim chop). Haushaltsaufgaben reihum: `rotPick` (plus.js). Dorfplatz: `plazaBusy()` sperrt Fest, Markt, Wettkampf, Regionalfest und Dorfwettkampf, solange etwas läuft oder ein Feiertag mit `pz` ist. Panel in Tabs (`PZTAB`). `plazaLayout(pz)` vergibt jedem Ding ein eigenes Feld (Mitte = Brunnen). Jedes Ding hält rundum ein Feld Abstand zu allen anderen, nur Marktstände dürfen nebeneinander stehen. Gesucht wird von außen nach innen, so passen auf einen vergrößerten Platz mehr Dinge. Was nicht passt, wird nicht gezeichnet, zählt aber weiter. Ist der Platz mit Erweiterungen ein volles Rechteck (`plazaBox`), hängen Lampions und Laternen (`plazaPosts`) an dessen Rand und die Eisbahn wird größer. Marktstände (`marketStall`) am Markttag. Winterschmuck: DECOR `s:'w'` nur im Winter, `per:1` gilt einen Winter (`S.decY`), `decorOn/decorOwned/decorSeason`. Englisch: neue Texte immer mit `LANG==='en'?…:…`; `tr()` macht aus „Family X“ vor Kleinbuchstaben/Klammer/Zeilenende „the X family“ und schreibt „People/Children/…“ nach Zahlen klein. Nachname „Köhler“ wird vor der Übersetzung geschützt (`NPROT`). Prüfskripte: s177 (deutsche Wörter in EN), s180 (EN-Simulation: Meldungen, Tätigkeiten, alle Gebäude), s184 (Personenkarte, Kinder, Dorfplatz).

Englisch: Neue `news()`-Texte werden direkt in der aktuellen Sprache erzeugt (`LANG==='en'?…:…`). Lange Hilfeabsätze, deren deutscher Text sich ändert, stehen als `${LANG==='en'?`…`:`…`}` direkt in ui.js statt als Ganzabsatz in I18N_RAW, weil Ganzabsatz-Einträge bei jeder deutschen Änderung still brechen. Meilensteintitel stehen zusätzlich als Fragmente in I18N_RAW, damit alte, auf Deutsch gespeicherte Meldungen nach dem Sprachwechsel übersetzt werden. Prüfskript: s177 (wechselt auf EN und sucht deutsch wirkende Zeilen in allen neuen Fenstern).

Entscheidungen und Regeln, die gelten:
- **Freizeitgebäude brauchen Personal** (`staff:1` in `data.js`, `staffed(b)` in `core.js`). Ohne Personal: keine Treffen, keine Zufriedenheit. Ältere Bauten bekamen beim Update vier Wochen Schonfrist (`b.sg`). Gasthaus, Hafenschenke, Biergarten, Tanzsaal und Bootsverleih verdienen Geld (`rate`). Die Kirche braucht einen Pfarrer; Küster und Gemeindehelferin arbeiten im Pfarrhaus (+0,15 Glaubenszufriedenheit je Person, höchstens 2).
- **Wanderer und Kaufleute** (`S.wand`, `boat.js`): nur mit Gasthaus samt Personal, 2 Kammern je Gasthaus. Wahrscheinlichkeit pro Tag: Land 7 %, Steg +7 % (Gästeanleger an der Stegspitze, ganzjährig), Flusshafen mit Gästeschuppen +10 % (nicht im Winter). Kaufmann: Land 20 %, Boot 40 %. Kaufmann zu Gast: verkaufende Gewerbe +15 %, Markttag 70 % statt 40 %. Wege richten sich nach den aktuellen Kartengrenzen (`GX0`, `GW` usw.). Wanderer zu Fuß kommen nur von einem Rand, der über Land (Wasser nur per Brücke) mit dem Gasthaus verbunden ist (`landRoute`).
- **Kindergruppen** höchstens 3 Familien; Familien ohne Bedarf treten von selbst aus (`kgPrune`).
- **Öffnungszeiten**: Kindergarten und Schule 7 bis 17 Uhr (`KGO`/`KGC` in `plus.js`). Arbeitszeiten je Beruf in `JOBH` (`core.js`). Kinder kommen bei Bedarf mit in den Betrieb (`kj`-Schlüssel); ein Laden ist kurz zu, wenn die einzige Kraft ein Kind bringt oder abholt.
- **Läden** haben nur offen, solange jemand arbeitet.
- **Kranke Kinder** (`careCalc` in `more.js`, `sickOn`): bleiben zu Hause, keine Gruppe, kein Kindergarten, keine Schule. Ein Elternteil bleibt bei ihnen (zuerst wer frei hat, sonst wer Gruppendienst hätte, sonst per Los) und fehlt bei der Arbeit. Gruppendienst mit krankem Kind im Haus wird von einem anderen Gruppen-Elternteil übernommen (`gEff`), die Gruppe trifft sich dann dort; wer einspringt, fehlt ebenfalls bei der Arbeit.
- **Besuch** nur, wenn die besuchte Person zu Hause ist: Besuchsziele tragen `host:[ids]` (Freund, Gastgeber, Geburtstagskind, Gruppen-Aufsicht), `hostHome`/`atHouse` in `boat.js` prüfen das. Ohne `host` reicht jemand aus dem Haushalt.
- **Kindergruppe-Zeiten** (`grpWins` in `more.js`): Jedes Kind ist in der Gruppe, solange seine eigenen Eltern arbeiten (`jobHrs` ± 0,35 h, Rahmen 5:30 bis 19:30, ohne arbeitende Eltern 8 bis 16:30). Die Aufsicht hat Dienst, solange noch ein Kind da ist. Im Dunkeln oder bei Unwetter drinnen.
- **Krankheit in der Betreuung:** `careCalc` markiert Einträge in `prob` mit `sick` (krankes Kind), `ill` (geplante Betreuungsperson krank) oder `vert` (Vertretung in der Kindergruppe). `kidsHtml` zeigt sie im eigenen Abschnitt „Wegen Krankheit“, nicht unter Aufsichtsproblemen.
- **Geburtstagsgirlande** hängt in `hdecoDraw` (`world.js`) an der Dachtraufe. An dem Tag pausiert Traufen-Deko (Slot 0), über Türkranz und Rosen (Slot 1) hängen keine Wimpel.
- **Geldgeschenk bei Festsitzen** (`stuckDay` am Ende von `boat.js`): Ein Tag zählt als festgesessen, wenn die Kasse unter dem billigsten baubaren Gewerbe liegt und der 7-Tage-Schnitt der Tageseinnahmen ×28 (vier Spielwochen) die Lücke nicht schließt. Nach 10 Spieltagen in Folge gibt es `billigstes Gewerbe − Kasse` (ab 100 Einwohnern das Doppelte), höchstens alle 196 Spieltage (28 Spielwochen, etwa 14 echte Tage), nicht im Tutorial. Finn: soll möglichst nie wiederholt vorkommen. Hinweisfenster `giftModal` mit Knopf zum Bau-Tab Gewerbe.
- **Leute sortieren:** zusätzlich `ansehen` (`statusOf`) und `wett` (Disziplin per Dropdown `WDISC`, Umschalter `WMODE` jetzt/Talent über `abil`/`talCap`).
- **Geldfenster:** Dorfkosten erscheinen als „Dorfkosten bezahlt“ (Minus). Fälliges und Unbezahltes stehen klein darunter ohne Vorzeichen, damit kein verwirrendes Plus auftaucht.
- **Tisch ab Hausbau** (`giveTisch` am Ende von `boat.js`): jede Wohnung bekommt `tisch_G` (Bauerntisch), über `placeB`, beim Teilen des Gutshauses und per Migration `tischMig` (`S.tischV`, läuft auch beim Dorfwechsel über `restore`). Steht am Standardplatz etwas, sucht `tischSpot` eine freie Stelle. `b.tdef` markiert den geschenkten Tisch: Wegnehmen bringt dann 0 Punkte.
- **Aufbauhilfe** (5.55/5.56, Finns Wunsch: Anfang war zu langsam): Startgeld bleibt 180 (300 plus halbe Preise war Finn zu viel). `earlyF(pop)` in `core.js` steckt in `priceT`/`priceI` (also in allen Preisen: Bauen, Einrichtung, Garten, Betten, Tiere, Ausbau, Gebühren) und im Hauspreis: bis 4 Einwohner 60 % (Finns Wahl; 55 % war ihm zu viel), ab 30 Einwohnern 100 %, dazwischen linear. Bestehende Dörfer bekommen einmalig `pacComp()` = geschätzt zu viel Bezahltes für schon Gekauftes, über `pacMig` (`S.pacV`=5, auch beim Dorfwechsel über `restore`). Wer eine frühere Formel bekam, wird auf die Differenz umgerechnet. UPNOTES-Einträge mit `top:1` stehen fett ganz oben, Texte dürfen Funktionen sein.
- **Schlafen** (`bedTime`/`upOf`/`sleepSt` in `plus.js`): jede Person hat eine eigene Schlafenszeit (Kleinkinder ab etwa 19:15, Erwachsene etwa 21:30 bis 22:30, später nach Spätschicht). 15 Minuten vorher „geht ins Bett“. Das Zimmer zeigt im Bett, wer laut `homeAct` schläft oder krank ist. Kinder werden zur Schlafenszeit heimgeholt.
- **Kranke** bleiben zu Hause im Bett (Wrapper am Ende von `boat.js`), mit Tuch auf der Stirn. Die Pflegeperson zeigt „pflegt X“.
- **Klo** (`kloAt`): tagsüber in 3-Stunden-Blöcken mit 40 % Wahrscheinlichkeit für etwa 11 Minuten (Text nach `h.klo`), nachts mit 30 % einmal „stolpert schlaftrunken aufs Klo“.
- **Einsammeln / Kontor** (Finn: nichts automatisch, kein „Alles einsammeln“ im Geldfenster): Ohne Kontor sammelt man in jedem Betrieb (Münze über dem Betrieb oder Knopf in der Innenansicht). Mit Kontor (`kontor`, `one:1`) und mindestens einem Buchhalter (`kontorOK`) steht zusätzlich eine Münze über dem Kontor mit der Summe aller Kassen (die Münzen über den Betrieben bleiben, Finn; einzeln Eingesammeltes fehlt dann einfach in der Summe). Antippen ruft `collectAll`, im Kontor gibt es denselben Knopf. Offline wird nie eingesammelt. Das Haupttutorial lehrt das Einsammeln im Kramladen. Text-Tutorial `kontor` ab 25 Einwohnern.
- **Nachholen beim Start:** `initAdvance()` (ui.js) wird erst am Ende von `tut.js` aufgerufen, damit alle Wrapper (Kontor, Meilensteine, Jahresrückblick, daily-Wrapper) auch beim Nachrechnen der Offline-Zeit greifen. `awayHtml` sortiert Neuigkeiten nach Wichtigkeit (`AWP`), lässt Kleinkram weg (`AWSKIP`) und fasst „wieder gesund“ und Freundschaften zusammen. Das Fenster kommt auch nach mehr als 8 Spielstunden im Hintergrund.
- **Meilensteine** `MS` (boat.js, 42 Stück): Liste in fester Reihenfolge, Belohnung `b × (1+pop/12)` zum Zeitpunkt des Erreichens, liegt in `S.msP` und wird unter Leute → Gemeinde → Meilensteine abgeholt (Finn: abholen, nicht automatisch). `S.ms` = erreichte Ids. Bei alten Dörfern zählt beim ersten Prüfen alles schon Erreichte ohne Belohnung (`S.msV`=2, auch für die in v2 neu hinzugekommenen `MS2`).
- **Gemeinderatssitzung** (`sessDay`/`doSession`, boat.js): am ersten Mittwoch im Monat (bei Feiertag Donnerstag), 19:45 bis 21:15, nur mit Bürgermeister. Ort: Gasthaus, falls vorhanden (dann `rat`-Key, keine Bargäste, der Wirt arbeitet), sonst beim Bürgermeister. Kinder unter 12 von Ratsleuten bleiben beim anderen Elternteil, sonst bei den nächsten Nachbarn mit jemandem zu Hause (`sessKidHost`). Jede Sitzung macht genau einen Vorschlag (`PROPS`; gibt es nichts Dringendes, kommt einer der Ersatzvorschläge mit `fb:1`: neues Gewerbe, Fest, Wohnhaus, zwei Laternen), Zeit bis zur nächsten Sitzung, Belohnung `20 × (1+pop/12)` und +2 Zufriedenheit, ausgezahlt sobald erfüllt (`propReward`).
- **Jahresrückblick** `ystat()` zählt über einen `news`-Wrapper (Geburten, Tode, Zuzug, Sieger, Brände) und `placeB` mit. Beim Jahreswechsel in `daily` → `yrevMake`, Fenster plus Eintrag in der Zeitung (wenn vorhanden), Archiv `S.yrevs` (10 Jahre).
- **Schnee auf Wegen** `S.rs` (0 bis 1) und `S.clr` (geräumte Wegfelder): Schneefall erhöht `rs` und deckt Geräumtes wieder zu. Schaufeln dürfen Erwachsene, die gerade nicht arbeiten, nicht betreuen (CARE, Dienst, Gruppe, Pflege) und nicht die letzte Aufsicht für Kinder unter 10 zu Hause sind (`canShovel`), 8 bis 16 Uhr. Sie arbeiten sich ab der eigenen Haustür entlang der Wege nach außen (`roadOrder`, je Feld etwa 7 Spielminuten). Langsamer läuft man nur auf ungeräumten Wegfeldern (`snowSpd`). Nur ungeräumte Felder werden weiß gezeichnet.
- **Dorfbote** (`paperHtml` in ui.js, `artPic`/`PIC` in boat.js): Kopfzeile mit Nummer, Datum und Preis, Aufmacher mit Initiale. Jeder Artikel hat eine Strichzeichnung (SVG, nach Schlagzeile gewählt), Gebäude-Artikel eine Sepia-Zeichnung des Gebäudes (`paperPaint`). Kommen Leute namentlich vor, speichert ein Wrapper um `news`/`press` ihr Aussehen (`pl`, bis 2 Personen), gezeichnet als Brustbild mit `pavPaint` (Neuigkeiten und Dorfbote).
- Frühe Arbeitsbeginne (Bäcker) gehen auch vor Sonnenaufgang zur Arbeit (`targetOf` in `core.js`).
- **Unwetter** (`harshWx`): Schneesturm und Starkregen treiben alle ins Haus, Außenbetriebe −25 %.
- **Freunde**: Maximum je Person `frCap` (Schnitt 4; 15 % Eigenbrötler mit 1 bis 2, 15 % Gesellige mit 6 bis 7), immer beidseitig. Nur Gleichaltrige (`frAgeOK`): Kinder höchstens 2 Jahre auseinander, unter 5 höchstens 1; Erwachsene (ab 18) nur mit Erwachsenen.
- **Laune-Tab** (nicht Beruf-Tab, der ist voll): Arbeitskraft durch die Laune, Punkte pro Arbeitstag höchstens (volle Zufriedenheit, sonst alles wie jetzt, nach Essen), jetzt und in zwei Wochen (`satIn2W`, gleiche Formel wie der Tageslauf über `satDelta`).
- **Pfad umlegen**: `reconnect` sucht vom abgeschnittenen Wegstück aus die Verbindung mit den wenigsten neuen Feldern.
- **Erste Häuser**: die ersten zwei selbst gebauten sofort bezogen, das dritte binnen 3, das vierte binnen 7 Tagen.
- **Bauen auf Pfaden**: Ersatzpfad nur, wenn sonst Gebäude abgeschnitten wären; neuer und abgerissener Pfad kosten wie im Gelände-Werkzeug.

- **Feiertage** (`HOLI` in `more.js`, Szenen in `boat.js` unter „Feiertage im Dorf“): arbeitsfrei außer `HOLWORK` (Bäcker, Wirte, Kirche, Arzt, Tiere, Freizeitpersonal); Kindergarten und Schule zu. Maibaum (ganzer Mai), Tanz am 1. Mai, Johannisfeuer, Laternenumzug an Martini, Ostereiersuche, Erntedankfest, Raketen an Neujahr, Weihnachten zu Hause (Kochen, Kirche, Bescherung, Baum und Geschenke in der Stube, Gänsebraten). Bei schlechtem Wetter fällt das Draußen aus.
- **Geburtstage**: alle feiern (`S.parties`); teilen sich Geburtstagskinder mindestens die Hälfte der Freunde des kleineren Kreises (mindestens einen), feiern sie zusammen. Wimpelkette am Haus, Kuchen drinnen.
- **Nordlicht**: fest auf der Karte verankert (Finn will nicht, dass es mit der Kamera mitwandert), Größe begrenzt (höchstens etwa 560 × 300 Weltpixel), Mindeststärke, damit es immer als Nordlicht erkennbar ist. Ein Band zieht sich über die ganze Kartenbreite von links nach rechts (Finn: „Achse in Gänze nutzen“); wie hoch über der Karte es hängt, wechselt von Nacht zu Nacht. Nicht jede Nacht (Winter etwa jede vierte).
- **Tutorial auf kleinen Bildschirmen** (`tutLayout` in `tut.js`): Bei Zielen auf der Karte steht die Blase quer an der rechten Seite, hochkant oben oder unten, und die Karte wird so verschoben, dass das Ziel frei liegt. Eine schmal gemachte Blase bleibt für den Schritt schmal (sonst Flackern). Tests auch bei 640×300 und 320×568 laufen lassen.
- **Dinge, die von selbst in Wohnungen auftauchen** (Weihnachtsbaum, Geschenke): Platz über `roomFreeSpot` in `room.js` suchen, nie auf Möbel, Betten oder vor die Tür (Teppich ist erlaubt); der Kuchen nur, wenn ein Tisch da ist.
- **Personal draußen** (`STAFFOUT` in `boat.js`): Biergarten bedient, Bootsverleih an den Liegeplätzen, Spielplatz, Übungsplätze pflegen.
- Betreuung nach Plan zählt auch bei Eltern ohne Arbeitsstelle als Arbeitstag (`loadOf` in `ui.js`, `icWork` im Tageslauf).
Vorgemerkt (Finn will es später): **Push-Benachrichtigungen.** Plan: Beim Schließen rechnet das Spiel die nächsten wichtigen Zeitpunkte aus (erste volle Kasse, erwartete Familie eingezogen, Gebäude verfällt in einem Tag, Gewerbe steht still, Kaufmann da, Kind geboren, morgen Kinder ohne Aufsicht) und legt sie in Supabase ab; ein Zeitplan (pg_cron) schickt fällige Nachrichten per Web Push (VAPID, Edge Function). Gegen Spam: höchstens eine Nachricht alle paar Stunden, keine zwischen 22 und 8 Uhr, jede Art nur einmal bis zum nächsten Öffnen. iPhone nur als Home-Bildschirm-App.
Neue Wünsche und Entscheidungen bitte hier unten kurz ergänzen, damit der nächste Chat Bescheid weiß.
