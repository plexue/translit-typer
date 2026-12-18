# Bergmari, Fragen

Issue: #414. Hauptdatei: bergmari.md. Stand: 2026-12-18.

| Nr. | Frage | Vorschlag | Status |
|-----|-------|-----------|--------|
| F1 | Bleibt das bestehende Muster der Eingabe (`ae`/`ä` für Ӓ, `ÿ`/`y:` für Ӹ)? | Ja (MRJ1) | entschieden (2026-12-17): Ja |
| F2 | Welchen Meilenstein bekommt #414? | Offen lassen, wie bei #386, #388, #390 | entschieden (2026-12-17): offen lassen |
| F3 | Welche IPA-Werte gelten für А, Ы und Ӹ, wo die Quellen abweichen? | А [ɑ] (Wikipedia en, Mari language; der Aufsatz zum Hill-Mari-Alphabet nennt [a]). Ы [ə] und Ӹ [ə̟] (Wikipedia en, Mari language). Kukhto ordnet Ӹ als vorderen Vokal [ɘ] und Ы als hinteren [ə] ein; der Aufsatz nennt für Ӹ [ə] (MRJ5) | entschieden (2026-12-17): die Werte von Wikipedia (MRJ5) |
| F4 | Welchen Regeltyp brauchen die E-Regel (MRJ6), die y-Regel (MRJ11) und die ъ-Regel (MRJ13)? Befund (gelesen: `src/41-context.js`, `src/49-generic.js`, `hilfe-und-schema.md`): Der Code hat mit `CTX` einen Kontextmechanismus; `CTX.mrj` hat `e: eStart` (э nur am Wortanfang). Der Handler bekommt die Ausgabe davor, den Text und die Position und kann alle drei Regeln tragen; ein neuer Algorithmus ist nicht nötig. HS-W6 nennt Regeltypen nur für zehn andere Schriften; ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/`, dann Code. Beim Wiesenmarischen entsprechen F4 und F7 | Option 1: neuer Regeltyp "Kontextbuchstabe" in `hilfe-und-schema.md`, Eintrag in der Spalte Regel, Handler aus der URS erzeugt (passt zu HS-W1, HS-W6). Option 2: kein Regeltyp, Regeln nur als Hinweis, Handler von Hand, ein Test prüft die Beispiele (widerspricht HS-W6). Beispiele: `er` → эр; `shuem` → шуэм (heute шуем); `miyem` → мием; `mariy` → марий (heute мариы); `jylme` → йылме (Zorina, Introduction; Wiktionary марий, Eastern Mari) | offen (Entwurf, 2026-12-18) |
| F5 | Soll ein Trenner (`\` oder `+`) das automatische ъ (MRJ13) unterdrücken, zum Beispiel `t\yu` für тю, und entsteht nach й kein ъ? | Ja zu beidem; als Entwurf bzw. Annahme in MRJ13 aufgenommen | offen (Entwurf, 2026-12-18) |
