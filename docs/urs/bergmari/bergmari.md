# Bergmari (mrj)

Datum: 2026-12-11, geändert 2026-12-18. Status: Entwurf. Issue: #414 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: bergmari-zeichenliste.md. Fragen: bergmari-fragen.md.

Grundlage: Wikipedia (en), Hill Mari language (Writing system, Alphabet). Für das IPA: Wikipedia (en), Mari language, und ein Aufsatz zum Hill-Mari-Alphabet (siehe Quellen). Omniglot wurde nur im Kopf gelesen. Die Eingabe folgt dem bestehenden Muster des Codes; der Nutzer hat das am 2026-12-17 bestätigt (MRJ1, F1). MRJ6 bis MRJ12 hat der Nutzer am 2026-12-15 bestätigt, MRJ13 am 2026-12-18 (Regeltyp 10, HS-W12 in PR #605), die Ausnahme nach т (Option B, F6) ebenfalls am 2026-12-18; MRJ2 bis MRJ4 sind Annahme, MRJ5 teils (siehe dort).

Gelesen am 2026-12-11: `mrj` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7, nur ein Ausschnitt) ist `cyrj(...)` mit `ae`/`ä` (ӓ), `oe`/`ö` (ӧ), `ue`/`ü` (ӱ), `ÿ`/`y:` (ӹ), `y` und `j`. Die Basis (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen russischen Buchstaben; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

Gelesen am 2026-12-15 (vollständig): `src/32-cyrillic-kartvelian.js` (Blob-SHA 11d12b7859c6a72b059f4ee4ffb201e28f890742; `mrj` unverändert), `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9), `docs/urs-allgemein/zeichenlisten.md` (Blob-SHA 04348105e4cf5b5c0aa1a87244165040483d99e3), `docs/urs-allgemein/eingabe-regeln.md` (Blob-SHA 18b3f9b08097cb18b2d644cf93eb808430642a96) und `docs/urs/wiesenmari/wiesenmari.md` (Blob-SHA 662113b2246211fae512b5abee320b1033ec6b96). Die Definition von `cyrj` wurde nicht gefunden. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md, `docs/urs-allgemein/aufbau.md`, `hilfe-und-schema.md`, `schema-grundsaetze.md` und `README.md`.

Gelesen am 2026-12-17 und 2026-12-18 (vollständig, Branch main): `src/41-context.js` (Blob-SHA 540b656f4eb3529b99a59f6a4b0c7c894da4e3c4), `src/49-generic.js` (Blob-SHA 8ee40a979b4b1fc8ca11ca8dae7f3e399d585ed7), alle Dateien in `docs/urs-allgemein/` (`zeichenlisten.md` Blob-SHA ce7eae78571844fe86015aecc1a51a750f2ce248, `hilfe-und-schema.md` Blob-SHA b5acaefe17889bdb8d73001bf8017bc48bbcd81d, `aufbau.md`, `eingabe-regeln.md`, `schema-grundsaetze.md`, `schema-struktur.md`, `README.md`) und Issue #365. Nicht gelesen: `keysOf` (Sortierung der Eingabefolgen), die Definition von `cyrj`, Tests.

Gelesen am 2026-12-18 (Branch docs-regeltyp-kontextbuchstabe, vollständig): `docs/urs-allgemein/hilfe-und-schema.md` (Blob-SHA d61454acc9e87de3f6d8840f741107af208a5bb0). Gelesen am 2026-12-18 (Ausschnitt, Web): LangMap, Wortliste Горномарийский (188 Wörter mit IPA, mit Auslassungen); Kukhto (Abstract); Ocerints (Ausschnitt); Zorina, Preface (Wiesenmari, Palatalisierung); Wiktionary, Western Mari (Lemmaliste mit Auslassungen und Eintrag ломбы); Hill-Mari-Wikipedia, Seite Мары Эл Республик (Ausschnitt). Nicht gelesen: Alhoniemi (1993), Bradley (2014), Wiktionary-Eintrag Куба (Western Mari), weitere Artikel der Hill-Mari-Wikipedia (nur Alphabet).

## Stand

Stand 2026-12-18: Entwurf. MRJ1 und MRJ6 bis MRJ13 sind bestätigt, MRJ2 bis MRJ4 sind Annahme, MRJ5 ist für А, Ы und Ӹ bestätigt (2026-12-17), sonst Annahme. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MRJ1 | Welche Eingabe gilt? | Bestehendes Muster: `ae` und `ä` für Ӓ, `oe` und `ö` für Ӧ, `ue` und `ü` für Ӱ, `ÿ` und `y:` für Ӹ, sonst die Eingabe des russischen Alphabets (F1) | bestätigt (2026-12-17); vorher Annahme (2026-12-11) |
| MRJ2 | Welche Zeichen stehen in der Zeichenliste? | Die 37 Buchstaben der Wikipedia-Tabelle (von Hand gezählt). Ҥ steht nicht im Alphabet | Annahme (2026-12-11) |
| MRJ3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `a\e` für а+е statt Ӓ, `s\h` für с+х (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MRJ4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |
| MRJ5 | Welche IPA-Werte gelten? | Vokale und Konsonanten nach Wikipedia (en), Mari language, Varianten nach dem Aufsatz zum Hill-Mari-Alphabet. Ъ und Ь haben keinen Lautwert. Ё [jo] und Щ [ʃʲː] sind Annahme. Е [e], [je], [ʲe], Ю [u], [ju], [ʲu], Я [a], [ja], [ʲa] und Л [l], [lʲ], [ʎ] enthalten die Werte des Wiesenmarischen (MHR10: [je], [ʲe], [ʲu], [ʲa], [lʲ]) als Annahme; [ʎ] bleibt aus Wikipedia (en) und dem Aufsatz. Wo die Quellen abweichen, gelten für А, Ы und Ӹ die Werte von Wikipedia (en), Mari language: А [ɑ], Ы [ə], Ӹ [ə̟] (F3) | Annahme (2026-12-16); А, Ы, Ӹ: bestätigt (Nutzer, 2026-12-17) |
| MRJ6 | Wie werden е und э eingegeben? | `e` am Wortanfang und nach einem Vokal ergibt э, nach einem Konsonanten е (wie MHR5). `ye` und `je` ergeben е, `eh` ergibt э. Ein Beleg für das Bergmarische ist nicht gelesen (Zorina gilt für das Wiesenmarische; die KNAB/ISO-9-Tabelle zu Hill Mari ist Ausschnitt). Code heute: `CTX.mrj` hat `e: eStart` (э nur am Wortanfang, `src/41-context.js`); nach Vokal fehlt die Regel. Regeltyp offen: F4 | bestätigt (2026-12-15) |
| MRJ7 | Wie werden Ё, `yo` und `jo` eingegeben? | Ё über `jo_` und `yo_`. `yo` und `jo` ergeben й+о (wie MHR9) | bestätigt (2026-12-15) |
| MRJ8 | Wie wird Ц eingegeben? | `c` statt `ts` | bestätigt (2026-12-15) |
| MRJ9 | Wie wird Щ eingegeben? | Nur `shch`; `sch` entfällt (wie MHR7, #562) | bestätigt (2026-12-15) |
| MRJ10 | Wie werden Ъ und Ь eingegeben? | Ъ über `''` und ``` `` ```, Ь über `'` und `` ` `` (wie MHR8) | bestätigt (2026-12-15) |
| MRJ11 | Wie werden Jotierung, `j` und `y` eingegeben? | `je`, `ja`, `ju` ergeben е, я, ю, ebenso `ye`, `ya`, `yu`. `jo` bleibt й+о (MRJ7); `jö`, `jü`, `jy` ergeben й+ӧ, й+ӱ, й+ы. `y` ergibt й neben einem Vokalbuchstaben, sonst ы; die längeren Folgen `ya`, `yu`, `ye` haben Vorrang. Й+е, й+а, й+у brauchen einen Trenner (MRJ12). Nach einem Konsonanten gilt zusätzlich MRJ13. Der Regeltyp ist offen: F4 | bestätigt (2026-12-15); Regeltyp: offen |
| MRJ12 | Welche Trenner gelten? | `\` und `+` trennen mit derselben Rolle (ER-T2), wo ein Kürzel mit zwei Einzelbuchstaben kollidiert: `a\e`, `o\e`, `u\e` (а+е, о+е, у+е statt Ӓ, Ӧ, Ӱ), `s\h`, `c\h`, `z\h`, `k\h` (Buchstabe plus х), `y\e`, `y\u`, `y\a`, `y\o` (ы plus Vokal), `j\e`, `j\u`, `j\a` (й plus Vokal). Ergänzt MRJ3, das wörtlich bleibt | bestätigt (2026-12-15) |
| MRJ13 | Wann entsteht ъ automatisch? | Steht `ye`, `je`, `ya`, `ja`, `yu`, `ju`, `yo_` oder `jo_` (е, я, ю, Ё) unmittelbar nach einem Konsonanten der Ausgabe, entsteht davor ъ. Ausnahme: я, ю und ё nach н, л und т bleiben ня, ню, ля, лю, тя, тю, нё, лё, тё (Palatalisierung); Beleg für т nur für я (ӓтя), ю und ё nach т sind Annahme. Weitere Konsonanten gehören nicht zur Ausnahme, bis ein Beleg vorliegt (F7). Nach Vokal, ъ, ь, й und am Wortanfang entsteht kein ъ. Ein Trenner (`\` oder `+`) zwischen Konsonant und Vokal unterdrückt das ъ (zum Beispiel `s\yu`). Die Eingaben `''` und ``` `` ``` für ъ und `'` für ь bleiben. Belege (Wiesenmari, nicht Hill Mari): Marij orfografij pravil § 17 (Wiki FU-Lab, abgerufen 2026-12-18): ъ vor е, ю, я in Zusammensetzungen (оръеҥ, пӧръеҥ, йыръюж, Азъял, Торъял); Zorina (Introduction, Notes on individual letters 1 bis 4): пӧръеҥ, йыръюж, лювыра, ляпкаш, коля, арня, ё nur in Lehnwörtern (самолёт); Spoken Corpus of Meadow Mari: й steht in Wörtern ohne Lehnwortcharakter nur vor ы, ӧ, ӱ. Belege (Hill Mari): LangMap-Wortliste (Quelle laut Seite: Alhoniemi 1993, abgerufen 2026-12-18): ӓтя /ˈætʲa/ „Vater“, ӓрня, окня, революци; Wiktionary-Lemmaliste (Western Mari, abgerufen 2026-12-18): я nur nach т, н, л (ӓтя, ӓрня, окня, парня, лявӹрӓ); Hill-Mari-Wikipedia, Seite Мары Эл Республик (abgerufen 2026-12-18): Ortsname „У Торъял кундем“ (ъ vor я nach р); Kukhto (Abstract): kontrastives /tʲ/ im Hill Mari, das es im Wiesenmarischen nicht gibt (nach Bradley 2014, nicht gelesen). Beispiele: `pöryeng` → пӧръеҥ, `jyryuzh` → йыръюж, `arnya` → арня, `lyuvyra` → лювыра, `samolyo_t` → самолёт, `kon'yak` → коньяк (Wiesenmari); `ätya` → ӓтя, `ärnya` → ӓрня, `oknya` → окня, `revolyuci` → революци, `komp'yuter` → компьютер (Hill Mari, LangMap), `Toryal` → Торъял (Hill Mari, Hill-Mari-Wikipedia); Annahme (kein Beleg): `s\yu` → сю. Ein Beleg für ъ in Zusammensetzungen im Bergmarischen ist außer dem Ortsnamen Торъял nicht gelesen. Regeltyp 10 (HS-W12, PR #605) | bestätigt (2026-12-18): Regel, Ausnahme (я, ю, ё nach н und л), Unterdrückung durch Trenner, kein ъ nach й; Ausnahme zusätzlich nach т: bestätigt (Nutzer, Option B, F6, 2026-12-18), Beleg nur für я; keine weiteren Konsonanten bis zu einem Beleg: bestätigt (Nutzer, F7, 2026-12-18); HS-W12 in PR #605 nennt nur н und л (Abweichung, siehe Offene Punkte) |

## Hinweise

- Die Wikipedia-Seite zum Hill Mari beschreibt die Schrift als Russisch-Kyrillisch mit lautlichem Prinzip; sie nennt keine IPA-Zuordnung je Buchstabe. Das IPA der Zeichenliste stammt aus Wikipedia (en), Mari language (WM), und aus dem Aufsatz zum Hill-Mari-Alphabet (O); die Tabelle von WM gilt für das Mari insgesamt, mit Hinweisen zu Hill-Mari-Eigenheiten.
- Die Spalte "Latein" der Zeichenliste nennt die Grundform der Eingabe (ZL-Z10, Annahme). Die frühere Aussage, die Spalte entfalle, gilt nicht mehr.
- Die Quellen weichen beim IPA ab: А ist [ɑ] bei WM und [a] bei O. Für Ы und Ӹ nennt WM [ə] und [ə̟], O für Ӹ [ə] (Ы dort als "[9]", vermutlich ein Codierfehler), und ein Abstract (Kukhto) ordnet Ӹ als vorderen Vokal /ɘ/ und Ы als hinteren /ə/ ein. Entschieden: Es gelten die Werte von WM (F3, MRJ5).
- `je`, `ja`, `ju` ergeben heute й+Vokal (durch `cyrj`); neu ergeben sie е, я, ю wie `ye`, `ya`, `yu` (MRJ11). `yo` und `jo` ergeben neu beide й+о, Ё braucht `jo_` oder `yo_` (MRJ7). Die Taste `_` hat in `mrj` und in der Basis keine Rolle.
- Nach einem Konsonanten ergeben `ye`, `ya`, `yu`, `je`, `ja`, `ju`, `yo_` und `jo_` neu ъ plus Vokal (MRJ13), ausgenommen я, ю und ё nach н, л und т; ein Trenner unterdrückt das ъ. Zusammensetzungen mit я oder ю nach н, л oder т brauchen `''`, weil die Ausnahme dort greift.
- Der Code kennt für `mrj` bereits eine Kontextregel für `e` (`CTX.mrj = { e: eStart }`, `src/41-context.js`); der `CTX`-Handler bekommt die Ausgabe davor, den Text und die Position (`src/49-generic.js`) und kann die E-Regel, die y-Regel und MRJ13 tragen. `VOWELS` enthält Ӹ nicht; `e` nach Ӹ würde deshalb nicht zu э.
- Das Alphabet des Hill Mari führt laut Ocerints das Digraph нг für [ŋ]; die Eingabe `ng` ergibt н+г (Beispiel `tangyzh` → тангыж).

## Offene Punkte

- Regeltyp für die E-Regel, die y-Regel und die ъ-Regel (MRJ13): Regeltyp 10 (HS-W12) ist in PR #605 entschieden; nach dem Merge die Verweise "Regeltyp offen" ersetzen (F4).
- HS-W12 in PR #605 nennt die Ausnahme fest (я, ю und ё nach н und л); für `mrj` kommt т hinzu (F6). Die Abweichung ist gemeldet; #605 wird nur nach Freigabe geändert.
- Weitere Konsonanten in der Ausnahme: keine bis zu einem Beleg (F7, entschieden); Bradley (2014) und Alhoniemi (1993) sind online nicht zugänglich, bei Zugang prüfen.
- Weitere Belege für ъ in Zusammensetzungen im Bergmarischen suchen (bisher nur der Ortsname Торъял).
- Prüfen, ob die Eingabefolgen nach Länge sortiert sind (`keysOf`, nicht gelesen), weil die längeren Folgen `ya`, `yu`, `ye` Vorrang haben.
- Beispiele stammen aus der LangMap-Wortliste (Zweitquelle, Quelle laut Seite Alhoniemi 1993), aus Wiktionary (Б) und aus der Hill-Mari-Wikipedia (Ъ); Erstquellen für die übrigen Zeilen nachtragen (ZL-B11, ZL-B12). Ё und Щ haben kein Beispiel.
- Fragen F1 bis F7 in `bergmari-fragen.md`.
- Änderungen am Schema `mrj` nach MRJ6 bis MRJ13 (Code): offen, erst nach der URS.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "bergmari" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #414: bewusst offen (F2, 2026-12-17).

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Hill Mari language: https://en.wikipedia.org/wiki/Hill_Mari_language | Ausschnitt (Kopfdaten, Phonologie, Schrift, Alphabet) |
| Wikipedia (en), Mari language: https://en.wikipedia.org/wiki/Mari_language | Ausschnitt (Kopfdaten, Vokale, Konsonanten) |
| Ocerints, About the importance of two Hill Mari phonemes: https://www.ocerints.org/adved20_e-publication/papers/78.pdf | Ausschnitt (Alphabet mit IPA, Konsonanten, нг für [ŋ], т [t], [tʲ] oder [ʔ]; Text teils fehlerhaft codiert) |
| Kukhto, Front and center: Neutral vowels in Hill Mari: http://seas3.elte.hu/tmp/glowabstracts/glow41phon-Kukhto.pdf | Ausschnitt (Abstract, Vokale, kontrastives /tʲ/; abgerufen 2026-12-18) |
| LangMap, Горномарийский, 188 Wörter mit IPA: https://langmaps.com/ru/wordmap/mrj | Ausschnitt (Wortliste mit Auslassungen; Beispiele der Zeichenliste; abgerufen 2026-12-18) |
| Wiktionary, Category Western Mari lemmas: https://en.wiktionary.org/wiki/Category:Western_Mari_lemmas | Ausschnitt (179 Lemmata mit Auslassungen; Beispiele für Б, Palatalisierung; abgerufen 2026-12-18) |
| Wiktionary, ломбы (Western Mari): https://en.wiktionary.org/wiki/%D0%BB%D0%BE%D0%BC%D0%B1%D1%8B | Ausschnitt (Eintrag, Kategorien Botanik, Bäume; abgerufen 2026-12-18) |
| Hill-Mari-Wikipedia, Мары Эл Республик: https://mrj.wikipedia.org/wiki/%D0%9C%D0%B0%D1%80%D1%8B_%D0%AD%D0%BB_%D0%A0%D0%B5%D1%81%D0%BF%D1%83%D0%B1%D0%BB%D0%B8%D0%BA | Ausschnitt (Infobox, Ortsname Торъял; abgerufen 2026-12-18) |
| Zorina, Krylova, Jakimova, Mari Language, A Comprehensive Introduction (Kapitel Introduction, Wiesenmari): https://mari-language.univie.ac.at/book/chapters/00B.pdf | Ausschnitt (е, э, ъ, ь, Palatalisierung; abgerufen 2026-12-18) |
| Zorina u. a., Preface (Wiesenmari): https://copius.univie.ac.at/mari/omj/00.pdf | Ausschnitt (Palatalisierung nur н und л; abgerufen 2026-12-18) |
| Marij orfografij pravil (Wiki FU-Lab, Wiesenmari): http://wiki.fu-lab.ru/index.php/%D0%9E%D1%80%D1%84%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%B9_%D0%BF%D1%80%D0%B0%D0%B2%D0%B8%D0%BB | Ausschnitt (§ 17 zu ъ und ь; abgerufen 2026-12-18) |
| Meadow Mari Spoken Corpus: https://lingconlab.ru/spoken_meadow_mari/ | Ausschnitt (Hinweis zu й vor Vokal; abgerufen 2026-12-18) |
| Omniglot, Mari: https://www.omniglot.com/writing/mari.htm | Ausschnitt (Kopf; Tabelle "Hill Mari alphabet and pronunciation" nicht abgerufen) |
| Fandom: https://languages.fandom.com/wiki/Mari | Kopfdaten, kein Alphabet |
| Wikipedia (de), Mari (Sprache): https://de.wikipedia.org/wiki/Bergmari | Ausschnitt, kein Alphabet |
| Alhoniemi (1993), Grammatik des Tscheremissischen; Bradley (2014) | nicht gelesen |
| Wikipedia (ru), KNAB/ISO 9, EURPhon | nicht gelesen |
