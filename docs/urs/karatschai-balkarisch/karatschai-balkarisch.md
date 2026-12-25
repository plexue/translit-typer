# Karatschai-Balkarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-17. Status: Entwurf. Issue: #453 (Teil von #386). Branch: `docs-urs-karatschai-balkarisch`. Meilenstein: 1.8.8 (E21).
Schema-Id: `krc`, eine Schreibweise nach der Zeitung "Къарачай" (E19). Es gibt keine Variante und kein Kindschema.
E4, E6 bis E12 und E18 bis E20 hat der Nutzer am 2026-12-16 und 2026-12-17 genannt (Status je Zeile); alle anderen Einträge sind Entwurf oder Annahme.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `krc` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh` → гъ, `q` → къ, `dj` → дж, `ö` → ё, `x` → х, `y` → ы, `j` → й.
- Für Нг gibt es keine eigene Taste; es entsteht als Folge н + г.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Tabelle "Modern Karachay–Balkar Cyrillic alphabet" in Wikipedia (en), Karachay-Balkar language (von Hand gezählt). Zeichenliste siehe `karatschai-balkarisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `karatschai-balkarisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf (für die Tasten in E6 bis E11 ersetzt) | 2026-12-11 |
| E4 | Basis | Das Schema baut auf den bisherigen Turksprachen auf (`nog`, `kum`, `crh`, `cjs`, `dng`, Basis `cyrj`). Karatschai-Balkarisch ist eine kiptschakische Turksprache | bestätigt | 2026-12-16 |
| E5 | Varianten | Zwei Einträge (`krc` und eine Variante Kabardino-Balkarien) | aufgehoben durch E19 | 2026-12-16 |
| E6 | c, j, ts, ç | `c` ergibt дж. `j` und `zh` ergeben ж. `ts` ergibt ц. `ç` ergibt zusätzlich ч. Das ändert das heutige Verhalten (`c` → ц, `j` → й). Der frühere Zusatz für Kabardino-Balkarien entfällt (E19) | bestätigt | 2026-12-16 |
| E7 | й und ы | Regel wie Gagausisch (gagausisch-zeichenliste.md, Abschnitt B): `y` ergibt й, wenn ein Vokalbuchstabe davor oder danach steht, sonst ы; `ı` ergibt immer ы; `yy` am Wortanfang oder nach Vokalbuchstabe = й, ы, nach Konsonantenbuchstabe = ы, й; `yyy` und Längeres mit Escape. Vokalbuchstaben: a, e, ı, i, o, ö, u, ü, ä sowie а, е, ё, и, о, у, ы, э, ю, я (F6). Beschreibung: Abschnitt B der Zeichenliste (E18) | bestätigt (Regel und Vokalliste, F6, Nutzer 2026-12-17) | 2026-12-17 |
| E8 | Э | `e` am Wortanfang und nach Nicht-Buchstaben (Leerzeichen, Satzzeichen, Bindestrich) ergibt э. `e` nach Konsonant und nach Vokal ergibt е (F7, Option A). Beschreibung: Abschnitt B der Zeichenliste (E18) | bestätigt (F7, Option A, Nutzer 2026-12-17; ersetzt die frühere Entscheidung Option B vom selben Tag); der Bindestrich ist nicht belegt | 2026-12-17 |
| E9 | Vordere Vokale und нг | `ü` und `ue` ergeben ю, `ä` und `ae` ergeben я, `oe` ergibt ё (`ö` bleibt), `ñ` ergibt нг | bestätigt | 2026-12-16 |
| E10 | IPA und Beispiele | IPA je Buchstabe nach Wikipedia (en) und Omniglot. Beispiele aus Omniglot (Artikel 1 der Menschenrechtserklärung) und der Zeitung "Къарачай", Eingabe → Ausgabe mit einer Nachbildung der Regeln berechnet, nicht mit der Engine | bestätigt (Vorgehen) | 2026-12-16 |
| E11 | F8 bis F10 | Ja zu allen drei: `ya`, `yu`, `yo` ergeben йа, йу, йо (y-Regel), `ya_`, `yu_`, `yo_` ergeben я, ю, ё, `ye` ergibt е (wie Gagausisch F2 und F3); `w` ergibt у; `ğ` ergibt гъ und `ş` ergibt ш | bestätigt | 2026-12-16 |
| E12 | Meilenstein | Issue #453 bekommt den Meilenstein 1.8.6 | aufgehoben durch E21 | 2026-12-16 |
| E13 | Bedingung Variante | Die Variante Kabardino-Balkarien wird erst nach dem Mechanismus aus #246 umgesetzt | aufgehoben durch E19 | 2026-12-16 |
| E14 | Format der Zeichenliste | Neun Spalten nach ZL-Z10, IPA nach ZL-Z11; eine Schreibweise, daher ein Abschnitt (ZL-B9 nicht anzuwenden) | Annahme (aus `docs/urs-allgemein/zeichenlisten.md`) | 2026-12-17 |
| E15 | Нъ und Нг je Variante | Нъ in `krc`, Нг in `krckbr` | aufgehoben durch E19 (die Zeitung schreibt нг) | 2026-12-16 |
| E16 | ў | ў nur in `krc` | aufgehoben durch E19 (die Zeitung schreibt у statt ў) | 2026-12-17 |
| E17 | Eingabe `w` | `w` ergibt in `krc` ў | aufgehoben durch E19; `w` ergibt у (E11) | 2026-12-17 |
| E18 | Regeltyp der Kontextregeln | Es gibt keinen neuen Regeltyp in `docs/urs-allgemein/`. Die Spalte Regel nennt "Kontext, siehe Abschnitt B"; Abschnitt B der Zeichenliste beschreibt die y-Regel und die e-Regel (Vorbild: Gagausisch, Abschnitt B, und Tschetschenisch T5 mit `CTX.ce` in `src/42c-tschetschenisch.js`). Die Einordnung in Regeltypen folgt bei der Vereinheitlichung der Bestandslisten (2.0.0 bzw. 2.5.0) | bestätigt (F14, Nutzer 2026-12-17) | 2026-12-17 |
| E19 | Eine Schreibweise | Es gibt nur eine Variante von Karatschai-Balkarisch. Das Schema folgt der Orthografie der Zeitung "Къарачай" (Karatschai-Tscherkessien, Startseite vom 2026-11-27 gelesen): дж für [d͡ʒ], нг (nicht нъ), у für [w] (kein ў), ж nur für [ʒ] in Lehnwörtern. Es gibt kein Kindschema `krckbr` und keine Abhängigkeit von #246. Die Normquellen (RAN, Estnisches Sprachinstitut) nennen für Karatschai-Tscherkessien нъ und ў; das steht als Hinweis | bestätigt (Nutzer 2026-12-17: "Es gibt nur eine Variante von Karatschai-Balkar. Wir verwenden die Orthographie der Zeitung Qaratschai.") | 2026-12-17 |
| E20 | F6, F7, F11 | F6: Vokalliste wie in E7. F7: Option A (`e` nach Bindestrich ergibt э, E8; ersetzt die frühere Entscheidung Option B vom selben Tag). F11: дж [d͡ʒ], ж [ʒ] nur in Lehnwörtern | bestätigt (Nutzer 2026-12-17: "F6 wie vorgeschlagen, F7 Option b, F11 wie vorgeschlagen"; F7 danach geändert: "Bir-erkin muss бир-эркин sein") | 2026-12-17 |
| E21 | Meilenstein | Issue #453 bekommt den Meilenstein 1.8.8 (statt 1.8.6, E12) | bestätigt (Nutzer 2026-12-17: "2. 1.8.8") | 2026-12-17 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Zeitung "Къарачай", https://gazeta-karachai.ru/ | Ausschnitt (Startseite mit elf Meldungen vom 2026-11-27, keine Artikelseiten) |
| Zeitung "Zaman" (Kabardino-Balkarien), https://web.archive.org/web/20130321005118/http://zaman.smikbr.ru/ | nicht gelesen (kein Inhalt abrufbar) |
| Wikipedia (en), Karachay-Balkar language (Phonology, Orthography, Tabellen) | Ausschnitt (Notizen 3 bis 6 zur Tabelle fehlen) |
| Wikipedia (de), Karatschai-balkarische Sprache | Ausschnitt (Suchausschnitt) |
| Wikipedia (ru), Карачаево-балкарский язык, Карачаево-балкарская письменность, Нъ, Ў | Ausschnitt (Suchausschnitte) |
| Omniglot, https://www.omniglot.com/writing/balkar.htm | Ausschnitt (Suchausschnitt: Notizen, Beispieltext) |
| Institut für Sprachwissenschaft der RAN, https://minlang.iling-ran.ru/lang/karachaevo-balkarskiy-yazyk und Grammatikportal | Ausschnitt |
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
| `docs/urs/varianten/varianten.md` und Issue #246 | vollständig (nach E19 ohne Bedeutung für dieses Thema) |
| `src/41-context.js`, `src/43-keysof.js`, Konstante `VOWELS`, Hilfeseite | nicht gelesen |

## Hinweise

- Ё, Ю und Я stehen laut Quelle in einheimischen Wörtern für [ø], [y], [æ] und in russischen Lehnwörtern für [jo], [ju], [ja].
- Е am Wortanfang ist [je], Э ist [e]. Anlautendes [æ] wird laut Omniglot э oder а geschrieben (эмир = амир). Laut Hapchaev und Grammatik steht Э am Wortanfang, in anderen Stellungen Е; nach Vokal steht Е für й + э. Die Zeitung schreibt Э am Wortanfang (Эресей, эркиши, эмда) und Е im russischen Lehnwort Европа. Im Tschetschenischen ergibt `e` nach Vokal э (T5), hier е.
- In einheimischen Wörtern entfällt anlautendes j- oder wird zu дж (джол, джер; ахши statt йахши; Wiktionary, Enzyklopädie); Lehnwörter können й im Anlaut haben (kein Beleg gefunden). Die y-Regel (E7) hängt davon nicht ab: `y` vor oder nach einem Vokalbuchstaben ergibt й, auch am Wortanfang.
- Unterschied nach Republik: Die RAN und das Estnische Sprachinstitut nennen für Karatschai-Tscherkessien дж, нъ und ў, für Kabardino-Balkarien ж und нг ohne ў. Die Zeitung "Къарачай" schreibt дж, нг (тенг) und у statt ў (джыйылыу, къууанч, эришиулеге). Das Schema folgt der Zeitung (E19). Kabardino-Balkarien (ж statt дж, kein ў; Wikipedia en, Notiz 1; RAN) ist nicht Teil dieses Schemas. Eine Quelle (traditio.wiki) nennt ў für Kabardino-Balkarien; sie widerspricht allen übrigen Quellen und wird nicht übernommen.
- Ў ist laut Wikipedia (ru) 1961 bis 1964 im karatschai-balkarischen Alphabet belegt, in Karatschai-Tscherkessien bis in die 1970er; nach Hapchaev ist es das konsonantische у. Es ist nicht Teil des Schemas (E19).
- Die Quelle zeigt auch ein lateinisches Alphabet (1924 bis 1938, historisch) und die Fassung von 1961 bis 1964 mit Ғ, Қ, Ң, Ө, Ү, Җ, Һ und Ў; beide sind nicht übernommen. Omniglot: ў wird oft als у geschrieben; в, ц, щ, ъ und ь stehen nur in russischen Lehnwörtern.
- Die Zeitung schreibt lange Vokale doppelt (къууанч, урунуугъа); das ist keine eigene Eingaberegel, `uw` und `u` plus `w` ergeben уу.
- Die Spalte Latein der Zeichenliste folgt dem lateinischen Beispieltext bei Omniglot: ı für ы, y für й, w für у, ğ für гъ, ş für ш, ñ für нг, q für къ, ü und ö für ю und ё. Wo die gelesenen Quellen kein lateinisches Zeichen nennen, steht die Eingabe als Annahme oder "-".
- Dialekte: Wikipedia (en) nennt Karatschai-Baksan-Tschegem (ч, дж als [tʃ], [dʒ]) und Malkar ([ts], [z]); die Schriftsprache beruht auf Karatschai-Baksan-Tschegem. Wikipedia (de) nennt zwei Hauptgruppen und fünf Dialekte.
- ж: Das Grammatikportal der RAN nennt [ʒ] als selten und vor allem in Lehnwörtern, meist als [d͡ʒ] gesprochen. Omniglot nennt ж = /ʒ/ im Karatschai-Tscherkessischen und widerspricht damit; entschieden in F11 (E20).
- Der Blob `293a839` im Ist-Stand ist überholt; auf main (Commit `4f58d52`) hat die Datei `src/32-cyrillic-kartvelian.js` den Blob `11d12b7859c6a72b059f4ee4ffb201e28f890742`.
- Umsetzung der Kontextregeln (`y`, `yy`, `e` am Wortanfang): wie Gagausisch (`CTX.gag`) und Tschetschenisch (`CTX.ce`) über `CTX.<id>` in `convertGeneric` (`src/49-generic.js`), in einer neuen Datei `src/42f-karatschai-balkarisch.js` (Name frei, 42c bis 42e belegt; Annahme). Die Engine zählt auch den Bindestrich als Wortanfang; damit ergibt `e` nach einem Bindestrich э (F7, Option A), ohne eigene Prüfung. `CTX.krc` mit `e` besteht bereits in `src/41-context.js`.
- Die Bedingung aus E13 (Variante nach #246) entfällt mit E19.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/42f-karatschai-balkarisch.js`, `src/41-context.js` und `src/49-generic.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regeln: E7, E8, E20. Die Einordnung in einen Regeltyp ersetzt für `krc` die Zurückstellung in E18 (Abweichung, noch nicht entschieden).

Mengen (`sets`): keine benannte Menge. `vowelBefore` ohne Menge gilt für die globale Vokalmenge (`VOWELS` in `src/41-context.js`). Menge für `vowelAfter` (Eingabezeichen): a e i o u ı İ ä ö ü а е ё и о у ы э ю я. Der Code enthält İ (U+0130); E7 nennt es nicht.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `e` | 1 | `wordStart` | э |
| `e` | 2 | (immer) | е |
| `y` | 1 | `vowelBefore` (`exceptBefore` = w); `vowelAfter` | й |
| `y` | 2 | (immer) | ы |
| `yy` | 1 | `wordStart`; `vowelBefore` (`exceptBefore` = w) | йы |
| `yy` | 2 | (immer) | ый |

Hinweise: `wordStart` zählt auch nach einem Bindestrich (E8). `exceptBefore` überspringt `\` und vergleicht das Eingabezeichen ohne Beachtung der Groß- und Kleinschreibung. `vowelAfter` prüft nur das Zeichen unmittelbar nach `y`. Ein `w` vor `y` zählt nicht als Vokalbuchstabe (E7).

## Offene Punkte

Siehe `karatschai-balkarisch-fragen.md`.
