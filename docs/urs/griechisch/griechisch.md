# Entscheidung: Eingabe Neugriechisch (`el`), Version 1.8.2

Datum: 30.11.2026. Status je Punkt in der Zeile. Gelesen am 30.11.2026: `src/00-cyrillic-basis.js`, `src/37-notes-a.js`, `src/41-context.js`, `src/48-punctuation.js`, `src/49-generic.js`, `src/35d-tsakonian.js`, `src/39g-tsakonian-texts.js`, `src/39p-notes-short.js`, `src/50-helpers.js`, `tests/property.test.js`, `tests/tsakonian.test.js`, `tests/notes.test.js`, `tests/notes-short.test.js`, `tests/schemes.test.js`. Nicht gelesen: Schriftart-Eintrag, `tests/ui-smoke.test.js`, die Definition von `isLetter`, `src/35x-cypriot.js`.

## Entscheidungen

- E1 (bestätigt, teilweise überholt durch E9): ΐ und ΰ ergänzen. Eingabe `i:'` → ΐ und `y:'` → ΰ (Vorschlag des Assistenten, vom Nutzer „wie im Vorschlag“ bestätigt). Die dritte Taste `u:'` → ΰ entfällt seit E9.
- E2 (bestätigt): Orthographische Eingabe bleibt. `b` am Wortanfang → μπ, sonst → β. `v` → β bleibt. `mp` → μπ bleibt. Umsetzung: `CTX.el` in `src/41-context.js` (prüft den vorigen Ausgabebuchstaben selbst); die Tabelle behält `b` → β. Korrektur vom 30.11.2026: Die frühere Annahme, `b` müsse in der Tabelle μπ sein, entfällt, weil `el` nicht in der ID-Liste von `tests/property.test.js` steht. Versal: „Μπ“ vor einem Großbuchstaben wird „ΜΠ“ (BAR → ΜΠΑΡ), in `POSTPROCESS.el` (`src/48-punctuation.js`).
- E3 (bestätigt): Hinweistext erweitern um Doppelbelegungen, die Digraph-Regel, die neuen Tasten sowie den letzten Satz „Nicht von Muttersprachlern geprüft.“. Höchstens 450 Zeichen, in begründeten Fällen bis 700. Korrektur vom 30.11.2026: `th`, `ph`, `ch` und `ps` sind immer θ, φ, χ und ψ; der Trenner `\\` ist nur noch bei `ps` und `ks` nötig (`p\\sa` → πσα), weil `h` allein nicht mehr η ist (der frühere Trenner `t\\h` entfällt). Umsetzung als neue Datei `src/39s-el-texts.js`, die `NOTES.el` und `EXAMPLES.el` überschreibt (Konvention wie `src/39p-notes-short.js`).
- E4 (bestätigt): Neue Testdatei `tests/el.test.js` mit festen Eingabe-Ausgabe-Fällen. Danach `npm run golden` und `git diff --numstat` prüfen. Hinweis: Geänderte `el`-Zeilen in `tests/golden.json` erscheinen im Diff als gelöscht und hinzugefügt; zu prüfen ist, dass nur `el` betroffen ist.
- E5 (bestätigt): η wird nicht mehr über `h` eingegeben. Drei Varianten, alle erlaubt: `ē`, `e:` und `ee` → η (Optionen A, B und C des Nutzers). Mit Akzent: `ē'`, `e:'`, `ee'` → ή. Folge: `ee` ergibt immer η; ein echtes εε wird `e\\e` getippt, ein ε vor έ als `e\\e'`.
- E6 (bestätigt, 30.11.2026): `h` allein → η und `h'` → ή entfallen. Die Digraphen `th`, `ch` und `ph` bleiben. Alte Eingaben mit `h` bleiben als Latein stehen. Die Antwort des Nutzers lautete „Soll h allein entfallen“; sie wurde als Zustimmung gelesen (mehrdeutig, Lesart vom Assistenten genannt).
- E7 (bestätigt, 30.11.2026, überholt durch E9): `u:` → ϋ sollte dazukommen (Antwort des Nutzers: „Ja“). Die Taste `u:` entfällt seit E9.
- E8 (bestätigt, 30.11.2026): Tsakonisch (`tsa`, `tsc`) folgt `el` (Variante 1 des Nutzers). Grund: `src/35d-tsakonian.js` kopiert `SCHEMES.el.map`. Folgen: Auch dort entfällt `h` allein; `ē`, `e:`, `ee`, ΐ und ΰ kommen dazu; `b` bleibt immer β (kein Kontext, kein Versal-Fix). `tests/tsakonian.test.js`: `s\\h` wurde zu `sē`. Der Hinweis zu `tsa` in `src/39g-tsakonian-texts.js` ist angepasst („ē η“, „sh ist immer σχ; σ und η tippst du als sē“). Seit E9 gilt auch dort `u` → ου; der Hinweis zu `tsa` nennt das seit dem Nachtrag vom 30.11.2026 („u und ou ου“). Der Hinweis zu `tsc` nennt die neuen Tasten seit E16.
- E9 (bestätigt, 30.11.2026, teilweise überholt durch E13): `u` ergibt ου (nicht υ); υ wird nur über `y` getippt (`y` → υ, `y'` → ύ, `y:` → ϋ, `y:'` → ΰ). Mit Akzent ergibt `u'` → ού. Es entfallen `u:` → ϋ, `u:'` → ΰ und `u'` → ύ (E1 und E7 in diesen Teilen überholt; Lesart des Assistenten aus der Antwort des Nutzers: „u zu ου umschreiben, υ nur über y tippen“). Die ursprüngliche Folge, αυ und ευ nur als `ay` und `ey` zu tippen und `au` als αου zu lesen, gilt seit E13 nicht mehr.
- E10 (bestätigt, 30.11.2026): `ou` → ου und `ou'` → ού als eigene Tasten, damit `ou` nicht als ο+ου (οου) erscheint; `oy` → ου bleibt möglich. Versal: „Ου“ neben einem Großbuchstaben wird „ΟΥ“ (KU → ΚΟΥ, KURIOS → ΚΟΥΡΙΟΣ), in `POSTPROCESS.el`. Die Tsakonisch-Beispiele („Grou'sa na'mou“) bleiben durch `ou` und `ou'` richtig (Nachbau in Node; der Testlauf des Nutzers mit `engine.js` war grün). Antwort des Nutzers: „E10 bestätigt“.
- E11 (bestätigt, 30.11.2026): Neugriechisch (`el`) kommt in der Planung von Version 1.8.2 in Runde 2 (Antwort des Nutzers: „Griechisch ist Runde 2“). Der Eintrag steht in `TODO-1.8.2.md` (Commit `ac037931838b3f9dbfad2cbe961c3d0bd7677d58`).
- E12 (bestätigt, 30.11.2026): Griechisch bleibt in Version 1.8.2 (Antwort des Nutzers: „Es bleibt bei Version 1.8.2“). Vorausgegangen war die Folgerung des Assistenten, dass Runde 2 nach B1 („jede weitere Runde eine Patch-Version“) Version 1.8.3 wäre; sie ist damit nicht bestellt. Folge: Der Pull Request heißt „Version 1.8.2: …“; die Griechisch-Einträge stehen in `TODO-1.8.2.md`. Ob B1 angepasst wird, ist offen.
- E13 (bestätigt, 30.11.2026): αυ und ευ werden als `au` und `eu` eingegeben (Antwort des Nutzers: „αυ ευ möchte ich als au und eu eingeben“). `ay` und `ey` ergeben weiter αυ und ευ. Ein α vor ου wird als `a\\u` getippt (αου). Versal: `AU` → ΑΥ, `EU` → ΕΥ, `Au` → Αυ, `Eu` → Ευ. Tsakonisch (`tsa`, `tsc`) erbt die Tasten (E8); die Hinweise zu `tsa` und `tsc` nennen sie (E16).
- E14 (bestätigt, 30.11.2026): `au'` → αύ und `eu'` → εύ als eigene Tasten (Antwort des Nutzers: „Ich bestätige E14“). Begründung: Akzent auf dem υ, wie in αύριο; sonst würde `au'` als α + ού (αού) gelesen. Nicht berücksichtigt ist die Akzentsetzung auf dem α oder ε (άυ, έυ): dafür tippt man `a'y` und `e'y`.
- E15 (bestätigt, 30.11.2026): `ēu` ergibt ηυ (Antwort des Nutzers: „ēu soll ηυ ergeben“). Die Annahme zu `e:u`, `eeu` und zum Akzent ist ebenfalls bestätigt (Antwort des Nutzers: „E15 bestätigt“): Dasselbe gilt für `e:u` und `eeu`; mit Akzent ergeben `ēu'`, `e:u'` und `eeu'` → ηύ (wie bei E14). Versal: `Ēu` → Ηυ, `ĒU` → ΗΥ. Andere Diphthonge (zum Beispiel ωυ) werden nicht gesondert behandelt: `wu` ergibt ωου.
- E16 (bestätigt, 30.11.2026): Der Hinweis zu `tsc` nennt die Tasten `u`, `ou`, `au`, `eu` und `ēu` (Antwort des Nutzers: „bitte auch in tsc den Hinweis ergänzen“). Der Hinweis zu `tsa` nennt sie ebenfalls.

## Umsetzungsstand

- Gepusht am 30.11.2026 auf Branch `docs/griechisch-neugriechisch` (E1 bis E12, Commits bis `4c9b2d1a015c62ce1100c7a55610ac4d6592df55`) und über PR #29 nach `main` gemergt (Merge-Commit `7341c589dc0bd6d9aaa3fdde59131ac0d0cb6214` laut Werkzeug; Meldung des Nutzers: „Merge durch“). Laut Nutzer: `npm test` 255 von 255 bestanden (nach dem Merge von `origin/main`), Browsertest erfolgreich.
- E13 bis E16 auf dem Branch `docs/griechisch-au-eu` (von `main` abgezweigt): Commit `d9107615d141a9e7e955f2543ef2fa8c23fc5b23` (E13 und E14; laut Werkzeug 22 hinzugefügt, 15 gelöscht), Commit `18510fbf8c06cf7a345a9ee377f5fc23a0d7ea9b` (E15 und E16; laut Werkzeug 23 hinzugefügt, 14 gelöscht), Commit `e862cbc` (`engine.js` und `tests/golden.json` neu erzeugt; laut Ausgabe des Nutzers 2 Dateien, 9 hinzugefügt, 9 gelöscht), letzter Commit `27549126f43d16360b4423c3ce1e55dc6d8acd11` (diese Datei). Über PR #30 nach `main` gemergt (laut Werkzeug gemergt am 30.11.2026 um 18:47 UTC, 4 Commits, 7 Dateien, 41 hinzugefügt, 26 gelöscht); Branch laut Nutzer gelöscht. Laut Nutzer auf diesem Branch: `npm test` 256 von 256 bestanden, Browsertest erfolgreich. Die Ausgabe von `git diff --numstat` liegt nicht vor (nicht belegt).
- Nachtrag auf dem Branch `docs/griechisch-nachtrag` (von `main`): E15 bestätigt in dieser Datei und der Griechisch-Eingabe-Punkt in `TODO-1.8.2.md` aktualisiert.

## Regeln

### Regeltyp 15 (Kontextfunktion)

Stand: 2026-12-24. Status: Entwurf (aus `src/00a-greek.js`, `src/41-context.js` und `src/49-generic.js` gelesen, nicht ausgeführt). Aufbau nach HS-W19 (`docs/urs-allgemein/hilfe-und-schema.md`). Regel: E2 in diesem Dokument.

Mengen (`sets`): keine benannte Menge; `letterBeforeExcept` mit leerer Menge.

| Eingabe | Nr. | Bedingung (ODER) | Ausgabe |
|---|---|---|---|
| `b` | 1 | `letterBeforeExcept` = (leere Menge) | β |
| `b` | 2 | (immer) | μπ |

Hinweise: Das Zeichen davor ist der vorige Ausgabebuchstabe (`\p{L}`); am Wortanfang, nach Ziffer, Leerzeichen und Satzzeichen gilt Fall 2. Das Verhalten entspricht dem Ist-Stand, es gibt keine Änderung. Nicht Teil von Regeltyp 15: die Versalregeln (ΜΠ, ΟΥ, ΑΥ, ΕΥ) in `POSTPROCESS.el` (`src/48-punctuation.js`, nicht gelesen). Tsakonisch (`tsa`, `tsc`) erbt die Tabelle ohne Kontext: `b` ist dort immer β (E8).

## Offen

- Weitere Diphthonge (ωυ und andere): ob sie eigene Tasten bekommen, ist offen.
- Ob B1 („jede weitere Runde eine Patch-Version“) wegen E12 angepasst wird.
- Ob diese Datei dem Aufbau aus `docs/urs-allgemein/urs-dateien.md` folgt: Annahme, dass sie als kleine Datei ohne eigene Fragen und Zeichenliste eine Datei bleibt (G2 dort ist selbst Annahme).
- Die alten `el`-Einträge in `src/36-examples-a.js` und `src/37-notes-a.js` bleiben als überschriebene Altdaten stehen; Aufräumen steht offen.
- `tests/ui-smoke.test.js` und `src/35x-cypriot.js` sind nicht gelesen (der Testlauf war grün).

## Aufräumen alter Einträge (Issue #106)

Datum: 2026-12-02. Status: siehe Einträge. Bezug: Issue #106. Umgezogen am 2026-12-11 aus `docs/urs-1.8.3/griechisch-el-aufraeumen.md` (Blob `6d7a68d2`); die Sätze der Einträge G1 bis G4 sind wörtlich übernommen.

- G1: Issue #106 wird in Version 1.8.3 umgesetzt, nicht in der Korrekturrunde nach 2.0.0. Entscheidung des Nutzers am 2026-12-02 (Option a). Status: bestätigt am 2026-12-02.
- G2: Umfang: Der Eintrag `el` in `EXAMPLES` (`src/36-examples-a.js`) und der Eintrag `el` in `NOTES` (`src/37-notes-a.js`) werden entfernt. `src/39s-el-texts.js` bleibt unverändert. Keine Verhaltensänderung, weil `39s` die alten Einträge überschreibt (aus dem Code abgeleitet, nicht getestet). Entscheidung des Nutzers am 2026-12-02 („Mach es direkt in einem PR mit der Doku“). Status: bestätigt am 2026-12-02.
- G3: Prüfung: `engine.js` wird mit `npm run build` neu gebaut, `npm run check` und `npm test` laufen lokal, `tests/golden.json` darf sich nicht ändern. Ein Test, der auf die alten Texte zugreift, ist nicht gelesen. Status: bestätigt am 2026-12-02.
- G4: Doku und Code von #106 kommen in einen Pull Request. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.

## Varianten-Schalter (Version 2.0.0)

Umgezogen am 2026-12-12 aus `docs/urs-2.0.0/griechisch-varianten.md` (Blob 0045109b). Inhalt wörtlich übernommen; nur die Überschriftenebenen sind um eine Stufe tiefer.

Datum: 30.11.2026. Status: bestätigt (Auftrag des Nutzers im Chat).

### Entscheidung

- In Version 2.0.0 kann bei Griechisch zwischen modernem Griechisch (Neugriechisch) und antikem/polytonischem Griechisch umgeschaltet werden.
- Bis dahin gibt es nur das moderne Griechisch (Schema `el`). Das antike/polytonische Griechisch wird jetzt nicht gebaut.

### Offen (Entwurf)

- Schema-ID und Bezeichnung der antiken Variante: nicht festgelegt.
- Eingabe der polytonischen Zeichen (Spiritus, Akut, Gravis, Zirkumflex, Iota subscriptum, Trema): nicht festgelegt.
- Schriftart und Schlusssigma: nicht geprüft.
- Anbindung an den Varianten-Mechanismus (seit 1.8.0 vorhanden, Plan in `TODO-1.8.5.md`): nicht gelesen.

Die offenen Punkte stehen in `TODO-2.0.0.md`.
