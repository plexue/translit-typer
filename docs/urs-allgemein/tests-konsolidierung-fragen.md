# Tests konsolidieren: Fragen

Stand: 2026-12-06 | Status: offen

## Quellenstatus

- vollständig gelesen: alle `tests/*.test.js` (52), `tests/_helpers.js`, `tools/make-golden.js`, `package.json`, `docs/urs-allgemein/urs-ascii-test.md`, `urs-benennung.md`, `urs-dateien.md`, `urs-beispiele.md`, `schema-grundsaetze.md`.
- Ausschnitt: `tests/golden.json`. Gelesen bis zum Schema `glag`. Struktur laut Nutzerausgabe: 212 Schemata, je 8 Zeilen, deckungsgleich mit der Engine.
- nicht gelesen: `projektanweisung-neu.md`, `tools/build-engine.js`, README.md, NOTICE.md, CHANGES.md.
- Gelesen am 2026-12-06 für E5: 40 der 52 Testdateien (alle 27 mit Eingabetabellentest); die 12 Dateien aus "Noch zu lesende Quellen" in `tests-konsolidierung.md` wurden dabei nicht gelesen.
- Widersprüche zwischen den gelesenen Quellen: keine gefunden.

## Fragen

1. Sind feste Größen wie 45 (Batak) oder 400 (Xiao'erjing) gewollte Vertragswerte? Status: bestätigt (Nutzer, 2026-12-06: Option 2, zentrale Tabelle mit generischem Test, siehe E4).
2. Ist `golden.json` die Referenz für Beispielausgaben? Vorschlag: Regressionsanker des Ist-Zustands, kein Beweis der Korrektheit. Feste Beispielassertions bleiben dort, wo sie eine Quelle belegen (z. B. Wikipedia). Status: offen.
3. Woher stammt die Regel "genau drei Beispiele je Schema"? Vorschlag: Quelle nennen oder die Regel in einer URS-Datei festhalten. Status: offen.
4. Soll der Klartext in Tests vereinheitlicht werden? E1 erlaubt beides. Vorschlag: nein, nur bei Dateien, die ohnehin angefasst werden. Status: offen.
5. Soll der Dateiname die Schema-ID, den Schriftnamen oder beides tragen? Vorschlag: Schriftname wie bisher, Schema-ID im Kopfkommentar. Status: offen.
6. Sind Unterordner in `tests/` gewünscht? Vorschlag: nein, solange der Verzeichnislauf damit ungetestet ist. Prüfung per Probelauf auf eigenem Branch. Status: offen.
7. Issue und Meilenstein? Vorschlag: Issue `technik` und `perplexity` ohne Meilenstein, bis mindestens zwei konkrete Issues vorliegen. Status: offen.
8. Soll ein zentraler Test auch G1 aus `schema-grundsaetze.md` (jedes belegte Zeichen hat eine Eingabe) prüfen? Vorschlag: nein, G1 gilt ab Version 1.9.0 und die Prüfung der Bestandsschemata ist nicht erfolgt. Status: offen.
9. Gilt die zentrale Tabelle auch für `hung`, `osge`, `shaw` und `xs`? Status: bestätigt (Nutzer, 2026-12-06: Weg 1, einheitlich für alle Schemata mit fester Größe im Test, siehe E4). Die Prüfungen gegen den Unicode-Block bleiben in den Dateien von `osge`, `shaw` und `hung`.
10. Warum erreicht `hung` 48 der 51 Codepunkte der Spannen U+10CC0 bis U+10CF2 (klein) und U+10C80 bis U+10CB2 (groß)? Sind die drei fehlenden Zeichen Absicht oder Lücke (G1)? Nicht geprüft, welche drei Codepunkte fehlen. Vorschlag: gegen Wikipedia und Omniglot lesen und das Ergebnis melden. Status: offen.
11. Soll die Zahl der verschiedenen Zeichen (`todr`: 52) in `tests/tabellengroessen.test.js` aufgenommen werden oder in `todhri.test.js` bleiben? Vorschlag: aufnehmen, gleiche Art Vertragswert wie in E4. Status: offen.
