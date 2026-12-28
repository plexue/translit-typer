# Zeichenliste Akzente, slawische kyrillische Schriften (1.8.4)

Stand: 2026-12-06. Status: bestätigt. Quelle: `src/00-cyrillic-basis.js` (Blob `aeba6ef3`, Stand `main` 0bb79e2f). Entscheidungen: `akzent-slawisch.md` (E15 bis E17).
Nachtrag 2026-12-07 (Issue #313, `docs/urs-1.8.5/akzent-jotiert.md`): Die Zeilen zu J4 bei `ru` und `uk` sind durch J5 bis J10 ersetzt. Die Zeile `ye´`, `ie´` bei `uk` ist getrennt.
Nachtrag 2026-12-26 (Entwurf): Akzentformen stehen je Schrift als Platzhalter-Zeile (HP-L10, `docs/urs/hilfeseite/hilfeseite.md`; V = Vokal). Die Einzelfälle stehen im Abschnitt "Beispiele" der Themendatei der Schrift.

## Bulgarisch (`bg`)

Basis laut Tabelle: `a` zu `а`, `e` zu `е`, `i` zu `и`, `o` zu `о`, `u` zu `у`, `y` zu `ъ`.

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| `V` + `` ` `` (U+0060) oder `V` + `´` (U+00B4) | `V` + U+0300 | Entwurf (2026-12-26) |

Offen:

- Prüfung der Tabellen von `bg` in `33a` (nicht gelesen).
- Beispiele für `tests/golden.json`.

## Vokale je Schrift

Stand: 2026-12-06. Gilt für Groß- und Kleinbuchstaben. Quellen: `src/00-cyrillic-basis.js` (Blob `aeba6ef3`) und `src/32-cyrillic-kartvelian.js` (Blob `293a8391`), Stand `main` 0bb79e2f. Entscheidung: `akzent-slawisch.md`, E18.

| Schrift | Vokale | Status |
|---|---|---|
| `ru` | `а е ё и о у ы э ю я` | bestätigt |
| `be` | `а е ё і о у ы э ю я` | bestätigt |
| `uk` | `а е є и і ї о у ю я` | bestätigt |
| `rue` | `а е ё є и і ї о у ы э ю я` | bestätigt; zurückgestellt, vorläufig (E20) |
| `rsk` | `а е є и ї о у ю я` | bestätigt; zurückgestellt, vorläufig (E20) |
| `bg` | `а е и о у ъ ю я` | bestätigt |
| `mk` | `а е и о у`, dazu `р` und `л` (immer) | bestätigt; Gravis statt Akut (E23) |

## Russisch (`ru`)

Basis laut Tabelle: `a` zu `а`, `e` zu `е`, `i` zu `и`, `o` zu `о`, `u` zu `у`, `y` zu `ы`, `eh` zu `э`. Entscheidung: `akzent-slawisch.md`, E19.

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| `V` + `´` (U+00B4) | `V` + U+0301 | Entwurf (2026-12-26) |

## Ukrainisch (`uk`)

Basis laut Tabelle (`src/00-cyrillic-basis.js`, Blob `aeba6ef3`): `a` zu `а`, `e` zu `е`, `i` zu `і`, `y` zu `и`, `o` zu `о`, `u` zu `у`, `ye` und `ie` zu `є`, `yi` und `ji` zu `ї`, `yu` und `ju` zu `ю`, `ya` und `ja` zu `я`. Entscheidung: `akzent-slawisch.md`, E21 (Regeln von `ru`, E19).

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| `V` + `´` (U+00B4) | `V` + U+0301 | Entwurf (2026-12-26) |

### Vorkomponierte Zeichen (Format nach ZL-Z10)

Stand: 2026-12-28. Status: Entwurf. Grundlage: E16, E21 und E37 in `akzent-slawisch.md`. Quelle der Zuordnung: `AKZENT.uk.keys` in `src/42-slawisch-akzent.js` (Blob `ee6dfcbcbb468721e3fcf1326320b35377d13e00`, gelesen 2026-12-28). Beispiele: Annahme, nicht mit der Engine berechnet.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | А́ а́ | - | á | `á` | - | E16, E21: vorkomponiertes Zeichen, ergibt а plus U+0301; heute: Beispiel Annahme | vodá = вода́ | Entwurf (2026-12-28) |
| 2 | Е́ е́ | - | é | `é` | - | E16, E21: ergibt е plus U+0301, nicht є; heute: Beispiel Annahme | séstra = се́стра | Entwurf (2026-12-28) |
| 3 | І́ і́ | - | í | `í` | - | E16, E21: ergibt і plus U+0301; heute: Beispiel Annahme | místo = мі́сто | Entwurf (2026-12-28) |
| 4 | О́ о́ | - | ó | `ó` | - | E16, E21: ergibt о plus U+0301; heute: Beispiel Annahme | sónce = со́нце | Entwurf (2026-12-28) |
| 5 | У́ у́ | - | ú | `ú` | - | E16, E21: ergibt у plus U+0301; heute: Beispiel Annahme | rúka = ру́ка | Entwurf (2026-12-28) |
| 6 | И́ и́ | - | ý | `ý` | - | E21: ergibt и plus U+0301; heute: Beispiel Annahme | býty = би́ти | Entwurf (2026-12-28) |

## Belarussisch (`be`)

Basis laut Tabelle (`src/00-cyrillic-basis.js`, Blob `aeba6ef3`): `a` zu `а`, `e` zu `е`, `i` zu `і`, `y` zu `ы`, `o` zu `о`, `u` zu `у`, `eh` zu `э`, `ie`, `ye`, `je` zu `е`, `yo`, `jo`, `io` zu `ё`, `yu`, `ju`, `iu` zu `ю`, `ya`, `ja`, `ia` zu `я`, `yje` und `yye` zu `ые`. Entscheidung: `akzent-slawisch.md`, E22.

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| `V` + `´` (U+00B4) | `V` + U+0301 | Entwurf (2026-12-26) |

## Makedonisch (`mk`)

Basis laut Tabelle (`src/00-cyrillic-basis.js`, Blob `aeba6ef3`): `a` zu `а`, `e` zu `е`, `i` zu `и`, `o` zu `о`, `u` zu `у`, `r` zu `р`, `l` zu `л`, `j` zu `ј`. Gravis (U+0300) nach dem System von `bg`. Entscheidung: `akzent-slawisch.md`, E23.

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| `V` + `` ` `` (U+0060) oder `V` + `´` (U+00B4) | `V` + U+0300 (V = Vokal, `р` oder `л`) | Entwurf (2026-12-26) |
