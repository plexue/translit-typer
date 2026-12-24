# Imperial Aramaic (`armi`), Entscheidungen Version 1.8.1

Stand: 2026-11-29 (Kopf, Hinweise, Beispiele und Entscheidung 8 neu, Regel 1 ergänzt, 2026-12-24). Status: bestätigt (alle Vorschläge A1 bis A6 angenommen am 2026-11-29).
Schema-ID: `armi` (frei, vom Nutzer lokal bestätigt am 2026-11-29). Region: Naher Osten. Schriftgruppe: „Hebräisch, Syrisch und Verwandte“ (A5). Typ `cmap` wie Phönizisch (`phn`) in `src/25-near-east.js`; von rechts nach links.
Block: U+10840 bis U+1085F, 31 vergebene Zeichen (U+10856 ist nicht vergeben). Einfache Buchstabenschrift ohne Groß- und Kleinschreibung: 22 Konsonantenbuchstaben, keine Vokalzeichen.
Quellen: Unicode-Standard Kapitel 10.4 (nur als Auszug gelesen: 22 Konsonantenbuchstaben, keine Vokalzeichen), Unicode-Zeichendatenbank (Namen und Codepunkte, mit Python `unicodedata` in Unicode 15.0 geprüft), Wikipedia (Imperial Aramaic (Unicode block)), `src/25-near-east.js` (Eingabe von `phn`). Schriftart: Noto Sans Imperial Aramaic (bei Google Fonts vorhanden).

## Kopf

- Schema-Id: `armi`
- Bezeichnung: Imperial Aramaic (Reichsaramäisch)
- Region: Naher Osten
- Schriftgruppe: Hebräisch, Syrisch und Verwandte
- Richtung: rechts-nach-links

## Hinweise

- Imperial Aramaic (Reichsaramäisch), von rechts nach links. Eingabe wie bei Phönizisch: ' b g d h w z H T y k l m n s ` p C q r sh t; H T C stehen für ḥ ṭ ṣ, Backtick für ʿ, ' für ʾ. Groß- und Kleinschreibung wird nur bei h und H sowie t und T unterschieden. Die Schrift hat keine Vokalzeichen; Vokale bleiben unverändert. \ trennt (s\h). Nicht von Muttersprachlern geprüft.

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `'rm, mlk, byt, 'b, 'm` | 𐡀𐡓𐡌, 𐡌𐡋𐡊, 𐡁𐡉𐡕, 𐡀𐡁, 𐡀𐡌 | A6, eigene Wörter, Ausgabe aus Tabelle 1 abgeleitet | Annahme |
| `dmsq, bbl, nynwh, 'shwr` | 𐡃𐡌𐡎𐡒, 𐡁𐡁𐡋, 𐡍𐡉𐡍𐡅𐡄, 𐡀𐡔𐡅𐡓 | A6, eigene Ortsnamen, Ausgabe aus Tabelle 1 abgeleitet | Annahme |
| `` ' b g d h w z H T y k l m n s ` p C q r sh t `` | 𐡀 𐡁 𐡂 𐡃 𐡄 𐡅 𐡆 𐡇 𐡈 𐡉 𐡊 𐡋 𐡌 𐡍 𐡎 𐡏 𐡐 𐡑 𐡒 𐡓 𐡔 𐡕 | A6, das Alphabet in der Eingabeschreibung | Annahme |

## Entscheidungen

| Nr. | Frage | Vorschlag | Status | Datum |
|-----|-------|-----------|--------|-------|
| A1 | Eingabe der Buchstaben | wie Phönizisch (Tabelle 1); `H T C` sind andere Buchstaben als `h t c` | bestätigt | 2026-11-29 |
| A2 | Vokale `a e i o u` | unverändert lassen wie bei Phönizisch, Samaritanisch und Mandäisch; Alternative: weglassen | bestätigt (unverändert) | 2026-11-29 |
| A3 | Zahlen | nicht umgesetzt, Ziffern bleiben; Alternative: `#` vor der Zahl, additiv aus Tabelle 2 | bestätigt (nicht umgesetzt) | 2026-11-29 |
| A4 | Abschnittszeichen U+10857 | nicht umgesetzt; Alternative: `\|` | bestätigt (nicht umgesetzt) | 2026-11-29 |
| A5 | Schriftgruppe | „Hebräisch, Syrisch und Verwandte“ (`he syr sam man`); Alternative „Altorientalische Schriften“ (`phn uga peo`) | bestätigt | 2026-11-29 |
| A6 | Beispiele und Hinweis | wie unten | bestätigt | 2026-11-29 |
| 7 | Schriftart | Noto Sans Imperial Aramaic; Link in `index.html`, Eintrag in `style.css` und `NOTICE.md` | Annahme | 2026-11-29 |
| 8 | Groß- und Kleinschreibung der Eingabe | `HS-W5` (4) gilt unverändert: Nur `h` und `H` sowie `t` und `T` werden unterschieden, alle übrigen Eingaben gelten ohne Unterschied. Damit ergeben auch `c`, `B` und `Sh` Buchstaben (`c` wie `C` ṣ, `B` wie `b`, `Sh` wie `sh`). Die Aussage von A1, `H T C` seien andere Buchstaben als `h t c`, gilt nur noch für `h` und `H` sowie `t` und `T`. Das Verhalten ändert sich gegenüber Version 1.8.1 (`src/35w-imperial-aramaic.js` und `convertCmap` nicht gelesen). | bestätigt (Nutzer, Option B) | 2026-12-24 |

## Regeln (nach dem vorhandenen Konverter `convertCmap`)

1. Von links nach rechts gilt die längste Übereinstimmung zuerst (`sh` vor `s`). Bei gleicher Länge zählt zuerst der Text wie getippt, danach der Text in Kleinschreibung (SS-F36): `H` findet den Schlüssel `H`, `C` und `Sh` finden die Schlüssel `c` und `sh`.
2. `\` verhindert die Übereinstimmung und wird nicht ausgegeben (`s\h` ergibt SAMEKH und HE).
3. Alles andere (Vokale, Ziffern, Satzzeichen, Leerzeichen) bleibt unverändert; die Eingabe wird zuerst NFC-normalisiert.

## Tabelle 1: Buchstaben (U+10840 bis U+10855)

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| ' | 𐡀 | U+10840 LETTER ALEPH |
| b | 𐡁 | U+10841 LETTER BETH |
| g | 𐡂 | U+10842 LETTER GIMEL |
| d | 𐡃 | U+10843 LETTER DALETH |
| h | 𐡄 | U+10844 LETTER HE |
| w | 𐡅 | U+10845 LETTER WAW |
| z | 𐡆 | U+10846 LETTER ZAYIN |
| H | 𐡇 | U+10847 LETTER HETH |
| T | 𐡈 | U+10848 LETTER TETH |
| y | 𐡉 | U+10849 LETTER YODH |
| k | 𐡊 | U+1084A LETTER KAPH |
| l | 𐡋 | U+1084B LETTER LAMEDH |
| m | 𐡌 | U+1084C LETTER MEM |
| n | 𐡍 | U+1084D LETTER NUN |
| s | 𐡎 | U+1084E LETTER SAMEKH |
| ` | 𐡏 | U+1084F LETTER AYIN |
| p | 𐡐 | U+10850 LETTER PE |
| C | 𐡑 | U+10851 LETTER SADHE |
| q | 𐡒 | U+10852 LETTER QOPH |
| r | 𐡓 | U+10853 LETTER RESH |
| sh | 𐡔 | U+10854 LETTER SHIN |
| t | 𐡕 | U+10855 LETTER TAW |

Die Eingaben entsprechen genau der Tabelle von `phn` in `src/25-near-east.js` (gleiche 22 Schlüssel in der gleichen Reihenfolge der Buchstaben; am Quelltext geprüft am 2026-11-29).

## Tabelle 2: Abschnittszeichen und Zahlzeichen (U+10857 bis U+1085F)

Nicht umgesetzt (A3, A4).

| Zeichen | Unicode-Name |
|---------|--------------|
| 𐡗 | U+10857 SECTION SIGN |
| 𐡘 | U+10858 NUMBER ONE |
| 𐡙 | U+10859 NUMBER TWO |
| 𐡚 | U+1085A NUMBER THREE |
| 𐡛 | U+1085B NUMBER TEN |
| 𐡜 | U+1085C NUMBER TWENTY |
| 𐡝 | U+1085D NUMBER ONE HUNDRED |
| 𐡞 | U+1085E NUMBER ONE THOUSAND |
| 𐡟 | U+1085F NUMBER TEN THOUSAND |

## Entscheidungen im Wortlaut (bestätigt 2026-11-29)

- **A1 Eingabe:** genau wie bei Phönizisch (Tabelle 1), damit beide Schriften gleich getippt werden. Zusätzliche Kürzel wie bei Hebräisch (`kh`, `ts`, `f`, `v`) werden nicht aufgenommen.
- **A2 Vokale:** unverändert lassen (wie `phn`, `sam`, `man`). Die Schrift hat keine Vokalzeichen, im Ergebnis stehen dann lateinische Vokale zwischen den Buchstaben. Alternative (verworfen): Vokale weglassen.
- **A3 Zahlen:** in 1.8.1 nicht umsetzen. Die Zahlzeichen sind additiv (1, 2, 3, 10, 20, 100, 1000, 10000) und bräuchten wie bei Altungarisch eine Eingabe mit `#`.
- **A4 Abschnittszeichen:** nicht umsetzen.
- **A5 Schriftgruppe:** „Hebräisch, Syrisch und Verwandte“, weil Imperial Aramaic die Vorstufe von Hebräisch und Syrisch ist. Phönizisch steht in „Altorientalische Schriften“.
- **A6 Beispiele:** wie unten.

## Beispiele und Hinweis (bestätigt)

Eigene Wörter und Ortsnamen, als Konsonantengerüst geschrieben (unabhängig von A2). Nicht gegen Quellen geprüft; Zeile 3 ist das Alphabet in der Eingabeschreibung.

- Zeile 1: `'rm, mlk, byt, 'b, 'm`
- Zeile 2: `dmsq, bbl, nynwh, 'shwr`
- Zeile 3: `' b g d h w z H T y k l m n s ` p C q r sh t`

Hinweis (höchstens 450 Zeichen): „Imperial Aramaic (Reichsaramäisch), von rechts nach links. Eingabe wie bei Phönizisch: ' b g d h w z H T y k l m n s ` p C q r sh t; H T C stehen für ḥ ṭ ṣ, Backtick für ʿ, ' für ʾ. Die Schrift hat keine Vokalzeichen; Vokale bleiben unverändert. \ trennt (s\h). Nicht von Muttersprachlern geprüft.“

## Umsetzung (bestätigt)

- `src/35w-imperial-aramaic.js` (neu): Karte wie `phn` mit den Zeichen U+10840 bis U+10855; `SCHEMES.armi` mit `type:"cmap"`, `rtl:true`, `ckeys` nach Länge sortiert (wie in `src/25-near-east.js`); Eintrag in Region „Naher Osten“ und Schriftgruppe „Hebräisch, Syrisch und Verwandte“ nach dem Muster von `src/35v-old-turkic.js` (`REGIONS.find(...).ids.push`, `SCRIPTGROUPS.find(...).ids.push`, `SCRIPT_OF.armi`).
- Ein eigener Konverter ist nicht nötig: `CONVERTERS.cmap` in `src/47-interface.js` ruft `convertCmap(t, id)` auf.
- Beispiele und Hinweis in `src/40h-texts-v181.js` (neu; `Object.assign(EXAMPLES, ...)` und `Object.assign(NOTES, ...)` nach dem Muster von `src/40g-texts-sonstige.js`).
- Schriftart Noto Sans Imperial Aramaic in `index.html`, `style.css`, `NOTICE.md`.
- Dateinamen `35w` und `40h` vom Nutzer lokal als frei bestätigt (35w) beziehungsweise in der Dateiliste des Branches nicht vorhanden (40h).

## Offene Punkte

- Zahlzeichen und Abschnittszeichen (A3, A4) bleiben unumgesetzt; später prüfen (Eingabe mit `#`, additiv).
- Zuordnungen nicht von Muttersprachlern geprüft.
- `tests/vowels.test.js` und `tests/golden.json` mitpflegen (siehe Release-Prüfliste in `TODO.md`).
