# Ahom: Fragen

Datum: 2026-12-08. Issue: #355. Status: Entwurf. Nur diese Datei und `ahom.md` fuehren offene Punkte.

## Frage 1: Widersprueche in den Quellen

Vor jeder Verhaltensfrage gelesen: en.wikipedia.org (Ahom script, vollstaendig) und omniglot.com (Ahom, vollstaendig). Nicht gelesen: de.wikipedia.org, Fandom, eurphon, Omniglot-Excel-Chart.

| Nr. | Widerspruch | Fundstellen | Vorschlag | Status |
|---|---|---|---|---|
| F1a | Unicode-Bereich: U+11700 bis U+1173F (Infobox) gegen U+11700 bis U+1174F (Blocktabelle) | en.wikipedia.org Ahom script | U+11700 bis U+1174F; gegen unicode.org zu pruefen | Entwurf |
| F1b | Block-Erweiterung in Unicode 14.0: "16 Codepoints" (Artikeltext) gegen "+7" auf 65 Zeichen (Blockartikel) | en.wikipedia.org Ahom script, Ahom (Unicode block) | gegen unicode.org zu pruefen; Zeichenliste folgt der Blocktabelle (65 Zeichen) | Entwurf |
| F1c | Aelteste Inschrift: frueh 16. Jh. (Wikipedia) gegen 15. Jh. (Omniglot) | Wikipedia, Omniglot | nur im Hinweis nennen, keine Wirkung auf das Schema | Entwurf |
| F1d | Herkunft: aus dem Burmesischen (Wikipedia) gegen aus Brahmi (Omniglot) | Wikipedia, Omniglot | beides nennen; keine Wirkung auf das Schema | Entwurf |

## Verhaltensfragen

| Nr. | Frage | Vorschlag | Status |
|---|---|---|---|
| F2 | Welche IPA- und Latein-Zuordnung gilt: Wikipedia oder Omniglot (SEAlang-Chart)? | Wikipedia als Entwurf (Liste), Abgleich mit dem SEAlang-Chart nach Lesen | offen |
| F3 | Varianten (ga 𑜕/𑜖, ta 𑜄/𑜅, ba 𑜈/𑜚): ein oder mehrere Eingaben? | offen | offen |
| F4 | Wie wird die Virama 𑜫 eingegeben? | offen | offen |
| F5 | Kommen die Ziffern 0 bis 20 in die Zeichenliste (siehe `zahlenbehandlung.md`, nicht gelesen)? | offen | offen |
| F6 | Wie sind Zeichen ausserhalb der BMP im Code zu schreiben (`\u{...}` oder Surrogatpaar) und besteht `tests/ascii.test.js`? | nach Lesen von Test und `src/` | offen |
| F7 | Hilfeseite: Wie entsteht die Hilfedatei einer neuen Schrift (`hilfedateien-neue-schriften.md`, Punkt offen)? | offen | offen |
| F8 | Anzeigeschrift: Welche Schriftart zeigt Ahom (z. B. Noto Serif Ahom)? | nicht geprueft | offen |
