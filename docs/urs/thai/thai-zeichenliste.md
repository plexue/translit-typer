# Thai, Zeichenliste Paiboon (Stand 2026-12-09, Entwurf)

Grundlage der Eingabe ist Paiboon, nicht ISO 11940. Status: Entwurf, alle Eingaben sind Vorschläge. Issue #366, Meilenstein 1.8.7.
Quellen: Wiktionary "Thai romanization" (Paiboon-Werte, Tonklassen, Tontabelle), vollständig gelesen am 2026-12-09. Paiboon Publishing (Primärquelle): nicht gelesen und nicht verwendet; die Paiboon-Werte stammen aus Wiktionary (thai.md E18). Das Wiktionary-Feld Paiboon ist eine Mischform aus Paiboon und Paiboon+ (Annahme, thai.md E20, thai-fragen.md Frage 13). Die Reihenfolge beim Durchzählen der Anlaute ist eine Annahme (geschätzte Häufigkeit, nicht belegt); die der Auslaute k, t, p, n, m, ng, j ist gemessen (thai.md E16). Die Fassung mit ISO 11940 steht im Commit c3ef1fb9 dieses Branches.

## Durchzählen
Das Zählzeichen steht direkt hinter der Grundeingabe: ohne Zeichen gilt der erste Buchstabe, jedes Zählzeichen schaltet zum nächsten weiter. Zählzeichen: # (bestätigt 2026-12-10, thai.md E13). Silbentrenner ist - (bestätigt 2026-12-09, thai.md E1). Der Ton wird aus Klasse, Silbentyp und Ton berechnet; die Klasse ergibt sich aus dem gewählten Buchstaben. Alternativ wählt ein Großbuchstabe am Silbenanfang die hohe Klasse (bestätigt 2026-12-09, thai.md E6).

## Konsonanten im Anlaut
| Paiboon | Anzahl | 1 | # | ## | ### | #### | ##### |
|---|---|---|---|---|---|---|---|
| g | 1 | ก mittel | | | | | |
| ng | 1 | ง tief | | | | | |
| j | 1 | จ mittel | | | | | |
| b | 1 | บ mittel | | | | | |
| bp | 1 | ป mittel | | | | | |
| m | 1 | ม tief | | | | | |
| r | 1 | ร tief | | | | | |
| w | 1 | ว tief | | | | | |
| d | 2 | ด mittel | ฎ mittel | | | | |
| dt | 2 | ต mittel | ฏ mittel | | | | |
| n | 2 | น tief | ณ tief | | | | |
| y | 2 | ย tief | ญ tief | | | | |
| l | 2 | ล tief | ฬ tief | | | | |
| f | 2 | ฟ tief | ฝ hoch | | | | |
| h | 2 | ห hoch | ฮ tief | | | | |
| ch | 3 | ช tief | ฉ hoch | ฌ tief | | | |
| p | 3 | พ tief | ผ hoch | ภ tief | | | |
| s | 4 | ส hoch | ศ hoch | ษ hoch | ซ tief | | |
| k | 5 | ค tief | ข hoch | ฆ tief | ฅ tief (veraltet) | ฃ hoch (veraltet) | |
| t | 6 | ท tief | ถ hoch | ธ tief | ฑ tief | ฐ hoch | ฒ tief |

Anlaut อ (mittel, im Anlaut stumm): wird bei vokalischem Silbenanfang automatisch gesetzt. ฤ, ฦ, ฤๅ, ฦๅ: `reu#`, `reeu#`, `leu#`, `leeu#`; ohne # gelten sie als รึ, รือ, ลึ, ลือ (E11, bestätigt 2026-12-10, thai.md).

## Vokale (Paiboon-Wert aus Wiktionary, ASCII-Eingabe und Umlaute siehe thai.md E9 und E19)
| Nr. | Offen | Geschlossen | Paiboon |
|---|---|---|---|
| 1 | ◌ะ | ◌ั | a |
| 2 | ◌า | ◌า | aa |
| 3 | ◌ิ | ◌ิ | i |
| 4 | ◌ี | ◌ี | ii |
| 5 | ◌ึ | ◌ึ | ʉ |
| 6 | ◌ือ | ◌ื | ʉʉ |
| 7 | ◌ุ | ◌ุ | u |
| 8 | ◌ู | ◌ู | uu |
| 9 | เ◌ะ | เ◌็ | e |
| 10 | เ◌ | เ◌ | ee |
| 11 | แ◌ะ | แ◌็ | ɛ |
| 12 | แ◌ | แ◌ | ɛɛ |
| 13 | โ◌ะ | (ohne Zeichen) | o |
| 14 | โ◌ | โ◌ | oo |
| 15 | เ◌าะ | ◌อ (mit # ◌็อ; bestätigt 2026-12-09, thai.md E2) | ɔ |
| 16 | ◌อ | ◌อ | ɔɔ |
| 17 | เ◌อะ | เ◌ิ | ə |
| 18 | เ◌อ | เ◌ิ | əə |
| 19 | เ◌ียะ | เ◌ีย | ia |
| 20 | เ◌ีย | เ◌ีย | iia |
| 21 | เ◌ือะ | เ◌ือ | ʉa |
| 22 | เ◌ือ | เ◌ือ | ʉʉa |
| 23 | ◌ัวะ | ◌ว | ua |
| 24 | ◌ัว | ◌ว | uua |
| 25 | – | ◌ำ | am |
| 26 | ไ◌ | – | ai |
| 27 | ใ◌ | – | ai |
| 28 | เ◌า | – | ao |

Diphthonge: ◌ัย ai, ◌าย aai, ◌าว aao, ◌ิว iu, ◌ึย ʉi, ◌ุย ui, ◌ูย uui, เ◌็ว eo, เ◌ว eeo, แ◌ว ɛo und ɛɛo (bestätigt 2026-12-09, thai.md E4), โ◌ย ooi, ◌อย ɔi und ɔɔi, mit # ◌็อย (E8, bestätigt 2026-12-10, thai.md), เ◌ย əəi und əi, เ◌ียว iao (auch iiao), เ◌ือย ʉai (auch ʉʉai), ◌วย uai (auch uuai) (E3 bestätigt 2026-12-09, thai.md).

## Auslaute (E5 bestätigt 2026-12-09, E16 bestätigt 2026-12-10, thai.md)
| Paiboon | Anzahl | 1 | # | ## | ### |
|---|---|---|---|---|---|
| l | 2 | ล klingend | ฬ klingend | | |
| f | 1 | ฟ hart | | | |
| ch | 3 | ช hart | ฉ hart | ฌ hart | |
| s | 4 | ส hart | ซ hart | ศ hart | ษ hart |

Vor l, f und ch entfällt ็ (เซล, เมล, เอฟ), außer bei Eingabe mit #. Endcluster (ks, ns, ps) und stumme Endbuchstaben (ล์) lösen die Regeln nicht; sie bleiben dem Wörterbuch.

### Auslaute k, t, p, n, m, ng, j (E16, bestätigt 2026-12-10)
| Paiboon | Anzahl | 1 | # | ## | ### | #### und weiter | Art |
|---|---|---|---|---|---|---|---|
| k | 4 | ก | ค | ข | ฆ | | hart |
| t | 10 | ด | ต | ท | ฐ | ธ ถ ฏ ฒ ฎ ฑ | hart |
| p | 4 | บ | ป | พ | ภ | | hart |
| n | 4 | น | ร | ญ | ณ | | klingend |
| m | 1 | ม | | | | | klingend |
| ng | 1 | ง | | | | | klingend |
| j | 1 | จ | | | | | hart |

Die Reihenfolge folgt der Häufigkeit (Messung 2026-12-10 an 2.282 einsilbigen Wörtern der Rohdaten, thai.md E17). Mehrsilbige Wörter sind nicht gemessen. ็ entfällt nur vor l, f und ch; in den Daten steht es nur vor k, t, p, n, m und ng.

## Töne (Tonzeichen aus Klasse und Silbentyp)
| Klasse | ohne Zeichen, lebend | ohne Zeichen, kurz tot | ohne Zeichen, lang tot | ◌่ | ◌้ | ◌๊ | ◌๋ |
|---|---|---|---|---|---|---|---|
| hoch | steigend | tief | tief | tief | fallend | – | – |
| mittel | mittel | tief | tief | tief | fallend | hoch | steigend |
| tief | mittel | hoch | fallend | fallend | hoch | – | – |

## Offene Punkte
- Abgleich von ็ mit den Silbenregeln des Prototyps (thai.md E16).
- E20 (Wiktionary-Feld Paiboon als Mischform) bestätigen; Status Annahme (thai.md E20).
