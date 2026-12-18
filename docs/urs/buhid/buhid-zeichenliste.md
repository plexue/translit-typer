# Buhid, Zeichenliste

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.

Schema-Id: `buh` ("Buhid (Mangyan)", `src/21-philippine.js`, Blob `b40f060e`). Ordner: `docs/urs/buhid/` (AU-O2). Format: neun Spalten nach ZL-Z10, IPA nach ZL-Z11. Die Schrift kennt keine Groß- und Kleinschreibung. Es gibt eine Form ohne Varianten (`buhid.md`, E4).

Quellen (ZL-B12): Unicode 18, Codechart U+1740 (vollständig); Wikipedia (en), Buhid script und Buhid language (Ausschnitt); r12a, Buhid orthography notes (Ausschnitt, IPA); Omniglot, Buhid (Ausschnitt); Wiktionary, Buhid-Einträge (Ausschnitt); ASJP, Wordlist Buhid, nach Barbian 1977, über Terraverba (Ausschnitt). Erstquellen in der Schrift (ZL-B12 Punkt 2): nicht gelesen.

## Hinweise zum Entwurf

- Eine Form (`buhid.md`, E4): Ein Konsonant ohne folgenden Vokal entfällt. Das Schema hat kein Endzeichen; Unicode hat für Buhid keines. Die Notation von Regeltyp 12 mit dem Parameter "Zeichen: keines" ist Entwurf.
- IPA: phonetische Werte nach r12a (nach Barham), in eckigen Klammern; die selbständigen Vokale tragen einen vorangestellten Kehlkopfverschluss (`buhid.md`, E5).
- Die Silben (Konsonant plus Vokalzeichen) entstehen aus den Zeilen 4 bis 18 und 19 bis 20; sie haben keine eigene Zeile.
- `ñ` ergibt `ny`, `e` und `o` werden wie `i` und `u` geschrieben (Schema, aus dem Code gelesen).
- Beispielwörter: Die Tabellen in `buhid.md` (E7). "berechnet" heißt: Das Wort ist nur lateinisch belegt (ASJP), die Schrift folgt den Schema-Regeln. Alle Ausgaben sind mit einer eigenen Nachbildung der Regeln berechnet, nicht mit der Engine.
- Beispielwörter müssen den Buchstaben nicht am Wortanfang haben (Nutzer, 2026-12-18).
- Das Wort *Buhíd* schreibt Omniglot mit ᝇ am Ende, Wikipedia (en) und Wiktionary ohne; hier gilt die Schreibung ohne ᝇ.

## Zeichenliste

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᝀ | [ʔa], [ʔʌ] | a | `a` | - | Unicode U+1740 (LETTER A). IPA: r12a. heute: `a` → ᝀ | ama → ᝀᝋ; afóy → ᝀᝉᝓ | Entwurf (2026-12-18) |
| 2 | ᝁ | [ʔi], [ʔe] | i | `i`, `e` | - | Unicode U+1741 (LETTER I). heute: `i`, `e` → ᝁ | ina → ᝁᝈ; ido → ᝁᝇᝓ (berechnet) | Entwurf (2026-12-18) |
| 3 | ᝂ | [ʔu], [ʔo] | u | `u`, `o` | - | Unicode U+1742 (LETTER U). heute: `u`, `o` → ᝂ | uyong → ᝂᝌᝓ (berechnet) | Entwurf (2026-12-18) |
| 4 | ᝃ | [k], [x] | k | `k`, `c`, `q` | - | Unicode U+1743 (KA). [x] zwischen Vokalen nach r12a. heute: `c` und `q` sind Aliasse für `k` | kataywan → ᝃᝆᝏ (berechnet) | Entwurf (2026-12-18) |
| 5 | ᝄ | [ɡ], [ɣ] | g | `g` | - | Unicode U+1744 (GA). [ɣ] zwischen Vokalen nach r12a | bago → ᝊᝄᝓ (berechnet); tagok → ᝆᝄᝓ (berechnet) | Entwurf (2026-12-18) |
| 6 | ᝅ | [ŋ] | ng | `ng` | - | Unicode U+1745 (NGA); `ng` ist ein Zeichen (Schema) | talinga → ᝆᝎᝒᝅ | Entwurf (2026-12-18) |
| 7 | ᝆ | [t] | t | `t` | - | Unicode U+1746 (TA) | talinga → ᝆᝎᝒᝅ; mata → ᝋᝆ (berechnet) | Entwurf (2026-12-18) |
| 8 | ᝇ | [d] | d | `d` | - | Unicode U+1747 (DA) | magdanon → ᝋᝇᝈᝓ; dila → ᝇᝒᝎ (berechnet) | Entwurf (2026-12-18) |
| 9 | ᝈ | [n] | n | `n` | - | Unicode U+1748 (NA) | ina → ᝁᝈ; danum → ᝇᝈᝓ (berechnet) | Entwurf (2026-12-18) |
| 10 | ᝉ | [p], [f] | p | `p`, `f` | - | Unicode U+1749 (PA). [f] nach r12a; die Sprache hat den Laut, aber keinen Buchstaben. heute: `f` ist Alias für `p` | afóy → ᝀᝉᝓ | Entwurf (2026-12-18) |
| 11 | ᝊ | [b] | b | `b`, `v` | - | Unicode U+174A (BA). heute: `v` ist Alias für `b` | Buhíd → ᝊᝓᝑᝒ | Entwurf (2026-12-18) |
| 12 | ᝋ | [m] | m | `m` | - | Unicode U+174B (MA) | ama → ᝀᝋ; magdanon → ᝋᝇᝈᝓ | Entwurf (2026-12-18) |
| 13 | ᝌ | [j] | y | `y` | - | Unicode U+174C (YA) | yabi → ᝌᝊᝒ (berechnet) | Entwurf (2026-12-18) |
| 14 | ᝍ | [r] | r | `r` | - | Unicode U+174D (RA); eigener Buchstabe, nicht gleich `la` | - (kein belegtes Wort) | Entwurf (2026-12-18) |
| 15 | ᝎ | [l] | l | `l` | - | Unicode U+174E (LA) | talinga → ᝆᝎᝒᝅ; dila → ᝇᝒᝎ (berechnet) | Entwurf (2026-12-18) |
| 16 | ᝏ | [w] | w | `w` | - | Unicode U+174F (WA) | kataywan → ᝃᝆᝏ (berechnet) | Entwurf (2026-12-18) |
| 17 | ᝐ | [s] | s | `s`, `z` | - | Unicode U+1750 (SA). heute: `z` ist Alias für `s` | sadi → ᝐᝇᝒ (berechnet); suso → ᝐᝓᝐᝓ (berechnet) | Entwurf (2026-12-18) |
| 18 | ᝑ | [h] | h | `h` | - | Unicode U+1751 (HA) | Buhíd → ᝊᝓᝑᝒ | Entwurf (2026-12-18) |
| 19 | ◌ᝒ | [i], [e] | i | `i`, `e` nach Konsonant | - | Unicode U+1752 (Vokalzeichen I). heute: Konsonant plus `i` oder `e` → Konsonant plus ᝒ | talinga → ᝆᝎᝒᝅ; Buhíd → ᝊᝓᝑᝒ | Entwurf (2026-12-18) |
| 20 | ◌ᝓ | [u], [o] | u | `u`, `o` nach Konsonant | - | Unicode U+1753 (Vokalzeichen U). heute: Konsonant plus `u` oder `o` → Konsonant plus ᝓ | afóy → ᝀᝉᝓ; magdanon → ᝋᝇᝈᝓ | Entwurf (2026-12-18) |
| 21 | ᜵ | - | , | `,` | - | Unicode U+1735 (Philippine Single Punctuation, gemeinsam für die Philippinen-Schriften; Wikipedia (en), Buhid script). heute: `,` → ᜵ | - | Entwurf (2026-12-18) |
| 22 | ᜶ | - | . | `.` | Satzzeichen (nur am Wortende oder vor Leerraum) | Unicode U+1736 (Philippine Double Punctuation). heute: `.` vor Leerraum oder am Ende → ᜶, sonst unverändert | - | Entwurf (2026-12-18) |

## Offene Punkte

- Zeile 14 (`r`): kein belegtes Wort.
- Die Beispiele mit "berechnet" sind nur lateinisch belegt; die Buhid Word List (Bacolod, Or, Tugas 2022) und Barbian 1977 sind nicht gelesen.
- Notation von Regeltyp 12 für `buh` (Parameter "Zeichen: keines", ohne eigene Zeile): mit der Entscheidung zu HS-W14 abstimmen.
- Erstquellen in der Schrift lesen (ZL-B12 Punkt 2).
