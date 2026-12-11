# Tschetschenisch (Neufassung)

Datum: 2026-12-03. Status: Entwurf. Issue: #197 (arabische Schrift).

Zeichenliste: tschetschenisch-zeichenliste.md. Fragen: tschetschenisch-fragen.md.

Grundlage: die vom Nutzer gelieferte Wikipedia-Tabelle (Chechen alphabet, Abschnitt Alphabet). Eingabe erfolgt über das Schema Latein 1992–2000 (Nutzer 2026-12-03). Die frühere Fassung dieser Datei (Gruppen 1 bis 4, Entscheidungen T3 bis T8, Commit 3560ec5421c9424e6c1a91c1328a3bacea292aaa) entfällt.

Gelesen am 2026-12-03: Die bisherige Umsetzung ist die Zeile `ce` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) mit der Basis aus `src/00-cyrillic-basis.js` (Blob-SHA 6a823454719f59f229253b80f2875d79511f47bf). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Registrierung, Hilfeseiten, README.md, NOTICE.md.

## Stand

Stand 2026-12-03: Die Entscheidungen T1 bis T17 sind getroffen. Offen: die Eingabe- und Ausgabelogik der arabischen Schrift im Typer (Zuordnung der übrigen Buchstaben, Doppelbuchstaben, Zeichen wie ر̤) und die Prüfung gegen `engine.js`. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| T1 | Wird die arabische Schrift für Tschetschenisch aufgenommen? | Ja, zusätzlich zur kyrillischen Schrift | bestätigt (Nutzer 2026-12-03, Issue #197) |
| T2 | Welches Schema gilt für die Eingabe? | Latein 1992–2000 nach der Wikipedia-Tabelle | bestätigt (Nutzer 2026-12-03) |
| T3 | Welche arabische Variante? | Die Spalte "Arabisch 1922–1925" der Wikipedia-Tabelle | Grundlage (Nutzer 2026-12-03) |
| T4 | Wie werden Buchstaben mit Diakritika ohne Sondertasten eingegeben? | Jeder Buchstabe mit Diakritikon bekommt einen ASCII-Ersatz: `ae` für Ä, `gh` für Ġ, `zh` für Ƶ, `q'` für Q̇, `c'` für Ċ, `ch` für Ç, `ch'` für Ç̇, `sh` für Ş, `shch` für Şç, `xh` für Ẋ, `oe` und `ue` für Ö und Ü, `ueoe` für Üö, `yae_` und `yue_` für Yä und Yü. Die Zeichen mit Diakritika selbst bleiben als Eingabe möglich (Ausnahme T10). Folgen, die mit einem Ersatz verwechselt werden können, trennt `\` | bestätigt (Nutzer 2026-12-03) |
| T5 | Е und Э haben beide E e. Was ergibt `e`? | `e` ergibt Э am Wortanfang, nach einem Vokal und nach einem Nicht-Buchstaben (Leerzeichen, Bindestrich, Satzzeichen). Nach einem Konsonanten, nach Й und nach Ъ oder Ь ergibt `e` Е. `ie` ergibt immer Е. `ye` ergibt й+е (T7). Quellen: Mott (Э am Wortanfang), Komen (Э am Silbenanfang, auch nach Vokal, Beispiel схьаэца; Е nach Konsonant und nach j). Die Quellen nennen keine ausdrückliche Regel für Э nach Vokal | bestätigt (Nutzer 2026-12-03) |
| T6 | И hat I i, Ы hat i. Was ergibt `i`? | `i` ergibt И. Ы bekommt `ı` (i ohne Punkt, U+0131). Ы kommt nur in Lehnwörtern vor | bestätigt (Nutzer 2026-12-03) |
| T7 | Y steht für Й. Wie werden й plus Vokal und die Buchstaben Е, Ё, Ю, Я, Яь, Юь geschrieben? | Die getrennte Form ist Standard: `ya`, `yu`, `yo`, `ye`, `yae`, `yue` (auch `yä`, `yü`) ergeben йа, йу, йо, йе, йаь, йуь. Я, Ю, Ё, Яь, Юь stehen über `ya_`, `yu_`, `yo_`, `yae_`, `yue_` (auch `yä_`, `yü_`), wie bei Gagausisch F2. Е bleibt über `e` (T5) und `ie`. `+` und `\` bleiben als Trenner möglich (trenner-plus.md, T2). Ersetzt die früheren Fassungen mit `\` und mit `+` als Trenner für й plus Vokal | bestätigt (Nutzer 2026-12-11) |
| T8 | Kh, Ph, Th, Ç, Ş, Ƶ, Ġ, Ẋ enden auf `h`. Wie wird Buchstabe plus ХӀ (`h`) getrennt? | `\` trennt: `k\h`, `p\h`, `t\h`, `c\h`, `s\h`, `z\h`, `g\h`, `x\h`. Р+ХӀ (`rh`) braucht keinen Trenner | bestätigt (Nutzer 2026-12-03) |
| T9 | Palochka und Ausgabe | Ӏ hat J j. Ausgabe: Standard Groß- und Kleinschreibung (Ӏ U+04C0, ӏ U+04CF), ein Dropdown (Variante) bietet "Nur groß" und "Nur klein" (K15 im Kabardinischen, `docs/urs-1.8.8/palochka.md` B3). Das Dropdown steht für alle Schriften mit Palochka bereit | bestätigt (Nutzer 2026-12-03; Zusatz Nutzer 2026-12-11; geändert Nutzer 2026-12-12) |
| T10 | Ə ə (bei А) und Ŋ ŋ (bei Н) | Nicht eingebbar. `a` und `n` genügen. Beide Zeichen stehen nur in der Spalte "Latein" als Quellenangabe | bestätigt (Nutzer 2026-12-03) |
| T11 | Eingabe für Ejektive, Ь und Ъ | Ejektive bleiben `q'`, `c'`, `ch'`. Ь ist `` ` `` (Backtick), Ъ ist ``` `` ``` (doppelter Backtick) | bestätigt (Nutzer 2026-12-03) |
| T12 | Werden Юь und Яь aufgenommen? | Ja, mit dem Hinweis: Seit der Rechtschreibreform 2022 werden ю, я, юь, яь in einheimischen Wörtern durch йу, йа, йуь, йаь ersetzt (ru.wikipedia; die Quellen widersprechen sich teilweise, siehe Quellen) | bestätigt (Nutzer 2026-12-03) |
| T13 | Weitere Trenner und Sonderfolgen | `\` trennt: `a\e`, `o\e`, `u\e`, `u\o`, `i\e`, `ue\oe` (auch `ü\ö`), `sh\ch`. Nach T5 ergeben `a\e`, `o\e`, `u\e`, `i\e` die Folgen а+э, о+э, у+э, и+э, weil `e` nach Vokal Э ist. Sonderfälle: `qq` ergibt ккх, `qq'` ergibt ккъ | bestätigt (Nutzer 2026-12-03) |
| T14 | Wie werden die arabischen Vokale nach Position geschrieben? | Nach der Positionstabelle der Wikipedia-Quelle: am Wortanfang die Anlautform mit Alif-Träger, sonst die Form für Mitte und Ende (Tabelle in tschetschenisch-zeichenliste.md). Die Madda-Varianten bei А in Mitte und Ende entfallen | bestätigt (Nutzer 2026-12-03) |
| T15 | Was geschieht mit Щ, Ы und Ь im arabischen Modus? | Sie haben keine arabische Form und werden nicht konvertiert. Die Eingabe bleibt als Latein-Zeichen stehen | bestätigt (Nutzer 2026-12-03) |
| T16 | Welche arabischen Formen gelten, wenn die Quellen abweichen? | Die Vorlage (Vergleichstabelle der Wikipedia). Gleiche Formen bei verschiedenen Buchstaben (П und Ф, У und Уь, О und Оь, Ю und Юь, Я und Яь) bleiben so. Die Abweichungen stehen im Abschnitt "Abweichungen der arabischen Quellen" in tschetschenisch-zeichenliste.md | bestätigt (Nutzer 2026-12-03) |
| T17 | Wie wird и+й eingegeben? | `ii` ergibt ий (Buchstabenfolge Ий). `iy` bleibt gleichwertig. Bei `iii` gilt die Zuordnung von links: `ii` plus `i` ergibt ийи | bestätigt (Nutzer 2026-12-11); `iii` Annahme |

## Quellen

- Wikipedia (en): https://en.wikipedia.org/wiki/Chechen_language (Vergleichstabelle, Positionstabelle, 41-Buchstaben-Tabelle)
- Wikipedia (ru): https://ru.wikipedia.org/wiki/Чеченский_язык (Ы, Щ, Ё, Ф nur in Lehnwörtern); Rechtschreibreform 2022 und arabische Tabelle: https://ru.ruwiki.ru/wiki/Чеченская_письменность
- Omniglot: https://omniglot.com/writing/chechen.htm (arabische Tabelle nur als Bild)
- BGN/PCGN-Tabelle (Anmerkungen zu Ə, Ŋ, q̇): https://assets.publishing.service.gov.uk/media/65b78e360c75e30012d8019c/TABLE_OF_CORRESPONDENCES_FOR_CHECHEN.pdf
- Komen, Chechen orthography (Э am Silbenanfang): https://cls.ru.nl/staff/ekomen/doc/2007_CheOrthography-Komen.pdf
- Mott, Selbstlernbuch (Э am Wortanfang): https://theswissbay.ch/pdf/Books/Linguistics/Mega%20linguistics%20pack/Caucasian/
- Wiktionary, Chechen transliteration (ʲ für Ь): https://en.wiktionary.org/wiki/Wiktionary:Chechen_transliteration
- Unicode-Antrag L2/11-277 (arabische Zeichen für Tschetschenisch, Fibel von 1925): http://www.unicode.org/L2/L2011/11277-adyghe-chechen.pdf
- Fibel von 1925 (Scan, nicht gelesen): https://commons.wikimedia.org/wiki/File:Chechen_alphabet-1925.png und https://archive.org/details/chechen-abat
- Čentieva 1958, Geschichte der tschetscheno-inguschischen Schrift (nur über Ruwiki und en.wikipedia, nicht selbst gelesen)
- Fandom: https://languages.fandom.com/wiki/Chechen (nicht abrufbar, nicht gelesen)
- Wikipedia (de): Link nicht geprüft, noch einzufügen.
