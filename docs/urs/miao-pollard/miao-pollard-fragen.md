# Miao (Pollard): Fragen

Datum: 2026-12-18. Issue: #616. Status: Entwurf. Nur diese Datei und `miao-pollard.md` führen offene Punkte.

## Frage 1: Widersprüche in den Quellen

Gelesen sind alle Quellen nur teilweise; der Lesestand steht in `miao-pollard.md`. Die folgenden Punkte stammen aus den gelesenen Teilen.

| Nr. | Widerspruch | Fundstellen | Vorschlag | Status |
|---|---|---|---|---|
| F1a | Entstehungsjahr: 1905 (Omniglot, de.wikipedia.org, r12a) gegen 1904 (fsymbols.com) | omniglot.com, fsymbols.com | nur im Hinweis nennen, keine Wirkung auf das Schema | Entwurf |
| F1b | Zeitraum: "ca. 1936 bis heute" (Infobox en.wikipedia.org) gegen 1905 (Omniglot) | en.wikipedia.org, omniglot.com, de.wikipedia.org | kein Widerspruch: 1905 entstanden, 1936 stabile Fassung (Neues Testament). Nur im Hinweis nennen. | geklärt (Quellenabgleich), nicht vom Nutzer bestätigt |
| F1c | Sichuan Miao (Hmong Daw): heutige Sprache der Schrift (en.wikipedia.org) gegen frühere Sprache (UTN #56) | en.wikipedia.org, unicode.org UTN #56 | keine Wirkung, weil nur A-Hmao (E6) | geklärt durch E6 |
| F1d | Zahl der Töne: sieben (Southampton, nach Wang Mingji) gegen acht (r12a) | Southampton soundssymbols.pdf, r12a hmd.html | offen; wirkt auf F4 | offen |
| F1e | Vierte Tonposition (unten): vier Positionen im Ahmao-Schriftsystem (Southampton) gegen "für A-Hmao nicht verwendet" (r12a) | Southampton soundssymbols.pdf, r12a hmd.html | offen; wirkt auf F4 | offen |

## Verhaltensfragen

| Nr. | Frage | Antwort oder Vorschlag | Status |
|---|---|---|---|
| F2 | Welche Sprachen? | Nur A-Hmao (`hmd`), siehe E6 | bestätigt (Nutzer, 2026-12-18) |
| F3 | Welche Fassung der Schrift? | Beide Fassungen (1936 und Chuxiong 1988) als Varianten, siehe E7. Offen: archaische Zeichen; welche Fassung der erste Abschnitt (Standard) ist. | teilweise beantwortet (Nutzer, 2026-12-18) |
| F4 | Wie wird die Stellung des Vokalzeichens und damit der Ton eingegeben (Fassung 1936: Tonposition; Fassung 1988: Tonzeichen)? | offen. Die Southampton-Quelle nennt die Pinyin-Tonbuchstaben `d b t x k s l f` am Silbenende; ob sie die Eingabe sein sollen, ist nicht entschieden. | offen |
| F5 | Eingabeprinzip: Pinyin-Zuordnung oder Unicode-Namen als Eingabe? | Pinyin-Latein, siehe E8 | bestätigt (Nutzer, 2026-12-18) |
| F6 | Welche Schriftart zeigt den Block? | nicht geprüft | offen |
| F7 | Kommen Ziffern in die Zeichenliste? | Quellen: westliche Ziffern 0 bis 9, ASCII-Satzzeichen (UTN #56, r12a). Vorschlag: keine eigenen Ziffern. | offen |
| F8 | Wie sind Zeichen außerhalb der BMP im Code zu schreiben und besteht `tests/ascii.test.js`? | nach Lesen von Test und `src/` | offen |
| F9 | Einzelheiten der Pinyin-Eingabe: (a) zh, ch, nzh, nch und sh werden vor dem Vokal [i] und Diphthongen damit zu j, q, nj, nq und x geschrieben. Gilt diese Regel für die Eingabe? (b) Welche Pinyin-Version (1990 nach Enwall, oder die Southampton-Tabelle)? (c) Kollision von x als Anlaut und als Tonbuchstabe am Silbenende, falls F4 die Tonbuchstaben wählt. | offen | offen |
