# Schluss-Sigma und Apostroph (griechische Schriften)

Datum: 2026-12-09. Status: Entwurf. Auftrag des Nutzers (2026-12-09) im Gespräch zu #168: σ vor Apostroph soll nicht zu ς werden; später: "Ich möchte exakt das Verhalten, wie es im Griechischen heute verwendet wird."

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| S1 | Wann bleibt ein σ vor einem Apostroph σ? | Ein kleines σ unmittelbar vor einem Apostroph bleibt σ, unabhängig vom folgenden Zeichen. Beispiele: Elision "μέσ' από", Apokopé "δώσ' το", "κόψ' το", "σ' αγαπώ". | Entwurf (Nutzer: "exakt das Verhalten, wie es im Griechischen heute verwendet wird") | 2026-12-09 |
| S2 | Wann gilt ς? | Nur am echten Wortende ohne Apostroph. Beispiele: "καλός", "μες στο" (Apokopé von "μέσα", ohne Apostroph). | Entwurf (Befund der Quellen) | 2026-12-09 |
| S3 | Für welche Schemata? | `el` und `pnt`. Ob `tsa`, `tsc` und `aat` folgen, ist offen. | Entwurf (Nutzer: "für el und pnt") | 2026-12-09 |
| S4 | Kombinationszeichen | Unberührt. Bei `pnt` gilt weiter P11 in docs/urs-1.8.3/pontisch.md: kein ς vor einem Kombinationszeichen (Haček). | Entwurf | 2026-12-09 |

## Befund

- Code: src/49-generic.js (Blob 4e9eb7d5, vollständig gelesen), Flag finalSigma bei `el`: Ersatz (?<=\p{L})σ(?!\p{L}) durch ς. Eingabe-Apostrophe ʻ ʼ ’ ‘ werden vorher zu ' normalisiert. src/47r-pontic-register.js (Blob 16520ccd, vollständig gelesen) bei `pnt`: gleicher Ausdruck mit \p{M}. src/47c-tsakonian-register.js (nur Suchausschnitt) bei `tsa`, `tsc`.
- Heute ergibt "δώσε το" als Eingabe "dw's' to" ein ς (Nachbildung, nicht in der App geprüft): "δώς' το" statt "δώσ' το".
- Unicode Final_Sigma (Unicode Standard, Tabelle 3-17) ist nicht das Vorbild: Es setzt bei "δώσ' το" ein ς.

## Quellen

- Schulgrammatik-Material zu Elision und Apokopé: users.sch.gr/ipap/NEGlossa/pathi_fon_simf.htm, users.sch.gr/parantoniou/site/glwssa/grammar_apostrofos.html, ilearngreek.com/extras/apostrophe.asp, hellenic-lessons.com (Apostroph), babiniotis.gr (Phonem-Artikel).
- Triantafyllidis, Neugriechische Grammatik (greek-language.gr): Elision allgemein, zum Endsigma nicht gelesen.

## Offen

- tsa, tsc, aat (S3).
- Tests und Umsetzung in Code: Issue #368. Tests zu `el` und `pnt` nicht gelesen.
- Quellen zur Endsigma-Regel in der Triantafyllidis-Grammatik nicht gelesen.
