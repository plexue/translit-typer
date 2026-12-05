# Hilfedateien pro Schrift (#235)

Stand: 2026-12-05. Status: siehe Tabelle.

Bezug: Issue #235 "Hilfedateien Pro Schift in docs" (Titel seit 2026-12-05: "Hilfedateien pro Schrift in docs"), Meilenstein 1.8.4. Erweitert die Hilfeseiten aus #136. Der Pilot (Hausa Ajami, Mende, Lepcha) ist ueber PR #143 und #144 in `main`; #136 selbst ist offen (Meilenstein 1.9.9). Die Entscheidungen 1 bis 9 aus #136 (`docs/urs-1.8.5/hilfeseiten.md` auf `main`, Blob `07e13e6`) bleiben unveraendert gueltig; diese Datei enthaelt nur Neues.

Auftrag des Nutzers (2026-12-05), Text von #235: Pro Schrift (aber inklusive ihrer Varianten) Eingabetabelle, Erklaerungen, Hinweise, Links. Vielleicht mit LaTeX > PDF. Moeglichst kleine Dateien. Sollen auf Server bereitstehen.

Auftrag des Nutzers (2026-12-05): "Nimm alle Entwuerfe an und leg die Dateien an".

## Ist-Stand

- Gelesen (Stand `main` 24cdf51 am 2026-12-05): `tools/build-help.js` (Blob `ebd03d8`, vollstaendig), `tests/ascii.test.js` (Blob `e1f73f7`, vollstaendig), `.htaccess` (vollstaendig), `docs/help/de/afrika/mende.md` (vollstaendig), `src/47l-variants.js` (Blob `63a36e9`, vollstaendig), `src/35m-xiaoerjing.js` (Blob `869490a`, vollstaendig), `src/34-regions.js` (Blob `f036927`, vollstaendig), Wurzelverzeichnis, Verzeichnis `src/` (Auflistung) und die Verzeichnisse `docs/help/`, `docs/help/de/`, `docs/help/de/afrika/`, `docs/help/de/suedasien/` (Auflistung).
- Ausschnitt (Codesuche, nicht ganze Dateien): `src/04-cyrillic-more.js` (ab, kbd), `src/25-near-east.js`, `src/29e-arabic-b.js` (arn), `src/35c-ottoman.js` (ota, otm), `src/35g-hausa-ajami.js`, `src/35f-wolofal.js`, `src/35n-uyghur-arabic.js`, `src/35o-kazakh-arabic.js`, `src/35p-berber.js`, `src/35q-kashmiri.js`, `src/35r-swahili-ajami.js`.
- `tools/build-help.js` kennt nur drei Schemata in einer festen Zuordnung (`PILOT`), erzeugt nur Markdown und hat weder Varianten noch Erklaerungen noch Links. Es bricht ab, wenn `sc.group` eines Schemas nicht in `REGION_DIR` steht.
- `src/34-regions.js` setzt `SCHEMES[id].group` fuer alle IDs in `REGIONS` beim Laden. IDs, die spaeter per `REGIONS.find(...).ids.push(...)` angehaengt werden (Dateien nach 34), bekommen die Region dadurch nicht; ohne eigenes `group` bleibt es leer (gesehen bei ota und otm).
- Codesuche in `src/` ohne Treffer: Khinalug, Kaitag (Issues #125 und #126 tragen den Meilenstein 1.8.8). Armi-Zahlzeichen wurde nicht gesucht.
- Nicht gelesen: `engine.js`, `docs/help/en/` (nur Ordner), `sw.js`, `docker/`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| H1 | Quelle der Wahrheit | Markdown-Datei pro Schrift unter `docs/help/<sprache>/<region>/<schrift>.md` (Ort und Struktur nach #136, Entscheidungen 1 und 6) | bestaetigt | 2026-12-05 |
| H2 | Ausgabeformat | Statische HTML-Seite pro Schrift, aus der Markdown-Datei erzeugt. Kein LaTeX | bestaetigt | 2026-12-05 |
| H3 | PDF | Ueber den Browser-Druck mit Print-CSS. Kein PDF-Bestand im Repository | bestaetigt | 2026-12-05 |
| H4 | Erzeugung | `tools/build-help.js` wird erweitert: Liste der Schriften (bisher feste Zuordnung `PILOT`), HTML-Ausgabe, Erklaerung und Links | bestaetigt | 2026-12-05 |
| H5 | Zeichenregel | Liegt die HTML-Ausgabe ausserhalb der vom ASCII-Test ausgenommenen Ordner, schreibt der Generator Nicht-ASCII-Zeichen als `&#xXXXX;`, im CSS als `\XXXX` | bestaetigt | 2026-12-05 |
| H6 | Varianten | Varianten einer Schrift stehen in derselben Datei, je Variante eine Ueberschrift, oben eine Variantenuebersicht. Die Standardvariante (erster Eintrag in `variants`) hat die volle Eingabetabelle, jede weitere Variante nur die Zeilen, die vom Standard abweichen, mit dem Hinweis "uebrige Zeilen wie Standard" | bestaetigt (Fassung vom 2026-12-05); Verfeinerung "nur abweichende Zeilen" Annahme | 2026-12-05 |
| H7 | Aufbau einer Seite | Kopf (Name, Region, Schreibrichtung, Varianten, Status), Eingabetabelle, Erklaerung, Hinweise, Links | bestaetigt | 2026-12-05 |
| H8 | Quellen und Links | Wikipedia und Omniglot; dazu Links zu languages.fandom.com und eurphon.info, wenn vorhanden; IPA, falls verfuegbar | bestaetigt | 2026-12-05 |
| H9 | Dateigroesse | Ein gemeinsames CSS, keine Bilder, kein JavaScript; Ziel unter 20 KB pro Seite (nicht gemessen) | Annahme | 2026-12-05 |
| H10 | Bereitstellung auf dem Server | Der Build schreibt die HTML-Seiten nach `help/<sprache>/<region>/<schrift>.html` im Wurzelverzeichnis (der Name `help` ist dort nicht vorhanden). Der ASCII-Test prueft diesen Ordner, deshalb gilt H5. `.htaccess` setzt fuer `.html` bereits `no-cache`. Ob der Server `docs/` ausliefert, ist nicht belegt. Der Pilot aus #136 (Entscheidung 4: kein Link aus der App) bleibt unberuehrt | Annahme | 2026-12-05 |
| H11 | Pilotschriften (ersetzt die erste Liste) | Zehn Schemata, die laut Codesuche in `src/` vorhanden sind und eine Region (`group`) tragen: Mende Kikakui (mnd), Hausa Ajami (hau), Lepcha (lep), Swahili Ajami (sw), Wolofal (wol), Berber Tashelhit arabisch (shi), Kaschmiri arabisch (ks), Uigurisch arabisch (ugar), Kasachisch China arabisch (kkar), Xiaoerjing (xej, mit den Varianten Moschee-System und Linxia). Abchasisch (ab) und Kabardinisch (kbd) (Region Kaukasus) sowie Arabisch DIN 31635 (arn) (Region Naher Osten) bekommen ihre Region ueber `REGIONS` in `src/34-regions.js` und sind ebenfalls geeignet; sie stehen nicht in der Liste, damit sie bei zehn Schriften bleibt. Khinalug, Kaitag und der Akzent-Eintrag (#128) folgen, sobald sie in der App vorhanden sind | Annahme | 2026-12-05 |
| H12 | Umfang von 1.8.4 | `docs/urs-1.8.4/umfang.md` bleibt unveraendert (Projektanweisung: Dateien offener Versionen werden spaeter migriert und bleiben bis dahin unveraendert). Umfang ist der Meilenstein 1.8.4; #235 traegt ihn bereits | Annahme | 2026-12-05 |
| H13 | Hinweise und Sprachen | #136 Entscheidung 8 gilt auch fuer die HTML-Seiten: Hinweise nur Deutsch, die englische Seite traegt den Vermerk "Notes available in German only" | Annahme | 2026-12-05 |
| H14 | Varianten erkennen | Der Generator liest `variantTitle` und `variants` (je `key` und `label`) aus dem Schema (belegt in `src/47l-variants.js` und `src/35m-xiaoerjing.js`). `variantTitle` ist eine Ueberschrift zweiter Ebene, jede Variante eine Ueberschrift dritter Ebene mit dem `label`. Fuer jede weitere Variante werden dieselben Schluessel aus `sc.map` mit der Option `variant: <key>` durchgerechnet; der Standard braucht die Option nicht (`convOptions` setzt sie nur fuer Nicht-Standard). Bei Xiaoerjing haben beide Tabellen dieselben Schluessel, `sc.map` enthaelt nur die Standardtabelle. Offen: mit welcher Signatur `sc.convert` im Skript die Option annimmt (`engine.js` nicht gelesen); die Pruefung erfolgt an der Xiaoerjing-Seite | Annahme | 2026-12-05 |
| H15 | Region fuer den Ordner | Fuer die Pilotschriften genuegt `sc.group`. Fuer den spaeteren Rollout auf alle Schriften leitet der Generator die Region aus `REGIONS` ab (`REGIONS.find(r => r.ids.includes(id))`), weil nachtraeglich angehaengte IDs mit `group: ''` sonst ohne Region blieben (z. B. ota, otm). Offen: ob `engine.js` `REGIONS` exportiert (nicht gelesen) | Annahme | 2026-12-05 |
| H16 | Ausgabe-Pfade und Stylesheet | HTML-Seiten unter `help/<sprache>/<region>/<schrift>.html`, gemeinsames Stylesheet `help/help.css` (nur ASCII, eingebunden als `../../help.css`). Die HTML-Seite entsteht aus der Markdown-Seite durch einen kleinen eigenen Umwandler im Generator (Ueberschriften, Listen, Tabellen, Zitat, Absaetze, `code`, Links, Kommentar), ohne Abhaengigkeit. Schritt 1 umfasst nur hau, mnd und lep; die sieben weiteren aus H11 folgen in einem eigenen Schritt. Schriftarten fuer die Zeichen sind nicht eingebunden, es gelten die Systemschriften | Annahme | 2026-12-05 |
| H17 | Schritt 2: sieben weitere Schriften | Aufgenommen werden sw, wol, shi, ks, ugar, kkar und xej mit den Dateinamen swahili-ajami, wolofal, berber-tashelhit-arabisch, kaschmiri-arabisch, uigurisch-arabisch, kasachisch-china-arabisch und xiaoerjing. Die Eingabetabelle zeigt bei sw, wol, shi, ks, ugar und kkar den Wert aus `map` statt `convert(Eingabe)`, weil `convert` vom Wortkontext abhaengt (Anfangsformen, Sukun, Hamza, Wortmarke); reine Kombinationszeichen stehen mit vorangestelltem U+25CC. Xiaoerjing (Region Ostasien) rechnet mit `convert`; die Variantentabellen folgen H6 und H14 (Ueberschrift zweiter Ebene aus `variantTitle`, je Variante eine Ueberschrift dritter Ebene, weitere Varianten nur mit abweichenden Zeilen und dem Satz "Uebrige Zeilen wie Standard"). Variantenbezeichnungen und `variantTitle` bleiben deutsch. Die Xiaoerjing-Seite (400 Silben) wird voraussichtlich ueber 20 KB liegen (H9); nicht gemessen | Annahme | 2026-12-05 |

## Offene Punkte

Siehe `hilfedateien-fragen.md`.
