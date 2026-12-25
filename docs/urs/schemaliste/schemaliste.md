# Schemaliste (Regionen, Schriftgruppen, Reihenfolge)

Datum: 2026-12-24. Status: Entwurf. Bezug: SS-F15 in `docs/urs-allgemein/schema-struktur.md`, HS-W14 in `docs/urs-allgemein/hilfe-und-schema.md`, E12 in `docs/urs/editor/editor.md`. Ergänzt 2026-12-24: SL6 und Spalte Bezeichnung (Annahme). Ergänzt 2026-12-25: Zeile `th` (Bezeichnung) und Zeile `thp` (entfällt) nach `docs/urs/thai/thai.md` E74 und E78 (Annahme; Code noch nicht umgestellt).

Quellen, vollständig gelesen: `src/34-regions.js` (Blob af85e445), `src/35-scriptgroups.js` (Blob c726ec36), Stand `main` 5d0f6002. Ausschnitte (Codesuche am 2026-12-24): die 27 Dateien aus SL5. Nicht gelesen: der Kopf der Themendateien (Zeilen "Region" und "Schriftgruppe"), außer `docs/urs/lisu/lisu.md` (Ausschnitt). Bezeichnungen (SL6), gelesen am 2026-12-24 (Stand `main` b5af8692): vollständig `src/00-cyrillic-basis.js`, `src/01-indic.js`, `src/04-cyrillic-more.js`, `src/05-syllabic.js`, `src/07-kana.js`, `src/11-vai.js`, `src/12-bamum.js`, `src/13-osmanya.js`, `src/16-coptic.js`, `src/17-mende.js`, `src/19-meroitic.js`, `src/20-hieroglyphs.js`, `src/25-near-east.js`, `src/28-mongolian-yi.js`, `src/29-perso-arabic.js`, `src/30-historic-europe.js`, `src/32-cyrillic-kartvelian.js`, `src/33a-cyrillic-v65.js`; als Ausschnitt (Codesuche nach `label`) 50 weitere Dateien; nicht gelesen: `src/06-hangul.js`, `src/29d-perso-vowels.js`, `src/32b-montenegrin.js`, `src/33b-slavic-q.js`, `src/35l-hungarian-extra.js`, `src/35z-evenki.js`, `src/35z-khanty.js`, `src/36a-selkup.js`. Ein späteres Überschreiben von `label` in nicht gelesenen Dateien ist nicht ausgeschlossen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| SL1 | Wo stehen Namen und Reihenfolge von Regionen und Schriftgruppen? | In dieser Datei, in den Tabellen "Regionen" und "Schriftgruppen". Der Generator schreibt daraus `regions` und `scriptGroups` im Manifest (SS-F15). | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL2 | Wo steht die Reihenfolge der Schemata? | In der Tabelle "Schemata", einmal für beide Ansichten. Grundlage ist die Reihenfolge von `REGIONS`. Der Generator schreibt `schemes` in dieser Reihenfolge. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL3 | Woher kommen Region und Schriftgruppe je Schrift? | Aus dem Kopf der Themendatei (HS-W14). Die Spalten in der Tabelle "Schemata" sind Prüfwerte; ein Test vergleicht beides. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL4 | Inhalt der Tabellen | Aus dem Code übernommen: 14 Regionen, 20 Schriftgruppen, 213 Schemata. Nicht gegen die Themendateien geprüft. Seit 2026-12-25 hat die Tabelle 212 Schemata, weil `thp` nach E78 entfällt; der Code zählt bis zur Umsetzung 213. | Annahme | 2026-12-24 |
| SL5 | Welche Schemata ergänzen die Basisliste? | 31 Schemata, die 27 Quelldateien (`src/35a-` bis `src/35z-*`, `src/40f-texts-batak.js`) per `ids.push` ergänzen, dazu die Region "Phonetik" (`src/35a-xsampa.js`, `REGIONS.push`). Sie stehen am Ende ihrer Region, in der Ladereihenfolge der Dateinamen. | Annahme (Ausschnitte einer Codesuche am 2026-12-24) | 2026-12-24 |
| SL6 | Woher kommt die Bezeichnung der Bestandsschriften? | Aus dem Code (`label` in `SCHEMES`), als Spalte "Bezeichnung" der Tabelle "Schemata". Der Generator schreibt sie als `label` der Manifest-Einträge ohne Schemadatei (SS-F34). Bei Ids mit Schemadatei muss das `label` der Schemadatei der Bezeichnung entsprechen. | Annahme (Nutzer, Option A, 2026-12-24) | 2026-12-24 |

## Regionen

| Nr. | Name |
|---|---|
| 1 | Osteuropa |
| 2 | Wolga und Ural |
| 3 | Balkan und Südeuropa |
| 4 | Historisches Europa |
| 5 | Kaukasus |
| 6 | Naher Osten |
| 7 | Sibirien |
| 8 | Zentralasien |
| 9 | Ostasien |
| 10 | Südasien |
| 11 | Südostasien |
| 12 | Afrika |
| 13 | Nordamerika |
| 14 | Phonetik |

## Schriftgruppen

| Nr. | Name |
|---|---|
| 1 | Kyrillisch |
| 2 | Griechisch |
| 3 | Georgisch und Armenisch |
| 4 | Arabische Schrift |
| 5 | Hebräisch, Syrisch und Verwandte |
| 6 | Altorientalische Schriften |
| 7 | Indische Schriften (Brahmi) |
| 8 | Festlandsüdostasien |
| 9 | Indonesische Schriften |
| 10 | Philippinische Schriften |
| 11 | Koreanisch und Japanisch |
| 12 | Mongolisch und Phags-pa |
| 13 | Bopomofo, Yi und Lisu |
| 14 | Nordafrika und Äthiopien |
| 15 | Ägypten und Nubien |
| 16 | Neuere afrikanische Schriften |
| 17 | Silbenschriften Nordamerikas |
| 18 | Runen und Ogham |
| 19 | Antike und frühe Alphabete |
| 20 | Weitere Schriften |

## Schemata

| Nr. | Id | Bezeichnung | Region | Schriftgruppe |
|---|---|---|---|---|
| 1 | `ru` | Russisch | Osteuropa | Kyrillisch |
| 2 | `be` | Belarussisch | Osteuropa | Kyrillisch |
| 3 | `uk` | Ukrainisch | Osteuropa | Kyrillisch |
| 4 | `rue` | Rusinisch (Karpatorusinisch) | Osteuropa | Kyrillisch |
| 5 | `rsk` | Rusinisch (Pannonisch) | Osteuropa | Kyrillisch |
| 6 | `mol` | Moldauisch (Kyrillisch, rumänische Eingabe) | Osteuropa | Kyrillisch |
| 7 | `crh` | Krimtatarisch (Kyrillisch) | Osteuropa | Kyrillisch |
| 8 | `krl` | Karelisch (Kyrillisch, 1938) | Osteuropa | Kyrillisch |
| 9 | `sjd` | Kildin-Samisch | Osteuropa | Kyrillisch |
| 10 | `gag` | Gagausisch (Kyrillisch) | Osteuropa | Kyrillisch |
| 11 | `tt` | Tatarisch | Wolga und Ural | Kyrillisch |
| 12 | `ba` | Baschkirisch | Wolga und Ural | Kyrillisch |
| 13 | `cv` | Tschuwaschisch | Wolga und Ural | Kyrillisch |
| 14 | `xal` | Kalmückisch | Wolga und Ural | Kyrillisch |
| 15 | `kv` | Komi | Wolga und Ural | Kyrillisch |
| 16 | `udm` | Udmurtisch | Wolga und Ural | Kyrillisch |
| 17 | `mhr` | Mari (Wiesenmari) | Wolga und Ural | Kyrillisch |
| 18 | `mrj` | Mari (Bergmari) | Wolga und Ural | Kyrillisch |
| 19 | `myv` | Ersja (Mordwinisch) | Wolga und Ural | Kyrillisch |
| 20 | `mdf` | Mokscha (Mordwinisch) | Wolga und Ural | Kyrillisch |
| 21 | `bg` | Bulgarisch | Balkan und Südeuropa | Kyrillisch |
| 22 | `sr` | Serbisch | Balkan und Südeuropa | Kyrillisch |
| 23 | `cnr` | Montenegrinisch | Balkan und Südeuropa | Kyrillisch |
| 24 | `mk` | Makedonisch | Balkan und Südeuropa | Kyrillisch |
| 25 | `el` | Neugriechisch | Balkan und Südeuropa | Griechisch |
| 26 | `bs` | Bosnisch (Kyrillisch) | Balkan und Südeuropa | Kyrillisch |
| 27 | `tsa` | Tsakonisch (Digraphen) | Balkan und Südeuropa | Griechisch |
| 28 | `tsc` | Tsakonisch (Costakis) | Balkan und Südeuropa | Griechisch |
| 29 | `aat` | Arvanitisch | Balkan und Südeuropa | Griechisch |
| 30 | `pnt` | Pontisch | Balkan und Südeuropa | Griechisch |
| 31 | `run` | Runen (Älteres Futhark) | Historisches Europa | Runen und Ogham |
| 32 | `run2` | Runen (Jüngeres Futhark) | Historisches Europa | Runen und Ogham |
| 33 | `fuh` | Runen (Angelsächsisches Futhorc) | Historisches Europa | Runen und Ogham |
| 34 | `ogam` | Ogham | Historisches Europa | Runen und Ogham |
| 35 | `got` | Gotisch | Historisches Europa | Antike und frühe Alphabete |
| 36 | `ital` | Alt-Italisch (Etruskisch) | Historisches Europa | Antike und frühe Alphabete |
| 37 | `glag` | Glagolitisch | Historisches Europa | Antike und frühe Alphabete |
| 38 | `cu` | Altkirchenslawisch (Kirchenslawisch) | Historisches Europa | Kyrillisch |
| 39 | `linb` | Linear B (Mykenisch) | Historisches Europa | Antike und frühe Alphabete |
| 40 | `bsar` | Bosnisch-Arabisch (Arebica) | Historisches Europa | Arabische Schrift |
| 41 | `bear` | Belarussisch-Arabisch (Kitab) | Historisches Europa | Arabische Schrift |
| 42 | `shaw` | Shavian (Shaw-Alphabet, Englisch) | Historisches Europa | Weitere Schriften |
| 43 | `hung` | Altungarisch (Rovás) | Historisches Europa | Runen und Ogham |
| 44 | `todr` | Todhri (Albanisch) | Historisches Europa | Weitere Schriften |
| 45 | `cprt` | Kyprische Silbenschrift | Historisches Europa | Antike und frühe Alphabete |
| 46 | `ka` | Georgisch (Mchedruli) | Kaukasus | Georgisch und Armenisch |
| 47 | `xmf` | Mingrelisch (Mchedruli) | Kaukasus | Georgisch und Armenisch |
| 48 | `sva` | Swanisch (Mchedruli) | Kaukasus | Georgisch und Armenisch |
| 49 | `hy` | Armenisch (phonetisch) | Kaukasus | Georgisch und Armenisch |
| 50 | `ab` | Abchasisch | Kaukasus | Kyrillisch |
| 51 | `abq` | Abasinisch (Abasa) | Kaukasus | Kyrillisch |
| 52 | `ady` | Adygeisch | Kaukasus | Kyrillisch |
| 53 | `kbd` | Kabardinisch | Kaukasus | Kyrillisch |
| 54 | `ce` | Tschetschenisch | Kaukasus | Kyrillisch |
| 55 | `inh` | Inguschisch | Kaukasus | Kyrillisch |
| 56 | `av` | Awarisch | Kaukasus | Kyrillisch |
| 57 | `dar` | Darginisch (Dargwa) | Kaukasus | Kyrillisch |
| 58 | `lbe` | Lakisch | Kaukasus | Kyrillisch |
| 59 | `lez` | Lesgisch | Kaukasus | Kyrillisch |
| 60 | `agx` | Agulisch | Kaukasus | Kyrillisch |
| 61 | `rut` | Rutulisch | Kaukasus | Kyrillisch |
| 62 | `tab` | Tabasaranisch | Kaukasus | Kyrillisch |
| 63 | `nog` | Nogaisch | Kaukasus | Kyrillisch |
| 64 | `os` | Ossetisch | Kaukasus | Kyrillisch |
| 65 | `krc` | Karatschai-Balkarisch | Kaukasus | Kyrillisch |
| 66 | `kum` | Kumykisch | Kaukasus | Kyrillisch |
| 67 | `kmr` | Kurdisch (Kyrillisch) | Kaukasus | Kyrillisch |
| 68 | `az` | Aserbaidschanisch (Kyrillisch) | Kaukasus | Kyrillisch |
| 69 | `tkr` | Tsachurisch | Kaukasus | Kyrillisch |
| 70 | `ddo` | Tsesisch (Dido) | Kaukasus | Kyrillisch |
| 71 | `kjj` | Chinalugisch (Kyrillisch) | Kaukasus | Kyrillisch |
| 72 | `ani` | Andisch | Kaukasus | Kyrillisch |
| 73 | `udi` | Udisch (Kyrillisch) | Kaukasus | Kyrillisch |
| 74 | `ttt` | Tatisch und Juhuri (Dagestan-Kyrillisch) | Kaukasus | Kyrillisch |
| 75 | `hyw` | Westarmenisch | Kaukasus | Georgisch und Armenisch |
| 76 | `ar` | Arabisch (Buckwalter) | Naher Osten | Arabische Schrift |
| 77 | `arn` | Arabisch, Umschrift (DIN 31635) | Naher Osten | Arabische Schrift |
| 78 | `fa` | Persisch (Farsi) | Naher Osten | Arabische Schrift |
| 79 | `ur` | Urdu | Naher Osten | Arabische Schrift |
| 80 | `ps` | Paschto | Naher Osten | Arabische Schrift |
| 81 | `ckb` | Kurdisch (Sorani) | Naher Osten | Arabische Schrift |
| 82 | `he` | Hebräisch | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 83 | `syr` | Syrisch | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 84 | `thaa` | Thaana (Dhivehi) | Naher Osten | Weitere Schriften |
| 85 | `sam` | Samaritanisch | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 86 | `man` | Mandäisch | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 87 | `phn` | Phönizisch | Naher Osten | Altorientalische Schriften |
| 88 | `uga` | Ugaritisch | Naher Osten | Altorientalische Schriften |
| 89 | `peo` | Altpersisch (Keilschrift) | Naher Osten | Altorientalische Schriften |
| 90 | `ota` | Ottomanisch (Umschrift) | Naher Osten | Arabische Schrift |
| 91 | `otm` | Ottomanisch (modernes Türkisch) | Naher Osten | Arabische Schrift |
| 92 | `armi` | Imperial Aramaic (Reichsaramäisch) | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 93 | `sah` | Jakutisch (Sacha) | Sibirien | Kyrillisch |
| 94 | `bua` | Burjatisch | Sibirien | Kyrillisch |
| 95 | `tyv` | Tuwinisch | Sibirien | Kyrillisch |
| 96 | `alt` | Altaisch | Sibirien | Kyrillisch |
| 97 | `kjh` | Chakassisch | Sibirien | Kyrillisch |
| 98 | `cjs` | Schorisch | Sibirien | Kyrillisch |
| 99 | `evn` | Ewenkisch | Sibirien | Kyrillisch |
| 100 | `ckt` | Tschuktschisch | Sibirien | Kyrillisch |
| 101 | `yrk` | Nenzisch (Tundra) | Sibirien | Kyrillisch |
| 102 | `kca` | Chantisch | Sibirien | Kyrillisch |
| 103 | `mns` | Mansisch | Sibirien | Kyrillisch |
| 104 | `sel` | Selkupisch | Sibirien | Kyrillisch |
| 105 | `eve` | Ewenisch | Sibirien | Kyrillisch |
| 106 | `gld` | Nanaisch | Sibirien | Kyrillisch |
| 107 | `itl` | Itelmenisch | Sibirien | Kyrillisch |
| 108 | `dlg` | Dolganisch | Sibirien | Kyrillisch |
| 109 | `kpy` | Korjakisch | Sibirien | Kyrillisch |
| 110 | `alr` | Alutorisch | Sibirien | Kyrillisch |
| 111 | `niv` | Niwchisch | Sibirien | Kyrillisch |
| 112 | `neg` | Negidalisch | Sibirien | Kyrillisch |
| 113 | `ude` | Udegeisch (Petersburger Alphabet) | Sibirien | Kyrillisch |
| 114 | `tof` | Tofalarisch | Sibirien | Kyrillisch |
| 115 | `ess` | Zentralsibirisches Yupik (Tschaplino) | Sibirien | Kyrillisch |
| 116 | `uz` | Usbekisch (Kyrillisch) | Zentralasien | Kyrillisch |
| 117 | `kk` | Kasachisch | Zentralasien | Kyrillisch |
| 118 | `ky` | Kirgisisch | Zentralasien | Kyrillisch |
| 119 | `tg` | Tadschikisch | Zentralasien | Kyrillisch |
| 120 | `tk` | Turkmenisch (Kyrillisch) | Zentralasien | Kyrillisch |
| 121 | `kaa` | Karakalpakisch (Kyrillisch) | Zentralasien | Kyrillisch |
| 122 | `ug` | Uigurisch (Kyrillisch) | Zentralasien | Kyrillisch |
| 123 | `dng` | Dunganisch | Zentralasien | Kyrillisch |
| 124 | `mn` | Mongolisch | Zentralasien | Kyrillisch |
| 125 | `wbl` | Wachi (Kyrillisch) | Zentralasien | Kyrillisch |
| 126 | `ugar` | Uigurisch (arabisch) | Zentralasien | Arabische Schrift |
| 127 | `kkar` | Kasachisch, China (arabisch) | Zentralasien | Arabische Schrift |
| 128 | `otk` | Alttürkisch (Orkhon) | Zentralasien | Runen und Ogham |
| 129 | `ko` | Hangul (Koreanisch) | Ostasien | Koreanisch und Japanisch |
| 130 | `hira` | Hiragana (Japanisch) | Ostasien | Koreanisch und Japanisch |
| 131 | `kata` | Katakana (Japanisch) | Ostasien | Koreanisch und Japanisch |
| 132 | `bopo` | Bopomofo (Zhuyin, aus Pinyin) | Ostasien | Bopomofo, Yi und Lisu |
| 133 | `mnt` | Mongolisch (traditionell, vertikal) | Ostasien | Mongolisch und Phags-pa |
| 134 | `mnc` | Mandschu (traditionell, vertikal) | Ostasien | Mongolisch und Phags-pa |
| 135 | `sib` | Sibe (traditionell, vertikal) | Ostasien | Mongolisch und Phags-pa |
| 136 | `tod` | Todo (Oiratisch, vertikal) | Ostasien | Mongolisch und Phags-pa |
| 137 | `phags` | Phags-pa (tibetische Umschrift) | Ostasien | Mongolisch und Phags-pa |
| 138 | `lisu` | Lisu (Fraser) | Ostasien | Bopomofo, Yi und Lisu |
| 139 | `ii` | Yi (Nuosu) | Ostasien | Bopomofo, Yi und Lisu |
| 140 | `xej` | Xiao'erjing (Pinyin) | Ostasien | Arabische Schrift |
| 141 | `hi` | Hindi (Devanagari) | Südasien | Indische Schriften (Brahmi) |
| 142 | `bn` | Bengalisch | Südasien | Indische Schriften (Brahmi) |
| 143 | `pa` | Punjabi (Gurmukhi) | Südasien | Indische Schriften (Brahmi) |
| 144 | `gu` | Gujarati | Südasien | Indische Schriften (Brahmi) |
| 145 | `or` | Odia | Südasien | Indische Schriften (Brahmi) |
| 146 | `ta` | Tamil | Südasien | Indische Schriften (Brahmi) |
| 147 | `te` | Telugu | Südasien | Indische Schriften (Brahmi) |
| 148 | `kn` | Kannada | Südasien | Indische Schriften (Brahmi) |
| 149 | `ml` | Malayalam | Südasien | Indische Schriften (Brahmi) |
| 150 | `si` | Singhalesisch (Sinhala) | Südasien | Indische Schriften (Brahmi) |
| 151 | `bo` | Tibetisch (Wylie) | Südasien | Indische Schriften (Brahmi) |
| 152 | `olck` | Ol Chiki (Santali) | Südasien | Weitere Schriften |
| 153 | `mr` | Marathi | Südasien | Indische Schriften (Brahmi) |
| 154 | `ne` | Nepalesisch | Südasien | Indische Schriften (Brahmi) |
| 155 | `sa` | Sanskrit (Devanagari) | Südasien | Indische Schriften (Brahmi) |
| 156 | `mai` | Maithili | Südasien | Indische Schriften (Brahmi) |
| 157 | `doi` | Dogri (Devanagari) | Südasien | Indische Schriften (Brahmi) |
| 158 | `hne` | Chhattisgarhi | Südasien | Indische Schriften (Brahmi) |
| 159 | `anp` | Angika | Südasien | Indische Schriften (Brahmi) |
| 160 | `as` | Assamesisch | Südasien | Indische Schriften (Brahmi) |
| 161 | `sd` | Sindhi (Arabische Schrift) | Südasien | Arabische Schrift |
| 162 | `pnb` | Shahmukhi (Punjabi) | Südasien | Arabische Schrift |
| 163 | `mni` | Meetei Mayek (Manipuri) | Südasien | Indische Schriften (Brahmi) |
| 164 | `ks` | Kaschmiri (arabisch) | Südasien | Arabische Schrift |
| 165 | `new` | Newa (Nepal Bhasa) | Südasien | Indische Schriften (Brahmi) |
| 166 | `lep` | Lepcha (Róng) | Südasien | Indische Schriften (Brahmi) |
| 167 | `th` | Thai (Paiboon-Rota) | Südostasien | Festlandsüdostasien |
| 168 | `lo` | Laotisch (Rota) | Südostasien | Festlandsüdostasien |
| 169 | `my` | Myanmar (Birmanisch) | Südostasien | Festlandsüdostasien |
| 170 | `km` | Khmer | Südostasien | Festlandsüdostasien |
| 171 | `tth` | Tai Tham (Lanna) | Südostasien | Festlandsüdostasien |
| 172 | `ntl` | New Tai Lue (Tai Lü) | Südostasien | Festlandsüdostasien |
| 173 | `vi` | Vietnamesisch (Telex) | Südostasien | Weitere Schriften |
| 174 | `jv` | Javanisch (Hanacaraka) | Südostasien | Indonesische Schriften |
| 175 | `ban` | Balinesisch | Südostasien | Indonesische Schriften |
| 176 | `sun` | Sundanesisch | Südostasien | Indonesische Schriften |
| 177 | `rej` | Rejang | Südostasien | Indonesische Schriften |
| 178 | `bug` | Lontara (Bugis) | Südostasien | Indonesische Schriften |
| 179 | `bay` | Baybayin (Tagalog) | Südostasien | Philippinische Schriften |
| 180 | `hnn` | Hanunó'o (Mangyan) | Südostasien | Philippinische Schriften |
| 181 | `buh` | Buhid (Mangyan) | Südostasien | Philippinische Schriften |
| 182 | `tbw` | Tagbanwa | Südostasien | Philippinische Schriften |
| 183 | `jawi` | Jawi (Malaiisch) | Südostasien | Arabische Schrift |
| 184 | `pegj` | Pegon (Javanisch) | Südostasien | Arabische Schrift |
| 185 | `pegs` | Pegon (Sundanesisch) | Südostasien | Arabische Schrift |
| 186 | `bbc` | Batak (Toba) | Südostasien | Indonesische Schriften |
| 187 | `tfng` | Tifinagh (Neo-Tifinagh) | Afrika | Nordafrika und Äthiopien |
| 188 | `gez` | Ge'ez (Amharisch/Tigrinya) | Afrika | Nordafrika und Äthiopien |
| 189 | `cop` | Koptisch | Afrika | Ägypten und Nubien |
| 190 | `egy` | Ägyptische Hieroglyphen | Afrika | Ägypten und Nubien |
| 191 | `mrc` | Meroitisch (Kursiv) | Afrika | Ägypten und Nubien |
| 192 | `mrh` | Meroitisch (Hieroglyphen) | Afrika | Ägypten und Nubien |
| 193 | `nko` | N'Ko (Manding) | Afrika | Neuere afrikanische Schriften |
| 194 | `adlm` | Adlam (Fulfulde) | Afrika | Neuere afrikanische Schriften |
| 195 | `vai` | Vai (Silbenschrift) | Afrika | Neuere afrikanische Schriften |
| 196 | `bam` | Bamum (Silbenschrift) | Afrika | Neuere afrikanische Schriften |
| 197 | `osm` | Osmanya (Somali) | Afrika | Neuere afrikanische Schriften |
| 198 | `bass` | Bassa Vah (Bassa) | Afrika | Neuere afrikanische Schriften |
| 199 | `gara` | Garay (Wolof) | Afrika | Neuere afrikanische Schriften |
| 200 | `mnd` | Mende Kikakui | Afrika | Neuere afrikanische Schriften |
| 201 | `med` | Medefaidrin | Afrika | Neuere afrikanische Schriften |
| 202 | `wol` | Wolofal (Wolof) | Afrika | Arabische Schrift |
| 203 | `hau` | Hausa Ajami | Afrika | Arabische Schrift |
| 204 | `shi` | Berber, Tashelhit (arabisch) | Afrika | Arabische Schrift |
| 205 | `sw` | Swahili Ajami (arabisch) | Afrika | Arabische Schrift |
| 206 | `chr` | Cherokee (Silbenschrift) | Nordamerika | Silbenschriften Nordamerikas |
| 207 | `cr` | Cree (Silbenschrift) | Nordamerika | Silbenschriften Nordamerikas |
| 208 | `oj` | Ojibwe (Silbenschrift) | Nordamerika | Silbenschriften Nordamerikas |
| 209 | `iu` | Inuktitut (Silbenschrift) | Nordamerika | Silbenschriften Nordamerikas |
| 210 | `dsrt` | Deseret | Nordamerika | Weitere Schriften |
| 211 | `osge` | Osage | Nordamerika | Weitere Schriften |
| 212 | `xs` | IPA (Eingabe in X-SAMPA) | Phonetik | Weitere Schriften |

## Offene Punkte

- Abgleich mit den Kopf-Zeilen der Themendateien: Nur `docs/urs/lisu/lisu.md` hat einen Kopf im Format HS-W14 (Region und Schriftgruppe gleich der Liste). Die übrigen Köpfe sind nicht im Format und nicht gelesen.
- Die 31 Schemata aus SL5 sind nur aus Ausschnitten belegt; die Dateien sind nicht vollständig gelesen.
- Reihenfolge der Schriftgruppen: übernommen aus `SCRIPTGROUPS`, nicht entschieden.
- Reihenfolge der Schemata in einer Region: Die Basisliste folgt `REGIONS`, die ergänzten Schemata stehen in der Ladereihenfolge am Ende; eine gewollte Reihenfolge ist nicht entschieden.
