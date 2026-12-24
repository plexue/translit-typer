# Dhivehi (Thaana), Entscheidungen

Stand: 2026-12-24. Status: Entwurf. Issue: #772.
Alle Einträge sind Entwurf oder Annahme.
Beispiele: Die Ausgaben sind aus dem Code gelesen, nicht mit der Engine berechnet.

## Kopf

- Schema-Id: `thaa`
- Bezeichnung: Thaana (Dhivehi)
- Region: Naher Osten
- Schriftgruppe: Weitere Schriften
- Richtung: rechts-nach-links
- Code: Schema und `convertThaana` in `src/25-near-east.js` (Blob `e86f192e`); Region und Schriftgruppe aus `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9`, Annahme)
- Ordner: `docs/urs/dhivehi/` (AU-O2). Hilfeseite: nicht gelesen.
- Zeichenliste: folgt, `dhivehi-zeichenliste.md` ist noch nicht angelegt.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Konsonanten: 38 Schlüssel (gezählt), Vokalzeichen: 10 (`a`, `aa`, `i`, `ee`, `u`, `oo`, `e`, `ey`, `o`, `oa`), dazu Sukun und Alifu.
- Der längste Schlüssel gilt zuerst.
- Konsonant mit Vokal ergibt Konsonant plus Vokalzeichen; Konsonant ohne Vokal ergibt Konsonant plus Sukun.
- Ein Vokal ohne Konsonant steht auf Alifu.
- `'` ergibt Alifu plus Sukun.
- `,` `;` `?` ergeben die arabischen Zeichen ، ؛ ؟.
- Groß- und Kleinschreibung unterscheidet (zum Beispiel `th` und `Th`).
- `\` wird übersprungen und trennt damit Eingaben.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| DV1 | Ordnername | `dhivehi` nach AU-O2; Schema-Id `thaa` und Schriftname stehen im Kopf | Annahme | 2026-12-24 |
| DV2 | Umfang | Der Ist-Stand des Codes (siehe oben) | Annahme | 2026-12-24 |

## Quellen (Lesestand 2026-12-24)

| Quelle | Stand |
|---|---|
| `src/25-near-east.js` (Blob `e86f192e`) | vollständig |
| `docs/urs-allgemein/hilfe-und-schema.md` (HS-W14, Blob `4a044148`) | vollständig |
| `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9`) | vollständig |
| r12a, Thaana | nicht abrufbar |
| Unicode, Block Thaana | nicht gelesen |
| `docs/urs-allgemein/zeichenlisten.md`, `tests/golden.json`, Hilfeseite | nicht gelesen |

## Hinweise

- Die Eingabe ist lateinisch; Groß- und Kleinschreibung unterscheidet (zum Beispiel `Th` und `th`).
- Ein Konsonant ohne folgenden Vokal bekommt Sukun, ein Vokal ohne Konsonant steht auf Alifu.
- `'` ergibt Alifu mit Sukun; `\` trennt Eingaben.

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `dhivehi` | ދިވެހި | Code gelesen | Annahme |
| `raajje` | ރާޖްޖެ | Code gelesen | Annahme |
| `aharu` | އަހަރު | Code gelesen | Annahme |

## Offene Punkte

- Zeichenliste im Format ZL-Z10 anlegen (`zeichenlisten.md` lesen).
- Regeltyp klären: Die Sukun- und Alifu-Logik ist keine direkte Zuordnung und keiner der Regeltypen 1 bis 15 (HS-W6).
- Quellen zu Unicode und IPA lesen; Hilfeseite und `tests/golden.json` lesen.
