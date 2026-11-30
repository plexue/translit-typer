# Arbeitsstand Version 1.8.4 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.8.4. Sie wird nach jeder Runde beantworteter Fragen aktualisiert und vor dem Build mit `TODO.md` abgeglichen; `TODO.md` zeigt nur den Verweis.

Stand: 29.11.2026. Status: Entwurf. Auftrag des Nutzers am 29.11.2026 (bestätigt): „Als todo für Version 1.8.4: Akutakzent bei allen slawischen kyrillischen Schriften hinzufügen. Ausser bei Bulgarisch. Das bekommt den gravis aktuent. Jeweils als combining diacritical mark.“ Entscheidungsdatei: `docs/entscheidungen-1.8.4/akzent-slawisch.md`.

## Ziel

- Bei den slawischen kyrillischen Schriften lässt sich ein Betonungszeichen als Kombinationszeichen (Combining Diacritical Mark) eingeben: Akut (U+0301).
- Bei Bulgarisch ist das Zeichen der Gravis (U+0300).

## Umfang (Annahme, nicht bestätigt)

Die Liste der betroffenen Schriften ist eine Annahme und noch nicht gegen die Schemata in `src/` vollständig geprüft (gelesen am 29.11.2026: `src/00-cyrillic-basis.js`, `src/04-cyrillic-more.js`, `src/30-historic-europe.js`, `src/32-cyrillic-kartvelian.js` und `src/33a-cyrillic-v65.js`; nicht gelesen sind die anderen Dateien in `src/`, die Eingabe-Engine, Hinweise, Beispiele und Tests).

| Zeichen | Schriften (IDs) |
|---|---|
| Akut U+0301 | `ru`, `be`, `uk`, `rue`, `rsk`, `sr`, `cnr`, `mk`, `bs` |
| Gravis U+0300 | `bg` |
| Nicht Teil dieses Plans | `cu` (eigener Plan in `TODO-1.8.2.md`), `mol` (Moldauisch mit rumänischer Eingabe, keine slawische Sprache), alle nichtslawischen kyrillischen Schriften |

## Fragen für die Entscheidungsdatei (vor dem Bauen vorlegen)

- [ ] F1 Schriftenliste: Stimmt die Liste oben? Prüfen, ob weitere slawische kyrillische Schriften im Projekt stehen (Quelle: `src/34-regions.js` und `SCHEMES`).
- [ ] F2 Eingabe: Wie wird das Zeichen getippt? Die Taste darf keinen vorhandenen Eintrag ersetzen; bei `ru`, `be`, `uk`, `bg` und weiteren ist `'` mit `ь` belegt (nicht für alle Schriften geprüft). Gleiche Taste für alle Schriften oder je Schrift?
- [ ] F3 Basisbuchstaben: Nur Vokale oder jeder Buchstabe? Bei `cnr` stehen `ś` und `ź` schon als `с` und `з` plus U+0301 in der Tabelle; das ist ein Buchstabe und kein Betonungszeichen.
- [ ] F4 Normalisierung: Ob der Konverter die Eingabe mit NFC normalisiert, ist nicht geprüft. NFC setzt manche Folgen zu einem Zeichen zusammen (zum Beispiel `и` plus U+0300 zu `ѝ`, `е` plus U+0300 zu `ѐ`; nicht geprüft). Das würde das Bulgarische betreffen. Prüfen und entscheiden.
- [ ] F5 Schalter oder immer möglich? Annahme: immer möglich, kein Schalter.
- [ ] F6 Schriftart: Werden Buchstabe plus Kombinationszeichen ohne Kästchen dargestellt? Prüfen, welche Familie die Schriften nutzen.
- [ ] F7 Tests und `golden.json`: Bestehende Zeilen bleiben unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); neue Tests je Schrift; die Prüfungen in `tests/property.test.js` gelten weiter oder werden ausdrücklich angepasst.
- [ ] F8 Verhältnis zu 1.8.2: `cu` bekommt dort eigene Akzentregeln (Gruppe 1 und 2). Soll die Eingabe in beiden Plänen dieselbe sein? Offen.

## Offene Punkte

- Fragen F1 bis F8 beantworten.
- Zuerst die Entscheidungsdatei ändern, dann den Code.
- Nicht von Muttersprachlern geprüft: Kennzeichnung im Hinweis, wo zutreffend.
