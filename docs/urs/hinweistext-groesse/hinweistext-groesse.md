# Hinweistext im Desktoplayout: Größe (#182)

Datum: 2026-12-02. Status je Eintrag. Issue: #182, umgesetzt in PR #183 (gemergt).

## Größe

- Status: bestätigt (Nutzer, 2026-12-02: "ich möchte, dass der Hinweistext unter dem eingabefeld zumindest im desktoplayout etws größer wird (2 punkte)").
- Der Hinweistext im Block "Hinweise" unter den Feldern wird im Desktoplayout um 2 pt größer.

## Betroffene Elemente

- Status: bestätigt (Nutzer, 2026-12-02: ".hint und .ctx-notes"; zum Titel: "ja").
- `.hint-wrap .hint` und `.ctx-notes` (vorher `.8rem`) sowie `.hint-title` (vorher `.7rem`).
- Nicht betroffen: `.live-hint` (Zeile mit nicht umgewandelten Wörtern).

## Werte

- Status: bestätigt (Nutzer, 2026-12-02: "im Browser passt alles").
- 2 pt entsprechen etwa 2,67 px oder `.17rem` bei 16 px Basisgröße.
- `.hint-wrap .hint` und `.ctx-notes`: `.97rem`. `.hint-title`: `.87rem`.

## Desktoplayout

- Status: bestätigt (Nutzer, 2026-12-02: "Bestätige die Annahme zur Grenze von 761 px"). "Desktoplayout" heißt ab 761 px Breite (`@media (min-width: 761px)`), passend zur vorhandenen Grenze `max-width: 760px`.
- Das Handy-Layout bleibt unverändert. Die Aussage des Nutzers war "zumindest im desktoplayout"; eine Handy-Änderung war nicht verlangt.

## Stand

- Umgesetzt in `style.css`: neuer Block am Dateiende (PR #183).
- Offen: ob `script.js` oder `engine.js` die Größe per Inline-Style setzt, ist nicht gelesen.
