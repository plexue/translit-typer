# Karelisch (krl)

Datum: 2026-12-11. Stand: 2026-12-18. Status: Entwurf. Issue: #409 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396). Kontextregeln nach dem Muster von `docs/urs/wiesenmari/wiesenmari.md` und `docs/urs/bergmari/bergmari.md` (Regeltyp 10, HS-W12).

Zeichenliste: karelisch-zeichenliste.md. Fragen: karelisch-fragen.md.

Grundlage: Wikipedia (en), Karelian alphabet (Unified Cyrillic Karelian alphabet 1937 bis 1940); Omniglot (Beispielsatz); Zeitungstexte der "Karielan tozi" von 1938 (Texterkennung der Scans, fehlerhaft). Die Eingabe folgt dem bestehenden Muster des Codes, dazu die Entscheidungen KRL1 bis KRL11. Entwurf, soweit nicht als bestätigt vermerkt.

Gelesen am 2026-12-11: `krl` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508), Bezeichnung "Karelisch (Kyrillisch, 1938)", hat Tasten für Ӓ (`ä`/`ae`), Ӧ (`ö`/`oe`) und Ӱ (`ü`/`ue`) sowie die Buchstaben des russischen Alphabets. Die Basis steht in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-18: Entwurf. Bestätigt sind nur die mit "bestätigt (Nutzer)" gekennzeichneten Teile von KRL1, KRL5, KRL6, KRL7 und KRL11 (Wahl der Option). Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung. Die lateinischen Eingaben der Beispiele sind aus den kyrillischen Wörtern rekonstruiert (Annahme).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| KRL1 | Welche Eingabe gilt? | Bestehendes Muster: `ä` und `ae` für Ӓ, `ö` und `oe` für Ӧ, `ü` und `ue` für Ӱ, sonst die Eingabe des russischen Alphabets. Für х gilt `h` als einzige Eingabe; `x` und `kh` entfallen. Offen: F1 | `h` für х: bestätigt (Nutzer, F3, 2026-12-18); übrige Eingaben: Annahme (2026-12-11) |
| KRL2 | Welche Zeichen stehen in der Zeichenliste? | Die 33 Buchstaben des russischen Alphabets und Ӓ, Ӧ, Ӱ (36 Zeilen, von Hand gezählt) nach dem 1937 angenommenen Vorschlag | Annahme (2026-12-11) |
| KRL3 | Trenner | `\` und `+` trennen mit derselben Rolle (ER-T2), wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `a\e` für а+е statt Ӓ (Muster Tschetschenisch T7 und T8). Weil `h` allein х ist, trennen sie auch `s\h`, `c\h`, `z\h`, `k\h` (Buchstabe plus х, Muster Bergmari MRJ12) sowie `o\i`, `e\i` und `ä\i` (о+и, е+и und ӓ+и statt ой, ей und ӓй, KRL9, F8) | Annahme (2026-12-11); Ergänzung: Annahme (2026-12-18); `ä\i`: F8, Option A, Nutzer, 2026-12-18 |
| KRL4 | Welche Schriften? | Nur die kyrillische Zeit 1937 bis 1940. Die Lateinschrift (1930, 2007) ist nicht Teil dieser URS | Annahme (2026-12-11) |
| KRL5 | Wie werden Ъ und Ь eingegeben? | Ъ über `''` und zwei Backticks, Ь über `'` und einen Backtick (Muster Bergmari MRJ10 und Wiesenmari MHR8). Die bisherige Eingabe `"` für ъ entfällt | bestätigt (Nutzer, F5, 2026-12-18) |
| KRL6 | Bleiben Ф, Ц, Щ, Ъ und Ы in der Liste? | Ja, mit Eingabe, für Lehnwörter (Omniglot: nur in Namen und Lehnwörtern; SG-G1) | bestätigt (Nutzer, F6, 2026-12-18) |
| KRL7 | Welche Zeichen gibt das Schema für Ӓ, Ӧ, Ӱ aus? | Die kyrillischen Zeichen Ӓ ӓ (U+04D2, U+04D3), Ӧ ӧ (U+04E6, U+04E7), Ӱ ӱ (U+04F0, U+04F1). Die Eingaben bleiben wie in KRL1. Die Quellen schreiben die Kleinbuchstaben ä, ö, ÿ (Wikipedia ru, Omniglot); das ist keine Ausgabe des Schemas | bestätigt (Nutzer, F4, Option A, 2026-12-18); Codepunkte: Unicode-Standard, nicht im Repo gelesen |
| KRL8 | Wann entstehen э und е? | `e` ergibt э am Wortanfang und unmittelbar nach einem Vokalbuchstaben der Ausgabe, sonst е. `je` und `ye` ergeben immer е, auch am Wortanfang und nach Vokal (Vokal + `je` ergibt Vokal + е). `eh` ergibt immer э. Ein Trenner (`\` oder `+`) unterdrückt die Regel. Regeltyp 10 (Kontextbuchstabe). Й+е braucht den Trenner `j\e` | Entwurf (2026-12-18); `je` nach Vokal: Nutzer, 2026-12-18 |
| KRL9 | Wann entsteht й aus `i`? | `i` ergibt й unmittelbar nach einem Vokalbuchstaben der Ausgabe, sonst и. `j` ergibt immer й. Ein Trenner unterdrückt die Regel. Regeltyp 10 | Entwurf (2026-12-18) |
| KRL10 | Wie entstehen Großbuchstaben? | Die Großform entsteht aus dem Kontext: KRL8, KRL9 und KRL11 prüfen den Kontext ohne Unterschied zwischen Groß- und Kleinschreibung, und der gewählte Buchstabe übernimmt die Schreibung des eingegebenen Buchstabens (`Ei` ergibt Эй, `Je` ergibt Е) | Entwurf (2026-12-18); Grundsatz: Nutzer, 2026-12-18 |
| KRL11 | Wann entsteht ь vor я, ё, ю? | `ja`, `jo` und `ju` nach einem Konsonanten der Ausgabe ergeben ь + я, ь + ё, ь + ю. `ya`, `yo` und `yu` bleiben jotierte Buchstaben ohne ь. Am Wortanfang und nach Vokal ergeben `ja`, `jo` und `ju` я, ё und ю. Ein Trenner zwischen Konsonant und `j` unterdrückt das ь (`r\ju` ergibt рю); ein Trenner nach `j` trennt й und Vokal (`j\a` ergibt й+а). Regeltyp 10 | Wahl (Option B, automatisch): bestätigt (Nutzer, 2026-12-18); Parameter, Trenner und Umfang: Entwurf (2026-12-18) |

## Hinweise

- Die Wikipedia-Seite nennt zwei nicht angenommene Vorschläge (mit Diäresen und mit Makron, dazu Ӡ und І). Sie sind nicht Teil der Zeichenliste.
- Die Zeichenliste hat die neun Spalten nach ZL-Z10. Die IPA-Werte sind Annahme nach ZL-Z4 (Werte der lateinischen Entsprechung, Vokale mit EURPhon Karelian (North) als Stütze); die Quellen nennen keine IPA-Werte für die kyrillischen Buchstaben.
- Widersprüche der Quellen: Wikipedia (en) nennt das ganze russische Alphabet plus Ӓ, Ӧ, Ӱ; Omniglot nennt ф, ц, щ, ъ und ы nur für Namen und Lehnwörter; Wikipedia (ru) führt ъ und ь nur als Kleinbuchstaben. Als Zeitpunkt der Annahme nennt Wikipedia (ru) November 1937, Anttikoski Ende 1937 (Alphabet) und den 9. Februar 1938 (Regeln), Wikipedia (en) den 10. Februar 1938.
- Unterschied zwischen den Quellen bei и und й (ZL-B4): Der Omniglot-Beispielsatz schreibt nach einem Vokal и (оигевуксис, каи, куи, хеис). Die "Karielan tozi" von 1938 (Nr. 23, 25 und 30) und der Titel des Regelhefts von 1938 schreiben й (ойгейн, кайкин, куйн). Die Beispiele der Zeichenliste und KRL9 folgen den Zeitungstexten und dem Heft (Erstquellen, ZL-B12). Ob der Omniglot-Satz eine andere Fassung der Rechtschreibung zeigt oder nur anders umgeschrieben ist, ist nicht geklärt.
- Belege für KRL8 bis KRL11: Geprüft wurden 187 Wörter aus dem Titel des Regelhefts von 1938, aus einem karelischen Satz in einer Studie und aus den Ausgaben Nr. 23, 25 und 30 der "Karielan tozi" von 1938. Die E-Regel stimmt an 122 von 124 Stellen, й nach Vokal an 75 von 76, и nicht nach Vokal an 107 von 111. Die Prüfung betraf die kyrillische Schreibung, nicht die lateinische Eingabe und nicht die Engine.
- Beispiele für э: эй, энзиназесса, эдизех (Wortanfang); кариэлан, киэлен, тиэттава, газиэтойсса, кайккиэ, миэ, лашкиэ (nach и). Für е nach Konsonanten: оле, студентойн, ойгейлойсса, уввелла. Für й nach Vokal: ойгейн, пахойн, куйн, создайду, обсуждайях, книйга, биографийт. Für ь vor я, ё, ю: кирьюттав, кирьютуксен, статьёйлла, собраньёйлла, заведеньят, правописаньян.
- Ausnahmen: проектан und проектуа (е nach о, russisches Lehnwort); эдäхäиä und пидäиäх (и nach ä vor ä statt й); членойкои, крестьянскоин und киэлеллй (wahrscheinlich Fehler der Texterkennung). Entscheidung zu проект und zur Folge ä + и + ä: F7 und F8, Option A (Nutzer, 2026-12-18): keine Ausnahme in der Regel; проект über `proyekt` oder `pro\ekt`, ӓ+и über `ä\i`.
- Kein Beleg gefunden (Verhalten folgt der allgemeinen Regel, Annahme): е nach а, о, у ohne Lehnwort; е nach й; Vokal + `je`; ь vor е; ь vor я, ё, ю nach Zischlauten. Es kann sein, dass diese Kombinationen im Karelischen nicht vorkommen.
- Die Texterkennung der Scans mischt lateinische und kyrillische Zeichen (zum Beispiel ä statt ӓ); aus ihr lässt sich nicht ableiten, welches Zeichen gedruckt wurde.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele: aus gelesenen Texten übernommen, die lateinischen Eingaben sind rekonstruiert (Annahme). Weitere Texte und die Regeln der Rechtschreibung im Wortlaut lesen: Artikel "Кариэлан литературнойн киэлен ухтехине орфография" in der "Karielan tozi" Nr. 26 vom 2. Februar 1938 und das Regelheft "Ӱхтенӓзен кариэлан литературнойн киэлен ойгейн кирьютуксен основнойт правилат уввелла алфавиталла" (1938). Beide waren nicht abrufbar.
- Fragen F1, F9 und F10 sind offen, in `karelisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "karelisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Kontextregeln KRL8 bis KRL11 mit dem Regeltyp 10 in `docs/urs-allgemein/hilfe-und-schema.md` (HS-W12) verknüpfen.
- Meilenstein für #409: keiner (Nutzer, F2, 2026-12-18).

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Karelian alphabet: https://en.wikipedia.org/wiki/Karelian_alphabet | vollständig |
| Omniglot, Karelian: https://www.omniglot.com/writing/karelian.htm | Ausschnitt (Text und Beispielsatz; die Alphabet-Tabelle fehlte im Abruf) |
| Wikipedia (ru), Карельская письменность | Ausschnitt |
| Anttikoski 1998, Kapitel 8: https://www.oocities.org/esaanttikoski/lisuri8.html | Ausschnitt (kyrillische Buchstaben im Abruf entfernt) |
| EURPhon, Karelian (North): https://eurphon.info/languages/html?lang_id=208 | Ausschnitt (nur Nordkarelisch) |
| Fandom: https://languages.fandom.com/wiki/Karelian | nicht gelesen (nur Navigation) |
| Finna, Titel des Regelhefts von 1938: https://kansalliskirjasto.finna.fi/kansalliskirjastofikka/Record/fikka.3922280 | nur Titel |
| Studie zur Schaffung einer einheitlichen karelischen Schriftsprache 1937 bis 1939: https://cyberleninka.ru/article/n/popytka-sozdaniya-edinogo-karelskogo-literaturnogo-yazyka-v-karelii-v-1937-1939-gg-na-osnove-dokumentov-natsionalnogo-arhiva | Ausschnitt |
| Karielan tozi Nr. 23 (29.1.1938), Nr. 25 (1.2.1938), Nr. 30 (7.2.1938), Fenno-Ugrica: https://fennougrica.kansalliskirjasto.fi/bitstream/handle/10024/88871/Karielan_tozi_1938_01_29_23_150.pdf , https://fennougrica.kansalliskirjasto.fi/bitstream/handle/10024/88869/Karielan_tozi_1938_02_01_25_152.pdf , https://fennougrica.kansalliskirjasto.fi/bitstream/handle/10024/88865/Karielan_tozi_1938_02_07_30_157.pdf | Ausschnitt (Texterkennung) |
| Karielan tozi Nr. 26 (2.2.1938), Regelheft von 1938 (Volltext fulr.karelia.ru) | nicht gelesen (nicht abrufbar) |
| KNAB/ISO 9 | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
