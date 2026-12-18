# Baybayin (Tagalog), Zeichenliste

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.

Schema-Id: `bay` ("Baybayin (Tagalog)", `src/21-philippine.js`, Blob `b40f060e`). Ordner: `docs/urs/tagalog/` (AU-O2). Format: neun Spalten nach ZL-Z10, IPA nach ZL-Z11. Die Schrift kennt keine Groß- und Kleinschreibung.

Quellen (ZL-B12): Unicode 18, Codechart U+1700 (Ausschnitt); Unicode 17, Kapitel 17 (Ausschnitt); Wikipedia (en), Baybayin (Ausschnitt); Wikipedia (en), Tagalog phonology (Ausschnitt); Omniglot, Baybayin und Omniglot, Tagalog (Ausschnitt: Notes und Beispieltext). Beispielwörter: Wikipedia (en), Tagalog phonology; Omniglot, Tagalog (Beispieltext); fsymbols.com, Baybayin; Treeet, Baybayin Translator (2026-11-23) (jeweils Ausschnitt). Links zu languages.fandom.com und eurphon.info: nicht geprüft. Erstquellen in der Schrift (ZL-B12 Punkt 2): nicht gelesen.

## Hinweise zum Entwurf

- Varianten (ZL-B9, HS-W10, HS-W14): A (Standard) schreibt Endkonsonanten mit U+1715, B mit U+1714, C lässt sie weg. Der Nutzer schaltet zwischen A, B und C um (2026-12-18). Die Abschnitte B und C zeigen nur die abweichenden Zeilen.
- IPA nach Variante B (Nutzer, 2026-12-18): Zusatzwerte nach den Notes von Omniglot, Tagalog; die Grundwerte der Konsonanten nach Wikipedia (en), Baybayin und Tagalog phonology.
- Die Silben (Konsonant plus Vokalzeichen) entstehen aus den Zeilen 4 bis 18 und 19 bis 20; sie haben keine eigene Zeile (eine Zeile hat genau eine Ausgabe).
- `ñ` ergibt `ny` (ᜈ plus ᜌ, mit Vokal), `e` und `o` werden wie `i` und `u` geschrieben (Schema, aus dem Code gelesen).
- Die Beispiele in den Zeilen 4 bis 17 haben keine Endkonsonanten; sie sind in allen Varianten gleich.
- Die Ausgaben sind mit einer eigenen Nachbildung der Schema-Regeln berechnet, nicht mit der Engine.
- Die Notation von Variante C (Regeltyp ohne Zeichen) ist Entwurf.

## Variante A: Pamudpod (Standard)

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | ᜀ | [ɐ] | a | `a` | - | Unicode U+1700. IPA: Omniglot, Tagalog (unbetont, manchmal betont). heute: `a` → ᜀ | ako → ᜀᜃᜓ | Entwurf (2026-12-18) |
| 2 | ᜁ | [ɪ~i~e~ɛ] | i | `i`, `e` | - | Unicode U+1701; /i/ und /e/ teilen ein Zeichen (Wikipedia (en), Baybayin). IPA: Omniglot, Tagalog (Endsilbe). heute: `i`, `e` → ᜁ | isa → ᜁᜐ | Entwurf (2026-12-18) |
| 3 | ᜂ | [ʊ], [u~ʊ~ɔ] | u | `u`, `o` | - | Unicode U+1702; /u/ und /o/ teilen ein Zeichen (Wikipedia (en), Baybayin). IPA: Omniglot, Tagalog (`u` unbetont, `o`). heute: `u`, `o` → ᜂ | pinagkalooban → ᜉᜒᜈᜄ᜕ᜃᜎᜓᜂᜊᜈ᜕ | Entwurf (2026-12-18) |
| 4 | ᜃ | [k], [kx], [x] | k | `k`, `c`, `q` | - | Unicode U+1703 (KA). IPA: Grundwert nach Wikipedia (en), Tagalog phonology; [kx] am Wortanfang und [x] zwischen Vokalen nach Omniglot, Tagalog. heute: `c` und `q` sind Aliasse für `k` | kaya → ᜃᜌ; baka → ᜊᜃ | Entwurf (2026-12-18) |
| 5 | ᜄ | [ɡ], [ɰ] | g | `g` | - | Unicode U+1704 (GA). IPA: [ɰ] zwischen Vokalen nach Omniglot, Tagalog | dugo → ᜇᜓᜄᜓ | Entwurf (2026-12-18) |
| 6 | ᜅ | [ŋ], [m], [n] | ng | `ng` | - | Unicode U+1705 (NGA); `ng` ist ein Zeichen (Schema). IPA: [m] vor `b` und `p`, [n] vor `d`, `t`, `s` und `l` nach Omniglot, Tagalog | ngiti → ᜅᜒᜆᜒ | Entwurf (2026-12-18) |
| 7 | ᜆ | [t] | t | `t` | - | Unicode U+1706 (TA) | bata → ᜊᜆ; pito → ᜉᜒᜆᜓ | Entwurf (2026-12-18) |
| 8 | ᜇ | [d] | d | `d` | - | Unicode U+1707 (DA); teilt sich nach Wikipedia (en), Baybayin älter mit `ra` ein Zeichen | dugo → ᜇᜓᜄᜓ | Entwurf (2026-12-18) |
| 9 | ᜈ | [n] | n | `n` | - | Unicode U+1708 (NA) | ina → ᜁᜈ | Entwurf (2026-12-18) |
| 10 | ᜉ | [p], [f] | p | `p`, `f` | - | Unicode U+1709 (PA). IPA nach Wikipedia (en), Baybayin: pa und fa teilen ein Zeichen. heute: `f` ist Alias für `p` | pito → ᜉᜒᜆᜓ | Entwurf (2026-12-18) |
| 11 | ᜊ | [b], [v] | b | `b`, `v` | - | Unicode U+170A (BA). IPA nach Wikipedia (en), Baybayin: ba und va teilen ein Zeichen. heute: `v` ist Alias für `b` | baba → ᜊᜊ; labi → ᜎᜊᜒ | Entwurf (2026-12-18) |
| 12 | ᜋ | [m] | m | `m` | - | Unicode U+170B (MA) | mata → ᜋᜆ | Entwurf (2026-12-18) |
| 13 | ᜌ | [j] | y | `y` | - | Unicode U+170C (YA) | kaya → ᜃᜌ | Entwurf (2026-12-18) |
| 14 | ᜍ | [ɾ], [r] | r | `r` | - | Unicode U+170D (RA): "modern adaptation, not found in Old Tagalog". Traditionell teilt sich `ra` das Zeichen ᜇ mit `da` (Wikipedia (en), Baybayin). IPA: [ɾ] nach Wikipedia (en), Tagalog phonology, [r] nach Wikipedia (en), Baybayin. heute: `r` → ᜍ | sarap → ᜐᜍᜉ᜕; bayaran → ᜊᜌᜍᜈ᜕ | bestätigt (Nutzer, IPA und Eingabe, 2026-12-18) |
| 15 | ᜎ | [l] | l | `l` | - | Unicode U+170E (LA) | sala → ᜐᜎ; labi → ᜎᜊᜒ | Entwurf (2026-12-18) |
| 16 | ᜏ | [w] | w | `w` | - | Unicode U+170F (WA) | uwi → ᜂᜏᜒ | Entwurf (2026-12-18) |
| 17 | ᜐ | [s], [z] | s | `s`, `z` | - | Unicode U+1710 (SA). IPA nach Wikipedia (en), Baybayin: sa und za teilen ein Zeichen. heute: `z` ist Alias für `s` | sala → ᜐᜎ; isa → ᜁᜐ | Entwurf (2026-12-18) |
| 18 | ᜑ | [h] | h | `h` | - | Unicode U+1711 (HA). Omniglot, Tagalog: /h/ wird in schneller Rede oft nicht gesprochen | hawak → ᜑᜏᜃ᜕ | Entwurf (2026-12-18) |
| 19 | ◌ᜒ | [ɪ~i~e~ɛ] | i | `i`, `e` nach Konsonant | - | Unicode U+1712 (Vokalzeichen I, Kudlit oben). heute: Konsonant plus `i` oder `e` → Konsonant plus ᜒ | kita → ᜃᜒᜆ; pito → ᜉᜒᜆᜓ | Entwurf (2026-12-18) |
| 20 | ◌ᜓ | [ʊ], [u~ʊ~ɔ] | u | `u`, `o` nach Konsonant | - | Unicode U+1713 (Vokalzeichen U, Kudlit unten). heute: Konsonant plus `u` oder `o` → Konsonant plus ᜓ | ako → ᜀᜃᜓ; dugo → ᜇᜓᜄᜓ | Entwurf (2026-12-18) |
| 21 | ◌᜔ | - | - | - | - | Unicode U+1714 (Virama, Krus-Kudlit; López 1620). In Variante A erzeugt das Schema das Zeichen nicht | - | Entwurf (2026-12-18) |
| 22 | ◌᜕ | - | - | - | Endkonsonant (Zeichen: U+1715) | Unicode U+1715 (Pamudpod, aus dem Hanunóo entlehnt). heute: Konsonant ohne folgenden Vokal → Konsonant plus ᜕ (Regeltyp 12, HS-W14) | kakampi → ᜃᜃᜋ᜕ᜉᜒ; baybayin → ᜊᜌ᜕ᜊᜌᜒᜈ᜕; salamat → ᜐᜎᜋᜆ᜕ | Entwurf (2026-12-18) |
| 23 | ᜟ | [ɾ], [r] | - | - | - | Unicode U+171F (ARCHAIC RA, Zambales-ra; "modern adaptation"). IPA ohne eigene Quelle, wie Zeile 14. heute: das Schema erzeugt das Zeichen nicht (SG-G1) | - | Annahme (2026-12-18) |
| 24 | ᜵ | - | , | `,` | - | Unicode U+1735 (Philippine Single Punctuation). heute: `,` → ᜵ | - | Entwurf (2026-12-18) |
| 25 | ᜶ | - | . | `.` | Satzzeichen (nur am Wortende oder vor Leerraum) | Unicode U+1736 (Philippine Double Punctuation). heute: `.` vor Leerraum oder am Ende → ᜶, sonst unverändert | - | Entwurf (2026-12-18) |

## Variante B: Krus-Kudlit (U+1714)

Übrige Zeilen wie Standard.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 3 | ᜂ | [ʊ], [u~ʊ~ɔ] | u | `u`, `o` | - | wie Standard | pinagkalooban → ᜉᜒᜈᜄ᜔ᜃᜎᜓᜂᜊᜈ᜔ | Entwurf (2026-12-18) |
| 14 | ᜍ | [ɾ], [r] | r | `r` | - | wie Standard | sarap → ᜐᜍᜉ᜔; bayaran → ᜊᜌᜍᜈ᜔ | bestätigt (Nutzer, IPA und Eingabe, 2026-12-18) |
| 18 | ᜑ | [h] | h | `h` | - | wie Standard | hawak → ᜑᜏᜃ᜔ | Entwurf (2026-12-18) |
| 21 | ◌᜔ | - | - | - | Endkonsonant (Zeichen: U+1714) | Unicode U+1714 (Virama, Krus-Kudlit; López 1620). Nach fsymbols.com schreiben heutige Nutzer überwiegend so (Regeltyp 12, HS-W14) | kakampi → ᜃᜃᜋ᜔ᜉᜒ; baybayin → ᜊᜌ᜔ᜊᜌᜒᜈ᜔; salamat → ᜐᜎᜋᜆ᜔ | Entwurf (2026-12-18) |
| 22 | ◌᜕ | - | - | - | - | Unicode U+1715 (Pamudpod). In Variante B erzeugt das Schema das Zeichen nicht | - | Entwurf (2026-12-18) |

## Variante C: ohne Endkonsonanten

Übrige Zeilen wie Standard.

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 3 | ᜂ | [ʊ], [u~ʊ~ɔ] | u | `u`, `o` | - | wie Standard | pinagkalooban → ᜉᜒᜈᜃᜎᜓᜂᜊ | Entwurf (2026-12-18) |
| 14 | ᜍ | [ɾ], [r] | r | `r` | - | wie Standard | sarap → ᜐᜍ; bayaran → ᜊᜌᜍ | bestätigt (Nutzer, IPA und Eingabe, 2026-12-18) |
| 18 | ᜑ | [h] | h | `h` | - | wie Standard | hawak → ᜑᜏ | Entwurf (2026-12-18) |
| 21 | ◌᜔ | - | - | - | - | Unicode U+1714. In Variante C erzeugt das Schema das Zeichen nicht | - | Entwurf (2026-12-18) |
| 22 | ◌᜕ | - | - | - | Endkonsonant (Zeichen: keines) | Vor 1620 gab es kein Zeichen für Endkonsonanten; sie blieben ungeschrieben (fsymbols.com; Wikipedia (en), Baybayin). Der Konsonant entfällt (Regeltyp 12, HS-W14) | kakampi → ᜃᜃᜉᜒ; baybayin → ᜊᜊᜌᜒ; salamat → ᜐᜎᜋ | Entwurf (2026-12-18) |

## Offene Punkte

- Eingabe für U+171F (Zeile 23): kein belegtes Wort, Frage kommt nach `tagalog-fragen.md`.
- Notation von Variante C: Regel "Endkonsonant (Zeichen: keines)" in Zeile 22, obwohl kein Zeichen entsteht; mit der Entscheidung zu Regeltyp 12 (HS-W14) abstimmen.
- Beispiele für Wörter mit Zeichen für `w` in Wortmitte und `r` ohne Endkonsonant: belegte Wörter suchen (ZL-B4, ZL-B11); Erstquellen in der Schrift lesen (ZL-B12 Punkt 2).
- `tagalog.md` (Kopf, Ist-Stand, Entscheidungen, Hinweise) und `tagalog-fragen.md` sind noch nicht angelegt.
