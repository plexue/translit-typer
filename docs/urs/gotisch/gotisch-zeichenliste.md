# Gotisch: Zeichenliste

Stand: 2026-12-19. Status: Entwurf. Issue: #666. Thema: `docs/urs/gotisch/gotisch.md`. Format: `docs/urs-allgemein/zeichenlisten.md` (ZL-Z10), IPA nach ZL-Z11.

Quellen (ZL-B12), alle nur als Ausschnitt gelesen: Wikipedia "Gothic alphabet" (Buchstaben, IPA, Zahlenwerte, Beispielwörter aus der Spalte "Gothic name"), Wikipedia "Gothic (Unicode block)", Wiktionary "Appendix:Gothic script" (Beispiel `ƕar`), Wiktionary "Appendix:Gothic pronunciation" (Beispielwörter der Zeilen 6, 7, 11, 17, 21 und 24; Seitenstand 2025-03-06), Wiktionary "Wiktionary:Gothic transliteration" und "Wiktionary:Gothic entry guidelines". Erstquelle (Codex Argenteus) nicht gelesen. Wiktionary schreibt ō mit Makron und unterscheidet ai und aí nicht. "Heute" in der Begründung: `src/30-historic-europe.js`, Schema `got` (`noCase`). Die Spalte Eingabe zeigt die Eingaben von heute und die in `gotisch.md` bestätigten Eingaben; der Status nennt die Bestätigung.

## Buchstaben und Zusatzzeichen

| Nr. | Zeichen | IPA | Latein | Eingabe | Regel | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | 𐌰 (U+10330) | /a, aː/ | a | `a`, `ā`, `á` | - | Wikipedia: a. Heute: `a` ergibt 𐌰. Die Eingaben `ā` und `á` gelten nach GO-E7; der Code kennt sie nicht (Abweichung). | `manna` ergibt 𐌼𐌰𐌽𐌽𐌰; `dags` ergibt 𐌳𐌰𐌲𐍃 | Entwurf (2026-12-19); Eingaben `ā`, `á` bestätigt (Nutzer, GO-E7) |
| 2 | 𐌱 (U+10331) | /b/ | b | `b` | - | Wikipedia: b. Heute: `b` ergibt 𐌱. | `giba` ergibt 𐌲𐌹𐌱𐌰 | Entwurf (2026-12-19) |
| 3 | 𐌲 (U+10332) | /ɡ/ | g | `g` | - | Wikipedia: g, vor k und g auch /n/ [ŋ]. Heute: `g` ergibt 𐌲. | `giba` ergibt 𐌲𐌹𐌱𐌰; `dags` ergibt 𐌳𐌰𐌲𐍃 | Entwurf (2026-12-19) |
| 4 | 𐌳 (U+10333) | /d/ | d | `d` | - | Wikipedia: d. Heute: `d` ergibt 𐌳. | `dags` ergibt 𐌳𐌰𐌲𐍃 | Entwurf (2026-12-19) |
| 5 | 𐌴 (U+10334) | /eː/ | e | `e`, `ē` | - | Wikipedia: e (ē). Heute: `e` ergibt 𐌴. Die Eingabe `ē` gilt nach GO-E7; der Code kennt sie nicht (Abweichung). | `jēr` ergibt 𐌾𐌴𐍂 | Entwurf (2026-12-19); Eingabe `ē` bestätigt (Nutzer, GO-E7) |
| 6 | 𐌵 (U+10335) | /kʷ/ | q | `q` | - | Wikipedia: q. Heute: `q` ergibt 𐌵. | `qainōn` ergibt 𐌵𐌰𐌹𐌽𐍉𐌽 (Wiktionary, Appendix:Gothic pronunciation); `qinō` ergibt 𐌵𐌹𐌽𐍉 | Entwurf (2026-12-19) |
| 7 | 𐌶 (U+10336) | /z/ | z | `z` | - | Wikipedia: z. Heute: `z` ergibt 𐌶. | `maiza` ergibt 𐌼𐌰𐌹𐌶𐌰 (Wiktionary, Appendix:Gothic pronunciation) | Entwurf (2026-12-19) |
| 8 | 𐌷 (U+10337) | /h/ | h | `h` | - | Wikipedia: h. Heute: `h` ergibt 𐌷. | `faihu` ergibt 𐍆𐌰𐌹𐌷𐌿 | Entwurf (2026-12-19) |
| 9 | 𐌸 (U+10338) | /θ/ | þ | `th`, `þ` | - | Wikipedia: þ (th). Heute: `th` und `þ` ergeben 𐌸. Digraph siehe GO-F1. | `thiuth` ergibt 𐌸𐌹𐌿𐌸 | Entwurf (2026-12-19) |
| 10 | 𐌹 (U+10339) | /i/ | i | `i`, `í` | - | Wikipedia: i. Heute: `i` ergibt 𐌹. Die Eingabe `í` gilt nach GO-E7; der Code kennt sie nicht (Abweichung). | `giba` ergibt 𐌲𐌹𐌱𐌰; `winja` ergibt 𐍅𐌹𐌽𐌾𐌰 | Entwurf (2026-12-19); Eingabe `í` bestätigt (Nutzer, GO-E7) |
| 11 | 𐌺 (U+1033A) | /k/ | k | `k` | - | Wikipedia: k. Heute: `k` ergibt 𐌺. | `kalbō` ergibt 𐌺𐌰𐌻𐌱𐍉 (Wiktionary, Appendix:Gothic pronunciation) | Entwurf (2026-12-19) |
| 12 | 𐌻 (U+1033B) | /l/ | l | `l` | - | Wikipedia: l. Heute: `l` ergibt 𐌻. | `sauil` ergibt 𐍃𐌰𐌿𐌹𐌻 | Entwurf (2026-12-19) |
| 13 | 𐌼 (U+1033C) | /m/ | m | `m` | - | Wikipedia: m. Heute: `m` ergibt 𐌼. | `manna` ergibt 𐌼𐌰𐌽𐌽𐌰 | Entwurf (2026-12-19) |
| 14 | 𐌽 (U+1033D) | /n/ | n | `n` | - | Wikipedia: n. Heute: `n` ergibt 𐌽. | `manna` ergibt 𐌼𐌰𐌽𐌽𐌰; `winja` ergibt 𐍅𐌹𐌽𐌾𐌰 | Entwurf (2026-12-19) |
| 15 | 𐌾 (U+1033E) | /j/ | j | `j` | - | Wikipedia: j. Heute: `j` ergibt 𐌾. | `jēr` ergibt 𐌾𐌴𐍂; `winja` ergibt 𐍅𐌹𐌽𐌾𐌰 | Entwurf (2026-12-19) |
| 16 | 𐌿 (U+1033F) | /u, uː/ | u | `u`, `ū`, `ú` | - | Wikipedia: u. Heute: `u` ergibt 𐌿. Die Eingaben `ū` und `ú` gelten nach GO-E7; der Code kennt sie nicht (Abweichung). | `faihu` ergibt 𐍆𐌰𐌹𐌷𐌿; `sauil` ergibt 𐍃𐌰𐌿𐌹𐌻 | Entwurf (2026-12-19); Eingaben `ū`, `ú` bestätigt (Nutzer, GO-E7) |
| 17 | 𐍀 (U+10340) | /p/ | p | `p` | - | Wikipedia: p. Heute: `p` ergibt 𐍀. | `paida` ergibt 𐍀𐌰𐌹𐌳𐌰 (Wiktionary, Appendix:Gothic pronunciation) | Entwurf (2026-12-19) |
| 18 | 𐍁 (U+10341) | - | - | - | - | Wikipedia: kein Lautwert, Zahlenwert 90. Heute: nicht in `got`; das Schema erzeugt das Zeichen nicht (ZL-Z9). | - | Entwurf (2026-12-19) |
| 19 | 𐍂 (U+10342) | /r/ | r | `r` | - | Wikipedia: r. Heute: `r` ergibt 𐍂. | `jēr` ergibt 𐌾𐌴𐍂; `hwar` ergibt 𐍈𐌰𐍂 | Entwurf (2026-12-19) |
| 20 | 𐍃 (U+10343) | /s/ | s | `s` | - | Wikipedia: s. Heute: `s` ergibt 𐍃. | `dags` ergibt 𐌳𐌰𐌲𐍃; `sauil` ergibt 𐍃𐌰𐌿𐌹𐌻 | Entwurf (2026-12-19) |
| 21 | 𐍄 (U+10344) | /t/ | t | `t` | - | Wikipedia: t. Heute: `t` ergibt 𐍄. | `tagl` ergibt 𐍄𐌰𐌲𐌻 (Wiktionary, Appendix:Gothic pronunciation) | Entwurf (2026-12-19) |
| 22 | 𐍅 (U+10345) | /w/ | w | `w` | - | Wikipedia: w. Heute: `w` ergibt 𐍅. | `winja` ergibt 𐍅𐌹𐌽𐌾𐌰 | Entwurf (2026-12-19) |
| 23 | 𐍆 (U+10346) | /ɸ/ | f | `f` | - | Wikipedia: f. Heute: `f` ergibt 𐍆. | `faihu` ergibt 𐍆𐌰𐌹𐌷𐌿 | Entwurf (2026-12-19) |
| 24 | 𐍇 (U+10347) | /k/ | x | `x` | - | Wikipedia: x. Heute: `x` ergibt 𐍇. | `xristus` ergibt 𐍇𐍂𐌹𐍃𐍄𐌿𐍃 (Wiktionary, Appendix:Gothic pronunciation) | Entwurf (2026-12-19) |
| 25 | 𐍈 (U+10348) | /hʷ/~/ʍ/ | ƕ | `hw`, `ƕ` | - | Wikipedia: ƕ (hw). Heute: `hw` und `ƕ` ergeben 𐍈. Digraph siehe GO-F1. | `hwar` ergibt 𐍈𐌰𐍂 (Wiktionary: `ƕar` und `hwar` sind Weiterleitungen auf 𐍈𐌰𐍂) | Entwurf (2026-12-19) |
| 26 | 𐍉 (U+10349) | /oː/ | o | `o`, `ō` | - | Wikipedia: o (ō). Heute: `o` ergibt 𐍉. Die Eingabe `ō` gilt nach GO-E7; der Code kennt sie nicht (Abweichung). | `qinō` ergibt 𐌵𐌹𐌽𐍉 (Wiktionary, Gothic entry guidelines) | Entwurf (2026-12-19); Eingabe `ō` bestätigt (Nutzer, GO-E7) |
| 27 | 𐍊 (U+1034A) | - | - | - | - | Wikipedia: kein Lautwert, Zahlenwert 900. Heute: nicht in `got`; das Schema erzeugt das Zeichen nicht (ZL-Z9). | - | Entwurf (2026-12-19) |
| 28 | 𐌹̈ (U+10339 U+0308) | - | ï | `ï` | - | Wikipedia: Trema auf 𐌹 am Wortanfang oder Silbenanfang, Umschrift ï. Heute: nicht in `got`; die Eingabe `ï` ist in GO-E6 festgelegt, der Code kennt sie nicht (Abweichung). | `ïddja` ergibt 𐌹̈𐌳𐌳𐌾𐌰 (Annahme; das Wort `iddja` ist belegt) | Entwurf (2026-12-19); Eingabe bestätigt (Nutzer, GO-E6) |
| 29 | · (U+00B7) | - | - | - | - | Wikipedia: Interpunkt im Codex Argenteus. Heute: nicht in `got`. Siehe GO-F3. | - | Entwurf (2026-12-19) |
| 30 | : (U+003A) | - | - | - | - | Wikipedia: Doppelpunkt im Codex Argenteus. Heute: nicht in `got`. Siehe GO-F3. | - | Entwurf (2026-12-19) |

## Zahlenwerte (Wikipedia, nicht im Schema)

Die Buchstaben haben Zahlenwerte: 𐌰 1, 𐌱 2, 𐌲 3, 𐌳 4, 𐌴 5, 𐌵 6, 𐌶 7, 𐌷 8, 𐌸 9, 𐌹 10, 𐌺 20, 𐌻 30, 𐌼 40, 𐌽 50, 𐌾 60, 𐌿 70, 𐍀 80, 𐍁 90, 𐍂 100, 𐍃 200, 𐍄 300, 𐍅 400, 𐍆 500, 𐍇 600, 𐍈 700, 𐍉 800, 𐍊 900. Als Zahl stehen sie zwischen zwei Punkten oder mit Überstrich. Ob das Schema Zahlen erzeugt, regelt GO-F2.
