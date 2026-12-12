# Palochka: Groß-/Kleinschreibung (Version 1.8.8)

Stand: 2026-12-02. Status: Entwurf. Issue #170 (Meilenstein 1.8.8). Verschoben am 2026-12-05 von `docs/urs-1.8.5/`.

## Auftrag und Ist-Stand

Auftrag des Nutzers (2026-12-02): „B2 in Version 1.8.5“, ursprünglich Entscheidung B2 in `docs/urs-1.8.4/khinalug.md`. Das Issue #170 hat den Wortlaut des Nutzers: „Ergänze ein issue, dass jedes Alphabet mit Palochka eine Checkbox bekomme: Palochka Groß-Klein-Schreibung oder nur groß.“

Befund (2026-12-02): Der Beispieltext in #126 nutzt an allen 17 Stellen Ӏ (U+04C0), auch klein. Die Alxas-Tabelle der ru-Wikipedia unterscheidet Ӏ und ӏ („ГӀ гӏ“). Unicode nennt U+04CF als formalen Kleinbuchstaben und merkt an, dass das Zeichen in vielen kaukasischen Sprachen meist ohne Groß-/Kleinschreibung verwendet wird (Suchausschnitt). Im gelesenen Code (`src/33a-cyrillic-v65.js`, Blob `63ee41d`) steht die Taste `|` bei mehreren Schemata (u. a. `kjj`, `tkr`, `ddd`, `ani`, `ttt`) mit dem Zeichen „ӏ“; der Codepoint ist nicht geprüft. Gesamtliste aller Schemata mit Palochka: nicht erhoben.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| B2 | Codepoint und Schreibung der Palochka | Vorschlag: U+04C0 (Ӏ) für Großbuchstaben, U+04CF (ӏ) für Kleinbuchstaben | Entwurf | 2026-12-02 |
| B3 | Schalter je Alphabet mit Palochka | Ein Dropdown "Palochka" über den Varianten-Mechanismus (`variantTitle` und `variants` im Schema, `src/47l-variants.js`). Der erste Eintrag ist der Standard. Einträge: 1. "Groß- und Kleinschreibung" (Standard): Ӏ (U+04C0), wenn direkt danach ein Großbuchstabe folgt oder das Wortende eines komplett großgeschriebenen Wortes (wie Kabardinisch K18), sonst ӏ (U+04CF); Leerzeichen, Satzzeichen und Ziffern zählen nicht als Großbuchstabe. 2. "Nur groß": jede einzelne Palochka ergibt Ӏ (U+04C0). 3. "Nur klein": jede einzelne Palochka ergibt ӏ (U+04CF). Die Eingabetaste (zum Beispiel `|`, `'`, `j`) bestimmt jede Schrift in ihrer URS. Das Dropdown steht für alle Schriften mit Palochka bereit. Betroffene Schemata: Liste noch zu erheben | Standard, drei Einträge und Geltung für alle Schriften: bestätigt (Nutzer 2026-12-12); Bezeichnungen der Einträge: Annahme | 2026-12-12 |

## Offene Punkte

- Bezeichnungen der Dropdown-Einträge bestätigen (Annahme).
- Liste aller Schemata mit Palochka erheben.
- Verhalten der Engine bei Groß-/Kleinschreibung prüfen (nicht gelesen).
- Erledigt: #170 hat den Meilenstein 1.8.8 (Stand 2026-12-05); für neue Versionen gibt es keine `umfang.md`.
