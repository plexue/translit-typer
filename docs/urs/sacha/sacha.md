# Sacha (Jakutisch), Eingabeschema

Schema-ID: sah. Issue: #365. Meilenstein: 1.8.6. Stand: 2026-12-09.
Quellen: Omniglot (Yakut, Artikel 1) und die Wikipedia-Artikel "Саха тыла" und "Саха дьоно бары тэҥнэр" (je als Ausschnitt gelesen).

## Entscheidungen

| Nr. | Eingabe | Ausgabe | Hinweis | Status | Datum |
|---|---|---|---|---|---|
| S1 | Sacha-Wörter ohne Sonderzeichen | nur ASCII, kein \, ', ö, ü, ñ | Sonderzeichen nur für Laute russischer Wörter | bestätigt | 2026-12-09 |
| S2 | dj / nj | дь / нь | nnj ergibt ннь (Annahme) | bestätigt | 2026-12-09 |
| S3 | je | йэ | bisher й+е | bestätigt | 2026-12-09 |
| S4 | ya | ыа | bisher я | bestätigt | 2026-12-09 |
| S4a | yu / yo | ыу / ыо | nicht gegen Wörter geprüft | Annahme | 2026-12-09 |
| S5 | eh | эһ | bisher э | bestätigt | 2026-12-09 |
| S6 | ja_ / ju_ / jo_ | я / ю / ё | nur russische Wörter | bestätigt | 2026-12-09 |
| S7 | je_ | е | nur russische Wörter | bestätigt | 2026-12-09 |
| S8 | ja / ju / jo | йа / йу / йо | unverändert | bestätigt | 2026-12-09 |
| S9 | ye | ыэ | entfällt als eigene Kombination, ye ist y+e | bestätigt | 2026-12-09 |
| S10 | ö, ü, ñ, ı | ө, ү, ҥ, ы | bleiben als Alias | bestätigt | 2026-12-09 |

## Hinweise

- Probe an 234 Wörtern aus Wikipedia (Nachbildung der Regeln, nicht in der App): 189 verschiedene Wörter, davon 9 mit den alten Tasten falsch (ya 8, eh 1).
- Keine Prüfung von sh, ts, ng in echten Sacha-Wörtern (Entscheidung 2026-12-09).

## Offene Punkte

- Hinweistext und NOTES für sah: Ort nicht gelesen.
- Beispieltext sah.txt (Zeile 4 mit bej\e): nicht im Repository gefunden.
