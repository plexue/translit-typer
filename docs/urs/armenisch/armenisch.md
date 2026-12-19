# Armenisch

Stand: 2026-12-19. Status: Entwurf. Issue: #633. Meilenstein: 1.8.8.

Schema-Id: `hy` (Datei `src/00b-kartvelian-armenian.js`, Blob `461a9480`). Die Variante `hyw` hat ein eigenes Thema: `docs/urs/westarmenisch/westarmenisch.md`.

## Ist-Stand

Gelesen am 2026-12-18: `src/00b-kartvelian-armenian.js`, `src/35b-western-armenian.js`.

- `hy` heißt "Armenisch (phonetisch)". Beispiele: `j` → ջ, `tch` → ճ, `ch` → չ, `ts` → ծ, `dz` → ձ, `c` → ց, `u` → ու, `w` → ւ, `ew` → և.
- `hy` steht in `src/35-scriptgroups.js` in der Schriftgruppe "Georgisch und Armenisch" (Ausschnitt einer Codesuche am 2026-12-19; die Region und die übrige Registrierung von `hy` sind nicht gelesen).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| A1 | Aufbau? | Ein Thema `armenisch` mit `hy` und `hyw` als Varianten nach ZL-B9, also zwei Abschnitte einer Zeichenliste. | ersetzt durch A2 | 2026-12-19 |
| A2 | Ein Thema oder zwei? | Zwei Themen mit je eigener Themendatei, Zeichenliste und Hilfeseite: `armenisch` für `hy` und `westarmenisch` für `hyw`. ZL-B9 gilt für Ost und West nicht. | bestätigt (Nutzer: "Option B") | 2026-12-19 |
| A3 | Ordnernamen? | `docs/urs/armenisch/` bleibt für `hy`; neu ist `docs/urs/westarmenisch/` für `hyw`. | bestätigt (Nutzer: "A", Option a) | 2026-12-19 |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen). Zu `hyw` siehe `docs/urs/westarmenisch/westarmenisch.md`.
- Dass `hy` die ostarmenische Aussprache abbildet, folgt aus dem Vergleich der Eingaben mit den Lautwerten (Wikipedia, Armenian alphabet, Ausschnitt). Der Code nennt `hy` nicht ausdrücklich ostarmenisch (Annahme).

## Offene Punkte

- Armenische Satzzeichen: `src/48-punctuation.js` ist nicht gelesen.
- Klassische Rechtschreibung (Grabar) und reformierte Orthografie: nicht entschieden.
- Zeichenliste mit neun Spalten (ZL-Z10).
- Quellen nach ZL-B12 (Wikipedia, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele nach ZL-B11 (echte Wörter) fehlen.
