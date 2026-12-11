# Trenner `+` und Backslash bei Kollisionen

Datum: 2026-12-04. Status: Entwurf. Auftrag des Nutzers (2026-12-04) im Gespraech zur Fula-Zeichenliste (docs/urs-1.8.6/fula-zeichenliste.md, Issue #210): "kollisionen koennen mit Trennzeichen + oder Backslash vermieden werden" und "+ soll global dieselbe Rolle wie Backslash als Trenner".

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| T1 | Wie werden Kollisionen bei Digraphen aufgeloest? | Ein Trenner zwischen den Tasten verhindert die Digraph-Bildung. Beispiel: `b+h` oder `b\h` ergibt b und h einzeln, nicht das Zeichen fuer `bh`. | bestaetigt (Auftrag) | 2026-12-04 |
| T2 | Welche Zeichen sind Trenner? | `+` und der Backslash, beide mit derselben Rolle. Die Regel gilt global, nicht nur fuer Fula. | bestaetigt (Auftrag) | 2026-12-04 |
| T3 | Wie vertraegt sich der Trenner `+` mit dem Praefix `+` der N'Ko-Kuerzel (`+dg`, `+nw`, `+h`, `+l` und weitere)? | Offen. Siehe Issue #212 (Meilenstein 1.8.7). | offen | 2026-12-04 |
| T4 | Ausnahmen von T2 | X-SAMPA (`xs`): `+` und `\` sind dort eigene Zeichen (`_+`, `h\`). Hangul und Kana sind nicht Teil der Pruefung. | bestaetigt (X-SAMPA, Nutzer 2026-12-03), Hangul und Kana Annahme | 2026-12-04 |
| T5 | Echtes Plus | `\+` oder `++` ergibt ein Pluszeichen. | Annahme (Nutzer nannte beides als moeglich) | 2026-12-04 |
| T6 | Schemata, in denen `+` schon eine Aufgabe hat | Siehe Abschnitt "Belegung von +". Dort gilt `+` nicht als Trenner, bis eine Loesung entschieden ist; `\` bleibt Trenner. | Entwurf | 2026-12-04 |
| T7 | Arabisch (Chat-Alphabet), Persisch mit Vokalen und Meetei Mayek | Entschieden in T8 und T9, siehe Issue #216. | bestaetigt (Nutzer) | 2026-12-04 |
| T8 | Meetei Mayek (`mni`, 35h-meetei-mayek.js) | `+` bleibt Praefix (`+ii`, `+e` und weitere). Dort trennt nur `\`. | bestaetigt (Nutzer) | 2026-12-04 |
| T9 | Arabisch (`arn`, 29e-arabic-b.js) und Persisch, Urdu, Paschto, Sorani (`fa`, `ur`, `ps`, `ckb`, 29d-perso-vowels.js) | Das Tanwin-Suffix `+an`, `+in`, `+un` am Wortende hat Vorrang. An jeder anderen Stelle trennt `+`. | bestaetigt (Nutzer) | 2026-12-04 |
| T10 | Uebrige Schemata mit eigener Belegung von `+` | `nko`, `my`, `si`, `bo`, `mnt`, `mnc`, `sib`, `tod` und `xs` behalten ihre Rolle von `+`; dort trennt nur `\`. Khmer (`km`) ist keine Ausnahme, `+` ist dort frei (23-myanmar-khmer.js gelesen). | bestaetigt (Nutzer) fuer die Ausnahmen; Khmer Befund | 2026-12-04 |
| T11 | Alleinstehendes `+` | `+` trennt nur, wenn davor und danach ein Zeichen ohne Leerraum steht. Sonst bleibt es ein Pluszeichen (zum Beispiel "1 + 2", am Zeilenanfang oder am Zeilenende). | bestaetigt (Nutzer) | 2026-12-04 |
| T12 | Trenner bei Abugida-Schemata | `+` wirkt wie `\`: Es unterbricht auch die Verbindung von Konsonant und Vokal (`k+a` ergibt Konsonant und selbstaendigen Vokal). | bestaetigt (Nutzer) | 2026-12-04 |
| T13 | Hangul und Kana | Sie werden in die Regel und in die Tests einbezogen. Das ersetzt die Annahme in T4. | bestaetigt (Nutzer) | 2026-12-04 |
| T14 | Woertliches Pluszeichen | `\+` ergibt in allen Schemata ausser `xs` ein sichtbares `+`. Das gilt auch in den Schemata mit eigener Belegung von `+` (`ko`, `my`, `bo`, `mnt`, `mnc`, `sib`, `tod`). `++` ist nur dort zugesichert, wo `+` Trenner ist; in `bo` ergibt `ka++ma` einen Stapel ohne Plus. Das ergaenzt T5. In `xs` bleibt der Backslash Teil der X-SAMPA-Notation (`h\`), dort gibt es kein `\+`. | Browsertest bestaetigt (my, bo, Mongolisch, ko; Nutzer 2026-12-04); xs-Ausnahme Annahme | 2026-12-04 |
| T16 | Trennt der Apostroph `'` in `ugar`, `shi` und `kkar`? | Nein. In `ugar` (Uigurisch, arabisch), `shi` (Berber, Tashelhit, arabisch) und `kkar` (Kasachisch China, arabisch) trennen nur `+` und der Backslash (T2). Der Apostroph ist dort kein Trenner mehr. Er wird wie ein Satzzeichen behandelt, also unveraendert ausgegeben. Code und Tests folgen in einem eigenen Issue. Siehe Issue #330. | bestaetigt (Nutzer: "Als Trenner sollen nur \ und + agieren, wie ueberall"; alle drei Schemata; "wie Satzzeichen") | 2026-12-08 |

## Belegung von `+` im Code

Stand 2026-12-04, aus plus-treffer.txt und plus-treffer-2.txt des Nutzers. Gelesen sind nur 26-tibetan.js, 28-mongolian-yi.js und 35a-xsampa.js.

| Datei | Rolle von `+` |
|-------|---------------|
| 09-nko.js | Praefix der Kuerzel (#212) |
| 23-myanmar-khmer.js | Stapelzeichen U+1039 |
| 26-tibetan.js | Stapel-Operator |
| 27-sinhala.js | ZWJ U+200D |
| 28-mongolian-yi.js | Steuerzeichen U+202F |
| 29d-perso-vowels.js | Suffix `+an`, `+in`, `+un` |
| 29e-arabic-b.js | Suffix `+an`, `+in`, `+un` und Praefix-Schluessel |
| 35h-meetei-mayek.js | Praefix `+ii`, `+e` und weitere |
| 35a-xsampa.js | `_+` Diakritikum |

Dazu `cu` (Akzent-Praefix, docs/urs/altkirchenslawisch/altkirchenslawisch-e11-e32.md, E11).

## Offene Punkte

- T3: Zusammenspiel mit der N'Ko-Eingabe; Kollisionen mit der bestehenden Eingabe sind nicht geprueft (#212).
- Ob der Trenner selbst als Zeichen eingegeben werden kann (zum Beispiel `++`) ist nicht entschieden.
- Ob die Regel in allen bestehenden Schriftsystemen gilt, ist nicht geprueft.
- Nicht gelesen: convertPerso (`sd`, `pnb`, `bsar`) und alle Konverter-Typen ausser Generic, Abugida, Syllabic, Myanmar, Khmer, Mongolisch, Tibetisch, Meetei, Arabisch B und Persisch mit Vokalen.
