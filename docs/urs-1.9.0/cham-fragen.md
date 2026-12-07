# Cham: Fragen und Widersprüche (Entwurf)

Stand: 07.12.2026. Quellen und Lesestand: `cham.md`. Status: bestätigt (Nutzer), Annahme oder offen.

## Widersprüche in den Quellen

- Inhärenter Vokal der Nasale: Wikipedia en schreibt â, Wikipedia de schreibt eu.
- Transkription von [ɲ]: Wikipedia en schreibt ny, Wikipedia de schreibt nh.
- Sprecherzahl: 245.000 (en), 230.000 (de), 318.900 (Omniglot).
- Umfang der Schrift: Wikipedia en nennt eine östliche Schrift (Unicode seit 5.1) und eine westliche (nicht im Block, Stand Ende 2023 laut Artikel); Omniglot sagt, dass Westliche Cham meist Arabisch schreiben.
- ꨩ: Wikipedia und r12a nennen Länge; LoC, iCham und die Wiktionary-Stichprobe zeigen ein Endmarker am Wortende.
- ꨯꨱ: Wikipedia schreibt -ao, r12a nennt /ɔ/.
- ꨡ: Wikipedia, r12a und Wiktionary /ɓ/, Podam /mb/.
- ꨧ: Wikipedia /s/, Podam /ʃ/.
- ꨕ ꨖ: Wikipedia dental, r12a weicht ab.

## Fragen

| Nr. | Frage | Antwort | Status |
|---|---|---|---|
| F1 | Umfang: nur Ost-Cham oder Akhar Srak als Hinweis dokumentieren? | Ost-Cham und zusätzlich Cham-Jawi (Option C) | bestätigt |
| F2 | Issue: #57 bündelt Lampung, Sasak und Cham. Eigenes Cham-Issue oder Cham in #57 lassen? | Cham bleibt in #57 | bestätigt |
| F3 | Grundlage der Eingabe: ALA-LC (EFEO), Rumi oder eigener Entwurf? | EFEO/LoC Standard, Rumi zweite wählbare Option (F3a) | bestätigt |
| F4 | Nasale: â oder eu, ny oder nh; Eingabe für ꨊ ꨐ ꨗ ꨟ. | Name nach Wikipedia en (â), `ny`; Eingabe `ng'` `ny'` `n'` `m'` oder `ngâ` `nyâ` `nâ` `mâ` (F14) | bestätigt |
| F5 | Auslaut: Wie erkennt die Engine das Silbenende? | B: Konsonant ohne folgenden Vokal ist überall Auslaut; Digraphe Vorrang; `+` trennt | bestätigt |
| F6 | ꨒ nja: Wikipedia nennt IPA /j/. | /j/ und /ʄ/ gleichrangig mit Quelle (Option C); Quelle für /ʄ/ nachzutragen | bestätigt, Quelle offen |
| F7 | Vokalzeichen: Wikipedia nennt keine IPA-Werte. | r12a-Werte mit Status Annahme (Option A); Thurgood noch prüfen | Annahme |
| F8 | U+AA41 und U+AA43: Rolle? | ꩃ `ng` (Kombizeichen), ꩂ `ngg` (Buchstabe) (F8 C, F8a, F8b A); ꩁ `g` (nur r12a) | bestätigt, ꩁ Annahme |
| F9 | Medialen: `kya`, `kwa` statt `kia`, `kua`. | `y`, `r` bestätigt; `l`, `w` Annahme | teils bestätigt |
| F10 | Beispieltext und Homkar. | Homkar `omm` (Option 2); drei Beispiele `jyên`, `payo`, `am'êk` (Option A, Wikipedia-Beispieltext) | bestätigt |
| F11 | Schriftart: Noto Sans Cham; Abdeckung im Browser prüfen. | nach der Tabelle | offen |
| F12 | Schriftgruppe und Region (Südostasien). | Vorschlag nach der Tabelle | offen |
| F13 | Cham und Cham-Jawi: beide in #57? | beide in #57 (Option A) | bestätigt |
| F14 | Nasalpaare: Wahl nach Folgevokal oder eigene Eingabe? | eigene Eingabe mit Apostroph (Option A); Folgevokal-Regel durch 18 Fälle widerlegt | bestätigt |
| F15 | ꨩ: Länge oder Endmarker? | Regeln in `cham-zeichenliste.md` (Option B, abschaltbar); selbstständige Vokale auch nach `+`; Beleg für -o und Einsilber im Wikipedia-Beispieltext (`payô`, `ha`) | Annahme |
| F16 | Eingabe für ꨱ (U+AA31, /əː/ nach r12a). | offen | offen |
