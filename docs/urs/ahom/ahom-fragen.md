# Ahom: Fragen

Datum: 2026-12-08. Issue: #355. Status: Entwurf. Nur diese Datei und `ahom.md` fuehren offene Punkte.

## Frage 1: Widersprueche in den Quellen

Vor jeder Verhaltensfrage gelesen: en.wikipedia.org (Ahom script, vollstaendig) und omniglot.com (Ahom, vollstaendig). Nicht gelesen: de.wikipedia.org, Fandom, eurphon, Omniglot-Excel-Chart.

| Nr. | Widerspruch | Fundstellen | Vorschlag | Status |
|---|---|---|---|---|
| F1a | Unicode-Bereich: U+11700 bis U+1173F (Infobox) gegen U+11700 bis U+1174F (Blocktabelle) | en.wikipedia.org Ahom script | U+11700 bis U+1174F | geklaert (Chart unicode.org, Version 18.0, 2026-12-08: Bereich 11700 bis 1174F, 65 Zeichen) |
| F1b | Block-Erweiterung in Unicode 14.0: "16 Codepoints" (Artikeltext) gegen "+7" auf 65 Zeichen (Blockartikel) | en.wikipedia.org Ahom script, Ahom (Unicode block) | gegen unicode.org zu pruefen; Zeichenliste folgt der Blocktabelle (65 Zeichen) | offen (das Chart nennt nur den Stand 18.0) |
| F1c | Aelteste Inschrift: frueh 16. Jh. (Wikipedia) gegen 15. Jh. (Omniglot) | Wikipedia, Omniglot | nur im Hinweis nennen, keine Wirkung auf das Schema | Entwurf |
| F1d | Herkunft: aus dem Burmesischen (Wikipedia) gegen aus Brahmi (Omniglot) | Wikipedia, Omniglot | beides nennen; keine Wirkung auf das Schema | Entwurf |

## Verhaltensfragen

| Nr. | Frage | Antwort oder Vorschlag | Status |
|---|---|---|---|
| F2 | Welche IPA- und Latein-Zuordnung gilt: Wikipedia oder Omniglot (SEAlang-Chart)? | Wikipedia genuegt vorerst (E5) | bestaetigt (Nutzer, 2026-12-08) |
| F3 | Varianten (ga 𑜕/𑜖, ta 𑜄/𑜅, ba 𑜈/𑜚): ein oder mehrere Eingaben? | Einfache Varianten mit Suffix `_` hinter dem Konsonantenbuchstaben (E8) | bestaetigt (Nutzer, 2026-12-08) |
| F4 | Wie wird die Virama 𑜫 eingegeben? | Ein bloszer Konsonant bekommt sie automatisch (E7). Eine eigene Eingabe, etwa fuer ein explizites Setzen, ist offen | teilweise beantwortet (Nutzer, 2026-12-08) |
| F5 | Kommen die Ziffern 0 bis 20 in die Zeichenliste (siehe `zahlenbehandlung.md`, nicht gelesen)? | Ja: Ziffern 0 bis 9 mit Eingabe nach ER-Z1 (E13); 10 und 20 nur in der Zeichenliste, ohne Eingabe | bestaetigt (Nutzer, 2027-01-01) |
| F6 | Wie sind Zeichen ausserhalb der BMP im Code zu schreiben (`\u{...}` oder Surrogatpaar) und besteht `tests/ascii.test.js`? | nach Lesen von Test und `src/` | offen |
| F7 | Hilfeseite: Wie entsteht die Hilfedatei einer neuen Schrift (`hilfedateien-neue-schriften.md`, Punkt offen)? | offen | offen |
| F8 | Anzeigeschrift: Welche Schriftart zeigt Ahom (z. B. Noto Serif Ahom)? Beim Nutzer erschienen U+11740 bis U+11746 (Nr. 28 bis 34, Unicode 14.0) als Kaestchen. Fontsource nennt fuer Noto Serif Ahom 63 unterstuetzte Zeichen des Blocks; welche zwei fehlen, ist nicht geprueft | nicht geprueft | offen |
| F9 | Eingabe der Mediale (Nr. 35 bis 37: medial la, ra, ligating ra) | Vorschlag: `l` und `r` direkt hinter dem Konsonanten; fuer das ligating ra ist ein eigenes Zeichen noetig | offen |
| F10 | Unterscheidet das Schema bei der Eingabe Gross- und Kleinschreibung (Voraussetzung fuer E11, `Na` gegen `na`)? | nicht geprueft | offen |
| F11 | Wann steht das Vokalzeichen A 𑜠 statt des inhaerenten a? | Quellen: keine belastbare Regel (Ishida: unklar; Gogoi, Morey und Pittayaporn 2020 fuehren ein eigenes Vokalzeichen A neben dem inhaerenten a, Tabelle schlecht lesbar). Eingabe `a_` (E10) | offen |
