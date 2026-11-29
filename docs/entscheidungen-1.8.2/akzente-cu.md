# Akzente im Altkirchenslavischen (`cu`), Entscheidungen Version 1.8.2

Stand: 2026-11-29. Status: Entwurf. Bestätigt sind Nr. E1 (Aufnahme und Priorität), E4 (Sprachstand), E6 (Umfang), E7 (Zeichenmenge, Wahl c), E8 (Eingabeprinzip, Wahl c) und E9 (beide Kürzel-Schemata; Symbole und Buchstaben der Kürzel sind offen); bei E3 ist das Ziel bestätigt, die Zeichenliste ist eine Annahme. Alle anderen Einträge sind offen.
Auftrag des Nutzers (2026-11-29): „todo 1.8.2 Akzente altkirchenslavisch. hohe priorität.“ Zu A1 (2026-11-29): „Was sagt der Wikipedia-Artikel? Richte dich danach.“ Zu E4 (2026-11-29): „Ich entscheide mich für b“ (Antwort auf die Wahl zwischen a und b, siehe E4). Zu E3 (2026-11-29): „Ich möchte alle Akzente. Ich möchte historische und liturgische Dokumente möglichst korrekt darstellen können“. Zu E6 (2026-11-29): „Gruppe 2 jetzt mitaufnehmen“. Zu E7 (2026-11-29): „Ich möchte wirklich alle möglichen (UTF) Akzente haben“ und „C“ (Antwort auf die Wahl a bis d, siehe E7). Zu E8 (2026-11-29): „C wählen und mit den Kürzeln weitermachen“ (Antwort auf die Wahl a bis c, siehe E8). Zu E9 (2026-11-29): „Ich möchte beide Varianten haben.“ (Antwort auf die Wahl zwischen a und b, siehe E9).
Gelesen am 2026-11-29: `tests/property.test.js` (nennt `cu` unter den kyrillischen Schriften und die drei Prüfungen, siehe unten); die Tabelle von `cu` in `src/32-cyrillic-kartvelian.js` (Blob `800233a`); `src/49-generic.js` (Blob `ec20e9a`), `src/41-context.js` (Blob `b1cee3a`) und `src/48-punctuation.js` (Blob `f2de332`). Nicht gelesen sind `src/43-keysof.js`, `src/50-helpers.js`, Hinweis, Beispiele, Schriftart und die `tests/golden.json`-Zeilen von `cu`. Quellen zu den Akzenten, nur als Suchauszüge gelesen (nicht die ganzen Seiten): Wikipedia (de: Altkyrillisches Alphabet, Titlo; en: Church Slavonic, Old Church Slavonic) und Unicode UTN #41 (Auszüge). Es gibt keine belegte Zeichentabelle in dieser Datei; die Seiten Wikipedia en „Church Slavonic“ und de „Kirchenslawisch“ sind nur im Anfang gelesen (der Abruf der ganzen Seite war abgeschnitten).

## Ist-Stand von `cu` (gelesen 2026-11-29)

`src/32-cyrillic-kartvelian.js`: Label „Altkirchenslawisch (Kirchenslawisch)“; der Kommentar nennt „Frühkyrillisch in wissenschaftlicher Umschrift“. Die Tabelle baut auf `mk(...)` auf. Beispiele: `ě` ergibt `ѣ`, `ę` ergibt `ѧ`, `ǫ` ergibt `ѫ`, `ję` ergibt `ѩ`, `u` ergibt `ѹ`, `ŭ` und `"` ergeben `ъ`, `ĭ` und `'` ergeben `ь`. Die Tasten `'` und `"` sind also schon belegt (relevant für A2). Ob die Tabelle Buchstaben des späteren (Synodal-)Kirchenslawischen enthält, ist nicht geprüft; in den gelesenen Zeilen fehlen z. B. `ꙋ` und `ѿ` (nicht geprüft, ob sie anderswo stehen).

Engine (gelesen `src/49-generic.js`): `convertScheme` nimmt `convertGeneric`, wenn das Schema keinen Typ mit eigenem Konverter hat (`CONVERTERS` nicht gelesen, Annahme: `cu` hat keinen). `convertGeneric` sucht an jeder Stelle den passenden Schlüssel der Tabelle (die Reihenfolge der Schlüssel kommt aus `keysOf`, nicht gelesen; Annahme: längster zuerst), vergleicht ohne Groß- und Kleinschreibung, übernimmt unbekannte Zeichen unverändert, überspringt `\` als Trenner und ersetzt die Zeichen `ʻ ʼ ’ ‘` vor der Suche durch `'`. Ein Schlüssel, dessen Eintrag ein Kombinationszeichen ist, hängt dieses an das zuletzt ausgegebene Zeichen an; das ist ohne Änderung der Engine möglich (Annahme, noch nicht getestet). `src/48-punctuation.js` bearbeitet nur `hy`, `el` und indische Schriften nach, nicht `cu`.

Warum das Apostroph-Zeichen nicht für den Akut frei ist: `'` ergibt in `cu` schon `ь` (und die vier Zeichen `ʻ ʼ ’ ‘` werden vor der Suche zu `'` und damit ebenfalls zu `ь`). Nicht ersetzt werden der Akzent `´` (U+00B4) und der Backtick; in den gelesenen Zeilen der Tabelle von `cu` stehen sie nicht als Schlüssel (nicht für die ganze Tabelle geprüft). Das Kombinationszeichen U+0301 selbst bleibt als unbekanntes Zeichen unverändert, wenn man es direkt eingibt.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E1 | Aufnahme und Priorität | Akzente im Altkirchenslavischen kommen in Version 1.8.2, Priorität hoch | bestätigt | 2026-11-29 |
| E2 | Reihenfolge in Runde 1 | Annahme: diese Aufgabe steht vor der Prüfung der übrigen Schriften | offen | 2026-11-29 |
| E3 | A1: Welche Zeichen zählen zu „Akzente“? | Alle Akzente und Hauchzeichen (Gruppe 1, Liste unten), damit historische und liturgische Dokumente möglichst korrekt dargestellt werden können. Frühere Fassung (nur Wikipedia: Oksia und Varia) ist damit überholt. Die Zeichenliste ist eine Annahme, bis UTN #41 Abschnitt 2.4 vollständig gelesen ist | Ziel bestätigt, Liste Annahme | 2026-11-29 |
| E4 | Sprachstand von `cu` | Wahl b: `cu` wird zum Kirchenslawischen im engeren Sinn (liturgische Form, Synodal-Fassung) erweitert, nicht nur um Akzente. Zur Wahl standen a (`cu` bleibt Frühkyrillisch, Akzente als optionaler Zusatz) und b (Erweiterung um Buchstaben und Formen des Synodal-Alphabets). Hintergrund: Wikipedia en (Old Church Slavonic): Die altkirchenslawischen Texte markieren keine Akzente, möglicherweise mit Ausnahme des Kiewer Missale; Wikipedia en (Church Slavonic): In der russischen Redaktion bleiben Betonungszeichen und Titla in Gebrauch | bestätigt | 2026-11-29 |
| E5 | Folgen von E4 für den Umfang | Annahme: Der bestehende frühkyrillische Bestand der Tabelle von `cu` bleibt unverändert (bestehende Zeilen in `golden.json` unverändert), die Erweiterung kommt hinzu. Welche Buchstaben und Formen hinzukommen, ist offen und braucht eine Quelle. Ob die Erweiterung in 1.8.2 oder in einer eigenen Version erscheint, ist offen; mehr Umfang bedeutet mehr Quellenprüfung und Tests | Annahme, nicht bestätigt | 2026-11-29 |
| E6 | Umfang: Gruppe 2 (weitere Zeichen über dem Wort) | Gruppe 2 (Liste unten) kommt jetzt mit in diese Version, zusätzlich zu Gruppe 1. Die Zeichenliste ist eine Annahme, bis UTN #41 Abschnitt 2.4 vollständig gelesen ist | Umfang bestätigt, Liste Annahme | 2026-11-29 |
| E7 | Zeichenmenge insgesamt | Wahl c: Gruppe 1 bis 4 (Akzente und Hauchzeichen, Zeichen über dem Wort, kombinierende Zahlzeichen, kombinierende Buchstaben). Nicht dabei: die allgemeinen kombinierenden Zeichen U+0300 bis U+036F, soweit sie nicht in Gruppe 1 stehen (Wahl d war möglich und wurde nicht gewählt). Die Zeichenliste ist eine Annahme, bis UTN #41 Abschnitt 2.4 und die Unicode-Tabellen gelesen und mit Python `unicodedata` geprüft sind | Umfang bestätigt, Liste Annahme | 2026-11-29 |
| E8 | Eingabeprinzip (A2) | Wahl c (gemischt): Die gebräuchlichen Zeichen (Oksia, Varia, Kamora, Psili, Titlo) bekommen ein Kürzel; alle übrigen Zeichen werden mit ihrem Namen in geschweiften Klammern eingegeben, zum Beispiel `{oksia}`. Zur Wahl standen a (nur Namen in Klammern), b (nur Kürzel) und c (gemischt). Welche Kürzel es sind und ob `{` und `}` in `cu` frei sind, ist offen (in den gelesenen Zeilen der Tabelle sind sie nicht belegt) | Prinzip bestätigt, Kürzel offen | 2026-11-29 |
| E9 | Kürzel-Schemata | Beide Schemata kommen: (a) Präfix `~` plus Buchstabe, Vorschlag (nicht bestätigt): `~o` Oksia, `~v` Varia, `~k` Kamora, `~p` Psili, `~t` Titlo; (b) einzelne Symbole, Vorschlag (nicht bestätigt): `´` (U+00B4) für Oksia und der Backtick für Varia; welche Symbole für Kamora, Psili und Titlo, ist offen. Beide Schemata müssen gleichzeitig gelten. Offen: ob Einzelsymbole mit der Regel aus `tests/property.test.js` (Satzzeichen bleiben unverändert) verträglich sind; die dort geprüften Satzzeichen sind nicht gelesen | Schemata bestätigt, Zeichen offen | 2026-11-29 |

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

## Fragen (vor dem Bauen vorlegen)

| Nr. | Frage | Vorschlag (nicht belegt) | Status |
|-----|-------|--------------------------|--------|
| A1 | Welche Zeichen gehören zu „Akzente“ (Betonungszeichen, Spiritus-Zeichen, Titlo und ähnliche Kombinationszeichen)? | Nach den Quellen entscheiden; erst eine belegte Tabelle in diese Datei, dann abstimmen | im Umfang beantwortet (E3, E6, E7), Zeichenliste Annahme |
| A2 | Eingabe: Wie werden die Akzente getippt? | Eine Kombinationszeichen-Eingabe hinter dem Vokal; die Tasten dürfen keine vorhandenen Einträge der Tabelle von `cu` ersetzen. Belegt sind laut Tabelle unter anderem `'` (ergibt `ь`) und `"` (ergibt `ъ`); die übrigen Tasten sind nicht vollständig geprüft. Mit E7 sind es rund 50 Zeichen, die erreichbar sein müssen | Prinzip (E8) und Schemata (E9) beantwortet, Zeichen der Kürzel offen |
| A3 | Setzung: automatisch oder nur auf ausdrücklichen Wunsch? | Annahme: nur auf ausdrücklichen Wunsch, weil die Betonung aus dem Wort nicht ableitbar ist | offen |
| A4 | Schalter oder immer möglich? | Annahme: immer möglich, kein Schalter; Klarheit nach A1 und A2 | offen |
| A5 | Reihenfolge und Normalisierung der Kombinationszeichen | Nach den Quellen und nach dem Verhalten der Schriftart entscheiden | offen |
| A6 | Schriftart: Werden die Zeichen ohne Kästchen dargestellt, auch Mehrfachakzente? | Prüfen, welche Familie `cu` nutzt; Noto-Abdeckung gegen die Zeichen aus A1 prüfen | offen |
| A7 | Tests und `golden.json` | Bestehende Zeilen von `cu` bleiben unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); neue Tests für die Akzente; die drei Prüfungen in `tests/property.test.js` müssen weiter gelten oder werden ausdrücklich angepasst | offen |

## Bekannte Prüfungen, die gelten bleiben müssen

`tests/property.test.js` (gelesen 2026-11-29): Für `cu` gilt, dass jeder Eingabeschlüssel der Tabelle allein getippt seinen Eintrag ergibt (Ausnahme: der Schlüssel `e`, der als Kontext gilt), dass kyrillische Eingabe, Ziffern und Satzzeichen unverändert bleiben und dass die Beispiele keine Lateinreste enthalten. Akzente dürfen das nicht brechen; Akzentzeichen in der Eingabe sind darum besonders zu prüfen.

## Zu lesende Quellen (noch nicht gelesen)

- Unicode-Zeichentabelle des Blocks Kyrillisch (Kombinationszeichen) und Kombinierende diakritische Zeichen.
- Wikipedia: Kirchenslawische Sprache und Schrift (Akzente, Spiritus-Zeichen, Titlo), Omniglot (Church Slavonic), r12a. Stand: Auszüge zu Altkyrillisches Alphabet, Titlo, Church Slavonic und Old Church Slavonic gelesen (siehe oben); die ganzen Seiten fehlen noch.
- UTN #41, Abschnitt 2.4 (Diakritika) vollständig.
- Quelle für das Synodal-Alphabet (Buchstaben und Formen des Kirchenslawischen), für E5.
- `src/43-keysof.js`, `src/50-helpers.js`, der Hinweis und die Beispiele von `cu` in `src/` (die Tabelle und `src/49-generic.js` sind gelesen).

## Offene Punkte

- Fragen A2 (die Zeichen der Kürzel) bis A7 beantworten, E2 und E5 bestätigen, bei E3, E6 und E7 die Zeichenliste gegen UTN #41 Abschnitt 2.4 und die Unicode-Tabellen prüfen.
- Zu E5: Buchstabenmenge des Kirchenslawischen festlegen, Version der Erweiterung entscheiden. Der Plan in `TODO-1.8.2.md` ist darauf noch nicht angepasst.
- Quellen lesen und eine belegte Tabelle der Akzentzeichen und der zusätzlichen Buchstaben in diese Datei schreiben, bevor Code entsteht.
- Nach der Entscheidung zuerst diese Datei ändern, dann den Code.
- Nicht von Muttersprachlern geprüft: Kennzeichnung im Hinweis, wo zutreffend.
