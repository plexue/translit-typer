Frühere Versionen (1.0.0 bis 1.8.1): siehe `CHANGES-archiv.md`.
# 1.8.3 (Basis 1.8.1; Arvanitisch, Pontisch, Chantisch, Selkupisch, Griechisch aufgeräumt)
- Hinweis: Version 1.8.2 wurde übersprungen und nicht veröffentlicht; 1.8.3 deckt deren Umfang ab.
- Neu: Arvanitisch (aat) und Pontisch (pnt), beide in der Schriftgruppe Griechisch (#113, #111; PR #118, PR #120). 212 Schriften (vorher 210).
- Geändert: Chantisch (kca): Tje-Buchstabe erscheint nicht mehr als Kästchen, Schriftart angepasst, Restpunkte erledigt (#72, #86, #124). Selkupisch (sel): Runde 3 (#67, #147; PR #121). Evenki und Ewenisch (evn, eve): Makron (#70). Einzelheiten: nicht belegt.
- Geändert: Altkirchenslavisch (cu): Akzente (#65). Griechisch: alte el-Einträge aufgeräumt (#106). Schemata aufgetrennt: Griechisch, Georgisch und Armenisch aus 00-cyrillic-basis.js (#89). Tastenleiste: Taste ' bei cprt, otk, todr (#78). Kyprische Silbenschrift (cprt): Hinweis präzisiert (#75), gegen Wikipedia gelesen (#76); tests/vowels.test.js für armi und cprt geprüft (#79). Einzelheiten: nicht belegt.
- Geändert: N'Ko: Hinweistext neu (src/39v-nko-notes.js); die N'Ko-Probe in tests/golden.json ändert sich absichtlich (Trema, E7 und E10 in docs/urs-1.8.6/nko.md).
- Neue Dateien in src/: 00a-greek.js, 00b-kartvelian-armenian.js, 32a-kartvelian.js, 35y-arvanitic.js, 35z-evenki.js, 35z-khanty.js, 35z-pontic.js, 36a-selkup.js, 39s-el-texts.js, 39t-arvanitic-texts.js, 39u-pontic-texts.js, 39v-nko-notes.js, 40i-selkup-texts.js, 40j-khanty-texts.js, 40k-evenki-texts.js, 47q-arvanitic-register.js, 47r-pontic-register.js. Neue Tests: arvanitic, chantisch, el, kca-font, makron-evn-eve, nko, pontic, selkup (je .test.js).
- 310 Tests (vorher 248). tests/golden.json: 56 Zeilen hinzugefügt, 36 gelöscht. Neu: aat, pnt. Geändert: el, evn, eve, kca, nko, sel, tsa, tsc. Die übrigen 202 Schriften sind unverändert.
- Quellen: nicht belegt (Quellen stehen in den Entscheidungsdateien unter docs/urs-1.8.3/ und docs/urs-1.8.6/).
