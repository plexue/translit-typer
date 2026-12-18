# Tagbanwa, Zeichenliste

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.

Schema-Id: `tbw` ("Tagbanwa", `src/21-philippine.js`, Blob `b40f060e`). Ordner: `docs/urs/tagbanwa/` (AU-O2). Format: neun Spalten nach ZL-Z10, IPA nach ZL-Z11. Die Schrift kennt keine Groß- und Kleinschreibung. Es gibt eine Form ohne Varianten (`tagbanwa.md`, E4).

Quellen (ZL-B12): Unicode 18, Codechart U+1760 (vollständig); Wikipedia (en), Tagbanwa script (Ausschnitt); r12a, Aborlan Tagbanwa orthography notes (Ausschnitt, IPA); Wiktionary, Calamian Tagbanwa (Ausschnitt); Wikipedia (en), Aborlan Tagbanwa language (Ausschnitt); ABVD, Aborlan Dialect, nach Reid 1971 (Ausschnitt). Erstquellen in der Schrift (ZL-B12 Punkt 2): nicht gelesen.

## Hinweise zum Entwurf

- Eine Form (`tagbanwa.md`, E4): Ein Konsonant ohne folgenden Vokal entfällt. Das Schema hat kein Endzeichen; Unicode hat für Tagbanwa keines. Die Notation von Regeltyp 12 mit dem Parameter "Zeichen: keines" ist Entwurf.
- `h` hat keinen Buchstaben; die Eingabe `h` erzeugt keine Ausgabe und hat deshalb keine Zeile (`tagbanwa.md`, E5). `r` wird mit U+1767 geschrieben, wie `d` (Zeile 8, E5).
- IPA: Phoneme nach r12a in eckigen Klammern; die selbständigen Vokale tragen einen vorangestellten Kehlkopfverschluss (`tagbanwa.md`, E6).
- Die Silben (Konsonant plus Vokalzeichen) entstehen aus den Zeilen 4 bis 16 und 17 bis 18; sie haben keine eigene Zeile.
- `ñ` ergibt `ny`, `e` und `o` werden wie `i` und `u` geschrieben (Schema, aus dem Code gelesen).
- Beispielwörter: Die Tabellen in `tagbanwa.md` (E7). "berechnet" heißt: Das Wort ist nur lateinisch belegt, die Schrift folgt den Schema-Regeln. Alle Ausgaben sind mit einer eigenen Nachbildung der Regeln berechnet, nicht mit der Engine.
- Beispielwörter müssen den Buchstaben nicht am Wortanfang haben (Nutzer, 2026-12-18).

## Zeichenliste

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᝠ | [ʔa] | a | `a` | - | Unicode U+1760 (LETTER A). IPA: r12a. heute: `a` → ᝠ | asu → ᝠᝰᝳ; aku → ᝠᝣᝳ (berechnet) | Entwurf (2026-12-18) |
| 2 | ᝡ | [ʔi], [ʔɨ], [ʔe] | i | `i`, `e` | - | Unicode U+1761 (LETTER I). heute: `i`, `e` → ᝡ | ikaw → ᝡᝣ (berechnet); iya → ᝡᝬ (berechnet) | Entwurf (2026-12-18) |
| 3 | ᝢ | [ʔu], [ʔo] | u | `u`, `o` | - | Unicode U+1762 (LETTER U). heute: `u`, `o` → ᝢ | urung → ᝢᝧᝳ (berechnet) | Entwurf (2026-12-18) |
| 4 | ᝣ | [k] | k | `k`, `c`, `q` | - | Unicode U+1763 (KA). heute: `c` und `q` sind Aliasse für `k` | aku → ᝠᝣᝳ (berechnet); kita → ᝣᝲᝦ (berechnet) | Entwurf (2026-12-18) |
| 5 | ᝤ | [ɡ] | g | `g` | - | Unicode U+1764 (GA) | gibang → ᝤᝲᝪ (berechnet); bagu → ᝪᝤᝳ (berechnet) | Entwurf (2026-12-18) |
| 6 | ᝥ | [ŋ] | ng | `ng` | - | Unicode U+1765 (NGA); `ng` ist ein Zeichen (Schema) | ngaran → ᝥᝧ (berechnet) | Entwurf (2026-12-18) |
| 7 | ᝦ | [t] | t | `t` | - | Unicode U+1766 (TA) | kita → ᝣᝲᝦ (berechnet) | Entwurf (2026-12-18) |
| 8 | ᝧ | [d], [ɾ], [r] | d | `d`, `r` | - | Unicode U+1767 (DA); schreibt auch `r` (r12a, dort als Annahme; `tagbanwa.md`, E5) | danum → ᝧᝨᝳ (berechnet); muran → ᝫᝳᝧ (berechnet) | bestätigt (Nutzer, `r` wird wie `d` geschrieben, 2026-12-18) |
| 9 | ᝨ | [n] | n | `n` | - | Unicode U+1768 (NA) | danum → ᝧᝨᝳ (berechnet); namen → ᝨᝫᝲ (berechnet) | Entwurf (2026-12-18) |
| 10 | ᝩ | [p] | p | `p`, `f` | - | Unicode U+1769 (PA). heute: `f` ist Alias für `p` | panaw → ᝩᝨ (berechnet) | Entwurf (2026-12-18) |
| 11 | ᝪ | [b] | b | `b`, `v` | - | Unicode U+176A (BA). heute: `v` ist Alias für `b` | balay → ᝪᝮ (berechnet) | Entwurf (2026-12-18) |
| 12 | ᝫ | [m] | m | `m` | - | Unicode U+176B (MA) | kami → ᝣᝫᝲ (berechnet); imu → ᝡᝫᝳ (berechnet) | Entwurf (2026-12-18) |
| 13 | ᝬ | [j] | y | `y` | - | Unicode U+176C (YA) | iya → ᝡᝬ (berechnet) | Entwurf (2026-12-18) |
| 14 | ᝮ | [l] | l | `l` | - | Unicode U+176E (LA); U+176D ist reserviert | balay → ᝪᝮ (berechnet); dila → ᝧᝲᝮ (berechnet) | Entwurf (2026-12-18) |
| 15 | ᝯ | [w] | w | `w` | - | Unicode U+176F (WA) | wawa → ᝯᝯ (berechnet) | Entwurf (2026-12-18) |
| 16 | ᝰ | [s] | s | `s`, `z` | - | Unicode U+1770 (SA). heute: `z` ist Alias für `s` | asu → ᝠᝰᝳ | Entwurf (2026-12-18) |
| 17 | ◌ᝲ | [i], [ɨ], [e] | i | `i`, `e` nach Konsonant | - | Unicode U+1772 (Vokalzeichen I). heute: Konsonant plus `i` oder `e` → Konsonant plus ᝲ | kita → ᝣᝲᝦ (berechnet); gibang → ᝤᝲᝪ (berechnet) | Entwurf (2026-12-18) |
| 18 | ◌ᝳ | [u], [o] | u | `u`, `o` nach Konsonant | - | Unicode U+1773 (Vokalzeichen U). heute: Konsonant plus `u` oder `o` → Konsonant plus ᝳ | asu → ᝠᝰᝳ; aku → ᝠᝣᝳ (berechnet) | Entwurf (2026-12-18) |
| 19 | ᜵ | - | , | `,` | - | Unicode U+1735 (Philippine Single Punctuation, kurze Pause; r12a). heute: `,` → ᜵ | - | Entwurf (2026-12-18) |
| 20 | ᜶ | - | . | `.` | Satzzeichen (nur am Wortende oder vor Leerraum) | Unicode U+1736 (Philippine Double Punctuation, längere Pause oder Satzende; r12a). heute: `.` vor Leerraum oder am Ende → ᜶, sonst unverändert | - | Entwurf (2026-12-18) |

## Offene Punkte

- Die Beispiele mit "berechnet" sind nur lateinisch belegt; die Schreibung von Wörtern mit `ʔ` und `ɨ` ist nur durch r12a gestützt.
- Notation von Regeltyp 12 für `tbw` (Parameter "Zeichen: keines", ohne eigene Zeile): mit der Entscheidung zu HS-W14 abstimmen.
- Erstquellen in der Schrift lesen (ZL-B12 Punkt 2).
