# Pahawh Hmong

Datum: 2026-12-19. Issue: #638. Meilenstein: keiner. Schema-ID: offen. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-19): "Urs pahawh Hmong erstellen" und "Erstelle den Ordner und die drei Dateien". Hervorgegangen aus #615.

## Ist-Stand

- Pahawh Hmong fehlt im Bestand. Titelsuche am 2026-12-19 ohne Treffer (nur #615 nennt die Schrift als fehlend); auf `main` gibt es keinen Ordner `docs/urs/pahawh-hmong/` (Stand `15a0efb4`). `src/` ist nicht gelesen.
- Unicode-Block "Pahawh Hmong" (U+16B00 bis U+16B8F), seit Unicode 7.0 (Juni 2014). ISO 15924: Hmng. Schreibrichtung links nach rechts (en.wikipedia.org: Pahawh Hmong).
- Erfunden 1959 von Shong Lue Yang fuer Hmong Daw und Hmong Njua. Es gibt vier Stufen; Stufe 2 (1965) und Stufe 3 (1970) sind in Gebrauch, Stufe 4 (1971) dient als Kurzschrift, Stufe 1 gilt als heilige Quellschrift (en.wikipedia.org).
- Eine Silbe besteht aus Reim, Ton und Anlaut; die Schreibreihenfolge ist Reim vor Anlaut. Der Anlaut `k` und der Reim `au` auf mittlerem Ton werden nicht geschrieben; ein Nullanlaut hat ein eigenes Zeichen (en.wikipedia.org; omniglot.com).
- 20 Anlautbuchstaben ergeben mit Punkt oder Haken 60 Anlaute; 26 Reimbuchstaben stehen fuer 13 Reime; Toene stehen als Diakritika U+16B30 bis U+16B36 (en.wikipedia.org).
- Eigene Ziffern 0 bis 9 (U+16B50 bis U+16B59), Satzzeichen, Rechenzeichen, Logographen und Clanzeichen (en.wikipedia.org).
- Schriftart laut en.wikipedia.org: Noto Sans Pahawh Hmong; nicht geprueft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Ordnername | `pahawh-hmong` (Name der Schrift, wie `ahom` und `miao-pollard`; AU-O2 nennt sonst die Sprache) | Annahme | 2026-12-19 |
| E2 | Aufbau | Drei Dateien: `pahawh-hmong.md`, `pahawh-hmong-zeichenliste.md`, `pahawh-hmong-fragen.md` (AU-G1) | Annahme | 2026-12-19 |
| E3 | Spalten der Zeichenliste | Neun Spalten nach ZL-Z10 | Annahme | 2026-12-19 |
| E4 | Aufnahme der Schrift | Pahawh Hmong wird als neue Schrift aufgenommen (Nutzerauftrag, #638) | Annahme | 2026-12-19 |
| E5 | Zeichenliste | Entwurf: die 20 Anlautbuchstaben der Stufen 2 bis 4. Reime, Diakritika, Ziffern und Zeichen folgen. | Entwurf | 2026-12-19 |

Alle weiteren Fragen (Stufen, Eingabe, Sprache, Umfang, Regeltyp) stehen in `pahawh-hmong-fragen.md` und sind nicht entschieden.

## Hinweise

- Der Kontextmechanismus (Reihenfolge, stummes `k`, stummes `au`) passt in keinen der Regeltypen 1 bis 11 aus `docs/urs-allgemein/hilfe-und-schema.md`. Ein neuer Regeltyp braucht erst eine Entscheidung dort, dann Code (HS-W6). Die Nummer ist offen, weil Branches `docs-regeltyp-*` bestehen (nicht gelesen).
- Die Hilfeseite entsteht aus dieser URS (HS-W1, HS-W9); sie wird nicht von Hand geschrieben.
- Zeichenregel: `docs/` ist ausgenommen; Code schreibt Zeichen ab U+10000 als `\u{X...}` (siehe `docs/urs/miao-pollard/miao-pollard.md`, E19).

## Quellen und Lesestand

| Quelle | Lesestand (2026-12-19) |
|---|---|
| https://en.wikipedia.org/wiki/Pahawh_Hmong | vollstaendig gelesen (bis Keyboard-Links); Bilder nicht lesbar |
| https://www.omniglot.com/writing/pahawhhmong.htm | Text gelesen; die Charts sind Bilder und nicht lesbar |
| https://de.wikipedia.org/wiki/Pahawh_Hmong | nur Suchausschnitt |
| https://www.pahawh.com/ | nur Suchausschnitt |
| http://scriptum.bplaced.net/indochina/pahawh.html | nur Suchausschnitt |
| https://fsymbols.com/emoji/collections/hmong-daw/ | nur Suchausschnitt |
| https://trymeshk.com/writing-systems/pahawh-hmong | nur Suchausschnitt |
| https://literatureatlas.com/script/pahawh-hmong/ | nur Suchausschnitt |
| http://hmonglessons.com/the-hmong/hmong-language/pahawh-writing-system/ | nur Suchausschnitt |
| r12a, Everson N4175, Unicode-Chart, Smalley et al. (1990) | nicht gelesen |
| `docs/urs-allgemein/` (alle sieben Dateien), `TODO.md`, #615, #616, `docs/urs/miao-pollard/miao-pollard.md` | vollstaendig gelesen |

## Offene Punkte

Siehe `pahawh-hmong-fragen.md`.
