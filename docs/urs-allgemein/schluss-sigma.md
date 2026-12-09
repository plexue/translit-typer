# Schluss-Sigma und Apostroph (griechische Schriften)

Datum: 2026-12-09. Status: Entwurf. Auftrag des Nutzers (2026-12-09) im Gespräch zu #168: σ vor Apostroph soll nicht zu ς werden; später: "Ich möchte exakt das Verhalten, wie es im Griechischen heute verwendet wird."

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| S1 | Wann bleibt ein σ vor einem Apostroph σ? | Ein kleines σ unmittelbar vor einem Apostroph bleibt σ, unabhängig vom folgenden Zeichen. Beispiele: Elision "μέσ' από", Apokopé "δώσ' το", "κόψ' το", "σ' αγαπώ". | bestätigt (Nutzer, 2026-12-09: "s1 bestätigt") | 2026-12-09 |
| S2 | Wann gilt ς? | Nur am echten Wortende ohne Apostroph. Auch vor einem Bindestrich entsteht die Endform ς. Beispiele: "καλός", "μες στο" (Apokopé von "μέσα", ohne Apostroph). | bestätigt (Nutzer, 2026-12-09: "Yes"; Bindestrich: "bei bindestrich sollte die endform entstehen") | 2026-12-09 |
| S3 | Für welche Schemata? | `el`, `pnt`, `tsa` und `tsc`. `aat` bleibt unverändert: A33 und A35 in docs/urs-1.8.3/arvanitisch.md (bestätigt 2026-12-02) zählen den Apostroph als Wortende, `as'` ergibt weiter ας'. | bestätigt (Nutzer, 2026-12-09: "b", Option B) | 2026-12-09 |
| S4 | Kombinationszeichen | Beim Wortende werden Kombinationszeichen übersprungen (wie bei `aat`, A25, und wie Unicode Final_Sigma). Ein σ am Wortende vor einem Kombinationszeichen wird zu ς (zum Beispiel ς̌); ein σ, auf das nach den Kombinationszeichen ein Buchstabe oder ein Apostroph folgt, bleibt σ (S1). Gilt für `el`, `pnt`, `tsa` und `tsc`; bei `pnt` gleichlautend mit P11 in docs/urs-1.8.3/pontisch.md. Ersetzt die frühere Fassung "Unberührt". | Entwurf (Nutzer, 2026-12-09: "Lass uns P11 entsprechend anpassen", "el soll auch angepasst werden.") | 2026-12-09 |

## Befund

- Code: src/49-generic.js (Blob 4e9eb7d5, vollständig gelesen), Flag finalSigma bei `el`: Ersatz (?<=\p{L})σ(?!\p{L}) durch ς. Eingabe-Apostrophe ʻ ʼ ’ ‘ werden vorher zu ' normalisiert. src/47r-pontic-register.js (Blob 16520ccd, vollständig gelesen) bei `pnt`: gleicher Ausdruck mit \p{M}. src/47c-tsakonian-register.js (Blob 19b5d008, vollständig gelesen) bei `tsa`, `tsc`: gleicher Ausdruck mit \p{M}.
- In `tsa` und `tsc` sind t', k', p' und tz' Eingabeschlüssel (tests/tsakonian.test.js, Blob dead51e0, vollständig gelesen). Ein Apostroph steht in der Ausgabe nur, wenn kein Schlüssel ihn verbraucht.
- `aat`: tests/arvanitic.test.js (Blob 149e4c6a, vollständig gelesen) erwartet für `as'` die Ausgabe ας'; A33 und A35 in docs/urs-1.8.3/arvanitisch.md (Blob 1212e801, vollständig gelesen) zählen den Apostroph als Wortende. `s'` allein bleibt σ' (A34).
- Heute ergibt "δώσε το" als Eingabe "dw's' to" ein ς (Nachbildung, nicht in der App geprüft): "δώς' το" statt "δώσ' το".
- Unicode Final_Sigma (Unicode Standard, Tabelle 3-17) ist nicht das Vorbild: Es setzt bei "δώσ' το" ein ς.
- Vor einem Bindestrich gilt der Ausdruck heute schon als Wortende (ein Bindestrich ist kein Buchstabe): Das Endsigma entsteht. Der bestehende Test zu `el` prüft das nicht.

## Quellen

- Schulgrammatik-Material zu Elision und Apokopé: users.sch.gr/ipap/NEGlossa/pathi_fon_simf.htm, users.sch.gr/parantoniou/site/glwssa/grammar_apostrofos.html, ilearngreek.com/extras/apostrophe.asp, hellenic-lessons.com (Apostroph), babiniotis.gr (Phonem-Artikel).
- Triantafyllidis, Neugriechische Grammatik (greek-language.gr): Elision allgemein, zum Endsigma nicht gelesen.

## Offen

- Quellen zum Schluss-Sigma vor Apostroph im Tsakonischen: nicht gelesen. Die Regel für `tsa` und `tsc` ist aus dem Neugriechischen übernommen (Annahme).
- Ziffern nach dem σ: Verhalten unverändert wie heute, nicht entschieden.
- Tests und Umsetzung in Code: Issue #368. Tests zu `el` und `pnt` nicht gelesen.
- Quellen zur Endsigma-Regel in der Triantafyllidis-Grammatik nicht gelesen.
