# Gotisch: Fragen

Stand: 2026-12-19. Status: Entwurf. Issue: #666. Thema: `docs/urs/gotisch/gotisch.md`.

Die Fragen sind Vorschläge von Perplexity. Quellen nicht gelesen; die Optionen sind ungeprüft. Wo der Code eine Frage schon beantwortet, steht der heutige Stand als "Code heute" in der Spalte Optionen; entschieden ist damit nichts.

| Nr. | Frage | Optionen | Status | Datum |
|---|---|---|---|---|
| GO-F1 | Welche Eingabeumschrift gilt? | A: `þ` und `ƕ` sowie die Digraphe `th` und `hw` (Code heute). Beispiele: `thiuth` ergibt 𐌸𐌹𐌿𐌸; `hwar` ergibt 𐍈𐌰𐍂; `t+h` ergibt 𐍄𐌷 (Annahme). B: nur `þ` und `ƕ` (Wiktionary: Rohumschrift mit þ und ƕ, wegen möglicher Mehrdeutigkeit mit 𐍄𐌷 und 𐌷𐍅). Beispiele: `þiuþ` ergibt 𐌸𐌹𐌿𐌸; `ƕar` ergibt 𐍈𐌰𐍂; `thiuth` ergibt 𐍄𐌷𐌹𐌿𐍄𐌷 (Annahme). C: wie A, Digraphe nur mit Schalter (Annahme). Quellen der Wörter: Wikipedia "Gothic alphabet" (þiuþ, mit Fragezeichen), Wiktionary "Appendix:Gothic script" (ƕar, hwar). | bestätigt (Nutzer, Option A, 2026-12-19); Eintrag: `gotisch.md` GO-E2 | 2026-12-19 |
| GO-F2 | Wie werden Zahlzeichen behandelt? | Ja, als Buchstabenzahlen; nein; später. Code heute: nicht in der Tabelle. | Ist-Stand im Code | 2026-12-19 |
| GO-F3 | Wie werden Satzzeichen und Worttrenner behandelt? | Feste Zeichen der Schrift; Zeichen des Eingabetextes bleiben. Code heute: nicht in der Tabelle. | Ist-Stand im Code | 2026-12-19 |
| GO-F4 | Gibt es eine passende Schriftart? | Noto Sans Gothic (Google Fonts, 40 Glyphen) ist vorhanden. Offen: Abdeckung des kombinierenden Tremas (U+0308) und Einbindung (selbst hosten oder Google Fonts). | offen | 2026-12-19 |
| GO-F5 | Was geschieht mit 𐍁 (90) und 𐍊 (900)? | Das Schema erzeugt sie nicht (Zeichenliste: Eingabe "-"); eigene Eingabe; nur als Teil der Zahlzeichen (GO-F2). Code heute: nicht in der Tabelle. | offen | 2026-12-19 |
| GO-F6 | Wie wird das Trema auf 𐌹 (ï) eingegeben? | `ï` ergibt 𐌹 mit U+0308; gar nicht. Code heute: nicht in der Tabelle. Annahme der Optionen. | offen | 2026-12-19 |
| GO-F7 | Wie werden Längen und Akzente der Umschrift behandelt (ā, ē, ū, ō; aí, aú)? | Unterschiedslos wie a, e, u, o; eigene Eingaben; nur ē und ō. Wiktionary schreibt die Längen in der Seite "Gothic transliteration" und lässt sie im Appendix weg. Code heute: nur a, e, u, o. | offen | 2026-12-19 |
