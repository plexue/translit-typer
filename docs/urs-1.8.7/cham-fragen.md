# Cham: Fragen und Widersprüche (Entwurf)

Stand: 08.12.2026. Quellen und Lesestand: `cham.md`. Status: bestätigt (Nutzer), Annahme, Entwurf oder offen.

## Widersprüche in den Quellen

- Inhärenter Vokal der Nasale: Wikipedia en schreibt â, Wikipedia de schreibt eu.
- Transkription von [ɲ]: Wikipedia en schreibt ny, Wikipedia de schreibt nh.
- Sprecherzahl: 245.000 (en), 230.000 (de), 318.900 (Omniglot).
- Umfang der Schrift: Wikipedia en nennt eine östliche Schrift (Unicode seit 5.1) und eine westliche (nicht im Block); Omniglot sagt, dass Westliche Cham meist Arabisch schreiben.
- Nasalpaare: Wikipedia und r12a unterscheiden /ɨ/ und /a/; champa.one liest beide Buchstaben mit [a] und schreibt dasselbe Wort mit beiden Formen.
- ꨲ nach Nasalen: r12a schreibt anâk ohne ꨲ (ꨀꨗꩀ), champa.one banâk mit ꨲ (ꨝꨗꨲꩀ).
- „nam“ (sechs): Wikipedia ꨗꩌ (Basis-Nasal), r12a-Beispiel ꨘꩌ (Kai-Form).
- ꨩ: Wikipedia und r12a nennen Länge; LoC, iCham und die Wiktionary-Stichprobe zeigen ein Endmarker am Wortende.
- ꨯꨱ: Wikipedia schreibt -ao, r12a nennt /ɔ/.
- ꨡ: Wikipedia, r12a und Wiktionary /ɓ/, Podam /mb/.
- ꨧ: Wikipedia und r12a /s/, Podam /ʃ/.
- ꨓ bis ꨖ: Wikipedia dental, r12a alveolar.
- ꨃ: r12a /ɛ/, Podam /e/.
- ꨒ: r12a und Wikipedia /j/; /ʄ/ ohne Quelle.

## Fragen

| Nr. | Frage | Antwort | Status |
|---|---|---|---|
| F1 | Umfang: nur Ost-Cham oder Akhar Srak als Hinweis? | Ost-Cham und zusätzlich Cham-Jawi (Option C) | bestätigt |
| F2 | Issue: eigenes Cham-Issue oder Cham in #57? | Cham bleibt in #57 | bestätigt |
| F3 | Grundlage der Eingabe: ALA-LC (EFEO), Rumi oder eigener Entwurf? | EFEO/LoC Standard, Rumi zweite wählbare Option (F3a) | bestätigt |
| F4 | Nasale: â oder eu, ny oder nh; Eingabe. | Name nach Wikipedia en (â), `ny`; Eingabe siehe F17 | bestätigt, Eingabe Entwurf |
| F5 | Auslaut: Wie erkennt die Engine das Silbenende? | Konsonant ohne folgenden Vokal ist überall Auslaut; Digraphe Vorrang; `+` trennt | bestätigt |
| F6 | ꨒ nja: IPA. | /j/ und /ʄ/ gleichrangig; Quelle für /ʄ/ fehlt | bestätigt, Quelle offen |
| F7 | Vokalzeichen: IPA. | r12a-Werte (Option A); Thurgood noch prüfen | Annahme |
| F8 | U+AA41 und U+AA43: Rolle? | ꩃ `ng` (Kombizeichen), ꩂ `ngg` (Buchstabe); ꩁ `g` (nur r12a) | bestätigt, ꩁ Annahme |
| F9 | Medialen. | `y`, `r`, `l`, `w` vor Vokal | Entwurf |
| F10 | Beispieltext und Homkar. | Homkar `omm`; Beispiele `jyên`, `payo`, `am'êk` | bestätigt (alter Stand) |
| F11 | Schriftart: Noto Sans Cham; Abdeckung im Browser prüfen. | nach der Tabelle | offen |
| F12 | Schriftgruppe und Region (Südostasien). | Vorschlag nach der Tabelle | offen |
| F13 | Cham und Cham-Jawi: beide in #57? | beide in #57 (Option A) | bestätigt |
| F14 | Nasalpaare: Wahl nach Folgevokal oder eigene Eingabe? | Option A war bestätigt; ersetzt durch F17 | überholt |
| F15 | ꨩ: Länge oder Endmarker? | Länge in der Wortmitte, Endmarker am Wortende, abschaltbar; Beleg für -o und Einsilber im Wikipedia-Beispieltext (`payô`, `ha`) | Annahme |
| F16 | Eingabe für ꨱ. | zusammengelegt mit F18 | überholt |
| F17 | Nasalregel: Basis-Nasal /ɨ/, Kai-Form /a/; Vokalzeichen, Mediale und Auslaut mit Basis-Nasal; Eingaben `ngâ`, `ngá`, `nga'`, `ng'`; ꨲ nach Nasalen (champa.one „banâk“)? | Regel im Entwurf; Frage zu ꨲ nach Nasalen: nicht vorgesehen oder per Markierung möglich? | Entwurf, Teilfrage offen |
| F18 | ꨱ und ꨮꨩ: Eingabe. | Vorschlag A: ꨱ = `ee`, ꨮꨩ entfällt; Vorschlag B: ꨱ = `ee`, ꨮꨩ nur über `e+aa` | offen |
| F19 | Issue #57 als Ganzes nach 1.8.7 (mit Lampung und Sasak) oder eigenes Cham-Issue? | Nutzer hat Meilenstein 1.8.7 beschlossen; Zuordnung von #57 offen | offen |
