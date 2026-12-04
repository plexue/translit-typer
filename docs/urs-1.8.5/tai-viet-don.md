# Tai Viet - Tai Don (Schema twh)

Version 1.8.5 | Stand 2026-12-05 | Status der Datei: Entwurf

Gemeinsames (Quellen, Entscheidungen, Aufbau, Toene, Auslaute, Sonderzeichen) steht in tai-viet-tabelle.md. Das Tai Dam steht in tai-viet-dam.md.

## Konsonanten

Status aller Zeilen: Entwurf, 2026-12-05. Tasten: klein = niedrige Form, gross = hohe Form (A2). kho, cho und pho gibt es nur im Tai Don.

| Name | Niedrig | Hoch | U+ niedrig / hoch | IPA | Tasten niedrig / hoch |
|--|--|--|--|--|--|
| ko | ꪀ | ꪁ | AA80 / AA81 | /k/ | k / K |
| kho | ꪂ | ꪃ | AA82 / AA83 | /kʰ/ | kh / Kh |
| khho | ꪄ | ꪅ | AA84 / AA85 | /x/ (1) | x / X |
| go | ꪆ | ꪇ | AA86 / AA87 | /ɡ/ (2) | g / G |
| ngo | ꪈ | ꪉ | AA88 / AA89 | /ŋ/ | ng / Ng |
| co | ꪊ | ꪋ | AA8A / AA8B | /tɕ/ (3) | c / C |
| cho | ꪌ | ꪍ | AA8C / AA8D | /tɕʰ/ (3) | ch / Ch |
| so | ꪎ | ꪏ | AA8E / AA8F | /s/ | s / S |
| nyo | ꪐ | ꪑ | AA90 / AA91 | /ɲ/ | ny / Ny |
| do | ꪒ | ꪓ | AA92 / AA93 | /d/ | d / D |
| to | ꪔ | ꪕ | AA94 / AA95 | /t/ | t / T |
| tho | ꪖ | ꪗ | AA96 / AA97 | /tʰ/ | th / Th |
| no | ꪘ | ꪙ | AA98 / AA99 | /n/ | n / N |
| bo | ꪚ | ꪛ | AA9A / AA9B | /b/ | b / B |
| po | ꪜ | ꪝ | AA9C / AA9D | /p/ | p / P |
| pho | ꪞ | ꪟ | AA9E / AA9F | /pʰ/ | ph / Ph |
| fo | ꪠ | ꪡ | AAA0 / AAA1 | /f/ | f / F |
| mo | ꪢ | ꪣ | AAA2 / AAA3 | /m/ | m / M |
| yo | ꪤ | ꪥ | AAA4 / AAA5 | /j/ (4) | y / Y |
| ro | ꪦ | ꪧ | AAA6 / AAA7 | /r/ (2) | r / R |
| lo | ꪨ | ꪩ | AAA8 / AAA9 | /l/ | l / L |
| vo | ꪪ | ꪫ | AAAA / AAAB | /v/ (5) | v / V |
| ho | ꪬ | ꪭ | AAAC / AAAD | /h/ | h / H |
| o | ꪮ | ꪯ | AAAE / AAAF | /ʔ/ | q / Q |

(1) K2: auch /kʰ/ (Deutung nach Gedney, nur fuer das Tai Dam). (2) K1, K5: go und ro nur Fremdwoerter und Namen. (3) K3: auch [t͡ɕ], [t͡ɕʰ]. (4) K8: oft [z] im Anlaut. (5) K9: wahrscheinlich Sonorant, ergaenzt [w] im Auslaut.

Quelle: Wikipedia, Unicode-Namensliste, r12a, Brase 2008. Im Tai Don stehen ro und go nicht in der Anlautliste (Brase 2008, Wikipedia nach Hudak 2008).

## Labialisierte Anlaute

Status: Entwurf, 2026-12-05 (K4). Velar plus ꪫ (high vo, U+AAAB). Quelle: Wikipedia (Tai Don).

| Anlaut | Schreibung niedrig / hoch | Tasten niedrig / hoch |
|--|--|--|
| /kw/ | ꪀꪫ / ꪁꪫ | kw / Kw |
| /kʰw/ | ꪂꪫ / ꪃꪫ | khw / Khw |
| /ŋw/ | ꪈꪫ / ꪉꪫ | ngw / Ngw |
| /xw/ | ꪄꪫ / ꪅꪫ | xw / Xw |

## Vokale

Status aller Zeilen: Entwurf, 2026-12-05, Ausnahmen siehe Spalte Status. Tai Don hat zehn Vokale: i, ɨ, u, e, ə, o, ɛ, a, aː, ɔ. Die Gleitvokale /iə̯/, /ɨə̯/ und /uə̯/ des Tai Dam gibt es nicht. Sie werden zu /e/, /ə/ und /o/. Die Zeichen bleiben gleich und lesen sich anders.

| U+ | Zeichen | IPA | Stellung | Taste | Status |
|--|--|--|--|--|--|
| AAB0 | ◌ꪰ | /a/ | nach | a | Entwurf |
| AAB1 | ◌ꪱ | /aː/ | nach | aa | Entwurf |
| AAB2 | ◌ꪲ | /i/ | nach | i | Entwurf |
| AAB3 | ◌ꪳ | /ɨ/ (1) | nach | ue | bestaetigt (V1) |
| AAB4 | ◌ꪴ | /u/ | nach | u | Entwurf |
| AAB5 | ꪵ◌ | /ɛ/ | vor | eh | bestaetigt (V3) |
| AAB8 | ◌ꪸ | /e/ | nach | ee | Entwurf |
| AAB7 | ◌ꪷ | /ə/ (2) | nach | e | bestaetigt (V4) |
| AABA | ◌ꪺ | /o/ | nach | oo | Entwurf |
| AAAE | ◌ꪮ | /ɔ/ (offene und geschlossene Silbe) | nach | o | bestaetigt (V18) |
| AABB | ꪻ◌ | /aɰ/ bzw. /əw/ | vor | aue | Annahme (V8) |
| AABC | ꪼ◌ | /aj/ | vor | ay | Entwurf |
| AABD | ◌ꪽ | /an/ | nach | an | Entwurf |
| AABE | ◌ꪝꪾ | /am/ | nach | am | noch pruefen (V11) |

(1) auch /ɯ/ (Wikipedia, Tai Don). (2) auch /ɤ/ (Wikipedia, Tai Don).

Nicht im Tai Don: ꪹ◌ allein (V7, Annahme), ꪹ◌ꪱ (V14), ◌ꪚꪾ (V9). Die Zeichen AAB6 (ꪶ◌) und AAB9 (ꪹ◌) kommen nur in den folgenden Regeln vor.

Schreibregeln des Tai Don (Wikipedia, nach Brase 2008):

| Schreibung | IPA | Tasten | Status |
|--|--|--|--|
| ꪶ◌ꪉ | /uŋ/ | ung | bestaetigt (V5) |
| ꪶ◌ꪣ | /um/ | um | bestaetigt (V5), nur Tabellenzeile als Beleg |
| ꪵ◌ꪫ | /Cɛw/ (haeufig) oder /Cʷɛ/ (selten), mehrdeutig ohne Tonzeichen | ehw, zum Beispiel kehw (B3) | bestaetigt (V15, V17) |
| ꪵ◌ꪫꪥ | /Cʷɛ/, eindeutig | eh nach kw, khw, ngw oder xw, zum Beispiel kweh (B3) | bestaetigt (V16, V17) |

Hinweise:
- ◌ꪮ /ɔ/: Die Zeile "offene Silbe" in Wikipedia vergleicht nur den Fall, in dem sich die Varianten unterscheiden. In geschlossener Silbe schreiben beide Varianten ◌ꪮ (V18). Stuetze: Brase 2020, Jiang 2021.
- Brase 2008: Der Zeichenvorrat reicht fuer Tai Don nach den Konventionen der Provinz Son La. Fuer die klassische Lai-Chau-Schreibung fehlen Zeichen.

## Eingabe

Schema-Kennung: twh (A1). Status: A1 bis A4 bestaetigt, B1 bis B4 Entwurf, 2026-12-05. Die Tasten der Konsonanten und Vokale sind Entwurf (Gruppe C). Die Regeln 1 bis 6 gelten wie in tai-viet-dam.md. Unterschiede zum Tai Dam: ee ergibt ◌ꪸ, e ergibt ◌ꪷ, oo ergibt ◌ꪺ, o ergibt immer ◌ꪮ; die Tasten ia, uea, ua, aaw und ap entfallen; ung und um ergeben ꪶ◌ꪉ und ꪶ◌ꪣ.
