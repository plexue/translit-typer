# Krimtatarisch, Fragen

Stand: 2026-12-14. Status: Entwurf. Issue: #451. Quellenlage: Wikipedia (en) und (de) nur als Ausschnitt, Eurphon als Ausschnitt, Omniglot und Fandom nicht gelesen (siehe `krimtatarisch.md`). Die Fragen sind vorläufig.

| Nr. | Frage | Vorschlag | Status |
|---|---|---|---|
| F1 | Die Quelle führt Гъ, Къ, Нъ und Дж als eigene Buchstaben (Digraphen). Sollen sie als eigene Zeilen bleiben? | Als eigene Zeilen führen | Annahme |
| F2 | `ç` ergibt ч, `ş` ergibt ш, `ı` ergibt ы. Passt das zur Latein-Fassung von 1992? | Beibehalten | Entwurf |
| F3 | `y` ergibt ы und `j` ergibt й. Das entspricht dem Russisch-Muster, weicht aber vom Latein ab (Y = й). Bleibt das so? | Beibehalten | Entwurf |
| F4 | Die Quelle nennt auch Dobrudscha-Tatarisch mit kyrillischen Zusatzbuchstaben (Ә, Җ, Ң, Ө, Ў, Ү, І). Soll das als eigenes Thema folgen? | Offen | Entwurf |
| F5 | Die arabische Schrift kommt als Variante dazu (E4). Welche Quellen und welcher Umfang gelten für sie? | Offen | Entwurf |
| F6 | Vokalharmonie: Das Latein trennt o/ö und u/ü, das Kyrillische schreibt о und у für beide. Laut Quellen steht ö am Wortanfang weicher Wörter für о, nach Konsonant für ё; ü steht für у oder ю. Zusätzlich markiert ein ь nach der Silbe weiche Wörter (озь für öz, учь für üç). Das Schema `crh` hat laut Ist-Stand keine Zusatztasten für ö und ü. Wie soll die Eingabe von ö und ü ins Kyrillische gehen? Option A: о/у ohne Zusatz. Option B: ё/ю nach der Korrespondenztabelle. Option C: о/у mit folgendem ь nach dem Muster озь, учь | Neue Taste `ü` (Wunsch des Nutzers, 2026-12-13). Zuordnung `ü` → ю (nach Konsonant, Option B) als Annahme; у am Anfang weicher Wörter und die ASCII-Form (`ue`) offen. `ö` offen | Beantwortet durch E7 und E8 (4) (Entwurf, 2026-12-14); die Zuordnung ist am Wörterbuch von Memetov geprüft, Latein-Seite nur aus Wikipedia (ru) |
| F7 | Taste `ö` (Fortsetzung von F6): Wie soll `ö` ins Kyrillische gehen? | Neue Taste `ö` (Wunsch des Nutzers, 2026-12-13). Zuordnung `ö` → ё (nach Konsonant, Option B) als Annahme; о am Anfang weicher Wörter und die ASCII-Form (`oe`) offen | Beantwortet durch E7 und E8 (4) (Entwurf, 2026-12-14) |
| F8 | Ausnahmen und Engine: E7 und E8 haben Ausnahmen, die sich nicht aus Buchstaben ableiten lassen: кёр (kör), мюрит, мюсюр, бюджет, bugün → бугунь, neun Wörter mit е am Anfang (ekilüv, ekmek, emin, emiş, erli, ersiz, ersizlik, etilüv, etmiş) und Fremdwörter mit ь nach hinterem Vokal (хавьяр, июнь, январь). Soll das Programm dafür eine Wortliste führen, oder genügt der Hinweis auf `'` und den Trenner? Außerdem ist nicht geprüft, ob die Engine E7 und E8 (4) abbilden kann (Silbenbestimmung, ь-Regel) | Keine Wortliste im ersten Schritt; Ausnahmen als Hinweis in der Hilfe; Machbarkeit zuerst in der Engine prüfen | Entwurf |
