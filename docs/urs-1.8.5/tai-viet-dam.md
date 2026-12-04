# Tai Viet - Tai Dam (Schema blt)

Version 1.8.5 | Stand 2026-12-05 | Status der Datei: Entwurf

Gemeinsames (Quellen, Entscheidungen, Aufbau, Toene, Auslaute, Sonderzeichen) steht in tai-viet-tabelle.md. Das Tai Don steht in tai-viet-don.md.

## Konsonanten

Status aller Zeilen: Entwurf, 2026-12-05. Tasten: klein = niedrige Form, gross = hohe Form (E3). kho, cho und pho gibt es im Tai Dam nicht.

| Name | Niedrig | Hoch | U+ niedrig / hoch | IPA | Tasten niedrig / hoch |
|--|--|--|--|--|--|
| ko | ꪀ | ꪁ | AA80 / AA81 | /k/ | k / K |
| khho | ꪄ | ꪅ | AA84 / AA85 | /x/ (1) | x / X |
| go | ꪆ | ꪇ | AA86 / AA87 | /ɡ/ (2) | g / G |
| ngo | ꪈ | ꪉ | AA88 / AA89 | /ŋ/ | ng / Ng |
| co | ꪊ | ꪋ | AA8A / AA8B | /tɕ/ (3) | c / C |
| so | ꪎ | ꪏ | AA8E / AA8F | /s/ | s / S |
| nyo | ꪐ | ꪑ | AA90 / AA91 | /ɲ/ | ny / Ny |
| do | ꪒ | ꪓ | AA92 / AA93 | /d/ | d / D |
| to | ꪔ | ꪕ | AA94 / AA95 | /t/ | t / T |
| tho | ꪖ | ꪗ | AA96 / AA97 | /tʰ/ | th / Th |
| no | ꪘ | ꪙ | AA98 / AA99 | /n/ | n / N |
| bo | ꪚ | ꪛ | AA9A / AA9B | /b/ | b / B |
| po | ꪜ | ꪝ | AA9C / AA9D | /p/ | p / P |
| fo | ꪠ | ꪡ | AAA0 / AAA1 | /f/ | f / F |
| mo | ꪢ | ꪣ | AAA2 / AAA3 | /m/ | m / M |
| yo | ꪤ | ꪥ | AAA4 / AAA5 | /j/ | y / Y |
| ro | ꪦ | ꪧ | AAA6 / AAA7 | /r/ (2) | r / R |
| lo | ꪨ | ꪩ | AAA8 / AAA9 | /l/ | l / L |
| vo | ꪪ | ꪫ | AAAA / AAAB | /v/ | v / V |
| ho | ꪬ | ꪭ | AAAC / AAAD | /h/ | h / H |
| o | ꪮ | ꪯ | AAAE / AAAF | /ʔ/ | q / Q |

(1) K2: auch /kʰ/ (Deutung nach Gedney). (2) K1: nur Fremdwoerter und Namen. (3) K3: auch [t͡ɕ].

Quelle: Wikipedia, Unicode-Namensliste, r12a, Brase 2008.

## Labialisierte Anlaute

Status: Entwurf, 2026-12-05 (K4). Velar plus ꪫ (high vo, U+AAAB). Quelle: Wikipedia (Tai Dam).

| Anlaut | Schreibung niedrig / hoch | Tasten niedrig / hoch |
|--|--|--|
| /kʷ/ | ꪀꪫ / ꪁꪫ | kw / Kw |
| /ŋʷ/ | ꪈꪫ / ꪉꪫ | ngw / Ngw |
| /xʷ/ | ꪄꪫ / ꪅꪫ | xw / Xw |

## Vokale

Status aller Zeilen: Entwurf, 2026-12-05. ◌ = Konsonant. Eingabe: Taste nach dem Konsonanten (T2). Ausgabe: Vorvokale vor dem Anlaut.

| U+ | Zeichen | Name (Tabelle) | IPA | Stellung | Taste |
|--|--|--|--|--|--|
| AAB0 | ◌ꪰ | mai kang | /a/ | nach | a |
| AAB1 | ◌ꪱ | aa | /aː/ | nach | aa |
| AAB2 | ◌ꪲ | i | /i/ | nach | i |
| AAB3 | ◌ꪳ | ue | /ɨ/ (1) | nach | ue |
| AAB4 | ◌ꪴ | u | /u/ | nach | u |
| AAB5 | ꪵ◌ | E (Unicode); Wikipedia: ee | /ɛ/ | vor | eh |
| AAB6 | ꪶ◌ | o | /o/ | vor | oo |
| AAB7 | ◌ꪷ | mai khit | /ɔ/ | nach; nur offene Silbe, sonst ◌ꪮ (U+AAAE) | o |
| AAB8 | ◌ꪸ | ia | /iə̯/ | nach | ia |
| AAB9 | ꪹ◌ | uea | /ɨə̯/ | vor | uea |
| AABA | ◌ꪺ | ua | /uə̯/ | nach | ua |
| AABB | ꪻ◌ | aue | /əw/ | vor | aue |
| AABC | ꪼ◌ | ay | /aj/ | vor | ay |
| AABD | ◌ꪽ | an | /an/ | nach | an |
| AABE | ◌ꪾ | am | /am/ | nach | am |

(1) auch [ɯ] (Wikipedia, Tai Dam).

Zusammengesetzte Vokale:

| Schreibung | IPA | Taste |
|--|--|--|
| ꪹ◌ꪸ | /e/ | ee |
| ꪹ◌ꪷ | /ə/ (2) | e |
| ꪹ◌ꪱ | /aːw/ | aaw |
| ◌ꪚꪾ | /ap/ | ap |
| ꪵ◌ꪫ | /Cɛw/ (haeufig) oder /Cʷɛ/ (selten), mehrdeutig ohne Tonzeichen | ehw (nach Velar) |
| ꪵ◌ꪫꪥ | /Cʷɛ/, eindeutig | w vor eh nach Velar, zum Beispiel kweh |

(2) auch [ɤ] (Wikipedia, Tai Dam).

Quelle: Wikipedia, Unicode-Namensliste, r12a, Brase 2007 N3220. Die Tasten ee, eh, oo, o, e lehnen sich an die Umschrift von Jiang 2021 an, ue und uea an Wikipedia.

## Eingabe

Status: Entwurf, 2026-12-05 (E2 bis E4). Schema-Kennung: blt.

1. Silbe: Konsonant (Gross- oder Kleinbuchstabe), Vokal, optional Auslaut, optional Tonzeichen. Der Konverter setzt Vorvokale vor den ganzen Anlaut.
2. Auslaut: nach dem Vokal klein getippt: p, t, k, m, n, ng, y, w. Die Klasse folgt der Position (siehe Auslaute in tai-viet-tabelle.md).
3. Tonzeichen: ^ ergibt U+AAC0, ~ ergibt U+AAC2, am Silbenende (Vietnam-System, T4).
4. Labialisierung: w direkt nach einem Velar und vor dem Vokal ergibt ꪫ. Vor eh ergibt sie zusaetzlich ꪥ (V16).
5. Trenner: \ trennt Tasten, die sonst zusammengezogen wuerden.

Beispiele aus Wikipedia (Tai Dam, Pronomen): ku ergibt ꪀꪴ, Mueng ergibt ꪣꪳꪉ, Sun ergibt ꪏꪴꪙ.
