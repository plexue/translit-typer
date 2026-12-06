# Makedonisch: Fragen und Widersprüche

Stand: 06.12.2026. Zu `makedonisch.md` und `makedonisch-zeichenliste.md`.

## Beantwortet

| Nr. | Frage | Antwort | Status | Datum |
|---|---|---|---|---|
| F0 | IPA-Quelle für Makedonisch. | Wikipedia en, Macedonian alphabet (K2). | bestätigt | 06.12.2026 |
| F1 | `q w x y` und deren Großschreibung: Keine gelesene Quelle nennt sie für Makedonisch. Gelten die Regeln von Montenegrinisch? | Ja (K5). | bestätigt | 06.12.2026 |
| F2 | `ḱ` und `ǵ`: Wikipedia schreibt `šeḱer` (шеќер). Sollen `ḱ` → ќ und `ǵ` → ѓ als zusätzliche Eingaben gelten? | Ja, beide (K6). | bestätigt | 06.12.2026 |
| F3 | Trenner `\` bei `gj`, `kj`, `dz`, `dž`, `lj`, `nj` wie bei Montenegrinisch? | Ja (K7). | bestätigt | 06.12.2026 |
| F4 | Großschreibung von `gj`, `kj`, `dz` (`Gj`, `GJ`, `gJ`) wie M9? | Ja: alle ergeben Ѓ, Ќ, Ѕ (K8). | bestätigt | 06.12.2026 |
| F5 | Gravis ѐ und ѝ: eigene Eingabe oder Verweis auf `akzent-slawisch.md`? | Nur Verweis (K9). | bestätigt | 06.12.2026 |
| F6 | Alias „Mazedonisch“ in der Suche und Beschriftung „Makedonisch“: Umsetzung in `script.js` und `src/00-cyrillic-basis.js`. | Im Code-Schritt nach dem Lesen der Dateien (K10). Umgesetzt in Commit `5ca269a`. Die Verweissuche (`git grep`) fand außer dem Label, dem Tooltip in `script.js` und dem Hilfetext in `index.html` keine Stellen in `README.md`, `NOTICE.md`, Tests und Code. | bestätigt | 06.12.2026 |
| F7 | IPA bei л: Wikipedia nennt /ɫ/ und /l/. Welcher Wert steht in der Tabelle? | Beide (K11). | bestätigt | 06.12.2026 |
| F8 | Der kyrillische Beispieltext von Omniglot enthält in der abgerufenen Fassung lateinische Buchstaben (a, e, o, x, T) statt kyrillischer. Die Beispiele der Zeichenliste stammen aus dem lateinischen Text und der Ausgabe des Schemas; nach Ersatz der Buchstaben ist die Ausgabe gleich dem Text. | Befund | Befund | 06.12.2026 |
| F9 | Hinweistext und App-Beispiele zu `mk`: nicht gelesen; `tests/golden.json` ist gelesen (Befund in `serbisch-fragen.md` F6). | Gelesen am 06.12.2026 (`src/36`, `37`, `38`, `39`, `39p`, `40-extra`, `40a`, `50a`): `mk` hat drei App-Beispiele ohne `q w x y`, `ǵ` und `ḱ`; der Hinweis nannte `ǵ`, `ḱ`, `q w x y` und den Trenner nicht. Entscheidung: Option B (K12), der Hinweistext wird erweitert, die App-Beispiele von `sr`, `bs` und `mk` bleiben unverändert. | Option bestätigt, Befund | 06.12.2026 |

## Offene Fragen

Keine.
