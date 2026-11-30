# Selkupisch (`sel`): Überarbeitung (Runde 3)

Stand: 30.11.2026 | Status: Entwurf

Auftrag des Nutzers am 30.11.2026: Runde 3 ist Selkupisch (`sel`). Damit ist die in `TODO-1.8.2.md` offene „erste Region“ für Runde 3 ersetzt (Status: bestätigt durch den Auftrag; ob weitere Schriften der Region folgen, ist offen).

Quellen:
- Wikipedia de: https://de.wikipedia.org/wiki/Selkupische_Sprache
- Wikipedia en: https://en.wikipedia.org/wiki/Selkup_languages
- Omniglot: https://omniglot.com/writing/selkup.htm
- Oxford Guide to the Uralic Languages, Kapitel 38 „Selkup“ (2022)

## Ausgangslage (gelesen am 30.11.2026)

`sel` steht in `src/33a-cyrillic-v65.js` (Blob-SHA 5ba382b594b67e70f64a4ff384c93b082e7505e3, `main` 37e4c418). Die Zeile ist das allgemeine Kyrillisch-Grundschema mit vier Sonderzeichen: `ng` ergibt ң, `ñ` ergibt ӈ, `oe` und `ö` ergeben ӧ.

Nicht gelesen: Hinweistext, Beispiele, Schriftart, `tests/golden.json` und `tests/property.test.js` (jeweils für `sel`), die Omniglot-Alphabettabelle (Excel-Datei auf der Seite).

## Befunde (nur gemeldet, B4: nichts wird ohne Auftrag geändert)

- F1: `ng` ergibt bei `sel` ң, bei `yrk`, `kca`, `mns` und `eve` ӈ; `ñ` ergibt bei `sel` ӈ. Das ist inkonsistent; für ң bei Selkupisch liegt kein Beleg vor.
- F2: Der Omniglot-Beispieltext nutzt ӄ, ө, ә und ӱ; diese fehlen in `sel`.
- F3: Omniglot zeigt ӧ und ө nebeneinander; die Verteilung ist aus dem Beispiel nicht ableitbar.
- F4: Die Quellen widersprechen sich bei der Datierung der kyrillischen Schrift (Omniglot: 1937 und 1980er; Wikipedia de: ab 1940, revidiert 1986).
- F5: Grundlage der Schriftsprache ist der Taz-Dialekt (Nordselkupisch).

## Annahmen (Status: Annahme)

- S1: Grundlage ist der Taz-Dialekt in kyrillischer Schrift (Fassung der 1980er).
- S2: ӈ gehört zum Alphabet; `ng` soll ӈ ergeben (wie bei `yrk`, `kca`, `mns`, `eve`).
- S3: ӄ, ө, ә und ӱ fehlen und werden ergänzt.
- S4: Die Zeichenliste kommt aus der Omniglot-Tabelle (nicht gelesen).

## Fragen (offen)

- S5: ң entfernen oder behalten?
- S6: Eingaben für ӄ, ө, ә, ӱ (Vorschlag, Annahme: `q`, `oe`/`ö`, `ə`, `ue`/`ü`; `ö` kollidiert mit ӧ).
- S7: Dialekte Tym und Ket: nicht Teil dieser Runde?
- S8: Soll die Runde weitere Schriften der Region umfassen?
