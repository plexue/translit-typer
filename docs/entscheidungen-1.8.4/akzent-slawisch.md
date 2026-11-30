# Akzente bei slawischen kyrillischen Schriften, Entscheidungen Version 1.8.4

Stand: 2026-11-29. Status: Entwurf. Bestätigt ist Nr. E1 (Auftrag). Alle anderen Einträge sind Annahmen oder offen.
Auftrag des Nutzers (2026-11-29): „Als todo für Version 1.8.4: Akutakzent bei allen slawischen kyrillischen Schriften hinzufügen. Ausser bei Bulgarisch. Das bekommt den gravis aktuent. Jeweils als combining diacritical mark.“
Gelesen am 2026-11-29: `src/00-cyrillic-basis.js`, `src/04-cyrillic-more.js`, `src/30-historic-europe.js`, `src/32-cyrillic-kartvelian.js` und `src/33a-cyrillic-v65.js` (nur diese Dateien). Nicht gelesen: die übrigen Dateien in `src/`, die Eingabe-Engine, Hinweise, Beispiele, Schriftart und Tests.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E1 | Auftrag | Bei den slawischen kyrillischen Schriften kommt der Akut als Kombinationszeichen (U+0301) dazu; bei Bulgarisch ist es der Gravis (U+0300). Version 1.8.4 | bestätigt | 2026-11-29 |
| E2 | Schriftenliste | Annahme: Akut bei `ru`, `be`, `uk`, `rue`, `rsk`, `sr`, `cnr`, `mk`, `bs`; Gravis bei `bg`; ausgenommen `cu` (siehe `docs/entscheidungen-1.8.2/akzente-cu.md`) und `mol` (Moldauisch, rumänische Eingabe) | Annahme, nicht bestätigt | 2026-11-29 |
| E3 | Codepoints | Annahme: Akut U+0301 und Gravis U+0300 laut Unicode (nicht gegen die Zeichentabelle geprüft; die Zeichen müssen vor dem Bauen mit Python `unicodedata` kontrolliert werden) | Annahme, nicht bestätigt | 2026-11-29 |

## Fragen (vor dem Bauen vorlegen)

| Nr. | Frage | Vorschlag (nicht belegt) | Status |
|-----|-------|--------------------------|--------|
| F1 | Stimmt die Schriftenliste (E2)? | `SCHEMES` und `src/34-regions.js` auf weitere slawische kyrillische Schriften prüfen | offen |
| F2 | Eingabe: Wie wird das Zeichen getippt? | Die Taste darf keinen vorhandenen Eintrag ersetzen; `'` ist bei mehreren Schriften mit `ь` belegt (nicht für alle geprüft) | offen |
| F3 | Auf welche Buchstaben darf das Zeichen folgen? | Annahme: nur Vokale; bei `cnr` sind `ś` und `ź` schon als `с` oder `з` plus U+0301 belegt | offen |
| F4 | Normalisierung mit NFC | Prüfen, ob der Konverter normalisiert und ob zum Beispiel `и` plus U+0300 zu `ѝ` wird | offen |
| F5 | Schalter oder immer möglich? | Annahme: immer möglich, kein Schalter | offen |
| F6 | Schriftart | Prüfen, ob die Kombination ohne Kästchen erscheint | offen |
| F7 | Tests und `golden.json` | Bestehende Zeilen unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); neue Tests; `tests/property.test.js` weiter erfüllen | offen |
| F8 | Gleiche Eingabe wie bei `cu` (1.8.2)? | Annahme: ja, damit die Bedienung einheitlich ist; erst nach A2 in `akzente-cu.md` entscheiden | offen |

## Offene Punkte

- Die offenen Punkte dieser Version stehen in `TODO-1.8.4.md`.
