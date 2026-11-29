# Swahili Ajami (`sw`), arabische Schrift

Status: Entwurf vom 29.11.2026, Regeln nach dem Wikipedia-Artikel (Swahili Ajami, Rechtschreibung von Yahya Ali Omar, Mombasa 1997). Umfang Variante B (bestätigt): Diakritika und Hamza, keine Betonungsträger. Es gibt keine einheitliche Norm. Nicht von Muttersprachlern geprüft.

## Konsonanten

| Eingabe | Ausgabe | Eingabe | Ausgabe |
| ------- | ------- | ------- | ------- |
| b | ب | s | س |
| p | پ | S | ص |
| t | ت | sh | ش |
| t~ | ٹ | gh | غ |
| T | ط | f | ف |
| th | ث | v | ڤ |
| j | ج | k | ك |
| ch | چ | g | ڠ (U+06A0) |
| kh | خ | q | ق |
| d | د | l | ل |
| d~ | ڈ | m | م |
| D | ض | n | ن |
| dh | ذ | ng' | نݝ (U+075D) |
| r | ر | ny | نْي |
| z | ز | w | و |
| Z | ظ | h | ه |
| zh | ژ | H | ح |
| ` | ع | y | ي |

- `t` und `d` sind dental. `t~` und `d~` ergeben das alveolare ٹ ڈ.
- `S T D Z H` sind die Buchstaben der arabischen Lehnwörter (ص ط ض ظ ح), Backtick ist ع. `h` ist ه (der Artikel schreibt h in einzelnen Beispielen ح, in der Buchstabentabelle ه).
- `ng'` steht in `TODO-1.8.0.md` als ن۝ (U+06DD, Versende-Zeichen). Das ist ein Zeichenfehler, die Quelle schreibt نݝ (U+075D).
- Digraphe trennt `\` (zum Beispiel `t\h`, `n\y`, `n\g`).

## Aspiriert

`'` nach dem Konsonanten (Tabelle der Quelle, uneinheitlich übernommen):

| Eingabe | Ausgabe |
| ------- | ------- |
| p' | پْھ |
| t' | تْھ |
| t~' | ٹھ |
| k' | كھ |
| ch' | چھ |

## Vorgenasale und silbisches m

| Eingabe | Ausgabe |
| ------- | ------- |
| mb | نْب |
| nd | نْد |
| nd~ | نْڈ |
| ng | نْڠ |
| nj | نْج |
| m\b | مْب |

`n\d` und `n\g` bleiben ohne Vorgenasal (ن + د, ن + ڠ). `m\b` ist das silbische m der Klasse 1.

## Vokale (Variante B)

Der Vokalzeichen-Schalter (Standard an) steuert die Diakritika. Bei aus entfallen sie, Alif und Hamza am Wortanfang und die Hamza-Träger bleiben.

| Eingabe | Wortanfang | sonst (auf dem Konsonanten davor) |
| ------- | ---------- | --------------------------------- |
| a | أَ | ◌َ |
| e | إٖ | ◌ٖ (U+0656) |
| i | إِ | ◌ِ |
| o | أٗ | ◌ٗ (U+0657) |
| u | أُ | ◌ُ |

## Vokalfolgen

Steht ein Vokal direkt nach einem Vokal, bekommt er einen Hamza-Träger mit seinem Vokalzeichen. Der Träger ist ئ für e und i, ؤ für o und u. Folgt `a`, bestimmt der erste Vokal den Träger (a أ, e und i ئ, o und u ؤ). Das gilt in der Mitte und am Wortende. Die Sonderform am Wortende mit Betonungsträger (ا + ء) entfällt in Variante B.

| Eingabe | Ausgabe |
| ------- | ------- |
| kuandika | كُؤَنْدِكَ |
| shairi | شَئِرِ |
| kupoa | كُپٗؤَ |
| kutia | كُتِئَ |
| tai | تَئِ |

## Beispiele und Hinweis (Entwurf)

- Zeile 1: `kiswahili`. Zeile 2: `mombasa, zanzibar, lamu, kilwa, tanga, pemba` (klein, weil `T` und `Z` emphatisch sind). Zeile 3: `a e i o u b p t th j ch kh d dh r z s sh gh f v k g l m n ng' ny w h y`.
- Hinweis (höchstens 450 Zeichen): Vokalzeichen als Diakritika über den Schalter, keine Betonungsträger, Hamza automatisch, `t~ d~`, `T D S Z H`, Backtick, `'` für Aspiration, Vorgenasale, `m\b`, `ng'`, `\` trennt, keine einheitliche Norm, nicht von Muttersprachlern geprüft.

## Offen

- Der Standardwert „an“ des Vokalzeichen-Schalters braucht in `script.js` einen Standardwert je Schema (Anweisung folgt nach dem Konverter).
- Betonungsträger der vollen Konvention (vorletzte Silbe) bleiben 1.8.1 oder später, eigener Punkt in `TODO.md`.
