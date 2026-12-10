# Thai, Eingabe Paiboon (Stand 2026-12-09, Entwurf)

Issue #366, Meilenstein 1.8.7. Die Rota-Belegung (`th`, "Thai (Rota, QWERTY Farang)") bleibt unverändert. Die Paiboon-Eingabe ist zusätzlich. Zeichen: thai-zeichenliste.md. Offene Fragen: thai-fragen.md.

## Ist-Stand
Prototyp außerhalb des Repositorys (Node, nicht im Browser getestet): Silbenregeln, optionale Töne, Messskripte. Nichts davon ist im Repository.

## Entscheidungen
| Nr. | Entscheidung | Datum | Status |
|---|---|---|---|
| E1 | Silbentrenner ist `-` (nicht `\`). | 2026-12-09 | bestätigt |
| E2 | Kurzes `ɔ` in geschlossener Silbe ergibt ◌อ, mit `#` ◌็อ. Bei gesetztem Tonzeichen entfällt ็. | 2026-12-09 | bestätigt |
| E3 | Standardnamen `ʉai`, `iao`, `uai`; `ʉʉai`, `iiao`, `uuai` gleichwertig; `əi` und `əəi` ergeben beide เ◌ย. | 2026-12-09 | bestätigt |
| E4 | `ɛo` und `ɛɛo` ergeben beide แ◌ว. แ◌็ว entfällt, bis ein Wort sie belegt. | 2026-12-09 | bestätigt |
| E5 | Auslaute `l` (ล, `#` ฬ), `f` (ฟ), `ch` (ช, `#` ฉ, ฌ), `s` (ส, `#` ซ ศ ษ). `l` klingend, `f`, `ch`, `s` hart. Vor `l`, `f`, `ch` entfällt ็. | 2026-12-09 | bestätigt |
| E6 | Groß- und Kleinschreibung am Silbenanfang ist optional. Kleinschreibung trifft keine Aussage (erster Buchstabe der Tabelle oder `#`). Ein Großbuchstabe wählt die hohe Klasse, bei tiefen Sonoranten mit ห davor. Er wirkt nur, wo es zum Anlaut eine hohe Variante gibt (k, ch, p, s, t, f, h und die tiefen Sonoranten); bei g, j, b, bp, d, dt bleibt er wirkungslos. | 2026-12-09 | bestätigt |
| E7 | Der Großbuchstabe wirkt je Silbe; ein Treffer muss in allen Silben passen. Ein Großbuchstabe mitten in einer Silbe zählt wie ein Kleinbuchstabe. Bleibt nach dem Filter kein Treffer, laufen die Silbenregeln für das ganze Wort; die Großbuchstaben wirken dort weiter. | 2026-12-09 | bestätigt |

## Annahmen (nicht bestätigt)
- A1: Durchzählen mit `#`, Reihenfolge der Zeichenliste.
- A2: entfällt, siehe E6.
- A3: Tonzeichen optional: `` ` `` tief, `^` fallend, `'` hoch, `~` steigend; mittlerer Ton unmarkiert; Akzentformen wie `mâi` werden erkannt.
- A4: `y##` wählt อย (อย่า, อยู่, อยาก).
- A5: `ɔi` ergibt ◌อย (Zeichenliste bisher ◌็อย).
- A6: Unbekannte Zeichen bleiben unverändert.

## Wörterbuch, Stufe 2 (Entwurf)
| Nr. | Entwurf |
|---|---|
| W1 | Quelle: englisches Wiktionary über kaikki.org, Feld Paiboon. |
| W2 | Schlüssel: Paiboon in Kleinbuchstaben, Silben mit `-`, ohne Bindestrich am Rand; einmal mit, einmal ohne Ton. |
| W3 | Wörter mit `#` werden nicht nachgeschlagen. Großbuchstaben filtern die Treffer nach Klasse (E6, E7). |
| W4 | Mehrere Treffer: Hauptwort vor Variante, danach weitere Rangfolge offen (thai-fragen.md). |
| W5 | Ohne Treffer gelten die Silbenregeln. |
| W6 | Eigene Datei außerhalb von `src/`, eigene Lizenzdatei, Eintrag in NOTICE.md. Wiktionary-Text steht unter CC BY-SA 4.0 und GFDL. |
| W7 | Erzeugung durch ein Skript unter `tools/`. |
| W8 | Schreibvarianten und veraltete Formen bleiben im Wörterbuch, stehen aber hinter dem Hauptwort. |
| W9 | Die Datei enthält je Silbe die Klasse des Anlauts, abgeleitet aus der Thai-Schreibung beim Erzeugen. |

## Messwerte (Stand 2026-12-09, 21.085 JSONL-Zeilen, 18.589 geprüfte Paiboon-Wortpaare)
- Silbenregeln allein: 8.026 exakt (43,2 %); 17 Paare mit fehlenden Vokalen.
- Schlüssel mit Ton: 91,8 % der Wort-Schlüssel-Paare eindeutig (16.895/18.412); ohne Ton: 82,6 % (15.072/18.253). Wörter mit mehreren Aussprachen: 1.064/17.267.
- Varianten: 17.352 Wörter mit Paiboon; 720 Schreibvarianten, 263 veraltet oder selten, 43 Einzelbuchstaben. Ohne Varianten sind 95,3 % (mit Ton) bzw. 85,7 % (ohne Ton) eindeutig.
