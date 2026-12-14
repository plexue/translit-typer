# Krimtatarisch, Entscheidungen

Stand: 2026-12-13. Status: Entwurf. Issue: #451 (Teil von #386). Branch: `docs-urs-gruppe-13`.
Alle Einträge sind Entwurf oder Annahme, außer ausdrücklich als bestätigt gekennzeichnet.

## Ist-Stand (Schema, nur gelesen, nicht mit der Engine berechnet)

- Schema `crh` in `src/32-cyrillic-kartvelian.js` (Blob `293a839`, später Blob `11d12b7` in der Codesuche gemeldet), Russisch-Basis mit `jo`/`ju`/`ja`/`je` → й+Vokal ersetzt durch die Basis der Funktion `cyrj`.
- Zusatztasten: `c` → ц, `gh`/`ğ` → гъ, `q` → къ, `ng`/`ñ` → нъ, `dj` → дж, `ç` → ч, `ş` → ш, `ı` → ы, `x` → х, `y` → ы, `j` → й.
- Schema-Label heute: "Krimtatarisch (Kyrillisch)". Die Hilfeseite ist nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 37 Zellen der Kyrillisch-Tabelle in Wikipedia (en), Crimean Tatar alphabet (von Hand gezählt; Гъ, Къ, Нъ, Дж zählen als eigene Zellen). Zeichenliste siehe `krimtatarisch-zeichenliste.md`, Abschnitt Kyrillisch | Annahme | 2026-12-11 |
| E2 | Ordnername | `krimtatarisch` (Ordner nach der Sprache ohne Schrift, AU-O2). Ersetzt den früheren Namen `krimtatarisch-kyrillisch` (Annahme vom 2026-12-11) | bestätigt (Nutzer) | 2026-12-13 |
| E3 | Eingabe | Vorerst der Stand im Schema; Änderungen nur als Fragen | Entwurf | 2026-12-11 |
| E4 | Variante Arabisch | Die arabische Schrift kommt später als Variante dazu, als eigener Abschnitt in der Zeichenliste (ZL-B9). Umfang, Quellen und Eingabe sind offen | bestätigt (Nutzer; Umfang offen) | 2026-12-13 |
| E5 | Eingabe y und ı | Die Eingabe orientiert sich am krimtatarischen Lateinalphabet (Latein 1992). `ı` ergibt immer ы. `y` ergibt vor a, e, o/ö, u/ü die Buchstaben я, е, ё, ю; й nach einem Vokalbuchstaben ohne folgenden Vokal; ы, wenn kein Vokalbuchstabe daneben steht. `yy` ergibt am Wortanfang und nach einem Vokalbuchstaben й, ы (wie `yı`), nach einem Konsonantbuchstaben ы, й (wie `ıy`). `yyy` und längere Ketten nur mit dem Trenner `\`. Й plus Vokal ergibt sich über den Trenner (`y\a`). Vorbild: Gagausisch F4 (`docs/urs/gagausisch/gagausisch-zeichenliste.md`, Abschnitt B, Blob `a96d580`, vollständig gelesen). Unterschied: я, е, ё, ю sind hier reguläre Buchstaben (Korrespondenztabelle), nicht nur Lehnwörter. Offen: gilt die Regel auch bei der Latein-Eingabe? | bestätigt (Nutzer: Grundsatz, `y` und `ı` kollidieren nicht); Einzelheiten der Regel Annahme, von Hand berechnet | 2026-12-14 |
| E6 | Eingabe ng und n\g | Variante B (Nutzer): `ng` und `ñ` ergeben нъ (wie im Schema). нг (n plus g, zum Beispiel özenge → озенге) entsteht nur mit dem Trenner `\`: `n\g`. Abweichung vom Latein, wo `ng` immer n plus g ist (kein Digraph); sie ist bewusst, damit die gewohnte Eingabe `ng` → нъ bleibt. Belege: Wikipedia (en), Crimean Tatar alphabet, Beispieltext (özenge → озенге, Ausschnitt); Wikipedia (ru), Крымскотатарская письменность (Ñ ñ = Нъ нъ, Ausschnitt); Kırım Derneği, İmlâ Kuralları, Abschnitt 3 (wann ñ geschrieben wird; Ausschnitt). Das Programm kann ñ und n nicht grammatisch unterscheiden; der Nutzer wählt | bestätigt (Nutzer) | 2026-12-14 |
| E7 | Eingabe ö und ü | Das echte Zeichen `ö` oder `ü` ergibt о bzw. у, wenn es das erste Vokalzeichen im Wort ist und davor der Wortanfang oder b, c, g, k, m, p, ş steht. Sonst ergibt es ё bzw. ю. Nach `y` gilt immer ю (yüzüm → юзюм). Beispiele: öz → озь, böyle → бойле, köz → козь, üç → учь, gül → гуль, bütün → бутюн, mümkün → мумкюн, tögerek → тёгерек, dört → дёрт, süt → сют, türkü → тюркю. Bei ASCII-Eingabe entscheidet der Nutzer selbst: `bo`, `bu` ergeben бо, бу; `tyo`, `byu` ergeben тё, бю (Regel E5). Ь ist nicht ableitbar (голь, козь, но гузель, дерслик) und kommt nur über `'`. Beantwortet F6 und F7 (ö → о und ü → ю als alleinige Zuordnung entfallen). Belege: Wikipedia (ru), Крымскотатарский язык, Abschnitt Vokale (Ausschnitt); ana-yurt.com, Крымскотатарский алфавит (vollständig). Ein Text von 1920 (кюплер) weicht ab; er gilt als ältere Schreibung. Offen: Prüfung gegen Меметов, Къырымтатар тилининъ имля лугъаты (nicht gelesen) und Machbarkeit in der Engine (nicht geprüft) | Entwurf | 2026-12-14 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Crimean Tatar alphabet (Abschnitte Cyrillic script, Correspondence table) | Ausschnitt |
| Wikipedia (de), Krimtatarische Sprache (Kyrillisches Alphabet, Lateinisches Alphabet mit IPA) | Ausschnitt |
| Omniglot | nicht gelesen (Abruf fehlgeschlagen) |
| Fandom (languages.fandom.com) | nicht gelesen (Abruf fehlgeschlagen) |
| Eurphon (eurphon.info) | Ausschnitt (Startseite; Sprachseite nicht gelesen) |
| `src/32-cyrillic-kartvelian.js` | vollständig (Stand 2026-12-11, Issue #451) |
| Hilfeseite | nicht gelesen |

## Hinweise

- Die Spalte Latein folgt der Korrespondenztabelle der Quelle (heutige Latein-Fassung von 1992); bei Ё, Е, О, У, Ю, Я hängt sie von der Stellung im Wort ab.
- IPA: Die Quellen geben für das Kyrillische keine Werte an. Die Werte der Zeichenliste sind über Kyrillisch, Latein (1992) und die IPA-Angaben der de-Wikipedia für das Lateinische abgeleitet. Das ist eine Annahme; sieben Zeilen bleiben "-".
- Das Kyrillische wurde 1938 eingeführt (laut Quelle); das Schema heißt "Kyrillisch" ohne Jahresangabe.
- Beispiele fehlen, bis Quellen dafür gelesen sind.

## Offene Punkte

Siehe `krimtatarisch-fragen.md`.
