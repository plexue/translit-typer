# Entscheidung: Eingabe Neugriechisch (`el`), Version 1.8.2

Datum: 30.11.2026. Status je Punkt in der Zeile. Gelesen am 30.11.2026: `src/00-cyrillic-basis.js`, `src/37-notes-a.js`, `src/41-context.js`, `src/48-punctuation.js`, `src/49-generic.js`, `src/35d-tsakonian.js`, `src/39g-tsakonian-texts.js`, `src/39p-notes-short.js`, `src/50-helpers.js`, `tests/property.test.js`, `tests/tsakonian.test.js`, `tests/notes.test.js`, `tests/notes-short.test.js`, `tests/schemes.test.js`. Nicht gelesen: Schriftart-Eintrag, `tests/golden.json`, `tests/ui-smoke.test.js`, die Definition von `isLetter`, `src/35x-cypriot.js`.

## Entscheidungen

- E1 (bestätigt): ΐ und ΰ ergänzen. Eingabe `i:'` → ΐ, `y:'` → ΰ, `u:'` → ΰ (Vorschlag des Assistenten, vom Nutzer „wie im Vorschlag“ bestätigt).
- E2 (bestätigt): Orthographische Eingabe bleibt. `b` am Wortanfang → μπ, sonst → β. `v` → β bleibt. `mp` → μπ bleibt. Umsetzung: `CTX.el` in `src/41-context.js` (prüft den vorigen Ausgabebuchstaben selbst); die Tabelle behält `b` → β. Korrektur vom 30.11.2026: Die frühere Annahme, `b` müsse in der Tabelle μπ sein, entfällt, weil `el` nicht in der ID-Liste von `tests/property.test.js` steht. Versal: „Μπ“ vor einem Großbuchstaben wird „ΜΠ“ (BAR → ΜΠΑΡ), in `POSTPROCESS.el` (`src/48-punctuation.js`).
- E3 (bestätigt): Hinweistext erweitern um Doppelbelegungen (`b`/`v`, `y`/`u`, `x`/`ks`), die Digraph-Regel, die neuen Tasten für η und ΐ/ΰ sowie den letzten Satz „Nicht von Muttersprachlern geprüft.“. Höchstens 450 Zeichen, in begründeten Fällen bis 700. Korrektur vom 30.11.2026: `th`, `ph`, `ch` und `ps` sind immer θ, φ, χ und ψ; der Trenner `\` ist nur noch bei `ps` und `ks` nötig (`p\sa` → πσα), weil `h` allein nicht mehr η ist (der frühere Trenner `t\h` entfällt). Umsetzung als neue Datei `src/39s-el-texts.js`, die `NOTES.el` und `EXAMPLES.el` überschreibt (Konvention wie `src/39p-notes-short.js`).
- E4 (bestätigt): Neue Testdatei `tests/el.test.js` mit festen Eingabe-Ausgabe-Fällen. Danach `npm run golden` und `git diff --numstat` prüfen. Hinweis: Geänderte `el`-Zeilen in `tests/golden.json` erscheinen im Diff als gelöscht und hinzugefügt; zu prüfen ist, dass nur `el` betroffen ist.
- E5 (bestätigt): η wird nicht mehr über `h` eingegeben. Drei Varianten, alle erlaubt: `ē`, `e:` und `ee` → η (Optionen A, B und C des Nutzers). Mit Akzent: `ē'`, `e:'`, `ee'` → ή. Folge: `ee` ergibt immer η; ein echtes εε wird `e\e` getippt, ein ε vor έ als `e\e'`.
- E6 (bestätigt, 30.11.2026): `h` allein → η und `h'` → ή entfallen. Die Digraphen `th`, `ch` und `ph` bleiben. Alte Eingaben mit `h` bleiben als Latein stehen. Die Antwort des Nutzers lautete „Soll h allein entfallen“; sie wurde als Zustimmung gelesen (mehrdeutig, Lesart vom Assistenten genannt).
- E7 (bestätigt, 30.11.2026): `u:` → ϋ kommt dazu (Antwort des Nutzers: „Ja“).
- E8 (bestätigt, 30.11.2026): Tsakonisch (`tsa`, `tsc`) folgt `el` (Variante 1 des Nutzers). Grund: `src/35d-tsakonian.js` kopiert `SCHEMES.el.map`. Folgen: Auch dort entfällt `h` allein; `ē`, `e:`, `ee`, ΐ und ΰ kommen dazu; `b` bleibt immer β (kein Kontext, kein Versal-Fix). `tests/tsakonian.test.js`: `s\h` wurde zu `sē`. Der Hinweis zu `tsa` in `src/39g-tsakonian-texts.js` ist angepasst („ē η“, „sh ist immer σχ; σ und η tippst du als sē“).

## Umsetzungsstand

- Gepusht am 30.11.2026 auf Branch `docs/griechisch-neugriechisch`, Commit `2b39058ba0ad361dfc3bbf7c202a1d95e4bbf5fb`. Geändert: `src/00-cyrillic-basis.js` (nur der `el`-Eintrag), `src/41-context.js`, `src/48-punctuation.js`, `src/39g-tsakonian-texts.js`, `tests/tsakonian.test.js`; neu: `src/39s-el-texts.js`, `tests/el.test.js`. Statistik laut Werkzeug (`get_commit`): 72 Zeilen hinzugefügt, 7 gelöscht.
- Nicht belegt: `npm run build`, `npm run check`, `npm test` und `npm run golden` sind nicht gelaufen. `engine.js` ist nicht neu gebaut.

## Offen

- Lokal ausführen: `npm run build`, `npm run check`, `npm test`, danach `npm run golden` und `git diff --numstat`.
- Großschreibung der neuen Tasten (`Ee`, `EE`, `Ē`) ist im Test enthalten; nach dem ersten Lauf bestätigen.
- Die alten `el`-Einträge in `src/36-examples-a.js` und `src/37-notes-a.js` bleiben als überschriebene Altdaten stehen; Aufräumen steht offen.
- `tests/ui-smoke.test.js` und `src/35x-cypriot.js` sind nicht gelesen; ob dort etwas an `el` hängt, zeigt der Testlauf.
