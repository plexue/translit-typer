# Armenisch

Stand: 2026-12-18. Status: Entwurf. Issue: #633. Meilenstein: 1.8.8.

Schema-Ids: `hy` (Datei `src/00b-kartvelian-armenian.js`, Blob `461a9480`), `hyw` (Datei `src/35b-western-armenian.js`, Blob `40f96aa5`).

## Ist-Stand

Gelesen am 2026-12-18: `src/00b-kartvelian-armenian.js`, `src/35b-western-armenian.js`.

- `hy` heißt "Armenisch (phonetisch)". Beispiele: `j` → ջ, `tch` → ճ, `ch` → չ, `ts` → ծ, `dz` → ձ, `c` → ց, `u` → ու, `w` → ւ, `ew` → և.
- `hyw` ist nach der Aussprache des Westarmenischen eingegeben (BGN/PCGN). Beispiele: `b` → պ, `p` → բ, `d` → տ, `t` → դ, `g` → կ, `k` → գ, `ts` → ձ, `dz` → ծ, `ch` → ջ, `j` → ճ, `&` → և.
- `hyw` ist in der Region Kaukasus und in der Schriftgruppe "Georgisch und Armenisch" eingetragen. Die Registrierung von `hy` ist nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| A1 | Aufbau? | Ein Thema `armenisch` mit `hy` und `hyw` als Varianten nach ZL-B9, also zwei Abschnitte einer Zeichenliste. | Entwurf | 2026-12-18 |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen).

## Offene Punkte

- Ob ZL-B9 auch für Ost und West gilt; dort sind Varianten dieselbe Sprache in verschiedener Schrift oder Orthografie.
- Armenische Satzzeichen: `src/48-punctuation.js` ist nicht gelesen.
- Klassische Rechtschreibung (Grabar) und reformierte Orthografie: nicht entschieden.
- Zeichenliste mit neun Spalten (ZL-Z10).
- Quellen nach ZL-B12 (Wikipedia, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele nach ZL-B11 (echte Wörter) fehlen.
