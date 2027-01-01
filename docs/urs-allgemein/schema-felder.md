# Felder der Schemadatei und des Manifests

Datum: 2026-12-24. Status: Entwurf; die Felder aus SS-F1 bis SS-F24 stehen als bestätigt, alles andere als Annahme. Bezug: `docs/urs-allgemein/schema-struktur.md` (SS-F1 bis SS-F24), `docs/urs/editor/editor.md` (E11 bis E13, E16), `docs/urs-allgemein/hilfe-und-schema.md` (HS-W14, HS-W18, HS-W19), `docs/urs/schemaliste/schemaliste.md`. Ergänzt 2026-12-24: SS-F25 bis SS-F28 und SS-F30 (Annahme). Ergänzt 2026-12-24: SS-F32 (Annahme). Ergänzt 2026-12-24: SS-F33 (Annahme). Ergänzt 2026-12-24: SS-F34 (Annahme). Ergänzt 2026-12-24: SS-F35 (Annahme). Ergänzt 2026-12-24: SS-F36 (Annahme). Berichtigt 2026-12-26: Die Zeile `thaana` bei den Konverterdaten entfällt, `thaa` nutzt `rules` (DV11, DV15). Ergänzt 2026-12-26: SS-F38 (Annahme). Ergänzt 2026-12-28: SS-F42 und SS-F44 (Feld `variants`, bestätigt) und Feldreihenfolge (Entwurf). Ergänzt 2026-12-31: `quotes` (SS-F48, Annahme). Ergänzt 2026-12-31: SS-F49 (`ruleType` als Liste, `rules` je Regeltyp; Annahme). Ergänzt 2026-12-31: SS-F50 (`rules` bei Regeltyp 10; Annahme). Ergänzt 2026-12-31: SS-F51 (`noCase`, Annahme). Ergänzt 2027-01-01: SS-F52 (`examples` entfällt, `exampleText` aus der Textdatei; bestätigt, Verbindung der Zeilen und Feldposition Annahme).

Quellen, vollständig gelesen am 2026-12-24 (Stand `main` 1880c023): `src/49-generic.js`, `src/47-interface.js`, `src/47l-variants.js`, `src/50-helpers.js` und 36 Dateien mit Konvertern (`src/03-thai-lao.js`, `src/06-hangul.js`, `src/07-kana.js`, `src/09-nko.js`, `src/10-adlam.js`, `src/14-bassa.js`, `src/15-garay.js`, `src/18-medefaidrin.js`, `src/21-philippine.js`, `src/22-nusantara.js`, `src/23-myanmar-khmer.js`, `src/24-tai.js`, `src/25-near-east.js`, `src/26-tibetan.js`, `src/27-sinhala.js`, `src/29c-kitab.js`, `src/31-bopomofo-lisu.js`, `src/32-cyrillic-kartvelian.js`, `src/44-abugida-engine.js`, `src/45-telex-engine.js` und die Dateien `src/35a-` bis `src/35z-` aus `docs/urs/schemaliste/schemaliste.md` SL5). Zusätzlich vollständig gelesen am 2026-12-24: `src/01-indic.js` (`buildIndic`), `src/33-south-asia-more.js`, `src/41-context.js`, `src/43-keysof.js`, `src/42-slawisch-akzent.js`, `src/42a-bulgarisch-jo.js`, `src/42b-gagausisch.js`, `src/42c-tschetschenisch.js`, `src/42d-awarisch.js`, `src/42e-tsesisch.js`, `src/42f-karatschai-balkarisch.js`. Ausschnitt: `src/47h-vowels-register.js`, `script.js` und `src/35r-swahili-ajami.js` (nur zu `vowelsDefault`), `src/35m-xiaoerjing.js` (nur zu `XEJ_LINXIA`).

## Manifest

| Feld | Typ | Pflicht | Standard | Quelle | Status |
|---|---|---|---|---|---|
| `schemaVersion` | ganze Zahl | ja | - | SS-F13, SS-F4 | bestätigt |
| `schemes` | Liste von Einträgen, Reihenfolge wie `docs/urs/schemaliste/schemaliste.md` | ja | - | SS-F14, SS-F15 | bestätigt |
| `regions` | Liste von Namen | ja | - | SS-F15 | bestätigt |
| `scriptGroups` | Liste von Namen | ja | - | SS-F15 | bestätigt |

Eintrag in `schemes`:

| Feld | Typ | Pflicht | Standard | Quelle | Status |
|---|---|---|---|---|---|
| `id` | Zeichenkette | ja | - | SS-F12 | bestätigt |
| `label` | Zeichenkette | ja | - | SS-F8 | bestätigt |
| `region` | Name aus `regions` | ja | - | SS-F8, SS-F15 | bestätigt |
| `scriptGroup` | Name aus `scriptGroups` | ja | - | SS-F8, SS-F15 | bestätigt |
| `builtin` | Wahrheitswert (Bestandsschrift ohne Schemadatei) | nein | `false` | SS-F17, SS-F34 | bestätigt; Befüllung: Annahme (SS-F34) |

## Schemadatei: Kopf

| Feld | Typ | Pflicht | Quelle | Status |
|---|---|---|---|---|
| `id` | Zeichenkette | ja | SS-F16 | bestätigt |
| `label` | Zeichenkette | ja | SS-F16 | bestätigt |
| `region` | Name | ja | SS-F16 | bestätigt |
| `scriptGroup` | Name | ja | SS-F16 | bestätigt |
| `schemaVersion` | ganze Zahl | ja | SS-F13, SS-F16 | bestätigt |

## Schemadatei: Felder

| Feld | Typ | Standard | Code-Name | Quelle | Status |
|---|---|---|---|---|---|
| `map` | Objekt Eingabe zu Ausgabe; Schlüssel in Kleinschreibung, bei exakten Eingaben (HS-W5 (4)) wie in der Zeichenliste | - | `map` | SS-F7, SS-F36 | bestätigt (Feld); Schlüssel: Annahme (SS-F36) |
| `upper` | Objekt Eingabe zu Ausgabe für Großschreibung | fehlt | `upper` | SS-F7 | bestätigt |
| `upperMid` | Wahrheitswert | `false` | `upperMid` | SS-F7 | bestätigt |
| `noCase` | Wahrheitswert | `false` | `noCase` | SS-F7 | bestätigt |
| `finalSigma` | Wahrheitswert | `false` | `finalSigma` | SS-F7 | bestätigt |
| `type` | Zeichenkette (Konvertername wie im Code, SS-F28) | fehlt = nur direkte Zuordnung | `type` | SS-F6, SS-F7, SS-F28 | bestätigt (Feld); Bedeutung: Annahme |
| `ruleType` | ganze Zahl (Regeltyp nach HS-W6); bei mehreren Regeltypen Liste ganzer Zahlen in aufsteigender Reihenfolge (SS-F49) | fehlt = nur direkte Zuordnung | neu | SS-F28, SS-F49 | Annahme |
| `rtl` | Wahrheitswert | `false` | `rtl` | SS-F3, SS-F7 | bestätigt |
| `vertical` | Wahrheitswert | `false` | `vertical` | SS-F3, SS-F7 | bestätigt |
| `bufferUnit` | `wort`, `silbe` oder `wort-auswahl` | `wort` | im Code nicht gelesen | SS-F1, SS-F3, E16 | bestätigt |
| `quotes` | Objekt `{ open, close }` (je ein Zeichen oder eine Zeichenkette) | fehlt = Anführungszeichen bleiben unverändert | neu | SS-F48, AZ4 | Annahme (Nutzer, Option A, 2026-12-31) |
| `variantTitle` | Zeichenkette | fehlt | `variantTitle` | SS-F9 | bestätigt |
| `variants` | Liste von `{ key, label, map, ruleType, rules }`, erster Eintrag ist der Standard; jeder Eintrag trägt die volle Tabelle der Variante, `ruleType` und `rules` nur, wo die Variante sie braucht; die oberste Ebene wiederholt die Tabelle der Standardvariante | fehlt | `variants` | SS-F5, SS-F9, SS-F42, SS-F44 | bestätigt (Nutzer, 2026-12-28) |
| `vocalize` | Wahrheitswert | `false` | `vocalize` | SS-F9 | bestätigt |
| `vowelsDefault` | Wahrheitswert (Vokalzeichen-Schalter je Schrift gespeichert, anfangs an) | `false` | `vowelsDefault` | SS-F23, SS-F7 | bestätigt |
| `latinOut` | Wahrheitswert | `false` | `latinOut` | SS-F9 | bestätigt |
| `examples` | entfällt (SS-F52) | - | `EXAMPLES` | SS-F9, SS-F25, SS-F52 | entfällt (Nutzer, Option A, 2027-01-01) |
| `notes` | Zeichenkette | fehlt | `NOTES` | SS-F9 | bestätigt |
| `exampleText` | Zeichenkette: die Zeilen der Textdatei, durch Zeilenumbruch verbunden, ohne Zeilenumbruch am Ende; fehlt ohne Textdatei | fehlt | `EXAMPLE_TEXTS` | SS-F11, SS-F52 | bestätigt; Verbindung der Zeilen: Annahme |
| `rules` | Objekt (Parameter des Regeltyps; bei Regeltyp 15 `sets` und `table`, HS-W19; bei Regeltyp 11 `digits`, `after`, `double`, `suppress`; bei Regeltyp 13 `marks`, `vowels`, `script`, `suppress`, SS-F47; bei Regeltyp 10 `sets`, `table`, `capital`, SS-F50); bei einer Liste in `ruleType` ein Objekt mit je einem Eintrag pro Regeltyp, Schlüssel ist die Nummer als Zeichenkette (SS-F49) | fehlt | `CTX` (Regeltyp 10: `mhr`, `mrj`; Regeltyp 15: übrige Kennungen mit `CTX`, außer Palochka) | SS-F10, SS-F22, SS-F32, SS-F38, SS-F47, SS-F49, SS-F50 | bestätigt; Aufbau bei Regeltyp 15: bestätigt (HS-W19); Werte je Schrift: Entwurf; Aufbau bei Regeltyp 11: Annahme (SS-F32); Form bei mehreren Regeltypen: Entwurf (SS-F49); Aufbau bei Regeltyp 10: Annahme (SS-F50) |
| `markdownReserved` | Liste von Zeichenketten: die belegten Inline-Zeichen aus `*`, `~`, `` ` `` und `_`, je ein Zeichen, in dieser Reihenfolge; belegt heißt erstes oder letztes Zeichen eines Schlüssels von `map` (E18) | fehlt | neu | E13, E18, SS-F35 | bestätigt (Feld, E13); Ableitung: Annahme (SS-F35) |
| `data` | Objekt (Konverterdaten, Aufbau je Typ im nächsten Abschnitt) | fehlt | je Typ verschieden | SS-F18 | bestätigt (Nutzer, Option A, 2026-12-24) |

Reihenfolge der Felder, die der Generator schreibt (Entwurf, 2026-12-28): `id`, `label`, `region`, `scriptGroup`, `schemaVersion`, `rtl` oder `vertical` (nur wenn wahr), `noCase` (nur mit Zeile "Groß- und Kleinschreibung"), `bufferUnit`, `quotes` (nur mit Zeile "Anführungszeichen"), `map`, `ruleType` und `rules` (nur mit Regeltyp), `markdownReserved` (nur wenn belegt), `variantTitle` (nur mit Zeile "Variantentitel"), `variants` (nur mit Zeilen "Variante"), `exampleText` (nur mit Textdatei), `notes`. Quelle: SS-F35, SS-F42, SS-F44; Option A (Nutzer, 2026-12-28).

## Abbildung URS zu Schemadatei

Status aller Zeilen: Annahme (Nutzer, 2026-12-24).

| URS | Schemafeld | Quelle |
|---|---|---|
| Kopf, "Schema-Id" | `id` | HS-W14 |
| Kopf, "Bezeichnung" | `label` | SS-F26 |
| Kopf, "Region" | `region` | SS-F26 |
| Kopf, "Schriftgruppe" | `scriptGroup` | SS-F26 |
| Kopf, "Richtung" | `rtl`, `vertical` | SS-F3 |
| Kopf, "Groß- und Kleinschreibung" | `noCase` | HS-W14, SS-F51 |
| Kopf, "Puffereinheit" | `bufferUnit` | SS-F3, SS-F26 |
| Kopf, "Anführungszeichen" | `quotes` | SS-F48, AZ4 |
| Kopf, "Variante", "Variantentitel" | `variants`, `variantTitle` | SS-F27 |
| Zeichenliste, Zeilen mit Regel "-" | `map` | HS-W5 (1), HS-W5 (4), SS-F36 |
| Zeichenliste, Zeilen mit Regeltyp | `ruleType`, `rules` | HS-W6, SS-F28 |
| Hinweise | `notes` | SS-F9, SS-F30 |
| Beispiele, Spalte Eingabe | kein Schemafeld | SS-F52 |
| `docs/beispieltexte/<region>/<id>.txt` | `exampleText` | SS-F11, SS-F52 |
| Generator (nicht aus der URS) | `schemaVersion` | SS-F4 |
| Generator, abgeleitet aus `map` | `markdownReserved` | E13, E18, SS-F35 |
| `schemaliste.md`, Tabelle "Regionen" | Manifest: `regions` | SL1, SS-F15 |
| `schemaliste.md`, Tabelle "Schriftgruppen" | Manifest: `scriptGroups` | SL1, SS-F15 |
| `schemaliste.md`, Tabelle "Schemata" (Reihenfolge, Bezeichnung, Region, Schriftgruppe) und Kopffelder der Schemadateien | Manifest: `schemes` mit `id`, `label`, `region`, `scriptGroup`; bei Ids ohne Schemadatei zusätzlich `builtin: true` | SL2, SL6, SS-F16, SS-F34 |
| Generator (nicht aus der URS) | Manifest: `schemaVersion` | SS-F4, SS-F13 |

## Konverterdaten (`data`) je Typ

Die Namen in `data` sind die Feldnamen aus dem Code. Abgeleitete Felder (`keys`, `ckeys`, `vkeys`, `fkeys`, `skeys`, `keysOf`) stehen nicht in der Schemadatei (SS-F18). Status aller Zeilen: Annahme (Lesen des Codes am 2026-12-24).

| Typ | Schemata | Felder in `data` | Datei |
|---|---|---|---|
| `rota` | `th`, `lo` | `rota` (Taste zu Liste von Zeichen), `ng` (Zeichen), `zwsp` (Wahrheitswert, nur `th`) | `src/03-thai-lao.js` |
| `kana` | `hira`, `kata` | `kana` (Tabelle), `kata` (Wahrheitswert) | `src/07-kana.js` |
| `cmap` | `he`, `ar`, `syr`, `sam`, `man`, `phn`, `uga`, `peo`, `armi` | keine; Zuordnung steht in `map` | `src/25-near-east.js`, `src/35w-imperial-aramaic.js` |
| `phil` | `bay`, `hnn`, `buh`, `tbw` | `cons`, `vow`, `si`, `su`, `kill` | `src/21-philippine.js` |
| `abugida` | `hi`, `bn`, `pa`, `gu`, `or`, `ta`, `te`, `kn`, `ml`, `as` (weitere Schriften der Engine nicht gezählt) | `cons`, `vow` (Liste aus Anlautzeichen und Vokalzeichen), `signs`, `startAlt`, `conjAlt`, `punct`, `virama`, `addak`, `tippi`, `finalVirama`, `range` | `src/01-indic.js`, `src/33-south-asia-more.js`, `src/44-abugida-engine.js` |
| `ntl` | `ntl` | `cons`, `pre`, `post`, `fin`, `tone`, `short` | `src/24-tai.js` |
| `tham` | `tth` | `cons`, `vow`, `sign`, `sakot`, `dig` | `src/24-tai.js` |
| `myanmar` | `my` | `cons`, `vow`, `fin` | `src/23-myanmar-khmer.js` |
| `khmer` | `km` | `cons`, `vow`, `sign` | `src/23-myanmar-khmer.js` |
| `sinhala` | `si` | `cons`, `ind`, `sign`, `hal`, `anu`, `vis` | `src/27-sinhala.js` |
| `tibetan` | `bo` | `cons`, `sub`, `vow`, `sign`, `tsheg`, `shad`, `nyis`, `dig`, `marks`; die Mengen `TB_PREFIX`, `TB_SUPER`, `TB_SUB` stehen im Code | `src/26-tibetan.js` |
| `nusa` | `jv`, `ban`, `sun`, `rej`, `bug` | `cons`, `murda`, `ind`, `sign`, `fin`, `vir`, `med`, `dig`, `punct`, `indE`, `dropCoda` | `src/22-nusantara.js` |

`thaa` hat kein `data`: Die Parameter von Regeltyp 16 stehen in `rules` (`consonants`, `vowels`, `sukun`, `alifu`, `separator`, `prenasal`; DV11, DV15, `src/schemes/thaa.json`).

`mr`, `ne`, `sa`, `mai`, `doi`, `hne`, `anp` sind im Code Kopien von `hi` mit eigenem `label` (`src/33-south-asia-more.js`). Ihre Daten stehen nach SS-F19 vollständig in der eigenen Schemadatei. `map` und `range` stehen bei `abugida` in der Datei (SS-F20, SS-F21). `keysOf` entsteht in `src/43-keysof.js` aus den Schlüsseln von `map`, nach Länge absteigend sortiert, und steht deshalb nicht in der Schemadatei (SS-F18).

Typen, deren Daten im Code als Konstanten stehen und nur über `map` in das Schema kommen (Beispiele: `hangul`, `adlam`, `bassa`, `nko`, `medef`, `garay`, `cprt`, `otk`, `todhri`, `perso`, `kitab`, `wolofal`, `hausa`, `jawipegon`, `xej`, `paiboon`): Das Format der Zusatzdaten ist offen, außer bei `xej`: Die Linxia-Tabelle steht dort vollständig aufgelöst als Tabelle Silbe zu Zeichenfolge in `data` (SS-F24).

## Offene Punkte

- `CTX` (SS-F22, HS-W18, HS-W19): `src/41-context.js` enthält Funktionen für 31 Kennungen. `ru` und `be` haben `e`, `ye`, `je`; `tt`, `myv`, `mdf` sind Kopien von `ru`; `el` hat `b`; 25 Kennungen (`uz`, `ky`, `tg` und 22 weitere, darunter `mhr`, `mrj`) haben nur `e` (Wortanfang `э`, sonst `е`). Weitere Dateien ergänzen `CTX`: `uk`, `bg`, `mk` (`src/42-slawisch-akzent.js`, `src/42a-bulgarisch-jo.js`), `gag` (`src/42b-gagausisch.js`), `ce` und `inh` (`src/42c-tschetschenisch.js`: `e` am Wortanfang und nach Vokal `э`, sonst `е`), `av` (`src/42d-awarisch.js`), `ddo` (`src/42e-tsesisch.js`), `krc` (`src/42f-karatschai-balkarisch.js`: `y` und `yy` mit Vokalbuchstabe davor oder danach; "davor" überspringt `\` und zählt `w` nicht als Vokal). Die Funktionen haben bis zu fünf Parameter `(atStart, afterVowel, prev, text, i)`; `gag`, `av`, `ddo` und `krc` lesen Folgezeichen aus `text`. Offen: Werte des Regeltyps 15 je Schrift (Mengen und Fälle nach HS-W19); Palochka (`av`, `ddo`) hat noch keinen Regeltyp; `el` ist im Code anzupassen (Verhaltensänderung, HS-W19).
- Zusatzdaten der Typen mit Konstanten im Code (siehe oben, außer `xej`) haben noch kein Format in `data`.
- `bufferUnit` kommt im gelesenen Code nicht vor; der Wert wird vom Generator aus dem Kopf der Themendatei geschrieben (SS-F3).
- Die Kennungen mit `CTX` sind nicht vollständig gezählt (mindestens 36). Die frühere Angabe "29 Kennungen außerhalb von `mhr` und `mrj`" galt nur für `src/41-context.js` und ist berichtigt.
- Herkunft von `upper`, `upperMid`, `finalSigma`, `vocalize`, `latinOut` und `vowelsDefault`: in HS-W14 nicht genannt, nicht entschieden (`noCase`: SS-F51).
- Parameter in `rules`: festgelegt für Regeltyp 10 bei `hy` (SS-F50), 11 (SS-F32), 13 (SS-F47), 15 (SS-F38) und 16 (SS-F37); für `mhr`, `mrj` und die übrigen Regeltypen nicht festgelegt (HS-W6, Entwurf).
- Köpfe der Themendateien: Nur `docs/urs/lisu/lisu.md` ist im Format HS-W14; Generator-Termin: HS-W9 (4) und (5).
- `markdownReserved` bei Schemata, deren `map` die belegten Zeichen nicht vollständig enthält (E18: `xej`, `thp`, `th`, `lo`, `mnt`, `mnc`, `sib`, `tod`): Der Generator leitet das Feld dort nicht ab (SS-F35); der Abschnitt "Konverter-Schemata" in `docs/urs/editor/editor.md` ist nicht gelesen.
