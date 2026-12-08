# Ahom (Tai-Ahom-Schrift)

Datum: 2026-12-08. Issue: #355. Meilenstein: 1.8.6. Schema-ID: offen. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-08): "Ahom als neue Schrift", Meilenstein 1.8.6.

## Ist-Stand

- Ahom fehlt im Bestand. Auf `main` gibt es keinen Ordner `docs/urs/ahom/` (Stand 2026-12-08).
- Ahom ist eine Abugida (Brahmi-Abkoemmling), Schreibrichtung links nach rechts, Unicode-Block "Ahom" (U+11700 bis U+1174F), seit Unicode 8.0 (2015).
- Alle Zeichen liegen ausserhalb der BMP (siehe Hinweise).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Ordnername | `ahom` (Name der kuenftigen Hilfeseite) | Annahme | 2026-12-08 |
| E2 | Aufbau | Drei Dateien: `ahom.md`, `ahom-zeichenliste.md`, `ahom-fragen.md` | Annahme (nach `urs-ordner.md` O1) | 2026-12-08 |
| E3 | Spalten der Zeichenliste | Nr., Zeichen, IPA, Latein, Eingabevorschlag, Begruendung, Beispiel, Status (Z1 in `urs-zeichentabellen.md`) | Annahme | 2026-12-08 |
| E4 | Zuordnung Zeichen zu Latein und IPA | Entwurf nach en.wikipedia.org (Ahom script); Abgleich mit Omniglot (SEAlang-Chart) steht aus | Entwurf | 2026-12-08 |

## Hinweise

- Die Schrift bezeichnet laut Wikipedia keine Toene. Das Inhärente a ist /a/.
- Das Zeichen 𑜒 (a) ist kein selbstaendiger Vokal, sondern ein Nullkonsonant fuer Anlautvokale.
- Die Virama 𑜫 schreibt einen Konsonanten ohne Vokal.
- Ahom-Zeichen haben Codepoints ab U+11700. Fuer Code gilt die Zeichenregel der Projektanweisung (`\u{...}` bzw. Surrogatpaare); Pruefung gegen `tests/ascii.test.js` steht aus. `docs/` ist von der Regel ausgenommen.
- Quellenlage: siehe Abschnitt Quellen.

## Quellen und Lesestand

| Quelle | Lesestand (2026-12-08) |
|---|---|
| https://en.wikipedia.org/wiki/Ahom_script | vollstaendig |
| https://omniglot.com/writing/ahom.htm | vollstaendig; die Alphabet-Tabelle (Excel) nicht gelesen |
| https://de.wikipedia.org/wiki/Ahom-Schrift | nicht gelesen (Abruf fehlgeschlagen) |
| https://languages.fandom.com/ | nicht gelesen, Seite nicht ermittelt |
| https://eurphon.info/ | nicht gelesen, Seite nicht ermittelt |

## Offene Punkte

Siehe `ahom-fragen.md`.
