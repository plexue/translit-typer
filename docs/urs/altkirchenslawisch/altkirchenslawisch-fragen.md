# Akzente im Altkirchenslavischen (`cu`), Fragen Version 1.8.2

Stand: 2026-11-29. Aufgeteilt am 2026-11-29 aus `docs/urs/altkirchenslawisch/altkirchenslawisch.md`; Inhalt wörtlich übernommen. Die Entscheidungen E1 bis E10 stehen in `altkirchenslawisch-e01-e10.md`, die Entscheidungen E11 bis E32 in `altkirchenslawisch-e11-e32.md`, die Entscheidungen ab E33 in `altkirchenslawisch.md`, die Zeichenliste in `altkirchenslawisch-zeichenliste.md`.

## Fragen (vor dem Bauen vorlegen)

| Nr. | Frage | Vorschlag (nicht belegt) | Status |
|-----|-------|--------------------------|--------|
| A1 | Welche Zeichen gehören zu „Akzente“ (Betonungszeichen, Spiritus-Zeichen, Titlo und ähnliche Kombinationszeichen)? | Nach den Quellen entscheiden; erst eine belegte Tabelle in diese Datei, dann abstimmen | im Umfang beantwortet (E3, E6, E7), Zeichenliste Annahme |
| A2 | Eingabe: Wie werden die Akzente getippt? | Eine Kombinationszeichen-Eingabe hinter dem Vokal; die Tasten dürfen keine vorhandenen Einträge der Tabelle von `cu` ersetzen. Belegt sind laut Tabelle unter anderem `'` (ergibt `ь`) und `"` (ergibt `ъ`); die übrigen Tasten sind nicht vollständig geprüft. Mit E7 sind es rund 50 Zeichen, die erreichbar sein müssen | beantwortet: Prinzip (E8), Schemata (E9), Einzelsymbole (E10), Präfix (E11), Buchstaben (E12), Sprachen der Namen (E13), Gruppe 4 (E14, E25), Gruppe 3 (E15, E24), Zirkumflex (E16), unbekannte Namen (E17), Gruppe 2 (E23) und Gruppe 1 (E27); Zuordnung der Gruppe 4 und Kollisionen offen |
| A3 | Setzung: automatisch oder nur auf ausdrücklichen Wunsch? | Annahme: nur auf ausdrücklichen Wunsch, weil die Betonung aus dem Wort nicht ableitbar ist | beantwortet: nur auf ausdrückliche Eingabe (E18) |
| A4 | Schalter oder immer möglich? | Annahme: immer möglich, kein Schalter; Klarheit nach A1 und A2 | beantwortet: immer möglich, kein Schalter (E19) |
| A5 | Reihenfolge und Normalisierung der Kombinationszeichen | Nach den Quellen und nach dem Verhalten der Schriftart entscheiden | beantwortet: NFC, feste Reihenfolge Psili vor Akzent (E20); Umsetzung offen |
| A6 | Schriftart: Werden die Zeichen ohne Kästchen dargestellt, auch Mehrfachakzente? | Prüfen, welche Familie `cu` nutzt; Noto-Abdeckung gegen die Zeichen aus A1 prüfen | beantwortet: Ponomar vor Noto Serif (E22), selbst gehostet (E26); Abdeckung offen |
| A7 | Tests und `golden.json` | Bestehende Zeilen von `cu` bleiben unverändert (nur hinzugefügte Zeilen, `git diff --numstat`); neue Tests für die Akzente; die drei Prüfungen in `tests/property.test.js` müssen weiter gelten oder werden ausdrücklich angepasst | beantwortet: Fallzeilen in `golden.json` und automatische Prüfung in `property.test.js` (E21); Umfang offen |

## Bekannte Prüfungen, die gelten bleiben müssen

`tests/property.test.js` (gelesen 2026-11-29): Für `cu` gilt, dass jeder Eingabeschlüssel der Tabelle allein getippt seinen Eintrag ergibt (Ausnahme: der Schlüssel `e`, der als Kontext gilt), dass kyrillische Eingabe, Ziffern und Satzzeichen unverändert bleiben und dass die Beispiele keine Lateinreste enthalten. Akzente dürfen das nicht brechen; Akzentzeichen in der Eingabe sind darum besonders zu prüfen.
