# Zeichenliste IPA Wolofal (#235)

Stand: 2026-12-08. Status: Entwurf (alle Zeilen). Die Spalte „Eingabevorschlag“ und die Angaben „heute“ geben den Stand der Karte `wol` in `src/35f-wolofal.js` (Blob `c58667bc`) wieder. Die IPA-Werte folgen den Quellen unten; bei abweichenden Quellen stehen mehrere Werte, der Hauptwert vorn (E5). „Alle Quellen“ heißt wp-wolofal, wp-wolof und r12a-wolof. Die Liste weicht bei à und der Reihenfolge der Werte von `docs/help/daten/wol.json` (Blob `88eb2cb`) ab; die JSON-Datei ist nicht angepasst (E1, F6 offen). Spalten nach `docs/urs-allgemein/urs-zeichentabellen.md` (Issue #323); die Spalte Latein entfällt (Z8). Wolofal hat keine Groß- und Kleinschreibung (r12a), daher steht eine Form je Zeichen. Reihenfolge: 1 bis 21 Konsonanten, 22 bis 30 Vokalzeichen, 31 bis 37 Hilfszeichen, 38 bis 47 Lehnwortbuchstaben, 48 bis 57 veraltete Zeichen (E6, E7).

## Quellen

- wp-wolofal: [Wikipedia, Wolofal alphabet](https://en.wikipedia.org/wiki/Wolofal) (vollständig gelesen; Buchstaben, Vokale, Vornasalierung, veraltete Zeichen, IPA, Beispiele)
- wp-wolof: [Wikipedia, Wolof language](https://en.wikipedia.org/wiki/Wolof_language) (vollständig gelesen; IPA, Wolofal-Tabelle mit Lehnwortbuchstaben)
- r12a-wolof: [r12a, Arabic (Wolofal) orthography notes](https://r12a.github.io/scripts/arab/wo.html) (vollständig gelesen, Stand 27.04.2026; eingeklappte Listen nicht gelesen)
- Omniglot: [Wolof](https://omniglot.com/writing/wolof.htm) (Ausschnitt; keine IPA-Werte, das Wolofal-Alphabet liegt nur als Grafik vor)
- Fandom: [Plurilingual, Wolof](https://languages.fandom.com/wiki/Wolof) (nicht gelesen)
- Currah, Orthographe wolofal (2015) und „Je sais le wolofal“ (nur Suchauszüge; das PDF war nicht abrufbar)
- Eurphon: Die Datenbank ist eurasisch; ein Eintrag für Wolof ist nicht gefunden.

Die Ausgaben bei „Beispiel“ hat Perplexity mit einem Nachbau von `woWord` berechnet, nicht mit der Engine. Der Nachbau liefert für alle Wörter aus `tests/wolofal.test.js` (Blob `50c2a484`) den erwarteten Wert und stimmt mit der Schreibung der genannten Quelle überein. Beispiele mit Vornasalierung am Wortende (`mbind`, `sant`) stehen nicht in der Liste: Der Code weicht dort von den Quellen ab (#334).

## Zeichen

| Nr. | Arabisch | IPA | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|
| 1 | ب | [b] | `b` | heute `b` → ب U+0628; alle Quellen | `baax` → بَاخْ (wp-wolofal) | Entwurf (2026-12-08) |
| 2 | ݖ | [c] | `c` | heute `c` → ݖ U+0756, nicht im Arabischen; alle Quellen | `caabi` → ݖَابِ (wp-wolofal) | Entwurf (2026-12-08) |
| 3 | د | [d] | `d` | heute `d` → د U+062F; alle Quellen | `daanu` → دَانُ (wp-wolofal) | Entwurf (2026-12-08) |
| 4 | ف | [f] [ɸ] | `f` | heute `f` → ف U+0641; [f] wp-wolof, r12a-wolof; [ɸ] wp-wolofal (E5) | `faar` → فَارْ (wp-wolofal) | Entwurf (2026-12-08) |
| 5 | گ | [ɡ] | `g` | heute `g` → گ U+06AF, nicht im Arabischen; alle Quellen | `gaal` → گَالْ (wp-wolofal) | Entwurf (2026-12-08) |
| 6 | ه | [h] | `h` | heute `h` → ه U+0647; alle Quellen | `ceh` → ݖࣹهْ (Test) | Entwurf (2026-12-08) |
| 7 | ج | [ɟ] | `j` | heute `j` → ج U+062C; alle Quellen | `jaay` → جَايْ (wp-wolofal) | Entwurf (2026-12-08) |
| 8 | ک | [k] | `k` | heute `k` → ک U+06A9; alle Quellen | `kaani` → کَانِ (wp-wolofal) | Entwurf (2026-12-08) |
| 9 | ل | [l] | `l` | heute `l` → ل U+0644; alle Quellen | `lajj` → لَجّ (wp-wolofal) | Entwurf (2026-12-08) |
| 10 | م | [m] | `m` | heute `m` → م U+0645; alle Quellen | `maam` → مَامْ (wp-wolofal) | Entwurf (2026-12-08) |
| 11 | ن | [n] | `n` | heute `n` → ن U+0646; alle Quellen | `naan` → نَانْ (wp-wolofal) | Entwurf (2026-12-08) |
| 12 | ݧ | [ɲ] | `ñ` | heute `ñ` → ݧ U+0767, nicht im Arabischen; alle Quellen | `ñaan` → ݧَانْ (wp-wolofal) | Entwurf (2026-12-08) |
| 13 | ݝ | [ŋ] | `ŋ` | heute `ŋ` → ݝ U+075D, nicht im Arabischen; alle Quellen | `ŋaam` → ݝَامْ (wp-wolofal) | Entwurf (2026-12-08) |
| 14 | ݒ | [p] | `p` | heute `p` → ݒ U+0752, nicht im Arabischen; alle Quellen | `pepp` → ݒࣹݒّ (wp-wolofal) | Entwurf (2026-12-08) |
| 15 | ق | [q] | `q` | heute `q` → ق U+0642; alle Quellen | `naqar` → نَقَرْ (wp-wolofal) | Entwurf (2026-12-08) |
| 16 | ر | [r] | `r` | heute `r` → ر U+0631; alle Quellen | `mbaar` → مبَارْ (wp-wolofal) | Entwurf (2026-12-08) |
| 17 | س | [s] | `s` | heute `s` → س U+0633; alle Quellen | `soq` → سࣷقْ (wp-wolofal) | Entwurf (2026-12-08) |
| 18 | ت | [t] | `t` | heute `t` → ت U+062A; alle Quellen | `taar` → تَارْ (wp-wolofal) | Entwurf (2026-12-08) |
| 19 | و | [w] | `w` | heute `w` → و U+0648; zeigt auch die langen Vokale oo, óo und uu; alle Quellen | `waaw` → وَاوْ (Test) | Entwurf (2026-12-08) |
| 20 | خ | [x] [χ] | `x` | heute `x` → خ U+062E; [x] alle Quellen; [χ] wp-wolof (x~χ) (E5) | `xam` → خَمْ (wp-wolofal) | Entwurf (2026-12-08) |
| 21 | ي | [j] | `y` | heute `y` → ي U+064A; zeigt auch die langen Vokale ee, ée und ii; alle Quellen | `yaay` → يَايْ (wp-wolofal) | Entwurf (2026-12-08) |
| 22 | ◌َ | [a] [ɐ] | `a` | heute `a` → U+064E; [a] wp-wolofal, r12a-wolof; [ɐ] wp-wolof (E5) | `mag` → مَگْ (wp-wolofal) | Entwurf (2026-12-08) |
| 23 | ◌ࣵ | [a] [aː] | `à` | heute `à` → U+08F5, nicht im Arabischen; nur vor langem oder vornasaliertem Konsonanten; [a] wp-wolofal, r12a-wolof (Arabisch); [aː] wp-wolof, r12a (Latein) (E5); ein langes `àà` kennen die Quellen nicht (#334) | `màgg` → مࣵگّ (wp-wolofal) | Entwurf (2026-12-08) |
| 24 | ◌ࣹ | [ɛ] | `e` | heute `e` → U+08F9, nicht im Arabischen; alle Quellen | `kepp` → کࣹݒّ (wp-wolofal) | Entwurf (2026-12-08) |
| 25 | ◌ࣺ | [e] | `é` | heute `é` → U+08FA, nicht im Arabischen; alle Quellen | `képp` → کࣺݒّ (wp-wolofal) | Entwurf (2026-12-08) |
| 26 | ◌ࣴ | [ə] | `ë` | heute `ë` → U+08F4, nicht im Arabischen; langes `ëë` mit ع und ë-Zeichen; alle Quellen | `bët` → بࣴتْ (wp-wolofal) | Entwurf (2026-12-08) |
| 27 | ◌ِ | [i] | `i` | heute `i` → U+0650; alle Quellen | `itam` → اِتَمْ (wp-wolofal) | Entwurf (2026-12-08) |
| 28 | ◌ࣷ | [ɔ] | `o` | heute `o` → U+08F7, nicht im Arabischen; alle Quellen | `soq` → سࣷقْ (wp-wolofal) | Entwurf (2026-12-08) |
| 29 | ◌ࣸ | [o] | `ó` | heute `ó` → U+08F8, nicht im Arabischen; alle Quellen | `nób` → نࣸبْ (wp-wolofal) | Entwurf (2026-12-08) |
| 30 | ◌ُ | [u] | `u` | heute `u` → U+064F; alle Quellen | `dugub` → دُگُبْ (r12a-wolof) | Entwurf (2026-12-08) |
| 31 | ا | - | automatisch am Wortanfang vor Vokal; Teil von `aa` | heute ا U+0627 als Träger des Anfangsvokals und als Längenzeichen von aa; wp-wolofal, r12a-wolof; wp-wolof [∅]/[ʔ] | `itam` → اِتَمْ (wp-wolofal) | Entwurf (2026-12-08) |
| 32 | آ | - | `aa` am Wortanfang | heute `aa` am Wortanfang → آ U+0622; wp-wolofal, r12a-wolof | `aam` → آمْ (Test) | Entwurf (2026-12-08) |
| 33 | ع | [ʔ] | `ëë` | heute `ëë` → ◌ࣴعࣴ (ع U+0639); [ʔ] wp-wolof; wp-wolofal und r12a-wolof nennen ع für langes ëë und Vokalfolgen | `ëëb` → اࣴعࣴبْ (Test) | Entwurf (2026-12-08) |
| 34 | ◌ّ | - | doppelter Konsonant | heute doppelter Konsonant → Shadda U+0651; nie zusammen mit Sukun; wp-wolofal, r12a-wolof | `lajj` → لَجّ (wp-wolofal) | Entwurf (2026-12-08) |
| 35 | ◌ْ | - | automatisch | heute Sukun U+0652 nach Konsonant ohne Vokal; Ausnahmen bei Vornasalierung: Code und Quellen weichen am Wortende ab (#334) | `bët` → بࣴتْ (wp-wolofal) | Entwurf (2026-12-08) |
| 36 | ٠ bis ٩ | - | `0` bis `9` | heute `0` bis `9` → U+0660 bis U+0669; die Quellen nennen keine Ziffern (r12a: „TBD“) | `12` → ١٢ (Test) | Annahme (2026-12-08) |
| 37 | ، ؛ ؟ | - | `,` `;` `?` | heute → U+060C, U+061B, U+061F; r12a-wolof nennt ، ؛ ؟ | `a, b?` → اَ، بْ؟ (Test) | Entwurf (2026-12-08) |
| 38 | ث | [s] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 39 | ح | [h] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 40 | ذ | [ɟ]~[z] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 41 | ز | [ɟ]~[z] | - | heute nicht im Schema; nur in fremden Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 42 | ش | [s]~[ʃ] | - | heute nicht im Schema; nur in fremden Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 43 | ص | [s] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 44 | ض | [d] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 45 | ط | [t] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 46 | ظ | [ɟ]~[z] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 47 | غ | [ɡ] | - | heute nicht im Schema; nur in arabischen Lehnwörtern (wp-wolofal); IPA wp-wolof | - | Entwurf (2026-12-08) |
| 48 | پ | [p] | - | heute nicht im Schema; veraltet, ersetzt durch ݒ (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 49 | چ | [c] [ɲ] [ᶮɟ] | - | heute nicht im Schema; veraltet, Alternative für ݖ, ݧ und نج (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 50 | جۛ | [c] [ɲ] | - | heute nicht im Schema; veraltet, ج mit U+06DB, Alternative für ݖ und ݧ (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 51 | ڭ | [ŋ] [ɡ] | - | heute nicht im Schema; veraltet, U+06AD, Alternative für ݝ und گ (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 52 | ݤ | [ŋ] | - | heute nicht im Schema; veraltet, U+0764, Alternative für ݝ (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 53 | ݑ | [ᵐb] | - | heute nicht im Schema; veraltet, U+0751, Alternative für مب (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 54 | ڎ | [ⁿd] | - | heute nicht im Schema; veraltet, U+068E, Alternative für ند (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 55 | ݣ | [ᵑɡ] | - | heute nicht im Schema; veraltet, U+0763, Alternative für نگ; nicht zu verwechseln mit ݝ (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 56 | ◌ٜ | [ɛ] [e] | - | heute nicht im Schema; veraltet, U+065C, Alternative für ◌ࣹ und ◌ࣺ (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |
| 57 | ◌ٝ | [ɔ] | - | heute nicht im Schema; veraltet, U+065D, Alternative für ◌ࣷ (wp-wolofal, r12a-wolof) | - | Entwurf (2026-12-08) |

Weitere veraltete Verwendungen sind keine eigenen Zeichen: U+064E stand früher für à (U+08F5), U+064F für o (U+08F7) und für ó (r12a-wolof, wp-wolofal).
