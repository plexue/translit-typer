# Trenner `+` und Backslash bei Kollisionen

Datum: 2026-12-04. Status: Entwurf. Auftrag des Nutzers (2026-12-04) im Gespraech zur Fula-Zeichenliste (docs/urs-1.8.6/fula-zeichenliste.md, Issue #210): "kollisionen koennen mit Trennzeichen + oder Backslash vermieden werden" und "+ soll global dieselbe Rolle wie Backslash als Trenner".

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| T1 | Wie werden Kollisionen bei Digraphen aufgeloest? | Ein Trenner zwischen den Tasten verhindert die Digraph-Bildung. Beispiel: `b+h` oder `b\h` ergibt b und h einzeln, nicht das Zeichen fuer `bh`. | bestaetigt (Auftrag) | 2026-12-04 |
| T2 | Welche Zeichen sind Trenner? | `+` und der Backslash, beide mit derselben Rolle. Die Regel gilt global, nicht nur fuer Fula. | bestaetigt (Auftrag) | 2026-12-04 |
| T3 | Wie vertraegt sich der Trenner `+` mit dem Praefix `+` der N'Ko-Kuerzel (`+dg`, `+nw`, `+h`, `+l` und weitere)? | Offen. Siehe Issue #212 (Meilenstein 1.8.7). | offen | 2026-12-04 |

## Offene Punkte

- T3: Zusammenspiel mit der N'Ko-Eingabe; Kollisionen mit der bestehenden Eingabe sind nicht geprueft (#212).
- Ob der Trenner selbst als Zeichen eingegeben werden kann (zum Beispiel `++`) ist nicht entschieden.
- Ob die Regel in allen bestehenden Schriftsystemen gilt, ist nicht geprueft.
