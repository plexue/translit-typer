# WX-Notation: Zeichenliste (Gujarati, Gurmukhi, Telugu, Bengali, Kannada, Malayalam, Devanagari-Sprachen)

Stand: 18.12.2026. Status je Eintrag: Entwurf, bestätigt oder Annahme. Zeilen sind Annahme, bis die ISCII-Tabelle gelesen ist, außer wo "belegt" oder "bestätigt" steht (Wikipedia, WX notation; Entscheidungen W8 bis W38 in `wx-notation.md`).

## Konsonanten (Kern, gleich für gu, pa, te)

| WX | Devanagari | Status |
|---|---|---|
| k K g G f | क ख ग घ ङ | belegt |
| c C j J F | च छ ज झ ञ | belegt |
| t T d D N | ट ठ ड ढ ण | belegt |
| w W x X n | त थ द ध न | belegt |
| p P b B m | प फ ब भ म | belegt |
| y r l v | य र ल व | belegt |
| S R s h | श ष स ह | belegt |
| lY | ळ | belegt |
| rY, rZ | ऱ | rY belegt (ISCII D0), rZ bestätigt (W18) |

## Vokale und Zeichen

| WX | Devanagari | Status |
|---|---|---|
| a A i I u U | अ आ इ ई उ ऊ | belegt |
| e E o O | ए ऐ ओ औ | belegt |
| eV, oV | ऎ ऒ | belegt (ISCII AB und AF; oV bestätigt W22) |
| q Q L | ऋ ॠ ऌ | belegt |
| EY, OY | ऍ ऑ | belegt (ISCII AE und B2; bestätigt W22) |
| M H z | ं ः ँ | belegt |
| Z (allein) | ऽ | belegt (Sanskrit) |

## Gujarati

Alle Zeichen des Kerns. Entfällt: eV, oV (kein kurzes e/o). ळ = ળ, ऍ = ઍ, ऑ = ઑ. Finales Virama: nein.

## Gurmukhi

Entfällt: q Q L eV oV EY OY, R (kein ष), Z allein (kein Avagraha). ळ = ਲ਼, श = ਸ਼ (`S` und `sZ`, bestätigt W17). Nukta-Formen: kZ ergibt क mit Nukta. ੳ = `uZ`, ੲ = `iZ` (bestätigt W29). `M` ergibt Tippi (ੰ) oder Bindi (ਂ) nach dem vorangehenden Zeichen, `MZ` die Gegenform (Entwurf W30; Regeltyp 9 in HS-W11); `z` = Adak Bindi (ਁ). Addak: automatisch aus doppeltem Konsonanten nach kurzem Kontext, mit `Z` erzwingbar (W31); vor Aspiraten Grundbuchstabe plus Aspirat (W32). Finales Virama: nein.

## Telugu

Entfällt: EY OY. e = ఏ, eV = ఎ (belegt), o = ఓ, oV = ఒ. lY = ళ (belegt), rZ = ఱ, lYY = ఴ (keine ISCII-Position, Projektentscheidung, bestätigt W34), cZ = ౘ, jZ = ౙ (keine ISCII-Position, Projektentscheidung, bestätigt W35). Nukta-Formen ergeben den Grundbuchstaben, außer rZ, cZ, jZ; kein U+0C3C (bestätigt W33). Finales Virama: ja.

## Bengali (bnwx, Entwurf 13.12.2026)

Der Kern gilt, Offset 0x80. Entfällt: eV oV EY OY (kein kurzes e/o, keine Candra-Vokale), lY und rZ (kein Pendant). Nukta-Formen: dZ = ড়, DZ = ঢ়, yZ = য় (Annahme). ব steht für b und v, beide Tasten ergeben ব, Rückumschrift `b` (bestätigt W36). wZ = ৎ (keine ISCII-Position, Projektentscheidung, bestätigt W37). Z allein = ঽ. Finales Virama: nein. ৰ und ৱ gehören zu `aswx` (zurückgestellt, W38).

## Kannada (knwx, Entwurf 13.12.2026)

Der Kern gilt, Offset 0x380. Entfällt: EY OY. e = ಏ, eV = ಎ, o = ಓ, oV = ಒ. lY = ಳ, rZ = ಱ (veraltet, Annahme). Nukta-Formen ergeben den Grundbuchstaben (wie Telugu, W6, Annahme), außer PZ = ೞ (ISCII C9 mit Nukta, bestätigt W24). Finales Virama: ja.

## Malayalam (mlwx, Entwurf 13.12.2026)

Der Kern gilt, Offset 0x400. Entfällt: EY OY. e = ഏ, eV = എ, o = ഓ, oV = ഒ. lY = ള, rZ = റ, lYY = ഴ (ISCII D3, belegt, bestätigt W23), nZ = ഩ (keine ISCII-Position, Projektentscheidung, bestätigt W23). Nukta-Formen ergeben den Grundbuchstaben (Annahme), außer nZ. Finales Virama: ja. Offen: Chillu-Buchstaben (siehe Fragen).

## Devanagari-Sprachen (Entwurf 13.12.2026)

Der Kern gilt vollständig, Offset 0, nichts entfällt. Alle acht Schemata (`hiwx`, `mrwx`, `newx`, `sawx`, `maiwx`, `doiwx`, `hnewx`, `anpwx`) nutzen dieselbe Tabelle (W8, bestätigt 17.12.2026). Danda und Doppel-Danda: `|` = ।, `||` = ॥ (wie in `01-indic.js`; bestätigt für `hiwx` (W11), `newx` (W13), `mrwx` und `sawx` (W21) sowie für die übrigen vier Schemata (W27)).

| Schema | Besonderheit | Status |
|---|---|---|
| `hiwx` | Nukta-Formen kZ KZ gZ jZ dZ DZ PZ yZ = क़ ख़ ग़ ज़ ड़ ढ़ फ़ य़ (zerlegt, nicht vorkomponiert; W10). क्ष = `kR`, ज्ञ = `jF` (W12); Aliase `x` und `GY` gibt es nicht (W26). Finales Virama: nein. | Teils bestätigt (W10 bis W12, W26); Finales Virama Annahme |
| `mrwx` | ळ = lY (belegt). ऱ = rY oder rZ (W18). ॉ und ॅ = OY und EY. ॲ hat keine Taste (W20). Danda `\|` und `\|\|` (W21). Finales Virama: nein. | Teils bestätigt (W18, W20, W21); Finales Virama Annahme |
| `newx` | Kern unverändert (W14): ळ, ऌ, ॠ und Nukta-Formen bleiben. क्ष = `kR`, ज्ञ = `jF`, त्र = `wr`, श्र = `Sr` über die Konjunkt-Regel (W15). Ziffern ०–९ (W25). Finales Virama: nein. | Teils bestätigt (W13 bis W15, W25); Finales Virama Annahme |
| `sawx` | Avagraha Z allein = ऽ. ॡ = IZ und ॐ = zZ (W19). Keine vedischen Zeichen (W19). Danda `\|` und `\|\|` (W21). Finales Virama: ja (Annahme). | Teils bestätigt (W19, W21); Finales Virama Annahme |
| `maiwx`, `doiwx`, `hnewx`, `anpwx` | Danda `\|` und `\|\|` (W27). Sonst keine Besonderheiten bekannt, nicht geprüft. Finales Virama: nein. | Teils bestätigt (W27); Rest Annahme |

## Ziffern (alle WX-Schemata, W25)

Regel (ER-Z1): Eine ASCII-Ziffer 0 bis 9 ergibt die Ziffer der Schrift. `#` unmittelbar vor einer Ziffer ergibt die westliche Ziffer, das `#` entfällt. Wirkung auf die ganze folgende Ziffernfolge und `#` ohne Ziffer: ER-Z3 (Annahme).

| Schema | Ziffern 0 bis 9 | Status |
|---|---|---|
| `hiwx`, `mrwx`, `newx`, `sawx`, `maiwx`, `doiwx`, `hnewx`, `anpwx` | ०१२३४५६७८९ | Zuordnung bestätigt (W25); Zeichen Annahme (Unicode, nicht gelesen) |
| `bnwx` | ০১২৩৪৫৬৭৮৯ | Zuordnung bestätigt (W25); Zeichen Annahme |
| `guwx` | ૦૧૨૩૪૫૬૭૮૯ | Zuordnung bestätigt (W25); Zeichen Annahme |
| `pawx` | ੦੧੨੩੪੫੬੭੮੯ | Zuordnung bestätigt (W25); Zeichen Annahme |
| `tewx` | ౦౧౨౩౪౫౬౭౮౯ | Zuordnung bestätigt (W25); Zeichen Annahme |
| `knwx` | ೦೧೨೩೪೫೬೭೮೯ | Zuordnung bestätigt (W25); Zeichen Annahme |
| `mlwx` | ൦൧൨൩൪൫൬൭൮൯ | Zuordnung bestätigt (W25); Zeichen Annahme |
