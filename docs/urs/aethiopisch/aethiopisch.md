# Äthiopische Schriften (Ge'ez-Schrift, Fidäl)

Region: Afrika
Schriftgruppe: Nordafrika und Äthiopien
Bezug: Issue #53, Meilenstein 1.9.8, Schemaliste Nr. 189 (`gez`)

## Ist-Stand

Datum: 2026-12-31. Status: Entwurf. Quelle: `src/05-syllabic.js` (Blob 7f8ddb6e), vollständig gelesen.
- Das Schema `gez` (Schemaliste Nr. 189, Bezeichnung "Ge'ez (Amharisch/Tigrinya)") liegt in `src/05-syllabic.js`, zusammen mit Cherokee, Cree, Ojibwe und Inuktitut. Eine Schemadatei `gez.json` in `src/schemes/` gibt es nicht.
- Aufbau: Eintrag in `SYL_DATA` mit den Tabellen `cons`, `finals`, `vowels`, `vcanon`; Bezeichnung und Sondertasten in `SYL_META`; Umsetzung durch die gemeinsame Funktion `convertSyllabic`.
- Es gibt eine einzige Tabelle für Amharisch und Tigrinya, ohne Varianten je Sprache.
- Sieben Vokalordnungen (ä, u, i, a, e, ə, o). Die labialisierten Reihen qw, kw, gw und xw haben fünf Ordnungen; lw, mw, rw, sw, shw, bw, tw, chw, nw, nyw, zw, zhw, dw, jw, fw und pw nur die a-Ordnung.
- Satzzeichen: Punkt, Komma, Semikolon und Fragezeichen werden nur vor Leerraum oder am Ende des Textes in ። ፣ ፤ ፧ umgesetzt.
- Nicht in der Tabelle: ኧ (U+12A7), ፘ ፙ ፚ, äthiopische Ziffern, Wortzwischenraum ፡. Weitere Lücken sind nicht geprüft.
- `src/05-syllabic.js` enthält die Zeichen direkt statt als Codepoints (Zeichenregel).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| AE1 | Welche Sprachen unterstützt der Editor außer Ge'ez? | Stufe 1: Amharisch und Tigrinya. Stufe 2: Tigre und Bilen (Blin). | bestätigt (Nutzer, Option B) | 2026-12-31 |
| AE2 | Oromo? | Nicht im Umfang. Oromo wird seit 1991 lateinisch geschrieben. | Annahme | 2026-12-31 |
| AE3 | Eigene Schemata oder Variantenschalter für Amharisch und Tigrinya? | Zwei eigene Schemata mit je eigener Eingabekonvention, Kennung, Sprach-Attribut und Hinweis. `gez` bleibt für Ge'ez. Die Zeichenliste ist gemeinsam (`aethiopisch-zeichenliste.md`, eine Spalte je Sprache). Tigre und Bilen kommen später ebenfalls als eigene Schemata. | bestätigt (Nutzer, Option A) | 2026-12-31 |
| AE4 | Kennungen der Schemata? | Dreistellige ISO-639-Kennungen: `amh` (Amharisch), `tir` (Tigrinya), später `tig` (Tigre) und `byn` (Bilen). `gez` bleibt für Ge'ez. | bestätigt (Nutzer, Option B) | 2026-12-31 |
| AE5 | Was geschieht mit `gez`? | `gez` wird gleichzeitig mit `amh` und `tir` umgebaut: Bezeichnung "Ge'ez", Tabelle auf das Altäthiopische beschränkt. | bestätigt (Nutzer, Option B) | 2026-12-31 |
| AE6 | Eingabesystem für Amharisch und Tigrinya? | Die bisherige `gez`-Eingabe bleibt Standard. SERA (System for Ethiopic Representation in ASCII) wird für `amh` und für `tir` je eine Variante. Umsetzung als Variantenschalter nach `docs/urs/varianten/varianten.md` (Muster `xej`). | bestätigt (Nutzer) | 2026-12-31 |

## Hinweise

- Unicode-Blöcke: Ethiopic U+1200-U+137F, Ethiopic Supplement U+1380-U+139F, Ethiopic Extended U+2D80-U+2DDF, Ethiopic Extended-A U+AB00-U+AB2F, Ethiopic Extended-B U+1E7E0-U+1E7FF.
- Quellen: Unicode, Kapitel 19.1; Wikipedia (de), Äthiopische Schrift.

## Offene Punkte

- Harari, Argobba, Gurage-Sprachen (Inor, Mesqan, Sebatbeit, Soddo) und Me'en: Aufnahme offen.
- Umfang der Tabelle von `gez` (Zeichen, die erst Amharisch oder Tigrinya hinzufügen, entfallen aus `gez`): nicht festgelegt.
- Folgen des Umbaus von `gez` (Bezeichnung in der Schemaliste Nr. 189, Beispiele, Hinweise, `tests/golden.json`, gespeicherte Auswahl `translit.lang`): nicht geprüft.
- Abweichungen der bisherigen Eingabe je Sprache (zum Beispiel für ሐ und ዐ, die das Tigrinya anders ausspricht als das Amharische): nicht entschieden.
- SERA-Variante: Welche Fassung (Erstfassung, 1995, 1997) oder welche Tastenbelegung (Spezifikation für mnemonische Ethiopic-Keyboards, Anhang B, J, K) gilt, ist nicht entschieden; die Quellen sind nur teilweise gelesen.
- Tigrinya: eine SERA-Variante oder zwei (Eritrea, Äthiopien): nicht entschieden.
- `convertSyllabic` kennt keine Varianten und wandelt Großbuchstaben in Kleinbuchstaben um; für SERA ist ein Umbau nötig (Code, Einzelbestätigung): nicht geplant.
- Tigre und Bilen: Bilen braucht Zeichen aus den Unicode-Erweiterungsblöcken, die `gez` nicht enthält; Zeichenumfang nicht erhoben.
- Ein blankes `a` ergibt አ (wie `ä`), die Reihe `'` + `a` ergibt ኣ; ob das gewollt ist, ist nicht belegt.
- Fehlende Zeichen (siehe Ist-Stand): Aufnahme nicht entschieden.
- Zeichenliste und Eingabekonventionen je Sprache: noch nicht erstellt.
