# Akzente im Altkirchenslavischen (`cu`), Entscheidungen Version 1.8.2

Stand: 2026-11-29. Status: Entwurf. Bestätigt ist Nr. E1 (Aufnahme und Priorität); bei E3 ist nur die Richtung bestätigt, die Zeichenmenge ist offen. Alle anderen Einträge sind offen.
Auftrag des Nutzers (2026-11-29): „todo 1.8.2 Akzente altkirchenslavisch. hohe priorität.“ Zu A1 (2026-11-29): „Was sagt der Wikipedia-Artikel? Richte dich danach.“
Gelesen am 2026-11-29: `tests/property.test.js` (nennt `cu` unter den kyrillischen Schriften und die drei Prüfungen, siehe unten). Nicht gelesen: die Tabelle und die Eingabe von `cu` in `src/`, Hinweis, Beispiele, Schriftart, `tests/golden.json`-Zeilen von `cu`. Quellen zu den Akzenten, nur als Suchauszüge gelesen (nicht die ganzen Seiten): Wikipedia (de: Altkyrillisches Alphabet, Titlo; en: Church Slavonic, Old Church Slavonic) und Unicode UTN #41 (Auszüge). Es gibt keine belegte Zeichentabelle in dieser Datei; die Seiten Wikipedia en „Church Slavonic“ und de „Kirchenslawisch“ sind nur im Anfang gelesen (der Abruf der ganzen Seite war abgeschnitten).

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E1 | Aufnahme und Priorität | Akzente im Altkirchenslavischen kommen in Version 1.8.2, Priorität hoch | bestätigt | 2026-11-29 |
| E2 | Reihenfolge in Runde 1 | Annahme: diese Aufgabe steht vor der Prüfung der übrigen Schriften | offen | 2026-11-29 |
| E3 | A1: Welche Zeichen zählen zu „Akzente“? | Nach Wikipedia: Betonungszeichen sind Oksia (Akut) und Varia (Gravis). Wikipedia (de, Altkyrillisches Alphabet) führt außerdem Trema, Titlo, Dasia und Psili als diakritische Zeichen des Altkyrillischen auf; welche davon zusätzlich aufgenommen werden, ist offen. Codepoints: Wikipedia de nennt für Varia und Oksia U+0340 und U+0341, UTN #41 nennt U+0300 und U+0301; klären bei A5. Dasia U+0485, Psili U+0486, Titlo U+0483, Trema U+0308 (laut Wikipedia de) | Richtung bestätigt, Zeichenmenge offen | 2026-11-29 |
| E4 | Sprachstand von `cu` | Annahme: `cu` meint das Kirchenslawische einschließlich der liturgischen (Synodal-)Form. Wikipedia en (Old Church Slavonic): Die altkirchenslawischen Texte markieren keine Akzente, möglicherweise mit Ausnahme des Kiewer Missale; Wikipedia en (Church Slavonic): In der russischen Redaktion bleiben Betonungszeichen und Titla in Gebrauch. Die Akzente gehören also zum späteren Kirchenslawisch | Annahme, nicht bestätigt | 2026-11-29 |

## Fragen (vor dem Bauen vorlegen)

| Nr. | Frage | Vorschlag (nicht belegt) | Status |
|-----|-------|--------------------------|--------|
| A1 | Welche Zeichen gehören zu „Akzente“ (Betonungszeichen, Spiritus-Zeichen, Titlo und ähnliche Kombinationszeichen)? | Nach den Quellen entscheiden; erst eine belegte Tabelle in diese Datei, dann abstimmen | teilweise beantwortet (E3) |
| A2 | Eingabe: Wie werden die Akzente getippt? | Eine Kombinationszeichen-Eingabe hinter dem Vokal; die Tasten dürfen keine vorhandenen Einträge der Tabelle von `cu` ersetzen (nicht geprüft, welche Zeichen belegt sind) | offen |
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
- Die vorhandene Tabelle und Eingabe von `cu` in `src/` und deren Hinweis.

## Offene Punkte

- Fragen A2 bis A7 beantworten, E2 bestätigen, E4 bestätigen, bei E3 die Zeichenmenge festlegen.
- Quellen lesen und eine belegte Tabelle der Akzentzeichen in diese Datei schreiben, bevor Code entsteht.
- Nach der Entscheidung zuerst diese Datei ändern, dann den Code.
- Nicht von Muttersprachlern geprüft: Kennzeichnung im Hinweis, wo zutreffend.
