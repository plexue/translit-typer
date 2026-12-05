# CI-Workflow: npm test und Engine-Check

Datum: 2026-12-05. Status je Eintrag. Issue: #263. Datei: `.github/workflows/ci.yml`.

## Ist-Stand

- Status: Entwurf. `npm test` (`node --test tests/`) und `npm run check` (`node tools/build-engine.js --check`) laufen bisher nur lokal.
- Status: Entwurf. Der Hook `.githooks/pre-push` gilt nur in Klonen, in denen `core.hooksPath` gesetzt ist.
- Status: Entwurf. `.github/` enthaelt bisher nur `pull_request_template.md`. Einen Workflow gibt es nicht.

## Entscheidungen

- Status: bestaetigt (Nutzer, 2026-12-05: "Ich will paths ignore nutzen"). Der Workflow nutzt `paths-ignore`, nicht `paths`. Ein vergessener Pfad fuehrt dann zu einem Lauf zu viel, nicht zu einem uebersprungenen Test.
- Status: Annahme. Ausgenommen sind `docs/**`, `**/*.md`, `LICENSE`, `icons/**`, `.githooks/**` und `.github/pull_request_template.md`. Ob Tests Dateien aus diesen Pfaden lesen, ist nicht geprueft (`tests/` nicht gelesen).
- Status: Entwurf. Ausloeser: `pull_request` und Push auf `main`, beide mit derselben `paths-ignore`-Liste.
- Status: Entwurf. Ein Job auf `ubuntu-latest` mit Node 24: erst `npm run check`, dann `npm test`. Der Test laeuft auch dann, wenn der Check fehlschlaegt, damit beide Fehler in einem Lauf sichtbar sind.
- Status: Entwurf. Bei Pull Requests schreibt der Workflow das Ergebnis als einen Kommentar (Marker `<!-- ci-ergebnis -->`, wird bei jedem Lauf aktualisiert): Erfolg oder Fehler, Zahl der Tests laut `test.log`, bei Fehlern die letzten Zeilen der Logs.
- Status: Annahme. Rechte `contents: read` und `pull-requests: write`. Nicht geprueft, ob sie bei einem privaten Repo im Free-Plan ausreichen.
- Status: Annahme. Aktionsversionen `actions/checkout@v7`, `actions/setup-node@v7`, `actions/github-script@v8`. Nicht gegen die Action-Repos geprueft. Bei einem Fehler im ersten Lauf werden sie im selben PR angepasst.
- Status: Entwurf. Der Workflow ist nicht als Pflichtpruefung fuer `main` eingerichtet. Ein Pfadfilter und eine Pflichtpruefung vertragen sich nicht ohne Weiteres (uebersprungene Pruefung bleibt "wartend").

## Offene Punkte

- Laufen die Tests auf Linux? Ein Lauf des Nutzers auf macOS wurde als erfolgreich gemeldet (siehe `urs-ascii-test.md`). Die Ausgabe liegt nicht vor.
- Gibt der Test-Runner `node --test` in Node 24 die Zeilen "tests", "pass" und "fail" aus? Sonst steht im Kommentar "?".
- Reicht das Kontingent fuer private Repos im Free-Plan? Erwartet werden wenige Minuten pro Lauf. Gemessen ist nichts.
- Zweiter Workflow (gescriptetes Bearbeiten grosser Dateien): nicht Teil von #263. Umfang offen.
