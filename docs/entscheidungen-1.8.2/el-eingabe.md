# Entscheidung: Eingabe Neugriechisch (`el`), Version 1.8.2

Datum: 30.11.2026. Status je Punkt in der Zeile. Gelesen am 30.11.2026: `src/00-cyrillic-basis.js`, `src/37-notes-a.js`, `src/41-context.js`, `src/48-punctuation.js`, `src/49-generic.js`, `src/35d-tsakonian.js`, `src/39g-tsakonian-texts.js`, `src/39p-notes-short.js`, `src/50-helpers.js`, `tests/property.test.js`, `tests/tsakonian.test.js`, `tests/notes.test.js`, `tests/notes-short.test.js`, `tests/schemes.test.js`. Nicht gelesen: Schriftart-Eintrag, `tests/ui-smoke.test.js`, die Definition von `isLetter`, `src/35x-cypriot.js`.

## Entscheidungen

- E1 (bestätigt, teilweise überholt durch E9): ΐ und ΰ ergänzen. Eingabe `i:'` → ΐ und `y:'` → ΰ (Vorschlag des Assistenten, vom Nutzer „wie im Vorschlag“ bestätigt). Die dritte Taste `u:'` → ΰ entfällt seit E9.
- E2 (bestätigt): Orthographische Eingabe bleibt. `b` am Wortanfang → μπ, sonst → β. `v` → β bleibt. `mp` → μπ bleibt. Umsetzung: `CTX.el` in `src/41-context.js` (prüft den vorigen Ausgabebuchstaben selbst); die Tabelle behält `b` → β. Korrektur vom 30.11.2026: Die frühere Annahme, `b` müsse in der Tabelle μπ sein, entfällt, weil `el` nicht in der ID-Liste von `tests/property.test.js` steht. Versal: „Μπ“ vor einem Großbuchstaben wird „ΜΠ“ (BAR → ΜΠΑΡ), in `POSTPROCESS.el` (`src/48-punctuation.js`).
- E3 (bestätigt): Hinweistext erweitern um Doppelbelegungen, die Digraph-Regel, die neuen Tasten sowie den letzten Satz „Nicht von Muttersprachlern geprüft.“. Höchstens 450 Zeichen, in begründeten Fällen bis 700. Korrektur vom 30.11.2026: `th`, `ph`, `ch` und `ps` sind immer θ, φ, χ und ψ; der Trenner `\` ist nur noch bei `ps` und `ks` nötig (`p\sa` → πσα), weil `h` allein nicht mehr η ist (der frühere Trenner `t\h` entfällt). Umsetzung als neue Datei `src/39s-el-texts.js`, die `NOTES.el` und `EXAMPLES.el` überschreibt (Konvention wie `src/39p-notes-short.js`).
- E4 (bestätigt): Neue Testdatei `tests/el.test.js` mit festen Eingabe-Ausgabe-Fällen. Danach `npm run golden` und `git diff --numstat` prüfen. Hinweis: Geänderte `el`-Zeilen in `tests/golden.json` erscheinen im Diff als gelöscht und hinzugefügt; zu prüfen ist, dass nur `el` betroffen ist.
- E5 (bestätigt): η wird nicht mehr über `h` eingegeben. Drei Varianten, alle erlaubt: `ē`, `e:` und `ee` → η (Optionen A, B und C des Nutzers). Mit Akzent: `ē'`, `e:'`, `ee'` → ή. Folge: `ee` ergibt immer η; ein echtes εε wird `e\e` getippt, ein ε vor έ als `e\e'`.
- E6 (bestätigt, 30.11.2026): `h` allein → η und `h'` → ή entfallen. Die Digraphen `th`, `ch` und `ph` bleiben. Alte Eingaben mit `h` bleiben als Latein stehen. Die Antwort des Nutzers lautete „Soll h allein entfallen“; sie wurde als Zustimmung gelesen (mehrdeutig, Lesart vom Assistenten genannt).
- E7 (bestätigt, 30.11.2026, überholt durch E9): `u:` → ϋ sollte dazukommen (Antwort des Nutzers: „Ja“). Die Taste `u:` entfällt seit E9.
- E8 (bestätigt, 30.11.2026): Tsakonisch (`tsa`, `tsc`) folgt `el` (Variante 1 des Nutzers). Grund: `src/35d-tsakonian.js` kopiert `SCHEMES.el.map`. Folgen: Auch dort entfällt `h` allein; `ē`, `e:`, `ee`, ΐ und ΰ kommen dazu; `b` bleibt immer β (kein Kontext, kein Versal-Fix). `tests/tsakonian.test.js`: `s\h` wurde zu `sē`. Der Hinweis zu `tsa` in `src/39g-tsakonian-texts.js` ist angepasst („ē η“, „sh ist immer σχ; σ und η tippst du als sē“). Seit E9 gilt auch dort `u` → ου; der Hinweis zu `tsa` nennt das noch nicht.
- E9 (bestätigt, 30.11.2026): `u` ergibt ου (nicht υ); υ wird nur über `y` getippt (`y` → υ, `y'` → ύ, `y:` → ϋ, `y:'` → ΰ). Mit Akzent ergibt `u'` → ού. Es entfallen `u:` → ϋ, `u:'` → ΰ und `u'` → ύ (E1 und E7 in diesen Teilen überholt; Lesart des Assistenten aus der Antwort des Nutzers: „u zu ου umschreiben, υ nur über y tippen“). Folge: αυ und ευ tippt man als `ay` und `ey`; `au` ergibt αου.
- E10 (Annahme, nicht bestätigt): `ou` → ου und `ou'` → ού als eigene Tasten, damit `ou` nicht als ο+ου (οου) erscheint; `oy` → ου bleibt möglich. Versal: „Ου“ neben einem Großbuchstaben wird „ΟΥ“ (KU → ΚΟΥ, KURIOS → ΚΟΥΡΙΟΣ), in `POSTPROCESS.el`. Die Tsakonisch-Beispiele („Grou'sa na'mou“) bleiben durch `ou` und `ou'` richtig (Nachbau in Node, nicht gegen `engine.js` ausgeführt).

## Umsetzungsstand

- Gepusht am 30.11.2026 auf Branch `docs/griechisch-neugriechisch`: Commit `2b39058ba0ad361dfc3bbf7c202a1d95e4bbf5fb` (Code), `9c52acc5bf6ecaf5ce311113775c8c0f107ced4b` (Test korrigiert, Ano Teleia U+0387), `787db3f5b7004cd518e03d5116b74ac7a4c78c7c` (`engine.js` und `golden.json` vom Nutzer neu erzeugt). Danach E9 und E10 als eigener Commit.
- Laut Nutzer: `npm test` 254 von 254 bestanden und Browsertest erfolgreich, jeweils vor E9 und E10. Nach E9 und E10 sind `npm run build` und `npm run golden` neu nötig (nicht belegt).

## Offen

- Lokal ausführen: `npm run build`, `npm test`, `npm run golden`, `git diff --numstat`, `npm test`; danach `engine.js` und `tests/golden.json` committen.
- E10 vom Nutzer bestätigen lassen.
- Der Hinweis zu `tsa` (`src/39g-tsakonian-texts.js`) nennt `u` → ου noch nicht.
- Die alten `el`-Einträge in `src/36-examples-a.js` und `src/37-notes-a.js` bleiben als überschriebene Altdaten stehen; Aufräumen steht offen.
- `tests/ui-smoke.test.js` und `src/35x-cypriot.js` sind nicht gelesen (der Testlauf war grün).
