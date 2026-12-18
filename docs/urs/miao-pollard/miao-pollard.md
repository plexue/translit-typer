# Miao (Pollard-Schrift)

Datum: 2026-12-18. Issue: #616. Meilenstein: keiner. Schema-ID: offen. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-18): "Miao (Pollard) – damit fangen wir an". Hervorgegangen aus #615.

## Ist-Stand

- Miao (Pollard) fehlt im Bestand. Titelsuche und Codesuche nach "Pollard" am 2026-12-18 ohne Treffer; `src/` ist nicht vollständig gelesen. Auf `main` gibt es keinen Ordner `docs/urs/miao-pollard/` (Stand 2026-12-18).
- Die Pollard-Schrift ist eine Abugida, Schreibrichtung links nach rechts. Sie wurde für A-Hmao entworfen (en.wikipedia.org: Pollard script; de.wikipedia.org: Pollard-Schrift).
- Unicode-Block "Miao" (U+16F00 bis U+16F9F), seit Unicode 6.1 (Januar 2012). ISO 15924: Plrd.
- Die Vokale stehen als Zeichen am Konsonanten; die Stellung des Zeichens drückt den Ton aus (en.wikipedia.org).
- Alle Zeichen liegen außerhalb der BMP (siehe Hinweise).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Ordnername | `miao-pollard` (Sprache A-Hmao, Schrift Pollard; AU-O2 nennt die Sprache, `ahom` den Namen der Schrift) | Annahme | 2026-12-18 |
| E2 | Aufbau | Drei Dateien: `miao-pollard.md`, `miao-pollard-zeichenliste.md`, `miao-pollard-fragen.md`. Die Zeichenliste folgt, sobald das Omniglot-Chart gelesen ist. | Annahme (AU-G1) | 2026-12-18 |
| E3 | Spalten der Zeichenliste | Neun Spalten nach ZL-Z10 (`docs/urs-allgemein/zeichenlisten.md`) | Annahme | 2026-12-18 |
| E4 | Zuordnung Zeichen zu Latein und IPA | Entwurf nach dem Omniglot-Chart (Pinyin und IPA) und den Unicode-Namen; Abgleich mit UTN #56 steht aus | Entwurf | 2026-12-18 |
| E5 | Aufnahme der Schrift | Miao (Pollard) wird als neue Schrift aufgenommen | bestätigt (Nutzer: "Miao (Pollard) – damit fangen wir an") | 2026-12-18 |

## Hinweise

- Offen sind: Ton- und Stellungszeichen, Reformzeichen und archaische Zeichen, Eingabeprinzip. Siehe `miao-pollard-fragen.md`.
- Pollard-Zeichen haben Codepoints ab U+16F00. Für Code gilt die Zeichenregel der Projektanweisung (Surrogatpaare bzw. Codepoint-Schreibweise); die Prüfung gegen `tests/ascii.test.js` steht aus. `docs/` ist von der Regel ausgenommen.
- Die Hilfeseite entsteht aus dieser URS (HS-W1, HS-W9); sie wird nicht von Hand geschrieben.

## Quellen und Lesestand

| Quelle | Lesestand (2026-12-18) |
|---|---|
| https://www.omniglot.com/writing/pollardmiao.htm | Ausschnitt; das Chart mit Pinyin und IPA nicht gelesen |
| https://en.wikipedia.org/wiki/Pollard_script | Ausschnitt (Zeichentabellen gelesen, Fließtext nicht vollständig) |
| https://www.unicode.org/notes/tn56/ | Ausschnitt (nur die Zusammenfassung) |
| https://de.wikipedia.org/wiki/Pollard-Schrift | nicht gelesen (nur Suchausschnitt) |
| https://r12a.github.io/scripts/plrd/block.html | nicht gelesen (nur Suchausschnitt) |
| https://phjamr.github.io/miao.html | nicht gelesen (nur Suchausschnitt) |

## Offene Punkte

Siehe `miao-pollard-fragen.md`.
