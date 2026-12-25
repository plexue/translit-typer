# IPA-Werte Hausa Ajami (#235)

Stand: 2026-12-05. Status: Entwurf.

Bezug: Issue #235, Entscheidung H18 in `hilfedateien.md`. Auftrag des Nutzers (2026-12-05): aus `docs/help/daten` die Dateien unter `docs/urs-1.8.4/` für die Sprachen erzeugen, alle vier Sprachen gleichzeitig.

## Ist-Stand

- Daten: `docs/help/daten/hau.json` (Blob `f3994a9`), 32 Einträge (von Perplexity gezählt), alle Entwurf vom 2026-12-05. Vollständig gelesen am 2026-12-05.
- Zeichenliste: `ipa-hausa-ajami-zeichenliste.md`, aus der JSON-Datei übernommen, Werte unverändert.
- Quelle in der Datei: r12a (Hausa). Nicht gelesen: die r12a-Seite, Wikipedia, Omniglot, Fandom, Eurphon.
- Der Generator `tools/build-help.js` liest die JSON-Datei, nicht diese Dateien.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| E1 | Wo stehen die Werte? | Eingabe des Generators bleibt `hau.json`; die Zeichenliste ist eine Abschrift davon | Annahme | 2026-12-05 |
| E2 | Status der Werte | Alle Einträge sind Entwurf (H18) | bestätigt | 2026-12-05 |
| E3 | Schreibweise | IPA in eckigen Klammern; `~` trennt Varianten innerhalb eines Werts; mehrere getrennte Werte stehen nebeneinander | Annahme | 2026-12-05 |

## Offene Punkte

- Fragen F1 bis F6 in `ipa-hausa-ajami-fragen.md`.
- Zeichenliste und JSON-Datei können auseinanderlaufen (E1).
- Die Quellen sind nicht gelesen; die Werte sind von Perplexity nicht geprüft.
