# IPA-Werte Uigurisch arabisch (#235)

Stand: 2027-01-02. Status: je Eintrag.

Bezug: Issue #235.

## Ist-Stand

- Die Zuordnungen, Beispiele und zeilenweisen Statusangaben stehen in `ipa-uigurisch-arabisch-zeichenliste.md`.
- Offene fachliche Fragen stehen in `ipa-uigurisch-arabisch-fragen.md`.
- Quellenkonventionen, abweichende Quellenwerte und Einschränkungen der Quellenprüfung sind in der Zeichenliste dokumentiert. Die Beispiele stammen aus dem dort beschriebenen Nachbau, nicht aus einem ausgeführten Engine-Test.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| E1 | Maßgebliche Quelle | Die URS ist die Quelle für Zeichenzuordnung, IPA und Hinweise. Hilfeseite und Schema werden daraus abgeleitet. Bei Abweichungen gilt `docs/urs-allgemein/hilfe-und-schema.md`, HS-W1 und HS-W4. | bestätigt (Projektanweisung; HS-W1 und HS-W4) | 2027-01-02 |
| E2 | Status der Werte | Es gilt der Status der jeweiligen Zeile in der Zeichenliste. | bestätigt (Nutzer) | 2027-01-02 |
| E3 | Schreibweise | IPA in eckigen Klammern; mehrere getrennte Werte stehen nebeneinander | Annahme | 2026-12-05 |
| E4 | Zeile 35 der Zeichenliste: Satzzeichen | Das Schema erzeugt ، ؛ ؟ aus `,` `;` `?` | bestätigt | 2026-12-08 |
| E5 | Zeile 37 der Zeichenliste: Anführungszeichen | « » bleiben als Zeichen der Schrift ohne Eingabe im Schema | bestätigt | 2026-12-08 |
| E6 | Trenner bei Satzzeichen | `\,`, `\;` und `\?` ergeben `,`, `;` und `?`; der Backslash verschwindet. Gilt wie A10 in `docs/urs/arabisch/arabisch-schema.md` für alle arabischen Schemata. | bestätigt (Nutzer, Option A; zuvor am 2026-12-08 im Issue #346 vermerkt) | 2027-01-01 |
| E7 | Zeile 34 der Zeichenliste: Ziffern | Das Schema erzeugt die erweiterten arabisch-indischen Ziffern (U+06F0 bis U+06F9) aus `0` bis `9`, `#` davor ergibt die westliche Ziffer (ER-Z19). | bestätigt (Nutzer) | 2027-01-01 |

## Offene Punkte

- Fragen F1 bis F6 in `ipa-uigurisch-arabisch-fragen.md`.
- Einschränkungen der Quellenprüfung: Abschnitt „Quellen“ in `ipa-uigurisch-arabisch-zeichenliste.md`.
