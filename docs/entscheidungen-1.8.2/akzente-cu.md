# Akzente im Altkirchenslavischen (`cu`), Entscheidungen Version 1.8.2

Stand: 2026-11-29. Status: Entwurf. Bestätigt ist nur Nr. E1 (Aufnahme und Priorität). Alle anderen Einträge sind offen.
Auftrag des Nutzers (2026-11-29): „todo 1.8.2 Akzente altkirchenslavisch. hohe priorität.“
Gelesen am 2026-11-29: `tests/property.test.js` (nennt `cu` unter den kyrillischen Schriften und die drei Prüfungen, siehe unten). Nicht gelesen: die Tabelle und die Eingabe von `cu` in `src/`, Hinweis, Beispiele, Schriftart, `tests/golden.json`-Zeilen von `cu`. Quellen zu den Akzenten sind noch nicht gelesen; es gibt keine belegten Zeichentabellen in dieser Datei.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| E1 | Aufnahme und Priorität | Akzente im Altkirchenslavischen kommen in Version 1.8.2, Priorität hoch | bestätigt | 2026-11-29 |
| E2 | Reihenfolge in Runde 1 | Annahme: diese Aufgabe steht vor der Prüfung der übrigen Schriften | offen | 2026-11-29 |

## Fragen (vor dem Bauen vorlegen)

| Nr. | Frage | Vorschlag (nicht belegt) | Status |
|-----|-------|--------------------------|--------|
| A1 | Welche Zeichen gehören zu „Akzente“ (Betonungszeichen, Spiritus-Zeichen, Titlo und ähnliche Kombinationszeichen)? | Nach den Quellen entscheiden; erst eine belegte Tabelle in diese Datei, dann abstimmen | offen |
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
- Wikipedia: Kirchenslawische Sprache und Schrift (Akzente, Spiritus-Zeichen, Titlo), Omniglot (Church Slavonic), r12a.
- Die vorhandene Tabelle und Eingabe von `cu` in `src/` und deren Hinweis.

## Offene Punkte

- Fragen A1 bis A7 beantworten, E2 bestätigen.
- Quellen lesen und eine belegte Tabelle der Akzentzeichen in diese Datei schreiben, bevor Code entsteht.
- Nach der Entscheidung zuerst diese Datei ändern, dann den Code.
- Nicht von Muttersprachlern geprüft: Kennzeichnung im Hinweis, wo zutreffend.
