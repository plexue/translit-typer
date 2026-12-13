# Weg über die URS: Hilfeseite und Schema

Stand: 2026-12-13 (W5, W8 und W9 geändert, W10 neu, 2026-12-13). Status: je Eintrag. Es gilt die Projektanweisung ("Der Weg geht immer über die URS"). Ersetzt `weg-ueber-urs.md` (W1 bis W9) und `hilfedateien-neue-schriften.md` (N1 bis N3, aufgegangen in HS-W1, HS-W2 und HS-W9). Kennungen: siehe `README.md`.

Auftrag des Nutzers (2026-12-08): "Die Hilfeseiten sollten aus den urs erstellt werden. Nicht aus den Schemata. Also URS > Hilfe + Schema. Der Weg geht immer über die URS." Auf die Rückfragen (2026-12-08): "Tabelle aus *-zeichenliste.md und den Hinweisen." und "Er soll aus der URS erzeugt werden. Ein Test erfolgt trotzdem." Zu Ort der Hinweise und Zeichenregel (2026-12-08): "1. Bestätigt." und "4. Bestätigt." Auftrag zu neuen Schriften (2026-12-05): "Hilfedateien werden aus den urs-dateien erstellt. damit legen wir ab 1.8.4 an. Hilfedateien für bestandsschriften werden auf 2.5.0 verschoben."

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| HS-W1 | Was ist die Quelle? | Die URS ist die einzige Quelle für Zeichenzuordnung, IPA und Hinweise. Hilfeseite und Schema werden daraus abgeleitet, nie umgekehrt. Die Hilfedatei einer Schrift entsteht aus ihrer URS-Datei. | bestätigt (Auftrag) | 2026-12-08 |
| HS-W2 | Woraus entsteht die Hilfeseite? | Die Tabelle aus `<thema>-zeichenliste.md`, die Hinweise aus dem Abschnitt "Hinweise" in `<thema>.md`. | bestätigt (Nutzer) | 2026-12-08 |
| HS-W3 | Woraus entsteht das Schema? | Das Schema wird aus der URS erzeugt. Ein Test prüft trotzdem, dass Schema und URS übereinstimmen. | bestätigt (Nutzer) | 2026-12-08 |
| HS-W4 | Was gilt bei Abweichung? | Die URS gilt. Die Abweichung wird als Issue gemeldet; bekannte Abweichungen zwischen URS und bestehenden Hilfedaten stehen im Sammel-Issue #349. | bestätigt (Projektanweisung; Sammel-Issue: Nutzer) | 2026-12-08 |
| HS-W5 | Wie liest der Generator die Zeichenliste? | Die Zeichenliste folgt dem Format aus `zeichenlisten.md` (ZL-Z10): neun Spalten, alle Pflicht, keine wird ignoriert. Der Generator findet sie über die Kopfzeile. Für das Lesen gilt zusätzlich: (1) Eine Zeile, deren Regel "-" ist, ist eine direkte Zuordnung der Eingabe zum Zeichen; bei jeder anderen Regel erzeugt der Regeltyp die Ausgabe. (2) Ein vorangestelltes U+25CC ist nur Anzeige. (3) Positionsformen stehen beschriftet in der Ausgabezelle (`Anfang: X; Mitte: Y; Ende: Z`), eine leere Form als `∅`; die Beschriftungen legt der Regeltyp fest. (4) Kommen Groß- und Kleinform eines Buchstabens als Eingaben für verschiedene Ausgaben vor, gilt die Eingabe exakt, sonst ohne Unterschied. | bestätigt (Nutzer) 2026-12-08; neun Spalten durch ZL-Z10 (bestätigt, 2026-12-12); Doppelung zu ZL-Z10 aufgelöst (Nutzerauftrag, 2026-12-13); Wortlaut von (1) klargestellt (Nutzerauftrag, 2026-12-13) | 2026-12-13 |
| HS-W6 | Kontextregeln (Anfangsformen, Sukun, Hamza, Wortmarke) | Die Algorithmen bleiben Code-Module. Die URS benennt den Regeltyp (Spalte Regel) und liefert seine Daten; Daten und Regelauswahl des Schemas werden aus der URS erzeugt. Details und die acht Regeltypen stehen unten im Abschnitt "Regeltypen". | bestätigt (Nutzer): Grundsatz, Aufteilung in Grundverhalten und Regeltypen, Geltungsbereich, Regeltyp 5 (Arabische Vokalisierung), `xej` als Regeltyp 8, Regeltyp 6 bleibt eigener Typ, Vorgabe "Parameter je Regeltyp". Entwurf: Inhalt der Parameter, Regeltyp 7 (`lep`; die Prüfung gegen `44-abugida-engine.js` zeigt Abweichungen: keine Virama, Medialen, Endzeichen) | 2026-12-08 |
| HS-W7 | Zeichenregel für erzeugten Code | Erzeugter Code unter `src/` schreibt Nicht-ASCII-Zeichen als `\uXXXX`. | bestätigt (Nutzer) | 2026-12-08 |
| HS-W8 | Was wird abgelöst? | `docs/urs-1.8.4/hilfedateien.md` H1, H4 (teilweise: die Quelle ändert sich, die HTML-Ausgabe bleibt), H6 (teilweise: bei verschiedener Schrift volle Tabelle, ZL-B9), H14, H15, H17, H18; `docs/urs-1.8.4/hilfedateien-fragen.md` F4; `docs/urs-1.9.9/hilfeseiten.md` Entscheidung 2, 5, 7 und 9; E1 in `docs/urs-1.8.4/ipa-hausa-ajami.md`, `docs/urs-1.8.4/ipa-kaschmiri-arabisch.md`, `docs/urs-1.8.4/ipa-uigurisch-arabisch.md`, `docs/urs-1.8.4/ipa-wolofal.md`. Die Dateien bekommen beim Umzug nach `aufbau.md` (AU-O6) einen Hinweis auf HS-W1. | bestätigt (Nutzer): Liste. Annahme: Form des Hinweises. Ergänzung H6 (teilweise) und F4: Folge von HS-W10 (Nutzer, Option a, 2026-12-13) | 2026-12-13 |
| HS-W9 | Was gilt für Bestand und neue Schriften? | (1) Bis es den Generator gibt, bleiben vorhandene Hilfeseiten und Generator unverändert; für neue Schriften ist die URS (Zeichenliste und Abschnitt "Hinweise") die Hilfedatei, Hilfeseiten werden nicht von Hand geschrieben. (2) Sobald der Generator die URS liest, erzeugt er die Hilfeseite jeder neuen Schrift in der Version, in der sie angelegt wird (Auftrag des Nutzers, 2026-12-05: ab 1.8.4). (3) Die Hilfeseiten der Bestandsschriften werden in 2.5.0 umgestellt (#235, `docs/urs-1.8.4/hilfedateien.md`); bis dahin gelten die Abweichungen in #349 und die vorhandenen JSON-Daten. (4) Was als "neu" zählt, wird entschieden, sobald der Generator Varianten kennt (HS-W10). (5) Der Generator-Termin wird im Generator-Issue festgelegt. | bestätigt (Nutzer): (1) bis (3). Offen: (4), (5). Verweis in (4) auf HS-W10 statt H6 und H14: Nutzerauftrag, 2026-12-13 | 2026-12-13 |
| HS-W10 | Wie erkennt der Generator Varianten? | Eine Hilfeseite je Sprache, erzeugt aus deren Zeichenliste. Die Abschnitte der Zeichenliste (ZL-B9) sind die Varianten; der erste Abschnitt ist der Standard. Die Seite hat oben eine Variantenübersicht und je Variante eine Überschrift. Bei gleicher Schrift zeigt eine weitere Variante nur die abweichenden Zeilen mit dem Satz "Übrige Zeilen wie Standard" (H6), bei verschiedener Schrift die volle Tabelle. Der Generator liest die Varianten nicht aus `variantTitle` und `variants` des Schemas. | bestätigt (Nutzer, Option a, 2026-12-13); Überschriftenebenen: Annahme | 2026-12-13 |

## Regeltypen (zu HS-W6)

Geltungsbereich: zunächst nur diese zehn Schriften: `hau`, `kkar`, `ks`, `lep`, `mnd`, `shi`, `sw`, `ugar`, `wol`, `xej`; weitere Schriften werden später entschieden. `mnd` hat keinen Regeltyp, nur direkte Zuordnung. Option je Schrift: Variante (`xej`: Moschee-System, Linxia).

Grundverhalten ohne Regeltyp: längster Treffer; Trenner `+` und `\` (ER-T2, Ausnahmen je Schrift in `eingabe-regeln.md`); Vorverarbeitung und weitere Zeichen mit besonderer Bedeutung sind Parameter je Schrift (Beispiele: NFC; typografische Apostrophe zu `'`; Kleinschreibung in `hau` und `wol`; `'` als Träger in `lep`).

`<thema>.md` enthält die Abschnitte "Regeln" (Parameter je Regeltyp, wie unten) und "Beispiele" (Eingabe und erwartete Ausgabe), die zugleich der Test aus HS-W3 sind. Ein neuer Regeltyp braucht erst eine Entscheidung in `docs/urs-allgemein/`, dann Code.

1. Positionsformen (`shi`, `ks`): Tabelle Eingabe → Anfang, Mitte, Ende (`∅` für leer).
2. Hamza vor Vokal (`ugar`): Trägerzeichen, Auslöser (Wortanfang, nach Vokal), Unterdrückung mit `\`.
3. Wortmarke nach Vokalharmonie (`kkar`): Markenzeichen, Mengen vordere Vokale, hintere Vokale, hintere Konsonanten, weiche Konsonanten, Erzwingen mit `~`, Unterdrücken am Wortanfang mit `\`.
4. Palatal, Nasal, Halbvokal (`ks`): je Teilregel Auslöser und Zeichen.
5. Arabische Vokalisierung (`sw`, `hau`, `wol`): Tabellen Anfangsträger, Träger nach Vokal, Vokalzeichen, Längenträger und Sonderfälle; Verdopplung zu Shadda; Sukun bei Konsonant ohne Vokal, mit Ausnahmemengen (`wol`: Nasal vor Verschlusslaut); Option Vokalzeichen ein oder aus (`sw`).
6. Ziffern und Satzzeichen (`wol`, `hau`, `lep` mit Präfix `#`): eigener Regeltyp; die Zielregel steht in #350 und in `eingabe-regeln.md`, bis dahin gelten die vorhandenen Tabellen und `lep` bleibt wie es ist.
7. Medialen und Endzeichen (`lep`): Tabellen Medialen (`r`, `y`), Vokalzeichen, Träger, Endzeichen (k m l n p r t); `ng` je nach inhärentem Vokal; Verbindungen (`kl gl pl fl bl ml hl`) nur vor Vokal, sonst getrennt; `^` setzt das Ran-Zeichen.
8. Silbentabelle mit Segmentierung (`xej`): Silbentabelle je Variante, Silbenlänge höchstens sechs Zeichen, Segmentierung mit Rückwärtssuche, Töne (`1` bis `5` und Akzente) ignoriert, `v` zu `ü`, ZWNJ zwischen Silben, `[...]` und `@...` gehen an das Arabisch-Schema.

## Offene Punkte

- Regeltyp 7 (`lep`) und den Inhalt der Parameter je Regeltyp bestätigen oder ändern.
- Die Parameter stammen aus dem Code und sind nicht durch Ausführung geprüft; die Zeichenlisten von Hausa und Kaschmiri sind nicht gelesen.
- Regeltyp 6 (Ziffern und Satzzeichen): Zielregel in #350 festlegen; `lep` bleibt bis dahin wie es ist.
- Form des Hinweises auf HS-W1 in den abgelösten Dateien festlegen: in der Zeile oder am Kopf der Datei (HS-W8).
- Generator-Termin festlegen (Meilenstein im Generator-Issue); HS-W9 (4) und (5).
- Generator als eigenes Issue (`technik`, `perplexity`) anlegen.
- `README.md` sagt, die Hilfeseiten würden aus dem Quellcode erzeugt; der Satz wird mit dem Generator geändert.
