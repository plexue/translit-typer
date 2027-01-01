# IPA-Werte Kaschmiri arabisch (#235)

Stand: 2026-12-05. Status: Entwurf.

Bezug: Issue #235, Entscheidung H18 in `hilfedateien.md`. Auftrag des Nutzers (2026-12-05): aus `docs/help/daten` die Dateien unter `docs/urs-1.8.4/` für die Sprachen erzeugen, alle vier Sprachen gleichzeitig.

## Ist-Stand

- Daten: `docs/help/daten/ks.json` (Blob `5d5de50`), 57 Einträge (von Perplexity gezählt), alle Entwurf vom 2026-12-05. Vollständig gelesen am 2026-12-05.
- Zeichenliste: `ipa-kaschmiri-arabisch-zeichenliste.md`, aus der JSON-Datei übernommen, Werte unverändert.
- Quelle in der Datei: r12a (Kashmiri, Nastaliq). Nicht gelesen: die r12a-Seite, Wikipedia, Omniglot, Fandom, Eurphon.
- Der Generator `tools/build-help.js` liest die JSON-Datei, nicht diese Dateien.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| E1 | Wo stehen die Werte? | Eingabe des Generators bleibt `ks.json`; die Zeichenliste ist eine Abschrift davon | Annahme | 2026-12-05 |
| E2 | Status der Werte | Alle Einträge sind Entwurf (H18) | bestätigt | 2026-12-05 |
| E3 | Schreibweise | IPA in eckigen Klammern; mehrere getrennte Werte stehen nebeneinander | Annahme | 2026-12-05 |
| E4 | IPA bei abweichenden Quellen | Hauptwert nach r12a, Wert der Wikipedia dahinter: f [f] [pʰ], q [k] [q], gh [ɡ] [ɣ], t [t] [t̪], d [d] [d̪] und die entsprechenden Aspirierten und Lehnbuchstaben (Nutzer: „2. beides eintragen“ und „Passt alles“) | bestätigt | 2026-12-08 |
| E5 | Buchstabe für h | ہ U+06C1 nach r12a und Wikipedia (Nutzer: „1. Nutze den Code von r12a und Wikipedia“); der Code setzt heute ه U+0647, Issue #336 | bestätigt | 2026-12-08 |
| E6 | Konsonant [j] | ی mit der Eingabe `y` vor einem Vokal, sonst steht `y` für den Vokal [ɨ] (Nutzer: „3. … y sollte für dieses zeichen die eingabe sein“) | bestätigt | 2026-12-08 |
| E7 | Vokal o | Hauptzeile und, wie im Code, die zerlegte Form و + U+065A; ۆ U+06C6 (Wikipedia) steht als Variante in der Begründung (Nutzer: „Passt alles“) | bestätigt | 2026-12-08 |
| E8 | Zeichen, die das Schema nicht erzeugt | In der Zeichenliste als Zeilen 61 bis 65: Ziffern, Satzzeichen, Jazm bei -r und -j, ء, Gemination (Nutzer: „5. recherchiere. ergänzen?“ und „Passt alles“); ء und die Gemination sind Annahme | bestätigt | 2026-12-08 |
| E9 | Ziffern und Satzzeichen im Schema | Sollen umgesetzt werden (Nutzer: „Lesart 2 für Ziffern und Satzzeichen“), Issue #337; die Ziffernform legt ER-Z10 in docs/urs-allgemein/eingabe-regeln.md fest: erweiterte arabisch-indische Ziffern (U+06F0 bis U+06F9); eine ASCII-Ziffer ergibt die Schriftziffer, # davor die westliche | bestätigt | 2026-12-08 |
| E10 | Abweichung von `ks.json` | Die Zeichenliste weicht von der JSON-Datei ab (Zusatzzeilen, ہ, ی, Zweitwerte); die JSON-Datei ist nicht angepasst; Frage F7 | Annahme | 2026-12-08 |

## Offene Punkte

- Fragen F1 bis F6 in `ipa-kaschmiri-arabisch-fragen.md`.
- Zeichenliste und JSON-Datei können auseinanderlaufen (E1).
- Die Quelle ist nicht gelesen; die Werte sind von Perplexity nicht geprüft.
