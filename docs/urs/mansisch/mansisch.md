# Mansisch (mns)

Datum: 2026-12-11. Status: Entwurf. Issue: #407 (Teil von #386); Code: #565. Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: mansisch-zeichenliste.md. Fragen: mansisch-fragen.md.

Grundlage: Wikipedia (en), Mansi alphabets (Modern alphabet, Correspondence chart); Omniglot als Ausschnitt (siehe Quellen). Die Eingabe wurde am 2026-12-13 in vier Blöcken durchgesprochen. Was die Zeichenliste als bestätigt führt, ist bestätigt; der Rest ist Entwurf.

Gelesen am 2026-12-11: `mns` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat Tasten für `ng`/`ñ` (Ӈ), die Längenformen mit Unterstrich (`a_`, `e_`, `i_`, `o_`, `u_`, `y_`, `eh_`, `yu_`, `ya_`, `yo_`) und mit Makron-Zeichen (ā, ē, ī, ō, ū) sowie die Buchstaben des russischen Alphabets. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-13: Entwurf. Alle 44 Zeilen der Zeichenliste sind bestätigt (2026-12-13), ebenso MNS1, MNS3 (Beispiele) und MNS5 bis MNS8. MNS2 und MNS4 sind Annahme. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MNS1 | Welche Eingabe gilt? | Lange Vokale nur durch Doppelschreibung: `aa`, `ee`, `yoo`, `ii`, `oo`, `uu`, `yy`, `eeh`, `yuu`, `yaa` (Tabelle in mansisch-zeichenliste.md). Unterstrich und Makron-Zeichen entfallen. Alle übrigen Zuordnungen stehen in der Zeichenliste. Der Code (`mns`) ist noch nicht angepasst (#565). | bestätigt (2026-12-13) für die langen Vokale; übrige Eingabe laut Status der Zeichenliste |
| MNS2 | Welche Zeichen stehen in der Zeichenliste? | Die 44 Buchstaben der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| MNS3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert (nach 1937 galt Нг als Buchstabe, Muster Tschetschenisch T7 und T8). Beispiele: `n\g` (н+г statt Ӈ), `a\a`, `e\e`, `i\i`, `o\o`, `u\u` (Doppelung statt langem Vokal), `yo\o`, `yu\u`, `ya\a` (ё+о, ю+у, я+а statt langem Vokal), `e\eh` (е+э statt э̄), `y\a` (ы+а statt я), `a\y` (ы nach Vokal), `y\eh` (ы+э statt ех), `j\eh` (й+э statt ех), `s\h` (с+х statt ш nach `sh`-Folge, falls `h` х ergibt), `z\h` (з+х statt ж), `k\h` (к+х statt х), `c\h` (ц+х statt ч), `sh\ch` (ш+ч statt щ), `e\h` (е+х statt э), `ee\h` (е̄+х statt э̄), `'\'` (ь+ь statt ъ, bei Eingabe mit Apostroph). Zwei ь hintereinander: der Trenner steht zwischen den beiden Backticks. | Prinzip Annahme (2026-12-11); Beispiele bestätigt (2026-12-13); `e\h`, `ee\h`, `'\'` bestätigt (2026-12-13) |
| MNS4 | Welche Schriften? | Nur Kyrillisch (seit 1937). Die Lateinschrift von 1931 bis 1937 ist nicht Teil dieser URS | Annahme (2026-12-11) |
| MNS5 | E-Regel | `e` ergibt е, `ee` ergibt е̄, `eh` ergibt э, `eeh` ergibt э̄, jeweils an jeder Stelle im Wort, ohne Kontextregel. `ye`, `yee` und `je` sind Varianten für е und е̄. Grundlage ist die Orthografie (Gerasimova, Dinislamova): Е steht für [э], nach л, н, с, т zusätzlich für Weichheit, am Wortanfang und nach Vokal für [йэ]; Э ist selten und steht meist am Wortende. Ersetzt die Fassung vom 2026-12-13 (`e` ergibt э am Wortanfang und nach Vokal, Vorbild Russisch und Awarisch AV8) | bestätigt (2026-12-13), ersetzt die frühere Fassung vom selben Tag |
| MNS6 | y-Kontextregel | `y` ergibt й, wenn ein Vokalbuchstabe direkt davor oder danach steht, sonst ы. `ya`, `yu`, `yo`, `ye` ergeben я, ю, ё, е (die längere Folge gewinnt), `yy` ergibt ы̄. `j` ergibt й. Vorbild: Gagausisch (CHANGES.md, 1.8.5) | bestätigt (2026-12-13) |
| MNS7 | Ъ und Ь | Ъ über zwei Backticks (U+0060 U+0060) oder zwei Apostrophe (U+0027 U+0027), Ь über einen Backtick (U+0060) oder einen Apostroph (U+0027). `"` entfällt für Mansisch. Ersetzt die Fassung vom 2026-12-13 (nur Backticks; `"` und `'` entfallen) | bestätigt (2026-12-13), Apostrophe: Nutzeränderung in der Zeichenliste (2026-12-13), ersetzt die frühere Fassung vom selben Tag |
| MNS8 | j plus Vokal | `ja`, `ju`, `jo`, `je` ergeben я, ю, ё, е als Variante neben `ya`, `yu`, `yo`, `ye`. Der Code ist dazu nicht gelesen | bestätigt (2026-12-13) als Variante |

## Hinweise

- In der Entsprechungstabelle der Wikipedia stehen Ль, Нь und Ть in Klammern als Entsprechung der lateinischen ļ, Ņ und Ţ. Sie sind nicht Teil der 44 Buchstaben und stehen nicht in der Zeichenliste.
- Die Tabelle gibt IPA für Buchstabenpaare in einer Zelle (zum Beispiel Е е und Е̄ е̄: /e/ und /je/). Die Zeichenliste übernimmt die Angaben der Quelle je Zeile.
- Die Spalte "Latein" der Zeichenliste folgt der Entsprechungstabelle der Wikipedia (Lateinschrift von 1931 bis 1937, nur als Zuordnung, MNS4). Bei Б zeigt die Quelle "В в" (Tippfehler), angenommen B b. Ж, Ш, Ъ, Ь und Ы̄ haben dort keine Entsprechung ("-").
- Laut Omniglot (Ausschnitt, gelesen 2026-12-13) stehen б, д, ж, з, ф, ч und щ nur in Namen und Lehnwörtern. Die Zeichenliste führt sie weiter.
- `sch` ergibt kein щ mehr (Issue #562, alle kyrillischen Schriften); щ nur über `shch`.
- щ steht in der heutigen Schreibung auch für [ś] vor palatalisierten Konsonanten, als Variante zu сь (zum Beispiel ма̄ньщи neben ма̄ньси). Die Orthografie empfiehlt сь. Die Zeichenliste führt щ über `shch`.
- Die Orthografie schreibt "Schule" als ӣскола; das Beispiel школа (Zeile 33) folgt dem Selbstlerner des Mansischen (ZL-B4).
- Weichheit von л, н, с, т: Im Mansi zeigt der folgende Vokalbuchstabe (я, ю, ё, е, и, ь und die langen Formen) die Weichheit an. Eine eigene Eingabe wie `ie` ist nicht nötig (Regelwerk der Orthografie, Ausschnitt gelesen 2026-12-13).

## Offene Punkte

- Code anpassen: Issue #565 (Tests und Hilfeseite nicht gelesen).
- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele: Alle Zeilen haben einen Beleg; Zeile 32 (Ч) hat nur ein Wort (ZL-B10 verlangt zwei bis drei).
- Die y-Kontextregel (MNS6) passt in keinen der acht Regeltypen (HS-W6); ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/`.
- Frage F2 in `mansisch-fragen.md` (F1 beantwortet).
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "mansisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #407 und #565: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Mansi alphabets: https://en.wikipedia.org/wiki/Mansi_alphabet | vollständig (mit Auslassungen der Seite) |
| Omniglot: https://www.omniglot.com/writing/mansi.htm | Ausschnitt (Text, Hinweise, Beispieltext; Buchstabentabelle nicht abgerufen), 2026-12-13 |
| Regelwerk der mansischen Orthografie (Gerasimova, Dinislamova): https://ouipiir.ru/sites/default/files/%D0%9F%D1%80%D0%B0%D0%B2%D0%B8%D0%BB%D0%B0%20%D0%BE%D1%80%D1%84%D0%BE%D0%B3%20%D0%BC%D0%B0%D0%BD%D1%81%D0%B8%20%D1%8F%D0%B7%20-%20%D0%93%D0%B5%D1%80%D0%B0%D1%81%D0%B8%D0%BC%D0%BE%D0%B2%D0%B0%20%D0%94%D0%B8%D0%BD%D0%B8%D1%81%D0%BB%D0%B0%D0%BC%D0%BE%D0%B2%D0%B0.pdf | Ausschnitt (Abschnitte zu Е, Ē, Э, Э̄, Ё, Я und zur Weichheit; Beispielwörter zu Ъ, Ы̄, Ю̄, Д, Щ und Я̄), 2026-12-13 |
| Fandom: https://languages.fandom.com/wiki/Mansi | nicht gelesen (Abruf am 2026-12-13 ohne Mansi-Inhalt) |
| KNAB/ISO 9 | nicht gelesen |
| EURPhon: https://eurphon.info/ | nicht gelesen (Abruf am 2026-12-13 nur Startseite) |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
