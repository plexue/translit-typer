# Projektanweisung gekürzt, Entscheidungen

Datum: 2026-12-05. Status: Entwurf.

Auftrag des Nutzers (2026-12-05): Die Projektanweisung wurde gekürzt. Diese Datei hält fest, was sich gegenüber `projektanweisung-entwurf-v2.md` und `projektanweisung-neu.md` ändert. Beide bleiben unverändert.

Gelesen am 2026-12-05 (Blob-SHA auf `main`): `projektanweisung-neu.md` (eaf109ac), `projektanweisung-entwurf-v2.md` (40f0a758), `urs-pushes.md` (7505f92a), `push-mehrere-dateien.md` (0e63b2b4).

## Entscheidungen

| Nr. | Bisherige Regel | Neue Regel | Status |
|-----|-----------------|------------|--------|
| K1 | V6: „Nicht-lateinische Zeichen besonders prüfen“ | Entfällt. `tests/ascii.test.js` erzwingt die Codepoint-Regel für alle Nicht-ASCII-Zeichen | Entwurf |
| K2 | V7: Die Plan-Bestätigung deckt Branch, Push und PR ab; alles andere braucht eine Einzelbestätigung | Ein bestätigter Gesamtplan gilt als Einzelbestätigung für alle darin genannten Punkte. Die Connector-Freigabe pro Schreibaufruf bleibt | Entwurf, Abweichung von V7 (offen) |
| K3 | Tabellen: Hinweis auf GitHub-Bearbeitung und Browser-Test nach jeder Änderung | Je Tabelle einmal vorschlagen. Links zu languages.fandom.com und eurphon.info, IPA in den Tabellen, falls verfügbar | Entwurf |
| K4 | V9: Mac-Pfad unbekannt, Platzhalter | `~/GitHub/translit-typer` | Entwurf |
| K5 | Keine Regel zur Arbeitsweise am GitHub-Zugriff | Unabhängige Lesezugriffe parallel, Gelesenes nicht erneut lesen, Gesamtplan, Antwort mit Ergebnis zuerst, Fehler melden statt still wiederholen | Entwurf |
| K6 | Befehle und Labels als eigene Sätze | Redaktionell gekürzt: je System ein Befehlsblock, Labels mit „nach Inhalt“ in einer Zeile. Keine Regeländerung | Entwurf |

## Offene Punkte

- K2 weicht von V7 ab (V7 lässt offen, ob der PR zur Plan-Bestätigung gehört). Welche Fassung gilt, entscheidet der Nutzer.
- K1 ändert eine in V6 bestätigte Entscheidung und braucht eine neue Bestätigung.
- Ob `projektanweisung-neu.md` (P2, P7) und `projektanweisung-entwurf-v2.md` einen Hinweis auf diese Datei im Kopf bekommen, ist offen.
