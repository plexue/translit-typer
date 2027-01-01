# Georgisch (Mchedruli)

Stand: 2027-01-01 (G11 ergänzt, 2027-01-01; Kopfzeile Groß- und Kleinschreibung, G10, 2026-12-31; G3 bestätigt, G9 und G6 ergänzt, Kopf und Beispiele ergänzt, 2026-12-31; zuvor 2026-12-18). Status: Entwurf. Issue: #198. Meilenstein: 1.8.8.

Schema-Id: `ka` (Datei `src/00b-kartvelian-armenian.js`, Blob `461a9480`).
Verwandte Themen: `docs/urs/mingrelisch/mingrelisch.md` (`xmf`), `docs/urs/swanisch/swanisch.md` (`sva`).

## Kopf

- Schema-Id: `ka`
- Bezeichnung: Georgisch (Mchedruli)
- Region: Kaukasus
- Schriftgruppe: Georgisch und Armenisch
- Richtung: links-nach-rechts
- Groß- und Kleinschreibung: keine
- Anführungszeichen: `„` `“`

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
| G3 | Großbuchstaben für Ejektive? | Entfallen (Text in #198). Die Tabelle `upper` entfällt; Großbuchstaben ergeben dieselben Zeichen wie Kleinbuchstaben (`noCase`; Annahme): `T` ergibt თ, `K` ქ, `P` ფ, `TS` ც, `CH` ჩ. Ejektive stehen nur mit Apostroph (G4 bis G6). Betrifft auch `xmf` und `sva`, die `upper` aus `ka` erben. | bestätigt (Nutzer, 2026-12-31) | 2026-12-31 |
| G4 | `c'` als Alternative zu `ts'`? | Ja (Kommentar in #198). | bestätigt (Nutzer) | 2026-12-18 |
| G5 | `q'` für ყ? | Ja, wie `q`. | bestätigt (Nutzer) | 2026-12-18 |
| G6 | Typografischer Apostroph? | `’` (U+2019) gilt wie `'` in allen Ejektiv-Eingaben (`t’`, `k’`, `p’`, `ts’`, `c’`, `ch’`, `q’`). Die Zeichenliste führt nur die Formen mit `'` auf. | bestätigt (Nutzer) | 2026-12-18 |
| G7 | Welche IPA gilt in der Zeichenliste? | Option A: Wikipedia (Georgian scripts) ist Grundlage, mit den Schreibweisen aus ZL-Z11 (eckige Klammern, Bogen bei Affrikaten, `ɡ` U+0261). Die Aspiration steht als `[tʰ]`, wie im Omniglot-Beispielsatz. Abweichungen von EURPhon stehen in den Hinweisen. | bestätigt (Nutzer, Option A) | 2026-12-18 |
| G8 | Ergibt `c` allein ც? | Ja. `c'` bleibt წ (G4). | bestätigt (Nutzer) | 2026-12-18 |
| G9 | Welche Anführungszeichen hat `ka`? | „ (U+201E) öffnend und “ (U+201C) schließend (Microsoft, Georgian Style Guide; Wikipedia, Quotation mark). Gilt, sobald `ka` eine Schemadatei hat (AZ12). | Annahme (Nutzer, Option A, 2026-12-31) | 2026-12-31 |
| G10 | Kopfzeile "Groß- und Kleinschreibung"? | Wert "keine" (ergibt `noCase: true`, SS-F51, HS-W14). Das Feld im Schema folgt aus G3 und dieser Zeile. | Annahme (Nutzer, Option A, 2026-12-31) | 2026-12-31 |
| G11 | Laden von `ka` | `ka` lädt aus `src/schemes/ka.json` (`SCHEMA_AUS_DATEI` in `src/engines/schema-lader.js`). Der Code-Eintrag in `src/00b-kartvelian-armenian.js` bleibt wörtlich unverändert als Rückfall bei einem Ladefehler, wie bei `uk`, `thaa`, `lisu`, `hy` und `hyw`. Beim Rückfall gilt die alte Eingabe (G3 bis G8 nicht erfüllt). `xmf` und `sva` bleiben im Code. | Annahme | 2027-01-01 |

## Hinweise

- Die Tabelle `upper` im Code widerspricht G3. Die URS gilt; die Abweichung ist ein Befund für den Code.
- Der Code (`src/00b-kartvelian-armenian.js`, Blob `461a9480`) erzeugt `c'` und `q'` nicht. Die URS gilt; die Abweichung ist ein Befund für den Code. G6 erfüllt der Code schon: `convertGeneric` wandelt `ʻ`, `ʼ`, `’` und `‘` vor der Zuordnung in `'` (`src/49-generic.js`, Blob `2d7a0166`; gelesen, nicht getestet).
- Regeln: Kein Regeltyp; alle Zeilen der Zeichenliste haben die Regel `-`, es gilt die direkte Zuordnung (`map`).
- Der Code erzeugt auch `c` allein (G8) nicht. Die URS gilt; die Abweichung ist ein Befund für den Code.
- IPA: EURPhon (Ausschnitt, nur Konsonanten gelesen) weicht von Wikipedia ab bei ღ (`[ʁ]` statt `[ɣ]`), რ (`[ɾ]` statt `[r]`), ვ (`[ʋ]` statt `[v]`), ლ (`[ɫ]` statt `[l]`) und ყ (`[qχʼ]` statt `[qʼ]`) und nennt dentale t̪, d̪, n̪. Wikipedia schreibt die Aspiration als optional (`/t⁽ʰ⁾/`).
- Beispiele mit `q'`, `c` und `c'` in der Zeichenliste zeigen das Verhalten nach der URS; der Code erzeugt sie noch nicht (#636).

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `kali` | ქალი | Zeichenliste Zeile 22 | Entwurf |
| `nik'a` | ნიკა | Zeichenliste Zeile 10 | Entwurf |
| `ts'els` | წელს | Zeichenliste Zeile 29 | Entwurf |
| `c'qaro` | წყარო | Zeichenliste Zeile 29 (G4) | Entwurf |
| `q'opili` | ყოფილი | Zeichenliste Zeile 24 (G5) | Entwurf |
| `dacul` | დაცულ | Zeichenliste Zeile 27 (G8) | Entwurf |
| `Kali` | ქალი | Zeichenliste Zeile 22 (G3) | Annahme |
| `TSIKHE` | ციხე | Zeichenliste Zeile 27 (G3) | Annahme |
| `nik’a` | ნიკა | Zeichenliste Zeile 10 (G6) | Annahme |

## Offene Punkte

- Anführungszeichen (G9): Annahme, Bestätigung offen.
- Meilenstein: #198 nennt 1.8.7, diese URS und #636 nennen 1.8.8.
- Test zu G6 mit `’` für `ka`: nicht gelesen.
- Quellen nach ZL-B12 (Wikipedia, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
