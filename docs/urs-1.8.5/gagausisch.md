# Gagausisch (Version 1.8.5)

Issue: #322 (Gagausisch (Kyrillisch) überarbeiten), Label bestandssystem, Meilenstein 1.8.5. Zeichenliste: gagausisch-zeichenliste.md. Fragen: gagausisch-fragen.md.

Stand: 2026-12-07. Status: Entwurf.

## Entscheidungen

| Datum | Entscheidung | Status |
|---|---|---|
| 2026-12-07 | Version 1.8.5 | bestätigt |
| 2026-12-07 | Branch docs-urs-gagausisch | bestätigt |
| 2026-12-07 | `j` ergibt ж (Antwort B auf F1) | bestätigt |
| 2026-12-07 | `ı` ergibt immer ы. `y` ergibt й, außer ohne Vokalbuchstaben davor und danach (dann ы). Beleg: Lehrbuch 6. Klasse (y' ist Konsonant, ı ist Vokal), Sprachführer 2016 (Y y = й, I ı = ы), alle gelesenen Texte | Entwurf |
| 2026-12-07 | `ya`, `yu`, `yo` ergeben йа, йу, йо; я, ю, ё über `ya_`, `yu_`, `yo_` (F2) | Entwurf |

## Ist-Stand

Gelesen am 2026-12-07 auf main (Commit ecb6666).

- Schema `gag`, Label „Gagausisch (Kyrillisch)“, in `src/33a-cyrillic-v65.js` (Blob 63ee41d0), 52 Zuordnungen.
- Eintrag in `REGIONS` (Osteuropa, `src/34-regions.js`) und `SCRIPTGROUPS` (Kyrillisch, `src/35-scriptgroups.js`).
- Beispiel in `src/40a-examples-v65.js`: `ä ö ü dj dzh ç ş zh y j`. Eintrag `gag` in `tests/golden.json` (nicht vollständig gelesen).
- Kein Schema für die lateinische Schrift.
- Es fehlen Eingaben für `ı`, `ê` und `ţ`.
- Abweichend von den Quellen: `j` ergibt й (Quellen: ж), `y` ergibt ы (Quellen: й), `c` ergibt ц (Quellen: ӂ), `ya`, `yu`, `yo` ergeben я, ю, ё (einheimische Wörter: й plus Vokal).

## Schriftsystem

Kyrillisch (1957 bis 1993, 37 Buchstaben) und Latein (seit 1993, 31 Buchstaben, am Türkischen ausgerichtet). Die Grundsätze G1 bis G4 aus `docs/urs-allgemein/schema-grundsaetze.md` gelten.

## Quellen

| Quelle | Lesestand |
|---|---|
| Omniglot https://www.omniglot.com/writing/gagauz.htm | vollständig (Text); Buchstabentabellen als Text nicht lesbar |
| Wikipedia en, Gagauz alphabet | vollständig |
| Wikipedia en, Gagauz language | Ausschnitt (Phonologie) |
| Wikipedia de, Gagausische Sprache | vollständig |
| Wikipedia ru, Гагаузский язык | vollständig |
| Wikipedia ru, Гагаузская письменность https://ru.wikipedia.org/wiki/Гагаузская_письменность | vollständig |
| eurphon.info https://eurphon.info/languages/html?lang_id=272 | vollständig |
| languages.fandom.com | nicht gelesen (keine passende Seite gefunden) |
| Russisch-gagausischer Sprachführer 2016 (glk.md) | Ausschnitt (Seiten 1 bis 30 von 185) |
| Lehrbuch 6. Klasse 2024 (mec.gov.md) | Ausschnitt (ca. Seiten 1 bis 25) |
| Antem, Gagauz dilini üüreneriz 2020 | Ausschnitt (Seiten 1 bis 44 von 52) |
| Kuşoğlu, Oglan hem Mari Kız 2024 (Dergipark) | Ausschnitt |
| Wikisource, Gagauz büülü masal | vollständig |
| Özkan 2013 (Turkish Studies 8/9) | vollständig |
| Studfile, Бытовая лексика гагаузского языка https://studfile.net/preview/5051808/page:7/ | Ausschnitt (Seite 7 von 10) |
| gag.wikipedia.org (Gagauz dili, Gagauz Yeri, Komrat) | vollständig |
| gagauz.online (Startseite) | Ausschnitt |
| znayshov.com, laf.md, ACL-Anthology L18-1411, DBS-Bibel, KDU-PDF, dokumen.pub (Regeln der Orthographie 2014) | nicht gelesen (Abruf fehlgeschlagen) |

## Offene Punkte

Siehe gagausisch-fragen.md.
