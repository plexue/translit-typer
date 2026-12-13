# Tsesisch (Dido), Entscheidungen

Stand: 2026-12-13. Status: Entwurf. Issue: #465 (Teil von #386). Branch: `docs-urs-tsesisch-zeichenliste`.
Der Status steht je Eintrag in der Tabelle.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `ddo` (Label "Tsesisch (Dido)") in `src/33a-cyrillic-v65.js` (Blob `63ee41d`), eigene vollständige Tabelle (keine Basisfunktion).
- Tasten für die russischen Buchstaben wie bei `cyr`, aber `h` → гь, `jo` → йо, `ju` → йу, `ja` → йа, `je` → йе, `ye` → е, `yo` → ё, `ya` → я, `yu` → ю, `x` → х, `kh` → х, `c` → ц, `ts` → ц, `'` → ' (ASCII-Apostroph), `"` → ъ.
- Besondere Tasten: `|` → ӏ (Palochka, U+04CF), `gh` → гъ, `q` → къ, `kj` → кь, `xq` → хъ, `xj` → хь, `lq` → лъ, `ā` → а + U+0304.
- Für Лӏ, Кӏ, Пӏ, Тӏ, Хӏ, Цӏ, Чӏ, Гӏ gibt es keine eigenen Tasten; sie entstehen als Folge aus Buchstabe und `|`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 45 Zellen laut Wikipedia (en, ru), Tsez language (Orthographie von Alekseev 1993: 43 Buchstaben und Apostroph in der Tabelle, dazu ГӀ laut Text seit 2023; gezählt an der ru-Tabelle: 4 Zeilen zu 11 Zellen). Zeichenliste siehe `tsesisch-zeichenliste.md` (Nr. 46 bis 49 sind Lehnwort-Zeichen außerhalb der Tabelle, E13) | Bestätigt | 2026-12-13 |
| E2 | Ordnername | `tsesisch` (passt zu `awarisch`, `tschetschenisch`, `tsachurisch`; die deutsche ISO-Liste nennt ddo "Tsesisch"; Hilfeseite nicht gelesen) | Bestätigt | 2026-12-13 |
| E3 | Latein | Spalte Latein = Latein-Spalte der Phonemtabelle der Quelle (Wikipedia en, am 2026-12-13 gegengelesen) | Bestätigt | 2026-12-13 |
| E4 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen. Ersetzt durch E6 und F1 bis F8 | Überholt (E6) | 2026-12-13 |
| E5 | Kürzel | `ddd` → `ddo` (ISO 639-3 für Tsesisch/Dido laut SIL Global, deutscher ISO-Liste und Glottolog `dido1241`; `ddd` ist Dongotono). In `docs/urs-1.8.8/palochka.md` steht noch `ddd`, unverändert | Bestätigt | 2026-12-13 |
| E6 | Eingabe nach Awarisch | Awarisch ist Vorbild für die Eingabe (Nutzer): `'` ergibt ӏ, ejektive und pharyngale Digraphe wie bei Awarisch, ъ auf zwei Backticks. Die Tasten stehen in `tsesisch-zeichenliste.md`; `kh` und `ts` bleiben (E11). Gilt, soweit abweichend, statt E4. F1 bestätigt (Nutzer 2026-12-13) für die Ejektive und Palochka-Tasten. Abweichungen von Awarisch: Nr. 44 mit `''`, `ts'` und `kh`/`ts` als Zusatz, keine Doppelbuchstaben, kein `x'` (kein Хь im Alphabet) | Bestätigt | 2026-12-13 |
| E7 | Zeichen ' (U+0027) | Nr. 44 bleibt in der Liste: Der Apostroph markiert die Pharyngalisierung am Silbenende (Cʼ). Eingabe `''` (E12); Ausgabezeichen U+0027 | Bestätigt | 2026-12-13 |
| E8 | Beispiele | Wörter aus dem Tsez Annotated Corpus Project, Wikipedia, Omniglot (Beispieltext und Zahlwörter), Chalilovs Wörterbuch und LangMap, alle nur als Ausschnitt gelesen; Nr. 6, 8, 11 und 12 sind kyrillisch belegt (Nutzer 2026-12-13); zwölf abgeleitete Beispiele (Nr. 4, 16, 19, 22, 23, 24, 27, 31, 34, 36, 39, 45) sind durch kyrillisch belegte Omniglot-Wörter ersetzt (Nutzer 2026-12-13); Nr. 20, 21, 28, 37 und 40 sind ebenfalls an der Omniglot-Zahlenliste belegt (am 2026-12-13 gelesen) und so geführt; Nr. 15 und 17 sind durch Wörter aus Chalilovs Wörterbuch ersetzt (Scribd-Ausschnitt, am 2026-12-13 gelesen; Nutzer 2026-12-13); die übrigen kyrillischen Formen meist nach dem Schema abgeleitet und so gekennzeichnet (Nr. 25, 29, 33, 35, 38, 41); ohne Beispiel bleiben Nr. 10, 26, 32, 42, 43 und 44. Omniglot schreibt die Palochka als Ӏ, Chalilov als lateinisches I, die Beispiele zeigen ӏ nach B3. Bestätigt (Nutzer 2026-12-13) für den Stand der Beispiele, nicht für die abgeleiteten und fehlenden | Bestätigt | 2026-12-13 |
| E9 | Palochka | Tsesisch folgt B3 aus `docs/urs-1.8.8/palochka.md` unverändert (Standard "Groß- und Kleinschreibung", Dropdown wie bei allen Schriften); F2 Weg A | Bestätigt | 2026-12-13 |
| E10 | Tasten `xj` und `kj` | `xj` (хь) wird entfernt: Хь steht nicht im Alphabet und fehlt als Laut (F3). `kj` (кь) entfällt ebenfalls; кь steht auf `tl'` (Nr. 17). Das Schema ist noch nicht geändert | Bestätigt | 2026-12-13 |
| E11 | Zusatztasten `kh`, `ts` | `kh` → х und `ts` → ц bleiben als zusätzliche Eingaben neben `x` und `c`; ebenso `ts'` → цӏ neben `c'` (F8). Die Engine nimmt die längste passende Taste; die Folgen к+гь, т+с und ц+гь brauchen `\` (Engine gelesen, Tests nicht ausgeführt) | Bestätigt | 2026-12-13 |
| E12 | Eingabe und Ausgabe von Nr. 44 | `''` gibt den ASCII-Apostroph U+0027 aus (F6). `\'` wäre ungeeignet: Die Engine überspringt beim Backslash nur diesen selbst, `'` allein ergibt die Palochka. Nach Tasten wie `k'` steht ein Trenner, z. B. `k\''`. In den gelesenen Quellen ist kein kyrillisches Beispiel belegt | Bestätigt | 2026-12-13 |
| E13 | Tasten für ь, ъ, щ und ы | ь liegt auf einem Backtick, ъ auf zwei Backticks; щ (`shch`, `sch`) und ы (`y`) bleiben; alle vier stehen nicht im Alphabet der Quelle und sind nur für Lehnwörter (F5, Zeichenliste Nr. 46 bis 49) | Bestätigt | 2026-12-13 |
| E14 | Langes ā | Das lange ā (Nr. 2) ist kyrillisches а plus U+0304, wie im Schema (Nutzer 2026-12-13). Omniglot schreibt das ā in kyrillischen Wörtern vermutlich als lateinisches ā (Codepoint nicht an der Rohdatei geprüft) | Bestätigt | 2026-12-13 |
| E15 | IPA | Spalte IPA = IPA-Spalte der Phonemtabelle der Quelle (Wikipedia en, am 2026-12-13 gegengelesen): 40 Zeilen stimmen mit IPA und Latein überein; Nr. 10, 32, 42, 43, 44 und 46 bis 49 haben "-", weil die Tabelle dort kein Phonem nennt. Nur eine Quelle; die Kombinationszeichen (U+031E, U+0361) sind nicht an der Rohdatei geprüft; pharyngalisierte und labialisierte Varianten sind nicht übernommen (Nutzer 2026-12-13) | Bestätigt | 2026-12-13 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Tsez language (Abschnitte Phonology, Orthography) | Ausschnitt |
| Wikipedia (ru), Цезский язык | Abschnitte Письменность und Фонетика gelesen, sonst Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| ISO-639-3-Liste (Wikipedia de), Glottolog | Ausschnitt |
| Omniglot (Beispieltext, Zahlwörter) | Ausschnitt; Zahlenliste (1 bis 100.000) am 2026-12-13 gelesen |
| Chalilov, Цезско-русский словарь (1999), Scribd | Ausschnitt (Bruchstücke, Spalten vermischt); Academia-Fassung nicht lesbar |
| Tsez Annotated Corpus Project (tsezacp.clld.org) | Titelliste und Text 22 gelesen, sonst Ausschnitt |
| Wiktionary (en) | Ausschnitt |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| SIL Global, ISO 639-3 (ddo) | Ausschnitt |
| `docs/urs/awarisch/awarisch-zeichenliste.md` | vollständig |
| `docs/urs-1.8.8/palochka.md` | vollständig |
| `src/33a-cyrillic-v65.js`, `src/42d-awarisch.js`, `src/49-generic.js`, `src/43-keysof.js` | vollständig |
| `src/41-context.js`, `src/00-cyrillic-basis.js` | nicht gelesen |
| `docs/urs-allgemein/urs-beispiele.md` | nicht gelesen |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt für Konsonanten zusätzlich pharyngalisierte und labialisierte Formen (in Klammern); sie sind nicht übernommen.
- Die Quelle sagt, dass die Schrift auf der awarischen Kyrillisch aufbaut.
- Die Quelle nennt 33 Konsonanten und 6 Vokale; die Liste folgt der Buchstabentabelle.
- Die Quelle beschreibt den Glottalstopp als nicht phonemisch.
- Die Quelle kennt Pharyngalisierung: am Silbenende als Cʼ (Nr. 44), am Silbenanfang als Palochka nach dem Vokal.
- Beispiele stehen in der Zeichenliste; die kyrillischen Formen sind teils belegt, teils abgeleitet (E8).

## Offene Punkte

Siehe `tsesisch-fragen.md`.
