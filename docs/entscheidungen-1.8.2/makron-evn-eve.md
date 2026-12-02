# Makron für lange Vokale bei Evenki (`evn`) und Ewenisch (`eve`), Entscheidungen Version 1.8.2

Stand: 2026-12-02. Status: Entwurf (Entscheidungen bestätigt; Code und Tests: PR #35 und PR #127 gemergt, L19 noch nicht umgesetzt). Die Eingabetabellen und Testfälle stehen in `docs/entscheidungen-1.8.2/makron-evn-eve-zeichenliste.md`, der Zuschnitt von Version 1.8.2 in `docs/entscheidungen-1.8.2/zuschnitt-1-8-2.md`. Nummern: `L1` bis `L20`. Offene Punkte stehen in Issue #70.
Auftrag des Nutzers (2026-11-30): „Bei Evenki und Even [...] Fehlen die Makrons für die langen Vokale in meinem Translit Typer“ und „Bitte keine vorkombinierten Zeichen. Es sollen combining diacritical marks bleiben.“ Zu L2 bis L7 (2026-11-30): „1 ӈ bleibt, für һ sehe ich keine evidenz. Das kann weg. 2 genau so. 3 beide Optionen soll es geben. 4 es kann nach jedem Vokal stehen. 5 ja, bleiben erreichbar.“ und „Für macron auf Vokalen gibt es zwei Varianten: Doppelt (aa, ee, ii, oo, uu, yaa/jaa, jee/yee, yuu/juu, joo/yoo. Y ergibt, wenn ohne weiter Vokale, ы“. Zu L8 bis L10 (2026-11-30): „1. ja. 2. ja 4. ja.“ Zu L11 (2026-11-30): „ӫ soll es nicht geben. Belasse ō“ und „M7 und M9 stimmen so“. Zu L12 und L13 (2026-11-30): „Punkt 1 Option B.“, „Option D“ und „Benutze bei eve die gleichen vokalregeln wie bei evn“. Zu L14 bis L17 (2026-11-30): „3 ja“, „4 angenommen“, „5 ja“ und „6 ja, zurückstellen - spätere korrekturrunde nach version 2.0.0“.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| L1 | Wie werden lange Vokale geschrieben? | Nur mit dem kombinierenden Makron U+0304 nach dem Vokal, in Eingabe und Ausgabe. Keine vorkomponierten Zeichen: kein NFC (`и` + U+0304 bleibt zwei Zeichen und wird nicht `ӣ`), vorkomponierte lateinische Zeichen wie `ā` werden nicht zerlegt. Ausnahme: der vorhandene Schlüssel `ō` bei `eve` (L11). Lesart (Annahme): gilt für Eingabe und Ausgabe | bestätigt, Lesart Annahme | 2026-11-30 |
| L2 | Zeichen `ӈ`, `һ`, `ң` bei `evn` | `ӈ` bleibt (Eingabe `ng`, `ñ`). `һ` wird nicht aufgenommen (keine Evidenz). `ң` (steht im Omniglot-Beispieltext) wird nicht aufgenommen (Annahme, aus „ӈ bleibt“ abgeleitet) | bestätigt (`ӈ`, `һ`), `ң` Annahme | 2026-11-30 |
| L3 | Einfaches `e` bei `evn` | Ergibt immer `э`; `е` nur über `ye` oder `je`. Die Kontextregel `eStart` für `evn` in `src/41-context.js` entfällt | bestätigt | 2026-11-30 |
| L4 | `е̄` und `э̄` bei `evn` | Beide sind eingebbar | bestätigt | 2026-11-30 |
| L5 | Nach welchen Vokalen steht das Makron? | Nach jedem Vokal | bestätigt | 2026-11-30 |
| L6 | `щ`, `ъ`, `ь` bei `evn` | Bleiben erreichbar (Lehnwörter nach Omniglot) | bestätigt | 2026-11-30 |
| L7 | Eingabevarianten für lange Vokale bei `evn` | Variante 1: U+0304 nach dem Vokal (L1). Variante 2: Verdoppelung, Tabelle in der Zeichenliste. `y` ohne weiteren Vokal ergibt `ы` | bestätigt | 2026-11-30 |
| L8 | Kurze j-Formen bei `evn` | `ja` → `я`, `je` → `е`, `ju` → `ю`, `jo` → `ё` (bisher `йа`, `йе`, `йу`, `йо`) | bestätigt | 2026-11-30 |
| L9 | `ee` und `yy` bei `evn` | `ee` → `э` + U+0304, `yy` → `ы` + U+0304 | bestätigt | 2026-11-30 |
| L10 | Großschreibung und Trenner bei `evn` | `Aa` und `AA` ergeben `А` + U+0304; der Trenner `\` trennt zwei gleiche Vokale ohne Länge (`a\a`). Lesart: Die Antwort „4. ja“ stand an der Stelle von Punkt 3 und wurde am 2026-11-30 so bestätigt | bestätigt | 2026-11-30 |
| L11 | `ӫ` und `ō` bei `eve` | `ӫ` entfällt aus der Tabelle; `ō` bleibt als Eingabe und ergibt `о` + U+0304. Weicht von Wikipedia (en und ru) ab, die `Ӫ ӫ` im Alphabet führen | bestätigt (Lesart am 2026-11-30 bestätigt) | 2026-11-30 |
| L12 | Vokalregeln bei `eve` | Wie bei `evn` (L3 bis L10): `e` ergibt immer `э` (bisher `е`), `е` nur über `ye` oder `je`; `eh` ergibt weiter `э` | bestätigt | 2026-11-30 |
| L13 | Langes `ө` bei `eve` | `öö`, `oeoe` sowie `ö` oder `oe` + U+0304 ergeben `ө` + U+0304 | bestätigt | 2026-11-30 |
| L14 | Gehört die Makron-Änderung zu Version 1.8.2? | Ja | bestätigt | 2026-11-30 |
| L15 | Kontextkorrektur `lastBase` in `src/49-generic.js` | Wird nicht eingebaut; nur wenn ein Test zeigt, dass sie nötig ist (Annahme: für `evn` und `eve` nicht nötig, nicht getestet) | bestätigt | 2026-11-30 |
| L16 | Wird der Code jetzt entworfen? | Ja; zuerst als Diff im Chat zeigen, dann eigener Branch; Pull Request und Merge brauchen eine eigene Bestätigung | bestätigt | 2026-11-30 |
| L17 | Abgleich mit den Omniglot-Alphabetbildern | Zurückgestellt auf eine spätere Korrekturrunde nach Version 2.0.0 (`TODO-2.0.0.md`) | bestätigt | 2026-11-30 |
| L18 | Welche Zeilen von `tests/golden.json` dürfen sich ändern? | Gelöscht werden dürfen nur geänderte `evn`- und `eve`-Zeilen, jede einzeln im Diff begründet durch L3, L8, L11 oder L12; Zeilen anderer Schriften bleiben unverändert (Annahme aus `TODO-1.8.2.md`, Issue #70). Ergebnis laut Nutzer am 2026-11-30: nur `evn` und `eve` geändert, 8 Einfügungen und 8 Löschungen | bestätigt (Antwort des Nutzers im Chat: „Bestätige Annahme B“) | 2026-12-01 |
| L19 | `w` bei `evn` und `eve` | `w` und `W` ergeben `в` und `В`, wie `v` (wie bei `kca`, K11 in `docs/entscheidungen-1.8.2/chantisch-kasym.md`). Auftrag des Nutzers (2026-12-02): „W soll wie bei kca behandelt werdne.“ Ob `v` in den Tabellen von `evn` und `eve` `в` ergibt, ist nicht gelesen. Code, Tests und `golden.json` sind noch nicht geändert | bestätigt | 2026-12-02 |
| L20 | `w` in den Hinweistexten von `evn` und `eve` | `w` → `в` wird in beiden Hinweistexten genannt, direkt nach `y → ы`. Auftrag des Nutzers (2026-12-02): „Das w wird in evn analog zu eve behandelt. Nimm w in die Hinweistexte auf.“ Hinweistexte stehen in `src/40k-evenki-texts.js` | bestätigt | 2026-12-02 |

## Quellen (am 2026-11-30 gelesen)

- Wikipedia (en): [Evenki language](https://en.wikipedia.org/wiki/Evenki_language), [Evenki orthography](https://en.wikipedia.org/wiki/Evenki_orthography), [Even language](https://en.wikipedia.org/wiki/Even_language), [Even alphabets](https://en.wikipedia.org/wiki/Even_alphabets). Wikipedia (ru): [Эвенская письменность](https://ru.wikipedia.org/wiki/%D0%AD%D0%B2%D0%B5%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%BF%D0%B8%D1%81%D1%8C%D0%BC%D0%B5%D0%BD%D0%BD%D0%BE%D1%81%D1%82%D1%8C).
- Omniglot: [Evenki](https://www.omniglot.com/writing/evenki.htm), [Even](https://www.omniglot.com/writing/even.htm). Die Alphabet-Grafiken sind nicht lesbar (nur Text gelesen); der Abgleich ist nach L17 zurückgestellt.
- Evenki: Das moderne kyrillische Alphabet hat 34 Buchstaben, Makrons für lange Vokale sind optional (Wikipedia en). `е` ist /je/.
- Even: Die offizielle Orthographie markiert die Länge nicht; lange Vokale mit Makron nennt Wikipedia (en); die Verdoppelung ist in der Yakutien-Variante belegt (Wikipedia en und ru; Keimetinov, [yakutiakmns.org](http://yakutiakmns.org/wp-content/uploads/2020/07/kEIMETINOV.pdf), mit `аа`, `ии`, `оо`, `уу`, `өө`, `ээ`). Die `y`- und `j`-Formen (`yaa`, `yee` usw.) sind in den gelesenen Quellen nicht belegt; sie übertragen das Muster von `evn` (Annahme, durch L12 bestätigt).

## Befund (am 2026-11-30 gelesen)

- `evn`: `src/32-cyrillic-kartvelian.js` (Blob `800233a1`), keine Makron-Einträge. Die Tabelle entsteht mit `cyrj(...)` aus `src/04-cyrillic-more.js` (Blob `7a61148b`); `cyrj` setzt `je` → `йе`, `ja` → `йа`, `ju` → `йу`, `jo` → `йо` (aus dem Code gelesen, nicht getestet).
- `eve`: `src/33a-cyrillic-v65.js` (Blob `379efecf`). Die Tabelle setzt `e` → `е`, `eh` → `э`, `ye` und `je` → `е`, `ja`, `ju`, `jo` wie `ya`, `yu`, `yo`, `oe` und `ö` → `ө`, `ō` → `ӫ` (aus dem Code gelesen, nicht getestet).
- Kontextregel: `src/41-context.js` (Blob `b1cee3a0`) setzt bei `evn` `e` am Wortanfang auf `э`, sonst auf `е`; für `eve` gibt es keinen Eintrag.
- `convertGeneric`: `src/49-generic.js` (Blob `ec20e9a8`) reicht U+0304 unverändert durch und nimmt den längsten passenden Schlüssel.
- Die Blobs stammen vom Stand `82950142`; `main` ist inzwischen weiter (Commit `af1e55ed`). Die Dateien müssen vor der Änderung neu gelesen werden (nicht gelesen).
- Nicht gelesen: `isLetter`, `POSTPROCESS`, `tools/build-engine.js`, Tests.

## Entwurf der Änderung (Status: Entwurf)

In `src/32-cyrillic-kartvelian.js` bekommt `evn` zusätzliche Schlüssel (U+0304 als `\u0304`):

```js
e:"э", ja:"я", je:"е", ju:"ю", jo:"ё",
aa:"а\u0304", ee:"э\u0304", ii:"и\u0304", oo:"о\u0304", uu:"у\u0304", yy:"ы\u0304",
yaa:"я\u0304", jaa:"я\u0304", yee:"е\u0304", jee:"е\u0304",
yuu:"ю\u0304", juu:"ю\u0304", yoo:"ё\u0304", joo:"ё\u0304"
```

In `src/41-context.js` wird `"evn"` aus der Liste der Schriften mit `eStart` entfernt. Variante 1 (U+0304 nach dem Vokal) braucht keine Tabelle, weil unbekannte Zeichen durchgereicht werden. Kein NFC in `POSTPROCESS`.

In `src/33a-cyrillic-v65.js` bekommt `eve`:

```js
e:"э", "ō":"о\u0304",
aa:"а\u0304", ee:"э\u0304", ii:"и\u0304", oo:"о\u0304", uu:"у\u0304", yy:"ы\u0304",
yaa:"я\u0304", jaa:"я\u0304", yee:"е\u0304", jee:"е\u0304",
yuu:"ю\u0304", juu:"ю\u0304", yoo:"ё\u0304", joo:"ё\u0304",
"öö":"ө\u0304", oeoe:"ө\u0304"
```

Der bisherige Eintrag `"ō":"ӫ"` entfällt. `ye`, `je`, `ja`, `ju`, `jo` bleiben unverändert.

## Offene Punkte

Offene Punkte stehen in Issue #70 (Makron bei Evenki und Ewenisch): L19 umsetzen (Code, Tests, `golden.json`).
