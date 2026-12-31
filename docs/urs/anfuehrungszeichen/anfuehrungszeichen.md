# Anführungszeichen

Stand: 2026-12-31 (AZ8 ergänzt; zuvor AZ7 ergänzt; zuvor AZ6 ergänzt; zuvor AZ5 ergänzt; zuvor AZ4 ergänzt; zuvor neu). Status: Entwurf. Issue: #370. Meilenstein: 1.8.7.

Eine Anführungszeichen-Engine setzt die Anführungszeichen je Schrift und Sprache. Das Thema löst die Nachbearbeitung `"…"` in `src/48-punctuation.js` ab und führt `hy`, `hyw` und `el` zusammen.

## Ist-Stand

Gelesen am 2026-12-31: `src/48-punctuation.js` (Blob `42e74fe7`), `src/49-generic.js` (Blob `506b925c`), `docs/urs-allgemein/eingabe-regeln.md` (Blob `c0b8a93a`).

- `convertGeneric` wandelt typografische Anführungszeichen (U+201C, U+201D) vor der Umwandlung in `"`.
- Bei `hy` (`armPunct`) und `el` ersetzt die Nachbearbeitung jedes Paar `"…"` ohne Zeilenumbruch durch « ». `hyw` hat keine Nachbearbeitung.
- Ein einzelnes `"` bleibt unverändert.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| AZ1 | Wer regelt die Setzung der Anführungszeichen? | Eine Anführungszeichen-Engine regelt die Setzung pro Schrift und Sprache. | bestätigt (Auftrag des Nutzers) | 2026-12-31 |
| AZ2 | Was ergibt `""`? | `""` fügt ein einfaches ASCII-`"` ein. | bestätigt (Auftrag des Nutzers) | 2026-12-31 |
| AZ3 | Was ergibt `"…"`? | Ein Paar `"…"` wird sprach- und schriftspezifisch umgewandelt. Die Zeichen legt jede Schrift fest. | bestätigt (Auftrag des Nutzers) | 2026-12-31 |
| AZ4 | Wie steht das Anführungszeichenpaar in der Schemadatei? | Als Feld `quotes` mit `open` und `close` (SS-F48 in `docs/urs-allgemein/schema-struktur.md`). Die Quelle ist die optionale Kopfzeile "Anführungszeichen" der Themendatei (HS-W14). Ohne die Zeile wirkt die Engine nicht, die Anführungszeichen bleiben unverändert. | bestätigt (Nutzer, Option A, 2026-12-31) | 2026-12-31 |
| AZ5 | Wie liest die Engine `"` in einer Zeile? | Die Zeile wird von links gelesen. Zwei `"` hintereinander ergeben immer ein ASCII-`"` (AZ2); die übrigen `"` öffnen und schließen der Reihe nach (AZ3). Zum Beispiel ergibt `"a""b"` bei einem Paar « » den Text «a"b». Ein einzelnes `"` ohne Partner in derselben Zeile bleibt unverändert. Drei `"` hintereinander ergeben demnach ein ASCII-`"` und ein einzelnes `"`. | bestätigt (Nutzer, Option A, 2026-12-31); Folge bei drei `"`: Annahme | 2026-12-31 |
| AZ6 | Wo steht `quotes` in der Schemadatei? | Hinter `bufferUnit` und vor `map` (SS-F48 in `docs/urs-allgemein/schema-struktur.md`), weil die Felder aus dem Kopf der Themendatei zusammenstehen. | Annahme (Nutzer, Option A, 2026-12-31) | 2026-12-31 |
| AZ7 | Wirkt ein Backslash vor `"`? | Ein Backslash direkt vor `"` schützt das Anführungszeichen: Die Engine zählt es nicht (weder als einzelnes noch als Teil von `""`), es erscheint als ASCII-`"`, und der Backslash entfällt (ER-T2). Beispiel bei einem Paar « »: `"a\"b"` ergibt «a"b». | bestätigt (Nutzer, Ja, 2026-12-31); Zählung neben anderen `"`: Annahme | 2026-12-31 |
| AZ8 | Wirkt `+` vor `"`? | `+` direkt vor `"` schützt das Anführungszeichen wie ein Backslash, wenn `+` nach ER-T11 trennt (davor und danach ein Zeichen ohne Leerraum). Sonst bleibt `+` ein Pluszeichen. In Schemata mit eigener Belegung von `+` (ER-T8 bis ER-T10) schützt nur der Backslash. Beispiel bei einem Paar « »: `"a+"a"` ergibt «a"a». | bestätigt (Nutzer, Option A, 2026-12-31) | 2026-12-31 |

## Hinweise

- Bei `hy`, `hyw` und `el` ergibt das Paar « » (A7 in `docs/urs/armenisch/armenisch.md`; `hyw` nach W5 und W7: Annahme).

## Offene Punkte

- Leser, Generator und Lader für `quotes` (SS-F48): Code folgt nach Einzelbestätigung.
- Verschachtelung (zweite und dritte Ebene) je Sprache.
- Eingabe `<<` und `>>` (Nutzertext in #370) und Kollisionen mit `<` und `>`.
- Liste der Schriften mit eigenen Zeichen: nicht erhoben.
- Zeile 49 der `hyw`-Zeichenliste nennt die Nachbearbeitung als Bestand und ist zu berichtigen.
