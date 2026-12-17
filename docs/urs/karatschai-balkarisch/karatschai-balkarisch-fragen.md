# Karatschai-Balkarisch (Kyrillisch), Fragen

Stand: 2026-12-17. Status: Entwurf. Issue: #453. Quellenlage: siehe `karatschai-balkarisch.md` (Wikipedia en, Wikipedia de, Omniglot und weitere Quellen nur als Ausschnitt; Eurphon und languages.fandom.com nicht gelesen).

| Nr. | Frage | Vorschlag | Status |
|---|---|---|---|
| F1 | Nг hat keine eigene Taste und entsteht als Folge н + г (`ng`). Soll das so bleiben? Dazu die Schreibweise je Variante: Karatschai-Tscherkessien schreibt нъ, Kabardino-Balkarien нг (RAN, Estnisches Sprachinstitut) | `ng` bleibt н + г in beiden; `ñ` ergibt in `krc` нъ und in `krckbr` нг; `n"` ergibt нъ (E15) | bestätigt (Schreibweise je Variante, 2026-12-16); Eingaben Entwurf |
| F2 | `ö` ergibt ё. Passt das zur Quelle (Ё steht in einheimischen Wörtern für [ø])? | Beibehalten | bestätigt, 2026-12-16 |
| F3 | Das Schema hat keine Tasten für ў und die Zeichen der Fassung von 1961 bis 1964. Aufnehmen? ў steht in Karatschai-Tscherkessien (RAN, Estnisches Sprachinstitut), nicht in Kabardino-Balkarien | ў nur in `krc` (E16); die übrigen Zeichen von 1961 bis 1964 nicht aufnehmen | bestätigt, 2026-12-17 |
| F4 | `h` ergibt х (Basis). Die Quelle nennt [h] als Wert von Х; soll es dafür eine eigene Taste geben? | Beibehalten | bestätigt, 2026-12-16 |
| F5 | Wie heißt die Variante mit ж statt дж in der Auswahl, und wie heißt `krc`? Und wie heißt das Kindschema? | `krc`: "Karatschai-Balkarisch (Karatschai)"; Variante: "Karatschai-Balkarisch (Kabardino-Balkarien)"; Kindschema `krckbr` | bestätigt, 2026-12-16 |
| F6 | Welche Buchstaben zählen für die y-Regel (E7) als Vokalbuchstaben? Die Sprache hat acht Vokalphoneme a, e, ı, i, o, ö, u, ü (Wikipedia ru, Grammatik); Buchstaben nach Hapchaev: А, Э (Е), О, Ё, Ы, И, У, Ю, Я. Й steht nie nach Konsonant und nie am Wortanfang (Hapchaev), was zur Regel passt | a, e, ı, i, o, ö, u, ü, ä sowie а, е, ё, и, о, у, ы, э, ю, я | Entwurf (Quellen gelesen) |
| F7 | `e` ergibt am Wortanfang э (E8). Was ergibt `e` nach Vokal und nach Nicht-Buchstaben? Belegt: Э steht am Wortanfang, sonst Е; nach Vokal steht Е für й + э (Hapchaev, Grammatik). Kein Beleg für `e` nach Bindestrich | `e` ergibt э am Wortanfang und nach Nicht-Buchstaben (einschließlich Bindestrich, wie die Engine den Wortanfang zählt), sonst е | Entwurf (Bindestrich: Annahme) |
| F8 | Muster von Gagausisch F2 und F3 für я, ю, ё und е (Lehnwörter) | Ja, wie Gagausisch (E11) | bestätigt, 2026-12-16 |
| F9 | `w` ergibt у | Ja (E11); in `krc` ergibt `w` ў (E17) | bestätigt, 2026-12-16 (für `krc` durch E17 ersetzt) |
| F10 | `ğ` (гъ) und `ş` (ш) als zusätzliche Eingaben | Ja (E11) | bestätigt, 2026-12-16 |
| F11 | Ist ж in Karatschai [ʒ] oder [d͡ʒ]? Wikipedia (ru): Karatschai-Tscherkessien schreibt дж; in Kabardino-Balkarien sind дж (Baksan) und ж (Tschegem) zulässig, geschrieben als ж. Omniglot nennt ж = /ʒ/ im Karatschai-Tscherkessischen und widerspricht damit | Abschnitt 1: дж [d͡ʒ], ж [ʒ] nur in Lehnwörtern; Abschnitt 2: ж [d͡ʒ], [ʒ] | Entwurf (Quellen gelesen) |
| F12 | Wie wird die y-Regel umgesetzt? | Über `CTX.<id>` in `convertGeneric` wie Gagausisch (`src/42b-gagausisch.js`) und Tschetschenisch (`src/42c-tschetschenisch.js`), neue Datei `src/42f-karatschai-balkarisch.js`, kein eigener Konverter; Code nur nach Einzelbestätigung | Entwurf |
| F13 | Meilenstein für #453 | 1.8.6 (E12) | bestätigt, 2026-12-16 |
| F14 | Regeltyp für die Kontextregeln (`y`, `yy`, `e` am Wortanfang) | Kein neuer Regeltyp; Spalte Regel nennt "Kontext, siehe Abschnitt B" (E18), wie bei Gagausisch und Tschetschenisch | bestätigt, 2026-12-17 |
| F15 | Bedingung für die Variante Kabardino-Balkarien: Wird sie erst nach dem Mechanismus `variantOf` (#246, Meilenstein 1.8.6) umgesetzt, und bleibt `krc` bis dahin allein? | Ja (E13) | Annahme |
| F16 | Welche Eingabe bekommt ў? ў ist у als Konsonant (Hapchaev) | `w` ergibt in `krc` ў und in `krckbr` у; die Taste `ŭ` entfällt (E17) | bestätigt, 2026-12-17 |
