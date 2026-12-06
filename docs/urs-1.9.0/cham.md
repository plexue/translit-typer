# Cham: Ost-Cham-Schrift (Entwurf)

Stand: 06.12.2026. Meilenstein 1.9.0 (Wunsch des Nutzers am 06.12.2026). Issue: #57 „Neue Schrift (Südostasien): Indonesische Abugidas“ nennt Cham; eine eigene Issue-Nummer fehlt (Annahme, siehe F2). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `cham-zeichenliste.md`. Fragen und Widersprüche: `cham-fragen.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Cham script](https://en.wikipedia.org/wiki/Cham_alphabet) | vollständig (Vokaltabelle dort selbst mit „Werte offen“ markiert, die Tabelle der abhängigen Vokale ist im Abruf verschoben) |
| [Wikipedia de: Cham-Schrift](https://de.wikipedia.org/wiki/Cham-Schrift) | vollständig (ohne Zeichentabellen) |
| [Omniglot: Cham](https://omniglot.com/writing/cham.htm) | Ausschnitt (Text gelesen; die Zeichentabellen und Beispieltexte fehlen im Abruf) |
| Unicode-Tafel Cham (U+AA00 bis U+AA5F) | nicht gelesen (Codepoints stammen aus der Blocktabelle von Wikipedia en; Unicode-Namen nicht gelesen) |
| ALA-LC-Romanisierung Cham, kauthara.org | nicht gelesen |
| languages.fandom.com, eurphon.info | nicht gelesen (nicht abgerufen) |

## Ist-Stand

- Codesuche nach „cham“ im Repository: einziger Treffer `TODO.md` (Abschnitt Südostasien, Zeile zu #57). Eine Cham-Id ist nicht belegt; die Dateien in `src/` sind nicht einzeln gelesen.
- Der Name `cham.md` war am 06.12.2026 in `docs/urs-1.9.0/` frei (Verzeichnis gelesen).
- Schriftart: Noto Sans Cham, nicht geprüft.
- Schreibrichtung: von links nach rechts (Wikipedia en und de).

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| C1 | Cham kommt in Version 1.9.0. | bestätigt (Nutzer) | 06.12.2026 |
| C2 | Umfang: nur Ost-Cham (Akhar Thrah, Unicode-Block U+AA00 bis U+AA5F). Die westliche Schrift (Akhar Srak) ist nach Wikipedia en nicht im Block; Westliche Cham schreiben meist Arabisch (Omniglot). | Annahme | 06.12.2026 |
| C3 | Die Eingabe ist ein Latein-Entwurf nach `cham-zeichenliste.md`. Die Grundlage (ALA-LC, Cham-Lateinschrift) ist offen (F3). | Annahme | 06.12.2026 |
| C4 | Die Zeichenliste folgt der Wikipedia-Tabelle (en); IPA-Werte stammen von dort. Wo Wikipedia keinen Wert nennt, steht „-“. | Entwurf | 06.12.2026 |

## Offene Punkte

- Fragen F1 bis F10 in `cham-fragen.md`.
- Zeichentabelle durchgehen, danach Link zum Bearbeiten auf GitHub.
- Omniglot-Tabellen, Unicode-Tafel und Noto-Schrift prüfen; Links (de/en, Omniglot) zu languages.fandom.com und eurphon.info einfügen, wenn vorhanden.
- Gruppe und Region (Vorschlag offen), Ids, Schemadateien, Beispiele (genau drei), Hinweise, Tests: erst nach bestätigter Tabelle. Code und Tests brauchen eine eigene Bestätigung.
