# Mingrelisch (Mchedruli)

Stand: 2027-01-02 (Meilenstein und M8, 2027-01-02; zuvor 2027-01-01: Kopf, Beispiele, M6 und M7 ergänzt; zuvor 2026-12-18). Status: Entwurf. Issue: #96. Meilenstein: 1.8.6.

Schema-Id: `xmf` (Datei `src/32a-kartvelian.js`, Blob `81835fe2`).
Verwandte Themen: `docs/urs/georgisch/georgisch.md` (`ka`), `docs/urs/swanisch/swanisch.md` (`sva`).

## Kopf

- Schema-Id: `xmf`
- Bezeichnung: Mingrelisch (Mchedruli)
- Region: Kaukasus
- Schriftgruppe: Georgisch und Armenisch
- Richtung: links-nach-rechts
- Groß- und Kleinschreibung: keine
- Anführungszeichen: `„` `“`

## Ist-Stand

Gelesen am 2026-12-18: `src/32a-kartvelian.js`, `src/00b-kartvelian-armenian.js`.

- `xmf` ist die Zuordnung von `ka` (ohne Groß- und Kleinschreibung, gleiche `upper`-Tabelle) plus `y` → ჲ, `ə` → ჷ, `ʔ` oder `ɔ` → ჸ.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| M1 | Welche Sprachen gehören zum Thema Georgisch? | Siehe G1 in `docs/urs/georgisch/georgisch.md`: Mingrelisch gehört dazu. | bestätigt (Nutzer) | 2026-12-18 |
| M2 | Aufbau? | Siehe G2 in `docs/urs/georgisch/georgisch.md`: eigenes Thema mit eigener Zeichenliste und Hilfeseite (Option A). | bestätigt (Nutzer, Option A) | 2026-12-18 |
| M3 | Gelten G4 bis G8 aus dem Georgischen auch hier? | Option A: Ja, unverändert. `c'` für წ (G4), `q'` für ყ (G5), `’` wie `'` (G6), `c` allein für ც (G8). `xmf` bleibt eine Erweiterung von `ka` um ჲ ჷ ჸ. Die IPA regelt M4. | bestätigt (Nutzer, Option A) | 2026-12-18 |
| M4 | Welche IPA gilt in der Zeichenliste? | Option A: Wikipedia (Mingrelian language, Konsonantentabelle) ist Grundlage, mit den Schreibweisen aus ZL-Z11. Die Aspiration bei ც und ჩ steht wie im Georgischen (`[t͡sʰ]`, `[t͡ʃʰ]`). Abweichung vom Georgischen: ხ `[x]`. Neue Zeilen: ჲ `[j]`, ჷ `[ə]`, ჸ `[ʔ]`. | bestätigt (Nutzer, Option A) | 2026-12-18 |
| M5 | Welche Eingabe ergibt ჸ? | `'` (und `’` wie in G6). `ʔ` bleibt als Zusatzeingabe, `ɔ` entfällt. Nach `t`, `k`, `p`, `q`, `c`, `ts` und `ch` ist `'` das Ejektiv (G4, G5); ჸ steht dort mit Trenner, zum Beispiel `t+'` für თჸ. | bestätigt (Nutzer) | 2026-12-18 |
| M6 | Kopfwerte von `xmf`? | Wie bei `ka` (G9, G10): Region Kaukasus, Schriftgruppe Georgisch und Armenisch, links-nach-rechts, Groß- und Kleinschreibung keine (`noCase: true`), Anführungszeichen „ (U+201E) und “ (U+201C). Gilt, sobald `xmf` eine Schemadatei hat (AZ12). | Annahme (Nutzer, Option A, 2027-01-01) | 2027-01-01 |
| M7 | Laden von `xmf` | `xmf` lädt aus `src/schemes/xmf.json` (`SCHEMA_AUS_DATEI` in `src/engines/schema-lader.js`). Der Code-Eintrag in `src/32a-kartvelian.js` bleibt wörtlich unverändert als Rückfall bei einem Ladefehler, wie bei `ka`, `uk`, `thaa`, `lisu`, `hy` und `hyw`. Beim Rückfall gilt die alte Eingabe (G3 und M3 bis M5 nicht erfüllt). Die Regelspalte der Zeichenliste steht in allen Zeilen auf `-`; die Trenner-Bedingung von M5 wird durch die Eingabe mit Trenner erreicht. `sva` bleibt im Code. | Annahme | 2027-01-01 |
| M8 | In welchem Meilenstein liegt #96? | 1.8.6, nicht 1.8.8. Die Beschreibung von Meilenstein 1.8.6 nennt Mingrelisch mit lasischer Eingabe. | bestätigt (Nutzer, Option B) | 2027-01-02 |

## Hinweise

- `xmf` erbt im Code die `upper`-Tabelle von `ka`. G3 ist bestätigt und gilt auch hier: Großbuchstaben ergeben dieselben Zeichen wie Kleinbuchstaben. Die Tabelle im Code widerspricht. Die URS gilt; die Abweichung ist ein Befund für den Code.
- Der Code erzeugt wie bei `ka` weder `c'` noch `q'` noch `c` allein noch die Regel G6, weil `xmf` die Zuordnung von `ka` erbt. Die URS gilt; der Befund für `ka` steht in #636.
- Der Code kennt `'` für ჸ nicht und belegt `ɔ` mit ჸ (M5). Die URS gilt; die Abweichung ist ein Befund für den Code. `sva` hat im Code dieselbe Belegung (`ʔ`, `ɔ`) und wird im Thema Swanisch entschieden.
- IPA: Die Orthografietabelle derselben Wikipedia-Seite nennt ც `[t͡s]` und ჩ `[t͡ʃ]` ohne Aspiration (Ausschnitt gelesen). Die Konsonantentabelle der Seite und die UMass-Grammatikskizze (Ausschnitt) nennen Aspiration.
- ჷ: Wikipedia nennt `/ə/` nur für den Dialekt Zugdidi-Samurzaqano.
- ჟ: Omniglot schreibt აჟამ als "aǯam" (Ausschnitt). Das passt nicht zu `[ʒ]` in Wikipedia und der UMass-Skizze und ist ungeklärt.

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `ate` | ათე | Zeichenliste Zeile 1 | Entwurf |
| `bat'i` | ბატი | Zeichenliste Zeile 2 | Entwurf |
| `k'ochi` | კოჩი | Zeichenliste Zeile 10 | Entwurf |
| `c'qari` | წყარი | Zeichenliste Zeile 29 (M3, G4) | Entwurf |
| `ch'q'ondari` | ჭყონდარი | Zeichenliste Zeile 24 (M3, G5) | Entwurf |
| `cxvini` | ცხვინი | Zeichenliste Zeile 27 (M3, G8) | Entwurf |
| `buyek'i` | ბუჲეკი | Zeichenliste Zeile 34 | Entwurf |
| `i'u` | იჸუ | Zeichenliste Zeile 36 (M5) | Entwurf |
| `ATE` | ათე | Zeichenliste Zeile 1 (G3) | Annahme |

## Offene Punkte

- Quellen nach ZL-B12: Wikipedia, Omniglot und die UMass-Grammatikskizze nur als Ausschnitt gelesen; Erstquellen, eurphon.info und languages.fandom.com nicht gelesen.
- Anführungszeichen und übrige Kopfwerte (M6): Annahme, Bestätigung offen.
