# Entscheidung: Eingabe Neugriechisch (`el`), Version 1.8.2

Datum: 30.11.2026. Status je Punkt in der Zeile. Grundlage: Prüfung von `src/00-cyrillic-basis.js`, `src/37-notes-a.js`, `src/48-punctuation.js`, `src/49-generic.js` und der Testliste am 30.11.2026 (gelesen). Nicht gelesen: Beispieltext, Schriftart-Eintrag, `tests/golden.json`, `tests/property.test.js`.

## Entscheidungen

- E1 (bestätigt): ΐ und ΰ ergänzen. Eingabe `i:'` → ΐ, `y:'` → ΰ, `u:'` → ΰ (Vorschlag des Assistenten, vom Nutzer „wie im Vorschlag“ bestätigt).
- E2 (bestätigt): Orthographische Eingabe bleibt. `b` am Wortanfang → μπ, sonst → β. `v` → β bleibt. `mp` → μπ bleibt. Umsetzung (Annahme, nicht gelesen): Eintrag `CTX.el` in `src/41-context.js`; der Tabelleneintrag für `b` müsste μπ sein, damit die Prüfung „jeder Eingabeschlüssel ergibt allein getippt seinen Eintrag“ in `tests/property.test.js` besteht.
- E3 (bestätigt): Hinweistext erweitern um Doppelbelegungen (`b`/`v`, `y`/`u`, `x`/`ks`), die Digraph-Regel (`th`, `ps`, `ks` ergeben immer θ, ψ, ξ; Trenner `\` für τ+η und Ähnliches), die neuen Tasten für η und ΐ/ΰ sowie den letzten Satz „Nicht von Muttersprachlern geprüft.“. Höchstens 450 Zeichen, in begründeten Fällen bis 700.
- E4 (bestätigt): Neue Testdatei `tests/el.test.js` mit festen Eingabe-Ausgabe-Fällen. Danach `npm run golden` und `git diff --numstat` prüfen (keine gelöschten Zeilen). Vorher prüfen, ob der Name schon existiert (am 30.11.2026 nicht in `tests/` vorhanden).
- E5 (bestätigt): η wird nicht mehr über `h` eingegeben. Drei Varianten, alle erlaubt: `ē`, `e:` und `ee` → η (Optionen A, B und C des Nutzers). Mit Akzent: `ē'`, `e:'`, `ee'` → ή. Folge: `ee` ergibt immer η; ein echtes εε wird `e\e` getippt, ein ε vor έ als `e\e'`.
- E6 (bestätigt, 30.11.2026): `h` allein → η und `h'` → ή entfallen. Die Digraphen `th`, `ch` und `ph` bleiben. Alte Eingaben mit `h` bleiben als Latein stehen. Die Antwort des Nutzers lautete „Soll h allein entfallen“; sie wurde als Zustimmung gelesen (mehrdeutig, Lesart vom Assistenten genannt).

## Offen

- Großschreibung der neuen Tasten (`Ee`, `EE`, `Ē`) prüfen; ΐ und ΰ haben keine einfachen Großformen.
- Umsetzung in `src/` steht aus (Code braucht eine eigene Bestätigung).
