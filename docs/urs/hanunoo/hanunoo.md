# Hanunó'o, Entscheidungen

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.
Alle Einträge sind Entwurf, Annahme oder offen, außer E2, E3, E4, E6 und E7 (bestätigt).

## Kopf

- Schema-Id: `hnn`, Bezeichnung "Hanunó'o (Mangyan)", in `src/21-philippine.js` (Blob `b40f060e`). Ordner: `docs/urs/hanunoo/` (AU-O2).
- Zeichenliste: `hanunoo-zeichenliste.md`.

## Ist-Stand (Schema, aus dem Code gelesen, nicht mit der Engine berechnet)

- 3 Vokale, 15 Konsonanten, Vokalzeichen für `i` und `u` und das Endzeichen U+1734 (Pamudpod). Ein Konsonant ohne folgenden Vokal bekommt das Endzeichen.
- Aliasse, `ñ`, `e` und `o`, die Satzzeichen U+1735 und U+1736 und der Backslash verhalten sich wie bei `bay` (`docs/urs/tagalog/tagalog.md`, Ist-Stand).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 23 Zeilen: 3 Vokale, 15 Konsonanten, 2 Vokalzeichen, Pamudpod, 2 Satzzeichen; so auch Unicode 18, Codechart U+1720. Siehe `hanunoo-zeichenliste.md` | Annahme | 2026-12-18 |
| E2 | Ordner und Schema-Id | Ordner `hanunoo`, Id `hnn` (`docs/urs/tagalog/tagalog.md`, E2) | bestätigt (Nutzer: "Die Ordnernamen stimmen", 2026-12-18) | 2026-12-18 |
| E3 | `ng` und `mga` als Wörter | Vollform wie in `docs/urs/tagalog/tagalog.md`, E6 | bestätigt (Nutzerauftrag, 2026-12-18); Parameter: Entwurf | 2026-12-18 |
| E4 | Endkonsonanten und Varianten | Zwei Varianten, zwischen denen der Nutzer umschaltet: A (Pamudpod U+1734, Standard) und B (ohne Endkonsonanten). Regeltyp 12 (HS-W14, Branch `docs-regeltyp-12-endkonsonant`) | bestätigt (Nutzer: "Ja, A und B umschaltbar, A ist Standard", 2026-12-18); Parameter: Entwurf | 2026-12-18 |
| E5 | IPA | Phoneme nach Wikipedia (en), Hanunoo script; selbständige Vokale mit vorangestelltem Kehlkopfverschluss | Annahme | 2026-12-18 |
| E6 | Eingabe `q` | `q` bleibt Alias für `k` (Schema unverändert). Der Kehlkopfverschluss vor den selbständigen Vokalen hat keine eigene Eingabe. Begründung: Wikipedia (en), Hanunoo language, nennt das Hanunó'o ohne geschriebenen Kehlkopfverschluss; ein belegtes Wort mit `q` fehlt | bestätigt (Nutzer: "Übernehmen wir die Entscheidung für q", 2026-12-18) | 2026-12-18 |
| E7 | Eingabe `r` | `r` bleibt U+172D (RA, Schema unverändert). Wiktionary schreibt *rukrok* (Sfiles) mit U+172E (LA); das Schema weicht davon ab. Die Wikipedia (en) nennt für `la` und `ra` dasselbe Zeichen | bestätigt (Nutzer: "A", 2026-12-18) | 2026-12-18 |

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| `src/21-philippine.js` | vollständig |
| Unicode 18, Codechart U+1720 | vollständig |
| Unicode 17, Kapitel 17 | Ausschnitt |
| Wikipedia (en), Hanunoo script | Ausschnitt |
| Wikipedia (en), Hanunoo language | Ausschnitt |
| Omniglot, Hanunoo | Ausschnitt |
| Lexilogos, Hanunoo keyboard | Ausschnitt |
| Library of Congress, Mangyan Bamboo Collection (Transkriptionen) | Ausschnitt |
| Wiktionary, Hanunoo-Einträge *isda*, *rukrok*, *upat* | Ausschnitt |
| Conklin 1953, Hanunoo-English Vocabulary (zorc.net) | nicht gelesen (abgeschnitten) |
| Erstquellen in der Schrift (ZL-B12 Punkt 2) | nicht gelesen |

## Offene Punkte

- Erstquellen lesen (Conklin 1953, Bambussammlung der Library of Congress).
- Abweichung im Wikipedia-Beispieltext (*upadan*, ᜥ gegen ᜩ), siehe Zeichenliste, Hinweise.
- Wikimedia Commons: "Hanunoo-Mangyan Alternative Letters Ra Wu" (abweichende Buchstabenformen?): nicht gelesen.
