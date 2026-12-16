# Karatschai-Balkarisch (Kyrillisch), Entscheidungen

Stand: 2026-12-16. Status: Entwurf. Issue: #453 (Teil von #386). Branch: `docs-urs-karatschai-balkarisch`.
E4 bis E10 hat der Nutzer am 2026-12-16 ausdrücklich genannt (bestätigt); alle anderen Einträge sind Entwurf oder Annahme.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `krc` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`), Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh` → гъ, `q` → къ, `dj` → дж, `ö` → ё, `x` → х, `y` → ы, `j` → й.
- Für Нг gibt es keine eigene Taste; es entsteht als Folge н + г.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Tabelle "Modern Karachay–Balkar Cyrillic alphabet" in Wikipedia (en), Karachay-Balkar language (von Hand gezählt). Zeichenliste siehe `karatschai-balkarisch-zeichenliste.md` | Annahme | 2026-12-11 |
| E2 | Ordnername | `karatschai-balkarisch` (Hilfeseite nicht gelesen) | Annahme | 2026-12-11 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf (für die Tasten in E5 bis E9 ersetzt) | 2026-12-11 |
| E4 | Basis | Das Schema baut auf den bisherigen Turksprachen auf (`nog`, `kum`, `crh`, `cjs`, `dng`, Basis `cyrj`). Karatschai-Balkarisch ist eine kiptschakische Turksprache | bestätigt | 2026-12-16 |
| E5 | Varianten | Zwei Einträge: `krc` (Karatschai-Tscherkessien, дж) und eine Variante Kabardino-Balkarien (ж statt дж). Malkar (ц und з statt ч und дж) ist nur ein Hinweis, weil die Schriftsprache auf Karatschai-Baksan-Tschegem beruht. Name der Variante: F5 | bestätigt (Variante), Name Entwurf | 2026-12-16 |
| E6 | c, j, ts, ç | `c` ergibt дж (Variante Kabardino-Balkarien: ж). `j` und `zh` ergeben ж. `ts` ergibt ц. `ç` ergibt zusätzlich ч. Das ändert das heutige Verhalten (`c` → ц, `j` → й) | bestätigt | 2026-12-16 |
| E7 | й und ы | Regel wie Gagausisch (gagausisch-zeichenliste.md, Abschnitt B): `y` ergibt й, wenn ein Vokalbuchstabe davor oder danach steht, sonst ы; `ı` ergibt immer ы; `yy` am Wortanfang oder nach Vokalbuchstabe = й, ы, nach Konsonantenbuchstabe = ы, й; `yyy` und Längeres mit Escape. Welche Buchstaben als Vokalbuchstaben zählen: F6 | bestätigt (Regel), Vokalliste Entwurf | 2026-12-16 |
| E8 | Э | `e` am Wortanfang ergibt э. `e` an anderer Stelle: F7 | bestätigt (Wortanfang) | 2026-12-16 |
| E9 | Vordere Vokale und нг | `ü` und `ue` ergeben ю, `ä` und `ae` ergeben я, `oe` ergibt ё (`ö` bleibt), `ñ` ergibt нг | bestätigt | 2026-12-16 |
| E10 | IPA und Beispiele | IPA je Buchstabe nach Wikipedia (en) und Omniglot. Beispiele aus Omniglot (Artikel 1 der Menschenrechtserklärung), Eingabe → Ausgabe mit einer Nachbildung der Regeln berechnet, nicht mit der Engine | bestätigt (Vorgehen) | 2026-12-16 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Karachay-Balkar language (Phonology, Orthography, Tabellen) | Ausschnitt (Notizen 3 bis 6 zur Tabelle fehlen) |
| Wikipedia (de), Karatschai-balkarische Sprache | Ausschnitt (Suchausschnitt) |
| Omniglot, https://www.omniglot.com/writing/balkar.htm | Ausschnitt (Suchausschnitt: Notizen, Beispieltext) |
| Fandom, https://laskon.fandom.com/wiki/Karachay-Balkar | Ausschnitt (Suchausschnitt) |
| Fandom (languages.fandom.com) | nicht gelesen (Abruf fehlgeschlagen) |
| Eurphon (eurphon.info) | nicht gelesen (nur Startseite, kein Eintrag gefunden) |
| Rosetta Panglossia, Karachay-Balkar Language (krc) | Ausschnitt (Suchausschnitt) |
| `src/32-cyrillic-kartvelian.js` (main, Blob `11d12b78`) | vollständig |
| `docs/urs/gagausisch/gagausisch.md` und `gagausisch-zeichenliste.md` | vollständig |
| Hilfeseite | nicht gelesen |

## Hinweise

- Ё, Ю und Я stehen laut Quelle in einheimischen Wörtern für [ø], [y], [æ] und in russischen Lehnwörtern für [jo], [ju], [ja].
- Е am Wortanfang ist [je], Э ist [e]. Anlautendes [æ] wird laut Omniglot э oder а geschrieben (эмир = амир).
- Die Quelle zeigt auch ein lateinisches Alphabet (1924 bis 1938, historisch) und die Fassung von 1961 bis 1964 mit Ғ, Қ, Ң, Ө, Ү, Җ, Һ und Ў; beide sind nicht übernommen. Omniglot: ў wird oft als у geschrieben; в, ц, щ, ъ und ь stehen nur in russischen Lehnwörtern.
- Latein bleibt "-" in der Zeichenliste. Der lateinische Beispieltext bei Omniglot nutzt ı für ы, y für й, w für у, ğ für гъ, ş für ш, ñ für нг und q für къ.
- Dialekte: Wikipedia (en) nennt Karatschai-Baksan-Tschegem (ч, дж als [tʃ], [dʒ]) und Malkar ([ts], [z]); die Schriftsprache beruht auf Karatschai-Baksan-Tschegem. Wikipedia (de) nennt zwei Hauptgruppen und fünf Dialekte.
- ж und дж: In Kabardino-Balkarien wird ж statt дж geschrieben (Wikipedia en, Notiz 1). Omniglot: ж = /dʒ/ im Kabardino-Balkarischen und /ʒ/ im Karatschai-Tscherkessischen; Wikipedia (en) nennt für Karatschai [dʒ]. Widerspruch, siehe F11.
- Der Blob `293a839` im Ist-Stand ist überholt; auf main (Commit `4f58d52`) hat die Datei `src/32-cyrillic-kartvelian.js` den Blob `11d12b7859c6a72b059f4ee4ffb201e28f890742`.
- Gagausisch setzt die y-Regel mit eigenen Dateien um (`src/42b-gagausisch.js`, `src/48d-gagausisch.js`, Hook in `src/49-generic.js`); für Karatschai-Balkarisch ist die Umsetzung offen (F12).

## Offene Punkte

Siehe `karatschai-balkarisch-fragen.md`.
