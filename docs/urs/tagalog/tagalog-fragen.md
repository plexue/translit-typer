# Tagalog (Baybayin), offene Fragen (Stand 2026-12-18)

Issue: #627. Zeichenliste: `tagalog-zeichenliste.md`. Status: Entwurf. Nach ZL-B13 wird ohne Beispiele keine Entscheidung erbeten; solche Punkte stehen unter "Noch nicht stellbar".

## Entschieden (2026-12-18)

- IPA der Zeilen 1 bis 3: Variante B (Omniglot, Tagalog); Zeile 14: `[ɾ], [r]` (Nutzer, Option C).
- Eingabe `r` ergibt ᜍ (Nutzer, Option A).
- Endkonsonanten: Varianten A (Standard, U+1715), B (U+1714) und C (ohne Zeichen), zwischen denen der Nutzer umschaltet; Regeltyp 12 (HS-W14, Branch `docs-regeltyp-12-endkonsonant`).

## Stellbar

1. Notation von Variante C: Zeile 22 im Abschnitt Variante C trägt die Regel "Endkonsonant (Zeichen: keines)", obwohl kein Zeichen entsteht. Optionen: (A) wie im Entwurf; (B) Regel "-" in Zeile 22, die Auslassung steht nur in HS-W14 und in den Hinweisen; (C) eine eigene Zeile ohne Zeichen. Beispiele (Nachbildung der Schema-Regeln, fsymbols.com): kakampi → ᜃᜃᜉᜒ; baybayin → ᜊᜊᜌᜒ; salamat → ᜐᜎᜋ.
2. Punkt (Zeile 25): Heute ergibt `.` nur am Wortende oder vor Leerraum ᜶, sonst bleibt `.` unverändert. Optionen: (A) wie heute; (B) jeder Punkt ᜶. Beispiele (Omniglot, Tagalog, Beispieltext; Nachbildung): "mga karapatan." → A: ᜋ᜕ᜄ ᜃᜍᜉᜆᜈ᜕᜶, B: gleich; "3.5" → A: 3.5, B: 3᜶5.

## Noch nicht stellbar

3. Eingabe für ᜟ (Zeile 23): kein belegtes Wort mit dem Zeichen gefunden; Wikipedia (en), Baybayin nennt die Sambal-Herkunft (Zambales).
4. Apostrophkürzungen (tao'y, sila'y, isa't im Omniglot-Beispieltext): heute bleibt `'` unverändert; die Baybayin-Schreibung ist nicht belegt.
5. Verhalten von Regeltyp 12 vor dem Trenner `+` oder `\`: Der Code überspringt `\`; `+` gelesen: nein. Beispiele nach dem Lesen von `src/49-generic.js`.
6. `ñ` ergibt `ny` (ᜈ plus ᜌ): Beleg fehlt.
7. Beispiele für `w` in Wortmitte und `r` ohne Endkonsonant: belegte Wörter fehlen (ZL-B11).
8. Erstquellen in der Schrift (ZL-B12 Punkt 2): nicht gelesen; Links zu languages.fandom.com und eurphon.info nicht geprüft.
