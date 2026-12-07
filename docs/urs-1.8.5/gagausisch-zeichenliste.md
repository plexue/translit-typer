# Gagausisch, Zeichenliste (Version 1.8.5)

Issue: #322. Hauptdatei: gagausisch.md. Stand: 2026-12-07. Status: Entwurf.

Grundlage ist Wikipedia en (Gagauz alphabet), abgeglichen mit Omniglot, Wikipedia de und dem Sprachführer 2016 (Radova-Karanastas und Kuroglo, S. 3 f.: 1957er Kyrillisch und 1994er Latein mit Zuordnung). Wikipedia ru (Gagauzskaja pismennost) nennt: Jotierte Laute wurden in einheimischen Wörtern mit йа, йо, йу, йы geschrieben; Ё, Щ, ъ, ь, Ю, Я standen nur in Lehnwörtern aus dem Russischen. Die IPA-Werte der kyrillischen Buchstaben sind die der lateinischen Entsprechung aus Wikipedia en (Annahme). „Eingabe heute“ steht in der Begründung (Stand von `gag` in `src/33a-cyrillic-v65.js`). Beispiele nach `docs/urs-allgemein/urs-beispiele.md`: Eingabe → Ausgabe des Schemas (Entwurf), in Klammern die Quelle des Wortes. Die Tastenzuordnung ist nicht abschließend.

## Kyrillisch (1957 bis 1993), 37 Zeichen

| Nr. | Kyrillisch | IPA (Annahme) | Latein | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| 1 | А а | [ä~ɑ] | A a | `a` | heute `a`, unverändert; Sprachführer: Aa(а) | `kardaşlık` → кардашлык (Omniglot) | Entwurf |
| 2 | Ӓ ӓ | [ɛ~æ] | Ä ä | `ä`, `ae` | heute unverändert; Sprachführer: Ää(ä). Der Sprachführer schreibt ä (U+00E4), das Schema und Omniglot ӓ (U+04D3) | `kıymetindä` → кыйметиндӓ (Omniglot) | Entwurf |
| 3 | Б б | [b] | B b | `b` | heute unverändert; Bb(б) | `serbest` → сербест (Omniglot) | Entwurf |
| 4 | В в | [v~ʋ] | V v | `v` | heute unverändert; Vv(в) | `verilmiş` → верилмиш (Omniglot) | Entwurf |
| 5 | Г г | [g] | G g | `g` | heute unverändert; Gg(г); palatalisiert vor ä, е, и, ö, ӱ (Omniglot) | `uygun` → уйгун (Omniglot) | Entwurf |
| 6 | Д д | [d] | D d | `d` | heute unverändert; Dd(д) | `davransınnar` → даврансыннар (Omniglot) | Entwurf |
| 7 | Е е | [e] | E e | `e` (`ye`, `je`: F3 offen) | heute `e`, `ye`, `je`; Ee(е). Omniglot: е = [je] am Wortanfang; Sprachführer: „Екмек“ = ekmek ohne j. Wikipedia ru führt als Latein „Ee, Ye ye“ | `ekmek` → екмек; `eni yıl` → ени йыл (Sprachführer) | Entwurf |
| 8 | Ё ё | [jo] | Yo yo (nur Lehnwörter) | `yo_` (F2) | heute `yo`, `jo`; nur Lehnwörter (Wikipedia ru). Die Alphabettafel im Sprachführer zeigt „Ëë“ (Lesart unklar) | `yo_lka` → ёлка (Annahme: russisches Lehnwort „ёлка“, kein Beleg in einer gagausischen Quelle) | Entwurf |
| 9 | Ж ж | [ʒ] | J j | `j`, `zh` | heute nur `zh`; `j` bestätigt (F1, Antwort B); Jj(ж) | `jurnallar` → журналлар (Sprachführer) | Entwurf |
| 10 | Ӂ ӂ | [dʒ] | C c | `c` (F5), `dj`, `dzh` | heute `dj`, `dzh`, und `c` ergibt ц; Cc(ӂ); 1968 ergänzt | `Cana yakın` → Ӂана йакын (Sprachführer) | Entwurf |
| 11 | З з | [z] | Z z | `z` | heute unverändert; Zz(з) | `zarzavat` → зарзават (Sprachführer) | Entwurf |
| 12 | И и | [i~ɪ] | İ i | `i` | heute unverändert; İi(и) | `birtakım` → биртакым (Omniglot) | Entwurf |
| 13 | Й й | [j] | Y y | `y` mit Vokalbuchstabe davor oder danach (F4) | heute `j`; Yy(й); Lehrbuch 6. Klasse: y' ist Konsonant | `yazık` → йазык (Sprachführer); `uygun` → уйгун (Omniglot); `kiyatlar` → кийатлар (Sprachführer) | Entwurf |
| 14 | К к | [k] | K k | `k` | heute unverändert; Kk(к); palatalisiert vor ä, е, и, ö, ӱ | `kapalı` → капалы (Sprachführer) | Entwurf |
| 15 | Л л | [l] | L l | `l` | heute unverändert; Ll(л) | `akıl` → акыл (Omniglot) | Entwurf |
| 16 | М м | [m] | M m | `m` | heute unverändert; Mm(м) | `hem` → хем (Omniglot) | Entwurf |
| 17 | Н н | [n] | N n | `n` | heute unverändert; Nn(н) | `onnara` → оннара (Omniglot) | Entwurf |
| 18 | О о | [o~ɔ] | O o | `o` | heute unverändert; Oo(о) | `oturun` → отурун (Sprachführer) | Entwurf |
| 19 | Ӧ ӧ | [ø~œ] | Ö ö | `ö`, `oe` | heute unverändert; Öö(ö). Der Sprachführer schreibt ö (U+00F6), das Schema ӧ (U+04E7) | `sözün` → сӧзӱн (Sprachführer: Quelle mit ö und ÿ) | Entwurf |
| 20 | П п | [p] | P p | `p` | heute unverändert; Pp(п) | `pek` → пек (Sprachführer) | Entwurf |
| 21 | Р р | [r~ɾ] | R r | `r` | heute unverändert; Rr(р) | `ruhuna` → рухуна (Omniglot) | Entwurf |
| 22 | С с | [s] | S s | `s` | heute unverändert; Ss(с) | `sokak` → сокак (Sprachführer) | Entwurf |
| 23 | Т т | [t] | T t | `t` | heute unverändert; Tt(т) | `tez` → тез (Sprachführer) | Entwurf |
| 24 | У у | [u~ʊ] | U u | `u` | heute unverändert; Uu(у) | `uşak` → ушак (Sprachführer) | Entwurf |
| 25 | Ӱ ӱ | [y~ʏ] | Ü ü | `ü`, `ue` | heute unverändert; Üü(ÿ). Der Sprachführer schreibt ÿ (U+00FF), das Schema und Omniglot ӱ (U+04F1) | `üz` → ӱз (Omniglot) | Entwurf |
| 26 | Ф ф | [f] | F f | `f` | heute unverändert; Ff(ф) | `fena` → фена (Sprachführer) | Entwurf |
| 27 | Х х | [x~h] | H h | `h` (Aliasse `x`, `kh`) | heute `h`, `x`, `kh`; Hh(х). Omniglot: H = [h] am Wortanfang. Das Latein kennt kein x | `hem` → хем; `ruhuna` → рухуна (Omniglot) | Entwurf |
| 28 | Ц ц | [ts] | Ţ ţ | `ţ`, `ts` (F5) | heute `ts` und `c`; Ţţ(ц), nur Lehnwörter | `Ţıgara` → Цыгара (Sprachführer) | Entwurf |
| 29 | Ч ч | [tʃ] | Ç ç | `ç`, `ch` | heute unverändert; Çç(ч) | `çıkış` → чыкыш (Sprachführer) | Entwurf |
| 30 | Ш ш | [ʃ] | Ş ş | `ş`, `sh` | heute unverändert; Şş(ш) | `şamata` → шамата (Sprachführer) | Entwurf |
| 31 | Щ щ | | - | `shch`, `sch` | heute `shch`, `sch`; nur Lehnwörter (Omniglot, Wikipedia ru) | `plashchi` → плащи (Studfile: Lehnwort „плащи“, Ausschnitt) | Entwurf |
| 32 | Ъ ъ | | - | `"` | heute `"`; nur Lehnwörter (Wikipedia ru) | `ob"ekt` → объект (Annahme: russisches Lehnwort, kein Beleg in einer gagausischen Quelle) | Entwurf |
| 33 | Ы ы | [ɨ~ɯ] | I ı | `ı`, `y` ohne Vokalbuchstabe daneben (F4) | heute nur `y`; Iı(ы) | `akıl` → акыл; `kıymetindä` → кыйметиндӓ (Omniglot) | Entwurf |
| 34 | Ь ь | | - | `'` | heute `'`; nur Lehnwörter (Omniglot, Wikipedia ru) | `shinel'` → шинель (Annahme: russisches Lehnwort; Studfile nennt „шинель“ als russische Form zu gagausisch „шинел“) | Entwurf |
| 35 | Э э | [ə~ɤ] | Ê ê | `ê`, `eh` | heute nur `eh`; Êê(э) | `duuêrlar` → дууэрлар (Omniglot); `kebetayêrsın` → кебетайэрсын (Sprachführer) | Entwurf |
| 36 | Ю ю | [ju] | Yu yu (nur Lehnwörter) | `yu_` (F2) | heute `yu`, `ju`; nur Lehnwörter (Wikipedia ru). Studfile: gagausische Form „йубка“, Lehnwortschreibung „юбка“ | `yu_bka` → юбка; `yubka` → йубка (Studfile) | Entwurf |
| 37 | Я я | [ja] | Ya ya (nur Lehnwörter) | `ya_` (F2) | heute `ya`, `ja`; nur Lehnwörter (Wikipedia ru). Der Sprachführer ist uneinheitlich: „автономияныза“ (avtonomiyanıza) mit я, aber „Булгарийадан“ (Bulgariyadan) mit й plus а | `avtonomiya_nıza` → автономияныза (Sprachführer) | Entwurf |

## Latein (seit 1993), 31 Buchstaben

Es gibt noch kein Schema (F6). IPA nach Wikipedia en. Das Alphabet hat kein q, w, x und kein ğ.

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
