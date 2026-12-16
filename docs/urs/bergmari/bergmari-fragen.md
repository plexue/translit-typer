# Bergmari, Fragen

Issue: #414. Hauptdatei: bergmari.md. Stand: 2026-12-16.

| Nr. | Frage | Vorschlag | Status |
|-----|-------|-----------|--------|
| F1 | Bleibt das bestehende Muster der Eingabe (`ae`/`ä` für Ӓ, `ÿ`/`y:` für Ӹ)? | Ja (MRJ1) | offen (Entwurf, 2026-12-11) |
| F2 | Welchen Meilenstein bekommt #414? | Offen lassen, wie bei #386, #388, #390 | offen (Entwurf, 2026-12-11) |
| F3 | Welche IPA-Werte gelten für А, Ы und Ӹ, wo die Quellen abweichen? | А [ɑ] (Wikipedia en, Mari language; der Aufsatz zum Hill-Mari-Alphabet nennt [a]). Ы [ə] und Ӹ [ə̟] (Wikipedia en, Mari language). Kukhto ordnet Ӹ als vorderen Vokal [ɘ] und Ы als hinteren [ə] ein; der Aufsatz nennt für Ӹ [ə] (MRJ5) | offen (Entwurf, 2026-12-15) |
| F4 | Welchen Regeltyp brauchen die E-Regel (MRJ6) und die y-Regel (MRJ11) in der Engine, und wie wirkt die E-Regel nach ъ und ь? `engine.js` ist nicht gelesen; die Basis liefert `e` → е und `y` → ы ohne Kontext. Ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/` (HS-W6), dann Code. Beim Wiesenmarischen entsprechen F4 und F7 | Erst `engine.js` lesen; mit F4 und F7 des Wiesenmarischen gemeinsam entscheiden, damit beide Schriften denselben Regeltyp nutzen | offen (Entwurf, 2026-12-16) |
