# Kyprische Silbenschrift (`cprt`), Entscheidungen Version 1.8.1

Stand: 2026-11-29. Status: bestätigt (alle Vorschläge C1 bis C6 angenommen am 2026-11-29).
Schema-ID: `cprt` (frei, vom Nutzer lokal bestätigt am 2026-11-29). Region: Historisches Europa. Schriftgruppe: „Antike und frühe Alphabete“ (C5). Eigener Konverter nach dem Muster von `convertLinB` in `src/30-historic-europe.js` (am Quelltext geprüft: längste Übereinstimmung, `-` und `\` übersprungen, Kleinbuchstaben); von rechts nach links.
Block: U+10800 bis U+1083F, 55 vergebene Zeichen (Unicode ab 4.0). Offene Silbenschrift ohne Groß- und Kleinschreibung: 5 Vokale und Silben aus Konsonant und Vokal.
Quellen: Unicode-Zeichendatenbank (Namen und Codepunkte, mit Python `unicodedata` in Unicode 15.0 geprüft: 55 Zeichen), Wikipedia (Cypriot syllabary: Kopfdaten und Schreibrichtung gelesen, der Artikel war beim Abruf gekürzt; Cypriot Syllabary (Unicode block)), `src/30-historic-europe.js` (Eingabe von `linb`). Schriftart: Noto Sans Cypriot (bei Google Fonts vorhanden).
Änderung gegenüber der früheren Plan-Datei von Version 1.8.1: U+10805 ist JA (keine Lücke), U+10808 ist JO; Lücken liegen bei U+10806, U+10807, U+10809, U+10836, U+10839 bis U+1083B und U+1083D bis U+1083E.

## Entscheidungen

| Nr. | Frage | Vorschlag | Status | Datum |
|-----|-------|-----------|--------|-------|
| C1 | Eingabeform | Silbe für Silbe wie bei Linear B (`a-to-ro-po-se`); `-` und `\` werden nicht ausgegeben; Großbuchstaben gelten klein | bestätigt | 2026-11-29 |
| C2 | Reihen mit Doppelwert (g, kh zu k; b, ph zu p; d, th zu t) | nur die Silben aus Tabelle 1 (ohne Aliase); Alternative: Aliase zusätzlich | bestätigt (ohne Aliase) | 2026-11-29 |
| C3 | Silben ohne Zeichen | Der Konsonant bleibt lateinisch, der Vokal wird zum Zeichen (`ze` ergibt `z` plus U+10801). Ursprünglich: unverändert als lateinischer Text stehen lassen wie bei `linb` | bestätigt, präzisiert | 2026-12-02 (ursprünglich 2026-11-29) |
| C4 | Worttrenner | keiner; Leerzeichen bleibt, `\|` bleibt unverändert (anders als bei `linb`) | bestätigt | 2026-11-29 |
| C5 | Schriftgruppe | „Antike und frühe Alphabete“ (`got ital glag linb`) | bestätigt | 2026-11-29 |
| C6 | Beispiele und Hinweis | wie unten | bestätigt | 2026-11-29 |
| 7 | Schreibrichtung | von rechts nach links (Wikipedia: „Right-to-left script“) | belegt | 2026-11-29 |
| 8 | Schriftart | Noto Sans Cypriot; Link in `index.html`, Eintrag in `style.css` und `NOTICE.md` | Annahme | 2026-11-29 |

## Regeln (nach dem vorhandenen Konverter `convertLinB`)

1. Die Eingabe wird NFC-normalisiert und in Kleinbuchstaben gewandelt.
2. Von links nach rechts gilt die längste Übereinstimmung zuerst (alle Schlüssel in Tabelle 1 haben ein oder zwei Buchstaben).
3. `-` und `\` werden übersprungen und nicht ausgegeben (`a-to` und `a\to` ergeben dasselbe).
4. Silben ohne Zeichen (C3): Der Konsonant bleibt lateinisch, der Vokal wird zum Zeichen (`ze` ergibt `z` plus U+10801), weil nach Regel 2 der einzelne Vokal übereinstimmt.
5. Alles andere (einzelne Konsonanten, Ziffern, Satzzeichen, Leerzeichen) bleibt unverändert.

## Tabelle 1: Alle 55 Zeichen

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| a | 𐠀 | U+10800 CYPRIOT SYLLABLE A |
| e | 𐠁 | U+10801 CYPRIOT SYLLABLE E |
| i | 𐠂 | U+10802 CYPRIOT SYLLABLE I |
| o | 𐠃 | U+10803 CYPRIOT SYLLABLE O |
| u | 𐠄 | U+10804 CYPRIOT SYLLABLE U |
| ja | 𐠅 | U+10805 CYPRIOT SYLLABLE JA |
| jo | 𐠈 | U+10808 CYPRIOT SYLLABLE JO |
| ka | 𐠊 | U+1080A CYPRIOT SYLLABLE KA |
| ke | 𐠋 | U+1080B CYPRIOT SYLLABLE KE |
| ki | 𐠌 | U+1080C CYPRIOT SYLLABLE KI |
| ko | 𐠍 | U+1080D CYPRIOT SYLLABLE KO |
| ku | 𐠎 | U+1080E CYPRIOT SYLLABLE KU |
| la | 𐠏 | U+1080F CYPRIOT SYLLABLE LA |
| le | 𐠐 | U+10810 CYPRIOT SYLLABLE LE |
| li | 𐠑 | U+10811 CYPRIOT SYLLABLE LI |
| lo | 𐠒 | U+10812 CYPRIOT SYLLABLE LO |
| lu | 𐠓 | U+10813 CYPRIOT SYLLABLE LU |
| ma | 𐠔 | U+10814 CYPRIOT SYLLABLE MA |
| me | 𐠕 | U+10815 CYPRIOT SYLLABLE ME |
| mi | 𐠖 | U+10816 CYPRIOT SYLLABLE MI |
| mo | 𐠗 | U+10817 CYPRIOT SYLLABLE MO |
| mu | 𐠘 | U+10818 CYPRIOT SYLLABLE MU |
| na | 𐠙 | U+10819 CYPRIOT SYLLABLE NA |
| ne | 𐠚 | U+1081A CYPRIOT SYLLABLE NE |
| ni | 𐠛 | U+1081B CYPRIOT SYLLABLE NI |
| no | 𐠜 | U+1081C CYPRIOT SYLLABLE NO |
| nu | 𐠝 | U+1081D CYPRIOT SYLLABLE NU |
| pa | 𐠞 | U+1081E CYPRIOT SYLLABLE PA |
| pe | 𐠟 | U+1081F CYPRIOT SYLLABLE PE |
| pi | 𐠠 | U+10820 CYPRIOT SYLLABLE PI |
| po | 𐠡 | U+10821 CYPRIOT SYLLABLE PO |
| pu | 𐠢 | U+10822 CYPRIOT SYLLABLE PU |
| ra | 𐠣 | U+10823 CYPRIOT SYLLABLE RA |
| re | 𐠤 | U+10824 CYPRIOT SYLLABLE RE |
| ri | 𐠥 | U+10825 CYPRIOT SYLLABLE RI |
| ro | 𐠦 | U+10826 CYPRIOT SYLLABLE RO |
| ru | 𐠧 | U+10827 CYPRIOT SYLLABLE RU |
| sa | 𐠨 | U+10828 CYPRIOT SYLLABLE SA |
| se | 𐠩 | U+10829 CYPRIOT SYLLABLE SE |
| si | 𐠪 | U+1082A CYPRIOT SYLLABLE SI |
| so | 𐠫 | U+1082B CYPRIOT SYLLABLE SO |
| su | 𐠬 | U+1082C CYPRIOT SYLLABLE SU |
| ta | 𐠭 | U+1082D CYPRIOT SYLLABLE TA |
| te | 𐠮 | U+1082E CYPRIOT SYLLABLE TE |
| ti | 𐠯 | U+1082F CYPRIOT SYLLABLE TI |
| to | 𐠰 | U+10830 CYPRIOT SYLLABLE TO |
| tu | 𐠱 | U+10831 CYPRIOT SYLLABLE TU |
| wa | 𐠲 | U+10832 CYPRIOT SYLLABLE WA |
| we | 𐠳 | U+10833 CYPRIOT SYLLABLE WE |
| wi | 𐠴 | U+10834 CYPRIOT SYLLABLE WI |
| wo | 𐠵 | U+10835 CYPRIOT SYLLABLE WO |
| xa | 𐠷 | U+10837 CYPRIOT SYLLABLE XA |
| xe | 𐠸 | U+10838 CYPRIOT SYLLABLE XE |
| za | 𐠼 | U+1083C CYPRIOT SYLLABLE ZA |
| zo | 𐠿 | U+1083F CYPRIOT SYLLABLE ZO |

Die Reihen `k l m n p r s t` haben alle fünf Vokale. Es fehlen im Block: `je ji ju`, `wu`, `xi xo xu`, `ze zi zu` und alle Silben mit anderen Konsonanten (`b d g f h q v c`, Doppelwerte siehe C2).

## Tabelle 2: Aliase für C2 (verworfen, nur zur Dokumentation)

Die Doppelwerte stammen aus dem Wissen des Assistenten über die Schrift und sind noch gegen den Wikipedia-Artikel (Abschnitt zur Silbenstruktur) zu lesen. Im Griechischen haben k, g und kh sowie p, b und ph sowie t, d und th kein eigenes Zeichen.

| Eingabe | wird zu | Eingabe | wird zu | Eingabe | wird zu |
|---------|---------|---------|---------|---------|---------|
| g + Vokal | k + Vokal | b + Vokal | p + Vokal | d + Vokal | t + Vokal |
| kh + Vokal | k + Vokal | ph + Vokal | p + Vokal | th + Vokal | t + Vokal |

## Entscheidungen im Wortlaut (bestätigt 2026-11-29)

- **C1 Eingabeform:** wie bei Linear B, also silbenweise mit Bindestrich. Ein Wort wie `a-to-ro-po-se` ergibt 𐠀 𐠰 𐠦 𐠡 𐠩 (ohne Leerzeichen geschrieben).
- **C2 Aliase:** ohne Aliase, damit der Konverter so einfach bleibt wie `linb`. Die Alternative (Tabelle 2) ist verworfen; `da` bleibt also unverändert.
- **C3 Silben ohne Zeichen:** Der Konsonant bleibt lateinisch, der Vokal wird zum Zeichen (`ze` ergibt `z` plus U+10801). Ursprünglich (2026-11-29): unverändert lassen, ein Test halte das fest (`ze` bleibt `ze`). Präzisiert am 2026-12-02 (Issue #75) nach den Regeln 2 und 4 und dem Hinweis in `src/40h-texts-v181.js`. Auftrag des Nutzers (2026-12-02): „Ich akzeptiere deine Änderungsvorschläge. Bitte setze sie um.“ Ob ein Test zu `ze` besteht, ist nicht gelesen.
- **C4 Worttrenner:** keiner. Der Block hat kein eigenes Trennzeichen; `linb` benutzt dafür das Zeichen U+10101 des ägäischen Zahlenblocks, das hier nicht übernommen wird.
- **C5 Schriftgruppe:** „Antike und frühe Alphabete“, wo Linear B steht.
- **C6 Beispiele:** wie unten.

## Beispiele und Hinweis (bestätigt)

Eigene Wörter und Ortsnamen, silbenweise nach der Regel geschrieben. Die Schreibung ist nicht belegt und nicht gegen Quellen geprüft; Zeile 3 ist die Zeichenliste in der Eingabeschreibung.

- Zeile 1: `a-to-ro-po-se`
- Zeile 2: `pa-po-se, ku-ri-o-ne, ta-ma-so-se, sa-la-mi-ne, ki-ti-o-ne`
- Zeile 3: `a e i o u ja jo ka ke ki ko ku la le li lo lu ma me mi mo mu na ne ni no nu pa pe pi po pu ra re ri ro ru sa se si so su ta te ti to tu wa we wi wo xa xe za zo`

Hinweis (höchstens 450 Zeichen): „Kyprische Silbenschrift, von rechts nach links. Eingabe silbenweise wie bei Linear B (a-to-ro-po-se); - und \ werden nicht ausgegeben. 55 Zeichen: a e i o u, ja jo und die Reihen k l m n p r s t w (wu fehlt), xa xe, za zo. Bei Silben ohne Zeichen (ze) bleibt der Konsonant lateinisch, der Vokal wird zum Zeichen (z𐠁). Nicht von Muttersprachlern geprüft.“

## Umsetzung (bestätigt)

- `src/35x-cypriot.js` (neu): Karte `CP_MAP` aus Tabelle 1, `CP_KEYS` nach `byLen` sortiert, `convertCypriot(text)` nach dem Muster von `convertLinB` ohne den Zweig für `|`; `SCHEMES.cprt` mit `type:"cprt"`, `noCase:true`, `rtl:true`; Eintrag in Region „Historisches Europa“ und Schriftgruppe „Antike und frühe Alphabete“ nach dem Muster von `src/35v-old-turkic.js`.
- `src/47p-register-v181.js` (neu): `CONVERTERS.cprt = (t, id, sc) => convertCypriot(t);` (wie `src/47o-register-sonstige.js`).
- Beispiele und Hinweis in `src/40h-texts-v181.js` (neu, gemeinsam mit `armi`).
- Schriftart Noto Sans Cypriot in `index.html`, `style.css`, `NOTICE.md`.
- Dateinamen `35x` und `47p` vom Nutzer lokal als frei bestätigt.

## Offene Punkte

- Wikipedia-Artikel „Cypriot syllabary“ vollständig gegenlesen (Silbenstruktur, Doppelwerte der Reihen, Schreibung geschlossener Silben und Konsonantenhäufungen); der Abruf war gekürzt.
- Geschlossene Silben und Konsonantenhäufungen sind nicht umgesetzt: Die Eingabe muss die Silben selbst setzen (wie bei Linear B).
- Zuordnungen nicht von Muttersprachlern geprüft.
- `tests/golden.json` mit `npm run golden` neu erzeugen, danach `git diff --numstat` prüfen (keine gelöschten Zeilen).
