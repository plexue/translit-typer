# Westarmenisch

Stand: 2026-12-31 (W17 neu, Offene Punkte zu W10 angepasst, 2026-12-31; Kopf, Regeltyp 15 und Beispiele nach HS-W14 ergänzt, W15 und W16 neu, 2026-12-31; W14 ergänzt, Regeln: Wort und Unterdrückung geändert; zuvor 2026-12-31: Regeln: Regeltyp 13 (Entwurf) ergänzt; zuvor 2026-12-31: W13 ergänzt; zuvor 2026-12-29: W12 ergänzt; zuvor 2026-12-29: W11 bestätigt; davor 2026-12-29: W11 ergänzt; 2026-12-24: W10 `c` ergibt ձ; 2026-12-23: W2 bestätigt, W8 bis W10 neu, `c'` in W10 ergänzt; davor 2026-12-21). Status: Entwurf. Issue: #641. Meilenstein: 1.8.8.

Schema-Id: `hyw` (Datei `src/35b-western-armenian.js`, Blob `40f96aa5`). Das Schwesterthema `hy` steht in `docs/urs/armenisch/armenisch.md`.

## Kopf

- Schema-Id: `hyw`
- Bezeichnung: Westarmenisch
- Region: Kaukasus
- Schriftgruppe: Georgisch und Armenisch
- Richtung: links-nach-rechts
- Anführungszeichen: `«` `»`

## Ist-Stand

Gelesen am 2026-12-18: `src/35b-western-armenian.js`.

- `hyw` ist nach der Aussprache des Westarmenischen eingegeben (BGN/PCGN). Beispiele: `b` → պ, `p` → բ, `d` → տ, `t` → դ, `g` → կ, `k` → գ, `ts` → ձ, `dz` → ծ, `ch` → ջ, `j` → ճ, `&` → և.
- `hyw` ist in der Region Kaukasus und in der Schriftgruppe "Georgisch und Armenisch" eingetragen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| W1 | Aufbau und Ordnernamen? | Eigenes Thema `westarmenisch` neben `armenisch` (`hy`); siehe A2 und A3 in `docs/urs/armenisch/armenisch.md`. | bestätigt (Nutzer: "Option B" und "A") | 2026-12-19 |
| W2 | Welche Rechtschreibung gilt für `hyw`? | Klassische Rechtschreibung. | bestätigt (Nutzer: "Option A", 2026-12-23) | 2026-12-19 |
| W3 | Wie werden Kollisionen aufgelöst? | Wie A5 in `docs/urs/armenisch/armenisch.md`. | bestätigt (Nutzer: "Option A") | 2026-12-19 |
| W4 | Welche IPA-Ebene gilt? | Wie A6, zum Beispiel `[pʰ]` für բ und `[t͡sʰ]` für ձ. | bestätigt (Nutzer: "Punkt 3: a") | 2026-12-19 |
| W5 | Welche Satzzeichen erzeugt `hyw`? | Wie A7 in `docs/urs/armenisch/armenisch.md`. Das ist Code, den `hyw` noch nicht hat. | bestätigt (Nutzer: "Option B") | 2026-12-19 |
| W6 | Was liefert `&`? | `&` → և (Bestand). Die Quellen schreiben im Westarmenischen եւ; das steht als Hinweis. | bestätigt (Nutzer: "Option A" für `hyw`) | 2026-12-19 |
| W7 | Übernimmt `hyw` die Regeln von `hy`? | Eingaben: Nein. Im Westarmenischen gibt es die Unterscheidung nach der Stellung im Wort nicht; jeder Vokal kann an jeder Stelle vorkommen. `hyw` behält seine Bestandseingaben, weil sie nach der westarmenischen Aussprache angelegt sind; A10, A11 und A13 gelten nicht für `hyw`. Satzzeichen: Ja. `hyw` hat dieselben Satzzeichen wie `hy` (A7, A14, A15, A16 und A17; siehe W5). | bestätigt (Nutzer: "Option A"; Satzzeichen wie `hy`, 2026-12-21; Begründung der Eingaben, 2026-12-21) | 2026-12-21 |
| W8 | Gibt es `ew` für և? | Nein. `hyw` hat kein `ew`; և entsteht nur über `&` (W6). | bestätigt (Nutzer: "Option B") | 2026-12-23 |
| W9 | Welche Großform hat և? | Keine eigene Regel. Die Großform bleibt ԵՒ (Unicode); `hy` hat dagegen Եվ und ԵՎ (A8). | bestätigt (Nutzer: "Option A") | 2026-12-23 |
| W10 | Welche Eingaben haben ց und ձ mit c? | `c` ergibt ձ (wie `ts`); ց heißt `ts'` oder `c'` (A12). Das bricht bestehende Eingaben mit `c` für ց. Der Code folgt nach Einzelbestätigung (#723). | bestätigt (Nutzer: "Option B"; `c'`: "Option A", 2026-12-23; `c` → ձ: "Option A", 2026-12-24) | 2026-12-24 |
| W11 | Wie werden ö und ü eingegeben? | `ö` ergibt Էօ (klein էօ), `ü` ergibt Իւ (klein իւ); keine ASCII-Ersatzeingabe. Großform wie A18 in `docs/urs/armenisch/armenisch.md`: Am Wortanfang ist nur der erste Buchstabe groß, in Großschrift sind alle Buchstaben groß, in der Wortmitte bleibt es klein. Die Eingabe `iw` ergibt weiterhin իւ. Der Code fehlt noch. | bestätigt (Nutzer: "Option A", 2026-12-29) | 2026-12-29 |
| W12 | Woran erkennt der Code Großschrift bei ö und ü? | Wie A19 in `docs/urs/armenisch/armenisch.md`: Großschrift liegt vor, wenn das Wort aus mindestens zwei Buchstaben besteht und alle Buchstaben groß sind (`Ö` → ԷՕ, `Ü` → ԻՒ). Sonst gilt nur der erste Buchstabe der Ausgabe als groß (W11). Der Code folgt nach Einzelbestätigung (#945). | bestätigt (Nutzer: "Option A", 2026-12-29); Wortgrenze: Annahme | 2026-12-29 |
| W13 | Gilt Regeltyp 13 (Intonationszeichen) für `hyw`? | Ja. `hyw` nutzt Regeltyp 13 nach HS-W16 mit denselben Zeichen und Zielvokalen wie `hy` (A7, A14, A16, A17): `?` ergibt ՞, `!` ergibt ՜, `^` ergibt ՛, jeweils auf dem letzten Vokal des Wortes aus ա ե է ի ո օ (ը ausgenommen), bei ու auf ո; Unterdrückung mit `\`. Konkretisiert W5 und W7. Der Code folgt nach Einzelbestätigung (#641). | bestätigt (Nutzer: "Option A", 2026-12-31) | 2026-12-31 |
| W14 | Wie wirkt die Unterdrückung bei Regeltyp 13? | Ein `\` direkt vor `?`, `!` oder `^` verhindert das Intonationszeichen: Das Zeichen bleibt ASCII, das `\` entfällt. Dazu schützt die Umwandlung das `\` vor diesen Zeichen, bis die Nachbearbeitung gelaufen ist. Konkretisiert W13 und HS-W16. Der Code folgt nach Einzelbestätigung (#641). | bestätigt (Nutzer: "Option A mit Backslash-Schutz", 2026-12-31) | 2026-12-31 |
| W15 | Welches Anführungszeichenpaar hat `hyw`? | `«` `»` (U+00AB, U+00BB): `"…"` ergibt « » wie bei `hy` (A7); Kopfzeile "Anführungszeichen" nach AZ12. | Annahme (aus W5 und W7; `docs/urs/anfuehrungszeichen/anfuehrungszeichen.md`, Hinweise) | 2026-12-31 |
| W16 | Was geschieht mit dem Code-Eintrag `hyw` beim Umstieg auf die Schemadatei? | Der Code-Eintrag in `src/35b-western-armenian.js` bleibt wörtlich unverändert als Rückfall bei einem Ladefehler, wie bei `lisu` (E12). `hyw` kommt in die Liste der Schriften aus der Schemadatei. Beim Rückfall gilt die alte Eingabe (`c` ergibt ց, keine Satzzeichen). | bestätigt (Nutzer, Option A, 2026-12-31) | 2026-12-31 |
| W17 | Was gilt für die Aufgaben von #723 nach W16? | Aufgabe 1 (`c` und `c'` im Code-Eintrag `src/35b-western-armenian.js`), Aufgabe 3 (`tests/hyw.test.js`) und Aufgabe 4 (ALTLASTEN-Eintrag) entfallen: Der Code-Eintrag bleibt unverändert (W16). Aufgabe 2 bleibt: `NOTES.hyw` in `src/39e-hyw-texts.js` nennt `c` für ձ und `c'` für ց, weil die Hilfe das Verhalten der Schemadatei beschreibt. | Aufgaben 1, 3, 4: bestätigt (Nutzer: "Option A", 2026-12-31); Aufgabe 2: Annahme | 2026-12-31 |

## Regeln

### Regeltyp 13 (Intonationszeichen)

| Parameter | Wert | Quelle | Status |
|---|---|---|---|
| Zeichen | `?` ergibt ՞ (U+055E); `!` ergibt ՜ (U+055C); `^` ergibt ՛ (U+055B) | A7, W13 | bestätigt |
| Zielvokal | letzter Vokal des Wortes aus ա ե է ի ո օ; ը ist ausgenommen | A17, W13 | bestätigt |
| Sonderfall ու | steht ու am Ziel, sitzt das Zeichen auf ո (vor ւ) | A14, W13 | bestätigt |
| Kein Vokal im Wort | das Zeichen steht am Wortende | A17, W13 | bestätigt |
| Wort | die Buchstaben der Schrift `Armenian` direkt vor dem Zeichen (Ausgabe nach der Umwandlung) | `src/48-punctuation.js` | Annahme |
| Unterdrückung | `\` direkt vor dem Zeichen: das Zeichen bleibt ASCII, das `\` entfällt | HS-W16, A16, W14 | bestätigt |

### Regeltyp 15 (Kontextfunktion)

Regeln: W11, W12 und `docs/urs-allgemein/hilfe-und-schema.md` (HS-W19). Status: Entwurf.

Feste Schreibung (`keepCase`): `ö` Nr. 3; `ü` Nr. 3

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `ö` | 1 | `wordUpper` | ԷՕ |
| `ö` | 2 | `wordStart` | էօ |
| `ö` | 3 | (immer) | էօ |
| `ü` | 1 | `wordUpper` | ԻՒ |
| `ü` | 2 | `wordStart` | իւ |
| `ü` | 3 | (immer) | իւ |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen). Zu `hy` siehe `docs/urs/armenisch/armenisch.md`.
- Rechtschreibung (W2): Das Westarmenische schreibt klassisch (Wikipedia, Western Armenian; Ausschnitt gelesen). Die klassische Rechtschreibung nutzt die Diaspora einschließlich aller Sprecher des Westarmenischen, `hy` dagegen die reformierte (Wikipedia, Classical Armenian orthography und Armenian orthography reform; Ausschnitte, abgerufen 2026-12-23).
- IPA (W4): Quelle ist Wikipedia, Help:IPA/Armenian (Ausschnitt, abgerufen 2026-12-19). Die im Osten stimmhaften Plosive und Affrikaten sind im Westen behaucht, zum Beispiel բ → `[pʰ]`.
- Satzzeichen (W5): Das Westarmenische nutzt dieselben Zeichen (Universal Dependencies, hyw). Im Code setzt `src/48-punctuation.js` Armenisch nur für `hy`.
- Ligatur (W6): Die deutsche Wikipedia (Եւ, 2025-03-16) nennt և im Westarmenischen nicht vorkommend; Reddit, r/armenian (2024-10-14), nennt ԵՒ für "und" in Großschrift.
- Großform (W9): և hat keine eigene Großform; klassisch steht Եւ, reformiert Եվ (Wikipedia, Armenian alphabet und Yew (letter); r12a, Armenian orthography notes; Ausschnitte, abgerufen 2026-12-23).
- Unterschiede zu `hy`: Rechtschreibung (W2, A4), kein `ew` (W8, A13) und keine Großform Եվ/ԵՎ (W9, A8). Gleich ist `c'` für ց (W10, A12); bei `hyw` ergibt `c` ձ, bei `hy` ծ.
- ö und ü (W11): Die Schreibung Էօ und Իւ folgt der klassischen Rechtschreibung (W2). Die Beispiele der Zeichenliste sind Annahmen (ZL-B11); `Özhehni` für Eugenie lehnt sich an Eugene Էօժէն (VLACH, nicht gelesen) an.

## Beispiele

| Eingabe | Ausgabe | Quelle | Status |
|---|---|---|---|
| `hayasdan` | հայաստան | Zeichenliste Zeile 1 | Annahme |
| `peran` | բերան | Zeichenliste Zeile 2 | Annahme |
| `garravarut'iwne'` | կառավարութիւնը | Zeichenliste Zeilen 8, 15, 28, 40 | Annahme |
| `tsew` | ձեւ | Zeichenliste Zeile 17 | Annahme |
| `ts'ul` | ցուլ | Zeichenliste Zeile 33 (W10) | Annahme |
| `minch'ew` | մինչեւ | Zeichenliste Zeile 37 | Annahme |
| `Özhehni` | Էօժէնի | Zeichenliste Zeile 42 (W11) | Annahme |
| `ÖZHEHNI` | ԷՕԺԷՆԻ | Zeichenliste Zeile 42 (W12) | Annahme |
| `hür` | հիւր | Zeichenliste Zeile 43 | Annahme |
| `HÜR` | ՀԻՒՐ | Zeichenliste Zeile 43 (W12) | Annahme |
| `hayasdan.` | հայաստան։ | Zeichenliste Zeile 44 | Annahme |
| `lurer?` | լուրե՞ր | Zeichenliste Zeile 45 (W13) | Annahme |
| `lurer\?` | լուրեր? | W14 (Unterdrückung) | Annahme |
| `"ashkhadank'"` | «աշխատանք» | Zeichenliste Zeile 49 (Aztag, 2026-12-23) | Annahme |

## Offene Punkte

- Code für ՛, ՝ und die Satzzeichen von `hyw`: Aufnahme in Issue #641.
- W10 (`c` → ձ, `c'` → ց) gilt über die Schemadatei `src/schemes/hyw.json`; der Code-Eintrag bleibt Rückfall (W16, W17). Offen: `NOTES.hyw` (W17, Issue #723).
- Code für W11 (`ö` → Էօ, `ü` → Իւ, Großform nach A18): Issue #945.
- Quellen nach ZL-B12 (Wikipedia, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele nach ZL-B11 (echte Wörter) fehlen.
