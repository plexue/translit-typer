# Akzente bei slawischen kyrillischen Schriften, Entscheidungen Version 1.8.4

Stand: 2026-11-30. Status: Entwurf. Bestätigt sind E1 bis E7, E9 und E10. Die Darstellung (F6, E8) ist offen.
Auftrag des Nutzers (2026-11-29): „Als todo für Version 1.8.4: Akutakzent bei allen slawischen kyrillischen Schriften hinzufügen. Ausser bei Bulgarisch. Das bekommt den gravis aktuent. Jeweils als combining diacritical mark.“
Antworten des Nutzers (2026-11-30): Zu F1: „f1 ja“. Zu F2: „f2 ja, gilt“ (Lesart: eine gemeinsame Taste in allen Schriften; die Taste steht in E10). Zu F3: „die mögliche kollision ignorieren wir. Die tritt eigentlich nnicht auf. Abschließend geklärt.“ und „f3 ja“ (Antwort auf die Lesart „jeder Buchstabe, Kollision nicht behandelt“). Zu F4: „nicht zusammenführen. Akut: das ist korrekt.“ und „auch bei cu getrennt.“ Zu F5: „immer an“. Zu F6: „teste ich bis version 1.8.8“. Zu F7: „ok“. Zu F8: „´“, dann „lesart b. bei bg `“ (Antwort auf die Wahl zwischen a und b, siehe E10). Zu E3: „E3 bestätigen und weitermachen“ (Antwort auf den Bericht über den Abgleich der Codepoints).
Gelesen am 2026-11-29: `src/00-cyrillic-basis.js`, `src/04-cyrillic-more.js`, `src/30-historic-europe.js`, `src/32-cyrillic-kartvelian.js` und `src/33a-cyrillic-v65.js` (nur diese Dateien). Nicht gelesen: die übrigen Dateien in `src/`, die Eingabe-Engine, Hinweise, Beispiele, Schriftart und Tests.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E1 | Auftrag | Bei den slawischen kyrillischen Schriften kommt der Akut als Kombinationszeichen (U+0301) dazu; bei Bulgarisch ist es der Gravis (U+0300). Version 1.8.4 | bestätigt | 2026-11-29 |
| E2 | Schriftenliste (F1) | Akut bei `ru`, `be`, `uk`, `rue`, `rsk`, `sr`, `cnr`, `mk`, `bs`; Gravis bei `bg`; ausgenommen `cu` (siehe `docs/entscheidungen-1.8.2/akzente-cu.md`) und `mol` (Moldauisch, rumänische Eingabe). Nicht geprüft: ob `SCHEMES` und `src/34-regions.js` weitere slawische kyrillische Schriften enthalten | bestätigt (Liste), Abgleich mit `src/` offen | 2026-11-30 |
| E3 | Codepoints | Akut U+0301 und Gravis U+0300. Am 2026-11-30 geprüft: In der Zeichentabelle „Combining Diacritical Marks“ von Unicode (Version 18.0, `unicode.org/charts/PDF/U0300.pdf`) ist U+0300 COMBINING GRAVE ACCENT und U+0301 COMBINING ACUTE ACCENT. Python `unicodedata` (Unicode-Datenbank 15.0.0) nennt dieselben Namen, Kategorie `Mn`, Kombinationsklasse 230. Die Zeichen U+00B4 (ACUTE ACCENT) und U+0060 (GRAVE ACCENT) sind Kategorie `Sk` und kombinieren nicht. Die Zeichen U+0340 und U+0341 sind laut Zeichentabelle gleichwertig zu U+0300 und U+0301, ihre Verwendung wird dort nicht empfohlen. Die Versionen der Quellen unterscheiden sich (18.0 und 15.0.0); für diese zwei Zeichen ist dazu nichts belegt (Annahme: keine Folge) | bestätigt | 2026-11-29 (bestätigt 2026-11-30) |
| E4 | Eine Taste für alle Schriften (F2) | Das Zeichen wird in allen Schriften aus E2 mit derselben Taste getippt (eine Taste für den Akut, eine für den Gravis); welche Tasten, steht in E10. Lesart der Antwort „ja, gilt“ (nicht ausdrücklich bestätigt) | bestätigt, Lesart Annahme | 2026-11-30 |
| E5 | Basisbuchstaben (F3) | Das Zeichen darf auf jeden Buchstaben folgen, nicht nur auf Vokale. Die mögliche Kollision bei `cnr` (`ś` und `ź` stehen in der Tabelle schon als `с` oder `з` plus U+0301) wird nicht behandelt; nach Angabe des Nutzers tritt sie nicht auf. Abschließend geklärt | bestätigt | 2026-11-30 |
| E6 | Normalisierung (F4) | Kein NFC: Buchstabe und Kombinationszeichen bleiben getrennt. Prüfung mit Python `unicodedata` (Unicode-Datenbank 15.0.0) über den ganzen Bereich U+0400 bis U+052F: Mit Akut (U+0301) haben nur `г` und `к` (je Groß- und Kleinbuchstabe) ein vorgefertigtes Zeichen (`ѓ`, `ќ`), mit Gravis (U+0300) nur `и` und `е` (`ѝ` U+045D, `ѐ` U+0450). Folge: Bei `bg` bleibt `и` plus U+0300 getrennt und wird nicht zu `ѝ`. Der Nutzer will dasselbe auch bei `cu` („auch bei cu getrennt“); die Änderung von E20 und E30 in `docs/entscheidungen-1.8.2/` ist in dieser Datei nicht eingetragen (siehe E42 in `docs/entscheidungen-1.8.2/akzente-cu.md`) | bestätigt | 2026-11-30 |
| E7 | Schalter (F5) | Immer an, kein Schalter (wie bei `cu`, E19). Normale Zeichen, die mit der Taste kollidieren, schützt `\` (Annahme, mit den neuen Tasten nicht getestet) | bestätigt | 2026-11-30 |
| E8 | Schriftart (F6) | Der Nutzer prüft die Darstellung (Buchstabe plus Kombinationszeichen ohne Kästchen) bis Version 1.8.8. Welche Familie die Schriften nutzen, ist nicht gelesen | offen (Nutzer, bis Version 1.8.8) | 2026-11-30 |
| E9 | Tests (F7) | Neue Fallzeilen in `tests/golden.json`; bestehende Zeilen bleiben unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); die Prüfungen in `tests/property.test.js` gelten weiter. Die Anzahl der Fallzeilen je Schrift ist nicht festgelegt. Die Änderung von Tests braucht beim Bauen eine eigene Bestätigung | bestätigt, Anzahl offen | 2026-11-30 |
| E10 | Eingabe (F8) | Wahl b: In den Schriften aus E2 gilt für den Akut die Taste `´` (U+00B4), bei `bg` für den Gravis der Backtick. Das unterscheidet sich von `cu` (dort `/` und `<`, `docs/entscheidungen-1.8.2/akzente-cu-e01-e10.md`, E10). Zur Wahl standen a (`´` zusätzlich als Alias, daneben dieselben Kürzel wie bei `cu`) und b (`´` statt der Kürzel von `cu`, nur in 1.8.4). Risiken, nicht geprüft: `´` und der Backtick sind auf deutschen Tastaturen Tottasten (laut `akzente-cu-e01-e10.md`, E9 und E10, aus Suchauszügen; das Eingabefeld könnte `´` und den folgenden Buchstaben zu einem Zeichen wie `é` verschmelzen); ob die Zeichen in den Tabellen der Schriften aus E2 als Schlüssel frei sind (nicht gelesen); Verhalten im Markdown-Modus | bestätigt, Risiken offen | 2026-11-30 |

## Fragen (vor dem Bauen vorlegen)

| Nr. | Frage | Vorschlag (nicht belegt) | Status |
|-----|-------|--------------------------|--------|
| F1 | Stimmt die Schriftenliste (E2)? | `SCHEMES` und `src/34-regions.js` auf weitere slawische kyrillische Schriften prüfen | beantwortet (E2), Abgleich offen |
| F2 | Eingabe: Wie wird das Zeichen getippt? | Die Taste darf keinen vorhandenen Eintrag ersetzen; `'` ist bei mehreren Schriften mit `ь` belegt (nicht für alle geprüft) | beantwortet (E4), Taste in E10 |
| F3 | Auf welche Buchstaben darf das Zeichen folgen? | Annahme: nur Vokale; bei `cnr` sind `ś` und `ź` schon als `с` oder `з` plus U+0301 belegt | beantwortet (E5): jeder Buchstabe |
| F4 | Normalisierung mit NFC | Prüfen, ob der Konverter normalisiert und ob zum Beispiel `и` plus U+0300 zu `ѝ` wird | beantwortet (E6): kein NFC |
| F5 | Schalter oder immer möglich? | Annahme: immer möglich, kein Schalter | beantwortet (E7) |
| F6 | Schriftart | Prüfen, ob die Kombination ohne Kästchen erscheint | offen (E8, Nutzer bis 1.8.8) |
| F7 | Tests und `golden.json` | Bestehende Zeilen unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); neue Tests; `tests/property.test.js` weiter erfüllen | beantwortet (E9), Anzahl offen |
| F8 | Gleiche Eingabe wie bei `cu` (1.8.2)? | Annahme: ja, damit die Bedienung einheitlich ist | beantwortet (E10): nein, `´` und Backtick |

## Offene Punkte

- Die offenen Punkte dieser Version stehen in `TODO-1.8.4.md`.
