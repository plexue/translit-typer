# Montenegrinisch: Fragen und Widersprüche (Entwurf)

Stand: 05.12.2026. Zu `montenegrinisch.md` und `montenegrinisch-zeichenliste.md`. Antworten kommen beim Durchgehen der Tabelle.

## Widersprüche zwischen den Quellen

| Nr. | Widerspruch | Quellen |
|---|---|---|
| F1 | Aliase: Das Schema kennt `ch`, `sh`, `zh` und `dzh`. Belegt ist nur `dj` (ASCII-Schreibung). `sh` und `dzh` nennt Wikipedia nur für informelles Makedonisch. Offen: bleiben die Aliase? | Wikipedia (Gaj's Latin alphabet), `src/00-cyrillic-basis.js` |
| F4 | ASCII-Schreibung: Wikipedia beschreibt Serbisch ohne Diakritika (č, ć, š, ž werden zu c, c, s, z). Das Schema bildet `c`, `s`, `z` auf ц, с, з ab. Offen: Gilt das so? | Wikipedia (Gaj's Latin alphabet), `src/00-cyrillic-basis.js` |

## Offene Fragen

- F2: Digraphe `lj`, `nj`, `dž` ergeben immer љ, њ, џ. Wikipedia nennt `nadživjeti` (надживјети) als Beispiel für zwei einzelne Buchstaben. Offen: Welcher Trenner gilt bei `cnr` (`\`)? Siehe `akzent-slawisch.md` E7 für `\` bei den neuen Tasten.
- F3: Großschreibung der Digraphe: Wikipedia nennt `Nj` (Titlecase) und `NJ` (Großbuchstaben). Offen: Verhalten der Engine, nicht gelesen.
- F5: Omniglot-Alphabettabellen und Excel (Latein und Kyrillisch) nicht gelesen.
- F6: languages.fandom.com und eurphon.info: nicht gelesen, Links einfügen, wenn vorhanden.
- F7: Wikipedia (Montenegrin alphabet): ś und ź sind seit 2009 Standard, die traditionelle Schreibung ohne sie bleibt Standard (`sjutra` → сјутра). Das Schema entspricht dem. Kein Widerspruch.
- F8: `ś` und `ź` stehen im Schema schon als с oder з plus U+0301. Die Kollision mit der Akut-Taste behandelt `akzent-slawisch.md` E5 nicht (bestätigt: tritt nicht auf).
