# Selkupisch (`sel`): Überarbeitung (Runde 3)

Stand: 30.11.2026 | Status: Entwurf (S5 und S7 bestätigt)

Auftrag des Nutzers am 30.11.2026: Runde 3 ist Selkupisch (`sel`). Damit ist die in `TODO-1.8.2.md` offene „erste Region“ für Runde 3 ersetzt (Status: bestätigt durch den Auftrag; ob weitere Schriften der Region folgen, ist offen, siehe S8).

Quellen:
- Wikipedia ru, Selkupische Schrift: https://ru.wikipedia.org/wiki/Селькупская_письменность
- Wikipedia ru, Selkupische Sprachen: https://ru.wikipedia.org/wiki/Селькупский_язык
- Wikipedia en, Selkup languages: https://en.wikipedia.org/wiki/Selkup_languages
- Wikipedia en, Northern Selkup: https://en.wikipedia.org/wiki/Northern_Selkup
- Wikipedia de: https://de.wikipedia.org/wiki/Selkupische_Sprache
- Omniglot: https://omniglot.com/writing/selkup.htm
- Endangered Languages of Siberia: https://lingsib.iea.ras.ru/en/languages/selkup.shtml
- Oxford Guide to the Uralic Languages, Kapitel 38 „Selkup“ (2022)

## Entscheidungen

- S5 (bestätigt am 30.11.2026): ң entfällt. `ng` und `ñ` ergeben ӈ (wie bei `yrk`, `kca`, `mns` und `eve`). Beleg: Das Taz-Alphabet enthält ӈ, kein ң (Wikipedia ru, Wikipedia en Northern Selkup). ң kommt nur im Narym-Vorschlag von 1993 vor, der sich laut Wikipedia ru nicht durchgesetzt hat.
- S7 (bestätigt am 30.11.2026): Nordselkupisch (Taz) und Südselkupisch werden unterschieden. Ob als zwei Schemata oder als Varianten einer Schrift: S13.

## Ausgangslage (gelesen am 30.11.2026)

`sel` steht in `src/33a-cyrillic-v65.js` (Blob-SHA 5ba382b594b67e70f64a4ff384c93b082e7505e3, `main` 37e4c418). Die Zeile ist das allgemeine Kyrillisch-Grundschema mit vier Sonderzeichen: `ng` ergibt ң, `ñ` ergibt ӈ, `oe` und `ö` ergeben ӧ.

Der Varianten-Mechanismus: `src/47l-variants.js` (Blob-SHA 63a36e95bc538908349979cd0f225439a9182aff) liest `variants` je Schema, der erste Eintrag ist der Standard. Der Umbau auf `variantOf` ist in `TODO-1.8.5.md` geplant (D7, D10) und nicht umgesetzt.

Nicht gelesen: Hinweistext, Beispiele, Schriftart, `tests/golden.json` und `tests/property.test.js` (jeweils für `sel`), die Omniglot-Alphabettabelle (Excel-Datei auf der Seite).

## Recherche: Alphabete (Stand 30.11.2026)

Nordselkupisch (Taz), heutige Schriftsprache, 41 Buchstabenpaare (Wikipedia ru): А Ӓ Б В Г Д Е Ә Ё Ж З И І Й К Ӄ Л М Н Ӈ О Ө Ӧ П Р С Т У Ӱ Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я. Lange Vokale werden mit Makron geschrieben. Б, Г, Д, Ж, З, Ф, Х, Ц, Щ und Ъ kommen nur in russischen Lehnwörtern vor.

Entwicklung im Taz-Alphabet (Wikipedia ru): Das Alphabet von 1937 wurde später geändert; das Wörterbuch der 1980er hat ө, ӱ, ӄ und ӈ; ӧ und ә kamen später dazu; ӓ und і seit Anfang der 2000er (Lehrbuch Kuznecova u. a. 2002).

Südselkupische Alphabete (Wikipedia ru): Schoschkupisch (Mittelob, seit 1999: zusätzlich Ӷ, Ҷ, И̇ und Ӭ; kein Ә, Ө, І), Narym (Stand Ende 2010er), Ket (Alatalo 1998: ӓ, Ӷ, Ҷ, ӑ und Akut auf д, л, н, т; kein Ә, Ө) und Tjujkum (2023). Der Schwa-Laut steht im Ket bei ӑ (Lesart der Tabelle, nicht ausdrücklich belegt).

## Befunde (nur gemeldet, B4: nichts wird ohne Auftrag geändert)

- F1: `ng` ergibt bei `sel` ң, bei `yrk`, `kca`, `mns` und `eve` ӈ; `ñ` ergibt bei `sel` ӈ. Beleg für ң fehlt (siehe S5).
- F2: Der Omniglot-Beispieltext nutzt ӄ, ө, ә und ӱ; diese fehlen in `sel`. Sie stehen im Taz-Alphabet (Wikipedia ru).
- F3: ӧ und ө stehen im Taz-Alphabet getrennt (Wikipedia ru).
- F4 (geklärt): 1937 und 1980er sind zwei verschiedene Alphabete; das von 1937 wurde später geändert (Wikipedia ru, Endangered Languages of Siberia). Kein Quellenwiderspruch.
- F5: Grundlage der Schriftsprache ist der Taz-Dialekt (Nordselkupisch).
- F6: Die Buchstaben ӓ und і fehlen in `sel`.

## Annahmen (Status: Annahme)

- S1: Grundlage des Nordschemas ist der Taz-Dialekt, heutiger Standard (Wikipedia ru).
- S3: ӄ, ө, ә und ӱ werden ergänzt.
- S4: Die Zeichenliste kommt aus Wikipedia ru; Omniglot dient als Gegenprobe (Alphabettabelle dort nicht gelesen).

## Fragen (offen)

- S6: Eingaben für ӄ, ө, ә, ӱ (Vorschlag, Annahme: `q`, `ə`, `ü` und `ue`; ө siehe S10).
- S8: Soll die Runde weitere Schriften der Region umfassen?
- S9: ӓ und і aufnehmen? Eingaben offen (zum Beispiel `ä` und `ae` für ӓ; `i_` oder `ï` für і; in `tof` ergibt `ï` schon і).
- S10: Konflikt ӧ und ө: Bleibt `ö` und `oe` bei ӧ und bekommt ө eine eigene Eingabe (zum Beispiel `o_`)? Oder ergibt `ö` ө (wie bei `eve`, `dlg`, `tof`)?
- S11: Quelle: Wikipedia ru als Hauptquelle, Omniglot als Gegenprobe?
- S12: Makron für lange Vokale wie bei `evn` und `eve` (Verdoppelung, kombinierendes U+0304)?
- S13: Nord und Süd als zwei Schemata jetzt und Varianten-Schalter später (Vorschlag, Annahme), oder Süd erst nach Version 1.8.5? Ein Umbau zu Varianten von `sel` gehört dann nach `TODO-1.8.5.md`.
- S14: Welche Südvariante zuerst (Annahme: Schoschkupisch 1999 oder Ket 1998)? Die ID des Südschemas ist offen (nicht auf Existenz geprüft).
