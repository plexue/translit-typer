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

## Persisch (`fa`)

Ist-Stand: `src/29d-perso-vowels.js`, gelesen am 2027-01-01. Nur Abweichungen von `ar`.

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-F1 | Wie verhält sich `fa` zu `ar`? | `fa` folgt HZ-A1 bis HZ-A7, außer in HZ-F2 bis HZ-F4. Arabizi `2` löst wie `'` alle Hamza-Regeln aus (ersetzt `docs/urs/persisch/persisch.md` P2 für `2`). | bestätigt (Nutzer, Option A; `2`: Ja) | 2027-01-01 |
| HZ-F2 | Was gilt am Wortanfang? | Hamza mit `a`, `u` oder `i` ergibt ein schlichtes ا ohne Hamza-Zeichen, mit langem `ā` آ. Ohne Vokal ء. أ und إ entfallen. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-F3 | Was gilt nach langem ā in der Wortmitte? | Der Träger ist immer ئ, egal welcher Vokal folgt. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-F4 | Was gilt am Wortende nach langem ā? | Das Hamza entfällt (انشا statt انشاء). | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Urdu (`ur`)

Ist-Stand: `src/29d-perso-vowels.js`, gelesen am 2027-01-01 (gleicher Konverter wie `fa`). Nur Abweichungen von `fa`.

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-U1 | Welcher Träger gilt in der Wortmitte nach langem Vokal? | Der folgende Vokal entscheidet: i, ī und e ergeben ئ, ū und o ergeben ؤ (آؤ, پاؤں, کوئی, آئے). Quellen: Columbia-Handout „Hamza(h)“, املا نامہ. | bestätigt (Nutzer, Option B) | 2027-01-01 |
| HZ-U2 | Was gilt am Wortende nach langem Vokal? | Das Hamza bleibt als ء stehen (جزء). Quelle: Urdu-Wikipedia. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-U3 | Was gilt nach langem Vokal vor kurzem a? | Der Träger ist ئ wie in `fa` (HZ-F3). Eine Urdu-Quelle dazu wurde nicht gefunden. | bestätigt (Nutzer, Option B) | 2027-01-01 |
| HZ-U4 | Was gilt nach Kasra vor einem folgenden Vokal? | Es steht ein schlichtes ی statt eines Hamza-Trägers (کِیے, لِیے). Quelle: املا نامہ. | bestätigt (Nutzer, Option A) | 2027-01-01 |
| HZ-U5 | Wie verhält sich `ur` zu `fa`? | `ur` folgt `fa` (HZ-F1 bis HZ-F4, damit HZ-A1 bis HZ-A7), außer in HZ-U1 bis HZ-U4. Arabizi `2` löst alle Hamza-Regeln aus (ersetzt `docs/urs/persisch/persisch.md` P2 und P3 für `2`). | bestätigt (Nutzer, Option A; `2`: Ja) | 2027-01-01 |

## Paschto (`ps`)

Ist-Stand: `src/29d-perso-vowels.js`, gelesen am 2027-01-01 (gleicher Konverter wie `fa`). Nur Abweichungen von `fa`.

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-P1 | Wie verhält sich `ps` zu `fa`? | `ps` folgt `fa` (HZ-F1 bis HZ-F4, damit HZ-A1 bis HZ-A7) ohne Abweichung. Hamza kommt im Paschto nur in arabischen Lehnwörtern vor; eine abweichende Paschto-Quelle wurde nicht gefunden. | bestätigt (Nutzer, Option B) | 2027-01-01 |
| HZ-P2 | Löst Arabizi `2` in `ps` die Hamza-Regeln aus? | Ja, wie in `ar`, `fa` und `ur` (ersetzt `docs/urs/persisch/persisch.md` P3 für `2` in `ps`). | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Sorani (`ckb`)

Ist-Stand: `src/29d-perso-vowels.js` (`hamza = id !== "ckb"`), gelesen am 2027-01-01. Die Tabelle `ckb` in `src/29-perso-arabic.js` ist nicht gelesen.

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-K1 | Wie verhält sich `ckb` zu `ar`? | `ckb` hat keine Hamza-Trägerwahl. `'` ergibt ئ, Arabizi `2` ergibt ء (`docs/urs/persisch/persisch.md` P3); أ, إ, ؤ und آ entfallen. Im Sorani steht Hamza nur als ئ, damit nicht zwei Vokale zusammenstoßen. Quellen: Kurdische Wikipedia „ڕێنووسی زمانی کوردی“, Romanization of Kurdish (UK, 2022). | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Sindhi (`sd`)

Ist-Stand: `convertPerso` in `src/29-perso-arabic.js` (laut `docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md` vollständig gelesen), ohne Hamza-Träger.

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-D1 | Wie verhält sich `sd`? | `sd` hat keine Hamza-Trägerwahl. `'` und Arabizi `2` ergeben immer ء (`docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md` S1). Im Sindhi ist ئ ein eigener Buchstabe, und ء steht in Wörtern wie پوءِ allein; eine Regel zur Trägerwahl wurde nicht gefunden. | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Shahmukhi (`pnb`)

Ist-Stand: `convertPerso` in `src/29-perso-arabic.js` (laut `docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md` vollständig gelesen), ohne Hamza-Träger. Nur Abweichungen von `ur`.

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-S1 | Wie verhält sich `pnb` zu `ur`? | `pnb` folgt `ur` (HZ-U1 bis HZ-U5, damit HZ-F1 bis HZ-F4 und HZ-A1 bis HZ-A7) ohne Abweichung, einschließlich Arabizi `2` als Auslöser. Quelle: Ladoo „Shahmukhi Alphabet“ (ئ in کوئی, ؤ in آؤ). Der Code braucht dafür eine Trägerwahl, die `convertPerso` nicht hat. | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Bosnisch-Arabisch (`bsar`) und Belarussisch-Arabisch (`bear`)

Ist-Stand: Die Hamza-Behandlung im Code ist nicht gelesen; die Suche nach Hamza-Zeichen in `src/` ergab keinen Treffer für beide Schemata. Arabizi gilt dort nicht (`docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md` S2 und S3).

| Nr. | Frage | Regel | Status | Datum |
|---|---|---|---|---|
| HZ-B1 | Wie verhalten sich `bsar` und `bear`? | Beide haben keine Hamza-Trägerwahl: أ, إ, ؤ, ئ und آ entstehen dort nicht aus einem Hamza-Auslöser. Der Code ändert sich nicht. Im Kitab steht ء als Konsonantenzeichen, anlautende Vokale stehen mit ا plus Vokalzeichen. Quellen: Wikipedia „Belarusian Arabic alphabet“, Wiener Masterarbeit zu Arabismen im bosnischen Aljamiado. | bestätigt (Nutzer, Option A) | 2027-01-01 |

## Offene Punkte

- Code: HZ-A1 (`ʼ` entfällt) und HZ-A5 (Tabelle nach langem Vokal) müssen in `src/29e-arabic-b.js` umgesetzt werden. Ob Waw und Ya mit Sukun (Diphthonge `aw`, `ay`) dort schon als Vorgänger erkannt werden, ist nicht geprüft.
- Code `fa`: `ʾ` als neuer Auslöser, `ʼ` entfällt, Anlaut (HZ-F2), Wortmitte nach ā (HZ-F3) und Wortende nach ā (HZ-F4) müssen in `src/29d-perso-vowels.js` umgesetzt werden; `ur` und `ps` nutzen denselben Konverter.
- Code `fa`, `ur` und `ps`: Arabizi `2` ist dort bisher ein gewöhnlicher Konsonant (ء) und läuft nicht durch die Trägerwahl. HZ-U1 bis HZ-U4 fehlen im Code.
- Code `pnb`: Die Trägerwahl nach HZ-S1 fehlt in `convertPerso`; ob `pnb` den Konverter von `fa` und `ur` nutzen kann, ist nicht geprüft.
- Widerspruch: `docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md` S1 (bestätigt) nennt `2` in `pnb` als ء und schließt Hamza-Träger aus. Das gilt für `pnb` nach HZ-S1 nicht mehr; die Änderung in S1 ist noch nicht geschrieben. Für `sd` bleibt S1 unverändert (HZ-D1).
- HZ-A5: Die englische Wikipedia nennt für ū plus u ؤ statt ء. Gewählt ist die Tabelle der arabischen Wikipedia.
- Arabizi `2` löst in `ar`, `fa`, `ur`, `ps` und `pnb` alle Hamza-Regeln aus. In `ckb` und `sd` ergibt es ء (HZ-K1, HZ-D1); in `bsar` und `bear` gibt es kein Arabizi.
- Paschto: Die Eingaben für ۀ, ئ und ۍ (eigene Buchstaben mit Hamza-Zeichen) und ihr Verhältnis zur Trägerwahl sind nicht gelesen.
- Code `bsar` und `bear`: Die Hamza-Behandlung ist nicht gelesen; HZ-B1 setzt voraus, dass der Code keine Trägerwahl enthält.
- Tests zu Hamza in allen neun Schemata: nicht gelesen.

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| `src/29e-arabic-b.js`, `docs/urs/arabisch/arabisch-schema.md` | vollständig |
| `src/29d-perso-vowels.js`, `docs/urs/persisch/persisch.md`, `docs/urs/urdu/urdu.md`, `docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md` | vollständig |
| `src/47j-arabic-b-register.js` | Ausschnitt |
| Wikipedia „Hamza“ (en), Wikipedia „همزة“ (ar), abuarabacademy.com „Hamza in Arabic“ | Ausschnitt (Regelteile) |
| Persian Online (University of Texas) „Hamze“, wetype.ir, utype.ir, Wikipedia „Hamza“ (de) | Ausschnitt (Regelteile) |
| Columbia-Handout „Hamza(h)“, Wikipedia „ہمزہ“ (ur), املا نامہ (urduweb.github.io/imla), UT Austin „Urdu Script & Pronunciation“, Library of Congress Urdu Romanization Table | Ausschnitt (Regelteile) |
| Wikipedia „Pashto alphabet“ und „Hā with hamza above“ (en), Taand-Artikel „همزه (ء) په پښتو کې“ | Ausschnitt (Regelteile) |
| Kurdische Wikipedia „ڕێنووسی زمانی کوردی“, Romanization of Kurdish (UK, 2022), Library of Congress Kurdish Romanization Table, MELL, Kurdish alphabets (Wikipedia en) | Ausschnitt (Regelteile) |
| Ladoo „Shahmukhi Alphabet Chart“, Sindhi Language Authority, everyalphabet.com „Sindhi“ | Ausschnitt (Regelteile) |
| Wikipedia „Belarusian Arabic alphabet“ und „Arebica“, Unicode-Antrag zu Bosnisch-Arabisch, Wiener Masterarbeit zu Arabismen im bosnischen Aljamiado | Ausschnitt (Regelteile) |
