# Karelisch, Zeichenliste

Issue: #409. Hauptdatei: karelisch.md. Stand: 2026-12-18. Status: Entwurf.

## Zeichentabelle (Entwurf)

Schrift: Kyrillisch 1937 bis 1940 (36 Buchstaben: das russische Alphabet plus Ӓ, Ӧ, Ӱ). Format: ZL-Z10 (neun Spalten), IPA nach ZL-Z11. Quellen: W = Wikipedia (en), Karelian alphabet; R = Wikipedia (ru), Карельская письменность; O = Omniglot, Karelian (Beispielsatz); T = "Karielan tozi" 1938, Nr. 23, 25 und 30 (Fenno-Ugrica, Texterkennung der Scans); H = Titel des Regelhefts von 1938 (Finna). Die Quellen der Beispiele stehen hier (ZL-B11): O, T, H. IPA: Annahme nach ZL-Z4 (Wert der lateinischen Entsprechung, Vokale mit EURPhon, Karelian (North), als Stütze). "heute" beschreibt den Code (`krl`, `src/33a-cyrillic-v65.js`, gelesen am 2026-12-11), nicht mit der Engine berechnet. Die lateinischen Eingaben der Beispiele sind aus den kyrillischen Wörtern rekonstruiert (Annahme); die Beispiele sind von Hand durch die Regeln KRL8 bis KRL11 gerechnet, nicht mit der Engine. Die Beispiele richten sich nach T und H, weil O nach Vokal и schreibt (оигевуксис, каи, куи), T und H dagegen й (ойгейн, кайкин, куйн); der Unterschied steht in `karelisch.md` (Hinweise). Ausgabe von Ӓ, Ӧ, Ӱ: die kyrillischen Zeichen (KRL7).

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|-----|---------|-----|--------|---------|-------|------------|----------|--------|
| 1 | А а | [ɑ] | a | `a` | - | W; heute: `a` | `rahvas` → рахвас; `olla` → олла | Entwurf (2026-12-18) |
| 2 | Б б | [b] | b | `b` | - | W; heute: `b` | offen (kein Beleg gefunden) | Entwurf (2026-12-18) |
| 3 | В в | [v] | v | `v` | - | W; heute: `v` | `vellil` → веллил; `uvvella` → уввелла | Entwurf (2026-12-18) |
| 4 | Г г | [ɡ] | g | `g` | - | W; heute: `g` | `oigein` → ойгейн; `gazietoissa` → газиэтойсса | Entwurf (2026-12-18) |
| 5 | Д д | [d] | d | `d` | - | W; heute: `d` | `omatundo` → оматундо; `studentoin` → студентойн | Entwurf (2026-12-18) |
| 6 | Е е | [e], [je] | e | `e`, `je`, `ye` | Kontext e (KRL8; Regeltyp 10) | W; KRL8; heute: `e`, `ye` | `ole` → оле; `annettu` → аннетту | Entwurf (2026-12-18) |
| 7 | Ё ё | [jo] | jo | `yo`, `jo` | Kontext ь (KRL11; Regeltyp 10) | W; KRL11; heute: `yo` | `Yogahizele` → Ёгахизеле; `statjoilla` → статьёйлла | Entwurf (2026-12-18) |
| 8 | Ж ж | [ʒ] | ž | `zh` | - | W; heute: `zh` | `ei ozha olla` → эй ожа олла | Entwurf (2026-12-18) |
| 9 | З з | [z] | z | `z` | - | W; heute: `z` | `taza-arvozinnu` → таза-арвозинну; `ühtenäzen` → ӱхтенӓзен | Entwurf (2026-12-18) |
| 10 | И и | [i] | i | `i` | й-Kontext (KRL9; Regeltyp 10) | W; KRL9; heute: `i` | `kniiga` → книйга; `kielen` → киэлен | Entwurf (2026-12-18) |
| 11 | Й й | [j] | j | `j`, `i` | й-Kontext (KRL9; Regeltyp 10) | W; KRL9; heute: `j` | `kaikin` → кайкин; `oigein` → ойгейн | Entwurf (2026-12-18) |
| 12 | К к | [k] | k | `k` | - | W; heute: `k` | `kielen` → киэлен; `kirjuttav` → кирьюттав | Entwurf (2026-12-18) |
| 13 | Л л | [l] | l | `l` | - | W; heute: `l` | `olla` → олла; `vellil` → веллил | Entwurf (2026-12-18) |
| 14 | М м | [m] | m | `m` | - | W; heute: `m` | `omas` → омас; `omatundo` → оматундо | Entwurf (2026-12-18) |
| 15 | Н н | [n] | n | `n` | - | W; heute: `n` | `annettu` → аннетту; `kaikin` → кайкин | Entwurf (2026-12-18) |
| 16 | О о | [o] | o | `o` | - | W; heute: `o` | `omas` → омас; `olla` → олла | Entwurf (2026-12-18) |
| 17 | П п | [p] | p | `p` | - | W; heute: `p` | `pidäü` → пидӓӱ; `pravopisanjan` → правописаньян | Entwurf (2026-12-18) |
| 18 | Р р | [r] | r | `r` | - | W; heute: `r` | `arvos` → арвос; `rahvas` → рахвас | Entwurf (2026-12-18) |
| 19 | С с | [s] | s | `s` | - | W; heute: `s` | `arvos` → арвос; `omas` → омас | Entwurf (2026-12-18) |
| 20 | Т т | [t] | t | `t` | - | W; heute: `t` | `annettu` → аннетту; `omatundo` → оматундо | Entwurf (2026-12-18) |
| 21 | У у | [u] | u | `u` | - | W; heute: `u` | `annettu` → аннетту; `uvvella` → уввелла | Entwurf (2026-12-18) |
| 22 | Ф ф | [f] | f | `f` | - | W; O: nur Lehnwörter; KRL6; heute: `f` | offen (kein Beleg gefunden) | Aufnahme bestätigt (Nutzer, F6, 2026-12-18) |
| 23 | Х х | [h] | h | `h` | - | W; O: х für Latein h; KRL1; heute: `x`, `kh` (entfallen) | `rahvas` → рахвас; `rahvahalla` → рахвахалла | Eingabe bestätigt (Nutzer, F3, 2026-12-18) |
| 24 | Ц ц | [t͡s] | c | `c`, `ts` | - | W; O: nur Lehnwörter; KRL6; heute: `c`, `ts` | offen (kein Beleg gefunden) | Aufnahme bestätigt (Nutzer, F6, 2026-12-18) |
| 25 | Ч ч | [t͡ʃ] | č | `ch` | - | W; heute: `ch` | `ottuachov` → оттуачов | Entwurf (2026-12-18) |
| 26 | Ш ш | [ʃ] | š | `sh` | - | W; heute: `sh` | `shanan` → шанан | Entwurf (2026-12-18) |
| 27 | Щ щ | [ɕː] | - | `shch`, `sch` | - | W; O: nur Lehnwörter; KRL6; IPA: russischer Wert (Annahme); heute: `shch`, `sch` | offen (kein Beleg gefunden) | Aufnahme bestätigt (Nutzer, F6, 2026-12-18) |
| 28 | Ъ ъ | - | - | `''`, ``` `` ``` | - | W; R: nur klein; O: nur Lehnwörter; KRL5, KRL6; kein Lautwert; heute: `"` (entfällt) | offen (kein Beleg gefunden) | Eingabe bestätigt (Nutzer, F5, 2026-12-18); Aufnahme bestätigt (Nutzer, F6, 2026-12-18) |
| 29 | Ы ы | [ɨ] | y | `y` | - | W; O: nur Lehnwörter; KRL6; IPA: russischer Wert (Annahme); heute: `y` | offen (kein Beleg gefunden) | Aufnahme bestätigt (Nutzer, F6, 2026-12-18) |
| 30 | Ь ь | [ʲ] | ʼ | `'`, `` ` `` | Kontext ь (KRL11; Regeltyp 10) | W; R: nur klein; KRL5, KRL11; heute: `'` | `kirjuttav` → кирьюттав; `zavedenjat` → заведеньят | Eingabe bestätigt (Nutzer, F5, 2026-12-18) |
| 31 | Э э | [e] | e | `eh`, `e` | Kontext e (KRL8; Regeltyp 10) | W; KRL8; heute: `eh` | `ei` → эй; `kielen` → киэлен; `gazietoissa` → газиэтойсса | Entwurf (2026-12-18) |
| 32 | Ю ю | [ju], [ʲu] | ju | `yu`, `ju` | Kontext ь (KRL11; Regeltyp 10) | W; KRL11; heute: `yu` | `kirjutuksen` → кирьютуксен; `yuhanke` → юханке | Entwurf (2026-12-18) |
| 33 | Я я | [jɑ], [ʲɑ] | ja | `ya`, `ja` | Kontext ь (KRL11; Regeltyp 10) | W; KRL11; heute: `ya` | `zavedenjat` → заведеньят; `pravopisanjan` → правописаньян | Entwurf (2026-12-18) |
| 34 | Ӓ ӓ | [æ] | ä | `ä`, `ae` | - | W; R (ä); KRL7; heute vorhanden | `vällinnü` → вӓллиннӱ; `pidäü` → пидӓӱ | Ausgabe bestätigt (Nutzer, F4, Option A, 2026-12-18); Eingabe: Entwurf |
| 35 | Ӧ ӧ | [ø] | ö | `ö`, `oe` | - | W; R (ö); KRL7; heute vorhanden | offen (kein Beleg gefunden) | Ausgabe bestätigt (Nutzer, F4, Option A, 2026-12-18); Eingabe: Entwurf |
| 36 | Ӱ ӱ | [y] | y | `ü`, `ue` | - | W; R (ÿ); KRL7; heute vorhanden | `ühtenäzen` → ӱхтенӓзен; `vällinnü` → вӓллиннӱ | Ausgabe bestätigt (Nutzer, F4, Option A, 2026-12-18); Eingabe: Entwurf |
