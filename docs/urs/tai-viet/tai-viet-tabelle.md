# Tai Viet (Tai Dam / Tai Dón) - gemeinsame Tabelle

Version 1.8.6 | Stand 2027-01-02 | Status der Datei: Entwurf

Diese Datei enthält, was für beide Varianten gilt. Zeichen, IPA-Werte und Tasten je Variante stehen in tai-viet-dam.md (Schema blt) und tai-viet-don.md (Schema twh).

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Tai_Viet_script
- Wikipedia (en), Unicode-Block: https://en.wikipedia.org/wiki/Tai_Viet_(Unicode_block)
- Wikipedia (en), Tai Dón (Phonologie): https://en.wikipedia.org/wiki/Tai_D%C3%B3n_language
- Wikipedia (en), Tai Dam (Phonologie): https://en.wikipedia.org/wiki/Tai_Dam_language
- Unicode 18.0 Namensliste: https://www.unicode.org/Public/18.0.0/charts/nameslist/aa80/
- Unicode Standard, Kapitel 16.8 Tai Viet: https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-16/
- W3C/r12a, Tai Dam orthography notes: https://r12a.github.io/scripts/tavt/blt.html
- Omniglot (Schrift): https://www.omniglot.com/writing/taiviet.htm
- Omniglot (Tai Dam): https://www.omniglot.com/writing/taidam.htm
- Omniglot (Tai Dón): https://www.omniglot.com/writing/taidon.htm (enthält keine Vokalangaben)
- Brase 2007, L2/07-039R: https://www.unicode.org/L2/L2007/07039r-tay-viet.pdf
- Brase 2007, N3220 (L2/07-099): https://www.unicode.org/L2/L2007/07099-n3220.pdf
- Brase 2008, L2/08-217 (Tai Dón): https://www.unicode.org/L2/L2008/08217-tai-don.pdf
- Brase 2020, L2/20-208 (Antwort zu Tai Khao): https://www.unicode.org/L2/L2020/20208-tai-khao-response.pdf
- Jiang 2021, L2/22-098 (Jinping-Tai-Dón, nur als Stütze und Vorbild der Umschrift): https://www.unicode.org/L2/L2022/22098-tai-don.pdf
- Jiang 2022, L2/22-210 (Final proposal, Jinping-Dai): https://www.unicode.org/L2/L2022/22210-tai-don-script.pdf
- SEAsite, Tai Dam Phonology (Gedney): https://seasite.niu.edu/tai/TaiDam/phonology.htm
- Google Fonts, Noto Sans Tai Viet: https://fonts.google.com/noto/specimen/Noto+Sans+Tai+Viet
- SIL, Tai Heritage Pro (nicht gewählt, siehe Issue #237): https://software.sil.org/taiheritage/
- languages.fandom.com, eurphon.info: nicht gelesen, nicht belegt.

## Entscheidungen

| Nr | Entscheidung | Status | Datum |
|--|--|--|--|
| T1 | Variantenschalter: Tai Dam / Tai Dón | bestätigt (Nutzer) | 2026-12-04 |
| T2 | Die fünf Vorvokale (U+AAB5, AAB6, AAB9, AABB, AABC) stehen im Text vor dem Konsonanten. Eingabe: nach dem Konsonanten. | bestätigt (Nutzer) | 2026-12-04 |
| T3 | Sonderzeichen U+AADB bis AADF wie im Abschnitt Sonderzeichen. Die Unicode-Namensliste stützt die Zuordnung. | Annahme (Nutzer) | 2026-12-04 |
| T4 | Tonzeichen: beide Systeme erlaubt (Vietnam: Leerzeichen-Zeichen U+AAC0/AAC2; Diaspora: Kombinationszeichen U+AABF/AAC1). Vietnam-System ist der Standard. Umgesetzt über B1. | bestätigt (Nutzer) | 2026-12-04 |
| T5 | Ein Eintrag "Tai Viet" in der Sprachliste mit Variantenumschalter "Sprache und Tonsystem" (nach varianten.md D7 und D10). Vier Varianten: blt = Tai Dam, Vietnam-System (Standard, Elternschema); bltd = Tai Dam, Diaspora-System; twh = Tai Dón, Vietnam-System; twhd = Tai Dón, Diaspora-System. Die drei Kindschemata tragen variantOf. Ergänzt A1. | bestätigt (Nutzer) | 2026-12-05 |
| T6 | Sprach-Attribut (LANG_TAG) ohne Schrift-Subtag: blt = blt, bltd = blt, twh = twh, twhd = twh (Muster arn = ar) | bestätigt (Nutzer) | 2026-12-05 |
| T7 | Gruppen: nur blt steht in SCRIPTGROUPS (Festlandsüdostasien) und in REGIONS (Südostasien); bltd, twh und twhd stehen in keiner Liste (nach varianten.md D10) | bestätigt (Nutzer) | 2026-12-05 |
| T8 | Beispiele: je Kennung ein eigenes Beispiel mit drei Zeilen, siehe Abschnitt Eintrag in der Sprachliste | bestätigt (Nutzer) | 2026-12-05 |
| T9 | Hinweistext: ein Text mit 428 Zeichen am Elternschema blt, die anderen drei Kennungen zeigen denselben Text, siehe Abschnitt Eintrag in der Sprachliste | bestätigt (Nutzer) | 2026-12-05 |
| T10 | Anzeigeschrift: Noto Sans Tai Viet. Die Alternative SIL Tai Heritage Pro steht im Issue #237. Lizenz (bisher nur von Drittseiten als SIL OFL 1.1 genannt) und Einbindung sind offen. | bestätigt (Nutzer) | 2026-12-05 |
| T11 | Trenner `+`: Tai Viet (blt, bltd, twh, twhd) kommt nicht in `PLUS_OWN` (src/49-generic.js). `+` ist in der Eingabe frei und wirkt wie `\` nach docs/urs-allgemein/trenner-plus.md (T2, T11, T12, T14). | bestätigt (Nutzer) | 2026-12-05 |
| T12 | Der Bau beginnt mit dem Umbau auf `variantOf` (TODO-1.8.5.md) als eigenem Schritt, vor den Tai-Viet-Einträgen. Tai Viet setzt ihn voraus (T5). | bestätigt (Nutzer) | 2026-12-05 |
| T13 | Tastenleiste: Die Taste `'` und die Tasten `ä` und `ü` erscheinen nicht in der Tastenleiste. Die Eingabe über die normale Tastatur bleibt nach B1 und C6 gültig. | bestätigt (Nutzer) | 2026-12-05 |
| T14 | Beispiel-Spalten in den Zeichenlisten von Tai Dam und Tai Dón und in den Tabellen Tonzeichen, Auslaute und Sonderzeichen dieser Datei, nach docs/urs-allgemein/urs-beispiele.md (B1 bis B6). Alle Beispiele sind aus den Regeln abgeleitet, außer den als Wikipedia gekennzeichneten. | Annahme | 2026-12-06 |
| T15 | Version der Doku: 1.8.6. Die Köpfe der drei Dateien in docs/urs/tai-viet/ nennen Version 1.8.6. | bestätigt (Nutzer, #1087) | 2027-01-02 |

### Aufspaltung

| Nr | Entscheidung | Status | Datum |
|--|--|--|--|
| E1 | Aufspaltung in drei Dateien: diese gemeinsame Datei, tai-viet-dam.md und tai-viet-don.md | bestätigt (Nutzer, Auftrag) | 2026-12-05 |

### Eingabe

| Nr | Entscheidung | Status | Datum |
|--|--|--|--|
| A1 | Schema-Kennungen nach ISO 639-3: blt (Tai Dam) und twh (Tai Dón). Der Umschalter ist die Schemaauswahl. | bestätigt (Nutzer) | 2026-12-05 |
| A2 | Klasse des Anlauts über Groß- und Kleinschreibung: klein = niedrig, groß = hoch | bestätigt (Nutzer) | 2026-12-05 |
| A3 | Vokale werden nach dem Konsonanten getippt. Der Konverter setzt Vorvokale vor den ganzen Anlaut. | bestätigt (Nutzer) | 2026-12-05 |
| A4 | Auslaute klein nach dem Vokal getippt. Ein Konsonant ist Auslaut, wenn kein Vokal folgt. | bestätigt (Nutzer) | 2026-12-05 |
| B1 | Tonzeichen: `'`, `1` oder Akut auf einem Buchstaben des Vokals ergibt das 1. Zeichen (Töne 2 / 5), `^`, `2` oder Zirkumflex das 2. Zeichen (Töne 3 / 6). `~` entfällt. Eine einzelne `1` oder `2`, die ohne Leerzeichen an Buchstaben einer Silbe hängt und nicht von weiteren Ziffern gefolgt wird, ist ein Tonzeichen; alle anderen Ziffern bleiben Text. Bei zwei Tonangaben in einer Silbe gilt die erste. Vietnam-System (Standard): U+AAC0 und U+AAC2 am Silbenende. Diaspora-System: U+AABF und U+AAC1 nach dem Anlaut und nach den kombinierenden Vokalzeichen, vor nachgestellten Vokalbuchstaben. Auswahl über die Variantenliste mit vier Einträgen: Tai Dam, Tai Dam (Diaspora-Töne), Tai Dón, Tai Dón (Diaspora-Töne). Diaspora-Töne beim Tai Dón: Annahme. | bestätigt (Nutzer) | 2026-12-05 |
| B2 | Der Trenner `\` bricht die Suche nach der längsten Übereinstimmung ab und wird nicht ausgegeben. Er beendet die Silbe nicht. Silbengrenzen ergeben sich aus A4 und B4: Ein Konsonant ohne folgenden Vokal ist Auslaut, auch direkt nach `\`. Ein Vokal ohne Konsonant davor beginnt eine neue Silbe und erhält U+AAAE oder U+AAAF (B4). Ein Konsonant mit folgendem Vokal beginnt eine neue Silbe. Auch Konsonantentasten lassen sich trennen, zum Beispiel `n\g`. Beispiele: `kan` ergibt ꪀꪽ, `ka\n` ergibt ꪀꪰꪙ, `ka\a` ergibt ꪀꪰꪮꪰ, `ka\na` ergibt ꪀꪰꪘꪰ. | bestätigt (Nutzer) | 2026-12-05 |
| B3 | Labialisierung über eigene Konsonantentasten kw, khw (nur Tai Dón), ngw, xw (auch Kw, Khw, Ngw, Xw), Ausgabe Konsonant plus U+AAAB. kaew ergibt ꪵꪀꪫ, kwae ergibt ꪵꪀꪫꪥ (V15, V16). Im Diaspora-System entfällt das ꪥ, wenn ein Tonzeichen folgt (das Zeichen steht nach dem ganzen Anlaut, B1); im Vietnam-System bleibt es. Für andere Anlaute gibt es keine Labialisierungstaste. | bestätigt (Nutzer) | 2026-12-05 |
| B4 | Ein Vokal am Silbenanfang ohne Konsonant erhält U+AAAE (niedrig) oder U+AAAF (hoch). Kurzform: Die Schreibung des ersten Vokalbuchstabens bestimmt die Klasse (klein = niedrig, groß = hoch). Alternativ steht explizit `q` oder `Q` davor. Beide Formen sind gültig. Ein Großbuchstabe zählt nur am Silbenanfang. | bestätigt (Nutzer) | 2026-12-05 |
| C1 | Konsonanten-Tasten aus dem Zeichennamen (k, x, g, ng, c, ch, s, ny, d, t, th, n, b, p, ph, f, m, y, r, l, v, h, q); bei mehreren Buchstaben gilt die längste Übereinstimmung | bestätigt (Nutzer) | 2026-12-05 |
| C2 | kh, ch und ph nur im Tai Dón; im Tai Dam bleiben sie Text | bestätigt (Nutzer) | 2026-12-05 |
| C3 | Vokale mit längster Übereinstimmung (ue vor u, uea vor ue, aaw vor aa, ee vor e); an, am, ay, aue und ap sind eigene Vokaltasten, a + n oder a + m trennt man mit \ | bestätigt (Nutzer) | 2026-12-05 |
| C4 | o: Tai Dam ◌ꪷ in offener, ◌ꪮ in geschlossener Silbe (V18); Tai Dón immer ◌ꪮ | bestätigt (Nutzer) | 2026-12-05 |
| C5 | Vokaltaste ae statt eh für ꪵ◌ (U+AAB5), Tai Dam und Tai Dón. ae steht vor a in der längsten Übereinstimmung (C3). Persönlicher Wunsch des Nutzers in Analogie zur thailändischen Umschrift, keine Quelle. | bestätigt (Nutzer) | 2026-12-05 |
| C6 | ae und ue können auch als ä und ü eingegeben werden, auch in Kombinationen: üa = uea, aü = aue, äw = aew, kwä = kwae. Am Silbenanfang zählt Ä oder Ü wie ein großer erster Vokalbuchstabe (B4). Ein Tonakzent (Akut, Zirkumflex) darf zusätzlich auf ä oder ü stehen (B1). | bestätigt (Nutzer) | 2026-12-05 |
| C7 | Sonderzeichen-Tasten (alle Aliase): U+AADB `{kon}` oder `:kon:`; U+AADC `{nueng}` oder `:nueng:`; U+AADD `{sam}` oder `:sam:`; U+AADE `{ho}`, `:ho:` oder `<<`; U+AADF `{koi}`, `:koi:` oder `>>`. Die Zuordnung der Zeichen bleibt T3. | bestätigt (Nutzer) | 2026-12-05 |

Umschrift der Laute: ASCII-Digraphen (C1 bis C5), dazu ä und ü (C6).

### Konsonanten-Entscheidungen

| Nr | Entscheidung | Status | Datum |
|--|--|--|--|
| K1 | go /ɡ/: nur Fremdwörter und Namen, in beiden Varianten | bestätigt (Nutzer) | 2026-12-05 |
| K2 | khho: IPA /x/, Fußnote /kʰ/ (Deutung nach Gedney) | bestätigt (Nutzer) | 2026-12-05 |
| K3 | co und cho: IPA /tɕ/ und /tɕʰ/, Fußnote [t͡ɕ] und [t͡ɕʰ] (cho nur Tai Dón) | bestätigt (Nutzer) | 2026-12-05 |
| K4 | Abschnitt "Labialisierte Anlaute" in den Variantendateien | bestätigt (Nutzer) | 2026-12-05 |
| K5 | ro /r/: nur Fremdwörter und Namen, in beiden Varianten (nicht in den Anlautlisten von Wikipedia, Tai Dam und Tai Dón) | bestätigt (Nutzer) | 2026-12-05 |
| K6 | do /d/: Fußnote Tai Dam [ɗ] oder [l] | bestätigt (Nutzer) | 2026-12-05 |
| K7 | bo /b/: Fußnote Tai Dam [ɓ] | bestätigt (Nutzer) | 2026-12-05 |
| K8 | yo /j/: Fußnote Tai Dam selten [z], Tai Dón oft [z] im Anlaut | bestätigt (Nutzer) | 2026-12-05 |
| K9 | vo /v/: Fußnote Tai Dam [b~ɓ]; Tai Dón wahrscheinlich Sonorant, ergänzt [w] im Auslaut | bestätigt (Nutzer) | 2026-12-05 |
| K10 | Tai Dón, hohes /m/: ꪣ (HIGH MO) nach den Konventionen von Son La, wie in der Tabelle. Die klassische Schreibung nutzt für das hohe /m/ ꪝ (HIGH PO, Brase 2008, Seite 14); ꪝ steht in dieser Tabelle nur in ◌ꪝꪾ (V11). | bestätigt (Nutzer) | 2026-12-05 |

### Vokal-Entscheidungen (Durchsprache in Vierergruppen)

| Nr | Entscheidung | Status | Datum |
|--|--|--|--|
| V1 | U+AAB3: IPA /ɨ/, Fußnote /ɯ/ als Variante | bestätigt (Nutzer) | 2026-12-04 |
| V2 | U+AAB0 /a/ und U+AAB1 /aː/ unverändert | bestätigt (Nutzer) | 2026-12-04 |
| V3 | U+AAB5: Name "E (Unicode)", IPA /ɛ/ | bestätigt (Nutzer) | 2026-12-04 |
| V4 | Tai Dón ◌ꪷ: IPA /ə/, Fußnote /ɤ/ | bestätigt (Nutzer) | 2026-12-04 |
| V5 | Tai Dón ꪶ◌ꪉ /uŋ/ und ꪶ◌ꪣ /um/ bleiben als Schreibregel; bei /um/ liegt nur die Tabellenzeile als Beleg vor | bestätigt (Nutzer) | 2026-12-04 |
| V6 | Gleitvokale mit Halbvokal-Bogen: /iə̯/, /ɨə̯/, /uə̯/ | bestätigt (Nutzer) | 2026-12-04 |
| V7 | Tai Dón: ꪹ◌ allein nicht verwendet. Beleg: In Jiang 2022 (L2/23-023, Tabelle 2, Ausschnitt gelesen) gibt es keine Zeile für ꪹ◌ allein; Brase 2008 nennt für die Gleitvokale nur die Zeichen von /iᵊ/ und /uᵊ/ für /e/ und /o/ | bestätigt (Nutzer) | 2026-12-05 |
| V8 | Tai Dón ꪻ◌: IPA /əw/, Fußnote /aɰ/. Belege: Wikipedia nach Hudak 2008 (ꪻꪚ /baɰ/ leaf), Brase 2008 Tabelle 2.13 (/əw/), Jiang 2022 Tabelle 2 (/əu/) | bestätigt (Nutzer) | 2026-12-05 |
| V9 | ◌ꪚꪾ /ap/ nur beim Tai Dam; im vietnamesischen Tai Dón nicht belegt; im Jinping-Dai als Konsonant, ꪾ, ꪚ belegt (Jiang 2022, L2/22-210, A.2; Issue #231) | bestätigt (Nutzer) | 2026-12-05 |
| V10 | Eingabe von /ap/: Konsonant, dann ꪚ, dann ꪾ | bestätigt (Nutzer) | 2026-12-04 |
| V11 | Tai Dón ◌ꪝꪾ /am/, Reihenfolge wie V10 (Auslaut vor ꪾ). Vermerk: Jiang 2022 (Tabelle 2) und der Beispieltext von r12a schreiben ꪾ vor dem Auslaut; Brase 2008 Abschnitt 2.13.4 nicht gelesen | bestätigt (Nutzer) | 2026-12-05 |
| V12 | ꪹ◌ꪱ: IPA /aːw/ | bestätigt (Nutzer) | 2026-12-04 |
| V13 | ꪹ◌ꪷ: IPA /ə/, Fußnote /ɤ/ | bestätigt (Nutzer) | 2026-12-04 |
| V14 | Tai Dón ꪹ◌ꪱ: im vietnamesischen Tai Dón nicht belegt; Jinping-Dai: /au/ belegt, aber uneinheitlich geschrieben (ꪹ◌ꪹ in L2/22-210, A.2; ꪹ◌ꪱ in L2/23-023, Tabelle 2; Issue #231) | bestätigt (Nutzer) | 2026-12-05 |
| V15 | ꪵ◌ꪫ: IPA "/Cɛw/ (häufig) oder /Cʷɛ/ (selten), mehrdeutig ohne Tonzeichen" (C = k, kʰ, x, ŋ) | bestätigt (Nutzer) | 2026-12-04 |
| V16 | ꪵ◌ꪫꪥ: eindeutig /Cʷɛ/. Die Eingabe für labialisiertes /ɛ/ läuft über diese Form | bestätigt (Nutzer) | 2026-12-04 |
| V17 | ꪵ◌ꪫ im Tai Dón: belegt, gleiche Schreibung wie im Tai Dam | bestätigt (Nutzer) | 2026-12-04 |
| V18 | ◌ꪮ /ɔ/ im Tai Dón in offener und geschlossener Silbe; Tai Dam: ◌ꪷ in offener, ◌ꪮ in geschlossener Silbe | bestätigt (Nutzer) | 2026-12-04 |

## Aufbau

Abugida, links nach rechts, Unicode-Block U+AA80 bis U+AADF. 24 Konsonanten in je einer niedrigen und hohen Form (48 Buchstaben), 14 Vokale. Kein inhärenter Vokal. Unicode speichert die Vorvokale in visueller Reihenfolge, also vor dem Konsonanten. Der Vorvokal steht vor dem ganzen Anlaut, bei Labialisierung also vor beiden Konsonanten (Beispiel nach r12a: ꪵꪁꪫꪥ).

## Töne

Status: Entwurf, 2026-12-04; Ergänzung geschlossene Silben und Stellung 2026-12-05. Sechs Töne. Niedrige Anlautform: Töne 1-3. Hohe Anlautform: Töne 4-6. Zwei Tonzeichen genügen, zusammen mit der Klasse des Anlauts. Die folgende Tabelle gilt für offene Silben.

| Klasse | Zeichen | Ton | IPA (Tai Dam, r12a) |
|--|--|--|--|
| niedrig | kein | 1 | /˨/ |
| niedrig | 1. Zeichen | 2 | /˦˥/ |
| niedrig | 2. Zeichen | 3 | /˨˩/ |
| hoch | kein | 4 | /˥/ |
| hoch | 1. Zeichen | 5 | /˦/ |
| hoch | 2. Zeichen | 6 | /˧˩/ |

In geschlossenen Silben (Auslaut p, t, k, ʔ) gilt ohne Zeichen (r12a):

| Klasse | Zeichen | Ton | IPA (Tai Dam, r12a) |
|--|--|--|--|
| niedrig, geschlossene Silbe | kein | 2 | /˦˥/ |
| hoch, geschlossene Silbe | kein | 5 | /˦/ |

Zwei gleichwertige Systeme für die Tonzeichen (T4: beide erlaubt, Vietnam-System Standard; Eingabe und Auswahl siehe B1):

| Zeichen | U+ | Unicode-Name | Art | Entspricht | Ton | Beispiel |
|--|--|--|--|--|--|--|
| ꫀ | AAC0 | MAI NUENG | Leerzeichen-Zeichen (Vietnam, Standard) | mai ek | 2 / 5 | `kaa'` ꪀꪱꫀ (blt, twh) |
| ꫂ | AAC2 | MAI SONG | Leerzeichen-Zeichen (Vietnam, Standard) | mai tho | 3 / 6 | `kaa^` ꪀꪱꫂ (blt, twh) |
| ◌꪿ | AABF | MAI EK | Kombinationszeichen (Lao-Entlehnung, Diaspora/Thai Song) | mai nueng | 2 / 5 | `kaa'` ꪀ꪿ꪱ (bltd, twhd) |
| ◌꫁ | AAC1 | MAI THO | Kombinationszeichen (Lao-Entlehnung, Diaspora/Thai Song) | mai song | 3 / 6 | `kaa^` ꪀ꫁ꪱ (bltd, twhd) |

Stellung: Vietnam-System am Ende der Silbe nach allen anderen Elementen. Diaspora-System nach dem Anlaut und allen kombinierenden Vokalzeichen (ꪰ ꪲ ꪳ ꪴ ꪷ ꪸ ꪾ), vor nachgestellten Vokalbuchstaben (ꪱ ꪺ ꪽ) und vor dem Auslaut (r12a). Beispiele laut r12a: ꪎꪲꫀ / ꪎꪲ꪿ (Ton 2), ꪐꪱꫂ / ꪐ꫁ꪱ (Ton 3).

Diaspora-Zeichen beim Tai Dón: Annahme. r12a beschreibt sie nur für Tai Dam und Thai Song. Recherche 2026-12-05: Brase 2008 (L2/08-217, Abschnitt 1.3, Ausschnitt gelesen) führt die Unterschiede bei den Tonzeichen auf die gewählten Quellen der Entlehnung zurück, nicht auf die Sprache. Die Wikipedia-Seite zum Tai Dón (vollständig gelesen) schreibt Wörter in beiden Systemen (zum Beispiel ꪝ꪿ꪮ mit U+AABF und ꪒꪮꪙꫀ mit U+AAC0), ohne Aussage zur Verbreitung. Eine Quelle, die das Diaspora-System beim Tai Dón ausdrücklich beschreibt, wurde nicht gefunden. Der Status bleibt Annahme. Das Jinping-Dai (andere Tonzeichen) ist ein eigenes Issue (Meilenstein 1.9.9).

Hinweis: Das frühe Proposal L2/06-041 nannte die Klassen umgekehrt (hoch = 1-3). Gültig ist die Fassung des Unicode Standards (niedrig = 1-3). Brase 2008 erklärt den Unterschied: Linguisten bezeichnen Töne 1-3 als "hohe Serie", die Tai in Vietnam als "niedrig". Die Unicode-Namen folgen dem Sprachgebrauch der Tai.

## Auslaute

Status: Entwurf, 2026-12-04. Quelle: r12a, Wikipedia. Beispiel-Spalte: Annahme, 2026-12-06 (T14).

| Auslaut | Zeichen | U+ | Klasse | Beispiel |
|--|--|--|--|--|
| -p | ꪚ (low bo) | AA9A | niedrig | `kaap` ꪀꪱꪚ |
| -t | ꪒ (low do) | AA92 | niedrig | `kaat` ꪀꪱꪒ |
| -k, -ʔ | ꪀ (low ko) | AA80 | niedrig | `kaak` ꪀꪱꪀ |
| -m | ꪣ (high mo) | AAA3 | hoch | `kaam` ꪀꪱꪣ |
| -n | ꪙ (high no) | AA99 | hoch | `kaan` ꪀꪱꪙ |
| -ŋ | ꪉ (high ngo) | AA89 | hoch | `kaang` ꪀꪱꪉ |
| -j (-y) | ꪥ (high yo) | AAA5 | hoch | `kaay` ꪀꪱꪥ |
| -w | ꪫ (high vo) | AAAB | hoch | `kiw` ꪀꪲꪫ |

Vokalzeichen mit eingebautem Auslaut: ꪽ (-an), ꪾ (-am), ꪚꪾ (-ap), ꪹ◌ꪱ (-aːw), ꪼ◌ (-aj), ꪻ◌ (-əw).

## Sonderzeichen und Zahlen

Status: Annahme, 2026-12-04 (T3). Tasten bestätigt (C7), 2026-12-05. Quelle: Unicode-Namensliste. Beispiel-Spalte: Annahme, 2026-12-06 (T14).

| U+ | Zeichen | Unicode-Name | Bedeutung | Tasten (C7) | Beispiel |
|--|--|--|--|--|--|
| AADB | ꫛ | SYMBOL KON | Person | `{kon}`, `:kon:` | `{kon}` ꫛ; `:kon:` ꫛ |
| AADC | ꫜ | SYMBOL NUENG | eins | `{nueng}`, `:nueng:` | `{nueng}` ꫜ; `:nueng:` ꫜ |
| AADD | ꫝ | SYMBOL SAM | Wiederholung | `{sam}`, `:sam:` | `{sam}` ꫝ; `:sam:` ꫝ |
| AADE | ꫞ | SYMBOL HO HOI | Textanfang in Liedern und Gedichten | `{ho}`, `:ho:`, `<<` | `{ho}` ꫞; `:ho:` ꫞; `<<` ꫞ |
| AADF | ꫟ | SYMBOL KOI KOI | Textende in Liedern und Gedichten | `{koi}`, `:koi:`, `>>` | `{koi}` ꫟; `:koi:` ꫟; `>>` ꫟ |

Bedeutung von AADE und AADF nach Brase 2007 (N3220, Ausschnitt gelesen).

Interpunktion: ASCII (Wikipedia, r12a). Ziffern: keine eigenen, ASCII-Ziffern (r12a).

## Eintrag in der Sprachliste

Status: bestätigt (T5 bis T9), 2026-12-05. Gebaut ist nichts.

| Kennung | Beschriftung im Umschalter | Sprach-Attribut (T6) | Liste (T7) |
|--|--|--|--|
| blt | Tai Dam, Vietnam-System (Standard) | blt | Festlandsüdostasien (SCRIPTGROUPS), Südostasien (REGIONS) |
| bltd | Tai Dam, Diaspora-System | blt | keine |
| twh | Tai Dón, Vietnam-System | twh | keine |
| twhd | Tai Dón, Diaspora-System | twh | keine |

Hinweistext (T9, 428 Zeichen, am Elternschema blt, die anderen drei zeigen denselben Text):

> Tai Viet für Tai Dam und Tai Dón. Klein getippte Konsonanten ergeben die niedrige, groß getippte die hohe Form; zusammen mit dem Tonzeichen (' oder 1, ^ oder 2) bestimmt die Klasse den Ton. Vokale tippt man nach dem Konsonanten, Vorvokale werden davor gesetzt. Die Variante legt Sprache und Tonsystem fest: Vietnam-System (Zeichen am Silbenende) oder Diaspora-System (Zeichen über der Silbe). Nicht von Muttersprachlern geprüft.

Beispiele (T8), je Kennung ein eigenes Beispiel mit drei Zeilen. Quelle der Zeilen 1 und 2: Wikipedia (Tai Dam, Pronomen; Tai Dón, Töne von /kaː/). bltd hat dieselben Eingaben wie blt, twhd dieselben wie twh; nur die Ausgabe der Tonzeichen unterscheidet sich.

Tai Dam (blt, bltd):
- Zeile 1: `ku Mueng Sun`
- Zeile 2: `kaa kaa' kaa^ Kaa Kaa' Kaa^ 2026`
- Zeile 3: `k x g ng c s ny d t th n b p f m y r l v h q, K X G Ng C S Ny D T Th N B P F M Y R L V H Q`

Tai Dón (twh, twhd):
- Zeile 1: `ku Mueng Sun`
- Zeile 2: `kaa kaa' kaa^ Kaa Kaa' Kaa^ 2026`
- Zeile 3: `k kh x g ng c ch s ny d t th n b p ph f m y r l v h q, K Kh X G Ng C Ch S Ny D T Th N B P Ph F M Y R L V H Q`

## Offene Punkte

1. Eingabeschema: A1 bis A4, B1 bis B4, C1 bis C7 und T5 bis T9 bestätigt. Die Diaspora-Tonzeichen (U+AABF, U+AAC1) werden über B1 gebaut.
2. Konsonanten: K1 bis K9 bestätigt.
3. Schriftart für die Anzeige: Noto Sans Tai Viet (T10). Lizenz und Einbindung offen, siehe Issue #237.
4. Sonderzeichen AADE und AADF: Glyphen vorhanden (Unicode-Namensliste, Wikipedia). Ob Noto Sans Tai Viet sie enthält, ist nicht geprüft; Test zusammen mit Punkt 14.
5. Brase 2008, Abschnitt 2.13.4 (zu ◌ꪝꪾ /am/ im Tai Dón): nur als Suchausschnitt gelesen. Danach darf im Tai Dón das /m/ (HIGH PO) in der Schreibung bleiben und im Tai Dam entfällt es; zur Reihenfolge steht im Ausschnitt nichts. Die Reihenfolge ist durch V11 entschieden.
6. Brase 2008, Tabelle 2.13: Sonderformen für /ak/, /aʔ/ und /aŋ/ nicht gelesen.
7. V7 und V8: am 2026-12-05 bestätigt (vorher Annahmen).
8. Code, Tests und Registrierung des Konverters (neue Datei unter src/): nicht begonnen.
9. Diaspora-Töne beim Tai Dón: Annahme, keine ausdrückliche Quelle gefunden (siehe Töne).
10. B3: kwaew (/kʷɛw/): Annahme, Ausgabe ꪵꪀꪫꪥꪫ, keine Quelle.
11. Hinweise, Kindschemata und Registrierung, Lesebefund 2026-12-05. Vollständig gelesen: tests/notes.test.js, src/37-notes-a.js, core.js, src/47l-variants.js, src/24-tai.js, src/47-interface.js, src/41-context.js, src/35-scriptgroups.js, src/49-generic.js, docs/urs/varianten/varianten.md, docs/urs-allgemein/trenner-plus.md. Ausschnitt (am Ende abgeschnitten): script.js, index.html. Nicht gelesen: engine.js, src/34-regions.js, src/43-keysof.js, src/50-helpers.js, src/51-exports.js, tests/ außer notes.test.js, worker.js, sw.js, fonts/. Befund: (a) core.js, noteAppliesTo, prüft data-for nur gegen die Kennung des gewählten Schemas sowie "*" und "ui". Der Hinweis nach T9 braucht daher data-for="blt bltd twh twhd". Kindschemata ohne Listeneintrag bestehen tests/notes.test.js. (b) Das Merkmal variantOf und variants[].scheme (T5, varianten.md D10) kommen in den gelesenen Code-Dateien nicht vor; der Umbau steht in TODO-1.8.5.md und ist laut TODO-1.8.6.md nicht umgesetzt. Tai Viet (T5) setzt ihn voraus. (c) script.js, LANG_TAG: blt, bltd, twh, twhd fehlen (T6). (d) Konverter: eigener type mit Eintrag in CONVERTERS (src/47-interface.js), nach Vorbild convertNTL (src/24-tai.js: Vorvokal nach dem Konsonanten getippt, vor ihm ausgegeben). Tastenleiste entschieden in T13 (Typenliste in buildKeys, script.js). (e) Gruppe: src/35-scriptgroups.js, Festlandsüdostasien (T7); src/34-regions.js nicht gelesen. (f) Trenner +: entschieden in T11, Tai Viet nicht in PLUS_OWN. Offen: ob der Tai-Viet-Konverter plusToSeparator durchläuft (Code nicht gelesen); Testfall für den Bau. (g) Schriftart: index.html bindet die Noto-Familien einzeln über Google Fonts ein; ob "Noto Sans Tai Viet" dort verfügbar ist, nicht geprüft (Punkt 3). Offen: Rest von script.js und index.html, engine.js, die oben genannten nicht gelesenen Dateien.
12. Jinping-Dai: eigenes Issue, Meilenstein 1.9.9.
13. V9 und V14: am 2026-12-05 bestätigt. Brase 2008, Abbildung der Auslaute für Phong Thổ, Mộc Châu und Yên Châu ist ein Bild und im Text nicht lesbar. Chan 2022 (L2/22-272) und die SIL-Tabelle nach Lauten: nicht gelesen.
14. ◌ꪚꪾ (/ap/, V9, V10) mit Noto Sans Tai Viet (T10) im Browser testen: Ob die Schrift die Folge ꪚꪾ richtig zusammensetzt, ist nicht geprüft. Die Schrifteinstellung vowp gehört zu Tai Heritage Pro (nicht gewählt, Issue #237); ob Noto sie kennt, ist nicht belegt.
15. Tai Dón, hohes /m/: entschieden (K10).
