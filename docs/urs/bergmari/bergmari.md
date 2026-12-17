# Bergmari (mrj)

Datum: 2026-12-11, geändert 2026-12-16. Status: Entwurf. Issue: #414 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: bergmari-zeichenliste.md. Fragen: bergmari-fragen.md.

Grundlage: Wikipedia (en), Hill Mari language (Writing system, Alphabet). Für das IPA: Wikipedia (en), Mari language, und ein Aufsatz zum Hill-Mari-Alphabet (siehe Quellen). Omniglot wurde nur im Kopf gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe MRJ1 und F1). MRJ6 bis MRJ12 hat der Nutzer am 2026-12-15 bestätigt; MRJ1 bis MRJ5 sind Annahme.

Gelesen am 2026-12-11: `mrj` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7, nur ein Ausschnitt) ist `cyrj(...)` mit `ae`/`ä` (ӓ), `oe`/`ö` (ӧ), `ue`/`ü` (ӱ), `ÿ`/`y:` (ӹ), `y` und `j`. Die Basis (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen russischen Buchstaben; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

Gelesen am 2026-12-15 (vollständig): `src/32-cyrillic-kartvelian.js` (Blob-SHA 11d12b7859c6a72b059f4ee4ffb201e28f890742; `mrj` unverändert), `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9), `docs/urs-allgemein/zeichenlisten.md` (Blob-SHA 04348105e4cf5b5c0aa1a87244165040483d99e3), `docs/urs-allgemein/eingabe-regeln.md` (Blob-SHA 18b3f9b08097cb18b2d644cf93eb808430642a96) und `docs/urs/wiesenmari/wiesenmari.md` (Blob-SHA 662113b2246211fae512b5abee320b1033ec6b96). Die Definition von `cyrj` wurde nicht gefunden. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md, `docs/urs-allgemein/aufbau.md`, `hilfe-und-schema.md`, `schema-grundsaetze.md` und `README.md`.

## Stand

Stand 2026-12-16: Entwurf. MRJ1 bis MRJ5 sind Annahme oder Entwurf, MRJ6 bis MRJ12 sind bestätigt (2026-12-15). Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MRJ1 | Welche Eingabe gilt? | Bestehendes Muster: `ae` und `ä` für Ӓ, `oe` und `ö` für Ӧ, `ue` und `ü` für Ӱ, `ÿ` und `y:` für Ӹ, sonst die Eingabe des russischen Alphabets. Offen: F1 | Annahme (2026-12-11) |
| MRJ2 | Welche Zeichen stehen in der Zeichenliste? | Die 37 Buchstaben der Wikipedia-Tabelle (von Hand gezählt). Ҥ steht nicht im Alphabet | Annahme (2026-12-11) |
| MRJ3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `a\e` für а+е statt Ӓ, `s\h` für с+х (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MRJ4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |
| MRJ5 | Welche IPA-Werte gelten? | Vokale und Konsonanten nach Wikipedia (en), Mari language, Varianten nach dem Aufsatz zum Hill-Mari-Alphabet. Ъ und Ь haben keinen Lautwert. Ё [jo] und Щ [ʃʲː] sind Annahme. Е [e], [je], [ʲe], Ю [u], [ju], [ʲu], Я [a], [ja], [ʲa] und Л [l], [lʲ], [ʎ] enthalten die Werte des Wiesenmarischen (MHR10: [je], [ʲe], [ʲu], [ʲa], [lʲ]) als Annahme; [ʎ] bleibt aus Wikipedia (en) und dem Aufsatz. Offen: F3 | Annahme (2026-12-16) |
| MRJ6 | Wie werden е und э eingegeben? | `e` am Wortanfang und nach einem Vokal ergibt э, nach einem Konsonanten е (wie MHR5). `ye` und `je` ergeben е, `eh` ergibt э. Ein Beleg für das Bergmarische ist nicht gelesen. Offen: F4 | bestätigt (2026-12-15) |
| MRJ7 | Wie werden Ё, `yo` und `jo` eingegeben? | Ё über `jo_` und `yo_`. `yo` und `jo` ergeben й+о (wie MHR9) | bestätigt (2026-12-15) |
| MRJ8 | Wie wird Ц eingegeben? | `c` statt `ts` | bestätigt (2026-12-15) |
| MRJ9 | Wie wird Щ eingegeben? | Nur `shch`; `sch` entfällt (wie MHR7, #562) | bestätigt (2026-12-15) |
| MRJ10 | Wie werden Ъ und Ь eingegeben? | Ъ über `''` und ``` `` ```, Ь über `'` und `` ` `` (wie MHR8) | bestätigt (2026-12-15) |
| MRJ11 | Wie werden Jotierung, `j` und `y` eingegeben? | `je`, `ja`, `ju` ergeben е, я, ю, ebenso `ye`, `ya`, `yu`. `jo` bleibt й+о (MRJ7); `jö`, `jü`, `jy` ergeben й+ӧ, й+ӱ, й+ы. `y` ergibt й neben einem Vokalbuchstaben, sonst ы; die längeren Folgen `ya`, `yu`, `ye` haben Vorrang. Й+е, й+а, й+у brauchen einen Trenner (MRJ12). Der Regeltyp ist offen: F4 | bestätigt (2026-12-15); Regeltyp: offen |
| MRJ12 | Welche Trenner gelten? | `\` und `+` trennen mit derselben Rolle (ER-T2), wo ein Kürzel mit zwei Einzelbuchstaben kollidiert: `a\e`, `o\e`, `u\e` (а+е, о+е, у+е statt Ӓ, Ӧ, Ӱ), `s\h`, `c\h`, `z\h`, `k\h` (Buchstabe plus х), `y\e`, `y\u`, `y\a`, `y\o` (ы plus Vokal), `j\e`, `j\u`, `j\a` (й plus Vokal). Ergänzt MRJ3, das wörtlich bleibt | bestätigt (2026-12-15) |

## Hinweise

- Die Wikipedia-Seite zum Hill Mari beschreibt die Schrift als Russisch-Kyrillisch mit lautlichem Prinzip; sie nennt keine IPA-Zuordnung je Buchstabe. Das IPA der Zeichenliste stammt aus Wikipedia (en), Mari language (WM), und aus dem Aufsatz zum Hill-Mari-Alphabet (O); die Tabelle von WM gilt für das Mari insgesamt, mit Hinweisen zu Hill-Mari-Eigenheiten.
- Die Spalte "Latein" der Zeichenliste nennt die Grundform der Eingabe (ZL-Z10, Annahme). Die frühere Aussage, die Spalte entfalle, gilt nicht mehr.
- Die Quellen weichen beim IPA ab: А ist [ɑ] bei WM und [a] bei O. Für Ы und Ӹ nennt WM [ə] und [ə̟], O für Ӹ [ə] (Ы dort als "[9]", vermutlich ein Codierfehler), und ein Abstract (Kukhto) ordnet Ӹ als vorderen Vokal /ɘ/ und Ы als hinteren /ə/ ein (F3).
- `je`, `ja`, `ju` ergeben heute й+Vokal (durch `cyrj`); neu ergeben sie е, я, ю wie `ye`, `ya`, `yu` (MRJ11). `yo` und `jo` ergeben neu beide й+о, Ё braucht `jo_` oder `yo_` (MRJ7). Die Taste `_` hat in `mrj` und in der Basis keine Rolle.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen), insbesondere die E-Regel (MRJ6) und die y-Regel (MRJ11).
- Regeltyp für die E-Regel und die y-Regel nach HS-W6: erst Entscheidung in `docs/urs-allgemein/`, dann Code (F4).
- Beispiele fehlen, weil kein Text gelesen wurde; aus einem gelesenen Text nachtragen (ZL-B11).
- Fragen F1 bis F4 in `bergmari-fragen.md`.
- Änderungen am Schema `mrj` nach MRJ6 bis MRJ12 (Code): offen, erst nach der URS.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "bergmari" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #414: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Hill Mari language: https://en.wikipedia.org/wiki/Hill_Mari_language | Ausschnitt (Kopfdaten, Phonologie, Schrift, Alphabet) |
| Wikipedia (en), Mari language: https://en.wikipedia.org/wiki/Mari_language | Ausschnitt (Kopfdaten, Vokale, Konsonanten) |
| Ocerints, About the importance of two Hill Mari phonemes: https://www.ocerints.org/adved20_e-publication/papers/78.pdf | Ausschnitt (Alphabet mit IPA, Konsonanten; Text teils fehlerhaft codiert) |
| Kukhto, Front and center: Neutral vowels in Hill Mari: http://seas3.elte.hu/tmp/glowabstracts/glow41phon-Kukhto.pdf | Ausschnitt (Abstract, Vokale) |
| Omniglot, Mari: https://www.omniglot.com/writing/mari.htm | Ausschnitt (Kopf; Tabelle "Hill Mari alphabet and pronunciation" nicht abgerufen) |
| Fandom: https://languages.fandom.com/wiki/Mari | Kopfdaten, kein Alphabet |
| Wikipedia (de), Mari (Sprache): https://de.wikipedia.org/wiki/Bergmari | Ausschnitt, kein Alphabet |
| Wikipedia (ru), KNAB/ISO 9, EURPhon | nicht gelesen |
