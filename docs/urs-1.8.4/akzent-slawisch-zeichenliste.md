# Zeichenliste Akzente, slawische kyrillische Schriften (1.8.4)

Stand: 2026-12-06. Status: Entwurf. Quelle: `src/00-cyrillic-basis.js` (Blob `aeba6ef3`, Stand `main` 0bb79e2f). Entscheidungen: `akzent-slawisch.md` (E15 bis E17).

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
| `ý` U+00FD, `Ý` U+00DD | wie `ỳ` | Annahme |

Offen:

- Eingabe `` ` `` oder `´` hinter `ъ`, `ю`, `я`, `ь`, `ѝ` (nicht geprüft).
- Prüfung der Tabellen von `bg` in `33a` (nicht gelesen).
- Beispiele für `tests/golden.json`.

## Vokale je Schrift

Stand: 2026-12-06. Gilt für Groß- und Kleinbuchstaben. Quellen: `src/00-cyrillic-basis.js` (Blob `aeba6ef3`) und `src/32-cyrillic-kartvelian.js` (Blob `293a8391`), Stand `main` 0bb79e2f. Entscheidung: `akzent-slawisch.md`, E18.

| Schrift | Vokale | Status |
|---|---|---|
| `ru` | `а е ё и о у ы э ю я` | bestätigt |
| `be` | `а е ё і о у ы э ю я` | bestätigt |
| `uk` | `а е є и і ї о у ю я` | bestätigt |
| `rue` | `а е ё є и і ї о у ы э ю я` | bestätigt |
| `rsk` | `а е є и ї о у ю я` | bestätigt |
| `bg` | `а е и о у ъ ю я` | bestätigt; `ъ` als Vokal ist Annahme |
| `mk` | `а е и о у`, dazu `р` und `л` (immer) | bestätigt |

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
| `ý` U+00FD, `Ý` U+00DD | `ы`/`Ы` + U+0301 | Annahme |
| Nichtvokal + `´` | `´` bleibt loses Zeichen | bestätigt |

Offen: Ob die Doku ausdrücklich erwähnen soll, dass `eh´` zu `э` plus Akut führt, während `é` zu `е` plus Akut führt.
