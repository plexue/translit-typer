# Hilfeseite einer Schrift

Stand: 2026-12-26 (HP-L10 neu). Status: je Eintrag. Bezug: Issue #136 "Hilfeseiten" (Meilenstein 1.9.9) und Issue #235 "Hilfedateien pro Schrift in docs" (Meilenstein 1.8.4). Es gilt die Projektanweisung. Zusammengeführt am 2026-12-24 aus `docs/urs-1.8.4/hilfedateien.md`, `docs/urs-1.8.4/hilfedateien-fragen.md` und `docs/urs-1.9.9/hilfeseiten.md`. Weitere Quellen: `docs/urs-allgemein/hilfe-und-schema.md` (HS-W2, HS-W8, HS-W10, HS-W14), `docs/urs-allgemein/zeichenlisten.md` (ZL-Z10). Kennungen HP-L1 bis HP-L8: geprüft gegen `docs/urs-allgemein/README.md` (Blob aa70cd4c71226c5506bb7a7be19b4f838e2e5431), 2026-12-24. Kennungen HE1 bis HE9 und H1 bis H19: geprüft gegen `docs/urs-allgemein/README.md` (Blob aa70cd4c71226c5506bb7a7be19b4f838e2e5431), 2026-12-24; als Kennungen einer Themendatei zulässig; HE1 bis HE9 tragen ein Datum je Eintrag (Abschnittsdatum 2026-12-02, je Eintrag nicht belegt; Nutzer, Option A, 2026-12-24).

## Ist-Stand

### Lesehinweis

Datum: 2027-01-02. Status: Entwurf.

Diese Datei enthält Anforderungen und historische Originaltexte.
Die übernommenen Abschnitte unter „Erzeugung und Ablage“ beschreiben
frühere Festlegungen und Arbeitsstände. Ihre Ablösungen stehen unter
„Hinweise“ und in den jeweils verknüpften Nachfolgeregeln; sie sind
nicht als zusätzliche aktuelle Anforderungen zu lesen.

Anforderung und Umsetzung sind zu unterscheiden: Der bisherige
Generator `tools/build-help.js` liest die Engine und bestehende
Hilfedaten. Der URS-Generator `tools/hilfe-erzeugen.js` ist ein
getrennter Erzeugungsweg. Aus dem Vorhandensein einer Anforderung
folgt nicht, dass beide Generatoren sie bereits umsetzen.

Historische Angaben zu gelesenen Dateien und Prüfungen sind keine
Nachweise für den heutigen Implementierungs- oder Teststand.

- H7 (bestätigt): Seitenaufbau Kopf, Eingabetabelle, Erklärung, Hinweise, Links.
- H19 (Annahme): Raster abgelöst durch HP-L2; Theme und Druckregeln gelten weiter (HP-G1, HP-G2).
- H18 ist durch HS-W8 abgelöst; die Tabelle entsteht aus der Zeichenliste (HS-W2).
- Nicht gelesen: `tools/build-help.js`, `help/help.css`, `engine.js`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| HP-L1 | Wo steht die Zeichentabelle? | In Spalte 3 rechts neben dem Text, als eigene Spalte mit eigenem Scroll. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L2 | Gilt das Raster aus H19? | Nein. Die Zeichentabelle bleibt eine normale Tabelle. H19 ist dadurch abgelöst. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L3 | Seitenaufbau? | H7 gilt und wird um den Schnellstart erweitert. Der Abschnitt Darstellung entfällt, bis es eine URS-Quelle gibt. | bestätigt (Nutzer, Option B für den Schnellstart, Option A für Darstellung) | 2026-12-24 |
| HP-L4 | Woher kommt der Schnellstart? | Aus dem URS-Abschnitt "Beispiele" (HS-W14), die ersten drei Zeilen der Beispieltabelle. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L5 | Welche Spalten hat die Eingabetabelle? | Eingabe, Zeichen, IPA, Beispiel, aus der Zeichenliste (ZL-Z10). Je Variante eine Überschrift (HS-W10). Steht in der Spalte Regel ein Regeltyp, zeigt die Spalte Eingabe den Wortlaut der Spalte Regel (HS-W5 (5)). | bestätigt (Nutzer, Option A); Ergänzung Eingabezelle bei Regeltyp: Entwurf (Nutzer, Option A, 2026-12-24) | 2026-12-24 |
| HP-L6 | Breakpoints und Spalten? | Ab 1000 px drei Spalten: Spalte 1 Inhaltsverzeichnis (mitlaufend) und Kopfdaten (Region, Schreibrichtung, Variantenübersicht, Status); Spalte 2 Schnellstart, Erklärung, Hinweise, Links (H8); Spalte 3 Eingabetabelle. Von 700 bis 1000 px zwei Spalten: links Inhaltsverzeichnis, Kopfdaten und Text, rechts die Eingabetabelle. Unter 700 px eine Spalte, Inhaltsverzeichnis einklappbar oben; Reihenfolge: Kopfdaten, Schnellstart, Eingabetabelle, Erklärung, Hinweise, Links. | bestätigt (Nutzer, Option B, Option A, 2026-12-24); unter 700 px: bestätigt (Nutzer, Option A, 2026-12-24) | 2026-12-24 |
| HP-L7 | Quellen der Hilfeseite? | HS-W2 wird um den Abschnitt "Beispiele" (HS-W14) als Quelle des Schnellstarts erweitert. Die Änderung steht in `docs/urs-allgemein/hilfe-und-schema.md` (HS-W2). | bestätigt (Nutzer, 2026-12-24); Änderung an `hilfe-und-schema.md` umgesetzt (Commit 491049b, 2026-12-24) | 2026-12-24 |
| HP-L8 | Kopf über allen Spalten? | Schriftname, Sprache, Link "Zurück zum Typer", Schrift-Auswahl. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L9 | Bekommt die Hilfeseite einen Abschnitt Darstellung? | Nein. Der Abschnitt entfällt dauerhaft; Schriftart und Browsertest bleiben Einträge der Themendatei. Die URS kennt dafür keine Quelle (HS-W14 nennt nur Kopf, Hinweise, Regeln, Beispiele). | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L10 | Wie zeigt die Hilfeseite Akzentformen? | Die Eingabetabelle führt Akzentformen nicht einzeln, weder vorkomponierte Zeichen (zum Beispiel `á`) noch jotierte Formen (zum Beispiel `já`). Für jede Schrift mit Akzentregel steht genau eine Zeile mit Platzhalter: Eingabe `V` + `´` (U+00B4), Ergebnis `V` + U+0301. `V` steht für einen Vokal der Schrift. Bei Schriften mit Gravis (`bg`, `mk`) steht U+0300, dazu gilt der Backtick. Die Einzelfälle gelten weiter; sie stehen in der Themendatei unter Regeln und in den Beispielen, nicht in der Tabelle. | Entwurf (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| HP-P1 | Gilt die Liste der zehn Pilotschriften (H11) neben HS-W9 (3)? | Nein. H11 ist abgelöst. Die Hilfeseiten der Bestandsschriften werden in 2.5.0 aus der URS umgestellt (HS-W9 (3)); für `armi` gilt HS-W9 (4). | bestätigt (Nutzer, Option A) | 2026-12-24 |

## Gestaltung der HTML-Seite

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| HP-G1 | Theme? | CSS-Variablen, hell und dunkel über `prefers-color-scheme`, ruhige Grautöne, gedämpfter Akzent, Zeilenstreifen. Nicht an die Themefarben der App gekoppelt (2.3.0). Quelle: H19 ohne Raster. | Annahme | 2026-12-24 |
| HP-G2 | PDF und Druck? | Über den Browser-Druck mit Print-CSS; kein PDF-Bestand im Repository. Quelle: H3, H19. | bestätigt (Nutzer, 2026-12-05) | 2026-12-24 |
| HP-G3 | Dateien und Größe? | Ein gemeinsames Stylesheet `help/help.css` (nur ASCII), keine Bilder, kein JavaScript, Systemschriften; Ziel unter 20 KB je Seite (nicht gemessen). Quelle: H9, H16. | Annahme | 2026-12-24 |

## Erzeugung und Ablage

Wörtlich übernommen, Status und Datum unverändert.

### Aus hilfeseiten.md (#136, Datum 2026-12-02), Kennungen HE1 bis HE9

Bezug: Issue #136 "Hilfeseiten", Meilenstein 1.9.9. Pilot mit Hausa-Ajami, Mende und Lepcha.

#### HE1. Ablageort

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Die Hilfeseiten liegen unter `docs/help/`.
- Hinweis: Die Schreibweise "DOCS/help" im Ursprungstext von #136 wird damit zu `docs/help` (der Ordner `docs` existiert im Repo klein geschrieben).

#### HE2. Erzeugung der Tabelle

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Die Tabelle der Umwandlungen wird per Skript aus dem Quellcode erzeugt.

#### HE3. Sprachen

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Die Seiten erscheinen auf Deutsch und Englisch. Der Aufbau soll weitere Sprachen später ermöglichen.

#### HE4. Verlinkung aus der App

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Im Pilot werden die Seiten nicht aus der App verlinkt, sondern nur aus der README.

#### HE5. Widersprechende Quellen

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Für die Tabelle gilt der Quellcode (was die App tatsächlich tut). Für den Hintergrund stehen Wikipedia und Omniglot nebeneinander, bei Abweichungen mit Hinweis auf der Seite.

#### HE6. Ordnerstruktur nach Sprache und Region

- Status: bestätigt (Variante B)
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Oberster Ordner ist die Sprache, darunter folgt die Region, darunter die Seite der Schrift. Beispiel: `docs/help/de/suedasien/lepcha.md` und `docs/help/en/suedasien/lepcha.md`.
- Regionsordner (bestätigt): Die Ordnernamen sind kleingeschriebene ASCII-Namen mit Bindestrich und stehen im Skript als feste Zuordnung zu den Regionen in `REGIONS` (`src/34-regions.js`).

| Region in der App | Ordnername |
|---|---|
| Osteuropa | `osteuropa` |
| Wolga und Ural | `wolga-und-ural` |
| Balkan und Südeuropa | `balkan-und-suedeuropa` |
| Historisches Europa | `historisches-europa` |
| Kaukasus | `kaukasus` |
| Naher Osten | `naher-osten` |
| Sibirien | `sibirien` |
| Zentralasien | `zentralasien` |
| Ostasien | `ostasien` |
| Südasien | `suedasien` |
| Südostasien | `suedostasien` |
| Afrika | `afrika` |
| Nordamerika | `nordamerika` |

#### HE7. Hinweise der App

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Das Skript liest zusätzlich zur Tabelle die Hinweise (Notes) der App aus.

#### HE8. Hinweise nur in einer Sprache

- Status: bestätigt (Variante A)
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Die Hinweise der App liegen nur auf Deutsch vor. Die englische Seite übernimmt den deutschen Hinweistext unverändert und trägt oben den Vermerk "Notes available in German only".

#### HE9. Prüfzeichenfolgen und Ziffern

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung Lepcha: Cluster (`kl`, `gl`, `pl`, `fl`, `bl`, `ml`, `hl`) werden mit nachgestelltem `a` geprüft und stehen als `kla`, `gla` usw. in der Tabelle, weil die App sie nur vor einem Vokal als eigenes Zeichen schreibt.
- Entscheidung Hausa Ajami: Konsonanten stehen blank in der Tabelle (ohne Fatha und ohne Sukun). Der Wert stammt aus der Map im Quellcode. Die Vokale stammen weiter aus der Umwandlung.
- Entscheidung Ziffern: Eingaben, die nur aus Ziffern bestehen, stehen in einer eigenen Tabelle nach den Buchstaben.
- Bezug: Diese Festlegungen ergänzen Entscheidung 2 und 5. Die Tabelle bleibt aus dem Quellcode abgeleitet, zeigt aber nicht in jeder Zeile die unmittelbare Ausgabe von `convert()` für die Eingabe allein.

Offen (aus hilfeseiten.md): Keine.

### Aus hilfedateien.md (#235, Stand 2026-12-05), Kennungen H1 bis H19

Bezug: Issue #235 "Hilfedateien Pro Schift in docs" (Titel seit 2026-12-05: "Hilfedateien pro Schrift in docs"), Meilenstein 1.8.4. Erweitert die Hilfeseiten aus #136. Der Pilot (Hausa Ajami, Mende, Lepcha) ist ueber PR #143 und #144 in `main`; #136 selbst ist offen (Meilenstein 1.9.9). Die Entscheidungen 1 bis 9 aus #136 (`docs/urs-1.9.9/hilfeseiten.md` auf `main`, verschoben am 2026-12-05 von `docs/urs-1.8.5/`; Blob vor der Verschiebung `07e13e6`) bleiben unveraendert gueltig; diese Datei enthaelt nur Neues.

Auftrag des Nutzers (2026-12-05), Text von #235: Pro Schrift (aber inklusive ihrer Varianten) Eingabetabelle, Erklaerungen, Hinweise, Links. Vielleicht mit LaTeX > PDF. Moeglichst kleine Dateien. Sollen auf Server bereitstehen.

Auftrag des Nutzers (2026-12-05): "Nimm alle Entwuerfe an und leg die Dateien an".

#### Ist-Stand aus hilfedateien.md (Stand 2026-12-05)

- Gelesen (Stand `main` 24cdf51 am 2026-12-05): `tools/build-help.js` (Blob `ebd03d8`, vollstaendig), `tests/ascii.test.js` (Blob `e1f73f7`, vollstaendig), `.htaccess` (vollstaendig), `docs/help/de/afrika/mende.md` (vollstaendig), `src/47l-variants.js` (Blob `63a36e9`, vollstaendig), `src/35m-xiaoerjing.js` (Blob `869490a`, vollstaendig), `src/34-regions.js` (Blob `f036927`, vollstaendig), Wurzelverzeichnis, Verzeichnis `src/` (Auflistung) und die Verzeichnisse `docs/help/`, `docs/help/de/`, `docs/help/de/afrika/`, `docs/help/de/suedasien/` (Auflistung).
- Ausschnitt (Codesuche, nicht ganze Dateien): `src/04-cyrillic-more.js` (ab, kbd), `src/25-near-east.js`, `src/29e-arabic-b.js` (arn), `src/35c-ottoman.js` (ota, otm), `src/35g-hausa-ajami.js`, `src/35f-wolofal.js`, `src/35n-uyghur-arabic.js`, `src/35o-kazakh-arabic.js`, `src/35p-berber.js`, `src/35q-kashmiri.js`, `src/35r-swahili-ajami.js`.
- `tools/build-help.js` kennt nur drei Schemata in einer festen Zuordnung (`PILOT`), erzeugt nur Markdown und hat weder Varianten noch Erklaerungen noch Links. Es bricht ab, wenn `sc.group` eines Schemas nicht in `REGION_DIR` steht.
- `src/34-regions.js` setzt `SCHEMES[id].group` fuer alle IDs in `REGIONS` beim Laden. IDs, die spaeter per `REGIONS.find(...).ids.push(...)` angehaengt werden (Dateien nach 34), bekommen die Region dadurch nicht; ohne eigenes `group` bleibt es leer (gesehen bei ota und otm).
- Codesuche in `src/` ohne Treffer: Khinalug, Kaitag (Issues #125 und #126 tragen den Meilenstein 1.8.8). Armi-Zahlzeichen wurde nicht gesucht.
- Nicht gelesen: `engine.js`, `docs/help/en/` (nur Ordner), `sw.js`, `docker/`.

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
| H18 | Daten und Spalten (Muster Wolofal) | Zusaetzliche Spalten IPA und Hinweis; Pilot ist nur `wol`. Die Daten stehen je Schema in `docs/help/daten/<id>.json`. Die Datei hat einen Block `quellen` (Kurzname, Titel, URL) und je Eingabe `ipa` (Liste aus `wert` und `quelle`), `hinweis` (kurzer deutscher Text, optional), `status` und `datum`. IPA steht in eckigen Klammern wie in den Quellen. Weichen Quellen voneinander ab, stehen beide Werte mit hochgestellten Zahlen, die auf den Abschnitt "Quellen" am Seitenende verweisen. Bei `wol` sind das `a` ([a] Wikipedia Wolofal alphabet, [ɐ] Wikipedia Wolof language) und `f` ([ɸ] Wolofal alphabet, [f] Wolof language). Schemata ohne Datei behalten ihre zwei Spalten. Alle Werte der Datei sind zunaechst Entwurf | bestaetigt | 2026-12-05 |
| H19 | Layout und Theme | In der HTML-Seite wird die Tabelle zum Raster, das je nach Breite zwei bis drei Zeilen nebeneinander zeigt, zeilenweise geordnet. Die Markdown-Seite bleibt eine Tabelle. Das Theme in `help.css` besteht aus CSS-Variablen, hell und dunkel ueber `prefers-color-scheme`, ruhigen Grautoenen, gedaempftem Akzent und Zeilenstreifen; die Druckregeln bleiben. Es ist nicht an die Themefarben der App gekoppelt (2.3.0) | Annahme | 2026-12-05 |

Offen (aus hilfedateien.md): siehe `hilfeseite-fragen.md`.

## Hinweise

- Die Spalten und Breakpoints gelten für die HTML-Seite; die Markdown-Seite bleibt eine Tabelle (H19).
- H19: Raster abgelöst durch HP-L2. H18: abgelöst durch HS-W8. H7: erweitert durch HP-L3.
- Abgleich mit `docs/urs-allgemein/hilfe-und-schema.md` (Blob 2074b658ffc6ec9d6b82b1c048b8ed6bad708e98), 2026-12-24: HS-W8 löst ab (bestätigt, Nutzer): H1, H4 (teilweise: die Quelle ändert sich, die HTML-Ausgabe bleibt), H6 (teilweise: bei verschiedener Schrift volle Tabelle), H14, H15, H17, H18 sowie HE2, HE5, HE7 und HE9 (in HS-W8: Entscheidung 2, 5, 7 und 9 von `hilfeseiten.md`). H2: Das Format (statische HTML-Seite) bleibt; die Quelle ist nach HS-W2 die Zeichenliste samt Abschnitt "Hinweise" statt der Markdown-Datei. H11 (zehn Pilotschriften): in HS-W8 nicht genannt.
- H11: abgelöst durch HP-P1.
- HP-L3, Teil Darstellung: durch HP-L9 endgültig.
- H6: durch HS-W10 abgelöst (jede Variante hat die volle Tabelle; Nutzer, 2026-12-28).

## Offene Punkte

- Weitere Fragen: siehe `hilfeseite-fragen.md`.
