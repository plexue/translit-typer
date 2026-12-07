# Cham: Zeichenliste (Entwurf)

Stand: 07.12.2026. Grundlage: [Wikipedia en: Cham script](https://en.wikipedia.org/wiki/Cham_alphabet) (Namen, IPA der Anlautzeile), ergänzt durch r12a (IPA der Vokalzeichen und Auslaute), Podam (IPA der Anfangsvokale), LoC 2015 und eine Wiktionary-Stichprobe. Lesestand je Quelle: `cham.md`. Status je Zeile: bestätigt (ausdrückliche Bestätigung des Nutzers), Annahme, Entwurf. „-“ heißt: kein Wert in der Quelle. Beispiele gelten ohne Endmarker (siehe Eingabegrundsätze).

## Eingabegrundsätze

- ASCII-Latein; die längste Übereinstimmung gilt, Digraphe haben Vorrang (F5 B). `+` erzwingt die Trennung (`than+da`, `n+d`, `m+b`, `p+p`, `a+o`).
- Ein Konsonant ohne folgenden Vokal gilt überall als Auslaut (F5 B).
- Der Apostroph steht für die besondere Form: `ng'` `ny'` `n'` `m'` (ꨊ ꨐ ꨗ ꨟ, inhärentes [ɨ]; zusätzlich `ngâ` `nyâ` `nâ` `mâ`), `e'` (é), `a'` (ꨲ), `s'` (ꨦ), `o'` (ꨯꨱ). Varianten mit Akzent und Zirkumflex: `é`, `á`, `ê`, `â` (F14).
- Verdopplung der Einheit bedeutet Länge: `aa`, `ii`, `uu`, `ee`, `oo`, `e'e'` / `éé` / `êê`, `a'a'` / `áá` / `ââ`.
- `y`, `r`, `l`, `w` nach einem Konsonanten vor einem Vokal sind Medialen; `+` trennt (F9; `y`, `r` bestätigt, `l`, `w` Annahme).
- Selbstständige Vokale stehen am Wortanfang und nach `+` (`ta+uk` → ꨓꨂꩀ). Anfangsvokale ohne eigenes Zeichen: ꨀ als Träger plus Vokalzeichen (Annahme).
- Endmarker ꨩ (F15, Annahme, abschaltbar, Standard an): Ein Wort, dessen letzte Silbe offen auf a, u, e, é oder o endet, bekommt am Ende ꨩ (`m'ta` → ꨟꨓꨩ). Nicht nach ꨬ, ꨰ, ꨶ und nicht bei geschlossenen Silben. Ein ꨩ am Wortende wird zurück nicht als `aa` ausgegeben. Beleg für -o und Einsilber: Wikipedia-Beispieltext (`payo` → ꨚꨢꨯꨩ, `ha` → ꨨꨩ).
- Zahlen: `#` vor einer Ziffernfolge ergibt Cham-Ziffern (`#12` → ꩑꩒); `##` ergibt ein `#`. ASCII-Ziffern bleiben unverändert.
- Rückrichtung: ꨦ und ꩋ als `s'`; ꨃ und ꨯꨮ als `ê`, ꨯꨮꨩ als `êê` (am Wortende ohne Verdopplung); ꨲ als `â`, ꨲꨩ als `ââ`; ꨊ ꨐ ꨗ ꨟ als `ngâ`, `nyâ`, `nâ`, `mâ`; ꨯꨱ als `ao`; Cham-Ziffern als `#` plus ASCII-Ziffern.

## A. Anlautkonsonanten

| Cham | Codepoint | Name | IPA | Eingabe | Hinweis | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| ꨆ | U+AA06 | ka | /k/ | k | | `ka` → ꨆ | bestätigt |
| ꨇ | U+AA07 | kha | /kʰ/ | kh | | `kha` → ꨇ | bestätigt |
| ꨈ | U+AA08 | ga | /ɡ͡ɣ/ ~ /k/ | g | | `ga` → ꨈ | bestätigt |
| ꨉ | U+AA09 | gha | /ɡʱ/ ~ /kʰ/ | gh | | `gha` → ꨉ | bestätigt |
| ꨊ | U+AA0A | ngâ | /ŋ/ | ng', ngâ | Nasal mit inhärentem [ɨ] (F14) | `ng'` → ꨊ | bestätigt |
| ꨋ | U+AA0B | nga | /ŋ/ | ng | Nasal mit /a/ | `nga` → ꨋ | bestätigt |
| ꨌ | U+AA0C | ca | /c/ | c | | `ca` → ꨌ | bestätigt |
| ꨍ | U+AA0D | cha | /cʰ/ | ch | | `cha` → ꨍ | bestätigt |
| ꨎ | U+AA0E | ja | /d͡ʑ/ ~ /c/ | j | beide IPA-Werte wie Wikipedia | `ja` → ꨎ | bestätigt |
| ꨏ | U+AA0F | jha | /d͡ʑʱ/ ~ /cʰ/ | jh | beide IPA-Werte wie Wikipedia | `jha` → ꨏ | bestätigt |
| ꨐ | U+AA10 | nyâ | /ɲ/ | ny', nyâ | Nasal mit inhärentem [ɨ] (F14) | `ny'` → ꨐ | bestätigt |
| ꨑ | U+AA11 | nya | /ɲ/ | ny | | `nya` → ꨑ | bestätigt |
| ꨒ | U+AA12 | nja | /j/ und /ʄ/ gleichrangig | nj | Wikipedia /j/ (gleich ꨢ ya); Quelle für /ʄ/ noch nachzutragen (F6) | `nja` → ꨒ | Eingabe bestätigt, IPA-Quelle offen |
| ꨓ | U+AA13 | ta | /t̪/ | t | | `ta` → ꨓ | bestätigt |
| ꨔ | U+AA14 | tha | /t̪ʰ/ | th | | `tha` → ꨔ | bestätigt |
| ꨕ | U+AA15 | da | /d̪/ ~ /t̪/ | d | dentaler Wert wie Wikipedia; r12a weicht ab | `da` → ꨕ | bestätigt |
| ꨖ | U+AA16 | dha | /d̪ʱ/ ~ /t̪ʰ/ | dh | dentaler Wert wie Wikipedia; r12a weicht ab | `dha` → ꨖ | bestätigt |
| ꨗ | U+AA17 | nâ | /n/ | n', nâ | Nasal mit inhärentem [ɨ] (F14) | `n'` → ꨗ | bestätigt |
| ꨘ | U+AA18 | na | /n/ | n | | `na` → ꨘ | bestätigt |
| ꨙ | U+AA19 | nda | /ɗ/ | nd | Implosiv; `n+d` trennt | `nda` → ꨙ | bestätigt |
| ꨚ | U+AA1A | pa | /p/ | p | | `pa` → ꨚ | bestätigt |
| ꨛ | U+AA1B | ppa | /p/ | pp | r12a: Grund für zwei p-Zeichen unklar; `pp` vor Auslaut p + `pa` (Digraph), `p+p` trennt | `ppa` → ꨛ | bestätigt |
| ꨜ | U+AA1C | pha | /pʰ/ | ph | | `pha` → ꨜ | bestätigt |
| ꨝ | U+AA1D | ba | /b/ ~ /p/ | b | | `ba` → ꨝ | bestätigt |
| ꨞ | U+AA1E | bha | /bʱ/ ~ /pʰ/ | bh | | `bha` → ꨞ | bestätigt |
| ꨟ | U+AA1F | mâ | /m/ | m', mâ | Nasal mit inhärentem [ɨ] (F14) | `m'` → ꨟ | bestätigt |
| ꨠ | U+AA20 | ma | /m/ | m | | `ma` → ꨠ | bestätigt |
| ꨡ | U+AA21 | mba | /ɓ/ | mb | Implosiv (Wikipedia, r12a, Wiktionary); Podam gibt /mb/ an; `m+b` trennt | `mba` → ꨡ | Eingabe bestätigt, IPA Entwurf |
| ꨢ | U+AA22 | ya | /j/ | y | | `ya` → ꨢ | bestätigt |
| ꨣ | U+AA23 | ra | /ɾ/ | r | | `ra` → ꨣ | bestätigt |
| ꨤ | U+AA24 | la | /l/ | l | | `la` → ꨤ | bestätigt |
| ꨥ | U+AA25 | wa | /w/ | w | dasselbe Zeichen ist Auslaut -w und Basis der Mediale ꨶ | `wa` → ꨥ | bestätigt |
| ꨦ | U+AA26 | ṣa | /s/ | x, s' | LoC `xa`; Podam „sa praong“; Rückrichtung `s'` | `xa`, `s'a` → ꨦ | bestätigt |
| ꨧ | U+AA27 | sa | /s/ und /ʃ/ gleichrangig | s | Wikipedia /s/, Podam /ʃ/ | `sa` → ꨧ | bestätigt |
| ꨨ | U+AA28 | ha | /h/ | h | | `ha` → ꨨ | bestätigt |

## B. Selbstständige Vokale

IPA nur von Podam (Status Entwurf, Quelle nicht bewertet). Wortanfang und nach `+`.

| Cham | Codepoint | Name | IPA | Eingabe | Hinweis | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| ꨀ | U+AA00 | a | /a/ | a | Träger für die übrigen Anfangsvokale | `a` → ꨀ | bestätigt |
| ꨁ | U+AA01 | i | /i/ | i | | `i` → ꨁ | bestätigt |
| ꨂ | U+AA02 | u | /u/ | u | | `u` → ꨂ | bestätigt |
| ꨃ | U+AA03 | é | /e/ | e', é, ê | | `e'` → ꨃ | bestätigt |
| ꨄ | U+AA04 | ai | /ai/ | ai | `a+i` trennt | `ai` → ꨄ | bestätigt |
| ꨅ | U+AA05 | o | /o/ | o | | `o` → ꨅ | bestätigt |

## C. Abhängige Vokalzeichen (hier mit ka)

IPA nach r12a, alle Werte Status Annahme (F7 A).

| Zeichen | Codepoints | Wikipedia | IPA (r12a) | Eingabe | Beispiel | Status |
|---|---|---|---|---|---|---|
| ꨩ | U+AA29 | -ā | /aː/, nach Nasalen /ɨː/ | aa (Wortmitte); am Wortende Endmarker | `kaa` → ꨆꨩ | Annahme (F15) |
| ꨪ | U+AA2A | -i | /i/ | i | `ki` → ꨆꨪ | bestätigt |
| ꨫ | U+AA2B | -ī | /iː/ | ii | `kii` → ꨆꨫ | bestätigt |
| ꨬ | U+AA2C | -ei | /eɪ/ | ei | `kei` → ꨆꨬ | bestätigt |
| ꨭ | U+AA2D | -u | /u/ | u | `ku` → ꨆꨭ | bestätigt |
| ꨭꨩ | U+AA2D U+AA29 | -ū | /uː/ | uu (Wortende: u + Endmarker) | `kuu` → ꨆꨭꨩ | bestätigt |
| ꨮ | U+AA2E | -e | /ə/ | e | `ke` → ꨆꨮ | bestätigt |
| ꨮꨩ | U+AA2E U+AA29 | -ē | - | ee | `kee` → ꨆꨮꨩ | bestätigt (IPA leer) |
| ꨯꨮ | U+AA2F U+AA2E | -é | /ɛ/ | e', é, ê | `ke'` → ꨆꨯꨮ | bestätigt |
| ꨯꨮꨩ | U+AA2F U+AA2E U+AA29 | -é (lang) | /ɛː/ | e'e', éé, êê | `ke'e'` → ꨆꨯꨮꨩ | bestätigt |
| ꨯ | U+AA2F | -o | /o/ | o | `ko` → ꨆꨯ | bestätigt |
| ꨯꨩ | U+AA2F U+AA29 | -ō | /oː/ | oo | `koo` → ꨆꨯꨩ | bestätigt |
| ꨰ | U+AA30 | -ai | /aɪ/ | ai | `kai` → ꨆꨰ | bestätigt |
| ꨯꨱ | U+AA2F U+AA31 | -ao | /ɔ/ | ao, o' | `kao`, `ko'` → ꨆꨯꨱ | bestätigt (Wikipedia schreibt -ao, r12a /ɔ/) |
| ꨱ | U+AA31 | nicht bei Wikipedia | /əː/ | offen (F16) | - | Entwurf |
| ꨲ | U+AA32 | -â | /ɨ/ | a', á, â | `ka'` → ꨆꨲ | bestätigt |
| ꨲꨩ | U+AA32 U+AA29 | -â (lang) | /ɨː/ | a'a', áá, ââ | `ka'a'` → ꨆꨲꨩ | bestätigt |
| ꨮꨭ | U+AA2E U+AA2D | -au | /aʊ/ | au | `kau` → ꨆꨮꨭ | bestätigt |

Der inhärente Vokal ist /a/ bei den meisten Buchstaben und [ɨ] bei den vier Nasalen ꨊ ꨐ ꨗ ꨟ (Wikipedia). ꨩ am Wortende ist Endmarker, nicht Länge (F15).

## D. Konsonantenzeichen (Medialen)

| Zeichen | Codepoint | Wikipedia | Eingabe | Beispiel |
|---|---|---|---|---|
| ◌ꨳ | U+AA33 | -ia | y vor Vokal | `kya` → ꨆꨳ |
| ◌ꨴ | U+AA34 | -ra | r vor Vokal | `kra` → ꨆꨴ |
| ◌ꨵ | U+AA35 | -la | l vor Vokal | `kla` → ꨆꨵ |
| ◌ꨶ | U+AA36 | -ua | w vor Vokal | `kwa` → ꨆꨶ |

Wikipedia schreibt `kia`, `kra`, `kla`, `kua`; die Eingabe mit `y` und `w` ist ein Vorschlag (F9). Status: `y` und `r` bestätigt, `l` und `w` Annahme.

## E. Auslautkonsonanten

Cham hat kein Virama; Auslaute sind eigene Zeichen, ein Kombizeichen oder ꨥ. IPA: Wikipedia-Wert der Anlautzeile, dazu r12a-Zusatz „unreleased“ ([p̚], [t̚], [c̚]).

| Zeichen | Codepoint | Wikipedia | IPA | Eingabe | Hinweis | Beispiel | Status |
|---|---|---|---|---|---|---|---|
| ꩀ | U+AA40 | -k | /k/ | k am Silbenende | r12a: auch /ʔ/ | `kak` → ꨆꩀ | bestätigt |
| ꩁ | U+AA41 | nicht in der Tabelle | /ɡ/ (r12a) | g am Silbenende | nur r12a; Rückrichtung `g` | `kag` → ꨆꩁ | Annahme |
| ꩂ | U+AA42 | -ng | /ŋ/ | ngg am Silbenende | Buchstabe (F8b) | `kangg` → ꨆꩂ | bestätigt |
| ꩃ | U+AA43 | nicht in der Tabelle | /ŋ/ | ng am Silbenende | Kombizeichen; in allen vier r12a-Beispielen verwendet (F8a) | `kang` → ꨆꩃ | bestätigt |
| ꩄ | U+AA44 | -c | /c/ | c am Silbenende | r12a: [c̚] | `kac` → ꨆꩄ | bestätigt |
| ꩅ | U+AA45 | -t | /t̪/ | t am Silbenende | r12a: [t̚] | `kat` → ꨆꩅ | bestätigt |
| ꩆ | U+AA46 | -n | /n/ | n am Silbenende | | `kan` → ꨆꩆ | bestätigt |
| ꩇ | U+AA47 | -p | /p/ | p am Silbenende | r12a: [p̚] | `kap` → ꨆꩇ | bestätigt |
| ꩈ | U+AA48 | -y | /j/ | y am Silbenende | `ay` → ꩈ, `ai` → ꨰ | `kay` → ꨆꩈ | bestätigt |
| ꩉ | U+AA49 | -r | /ɾ/ | r am Silbenende | r12a ordnet ꩉ unter /ɾ/ ein | `kar` → ꨆꩉ | bestätigt |
| ꩊ | U+AA4A | -l | /l/ | l am Silbenende | | `kal` → ꨆꩊ | bestätigt |
| ꨥ | U+AA25 | -w | /w/ | w am Silbenende | `aw` → ꨥ (Wiktionary mayaw) | `kaw` → ꨆꨥ | bestätigt |
| ꩋ | U+AA4B | -ṣ | /s/ | x, s', s am Silbenende | einziger Auslaut für s-Laute; Rückrichtung `s'` | `kax`, `kas'`, `kas` → ꨆꩋ | Eingabe `s`: Annahme, sonst bestätigt |
| ꩌ | U+AA4C | nicht in der Tabelle (Beispieltext) | /m/ | m am Silbenende | Kombizeichen | `kam` → ꨆꩌ | bestätigt |
| ꩍ | U+AA4D | nicht in der Tabelle (Zahlname thaoh) | /h/ | h am Silbenende | Kombizeichen | `kah` → ꨆꩍ | bestätigt |

## F. Ziffern

| Ziffer | Codepoint | Zahlname (Wikipedia) | Eingabe |
|---|---|---|---|
| ꩐ | U+AA50 | thaoh (0) | #0 |
| ꩑ | U+AA51 | sa (1) | #1 |
| ꩒ | U+AA52 | dua (2) | #2 |
| ꩓ | U+AA53 | klau (3) | #3 |
| ꩔ | U+AA54 | pak (4) | #4 |
| ꩕ | U+AA55 | limâ (5) | #5 |
| ꩖ | U+AA56 | nam (6) | #6 |
| ꩗ | U+AA57 | tajuh (7) | #7 |
| ꩘ | U+AA58 | dalapan (8) | #8 |
| ꩙ | U+AA59 | salapan (9) | #9 |

Status: bestätigt. `#` gilt für die ganze folgende Ziffernfolge; `##` ergibt ein `#`; ASCII-Ziffern bleiben unverändert.

## G. Satzzeichen und Sonderzeichen

| Zeichen | Codepoint | Funktion (r12a) | Eingabe | Status |
|---|---|---|---|---|
| ꩜ | U+AA5C | allgemeiner Trenner, Abschnittsanfang | @ | bestätigt |
| ꩝ | U+AA5D | Phrase (auch `:`) | \| | bestätigt |
| ꩞ | U+AA5E | Satz (auch `?`) | \|\| | bestätigt |
| ꩟ | U+AA5F | Absatz | \|\|\| | bestätigt |

`:` und `?` bleiben ASCII.

Homkar (Om, Wikipedia: U+AA00 U+AA2F U+AA31 U+AA4C, ꨀꨯꨱꩌ): Eingabe `omm`. `aom` und `o'm` ergeben dieselbe Folge, `om` ergibt ꨅꩌ, `om'` ergibt ꨅꨟ (F10). Status: bestätigt (Abkürzung `omm`).

## H. Beispiele (F10)

Quelle: Wikipedia en, Beispieltext (Rumi und Cham). Status: bestätigt (Option A).

| Eingabe | Cham | Rumi (Wikipedia) | Zeigt |
|---|---|---|---|
| `jyên` | ꨎꨳꨯꨮꩆ | jiên | Mediale ꨳ, é, Auslaut |
| `payo` | ꨚꨢꨯꨩ | payô | Endmarker nach -o |
| `am'êk` | ꨀꨟꨯꨮꩀ | Amêk | ꨟ mit Apostroph, é |
