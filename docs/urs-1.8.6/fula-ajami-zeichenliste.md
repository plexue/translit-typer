# Fula-Ajami: Zeichenliste (Version 1.8.6)

Stand: 04.12.2026. Status: Entwurf. Nur die Einträge mit Status „bestätigt“ sind vom Nutzer ausdrücklich bestätigt; alle anderen sind Entwurf oder Annahme. Grundlage: die Arabisch-Spalte der Adlam-Tabelle (`docs/urs-1.8.6/fula-zeichenliste.md`, Quelle Wikipedia [Adlam script](https://en.wikipedia.org/wiki/Adlam_script)). Die Variantenspalte stammt aus der Fula-Spalte der Wikipedia-Tabelle [Ajami script](https://en.wikipedia.org/wiki/Ajami_script); deren Seitentext war im Abruf teils verschoben, die Werte stehen mit Vorbehalt. Ergaenzend gelesen (Suchauszug): [Pular language](https://en.wikipedia.org/wiki/Pular_language), [Ajami writing practices in Atlantic-speaking Africa](https://people.clas.ufl.edu/fmcl/files/AjamiCIRCRED.pdf), [Omniglot Fula](https://www.omniglot.com/writing/fula.htm). Das Arabisch-Schema des Repos (`docs/urs/arabisch/arabisch-schema.md`) ist gelesen. Nicht gelesen: Omniglot Adlam, languages.fandom.com, eurphon.info. Die Nummern entsprechen der Adlam-Liste.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| F1 | Die Arabisch-Spalte der Adlam-Tabelle ist die Grundlage; die Zeichen der Wikipedia-Ajami-Tabelle stehen nur als Variante. | bestätigt | 04.12.2026 |
| F2 | Diese Datei liegt auf dem Branch `doku-fula-adlam-eingabe` (PR #214). | bestätigt | 04.12.2026 |
| F3 | ذ wird mit `\dh` eingegeben. | bestätigt | 04.12.2026 |
| F4 | Die Vokalzeichen sind in Fula-Ajami nach den Quellen fast immer geschrieben (volle Vokalisierung). Daher kein Harakat-Schalter; ein Schalter könnte später ein Ausblenden erlauben. | Entwurf | 04.12.2026 |
| F5 | Die Fula-Buchstaben werden wie bei Adlam eingegeben (`bh`, `dh`, `yh`, `ny`, `nh`, `q`, `kh` oder `x`). | Annahme | 04.12.2026 |
| F6 | Die arabischen Lehnbuchstaben folgen dem Arabisch-Schema des Repos (`H`, `S`, `D`, `Z`, `E`, `gh`, `th`). | Annahme | 04.12.2026 |

## Buchstaben (Konsonanten, Fula)

| Nr. | Adlam | Arabisch | Codepoint | Unicode-Name | Latein | IPA | Eingabe | Variante (Ajami-Tabelle) | Status |
|---|---|---|---|---|---|---|---|---|---|
| 2 | 𞤣 | د | U+062F | ARABIC LETTER DAL | d | /d/ | `d` | ط | Entwurf |
| 3 | 𞤤 | ل | U+0644 | ARABIC LETTER LAM | l | /l/ | `l` | – | Entwurf |
| 4 | 𞤥 | م | U+0645 | ARABIC LETTER MEEM | m | /m/ | `m` | – | Entwurf |
| 5 | 𞤦 | ب | U+0628 | ARABIC LETTER BEH | b | /b/ | `b` | – | Entwurf |
| 6 | 𞤧 | س | U+0633 | ARABIC LETTER SEEN | s | /s/ | `s` | – | Entwurf |
| 7 | 𞤨 | ݒ | U+0752 | ARABIC LETTER BEH WITH THREE DOTS POINTING UPWARDS BELOW | p | /p/ | `p` | ڤ (U+06A4), پ (U+067E) | Entwurf |
| 8 | 𞤩 | ࢠ | U+08A0 | ARABIC LETTER BEH WITH SMALL V BELOW | ɓ (bh) | /ɓ/ | `bh`; Alias `b'`, direkt ɓ | ٻ (U+067B) | Entwurf |
| 9 | 𞤪 | ر | U+0631 | ARABIC LETTER REH | r | /r/ oder /ɾ/ | `r` | – | Entwurf |
| 11 | 𞤬 | ڢ | U+06A2 | ARABIC LETTER FEH WITH DOT MOVED BELOW | f | /f/ | `f` | ف (U+0641) | Entwurf |
| 14 | 𞤯 | ط | U+0637 | ARABIC LETTER TAH | ɗ (dh) | /ɗ/ | `dh`; Alias `d'`, direkt ɗ | ط (die Ajami-Tabelle nennt ط auch für d) | Entwurf |
| 15 | 𞤰 | ڃ | U+0683 | ARABIC LETTER NYEH | ƴ (yh) | /ˀj/ oder /jˤ/ | `yh`; Alias `y'`, direkt ƴ | ݐ (U+0750), ۑ (U+06D1, unsicher) | Entwurf |
| 16 | 𞤱 | و | U+0648 | ARABIC LETTER WAW | w | /w/ | `w` | – | Entwurf |
| 17 | 𞤲 | ن | U+0646 | ARABIC LETTER NOON | n | /n/ | `n` | – | Entwurf |
| 18 | 𞤳 | ک | U+06A9 | ARABIC LETTER KEHEH | k | /k/ | `k` | – | Entwurf |
| 19 | 𞤴 | ي | U+064A | ARABIC LETTER YEH | y | /j/ | `y` | – | Entwurf |
| 21 | 𞤶 | ج | U+062C | ARABIC LETTER JEEM | j | /dʒ/ | `j` | – | Entwurf |
| 22 | 𞤷 | ݖ | U+0756 | ARABIC LETTER BEH WITH SMALL V | c | /tʃ/ | `c` | ش (U+0634) | Entwurf |
| 23 | 𞤸 | ه | U+0647 | ARABIC LETTER HEH | h | /h/ | `h` | – | Entwurf |
| 24 | 𞤹 | ق | U+0642 | ARABIC LETTER QAF | ɠ (q) | /q/ | `q`; Alias `g'`, direkt ɠ | – | Entwurf; ɠ zu /q/ Annahme |
| 25 | 𞤺 | گ | U+06AF | ARABIC LETTER GAF | g | /ɡ/ | `g` | غ (U+063A) | Entwurf |
| 26 | 𞤻 | ݧ | U+0767 | ARABIC LETTER NOON WITH TWO DOTS BELOW | ñ (ny) | /ɲ/ | `ny`; direkt ñ, Alias ɲ | – | Entwurf |
| 27 | 𞤼 | ت | U+062A | ARABIC LETTER TEH | t | /t/ | `t` | – | Entwurf |
| 28 | 𞤽 | ݝ | U+075D | ARABIC LETTER AIN WITH TWO DOTS ABOVE | ŋ (nh) | /ŋ/ | `nh`; direkt ŋ | – | Entwurf |
| 29 | 𞤾 | (keine Angabe) | – | – | v | /v/ | `v` | – | Entwurf; Arabisch offen |
| 30 | 𞤿 | خ | U+062E | ARABIC LETTER KHAH | x (kh) | /x/ | `kh` oder `x` | – | Entwurf |
| 31 | 𞥀 | گب | U+06AF U+0628 | GAF + BEH | ɡb | /ɡ͡b/ | `gb` | – | Entwurf |
| 32 | 𞥁 | ز | U+0632 | ARABIC LETTER ZAIN | z | /z/ | `z` | – | Entwurf |
| 33 | 𞥂 | کݒ | U+06A9 U+0752 | KEHEH + BEH WITH THREE DOTS | kp | /k͡p/ | `kp` | – | Entwurf |
| 34 | 𞥃 | ش | U+0634 | ARABIC LETTER SHEEN | sh | /ʃ/ | `sh` | – | Entwurf |

## Vokale (Fula)

Nach der Pular-Konvention gibt es fuenf Vokale: a, i, u mit den drei arabischen Vokalzeichen, e mit dem Punkt darunter, o mit dem Damma mit Punkt. Vokale am Silbenanfang stehen mit ع (Ajin) als Traeger, nicht mit Alif oder Hamza. Die Laenge steht mit einem folgenden ا (ā), ي (ē und ī) oder و (ō und ū). Das ist nach dem Suchauszug von Wikipedia Pular language (nicht vollstaendig gelesen).

| Nr. | Adlam | Latein | IPA | Arabisch (Adlam-Tabelle) | Vokalzeichen | Codepoint | Eingabe | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | 𞤢 | a | /a/ | عَ / اَ / ا | Fatha | U+064E | `a`; lang `aa` | Entwurf |
| 10 | 𞤫 | e | /e/ | عٜ / اࣹ | Punkt darunter (Alif: Pfeilspitze darunter) | U+065C; U+08F9 | `e`; lang `ee` | Entwurf |
| 12 | 𞤭 | i | /i/ | عِ / اِ | Kasra | U+0650 | `i`; lang `ii` | Entwurf |
| 13 | 𞤮 | o | /ɔ/ | عࣾ / اࣷ | Damma mit Punkt (Alif: Pfeilspitze darueber) | U+08FE; U+08F7 | `o`; lang `oo` | Entwurf |
| 20 | 𞤵 | u | /u/ | عُ / اࣷ | Damma | U+064F | `u`; lang `uu` | Entwurf |

In der Quelle steht fuer o (Nr. 13) und u (Nr. 20) beim Alif-Traeger dasselbe Zeichen `اࣷ`; das ist vermutlich ein Fehler der Quelle.

## Arabische Zusatzbuchstaben (Lehnwoerter)

Diese Buchstaben stehen nicht in der Arabisch-Spalte der Adlam-Tabelle und kommen nach Omniglot nur in arabischen Lehnwoertern vor. Die Eingabe folgt dem Arabisch-Schema des Repos. Die Adlam-Entsprechung (Nukta oder Konsonantenmodifikator) steht in `docs/urs-1.8.6/fula-zeichenliste.md`.

| Arabisch | Codepoint | Adlam-Entsprechung | IPA | Eingabe | Status |
|---|---|---|---|---|---|
| ء | U+0621 | – | /ʔ/ | `'` | Annahme |
| ث | U+062B | 𞤧𞥊 | /θ/ | `th` | Annahme |
| ح | U+062D | 𞤸𞥈 | /ħ/ | `H` | Annahme |
| ذ | U+0630 | – | /ð/ | `\dh` | bestätigt (Eingabe) |
| ص | U+0635 | 𞤧𞥈 | /sˤ/ | `S` | Annahme |
| ض | U+0636 | 𞤣𞥈 | /dˤ/ | `D` | Annahme |
| ظ | U+0638 | 𞤶𞥈 | /ðˤ/ oder /zˤ/ | `Z` | Annahme |
| ع | U+0639 | 𞤢𞥈 | /ʕ/ | `E` | Annahme |
| غ | U+063A | 𞤺𞥈 | /ɣ/ | `gh` | Annahme |

## Offen

- Eingabe `\dh` (F3): Der Backslash ist im Repo global ein Trenner zwischen zwei Zeichen (`docs/urs-allgemein/trenner-plus.md`). Wie `\dh` am Wortanfang oder nach einem Buchstaben von der Trennung unterschieden wird, ist noch zu klaeren.
- Alias `T` fuer ط (im Arabisch-Schema ط, hier ist `dh` das ɗ).
- Gemination (Schadda, im Westen Afrikas oft als V-Zeichen U+065A), Sukun, Tanwin und Pränasale (Folge n plus Stopp, die Ajami-Tabelle nennt نغ) im Ajami-Schema.
- Nukta-Vokale ɛ und ɔ (Adlam) in Ajami.
- Ziffern und Satzzeichen in Ajami (Arabisch-Schema A3: `#`; A4 Ausgabeform Annahme).
- Pular oder allgemeines Fula als Grundlage (die Vokalkonvention gilt nach der Quelle fuer Pular).
- Quellen: languages.fandom.com und eurphon.info pruefen; Variantenspalte gegen den Seitentext der Ajami-Tabelle pruefen.
