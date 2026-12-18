# Tagbanwa, Entscheidungen

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.
Alle Einträge sind Entwurf, Annahme oder offen, außer E2 und E3 (bestätigt).

## Kopf

- Schema-Id: `tbw`, Bezeichnung "Tagbanwa", in `src/21-philippine.js` (Blob `b40f060e`). Ordner: `docs/urs/tagbanwa/` (AU-O2).
- Zeichenliste: noch nicht angelegt.

## Ist-Stand (Schema, aus dem Code gelesen, nicht mit der Engine berechnet)

- 3 Vokale, 14 Konsonanteneinträge, Vokalzeichen für `i` und `u`. Ein Endzeichen gibt es nicht: Ein Konsonant ohne folgenden Vokal entfällt.
- `h` hat keine Zuordnung; die Eingabe `h` erzeugt keine Ausgabe.
- `r` ergibt dasselbe Zeichen wie `d` (U+1767).
- Aliasse, `ñ`, `e` und `o`, die Satzzeichen U+1735 und U+1736 und der Backslash verhalten sich wie bei `bay` (`docs/urs/tagalog/tagalog.md`, Ist-Stand).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | Zeichenliste noch nicht angelegt | offen | 2026-12-18 |
| E2 | Ordner und Schema-Id | Ordner `tagbanwa`, Id `tbw` (`docs/urs/tagalog/tagalog.md`, E2) | bestätigt (Nutzer: "Die Ordnernamen stimmen", 2026-12-18) | 2026-12-18 |
| E3 | `ng` und `mga` als Wörter | Vollform wie in `docs/urs/tagalog/tagalog.md`, E6 | bestätigt (Nutzerauftrag, 2026-12-18); Parameter: Entwurf | 2026-12-18 |
| E4 | Endkonsonanten | Offen: bleiben sie weg, oder gibt es Varianten mit einem Endzeichen? | offen | 2026-12-18 |
| E5 | `h` und `r` | Offen: `h` entfällt ohne Meldung, `r` ergibt das Zeichen von `d`; nach SG-G4 ist das näher zu prüfen. Beleg fehlt (Unicode-Codechart U+1760 und Omniglot, Tagbanwa nicht gelesen) | offen | 2026-12-18 |

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| `src/21-philippine.js` | vollständig |
| Unicode 17, Kapitel 17 | Ausschnitt |
| Omniglot, Tagbanwa | nur Suchtreffer |
| Unicode-Codechart U+1760 | nicht gelesen |
| Erstquellen in der Schrift (ZL-B12 Punkt 2) | nicht gelesen |

## Offene Punkte

- Zeichenliste `tagbanwa-zeichenliste.md` anlegen (neun Spalten, IPA, Beispiele).
- E4 und E5 klären.
