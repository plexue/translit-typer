# Urdu: Eingabe (Entwurf)

Stand: 2027-01-01. Issue #1063, Meilenstein 1.8.5. Status je Eintrag: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer. Es gilt die Projektanweisung. Arabizi in Urdu: siehe docs/urs/persisch/persisch.md (P3).

## Ist-Stand

- Schema `ur` (Urdu): Konverter `convertPersoVowels` in `src/29d-perso-vowels.js`. Das Ezafe ist seit #1063 für `fa` und `ur` umgesetzt (U1); in `ps` und `ckb` bleibt der Bindestrich stehen und das `e` wird als Wort gelesen.
- Hilfetext und Tests zu Urdu: nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| U1 | Wie wird das Ezafe in Urdu (`ur`) geschrieben? | Eingabe `-e` oder `-ye` hinter dem Wort. Es gilt der Endbuchstabe des umgewandelten Wortes: nach Konsonant und nach ی ein Zer (nur mit Vokalzeichen, sonst nichts); nach ے ۓ; nach ا und و ئے; nach ہ ergibt `-ye` ۂ (stummes ہ), `-e` ein Zer (gesprochenes ہ). Die Hamza-Zeichen gelten mit und ohne Vokalzeichen. | bestätigt (Nutzer, Option B; nach ی Option A; ہ Option A) | 2027-01-01 |

## Offene Punkte

- Nach ی nennt die W3C-Orthographie ئ, die Empfehlungen der Muqtadira Qaumi Zaban nennen Zer; gewählt ist Zer.
- Ezafe für Sorani (`ckb`), Osmanisch und Paschto: nicht entschieden, Paschto nicht belegt.

## Quellen (Lesestand 2027-01-01)

| Quelle | Lesestand |
|---|---|
| W3C, Urdu orthography notes (r12a.github.io/scripts/arab/ur.html) | Ausschnitt |
| Columbia University, Handout Izāfat | Ausschnitt |
| Wikipedia: Urdu alphabet, Ezāfe | Ausschnitt |
| Empfehlungen der Muqtadira Qaumi Zaban (Wiedergabe auf dawateislami.net) | Ausschnitt; Original nicht gelesen |
| `src/29d-perso-vowels.js`, `src/29-perso-arabic.js` | vollständig |
