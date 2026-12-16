# Karatschai-Balkarisch (Kyrillisch), Fragen

Stand: 2026-12-16. Status: Entwurf. Issue: #453. Quellenlage: siehe `karatschai-balkarisch.md` (Wikipedia en, Wikipedia de, Omniglot und Fandom nur als Ausschnitt; Eurphon und languages.fandom.com nicht gelesen).

| Nr. | Frage | Vorschlag | Status |
|---|---|---|---|
| F1 | Nг hat keine eigene Taste und entsteht als Folge н + г (`ng`). Soll das so bleiben? | Beibehalten; zusätzlich `ñ` (E9) | Entwurf |
| F2 | `ö` ergibt ё. Passt das zur Quelle (Ё steht in einheimischen Wörtern für [ø])? | Beibehalten | Entwurf |
| F3 | Das Schema hat keine Tasten für ў und die Zeichen der Fassung von 1961 bis 1964. Aufnehmen? Omniglot: ў wird oft als у geschrieben | Nicht aufnehmen | Annahme |
| F4 | `h` ergibt х (Basis). Die Quelle nennt [h] als Wert von Х; soll es dafür eine eigene Taste geben? | Beibehalten | Entwurf |
| F5 | Wie heißt die Variante mit ж statt дж in der Auswahl, und wie heißt `krc`? Und wie heißt das Kindschema (Vorschlag `krckbr`)? | `krc`: "Karatschai-Balkarisch (Karatschai)"; Variante: "Karatschai-Balkarisch (Kabardino-Balkarien)"; Kindschema `krckbr` | Entwurf |
| F6 | Welche Buchstaben zählen für die y-Regel (E7) als Vokalbuchstaben? | a, e, ı, i, o, ö, u, ü, ä sowie die kyrillischen Vokalbuchstaben а, е, ё, и, о, у, ы, э, ю, я | Entwurf |
| F7 | `e` ergibt am Wortanfang э (E8). Was ergibt `e` nach Vokal und nach Nicht-Buchstaben (Leerzeichen, Bindestrich)? Beispiel `bir-birlerine`: Omniglot schreibt бир-бирлерине mit е nach Bindestrich | `e` ergibt э nur am Wortanfang; nach Bindestrich, nach Vokal und nach Konsonant е | Entwurf |
| F8 | Muster von Gagausisch F2 und F3 für я, ю, ё und е (Lehnwörter) | Ja, wie Gagausisch (E11) | bestätigt, 2026-12-16 |
| F9 | `w` ergibt у | Ja (E11) | bestätigt, 2026-12-16 |
| F10 | `ğ` (гъ) und `ş` (ш) als zusätzliche Eingaben | Ja (E11) | bestätigt, 2026-12-16 |
| F11 | Ist ж in Karatschai [ʒ] oder [dʒ]? Wikipedia (en): Karatschai-Baksan-Tschegem [dʒ]; Omniglot: ж = /dʒ/ im Kabardino-Balkarischen und /ʒ/ im Karatschai-Tscherkessischen; Rosetta: Karatschai /ʒ/. Das betrifft nur die IPA-Spalte | IPA [ʒ] (Karatschai) und [d͡ʒ] (Kabardino-Balkarien) nach Omniglot, bis weitere Quellen gelesen sind | Annahme |
| F12 | Wie wird die y-Regel umgesetzt? | Über `CTX.<id>` in `convertGeneric` wie Gagausisch (`src/42b-gagausisch.js`), neue Datei `src/42f-karatschai-balkarisch.js`, kein eigener Konverter; Code nur nach Einzelbestätigung. Der Regeltyp: F14 | Entwurf |
| F13 | Meilenstein für #453 | 1.8.6 (E12) | bestätigt, 2026-12-16 |
| F14 | Die Kontextregeln (`y`, `yy`, `e` am Wortanfang) passen in keinen der acht Regeltypen aus `hilfe-und-schema.md` (HS-W6); ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/`. Neunten Regeltyp "Kontextbuchstabe" vorschlagen (Gagausisch und Karatschai-Balkarisch als erste Nutzer), oder `krc` bis zur Umstellung der Bestandsschriften (2.5.0) außerhalb der Regeltypen lassen? | Offen, Nutzer fragt nach der Bedeutung der Regel | Entwurf |
| F15 | Bedingung für die Variante Kabardino-Balkarien: Wird sie erst nach dem Mechanismus `variantOf` (#246, Meilenstein 1.8.6) umgesetzt, und bleibt `krc` bis dahin allein? | Ja (E13) | Annahme |
