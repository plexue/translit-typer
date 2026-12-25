# Arvanitisch (aat)

Datum: 2026-12-01. Status: bestätigt am 2026-12-02.

Quelle: nur Wikipedia (en: „Albanian alphabet“, la: „Lingua Arbanitica“, el: „Αρβανίτικα“). Omniglot ist für Arvanitisch ausdrücklich nicht Grundlage.

## Kopf

Kopf und Zeichenliste sind am 2026-12-25 aus dem Code ergänzt (Annahme); die Entscheidungen A1 bis A35 sind unverändert.

- Schema-Id: `aat`
- Bezeichnung: Arvanitisch
- Region: Balkan und Südeuropa
- Schriftgruppe: Griechisch
- Richtung: links-nach-rechts (Annahme, nicht belegt)
- Code: Schema in `src/35y-arvanitic.js` (Blob `4fb9645800cf14402f2f47c405813d1b230bae86`), Konverter `CONVERTERS.arvanitic` in `src/47q-arvanitic-register.js` (Blob `0f4f60bddcdacfbd607ba29db2547d5fe59e36cf`); Region und Schriftgruppe aus dem Code und der Schemaliste (`docs/urs/schemaliste/schemaliste.md` Nr. 29).
- Konverter: eigenes Register, ein Wrapper um `convertGeneric` mit NFC der Eingabe (A31) und Schluss-Sigma (A25, A34, A35). Der Regeltyp bleibt Code; ob daraus ein Regeltyp mit Parametern wird, ist nicht entschieden.
- Ordner: `docs/urs/arvanitisch/`. Hilfeseite: nicht gelesen.
- Zeichenliste: `arvanitisch-zeichenliste.md`.
- Verwandte Themen: `docs/urs/griechisch/` (Schluss-Sigma: `griechisch-schluss-sigma.md`, S3 lässt `aat` unverändert).
- Issue: #113. Meilenstein 1.8.3: Zuordnung durch den Nutzer am 2026-12-02 (Bestätigung im Chat, danach von GitHub zurückgelesen), übernommen aus `docs/urs-1.8.3/umfang.md` (Blob `6e5ce9ef6a75d9978928081292a2df80a113b4cf`); auf GitHub nicht neu gelesen.

## Entscheidungen

- A1: Quelle für Arvanitisch ist nur Wikipedia. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A2: Die Eingabe baut auf der albanischen Rechtschreibung auf. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A3: `a` → α, Großbuchstabe Α (aus `el` geerbt). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A4: Akzentformen aus `el` (`a'`, `e'`, `i'`, `o'`, `y'` usw.) entfallen bei `aat`. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A5: `b` → lateinisches b (U+0062), Großbuchstabe B (U+0042); `v` → β/Β. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A6: `c` → τσ, Großbuchstabe Τσ (Digraph, nur das erste Zeichen groß). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A7: Für das ganze Alphabet gelten Kombinationszeichen (U+0307 Punkt darüber, U+0308 Trema, U+0330 Tilde darunter) statt Zusätzen wie i oder ϳ (Variante 2 der Wikipedia-Alphabete; Zeichen belegt durch die Wiktionary-Reihe, siehe A19). `ç` → τσ̈ (σ + U+0308). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A8: `d` → lateinisches d (U+0064), Großbuchstabe D (U+0044); `dh` → δ/Δ. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A9: Die Map von `aat` baut nicht auf `SCHEMES.el.map` auf, sie enthält nur die albanischen Eingabekürzel mit ihren Zeichen. Das ändert A3: `a` → α bleibt, aber als eigener Eintrag, nicht geerbt. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A10: `e` → ε, Großbuchstabe Ε, als eigener Eintrag (Folge aus A9). Entscheidung des Nutzers am 2026-12-01 (Folge aus A9). Status: bestätigt am 2026-12-02.
- A11: `ë` → ε + U+0330 (ε̰), Großbuchstabe Ë → Ε + U+0330 (Ε̰). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A12: `e'` ergibt dasselbe wie `ë` (Ersatz-Eingabe für Tastaturen ohne ë). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A13: `f` → φ, Großbuchstabe Φ, als eigener Eintrag. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A14: `g` → γ, Großbuchstabe Γ; `gj` → γ + U+0307 (γ̇), Großbuchstabe Gj → Γ + U+0307 (Γ̇). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A15: `h` → χ, Großbuchstabe Χ; `hj` → χ + U+0307 (χ̇), Großbuchstabe Χ + U+0307 (Χ̇). `hj` ist kein Buchstabe des Standardalbanischen und ist hier ausdrücklich als Ausnahme von A2 aufgenommen. Entscheidung des Nutzers am 2026-12-01 (ersetzt den ersten Vorschlag `h` → χ̇). Status: bestätigt am 2026-12-02.
- A16: `i` → ι, Großbuchstabe Ι, als eigener Eintrag. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A17: `j` → ϳ (U+03F3), Großbuchstabe J → Ϳ (U+037F). Die Codepunkte sind aus dem Unicode-Standard, nicht aus den Quellen, und im Test zu prüfen. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A18: `k` → κ, Großbuchstabe Κ; `q` → κ + U+0307 (κ̇), Großbuchstabe Κ̇. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A19: Wiktionary (en) ist eine zulässige Ergänzungsquelle, wenn Wikipedia-Seiten nicht lesbar sind; Wikipedia bleibt die Hauptquelle (ergänzt A1). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A20: `l` → λ, Großbuchstabe Λ; `ll` → λλ, Großbuchstabe Λλ; `lj` → λ + U+0307 (λ̇), Großbuchstabe Λ̇. `lj` ist kein Buchstabe des Standardalbanischen und eine Ausnahme von A2. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A21: `m` → μ, Großbuchstabe Μ; `n` → ν, Großbuchstabe Ν; `nj` → ν + U+0307 (ν̇), Großbuchstabe Nj → Ν + U+0307 (Ν̇). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A22: `o` → ο, Großbuchstabe Ο, als eigener Eintrag. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- A23: `p` → π, Großbuchstabe Π, als eigener Eintrag. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A24: `r` → ρ, Großbuchstabe Ρ; `rr` → ρ + U+0307 (ρ̇), Großbuchstabe Rr → Ρ + U+0307 (Ρ̇). Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A25: `s` → σ, Großbuchstabe Σ; `sh` → σ + U+0308 (σ̈), Großbuchstabe Sh → Σ + U+0308 (Σ̈). Am Wortende wird jedes kleine σ zu ς, auch vor Kombinationszeichen (ς̈) und in τσ, τσ̈, dσ, dσ̈ (τς, τς̈, dς, dς̈); der Großbuchstabe Σ bleibt. Dafür gilt ein eigenes Register `CONVERTERS.arvanitic`. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A26: `t` → τ, Großbuchstabe Τ; `th` → θ, Großbuchstabe Th → Θ. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A27: `u` → ȣ (U+0223), Großbuchstabe Ȣ (U+0222), lateinische Buchstaben; `y` → υ, Großbuchstabe Υ. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A28: `z` → ζ, Großbuchstabe Ζ; `zh` → ζ + U+0307 (ζ̇), Großbuchstabe Zh → Ζ + U+0307 (Ζ̇); `x` → d + σ (U+0064 + U+03C3), Großbuchstabe X → D + σ (U+0044 + U+03C3); `xh` → d + σ + U+0308 (dσ̈), Großbuchstabe Xh → D + σ + U+0308 (Dσ̈). Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A29: A11 bleibt bei U+0330 für `ë`, obwohl die Wiktionary-Kategorie „Arvanitika Albanian letters“ ε̱ (U+0331) führt. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A30: `gj` bleibt bei A14 (γ + U+0307), obwohl Wiktionary γϳ führt. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A31: Die Eingabe wird vor dem Abgleich mit der Map in die Form NFC normalisiert, damit `ë` (U+00EB) und `e` + U+0308 sowie `ç` (U+00E7) und `c` + U+0327 gleich behandelt werden. Die Ausgabe wird nicht normalisiert. Im Test zu prüfen. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A32: Im Code werden die Zeichen von `aat` als Unicode-Escapes abgelegt (Projektregel). Ein Test prüft die Codepunkte von b, B, d, D, ȣ, Ȣ, ϳ, Ϳ sowie die Folge d + σ bei `x` und `xh`, damit lateinische und griechische Zeichen nicht verwechselt werden. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A33: Wortende für A25: Ein kleines σ steht am Wortende, wenn danach (nach eventuellen Kombinationszeichen U+0307, U+0308, U+0330) kein Buchstabe folgt. Als Buchstabe zählen griechische Buchstaben, ϳ/Ϳ (U+03F3, U+037F) sowie die lateinischen Zeichen b, B, d, D, ȣ, Ȣ. Leerzeichen, Satzzeichen, Ziffern, Zeilenende und Textende sind Wortende. Der Apostroph zählt nicht als Buchstabe, `s'` ergibt also ς'. Das große Σ bleibt unverändert. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02. Nachtrag (2026-12-02, Status: bestätigt am 2026-12-09): Das Beispiel `s'` ergibt ς' gilt nicht mehr; seit A34 ergibt `s'` σ', weil ein einzelnes σ nicht zu ς wird. Die Liste der Buchstaben ersetzt A35.
- A34: Ein kleines σ wird nur dann zu ς, wenn im selben Wort davor ein Buchstabe steht. Ein einzelnes σ bleibt σ: `s` allein ergibt σ, `sh` allein ergibt σ̈ (das σ steht am Wortanfang), `c` ergibt τς. Ausnahme zu A25. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.
- A35: Für die Wortende-Regel (A25, A33) zählt jeder Unicode-Buchstabe als Buchstabe, nicht nur die in A33 aufgeführten; `sw` ergibt σw. Kombinationszeichen werden wie in A33 übersprungen. Apostroph, Leerzeichen, Satzzeichen, Ziffern, Zeilenende und Textende bleiben Wortende. Ersetzt A33 nur bei der Liste der Buchstaben. Entscheidung des Nutzers am 2026-12-02. Status: bestätigt am 2026-12-02.

## Offen

- Kürzel, Name, Gruppe und Region: siehe Kopf (aus dem Code und der Schemaliste, Annahme, 2026-12-25).
- Regeltyp: Das Schluss-Sigma (A25, A31, A34, A35) ist Code (`CONVERTERS.arvanitic`). Ob daraus ein Regeltyp mit Parametern wird, ist nicht entschieden.
- Widerspruch, nicht geändert: `docs/urs/editor/editor.md` führt `aat` unter `convertGeneric` ohne eigenen Konverter-Eintrag, der Code hat `CONVERTERS.arvanitic`.
- IPA, Schreibrichtung, Hilfeseite, Beispiele (`EXAMPLES.aat`) und `src/49-generic.js` nicht gelesen.
