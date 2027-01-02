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
| AE6 | Eingabesystem für Amharisch und Tigrinya? | Die bisherige `gez`-Eingabe bleibt Standard. SERA (System for Ethiopic Representation in ASCII, Yacob und Firdyiwek, Fassung 1997) wird für `amh` und für `tir` je eine Variante. Umsetzung als Variantenschalter nach `docs/urs/varianten/varianten.md` (Muster `xej`). Die mnemonische GFF-Tastaturbelegung (Spezifikation, Anhänge B, J, K; Keyman-Tastatur "GFF Amharic") ist nur Vergleichsquelle und keine Variante. | bestätigt (Nutzer, Option A) | 2026-12-31 |
| AE7 | Umfang der SERA-Variante? | Buchstaben, Satzzeichen und äthiopische Zahlen (Ziffern mit vorangestelltem `` ` ``). Die Zonen- und Sprach-Escapes (`\` und `\~`) gehören nicht dazu. Grundlage: SERA-FAQ, Abschnitte 2 bis 4. | bestätigt (Nutzer, Option A) | 2026-12-31 |
| AE8 | Großbuchstaben B, F, J, L, M, O, R, U, V und Y in der SERA-Variante? | Sie gelten wie ihre Kleinbuchstaben (SERA-FAQ, Abschnitt 2.8). Alle anderen Großbuchstaben behalten ihre eigene Bedeutung. | bestätigt (Nutzer, Option A) | 2026-12-31 |
| AE9 | Tigrinya mit SERA: eine oder zwei Varianten? | Eine SERA-Variante für `tir`. Sie enthält ሠ, ኀ und ፀ wie die Variante für `amh`; die Orthographie in Eritrea nutzt diese Reihen nicht, sie bleiben tippbar. `a` ergibt ኣ (SERA 1997). | bestätigt (Nutzer, Option A) | 2026-12-31 |
| AE10 | Alleinstehende Vokale `a` und `A` in der SERA-Variante? | Bei `amh` ist `a` gleich አ und `A` gleich ኣ. Bei `tir` ist `a` gleich ኣ; `A` hat dort keine zusätzliche Bedeutung. Bei beiden Sprachen bleibt `e` gleich አ. Grundlage: SERA-FAQ, Abschnitt 2.3, und SERA 1997. | bestätigt (Nutzer, Option A) | 2026-12-31 |
| AE11 | Umfang der Tabelle von `gez`? | `gez` enthält nur das klassische Ge'ez: die 26 Grundreihen, die vier Labiovelar-Reihen (qw, kw, gw, xw) und die alleinstehenden Vokale. Es entfallen ሸ ቸ ኘ ዠ ጀ ጨ ቨ (sh, ch, ny, zh, j, ch', v), ኸ (kx), ቐ (qh) und die labialisierten a-Formen (lw, mw, rw, sw, shw, bw, tw, chw, nw, nyw, zw, zhw, dw, jw, fw, pw). Sie stehen künftig nur bei `amh` und `tir`. Grundlage: Wikipedia (en), Geʽez script; Unicode. | bestätigt (Nutzer, Option A) | 2026-12-31 |
| AE12 | Satzzeichen von `gez`? | `gez` behält die vier bisherigen Umsetzungen unverändert: `.`, `,`, `;` und `?` ergeben vor Leerraum oder am Textende ። ፣ ፤ ፧. Weitere Satzzeichen (፡ ፥ ፦ ፨) nimmt `gez` nicht auf; sie werden zusammen mit der Eingabe für `amh` und `tir` entschieden. Grundlage: W3C, Ethiopic Layout Requirements. | bestätigt (Nutzer, Option A) | 2026-12-31 |

## Hinweise

- Unicode-Blöcke: Ethiopic U+1200-U+137F, Ethiopic Supplement U+1380-U+139F, Ethiopic Extended U+2D80-U+2DDF, Ethiopic Extended-A U+AB00-U+AB2F, Ethiopic Extended-B U+1E7E0-U+1E7FF.
- Quellen: Unicode, Kapitel 19.1; Wikipedia (de), Äthiopische Schrift; Yacob und Firdyiwek, The System for Ethiopic Representation in ASCII (ethiopians.com/yitna.html, Tabelle vollständig gelesen); Yacob, The SERA 1997 Standard (academia.edu, Änderungen gegenüber der Erstfassung); SERA-FAQ (abyssiniagateway.net/fidel/sera-faq_2.html bis sera-faq_4.html, Buchstaben, Satzzeichen, Zahlen); GFF-Spezifikation für mnemonische Ethiopic-Keyboards (keyboards.ethiopic.org/specification) und Keyman-Dokumentation "GFF Amharic", nur Vergleich.

## Offene Punkte

- Harari, Argobba, Gurage-Sprachen (Inor, Mesqan, Sebatbeit, Soddo) und Me'en: Aufnahme offen.
- Umfang der Tabelle von `gez`: Zeichen (AE11) und Satzzeichen (AE12) entschieden. Satzzeichen von `amh` und `tir` bei der bisherigen Eingabe (zum Beispiel ob `?` ፧ ergeben soll): nicht entschieden.
- Folgen des Umbaus von `gez` (Bezeichnung in der Schemaliste Nr. 189, Beispiele, Hinweise, `tests/golden.json`, gespeicherte Auswahl `translit.lang`): nicht geprüft.
- Abweichungen der bisherigen Eingabe je Sprache (zum Beispiel für ሐ und ዐ, die das Tigrinya anders ausspricht als das Amharische): nicht entschieden.
- SERA, Satzzeichen: Die FAQ-Seite (Abschnitt 3) zeigt die äthiopischen Zeichen nicht; die Zuordnung ist aus der Reihenfolge abgeleitet (Wortzwischenraum `:`, Punkt `::`, Absatz `:|:`, Anführungen `<<` und `>>`). Prüfung gegen die Zeichentabelle und die FAQ ab Abschnitt 5: nicht gelesen.
- SERA, Tabelle: ሐ ist `H` (SERA-FAQ, Abschnitt 2). Die CLDR-Regel zur Gegenprüfung ist nicht gelesen.
- `convertSyllabic` kennt keine Varianten und wandelt Großbuchstaben in Kleinbuchstaben um; SERA unterscheidet Groß- und Kleinschreibung und nutzt `` ` `` und `'` als Zeichen mit Regelwirkung. Ein Umbau wäre nötig (Code, Einzelbestätigung): nicht geplant.
- Tigre und Bilen: Bilen braucht Zeichen aus den Unicode-Erweiterungsblöcken, die `gez` nicht enthält; Zeichenumfang nicht erhoben.
- Ein blankes `a` ergibt አ (wie `ä`), die Reihe `'` + `a` ergibt ኣ; ob das gewollt ist, ist nicht belegt.
- Fehlende Zeichen (siehe Ist-Stand): Aufnahme nicht entschieden.
- Zeichenliste: Entwurf angelegt (`aethiopisch-zeichenliste.md`, Commit 1c912978ba83d64d1920478ac29c709d514066f3). Sprachzuordnung je Zeichen (welche Zeichen Amharisch und Tigrinya führen) nicht belegt; Eingabekonventionen je Sprache für die bisherige Eingabe nicht entschieden; Stufe 2 (Tigre, Bilen) nicht erhoben.
