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
