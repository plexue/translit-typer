# Hanunó'o, Zeichenliste

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.

Schema-Id: `hnn` ("Hanunó'o (Mangyan)", `src/21-philippine.js`, Blob `b40f060e`). Ordner: `docs/urs/hanunoo/` (AU-O2). Format: neun Spalten nach ZL-Z10, IPA nach ZL-Z11. Die Schrift kennt keine Groß- und Kleinschreibung.

Quellen (ZL-B12): Unicode 18, Codechart U+1720 (vollständig); Wikipedia (en), Hanunoo script (Ausschnitt: Struktur, Tabelle, Beispieltext); Wikipedia (en), Hanunoo language (Ausschnitt); Omniglot, Hanunoo (Ausschnitt: Schreibregeln); Wiktionary, Hanunoo-Einträge *isda*, *rukrok* und *upat* (Ausschnitt). Beispielwörter: Ambahan-Text und Transliteration bei Wikipedia (en), Hanunoo script; *hanunoo* aus dem Titel bei Omniglot, Hanunoo; *isda* und *rukrok* bei Wiktionary. Erstquellen in der Schrift (ZL-B12 Punkt 2): nicht gelesen.

## Hinweise zum Entwurf

- Varianten (ZL-B9, HS-W10, HS-W14): A (Standard) schreibt Endkonsonanten mit dem Pamudpod U+1734, B lässt sie weg. Der Nutzer schaltet zwischen A und B um, A ist Standard (2026-12-18). Abschnitt B zeigt nur die abweichenden Zeilen.
- IPA: Phoneme nach Wikipedia (en), Hanunoo script, in eckigen Klammern; die selbständigen Vokale tragen nach dieser Quelle einen vorangestellten Kehlkopfverschluss. Omniglot nennt keine Aussprachehinweise.
- Eingabe `q`: bleibt Alias für `k` (bestätigt in `hanunoo.md`, E6); für den Kehlkopfverschluss vor den selbständigen Vokalen gibt es keine eigene Eingabe.
- Eingabe `r`: bleibt U+172D (bestätigt in `hanunoo.md`, E7). Wiktionary schreibt *rukrok* mit U+172E (LA); das Schema weicht hier bewusst ab.
- Beispielwörter müssen den Buchstaben nicht am Wortanfang haben (Nutzer, 2026-12-18).
- Die Silben (Konsonant plus Vokalzeichen) entstehen aus den Zeilen 4 bis 18 und 19 bis 20; sie haben keine eigene Zeile.
- `ñ` ergibt `ny`, `e` und `o` werden wie `i` und `u` geschrieben (Schema, aus dem Code gelesen).
- `ra` (U+172D) und `la` (U+172E) sind getrennte Buchstaben (Unicode). Der Fließtext der Wikipedia nennt für `la` und `ra` dasselbe Zeichen, ihre Tabelle zeigt zwei; es gilt Unicode.
- Das Wikipedia-Beispiel "mit Pamudpod" schreibt in der ersten Zeile bei *upadan* ᜥ, die Fassung ohne Pamudpod ᜩ; die Berechnung ergibt ᜩ.
- In der Quelle sind die Silben der Wörter durch Leerzeichen getrennt; die Beispiele hier sind zusammengeschrieben.
- Die Ausgaben sind mit einer eigenen Nachbildung der Schema-Regeln berechnet, nicht mit der Engine.

## Variante A: Pamudpod (Standard)

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᜠ | [ʔa] | a | `a` | - | Unicode U+1720 (LETTER A). IPA: Wikipedia (en), Hanunoo script. heute: `a` → ᜠ | aypod → ᜠᜬ᜴ᜩᜳᜧ᜴ | Entwurf (2026-12-18) |
| 2 | ᜡ | [ʔi] | i | `i`, `e` | - | Unicode U+1721 (LETTER I). heute: `i`, `e` → ᜡ | isda → ᜡᜰ᜴ᜧ | Entwurf (2026-12-18) |
| 3 | ᜢ | [ʔu] | u | `u`, `o` | - | Unicode U+1722 (LETTER U). heute: `u`, `o` → ᜢ | upadan → ᜢᜩᜧᜨ᜴; hanunoo → ᜱᜨᜳᜨᜳᜢ | Entwurf (2026-12-18) |
| 4 | ᜣ | [k] | k | `k`, `c`, `q` | - | Unicode U+1723 (KA). heute: `c` und `q` sind Aliasse für `k` | kaywan → ᜣᜬ᜴ᜯᜨ᜴ | Entwurf (2026-12-18) |
| 5 | ᜤ | [ɡ] | g | `g` | - | Unicode U+1724 (GA) | ga → ᜤ | Entwurf (2026-12-18) |
| 6 | ᜥ | [ŋ] | ng | `ng` | - | Unicode U+1725 (NGA); `ng` ist ein Zeichen (Schema) | adngan → ᜠᜧ᜴ᜥᜨ᜴ | Entwurf (2026-12-18) |
| 7 | ᜦ | [t] | t | `t` | - | Unicode U+1726 (TA) | takip → ᜦᜣᜲᜩ᜴ | Entwurf (2026-12-18) |
| 8 | ᜧ | [d] | d | `d` | - | Unicode U+1727 (DA) | di → ᜧᜲ; upadan → ᜢᜩᜧᜨ᜴ | Entwurf (2026-12-18) |
| 9 | ᜨ | [n] | n | `n` | - | Unicode U+1728 (NA) | no → ᜨᜳ | Entwurf (2026-12-18) |
| 10 | ᜩ | [p] | p | `p`, `f` | - | Unicode U+1729 (PA). heute: `f` ist Alias für `p` | upadan → ᜢᜩᜧᜨ᜴ | Entwurf (2026-12-18) |
| 11 | ᜪ | [b] | b | `b`, `v` | - | Unicode U+172A (BA). heute: `v` ist Alias für `b` | bay → ᜪᜬ᜴ | Entwurf (2026-12-18) |
| 12 | ᜫ | [m] | m | `m` | - | Unicode U+172B (MA) | mo → ᜫᜳ; madi → ᜫᜧᜲ | Entwurf (2026-12-18) |
| 13 | ᜬ | [j] | y | `y` | - | Unicode U+172C (YA) | siyon → ᜰᜲᜬᜳᜨ᜴ | Entwurf (2026-12-18) |
| 14 | ᜭ | [r] | r | `r` | - | Unicode U+172D (RA); eigener Buchstabe, nicht gleich `la`. Wiktionary schreibt *rukrok* mit U+172E (ᜮᜳᜣ᜴ᜮᜳᜣ᜴); das Schema bleibt bei U+172D (E7) | rukrok → ᜭᜳᜣ᜴ᜭᜳᜣ᜴ | bestätigt (Nutzer, Eingabe `r` bleibt U+172D, 2026-12-18) |
| 15 | ᜮ | [l] | l | `l` | - | Unicode U+172E (LA) | ulang → ᜢᜮᜥ᜴ | Entwurf (2026-12-18) |
| 16 | ᜯ | [w] | w | `w` | - | Unicode U+172F (WA) | kaywan → ᜣᜬ᜴ᜯᜨ᜴ | Entwurf (2026-12-18) |
| 17 | ᜰ | [s] | s | `s`, `z` | - | Unicode U+1730 (SA). heute: `z` ist Alias für `s` | si → ᜰᜲ; sa → ᜰ | Entwurf (2026-12-18) |
| 18 | ᜱ | [h] | h | `h` | - | Unicode U+1731 (HA) | hanunoo → ᜱᜨᜳᜨᜳᜢ | Entwurf (2026-12-18) |
| 19 | ◌ᜲ | [i] | i | `i`, `e` nach Konsonant | - | Unicode U+1732 (Vokalzeichen I). heute: Konsonant plus `i` oder `e` → Konsonant plus ᜲ | si → ᜰᜲ; di → ᜧᜲ | Entwurf (2026-12-18) |
| 20 | ◌ᜳ | [u] | u | `u`, `o` nach Konsonant | - | Unicode U+1733 (Vokalzeichen U). heute: Konsonant plus `u` oder `o` → Konsonant plus ᜳ | no → ᜨᜳ; mo → ᜫᜳ | Entwurf (2026-12-18) |
| 21 | ◌᜴ | - | - | - | Endkonsonant (Zeichen: U+1734) | Unicode U+1734 (Pamudpod; Querverweis auf U+1715). Postma führte es in den 1950er-Jahren ein (Omniglot, Wikipedia (en)). heute: Konsonant ohne folgenden Vokal → Konsonant plus ᜴ (Regeltyp 12, HS-W14) | aypod → ᜠᜬ᜴ᜩᜳᜧ᜴; bay → ᜪᜬ᜴; kang → ᜣᜥ᜴ | Entwurf (2026-12-18) |
| 22 | ᜵ | - | , | `,` | - | Unicode U+1735 (Philippine Single Punctuation; Querverweis Devanagari Danda). heute: `,` → ᜵ | - | Entwurf (2026-12-18) |
| 23 | ᜶ | - | . | `.` | Satzzeichen (nur am Wortende oder vor Leerraum) | Unicode U+1736 (Philippine Double Punctuation; Querverweis Devanagari Double Danda). Schlusszeichen im Ambahan-Text (Wikipedia (en)). heute: `.` vor Leerraum oder am Ende → ᜶, sonst unverändert | - | Entwurf (2026-12-18) |

## Variante B: ohne Endkonsonanten

Übrige Zeilen wie Standard.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᜠ | [ʔa] | a | `a` | - | wie Standard | aypod → ᜠᜩᜳ | Entwurf (2026-12-18) |
| 2 | ᜡ | [ʔi] | i | `i`, `e` | - | wie Standard | isda → ᜡᜧ | Entwurf (2026-12-18) |
| 3 | ᜢ | [ʔu] | u | `u`, `o` | - | wie Standard | upadan → ᜢᜩᜧ | Entwurf (2026-12-18) |
| 4 | ᜣ | [k] | k | `k`, `c`, `q` | - | wie Standard | kaywan → ᜣᜯ | Entwurf (2026-12-18) |
| 6 | ᜥ | [ŋ] | ng | `ng` | - | wie Standard | adngan → ᜠᜥ | Entwurf (2026-12-18) |
| 7 | ᜦ | [t] | t | `t` | - | wie Standard | takip → ᜦᜣᜲ | Entwurf (2026-12-18) |
| 8 | ᜧ | [d] | d | `d` | - | wie Standard | upadan → ᜢᜩᜧ | Entwurf (2026-12-18) |
| 10 | ᜩ | [p] | p | `p`, `f` | - | wie Standard | upadan → ᜢᜩᜧ | Entwurf (2026-12-18) |
| 11 | ᜪ | [b] | b | `b`, `v` | - | wie Standard | bay → ᜪ | Entwurf (2026-12-18) |
| 13 | ᜬ | [j] | y | `y` | - | wie Standard | siyon → ᜰᜲᜬᜳ | Entwurf (2026-12-18) |
| 14 | ᜭ | [r] | r | `r` | - | wie Standard | rukrok → ᜭᜳᜭᜳ | bestätigt (Nutzer, Eingabe `r` bleibt U+172D, 2026-12-18) |
| 15 | ᜮ | [l] | l | `l` | - | wie Standard | ulang → ᜢᜮ | Entwurf (2026-12-18) |
| 16 | ᜯ | [w] | w | `w` | - | wie Standard | kaywan → ᜣᜯ | Entwurf (2026-12-18) |
| 21 | ◌᜴ | - | - | - | Endkonsonant (Zeichen: keines) | Traditionell wurden Endkonsonanten nicht geschrieben (Omniglot, Wikipedia (en)). Der Konsonant entfällt (Regeltyp 12, HS-W14). Das entspricht der Fassung ohne Pamudpod im Ambahan-Text (Wikipedia (en)) | aypod → ᜠᜩᜳ; bay → ᜪ; kang → ᜣ | Entwurf (2026-12-18) |

## Offene Punkte

- Erstquellen in der Schrift lesen (ZL-B12 Punkt 2): Conklin 1953, Bambussammlung der Library of Congress.
- IPA: Werte sind Phoneme; phonetiknähere Werte (wie Variante B beim Baybayin) nicht belegt.
