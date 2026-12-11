# Adygeisch (ady)

Datum: 2026-12-11. Status: Entwurf. Issue: #393 (Teil von #386). Vorbild: `docs/urs-1.8.8/kabardinisch.md` (Issue #172) und `docs/urs/inguschisch/inguschisch.md` (Issue #390).

Zeichenliste: adygeisch-zeichenliste.md. Fragen: adygeisch-fragen.md.

Grundlage: Wikipedia (en), Adyghe language und Adyghe alphabet (Modern alphabet, Dialectal letters, ABX Latin). Die Eingabe folgt dem Kabardinischen. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe ADY1 und F1).

Gelesen am 2026-12-11: `ady` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) ist `cyrj(...)` mit den Zusatztasten `c`, `|`, `q`, `x`, `e`, `ye`, `y`, `j`, `'` und `` ` ``. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. Die Spalte "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| ADY1 | Welche Eingabe gilt? | Wie im Kabardinischen (K5 bis K18 in `docs/urs-1.8.8/kabardinisch.md`): Kürzel `gh`, `dj`, `q`, `lh`, Palochka `'` (und `\|`), ь als `` ` ``, ъ als `"`. Grund: gleiche Digraph-Logik, die Kabardinisch-URS besteht schon. Offen: F1 | Annahme (2026-12-11) |
| ADY2 | Welche Zeichen stehen in der Hauptliste? | Die 67 Buchstaben der Tabelle "Modern alphabet" (Wikipedia en, von Hand gezählt) | Annahme (2026-12-11) |
| ADY3 | Dialektale Buchstaben? | Гь, Джь, Кь, КӀь, СӀ und Ӏь stehen nicht im offiziellen Alphabet. Sie stehen in einer eigenen Tabelle der Zeichenliste. Offen: F2 | Annahme (2026-12-11) |
| ADY4 | Palochka und Ausgabe | Wie Kabardinisch K9, K12 und K15: Eingabe `'` und `\|`, Ausgabe standardmäßig Ӏ (U+04C0), ein Button schaltet auf den Umgebungsmodus um. Wikipedia nennt die Palochka "caseless oder casing". Endgültig nach #170 | Annahme (2026-12-11) |
| ADY5 | Trenner und Großschreibung | `\` trennt wie Kabardinisch K10. Bei der Großschreibung gilt K18. Bei mehreren möglichen Einträgen gewinnt die längste Übereinstimmung (Kabardinisch K14, Engine nicht gelesen) | Annahme (2026-12-11) |
| ADY6 | Welche Schriften? | Nur Kyrillisch. Die ABX-Lateinschrift (Diaspora) und die arabische Schrift sind nicht Teil dieser URS. Offen: F3 | Annahme (2026-12-11) |

## Hinweise

- Der Code kennt für die Digraph-Buchstaben keine Kürzel. Пь, Гъ und die übrigen Buchstaben auf ъ, ь und у entstehen heute als Folgen aus Einzelzeichen.
- Wikipedia nennt ausdrücklich, dass einige Buchstaben anders klingen als sie aussehen: КӀ wird [t͡ʃʼ] gesprochen, ЧӀ als [t͡ʂʼ], und Г steht für den Reibelaut [ɣ]. Das betrifft die Aussprache, nicht die Schreibung.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt. Die ABX-Tabelle steht nur als Ausschnitt in den Quellen.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Palochka: Codepoint und Standardwert (#170).
- Beispiele: viele Zeilen ohne Beispiel, die übrigen mit nur ein bis zwei Beispielen (B10). Die Beispiele stammen aus den Lehnwörtern der Wikipedia-Tabelle.
- Fragen F1 bis F4 in `adygeisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "adygeisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #393: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Adyghe language: https://en.wikipedia.org/wiki/Adyghe_language | vollständig (Alphabet-Tabelle zweimal gelesen) |
| Wikipedia (en), Adyghe alphabet: https://en.wikipedia.org/wiki/Adyghe_alphabet | Ausschnitt (Modern alphabet, Dialectal letters, ABX-Tabelle) |
| Omniglot: https://omniglot.com/writing/adyghe.htm | Ausschnitt (Alphabettabelle nur als Bild; Text gelesen) |
| PHOIBLE 2.0, Adyghe: https://phoible.org/inventories/view/2349 | nur Suchausschnitt, nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Adyghe | nicht abrufbar, nicht gelesen |
| KNAB/ISO 9, Adyghe: https://transliteration.eki.ee/pdf/Adyghe.pdf | nicht abrufbar, nicht gelesen |
| EURPhon | keine Seite zu Adygeisch gefunden |
| Kabardinisch-URS: `docs/urs-1.8.8/kabardinisch.md` | vollständig |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
