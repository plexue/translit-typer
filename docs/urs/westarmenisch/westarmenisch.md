# Westarmenisch

Stand: 2026-12-21 (W7 ergänzt und begründet; zuvor 2026-12-19). Status: Entwurf. Issue: #641. Meilenstein: 1.8.8.

Schema-Id: `hyw` (Datei `src/35b-western-armenian.js`, Blob `40f96aa5`). Das Schwesterthema `hy` steht in `docs/urs/armenisch/armenisch.md`.

## Ist-Stand

Gelesen am 2026-12-18: `src/35b-western-armenian.js`.

- `hyw` ist nach der Aussprache des Westarmenischen eingegeben (BGN/PCGN). Beispiele: `b` → պ, `p` → բ, `d` → տ, `t` → դ, `g` → կ, `k` → գ, `ts` → ձ, `dz` → ծ, `ch` → ջ, `j` → ճ, `&` → և.
- `hyw` ist in der Region Kaukasus und in der Schriftgruppe "Georgisch und Armenisch" eingetragen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| W1 | Aufbau und Ordnernamen? | Eigenes Thema `westarmenisch` neben `armenisch` (`hy`); siehe A2 und A3 in `docs/urs/armenisch/armenisch.md`. | bestätigt (Nutzer: "Option B" und "A") | 2026-12-19 |
| W2 | Welche Rechtschreibung gilt für `hyw`? | Klassische Rechtschreibung. | Annahme | 2026-12-19 |
| W3 | Wie werden Kollisionen aufgelöst? | Wie A5 in `docs/urs/armenisch/armenisch.md`. | bestätigt (Nutzer: "Option A") | 2026-12-19 |
| W4 | Welche IPA-Ebene gilt? | Wie A6, zum Beispiel `[pʰ]` für բ und `[t͡sʰ]` für ձ. | bestätigt (Nutzer: "Punkt 3: a") | 2026-12-19 |
| W5 | Welche Satzzeichen erzeugt `hyw`? | Wie A7 in `docs/urs/armenisch/armenisch.md`. Das ist Code, den `hyw` noch nicht hat. | bestätigt (Nutzer: "Option B") | 2026-12-19 |
| W6 | Was liefert `&`? | `&` → և (Bestand). Die Quellen schreiben im Westarmenischen եւ; das steht als Hinweis. | bestätigt (Nutzer: "Option A" für `hyw`) | 2026-12-19 |
| W7 | Übernimmt `hyw` die Regeln von `hy`? | Eingaben: Nein. Im Westarmenischen gibt es die Unterscheidung nach der Stellung im Wort nicht; jeder Vokal kann an jeder Stelle vorkommen. `hyw` behält seine Bestandseingaben, weil sie nach der westarmenischen Aussprache angelegt sind; A10, A11 und A13 gelten nicht für `hyw`. Satzzeichen: Ja. `hyw` hat dieselben Satzzeichen wie `hy` (A7, A14, A15, A16 und A17; siehe W5). | bestätigt (Nutzer: "Option A"; Satzzeichen wie `hy`, 2026-12-21; Begründung der Eingaben, 2026-12-21) | 2026-12-21 |

## Hinweise

- `hy` und `hyw` ordnen ճ und ջ gegensätzlich zu, weil sie unterschiedliche Aussprachen abbilden (Ost- und Westarmenisch; Omniglot, zuletzt geändert 14.04.2024, nur als Ausschnitt gelesen). Zu `hy` siehe `docs/urs/armenisch/armenisch.md`.
- Rechtschreibung (W2): Das Westarmenische schreibt klassisch (Wikipedia, Western Armenian; Ausschnitt gelesen).
- IPA (W4): Quelle ist Wikipedia, Help:IPA/Armenian (Ausschnitt, abgerufen 2026-12-19). Die im Osten stimmhaften Plosive und Affrikaten sind im Westen behaucht, zum Beispiel բ → `[pʰ]`.
- Satzzeichen (W5): Das Westarmenische nutzt dieselben Zeichen (Universal Dependencies, hyw). Im Code setzt `src/48-punctuation.js` Armenisch nur für `hy`.
- Ligatur (W6): Die deutsche Wikipedia (Եւ, 2025-03-16) nennt և im Westarmenischen nicht vorkommend; Reddit, r/armenian (2024-10-14), nennt ԵՒ für "und" in Großschrift.

## Offene Punkte

- Code für ՛, ՝ und die Satzzeichen von `hyw`: Aufnahme in Issue #641.
- Rechtschreibung W2 bestätigen.
- Zeichenliste mit neun Spalten (ZL-Z10).
- Quellen nach ZL-B12 (Wikipedia, Erstquellen, eurphon.info, languages.fandom.com) nicht gelesen.
- Beispiele nach ZL-B11 (echte Wörter) fehlen.
