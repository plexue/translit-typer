# Bopomofo: Fragen

Datum: 2026-12-28. Issue: #628. Status: Entwurf. Nur diese Datei und `bopomofo.md` führen offene Punkte.

## Frage 1: Quellenstand und Widersprüche

Gelesen: `src/31-bopomofo-lisu.js` (vollständig), `docs/urs-allgemein/zeichenlisten.md` (vollständig), Issue #628 (vollständig); Ausschnitt: en.wikipedia.org (Bopomofo Extended, Taiwanese Phonetic Symbols, Cantonese bopomofo, Pha̍k-fa-sṳ). Nicht gelesen: Unicode-Block Bopomofo, Quellen zu Hmu und Ge.

Widersprüche:

- ㄐ und ㄒ: Taiwanesisch [t͡ɕ] und [ɕ], Kantonesisch [t͡s] und [s].
- ㄏ: Taiwanesisch [h], Mandarin [x].
- Hakka: ch, chh, s vor i als ㄐ ㄑ ㄒ, sonst ㄗ ㄘ ㄙ.
- Hakka ṳ: ㄭ (Pha̍k-fa-sṳ) gegen ㆨ (Zeichensammlung, "ii").
- Tonzeichen: ˊ ist Ton 2 im Mandarin, Ton 5 im Taiwanesischen, Ton 4 im Kantonesischen.

## Verhaltensfragen

| Nr. | Frage | Antwort oder Vorschlag | Status |
|---|---|---|---|
| F1 | Welche Latein-Eingabe gilt für Taiwanesisch, Hakka und Kantonesisch? | Taiwanesisch: Tâi-lô mit ASCII-Zeichen (E2). Hakka: Hakka Pinyin System (E3). Kantonesisch: Jyutping mit Tonziffern (E4) | geklärt (Nutzer, Option A je Sprache, 2026-12-28) |
| F2 | Gehören die Zeichen für Hmu und Ge (U+31B8 bis U+31BA) zum Umfang? #628 nennt nur Taiwanesisch, Hakka, Kantonesisch | Nein, Umfang wie #628 (E6) | geklärt (Nutzer, Option A, 2026-12-28) |
| F3 | Eigene Schema-Ids je Sprache oder ein Schema `bopo` mit Variantenschalter? | Ein Schema mit Variantenschalter (E5); Schlüssel und Titel Annahme | geklärt (Nutzer, Option A, 2026-12-28) |
| F4 | Welche Tonschreibung gilt für Hakka? (Taiwanesisch: Tonziffern, E7; Kantonesisch: Tonziffern, E4) | Tonziffern 1 bis 7 (E8); Zuordnung Annahme | geklärt (Nutzer, Option B mit Ziffer 7, 2026-12-28) |
| F5 | Welche Zeichen gelten für Hakka `v` und `ng`: ㄪ und ㄫ (Bopomofo-Block) oder 万 und 兀 (amtlich)? | ㄪ und ㄫ (E9) | geklärt (Nutzer, Option A, 2026-12-28) |
| F6 | Wie bildet die Hakka-Tonschreibung die Tonklassen der Dialekte ab? | Zweiter Schalter "Dialekt", Ziffern nach Spaltenfolge je Dialekt (E10) | geklärt (Nutzer, Option A, 2026-12-28) |
| F7 | Welche Zeichen setzt die Hakka-Ausgabe für die Töne? | Tonmarke des Dialekts hinter die Silbe (E11) | geklärt (Nutzer, Option A, 2026-12-28) |
| F8 | Welches Zeichen ergibt Taiwanesisch `o`: ㄜ (englische Quelle) oder ㄛ (Ministerium)? | ㄜ (T26) | geklärt (Nutzer, Option A, 2026-12-28) |
