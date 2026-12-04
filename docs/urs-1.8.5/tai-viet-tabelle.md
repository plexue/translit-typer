# Tai Viet (Tai Dam / Tai Don) - Zeichentabelle

Version 1.8.5 | Stand 2026-12-04 | Status der Datei: Entwurf

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Tai_Viet_script
- Wikipedia (en), Unicode-Block: https://en.wikipedia.org/wiki/Tai_Viet_(Unicode_block)
- Wikipedia (en), Tai Don (Phonologie): https://en.wikipedia.org/wiki/Tai_D%C3%B3n_language
- Unicode 18.0 Namensliste: https://www.unicode.org/Public/18.0.0/charts/nameslist/aa80/
- Unicode Standard, Kapitel 16.8 Tai Viet: https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-16/
- W3C/r12a, Tai Dam orthography notes: https://r12a.github.io/scripts/tavt/blt.html
- Omniglot (Schrift): https://www.omniglot.com/writing/taiviet.htm
- Omniglot (Tai Dam): https://www.omniglot.com/writing/taidam.htm
- Omniglot (Tai Don): https://www.omniglot.com/writing/taidon.htm (nur Suchauszug gelesen)
- Brase 2007, L2/07-039R: https://www.unicode.org/L2/L2007/07039r-tay-viet.pdf
- Brase 2008, L2/08-217 (Tai Don): https://www.unicode.org/L2/L2008/08217-tai-don.pdf
- languages.fandom.com, eurphon.info: nicht gelesen, nicht belegt.

## Entscheidungen

| Nr | Entscheidung | Status | Datum |
|--|--|--|--|
| T1 | Variantenschalter: Tai Dam / Tai Don | bestaetigt (Nutzer) | 2026-12-04 |
| T2 | Die fuenf Vorvokale (U+AAB5, AAB6, AAB9, AABB, AABC) stehen im Text vor dem Konsonanten. Eingabe: nach dem Konsonanten. | bestaetigt (Nutzer) | 2026-12-04 |
| T3 | Sonderzeichen U+AADB bis AADF wie im Abschnitt Sonderzeichen. Die Unicode-Namensliste stuetzt die Zuordnung. | Annahme (Nutzer) | 2026-12-04 |
| T4 | Tonzeichen: beide Systeme erlaubt (Vietnam: Leerzeichen-Zeichen U+AAC0/AAC2; Diaspora: Kombinationszeichen U+AABF/AAC1). Vietnam-System ist der Standard. | bestaetigt (Nutzer) | 2026-12-04 |

## Aufbau

Abugida, links nach rechts, Unicode-Block U+AA80 bis U+AADF. 24 Konsonanten in je einer niedrigen und hohen Form (48 Buchstaben), 14 Vokale. Kein inhaerenter Vokal. Unicode speichert die Vorvokale in visueller Reihenfolge, also vor dem Konsonanten. Der Vorvokal steht vor dem ganzen Anlaut, bei Labialisierung also vor beiden Konsonanten (Beispiel nach r12a: ꪵꪁꪫꪥ).

## Konsonanten

Status aller Zeilen: Entwurf, 2026-12-04. Die Klasse des Anlauts bestimmt die Toene 1-3 (niedrig) oder 4-6 (hoch). Die Spalte Variante zeigt, ob das Paar in Tai Dam verwendet wird. Die drei Paare kho, cho, pho gibt es nur im Tai Don.

| Name | Niedrig | Hoch | U+ niedrig / hoch | IPA | Variante |
|--|--|--|--|--|--|
| ko | ꪀ | ꪁ | AA80 / AA81 | /k/ | Dam, Don |
| kho | ꪂ | ꪃ | AA82 / AA83 | /kʰ/ | nur Don |
| khho | ꪄ | ꪅ | AA84 / AA85 | /x/ | Dam, Don |
| go | ꪆ | ꪇ | AA86 / AA87 | /ɡ/ | Dam, Don |
| ngo | ꪈ | ꪉ | AA88 / AA89 | /ŋ/ | Dam, Don |
| co | ꪊ | ꪋ | AA8A / AA8B | /tɕ/ | Dam, Don |
| cho | ꪌ | ꪍ | AA8C / AA8D | /tɕʰ/ | nur Don |
| so | ꪎ | ꪏ | AA8E / AA8F | /s/ | Dam, Don |
| nyo | ꪐ | ꪑ | AA90 / AA91 | /ɲ/ | Dam, Don |
| do | ꪒ | ꪓ | AA92 / AA93 | /d/ | Dam, Don |
| to | ꪔ | ꪕ | AA94 / AA95 | /t/ | Dam, Don |
| tho | ꪖ | ꪗ | AA96 / AA97 | /tʰ/ | Dam, Don |
| no | ꪘ | ꪙ | AA98 / AA99 | /n/ | Dam, Don |
| bo | ꪚ | ꪛ | AA9A / AA9B | /b/ | Dam, Don |
| po | ꪜ | ꪝ | AA9C / AA9D | /p/ | Dam, Don |
| pho | ꪞ | ꪟ | AA9E / AA9F | /pʰ/ | nur Don |
| fo | ꪠ | ꪡ | AAA0 / AAA1 | /f/ | Dam, Don |
| mo | ꪢ | ꪣ | AAA2 / AAA3 | /m/ | Dam, Don |
| yo | ꪤ | ꪥ | AAA4 / AAA5 | /j/ | Dam, Don |
| ro | ꪦ | ꪧ | AAA6 / AAA7 | /r/ | Dam, Don (in Dam nur Namen) |
| lo | ꪨ | ꪩ | AAA8 / AAA9 | /l/ | Dam, Don |
| vo | ꪪ | ꪫ | AAAA / AAAB | /v/ | Dam, Don |
| ho | ꪬ | ꪭ | AAAC / AAAD | /h/ | Dam, Don |
| o | ꪮ | ꪯ | AAAE / AAAF | /ʔ/ | Dam, Don |

Quelle: Wikipedia (Namen, Zeichen, IPA), Unicode-Namensliste (Codepoints, LOW/HIGH), r12a und Brase 2008 (Variante).

## Vokale (Tai Dam)

Status aller Zeilen: Entwurf, 2026-12-04. ◌ = Konsonant. Eingabe: immer nach dem Konsonanten (T2). Ausgabe: Vorvokale vor dem Anlaut.

| U+ | Zeichen | Unicode-Name | Name (Wikipedia) | IPA | Stellung im Text |
|--|--|--|--|--|--|
| AAB0 | ◌ꪰ | MAI KANG | mai kang | /a/ | nach |
| AAB1 | ◌ꪱ | VOWEL AA | aa | /aː/ | nach |
| AAB2 | ◌ꪲ | VOWEL I | i | /i/ | nach |
| AAB3 | ◌ꪳ | VOWEL UE | ue | /ɨ/ | nach |
| AAB4 | ◌ꪴ | VOWEL U | u | /u/ | nach |
| AAB5 | ꪵ◌ | VOWEL E | ee | /ɛ/ | vor |
| AAB6 | ꪶ◌ | VOWEL O | o | /o/ | vor |
| AAB7 | ◌ꪷ | MAI KHIT | mai khit | /ɔ/ | nach; nur in offener Silbe, mit Auslaut stattdessen ◌ꪮ (U+AAAE) |
| AAB8 | ◌ꪸ | VOWEL IA | ia | /iə̯/ | nach |
| AAB9 | ꪹ◌ | VOWEL UEA | uea | /ɨə̯/ | vor |
| AABA | ◌ꪺ | VOWEL UA | ua | /uə̯/ | nach |
| AABB | ꪻ◌ | VOWEL AUE | aue | /əw/ | vor |
| AABC | ꪼ◌ | VOWEL AY | ay | /aj/ | vor |
| AABD | ◌ꪽ | VOWEL AN | an | /an/ | nach |
| AABE | ◌ꪾ | VOWEL AM | am | /am/ | nach |

Zusammengesetzte Vokale (Tai Dam):

| Schreibung | IPA |
|--|--|
| ꪹ◌ꪸ | /e/ |
| ꪹ◌ꪷ | /ə/ |
| ꪹ◌ꪱ | /aːw/ |
| ◌ꪚꪾ | /ap/ |
| ꪵ◌ꪫ | /ʷɛ/ (labialisiert) |
| ꪵ◌ꪫꪥ | /ʷɛ/ (Schreibung mit ꪥ, damit die Labialisierung eindeutig bleibt) |

Quelle: Wikipedia, Unicode-Namensliste (Namen, Stellung "precedes consonant in visual order"), r12a (/aːw/, ꪵ◌ꪫ, ꪵ◌ꪫꪥ, Stellung von ◌ꪷ und ◌ꪮ).

## Vokale (Tai Don)

Status aller Zeilen: Entwurf, 2026-12-04. Tai Don hat zehn Vokale: i, ɨ, u, e, ə, o, ɛ, a, aː, ɔ. Die Gleitvokale /iə̯/, /ɨə̯/ und /uə̯/ des Tai Dam gibt es nicht. Sie werden zu /e/, /ə/ und /o/. Die Zeichen bleiben gleich und lesen sich anders.

| Zeichen | Tai Dam | Tai Don |
|--|--|--|
| ◌ꪸ (U+AAB8) | /iə̯/ | /e/ |
| ꪹ◌ (U+AAB9) allein | /ɨə̯/ | nicht verwendet |
| ◌ꪺ (U+AABA) | /uə̯/ | /o/ |
| ◌ꪷ (U+AAB7) | /ɔ/ (offene Silbe) | /ə/ |
| ◌ꪮ (U+AAAE) | /ɔ/ (geschlossene Silbe) | /ɔ/ |

Weitere Abweichungen des Tai Don gegenueber dem Tai Dam (Wikipedia, nach Brase 2008):

| Tai Don | Tai Dam | IPA |
|--|--|--|
| ◌ꪸ | ꪹ◌ꪸ | /e/ |
| ◌ꪷ | ꪹ◌ꪷ | /ə/ |
| ◌ꪺ | ꪶ◌ | /o/ |
| ◌ꪮ | ◌ꪷ | /ɔ/ |
| ꪶ◌ꪉ | ◌ꪴꪉ | /uŋ/ |
| ꪶ◌ꪣ | ◌ꪴꪣ | /um/ |
| ◌ꪝꪾ | ◌ꪾ | /am/ |

Hinweise:
- Die Wikipedia-Seite zur Schrift nennt ◌ꪮ nur fuer die offene Silbe. Die Wikipedia-Beispiele zur Sprache (ꪒꪮꪙ, ꪎꪮꪉ) zeigen es in geschlossener Silbe. Der Widerspruch bleibt als offener Punkt.
- Brase 2008: Der Zeichenvorrat reicht fuer Tai Don nach den Konventionen der Provinz Son La. Fuer die klassische Lai-Chau-Schreibung fehlen Zeichen. Diese Tabelle deckt nur den Zeichenvorrat ab.

## Toene

Status: Entwurf, 2026-12-04. Sechs Toene. Niedrige Anlautform: Toene 1-3. Hohe Anlautform: Toene 4-6. Zwei Tonzeichen genuegen, zusammen mit der Klasse des Anlauts.

| Klasse | Zeichen | Ton | IPA (Tai Dam, r12a) |
|--|--|--|--|
| niedrig | kein | 1 | /˨/ |
| niedrig | 1. Zeichen | 2 | /˦˥/ |
| niedrig | 2. Zeichen | 3 | /˨˩/ |
| hoch | kein | 4 | /˥/ |
| hoch | 1. Zeichen | 5 | /˦/ |
| hoch | 2. Zeichen | 6 | /˧˩/ |

Zwei gleichwertige Systeme fuer die Tonzeichen (T4: beide erlaubt, Vietnam-System Standard):

| Zeichen | U+ | Unicode-Name | Art | Entspricht | Ton |
|--|--|--|--|--|--|
| ꫀ | AAC0 | MAI NUENG | Leerzeichen-Zeichen (Vietnam, Standard) | mai ek | 2 / 5 |
| ꫂ | AAC2 | MAI SONG | Leerzeichen-Zeichen (Vietnam, Standard) | mai tho | 3 / 6 |
| ◌꪿ | AABF | MAI EK | Kombinationszeichen (Lao-Entlehnung, Diaspora/Thai Song) | mai nueng | 2 / 5 |
| ◌꫁ | AAC1 | MAI THO | Kombinationszeichen (Lao-Entlehnung, Diaspora/Thai Song) | mai song | 3 / 6 |

Stellung: Vietnam-System am Ende der Silbe nach allen anderen Elementen. Diaspora-System direkt nach dem Kombinationsvokal, sonst nach dem Anlaut (r12a). Beispiele laut r12a: ꪎꪲꫀ / ꪎꪲ꪿ (Ton 2), ꪐꪱꫂ / ꪐ꫁ꪱ (Ton 3).

Hinweis: Das fruehe Proposal L2/06-041 nannte die Klassen umgekehrt (hoch = 1-3). Gueltig ist die Fassung des Unicode Standards (niedrig = 1-3). Brase 2008 erklaert den Unterschied: Linguisten bezeichnen Toene 1-3 als "hohe Serie", die Tai in Vietnam als "niedrig". Die Unicode-Namen folgen dem Sprachgebrauch der Tai.

## Auslaute

Status: Entwurf, 2026-12-04. Quelle: r12a, Wikipedia.

| Auslaut | Zeichen | U+ | Klasse |
|--|--|--|--|
| -p | ꪚ (low bo) | AA9A | niedrig |
| -t | ꪒ (low do) | AA92 | niedrig |
| -k, -ʔ | ꪀ (low ko) | AA80 | niedrig |
| -m | ꪣ (high mo) | AAA3 | hoch |
| -n | ꪙ (high no) | AA99 | hoch |
| -ŋ | ꪉ (high ngo) | AA89 | hoch |
| -j (-y) | ꪥ (high yo) | AAA5 | hoch |
| -w | ꪫ (high vo) | AAAB | hoch |

Vokalzeichen mit eingebautem Auslaut: ꪽ (-an), ꪾ (-am), ꪚꪾ (-ap), ꪹ◌ꪱ (-aːw), ꪼ◌ (-aj), ꪻ◌ (-əw).

## Sonderzeichen und Zahlen

Status: Annahme, 2026-12-04 (T3). Quelle: Unicode-Namensliste.

| U+ | Zeichen | Unicode-Name | Bedeutung |
|--|--|--|--|
| AADB | ꫛ | SYMBOL KON | Person |
| AADC | ꫜ | SYMBOL NUENG | eins |
| AADD | ꫝ | SYMBOL SAM | Wiederholung |
| AADE | (kein Glyph in der Quelle) | SYMBOL HO HOI | Textanfang in Liedern und Gedichten |
| AADF | (kein Glyph in der Quelle) | SYMBOL KOI KOI | Textende in Liedern und Gedichten |

Interpunktion: ASCII (Wikipedia, r12a). Ziffern: keine eigenen, ASCII-Ziffern (r12a).

## Offene Punkte

1. Tai Don: ◌ꪮ fuer /ɔ/ in offener Silbe, Widerspruch zwischen den beiden Wikipedia-Seiten.
2. Eingabeschema (Tastatur zu Zeichen): noch nicht entworfen. Dabei beachten: Der Vorvokal steht vor dem ganzen Anlaut, auch bei Labialisierung.
3. Schriftart fuer die Anzeige: nicht geprueft (Omniglot und Wikipedia nennen die SIL Tai Heritage Pro).
4. Sonderzeichen AADE und AADF: kein Glyph in der Quelle.
