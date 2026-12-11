# Tsachurisch (tkr)

Datum: 2026-12-11. Status: Entwurf. Issue: #400 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: tsachurisch-zeichenliste.md. Fragen: tsachurisch-fragen.md.

Grundlage: Wikipedia (en), Tsakhur language (Phonology, Writing, Comparison chart). Omniglot wurde nicht gelesen. Die Eingabe folgt dem Bestand der Dagestan-Schemata im Code. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe TKR1 und F1).

Gelesen am 2026-12-11: `tkr` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) ist eine ausgeschriebene Tabelle mit `gh`, `h`, `q`, `kj`, `xq`, `xj`, `dj`, `|`, `c`; `kh` ergibt х. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| TKR1 | Welche Eingabe gilt? | Bestand der Dagestan-Schemata: `gh` für Гъ, `h` für Гь, `q` für Къ, `kj` für Кь, `xq` für Хъ, `xj` für Хь, `dj` für Дж, Palochka `\|`. Offen: F1 | Annahme (2026-12-11) |
| TKR2 | Welche Zeichen stehen in der Zeichenliste? | Die 50 Buchstaben des in Russland verwendeten kyrillischen Alphabets (Wikipedia, von Hand gezählt) | Annahme (2026-12-11) |
| TKR3 | Palochka-Buchstaben | АӀ, ГӀ, ОӀ, УӀ und ЫӀ entstehen aus Buchstabe plus `\|` (`a\|`, `g\|`, `o\|`, `u\|`, `y\|`). Ausgabe nach `docs/urs-1.8.8/palochka.md` B3: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), Dropdown mit "Nur groß" und "Nur klein" als Alternativen | Annahme (2026-12-11) |
| TKR4 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `s\h` für с+гь, `k\j` für к+й (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| TKR5 | Welche Schriften? | Nur Kyrillisch in Russland. Die lateinischen Alphabete (1930er Jahre, 1996, Aserbaidschan seit 2010er Jahren) sind nicht Teil dieser URS | Annahme (2026-12-11) |
| TKR6 | `kh` | `kh` ergibt heute х (aus der Basis). Ob `kh` als Eingabe für х bleibt oder `x` allein gilt, ist offen (F2) | Annahme (2026-12-11) |

## Hinweise

- Die IPA-Spalte der Wikipedia-Vergleichstabelle war nur teilweise lesbar. Die Zeichenliste führt nur Werte, die lesbar waren; alle übrigen stehen auf "-".
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- IPA für die fehlenden Buchstaben aus einer zweiten Quelle nachtragen.
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: 41 Zeilen ohne Beispiel, die übrigen mit einem Beispiel (B10).
- Fragen F1 bis F3 in `tsachurisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "tsachurisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #400: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Tsakhur language: https://en.wikipedia.org/wiki/Tsakhur_language | Ausschnitt (Phonology, Writing; Vergleichstabelle abgeschnitten) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Tsakhur | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
