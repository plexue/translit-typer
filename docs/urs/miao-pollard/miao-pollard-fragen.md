# Miao (Pollard): Fragen

Datum: 2026-12-18. Issue: #616. Status: Entwurf. Nur diese Datei und `miao-pollard.md` führen offene Punkte.

## Frage 1: Widersprüche in den Quellen

Gelesen sind alle Quellen nur teilweise; der Lesestand steht in `miao-pollard.md`. Die folgenden Punkte stammen aus den gelesenen Teilen.

| Nr. | Widerspruch | Fundstellen | Vorschlag | Status |
|---|---|---|---|---|
| F1a | Entstehungsjahr: 1905 (Omniglot, de.wikipedia.org, r12a) gegen 1904 (fsymbols.com) | omniglot.com, fsymbols.com | nur im Hinweis nennen, keine Wirkung auf das Schema | Entwurf |
| F1b | Zeitraum: "ca. 1936 bis heute" (Infobox en.wikipedia.org) gegen 1905 (Omniglot) | en.wikipedia.org, omniglot.com, de.wikipedia.org | kein Widerspruch: 1905 entstanden, 1936 stabile Fassung (Neues Testament). Nur im Hinweis nennen. | geklärt (Quellenabgleich), nicht vom Nutzer bestätigt |
| F1c | Sichuan Miao (Hmong Daw): heutige Sprache der Schrift (en.wikipedia.org) gegen frühere Sprache (UTN #56) | en.wikipedia.org, unicode.org UTN #56 | keine Wirkung, weil nur A-Hmao (E6) | geklärt durch E6 |
| F1d | Zahl der Töne: sieben (Southampton, nach Wang Mingji) gegen acht (r12a, Omniglot, en.wikipedia.org: A-Hmao) | Southampton soundssymbols.pdf, r12a hmd.html, omniglot.com/charts/ahmao.pdf | acht Töne. Die Töne 7 und 8 haben dieselbe Kontur wie 4 und 6 und unterscheiden sich durch Knarr- und Hauchstimme. | geklärt (Quellenabgleich), nicht vom Nutzer bestätigt |
| F1e | Vierte Tonposition (unten): vier Positionen im Ahmao-Schriftsystem (Southampton) gegen "für A-Hmao nicht verwendet" (r12a) | Southampton soundssymbols.pdf, r12a hmd.html, L2/97-104 | Fassung 1936: Grundlinie plus drei unsichtbare Positionszeichen; die Position unten war früher in Gebrauch und wird für A-Hmao nicht verwendet. | geklärt (Quellenabgleich), nicht vom Nutzer bestätigt |
| F1f | Schreibung von ŋ: `ngg` (Wikipedia, Omniglot Spalte 2) gegen `ng` (Omniglot Spalte 1, ältere Umschrift) | omniglot.com/charts/ahmao.pdf, en.wikipedia.org: A-Hmao | `ng` ist der vorgenasalierte Laut (E10) | geklärt durch E10 |

## Verhaltensfragen

| Nr. | Frage | Antwort oder Vorschlag | Status |
|---|---|---|---|
| F2 | Welche Sprachen? | Nur A-Hmao (`hmd`), siehe E6 | bestätigt (Nutzer, 2026-12-18) |
| F3 | Welche Fassung der Schrift? | Beide Fassungen (1936 und Chuxiong 1988) als Varianten, siehe E7. Offen: archaische Zeichen; welche Fassung der erste Abschnitt (Standard) ist. | teilweise beantwortet (Nutzer, 2026-12-18) |
| F4 | Wie wird die Stellung des Vokalzeichens und damit der Ton eingegeben? | Pinyin-Tonbuchstaben am Silbenende, siehe E9 | bestätigt (Nutzer: Option A, 2026-12-18) |
| F5 | Eingabeprinzip: Pinyin-Zuordnung oder Unicode-Namen als Eingabe? | Pinyin-Latein, siehe E8 | bestätigt (Nutzer, 2026-12-18) |
| F6 | Welche Schriftart zeigt den Block? | nicht geprüft | offen |
| F7 | Kommen Ziffern in die Zeichenliste? | Quellen: westliche Ziffern 0 bis 9, ASCII-Satzzeichen (UTN #56, r12a). Vorschlag: keine eigenen Ziffern. | offen |
| F8 | Wie sind Zeichen außerhalb der BMP im Code zu schreiben und besteht `tests/ascii.test.js`? | nach Lesen von Test und `src/` | offen |
| F9 | Einzelheiten der Pinyin-Eingabe: (a) j, q, x gegen zh, ch, sh; (b) Pinyin-Version; (c) Silbengrenzen und Kollision von x als Anlaut und Tonbuchstabe | (a) E11, (b) E10, (c) E12 | bestätigt (Nutzer: (a) Option A, (b) "Ja, der Vorschlag für b gilt", (c) Option A; 2026-12-18) |
| F10 | Was ergibt eine Silbe ohne Tonbuchstaben? | offen. In der Fassung 1988 bedeutet ein fehlendes Tonzeichen Ton 3 (r12a). | offen |
| F11 | Welches der Positionszeichen U+16F8F bis U+16F92 gehört in der Fassung 1936 zu welchem Tonbuchstaben? | Die gelesenen Quellen nennen die Zuordnung nicht (r12a). Nach Southampton teilen sich die Töne 2, 3 und 4 sowie 6 und 7 je eine Position. | offen |
