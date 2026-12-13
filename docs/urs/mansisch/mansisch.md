# Mansisch (mns)

Datum: 2026-12-11. Status: Entwurf. Issue: #407 (Teil von #386); Code: #565. Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: mansisch-zeichenliste.md. Fragen: mansisch-fragen.md.

Grundlage: Wikipedia (en), Mansi alphabets (Modern alphabet, Correspondence chart); Omniglot als Ausschnitt (siehe Quellen). Die Eingabe wurde am 2026-12-13 in vier Blöcken durchgesprochen. Was die Zeichenliste als bestätigt führt, ist bestätigt; der Rest ist Entwurf.

Gelesen am 2026-12-11: `mns` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508) hat Tasten für `ng`/`ñ` (Ӈ), die Längenformen mit Unterstrich (`a_`, `e_`, `i_`, `o_`, `u_`, `y_`, `eh_`, `yu_`, `ya_`, `yo_`) und mit Makron-Zeichen (ā, ē, ī, ō, ū) sowie die Buchstaben des russischen Alphabets. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-13: Entwurf. MNS1, MNS3 (Beispiele), MNS5 bis MNS8 und die Zeilen der Zeichenliste mit Status "bestätigt" sind bestätigt (2026-12-13). Alle übrigen Einträge sind Annahme oder Entwurf. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MNS1 | Welche Eingabe gilt? | Lange Vokale nur durch Doppelschreibung: `aa`, `ee`, `yoo`, `ii`, `oo`, `uu`, `yy`, `eeh`, `yuu`, `yaa` (Tabelle in mansisch-zeichenliste.md). Unterstrich und Makron-Zeichen entfallen. Alle übrigen Zuordnungen stehen in der Zeichenliste. Der Code (`mns`) ist noch nicht angepasst (#565). | bestätigt (2026-12-13) für die langen Vokale; übrige Eingabe laut Status der Zeichenliste |
| MNS2 | Welche Zeichen stehen in der Zeichenliste? | Die 44 Buchstaben der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| MNS3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert (nach 1937 galt Нг als Buchstabe, Muster Tschetschenisch T7 und T8). Beispiele: `n\g` (н+г statt Ӈ), `a\a`, `e\e`, `i\i`, `o\o`, `u\u` (Doppelung statt langem Vokal), `yo\o`, `yu\u`, `ya\a` (ё+о, ю+у, я+а statt langem Vokal), `e\eh` (е+э statt э̄), `y\a` (ы+а statt я), `a\y` (ы nach Vokal), `s\h` (с+х statt ш nach `sh`-Folge, falls `h` х ergibt). Zwei ь hintereinander: der Trenner steht zwischen den beiden Backticks. | Prinzip Annahme (2026-12-11); Beispiele bestätigt (2026-12-13) |
| MNS4 | Welche Schriften? | Nur Kyrillisch (seit 1937). Die Lateinschrift von 1931 bis 1937 ist nicht Teil dieser URS | Annahme (2026-12-11) |
| MNS5 | E-Regel | `e` ergibt э am Wortanfang und nach einem Vokal, sonst е; `ee` ergibt entsprechend э̄ und е̄. `ye` und `yee` ergeben immer е und е̄, `eh` und `eeh` immer э und э̄. Wortanfang wie Awarisch AV8: Zeilenanfang und nach Leerzeichen, Ziffern, Bindestrich und Satzzeichen, auch nach `"`; nach `'`, Backtick und `\` ist kein Wortanfang. Vorbild: Russisch (`src/41-context.js`, Ausschnitt gelesen) und Awarisch AV8 | bestätigt (2026-12-13) |
| MNS6 | y-Kontextregel | `y` ergibt й, wenn ein Vokalbuchstabe direkt davor oder danach steht, sonst ы. `ya`, `yu`, `yo`, `ye` ergeben я, ю, ё, е (die längere Folge gewinnt), `yy` ergibt ы̄. `j` ergibt й. Vorbild: Gagausisch (CHANGES.md, 1.8.5) | bestätigt (2026-12-13) |
| MNS7 | Ъ und Ь | Ъ über zwei Backticks (U+0060 U+0060), Ь über einen Backtick (U+0060). `"` und `'` entfallen für Mansisch | bestätigt (2026-12-13) |
| MNS8 | j plus Vokal | `ja`, `ju`, `jo`, `je` ergeben я, ю, ё, е als Variante neben `ya`, `yu`, `yo`, `ye`. Der Code ist dazu nicht gelesen | bestätigt (2026-12-13) als Variante |

## Hinweise

- In der Entsprechungstabelle der Wikipedia stehen Ль, Нь und Ть in Klammern als Entsprechung der lateinischen ļ, Ņ und Ţ. Sie sind nicht Teil der 44 Buchstaben und stehen nicht in der Zeichenliste.
- Die Tabelle gibt IPA für Buchstabenpaare in einer Zelle (zum Beispiel Е е und Е̄ е̄: /e/ und /je/). Die Zeichenliste übernimmt die Angaben der Quelle je Zeile.
- Die Spalte "Latein" der Zeichenliste entfällt (Abweichung von Z1): Es wurde keine Latein-Quelle für die Eingabe festgelegt.
- Laut Omniglot (Ausschnitt, gelesen 2026-12-13) stehen б, д, ж, з, ф, ч und щ nur in Namen und Lehnwörtern. Die Zeichenliste führt sie weiter.
- `sch` ergibt kein щ mehr (Issue #562, alle kyrillischen Schriften); щ nur über `shch`.

## Offene Punkte

- Code anpassen: Issue #565 (Tests und Hilfeseite nicht gelesen).
- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele fehlen. Omniglot bietet einen Beispieltext mit Umschrift; Übernahme offen.
- Frage F2 in `mansisch-fragen.md` (F1 beantwortet).
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "mansisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #407 und #565: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Mansi alphabets: https://en.wikipedia.org/wiki/Mansi_alphabet | vollständig (mit Auslassungen der Seite) |
| Omniglot: https://www.omniglot.com/writing/mansi.htm | Ausschnitt (Text, Hinweise, Beispieltext; Buchstabentabelle nicht abgerufen), 2026-12-13 |
| Fandom: https://languages.fandom.com/wiki/Mansi | nicht gelesen (Abruf am 2026-12-13 ohne Mansi-Inhalt) |
| KNAB/ISO 9 | nicht gelesen |
| EURPhon: https://eurphon.info/ | nicht gelesen (Abruf am 2026-12-13 nur Startseite) |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
