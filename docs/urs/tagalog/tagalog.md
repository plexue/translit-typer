# Tagalog (Baybayin), Entscheidungen

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.
Alle Einträge sind Entwurf oder Annahme, außer E2 bis E6 (bestätigt).

## Kopf

- Schema-Id: `bay`, Bezeichnung "Baybayin (Tagalog)", in `src/21-philippine.js` (Blob `b40f060e`). Die Schemata `hnn`, `buh` und `tbw` stehen in derselben Datei; ihre URS liegen in `docs/urs/hanunoo/`, `docs/urs/buhid/` und `docs/urs/tagbanwa/` (noch nicht angelegt).
- Ordner: `docs/urs/tagalog/` (AU-O2). Region und Hilfeseite: nicht gelesen.
- Zeichenliste: `tagalog-zeichenliste.md`. Fragen: `tagalog-fragen.md`.

## Ist-Stand (Schema, aus dem Code gelesen, mit einer eigenen Nachbildung der Regeln berechnet, nicht mit der Engine)

- 3 Vokale, 15 Konsonanten (mit `ra` U+170D), die Vokalzeichen U+1712 und U+1713 und das Endzeichen U+1715.
- Aliasse: `c` und `q` ergeben `k`, `f` ergibt `p`, `v` ergibt `b`, `z` ergibt `s`. `ñ` ergibt `ny`; `e` wird wie `i`, `o` wie `u` geschrieben. Der Backslash wird übersprungen.
- `,` ergibt U+1735; `.` ergibt U+1736, aber nur am Wortende oder vor Leerraum.
- Nicht erzeugt: U+1714 und U+171F.
- Die Wörter `ng` und `mga` ergeben heute ᜅ᜕ und ᜋ᜕ᜄ und sind damit falsch (E6).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 25 Zeilen: 3 Vokale, 15 Konsonanten, 2 Vokalzeichen, U+1714, U+1715, U+171F, 2 Satzzeichen. Zeichenliste siehe `tagalog-zeichenliste.md`. Quellen: Unicode 18, Wikipedia (en), Omniglot | Annahme | 2026-12-18 |
| E2 | Ordner und Schema-Id | Je Schrift ein Ordner: `tagalog` (Baybayin, Id `bay`), `hanunoo` (`hnn`), `buhid` (`buh`), `tagbanwa` (`tbw`) | bestätigt (Nutzer: "Die Ordnernamen stimmen", 2026-12-18) | 2026-12-18 |
| E3 | Endkonsonanten und Varianten | Drei Varianten, zwischen denen der Nutzer umschaltet: A (Pamudpod U+1715, Standard), B (Krus-Kudlit U+1714), C (ohne Endkonsonanten). Die Abschnitte der Zeichenliste sind die Varianten (ZL-B9, HS-W10). Regeltyp 12 (HS-W14, Branch `docs-regeltyp-12-endkonsonant`) | bestätigt (Nutzer: "Ich möchte zwischen den Varianten A, B und C hin und her schalten können." und "A ist standard.", 2026-12-18); Parameter: Entwurf | 2026-12-18 |
| E4 | IPA | Variante B nach Omniglot, Tagalog (Zusatzwerte, Bereiche mit Tilde nach ZL-Z11); Grundwerte der Konsonanten nach Wikipedia (en). Zeile 14: `[ɾ], [r]` | bestätigt (Nutzer: "Nimm Variante B", "1. C", 2026-12-18) | 2026-12-18 |
| E5 | `ra` | `r` ergibt ᜍ; keine eigene Eingabe für ᜇ als `r` | bestätigt (Nutzer: "2. A", 2026-12-18) | 2026-12-18 |
| E6 | `ng` und `mga` als Wörter | Die Kurzformen werden vor der Umwandlung in die Vollform aufgelöst: `ng` zu `nang`, `mga` zu `mangá` (geschrieben `manga`). Das gilt nur für das ganze Wort, in jeder Schreibung von Groß- und Kleinbuchstaben (`Ng`, `NG`, `Mga`); Wörter wie `ngayon` und `ngiti` bleiben unberührt, ebenso Formen mit Bindestrich oder Apostroph. Ein `+` oder `\` unmittelbar vor dem Wort lässt die Form unverändert (`+ng` ergibt ᜅ᜕). Die Regel ist eine Vorverarbeitung (Parameter je Schrift, HS-W6), kein neuer Regeltyp. Sie gilt für `bay`, `hnn`, `buh` und `tbw`; die drei anderen URS verweisen auf diesen Eintrag. Beleg: Wikipedia (en), Tagalog language: abbreviations, pronounced nang [naŋ] and mangá [mɐˈŋa]; Wikivoyage, Tagalog phrasebook | bestätigt (Nutzerauftrag, 2026-12-18: "Die Formen mga und ng im Tagalog sollten für die Philippinischen Silbenschriften in ihre Vollform aufgelöst werden"; Frage 1 Option A, Frage 2 Option A, Frage 3: "Tagalog.md reicht"); Parameter: Entwurf | 2026-12-18 |
| E7 | Aliasse und Sonderformen | `c`, `q`, `f`, `v`, `z` als Aliasse, `ñ` ergibt `ny`, `e` und `o` wie `i` und `u`: Verhalten des Schemas, nicht neu entschieden | Annahme | 2026-12-18 |

## Regeln

Vorverarbeitung (E6, Parameter): Wörter `ng` und `mga`, Ersetzung `nang` und `manga`, Wortgrenze: Leerraum, Satzzeichen oder Textrand, keine Buchstaben, kein Apostroph; Unterdrückung mit `+` oder `\` unmittelbar vor dem Wort.

Regeltyp 12 (Endkonsonant, E3 und HS-W14): Zeichen je Variante (A U+1715, B U+1714, C keines); Auslöser: ein Konsonantenbuchstabe, auf den kein Vokalbuchstabe folgt; `ng` ist ein Konsonant. Parameter: Entwurf.

## Beispiele (Test aus HS-W3, Ausgabe Annahme, mit eigener Nachbildung berechnet)

| Eingabe | Variante A | Variante B | Variante C |
|---|---|---|---|
| Araw ng mga Patay | ᜀᜍᜏ᜕ ᜈᜅ᜕ ᜋᜅ ᜉᜆᜌ᜕ | ᜀᜍᜏ᜔ ᜈᜅ᜔ ᜋᜅ ᜉᜆᜌ᜔ | ᜀᜍ ᜈ ᜋᜅ ᜉᜆ |
| ng | ᜈᜅ᜕ | ᜈᜅ᜔ | ᜈ |
| +ng | ᜅ᜕ | ᜅ᜔ | (leer) |
| ngayon | gleich wie heute | gleich wie heute | gleich wie heute |
| kakampi | ᜃᜃᜋ᜕ᜉᜒ | ᜃᜃᜋ᜔ᜉᜒ | ᜃᜃᜉᜒ |
| baybayin | ᜊᜌ᜕ᜊᜌᜒᜈ᜕ | ᜊᜌ᜔ᜊᜌᜒᜈ᜔ | ᜊᜊᜌᜒ |

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| `src/21-philippine.js` | vollständig |
| Unicode 18, Codechart U+1700 | Ausschnitt |
| Unicode 17, Kapitel 17 | Ausschnitt |
| Wikipedia (en), Baybayin | Ausschnitt |
| Wikipedia (en), Tagalog phonology | Ausschnitt |
| Wikipedia (en), Tagalog language (ng und mga) | Ausschnitt |
| Omniglot, Baybayin und Omniglot, Tagalog | Ausschnitt |
| fsymbols.com, Baybayin; Treeet, Baybayin Translator; Wikivoyage, Tagalog phrasebook | Ausschnitt |
| languages.fandom.com, eurphon.info | nicht geprüft |
| Erstquellen in der Schrift (ZL-B12 Punkt 2) | nicht gelesen |
| `src/34-regions.js`, Hilfeseite, Tests, `script.js` (Philippinen-Teile) | nicht gelesen |

## Hinweise

- Baybayin hat nach Wikipedia (en) 17 Buchstaben (3 Vokale, 14 Konsonanten); `ra` (U+170D) und U+171F sind spätere Ergänzungen, ᜇ stand ursprünglich für `da` und `ra`.
- Das Krus-Kudlit führte Francisco López 1620 ein; das Pamudpod kam später hinzu (Wikipedia (en), Baybayin). Nach fsymbols.com schreiben heutige Nutzer überwiegend mit dem Krus-Kudlit.
- Variante C entspricht der Schreibung vor 1620 (fsymbols.com). Dort wird `ng` aus E6 zu ᜈ, weil auch das End-`ng` entfällt.

## Offene Punkte

Siehe `tagalog-fragen.md`.
