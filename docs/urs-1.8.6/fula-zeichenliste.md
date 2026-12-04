# Fula: Zeichenliste Adlam und Ajami (Version 1.8.6)

Stand: 04.12.2026. Status: Entwurf. Die Eingabe der Adlam-Buchstaben Nr. 1 bis 34 ist am 2026-12-04 bestätigt; die Arabisch-Spalten, Diakritika, Ziffern und Satzzeichen sind noch Entwurf. Grundlage: Wikipedia-Tabelle [Adlam script](https://en.wikipedia.org/wiki/Adlam_script) (Spalten Capital, Minuscule, Latin, Arabic, Letter name, IPA), Issue #210. Ergänzt: Codepoints und Unicode-Namen, geprüft mit Python `unicodedata`. Ergänzend gelesen: [Wikipedia Fula language](https://en.wikipedia.org/wiki/Fula_language), [Omniglot Fula](https://omniglot.com/writing/fula.htm). Nicht gelesen: Omniglot Adlam, languages.fandom.com, eurphon.info, r12a. Ziel: zwei Eingabeschemata, Adlam und Fula-Ajami. Die Eingabe der übrigen Tabellen ist offen und wird im Gespräch in Sechsergruppen gefüllt.

## Buchstaben (Adlam und Arabisch)

Adlam wird von rechts nach links geschrieben und hat Groß- und Kleinbuchstaben. Nr. 1 bis 28 sind die Basisbuchstaben, Nr. 29 bis 34 stehen bei Wikipedia als Zusatz für andere Sprachen und Lehnwörter.

### Eingaberegeln (bestätigt 2026-12-04)

- Der lateinische Kleinbuchstabe ergibt den kleinen Adlam-Buchstaben, der Großbuchstabe den großen. Bei Digraphen wird der erste Buchstabe groß geschrieben (`Bh`).
- Aliase: die Form mit Apostroph (`b'`) und die Direkteingabe des Zeichens mit einem passenden Tastaturlayout.
- Kollisionen bei Digraphen löst der Trenner `+` oder der Backslash (`b+h`), global; siehe `docs/urs-allgemein/trenner-plus.md`. Das Zusammenspiel mit dem N'Ko-Präfix `+` ist offen (#212).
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

| Zeichen | Codepoint | Unicode-Name | Funktion laut Wikipedia | Eingabe | Status |
|---|---|---|---|---|---|
| ◌𞥄 | U+1E944 | ADLAM ALIF LENGTHENER | langes ā; über a oder über einem Konsonanten (dann entfällt das Alif) | offen | Entwurf |
| ◌𞥅 | U+1E945 | ADLAM VOWEL LENGTHENER | langer Vokal (außer Alif) | offen | Entwurf |
| ◌𞥆 | U+1E946 | ADLAM GEMINATION MARK | langer Konsonant (Gemination) | offen | Entwurf |
| ◌𞥇 | U+1E947 | ADLAM HAMZA | Glottisverschluss zwischen Konsonant und folgendem Vokal | offen | Entwurf |
| ◌𞥈 | U+1E948 | ADLAM CONSONANT MODIFIER | Konsonantenmodifikator (arabische Zusatzkonsonanten, siehe unten) | offen | Entwurf |
| ◌𞥉 | U+1E949 | ADLAM GEMINATE CONSONANT MODIFIER | langer modifizierter Konsonant | offen | Entwurf |
| ◌𞥊 | U+1E94A | ADLAM NUKTA | Punkt (siehe unten) | offen | Entwurf |
| 𞥋 | U+1E94B | ADLAM NASALIZATION MARK | zwischen n und einem weiteren Konsonanten: pränasalierter Konsonant | offen | Entwurf |

Wikipedia führt U+1E94B in der Diakritika-Tabelle als Zeichen zwischen n und Konsonant. Der Unicode-Name lautet NASALIZATION MARK.

### Konsonantenmodifikator (U+1E948)

| Adlam | Arabisch | Eingabe | Status |
|---|---|---|---|
| 𞤧𞥈 | ص | offen | Entwurf |
| 𞤣𞥈 | ض | offen | Entwurf |
| 𞤼𞥈 | ط | offen | Entwurf |
| 𞤶𞥈 | ظ | offen | Entwurf |
| 𞤢𞥈 | ع | offen | Entwurf |
| 𞤺𞥈 | غ | offen | Entwurf |
| 𞤸𞥈 | ح | offen | Entwurf |

### Punkt / Nukta (U+1E94A)

| Adlam | Entsprechung | Eingabe | Status |
|---|---|---|---|
| 𞤧𞥊 | Arabisch ث | offen | Entwurf |
| 𞤶𞥊 | Arabisch ز | offen | Entwurf |
| 𞤫𞥊 | e (im Gegensatz zu è oder ɛ), Punkt oben | offen | Entwurf |
| 𞤫𞥊𞥅 | langes e, Punkt unten und Längenzeichen oben | offen | Entwurf |
| 𞤮𞥊 | o (im Gegensatz zu ɔ) | offen | Entwurf |
| 𞤮𞥊𞥅 | langes o, Punkt unten und Längenzeichen oben | offen | Entwurf |

## Ziffern (Adlam)

| Adlam | Codepoint | Unicode-Name | Ziffer | Eingabe | Status |
|---|---|---|---|---|---|
| 𞥐 | U+1E950 | ADLAM DIGIT ZERO | 0 | offen | Entwurf |
| 𞥑 | U+1E951 | ADLAM DIGIT ONE | 1 | offen | Entwurf |
| 𞥒 | U+1E952 | ADLAM DIGIT TWO | 2 | offen | Entwurf |
| 𞥓 | U+1E953 | ADLAM DIGIT THREE | 3 | offen | Entwurf |
| 𞥔 | U+1E954 | ADLAM DIGIT FOUR | 4 | offen | Entwurf |
| 𞥕 | U+1E955 | ADLAM DIGIT FIVE | 5 | offen | Entwurf |
| 𞥖 | U+1E956 | ADLAM DIGIT SIX | 6 | offen | Entwurf |
| 𞥗 | U+1E957 | ADLAM DIGIT SEVEN | 7 | offen | Entwurf |
| 𞥘 | U+1E958 | ADLAM DIGIT EIGHT | 8 | offen | Entwurf |
| 𞥙 | U+1E959 | ADLAM DIGIT NINE | 9 | offen | Entwurf |

## Satzzeichen (Adlam)

| Adlam | Codepoint | Unicode-Name | Latein | Eingabe | Status |
|---|---|---|---|---|---|
| ⹁ | U+2E41 | REVERSED COMMA | , | offen | Entwurf |
| ⁏ | U+204F | REVERSED SEMICOLON | ; | offen | Entwurf |
| 𞥟 | U+1E95F | ADLAM INITIAL QUESTION MARK | ¿ (Anfang der Frage; am Ende ؟ U+061F ARABIC QUESTION MARK) | offen | Entwurf |
| 𞥞 | U+1E95E | ADLAM INITIAL EXCLAMATION MARK | ¡ (Anfang des Ausrufs; am Ende ! U+0021) | offen | Entwurf |

Punkt und Doppelpunkt stehen bei Wikipedia unverändert (`.` und `:`). Das Trennzeichen ist der Bindestrich. Es gibt einfache und doppelte Klammern; die Codepoints dazu sind nicht geprüft.

## Auffälligkeiten in der Quelle

- Die Arabisch-Spalte nennt für o (Nr. 13) und u (Nr. 20) beide Male `اࣷ` als zweite Variante. Das ist vermutlich ein Fehler in der Quelle und muss geprüft werden.
- Nr. 29 (v) hat bei Wikipedia keine Arabisch-Angabe.
- Nr. 24 (ɠ) ist bei Wikipedia ق mit /q/. Die Fula-Seite beschreibt ɠ als Laut nicht; Zuordnung Annahme.
- Omniglot nennt als Buchstaben nur für arabische Lehnwörter ه, ء, خ, ف, ق, ذ, z, ص, ض, ظ und ق (ق doppelt). Die Liste ist nicht mit der Adlam-Tabelle abgeglichen.
- Die Fula-Seite nennt 28 Adlam-Buchstaben (5 Vokale, 23 Konsonanten). Die Adlam-Seite und Unicode führen 34 Buchstabenpaare.
- Die Vokalzeilen der Arabisch-Spalte sind Sequenzen aus Alif oder Ajin mit Vokalzeichen. Ihre Codepoints sind noch nicht je Variante aufgelöst.

## Offen

- Eingabe der Adlam-Diakritika (einschließlich offener und geschlossener Vokale, o gegen ɔ und e gegen è), Ziffern und Satzzeichen.
- Eingabeschema Fula-Ajami; Orientierung an den anderen arabischen Schemata.
- Welche Zeichen nur zu Adlam und welche nur zu Ajami gehören; Ajami hat bei Wikipedia keine eigene Tabelle.
- Pular oder allgemeines Fula als Grundlage.
- Nr. 24 (ɠ): Zuordnung zu /q/ und Kürzel `q` später erneut recherchieren.
- Großschreibung bei Digraphen mit zwei Großbuchstaben (`GB`, `KP`, `SH`).
- Quellen: Omniglot Adlam, languages.fandom.com, eurphon.info, r12a prüfen.
