# Projektanweisung, Entwurf v2 (Vereinfachung)

Datum: 2026-12-02. Status: Entwurf. Bestätigt sind V1 bis V9 (2026-12-02). Offen sind nur die unten genannten Einzelpunkte.

Ziel: so wenig wie möglich doppelt führen, näher an GitHub-Standards. Ergänzt `projektanweisung-neu.md` (bleibt unverändert). Jeder Abschnitt nennt den Vorschlag (V1 bis V9), der in der Besprechung einzeln bestätigt wird.

## Struktur

- `TODO.md`: gehört nur dem Nutzer, Ideensammlung. Perplexity liest, schreibt nie hinein.
- Angenommener offener Punkt: genau ein Ort mit Inhalt, ein Issue. Nie nur im Chat. (V8, bestätigt 2026-12-02)
- Issue: Detailfassung eines Punkts mit offenen Fragen, Quellen oder Diskussionsbedarf. Label `enhancement` für neue Funktionen.
- Version "x.y.z": erst anlegen, wenn sie mindestens zwei konkrete Issues hat. Dann nur der Meilenstein "x.y.z" mit einem Satz Ziel in der Beschreibung. Der Meilenstein ist der einzige Ort für den Umfang; `umfang.md` entfällt. (V1, bestätigt 2026-12-02)
- Entscheidungen zur Version: `docs/urs-<version>/entscheidungen.md`.

## V1: Meilenstein statt umfang.md (bestätigt 2026-12-02)

- Der Meilenstein ist der einzige Ort für Umfang, Zuordnung und Fälligkeitsdatum. Neue Versionen bekommen kein `umfang.md`.
- Die Meilenstein-Beschreibung darf einen Satz Ziel enthalten. Das ersetzt die Regel "nur Name, ohne Beschreibung".
- Bestehende Versionen (Weg B): `umfang.md` offener Versionen wird migriert, `umfang.md` abgeschlossener Versionen bleibt als Historie. Was nicht aus GitHub ableitbar ist (zum Beispiel eine beschlossene Reihenfolge), kommt nach `docs/urs-<version>/entscheidungen.md`.
- Offen sind alle Versionen größer als 1.8.3 (Nutzer, 2026-12-02). Ordner unter `docs/` (gelesen): `urs-1.8.4`, `urs-1.8.5`, `urs-1.8.6`, `urs-1.9.0`, `urs-1.9.9`, `urs-2.0.0`, `urs-2.3.0`, `urs-2.5.0`. Die Versionen bis 1.8.3 gelten als abgeschlossen; ihre Dateien bleiben.
- Release: Die Anpassung von `umfang.md` beider Versionen im selben PR entfällt. Die Prüfung vor dem Build lautet: Meilenstein und Issues der Version stimmen überein.

## Entscheidungen

- Jede Nutzerentscheidung zu Verhalten, Zuordnung, Umfang oder Regeln steht in `docs/urs-<version>/` oder `docs/urs-allgemein/`, und nur dort. Das Issue verlinkt darauf, ohne den Text zu wiederholen.
- Reine Umsetzungsdetails ohne Verhaltensänderung bleiben im Issue oder PR. Im Zweifel `docs/`.
- Zeichentabellen und Zuordnungen (Zeichen zu Schriftsystem) immer in `docs/`.
- Pro Eintrag Datum und Status (Entwurf, bestätigt, Annahme). "Bestätigt" erst nach ausdrücklicher Bestätigung.
- Schriftsysteme: Wikipedia und Omniglot.com sind die Grundlage, dazu https://languages.fandom.com/.

## V3: Kein Push auf main (bestätigt 2026-12-02, Ersatzlösung Option C)

- Alles läuft über Branch und Pull Request, auch kleine Nachträge in einer Datei. Die bisherige Ausnahme "auf main nur reine Nachträge in einer Datei, nur mit Zustimmung" entfällt. Kein Push auf `main`.
- Pushes von Entscheidungsdateien auf Branches ohne Rückfrage (`urs-pushes.md`) bleiben unberührt.
- Branch-Schutz für `main`: Auf dem Konto des Nutzers nicht möglich (Nutzer, 2026-12-02). Laut GitHub-Dokumentation sind Branch-Schutz und Rulesets in privaten Repositories erst mit GitHub Pro, Team oder Enterprise verfügbar ([Protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), [Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)).
- Ersatzlösung: Option C (Nutzer, 2026-12-02). Es gibt keine serverseitige Sperre. Sie besteht aus vier Teilen:
- 1. Textregel: Perplexity schreibt nie auf `main` und führt keinen Merge aus.
- 2. Lokaler `pre-push`-Hook für Pushes des Nutzers. Die Datei `.githooks/pre-push` kommt ins Repository (Nutzer, 2026-12-02); Branch und PR sind nötig. Er wirkt nur lokal, ist mit `--no-verify` umgehbar und erreicht keine Pushes über den GitHub-Connector. Das Skript steht im Anhang 2. Die Einrichtung je Klon macht der Nutzer: `git config core.hooksPath .githooks`.
- 3. Kontrolle im Nachhinein: Auf Wunsch des Nutzers und bei der Release-Vorbereitung liest Perplexity die letzten Commits auf `main` und meldet jeden Commit ohne zugehörigen PR. Das verhindert nichts, es macht Verstöße nur sichtbar.
- 4. Zusätzliche Hürde: Der Connector verlangt pro Schreibaufruf eine eigene Freigabe (V7).
- Nicht gewählt: GitHub Pro (serverseitige Sperre im privaten Repository) und ein öffentliches Repository. Der Nutzer kann später wechseln; dann wird dieser Abschnitt angepasst.

## V4: Branches und Pushes (bestätigt 2026-12-02)

- Releases: Es gilt `branch-pro-version.md` unverändert (ein Branch `version/x.y.z`, ein PR nach `main`).
- Alles andere: ein Branch pro Thema, mehrere Commits erlaubt. Der PR-Diff ersetzt die Vergleiche nach dem Push (bestehende Dateien gegen `main`, neue gegen die Quelle). Issue-Texte werden weiter nach dem Anlegen oder Ändern zurückgelesen und verglichen, weil sie nicht im PR-Diff stehen.
- Mehrere Dateien in einem Push sind auf einem Branch erlaubt, wenn sie zum selben Thema gehören. Die Grenze von 420 Zeichen je Datei (`push-mehrere-dateien.md`) und die Regel "ein Push pro Datei" entfallen.
- Vor jeder Änderung den Stand des Branches lesen und den Blob-SHA nennen. Vor einer neuen Datei prüfen, ob der Name existiert.
- Vor dem Push nennen: Dateien, geänderte Abschnitte, wörtlich bleibende Abschnitte. Nach dem Push: Dateien, Branch, Commit-ID.
- Genau den zugestimmten Inhalt pushen; bei Abweichung vorher zeigen.
- Merge, Tags, Releases und lokale Git-Befehle macht der Nutzer.

## V5: Vorlagen und Labels (bestätigt 2026-12-02)

- PR-Vorlage `.github/pull_request_template.md` (gelesen, Blob-SHA `14714e0e`): Die zwei Zeilen der Prüfliste zu `TODO-x.x.x.md` und zur Tabellenzeile in `TODO.md` entfallen. Neuer Abschnitt "Issues" mit "Closes #n" (nur wenn das Issue ganz erledigt ist). Die Zeilen zu Entscheidungen in `docs/`, zu `CHANGES.md` (nur angehängt, deletions = 0) und zu den Verweisen bleiben.
- Issue-Formular `.github/ISSUE_TEMPLATE/` (Datei existiert nicht): ein Formular "Detailfassung" mit den Labels `perplexity` und, bei neuen Funktionen, `enhancement`; Felder: offene Fragen, Quellen, Entscheidungen in `docs/`.
- Label-Liste (Nutzer, 2026-12-02): `enhancement` (neue Funktion oder neue Schrift), `bug` (Fehler; bleibt, steht auf den Issues #117 und #124), `documentation` (Doku, Hinweise, Hilfetexte), `perplexity` (von Perplexity angelegt), `bestandssystem` (Überarbeitung einer vorhandenen Schrift), `darstellung` (Glyphen, Schriftart, Anzeige), `technik` (Aufräumen, Struktur, Tests). Die drei neuen Labels hat der Nutzer am 2026-12-02 angelegt; von GitHub gelesen: 14 Labels, darunter die drei mit den Farben `5319e7`, `fbca04` und `0e8a16`. Die Standard-Labels `accessibility`, `duplicate`, `good first issue`, `help wanted`, `invalid`, `question` und `wontfix` bleiben unberührt (Annahme).
- Die Release-Checkliste bleibt in `README.md`, Abschnitt "Versionen und Releases", und wird nicht als Issue-Vorlage dupliziert. Dort kommt ein Schritt dazu: Entwurf der Release Notes prüfen (V2).
- `.github/release.yml` (Datei existiert nicht) gruppiert die Release Notes nach den Labels der Pull Requests, nicht der Issues. Vorschlag (Entwurf), Reihenfolge der Kategorien: Neue Funktionen (`enhancement`), Fehlerbehebungen (`bug`), Bestandssysteme (`bestandssystem`), Darstellung (`darstellung`), Dokumentation (`documentation`), Technik (`technik`), dazu eine Sammelkategorie für alles andere. Ob der Connector Labels an Pull Requests setzen kann, ist nicht geprüft; ein Werkzeug zum Anlegen von Labels hat er nicht.
- PR-Titel: "Version x.y.z: Kurzbeschreibung" oder "Doku: Kurzbeschreibung".
- Die Dateien sind noch nicht angelegt. Jede Änderung braucht Branch und PR (V3, V4).

## Issues schließen

- Standard-Schlüsselwörter ("Closes #n") im PR, wenn das Issue ganz erledigt ist. Der Merge durch den Nutzer schließt es. Eine eigene Bestätigung entfällt dafür.

## V7: Bestätigungen bündeln (bestätigt 2026-12-02)

- Plan-Bestätigung (einmal je Plan): Branch anlegen, Dateien auf einem Branch pushen, PR anlegen. Perplexity nennt vorher Branch, Dateien, geänderte und wörtlich bleibende Abschnitte, PR-Titel und -Beschreibung. Das "ja" des Nutzers deckt den Plan ab. Ob der PR dazugehört, ist offen.
- Einzelbestätigung: Issue ändern oder schließen, Meilenstein oder Label anlegen, Löschen, Release. Jeweils mit Titel, Text, Label, Meilenstein.
- Nur der Nutzer: Merge, Tags, Releases, lokale Git-Befehle.
- Neue Issues: vorab Titel, Text, Label, Meilenstein nennen; vorher Titelsuche (Treffer melden). Nutzertext kommt wörtlich ins Issue. Nachher zurücklesen und melden. Das bleibt, auch bei Plan-Bestätigung.
- Technische Grenze: Der GitHub-Connector verlangt pro Schreibaufruf eine eigene Freigabe, gebunden an die genauen Argumente (`urs-pushes.md`, Abschnitt "Einschränkung (technisch)"). Die Plan-Bestätigung spart nur Rückfragen im Chat, nicht diese Freigabe. Welche Einstellungen der Connector bietet, ist nicht gelesen.

## V8: Offene Punkte nur als Issue (bestätigt 2026-12-02)

- Jeder angenommene offene Punkt hat genau einen Ort mit Inhalt: ein GitHub-Issue. Nie nur im Chat.
- Ein GitHub Project wird nicht verwendet. Es existiert nicht (Nutzer, 2026-12-02); Issues mit Meilenstein und Label genügen.
- `TODO.md` bleibt die Ideensammlung des Nutzers ohne Verpflichtung. Ein Eintrag wird erst zum Issue, wenn der Nutzer ihn annimmt. Angenommene Punkte ohne Issue bekommen eines (Einzelbestätigung, V7).
- Vorschläge von Perplexity dürfen im Chat stehen. Wird ein Vorschlag angenommen, wird er ein Issue.

## V9: Lokale Befehle für Windows und macOS (bestätigt 2026-12-02)

- Befehle für den Nutzer stehen als Codeblock, getrennt für Windows (PowerShell, `C:\GitHub\translit-typer`) und macOS (Terminal, zsh). Andere Systeme werden nicht bedient (Nutzer: "Nur windows und mac").
- Der Pfad zum Repository auf dem Mac ist nicht bekannt; Befehle für macOS tragen einen Platzhalter.
- Das ersetzt die Zeile "Windows, PowerShell, C:\GitHub\translit-typer" unter "Lokales" in `projektanweisung-neu.md`.

## V2: CHANGES.md und Release Notes (bestätigt 2026-12-02, Option B)

- Die GitHub-Release-Notes werden aus PR-Titeln und Labels erzeugt (`.github/release.yml`, nach Labels gruppiert). Sie tragen die vollständige Liste der Issues und PRs.
- `CHANGES.md` behält pro Version nur: eine Kurzbeschreibung (Neu, Geändert) mit Issue-Nummern, die Zählwerte (Schriften, Tests) und redaktionelle Hinweise.
- Nicht mehr in `CHANGES.md`: Dateilisten, Diff-Zahlen (zum Beispiel Zeilen in `tests/golden.json`) und PR-Nummern. Sie stehen im Release oder im PR.
- Issue-Nummern bleiben in `CHANGES.md`, damit die Datei ohne GitHub lesbar ist.
- Regeln für `CHANGES.md` bleiben: nur an der vom Nutzer genannten Stelle anhängen, Bestehendes Zeichen für Zeichen, neue Versionen oben, immer Branch plus PR, nie `main`, vor dem Push Eintragstext und Blob-SHA nennen, Text braucht Bestätigung.
- Prüfung nach dem Push: deletions 0. Die Prüfung "additions passt zum Eintrag" bleibt, nur ohne Diff-Zahlen im Text.
- Meilenstein und Issues der Version schließen. Offene Reste einmal in die nächste Version verschieben, nicht kopieren.
- Vor dem Build: Meilenstein und Issues der Version stimmen überein.
- Das Archiv `CHANGES-archiv.md` liegt im Wurzelverzeichnis (Nutzer, 2026-12-02). Die bisherige `CHANGES.md` wurde mit Release 1.8.2 archiviert.

## V6: Zeichenregel als Test (bestätigt 2026-12-02)

- In Code-Dateien (.js, .html, .css) stehen nicht-ASCII-Zeichen als Unicode-Codepoints. Ein Test erzwingt das: `tests/ascii.test.js` läuft mit `npm test` (`node --test tests/`). Es gibt kein CI (`.github/workflows/` existiert nicht) und kein eigenes Skript.
- Schreibweise je Dateityp (Nutzer, 2026-12-02): In `.js` (auch in `<script>` von `index.html`) als `\uXXXX`, in HTML (`index.html`, außerhalb von `<script>`) in der HTML-Schreibweise `&#xXXXX;`, in `.css` als CSS-Escape `\XXXX`.
- Umfang: `.js`, `.html` und `.css` (Nutzer, 2026-12-02). Ausgeschlossen: `.git`, `node_modules`, `previous-versions`, `docs`, `icons`. Markdown-Dateien und `tests/golden.json` fallen durch die Endung heraus.
- Bestand: Eine Liste `ALTLASTEN` im Test enthält Dateien mit bekannten Verstößen. Ein zweiter Test schlägt fehl, wenn ein Eintrag fehlt oder die Datei sauber ist, damit die Liste nur kleiner wird. Die Zählung und Korrektur des Bestands ist zurückgestellt und erfolgt später (Nutzer, 2026-12-02).
- Ein Sammel-Issue verfolgt die Umstellung der Bestandsdateien. Die Regel "nach und nach nachholen" entfällt.
- Nicht-lateinische Zeichen besonders prüfen.
- Der Testcode steht im Anhang. Er ist nicht angelegt und braucht Branch und PR (V3, V4). Mit dem Anlegen entfällt der Anhang.

## Prüfen

- Aussagen zu Repo, Tests, Build, Issues, Meilensteinen nur, wenn gelesen oder gemeldet; sonst "nicht gelesen" oder "nicht belegt".
- Zahlen (Tests, Zeilen, Commit-IDs, Issue-Nummern, Labels, Meilensteine, additions/deletions) nur aus Nutzerausgaben oder Werkzeugergebnissen.
- Bei Umbenennen, Aufteilen, Verschieben: Verweise in README.md, NOTICE.md, CHANGES.md, Code, Tests suchen und vor der Änderung melden. Historisches in CHANGES.md bleibt.

## Lokales

- Befehle für den Nutzer als Codeblock, für Windows (PowerShell, C:\GitHub\translit-typer) und macOS (Terminal, zsh), siehe V9.

## Offene Punkte

- V1: Inhalt der Plan-Dateien der Versionen größer als 1.8.3 ist nicht gelesen. Laut `TODO.md` stehen die Pläne in `TODO-x.x.x.md`, nur 2.5.0 hat `umfang.md`; die `TODO-x.x.x.md` werden nach `projektanweisung-neu.md` aufgelöst. Wie sie in Meilenstein und Issues überführt werden, ist offen.
- V3: Die Hook-Datei `.githooks/pre-push` ist noch nicht angelegt (Branch und PR). Der Hook ist nicht getestet; ob der Dateimodus "ausführbar" über die API gesetzt wird, ist nicht geprüft. Ob das Repository privat ist, stammt aus der Angabe des Nutzers, nicht aus einer Abfrage.
- V4: `push-mehrere-dateien.md` (Blob-SHA `0e63b2b4`) bleibt unverändert; ihr Kopf soll auf die neue Regel verweisen, sobald der Entwurf in Kraft tritt.
- V5: Anlegen von PR-Vorlage (Änderung), Issue-Formular, `.github/release.yml` und `README.md`-Schritt. Die Kategorien von `release.yml` sind ein Vorschlag, nicht entschieden. Das beschreibende Feld von `perplexity` ist leer (Änderung braucht Einzelbestätigung). Die Zuordnung der Labels zu den bestehenden Issues ist nicht entschieden.
- V6: Ob `tests/` den Test automatisch aufnimmt (nur in einer Testumgebung geprüft, nicht im Repo). Der Bestand wird später gezählt und korrigiert.
- V7: Ob der PR zur Plan-Bestätigung gehört; Connector-Einstellungen für Freigaben (nicht gelesen, vom Nutzer zu prüfen).
- V8: Welche Einträge in `TODO.md` als angenommen gelten, wird beim Überführen Eintrag für Eintrag geklärt. `TODO.md` (gelesen, Blob-SHA `900ced12`) enthält Versionstabelle, Zurückgestelltes, Ideen und Vorschläge von Perplexity.
- V9: Pfad zum Repository auf dem Mac.

## Anhang: Testcode für V6 (Entwurf, nicht angelegt)

Ziel: `tests/ascii.test.js`. In einer Testumgebung geprüft (Stand vor der Aufnahme von `.css`), nicht im Repo.

```js
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const EXTENSIONS = new Set([".js", ".html", ".css"]);
const SKIP_DIRS = new Set([".git", "node_modules", "previous-versions", "docs", "icons"]);

// Bestand mit bekannten Verstoessen (Pfade relativ zum Wurzelverzeichnis, mit "/").
// Die Liste darf nur kleiner werden.
const ALTLASTEN = [];

function collect(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) collect(path.join(dir, entry.name), out);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function findNonAscii(file) {
  const found = [];
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    let col = 0;
    for (const ch of line) {
      col += 1;
      const cp = ch.codePointAt(0);
      if (cp > 0x7f) {
        found.push("Zeile " + (i + 1) + ", Spalte " + col + ": U+" +
          cp.toString(16).toUpperCase().padStart(4, "0"));
      }
    }
  });
  return found;
}

const files = collect(ROOT, []).map((f) => ({
  file: f,
  rel: path.relative(ROOT, f).split(path.sep).join("/"),
}));

test("Code-Dateien enthalten nur ASCII (Rest als Unicode-Codepoints)", () => {
  const errors = [];
  for (const { file, rel } of files) {
    if (ALTLASTEN.includes(rel)) continue;
    const hits = findNonAscii(file);
    if (hits.length) {
      errors.push(rel + " (" + hits.length + " Zeichen), erste: " + hits.slice(0, 3).join("; "));
    }
  }
  assert.deepEqual(errors, [], "Nicht-ASCII-Zeichen gefunden:\n" + errors.join("\n"));
});

test("ALTLASTEN: jeder Eintrag existiert und verstoesst noch", () => {
  const errors = [];
  for (const rel of ALTLASTEN) {
    const entry = files.find((f) => f.rel === rel);
    if (!entry) errors.push(rel + ": Datei nicht gefunden, Eintrag entfernen");
    else if (findNonAscii(entry.file).length === 0) errors.push(rel + ": ist sauber, Eintrag entfernen");
  }
  assert.deepEqual(errors, [], errors.join("\n"));
});
```

## Anhang 2: Hook für V3 (Entwurf, nicht getestet)

Ziel: `.githooks/pre-push` im Repository (Nutzer, 2026-12-02); Einrichtung einmal je Klon mit `git config core.hooksPath .githooks`. Der Aufbau folgt dem Beispiel aus einer Webquelle; geprüft wurde er nicht.

```sh
#!/bin/sh
while read local_ref local_sha remote_ref remote_sha
do
  if [ "$remote_ref" = "refs/heads/main" ]; then
    echo "Push nach main gesperrt. Branch und Pull Request verwenden." >&2
    exit 1
  fi
done
exit 0
```
