# Zeichenliste Akzente, slawische kyrillische Schriften (1.8.4)

Stand: 2026-12-06. Status: bestätigt. Quelle: `src/00-cyrillic-basis.js` (Blob `aeba6ef3`, Stand `main` 0bb79e2f). Entscheidungen: `akzent-slawisch.md` (E15 bis E17).
Nachtrag 2026-12-07 (Issue #313, `docs/urs-1.8.5/akzent-jotiert.md`): Die Zeilen zu J4 bei `ru` und `uk` sind durch J5 bis J10 ersetzt. Die Zeile `ye´`, `ie´` bei `uk` ist getrennt.

## Bulgarisch (`bg`)

Basis laut Tabelle: `a` zu `а`, `e` zu `е`, `i` zu `и`, `o` zu `о`, `u` zu `у`, `y` zu `ъ`.

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| Buchstabe + `` ` `` (U+0060) | Buchstabe + U+0300 | bestätigt |
| Buchstabe + `´` (U+00B4) | Buchstabe + U+0300 | bestätigt |
| `à` U+00E0, `À` U+00C0 | `а`/`А` + U+0300 | bestätigt |
| `è` U+00E8, `È` U+00C8 | `е`/`Е` + U+0300 | bestätigt |
| `ì` U+00EC, `Ì` U+00CC | `и`/`И` + U+0300 (getrennt, E6) | bestätigt |
| `ò` U+00F2, `Ò` U+00D2 | `о`/`О` + U+0300 | bestätigt |
| `ù` U+00F9, `Ù` U+00D9 | `у`/`У` + U+0300 | bestätigt |
| `ỳ` U+1EF3, `Ỳ` U+1EF2 | `ъ`/`Ъ` + U+0300 | bestätigt |
| `á` U+00E1, `Á` U+00C1 | wie `à` | bestätigt |
| `é` U+00E9, `É` U+00C9 | wie `è` | bestätigt |
| `í` U+00ED, `Í` U+00CD | wie `ì` | bestätigt |
| `ó` U+00F3, `Ó` U+00D3 | wie `ò` | bestätigt |
| `ú` U+00FA, `Ú` U+00DA | wie `ù` | bestätigt |
| `ý` U+00FD, `Ý` U+00DD | wie `ỳ` | bestätigt |
| `yu` + `` ` `` oder `´` | `ю` + U+0300 | bestätigt (E26) |
| `ya` + `` ` `` oder `´` | `я` + U+0300 | bestätigt (E26) |
| `'` (`ь`) + `` ` `` oder `´` | Zeichen bleibt loses Zeichen | bestätigt (E26) |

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
| Vokal + `´` (U+00B4) | Vokal + U+0301 | bestätigt |
| `á` U+00E1, `Á` U+00C1 | `а`/`А` + U+0301 | bestätigt |
| `é` U+00E9, `É` U+00C9 | `е`/`Е` + U+0301 | bestätigt |
| `í` U+00ED, `Í` U+00CD | `и`/`И` + U+0301 | bestätigt |
| `ó` U+00F3, `Ó` U+00D3 | `о`/`О` + U+0301 | bestätigt |
| `ú` U+00FA, `Ú` U+00DA | `у`/`У` + U+0301 | bestätigt |
| `ý` U+00FD, `Ý` U+00DD | `ы`/`Ы` + U+0301 | bestätigt |
| `eh´` | `э`/`Э` + U+0301 | bestätigt |
| `y´e` | `ы` + U+0301, dann `э` | bestätigt (E30) |
| `ja´` oder `já` (U+00E1) | `я` + U+0301 | bestätigt (J1) |
| `ju´` oder `jú` (U+00FA) | `ю` + U+0301 | bestätigt (J1) |
| `je´` oder `jé` (U+00E9) | nach `ruYe`: `е` + U+0301 am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье` mit U+0301 auf `е` | bestätigt (J2) |
| `ya´`, `yu´`, `ye´` und `yá`, `yú`, `yé` | wie `ja`, `ju`, `je` | bestätigt (J4) |
| `ia`, `iu`, `io`, `ie` | `иа`, `иу`, `ио`, `ие` (getrennt) | bestätigt (J5) |
| `ja`, `ya` / `ju`, `yu` / `jo`, `yo` | `я` / `ю` / `ё` | bestätigt (J6) |
| `jó`, `yó`, `jo´`, `yo´` | `ё` + U+0301 | bestätigt (J10) |
| `j+o`, `j\o` | `й` + `о` | bestätigt (J6) |
| `ji´`, `jí` | keine Regel, `ji` bleibt `й` + `и` | bestätigt (J3) |
| Nichtvokal + `´` | `´` bleibt loses Zeichen | bestätigt |

## Ukrainisch (`uk`)

Basis laut Tabelle (`src/00-cyrillic-basis.js`, Blob `aeba6ef3`): `a` zu `а`, `e` zu `е`, `i` zu `і`, `y` zu `и`, `o` zu `о`, `u` zu `у`, `ye` und `ie` zu `є`, `yi` und `ji` zu `ї`, `yu` und `ju` zu `ю`, `ya` und `ja` zu `я`. Entscheidung: `akzent-slawisch.md`, E21 (Regeln von `ru`, E19).

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| Vokal + `´` (U+00B4) | Vokal + U+0301 | bestätigt |
| `á` U+00E1, `Á` U+00C1 | `а`/`А` + U+0301 | bestätigt |
| `é` U+00E9, `É` U+00C9 | `е`/`Е` + U+0301 (nicht `є`) | bestätigt |
| `í` U+00ED, `Í` U+00CD | `і`/`І` + U+0301 | bestätigt |
| `ó` U+00F3, `Ó` U+00D3 | `о`/`О` + U+0301 | bestätigt |
| `ú` U+00FA, `Ú` U+00DA | `у`/`У` + U+0301 | bestätigt |
| `ý` U+00FD, `Ý` U+00DD | `и`/`И` + U+0301 | bestätigt |
| `ye´` | `є` + U+0301 | bestätigt |
| `ie´` | `і` + `е` + U+0301 | bestätigt (J5) |
| `yi´`, `ji´` | `ї` + U+0301 | bestätigt |
| `yu´`, `ju´` | `ю` + U+0301 | bestätigt |
| `ya´`, `ja´` | `я` + U+0301 | bestätigt |
| `je` | `є` (neuer Schlüssel, auch ohne Akzent) | bestätigt (J2) |
| `je´` | `є` + U+0301 | bestätigt (J2) |
| `já` (U+00E1) | `я` + U+0301 | bestätigt (J1) |
| `jú` (U+00FA) | `ю` + U+0301 | bestätigt (J1) |
| `jé` (U+00E9) | `є` + U+0301 | bestätigt (J2) |
| `jí` (U+00ED) | `ї` + U+0301 | bestätigt (J3) |
| `ia`, `iu`, `io`, `ie` | `іа`, `іу`, `іо`, `іе` (getrennt) | bestätigt (J5) |
| `ii`, `Ii`, `II` | `ії`, `Ії`, `ІЇ` | bestätigt (J9) |
| `i+i`, `i\i` | `і` + `і` | bestätigt (J9), Trenner Annahme |
| `jo`, `yo` | `йо` am Wortanfang und nach Vokal, `ьо` nach Konsonant, `о` nach `ь` | bestätigt (J8) |
| `j+o` | `й` + `о` | bestätigt (J7) |
| `jó`, `yó`, `jo´`, `yo´` | wie `jo`, `yo`, U+0301 auf dem `о` | bestätigt (J10) |
| `yá`, `yú`, `yé`, `yí` | wie `ya´`, `yu´`, `ye´`, `yi´` | bestätigt (J4) |
| Nichtvokal + `´` (auch `ь`, `’`) | `´` bleibt loses Zeichen | bestätigt |

## Belarussisch (`be`)

Basis laut Tabelle (`src/00-cyrillic-basis.js`, Blob `aeba6ef3`): `a` zu `а`, `e` zu `е`, `i` zu `і`, `y` zu `ы`, `o` zu `о`, `u` zu `у`, `eh` zu `э`, `ie`, `ye`, `je` zu `е`, `yo`, `jo`, `io` zu `ё`, `yu`, `ju`, `iu` zu `ю`, `ya`, `ja`, `ia` zu `я`, `yje` und `yye` zu `ые`. Entscheidung: `akzent-slawisch.md`, E22.

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| Vokal + `´` (U+00B4) | Vokal + U+0301 | bestätigt |
| `á` U+00E1, `Á` U+00C1 | `а`/`А` + U+0301 | bestätigt |
| `é` U+00E9, `É` U+00C9 | `э`/`Э` + U+0301 (anders als `ru`) | bestätigt |
| `ié`, `jé`, `yé` | `е` + U+0301, ohne Bedingung | bestätigt |
| `í` U+00ED, `Í` U+00CD | `і`/`І` + U+0301 | bestätigt |
| `ó` U+00F3, `Ó` U+00D3 | `о`/`О` + U+0301 | bestätigt |
| `ú` U+00FA, `Ú` U+00DA | `у`/`У` + U+0301 | bestätigt |
| `ý` U+00FD, `Ý` U+00DD | `ы`/`Ы` + U+0301 | bestätigt |
| `iá`, `já`, `yá` | `я` + U+0301 | bestätigt |
| `iú`, `jú`, `yú` | `ю` + U+0301 | bestätigt |
| `ió`, `jó`, `yó` | `ё` + U+0301 | bestätigt |
| `yo´`, `jo´`, `io´` | `ё` + U+0301 | bestätigt |
| `yu´`, `ju´`, `iu´` | `ю` + U+0301 | bestätigt |
| `ya´`, `ja´`, `ia´` | `я` + U+0301 | bestätigt |
| `ie´` | `е` + U+0301 | bestätigt |
| `ye´`, `je´` | `е` + U+0301 am Wortanfang, nach Vokal, `ь`, `ъ`; sonst `ье`, U+0301 auf `е` (ruYe) | bestätigt (Nutzer, Option A, 2026-12-24) |
| `eh´` | `э` + U+0301 | bestätigt |
| `yje´`, `yye´` | `ые`, Akut auf `е` | bestätigt (E24) |
| `y´je` | `ы` + U+0301, dann `е` | bestätigt (E24) |
| `y´e` | `ы` + U+0301, dann `э` | bestätigt (E30) |
| `i´o` | `і` + U+0301, dann `о` | bestätigt (E24) |
| `ýje` | wie `y´je` | bestätigt (E24) |
| `ў` (`w`, `ŭ`) + `´` | `´` bleibt loses Zeichen | bestätigt |
| Nichtvokal + `´` (auch `ь`, `’`) | `´` bleibt loses Zeichen | bestätigt |

## Makedonisch (`mk`)

Basis laut Tabelle (`src/00-cyrillic-basis.js`, Blob `aeba6ef3`): `a` zu `а`, `e` zu `е`, `i` zu `и`, `o` zu `о`, `u` zu `у`, `r` zu `р`, `l` zu `л`, `j` zu `ј`. Gravis (U+0300) nach dem System von `bg`. Entscheidung: `akzent-slawisch.md`, E23.

| Eingabe (Codepoint) | Ergebnis | Status |
|---|---|---|
| Vokal, `r` oder `l` + `` ` `` (U+0060) | Buchstabe + U+0300 | bestätigt |
| Vokal, `r` oder `l` + `´` (U+00B4) | Buchstabe + U+0300 | bestätigt |
| `à` U+00E0, `À` U+00C0 | `а`/`А` + U+0300 | bestätigt |
| `è` U+00E8, `È` U+00C8 | `е`/`Е` + U+0300 | bestätigt |
| `ì` U+00EC, `Ì` U+00CC | `и`/`И` + U+0300 (getrennt, E6) | bestätigt |
| `ò` U+00F2, `Ò` U+00D2 | `о`/`О` + U+0300 | bestätigt |
| `ù` U+00F9, `Ù` U+00D9 | `у`/`У` + U+0300 | bestätigt |
| `á` U+00E1, `Á` U+00C1 | wie `à` | bestätigt |
| `é` U+00E9, `É` U+00C9 | wie `è` | bestätigt |
| `í` U+00ED, `Í` U+00CD | wie `ì` | bestätigt |
| `ó` U+00F3, `Ó` U+00D3 | wie `ò` | bestätigt |
| `ú` U+00FA, `Ú` U+00DA | wie `ù` | bestätigt |
| `ŕ` U+0155, `Ŕ` U+0154 | `р`/`Р` + U+0300 | bestätigt |
| `ĺ` U+013A, `Ĺ` U+0139 | `л`/`Л` + U+0300 | bestätigt |
| Nichtvokal (auch `ј`, `љ`, `њ`, `ѓ`, `ќ`, `ѕ`, `џ`) + `` ` `` oder `´` | Zeichen bleibt loses Zeichen | bestätigt |
