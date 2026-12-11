# Abasinisch (abq)

Datum: 2026-12-11. Status: Entwurf. Issue: #392 (Teil von #386). Vorbild: `docs/urs-1.8.8/kabardinisch.md` (Issue #172), `docs/urs-1.8.8/abchasisch.md` (Issue #199) und `docs/urs/inguschisch/inguschisch.md` (Issue #390).

Zeichenliste: abasinisch-zeichenliste.md. Fragen: abasinisch-fragen.md.

Grundlage: Wikipedia (en), Abaza language, Abschnitt Cyrillic script (1938–present). Die Eingabe folgt dem Kabardinischen mit `w` für в bei der Labialisierung. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe ABQ1 und F1).

Gelesen am 2026-12-11: `abq` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7) ist `cyrj(...)` mit den Zusatztasten `c`, `|`, `w`, `x`, `dz`, `dzh`, `y`, `j`, `"` und `'`. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Aus einem Suchtreffer bekannt: `tests/property.test.js` nennt `abq`; `src/36-examples-a.js` enthält Beispieltext. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. Die Spalte "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| ABQ1 | Welche Eingabe gilt? | Wie im Kabardinischen (K5 bis K18 in `docs/urs-1.8.8/kabardinisch.md`), mit `w` (und `v`) für в bei der Labialisierung: Kürzel `gh`, `dj`, `q`, Palochka `'`, ь als `` ` ``, ъ als `"`. Offen: F1 | Annahme (2026-12-11) |
| ABQ2 | Welche Zeichen stehen in der Hauptliste? | Die 72 Einträge der Wikipedia-Tabelle (von Hand gezählt); ЛӀ und ФӀ sind dialektal und stehen in Klammern | Annahme (2026-12-11) |
| ABQ3 | Eingabe von ХӀ | `x'` (х plus Palochka nach K9). Im Kabardinischen ist `h` der Хь. Offen: F2 | Annahme (2026-12-11) |
| ABQ4 | Palochka und Ausgabe | Wie Kabardinisch K9, K12 und K15: Eingabe `'` und `\|`, Ausgabe standardmäßig Ӏ (U+04C0), ein Button schaltet auf den Umgebungsmodus um. Endgültig nach #170 | Annahme (2026-12-11) |
| ABQ5 | Trenner und Großschreibung | `\` trennt wie Kabardinisch K10, zum Beispiel `t\sh` für Тш (sonst `tsh` = ц+х). Bei der Großschreibung gilt K18. Bei mehreren möglichen Einträgen gewinnt die längste Übereinstimmung (Kabardinisch K14, Engine nicht gelesen) | Annahme (2026-12-11) |
| ABQ6 | Welche Schriften? | Nur Kyrillisch. Das Latein von 1932 bis 1938 ist nicht Teil dieser URS. Offen: F3 | Annahme (2026-12-11) |

## Hinweise

- Der Code kennt für die Digraph-Buchstaben keine Kürzel außer `dz` und `dzh`, die als Folge aus Einzelzeichen dasselbe ergeben. Гъ, ГӀ und die übrigen Buchstaben auf ъ, ь, в und Ӏ entstehen heute als Folgen aus Einzelzeichen.
- Das Wort "abaza byzshwa" (Selbstbezeichnung) ist das einzige Beispiel aus der Wikipedia. Die Beispieltexte in Omniglot sind nicht gelesen.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint und Standardwert (#170).
- Beispiele: fast alle Zeilen ohne Beispiel (B10).
- Fragen F1 bis F4 in `abasinisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "abasinisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #392: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Abaza language: https://en.wikipedia.org/wiki/Abaza_language | vollständig (Alphabet-Tabelle zweimal gelesen) |
| Omniglot: https://omniglot.com/writing/abaza.htm | Ausschnitt (Alphabettabelle nur als Bild; Text gelesen) |
| Fandom: https://languages.fandom.com/wiki/Abaza | nicht abrufbar, nicht gelesen |
| KNAB/ISO 9, Abaza: https://transliteration.eki.ee/pdf/Abaza.pdf | nicht abrufbar, nicht gelesen |
| EURPhon | keine Seite zu Abasinisch gefunden |
| Kabardinisch-URS: `docs/urs-1.8.8/kabardinisch.md`, Abchasisch-URS: `docs/urs-1.8.8/abchasisch.md` | vollständig |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
