# Batak: Fragen

Datum: 2026-12-21. Issue: #716. Status: Entwurf. Nur diese Datei und `batak.md` führen offene Punkte.

## Frage 1: Widersprüche in den Quellen

Gelesen: de.wikipedia.org (Batak (Schrift), vollständig), Unicode 18.0 Nameslist (vollständig), Unicode N3320r (vollständig, ohne Glyphabbildungen); Ausschnitt: en.wikipedia.org (Glyphzellen leer), r12a, id.wikipedia.org (Surat Batak), Hamburger Studie (Manuscript Cultures 14), aksara-batak.com (Lektion 5 bis 13), Omniglot. Nicht gelesen: Kozok-Kurs außer Lektion 5 bis 13.

| Nr. | Widerspruch | Fundstellen | Vorschlag | Status |
|---|---|---|---|---|
| F1a | ta (Toba): zwei Formen ᯖ und ᯗ gegen ᯖ im Code (Annahme nach r12a) | de.wikipedia.org; Unicode 18.0 Nameslist; `TODO-1.8.5.md` | beide Formen gleichwertig, der Code erzeugt ᯖ | geklärt (Unicode 18.0 Nameslist, 2026-12-21) |
| F1b | Kongressform ka (ᯄ᯦) und ha (ᯄ) für Toba gegen ᯄ nur unter Angkola-Mandailing | `TODO-1.8.5.md`; de.wikipedia.org | ha ᯄ, ka ᯄ᯦ in Toba (Kongress 2022) | geklärt (Nutzer, Option B, 2026-12-21) |
| F1c | Name "neunzehn Buchstaben" gegen 23 Grundzeichen | de.wikipedia.org; en.wikipedia.org; id.wikipedia.org | Hinweis in `batak.md` (E13) | geklärt (Nutzer, Option A, 2026-12-22) |
| F1d | Pangolat und Panongonan je Variante: Zuordnung nur in de.wikipedia.org lesbar | de.wikipedia.org; en.wikipedia.org; r12a | keine Änderung: r12a nennt ᯲ für Mandailing, Pakpak und Toba, ᯳ für Karo und Simalungun | geklärt (r12a, 2026-12-21) |
| F1e | ca (Toba): Der Code erzeugt ᯚ᯦; de.wikipedia führt für Toba kein ca; r12a erlaubt U+1BE6 in Toba für fremde Laute | `src/22a-batak.js`; de.wikipedia.org; r12a | ᯚ᯦ in Toba (Kongress 2022) | geklärt (Nutzer, Option A, 2026-12-21) |
| F1f | Der Pangolat nach Konsonant ohne Vokal hat in HS-W6 keinen passenden Regeltyp | `docs/urs-allgemein/hilfe-und-schema.md` | Regeltyp 14 (HS-W17) | geklärt (Nutzer, Option A, 2026-12-21) |
| F1g | Tompi auf ba (Karo ᯆ᯦, Pakpak ᯅ᯦, Simalungun ᯅ᯦) steht nur in de.wikipedia; Unicode und r12a erwähnen es nicht | de.wikipedia.org; Unicode 18.0 Nameslist; r12a; id.wikipedia.org; Unicode N3320r; Hamburger Studie | ba ohne Tompi in Karo (ᯆ), Pakpak und Simalungun (ᯅ) | geklärt (Nutzer, Option A, 2026-12-21) |
| F1h | Pakpak ĕ: de.wikipedia nennt ᯧᯨ, r12a nur ᯨ | de.wikipedia.org; r12a; Unicode N3320r | ᯨ (U+1BE8) erzeugt, ᯧ (U+1BE7) gleichwertig und über `ĕĕ` erreichbar | geklärt (Nutzer, Option A mit Alternative, Eingabe Option B, 2026-12-22) |
| F1i | Simalungun i: de.wikipedia nennt ᯪ, r12a ᯫ | de.wikipedia.org; r12a; aksara-batak.com (Lektion 8); Unicode 18.0 Nameslist | ᯫ (U+1BEB) erzeugt, ᯪ für Simalungun verworfen | geklärt (Nutzer, Option A, 2026-12-22) |
| F1j | Karo und Pakpak sa: die r12a-Liste führt ᯙ, de.wikipedia und Unicode ᯘ | r12a; de.wikipedia.org; Unicode 18.0 Nameslist; lontar.eu; aksara-batak.com (Lektion 8); id.wikipedia.org | ᯘ in Karo und Pakpak, ᯙ nur Simalungun; ᯙ in der r12a-Liste als Fehler der Quelle vermerkt | geklärt (Nutzer, Option A, 2026-12-22) |
| F1k | ka am Silbenende in Toba: Code und Test erzeugen ᯂ mit Pangolat (batak: ᯅᯖᯂ᯲); die Kongressform wäre ᯄ᯦ mit Pangolat; r12a nennt ᯂ in Toba nur am Silbenende | r12a; `tests/batak.test.js`; id.wikipedia.org; omniglot.com | ᯂ mit Pangolat am Silbenende, ᯄ᯦ nur am Silbenanfang (E12) | geklärt (Nutzer, Option A, 2026-12-22) |
| F1l | Simalungun ga: die Tabelle führt ᯏ, im Wort *tiga* (aksara-batak.com, Lektion 8) steht ᯎ | aksara-batak.com; de.wikipedia.org; Unicode 18.0 Nameslist; lontar.eu | ᯏ in Simalungun, ᯎ im Wort tiga als Abweichung der Quelle vermerkt | geklärt (Nutzer, Option A, 2026-12-22) |
| F1m | Endungs-h in Toba: die Tabelle erzeugt ᯱ (Test `kah`), r12a nennt: Endungs-h kommt in Toba und Mandailing nicht vor | r12a; Unicode 18.0 Nameslist; `tests/batak.test.js` | ᯱ wird für Toba nicht erzeugt, h am Silbenende ergibt ᯄ mit Pangolat (E14); ᯱ wird in Karo, Simalungun und Pakpak-Dairi erzeugt (E52, E57), in Angkola-Mandailing (ᯄ mit Pangolat wie Toba) nicht | geklärt (Nutzer, Option A, 2026-12-22; E52 geändert 2026-12-25, Angkola-Mandailing Option B 2026-12-25; Pakpak-Dairi geändert 2026-12-26, Option A, Kozok-Kurs L7) |

## Verhaltensfragen

| Nr. | Frage | Antwort oder Vorschlag | Status |
|---|---|---|---|
| F2 | Wie wählt man die Variante bei der Eingabe (Schalter oder eigene Schema-Ids)? | Ein Schema `bbc` mit Variantenschalter (E15) | geklärt (Nutzer, Option A, 2026-12-22) |
| F3 | Welche Schlüssel (`key`) und Bezeichnungen bekommen die Varianten im Schalter von `bbc`? | Sprechende Schlüssel `toba`, `karo`, `simalungun`, `angkola-mandailing`, `pakpak-dairi` (E16) | geklärt (Nutzer, Option A, 2026-12-22) |
| F4 | Welche Schriftart zeigt Batak (Noto Sans Batak, laut Noto-Dokumentation 64 Zeichen des Blocks)? | Noto Sans Batak für alle Varianten (E17) | geklärt (Nutzer, Option A, 2026-12-22) |

## Offene Punkte

Stand 2026-12-26, nach `batak.md` E3, E31, E32, E48, E50, E51, E52, E54 bis E59.

| Nr. | Punkt | Stand | Status |
|---|---|---|---|
| O1 | Karo: `o` am Wortanfang (E48) | ᯀ plus ᯭ, Beleg Kozok-Kurs L12, L13 | geklärt (Nutzer, Option A, 2026-12-25) |
| O2 | Simalungun: `u` hinter Konsonant außer sa (E50) | ᯮ, Beleg Kozok-Kurs L10 | geklärt (Nutzer, Option A, 2026-12-25) |
| O3 | ng am Silbenende in Karo, Angkola-Mandailing, Pakpak-Dairi (E51) | ᯰ, Beleg r12a und Hamburger Studie | geklärt (Nutzer, Option A, 2026-12-25) |
| O4 | h am Silbenende in Angkola-Mandailing (E52) | ᯄ mit Pangolat wie Toba (Annahme); Beleg r12a: Endungs-h kommt in Toba und Mandailing nicht vor | geklärt (Nutzer, Option B, 2026-12-25) |
| O5 | Simalungun: f und v (E32) | wie Toba, Beleg r12a Kongress 2022 Nr. 4 und 11 (indirekt) | geklärt (Nutzer, Option B, 2026-12-25) |
| O6 | Abgleich mit Everson/Kozok (E3) | N3320r vollständig gelesen; Kozok-Kurs Lektion 8 bis 13 Ausschnitt, übrige nicht gelesen | geklärt (Nutzer, Option A, 2026-12-25) |
| O7 | `docs/urs-allgemein/hilfe-und-schema.md`: HS-W17 und Regeltyp 14 nannten ᯱ als Endzeichen für h (Widerspruch zu E14 und E52) | HS-W17 und Regeltyp 14 geändert: ᯱ nur in Karo, Simalungun und Pakpak-Dairi (Nutzer, Option B, 2026-12-26; Status Annahme); Parameter von Regeltyp 14 bleiben offen (`hilfe-und-schema.md`, Offene Punkte) | geklärt (Nutzer, Option A, 2026-12-26) |
| O8 | Simalungun: `o` hinter Konsonant (E54) | ᯬ, Beleg Kozok-Kurs L10 | geklärt (Nutzer, Option A, 2026-12-25) |
| O9 | Simalungun: `o` am Wortanfang (E54, E55) | ᯀ plus ᯬ (E55); Beleg Kozok-Kurs L13 (Träger ᯀ plus Vokalzeichen), für Simalungun nicht belegt; Träger und Vokalzeichen Annahme | geklärt (Nutzer, Option B, 2026-12-26) |
| O10 | Karo: `i` am Wortanfang (E48, E56) | ᯤ (E56); Beleg Unicode N3320r 7.1 (Karo-Alphabet führt i als eigenen Buchstaben) | geklärt (Nutzer, Option A, 2026-12-26) |
| O11 | h am Silbenende in Pakpak-Dairi (E52, E57) | ᯱ (E57); Beleg Kozok-Kurs L7 (Beispiel *podah*: ᯇᯨᯑᯱ); r12a nennt ᯱ für Pakpak nicht; ersetzt ᯀ mit Pangolat vom selben Tag | geklärt (Nutzer, Option A, 2026-12-26) |
| O12 | Simalungun: ᯃ für k nur am Silbenende (E31) | r12a nennt ᯃ für k nur am Silbenende; E31 bleibt wörtlich, Hinweis in `batak.md` | geklärt (Nutzer, Option A, 2026-12-26) |
| O13 | Angkola-Mandailing: k (E58) | `ka` ergibt am Silbenanfang ᯄ᯦, k am Silbenende ᯄ mit Pangolat (Beleg r12a, Mandailing); k und h ergeben am Silbenende beide ᯄ mit Pangolat | geklärt (Nutzer, Option A, 2026-12-26) |
| O14 | k am Silbenende in `hilfe-und-schema.md` HS-W17 und Punkt 14 (E12, E58) | Nicht aufgenommen; die positionsabhängige Wahl steht nur in `batak.md`, HS-W17 verweist dorthin; Beleg r12a (ᯂ: Toba nur am Silbenende; ᯄ: Mandailing am Silbenanfang) | geklärt (Nutzer, Option A zum Plan, Lösung B, 2026-12-26) |
| O15 | Anlautvokale in Pakpak-Dairi, Angkola-Mandailing, Simalungun a (E59) | a ᯀ (Simalungun ᯁ), i ᯤ, u ᯥ wie Toba; Beleg r12a, N3320r 7.5; Pakpak-Alphabet nicht gelesen | geklärt (Nutzer, Option A zum Plan, 2026-12-26; Status Annahme) |
| O16 | Lesestand Kozok-Kurs in `batak.md` | Quellentabelle berichtigt: Lektion 5 bis 13 Ausschnitt gelesen, übrige nicht | geklärt (Nutzer, Option A zum Plan, 2026-12-26) |
