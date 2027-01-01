# Sindhi und Shahmukhi: Eingabe (Entwurf)

Stand: 2027-01-01. Issue #1065, Meilenstein 1.8.5. Status je Eintrag: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Es gilt die Projektanweisung.

## Ist-Stand

- Schemata `sd` (Sindhi) und `pnb` (Shahmukhi): Tabellen in `src/29a-sindhi-shahmukhi.js`, Konverter `convertPerso` in `src/29-perso-arabic.js` (anders als `fa`, `ur`, `ps` und `ckb` ohne Tanwin, Hamza-Träger und Vokalzeichen). Eine URS zu beiden Schemata gibt es bisher nicht.
- Arabizi gilt im Code in `ar`, `fa`, `ur`, `ps` und `ckb`, in `sd` und `pnb` bisher nicht (docs/urs/persisch/persisch.md, P1 bis P3).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| S1 | Gilt Arabizi in Sindhi (`sd`) und Shahmukhi (`pnb`)? | Ja, zusätzlich und ohne Schalter wie in `fa` (P1, P2): Ziffern im Wort sind Buchstaben nach der Tabelle P2 (`2` ء, `3` ع, `3'` غ, `5` خ, `6` ط, `6'` ظ, `7` ح, `9` ص, `9'` ض), reine Zahlen bleiben Ziffern. Tanwin, Hamza-Träger und die Option „Vokalzeichen“ kommen dadurch nicht hinzu. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| S2 | Gilt Arabizi in Bosnisch-Arabisch (`bsar`, Arebica)? | Nein. `bsar` bleibt ohne Arabizi; die Ziffern `2 3 5 6 7 9` bleiben dort Ziffern. Der Code ändert sich nicht. | bestätigt (Nutzer, Option B) | 2027-01-01 |
| S3 | Gilt Arabizi in Belarussisch-Arabisch (`bear`, Kitab)? | Nein. `bear` bleibt ohne Arabizi; die Eingabe ist die Łacinka, und jede Ziffer ergibt eine arabisch-indische Ziffer. Der Code ändert sich nicht. | bestätigt (Nutzer, Option B) | 2027-01-01 |

## Offene Punkte

- Eine URS für die übrigen Regeln von `sd` und `pnb`: fehlt.

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| `src/29a-sindhi-shahmukhi.js`, `src/39a-sd-pnb-texts.js`, `src/29-perso-arabic.js`, `src/47h-vowels-register.js` | vollständig |
| docs/urs/persisch/persisch.md (P1 bis P3) | vollständig |
| Tests zu `sd` und `pnb`, Hinweistext in `index.html` | nicht gelesen |
