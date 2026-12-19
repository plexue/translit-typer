# Editor (Markdown-Liveeditor mit IME-Eingabe)

Datum: 2026-12-19. Status: Entwurf.

Issue: noch keines. Meilenstein: 1.9.9 (Auftrag des Nutzers, 2026-12-19; das Ziel des Meilensteins nennt bisher nur die Schriftlinks, siehe F2).

## Ist-Stand

- Die Seite hat zwei Felder: `in` (Eingabe in Latein) und `out` (Ausgabe, schreibgeschützt). `update()` läuft bei jedem `input`-Ereignis.
- Der Markdown-Modus nutzt dasselbe Eingabefeld; die Ausgabe ist eine gerenderte Vorschau (`mdOut`, eigener Parser in `script.js`). Nur der Text wird umgewandelt, nie die Syntax.
- `convert(text, id, opts)` verarbeitet den ganzen Text und hat keinen Zustand zwischen Aufrufen. Der Worker (`worker.js`) lädt `engine.js`.
- `engine.js` entsteht durch Aneinanderhängen aller Dateien in `src/` (`tools/build-engine.js`). Eine neue Schrift braucht heute einen Neubau.
- Quellen: README, `core.js`, `worker.js`, `tools/build-engine.js`, `src/47-interface.js`, `src/49-generic.js` (vollständig); `index.html`, `script.js` (Ausschnitt).

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| E1 | Es gibt kein separates Eingabefenster; die Eingabe erfolgt direkt im Editor. | bestätigt (Auftrag des Nutzers) | 2026-12-19 |
| E2 | Der Editor verhält sich wie ein IME: Beim Tippen wird live gerendert, im Dokument steht am Ende nur die umgewandelte Zielschrift. | bestätigt (Auftrag des Nutzers) | 2026-12-19 |
| E3 | Der Editor ist ein Markdown-Liveeditor. | Entwurf (Idee des Nutzers) | 2026-12-19 |
| E4 | Sprachen und Schriften lassen sich einfach und ohne Neubau hinzufügen. | bestätigt (Auftrag des Nutzers) | 2026-12-19 |
| E5 | Der Editor selbst darf einen Build voraussetzen. | bestätigt (Auftrag des Nutzers) | 2026-12-19 |
| E6 | Der Betrieb ist hauptsächlich lokal gehostet. | bestätigt (Auftrag des Nutzers) | 2026-12-19 |
| E7 | Das aktuelle Wort ist ein Puffer und wird bei jedem Tastendruck mit `convert` umgewandelt angezeigt. Leerzeichen, Tab, Zeilenumbruch, Fokusverlust, Cursor-Sprung oder Einfügen schreiben es fest; Satzzeichen bleiben im Puffer (F11). Die Einheit des Festschreibens kann je Schema abweichen (F4). Danach ist es normaler Text, und Backspace löscht Zielschrift-Zeichen. | Annahme (angepasst an F4 und F11) | 2026-12-19 |
| E8 | Markdown-Syntax bleibt ASCII im Dokument und wird nie umgewandelt; nur Text wird umgewandelt. Code und Linkadressen bleiben wie im bisherigen Markdown-Modus unverändert. | Annahme | 2026-12-19 |
| E9 | Speichern und Kopieren liefern nur die Zielschrift mit der Markdown-Syntax; das Latein wird nicht gespeichert. | Annahme (folgt aus E2) | 2026-12-19 |
| E10 | Technik: CodeMirror 6 mit selbst gebautem Bundle (eigene Erweiterung für den Puffer), entschieden in F6. Der Test des Puffers auf Android- und iOS-Tastaturen steht aus. | bestätigt (Nutzer, F6 Option A) | 2026-12-19 |

## Hinweise

- E4 und die Regeln HS-W1 und HS-W3 (`docs/urs-allgemein/hilfe-und-schema.md`) sowie SS-S1 bis SS-S3 (`schema-struktur.md`) stehen in Spannung: Das Schema wird aus der URS erzeugt, `src/` ist nach Schriftmodulen mit Manifest gegliedert. Siehe F1.
- Bei einem lokalen Betrieb über `http` im Heimnetz laufen Service Worker und App-Installation nicht; sie brauchen `https` oder `localhost` (README).
- Technische Risiken sind nicht am Code oder auf Geräten geprüft: Composition-Ereignisse auf Android- und iOS-Tastaturen, Cursor und Auswahl bei Hangul, Devanagari, RTL und senkrechter Schrift.
- #645 (Escape-Blöcke) und #557 (Thai: sekundäre Treffer im Ausgabefeld) berühren Eingabe und Ausgabe; nur die Titel sind gelesen.

## Offene Punkte

Siehe `editor-fragen.md`.
