# Tastenleiste bei `cprt`, `otk` und `todr` und `tests/vowels.test.js`, Entscheidungen Version 1.8.3

Stand: 2026-12-02. Status: Entwurf. Zu den Issues #78 und #79 (Meilenstein 1.8.3). Nummern: `T1`, `T2`.
Auftrag des Nutzers (2026-12-02): „Löse Issue 78 und 79“. Der Vorschlag (Taste `'` entfällt, #79 ohne Änderung schließen) wurde im Chat am 2026-12-02 mit „Yes“ bestätigt.

## Entscheidungen

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| T1 | Taste `'` in der Tastenleiste bei `cprt`, `otk`, `todr` | Die Taste entfällt bei diesen drei Schriften; der Trenner `\` bleibt. Umsetzung: die Typen `cprt`, `otk` und `todhri` (Schema `todr`) kommen in die Ausnahmeliste in `buildKeys` in `script.js`. Test in `tests/ui-smoke.test.js` | bestätigt | 2026-12-02 |
| T2 | `tests/vowels.test.js` für `armi` und `cprt` | Keine Änderung. Der Test „Nur Persisch, Urdu, Paschto, Sorani, Arabisch und Swahili Ajami (Umschrift) sind vokalisierbar“ erwartet genau `arn`, `ckb`, `fa`, `ps`, `sw`, `ur`; `armi` und `cprt` stehen nicht darin. Der Test „Die Option ändert keine andere Schrift (Vergleich über alle Beispiele)“ läuft über alle Schemata ohne `vocalize`, auch über `armi` und `cprt` | bestätigt | 2026-12-02 |

## Befund (am 2026-12-02 gelesen)

- `script.js` (Blob `f1a8f7d`; beim Lesen abgeschnitten): `buildKeys` setzt als Grundtaste `'`, außer bei Typen aus einer Ausnahmeliste (`telex`, `rota`, `syllabic`, `hangul`, `kana`, `nko`, `linb` und weitere); bei Abugidas ist es `^`. Die Taste `\` kommt immer dazu.
- Typen der drei Schriften: `cprt` (`src/35x-cypriot.js`, Blob `b8ef5d5`), `otk` (`src/35v-old-turkic.js`, Blob `d32ae56`) und `todhri` (`src/35u-todhri.js`, Blob `f8e386e`, Schema-Id `todr`). Keiner steht in der Ausnahmeliste.
- `'` hat in den drei Schriften keine Bedeutung: `cprt` reicht unbekannte Zeichen unverändert durch; bei `otk` und `todr` sind `\` und `~` die Sonderzeichen, nicht `'`.
- `tests/vowels.test.js` (Blob `c7b75e2`) gelesen; Ergebnis siehe T2.
- Nicht gelesen: der `type` von `ru` (Vergleich im Test), der Teil von `script.js` nach `buildKeys`, der `type` von `armi` (dort hat `'` eine Bedeutung, `armi` ist nicht Teil von T1).

## Offene Punkte

- Zeile in `script.js` ändern (Nutzer, lokal), Test in `tests/ui-smoke.test.js`, Pull Request. Danach #78 und #79 schließen (jeweils eigene Bestätigung).
