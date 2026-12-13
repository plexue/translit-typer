# WX-Notation: Zeichenliste (Gujarati, Gurmukhi, Telugu)

Stand: 13.12.2026. Status je Eintrag: Entwurf, bestätigt oder Annahme. Alle Zeilen sind Annahme, bis die ISCII-Tabelle gelesen ist, außer wo "belegt" steht (Wikipedia, WX notation).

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
| rZ | ऱ | Annahme |

## Vokale und Zeichen

| WX | Devanagari | Status |
|---|---|---|
| a A i I u U | अ आ इ ई उ ऊ | belegt |
| e E o O | ए ऐ ओ औ | belegt |
| eV, oV | ऎ ऒ | belegt (eV), Annahme (oV) |
| q Q L | ऋ ॠ ऌ | belegt |
| EY, OY | ऍ ऑ | Annahme |
| M H z | ं ः ँ | belegt |
| Z (allein) | ऽ | belegt (Sanskrit) |

## Gujarati

Alle Zeichen des Kerns. Entfällt: eV, oV (kein kurzes e/o). ळ = ળ, ऍ = ઍ, ऑ = ઑ. Finales Virama: nein.

## Gurmukhi

Entfällt: q Q L eV oV EY OY, R (kein ष), Z allein (kein Avagraha). ळ = ਲ਼, श = ਸ਼. Nukta-Formen: kZ ergibt क mit Nukta. Bindi: M, Tippi: Entwurf (siehe Fragen), Addak: Verdopplung. Finales Virama: nein.

## Telugu

Entfällt: EY OY. e = ఏ, eV = ఎ (belegt), o = ఓ, oV = ఒ. lY = ళ (belegt), rZ = ఱ. Nukta-Formen ergeben den Grundbuchstaben. Finales Virama: ja.

## Bengali (bnwx, Entwurf 13.12.2026)

Der Kern gilt, Offset 0x80. Entfällt: eV oV EY OY (kein kurzes e/o, keine Candra-Vokale), lY und rZ (kein Pendant). Nukta-Formen: dZ = ড়, DZ = ঢ়, yZ = য় (Annahme). ব steht für b und v, beide Tasten ergeben ব (Annahme, Rückrichtung nicht eindeutig). Z allein = ঽ. Finales Virama: nein. Offen: ৎ, ৰ, ৱ (siehe Fragen).

## Kannada (knwx, Entwurf 13.12.2026)

Der Kern gilt, Offset 0x380. Entfällt: EY OY. e = ಏ, eV = ಎ, o = ಓ, oV = ಒ. lY = ಳ, rZ = ಱ (veraltet, Annahme). Nukta-Formen ergeben den Grundbuchstaben (wie Telugu, W6, Annahme). Finales Virama: ja. Offen: ೞ (siehe Fragen).

## Malayalam (mlwx, Entwurf 13.12.2026)

Der Kern gilt, Offset 0x400. Entfällt: EY OY. e = ഏ, eV = എ, o = ഓ, oV = ഒ. lY = ള, rZ = റ, lYY = ഴ (zweites Y = nächstes ISCII-Zeichen nach ळ, Annahme), nZ = ഩ (Annahme). Nukta-Formen ergeben den Grundbuchstaben (Annahme). Finales Virama: ja. Offen: Chillu-Buchstaben (siehe Fragen).

## Devanagari-Sprachen (Entwurf 13.12.2026)

Der Kern gilt vollständig, Offset 0, nichts entfällt. Alle acht Schemata (`hiwx`, `mrwx`, `newx`, `sawx`, `maiwx`, `doiwx`, `hnewx`, `anpwx`) nutzen dieselbe Tabelle. Danda und Doppel-Danda: `|` = ।, `||` = ॥ (wie in `01-indic.js`, Annahme).

| Schema | Besonderheit | Status |
|---|---|---|
| `hiwx` | Nukta-Formen kZ KZ gZ jZ dZ DZ PZ yZ = क़ ख़ ग़ ज़ ड़ ढ़ फ़ य़ (zerlegt, nicht vorkomponiert). Finales Virama: nein. | Annahme |
| `mrwx` | ळ = lY (belegt). ऱ = rZ. ॉ und ॅ = OY und EY. Finales Virama: nein. | Annahme |
| `newx` | Wie Hindi. Finales Virama: nein. | Annahme |
| `sawx` | Avagraha Z allein = ऽ. ॡ = LY (nächstes ISCII-Zeichen nach ऌ, Annahme). Finales Virama: ja (Annahme). | Annahme |
| `maiwx`, `doiwx`, `hnewx`, `anpwx` | Keine Besonderheiten bekannt, nicht geprüft. Finales Virama: nein. | Annahme |
