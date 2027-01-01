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
| HZ-A1 | Welche Eingaben erzeugen ein Hamza? | `'`, `ʾ` und Arabizi `2`. `ʼ` (U+02BC) entfällt als Auslöser; der Code folgt in einem eigenen Schritt. | bestätigt (Nutzer, Option B) | 2027-01-01 |
| HZ-A2 | Welcher Träger gilt in der Wortmitte? | Der stärkere Vokal von Hamza und vorangehendem kurzem Vokal: Kasra ergibt ئ, Damma ergibt ؤ, Fatha ergibt أ. Ohne Vokal steht ء. | bestätigt (Nutzer, Option A; Quellen: Wikipedia en und ar) | 2027-01-01 |
| HZ-A3 | Was gilt am Wortanfang? | Hamza mit `a` oder `u` ergibt أ, mit `i` ergibt es إ, mit langem `ā` آ. Steht kein Vokal dahinter, ergibt es ء. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-A4 | Wann entsteht Madda آ? | Am Wortanfang bei `ʾā` (Hamza plus langes ā). In der Wortmitte, wenn langes ā folgt und davor weder ein langer Vokal noch ein Kasra oder Damma steht. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-A5 | Was gilt direkt nach einem langen Vokal oder nach Waw oder Ya mit Sukun? | Nach ā: folgendes a ergibt ء, u ergibt ؤ, i ergibt ئ. Nach ū oder Waw mit Sukun: a und u ergeben ء, i ergibt ئ. Nach ī oder Ya mit Sukun: jedes ergibt ئ. Quelle: Wikipedia (ar), Tabelle zum mittleren Hamza. Der Code weicht ab (nach langem Vokal nur vor i ئ, sonst ء) und wird in einem eigenen Schritt angepasst. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-A6 | Was gilt am Wortende? | Nach kurzem Vokal steht der zugehörige Träger (أ, ؤ, ئ). Nach einem langen Vokal oder ohne Vokal davor steht ء. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-A7 | Wirkt die Option „Vokalzeichen“ auf den Träger? | Nein. Die Träger und آ gelten immer. Fatha, Kasra, Damma, Sukun und Schadda stehen nur mit der Option (`docs/urs/arabisch/arabisch-schema.md` A5). | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Offene Punkte

- Code: HZ-A1 (`ʼ` entfällt) und HZ-A5 (Tabelle nach langem Vokal) müssen in `src/29e-arabic-b.js` umgesetzt werden. Ob Waw und Ya mit Sukun (Diphthonge `aw`, `ay`) dort schon als Vorgänger erkannt werden, ist nicht geprüft.
- HZ-A5: Die englische Wikipedia nennt für ū plus u ؤ statt ء. Gewählt ist die Tabelle der arabischen Wikipedia.
- Arabizi `2` läuft in `ar` durch dieselbe Trägerwahl, in `fa`, `ur`, `ps`, `ckb`, `sd` und `pnb` ergibt es immer ء. Das entscheidet der Abschnitt der jeweiligen Schrift.
- Tests zu Hamza in `ar`: nicht gelesen.
- Abschnitte für `fa`, `ur`, `ps`, `ckb`, `sd`, `pnb`, `bsar`, `bear`: folgen.

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| `src/29e-arabic-b.js`, `docs/urs/arabisch/arabisch-schema.md` | vollständig |
| `src/47j-arabic-b-register.js` | Ausschnitt |
| Wikipedia „Hamza“ (en), Wikipedia „همزة“ (ar), abuarabacademy.com „Hamza in Arabic“ | Ausschnitt (Regelteile) |
