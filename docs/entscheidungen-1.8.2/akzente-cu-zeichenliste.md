# Akzente im Altkirchenslavischen (`cu`), Zeichenliste Version 1.8.2

Stand: 2026-11-29. Status: Annahme, nicht gegen UTN #41 Abschnitt 2.4 geprüft. Aufgeteilt am 2026-11-29 aus `docs/entscheidungen-1.8.2/akzente-cu.md`; Inhalt wörtlich übernommen. Die Entscheidungen E3, E6 und E7 zu dieser Liste stehen in `akzente-cu-e01-e10.md`.

## Zeichenliste (Annahme, nicht gegen UTN #41 Abschnitt 2.4 geprüft)

Quellen (nur als Suchauszüge gelesen): UTN #41, Unicode Kapitel 7, Unicode `NamesList.txt`, ponomar.net (Cyrillic Font Summary Table), eine Tastaturbeschreibung für Kirchenslawisch auf sancti.ru, Wikipedia en „Cyrillic script in Unicode“ (nur der Anfang gelesen), fsymbols.com (nicht belegt als Quelle, nur Hinweis). Alle Codepoints sind vor dem Bauen mit Python `unicodedata` zu prüfen.

Gruppe 1: Akzente und Hauchzeichen

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Oksia | U+0301 | UTN #41; Wikipedia de nennt U+0341 (siehe A5) |
| Varia | U+0300 | UTN #41; Wikipedia de nennt U+0340 (siehe A5) |
| Kamora | U+0311 | UTN #41; nicht als U+0302 oder U+0342 kodieren |
| Psili | U+0486 | steht über dem Anfangsvokal |
| Dasia | U+0485 | in einer Quelle als selten bezeichnet |
| Kendema | U+030F | nur für den Buchstaben `ѷ`; nur in einer Tastaturbeschreibung gefunden, nicht in UTN #41 |
| Iso | U+0486 plus U+0301 | Reihenfolge: Psili, dann Akzent |
| Apostrof | U+0486 plus U+0300 | wie Iso |
| Großer Apostrof | U+0486 plus U+0311 | wie Iso |

Kombinationen mit der Dasia: nicht belegt.

Gruppe 2: weitere Zeichen über dem Wort

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Titlo | U+0483 | Abkürzungszeichen; Unicode nennt für Abkürzungen teils das Vzmet |
| Titlo-Hälften | U+FE2E, U+FE2F | für das Titlo über mehreren Buchstaben |
| Pokrytie | U+0487 | nur mit hochgestellten Titlo-Buchstaben |
| Vzmet | U+A66F | Titlo-Variante |
| Kavyka | U+A67C, U+A67E | Markierung von Wort oder Wortteil |
| Payerok | U+A67D, U+A67F | steht für ein ausgelassenes Jer |
| Palatalisierung | U+0484 | frühe Handschriften; nicht für die Kamora |

Gruppe 3: kombinierende Zahlzeichen (Annahme, Codepoints nicht geprüft)

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Hunderttausender | U+0488 | umschließendes Zeichen |
| Millionen | U+0489 | umschließendes Zeichen |
| Zehntausender | U+20DD | umschließender Kreis |
| Weitere Zahlzeichen | U+A670 bis U+A672 | Zehn-, Hundert- und Tausend-Millionen (Zuordnung nicht geprüft) |

Gruppe 4: kombinierende Buchstaben (Annahme, Codepoints nicht geprüft)

| Block | Codepoints | Hinweis |
|-------|------------|---------|
| Cyrillic Extended-A | U+2DE0 bis U+2DFF (32 Zeichen) | hochgestellte Buchstaben über dem Wort |
| Cyrillic Extended-B | U+A674 bis U+A67B (8 Zeichen) | hochgestellte Buchstaben, Zuordnung nicht geprüft |
| Cyrillic Extended-B | U+A69E, U+A69F | kombinierende Zeichen, Zuordnung nicht geprüft |

Nicht Teil von E7, offen: das Slavonic Asterisk (U+A673; ein Satzzeichen, kein kombinierendes Zeichen).
