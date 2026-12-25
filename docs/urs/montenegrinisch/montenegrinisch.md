# Montenegrinisch: Zeichenliste und Schema

Stand: 06.12.2026. Issue #271, Meilenstein 1.8.4. Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `montenegrinisch-zeichenliste.md`. Fragen und Widersprüche: `montenegrinisch-fragen.md`. Zusammenhänge: `akzent-slawisch.md` (Akut bei `cnr`) und `docs/urs-allgemein/urs-beispiele.md` (Spalte „Beispiel“).

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Montenegrin alphabet](https://en.wikipedia.org/wiki/Montenegrin_alphabet) | vollständig |
| [Wikipedia en: Gaj's Latin alphabet](https://en.wikipedia.org/wiki/Gaj%27s_Latin_alphabet) | vollständig |
| [Omniglot: Montenegrin](https://www.omniglot.com/writing/montenegrin.htm) | Ausschnitt (Seitentext gelesen; die Alphabettabellen fehlen im Text, das Excel ist nicht lesbar; der kyrillische Beispieltext stammt laut Omniglot aus ru.wikipedia) |
| [mylanguages.org: Montenegrin Alphabet](https://mylanguages.org/montenegrin_alphabet.php) | vollständig (30 Buchstaben mit IPA, bestätigt M5; ś und ź fehlen dort) |
| `src/00-cyrillic-basis.js` (`CORE`, `mk`, Karte `sr`) | vollständig |
| `src/49-generic.js` (`convertGeneric`), `src/41-context.js` (`CTX`) | vollständig (Stand `main`, 06.12.2026) |
| `src/43-keysof.js` (Blob `2470fb3f`), `src/47-interface.js` (Blob `e9f3efbe`, Stelle von `POSTPROCESS`) | vollständig (06.12.2026) |
| `src/32-cyrillic-kartvelian.js` (Karte `cnr`) | Ausschnitt (nur Suchausschnitt) |
| `docs/urs/varianten/varianten.md` | vollständig (Stand `main`, 06.12.2026) |
| `docs/urs-1.8.4/akzent-slawisch.md` | vollständig |
| [eurphon.info](https://eurphon.info/) | Ausschnitt (Startseite gelesen; kein Eintrag für Montenegrinisch; Serbisch (Standard Ekavian) ist vorhanden) |
| languages.fandom.com, worldlanguages.fandom.com (Seite „Montenegrin“) | nicht gelesen (Abruf fehlgeschlagen) |

## Ist-Stand

- Eine URS zu Montenegrinisch gab es bisher nicht (Suche in `docs/` nach „Montenegrin“: nur `varianten.md`; Dateinamen nicht geprüft).
- Das Schema `cnr` ist `SCHEMES.sr.map` plus `ś` → с und U+0301, `ź` → з und U+0301 (`src/32-cyrillic-kartvelian.js`). `sr` besteht aus `CORE` (a b v d e z k l m n o p r s t u f) und den Ergänzungen in `src/00-cyrillic-basis.js`; `q`, `w`, `x`, `y` sind dort nicht abgebildet. (Stand vor #282; seit #282 bilden `sr` und `bs` `q w x y`, `tj` und `cj` ab, siehe `serbisch.md`.)
- `varianten.md` D8: `sr` und `bs` werden in 1.8.5 durch `bsc` ersetzt, `cnr` bleibt getrennt und baut dann auf `bsc` auf.
- `convertGeneric`: Kontextfunktionen (`CTX`) sehen nur das vorige Ausgabezeichen. Die Großschreibung prüft nur den ersten Buchstaben des Treffers, ein Wortbezug fehlt. Dadurch sind M9 (`lJ`, `nJ`, `dŽ`) und M13 (`Q`, `X` in Wörtern aus Großbuchstaben) ohne Änderung nicht umsetzbar; M11 und M12 gehen über feste Schlüssel (z. B. `ya`, `ye`).
- `akzent-slawisch.md` nennt `cnr` in E2 (Akut), E5 (Kollision mit ś und ź wird nicht behandelt) und E10 (Taste ´). Ob der Akut gebaut ist, ist nicht gelesen.
- Eine Nachbildung des Schemas gibt den kyrillischen Beispieltext von Omniglot Zeichen für Zeichen wieder. Die Eingabe-Engine ist nur in `convertGeneric` und `CTX` gelesen, die Nachbildung ist kein Test des Programms.
- Nicht gelesen: Hinweise, App-Beispiele (`src/36-examples-a.js` nur als Suchausschnitt), Schriftart, Tests.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| M1 | Die Doku führt. Das Schema wird aus der Zeichenliste neu aufgebaut. Erst `docs/`, dann Code. | bestätigt | 05.12.2026 |
| M2 | Ablage: `docs/urs-1.8.4/`, Issue #271, Meilenstein 1.8.4. | bestätigt | 05.12.2026 |
| M3 | Zwei Branches: `docs-urs-beispiele-montenegrinisch` (Doku) und `code-schema-montenegrinisch` (Schema). | bestätigt | 05.12.2026 |
| M4 | Die Zeichenliste hat die Abschnitte A (Buchstaben), B (Aliase), C (q, w, x, y), D (Akut) und E (Trenner und Großschreibung). Beispiele nach B2 bis B6. | bestätigt | 05.12.2026 |
| M5 | Alle 32 Buchstaben der Zeichenliste (Eingabe, IPA, Beispiel), in Gruppen zu zehn Zeilen durchgegangen. | bestätigt | 05.12.2026 |
| M6 | Zusätzliche Eingaben: `zj` für ź, `sj` für ś, `tj` und `cj` für ć. | bestätigt | 05.12.2026 |
| M7 | Aliase `dj`, `zh`, `ch`, `dzh` und `sh` bleiben (F1). Belegt ist nur `dj`; die übrigen sind Entscheidung des Nutzers. | bestätigt | 05.12.2026 |
| M8 | Der Trenner `\` verhindert Digraphe (`lj`, `nj`, `dž`) und die Eingaben aus M6 (F2). | bestätigt | 05.12.2026 |
| M9 | Digraphe in jeder Großschreibung (`Lj`, `LJ`, `Nj`, `NJ`, `Dž`, `DŽ`), auch in der Wortmitte, ergeben Љ, Њ und Џ (F3). Auch `lJ`, `nJ` und `dŽ` (nur der zweite Buchstabe groß) ergeben Љ, Њ und Џ (F9). | bestätigt | 05.12.2026 |
| M10 | `c`, `s` und `z` ergeben immer ц, с und з, auch bei ASCII-Schreibung (F4). | bestätigt | 05.12.2026 |
| M11 | `qu` → кв (das `u` entfällt), `q` allein → кв, `w` → в, `x` → кс. | bestätigt | 05.12.2026 |
| M12 | `y` → ј direkt vor einem Vokal (`a e i o u`), sonst и. | bestätigt | 05.12.2026 |
| M13 | Großschreibung: `Q` und `Qu` → Кв, `QU` → КВ, `X` → Кс, `W` → В, `Y` → Ј oder И nach M12; in Wörtern aus lauter Großbuchstaben `Q` → КВ, `X` → КС. | bestätigt | 05.12.2026 |
| M14 | Je Zeile zwei bis drei Beispiele (Regel B10 in `docs/urs-allgemein/urs-beispiele.md`, eingetragen mit PR #342 am 08.12.2026; gilt für neue und überarbeitete Tabellen). | bestätigt, als B10 eingetragen | 05.12.2026 |
| M15 | Die Großschreibung der Digraphe nach M9 (auch `lJ`, `nJ`, `dŽ`) und von `Q` und `X` in Wörtern aus Großbuchstaben (M13) setzt je Schema eine Vorverarbeitung und eine Nachbearbeitung um (Konverter nach Schematyp, Nachbearbeitung nach Schema-Id); `convertGeneric` bleibt unverändert. Das gilt für `cnr` und für `sr`, `bs` und `mk` (S3, K5), später für `bsc` (Serbisch, Bosnisch, Kroatisch); `bsc` bildet dann auch `q`, `w`, `x`, `y` nach M11 und M12 ab (Weg A). Andere Schemata bleiben unverändert. | bestätigt (Wortlaut neu gefasst 06.12.2026, Option 1); bisheriger Wortlaut („Schalter in `convertGeneric`“) in Commit `81525df`; das Verhalten nach M9 und M13 bleibt wie bestätigt | 06.12.2026 |
| M16 | Zeitpunkt (Option 2, nach S3 angepasst): In 1.8.4 bekommt `cnr` eine eigene Karte (`SCHEMES.sr.map` plus `q w x y` nach M11 und M12) und das Verhalten aus M15; ebenso `sr`, `bs` und `mk` (`q w x y` nach M11 und M12; `sr` und `bs` zusätzlich `tj` und `cj`, `mk` zusätzlich `ǵ` und `ḱ`). In 1.8.5 übernimmt `bsc` Karte und Nachbearbeitung von `sr` und `bs` (`docs/urs/bosnisch-serbisch-kroatisch/`), `cnr` baut dann auf `SCHEMES.bsc.map` auf. | bestätigt (Wortlaut neu gefasst 06.12.2026, Option 1); bisheriger Wortlaut („`sr` und `bs` bleiben in 1.8.4 unverändert“, „Schalter“) in Commit `64e2d95`; Zeitpunkt nach S3 | 06.12.2026 |
| M17 | Folgen von M6 bekannt und gewollt: Für zwei einzelne Buchstaben statt ś, ź, ć braucht es den Trenner `\` (`s\jutra` → сјутра, `c\jelina` → цјелина; F7, F11). ś und ź über den Akut (`s´`) ergeben dieselbe Ausgabe wie `ś` (с plus U+0301), es gibt keine Kollision (F8). | bestätigt | 06.12.2026 |

## Offene Punkte

- Die Beispiele sind mit einer Nachbildung der Regeln berechnet, nicht mit der Engine; Ausnahmen sind in der Spalte als Omniglot oder Wikipedia belegt.
- Fragen: `montenegrinisch-fragen.md` (keine offen, Stand 06.12.2026).
- Link zum Bearbeiten der Tabelle auf GitHub: nicht belegt; Layout von Zeichenliste und App im Browser am 06.12.2026 geprüft und bestätigt.
- Ids, Schemadateien in `src/`, App-Beispiele (genau drei), Hinweise, Tests: Code und Tests brauchen eine eigene Bestätigung.
- Regel B10 in `docs/urs-allgemein/urs-beispiele.md`: eigener Branch und PR, die Datei wird vorher neu gelesen.
- 1.8.5: Entscheidung zu `bsc` (M15, M16) kommt nach `docs/urs/bosnisch-serbisch-kroatisch/` (D12 in `varianten.md`, neue Datei `bsc.md`) und in ein neues Issue.
- Hinweistext der App zum Trenner `\` bei Montenegrinisch: nicht entschieden.
