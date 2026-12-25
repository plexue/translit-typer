# Gagausisch, Zeichenliste (Version 1.8.5)

Issue: #322. Hauptdatei: gagausisch.md. Stand: 2026-12-11. Status: Kyrillisch bestätigt (alle 37 Zeilen, 2026-12-08), Latein Referenz ohne Schema (F6, 2026-12-11).

Grundlage ist Wikipedia en (Gagauz alphabet), abgeglichen mit Omniglot, Wikipedia de und dem Sprachführer 2016 (Radova-Karanastas und Kuroglo, S. 3 f.: 1957er Kyrillisch und 1994er Latein mit Zuordnung). Wikipedia ru (Gagauzskaja pismennost) nennt: Jotierte Laute wurden in einheimischen Wörtern mit йа, йо, йу, йы geschrieben; Ё, Щ, ъ, ь, Ю, Я standen nur in Lehnwörtern aus dem Russischen. Die IPA-Werte der kyrillischen Buchstaben sind die der lateinischen Entsprechung aus Wikipedia en (Annahme). „Eingabe heute“ steht in der Begründung (Stand von `gag` in `src/33a-cyrillic-v65.js`). Beispiele nach `docs/urs-allgemein/urs-beispiele.md`: Eingabe → Ausgabe des Schemas (Entwurf), in Klammern die Quelle des Wortes. Die Tastenzuordnung ist nicht abschließend. Der Trenner `\` verhindert Digraphe und Zusammenziehungen (zum Beispiel `ae`, `oe`, `ue`, `ch`, `sh`, `zh`, `tz`, `şç`; Entscheidung 2026-12-08).

## Kyrillisch (1957 bis 1993), 37 Zeichen

| Nr. | Kyrillisch | IPA (Annahme) | Latein | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| 1 | А а | [ä~ɑ] | A a | `a` | heute `a`, unverändert; Sprachführer: Aa(а) | `kardaşlık` → кардашлык (Omniglot) | bestätigt |
| 2 | Ӓ ӓ | [ɛ~æ] | Ä ä | `ä`, `ae` | heute unverändert; Sprachführer: Ää(ä). Der Sprachführer schreibt ä (U+00E4), das Schema und Omniglot ӓ (U+04D3) | `kıymetindä` → кыйметиндӓ (Omniglot) | bestätigt |
| 3 | Б б | [b] | B b | `b` | heute unverändert; Bb(б) | `serbest` → сербест (Omniglot) | bestätigt |
| 4 | В в | [v~ʋ] | V v | `v`, `w` | heute `v`; Vv(в); `w` zusätzlich (Entscheidung 2026-12-08) | `verilmiş` → верилмиш (Omniglot) | bestätigt |
| 5 | Г г | [g] | G g | `g` | heute unverändert; Gg(г); palatalisiert vor ä, е, и, ö, ӱ (Omniglot) | `uygun` → уйгун (Omniglot) | bestätigt |
| 6 | Д д | [d] | D d | `d` | heute unverändert; Dd(д) | `davransınnar` → даврансыннар (Omniglot) | bestätigt |
| 7 | Е е | [e] | E e | `e`, `ye` | heute `e`, `ye`, `je`; `je` entfällt (F1: `j` = ж), `ye` ergibt е (F3, Option B; Ausnahme von der Jotierungsregel F2, weil `ye` in einheimischen Wörtern kaum vorkommt); Ee(е). Omniglot: е = [je] am Wortanfang; Sprachführer: „Екмек“ = ekmek ohne j. Wikipedia ru führt als Latein „Ee, Ye ye“ | `ekmek` → екмек; `eni yıl` → ени йыл (Sprachführer) | bestätigt |
| 8 | Ё ё | [jo] | Yo yo (nur Lehnwörter) | `yo_` (F2) | heute `yo`, `jo`; `jo` entfällt (F1); nur Lehnwörter (Wikipedia ru). Die Alphabettafel im Sprachführer zeigt „Ëë“ (Lesart unklar) | `yo_lka` → ёлка (Annahme: russisches Lehnwort „ёлка“, kein Beleg in einer gagausischen Quelle) | bestätigt |
| 9 | Ж ж | [ʒ] | J j | `j`, `zh` | heute nur `zh`; `j` bestätigt (F1, Antwort B); Jj(ж) | `jurnallar` → журналлар (Sprachführer) | bestätigt |
| 10 | Ӂ ӂ | [dʒ] | C c | `c`, `dj`, `dzh` (F5) | heute `dj`, `dzh`, und `c` ergibt ц; `c` ergibt künftig ӂ (F5, bestätigt 2026-12-08); Cc(ӂ); 1968 ergänzt | `Cana yakın` → Ӂана йакын (Sprachführer) | bestätigt |
| 11 | З з | [z] | Z z | `z` | heute unverändert; Zz(з) | `zarzavat` → зарзават (Sprachführer) | bestätigt |
| 12 | И и | [i~ɪ] | İ i | `i` | heute unverändert; İi(и) | `birtakım` → биртакым (Omniglot) | bestätigt |
| 13 | Й й | [j] | Y y | `y` nach der Regel in Abschnitt B (F4) | heute `j`; Yy(й); Lehrbuch 6. Klasse: y' ist Konsonant | `yazık` → йазык (Sprachführer); `uygun` → уйгун (Omniglot); `kiyatlar` → кийатлар (Sprachführer) | bestätigt |
| 14 | К к | [k] | K k | `k` | heute unverändert; Kk(к); palatalisiert vor ä, е, и, ö, ӱ | `kapalı` → капалы (Sprachführer) | bestätigt |
| 15 | Л л | [l] | L l | `l` | heute unverändert; Ll(л) | `akıl` → акыл (Omniglot) | bestätigt |
| 16 | М м | [m] | M m | `m` | heute unverändert; Mm(м) | `hem` → хем (Omniglot) | bestätigt |
| 17 | Н н | [n] | N n | `n` | heute unverändert; Nn(н) | `onnara` → оннара (Omniglot) | bestätigt |
| 18 | О о | [o~ɔ] | O o | `o` | heute unverändert; Oo(о) | `oturun` → отурун (Sprachführer) | bestätigt |
| 19 | Ӧ ӧ | [ø~œ] | Ö ö | `ö`, `oe` | heute unverändert; Öö(ö). Der Sprachführer schreibt ö (U+00F6), das Schema ӧ (U+04E7) | `sözün` → сӧзӱн (Sprachführer: Quelle mit ö und ÿ) | bestätigt |
| 20 | П п | [p] | P p | `p` | heute unverändert; Pp(п) | `pek` → пек (Sprachführer) | bestätigt |
| 21 | Р р | [r~ɾ] | R r | `r` | heute unverändert; Rr(р) | `ruhuna` → рухуна (Omniglot) | bestätigt |
| 22 | С с | [s] | S s | `s` | heute unverändert; Ss(с) | `sokak` → сокак (Sprachführer) | bestätigt |
| 23 | Т т | [t] | T t | `t` | heute unverändert; Tt(т) | `tez` → тез (Sprachführer) | bestätigt |
| 24 | У у | [u~ʊ] | U u | `u` | heute unverändert; Uu(у) | `uşak` → ушак (Sprachführer) | bestätigt |
| 25 | Ӱ ӱ | [y~ʏ] | Ü ü | `ü`, `ue` | heute unverändert; Üü(ÿ). Der Sprachführer schreibt ÿ (U+00FF), das Schema und Omniglot ӱ (U+04F1) | `üz` → ӱз (Omniglot) | bestätigt |
| 26 | Ф ф | [f] | F f | `f` | heute unverändert; Ff(ф) | `fena` → фена (Sprachführer) | bestätigt |
| 27 | Х х | [x~h] | H h | `h` | heute `h`, `x`, `kh`; `x` und `kh` entfallen (`x` ergibt кс, Abschnitt C); Hh(х). Omniglot: H = [h] am Wortanfang. Das Latein kennt kein x | `hem` → хем; `ruhuna` → рухуна (Omniglot) | bestätigt |
| 28 | Ц ц | [ts] | Ţ ţ | `ţ`, `ț`, `tz` (F5) | heute `ts` und `c`; `ts` entfällt, `tz` neu; Ţ (U+0162, U+0163) und Ț (U+021A, U+021B) gelten beide (2026-12-08); Ţţ(ц), nur Lehnwörter | `Ţıgara` → Цыгара (Sprachführer) | bestätigt |
| 29 | Ч ч | [tʃ] | Ç ç | `ç`, `ch` | heute unverändert; Çç(ч) | `çıkış` → чыкыш (Sprachführer) | bestätigt |
| 30 | Ш ш | [ʃ] | Ş ş | `ş`, `ș`, `sh` | heute unverändert; Şş(ш); Ş (U+015E, U+015F) und Ș (U+0218, U+0219) gelten beide (2026-12-08) | `şamata` → шамата (Sprachführer) | bestätigt |
| 31 | Щ щ | | - | `shch`, `şç`, `șç` | heute `shch`, `sch`; `sch` entfällt; `şç` ergibt immer щ, für ш plus ч gilt `ş\ç` (2026-12-08); nur Lehnwörter (Omniglot, Wikipedia ru) | `plashchi` → плащи (Studfile: Lehnwort „плащи“, Ausschnitt) | bestätigt |
| 32 | Ъ ъ | | - | `"` | heute `"`; nur Lehnwörter (Wikipedia ru) | `ob"ekt` → объект (Annahme: russisches Lehnwort, kein Beleg in einer gagausischen Quelle) | bestätigt |
| 33 | Ы ы | [ɨ~ɯ] | I ı | `ı`, `y` ohne Vokalbuchstabe daneben (F4) | heute nur `y`; Iı(ы); `ı` nur als Kleinbuchstabe, `I` und `İ` ergeben И. Großschreibung: Ы groß nur über `Y` (y-Regel) oder Escape; Wörter in Großbuchstaben (`AKIL`) ergeben АКИЛ (bekannte Einschränkung) | `akıl` → акыл; `kıymetindä` → кыйметиндӓ (Omniglot) | bestätigt |
| 34 | Ь ь | | - | `'` | heute `'`; nur Lehnwörter (Omniglot, Wikipedia ru) | `shinel'` → шинель (Annahme: russisches Lehnwort; Studfile nennt „шинель“ als russische Form zu gagausisch „шинел“) | bestätigt |
| 35 | Э э | [ə~ɤ] | Ê ê | `ê`, `e_` | heute nur `eh`; `eh` entfällt (2026-12-08); Êê(э) | `duuêrlar` → дууэрлар (Omniglot); `kebetayêrsın` → кебетайэрсын (Sprachführer) | bestätigt |
| 36 | Ю ю | [ju] | Yu yu (nur Lehnwörter) | `yu_` (F2) | heute `yu`, `ju`; `ju` entfällt (F1); nur Lehnwörter (Wikipedia ru). Studfile: gagausische Form „йубка“, Lehnwortschreibung „юбка“ | `yu_bka` → юбка; `yubka` → йубка (Studfile) | bestätigt |
| 37 | Я я | [ja] | Ya ya (nur Lehnwörter) | `ya_` (F2) | heute `ya`, `ja`; `ja` entfällt (F1); nur Lehnwörter (Wikipedia ru). Der Sprachführer ist uneinheitlich: „автономияныза“ (avtonomiyanıza) mit я, aber „Булгарийадан“ (Bulgariyadan) mit й plus а | `avtonomiya_nıza` → автономияныза (Sprachführer) | bestätigt |

## B. y-Regel (F4)

Bestätigt am 2026-12-08. Belege: Lehrbuch 6. Klasse (y' ist Konsonant, ı ist Vokal), Sprachführer 2016. Beispiele ohne Quellenangabe sind Annahmen (mit einer Nachbildung der Regel berechnet, nicht mit der Engine).

| Eingabe | Stellung | Ausgabe | Beispiel |
|---|---|---|---|
| `y` mit Vokalbuchstabe davor oder danach | überall | й | `yazık` → йазык (Sprachführer); `uygun` → уйгун (Omniglot) |
| einzelnes `y` ohne Vokalbuchstabe daneben | überall | ы | |
| `ı` | überall | ы | `akıl` → акыл (Omniglot) |
| `yy` | Wortanfang oder nach Vokalbuchstabe (wie `yı`) | й, ы | `yyl` → йыл; `ayy` → айы |
| `yy` | nach Konsonantbuchstabe (wie `ıy`) | ы, й | `kyymet` → кыймет |
| `yyy` und längere Ketten | überall | Escape `\` | |

## C. q, w, x

Bestätigt am 2026-12-08, Vorbild M11 bis M13 in `docs/urs/montenegrinisch/montenegrinisch.md`, mit einer Abweichung: `q` allein ergibt к (nicht кв). Das Latein kennt kein q, w, x, die Beispiele sind Annahmen.

| Eingabe | Ausgabe | Bedingung | Beispiele (Annahme) |
|---|---|---|---|
| `qu` | кв | das `u` entfällt | `quiz` → квиз; `aqua` → аква |
| `q` | к | ohne folgendes `u` | `qatar` → катар; `faq` → фак |
| `w` | в | immer | `web` → веб; `kiwi` → киви |
| `x` | кс | immer | `xerox` → ксерокс; `taxi` → такси |

Großschreibung (angepasst an M13, weil `q` к ergibt):

| Eingabe | Ausgabe |
|---|---|
| `Q` | К |
| `Qu` | Кв |
| `QU` | КВ |
| `X` | Кс |
| `W` | В |
| `X` in Wörtern aus lauter Großbuchstaben | КС |

Beispiele: `Quiz` → Квиз; `QUIZ` → КВИЗ; `Qatar` → Катар; `QATAR` → КАТАР; `Xerox` → Ксерокс; `XEROX` → КСЕРОКС; `Web` → Веб; `WEB` → ВЕБ (alle Annahme).

## Latein (seit 1993), 31 Buchstaben

Es gibt kein Schema (F6, Antwort A, bestätigt 2026-12-11); die Tabelle dient als Referenz. IPA nach Wikipedia en. Das Alphabet hat kein q, w, x und kein ğ.

| Nr. | Buchstabe | IPA | Anmerkung | Status |
|---|---|---|---|---|
| 1 | A a | [ä~ɑ] | | Entwurf |
| 2 | Ä ä | [ɛ~æ] | | Entwurf |
| 3 | B b | [b] | | Entwurf |
| 4 | C c | [dʒ] | entspricht Ӂ | Entwurf |
| 5 | Ç ç | [tʃ] | | Entwurf |
| 6 | D d | [d] | | Entwurf |
| 7 | E e | [e] | | Entwurf |
| 8 | Ê ê | [ə~ɤ] | entspricht Э; 1996 ergänzt | Entwurf |
| 9 | F f | [f] | | Entwurf |
| 10 | G g | [g] | palatalisiert vor ä, e, i, ö, ü | Entwurf |
| 11 | H h | [x~h] | | Entwurf |
| 12 | I ı | [ɨ~ɯ] | entspricht Ы | Entwurf |
| 13 | İ i | [i~ɪ] | | Entwurf |
| 14 | J j | [ʒ] | entspricht Ж | Entwurf |
| 15 | K k | [k] | palatalisiert vor ä, e, i, ö, ü | Entwurf |
| 16 | L l | [l] | palatal vor ä, e, i, ö, ü | Entwurf |
| 17 | M m | [m] | | Entwurf |
| 18 | N n | [n] | | Entwurf |
| 19 | O o | [o~ɔ] | | Entwurf |
| 20 | Ö ö | [ø~œ] | | Entwurf |
| 21 | P p | [p] | | Entwurf |
| 22 | R r | [r~ɾ] | | Entwurf |
| 23 | S s | [s] | | Entwurf |
| 24 | Ş ş | [ʃ] | | Entwurf |
| 25 | T t | [t] | | Entwurf |
| 26 | Ţ ţ | [ts] | entspricht Ц; nur Lehnwörter (Omniglot); 1996 ergänzt | Entwurf |
| 27 | U u | [u~ʊ] | | Entwurf |
| 28 | Ü ü | [y~ʏ] | | Entwurf |
| 29 | V v | [v~ʋ] | | Entwurf |
| 30 | Y y | [j] | entspricht Й | Entwurf |
| 31 | Z z | [z] | | Entwurf |
