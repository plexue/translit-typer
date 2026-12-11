# Akzente im Altkirchenslavischen (`cu`), Zeichenliste Version 1.8.2

Stand: 2026-11-29. Status: Annahme, nicht gegen UTN #41 Abschnitt 2.4 geprüft; die Codepoints und Namen sind mit Python `unicodedata` (Unicode 15.0.0) geprüft (siehe unten). Aufgeteilt am 2026-11-29 aus `docs/urs/altkirchenslawisch/altkirchenslawisch.md`; Inhalt wörtlich übernommen, danach am 2026-11-29 mit der Prüfung aktualisiert. Die Entscheidungen E3, E6 und E7 zu dieser Liste stehen in `altkirchenslawisch-e01-e10.md`.

## Zeichenliste (Annahme, nicht gegen UTN #41 Abschnitt 2.4 geprüft)

Quellen (nur als Suchauszüge gelesen): UTN #41, Unicode Kapitel 7, Unicode `NamesList.txt`, ponomar.net (Cyrillic Font Summary Table), eine Tastaturbeschreibung für Kirchenslawisch auf sancti.ru, Wikipedia en „Cyrillic script in Unicode“ (nur der Anfang gelesen), fsymbols.com (nicht belegt als Quelle, nur Hinweis). Die Codepoints sind am 2026-11-29 mit Python `unicodedata` (Unicode 15.0.0) geprüft (Name und Klasse); der Abgleich mit UTN #41 Abschnitt 2.4 steht aus.

Gruppe 1: Akzente und Hauchzeichen

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Oksia | U+0301 | UTN #41; Wikipedia de nennt U+0341 (siehe A5); U+0341 wird nach NFC zu U+0301 und nie ausgegeben (E20) |
| Varia | U+0300 | UTN #41; Wikipedia de nennt U+0340 (siehe A5); U+0340 wird nach NFC zu U+0300 und nie ausgegeben (E20) |
| Kamora | U+0311 | UTN #41; nicht als U+0302 oder U+0342 kodieren |
| Psili | U+0486 | steht über dem Anfangsvokal |
| Dasia | U+0485 | in einer Quelle als selten bezeichnet |
| Kendema | U+030F | nur für den Buchstaben `ѷ`; nur in einer Tastaturbeschreibung gefunden, nicht in UTN #41 |
| Kendema über `і` | U+0308 | UTN #41 Tabelle 13 (nur über eine Scribd-Kopie gelesen, nicht das Original); ergibt `ї`; nur über Namen, siehe E51 in `altkirchenslawisch.md` |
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
| Kavyka | U+A67C | Markierung von Wort oder Wortteil |
| Payerok | U+A67D | steht für ein ausgelassenes Jer |
| Palatalisierung | U+0484 | frühe Handschriften; nicht für die Kamora |

Nicht aufgenommen: U+A67E (Cyrillic Kavyka) und U+A67F (Cyrillic Payerok). Laut `unicodedata` sind es keine kombinierenden Zeichen (U+A67E ist ein Satzzeichen, U+A67F ein Modifikatorbuchstabe), sie stehen in der Liste nicht mehr als zweite Codepoints von Kavyka und Payerok.

Gruppe 3: kombinierende Zahlzeichen (Codepoints und Namen mit `unicodedata` geprüft; die Zahlwerte sind Annahme)

| Zeichen | Codepoint | Hinweis |
|---------|-----------|---------|
| Hunderttausender | U+0488 | umschließendes Zeichen (Combining Cyrillic Hundred Thousands Sign) |
| Millionen | U+0489 | umschließendes Zeichen (Combining Cyrillic Millions Sign) |
| Zehntausender | U+20DD | umschließender Kreis (Combining Enclosing Circle; der Wert 10000 ist Annahme) |
| Weitere Zahlzeichen | U+A670 bis U+A672 | Zehn-, Hundert- und Tausend-Millionen (Combining Cyrillic Ten Millions, Hundred Millions und Thousand Millions Sign) |

Gruppe 4: kombinierende Buchstaben (Codepoints und Namen mit `unicodedata` geprüft: 42 kombinierende Zeichen)

| Block | Codepoints | Hinweis |
|-------|------------|---------|
| Cyrillic Extended-A | U+2DE0 bis U+2DFF (32 Zeichen) | hochgestellte Buchstaben über dem Wort |
| Cyrillic Extended-B | U+A674 bis U+A67B (8 Zeichen) | hochgestellte Buchstaben (Combining Cyrillic Letter Ukrainian Ie, I, Yi, U, Hard Sign, Yeru, Soft Sign, Omega) |
| Cyrillic Extended-B | U+A69E, U+A69F | kombinierende Buchstaben (Combining Cyrillic Letter Ef und Iotified E) |

Nicht Teil von E7, offen: das Slavonic Asterisk (U+A673; ein Satzzeichen, kein kombinierendes Zeichen, mit `unicodedata` bestätigt).
