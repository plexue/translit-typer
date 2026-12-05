# Montenegrinisch: Fragen und Widersprüche

Stand: 05.12.2026. Zu `montenegrinisch.md` und `montenegrinisch-zeichenliste.md`.

## Beantwortet

| Nr. | Frage | Antwort | Status | Datum |
|---|---|---|---|---|
| F1 | Aliase `ch`, `sh`, `zh`, `dzh`: Belegt ist nur `dj` (ASCII-Schreibung). `sh` und `dzh` nennt Wikipedia nur für informelles Makedonisch. Bleiben die Aliase? (Quellen: Wikipedia Gaj's Latin alphabet, `src/00-cyrillic-basis.js`) | Alle fünf Aliase bleiben (M7). | bestätigt | 05.12.2026 |
| F2 | Digraphe `lj`, `nj`, `dž`: Wikipedia nennt `nadživjeti` (надживјети) als Beispiel für zwei einzelne Buchstaben. Welcher Trenner gilt? | `\` (M8). | bestätigt | 05.12.2026 |
| F3 | Großschreibung der Digraphe: Wikipedia nennt `Nj` und `NJ`. | Digraph in jeder Großschreibung, auch in der Wortmitte (M9). | bestätigt | 05.12.2026 |
| F4 | ASCII-Schreibung: Wikipedia beschreibt Serbisch ohne Diakritika (č, ć, š, ž werden zu c, c, s, z). Das Schema bildet `c`, `s`, `z` auf ц, с, з ab. Gilt das so? | Ja (M10). | bestätigt | 05.12.2026 |
| F9 | Digraph mit nur dem zweiten Buchstaben groß (`lJ`, `nJ`, `dŽ`): Varianten waren Љ, Њ, Џ (1), љ, њ, џ (2) oder zwei Buchstaben (3). | Variante 1: Љ, Њ, Џ (M9). | bestätigt | 05.12.2026 |

## Offene Fragen

- F5: Omniglot (Seitentext gelesen): Die Latein- und Kyrillisch-Alphabettabellen fehlen im Text, das Excel ist nicht lesbar. Laut Omniglot stammt die Tabelle von mylanguages.org (montenegrin_alphabet.php), nicht gelesen. Der kyrillische Beispieltext stammt laut Omniglot aus ru.wikipedia. Offen: Tabelle von mylanguages.org lesen, ja oder nein (Stand 05.12.2026).
- F6: eurphon.info: Startseite gelesen, kein Eintrag für Montenegrinisch (vorhanden: Serbian (Standard Ekavian), Croatian, Macedonian, Bulgarian), daher kein Link. languages.fandom.com: Seite „Montenegrin“ vorhanden, Abruf fehlgeschlagen, nur Suchausschnitt, nicht gelesen. Offen: Link auf die Fandom-Seite aufnehmen, ja oder nein (Stand 05.12.2026).
- F7: Wikipedia (Montenegrin alphabet): ś und ź sind seit 2009 Standard, die traditionelle Schreibung ohne sie bleibt Standard (`sjutra` → сјутра). Mit M6 und M8 entsteht сјутра nur noch mit `s\jutra`. Kein Widerspruch, aber eine Folge der Entscheidung.
- F8: `ś` und `ź` stehen im Schema schon als с oder з plus U+0301. Die Kollision mit der Akut-Taste behandelt `akzent-slawisch.md` E5 nicht (bestätigt: tritt nicht auf).
- F10: Die Regeln M9, M12 und M13 brauchen Kontext (Nachbarbuchstabe, ganzes Wort in Großbuchstaben). Ob die Engine das kann, ist nicht gelesen. Klärung beim Bau, eigene Bestätigung nötig.
- F11: `tj` und `cj` (M6) treffen auch Wörter mit echtem тј oder цј (`cjelina`, geschrieben цјелина). Sie brauchen `\`. Ein Wörterbuch dazu ist nicht gelesen; die Entscheidung gilt bewusst so (05.12.2026).
