# Cham: Fragen und Widersprüche (Entwurf)

Stand: 06.12.2026. Quellen und Lesestand: `cham.md`. Alle Punkte sind offen, bis der Nutzer sie ausdrücklich beantwortet.

## Widersprüche in den Quellen

- Inhärenter Vokal der Nasale: Wikipedia en schreibt â, Wikipedia de schreibt eu.
- Transkription von [ɲ]: Wikipedia en schreibt ny, Wikipedia de schreibt nh.
- Sprecherzahl: 245.000 (en), 230.000 (de), 318.900 (Omniglot).
- Umfang der Schrift: Wikipedia en nennt eine östliche Schrift (Unicode seit 5.1) und eine westliche (nicht im Block, Stand Ende 2023 laut Artikel); Omniglot sagt, dass Westliche Cham meist Arabisch schreiben.

## Fragen

| Nr. | Frage | Vorschlag | Status |
|---|---|---|---|
| F1 | Umfang: nur Ost-Cham oder Akhar Srak als Hinweis dokumentieren? | nur Ost-Cham (C2) | offen |
| F2 | Issue: #57 bündelt Lampung, Sasak und Cham. Eigenes Cham-Issue und #57 auf die übrigen beiden verkleinern, oder Cham in #57 lassen? | eigenes Issue (für den Meilenstein 1.9.0) | offen |
| F3 | Grundlage der Eingabe: ALA-LC (EFEO), Cham-Lateinschrift (Rumi, wie im Beispieltext bei Wikipedia) oder ein eigener Entwurf? | ALA-LC prüfen, bis dahin Entwurf der Zeichenliste | offen |
| F4 | Nasale: â oder eu, ny oder nh (Widerspruch en/de); Eingabe `ng^`, `ny^`, `n^`, `m^` für ꨊ ꨐ ꨗ ꨟ. | Eingabe wie in der Liste | offen |
| F5 | Auslaut: Eingabe `k` am Silbenende ergibt ꩀ; wie erkennt die Engine das Silbenende (Wortende, vor Konsonant, Trenner)? | Wortende und vor Konsonant; `+` trennt | offen |
| F6 | ꨒ nja: Wikipedia nennt IPA /j/ (gleich ꨢ ya). Prüfen mit Omniglot-Tabelle und Unicode-Tafel. | nicht ändern, bis geprüft | offen |
| F7 | Vokalzeichen: Wikipedia nennt keine IPA-Werte (selbst mit „Werte offen“ markiert) und die Tabelle ist im Abruf verschoben. Unicode-Namen nicht gelesen. | erst Unicode-Tafel und Omniglot lesen | offen |
| F8 | U+AA41 und U+AA43: Rolle? Nicht in der Wikipedia-Tabelle. U+AA4C (-m) und U+AA4D (-h) stammen aus Beispieltext und Zahlnamen. | Unicode-Tafel lesen | offen |
| F9 | Medialen: Wikipedia schreibt `kia`, `kua`; Eingabevorschlag `kya`, `kwa`. | Vorschlag der Liste | offen |
| F10 | Beispieltext: Der Wikipedia-Text steht in Rumi und Cham und braucht ê und ô; er passt nicht zur Eingabe der Liste. Homkar ohne Eingabe. | drei Beispiele nach bestätigter Tabelle | offen |
| F11 | Schriftart: Noto Sans Cham; Abdeckung der Zeichen und des gestrichelten Kreises U+25CC im Browser prüfen. | nach der Tabelle | offen |
| F12 | Schriftgruppe und Region (Südostasien). | Vorschlag nach der Tabelle | offen |
