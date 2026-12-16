# Wiesenmari, Fragen

Issue: #412. Hauptdatei: wiesenmari.md. Stand: 2026-12-15.

| Nr. | Frage | Vorschlag | Status |
|-----|-------|-----------|--------|
| F1 | Soll `ae`/`ä` für Ӓ im Schema `mhr` entfallen, weil Ӓ nicht im Wiesenmarischen Alphabet steht (es gehört zum Bergmarischen, #414)? | Ja (MHR1) | offen (Entwurf, 2026-12-11); die Zeichenliste ohne Ӓ ist bestätigt (2026-12-13) |
| F2 | Wie werden die Sonderformen У', А.. und И.. getippt, und was bedeuten sie? Die Quelle erläutert sie nicht | Erst eine zweite Quelle lesen | entschieden (2026-12-13): nicht in der Zeichenliste, Hinweis in wiesenmari.md (MHR2) |
| F3 | Welchen Meilenstein bekommt #412? | Offen lassen, wie bei #386, #388, #390 | offen (Entwurf, 2026-12-11) |
| F4 | Welchen Regeltyp braucht die E-Regel (MHR5) in der Engine, und wie wirkt sie nach ъ und ь (die Quelle schreibt dort е mit /je/)? `engine.js` ist nicht gelesen; die Basis `cyr` ist gelesen (`e` → е ohne Kontext). Ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/` (HS-W6), dann Code | Erst `engine.js` und #365 lesen; nach ъ und ь е | offen (Entwurf, 2026-12-13) |
| F5 | Welche IPA-Werte gelten für Ӧ und Щ, wenn die Quellen abweichen? | Zorina folgen: Ӧ [ø], Щ [ɕ] | entschieden (2026-12-13), MHR10 |
| F6 | Welche Belege gibt es für die kyrillische Schreibung der Beispiele in З (`izi`), Ф, Х, Ц und Щ, die die Quellen nur als Transkription oder gar nicht nennen? Für Щ wurde kein Mari-Beleg gefunden | Annahme belassen; Belege bei nächster Gelegenheit suchen | offen (Entwurf, 2026-12-13) |
| F7 | Welchen Regeltyp braucht die y-Regel (MHR11) in der Engine? `y` ergibt й neben einem Vokalbuchstaben, sonst ы; die längeren Folgen `ya`, `yu`, `ye` haben Vorrang. `engine.js` ist nicht gelesen. Ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/` (HS-W6), dann Code | Erst `engine.js` lesen; zusammen mit F4 prüfen, ob ein Kontextregeltyp beide Regeln trägt | offen (Entwurf, 2026-12-15) |
