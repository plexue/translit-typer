# IPA-Werte Wolofal (#235)

Stand: 2026-12-05. Status: Entwurf.

Bezug: Issue #235, Entscheidung H18 in `hilfedateien.md` (Muster Wolofal). Auftrag des Nutzers (2026-12-05): aus `docs/help/daten` die Dateien unter `docs/urs-1.8.4/` für die Sprachen erzeugen, alle vier Sprachen gleichzeitig.

## Ist-Stand

- Daten: `docs/help/daten/wol.json` (Blob `88eb2cb`), 30 Einträge (von Perplexity gezählt), alle Entwurf vom 2026-12-05. Vollständig gelesen am 2026-12-05.
- Zeichenliste: `ipa-wolofal-zeichenliste.md`, aus der JSON-Datei übernommen, Werte unverändert.
- Quellen in der Datei: Wikipedia (Wolofal alphabet), Wikipedia (Wolof language), r12a (Wolofal). Nicht gelesen: diese drei Seiten, Omniglot, Fandom, Eurphon.
- Die Quellen weichen bei f, x und a voneinander ab (siehe Fragen); beide Werte stehen auf der Hilfeseite mit hochgestellten Zahlen (H18).
- Der Generator `tools/build-help.js` liest die JSON-Datei, nicht diese Dateien.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| E1 | Wo stehen die Werte? | Eingabe des Generators bleibt `wol.json`; die Zeichenliste ist eine Abschrift davon | Annahme | 2026-12-05 |
| E2 | Status der Werte | Alle Einträge sind Entwurf (H18) | bestätigt | 2026-12-05 |
| E3 | Abweichende Quellen | Beide Werte stehen mit Quellenverweis (H18, Beispiele a und f) | bestätigt | 2026-12-05 |
| E4 | Schreibweise | IPA in eckigen Klammern; mehrere Werte nebeneinander, jeder mit seinen Quellen | Annahme | 2026-12-05 |
| E5 | Mehrere IPA-Werte bei f, x, a und à | Beide Werte, Hauptwert vorn nach r12a; Hinweis in der Begründung (Nutzer: „1 nimm beide und weis darauf hin“) | bestätigt | 2026-12-08 |
| E6 | Lehnwortbuchstaben und veraltete Zeichen | In die Zeichenliste aufgenommen, Zeilen 38 bis 57 (Nutzer: „1. Ergänze die Zeichen.“) | bestätigt | 2026-12-08 |
| E7 | Hilfszeichen und Nummern | IPA „-“ ohne Lautwert; eine Tabelle mit durchlaufenden Nummern, Abschnitte in der Reihenfolge Konsonanten, Vokalzeichen, Hilfszeichen, Lehnwortbuchstaben, veraltete Zeichen (Nutzer: „Wie bei uighurisch.“); Z9 in `urs-zeichentabellen.md` (bestätigt, 2026-12-08) | bestätigt | 2026-12-08 |
| E8 | Vornasalierung am Wortende, àà | Issue #334 (Code und Test weichen von den Quellen ab). Die Beispiele `mbind` und `sant` stehen nicht in der Liste. Seit 2026-12-08 sind wp-wolofal, wp-wolof und r12a-wolof vollständig gelesen; die Angabe „Nicht gelesen“ im Ist-Stand ist überholt | Annahme | 2026-12-08 |

## Offene Punkte

- Fragen F1 bis F5 in `ipa-wolofal-fragen.md`.
- Zeichenliste und JSON-Datei können auseinanderlaufen (E1).
- Die Quellen sind nicht gelesen; die Werte sind von Perplexity nicht geprüft.
