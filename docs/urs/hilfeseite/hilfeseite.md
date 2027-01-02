# Hilfeseite einer Schrift

Stand: 2027-01-02. Status: je Eintrag. Bezug: Issues #136 und #235; Bereinigung: #1095. Es gilt die Projektanweisung. Kennungen: `docs/urs-allgemein/README.md`.

## Ist-Stand

Maßgeblich für Quelle, Erzeugung und Übergang sind
`docs/urs-allgemein/hilfe-und-schema.md` und die dortigen Einzelstatus.
Diese Datei ergänzt die Anforderungen an Aufbau, Darstellung und Ablage
der Hilfeseiten.

Der bisherige Generator `tools/build-help.js` und der URS-Generator
`tools/hilfe-erzeugen.js` sind getrennte Erzeugungswege. Die Beschreibung
eines Bestandsformats ist keine Freigabe, daraus Anforderungen für die
URS abzuleiten.

Die nachfolgenden Anforderungen belegen weder eine vollständige
Umsetzung noch einen erfolgreichen Test- oder Buildlauf.

Offene Abgrenzungen und Prüfvorbehalte stehen in `hilfeseite-fragen.md`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| HP-L1 | Wo steht die Zeichentabelle? | In Spalte 3 rechts neben dem Text, als eigene Spalte mit eigenem Scroll. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L2 | Gilt das Raster aus H19? | Nein. Die Zeichentabelle bleibt eine normale Tabelle. H19 ist dadurch abgelöst. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L3 | Seitenaufbau? | H7 gilt und wird um den Schnellstart erweitert. Für den Entfall des Abschnitts Darstellung gilt HP-L9. | bestätigt (Nutzer, Option B für den Schnellstart, Option A für Darstellung) | 2026-12-24 |
| HP-L4 | Woher kommt der Schnellstart? | Aus dem URS-Abschnitt "Beispiele" (HS-W14), die ersten drei Zeilen der Beispieltabelle. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L5 | Welche Spalten hat die Eingabetabelle? | Eingabe, Zeichen, IPA, Beispiel, aus der Zeichenliste (ZL-Z10). Je Variante eine Überschrift (HS-W10). Steht in der Spalte Regel ein Regeltyp, zeigt die Spalte Eingabe den Wortlaut der Spalte Regel (HS-W5 (5)). | bestätigt (Nutzer, Option A); Ergänzung Eingabezelle bei Regeltyp: Entwurf (Nutzer, Option A, 2026-12-24) | 2026-12-24 |
| HP-L6 | Breakpoints und Spalten? | Ab 1000 px drei Spalten: Spalte 1 Inhaltsverzeichnis (mitlaufend) und Kopfdaten (Region, Schreibrichtung, Variantenübersicht, Status); Spalte 2 Schnellstart, Erklärung, Hinweise, Links (H8); Spalte 3 Eingabetabelle. Von 700 bis 1000 px zwei Spalten: links Inhaltsverzeichnis, Kopfdaten und Text, rechts die Eingabetabelle. Unter 700 px eine Spalte, Inhaltsverzeichnis einklappbar oben; Reihenfolge: Kopfdaten, Schnellstart, Eingabetabelle, Erklärung, Hinweise, Links. | bestätigt (Nutzer, Option B, Option A, 2026-12-24); unter 700 px: bestätigt (Nutzer, Option A, 2026-12-24) | 2026-12-24 |
| HP-L7 | Quellen der Hilfeseite? | HS-W2 wird um den Abschnitt "Beispiele" (HS-W14) als Quelle des Schnellstarts erweitert. Die Änderung steht in `docs/urs-allgemein/hilfe-und-schema.md` (HS-W2). | bestätigt (Nutzer, 2026-12-24) | 2026-12-24 |
| HP-L8 | Kopf über allen Spalten? | Schriftname, Sprache, Link "Zurück zum Typer", Schrift-Auswahl. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L9 | Bekommt die Hilfeseite einen Abschnitt Darstellung? | Nein. Der Abschnitt entfällt dauerhaft; Schriftart und Browsertest bleiben Einträge der Themendatei. Die URS kennt dafür keine Quelle (HS-W14 nennt nur Kopf, Hinweise, Regeln, Beispiele). | bestätigt (Nutzer, Option A) | 2026-12-24 |
| HP-L10 | Wie zeigt die Hilfeseite Akzentformen? | Die Eingabetabelle führt Akzentformen nicht einzeln, weder vorkomponierte Zeichen (zum Beispiel `á`) noch jotierte Formen (zum Beispiel `já`). Für jede Schrift mit Akzentregel steht genau eine Zeile mit Platzhalter: Eingabe `V` + `´` (U+00B4), Ergebnis `V` + U+0301. `V` steht für einen Vokal der Schrift. Bei Schriften mit Gravis (`bg`, `mk`) steht U+0300, dazu gilt der Backtick. Die Einzelfälle gelten weiter; sie stehen in der Themendatei unter Regeln und in den Beispielen, nicht in der Tabelle. | Entwurf (Nutzer, Option A, 2026-12-26) | 2026-12-26 |
| HP-P1 | Welche Umstellungsregel gilt für Bestandsschriften? | Die Hilfeseiten der Bestandsschriften werden in 2.5.0 aus der URS umgestellt (HS-W9 (3)); für `armi` gilt HS-W9 (4). | bestätigt (Nutzer, Option A) | 2026-12-24 |

## Gestaltung der HTML-Seite

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| HP-G1 | Theme? | CSS-Variablen, hell und dunkel über `prefers-color-scheme`, ruhige Grautöne, gedämpfter Akzent, Zeilenstreifen. Nicht an die Themefarben der App gekoppelt (2.3.0). Quelle: H19 ohne Raster. | Annahme | 2026-12-24 |
| HP-G2 | PDF und Druck? | Über den Browser-Druck mit Print-CSS; kein PDF-Bestand im Repository. | bestätigt (Nutzer, 2026-12-05) | 2026-12-24 |
| HP-G3 | Dateien und Größe? | Ein gemeinsames Stylesheet `help/help.css` (nur ASCII), keine Bilder, kein JavaScript, Systemschriften; Ziel unter 20 KB je Seite (nicht gemessen). | Annahme | 2026-12-24 |

## Erzeugung und Ablage

#### HE1. Ablageort

- Status: bestätigt
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Die Hilfeseiten liegen unter `docs/help/`.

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
- Entscheidung: Für den Hintergrund stehen Wikipedia und Omniglot nebeneinander, bei Abweichungen mit Hinweis auf der Seite. Für Zeichenzuordnung, IPA und Hinweise gelten HS-W1 und HS-W4.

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

#### HE8. Hinweise nur in einer Sprache

- Status: bestätigt (Variante A)
- Datum: 2026-12-02 (Abschnittsdatum; je Eintrag nicht belegt)
- Entscheidung: Die Hinweise der App liegen nur auf Deutsch vor. Die englische Seite übernimmt den deutschen Hinweistext unverändert und trägt oben den Vermerk "Notes available in German only".

### Ausgabe und Regelverweise

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| H2 | Ausgabeformat | Statische HTML-Seite pro Schrift, aus der Markdown-Datei erzeugt. Kein LaTeX | bestaetigt | 2026-12-05 |
| H4 | Erzeugung | Quelle und Erzeugung richten sich nach HS-W1 bis HS-W3; den Übergang regelt HS-W9. Die statische HTML-Ausgabe bleibt nach H2 erhalten. | bestaetigt | 2026-12-05 |
| H5 | Zeichenregel | Liegt die HTML-Ausgabe ausserhalb der vom ASCII-Test ausgenommenen Ordner, schreibt der Generator Nicht-ASCII-Zeichen als `&#xXXXX;`, im CSS als `\XXXX` | bestaetigt | 2026-12-05 |
| H6 | Varianten | Für Varianten gelten HS-W10 und ZL-B9 mit ihrem jeweiligen Einzelstatus. | bestaetigt (Fassung vom 2026-12-05); Verfeinerung "nur abweichende Zeilen" Annahme | 2026-12-05 |
| H7 | Aufbau einer Seite | Kopf (Name, Region, Schreibrichtung, Varianten, Status), Eingabetabelle, Erklaerung, Hinweise, Links | bestaetigt | 2026-12-05 |
| H8 | Quellen und Links | Wikipedia und Omniglot; dazu Links zu languages.fandom.com und eurphon.info, wenn vorhanden; IPA, falls verfuegbar | bestaetigt | 2026-12-05 |
| H10 | Bereitstellung auf dem Server | Der Build schreibt die HTML-Seiten nach `help/<sprache>/<region>/<schrift>.html` im Wurzelverzeichnis. Für die Zeichenregel gilt H5. Die Einschränkung der App-Verlinkung im bisherigen Pilot nach HE4 bleibt unberührt. Die Auslieferung auf dem Server ist nicht belegt; Prüfvorbehalt siehe F2 in `hilfeseite-fragen.md`. | Annahme | 2026-12-05 |
| H14 | Varianten erkennen | Die Erkennung der Varianten aus den Zeichenlistenabschnitten regelt HS-W10; Schemafelder sind dafür nicht die Quelle. | Annahme | 2026-12-05 |
| H15 | Region fuer den Ordner | Die Region für den URS-basierten Erzeugungsweg stammt aus dem Kopf der Themendatei nach HS-W14. Für den bisherigen Erzeugungsweg gilt die Übergangsabgrenzung nach HS-W9. | Annahme | 2026-12-05 |
| H16 | Ausgabe-Pfade und Stylesheet | HTML-Seiten unter `help/<sprache>/<region>/<schrift>.html`, gemeinsames Stylesheet `help/help.css` (nur ASCII, eingebunden als `../../help.css`). Die HTML-Seite entsteht aus der Markdown-Seite durch einen kleinen eigenen Umwandler im Generator (Überschriften, Listen, Tabellen, Zitat, Absätze, `code`, Links, Kommentar), ohne Abhängigkeit. Schriftarten für die Zeichen sind nicht eingebunden, es gelten die Systemschriften. | Annahme | 2026-12-05 |
| H19 | Layout und Theme | Die Zeichentabelle bleibt nach HP-L2 eine normale Tabelle. Theme und Druck richten sich nach HP-G1 und HP-G2 mit ihrem jeweiligen Einzelstatus. | Annahme | 2026-12-05 |

### Bestandsdaten bis zur Umstellung

H18 beschreibt ausschließlich das Datenformat des bisherigen
Erzeugungswegs, solange dieser nach HS-W9 bestehen bleibt.
Für den URS-basierten Erzeugungsweg gelten HS-W1 bis HS-W5.
Die Quellenbeispiele in H18 werden weiterhin von E3 in
`docs/urs/ipa-wolofal/ipa-wolofal.md` verwendet.

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| H18 | Daten und Spalten (Muster Wolofal) | Zusaetzliche Spalten IPA und Hinweis; Pilot ist nur `wol`. Die Daten stehen je Schema in `docs/help/daten/<id>.json`. Die Datei hat einen Block `quellen` (Kurzname, Titel, URL) und je Eingabe `ipa` (Liste aus `wert` und `quelle`), `hinweis` (kurzer deutscher Text, optional), `status` und `datum`. IPA steht in eckigen Klammern wie in den Quellen. Weichen Quellen voneinander ab, stehen beide Werte mit hochgestellten Zahlen, die auf den Abschnitt "Quellen" am Seitenende verweisen. Bei `wol` sind das `a` ([a] Wikipedia Wolofal alphabet, [ɐ] Wikipedia Wolof language) und `f` ([ɸ] Wolofal alphabet, [f] Wolof language). Schemata ohne Datei behalten ihre zwei Spalten. Alle Werte der Datei sind zunaechst Entwurf | bestaetigt | 2026-12-05 |

## Offene Punkte

- Weitere Fragen: siehe `hilfeseite-fragen.md`.
