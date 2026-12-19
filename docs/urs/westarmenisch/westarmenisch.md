# Westarmenisch

Stand: 2026-12-19. Status: Entwurf. Issue: folgt. Meilenstein: 1.8.8.

Schema-Id: `hyw` (Datei `src/35b-western-armenian.js`, Blob `40f96aa5`). Das Schwesterthema `hy` steht in `docs/urs/armenisch/armenisch.md`.

## Ist-Stand

Gelesen am 2026-12-18: `src/35b-western-armenian.js`.

- `hyw` ist nach der Aussprache des Westarmenischen eingegeben (BGN/PCGN). Beispiele: `b` → պ, `p` → բ, `d` → տ, `t` → դ, `g` → կ, `k` → գ, `ts` → ձ, `dz` → ծ, `ch` → ջ, `j` → ճ, `&` → և.
- `hyw` ist in der Region Kaukasus und in der Schriftgruppe "Georgisch und Armenisch" eingetragen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| W1 | Aufbau und Ordnernamen? | Eigenes Thema `westarmenisch` neben `armenisch` (`hy`); siehe A2 und A3 in `docs/urs/armenisch/armenisch.md`. | bestätigt (Nutzer: "Option B" und "A") | 2026-12-19 |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen). Zu `hy` siehe `docs/urs/armenisch/armenisch.md`.

## Offene Punkte

- Armenische Satzzeichen: `src/48-punctuation.js` ist nicht gelesen.
- Klassische Rechtschreibung (Grabar) und reformierte Orthografie: nicht entschieden.
- Zeichenliste mit neun Spalten (ZL-Z10).
- Quellen nach ZL-B12 (Wikipedia, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele nach ZL-B11 (echte Wörter) fehlen.
