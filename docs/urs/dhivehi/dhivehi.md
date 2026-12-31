# Dhivehi (Thaana), Entscheidungen

Stand: 2026-12-31 (DV18 neu, #370; DV17 Beispiele, Regeln, Hinweise, 2026-12-31; DV17 n' vor Verdopplung, 2026-12-31; DV17 Vorrang vor DV13, 2026-12-31; DV17 Wortgrenzen, 2026-12-31; DV17 neu, 2026-12-31; DV14 Status, 2026-12-31; DV16 neu, 2026-12-26; DV15 neu, 2026-12-26; DV14 neu, 2026-12-26; DV13 neu, 2026-12-25; DV12 neu, 2026-12-25; DV11 neu, 2026-12-25; DV10 neu, 2026-12-25; DV9 neu, 2026-12-25; DV8 neu, 2026-12-25; DV7 neu, 2026-12-25; DV3 bis DV6 ergänzt, 2026-12-24; Regeltyp 16: Parametertabelle, 2026-12-24). Status: Entwurf. Issue: #772.
Alle Einträge sind Entwurf oder Annahme, außer DV3 bis DV6 (bestätigt).
Beispiele: Eingabe aus dem Thaana-Wort abgeleitet, Ausgabe mit einem Nachbau des Konverters geprüft, nicht mit der Engine berechnet.

## Kopf

- Schema-Id: `thaa`
- Bezeichnung: Thaana (Dhivehi)
- Region: Naher Osten
- Schriftgruppe: Weitere Schriften
- Richtung: rechts-nach-links
- Anführungszeichen: `”` `“`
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
| DV4 | Zählen Buchstabennamen aus Wiktionary (WT) als Beispiele? | Ja, sie zählen als echte Wörter | bestätigt (Nutzer, Option A) | 2026-12-24 |
| DV5 | Regeltyp für Sukun und Alifu (Zeilen 49 und 50) | Neuer Regeltyp 16 (Thaana-Vokalisierung), HS-W21 | bestätigt (Nutzer, Option B) | 2026-12-24 |
| DV6 | IPA der Zeilen 39 und 40 | Bleibt nach r12a ([ə~a], [əː~aː]); Wikipedia (en) und Gnanadesikan nennen [a], [aː] | bestätigt (Nutzer, Option B) | 2026-12-24 |
| DV7 | Gehört `'` (Alifu mit Sukun) zu Regeltyp 16? | Nein, direkte Zuordnung in `map` (SS-F37); HS-W21 und Regeltyp 16 sind angeglichen | bestätigt (Nutzer, Option A) | 2026-12-25 |
| DV8 | Gelten `Gh` und `Zh` ohne Unterschied (HS-W5 (4))? | Ja: `gh` und `zh` ergeben ޣ und ޡ wie `Gh` und `Zh`; alle übrigen Eingaben mit Großbuchstaben bleiben exakt, weil ihre Kleinform eine andere Ausgabe hat; der Code folgt nach der URS (heute nur `Gh` und `Zh`) | bestätigt (Nutzer, Option B) | 2026-12-25 |
| DV9 | Wie steht die Spalte Regel bei Sukun und Alifu (Zeilen 49 und 50)? | `Regeltyp 16 (Thaana-Vokalisierung, Sukun)` und `Regeltyp 16 (Thaana-Vokalisierung, Alifu)`, damit der Generator die Zelle liest (Form `Regeltyp <Zahl> (...)`); die Erklärung steht in Regeln, Regeltyp 16 | bestätigt (Nutzer, Option A) | 2026-12-25 |
| DV10 | Wie setzt der Lader Großbuchstaben um, für die die Zeichenliste keinen Großschlüssel hat (zum Beispiel `W`, `B`)? | SS-F36 gilt: Der Lader findet den Schlüssel in Kleinschreibung (`W` ergibt ޥ wie `w`, `B` ergibt ބ wie `b`). Vorhandene Großschlüssel (`H`, `Th`, `Dh`, `Sh`, `S`, `D`, `T`, `Z`, `A`, `N`) bleiben exakt (DV8). Der Code lässt solche Großbuchstaben heute unverändert (Probe `Hello World 123` in `tests/golden.json`); er folgt nach der URS, `golden.json` ändert sich für `thaa` bewusst. | bestätigt (Nutzer, Option A) | 2026-12-25 |
| DV11 | Gelten die Parameter von Regeltyp 16 (Konsonanten Zeilen 1 bis 38, Vokalzeichen Zeilen 39 bis 48, Sukun Zeile 49, Alifu Zeile 50, Trenner `\`) so, wie die Parameter-Tabelle sie nennt? | Ja; sie entsprechen `src/schemes/thaa.json` (`rules`) und der Zeichenliste. Ob ein Konsonant direkt vor `'` Sukun bekommt, bleibt offen (Annahme: ja). | bestätigt (Nutzer, Option A) | 2026-12-25 |
| DV12 | Bekommt ein Konsonant direkt vor `'` Sukun? | Ja: `'` ist kein Vokalzeichen, also steht Sukun; danach folgt Alifu mit Sukun (`m'` ergibt މްއް). Entspricht `convertThaana` in `src/25-near-east.js` (Blob `e86f192e`, gelesen, nicht ausgeführt). Ob solche Folgen in Dhivehi-Wörtern vorkommen, ist nicht geprüft. | bestätigt (Nutzer, Option A) | 2026-12-25 |
| DV13 | Wie wird ނ ohne Vokalzeichen und ohne Sukun (Vornasalierung) eingegeben? | `n'` oder `m'` direkt vor `b`, `d`, `dh` oder `g` ergibt ނ ohne Diakritikum; danach folgt der Konsonant (`kan'du` ergibt ކަނޑު). In dieser Folge gilt DV12 nicht. Nach Malé Latin (Wikipedia (en), Ausschnitt). Jede Kombination von `n'` und `m'` mit den vier Konsonanten gilt (Annahme). Der Code (`convertThaana`) erzeugt dort heute etwas anderes und folgt nach der URS (#781). | bestätigt (Nutzer, Option B) | 2026-12-25 |
| DV14 | Bildet das Schema die Verdopplung mit Alifu (Alifu mit Sukun vor dem Konsonanten) über doppelte Buchstaben ab? | Nein: Nur `'` (Zeichenliste Zeile 51) ergibt Alifu mit Sukun; eine automatische Verdopplung aus doppelten Buchstaben gibt es nicht. Die Quellen widersprechen sich (r12a: Verdopplung vor dem Konsonanten; Wikivoyage und Omniglot: "eh" oder "h" am Wortende), alle nur als Ausschnitt gelesen. | bestätigt (Nutzer, Option A); ersetzt durch DV17 | 2026-12-26 |
| DV15 | Wo wird der Konverter für Regeltyp 16 umgesetzt? | In #653, zusammen mit dem Lader: Beide lesen dieselbe Schemadatei `src/schemes/thaa.json` (`ruleType` 16, `rules`, `map`). Ein eigenes Issue und ein zweiter Weg neben der Schemadatei entfallen. `convertThaana` in `src/25-near-east.js` bleibt, bis der Vergleich mit `tests/golden.json` dasselbe Verhalten zeigt (bis auf die Änderungen aus DV8, DV10, DV13). | bestätigt (Nutzer, Option A) | 2026-12-26 |
| DV16 | Wie wählt der Lader den Konverter für `thaa`? | Nur über `ruleType` 16. `src/schemes/thaa.json` hat kein `type`; der Konvertername `thaana` aus dem Code (`CONVERTERS`) wird nicht in die Schemadatei übernommen. Der Lader ordnet `ruleType` dem Konverter zu. Der Grund: Die URS hat keine Zeile für einen Konverternamen (HS-W14, SS-F26), der Generator könnte `type` nicht aus ihr erzeugen. | bestätigt (Nutzer, Option A) | 2026-12-26 |
| DV17 | Setzt das Schema doppelte Konsonantenbuchstaben der Eingabe als Verdopplung um (ersetzt DV14; Issue #365)? | Ja. Gibt der Nutzer dieselbe Konsonanteneingabe der Zeichenliste (Zeilen 1 bis 38) zweimal hintereinander ein, steht Alifu mit Sukun (އް) vor dem Konsonanten, und der Konsonant steht einmal, mit dem folgenden Vokalzeichen oder mit Sukun: `raajje` ergibt ރާއްޖެ. Bei den Nasalen ނ und މ steht statt Alifu Noonu mit Sukun (ން) vor dem Nasal: `nn` ergibt ންން, `mm` ergibt ންމް (Annahme, nach Wikipedia (en), Ausschnitt). `\` zwischen den beiden Eingaben verhindert die Verdopplung. `'` bleibt unverändert (Zeile 51, DV7). Gilt für Digraphen wie `dhdh` und für Großschlüssel wie `ThTh` (Annahme). Die Verdopplung gilt überall, auch am Wortanfang und am Wortende (Wortgrenzen); nur `\` zwischen den beiden Eingaben verhindert sie. Die Verdopplung gilt unabhängig von DV13, weil DV13 nur `n'` und `m'` mit Apostroph betrifft: `nnb` ergibt ންންބް. Vor einem verdoppelten Konsonanten gilt DV13 nicht; `n'` und `m'` werden dort nach DV12 umgesetzt. Der Konverter `convertThaana` kennt sie nicht und bleibt Rückfall (DV15, E93); der Vergleichstest führt sie als weitere Ausnahme. | bestätigt (Nutzer, Option A, Entscheidung); Einzelheiten: Entwurf (Perplexity); Wortgrenzen: bestätigt (Nutzer, Option A); Vorrang vor DV13: bestätigt (Nutzer); `n'` vor Verdopplung: bestätigt (Nutzer, Option A); Beispiele `nn`, `mm` und `nnb`: bestätigt (Nutzer) | 2026-12-31 |
| DV18 | Anführungszeichen in `thaa` | `thaa` hat das Paar ” “ (Kopfzeile "Anführungszeichen", AZ12): U+201D öffnet und U+201C schließt, in logischer Reihenfolge; beide Zeichen werden bei der Anzeige nicht gespiegelt (r12a, Ausschnitt). Nach AZ3 bis AZ5 ergibt `"…"` dieses Paar; `<<` und `>>` gelten nach AZ9. Beispiel: `"dhivehi"` ergibt ”ދިވެހި“ (Annahme, nicht mit der Engine berechnet). Ob der Rückfall `convertThaana` (DV15) das Paar setzt: nicht geprüft. | bestätigt (Nutzer, Option A, 2026-12-31); Quelle: Ausschnitt | 2026-12-31 |

## Quellen (Lesestand 2026-12-24)

| Quelle | Stand |
|---|---|
| `src/25-near-east.js` (Blob `e86f192e`) | vollständig |
| `docs/urs-allgemein/hilfe-und-schema.md` (HS-W14, Blob `4a044148`) | vollständig |
| `docs/urs-allgemein/zeichenlisten.md` (Blob `26e4f1fc`) | vollständig |
| `docs/urs/schemaliste/schemaliste.md` (Blob `fcb501f9`) | vollständig |
| Wikipedia (en), Thaana | Ausschnitt |
| Wikipedia (en), Malé Latin (Lesestand 2026-12-25, DV13) | Ausschnitt |
| r12a, Dhivehi and Thaana orthography summary | Ausschnitt |
| Wikivoyage, Dhivehi phrasebook | Ausschnitt |
| Wiktionary, Buchstabennamen (kaikki.org) | Ausschnitt |
| Wiktionary, Dhivehi transliteration | Ausschnitt (nur Suchergebnis) |
| Omniglot, Maldivian | Ausschnitt |
| thatmaldivesblog, Lesson 1 | Ausschnitt |
| Unicode, Block Thaana | nicht gelesen |
| `tests/golden.json`, Hilfeseite, Erstquellen in Dhivehi | nicht gelesen |

## Hinweise

- Die Eingabe ist lateinisch; Groß- und Kleinschreibung unterscheidet (zum Beispiel `Th` und `th`); `Gh` und `Zh` gelten auch klein (`gh`, `zh`, DV8).
- Großbuchstaben ohne eigenen Schlüssel werden wie ihre Kleinform umgesetzt (DV10); vorhandene Großschlüssel bleiben exakt (DV8).
- Ein Konsonant ohne folgenden Vokal bekommt Sukun, ein Vokal ohne Konsonant steht auf Alifu.
- `'` ergibt Alifu mit Sukun, außer in `n'` und `m'` direkt vor `b`, `d`, `dh` oder `g` (DV13); `\` trennt Eingaben.
- Überschneiden sich Eingaben (`gn`, `lh`, `sh`, `th`, `dh`, `kh`, `gh`, `zh`), trennt `\` sie.
- Vornasalierung (r12a): ނ steht vor ބ ދ ޑ ގ ohne Vokalzeichen und ohne Sukun. Eingabe: `n'` oder `m'` direkt vor `b`, `d`, `dh` oder `g` (DV13, nach Malé Latin); `kan'du` ergibt ކަނޑު.
- Dieselbe Konsonanteneingabe zweimal hintereinander ergibt Alifu mit Sukun vor dem Konsonanten, der einmal steht (`raajje` ergibt ރާއްޖެ); bei `n` und `m` steht Noonu mit Sukun (`nn` ergibt ންން); `\` verhindert sie (DV17).
- Die IPA-Werte der Quellen weichen bei ނ ށ ޡ ab; die Liste folgt bei ނ und ށ WP ([n], [ʂ]) und bei ޡ Wiktionary ([zˤ]) (siehe `dhivehi-zeichenliste.md`, Offene Punkte); für ަ ާ ޮ ޯ gilt DV3 (DV6).
- ޱ ist nach Wiktionary ein veralteter Laut.

## Regeln

### Regeltyp 16 (Thaana-Vokalisierung)

- Ein Konsonant ohne folgendes Vokalzeichen bekommt Sukun.
- Ein Vokalzeichen ohne Konsonant steht auf Alifu.
- `'` ergibt Alifu mit Sukun als direkte Zuordnung (Zeichenliste Zeile 51), nicht als Parameter des Regeltyps.
- `n'` oder `m'` direkt vor `b`, `d`, `dh` oder `g` ergibt ނ ohne Vokalzeichen und ohne Sukun (Zeichenliste Zeile 55, DV13); die Eingabe `n` oder `m` bekommt dort kein Sukun, und `'` ergibt dort kein Alifu.
- Dieselbe Eingabe eines Konsonanten (Zeilen 1 bis 38) zweimal hintereinander ergibt Alifu mit Sukun (Zeile 56) vor dem einmal stehenden Konsonanten (DV17); bei den Nasalen der Zeilen 3 und 9 steht statt Alifu das Zeichen der Zeile 3 mit Sukun. `\` dazwischen verhindert die Verdopplung, und vor einem verdoppelten Konsonanten gilt die Vornasalierung nicht.
- Die Parameter verweisen auf Zeilen der Zeichenliste `dhivehi-zeichenliste.md`. Sie sind bestätigt (DV11); die Parameter Vornasalierung und Verdopplung sind Entwurf (DV13, DV17).

| Parameter | Wert | Quelle | Status |
|---|---|---|---|
| Konsonanten | Zeichen der Zeilen 1 bis 38 | Zeichenliste; Code `src/25-near-east.js` (Blob `e86f192e`) | bestätigt (DV11) |
| Vokalzeichen | Zeichen der Zeilen 39 bis 48 | Zeichenliste; Code `src/25-near-east.js` (Blob `e86f192e`) | bestätigt (DV11) |
| Sukun | Zeichen der Zeile 49; steht hinter einem Konsonanten, auf den kein Vokalzeichen folgt | Zeichenliste; Code `src/25-near-east.js` (Blob `e86f192e`) | bestätigt (DV11) |
| Alifu | Zeichen der Zeile 50; steht vor einem Vokalzeichen, vor dem kein Konsonant steht | Zeichenliste; Code `src/25-near-east.js` (Blob `e86f192e`) | bestätigt (DV11) |
| Trenner | `\` | Code `src/25-near-east.js` (Blob `e86f192e`) | bestätigt (DV11) |
| Vornasalierung | Zeichen der Zeile 55; Auslöser `n'` und `m'` direkt vor den Eingaben der Zeilen 5, 11, 14 und 17 | Zeichenliste; Malé Latin (Wikipedia (en), Ausschnitt) | Entwurf (DV13) |
| Verdopplung | Zeichen der Zeile 56; Auslöser: dieselbe Eingabe der Zeilen 1 bis 38 zweimal hintereinander; Nasale der Zeilen 3 und 9 mit Zeichen der Zeile 3 und Sukun davor | Zeichenliste; Wikipedia (en), Ausschnitt | Entwurf (DV17) |

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `dhivehi` | ދިވެހި | dhiffushi.org, Guide zur Sprache und Schrift (Ausschnitt) | Entwurf |
| `hurihaa` | ހުރިހާ | r12a, Beispieltext | Entwurf |
| `islaam` | އިސްލާމް | r12a, Vokalabwesenheit | Entwurf |

## Offene Punkte

- Regeltyp 16 (Thaana-Vokalisierung): `convertThaana` in `src/25-near-east.js` bleibt bis zur Umsetzung (DV15; Umsetzung mit dem Lader in #653).
- Vornasalierung: Beispiel `kan'du` in die Beispieltabelle aufnehmen, sobald die Laufzeit Regeltyp 16 liest (der Test der Beispiele prüft heute `convertThaana`).
- Erstquellen in Dhivehi lesen; Hilfeseite und `tests/golden.json` lesen.
