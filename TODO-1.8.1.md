# Arbeitsstand Version 1.8.1 (umgesetzt)

Diese Datei ist die Detailfassung des Plans für Version 1.8.1. `TODO.md` verweist nur auf sie.

Stand: 29.11.2026. Version 1.8.1 ist gemergt (PR #21, Merge-Commit 060585d). Tag und GitHub-Release: offen, siehe `TODO-2.0.0.md`. Version 1.8.0 ist gemergt (PR #20), ohne Tag und ohne GitHub-Release (Entscheidung des Nutzers). Diese Datei ersetzt `TODO-1.9.0.md`. Die Entscheidungen zu Imperial Aramaic und zur Kyprischen Silbenschrift sind am 29.11.2026 bestätigt (alle Vorschläge angenommen); sie stehen in `docs/entscheidungen-1.8.1/armi.md` und `cprt.md`. Danach folgen 1.8.2 (Prüfung der Bestandssysteme, `TODO-1.8.2.md`) und 1.8.5 (Varianten-Schalter, `TODO-1.8.5.md`). Die offenen Punkte aus Version 1.8.0 stehen in `TODO-1.8.5.md`.

## Umfang

- Zwei neue, einfache Schriften (Auswahl des Assistenten am 29.11.2026, Nutzer hat die Wahl dem Assistenten überlassen): Imperial Aramaic und Kyprische Silbenschrift. Beide haben eine feste Zeichenliste im Unicode-Standard, eine Noto-Schriftart und eine einfache Zuordnung ohne Kontextregeln. Bereits vorhanden und deshalb nicht gewählt: Lisu (`lisu`), Ol Chiki (`olck`), Adlam (`adlm`).
- Die zurückgestellten Schriften (Kabyle, Fula Ajami, Tai Viet, Blackfoot, Kirgisisch in arabischer Schrift) bleiben in `TODO.md` zurückgestellt.
- Ein Branch (`feature/aramaeisch-zypern-1-8-1`) und ein Pull Request (PR #21, „Version 1.8.1: Imperial Aramaic und Kyprische Silbenschrift“).

## Imperial Aramaic

Entscheidung (bestätigt): Kennung `armi`, Region Naher Osten, Schriftgruppe „Hebräisch, Syrisch und Verwandte“, von rechts nach links, Typ `cmap`. Noto Sans Imperial Aramaic.

Stand der Quellen (Unicode-Standard Kapitel 10.4, Wikipedia „Imperial Aramaic (Unicode block)“ und „Aramaic alphabet“):

- Block U+10840 bis U+1085F, 31 vergebene Zeichen (seit Unicode 5.2): 22 Konsonantenbuchstaben U+10840 bis U+10855, dazu Zahlzeichen und ein Abschnittszeichen im Bereich U+10857 bis U+1085F.
- Es gibt keine Vokalzeichen; die Schrift ist ein reiner Konsonantenbuchstabe (Abjad).

Fragen (alle am 29.11.2026 bestätigt, Details in `docs/entscheidungen-1.8.1/armi.md`):

- [x] A1 Eingabe wie Phönizisch (die Tasten stehen in der Entscheidungsdatei).
- [x] A2 Vokale `a e i o u` bleiben unverändert.
- [x] A3 Zahlzeichen nicht umgesetzt, Ziffern bleiben. A4 Abschnittszeichen nicht umgesetzt.
- [x] A5 Schriftgruppe „Hebräisch, Syrisch und Verwandte“.
- [x] A6 Beispiele (eigene Wörter und Ortsnamen) und Hinweis (höchstens 450 Zeichen).

## Kyprische Silbenschrift

Entscheidung (bestätigt): Kennung `cprt`, Region Historisches Europa, Schriftgruppe „Antike und frühe Alphabete“, von rechts nach links (Wikipedia: Right-to-left script), eigener Konverter nach dem Muster von `convertLinB`. Noto Sans Cypriot.

Stand der Quellen (Wikipedia „Cypriot syllabary“ und „Cypriot Syllabary (Unicode block)“, Unicode-Zeichendatenbank):

- Block U+10800 bis U+1083F, 55 vergebene Zeichen (seit Unicode 4.0): U+10800 bis U+10805, U+10808, U+1080A bis U+10835, U+10837 bis U+10838, U+1083C und U+1083F. Fehlende Einträge: U+10806, U+10807, U+10809, U+10836, U+10839 bis U+1083B, U+1083D und U+1083E.
- Offene Silbenschrift: Jedes Zeichen steht für einen Vokal oder eine Konsonant-Vokal-Silbe. Der Aufbau ähnelt Linear B.

Fragen (alle am 29.11.2026 bestätigt, Details in `docs/entscheidungen-1.8.1/cprt.md`):

- [x] C1 Eingabe silbenweise mit Bindestrich wie bei Linear B.
- [x] C2 Keine Aliase für g, b, d, kh, ph, th.
- [x] C3 Silben ohne Zeichen und Konsonantenhäufungen bleiben unverändert (lateinisch); die Umsetzung weicht davon ab (siehe Offene Punkte).
- [x] C4 Kein Worttrenner.
- [x] C5 Schriftgruppe „Antike und frühe Alphabete“.
- [x] C6 Beispiele und Hinweis (höchstens 450 Zeichen).

## Vor dem Bauen im Code geprüft

- [x] Kennungen `armi` und `cprt` sind frei (vom Nutzer lokal bestätigt am 29.11.2026, ebenso die Dateinamen `35w`, `35x` und `47p`).
- [x] Region und Schriftgruppe der Schwesterschriften in `src/34-regions.js` und `src/35-scriptgroups.js` gelesen.
- [x] Konverter-Typen: `armi` nutzt `cmap`, `cprt` hat einen eigenen Typ `cprt` mit `CONVERTERS.cprt` in `src/47p-register-v181.js`.
- [x] Schriftarten Noto Sans Imperial Aramaic und Noto Sans Cypriot in `index.html`, `style.css` und `NOTICE.md` eingetragen.
- [x] `src/40h-texts-v181.js` angelegt.
- [x] Tests: acht Tests in `tests/imperial-cypriot.test.js`; `tests/golden.json` mit `npm run golden` erzeugt, 20 Zeilen hinzugefügt, keine gelöscht; 248 Tests bestanden (Meldung des Nutzers).

## Offene Punkte aus Version 1.8.1

- [ ] Kyprische Silbenschrift: Bei Silben ohne Zeichen bleibt nur der Konsonant lateinisch (`ze` ergibt `z` plus das Zeichen für `e`). Der Hinweis „Silben ohne Zeichen bleiben lateinisch“ ist dazu ungenau; präzisieren und `docs/entscheidungen-1.8.1/cprt.md` (C3) nachtragen, danach den Hinweis in `src/40h-texts-v181.js` ändern.
- [ ] Wikipedia-Artikel „Cypriot syllabary“ vollständig gegenlesen (Silbenstruktur, Doppelwerte, geschlossene Silben); der Abruf war gekürzt.
- [ ] Imperial Aramaic: Zahlzeichen und Abschnittszeichen sind nicht umgesetzt (Entscheidungen A3 und A4); prüfen, ob sie später folgen sollen.
- [ ] Tastenleiste (Annahme, nicht geprüft): Für `cprt` erscheint vermutlich zusätzlich die Taste `'`, die dort nichts bedeutet; gleiches gilt vermutlich für `otk` und `todr`. In `script.js` prüfen, ob eine Ausnahme nötig ist.
- [ ] `tests/vowels.test.js`: Die Vorgabe „mitpflegen“ wurde bei 1.8.1 nicht ausgeführt; alle Tests bestanden. Prüfen, ob für `armi` und `cprt` etwas nötig ist.
