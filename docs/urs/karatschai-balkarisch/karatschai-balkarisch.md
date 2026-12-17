# Karatschai-Balkarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-17. Status: Entwurf. Issue: #453 (Teil von #386). Branch: `docs-urs-karatschai-balkarisch`. Meilenstein: 1.8.6 (E12).
Schema-Ids: `krc` (Standard, Karatschai-Tscherkessien); die Variante Kabardino-Balkarien ist ein Kindschema `krckbr` mit `variantOf: krc` (Name bestätigt, F5), erst nach dem Mechanismus aus #246 (E13).
E4 bis E12 und E15 bis E18 hat der Nutzer am 2026-12-16 und 2026-12-17 genannt (Status je Zeile); alle anderen Einträge sind Entwurf oder Annahme.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `krc` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh` → гъ, `q` → къ, `dj` → дж, `ö` → ё, `x` → х, `y` → ы, `j` → й.
- Für Нг gibt es keine eigene Taste; es entsteht als Folge н + г.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Tabelle "Modern Karachay–Balkar Cyrillic alphabet" in Wikipedia (en), Karachay-Balkar language (von Hand gezählt). Zeichenliste siehe `karatschai-balkarisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `karatschai-balkarisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf (für die Tasten in E5 bis E9 ersetzt) | 2026-12-11 |
| E4 | Basis | Das Schema baut auf den bisherigen Turksprachen auf (`nog`, `kum`, `crh`, `cjs`, `dng`, Basis `cyrj`). Karatschai-Balkarisch ist eine kiptschakische Turksprache | bestätigt | 2026-12-16 |
| E5 | Varianten | Zwei Einträge: `krc` (Karatschai-Tscherkessien: дж, нъ, ў) und eine Variante Kabardino-Balkarien (ж statt дж, нг statt нъ, kein ў; E6, E15, E16). Malkar (ц und з statt ч und дж) ist nur ein Hinweis, weil die Schriftsprache auf Karatschai-Baksan-Tschegem beruht. Name der Variante: F5 | bestätigt (Variante), Name bestätigt (F5, 2026-12-16) | 2026-12-16 |
| E6 | c, j, ts, ç | `c` ergibt дж (Variante Kabardino-Balkarien: ж). `j` und `zh` ergeben ж. `ts` ergibt ц. `ç` ergibt zusätzlich ч. Das ändert das heutige Verhalten (`c` → ц, `j` → й) | bestätigt | 2026-12-16 |
| E7 | й und ы | Regel wie Gagausisch (gagausisch-zeichenliste.md, Abschnitt B): `y` ergibt й, wenn ein Vokalbuchstabe davor oder danach steht, sonst ы; `ı` ergibt immer ы; `yy` am Wortanfang oder nach Vokalbuchstabe = й, ы, nach Konsonantenbuchstabe = ы, й; `yyy` und Längeres mit Escape. Welche Buchstaben als Vokalbuchstaben zählen: F6. Beschreibung: Abschnitt B der Zeichenliste (E18) | bestätigt (Regel), Vokalliste Entwurf | 2026-12-16 |
| E8 | Э | `e` am Wortanfang ergibt э. `e` an anderer Stelle: F7. Beschreibung: Abschnitt B der Zeichenliste (E18) | bestätigt (Wortanfang) | 2026-12-16 |
| E9 | Vordere Vokale und нг | `ü` und `ue` ergeben ю, `ä` und `ae` ergeben я, `oe` ergibt ё (`ö` bleibt), `ñ` ergibt нг | bestätigt (für `ñ` in `krc` durch E15 ersetzt) | 2026-12-16 |
| E10 | IPA und Beispiele | IPA je Buchstabe nach Wikipedia (en) und Omniglot. Beispiele aus Omniglot (Artikel 1 der Menschenrechtserklärung), Eingabe → Ausgabe mit einer Nachbildung der Regeln berechnet, nicht mit der Engine | bestätigt (Vorgehen) | 2026-12-16 |
| E11 | F8 bis F10 | Ja zu allen drei: `ya`, `yu`, `yo` ergeben йа, йу, йо (y-Regel), `ya_`, `yu_`, `yo_` ergeben я, ю, ё, `ye` ergibt е (wie Gagausisch F2 und F3); `w` ergibt у; `ğ` ergibt гъ und `ş` ergibt ш | bestätigt (für `w` in `krc` durch E17 ersetzt) | 2026-12-16 |
| E12 | Meilenstein | Issue #453 bekommt den Meilenstein 1.8.6 | bestätigt | 2026-12-16 |
| E13 | Bedingung Variante | Die Variante Kabardino-Balkarien wird erst umgesetzt, wenn der Mechanismus `variantOf` und `variants[].scheme` (Issue #246, Meilenstein 1.8.6) vorhanden ist; bis dahin gilt `krc` allein | Annahme (Lesart des Nutzerauftrags "Variante als Bedingung") | 2026-12-16 |
| E14 | Format der Zeichenliste | Neun Spalten nach ZL-Z10, IPA nach ZL-Z11, Varianten als Abschnitte nach ZL-B9 (Standard zuerst, weitere Variante nur mit den abweichenden Zeilen, HS-W10) | Annahme (aus `docs/urs-allgemein/zeichenlisten.md`) | 2026-12-16 |
| E15 | Нъ und Нг je Variante | Die Schreibweise folgt der Variante: `krc` (Karatschai-Tscherkessien) schreibt нъ, `krckbr` (Kabardino-Balkarien) schreibt нг. Eingaben: `ñ` ergibt in `krc` нъ und in `krckbr` нг; `n"` ergibt нъ als Folge н + ъ; `ng` bleibt in beiden die Folge н + г (F1). Ersetzt E9 für `ñ` in `krc` | bestätigt (Schreibweise je Variante, Nutzer 2026-12-16: "Ändere die Schreibweise entsprechend der Variante"); Eingaben Entwurf | 2026-12-16 |
| E16 | ў | Das Zeichen ў gehört zu `krc` (Karatschai-Tscherkessien) und fehlt in `krckbr` (Kabardino-Balkarien). ў ist die Schreibung von у als Konsonant [w] (Hapchaev: Ў steht unter den 25 Konsonantenphonemen, У unter den Vokalen) | bestätigt (F3, Nutzer 2026-12-17) | 2026-12-17 |
| E17 | Eingabe `w` | `w` ergibt in `krc` ў und in `krckbr` у (dort gibt es kein ў). `u` ergibt in beiden у. Die Taste `ŭ` aus dem Vorschlag F16 entfällt. Ersetzt E11 für `w` in `krc` | bestätigt (F16, Nutzer 2026-12-17) | 2026-12-17 |
| E18 | Regeltyp der Kontextregeln | Es gibt keinen neuen Regeltyp in `docs/urs-allgemein/`. Die Spalte Regel nennt "Kontext, siehe Abschnitt B"; Abschnitt B der Zeichenliste beschreibt die y-Regel und die e-Regel (Vorbild: Gagausisch, Abschnitt B, und Tschetschenisch T5 mit `CTX.ce` in `src/42c-tschetschenisch.js`). Die Einordnung in Regeltypen folgt bei der Vereinheitlichung der Bestandslisten (2.0.0 bzw. 2.5.0) | bestätigt (F14, Nutzer 2026-12-17) | 2026-12-17 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Karachay-Balkar language (Phonology, Orthography, Tabellen) | Ausschnitt (Notizen 3 bis 6 zur Tabelle fehlen) |
| Wikipedia (de), Karatschai-balkarische Sprache | Ausschnitt (Suchausschnitt) |
| Wikipedia (ru), Карачаево-балкарский язык, Карачаево-балкарская письменность, Нъ, Ў | Ausschnitt (Suchausschnitte) |
| Omniglot, https://www.omniglot.com/writing/balkar.htm | Ausschnitt (Suchausschnitt: Notizen, Beispieltext) |
| Institut für Sprachwissenschaft der RAN, https://minlang.iling-ran.ru/lang/karachaevo-balkarskiy-yazyk | Ausschnitt (Abschnitt Funktionieren der Sprache mit beiden Alphabeten) |
| Estnisches Sprachinstitut, Transliteration Karachay-Balkar (https://transliteration.eki.ee/pdf/Karachay-Balkar.pdf) | Ausschnitt (Suchausschnitt: Hinweis 0.0 zu нъ, ў, дж) |
| Hapchaev, 20 Lektionen (https://karachai.ucoz.ru/publ/m/asker_khapchaev_20_urokov_po_karachaevo_balkarskomu_jazyku/osnovnoj_kurs/18-1-0-483) | Ausschnitt (Lautlehre: Vokale und Konsonanten) |
| PostNauka, Karachay-Balkar (https://postnauka.org/longreads/156136) | Ausschnitt (Hinweis zu ў) |
| Tape Mark, Karatschaiisch (https://tapemark.narod.ru/opred/056.html) | vollständig (Alphabet und Beispieltext) |
| Fandom, https://laskon.fandom.com/wiki/Karachay-Balkar | Ausschnitt (Suchausschnitt) |
| Fandom (languages.fandom.com) | nicht gelesen (Abruf fehlgeschlagen) |
| Eurphon (eurphon.info) | nicht gelesen (nur Startseite, kein Eintrag gefunden) |
| Rosetta Panglossia, Karachay-Balkar Language (krc) | Ausschnitt (Suchausschnitt) |
| `src/32-cyrillic-kartvelian.js` (main, Blob `11d12b78`) | vollständig |
| `src/42b-gagausisch.js`, `src/42c-tschetschenisch.js`, `src/48d-gagausisch.js`, `src/49-generic.js`, `src/47l-variants.js` (main) | vollständig |
| `docs/urs/gagausisch/gagausisch.md` und `gagausisch-zeichenliste.md` | vollständig |
| `docs/urs/tschetschenisch/tschetschenisch.md` (T5 und T7) | Ausschnitt (Suchausschnitt) |
| `docs/urs-allgemein/hilfe-und-schema.md`, `zeichenlisten.md`, `eingabe-regeln.md`, `schema-grundsaetze.md` | vollständig |
| `docs/urs-1.8.5/varianten.md` und Issue #246 | vollständig |
| `src/41-context.js`, `src/43-keysof.js`, Konstante `VOWELS`, Hilfeseite | nicht gelesen |

## Hinweise

- Ё, Ю und Я stehen laut Quelle in einheimischen Wörtern für [ø], [y], [æ] und in russischen Lehnwörtern für [jo], [ju], [ja].
- Е am Wortanfang ist [je], Э ist [e]. Anlautendes [æ] wird laut Omniglot э oder а geschrieben (эмир = амир). Laut Hapchaev und Grammatik steht Э am Wortanfang, in anderen Stellungen Е; nach Vokal steht Е für й + э. Im Tschetschenischen ergibt `e` nach Vokal э (T5), hier е.
- Й steht laut Hapchaev nie unmittelbar nach einem Konsonanten und nie am Wortanfang; ein `y` ohne Vokalbuchstaben daneben kann deshalb nur ы sein (passt zu E7).
- Das Alphabet unterscheidet sich je Republik (RAN, Estnisches Sprachinstitut): Karatschai-Tscherkessien schreibt дж, нъ und ў, Kabardino-Balkarien ж und нг ohne ў. In der Praxis ist die Schreibung gemischt: Ein karatschaiischer Beispieltext (Tape Mark) schreibt дж, aber тенг mit нг und у statt ў. Eine Quelle (traditio.wiki) nennt ў für Kabardino-Balkarien; sie widerspricht allen übrigen Quellen und wird nicht übernommen.
- Der Omniglot-Beispieltext schreibt тууадыла und бютёу mit у für [w], also in der balkarischen Schreibung ohne ў. Seine Wörter mit `w` stehen deshalb im Abschnitt Kabardino-Balkarien; in `krc` ergeben dieselben Eingaben ў (Annahme, kein belegter Text).
- ў ist laut Wikipedia (ru) 1961 bis 1964 im karatschai-balkarischen Alphabet belegt, in Karatschai-Tscherkessien bis in die 1970er. Nach Hapchaev steht es fast nur in der Wortmitte und am Wortende, am Wortanfang nur in der Partikel ўа.
- Die Quelle zeigt auch ein lateinisches Alphabet (1924 bis 1938, historisch) und die Fassung von 1961 bis 1964 mit Ғ, Қ, Ң, Ө, Ү, Җ, Һ und Ў; beide sind nicht übernommen (Ў ist über E16 und E17 für `krc` enthalten). Omniglot: ў wird oft als у geschrieben; в, ц, щ, ъ und ь stehen nur in russischen Lehnwörtern.
- Die Spalte Latein der Zeichenliste folgt dem lateinischen Beispieltext bei Omniglot: ı für ы, y für й, w für у und ў, ğ für гъ, ş für ш, ñ für нг, q für къ, ü und ö für ю und ё. Wo die gelesenen Quellen kein lateinisches Zeichen nennen, steht die Eingabe als Annahme oder "-".
- Dialekte: Wikipedia (en) nennt Karatschai-Baksan-Tschegem (ч, дж als [tʃ], [dʒ]) und Malkar ([ts], [z]); die Schriftsprache beruht auf Karatschai-Baksan-Tschegem. Wikipedia (de) nennt zwei Hauptgruppen und fünf Dialekte.
- ж und дж: In Karatschai-Tscherkessien gilt дж, in Kabardino-Balkarien sind beide Aussprachen zulässig, дж (Baksan) und ж (Tschegem), geschrieben als ж (Wikipedia ru). Omniglot nennt ж = /ʒ/ im Karatschai-Tscherkessischen und widerspricht damit; siehe F11.
- Der Blob `293a839` im Ist-Stand ist überholt; auf main (Commit `4f58d52`) hat die Datei `src/32-cyrillic-kartvelian.js` den Blob `11d12b7859c6a72b059f4ee4ffb201e28f890742`.
- Umsetzung der Kontextregeln (`y`, `yy`, `e` am Wortanfang): wie Gagausisch (`CTX.gag`) und Tschetschenisch (`CTX.ce`) über `CTX.<id>` in `convertGeneric` (`src/49-generic.js`), in einer neuen Datei `src/42f-karatschai-balkarisch.js` (Name frei, 42c bis 42e belegt; Annahme). Die Engine zählt auch den Bindestrich als Wortanfang.
- Der Meilenstein 1.8.6 hat laut Liste das Fälligkeitsdatum 2026-12-14 und das Ziel "Tai Viet"; das Datum ist überschritten (Stand 2026-12-17).

## Offene Punkte

Siehe `karatschai-balkarisch-fragen.md`.
