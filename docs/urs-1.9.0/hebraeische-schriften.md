# Entscheidungen: Hebräische Schrift (Jiddisch, Ladino und Judäo-Arabisch)

Stand: 03.12.2026. Gilt für Issue #202 und den Branch `doku-hebraeische-schriften`. Status je Eintrag: Entwurf, bestätigt oder Annahme.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| H1 | Erste Tabellen: Jiddisch (YIVO), Ladino und Judäo-Arabisch. Hebräisch (`he`), Judäo-Persisch und Bucharisch, Jüdisch-Aramäisch sowie Raschi und Solitreo folgen später. | Entwurf | 03.12.2026 |
| H2 | Version: 1.9.0, vom Nutzer genannt. | bestätigt | 03.12.2026 |
| H3 | Eingabeschema Jiddisch: YIVO-Romanisierung (Latein); Hebraismen siehe H6. | Annahme | 03.12.2026 |
| H4 | Eingabeschema Ladino: Latein-Orthographie von Aki Yerushalayim. | Annahme | 03.12.2026 |
| H5 | Eingabeschema Judäo-Arabisch: das Arabisch-Schema aus `docs/urs/arabisch/arabisch-schema.md` (DMG-Kürzel, Arabizi, Buckwalter als Variante). Die Ausgabe sind hebräische Buchstaben nach H22. | bestätigt (A8) | 03.12.2026 |
| H6 | Jiddisch, Hebraismen: Die Varianten, die nur in Wörtern hebräischer Herkunft vorkommen (בֿ ח כּ שׂ ת תּ), werden über Großbuchstaben eingegeben (`B H K W S T`), nach der Keyman-Tastatur „Yiddish Pasekh“ 2.0.3. Das Präfix `#` wird nicht verwendet. | bestätigt | 03.12.2026 |
| H7 | Jiddisch, stummes Alef: Am Wortanfang wird א automatisch vor `ay`, `ey`, `i`, `oy`, `u`, `uy` und `\u` eingefügt. Mitten im Wort wird es mit `A` eingegeben. Der Backslash unterdrückt es. | bestätigt (Backslash: Annahme) | 03.12.2026 |
| H8 | Jiddisch, Endformen (ך ם ן ף ץ): am Wortende automatisch. Manuell mit vorangestelltem `\`. Die isolierten Formen ץ und ך gibt es zusätzlich mit `C` und `X`. | bestätigt (Eingabe `\m`, `\n`, `\f` für ם ן ף: Annahme) | 03.12.2026 |
| H9 | Jiddisch, Vov: `u` ergibt ו. `\u` ergibt וּ (melupm vov), wenn ausdrücklich gebraucht. `uy` ergibt וּ + י. `u\y` ergibt ו + י. Abweichung von Keyman (dort `\U`). | bestätigt (Schreibung `uy` nicht gegen YIVO geprüft) | 03.12.2026 |
| H10 | Der Backslash ist in `translit-typer` generell der Trenner. | bestätigt | 03.12.2026 |
| H11 | Jiddisch, Ligaturen: `ey` ergibt ײ und `oy` ergibt ױ (U+05F2, U+05F1) als Standard. Der Backslash trennt sie in zwei Buchstaben. | bestätigt | 03.12.2026 |
| H12 | Jiddisch: Hiriq-Folgen (`yi` ייִ, `iy` יִי, `Ei` ײיִ, `Ui` ויִ, `II` יִ), Geresh und Maqqef (`-` nach einem jiddischen Buchstaben) sind nach Keyman 2.0.3 im Kernset. Anführungszeichen nicht. Zwei einzelne Yud brauchen `y\i` oder `i\y`. | bestätigt | 03.12.2026 |
| H13 | Jiddisch: Reduzierte Vokale (ə, l̩, n̩) und Allophone (ʎ, ŋ) stehen nur als Hinweiszeilen unter der Tabelle, nicht als Eingaben. | bestätigt | 03.12.2026 |
| H14 | Jiddisch, Abkürzungen wie bei Keyman: `c` = `ts` (צ), `j` = `ey` (ײ), `w` = `sh` (ש), `x` = `kh` (כ). | bestätigt | 03.12.2026 |
| H15 | Jiddisch, Geresh: `G` ergibt ׳ (U+05F3), ein zweites Geresh macht ein Gershayim (nach Keyman). | Annahme | 03.12.2026 |
| H16 | Ladino, Standard ist die Trennung nach Wikipedia (Aki Yerushalayim): `v` ב׳, `f` פ׳, `p` פ, `j` ז׳, `dj` ג׳, `ch` ג׳׳ (U+05F4). Die Omniglot-Schreibung (`f` פ, `ch` ג׳) ist eine Variante, die ein Button über dem Ausgabefeld umschaltet. Die vorhandenen Variantenbuttons im Code sind nicht gelesen. | bestätigt | 03.12.2026 |
| H17 | Ladino: Geresh (U+05F3) oder Rafe (U+05BF) ist eine weitere Variante, ebenfalls über einen Button über dem Ausgabefeld. Standard ist Geresh. | bestätigt (Standard Geresh: Annahme) | 03.12.2026 |
| H18 | Ladino, stummes Alef: automatisch am Wortanfang vor Vokalen und zwischen Vokalen. Ein `y` allein als Wort ergibt אי. Folgt dem `y` ein Vokal, ist es der Konsonant /j/, ohne Alef davor. Am Wortende ergibt `a` ein ה. | bestätigt | 03.12.2026 |
| H19 | Ladino, Hebraismen über Großbuchstaben (wie H6): `H` ח, `K` כ, `T` ת, `W` שׂ, `C` צ, `A` ע, `X` konsonantisches ה, `\u` וּ. Dagesch-Formen: `B` בּ, `P` פּ, `Q` כּ. | bestätigt (Dagesch-Formen: Annahme) | 03.12.2026 |
| H20 | Ladino: `h` (/x/) ergibt ח, `s·h` ergibt ס + ח. Das ד mit Rafe (ד׳, /ð/) gibt es nur in einer Variante, nicht im Standard. | bestätigt | 03.12.2026 |
| H21 | Ladino, Diphthonge: Die Entwürfe aus der Tabelle (siehe unten) sind übernommen. Die nicht belegten Diphthonge (`au`, `eu`, `ou`, `ai`, `ei`, `oi`, `uo`, `uu`) sind noch zu recherchieren. | Entwurf | 03.12.2026 |
| H22 | Judäo-Arabisch, Eingabe und Ausgabe: (1) Die Eingabe folgt dem Arabisch-Schema; jede Eingabe wird zuerst dem arabischen und von dort dem hebräischen Buchstaben zugeordnet. (2) Sechs Buchstaben tragen als Variante den oberen Punkt U+05C4 (Hebrew Mark Upper Dot): ת (ث), ד (ذ), כ ך (خ), צ ץ (ض), ט (ظ), ג (غ). (3) Endformen ך ם ן ף ץ stehen am Wortende automatisch, der Backslash erzwingt die normale oder die Endform. (4) Lange Vokale: `aa` ergibt א, `uu` ergibt ו, `ii` ergibt י; kurze Vokale ergeben nichts, einen Harakat-Schalter gibt es nicht; ein Vokal am Wortanfang ergibt א. (5) ء أ إ آ ergeben א, ة ergibt ה, ى ergibt י. (6) ال ergibt אל nach den Regeln E1 bis E6 des Arabisch-Schemas, ohne Ligatur ﭏ und ohne Schadda. (7) Die Buckwalter-Variante gilt über denselben Button wie bei Arabisch. (8) p, ch, v, g, zh und `#`-Ziffern haben keine Wirkung (nicht belegt). | Entwurf | 03.12.2026 |

## Jiddisch (YIVO): Zeichentabelle

Quellen: YIVO Alef-beys für Zeichen, Namen und Romanisierung; IPA aus Wikipedia, Help:IPA/Yiddish (Standard-Jiddisch, YIVO); Eingabe nach H6 bis H15. Alle Zeilen: Status Entwurf, Datum 03.12.2026.

| Zeichen | Name | Eingabe | IPA | Status |
|---|---|---|---|---|
| א | shtumer alef | automatisch am Wortanfang, sonst `A` (H7) | stumm | Entwurf, 03.12.2026 |
| אַ | pasekh alef | a | a | Entwurf, 03.12.2026 |
| אָ | komets alef | o | ɔ | Entwurf, 03.12.2026 |
| ב | beys | b | b | Entwurf, 03.12.2026 |
| בֿ | veys | B | v | Entwurf, 03.12.2026 |
| ג | giml | g | ɡ | Entwurf, 03.12.2026 |
| ד | daled | d | d | Entwurf, 03.12.2026 |
| ה | hey | h | h | Entwurf, 03.12.2026 |
| ו | vov | u | ʊ | Entwurf, 03.12.2026 |
| וּ | melupm vov | `\u` | ʊ | Entwurf, 03.12.2026 |
| ז | zayen | z | z | Entwurf, 03.12.2026 |
| ח | khes | H | χ | Entwurf, 03.12.2026 |
| ט | tes | t | t | Entwurf, 03.12.2026 |
| י | yud | y oder i | j / ɪ | Entwurf, 03.12.2026 |
| כּ | kof | K | k | Entwurf, 03.12.2026 |
| כ ך | khof / langer khof | kh, x (Endform automatisch) | χ | Entwurf, 03.12.2026 |
| ל | lamed | l | l | Entwurf, 03.12.2026 |
| מ ם | mem / shlos mem | m (Endform automatisch) | m | Entwurf, 03.12.2026 |
| נ ן | nun / langer nun | n (Endform automatisch) | n | Entwurf, 03.12.2026 |
| ס | samekh | s | s | Entwurf, 03.12.2026 |
| ע | ayen | e | ɛ | Entwurf, 03.12.2026 |
| פּ | pey | p | p | Entwurf, 03.12.2026 |
| פֿ ף | fey / langer fey | f (Endform automatisch) | f | Entwurf, 03.12.2026 |
| צ ץ | tsadek / langer tsadek | ts, c (Endform automatisch) | t͡s | Entwurf, 03.12.2026 |
| ק | kuf | k | k | Entwurf, 03.12.2026 |
| ר | reysh | r | r | Entwurf, 03.12.2026 |
| ש | shin | sh, w | ʃ | Entwurf, 03.12.2026 |
| שׂ | sin | W | s | Entwurf, 03.12.2026 |
| תּ | tof | T | t | Entwurf, 03.12.2026 |
| ת | sof | S | s | Entwurf, 03.12.2026 |

Isolierte und manuelle Endformen (H8):

| Zeichen | Eingabe | Status |
|---|---|---|
| ך | `X`, `\x`, `\kh` | Entwurf, 03.12.2026 |
| ץ | `C`, `\c`, `\ts` | Entwurf, 03.12.2026 |
| ם ן ף | `\m`, `\n`, `\f` | Annahme, 03.12.2026 |

Buchstabenfolgen und Zeichen:

| Zeichen | Eingabe | IPA | Status |
|---|---|---|---|
| וו | v | v | Entwurf, 03.12.2026 |
| ײַ | ay | aɪ | Entwurf, 03.12.2026 |
| ײ | ey, j | ɛɪ | Entwurf, 03.12.2026 |
| ױ | oy | ɔɪ | Entwurf, 03.12.2026 |
| וּי | uy | | Entwurf, 03.12.2026 |
| זש | zh | ʒ | Entwurf, 03.12.2026 |
| דזש | dzh | dʒ | Entwurf, 03.12.2026 |
| טש | tsh | tʃ | Entwurf, 03.12.2026 |
| ייִ | yi | | Entwurf, 03.12.2026 |
| יִי | iy | | Entwurf, 03.12.2026 |
| ײיִ | Ei | | Entwurf, 03.12.2026 |
| ויִ | Ui | | Entwurf, 03.12.2026 |
| יִ | II | | Entwurf, 03.12.2026 |
| ׳ | G | | Annahme, 03.12.2026 |
| ־ | `-` nach jiddischem Buchstaben | | Entwurf, 03.12.2026 |

Hinweis: Nach der Fußnote bei Wikipedia (Help:IPA/Yiddish) kommen בֿ, ח, כּ, שׂ, ת (ohne Dagesch) und תּ nur in Wörtern hebräischer Herkunft vor. Ihre Eingabe folgt H6.

Hinweiszeilen (H13, keine Eingaben): ə, l̩ und n̩ (reduzierte Vokale) sowie ʎ und ŋ (Allophone) kommen in der Aussprache vor, haben aber keinen eigenen Buchstaben.

## Ladino: Zeichentabelle

Quellen: Wikipedia „Judaeo-Spanish“ (Tabelle der hebräischen Orthographie, Aki Yerushalayim) für den Standard nach H16; Library of Congress, Ladino Romanization Table 2025, für Beispielwörter; Omniglot Ladino für die Variante und den Beispieltext; Evidano (Psalm 18, Wien 1852) zur Gegenprüfung. Das Zeichendiagramm bei Omniglot ist ein Bild und wurde nicht gelesen. Eingabe nach H4 und H16 bis H20. Spracheigene Wörter hier; Hebraismen siehe nächste Tabelle.

| Eingabe | Zeichen | IPA | Status |
|---|---|---|---|
| a | א (am Wortende ה) | a | Entwurf, 03.12.2026 |
| b | ב | b | Entwurf, 03.12.2026 |
| v | ב׳ (Variante: Rafe בֿ) | v | Entwurf, 03.12.2026 |
| d | ד | d | Entwurf, 03.12.2026 |
| d mit Rafe (nur Variante) | ד׳ | ð | Entwurf, 03.12.2026 |
| dj | ג׳ | dʒ | Entwurf, 03.12.2026 |
| ch | ג׳׳ (Omniglot-Variante: ג׳) | tʃ | Entwurf, 03.12.2026 |
| e, i | י (vor Wortanfangsvokal mit stummem Alef) | e, i | Entwurf, 03.12.2026 |
| f | פ׳ (Omniglot-Variante: פ) | f | Entwurf, 03.12.2026 |
| g | ג | g | Entwurf, 03.12.2026 |
| h | ח | x | Entwurf, 03.12.2026 |
| s·h | ס + ח | sx | Entwurf, 03.12.2026 |
| j | ז׳ | ʒ | Entwurf, 03.12.2026 |
| k | ק | k | Entwurf, 03.12.2026 |
| l | ל | l | Entwurf, 03.12.2026 |
| m | מ ם | m | Entwurf, 03.12.2026 |
| n | נ ן | n | Entwurf, 03.12.2026 |
| ny vor י | ני | ɲ | Entwurf, 03.12.2026 |
| ny sonst | ניי | ɲ | Entwurf, 03.12.2026 |
| o, u | ו | o, u | Entwurf, 03.12.2026 |
| p | פ | p | Entwurf, 03.12.2026 |
| r | ר | ɾ | Entwurf, 03.12.2026 |
| s | ס | s | Entwurf, 03.12.2026 |
| sh | ש | ʃ | Entwurf, 03.12.2026 |
| t | ט | t | Entwurf, 03.12.2026 |
| z | ז | z | Entwurf, 03.12.2026 |
| y allein als Wort | אי | i | Entwurf, 03.12.2026 |
| y vor Vokal | י vor Vorderzungenvokal, sonst יי | j | Entwurf, 03.12.2026 |

Hebraismen (H19):

| Eingabe | Zeichen | IPA | Status |
|---|---|---|---|
| H | ח | ħ | Entwurf, 03.12.2026 |
| K | כ | x | Entwurf, 03.12.2026 |
| T | ת | t | Entwurf, 03.12.2026 |
| W | שׂ | s | Entwurf, 03.12.2026 |
| C | צ | t͡s | Entwurf, 03.12.2026 |
| A | ע | stumm | Entwurf, 03.12.2026 |
| X | ה (konsonantisch) | h | Entwurf, 03.12.2026 |
| `\u` | וּ | u | Entwurf, 03.12.2026 |
| B | בּ | b | Annahme, 03.12.2026 |
| P | פּ | p | Annahme, 03.12.2026 |
| Q | כּ | k | Annahme, 03.12.2026 |

Diphthonge und Glides (H21). Quelle für die belegten Zeilen: Library of Congress, Ladino Romanization Table 2025; die Konsonanten stehen ohne Vokalzeichen.

| Eingabe | Zeichen | Beleg | Status |
|---|---|---|---|
| ay | איי | LoC: ṭramvay | Entwurf, 03.12.2026 |
| ey | יי | LoC: rey | Entwurf, 03.12.2026 |
| oy | ויי | LoC: boy | Entwurf, 03.12.2026 |
| uy | וּיי | LoC: muy | Entwurf, 03.12.2026 |
| ue, we | ואי (am Wortanfang mit ג davor) | LoC: mwes, gwerṭah | Entwurf, 03.12.2026 |
| ui, wi | ואי | LoC: swivar | Entwurf, 03.12.2026 |
| ye, yi | יי | LoC: yevar, dyes | Entwurf, 03.12.2026 |
| yo, yu | ייו | LoC: yo | Entwurf, 03.12.2026 |
| ie | יי | Evidano, Psalm 18 | Entwurf, 03.12.2026 |
| ya | ייא | aus der Regel bei Wikipedia abgeleitet | Annahme, 03.12.2026 |
| ia, io | יא, ייו | abgeleitet; io nach Evidano | Annahme, 03.12.2026 |
| ua | וא | abgeleitet aus LoC: agwah | Annahme, 03.12.2026 |

Vermerk (H21): Nicht belegt und noch zu recherchieren sind `au`, `eu`, `ou`, `ai`, `ei`, `oi`, `uo` und `uu`. Widerspruch bei `ey`: Omniglot nennt א plus י, die LoC יי; die Tabelle folgt der LoC. Die Schreibungen von `e` und `i`, von `o` und `u` sind mehrdeutig (beide י oder ו); die Rückumsetzung ist daher nicht eindeutig.

## Judäo-Arabisch: Zeichentabelle

Quellen: Tabelle der LMU München (klassisches Judäo-Arabisch), Omniglot Judeo-Arabic und Wikipedia „Judeo-Arabic“ für die Zuordnung; Kapitel „Writing Judaeo-Arabic“ (De Gruyter). Die Spalte „Eingabe“ nennt die Kürzel des Arabisch-Schemas (`docs/urs/arabisch/arabisch-schema.md`, A8) nach H22. Die Spalte „IPA“ stammt nicht aus den Quellen, sondern ist nach Standardarabisch ergänzt (Annahme). Eine Standardisierung der Zeichen und Zuordnungen gab es nie. Langvokale werden nach Omniglot mit alef, waw oder yod geschrieben. Für Laute, die das Hebräische nicht hat, tragen sechs hebräische Buchstaben (ת ד כ צ ט ג) eine Variante mit oberem Punkt (U+05C4). Alle Zeilen: Status Entwurf, Datum 03.12.2026.

| Arabisch | Hebräisch | Eingabe | IPA (Annahme) | Status |
|---|---|---|---|---|
| ا | א | `aa`, am Wortanfang `a` | ʔ / aː | Entwurf, 03.12.2026 |
| ب | ב | `b` | b | Entwurf, 03.12.2026 |
| ت | ת | `t` | t | Entwurf, 03.12.2026 |
| ث | ת + oberer Punkt | `th` | θ | Entwurf, 03.12.2026 |
| ج | ג (nach LMU, Omniglot und Wikipedia ohne Punkt, siehe Fragen) | `j` | d͡ʒ | Entwurf, 03.12.2026 |
| ح | ח | `H`, `7` | ħ | Entwurf, 03.12.2026 |
| خ | כ ך + oberer Punkt | `kh`, `5`, `7'` | x | Entwurf, 03.12.2026 |
| د | ד | `d` | d | Entwurf, 03.12.2026 |
| ذ | ד + oberer Punkt | `dh` | ð | Entwurf, 03.12.2026 |
| ر | ר | `r` | r | Entwurf, 03.12.2026 |
| ز | ז | `z` | z | Entwurf, 03.12.2026 |
| س | ס | `s` | s | Entwurf, 03.12.2026 |
| ش | ש | `sh` | ʃ | Entwurf, 03.12.2026 |
| ص | צ ץ | `S`, `9` | sˤ | Entwurf, 03.12.2026 |
| ض | צ ץ + oberer Punkt | `D`, `9'` | dˤ | Entwurf, 03.12.2026 |
| ط | ט | `T`, `6` | tˤ | Entwurf, 03.12.2026 |
| ظ | ט + oberer Punkt | `Z`, `6'` | ðˤ | Entwurf, 03.12.2026 |
| ع | ע | `E`, `3` | ʕ | Entwurf, 03.12.2026 |
| غ | ג + oberer Punkt | `gh`, `3'` | ɣ | Entwurf, 03.12.2026 |
| ف | פ ף | `f` | f | Entwurf, 03.12.2026 |
| ق | ק | `q` | q | Entwurf, 03.12.2026 |
| ك | כ ך | `k` | k | Entwurf, 03.12.2026 |
| ل | ל | `l` | l | Entwurf, 03.12.2026 |
| م | מ ם | `m` | m | Entwurf, 03.12.2026 |
| ن | נ ן | `n` | n | Entwurf, 03.12.2026 |
| ه | ה | `h` | h | Entwurf, 03.12.2026 |
| و | ו | `w`, lang `uu` | w / uː | Entwurf, 03.12.2026 |
| ي | י | `y`, lang `ii` | j / iː | Entwurf, 03.12.2026 |
| ء أ إ آ | א | `'`, `2` | ʔ | Entwurf, 03.12.2026 |
| ة | ה | `at` am Wortende | a(t) | Entwurf, 03.12.2026 |
| ى | י (nach der Studie zur Umschrift die häufigste Form, א kommt vor) | `á`, `Y` | aː | Entwurf, 03.12.2026 |
| ال | אל (ohne Ligatur ﭏ, ohne Schadda) | `al-` und Sonnenbuchstaben nach E1 bis E6 | al | Entwurf, 03.12.2026 |

## Offene Fragen

- Ladino-Diagramm: Omniglot bietet es als Bild und als Excel-Download an. Gegen die Tabelle oben prüfen.
- Ladino, nicht belegte Diphthonge (`au`, `eu`, `ou`, `ai`, `ei`, `oi`, `uo`, `uu`): recherchieren (H21).
- Ladino, Endformen (ך ם ן ף ץ): noch nicht entschieden, ob wie bei Jiddisch automatisch.
- Ladino, seltene Zeichen (`ö`, `ü`, `'h`, `x`, `rr`, `ts`): nicht im Kern, noch nicht entschieden.
- Ladino, Dagesch-Eingabe `B`, `P`, `Q` (H19): Annahme.
- Ladino, Variantenbuttons (H16, H17, H20): Verhalten festgelegt, Umsetzung im Code nicht gelesen.
- Jiddisch, Schreibung `uy` (וּי) und Hiriq-Folgen: nicht gegen YIVO geprüft, nur nach Keyman und Nutzerentscheidung.
- Jiddisch, Backslash als Unterdrücker des stummen Alefs (H7) und Eingabe `\m`, `\n`, `\f` (H8): Annahme, noch nicht bestätigt.
- Jiddisch, Geresh `G` und Gershayim (H15): Annahme.
- Jiddisch, Keyman-Vorlage: Die Lizenz der Tastatur ist nicht geprüft; nur die Zuordnungen dienen als Vorlage.
- Unicode: Punktierungszeichen sind Kombinationszeichen (U+05B7, U+05B8, U+05BC, U+05BF, U+05C2). `convertCmap` normalisiert mit NFC. Wirkung auf die Ligaturen U+05F0 bis U+05F2 nicht geprüft (Code zu Jiddisch nicht gelesen). Dasselbe gilt für den oberen Punkt U+05C4 bei Judäo-Arabisch.
- Beispieltexte: Omniglot hat für beide Sprachen Artikel 1 der Menschenrechtserklärung. Verwendung und Quellenangabe (`CHANGES.md`, `NOTICE.md`) offen.
- languages.fandom.com und eurphon.info: nicht geprüft, keine Links vorhanden.
- Judäo-Arabisch, Punkt bei ג: Die LMU-Tabelle, Omniglot und Wikipedia ordnen ג dem ج und das gepunktete ג dem غ zu; das Kapitel „Writing Judaeo-Arabic“ sieht für die spätere Orthographie den Punkt bei ج. Die Quellen widersprechen sich; die Tabelle folgt der Mehrheit.
- Judäo-Arabisch, Zeichen des oberen Punkts: Omniglot und Wikipedia benutzen U+05C4, die LMU-Tabelle U+0597. Der Entwurf nimmt U+05C4. Omniglot nennt außerdem Varianten (חׄ für خ, זׄ für ظ, עׄ oder רׄ für غ).
- Judäo-Arabisch, Alif maqsura ى: י oder א. Der Entwurf wählt י; ein Weg zur Eingabe von א ist nicht festgelegt.
- Judäo-Arabisch, Zusatzzeichen `p`, `ch`, `v`, `g`, `zh` und `#`-Ziffern: keine hebräische Schreibung belegt, ohne Wirkung.
- Judäo-Arabisch, ה mit oberem Punkt: Eine Studie zur automatischen Umschrift zählt ה unter den Buchstaben mit Punkt; der zugehörige arabische Buchstabe ist nicht belegt und nicht aufgenommen.
- Judäo-Arabisch, Rückumsetzung nach Arabisch ist nicht eindeutig (zum Beispiel י für ي oder ى); der Gebrauch ist nicht normiert.
- Code, Tests und Konfiguration brauchen eine eigene Bestätigung.

## Quellen

- YIVO Alef-beys: https://www.yivo.org/yiddish-alphabet
- Wikipedia (en): https://en.wikipedia.org/wiki/Help:IPA/Yiddish, https://en.wikipedia.org/wiki/Niqqud, https://en.wikipedia.org/wiki/Judaeo-Spanish, https://en.wikipedia.org/wiki/Judeo-Arabic_languages
- Keyman, Yiddish Pasekh Keyboard Help 2.0.3: https://help.keyman.com/keyboard/yiddish_pasekh/2.0.3/yiddish_pasekh
- Omniglot Jiddisch: https://www.omniglot.com/writing/yiddish.htm
- Omniglot Ladino: https://www.omniglot.com/writing/ladino.htm
- Library of Congress, Ladino Romanization Table 2025: https://www.loc.gov/catdir/cpso/romanization/ladino.pdf
- Omniglot Hebräisch: https://www.omniglot.com/writing/hebrew.htm
- Omniglot Judeo-Arabic: https://www.omniglot.com/writing/judeo-arabic.htm
- LMU München, Arabic in Hebrew Letters: https://www.worldphilology.gwi.uni-muenchen.de/en/arabic-in-hebrew-letters-an-introduction-to-judaeo-arabic/3/
- Writing Judaeo-Arabic (De Gruyter, Open Access): https://www.degruyterbrill.com/document/doi/10.1515/9783110639063-003/pdf?licenseType=open-access
- Transliteration of Judeo-Arabic Texts into Arabic Script (ACL, WANLP 2020): https://aclanthology.org/2020.wanlp-1.8.pdf
- A Tale of Two Scripts: Transliteration and Post-Correction for Judeo-Arabic (arXiv): https://arxiv.org/html/2507.04746v1
- Evidano, Ladino Solitreo: https://www.evidano.com/image-to-text/hebrew/ladino-solitreo-correspondence-and-records
