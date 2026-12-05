# Tai Viet - Tai Dam (Schema blt)

Version 1.8.5 | Stand 2026-12-05 | Status der Datei: Entwurf

Gemeinsames (Quellen, Entscheidungen, Aufbau, Töne, Auslaute, Sonderzeichen) steht in tai-viet-tabelle.md. Das Tai Dón steht in tai-viet-don.md.

## Konsonanten

Status aller Zeilen: Tasten bestätigt (C1, C2), IPA und Fußnoten bestätigt (K1 bis K9), 2026-12-05. Tasten: klein = niedrige Form, groß = hohe Form (A2). kho, cho und pho gibt es im Tai Dam nicht. kh, ch und ph bleiben Text (C2).

| Name | Niedrig | Hoch | U+ niedrig / hoch | IPA | Tasten niedrig / hoch |
|--|--|--|--|--|--|
| ko | ꪀ | ꪁ | AA80 / AA81 | /k/ | k / K |
| khho | ꪄ | ꪅ | AA84 / AA85 | /x/ (1) | x / X |
| go | ꪆ | ꪇ | AA86 / AA87 | /ɡ/ (2) | g / G |
| ngo | ꪈ | ꪉ | AA88 / AA89 | /ŋ/ | ng / Ng |
| co | ꪊ | ꪋ | AA8A / AA8B | /tɕ/ (3) | c / C |
| so | ꪎ | ꪏ | AA8E / AA8F | /s/ | s / S |
| nyo | ꪐ | ꪑ | AA90 / AA91 | /ɲ/ | ny / Ny |
| do | ꪒ | ꪓ | AA92 / AA93 | /d/ (4) | d / D |
| to | ꪔ | ꪕ | AA94 / AA95 | /t/ | t / T |
| tho | ꪖ | ꪗ | AA96 / AA97 | /tʰ/ | th / Th |
| no | ꪘ | ꪙ | AA98 / AA99 | /n/ | n / N |
| bo | ꪚ | ꪛ | AA9A / AA9B | /b/ (5) | b / B |
| po | ꪜ | ꪝ | AA9C / AA9D | /p/ | p / P |
| fo | ꪠ | ꪡ | AAA0 / AAA1 | /f/ | f / F |
| mo | ꪢ | ꪣ | AAA2 / AAA3 | /m/ | m / M |
| yo | ꪤ | ꪥ | AAA4 / AAA5 | /j/ (6) | y / Y |
| ro | ꪦ | ꪧ | AAA6 / AAA7 | /r/ (2) | r / R |
| lo | ꪨ | ꪩ | AAA8 / AAA9 | /l/ | l / L |
| vo | ꪪ | ꪫ | AAAA / AAAB | /v/ (7) | v / V |
| ho | ꪬ | ꪭ | AAAC / AAAD | /h/ | h / H |
| o | ꪮ | ꪯ | AAAE / AAAF | /ʔ/ | q / Q |

(1) K2: auch /kʰ/ (Deutung nach Gedney). (2) K1, K5: go und ro nur Fremdwörter und Namen. (3) K3: auch [t͡ɕ]. (4) K6: auch [ɗ] oder [l]. (5) K7: auch [ɓ]. (6) K8: selten [z]. (7) K9: auch [b~ɓ].

Quelle: Wikipedia, Unicode-Namensliste, r12a, Brase 2008.

## Labialisierte Anlaute

Status: bestätigt (K4, B3), 2026-12-05. Velar plus ꪫ (high vo, U+AAAB). Quelle: Wikipedia (Tai Dam).

| Anlaut | Schreibung niedrig / hoch | Tasten niedrig / hoch |
|--|--|--|
| /kʷ/ | ꪀꪫ / ꪁꪫ | kw / Kw |
| /ŋʷ/ | ꪈꪫ / ꪉꪫ | ngw / Ngw |
| /xʷ/ | ꪄꪫ / ꪅꪫ | xw / Xw |

## Vokale

Status aller Zeilen: Tasten bestätigt (C3, C4, C5, C6), übrige Spalten Entwurf, 2026-12-05. ◌ = Konsonant. Eingabe: Taste nach dem Konsonanten (T2, A3). Ausgabe: Vorvokale vor dem Anlaut.

| U+ | Zeichen | Name (Tabelle) | IPA | Stellung | Taste |
|--|--|--|--|--|--|
| AAB0 | ◌ꪰ | mai kang | /a/ | nach | a |
| AAB1 | ◌ꪱ | aa | /aː/ | nach | aa |
| AAB2 | ◌ꪲ | i | /i/ | nach | i |
| AAB3 | ◌ꪳ | ue | /ɨ/ (1) | nach | ue oder ü |
| AAB4 | ◌ꪴ | u | /u/ | nach | u |
| AAB5 | ꪵ◌ | E (Unicode); Wikipedia: ee | /ɛ/ | vor | ae oder ä |
| AAB6 | ꪶ◌ | o | /o/ | vor | oo |
| AAB7 | ◌ꪷ | mai khit | /ɔ/ | nach; nur offene Silbe, sonst ◌ꪮ (U+AAAE) | o |
| AAB8 | ◌ꪸ | ia | /iə̯/ | nach | ia |
| AAB9 | ꪹ◌ | uea | /ɨə̯/ | vor | uea oder üa |
| AABA | ◌ꪺ | ua | /uə̯/ | nach | ua |
| AABB | ꪻ◌ | aue | /əw/ | vor | aue oder aü |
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
| ꪵ◌ꪫ | /Cɛw/ (häufig) oder /Cʷɛ/ (selten), mehrdeutig ohne Tonzeichen | aew oder äw, zum Beispiel kaew oder käw (B3) |
| ꪵ◌ꪫꪥ | /Cʷɛ/, eindeutig | ae oder ä nach kw, ngw oder xw, zum Beispiel kwae oder kwä (B3) |

(2) auch [ɤ] (Wikipedia, Tai Dam).

Quelle: Wikipedia, Unicode-Namensliste, r12a, Brase 2007 N3220. Die Tasten ee, oo, o, e lehnen sich an die Umschrift von Jiang 2021 an, ue und uea an Wikipedia, ae an die thailändische Umschrift (C5, persönlicher Wunsch des Nutzers, keine Quelle).

## Eingabe

Schema-Kennung: blt (A1, T5); die Variante mit Diaspora-Tonzeichen heißt bltd. Status: A1 bis A4, B1 bis B4, C1 bis C7 und T5 bestätigt, 2026-12-05.

1. Silbe: Konsonant (Groß- oder Kleinbuchstabe, A2), Vokal (A3), optional Auslaut (A4), optional Tonzeichen. Der Konverter setzt Vorvokale vor den ganzen Anlaut.
2. Auslaut: nach dem Vokal klein getippt: p, t, k, m, n, ng, y, w. Ein Konsonant ist Auslaut, wenn kein Vokal folgt (A4). Die Klasse folgt der Position (siehe Auslaute in tai-viet-tabelle.md).
3. Tonzeichen (B1): `'`, `1` oder Akut auf einem Buchstaben des Vokals ergibt das 1. Zeichen, `^`, `2` oder Zirkumflex das 2. Zeichen. Vietnam-System (Standard): U+AAC0 und U+AAC2 am Silbenende. Diaspora-System: U+AABF und U+AAC1 nach dem Anlaut und den kombinierenden Vokalzeichen. Ziffernregel und Reihenfolge bei zwei Angaben: siehe B1 in tai-viet-tabelle.md.
4. Labialisierung (B3): kw, ngw, xw (auch groß) sind eigene Konsonantentasten und ergeben Konsonant plus ꪫ. Vor ae ergibt sich ꪵ◌ꪫꪥ (V16). Im Diaspora-System entfällt das ꪥ, wenn ein Tonzeichen folgt.
5. Trenner (B2): `\` bricht die Suche nach der längsten Übereinstimmung ab und wird nicht ausgegeben. Silbengrenzen ergeben sich aus A4 und B4.
6. Vokal ohne Konsonant (B4): ergibt ꪮ davor, mit großem ersten Vokalbuchstaben oder Q ꪯ.
7. Vokal-Tasten (C3): längste Übereinstimmung. Die Tasten an, am, ay, aue und ap sind eigene Vokaltasten. a + n oder a + m trennt man mit \.
8. Umlaute (C6): ä steht für ae und ü für ue, auch in Kombinationen (üa = uea, aü = aue, äw = aew).
9. Sonderzeichen (C7): siehe Abschnitt Sonderzeichen in tai-viet-tabelle.md.

Beispiele aus Wikipedia (Tai Dam, Pronomen): ku ergibt ꪀꪴ, Mueng ergibt ꪣꪳꪉ, Sun ergibt ꪏꪴꪙ.
