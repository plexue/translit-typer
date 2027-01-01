# Adygeisch (ady)

Datum: 2026-12-11. Status: Entwurf. Issue: #393 (Teil von #386). Vorbild: `docs/urs/kabardinisch/kabardinisch.md` (Issue #172).

Zeichenliste: adygeisch-zeichenliste.md. Fragen: adygeisch-fragen.md.

Grundlage: Wikipedia (en), Adyghe language (Orthography: Modern alphabet, Dialectal letters). Omniglot und Fandom wurden nicht gelesen. Die Eingabe ist ein Entwurf nach der Kabardinisch-URS (K5 bis K18) und gilt als Annahme; der Nutzer hat sie nicht ausdrücklich bestätigt.

Gelesen am 2026-12-11: `ady` in `src/04-cyrillic-more.js` (Blob-SHA 7a61148b715cbd9b6c502715c5ed101adc4d0d23) ist `cyrj(...)` mit `c` (ц), `|` (ӏ), `q` (къ), `x` (х), `e` (э), `ye` (е), `y` (ы), `j` (й), `'` (ъ) und `` ` `` (ь). Die Basis `src/00-cyrillic-basis.js` (Blob-SHA fca425194702fa0fdcb8de59737bda017486bcd9) liefert die übrigen Tasten. Vollständig gelesen: `docs/urs-1.8.8/kabardinisch.md` (Blob-SHA 1f5eb017d64b036c492c9dc253e399265c93a819) und `docs/urs-1.8.8/palochka.md` (Blob-SHA e73ba28be1b4b24a90e2abe37bd2f3c9c9f8bd79). Nicht gelesen: `engine.js`, Tests, Beispieltexte, Notizen, Hilfeseite, README.md, NOTICE.md.

## Stand

Stand 2026-12-11: Entwurf. Alle Einträge sind Annahme oder Entwurf, nichts ist ausdrücklich bestätigt. Die Eingaben sind nicht mit der Engine geprüft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status |
|-----|-------|--------------|--------|
| ADY1 | Welche Zeichen stehen in der Zeichenliste? | Die 67 Buchstaben des modernen Alphabets und die sechs dialektalen Buchstaben der Wikipedia (von Hand gezählt) | Annahme (2026-12-11) |
| ADY2 | Welche Eingabe gilt? | Die der Kabardinisch-URS: `'` für die Palochka (K9, K12), Backtick für ь (K13), `\` als Trenner (K10), ъ-Buchstaben über `"` (K11), А `aa`, Э `a` oder `eh` (K16), `y` nur ы (K17). Für Buchstaben, die nur das Adygeische hat (Жъ, Жъу, Дзу, Цу, Чъ, Шъ, Шъу, Шӏ, Шӏу, Пӏу, Тӏу), gilt dasselbe Muster, ohne Vorgabe der Kabardinisch-URS. Offen: F1 | Annahme (2026-12-11) |
| ADY3 | Dialektale Buchstaben | Гь, Джь, Кь, Кӏь, Сӏ, Ӏь stehen als Zusatz am Ende der Liste. Offen: F2 | Annahme (2026-12-11) |
| ADY4 | Welche Schriften? | Nur Kyrillisch. Das lateinische ABX-Alphabet und die arabische Schrift sind nicht Teil dieser URS | Annahme (2026-12-11) |

## Hinweise

- Heute ergibt `e` im Schema э und `ye` е; die Kabardinisch-URS gibt `e` als е. Heute ergibt `'` ъ; der Vorschlag macht daraus die Palochka (K9) und ъ über `"` (F3). Beide Änderungen verändern bestehendes Verhalten.
- Die Wikipedia gibt für Э [a], für А [aː] und für О [aw/wa]; die Werte entsprechen der Kabardinisch-Tabelle.
- Die Wikipedia schreibt die Palochka kleingeschrieben (ӏ) und merkt an, dass ihre Behandlung variiert (ohne Groß- und Kleinschreibung oder mit). Der Standardwert gilt nach #170 und K15.
- Die Spalte "Latein" und Beispiele fehlen: kein Latein-Vorschlag, kein Beispieltext gelesen.

## Offene Punkte

- Eingabe- und Ausgabelogik gegen `engine.js` prüfen (nicht gelesen).
- Fragen F1 bis F5 in `adygeisch-fragen.md`.
- Hilfeseite und Schema aus der URS erzeugen; Ordnername "adygeisch" mit dem Namen der Hilfeseite abgleichen (nicht gelesen).
- Meilenstein für #393: offen.

## Quellen

| Quelle | Lesestand |
|--------|-----------|
| Wikipedia (en), Adyghe language: https://en.wikipedia.org/wiki/Adyghe_language | Ausschnitt (Orthography: Modern alphabet, Dialectal letters, Wortlisten) |
| Omniglot | nicht gelesen |
| Fandom: https://languages.fandom.com/wiki/Adyghe | nicht abgerufen |
| Wikipedia (de), EURPhon | nicht gelesen |
