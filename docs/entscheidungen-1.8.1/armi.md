# Imperial Aramaic (`armi`), Entscheidungen Version 1.8.1

Stand: 2026-11-29. Status: Entwurf, Fragen A1 bis A6 offen.
Schema-ID: `armi` (Annahme: frei, vor dem Bauen gegen `SCHEMES` prüfen). Region: Naher Osten. Schriftgruppe: siehe Frage A5. Typ `cmap` wie Phönizisch (`phn`) in `src/25-near-east.js`; von rechts nach links.
Block: U+10840 bis U+1085F, 31 vergebene Zeichen (U+10856 ist nicht vergeben). Einfache Buchstabenschrift ohne Groß- und Kleinschreibung: 22 Konsonantenbuchstaben, keine Vokalzeichen.
Quellen: Unicode-Standard Kapitel 10.4 (nur als Auszug gelesen: 22 Konsonantenbuchstaben, keine Vokalzeichen), Unicode-Zeichendatenbank (Namen und Codepunkte, mit Python `unicodedata` in Unicode 15.0 geprüft), Wikipedia (Imperial Aramaic (Unicode block)), `src/25-near-east.js` (Eingabe von `phn`). Schriftart: Noto Sans Imperial Aramaic (bei Google Fonts vorhanden).

## Entscheidungen

| Nr. | Frage | Vorschlag | Status | Datum |
|-----|-------|-----------|--------|-------|
| A1 | Eingabe der Buchstaben | wie Phönizisch (Tabelle 1); `H T C` sind andere Buchstaben als `h t c` | Entwurf, Frage A1 | 2026-11-29 |
| A2 | Vokale `a e i o u` | unverändert lassen wie bei Phönizisch, Samaritanisch und Mandäisch; Alternative: weglassen | Entwurf, Frage A2 | 2026-11-29 |
| A3 | Zahlen | nicht umgesetzt, Ziffern bleiben; Alternative: `#` vor der Zahl, additiv aus Tabelle 2 | Entwurf, Frage A3 | 2026-11-29 |
| A4 | Abschnittszeichen U+10857 | nicht umgesetzt; Alternative: `\|` | Entwurf, Frage A4 | 2026-11-29 |
| A5 | Schriftgruppe | „Hebräisch, Syrisch und Verwandte“ (`he syr sam man`); Alternative „Altorientalische Schriften“ (`phn uga peo`) | Entwurf, Frage A5 | 2026-11-29 |
| A6 | Beispiele und Hinweis | wie unten | Entwurf, Frage A6 | 2026-11-29 |
| 7 | Schriftart | Noto Sans Imperial Aramaic; Link in `index.html`, Eintrag in `style.css` und `NOTICE.md` | Annahme | 2026-11-29 |

## Regeln (nach dem vorhandenen Konverter `convertCmap`)

1. Von links nach rechts gilt die längste Übereinstimmung zuerst (`sh` vor `s`).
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

Die Eingaben entsprechen genau der Tabelle von `phn` in `src/25-near-east.js` (gleiche 22 Schlüssel in der gleichen Reihenfolge der Buchstaben).

## Tabelle 2: Abschnittszeichen und Zahlzeichen (U+10857 bis U+1085F)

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

## Fragen mit Empfehlung

- **A1 Eingabe:** Empfehlung: genau wie bei Phönizisch (Tabelle 1), damit beide Schriften gleich getippt werden. Zusätzliche Kürzel wie bei Hebräisch (`kh`, `ts`, `f`, `v`) werden nicht aufgenommen.
- **A2 Vokale:** Empfehlung: unverändert lassen (wie `phn`, `sam`, `man`). Die Schrift hat keine Vokalzeichen, im Ergebnis stehen dann lateinische Vokale zwischen den Buchstaben. Alternative: Vokale weglassen (näher an der echten Schrift, aber ein Wort wie `malka` ergäbe nur MEM, LAMEDH, KAPH).
- **A3 Zahlen:** Empfehlung: in 1.8.1 nicht umsetzen. Die Zahlzeichen sind additiv (1, 2, 3, 10, 20, 100, 1000, 10000) und bräuchten wie bei Altungarisch eine Eingabe mit `#`.
- **A4 Abschnittszeichen:** Empfehlung: nicht umsetzen.
- **A5 Schriftgruppe:** Empfehlung: „Hebräisch, Syrisch und Verwandte“, weil Imperial Aramaic die Vorstufe von Hebräisch und Syrisch ist. Phönizisch steht in „Altorientalische Schriften“.
- **A6 Beispiele:** Entwurf in den Beispielen unten.

## Beispiele und Hinweis (Entwurf)

Eigene Wörter und Ortsnamen, als Konsonantengerüst geschrieben (unabhängig von A2). Nicht gegen Quellen geprüft; Zeile 3 ist das Alphabet in der Eingabeschreibung.

- Zeile 1: `'rm, mlk, byt, 'b, 'm`
- Zeile 2: `dmsq, bbl, nynwh, 'shwr`
- Zeile 3: `' b g d h w z H T y k l m n s ` p C q r sh t`

Hinweis (höchstens 450 Zeichen, Entwurf): „Imperial Aramaic (Reichsaramäisch), von rechts nach links. Eingabe wie bei Phönizisch: ' b g d h w z H T y k l m n s ` p C q r sh t; H T C stehen für ḥ ṭ ṣ, Backtick für ʿ, ' für ʾ. Die Schrift hat keine Vokalzeichen; Vokale bleiben unverändert. \ trennt (s\h). Nicht von Muttersprachlern geprüft.“

## Offene Punkte

- Fragen A1 bis A6 beantworten.
- Kennung `armi` gegen alle Einträge in `SCHEMES` prüfen.
- Zahlzeichen und Abschnittszeichen (A3, A4) bleiben offen, wenn nicht umgesetzt.
