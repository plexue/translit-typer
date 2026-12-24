# Dhivehi (Thaana), Entscheidungen

Stand: 2026-12-24 (DV3 ergänzt, 2026-12-24). Status: Entwurf. Issue: #772.
Alle Einträge sind Entwurf oder Annahme, außer DV3 (bestätigt).
Beispiele: Eingabe aus dem Thaana-Wort abgeleitet, Ausgabe mit einem Nachbau des Konverters geprüft, nicht mit der Engine berechnet.

## Kopf

- Schema-Id: `thaa`
- Bezeichnung: Thaana (Dhivehi)
- Region: Naher Osten
- Schriftgruppe: Weitere Schriften
- Richtung: rechts-nach-links
- Code: Schema und `convertThaana` in `src/25-near-east.js` (Blob `e86f192e`); Region und Schriftgruppe aus `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9`, Annahme)
- Ordner: `docs/urs/dhivehi/` (AU-O2). Hilfeseite: nicht gelesen.
- Zeichenliste: `dhivehi-zeichenliste.md`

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
| DV3 | IPA der Vokalzeichen ަ ާ ޮ ޯ | Nach r12a: [ə~a], [əː~aː], [o~ɔ], [oː~ɔː] (Wikipedia (en): [a], [aː], [o], [oː]) | bestätigt (Nutzer, Option A) | 2026-12-24 |

## Quellen (Lesestand 2026-12-24)

| Quelle | Stand |
|---|---|
| `src/25-near-east.js` (Blob `e86f192e`) | vollständig |
| `docs/urs-allgemein/hilfe-und-schema.md` (HS-W14, Blob `4a044148`) | vollständig |
| `docs/urs-allgemein/zeichenlisten.md` (Blob `26e4f1fc`) | vollständig |
| `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9`) | vollständig |
| Wikipedia (en), Thaana | Ausschnitt |
| r12a, Dhivehi and Thaana orthography summary | Ausschnitt |
| Wikivoyage, Dhivehi phrasebook | Ausschnitt |
| Wiktionary, Buchstabennamen (kaikki.org) | Ausschnitt |
| Wiktionary, Dhivehi transliteration | Ausschnitt (nur Suchergebnis) |
| Omniglot, Maldivian | Ausschnitt |
| thatmaldivesblog, Lesson 1 | Ausschnitt |
| Unicode, Block Thaana | nicht gelesen |
| `tests/golden.json`, Hilfeseite, Erstquellen in Dhivehi | nicht gelesen |

## Hinweise

- Die Eingabe ist lateinisch; Groß- und Kleinschreibung unterscheidet (zum Beispiel `Th` und `th`).
- Ein Konsonant ohne folgenden Vokal bekommt Sukun, ein Vokal ohne Konsonant steht auf Alifu.
- `'` ergibt Alifu mit Sukun; `\` trennt Eingaben.
- Vornasalierung (r12a): ނ steht vor einem Verschlusslaut ohne Vokalzeichen und ohne Sukun. Das Schema erzeugt dort ން; Wörter wie ކަނޑު sind nicht erzeugbar.
- Die IPA-Werte der Quellen weichen bei ނ ށ ޡ ab (siehe `dhivehi-zeichenliste.md`, Offene Punkte); für ަ ާ ޮ ޯ gilt DV3.
- ޱ ist nach Wiktionary ein veralteter Laut.

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `dhivehi` | ދިވެހި | dhiffushi.org, Guide zur Sprache und Schrift (Ausschnitt) | Entwurf |
| `hurihaa` | ހުރިހާ | r12a, Beispieltext | Entwurf |
| `islaam` | އިސްލާމް | r12a, Vokalabwesenheit | Entwurf |

## Offene Punkte

- Regeltyp klären: Die Sukun- und Alifu-Logik ist keine direkte Zuordnung und keiner der Regeltypen 1 bis 15 (HS-W6).
- Vornasalierung und Verdopplung mit Alifu im Schema (siehe Hinweise und `dhivehi-zeichenliste.md`).
- IPA-Werte zu ނ ށ ޡ entscheiden; Erstquellen in Dhivehi lesen; Hilfeseite und `tests/golden.json` lesen.
