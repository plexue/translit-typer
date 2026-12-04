# Fula: Zeichenliste Adlam und Ajami (Version 1.8.6)

Stand: 04.12.2026. Status: Entwurf, nichts bestätigt. Grundlage: Wikipedia-Tabelle [Adlam script](https://en.wikipedia.org/wiki/Adlam_script) (Spalten Capital, Minuscule, Latin, Arabic, Letter name, IPA), Issue #210. Ergänzt: Codepoints und Unicode-Namen, geprüft mit Python `unicodedata`. Ergänzend gelesen: [Wikipedia Fula language](https://en.wikipedia.org/wiki/Fula_language), [Omniglot Fula](https://omniglot.com/writing/fula.htm). Nicht gelesen: Omniglot Adlam, languages.fandom.com, eurphon.info, r12a. Ziel: zwei Eingabeschemata, Adlam und Fula-Ajami. Die Spalte Eingabe ist bewusst leer (offen) und wird im Gespräch gefüllt.

## Buchstaben (Adlam und Arabisch)

Adlam wird von rechts nach links geschrieben und hat Groß- und Kleinbuchstaben. Nr. 1 bis 28 sind die Basisbuchstaben, Nr. 29 bis 34 stehen bei Wikipedia als Zusatz für andere Sprachen und Lehnwörter.

| Nr. | Groß | Klein | Codepoints (Groß / Klein) | Unicode-Name | Latein | Arabisch | Arabisch Codepoint | Buchstabenname | IPA | Eingabe | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 𞤀 | 𞤢 | U+1E900 / U+1E922 | ALIF | a | عَ / اَ / ا | Sequenz | a | /a/ | offen | Entwurf |
| 2 | 𞤁 | 𞤣 | U+1E901 / U+1E923 | DAALI | d | د | U+062F | da | /d/ | offen | Entwurf |
| 3 | 𞤂 | 𞤤 | U+1E902 / U+1E924 | LAAM | l | ل | U+0644 | la | /l/ | offen | Entwurf |
| 4 | 𞤃 | 𞤥 | U+1E903 / U+1E925 | MIIM | m | م | U+0645 | ma | /m/ | offen | Entwurf |
| 5 | 𞤄 | 𞤦 | U+1E904 / U+1E926 | BA | b | ب | U+0628 | ba | /b/ | offen | Entwurf |
| 6 | 𞤅 | 𞤧 | U+1E905 / U+1E927 | SINNYIIYHE | s | س | U+0633 | sa | /s/ | offen | Entwurf |
| 7 | 𞤆 | 𞤨 | U+1E906 / U+1E928 | PE | p | ݒ | U+0752 | pa | /p/ | offen | Entwurf |
| 8 | 𞤇 | 𞤩 | U+1E907 / U+1E929 | BHE | ɓ (bh) | ࢠ | U+08A0 | bha | /ɓ/ | offen | Entwurf |
| 9 | 𞤈 | 𞤪 | U+1E908 / U+1E92A | RA | r | ر | U+0631 | ra | /r/ oder /ɾ/ | offen | Entwurf |
| 10 | 𞤉 | 𞤫 | U+1E909 / U+1E92B | E | e | عٜ / اࣹ | Sequenz | è | /e/ | offen | Entwurf |
| 11 | 𞤊 | 𞤬 | U+1E90A / U+1E92C | FA | f | ڢ | U+06A2 | fa | /f/ | offen | Entwurf |
| 12 | 𞤋 | 𞤭 | U+1E90B / U+1E92D | I | i | عِ / اِ | Sequenz | i | /i/ | offen | Entwurf |
| 13 | 𞤌 | 𞤮 | U+1E90C / U+1E92E | O | o | عࣾ / اࣷ | Sequenz | ö | /ɔ/ | offen | Entwurf |
| 14 | 𞤍 | 𞤯 | U+1E90D / U+1E92F | DHA | ɗ (dh) | ط | U+0637 | dha | /ɗ/ | offen | Entwurf |
| 15 | 𞤎 | 𞤰 | U+1E90E / U+1E930 | YHE | ƴ (yh) | ڃ | U+0683 | yha | /ˀj/ oder /jˤ/ | offen | Entwurf |
| 16 | 𞤏 | 𞤱 | U+1E90F / U+1E931 | WAW | w | و | U+0648 | wâ | /w/ | offen | Entwurf |
| 17 | 𞤐 | 𞤲 | U+1E910 / U+1E932 | NUN | n, silbenfinaler Nasal | ن | U+0646 | na | /n/ | offen | Entwurf |
| 18 | 𞤑 | 𞤳 | U+1E911 / U+1E933 | KAF | k | ک | U+06A9 | ka | /k/ | offen | Entwurf |
| 19 | 𞤒 | 𞤴 | U+1E912 / U+1E934 | YA | y | ي | U+064A | ya | /j/ | offen | Entwurf |
| 20 | 𞤓 | 𞤵 | U+1E913 / U+1E935 | U | u | عُ / اࣷ | Sequenz | ou | /u/ | offen | Entwurf |
| 21 | 𞤔 | 𞤶 | U+1E914 / U+1E936 | JIIM | j | ج | U+062C | dja | /dʒ/ | offen | Entwurf |
| 22 | 𞤕 | 𞤷 | U+1E915 / U+1E937 | CHI | c | ݖ | U+0756 | tcha | /tʃ/ | offen | Entwurf |
| 23 | 𞤖 | 𞤸 | U+1E916 / U+1E938 | HA | h | ه | U+0647 | ha | /h/ | offen | Entwurf |
| 24 | 𞤗 | 𞤹 | U+1E917 / U+1E939 | QAAF | ɠ (q) | ق | U+0642 | gha | /q/ | offen | Entwurf |
| 25 | 𞤘 | 𞤺 | U+1E918 / U+1E93A | GA | g | گ | U+06AF | ga | /ɡ/ | offen | Entwurf |
| 26 | 𞤙 | 𞤻 | U+1E919 / U+1E93B | NYA | ñ (ny) | ݧ | U+0767 | gna | /ɲ/ | offen | Entwurf |
| 27 | 𞤚 | 𞤼 | U+1E91A / U+1E93C | TU | t | ت | U+062A | ta | /t/ | offen | Entwurf |
| 28 | 𞤛 | 𞤽 | U+1E91B / U+1E93D | NHA | ŋ (nh) | ݝ | U+075D | nha | /ŋ/ | offen | Entwurf |
| 29 | 𞤜 | 𞤾 | U+1E91C / U+1E93E | VA | v | (keine Angabe) | – | va | /v/ | offen | Entwurf |
| 30 | 𞤝 | 𞤿 | U+1E91D / U+1E93F | KHA | x (kh) | خ | U+062E | kha | /x/ | offen | Entwurf |
| 31 | 𞤞 | 𞥀 | U+1E91E / U+1E940 | GBE | ɡb | گب | U+06AF U+0628 | gbe | /ɡ͡b/ | offen | Entwurf |
| 32 | 𞤟 | 𞥁 | U+1E91F / U+1E941 | ZAL | z | ز | U+0632 | zal | /z/ | offen | Entwurf |
| 33 | 𞤠 | 𞥂 | U+1E920 / U+1E942 | KPO | kp | کݒ | U+06A9 U+0752 | kpo | /k͡p/ | offen | Entwurf |
| 34 | 𞤡 | 𞥃 | U+1E921 / U+1E943 | SHA | sh | ش | U+0634 | sha | /ʃ/ | offen | Entwurf |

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

- Eingabekürzel für beide Schemata (Adlam, Fula-Ajami).
- Welche Zeichen nur zu Adlam und welche nur zu Ajami gehören; Ajami hat bei Wikipedia keine eigene Tabelle.
- Pular oder allgemeines Fula als Grundlage.
- Quellen: Omniglot Adlam, languages.fandom.com, eurphon.info, r12a prüfen.
