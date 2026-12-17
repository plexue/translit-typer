# Karatschai-Balkarisch (Kyrillisch), Fragen

Stand: 2026-12-17. Status: Entwurf. Issue: #453. Quellenlage: siehe `karatschai-balkarisch.md` (Zeitung "Къарачай", Wikipedia, Omniglot und weitere Quellen nur als Ausschnitt; Eurphon, languages.fandom.com und Zaman nicht gelesen).

| Nr. | Frage | Vorschlag | Status |
|---|---|---|---|
| F1 | Нг hat keine eigene Taste und entsteht als Folge н + г (`ng`). Soll das so bleiben? | `ng` bleibt н + г, zusätzlich `ñ` (E9); die Zeitung schreibt нг (E19) | bestätigt (E19), 2026-12-17 |
| F2 | `ö` ergibt ё. Passt das zur Quelle (Ё steht in einheimischen Wörtern für [ø])? | Beibehalten | bestätigt, 2026-12-16 |
| F3 | Das Schema hat keine Tasten für ў und die Zeichen der Fassung von 1961 bis 1964. Aufnehmen? | Nicht aufnehmen; die Zeitung schreibt у statt ў (E19) | bestätigt (E19), 2026-12-17; frühere Antwort (ў in `krc`) aufgehoben |
| F4 | `h` ergibt х (Basis). Die Quelle nennt [h] als Wert von Х; soll es dafür eine eigene Taste geben? | Beibehalten | bestätigt, 2026-12-16 |
| F5 | Wie heißt die Variante mit ж statt дж und das Kindschema? | Entfällt (E19); `krc` behält das Label "Karatschai-Balkarisch" | entfällt, 2026-12-17 |
| F6 | Welche Buchstaben zählen für die y-Regel (E7) als Vokalbuchstaben? Die Sprache hat acht Vokalphoneme a, e, ı, i, o, ö, u, ü (Wikipedia ru, Grammatik); Buchstaben nach Hapchaev: А, Э (Е), О, Ё, Ы, И, У, Ю, Я. In einheimischen Wörtern entfällt anlautendes j- oder wird zu дж; Lehnwörter können й im Anlaut haben (kein Beleg); die Regel hängt davon nicht ab | a, e, ı, i, o, ö, u, ü, ä sowie а, е, ё, и, о, у, ы, э, ю, я | bestätigt, 2026-12-17 |
| F7 | `e` ergibt am Wortanfang э (E8). Was ergibt `e` nach Vokal und nach Nicht-Buchstaben? Belegt: Э steht am Wortanfang, sonst Е; nach Vokal steht Е für й + э (Hapchaev, Grammatik). Kein Beleg für `e` nach Bindestrich (Option A: э, Option B: е) | Option A: `e` ergibt э am Wortanfang und nach allen Nicht-Buchstaben einschließlich Bindestrich, sonst е | bestätigt (Option A), 2026-12-17; ersetzt die frühere Antwort Option B vom selben Tag; Bindestrich nicht belegt ("Bir-erkin muss бир-эркин sein") |
| F8 | Muster von Gagausisch F2 und F3 für я, ю, ё und е (Lehnwörter) | Ja, wie Gagausisch (E11) | bestätigt, 2026-12-16 |
| F9 | `w` ergibt у | Ja (E11); gilt nach E19 wieder uneingeschränkt | bestätigt, 2026-12-16 |
| F10 | `ğ` (гъ) und `ş` (ш) als zusätzliche Eingaben | Ja (E11) | bestätigt, 2026-12-16 |
| F11 | Ist ж [ʒ] oder [d͡ʒ]? Das Grammatikportal der RAN nennt [ʒ] selten und vor allem in Lehnwörtern, meist als [d͡ʒ] gesprochen. Omniglot nennt ж = /ʒ/ im Karatschai-Tscherkessischen. Die Zeitung schreibt [d͡ʒ] als дж | дж [d͡ʒ]; ж [ʒ] nur in Lehnwörtern | bestätigt, 2026-12-17 |
| F12 | Wie wird die y-Regel umgesetzt? | Über `CTX.<id>` in `convertGeneric` wie Gagausisch (`src/42b-gagausisch.js`) und Tschetschenisch (`src/42c-tschetschenisch.js`), neue Datei `src/42f-karatschai-balkarisch.js`, kein eigener Konverter; die e-Regel braucht keine Bindestrich-Prüfung (F7, Option A); Code nur nach Einzelbestätigung | Entwurf |
| F13 | Meilenstein für #453 | 1.8.6 (E12); die Bedingung der Variante entfällt (E19) | aufgehoben durch E21, 2026-12-17 |
| F14 | Regeltyp für die Kontextregeln (`y`, `yy`, `e` am Wortanfang) | Kein neuer Regeltyp; Spalte Regel nennt "Kontext, siehe Abschnitt B" (E18), wie bei Gagausisch und Tschetschenisch | bestätigt, 2026-12-17 |
| F15 | Bedingung für die Variante Kabardino-Balkarien (#246) | Entfällt (E19) | entfällt, 2026-12-17 |
| F16 | Welche Eingabe bekommt ў? | Entfällt (E19); `w` ergibt у | entfällt, 2026-12-17 |
