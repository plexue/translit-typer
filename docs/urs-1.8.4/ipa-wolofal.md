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

## Offene Punkte

- Fragen F1 bis F5 in `ipa-wolofal-fragen.md`.
- Zeichenliste und JSON-Datei können auseinanderlaufen (E1).
- Die Quellen sind nicht gelesen; die Werte sind von Perplexity nicht geprüft.
