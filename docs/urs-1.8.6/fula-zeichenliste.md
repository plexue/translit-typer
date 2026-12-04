# Fula: Zeichenliste Adlam und Ajami (Version 1.8.6)

Stand: 04.12.2026. Status: Entwurf. Die Eingabe der Adlam-Buchstaben Nr. 1 bis 34, der Adlam-Diakritika (ohne Konsonantenmodifikator), der Ziffern und der Satzzeichen (ohne Komma, Semikolon und Tatweel) ist am 2026-12-04 bestätigt; die Arabisch-Spalten und der Konsonantenmodifikator sind noch Entwurf. Grundlage: Wikipedia-Tabelle [Adlam script](https://en.wikipedia.org/wiki/Adlam_script) (Spalten Capital, Minuscule, Latin, Arabic, Letter name, IPA), Issue #210. Ergänzt: Codepoints und Unicode-Namen, geprüft mit Python `unicodedata`. Ergänzend gelesen: [Wikipedia Fula language](https://en.wikipedia.org/wiki/Fula_language), [Omniglot Fula](https://omniglot.com/writing/fula.htm), [r12a Adlam/Fula](https://r12a.github.io/scripts/adlm/fuf.html), [Library of Congress, Fula in Adlam](https://www.loc.gov/catdir/cpso/romanization/romguide/ADLaM-rev2022.pdf). Nur als Suchauszug gelesen (Nyondal): [adlam.org Learn](https://adlam.org/learn/?lang=en), [Adlam Alphabet Learning Guide](https://tabalde.com/wp-content/uploads/2021/04/ADLAM-ALPHABET-LEARNING-GUIDE.pdf). Nicht gelesen: Omniglot Adlam, languages.fandom.com, eurphon.info. Ziel: zwei Eingabeschemata, Adlam und Fula-Ajami. Die Eingabe der übrigen Tabellen ist offen und wird im Gespräch in Sechsergruppen gefüllt.

## Buchstaben (Adlam und Arabisch)

Adlam wird von rechts nach links geschrieben und hat Groß- und Kleinbuchstaben. Nr. 1 bis 28 sind die Basisbuchstaben, Nr. 29 bis 34 stehen bei Wikipedia als Zusatz für andere Sprachen und Lehnwörter.

### Eingaberegeln (bestätigt 2026-12-04)

- Der lateinische Kleinbuchstabe ergibt den kleinen Adlam-Buchstaben, der Großbuchstabe den großen. Bei Digraphen wird der erste Buchstabe groß geschrieben (`Bh`).
- Aliase: die Form mit Apostroph (`b'`) und die Direkteingabe des Zeichens mit einem passenden Tastaturlayout.
- Kollisionen bei Digraphen löst der Trenner `+` oder der Backslash (`b+h`), global; siehe `docs/urs-allgemein/trenner-plus.md`. Das Zusammenspiel mit dem N'Ko-Präfix `+` ist offen (#212). Die N'Ko-Konventionen gelten nicht für Adlam; N'Ko wird separat überarbeitet.
- Arabisch: Orientierung an den anderen arabischen Schemata im Repository (nicht gelesen).
- Nicht entschieden: Ob bei Digraphen auch `GB`, `KP` und `SH` den Großbuchstaben ergeben.

| Nr. | Groß | Klein | Codepoints (Groß / Klein) | Unicode-Name | Latein | Arabisch | Arabisch Codepoint | Buchstabenname | IPA | Eingabe | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 𞤀 | 𞤢 | U+1E900 / U+1E922 | ALIF | a | عَ / اَ / ا | Sequenz | a | /a/ | `a` / `A`; `aa` ergibt 𞤢𞥄 (Details bei Diakritika) | bestätigt (Adlam, 2026-12-04) |
| 2 | 𞤁 | 𞤣 | U+1E901 / U+1E923 | DAALI | d | د | U+062F | da | /d/ | `d` / `D` | bestätigt (Adlam, 2026-12-04) |
| 3 | 𞤂 | 𞤤 | U+1E902 / U+1E924 | LAAM | l | ل | U+0644 | la | /l/ | `l` / `L` | bestätigt (Adlam, 2026-12-04) |
| 4 | 𞤃 | 𞤥 | U+1E903 / U+1E925 | MIIM | m | م | U+0645 | ma | /m/ | `m` / `M` | bestätigt (Adlam, 2026-12-04) |
| 5 | 𞤄 | 𞤦 | U+1E904 / U+1E926 | BA | b | ب | U+0628 | ba | /b/ | `b` / `B` | bestätigt (Adlam, 2026-12-04) |
| 6 | 𞤅 | 𞤧 | U+1E905 / U+1E927 | SINNYIIYHE | s | س | U+0633 | sa | /s/ | `s` / `S` | bestätigt (Adlam, 2026-12-04) |
| 7 | 𞤆 | 𞤨 | U+1E906 / U+1E928 | PE | p | ݒ | U+0752 | pa | /p/ | `p` / `P` | bestätigt (Adlam, 2026-12-04) |
| 8 | 𞤇 | 𞤩 | U+1E907 / U+1E929 | BHE | ɓ (bh) | ࢠ | U+08A0 | bha | /ɓ/ | `bh` / `Bh`; Alias `b'` / `B'`, direkt ɓ / Ɓ | bestätigt (Adlam, 2026-12-04) |
| 9 | 𞤈 | 𞤪 | U+1E908 / U+1E92A | RA | r | ر | U+0631 | ra | /r/ oder /ɾ/ | `r` / `R` | bestätigt (Adlam, 2026-12-04) |
| 10 | 𞤉 | 𞤫 | U+1E909 / U+1E92B | E | e | عٜ / اࣹ | Sequenz | è | /e/ | `e` / `E` | bestätigt (Adlam, 2026-12-04) |
| 11 | 𞤊 | 𞤬 | U+1E90A / U+1E92C | FA | f | ڢ | U+06A2 | fa | /f/ | `f` / `F` | bestätigt (Adlam, 2026-12-04) |
| 12 | 𞤋 | 𞤭 | U+1E90B / U+1E92D | I | i | عِ / اِ | Sequenz | i | /i/ | `i` / `I` | bestätigt (Adlam, 2026-12-04) |
| 13 | 𞤌 | 𞤮 | U+1E90C / U+1E92E | O | o | عࣾ / اࣷ | Sequenz | ö | /ɔ/ | `o` / `O` | bestätigt (Adlam, 2026-12-04); Arabisch offen |
| 14 | 𞤍 | 𞤯 | U+1E90D / U+1E92F | DHA | ɗ (dh) | ط | U+0637 | dha | /ɗ/ | `dh` / `Dh`; Alias `d'` / `D'`, direkt ɗ / Ɗ | bestätigt (Adlam, 2026-12-04) |
| 15 | 𞤎 | 𞤰 | U+1E90E / U+1E930 | YHE | ƴ (yh) | ڃ | U+0683 | yha | /ˀj/ oder /jˤ/ | `yh` / `Yh`; Alias `y'` / `Y'`, direkt ƴ / Ƴ | bestätigt (Adlam, 2026-12-04) |
| 16 | 𞤏 | 𞤱 | U+1E90F / U+1E931 | WAW | w | و | U+0648 | wâ | /w/ | `w` / `W` | bestätigt (Adlam, 2026-12-04) |
| 17 | 𞤐 | 𞤲 | U+1E910 / U+1E932 | NUN | n, silbenfinaler Nasal | ن | U+0646 | na | /n/ | `n` / `N` | bestätigt (Adlam, 2026-12-04) |
| 18 | 𞤑 | 𞤳 | U+1E911 / U+1E933 | KAF | k | ک | U+06A9 | ka | /k/ | `k` / `K` | bestätigt (Adlam, 2026-12-04) |
| 19 | 𞤒 | 𞤴 | U+1E912 / U+1E934 | YA | y | ي | U+064A | ya | /j/ | `y` / `Y` | bestätigt (Adlam, 2026-12-04) |
| 20 | 𞤓 | 𞤵 | U+1E913 / U+1E935 | U | u | عُ / اࣷ | Sequenz | ou | /u/ | `u` / `U` | bestätigt (Adlam, 2026-12-04); Arabisch offen |
| 21 | 𞤔 | 𞤶 | U+1E914 / U+1E936 | JIIM | j | ج | U+062C | dja | /dʒ/ | `j` / `J` | bestätigt (Adlam, 2026-12-04) |
| 22 | 𞤕 | 𞤷 | U+1E915 / U+1E937 | CHI | c | ݖ | U+0756 | tcha | /tʃ/ | `c` / `C` | bestätigt (Adlam, 2026-12-04) |
| 23 | 𞤖 | 𞤸 | U+1E916 / U+1E938 | HA | h | ه | U+0647 | ha | /h/ | `h` / `H` | bestätigt (Adlam, 2026-12-04) |
| 24 | 𞤗 | 𞤹 | U+1E917 / U+1E939 | QAAF | ɠ (q) | ق | U+0642 | gha | /q/ | `q` / `Q`; Alias `g'` / `G'`, direkt ɠ / Ɠ | bestätigt (Adlam, 2026-12-04); ɠ zu /q/ Annahme, später erneut recherchieren |
| 25 | 𞤘 | 𞤺 | U+1E918 / U+1E93A | GA | g | گ | U+06AF | ga | /ɡ/ | `g` / `G` | bestätigt (Adlam, 2026-12-04) |
| 26 | 𞤙 | 𞤻 | U+1E919 / U+1E93B | NYA | ñ (ny) | ݧ | U+0767 | gna | /ɲ/ | `ny` / `Ny`; direkt ñ / Ñ, Alias ɲ / Ɲ | bestätigt (Adlam, 2026-12-04) |
| 27 | 𞤚 | 𞤼 | U+1E91A / U+1E93C | TU | t | ت | U+062A | ta | /t/ | `t` / `T` | bestätigt (Adlam, 2026-12-04) |
| 28 | 𞤛 | 𞤽 | U+1E91B / U+1E93D | NHA | ŋ (nh) | ݝ | U+075D | nha | /ŋ/ | `nh` / `Nh`; direkt ŋ / Ŋ | bestätigt (Adlam, 2026-12-04) |
| 29 | 𞤜 | 𞤾 | U+1E91C / U+1E93E | VA | v | (keine Angabe) | – | va | /v/ | `v` / `V` | bestätigt (Adlam, 2026-12-04) |
| 30 | 𞤝 | 𞤿 | U+1E91D / U+1E93F | KHA | x (kh) | خ | U+062E | kha | /x/ | `kh` / `Kh`; gleichwertig `x` / `X` | bestätigt (Adlam, 2026-12-04) |
| 31 | 𞤞 | 𞥀 | U+1E91E / U+1E940 | GBE | ɡb | گب | U+06AF U+0628 | gbe | /ɡ͡b/ | `gb` / `Gb` | bestätigt (Adlam, 2026-12-04) |
| 32 | 𞤟 | 𞥁 | U+1E91F / U+1E941 | ZAL | z | ز | U+0632 | zal | /z/ | `z` / `Z` | bestätigt (Adlam, 2026-12-04) |
| 33 | 𞤠 | 𞥂 | U+1E920 / U+1E942 | KPO | kp | کݒ | U+06A9 U+0752 | kpo | /k͡p/ | `kp` / `Kp` | bestätigt (Adlam, 2026-12-04) |
| 34 | 𞤡 | 𞥃 | U+1E921 / U+1E943 | SHA | sh | ش | U+0634 | sha | /ʃ/ | `sh` / `Sh` | bestätigt (Adlam, 2026-12-04) |

## Zeichen (Diakritika, Adlam)

### Eingaberegeln Diakritika (bestätigt 2026-12-04)

- Länge: `aa` ergibt ◌𞥄 (Alif-Längenzeichen), `ee`, `ii`, `oo`, `uu` ergeben ◌𞥅. Der doppelte Vokal ergibt das Längenzeichen.
- Hamza: `''` (zwei Apostrophe) nach dem Konsonanten ergibt ◌𞥇.
- Gemination: Ein doppelter Konsonant ergibt das Geminationszeichen ◌𞥆 (`kk`). Der Trenner unterbindet das (`k+k` ergibt zwei Buchstaben ohne Zeichen). Von links wird paarweise zusammengefasst (`kkk` ergibt 𞤳𞥆 und dann 𞤳). `Kk` und `KK` ergeben den Großbuchstaben mit Zeichen; `kK` entspricht `kk`.
- Gemination bei Digraph-Buchstaben: `ggb`, `kkp`, `ssh`, `kkh` sind der geminierte Digraph (Schreibung der Library of Congress). Die andere Lesart bekommt den Trenner (`ss+h`).
- Gemination vor Pränasal: `nnd` ergibt 𞤲𞤣, ohne Geminationszeichen. Analog `mmb` ergibt 𞤲𞤦, `nnj` ergibt 𞤲𞤶, `nng` ergibt 𞤲𞤺. Die Folge n plus Pränasal wird `n+nd` eingegeben und ergibt 𞤲𞤲𞤣.
- Modifizierte Konsonanten: Die Gemination steht als U+1E949, die Nukta wandert unter den Buchstaben (Arabisch-Teil, Details dort).
- Nukta bei e und o: `e^` und `o^` (Alias ê und ô). Lange Formen: der lange Grundvokal zuerst, der Modifier danach (`ee^`, `oo^`). Intern steht die Nukta vor dem Längenzeichen.
- Pränasale (Nyondal U+1E94B): `nd`, `mb`, `nj`, `ng` ergeben 𞤲 und den Konsonanten. Das Nyondal steht nur direkt nach einem kurzen Vokal (𞤸𞤭𞤲𞥋𞤣𞤵). Es entfällt am Wortanfang, nach einem Konsonanten (auch nach n) und nach einem langen Vokal. `n+d` ergibt nach kurzem Vokal 𞤲𞤣 ohne Nyondal. Kein eigenes Kürzel für U+1E94B.

| Zeichen | Codepoint | Unicode-Name | Funktion laut Wikipedia | Eingabe | Status |
|---|---|---|---|---|---|
| ◌𞥄 | U+1E944 | ADLAM ALIF LENGTHENER | langes ā; über a oder über einem Konsonanten (dann entfällt das Alif) | `aa` | bestätigt (2026-12-04) |
| ◌𞥅 | U+1E945 | ADLAM VOWEL LENGTHENER | langer Vokal (außer Alif) | `ee`, `ii`, `oo`, `uu` | bestätigt (2026-12-04) |
| ◌𞥆 | U+1E946 | ADLAM GEMINATION MARK | langer Konsonant (Gemination) | doppelter Konsonant (`kk`); Trenner unterbindet | bestätigt (2026-12-04) |
| ◌𞥇 | U+1E947 | ADLAM HAMZA | Glottisverschluss zwischen Konsonant und folgendem Vokal | `''` | bestätigt (2026-12-04) |
| ◌𞥈 | U+1E948 | ADLAM CONSONANT MODIFIER | Konsonantenmodifikator (arabische Zusatzkonsonanten, siehe unten) | Arabisch-Teil | Entwurf; Verschiebung bestätigt (2026-12-04) |
| ◌𞥉 | U+1E949 | ADLAM GEMINATE CONSONANT MODIFIER | langer modifizierter Konsonant | Arabisch-Teil; Gemination als U+1E949 | Entwurf; Regel bestätigt (2026-12-04) |
| ◌𞥊 | U+1E94A | ADLAM NUKTA | Punkt (siehe unten) | `^` bei e und o; Alias ê, ô | bestätigt für e und o (2026-12-04); bei ث und ز Arabisch-Teil |
| 𞥋 | U+1E94B | ADLAM NASALIZATION MARK | zwischen n und einem weiteren Konsonanten: pränasalierter Konsonant | Regel Pränasale (siehe oben), kein eigenes Kürzel | bestätigt (2026-12-04) |

Wikipedia führt U+1E94B in der Diakritika-Tabelle als Zeichen zwischen n und Konsonant. Der Unicode-Name lautet NASALIZATION MARK.

### Konsonantenmodifikator (U+1E948)

| Adlam | Arabisch | Eingabe | Status |
|---|---|---|---|
| 𞤧𞥈 | ص | offen | Entwurf; Eingabe im Arabisch-Teil |
| 𞤣𞥈 | ض | offen | Entwurf; Eingabe im Arabisch-Teil |
| 𞤼𞥈 | ط | offen | Entwurf; Eingabe im Arabisch-Teil |
| 𞤶𞥈 | ظ | offen | Entwurf; Eingabe im Arabisch-Teil |
| 𞤢𞥈 | ع | offen | Entwurf; Eingabe im Arabisch-Teil |
| 𞤺𞥈 | غ | offen | Entwurf; Eingabe im Arabisch-Teil |
| 𞤸𞥈 | ح | offen | Entwurf; Eingabe im Arabisch-Teil |

### Punkt / Nukta (U+1E94A)

Bedeutung bei e und o: Die Library of Congress (Romanisierung mit Ɛ, Ɛ̄, Ɔ, Ɔ̄) und r12a lesen 𞤫𞥊 als ɛ und 𞤮𞥊 als ɔ; die Formen sind selten. Wikipedia nennt das Gegenteil (e im Gegensatz zu è oder ɛ). Die IPA-Werte unten folgen der Library of Congress und r12a und sind Entwurf.

| Adlam | Entsprechung | IPA | Eingabe | Status |
|---|---|---|---|---|
| 𞤧𞥊 | Arabisch ث | /θ/ | offen (Arabisch-Teil) | Entwurf |
| 𞤶𞥊 | Arabisch ز | /z/ | offen (Arabisch-Teil) | Entwurf |
| 𞤫𞥊 | ɛ im Gegensatz zu e, Punkt oben | /ɛ/ | `e^`; Alias `ê` | Eingabe bestätigt (2026-12-04); IPA Entwurf |
| 𞤫𞥊𞥅 | langes ɛ, Punkt unten und Längenzeichen oben | /ɛː/ | `ee^` | Eingabe bestätigt (2026-12-04); IPA Entwurf |
| 𞤮𞥊 | ɔ im Gegensatz zu o | /ɔ/ | `o^`; Alias `ô` | Eingabe bestätigt (2026-12-04); IPA Entwurf |
| 𞤮𞥊𞥅 | langes ɔ, Punkt unten und Längenzeichen oben | /ɔː/ | `oo^` | Eingabe bestätigt (2026-12-04); IPA Entwurf |

## Ziffern (Adlam)

Eingaberegel (bestätigt 2026-12-04): Die Adlam-Ziffern stehen mit `#`-Präfix: `#0` bis `#9`. Ohne Präfix bleiben die ASCII-Ziffern. Zahlen werden von rechts nach links geschrieben, die höchste Stelle zuerst; als Tausendertrenner dient ein Leerzeichen, als Dezimaltrenner der Punkt (r12a). Das offene Issue #194 (`#`-Kennzeichnung der Zahlen) ist nicht gelesen und noch abzugleichen. IPA gibt es bei Ziffern nicht.

| Adlam | Codepoint | Unicode-Name | Ziffer | Eingabe | Status |
|---|---|---|---|---|---|
| 𞥐 | U+1E950 | ADLAM DIGIT ZERO | 0 | `#0` | bestätigt (2026-12-04) |
| 𞥑 | U+1E951 | ADLAM DIGIT ONE | 1 | `#1` | bestätigt (2026-12-04) |
| 𞥒 | U+1E952 | ADLAM DIGIT TWO | 2 | `#2` | bestätigt (2026-12-04) |
| 𞥓 | U+1E953 | ADLAM DIGIT THREE | 3 | `#3` | bestätigt (2026-12-04) |
| 𞥔 | U+1E954 | ADLAM DIGIT FOUR | 4 | `#4` | bestätigt (2026-12-04) |
| 𞥕 | U+1E955 | ADLAM DIGIT FIVE | 5 | `#5` | bestätigt (2026-12-04) |
| 𞥖 | U+1E956 | ADLAM DIGIT SIX | 6 | `#6` | bestätigt (2026-12-04) |
| 𞥗 | U+1E957 | ADLAM DIGIT SEVEN | 7 | `#7` | bestätigt (2026-12-04) |
| 𞥘 | U+1E958 | ADLAM DIGIT EIGHT | 8 | `#8` | bestätigt (2026-12-04) |
| 𞥙 | U+1E959 | ADLAM DIGIT NINE | 9 | `#9` | bestätigt (2026-12-04) |

## Satzzeichen (Adlam)

Eingaberegeln (bestätigt 2026-12-04): `?` und `!` direkt vor einem Buchstaben ergeben die Anfangsvariante (𞥟, 𞥞). In allen anderen Stellungen ergeben sie das Endzeichen (؟, `!`). Das automatische Setzen des Anfangszeichens ist nicht Teil dieser Regel und wird für Version 2.0.0 als Issue erfasst (noch nicht angelegt). Anführungszeichen sind nicht Teil des Schemas.

| Adlam | Codepoint | Unicode-Name | Latein | Eingabe | Status |
|---|---|---|---|---|---|
| ⹁ | U+2E41 | REVERSED COMMA | , | `,` | Entwurf |
| ⁏ | U+204F | REVERSED SEMICOLON | ; | `;` | Entwurf |
| 𞥟 | U+1E95F | ADLAM INITIAL QUESTION MARK | ¿ (Anfang der Frage; am Ende ؟ U+061F ARABIC QUESTION MARK) | `?` direkt vor einem Buchstaben; am Ende `?` ergibt ؟ | bestätigt (2026-12-04) |
| 𞥞 | U+1E95E | ADLAM INITIAL EXCLAMATION MARK | ¡ (Anfang des Ausrufs; am Ende ! U+0021) | `!` direkt vor einem Buchstaben; sonst `!` | bestätigt (2026-12-04) |
| ـ | U+0640 | ARABIC TATWEEL | Streckstrich (früher Blocksatz) | `_` | Entwurf (Annahme, nicht bestätigt) |

Punkt und Doppelpunkt stehen bei Wikipedia unverändert (`.` und `:`). Das Trennzeichen ist der Bindestrich. Es gibt einfache und doppelte Klammern; die Codepoints dazu sind nicht geprüft.

## Auffälligkeiten in der Quelle

- Die Arabisch-Spalte nennt für o (Nr. 13) und u (Nr. 20) beide Male `اࣷ` als zweite Variante. Das ist vermutlich ein Fehler in der Quelle und muss geprüft werden.
- Nr. 29 (v) hat bei Wikipedia keine Arabisch-Angabe.
- Nr. 24 (ɠ) ist bei Wikipedia ق mit /q/. Die Fula-Seite beschreibt ɠ als Laut nicht; Zuordnung Annahme.
- Omniglot nennt als Buchstaben nur für arabische Lehnwörter ه, ء, خ, ف, ق, ذ, z, ص, ض, ظ und ق (ق doppelt). Die Liste ist nicht mit der Adlam-Tabelle abgeglichen.
- Die Fula-Seite nennt 28 Adlam-Buchstaben (5 Vokale, 23 Konsonanten). Die Adlam-Seite und Unicode führen 34 Buchstabenpaare.
- Die Vokalzeilen der Arabisch-Spalte sind Sequenzen aus Alif oder Ajin mit Vokalzeichen. Ihre Codepoints sind noch nicht je Variante aufgelöst.

## Offen

- Komma und Semikolon: Alias für das arabische Komma ، (U+060C) und Semikolon ؛ (U+061B) nicht entschieden (Erklärung 2026-12-04); `_` für den Tatweel bestätigen. Konsonantenmodifikator und Nukta bei ث und ز im Arabisch-Teil.
- Automatisches Anfangszeichen für `?` und `!`: Issue für Version 2.0.0 noch nicht angelegt. Abgleich der `#`-Regel mit Issue #194.
- Eingabeschema Fula-Ajami; Orientierung an den anderen arabischen Schemata.
- Welche Zeichen nur zu Adlam und welche nur zu Ajami gehören; Ajami hat bei Wikipedia keine eigene Tabelle.
- Pular oder allgemeines Fula als Grundlage.
- Nr. 24 (ɠ): Zuordnung zu /q/ und Kürzel `q` später erneut recherchieren.
- Großschreibung bei Digraphen mit zwei Großbuchstaben (`GB`, `KP`, `SH`).
- Gemination der Buchstaben bh, dh, yh, ny, nh (`bhbh` oder anderes Kürzel) und Alias der langen Nukta-Formen sind nicht entschieden.
- IPA: Nukta-Vokale ɛ und ɔ nach Library of Congress und r12a, Wikipedia widerspricht. IPA der Basisbuchstaben Nr. 10 und 13 (Wikipedia /e/ und /ɔ/, r12a e~ɛ und o~ɔ) später prüfen.
- Quellen: Omniglot Adlam, languages.fandom.com, eurphon.info prüfen.
