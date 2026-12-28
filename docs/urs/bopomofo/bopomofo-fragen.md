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
| F1 | Welche Latein-Eingabe gilt für Taiwanesisch, Hakka und Kantonesisch? | Taiwanesisch: Tâi-lô mit ASCII-Zeichen (E2). Hakka und Kantonesisch: noch kein Vorschlag | Taiwanesisch geklärt (Nutzer, Option A, 2026-12-28); Hakka und Kantonesisch offen |
| F2 | Gehören die Zeichen für Hmu und Ge (U+31B8 bis U+31BA) zum Umfang? #628 nennt nur Taiwanesisch, Hakka, Kantonesisch | Noch kein Vorschlag | offen |
| F3 | Eigene Schema-Ids je Sprache oder ein Schema `bopo` mit Variantenschalter? | Noch kein Vorschlag (Vergleich: Batak E15, `docs/urs/batak/batak.md`) | offen |
