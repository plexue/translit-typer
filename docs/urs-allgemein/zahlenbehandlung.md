# Zahlenbehandlung: eigene und westliche Ziffern

Datum: 2026-12-08. Bezug: Issue #350, Meilenstein 1.8.8. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-08, Issue #350): „Für Ziffern z. B. möchte ich zukünftig die Behandlung vereinheitlichen (z.b. bei hindi: hindi-ziffern, # erzeugt westliche ziffern.“ Präzisiert am selben Tag: „Grob soll gelten: normale Ziffern = eigene Ziffern. #-Präfix = westliche Ziffern.“ und „g lass lepcha erstmal so“.

Gelesen am 2026-12-08 (Stand `main` c60cb5c0, Branch `doku-weg-ueber-urs` Commit `c08def1e`): vollständig `src/01-indic.js`, `03-thai-lao.js`, `09-nko.js`, `10-adlam.js`, `11-vai.js`, `13-osmanya.js`, `15-garay.js`, `17-mende.js`, `22-nusantara.js`, `23-myanmar-khmer.js`, `24-tai.js`, `26-tibetan.js`, `27-sinhala.js`, `28-mongolian-yi.js`, `29-perso-arabic.js`, `29a-sindhi-shahmukhi.js`, `29e-arabic-b.js`, `33-south-asia-more.js`, `34-regions.js`, `35-scriptgroups.js`, `35f-wolofal.js`, `35g-hausa-ajami.js`, `35h-meetei-mayek.js`, `35m-xiaoerjing.js`, `35n-uyghur-arabic.js`, `35o-kazakh-arabic.js`, `35p-berber.js`, `35q-kashmiri.js`, `35r-swahili-ajami.js`, `35s-newa.js`, `35t-lepcha.js`, `12-bamum.js`, `49-generic.js`. Ausschnitt (Codesuche, nur Fragmente mit Ziffernlogik): `18-medefaidrin.js`, `25-near-east.js`, `29b-arebica.js`, `29c-kitab.js`, `29d-perso-vowels.js`, `35c-ottoman.js`, `35e-jawi-pegon.js`, `35l-hungarian-extra.js`, `47k-hungarian-register.js`, `48-punctuation.js`, `tests/golden.json`. Nicht gelesen: `00*`, `02`, `04`, `05`, `06` bis `08`, `14`, `16`, `19` bis `21`, `30` bis `33b`, `35a`, `35b`, `35d`, `35i` bis `35k`, `35u` bis `35z`, `36a`, `41` bis `46`, `48*`, `engine.js`, die Tests außer den Fragmenten. Die Aussage, dass Schriften keine eigenen Dezimalziffern haben, stammt aus dem Unicode-Standard (Terminology for Digits, Kapitel 22), nicht aus dem Code.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| Z1 | Grundregel | Für Schriften mit eigenen Dezimalziffern ergibt eine normale (ASCII-)Ziffer die Ziffer der Schrift. `#` unmittelbar vor einer Ziffer ergibt die westliche Ziffer; das `#` entfällt. | bestätigt (Nutzer, „grob“) | 2026-12-08 |
| Z2 | Lepcha | `lep` bleibt zunächst wie es ist: Ziffern bleiben westlich, `#` vor den Ziffern ergibt Lepcha-Ziffern. | bestätigt (Nutzer) | 2026-12-08 |
| Z3 | Wirkung von `#` | `#` wirkt auf die ganze folgende Ziffernfolge (wie bei `lep`: `#2026`). Steht keine Ziffer danach, bleibt `#` unverändert (`#a` ergibt `#` plus a). | Annahme | 2026-12-08 |
| Z4 | Schriften ohne eigene Ziffern | Ziffern bleiben unverändert; `#` vor einer Ziffer hat keine Wirkung. | Annahme | 2026-12-08 |
| Z5 | Schriften mit mehreren Ziffernformen | Die heutige Form gilt weiter (siehe Bestandsaufnahme); Änderungen je Schrift später. | Annahme | 2026-12-08 |
| Z6 | Mende | `mnd` hat nur 1 bis 9; `0` bleibt `0`. | Annahme | 2026-12-08 |
| Z7 | Reihenfolge | Erst diese URS, dann der Code. Der Code kommt mit Meilenstein 1.8.8 (Issue #350) in einem eigenen PR. | bestätigt (Nutzer): Meilenstein 1.8.8; Reihenfolge nach Projektanweisung | 2026-12-08 |
| Z8 | Branch | Diese Datei liegt auf dem eigenen Branch `doku-zahlenbehandlung`. | bestätigt (Nutzer) | 2026-12-08 |

## Bestandsaufnahme (Code, Stand 2026-12-08)

### Eigene Ziffern als Standard (ASCII-Ziffer ergibt Schriftziffer)

| Gruppe | Schemata | Ziffern | Lesestand |
|---|---|---|---|
| Arabische Schrift, arabisch-indisch | `hau`, `wol`, `arn`, `ar`, `ckb`, `bsar`, `bear`, Osmanisch (`35c`) | ٠ bis ٩ | `hau`, `wol`, `arn`, `ckb`, `ar`: gelesen; `bsar`, `bear`, `35c`: Fragment |
| Arabische Schrift, erweitert | `fa`, `ur`, `ps`, `sd`, `pnb` | ۰ bis ۹ | gelesen |
| Jawi und Pegon | beide Varianten | je Variante westlich oder ٠ bis ٩; `2` nach einem Buchstaben ergibt ٢ | Fragment |
| Südostasien | `my`, `km`, `ntl`, `tth`, `jv`, `ban`, `sun` | eigene | gelesen |
| Tibetisch, Mongolisch | `bo`, `mnt`, `mnc`, `sib`, `tod` | eigene (U+0F20, U+1810) | gelesen |
| Afrika | `nko`, `adlm`, `gara`, `osm`, `vai`, `med`, `mnd` (nur 1 bis 9) | eigene | `nko`, `adlm`, `gara`, `osm`, `vai`, `mnd`: gelesen; `med`: Fragment |
| Südasien | `mni`, `olck` | eigene | `mni` gelesen; `olck`: Ergebnis in `tests/golden.json` (Fragment), Quelldatei nicht gefunden |

### Eigene Ziffern vorhanden (nach Unicode), Schema lässt sie unverändert

| Gruppe | Schemata |
|---|---|
| Indische Schriften | `hi`, `bn`, `pa`, `gu`, `or`, `ta`, `te`, `kn`, `ml`, `mr`, `ne`, `sa`, `mai`, `doi`, `hne`, `anp`, `as`, `new` |
| Singhalesisch, Thai, Lao | `si`, `th`, `lo` (Rota-Tastenbelegung) |
| Arabische Schrift | `ugar` (r12a: ASCII-Ziffern, damit heute richtig), `kkar`, `shi`, `ks` (URS `ipa-kaschmiri-arabisch.md` E9: Umsetzung geplant, Issue #337), `sw` |

### Unverändert, weil die Schrift keine eigenen Dezimalziffern hat (nach Unicode, nicht einzeln im Code geprüft)

Kyrillisch, Griechisch, Georgisch, Armenisch, Hebräisch, Syrisch, Samaritanisch, Mandäisch, Phönizisch, Ugaritisch, Altpersisch, Thaana, Hangul, Kana, Bopomofo, Lisu, Yi, Tifinagh, Geʽez, Koptisch, Ägyptisch, Meroitisch, Cherokee, Cree, Ojibwe, Inuktitut, Deseret, Runen, Ogham, Gotisch, Alt-Italisch, Glagolitisch, Linear B, Vietnamesisch (lateinisch), Bamum (`bam`, gelesen), Rejang, Lontara, Batak (im Code `dig: null`). Armi und Zypriotisch lassen Ziffern bewusst unverändert (URS Imperial Aramaic A3).

### Belegung von `#` im Code

| Schema | Verhalten |
|---|---|
| `lep` | `#` vor Ziffern ergibt Lepcha-Ziffern (Gegenteil von Z1; bleibt nach Z2) |
| `hung` (`35l`, `47k`) | `#` plus Zahl 1 bis 999999 ergibt Rovás-Zahlzeichen (U+10CFA bis U+10CFF); kollidiert mit Z1 |
| `ar` (`25-near-east`) | `#k #y #T #D #r #n #h #e #H` sind persische und Urdu-Buchstaben; kollidiert nicht mit `#` vor Ziffern |
| `bo` | `#` allein ist das Anfangszeichen ༅; kollidiert nicht mit `#` vor Ziffern |
| Markdown-Modus | `#` am Zeilenanfang leitet eine Überschrift ein; Kollision bei `#12` am Zeilenanfang noch offen |

### Abweichungen zwischen URS und Code

- Arabisch: Die URS `docs/urs-1.8.5/arabisch-schema.md` A3 (03.12.2026) verlangt `#0` bis `#9` für die Ziffern. Der Code (`ar`, `arn`) macht jede ASCII-Ziffer zur arabisch-indischen; bei Arabizi bleiben `3 5 6 7 8 9` im Wort Buchstaben. Z1 ersetzt A3, falls K2 entsprechend entschieden wird.
- Kaschmiri: Die Ziffern sind im Code nicht umgesetzt (URS E9, Issue #337).

## Zentraler Hebel (Beobachtung, keine Entscheidung)

`convertScheme` in `src/49-generic.js` ruft vor jedem Konverter `plusToSeparator` auf (Trenner `+`). Ein vergleichbarer Schritt für `#` vor Ziffern gälte für alle Schemata; `lep` und `hung` müssten ausgenommen werden. Die Umsetzung ist nicht Teil dieser Datei.

## Offene Punkte

- K1: Die Schemata der zweiten Tabelle (eigene Ziffern vorhanden, heute unverändert) auf eigene Ziffern umstellen, auch wo der Alltag westliche nutzt (Hindi, Telugu, Thai)? Oder nur eine Auswahl?
- K2: Arabisch (`ar`, `arn`): Gilt URS A3 (`#` ergibt Schriftziffern) oder Z1 (`#` ergibt westliche)? Die Entscheidung ersetzt A3.
- K3: `hung`: Bleibt `#` plus Zahl für Rovás-Zahlzeichen, oder gilt Z1, und die Rovás-Zahlen bekommen ein anderes Präfix?
- K4: Ziffernform für `kkar`, `shi`, `ks`, `sw`: erweitert (۰ bis ۹) oder arabisch-indisch (٠ bis ٩)? `ugar` bleibt bei ASCII.
- K5: Wirkung von Z1 und Z3 im Markdown-Modus (`#` am Zeilenanfang).
- Z3, Z4, Z5, Z6 bestätigen oder ändern.
- Die Bestandsaufnahme ist nicht vollständig (siehe „Nicht gelesen“); vor dem Code ist ein vollständiger Durchgang nötig.
- Tests: `tests/lepcha.test.js` und `tests/golden.json` prüfen Ziffern; welche Zeilen sich ändern, ist nicht geprüft.
