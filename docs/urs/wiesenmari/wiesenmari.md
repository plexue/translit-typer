# Wiesenmari (mhr)

Datum: 2026-12-11, geändert 2026-12-18. Status: Entwurf. Issue: #412 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: wiesenmari-zeichenliste.md. Fragen: wiesenmari-fragen.md.

Grundlage: Zorina, Krylova, Jakimova (Alphabet), Wikipedia (en, ru) und Omniglot (Ausschnitt); Quellen siehe unten. Die Entscheidungen MHR2, MHR3 und MHR5 bis MHR10 hat der Nutzer am 2026-12-13 in den Blöcken A bis C bestätigt. MHR11 hat der Nutzer am 2026-12-15 bestätigt (Regeltyp 10, F7), MHR12 am 2026-12-18 (Regeltyp 10, HS-W12, #605 gemergt).

Gelesen am 2026-12-13: `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) und `mhr` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23). `mhr` ist `cyrj(...)` mit `ae`/`ä` (ӓ), `oe`/`ö` (ӧ), `ue`/`ü` (ӱ), `ng`/`ñ` (ҥ), `y` und `j`. `cyrj` setzt `je`, `ja`, `ju`, `jo` auf й+Vokal; die Basis liefert `yo` und `jo` als ё, `ye` als е, `ya`, `yu`, `eh`, `ts`, `sch`, `shch`, `x` und `h`, und `e` ohne Kontext als е; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

Gelesen am 2026-12-17 und 2026-12-18 (vollständig, Branch main): `src/41-context.js` (Blob-SHA 540b656f4eb3529b99a59f6a4b0c7c894da4e3c4), `src/49-generic.js` (Blob-SHA 8ee40a979b4b1fc8ca11ca8dae7f3e399d585ed7), alle Dateien in `docs/urs-allgemein/` (`zeichenlisten.md` Blob-SHA ce7eae78571844fe86015aecc1a51a750f2ce248, `hilfe-und-schema.md` Blob-SHA b5acaefe17889bdb8d73001bf8017bc48bbcd81d, `aufbau.md`, `eingabe-regeln.md`, `schema-grundsaetze.md`, `schema-struktur.md`, `README.md`) und Issue #365. Nicht gelesen: `keysOf` (Sortierung der Eingabefolgen), die Definition von `cyrj`, Tests.

Gelesen am 2026-12-18 (vollständig, Branch main nach dem Merge von #605): `docs/urs-allgemein/hilfe-und-schema.md` (Blob-SHA d61454acc9e87de3f6d8840f741107af208a5bb0).

## Stand

Stand 2026-12-18: Entwurf. Die Zeichenliste (36 Zeilen) ist in den Blöcken A bis C durchgesprochen; der Status je Zeile steht dort. MHR1 und MHR4 sind Annahme, alle übrigen Entscheidungen bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung. Die Jotierung (MHR11) kam am 2026-12-15 hinzu, das automatische ъ (MHR12) am 2026-12-18.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MHR1 | Welche Eingabe gilt? | Die Eingabe je Zeichen steht in der Spalte Eingabe der Zeichenliste; Grundlage ist das bestehende Muster des Codes. `ae` und `ä` für Ӓ entfallen, weil Ӓ nicht im Alphabet steht (Zeichenliste ohne Ӓ). `h` bleibt für Х. Offen: F1 | Annahme (2026-12-11); `h` bleibt: bestätigt (2026-12-13) |
| MHR2 | Welche Zeichen stehen in der Zeichenliste? | Die 36 Buchstaben (Zorina, Wikipedia ru), ohne die Sonderformen У', А.. und И.. der Wikipedia (en) (36 Zeilen, von Hand gezählt) | bestätigt (2026-12-13) |
| MHR3 | Trenner | `\` und `+` trennen mit derselben Rolle (ER-T2), wo ein Kürzel mit zwei Einzelbuchstaben kollidiert: `n\g` (н+г statt ҥ), `s\h` (с+х), `c\h` (ц+х statt ч), `z\h` (з+х statt ж), `k\h` (к+х statt х), `o\e` (о+е statt ӧ), `u\e` (у+е statt ӱ), `y\e`, `y\u`, `y\a`, `y\o` (ы plus Vokal statt `ye`, `yu`, `ya`, `yo`). Muster Tschetschenisch T7 und T8 | bestätigt (2026-12-13) |
| MHR4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |
| MHR5 | Wie werden е und э eingegeben? | Orthografie-Regel: `e` am Wortanfang und nach einem Vokal ergibt э, nach einem Konsonanten е. `ye` ergibt е (/je/). `eh` ergibt э. Beispiele (Zorina, Introduction, Tabelle zu е und э, abgerufen 2026-12-18): `er` → эр, `shuem` → шуэм, `yesh` → еш; Annahme: `rveze` → рвезе. Belege: Zorina, Krylova und Jakimova (е = /je/ am Wortanfang, nach Vokal, ъ und ь, sonst /e/; э = /e/); Spoken Corpus of Meadow Mari. Code heute: `CTX.mhr` hat `e: eStart` (э nur am Wortanfang, `src/41-context.js`); nach Vokal fehlt die Regel, `shuem` ergibt heute шуем. Regeltyp 10 (HS-W12): F4 | bestätigt (2026-12-13) |
| MHR6 | Wie wird Ц eingegeben? | `c` statt `ts` | bestätigt (2026-12-13) |
| MHR7 | Wie wird Щ eingegeben? | `shch`; `sch` entfällt (#562) | bestätigt (2026-12-13) |
| MHR8 | Wie werden Ъ und Ь eingegeben? | Ъ über `''` und ``` `` ```, Ь über `'` und `` ` `` (wie bei Mansisch) | bestätigt (2026-12-13) |
| MHR9 | Wie werden Ё, `yo` und `jo` eingegeben? | Ё über `jo_` und `yo_`. `yo` und `jo` ergeben й+о (zum Beispiel йошкар), denn /jo/ schreibt das Marische йо; Ё steht nur in Lehnwörtern (Zorina) | bestätigt (2026-12-13) |
| MHR10 | Welche IPA-Werte gelten? | Quelle Zorina, Krylova, Jakimova: Vokale in IPA, Konsonanten aus der finno-ugrischen Transkription von Hand umgesetzt (Annahme). Ӧ [ø], Щ [ɕ]; Л [l], [lʲ]; Н [n], [ɲ]; Е, Ю, Я mit palatalisierter Form; Г [ɡ], [ɣ]; Д [d], [ð] | bestätigt (2026-12-13); Umsetzung der Konsonanten: Annahme |
| MHR11 | Wie werden Jotierung, `j` und `y` eingegeben? | `je`, `ja`, `ju` ergeben е, я, ю, ebenso `ye`, `ya`, `yu`. `jo` bleibt й+о (MHR9); `jö`, `jü`, `jy` ergeben й+ӧ, й+ӱ, й+ы. `y` ergibt й neben einem Vokalbuchstaben, sonst ы; die längeren Folgen `ya`, `yu`, `ye` haben Vorrang. Й+е, й+а, й+у brauchen einen Trenner (`j\e`, `j+a`; MHR3). Nach einem Konsonanten gilt zusätzlich MHR12. Der Regeltyp der y-Regel ist Regeltyp 10 (HS-W12): F7 | bestätigt (2026-12-15); Regeltyp: Regeltyp 10 (HS-W12) |
| MHR12 | Wann entsteht ъ automatisch? | Steht `ye`, `je`, `ya`, `ja`, `yu`, `ju`, `yo_` oder `jo_` (е, я, ю, ё) unmittelbar nach einem Konsonanten der Ausgabe, entsteht davor ъ. Ausnahme: я, ю und ё nach н und л bleiben ня, ню, ля, лю, нё, лё (Palatalisierung). Nach Vokal, ъ, ь, й und am Wortanfang entsteht kein ъ. Ein Trenner (`\` oder `+`) zwischen Konsonant und Vokal unterdrückt das ъ (zum Beispiel `t\yu`). Die Eingaben `''` und ``` `` ``` für ъ und `'` für ь bleiben. Belege: Marij orfografij pravil § 17 (Wiki FU-Lab, abgerufen 2026-12-18): ъ nach festem Konsonanten vor е, ю, я in Zusammensetzungen (йолъече, оръеҥ, пӧръеҥ, йыръюж, Азъял, Торъял, Оръю, Оръюл); Zorina (Introduction, Notes on individual letters 1 bis 4): пӧръеҥ, йыръюж, лювыра, ляпкаш, коля, арня (ю, я nach н, л zeigen Palatalisierung) und ё nur in Lehnwörtern (ёршик, самолёт); Spoken Corpus of Meadow Mari: й steht in Wörtern ohne Lehnwortcharakter nur vor ы, ӧ, ӱ (йылме, йӧраташ, йӱлаташ). Beispiele: `pöryeng` → пӧръеҥ, `jyryuzh` → йыръюж, `arnya` → арня, `lyuvyra` → лювыра, `samolyo_t` → самолёт, `kon'yak` → коньяк (Lehnwort, ь über `'`); Annahme (kein Beleg): `t\yu` → тю. Regeltyp 10 (HS-W12, gemergt mit #605) | bestätigt (2026-12-18): Regel, Ausnahme (я, ю, ё nach н und л), Unterdrückung durch Trenner, kein ъ nach й |

## Hinweise

- IPA: Für Ӧ nennt Zorina [ø], Wikipedia (en) /œ/ und der Spoken Corpus [ɵ]; für Щ nennt Zorina /š́/, der Corpus [t͡ɕ]. Die Liste folgt Zorina (MHR10).
- Die Sonderformen У', А.. und И.. stehen nur in Wikipedia (en), ohne Erläuterung; Zorina nennt 36 Buchstaben ohne sie, Wikipedia (ru) führt sie nicht. Sie sind nicht in der Zeichenliste (MHR2).
- Die Spalte "Latein" der Zeichenliste nennt die Grundeingabe (ZL-Z10). Die frühere Abweichung von Z1 entfällt.
- `yo` und `jo` ergeben heute verschieden: `jo` → й+о (durch `cyrj`), `yo` → ё (Basis). Neu ergeben beide й+о; Ё braucht `jo_` oder `yo_` (MHR9). Die Taste `_` hat in `mhr` und in der Basis keine Rolle.
- `je`, `ja`, `ju` ergeben heute й+Vokal (durch `cyrj`); neu ergeben sie е, я, ю wie `ye`, `ya`, `yu` (MHR11). Die Eingabe `y` ist heute nur für Ы belegt (Zeichenliste, Zeilen 11 und 32); neu ergibt sie neben einem Vokalbuchstaben й.
- Nach einem Konsonanten ergeben `ye`, `ya`, `yu`, `je`, `ja`, `ju`, `yo_` und `jo_` neu ъ plus Vokal (MHR12), ausgenommen я, ю und ё nach н und л; ein Trenner unterdrückt das ъ. Die bisherigen Beispiele mit `''` (`pör''yeng`, `jyr''yuzh`) bleiben gültig, weil nach ъ kein zweites ъ entsteht. Zusammensetzungen mit я oder ю nach н oder л brauchen `''`, weil die Ausnahme dort greift.
- Beispiele: echte Wörter nach ZL-B11. In den Zeilen З, Ф, Х, Ц und Щ ist die kyrillische Schreibung der Beispiele Annahme (die Quellen nennen nur Transkription oder nichts). Б hat nur Lehnwörter als Beispiele.
- Beispiele mit Wortanfang oder Vokal vor `e` (zum Beispiel `eryk`, `elyshte`, `poet`) setzen MHR5 voraus. Der Code kennt für `mhr` nur `CTX.mhr = { e: eStart }` (э am Wortanfang, nicht nach Vokal; `src/41-context.js`); der `CTX`-Handler bekommt die Ausgabe davor, den Text und die Position (`src/49-generic.js`) und kann die E-Regel, die y-Regel und MHR12 tragen. `VOWELS` enthält die Vokale des Wiesenmarischen.

## Offene Punkte

- Die Parameter von Regeltyp 10 (HS-W12, gemergt mit #605) sind Entwurf.
- Prüfen, ob die Eingabefolgen nach Länge sortiert sind (`keysOf`, nicht gelesen), weil die längeren Folgen `ya`, `yu`, `ye` Vorrang haben.
- Beispiele: Annahme in fünf Zeilen (З, Ф, Х, Ц, Щ), Б ist Entwurf (F6).
- Fragen F1, F3, F4, F6 und F7 in `wiesenmari-fragen.md`.
- Änderungen am Schema `mhr` nach MHR1 bis MHR12 (Code): offen, erst nach der URS.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "wiesenmari" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #412: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Zorina, Krylova, Jakimova: Mari Language, A Comprehensive Introduction (Kapitel Introduction): https://mari-language.univie.ac.at/book/chapters/00B.pdf | Ausschnitt (Alphabet, е, э, ъ, ь, Laute, Palatalisierung; erneut abgerufen 2026-12-18) |
| Marij orfografij pravil (Wiki FU-Lab): http://wiki.fu-lab.ru/index.php/%D0%9E%D1%80%D1%84%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%B9_%D0%BF%D1%80%D0%B0%D0%B2%D0%B8%D0%BB | Ausschnitt (§ 17 zu ъ und ь; abgerufen 2026-12-18) |
| Wikipedia (en), Meadow Mari language: https://en.wikipedia.org/wiki/Meadow_Mari_language | Ausschnitt (Alphabet, Vokale) |
| Wikipedia (ru), Марийская письменность: https://ru.wikipedia.org/wiki/Марийская_письменность | vollständig |
| Omniglot, Mari: https://www.omniglot.com/writing/mari.htm | Ausschnitt (Beispieltext Wiesenmari; Buchstabentabelle nicht abgerufen) |
| Fandom: https://languages.fandom.com/wiki/Mari | Kopfdaten, kein Alphabet |
| Meadow Mari Spoken Corpus: https://lingconlab.ru/spoken_meadow_mari/ | Ausschnitt (Tabelle 1, einzelne Zeilen; Hinweis zu й vor Vokal, abgerufen 2026-12-18) |
| Marij muter: https://pirogovlab.ru/marij-muter/slovar/ | Ausschnitt (Б-Wörter) |
| LangMap: https://langmaps.com/ru/wordmap/mhr | Ausschnitt (кагаз) |
| Wiktionary, Eastern Mari adjectives und nouns | Ausschnitt (Б-Wörter) |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
