# Entscheidungen: Klingonisch (pIqaD)

Stand: 01.12.2026. Gilt für den Branch `feature-klingonisch`. Status je Entscheidung: Entwurf, bestätigt oder Annahme.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| K1 | Zielzeichen: pIqaD im Private Use Area (U+F8D0 bis U+F8FF, ConScript Unicode Registry). | bestätigt | 01.12.2026 |
| K2 | Eingabeschema: Okrands Umschrift in Latein (`a b ch D e gh H I j l m n ng o p q Q r S t tlh u v w y '`), Groß- und Kleinschreibung unterscheidet. | bestätigt | 01.12.2026 |
| K3 | Zuordnung: neue Gruppe (Name und Mitglieder offen; Vorschlag: „Erfundene Schriften“, mit Shavian als möglichem weiteren Mitglied, nicht geprüft). | bestätigt (Gruppenname offen) | 01.12.2026 |
| K4 | Branchname: `feature-klingonisch`. | bestätigt | 01.12.2026 |
| K5 | Version: 1.9.0 (Plan-Datei `TODO-1.9.0.md`). Der Nutzer hat keine Version genannt. | Annahme | 01.12.2026 |

## Zeichentabelle (Entwurf)

Quelle: ConScript Unicode Registry, Evertype (Registrierung 1996-05-09, ergänzt 1997-02-14 und 2004-01-15). Nach der Quelle heißt im Registry-Namen `q` „KLINGON LETTER Q“ und `Q` „KLINGON LETTER QH“. Vor dem Bauen gegen die Quelle prüfen; nicht beschlossene Abweichungen gehören nicht in den Code.

| Eingabe (Okrand) | Codepunkt | Registry-Name |
|---|---|---|
| a | U+F8D0 | LETTER A |
| b | U+F8D1 | LETTER B |
| ch | U+F8D2 | LETTER CH |
| D | U+F8D3 | LETTER D |
| e | U+F8D4 | LETTER E |
| gh | U+F8D5 | LETTER GH |
| H | U+F8D6 | LETTER H |
| I | U+F8D7 | LETTER I |
| j | U+F8D8 | LETTER J |
| l | U+F8D9 | LETTER L |
| m | U+F8DA | LETTER M |
| n | U+F8DB | LETTER N |
| ng | U+F8DC | LETTER NG |
| o | U+F8DD | LETTER O |
| p | U+F8DE | LETTER P |
| q | U+F8DF | LETTER Q |
| Q | U+F8E0 | LETTER QH |
| r | U+F8E1 | LETTER R |
| S | U+F8E2 | LETTER S |
| t | U+F8E3 | LETTER T |
| tlh | U+F8E4 | LETTER TLH |
| u | U+F8E5 | LETTER U |
| v | U+F8E6 | LETTER V |
| w | U+F8E7 | LETTER W |
| y | U+F8E8 | LETTER Y |
| ' | U+F8E9 | LETTER GLOTTAL STOP |
| 0 bis 9 | U+F8F0 bis U+F8F9 | DIGIT ZERO bis NINE |
| , | U+F8FD | COMMA |
| . | U+F8FE | FULL STOP |
| (kein Eingabezeichen) | U+F8FF | MUMMIFICATION GLYPH |

U+F8EA bis U+F8EF und U+F8FA bis U+F8FC dürfen laut Quelle nicht verwendet werden. Die Registry nennt für `ch`, `gh`, `ng` und `tlh` je ein eigenes Zeichen; die Eingabe muss die Digraphen erkennen (längste Übereinstimmung zuerst, Reihenfolge `tlh` vor `t`, `ch`, `gh`, `ng` vor `n`/`g`). Das ist Annahme (noch kein Code gelesen).

## Offene Fragen

- Schriftart: pIqaD hat keine Noto-Familie. Kandidat: DanIlmoH's pIqaD fonts (https://github.com/dadap/pIqaD-fonts). Lizenz und Einbindung (selbst hosten, OFL oder andere) nicht geprüft.
- Mehrere Glyphenformen existieren (Qo'noS-Schrift von Astra Image Corporation, Klinzhai); welche Schriftart gilt, ist offen.
- Was geschieht bei Eingabe von `c`, `g`, `k`, `x`, `z` und anderen Zeichen außerhalb der Okrand-Umschrift: unverändert lassen oder Hinweis.
- Beispieltext (eigene Sätze oder frei lizenziert; Quelle in `CHANGES.md` und `NOTICE.md`).
- Name und Inhalt der neuen Gruppe in `src/35-scriptgroups.js` (nicht gelesen).
- Tests: `tests/golden.json` und gegebenenfalls `tests/vowels.test.js` mitpflegen (laut `TODO.md`, Vorschläge von Perplexity).
- Code, Tests und Konfiguration brauchen eine eigene Bestätigung.

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Klingon_scripts (eine deutsche Seite wurde nicht gefunden).
- Omniglot: https://omniglot.com/conscripts/klingon.htm
- ConScript Unicode Registry: https://www.evertype.com/standards/csur/klingon.html
- Writing Systems Technical Knowledge: https://writingsystems.info/scrlang/unicode/piqd-unicode/ (pIqaD nicht in Unicode kodiert).
