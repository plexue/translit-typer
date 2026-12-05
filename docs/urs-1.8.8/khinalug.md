# Chinalugisch (kjj), Kyrillisch nach Alxas (1991)

Stand: 2026-12-02. Status: Entwurf. Issue #126 (Meilenstein 1.8.8). Vorläufig nur die kyrillische Variante.

## Auftrag und Ist-Stand

Auftrag des Nutzers (2026-12-02): zuerst „Wir verwenden das Alphabet von Dešeriev. Beschlossen“, danach ersetzt durch die Omniglot-Abbildung („Dieses Alphabet gilt als Grundlage.“) und die Tabelle der ru-Wikipedia („Deine neue Grundlage fürs Alphabet“, Abschnitt „Таблица соответствия кириллицы и латинографических вариантов алфавита“). Gelesen am 2026-12-02: `src/33a-cyrillic-v65.js` (Blob `63ee41d`); dort gibt es bereits `kjj` („Chinalugisch (Kyrillisch)“). Die Ergänzung ist ein Umbau dieses Schemas. Nicht gelesen: übriger Code, Tests, Hilfeseiten.

## Alphabet (51 Buchstaben)

А, Аь, Б, В, Г, Гг, Гъ, Гь, ГӀ, Д, Дж, Е, Ж, З, И, Й, К, Кк, Къ, Кь, КӀ, Л, М, Н, О, Оь, П, Пп, ПӀ, Р, С, Т, Тт, ТӀ, У, Уь, Ф, Х, Хъ, Хь, ХӀ, Ц, Цц, ЦӀ, Ч, Чч, ЧӀ, Ш, Ъ, Ы, Э. Die Omniglot-Abbildung zeigt dieselben 51 Buchstaben (Ш in einer Zusatzzeile). Nicht dazu gehören: Ә, Nasalvokale, Labialisierungen mit в, Дз, Кх, Кхкх, КьӀ, ТӀтӀ, Лъ, Ӏ allein, Ӏъ (stehen nur in der 74er-Liste der Wikipedia en, vermutlich Dešeriev 1959) sowie die Zusatzzeile der Abbildung (дж = dz, г̂, ж, лъ, лӀ).

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| K0 | Welches kyrillische Alphabet? | Alxas 1991, 51 Buchstaben (ru-Wikipedia, Tabelle; Omniglot-Abbildung). Ersetzt Dešeriev | bestätigt | 2026-12-02 |
| K1 | Was geschieht mit yo, yu, ya (Ё, Ю, Я)? | Sie entfallen (Antwort des Nutzers: „ja, sie sollen entfallen“); stehen auch nicht im Alphabet | bestätigt | 2026-12-02 |
| K2 | Nasalvokale | entfallen, nicht im Alphabet (frühere Entscheidung zu `a~` und `ã` ist damit gegenstandslos) | bestätigt (Nutzer: „K2, k4, k3 und b1 bestätigt.“) | 2026-12-02 |
| K3 | Аь und Ә | `ae`/`ä` → аь, `ə` → аь (Latein ə steht in 2007 und 2013 für Аь); ә entfällt; oe/ö → оь, ue/ü → уь | bestätigt (Nutzer: „K2, k4, k3 und b1 bestätigt.“) | 2026-12-02 |
| K4 | Nasalformen von Аь, Оь, Уь | entfällt mit K2 | bestätigt (Nutzer: „K2, k4, k3 und b1 bestätigt.“) | 2026-12-02 |
| K5 | Taste `'` | bleibt als ь erhalten und gilt zusätzlich in Konsonantenkombinationen; Einzelheiten bei den Konsonanten | bestätigt (Einzelheiten offen) | 2026-12-02 |
| B1 | Einzelnes Ӏ in „СаьӀаьлаьтир“ (Beispieltext) | Antwort des Nutzers: B, also „Саьгӏаьлаьтир“ (г ergänzt, ʕ nach Alxas). Das г ist geraten, Bedeutung des Wortes ungeklärt | bestätigt (Nutzer: „K2, k4, k3 und b1 bestätigt.“) | 2026-12-02 |
| B2 | Codepoint der Palochka | verschoben nach Version 1.8.5 (Nutzer: „B2 in Version 1.8.5“); Entscheidung in `docs/urs-1.8.8/palochka.md` | verschoben | 2026-12-02 |

## Entscheidungen Tasten

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| T1 | Taste `h` | → гь (Nutzer: „1 Ja.“; Lesart: гь statt х) | bestätigt | 2026-12-02 |
| T2 | Tasten `w` und `v` | beide → в (Nutzer: „2 ja. Zusätzlich auch v“) | bestätigt | 2026-12-02 |
| T3 | `shch`, `sch` (Щ) | entfallen (Nutzer: „3 ja, entfällt“) | bestätigt | 2026-12-02 |
| T4 | `ye`, `je` | gestrichen; е wird als `e` eingegeben (Nutzer: „4 streichen. е wird als e eingegeben.“); `jo`, `ju`, `ja` bleiben | bestätigt | 2026-12-02 |
| T5 | `c` und `ts` | beide → ц (Nutzer: „5 ja, beides behalten.“) | bestätigt | 2026-12-02 |
| T6 | `kh`, `dz`, `lq` | entfallen, nicht im Alphabet; „Кхунакхенд“ wird als `kx` getippt (Nutzer: „Frage 3 bestätigt.“) | bestätigt | 2026-12-02 |
| T7 | Kollisionen durch `h` → гь | Digraphen (`sh`, `ch`, `zh`, `gh`) haben Vorrang; Folgen wie с + гь sind nicht tippbar; Hinweis in NOTES (Nutzer: „Frage 2 a“) | bestätigt | 2026-12-02 |
| T8 | Fortis (кк, пп, тт, цц, чч, гг) | doppeltes Tippen (`kk`, `pp`, `tt`, `cc`, `gg`, `chch`) und zusätzlich `ç` → ч, `çç` → чч (Nutzer: „frage 1 b“; Lesart: A plus ç); `gh` bleibt гъ | bestätigt | 2026-12-02 |
| T9 | Weitere Sonderzeichen | `ş` → ш und `ı` → ы zusätzlich zu `sh` und `y` (Nutzer: „Ja. Machen wir so.“) | bestätigt | 2026-12-02 |
| T10 | Ejektive (кӏ, пӏ, тӏ, цӏ, чӏ) | mit `'` hinter dem Konsonanten tippen (Nutzer: „Weiterhin will ich dass ejektive mit ' getippt werden.“); konkretisiert K5. Folge: `k'` ergibt кӏ, nicht кь; кь, хь und гь werden über `kj`, `xj` und `h` getippt | bestätigt (Prinzip), Einzelheiten offen | 2026-12-02 |
| T11 | Tasten für гӏ und хӏ; Alias `\|` | гӏ über `g'`, `g\|` und `ʕ`; хӏ über `x'`, `x\|` und `hh`; `ʕ` und `hh` (Latein 2007) gelten zusätzlich (Nutzer: „Ja, nimm ʕ und hh als T11 auf“). `\|` bleibt neben `'` für alle Ejektive gültig (Nutzer: „1 beide Varianten sollen verfügbar sein. (Entschieden)“; Lesart: beide = `'` und `\|`) | bestätigt | 2026-12-02 |
| T12 | Taste `'` und Kürzel (Frage 5) | `'` ergibt kein ь mehr (ersetzt K5, Satz „bleibt als ь erhalten“); es gilt nur als Ejektiv-Zeichen nach k, p, t, c, ts, ch, g, x (T10, T11), sonst unbelegt. аь, оь, уь nur über `ä`, `ö`, `ü` und `ae`, `oe`, `ue` (Nutzer: „аь, оь, уь sollen nur ä ö ü und ae oe ue sein. Bestätigt.“); `a'`, `o'`, `u'` entfallen. кь, гь, хь über `kj`, `h`, `xj`. Kürzel `gh`, `q`, `kj`, `xq`, `xj` und `"` → ъ bleiben (Nutzer: „B“; Lesart: die Kürzel bleiben) | bestätigt | 2026-12-02 |

## Beispieltext (Entwurf, nicht im Issue geändert)

Umsetzung des Textes aus #126 (Omniglot, Dešeriev 1959): Ӏ (U+04C0) → ӏ (U+04CF) an allen 17 Stellen, ә → аь (5-mal), а̃ → а (1-mal), „СаьӀаьлаьтир“ → „Саьгӏаьлаьтир“. Ergebnis:

Каьтиш-миси сомаь/свамаь. Даь сва Азарбайджан Республикаь Кхунакхенд райнур йарлашмышкъижмаь (аттажмаь). Са Каьтиш/Каьтш свор даьнаь ахала/ахӏала йашамышквармаь. Каьтиш ахӏалы хӏинаь джыьраь мицӏ аттидамаь. Азыраь йоз пани къан йикӏи уьста мамар Каьтиш пшва пани ункӏыкъани кӏу цӏва аттижшаьмаь. Саьгӏаьлаьтир Каьтиш пани кӏынакъан йикӏ цӏва йикӏи пан джанашкилли аттыдурмаь. Вацни хъаьдмийни Каьтиш фаткквуйаь (йахйаь) джуьраь райондурур йашамышккуису пхидурмаь. Каьтш сва чинаь маьдаь гус даьрйа хӏакъилли (даьрйа хӏаькъалли) кӏу азыраь пшва пан маьтраь (маьтрий) хӏуьндуьр джигаь йаьрлаьшмышкъижмаь.

Nicht geändert, offen: „джыьраь“ (ыь ist in keinem der Alphabete ein Buchstabe, vermutlich джуьраь), „Кхунакхенд“ (кх als К + Х).

## Quellen und Lesestand

- ru-Wikipedia, Хиналугский язык (https://ru.wikipedia.org/wiki/Хиналугский_язык): vollständig, mit Tabelle der Kyrillisch-Latein-Entsprechungen (2007 und 2013) und IPA.
- Omniglot, Khinalug (https://www.omniglot.com/writing/khinalug.htm): Text vollständig; Abbildung des Alphabets vom Nutzer geliefert und gelesen.
- Wikipedia en, Khinalug language: vollständig; 74er-Liste (Dešeriev vermutet).
- Wikipedia de, Chinalugische Sprache: vollständig, ohne Alphabet.
- Starling, Swadesh-Listen (https://starlingdb.org/new100/kjj.pdf): vollständig; Zuordnung Schreibung zu Laut.
- Wikipedia en, Palochka; Unicode-Eintrag U+04C0: Suchausschnitt.
- Linguistisches Enzyklopädisches Wörterbuch, Хиналугский язык: Suchausschnitt.
- Evertype (khinalug.pdf): nur Ausschnitt, Zeichensatz kaputt.
- Kibrik et al. 1972, Kibrik 1994, Dešeriev 1959, Ganieva 2002: nicht gelesen.

## Offene Punkte

- Tasten: allgemeine Tasten, Fortis, Ejektive, Pharyngale, `'` und Kürzel entschieden (T1 bis T12); offen sind die Trefferpriorität der Engine (nicht gelesen) und das Verhalten von `'` an unbelegten Stellen (Annahme: bleibt als Zeichen `'` stehen).
- Beispieltext: „джыьраь“, „Кхунакхенд“; Änderung im Issue #126 nur auf ausdrücklichen Auftrag.
- B2 (Palochka-Codepoint, Groß-/Kleinschreibung): siehe `docs/urs-1.8.8/palochka.md` (Version 1.8.5, Issue #170).
- Beispiele (EXAMPLES, NOTES) für kjj anpassen.
