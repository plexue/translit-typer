# Hamza: Träger und Auslöser (zentral)

Stand: 2027-01-01. Issue #1070 (Teil von #194), Meilenstein 1.8.5. Status je Eintrag: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Es gilt die Projektanweisung. Kennung: `HZ-`. Die Schrift-URS in `docs/urs/<thema>/` verweist auf diese Datei und nennt nur Abweichungen.

## Aufbau

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| HZ-G1 | Wo stehen die Hamzaregeln? | Zentral in dieser Datei: ein Abschnitt je Schrift in der Reihenfolge `ar`, `fa`, `ur`, `ps`, `ckb`, `sd`, `pnb`, `bsar`, `bear`. Die Schrift-URS verweist hierher. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-G2 | Gilt die Regel von `ar` für andere Schriften? | Nicht automatisch. Jede Schrift wird einzeln entschieden und nennt, ob sie `ar` folgt oder abweicht. | Entwurf | 2027-01-01 |

## Arabisch (`ar`)

Ist-Stand: `src/29e-arabic-b.js` (`resolveHamza`), gelesen am 2027-01-01, in der App nicht geprüft.

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-A1 | Welche Eingaben erzeugen ein Hamza? | `'`, `ʼ`, `ʾ` und Arabizi `2`. | Entwurf (aus Code) | 2027-01-01 |
| HZ-A2 | Welcher Träger gilt in der Wortmitte? | Der stärkere Vokal von Hamza und vorangehendem kurzem Vokal: Kasra ergibt ئ, Damma ergibt ؤ, Fatha ergibt أ. Ohne Vokal steht ء. | Entwurf (aus Code; Quelle: Wikipedia „Hamza“) | 2027-01-01 |
| HZ-A3 | Was gilt am Wortanfang? | Hamza mit `a` oder `u` ergibt أ, mit `i` ergibt es إ. Steht kein Vokal dahinter, ergibt es ء. | Entwurf (aus Code) | 2027-01-01 |
| HZ-A4 | Wann entsteht Madda آ? | Am Wortanfang bei `ʾā` (Hamza plus langes ā). In der Wortmitte, wenn langes ā folgt und davor weder ein langer Vokal noch ein Kasra oder Damma steht. | Entwurf (aus Code) | 2027-01-01 |
| HZ-A5 | Was gilt nach einem langen Vokal? | Folgt ein Kasra-Vokal, steht ئ, sonst ء. | Entwurf (aus Code; Abweichung zur Quelle offen, siehe Offene Punkte) | 2027-01-01 |
| HZ-A6 | Was gilt am Wortende? | Nach kurzem Vokal steht der zugehörige Träger (أ, ؤ, ئ). Nach einem langen Vokal oder ohne Vokal davor steht ء. | Entwurf (aus Code; Quelle: abuarabacademy.com) | 2027-01-01 |
| HZ-A7 | Wirkt die Option „Vokalzeichen“ auf den Träger? | Nein. Die Träger und آ gelten immer. Fatha, Kasra, Damma, Sukun und Schadda stehen nur mit der Option (`docs/urs/arabisch/arabisch-schema.md` A5). | Entwurf (aus Code, `src/47j-arabic-b-register.js`) | 2027-01-01 |

## Offene Punkte

- HZ-A5: Die Wikipedia nennt, dass vorangehende lange Vokale für den Träger ignoriert werden. Der Code setzt nach einem langen Vokal ء, außer vor einem Kasra-Vokal. Bei folgendem `u` ist der Unterschied offen.
- HZ-A3: Die Quellen schreiben am Wortanfang immer einen Alif. Der Code setzt ء, wenn kein Vokal folgt.
- Arabizi `2` läuft in `ar` durch dieselbe Trägerwahl, in `fa`, `ur`, `ps`, `ckb`, `sd` und `pnb` ergibt es immer ء. Das entscheidet der Abschnitt der jeweiligen Schrift.
- Tests zu Hamza in `ar`: nicht gelesen.
- Abschnitte für `fa`, `ur`, `ps`, `ckb`, `sd`, `pnb`, `bsar`, `bear`: folgen.

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| `src/29e-arabic-b.js`, `docs/urs/arabisch/arabisch-schema.md` | vollständig |
| `src/47j-arabic-b-register.js` | Ausschnitt |
| Wikipedia „Hamza“ (en), abuarabacademy.com „Hamza in Arabic“ | Ausschnitt |
