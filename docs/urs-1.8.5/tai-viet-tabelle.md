# Tai Viet (Tai Dam / Tai Don) - Zeichentabelle

Version 1.8.5 | Stand 2026-12-04 | Status der Datei: Entwurf

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Tai_Viet_script
- Wikipedia (en), Unicode-Block: https://en.wikipedia.org/wiki/Tai_Viet_(Unicode_block)
- Unicode 18.0 Namensliste: https://www.unicode.org/Public/18.0.0/charts/nameslist/aa80/
- Unicode Standard, Kapitel 16.8 Tai Viet: https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-16/
- W3C/r12a, Tai Dam orthography notes: https://r12a.github.io/scripts/tavt/blt.html
- Omniglot (Schrift): https://www.omniglot.com/writing/taiviet.htm
- Omniglot (Tai Dam): https://www.omniglot.com/writing/taidam.htm
- Brase 2007, L2/07-039R: https://www.unicode.org/L2/L2007/07039r-tay-viet.pdf
- Brase 2008, L2/08-217 (Tai Don): https://www.unicode.org/L2/L2008/08217-tai-don.pdf (nur Suchauszug gelesen)
- languages.fandom.com, eurphon.info: nicht gelesen, nicht belegt.

## Entscheidungen

| Nr | Entscheidung | Status | Datum |
|--|--|--|--|
| T1 | Variantenschalter: Tai Dam / Tai Don | bestaetigt (Nutzer) | 2026-12-04 |
| T2 | Die fuenf Vorvokale (U+AAB5, AAB6, AAB9, AABB, AABC) stehen im Text vor dem Konsonanten. Eingabe: nach dem Konsonanten. | bestaetigt (Nutzer) | 2026-12-04 |
| T3 | Sonderzeichen U+AADB bis AADF wie im Abschnitt Sonderzeichen. Die Unicode-Namensliste stuetzt die Zuordnung. | Annahme (Nutzer) | 2026-12-04 |
| T4 | Tonzeichen: welches der beiden Systeme (Vietnam: Leerzeichen-Zeichen U+AAC0/AAC2; Diaspora: Kombinationszeichen U+AABF/AAC1) oder beide | offen | 2026-12-04 |

## Aufbau

Abugida, links nach rechts, Unicode-Block U+AA80 bis U+AADF. 24 Konsonanten in je einer niedrigen und hohen Form (48 Buchstaben), 14 Vokale. Kein inhaerenter Vokal. Unicode speichert die Vorvokale in visueller Reihenfolge, also vor dem Konsonanten.

## Konsonanten

Status aller Zeilen: Entwurf, 2026-12-04. Die Klasse des Anlauts bestimmt die Toene 1-3 (niedrig) oder 4-6 (hoch).

| Name | Niedrig | Hoch | U+ niedrig / hoch | IPA |
|--|--|--|--|--|
| ko | ꪀ | ꪁ | AA80 / AA81 | /k/ |
| kho | ꪂ | ꪃ | AA82 / AA83 | /kʰ/ |
| khho | ꪄ | ꪅ | AA84 / AA85 | /x/ |
| go | ꪆ | ꪇ | AA86 / AA87 | /ɡ/ |
| ngo | ꪈ | ꪉ | AA88 / AA89 | /ŋ/ |
| co | ꪊ | ꪋ | AA8A / AA8B | /tɕ/ |
| cho | ꪌ | ꪍ | AA8C / AA8D | /tɕʰ/ |
| so | ꪎ | ꪏ | AA8E / AA8F | /s/ |
| nyo | ꪐ | ꪑ | AA90 / AA91 | /ɲ/ |
| do | ꪒ | ꪓ | AA92 / AA93 | /d/ |
| to | ꪔ | ꪕ | AA94 / AA95 | /t/ |
| tho | ꪖ | ꪗ | AA96 / AA97 | /tʰ/ |
| no | ꪘ | ꪙ | AA98 / AA99 | /n/ |
| bo | ꪚ | ꪛ | AA9A / AA9B | /b/ |
| po | ꪜ | ꪝ | AA9C / AA9D | /p/ |
| pho | ꪞ | ꪟ | AA9E / AA9F | /pʰ/ |
| fo | ꪠ | ꪡ | AAA0 / AAA1 | /f/ |
| mo | ꪢ | ꪣ | AAA2 / AAA3 | /m/ |
| yo | ꪤ | ꪥ | AAA4 / AAA5 | /j/ |
| ro | ꪦ | ꪧ | AAA6 / AAA7 | /r/ |
| lo | ꪨ | ꪩ | AAA8 / AAA9 | /l/ |
| vo | ꪪ | ꪫ | AAAA / AAAB | /v/ |
| ho | ꪬ | ꪭ | AAAC / AAAD | /h/ |
| o | ꪮ | ꪯ | AAAE / AAAF | /ʔ/ |

Quelle: Wikipedia (Namen, Zeichen, IPA), Unicode-Namensliste (Codepoints, LOW/HIGH).

## Vokale (Tai Dam)

Status aller Zeilen: Entwurf, 2026-12-04. ◌ = Konsonant. Eingabe: immer nach dem Konsonanten (T2). Ausgabe: Vorvokale vor dem Konsonanten.

| U+ | Zeichen | Unicode-Name | Name (Wikipedia) | IPA | Stellung im Text |
|--|--|--|--|--|--|
| AAB0 | ◌ꪰ | MAI KANG | mai kang | /a/ | nach |
| AAB1 | ◌ꪱ | VOWEL AA | aa | /aː/ | nach |
| AAB2 | ◌ꪲ | VOWEL I | i | /i/ | nach |
| AAB3 | ◌ꪳ | VOWEL UE | ue | /ɨ/ | nach |
| AAB4 | ◌ꪴ | VOWEL U | u | /u/ | nach |
| AAB5 | ꪵ◌ | VOWEL E | ee | /ɛ/ | vor |
| AAB6 | ꪶ◌ | VOWEL O | o | /o/ | vor |
| AAB7 | ◌ꪷ | MAI KHIT | mai khit | /ɔ/ | nach; mit Auslaut stattdessen ◌ꪮ (U+AAAE) |
| AAB8 | ◌ꪸ | VOWEL IA | ia | /iə̯/ | nach |
| AAB9 | ꪹ◌ | VOWEL UEA | uea | /ɨə̯/ | vor |
| AABA | ◌ꪺ | VOWEL UA | ua | /uə̯/ | nach |
| AABB | ꪻ◌ | VOWEL AUE | aue | /əw/ | vor |
| AABC | ꪼ◌ | VOWEL AY | ay | /aj/ | vor |
| AABD | ◌ꪽ | VOWEL AN | an | /an/ | nach |
| AABE | ◌ꪾ | VOWEL AM | am | /am/ | nach |

Zweiteilige Vokale (Tai Dam):

| Schreibung | IPA |
|--|--|
| ꪹ◌ꪸ | /e/ |
| ꪹ◌ꪷ | /ə/ |
| ꪹ◌ꪱ | /aw/ |
| ◌ꪚꪾ | /ap/ |

Quelle: Wikipedia, Unicode-Namensliste (Namen, Stellung "precedes consonant in visual order").

## Vokale (Tai Don, Abweichungen)

Status aller Zeilen: Entwurf, 2026-12-04. Quelle: Wikipedia (nach Brase 2008).

| Tai Don | Tai Dam | IPA |
|--|--|--|
| ◌ꪸ | ꪹ◌ꪸ | /e/ |
| ◌ꪷ | ꪹ◌ꪷ | /ə/ |
| ◌ꪺ | ꪶ◌ | /o/ |
| ◌ꪮ | ◌ꪷ | /ɔ/ (offene Silbe) |
| ꪶ◌ꪉ | ◌ꪴꪉ | /uŋ/ |
| ꪶ◌ꪣ | ◌ꪴꪣ | /um/ |
| ◌ꪝꪾ | ◌ꪾ | /am/ |

Nicht belegt: wie Tai Don /iə̯/ und /ɔ/ in geschlossener Silbe schreibt (die Quelle nennt es nicht).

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

Zwei gleichwertige Systeme fuer die Tonzeichen:

| Zeichen | U+ | Unicode-Name | Art | Entspricht | Ton |
|--|--|--|--|--|--|
| ◌꪿ | AABF | MAI EK | Kombinationszeichen (Lao-Entlehnung, Diaspora/Thai Song) | mai nueng | 2 / 5 |
| ꫀ | AAC0 | MAI NUENG | Leerzeichen-Zeichen (Vietnam) | mai ek | 2 / 5 |
| ◌꫁ | AAC1 | MAI THO | Kombinationszeichen (Lao-Entlehnung, Diaspora/Thai Song) | mai song | 3 / 6 |
| ꫂ | AAC2 | MAI SONG | Leerzeichen-Zeichen (Vietnam) | mai tho | 3 / 6 |

Stellung: Vietnam-System am Ende der Silbe nach allen anderen Elementen. Diaspora-System direkt nach dem Kombinationsvokal, sonst nach dem Anlaut (r12a). Beispiele laut r12a: ꪎꪲꫀ / ꪎꪲ꪿ (Ton 2), ꪐꪱꫂ / ꪐ꫁ꪱ (Ton 3).

Hinweis: Das fruehe Proposal L2/06-041 nannte die Klassen umgekehrt (hoch = 1-3). Gueltig ist die Fassung des Unicode Standards (niedrig = 1-3).

## Auslaute

Status: Entwurf, 2026-12-04. Quelle: Wikipedia.

- Hohe Formen schreiben die Auslaute -w, -y, -m, -n, -ng.
- Niedrige Formen schreiben -k (auch /ʔ/), -b (/p/), -d (/t/).
- Welche Buchstaben fuer -w und -y gelten, ist in der Quelle nicht angegeben (nicht belegt).

## Sonderzeichen und Zahlen

Status: Annahme, 2026-12-04 (T3). Quelle: Unicode-Namensliste.

| U+ | Zeichen | Unicode-Name | Bedeutung |
|--|--|--|--|
| AADB | ꫛ | SYMBOL KON | Person |
| AADC | ꫜ | SYMBOL NUENG | eins |
| AADD | ꫝ | SYMBOL SAM | Wiederholung |
| AADE | (kein Glyph in der Quelle) | SYMBOL HO HOI | Textanfang in Liedern und Gedichten |
| AADF | (kein Glyph in der Quelle) | SYMBOL KOI KOI | Textende in Liedern und Gedichten |

Interpunktion: lateinisch (Wikipedia). Ziffern: nicht belegt.

## Offene Punkte

1. T4: Tonzeichen-System festlegen.
2. Tai Don: Schreibung von /iə̯/ und /ɔ/ in geschlossener Silbe.
3. Auslaute -w und -y: Buchstaben.
4. Eingabeschema (Tastatur zu Zeichen): noch nicht entworfen.
5. Schriftart fuer die Anzeige: nicht geprueft (Omniglot und Wikipedia nennen die SIL Tai Heritage Pro).
