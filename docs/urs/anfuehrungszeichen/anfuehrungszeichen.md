# Anführungszeichen

Stand: 2026-12-31 (neu). Status: Entwurf. Issue: #370. Meilenstein: 1.8.7.

Eine Anführungszeichen-Engine setzt die Anführungszeichen je Schrift und Sprache. Das Thema löst die Nachbearbeitung `"…"` in `src/48-punctuation.js` ab und führt `hy`, `hyw` und `el` zusammen.

## Ist-Stand

Gelesen am 2026-12-31: `src/48-punctuation.js` (Blob `42e74fe7`), `src/49-generic.js` (Blob `506b925c`).

- `convertGeneric` wandelt typografische Anführungszeichen (U+201C, U+201D) vor der Umwandlung in `"`.
- Bei `hy` (`armPunct`) und `el` ersetzt die Nachbearbeitung jedes Paar `"…"` ohne Zeilenumbruch durch « ». `hyw` hat keine Nachbearbeitung.
- Ein einzelnes `"` bleibt unverändert.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| AZ1 | Wer regelt die Setzung der Anführungszeichen? | Eine Anführungszeichen-Engine regelt die Setzung pro Schrift und Sprache. | bestätigt (Auftrag des Nutzers) | 2026-12-31 |
| AZ2 | Was ergibt `""`? | `""` fügt ein einfaches ASCII-`"` ein. | bestätigt (Auftrag des Nutzers) | 2026-12-31 |
| AZ3 | Was ergibt `"…"`? | Ein Paar `"…"` wird sprach- und schriftspezifisch umgewandelt. Die Zeichen legt jede Schrift fest. | bestätigt (Auftrag des Nutzers) | 2026-12-31 |

## Hinweise

- Bei `hy`, `hyw` und `el` ergibt das Paar « » (A7 in `docs/urs/armenisch/armenisch.md`; `hyw` nach W5 und W7: Annahme).

## Offene Punkte

- Schemafeld für die Zeichen je Schrift (SS-F-Eintrag folgt).
- Verhalten von `""` neben einem Paar und bei drei oder mehr `"`; Behandlung eines einzelnen `"`.
- Verschachtelung (zweite und dritte Ebene) je Sprache.
- Eingabe `<<` und `>>` (Nutzertext in #370) und Kollisionen mit `<` und `>`.
- Wirkung von `\` und `+` vor dem Zeichen (ER-T2); `docs/urs-allgemein/eingabe-regeln.md` nicht gelesen.
- Liste der Schriften mit eigenen Zeichen: nicht erhoben.
- Zeile 49 der `hyw`-Zeichenliste nennt die Nachbearbeitung als Bestand und ist zu berichtigen.
