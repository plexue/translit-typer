# Moldauisch (Kyrillisch), Entscheidungen

Stand: 2026-12-11. Status: Entwurf. Issue: #457 (Teil von #386). Branch: `docs-urs-gruppe-14`.
Alle Einträge sind Entwurf oder Annahme, nichts ist ausdrücklich bestätigt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `mol` (Typ `moldova`, rumänische Eingabe) und Funktion `convertMoldovan` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`).
- Die Umwandlung geschieht wortweise mit Regeln nach Buchstabenfolge; die Tabelle `MOL_MAP` ordnet Einzelbuchstaben zu.
- Regeln laut Funktion: `ch`/`gh` vor `e`/`i` → к/г; `c`/`g` vor `e`/`i` → ч/ӂ; `ea` (nicht nach Vokal) → я; `iu` am Wortanfang → ю; `ia` → я (am Wortende ия); `ie` → е oder ье; `ii` am Wortende → ий; `i` zwischen Vokalen und nach Vokal am Wortende → й; `i` am Wortende nach Konsonant → ь (mehr als ein Vokal) oder и.
- Einzelzuordnung: `ă` → э, `â`/`î` → ы, `ș` → ш, `ț` → ц, `x` → кс, `j` → ж, `y` → и, `q`/`k`/`c` → к, `w` → в, `h` → х.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 31 Buchstaben der Tabelle in Wikipedia (en), Moldovan Cyrillic alphabet (von Hand gezählt). Zeichenliste siehe `moldauisch-kyrillisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `moldauisch-kyrillisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Rumänische Lateinschrift, Regeln wie im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Moldovan Cyrillic alphabet (Abschnitt Description) | Ausschnitt |
| Wikipedia (de) | nicht gelesen |
| Omniglot | nicht gelesen |
| Fandom (languages.fandom.com) | nicht gelesen |
| Eurphon (eurphon.info) | nicht gelesen |
| `src/32-cyrillic-kartvelian.js` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Quelle nennt die Verwendung 1924 bis 1932 und 1938 bis 1989; die Infobox nennt 1938 bis heute. Beides steht so in der Quelle.
- Die IPA-Werte gelten laut Quelle für den Standard nach 1957.
- Die Spalte Latein ist die rumänische Entsprechung der Quelle; Eingabe und Latein stimmen daher überwiegend überein.

## Offene Punkte

Siehe `moldauisch-kyrillisch-fragen.md`.
