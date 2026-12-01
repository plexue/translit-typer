# Arvanitisch (aat)

Datum: 2026-12-01. Status: Entwurf.

Quelle: nur Wikipedia (en: „Albanian alphabet“, la: „Lingua Arbanitica“, el: „Αρβανίτικα“). Omniglot ist für Arvanitisch ausdrücklich nicht Grundlage.

## Entscheidungen

- A1: Quelle für Arvanitisch ist nur Wikipedia. Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A2: Die Eingabe baut auf der albanischen Rechtschreibung auf. Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A3: `a` → α, Großbuchstabe Α (aus `el` geerbt). Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A4: Akzentformen aus `el` (`a'`, `e'`, `i'`, `o'`, `y'` usw.) entfallen bei `aat`. Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A5: `b` → lateinisches b (U+0062), Großbuchstabe B (U+0042); `v` → β/Β. Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A6: `c` → τσ, Großbuchstabe Τσ (Digraph, nur das erste Zeichen groß). Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A7: Variante 2 der englischen Wikipedia („Albanian alphabet“) gilt für das ganze Alphabet: Kombinationszeichen statt Zusätzen. `ç` → τσ̈ (σ + U+0308). Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A8: `d` → lateinisches d (U+0064), Großbuchstabe D (U+0044); `dh` → δ/Δ. Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A9: Die Map von `aat` baut nicht auf `SCHEMES.el.map` auf, sie enthält nur die albanischen Eingabekürzel mit ihren Zeichen. Das ändert A3: `a` → α bleibt, aber als eigener Eintrag, nicht geerbt. Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A10: `e` → ε, Großbuchstabe Ε, als eigener Eintrag (Folge aus A9). Entscheidung des Nutzers am 2026-12-01 (Folge aus A9). Status: Entwurf.
- A11: `ë` → ε + U+0330 (ε̰), Großbuchstabe Ë → Ε + U+0330 (Ε̰). Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A12: `e'` ergibt dasselbe wie `ë` (Ersatz-Eingabe für Tastaturen ohne ë). Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.
- A13: `f` → φ, Großbuchstabe Φ, als eigener Eintrag. Entscheidung des Nutzers am 2026-12-01. Status: Entwurf.

## Offen

- Buchstaben g bis zh der Eingabe (in der Reihenfolge der Tafel), `ll`, `hj`.
- Ob `ë` als ein Zeichen (U+00EB) und als `e` + U+0308 gleich behandelt wird (Normalisierung, im Test prüfen).
- Codepunkte der Zeichen b, d in der Quelle (Latein oder Griechisch) vor dem Code prüfen.
- Eigenes Register `CONVERTERS.arvanitic` für das Schluss-Sigma vor Kombinationszeichen (nach Pontisch-Muster); Kürzel `aat`, Name „Arvanitisch“, Gruppe „Griechisch“, Region „Balkan und Südeuropa“.
- Griechische Wikipedia nennt für Arvanitisch keine Tafel, nur „b, d, e, ϳ, ȣ und Diakritika“.
