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
Version 5.46 (6. Dezember 2026).

Entscheidungen und Regeln, die gelten:
- **Freizeitgebäude brauchen Personal** (`staff:1` in `data.js`, `staffed(b)` in `core.js`). Ohne Personal: keine Treffen, keine Zufriedenheit. Ältere Bauten bekamen beim Update vier Wochen Schonfrist (`b.sg`). Gasthaus, Hafenschenke, Biergarten, Tanzsaal und Bootsverleih verdienen Geld (`rate`). Die Kirche braucht einen Pfarrer; Küster und Gemeindehelferin arbeiten im Pfarrhaus (+0,15 Glaubenszufriedenheit je Person, höchstens 2).
- **Wanderer und Kaufleute** (`S.wand`, `boat.js`): nur mit Gasthaus samt Personal, 2 Kammern je Gasthaus. Wahrscheinlichkeit pro Tag: Land 7 %, Steg +7 % (Gästeanleger an der Stegspitze, ganzjährig), Flusshafen mit Gästeschuppen +10 % (nicht im Winter). Kaufmann: Land 20 %, Boot 40 %. Kaufmann zu Gast: verkaufende Gewerbe +15 %, Markttag 70 % statt 40 %. Wege richten sich nach den aktuellen Kartengrenzen (`GX0`, `GW` usw.).
- **Kindergruppen** höchstens 3 Familien; Familien ohne Bedarf treten von selbst aus (`kgPrune`).
- **Öffnungszeiten**: Kindergarten und Schule 7 bis 17 Uhr (`KGO`/`KGC` in `plus.js`). Arbeitszeiten je Beruf in `JOBH` (`core.js`). Kinder kommen bei Bedarf mit in den Betrieb (`kj`-Schlüssel); ein Laden ist kurz zu, wenn die einzige Kraft ein Kind bringt oder abholt.
- **Läden** haben nur offen, solange jemand arbeitet.
- **Unwetter** (`harshWx`): Schneesturm und Starkregen treiben alle ins Haus, Außenbetriebe −25 %.
- **Freunde**: Maximum je Person `frCap` (Schnitt 4; 15 % Eigenbrötler mit 1 bis 2, 15 % Gesellige mit 6 bis 7), immer beidseitig.
- **Erste Häuser**: die ersten zwei selbst gebauten sofort bezogen, das dritte binnen 3, das vierte binnen 7 Tagen.
- **Bauen auf Pfaden**: Ersatzpfad nur, wenn sonst Gebäude abgeschnitten wären; neuer und abgerissener Pfad kosten wie im Gelände-Werkzeug.

- **Feiertage** (`HOLI` in `more.js`, Szenen in `boat.js` unter „Feiertage im Dorf“): arbeitsfrei außer `HOLWORK` (Bäcker, Wirte, Kirche, Arzt, Tiere, Freizeitpersonal); Kindergarten und Schule zu. Maibaum (ganzer Mai), Tanz am 1. Mai, Johannisfeuer, Laternenumzug an Martini, Ostereiersuche, Erntedankfest, Raketen an Neujahr, Weihnachten zu Hause (Kochen, Kirche, Bescherung, Baum und Geschenke in der Stube, Gänsebraten). Bei schlechtem Wetter fällt das Draußen aus.
- **Geburtstage**: alle feiern (`S.parties`); teilen sich Geburtstagskinder mindestens die Hälfte der Freunde des kleineren Kreises (mindestens einen), feiern sie zusammen. Wimpelkette am Haus, Kuchen drinnen.
- **Nordlicht** hängt im Bildschirm am Himmel (leichte Parallaxe), nicht mehr an der Karte.
- **Personal draußen** (`STAFFOUT` in `boat.js`): Biergarten bedient, Bootsverleih an den Liegeplätzen, Spielplatz, Übungsplätze pflegen.
- Betreuung nach Plan zählt auch bei Eltern ohne Arbeitsstelle als Arbeitstag (`loadOf` in `ui.js`, `icWork` im Tageslauf).
Neue Wünsche und Entscheidungen bitte hier unten kurz ergänzen, damit der nächste Chat Bescheid weiß.
