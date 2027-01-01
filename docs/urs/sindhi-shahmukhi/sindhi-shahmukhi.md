# Sindhi und Shahmukhi: Eingabe (Entwurf)

Stand: 2027-01-01. Issue #1065, Meilenstein 1.8.5. Status je Eintrag: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Es gilt die Projektanweisung.

## Ist-Stand

- Schemata `sd` (Sindhi) und `pnb` (Shahmukhi): Tabellen in `src/29a-sindhi-shahmukhi.js`, Konverter `convertPerso` in `src/29-perso-arabic.js` (anders als `fa`, `ur`, `ps` und `ckb` ohne Tanwin, Hamza-Träger und Vokalzeichen). Eine URS zu beiden Schemata gibt es bisher nicht.
- Arabizi ist im Code für `fa`, `ur`, `ps`, `ckb`, `sd` und `pnb` eingetragen (`src/29d-perso-vowels.js`; docs/urs/persisch/persisch.md, P1 bis P3). In `ar` steht es in `src/29e-arabic-b.js`. In `fa`, `ur`, `ps` und `pnb` ist `2` dort ein gewöhnlicher Konsonant ء und löst keine Hamza-Regeln aus (Issue #1077).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| S1 | Gilt Arabizi in Sindhi (`sd`) und Shahmukhi (`pnb`)? | Ja, zusätzlich und ohne Schalter wie in `fa` (P1, P2): Ziffern im Wort sind Buchstaben nach der Tabelle P2 (`2` ء in `sd`, in `pnb` löst `2` die Hamza-Regeln aus (`docs/urs/hamza/hamza.md`, HZ-S1), `3` ع, `3'` غ, `5` خ, `6` ط, `6'` ظ, `7` ح, `9` ص, `9'` ض), reine Zahlen bleiben Ziffern. Tanwin und die Option „Vokalzeichen“ kommen dadurch nicht hinzu. Hamza-Träger kommen in `sd` nicht hinzu (HZ-D1), in `pnb` gelten sie nach HZ-S1. | bestätigt (Nutzer, Option A; `2` in `pnb` geändert am 2027-01-01: Ja) | 2027-01-01 |
| S2 | Gilt Arabizi in Bosnisch-Arabisch (`bsar`, Arebica)? | Nein. `bsar` bleibt ohne Arabizi; die Ziffern `2 3 5 6 7 9` bleiben dort Ziffern. Der Code ändert sich nicht. | bestätigt (Nutzer, Option B) | 2027-01-01 |
| S3 | Gilt Arabizi in Belarussisch-Arabisch (`bear`, Kitab)? | Nein. `bear` bleibt ohne Arabizi; die Eingabe ist die Łacinka, und jede Ziffer ergibt eine arabisch-indische Ziffer. Der Code ändert sich nicht. | bestätigt (Nutzer, Option B) | 2027-01-01 |

## Offene Punkte

- Eine URS für die übrigen Regeln von `sd` und `pnb`: fehlt.
- Hamza-Träger in `pnb` (HZ-S1 in `docs/urs/hamza/hamza.md`): im Code noch nicht umgesetzt.

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| `src/29a-sindhi-shahmukhi.js`, `src/39a-sd-pnb-texts.js`, `src/29-perso-arabic.js`, `src/47h-vowels-register.js` | vollständig |
| `src/29d-perso-vowels.js`, `src/29e-arabic-b.js` | vollständig |
| docs/urs/persisch/persisch.md (P1 bis P3) | vollständig |
| docs/urs/hamza/hamza.md (HZ-D1, HZ-S1) | vollständig |
| Tests zu `sd` und `pnb`, Hinweistext in `index.html` | nicht gelesen |
