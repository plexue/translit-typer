# Bergmari, Zeichenliste

Issue: #414. Hauptdatei: bergmari.md. Stand: 2026-12-18. Status: Entwurf.

## Zeichentabelle (Entwurf)

Schrift: Kyrillisch (37 Buchstaben, Wikipedia en, Hill Mari language, Alphabet). Format nach ZL-Z10, IPA nach ZL-Z11. W = Wikipedia en, Hill Mari language. WM = Wikipedia en, Mari language (Vokal- und Konsonantentabelle). O = Ocerints, Aufsatz zu zwei Hill-Mari-Phonemen (Alphabet mit IPA, Text teils fehlerhaft codiert). L = LangMap, Wortliste Горномарийский (188 Wörter mit IPA; Quelle laut Seite Alhoniemi 1993; Zweitquelle, Erstquelle offen, ZL-B12). WK = Wiktionary, Western Mari (Lemmaliste, Ausschnitt). HW = Hill-Mari-Wikipedia, Seite Мары Эл Республик (Ausschnitt). "heute" beschreibt den Code, nicht mit der Engine berechnet. Latein nennt die Grundform der Eingabe (Annahme). Regel ist "-", außer bei der E-Regel, der y-Regel und der ъ-Regel (Regeltyp offen, F4), weil `mrj` heute keinen Regeltyp nach HS-W6 nutzt; der Code hat eine Kontextregel für `e` (`CTX.mrj`, nur Wortanfang). Beispiele (Spalte Beispiel) sind Wörter aus L, WK oder HW mit Eingabe und Bedeutung; die Ausgabe der Eingabe ist von Hand nach den Regeln gerechnet, nicht mit der Engine. Ё und Щ haben kein Beispiel, weil kein Hill-Mari-Wort mit diesen Buchstaben gefunden wurde (Zorina: ё im Wiesenmarischen nur in Lehnwörtern). Ъ und Ь haben keinen Lautwert (ZL-Z9). Am 2026-12-15 wurde die Eingabe nach der Durchsprache angepasst (MRJ6 bis MRJ12, Zeilen 7, 8, 12, 14, 27, 30, 31, 32, 34 bis 37); die IPA-Werte von Е, Ю, Я und Л sind um die Werte des Wiesenmarischen (MHR10) ergänzt (Annahme). Am 2026-12-18 kam die ъ-Regel hinzu (MRJ13, Zeilen 7, 8, 31, 36, 37): Vor е, я, ю, ё nach einem Konsonanten entsteht ъ, außer я, ю und ё nach н, л und т (т: Option B, F6, Beleg nur für я, ӓтя); ein Trenner (`\` oder `+`) unterdrückt das ъ. Die IPA-Werte von А, Ы und Ӹ sind bestätigt (F3, 2026-12-17).

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|-----|---------|-----|--------|---------|-------|------------|----------|--------|
| 1 | А а | [ɑ] | `a` | `a` | - | W; heute: `a`; IPA WM, [a] bei O | `vazh` → важ „Wurzel“; `tau` → тау „danke“; `papa` → папа „Großmutter“ (L) | Entwurf (2026-12-15); IPA: bestätigt (2026-12-17) |
| 2 | Ӓ ӓ | [æ] | `ä` | `ä`, `ae` | - | W; heute vorhanden; IPA WM, O | `ävä` → ӓвӓ „Mutter“; `ärnya` → ӓрня „Woche“ (L) | Entwurf (2026-12-15) |
| 3 | Б б | [b] | `b` | `b` | - | W; heute: `b`; IPA WM, O | `lomby` → ломбы „Baum (Wiktionary: Botanik, Bäume)“ (WK); `Kuba` → Куба „Kuba“ (WK, Eintrag nicht gelesen) | Entwurf (2026-12-15) |
| 4 | В в | [β], [v] | `v` | `v` | - | W; heute: `v`; IPA O | `vÿr` → вӹр „Blut“; `vuj` → вуй „Kopf“ (L) | Entwurf (2026-12-15) |
| 5 | Г г | [ɡ], [ɣ] | `g` | `g` | - | W; heute: `g`; IPA O | `kogo` → кого „groß“; `tangyzh` → тангыж „Meer“ (L) | Entwurf (2026-12-15) |
| 6 | Д д | [d], [ð] | `d` | `d` | - | W; heute: `d`; IPA O | `ÿdÿr` → ӹдӹр „Tochter“; `mardezh` → мардеж „Wind“ (L) | Entwurf (2026-12-15) |
| 7 | Е е | [e], [je], [ʲe] | `e` | `e`, `ye`, `je` | Kontext e (MRJ6; Regeltyp offen, F4); Kontext ъ (MRJ13; Regeltyp offen, F4) | W; MRJ6, MRJ11, MRJ13; heute: `e` (am Wortanfang э, `CTX.mrj`), `ye`; IPA WM, O; [je], [ʲe] wie Wiesenmari (MHR10, Annahme) | `kechÿ` → кечӹ „Sonne“; `ner` → нер „Nase“ (L) | Eingabe: bestätigt (2026-12-15); ъ davor: bestätigt (2026-12-18); IPA: Annahme (2026-12-15) |
| 8 | Ё ё | [jo] | `yo` | `jo_`, `yo_` | Kontext ъ (MRJ13; Ausnahme nach н, л und т; Regeltyp offen, F4) | W; MRJ7, MRJ13; heute: `yo`, `jo` (`jo` ergibt й+о); IPA Annahme (keine Quelle) | - | Eingabe: bestätigt (2026-12-15); ъ davor: bestätigt (2026-12-18); Ausnahme nach т: bestätigt (2026-12-18, Annahme ohne Beleg); IPA: Annahme (2026-12-15) |
| 9 | Ж ж | [ʒ] | `zh` | `zh` | - | W; heute: `zh`; IPA WM | `vazh` → важ „Wurzel“; `kuzhy` → кужы „lang“ (L) | Entwurf (2026-12-15) |
| 10 | З з | [z] | `z` | `z` | - | W; heute: `z`; IPA WM, O | `tÿlzÿ` → тӹлзӹ „Mond“; `sanzal` → санзал „Salz“ (L) | Entwurf (2026-12-15) |
| 11 | И и | [i] | `i` | `i` | - | W; heute: `i`; IPA WM, O | `i` → и „Eis“; `izi` → изи „klein“; `ik` → ик „eins“ (L) | Entwurf (2026-12-15) |
| 12 | Й й | [j] | `j` | `j`, `y` | y-Kontext (MRJ11; Regeltyp offen, F4) | W; MRJ11; heute: `j`; IPA WM, O | `jär` → йӓр „See“; `jÿlmÿ` → йӹлмӹ „Sprache“; `jyd` → йыд „Nacht“ (L) | Eingabe: bestätigt (2026-12-15); IPA: Entwurf (2026-12-15) |
| 13 | К к | [k] | `k` | `k` | - | W; heute: `k`; IPA WM, O | `kid` → кид „Hand“; `kol` → кол „Fisch“ (L) | Entwurf (2026-12-15) |
| 14 | Л л | [l], [lʲ], [ʎ] | `l` | `l` | - | W; heute: `l`; IPA WM, O ([l], [ʎ]); [lʲ] wie Wiesenmari (MHR10, Annahme) | `lym` → лым „Schnee“; `lÿm` → лӹм „Name“ (L) | Eingabe: Entwurf (2026-12-15); IPA: Annahme (2026-12-15) |
| 15 | М м | [m] | `m` | `m` | - | W; heute: `m`; IPA WM, O | `mary` → мары „Ehemann“; `mÿn'` → мӹнь „ich“ (L) | Entwurf (2026-12-15) |
| 16 | Н н | [n], [ɲ] | `n` | `n` | - | W; heute: `n`; IPA WM, O | `ner` → нер „Nase“; `nelÿ` → нелӹ „schwer“ (L) | Entwurf (2026-12-15) |
| 17 | О о | [o] | `o` | `o` | - | W; heute: `o`; IPA WM, O | `rok` → рок „Erde“; `oksa` → окса „Geld“ (L) | Entwurf (2026-12-15) |
| 18 | Ӧ ӧ | [ø] | `ö` | `ö`, `oe` | - | W; heute vorhanden; IPA WM, O | `pört` → пӧрт „Haus“; `möskä` → мӧскӓ „Bär“ (L) | Entwurf (2026-12-15) |
| 19 | П п | [p] | `p` | `p` | - | W; heute: `p`; IPA WM, O | `pi` → пи „Hund“; `pÿlgom` → пӹлгом „Himmel“ (L) | Entwurf (2026-12-15) |
| 20 | Р р | [r] | `r` | `r` | - | W; heute: `r`; IPA WM, O | `rok` → рок „Erde“; `ris` → рис „Reis“ (L) | Entwurf (2026-12-15) |
| 21 | С с | [s] | `s` | `s` | - | W; heute: `s`; IPA WM, O | `sar` → сар „gelb“; `sakyr` → сакыр „Zucker“ (L) | Entwurf (2026-12-15) |
| 22 | Т т | [t], [tʲ] | `t` | `t` | - | W; heute: `t`; IPA WM, O; palatalisiert vor я (ӓтя, MRJ13, F6; Kukhto) | `tau` → тау „danke“; `tup` → туп „Rücken“; `ätya` → ӓтя „Vater“ (L) | Entwurf (2026-12-15) |
| 23 | У у | [u] | `u` | `u` | - | W; heute: `u`; IPA WM, O | `u` → у „neu“; `kuku` → куку „Kuckuck“ (L) | Entwurf (2026-12-15) |
| 24 | Ӱ ӱ | [y] | `ü` | `ü`, `ue` | - | W; heute vorhanden; IPA WM, O | `kü` → кӱ „Stein“; `shüm` → шӱм „Herz“ (L) | Entwurf (2026-12-15) |
| 25 | Ф ф | [f] | `f` | `f` | - | W; heute: `f`; IPA WM, O | `kofe` → кофе „Kaffee“ (L) | Entwurf (2026-12-15) |
| 26 | Х х | [x] | `x` | `x`, `h`, `kh` | - | W; heute: `x`, `h`, `kh`; IPA WM | `hÿdÿrtÿsh` → хӹдӹртӹш „Donner“ (L) | Entwurf (2026-12-15) |
| 27 | Ц ц | [t͡s] | `c` | `c` | - | W; MRJ8; heute: `ts`; IPA WM | `cärägek` → цӓрӓгек „Fledermaus“; `revolyuci` → революци „Revolution“ (L) | Eingabe: bestätigt (2026-12-15); IPA: Entwurf (2026-12-15) |
| 28 | Ч ч | [t͡ʃ] | `ch` | `ch` | - | W; heute: `ch`; IPA WM | `pach` → пач „Schwanz“; `chäj` → чӓй „Tee“ (L) | Entwurf (2026-12-15) |
| 29 | Ш ш | [ʃ] | `sh` | `sh` | - | W; heute: `sh`; IPA WM | `shim` → шим „schwarz“; `shüdÿ` → шӱдӹ „hundert“ (L) | Entwurf (2026-12-15) |
| 30 | Щ щ | [ʃʲː] | `shch` | `shch` | - | W; MRJ9; heute: `shch`, `sch`; IPA O (Umschrift von Hand, Annahme) | - | Eingabe: bestätigt (2026-12-15); IPA: Annahme (2026-12-15) |
| 31 | Ъ ъ | - | `''` | `''`, ``` `` ``` | Kontext ъ (MRJ13; Regeltyp offen, F4) | W; MRJ10, MRJ13; heute: `"`; kein Lautwert | `Toryal` → Торъял (ъ automatisch nach MRJ13; Ortsname in „У Торъял кундем“) (HW) | Eingabe: bestätigt (2026-12-15); automatisch vor е, я, ю, Ё: bestätigt (2026-12-18) |
| 32 | Ы ы | [ə] | `y` | `y` | y-Kontext (MRJ11; Regeltyp offen, F4) | W; MRJ11; heute: `y`; IPA WM (Kukhto: hinterer Vokal, siehe Fragen) | `yshma` → ышма „Mund“; `kym` → кым „drei“ (L) | Eingabe: bestätigt (2026-12-15); IPA: bestätigt (2026-12-17) |
| 33 | Ӹ ӹ | [ə̟] | `ÿ` | `ÿ`, `y:` | - | W; heute vorhanden; IPA WM (O: [ə]; Kukhto: [ɘ]) | `vÿd` → вӹд „Wasser“; `tÿlzÿ` → тӹлзӹ „Mond“ (L) | Entwurf (2026-12-15); IPA: bestätigt (2026-12-17) |
| 34 | Ь ь | - | `'` | `'`, `` ` `` | - | W; MRJ10; heute: `'`; kein Lautwert | `mÿn'` → мӹнь „ich“; `korol'` → король „König“ (L) | Eingabe: bestätigt (2026-12-15) |
| 35 | Э э | [e] | `eh` | `eh`, `e` | Kontext e (MRJ6; Regeltyp offen, F4) | W; MRJ6; heute: `eh`, `e` (am Wortanfang, `CTX.mrj`); IPA O | `ehdem` → эдем „Mensch“ (L) | Eingabe: bestätigt (2026-12-15); IPA: Entwurf (2026-12-15) |
| 36 | Ю ю | [u], [ju], [ʲu] | `yu` | `yu`, `ju` | Kontext ъ (MRJ13; Ausnahme nach н, л und т; Regeltyp offen, F4) | W; MRJ11, MRJ13; heute: `yu`; [ju] Annahme (keine Quelle); [u], [ʲu] wie Wiesenmari (MHR10, Annahme) | `jur` → юр „Regen“; `komp'yuter` → компьютер „Computer“; `revolyuci` → революци „Revolution“ (L) | Eingabe: bestätigt (2026-12-15); ъ davor: bestätigt (2026-12-18); Ausnahme nach т: bestätigt (2026-12-18, Annahme ohne Beleg); IPA: Annahme (2026-12-15) |
| 37 | Я я | [a], [ja], [ʲa] | `ya` | `ya`, `ja` | Kontext ъ (MRJ13; Ausnahme nach н, л und т; Regeltyp offen, F4) | W; MRJ11, MRJ13; heute: `ya`; [ja] Annahme (keine Quelle); [a], [ʲa] wie Wiesenmari (MHR10, Annahme) | `Japoni` → Япони „Japan“; `yaratymash` → яратымаш „Liebe“; `ärnya` → ӓрня „Woche“; `ätya` → ӓтя „Vater“ (L) | Eingabe: bestätigt (2026-12-15); ъ davor: bestätigt (2026-12-18); Ausnahme nach т: bestätigt (2026-12-18, Beleg ӓтя); IPA: Annahme (2026-12-15) |
