# Aufteilung von TODO.md, Entscheidungen

Stand: 2026-11-29. Status: Entwurf; Nr. T1 bis T4 sind vom Nutzer am 2026-11-29 bestätigt, die Zeile zu `TODO-2.0.0.md` (Ausblick) ist eine Annahme.
Auftrag des Nutzers (2026-11-29): Die erledigten Versionen gehören nicht in `TODO.md`, sondern in `DONE.md`. Offene Punkte einer Version werden nur in `TODO-x.x.x.md` gepflegt; `TODO.md` verweist nur darauf.
Gelesen am 2026-11-29: `TODO.md` auf `main` (Merge-Commit 060585d von PR #21), `TODO-1.8.2.md`. Suche nach „TODO“ in `README.md`, `NOTICE.md`, `CHANGES.md`, `package.json`, `index.html`, `script.js`, `sw.js`, `tools/`, `tests/`, `src/` (Ausgabe des Nutzers, 2026-11-29). Nicht gelesen: `TODO-1.8.1.md`.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| T1 | Wohin kommt die Erledigt-Liste? | In `DONE.md` (Dateiname so bestätigt), neueste Version oben, Text unverändert | bestätigt | 2026-11-29 |
| T2 | Wo stehen offene Punkte einer Version? | Nur in `TODO-x.x.x.md`; `TODO.md` zeigt nur den Verweis (gilt ab sofort, Projektanweisungen sind vom Nutzer anzupassen, Annahme) | bestätigt | 2026-11-29 |
| T3 | Wohin kommen die Abschnitte „Offen aus Version 1.1.1 bis 1.8.0“? | In `TODO-1.8.5.md` (Antwort des Nutzers; Empfehlung war `TODO-1.8.2.md`) | bestätigt | 2026-11-29 |
| T4 | Release-Verwaltung (Tags v1.x, Titel und Beschreibung von GitHub-Releases) | Eigener Abschnitt „Verwaltung (Tags und Releases)“ in `TODO-2.0.0.md` | bestätigt | 2026-11-29 |
| T5 | Ausblick 2.0.0 bis 2.3.0 (Themefarben, Schriftart-Auswahl) | Wandert nach `TODO-2.0.0.md` (folgt aus T2) | Annahme, nicht einzeln bestätigt | 2026-11-29 |

## Zielstruktur

| Datei | Inhalt | Herkunft |
|-------|--------|----------|
| `DONE.md` (neu) | Erledigte Versionen 1.0.0 bis 1.8.1, neueste oben | Abschnitt „Erledigt“ in `TODO.md` |
| `TODO.md` | Stand-Zeile, Verweis je Version auf ihre Plan-Datei, Abschnitte ohne Versionsbezug (Zurückgestellt, Ideen und Wünsche, Vorschläge von Perplexity, Neue Schriften) | bleibt |
| `TODO-1.8.1.md` | offene Punkte aus der Umsetzung von 1.8.1 (Abschnitt „Offen aus Version 1.8.1“) | bestehende Datei, nicht gelesen |
| `TODO-1.8.2.md` | Prüfung der Bestandssysteme und Akzente im Altkirchenslavischen; der Abschnitt „Übernommene offene Punkte“ verweist auf `TODO-1.8.5.md` | bestehende Datei |
| `TODO-1.8.5.md` (neu) | Varianten-Schalter (Stand aus `docs/entscheidungen-1.8.5/varianten.md`) und alle Abschnitte „Offen aus Version 1.1.1 bis 1.8.0“ | Abschnitte in `TODO.md` |
| `TODO-2.0.0.md` (neu) | Ende der Release-Pause, Ausblick 2.0.0 bis 2.3.0 und Verwaltung (Tags und Releases) | Abschnitte in `TODO.md` |

## Ablauf beim Release (neu)

1. Die Pläne einer Version stehen in `TODO-x.x.x.md`.
2. Beim Release kommt der Eintrag nach `DONE.md`; offene Reste der Version bleiben in `TODO-x.x.x.md` oder wandern in die Datei der nächsten Version.
3. `TODO.md` zeigt nur den Verweis und die Abschnitte ohne Versionsbezug.

## Prüfung der Verweise (2026-11-29)

- `README.md` Zeilen 80 und 157 verlinken `TODO.md` (Link bleibt gültig).
- `NOTICE.md` Zeile 11 verweist für das Selbsthosten der Google-Fonts-Schriften auf `TODO.md`; der zugehörige Punkt steht in „Vorschläge von Perplexity“ und bleibt in `TODO.md`.
- `CHANGES.md` Zeilen 17 und 86 sind historische Texte und bleiben unverändert. Zeile 17 nennt für 1.8.0 die Datei `TODO-1.9.0.md`, die im Repo nicht gesehen wurde (alter Fehler, kein Teil dieser Aufteilung).
- Code, Tests und `tools/` verweisen nicht auf `TODO.md` (die übrigen Treffer sind das Wort „Todo“ als Schrift).

## Offene Punkte

- Projektanweisungen auf die neue Regel umstellen (Nutzer): „TODO.md bleibt die Gesamtliste“ und „Offene Punkte stehen immer in TODO.md und in der Plan-Datei“ gelten nicht mehr.
- `TODO-1.8.1.md` lesen und auf den Stand „umgesetzt“ bringen.
- `CHANGES.md` Zeile 17 (`TODO-1.9.0.md`) als alten Fehler in `TODO-1.8.5.md` vermerken.
- Umsetzung der Dateien in Schritten, jeder Push nach Bestätigung; Änderungen nach der Entscheidung zuerst hier nachtragen.
