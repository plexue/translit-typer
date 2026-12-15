# Bergmari (mrj)

Datum: 2026-12-11, geändert 2026-12-15. Status: Entwurf. Issue: #414 (Teil von #386). Vorbild: `docs/urs/awarisch/awarisch.md` (Branch docs-urs-dagestan-1, Issue #396).

Zeichenliste: bergmari-zeichenliste.md. Fragen: bergmari-fragen.md.

Grundlage: Wikipedia (en), Hill Mari language (Writing system, Alphabet). Für das IPA: Wikipedia (en), Mari language, und ein Aufsatz zum Hill-Mari-Alphabet (siehe Quellen). Omniglot wurde nur im Kopf gelesen. Die Eingabe folgt dem bestehenden Muster des Codes. Das ist ein Vorschlag, der Nutzer hat ihn noch nicht ausdrücklich bestätigt (siehe MRJ1 und F1).

Gelesen am 2026-12-11: `mrj` in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7, nur ein Ausschnitt) ist `cyrj(...)` mit `ae`/`ä` (ӓ), `oe`/`ö` (ӧ), `ue`/`ü` (ӱ), `ÿ`/`y:` (ӹ), `y` und `j`. Die Basis (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen russischen Buchstaben; `c` ist nicht belegt. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

Gelesen am 2026-12-15 (vollständig): `src/32-cyrillic-kartvelian.js` (Blob-SHA 11d12b7859c6a72b059f4ee4ffb201e28f890742; `mrj` unverändert), `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9), `docs/urs-allgemein/zeichenlisten.md` (Blob-SHA 04348105e4cf5b5c0aa1a87244165040483d99e3), `docs/urs-allgemein/eingabe-regeln.md` (Blob-SHA 18b3f9b08097cb18b2d644cf93eb808430642a96) und `docs/urs/wiesenmari/wiesenmari.md` (Blob-SHA 662113b2246211fae512b5abee320b1033ec6b96). Die Definition von `cyrj` wurde nicht gefunden. Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md, `docs/urs-allgemein/aufbau.md`, `hilfe-und-schema.md`, `schema-grundsaetze.md` und `README.md`.

## Stand

Stand 2026-12-15: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft. "heute" in der Zeichenliste beschreibt den Code nach Lesen, nicht nach Berechnung.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| MRJ1 | Welche Eingabe gilt? | Bestehendes Muster: `ae` und `ä` für Ӓ, `oe` und `ö` für Ӧ, `ue` und `ü` für Ӱ, `ÿ` und `y:` für Ӹ, sonst die Eingabe des russischen Alphabets. Offen: F1 | Annahme (2026-12-11) |
| MRJ2 | Welche Zeichen stehen in der Zeichenliste? | Die 37 Buchstaben der Wikipedia-Tabelle (von Hand gezählt). Ҥ steht nicht im Alphabet | Annahme (2026-12-11) |
| MRJ3 | Trenner | `\` trennt, wo ein Kürzel mit zwei Einzelbuchstaben kollidiert, zum Beispiel `a\e` für а+е statt Ӓ, `s\h` für с+х (Muster Tschetschenisch T7 und T8) | Annahme (2026-12-11) |
| MRJ4 | Welche Schriften? | Nur Kyrillisch | Annahme (2026-12-11) |
| MRJ5 | Welche IPA-Werte gelten? | Vokale und Konsonanten nach Wikipedia (en), Mari language, Varianten nach dem Aufsatz zum Hill-Mari-Alphabet. Ъ und Ь haben keinen Lautwert. Е ohne [j], Ё, Ю und Я ([jo], [ju], [ja]) und Щ ([ʃʲː]) sind Annahme. Offen: F3 | Annahme (2026-12-15) |

## Hinweise

- Die Wikipedia-Seite zum Hill Mari beschreibt die Schrift als Russisch-Kyrillisch mit lautlichem Prinzip; sie nennt keine IPA-Zuordnung je Buchstabe. Das IPA der Zeichenliste stammt aus Wikipedia (en), Mari language (WM), und aus dem Aufsatz zum Hill-Mari-Alphabet (O); die Tabelle von WM gilt für das Mari insgesamt, mit Hinweisen zu Hill-Mari-Eigenheiten.
- Die Spalte "Latein" der Zeichenliste nennt die Grundform der Eingabe (ZL-Z10, Annahme). Die frühere Aussage, die Spalte entfalle, gilt nicht mehr.
- Die Quellen weichen beim IPA ab: А ist [ɑ] bei WM und [a] bei O. Für Ы und Ӹ nennt WM [ə] und [ə̟], O für Ӹ [ə] (Ы dort als "[9]", vermutlich ein Codierfehler), und ein Abstract (Kukhto) ordnet Ӹ als vorderen Vokal /ɘ/ und Ы als hinteren /ə/ ein (F3).

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Beispiele fehlen, weil kein Text gelesen wurde; aus einem gelesenen Text nachtragen (ZL-B11).
- Fragen F1, F2 und F3 in `bergmari-fragen.md`.
- Abgleich der Eingabe mit den Wiesenmari-Entscheidungen MHR5 bis MHR9 (Ц, Щ, Ъ, Ь, Ё, E-Regel): nicht entschieden.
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
