# Arbeitsstand Version 1.8.4 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.4. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` abgeglichen; `TODO.md` zeigt nur den Verweis.

Stand: 30.11.2026. Status: Entwurf; die Fragen F1 bis F5, F7 und F8 sind am 30.11.2026 beantwortet (`docs/entscheidungen-1.8.4/akzent-slawisch.md`), F6 ist offen. Auftrag des Nutzers am 29.11.2026 (bestätigt): „Als todo für Version 1.8.4: Akutakzent bei allen slawischen kyrillischen Schriften hinzufügen. Ausser bei Bulgarisch. Das bekommt den gravis aktuent. Jeweils als combining diacritical mark.“ Entscheidungsdatei: `docs/entscheidungen-1.8.4/akzent-slawisch.md`.

## Ziel

- Bei den slawischen kyrillischen Schriften lässt sich ein Betonungszeichen als Kombinationszeichen (Combining Diacritical Mark) eingeben: Akut (U+0301).
- Bei Bulgarisch ist das Zeichen der Gravis (U+0300).
- Eingabe (F8, E10): Akut mit `´` (U+00B4), bei Bulgarisch Gravis mit dem Backtick; kein NFC (F4), immer an (F5).

## Umfang (bestätigt am 30.11.2026, F1)

Die Liste der betroffenen Schriften ist bestätigt, aber noch nicht gegen die Schemata in `src/` vollständig geprüft (gelesen am 29.11.2026: `src/00-cyrillic-basis.js`, `src/04-cyrillic-more.js`, `src/30-historic-europe.js`, `src/32-cyrillic-kartvelian.js` und `src/33a-cyrillic-v65.js`; nicht gelesen sind die anderen Dateien in `src/`, die Eingabe-Engine, Hinweise, Beispiele und Tests).

| Zeichen | Schriften (IDs) |
|---|---|
| Akut U+0301 | `ru`, `be`, `uk`, `rue`, `rsk`, `sr`, `cnr`, `mk`, `bs` |
| Gravis U+0300 | `bg` |
| Nicht Teil dieses Plans | `cu` (eigener Plan in `TODO-1.8.2.md`), `mol` (Moldauisch mit rumänischer Eingabe, keine slawische Sprache), alle nichtslawischen kyrillischen Schriften |

## Fragen und Antworten (Einzelheiten in der Entscheidungsdatei)

- [x] F1 Schriftenliste: Die Liste oben gilt (E2). Abgleich mit `src/34-regions.js` und `SCHEMES` offen.
- [x] F2 Eingabe: Eine gemeinsame Taste in allen Schriften (E4); die Tasten stehen bei F8.
- [x] F3 Basisbuchstaben: Jeder Buchstabe; die Kollision bei `cnr` (`ś`, `ź`) wird nicht behandelt (E5).
- [x] F4 Normalisierung: Kein NFC, Buchstabe und Zeichen bleiben getrennt (E6); auch bei `cu`.
- [x] F5 Schalter: Immer an, kein Schalter (E7).
- [ ] F6 Schriftart: Der Nutzer prüft die Darstellung bis Version 1.8.8 (E8).
- [x] F7 Tests und `golden.json`: Neue Fallzeilen, bestehende Zeilen unverändert, `tests/property.test.js` gilt weiter (E9); Anzahl der Fallzeilen offen.
- [x] F8 Verhältnis zu 1.8.2: Nicht dieselbe Eingabe wie bei `cu`; Akut `´`, bei `bg` Gravis mit dem Backtick (E10).

## Offene Punkte

- F6 prüfen (Nutzer, bis Version 1.8.8).
- Anzahl der neuen Fallzeilen je Schrift in `tests/golden.json` festlegen (E9).
- Prüfen, ob `´` und der Backtick in den Tabellen der Schriften aus E2 frei sind, wie sie auf der deutschen Tastatur ankommen (Tottasten) und wie sie sich im Markdown-Modus verhalten (E10, nicht geprüft).
- Schriftenliste gegen `SCHEMES` und `src/34-regions.js` abgleichen (E2).
- Zuerst die Entscheidungsdatei ändern, dann den Code.
- Nicht von Muttersprachlern geprüft: Kennzeichnung im Hinweis, wo zutreffend.
- Versionsnummer auf der Webseite anpassen (Annahme: die auf der Eingabeseite angezeigte Versionsnummer wird auf 1.8.4 gesetzt; Fundstelle in `index.html`, `src/` und `sw.js` nicht gelesen; Status: Annahme, Auftrag des Nutzers am 30.11.2026).
