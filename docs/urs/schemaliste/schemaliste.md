# Schemaliste (Regionen, Schriftgruppen, Reihenfolge)

Datum: 2026-12-24. Status: Entwurf. Bezug: SS-F15 in `docs/urs-allgemein/schema-struktur.md`, HS-W14 in `docs/urs-allgemein/hilfe-und-schema.md`, E12 in `docs/urs/editor/editor.md`.

Quellen, vollständig gelesen: `src/34-regions.js` (Blob af85e445), `src/35-scriptgroups.js` (Blob c726ec36), Stand `main` 5d0f6002. Nicht gelesen: der Kopf der Themendateien (Zeilen "Region" und "Schriftgruppe").

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| SL1 | Wo stehen Namen und Reihenfolge von Regionen und Schriftgruppen? | In dieser Datei, in den Tabellen "Regionen" und "Schriftgruppen". Der Generator schreibt daraus `regions` und `scriptGroups` im Manifest (SS-F15). | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL2 | Wo steht die Reihenfolge der Schemata? | In der Tabelle "Schemata", einmal für beide Ansichten. Grundlage ist die Reihenfolge von `REGIONS`. Der Generator schreibt `schemes` in dieser Reihenfolge. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL3 | Woher kommen Region und Schriftgruppe je Schrift? | Aus dem Kopf der Themendatei (HS-W14). Die Spalten in der Tabelle "Schemata" sind Prüfwerte; ein Test vergleicht beides. | bestätigt (Nutzer, Option A) | 2026-12-24 |
| SL4 | Inhalt der Tabellen | Aus dem Code übernommen: 13 Regionen, 20 Schriftgruppen, 182 Schemata. Nicht gegen die Themendateien geprüft. | Annahme | 2026-12-24 |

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
| 27 | `run` | Historisches Europa | Runen und Ogham |
| 28 | `run2` | Historisches Europa | Runen und Ogham |
| 29 | `fuh` | Historisches Europa | Runen und Ogham |
| 30 | `ogam` | Historisches Europa | Runen und Ogham |
| 31 | `got` | Historisches Europa | Antike und frühe Alphabete |
| 32 | `ital` | Historisches Europa | Antike und frühe Alphabete |
| 33 | `glag` | Historisches Europa | Antike und frühe Alphabete |
| 34 | `cu` | Historisches Europa | Kyrillisch |
| 35 | `linb` | Historisches Europa | Antike und frühe Alphabete |
| 36 | `bsar` | Historisches Europa | Arabische Schrift |
| 37 | `bear` | Historisches Europa | Arabische Schrift |
| 38 | `ka` | Kaukasus | Georgisch und Armenisch |
| 39 | `xmf` | Kaukasus | Georgisch und Armenisch |
| 40 | `sva` | Kaukasus | Georgisch und Armenisch |
| 41 | `hy` | Kaukasus | Georgisch und Armenisch |
| 42 | `ab` | Kaukasus | Kyrillisch |
| 43 | `abq` | Kaukasus | Kyrillisch |
| 44 | `ady` | Kaukasus | Kyrillisch |
| 45 | `kbd` | Kaukasus | Kyrillisch |
| 46 | `ce` | Kaukasus | Kyrillisch |
| 47 | `inh` | Kaukasus | Kyrillisch |
| 48 | `av` | Kaukasus | Kyrillisch |
| 49 | `dar` | Kaukasus | Kyrillisch |
| 50 | `lbe` | Kaukasus | Kyrillisch |
| 51 | `lez` | Kaukasus | Kyrillisch |
| 52 | `agx` | Kaukasus | Kyrillisch |
| 53 | `rut` | Kaukasus | Kyrillisch |
| 54 | `tab` | Kaukasus | Kyrillisch |
| 55 | `nog` | Kaukasus | Kyrillisch |
| 56 | `os` | Kaukasus | Kyrillisch |
| 57 | `krc` | Kaukasus | Kyrillisch |
| 58 | `kum` | Kaukasus | Kyrillisch |
| 59 | `kmr` | Kaukasus | Kyrillisch |
| 60 | `az` | Kaukasus | Kyrillisch |
| 61 | `tkr` | Kaukasus | Kyrillisch |
| 62 | `ddo` | Kaukasus | Kyrillisch |
| 63 | `kjj` | Kaukasus | Kyrillisch |
| 64 | `ani` | Kaukasus | Kyrillisch |
| 65 | `udi` | Kaukasus | Kyrillisch |
| 66 | `ttt` | Kaukasus | Kyrillisch |
| 67 | `ar` | Naher Osten | Arabische Schrift |
| 68 | `arn` | Naher Osten | Arabische Schrift |
| 69 | `fa` | Naher Osten | Arabische Schrift |
| 70 | `ur` | Naher Osten | Arabische Schrift |
| 71 | `ps` | Naher Osten | Arabische Schrift |
| 72 | `ckb` | Naher Osten | Arabische Schrift |
| 73 | `he` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 74 | `syr` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 75 | `thaa` | Naher Osten | Weitere Schriften |
| 76 | `sam` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 77 | `man` | Naher Osten | Hebräisch, Syrisch und Verwandte |
| 78 | `phn` | Naher Osten | Altorientalische Schriften |
| 79 | `uga` | Naher Osten | Altorientalische Schriften |
| 80 | `peo` | Naher Osten | Altorientalische Schriften |
| 81 | `sah` | Sibirien | Kyrillisch |
| 82 | `bua` | Sibirien | Kyrillisch |
| 83 | `tyv` | Sibirien | Kyrillisch |
| 84 | `alt` | Sibirien | Kyrillisch |
| 85 | `kjh` | Sibirien | Kyrillisch |
| 86 | `cjs` | Sibirien | Kyrillisch |
| 87 | `evn` | Sibirien | Kyrillisch |
| 88 | `ckt` | Sibirien | Kyrillisch |
| 89 | `yrk` | Sibirien | Kyrillisch |
| 90 | `kca` | Sibirien | Kyrillisch |
| 91 | `mns` | Sibirien | Kyrillisch |
| 92 | `sel` | Sibirien | Kyrillisch |
| 93 | `eve` | Sibirien | Kyrillisch |
| 94 | `gld` | Sibirien | Kyrillisch |
| 95 | `itl` | Sibirien | Kyrillisch |
| 96 | `dlg` | Sibirien | Kyrillisch |
| 97 | `kpy` | Sibirien | Kyrillisch |
| 98 | `alr` | Sibirien | Kyrillisch |
| 99 | `niv` | Sibirien | Kyrillisch |
| 100 | `neg` | Sibirien | Kyrillisch |
| 101 | `ude` | Sibirien | Kyrillisch |
| 102 | `tof` | Sibirien | Kyrillisch |
| 103 | `ess` | Sibirien | Kyrillisch |
| 104 | `uz` | Zentralasien | Kyrillisch |
| 105 | `kk` | Zentralasien | Kyrillisch |
| 106 | `ky` | Zentralasien | Kyrillisch |
| 107 | `tg` | Zentralasien | Kyrillisch |
| 108 | `tk` | Zentralasien | Kyrillisch |
| 109 | `kaa` | Zentralasien | Kyrillisch |
| 110 | `ug` | Zentralasien | Kyrillisch |
| 111 | `dng` | Zentralasien | Kyrillisch |
| 112 | `mn` | Zentralasien | Kyrillisch |
| 113 | `wbl` | Zentralasien | Kyrillisch |
| 114 | `ko` | Ostasien | Koreanisch und Japanisch |
| 115 | `hira` | Ostasien | Koreanisch und Japanisch |
| 116 | `kata` | Ostasien | Koreanisch und Japanisch |
| 117 | `bopo` | Ostasien | Bopomofo, Yi und Lisu |
| 118 | `mnt` | Ostasien | Mongolisch und Phags-pa |
| 119 | `mnc` | Ostasien | Mongolisch und Phags-pa |
| 120 | `sib` | Ostasien | Mongolisch und Phags-pa |
| 121 | `tod` | Ostasien | Mongolisch und Phags-pa |
| 122 | `phags` | Ostasien | Mongolisch und Phags-pa |
| 123 | `lisu` | Ostasien | Bopomofo, Yi und Lisu |
| 124 | `ii` | Ostasien | Bopomofo, Yi und Lisu |
| 125 | `hi` | Südasien | Indische Schriften (Brahmi) |
| 126 | `bn` | Südasien | Indische Schriften (Brahmi) |
| 127 | `pa` | Südasien | Indische Schriften (Brahmi) |
| 128 | `gu` | Südasien | Indische Schriften (Brahmi) |
| 129 | `or` | Südasien | Indische Schriften (Brahmi) |
| 130 | `ta` | Südasien | Indische Schriften (Brahmi) |
| 131 | `te` | Südasien | Indische Schriften (Brahmi) |
| 132 | `kn` | Südasien | Indische Schriften (Brahmi) |
| 133 | `ml` | Südasien | Indische Schriften (Brahmi) |
| 134 | `si` | Südasien | Indische Schriften (Brahmi) |
| 135 | `bo` | Südasien | Indische Schriften (Brahmi) |
| 136 | `olck` | Südasien | Weitere Schriften |
| 137 | `mr` | Südasien | Indische Schriften (Brahmi) |
| 138 | `ne` | Südasien | Indische Schriften (Brahmi) |
| 139 | `sa` | Südasien | Indische Schriften (Brahmi) |
| 140 | `mai` | Südasien | Indische Schriften (Brahmi) |
| 141 | `doi` | Südasien | Indische Schriften (Brahmi) |
| 142 | `hne` | Südasien | Indische Schriften (Brahmi) |
| 143 | `anp` | Südasien | Indische Schriften (Brahmi) |
| 144 | `as` | Südasien | Indische Schriften (Brahmi) |
| 145 | `sd` | Südasien | Arabische Schrift |
| 146 | `pnb` | Südasien | Arabische Schrift |
| 147 | `th` | Südostasien | Festlandsüdostasien |
| 148 | `lo` | Südostasien | Festlandsüdostasien |
| 149 | `my` | Südostasien | Festlandsüdostasien |
| 150 | `km` | Südostasien | Festlandsüdostasien |
| 151 | `tth` | Südostasien | Festlandsüdostasien |
| 152 | `ntl` | Südostasien | Festlandsüdostasien |
| 153 | `vi` | Südostasien | Weitere Schriften |
| 154 | `jv` | Südostasien | Indonesische Schriften |
| 155 | `ban` | Südostasien | Indonesische Schriften |
| 156 | `sun` | Südostasien | Indonesische Schriften |
| 157 | `rej` | Südostasien | Indonesische Schriften |
| 158 | `bug` | Südostasien | Indonesische Schriften |
| 159 | `bay` | Südostasien | Philippinische Schriften |
| 160 | `hnn` | Südostasien | Philippinische Schriften |
| 161 | `buh` | Südostasien | Philippinische Schriften |
| 162 | `tbw` | Südostasien | Philippinische Schriften |
| 163 | `tfng` | Afrika | Nordafrika und Äthiopien |
| 164 | `gez` | Afrika | Nordafrika und Äthiopien |
| 165 | `cop` | Afrika | Ägypten und Nubien |
| 166 | `egy` | Afrika | Ägypten und Nubien |
| 167 | `mrc` | Afrika | Ägypten und Nubien |
| 168 | `mrh` | Afrika | Ägypten und Nubien |
| 169 | `nko` | Afrika | Neuere afrikanische Schriften |
| 170 | `adlm` | Afrika | Neuere afrikanische Schriften |
| 171 | `vai` | Afrika | Neuere afrikanische Schriften |
| 172 | `bam` | Afrika | Neuere afrikanische Schriften |
| 173 | `osm` | Afrika | Neuere afrikanische Schriften |
| 174 | `bass` | Afrika | Neuere afrikanische Schriften |
| 175 | `gara` | Afrika | Neuere afrikanische Schriften |
| 176 | `mnd` | Afrika | Neuere afrikanische Schriften |
| 177 | `med` | Afrika | Neuere afrikanische Schriften |
| 178 | `chr` | Nordamerika | Silbenschriften Nordamerikas |
| 179 | `cr` | Nordamerika | Silbenschriften Nordamerikas |
| 180 | `oj` | Nordamerika | Silbenschriften Nordamerikas |
| 181 | `iu` | Nordamerika | Silbenschriften Nordamerikas |
| 182 | `dsrt` | Nordamerika | Weitere Schriften |

## Offene Punkte

- Die Region "Phonetik" (BT4 in `docs/urs/beispieltexte/beispieltexte.md`) fehlt im Code und in dieser Liste.
- Abgleich mit den Kopf-Zeilen der Themendateien.
- Reihenfolge der Schriftgruppen: übernommen aus `SCRIPTGROUPS`, nicht entschieden.
