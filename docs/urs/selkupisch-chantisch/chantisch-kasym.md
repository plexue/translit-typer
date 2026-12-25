# Chantisch (`kca`, Nordchantisch, Kasym): Entscheidungen (Runde 3)

Stand: 30.11.2026 | Status: K1 bis K7, K9 und K10 bestätigt, K2 bestätigt, K8 Annahme

Auftrag des Nutzers am 30.11.2026 (S8 in `selkupisch-runde-3.md`): Neben `sel` wird Chantisch (`kca`) verbessert. Mundart: Nordchantisch, Kasym.

Issue #124: Meilenstein 1.8.3: Zuordnung durch den Nutzer am 2026-12-02 (Bestätigung im Chat, danach von GitHub zurückgelesen), übernommen aus `docs/urs-1.8.3/umfang.md` (Blob `6e5ce9ef6a75d9978928081292a2df80a113b4cf`); auf GitHub nicht neu gelesen.

## Quellen und Lesestand

- Nemysova, Koshkareva, Solovar: Regeln der Orthographie und Zeichensetzung der chantischen Sprache (Kasym-Mundart), Tjumen 2023, 188 S.: https://natlang.ru/upload/medialibrary/b2a/ik8666rgnntpcz8wbcdw7iyony2531py.pdf. Gelesen: Ausschnitt (Einleitung, Alphabet, Buchstabennamen, Phonologie, Buchstabenparagrafen bis § 18 und Teile von § 12 bis § 16). Der Rest ist nicht gelesen. Hauptquelle für das Alphabet.
- Koshkareva, N. B.: Folien zu den Regeln für Kasym, Schurischkar und Prijuralje (2023): https://iro86.ru/images/09.2023/%D0%9A%D0%BE%D1%88%D0%BA%D0%B0%D1%80%D1%91%D0%B2%D0%B0_%D0%9D.%D0%91.pdf. Gelesen: Ausschnitt (Alphabet, Namen, Gründe gegen jotierte Buchstaben in nativen Wörtern).
- Nicht als Grundlage verwendet: Wikipedia (en, de, ru, fr) und Omniglot. Die Abrufe waren abgeschnitten, die Alphabettabellen sind nicht gelesen. Eine frühere Liste („Alphabet B“, 60 Einträge, französische Wikipedia) war nicht belegt und ist zurückgenommen.
- Moldanov, Transliteration Tables for Kazym Khanty (2003): nur Titel gelesen, ältere Umschrift, nicht verwendet.

## Alphabet laut Regeln von 2023

29 Buchstabenpaare: А Ӑ В И Й К Л Љ Ԓ М Н Њ Ӈ О Ө П Р С Т (Tje) У Ў Х Ш Щ Ы Э Є Ә

- Kurze Vokale: ӑ /ă/, ў /ŭ/. Lange Vokale: є /ε/, ө /ǫ/. ә ist der Vokal unvollständiger Bildung.
- Konsonanten: љ /λʹ/, њ /ńʹ/, Tje /tʹ/ (Name „те“), ԓ /λ/, ӈ /ŋ/ (nicht am Wortanfang).
- Es gibt 28 Phoneme und 29 Buchstaben, weil и und ы dieselbe Phonem /i/ je nach Position bezeichnen.
- Das PDF schreibt den Tje-Buchstaben als lateinisches „n“ (Schriftersatz), die Folien als „Ть ть“. Einen Codepunkt nennt die Quelle nicht.
- Russische Buchstaben stehen nur in Lehnwörtern. Jotierte Buchstaben (я, ё, ю, е) kommen in ursprünglich chantischen Wörtern nicht vor; dort steht й plus Vokal.

## Entscheidungen

- K1 (bestätigt am 30.11.2026): `kca` bildet das Nordchantische in der Kasym-Mundart ab.
- K2 (bestätigt am 30.11.2026): Jetzt nur Kasym; weitere Mundarten später als Varianten nach Version 1.8.5, wie bei Südselkupisch (S13).
- K3 (bestätigt am 30.11.2026, Option A): `ö` und `oe` ergeben ө, ӧ entfällt. Das ändert das bestehende Verhalten von `kca` (bisher ӧ). Beleg: Alphabet der Regeln von 2023 enthält Ө und kein Ӧ.
- K4 (bestätigt am 30.11.2026): `ü` und `ue` ergeben ў. Folge: Wer „ue“ als у plus е meint, schreibt `u\e`.
- K5 (bestätigt am 30.11.2026): `ê` ergibt є.
- K6 (bestätigt am 30.11.2026, Weg A): `tj` ergibt ᲊ (Tje, /tʹ/). Folge: Wer т plus й meint, schreibt `t\j`. Risiko: Die Quelle nennt keinen Codepunkt und schreibt den Buchstaben selbst als lateinisches „n“. Codepunkt und Schriftdarstellung (U+1C89, U+1C8A) sind nicht belegt und werden vor dem Bauen mit der Schriftprüfung (Prüfkriterium 5 in `TODO-1.8.2.md`) geprüft; fehlt die Darstellung, wird neu entschieden.
- K7 (bestätigt am 30.11.2026): `ă` ergibt ӑ, `ə` ergibt ә, `lj` ergibt љ, `nj` ergibt њ. Folge: Wer л plus й oder н plus й meint, schreibt `l\j` oder `n\j`.
- K8 (Annahme): ԓ und ӈ bleiben wie im Bestand (`lh` ergibt ԓ, `ng` und `ñ` ergeben ӈ). Die Quelle schreibt Ԓ und Ӈ; die Codepunkte der Quelle sind nicht geprüft.
- K9 (bestätigt am 30.11.2026): `kca` bildet das Alphabet der Regeln von 2023 mit 29 Buchstaben ab. Die russischen Buchstaben des Grundschemas bleiben für Lehnwörter unverändert.
- K10 (bestätigt am 30.11.2026, unverändert lassen): `ja`, `jo`, `ju`, `je` und `ya`, `yo`, `yu`, `ye` ergeben weiterhin я, ё, ю, е. Die Regeln schreiben für ursprünglich chantische Wörter й plus Vokal; wer das meint, schreibt `j\a`, `j\o`, `j\u` oder `j\e`. Das ist eine bewusste Abweichung des Bestands von der Norm.
- K11 (bestätigt am 02.12.2026, Lesart des Nutzers „Ja, trag das so ein. ist bestätigt.“): `w` ergibt в, `W` ergibt В, wie `v`. Beleg: Die Regeln von 2023 kennen в mit dem Lautwert /w/ (F3); Vorbild im Bestand: `w` ergibt в bei `kjj` (`src/33a-cyrillic-v65.js`). Folge: `v` und `w` ergeben denselben Buchstaben; für `w` entfällt die Warnung „nicht umgewandelt“. Nicht gebaut: Eintrag in `kca` und Test.
- K12 (bestätigt am 02.12.2026, Lesart des Nutzers „Behalte die Norm von 2023.“ und „k12: zustimmung“): Beim Abgleich mit dem Alphabet der russischen Wikipedia (Alphabet für vier Dialekte, Quelle dort: Koshkareva 2013) bleibt die Norm von 2023 die Grundeinstellung von `kca`; K1 bis K11 bleiben unverändert. Die Buchstaben der Wikipedia, die in der Norm fehlen oder anders belegt sind, werden über Varianten abgedeckt (Issue #122). Der Abgleich beruht nur auf den Glyphen, die Codepunkte sind nicht geprüft; Omniglot ist nicht gelesen.
- K13 (bestätigt am 02.12.2026, Lesart des Nutzers „Lass uns mit Option b weitermachen“ und „wir nehmen diese schrift“ mit Bezug auf Charis ab v7.000): Die Darstellung des Tje-Buchstabens (U+1C89 und U+1C8A, K6) wird über eine Schriftart je Schema gelöst (Option b aus #124), nach dem Muster von Swanisch (`:lang(sva)` in `style.css`, Zuordnung in `script.js`, `tests/svan-font.test.js`). Gewählt ist die Schrift Charis ab Version 7.000 (SIL, Lizenz SIL Open Font License). Beleg: Die Versionshistorie von Charis nennt U+1C89 und U+1C8A als neue Zeichen (Unicode 16). K6 bleibt unverändert (Weg A), die in K6 vorgesehene Neuentscheidung entfällt. Als Annahme gilt: Der Familienname in `font-family` ist „Charis“ (ab Version 7 nicht mehr „Charis SIL“); die Schriftdatei liegt unverändert (TTF) mit `OFL.txt` im Repository (Pfad offen); Einbindung per `@font-face`, Eintrag in `sw.js` und `NOTICE.md` (Pflicht ungeprüft). Nicht gelesen: `style.css`, `script.js`, `sw.js`, `NOTICE.md` und die Lizenzseite von SIL. Quelle der Frage: #124.
- K14 (bestätigt am 02.12.2026, Lesart des Nutzers „K14 als bestätigt eintragen“): Umsetzung von K13. Die Schriftdatei liegt unverändert unter `fonts/charis/Charis-Regular.ttf` (878.076 Bytes, Charis 7.000) mit dem Lizenztext `fonts/charis/OFL.txt` (Copyright 1997–2025 SIL Global, Reserved Font Names „Charis“ und „SIL“, SIL Open Font License 1.1). In `style.css` steht `@font-face` für die Familie „Charis Tje“ mit `unicode-range: U+1C89-1C8A`, nur Regular, `font-display: swap`; dazu `:lang(kca)` für `textarea`, `.md-out` und `#rules[data-lang="kca"] .rt-out` mit `font-family: "Charis Tje", var(--serif)`. `LANG_TAG` in `script.js` enthielt `kca` schon; dort keine Änderung. Der eigene Familienname „Charis Tje“ ersetzt die Annahme „Charis“ aus K13. Er gilt nur für diese zwei Zeichen, alle anderen bleiben in `var(--serif)`. Die Schrift wird nur geladen, wenn die Seite diese Zeichen anzeigt. `NOTICE.md` nennt Charis mit Lizenz (Commit `55e532d`). Test: `tests/kca-font.test.js` (drei Tests; `npm test`: 303 bestanden, 0 fehlgeschlagen). Browsertest durch den Nutzer am 02.12.2026 erfolgreich (macOS, Helium Browser; Version nicht genannt). Umsetzung auf Branch `code-kca-schriftart`, Spitze `55e532d`, noch ohne PR. Offen: Eintrag in `sw.js` (Datei nicht gelesen); ob die Pflicht zum Lizenzhinweis mit `NOTICE.md` und `OFL.txt` vollständig erfüllt ist, ist nur gegen den OFL-Text geprüft, nicht rechtlich. Nur Regular; Fett und Kursiv sind nicht eingebunden. Quelle der Frage: #124.
- K15 (bestätigt am 02.12.2026, Lesart des Nutzers „Nimm Option A und lege K15 vor“ und „Ja, push das so“): `sw.js` bleibt unverändert; `fonts/charis/Charis-Regular.ttf` kommt nicht in `APP_FILES`. Beleg: `sw.js` (gelesen auf Branch `code-kca-schriftart`, Blob `66e8d49`) legt jede GET-Anfrage derselben Herkunft beim ersten Laden im `APP_CACHE` ab; die Schrift ist danach offline verfügbar. Ohne vorheriges Laden fällt die Anzeige offline auf `var(--serif)` zurück. Das ist nur aus dem Code abgeleitet, nicht getestet. Grund gegen den Eintrag in `APP_FILES`: Jede Installation und jedes Update würde 878.076 Bytes vorladen, auch ohne Chantisch; das widerspricht `unicode-range` aus K14. Damit ist der in K14 genannte offene Punkt zu `sw.js` erledigt. `VERSION` in `sw.js` ist nicht Teil dieser Entscheidung (Release). Quelle der Frage: #124.

## Ausgangslage (gelesen am 30.11.2026)

`kca` steht in `src/33a-cyrillic-v65.js` (Blob `5ba382b594b67e70f64a4ff384c93b082e7505e3`, Branch `doku-runde-3-selkupisch`). Sonderzeichen: `ng` und `ñ` ergeben ӈ, `oe` und `ö` ergeben ӧ, `lh` ergibt ԓ. Alles übrige ist das allgemeine Kyrillisch-Grundschema (`ya`/`ja` → я, `yo`/`jo` → ё, `yu`/`ju` → ю, `ye`/`je` → е).

Nicht gelesen: Hinweistext, Beispiele, Schriftart, `tests/golden.json` und `tests/property.test.js` für `kca`, der Rest der Regeln von 2023.

## Befunde (nur gemeldet)

- F1: ӧ steht im Bestand von `kca`, gehört aber nicht zum Kasym-Alphabet (K3).
- F2: ӑ, ә, ө, ў, є, љ, њ und Tje fehlen in `kca` (K3 bis K7).
- F3: `w` hat in `kca` keine Zuordnung; die Norm kennt в /w/. Nicht beschlossen.
- F4: Der Bestand weicht bei я, ё, ю, е von der Norm ab (K10).
