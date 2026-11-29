# Alttürkisch (Orkhon), Entscheidungen Version 1.8.0

Stand: 2026-11-29. Teil 4 von 4 (sonstige Schriften). Status: bestätigt (Fragen O1 bis O3 vom Nutzer am 2026-11-29 beantwortet). Umgesetzt in den Commits `0fddd94` (Konverter, Beispiele, Hinweis, Tests) und `4316711` (engine.js, golden.json, Schriftlinks). 240 von 240 Tests bestanden, Browsertest bestanden (Meldung des Nutzers).
Schema-ID: `otk` (nicht `ota`, das ist Ottomanisch). Region: Zentralasien. Schriftgruppe: Runen und Ogham.
Block: U+10C00 bis U+10C4F (außerhalb der Basisebene), Richtung rechts nach links. Nur Orkhon-Zeichen, die Yenisei-Varianten entfallen (Ausnahme: e, siehe Entscheidung 8).
Quellen: Wikipedia (Old Turkic script, vollständig gelesen: Alphabettabelle nach Thomsen 1893, Gabain 1941 und Tekin 1968), Unicode-Zeichennamen (Block Old Turkic), TODO-1.8.0.md.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| 1 | Richtung | rechts nach links (Schema `rtl`) | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 2 | Vokale | `a o u i e`, `ae oe ue` für ä ö ü (ä ö ü selbst ebenso), `ı` oder `ii` für ı; `y` und `j` sind der Halbvokal | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 3 | Konsonanten | `ch sh ng ny z m p`; `k` und `q` bilden eine Reihe, `g` und `gh` eine | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 4 | Hart oder weich | das Programm wählt aus den Vokalen des Wortes; ohne Vokal hart; `~` erzwingt weich | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 5 | Vokale schreiben | alle eingetippten Vokale werden geschrieben | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 6 | Ligaturen | automatisch (ič/či, ıq/qı, nč, ny, lt, nt, aš, ot/ut, baš, oq, ök), die längste Folge gewinnt, `\\` unterdrückt | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 7 | Leerzeichen | werden zum Worttrenner U+205A (Wikipedia nennt als Alternative den Ring U+2E30) | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 8 | e (Frage O1) | Zeichen U+10C05 (YENISEI E, in Wikipedia unter den Vokalen als e geführt). Der Plan nennt „𐠅“ als Ausnahme für e; das ist U+10805 (kein Alttürkisch) und damit ein Tippfehler im Plan | bestätigt (Nutzer) | 2026-11-29 |
| 9 | Harmonie (Frage O2) | Vokale: hart `a o u ı`, weich `ae oe ue i e`; bei gemischten Wörtern entscheidet der erste Vokal | bestätigt (Nutzer) | 2026-11-29 |
| 10 | Bedingung der Ligaturen (Frage O3) | wie Tabelle 4 (hart, weich, beide); eindeutig belegt sind nur oq (hart) und ök (weich) | bestätigt (Nutzer) | 2026-11-29 |
| 11 | Nicht aufgenommen | ORKHON OP (U+10C30), alle Yenisei-Buchstaben außer E; `h v w f x` bleiben unverändert | umgesetzt (Nutzer meldet Browsertest ok) | 2026-11-29 |
| 12 | Zusätzliche Eingabeformen | č → `ch`, š → `sh`, ŋ → `ng` werden angenommen | umgesetzt (Nutzer meldet Browsertest ok) | 2026-11-29 |
| 13 | Ziffern, Satzzeichen | unverändert (außer Leerzeichen) | Annahme | 2026-11-29 |
| 14 | Tabellen 1 bis 4, Beispiele, Hinweis | umgesetzt wie unten; Browsertest bestanden | umgesetzt (Nutzer meldet Browsertest ok) | 2026-11-29 |
| 15 | Schriftart | Noto Sans Old Turkic (bei Google Fonts vorhanden); Link in `index.html`, Eintrag in `style.css` und `NOTICE.md` | umgesetzt | 2026-11-29 |

## Quellenlage

- Wikipedia: Das Alttürkische ist synharmonisch; viele Konsonantenzeichen stehen in zwei Reihen, eine für hintere Vokale (Index 1) und eine für vordere (Index 2), nach Thomsen (1893). Vokale: a/ä, ı/i, e, o/u, ö/ü.
- Die Tabelle der Quelle führt die Ligaturen ič/či, ıq/qı, -nč, -nj/ny, -lt, -nt, aš, ot/ut und baš; oq steht in der Reihe der hinteren, ök in der Reihe der vorderen Vokale. Aš ist nach Gabain (1941) belegt, baš nach Tekin (1968).
- Beispiel der Quelle: Täñri als t² ñ r² i (ohne ä).
- Die Quelle nennt für das Zeichen ENG die Lesungen ñ, ň, ŋ; für das Paar „γ/g“ steht γ bei den hinteren Vokalen. Die Zuordnung `g`/`gh` folgt dem Plan.
- Ob eine Ligatur nur bei hartem oder weichem Wort steht, folgt bei oq und ök aus der Quelle; bei den übrigen (Tabelle 4) ist es eine Ableitung aus dem Vokal der Ligatur.
- Als Worttrenner nennt die Quelle den Doppelpunkt U+205A, teils den Ring U+2E30.

## Regeln

1. Innerhalb eines Wortes wird nach Entscheidung 9 die Reihe gewählt. Ein Wort endet bei Leerzeichen, Zeilenumbruch oder Satzzeichen.
2. Die längste Folge gewinnt: Ligaturen (Tabelle 4) vor Digraphen (`ch sh ng ny`) vor Einzelbuchstaben. `\\` unterdrückt eine Ligatur oder einen Digraphen und wird nicht ausgegeben.
3. Hart oder weich: Das Wort ist weich, wenn der erste Vokal `ae oe ue i e` ist, sonst hart. Ohne Vokal ist das Wort hart. `~` direkt nach einem Konsonanten erzwingt dessen weiche Form.
4. Alle eingetippten Vokale werden geschrieben (Tabelle 1).
5. Leerzeichen ergeben U+205A. Zeilenumbrüche bleiben.
6. Alles andere (Ziffern, Satzzeichen, nicht erkannte Buchstaben) bleibt unverändert.

## Tabelle 1: Vokale

| Eingabe | Zeichen | Unicode-Name | Anmerkung |
|---------|---------|--------------|-----------|
| a, ae (ä) | 𐰀 | U+10C00 ORKHON A | a und ä gleich |
| i, ii (ı) | 𐰃 | U+10C03 ORKHON I | i und ı gleich |
| o, u | 𐰆 | U+10C06 ORKHON O |  |
| oe (ö), ue (ü) | 𐰇 | U+10C07 ORKHON OE |  |
| e | 𐰅 | U+10C05 YENISEI E | einziger Yenisei-Buchstabe, bestätigt (O1) |

## Tabelle 2: Konsonantenpaare (hart, weich)

| Eingabe | hart | weich |
|---------|------|-------|
| b | 𐰉 ORKHON AB | 𐰋 ORKHON AEB |
| d | 𐰑 ORKHON AD | 𐰓 ORKHON AED |
| g, gh | 𐰍 ORKHON AG | 𐰏 ORKHON AEG |
| l | 𐰞 ORKHON AL | 𐰠 ORKHON AEL |
| n | 𐰣 ORKHON AN | 𐰤 ORKHON AEN |
| r | 𐰺 ORKHON AR | 𐰼 ORKHON AER |
| s | 𐰽 ORKHON AS | 𐰾 ORKHON AES |
| t | 𐱃 ORKHON AT | 𐱅 ORKHON AET |
| y, j | 𐰖 ORKHON AY | 𐰘 ORKHON AEY |
| k, q | 𐰴 ORKHON AQ | 𐰚 ORKHON AEK |

## Tabelle 3: Konsonanten ohne Reihe

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| ch | 𐰲 | ORKHON EC |
| sh | 𐱁 | ORKHON ESH |
| ng | 𐰭 | ORKHON ENG |
| ny | 𐰪 | ORKHON ENY |
| z | 𐰔 | ORKHON EZ |
| m | 𐰢 | ORKHON EM |
| p | 𐰯 | ORKHON EP |

## Tabelle 4: Ligaturen

| Eingabe | Zeichen | Unicode-Name | Wortart (bestätigt, O3) |
|---------|---------|--------------|-------------------------|
| ich, chi | 𐰱 | ORKHON IC | weich |
| ıq, qı (iiq, qii) | 𐰶 | ORKHON IQ | hart |
| nch | 𐰨 | ORKHON ENC | beide |
| lt | 𐰡 | ORKHON ELT | beide |
| nt | 𐰦 | ORKHON ENT | beide |
| ash | 𐰿 | ORKHON ASH | hart |
| ot, ut | 𐱇 | ORKHON OT | hart |
| bash | 𐱈 | ORKHON BASH | hart |
| oq, uq | 𐰸 | ORKHON OQ | hart |
| oek, uek (ök, ük) | 𐰜 | ORKHON OEK | weich |

## Beispiele, Hinweis und Umsetzung

- Beispiele (eigene Wörter): `src/40g-texts-sonstige.js`. Zeile 1: tengri, bilge kagan, oguz, otuz, kul tegin (ergibt 𐱅𐰅𐰭𐰼𐰃 und so weiter, Leerzeichen als ⁚). Zeile 2: Wörter mit Ligaturen und Digraphen (bashliq, tashi, otuz, oq, ötüken, qilich, anchi, alt, qant). Die dritte Zeile ist das Alphabet in der Eingabeschreibung.
- Konverter: `src/35v-old-turkic.js`; Registrierung: `src/47o-register-sonstige.js`; Tests: `tests/old-turkic.test.js`. Hinweis höchstens 700 Zeichen (Testgrenze), letzter Satz „Nicht von Muttersprachlern geprüft.“
- `tests/golden.json`: acht neue Zeilen für `otk`, keine Zeile gelöscht.

## Offene Punkte (auch in TODO.md eintragen)

- Historische Schreibung mit ausgelassenen mittleren Vokalen als Schalter oder Automatik (steht schon unter Ideen in `TODO.md`).
- Yenisei-Buchstaben und ORKHON OP nicht aufgenommen.
- Bedingungen der Ligaturen außer oq und ök und die Wahl hart oder weich bei gemischten Wörtern sind nicht aus einer Quelle belegt (vom Nutzer bestätigt, aber Ableitung).
- `~` in den Konvertern der übrigen Schriften nicht belegt? Vor dem Release durchsuchen (offen aus TODO-1.8.0.md).
