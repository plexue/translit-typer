# Weg über die URS: Hilfeseite und Schema

Datum: 2026-12-08. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-08): „Die Hilfeseiten sollten aus den urs erstellt werden. Nicht aus den Schemata. Also URS > Hilfe + Schema. Der Weg geht immer über die URS.“ Auf die Rückfragen (2026-12-08): „Tabelle aus *-zeichenliste.md und den Hinweisen.“ und „Er soll aus der URS erzeugt werden. Ein Test erfolgt trotzdem.“ Zu Ort der Hinweise und Zeichenregel (2026-12-08): „1. Bestätigt.“ und „4. Bestätigt.“

Gelesen am 2026-12-08 (Stand `main` 633281fb, danach PR #347): `tools/build-help.js` (Blob `b5f0aa5d`, vollständig), `docs/urs-1.8.4/hilfedateien.md` und `hilfedateien-fragen.md` (vollständig), `docs/urs-1.9.9/hilfeseiten.md` (vollständig), `docs/urs-allgemein/hilfedateien-neue-schriften.md`, `arbeitsreihenfolge-urs-code.md`, `urs-zeichentabellen.md`, `urs-dateien.md`, `schema-grundsaetze.md`, `urs-ordner.md` (vollständig), `docs/urs-2.5.0/entscheidungen.md` (vollständig). Ausschnitt (Codesuche): `README.md`. Nicht gelesen: `engine.js`, `src/`, Tests.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| W1 | Was ist die Quelle? | Die URS ist die einzige Quelle für Zeichenzuordnung, IPA und Hinweise. Hilfeseite und Schema werden daraus abgeleitet, nie umgekehrt. | bestätigt (Auftrag) | 2026-12-08 |
| W2 | Woraus entsteht die Hilfeseite? | Die Tabelle aus `<thema>-zeichenliste.md`, die Hinweise aus dem Abschnitt „Hinweise“ in `<thema>.md`. | bestätigt (Nutzer) | 2026-12-08 |
| W3 | Woraus entsteht das Schema? | Das Schema wird aus der URS erzeugt. Ein Test prüft trotzdem, dass Schema und URS übereinstimmen. | bestätigt (Nutzer) | 2026-12-08 |
| W4 | Was gilt bei Abweichung? | Die URS gilt. Die Abweichung wird als Issue gemeldet. | Annahme | 2026-12-08 |
| W5 | Format der Zeichenliste | Vorschlag: Der Generator liest die Spalten über die Kopfzeile (Nr., Zeichen, IPA, Eingabevorschlag, Begründung, Beispiel, Status). Eingaben stehen in Backticks, mehrere mit Komma getrennt, ein Backslash verdoppelt. „-“ heißt: das Schema erzeugt das Zeichen nicht, die Zeile wird übersprungen. IPA steht in eckigen Klammern. Eine Tabelle je Variante unter einer Überschrift dritter Ebene. Das Format wird zuerst an einer Liste erprobt und danach in `urs-zeichentabellen.md` als Z10 festgelegt. | Entwurf | 2026-12-08 |
| W6 | Kontextregeln (Anfangsformen, Sukun, Hamza, Wortmarke) | Vorschlag: Der Generator bringt eine feste Bibliothek benannter Regeltypen mit. In `<thema>.md` steht ein Abschnitt „Regeln“, der je Regel Typ und Parameter nennt, und ein Abschnitt „Beispiele“ mit Eingabe und erwarteter Ausgabe, der zugleich der Test aus W3 ist. Ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/`, dann Code. | Entwurf | 2026-12-08 |
| W7 | Zeichenregel für erzeugten Code | Erzeugter Code unter `src/` schreibt Nicht-ASCII-Zeichen als `\uXXXX`. | bestätigt (Nutzer) | 2026-12-08 |
| W8 | Was wird abgelöst? | `hilfedateien.md` H1, H4, H18; `hilfeseiten.md` Entscheidung 2 und 5; E1 in `ipa-hausa-ajami.md`, `ipa-kaschmiri-arabisch.md`, `ipa-uigurisch-arabisch.md`, `ipa-wolofal.md`. Die Dateien bekommen beim Umzug nach `urs-ordner.md` (O6) einen Hinweis auf W1. | Annahme | 2026-12-08 |
| W9 | Was gilt für den Bestand? | Bis zur Umstellung bleiben vorhandene Hilfeseiten und Generator wie sie sind. Die Umstellung der Bestandsschriften folgt N3 in `hilfedateien-neue-schriften.md` (2.5.0). | Annahme | 2026-12-08 |

## Offene Punkte

- W5 und W6 bestätigen oder ändern.
- Regeltypen aus den sechs Schemata mit Wortkontext (`sw`, `wol`, `shi`, `ks`, `ugar`, `kkar`) ableiten; `src/` ist dafür nicht gelesen.
- Generator als eigenes Issue (`technik`, `perplexity`) anlegen, sobald W5 und W6 bestätigt sind.
- `README.md` sagt, die Hilfeseiten würden aus dem Quellcode erzeugt; der Satz wird mit dem Generator geändert.
- Die Projektanweisung enthält die Zeile „Der Weg geht immer über die URS“ bereits.
