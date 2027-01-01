# IPA-Werte Uigurisch arabisch (#235)

Stand: 2026-12-05. Status: Entwurf.

Bezug: Issue #235, Entscheidung H18 in `hilfedateien.md`. Auftrag des Nutzers (2026-12-05): aus `docs/help/daten` die Dateien unter `docs/urs-1.8.4/` für die Sprachen erzeugen, alle vier Sprachen gleichzeitig.

## Ist-Stand

- Daten: `docs/help/daten/ugar.json` (Blob `ae1e26f`), 36 Einträge (von Perplexity gezählt), alle Entwurf vom 2026-12-05. Vollständig gelesen am 2026-12-05.
- Zeichenliste: `ipa-uigurisch-arabisch-zeichenliste.md`, aus der JSON-Datei übernommen, Werte unverändert.
- Quelle in der Datei: r12a (Uighur). Nicht gelesen: die r12a-Seite, Wikipedia, Omniglot, Fandom, Eurphon.
- Der Generator `tools/build-help.js` liest die JSON-Datei, nicht diese Dateien.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| E1 | Wo stehen die Werte? | Eingabe des Generators bleibt `ugar.json`; die Zeichenliste ist eine Abschrift davon | Annahme | 2026-12-05 |
| E2 | Status der Werte | Alle Einträge sind Entwurf (H18) | bestätigt | 2026-12-05 |
| E3 | Schreibweise | IPA in eckigen Klammern; mehrere getrennte Werte stehen nebeneinander | Annahme | 2026-12-05 |
| E4 | Zeile 35 der Zeichenliste: Satzzeichen | Das Schema erzeugt ، ؛ ؟ aus `,` `;` `?` | bestätigt | 2026-12-08 |
| E5 | Zeile 37 der Zeichenliste: Anführungszeichen | « » bleiben als Zeichen der Schrift ohne Eingabe im Schema | bestätigt | 2026-12-08 |
| E6 | Trenner bei Satzzeichen | `\,`, `\;` und `\?` ergeben `,`, `;` und `?`; der Backslash verschwindet. Gilt wie A10 in `docs/urs/arabisch/arabisch-schema.md` für alle arabischen Schemata. | bestätigt (Nutzer, Option A; zuvor am 2026-12-08 im Issue #346 vermerkt) | 2027-01-01 |
| E7 | Zeile 34 der Zeichenliste: Ziffern | Das Schema erzeugt die erweiterten arabisch-indischen Ziffern (U+06F0 bis U+06F9) aus `0` bis `9`, `#` davor ergibt die westliche Ziffer (ER-Z19). | bestätigt (Nutzer) | 2027-01-01 |

## Offene Punkte

- Fragen F1 bis F6 in `ipa-uigurisch-arabisch-fragen.md`.
- Zeichenliste und JSON-Datei können auseinanderlaufen (E1).
- Die Quelle ist nicht gelesen; die Werte sind von Perplexity nicht geprüft.
- Der Trenner `\` bei `,` `;` `?` ist entschieden (E6, A10 in `docs/urs/arabisch/arabisch-schema.md`); der Code von `ugar` setzt beides noch nicht um (Issue #346).
