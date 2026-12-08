# Zeichenliste IPA Kaschmiri arabisch (#235)

Stand: 2026-12-08. Status: Entwurf (alle Zeilen). Die Spalte „Eingabevorschlag“ und die Angaben „heute“ geben den Stand der Karte `ks` in `src/35q-kashmiri.js` (Blob `5d5386d8`) und `tests/kashmiri.test.js` (Blob `426bdb5e`) wieder. Die IPA-Werte folgen r12a, bei abweichender Wikipedia steht deren Wert dahinter (E4). Die Zeichen folgen r12a und Wikipedia (E5). Die Liste weicht von `docs/help/daten/ks.json` (Blob `5d5de502`) ab; die JSON-Datei ist nicht angepasst (E1, E10, F7 offen). Spalten nach `docs/urs-allgemein/urs-zeichentabellen.md` (Issue #323, Z8, Z9); die Spalte Latein entfällt. Kaschmiri hat keine Groß- und Kleinschreibung (r12a), daher steht eine Form je Zeichen. Reihenfolge: 1 bis 22 einheimische Konsonanten, 23 bis 28 aspirierte, 29 bis 41 Zusatzbuchstaben, 42 bis 57 Vokale, 58 bis 60 Hilfszeichen, 61 bis 65 Zeichen, die das Schema nicht erzeugt.

## Quellen

- r12a-ks: [r12a, Arabic (Kashmiri), Nastaliq orthography notes](https://r12a.github.io/scripts/arab/ks.html) (Ausschnitt gelesen, Stand 27.04.2026; der Text bricht bei der Jazm-Position ab)
- wp-ks: [Wikipedia, Kashmiri language](https://en.wikipedia.org/wiki/Kashmiri_language) (Ausschnitt: Schrift und Laute gelesen, Grammatik nicht gelesen)
- Omniglot: [Kashmiri](https://omniglot.com/writing/kashmiri.htm) (gelesen; das Alphabet liegt nur als Datei vor, kein Vergleich möglich)
- Nicht gelesen: Library of Congress (im Code-Kommentar genannt), languages.fandom.com und eurphon.info (nicht geprüft, ob Seiten vorhanden sind)

Die Ausgaben bei „Beispiel“ hat Perplexity mit einem Nachbau von `ksWord` berechnet, nicht mit der Engine. Der Nachbau liefert für die Eingaben aus `tests/kashmiri.test.js` den erwarteten Wert und stimmt bei „(wp-ks)“ mit der Schreibung der Wikipedia-Tabelle überein (Wikipedia schreibt dort teils ك U+0643 statt ک U+06A9). Bei `h` weicht der Code ab (ه statt ہ, Issue #336). „(Annahme)“ heißt: Das Wort stammt nicht aus einer gelesenen Quelle.

## Zeichen

| Nr. | Arabisch | IPA | Eingabevorschlag | Begründung | Beispiel | Status |
|---|---|---|---|---|---|---|
| 1 | پ | [p] | `p` | heute `p` → پ U+067E; r12a, wp-ks | `pampoosh` → پَمپوش (wp-ks) | Entwurf (2026-12-08) |
| 2 | ب | [b] | `b` | heute `b` → ب U+0628; r12a, wp-ks | `bikhaaer'` → بِکھٲرؠ (wp-ks) | Entwurf (2026-12-08) |
| 3 | ت | [t] [t̪] | `t` | heute `t` → ت U+062A; [t] r12a, [t̪] wp-ks (E4) | `puut` → پوٗت (wp-ks) | Entwurf (2026-12-08) |
| 4 | د | [d] [d̪] | `d` | heute `d` → د U+062F; [d] r12a, [d̪] wp-ks (E4) | `dukaan` → دُکان (Annahme; wp-ks schreibt ك) | Entwurf (2026-12-08) |
| 5 | ٹ | [ʈ] | `tt` | heute `tt` → ٹ U+0679; r12a, wp-ks | `ttuup'` → ٹوٗپؠ (wp-ks) | Entwurf (2026-12-08) |
| 6 | ڈ | [ɖ] | `dd` | heute `dd` → ڈ U+0688; r12a, wp-ks | `ddoedd` → ڈۄڈ (wp-ks) | Entwurf (2026-12-08) |
| 7 | ک | [k] | `k` | heute `k` → ک U+06A9; r12a, wp-ks | `kaaeshur` → کٲشُر (Test, r12a) | Entwurf (2026-12-08) |
| 8 | گ | [ɡ] | `g` | heute `g` → گ U+06AF; r12a, wp-ks | `gaash` → گاش (wp-ks) | Entwurf (2026-12-08) |
| 9 | ژ | [t͡s] | `ts` | heute `ts` → ژ U+0698 (in Kaschmiri [t͡s], nicht [ʒ]); r12a, wp-ks | `tsaer` → ژٔر (wp-ks) | Entwurf (2026-12-08) |
| 10 | چ | [t͡ʃ] | `ch` | heute `ch` → چ U+0686; r12a, wp-ks | `chaan` → چان (Annahme) | Entwurf (2026-12-08) |
| 11 | ج | [d͡ʒ] | `j` | heute `j` → ج U+062C; r12a, wp-ks | `Haajath` → حاجَتھ (wp-ks) | Entwurf (2026-12-08) |
| 12 | س | [s] | `s` | heute `s` → س U+0633; r12a, wp-ks | `srinagar` → سرِنَگَر (Test) | Entwurf (2026-12-08) |
| 13 | ز | [z] | `z` | heute `z` → ز U+0632; r12a, wp-ks | `zaaman` → زامَن (wp-ks) | Entwurf (2026-12-08) |
| 14 | ش | [ʃ] | `sh` | heute `sh` → ش U+0634; r12a, wp-ks | `reesh` → ریش (wp-ks) | Entwurf (2026-12-08) |
| 15 | ہ | [h] | `h` | r12a und wp-ks: ہ U+06C1 (E5); heute `h` → ه U+0647 (Issue #336) | `huun` → ہوٗن (wp-ks); heute هوٗن | Entwurf (2026-12-08) |
| 16 | م | [m] | `m` | heute `m` → م U+0645; r12a, wp-ks | `moor` → مور (wp-ks) | Entwurf (2026-12-08) |
| 17 | ن | [n] | `n` | heute `n` → ن U+0646; r12a, wp-ks (dort auch [◌̃], [ŋ]) | `nab` → نَب (wp-ks) | Entwurf (2026-12-08) |
| 18 | و | [w] [ʋ] | `w` | heute `w` → و U+0648; [w] [ʋ] r12a, [ʋ] wp-ks | `qaashwy` → قاشوٕ (wp-ks) | Entwurf (2026-12-08) |
| 19 | ر | [r] | `r` | heute `r` → ر U+0631; r12a, wp-ks | `reesh` → ریش (wp-ks) | Entwurf (2026-12-08) |
| 20 | ل | [l] | `l` | heute `l` → ل U+0644; r12a, wp-ks | `Zaaelim` → ظٲلِم (wp-ks) | Entwurf (2026-12-08) |
| 21 | ی | [j] | `y` vor Vokal | heute `y` vor Vokal → ی U+06CC, sonst Vokal [ɨ] (Zeile 46); r12a, wp-ks; fehlt in `ks.json` (E6) | `ya` → یَ (Test) | Entwurf (2026-12-08) |
| 22 | ؠ | [◌ʲ] | `'` nach Konsonant | heute `'` nach Konsonant → ؠ U+0620 (Palatalisierung); r12a, wp-ks („ؠ“) | `bikhaaer'` → بِکھٲرؠ (wp-ks) | Entwurf (2026-12-08) |
| 23 | پھ | [pʰ] | `ph` | heute `ph` → پ + ھ U+06BE; r12a, wp-ks | `phal` → پھَل (wp-ks) | Entwurf (2026-12-08) |
| 24 | تھ | [tʰ] [t̪ʰ] | `th` | heute `th` → ت + ھ; [tʰ] r12a, [t̪ʰ] wp-ks (E4) | `thaael'` → تھٲلؠ (wp-ks) | Entwurf (2026-12-08) |
| 25 | ٹھ | [ʈʰ] | `tth` | heute `tth` → ٹ + ھ; r12a, wp-ks | `tthuul` → ٹھوٗل (wp-ks) | Entwurf (2026-12-08) |
| 26 | کھ | [kʰ] | `kh` | heute `kh` → ک + ھ; r12a, wp-ks | `khoer` → کھۄر (wp-ks) | Entwurf (2026-12-08) |
| 27 | ژھ | [t͡sʰ] | `tsh` | heute `tsh` → ژ + ھ; r12a, wp-ks | `tshaan` → ژھان (Annahme) | Entwurf (2026-12-08) |
| 28 | چھ | [t͡ʃʰ] | `chh` | heute `chh` → چ + ھ; r12a, wp-ks | `chhaan` → چھان (wp-ks) | Entwurf (2026-12-08) |
| 29 | ق | [k] [q] | `q` | heute `q` → ق U+0642; nur in Lehnwörtern; [k] r12a, [q] wp-ks (E4) | `qaashwy` → قاشوٕ (wp-ks) | Entwurf (2026-12-08) |
| 30 | خ | [x] [kʰ] | `x` | heute `x` → خ U+062E; nur in Lehnwörtern; [x] und [kʰ] r12a, [x]~[kʰ] wp-ks | `xatar` → خَتَر (Annahme) | Entwurf (2026-12-08) |
| 31 | ف | [f] [pʰ] | `f` | heute `f` → ف U+0641; nur in Lehnwörtern; [f] r12a, [f]~[pʰ] wp-ks (E4) | `firin'` → فِرِنؠ (wp-ks) | Entwurf (2026-12-08) |
| 32 | غ | [ɡ] [ɣ] | `gh` | heute `gh` → غ U+063A; nur in Lehnwörtern; [ɡ] r12a, [ɣ]~[ɡ] wp-ks (E4) | `ghaaen` → غٲن (wp-ks, Buchstabenname) | Entwurf (2026-12-08) |
| 33 | ع | [ʔ] | `` ` `` | heute `` ` `` → ع U+0639; nur in Lehnwörtern und als Träger des Anfangsvokals; r12a [ʔ], wp-ks stumm | `` `aqyl `` → عَقٕل (wp-ks) | Entwurf (2026-12-08) |
| 34 | ص | [s] | `S` | heute `S` → ص U+0635; nur in Lehnwörtern; r12a, wp-ks | `Saaf` → صاف (Annahme) | Entwurf (2026-12-08) |
| 35 | ط | [t] [t̪] | `T` | heute `T` → ط U+0637; nur in Lehnwörtern; [t] r12a, [t̪] wp-ks (E4) | `Taa` → طا (Annahme) | Entwurf (2026-12-08) |
| 36 | ض | [z] | `D` | heute `D` → ض U+0636; nur in Lehnwörtern; r12a, wp-ks | `Daaemiin` → ضٲمیٖن (wp-ks) | Entwurf (2026-12-08) |
| 37 | ظ | [z] | `Z` | heute `Z` → ظ U+0638; nur in Lehnwörtern; r12a, wp-ks | `Zaaelim` → ظٲلِم (wp-ks) | Entwurf (2026-12-08) |
| 38 | ح | [h] | `H` | heute `H` → ح U+062D; nur in Lehnwörtern; r12a, wp-ks | `Haajath` → حاجَتھ (wp-ks) | Entwurf (2026-12-08) |
| 39 | ث | [s] | `s~` | heute `s~` → ث U+062B; nur in Lehnwörtern; r12a, wp-ks | `s~aabit` → ثابِت (Annahme) | Entwurf (2026-12-08) |
| 40 | ذ | [z] | `z~` | heute `z~` → ذ U+0630; nur in Lehnwörtern; r12a, wp-ks | `z~akar` → ذَکَر (Annahme) | Entwurf (2026-12-08) |
| 41 | ڑ | [ɽ] | `rr` | heute `rr` → ڑ U+0691; nur in Wörtern fremder Herkunft; r12a, wp-ks | `rr` → ڑ (Annahme) | Entwurf (2026-12-08) |
| 42 | ◌َ | [a] | `a` | heute `a` → U+064E, am Wortanfang اَ; r12a, wp-ks | `nab` → نَب (wp-ks) | Entwurf (2026-12-08) |
| 43 | ا | [aː] | `aa` | heute `aa` → ا U+0627, am Wortanfang آ U+0622; r12a, wp-ks | `zaaman` → زامَن (wp-ks) | Entwurf (2026-12-08) |
| 44 | ◌ِ | [i] | `i` | heute `i` → U+0650, am Wortanfang اِ; r12a, wp-ks | `firin'` → فِرِنؠ (wp-ks) | Entwurf (2026-12-08) |
| 45 | یٖ | [iː] | `ii` | heute `ii` → ی + U+0656, am Wortende ی; am Anfang ایٖ; r12a, wp-ks | `Daaemiin` → ضٲمیٖن (wp-ks) | Entwurf (2026-12-08) |
| 46 | ◌ٕ | [ɨ] | `y` (nicht vor Vokal) | heute `y` → U+0655, am Wortanfang إ; r12a, wp-ks | `maryg` → مَرٕگ (r12a, `مَرٕگ` als Annahme aus der Schreibung) | Entwurf (2026-12-08) |
| 47 | ◌ٟ | [ɨː] | `yy` | heute `yy` → U+065F, am Wortanfang اٟ; r12a, wp-ks | `tyyr` → تٟر (wp-ks) | Entwurf (2026-12-08) |
| 48 | ◌ُ | [u] | `u` | heute `u` → U+064F, am Wortanfang اُ; r12a, wp-ks | `puj` → پُج (wp-ks) | Entwurf (2026-12-08) |
| 49 | وٗ | [uː] | `uu` | heute `uu` → و + U+0657; r12a, wp-ks | `puut` → پوٗت (wp-ks) | Entwurf (2026-12-08) |
| 50 | یٚ | [e] | `e` | heute `e` → ی + U+065A, am Wortende ے + U+065A; r12a, wp-ks | `me` → مےٚ (wp-ks) | Entwurf (2026-12-08) |
| 51 | ی | [eː] | `ee` | heute `ee` → ی, am Wortende ے U+06D2; r12a, wp-ks | `reesh` → ریش (wp-ks) | Entwurf (2026-12-08) |
| 52 | وٚ | [o] | `o` | heute `o` → و + U+065A (E7); wp-ks schreibt ۆ U+06C6, r12a empfiehlt die zerlegte Form | `dob` → دوٚب (Annahme; wp-ks دۆب) | Entwurf (2026-12-08) |
| 53 | و | [oː] | `oo` | heute `oo` → و U+0648; r12a, wp-ks | `moor` → مور (wp-ks) | Entwurf (2026-12-08) |
| 54 | ◌ٔ | [ə] | `ae` | heute `ae` → U+0654, am Wortanfang أ; r12a, wp-ks | `tsaer` → ژٔر (wp-ks) | Entwurf (2026-12-08) |
| 55 | ٲ | [əː] | `aae` | heute `aae` → ٲ U+0672; r12a, wp-ks | `kaaeshur` → کٲشُر (Test, r12a) | Entwurf (2026-12-08) |
| 56 | ۄ | [ɔ] | `oe` | heute `oe` → ۄ U+06C4, am Wortanfang اۄ; r12a, wp-ks | `goelaab` → گۄلاب (wp-ks) | Entwurf (2026-12-08) |
| 57 | ۄا | [ɔː] | `ooe` | heute `ooe` → ۄ + ا, am Wortanfang اۄا; r12a, wp-ks | `sooed` → سۄاد (wp-ks) | Entwurf (2026-12-08) |
| 58 | ا | - | automatisch am Wortanfang vor Vokal | heute `a` am Wortanfang → اَ; r12a: Träger des Anfangsvokals (oder ع in Lehnwörtern) | `a` → اَ (Test) | Entwurf (2026-12-08) |
| 59 | ں | [◌̃] | `~` am Wortende nach Vokal | heute `~` am Wortende → ں U+06BA; r12a, wp-ks | `ba~` → بَں (Test) | Entwurf (2026-12-08) |
| 60 | نْ | [◌̃] | `~` im Wort nach Vokal | heute `~` im Wort → ن + Jazm U+0652; r12a | `ba~b` → بَنْب (Test) | Entwurf (2026-12-08) |
| 61 | ۰ bis ۹ | - | - | heute nicht im Schema, Ziffern bleiben unverändert; Ziel in Issue #337 (E9); r12a: einheimische Ziffern | - | Entwurf (2026-12-08) |
| 62 | ۔ ، ؛ ؟ | - | - | heute nicht im Schema; Ziel in Issue #337 (E9); r12a nennt ۔ ، ؛ ؟ und weitere | - | Entwurf (2026-12-08) |
| 63 | ◌ْ | - | - | heute nicht im Schema; Jazm über dem mittleren -r und -j in Silbenanfängen (r12a, Abschnitt „Medials“); Reihenfolge mit dem Vokalzeichen ist bei r12a offen | - | Entwurf (2026-12-08) |
| 64 | ء | [ʔ] | - | heute nicht im Schema; nur in der Alphabetzeile von wp-ks, bei r12a nicht genannt | - | Annahme (2026-12-08) |
| 65 | ◌ّ | - | - | heute nicht im Schema; Gemination, r12a: unklar, ob im Kaschmiri verwendet (nur Hinweis) | - | Annahme (2026-12-08) |
