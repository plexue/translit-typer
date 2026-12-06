# Serbisch und Bosnisch: Zeichenliste und Schema

Stand: 06.12.2026. Issue #274, Meilenstein 1.8.4. Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `serbisch-zeichenliste.md`. Fragen und Widersprüche: `serbisch-fragen.md`. Zusammenhänge: `montenegrinisch.md` (M9, M11 bis M13, M15, M16), `docs/urs-1.8.5/varianten.md` (D8) und `docs/urs-allgemein/urs-beispiele.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Serbian Cyrillic alphabet](https://en.wikipedia.org/wiki/Serbian_Cyrillic_alphabet) | vollständig (Tastaturabschnitt ohne Inhalt) |
| [mylanguages.org: Serbian Alphabet](https://mylanguages.org/serbian_alphabet.php) | vollständig (30 Buchstaben mit IPA) |
| [Omniglot: Serbian](https://www.omniglot.com/writing/serbian.htm) | Ausschnitt (Seitentext mit Beispieltext in Kyrillisch und Latein gelesen; Alphabettabellen und Excel nicht lesbar) |
| [Wikipedia en: Gaj's Latin alphabet](https://en.wikipedia.org/wiki/Gaj%27s_Latin_alphabet) | zuletzt für Montenegrinisch vollständig gelesen, nicht neu gelesen |
| `src/00-cyrillic-basis.js` (Karte `sr`, Stand `main`) | vollständig |
| `src/33a-cyrillic-v65.js` (Karte `bs`, Blob `63ee41d0`, Branch `serbisch-makedonisch`) | vollständig |
| `docs/urs-1.8.5/varianten.md`, `docs/urs-1.8.5/bsc.md` (Branch `docs-urs-bsc-qwxy`) | vollständig |
| `src/48a-montenegrin.js`, `src/32-cyrillic-kartvelian.js` (Eintrag `cnr`) | Ausschnitt (nur Suchtreffer) |
| Hinweise, App-Beispiele, `tests/golden.json` zu `sr` und `bs` | nicht gelesen (Codesuche nach `data-for="sr"` ohne Treffer; `tests/golden.json` nicht gefunden) |
| [eurphon.info](https://eurphon.info/) | Ausschnitt (Startseite gelesen; Einträge „Serbian (Standard Ekavian)“ und „Croatian“ vorhanden, Link-Adressen nicht ermittelt) |
| languages.fandom.com | nicht gelesen |

## Ist-Stand

- Die Karte `sr` ist `CORE` (a b v d e z k l m n o p r s t u f) plus `g h i j c č ć š ž đ` und die Aliase `ch sh zh dj dž dzh lj nj` (`src/00-cyrillic-basis.js`). `q`, `w`, `x`, `y` sind nicht abgebildet.
- `bs` (Label „Bosnisch (Kyrillisch)“) hat in `src/33a-cyrillic-v65.js` dieselben Schlüssel und Werte wie `sr`; `q`, `w`, `x`, `y` fehlen auch dort.
- Für `cnr` ist `q w x y` samt Großschreibung seit PR #278 in `main` (`src/32b-montenegrin.js`, `src/48a-montenegrin.js`, Konverter und Nachbearbeitung je Schema-Id). Laut Suchtreffer steht `cnr` zusätzlich in `src/32-cyrillic-kartvelian.js` als `SCHEMES.sr.map` plus `ś` und `ź`; ob `32b` diesen Eintrag überschreibt, ist nicht gelesen (Frage F9).
- `varianten.md` D8: `sr` und `bs` werden in 1.8.5 durch `bsc` ersetzt; `bsc.md` (B1 bis B3) liegt nur auf dem Branch `docs-urs-bsc-qwxy`.
- Nicht gelesen: Hinweise, App-Beispiele, Schriftart, Tests zu `sr` und `bs`.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| S1 | Ablage: `docs/urs-1.8.4/`, Issue #274, Meilenstein 1.8.4. Dateien: `serbisch.md`, `serbisch-zeichenliste.md`, `serbisch-fragen.md`. | bestätigt | 06.12.2026 |
| S2 | Eine URS für `sr` und `bs` (gleiche Karte). | bestätigt | 06.12.2026 |
| S3 | Zeitpunkt (Variante A): `sr` und `bs` bekommen `q w x y` und die Großschreibung jetzt in 1.8.4, wie `cnr`. `bsc` übernimmt die Karte in 1.8.5 mit dem Ersatz von `sr` und `bs`. Überholt den Teil von M16 („`sr` und `bs` bleiben in 1.8.4 unverändert“) und B3 in `bsc.md`; die Anpassung von `bsc.md` steht aus. | bestätigt | 06.12.2026 |
| S4 | IPA: Gaj's Latin alphabet (breite Werte), wie bei Montenegrinisch. Abweichende Werte der Wikipedia-Seite und von mylanguages.org stehen im Kopf der Zeichenliste. | bestätigt | 06.12.2026 |
| S5 | Ein Branch `serbisch-makedonisch` für Doku und Code, ein PR direkt nach `main`. Erst `docs/`, dann Code. | bestätigt | 06.12.2026 |
| S6 | `q w x y` und die Großschreibung nach M11 bis M13 (B1 und B2 in `bsc.md`, bestätigt am 06.12.2026 für `bsc`; Übertragung auf `sr` und `bs` durch S3). | bestätigt | 06.12.2026 |
| S7 | Zeichenliste, Abschnitte A bis E: Eingaben aus der Karte, Beispiele aus Omniglot oder als Annahme. | Entwurf | 06.12.2026 |
| S8 | Die Aliase `ch`, `sh`, `zh`, `dzh` bleiben (wie M7 bei Montenegrinisch). Der Alias `dj` ist in Gaj's Latin alphabet belegt und von dieser Entscheidung nicht eigens erfasst. | bestätigt | 06.12.2026 |

## Offene Punkte

- Tabelle durchgehen (Link zum Bearbeiten auf GitHub folgt nach dem Entwurf), danach Vorschlag eines Layout-Tests im Browser. In `serbisch-zeichenliste.md` Abschnitt B steht die Statusspalte der vier Aliase noch auf „Entwurf“ und wird beim Durchgehen auf S8 angeglichen.
- Fragen: `serbisch-fragen.md` (offen: F5 bis F9).
- Hinweistext von `sr` und `bs` (D5, D8), App-Beispiele, `tests/golden.json`: nicht entschieden und nicht gelesen.
- Anpassung von `bsc.md` (B3) auf dem Branch `docs-urs-bsc-qwxy`.
- Code und Tests: eigene Bestätigung.
