# Awarisch (av)

Datum: 2026-12-12. Status: Entwurf. Issue: #396 (Teil von #386). Vorbild: `docs/urs/inguschisch/inguschisch.md` (Issue #390) und `docs/urs/kabardinisch/kabardinisch.md` (Issue #172).

Zeichenliste: awarisch-zeichenliste.md. Fragen: awarisch-fragen.md.

Grundlage: Wikipedia (en), Avar language (Abschnitt Cyrillic alphabet) und Omniglot (Beispieltext). Die Eingabe nach der Aussprache steht in der Zeichenliste und ist vom Nutzer am 2026-12-12 ausdrücklich bestätigt (AV1). Die Fassung vom 2026-12-11 folgte dem Bestand der Dagestan-Schemata im Code.

Gelesen am 2026-12-11: `av` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) ist `cyrj(...)` mit den Zusatztasten `c`, `|`, `q`, `x`, `y`, `j` und zeichengleich mit `kbd`. Die Dagestan-Kürzel `gh`, `h`, `kj`, `xq`, `xj` stehen in `src/32-cyrillic-kartvelian.js` (Blob-SHA 293a83917b192a7e7a69c96680494bc3cb4fc4e7), `lq` in `src/33a-cyrillic-v65.js` (Blob-SHA 63ee41d056505217b0e46e081dfe369af1455508), die Basis in `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-12: Entwurf. Die Eingaben aller 57 Zeilen der Zeichenliste sind vom Nutzer ausdrücklich bestätigt. IPA, Latein und Beispiele sind nicht ausdrücklich bestätigt. Alle Zuordnungen sind Dokumentationsentscheidungen, nicht gegen die Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| AV1 | Welche Eingabe gilt? | Eingabe nach der Aussprache laut Zeichenliste: Ejektive und Palochka mit `'`, Digraphe nach dem ähnlichsten Laut in Tschetschenisch, Inguschisch und Kabardinisch, Ь auf dem Backtick, Ъ auf zwei Backticks. Sie ersetzt den Bestand der Dagestan-Schemata (`gh`, `h`, `q`, `kj`, `xq`, `xj`, `lq`, Palochka `\|`), soweit sie abweicht. Der Code ist noch nicht angepasst. Heute ergibt `h` bei `av` х, künftig гь | bestätigt (2026-12-12) |
| AV2 | Welche Zeichen stehen in der Zeichenliste? | Die 57 Einträge der Wikipedia-Tabelle (von Hand gezählt) | Annahme (2026-12-11) |
| AV3 | Doppelbuchstaben? | Eigene Zeilen mit eigener Eingabe: Кк `kk`, КӀкӀ `kk'`, Лълъ `llh`, Сс `ss`, Хх `xx`, Хьхь `xx'`, Цц `cc`, ЦӀцӀ `cc'`, Чч `cch`, ЧӀчӀ `cch'`. Bei Kollisionen gewinnt die längere Folge (AV9) | Eingabe bestätigt (2026-12-12) |
| AV4 | Palochka und Ausgabe | Eingabe `'`. Ausgabe nach `docs/urs-1.8.8/palochka.md` B3, Standard: Ӏ (U+04C0), wenn direkt danach ein Großbuchstabe folgt oder das Wortende eines komplett großgeschriebenen Wortes erreicht ist, sonst ӏ (U+04CF). Bei den Doppelbuchstaben mit zwei Palochka (`kk'`, `cc'`, `cch'`) gilt die Regel für jede Palochka einzeln (Titlecase `Kk'a` → Кӏкӏа). Das Dropdown mit "Nur groß" und "Nur klein" folgt mit #170 | Eingabe bestätigt (2026-12-12); Ausgabe nach B3-Standard und Doppelbuchstaben bestätigt (Nutzer 2026-12-12) |
| AV5 | Trenner | `\` trennt, wo eine Folge mit zwei Einzelbuchstaben kollidiert, wie im ganzen Projekt, zum Beispiel `s\h` für с+гь, `x\h` für х+гь, `l\lh` für л+лъ, `k\k'` für к+кӏ (Muster Tschetschenisch T7 und T8) | Trenner bestätigt (2026-12-12); Beispiele Annahme |
| AV6 | Welche Schriften? | Nur Kyrillisch. Die Lateinschrift (1928 bis 1938) und die arabische Ajam-Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |
| AV7 | Verhältnis zu Kabardinisch | `av` bekommt eine eigene Tabelle und ist nicht mehr zeichengleich mit `kbd` | bestätigt (2026-12-12) |
| AV8 | Е und Э | `e` im Wort und am Wortende ergibt е, `ye` ergibt е, `e` am Wortanfang ergibt э, `eh` ergibt э. Wortanfang: Zeilenanfang und nach Leerzeichen, Ziffern, Bindestrich und Satzzeichen, auch nach `"`. Kein Wortanfang: nach `'`, `` ` `` und `\`, dort ergibt `e` е | bestätigt (2026-12-12) |
| AV9 | Längste Übereinstimmung | Bei den Digraphen gewinnt die längste Folge: `kk'`, `llh`, `xx'`, `cc'`, `cch` und `cch'` gegen ihre Einzelfolgen, `tl'` gegen `tl`. Kollisionen löst der Trenner (AV5) | Annahme (2026-12-12) |

## Hinweise

- Laut Wikipedia ist das Alphabet das russische plus die Palochka. Die Tabelle führt Гъ, Гь, Кь, Лъ, Хъ, Хь und weitere als eigene Buchstaben.
- Das Kyrillische Гь ist [h], das Kyrillische Хь ist [x]: Die Zeichen klingen anders als sie aussehen.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen), besonders den Wortanfang bei `e` (AV8) und die längste Übereinstimmung (AV9).
- Palochka: Codepoint nach `palochka.md` B2 (Entwurf).
- Beispiele: nach B11 (Entwurf), Annahme-Beispiele markiert, mit eigenem Mapper berechnet, nicht mit der Engine.
- Frage F4 in `awarisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "awarisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #396: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Avar language: https://en.wikipedia.org/wiki/Avar_language | Ausschnitt (Cyrillic alphabet, Latein- und Arabisch-Tabelle) |
| Omniglot: https://omniglot.com/writing/avar.htm | Ausschnitt (Alphabettabelle nur als Bild; Beispieltext gelesen) |
| Fandom: https://languages.fandom.com/wiki/Avar | nicht abgerufen |
| KNAB/ISO 9, EURPhon | nicht gelesen |
| Wikipedia (de) | Link nicht geprüft, nicht gelesen |
