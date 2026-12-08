# Cham: Zeichenliste (Entwurf)

Stand: 08.12.2026 (Neuaufbau). Grundlage: Wikipedia en (Namen, IPA), r12a (Vokalzeichen, Auslaute, Regeln), champa.one (Rumi-Schreibung, Beispiele), LoC 2015 und Podam. Lesestand je Quelle: `cham.md`. Status: bestätigt (ausdrückliche Bestätigung des Nutzers, mit Datum), Annahme, Entwurf. Im Neuaufbau sind die Gruppen 2 und 3 bestätigt; alle anderen Gruppen sind Entwurf, bis sie bestätigt werden. „-“ heißt: kein Wert in der Quelle. Beispiele gelten ohne Endmarker.

## Eingabegrundsätze (Entwurf)

- ASCII-Latein mit den Zeichen é, ê, á, â; die längste Übereinstimmung gilt, Digraphe haben Vorrang. `+` erzwingt die Trennung (`than+da`, `n+d`, `m+b`, `p+p`, `k+ha`, `a+o`).
- Ein Konsonant ohne folgenden Vokal gilt überall als Auslaut.
- Besondere Formen: `e'`, `é`, `ê` (ꨯꨮ, am Wortanfang ꨃ); `a'`, `á`, `â` (ꨲ); `o'` (ꨯꨱ); `s'` (ꨦ). Nach einem Nasal bedeuten `â`, `á`, `a'` die /ɨ/-Form des Nasals (Gruppe 1).
- Verdopplung bedeutet Länge: `aa`, `ii`, `uu`, `ee`, `oo`, `e'e'` / `éé` / `êê`, `a'a'` / `áá` / `ââ`.
- `y`, `r`, `l`, `w` nach einem Konsonanten vor einem Vokal sind Medialen; `+` trennt.
- Selbstständige Vokale stehen am Wortanfang und nach `+` (`ta+uk` → ꨓꨂꩀ, `sa+ai` → ꨧꨄ).
- Endmarker ꨩ (Annahme, abschaltbar, Standard an): Ein Wort, dessen letzte Silbe offen auf a, u, e, é oder o endet, bekommt am Ende ꨩ (`mâta` → ꨟꨓꨩ, `payo` → ꨚꨢꨯꨩ, `ha` → ꨨꨩ). Nicht nach ꨬ, ꨰ, ꨶ und nicht bei geschlossenen Silben.
- Zahlen: `#` vor einer Ziffernfolge ergibt Cham-Ziffern; `##` ergibt ein `#`.
- Rückrichtung: ꨃ und ꨯꨮ als `ê`, ꨯꨮꨩ als `êê` (am Wortende ohne Verdopplung); ꨲ als `â`, ꨲꨩ als `ââ`; ꨊ ꨐ ꨗ ꨟ bloß als `ngâ`, `nyâ`, `nâ`, `mâ`; ꨦ und ꩋ als `s'`; ꨯꨱ als `ao`; Cham-Ziffern als `#` plus ASCII-Ziffern.

## 1. Nasale (Entwurf)

Jeder Nasal hat zwei Buchstaben: den Basis-Nasal (ohne Kai) mit inhärentem /ɨ/ und die Kai-Form mit inhärentem /a/ (Wikipedia en, r12a).

| Cham | Codepoint | Name | Inhärent | Bloße Eingabe | Mit Vokalzeichen | Lang | Status |
|---|---|---|---|---|---|---|---|
| ꨊ | U+AA0A | ngâ | /ŋ/ + /ɨ/ | `ngâ`, `ngá`, `nga'`, `ng'` | `ngi`, `ngu`, `ngê` … → ꨊ plus Zeichen | `ngââ`, `ngáá`, `nga'a'` → ꨊꨩ (/ɨː/) | Entwurf |
| ꨋ | U+AA0B | nga | /ŋ/ + /a/ | `nga` | nicht vorgesehen | `ngaa` → ꨋꨩ (/aː/) | Entwurf |
| ꨐ | U+AA10 | nyâ | /ɲ/ + /ɨ/ | `nyâ`, `nyá`, `nya'`, `ny'` | `nyi`, `nyu` … | `nyââ`, `nyáá`, `nya'a'` → ꨐꨩ | Entwurf |
| ꨑ | U+AA11 | nya | /ɲ/ + /a/ | `nya` | nicht vorgesehen | `nyaa` → ꨑꨩ | Entwurf |
| ꨗ | U+AA17 | nâ | /n/ + /ɨ/ | `nâ`, `ná`, `na'`, `n'` | `ni`, `nu` … | `nââ`, `náá`, `na'a'` → ꨗꨩ | Entwurf |
| ꨘ | U+AA18 | na | /n/ + /a/ | `na` | nicht vorgesehen | `naa` → ꨘꨩ | Entwurf |
| ꨟ | U+AA1F | mâ | /m/ + /ɨ/ | `mâ`, `má`, `ma'`, `m'` | `mi`, `mu` … | `mââ`, `máá`, `ma'a'` → ꨟꨩ | Entwurf |
| ꨠ | U+AA20 | ma | /m/ + /a/ | `ma` | nicht vorgesehen | `maa` → ꨠꨩ | Entwurf |

Regeln (Entwurf): Ein Nasal mit Vokalzeichen, Mediale oder Auslaut nimmt den Basis-Nasal (`ngin` → ꨊꨪꩆ, `anâk` → ꨀꨗꩀ). Mit /a/ und Auslaut gilt die Kai-Form (`nam` → ꨘꩌ), mit /ɨ/ der Basis-Nasal (`nâm` → ꨗꩌ). Die Kai-Form mit Vokalzeichen ist nicht vorgesehen.

Hinweise: Die Gemeinschaftsseite champa.one liest beide Buchstaben eines Paares mit [a] und nennt dasselbe Wort mit beiden Formen. Die Wikipedia-Zahl „nam“ steht dort mit dem Basis-Nasal (ꨗꩌ), das r12a-Beispiel mit der Kai-Form (ꨘꩌ). champa.one schreibt „banâk“ als ꨝꨗꨲꩀ, also mit ꨲ nach Nasal; r12a schreibt ꨀꨗꩀ. Wie ꨲ nach Nasalen behandelt wird, ist offen (F17). r12a führt ꨋ unter /ŋʰ/, im Text aber als /ŋa/ (vermutlich ein Fehler der Seite).

## 2. Übrige Anlautkonsonanten (bestätigt 07.12.2026)

| Cham | Codepoint | Name | IPA | Eingabe | Hinweis |
|---|---|---|---|---|---|
| ꨆ | U+AA06 | ka | /k/ | `k` | |
| ꨇ | U+AA07 | kha | /kʰ/ | `kh` | |
| ꨈ | U+AA08 | ga | /ɡ͡ɣ/ | `g` | Wikipedia nennt zusätzlich /k/ |
| ꨉ | U+AA09 | gha | /ɡʰ/ | `gh` | Wikipedia: /ɡʱ/ und zusätzlich /kʰ/ |
| ꨌ | U+AA0C | ca | /c/ | `c` | |
| ꨍ | U+AA0D | cha | /cʰ/ | `ch` | |
| ꨎ | U+AA0E | ja | /d͡ʑ/ | `j` | Wikipedia nennt zusätzlich /c/ |
| ꨏ | U+AA0F | jha | /d͡ʑʰ/ | `jh` | Wikipedia: /d͡ʑʱ/ und zusätzlich /cʰ/ |
| ꨒ | U+AA12 | nja | /j/ und /ʄ/ gleichrangig | `nj` | r12a und Wikipedia nennen nur /j/ (wie ꨢ); eine Quelle für /ʄ/ fehlt |
| ꨓ | U+AA13 | ta | /t̪/ | `t` | dental; r12a: alveolar /t/ |
| ꨔ | U+AA14 | tha | /t̪ʰ/ | `th` | dental; r12a: alveolar /tʰ/ |
| ꨕ | U+AA15 | da | /d̪/ | `d` | dental; r12a: alveolar /d/ |
| ꨖ | U+AA16 | dha | /d̪ʰ/ | `dh` | dental; r12a: alveolar /dʰ/ |
| ꨙ | U+AA19 | nda | /ɗ/ | `nd` | `n+d` trennt |
| ꨚ | U+AA1A | pa | /p/ | `p` | |
| ꨛ | U+AA1B | ppa | /p/ | `pp` | `p+p` trennt; r12a: Grund für zwei p-Zeichen unklar |
| ꨜ | U+AA1C | pha | /pʰ/ | `ph` | |
| ꨝ | U+AA1D | ba | /b/ | `b` | |
| ꨞ | U+AA1E | bha | /bʰ/ | `bh` | |
| ꨡ | U+AA21 | mba | /ɓ/ | `mb` | Podam: /mb/; `m+b` trennt |
| ꨢ | U+AA22 | ya | /j/ | `y` | |
| ꨣ | U+AA23 | ra | /ɾ/ | `r` | |
| ꨤ | U+AA24 | la | /l/ | `l` | |
| ꨥ | U+AA25 | wa | /w/ | `w` | auch Auslaut -w |
| ꨦ | U+AA26 | ṣa | /s/ | `x`, `s'` | Rückrichtung `s'` |
| ꨧ | U+AA27 | sa | /s/ | `s` | Hinweis: Podam /ʃ/ |
| ꨨ | U+AA28 | ha | /h/ | `h` | |

Alle Digraphe (`kh`, `gh`, `ch`, `jh`, `th`, `dh`, `ph`, `bh`, `nj`, `nd`, `mb`, `pp`) haben Vorrang; `+` trennt.

## 3. Selbstständige Vokale (bestätigt 07.12.2026)

Sie stehen am Wortanfang und nach `+`. Hinweis: r12a zeigt vor selbstständigen Wortanfangsvokalen ein /ʔ/ (nur Hinweis).

| Cham | Codepoint | Name | IPA | Eingabe | Hinweis |
|---|---|---|---|---|---|
| ꨀ | U+AA00 | a | /a/ | `a` | Träger für weitere Anfangsvokale |
| ꨁ | U+AA01 | i | /i/ | `i` | |
| ꨂ | U+AA02 | u | /u/ | `u` | |
| ꨃ | U+AA03 | é | /ɛ/ | `ê`, `é`, `e'` | r12a /ɛ/; Podam /e/ |
| ꨄ | U+AA04 | ai | /aɪ/ | `ai` | `a+i` trennt |
| ꨅ | U+AA05 | o | /o/ | `o` | |
| ꨀꨲ | U+AA00 U+AA32 | - | /ɨ/ | `â`, `á`, `a'` am Wortanfang | r12a |
| ꨀꨮ | U+AA00 U+AA2E | - | /ə/ | `e` am Wortanfang | r12a |
| ꨀꨯꨱ | U+AA00 U+AA2F U+AA31 | - | /ɔ/ | `ao`, `o'` am Wortanfang | r12a |

Alle weiteren Anfangsvokale entstehen als ꨀ plus Vokalzeichen (Annahme).

## 4. Abhängige Vokalzeichen und ꨩ (Entwurf)

IPA nach r12a (Annahme). Basis: ka. Nach einem Nasal gilt der Basis-Nasal (Gruppe 1).

| Zeichen | Codepoints | IPA | Eingabe | Beleg |
|---|---|---|---|---|
| ꨩ | U+AA29 | /aː/, nach Nasalbuchstaben /ɨː/ | `aa` (Wortmitte); Endmarker am Wortende | ꨝꨪꨤꨩꩆ bilaan |
| ꨪ | U+AA2A | /i/ | `i` | |
| ꨫ | U+AA2B | /iː/ | `ii` | ꨗꨫ ni |
| ꨬ | U+AA2C | /eɪ/ | `ei` | |
| ꨭ | U+AA2D | /u/ | `u` | |
| ꨭꨩ | U+AA2D U+AA29 | /uː/ | `uu` | |
| ꨮ | U+AA2E | /ə/ | `e` | |
| ꨮꨩ | U+AA2E U+AA29 | - | offen (F18) | nur Wikipedia (-ē) |
| ꨱ | U+AA31 | /əː/ | offen (F18, Vorschlag `ee`) | nur im Verbund ꨯꨱ belegt |
| ꨯꨮ | U+AA2F U+AA2E | /ɛ/ | `ê`, `é`, `e'` | |
| ꨯꨮꨩ | U+AA2F U+AA2E U+AA29 | /ɛː/ | `êê`, `éé`, `e'e'` | |
| ꨯ | U+AA2F | /o/ | `o` | |
| ꨯꨩ | U+AA2F U+AA29 | /oː/ | `oo` | ꨚꨢꨯꨩ payô |
| ꨰ | U+AA30 | /aɪ/ | `ai` | |
| ꨯꨱ | U+AA2F U+AA31 | /ɔ/ | `ao`, `o'` | |
| ꨮꨭ | U+AA2E U+AA2D | /aʊ/ | `au` | |
| ꨲ | U+AA32 | /ɨ/ | `â`, `á`, `a'` | nach Nasalen offen (F17) |
| ꨲꨩ | U+AA32 U+AA29 | /ɨː/ | `ââ`, `áá`, `a'a'` | |

Der Endmarker ꨩ (Annahme) und die Länge in der Wortmitte sind abschaltbar.

## 5. Medialen (Entwurf, alter Stand)

| Zeichen | Codepoint | Eingabe | Status |
|---|---|---|---|
| ◌ꨳ | U+AA33 | `y` vor Vokal | Entwurf |
| ◌ꨴ | U+AA34 | `r` vor Vokal | Entwurf |
| ◌ꨵ | U+AA35 | `l` vor Vokal | Annahme |
| ◌ꨶ | U+AA36 | `w` vor Vokal | Annahme |

Nasal mit Mediale nimmt den Basis-Nasal (Annahme).

## 6. Auslaute (Entwurf, alter Stand)

| Zeichen | Codepoint | IPA | Eingabe am Silbenende |
|---|---|---|---|
| ꩀ | U+AA40 | /k/ | `k` |
| ꩁ | U+AA41 | /ɡ/ | `g` (Annahme) |
| ꩂ | U+AA42 | /ŋ/ | `ngg` |
| ꩃ | U+AA43 | /ŋ/ | `ng` |
| ꩄ | U+AA44 | /c/ | `c` |
| ꩅ | U+AA45 | /t̪/ | `t` |
| ꩆ | U+AA46 | /n/ | `n` |
| ꩇ | U+AA47 | /p/ | `p` |
| ꩈ | U+AA48 | /j/ | `y` |
| ꩉ | U+AA49 | /ɾ/ | `r` |
| ꩊ | U+AA4A | /l/ | `l` |
| ꨥ | U+AA25 | /w/ | `w` |
| ꩋ | U+AA4B | /s/ | `x`, `s'`, `s` (`s`: Annahme) |
| ꩌ | U+AA4C | /m/ | `m` |
| ꩍ | U+AA4D | /h/ | `h` |

IPA mit r12a-Zusatz „unreleased“ ([p̚], [t̚], [c̚]). ꩃ und ꩂ nach Entscheidung C9.

## 7. Ziffern, Satzzeichen, Homkar (Entwurf, alter Stand)

| Ziffer | Codepoint | Eingabe |
|---|---|---|
| ꩐ | U+AA50 | `#0` |
| ꩑ | U+AA51 | `#1` |
| ꩒ | U+AA52 | `#2` |
| ꩓ | U+AA53 | `#3` |
| ꩔ | U+AA54 | `#4` |
| ꩕ | U+AA55 | `#5` |
| ꩖ | U+AA56 | `#6` |
| ꩗ | U+AA57 | `#7` |
| ꩘ | U+AA58 | `#8` |
| ꩙ | U+AA59 | `#9` |

| Zeichen | Codepoint | Eingabe |
|---|---|---|
| ꩜ | U+AA5C | `@` |
| ꩝ | U+AA5D | `\|` |
| ꩞ | U+AA5E | `\|\|` |
| ꩟ | U+AA5F | `\|\|\|` |

`:` und `?` bleiben ASCII. Homkar (ꨀꨯꨱꩌ): Eingabe `omm`; `aom` und `o'm` ergeben dieselbe Folge, `om` ergibt ꨅꩌ, `om'` ergibt ꨅꨟ.

## 8. Beispiele (Entwurf)

F10, drei Beispiele aus dem Wikipedia-Beispieltext (Option A, 07.12.2026 bestätigt):

| Eingabe | Cham | Rumi | Zeigt |
|---|---|---|---|
| `jyên` | ꨎꨳꨯꨮꩆ | jiên | Mediale, é, Auslaut |
| `payo` | ꨚꨢꨯꨩ | payô | Endmarker nach -o |
| `am'êk` | ꨀꨟꨯꨮꩀ | Amêk | ꨟ mit Apostroph, é; nach Gruppe 1 geht auch `amêk` |

Testwörter für die Nasalregel und die Auslaute (Entwurf, Quellen r12a und LoC): `anâk` → ꨀꨗꩀ, `mâta` → ꨟꨓꨩ, `urang` → ꨂꨣꩃ, `tikuh` → ꨓꨪꨆꨭꩍ, `rimaong` → ꨣꨪꨟꨯꨱꩃ, `pabaiy` → ꨚꨝꨰꩈ, `kubaw` → ꨆꨭꨝꨥ.
