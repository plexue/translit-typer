# Branch pro Version

- Datum: 2026-12-02
- Status: bestätigt
- Hinweis (2026-12-08): Regel 3 nennt `docs/urs-x.y.z/`. Diese Ordner werden aufgelöst; die URS liegt künftig in `docs/urs/<thema>/` (siehe `urs-ordner.md`, O1). Der Rest der Regel bleibt.

## Regel
1. Pro Version gibt es genau einen Branch `version/x.y.z` (erste Anwendung: `version/1.8.3`), abgezweigt von `main`.
2. Der Branch wird erst angelegt, wenn die Version mindestens zwei konkrete Issues hat.
3. URS (`docs/urs-x.y.z/`), Code, Tests, Fixes und Doku (inkl. CHANGES.md) liegen auf diesem Branch.
4. Reihenfolge: URS-Fragen klären, URS aktualisieren und pushen, Code pushen, Tests, Fixes pushen, Doku, dann PR.
5. Es gibt einen PR nach `main`. Die URS ist Teil dieses PRs.
6. Issues und Meilenstein werden nach dem Merge geschlossen, jeweils mit eigener Bestätigung.
7. Tag und Release macht der Nutzer.
