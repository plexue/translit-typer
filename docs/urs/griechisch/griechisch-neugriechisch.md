# Entscheidung: Griechisch als erstes Bestandssystem (Version 1.8.2)

Datum: 30.11.2026. Status: bestätigt (Vorschlag und Auftrag des Nutzers im Chat).

## Entscheidung

- Griechisch ist das erste Bestandssystem, das in der Prüfphase verbessert wird.
- Jetzt wird nur das moderne Griechisch (Neugriechisch, Schema `el`) bearbeitet.
- Antikes/polytonisches Griechisch und der Schalter dafür: Version 2.0.0, siehe `docs/urs/griechisch/griechisch.md`, Abschnitt „Varianten-Schalter (Version 2.0.0)“.

## Ausgangslage (am 30.11.2026 gelesen)

- `el` steht in `src/00-cyrillic-basis.js` mit der Bezeichnung „Neugriechisch“ und `finalSigma:true`. Die Tabelle kennt Akzente über `a'`, `e'`, `h'`, `i'`, `o'`, `y'`, `u'`, `w'` und das Trema über `i:` und `y:`.
- Nicht gelesen: Hinweis, Beispiele, Tests, Schriftart.

## Offen

- Welche weiteren ein bis zwei Systeme in dieser Runde folgen (Frage des Nutzers: zwei oder drei Systeme): nicht entschieden.
- Was an `el` verbessert wird: nicht festgelegt; zuerst Prüfung nach den Kriterien in `TODO-1.8.2.md`.

## Nachtrag (30.11.2026)

- Die Reihenfolge „erstes Bestandssystem“ ist durch E11 und E12 in `docs/urs/griechisch/griechisch.md` überholt: Runde 1 ist nur `cu`, Griechisch ist Runde 2 und bleibt in Version 1.8.2.
- Die Eingabe von `el` ist am 30.11.2026 überarbeitet (E1 bis E12 in `el-eingabe.md`); die Angaben unter „Ausgangslage“ gelten nicht mehr (zum Beispiel entfallen `h'` und `u'` → ύ, siehe E6 und E9).

## Nachtrag (01.12.2026)

- Ort von `el`: Seit der Auftrennung (Issue #89, Pull Request #88, Version 1.8.3) steht `el` in `src/00a-greek.js` und nicht mehr in `src/00-cyrillic-basis.js`; der Inhalt ist unverändert. Siehe `docs/urs-allgemein/schemata-auftrennen.md`. Status: Nachtrag, gilt mit dem Merge von Pull Request #88.
