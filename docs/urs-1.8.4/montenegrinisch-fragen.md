# Montenegrinisch: Fragen und Widersprüche

Stand: 06.12.2026. Zu `montenegrinisch.md` und `montenegrinisch-zeichenliste.md`.

## Beantwortet

| Nr. | Frage | Antwort | Status | Datum |
|---|---|---|---|---|
| F1 | Aliase `ch`, `sh`, `zh`, `dzh`: Belegt ist nur `dj` (ASCII-Schreibung). `sh` und `dzh` nennt Wikipedia nur für informelles Makedonisch. Bleiben die Aliase? (Quellen: Wikipedia Gaj's Latin alphabet, `src/00-cyrillic-basis.js`) | Alle fünf Aliase bleiben (M7). | bestätigt | 05.12.2026 |
| F2 | Digraphe `lj`, `nj`, `dž`: Wikipedia nennt `nadživjeti` (надживјети) als Beispiel für zwei einzelne Buchstaben. Welcher Trenner gilt? | `\` (M8). | bestätigt | 05.12.2026 |
| F3 | Großschreibung der Digraphe: Wikipedia nennt `Nj` und `NJ`. | Digraph in jeder Großschreibung, auch in der Wortmitte (M9). | bestätigt | 05.12.2026 |
| F4 | ASCII-Schreibung: Wikipedia beschreibt Serbisch ohne Diakritika (č, ć, š, ž werden zu c, c, s, z). Das Schema bildet `c`, `s`, `z` auf ц, с, з ab. Gilt das so? | Ja (M10). | bestätigt | 05.12.2026 |
| F5 | Omniglot-Alphabettabellen und Excel (Latein und Kyrillisch): nicht gelesen. | Tabelle von mylanguages.org (`montenegrin_alphabet.php`, Quelle laut Omniglot) vollständig gelesen: 30 Buchstaben mit IPA, bestätigt M5; ś und ź fehlen dort. Das Excel von Omniglot bleibt nicht lesbar. | bestätigt | 06.12.2026 |
| F6 | Links (de/en, Omniglot) zu languages.fandom.com und eurphon.info: einfügen, wenn vorhanden. | Kein Link: eurphon.info hat keinen Eintrag für Montenegrinisch; languages.fandom.com und worldlanguages.fandom.com (Seite „Montenegrin“) waren nicht abrufbar und sind nicht gelesen. | bestätigt | 06.12.2026 |
| F7 | Wikipedia (Montenegrin alphabet): ś und ź sind seit 2009 Standard, die traditionelle Schreibung ohne sie bleibt Standard (`sjutra` → сјутра). Mit M6 und M8 entsteht сјутра nur noch mit `s\jutra`. Bleibt das so? | Ja, die Folge ist bekannt und bleibt (M17). | bestätigt | 06.12.2026 |
| F8 | `ś` und `ź` stehen im Schema schon als с oder з plus U+0301. Kollidiert das mit der Akut-Taste (`akzent-slawisch.md` E5)? | Nein: `s´` und `ś` ergeben dieselbe Ausgabe (с plus U+0301), keine Kollision (M17). Ob der Akut gebaut ist, ist nicht gelesen. | bestätigt | 06.12.2026 |
| F9 | Digraph mit nur dem zweiten Buchstaben groß (`lJ`, `nJ`, `dŽ`): Varianten waren Љ, Њ, Џ (1), љ, њ, џ (2) oder zwei Buchstaben (3). | Variante 1: Љ, Њ, Џ (M9). | bestätigt | 05.12.2026 |
| F10 | Die Regeln M9, M12 und M13 brauchen Kontext (Nachbarbuchstabe, ganzes Wort in Großbuchstaben). Kann die Engine das? | Nicht ganz (`src/49-generic.js`, `src/41-context.js`): Kontextfunktionen sehen nur das vorige Zeichen, die Großschreibung nur den ersten Buchstaben des Treffers. M11 und M12 gehen über feste Schlüssel. M9 und M13 setzt je Schema eine Vorverarbeitung und eine Nachbearbeitung um, `convertGeneric` bleibt unverändert; das gilt für `cnr` sowie `sr`, `bs` und `mk`, später für `bsc` samt `q w x y` (Weg A, M15); Zeitpunkt Option 2 (M16). Früherer Wortlaut („Schalter in `convertGeneric`, je Schema einschaltbar, für `cnr` und `bsc`“) in der Git-Historie vor Commit `4fe0e65`. | bestätigt (Wortlaut neu gefasst 06.12.2026) | 06.12.2026 |
| F11 | `tj` und `cj` (M6) treffen auch Wörter mit echtem тј oder цј (`cjelina`, geschrieben цјелина). Sie brauchen `\`. Bleibt das so? | Ja, bewusst so (M17). Ein Wörterbuch dazu ist nicht gelesen. | bestätigt | 06.12.2026 |

## Offene Fragen

Keine (Stand 06.12.2026).
