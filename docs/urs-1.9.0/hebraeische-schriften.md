# Entscheidungen: Hebräische Schrift (Jiddisch und Ladino)

Stand: 03.12.2026. Gilt für Issue #202 und den Branch `doku-hebraeische-schriften`. Status je Eintrag: Entwurf, bestätigt oder Annahme.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| H1 | Erste Tabelle: Jiddisch (YIVO) und Ladino. Hebräisch (`he`), Judäo-Arabisch, Judäo-Persisch und Bucharisch, Jüdisch-Aramäisch sowie Raschi und Solitreo folgen später. | Entwurf | 03.12.2026 |
| H2 | Version: 1.9.0, vom Nutzer genannt. | bestätigt | 03.12.2026 |
| H3 | Eingabeschema Jiddisch: YIVO-Romanisierung (Latein). | Annahme | 03.12.2026 |
| H4 | Eingabeschema Ladino: Latein-Orthographie von Aki Yerushalayim. | Annahme | 03.12.2026 |

## Jiddisch (YIVO): Zeichentabelle

Quellen: YIVO Alef-beys für Zeichen, Namen und Romanisierung; IPA aus Wikipedia, Help:IPA/Yiddish (Standard-Jiddisch, YIVO). Alle Zeilen: Status Entwurf, Datum 03.12.2026.

| Zeichen | Name | Eingabe | IPA | Status |
|---|---|---|---|---|
| אַ | pasekh alef | a | a | Entwurf, 03.12.2026 |
| אָ | komets alef | o | ɔ | Entwurf, 03.12.2026 |
| ב | beys | b | b | Entwurf, 03.12.2026 |
| בֿ | veys | v | v | Entwurf, 03.12.2026 |
| ג | giml | g | ɡ | Entwurf, 03.12.2026 |
| ד | daled | d | d | Entwurf, 03.12.2026 |
| ה | hey | h | h | Entwurf, 03.12.2026 |
| ו / וּ | vov / melupm vov | u | ʊ | Entwurf, 03.12.2026 |
| ז | zayen | z | z | Entwurf, 03.12.2026 |
| ח | khes | kh | χ | Entwurf, 03.12.2026 |
| ט | tes | t | t | Entwurf, 03.12.2026 |
| י | yud | y oder i | j / ɪ | Entwurf, 03.12.2026 |
| כּ | kof | k | k | Entwurf, 03.12.2026 |
| כ ך | khof / langer khof | kh | χ | Entwurf, 03.12.2026 |
| ל | lamed | l | l | Entwurf, 03.12.2026 |
| מ ם | mem / shlos mem | m | m | Entwurf, 03.12.2026 |
| נ ן | nun / langer nun | n | n | Entwurf, 03.12.2026 |
| ס | samekh | s | s | Entwurf, 03.12.2026 |
| ע | ayen | e | ɛ | Entwurf, 03.12.2026 |
| פּ | pey | p | p | Entwurf, 03.12.2026 |
| פֿ ף | fey / langer fey | f | f | Entwurf, 03.12.2026 |
| צ ץ | tsadek / langer tsadek | ts | t͡s | Entwurf, 03.12.2026 |
| ק | kuf | k | k | Entwurf, 03.12.2026 |
| ר | reysh | r | r | Entwurf, 03.12.2026 |
| ש | shin | sh | ʃ | Entwurf, 03.12.2026 |
| שׂ | sin | s | s | Entwurf, 03.12.2026 |
| תּ | tof | t | t | Entwurf, 03.12.2026 |
| ת | sof | s | s | Entwurf, 03.12.2026 |

Buchstabenfolgen:

| Zeichen | Eingabe | IPA | Status |
|---|---|---|---|
| וו | v | v | Entwurf, 03.12.2026 |
| ײַ | ay | aɪ | Entwurf, 03.12.2026 |
| יי | ey | ɛɪ | Entwurf, 03.12.2026 |
| וי | oy | ɔɪ | Entwurf, 03.12.2026 |
| זש | zh | ʒ | Entwurf, 03.12.2026 |
| דזש | dzh | dʒ | Entwurf, 03.12.2026 |
| טש | tsh | tʃ | Entwurf, 03.12.2026 |

Hinweis aus Omniglot: veys, kof, tov, sov, khes und sin kommen nur in Wörtern hebräischer oder aramäischer Herkunft vor.

## Ladino: Zeichentabelle

Quelle: Omniglot Ladino. Das Zeichendiagramm dort ist ein Bild und wurde nicht gelesen; alle Zuordnungen sind deshalb Annahme. Nach Omniglot steht in allen Wörtern außer Hebraismen eine Vokalbezeichnung: alef für /a/, yod für /e/ und /i/, vav für /o/ und /u/, alef plus yod für /ey/. Weitere Hinweise (nicht Omniglot): ג׳ und ז׳ für Laute, die das Hebräische nicht hat, und ein Rafe über ב, פ oder ד (Evidano, Solitreo-Seite).

| Eingabe | Zeichen | IPA | Status |
|---|---|---|---|
| b | ב | b | Annahme, 03.12.2026 |
| v | ב׳ | v | Annahme, 03.12.2026 (Beispiel „deven“ im Omniglot-Text) |
| f | פ | f | Annahme, 03.12.2026 |
| p | פ | p | Annahme, 03.12.2026 (offen: wie p und f getrennt werden) |
| dj / j | ג׳ | dʒ / ʒ | Annahme, 03.12.2026 (offen, siehe unten) |
| ch | ג׳ oder צ׳ | tʃ | Annahme, 03.12.2026 (offen) |
| ny | ני / נײ | ɲ | Annahme, 03.12.2026 (Omniglot-Text schreibt „dinyidad“) |
| a, e, i, o, u | א, י, י, ו, ו | a, e, i, o, u | Annahme, 03.12.2026 (Vokalträger nach Omniglot) |

## Offene Fragen

- Ladino-Diagramm: Omniglot bietet es als Bild und als Excel-Download an. Vor „Entwurf“ gegen die Quelle prüfen.
- Widerspruch bei ג׳: Der Omniglot-Beispieltext schreibt „derechos“ mit ג׳; eine andere Quelle nennt ג׳ für [dʒ] wie in „gente“. Ungeklärt.
- Kollisionen im Jiddisch-Eingabeschema: `k` (כּ, ק), `s` (ס, שׂ, ת), `t` (ט, תּ), `u` (ו, וּ). Wie die Eingabe sie trennt, ist offen; die Varianten kommen nur in Wörtern hebräischer Herkunft vor.
- Unicode: Punktierungszeichen sind Kombinationszeichen (U+05B7, U+05B8, U+05BC, U+05BF, U+05C2). `convertCmap` normalisiert mit NFC. Wirkung auf die Ligaturen U+05F0 bis U+05F2 nicht geprüft (Code zu Jiddisch nicht gelesen).
- Beispieltexte: Omniglot hat für beide Sprachen Artikel 1 der Menschenrechtserklärung. Verwendung und Quellenangabe (`CHANGES.md`, `NOTICE.md`) offen.
- languages.fandom.com und eurphon.info: nicht geprüft, keine Links vorhanden.
- Code, Tests und Konfiguration brauchen eine eigene Bestätigung.

## Quellen

- YIVO Alef-beys: https://www.yivo.org/yiddish-alphabet
- Wikipedia (en): https://en.wikipedia.org/wiki/Help:IPA/Yiddish, https://en.wikipedia.org/wiki/Niqqud
- Omniglot Jiddisch: https://www.omniglot.com/writing/yiddish.htm
- Omniglot Ladino: https://www.omniglot.com/writing/ladino.htm
- Omniglot Hebräisch: https://www.omniglot.com/writing/hebrew.htm
- Evidano, Ladino Solitreo: https://www.evidano.com/image-to-text/hebrew/ladino-solitreo-correspondence-and-records
