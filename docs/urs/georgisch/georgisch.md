# Georgisch (Mchedruli)

Stand: 2026-12-18. Status: Entwurf. Issue: #198. Meilenstein: 1.8.8.

Schema-Id: `ka` (Datei `src/00b-kartvelian-armenian.js`, Blob `461a9480`).
Verwandte Themen: `docs/urs/mingrelisch/mingrelisch.md` (`xmf`), `docs/urs/swanisch/swanisch.md` (`sva`).

## Ist-Stand

Gelesen am 2026-12-18: `src/00b-kartvelian-armenian.js`, `src/32a-kartvelian.js`, Issue #198 mit einem Kommentar.

- `ka` ist Mchedruli ohne Groß- und Kleinschreibung (`noCase`).
- Die Tabelle `upper` macht T, K, P, TS und CH zu Ejektiven.
- Ejektive stehen mit Apostroph: `t'`, `k'`, `p'`, `ts'`, `ch'`. `q` ergibt ყ ohne Apostroph.
- Zusatzeingaben: `w` und `x`.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| G1 | Welche Sprachen gehören zum Thema? | Georgisch, Mingrelisch und Swanisch. | bestätigt (Nutzer) | 2026-12-18 |
| G2 | Aufbau? | Option A: drei Themen mit je eigener Zeichenliste und Hilfeseite. Der Kopf verweist auf die beiden anderen. | bestätigt (Nutzer, Option A) | 2026-12-18 |
| G3 | Großbuchstaben für Ejektive? | Entfallen (Text in #198). | Entwurf | 2026-12-18 |
| G4 | `c'` als Alternative zu `ts'`? | Ja (Kommentar in #198). | bestätigt (Nutzer) | 2026-12-18 |
| G5 | `q'` für ყ? | Ja, wie `q`. | bestätigt (Nutzer) | 2026-12-18 |
| G6 | Typografischer Apostroph? | `’` (U+2019) gilt wie `'` in allen Ejektiv-Eingaben (`t’`, `k’`, `p’`, `ts’`, `c’`, `ch’`, `q’`). Die Zeichenliste führt nur die Formen mit `'` auf. | bestätigt (Nutzer) | 2026-12-18 |
| G7 | Welche IPA gilt in der Zeichenliste? | Option A: Wikipedia (Georgian scripts) ist Grundlage, mit den Schreibweisen aus ZL-Z11 (eckige Klammern, Bogen bei Affrikaten, `ɡ` U+0261). Die Aspiration steht als `[tʰ]`, wie im Omniglot-Beispielsatz. Abweichungen von EURPhon stehen in den Hinweisen. | bestätigt (Nutzer, Option A) | 2026-12-18 |
| G8 | Ergibt `c` allein ც? | Ja. `c'` bleibt წ (G4). | bestätigt (Nutzer) | 2026-12-18 |

## Hinweise

- Die Tabelle `upper` im Code widerspricht G3. Die URS gilt; die Abweichung ist ein Befund für den Code.
- Der Code (`src/00b-kartvelian-armenian.js`, Blob `461a9480`) erzeugt `c'`, `q'` und die Regel G6 nicht. Die URS gilt; die Abweichung ist ein Befund für den Code.
- Der Code erzeugt auch `c` allein (G8) nicht. Die URS gilt; die Abweichung ist ein Befund für den Code.
- IPA: EURPhon (Ausschnitt, nur Konsonanten gelesen) weicht von Wikipedia ab bei ღ (`[ʁ]` statt `[ɣ]`), რ (`[ɾ]` statt `[r]`), ვ (`[ʋ]` statt `[v]`), ლ (`[ɫ]` statt `[l]`) und ყ (`[qχʼ]` statt `[qʼ]`) und nennt dentale t̪, d̪, n̪. Wikipedia schreibt die Aspiration als optional (`/t⁽ʰ⁾/`).
- Beispiele mit `q'`, `c` und `c'` in der Zeichenliste zeigen das Verhalten nach der URS; der Code erzeugt sie noch nicht (#636).

## Offene Punkte

- Zeichenliste mit neun Spalten (ZL-Z10).
- Quellen nach ZL-B12 (Wikipedia, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
