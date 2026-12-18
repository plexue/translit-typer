# Kurmandschi (Kyrillisch), Fragen

Stand: 2026-12-12. Status: Entwurf. Issue: #459. Quellenlage: siehe `kurmandschi-kyrillisch.md`, Abschnitt Quellen (Lesestand). Die Fragen sind vorläufig.

| Nr. | Frage | Vorschlag | Status |
|---|---|---|---|
| F1 | `u` ergibt у, in der Quelle ist у aber Û (lang) und Ӧ ist U. Soll `u` ӧ und `û` у ergeben? | `u` ergibt ӧ, `û` ergibt у (E10) | bestätigt (E10, 2026-12-12) |
| F2 | `j` ergibt й, in der Quelle ist Ж das Hawar-J. Soll `j` ж ergeben (`zh` bleibt)? | `j` ergibt ж, `y` ergibt й, `zh` bleibt (E10) | bestätigt (E10, 2026-12-12) |
| F3 | Die Zeichen mit ʼ (Гʼ, Әʼ, Кʼ, Пʼ, Рʼ, Тʼ, Һʼ, Чʼ) haben keine eigene Taste, und `` ` `` ergibt einen ASCII-Apostroph statt ʼ (U+02BC). Soll das geändert werden? | Marker `'` für alle Zeichen mit ʼ, Ausgabe ASCII-Apostroph (E8) | beantwortet durch E8 (2026-12-12) |
| F4 | Лʼ steht in der Vergleichstabelle (Hawar: Ll), aber nicht in der Alphabetliste mit 40 Buchstaben. Aufnehmen? | Aufnehmen als Zeile 41, Eingabe `ll`, `l'`, `ł` (E11) | bestätigt (E11, 2026-12-12) |
| F5 | `c` ergibt ц, ё, ю und я kommen aus der Basis; alle drei stehen nicht in der Alphabetliste der Quelle. Bleiben sie? | ц: `ts` (E12); я, ю, ё: `ya_`, `yo_`, `yu_`, als nicht kurdisch markiert (E14) | beantwortet (E12, E14, 2026-12-12) |
| F6 | Щ steht für [d͡ʒ] (Hawar C). Bleibt die Eingabe `shch`/`sch`? | `shch` und `sch` bleiben, zusätzlich `c` (E13) | bestätigt (E13, 2026-12-12) |
| F7 | `kh` ergibt auf main х (russische Basis). Ohne die Basis ergibt es кһ. Soll `kh` weiter х ergeben? | `kh` ergibt кһ, х hat nur `x` (E15) | bestätigt (E15, 2026-12-12) |
| F8 | Ein loser `'` ergibt auf main ь. Mit E8 ist `'` der Marker für ʼ, und ь ist `i`. Was ergibt ein loser `'`? | Er bleibt der ASCII-Apostroph (E16) | bestätigt (E16, 2026-12-12) |
| F9 | `'e` (ʻayn vor e) steht nicht in der Zeichenliste; dort ergibt nur `e'` das Zeichen Әʼ (Zeile 9). Soll `'e` ebenfalls ә' ergeben? | nein: `'e` ergibt `'ә`, nur `e'` ergibt ә' (E17) | beantwortet durch E17 (2026-12-12) |
| F10 | Die IPA-Angaben der vier Zeichen mit ʼ sind uneinheitlich: Кʼ (Zeile 15) c, Пʼ (Zeile 22) pˤ, Тʼ (Zeile 27) tʰ, Чʼ (Zeile 34) t͡ʃʰ. Bilden die vier eine Reihe? Pharyngalisiert (pˤ, tˤ, kˤ, t͡ʃˤ; Thackston laut Arizona-Seite zu Kurmanji: die unbehauchten Verschlusslaute sind meist leicht pharyngalisiert) oder behaucht (pʰ, tʰ, kʰ, t͡ʃʰ; Ruwiki, Haig und Öpengin 2018: Dreiweg-Kontrast)? Wikipedia (en) ordnet die Primzeichen nicht einheitlich zu. Eurphon nennt beide Reihen, ordnet sie aber keinem Buchstaben zu. Alle genannten Quellen außer Eurphon sind nur als Ausschnitt gelesen. | Offen. Vor der Entscheidung klären, welche Reihe die Quelle den Zeichen mit ʼ zuordnet (Thackston, Abschnitt Phonologie, vollständig lesen). Danach eine Reihe für alle vier Zeilen wählen. | beantwortet durch E19 (2026-12-18) |
