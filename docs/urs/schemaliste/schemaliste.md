# Schemaliste (Regionen, Schriftgruppen, Reihenfolge)

Datum: 2026-12-24. Status: Entwurf. Bezug: SS-F15 in `docs/urs-allgemein/schema-struktur.md`, HS-W14 in `docs/urs-allgemein/hilfe-und-schema.md`, E12 in `docs/urs/editor/editor.md`.

Quellen, vollständig gelesen: `src/34-regions.js` (Blob af85e445), `src/35-scriptgroups.js` (Blob c726ec36), Stand `main` 5d0f6002. Ausschnitte (Codesuche am 2026-12-24): die 27 Dateien aus SL5. Nicht gelesen: der Kopf der Themendateien (Zeilen "Region" und "Schriftgruppe"), außer `docs/urs/lisu/lisu.md` (Ausschnitt).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| SL1 | Wo stehen Namen und Reihenfolge von Regionen und Schriftgruppen? | In dieser Datei, in den Tabellen "Regionen" und "Schriftgruppen". Der Generator schreibt daraus `regions` und `scriptGroups` im Manifest (SS-F15). | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL2 | Wo steht die Reihenfolge der Schemata? | In der Tabelle "Schemata", einmal für beide Ansichten. Grundlage ist die Reihenfolge von `REGIONS`. Der Generator schreibt `schemes` in dieser Reihenfolge. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL3 | Woher kommen Region und Schriftgruppe je Schrift? | Aus dem Kopf der Themendatei (HS-W14). Die Spalten in der Tabelle "Schemata" sind Prüfwerte; ein Test vergleicht beides. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL4 | Inhalt der Tabellen | Aus dem Code übernommen: 14 Regionen, 20 Schriftgruppen, 213 Schemata. Nicht gegen die Themendateien geprüft. | Annahme | 2026-12-24 |
| SL5 | Welche Schemata ergänzen die Basisliste? | 31 Schemata, die 27 Quelldateien (`src/35a-` bis `src/35z-*`, `src/40f-texts-batak.js`) per `ids.push` ergänzen, dazu die Region "Phonetik" (`src/35a-xsampa.js`, `REGIONS.push`). Sie stehen am Ende ihrer Region, in der Ladereihenfolge der Dateinamen. | Annahme (Ausschnitte einer Codesuche am 2026-12-24) | 2026-12-24 |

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

| Nr. | Id | Region | Schriftgruppe |
|---|---|---|---|
| 1 | `ru` | Osteuropa | Kyrillisch |
| 2 | `be` | Osteuropa | Kyrillisch |
| 3 | `uk` | Osteuropa | Kyrillisch |
| 4 | `rue` | Osteuropa | Kyrillisch |
| 5 | `rsk` | Osteuropa | Kyrillisch |
| 6 | `mol` | Osteuropa | Kyrillisch |
| 7 | `crh` | Osteuropa | Kyrillisch |
| 8 | `krl` | Osteuropa | Kyrillisch |
| 9 | `sjd` | Osteuropa | Kyrillisch |
| 10 | `gag` | Osteuropa | Kyrillisch |
| 11 | `tt` | Wolga und Ural | Kyrillisch |
| 12 | `ba` | Wolga und Ural | Kyrillisch |
| 13 | `cv` | Wolga und Ural | Kyrillisch |
| 14 | `xal` | Wolga und Ural | Kyrillisch |
| 15 | `kv` | Wolga und Ural | Kyrillisch |
| 16 | `udm` | Wolga und Ural | Kyrillisch |
| 17 | `mhr` | Wolga und Ural | Kyrillisch |
| 18 | `mrj` | Wolga und Ural | Kyrillisch |
| 19 | `myv` | Wolga und Ural | Kyrillisch |
| 20 | `mdf` | Wolga und Ural | Kyrillisch |
| 21 | `bg` | Balkan und Südeuropa | Kyrillisch |
| 22 | `sr` | Balkan und Südeuropa | Kyrillisch |
| 23 | `cnr` | Balkan und Südeuropa | Kyrillisch |
| 24 | `mk` | Balkan und Südeuropa | Kyrillisch |
| 25 | `el` | Balkan und Südeuropa | Griechisch |
| 26 | `bs` | Balkan und Südeuropa | Kyrillisch |
| 27 | `tsa` | Balkan und Südeuropa | Griechisch |
| 28 | `tsc` | Balkan und Südeuropa | Griechisch |
| 29 | `aat` | Balkan und Südeuropa | Griechisch |
| 30 | `pnt` | Balkan und Südeuropa | Griechisch |
| 31 | `run` | Historisches Europa | Runen und Ogham |
| 32 | `run2` | Historisches Europa | Runen und Ogham |
| 33 | `fuh` | Historisches Europa | Runen und Ogham |
| 34 | `ogam` | Historisches Europa | Runen und Ogham |
| 35 | `got` | Historisches Europa | Antike und frühe Alphabete |
| 36 | `ital` | Historisches Europa | Antike und frühe Alphabete |
| 37 | `glag` | Historisches Europa | Antike und frühe Alphabete |
| 38 | `cu` | Historisches Europa | Kyrillisch |
| 39 | `linb` | Historisches Europa | Antike und frühe Alphabete |
| 40 | `bsar` | Historisches Europa | Arabische Schrift |
| 41 | `bear` | Historisches Europa | Arabische Schrift |
| 42 | `shaw` | Historisches Europa | Weitere Schriften |
| 43 | `hung` | Historisches Europa | Runen und Ogham |
| 44 | `todr` | Historisches Europa | Weitere Schriften |
| 45 | `cprt` | Historisches Europa | Antike und frühe Alphabete |
| 46 | `ka` | Kaukasus | Georgisch und Armenisch |
| 47 | `xmf` | Kaukasus | Georgisch und Armenisch |
| 48 | `sva` | Kaukasus | Georgisch und Armenisch |
| 49 | `hy` | Kaukasus | Georgisch und Armenisch |
| 50 | `ab` | Kaukasus | Kyrillisch |
| 51 | `abq` | Kaukasus | Kyrillisch |
| 52 | `ady` | Kaukasus | Kyrillisch |
| 53 | `kbd` | Kaukasus | Kyrillisch |
| 54 | `ce` | Kaukasus | Kyrillisch |
| 55 | `inh` | Kaukasus | Kyrillisch |
| 56 | `av` | Kaukasus | Kyrillisch |
| 57 | `dar` | Kaukasus | Kyrillisch |
| 58 | `lbe` | Kaukasus | Kyrillisch |
| 59 | `lez` | Kaukasus | Kyrillisch |
| 60 | `agx` | Kaukasus | Kyrillisch |
| 61 | `rut` | Kaukasus | Kyrillisch |
| 62 | `tab` | Kaukasus | Kyrillisch |
| 63 | `nog` | Kaukasus | Kyrillisch |
| 64 | `os` | Kaukasus | Kyrillisch |
| 65 | `krc` | Kaukasus | Kyrillisch |
| 66 | `kum` | Kaukasus | Kyrillisch |
| 67 | `kmr` | Kaukasus | Kyrillisch |
| 68 | `az` | Kaukasus | Kyrillisch |
| 69 | `tkr` | Kaukasus | Kyrillisch |
| 70 | `ddo` | Kaukasus | Kyrillisch |
| 71 | `kjj` | Kaukasus | Kyrillisch |
| 72 | `ani` | Kaukasus | Kyrillisch |
| 73 | `udi` | Kaukasus | Kyrillisch |
| 74 | `ttt` | Kaukasus | Kyrillisch |
| 75 | `hyw` | Kaukasus | Georgisch und Armenisch |
| 76 | `ar` | Naher Osten | Arabische Schrift |
| 77 | `arn` | Naher Osten | Arabische Schrift |
| 78 | `fa` | Naher Osten | Arabische Schrift |
| 79 | `ur` | Naher Osten | Arabische Schrift |
| 80 | `ps` | Naher Osten | Arabische Schrift |
| 81 | `ckb` | Naher Osten | Arabische Schrift |
| 82 | `he` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 83 | `syr` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 84 | `thaa` | Naher Osten | Weitere Schriften |
| 85 | `sam` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 86 | `man` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 87 | `phn` | Naher Osten | Altorientalische Schriften |
| 88 | `uga` | Naher Osten | Altorientalische Schriften |
| 89 | `peo` | Naher Osten | Altorientalische Schriften |
| 90 | `ota` | Naher Osten | Arabische Schrift |
| 91 | `otm` | Naher Osten | Arabische Schrift |
| 92 | `armi` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 93 | `sah` | Sibirien | Kyrillisch |
| 94 | `bua` | Sibirien | Kyrillisch |
| 95 | `tyv` | Sibirien | Kyrillisch |
| 96 | `alt` | Sibirien | Kyrillisch |
| 97 | `kjh` | Sibirien | Kyrillisch |
| 98 | `cjs` | Sibirien | Kyrillisch |
| 99 | `evn` | Sibirien | Kyrillisch |
| 100 | `ckt` | Sibirien | Kyrillisch |
| 101 | `yrk` | Sibirien | Kyrillisch |
| 102 | `kca` | Sibirien | Kyrillisch |
| 103 | `mns` | Sibirien | Kyrillisch |
| 104 | `sel` | Sibirien | Kyrillisch |
| 105 | `eve` | Sibirien | Kyrillisch |
| 106 | `gld` | Sibirien | Kyrillisch |
| 107 | `itl` | Sibirien | Kyrillisch |
| 108 | `dlg` | Sibirien | Kyrillisch |
| 109 | `kpy` | Sibirien | Kyrillisch |
| 110 | `alr` | Sibirien | Kyrillisch |
| 111 | `niv` | Sibirien | Kyrillisch |
| 112 | `neg` | Sibirien | Kyrillisch |
| 113 | `ude` | Sibirien | Kyrillisch |
| 114 | `tof` | Sibirien | Kyrillisch |
| 115 | `ess` | Sibirien | Kyrillisch |
| 116 | `uz` | Zentralasien | Kyrillisch |
| 117 | `kk` | Zentralasien | Kyrillisch |
| 118 | `ky` | Zentralasien | Kyrillisch |
| 119 | `tg` | Zentralasien | Kyrillisch |
| 120 | `tk` | Zentralasien | Kyrillisch |
| 121 | `kaa` | Zentralasien | Kyrillisch |
| 122 | `ug` | Zentralasien | Kyrillisch |
| 123 | `dng` | Zentralasien | Kyrillisch |
| 124 | `mn` | Zentralasien | Kyrillisch |
| 125 | `wbl` | Zentralasien | Kyrillisch |
| 126 | `ugar` | Zentralasien | Arabische Schrift |
| 127 | `kkar` | Zentralasien | Arabische Schrift |
| 128 | `otk` | Zentralasien | Runen und Ogham |
| 129 | `ko` | Ostasien | Koreanisch und Japanisch |
| 130 | `hira` | Ostasien | Koreanisch und Japanisch |
| 131 | `kata` | Ostasien | Koreanisch und Japanisch |
| 132 | `bopo` | Ostasien | Bopomofo, Yi und Lisu |
| 133 | `mnt` | Ostasien | Mongolisch und Phags-pa |
| 134 | `mnc` | Ostasien | Mongolisch und Phags-pa |
| 135 | `sib` | Ostasien | Mongolisch und Phags-pa |
| 136 | `tod` | Ostasien | Mongolisch und Phags-pa |
| 137 | `phags` | Ostasien | Mongolisch und Phags-pa |
| 138 | `lisu` | Ostasien | Bopomofo, Yi und Lisu |
| 139 | `ii` | Ostasien | Bopomofo, Yi und Lisu |
| 140 | `xej` | Ostasien | Arabische Schrift |
| 141 | `hi` | Südasien | Indische Schriften (Brahmi) |
| 142 | `bn` | Südasien | Indische Schriften (Brahmi) |
| 143 | `pa` | Südasien | Indische Schriften (Brahmi) |
| 144 | `gu` | Südasien | Indische Schriften (Brahmi) |
| 145 | `or` | Südasien | Indische Schriften (Brahmi) |
| 146 | `ta` | Südasien | Indische Schriften (Brahmi) |
| 147 | `te` | Südasien | Indische Schriften (Brahmi) |
| 148 | `kn` | Südasien | Indische Schriften (Brahmi) |
| 149 | `ml` | Südasien | Indische Schriften (Brahmi) |
| 150 | `si` | Südasien | Indische Schriften (Brahmi) |
| 151 | `bo` | Südasien | Indische Schriften (Brahmi) |
| 152 | `olck` | Südasien | Weitere Schriften |
| 153 | `mr` | Südasien | Indische Schriften (Brahmi) |
| 154 | `ne` | Südasien | Indische Schriften (Brahmi) |
| 155 | `sa` | Südasien | Indische Schriften (Brahmi) |
| 156 | `mai` | Südasien | Indische Schriften (Brahmi) |
| 157 | `doi` | Südasien | Indische Schriften (Brahmi) |
| 158 | `hne` | Südasien | Indische Schriften (Brahmi) |
| 159 | `anp` | Südasien | Indische Schriften (Brahmi) |
| 160 | `as` | Südasien | Indische Schriften (Brahmi) |
| 161 | `sd` | Südasien | Arabische Schrift |
| 162 | `pnb` | Südasien | Arabische Schrift |
| 163 | `mni` | Südasien | Indische Schriften (Brahmi) |
| 164 | `ks` | Südasien | Arabische Schrift |
| 165 | `new` | Südasien | Indische Schriften (Brahmi) |
| 166 | `lep` | Südasien | Indische Schriften (Brahmi) |
| 167 | `th` | Südostasien | Festlandsüdostasien |
| 168 | `lo` | Südostasien | Festlandsüdostasien |
| 169 | `my` | Südostasien | Festlandsüdostasien |
| 170 | `km` | Südostasien | Festlandsüdostasien |
| 171 | `tth` | Südostasien | Festlandsüdostasien |
| 172 | `ntl` | Südostasien | Festlandsüdostasien |
| 173 | `vi` | Südostasien | Weitere Schriften |
| 174 | `jv` | Südostasien | Indonesische Schriften |
| 175 | `ban` | Südostasien | Indonesische Schriften |
| 176 | `sun` | Südostasien | Indonesische Schriften |
| 177 | `rej` | Südostasien | Indonesische Schriften |
| 178 | `bug` | Südostasien | Indonesische Schriften |
| 179 | `bay` | Südostasien | Philippinische Schriften |
| 180 | `hnn` | Südostasien | Philippinische Schriften |
| 181 | `buh` | Südostasien | Philippinische Schriften |
| 182 | `tbw` | Südostasien | Philippinische Schriften |
| 183 | `jawi` | Südostasien | Arabische Schrift |
| 184 | `pegj` | Südostasien | Arabische Schrift |
| 185 | `pegs` | Südostasien | Arabische Schrift |
| 186 | `thp` | Südostasien | Festlandsüdostasien |
| 187 | `bbc` | Südostasien | Indonesische Schriften |
| 188 | `tfng` | Afrika | Nordafrika und Äthiopien |
| 189 | `gez` | Afrika | Nordafrika und Äthiopien |
| 190 | `cop` | Afrika | Ägypten und Nubien |
| 191 | `egy` | Afrika | Ägypten und Nubien |
| 192 | `mrc` | Afrika | Ägypten und Nubien |
| 193 | `mrh` | Afrika | Ägypten und Nubien |
| 194 | `nko` | Afrika | Neuere afrikanische Schriften |
| 195 | `adlm` | Afrika | Neuere afrikanische Schriften |
| 196 | `vai` | Afrika | Neuere afrikanische Schriften |
| 197 | `bam` | Afrika | Neuere afrikanische Schriften |
| 198 | `osm` | Afrika | Neuere afrikanische Schriften |
| 199 | `bass` | Afrika | Neuere afrikanische Schriften |
| 200 | `gara` | Afrika | Neuere afrikanische Schriften |
| 201 | `mnd` | Afrika | Neuere afrikanische Schriften |
| 202 | `med` | Afrika | Neuere afrikanische Schriften |
| 203 | `wol` | Afrika | Arabische Schrift |
| 204 | `hau` | Afrika | Arabische Schrift |
| 205 | `shi` | Afrika | Arabische Schrift |
| 206 | `sw` | Afrika | Arabische Schrift |
| 207 | `chr` | Nordamerika | Silbenschriften Nordamerikas |
| 208 | `cr` | Nordamerika | Silbenschriften Nordamerikas |
| 209 | `oj` | Nordamerika | Silbenschriften Nordamerikas |
| 210 | `iu` | Nordamerika | Silbenschriften Nordamerikas |
| 211 | `dsrt` | Nordamerika | Weitere Schriften |
| 212 | `osge` | Nordamerika | Weitere Schriften |
| 213 | `xs` | Phonetik | Weitere Schriften |

## Offene Punkte

- Abgleich mit den Kopf-Zeilen der Themendateien: Nur `docs/urs/lisu/lisu.md` hat einen Kopf im Format HS-W14 (Region und Schriftgruppe gleich der Liste). Die übrigen Köpfe sind nicht im Format und nicht gelesen.
- Die 31 Schemata aus SL5 sind nur aus Ausschnitten belegt; die Dateien sind nicht vollständig gelesen.
- Reihenfolge der Schriftgruppen: übernommen aus `SCRIPTGROUPS`, nicht entschieden.
- Reihenfolge der Schemata in einer Region: Die Basisliste folgt `REGIONS`, die ergänzten Schemata stehen in der Ladereihenfolge am Ende; eine gewollte Reihenfolge ist nicht entschieden.
