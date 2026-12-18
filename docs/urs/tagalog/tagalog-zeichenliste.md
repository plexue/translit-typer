# Baybayin (Tagalog), Zeichenliste

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.

Schema-Id: `bay` ("Baybayin (Tagalog)", `src/21-philippine.js`, Blob `b40f060e`). Ordner: `docs/urs/tagalog/` (AU-O2). Format: neun Spalten nach ZL-Z10, IPA nach ZL-Z11. Die Schrift kennt keine Groß- und Kleinschreibung.

Quellen (ZL-B12): Unicode 18, Codechart U+1700 (Ausschnitt); Unicode 17, Kapitel 17 (Ausschnitt); Wikipedia (en), Baybayin (Ausschnitt); Omniglot, Baybayin (Ausschnitt). Beispielwörter: Treeet, Baybayin Translator (2026-11-23); fsymbols.com, Baybayin; settemilalingue.com, Baybayin (jeweils Ausschnitt). Links zu languages.fandom.com und eurphon.info: nicht geprüft. Erstquellen in der Schrift (ZL-B12 Punkt 2): nicht gelesen.

## Hinweise zum Entwurf

- Beispiele mit Endkonsonanten stehen als "offen", bis Frage 1 (Zeichen für Endkonsonanten: U+1714, U+1715 oder keines) entschieden ist. Heute erzeugt das Schema U+1715.
- Die Silben (Konsonant plus Vokalzeichen) entstehen aus den Zeilen 4 bis 18 und 19 bis 20; sie haben keine eigene Zeile (eine Zeile hat genau eine Ausgabe).
- `ñ` ergibt `ny` (ᜈ plus ᜌ, mit Vokal), `e` und `o` werden wie `i` und `u` geschrieben (Schema, aus dem Code gelesen).
- Die Zeile 14 (`ra`) und die Zeilen 21 bis 23 sind offen (Fragen 1 und 2).

## Zeichen

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᜀ | [a] | a | `a` | - | Unicode U+1700; Wikipedia (en). heute: `a` → ᜀ | ako → ᜀᜃᜓ | Entwurf (2026-12-18) |
| 2 | ᜁ | [i], [e] | i | `i`, `e` | - | Unicode U+1701; /i/ und /e/ teilen ein Zeichen (Wikipedia (en)). heute: `i`, `e` → ᜁ | isa → ᜁᜐ | Entwurf (2026-12-18) |
| 3 | ᜂ | [u], [o] | u | `u`, `o` | - | Unicode U+1702; /u/ und /o/ teilen ein Zeichen (Wikipedia (en)). heute: `u`, `o` → ᜂ | offen (kein belegtes Wort ohne Endkonsonant) | Entwurf (2026-12-18) |
| 4 | ᜃ | [k] | k | `k`, `c`, `q` | - | Unicode U+1703 (KA). heute: `c` und `q` sind Aliasse für `k` | ako → ᜀᜃᜓ; kita → ᜃᜒᜆ | Entwurf (2026-12-18) |
| 5 | ᜄ | [ɡ] | g | `g` | - | Unicode U+1704 (GA) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 6 | ᜅ | [ŋ] | ng | `ng` | - | Unicode U+1705 (NGA); `ng` ist ein Zeichen (Schema) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 7 | ᜆ | [t] | t | `t` | - | Unicode U+1706 (TA) | kita → ᜃᜒᜆ | Entwurf (2026-12-18) |
| 8 | ᜇ | [d] | d | `d` | - | Unicode U+1707 (DA); teilt sich nach Wikipedia (en) älter mit `ra` ein Zeichen | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 9 | ᜈ | [n] | n | `n` | - | Unicode U+1708 (NA) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 10 | ᜉ | [p] | p | `p`, `f` | - | Unicode U+1709 (PA). heute: `f` ist Alias für `p` (Wikipedia (en): pa, fa) | offen (Konsonantenhäufung, Frage 1) | Entwurf (2026-12-18) |
| 11 | ᜊ | [b] | b | `b`, `v` | - | Unicode U+170A (BA). heute: `v` ist Alias für `b` (Wikipedia (en): ba, va) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 12 | ᜋ | [m] | m | `m` | - | Unicode U+170B (MA) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 13 | ᜌ | [j] | y | `y` | - | Unicode U+170C (YA) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 14 | ᜍ | [r] | r | `r` | - | Unicode U+170D (RA): "modern adaptation, not found in Old Tagalog". Traditionell teilt sich `ra` das Zeichen ᜇ mit `da` (Wikipedia (en)). heute: `r` → ᜍ (Frage 2) | offen (Frage 2) | Entwurf (2026-12-18) |
| 15 | ᜎ | [l] | l | `l` | - | Unicode U+170E (LA) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 16 | ᜏ | [w] | w | `w` | - | Unicode U+170F (WA) | offen (kein belegtes Wort gefunden) | Entwurf (2026-12-18) |
| 17 | ᜐ | [s] | s | `s`, `z` | - | Unicode U+1710 (SA). heute: `z` ist Alias für `s` (Wikipedia (en): sa, za) | isa → ᜁᜐ | Entwurf (2026-12-18) |
| 18 | ᜑ | [h] | h | `h` | - | Unicode U+1711 (HA) | offen (Endkonsonant, Frage 1) | Entwurf (2026-12-18) |
| 19 | ◌ᜒ | [i], [e] | i | `i`, `e` nach Konsonant | - | Unicode U+1712 (Vokalzeichen I, Kudlit oben); Wikipedia (en). heute: Konsonant plus `i` oder `e` → Konsonant plus ᜒ | kita → ᜃᜒᜆ | Entwurf (2026-12-18) |
| 20 | ◌ᜓ | [u], [o] | u | `u`, `o` nach Konsonant | - | Unicode U+1713 (Vokalzeichen U, Kudlit unten); Wikipedia (en). heute: Konsonant plus `u` oder `o` → Konsonant plus ᜓ | ako → ᜀᜃᜓ | Entwurf (2026-12-18) |
| 21 | ◌᜔ | - | - | - | - | Unicode U+1714 (Virama, Krus-Kudlit; López 1620). heute: das Schema erzeugt das Zeichen nicht (Frage 1) | - | Entwurf (2026-12-18) |
| 22 | ◌᜕ | - | - | - | Endkonsonant (Regeltyp offen) | Unicode U+1715 (Pamudpod, aus dem Hanunóo entlehnt). heute: Konsonant ohne folgenden Vokal → Konsonant plus ᜕ (Frage 1) | offen (Frage 1) | Entwurf (2026-12-18) |
| 23 | ᜟ | [r] | - | - | - | Unicode U+171F (ARCHAIC RA, Zambales-ra; "modern adaptation"). IPA ohne eigene Quelle. heute: das Schema erzeugt das Zeichen nicht (SG-G1) | - | Annahme (2026-12-18) |
| 24 | ᜵ | - | , | `,` | - | Unicode U+1735 (Philippine Single Punctuation). heute: `,` → ᜵ | - | Entwurf (2026-12-18) |
| 25 | ᜶ | - | . | `.` | Satzzeichen (nur am Wortende oder vor Leerraum) | Unicode U+1736 (Philippine Double Punctuation). heute: `.` vor Leerraum oder am Ende → ᜶, sonst unverändert | - | Entwurf (2026-12-18) |

## Offene Punkte

- Frage 1: Zeichen für Endkonsonanten (U+1714, U+1715, Umschalter oder keines).
- Frage 2: `r` als ᜍ, als ᜇ oder beides.
- Eingabe für U+171F (Zeile 23).
- Beispiele für die Zeilen 3, 5 bis 16 und 18: echte Wörter aus Quellen nach ZL-B4 und ZL-B11 suchen (Omniglot Tagalog, Erstquellen in der Schrift).
- `tagalog.md` (Kopf, Ist-Stand, Entscheidungen, Hinweise) und `tagalog-fragen.md` sind noch nicht angelegt.
